// Unit 10 — English for Work: shared helper. Topic objects carry cat/sub so the tracker CURRICULUM can be generated from them.
const S = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const NOTE = `Ye course maine likha hai. Kisi English teacher ya native speaker ne ise review nahi kiya, aur maine kisi insaan par ise test nahi kiya. Examples aur phrases meri jaankari se hain. Sounds aur stress ke liye Cambridge ya Oxford dictionary ka audio sun kar zaroor milao. App, website aur book ke naam badal ya band ho sakte hain, verify karo. 12 hafte ka plan ek suggestion hai, guarantee nahi: fluency roz ki practice se aati hai.`;
const mk = (cat, i, icon, title, sub, hook, points, src, mistakes, quiz, recap, can) => ({
  i, icon, title, cat, sub, hook, points,
  code: { demo: false, src, note: NOTE, h: 'Bolkar dekho', lbl: 'Example aur practice', chip: 'Bolne ki practice', icon: 'mic' },
  mistakes, quiz: quiz.map(([q, a]) => ({ q, a })), recap, can, slug: S(title),
});
module.exports = { mk, S, NOTE };
