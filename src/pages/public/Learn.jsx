import SearchBox from '../../components/ui/SearchBox';
import { Link, useLoaderData } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { getTree } from '../../lib/build/content';
import { courseLd } from '../../lib/jsonLd';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { UNITS, TOTALS, pct } from '../../lib/syllabus';

export async function loader() {
  const tree = await getTree();
  // Root-level tracks only — their own sub-tree pages (modules, lessons)
  // live at /learn/<fullPath> via the LearnNode catch-all route.
  return {
    tracks: tree.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description,
      fullPath: t.fullPath,
      childCount: (t.children || []).length,
    })),
  };
}

export default function Learn() {
  const { tracks } = useLoaderData();

  return (
    <>
      <SEO
        title="Learn"
        description="The full Coodley curriculum, from CS foundations to React and Node.js, free and in sequence."
        path="/learn/"
        jsonLd={tracks.map((t) => courseLd(t))}
      />
      <div className="page-pad">
        <SearchBox />
        <Breadcrumbs items={[{ label: 'Learn', href: '/learn/' }]} />
        <Section eyebrow="Curriculum" title="Everything, in the right order" subtitle="Every track is free to read (with a free account), from CS basics to production-ready developer.">
          <div style={{ maxWidth: '1100px', margin: '0 auto 48px' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', marginBottom: '6px' }}>
              <Icon name="compass" size={18} inline /> 12 units — the full syllabus
            </h3>
            <p style={{ color: 'var(--text2)', fontSize: '.9rem', marginBottom: '18px' }}>
              {TOTALS.stages} stages · {TOTALS.chapters} chapters · {TOTALS.topics} topics. Click any unit to see its stages, chapters and topics.
            </p>
            <div className="lu-grid">
              {UNITS.map((u) => (
                <Link key={u.id} to={u.href} className="lu-card" style={{ '--uc': u.hex }}>
                  <div className="lu-top">
                    <span className="lu-num">{String(u.n).padStart(2, '0')}</span>
                    <Icon name={u.icon} size={22} color={u.hex} />
                  </div>
                  <h4>{u.name}</h4>
                  <p>{u.tagline}</p>
                  <div className="lu-meta">
                    {u.stages.length} stages · {u.count} topics · {u.months}
                  </div>
                  <div className="rm-bar" aria-hidden="true">
                    <i style={{ width: `${pct(u.study, u.count)}%` }} />
                  </div>
                  <span className="lu-read">{u.study > 0 ? `${u.study} reading pages ready` : 'Reading pages jald'}</span>
                </Link>
              ))}
            </div>
          </div>

          {tracks.length > 0 && (
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', margin: '0 auto 16px', maxWidth: '1100px' }}>
              <Icon name="book" size={18} inline /> Written lessons (courses)
            </h3>
          )}
          {tracks.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text2)', fontSize: '.9rem' }}>
              Written lesson tracks will be published soon. Until then, start with the units above and the{' '}
              <a href="/study/" style={{ color: 'var(--accent)' }}>reading material</a>.
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
              {tracks.map((t) => (
                <Card key={t.id}>
                  <h3 style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}>{t.title}</h3>
                  <p style={{ color: 'var(--text2)', fontSize: '.9rem', marginBottom: '16px' }}>{t.description}</p>
                  <p style={{ color: 'var(--text3)', fontSize: '.78rem', marginBottom: '12px' }}>{t.childCount} modules</p>
                  <Button variant="ghost" href={`/learn/${t.fullPath}`}>
                    Explore →
                  </Button>
                </Card>
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/learn/roadmap/" className="btn-nav">
              See the full roadmap
            </Link>{' '}
            <a href="/study/" className="btn-nav-ghost" style={{ marginLeft: '8px' }}>
              Reading material
            </a>
          </div>
        </Section>
      </div>
    </>
  );
}
