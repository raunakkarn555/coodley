import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import { api } from '../../lib/api';
import UpgradeNotice from '../../components/ui/UpgradeNotice';
import Icon from '../../components/ui/Icon';

function SubmitProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', projectUrl: '', repoUrl: '', imageUrl: '' });
  const [error, setError] = useState('');
  const [quotaHit, setQuotaHit] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setQuotaHit(false);
    setSending(true);
    try {
      await api.post('/submit-project', form);
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not submit.');
      setQuotaHit(!!err.quotaExceeded);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SEO title="Submit Project" noindex />
      <div style={{ padding: '48px clamp(20px,5%,80px) 72px', maxWidth: '560px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', marginBottom: '8px' }}>Submit a Project</h1>
        <p style={{ color: 'var(--text2)', fontSize: '.88rem', marginBottom: '28px' }}>
          An admin will review your submission. Once approved, it appears in the Project Showcase.
        </p>

        {sent ? (
          <div style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-glow)', borderRadius: 'var(--radius)', padding: '24px', textAlign: 'center' }}>
            <p style={{ marginBottom: '14px' }}><Icon name="checkCircle" size={16} inline /> Submitted! It will appear in the showcase after review.</p>
            <button type="button" className="btn-ghost" onClick={() => navigate('/community/projects/')}>
              Back to showcase
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <UpgradeNotice message={error} upgrade={quotaHit} />
            <div className="auth-field">
              <label className="auth-label" htmlFor="sp-title">
                Project title
              </label>
              <input id="sp-title" className="auth-input" required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="sp-desc">
                Description
              </label>
              <textarea id="sp-desc" className="auth-input" rows={4} required minLength={10} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="sp-url">
                Live project URL
              </label>
              <input id="sp-url" type="url" className="auth-input" required placeholder="https://..." value={form.projectUrl} onChange={(e) => setForm((f) => ({ ...f, projectUrl: e.target.value }))} />
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="sp-repo">
                GitHub repo (optional)
              </label>
              <input id="sp-repo" type="url" className="auth-input" placeholder="https://github.com/..." value={form.repoUrl} onChange={(e) => setForm((f) => ({ ...f, repoUrl: e.target.value }))} />
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="sp-image">
                Screenshot image URL (optional — Pexels/Unsplash/jsDelivr/GitHub raw)
              </label>
              <input id="sp-image" type="url" className="auth-input" value={form.imageUrl} onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))} />
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={sending}>
              {sending ? 'Submitting…' : 'Submit'}
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link to="/community/projects/" style={{ color: 'var(--text3)', fontSize: '.82rem' }}>
            ← Back to showcase
          </Link>
        </p>
      </div>
    </>
  );
}

export const Component = SubmitProject;
export default SubmitProject;
