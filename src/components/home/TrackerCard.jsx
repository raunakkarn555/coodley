import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { COURSES } from '../../config/courses';
import { useEnrollment } from '../../lib/enrollment';
import { readTracker, totals, courseTotals, streakDays } from '../../lib/trackerStats';
import '../../styles/tracker-card.css';

const fmt = (n) => n.toLocaleString('en-IN');

export default function TrackerCard() {
  // Server render and first client render use an empty tracker; real ticks are read after mount.
  const [data, setData] = useState({});
  const [all, setAll] = useState(false);
  const { enrolled } = useEnrollment();
  useEffect(() => {
    const load = () => setData(readTracker());
    load();
    window.addEventListener('pageshow', load); // back button from the static tracker page
    window.addEventListener('storage', load);
    return () => { window.removeEventListener('pageshow', load); window.removeEventListener('storage', load); };
  }, []);

  // Enrolled: count only those courses (shared chapters once). Otherwise: the whole syllabus.
  const courses = COURSES.filter((c) => enrolled.includes(c.slug));
  const { done, total, units } = courses.length ? courseTotals(courses.map((c) => c.slug), data) : totals(data);
  const streak = streakDays(data);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const ordered = [...units].sort((a, b) => (b.done > 0) - (a.done > 0) || (b.last || 0) - (a.last || 0));
  const shown = all ? ordered : ordered.slice(0, 4);

  return (
    <section className="hm-sec trc-sec" data-rv aria-labelledby="trc-h">
      <div className="trc">
        <div className="trc-intro">
          <span className="trc-tag"><Icon name="chart" size={14} /> {courses.length ? 'Your course progress' : 'Full syllabus'}</span>
          <h2 id="trc-h">Progress Tracker</h2>
          <p>{done ? 'Pick up where you left off. Every tick moves your percentage.' : 'Read a topic, tick it, and watch your progress grow here.'}</p>
          {courses.length > 0 ? (
            <ul className="trc-courses" aria-label="Enrolled courses">
              {courses.map((c) => <li key={c.slug}><Link to={`/courses/${c.slug}/`}>{c.title}</Link></li>)}
            </ul>
          ) : (
            <p className="trc-hint">Counting all {fmt(total)} topics. <Link to="/courses/">Enroll in a course</Link> to see only its topics.</p>
          )}
          <div className="trc-actions">
            <a href="/tools/progress-tracker/" className="hm-btn primary">{done ? 'Continue in tracker' : 'Open tracker'}</a>
            <Link to="/dashboard/my-path" className="hm-btn ghost">Choose My Path</Link>
          </div>
        </div>

        <div className="trc-stats">
          <div className="trc-top">
            <div className="trc-ring" style={{ '--p': pct }} role="img" aria-label={`${pct}% complete`}><span><b>{pct}%</b>done</span></div>
            <dl>
              <div><dt>Done</dt><dd>{fmt(done)}</dd></div>
              <div><dt>Total topics</dt><dd>{fmt(total)}</dd></div>
              <div><dt>Remaining</dt><dd>{fmt(total - done)}</dd></div>
              <div><dt><Icon name="trophy" size={13} inline /> Day streak</dt><dd>{streak}</dd></div>
            </dl>
          </div>
          <ul className="trc-units">
            {shown.map((u) => (
              <li key={u.id} style={{ '--uc': u.hex }}>
                <span>{u.name}</span><em>{u.done}/{u.total}</em>
                <i><i style={{ width: `${u.done ? Math.max(u.pct, 2) : 0}%` }} /></i>
              </li>
            ))}
          </ul>
          {units.length > 4 && (
            <button type="button" className="trc-more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
              {all ? 'Show less' : `Show all ${units.length} units`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
