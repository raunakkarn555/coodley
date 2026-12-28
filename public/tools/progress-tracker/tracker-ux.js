/* Adds quick actions on the dashboard and a mobile bottom menu. It only clicks the
   tracker's existing tab buttons, so all saving logic stays where it was. */
(function () {
  'use strict';
  var ic = function (n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var tabs = document.querySelectorAll('.nbtn[data-sec]');
  var dash = document.getElementById('sec-dashboard');
  if (!tabs.length || !dash) return;
  var open = function (sec) {
    var b = document.querySelector('.nbtn[data-sec="' + sec + '"]');
    if (b) b.click();
    window.scrollTo(0, 0);
  };

  var ACTIONS = [
    ['syllabus', 'book', 'Tick a topic', 'Open the syllabus and mark what you learned'],
    ['daily', 'flame', 'Log today', 'Study hours, mood and streak'],
    ['todo', 'check', 'Add a task', 'Plan what to do next'],
    ['timer', 'hourglass', 'Start a timer', 'Focus and save the session'],
  ];
  var quick = document.createElement('div');
  quick.className = 'ux-quick';
  quick.innerHTML = '<h2>What do you want to do?</h2><div class="ux-grid">' +
    ACTIONS.map(function (a) { return '<button type="button" class="ux-act" data-go="' + a[0] + '">' + ic(a[1]) + a[2] + '<small>' + a[3] + '</small></button>'; }).join('') +
    '<a class="ux-act" href="/dashboard/my-path">' + ic('target') + 'My Path<small>Choose which units to track</small></a></div>';
  dash.insertBefore(quick, dash.firstChild);

  var sheet = document.createElement('div');
  sheet.className = 'ux-sheet';
  sheet.innerHTML = '<div role="dialog" aria-label="All sections">' +
    Array.prototype.map.call(tabs, function (t) { return '<button type="button" data-go="' + t.dataset.sec + '">' + t.textContent.trim() + '</button>'; }).join('') + '</div>';

  var bar = document.createElement('nav');
  bar.className = 'ux-bar';
  bar.setAttribute('aria-label', 'Tracker sections');
  bar.innerHTML = [['dashboard', 'target', 'Home'], ['syllabus', 'book', 'Syllabus'], ['daily', 'flame', 'Daily'], ['timer', 'hourglass', 'Timer']]
    .map(function (a) { return '<button type="button" data-go="' + a[0] + '">' + ic(a[1]) + a[2] + '</button>'; }).join('') +
    '<button type="button" data-more aria-expanded="false">' + ic('layers') + 'All</button>';
  document.body.appendChild(sheet);
  document.body.appendChild(bar);

  var more = bar.querySelector('[data-more]');
  var setSheet = function (v) { sheet.classList.toggle('open', v); more.setAttribute('aria-expanded', String(v)); };
  var mark = function () {
    var cur = document.querySelector('.nbtn.active');
    bar.querySelectorAll('[data-go]').forEach(function (b) {
      if (cur && b.dataset.go === cur.dataset.sec) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  };
  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (go) { setSheet(false); open(go.dataset.go); }
    else if (e.target.closest('[data-more]')) setSheet(!sheet.classList.contains('open'));
    else if (e.target === sheet) setSheet(false);
    mark();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSheet(false); });
  mark();

  // My Path is read once at load; reload if it was changed before coming back with the Back button.
  var path = localStorage.getItem('coodley-my-path');
  window.addEventListener('pageshow', function (e) { if (e.persisted && localStorage.getItem('coodley-my-path') !== path) location.reload(); });
})();

/* Every tab change starts from the top of the page. */
document.addEventListener('click', function (e) {
  if (e.target.closest('.nbtn[data-sec], [data-go]')) {
    setTimeout(function () { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, 0);
  }
}, true);

/* FAQ: one answer open at a time, with the same word-by-word blur reveal as the site. */
(function () {
  'use strict';
  function wrapWords(box) {
    var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = [], n, i = 0;
    while ((n = walker.nextNode())) if (n.nodeValue.trim() && !/flex|grid/.test(getComputedStyle(n.parentElement).display)) nodes.push(n);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(function (w) {
        if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; }
        var s = document.createElement('span');
        s.className = 'fw';
        s.style.animationDelay = Math.min(i++ * 18, 900) + 'ms';
        s.textContent = w;
        frag.appendChild(s);
      });
      node.parentNode.replaceChild(frag, node);
    });
  }
  document.addEventListener('click', function (e) {
    var q = e.target.closest('#sec-faq .faq-q');
    if (!q) return;
    // Runs after the tracker's own toggle.
    setTimeout(function () {
      var item = q.closest('.faq-item'), open = item.classList.contains('open');
      document.querySelectorAll('#sec-faq .faq-item').forEach(function (other) {
        if (open && other !== item) other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', String(other.classList.contains('open')));
      });
      if (!open) return;
      var answer = item.querySelector('.faq-a');
      if (!answer.dataset.wrapped) { wrapWords(answer); answer.dataset.wrapped = '1'; }
      if (item.getBoundingClientRect().top < 0) item.scrollIntoView({ block: 'start' });
    }, 0);
  });
})();
