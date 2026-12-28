import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthCard from '../../components/content/AuthCard';
import { useAuth } from '../../context/AuthContext';
import { authErrorMessage } from '../../lib/authErrors';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      // Don't reveal whether the email exists — same message either way.
      if (err?.code === 'auth/user-not-found') {
        setSent(true);
      } else {
        setError(authErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Password Reset"
      subtitle="Enter your email and we will send a reset link."
      footer={
        <Link to="/login" style={{ color: 'var(--accent)' }}>
          ← Back to Log in
        </Link>
      }
    >
      {error && <div className="auth-error">{error}</div>}
      {sent ? (
        <>
          <div className="auth-success">
            If an account exists for {email}, a reset link has been emailed. Check your inbox —{' '}
            <b>check your spam or junk folder too</b>.
          </div>
          <button
            type="button"
            className="btn-ghost auth-submit"
            onClick={() => setSent(false)}
            style={{ display: 'flex' }}
          >
            Did not get the email? Send again
          </button>
        </>
      ) : (
        <form onSubmit={onSubmit}>
          <div className="auth-field">
            <label className="auth-label" htmlFor="forgot-email">
              Email
            </label>
            <input
              id="forgot-email"
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send Reset Link'}
          </button>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginTop: '12px', textAlign: 'center' }}>
            If the email is not in your inbox, check the spam / junk folder too.
          </p>
        </form>
      )}
    </AuthCard>
  );
}
export const Component = ForgotPassword;
