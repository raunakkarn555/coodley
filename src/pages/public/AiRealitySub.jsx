import FaqList from '../../components/ui/FaqList';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import {
  CODE_EXAMPLE, MYTHS, FUNDAMENTALS, HISTORY, HISTORY_NOTE, AI_GOOD, AI_STRUGGLES,
  DOS, DONTS, THREE_PASS, PLAN, FAQS, NO_GUARANTEE, WHERE_TO_CHECK,
} from './_content/aiReality';

const List = ({ items }) => <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const H = ({ eyebrow, title, sub }) => (
  <header className="ar-head"><p className="ar-eyebrow">{eyebrow}</p><h2>{title}</h2>{sub && <p className="ar-sub">{sub}</p>}</header>
);

const PAGES = {
  'what-ai-can-do': {
    title: 'What AI can do',
    seo: 'Which programming tasks AI really helps with, and how to use it while still learning. No hype.',
    lead: 'AI is genuinely fast at some tasks. Here is that list, without exaggeration, plus a way to use it that keeps you learning.',
    body: () => (
      <>
        <section className="ar-sec">
          <H eyebrow="1 · Where AI is useful" title="What AI does well" />
          <article className="ar-card ar-strong"><h3>AI handles these tasks well</h3><List items={AI_GOOD} /></article>
        </section>
        <section className="ar-sec">
          <H eyebrow="2 · Use it while learning" title="3-pass rule" sub="Nothing AI gives you is yours until it passes these three questions." />
          <div className="ar-grid ar-grid3">
            {THREE_PASS.map(([t, d], i) => (
              <article key={t} className="ar-card"><span className="ar-num">{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </section>
        <section className="ar-sec">
          <H eyebrow="3 · Habits" title="The right way to use AI for learning" />
          <article className="ar-card ar-strong"><h3>Do</h3><List items={DOS} /></article>
        </section>
      </>
    ),
  },
  'what-ai-cannot-do': {
    title: 'What AI cannot do',
    seo: 'Where AI goes wrong, what hallucination is, and the truth about fears like “AI will replace everything”. No made-up figures.',
    lead: 'AI can be confidently wrong. Here are its weaknesses and the honest truth about common fears.',
    body: () => (
      <>
        <section className="ar-sec">
          <H eyebrow="1 · Weaknesses" title="Where AI gets stuck" />
          <article className="ar-card ar-weak"><h3>AI finds these hard</h3><List items={AI_STRUGGLES} /></article>
        </section>
        <section className="ar-sec">
          <H eyebrow="2 · An example" title={CODE_EXAMPLE.title} />
          <div className="ar-code"><p>{CODE_EXAMPLE.intro}</p><pre tabIndex={0}><code>{CODE_EXAMPLE.code}</code></pre><p>{CODE_EXAMPLE.outro}</p></div>
        </section>
        <section className="ar-sec">
          <H eyebrow="3 · Fear vs fact" title="Common myths" />
          <div className="ar-myths">
            {MYTHS.map((m) => (
              <article key={m.fear} className="ar-myth">
                <div className="ar-fear"><small>Fear</small><p>{m.fear}</p></div>
                <div className="ar-fact"><small>Fact</small><p>{m.fact}</p></div>
              </article>
            ))}
          </div>
        </section>
      </>
    ),
  },
  'future-skills': {
    title: 'Future skills that never go out of date',
    seo: 'Concepts that still matter after AI, and what history says about why every new tool brought the same fear.',
    lead: 'Tools change, foundations do not. These concepts stay useful after every new tool, and each links to a Coodley unit.',
    body: () => (
      <>
        <section className="ar-sec">
          <H eyebrow="1 · Skills that last" title="Concepts you must know" />
          <div className="ar-grid ar-grid3">
            {FUNDAMENTALS.map((f) => (
              <article key={f.t} className="ar-card">
                <h3>{f.t}</h3><p>{f.why}</p>
                <Link to={`/learn/roadmap/${f.unit}/`} className="ar-link">Where to learn it on Coodley <Icon name="arrowRight" size={13} inline /></Link>
              </article>
            ))}
          </div>
        </section>
        <section className="ar-sec">
          <H eyebrow="2 · History" title="Every new tool brought this fear" />
          <div className="ar-timeline">
            {HISTORY.map((h) => (
              <article key={h.tool} className="ar-tl"><h3>{h.tool}</h3><p><b>Fear:</b> {h.fear}</p><p><b>What happened:</b> {h.reality}</p></article>
            ))}
          </div>
          <p className="ar-note">{HISTORY_NOTE}</p>
        </section>
      </>
    ),
  },
  'how-to-survive': {
    title: 'How to survive: a 90-day plan',
    seo: 'How to prepare as a programmer in the AI era: a month-by-month plan, dos and don’ts, FAQs and where to check the facts.',
    lead: 'Preparation is the cure for fear. A month-by-month plan, and an honest note on what we do not guarantee.',
    body: () => (
      <>
        <section className="ar-sec">
          <H eyebrow="1 · Plan" title="The 90-day path" />
          <div className="ar-grid ar-grid3">
            {PLAN.map((p) => (
              <article key={p.m} className="ar-card">
                <p className="ar-eyebrow">{p.m}</p><h3>{p.t}</h3><List items={p.items} />
                <Link to={p.link[0]} className="ar-link">{p.link[1]} <Icon name="arrowRight" size={13} inline /></Link>
              </article>
            ))}
          </div>
        </section>
        <section className="ar-sec">
          <H eyebrow="2 · Habits" title="Dos and don’ts" />
          <div className="ar-grid ar-grid2">
            <article className="ar-card ar-strong"><h3>Do</h3><List items={DOS} /></article>
            <article className="ar-card ar-weak"><h3>Do not</h3><List items={DONTS} /></article>
          </div>
        </section>
        <section className="ar-sec">
          <H eyebrow="3 · Questions" title="FAQs" />
          <div className="ar-faq">
            <FaqList items={FAQS} />
          </div>
        </section>
        <section className="ar-sec">
          <H eyebrow="4 · Honesty" title="What we do not do" />
          <div className="ar-grid ar-grid2">
            <div><h3>Our promise</h3><List items={NO_GUARANTEE} /></div>
            <div><h3>Where to check the facts</h3><List items={WHERE_TO_CHECK} /></div>
          </div>
        </section>
      </>
    ),
  },
};
const ORDER = Object.keys(PAGES);

export const makeAiSub = (slug) => function AiRealitySub() {
  const p = PAGES[slug];
  return (
    <>
      <SEO title={`${p.title} — AI Reality`} description={p.seo} path={`/ai-reality/${slug}/`} />
      <div className="page-pad ar">
        <Breadcrumbs items={[{ label: 'AI Reality', href: '/ai-reality/' }, { label: p.title, href: `/ai-reality/${slug}/` }]} />
        <section className="ar-hero">
          <p className="ar-eyebrow ar-amber">AI Reality</p>
          <h1>{p.title}</h1>
          <p className="ar-lead">{p.lead}</p>
          <div className="ar-note"><Icon name="info" size={16} inline /> Nobody knows the future for sure. Estimates are labelled as estimates; where we are not sure, we say &quot;verify this&quot;.</div>
        </section>
        {p.body()}
        <nav className="ar-toc" aria-label="AI Reality pages">
          <Link to="/ai-reality/">AI Reality (full report)</Link>
          {ORDER.filter((s) => s !== slug).map((s) => <Link key={s} to={`/ai-reality/${s}/`}>{PAGES[s].title}</Link>)}
        </nav>
      </div>
    </>
  );
};
export const AI_SUB_SLUGS = ORDER;
