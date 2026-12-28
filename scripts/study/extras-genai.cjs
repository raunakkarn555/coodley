// "Aur gehrai me" + pichla/agla links for the Gen AI beginner chapter.
const T = require('./ch161-a.cjs');
module.exports = Object.fromEntries(T.map((t, i) => [t.slug, {
  deep: t.deep,
  before: i ? [[T[i - 1].slug, 'Isse pehle ye samajh lo.']] : [],
  after: T[i + 1] ? [[T[i + 1].slug, 'Agla kadam.']] : [['~Prompting aur RAG (Stage 9.2)', 'Yahi ideas gehrai se.']],
}]));
