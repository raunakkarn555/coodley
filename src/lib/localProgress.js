// Coodley — FREE-plan lesson progress (localStorage).
//
// Model:
//   • Everything on the site needs an account (reading, marking, tracker).
//   • FREE: lesson progress is saved in THIS browser's localStorage (per account,
//     never synced anywhere).
//   • CLOUD plan (paid monthly recharge): progress is ALSO saved in Firestore, so
//     it follows the user across devices. Local stays as a mirror, so if the plan
//     lapses nothing disappears — the user simply goes back to local-only.
const LEGACY_KEY = 'coodley-guest-progress'; // pre-account-required builds
const keyFor = (uid) => `coodley-progress:${uid}`;
const syncFlagFor = (uid) => `coodley-progress-synced:${uid}`;

function read(uid) {
  if (typeof window === 'undefined' || !uid) return {};
  try {
    const own = JSON.parse(window.localStorage.getItem(keyFor(uid)) || 'null');
    if (own) return own;
    // First time on this account in this browser: adopt any old guest progress.
    const legacy = JSON.parse(window.localStorage.getItem(LEGACY_KEY) || '{}');
    return legacy && typeof legacy === 'object' ? legacy : {};
  } catch {
    return {};
  }
}

function write(uid, data) {
  try {
    window.localStorage.setItem(keyFor(uid), JSON.stringify(data));
  } catch {
    // localStorage unavailable (private mode / quota) — progress just won't persist; nothing else breaks.
  }
}

export function getLocalProgress(uid) {
  return read(uid);
}

export function isLocallyComplete(uid, nodeId) {
  return !!read(uid)[nodeId];
}

export function setLocalComplete(uid, nodeId, completed) {
  const data = read(uid);
  if (completed) data[nodeId] = { completed: true, completedAt: new Date().toISOString() };
  else delete data[nodeId];
  write(uid, data);
}

/**
 * Orbit plan only: pushes locally-tracked completions into Firestore (without
 * overwriting anything already there). `syncToken` (e.g. the plan's expiry)
 * makes this run once per recharge instead of on every visit.
 */
export async function migrateLocalProgress(uid, { setDoc, doc, db, getDoc }, syncToken = 'x') {
  if (typeof window === 'undefined' || !uid) return { migrated: 0 };
  if (window.localStorage.getItem(syncFlagFor(uid)) === String(syncToken)) return { migrated: 0 };

  const entries = Object.entries(read(uid));
  let migrated = 0;
  await Promise.all(
    entries.map(async ([nodeId, value]) => {
      const ref = doc(db, 'progress', `${uid}_${nodeId}`);
      const existing = await getDoc(ref);
      if (existing.exists()) return; // never overwrite real cloud progress with older local data
      await setDoc(ref, {
        uid,
        nodeId,
        completed: true,
        completedAt: value.completedAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      migrated += 1;
    }),
  );

  window.localStorage.setItem(syncFlagFor(uid), String(syncToken));
  return { migrated };
}

/** Builds the same shape as users/{uid}.progressSummary from local data (free plan dashboard). */
export function buildLocalSummary(uid, sequence = []) {
  const local = read(uid);
  const byTrack = {};
  const dates = new Set();
  let completedCount = 0;
  Object.entries(local).forEach(([nodeId, v]) => {
    const lesson = sequence.find((l) => l.id === nodeId);
    if (!lesson) return;
    completedCount += 1;
    byTrack[lesson.trackId] = (byTrack[lesson.trackId] || 0) + 1;
    if (v?.completedAt) dates.add(String(v.completedAt).slice(0, 10));
  });
  return { completedCount, byTrack, activityDates: [...dates].sort(), completedIds: new Set(Object.keys(local)) };
}
