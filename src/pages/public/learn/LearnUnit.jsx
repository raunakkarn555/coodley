import { Link, useParams } from 'react-router-dom';
import SEO from '../../../components/seo/SEO';
import Icon from '../../../components/ui/Icon';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import NotFound from '../NotFound';
import { UNITS, UNIT_SLUGS, getUnitBySlug, getUnitNeighbours, CAT_LABEL, pct } from '../../../lib/syllabus';
import EnrollNotice from '../../../components/courses/EnrollNotice';
import ShareButton from '../../../components/ui/ShareButton';

export function getStaticPaths() {
  return UNIT_SLUGS.map((s) => `learn/roadmap/${s}`);
}

export default function LearnUnit() {
  const { unit: slug } = useParams();
  const u = getUnitBySlug(slug);
  if (!u) return <NotFound />;
  const { prev, next } = getUnitNeighbours(slug);
  const site = import.meta.env.VITE_SITE_URL || 'https://coodley.in';

  const courseLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `Unit ${u.n} — ${u.name}`,
    description: u.description,
    url: `${site}${u.href}`,
    isAccessibleForFree: true,
    inLanguage: 'hi-Latn',
    provider: { '@type': 'Organization', name: 'Coodley', url: site },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: u.months },
    syllabusSections: u.stages.map((s) => ({ '@type': 'Syllabus', name: `Stage ${s.num} — ${s.name}`, description: s.blurb })),
  };

  return (
    <>
      <SEO
        title={`Unit ${u.n}: ${u.name} — Roadmap`}
        description={`${u.tagline} ${u.stages.length} stages, ${u.chapterCount} chapters, ${u.count} topics — ${u.months}. Coodley roadmap, free.`}
        path={u.href}
        jsonLd={[courseLd]}
      />
      <div className="page-pad">
        <Breadcrumbs
          items={[
            { label: 'Learn', href: '/learn/' },
            { label: 'Roadmap', href: '/learn/roadmap/' },
            { label: `Unit ${u.n} — ${u.name}`, href: u.href },
          ]}
        />
        <div className="rm-wrap rm-page" style={{ '--uc': u.hex }}>
          <EnrollNotice unitId={u.id} />
          <header className="rm-hero">
            <div className="rm-u-num" aria-hidden="true">
              {String(u.n).padStart(2, '0')}
            </div>
            <div>
              <p className="rm-u-eyebrow">
                Unit {u.n} of {UNITS.length} · {u.months}
              </p>
              <h1 className="rm-h1">{u.name}</h1>
              <p className="rm-u-tag">{u.tagline}</p>
            </div>
          </header>

          <p className="rm-desc">{u.description}</p>
          <ShareButton path={u.href} title={u.name} style={{ marginBottom: 14 }} />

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
              <Icon name="book" size={13} inline /> {u.study > 0 ? `${u.study} / ${u.count} reading pages ready` : 'reading pages coming soon'}
            </span>
          </div>
          <div className="rm-bar" role="progressbar" aria-valuenow={pct(u.study, u.count)} aria-valuemin="0" aria-valuemax="100" aria-label="Reading pages ready">
            <i style={{ width: `${pct(u.study, u.count)}%` }} />
          </div>

          <div className="rm-grid2">
            <section className="rm-box" aria-labelledby="h-out">
              <h2 id="h-out" className="rm-h3">
                <Icon name="target" size={18} inline /> What you can do after this unit
              </h2>
              <ul className="rm-out">
                {u.outcomes.map((o) => (
                  <li key={o}>
                    <Icon name="checkCircle" size={15} inline color={u.hex} /> {o}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rm-box" aria-labelledby="h-pre">
              <h2 id="h-pre" className="rm-h3">
                <Icon name="lightbulb" size={18} inline /> Before you start
              </h2>
              <p className="rm-lead">
                <b>Prerequisite:</b> {u.prereq}
              </p>
              <ul className="rm-tips">
                {u.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          </div>

          {u.projects?.length > 0 && (
            <section className="rm-box" aria-labelledby="h-proj">
              <h2 id="h-proj" className="rm-h3">
                <Icon name="rocket" size={18} inline /> Projects in this unit
              </h2>
              <div className="rm-pills">
                {u.projects.map((p) => (
                  <span key={p} className="rm-pill">
                    {p}
                  </span>
                ))}
              </div>
            </section>
          )}

          <nav className="rm-toc" aria-label={`Stages of Unit ${u.n}`}>
            {u.stages.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <span className="rm-s-num">{s.num}</span> {s.name}
              </a>
            ))}
          </nav>

          {u.stages.map((s) => (
            <section key={s.id} id={s.id} className="rm-stage" aria-labelledby={`h-${s.id}`}>
              <div className="rm-stage-head">
                <h2 id={`h-${s.id}`}>
                  <Link to={s.href} className="rm-h-link">
                    <span className="rm-s-num">Stage {s.num}</span> {s.name}
                  </Link>
                </h2>
                <p className="rm-lead">{s.blurb}</p>
                <div className="rm-meta">
                  <span>{s.chapters.length} chapters</span>
                  <span>{s.count} topics</span>
                  <Link to={s.href} className="rm-read">
                    Stage page
                  </Link>
                  {s.hub ? (
                    <a href={s.hub} className="rm-read">
                      Reading pages kholo ({s.study})
                    </a>
                  ) : (
                    <span className="rm-soon">Reading pages jald</span>
                  )}
                </div>
              </div>

              {s.chapters.map((c) => (
                <details key={c.id} className="rm-chap" id={c.id}>
                  <summary>
                    <span className="rm-c-name">{c.name}</span>
                    <span className="rm-c-count">
                      {c.count} topics{c.study > 0 ? ` · ${c.study} to read` : ''}
                    </span>
                  </summary>
                  <ol className="rm-topics">
                    {c.topics.map(([name, cat, link], i) => (
                      <li key={i}>
                        <span className={`rm-cat rm-cat-${cat}`}>{CAT_LABEL[cat] || 'Theory'}</span>
                        {link ? (
                          <a href={link} className="rm-t-link">
                            {name}
                          </a>
                        ) : (
                          <span className="rm-t-name">{name}</span>
                        )}
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </section>
          ))}

          <div className="rm-actions">
            <a href="/tools/progress-tracker/" className="btn-primary rm-btn">
              Mark progress in the Tracker
            </a>
            <Link to="/learn/roadmap/" className="btn-ghost rm-btn">
              Full roadmap
            </Link>
          </div>

          <nav className="rm-pn" aria-label="Pichla / agla unit">
            {prev ? (
              <Link to={prev.href} rel="prev">
                <small>Pichla unit</small>
                Unit {prev.n} — {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={next.href} rel="next" className="rm-pn-next">
                <small>Agla unit</small>
                Unit {next.n} — {next.name}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
