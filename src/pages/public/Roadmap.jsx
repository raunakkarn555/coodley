import { Link, useLoaderData } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Section from '../../components/ui/Section';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import LearningPath from '../../components/content/LearningPath';
import StudyOrder from '../../components/content/StudyOrder';
import { getTree } from '../../lib/build/content';
import { UNITS, TOTALS, pct } from '../../lib/syllabus';

export async function loader() {
  // Optional: published CMS tracks (admin workspace). The syllabus below does not depend on them.
  const tree = await getTree();
  return {
    tracks: tree.map((t) => ({ id: t.id, title: t.title, description: t.description, fullPath: t.fullPath })),
  };
}

export default function Roadmap() {
  const data = useLoaderData();
  const tracks = data?.tracks || [];

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Coodley Full Stack Roadmap',
    itemListElement: UNITS.map((u, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Unit ${u.n} — ${u.name}`,
      url: `${import.meta.env.VITE_SITE_URL || 'https://coodley.in'}${u.href}`,
    })),
  };

  return (
    <>
      <SEO
        title="Roadmap"
        description={`The full Coodley roadmap: ${TOTALS.units} units, ${TOTALS.stages} stages, ${TOTALS.topics}+ topics. From Frontend to Backend, Databases, DSA, System Design, AI and Job Prep, step by step and free.`}
        path="/learn/roadmap/"
        jsonLd={[itemListLd]}
      />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Learn', href: '/learn/' }, { label: 'Roadmap', href: '/learn/roadmap/' }]} />
        <Section
          eyebrow="Complete roadmap"
          title={`One clear path. ${TOTALS.units} units. No shortcuts.`}
          subtitle="Pick a goal, follow the month-by-month order, then open any unit. You do not need to study everything."
        >
          <div className="rm-stats" role="list">
            {[
              [TOTALS.units, 'Units'],
              [TOTALS.stages, 'Stages'],
              [TOTALS.chapters, 'Chapters'],
              [TOTALS.topics, 'Topics'],
              [TOTALS.study, 'Reading pages ready'],
            ].map(([n, l]) => (
              <div className="rm-stat" role="listitem" key={l}>
                <b>{n}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>

          <div className="rm-jump">
            <a href="#learning-path">Choose your goal</a>
            <a href="#study-order">Month by month</a>
            <a href="#units">All units</a>
          </div>

          <LearningPath />

          <StudyOrder />

          <h3 className="rm-h3 rm-wrap" id="units">All {TOTALS.units} units in detail</h3>
          <div className="rm-wrap rm-units">
            {UNITS.map((u) => (
              <article key={u.id} id={u.slug} className="rm-unit" style={{ '--uc': u.hex }}>
                <header className="rm-u-head">
                  <div className="rm-u-num" aria-hidden="true">
                    {String(u.n).padStart(2, '0')}
                  </div>
                  <div className="rm-u-title">
                    <p className="rm-u-eyebrow">
                      Unit {u.n} · {u.months}
                    </p>
                    <h3>
                      <Link to={u.href}>{u.name}</Link>
                    </h3>
                    <p className="rm-u-tag">{u.tagline}</p>
                  </div>
                  <Icon name={u.icon} size={28} color={u.hex} className="rm-u-icon" />
                </header>

                <p className="rm-desc">{u.description}</p>

                <ul className="rm-out">
                  {u.outcomes.map((o) => (
                    <li key={o}>
                      <Icon name="checkCircle" size={15} inline color={u.hex} /> {o}
                    </li>
                  ))}
                </ul>

                <div className="rm-meta">
                  <span>
                    <Icon name="layers" size={13} inline /> {u.stages.length} stages
                  </span>
                  <span>
                    <Icon name="notebook" size={13} inline /> {u.chapterCount} chapters
                  </span>
                  <span>
                    <Icon name="target" size={13} inline /> {u.count} topics
                  </span>
                  <span>
                    <Icon name="book" size={13} inline /> {u.study > 0 ? `${u.study} reading pages ready` : 'reading pages coming soon'}
                  </span>
                </div>
                <div className="rm-bar" role="progressbar" aria-valuenow={pct(u.study, u.count)} aria-valuemin="0" aria-valuemax="100" aria-label={`Unit ${u.n} reading pages ready`}>
                  <i style={{ width: `${pct(u.study, u.count)}%` }} />
                </div>

                <details className="rm-fold">
                <summary>View {u.stages.length} stages</summary>
                <table className="rm-stages">
                  <caption className="sr-only">Stages of Unit {u.n}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Stage</th>
                      <th scope="col">What you will learn</th>
                      <th scope="col">Chapters</th>
                      <th scope="col">Topics</th>
                      <th scope="col">Read</th>
                    </tr>
                  </thead>
                  <tbody>
                    {u.stages.map((s) => (
                      <tr key={s.id}>
                        <th scope="row">
                          <Link to={s.href}>
                            <span className="rm-s-num">{s.num}</span> {s.name}
                          </Link>
                        </th>
                        <td className="rm-s-blurb">{s.blurb}</td>
                        <td>{s.chapters.length}</td>
                        <td>{s.count}</td>
                        <td>
                          {s.hub ? (
                            <a href={s.hub} className="rm-read">
                              Read ({s.study})
                            </a>
                          ) : (
                            <span className="rm-soon">Soon</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </details>

                <div className="rm-actions">
                  <Link to={u.href} className="btn-primary rm-btn">
                    Full details of Unit {u.n}
                  </Link>
                  <a href="/tools/progress-tracker/" className="btn-ghost rm-btn">
                    Open in Tracker
                  </a>
                </div>
              </article>
            ))}
          </div>

          {tracks.length > 0 && (
            <div className="rm-wrap">
              <h3 className="rm-h3">
                <Icon name="book" size={18} inline /> Written lessons (courses)
              </h3>
              <div className="rm-tracks">
                {tracks.map((t) => (
                  <a key={t.id} href={`/learn/${t.fullPath}`} className="rm-track">
                    <b>{t.title}</b>
                    <span>{t.description}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="rm-wrap rm-cta">
            <h3>Where should you start?</h3>
            <p>Completely new? Start with Stage 1.1 (HTML5), study one topic today and tick it in the Tracker. Already know the basics? Take a stage test first and skip what you pass.</p>
            <div className="rm-actions" style={{ justifyContent: 'center' }}>
              <a href="/study/html-accessibility/" className="btn-primary rm-btn">
                Start reading Stage 1.1
              </a>
              <a href="/tools/progress-tracker/" className="btn-ghost rm-btn">
                Progress Tracker
              </a>
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}
