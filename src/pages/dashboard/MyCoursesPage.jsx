import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon';
import SEO from '../../components/seo/SEO';
import { useAuth } from '../../context/AuthContext';
import { useEnrollment } from '../../lib/enrollment';
import { COURSE_BY_SLUG } from '../../config/courses';
import { courseStatus, readTracker, streakDays, topicKey, unitStats } from '../../lib/trackerStats';
import { unitsOf } from '../../lib/courseUnits';
import { api } from '../../lib/api';
import '../../styles/my-courses.css';

const day = (t) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const ago = (t) => {
  const n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 86400000);
  if (n <= 0) return 'Today';
  if (n === 1) return 'Yesterday';
  return n < 30 ? `${n} days ago` : day(t);
};

/** Last ticked topic and first unticked topic of a course, from the Progress Tracker data. */
function topicsOf(course, data) {
  let last = null;
  let next = null;
  for (const u of unitsOf(course)) for (const s of u.stages) for (const c of s.chapters) {
    c.topics.forEach(([title, , href], i) => {
      const tick = data[topicKey(c.id, i)];
      const topic = { title, href, where: `${u.name} › ${s.name} › ${c.name}` };
      if (!tick) next ||= topic;
      else if (typeof tick === 'number' && tick > (last?.at || 0)) last = { ...topic, at: tick };
    });
  }
  return { last, next };
}

// Reading pages are static files, so they need a plain link (not the router).
const TopicLink = ({ topic, className, children }) => (topic.href
  ? <a href={topic.href} className={className}>{children}</a>
  : <a href="/tools/progress-tracker/" className={className}>{children}</a>);

function Certificate({ row, cloud, cert }) {
  const { slug } = row.course;
  const left = row.total - row.done;
  let state = `Locked: ${left} of ${row.total} topics left`;
  if (!cloud) state = 'Needs Coodley Orbit';
  else if (cert) state = 'Issued';
  else if (row.complete) state = 'Ready to generate';
  return (
    <div className={`mc-cert${cloud && row.complete ? ' ready' : ''}`}>
      <h3><Icon name="trophy" size={16} inline /> Certificate</h3>
      <p className="mc-state">{state}</p>
      {cert ? (
        <p>ID <b>{cert.id}</b><br />{cert.name}, issued {day(cert.issuedAt)}</p>
      ) : (
        <p>{row.complete
          ? (cloud ? 'You ticked every topic. Add your name to generate it.' : 'You ticked every topic. Orbit members can generate the certificate.')
          : (cloud ? 'Tick every topic in the tracker to unlock it.' : `Orbit members get it after ticking all topics. ${left} left.`)}</p>
      )}
      <div className="mc-actions">
        <Link to={cloud ? `/certificate/?course=${slug}` : '/dashboard/billing'} className={cloud && row.complete ? 'btn-primary' : 'btn-ghost'}>
          {!cloud ? 'Get Orbit' : cert ? 'View certificate' : row.complete ? 'Get certificate' : 'Certificate details'}
        </Link>
        {cert
          ? <Link to={`/verify/?id=${cert.id}`}>Public page</Link>
          : <Link to={`/certificate/?demo=1&course=${slug}`}>See a sample</Link>}
      </div>
    </div>
  );
}

export default function MyCoursesPage() {
  const { user, isCloud } = useAuth();
  const { enrolled } = useEnrollment();
  const [data, setData] = useState(null);
  const [certs, setCerts] = useState({});
  const cloud = !!user && isCloud;

  useEffect(() => {
    const load = () => setData(readTracker());
    load();
    // Ticks made in another tab, or before pressing Back, show up at once.
    ['focus', 'pageshow', 'storage'].forEach((e) => window.addEventListener(e, load));
    return () => ['focus', 'pageshow', 'storage'].forEach((e) => window.removeEventListener(e, load));
  }, []);

  const stats = data ? unitStats(data) : null;
  const rows = stats ? enrolled.map((slug) => COURSE_BY_SLUG[slug]).filter(Boolean)
    .map((course) => ({ ...courseStatus(course, stats), ...topicsOf(course, data) }))
    .sort((a, b) => (b.last?.at || 0) - (a.last?.at || 0)) : [];
  const complete = rows.filter((r) => r.complete).map((r) => r.course.slug).join(',');

  useEffect(() => {
    if (!cloud || !complete) return undefined;
    let off = false;
    complete.split(',').forEach((slug) => {
      api.get(`/certificate?course=${slug}`)
        .then((res) => { if (!off && res?.certificate) setCerts((c) => ({ ...c, [slug]: res.certificate })); })
        .catch(() => { /* the certificate page shows the error */ });
    });
    return () => { off = true; };
  }, [cloud, complete]);

  if (!data) return <p className="mc-muted">Loading your courses…</p>;
  const recent = rows.find((r) => r.last);

  return (
    <div className="mc-page">
      <SEO title="My Courses" noindex />
      <header>
        <h1>My Courses</h1>
        <p className="mc-muted">{rows.length} enrolled · {streakDays(data)} day streak · {cloud ? 'Orbit member' : 'Progress is saved in this browser'}</p>
      </header>

      <nav className="mc-links" aria-label="Learning shortcuts">
        <a href="/tools/progress-tracker/"><Icon name="chart" size={18} />Progress Tracker</a>
        <Link to="/dashboard/my-path"><Icon name="compass" size={18} />My Path</Link>
        <a href="/study/"><Icon name="notebook" size={18} />Reading Material</a>
        <Link to="/certificate/"><Icon name="trophy" size={18} />Certificates</Link>
        <Link to="/verify/"><Icon name="checkCircle" size={18} />Verify certificate</Link>
        <Link to="/courses/"><Icon name="rocket" size={18} />All courses</Link>
      </nav>

      {recent && (
        <section className="mc-resume">
          <div>
            <p className="mc-muted">You last studied, {ago(recent.last.at).toLowerCase()}</p>
            <h2>{recent.last.title}</h2>
            <p className="mc-muted">{recent.course.title} · {recent.last.where}</p>
          </div>
          <TopicLink topic={recent.next || recent.last} className="btn-primary">{recent.next ? 'Continue learning' : 'Revise last topic'}</TopicLink>
        </section>
      )}

      {rows.length === 0 && (
        <section className="mc-empty">
          <h2>No courses yet</h2>
          <p className="mc-muted">Enroll in a free course and it will appear here.</p>
          <Link to="/courses/" className="btn-primary">Browse courses</Link>
        </section>
      )}

      {rows.map((r) => (
        <article key={r.course.slug} className="mc-course" style={{ '--cc': r.course.color }}>
          <div className="mc-top">
            <span className="mc-ico"><Icon name={r.course.icon} size={22} /></span>
            <div>
              <h2><Link to={`/courses/${r.course.slug}/`}>{r.course.title}</Link></h2>
              <p className="mc-muted">{r.done} of {r.total} topics done</p>
            </div>
            <b>{r.pct}%</b>
          </div>
          <div className="mc-bar" role="progressbar" aria-label={`${r.course.title} progress`} aria-valuenow={r.pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${r.pct}%` }} /></div>

          <div className="mc-cols">
            <div className="mc-track">
              <h3><Icon name="chart" size={16} inline /> Progress Tracker</h3>
              {r.last ? (
                <>
                  <p className="mc-state">Last studied: {ago(r.last.at)}</p>
                  <p><b>{r.last.title}</b><br /><span className="mc-muted">{r.last.where}</span></p>
                </>
              ) : <p className="mc-state">{r.done ? 'Topics ticked, date not recorded' : 'Not started yet'}</p>}
              {r.next && <p className="mc-next"><span className="mc-muted">Up next:</span> {r.next.title}</p>}
              <div className="mc-actions">
                <TopicLink topic={r.next || r.last || {}} className="btn-primary">{!r.next ? 'Revise' : r.done ? 'Continue' : 'Start learning'}</TopicLink>
                <a href="/tools/progress-tracker/">Open tracker</a>
              </div>
            </div>
            <Certificate row={r} cloud={cloud} cert={certs[r.course.slug]} />
          </div>
        </article>
      ))}
    </div>
  );
}
export const Component = MyCoursesPage;
