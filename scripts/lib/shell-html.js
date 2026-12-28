// Renders the SAME navbar / mobile menu / footer that the React app shows,
// as plain HTML, for pages that are static files (not React routes) — e.g.
// public/tools/progress-tracker/index.html. Everything comes from
// src/config/navigation.js + src/config/icons.js, so a link or label edited
// there updates every page. No inline event handlers (CSP-safe):
// public/assets/js/main.js wires up the hamburger / overlay by id.
import {
  authRoutes,
  footerColumns,
  footerLegal,
  footerSocial,
  mobileExtraNav,
  primaryNav,
  UNIT_NAV,
  UNIT_COLOR,
  SITE_NAME,
  SITE_TAGLINE,
} from '../../src/config/navigation.js';
import { ICONS } from '../../src/config/icons.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const icon = (name, size, color = 'currentColor', sw = 2) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

// Same alignment as <Icon inline> in React.
const inlineIcon = (...a) => icon(...a).replace('<svg ', '<svg style="vertical-align:-0.18em;flex-shrink:0" ');

const ext = (href) => (/^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '');

const unitsMega = () =>
  `<div class="nav-dd-head"><a href="/learn/roadmap/" class="nav-dd-all">Full Roadmap — ${UNIT_NAV.length} units, ${UNIT_NAV.reduce((s, u) => s + u.stages.length, 0)} stages ${icon('arrowRight', 13)}</a><a href="/study/" class="nav-dd-all">Reading Material ${icon('arrowRight', 13)}</a></div>
      <div class="nav-dd-grid">${UNIT_NAV.map(
        (u) =>
          `<div class="nav-dd-unit" style="--uc:${UNIT_COLOR[u.color]}"><a href="${esc(u.href)}" class="nav-dd-utitle"><span class="nav-dd-num">${u.n}</span> ${esc(u.label)}</a><ul>${u.stages
            .map((s) => `<li><a href="${esc(s.href)}"><span>${esc(s.num)}</span> ${esc(s.name)}</a></li>`)
            .join('')}</ul></div>`,
      ).join('')}</div>`;

const desktopItem = (i) => {
  if (!i.dropdown) return `<li><a href="${esc(i.href)}"${i.className ? ` class="${i.className}"` : ''}>${icon(i.icon, 14, i.color)}${esc(i.shortLabel || i.label)}</a></li>`;
  const mega = i.dropdown === 'units';
  const body = mega
    ? unitsMega()
    : `<ul class="nav-dd-list">${i.children
        .map((c) => `<li><a href="${esc(c.href)}">${icon(c.icon, 16)}<span><b>${esc(c.label)}</b><small>${esc(c.desc)}</small></span></a></li>`)
        .join('')}</ul>`;
  return `<li class="nav-dd${mega ? ' nav-dd-mega' : ''}"><a href="${esc(i.href)}" class="nav-dd-trigger" aria-haspopup="true">${icon(i.icon, 14, i.color)}${esc(i.shortLabel || i.label)}${icon('chevronDown', 12)}</a><div class="nav-dd-panel" role="group" aria-label="${esc(i.label)} menu">${body}</div></li>`;
};

const mobileItem = (i) => {
  if (i.dropdown === 'list')
    return `<details class="mm-dd"><summary>${icon(i.icon, 15, i.color)}${esc(i.label)}${icon('chevronDown', 13)}</summary><div class="mm-dd-body">${i.children.map((c) => `<a href="${esc(c.href)}">${icon(c.icon, 14)}${esc(c.label)}</a>`).join('')}</div></details>`;
  if (i.dropdown === 'units')
    return `<details class="mm-dd"><summary>${icon(i.icon, 15, i.color)}${esc(i.label)} (${UNIT_NAV.length})${icon('chevronDown', 13)}</summary><div class="mm-dd-body">${UNIT_NAV.map(
      (u) =>
        `<details class="mm-unit" style="--uc:${UNIT_COLOR[u.color]}"><summary><span class="nav-dd-num">${u.n}</span> ${esc(u.label)}${icon('chevronDown', 12)}</summary><div class="mm-dd-body"><a href="${esc(u.href)}" class="mm-unit-all">Unit ${u.n} overview</a>${u.stages.map((s) => `<a href="${esc(s.href)}"><span class="mm-snum">${esc(s.num)}</span> ${esc(s.name)}</a>`).join('')}</div></details>`,
    ).join('')}</div></details>`;
  return `<a href="${esc(i.href)}"${i.className ? ` class="${i.className}"` : ''}>${icon(i.icon, 15, i.color)}${esc(i.label)}</a>`;
};

export function renderNav() {
  const links = primaryNav.map(desktopItem).join('\n      ');
  const mobile = [...primaryNav, ...mobileExtraNav].map(mobileItem).join('\n  ');

  return `<nav aria-label="Main navigation">
  <a href="/" class="nav-logo"><div class="logo-mark">${icon('code', 18, 'currentColor', 2.5)}</div>${SITE_NAME}</a>
  <ul class="nav-links">
      ${links}
  </ul>
  <div class="nav-right">
    <a href="/support/" class="btn-donate nav-donate" style="padding:7px 14px;font-size:.78rem;">${icon('heart', 13)}<span>Support</span></a>
    <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme" type="button">
      <svg id="themeIcon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
    </button>
    <div class="nav-auth">
      <a href="${authRoutes.login}" class="btn-nav-ghost nav-login">Log in</a>
      <a href="${authRoutes.signup}" class="btn-nav nav-signup">Sign up</a>
    </div>
    <button class="nav-hamburger" id="hamburger" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileMenu" type="button">${icon('menu', 18)}</button>
  </div>
</nav>

<div class="mobile-nav-overlay" id="mobileOverlay"></div>

<div class="nav-mobile-menu" id="mobileMenu" aria-label="Mobile Navigation">
  ${mobile}
  <div class="mobile-divider"></div>
  <div class="mobile-auth">
    <a href="${authRoutes.login}" class="btn-nav-ghost">${icon('login', 14)} Log in</a>
    <a href="${authRoutes.signup}" class="btn-nav">${icon('userPlus', 14)} Sign up</a>
  </div>
  <div class="mobile-actions">
    <a href="/support/" class="btn-donate" style="font-size:.82rem;padding:8px 16px;">${icon('heart', 13)} Support</a>
    <a href="/learn/" class="btn-nav mobile-start-btn">Start Learning ${icon('arrowRight', 14, 'currentColor', 2.5)}</a>
  </div>
</div>`;
}

export function renderFooter() {
  const social = footerSocial
    .map(
      (s) =>
        `<a href="${esc(s.href)}" class="social-btn"${s.style ? ` style="${Object.entries(s.style).map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}:${v}`).join(';')}"` : ''}${ext(s.href)}>${icon(s.icon, 13)}${esc(s.label)}</a>`,
    )
    .join('\n          ');

  const cols = footerColumns
    .map(
      (c) => `<div class="footer-col${c.className ? ` ${c.className}` : ''}">
        <h4>${esc(c.title)}</h4>
        <div class="footer-links">
        ${c.links
          .filter((l) => l.auth !== 'user')
          .map(
            (l) =>
              `<a href="${esc(l.href)}"${l.className ? ` class="${l.className}"` : ''}${l.color ? ` style="color:${l.color}"` : ''}${ext(l.href)}>${icon(l.icon, 13, l.color || 'currentColor')}${esc(l.label)}${l.badge ? `<span class="footer-tracker-badge">${esc(l.badge)}</span>` : ''}</a>`,
          )
          .join('\n        ')}
        </div>
      </div>`,
    )
    .join('\n      ');

  const legal = footerLegal
    .map((l) => `<a href="${esc(l.href)}"${l.color ? ` style="color:${l.color}"` : ''}>${l.icon ? inlineIcon(l.icon, 13, l.color || 'currentColor') : ''} ${esc(l.label)}</a>`)
    .join('\n        ');

  return `<link rel="stylesheet" href="/assets/css/footer.css">
<footer>
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="/" class="nav-logo" style="font-size:1.1rem;margin-bottom:4px;display:inline-flex;"><div class="logo-mark" style="width:28px;height:28px;">${icon('code', 14, 'currentColor', 2.5)}</div>${SITE_NAME}</a>
        <p>${esc(SITE_TAGLINE)}</p>
        <div class="footer-social">
          ${social}
        </div>
      </div>
      ${cols}
    </div>
    <div class="install-app" id="footerInstall">
      <span class="install-ico">${icon('laptop', 22)}</span>
      <div><b>Get the Coodley app</b><small>Open it from your home screen or desktop.</small></div>
      <button type="button" class="btn-primary">Install app</button>
      <p role="status" hidden></p>
    </div>
    <hr class="footer-divider" />
    <div class="footer-bottom">
      <div class="footer-bottom-left">
        <p>Made with <span>${inlineIcon('heartFill', 12, '#f56565')}</span> for Indian developers &nbsp;·&nbsp; © ${new Date().getFullYear()} ${SITE_NAME}</p>
        <p style="margin-top:3px;font-size:.72rem;">No ads right now (<a href="/support/#ads-policy" style="text-decoration:underline">ads policy</a>). We do not sell data. No fake guarantees. Just learning.</p>
      </div>
      <div class="footer-legal">
        ${legal}
      </div>
    </div>
  </div>
</footer>`;
}
