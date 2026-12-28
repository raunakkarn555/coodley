// Builds the data-driven blocks of the Home page (units grid + roadmap phases + totals)
// from the syllabus, so the Home page can never drift from the Progress Tracker.
import { ICONS } from '../config/icons';
import { UNITS, TOTALS, pct } from './syllabus';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = (name, size = 18, color = 'currentColor') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

const LEVEL = { u1: 'Beginner', u2: 'Intermediate', u3: 'Intermediate', u4: 'Interview Critical', u5: 'Advanced', u6: 'Career', u7: 'Core CS', u8: 'Interview Critical', u9: 'Future Skills', u10: 'Career Skill', u11: 'Beginner', u12: 'Advanced' };

export function unitCardsHtml() {
  const cards = UNITS.map((u) => {
    const pills = u.stages.slice(0, 5).map((s) => `<span class="topic-pill">${esc(s.name)}</span>`).join('');
    const more = u.stages.length > 5 ? `<span class="topic-pill">+${u.stages.length - 5} more</span>` : '';
    return `<a class="lu-card" href="${u.href}" style="--uc:${u.hex};display:block">
  <div class="lu-top"><span class="lu-num">${String(u.n).padStart(2, '0')}</span>${svg(u.icon, 22, u.hex)}</div>
  <h4>${esc(u.name)}</h4>
  <p>${esc(u.tagline)}</p>
  <div class="subject-chapters" style="margin:0 0 10px">${pills}${more}</div>
  <div class="lu-meta">${u.stages.length} stages · ${u.count} topics · ${esc(u.months)}</div>
  <div class="rm-bar" aria-hidden="true"><i style="width:${pct(u.study, u.count)}%"></i></div>
  <span class="lu-read">${u.study > 0 ? `${u.study} reading pages ready` : 'Reading pages coming soon'}</span>
</a>`;
  }).join('\n');
  return `<div class="lu-grid">${cards}</div>
<p style="text-align:center;margin-top:24px"><a href="/learn/roadmap/" class="btn-ghost" style="text-decoration:none">See the full roadmap</a> <a href="/study/" class="btn-ghost" style="text-decoration:none;margin-left:8px">Reading material</a></p>`;
}

export function phasesHtml() {
  return `<div class="phase-list">${UNITS.map((u, i) => {
    const topics = u.stages.map((s) => `<span class="topic-pill">${esc(s.num)} ${esc(s.name)}</span>`).join('');
    return `<div class="phase-item${i === 0 ? ' active' : ''}">
  <div class="phase-left"><div class="phase-node">${String(u.n).padStart(2, '0')}</div><div class="phase-line"></div></div>
  <div class="phase-body">
    <div class="phase-top">
      <div class="phase-title-row">
        <div class="phase-icon" style="background:color-mix(in srgb, ${u.hex} 14%, transparent);color:${u.hex}">${svg(u.icon, 18, u.hex)}</div>
        <div class="phase-name">Unit ${u.n} — ${esc(u.name)}</div>
      </div>
      <div class="phase-badges"><span class="badge badge-green">${esc(LEVEL[u.id] || 'Unit')}</span></div>
    </div>
    <p class="phase-desc">${esc(u.description)}</p>
    <div class="phase-topics">${topics}</div>
    <div class="phase-meta">
      <span>${svg('clock', 13)}${esc(u.months)}</span>
      <span>${u.stages.length} stages · ${u.chapterCount} chapters · ${u.count} topics</span>
      <span><a href="${u.href}" style="color:${u.hex};text-decoration:none">Unit ${u.n} details &rarr;</a></span>
    </div>
  </div>
</div>`;
  }).join('\n')}</div>`;
}

export function fillHome(html) {
  const done = Math.round(TOTALS.topics * 0.18);
  return html
    .replaceAll('{{TOTAL_UNITS}}', TOTALS.units)
    .replaceAll('{{TOTAL_STAGES}}', TOTALS.stages)
    .replaceAll('{{TOTAL_TOPICS}}', TOTALS.topics)
    .replaceAll('{{TOTAL_STUDY}}', TOTALS.study)
    .replaceAll('{{DEMO_DONE}}', done)
    .replaceAll('{{DEMO_LEFT}}', TOTALS.topics - done)
    .replace('{{UNIT_CARDS}}', unitCardsHtml())
    .replace('{{PHASES}}', phasesHtml());
}
