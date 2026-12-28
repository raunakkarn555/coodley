import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { findPages } from '../../config/sitePages';
import Icon from './Icon';
import '../../styles/coodley-ai.css';

// [icon, title, hint, question]
const IDEAS = [
  ['lightbulb', 'Doubt poochho', 'Closure kya hota hai?', 'What is a closure?'],
  ['database', 'SQL samjho', 'JOIN example ke saath', 'SQL JOIN samjhao'],
  ['calendar', 'Study plan', 'Roz kya padhna hai', 'Make me a study plan'],
  ['book', 'Courses', 'Konsa course lun?', 'Which course should I start with?'],
];
const STOP = new Set(['what', 'is', 'the', 'how', 'to', 'me', 'my', 'kya', 'hai', 'samjhao', 'make', 'a', 'an', 'of', 'in', 'hain', 'are', 'course', 'courses', 'coodley', 'about']);
let topics;

// Free and unlimited: match words against the lesson list already on the site.
async function findLessons(q) {
  try {
    topics = topics || (await (await fetch('/search-topics.json')).json());
  } catch {
    return [];
  }
  const words = q.toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 1 && !STOP.has(w));
  return topics
    .map(([, title, url]) => {
      const t = ` ${title.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ')} `;
      return { title, url, score: words.reduce((n, w) => n + (t.includes(` ${w}`) ? 1 : 0), 0) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.title.length - b.title.length)
    .slice(0, 3);
}

export default function CoodleyAI() {
  const { user } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [chat, setChat] = useState([]);
  const [limit, setLimit] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const end = useRef(null);
  const input = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [chat, busy]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Limits reset at 00:00 UTC, the same day window the server uses.
  const limitKey = () => `${user?.uid}:${Math.floor(Date.now() / 86400000)}`;
  const limitNote = (message, links) => ({
    note: true,
    content: `${message} ${links.length ? 'These pages can help:' : 'You can still study from the lessons:'}`,
    links: links.length ? links : [{ title: 'Browse all lessons', url: '/learn/' }],
  });

  const send = async (q) => {
    const question = q.trim();
    if (!question || busy) return;
    setText('');
    setBusy(true);
    const history = [...chat.filter((m) => !m.note), { role: 'user', content: question }];
    setChat((c) => [...c, { role: 'user', content: question }]);
    // Site pages and courses first, then matching lessons.
    const links = [...findPages(question), ...(await findLessons(question))];
    let answer;
    if (!user) {
      answer = { note: true, content: links.length ? 'These pages match. Log in to get an AI answer too.' : 'Log in to ask Coodley AI.' };
    } else if (limit?.key === limitKey()) {
      answer = limitNote(limit.message, links); // limit over: no AI call, links only
    } else {
      try {
        const res = await api.post('/ai-chat', { messages: history.slice(-5).map(({ role, content }) => ({ role, content: content.slice(0, 2000) })) });
        answer = { content: res.reply };
      } catch (err) {
        if (err.status === 429) {
          setLimit({ key: limitKey(), message: err.message });
          answer = limitNote(err.message, links);
        } else {
          answer = { note: true, content: err.message };
        }
      }
    }
    setChat((c) => [...c, { role: 'assistant', links, ...answer }]);
    setBusy(false);
  };

  return (
    <div className={`cai ${open ? 'cai-open' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="cai-box" role="dialog" aria-label="Coodley AI">
          <div className="cai-head">
            <span className="cai-logo"><Icon name="sparkles" size={20} /></span>
            <b className="cai-title">Coodley AI<small>Aapka study helper</small></b>
            {chat.length > 0 && <button type="button" onClick={() => setChat([])}>New chat</button>}
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}><Icon name="x" size={16} /></button>
          </div>
          <div className="cai-body" aria-live="polite">
            {!chat.length && (
              <>
                <p className="cai-hello">Namaste! Kya help chahiye? Card tap karo ya neeche likho.</p>
                <div className="cai-cards">
                  {IDEAS.map(([icon, title, hint, q]) => (
                    <button type="button" className="cai-card" key={title} onClick={() => send(q)}>
                      <Icon name={icon} size={22} /><b>{title}</b><small>{hint}</small>
                    </button>
                  ))}
                </div>
              </>
            )}
            {chat.map((m, i) => (
              <div key={i} className={`cai-msg ${m.role === 'user' ? 'cai-me' : ''}`}>
                {m.content}
                {m.links?.map((l) => <a key={l.url + l.title} href={l.url}><Icon name="book" inline /> {l.title}</a>)}
              </div>
            ))}
            {busy && <p className="cai-msg cai-typing">Thinking…</p>}
            {!user && <Link to="/login" state={{ from: location }} className="cai-login">Log in</Link>}
            <div ref={end} />
          </div>
          <form className="cai-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Apna doubt likho…" aria-label="Your question" />
            <button type="submit" disabled={busy || !text.trim()}>Send</button>
          </form>
          <p className="cai-fine">AI can be wrong. Do not share personal details.</p>
        </div>
      )}
      <div className="cai-dock">
        {scrolled && !open && (
          <button type="button" className="cai-top" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="chevronsUp" size={20} /></button>
        )}
        <button type="button" className="cai-fab" aria-label="Coodley AI" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name="sparkles" size={20} /><span className="cai-label">Coodley AI</span>
        </button>
      </div>
    </div>
  );
}
