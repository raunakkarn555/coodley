import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useAuth } from '../../context/AuthContext';
import { allCourseStatus } from '../../lib/trackerStats';

/** Certificate card on a course page: locked, not generated, or ready. */
export default function CertificateStatus({ slug, enrolled }) {
  const { user, isCloud } = useAuth();
  const [s, setS] = useState(null);
  useEffect(() => { setS(allCourseStatus().find((x) => x.course.slug === slug)); }, [slug]);
  if (!s) return null;

  const cloud = !!user && isCloud;
  const ready = cloud && enrolled && s.complete;
  let text = `Not generated. ${s.total - s.done} of ${s.total} topics are left.`;
  if (!cloud) text = 'Only for Orbit plan members.';
  else if (!enrolled) text = 'Not generated. Enroll in this course first.';
  else if (ready) text = 'Ready. You completed every topic.';

  return (
    <div className={`ct-card${ready ? ' ready' : ''}`}>
      <Icon name={ready ? 'trophy' : cloud ? 'pencil' : 'cloud'} size={28} />
      <div>
        <h2>Course certificate</h2>
        <p>{text}</p>
        <div className="ct-bar" role="progressbar" aria-label="Course progress" aria-valuenow={s.pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${s.pct}%` }} /></div>
        <small>{s.pct}% complete</small>
        <p style={{ fontSize: '.82rem', marginTop: 6 }}>
          <Link to={`/certificate/?demo=1&course=${slug}`} style={{ textDecoration: 'underline' }}>View sample certificate</Link>
          {' · '}
          <Link to="/verify/" style={{ textDecoration: 'underline' }}>Verify a certificate</Link>
        </p>
      </div>
      <Link to={cloud ? `/certificate/?course=${slug}` : '/dashboard/billing'} className={ready ? 'btn-primary' : 'btn-ghost'}>
        {ready ? 'Get certificate' : cloud ? 'View details' : 'Get Orbit plan'}
      </Link>
    </div>
  );
}
