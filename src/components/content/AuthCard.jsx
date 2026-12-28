import { Link } from 'react-router-dom';
import SEO from '../seo/SEO';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';

export default function AuthCard({ title, subtitle, children, footer, seoTitle }) {
  return (
    <>
      <SEO title={seoTitle || title} noindex />
      <Navbar />
      <div
        style={{
          minHeight: 'calc(100vh - 120px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'calc(var(--nav-h) + 24px) 20px 40px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '400px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
          }}
        >
          <Link
            to="/"
            className="nav-logo"
            style={{ fontSize: '1rem', marginBottom: '20px', display: 'inline-flex' }}
          >
            <div className="logo-mark" style={{ width: '26px', height: '26px' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            Coodley
          </Link>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', marginBottom: '4px' }}>{title}</h1>
          {subtitle && <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: '22px' }}>{subtitle}</p>}
          {children}
          {footer && <div style={{ marginTop: '20px', fontSize: '.84rem', color: 'var(--text2)', textAlign: 'center' }}>{footer}</div>}
        </div>
      </div>
      <Footer />
    </>
  );
}
