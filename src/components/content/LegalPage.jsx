import { Link } from 'react-router-dom';
import Breadcrumbs from '../ui/Breadcrumbs';
import SEO from '../seo/SEO';
import Icon from '../ui/Icon';
import '../../styles/info-pages.css';

/** Section inside a legal page — `id` powers the table-of-contents jump links. */
export function LegalSection({ id, title, children }) {
  return (
    <div className="legal-sec">
      <h2 id={id}>{title}</h2>
      {children}
    </div>
  );
}

/** Horizontally-scrollable table (never breaks the layout on phones). */
export function LegalTable({ head, rows }) {
  return (
    <div className="legal-table-wrap">
      <table className="legal-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PAGES = [['/legal/terms/', 'Terms'], ['/legal/privacy/', 'Privacy'], ['/legal/cookies/', 'Cookies'], ['/community/rules/', 'Guidelines']];

/**
 * Shared shell for Terms / Privacy / Cookie Policy / Community rules.
 * `toc` = [{ id, title }] renders a numbered, clickable contents box.
 */
export default function LegalPage({ title, description, path, updated, toc, showLawyerNote = true, summary, children }) {
  return (
    <>
      <SEO title={title} description={description} path={path} />
      <div className="page-pad">
        <div className="legal-wrap legal-pro">
          <Breadcrumbs items={[{ label: path?.startsWith('/community') ? 'Community' : 'Legal', href: path?.startsWith('/community') ? '/community/' : '/legal/sitemap/' }, { label: title, href: path || '/' }]} style={{ margin: '0 0 16px' }} />
          <header className="legal-hero" id="top">
            <h1 className="legal-h1">{title}</h1>
            <p>{description}</p>
            {updated && <p className="legal-meta">Last updated: {updated}</p>}
            <div className="legal-tabs">
              {PAGES.map(([to, label]) => <Link key={to} to={to} aria-current={to === path ? 'page' : undefined}>{label}</Link>)}
            </div>
          </header>

          {summary && (
            <div className="legal-summary">
              <h2>In short</h2>
              <ul>{summary.map((t) => <li key={t}>{t}</li>)}</ul>
              <p>This summary helps you read. The full text below is what applies.</p>
            </div>
          )}

          <div className={toc?.length ? 'legal-cols' : undefined}>

          {toc?.length > 0 && (
            <nav className="legal-toc" aria-label="Contents">
              <p className="legal-toc-title">Contents</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="legal-body">
            {children}
            <p><a href="#top">↑ Back to top</a></p>
          </div>
          </div>

          {showLawyerNote && (
            <div className="legal-note">
              <Icon name="alert" size={14} inline /> This is a draft, not legal advice. Before taking payments and subscriptions live, have a lawyer
              verify it (especially the refund policy, GST/tax and governing-law sections).
            </div>
          )}
        </div>
      </div>
    </>
  );
}
