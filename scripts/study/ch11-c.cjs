// Stage 1.3 · Chapter c1-3-6 · topics 5-8
module.exports = [
{ i:5, slug:'regular-expressions', icon:'search', title:'Regular expressions (Regex)',
  hook:`Library me kehte ho "wo saari kitaabein lao jinka naam **A se** shuru aur **2026 par** khatam ho". Regex text ke liye aisa hi **pattern** hai.`,
  points:[
    `Likhne ke tareeke: [[/abc/i]] ya [[new RegExp(str, 'i')]]. Flags: [[g]] saare, [[i]] case ignore, [[m]] multiline.`,
    `[[@@\\d@@]] digit, [[@@\\w@@]] akshar/ank/underscore, [[@@\\s@@]] space, [[.]] koi bhi akshar.`,
    `[[+]] ek ya zyada, [[*]] zero ya zyada, [[?]] optional, [[{10}]] theek 10.`,
    `[[^]] shuruaat, [[$]] ant, [[@@[a-z]@@]] set, [[( )]] group, [[(?<naam> )]] named group.`,
    `[[test]] haan/na; [[match]] / [[matchAll]] nikaalna; [[replace]] badalna.`,
    `Email ke liye bahut kadak regex mat likho — [[type="email"]] aur verification mail behtar.`],
  code:{demo:false, src:`const mobile = /^[6-9]\\d{9}$/;
console.log(mobile.test('9876543210'));   // true
console.log(mobile.test('12345'));        // false

const m = '2026-12-26'.match(/(?<saal>\\d{4})-(?<mahina>\\d{2})/);
console.log(m.groups.saal, m.groups.mahina);   // 2026 12

console.log('a1b22c333'.match(/\\d+/g));   // [ '1', '22', '333' ]
console.log('  bahut   space  '.trim().replace(/\\s+/g, ' '));  // bahut space`},
  mistakes:[`[[^]] aur [[$]] bhoolna — beech me match bhi pass ho jaata hai.`, `[[g]] flag wale regex par baar-baar [[test]] — [[lastIndex]] ke karan ulta jawab.`, `User ka text seedha [[new RegExp]] me daalna (special characters escape karo).`],
  quiz:[{q:`Sirf 6 digit PIN code ka pattern?`, a:`[[@@^\\d{6}$@@]]`}, {q:`Saare matches ke liye kaunsa flag?`, a:`[[g]].`}],
  recap:`Regex = text ka saancha. Chhota aur padhne layak rakho.`,
  can:[`Simple validation aur text nikaalna kar sakte ho`] },

{ i:6, slug:'higher-order-pure-functions-currying', icon:'variable', title:'Higher-order functions, pure functions, currying',
  hook:`Juicer socho: andar **phal** ki jagah **recipe** bhi daal sakte ho, aur wo naya juicer bana kar de sakta hai. JavaScript me function bhi ek value hai.`,
  points:[
    `**Higher-order function** = jo function **leta** ya **lautata** hai: [[map]], [[filter]], [[setTimeout]], [[debounce]].`,
    `**Pure function** = same input par same output, aur bahar kuch nahi badalta. Test karna aasaan.`,
    `**Side effect** = bahar ka kuch badalna: variable, DOM, network. Zaroori hain, bas alag rakho.`,
    `**Currying** = [[f(a, b, c)]] ko [[f(a)(b)(c)]] banana.`,
    `**Partial application** = kuch arguments pehle se bhar dena.`,
    `**Composition** = chhote functions jodkar bada kaam.`],
  code:{demo:false, src:`const add = (a) => (b) => a + b;        // curried
const add10 = add(10);
console.log(add10(5));                   // 15

const gst = (rate) => (price) => price + price * rate / 100;
console.log([100, 200].map(gst(18)));    // [ 118, 236 ]

const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const slug = pipe(
  (s) => s.trim(),
  (s) => s.toLowerCase(),
  (s) => s.replace(/ /g, '-')
);
console.log(slug('  Hello JS World '));  // hello-js-world`},
  mistakes:[`[[map(parseInt)]] — index radix ban jaata hai.`, `Pure dikhne wale function me array ko [[push]] / [[sort]] se badalna.`, `Har cheez curry karke code paheli bana dena.`],
  quiz:[{q:`[[Math.random]] wala function pure hai?`, a:`Nahi, same input par alag output.`}, {q:`[[map]] higher-order kyun hai?`, a:`Kyunki wo function ko argument me leta hai.`}],
  recap:`Function bhi value hai. Pure rakho jahan ho sake.`,
  can:[`Interview me currying likh sakte ho`] },

{ i:7, slug:'memory-management-garbage-collection', icon:'cpu', title:'Memory, garbage collection aur memory leaks',
  hook:`Hostel ka kamra socho: jis saman ka **koi maalik nahi** wo safai wala le jaata hai. Par agar tumne kisi purani cheez par naam ki parchi laga rakhi hai, wo padi rahegi — chahe kaam na aaye.`,
  points:[
    `Memory apne aap milti aur khaali hoti hai. [[delete]] ya [[free]] jaisa manual kaam nahi.`,
    `**Garbage collector** wo cheezein hatata hai jin tak **pahuncha nahi ja sakta** (reachability).`,
    `**Leak** = kaam khatam, par reference baaki.`,
    `Aam wajah: clear na kiye timers, na hataye event listeners, badhta hua global cache, DOM se hate element ka variable, bade data wale closures.`,
    `Ilaaj: [[clearInterval]], [[removeEventListener]] ya [[AbortController]], cache ki had, [[WeakMap]].`,
    `Pakadne ke liye Chrome DevTools → Memory → heap snapshot compare karo.`],
  code:{demo:false, src:`// Leak: cache hamesha badhta hai
const cache = [];
function handle(data) { cache.push(data); }

// Behtar: had tay karo
const recent = new Map();
function remember(key, value) {
  recent.set(key, value);
  if (recent.size > 100) recent.delete(recent.keys().next().value);
}
for (let i = 0; i < 250; i++) remember(i, i);
console.log(recent.size);                 // 100

// Listener aur timer ek saath hatao
const stop = new AbortController();
const id = setInterval(() => {}, 1000);
const target = new EventTarget();
target.addEventListener('ping', () => console.log('ping'), { signal: stop.signal });
stop.abort();
clearInterval(id);
target.dispatchEvent(new Event('ping'));  // kuch nahi chhapta`},
  mistakes:[`[[obj = null]] ko turant memory free maanna — GC apne waqt par chalta hai.`, `React [[useEffect]] me cleanup na likhna.`, `Bina naape har jagah "optimize" karna.`],
  quiz:[{q:`GC kis cheez ko hatata hai?`, a:`Jo ab kisi reference se pahunch me nahi.`}, {q:`Do common leak sources?`, a:`Clear na kiye timers aur event listeners.`}],
  recap:`Reference bacha = memory bachi. Jo lagaya use hatao.`,
  can:[`Common memory leaks pehchaan sakte ho`] },

{ i:8, slug:'modern-javascript-features', icon:'sparkles', title:'Naye JS features — toSorted, groupBy, Set methods, Temporal',
  hook:`Rasoi me naye **ready tools** aa gaye: jo kaam pehle 10 line me hota tha, ab ek me. Bas dekh lo ki tumhare ghar (browser) me wo tool hai ya nahi.`,
  points:[
    `[[toSorted]], [[toReversed]], [[toSpliced]], [[with]] — **original array badle bina** naya array.`,
    `[[Object.groupBy(list, fn)]] — list ko groups me baanto.`,
    `**Set methods:** [[union]], [[intersection]], [[difference]], [[isSubsetOf]].`,
    `[[Promise.withResolvers()]] — promise, resolve aur reject ek saath.`,
    `**Temporal** — Date ka naya vikalp (immutable, timezone saaf). Abhi har browser/Node me nahi.`,
    `Purane environment ke liye MDN ka compatibility table dekho, polyfill lagao (Babel sirf syntax badalta hai).`],
  code:{demo:false, src:`const marks = [70, 90, 80];
console.log(marks.toSorted((a, b) => a - b));  // [ 70, 80, 90 ]
console.log(marks);                            // [ 70, 90, 80 ]
console.log(marks.with(0, 100));               // [ 100, 90, 80 ]

const g = Object.groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'));
console.log(g.odd, g.even);                    // [ 1, 3 ] [ 2, 4 ]

const a = new Set([1, 2, 3]);
const b = new Set([3, 4]);
console.log([...a.union(b)]);                  // [ 1, 2, 3, 4 ]
console.log([...a.intersection(b)]);           // [ 3 ]

if (typeof Temporal === 'undefined') {
  console.log('Temporal nahi hai, polyfill lagao');
}`, note:`(Set methods ke liye naya browser ya Node 22+ chahiye.)`},
  mistakes:[`[[sort]] aur [[toSorted]] ko ek samajhna.`, `Bina support check kiye production me naya API.`, `Sochna ki Babel apne aap saare naye methods de dega (polyfill alag cheez hai).`],
  quiz:[{q:`Original array bina badle sort?`, a:`[[toSorted]].`}, {q:`Do Sets ke common items?`, a:`[[a.intersection(b)]].`}],
  recap:`Naye methods code chhota aur safe banate hain — support dekh kar.`,
  can:[`Modern JS code padh aur likh sakte ho`] },
];
