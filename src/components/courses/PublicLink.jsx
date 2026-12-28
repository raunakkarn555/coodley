import { useEffect, useState } from 'react';

/** Share link for a certificate (public verify page), or for the sample preview when `path` is given. */
export default function PublicLink({ id, path, note }) {
  const [url, setUrl] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => { setUrl(`${window.location.origin}${path || `/verify/?id=${id}`}`); setMsg(''); }, [id, path]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setMsg('Link copied.'); } catch { setMsg('Could not copy. Select the link and copy it.'); }
  };
  const share = () => { navigator.share({ title: path ? 'Coodley sample certificate' : 'My Coodley certificate', url }).catch(() => {}); };
  return (
    <div style={{ margin: '10px 0' }}>
      <label className="cm-name">{path ? 'Sample link' : 'Share link'}
        <input readOnly value={url} onFocus={(e) => e.target.select()} />
      </label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
        <button type="button" className="btn-ghost" onClick={copy}>Copy link</button>
        {typeof navigator !== 'undefined' && navigator.share && <button type="button" className="btn-ghost" onClick={share}>Share</button>}
      </div>
      <p className="rv-fine" role="status">{msg}</p>
      {note && <p className="rv-fine">{note}</p>}
    </div>
  );
}
