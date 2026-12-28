import InstallApp from '../ui/InstallApp';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useAuth } from '../../context/AuthContext';
import NavItemLink from './NavItemLink';
import {
  footerColumns,
  footerLegal,
  footerSocial,
  SITE_NAME,
  SITE_TAGLINE,
} from '../../config/navigation';

/**
 * THE footer. Rendered by every layout (public, auth, dashboard, admin)
 * so it is identical on every page. Content comes from config/navigation.js.
 */
export default function Footer() {
  const { user, loading, logout } = useAuth();
  // While Firebase is resolving (and during SSG) show the logged-out links,
  // exactly like the navbar, so server and client HTML match.
  const loggedIn = !!user && !loading;
  const visible = (l) => !l.auth || (l.auth === 'user' ? loggedIn : !loggedIn);

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="nav-logo" style={{ fontSize: '1.1rem', marginBottom: '4px', display: 'inline-flex' }}>
              <div className="logo-mark" style={{ width: '28px', height: '28px' }}>
                <Icon name="code" size={14} strokeWidth={2.5} />
              </div>
              {SITE_NAME}
            </Link>
            <p>{SITE_TAGLINE}</p>
            <div className="footer-social">
              {footerSocial.map((s) => (
                <NavItemLink key={s.href} href={s.href} className="social-btn" style={s.style}>
                  <Icon name={s.icon} size={13} />
                  {s.label}
                </NavItemLink>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div className={`footer-col${col.className ? ` ${col.className}` : ''}`} key={col.title}>
              <h4>{col.title}</h4>
              <div className="footer-links">
              {col.links.filter(visible).map((l) =>
                l.action === 'logout' ? (
                  <button key={l.label} type="button" className="footer-link-btn" onClick={logout}>
                    <Icon name={l.icon} size={13} />
                    {l.label}
                  </button>
                ) : (
                  <NavItemLink
                    key={l.label}
                    href={l.href}
                    className={l.className}
                    style={l.color ? { color: l.color } : undefined}
                  >
                    <Icon name={l.icon} size={13} color={l.color} />
                    {l.label}
                    {l.badge && <span className="footer-tracker-badge">{l.badge}</span>}
                  </NavItemLink>
                ),
              )}
              </div>
            </div>
          ))}
        </div>

        <InstallApp />

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p>
              Made with <span><Icon name="heartFill" size={12} inline color="#f56565" /></span> for Indian developers &nbsp;·&nbsp; © {new Date().getFullYear()} {SITE_NAME}
            </p>
            <p style={{ marginTop: '3px', fontSize: '.72rem' }}>
              No ads right now (<Link to="/support/#ads-policy" style={{ textDecoration: 'underline' }}>ads policy</Link>). We do not sell data. No fake guarantees. Just learning.
            </p>
          </div>
          <div className="footer-legal">
            {footerLegal.map((l) => (
              <NavItemLink key={l.label} href={l.href} style={l.color ? { color: l.color } : undefined}>
                {l.icon && <Icon name={l.icon} size={13} color={l.color} inline />} {l.label}
              </NavItemLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
