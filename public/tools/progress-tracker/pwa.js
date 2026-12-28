// Registers the tracker service worker and shows an "Install app" button when the browser allows it.
(function () {
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('/tools/progress-tracker/sw.js', { scope: '/tools/progress-tracker/' }).catch(function () {}); });
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var card = document.getElementById('footerInstall');
  function wireCard(getPrompt) {
    card = document.getElementById('footerInstall');
    if (!card) return;
    if (standalone) { card.remove(); return; }
    card.querySelector('button').addEventListener('click', function () {
      var p = getPrompt();
      if (p) { p.prompt(); return; }
      var help = card.querySelector('[role=status]');
      help.hidden = false;
      help.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
        ? 'In Safari, tap Share, then choose “Add to Home Screen”.'
        : 'Open your browser menu and choose “Install app” or “Add to Home screen”. If it is missing, the app may already be installed or this browser does not support it.';
    });
    window.addEventListener('appinstalled', function () { card.remove(); });
  }
  var deferred;
  document.addEventListener('DOMContentLoaded', function () { wireCard(function () { return deferred; }); });
  if (standalone) return;
  var btn;
  function make(text, onclick) {
    if (btn) return; btn = document.createElement('button'); btn.type = 'button'; btn.textContent = text; btn.id = 'pwa-install';
    btn.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9999;padding:10px 16px;border-radius:999px;border:1px solid rgba(61,232,176,.5);background:#0c1f1a;color:#3de8b0;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.4)';
    btn.onclick = onclick; document.body.appendChild(btn);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; make('Install app', function () { deferred.prompt(); deferred.userChoice.finally(function () { if (btn) btn.remove(); btn = null; }); }); });
  window.addEventListener('appinstalled', function () { if (btn) btn.remove(); });
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios) window.addEventListener('load', function () { setTimeout(function () { make('Phone par install', function () { alert('In Safari, press Share (⬆), then choose "Add to Home Screen".'); }); }, 1500); });
})();
