import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { findPages } from '../../config/sitePages';
import '../../styles/coodley-ai.css';

const IDEAS = ['What is a closure?', 'SQL JOIN samjhao', 'Make me a study plan'];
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
  const end = useRef(null);
  const input = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [chat, busy]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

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
    <div className="cai" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="cai-box" role="dialog" aria-label="Coodley AI">
          <div className="cai-head">
            <b>✦ Coodley AI</b>
            <button type="button" onClick={() => setChat([])}>Clear</button>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="cai-body" aria-live="polite">
            {!chat.length && (
              <>
                <p className="cai-msg">Namaste! Ask me a study doubt or anything about Coodley.</p>
                {IDEAS.map((i) => <button type="button" className="cai-idea" key={i} onClick={() => send(i)}>{i}</button>)}
              </>
            )}
            {chat.map((m, i) => (
              <div key={i} className={`cai-msg ${m.role === 'user' ? 'cai-me' : ''}`}>
                {m.content}
                {m.links?.map((l) => <a key={l.url + l.title} href={l.url}>📘 {l.title}</a>)}
              </div>
            ))}
            {busy && <p className="cai-msg cai-typing">Thinking…</p>}
            {!user && <Link to="/login" state={{ from: location }} className="cai-idea">Log in</Link>}
            <div ref={end} />
          </div>
          <form className="cai-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type your doubt" aria-label="Your question" />
            <button type="submit" disabled={busy || !text.trim()}>Send</button>
          </form>
          <p className="cai-fine">AI can be wrong. Do not share personal details.</p>
        </div>
      )}
      <button type="button" className="cai-fab" aria-expanded={open} onClick={() => setOpen(!open)}>✦ Coodley AI</button>
    </div>
  );
}
