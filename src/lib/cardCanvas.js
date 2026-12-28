// Canvas drawing for the completion page and the share card. No external fonts/images (works offline, no tainting).
const FONT = "'Bricolage Grotesque','DM Sans',system-ui,-apple-system,Segoe UI,Roboto,sans-serif";

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export function fitText(ctx, text, maxW, size, weight = 800) {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${FONT}`; s -= 2; } while (ctx.measureText(text).width > maxW && s > 18);
  return s + 2;
}

export function wrap(ctx, text, maxW) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) { const t = line ? `${line} ${w}` : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}

export const THEMES = {
  aurora: { bg1: '#06110e', bg2: '#0b1730', a: '#3de8b0', b: '#5ba4f5', fg: '#ecf3ff', mute: '#8fa3bd', card: 'rgba(255,255,255,0.06)' },
  sunset: { bg1: '#1b0b14', bg2: '#2a1230', a: '#ffb86b', b: '#ff6b9a', fg: '#fff1f5', mute: '#c9a0b4', card: 'rgba(255,255,255,0.07)' },
  light: { bg1: '#f4f7fb', bg2: '#e6efff', a: '#00805b', b: '#2459d6', fg: '#0c1220', mute: '#4c5d73', card: 'rgba(0,0,0,0.05)' },
};

export function paintBackground(ctx, w, h, th) {
  const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, th.bg1); g.addColorStop(1, th.bg2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const orb = (x, y, r, c) => { const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, 'transparent'); ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h); };
  orb(w * 0.1, h * 0.05, w * 0.8, `${th.a}44`); orb(w * 0.95, h * 0.45, w * 0.7, `${th.b}33`);
  ctx.strokeStyle = th.fg === '#0c1220' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 54) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
}

export function logo(ctx, x, y, size, th) {
  roundRect(ctx, x, y, size, size, size * 0.26); ctx.fillStyle = th.a; ctx.fill();
  ctx.fillStyle = th.bg1; ctx.font = `800 ${size * 0.62}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('C', x + size / 2, y + size / 2 + size * 0.03);
  ctx.textAlign = 'left'; ctx.fillStyle = th.fg; ctx.font = `800 ${size * 0.62}px ${FONT}`; ctx.textBaseline = 'middle';
  ctx.fillText('Coodley', x + size * 1.25, y + size / 2 + size * 0.03);
}

export { FONT };

export function download(canvas, name) {
  canvas.toBlob((b) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, 'image/png');
}
