import { CHECKED, STATS, EVIDENCE, COUNTERS, HARD_TRUTHS, ACTIONS } from './_content/aiRealityResearch';

const Head = ({ id, title, sub }) => (
  <header className="ar-head">
    <h2 id={id}>{title}</h2>
    <p className="ar-sub">{sub}</p>
  </header>
);

export default function AiRealityEvidence() {
  return (
    <>
      <section className="ar-sec" aria-labelledby="evidence">
        <Head id="evidence" title="The evidence, with sources" sub={`Checked on ${CHECKED}. Each finding says what kind of evidence it is and what it cannot prove.`} />
        <dl className="ar-stats">
          {STATS.map(([n, label]) => (
            <div key={n}><dt>{n}</dt><dd>{label}</dd></div>
          ))}
        </dl>
        {EVIDENCE.map((g) => (
          <div key={g.group}>
            <h3 className="ar-h3">{g.group}</h3>
            {g.items.map((e) => (
              <article key={e.url} className="ar-ev">
                <p className="ar-tag">{e.tag}</p>
                <div>
                  <h4>{e.t}</h4>
                  <p>{e.p}</p>
                  <p className="ar-limit"><b>Limit:</b> {e.limit}</p>
                  <a className="ar-link" href={e.url} target="_blank" rel="noopener noreferrer">{e.src}</a>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>

      <section className="ar-sec" aria-labelledby="layoffs">
        <Head id="layoffs" title="Layoffs and fear: the straight answer" sub="Countering panic without pretending that nothing is happening." />
        <div className="ar-faq">
          {COUNTERS.map(([claim, answer]) => (
            <details key={claim} open>
              <summary>{claim}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="ar-truth">
          <h3>No sugar coating</h3>
          <ul>{HARD_TRUTHS.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <h3 className="ar-h3">What to do now</h3>
        <div className="ar-grid ar-grid3">
          {ACTIONS.map((a) => (
            <article key={a.t} className="ar-card ar-good">
              <h3>{a.t}</h3>
              <ul>{a.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
