import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FeedbackCallout from '../../components/ui/FeedbackCallout';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import TurnstileWidget from '../../components/content/TurnstileWidget';
import { CONTACT_EMAIL, GITHUB_URL } from '../../config/navigation';
import Breadcrumbs from '../../components/ui/Breadcrumbs';

const TOPICS = ['Sawaal', 'Feedback', 'Payment issue', 'Bug report', 'Suggestion', 'Something else'];
const FROM_LINK = { bug: 'Bug report', suggestion: 'Suggestion' };

const INFO_CARDS = [
  {
    icon: 'mail',
    title: 'Email',
    text: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    note: 'Seedha inbox me — sabse tez raasta.',
  },
  {
    icon: 'bolt',
    title: 'Reply time',
    text: 'Usually within 24–48 hours',
    note: 'Weekends may take a little longer.',
  },
  {
    icon: 'shield',
    title: 'Payment issue?',
    text: 'Include your Order ID',
    note: 'This lets us verify the payment quickly.',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', hp_check: '' });
  const [topic, setTopic] = useState(TOPICS[0]);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  // /contact/?type=bug or ?type=suggestion picks the topic and jumps to the form.
  const [params] = useSearchParams();
  const type = params.get('type');
  useEffect(() => {
    if (!FROM_LINK[type]) return;
    setTopic(FROM_LINK[type]);
    document.getElementById('contact-form')?.scrollIntoView({ block: 'start' });
  }, [type, params]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const message = form.message.trim();
    if (message.length < 10) {
      setError('Write a message of at least 10 characters.');
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), hp_check: form.hp_check, message, topic, turnstileToken: turnstileToken || undefined }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || 'Could not send the message.');
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <>
        <SEO title="Contact" description="Contact Coodley." path="/contact/" />
        <div className="page-pad contact-page">
        <Breadcrumbs items={[{ label: 'Contact', href: '/contact/' }]} />
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-sent">
            <div className="contact-sent-icon">
              <Icon name="mail" size={28} strokeWidth={2} />
            </div>
            <h1>Message sent! <Icon name="checkCircle" size={26} inline /></h1>
            <p>Thank you, {form.name.split(' ')[0] || 'friend'}. We will reply to your email soon.</p>
            <div className="contact-sent-actions">
              <Link to="/" className="btn-primary">
                Home
              </Link>
              <Link to="/learn/" className="btn-ghost">
                Start learning
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO title="Contact" description="Contact Coodley for questions, feedback or error reports." path="/contact/" />
      <div className="page-pad contact-page">
        <div className="contact-glow" aria-hidden="true" />

        <header className="contact-hero reveal">
          <span className="contact-eyebrow">
            <span className="contact-dot" /> We are listening
          </span>
          <h1 className="contact-title">
            Baat <span>us</span>
          </h1>
          <p className="contact-sub">For questions, feedback or payment issues (with order ID), fill in the form or email us. A real person reads and replies.</p>
        </header>

        <FeedbackCallout />

        <div className="contact-grid">
          <aside className="contact-side">
            {INFO_CARDS.map((c) => {
              const body = (
                <>
                  <span className="contact-card-icon">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span className="contact-card-body">
                    <span className="contact-card-title">{c.title}</span>
                    <span className="contact-card-text">{c.text}</span>
                    <span className="contact-card-note">{c.note}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.title} href={c.href} className="contact-card contact-card-link">
                  {body}
                </a>
              ) : (
                <div key={c.title} className="contact-card">
                  {body}
                </div>
              );
            })}

            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="contact-card contact-card-link">
              <span className="contact-card-icon">
                <Icon name="github" size={18} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-title">GitHub</span>
                <span className="contact-card-text">You can also post issues or ideas here</span>
              </span>
            </a>
          </aside>

          <form id="contact-form" style={{ scrollMarginTop: 'calc(var(--nav-h) + 16px)' }} className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form-head">
              <h2>Send a message</h2>
              <p>All fields are required.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {/* Honeypot — hidden from real users via CSS, bots fill every field */}
            <input
              type="text"
              name="hp_check"
              tabIndex={-1}
              autoComplete="off"
              readOnly
              onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
              value={form.hp_check}
              onChange={set('hp_check')}
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
              aria-hidden="true"
            />

            <div className="auth-field">
              <span className="auth-label" id="contact-topic-label">
                Kis baare me?
              </span>
              <div className="contact-topics" role="radiogroup" aria-labelledby="contact-topic-label">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={topic === t}
                    className={`contact-topic${topic === t ? ' active' : ''}`}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="contact-row">
              <div className="auth-field">
                <label className="auth-label" htmlFor="contact-name">
                  Name
                </label>
                <input id="contact-name" className="auth-input" required autoComplete="name" placeholder="Your name" value={form.name} onChange={set('name')} />
              </div>
              <div className="auth-field">
                <label className="auth-label" htmlFor="contact-email">
                  Email
                </label>
                <input id="contact-email" type="email" className="auth-input" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className="auth-input contact-textarea"
                rows={6}
                required
                minLength={10}
                maxLength={1980}
                placeholder="Describe it in detail… (at least 10 characters)"
                value={form.message}
                onChange={set('message')}
              />
            </div>

            <div className="contact-turnstile">
              <TurnstileWidget onToken={setTurnstileToken} />
            </div>

            <button type="submit" className="btn-primary auth-submit contact-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
              {status !== 'sending' && <Icon name="arrowRight" size={15} strokeWidth={2.5} />}
            </button>

            <p className="contact-fine">
              By sending, you agree to our <Link to="/legal/privacy/">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
