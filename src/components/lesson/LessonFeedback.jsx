import { useState } from 'react';
import { api } from '../../lib/api';
import Modal from '../ui/Modal';
import { useToast } from '../ui/Toast';
import Icon from '../ui/Icon';

export default function LessonFeedback({ nodeId }) {
  const { showToast } = useToast();
  const [voted, setVoted] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const vote = async (helpful) => {
    if (voted !== null) return;
    setVoted(helpful);
    try {
      await api.post('/feedback', { type: 'helpful', nodeId, helpful });
    } catch {
      // non-critical — a failed vote just doesn't register, no need to alarm the reader
    }
  };

  const submitReport = async () => {
    if (message.trim().length < 5) return;
    setSending(true);
    try {
      await api.post('/feedback', { type: 'report', nodeId, message: message.trim() });
      showToast('Report sent. Thanks!');
      setReportOpen(false);
      setMessage('');
    } catch (err) {
      showToast(err.message || 'Could not send the report.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '.84rem', color: 'var(--text3)' }}>Ye lesson helpful tha?</span>
        <button type="button" onClick={() => vote(true)} disabled={voted !== null} className="btn-ghost" style={{ padding: '4px 12px', fontSize: '.8rem', ...(voted === true ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : {}) }}>
          <Icon name="thumbsUp" size={16} inline />
        </button>
        <button type="button" onClick={() => vote(false)} disabled={voted !== null} className="btn-ghost" style={{ padding: '4px 12px', fontSize: '.8rem', ...(voted === false ? { borderColor: '#f56565', color: '#f56565' } : {}) }}>
          <Icon name="thumbsDown" size={16} inline />
        </button>
      </div>
      <button type="button" onClick={() => setReportOpen(true)} style={{ background: 'none', border: 'none', color: 'var(--text3)', fontSize: '.78rem', cursor: 'pointer', textDecoration: 'underline' }}>
        Report an error
      </button>

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report an error">
        <textarea
          className="admin-textarea admin-input"
          rows={4}
          placeholder="What is wrong in this lesson?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ marginBottom: '12px' }}
        />
        <button type="button" className="btn-primary" onClick={submitReport} disabled={sending || message.trim().length < 5}>
          {sending ? 'Sending…' : 'Send report'}
        </button>
      </Modal>
    </div>
  );
}
