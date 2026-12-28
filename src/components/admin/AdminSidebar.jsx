import { Fragment, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../ui/Icon';

const ITEMS = [
  { group: 'Main', icon: 'dashboard', label: 'Overview', href: '/admin', minRole: 'editor' },
  { group: 'Content', icon: 'layers', label: 'Content Tree', href: '/admin/content', minRole: 'editor' },
  { group: 'Content', icon: 'pencil', label: 'Blog', href: '/admin/blog', minRole: 'editor' },
  { group: 'Content', icon: 'book', label: 'Ebooks', href: '/admin/ebooks', minRole: 'owner' },
  { group: 'Content', icon: 'image', label: 'Image Links', href: '/admin/image-links', minRole: 'editor' },
  { group: 'Content', icon: 'upload', label: 'Publish Queue', href: '/admin/publish-queue', minRole: 'editor' },
  { group: 'People', icon: 'users', label: 'Community', href: '/admin/community', minRole: 'editor' },
  { group: 'People', icon: 'inbox', label: 'Inbox', href: '/admin/inbox', minRole: 'editor' },
  { group: 'People', icon: 'chart', label: 'Analytics', href: '/admin/analytics', minRole: 'admin' },
  { group: 'People', icon: 'shield', label: 'Roles guide', href: '/admin/roles', minRole: 'admin' },
  { group: 'People', icon: 'user', label: 'Users', href: '/admin/users', minRole: 'owner' },
  { group: 'System', icon: 'cloud', label: 'Orbit access', href: '/admin/cloud-access', minRole: 'admin' },
  { group: 'System', icon: 'trendingUp', label: 'Usage & limits', href: '/admin/usage', minRole: 'admin' },
  { group: 'System', icon: 'wrench', label: 'Settings', href: '/admin/settings', minRole: 'admin' },
];

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

export default function AdminSidebar({ pendingCount = 0 }) {
  const { role, user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const userRank = RANK[role] ?? 0;

  const items = ITEMS.filter((i) => userRank >= RANK[i.minRole]);

  const nav = (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <p className="admin-sidebar-title">Admin workspace</p>

      {items.map((item, index) => {
        const active = location.pathname === item.href || (item.href !== '/admin' && location.pathname.startsWith(item.href));
        return (
          <Fragment key={item.href}>
          {item.group !== items[index - 1]?.group && <p className="shell-group">{item.group}</p>}
          <Link
            to={item.href} aria-current={active ? 'page' : undefined}
            className={`admin-sidebar-link${active ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <Icon name={item.icon} size={17} />
            {item.label}
            {item.href === '/admin/publish-queue' && pendingCount > 0 && (
              <span className="admin-sidebar-badge">{pendingCount}</span>
            )}
          </Link>
          </Fragment>
        );
      })}

      <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: '.74rem', color: 'var(--text3)', padding: '0 12px', marginBottom: '8px' }}>
          {user?.email} · <span style={{ textTransform: 'capitalize' }}>{role}</span>
        </p>
        <button
          type="button"
          onClick={logout}
          className="admin-sidebar-link"
          style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="admin-mobile-topbar">
        <button type="button" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle admin menu">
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
