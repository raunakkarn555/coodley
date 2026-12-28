import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { WEEKS, TOTAL_DAYS } from '../../config/englishPlan';
import { startOfDay, DAY } from '../../lib/srs';
import '../../styles/revise.css';

const KEY = 'coodley-eng-plan';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch { return {}; } };
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ } };

function icsFile(time) {
  const [h, m] = time.split(':');
  const d = new Date(); const p = (n) => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(h)}${p(m)}00`;
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Coodley//English Practice//EN', 'BEGIN:VEVENT',
    `UID:coodley-english-${Date.now()}@coodley.in`, `DTSTAMP:${stamp}`, `DTSTART:${stamp}`, 'DURATION:PT30M', 'RRULE:FREQ=DAILY;COUNT=84',
    'SUMMARY:Coodley: today’s English speaking task + recording', 'DESCRIPTION:coodley.in/english-practice/', 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Today’s English speaking task', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}

export default function EnglishPractice() {
  const [st, setSt] = useState({});
  const [ready, setReady] = useState(false);
  const [rec, setRec] = useState({ on: false, url: '', err: '', secs: 0 });
  const mr = useRef(null); const chunks = useRef([]); const timer = useRef(null);

  useEffect(() => { setSt(load()); setReady(true); }, []);
  const update = (patch) => setSt((s) => { const n = { ...s, ...patch }; save(n); return n; });

  const dayNo = st.start ? Math.floor((startOfDay(Date.now()) - st.start) / DAY) + 1 : 0; // 1-based
  const cur = Math.min(Math.max(dayNo, 1), TOTAL_DAYS);
  const wi = Math.floor((cur - 1) / 7); const di = (cur - 1) % 7;
  const done = st.done || {};
  const doneCount = Object.keys(done).length;
  const todayKey = `${wi}-${di}`;

  const toggle = (k) => { const d = { ...done }; if (d[k]) delete d[k]; else d[k] = Date.now(); update({ done: d }); };
  const streak = useMemo(() => {
    const days = new Set(Object.values(done).map((t) => startOfDay(t)));
    let d = startOfDay(Date.now()); if (!days.has(d)) d -= DAY; let n = 0;
    while (days.has(d)) { n += 1; d -= DAY; } return n;
  }, [done]);

  // Reminder (works while this tab is open) + calendar file (works even when it's closed)
  useEffect(() => {
    if (!st.remindOn || !st.remindAt || typeof Notification === 'undefined') return undefined;
    const t = setInterval(() => {
      const n = new Date(); const hhmm = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
      const stamp = `${n.toDateString()}-${hhmm}`;
      if (hhmm === st.remindAt && st.lastRemind !== stamp && Notification.permission === 'granted') {
        new Notification('Coodley: time for English practice', { body: 'Do today’s speaking task and record 1 minute.' });
        update({ lastRemind: stamp });
      }
    }, 20000);
    return () => clearInterval(t);
  }, [st.remindOn, st.remindAt, st.lastRemind]); // eslint-disable-line react-hooks/exhaustive-deps

  const enableRemind = async (on) => {
    if (on && typeof Notification !== 'undefined' && Notification.permission === 'default') await Notification.requestPermission();
    update({ remindOn: on });
  };
  const downloadIcs = () => {
    const b = new Blob([icsFile(st.remindAt || '20:00')], { type: 'text/calendar' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'coodley-english-practice.ics'; document.body.appendChild(a); a.click(); a.remove();
  };

  const startRec = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setRec((r) => ({ ...r, err: 'Recording is not available in this browser. You can use your phone’s voice recorder.' })); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = []; const m = new MediaRecorder(stream); mr.current = m;
      m.ondataavailable = (e) => chunks.current.push(e.data);
      m.onstop = () => { stream.getTracks().forEach((t) => t.stop()); clearInterval(timer.current); setRec((r) => ({ ...r, on: false, url: URL.createObjectURL(new Blob(chunks.current, { type: m.mimeType || 'audio/webm' })) })); };
      m.start(); setRec({ on: true, url: '', err: '', secs: 0 });
      timer.current = setInterval(() => setRec((r) => { if (r.secs >= 179) { m.stop(); return r; } return { ...r, secs: r.secs + 1 }; }), 1000);
    } catch { setRec((r) => ({ ...r, err: 'Microphone permission was denied. Allow it in your browser.' })); }
  };
  const stopRec = () => mr.current?.state === 'recording' && mr.current.stop();
  useEffect(() => () => { clearInterval(timer.current); if (mr.current?.state === 'recording') mr.current.stop(); }, []);

  return (
    <>
      <SEO title="English practice: 12-week daily speaking plan" description="A daily speaking task, recording, reminder and a 12-week checklist tracker, with the English for Work course." path="/english-practice/" noindex />
      <div className="page-pad rv" style={{ maxWidth: 920 }}>
        <Breadcrumbs items={[{ label: 'Courses', href: '/courses/' }, { label: 'English practice', href: '/english-practice/' }]} />
        <header className="rv-head">
          <h1>English <span>practice</span></h1>
          <p>Speaking is the real practice. A small daily speaking task, a 1-minute recording and a 12-week checklist. This plan goes with <Link to="/courses/english/">English for Work course</Link> . It is self-written and has not been reviewed by a teacher or native speaker.</p>
        </header>

        {ready && !st.start && (
          <section className="ep-start"><p>Day 1 counts from the day you start.</p><button type="button" className="btn-primary" onClick={() => update({ start: startOfDay(Date.now()), done: {} })}>Start the 12-week plan</button></section>
        )}

        {st.start && (
          <>
            <div className="rv-stats">
              <div><b>{cur}</b><span>Day / {TOTAL_DAYS}</span></div>
              <div><b>{wi + 1}</b><span>Week / 12</span></div>
              <div><b>{doneCount}</b><span>Tasks done</span></div>
              <div><b>{streak}</b><span>Day streak</span></div>
            </div>
            <section className="rv-card ep-today">
              <div className="rv-top"><span>Week {wi + 1}: {WEEKS[wi].t}</span><span>Day {di + 1}</span></div>
              <h2>{WEEKS[wi].days[di]}</h2>
              <p className="rv-fine">Chapter: {WEEKS[wi].ch}. {dayNo > TOTAL_DAYS ? 'All 84 days are complete. Keep reviewing.' : ''}</p>
              <div className="rv-btns"><button type="button" className={done[todayKey] ? 'rv-ok' : ''} onClick={() => toggle(todayKey)}>{done[todayKey] ? 'Today’s task done (press to undo)' : 'I did today’s task'}</button></div>
            </section>

            <section className="ep-rec">
              <h3><Icon name="mic" size={18} inline /> Recording</h3>
              <p className="rv-fine">Speak for 1 minute, then listen. The recording stays in your browser, is never uploaded and is removed when you close the page.</p>
              {!rec.on ? <button type="button" className="btn-primary" onClick={startRec}>Start recording</button> : <button type="button" className="btn-ghost" onClick={stopRec}>Stop ({rec.secs}s)</button>}
              {rec.err && <p className="rv-fine" role="alert">{rec.err}</p>}
              {rec.url && <audio controls src={rec.url} style={{ width: '100%', marginTop: 12 }} />}
            </section>

            <section className="ep-rem">
              <h3>Reminder</h3>
              <div className="rv-opts">
                <label>Daily reminder time<input type="time" value={st.remindAt || '20:00'} onChange={(e) => update({ remindAt: e.target.value })} /></label>
                <label className="ep-chk"><input type="checkbox" checked={!!st.remindOn} onChange={(e) => enableRemind(e.target.checked)} />  Browser notification (works only while this tab is open)</label>
              </div>
              <button type="button" className="btn-ghost" onClick={downloadIcs}>Download calendar reminder (.ics)</button>
              <p className="rv-fine">For a reliable reminder, open the .ics file in your phone calendar: it reminds you daily for 84 days, even when the site is closed.</p>
            </section>

            <section>
              <h3 style={{ fontFamily: 'var(--font-head)' }}>12-week checklist</h3>
              <div className="ep-grid">
                {WEEKS.map((w, i) => {
                  const n = w.days.filter((_, d) => done[`${i}-${d}`]).length;
                  return (
                    <details key={w.t} className="ep-week" open={i === wi}>
                      <summary><b>Week {i + 1}: {w.t}</b><span>{n}/7</span></summary>
                      <ul>{w.days.map((d, k) => (
                        <li key={d}><label><input type="checkbox" checked={!!done[`${i}-${k}`]} onChange={() => toggle(`${i}-${k}`)} /> <span><small>Day {k + 1}</small> {d}</span></label></li>
                      ))}</ul>
                    </details>
                  );
                })}
              </div>
              <button type="button" className="btn-ghost" onClick={() => { if (window.confirm('Reset the plan and checklist?')) update({ start: null, done: {} }); }}>Reset plan</button>
            </section>
          </>
        )}
      </div>
    </>
  );
}
