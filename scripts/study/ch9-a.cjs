// Stage 1.3 · Chapter c1-3-3 (ES6+ Modern JavaScript) · topics 0-4
module.exports = [
{ i:0, slug:'es-modules', icon:'package', title:'ES Modules — import/export, named exports, default export, namespace import, dynamic import()',
  hook:`Socho ek **bada bazaar** hai jisme har cheez ek hi dukaan me bik rahi ho — kapde, sabzi, mobile, mithai, sab ek hi counter par. Bhaari bheed, galat saaman, aur kuch dhundhna namumkin. Asli bazaar me **alag-alag dukaane** hoti hain: har dukaan apna saaman **bahar dikhati (export)** hai aur jise jo chahiye wo wahan se **mangwata (import)** hai. **ES Module** wahi dukaan hai: ek JavaScript file jo apna kaam apne tak rakhti hai aur sirf wahi cheezein bahar bhejti hai jo tum chahte ho. Isse badi project ki ek-ek file chhoti, saaf aur dobara kaam aane layak banti hai.`,
  points:[
    `**Problem jo modules solve karte hain:** purane zamane me saari JS ek hi badi file me hoti thi ya kai [[script]] tags me, jahan sab kuch **global** hota tha. Do files me ek hi naam ka variable ho to takraav, aur script tags ka **order** galat hone par sab toot jata tha. **Module** ka apna alag scope hota hai — uske andar ke variables tab tak bahar nahi dikhte jab tak tum [[export]] na karo.`,
    `**Named export:** [[export const PI = 3.14;]] ya [[export function area(r) { ... }]]. Ya neeche ek saath: [[export { PI, area };]]. Import karte waqt **wahi naam** curly braces me likhna padta hai: [[import { PI, area } from \"./math.js\";]]. Ek file se jitne chaho named exports ho sakte hain.`,
    `**Rename:** import me [[as]] se naam badal sakte ho: [[import { area as circleArea } from \"./math.js\";]]. Export karte waqt bhi: [[export { area as circleArea };]]. Do jagah se same naam aa raha ho to ye bahut kaam aata hai.`,
    `**Default export:** [[export default function greet() { ... }]] — ek file me **sirf ek** default ho sakta hai. Import me **curly braces nahi** aur naam tum khud chun sakte ho: [[import greet from \"./greet.js\";]] (ya [[import sayHello from ...]], kaam same). Dono ek saath: [[import greet, { PI } from \"./math.js\";]].`,
    `**Namespace import:** [[import * as math from \"./math.js\";]] — poori file ke saare named exports ek object [[math]] me aa jate hain: [[math.PI]], [[math.area(2)]]. Jab bahut saari cheezein chahiye ho ya naam takra rahe ho tab achha lagta hai.`,
    `**Re-export (barrel file):** [[export { Button } from \"./Button.js\";]] ya [[export * from \"./utils.js\";]]. Ek [[index.js]] banakar kai files ko ek jagah se bahar bhejte hain, taaki import ek hi line me ho. Bahut bade barrels bundle ka size badha sakte hain, isliye samajhdari se.`,
    `**Browser me chalana:** [[<script type=\"module\" src=\"main.js\"></script>]]. Module scripts apne aap **defer** hote hain (page ke parse hone ke baad chalte hain), hamesha **strict mode** me, aur top-level [[this]] [[undefined]] hota hai. Import ka path [[./]] ya [[../]] se shuru hona chahiye aur **file extension ([[.js]]) likhna zaroori** hai. Page ko [[file://]] se kholne par modules block ho jate hain — local server (jaise Vite) use karo.`,
    `**Ek hi baar chalta hai:** kitni bhi files ek module ko import karein, wo **sirf ek baar** chalta hai aur uska result sab ke saath share hota hai. Import ki hui cheezein **live view** hoti hain: tum unhe padh sakte ho par [[PI = 3]] jaise **reassign nahi** kar sakte (TypeError). Agar export karne wali file value badal de to import karne wale ko naya dikhega.`,
    `**Dynamic import:** [[import(\"./chart.js\")]] ek **Promise** lautata hai — file tabhi download hoti hai jab zaroorat ho. [[const { drawChart } = await import(\"./chart.js\");]]. Isse heavy code (chart, editor) sirf tab aata hai jab user us page par jaye — ise **code splitting** kehte hain. Modules me top-level [[await]] bhi chalta hai (ES2022).`],
  code:{demo:false, src:`// ---------- math.js ----------
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function greet(name) { return "Namaste, " + name; }

// ---------- main.js ----------
import greet, { PI, area as circleArea } from "./math.js";
import * as math from "./math.js";

console.log(greet("Asha"));     // "Namaste, Asha"
console.log(PI);                // 3.14159
console.log(circleArea(2));     // 12.56636
console.log(math.area(1));      // 3.14159
// PI = 3;                      // TypeError: import ki hui cheez reassign nahi hoti

// dynamic import: tabhi laao jab zaroorat ho
button.addEventListener("click", async () => {
  const { drawChart } = await import("./chart.js");
  drawChart();
});

// ---------- index.html ----------
// <script type="module" src="main.js"></script>`, note:`Named = **curly braces + wahi naam**. Default = **bina braces, apna naam**. Import ke saath [[./]] aur [[.js]] mat bhoolo.`},
  mistakes:[
    `Path me [[./]] ya file extension bhool jana ([[import { a } from \"math\"]]). Browser me [[\"./math.js\"]] likhna padta hai. Aur page ko double-click karke [[file://]] se kholne par modules chalte hi nahi — local server chalao.`,
    `Named aur default ko aapas me mila dena: default export ko [[import { greet }]] se mangwana (undefined/error), ya named export ko bina braces ke. Pehle dekho file me [[export default]] hai ya [[export const/function]].`],
  quiz:[
    {q:`Named export aur default export ke import me kya fark hai?`, a:`Named: curly braces me **wahi naam** ([[import { PI } from ...]]), kitne bhi ho sakte hain. Default: **bina braces** aur apna naam ([[import greet from ...]]), ek file me sirf ek.`},
    {q:`[[import(\"./chart.js\")]] normal [[import]] se kaise alag hai?`, a:`Ye ek **Promise** deta hai aur file **tabhi** laata hai jab line chale (zaroorat par). Normal [[import]] file ke shuru me hi load ho jata hai. Isse code splitting hoti hai.`}],
  recap:`Module = apna scope wali file. export se bahar bhejo (named ya ek default), import se mangwao; path me ./ aur .js; ek hi baar chalta hai; import(...) Promise se zaroorat par laata hai.`,
  can:[`Ek file ko chhote modules me todkar named/default export aur import kar sakte ho`, `Dynamic import se heavy code ko zaroorat par load karne ka idea samjha sakte ho`] },

{ i:1, slug:'classes', icon:'cube', title:'Classes — constructor, instance methods, static methods, inheritance (extends), super()',
  hook:`Mithai wale ke paas ladoo ka ek **saancha (mould)** hota hai. Saanche me masala dalo to ek jaise dikhne wale kai ladoo nikalte hain, par har ladoo par tum alag naam likh sakte ho. **Class** wahi saancha hai — ek **blueprint** jo batata hai ki is type ka object kaisa dikhega aur kya-kya kar sakega. Us saanche se jo ek-ek ladoo (object) banta hai use **instance** kehte hain. Isse tum ek hi code se hazaron aise objects bana lete ho jinke paas apna data bhi ho aur ek jaise kaam bhi.`,
  points:[
    `**Class likhna:** [[class Animal { ... }]]. Ye ek blueprint hai. Object banane ke liye [[new]] likhte hain: [[const a = new Animal(\"Moti\");]]. **[[new]] ke bina class ko call karoge to TypeError** aata hai — ye normal function se alag hai.`,
    `**[[constructor]]:** wo khaas method jo [[new]] likhte hi **apne aap ek baar chalta hai** aur naye object ko shuruaati data deta hai. Andar [[this]] **us naye ban rahe object** ko dikhata hai: [[constructor(name) { this.name = name; }]]. Ek class me ek hi [[constructor]] ho sakta hai; na likho to khali wala apne aap mil jata hai.`,
    `**Instance methods:** class ke andar bina [[function]] keyword ke likhte hain: [[speak() { return this.name + \" bolta hai\"; }]]. Ye method **har object ke andar copy nahi hota**, sabke liye ek hi jagah rehta hai (prototype par) — isliye memory bachti hai. Andar [[this]] us object ko dikhata hai jis par method bulaya gaya.`,
    `**Static methods:** [[static create(name) { ... }]] — ye **class ka apna** kaam hai, object ka nahi. Bulane ka tareeka [[Animal.create(\"x\")]], [[a.create()]] nahi. Utility ya factory ke liye: [[Number.isInteger]], [[Array.from]], [[Object.keys]] sab static methods hain. Static properties bhi hoti hain: [[static count = 0;]].`,
    `**Inheritance ([[extends]]):** [[class Dog extends Animal { ... }]] — [[Dog]] ko [[Animal]] ke saare methods mil jate hain. Wahi code dobara likhne ki zaroorat nahi. [[Dog]] apna extra data/method jod sakta hai. **\"Dog ek Animal hai\"** wali baat tabhi use karo jab sach me wo rishta ho.`,
    `**[[super]]:** child class me [[super(...)]] **parent ke constructor** ko bulata hai. Child ke constructor me [[this]] use karne se **pehle** [[super(...)]] bulana zaroori hai, warna ReferenceError. Child me constructor na likho to apne aap parent wala chalta hai. Aur [[super.speak()]] parent ke method ko bulata hai — jab tum method ko **override** (naye tareeke se likhna) karo aur purane ka kaam bhi chahiye.`,
    `**Override aur [[instanceof]]:** child me wahi naam ka method likhne par child wala chalta hai. [[d instanceof Dog]] aur [[d instanceof Animal]] dono [[true]] dete hain (kyunki Dog ek Animal bhi hai). [[typeof Animal]] [[\"function\"]] aata hai — class asal me ek special function hai.`,
    `**Chhote niyam:** class ke andar ka code hamesha **strict mode** me chalta hai. Class declaration function ki tarah **hoist hokar** pehle se nahi milti ([[let]] jaisi TDZ) — pehle likho, phir use karo. **Aur ek jaal:** method ko object se alag nikaalkar pass karoge ([[const f = obj.speak;]]) to [[this]] kho jata hai. Iska hal agle topic (class fields + arrow) me hai. Class asal me **prototype** ka saaf naam wala roop hai — andar ki kahani Prototypes chapter me aayegi.`],
  code:{demo:false, src:`class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name + " awaaz karta hai";
  }
  static create(name) {
    return new this(name);        // static: class par bulate hain
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);                  // pehle parent ka constructor
    this.breed = breed;
  }
  speak() {                       // override
    return super.speak() + ": Bhow!";
  }
}

const d = new Dog("Moti", "Labrador");
console.log(d.speak());           // "Moti awaaz karta hai: Bhow!"
console.log(d instanceof Dog, d instanceof Animal); // true true
console.log(Animal.create("Sheru").name);           // "Sheru"
console.log(typeof Animal);       // "function"
// Animal("x");                   // TypeError: new ke bina nahi chalega`, note:`**class = saancha, new = ladoo banana, extends = naye saanche ko purane ka kaam mil jana, super = purane saanche se madad.**`},
  mistakes:[
    `Child class ke constructor me [[super(...)]] se pehle [[this.x = ...]] likhna. Isse \"Must call super constructor before accessing this\" ReferenceError aata hai. Hamesha pehli line [[super(...)]].`,
    `Class ko [[new]] ke bina bulana ([[Animal(\"x\")]]) ya static method ko object par bulana ([[d.create()]]). Class [[new]] se chalti hai; static method class par: [[Animal.create()]].`],
  quiz:[
    {q:`[[constructor]] kab chalta hai aur uske andar [[this]] kya hai?`, a:`[[new ClassName(...)]] likhte hi apne aap ek baar chalta hai. [[this]] wo **naya object** hai jo abhi ban raha hai, jise tum data se bharte ho.`},
    {q:`[[static]] method aur normal method me kya fark hai?`, a:`Normal method object (instance) par bulaya jata hai aur [[this]] us object ko dikhata hai. [[static]] method **class par** bulaya jata hai ([[Animal.create()]]), object par nahi.`}],
  recap:`class = blueprint, new se object, constructor me shuruaati data, methods sabke liye ek hi jagah, static class ka apna, extends + super se inheritance (super pehle).`,
  can:[`Class likhkar uske objects bana sakte ho aur methods/static methods bulana jante ho`, `extends aur super se ek class ko doosri ka kaam dekar badha sakte ho`] },

{ i:2, slug:'private-fields-getters-setters', icon:'lock', title:'Private class fields (#), getters/setters, class fields',
  hook:`Bank ka **locker** socho. Andar kitna paisa hai wo tum sidhe haath daalkar nahi dekh sakte — bank ka **clerk** ek form aur chaabi ke baad hi kuch dikhata ya nikalta hai. Isse tumhara paisa safe rehta hai aur koi galat tareeke se ghus nahi sakta. Class me bhi aisa hi hota hai: kuch data **andar chhupa** (private) rakho aur bahar se sirf wahi **dwar (methods, getters, setters)** do jo tumne socha-samjha ke banaye hain. Isi ko **encapsulation** kehte hain.`,
  points:[
    `**Class fields:** class ke andar seedha [[count = 0;]] likh do, aur har naye object me ye field apne aap ban jati hai — constructor me [[this.count = 0]] likhne ki zaroorat nahi. [[owner;]] (bina value ke) bhi likh sakte ho, value [[undefined]] hogi. Static field: [[static total = 0;]] (class ka apna).`,
    `**Private field ([[#]]):** naam ke aage hash lagao — [[#balance = 0;]]. Isko **sirf class ke andar** ke code se padh/badal sakte ho. Bahar se [[obj.#balance]] likhoge to **SyntaxError** (chalne se pehle hi). Ye **sach me private** hai — [[_balance]] jaisa sirf \"please mat chhuo\" wala bharosa nahi.`,
    `**Private method:** [[#log(msg) { ... }]] aur [[static #count]] bhi ho sakte hain. Bahar se bulane ki koshish SyntaxError. Ye internal helper functions chhupane ke liye bahut kaam aate hain.`,
    `**Getter ([[get]]):** [[get balance() { return this.#balance; }]]. Use karte waqt **bina bracket ke**, property ki tarah: [[acc.balance]]. Andar kaam (hisaab) ho sakta hai aur value har baar naye sire se nikalti hai. [[get area() { return this.w * this.h; }]] jaisi **derived (nikaali hui) value** ke liye perfect.`,
    `**Setter ([[set]]):** [[set limit(v) { ... }]]. Use karte waqt [[acc.limit = 500]] likhte ho par andar tumhara function chalta hai — wahan **validation** laga sakte ho (negative nahi, number hi ho). Setter ek hi argument leta hai.`,
    `**Sirf getter diya to read-only:** getter ke bina setter na ho aur koi value assign kare to strict mode me TypeError aata hai (class ke andar ka code strict hota hai; normal script me chup-chaap ignore bhi ho sakta hai). Isse \"bahar se sirf padho\" wala data banta hai.`,
    `**Arrow function class field:** [[handle = () => { ... this.x ... }]] — arrow apna [[this]] nahi rakhta, to wo class ke object ka [[this]] pakad leta hai. Isliye method ko button ke event me pass karne par [[this]] nahi khota. Par har object ke liye alag copy banti hai (thodi memory zyada), isliye sirf wahin lagao jahan zaroorat ho.`,
    `**[[#x in obj]]:** ye check karta hai ki object ke paas wo private field hai ya nahi (ES2022). Aur yaad rakho: private fields **inherit nahi hote** (child class unhe seedha nahi dekh sakti), [[JSON.stringify]] unhe nahi dikhata, aur Proxy ke peeche se private field padhne par error aata hai.`],
  code:{demo:false, src:`class Account {
  owner;                       // public field
  #balance = 0;                // private field
  static count = 0;            // static field

  constructor(owner, opening = 0) {
    this.owner = owner;
    this.#balance = opening;
    Account.count++;
  }

  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new RangeError("Amount positive number hona chahiye");
    }
    this.#balance += amount;
    return this;               // chain ke liye
  }

  get balance() {              // getter: acc.balance
    return this.#balance;
  }

  set nickname(value) {        // setter: acc.nickname = "..."
    this._nick = String(value).trim();
  }
  get nickname() { return this._nick ?? this.owner; }
}

const acc = new Account("Asha", 100);
acc.deposit(50).deposit(25);
console.log(acc.balance);      // 175
acc.nickname = "  Ashu  ";
console.log(acc.nickname);     // "Ashu"
console.log(Account.count);    // 1
// console.log(acc.#balance);  // SyntaxError: bahar se private nahi dikhta
// acc.balance = 5;            // strict mode me TypeError: sirf getter hai
console.log(Object.keys(acc)); // ["owner", "_nick"]  (#balance nahi dikhta)`, note:`**#naam = sach me private. get/set = property jaisa dikhne wala, andar function chalane wala dwar.**`},
  mistakes:[
    `[[_balance]] ko private samajhna. Wo sirf ek naam ka rivaaz hai, koi bhi bahar se badal sakta hai. Sach ke private ke liye [[#balance]] likho (aur purane browsers me support check karo).`,
    `Getter ko function ki tarah bulana ([[acc.balance()]]). Getter property hai — bina bracket ke [[acc.balance]] likho. Bracket lagaoge to \"is not a function\" error aayega.`],
  quiz:[
    {q:`Private field [[#x]] ko class ke bahar se padhne par kya hota hai?`, a:`**SyntaxError** — code chalne se pehle hi pakda jata hai. Private field sirf class ke andar ke code se dikhti hai.`},
    {q:`Setter ka faayda kya hai jab seedhe property assign ki ja sakti hai?`, a:`Setter ke andar **validation ya extra kaam** (trim, check, log) laga sakte ho. Bahar se line [[obj.x = v]] jaisi hi dikhti hai par andar tumhara code chalta hai.`}],
  recap:`class fields seedhe likho, #naam se sach ka private, get/set se property jaisa dwar jisme check ho sake, arrow field se this bacha lo.`,
  can:[`Class me private data chhupakar sirf methods/getters se bahar dikha sakte ho`, `Setter me validation laga sakte ho aur getter se derived value de sakte ho`] },

{ i:3, slug:'symbols', icon:'hash', title:'Symbols — unique identifiers, well-known symbols (Symbol.iterator, Symbol.toPrimitive)',
  hook:`Hospital me OPD ki **parchi** (token) milti hai. Do marijon ka naam ek jaisa ho sakta hai — dono \"Ramesh\" — par parchi ka number alag-alag hota hai, isliye kisi ko dusre ki jagah dawa nahi milti. **Symbol** JavaScript ki aisi hi **parchi** hai: jab bhi banao, ek **bilkul alag, kabhi na takrane wala** pehchan-chinh milta hai, chahe uska description (naam) ek hi ho. Isse tum kisi object me aisi key daal sakte ho jo kisi aur ki key se kabhi nahi takrayegi.`,
  points:[
    `**Symbol kya hai:** JS ka **saatwa primitive type** ([[typeof sym]] → [[\"symbol\"]]). [[const id = Symbol(\"id\");]] — ([[new]] nahi lagta). Andar ka text sirf **description** hai (debugging ke liye). Har [[Symbol()]] call **naya, unique** symbol deta hai: [[Symbol(\"a\") === Symbol(\"a\")]] → [[false]].`,
    `**Object ki key ke roop me:** [[const user = { name: \"Asha\", [id]: 101 };]] aur [[user[id]]]. Computed key ([[[id]]]) isliye likhte hain taaki variable ki value use ho. Dot se nahi, hamesha bracket se padhte hain: [[user.id]] alag cheez hai (\"id\" naam ki normal key).`,
    `**Chhupi hui key:** symbol-keys [[Object.keys]], [[Object.values]], [[for...in]] aur [[JSON.stringify]] me **nahi aati**. Dekhni ho to [[Object.getOwnPropertySymbols(obj)]] ya [[Reflect.ownKeys(obj)]]. Isse kisi object par **metadata** (extra info) chipkana safe hota hai — wo normal loops me ghus kar gadbad nahi karta.`,
    `**Takrav se bachav:** do libraries ek hi object par apni-apni extra key lagayein to naam takra sakte hain ([[\"id\"]] vs [[\"id\"]]). Symbols ke saath ye mumkin hi nahi. Isiliye libraries aur language khud bhi symbols use karti hain.`,
    `**Description aur string me badalna:** [[sym.description]] → [[\"id\"]]. [[sym.toString()]] ya [[String(sym)]] → [[\"Symbol(id)\"]]. Par **apne aap string me nahi badalta**: [[\"x\" + sym]] aur template me daalna **TypeError** deta hai. Ye jaan-bujh kar hai, taaki galti se symbol key string na ban jaye.`,
    `**Global registry:** [[Symbol.for(\"app.token\")]] — pehli baar naya banata hai, dobara wahi naam do to **wahi symbol** lautata hai (alag files/iframes ke beech bhi). [[Symbol.keyFor(sym)]] us naam ko wapas deta hai. Normal [[Symbol()]] me ye sharing nahi hoti.`,
    `**Well-known symbols (language ke hooks):** JS ne kuch symbols pehle se banaye hain jinse tum apne objects ko language ke behaviour me jod sakte ho. [[Symbol.iterator]] — [[for...of]] ke liye (agle topic me poori kahani). [[Symbol.toPrimitive]] — object ko number/string me badalte waqt kya ho. [[Symbol.asyncIterator]] — [[for await...of]] ke liye. [[Symbol.hasInstance]] — [[instanceof]] ka behaviour. [[Symbol.toStringTag]] — [[Object.prototype.toString]] ka label.`,
    `**Kya symbol sach me private hai?** Nahi. Koi bhi [[Object.getOwnPropertySymbols]] se unhe dekh sakta hai. Sach ka private chahiye to class ka [[#field]]. Symbols \"unique aur chhupi hui\" hain, \"tala-band\" nahi. Enum jaisi constants ke liye bhi use hote hain: [[const RED = Symbol(\"red\")]] — jisse koi galti se [[\"red\"]] string se match na kar sake.`],
  code:{demo:false, src:`const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2);          // false  (har symbol alag)
console.log(typeof id1);           // "symbol"
console.log(id1.description);      // "id"
console.log(String(id1));          // "Symbol(id)"
// console.log("x" + id1);         // TypeError: symbol string me apne aap nahi badalta

const user = { name: "Asha", [id1]: 101 };
console.log(user[id1]);            // 101
console.log(Object.keys(user));    // ["name"]            (symbol key chhupi)
console.log(JSON.stringify(user)); // {"name":"Asha"}
console.log(Object.getOwnPropertySymbols(user).length); // 1

// global registry
console.log(Symbol.for("app") === Symbol.for("app")); // true
console.log(Symbol.keyFor(Symbol.for("app")));        // "app"

// well-known symbol: object ko number/string me badalne ka tareeka
const money = {
  amount: 50,
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "Rs " + this.amount : this.amount;
  },
};
console.log(+money);               // 50
console.log(String(money));        // "Rs 50"
console.log(money + 10);           // 60`, note:`Symbol = **kabhi na takrane wali parchi**. Object ki key banao to wo loops/JSON me nahi aati.`},
  mistakes:[
    `Symbol ko [[new Symbol()]] se banana ya do alag [[Symbol(\"a\")]] ko barabar maanna. [[new]] nahi lagta (TypeError), aur har call naya symbol hai. Same symbol chahiye to variable me rakho ya [[Symbol.for]] use karo.`,
    `Symbol ko string me jodna ([[\"id: \" + sym]]). Ye TypeError deta hai. Pehle [[sym.description]] ya [[String(sym)]] nikalo.`],
  quiz:[
    {q:`[[Object.keys(user)]] aur [[JSON.stringify(user)]] me symbol keys kyun nahi dikhti?`, a:`Kyunki symbol-keys jaan-bujh kar in sab se chhupi rakhi gayi hain. Dekhne ke liye [[Object.getOwnPropertySymbols]] ya [[Reflect.ownKeys]] use hota hai.`},
    {q:`[[Symbol(\"x\")]] aur [[Symbol.for(\"x\")]] me kya fark hai?`, a:`[[Symbol(\"x\")]] har baar **naya** symbol. [[Symbol.for(\"x\")]] ek global registry se **wahi** symbol lautata hai har baar jab naam same ho.`}],
  recap:`Symbol = unique primitive; object ki chhupi, na-takrane wali key; string me apne aap nahi badalta; Symbol.for se share; well-known symbols (iterator, toPrimitive) language ke hooks hain.`,
  can:[`Symbol se object me aisi key jod sakte ho jo loops aur JSON me nahi aati`, `Symbol.toPrimitive jaise well-known symbol se object ka conversion behaviour badal sakte ho`] },

{ i:4, slug:'iterators-iterables', icon:'repeat', title:'Iterators and Iterables — [Symbol.iterator], for...of protocol',
  hook:`Shaadi me **prasad ya thali** baantne wala ek-ek mehmaan ke paas jaata hai aur poochta hai \"agla kaun?\". Wo har baar sirf **ek** cheez deta hai aur jab sab ko mil jata hai to bolta hai \"bas, ho gaya\". Use ye nahi pata hota ki dibba andar se kaisa bana hai — bas \"ek-ek karke do\" ka tareeka pata hota hai. **Iterator** wahi baantne wala hai, aur **iterable** wo dibba hai jisse tum kisi baantne wale ko maang sakte ho. JS me [[for...of]], spread aur destructuring isi **ek-ek karke dena** wale tareeke par chalte hain.`,
  points:[
    `**Do shabd, do alag cheezein:** **Iterator** = ek object jiske paas [[next()]] method ho, jo har baar [[{ value, done }]] lautaye. **Iterable** = ek object jiske paas [[[Symbol.iterator]()]] method ho, jo ek **naya iterator** de. Matlab iterable se iterator milta hai, iterator se ek-ek value.`,
    `**[[next()]] ka result:** [[{ value: \"a\", done: false }]] — abhi value hai, aur baaki hai. Jab sab ho gaya: [[{ value: undefined, done: true }]]. [[done: true]] aate hi loop rukta hai.`,
    `**Kaun-kaun iterable hai (built-in):** Array, String, **Map**, **Set**, [[arguments]], NodeList (DOM), TypedArray aur **generators**. **Plain object iterable nahi hai** — [[for (const x of { a: 1 })]] TypeError deta hai. Object ke liye [[Object.keys/values/entries]] se array banao.`,
    `**Kaun iterables ko use karta hai:** [[for...of]], spread ([[[...x]]]), array destructuring ([[const [a, b] = x]]), [[Array.from(x)]], [[new Set(x)]], [[new Map(x)]], [[Promise.all(x)]]. Ek hi tareeka sab jagah chalta hai — isliye ye \"protocol\" (sabke maane hue niyam) hai.`,
    `**Haath se chalakar dekho:** [[const it = [\"a\", \"b\"][Symbol.iterator]();]] phir [[it.next()]], [[it.next()]], [[it.next()]]. Ye wahi hai jo [[for...of]] andar karta hai: iterator maango, [[next()]] bulate raho, jab tak [[done]] [[true]] na ho.`,
    `**Apna iterable banana:** object me [[[Symbol.iterator]() { ... }]] likho jo ek iterator (jisme [[next()]] ho) lautaye. Jaise [[range]] object jo [[1, 2, 3, 4]] ek-ek karke de. Iske baad wo [[for...of]], spread, destructuring sab me chal jata hai.`,
    `**Iterator ek baar ka hota hai:** ek baar khatam hone ke baad (done: true) dobara ghoomta nahi — naya iterator chahiye. Array jaise iterables har baar [[[Symbol.iterator]()]] bulane par **naya iterator** dete hain, isiliye tum array par kai baar [[for...of]] chala sakte ho. Generator ka object khud iterator hota hai, to wo ek hi baar chalega.`,
    `**Beech me [[break]] karo to:** [[for...of]] iterator ka [[return()]] method bulata hai (agar ho) taaki safai ho jaye (file band karna waghera). **Lazy (zaroorat par)** bhi hota hai: iterator agli value tabhi banata hai jab maangi jaye, isliye infinite sequences (1, 2, 3, ...) bhi mumkin hain. Aur **array-like** (jisme [[length]] aur index ho) aur **iterable** alag cheezein hain: [[{ length: 2, 0: \"a\", 1: \"b\" }]] array-like hai par iterable nahi — use [[Array.from]] se array banao.`],
  code:{demo:false, src:`// 1) iterator haath se chalana
const it = ["a", "b"][Symbol.iterator]();
console.log(it.next());   // { value: "a", done: false }
console.log(it.next());   // { value: "b", done: false }
console.log(it.next());   // { value: undefined, done: true }

// 2) apna iterable: 1 se 4 tak
const range = {
  from: 1,
  to: 4,
  [Symbol.iterator]() {
    let cur = this.from;
    const last = this.to;
    return {
      next() {
        return cur <= last
          ? { value: cur++, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};

console.log([...range]);                   // [1, 2, 3, 4]
const [first, second] = range;
console.log(first, second);                // 1 2
console.log(Array.from(range, n => n * n)); // [1, 4, 9, 16]
for (const n of range) {
  if (n > 2) break;
  console.log(n);                          // 1, 2
}

// 3) plain object iterable nahi
// for (const x of { a: 1 }) {}            // TypeError: not iterable
console.log(Object.entries({ a: 1 }));     // [["a", 1]]  (isse ghumao)`, note:`**Iterable** se [[Symbol.iterator]] ke zariye **iterator** milta hai; iterator [[next()]] se ek-ek [[{value, done}]] deta hai.`},
  mistakes:[
    `Plain object par [[for...of]] ya spread ([[[...obj]]]) chalana. Object iterable nahi hai. [[Object.keys/values/entries(obj)]] se pehle array banao.`,
    `Iterable aur iterator ko ek samajhna, ya ek hi iterator ko do baar ghumana. Ek baar [[done: true]] hone ke baad wo khatam hai; dobara chalana ho to naya iterator lo ([[arr[Symbol.iterator]()]] dobara).`],
  quiz:[
    {q:`Iterable aur iterator me kya fark hai?`, a:`Iterable ke paas [[[Symbol.iterator]()]] hota hai jo iterator deta hai. Iterator ke paas [[next()]] hota hai jo har baar [[{ value, done }]] deta hai.`},
    {q:`[[for...of]], spread aur destructuring teeno kis cheez par chalte hain?`, a:`Kisi bhi **iterable** par (array, string, Map, Set, generator, ya apna banaya hua) — kyunki teeno andar se [[Symbol.iterator]] ka hi tareeka use karte hain.`}],
  recap:`Iterable = [Symbol.iterator]() wala (iterator deta hai); iterator = next() wala ({value, done}); for...of, spread, destructuring sab isi par; plain object iterable nahi; iterator ek baar ka.`,
  can:[`Samjha sakte ho ki for...of andar kaise chalta hai (iterator, next, done)`, `Apna chhota iterable (jaise range) likhkar for...of aur spread me chala sakte ho`] },
];
