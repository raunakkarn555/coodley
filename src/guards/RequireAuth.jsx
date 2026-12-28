import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// NOTE: this is a UX convenience only — it stops a logged-out browser
// from flashing dashboard/admin UI before redirecting. The REAL security
// boundary is server-side: every Netlify Function calls requireUser /
// requireRole (netlify/functions/_lib/), and Firestore's own
// firestore.rules independently enforce the same checks. Never assume a
// route being "guarded" here means the data behind it is protected.
export default function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text3)' }}>Loading…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
