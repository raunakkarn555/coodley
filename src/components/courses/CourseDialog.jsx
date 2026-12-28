import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { saveReturn } from '../../lib/afterLogin';
import Icon from '../ui/Icon';
import { useAuth } from '../../context/AuthContext';
import { allCourseStatus } from '../../lib/trackerStats';
import { unitsOf } from '../../lib/courseUnits';

/** Confirm step for joining or leaving a course. `ask(course)` opens it; render `dialog` once on the page. */
export function useCourseDialog({ enrolled, toggle, cloud }) {
  const [view, setView] = useState(null); // { course, mode, done }
  const [joined, setJoined] = useState('');
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Enrolling needs an account: visitors go to login and come back to this page.
  const ask = (course) => {
    if (loading) return;
    if (!user) { saveReturn(location.pathname); navigate('/login', { state: { from: location } }); return; }
    setJoined(''); setView({ course, mode: enrolled.includes(course.slug) ? 'leave' : 'enroll', done: false }); };
  const confirm = () => { toggle(view.course.slug); setView({ ...view, done: true }); };
  const close = () => {
    if (view?.done && view.mode === 'enroll') setJoined(view.course.slug);
    setView(null);
  };
  return { ask, joined, dialog: view && <CourseDialog {...view} cloud={cloud} onConfirm={confirm} onClose={close} /> };
}

function CourseDialog({ course, mode, done, cloud, onConfirm, onClose }) {
  const ref = useRef(null);
  const { isCloud } = useAuth();
  const title = useRef(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);
  useEffect(() => { title.current?.focus(); }, [done]);

  const units = unitsOf(course);
  const total = (k) => units.reduce((n, u) => n + u[k], 0);
  const pct = allCourseStatus().find((x) => x.course.slug === course.slug)?.pct || 0;
  const joining = mode === 'enroll';

  let heading = joining ? `Enroll in ${course.title}?` : `Leave ${course.title}?`;
  if (done) heading = joining ? 'You are enrolled' : 'You left the course';

  return (
    <dialog ref={ref} className="cd" style={{ '--cc': course.color }} aria-labelledby="cd-title" onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="cd-body">
        <button type="button" className="cd-x" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>
        <span className={`cd-ico${done && joining ? ' cd-won' : ''}`}><Icon name={done && joining ? 'checkCircle' : course.icon} size={30} /></span>
        <h2 id="cd-title" ref={title} tabIndex={-1}>{heading}</h2>

        {!done && joining && (
          <>
            <p>{course.tagline}</p>
            <dl className="cd-stats">
              {[[units.length, 'units'], [total('count'), 'topics'], [total('study'), 'reading pages']].map(([v, k]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <p><b>Duration:</b> {course.duration}</p>
            <p><b>Before you start:</b> {course.needs || 'No experience needed.'}</p>
            <ul className="cd-list">
              <li>The course is added to “My courses” with its progress bar.</li>
              <li>{cloud ? 'Saved in this browser and synced to your account with Orbit sync.' : 'Saved only in this browser.'}</li>
              <li>Free, no card needed. You can leave at any time.</li>
              <li>Certificate after completing every topic (Orbit plan only).</li>
            </ul>
          </>
        )}
        {!done && !joining && (
          <>
            <p>You have completed <b>{pct}%</b> of this course.</p>
            <ul className="cd-list">
              <li>It will be removed from “My courses”.</li>
              <li>Topics you ticked in the Progress Tracker stay ticked.</li>
              <li>You can enroll again at any time.</li>
            </ul>
          </>
        )}
        {done && joining && <p role="status">{course.title} is now in “My courses”. Your first step is <b>{units[0].name}</b>.</p>}
        {done && !joining && <p role="status">{course.title} was removed from “My courses”. Your ticked topics are still saved.</p>}

        {done && joining && !isCloud && (
          <p className="cd-cloud"><b>Want a certificate?</b> It needs the Orbit plan, which also syncs your tracker and courses across devices. <Link to="/dashboard/billing" onClick={onClose}>Get Orbit</Link></p>
        )}

        <div className="cd-actions">
          {!done && joining && <><button type="button" className="btn-primary" onClick={onConfirm}>Confirm enrollment</button><button type="button" className="btn-ghost" onClick={onClose}>Not now</button></>}
          {!done && !joining && <><button type="button" className="btn-primary" onClick={onClose}>Keep learning</button><button type="button" className="btn-ghost cd-danger" onClick={onConfirm}>Yes, leave course</button></>}
          {done && joining && <><Link to={units[0].href} className="btn-primary" onClick={onClose}>Start learning</Link><button type="button" className="btn-ghost" onClick={onClose}>Close</button></>}
          {done && !joining && <button type="button" className="btn-primary" onClick={onClose}>Done</button>}
        </div>
      </div>
    </dialog>
  );
}
