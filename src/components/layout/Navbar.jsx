import { Link } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle';
import Icon from '../ui/Icon';
import { useMobileMenu } from '../../hooks/useMobileMenu';
import '../../styles/search.css';
import MobileMenu from './MobileMenu';
import AuthButtons from './AuthButtons';
import NavItemLink from './NavItemLink';
import NavDropdown from './NavDropdown';
import { primaryNav, SITE_NAME } from '../../config/navigation';

export default function Navbar() {
  const { open, toggle, close } = useMobileMenu();

  return (
    <>
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo" onClick={close}>
          <div className="logo-mark">
            <Icon name="code" size={18} strokeWidth={2.5} />
          </div>
          {SITE_NAME}
        </Link>

        <ul className="nav-links">
          {primaryNav.map((item) =>
            item.dropdown ? (
              <NavDropdown key={item.label} item={item} />
            ) : (
              <li key={item.label}>
                <NavItemLink href={item.href} className={item.className}>
                  <Icon name={item.icon} size={14} color={item.color} />
                  {item.shortLabel || item.label}
                </NavItemLink>
              </li>
            ),
          )}
        </ul>

        <div className="nav-right">
          <Link to="/support/" className="btn-donate nav-donate" style={{ padding: '7px 14px', fontSize: '.78rem' }}>
            <Icon name="heart" size={13} />
            <span>Support</span>
          </Link>

          <Link to="/search" className="nav-search" aria-label="Search" title="Search" onClick={close}>
            <Icon name="search" size={16} />
          </Link>

          <ThemeToggle />

          <AuthButtons />

          <button
            className={`nav-hamburger${open ? ' is-open' : ''}`}
            id="hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobileMenu"
            onClick={toggle}
          >
            <Icon name={open ? 'x' : 'menu'} size={18} />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav-overlay${open ? ' open' : ''}`} id="mobileOverlay" onClick={close} />
      <MobileMenu open={open} onLinkClick={close} />
    </>
  );
}
