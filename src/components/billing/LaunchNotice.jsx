import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import ShareButton from '../ui/ShareButton';
import { useAuth } from '../../context/AuthContext';
import { LAUNCH_USERS } from '../../config/plans';

/** Shown near Orbit sync while ORBIT_LIVE (src/config/plans.js) is false. */
export default function LaunchNotice() {
  const { user } = useAuth();
  return (
    <aside aria-label="Coodley has just launched" style={{ background: 'var(--surface)', border: '1px solid var(--border-glow)', borderRadius: 'var(--radius)', padding: '22px', margin: '16px 0' }}>
      <h2 style={{ fontSize: '1.15rem', marginBottom: '8px' }}><Icon name="rocket" size={18} inline /> We have just come live!</h2>
      <p style={{ color: 'var(--text2)', lineHeight: 1.7, marginBottom: '14px' }}>
        Orbit sync and premium features are not active yet. They will start after we reach {LAUNCH_USERS} users.
        You can donate to help us go live officially on our main domain. Share Coodley with your friends, register and study!
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <Link to="/support/" className="btn-primary">Donate</Link>
        <ShareButton path="/" title="Coodley — free learning platform" label="Share with friends" />
        {!user && <Link to="/signup" className="btn-ghost">Register and study</Link>}
      </div>
    </aside>
  );
}
