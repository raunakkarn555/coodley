import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import { TRACKS } from '../../config/learnTracks';
import '../../styles/notfound.css';

const QUICK = [
  { to: '/', icon: 'home', t: 'Home', d: 'Back to the start' },
  { to: '/learn/', icon: 'book', t: 'Learn', d: 'All tracks and courses' },
  { to: '/learn/roadmap/', icon: 'compass', t: 'Roadmap', d: 'Step-by-step units' },
  { href: '/study/', icon: 'notebook', t: 'Reading Material', d: 'Pages by topic' },
  { href: '/tools/progress-tracker/', icon: 'checkCircle', t: 'Progress Tracker', d: 'Mark your progress' },
  { to: '/ai-reality/', icon: 'brain', t: 'AI Reality', d: 'Prepare, don’t panic' },
  { to: '/community/', icon: 'users', t: 'Community', d: 'Learn with others' },
  { to: '/legal/sitemap/', icon: 'layers', t: 'Sitemap', d: 'All pages in one place' },
];

export default function NotFound() {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const go = (e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q.trim())}`); };
  return (
    <>
      <SEO title="Page Not Found" description="This page doesn't exist on Coodley." noindex />
      <main className="nf">
        <div className="nf-bg" aria-hidden="true"><i /><i /><i /><span className="nf-o1" /><span className="nf-o2" /></div>
        <section className="nf-hero">
          <p className="nf-badge"><Icon name="alert" size={14} inline /> Error 404 — page not found</p>
          <div className="nf-num" aria-hidden="true"><span>4</span><span className="nf-zero"><Icon name="compass" size={72} /></span><span>4</span></div>
          <h1>Looks like you are lost</h1>
          <p className="nf-desc">The link may be old or mistyped, or the page does not exist yet. Use the options below to continue.</p>
          <form className="nf-search" onSubmit={go} role="search">
            <Icon name="search" size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search topics: React, SQL, grammar..." aria-label="Search Coodley" />
            <button type="submit" className="btn-primary">Search</button>
          </form>
          <div className="nf-actions">
            <Link to="/" className="btn-primary">Go to homepage</Link>
            <Link to="/learn/" className="btn-ghost">View all courses</Link>
          </div>
        </section>
        <section className="nf-sec" aria-label="Useful links">
          <h2>Helpful links</h2>
          <div className="nf-grid">
            {QUICK.map((l) => {
              const inner = (<><span className="nf-ico"><Icon name={l.icon} size={18} /></span><b>{l.t}</b><small>{l.d}</small></>);
              return l.href ? <a key={l.t} href={l.href} className="nf-card">{inner}</a> : <Link key={l.t} to={l.to} className="nf-card">{inner}</Link>;
            })}
          </div>
        </section>
        <section className="nf-sec" aria-label="Learning tracks">
          <h2>Or pick a track</h2>
          <div className="nf-chips">
            {TRACKS.map((t) => <Link key={t.slug} to={`/learn/${t.slug}/`}>{t.title}</Link>)}
          </div>
          <p className="nf-foot">Found a broken link? <Link to="/contact/">Tell us</Link>.</p>
        </section>
      </main>
    </>
  );
}
