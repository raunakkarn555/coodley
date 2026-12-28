// Stage 1.3 · Chapter c1-3-3 (ES6+ Modern JavaScript) · topics 10-13
module.exports = [
{ i:10, slug:'logical-assignment', icon:'fx', title:'Logical assignment — &&=, ||=, ??=',
  hook:`Sarkari form me ek line hoti hai: \"agar **khali** ho to hi bharo, warna jo likha hai wahi rehne do\". Tum har baar poochte ho \"kya ye khali hai?\" aur tabhi pen uthate ho. JavaScript me pehle ye do kaam alag-alag likhne padte the (check, phir assign). **Logical assignment** ek hi chhote operator me dono kar deta hai: **\"agar shart sahi hai to hi naya value rakho\"**. Teen operators hain: [[||=]] (khali/falsy ho to bharo), [[??=]] (null/undefined ho to bharo), aur [[&&=]] (value ho tabhi badlo).`,
  points:[
    `**[[a ||= b]]:** agar [[a]] **falsy** ([[false]], [[0]], [[\"\"]], [[null]], [[undefined]], [[NaN]]) hai to [[a = b]]; warna [[a]] jyon ka tyon. Matlab \"[[a || (a = b)]]\". Default naam dene ke liye: [[user.name ||= \"Guest\"]].`,
    `**[[a ??= b]]:** sirf tab [[a = b]] jab [[a]] **[[null]] ya [[undefined]]** ho. [[0]], [[\"\"]] aur [[false]] ko **asli value** maanke chhod deta hai. Isliye numbers/flags/khali text jahan valid ho, wahan yehi sahi hai: [[config.retries ??= 3]] (agar [[retries]] = 0 ho to 0 hi rahe).`,
    `**[[a &&= b]]:** agar [[a]] **truthy** hai tabhi [[a = b]]. Matlab \"agar kuch hai to use badlo\": [[value &&= value.trim()]] — value [[null]] ho to trim hi nahi chalega (error nahi aayega).`,
    `**Short-circuit ka faayda:** jab shart pass nahi hoti to **assignment hota hi nahi**. Isliye setter ya reactive property par bekaar mein dobara likhna nahi hota. [[a = a || b]] me har baar [[a]] ko dobara likha jata hai (ek hi value se hi sahi), par [[a ||= b]] me nahi.`,
    `**Teeno ka farak ek line me:** [[||=]] → falsy par, [[??=]] → sirf null/undefined par, [[&&=]] → truthy par. Wahi farak jo [[||]], [[??]], [[&&]] me hai (Optional chaining wale topic me [[??]] vs [[||]] dekha tha).`,
    `**Kahan chalte hain:** variable ([[x ??= 5]]), property ([[obj.key ??= 5]]), bracket ([[cache[k] ??= compute(k)]]), array index. **Cache/memoization** ka pattern: [[cache[n] ??= calculate(n)]] — pehle se hai to wahi, warna calculate karke rakh do.`,
    `**[[const]] ke saath savdhani:** [[const]] variable par assignment hone par TypeError aata hai. Magar agar shart ki wajah se assignment **hota hi nahi** to error bhi nahi aata — isliye ye bug kabhi chhup bhi sakta hai. [[const]] par logical assignment mat lagao.`,
    `**Browser/Node support:** ES2021 se (Chrome 85+, Firefox 79+, Safari 14+, Node 15+). Purane environment me bundler/Babel inhe [[a || (a = b)]] me badal deta hai. **Kab nahi:** jab condition ek se zyada ho ya padhna mushkil ho jaye, to seedha [[if]] likho.`],
  code:{demo:false, src:`let a = null;
a ??= 10;
console.log(a);                 // 10  (a null tha)

let b = 0;
b ||= 5;
console.log(b);                 // 5   (0 falsy hai, isliye badla)

let c = 0;
c ??= 5;
console.log(c);                 // 0   (0 null/undefined nahi, isliye nahi badla)

let d = "  hi  ";
d &&= d.trim();
console.log(d);                 // "hi"

let e = null;
e &&= e.trim();                 // e null hai, to trim chala hi nahi (error nahi)
console.log(e);                 // null

// config defaults
const opts = { retries: 0, name: "" };
opts.retries ??= 3;             // 0 rakha (valid)
opts.name ||= "Guest";          // "" falsy, to "Guest"
opts.timeout ??= 5000;          // key thi hi nahi
console.log(opts);              // { retries: 0, name: "Guest", timeout: 5000 }

// cache: pehle se hai to dobara calculate nahi
const cache = {};
function square(n) {
  return (cache[n] ??= (console.log("calculate", n), n * n));
}
console.log(square(4), square(4));  // "calculate 4" ek hi baar, phir 16 16`, note:`**||=** falsy par bharo, **??=** missing par bharo, **&&=** hone par badlo. Shart fail to assignment hota hi nahi.`},
  mistakes:[
    `Count/price/flag par [[||=]] lagana: [[qty ||= 1]] se asli [[0]] bhi 1 ban jata hai. 0, \"\" ya false valid ho to [[??=]] likho.`,
    `[[a ||= b]] ko [[a = a || b]] jaisa har baar-likhne wala samajhna. Ye short-circuit karta hai — shart fail hone par assignment (aur setter) chalta hi nahi. Aur [[const]] variable par inhe lagana mat.`],
  quiz:[
    {q:`[[let x = 0; x ||= 7;]] aur [[let y = 0; y ??= 7;]] ke baad [[x]] aur [[y]] kya honge?`, a:`[[x = 7]] (0 falsy hai) aur [[y = 0]] (0 null/undefined nahi hai).`},
    {q:`[[user.name &&= user.name.trim()]] kab kuch nahi karta?`, a:`Jab [[user.name]] falsy ho ([[null]], [[undefined]], [[\"\"]]) — tab assignment hota hi nahi, aur [[.trim()]] bulaya hi nahi jata.`}],
  recap:`||= falsy par, ??= null/undefined par, &&= truthy par assign karta hai; short-circuit hota hai; 0/""/false valid ho to ??=; defaults aur cache me aam.`,
  can:[`Teeno logical assignment operators me sahi chunav kar sakte ho`, `Config defaults aur cache ko ek line me ??= se likh sakte ho`] },

{ i:11, slug:'numeric-separators', icon:'hash', title:'Numeric separators — 1_000_000 for readability',
  hook:`Tum kaagaz par bade rupaye likhte ho to **comma** lagate ho: \"1,00,000\" (ek lakh) ya \"10,00,00,000\" (das crore). Isse **ek nazar me** pata chal jata hai ki number kitna bada hai. Code me comma ka dusra matlab hota hai, to JavaScript ne comma ki jagah **underscore ([[_]])** diya. [[1_000_000]] likhne se number wahi rehta hai — sirf padhne me aasaan ho jata hai. Ye chhota sa feature hai, par bade numbers me galti (ek zero kam/zyada) pakadne me bahut kaam aata hai.`,
  points:[
    `**Syntax:** digits ke beech me [[_]] likho: [[1_000_000]] → [[1000000]]. JS compile karte waqt underscore **hata deta hai**; number ki value bilkul same rehti hai ([[1_000 === 1000]] → [[true]]).`,
    `**Apni marzi ka grouping:** underscore kahin bhi ho sakta hai (do digits ke beech), isliye **Indian style** bhi chalta hai: [[1_00_000]] (ek lakh), [[10_00_00_000]] (das crore). Western [[100_000]] bhi. Jo tumhari team ko padhne me asaan lage.`,
    `**Kahan-kahan chalta hai:** decimal ke baad ([[0.000_001]]), exponent se pehle ([[1_000e3]]), binary [[0b1010_1010]], octal [[0o755_644]], hex [[0xFF_EC_DE]] (bytes ko alag dikhane ke liye), aur **BigInt** ([[9_007_199_254_740_993n]]).`,
    `**Kahan nahi chalta (SyntaxError):** number ke **shuru ya aakhir** me ([[_100]] ek variable naam hai, [[100_]] galat), **do underscore** ek saath ([[1__0]]), **dot ke bagal me** ([[1_.5]], [[1._5]]), **prefix ke turant baad** ([[0_x1]], [[0x_1]]), aur [[e]] ke bagal me ([[1_e3]]). Leading-zero wale purane octal ([[0_7]]) bhi nahi.`,
    `**Strings par nahi chalta:** [[Number(\"1_000\")]] → [[NaN]], [[parseInt(\"1_000\")]] → [[1]] (underscore par ruk jata hai), [[JSON.parse(\"1_000\")]] → error. Ye sirf **code me likhne** ki suvidha hai, runtime parsing ki nahi. Isliye user-input me underscore wale number sahi nahi padhe jayenge.`,
    `**Output me underscore nahi dikhta:** [[console.log(1_000_000)]] → [[1000000]]. Display me comma chahiye to [[(1000000).toLocaleString(\"en-IN\")]] → [[\"10,00,000\"]] (Indian grouping) ya [[\"en-US\"]] → [[\"1,000,000\"]]. Source-code readability aur screen par formatting do alag cheezein hain.`,
    `**Real use:** timeouts ([[86_400_000]] ms = ek din; [[60 * 60 * 24 * 1000]] se bhi saaf), file ke bytes ([[5_242_880]] = 5 MB), paise/limits ([[1_00_000]]), bitmasks ([[0b1111_0000]]), color ([[0xFF_88_00]]), test data. Ek shisht-niyam: constant ko naam do — [[const ONE_DAY_MS = 86_400_000;]].`,
    `**Support:** ES2021 (Chrome 75+, Firefox 70+, Safari 13+, Node 12.5+). Purane environments me bundler isse hata deta hai. Jahan code **hi** likhna hai wahan fayda hai; jahan data (JSON, user-input) padhna hai wahan underscore ka kaam nahi.`],
  code:{demo:false, src:`console.log(1_000_000);              // 1000000
console.log(1_000 === 1000);         // true  (value same, sirf dikhne me fark)
console.log(1_00_000);               // 100000   (Indian style: ek lakh)
console.log(10_00_00_000);           // 100000000  (das crore)

console.log(0.000_001);              // 0.000001
console.log(0b1010_1010);            // 170
console.log(0xFF_EC_DE);             // 16772318
console.log(9_007_199_254_740_993n); // 9007199254740993n (BigInt)

// constants jo ab saaf padhte hain
const ONE_DAY_MS = 86_400_000;
const FILE_LIMIT = 5_242_880;        // 5 MB
console.log(ONE_DAY_MS === 24 * 60 * 60 * 1000);   // true

// strings par nahi chalta
console.log(Number("1_000"));        // NaN
console.log(parseInt("1_000"));      // 1

// screen par comma chahiye to format karo
console.log((1000000).toLocaleString("en-IN"));    // "10,00,000"
console.log((1000000).toLocaleString("en-US"));    // "1,000,000"

// SyntaxError wale (comment me):
// 100_      _100 (variable naam)      1__0      1_.5      0x_1`, note:`**Underscore sirf code padhne ke liye** — value, output aur string-parsing par koi asar nahi.`},
  mistakes:[
    `User-input ya JSON ke text me underscore wala number ([[\"1_000\"]]) [[Number()]] se padhne ki ummeed karna. Ye [[NaN]] deta hai. Separator sirf source code me likhne ke liye hai.`,
    `Underscore ko galat jagah lagana: shuru/aakhir me ([[_100]], [[100_]]), do baar ([[1__0]]), dot ya prefix ke bagal me ([[1_.5]], [[0x_1]]). Ye SyntaxError dete hain.`],
  quiz:[
    {q:`[[1_00_000 === 100000]] kya deta hai? Kya Indian grouping chalti hai?`, a:`[[true]]. Underscore sirf dikhne ke liye hai, isliye kisi bhi grouping (Indian ya Western) me likh sakte ho.`},
    {q:`[[Number(\"1_000\")]] kya deta hai aur kyun?`, a:`[[NaN]] — kyunki underscore sirf JS source code me allowed hai; runtime par string ko number me badalte waqt ye valid number-text nahi maana jata.`}],
  recap:`1_000_000 = ek padhne-layak likhne ka tareeka; value same; kisi bhi grouping me (1_00_000 bhi); sirf code me, strings me nahi; shuru/aakhir/do baar/dot ke bagal me nahi.`,
  can:[`Bade numbers aur bitmasks ko underscore se saaf likh sakte ho`, `Batate ho ki underscore kahan chalta hai, kahan nahi, aur display ke liye toLocaleString kyun alag hai`] },

{ i:12, slug:'object-hasown', icon:'search', title:'Object.hasOwn() vs hasOwnProperty()',
  hook:`Ghar me ek purani **almari** hai. Usme rakhi kuch cheezein tumhari **apni** kharidi hui hain, aur kuch **virasat** me dadaji ki chhodi hui hain (jo almari ke saath chali aayi). Koi poochhe \"is almari me kya tumhara apna saaman hai?\" to tumhe sirf **apni** cheezein ginni hain, virasat wali nahi. JS objects me bhi aisa hota hai: kuch properties object ki **apni (own)** hoti hain aur kuch **prototype se inherit** hoti hain. [[Object.hasOwn]] ye pooch-ne ka naya, surakshit tareeka hai: \"kya ye property is object ki apni hai?\".`,
  points:[
    `**Own vs inherited:** [[const o = Object.create({ inherited: 1 }); o.own = 2;]]. [[o]] ki **apni** property sirf [[own]] hai; [[inherited]] uske prototype se aa rahi hai. [[o.inherited]] padhne par value mil jati hai (isliye pata nahi chalta ki apni hai ya virasat ki), isiliye alag check chahiye.`,
    `**[[in]] operator:** [[\"inherited\" in o]] → [[true]] (apni **aur** virasat dono). Ye \"own\" ka sawal nahi poochta. Sirf apni property chahiye to [[hasOwn]] ya [[hasOwnProperty]].`,
    `**Purana tareeka:** [[obj.hasOwnProperty(\"key\")]] — [[Object.prototype]] ka method hai. Chalta hai, par **do dikkatein**: (1) [[Object.create(null)]] se bane objects ke paas ye method hota hi nahi → TypeError. (2) Object me **[[\"hasOwnProperty\"]] naam ki apni key** ho (user-data me aa sakti hai) to wo asli method ko dhak leti hai, aur bulane par galat/error.`,
    `**Purana surakshit tareeka:** [[Object.prototype.hasOwnProperty.call(obj, \"key\")]] — lamba aur bhaari, par har case me kaam karta hai. Iske liye hi naya shortcut aaya.`,
    `**Naya tareeka:** [[Object.hasOwn(obj, \"key\")]] (ES2022). Static method hai, isliye **object ke apne methods par depend nahi karta**. [[Object.create(null)]] par bhi chalta hai aur [[hasOwnProperty]] naam ki key hone par bhi. Naye code me yahi likho.`,
    `**Arrays aur symbols par:** [[Object.hasOwn([10, 20], 1)]] → [[true]] (index 1 maujood), [[Object.hasOwn([10, 20], 5)]] → [[false]], [[Object.hasOwn(arr, \"length\")]] → [[true]]. Symbol key bhi check hoti hai: [[Object.hasOwn(obj, sym)]]. Array ke khali slot (hole) par bhi [[false]] aata hai.`,
    `**Value [[undefined]] vs key hi nahi:** [[{ a: undefined }]] me [[Object.hasOwn(o, \"a\")]] → [[true]] (key hai), par [[o.a !== undefined]] → [[false]]. Isliye \"key hai ya nahi\" aur \"value hai ya nahi\" alag sawal hain — sahi wala chuno. Aur [[Object.hasOwn(null, \"a\")]] → [[TypeError]] (null/undefined ko object me badla nahi ja sakta).`,
    `**Support aur options:** Chrome 93+, Firefox 92+, Safari 15.4+, Node 16.9+. Purane environment me ya to bundler/polyfill, ya [[Object.prototype.hasOwnProperty.call]]. [[Object.keys(obj).includes(k)]] bhi chalta hai par poori list banata hai (dheema). Aur [[for...in]] loops me inherited keys filter karne ke liye [[Object.hasOwn]] hi lagao (ya seedha [[Object.keys]]).`],
  code:{demo:false, src:`const proto = { inherited: 1 };
const o = Object.create(proto);
o.own = 2;
o.nothing = undefined;

console.log(o.inherited);                  // 1   (padhne par mil jati hai)
console.log("inherited" in o);             // true   (in = apni + virasat)
console.log(Object.hasOwn(o, "inherited")); // false  (apni nahi)
console.log(Object.hasOwn(o, "own"));       // true
console.log(Object.hasOwn(o, "nothing"), o.nothing !== undefined);
                                            // true false  (key hai, value undefined)

// dikkat 1: bina prototype wala object
const dict = Object.create(null);
dict.k = 1;
// dict.hasOwnProperty("k");               // TypeError: method hai hi nahi
console.log(Object.hasOwn(dict, "k"));      // true

// dikkat 2: key ka naam hi hasOwnProperty
const tricky = { hasOwnProperty: "oops", a: 1 };
// tricky.hasOwnProperty("a");              // TypeError: string function nahi
console.log(Object.hasOwn(tricky, "a"));    // true
console.log(Object.prototype.hasOwnProperty.call(tricky, "a")); // true (purana surakshit tareeka)

// arrays
console.log(Object.hasOwn([10, 20], 1), Object.hasOwn([10, 20], 5)); // true false

// for...in me inherited filter
for (const k in o) {
  if (Object.hasOwn(o, k)) console.log("apni:", k);   // apni: own / apni: nothing
}`, note:`Key apni hai ya nahi → [[Object.hasOwn(obj, key)]]. [[in]] virasat bhi gin leta hai.`},
  mistakes:[
    `Sirf [[obj.key]] truthy check karke \"key hai\" maan lena. [[0]], [[\"\"]], [[false]] ya [[undefined]] value par bhi key maujood hoti hai. Key ka hona [[Object.hasOwn]] se check karo.`,
    `Bina soche [[obj.hasOwnProperty(k)]] likhna, khaaskar jab object bahar se aaya ho (JSON, user-input, [[Object.create(null)]]). Wahan ye toot sakta hai; [[Object.hasOwn(obj, k)]] likho.`],
  quiz:[
    {q:`[[in]] aur [[Object.hasOwn]] me kya fark hai?`, a:`[[in]] apni **aur** inherited dono properties ginta hai; [[Object.hasOwn]] sirf **apni (own)** property check karta hai.`},
    {q:`[[Object.hasOwn(obj, k)]] [[obj.hasOwnProperty(k)]] se behtar kyun hai?`, a:`Ye static hai, isliye object ke apne [[hasOwnProperty]] par depend nahi karta: [[Object.create(null)]] objects aur [[\"hasOwnProperty\"]] naam ki key wale objects par bhi sahi chalta hai.`}],
  recap:`Own = object ki apni property, inherited = prototype ki. in dono ginta hai; hasOwnProperty method par depend karta hai (toot sakta hai); Object.hasOwn(obj, key) naya, surakshit, static tareeka hai.`,
  can:[`Batate ho ki apni aur inherited property me kya fark hai aur kab kaun sa check lagana hai`, `Object.hasOwn se safe key-check likh sakte ho, null-prototype objects par bhi`] },

{ i:13, slug:'practice-classes-modules-destructuring', icon:'wrench', title:'Practice: Rewrite callback code with classes, modules, destructuring',
  hook:`Purani **Maruti 800** mast chalti thi, par ab tum use **naye model** me badalna chahte ho: wahi kaam, par behtar engine, safety aur comfort. Tum gaadi fenk nahi dete — **ek-ek hissa** naye tareeke se badalte ho. Is practice me wahi karna hai: purane tareeke ka JavaScript code (function-constructor, [[prototype]], [[var]], lamba haath se likha hisaab) uthao aur use **classes, modules, destructuring, default parameters, Map, private fields** ke aaj ke tareeke me **dobara likho** — bina kaam badle. Isse tumhe pichhle 14 topics ek saath yaad aayenge.`,
  points:[
    `**Kaam:** neeche diye purane [[OldCart]] ko nayi style me likho. **Behaviour bilkul wahi rehna chahiye**: items jodna, ek hi naam dobara aaye to quantity badhna, total nikalna, items par ghumna.`,
    `**Step 1 — [[var]] hatao:** har jagah [[const]], jahan badalta hai wahan [[let]]. (Variables chapter ka niyam: pehle [[const]].)`,
    `**Step 2 — constructor function ko [[class]] banao:** [[var OldCart = function (opts) {...}]] aur [[OldCart.prototype.add = function ...]] ko ek [[class Cart { constructor() {...} add() {...} }]] me jodo. Yaad rakho [[new]] se hi chalta hai.`,
    `**Step 3 — destructuring + default parameters:** [[opts = opts || {}; this.currency = opts.currency ? opts.currency : \"INR\";]] ko [[constructor({ currency = \"INR\" } = {})]] bana do. [[qty = qty === undefined ? 1 : qty]] ko [[add(name, price, qty = 1)]].`,
    `**Step 4 — data ka dibba badlo:** items ka array aur naam dhundhne ka haath ka loop hatao. [[#items = new Map()]] (**private field + Map**) use karo: [[this.#items.get(name) ?? { name, price, qty: 0 }]] (shorthand properties + [[??]]). Bahar se koi seedha items na chhu sake.`,
    `**Step 5 — total ko getter banao aur loop hatao:** [[get total()]] me [[[...this.#items.values()].reduce((sum, { price, qty }) => sum + price * qty, 0)]] (destructuring callback ke parameters me). **Naya tareeka:** [[for (var i...)]] ka loop gaya.`,
    `**Step 6 — iterable banao (generator):** [[*[Symbol.iterator]() { yield* this.#items.values(); }]] likhne se [[for (const { name, qty } of cart)]] chal jata hai. **Chain ke liye** [[add]] ke aakhir me [[return this]] likho: [[cart.add(...).add(...)]].`,
    `**Step 7 — module me todo:** class ko [[cart.js]] me rakho aur [[export default Cart;]] likho; [[main.js]] me [[import Cart from \"./cart.js\";]]. Chhote helper functions named exports banao.`,
    `**Checklist:** (a) koi [[var]] nahi. (b) class + private [[#items]]. (c) destructuring (parameters me bhi). (d) default parameters. (e) Map ka use. (f) getter [[total]]. (g) iterable (for...of chalta hai). (h) module split (export/import). (i) purane aur naye code ka output **barabar** hai. **Bonus:** [[remove(name)]], [[Set]] se unique categories, [[Object.hasOwn]] se validation, [[??=]] se cache.`],
  code:{demo:false, src:`// ---------- PEHLE (purana style) ----------
var OldCart = function (opts) {
  opts = opts || {};
  this.items = [];
  this.currency = opts.currency ? opts.currency : "INR";
};
OldCart.prototype.add = function (name, price, qty) {
  qty = qty === undefined ? 1 : qty;
  for (var i = 0; i < this.items.length; i++) {
    if (this.items[i].name === name) { this.items[i].qty += qty; return this; }
  }
  this.items.push({ name: name, price: price, qty: qty });
  return this;
};
OldCart.prototype.total = function () {
  var sum = 0;
  for (var i = 0; i < this.items.length; i++) {
    sum += this.items[i].price * this.items[i].qty;
  }
  return sum;
};

// ---------- BAAD ME (aaj ka style) : cart.js ----------
class Cart {
  #items = new Map();                                   // private + Map
  constructor({ currency = "INR" } = {}) {              // destructuring + default
    this.currency = currency;
  }
  add(name, price, qty = 1) {                           // default parameter
    const line = this.#items.get(name) ?? { name, price, qty: 0 };  // shorthand + ??
    line.qty += qty;
    this.#items.set(name, line);
    return this;                                        // chain
  }
  get total() {                                         // getter
    return [...this.#items.values()]
      .reduce((sum, { price, qty }) => sum + price * qty, 0);
  }
  *[Symbol.iterator]() {                                // iterable (generator)
    yield* this.#items.values();
  }
}
// export default Cart;                                 // main.js: import Cart from "./cart.js";

// ---------- dono ka output same ----------
const oldCart = new OldCart();
oldCart.add("chai", 10, 2).add("samosa", 15).add("chai", 10);
console.log(oldCart.total());                           // 45

const cart = new Cart({ currency: "INR" });
cart.add("chai", 10, 2).add("samosa", 15).add("chai", 10);
console.log(cart.total);                                // 45
for (const { name, qty } of cart) console.log(name, qty);   // chai 3 / samosa 1`, note:`Pehle khud likho, phir ye dekho. Har step me ek topic ka kaam laga hai — modules, classes, private, Map, destructuring, getter, generator.`},
  mistakes:[
    `Class me [[total]] ko getter banakar bhi [[cart.total()]] bulana. Getter property hai — [[cart.total]] (bina bracket). Aur chain ke liye [[add]] me [[return this]] bhoolna ([[cart.add(...).add(...)]] TypeError dega).`,
    `Behaviour badal dena: jaise same naam wali item dobara aane par nayi line bana dena ya quantity jodna bhool jana. Rewrite me **kaam wahi, bas tareeka naya** — dono ke outputs barabar hone chahiye.`],
  quiz:[
    {q:`Is practice me kaun-kaun se ES6+ features kis jagah kaam aaye?`, a:`class (Cart), private field (#items), Map (items ka dibba), default + destructured parameters, shorthand properties, [[??]], getter ([[total]]), generator iterable ([[*[Symbol.iterator]]]), aur modules ([[export default]] / [[import]]).`},
    {q:`Rewrite karte waqt sabse zaroori safety check kya hai?`, a:`Purane aur naye code ka output **barabar** hona (jaise dono me total 45). Naya tareeka tabhi sahi hai jab kaam bilkul wahi kare.`}],
  recap:`Purane code ko ek-ek feature se naya karo: const/let → class → destructuring/defaults → Map + private → getter/generator → module. Output barabar rehna chahiye.`,
  can:[`Purane function-prototype wale code ko class, private field, Map, destructuring aur module me badal sakte ho`, `Rewrite ko purane code ke output se milakar verify kar sakte ho`] },
];
