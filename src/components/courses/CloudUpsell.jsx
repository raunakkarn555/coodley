import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import CloudPrice from '../billing/CloudPrice';
import { useAuth } from '../../context/AuthContext';
import { DEFAULT_CLOUD_EBOOK_DISCOUNT, ORBIT_LIVE } from '../../config/plans';
import LaunchNotice from '../billing/LaunchNotice';

const FEATURES = [
  ['trophy', 'Course certificate', 'after you complete every topic'],
  ['save', 'Progress Tracker sync', 'your ticks on all your devices'],
  ['cloud', 'My courses and My Path sync', 'saved to your account'],
  ['inbox', 'Unlimited ebook downloads', `and ${DEFAULT_CLOUD_EBOOK_DISCOUNT}% off paid ebooks by default`],
];

/** Shown to enrolled learners without an active Orbit plan. */
export default function CloudUpsell() {
  const { isCloud, loading } = useAuth();
  if (loading || isCloud) return null;
  if (!ORBIT_LIVE) return <LaunchNotice />;
  return (
    <aside className="cu" aria-label="Orbit plan features">
      <div>
        <h2>Get Orbit for your certificate and more</h2>
        <p>Your enrollment and all lessons stay free. These features need the Orbit plan:</p>
        <ul>
          {FEATURES.map(([icon, name, note]) => (
            <li key={name}><Icon name={icon} size={18} /><span><b>{name}</b> {note}</span></li>
          ))}
        </ul>
      </div>
      <div className="cu-buy">
        <CloudPrice />
        <Link to="/dashboard/billing" className="btn-primary">Get Orbit plan</Link>
      </div>
    </aside>
  );
}
