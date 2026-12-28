import { courseImg } from '../../config/courseImages';
import '../../styles/morph-cards.css';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import EnrollButton from '../../components/courses/EnrollButton';
import { useCourseDialog } from '../../components/courses/CourseDialog';
import { useEnrollment } from '../../lib/enrollment';
import { COURSES } from '../../config/courses';
import { unitsOf } from '../../lib/courseUnits';
import '../../styles/courses.css';
import ShareButton from '../../components/ui/ShareButton';

export default function AllCourses() {
  const { enrolled, toggle, cloud } = useEnrollment();
  const { ask, joined, dialog } = useCourseDialog({ enrolled, toggle, cloud });
  return (
    <>
      <SEO title="All courses in detail" description={`All ${COURSES.length} free Coodley courses with units, duration, who each is for and what you can do afterwards.`} path="/courses/all/" />
      <div className="page-pad ac">
        <Breadcrumbs items={[{ label: 'Courses', href: '/courses/' }, { label: 'All courses', href: '/courses/all/' }]} />
        <header className="cs-hero">
          <h1>All {COURSES.length} courses</h1>
          <p className="cs-lead">Compare them side by side. Every course is free to enroll and read.</p>
          <nav className="ac-jump" aria-label="Jump to a course">
            {COURSES.map((c) => <a key={c.slug} href={`#${c.slug}`} style={{ '--cc': c.color }}>{c.short}</a>)}
          </nav>
        </header>
        <div className="ac-list">
          {COURSES.map((c) => {
            const us = unitsOf(c);
            const sum = (k) => us.reduce((n, u) => n + u[k], 0);
            const on = enrolled.includes(c.slug);
            return (
              <article key={c.slug} id={c.slug} className="ac-card mc" style={{ '--img': courseImg(c.slug), '--cc': c.color }}>
                <header>
                  <span className="cs-cico"><Icon name={c.icon} size={26} /></span>
                  <h2>{c.title}</h2>
                </header>
                <p>{c.tagline}</p>
                <p className="ac-stats"><b>{us.length}</b> unit{us.length > 1 ? 's' : ''}, <b>{sum('count')}</b> topics, <b>{sum('study')}</b> reading pages</p>
                <dl>
                  <dt>Duration</dt><dd>{c.duration}</dd>
                  <dt>Before you start</dt><dd>{c.needs || 'No experience needed.'}</dd>
                  <dt>Best for</dt><dd><ul>{c.who.map((w) => <li key={w}>{w}</li>)}</ul></dd>
                  <dt>After the course</dt><dd>{c.outcome}</dd>
                </dl>
                <ul className="ac-units" aria-label="Units">{us.map((u) => <li key={u.id}><Link to={u.href}>{u.name}</Link></li>)}</ul>
                <div className="ac-actions">
                  <EnrollButton celebrate={joined === c.slug} className={on ? 'btn-ghost' : 'btn-primary'} aria-haspopup="dialog" onClick={() => ask(c)}>{on ? <>Enrolled <Icon name="check" size={14} inline /></> : 'Enroll free'}</EnrollButton>
                  <Link to={`/courses/${c.slug}/`} className="btn-ghost">View full course</Link>
                  <ShareButton path={`/courses/${c.slug}/`} title={c.title} />
                </div>
              </article>
            );
          })}
        </div>
        {dialog}
      </div>
    </>
  );
}
