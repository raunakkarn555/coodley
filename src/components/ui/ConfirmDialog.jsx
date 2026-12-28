import { useState } from 'react';
import Modal from './Modal';

/**
 * <ConfirmDialog open={..} title="Delete node?" body="..." confirmLabel="Delete"
 *   danger onConfirm={async () => { ... }} onClose={..} />
 */
export default function ConfirmDialog({ open, title, body, confirmLabel = 'Confirm', danger, onConfirm, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setError('');
    setLoading(true);
    try {
      await onConfirm();
      onClose?.();
    } catch (err) {
      setError(err?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {body && <p style={{ color: 'var(--text2)', fontSize: '.9rem', marginBottom: '18px' }}>{body}</p>}
      {error && <div className="auth-error">{error}</div>}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-ghost" onClick={onClose} disabled={loading}>
          Cancel
        </button>
        <button
          type="button"
          className="btn-primary"
          style={danger ? { background: '#f56565' } : undefined}
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? 'Working…' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
