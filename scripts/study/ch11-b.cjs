// Stage 1.3 · Chapter c1-3-6 · topics 0-4
module.exports = [
{ i:0, slug:'value-vs-reference', icon:'copy', title:'Value vs Reference — copy asli hai ya sirf pata?',
  hook:`Dost ko apne notes ki **photocopy** do to wo us par kuch bhi likhe, tumhare notes safe. Par Google Doc ka **link** do to uska badlaav tumhe bhi dikhega. JavaScript me primitive photocopy jaise hain, object link jaise.`,
  points:[
    `**Primitives** (number, string, boolean, null, undefined, symbol, bigint) assign karne par **value copy** hoti hai.`,
    `**Objects** (object, array, function) assign karne par **reference** (pata) copy hota hai — dono naam ek hi cheez ko dekhte hain.`,
    `Function me object bhejo to andar property badalne par bahar bhi badlegi. Andar variable ko **naya object** do to bahar asar nahi.`,
    `[[{} === {}]] false hai — do alag pate. [[===]] object ka content nahi, reference compare karta hai.`,
    `[[const]] reference ko lock karta hai, andar ka data nahi.`,
    `Alag copy chahiye: [[{ ...obj }]] / [[[...arr]]] (shallow) ya [[structuredClone(obj)]] (deep).`],
  code:{demo:false, src:`let a = 10;
let b = a;
b = 20;
console.log(a, b);            // 10 20

const u1 = { name: 'Asha' };
const u2 = u1;
u2.name = 'Ravi';
console.log(u1.name);         // Ravi

function badlo(obj) {
  obj.name = 'Sara';          // bahar dikhega
  obj = { name: 'Naya' };     // bahar nahi dikhega
}
badlo(u1);
console.log(u1.name);         // Sara
console.log({} === {});       // false`},
  mistakes:[`[[const copy = original]] ko copy samajhna.`, `Spread ko deep copy maan lena — andar ke objects ab bhi share hote hain.`, `React state ko seedha badalna — reference wahi rehta hai to UI update nahi hota.`],
  quiz:[{q:`[[const a=[1]; const b=a; b.push(2);]] — [[a]] kya hai?`, a:`[[[1, 2]]] — dono ek hi array hain.`}, {q:`Do same dikhne wale objects [[===]] se barabar kyun nahi?`, a:`Kyunki reference alag hain.`}],
  recap:`Primitive = photocopy, object = link.`,
  can:[`Bata sakte ho ki ek jagah badalne se doosri jagah kyun badla`] },

{ i:1, slug:'error-handling-try-catch-finally', icon:'warn', title:'Error handling — try, catch, finally, throw',
  hook:`Circus me rassi par chalne wale ke neeche **jaal** hota hai. Girna ho sakta hai, par show band nahi hota. [[try/catch]] tumhare code ka jaal hai.`,
  points:[
    `[[try]] me risky code, [[catch]] me gadbad sambhalna, [[finally]] **hamesha** chalta hai (loader band karna).`,
    `[[throw new Error('message')]] se khud error uthao. String throw mat karo — stack trace nahi milta.`,
    `Error ke prakar: [[TypeError]], [[ReferenceError]], [[SyntaxError]], [[RangeError]]. [[err.name]] aur [[err.message]] padho.`,
    `[[new Error('Save fail', { cause: err })]] se asli wajah saath rakho.`,
    `[[try/catch]] sirf us code ko pakadta hai jo usi waqt chalta hai. [[setTimeout]] ke andar ya bina [[await]] wale promise ka error nahi pakdega.`,
    `Jo error sambhal nahi sakte use dobara [[throw]] karo. User ko saaf message, developer ko poori detail.`],
  code:{demo:false, src:`function parseAge(text) {
  const n = Number(text);
  if (Number.isNaN(n)) throw new TypeError('Age number honi chahiye');
  return n;
}

try {
  parseAge('abc');
} catch (err) {
  console.log(err.name);      // TypeError
  console.log(err.message);   // Age number honi chahiye
} finally {
  console.log('done');        // done
}

try {
  try { JSON.parse('{bad'); }
  catch (e) { throw new Error('Config kharab hai', { cause: e }); }
} catch (e) {
  console.log(e.message, '|', e.cause.name);  // Config kharab hai | SyntaxError
}`},
  mistakes:[`Khaali [[catch {}]] — error gayab, bug dhoondhna namumkin.`, `Har line ko alag [[try]] me lapetna.`, `[[async]] function me [[await]] bhool kar sochna ki [[catch]] pakad lega.`],
  quiz:[{q:`[[finally]] kab chalta hai?`, a:`Error aaye ya na aaye, hamesha.`}, {q:`[[try]] ke andar [[setTimeout]] ka error pakdega?`, a:`Nahi. Callback baad me chalta hai, [[try]] tab tak khatam ho chuka hota hai.`}],
  recap:`try = koshish, catch = sambhalo, finally = safai.`,
  can:[`Error pakad kar sahi message de sakte ho`] },

{ i:2, slug:'timers-settimeout-setinterval', icon:'clock', title:'Timers — setTimeout aur setInterval',
  hook:`[[setTimeout]] = **ek baar** bajne wala alarm. [[setInterval]] = **har ghante** bajne wali ghanti. Dono ko band karne ke liye unka token sambhal kar rakhna padta hai.`,
  points:[
    `[[setTimeout(fn, ms)]] ek baar; [[setInterval(fn, ms)]] baar-baar.`,
    `Dono ek **id** dete hain: [[clearTimeout(id)]] / [[clearInterval(id)]] se roko.`,
    `[[ms]] kam se kam intezaar hai, pakka waqt nahi — call stack khaali hone par hi chalega. [[0]] ms bhi baad me chalta hai.`,
    `[[fn]] do, [[fn()]] nahi. Arguments teesre parameter se bhej sakte ho.`,
    `Background tab me browser timers dheere kar deta hai. Ghadi/countdown ka hisaab [[Date.now()]] se karo, ticks ginkar nahi.`,
    `Kaam lamba ho sakta hai to [[setInterval]] ki jagah [[setTimeout]] khud ko dobara lagaye — calls ek doosre par nahi chadhti.`],
  code:{demo:false, src:`console.log('A');
setTimeout(() => console.log('C'), 0);
console.log('B');                        // A, B, phir C

let count = 3;
const id = setInterval(() => {
  console.log(count);                    // 3, 2, 1
  if (--count === 0) clearInterval(id);
}, 100);

const t = setTimeout(() => console.log('kabhi nahi'), 500);
clearTimeout(t);`},
  mistakes:[`[[setTimeout(save(), 1000)]] likhna — [[save]] turant chal jaata hai.`, `Component hatne par interval clear na karna.`, `Loop me [[var]] ke saath timer lagana — sab me aakhri value aati hai.`],
  quiz:[{q:`[[setTimeout(fn, 0)]] turant chalta hai?`, a:`Nahi, abhi ka saara synchronous code (aur microtasks) pehle chalte hain.`}, {q:`Interval kaise rokte hain?`, a:`[[clearInterval(id)]].`}],
  recap:`Timer lagao to clear karne ka plan bhi rakho.`,
  can:[`Countdown bana aur rok sakte ho`] },

{ i:3, slug:'debounce-and-throttle', icon:'filter', title:'Debounce aur Throttle',
  hook:`**Debounce** lift ka darwaza hai: log aate rahein to band hone ka intezaar dobara shuru. **Throttle** metro hai: kitni bhi bheed ho, har 5 minute me ek hi train.`,
  points:[
    `**Debounce:** events rukne ke [[ms]] baad **ek baar** chalao — search box, auto-save.`,
    `**Throttle:** har [[ms]] me **zyada se zyada ek baar** — scroll, mouse move, resize.`,
    `Dono closure aur timer se bante hain.`,
    `Function ek hi baar banao aur wahi reuse karo. Har event par naya debounce banaya to kuch nahi rukega.`,
    `Scroll par sirf visibility dekhni ho to [[IntersectionObserver]] behtar hai.`,
    `Real project me lodash ka [[debounce]] / [[throttle]] bhi chalta hai (cancel aur flush ke saath).`],
  code:{demo:false, src:`function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    }
  };
}

const search = debounce((q) => console.log('search:', q), 300);
search('c'); search('co'); search('coo');   // sirf: search: coo

const log = throttle((n) => console.log('scroll:', n), 1000);
log(1); log(2); log(3);                     // sirf: scroll: 1`},
  mistakes:[`[[input.oninput = () => debounce(save, 300)()]] — har baar naya timer.`, `Dono ko ek samajhna.`, `Page chhodte waqt pending debounce ka data kho dena.`],
  quiz:[{q:`Search box ke liye kaunsa?`, a:`Debounce — typing rukne par request.`}, {q:`Scroll progress bar ke liye?`, a:`Throttle (ya requestAnimationFrame).`}],
  recap:`Debounce = ruk jao phir karo. Throttle = tay raftaar se karo.`,
  can:[`Interview me dono khud likh sakte ho`] },

{ i:4, slug:'date-time-and-intl', icon:'history', title:'Date, time aur Intl formatting',
  hook:`"Kal 5 baje" kehne se poora pata nahi chalta — **kahan** ka 5 baje? Computer time ko ek universal ghadi (UTC) me rakhta hai aur dikhate waqt jagah ke hisaab se badalta hai.`,
  points:[
    `[[new Date()]] abhi ka waqt; [[Date.now()]] 1970 se milliseconds.`,
    `Month **0 se** shuru: [[new Date(2026, 0, 26)]] = 26 January.`,
    `Save/bhejne ke liye ISO UTC string: [[date.toISOString()]].`,
    `Dikhane ke liye [[Intl.DateTimeFormat]]; paise aur number ke liye [[Intl.NumberFormat]].`,
    `[[setDate]] jaise methods usi object ko badal dete hain — copy banakar badlo.`,
    `**Temporal** naya, saaf date API hai, par abhi har browser me nahi (check karo ya polyfill lagao).`],
  code:{demo:false, src:`const d = new Date('2026-01-26T04:30:00Z');

console.log(d.toISOString());   // 2026-01-26T04:30:00.000Z
console.log(new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata'
}).format(d));                  // 26 January 2026 at 10:00 am

console.log(new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR'
}).format(1234567));            // ₹12,34,567.00

const kal = new Date(d);
kal.setUTCDate(kal.getUTCDate() + 1);
console.log(kal.getUTCDate(), d.getUTCDate());   // 27 26`, note:`(Format ke chhote-mote shabd browser ke version se thode alag dikh sakte hain.)`},
  mistakes:[`Month ko 1 se ginna.`, `Date string apne format me ([[26/01/2026]]) parse karwana.`, `Server par local time save karna.`],
  quiz:[{q:`[[new Date(2026, 1, 1)]] kaunsa mahina?`, a:`February.`}, {q:`API me date kis format me bhejein?`, a:`ISO 8601 UTC.`}],
  recap:`Rakho UTC me, dikhao Intl se.`,
  can:[`Indian format me date aur rupaye dikha sakte ho`] },
];
