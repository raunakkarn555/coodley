// Coodley AI + back to top for the Progress Tracker (same look and API as src/components/ui/CoodleyAI.jsx).
(function () {
  'use strict';
  var IDEAS = [
    ['lightbulb', 'Doubt poochho', 'Closure kya hota hai?', 'What is a closure?'],
    ['database', 'SQL samjho', 'JOIN example ke saath', 'SQL JOIN samjhao'],
    ['calendar', 'Study plan', 'Roz kya padhna hai', 'Make me a study plan'],
    ['trendingUp', 'Revision', 'Yaad kaise rakhein', 'How should I revise what I have learned?']
  ];
  var STOP = /^(what|is|the|how|to|me|my|kya|hai|samjhao|make|an|of|in|hain|are|course|courses|coodley|about)$/;
  function ic(n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  var root = document.createElement('div');
  root.className = 'cai';
  root.innerHTML =
    '<div class="cai-box" role="dialog" aria-label="Coodley AI" hidden>' +
      '<div class="cai-head"><span class="cai-logo">' + ic('sparkles') + '</span><b class="cai-title">Coodley AI<small>Aapka study helper</small></b>' +
        '<button type="button" data-a="new">New chat</button><button type="button" data-a="close" aria-label="Close chat">' + ic('x') + '</button></div>' +
      '<div class="cai-body" aria-live="polite"></div>' +
      '<form class="cai-form"><input maxlength="1000" placeholder="Apna doubt likho…" aria-label="Your question"><button type="submit">Send</button></form>' +
      '<p class="cai-fine">AI can be wrong. Do not share personal details.</p>' +
    '</div>' +
    '<div class="cai-dock"><button type="button" class="cai-top" aria-label="Back to top" title="Back to top" hidden>' + ic('chevronsUp') + '</button>' +
      '<button type="button" class="cai-fab" aria-label="Coodley AI" aria-expanded="false">' + ic('sparkles') + '<span class="cai-label">Coodley AI</span></button></div>';
  document.body.appendChild(root);
  var $ = function (s) { return root.querySelector(s); };
  var box = $('.cai-box'), body = $('.cai-body'), input = $('input'), fab = $('.cai-fab'), top = $('.cai-top');
  var chat = [], busy = false, topics, session = 0;

  function node(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function bubble(mine, text, links) {
    var m = node('div', 'cai-msg' + (mine ? ' cai-me' : ''), text);
    (links || []).forEach(function (l) { var a = node('a'); a.href = l.url; a.innerHTML = ic('book') + ' '; a.append(l.title); m.appendChild(a); });
    body.appendChild(m);
    m.scrollIntoView({ block: 'nearest' });
    return m;
  }
  function welcome() {
    chat = []; session++; busy = false; body.textContent = '';
    body.appendChild(node('p', 'cai-hello', 'Namaste! Kya help chahiye? Card tap karo ya neeche likho.'));
    var cards = node('div', 'cai-cards');
    IDEAS.forEach(function (i) {
      var b = node('button', 'cai-card'); b.type = 'button';
      b.innerHTML = ic(i[0]);
      b.append(node('b', '', i[1]), node('small', '', i[2]));
      b.onclick = function () { send(i[3]); };
      cards.appendChild(b);
    });
    body.appendChild(cards);
  }
  function lessons(q) {
    var words = q.toLowerCase().split(/[^a-z0-9+#]+/).filter(function (w) { return w.length > 1 && !STOP.test(w); });
    topics = topics || fetch('/search-topics.json').then(function (r) { return r.json(); });
    return topics.then(function (list) {
      return list.map(function (x) {
        var t = ' ' + x[1].toLowerCase().replace(/[^a-z0-9+#]+/g, ' ') + ' ';
        return { title: x[1], url: x[2], score: words.filter(function (w) { return t.indexOf(' ' + w) > -1; }).length };
      }).filter(function (x) { return x.score; }).sort(function (a, b) { return b.score - a.score || a.title.length - b.title.length; }).slice(0, 3);
    }).catch(function () { topics = null; return []; });
  }
  function send(q) {
    q = q.trim();
    if (!q || busy) return;
    var mine = session;
    busy = true; input.value = '';
    var cards = $('.cai-cards'); if (cards) cards.remove();
    bubble(true, q);
    chat.push({ role: 'user', content: q.slice(0, 2000) });
    var wait = bubble(false, 'Thinking…'); wait.classList.add('cai-typing');
    var links = [];
    lessons(q).then(function (l) {
      links = l;
      if (!window.coodleyToken) throw new Error('Please log in again to ask Coodley AI.');
      return window.coodleyToken();
    }).then(function (token) {
      return fetch('/.netlify/functions/ai-chat', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ messages: chat.slice(-5) }) });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var data = j.data || j;
        if (!r.ok || !data.reply) throw new Error(j.error || 'AI could not answer right now.');
        return data.reply;
      });
    }).then(function (reply) {
      if (mine !== session) return;
      chat.push({ role: 'assistant', content: reply.slice(0, 2000) });
      wait.remove(); bubble(false, reply, links);
    }).catch(function (err) {
      if (mine !== session) return;
      chat.pop();
      wait.remove(); bubble(false, err.message, links);
    }).then(function () { if (mine === session) busy = false; });
  }
  function toggle(open) {
    box.hidden = !open;
    root.classList.toggle('cai-open', open);
    fab.setAttribute('aria-expanded', String(open));
    onScroll();
    if (open) input.focus();
  }
  function onScroll() { top.hidden = window.scrollY <= 500 || !box.hidden; }

  welcome();
  fab.onclick = function () { toggle(box.hidden); };
  top.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  $('[data-a=new]').onclick = welcome;
  $('[data-a=close]').onclick = function () { toggle(false); };
  $('form').onsubmit = function (e) { e.preventDefault(); send(input.value); };
  root.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') toggle(false); });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
