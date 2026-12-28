import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authRoutes } from '../../config/navigation';
import Avatar from '../dashboard/Avatar';
import Icon from '../ui/Icon';

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

/**
 * Desktop/tablet auth area of the navbar.
 *  - Logged out → "Log in" + "Sign up" buttons (always visible).
 *  - Logged in  → avatar dropdown (Dashboard, Admin if editor+, Profile, Logout).
 * While Firebase is still resolving (and during SSG prerender) it renders the
 * logged-out buttons so server + client HTML match.
 */
export default function AuthButtons() {
  const { user, role, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!user || loading) {
    return (
      <div className="nav-auth">
        <Link to={authRoutes.login} className="btn-nav-ghost nav-login">
          Log in
        </Link>
        <Link to={authRoutes.signup} className="btn-nav nav-signup">
          Sign up
        </Link>
      </div>
    );
  }

  const isStaff = (RANK[role] ?? 0) >= RANK.editor;
  const close = () => setOpen(false);

  return (
    <div className="nav-account" ref={ref}>
      <button
        type="button"
        className="nav-account-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen((o) => !o)}
      >
        <Avatar photoURL={user.photoURL} displayName={user.displayName} email={user.email} size={28} />
        <Icon name="chevronDown" size={13} />
      </button>
      {open && (
        <div className="nav-account-menu" role="menu">
          <p className="nav-account-email">{user.email}</p>
          <Link to={authRoutes.dashboard} role="menuitem" onClick={close}>
            <Icon name="dashboard" size={14} /> Dashboard
          </Link>
          <Link to="/dashboard/courses" role="menuitem" onClick={close}>
            <Icon name="rocket" size={14} /> My Courses
          </Link>
          <Link to="/dashboard/profile" role="menuitem" onClick={close}>
            <Icon name="user" size={14} /> Profile
          </Link>
          {isStaff && (
            <Link to={authRoutes.admin} role="menuitem" onClick={close}>
              <Icon name="shield" size={14} /> Admin
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close();
              logout();
            }}
          >
            <Icon name="logout" size={14} /> Log out
          </button>
        </div>
      )}
    </div>
  );
}
