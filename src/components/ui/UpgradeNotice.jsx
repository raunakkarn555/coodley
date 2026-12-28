import { Link } from 'react-router-dom';
import Icon from './Icon';

/** Error box that, for Free-plan daily-limit errors, also offers the Orbit plan. */
export default function UpgradeNotice({ message, upgrade = false }) {
  if (!message) return null;
  return (
    <div className="auth-error" role="alert">
      {message}
      {upgrade && (
        <div style={{ marginTop: '8px' }}>
          <Link to="/dashboard/billing" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            <Icon name="cloud" size={14} inline /> Get the Orbit plan for unlimited use →
          </Link>
        </div>
      )}
    </div>
  );
}
