import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../seo/SEO';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import Icon from '../ui/Icon';
import '../../styles/auth-premium.css';

const Str = ({ children }) => <span className="ax-s">{'"'}{children}{'"'}</span>;

/** Login / Signup layout: a code editor that mirrors the form, beside a glowing form card. */
export default function AuthShell({ mode, title, subtitle, email, passwordLength, busy, failed, children, footer }) {
  const signup = mode === 'signup';
  const shownEmail = email.length > 26 ? `${email.slice(0, 25)}…` : email || 'you@example.com';
  const status = failed ? ['bad', 'That did not work. Check the message by the form.']
    : busy ? ['busy', signup ? 'Creating your account…' : 'Logging you in…']
      : email && passwordLength >= 6 ? ['ok', 'Ready to run']
        : ['', 'Waiting for your details'];

  const lines = [
    <><span className="ax-k">const</span> learner = {'{'}</>,
    <>{'  '}email: <Str>{shownEmail}</Str>,</>,
    <>{'  '}password: <Str>{'•'.repeat(Math.min(passwordLength, 14))}</Str>,</>,
    <>{'}'};</>,
    <>{' '}</>,
    <><span className="ax-k">await</span> coodley.<span className="ax-f">{signup ? 'signUp' : 'logIn'}</span>(learner);<i className="ax-caret" /></>,
  ];

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <>
      <SEO title={title} noindex />
      <Navbar />
      <div className="ax">
        <div className="ax-aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="ax-wrap">
          <section className="ax-side">
            <h2>{signup ? 'Your first line starts here.' : 'Pick up right where you left off.'}</h2>
            <div className="ax-editor" aria-hidden="true">
              <div className="ax-bar"><i /><i /><i /><span>{signup ? 'signup.js' : 'login.js'}</span></div>
              <ol>{lines.map((l, i) => <li key={i} style={{ '--d': `${0.25 + i * 0.12}s` }}><code>{l}</code></li>)}</ol>
              <p className={`ax-status ${status[0]}`}><i />{status[1]}</p>
            </div>
            <ul className="ax-points">
              <li><Icon name="book" size={16} inline /> All lessons are free with an account</li>
              <li><Icon name="chart" size={16} inline /> Track topics, streaks and notes</li>
            </ul>
          </section>

          <div className={`ax-card${failed ? ' ax-shake' : ''}`} onPointerMove={spot}>
            <div className="ax-inner">
              <Link to="/" className="ax-logo">
                <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></span>
                Coodley
              </Link>
              <h1>{title}</h1>
              <p className="ax-sub">{subtitle}</p>
              {children}
              <div className="ax-foot">{footer}</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

/** Password box with show/hide and a Caps Lock warning. */
export function PasswordInput(props) {
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const check = (e) => setCaps(e.getModifierState?.('CapsLock') === true);
  return (
    <>
      <div className="auth-password-row">
        <input {...props} type={show ? 'text' : 'password'} className="auth-input" onKeyDown={check} onKeyUp={check} onBlur={() => setCaps(false)} />
        <button type="button" className="auth-password-toggle" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
      {caps && <p className="ax-hint ax-warn" role="status">Caps Lock is on</p>}
    </>
  );
}

/** Advice only: the form still accepts any password of 6 or more characters. */
export function Strength({ value }) {
  const mix = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(value)).length;
  const level = !value ? 0 : value.length < 6 ? 1 : value.length >= 10 && mix >= 3 ? 3 : 2;
  const text = ['Use at least 6 characters.', 'Too short: at least 6 characters.', 'Okay. Longer with numbers or symbols is stronger.', 'Strong password.'][level];
  return (
    <div className={`ax-meter l${level}`}>
      <div aria-hidden="true"><i /><i /><i /></div>
      <p className="ax-hint">{text}</p>
    </div>
  );
}
