import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import NavItemLink from './NavItemLink';
import { useAuth } from '../../context/AuthContext';
import { authRoutes, mobileExtraNav, primaryNav, UNIT_NAV, UNIT_COLOR } from '../../config/navigation';

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

export default function MobileMenu({ open, onLinkClick }) {
  const { user, role, loading, logout } = useAuth();
  const loggedIn = !!user && !loading;
  const isStaff = (RANK[role] ?? 0) >= RANK.editor;

  return (
    <div className={`nav-mobile-menu${open ? ' open' : ''}`} id="mobileMenu" aria-label="Mobile Navigation">
      {[...primaryNav, ...mobileExtraNav].map((item) =>
        item.dropdown === 'list' ? (
          <details key={item.label} className="mm-dd">
            <summary>
              <Icon name={item.icon} size={15} color={item.color} />
              {item.label}
              <Icon name="chevronDown" size={13} className="mm-caret" />
            </summary>
            <div className="mm-dd-body">
              {item.children.map((c) => (
                <NavItemLink key={c.label} href={c.href} onClick={onLinkClick}>
                  <Icon name={c.icon} size={14} />
                  {c.label}
                </NavItemLink>
              ))}
            </div>
          </details>
        ) : item.dropdown === 'units' ? (
          <details key={item.label} className="mm-dd">
            <summary>
              <Icon name={item.icon} size={15} color={item.color} />
              {item.label} ({UNIT_NAV.length})
              <Icon name="chevronDown" size={13} className="mm-caret" />
            </summary>
            <div className="mm-dd-body">
              {UNIT_NAV.map((u) => (
                <details key={u.id} className="mm-unit" style={{ '--uc': UNIT_COLOR[u.color] }}>
                  <summary>
                    <span className="nav-dd-num">{u.n}</span> {u.label}
                    <Icon name="chevronDown" size={12} className="mm-caret" />
                  </summary>
                  <div className="mm-dd-body">
                    <NavItemLink href={u.href} onClick={onLinkClick} className="mm-unit-all">
                      Unit {u.n} overview
                    </NavItemLink>
                    {u.stages.map((s) => (
                      <NavItemLink key={s.href} href={s.href} onClick={onLinkClick}>
                        <span className="mm-snum">{s.num}</span> {s.name}
                      </NavItemLink>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </details>
        ) : (
          <NavItemLink key={item.label} href={item.href} className={item.className} onClick={onLinkClick}>
            <Icon name={item.icon} size={15} color={item.color} />
            {item.label}
          </NavItemLink>
        ),
      )}

      <div className="mobile-divider" />

      {loggedIn ? (
        <>
          <p className="mobile-user">{user.email}</p>
          <Link to={authRoutes.dashboard} onClick={onLinkClick}>
            <Icon name="dashboard" size={15} /> Dashboard
          </Link>
          <Link to="/dashboard/courses" onClick={onLinkClick}>
            <Icon name="rocket" size={15} /> My Courses
          </Link>
          {isStaff && (
            <Link to={authRoutes.admin} onClick={onLinkClick}>
              <Icon name="shield" size={15} /> Admin
            </Link>
          )}
          <button
            type="button"
            className="mobile-logout"
            onClick={() => {
              onLinkClick();
              logout();
            }}
          >
            <Icon name="logout" size={15} /> Log out
          </button>
        </>
      ) : (
        <div className="mobile-auth">
          <Link to={authRoutes.login} className="btn-nav-ghost" onClick={onLinkClick}>
            <Icon name="login" size={14} /> Log in
          </Link>
          <Link to={authRoutes.signup} className="btn-nav" onClick={onLinkClick}>
            <Icon name="userPlus" size={14} /> Sign up
          </Link>
        </div>
      )}

      <div className="mobile-actions">
        <Link to="/support/" className="btn-donate" style={{ fontSize: '.82rem', padding: '8px 16px' }} onClick={onLinkClick}>
          <Icon name="heart" size={13} /> Support
        </Link>
        <Link to="/learn/" className="btn-nav mobile-start-btn" onClick={onLinkClick}>
          Start Learning <Icon name="arrowRight" size={14} strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
}
