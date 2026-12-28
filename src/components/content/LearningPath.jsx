import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UNITS } from '../../lib/syllabus';
import '../../styles/learning-path.css';

const KEY = 'coodley-path';
const STAGE = Object.fromEntries(UNITS.flatMap((u) => u.stages.map((s) => [s.num, s])));
// [phase title, stage numbers, "you are ready to move on when"]
const GOALS = {
  fullstack: { label: 'Full Stack Developer', note: 'Start here if you want a web developer job.', phases: [
    ['Web basics and Git', '1.1 1.2 7.5', 'Your own portfolio page works on a phone and is on GitHub.'],
    ['JavaScript and the browser', '1.3 1.4', 'You can build a to-do app without copying.'],
    ['React and TypeScript', '1.5 1.7 1.6', 'A React app with routing and API data is live.'],
    ['Backend with Node.js', '2.1 2.2 2.3', 'Your REST API has login and tests.'],
    ['Databases', '3.1 3.2 3.3', 'You can design tables and write joins yourself.'],
    ['Deploy and system design', '2.4 2.5 5.1', 'Your full stack app is deployed and you can explain its design.'],
    ['Job preparation', '6.3 6.1 6.2 6.4', 'Two projects, a one-page resume and mock interviews are done.'],
  ] },
  data: { label: 'Data Analyst', note: 'For analyst and reporting roles.', phases: [
    ['Maths you need', '14.1 14.4', 'You can explain mean, median and probability with examples.'],
    ['Excel and SQL', '17.1 3.1', 'You can answer business questions with pivots and queries.'],
    ['Python and cleaning', '11.1 17.2', 'You can clean a messy CSV with pandas.'],
    ['Charts and Power BI', '17.3 17.4', 'You have finished the guided dashboard project.'],
    ['Business and interviews', '17.5 17.6 6.1', 'Two dashboards are in your portfolio.'],
  ] },
  ai: { label: 'AI App Developer', note: 'Build products that use language models.', phases: [
    ['Python', '11.1 11.2', 'You can write scripts that call an API.'],
    ['Backend basics', '2.1 2.2', 'You can build and secure a small API.'],
    ['LLMs, prompts and RAG', '9.1 9.2', 'Your app answers from your own documents.'],
    ['Agents and shipping', '9.3 9.4', 'One AI feature is live and you track its cost and errors.'],
  ] },
  placement: { label: 'Campus Placement', note: 'Aptitude, DSA and CS subjects for college students.', phases: [
    ['Aptitude and reasoning', '13.1 13.2 13.3', 'You score 70% or more in the stage tests.'],
    ['Language and DSA basics', '4.1 4.2 4.3', 'You can solve easy array and string problems alone.'],
    ['Algorithms and practice', '4.4 4.5', 'You can explain your approach and its complexity aloud.'],
    ['CS subjects and OOP', '7.1 7.2 7.3 8.1', 'You can answer OS, network, DBMS and OOP questions.'],
    ['Resume and interviews', '6.1 6.2 6.4 15.1', 'Resume is ready and you have done mock interviews.'],
  ] },
};
const METHOD = [
  ['Read', 'One topic at a time. Start with the story, then the detail.'],
  ['Type', 'Write the example yourself in the Code Playground. Do not copy and paste.'],
  ['Recall', 'Close the page and explain it in your own words, then answer the quiz.'],
  ['Tick and revise', 'Mark it done. Revise after 1 day, 3 days and 7 days.'],
  ['Test and build', 'At the end of a stage, take the timed test and build something small.'],
];

export default function LearningPath() {
  const [goal, setGoal] = useState('fullstack');
  const [hours, setHours] = useState(2);
  const [done, setDone] = useState({});

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && GOALS[s.goal]) { setGoal(s.goal); setHours(s.hours || 2); setDone(s.done || {}); }
    } catch { /* storage blocked: keep defaults */ }
  }, []);
  const save = (next) => {
    const all = { goal, hours, done, ...next };
    setGoal(all.goal); setHours(all.hours); setDone(all.done);
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* not saved */ }
  };

  const g = GOALS[goal];
  const phases = g.phases.map(([title, nums, ready], i) => {
    const stages = nums.split(' ').map((n) => STAGE[n]).filter(Boolean);
    return { title, ready, stages, id: `${goal}-${i}`, topics: stages.reduce((a, s) => a + s.count, 0) };
  });
  // Estimate: about 30 minutes a topic, 6 study days a week.
  const weeks = (topics) => Math.max(1, Math.ceil((topics * 0.5) / (hours * 6)));
  const total = phases.reduce((a, p) => a + p.topics, 0);
  const finished = phases.filter((p) => done[p.id]).length;
  const current = phases.findIndex((p) => !done[p.id]);

  return (
    <div className="lp" id="learning-path">
      <h3 className="lp-title">How to study all this</h3>
      <p className="lp-lead">You do not need every course. Pick one goal and follow its phases from top to bottom.</p>
      <ol className="lp-method">
        {METHOD.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
      </ol>

      <div className="lp-pick" role="group" aria-label="Your goal">
        {Object.entries(GOALS).map(([k, v]) => (
          <button type="button" key={k} aria-pressed={goal === k} onClick={() => save({ goal: k })}><b>{v.label}</b><span>{v.note}</span></button>
        ))}
      </div>
      <div className="lp-bar">
        <div className="lp-hours" role="group" aria-label="Study hours per day">
          <span>Daily time:</span>
          {[1, 2, 4].map((h) => <button type="button" key={h} aria-pressed={hours === h} onClick={() => save({ hours: h })}>{h} hr</button>)}
        </div>
        <p><b>About {phases.reduce((a, p) => a + weeks(p.topics), 0)} weeks</b> for {total} topics · {finished}/{phases.length} phases done</p>
        <div className="lp-progress"><i style={{ width: `${(finished / phases.length) * 100}%` }} /></div>
      </div>
      <p className="lp-small">Rough estimate at 30 minutes a topic, 6 days a week. This is reading and practice time only, so projects and weak areas will need much more.</p>
      <p className="lp-routine">
        <b>A day of {hours} hr:</b> {hours * 30} min new topics, {hours * 18} min typing code or practice, {hours * 12} min revision.
      </p>

      <ol className="lp-path">
        {phases.map((p, i) => (
          <li key={p.id} className={done[p.id] ? 'is-done' : i === current ? 'is-now' : ''}>
            <span className="lp-dot" aria-hidden="true">{done[p.id] ? '✓' : i + 1}</span>
            <div className="lp-card">
              <div className="lp-head">
                <h4>Phase {i + 1}: {p.title}</h4>
                <small>{i === current && <em>You are here</em>} ~{weeks(p.topics)} {weeks(p.topics) === 1 ? 'week' : 'weeks'} · {p.topics} topics</small>
              </div>
              <ul>
                {p.stages.map((s) => (
                  <li key={s.num}>
                    {s.hub ? <a href={s.hub}><span>{s.num}</span>{s.name}</a> : <Link to={s.href}><span>{s.num}</span>{s.name}</Link>}
                  </li>
                ))}
              </ul>
              <p><b>Move on when:</b> {p.ready}</p>
              <label><input type="checkbox" checked={!!done[p.id]} onChange={(e) => save({ done: { ...done, [p.id]: e.target.checked } })} />I have finished this phase</label>
            </div>
          </li>
        ))}
      </ol>
      {(goal === 'fullstack' || goal === 'placement') && (
        <p className="lp-routine"><b>Run alongside:</b> {goal === 'fullstack' ? 'DSA (Unit 4) and CS subjects (Unit 7) from month 3' : 'one small project from Unit 6'}, plus 30 minutes of English (Unit 10) if you need it.</p>
      )}
    </div>
  );
}
