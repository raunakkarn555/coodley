import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

// NOTE: UX gate only — see RequireAuth.jsx. The real check is server-side
// (requireRole in netlify/functions/_lib/requireRole.js) + firestore.rules.
// A user could disable JS and this component would do nothing; that's
// fine, because no route guarded here should render anything from data
// that isn't independently protected server-side.
export default function RequireRole({ roles = ['admin'] }) {
  const { user, role, loading } = useAuth();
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

  const minRank = Math.min(...roles.map((r) => RANK[r] ?? 99));
  const userRank = RANK[role] ?? 0;

  if (userRank < minRank) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
