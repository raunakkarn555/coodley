import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { COURSES, COURSE_BY_SLUG } from '../../config/courses';
import { useEnrollment } from '../../lib/enrollment';
import '../../styles/enroll-notice.css';
import { useAuth } from '../../context/AuthContext';
import { stageIdsOf } from '../../lib/courseUnits';

// Reading stays open to everyone. This only tells a learner that the page belongs to a course
// they have not joined. The static /study/ pages do the same in public/study/study.js.
export default function EnrollNotice({ unitId, stageId }) {
  const { enrolled } = useEnrollment();
  const { loading } = useAuth();
  const [ready, setReady] = useState(false); // avoids a flash before localStorage is read
  useEffect(() => setReady(true), []);

  // A stage page needs a course with that stage; a unit page accepts any course touching the unit.
  const covers = (c) => !!c && (stageId ? stageIdsOf(c).includes(stageId) : c.units.includes(unitId));
  // Suggest the most focused course: on unit pages, whole-unit courses come first.
  const size = (c) => (!stageId && c.stages ? 1000 : 0) + stageIdsOf(c).length;
  const course = COURSES.filter((c) => !c.chapters && covers(c)).sort((a, b) => size(a) - size(b))[0];
  if (!ready || loading || !course || enrolled.some((x) => covers(COURSE_BY_SLUG[x]))) return null;

  return (
    <aside className="enn" aria-label="Course enrollment">
      <span className="enn-ico"><Icon name={course.icon} size={22} /></span>
      <div className="enn-text">
        <b>You are not enrolled in this course</b>
        <p>This page is part of the {course.title}. Enroll now to get access to more things like progress tracker, notes, ebooks and certificates too.</p>
        <small>Certificates need the Orbit plan.</small>
      </div>
      <Link to={`/courses/${course.slug}/`} className="btn-primary enn-btn">Enroll now</Link>
    </aside>
  );
}
