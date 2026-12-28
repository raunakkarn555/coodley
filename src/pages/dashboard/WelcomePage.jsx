import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/ui/Icon';
import { UNITS } from '../../lib/syllabus';
import { GOALS, TIMES, LEVELS, suggestUnits, estimateWeeks, MINUTES_PER_TOPIC } from '../../lib/pathSuggest';
import { saveMyPath } from '../../lib/myPath';
import '../../styles/courses.css';

export const ONBOARD_KEY = 'coodley-onboarded';
export const markOnboarded = () => { try { localStorage.setItem(ONBOARD_KEY, '1'); } catch { /* ignore */ } };

export function Component() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [a, setA] = useState({ goal: null, time: null, level: null });
  const [picked, setPicked] = useState(null); // editable suggestion
  const ready = a.goal && a.time && a.level;
  const suggestion = ready ? suggestUnits(a) : [];
  const units = picked || suggestion;
  const chosen = UNITS.filter((u) => units.includes(u.id));
  const topics = chosen.reduce((n, u) => n + u.count, 0);
  const weeks = estimateWeeks(topics, a.time);

  const set = (k, v) => { setA((x) => ({ ...x, [k]: v })); setPicked(null); };
  const toggle = (id) => setPicked((p) => { const base = new Set(p || suggestion); base.has(id) ? base.delete(id) : base.add(id); return [...base]; });
  const finish = () => {
    if (!chosen.length) return;
    saveMyPath(user?.uid, chosen.map((u) => u.id));
    try { localStorage.setItem('coodley-onboarding', JSON.stringify({ ...a, at: Date.now() })); } catch { /* ignore */ }
    markOnboarded();
    nav('/dashboard/my-path');
  };
  const skip = () => { markOnboarded(); nav('/dashboard'); };

  const Q = ({ title, k, opts }) => (
    <div className="ob-step">
      <h2>{title}</h2>
      <div className="ob-opts">
        {opts.map((o) => (
          <button key={o.id} type="button" className={`ob-opt${a[k] === o.id ? ' on' : ''}`} onClick={() => set(k, o.id)} aria-pressed={a[k] === o.id}>
            <b>{o.label}</b>{o.hint && <small>{o.hint}</small>}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="cs ob" style={{ '--cc': 'var(--accent)' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', marginTop: 0 }}>Welcome! 3 questions, then your path</h1>
      <p className="cs-sub">These questions only suggest units. You can change the suggestion now, or later from My Path.</p>
      <Q title="1. What is your goal?" k="goal" opts={GOALS} />
      <Q title="2. How much time can you give each day?" k="time" opts={TIMES} />
      <Q title="3. Your current level?" k="level" opts={LEVELS} />

      {ready && (
        <section className="ob-result">
          <h2 style={{ fontFamily: 'var(--font-head)', margin: '0 0 6px' }}>Suggested units for you</h2>
          <p className="cs-sub" style={{ margin: '0 0 12px' }}>Tick or untick to change them.</p>
          <div className="mp-grid">
            {UNITS.map((u) => (
              <label key={u.id} className={`mp-card${units.includes(u.id) ? ' on' : ''}`} style={{ '--uc': u.hex }}>
                <input type="checkbox" checked={units.includes(u.id)} onChange={() => toggle(u.id)} />
                <span className="mp-ico"><Icon name={u.icon} size={18} /></span>
                <b>{u.name}</b><em>{u.count} topics</em>
              </label>
            ))}
          </div>
          <p className="cs-sub" style={{ marginTop: 14 }}>
            {chosen.length} units · {topics} topics. Rough estimate: at ~{MINUTES_PER_TOPIC} minutes per topic and {a.time} minutes a day, about <b>{weeks} weeks</b>. This is only an estimate; everyone’s pace differs.
          </p>
        </section>
      )}
      <div className="cs-actions" style={{ marginTop: 20 }}>
        <button type="button" className="btn-primary" disabled={!ready || !chosen.length} onClick={finish}>Save this path</button>
        <button type="button" className="btn-ghost" onClick={skip}>Skip for now</button>
      </div>
      <p className="cs-sub" style={{ marginTop: 14 }}>Orbit sync is a paid feature, available from the My Path page. Nothing on this page is saved to the cloud. <Link to="/cloud-sync/">What is Orbit sync</Link></p>
    </div>
  );
}
export default Component;
