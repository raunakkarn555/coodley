import { Fragment, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../ui/Icon';

const ITEMS = [
  { group: 'Learning', icon: 'dashboard', label: 'Overview', href: '/dashboard' },
  { group: 'Learning', icon: 'rocket', label: 'My Courses', href: '/dashboard/courses' },
  { group: 'Learning', icon: 'compass', label: 'My Path (Tracker)', href: '/dashboard/my-path' },
  { group: 'Learning', icon: 'trendingUp', label: 'My Progress', href: '/dashboard/progress' },
  { group: 'Learning', icon: 'trophy', label: 'Certificates', href: '/certificate/' },
  { group: 'Learning', icon: 'arrowUpRight', label: 'Share Card', href: '/profile-card/' },
  { group: 'Account', icon: 'shield', label: 'Plan & Billing', href: '/dashboard/billing' },
  { group: 'Account', icon: 'book', label: 'My Ebooks', href: '/dashboard/ebooks' },
  { group: 'Account', icon: 'star', label: 'Bookmarks', href: '/dashboard/bookmarks' },
  { group: 'Account', icon: 'notebook', label: 'Notes', href: '/dashboard/notes' },
  { group: 'Account', icon: 'user', label: 'Profile', href: '/dashboard/profile' },
  { group: 'Account', icon: 'wrench', label: 'Settings', href: '/dashboard/settings' },
];

export default function DashboardSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (
    <aside className="admin-sidebar" aria-label="Dashboard navigation">
      <p className="admin-sidebar-title">My account</p>

      {ITEMS.map((item, index) => {
        const active = location.pathname === item.href;
        return (
          <Fragment key={item.href}>
          {item.group !== ITEMS[index - 1]?.group && <p className="shell-group">{item.group}</p>}
          <Link to={item.href} aria-current={active ? 'page' : undefined} className={`admin-sidebar-link${active ? ' active' : ''}`} onClick={() => setMobileOpen(false)}>
            <Icon name={item.icon} size={17} />
            {item.label}
          </Link>
          </Fragment>
        );
      })}

      <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: '.74rem', color: 'var(--text3)', padding: '0 12px', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user?.email}
        </p>
        <button type="button" onClick={logout} className="admin-sidebar-link" style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="admin-mobile-topbar">
        <button type="button" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle dashboard menu">
          <Icon name="menu" size={16} inline /> Menu
        </button>
        <span className="shell-current">{ITEMS.filter((i) => location.pathname.startsWith(i.href)).sort((a, b) => b.href.length - a.href.length)[0]?.label}</span>
      </div>
      <div className="admin-sidebar-desktop">{nav}</div>
      {mobileOpen && (
        <div className="admin-sidebar-mobile-overlay" onClick={() => setMobileOpen(false)}>
          <div onClick={(e) => e.stopPropagation()}>{nav}</div>
        </div>
      )}
    </>
  );
}
