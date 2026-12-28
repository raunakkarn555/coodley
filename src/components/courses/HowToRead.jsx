import { Link } from 'react-router-dom';

/** "How to read this course": where to start, the reading order and what to do on each page. */
export default function HowToRead({ course, units }) {
  const first = units[0].stages[0];
  return (
    <section className="cs-sec" id="how-to-read">
      <h2>How to read this course</h2>
      <p className="cs-sub">Not sure what to open first? Follow this order, from top to bottom.</p>

      <div className="cs-start">
        <div>
          <b>Start here: Stage {first.num} — {first.name}</b>
          <span>Open its first chapter and first topic. Then keep going in order.</span>
        </div>
        <Link to={first.href} className="btn-primary">Open Stage {first.num}</Link>
      </div>

      <div className="cs-guide">
        <div className="cs-box">
          <h3>On each reading page</h3>
          <ol>
            <li><b>Key points first.</b> Get the main idea before the details.</li>
            <li><b>Then the examples.</b> If there is code, type it yourself and run it.</li>
            <li><b>Check the common mistakes.</b></li>
            <li><b>Take the quiz</b> without looking back.</li>
            <li><b>Read the recap,</b> then tick the topic in the <a href="/tools/progress-tracker/">Progress Tracker</a>.</li>
          </ol>
        </div>
        <div className="cs-box">
          <h3>Your daily routine</h3>
          <ol>
            <li><b>Revise:</b> answer the due questions in the <Link to="/revise/">quiz bank</Link>.</li>
            <li><b>Read:</b> the next one or two topics in order.</li>
            <li><b>Practise:</b> at the end of a chapter, do its build or practice topic.</li>
            <li><b>Pace:</b> {course.duration}. Go slower if you need to.</li>
          </ol>
        </div>
      </div>

      <div className="cs-order">
        <h3>Reading order</h3>
        {units.map((u, i) => (
          <details key={u.id} open={i === 0} style={{ '--uc': u.hex }}>
            <summary>
              <span><b>{i + 1}.</b> {u.name}</span>
              <small>{u.stages.length} stages · {u.count} topics</small>
            </summary>
            <ol>
              {u.stages.map((s) => (
                <li key={s.id}>
                  <div>
                    <Link to={s.href}>{s.num} {s.name}</Link>
                    <small>{s.count} topics</small>
                  </div>
                  {s.hub && <a className="cs-read" href={s.hub}>Reading pages →</a>}
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
    </section>
  );
}
