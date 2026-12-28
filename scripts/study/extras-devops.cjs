// "Aur gehrai me" + pichla/agla links for the DevOps & Cloud lessons.
const m = require('./ch164-a.cjs');
const T = [...m.basics, ...m.advanced];
module.exports = Object.fromEntries(T.map((t, i) => [t.slug, {
  deep: t.deep,
  before: i ? [[T[i - 1].slug, 'Isse pehle ye samajh lo.']] : [],
  after: T[i + 1] ? [[T[i + 1].slug, 'Agla kadam.']] : [['~Apna cloud project', 'Ek app deploy karke portfolio me daalo.']],
}]));
