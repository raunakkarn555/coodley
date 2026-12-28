// Stage 1.3 · Chapter c1-3-2 (Arrays & Objects — Daily Tools) · topics 15-19
module.exports = [
{ i:15, slug:'shorthand-properties-methods', icon:'zap', title:'Shorthand properties and methods — {name, age, greet(){}}',
  hook:`Sarkari form bharte waqt har jagah likhna padta hai \"Naam: Asha, Umar: 21, Shehar: Delhi\". Ab maan lo form par pehle se hi chhape ho \"Naam, Umar, Shehar\" aur tumne apne **haath me pehle se bhare hue** variables rakhe hain — kya har jagah \"Naam: Naam\" likhna zaroori hai? Nahi. JavaScript ne bhi yahi aasaani di hai: agar **key ka naam aur variable ka naam ek hi hai** to bas ek baar likho. Aur function ko object ke andar likhne ka bhi ek chhota tareeka hai. Bas itna hi **shorthand** hai — kam likho, wahi matlab.`,
  points:[
    `**Property shorthand:** [[const name = \"Asha\"; const age = 21;]] ke baad [[{ name, age }]] likhna bilkul [[{ name: name, age: age }]] ke barabar hai. Key ka naam variable ke naam se lete hain, aur value variable ki value.`,
    `**Kahan sabse zyada dikhta hai:** function se object lautate waqt — [[return { x, y };]]. Naye variables ke jode ko seedha bhej dene me — [[fetchData({ url, method })]]. React me [[setUser({ name, age })]]. Har jagah ek hi cheez: \"yahi naam, yahi value\".`,
    `**Method shorthand:** object ke andar function likhne ke do tareeke — purana [[greet: function () { ... }]] aur naya [[greet() { ... }]]. Dono ka kaam lagbhag same hai; naya chhota hai, aur aaj ka standard hai. Isi tarah [[async load() { ... }]] aur generator [[*items() { ... }]] bhi likhe ja sakte hain.`,
    `**Arrow function ko method banane ka jaal:** [[greet: () => { this.name }]] me [[this]] object ko **nahi** dikhata (arrow ka apna [[this]] nahi hota, wo bahar ka [[this]] uthata hai). Object ke method ke liye **method shorthand** ya [[function]] use karo jab tumhe [[this]] chahiye. Poori [[this]] ki kahani Prototypes & this chapter me aayegi.`,
    `**Computed ke saath mil kar:** [[{ [prefix + \"Name\"]: value, [\"on\" + event]() { ... } }]] — computed key aur method shorthand ek saath chalte hain. Itna hi nahi, shorthand ko normal properties ke saath mila kar likh sakte ho: [[{ name, age: 21, greet() {} }]].`,
    `**Getters aur setters:** object ke andar [[get fullName() { return this.first + \" \" + this.last; }]] likho to [[user.fullName]] ko **property ki tarah** padh sakte ho (bina [[()]] ke), aur value usi waqt calculate hoti hai. [[set]] se value likhte waqt kaam chalwa sakte ho. Ye class chapter me gehre jayenge, abhi bas pehchano.`,
    `**Ek chhota farak (jaan lo):** method shorthand se bane functions ko [[new]] ke saath constructor ki tarah nahi chala sakte, aur wo [[super]] ko use kar sakte hain. Roz ke kaam me ye farak zyada nahi dikhta, bas interview ke liye yaad rakho.`,
    `**Padhne me saaf rakho:** shorthand ka faayda tabhi hai jab naam saaf ho. [[{ a, b, c }]] jaise chhote naam use karoge to code tez likha jayega par padha nahi jayega. Variable ke naam wahi rakho jo object ki key me chahiye.`],
  code:{demo:false, src:`const name = "Asha";
const age = 21;

// Purana tareeka
const oldWay = { name: name, age: age };
// Shorthand
const user = { name, age };
console.log(user);      // { name: "Asha", age: 21 }

// Function se object lautana
function point(x, y) {
  return { x, y };
}
console.log(point(3, 4)); // { x: 3, y: 4 }

// Method shorthand
const person = {
  name: "Asha",
  greet() {                         // greet: function () { ... } ke barabar
    return "Namaste, " + this.name;
  },
  get shout() {                     // getter: () ke bina padhte hain
    return this.name.toUpperCase();
  },
};
console.log(person.greet());  // "Namaste, Asha"
console.log(person.shout);    // "ASHA"

// Computed key + shorthand mila kar
const event = "click";
const handlers = { ["on" + event]() { return "clicked"; } };
console.log(handlers.onclick()); // "clicked"`, note:`**Naam same → ek baar likho. Function ko \"key: function\" ke bajaye seedha \"key() { }\" likho.**`},
  mistakes:[
    `Object ke method ko arrow function bana dena aur uske andar [[this]] chalana ([[greet: () => this.name]]). [[this]] us object ko nahi dikhta. Method ke liye [[greet() { ... }]] likho.`,
    `Shorthand me variable ka naam aur chahiye hui key ka naam alag hone par bhi shorthand likh dena. Agar variable [[userName]] hai aur key [[name]] chahiye, to [[{ name: userName }]] likho, [[{ userName }]] nahi.`],
  quiz:[
    {q:`[[const x = 1, y = 2; const p = { x, y };]] ka [[p]] kya hoga?`, a:`[[{ x: 1, y: 2 }]]. Key ka naam variable ke naam jaisa, aur value variable ki value.`},
    {q:`Object ke andar arrow function se [[this.name]] kyun nahi milta?`, a:`Arrow function ka apna [[this]] hota hi nahi; wo bahar ke scope ka [[this]] leta hai, object ka nahi. Isliye method ko [[name() { }]] ya [[function]] se likho.`}],
  recap:`Naam same ho to {name, age} likho; method ke liye greet() { } likho; computed key aur getter bhi object ke andar chalte hain; arrow ko method mat banao agar this chahiye.`,
  can:[`Shorthand properties aur methods se chhote, saaf objects likh sakte ho`, `Arrow function aur [[this]] ke jaal ko object method me pehchan sakte ho`] },

{ i:16, slug:'object-keys-values-entries', icon:'list', title:'Object.keys(), Object.values(), Object.entries() — iteration',
  hook:`Kirana dukaan ke bahar **rate-list ka board** lagta hai: ek taraf cheezon ke naam (chini, atta, daal), doosri taraf unke daam. Tum teen tarah se list dekh sakte ho: sirf **naam** (keys), sirf **daam** (values), ya **dono saath-saath, jode me** (entries). Object ek aisa board hai; par object ko seedha loop nahi kiya ja sakta ([[for...of]] object par nahi chalta). Isliye JS ne teen methods diye jo object ko **array me badal** dete hain — aur array par to saare methods (map, filter, reduce) pehle se chalte hain.`,
  points:[
    `**[[Object.keys(obj)]]** — object ki saari **keys** ka array (strings). [[Object.keys({ a: 1, b: 2 })]] → [[[\"a\", \"b\"]]]. Ginti ke liye: [[Object.keys(obj).length]] = kitni properties hain. Khali object check: [[Object.keys(obj).length === 0]].`,
    `**[[Object.values(obj)]]** — saari **values** ka array. [[Object.values({ a: 1, b: 2 })]] → [[[1, 2]]]. Total nikalna ho to [[Object.values(prices).reduce((s, p) => s + p, 0)]].`,
    `**[[Object.entries(obj)]]** — har property ko **[key, value] ke jode** me badalta hai: [[Object.entries({ a: 1, b: 2 })]] → [[[[\"a\", 1], [\"b\", 2]]]]. Jode ke andar pehli cheez key, doosri value.`,
    `**Destructuring ke saath chalta hai:** [[for (const [key, value] of Object.entries(obj)) { ... }]] ya [[Object.entries(obj).map(([k, v]) => ...)]]. [[[k, v]]] us jode ko turant do naamo me tod deta hai (isko aage destructuring topic me poori tarah padhoge).`,
    `**Sirf apni aur dikhne wali properties:** teeno methods sirf object ki **apni (own)** aur **enumerable** string-key wali properties dete hain. **Inherited** properties (prototype se aayi) aur **Symbol** keys nahi aati. Isi liye ye [[for...in]] se behtar hain — [[for...in]] inherited cheezein bhi laa deta hai.`,
    `**Order:** integer jaisi keys pehle (chhote se bade), baaki keys banane ke order me. Isi order me teeno methods result dete hain.`,
    `**Arrays aur strings par bhi chalte hain:** [[Object.keys([\"x\", \"y\"])]] → [[[\"0\", \"1\"]]] (index string ban kar). [[Object.entries(\"hi\")]] → [[[[\"0\",\"h\"],[\"1\",\"i\"]]]]. Par array ke liye [[arr.entries()]] ya [[forEach]] zyada saaf hain.`,
    `**Objects par array methods lagane ka pattern:** pehle [[Object.entries(obj)]], phir [[filter]]/[[map]]/[[sort]], aur zaroorat ho to [[Object.fromEntries]] se wapas object (agle topics me). Jaise \"sabse mehenga item\": [[Object.entries(prices).sort((a, b) => b[1] - a[1])[0]]].`],
  code:{demo:false, src:`const prices = { chini: 45, atta: 40, daal: 120 };

console.log(Object.keys(prices));    // ["chini", "atta", "daal"]
console.log(Object.values(prices));  // [45, 40, 120]
console.log(Object.entries(prices)); // [["chini", 45], ["atta", 40], ["daal", 120]]
console.log(Object.keys(prices).length); // 3

// total
const total = Object.values(prices).reduce((s, p) => s + p, 0);
console.log(total);                  // 205

// jode ko do naam me todna
for (const [item, price] of Object.entries(prices)) {
  console.log(item + " = " + price);
}
// chini = 45
// atta = 40
// daal = 120

// sabse mehenga item
const top = Object.entries(prices).sort((a, b) => b[1] - a[1])[0];
console.log(top);                    // ["daal", 120]

// khali object check
console.log(Object.keys({}).length === 0); // true

// inherited cheezein nahi aati
const child = Object.create({ inherited: 1 });
child.own = 2;
console.log(Object.keys(child));     // ["own"]`, note:`Naam chahiye → [[keys]]; daam chahiye → [[values]]; dono chahiye → [[entries]] (aur [[[k, v]]] se todo).`},
  mistakes:[
    `Object par seedha [[for...of]] ya [[.map()]] chalana ([[TypeError: obj is not iterable]] / [[obj.map is not a function]]). Pehle [[Object.keys]]/[[values]]/[[entries]] se array banao.`,
    `[[Object.entries]] ke jode ko [[pair.key]]/[[pair.value]] se padhna. Jode ek **array** hote hain: [[pair[0]]] key, [[pair[1]]] value, ya destructuring se [[([k, v])]].`],
  quiz:[
    {q:`[[Object.entries({ x: 10, y: 20 })]] ka result kya hai?`, a:`[[[[\"x\", 10], [\"y\", 20]]]] — har property ke liye [key, value] ka ek chhota array.`},
    {q:`Object ki properties ginne ya khali check karne ka tareeka kya hai?`, a:`[[Object.keys(obj).length]] — 0 ho to object khali hai.`}],
  recap:`keys = naam ka array, values = daam ka array, entries = [key, value] jodo ka array. Teeno sirf apni (own) properties dete hain; inse object par array methods chala sakte ho.`,
  can:[`Kisi bhi object ko keys, values ya entries ke array me badal kar loop ya transform kar sakte ho`, `Object ki size, total aur sabse bada item nikal sakte ho`] },

{ i:17, slug:'object-assign-freeze-create', icon:'lock', title:'Object.assign() — shallow merge; Object.freeze() — immutable; Object.create(proto)',
  hook:`Notice board par **purani notice** laga hai aur tumhe usme kuch naya jodna hai. Tum ek **naya kaagaz** lekar usme purani notice ki cheezein copy karte ho aur phir naye points upar likh dete ho — ye hua [[Object.assign]] (merge). Phir tumhe lagta hai ki koi beech me kuch na badal de, to tum notice par **lamination** kara dete ho — ab koi na likh sakta hai na mita sakta hai — ye [[Object.freeze]] hai. Aur [[Object.create]] aisi **nayi notice** banata hai jo kisi **purani notice ko apna adhaar** maanti hai (prototype). Teeno saath me ek jagah isliye padhte hain ki teeno \"object ka naya roop ya naya niyam\" banate hain.`,
  points:[
    `**[[Object.assign(target, ...sources)]]:** sources ki saari **apni, enumerable** properties ko [[target]] me copy karta hai. **[[target]] khud badal jata hai** aur wahi lautaya jata hai. **Baad wali source jeet-ti hai:** same key ho to aakhri wali ki value rakhi jati hai.`,
    `**Naya object banane ke liye [[{}]] target do:** [[Object.assign({}, defaults, options)]]. Target [[{}]] hoga to original objects safe rehte hain. Agar [[Object.assign(defaults, options)]] likha to [[defaults]] hi badal jayega — bug.`,
    `**Assign shallow hai:** nested objects ki **copy nahi**, sirf pata (reference) copy hota hai. Aur [[null]]/[[undefined]] sources chup-chaap ignore ho jate hain. Aaj ke code me [[{ ...a, ...b }]] (spread) ye kaam padhne me saaf karta hai; [[Object.assign]] ko purane code me pehchano aur wahan use karo jahan target ko khud badalna ho.`,
    `**Assign vs spread:** [[assign]] **setters ko chalata hai** (target par [[set]] ho to wo chalega), jabki spread sirf naye object me sidhe values daalta hai. Dono me getters ki **value** copy hoti hai, getter nahi.`,
    `**[[Object.freeze(obj)]]:** object ko **jama** deta hai — nayi property nahi jod sakte, purani hata nahi sakte, value badal nahi sakte. Freeze hone ke baad ye mutations **chup-chaap fail** ho jate hain (normal script me), aur **strict mode** (ES modules aur classes me automatic) me **TypeError** aata hai.`,
    `**Freeze bhi shallow hai:** upar ki level jama hoti hai, par andar ke nested objects **abhi bhi badal sakte hain**. Poora gehra jamana ho to recursive [[deepFreeze]] likhna padta hai (function neeche code me). [[Object.isFrozen(obj)]] se check kar sakte ho. Halke versions: [[Object.seal]] (naya jod nahi, hata nahi; purani badal sakte hain), [[Object.preventExtensions]] (sirf naya jod nahi).`,
    `**[[const]] vs [[freeze]]:** [[const]] **variable** ko dobara assign hone se rokta hai; [[freeze]] **object ke andar ke badlav** rokta hai. Dono alag cheezein hain. Constants ki list (config, enum jaisa) ko [[const + Object.freeze]] se pakka karte hain.`,
    `**[[Object.create(proto)]]:** ek **khali naya object** banata hai jiska **prototype** [[proto]] hota hai — matlab jo property is object me nahi milti wo [[proto]] me dhundhi jati hai. Dusra argument property descriptors ka ho sakta hai (kam use). **[[Object.create(null)]]** ek aisa object deta hai jiska koi prototype nahi — \"saaf dictionary\", jisme [[toString]] jaisi inherited keys nahi hoti. Prototype ki poori kahani Prototypes chapter me.`],
  code:{demo:false, src:`const defaults = { theme: "dark", size: 14, lang: "hi" };
const options  = { size: 18 };

const merged = Object.assign({}, defaults, options);
console.log(merged);    // { theme: "dark", size: 18, lang: "hi" }
console.log(defaults);  // { theme: "dark", size: 14, lang: "hi" }  <- safe

// Jaal: target hi badal gaya
const oops = Object.assign(defaults, options);
console.log(defaults.size); // 18

// freeze
const config = Object.freeze({ api: "/v1", retries: { max: 3 } });
config.api = "/v2";           // chup-chaap fail (strict mode me TypeError)
config.extra = true;          // chup-chaap fail
console.log(config.api, config.extra); // "/v1" undefined
config.retries.max = 99;      // andar ka object jama nahi tha!
console.log(config.retries.max); // 99
console.log(Object.isFrozen(config)); // true

// poora jamane wala helper
function deepFreeze(o) {
  Object.values(o).forEach(v => {
    if (typeof v === "object" && v !== null) deepFreeze(v);
  });
  return Object.freeze(o);
}

// Object.create
const animal = { speak() { return this.sound + "!"; } };
const dog = Object.create(animal);
dog.sound = "Bhow";
console.log(dog.speak());          // "Bhow!"  (speak prototype se mila)
console.log(Object.keys(dog));     // ["sound"] (speak apna nahi)`, note:`**assign** = merge (target badalta hai), **freeze** = jama do (shallow), **create** = naya object kisi ko prototype maan kar.`},
  mistakes:[
    `[[Object.assign(defaults, options)]] likhna jab original [[defaults]] ko bacha kar rakhna ho. Pehla argument [[target]] badalta hai. Naya object chahiye to pehla argument [[{}]] do (ya [[{ ...defaults, ...options }]] likho).`,
    `[[Object.freeze]] ko deep samajhna. Nested object ke andar ki values abhi bhi badal sakti hain. Poori tarah jamana ho to recursive freeze likho, ya data ko aise design karo ki nested badlav ho hi nahi.`],
  quiz:[
    {q:`[[Object.assign({}, { a: 1 }, { a: 2, b: 3 })]] ka nateeja kya hai?`, a:`[[{ a: 2, b: 3 }]] — baad wali source ki value ([[a: 2]]) jeet-ti hai.`},
    {q:`[[const]] aur [[Object.freeze]] me kya fark hai?`, a:`[[const]] variable ko dobara assign hone se rokta hai; [[freeze]] object ke andar ki properties ko badalne/jodne/hatane se rokta hai (shallow). Ek doosre ki jagah nahi lete.`}],
  recap:`assign target me merge karta hai (shallow, baad wala jeet-ta hai), freeze object ko jama deta hai (shallow, strict me error), create naya object kisi prototype par banata hai.`,
  can:[`Defaults aur options ko bina original badle merge kar sakte ho`, `Freeze ki seemaye (shallow) jaante hue deepFreeze likh sakte ho aur [[Object.create(null)]] ka matlab bata sakte ho`] },

{ i:18, slug:'object-fromentries', icon:'swap', title:'Object.fromEntries() — convert entries/Map to object',
  hook:`Tumne kirana dukaan ka rate-list board **register me utaar kar** ek-ek rate likha tha: \"chini 45, atta 40\". Ab kisi ne wo register tumhe wapas diya aur kaha \"isko wapas board banao\". [[Object.entries]] ne **object ko jode ki list** bana diya tha; [[Object.fromEntries]] us **jode ki list ko wapas object** bana deta hai. Ye dono mil kar ek chakr banate hain: **object → array (entries) → array ka kaam (map/filter) → wapas object (fromEntries)**. Isi chakr se tum objects par bhi wahi saari taqat laga paate ho jo arrays ke paas hai.`,
  points:[
    `**Kya leta hai:** koi bhi **iterable** jisme har item ek **[key, value] ka jora** ho — jaise [[[[\"a\", 1], [\"b\", 2]]]] (array of pairs), ya ek **Map**. **Kya deta hai:** ek naya plain object [[{ a: 1, b: 2 }]]. Ye [[Object.entries]] ka bilkul ulta hai.`,
    `**Sabse mashhoor pattern — object ki values badalna:** [[Object.fromEntries(Object.entries(prices).map(([k, v]) => [k, v * 1.18]))]]. Entries ko map karke har jode me value badli, wapas object ban gaya. Seedha object par [[map]] nahi hota, to ye raasta kaam aata hai.`,
    `**Properties filter karna (kuch hataana):** [[Object.fromEntries(Object.entries(obj).filter(([k, v]) => v != null))]] — saari [[null]]/[[undefined]] values wali keys hata di. Ya sirf wo keys rakho jinke naam kisi list me hain.`,
    `**Keys aur values ki adla-badli:** [[Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]))]]. Ek-ek ki mapping ulatni ho to ye chhota sa trick hai (par agar do keys ki value same ho to ek kho jayegi).`,
    `**Array se lookup-table:** [[Object.fromEntries(users.map(u => [u.id, u]))]] — ab [[table[7]]] se turant user mil jata hai, har baar [[find]] nahi chalana padta. Bade data par bahut tez padta hai.`,
    `**Map aur URL se:** @@Object.fromEntries(new Map([[\"a\", 1]]))@@ → [[{ a: 1 }]]. Browser me URL ke query string ke liye [[Object.fromEntries(new URLSearchParams(\"?q=js&page=2\"))]] → [[{ q: \"js\", page: \"2\" }]] — values hamesha strings aati hain. (Map ki poori kahani ES6+ chapter me; DOM stage me FormData bhi isi tarah object banta hai.)`,
    `**Chhote niyam:** (1) Keys **strings** ban jati hain. (2) **Duplicate key** ho to **aakhri jeet-ti hai**. (3) Har item ek jora hona chahiye — alag shape dene par TypeError aata hai. (4) Ye ES2019 me aaya, to naye browsers/Node 12+ me chalta hai.`,
    `**[[reduce]] se bhi ho sakta hai**, par [[fromEntries]] chhota aur saaf padhta hai: \"entries → kaam → object\". [[reduce]] tab jab ek hi pass me group/ginti jaisa kuch aur karna ho.`],
  code:{demo:false, src:`const prices = { chini: 45, atta: 40, daal: 120 };

// 1) wapas object banana
const pairs = [["a", 1], ["b", 2]];
console.log(Object.fromEntries(pairs));   // { a: 1, b: 2 }

// 2) values badalna (GST jodna)
const withGst = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, Math.round(v * 1.18)])
);
console.log(withGst);   // { chini: 53, atta: 47, daal: 142 }

// 3) properties filter karna: 100 se sasti cheezein
const cheap = Object.fromEntries(
  Object.entries(prices).filter(([k, v]) => v < 100)
);
console.log(cheap);     // { chini: 45, atta: 40 }

// 4) keys-values ulta
console.log(Object.fromEntries(Object.entries({ a: "x", b: "y" }).map(([k, v]) => [v, k])));
// { x: "a", y: "b" }

// 5) array se lookup table
const users = [{ id: 7, name: "Asha" }, { id: 9, name: "Bilal" }];
const byId = Object.fromEntries(users.map(u => [u.id, u]));
console.log(byId[9].name);  // "Bilal"

// 6) query string se
console.log(Object.fromEntries(new URLSearchParams("q=js&page=2")));
// { q: "js", page: "2" }

// duplicate key: aakhri jeet-ti hai
console.log(Object.fromEntries([["k", 1], ["k", 2]])); // { k: 2 }`, note:`**entries → map/filter → fromEntries**: object par arrays ki taqat.`},
  mistakes:[
    `[[Object.fromEntries]] ko aise data par chalana jo [key, value] ke jode ke roop me na ho (jaise sirf values ka array). Har item ek do-length ka array hona chahiye, warna TypeError aata hai.`,
    `Keys-values ulatte waqt ya lookup banate waqt sochna ki duplicate key bhi bachi rahengi. Same key dobara aaye to **aakhri** value hi rehti hai; pehli gum ho jati hai.`],
  quiz:[
    {q:`Object ki saari values ko 2 se guna karke naya object kaise banaoge?`, a:`[[Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v * 2]))]] — entries → map → fromEntries.`},
    {q:`@@Object.fromEntries([[\"a\", 1], [\"a\", 2]])@@ ka nateeja kya aata hai?`, a:`[[{ a: 2 }]] — same key ho to aakhri value rakhi jati hai.`}],
  recap:`fromEntries [key, value] jodo (ya Map) ko object banata hai — entries ka ulta. entries → map/filter → fromEntries se objects par bhi array methods lag jate hain.`,
  can:[`Object ki values badal ya properties filter karke naya object bana sakte ho`, `Array se lookup-table aur query string se object bana sakte ho`] },

{ i:19, slug:'destructuring', icon:'package', title:'Destructuring — arrays and objects with defaults and renaming',
  hook:`Mithai ka **bada dibba** khola aur andar se kaaju katli, rasgulla, ladoo ek-ek karke alag plate me nikaal liye. Tumne dibbe ko toda nahi — bas **jo chahiye wo jaldi se alag-alag nikal liya**. [[Destructuring]] yahi hai: ek object ya array ke andar se **kai values ek hi line me, alag-alag variables me** nikalna. Pehle likhna padta tha [[const name = user.name; const age = user.age;]], ab bas ek line. Aur isme **naam badalna** (rename) aur **default value** dena bhi aata hai.`,
  points:[
    `**Object destructuring:** [[const { name, age } = user;]] — [[user]] ki [[name]] aur [[age]] properties ko naye variables [[name]], [[age]] me daal diya. **Key ka naam hi variable ka naam** banta hai. Order matter nahi karta, aur jo properties nahi chahiye unhe chhod sakte ho.`,
    `**Rename:** [[const { name: userName } = user;]] — [[user.name]] ko [[userName]] naam ke variable me rakho. Colon ke **baayen** wali key object ki hai, **daayen** wala naya variable. (Yaad rakho: yahan colon ka matlab \"kya naam se rakho\" hai, type ka nahi.)`,
    `**Default value:** [[const { age = 18 } = user;]] — agar [[user.age]] **undefined** ho (key nahi hai ya value undefined hai) to [[18]] rakho. **Dhyan:** default sirf [[undefined]] par lagta hai, [[null]] par **nahi** (null ko sahi value maana jata hai). Null ko bhi default dena ho to [[??]] use karo.`,
    `**Rename + default saath me:** [[const { age: years = 18 } = user;]] — pehle rename ([[age]] → [[years]]), phir default. Ye syntax pehle chakkar me ajeeb dikhta hai: [[key: newName = default]].`,
    `**Array destructuring (position se):** [[const [first, second] = [10, 20, 30];]] — pehla [[first]] me, doosra [[second]] me. Yahan **naam nahi, position** matlab rakhti hai, isliye jo naam chaho rakho. **Skip karna:** [[const [, , third] = arr;]] — commas se pehle ke items chhod do. Default: [[const [a = 0, b = 0] = [5];]].`,
    `**Rest ([[...]]) arrays me:** [[const [head, ...tail] = [1, 2, 3, 4];]] → [[head = 1]], [[tail = [2, 3, 4]]]. [[...tail]] hamesha **aakhir me** hota hai. (Object ke rest ka alag topic aage hai.)`,
    `**Do values adla-badli:** [[[a, b] = [b, a];]] — temp variable ke bina swap. Dhyan: agar pichhli line bina semicolon ki ho to is line ko [[;]] se shuru karo ya pichhli line me [[;]] lagao, warna JS dono ko ek line maan leta hai.`,
    `**Kahan roz dikhta hai:** function ka result — [[const [x, y] = getPoint();]]. React ka [[const [count, setCount] = useState(0)]]. Entries ke jode — [[const [k, v] of entries]]. API ka data — [[const { data, error } = response;]]. Aur **error:** [[null]] ya [[undefined]] ko destructure karoge to TypeError aata hai ([[const { a } = null;]]).`,
    `**Pehle se bane variable me daalna:** [[let a, b; ({ a, b } = obj);]] — curly braces ko **round brackets** me lapeto, warna JS use block samajhta hai. Strings aur kisi bhi iterable par bhi array destructuring chalta hai: [[const [x, y] = \"hi\";]].`],
  code:{demo:false, src:`const user = { name: "Asha", age: 21, city: "Delhi" };

const { name, age } = user;
console.log(name, age);        // "Asha" 21

const { city: shehar } = user;      // rename
console.log(shehar);           // "Delhi"

const { phone = "NA" } = user;      // default (key hai hi nahi)
console.log(phone);            // "NA"

const { age: years = 18 } = user;   // rename + default
console.log(years);            // 21

const { zip = 110001 } = { zip: null };
console.log(zip);              // null  (default sirf undefined par lagta hai)

// arrays: position se
const [first, second] = [10, 20, 30];
console.log(first, second);    // 10 20
const [, , third] = [10, 20, 30];
console.log(third);            // 30
const [head, ...tail] = [1, 2, 3, 4];
console.log(head, tail);       // 1 [2, 3, 4]

// swap
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);             // 2 1

// error
// const { x } = null;         // TypeError`, note:`Object me **naam** se, array me **position** se. Colon = rename, equals = default.`},
  mistakes:[
    `Samajhna ki default value [[null]] par bhi lagti hai. Sirf [[undefined]] par lagti hai. [[null]] ko bhi default dena ho to [[const age = user.age ?? 18]] likho.`,
    `Rename me galat taraf likhna ([[{ userName: name }]] likh diya jabki chaha tha [[name]] ko [[userName]] banana). Colon ke **baayen** object ki key, **daayen** naya variable naam.`],
  quiz:[
    {q:`[[const { a: x = 5, b } = { b: 2 }]] ke baad [[x]] aur [[b]] kya honge?`, a:`[[x = 5]] (key [[a]] hai hi nahi, to default) aur [[b = 2]]. Variable [[a]] banta nahi — sirf [[x]] aur [[b]] bante hain.`},
    {q:`[[const [p, ...q] = \"hey\"]] me [[p]] aur [[q]] kya hoge?`, a:`[[p = \"h\"]] aur [[q = [\"e\", \"y\"]]] — string iterable hai, to array destructuring uske akshar par chalta hai.`}],
  recap:`Object destructuring naam se ({ name, age }), array destructuring position se ([a, b]); colon se rename, equals se default (sirf undefined par); rest sirf aakhir me.`,
  can:[`Object aur array se ek hi line me values nikal sakte ho, rename aur default ke saath`, `Swap, skip aur rest jaise patterns likh sakte ho`] },
];
