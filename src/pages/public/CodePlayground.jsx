import { useEffect, useRef, useState } from 'react';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import '../../styles/playground.css';

const KEY = 'coodley-playground';
const FRAME = '/.netlify/functions/playground-frame';
const TABS = [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']];
const SAMPLE = {
  html: '<h1>Hello, Coodley</h1>\n<button id="btn">Click me</button>',
  css: 'body { font-family: sans-serif; padding: 16px; }\nbutton { padding: 8px 16px; }',
  js: "let count = 0;\ndocument.getElementById('btn').onclick = () => {\n  count++;\n  console.log('Clicked', count);\n};",
};

// Runs inside the sandbox: forwards console output and errors to this page.
const BRIDGE = `<script>
['log','info','warn','error'].forEach(function (k) {
  console[k] = function () {
    var text = Array.prototype.map.call(arguments, function (a) {
      try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch (e) { return String(a); }
    }).join(' ');
    parent.postMessage({ pg: 'log', kind: k, text: text.slice(0, 2000) }, '*');
  };
});
onerror = function (m, s, line) { console.error(m); };
onunhandledrejection = function (e) { console.error(String(e.reason)); };
</script>`;

const buildDoc = ({ html, css, js }) =>
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
  `<style>body{background:#fff;color:#111}</style><style>${css}</style>${BRIDGE}${html}` +
  `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`;

const TEMPLATES = {
  'Click counter': SAMPLE,
  'Profile card': {
    html: '<div class="card">\n  <div class="dp">A</div>\n  <h2>Aman Kumar</h2>\n  <p>Frontend learner</p>\n</div>',
    css: 'body { font-family: sans-serif; display: grid; place-items: center; min-height: 90vh; background: #eef2ff; }\n.card { background: #fff; padding: 24px 40px; border-radius: 16px; text-align: center; box-shadow: 0 10px 30px #0002; }\n.dp { width: 64px; height: 64px; margin: auto; border-radius: 50%; background: #6366f1; color: #fff; display: grid; place-items: center; font-size: 28px; }',
    js: "console.log('Card ready');",
  },
  'To-do list': {
    html: '<h2>To-do</h2>\n<input id="t" placeholder="New task">\n<button id="add">Add</button>\n<ul id="list"></ul>',
    css: 'body { font-family: sans-serif; padding: 16px; }\ninput, button { padding: 8px 12px; }',
    js: "const t = document.getElementById('t');\ndocument.getElementById('add').onclick = () => {\n  if (!t.value.trim()) return;\n  const li = document.createElement('li');\n  li.textContent = t.value;\n  document.getElementById('list').append(li);\n  console.log('Added', t.value);\n  t.value = '';\n};",
  },
};
const WIDTHS = [['Mobile', 375], ['Tablet', 768], ['Full', '100%']];

export default function CodePlayground() {
  const [code, setCode] = useState(SAMPLE);
  const [tab, setTab] = useState('html');
  const [run, setRun] = useState({ id: 0, doc: '' });
  const [logs, setLogs] = useState([]);
  const frame = useRef(null);
  const gutter = useRef(null);
  const escaped = useRef(false);
  const [auto, setAuto] = useState(false);
  const [width, setWidth] = useState('100%');
  const [note, setNote] = useState('');

  // Auto run is off by default: a half-typed loop could freeze the output.
  useEffect(() => {
    if (!auto) return undefined;
    const id = setTimeout(() => { setLogs([]); setRun((r) => ({ id: r.id + 1, doc: buildDoc(code) })); }, 800);
    return () => clearTimeout(id);
  }, [auto, code]);

  // Saved code is loaded after mount so the static HTML and first client render match.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && TABS.every(([k]) => typeof saved[k] === 'string')) setCode(saved);
    } catch { /* storage blocked or bad data: keep the sample */ }
  }, []);

  useEffect(() => {
    const onMessage = (e) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      if (e.data?.pg === 'ready') e.source.postMessage({ doc: run.doc }, '*');
      if (e.data?.pg === 'log') setLogs((l) => [...l.slice(-99), e.data]);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [run]);

  const save = (next) => {
    setCode(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* not saved */ }
  };
  const start = () => { setLogs([]); setRun((r) => ({ id: r.id + 1, doc: buildDoc(code) })); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(code[tab]); setNote('Code copied'); } catch { setNote('Could not copy'); }
  };
  const download = () => {
    const a = document.createElement('a');
    const page = `<!doctype html>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<style>\n${code.css}\n</style>\n${code.html}\n<script>\n${code.js.replace(/<\/script/gi, '<\\/script')}\n</script>\n`;
    a.href = URL.createObjectURL(new Blob([page], { type: 'text/html' }));
    a.download = 'coodley-playground.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setNote('HTML file downloaded');
  };
  const load = (name) => {
    const known = Object.values(TEMPLATES).some((t) => TABS.every(([k]) => t[k] === code[k]));
    if (!known && !window.confirm('Replace your code with this example?')) return;
    save(TEMPLATES[name]); setLogs([]); setRun({ id: 0, doc: '' }); setNote(`${name} loaded. Press Run code.`);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') { escaped.current = true; return; }
    if (e.key === 'Tab' && !e.shiftKey && !escaped.current) {
      e.preventDefault();
      if (!document.execCommand('insertText', false, '  ')) {
        const el = e.target;
        el.setRangeText('  ', el.selectionStart, el.selectionEnd, 'end');
        save({ ...code, [tab]: el.value });
      }
      return;
    }
    escaped.current = false;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); start(); }
  };
  const reset = () => {
    if (window.confirm('Replace your code with the starter example?')) { save(SAMPLE); setLogs([]); setRun({ id: 0, doc: '' }); }
  };

  return (
    <>
      <SEO title="Code Playground: HTML, CSS and JavaScript" description="Write HTML, CSS and JavaScript in your browser and see the output and console instantly. Free, no setup." path="/tools/code-playground/" />
      <div className="page-pad pg">
        <Breadcrumbs items={[{ label: 'Free Tools', href: '/tools/' }, { label: 'Code Playground', href: '/tools/code-playground/' }]} />
        <header className="pg-head">
          <div>
            <h1>Code Playground</h1>
            <p>Write HTML, CSS and JavaScript, then press Run (Ctrl or ⌘ + Enter). Your code is saved in this browser.</p>
          </div>
          <div className="pg-actions">
            <label className="pg-auto"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />Auto run</label>
            <button type="button" className="btn-ghost" onClick={reset}>Reset</button>
            <button type="button" className="btn-primary" onClick={start}>▶ Run code</button>
          </div>
        </header>
        <div className="pg-examples">
          <span>Start with:</span>
          {Object.keys(TEMPLATES).map((n) => <button type="button" key={n} onClick={() => load(n)}>{n}</button>)}
          <small role="status">{note}</small>
        </div>
        <div className="pg-grid">
          <div className="pg-panel">
            <div className="pg-bar">
              <div className="pg-tabs">
                {TABS.map(([k, label]) => (
                  <button type="button" key={k} aria-pressed={tab === k} onClick={() => { setTab(k); setNote(''); }}>{label}</button>
                ))}
              </div>
              <div className="pg-tools">
                <button type="button" onClick={copy}>Copy</button>
                <button type="button" onClick={download}>Download</button>
              </div>
            </div>
            <div className="pg-editor">
              <pre className="pg-gutter" ref={gutter} aria-hidden="true">{code[tab].split('\n').map((_, i) => i + 1).join('\n')}</pre>
            <textarea className="pg-code" aria-label={`${tab} code`} value={code[tab]} onKeyDown={onKeyDown}
              onChange={(e) => save({ ...code, [tab]: e.target.value })}
              onScroll={(e) => { gutter.current.scrollTop = e.target.scrollTop; }} wrap="off"
              spellCheck="false" autoCapitalize="off" autoCorrect="off" />
            </div>
            <p className="pg-hint">Ctrl or ⌘ + Enter runs · Tab indents · Esc then Tab leaves the editor</p>
          </div>
          <div className="pg-panel">
            <div className="pg-bar">
              <h2>Output</h2>
              <div className="pg-tools">
                {WIDTHS.map(([l, w]) => <button type="button" key={l} aria-pressed={width === w} onClick={() => setWidth(w)}>{l}</button>)}
              </div>
            </div>
            <div className="pg-stage" style={{ '--pg-w': typeof width === 'number' ? `${width}px` : width }}>
            {run.id ? (
              <iframe key={run.id} ref={frame} title="Output of your code" src={FRAME} sandbox="allow-scripts" />
            ) : (
              <p className="pg-empty">Press Run code to see the output.</p>
            )}
            </div>
            <div className="pg-bar">
              <h2>Console {logs.length > 0 && <span className="pg-count">{logs.length}</span>}</h2>
              <div className="pg-tools"><button type="button" onClick={() => setLogs([])}>Clear</button></div>
            </div>
            <div className="pg-console" role="log">
              {logs.length ? logs.map((l, i) => <pre key={i} className={l.kind}>{l.text}</pre>) : <pre>console.log output appears here.</pre>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
