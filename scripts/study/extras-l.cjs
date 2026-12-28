// Extra depth for Stage 1.3 · Chapter 3 (ES6+ Modern JavaScript) · topics 7-13 (keyed by slug)
module.exports = {
'set-collection': {
  deep:[
   ['Set andar se: hash aur "ek hi baar"', `Set bhi Map ki tarah hash table par bana hai: value ka hash nikalkar jaldi dhundh leta hai, isliye [[has]], [[add]], [[delete]] lagbhag O(1). Tulna **SameValueZero** se: [[NaN]] ek hi baar, [[+0]] aur [[-0]] ek hi, [[1]] aur [[\"1\"]] alag. Objects reference se, to do ek-jaise dikhne wale objects alag-alag items hain. Order jodne ke order me rehta hai; jo value pehle se hai use dobara [[add]] karne par uski jagah nahi badalti.`],
   ['Set operations aur naye built-in methods', `Teeno aam operations array+Set se likhe jate hain: **union** [[new Set([...a, ...b])]], **intersection** [[[...a].filter(x => b.has(x))]], **difference** [[[...a].filter(x => !b.has(x))]]. Naye engines me inke seedhe methods aa gaye ([[union]], [[intersection]], [[difference]], [[symmetricDifference]], [[isSubsetOf]], [[isSupersetOf]], [[isDisjointFrom]]) — ye ES2025 hain, Chrome 122+, Safari 17+, Node 22+; purane environment me **verify karo**, warna upar wale tareeke use karo. Dhyan: [[filter]] me [[b.has]] lagao (Set), [[b.includes]] (array) nahi — warna O(n²) ho jata hai.`],
   ['Real project me', `**Unique tags/categories** ([[new Set(posts.flatMap(p => p.tags))]]), **visited** tracking (graph/DFS, \"ye page maine dekh liya\"), **selected items** (checkbox ids ka Set — add/delete toggle tez), **duplicate detection**, **permissions** ([[perms.has(\"admin\")]]), **stopwords** jaisi lookup lists. Ek mazedaar pattern: bade array ka baar-baar [[includes]] ho raha ho to [[const allowed = new Set(list)]] banao — hazaron checks ke baad page ka dheemapan gayab. **Objects ke unique-by-id** ke liye [[Map]] banao: [[[...new Map(items.map(i => [i.id, i])).values()]]] (aakhri duplicate rakhta hai).`]],
  compare:{title:'Set vs Array vs Map', head:['','Set','Array','Map'], rows:[
   ['Kya rakhta hai','Unique values','Koi bhi, duplicate bhi','Key → value jode'],
   ['Index se access','Nahi','Haan','Nahi (key se)'],
   ['"Hai ya nahi"','[[has]] — tez','[[includes]] — dheema','[[has]] — tez (key par)'],
   ['Order','Jodne ka','Index ka','Jodne ka'],
   ['Kab lagao','Unique + membership','Order wali list, index chahiye','Key se value dhundhna']]},
  before:[['array-search','Array me includes (O(n)); Set me has (O(1)).'],['array-filter','Union/intersection filter se likhe jate hain.'],['iterators-iterables','Set iterable hai.'],['array-slice-spread-copy','Spread se Set ko array banana.']],
  after:[['weakmap-weakset','WeakSet: objects ka set jo unhe zinda nahi rakhta.'],['proxy-reflect','Aur ek taqatwar object-tool.'],['object-hasown','Property check ka surakshit tareeka.'],['promise-combinators','Request/ids ki duplicates ko Set se rokna.']] },

'weakmap-weakset': {
  deep:[
   ['Garbage collection aur "weak" ka matlab', `JS me memory **garbage collector (GC)** sambhalta hai: jo object ko koi bhi **pakde hue (strongly reference)** nahi hai, use GC kabhi bhi hata sakta hai. Normal Map/Set apne keys/values ko **strongly** pakadte hain, to ek baar Map me gaya object tab tak zinda hai jab tak Map me hai. **WeakMap** keys ko **weakly** pakadta hai: sirf WeakMap ki wajah se object zinda nahi rehta. Isiliye entries kab gayab hongi ye **tay nahi** hai, aur isliye size/iteration nahi di gayi — tum \"gayab hone\" ko dekh hi nahi sakte.`],
   ['Kab lagao, kab nahi', `**Lagao:** jab data **kisi object ki zindagi se bandha** ho (DOM element ka metadata, object par computed cache, \"is object par kaam ho chuka\"), aur tum object ko hi hata do to data apne aap jaye. **Mat lagao:** jab tumhe entries ginni, dikhani, serialize ya persist karni hain — tab Map/Set. Aur key sirf objects (ya non-registered symbols) ho sakti hain; primitive nahi. Application code me bahut kam jagah chahiye hota hai; zyadatar libraries/frameworks ke andar dikhta hai. Jab tak memory-leak ki sach me problem na ho, simple Map/Set hi saaf hai.`],
   ['Real project me', `**DOM element → state** (carousel ka current slide, tooltip ka timer) — element hata to state gayi. **Memoization by object** ([[cache.get(user)]]) jab user objects aate-jate rehte hain. **Private data (purana pattern)** class se pehle. **Circular reference tracking** deep-clone/serializer me ([[seen = new WeakMap()]]) jaisa Shallow vs deep copy topic me dekha. Aur **WeakRef/FinalizationRegistry** isi parivar ke advanced tools hain: object ko weak tareeke se pakadne aur uske jaane ka notification lene ke liye — par unka use chhodo (GC ka samay tay nahi hota).`]],
  compare:{title:'Map/Set vs WeakMap/WeakSet', head:['','Map / Set','WeakMap / WeakSet'], rows:[
   ['Key/value type','Kuch bhi','Sirf object (ya non-registered symbol)'],
   ['Object ko zinda rakhta hai?','Haan (strong)','Nahi (weak)'],
   ['[[size]], [[clear()]]','Haan','Nahi'],
   ['Loop / [[keys()]] / [[forEach]]','Haan','Nahi'],
   ['Kab lagao','Entries ginni/dikhani/save karni ho','Data object ki zindagi se bandha ho']]},
  before:[['map-collection','Map ke strong-reference wale rule se farak.'],['set-collection','Set se WeakSet ka farak.'],['private-fields-getters-setters','Private data ke purane WeakMap pattern vs #field.'],['shallow-vs-deep-copy','deepClone me seen WeakMap.']],
  after:[['proxy-reflect','Object-tools ka agla taqatwar hissa.'],['practice-classes-modules-destructuring','Practice me private data ka naya tareeka.'],['attributes-dataset','Element ke saath data jodna WeakMap se.']] },

'proxy-reflect': {
  deep:[
   ['Traps ki poori soch', `Proxy ka handler wo object hai jisme **traps** ke naam ke methods rakhe jate hain; JS har operation ke liye dekhta hai ki handler me us naam ka trap hai ya nahi. Mukhya: [[get]] (property padhna), [[set]] (likhna), [[has]] ([[in]]), [[deleteProperty]] ([[delete]]), [[ownKeys]] ([[Object.keys]] aur loops), [[getOwnPropertyDescriptor]], [[defineProperty]], [[apply]] (function call), [[construct]] ([[new]]), [[getPrototypeOf]], [[setPrototypeOf]], [[isExtensible]], [[preventExtensions]]. Jo trap nahi likha, uska kaam seedha target par ho jata hai. **Invariants:** language kuch niyam todne nahi deti — jaise non-configurable, non-writable property ka [[get]] trap alag value nahi lauta sakta (TypeError).`],
   ['Reflect kyun, aur receiver kya hai', `[[Reflect]] ke methods ([[Reflect.get/set/has/deleteProperty/ownKeys/apply/construct]]) har trap ke **sahi default** hain aur success par [[true]]/[[false]] lautate hain (set/delete me), jabki seedha [[target[prop] = v]] likhna kabhi-kabhi error fenkta hai. [[receiver]] wo object hai jis par asal me kaam bulaya gaya (aksar proxy khud). Agar target ki property ek **getter** hai jo [[this]] use karta hai, to [[Reflect.get(target, prop, receiver)]] [[this]] ko **proxy** banata hai (jo sahi hai); bina receiver ke [[this]] seedha target ho jata hai aur proxy ke andar ke traps chhoot jate hain. Isliye trap me default ke liye Reflect hi likho.`],
   ['Real project aur sachchai', `**Reactivity:** Vue 3 [[reactive(obj)]] ek Proxy lautata hai; [[get]] me wo \"kaun is property par nirbhar hai\" note karta hai aur [[set]] me un sab ko dobara chalata hai. **Validation/defaults/logging** (code me dekha). **API clients:** [[api.users.list()]] jaisa dynamic chain jahan [[users]], [[list]] koi pehle se likhi property nahi. **Read-only view** ([[set]] aur [[deleteProperty]] me error). **Sachchai:** Proxy dheema hota hai (har access par ek function), debugging mushkil, aur bahut zyada \"jaadu\" padhne walon ko confuse karta hai. Jab simple getter/setter ya function se kaam chale, wahi lagao.`]],
  compare:{title:'Object ko pakadne ke tareeke', head:['','Getter/setter (class/object)','Object.defineProperty','Proxy'], rows:[
   ['Kitni properties par','Ek-ek jo tum likho','Ek-ek','**Saari** (aur jo abhi bani hi nahi)'],
   ['Naye keys jodna/hatana pakadta?','Nahi','Nahi','Haan ([[set]]/[[deleteProperty]])'],
   ['Array/function/[[in]] pakad sakta?','Nahi','Nahi','Haan ([[has]], [[apply]], ...)'],
   ['Speed','Tez','Tez','Dheema (har access par trap)'],
   ['Kab lagao','Seedha, chhoti zaroorat','Purane libraries (Vue 2)','Reactivity, validation, dynamic APIs']]},
  before:[['objects-literal-dot-bracket','Object ki properties padhna-likhna — Proxy inhi ko pakadta hai.'],['object-assign-freeze-create','Freeze vs Proxy ka read-only.'],['private-fields-getters-setters','Getter/setter aur Proxy ka farak.'],['symbols','Well-known symbols aur Proxy ke special keys.']],
  after:[['logical-assignment','Ab chhote, saaf operators ki taraf.'],['practice-classes-modules-destructuring','Practice me sab kuch jodna.'],['prototype-chain','Prototype chain aur Proxy ka getPrototypeOf trap.'],['why-react','Reactivity ka concept (Vue/Svelte ke Proxy-jaise) samajhna.']] },

'logical-assignment': {
  deep:[
   ['Short-circuit ka asli matlab (a = a || b se fark)', `[[a ||= b]] ko samjho [[a || (a = b)]]: agar [[a]] truthy hai to [[b]] **calculate hi nahi hota** aur [[a]] me kuch **likha bhi nahi jata**. Jabki [[a = a || b]] me [[a]] hamesha dobara assign hota hai (value same ho tab bhi). Ye farak tab dikhta hai jab [[a]] ek **setter wali property** ho, ya [[b]] ek **mehnga function call** ho ([[cache[k] ??= heavy(k)]] me [[heavy]] tabhi chalega jab cache khali ho), ya object **frozen/read-only** ho. Teeno ke liye yehi niyam: shart fail to RHS bhi nahi chalta.`],
   ['Teeno me chunav ka jhol', `Sawal ye poochho: \"kab main maanun ki value **missing** hai?\" — **Sirf null/undefined** par to [[??=]] (config, numbers, flags, khali text jahan valid ho). **Har falsy par** (khali string, 0, false bhi \"khali\" ho) to [[||=]] (jaise user ka display-naam khali ho to Guest). **Value ho tabhi kuch karna** ho to [[&&=]] (trim, uppercase, format). Zyadatar bugs [[||=]] ki jagah [[??=]] na likhne se aate hain, kyunki 0 ya \"\" asli data hota hai.`],
   ['Real project me', `**Config defaults:** [[options.timeout ??= 5000]]. **Memoization:** [[cache[key] ??= compute(key)]]. **Lazy init:** [[this.#conn ??= connect()]] (connection tabhi banao jab zaroorat ho — class me private field ke saath bahut aam). **Form cleaning:** [[data.email &&= data.email.trim().toLowerCase()]]. **Fallback label:** [[item.title ||= \"Untitled\"]]. Browser/Node: ES2021 — purane environment me bundler/Babel [[a || (a = b)]] me badal deta hai. Dhyan: ek hi line me kai logical assignments bhar kar padhna mushkil mat banao.`]],
  compare:{title:'Teeno logical assignment operators', head:['','[[||=]]','[[??=]]','[[&&=]]'], rows:[
   ['Assign kab','[[a]] falsy ho','[[a]] null/undefined ho','[[a]] truthy ho'],
   ['Barabar hai','[[a || (a = b)]]','[[a ?? (a = b)]]','[[a && (a = b)]]'],
   ['[[a = 0]] par','Badla ([[b]])','Nahi badla (0)','Nahi badla (0)'],
   ['[[a = \"x\"]] par','Nahi badla','Nahi badla','Badla ([[b]])'],
   ['Tipical kaam','Khali ko default','Missing ko default','Hone par badlo/format']]},
  before:[['optional-chaining-nullish-deep-access','?? aur || ka farak yahin se.'],['operators','Logical operators aur short-circuit.'],['falsy-values','Kaun se values falsy hain.'],['destructuring','Destructuring defaults se tulna.']],
  after:[['numeric-separators','Ek aur chhota, par kaam ka syntax.'],['object-hasown','Object property check.'],['practice-classes-modules-destructuring','Practice me ??, getters aur Map ke saath.'],['promises','Lazy init aur cache me Promise ke saath.']] },

'numeric-separators': {
  deep:[
   ['Compile-time par underscore hat jata hai', `Numeric separator sirf **lexer (code padhne wale hissa)** ko batata hai ki ye number ka hi hissa hai; value banate waqt underscores hata diye jate hain. Isliye [[1_000]] aur [[1000]] **bilkul ek hi number** hain, runtime par koi alag \"type\" nahi. Ye BigInt, hex, octal, binary aur exponent ke andar bhi chalta hai. Parsing functions ([[Number()]], [[parseInt]], [[parseFloat]], [[JSON.parse]]) is syntax ko nahi jante, kyunki wo **runtime par string** se kaam karte hain — wahan underscore number ka hissa nahi hai.`],
   ['Display vs source-code readability', `Source-code me [[1_00_000]] likhna sirf developer ke padhne ke liye hai. User ko screen par dikhana ho to [[toLocaleString]] ya [[Intl.NumberFormat]] lagao: [[new Intl.NumberFormat(\"en-IN\").format(1234567)]] → [[\"12,34,567\"]]. Currency ke liye [[new Intl.NumberFormat(\"en-IN\", { style: \"currency\", currency: \"INR\" }).format(1234567)]] → [[\"₹12,34,567.00\"]]. Isse tumhara UI user ki bhasha/rivaaz ke hisaab se sahi chalega, aur code me tum apne hisaab se saaf likhoge.`],
   ['Real project me', `**Time constants:** [[const MINUTE = 60_000; const DAY = 86_400_000;]]. **Limits:** [[const MAX_UPLOAD = 5_242_880;]] (5 MB). **Paise/gst tests:** [[100_000]]. **Bit masks aur colors:** [[0b0000_1111]], [[0xFF_88_00]] (RGB bytes alag-alag). **Tests:** bade numbers ke test data. Ek tip: bahut bade number ho (> 2⁵³) to BigInt ([[n]] suffix) lagao varna precision jata hai ([[Number.MAX_SAFE_INTEGER]] = [[9_007_199_254_740_991]]) — separators dono me chalte hain. Linter ya Prettier me [[numeric-separators-style]] jaise rules se team ek hi grouping rakh sakti hai.`]],
  compare:{title:'Number likhne ke tareeke', head:['','Plain','Underscore separator','Calculation'], rows:[
   ['Udaharan','[[86400000]]','[[86_400_000]]','[[24 * 60 * 60 * 1000]]'],
   ['Padhne me','Mushkil','Saaf','Saaf (par kai operations)'],
   ['Runtime kaam','Koi nahi','Koi nahi (value same)','Ek multiplication'],
   ['Kab lagao','Chhote numbers','Bade constants, limits','Jab arth samjhana ho (jaise ek din ke ms)']]},
  before:[['numbers','Numbers aur BigInt ki baat pehle.'],['primitive-types','Number aur BigInt primitives.'],['math','Calculations; ab padhne me aasaan literals.']],
  after:[['object-hasown','Ek aur chhota, kaam ka feature.'],['practice-classes-modules-destructuring','Practice me sab ES6+ jodna.'],['event-loop','Timeouts ([[setTimeout(fn, 1_500)]]) me bhi kaam aata hai.']] },

'object-hasown': {
  deep:[
   ['Own, inherited aur "enumerable" ki gutthi', `Property teen tarah ki baat se alag ho sakti hai: **own** (object ki apni) ya **inherited** (prototype ki), aur **enumerable** (loops/keys me dikhne wali) ya nahi. [[Object.hasOwn]] **own** check karta hai, chahe enumerable ho ya nahi ([[Object.hasOwn([], \"length\")]] → [[true]], par [[length]] enumerable nahi hai). [[Object.keys]] **own + enumerable** string keys deta hai. [[in]] **own + inherited** dono dhundhta hai. [[for...in]] **enumerable (own + inherited)** string keys par chalta hai. Ye chaaro alag-alag sawal poochte hain, isliye sahi chuno.`],
   ['hasOwnProperty ki asli dikkat aur hal', `[[obj.hasOwnProperty(k)]] me method **obj ke through** bulaya jata hai, to (a) agar obj ka prototype [[null]] hai to method hi nahi milta, (b) agar obj ki apni key [[hasOwnProperty]] hai (user ke JSON me aa sakti hai) to wo asli method ko **dhak leti** hai. Ye security-bug ki kism ka jhol bhi hai: bahar se aaya data kisi function ko todne ke liye key ka naam isi tarah rakh sakta hai. Purana hal [[Object.prototype.hasOwnProperty.call(obj, k)]] tha. ESLint ka [[no-prototype-builtins]] rule isi par warn karta hai — ab [[Object.hasOwn]] ek line me wahi deta hai.`],
   ['Real project me', `**Dictionary check:** [[if (Object.hasOwn(counts, word)) counts[word]++]]. **JSON/user-input par:** bahar ke object me key hai ya nahi. **Merge/clone helpers:** sirf apni keys copy karna. **Config:** \"key di gayi hai ya nahi\" aur \"value undefined hai\" ka farak (jaise [[{ retries: undefined }]] vs missing). **[[for...in]] filter:** [[if (!Object.hasOwn(obj, k)) continue]]. Naye code me bahut jagah [[Object.keys/entries]] ya [[Map]] zyada saaf hote hain. Support: Chrome 93+, Firefox 92+, Safari 15.4+, Node 16.9+ — purane environment me polyfill/bundler.`]],
  compare:{title:'Key check ke tareeke', head:['','[[key in obj]]','[[Object.hasOwn(obj, key)]]','[[obj.hasOwnProperty(key)]]','[[obj.key !== undefined]]'], rows:[
   ['Inherited ginta hai?','Haan','Nahi','Nahi','Haan (value se)'],
   ['Key hai par value undefined','[[true]]','[[true]]','[[true]]','[[false]]'],
   ['[[Object.create(null)]] par','Chalta hai','Chalta hai','TypeError','Chalta hai'],
   ['Key ka naam hi [[hasOwnProperty]]','Chalta hai','Chalta hai','Toot sakta hai','Chalta hai'],
   ['Aaj ka tareeka','Jab virasat bhi ginni ho','Sirf apni key ke liye','Purana (bachna)','Jab \"value hai\" poochni ho']]},
  before:[['objects-literal-dot-bracket','[[in]] aur key check ki shuruaat.'],['object-keys-values-entries','Own enumerable keys.'],['object-assign-freeze-create','Object.create aur prototype ki jhalak.'],['optional-chaining','Missing key par safe access.']],
  after:[['practice-classes-modules-destructuring','Practice me sab ES6+ saath me.'],['prototype-chain','Prototype chain: own vs inherited ki poori kahani.']] },

'practice-classes-modules-destructuring': {
  deep:[
   ['Rewrite karne ka sahi tareeka: chhote kadam', `Purane code ko ek baar me badalna sabse badi galti hai. Behtar: **ek kadam, ek test**. Pehle [[var → const/let]], output check. Phir function-constructor → class, output check. Phir destructuring/defaults, output check. Ye refactoring ka asli niyam hai: **behaviour wahi, structure naya**, aur har kadam ke baad purane output se milan (ya automated test). Git me har kadam ek alag commit rakho — kuch toote to peechhe lautna aasaan hoga.`],
   ['Kab class, kab sirf functions/objects', `Har cheez ko class banana zaroori nahi. Class tab achha lagta hai jab **data + us par chalne wale kaam** ek saath ho aur **kai instances** banane ho (Cart, Account, User). Sirf ek-do helper functions ho to plain functions + module kaafi hain. Aajkal JS community me functional style (plain objects + functions + modules) bahut chalta hai; class ka use state ke saath bhi mix ho jata hai. Dhyan rakho ki **module khud ek singleton** ban sakta hai (ek hi instance sab share karein), to ek-instance wali cheezon ke liye class zaroori nahi.`],
   ['Aage kya karein', `Is practice ko aur aage badhao: [[remove(name)]], [[clear()]], coupon logic, aur **tests** likho ([[console.assert]] ya baad me Vitest). Phir cart ko do modules me todo (cart.js, format.js — [[toLocaleString(\"en-IN\")]] se rupaye ka format), aur [[main.js]] me import karo. Bonus: [[Set]] se unique categories, [[Symbol.toPrimitive]] se [[+cart]] total de, [[WeakMap]] se cart ko user se jodo, aur [[??=]] se lazy-cache banao. Jab ye sab bina dekhe likh sako, tab tumhara ES6+ pakka ho gaya.`]],
  compare:{title:'Purana vs naya (is practice me)', head:['','Purana','Naya'], rows:[
   ['Variables','[[var]]','[[const]] / [[let]]'],
   ['Object banana','Function + [[prototype]]','[[class]] + [[constructor]]'],
   ['Optional argument','[[opts = opts || {}]]','Destructuring + default parameter'],
   ['Items ka dibba','Array + haath ka loop','[[Map]] + private [[#items]]'],
   ['Total','[[total()]] method + for loop','[[get total]] + [[reduce]]'],
   ['Ghumana','Seedha [[items]] array bahar','Generator iterable ([[for...of]])'],
   ['Alag file','Global variable','[[export default]] / [[import]]']]},
  before:[['classes','Class likhna.'],['private-fields-getters-setters','Private aur getter.'],['es-modules','Module split.'],['destructuring','Destructuring aur defaults.'],['map-collection','Items ka Map.'],['generators','Iterable generator se.']],
  after:[['event-loop','Agla chapter: Event loop, Promises, async/await.'],['prototype-chain','Class ke peeche ka khel aur this.']] },
};
