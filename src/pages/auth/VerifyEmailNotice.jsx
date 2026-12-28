import { useEffect, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { applyActionCode } from 'firebase/auth';
import AuthCard from '../../components/content/AuthCard';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../lib/firebase';
import { authErrorMessage } from '../../lib/authErrors';
import Icon from '../../components/ui/Icon';

// Opened from the link inside the verification email:
//   /verify-email?mode=verifyEmail&oobCode=...
// Works even if the user opens the link in a different browser / logged out.
function VerifyEmailAction({ oobCode }) {
  const [status, setStatus] = useState('checking'); // checking | success | error

  useEffect(() => {
    let cancelled = false;
    applyActionCode(auth, oobCode)
      .then(async () => {
        // Refresh the signed-in user (if any) so emailVerified flips immediately.
        try {
          await auth.currentUser?.reload();
          await auth.currentUser?.getIdToken(true);
        } catch {
          /* ignore — fresh login will pick it up */
        }
        if (!cancelled) setStatus('success');
      })
      .catch(() => !cancelled && setStatus('error'));
    return () => {
      cancelled = true;
    };
  }, [oobCode]);

  if (status === 'checking') {
    return (
      <AuthCard title="Verifying your email" seoTitle="Verify Email">
        <p style={{ color: 'var(--text2)' }}>Checking the link…</p>
      </AuthCard>
    );
  }

  if (status === 'success') {
    return (
      <AuthCard title="Email Verified" subtitle="Your email has been verified." seoTitle="Verify Email">
        <div className="auth-success">You can now use Coodley.</div>
        <Link to={auth?.currentUser ? '/dashboard' : '/login'} className="btn-primary auth-submit" style={{ display: 'flex' }}>
          {auth?.currentUser ? 'Go to Dashboard' : 'Log in'}
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Link Invalid" subtitle="This verification link has expired or was already used." seoTitle="Verify Email">
      <Link to="/login" className="btn-primary auth-submit" style={{ display: 'flex' }}>
        Log in to request a new link
      </Link>
    </AuthCard>
  );
}

function VerifyEmailNoticeScreen() {
  const { user, sendVerification, logout } = useAuth();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user) return <Navigate to="/login" replace />;
  if (user.emailVerified) return <Navigate to="/dashboard" replace />;

  const onResend = async () => {
    setError('');
    setSent(false);
    setLoading(true);
    try {
      await sendVerification();
      setSent(true);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Verify your email" subtitle={`A verification link was sent to ${user.email}.`}>
      {error && <div className="auth-error">{error}</div>}
      {sent && <div className="auth-success">The verification email has been sent again.</div>}

      <div
        style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border2)',
          borderRadius: 'var(--radius-sm)',
          padding: '14px 16px',
          marginBottom: '20px',
          fontSize: '.86rem',
          color: 'var(--text2)',
          lineHeight: 1.6,
        }}
      >
        <div style={{ marginBottom: '6px' }}>
          <strong style={{ color: 'var(--text)' }}>Cannot find the email in your inbox?</strong>
        </div>
        <div><Icon name="inbox" size={14} inline /> Check your inbox and in the email <b>Verify Email</b> click the button.</div>
        <div>
          <Icon name="folder" size={14} inline /> <b>Check your spam or junk folder too</b> — emails sometimes end up there.
        </div>
      </div>

      <button type="button" className="btn-primary auth-submit" onClick={onResend} disabled={loading}>
        {loading ? 'Sending…' : 'Resend email'}
      </button>

      <button
        type="button"
        onClick={logout}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          color: 'var(--text3)',
          fontSize: '.82rem',
          marginTop: '16px',
          cursor: 'pointer',
        }}
      >
        Logout
      </button>
    </AuthCard>
  );
}

export default function VerifyEmailNotice() {
  const [params] = useSearchParams();
  const oobCode = params.get('oobCode');
  const mode = params.get('mode');
  if (oobCode && (!mode || mode === 'verifyEmail')) return <VerifyEmailAction oobCode={oobCode} />;
  return <VerifyEmailNoticeScreen />;
}
export const Component = VerifyEmailNotice;
