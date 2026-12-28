import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { courseImg } from '../../config/courseImages';
import '../../styles/course-card.css';

/**
 * Course card with two faces (from the "reading morph card" design) on a fanned deck
 * (from the "card fan carousel" design). At rest: full-bleed art. On hover, keyboard
 * focus or tap: the art insets into a frame, the face turns light, the description
 * appears and two colour sheets fan out behind. Actions are visible on both faces.
 */
export default function CourseCard({ course, stats = [], badge, progress, children }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [tap, setTap] = useState(false);
  const href = `/courses/${course.slug}/`;

  useEffect(() => {
    if (!tap) return undefined;
    const out = (e) => { if (!ref.current?.contains(e.target)) setTap(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [tap]);

  return (
    <article
      ref={ref}
      className="ccx-wrap"
      data-open={hover || focus || tap}
      style={{ '--cc': course.color }}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(false); }}
      onPointerUp={(e) => { if (e.pointerType !== 'mouse' && !e.target.closest('a,button')) setTap((v) => !v); }}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocus(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setFocus(false); setTap(false); } }}
    >
      <div className="ccx">
        <div className="ccx-art" style={{ backgroundImage: courseImg(course.slug) }} aria-hidden="true" />
        <span className="ccx-ico"><Icon name={course.icon} size={22} /></span>
        {badge && <span className="ccx-badge">{badge}</span>}
        <div className="ccx-body">
          <h3><Link to={href}>{course.title}</Link></h3>
          <div className="ccx-more"><p>{course.tagline}</p></div>
          {stats.length > 0 && (
            <dl className="ccx-stats">
              {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          {progress !== undefined && <div className="ccx-prog" role="img" aria-label={`${progress}% complete`}><i style={{ width: `${progress}%` }} /></div>}
          <div className="ccx-actions">{children}</div>
        </div>
      </div>
    </article>
  );
}
