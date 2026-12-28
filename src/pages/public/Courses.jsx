import { courseImg } from '../../config/courseImages';
import CourseCard from '../../components/ui/course-card';
import ShareButton from '../../components/ui/ShareButton';
import CardFanCarousel from '../../components/ui/card-fan-carousel';
import SearchBox from '../../components/ui/SearchBox';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import EnrollButton from '../../components/courses/EnrollButton';
import { useCourseDialog } from '../../components/courses/CourseDialog';
import CertificateStatus from '../../components/courses/CertificateStatus';
import CloudUpsell from '../../components/courses/CloudUpsell';
import HowToRead from '../../components/courses/HowToRead';
import { COURSES, COURSE_BY_SLUG } from '../../config/courses';
import { useEffect, useState } from 'react';
import { useEnrollment } from '../../lib/enrollment';
import { allCourseStatus } from '../../lib/trackerStats';
import { unitsOf } from '../../lib/courseUnits';
import '../../styles/courses.css';
import '../../styles/course-ux.css';

const CATS = [
  ['all', 'All', null],
  ['web', 'Web development', 'full-stack frontend backend html-mastery css-mastery javascript-mastery typescript nodejs-express sql-mongodb react-nextjs react-native databases'],
  ['code', 'Programming and CS', 'dsa cpp java python oop-mastery lld system-design cs-fundamentals git-linux devops-cloud'],
  ['data', 'Data and AI', 'ai gen-ai-llm-rag maths-for-ai data-analytics'],
  ['career', 'English and career', 'english english-grammar communication-skills confidence-body-language aptitude-reasoning job-prep placement-crash'],
];
const firstLesson = (c, us) => c.start || (c.stages ? us[0].stages[0].href : us[0].href);

const sum = (us, k) => us.reduce((n, u) => n + u[k], 0);
const FEATURED = ['full-stack', 'frontend', 'backend', 'dsa', 'python', 'javascript-mastery', 'react-nextjs', 'english', 'gen-ai-llm-rag', 'data-analytics', 'java'];
const FAN_CARDS = FEATURED.map((slug) => ({ imgUrl: courseImg(slug), title: COURSE_BY_SLUG[slug].short, linkUrl: `/courses/${slug}/` }));

export function CoursesHub() {
  const { enrolled, toggle, cloud, error } = useEnrollment();
  const { ask, joined, dialog } = useCourseDialog({ enrolled, toggle, cloud });
  const [status, setStatus] = useState([]);
  useEffect(() => { setStatus(allCourseStatus()); }, []);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const slugs = CATS.find((x) => x[0] === cat)[2]?.split(' ');
  const q = query.trim().toLowerCase();
  const shown = COURSES.filter((c) => (!slugs || slugs.includes(c.slug)) && `${c.title} ${c.tagline}`.toLowerCase().includes(q));
  const mine = COURSES.filter((c) => enrolled.includes(c.slug));
  return (
    <>
      <SEO title="Free courses" description="Free Coodley courses: Full Stack, Frontend, Backend, DSA, System Design, English and more. Enroll in only what you need." path="/courses/" />
      <div className="page-pad">
        <SearchBox />
        <Breadcrumbs items={[{ label: 'Courses', href: '/courses/' }]} />
        <header className="cs-hero">
          <p className="cs-eyebrow">Courses</p>
          <h1>Pick your course. <span>All of them are FREE.</span></h1>
          <p className="cs-lead">Take one topic, such as DSA or Frontend, or the complete Full Stack path.</p>
        </header>
        <ol className="cux-steps" aria-label="How to start">
          <li><b>1. Pick</b> Search or choose a category.</li>
          <li><b>2. Enroll</b> It is free and saved to My courses.</li>
          <li><b>3. Read</b> Open the first lesson and follow the order.</li>
        </ol>
        <CardFanCarousel cards={FAN_CARDS} />
        {mine.length > 0 && (
          <section className="cs-mine" aria-label="My courses">
            <h2><Icon name="trophy" size={20} inline /> My courses</h2>
            <div className="ccx-grid">
              {mine.map((c) => {
                const pct = status.find((x) => x.course.slug === c.slug)?.pct || 0;
                return (
                  <CourseCard key={c.slug} course={c} badge="Enrolled" progress={pct} stats={[[`${pct}%`, 'Progress'], [sum(unitsOf(c), 'count'), 'Topics']]}>
                    <Link to={firstLesson(c, unitsOf(c))} className="ccx-main">Continue learning</Link>
                    <Link to={`/courses/${c.slug}/`}>Details</Link>
                  </CourseCard>
                );
              })}
            </div>
          </section>
        )}
        {mine.length > 0 && <CloudUpsell />}
        <section className="cs-sec">
          <h2>All courses</h2>
          <div className="cux-find">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses, e.g. React or English" aria-label="Search courses" />
            <div className="cux-chips" role="group" aria-label="Category">
              {CATS.map(([id, label]) => <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)}>{label}</button>)}
            </div>
            <p role="status">{shown.length} course{shown.length === 1 ? '' : 's'}</p>
          </div>
          {shown.length === 0 && <p className="cux-empty">No course matches. <button type="button" onClick={() => { setQuery(''); setCat('all'); }}>Show all courses</button></p>}
          <p className="cs-sub"><Link to="/courses/all/">Compare all courses in detail</Link></p>
          <div className="ccx-grid">
            {shown.map((c) => {
              const us = unitsOf(c);
              const on = enrolled.includes(c.slug);
              return (
                <CourseCard key={c.slug} course={c} badge={on ? 'Enrolled' : 'Free'} stats={[[sum(us, 'count'), 'Topics'], [us.length, us.length > 1 ? 'Units' : 'Unit'], [c.duration.split(' (')[0].replace('About ', '').replace(' plan', ''), 'Duration']]}>
                  <EnrollButton celebrate={joined === c.slug} className="ccx-main" aria-haspopup="dialog" onClick={() => ask(c)}>{on ? <>Enrolled <Icon name="check" size={14} inline /></> : 'Enroll free'}</EnrollButton>
                  <Link to={`/courses/${c.slug}/`}>View details</Link>
                  <ShareButton path={`/courses/${c.slug}/`} title={c.title} className="ccx-share" />
                  {on && <Link to={firstLesson(c, us)}>Start reading</Link>}
                </CourseCard>
              );
            })}
          </div>
        </section>
        <p className="cs-sub" role="status">
          {cloud
            ? (error ? 'Orbit sync failed. Your courses are safe in this browser; reload to retry.' : 'Your enrolled courses are saved to your account with Orbit sync.')
            : <>Courses are saved only in this browser. <Link to="/dashboard/billing">Get an Orbit subscription</Link> to save them to your account.</>}
        </p>
        {dialog}
      </div>
    </>
  );
}

export function CoursePage({ slug }) {
  const c = COURSE_BY_SLUG[slug];
  const us = unitsOf(c);
  const { enrolled, toggle, cloud } = useEnrollment();
  const { ask, joined, dialog } = useCourseDialog({ enrolled, toggle, cloud });
  const on = enrolled.includes(slug);
  const [pct, setPct] = useState(0);
  useEffect(() => { setPct(allCourseStatus().find((x) => x.course.slug === slug)?.pct || 0); }, [slug]);
  return (
    <>
      <SEO title={c.title} description={c.tagline} path={`/courses/${slug}/`} />
      <div className="page-pad">
        <div className="cs cs-page" style={{ '--cc': c.color }}>
          <Breadcrumbs items={[{ label: 'Courses', href: '/courses/' }, { label: c.short, href: `/courses/${slug}/` }]} />
          <header className="cs-hero cs-hero-course">
            <span className="cs-cico"><Icon name={c.icon} size={28} /></span>
            <p className="cs-eyebrow">Course · {c.duration}</p>
            <h1>{c.title}</h1>
            <p className="cs-lead">{c.tagline}</p>
            <div className="cs-stats"><b>{us.length}</b> unit{us.length > 1 ? 's' : ''} · <b>{sum(us, 'count')}</b> topics · <b>{sum(us, 'study')}</b> reading pages</div>
            <div className="cs-buy">
              <b className="cs-price">FREE</b>
              <EnrollButton celebrate={joined === slug} className="btn-primary" disabled={on} aria-haspopup="dialog" onClick={() => ask(c)}>{on ? <>Enrolled <Icon name="check" size={14} inline /></> : 'Enroll now'}</EnrollButton>
              <Link to={c.start || (c.stages ? us[0].stages[0].href : us[0].href)} className="btn-ghost">{on ? 'Start learning' : 'Preview first lesson'}</Link>
              <ShareButton path={`/courses/${slug}/`} title={c.title} label="Share course" />
              {on && <button type="button" className="cs-leave" onClick={() => ask(c)}>Leave course</button>}
            </div>
            {on && <p className="cs-sub" role="status">You are enrolled. Find it under <Link to="/courses/">My courses</Link>.</p>}
          </header>
          <nav className="cux-jump" aria-label="On this page">
            <a href="#overview">Overview</a><a href="#how">How it works</a><a href="#path">Learning path</a><Link to={`/certificate/?course=${slug}`}>Certificate</Link>
          </nav>
          {on && <div className="cux-progress"><span>Your progress: {pct}%</span><progress max="100" value={pct} aria-label="Course progress" /></div>}
          <CertificateStatus slug={slug} enrolled={on} />
          {on && <CloudUpsell />}
          <div className="cs-duo" id="overview">
          <section className="cs-sec">
            <h2>What you get</h2>
            <ul className="cs-list">
              <li>{sum(us, 'count')} topics across {us.reduce((n, u) => n + u.stages.length, 0)} stages, with {sum(us, 'study')} reading pages</li>
              <li>Code examples, common mistakes, quizzes and recaps</li>
              <li>Progress tracking, revision; a completion certificate for Orbit members</li>
              <li>Price: FREE. No card needed.</li>
            </ul>
            <p className="cs-sub">Before you start: {c.needs || 'No experience needed.'}</p>
          </section>
          <section className="cs-sec">
            <h2>Who this course is for</h2>
            <ul className="cs-list">{c.who.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          </div>
          <section className="cs-sec" id="how">
            <h2>How it works</h2>
            <ol className="cs-steps">{c.how.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
          </section>
          <HowToRead course={c} units={us} />
          <section className="cs-sec" id="path">
            <h2>Learning path</h2>
            <p className="cs-sub">Click a unit to see its stages and reading pages.</p>
            <div className="cs-path">
              {us.map((u) => (
                <article key={u.id} className="cs-unit" style={{ '--uc': u.hex }}>
                  <span className="cs-node">{u.n}</span>
                  <div className="cs-ubody">
                    <header><h3><Link to={u.href}>{u.name}</Link></h3><small>{u.months}</small></header>
                    <p>{u.tagline}</p>
                    <div className="cs-pills">{u.stages.map((s) => <Link key={s.id} to={s.href}>{s.num} {s.name}</Link>)}</div>
                    <small className="cs-meta">{u.stages.length} stages · {u.chapterCount} chapters · {u.count} topics · {u.study} reading pages</small>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="cs-sec">
            <h2>After the course</h2>
            <p className="cs-sub">{c.outcome}</p>
            <div className="cs-actions">
              <Link to="/courses/" className="btn-ghost">All courses</Link>
              <Link to="/tools/progress-tracker/" className="btn-ghost" reloadDocument>Progress Tracker</Link>
            </div>
          </section>
          <div className="cux-bar">
            {!on && <button type="button" className="btn-primary" aria-haspopup="dialog" onClick={() => ask(c)}>Enroll free</button>}
            <Link to={firstLesson(c, us)} className={on ? 'btn-primary' : 'btn-ghost'}>{on ? 'Start learning' : 'Preview lesson'}</Link>
          </div>
          {dialog}
        </div>
      </div>
    </>
  );
}
