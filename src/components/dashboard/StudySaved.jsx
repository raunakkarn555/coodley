import { useState } from 'react';

// Bookmarks / notes saved from the static reading pages (public/study/study.js).
// They live in this browser's localStorage, so they are listed here separately from the
// cloud lesson bookmarks/notes. kind: 'bookmarks' | 'notes'
const KEYS = { bookmarks: 'coodley-study-bookmarks', notes: 'coodley-study-notes' };
const read = (k) => { try { return JSON.parse(localStorage.getItem(KEYS[k]) || '{}') || {}; } catch { return {}; } };

export default function StudySaved({ kind }) {
  const [items, setItems] = useState(() => Object.entries(read(kind)).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)));
  const remove = (href) => {
    const all = read(kind);
    delete all[href];
    try { localStorage.setItem(KEYS[kind], JSON.stringify(all)); } catch { /* ignore */ }
    setItems(Object.entries(all).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)));
  };
  return (
    <section style={{ margin: '0 0 28px' }} aria-label="Saved from a reading page">
      <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', margin: '0 0 4px' }}>
        {kind === 'notes' ? 'Notes' : 'Bookmarks'} from reading pages
      </h2>
      <p style={{ color: 'var(--text3)', fontSize: '.82rem', margin: '0 0 12px' }}>These are saved only in this browser (from the {kind === 'notes' ? 'notes box' : 'Bookmark button'} on a reading page).</p>
      {items.length === 0 ? (
        <p style={{ color: 'var(--text2)', fontSize: '.9rem' }}>Nothing yet. At the end of any reading page, {kind === 'notes' ? 'write some notes' : 'press Bookmark'}.</p>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
          {items.map(([href, v]) => (
            <li key={href} style={{ border: '1px solid var(--border)', borderRadius: 12, background: 'var(--bg2)', padding: '10px 14px', display: 'flex', gap: 12, alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ minWidth: 0 }}>
                <a href={href} style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>{v.t || href}</a>
                {kind === 'notes' && <p style={{ margin: '4px 0 0', color: 'var(--text2)', fontSize: '.86rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{(v.body || '').slice(0, 400)}{(v.body || '').length > 400 ? '…' : ''}</p>}
              </div>
              <button type="button" onClick={() => remove(href)} className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.78rem', flex: 'none' }}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
