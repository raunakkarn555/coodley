// Draws a course certificate (used by the certificate page and the public verify page).
import qrcode from 'qrcode-generator';
import { unitsOf } from './courseUnits';
import { THEMES, paintBackground, logo, roundRect, fitText, wrap, FONT } from './cardCanvas';

export function certificateDetail(course) {
  const units = unitsOf(course);
  return `${units.length} unit${units.length > 1 ? 's' : ''}  ·  ${units.reduce((n, u) => n + u.study, 0)} reading pages`;
}

const fmtDate = (t) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

// QR on a white tile so phone cameras can read it on the dark card.
function drawQr(ctx, text, x, y, size) {
  const qr = qrcode(0, 'M'); qr.addData(text); qr.make();
  const n = qr.getModuleCount(); const cell = Math.floor(size / (n + 8)); const pad = Math.floor((size - cell * n) / 2);
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#000';
  for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) if (qr.isDark(r, c)) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, cell, cell);
}

export function drawCertificate(canvas, { name, course, done, total, date, detail, ref, sample, verifyUrl }) {
  const W = 1600; const H = 1130; const th = THEMES.aurora;
  canvas.width = W; canvas.height = H; const ctx = canvas.getContext('2d');
  paintBackground(ctx, W, H, th);
  ctx.strokeStyle = `${th.a}88`; ctx.lineWidth = 3; roundRect(ctx, 40, 40, W - 80, H - 80, 36); ctx.stroke();
  logo(ctx, 110, 100, 64, th);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = th.a; ctx.font = `700 26px ${FONT}`; ctx.fillText('CERTIFICATE OF COMPLETION', W / 2, 300);
  ctx.fillStyle = th.mute; ctx.font = `400 34px ${FONT}`; ctx.fillText('This record shows that', W / 2, 380);
  const ns = fitText(ctx, name, W - 360, 120); ctx.fillStyle = th.fg; ctx.font = `800 ${ns}px ${FONT}`; ctx.fillText(name, W / 2, 520);
  ctx.fillStyle = th.mute; ctx.font = `400 34px ${FONT}`; ctx.fillText('has completed this course on Coodley', W / 2, 600);
  const cs = fitText(ctx, course, W - 300, 70); ctx.fillStyle = th.a; ctx.font = `800 ${cs}px ${FONT}`; ctx.fillText(course, W / 2, 705);
  ctx.fillStyle = th.fg; ctx.font = `500 32px ${FONT}`; ctx.fillText(`${done} / ${total} topics marked complete in the tracker  ·  ${fmtDate(date)}`, W / 2, 790);
  ctx.fillStyle = th.mute; ctx.font = `400 26px ${FONT}`; ctx.fillText(`${detail}  ·  Certificate ID ${ref}`, W / 2, 838);
  ctx.fillStyle = th.mute; ctx.font = `400 24px ${FONT}`;
  const note = 'This is a self-reported record of topics marked in the Coodley Progress Tracker. It is not a certificate from a school, college or institute, and it is not proof of skill or employability.';
  wrap(ctx, note, W - 640).forEach((l, i) => ctx.fillText(l, W / 2, 900 + i * 36));
  ctx.fillStyle = th.mute; ctx.font = `500 22px ${FONT}`; ctx.fillText('coodley.in', W / 2, H - 90);
  if (verifyUrl) {
    drawQr(ctx, verifyUrl, W - 280, H - 270, 190);
    ctx.fillStyle = th.mute; ctx.font = `500 20px ${FONT}`; ctx.fillText(sample ? 'Sample QR' : 'Scan to verify', W - 185, H - 56);
  }
  if (sample) {
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.35); ctx.fillStyle = 'rgba(239,68,68,0.22)'; ctx.font = `900 200px ${FONT}`; ctx.fillText('SAMPLE', 0, 70); ctx.restore();
  }
}
