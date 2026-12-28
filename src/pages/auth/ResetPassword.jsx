import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth';
import AuthCard from '../../components/content/AuthCard';
import { auth } from '../../lib/firebase';
import { authErrorMessage } from '../../lib/authErrors';

// Firebase's password-reset email links to an "action URL" with
// ?mode=resetPassword&oobCode=... — the Firebase console's Auth Templates
// settings need the action URL pointed at /reset-password (this page)
// instead of the default Firebase-hosted page, so it matches our design.
// See README "Firebase setup" section.
export default function ResetPassword() {
  const [params] = useSearchParams();
  const oobCode = params.get('oobCode');
  const navigate = useNavigate();

  const [checking, setChecking] = useState(!!oobCode);
  const [validCode, setValidCode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!oobCode) return;
    verifyPasswordResetCode(auth, oobCode)
      .then((verifiedEmail) => {
        setEmail(verifiedEmail);
        setValidCode(true);
      })
      .catch(() => setValidCode(false))
      .finally(() => setChecking(false));
  }, [oobCode]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('The password must be at least 6 characters.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setDone(true);
      setTimeout(() => navigate('/login', { replace: true }), 2000);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <AuthCard title="Password Reset">
        <p style={{ color: 'var(--text2)' }}>Checking the link…</p>
      </AuthCard>
    );
  }

  if (!oobCode || !validCode) {
    return (
      <AuthCard title="Link Invalid" subtitle="This reset link is invalid or has expired.">
        <Link to="/forgot-password" className="btn-primary auth-submit" style={{ display: 'flex' }}>
          Request a new link
        </Link>
      </AuthCard>
    );
  }

  if (done) {
    return (
      <AuthCard title="Password Set!" subtitle="Taking you to the login page…">
        <div className="auth-success">Password changed successfully.</div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Set a new password" subtitle={`For ${email}.`}>
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={onSubmit}>
        <div className="auth-field">
          <label className="auth-label" htmlFor="reset-password">
            New password
          </label>
          <div className="auth-password-row">
            <input
              id="reset-password"
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button type="submit" className="btn-primary auth-submit" disabled={loading}>
          {loading ? 'Saving…' : 'Set password'}
        </button>
      </form>
    </AuthCard>
  );
}
export const Component = ResetPassword;
