import { useEffect, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { allCourseStatus, courseTotals, streakDays, readTracker } from '../../lib/trackerStats';
import { THEMES, paintBackground, logo, roundRect, fitText, wrap, download, FONT } from '../../lib/cardCanvas';
import { useEnrollment } from '../../lib/enrollment';
import { WEEKS } from '../../config/englishPlan';
import '../../styles/revise.css';

const enc = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const dec = (s) => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))))); } catch { return null; } };

const W = 1080;
const FOOTER = 170; // space kept for the two footer lines

// Height follows the content. A first pass on a spare canvas measures it, the second pass draws.
// "square" is at least 1080 high (content centred) and grows only if the details do not fit.
function draw(canvas, d, opt, fmt, themeKey) {
  const spare = document.createElement('canvas'); spare.width = W; spare.height = 100;
  const end = paint(spare.getContext('2d'), 100, 0, d, opt, themeKey);
  const H = Math.ceil(fmt === 'square' ? Math.max(W, end + FOOTER) : end + FOOTER);
  canvas.width = W; canvas.height = H;
  paint(canvas.getContext('2d'), H, Math.max(0, (H - FOOTER - end) / 2), d, opt, themeKey);
}

// Draws the card and returns where the content ends.
function paint(ctx, H, top, d, opt, themeKey) {
  const th = THEMES[themeKey];
  paintBackground(ctx, W, H, th);
  { const fg = ctx.createLinearGradient(0, 0, W, H); fg.addColorStop(0, th.a); fg.addColorStop(1, th.b); ctx.strokeStyle = fg; ctx.lineWidth = 4; roundRect(ctx, 24, 24, W - 48, H - 48, 44); ctx.stroke(); }
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  let y = 90 + top; logo(ctx, 80, y, 64, th); y += 170;
  const nm = d.n || 'Coodley learner';
  ctx.fillStyle = th.fg; const s = fitText(ctx, nm, W - 160, 84); ctx.font = `800 ${s}px ${FONT}`; ctx.fillText(nm, 80, y);
  y += 56; ctx.fillStyle = th.mute; ctx.font = `400 32px ${FONT}`;
  wrap(ctx, d.t || 'Learning on Coodley', W - 160).slice(0, 2).forEach((l) => { ctx.fillText(l, 80, y); y += 42; });
  y += 30;
  // big stat: progress ring + numbers
  roundRect(ctx, 80, y, W - 160, 250, 36); ctx.fillStyle = th.card; ctx.fill(); ctx.strokeStyle = `${th.a}55`; ctx.lineWidth = 2; ctx.stroke();
  const pct = d.total ? Math.round((d.done / d.total) * 100) : 0;
  const cx = 230; const cy = y + 125; const R = 82;
  ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(128,128,128,.25)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  const rg = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R); rg.addColorStop(0, th.a); rg.addColorStop(1, th.b);
  if (pct > 0) { ctx.strokeStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(pct, 100) / 100); ctx.stroke(); }
  ctx.lineCap = 'butt'; ctx.textAlign = 'center'; ctx.fillStyle = th.fg; ctx.font = `800 54px ${FONT}`; ctx.fillText(`${pct}%`, cx, cy + 19); ctx.textAlign = 'left';
  ctx.fillStyle = th.fg; ctx.font = `800 54px ${FONT}`; ctx.fillText(`${d.done} / ${d.total}`, 400, y + 120);
  ctx.fillStyle = th.mute; ctx.font = `400 30px ${FONT}`; ctx.fillText('topics ticked in my courses', 400, y + 168);
  y += 290;
  // mini stats
  const mini = [];
  if (opt.streak) mini.push([`${d.s || 0}`, 'day streak']);
  if (opt.courses) mini.push([`${(d.c || []).length}`, 'course complete']);
  if (opt.english && d.w != null) mini.push([`${d.w}/12`, 'English weeks']);
  if (mini.length) {
    const bw = (W - 160 - (mini.length - 1) * 20) / mini.length;
    mini.forEach(([v, l], i) => {
      const x = 80 + i * (bw + 20); roundRect(ctx, x, y, bw, 150, 24); ctx.fillStyle = th.card; ctx.fill();
      ctx.fillStyle = th.fg; ctx.font = `800 56px ${FONT}`; ctx.fillText(v, x + 26, y + 80); ctx.fillStyle = th.mute; ctx.font = `400 24px ${FONT}`; ctx.fillText(l, x + 26, y + 120);
    });
    y += 190;
  }
  if (opt.units) {
    const list = (d.u || []).filter((u) => u[1] > 0).slice(0, 10);
    ctx.fillStyle = th.a; ctx.font = `700 24px ${FONT}`; ctx.fillText('UNIT PROGRESS', 80, y + 20); y += 56;
    list.forEach(([name, p]) => {
      ctx.fillStyle = th.fg; ctx.font = `500 27px ${FONT}`; ctx.fillText(name.length > 34 ? `${name.slice(0, 33)}…` : name, 80, y);
      ctx.fillStyle = th.mute; ctx.textAlign = 'right'; ctx.fillText(`${p}%`, W - 80, y); ctx.textAlign = 'left';
      roundRect(ctx, 80, y + 14, W - 160, 10, 5); ctx.fillStyle = 'rgba(128,128,128,.25)'; ctx.fill();
      roundRect(ctx, 80, y + 14, Math.max(10, (W - 160) * p / 100), 10, 5); ctx.fillStyle = th.b; ctx.fill(); y += 66;
    });
    if (!list.length) { ctx.fillStyle = th.mute; ctx.font = `400 26px ${FONT}`; ctx.fillText('Just getting started', 80, y); y += 50; }
  }
  if (opt.courses && (d.c || []).length) {
    y += 10; ctx.fillStyle = th.a; ctx.font = `700 24px ${FONT}`; ctx.fillText('COURSES COMPLETED', 80, y); y += 44;
    ctx.fillStyle = th.fg; ctx.font = `600 30px ${FONT}`; d.c.slice(0, 8).forEach((c) => { ctx.fillText(`✓ ${c}`, 80, y); y += 46; });
    if (d.c.length > 8) { ctx.fillText(`+ ${d.c.length - 8} more`, 80, y); y += 46; }
  }
  ctx.fillStyle = th.mute; ctx.font = `400 22px ${FONT}`; ctx.textAlign = 'center';
  ctx.fillText('Self-tracked progress. Not verified by Coodley.', W / 2, H - 100);
  ctx.fillStyle = th.a; ctx.font = `700 28px ${FONT}`; ctx.fillText('coodley.in · free coding platform', W / 2, H - 56);
  return y;
}

export default function ProfileCard() {
  const [sp] = useSearchParams();
  const [shared, setShared] = useState(null);
  useEffect(() => { const q = sp.get('d'); setShared(q ? dec(q) : null); }, [sp]);
  const [mine, setMine] = useState(null);
  const { enrolled } = useEnrollment();
  const enrolledKey = enrolled.join(',');
  const [name, setName] = useState(''); const [tag, setTag] = useState('');
  const [fmt, setFmt] = useState('story'); const [theme, setTheme] = useState('aurora');
  const [opt, setOpt] = useState({ units: true, streak: true, courses: true, english: true });
  const [msg, setMsg] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const data = readTracker(); const slugs = enrolledKey ? enrolledKey.split(',') : []; const t = courseTotals(slugs, data);
    let w = null; try { const p = JSON.parse(localStorage.getItem('coodley-eng-plan') || 'null'); if (p?.start) w = WEEKS.filter((_, i) => [0, 1, 2, 3, 4, 5, 6].every((k) => p.done?.[`${i}-${k}`])).length; } catch { /* */ }
    setMine({
      done: t.done, total: t.total, s: streakDays(data), w,
      u: t.units.map((u) => [`Unit ${u.n}: ${u.name}`, u.pct]),
      c: allCourseStatus(data).filter((c) => c.complete && slugs.includes(c.course.slug)).map((c) => c.course.title || c.course.name || c.course.slug),
    });
    try { setName(localStorage.getItem('coodley-cert-name') || ''); setTag(localStorage.getItem('coodley-card-tag') || ''); } catch { /* */ }
  }, [enrolledKey]);

  const data = shared ? { ...shared } : mine && { ...mine, n: name.trim(), t: tag.trim() };
  useEffect(() => { if (data && ref.current) draw(ref.current, data, shared ? { units: true, streak: true, courses: true, english: true } : opt, shared ? 'story' : fmt, shared ? (shared.th || 'aurora') : theme); });

  const link = !shared && mine && typeof window !== 'undefined'
    ? `${window.location.origin}/profile-card/?d=${enc({ n: name.trim(), t: tag.trim(), done: mine.done, total: mine.total, s: opt.streak ? mine.s : 0, c: opt.courses ? mine.c : [], w: opt.english ? mine.w : null, u: opt.units ? mine.u.filter((u) => u[1] > 0) : [], th: theme })}` : '';
  const copy = async () => { try { await navigator.clipboard.writeText(link); setMsg('Link copied.'); } catch { setMsg('Could not copy the link. Select it below and copy.'); } };
  const share = async () => {
    ref.current.toBlob(async (b) => {
      const f = new File([b], 'coodley-progress.png', { type: 'image/png' });
      try {
        if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: 'My Coodley progress', text: 'Free coding platform: coodley.in' });
        else if (navigator.share) await navigator.share({ title: 'My Coodley progress', url: link });
        else setMsg('This browser has no share menu. Download the PNG and share it.');
      } catch { /* cancelled */ }
    });
  };

  return (
    <>
      <SEO title="Progress card: share your learning progress" description="Make a card of your Coodley progress, download the PNG or share a link." path="/profile-card/" noindex />
      <div className="page-pad rv pc-page" style={{ maxWidth: 1080 }}>
        <Breadcrumbs items={[{ label: 'Progress card', href: '/profile-card/' }]} />
        <header className="rv-head">
          <h1>Progress <span>card</span></h1>
          <p>{shared ? 'This card was shared by a learner. It is their own tracker data and is not verified by Coodley.' : 'Make a card from your tracker. Download it and share it anywhere. It is created in your browser and nothing is uploaded.'}</p>
        </header>
        {!shared && mine && !mine.total && <p className="rv-fine">You are not enrolled in any course yet, so the card shows no topics. <Link to="/courses/">Enroll in a course</Link></p>}
        {shared && <p><Link className="btn-primary" to="/profile-card/">Make your card</Link></p>}
        <div className={shared ? undefined : 'pc-layout'}>
        <div className="pc-side">
        {!shared && mine && (
          <div className="pc-controls">
            <label className="cm-name">Name<input value={name} maxLength={40} onChange={(e) => { setName(e.target.value); try { localStorage.setItem('coodley-cert-name', e.target.value); } catch { /* */ } }} placeholder="Your name" /></label>
            <label className="cm-name">One line (optional)<input value={tag} maxLength={80} onChange={(e) => { setTag(e.target.value); try { localStorage.setItem('coodley-card-tag', e.target.value); } catch { /* */ } }} placeholder="E.g. Learning Full Stack" /></label>
            <div className="pc-row"><b>Size</b>{[['story', 'Portrait (auto height)'], ['square', 'Square']].map(([k, l]) => <button key={k} type="button" className={fmt === k ? 'on' : ''} onClick={() => setFmt(k)}>{l}</button>)}</div>
            <div className="pc-row"><b>Theme</b>{Object.keys(THEMES).map((k) => <button key={k} type="button" className={theme === k ? 'on' : ''} onClick={() => setTheme(k)}>{k}</button>)}</div>
            <div className="pc-row"><b>Show on card</b>{[['units', 'Unit progress'], ['streak', 'Streak'], ['courses', 'Complete courses'], ['english', 'English plan']].map(([k, l]) => <label key={k}><input type="checkbox" checked={opt[k]} onChange={(e) => setOpt({ ...opt, [k]: e.target.checked })} /> {l}</label>)}</div>
          </div>
        )}
        </div>
        <div className="pc-preview">
        {data ? <canvas ref={ref} className="pc-canvas" style={{ maxWidth: fmt === 'story' && !shared ? 420 : 640 }} aria-label="Progress card" /> : <p className="rv-fine">Loading...</p>}
        {shared && data && <div className="rv-btns" style={{ marginTop: 16 }}><button type="button" className="btn-ghost" onClick={() => download(ref.current, 'coodley-progress-card.png')}>Download this card (PNG)</button></div>}
        {!shared && mine && (
          <div className="rv-btns" style={{ marginTop: 16 }}>
            <button type="button" className="btn-primary" onClick={() => download(ref.current, `coodley-progress-${fmt}.png`)}>Download PNG</button>
            <button type="button" className="btn-ghost" onClick={share}>Share</button>
            <button type="button" className="btn-ghost" onClick={copy}>Copy link</button>
          </div>
        )}
        {msg && <p className="rv-fine" role="status">{msg}</p>}
        {!shared && link && <input className="pc-link" readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Share link" />}
        {!shared && link && <p className="rv-fine">The link contains only the numbers on the card and nothing is saved on a server. Anyone opening it sees these numbers; they do not update live.</p>}
        </div>
        </div>
        {!shared && mine && (
          <section className="pc-guide" aria-label="How to download and share">
            <h2>How to download and share your card</h2>
            <ol>
              <li><b>Pick a size.</b> Portrait grows or shrinks with the details you show, and suits stories and status. Square suits posts and LinkedIn.</li>
              <li><b>Press &ldquo;Download PNG&rdquo;.</b> The image is made in your browser and saved as a PNG file. On a laptop it goes to your Downloads folder; on a phone it goes to Downloads or Photos.</li>
              <li><b>Post it.</b> Open Instagram, WhatsApp or LinkedIn and choose the saved image. On a phone you can also press &ldquo;Share&rdquo; to send it straight to an app.</li>
              <li><b>Or share the link.</b> &ldquo;Copy link&rdquo; gives a page that shows the same numbers, with its own download button.</li>
            </ol>
            <p className="rv-fine">The card shows your numbers from this browser&apos;s tracker. They are self-reported and not verified by Coodley.</p>
          </section>
        )}
      </div>
    </>
  );
}
