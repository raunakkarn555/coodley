// Registers the tracker service worker and wires the footer "Install app" button.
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
  // Install is offered only by the footer card above (no floating button).
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
})();
