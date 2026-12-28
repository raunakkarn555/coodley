import '../../styles/hero-prisma.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon';
import { useAuth } from '../../context/AuthContext';
import SupportNote from '../../components/ui/SupportNote';
import { UNITS, TOTALS } from '../../lib/syllabus';
import { COURSES } from '../../config/courses';
import { unitsOf } from '../../lib/courseUnits';
import SearchBox from '../../components/ui/SearchBox';
import CourseCard from '../../components/ui/course-card';
import '../../styles/home2.css';
import TrackerCard from '../../components/home/TrackerCard';

const WORDS = ['Full Stack', 'Frontend', 'Backend', 'DSA', 'System Design', 'English'];
const TOPICS = ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'SQL', 'MongoDB', 'Redis', 'Docker', 'C++', 'Java', 'DSA', 'System Design', 'OOP', 'LLM & RAG', 'English Speaking'];
const TICKER = [...new Set([...COURSES.map((c) => c.short || c.title), ...TOPICS])];
const CODE = [
  ['k', 'const '], ['v', 'path'], ['p', ' = '], ['s', "['frontend', 'dsa']"], ['p', ';'],
  ['br'],
  ['k', 'tracker'], ['p', '.'], ['f', 'build'], ['p', '('], ['v', 'path'], ['p', ');'],
  ['br'],
  ['c', '// only your units. Nothing else.'],
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const els = root.querySelectorAll('[data-rv]');
    els.forEach((e) => e.setAttribute('data-rv', '0'));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.setAttribute('data-rv', '1'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Counter({ to, suffix = '' }) {
  const [n, setN] = useState(to);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    setN(0);
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        setN(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString('en-IN')}{suffix}</span>;
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function HomeShowcase() {
  const root = useReveal();
  const [w, setW] = useState(0);
  const { user, loading: authLoading } = useAuth();
  useEffect(() => {
    const t = setInterval(() => setW((x) => (x + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  const [last, setLast] = useState(null);
  useEffect(() => {
    try {
      const l = JSON.parse(localStorage.getItem('coodley-last-read') || 'null');
      if (l && l.href && l.title) setLast(l);
    } catch { /* ignore */ }
  }, []);
  const totalReading = TOTALS.study;
  return (
    <div className="hm" ref={root}>
      {/* HERO */}
      <section className="hm-hero">
        <div className="hm-bg" aria-hidden="true">
          <span className="hm-orb o1" /><span className="hm-orb o2" /><span className="hm-orb o3" /><span className="hm-grid" />
          {Array.from({ length: 14 }, (_, i) => <i key={i} className="hm-dot" style={{ '--i': i }} />)}
        </div>
        <div className="hm-hero-in">
          <div className="hm-copy">
            <p className="hm-pill"><span className="hm-live" /> 100% free · Hinglish reading material · no paywall</p>
            <h1>
              <span>Learn <span className="hm-word" key={w}>{WORDS[w]}</span></span><br />
              <span className="hm-grad">your own way.</span>
            </h1>
            <p className="hm-sub">{UNITS.length} units, {TOTALS.topics.toLocaleString('en-IN')} topics and a reading page for every topic. Full Stack or English: pick a course, select your units, and the tracker shows only what you need to study.</p>
            <SearchBox />
            {last && (
              <a href={last.href} className="hm-resume">
                <span className="hm-rico"><Icon name="play" size={16} /></span>
                <span><small>Continue where you left off</small><b>{last.title}</b></span>
                <Icon name="arrowRight" size={16} />
              </a>
            )}
            <div className="hm-cta">
              <Link to="/courses/" className="hm-btn primary">Choose a course <Icon name="arrowRight" size={16} inline /></Link>
              {user
                ? <Link to="/dashboard" className="hm-btn ghost">Go to your dashboard</Link>
                : <Link to="/signup" className="hm-btn ghost" style={authLoading ? { visibility: 'hidden' } : undefined} aria-hidden={authLoading || undefined} tabIndex={authLoading ? -1 : undefined}>Create a free account</Link>}
              <a href="/study/" className="hm-btn text">Start reading now</a>
            </div>
            <ul className="hm-trust">
              <li><Icon name="checkCircle" size={14} inline /> No fake promises</li>
              <li><Icon name="checkCircle" size={14} inline /> No job guarantee, real preparation</li>
              <li><Icon name="checkCircle" size={14} inline /> Read without logging in</li>
            </ul>
          </div>
          <div className="hm-visual" aria-hidden="true">
            <div className="hm-card hm-term">
              <div className="hm-bar"><i /><i /><i /><span>my-path.js</span></div>
              <pre>{CODE.map((c, i) => (c[0] === 'br' ? '\n' : <span key={i} className={`t-${c[0]}`}>{c[1]}</span>))}<span className="hm-caret" /></pre>
            </div>
            <div className="hm-card hm-float f1"><Icon name="laptop" size={18} /><div><b>Frontend</b><small>{UNITS[0].count} topics</small></div><em style={{ '--p': '72%' }} /></div>
            <div className="hm-card hm-float f2"><Icon name="mic" size={18} /><div><b>English</b><small>75 pages</small></div><em style={{ '--p': '45%' }} /></div>
            <div className="hm-card hm-float f3"><Icon name="trophy" size={18} /><div><b>Streak</b><small>in tracker</small></div></div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="hm-ticker" aria-hidden="true"><div>{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      {/* COURSES */}
      <section className="hm-sec">
        <header className="hm-head" data-rv><p>Courses</p><h2>Pick your course. <span className="hm-grad">All free.</span></h2><span>Each course is an ordered set of units, with explanations.</span></header>
        <div className="ccx-grid">
          {COURSES.slice(0, 6).map((c, i) => {
            const us = unitsOf(c);
            return (
              <div key={c.slug} data-rv style={{ '--d': `${i * 0.12}s` }}>
                <CourseCard course={c} badge="Free" stats={[[us.length, us.length > 1 ? 'Units' : 'Unit'], [us.reduce((n, u) => n + u.count, 0), 'Topics']]}>
                  <Link to={`/courses/${c.slug}/`} className="ccx-main">View course</Link>
                </CourseCard>
              </div>
            );
          })}
        </div>
        <p className="hm-allc"><Link to="/courses/all/" className="hm-btn primary">View all {COURSES.length} courses <Icon name="arrowRight" size={16} inline /></Link></p>
      </section>

      {/* FLOW */}
      <section className="hm-sec hm-flow-sec">
        <header className="hm-head" data-rv><p>How it works</p><h2>Pick, read, <span className="hm-grad">track.</span></h2></header>
        <ol className="hm-flow">
          {[
            ['compass', 'Choose a course', 'Full Stack or English. Units are shown in order.'],
            ['layers', 'Build My Path', 'After logging in, select only the units you need, such as Frontend + DSA.'],
            ['book', 'Read the pages', 'Every topic in simple Hinglish: key points, code, mistakes, quiz.'],
            ['chart', 'Tick them off', 'The tracker and percentage count only your units.'],
          ].map(([ic, t, d], i) => (
            <li key={t} data-rv style={{ '--d': `${i * 0.1}s` }}>
              <span className="hm-fn">{i + 1}</span><span className="hm-fi"><Icon name={ic} size={22} /></span>
              <h3>{t}</h3><p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="hm-center" data-rv><Link to="/dashboard/my-path" className="hm-btn primary">Choose My Path</Link><a href="/tools/progress-tracker/" className="hm-btn ghost">Open tracker</a></div>
      </section>

      {/* UNITS */}
      <section className="hm-sec">
        <header className="hm-head" data-rv><p>{UNITS.length} units</p><h2>The full curriculum, <span className="hm-grad">at a glance.</span></h2><span>Click any unit to see its stages and reading pages.</span></header>
        <div className="hm-units">
          {UNITS.map((u, i) => (
            <Link key={u.id} to={u.href} className="hm-unit" data-rv style={{ '--uc': u.hex, '--d': `${(i % 5) * 0.06}s` }} onMouseMove={spot}>
              <span className="hm-un">{String(u.n).padStart(2, '0')}</span>
              <span className="hm-ui"><Icon name={u.icon} size={20} /></span>
              <h3>{u.name}</h3>
              <p>{u.tagline}</p>
              <small>{u.stages.length} stages · {u.count} topics</small>
            </Link>
          ))}
        </div>
      </section>

      {/* BENTO */}
      <section className="hm-sec">
        <header className="hm-head" data-rv><p>What is different</p><h2>Built for <span className="hm-grad">learning.</span></h2></header>
        <div className="hm-bento">
          <article className="b1" data-rv onMouseMove={spot}><Icon name="notebook" size={22} /><h3>A reading page for every topic</h3><p>Key points, code examples, common mistakes, a mini quiz and a recap, in Hinglish without fluff.</p></article>
          <article className="b2" data-rv onMouseMove={spot}><Icon name="chart" size={22} /><h3>A tracker that is yours</h3><p>Only your chosen units. Streak, weak areas, charts.</p></article>
          <article className="b3" data-rv onMouseMove={spot}><Icon name="brain" size={22} /><h3>AI Reality</h3><p>What to learn in the AI era, without fear or hype.</p></article>
          <article className="b4" data-rv onMouseMove={spot}><Icon name="mic" size={22} /><h3>English for Work</h3><p>Meetings, updates, interviews. Learn to speak, not just read.</p></article>
          <article className="b5" data-rv onMouseMove={spot}><Icon name="heart" size={22} /><h3>Free and honest</h3><p>Incomplete content is clearly marked. No fake guarantees.</p></article>
        </div>
      </section>

      {/* STATS */}
      <section className="hm-stats" data-rv>
        <div><b><Counter to={UNITS.length} /></b><span>Units</span></div>
        <div><b><Counter to={TOTALS.chapters} /></b><span>Chapters</span></div>
        <div><b><Counter to={TOTALS.topics} /></b><span>Topics</span></div>
        <div><b><Counter to={totalReading} /></b><span>Reading pages</span></div>
      </section>

      <TrackerCard />

      <section className="hm-sec" data-rv style={{ paddingBottom: 0 }}><div className="hm-note"><SupportNote variant="short" /></div></section>

      {/* FINAL CTA */}
      <section className="hm-final" data-rv>
        <div className="hm-final-in">
          <h2>Read your first topic <span className="hm-grad">today.</span></h2>
          <p>Start without an account. Sign up free to use the tracker.</p>
          <div className="hm-cta" style={{ justifyContent: 'center' }}>
            <Link to="/courses/full-stack/" className="hm-btn primary">Full Stack course</Link>
            <Link to="/courses/english/" className="hm-btn ghost">English course</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
