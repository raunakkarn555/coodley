// Stage 1.3 · Chapter c1-3-1 (JS Core) · topics 18-23
module.exports = [
{ i:18, slug:'hoisting', icon:'trend', title:'Hoisting — var hoisted + undefined, function declarations fully hoisted, let/const TDZ',
  hook:`Class ke attendance register me **naam pehle se likhe hote hain** — bachcha aaya ya nahi, naam register me mojood hai. JS bhi code chalane se pehle ek round lagati hai aur saari declarations ke **naam register me likh leti hai**. Ise **hoisting** kehte hain. Par har type ke naam ke saath haal alag hai: kisi me value taiyaar, kisi me khaali, kisi par "abhi mat chuo" ka board.`,
  points:[
    `**Hoisting ka asli matlab:** code chalne se pehle JS ek **creation phase** me saari declarations ([[var]], function, [[let]], [[const]], [[class]]) ke naam apne scope me register kar leti hai. Code "upar nahi jata" — bas naam pehle se pata hota hai.`,
    `**[[var]]:** naam register + value [[undefined]]. Isliye declare karne se pehle padhoge to error nahi, [[undefined]] milega.`,
    `**Function declaration:** naam + **poori body** taiyaar. Isliye declare karne se pehle bhi call kar sakte ho.`,
    `**[[let]] / [[const]] / [[class]]:** naam register hota hai par **initialize nahi**. Scope ke shuru se declaration ki line tak ka hissa **Temporal Dead Zone (TDZ)** hai. Isme padhoge to [[ReferenceError: Cannot access 'x' before initialization]].`,
    `**Function expression / arrow:** variable ke niyam se chalte hain. [[var f = function(){}]] → pehle [[f]] undefined hai, call karne par "f is not a function". [[const f = ...]] → TDZ error.`,
    `**Same naam:** function aur [[var]] ka naam ek ho to creation phase me function jeet-ta hai; par [[var]] ki assignment line chalte hi value badal jati hai.`,
    `**Sahi aadat:** declare karke hi use karo; [[const]]/[[let]] upar likho; function declarations bhi saaf order me rakho.`],
  code:{demo:false, src:`console.log(a);          // undefined  (var hoist hua, value nahi)
var a = 10;

console.log(hello());    // "Namaste"  (function poora hoist hua)
function hello() { return "Namaste"; }

// console.log(b);       // ReferenceError: Cannot access 'b' before initialization
let b = 5;

// typeof c;             // TDZ me typeof bhi ReferenceError deta hai
const c = 1;

// later();              // TypeError: later is not a function
var later = function () {};
console.log(typeof later);  // "function"`, note:`Commented lines ko ek-ek karke uncomment karke chalao aur error ka naam padho — yahi sabse achhi practice hai.`},
  mistakes:[
    `Sochna ki [[let]]/[[const]] hoist hi nahi hote — hote hain, par TDZ me; isliye error "not defined" nahi, "before initialization" aata hai.`,
    `Function expression ko declaration ki tarah upar se call kar dena ([[later()]] pehle likhna).`],
  quiz:[
    {q:`[[console.log(x); var x = 5;]] kya chhapega? Aur [[let x = 5]] ke saath?`, a:`[[undefined]]; aur [[let]] ke saath ReferenceError (TDZ).`},
    {q:`TDZ kya hai?`, a:`Scope ke shuru se declaration ki line tak ka hissa, jahan [[let]]/[[const]]/[[class]] ko chhune par ReferenceError aata hai.`}],
  recap:`[[var]] → undefined milta hai. Function declaration → poora taiyaar. [[let]]/[[const]]/[[class]] → TDZ ka error.`,
  can:[`Kisi bhi snippet ka output (undefined ya error) bina chalaye bata sakte ho`, `Samjha sakte ho ki [[let]] ke saath TDZ kyun aaya`] },

{ i:19, slug:'closures', icon:'lock', title:'Closures — inner function retains access to outer scope after outer returns',
  hook:`Beta naukri ke liye doosre sheher ja raha hai. Maa uske bag me ek **potli** rakh deti hai: haldi, namak, achaar — ghar ka swad. Ghar peeche reh gaya, par jab bhi beta khaana banata hai, wo potli kaam aati hai. **Closure** wahi potli hai: function jahan **likha gaya**, wahan ke variables ki potli apne saath le jata hai — chahe bahar wala function kab ka khatam ho chuka ho.`,
  points:[
    `**Ek line ki definition:** closure = **function + uske bahar wale (lexical) scope ki yaad**. Function ko wo variables milte rehte hain jo uske banne ke samay dikhte the.`,
    `**Kab banta hai:** jab ek function ke andar doosra function banta hai aur wo bahar ka variable use karta hai. JS soch leti hai "ise wo variable abhi chahiye", aur use **zinda rakhti hai** — outer function ke khatam hone ke baad bhi.`,
    `**Har call = nayi potli:** [[makeCounter()]] jitni baar bulao, har baar naya [[count]] banta hai. Do counters ek-doosre ko nahi chhuate.`,
    `**Reference, copy nahi:** closure variable se **jud kar** rehta hai, uski us waqt ki value copy nahi karta. Baad me variable badla to closure naya value dekhta hai.`,
    `**Private data:** bahar se [[count]] seedha nahi chhua ja sakta — sirf wo function jo return hua. JS me data hiding ka ye sabse purana tareeka hai.`,
    `**Classic loop bug:** [[for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))]] teeno baar [[3]] chhapta hai, kyunki teeno closure **ek hi** [[i]] dekhte hain. [[let]] se har round ka apna [[i]] milta hai → 0, 1, 2.`,
    `**Dhyan:** closure ka matlab memory ka kharcha bhi hai — bade data ko zaroorat se zyada der pakde rakhoge to wo memory se nahi hatega.`],
  code:{demo:false, src:`function makeCounter() {
  let count = 0;                 // outer variable (potli)
  return function () {           // inner function
    count++;
    return count;
  };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c1());   // 1 2 3   (count yaad hai)
console.log(c2());               // 1       (c2 ki apni potli)

// Loop ka classic sawal
for (var i = 0; i < 3; i++) setTimeout(() => console.log("var:", i), 0); // var: 3 (teen baar)
for (let j = 0; j < 3; j++) setTimeout(() => console.log("let:", j), 0); // let: 0, let: 1, let: 2`, note:`[[setTimeout]] ka function "baad me" chalta hai, tab tak [[var i]] 3 ho chuka hota hai — isliye teeno ko 3 dikhta hai.`},
  mistakes:[
    `Closure ko sirf "function ke andar function" ka fancy naam samajhna — asli baat hai ki wo bahar ke variables ko **yaad rakhta** hai.`,
    `Loop me [[var]] + callback/timer — sab callbacks ek hi variable dekhte hain. [[let]] lo.`],
  quiz:[
    {q:`[[c1]] aur [[c2]] ka [[count]] alag kyun hai?`, a:`Har [[makeCounter()]] call par naya scope aur naya [[count]] banta hai, aur har inner function apne hi scope se juda rehta hai.`},
    {q:`Closure ka ek fayda aur ek khatra batao.`, a:`Fayda: private state. Khatra: variables der tak memory me rehte hain (memory leak ho sakta hai).`}],
  recap:`Closure = function + apne bahar ke scope ki potli. Outer function khatam ho jaye, variable zinda rehta hai.`,
  can:[`Counter jaisa private-state wala function bana sakte ho`, `Loop me [[var]] vs [[let]] ka classic sawal solve kar sakte ho`] },

{ i:20, slug:'closures-in-practice', icon:'package', title:'Closures in practice — counters, memoization, module pattern, partial application',
  hook:`Kirana dukaan ka **ledger** socho: har dukaan ka apna ledger hai jise sirf wahi dukaandar badal sakta hai. Doosri dukaan ke ledger se kuch lena-dena nahi. Closure se hum JS me aise hi **private ledger** wale functions banate hain: counter, cache, settings, aur bahut kuch.`,
  points:[
    `**Counter with methods:** ek function jo [[{ increment, decrement, value }]] jaisa object return kare — [[count]] bahar se nahi dikhta. State aur behaviour ek jagah.`,
    `**Function factory:** [[makeMultiplier(factor)]] — har call par alag "kis se multiply karna hai" yaad rakhne wala function: [[double]], [[triple]].`,
    `**Memoization:** function ke pehle ke jawab ek [[cache]] (closure me chhupa object/Map) me rakho. Wahi input dobara aaye to dobara hisaab nahi, seedha jawab. Bhaari, pure functions ke liye.`,
    `**Module pattern:** ek function (ya IIFE) jo private variables rakhe aur sirf **public API** object return kare. ES modules se pehle yahi tareeka tha; aaj bhi factory functions me chalta hai.`,
    `**Partial application:** function ke kuch arguments **pehle se bharke** nayi function banana: [[const add5 = partial(add, 5)]]. Currying ([[f(a)(b)(c)]]) isi ka bhai hai.`,
    `**Once aur debounce:** [[once(fn)]] — function sirf ek baar chale. Debounce — baar-baar aane wale events (search box) me aakhri ke baad hi chalao. Dono me flag/timer closure me yaad rehta hai.`,
    `**Event handlers:** [[addEventListener]] ke andar wo variables jo handler ko chahiye — closure se mil jate hain (DOM chapter me dekhoge).`],
  code:{demo:false, src:`function makeMultiplier(factor) {
  return (n) => n * factor;
}
const double = makeMultiplier(2);
console.log(double(7));                  // 14

function memoize(fn) {
  const cache = {};                      // closure me chhupa
  return function (n) {
    if (n in cache) { console.log("cache se"); return cache[n]; }
    return (cache[n] = fn(n));
  };
}
const fast = memoize((n) => n * n);
console.log(fast(9));                    // 81
console.log(fast(9));                    // "cache se" phir 81

function createWallet(balance) {         // module / private state
  return {
    add(x) { balance += x; return balance; },
    get() { return balance; }
  };
}
const w = createWallet(100);
console.log(w.add(50), w.get());         // 150 150
console.log(w.balance);                  // undefined (private)`, note:`[[balance]] sirf [[createWallet]] ke scope me hai — object me property nahi, isliye bahar se nahi dikhta.`},
  mistakes:[
    `Memoize me kai arguments hon aur key sirf pehle argument se banana — key me sab arguments lo ([[JSON.stringify(args)]]). Aur random/time par nirbhar function ko memoize mat karo.`,
    `Cache ko kabhi saaf na karna — wo badhte-badhte memory kha jata hai; limit lagao ya Map/WeakMap socho.`],
  quiz:[
    {q:`Memoization kab kaam ki nahi?`, a:`Jab function har baar alag jawab de (random, [[Date.now()]], network), ya same input dobara aata hi nahi.`},
    {q:`Wallet example me [[balance]] bahar se kyun nahi dikhta?`, a:`Wo [[createWallet]] ke scope me hai, object ki property nahi. Sirf [[add]]/[[get]] closure se us tak pahunchte hain.`}],
  recap:`Closure se private state, function factories, cache aur partial application bante hain — sab me "bahar ka variable andar wale function ko yaad".`,
  can:[`Counter, memoize aur private wallet jaise patterns likh sakte ho`, `Samjha sakte ho ki closure data ko private kaise rakhta hai`] },

{ i:21, slug:'iife', icon:'shield', title:'IIFE — Immediately Invoked Function Expression — encapsulation pattern',
  hook:`Machine jo bijli aate hi **apne aap chalu** ho jaye aur apna kaam kar le — button dabane ki zaroorat nahi. **IIFE** (Immediately Invoked Function Expression) wahi hai: function **banta bhi hai aur usi pal chal bhi jata hai**, aur uske andar ke variables bahar kisi ko nahi dikhte.`,
  points:[
    `**Syntax:** [[(function () { ... })();]] — function ko bracket me lapeto (expression banao) aur turant [[()]] se chala do. Arrow roop: [[(() => { ... })();]].`,
    `**Bracket kyun zaroori:** [[function(){}()]] ko JS declaration samajhti hai aur error deti hai. Bracket use "expression" bana deta hai, to turant call ho sakta hai. ([[!function(){}()]] bhi chalta hai — purani trick.)`,
    `**Naya scope:** andar ke [[var]]/[[let]]/[[const]] bahar nahi dikhte — global namespace saaf rehta hai. ES modules se pehle har library ka yahi standard tha.`,
    `**Arguments dena:** [[(function (name) { ... })("Asha");]] — bahar ki cheez andar ek chhote naam se bhej sakte ho.`,
    `**Return value:** IIFE ka result variable me rakh sakte ho: [[const counter = (function () { let c = 0; return () => ++c; })();]] — module pattern.`,
    `**Async IIFE:** [[(async () => { const r = await ...; })();]] — jahan top-level [[await]] nahi chalta, wahan async kaam turant chalane ke liye.`,
    `**Aaj kab:** modules ([[type="module"]]) aur block scope ([[{ let x }]]) ne zyada kaam sambhaal liya; par async IIFE, purana code padhna aur interview me IIFE ab bhi aata hai.`,
    `**Semicolon dhyan:** pichli line ke aakhir me [[;]] na ho to IIFE usi ke function-call ki tarah jud sakta hai (isliye kuch log [[;(function(){})()]] likhte hain).`],
  code:{demo:false, src:`(function () {
  const secret = "sirf yahin dikhega";
  console.log("IIFE chal gaya:", secret);   // IIFE chal gaya: sirf yahin dikhega
})();
// console.log(secret);                     // ReferenceError

(() => console.log("arrow IIFE"))();        // arrow IIFE

const counter = (function () {
  let c = 0;                                // private
  return () => ++c;
})();
console.log(counter(), counter());          // 1 2

(function (name) { console.log("Namaste", name); })("Asha"); // Namaste Asha

(async () => {
  const v = await Promise.resolve(42);
  console.log("async IIFE:", v);            // async IIFE: 42
})();`, note:`[[secret]] aur [[c]] bahar se nahi chhue ja sakte — IIFE ne unhe ek band scope me rakh diya.`},
  mistakes:[
    `Bracket ya aakhri [[()]] bhool jana — function banta to hai par chalta nahi, ya SyntaxError.`,
    `Pichli line ke baad [[;]] na lagana — IIFE pichli expression ka hi function-call ban sakta hai.`],
  quiz:[
    {q:`IIFE kyun use karte hain?`, a:`Naya private scope banane aur global ko saaf rakhne ke liye, aur ek baar ka setup turant chalane ke liye.`},
    {q:`[[function () { console.log(1); }()]] error kyun deta hai?`, a:`JS ise declaration samajhti hai (jisme naam chahiye). Bracket me lapetne se ye expression ban jata hai.`}],
  recap:`IIFE = function banao aur usi pal chalao: [[(function(){ ... })()]]. Private scope deta hai; aaj async IIFE aur purane code me dikhta hai.`,
  can:[`IIFE likh aur padh sakte ho`, `Samjha sakte ho ki modules aane se pehle global pollution kaise rokte the`] },

{ i:22, slug:'practice-five-closure-examples', icon:'wrench', title:'Practice: Write 5 closure examples — counter, memoize, once(), partial, private state',
  hook:`Tairna kitab padhkar nahi, paani me utarkar seekhte hain. Closure bhi aisa hi hai — jab tak tum khud 5 chhote examples nahi likhoge, wo "samajh aaya" aur "haath me aaya" ke beech atka rahega. Ek-ek karke paanchon likhne hain; har ek me ek naya nuktaa milega.`,
  points:[
    `**1. Counter:** [[makeCounter(start = 0)]] — [[inc()]], [[dec()]], [[reset()]], [[value()]] wala object. Test: do alag counters ek-doosre ko prabhavit na karein.`,
    `**2. Memoize:** [[memoize(fn)]] — same arguments par cache se jawab. Test: ek "bhaari" function (jisme [[console.log]] ho) do baar bulao; doosri baar log nahi aana chahiye. Bonus: kai arguments ke liye [[JSON.stringify(args)]] key.`,
    `**3. once(fn):** function sirf pehli baar chale; baad me wahi pehla result lautaye. Test: [[const init = once(() => "setup"); init(); init();]] — setup ek hi baar chalna chahiye.`,
    `**4. partial(fn, ...preset):** kuch arguments pehle se bhar do. [[const add5 = partial(add, 5); add5(10)]] → 15.`,
    `**5. Private state:** [[createBankAccount(balance)]] — [[deposit]], [[withdraw]] (balance se zyada nikalne par [[false]]), [[getBalance]]. Test: [[account.balance]] [[undefined]] hona chahiye.`,
    `**Kaise karein:** pehle bina dekhe likho; atko to 10 minute socho; phir hi neeche ke solution se milao. Har example ke baad apne shabdon me bolo: "kaun sa variable kis function ne yaad rakha?"`,
    `**Final check:** (1) Koi variable global to nahi? (2) Do instances ek-doosre se alag hain? (3) Edge cases (0, negative, undefined) test kiye? (4) Naam saaf aur functions chhote hain?`],
  code:{demo:false, src:`// 1. counter
function makeCounter(n = 0) {
  return { inc: () => ++n, dec: () => --n, reset: () => (n = 0), value: () => n };
}
// 2. memoize
function memoize(fn) {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (!(key in cache)) cache[key] = fn(...args);
    return cache[key];
  };
}
// 3. once
function once(fn) {
  let done = false;
  let result;
  return function (...args) {
    if (!done) { result = fn(...args); done = true; }
    return result;
  };
}
// 4. partial
const partial = (fn, ...preset) => (...later) => fn(...preset, ...later);
// 5. private state
function createBankAccount(balance = 0) {
  return {
    deposit(x) { balance += x; return balance; },
    withdraw(x) { if (x > balance) return false; balance -= x; return balance; },
    getBalance: () => balance,
  };
}

const c = makeCounter(5); c.inc();
console.log(c.value());                          // 6
const sq = memoize((x) => x * x);
console.log(sq(4), sq(4));                       // 16 16
const init = once(() => "setup");
console.log(init(), init());                     // setup setup
console.log(partial((a, b) => a + b, 5)(10));    // 15
const acc = createBankAccount(100);
console.log(acc.withdraw(500), acc.deposit(50), acc.balance); // false 150 undefined`, note:`Pehle apna version likho, phir milao. Har function me ek closure variable hai — usko pehchano.`},
  mistakes:[
    `Solution dekh kar copy kar lena — usse "padha" hota hai, "likha" nahi. Pehle khud koshish, phir milao.`,
    `Cache/state ko function ke bahar (global) rakh dena — sab instances ek hi state share karenge aur closure ka fayda khatam.`],
  quiz:[
    {q:`[[once()]] me [[done]] aur [[result]] kahan rehte hain?`, a:`[[once]] ke scope me. Return hua function closure ke zariye unhe har call par yaad rakhta hai.`},
    {q:`[[partial(add, 5)(10)]] ka matlab kya hai?`, a:`Pehle 5 yaad rakh liya; 10 milte hi [[add(5, 10)]] chala → 15.`}],
  recap:`Counter, memoize, once, partial, private state — paanchon me ek hi soch: bahar ka variable andar wale function ke paas yaad rehta hai.`,
  can:[`Paanchon patterns bina dekhe likh sakte ho`, `Har pattern me bata sakte ho ki closure variable kaun sa hai`] },

{ i:23, slug:'interview-what-is-a-closure', icon:'mic', title:'Interview: What is a closure? How does it work? Write an example.',
  hook:`Interviewer "closure kya hai?" isliye puchta hai ki dekhe tumne **function, scope aur memory** ek saath samjhe hain ya sirf ratta maara hai. Jawab ko **chhoti kahani** ki tarah do: definition, ek udaharan, kab kaam aata hai, aur ek galti jisse bachna hai.`,
  points:[
    `**Step 1 — Ek line ki definition:** "Closure wo function hai jo apne **bahar ke (lexical) scope ke variables ko yaad rakhta hai**, chahe bahar wala function kab ka khatam ho chuka ho."`,
    `**Step 2 — Chhota udaharan:** [[makeCounter]] likho — [[count]] bahar wale function me, inner function use badhata hai; do counters alag chalte hain. Code bolte hue likho, chhupao mat.`,
    `**Step 3 — "Kaise kaam karta hai":** "Function banate waqt JS uske bahar ke environment ka pointer saath rakh leti hai. Variable ka lookup scope chain se hota hai, aur kyunki function use pakde hai, garbage collector use nahi hatata."`,
    `**Step 4 — Use cases:** private state / data hiding, function factories, memoization, callbacks aur event handlers, partial application / currying, module pattern.`,
    `**Step 5 — Gotchas:** loop me [[var]] + [[setTimeout]] (3, 3, 3) aur [[let]] ka fix; memory leak jab bade data ya listeners pakde rahein; React me stale closure.`,
    `**Follow-up sawal:** "Scope aur closure me fark?" (scope = dikhne ka niyam; closure = function jo apna scope saath le gaya). "Kya har function closure hai?" (technically haan; asli matlab tab jab bahar ka variable bahar nikal kar use ho). "Closure ka memory par asar?"`,
    `**Aakhri tip:** pehle simple shabdon me, phir code, phir tradeoff. Ratta hua definition nahi — apni potli wali kahani bhi sunao.`],
  code:{demo:false, src:`function makeCounter() {
  let count = 0;
  return function increment() {
    count++;
    return count;
  };
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), b());   // 1 2 1

// Bonus (gotcha): loop + var
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0 1 2`, note:`Zubani jawab: "Closure wo function hai jo apne bahar ke scope ke variables yaad rakhta hai, outer function ke khatam hone ke baad bhi — jaise makeCounter me count private rehta hai."`},
  mistakes:[
    `Sirf definition ratta maar dena aur code na likh paana — interviewer example zaroor maangega.`,
    `Closure ko sirf "function ke andar function" bol dena, ya ye na bata paana ki variable kyun zinda rehta hai (inner function use pakde rakhta hai).`],
  quiz:[
    {q:`Interview me closure ka jawab kin 4 hisson me doge?`, a:`Definition, chhota code example, use cases, aur ek gotcha (loop + var / memory).`},
    {q:`[[for (var i...)]] me [[setTimeout]] 3, 3, 3 kyun chhapta hai aur fix kya hai?`, a:`Sab closure ek hi [[i]] dekhte hain jo loop ke baad 3 hota hai. Fix: [[let]] (har round ka apna [[i]]) ya IIFE.`}],
  recap:`Definition → example → use cases → gotcha. Ye 4 hisse yaad rakho.`,
  can:[`Closure ka 2-minute ka confident jawab de sakte ho`, `Jawab ke saath live code likh kar dikha sakte ho`] },
];
