/* Coodley — gentle support popup for the static reading pages (tracker + /study/).
 * Shows once after the reader has actively spent a while on the page. Closable (X, Esc, backdrop).
 * Not shown again for a few days after close. Skipped for Orbit-plan users (they already support us).
 * No ads exist on Coodley, so the 2nd button points to the real paid product: Orbit sync. */
(function () {
  'use strict';
  var SHOW_AFTER_MS = 150000;      // active, visible reading time
  var COOLDOWN_CLOSE = 3 * 864e5;  // 3 days after close
  var COOLDOWN_ACT = 14 * 864e5;   // 14 days after clicking a button
  var KEY = 'coodley-support-popup';
  var SKEY = 'coodley-support-popup-session';

  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { s.setItem(k, v); } catch (e) { /* storage blocked */ } }

  var until = Number(get(localStorage, KEY) || 0);
  if (until > Date.now() || get(sessionStorage, SKEY)) return;

  var active = 0, last = Date.now(), shown = false, timer;
  function tick() {
    var now = Date.now();
    if (document.visibilityState === 'visible' && document.hasFocus()) active += Math.min(now - last, 2000);
    last = now;
    if (active >= SHOW_AFTER_MS) { clearInterval(timer); show(); }
  }
  timer = setInterval(tick, 1000);

  var css = '' +
    '#cdl-sp-ov{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,8,15,.66);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:cdlspf .25s ease}' +
    '#cdl-sp{position:relative;width:100%;max-width:440px;max-height:calc(100vh - 32px);overflow-y:auto;background:#0f1522;color:#e8edf5;border:1px solid rgba(61,232,176,.35);border-radius:18px;padding:26px 22px 22px;box-shadow:0 24px 70px rgba(0,0,0,.6);font-family:inherit;animation:cdlspu .3s ease}' +
    '#cdl-sp h2{margin:0 0 8px;font-size:1.25rem;line-height:1.3;padding-right:34px}' +
    '#cdl-sp p{margin:0 0 14px;color:#a9b4c6;font-size:.92rem;line-height:1.65}' +
    '#cdl-sp .cdl-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:10px;border:0;background:transparent;color:#a9b4c6;font-size:1.5rem;line-height:1;cursor:pointer}' +
    '#cdl-sp .cdl-x:hover,#cdl-sp .cdl-x:focus-visible{background:rgba(255,255,255,.08);color:#fff}' +
    '#cdl-sp .cdl-row{display:grid;gap:10px}' +
    '#cdl-sp a.cdl-b{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:10px 14px;border-radius:12px;font-weight:700;font-size:.92rem;text-decoration:none;text-align:center}' +
    '#cdl-sp a.cdl-b small{display:block;font-weight:500;font-size:.72rem;opacity:.8}' +
    '#cdl-sp a.cdl-1{background:#a87cf5;color:#120a24}' +
    '#cdl-sp a.cdl-2{background:rgba(61,232,176,.12);color:#3de8b0;border:1px solid rgba(61,232,176,.45)}' +
    '#cdl-sp a.cdl-b:hover{filter:brightness(1.1)}' +
    '#cdl-sp .cdl-later{display:block;width:100%;margin-top:10px;background:none;border:0;color:#7d8aa0;font-size:.8rem;cursor:pointer;padding:8px}' +
    '#cdl-sp .cdl-fine{margin:12px 0 0;font-size:.74rem;color:#7d8aa0}' +
    '@keyframes cdlspf{from{opacity:0}to{opacity:1}}@keyframes cdlspu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#cdl-sp-ov,#cdl-sp{animation:none}}';

  function isCloudUser() {
    // tracker-bridge.js shows a pill "Orbit sync on" for active Orbit plan users
    return /Orbit sync on/i.test(document.body ? document.body.innerText.slice(0, 20000) : '');
  }

  function show() {
    if (shown || isCloudUser()) return;
    shown = true;
    set(sessionStorage, SKEY, '1');
    var prevFocus = document.activeElement;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var ov = document.createElement('div'); ov.id = 'cdl-sp-ov';
    ov.innerHTML =
      '<div id="cdl-sp" role="dialog" aria-modal="true" aria-labelledby="cdl-sp-t">' +
      '<button type="button" class="cdl-x" aria-label="Close">&times;</button>' +
      '<h2 id="cdl-sp-t">Learned something from Coodley?</h2>' +
      '<p>Coodley is free and has no ads. If it helped you, a small contribution helps run the site. Or get the Orbit plan to sync your progress across devices.</p>' +
      '<div class="cdl-row">' +
      '<a class="cdl-b cdl-1" href="/support/#give" data-act="1">Support with UPI</a>' +
      '<a class="cdl-b cdl-2" href="/dashboard/billing" data-act="1"><span>Orbit plan<small>Progress on all devices, subscription</small></span></a>' +
      '</div>' +
      '<button type="button" class="cdl-later">Not now, let me read</button>' +
      '<p class="cdl-fine">Donations are voluntary. Reading stays free.</p>' +
      '</div>';
    document.body.appendChild(ov);
    var box = ov.firstChild, x = box.querySelector('.cdl-x');
    x.focus();
    function close(acted) {
      set(localStorage, KEY, String(Date.now() + (acted ? COOLDOWN_ACT : COOLDOWN_CLOSE)));
      document.removeEventListener('keydown', onKey, true);
      ov.remove(); st.remove();
      if (prevFocus && prevFocus.focus) { try { prevFocus.focus(); } catch (e) { /* gone */ } }
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(false); return; }
      if (e.key !== 'Tab') return;
      var f = box.querySelectorAll('a,button'); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    document.addEventListener('keydown', onKey, true);
    x.addEventListener('click', function () { close(false); });
    box.querySelector('.cdl-later').addEventListener('click', function () { close(false); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(false); });
    box.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-act]'); if (a) set(localStorage, KEY, String(Date.now() + COOLDOWN_ACT)); });
  }
  window.__coodleySupportPopup = { show: show };
})();
