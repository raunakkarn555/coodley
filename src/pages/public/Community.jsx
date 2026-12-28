import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import '../../styles/community.css';

const IDEAS = [
  ['Build a tip calculator', 'Bill amount and tip percent in, per person share out.'],
  ['Make your portfolio responsive', 'Check it at 360px width and fix anything that breaks.'],
  ['Solve five array problems', 'Write the time complexity under each answer.'],
  ['Clean a messy CSV', 'Use the sales practice data and note every fix.'],
  ['Explain one topic aloud', 'Record two minutes, listen once and try again.'],
];
const PLAN = ['Read three new topics', 'Write code on four days', 'Take one stage test', 'Help one friend with a doubt', 'Share what you built'];
const ASK = `Goal: what I am trying to do
Code: the smallest part that shows the problem
Expected: what should happen
Actual: what happens (exact error message)
Tried: what I already checked`;
const LINKS = [
  ['rocket', 'Project showcase', 'See what learners built and get ideas.', '/community/projects/'],
  ['code', 'Submit your project', 'Free account needed. It appears after review.', '/community/submit/'],
  ['trophy', 'Share your progress', 'Make a progress card for LinkedIn or WhatsApp.', '/profile-card/'],
  ['users', 'Guidelines', 'Be respectful, do not spam, ask and give help.', '/community/rules/'],
];
const weekNo = () => Math.floor((Date.now() / 86400000 + 3) / 7); // weeks starting Monday

export default function Community() {
  const [challenge, setChallenge] = useState(null);

  const [week, setWeek] = useState(null);
  const [done, setDone] = useState([]);
  const [msg, setMsg] = useState('');

  // Read after mount so the static HTML matches the first render. The checklist resets each week.
  useEffect(() => {
    const w = weekNo();
    setWeek(w);
    try {
      const v = JSON.parse(localStorage.getItem('coodley-week'));
      if (v?.w === w && Array.isArray(v.done)) setDone(v.done);
    } catch { /* storage blocked */ }
  }, []);
  const toggle = (i) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    try { localStorage.setItem('coodley-week', JSON.stringify({ w: week, done: next })); } catch { /* not saved */ }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(ASK); setMsg('Template copied.'); } catch { setMsg('Could not copy. Select the text and copy it.'); }
  };
  const idea = IDEAS[(week || 0) % IDEAS.length];

  useEffect(() => {
    if (!db) return;
    getDoc(doc(db, 'siteSettings', 'weeklyChallenge'))
      .then((snap) => setChallenge(snap.exists() ? snap.data() : null))
      .catch(() => setChallenge(null));
  }, []);

  return (
    <>
      <SEO
        title="Community"
        description="The Coodley community: weekly challenges, project showcase and learning with other Indian developers."
        path="/community/"
      />
      <div className="page-pad cmy">
        <Breadcrumbs items={[{ label: 'Community', href: '/community/' }]} />
        <header className="cmy-hero">
          <h1>Do not learn alone</h1>
          <p>Take the weekly challenge, show what you built and learn how to ask for help.</p>
          <div className="cmy-cta">
            <Link to="/community/projects/" className="btn-primary">See the showcase</Link>
            <Link to="/community/submit/" className="btn-ghost">Submit a project</Link>
          </div>
        </header>

        <div className="cmy-wide">
          <span className="cmy-tag">{challenge?.enabled ? 'Weekly challenge' : 'Practice idea for this week'}</span>
          <h3>{challenge?.enabled ? challenge.title : idea[0]}</h3>
          <p>{challenge?.enabled ? challenge.description : idea[1]}</p>
          <a href="/tools/code-playground/" className="btn-ghost">Open Code Playground</a>
        </div>

        <h2>Explore</h2>
        <div className="cmy-grid">
          {LINKS.map(([icon, t, d, to]) => (
            <Link key={t} to={to} className="cmy-card">
              <span className="cmy-ico"><Icon name={icon} size={20} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Link>
          ))}
        </div>

        <h2>Your week</h2>
        <div className="cmy-grid">
          <div className="cmy-card">
            <h3>Weekly checklist: {done.length}/{PLAN.length}</h3>
            {PLAN.map((t, i) => <label key={t}><input type="checkbox" checked={done.includes(i)} disabled={week === null} onChange={() => toggle(i)} />{t}</label>)}
            <p>Saved in this browser. It resets every Monday.</p>
          </div>
          <div className="cmy-card">
            <h3>Ask a doubt the right way</h3>
            <p>A clear question gets a faster answer. Copy this and fill it in.</p>
            <pre>{ASK}</pre>
            <button type="button" className="btn-ghost" onClick={copy}>Copy template</button>
            {msg && <p role="status">{msg}</p>}
          </div>
        </div>
      </div>
    </>
  );
}
