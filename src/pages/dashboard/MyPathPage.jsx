import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/ui/Icon';
import { UNITS } from '../../lib/syllabus';
import { COURSES } from '../../config/courses';
import { FREE_PATH_SYNC_SAVES } from '../../config/plans';
import { getMyPath, saveMyPath, clearMyPath } from '../../lib/myPath';
import { fetchPathStatus, savePathToCloud } from '../../lib/pathSync';
import CloudPrice from '../../components/billing/CloudPrice';
import '../../styles/courses.css';


export function Component() {
  const { user, isCloud } = useAuth();
  const [sel, setSel] = useState(() => new Set(getMyPath()?.units || []));
  const [msg, setMsg] = useState('');
  const [status, setStatus] = useState(null); // server answer, null = unknown / offline
  const [cloudOpt, setCloudOpt] = useState(false);

  useEffect(() => {
    let off = false;
    fetchPathStatus().then((s) => {
      if (off || !s) return;
      setStatus(s);
      if (s.cloud) setCloudOpt(true);
      // New device: nothing saved here yet but a cloud copy exists → pick it up (never overwrite a local path silently).
      if (!getMyPath() && Array.isArray(s.units) && s.units.length) {
        saveMyPath(user?.uid, s.units);
        setSel(new Set(s.units));
        setMsg('Your saved path was found in the cloud and loaded into this browser.');
      }
    });
    return () => { off = true; };
  }, [user?.uid]);

  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const preset = (ids) => setSel(new Set(ids));
  const chosen = UNITS.filter((u) => sel.has(u.id));
  const total = chosen.reduce((n, u) => n + u.count, 0);
  const left = status ? Math.max(0, status.limit - status.used) : FREE_PATH_SYNC_SAVES;
  const exhausted = !!status && !status.cloud && status.exhausted;

  const save = async () => {
    if (!chosen.length) { setMsg('Choose at least one unit.'); return; }
    const ids = chosen.map((u) => u.id);
    const okLocal = saveMyPath(user?.uid, ids);
    if (!okLocal) { setMsg('Browser storage is blocked, so it could not be saved.'); return; }
    let text = 'Saved in this browser. The Progress Tracker will now show only these units.';
    if (cloudOpt && !exhausted) {
      const r = await savePathToCloud(ids);
      if (!r) text += ' Could not reach the cloud (offline?), so no cloud copy was made.';
      else {
        setStatus((s) => ({ ...(s || {}), ...r }));
        if (r.saved && r.cloud) text += ' Also saved to the cloud (Orbit plan).';
        else if (r.saved) text += ` Also saved to the cloud. ${Math.max(0, r.limit - r.used)} free trial saves left.`;
        else text += ' The free cloud trial has ended, so this was saved only in this browser.';
      }
    }
    setMsg(text);
  };
  const reset = () => { clearMyPath(); setSel(new Set()); setMsg('Path removed. The Tracker will show all units. Any cloud copy is unchanged.'); };

  return (
    <div className="cs" style={{ '--cc': 'var(--accent)' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', marginTop: 0 }}>My Path</h1>
      <p className="cs-sub">Choose the units you want to study. The Progress Tracker and its percentage will count only those. You can read every unit even without the tracker. <Link to="/dashboard/welcome">Get suggestions from a few questions</Link></p>
      <div className="cs-actions" style={{ marginBottom: 16 }}>
        {COURSES.filter((c) => !c.stages).map((c) => <button key={c.slug} type="button" className="btn-ghost" onClick={() => preset(c.units)}>{c.short} course: all units</button>)}
        <button type="button" className="btn-ghost" onClick={() => preset(UNITS.map((u) => u.id))}>All units</button>
      </div>
      <div className="mp-grid">
        {UNITS.map((u) => (
          <label key={u.id} className={`mp-card${sel.has(u.id) ? ' on' : ''}`} style={{ '--uc': u.hex }}>
            <input type="checkbox" checked={sel.has(u.id)} onChange={() => toggle(u.id)} />
            <span className="mp-ico"><Icon name={u.icon} size={20} /></span>
            <b>{u.full}</b>
            <small>{u.tagline}</small>
            <em>{u.count} topics · {u.months}</em>
          </label>
        ))}
      </div>

      <section className="mp-cloud" aria-label="Orbit sync">
        <h2><Icon name="cloud" size={18} inline /> Orbit sync (your path on other devices too)</h2>
        {isCloud || status?.cloud ? (
          <p><b>Your Orbit plan is active.</b>{' '}Saving also keeps your path in the cloud, and it loads automatically on a new device.</p>
        ) : exhausted ? (
          <p>Your free cloud trial saves <b>{FREE_PATH_SYNC_SAVES} saves</b> are used up. Your account is now in normal mode: your path <b>stays only in this browser</b>. Nothing is broken. To get your path on another device you need Coodley Orbit, which is paid because of server load. <Link to="/dashboard/billing">See the price</Link></p>
        ) : (
          <>
            <label className="mp-opt">
              <input type="checkbox" checked={cloudOpt} onChange={(e) => setCloudOpt(e.target.checked)} />
              <span>Also save to the cloud (free trial:  <b>{left}</b> / {FREE_PATH_SYNC_SAVES} saves left)</span>
            </label>
            <p className="mp-fine">This uses a cloud server, so it is a paid feature. There is a small free trial. When the trial saves run out, your account returns to normal mode (saved only in this browser) and <b>you are not charged automatically</b>. To sync across devices later, you will need Coodley Orbit.</p>
            <CloudPrice />
          </>
        )}
        <p className="mp-fine"><Link to="/cloud-sync/">How Orbit sync works</Link> · <Link to="/dashboard/billing">Plan &amp; Billing</Link></p>
      </section>

      <div className="mp-bar">
        <span>{chosen.length} unit{chosen.length === 1 ? '' : 's'} selected · {total} topics</span>
        <div className="cs-actions">
          <button type="button" className="btn-primary" onClick={save} disabled={!chosen.length}>Save My Path</button>
          <a href="/tools/progress-tracker/" className="btn-ghost">Open tracker</a>
          <button type="button" className="btn-ghost" onClick={reset}>Reset</button>
        </div>
      </div>
      {msg && <p role="status" className="cs-sub" style={{ marginTop: 12 }}>{msg}</p>}
      <p className="cs-sub" style={{ marginTop: 18 }}>About the courses: <Link to="/courses/">Courses page</Link>.</p>
    </div>
  );
}
export default Component;
