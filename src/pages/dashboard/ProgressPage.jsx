import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getAllProgress } from '../../lib/progress';
import { getTrackIndex, getLessonSequence } from '../../lib/staticIndexes';
import { getLocalProgress } from '../../lib/localProgress';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import QuotaBanner from '../../components/ui/QuotaBanner';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Icon from '../../components/ui/Icon';

function ProgressPage() {
  const { user, isCloud } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    // Free plan: this browser's localStorage. Orbit plan: Firestore (synced across devices).
    const progressSource = isCloud
      ? getAllProgress(user.uid)
      : Promise.resolve(Object.entries(getLocalProgress(user.uid)).map(([nodeId, v]) => ({ nodeId, completed: true, completedAt: v?.completedAt })));

    Promise.all([progressSource, getTrackIndex(), getLessonSequence()])
      .then(([progressDocs, tracks, sequence]) => {
        if (cancelled) return;
        const completedIds = new Set(progressDocs.filter((p) => p.completed).map((p) => p.nodeId));
        const byTrack = tracks.map((t) => ({
          track: t,
          lessons: sequence.filter((l) => l.trackId === t.id && completedIds.has(l.id)),
        }));
        setGroups(byTrack.filter((g) => g.lessons.length > 0));
      })
      .catch((err) => !cancelled && setError(friendlyFirestoreError(err)))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [user, isCloud]);

  if (loading) return <Skeleton height="200px" />;
  if (error) return <QuotaBanner message={error} />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">My Progress</h1>
        <a href="/tools/progress-tracker/" className="btn-primary">
          Open full Progress Tracker →
        </a>
      </div>
      <p style={{ fontSize: '.8rem', color: 'var(--text3)', marginBottom: '16px' }}>
        {isCloud ? <><Icon name="cloud" size={15} inline /> Orbit plan — synced across your devices.</> : <><Icon name="save" size={15} inline /> Free plan — saved in this browser only.</>}
      </p>

      {groups.length === 0 ? (
        <EmptyState title="Nothing completed yet" body="Press 'Mark Complete' while reading lessons and they will show here." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {groups.map((g) => (
            <div key={g.track.id}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '10px' }}>
                {g.track.title} <span style={{ color: 'var(--text3)', fontSize: '.78rem', fontWeight: 400 }}>({g.lessons.length}/{g.track.lessonCount})</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {g.lessons.map((l) => (
                  <Link key={l.id} to={`/learn/${l.fullPath}`} style={{ fontSize: '.86rem', color: 'var(--text2)', padding: '8px 12px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
                    <Icon name="check" size={13} inline /> {l.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const Component = ProgressPage;
export default ProgressPage;
