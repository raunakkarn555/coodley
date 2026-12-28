import { Link } from 'react-router-dom';
import Icon from './Icon';
import { ADS_SHORT, ADS_PARAS, ADS_PROMISES, SUPPORT_LINK } from '../../config/policy';

/** Ads / site-support policy. variant="short": one line + link. variant="full": the whole policy. */
export default function SupportNote({ variant = 'short', className = '' }) {
  if (variant === 'short') {
    return (
      <p className={`support-note ${className}`} style={{ fontSize: '.84rem', color: 'var(--text2)', lineHeight: 1.65, margin: 0 }}>
        <Icon name="heart" size={13} inline /> {ADS_SHORT} Donations and the Orbit plan pay for running the site. If funds ever fall short, ads may be added, but they will not spoil learning.{' '}
        <Link to={SUPPORT_LINK} style={{ color: 'var(--accent)' }}>Read more</Link>
      </p>
    );
  }
  return (
    <section id="ads-policy" className={`support-note-full ${className}`} aria-labelledby="ads-title">
      <div>
        <h2 id="ads-title">The truth about ads</h2>
        {ADS_PARAS.map((t) => <p key={t}>{t}</p>)}
      </div>
      <div className="sn-promise">
        <h3>If ads are ever added, this is our commitment</h3>
        <ul>{ADS_PROMISES.map((t) => <li key={t}><Icon name="checkCircle" size={17} /><span>{t}</span></li>)}</ul>
      </div>
    </section>
  );
}
