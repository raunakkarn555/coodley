// "Aur gehrai me" + pichla/agla links for the Python lessons.
const m = require('./ch162-a.cjs');
const T = [...m.basics, ...m.advanced, ...require('./ch163-a.cjs')];
module.exports = Object.fromEntries(T.map((t, i) => [t.slug, {
  deep: t.deep,
  before: i ? [[T[i - 1].slug, 'Isse pehle ye pakka karo.']] : [],
  after: T[i + 1] ? [[T[i + 1].slug, 'Agla kadam.']] : [['~Apne projects', 'DSA, data ya AI me se raasta chuno.']],
}]));
