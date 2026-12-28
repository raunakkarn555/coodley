import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import Icon from './Icon';
import { breadcrumbListLd } from '../../lib/jsonLd';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://coodley.in';

/**
 * Visible breadcrumb trail + schema.org BreadcrumbList JSON-LD (one source of truth,
 * so the trail Google reads always matches the trail people see).
 *
 * `items` = the trail AFTER Home, root-first: [{ label, href }] with clean internal
 * paths (e.g. "/learn/"). The last item is the current page: shown as plain text
 * (aria-current="page") but its href still goes into the JSON-LD.
 */
export default function Breadcrumbs({ items = [], style }) {
  if (!items.length) return null;
  const trail = [{ label: 'Home', href: '/' }, ...items];
  const abs = (href) => `${SITE_URL}${href}`; // pass hrefs exactly as each page's canonical path
  // Every item carries an href (the current page too) so the JSON-LD has a URL for each step.
  const ld = breadcrumbListLd(trail.map((t) => ({ name: t.label, url: abs(t.href || '/') })));

  return (
    <nav aria-label="Breadcrumb" className="crumbs" style={style}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Head>
      <ol>
        {trail.map((item, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${item.label}-${i}`}>
              {i > 0 && <Icon name="chevronRight" size={12} className="crumbs-sep" />}
              {last ? (
                <span aria-current="page" className="crumbs-current" title={item.label}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.href} className="crumbs-link" aria-label={i === 0 ? 'Home' : undefined}>
                  {i === 0 && <Icon name="home" size={13} inline />}
                  <span className={i === 0 ? 'crumbs-home-label' : undefined}>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
