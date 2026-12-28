import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from './Icon';

export default function CloudReminder() {
  const { isCloud, loading } = useAuth();
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(!sessionStorage.getItem('coodley-cloud-reminder')); } catch { setShow(true); }
  }, []);
  if (pathname === '/' || !show || loading || isCloud) return null;
  const hide = () => {
    try { sessionStorage.setItem('coodley-cloud-reminder', '1'); } catch { /* ignore */ }
    setShow(false);
  };
  return (
    <aside className="cloud-remind">
      <Icon name="cloud" size={18} />
      <p>Saved only in this browser. Orbit keeps it in your account.</p>
      <Link to="/dashboard/billing" className="btn-primary">Get Orbit</Link>
      <button type="button" onClick={hide} aria-label="Dismiss reminder"><Icon name="x" size={16} /></button>
    </aside>
  );
}
