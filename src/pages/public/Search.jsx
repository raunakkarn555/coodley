import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { isStaticPath } from '../../config/navigation';
import '../../styles/search.css';

export async function loader() {
  return null; // indexes are fetched client-side from static files
}

const KIND = { u: 'Unit', s: 'Stage', c: 'Chapter', t: 'Topic', lesson: 'Lesson', module: 'Module', phase: 'Phase', chapter: 'Chapter', track: 'Track', post: 'Blog', ebook: 'Ebook' };
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+#.\u0900-\u097f ]+/g, ' ').replace(/\s+/g, ' ').trim();

function score(entry, tokens, phrase) {
  const title = entry.n;
  let sc = 0;
  for (const tk of tokens) {
    if (title.includes(tk)) sc += title.startsWith(tk) || title.includes(` ${tk}`) ? 3 : 2;
    else if (entry.c.includes(tk)) sc += 1;
    else return 0; // every word must match somewhere
  }
  if (title === phrase) sc += 6; else if (title.includes(phrase)) sc += 3;
  if (entry.k === 't') sc += 0.5;
  return sc;
}

const getSR = () => (typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null);

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [entries, setEntries] = useState(null);
  const [query, setQuery] = useState('');
  useEffect(() => { setQuery(params.get('q') || ''); }, [params]);
  const [lang, setLang] = useState('en-IN');
  const [listening, setListening] = useState(false);
  const [voiceMsg, setVoiceMsg] = useState('');
  const recRef = useRef(null);
  const [voiceOk, setVoiceOk] = useState(false); // decided after mount so SSR and first client render match
  useEffect(() => { setVoiceOk(!!getSR()); }, []);

  useEffect(() => {
    let off = false;
    const j = (u) => fetch(u).then((r) => (r.ok ? r.json() : [])).catch(() => []);
    Promise.all([j('/search-topics.json'), j('/search-index.json')]).then(([topics, cms]) => {
      if (off) return;
      const a = topics.map(([k, t, h, c]) => ({ k, t, h, c: norm(c || ''), n: norm(t) }));
      const b = (Array.isArray(cms) ? cms : []).map((x) => ({ k: x.type, t: x.title, h: x.url, c: norm(x.description || ''), n: norm(x.title), d: x.description }));
      setEntries([...a, ...b]);
    });
    return () => { off = true; };
  }, []);

  useEffect(() => () => recRef.current?.abort?.(), []);

  const results = useMemo(() => {
    if (!entries) return [];
    const phrase = norm(query);
    if (!phrase) return [];
    const tokens = phrase.split(' ');
    return entries.map((e) => [score(e, tokens, phrase), e]).filter((x) => x[0] > 0).sort((x, y) => y[0] - x[0]).slice(0, 50).map((x) => x[1]);
  }, [entries, query]);

  const submit = (e) => { e.preventDefault(); setParams(query ? { q: query } : {}); };

  const startVoice = () => {
    const SR = getSR();
    if (!SR) return;
    if (listening) { recRef.current?.stop(); return; }
    const rec = new SR();
    rec.lang = lang;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    setVoiceMsg('Listening…');
    rec.onstart = () => setListening(true);
    rec.onresult = (ev) => {
      const text = Array.from(ev.results).map((r) => r[0].transcript).join(' ');
      setQuery(text);
      if (ev.results[ev.results.length - 1].isFinal) setParams({ q: text });
    };
    rec.onerror = (ev) => {
      setListening(false);
      setVoiceMsg(ev.error === 'not-allowed' ? 'Microphone access is blocked. Allow it in your browser.' : ev.error === 'no-speech' ? 'Nothing was heard. Please try again.' : 'Voice search failed. Please type your search.');
    };
    rec.onend = () => { setListening(false); setVoiceMsg((m) => (m.startsWith('Listening') ? '' : m)); };
    recRef.current = rec;
    try { rec.start(); } catch { setListening(false); }
  };

  return (
    <>
      <SEO title="Search" description="Search all Coodley topics, chapters and lessons by typing or speaking." path="/search" noindex />
      <div className="page-pad sr">
        <Breadcrumbs items={[{ label: 'Search', href: '/search' }]} />
        <h1>Search Coodley</h1>
        <p className="sr-sub">{entries ? `Search ${entries.filter((e) => e.k === 't').length.toLocaleString('en-IN')} topics, plus chapters and units.` : 'Loading the index…'}</p>
        <form onSubmit={submit} className={`sr-box${listening ? ' live' : ''}`} role="search">
          <Icon name="search" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try: closures, SQL joins, grammar, system design" aria-label="Search" autoFocus />
          {voiceOk && (
            <>
              <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Voice language" disabled={listening}>
                <option value="en-IN">English</option>
                <option value="hi-IN">हिन्दी</option>
              </select>
              <button type="button" className={`sr-mic${listening ? ' on' : ''}`} onClick={startVoice} aria-pressed={listening} aria-label={listening ? 'Stop listening' : 'Search by voice'}>
                <Icon name="mic" size={18} />
              </button>
            </>
          )}
          <button type="submit" className="btn-primary">Search</button>
        </form>
        <p className="sr-fine" role="status">
          {voiceMsg || (voiceOk ? 'Tap the mic and speak. Voice search uses your browser’s speech service.' : 'Voice search is not available in this browser (try Chrome or Edge). Type to search.')}
        </p>

        {entries && query.trim() && <p className="sr-count">{results.length} results</p>}
        {entries && query.trim() && results.length === 0 && (
          <p className="sr-empty">No results. Try a shorter or simpler word, or browse the <Link to="/learn/roadmap/">roadmap</Link>.</p>
        )}
        <ul className="sr-list">
          {results.map((r, i) => {
            const inner = (<><span className="k">{KIND[r.k] || r.k}</span><b>{r.t}</b><small>{r.d || r.c}</small></>);
            const href = r.h;
            return (
              <li key={`${href}-${i}`}>
                {isStaticPath(href) || /^https?:/.test(href) ? <a href={href}>{inner}</a> : <Link to={href}>{inner}</Link>}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
