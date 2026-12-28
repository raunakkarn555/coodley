import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { isLessonComplete, setLessonComplete } from '../../lib/progress';
import { isLocallyComplete, setLocalComplete } from '../../lib/localProgress';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import { api } from '../../lib/api';
import { useToast } from '../ui/Toast';
import Icon from '../ui/Icon';

export default function MarkCompleteButton({ nodeId, trackId }) {
  const { user, isCloud, loading: authLoading } = useAuth();
  const location = useLocation();
  const { showToast } = useToast();
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!user) {
      setLoading(false);
      return undefined;
    }
    // Local copy is always the base; Orbit-plan members also read the cloud copy.
    setCompleted(isLocallyComplete(user.uid, nodeId));
    if (isCloud) {
      isLessonComplete(user.uid, nodeId)
        .then((v) => !cancelled && setCompleted((prev) => v || prev))
        .catch(() => {})
        .finally(() => !cancelled && setLoading(false));
    } else {
      setLoading(false);
    }
    return () => {
      cancelled = true;
    };
  }, [user, nodeId, isCloud]);

  const toggle = async () => {
    const next = !completed;
    setCompleted(next); // optimistic
    setSaving(true);
    try {
      // Free: saved in this browser (localStorage). Orbit plan: also saved in the cloud.
      setLocalComplete(user.uid, nodeId, next);
      if (isCloud) {
        await setLessonComplete({ uid: user.uid, nodeId, trackId, completed: next });
      }
      if (next) {
        showToast('Marked complete!');
        // Fire-and-forget analytics rollup — never blocks or fails the
        // actual completion, which is already saved above.
        api.post('/track-event', { type: 'completion', nodeId }).catch(() => {});
      }
    } catch (err) {
      setCompleted(!next); // revert
      showToast(friendlyFirestoreError(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) return null;

  // Marking progress needs an account.
  if (!user) {
    return (
      <Link to="/login" state={{ from: location }} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon name="lock" size={14} inline /> Login to mark complete
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={saving}
      className={completed ? 'btn-primary' : 'btn-ghost'}
      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
    >
      {completed ? <><Icon name="check" size={14} inline /> Completed</> : 'Mark Complete'}
    </button>
  );
}
