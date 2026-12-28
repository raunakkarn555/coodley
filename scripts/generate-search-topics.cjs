// Builds public/search-topics.json from src/config/syllabus.json (run after generate-syllabus).
// Entry = [kind, title, href, context]   kind: u unit, s stage, c chapter, t topic.
const fs = require('fs');
const path = require('path');
const d = require('../src/config/syllabus.json');
const out = [];
for (const u of d.units) {
  const uh = `/learn/roadmap/${u.slug}/`;
  out.push(['u', u.full || u.name, uh, `${u.count} topics`]);
  for (const s of u.stages) {
    const sh = `${uh}${s.slug}/`;
    out.push(['s', `${s.num} ${s.name}`, sh, u.name]);
    for (const c of s.chapters) {
      out.push(['c', c.name, sh, `${u.name} · Stage ${s.num}`]);
      for (const t of c.topics) out.push(['t', t[0], t[2] || sh, `${u.name} · ${c.name}`]);
    }
  }
}
fs.writeFileSync(path.join(__dirname, '../public/search-topics.json'), JSON.stringify(out));
console.log('search-topics.json:', out.length, 'entries,', out.filter((e) => e[0] === 't').length, 'topics');
