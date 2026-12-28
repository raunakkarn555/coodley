import { arrayUnion, collection, doc, getDoc, getDocs, increment, query, setDoc, updateDoc, where } from 'firebase/firestore';
import { db } from './firebase';

const MAX_ACTIVITY_DATES = 120; // bounds the summary doc's size — ~4 months of daily activity

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Marks a lesson complete/incomplete for the signed-in user. Writes the
 * individual progress/{uid_nodeId} doc AND merges a lightweight
 * aggregate into users/{uid}.progressSummary (completedCount, per-track
 * counts, and a capped list of active dates for the streak/weekly-
 * activity chart) — so the Dashboard Overview can render from ONE read
 * instead of querying the whole progress collection every visit.
 */
export async function setLessonComplete({ uid, nodeId, trackId, completed }) {
  const progressRef = doc(db, 'progress', `${uid}_${nodeId}`);
  const now = new Date().toISOString();

  if (completed) {
    await setDoc(progressRef, { uid, nodeId, completed: true, completedAt: now, updatedAt: now }, { merge: true });
  } else {
    await setDoc(progressRef, { uid, nodeId, completed: false, updatedAt: now }, { merge: true });
  }

  const userRef = doc(db, 'users', uid);
  const field = `progressSummary.byTrack.${trackId}`;
  await updateDoc(userRef, {
    'progressSummary.completedCount': increment(completed ? 1 : -1),
    [field]: increment(completed ? 1 : -1),
    'progressSummary.lastActivityAt': now,
    ...(completed ? { 'progressSummary.activityDates': arrayUnion(todayStr()) } : {}),
  }).catch(async () => {
    // First-ever write: progressSummary doesn't exist yet, increment()
    // on a missing nested field fails — fall back to a full merge-set.
    await setDoc(
      userRef,
      {
        progressSummary: {
          completedCount: completed ? 1 : 0,
          byTrack: { [trackId]: completed ? 1 : 0 },
          lastActivityAt: now,
          activityDates: completed ? [todayStr()] : [],
        },
      },
      { merge: true },
    );
  });

  // Keep the activityDates array bounded (cheap client-side trim on the
  // rare chance it's grown past the cap — avoided on the hot path above
  // since arrayUnion alone can't cap length).
  const snap = await getDoc(userRef);
  const dates = snap.data()?.progressSummary?.activityDates || [];
  if (dates.length > MAX_ACTIVITY_DATES) {
    await updateDoc(userRef, { 'progressSummary.activityDates': dates.slice(-MAX_ACTIVITY_DATES) });
  }
}

export async function isLessonComplete(uid, nodeId) {
  const snap = await getDoc(doc(db, 'progress', `${uid}_${nodeId}`));
  return snap.exists() && snap.data().completed === true;
}

/** All of a user's completed-lesson docs — used by the "My Progress" page (one query, not per-lesson reads). */
export async function getAllProgress(uid) {
  const snap = await getDocs(query(collection(db, 'progress'), where('uid', '==', uid)));
  return snap.docs.map((d) => d.data());
}

/** Computes a simple current-streak (consecutive days with activity, ending today or yesterday) from activityDates. */
export function computeStreak(activityDates = []) {
  const set = new Set(activityDates);
  let streak = 0;
  const cursor = new Date();
  // If no activity today, the streak can still count up through
  // yesterday (a visitor checking at 11pm vs 1am shouldn't lose their
  // streak just because "today" hasn't happened yet for them).
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
