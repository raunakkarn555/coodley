import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import '../../styles/info-pages.css';
import { footerColumns, isStaticPath } from '../../config/navigation';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { UNITS } from '../../lib/syllabus';
import { TRACKS } from '../../config/learnTracks';


const platformLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'How to use Coodley', href: '/guide/' },
  { label: 'Code Playground', href: '/tools/code-playground/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Full Stack course', href: '/courses/full-stack/' },
  { label: 'English course', href: '/courses/english/' },
  { label: 'frontend course', href: '/courses/frontend/' },
  { label: 'backend course', href: '/courses/backend/' },
  { label: 'dsa course', href: '/courses/dsa/' },
  { label: 'databases course', href: '/courses/databases/' },
  { label: 'system-design course', href: '/courses/system-design/' },
  { label: 'cs-fundamentals course', href: '/courses/cs-fundamentals/' },
  { label: 'lld course', href: '/courses/lld/' },
  { label: 'ai course', href: '/courses/ai/' },
  { label: 'job-prep course', href: '/courses/job-prep/' },
  { label: 'English practice (12-week plan)', href: '/english-practice/' },
  { label: 'Revise (spaced repetition)', href: '/revise/' },
  { label: 'Course completion', href: '/certificate/' },
  { label: 'Progress card', href: '/profile-card/' },
  { label: 'My Path (login)', href: '/dashboard/my-path' },
  { label: 'Learn', href: '/learn/' },
  { label: 'Roadmap', href: '/learn/roadmap/' },
  { label: 'Reading Material', href: '/study/' },
  { label: 'Progress Tracker', href: '/tools/progress-tracker/' },
  { label: 'AI Reality', href: '/ai-reality/' },
  { label: 'AI: what it can do', href: '/ai-reality/what-ai-can-do/' },
  { label: 'AI: what it cannot do', href: '/ai-reality/what-ai-cannot-do/' },
  { label: 'Future skills', href: '/ai-reality/future-skills/' },
  { label: 'How to survive', href: '/ai-reality/how-to-survive/' },
  { label: 'Community', href: '/community/' },
  { label: 'Tools', href: '/tools/' },
  { label: 'Support', href: '/support/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Terms of Service', href: '/legal/terms/' },
  { label: 'Privacy Policy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookie-policy/' },
];

export default function HtmlSitemap() {
  const [query, setQuery] = useState('');
  const groups = [
    { title: 'Platform', links: platformLinks },
    { title: 'Learning tracks', links: TRACKS.map((t) => ({ label: t.title, href: `/learn/${t.slug}/` })) },
    { title: 'Roadmap units', links: UNITS.map((u) => ({ label: `Unit ${u.n}: ${u.name}`, href: u.href })) },
    ...footerColumns.map((col) => ({ title: col.title, links: col.links.filter((l) => l.href && l.auth !== 'user') })),
  ];
  const q = query.trim().toLowerCase();
  const shown = groups.map((g) => ({ ...g, links: g.links.filter((l) => l.label.toLowerCase().includes(q)) })).filter((g) => g.links.length);

  return (
    <>
      <SEO title="Sitemap" description="All Coodley pages in one place." path="/legal/sitemap/" />
      <div className="page-pad smap">
        <Breadcrumbs items={[{ label: 'Sitemap', href: '/legal/sitemap/' }]} />
        <header className="smap-head">
          <h1>All pages</h1>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages" aria-label="Search pages" />
        </header>
        {shown.length === 0 && <p className="smap-empty" role="status">No page matches “{query}”. Try a shorter word.</p>}
        <div className="smap-grid">
          {shown.map((g) => (
            <section key={g.title} className="smap-card">
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    {!l.href.startsWith('/') || isStaticPath(l.href) ? <a href={l.href}>{l.label}</a> : <Link to={l.href}>{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
