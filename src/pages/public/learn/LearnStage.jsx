import { Link, useParams } from 'react-router-dom';
import SEO from '../../../components/seo/SEO';
import Icon from '../../../components/ui/Icon';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import NotFound from '../NotFound';
import { STAGE_PATHS, getStage, CAT_LABEL, pct } from '../../../lib/syllabus';
import EnrollNotice from '../../../components/courses/EnrollNotice';
import ShareButton from '../../../components/ui/ShareButton';

export function getStaticPaths() {
  return STAGE_PATHS.map((p) => `learn/roadmap/${p}`);
}

export default function LearnStage() {
  const { unit: unitSlug, stage: stageSlug } = useParams();
  const found = getStage(unitSlug, stageSlug);
  if (!found) return <NotFound />;
  const { unit: u, stage: s, prev, next } = found;
  const site = import.meta.env.VITE_SITE_URL || 'https://coodley.in';
  const chapterCount = s.chapters.length;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `Stage ${s.num} — ${s.name}`,
    description: s.blurb,
    url: `${site}${s.href}`,
    isAccessibleForFree: true,
    inLanguage: 'hi-Latn',
    provider: { '@type': 'Organization', name: 'Coodley', url: site },
    hasPart: s.chapters.map((c) => ({ '@type': 'Course', name: c.name })),
  };

  return (
    <>
      <SEO
        title={`Stage ${s.num}: ${s.name} — Unit ${u.n} ${u.name}`}
        description={`${s.blurb} ${chapterCount} chapters, ${s.count} topics. Coodley roadmap — free.`}
        path={s.href}
        jsonLd={[ld]}
      />
      <div className="page-pad">
        <Breadcrumbs
          items={[
            { label: 'Learn', href: '/learn/' },
            { label: 'Roadmap', href: '/learn/roadmap/' },
            { label: `Unit ${u.n} — ${u.name}`, href: u.href },
            { label: `Stage ${s.num}`, href: s.href },
          ]}
        />
        <div className="rm-wrap rm-page" style={{ '--uc': u.hex }}>
          <EnrollNotice unitId={u.id} stageId={s.id} />
          <header className="rm-hero">
            <div className="rm-u-num" aria-hidden="true">
              {s.num}
            </div>
            <div>
              <p className="rm-u-eyebrow">
                <Link to={u.href} className="rm-eye-link">
                  Unit {u.n} — {u.name}
                </Link>{' '}
                · Stage {s.num}
              </p>
              <h1 className="rm-h1">{s.name}</h1>
              <p className="rm-u-tag">{s.blurb}</p>
            </div>
          </header>

          <div className="rm-meta">
            <span>
              <Icon name="notebook" size={13} inline /> {chapterCount} chapters
            </span>
            <span>
              <Icon name="target" size={13} inline /> {s.count} topics
            </span>
            <span>
              <Icon name="book" size={13} inline /> {s.study > 0 ? `${s.study} / ${s.count} reading pages ready` : 'reading pages coming soon'}
            </span>
          </div>
          <div className="rm-bar" role="progressbar" aria-valuenow={pct(s.study, s.count)} aria-valuemin="0" aria-valuemax="100" aria-label="Reading pages ready">
            <i style={{ width: `${pct(s.study, s.count)}%` }} />
          </div>

          <div className="rm-actions" style={{ marginBottom: 18 }}>
            {s.hub ? (
              <a href={s.hub} className="btn-primary rm-btn">
                Start with the reading pages
              </a>
            ) : (
              <span className="rm-soon" style={{ alignSelf: 'center' }}>
                Reading pages for this stage are coming soon — see the topics in the Tracker meanwhile.
              </span>
            )}
            <a href="/tools/progress-tracker/" className="btn-ghost rm-btn">
              Tracker me kholo
            </a>
            <ShareButton path={s.href} title={s.name} className="btn-ghost rm-btn" />
          </div>

          <nav className="rm-toc" aria-label="Chapters">
            {s.chapters.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.name}
              </a>
            ))}
          </nav>

          {s.chapters.map((c, ci) => (
            <section key={c.id} id={c.id} className="rm-stage" aria-labelledby={`h-${c.id}`}>
              <div className="rm-stage-head">
                <h2 id={`h-${c.id}`}>
                  <span className="rm-s-num">Ch {ci + 1}</span> {c.name}
                </h2>
                <div className="rm-meta">
                  <span>{c.count} topics</span>
                  {c.study > 0 && <span className="rm-read">{c.study} reading pages ready</span>}
                </div>
              </div>
              <ol className="rm-topics" style={{ paddingLeft: 24 }}>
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
            </section>
          ))}

          <nav className="rm-pn" aria-label="Pichla / agla stage">
            {prev ? (
              <Link to={prev.stage.href} rel="prev">
                <small>Pichla stage</small>
                Stage {prev.stage.num} — {prev.stage.name}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={next.stage.href} rel="next" className="rm-pn-next">
                <small>Agla stage</small>
                Stage {next.stage.num} — {next.stage.name}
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
