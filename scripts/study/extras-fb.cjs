// Unit 10 — English for Work: automatic prev/next cross-links between reading pages.
const F = ['ch134-a','ch135-a','ch136-a','ch137-a','ch138-a','ch139-a','ch140-a','ch141-a','ch142-a','ch143-a'];
const T = F.flatMap((f) => require('./' + f + '.cjs')).map((t) => t.slug);
const P = require('./ch133-c.cjs').slice(-1)[0].slug;
const out = {};
T.forEach((s, i) => {
  out[s] = {
    deep: [],
    before: i === 0 ? [[P, 'Pichhla unit ka aakhri page: AI for Developers me interview ki taiyaari.']] : [[T[i - 1], 'Pichhla page.']],
    after: i === T.length - 1 ? [] : [[T[i + 1], 'Agla page.']],
  };
});
module.exports = out;
