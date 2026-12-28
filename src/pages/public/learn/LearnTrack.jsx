import { Link } from 'react-router-dom';
import SEO from '../../../components/seo/SEO';
import Icon from '../../../components/ui/Icon';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import { TRACKS } from '../../../config/learnTracks';
import { UNITS } from '../../../lib/syllabus';
import '../../../styles/tracks.css';
import EnrollNotice from '../../../components/courses/EnrollNotice';
import ShareButton from '../../../components/ui/ShareButton';

const CHAPTERS = new Map();
UNITS.forEach((u) => u.stages.forEach((s) => s.chapters.forEach((c) => CHAPTERS.set(c.id, { chapter: c, stage: s, unit: u }))));

const resolve = (ids) => ids.map((id) => CHAPTERS.get(id)).filter(Boolean);
const countTopics = (ids) => resolve(ids).reduce((n, r) => n + r.chapter.topics.length, 0);
const firstLink = (ids) => {
  for (const r of resolve(ids)) { const t = r.chapter.topics.find((x) => x[2]); if (t) return t[2]; }
  return null;
};
const SHOW = 14;

function TrackHub({ track }) {
  const total = track.lessons.reduce((n, l) => n + countTopics(l.chapters), 0);
  return (
    <>
      <SEO title={`${track.title} — Learning track`} description={`${track.tagline} ${track.lessons.length} lessons linked to real roadmap chapters. Coodley, free.`} path={`/learn/${track.slug}/`} />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Learn', href: '/learn/' }, { label: track.title, href: `/learn/${track.slug}/` }]} />
        <div className="tk" style={{ '--tc': track.color }}>
          <header className="tk-hero">
            <span className="tk-ico"><Icon name={track.icon} size={24} /></span>
            <p className="tk-eyebrow">Learning track</p>
            <h1>{track.title}</h1>
            <p className="tk-lead">{track.tagline}</p>
            <div className="tk-actions">
              <Link to="/learn/roadmap/" className="btn-primary">Full roadmap</Link>
              <Link to="/study/" className="btn-ghost">Reading material</Link>
              <ShareButton path={`/learn/${track.slug}/`} title={track.title} />
            </div>
          </header>
          {track.gap && (
            <p className="tk-note">
              <b>An honest note:</b> the Coodley roadmap does not have dedicated {track.title} material yet. The lessons below are a stopgap: roadmap chapters that help with the concepts (language-agnostic). A separate Python chapter is still to be added.
            </p>
          )}
          <section className="tk-sec">
            <h2>{track.lessons.length} lessons</h2>
            <p className="tk-sub">{total} topics from roadmap chapters. Each lesson has links to the actual reading pages below.</p>
            <div className="tk-grid">
              {track.lessons.map((l, i) => (
                <Link key={l.slug} to={`/learn/${track.slug}/${l.slug}/`} className="tk-card">
                  <span className="n">Lesson {String(i + 1).padStart(2, '0')}</span>
                  <h3>{l.title}</h3>
                  <p>{l.blurb}</p>
                  <span className="meta"><Icon name="notebook" size={13} /> {countTopics(l.chapters)} topics</span>
                  <Icon name="arrowRight" size={16} className="go" />
                </Link>
              ))}
            </div>
          </section>
          <section className="tk-sec">
            <h2>Baaki tracks</h2>
            <div className="tk-other">
              {TRACKS.filter((t) => t.slug !== track.slug).map((t) => <Link key={t.slug} to={`/learn/${t.slug}/`}>{t.title}</Link>)}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function Lesson({ track, lesson, prev, next }) {
  const rows = resolve(lesson.chapters);
  const start = firstLink(lesson.chapters);
  return (
    <>
      <SEO title={`${lesson.title} — ${track.title}`} description={`${lesson.blurb} With links to the Coodley roadmap reading pages.`} path={`/learn/${track.slug}/${lesson.slug}/`} />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Learn', href: '/learn/' }, { label: track.title, href: `/learn/${track.slug}/` }, { label: lesson.title, href: `/learn/${track.slug}/${lesson.slug}/` }]} />
        <div className="tk" style={{ '--tc': track.color }}>
          <header className="tk-hero">
            <span className="tk-ico"><Icon name={track.icon} size={24} /></span>
            <p className="tk-eyebrow">{track.title} · Lesson {track.lessons.findIndex((l) => l.slug === lesson.slug) + 1} of {track.lessons.length}</p>
            <h1>{lesson.title}</h1>
            <p className="tk-lead">{lesson.blurb}</p>
            <div className="tk-actions">
              {start ? <a href={start} className="btn-primary">Start reading</a> : <Link to={rows[0] ? rows[0].stage.href : '/learn/roadmap/'} className="btn-primary">View in roadmap</Link>}
              <Link to={`/learn/${track.slug}/`} className="btn-ghost">{track.title} track</Link>
              <ShareButton title={lesson.title} />
            </div>
          </header>
          <EnrollNotice unitId={rows[0]?.unit.id} stageId={rows[0]?.stage.id} />
          {track.gap && <p className="tk-note">{track.title} has no dedicated material in the roadmap yet; this lesson only shows chapters on related concepts.</p>}
          <section className="tk-sec">
            <h2>What this lesson covers</h2>
            <p className="tk-sub">These topics come from roadmap chapters. Linked topics have a reading page ready.</p>
            {rows.map(({ chapter, stage, unit }) => {
              const shown = chapter.topics.slice(0, SHOW);
              return (
                <article key={chapter.id} className="tk-chap" style={{ '--tc': unit.hex }}>
                  <header>
                    <h3>{chapter.name}</h3>
                    <Link to={stage.href}>Stage {stage.num} · {stage.name}</Link>
                  </header>
                  <ul className="tk-topics">
                    {shown.map((t) => (
                      <li key={t[0]}>{t[2] ? <a href={t[2]}>{t[0]}</a> : <span>{t[0]}</span>}</li>
                    ))}
                  </ul>
                  {chapter.topics.length > SHOW && (
                    <p className="tk-more">+ {chapter.topics.length - SHOW} more topics. <Link to={stage.href}>Full chapter in the roadmap</Link></p>
                  )}
                </article>
              );
            })}
          </section>
          <nav className="tk-nav" aria-label="Lessons">
            {prev ? <Link to={`/learn/${track.slug}/${prev.slug}/`}><small>Pichhla lesson</small>{prev.title}</Link> : <span />}
            {next ? <Link to={`/learn/${track.slug}/${next.slug}/`}><small>Next lesson</small>{next.title}</Link> : <Link to={`/learn/${track.slug}/`}><small>Track complete</small>{track.title} : all lessons</Link>}
          </nav>
        </div>
      </div>
    </>
  );
}

export default function LearnTrackPage({ route }) {
  return route.lesson ? <Lesson {...route} /> : <TrackHub track={route.track} />;
}
