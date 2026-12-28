import { useEffect, useState } from 'react';
import Icon from './Icon';

// Captured at module load so the browser's one-time event is not missed.
let deferred = null;
const listeners = new Set();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; listeners.forEach((f) => f()); });
}

export default function InstallApp() {
  const [help, setHelp] = useState('');
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    setInstalled(window.matchMedia('(display-mode: standalone)').matches || !!navigator.standalone);
    const done = () => setInstalled(true);
    const ready = () => setHelp('');
    listeners.add(ready);
    window.addEventListener('appinstalled', done);
    return () => { listeners.delete(ready); window.removeEventListener('appinstalled', done); };
  }, []);
  const install = async () => {
    if (deferred) {
      const e = deferred;
      deferred = null;
      e.prompt();
      await e.userChoice;
      return;
    }
    setHelp(/iphone|ipad|ipod/i.test(navigator.userAgent)
      ? 'In Safari, tap Share, then choose “Add to Home Screen”.'
      : 'Open your browser menu and choose “Install app” or “Add to Home screen”. If it is missing, the app may already be installed or this browser does not support it.');
  };
  if (installed) return null;
  return (
    <div className="install-app">
      <span className="install-ico"><Icon name="laptop" size={22} /></span>
      <div><b>Get the Coodley app</b><small>Open it from your home screen or desktop.</small></div>
      <button type="button" className="btn-primary" onClick={install}>Install app</button>
      {help && <p role="status">{help}</p>}
    </div>
  );
}
