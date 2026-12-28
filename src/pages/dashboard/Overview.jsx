import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { getMyPath } from '../../lib/myPath';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { computeStreak, getAllProgress } from '../../lib/progress';
import { getTrackIndex, getLessonSequence } from '../../lib/staticIndexes';
import { buildLocalSummary } from '../../lib/localProgress';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import QuotaBanner from '../../components/ui/QuotaBanner';
import Skeleton from '../../components/ui/Skeleton';
import WeeklyActivityChart from '../../components/dashboard/WeeklyActivityChart';
import Icon from '../../components/ui/Icon';

function OverviewInner() {
  const { user, isCloud, subscription } = useAuth();
  const [summary, setSummary] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [sequence, setSequence] = useState([]);
  const [completedIds, setCompletedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    // Free plan → progress comes from this browser's localStorage.
    // Orbit plan → progress comes from the cloud (Firestore), synced across devices.
    const load =
      isCloud && db
        ? Promise.all([getDoc(doc(db, 'users', user.uid)), getTrackIndex(), getLessonSequence(), getAllProgress(user.uid)]).then(
            ([userSnap, trackIndex, lessonSeq, progressDocs]) => ({
              summary: userSnap.data()?.progressSummary || { completedCount: 0, byTrack: {}, activityDates: [] },
              trackIndex,
              lessonSeq,
              ids: new Set(progressDocs.filter((p) => p.completed).map((p) => p.nodeId)),
            }),
          )
        : Promise.all([getTrackIndex(), getLessonSequence()]).then(([trackIndex, lessonSeq]) => {
            const local = buildLocalSummary(user.uid, lessonSeq);
            return { summary: local, trackIndex, lessonSeq, ids: local.completedIds };
          });

    setLoading(true);
    load
      .then(({ summary: sum, trackIndex, lessonSeq, ids }) => {
        if (cancelled) return;
        setSummary(sum);
        setTracks(trackIndex);
        setSequence(lessonSeq);
        setCompletedIds(ids);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(friendlyFirestoreError(err));
      })
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [user, isCloud]);

  if (loading) {
    return (
      <div>
        <Skeleton height="32px" width="200px" style={{ marginBottom: '20px' }} />
        <Skeleton height="120px" />
      </div>
    );
  }

  if (error) return <QuotaBanner message={error} />;

  // "Continue learning": the first not-yet-completed lesson in sitewide
  // depth-first order. Simple and predictable — a real recommendation
  // engine is out of scope here.
  const nextLesson = sequence.find((l) => !completedIds.has(l.id));
  const streak = computeStreak(summary?.activityDates || []);

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Welcome back{user?.displayName ? `, ${user.displayName}` : ''}</h1>
      </div>

      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 18px', marginBottom: '20px' }}
      >
        <p style={{ fontSize: '.86rem', color: 'var(--text2)' }}>
          {isCloud ? (
            <><Icon name="cloud" size={15} inline /> <strong>Orbit plan active</strong> — progress &amp; tracker synced{subscription?.permanent ? ' · lifetime access' : subscription?.expiresAtMs ? ` · valid till ${new Date(subscription.expiresAtMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}</>
          ) : (
            <><Icon name="save" size={15} inline /> <strong>Free plan</strong>  — progress is saved in this browser only. Get the Orbit plan for Orbit sync.</>
          )}
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <a href="/tools/progress-tracker/" className="btn-primary">
            Open Progress Tracker →
          </a>
          <Link to="/profile-card/" className="btn-ghost">
            Download share card
          </Link>
          <Link to="/dashboard/billing" className="btn-ghost">
            {isCloud ? 'Manage / Recharge' : 'Get Orbit plan'}
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,180px),1fr))', gap: '14px', marginBottom: '28px' }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px' }}>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>Current streak</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem' }}><Icon name="flame" size={24} inline color="#f97316" /> {streak} {streak === 1 ? 'day' : 'days'}</p>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px' }}>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>Lessons completed</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem' }}>{summary?.completedCount || 0}</p>
        </div>
        <div className="dash-wide" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px' }}>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>This week</p>
          <WeeklyActivityChart activityDates={summary?.activityDates || []} />
        </div>
      </div>

      {nextLesson && (
        <div style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-glow)', borderRadius: 'var(--radius)', padding: '20px', marginBottom: '28px' }}>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>Continue learning</p>
          <p style={{ fontFamily: 'var(--font-head)', marginBottom: '10px' }}>{nextLesson.title}</p>
          <Link to={`/learn/${nextLesson.fullPath}`} className="btn-primary">
            Resume →
          </Link>
        </div>
      )}

      {tracks.length > 0 && (
        <div>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '14px' }}>Track progress</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tracks.map((t) => {
              const done = summary?.byTrack?.[t.id] || 0;
              const pct = t.lessonCount ? Math.min(100, Math.round((done / t.lessonCount) * 100)) : 0;
              return (
                <Link key={t.id} to={`/learn/${t.fullPath}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', marginBottom: '6px' }}>
                    <span>{t.title}</span>
                    <span style={{ color: 'var(--text3)' }}>
                      {done}/{t.lessonCount} ({pct}%)
                    </span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg3)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'var(--accent)' }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// First visit after signup: send the learner to the 3-question onboarding once (skippable).
function Overview() {
  let needsWelcome = false;
  try { needsWelcome = !localStorage.getItem('coodley-onboarded') && !getMyPath(); } catch { /* ignore */ }
  if (needsWelcome) return <Navigate to="/dashboard/welcome" replace />;
  return <OverviewInner />;
}
export const Component = Overview;
export default Overview;
