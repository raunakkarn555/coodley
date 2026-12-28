// Stage 1.3 · Chapter c1-3-3 (ES6+ Modern JavaScript) · topics 5-9
module.exports = [
{ i:5, slug:'generators', icon:'zap', title:'Generators — function*, yield, next(), yield* delegation',
  hook:`Tum ek **kitab** padh rahe ho aur beech me chai ki awaaz aati hai. Tum wahan **bookmark** laga dete ho, chai pee aate ho, aur wapas wahin se padhna shuru karte ho jahan chhoda tha — poori kitab dobara nahi padhni padti. **Generator** aisa hi function hai: wo kaam ke beech me **ruk (pause)** sakta hai, apni sari halat yaad rakhta hai, aur jab tum \"agla do\" bolte ho to wahin se **dobara chal** padta hai. Normal function ek baar shuru hua to poora khatam karke hi rukta hai; generator tumhare kehne par ek-ek value deta hai.`,
  points:[
    `**Likhne ka tareeka:** [[function* naam() { ... }]] — [[function]] ke baad ek [[*]]. Isko bulane par code **chalta nahi**; ek **generator object** milta hai. Ye object ek **iterator bhi hai aur iterable bhi** (pichhle topic ka sab kuch isi par chalta hai).`,
    `**[[yield]]:** generator ke andar [[yield value]] likhte hi function **wahin ruk jata hai** aur [[value]] bahar bhej deta hai. Dobara [[next()]] bulane par wahin se aage chalta hai. Local variables ki value pause ke beech **yaad rehti** hai.`,
    `**[[next()]]:** har call [[{ value, done }]] lautata hai. [[done: false]] — abhi [[yield]] se ruka, aur baaki hai. Function khatam ho jaye ya [[return]] aaye to [[done: true]] (aur [[return]] ki value [[value]] me).`,
    `**Andar value bhejna:** [[const x = yield \"sawal\";]] — [[next(\"jawab\")]] me jo daalo wo [[x]] ban jata hai. **Pehli [[next()]] ki value kabhi use nahi hoti** (generator abhi shuru hi hota hai). Isse generator aur bahar wale ke beech do-tarfa baat-cheet mumkin hoti hai.`,
    `**Lazy aur infinite:** generator value **tabhi** banata hai jab maangi jaye, isliye [[while (true) yield id++;]] jaise **anant** sequences safe hain — bas tum utna hi lo jitna chahiye ([[take(5, gen)]]). Normal array me aise anant data ka saval hi nahi hota.`,
    `**Apna iterable asaani se:** pichhle topic me iterator haath se likha tha. Generator se wahi bahut chhota ho jata hai: [[*[Symbol.iterator]() { for (let i = this.from; i <= this.to; i++) yield i; }]]. State ka [[cur]] sambhalna nahi padta — generator khud yaad rakhta hai.`,
    `**[[yield*]] (delegation):** [[yield* iterable]] ek doosre iterable/generator ki **saari values** ek-ek karke yahin se de deta hai: [[yield* [\"b\", \"c\"]]]. Nested ya recursive structures (tree ko ghumana) me bahut kaam aata hai.`,
    `**Control aur niyam:** [[gen.return(v)]] generator ko jaldi khatam kar deta hai, [[gen.throw(err)]] andar error fenkta hai. **Arrow generator nahi ho sakta**, par object me [[*name() { }]] likh sakte ho. Generator **ek baar ghoomta** hai — khatam hone ke baad dobara nahi, naya banao. Use hone ke jagah: pagination, lazy pipelines, ek-ek karke ids, state machines, aur async libraries ke andar (Async chapter me async generator aayega).`],
  code:{demo:false, src:`// 1) anant ids, lazy
function* idMaker() {
  let id = 1;
  while (true) yield id++;
}
const gen = idMaker();
console.log(gen.next().value, gen.next().value, gen.next().value); // 1 2 3

// 2) andar value bhejna
function* greet() {
  const name = yield "Naam kya hai?";
  return "Namaste, " + name;
}
const g = greet();
console.log(g.next());          // { value: "Naam kya hai?", done: false }
console.log(g.next("Asha"));    // { value: "Namaste, Asha", done: true }

// 3) utna hi lo jitna chahiye
function* take(n, it) {
  let i = 0;
  for (const x of it) {
    if (i++ >= n) return;
    yield x;
  }
}
console.log([...take(5, idMaker())]);   // [1, 2, 3, 4, 5]

// 4) yield* delegation
function* abc() {
  yield "a";
  yield* ["b", "c"];
}
console.log([...abc()]);                // ["a", "b", "c"]

// 5) apna iterable generator se
const range = { from: 1, to: 3, *[Symbol.iterator]() { for (let i = this.from; i <= this.to; i++) yield i; } };
console.log([...range]);                // [1, 2, 3]`, note:`**yield = bookmark lagao aur value do; next() = bookmark se aage padho.**`},
  mistakes:[
    `Generator function ko bulate hi code chalne ki ummeed karna. [[idMaker()]] sirf generator object deta hai; code tab chalta hai jab tum [[next()]] (ya [[for...of]]/spread) karo.`,
    `Anant generator ([[while (true) yield ...]]) par seedha spread ya [[Array.from]] chalana. Wo kabhi khatam nahi hoga aur browser atak jayega. Pehle [[take(n, gen)]] jaisa sima lagao ya [[for...of]] me [[break]] karo.`],
  quiz:[
    {q:`[[yield]] aur [[return]] me kya fark hai generator me?`, a:`[[yield]] value deta hai aur function ko **pause** karta hai (aage [[next()]] se chalega). [[return]] generator ko **khatam** karta hai ([[done: true]]).`},
    {q:`Generator ka object iterable kyun maana jata hai?`, a:`Kyunki usme [[next()]] bhi hai aur [[[Symbol.iterator]()]] bhi (jo khud ko lautata hai). Isliye [[for...of]], spread aur destructuring seedhe chalte hain.`}],
  recap:`function* generator object deta hai; yield pause karke value deta hai; next() aage chalata hai (aur andar value bhej sakta hai); lazy/infinite chalta hai; yield* doosre iterable ki values deta hai.`,
  can:[`Generator se lazy ya anant sequence banakar utna hi le sakte ho jitna chahiye`, `Generator se apna iterable aur yield* se nested iteration likh sakte ho`] },

{ i:6, slug:'map-collection', icon:'map', title:'Map — ordered, any key type, size, clear, has, get, set, entries/keys/values iteration',
  hook:`Hostel me **room-allotment board** lagta hai: kis chaabi (key) ke saamne kaun sa vidyarthi (value). Chaabi kuch bhi ho sakti hai — room number, ek tag, ya koi special card. Aur board par **sab entries usi order me** dikhti hain jis order me likhi gayi thi. JavaScript ka **Map** aisa hi board hai: **key-value** jode jisme **key kisi bhi type ki ho sakti hai** (sirf string nahi) aur order hamesha yaad rehta hai. Plain object me keys string tak simit hoti hain, Map me nahi.`,
  points:[
    `**Banana:** [[const m = new Map();]] ya shuru se bhara hua: @@new Map([[\"a\", 1], [\"b\", 2]])@@ (jodon ka array). Object se: [[new Map(Object.entries(obj))]].`,
    `**Zaroori methods:** [[m.set(key, value)]] jodta/badalta hai (aur **khud ko lautata hai**, to chain: [[m.set(1, \"a\").set(2, \"b\")]]). [[m.get(key)]] value deta hai (na mile to [[undefined]]). [[m.has(key)]] true/false. [[m.delete(key)]] ek entry hatata hai. [[m.clear()]] sab hatata hai.`,
    `**[[size]]:** entries ki ginti — ek **property** hai ([[m.size]]), method nahi aur [[length]] nahi. Ye turant milti hai (object me [[Object.keys(o).length]] karna padta hai).`,
    `**Key kuch bhi:** string, number, object, function, [[NaN]] — sab chalta hai. Tulna **SameValueZero** se hoti hai: [[NaN]] ek hi key maani jati hai. **Object key reference se match hoti hai**: [[m.set(obj, 1)]] ke baad [[m.get({...})]] (naya, ek jaisa dikhne wala object) [[undefined]] dega — wahi object chahiye.`,
    `**Order guaranteed:** entries **jodne ke order** me hi ghoomti hain. (Plain object me integer-jaisi keys alag order me aati hain.) Dobara [[set]] se purani key ki value badli to uski jagah nahi badalti.`,
    `**Ghumana:** [[for (const [key, value] of m)]] — har item [[[key, value]]] ka jora hota hai. [[m.keys()]], [[m.values()]], [[m.entries()]] **iterators** dete hain (spread se array: [[[...m.keys()]]]). [[m.forEach((value, key) => ...)]] — dhyan: pehle **value**, phir key.`,
    `**Map aur array/object ke beech aana-jaana:** [[[...m]]] ya [[Array.from(m)]] → jodon ka array. [[Object.fromEntries(m)]] → object. [[JSON.stringify(m)]] kaam nahi karta (sirf [[\"{}\"]] deta hai) — pehle object ya array me badlo.`,
    `**Map vs Object kab:** object tab jab **fixed, naam wale fields** hon (user: name, age). Map tab jab keys **dynamic ya non-string** hon, baar-baar add/delete ho, ya **size/order** chahiye, ya \"dictionary\" ho jisme user-input ki keys aa sakti hain (Map me [[\"toString\"]] jaisi keys se koi takraav nahi). Real use: ginti (frequency), cache/memoization, id se object ki table.`],
  code:{demo:false, src:`const m = new Map();
m.set("a", 1).set(2, "two");                 // chain
const keyObj = { id: 1 };
m.set(keyObj, "object key").set(NaN, "nan");

console.log(m.size);                         // 4
console.log(m.get(keyObj));                  // "object key"
console.log(m.get({ id: 1 }));               // undefined  (naya object, alag reference)
console.log(m.get(NaN));                     // "nan"
console.log(m.has("a"), m.has("zzz"));       // true false
m.delete("a");
console.log(m.size);                         // 3

// ghumana
const prices = new Map([["chai", 10], ["samosa", 15]]);
for (const [item, price] of prices) {
  console.log(item, price);                  // chai 10 / samosa 15
}
console.log([...prices.keys()]);             // ["chai", "samosa"]
prices.forEach((value, key) => console.log(key, value)); // value pehle, key baad me

// ginti (frequency)
const counts = new Map();
for (const w of ["chai", "chai", "samosa"]) {
  counts.set(w, (counts.get(w) ?? 0) + 1);
}
console.log([...counts]);                    // [["chai", 2], ["samosa", 1]]
console.log(Object.fromEntries(counts));     // { chai: 2, samosa: 1 }
console.log(JSON.stringify(counts));         // "{}"  (Map seedha JSON nahi banta)`, note:`Map = **kisi bhi type ki key**, order yaad, [[size]] turant. Object ka naya, behtar dictionary-bhai.`},
  mistakes:[
    `Map ko object ki tarah use karna: [[m.name = \"x\"]] ya [[m[\"a\"] = 1]]. Ye Map ke andar entry nahi banata, sirf ek normal property jodta hai. Hamesha [[m.set(key, value)]] aur [[m.get(key)]].`,
    `[[m.length]] ya [[m.size()]] likhna. Sahi [[m.size]] (property). Aur object key se dhundhte waqt naya ek-jaisa object dena — reference wahi hona chahiye.`],
  quiz:[
    {q:`Map aur plain object me teen bade fark batao.`, a:`(1) Map ki keys **kisi bhi type** ki ho sakti hain, object ki sirf string/Symbol. (2) Map me [[size]] seedha milta hai. (3) Map insertion order poori tarah yaad rakhta hai aur inherited keys se takraata nahi.`},
    {q:`Map ko JSON me kaise bhejoge?`, a:`[[JSON.stringify(m)]] [[\"{}\"]] deta hai, to pehle [[Object.fromEntries(m)]] (agar keys strings hain) ya [[[...m]]] (jodon ka array) banao.`}],
  recap:`Map = key-value, key kisi bhi type ki, order yaad, size property. set/get/has/delete/clear; for...of me [key, value]; object se Map aur wapas entries/fromEntries se.`,
  can:[`Map banakar set/get/has/delete aur size ka use kar sakte ho`, `Ginti ya cache ke liye Map use kar sakte ho aur batate ho Map aur object me kab kaun`] },

{ i:7, slug:'set-collection', icon:'layers', title:'Set — unique values, O(1) has(), set operations pattern',
  hook:`Shaadi ki **guest list** me ek naam sirf ek baar likha jata hai. Agar koi \"Sharmaji\" ko do baar likh de to pata chalte hi kaat diya jata hai, kyunki khana ek hi thali ka chahiye. Aur kisi se poochna ho \"Sharmaji list me hain?\" to poori list nahi padhni padti — turant jawab chahiye. **Set** aisi hi list hai: **sirf unique values**, order yaad, aur **\"hai ya nahi\"** ka jawab bahut tez. Isiliye duplicates hatane aur membership check ke liye Set sabse pehla tool hai.`,
  points:[
    `**Banana:** [[new Set()]] khali, ya kisi iterable se: [[new Set([1, 2, 2, 3])]] → [[{1, 2, 3}]] (duplicate apne aap hat gaye). String se: [[new Set(\"hello\")]] → [[{\"h\",\"e\",\"l\",\"o\"}]].`,
    `**Methods:** [[s.add(v)]] jodta hai (khud ko lautata hai — chain). [[s.has(v)]] true/false. [[s.delete(v)]] ek value hatata hai (true/false deta hai). [[s.clear()]] sab hatata hai. [[s.size]] ginti (property).`,
    `**Uniqueness ka niyam:** SameValueZero se — [[NaN]] sirf ek baar aata hai, [[1]] aur [[\"1\"]] alag hain. **Objects reference se**: do ek-jaise dikhne wale [[{ a: 1 }]] alag-alag items maane jate hain, kyunki dono alag objects hain.`,
    `**Order aur ghumana:** values **jodne ke order** me ghoomti hain. [[for (const v of s)]], [[s.forEach(v => ...)]] (callback me value aur dobara value — Map se milta-julta), [[s.values()]] aur [[s.keys()]] ek hi cheez hain, [[s.entries()]] [[[v, v]]] jode deta hai. Set me **index nahi** hota ([[s[0]]] nahi chalta); array chahiye to [[[...s]]].`,
    `**Duplicates hatana:** [[const unique = [...new Set(arr)];]] — ek line, tez, aur numbers/strings par bharosemand. Objects ke array me unique-by-id chahiye to Map ya [[filter]] + [[Set]] ke ids use karo.`,
    `**Tez membership check:** [[s.has(x)]] **lagbhag O(1)** hota hai (data kitna bhi ho), jabki array ka [[includes]]/[[indexOf]] poora array dekhta hai (**O(n)**). 1 lakh items me hazaron baar \"hai ya nahi\" poochna ho to pehle array ko Set me badlo.`,
    `**Set operations:** (**Union**) [[new Set([...a, ...b])]]. (**Intersection** — dono me) [[new Set([...a].filter(x => b.has(x)))]]. (**Difference** — a me hai b me nahi) [[new Set([...a].filter(x => !b.has(x)))]]. Naye engines me built-in [[a.union(b)]], [[a.intersection(b)]], [[a.difference(b)]], [[a.isSubsetOf(b)]] bhi aa gaye hain (ES2025) — support **verify karo**, warna upar wale tareeke chalte hain.`,
    `**Real use:** unique tags/categories, \"pehle dekha ja chuka\" (visited) track karna, form me selected options, duplicates dhundhna ([[new Set(arr).size !== arr.length]]), permissions ka check, aur algorithm problems me. Object ke andar-ka-andar (nested) membership ke liye [[WeakSet]] agle-agle topic me.`],
  code:{demo:false, src:`const s = new Set([1, 2, 2, 3, NaN, NaN]);
console.log(s);                       // Set(4) { 1, 2, 3, NaN }
console.log(s.size);                  // 4
s.add(4).add(1);                      // 1 pehle se hai, dobara nahi judega
console.log([...s]);                  // [1, 2, 3, NaN, 4]
console.log(s.has(3), s.has(99));     // true false
s.delete(2);
console.log(s.size);                  // 4

// duplicates hatana
console.log([...new Set(["chai", "samosa", "chai"])]); // ["chai", "samosa"]

// objects: reference se alag
const o1 = { a: 1 };
console.log(new Set([o1, o1, { a: 1 }]).size);          // 2  (o1 ek baar, naya {a:1} alag)

// set operations
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5]);
console.log([...new Set([...a, ...b])]);                // union: [1, 2, 3, 4, 5]
console.log([...a].filter(x => b.has(x)));              // intersection: [3, 4]
console.log([...a].filter(x => !b.has(x)));             // difference: [1, 2]

// duplicate hai kya?
const list = [4, 7, 4];
console.log(new Set(list).size !== list.length);        // true`, note:`**Set = unique + tez has().** Array ko Set me badlo (duplicates gaye, search tez), phir [[[...set]]] se wapas array.`},
  mistakes:[
    `Set me index se value lena ([[s[0]]]) ya [[s.length]] likhna. Set me index nahi hota aur ginti [[s.size]] hai. Array chahiye to [[[...s]]] ya [[Array.from(s)]].`,
    `Objects ke array se [[new Set(users)]] karke sochna ki ek jaise (same data wale) objects duplicate maane jayenge. Objects reference se alag hote hain — unique-by-id ke liye id ka Set ya Map banao.`],
  quiz:[
    {q:`Array ke duplicates ek line me kaise hataoge?`, a:`[[[...new Set(arr)]]] — Set duplicates hata deta hai aur spread use wapas array bana deta hai.`},
    {q:`Bade data me [[array.includes(x)]] ki jagah [[set.has(x)]] kyun behtar hai?`, a:`[[includes]] poora array ghoom kar dhundhta hai (O(n)); [[Set.has]] lagbhag turant (O(1)) jawab deta hai. Baar-baar search ho to bahut tez padta hai.`}],
  recap:`Set = unique values, order yaad, add/has/delete/clear/size. Array se duplicates [...new Set(arr)], tez has(), union/intersection/difference filter se (ya naye built-in methods).`,
  can:[`Duplicates hata aur tez membership check ke liye Set use kar sakte ho`, `Union, intersection aur difference likh sakte ho`] },

{ i:8, slug:'weakmap-weakset', icon:'link', title:'WeakMap, WeakSet — weak references, not enumerable, GC-friendly',
  hook:`Tum kisi **chitthi par sticky note** chipkate ho: \"jawab dena hai\". Jab tak chitthi tumhare paas hai, note bhi hai. Jis din chitthi fenk di, sticky note bhi saath gaya — alag se use dhundhkar hatane ki zaroorat nahi. **WeakMap** aisa hi sticky-note ka register hai: wo kisi **object ke saath extra data jodta hai**, par us object ko **zinda nahi rakhta**. Jab baaki program ko wo object nahi chahiye, to object bhi aur uska jod hua data bhi **apne aap** memory se saaf ho jate hain (garbage collection).`,
  points:[
    `**Memory ki problem:** agar tum normal [[Map]] me object ko key banate ho, to Map us object ko **pakad ke rakhta hai**. Object ki baaki jagah zaroorat khatam ho gayi tab bhi wo memory se nahi jata jab tak Map me hai — ise **memory leak** kehte hain. Lambe chalne wale pages me ye problem badi hoti hai.`,
    `**WeakMap:** key sirf **object** (ya non-registered symbol) ho sakti hai, primitive nahi ([[wm.set(\"x\", 1)]] → TypeError). Key ko Weak (kamzor) tarike se pakadta hai: agar us object ki **aur koi reference nahi bachi**, to garbage collector use (aur WeakMap ki entry) hata sakta hai. Methods sirf: [[get]], [[set]], [[has]], [[delete]].`,
    `**WeakSet:** objects ka set, wahi weak niyam. Methods sirf [[add]], [[has]], [[delete]]. Use: \"is object par ye kaam ho chuka hai?\" ya \"is object ko maine dekh liya\" (visited) yaad rakhna, bina use zinda rakhe.`,
    `**Jo nahi milta (jaan-bujh kar):** [[size]], [[clear()]], [[keys()]], [[values()]], [[entries()]], aur [[for...of]]/[[forEach]] — **kuch nahi**. Kyunki garbage collector kab entry hatayega ye tay nahi hai (kisi bhi waqt ho sakta hai), to ginti ya list dikhana bharosemand hi nahi hoga.`,
    `**Real use 1 — object ke saath chhipa data:** [[const meta = new WeakMap(); meta.set(el, { clicks: 0 });]]. Library kisi bhi object par extra info chipkati hai bina us object ko badle (aur bina leak ke). DOM element ke saath data jodna iska classic udaharan hai.`,
    `**Real use 2 — cache:** kisi bhaari object ka kaam kiya hua nateeja WeakMap me rakho: [[cache.set(obj, result)]]. Jab [[obj]] gayab, cache bhi gayab — alag se saaf karna nahi padta.`,
    `**Real use 3 — private data (purana tareeka):** [[#field]] aane se pehle log private data WeakMap me rakhte the (object → uska private state). Naye code me [[#]] hi use karo; par purane code me ye pattern milega. Aur deepClone jaise algorithms me circular objects pehchane ke liye WeakMap ek \"dekha ho chuka\" naksha banata hai (Shallow vs deep copy wale topic me dekha).`,
    `**Yaad rakhne ki baat:** weak hona garbage collection par chhoda hota hai — tum **dekh nahi sakte** ki entry kab gayi (isliye testing me mushkil). [[WeakRef]] aur [[FinalizationRegistry]] aur bhi advanced hain, jinhe aam application code me lagbhag use nahi karte. Jab tak zaroorat na ho, [[Map]]/[[Set]] hi saaf aur kaafi hain.`],
  code:{demo:false, src:`const meta = new WeakMap();
let node = { tag: "div" };

meta.set(node, { clicks: 0 });
meta.get(node).clicks++;
console.log(meta.get(node));        // { clicks: 1 }
console.log(meta.has(node));        // true
// meta.set("text", 1);             // TypeError: key object honi chahiye

console.log(meta.size);             // undefined   (WeakMap ka size nahi hota)
// for (const x of meta) {}         // TypeError: iterable nahi hai

node = null;                        // ab is object ki koi reference nahi
// garbage collector ab node aur uski entry ko kabhi bhi hata sakta hai

// WeakSet: "ye object dekha ja chuka?"
const seen = new WeakSet();
const a = {};
seen.add(a);
console.log(seen.has(a), seen.has({}));   // true false

// ek jaisa function jo object par kaam sirf ek baar kare
const done = new WeakSet();
function once(obj) {
  if (done.has(obj)) return "pehle ho chuka";
  done.add(obj);
  return "ab kiya";
}
const task = {};
console.log(once(task), once(task));      // "ab kiya" "pehle ho chuka"`, note:`**Weak = zinda nahi rakhta.** Object gaya to uska data bhi gaya; isi wajah se na size, na loop.`},
  mistakes:[
    `WeakMap/WeakSet me string, number jaisi primitive value dalna ya [[size]]/loop ki ummeed karna. Key sirf object hoti hai, aur ginti ya ghumna uska hissa hai hi nahi. Chahiye to [[Map]]/[[Set]].`,
    `WeakMap ko \"hamesha behtar Map\" maan lena. Agar tumhe entries gin-ni, dikhani ya persist (rakhni) hain, to Map/Set hi sahi hain. WeakMap sirf tab jab data **object ki zindagi ke saath bandha** ho.`],
  quiz:[
    {q:`Map aur WeakMap me sabse bada fark kya hai?`, a:`Map apni keys (objects) ko zinda rakhta hai; WeakMap nahi rakhta — object ki baaki reference khatam to uski entry bhi garbage collect ho sakti hai. Isliye WeakMap me size aur iteration nahi hoti.`},
    {q:`WeakMap me [[size]] ya [[forEach]] kyun nahi hai?`, a:`Kyunki garbage collector kab entry hatayega ye tay nahi, to ginti ya list bharosemand nahi hogi. Isliye ye cheezein jaan-bujh kar nahi di gayin.`}],
  recap:`WeakMap/WeakSet object ko zinda nahi rakhte; keys sirf objects; sirf get/set/has/delete (add/has/delete); size aur loop nahi; object ke saath chhipa data, cache aur visited ke liye.`,
  can:[`Samjha sakte ho ki WeakMap memory leak kaise rokta hai`, `Object ke saath data jodne ya visited yaad rakhne ke liye WeakMap/WeakSet laga sakte ho`] },

{ i:9, slug:'proxy-reflect', icon:'shield', title:'Proxy — intercept get/set/has/deleteProperty; Reflect — mirror Proxy ops',
  hook:`Society ke **gate par chowkidaar** baitha hai. Koi bhi andar jaana chahe, pehle chowkidaar register me naam likhta hai, kisi ko rokta hai, aur kabhi ek jaisi sawaal-jawab bhi karta hai. Society (asli object) wahi rehti hai — bas uske saamne ek **darwaza-rakhwala** hai jo har aane-jaane ko **beech me pakadta** hai. **Proxy** JS me yahi chowkidaar hai: kisi object ke saamne ek wrapper jo uski property padhna, likhna, check karna, hatana — sab ko beech me pakad kar apna kaam kar sakta hai. Aur **Reflect** wo seedhi chaabi hai jisse chowkidaar asli kaam wapas object par karwata hai.`,
  points:[
    `**Banana:** [[const p = new Proxy(target, handler);]]. [[target]] asli object, [[handler]] ek object jisme **traps** (pakadne wale functions) hain. Tum ab [[p]] ko use karte ho; jo trap nahi likha, uske liye kaam seedha target par chala jata hai.`,
    `**[[get(target, prop, receiver)]]:** property padhte waqt chalta hai. Yahan default value dena, logging, ya property ke naam par kuch bhi karna mumkin hai. Jo lautaoge wahi padhne wale ko milega.`,
    `**[[set(target, prop, value, receiver)]]:** likhte waqt chalta hai. Yahan **validation** (age number ho), read-only banana ya change-tracking hota hai. Trap ko **[[true]] lautana padta hai** (success); [[false]] lautane par strict mode me TypeError aata hai. Galat value par seedha error fenk sakte ho.`,
    `**Baaki traps:** [[has]] ([[\"x\" in p]]), [[deleteProperty]] ([[delete p.x]]), [[ownKeys]] ([[Object.keys(p)]] — kaun si keys dikhe), [[apply]] (function call), [[construct]] ([[new p()]]), [[getPrototypeOf]], [[defineProperty]] aur kuch. Kul 13 traps hain; zyadatar kaam [[get]]/[[set]] se chalta hai.`,
    `**[[Reflect]]:** ek built-in object jisme har trap ka ek **seedha-saadha mirror function** hai: [[Reflect.get]], [[Reflect.set]], [[Reflect.has]], [[Reflect.deleteProperty]], [[Reflect.ownKeys]]. Trap ke andar [[return Reflect.get(target, prop, receiver);]] likhne se **default behaviour** wahi rehta hai jo bina Proxy ke hota. Ye getters/setters/inheritance ke saath [[this]] ko bhi sahi rakhta hai, isliye [[target[prop]]] ki jagah Reflect behtar hai.`,
    `**Real use:** (1) **Validation** — galat value rokna. (2) **Default values** — missing property par [[0]] ya \"\". (3) **Logging/debug** — kaun si property kab padhi gayi. (4) **Reactivity** — jaise **Vue 3** ka reactive system: property badalte hi UI ko khabar. (5) **Negative array index** ([[arr[-1]]]), (6) read-only views, (7) API client jahan [[api.users.get()]] jaisa dynamic method banta hai.`,
    `**Seemaye aur savdhani:** Proxy ka object **apne target se alag identity** rakhta hai ([[p !== target]]). **Private fields ([[#x]])** proxy ke through seedha nahi padhe ja sakte (TypeError). Performance thodi kam hoti hai, aur Proxy ko polyfill nahi kiya ja sakta. Trap ko language ke **invariants** (jaise frozen property ka value badalna) todne nahi diya jata. Aam roz ke code me kam hi lagta hai — framework/library ke andar zyada milta hai.`,
    `**Band karne wala Proxy:** [[Proxy.revocable(target, handler)]] ek proxy aur ek [[revoke()]] function deta hai; [[revoke()]] ke baad proxy par har kaam TypeError deta hai. Temporary access dene ke liye kaam aata hai.`],
  code:{demo:false, src:`const user = { name: "Asha", age: 21 };

const guarded = new Proxy(user, {
  get(target, prop, receiver) {
    console.log("padha:", String(prop));
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (prop === "age" && (typeof value !== "number" || value < 0)) {
      throw new TypeError("age sahi number hona chahiye");
    }
    return Reflect.set(target, prop, value, receiver);   // true lautata hai
  },
  has(target, prop) {
    return !String(prop).startsWith("_") && Reflect.has(target, prop);
  },
});

guarded.name;                       // log: padha: name
guarded.age = 22;
console.log(user.age);              // 22  (asli object me badla)
// guarded.age = -5;                // TypeError: age sahi number hona chahiye
console.log("name" in guarded);     // true

// default value: missing key par 0
const counts = new Proxy({}, { get: (t, p) => (p in t ? t[p] : 0) });
counts.chai++;
counts.chai++;
console.log(counts.chai, counts.samosa);   // 2 0

// negative index wala array
const wrap = arr => new Proxy(arr, {
  get(t, p, r) {
    const i = Number(p);
    return Number.isInteger(i) && i < 0 ? t[t.length + i] : Reflect.get(t, p, r);
  },
});
console.log(wrap([10, 20, 30])[-1]);       // 30`, note:`**Proxy = chowkidaar; trap = chowkidaar ka kaam; Reflect = asli kaam wapas object par karwana.**`},
  mistakes:[
    `[[set]] trap se kuch [[return]] na karna. Strict mode me falsy return par TypeError aata hai. Hamesha [[return Reflect.set(...)]] ya [[return true]].`,
    `Proxy ko asli object samajhna: [[proxy === target]] [[false]] hai, aur class ke [[#private]] fields wale object ko proxy me lapetne par error aata hai. Dono ko ek hi object maanke tulna ya private fields use mat karo.`],
  quiz:[
    {q:`Proxy ke [[get]] aur [[set]] trap me kya fark hai?`, a:`[[get]] property **padhne** par chalta hai (aur jo lautao wahi milta hai); [[set]] property **likhne** par chalta hai (validation yahin hoti hai) aur [[true]] lautana padta hai.`},
    {q:`Trap ke andar [[Reflect]] kyun use karte hain?`, a:`Reflect asli default behaviour ka seedha tareeka hai ([[Reflect.get/set/...]]). Isse bina badlav ke kaam wahi rehta hai jo Proxy ke bina hota, aur getters/setters me [[this]] bhi sahi chalta hai.`}],
  recap:`Proxy(target, handler) object ke get/set/has/delete jaise kaamon ko beech me pakadta hai; Reflect default kaam wapas karwata hai; validation, defaults, logging aur reactivity me kaam aata hai; identity alag aur private fields par savdhani.`,
  can:[`Proxy se validation, default value ya logging wala wrapper likh sakte ho`, `Reflect ka sahi use karke trap me default behaviour bacha sakte ho`] },
];
