import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UNITS, JOURNEY_STEPS } from '../../lib/syllabus';
import '../../styles/study-order.css';

// Text for each JOURNEY step, keyed by its first unit. Months come from JOURNEY itself.
const INFO = {
  u1: { kind: 'Main', title: 'Frontend foundation', learn: 'HTML, CSS, JavaScript, Git, then React and TypeScript.', build: 'A portfolio page, a to-do app and one React app using an API.', ready: 'You can build a responsive page without copying.' },
  u4: { kind: 'Parallel', title: 'DSA and CS Fundamentals', learn: 'One language for DSA, arrays to graphs, plus OS, networks and DBMS.', build: 'A notebook of solved problems with complexity written for each.', ready: 'You can explain your solution aloud.' },
  u2: { kind: 'Main', title: 'Backend and Databases', learn: 'Node.js, APIs, login, SQL, MongoDB and deployment basics.', build: 'A REST API with login, connected to your React app.', ready: 'Your full stack project is live on the internet.' },
  u8: { kind: 'Main', title: 'Design: LLD and System Design', learn: 'OOP, design patterns, caching, queues and scaling.', build: 'Design notes for a URL shortener and a chat app.', ready: 'You can discuss trade-offs, not just name tools.' },
  u9: { kind: 'Main', title: 'AI and Job Preparation', learn: 'LLM APIs, RAG, resume, mock interviews and applications.', build: 'One AI feature in your project and a one-page resume.', ready: 'Two strong projects and regular applications.' },
  u10: { kind: 'Daily', title: 'English for Work', learn: 'Speaking, listening and workplace writing, 30 minutes a day.', build: 'A two-minute introduction and project explanation.', ready: 'You can explain your project in simple English.' },
};
const EXTRA = [
  ['u11', 'Add before AI or Data work.'], ['u12', 'Add after your first backend project is live.'],
  ['u13', 'Add if you will sit campus placement tests.'], ['u14', 'Add before Data Analytics or machine learning.'],
  ['u15', 'Add two months before interviews.'], ['u16', 'Add after you are comfortable with React.'],
  ['u17', 'A separate goal: choose it instead of Full Stack for analyst jobs.'],
];
const STEPS = JOURNEY_STEPS.map((j) => {
  const [from, to] = j.label.match(/\d+/g).map(Number);
  return { ...INFO[j.units[0].id], ...j, from, to };
});
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function StudyOrder() {
  const [month, setMonth] = useState(1);
  const now = STEPS.filter((s) => month >= s.from && month <= s.to);

  return (
    <div className="so" id="study-order">
      <h3 className="so-title">Which order to follow</h3>
      <p className="so-lead">Start at Unit 1. From Month 3, run DSA and CS Fundamentals alongside it, because both matter in interviews. Pick your month to see what to study now.</p>

      <div className="so-months" role="group" aria-label="Your month">
        {MONTHS.map((m) => <button type="button" key={m} aria-pressed={month === m} onClick={() => setMonth(m)}><small>Month</small>{m}</button>)}
      </div>

      <div className="so-chart" aria-hidden="true">
        {STEPS.map((s) => (
          <div className="so-row" key={s.label + s.title}>
            <span>{s.title}</span>
            <div className="so-track">
              <i className={now.includes(s) ? 'on' : ''} style={{ left: `${((s.from - 1) / 12) * 100}%`, width: `${((s.to - s.from + 1) / 12) * 100}%`, '--uc': s.units[0].hex }} />
              <em style={{ left: `${((month - 0.5) / 12) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <h4 className="so-h" aria-live="polite">In Month {month} you study</h4>
      <div className="so-now">
        {now.map((s) => (
          <article key={s.title} style={{ '--uc': s.units[0].hex }}>
            <p className="so-tag">{s.kind} · {s.label}</p>
            <h5>{s.title}</h5>
            <dl>
              <dt>Learn</dt><dd>{s.learn}</dd>
              <dt>Build</dt><dd>{s.build}</dd>
              <dt>Ready when</dt><dd>{s.ready}</dd>
            </dl>
            <div className="so-chips">
              {s.units.map((u) => <Link key={u.id} to={u.href}>Unit {u.n} · {u.name}</Link>)}
            </div>
          </article>
        ))}
      </div>

      <h4 className="so-h">Four rules that keep you on track</h4>
      <ol className="so-rules">
        <li><b>Give one subject most of your time.</b> When two main tracks overlap, finish the older one first.</li>
        <li><b>Months are a guide.</b> Move on when you meet “Ready when”, not when the month ends.</li>
        <li><b>Revise every week.</b> Keep one day for old topics and the stage test.</li>
        <li><b>Build as you learn.</b> A small finished project beats ten half-watched topics.</li>
      </ol>

      <h4 className="so-h">Optional units: when to add them</h4>
      <ul className="so-extra">
        {EXTRA.map(([id, when]) => {
          const u = UNITS.find((x) => x.id === id);
          return u ? <li key={id} style={{ '--uc': u.hex }}><Link to={u.href}><b>Unit {u.n} · {u.name}</b><span>{when}</span></Link></li> : null;
        })}
      </ul>
    </div>
  );
}
