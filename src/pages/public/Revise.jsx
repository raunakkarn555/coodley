import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { UNITS } from '../../lib/syllabus';
import { getMyPath } from '../../lib/myPath';
import { review, buildQueue, BOX_DAYS } from '../../lib/srs';
import { readTracker, topicKey } from '../../lib/trackerStats';
import '../../styles/revise.css';

const SRS_KEY = 'coodley-srs';
const DAYLOG = 'coodley-srs-day';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };
const today = () => new Date().toISOString().slice(0, 10);

// chapter id → unit id (the quiz bank is keyed by tracker key `<chapterId>-<index>`)
const CH_UNIT = {};
UNITS.forEach((u) => u.stages.forEach((s) => s.chapters.forEach((c) => { CH_UNIT[c.id] = u.id; })));
const unitOfKey = (key) => CH_UNIT[key.slice(0, key.lastIndexOf('-'))];

export default function Revise() {
  const [bank, setBank] = useState(null);
  const [state, setState] = useState({});
  const [newLimit, setNewLimit] = useState(10);
  const [scope, setScope] = useState('all'); // all | path | done
  const [newToday, setNewToday] = useState(0);
  const [queue, setQueue] = useState(null);
  const [shown, setShown] = useState(false);
  const [stats, setStats] = useState({ ok: 0, miss: 0 });

  useEffect(() => {
    setState(read(SRS_KEY, {}));
    const lim = Number(read('coodley-srs-limit', 10)) || 10; setNewLimit(lim);
    const dl = read(DAYLOG, {}); setNewToday(dl.date === today() ? dl.n || 0 : 0);
    const tr = readTracker();
    setScope(getMyPath() ? 'path' : Object.keys(tr).some((k) => k.startsWith('t-')) ? 'done' : 'all');
    fetch('/quiz-bank.json').then((r) => r.json()).then(setBank).catch(() => setBank([]));
  }, []);

  const cards = useMemo(() => {
    if (!bank) return [];
    const tr = readTracker();
    const path = getMyPath()?.units;
    const out = [];
    for (const [key, title, href, qs] of bank) {
      if (scope === 'path' && path && !path.includes(unitOfKey(key))) continue;
      if (scope === 'done') { const i = key.lastIndexOf('-'); if (!tr[topicKey(key.slice(0, i), key.slice(i + 1))]) continue; }
      qs.forEach(([q, a], i) => out.push({ id: `${key}:${i}`, title, href, q, a }));
    }
    return out;
  }, [bank, scope]);

  const now = Date.now();
  const dueCount = cards.filter((c) => state[c.id] && state[c.id].due <= now).length;
  const unseen = cards.filter((c) => !state[c.id]).length;
  const learned = Object.keys(state).length;
  const newLeft = Math.max(0, newLimit - newToday);

  const start = () => { setQueue(buildQueue(cards, state, newLeft)); setShown(false); setStats({ ok: 0, miss: 0 }); };
  const cur = queue && queue[0];

  const answer = (remembered) => {
    const wasNew = !state[cur.id];
    const next = { ...state, [cur.id]: review(state[cur.id], remembered) };
    setState(next); write(SRS_KEY, next);
    if (wasNew) { const n = newToday + 1; setNewToday(n); write(DAYLOG, { date: today(), n }); }
    setStats((s) => ({ ok: s.ok + (remembered ? 1 : 0), miss: s.miss + (remembered ? 0 : 1) }));
    const rest = queue.slice(1);
    setQueue(remembered ? rest : [...rest, cur]); // missed cards come back at the end of this session
    setShown(false);
  };
  const setLimit = (n) => { setNewLimit(n); write('coodley-srs-limit', n); };
  const resetAll = () => { if (window.confirm('Saara revision progress hata dein?')) { setState({}); write(SRS_KEY, {}); write(DAYLOG, {}); setNewToday(0); setQueue(null); } };

  return (
    <>
      <SEO title="Revise — Quiz bank (spaced repetition)" description="All reading page questions in one place. What you remember comes back later; what you forgot comes back sooner." path="/revise/" noindex />
      <div className="page-pad rv rv-page">
        <Breadcrumbs items={[{ label: 'Revise', href: '/revise/' }]} />
        <header className="rv-head">
          <h1>Revise <span>quiz bank</span></h1>
          <p>Reading page questions in one place. Read, think of the answer, then check it. Remembered questions return later, forgotten ones sooner. Progress is saved only in this browser.</p>
        </header>

        {!bank && <p className="rv-fine">Loading the quiz bank…</p>}
        {bank && !queue && (
          <section className="rv-start">
            <div className="rv-stats">
              <div><b>{dueCount}</b><span>To revise today</span></div>
              <div><b>{Math.min(newLeft, unseen)}</b><span>New questions today</span></div>
              <div><b>{learned}</b><span>Learned so far</span></div>
              <div><b>{cards.length}</b><span>Is scope me kul</span></div>
            </div>
            <div className="rv-opts">
              <label>Question topics
                <select value={scope} onChange={(e) => setScope(e.target.value)}>
                  <option value="done">Only done in tracker</option>
                  <option value="path">Units in my My Path</option>
                  <option value="all">All topics</option>
                </select>
              </label>
              <label>New questions per day
                <select value={newLimit} onChange={(e) => setLimit(Number(e.target.value))}>{[5, 10, 20, 40].map((n) => <option key={n} value={n}>{n}</option>)}</select>
              </label>
            </div>
            {cards.length === 0 && <p className="rv-fine">No questions in this scope yet. Tick topics in the tracker, or choose &ldquo;All topics&rdquo;.</p>}
            <button type="button" className="btn-primary" onClick={start} disabled={dueCount + Math.min(newLeft, unseen) === 0}>
              {dueCount + Math.min(newLeft, unseen) === 0 ? 'Today’s revision is done' : `Start revision (${dueCount + Math.min(newLeft, unseen)} questions)`}
            </button>
            <p className="rv-fine">Schedule: if you remember it, it returns after {BOX_DAYS.slice(1).join(' → ')} days. If you forget, after 10 minutes. This is a simple schedule we chose.</p>
            {learned > 0 && <button type="button" className="btn-ghost" onClick={resetAll}>Reset revision progress</button>}
          </section>
        )}

        {queue && cur && (
          <section className="rv-card" aria-live="polite">
            <div className="rv-top"><span>{queue.length} left</span><span>Box {state[cur.id]?.box || 'new'}</span></div>
            <a className="rv-src" href={cur.href}>{cur.title}</a>
            <h2>{cur.q}</h2>
            {!shown ? (
              <button type="button" className="btn-primary" onClick={() => setShown(true)}>Show answer</button>
            ) : (
              <>
                <p className="rv-ans">{cur.a}</p>
                <div className="rv-btns">
                  <button type="button" className="rv-miss" onClick={() => answer(false)}>I forgot</button>
                  <button type="button" className="rv-ok" onClick={() => answer(true)}>I remembered</button>
                </div>
              </>
            )}
          </section>
        )}
        {queue && !cur && (
          <section className="rv-card rv-done">
            <Icon name="checkCircle" size={34} />
            <h2>Today’s revision is finished</h2>
            <p>Remembered: <b>{stats.ok}</b> · Forgot: <b>{stats.miss}</b>. Come back tomorrow; due questions will return automatically.</p>
            <button type="button" className="btn-ghost" onClick={() => setQueue(null)}>Back</button>
          </section>
        )}
        <p className="rv-fine"><Link to="/study/">Reading material</Link> · <a href="/tools/progress-tracker/">Progress Tracker</a></p>
      </div>
    </>
  );
}
