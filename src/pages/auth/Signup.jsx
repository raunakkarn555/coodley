import { clearReturn, readReturn } from '../../lib/afterLogin';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell, { PasswordInput, Strength } from '../../components/content/AuthShell';
import { useAuth } from '../../context/AuthContext';
import { authErrorMessage } from '../../lib/authErrors';

export default function Signup() {
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrorCode('');
    if (password.length < 6) {
      setError('The password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await signup(email, password);
      navigate('/verify-email', { replace: true });
    } catch (err) {
      setError(authErrorMessage(err));
      setErrorCode(err?.code || '');
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      navigate(readReturn() || '/dashboard/welcome', { replace: true });
      clearReturn();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthShell
      mode="signup"
      email={email}
      passwordLength={password.length}
      busy={loading || googleLoading}
      failed={!!error}
      title="Sign Up"
      subtitle="Create a free account and start learning."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)' }}>
            Log in
          </Link>
        </>
      }
    >
      {error && (
        <div className="auth-error">
          {error}
          {errorCode === 'auth/email-already-in-use' && (
            <div style={{ marginTop: '8px' }}>
              <Link to="/forgot-password" state={{ email }} style={{ color: 'var(--accent)', fontWeight: 600 }}>
                Forgot your password? Reset it →
              </Link>
            </div>
          )}
        </div>
      )}

      <button type="button" className="auth-google-btn" onClick={onGoogle} disabled={googleLoading}>
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0 0 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38z" />
        </svg>
        Continue with Google
      </button>

      <div className="auth-divider">or with email</div>

      <form onSubmit={onSubmit}>
        <div className="auth-field">
          <label className="auth-label" htmlFor="signup-email">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div className="auth-field">
          <label className="auth-label" htmlFor="signup-password">
            Password
          </label>
          <PasswordInput
            id="signup-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
          />
        </div>
        <Strength value={password} />
        <button type="submit" className="btn-primary auth-submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Sign Up'}
        </button>
      </form>

      <p className="ax-legal">
        By signing up you agree to our{' '}
        <Link to="/legal/terms/" style={{ color: 'var(--text2)' }}>
          Terms
        </Link>{' '}
        and{' '}
        <Link to="/legal/privacy/" style={{ color: 'var(--text2)' }}>
          Privacy Policy
        </Link>.
      </p>
    </AuthShell>
  );
}
export const Component = Signup;
