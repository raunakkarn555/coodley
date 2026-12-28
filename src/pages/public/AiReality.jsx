import FaqList from '../../components/ui/FaqList';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { faqPageLd } from '../../lib/jsonLd';
import {
  TOC, CALC_REASONS, CODE_EXAMPLE, MYTHS, FUNDAMENTALS, HISTORY, HISTORY_NOTE, AI_GOOD, AI_STRUGGLES,
  DOS, DONTS, THREE_PASS, PLAN, FAQS, NO_GUARANTEE, WHERE_TO_CHECK,
} from './_content/aiReality';
import AiRealityEvidence from './AiRealityEvidence';

const H = ({ id, eyebrow, title, sub }) => (
  <header className="ar-head">
    <p className="ar-eyebrow">{eyebrow}</p>
    <h2 id={id}>{title}</h2>
    {sub && <p className="ar-sub">{sub}</p>}
  </header>
);

export default function AiReality() {
  return (
    <>
      <SEO
        title="AI Reality — you need preparation, not fear"
        description="Why fundamentals still matter after AI: the calculator point, fear vs fact, concepts that never go out of date, the right way to learn with AI and a 90-day plan. No hype."
        path="/ai-reality/"
        jsonLd={[faqPageLd(FAQS)]}
      />
      <div className="page-pad ar">
        <Breadcrumbs items={[{ label: 'AI Reality', href: '/ai-reality/' }]} />

        {/* HERO */}
        <section className="ar-hero">
          <p className="ar-eyebrow ar-amber">AI Reality Report</p>
          <h1>
            However far AI goes, you still need the <span>foundation</span>.
          </h1>
          <p className="ar-lead">
            We still teach children addition even though calculators exist. Not because calculators are useless, but because someone who cannot add cannot catch a calculator’s wrong answer. In programming, AI is that calculator: very fast, very useful and sometimes confidently wrong.
          </p>
          <ul className="ar-chips">
            <li>We do not sell fear</li>
            <li>No false guarantees</li>
            <li>Sourced facts, no hype</li>
          </ul>
          <div className="ar-note">
            <Icon name="info" size={16} inline /> <b>First, an honest note:</b> nobody knows the future of AI for sure. Where we estimate, we say &quot;estimate&quot;. Where we are not sure, we say &quot;verify this&quot;. Every figure here links to its source and states its limits.
          </div>
          <nav className="ar-toc" aria-label="On this page">
            {TOC.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </section>

        <AiRealityEvidence />

        {/* CALCULATOR */}
        <section className="ar-sec" aria-labelledby="calculator">
          <H id="calculator" eyebrow="1 · The biggest point" title="Calculators came, addition stayed" sub="Four reasons fundamentals still matter after AI." />
          <div className="ar-grid ar-grid2">
            {CALC_REASONS.map((r, i) => (
              <article key={r.t} className="ar-card">
                <span className="ar-num">{i + 1}</span>
                <h3>{r.t}</h3>
                <p>{r.p}</p>
              </article>
            ))}
          </div>
          <div className="ar-code">
            <h3>{CODE_EXAMPLE.title}</h3>
            <p>{CODE_EXAMPLE.intro}</p>
            <pre tabIndex={0}>
              <code>{CODE_EXAMPLE.code}</code>
            </pre>
            <p>{CODE_EXAMPLE.outro}</p>
          </div>
          <div className="ar-equation" role="group" aria-label="How fundamentals and AI relate">
            <div>
              <b>Strong fundamentals + AI</b>
              <span>faster work, fewer mistakes</span>
            </div>
            <div>
              <b>Weak fundamentals + AI</b>
              <span>mistakes made just as fast</span>
            </div>
          </div>
        </section>

        {/* MYTHS */}
        <section className="ar-sec" aria-labelledby="myths">
          <H id="myths" eyebrow="2 · Fear vs fact" title="What you hear, and what is actually true" sub="We face each fear directly, without scaring or misleading you." />
          <div className="ar-myths">
            {MYTHS.map((m) => (
              <article key={m.fear} className="ar-myth">
                <div className="ar-fear">
                  <small>Fear</small>
                  <p>{m.fear}</p>
                </div>
                <div className="ar-fact">
                  <small>Fact</small>
                  <p>{m.fact}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FUNDAMENTALS */}
        <section className="ar-sec" aria-labelledby="fundamentals">
          <H id="fundamentals" eyebrow="3 · Skills that last" title="Concepts you really must know" sub="With AI or without it. Each one links to a Coodley unit." />
          <div className="ar-grid ar-grid3">
            {FUNDAMENTALS.map((f) => (
              <article key={f.t} className="ar-card">
                <h3>{f.t}</h3>
                <p>{f.why}</p>
                <Link to={`/learn/roadmap/${f.unit}/`} className="ar-link">
                  Where to learn it on Coodley <Icon name="arrowRight" size={13} inline />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* HISTORY */}
        <section className="ar-sec" aria-labelledby="history">
          <H id="history" eyebrow="4 · Lessons from history" title="Every new tool brought this fear" sub="And each time the work changed; it did not end." />
          <div className="ar-timeline">
            {HISTORY.map((h) => (
              <article key={h.tool} className="ar-tl">
                <h3>{h.tool}</h3>
                <p>
                  <b>Fear:</b> {h.fear}
                </p>
                <p>
                  <b>What happened:</b> {h.reality}
                </p>
              </article>
            ))}
          </div>
          <p className="ar-note">{HISTORY_NOTE}</p>
        </section>

        {/* AI CAN / STRUGGLES */}
        <section className="ar-sec" aria-labelledby="ai-can">
          <H id="ai-can" eyebrow="5 · An honest comparison" title="Where AI shines and where it is weak" sub="An estimate of where things stand today. Tools change fast, so verify newer claims." />
          <div className="ar-grid ar-grid2">
            <article className="ar-card ar-good">
              <h3>
                <Icon name="checkCircle" size={18} inline /> Does well
              </h3>
              <ul>
                {AI_GOOD.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
            <article className="ar-card ar-weak">
              <h3>
                <Icon name="alert" size={18} inline /> Gets stuck here
              </h3>
              <ul>
                {AI_STRUGGLES.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* LEARN WITH AI */}
        <section className="ar-sec" aria-labelledby="learn-with-ai">
          <H id="learn-with-ai" eyebrow="6 · Prompts and practice" title="How to use AI while learning" sub="Learning from AI and getting AI to do your work are different things." />
          <div className="ar-grid ar-grid2">
            <article className="ar-card ar-good">
              <h3>Do</h3>
              <ul>
                {DOS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
            <article className="ar-card ar-weak">
              <h3>Do not</h3>
              <ul>
                {DONTS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          </div>
          <h3 className="ar-h3">Three-pass rule: count a topic as &quot;known&quot; only after</h3>
          <ol className="ar-steps">
            {THREE_PASS.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
          <p className="ar-note">
            Prompt engineering really means thinking clearly: give context, state the goal, give an example and ask for an output format. Coodley’s Unit 9 covers this in detail.{' '}
            <Link to="/learn/roadmap/ai-for-developers/" className="ar-link">
              Unit 9 — AI for Developers <Icon name="arrowRight" size={13} inline />
            </Link>
          </p>
        </section>

        {/* PLAN */}
        <section className="ar-sec" aria-labelledby="plan">
          <H id="plan" eyebrow="7 · From fear to a plan" title="Your first 90 days" sub="Short, clear and doable. Whatever your speed, keep the same order." />
          <div className="ar-grid ar-grid3">
            {PLAN.map((p) => (
              <article key={p.m} className="ar-card">
                <p className="ar-eyebrow">{p.m}</p>
                <h3>{p.t}</h3>
                <ul>
                  {p.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link to={p.link[0]} className="ar-link">
                  {p.link[1]} <Icon name="arrowRight" size={13} inline />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ar-sec" aria-labelledby="faq">
          <H id="faq" eyebrow="8 · Common questions" title="Q&A" />
          <div className="ar-faq">
            <FaqList items={FAQS} />
          </div>
        </section>

        {/* HONESTY */}
        <section className="ar-sec ar-honest" aria-labelledby="honest">
          <h2 id="honest">What we do not do, and where to check the facts</h2>
          <div className="ar-grid ar-grid2">
            <div>
              <h3>We do not</h3>
              <ul>
                {NO_GUARANTEE.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Where to check the facts</h3>
              <ul>
                {WHERE_TO_CHECK.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="ar-cta">
          <h2>Turn fear into a plan. One step today.</h2>
          <p>Start from absolute zero. Every reading page is in simple Hinglish, and you tick off your progress in the Tracker.</p>
          <div className="ar-actions">
            <a href="/study/html-accessibility/" className="btn-primary">
              Read the first topic
            </a>
            <Link to="/learn/roadmap/" className="btn-ghost">
              Full roadmap
            </Link>
            <Link to="/learn/roadmap/ai-for-developers/" className="btn-ghost">
              Learn to build with AI
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
