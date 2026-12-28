// Extra depth for Stage 1.3 · Chapter 2 (Arrays & Objects) · topics 9-17 (keyed by slug)
module.exports = {
'array-some-every': {
  deep:[
   ['Short-circuit aur khali array ka logic', `[[some]] ka matlab \"koi ek pass\" — pehla [[true]] mila to jawab pakka, baaki dekhne ki zaroorat nahi. [[every]] ka matlab \"koi bhi fail nahi\" — pehla [[false]] mila to jawab pakka. Khali array me kuch dekhne ko hai hi nahi: [[some]] ko koi pass-karne wala mila nahi → [[false]]; [[every]] ko koi fail-karne wala mila nahi → [[true]]. Gadit me iska ek niyam hai (De Morgan): [[every(c)]] aur [[!some(x => !c(x))]] hamesha ek jaise answer dete hain.`],
   ['Kab some/every nahi lagana, aur ek suraksha ki baat', `Agar tumhe **match hone wala item** chahiye to [[find]]; **saare matching** items chahiye to [[filter]] — [[some]]/[[every]] sirf haan/na dete hain. Aur permission check me ek khatarnak ghalti: [[required.every(p => userPerms.includes(p))]] me agar [[required]] **khali** ho gaya (bug se) to [[every]] [[true]] deta hai aur user ko access mil jata hai. Aise security-wale checks me pehle [[required.length > 0]] ya default-deny ka tareeka rakho.`],
   ['Real project me', `Form: [[fields.every(f => f.valid)]] se submit button enable karo. Cart: [[cart.some(i => i.outOfStock)]] se warning dikhao. Todos: [[todos.every(t => t.done)]] se \"sab ho gaya\" message. Gaming: [[board.some(row => row.every(c => c === \"X\"))]] — kisi row ke sab cells X hain? (nested use). Aur array me duplicate hai ya nahi: [[arr.some((x, i) => arr.indexOf(x) !== i)]].`]],
  compare:{title:'some / every / includes / find / filter().length', head:['','some','every','includes','find'], rows:[
   ['Sawal','Koi ek pass?','Sab pass?','Ye value hai?','Pehla matching kaun?'],
   ['Lautata hai','true / false','true / false','true / false','Item ya undefined'],
   ['Khali array par','[[false]]','[[true]]','[[false]]','[[undefined]]'],
   ['Short-circuit','Haan','Haan','Haan','Haan']]},
  before:[['array-search','find/includes ne item/value dhundha; some/every sirf haan/na dete hain.'],['conditionals','Shart ka true/false hona — wahi cheez, array par lagayi.'],['array-filter','filter se length check karne se behtar some.']],
  after:[['array-flat-flatmap','Nested data par some/every ke saath flat bhi jodte hain.'],['array-sorting','Sorted check: [[arr.every((x, i) => i === 0 || arr[i - 1] <= x)]].'],['practice-implement-map-filter-reduce','Bonus: mySome, myEvery khud likhna.']] },

'array-flat-flatmap': {
  deep:[
   ['Depth ko kaise sochte hain', `Nested array ko ek **inverted tree** samjho: [[[1, [2, [3]]]]] me [[1]] level 0 par, [[2]] level 1 par, [[3]] level 2 par. [[flat(1)]] ek level ke arrays kholta hai (to [[2]] bahar aata hai, par [[[3]]] abhi bhi andar), [[flat(2)]] do level. [[flat()]] sparse arrays ke **holes bhi hata deta hai** — ek chhupa hua side-effect, jo kai baar kaam aata hai. Aur strings flat nahi hoti: [[[\"ab\"].flat()]] → [[[\"ab\"]]] (string kai akshar ka array nahi maana jata).`],
   ['flatMap ka 0 / 1 / zyada trick', `[[flatMap]] ka callback jo array lautaye uska har item result me aata hai. **Khali array = item hat gaya**, **ek item ka array = wahi item**, **kai items ka array = ek ke kai**. Isse \"filter + map\" ek hi pass me ho jata hai: [[nums.flatMap(n => n > 0 ? [Math.sqrt(n)] : [])]]. Ek ke do banane ke liye: [[words.flatMap(w => [w, w.toUpperCase()])]]. [[filter().map()]] zyada saaf padhta hai, par [[flatMap]] tab jeet-ta hai jab filter ki shart aur map ka kaam ek hi calculation par depend karte hain (dobara calculate nahi karna padta).`],
   ['Real project me', `Orders ke items: [[orders.flatMap(o => o.items)]]. Saare posts ke tags, aur unique: [[[...new Set(posts.flatMap(p => p.tags))]]]. Sentences se words: [[text.split(\".\").flatMap(s => s.trim().split(\" \"))]]. Grid ko seedha karna: [[grid.flat()]] (2D se 1D). Ek bareeq baat: **JSON jaisa bahut gehra** data (kitna gehra pata na ho) flatten karna ho to [[flat(Infinity)]], par agar object-nesting hai (array nahi) to recursion likhna padega — [[flat]] sirf arrays par chalta hai.`]],
  compare:{title:'flat vs flatMap vs map vs reduce+concat', head:['','flat','flatMap','map','reduce + concat'], rows:[
   ['Kya karta hai','Sirf kholta hai','Badalta + 1 level kholta hai','Sirf badalta hai','Haath se jodta hai'],
   ['Levels','Jitna depth do','Sirf 1','0','1 (concat ke hisaab se)'],
   ['Naya array','Haan','Haan','Haan','Haan'],
   ['Padhne me','Saaf','Saaf','Saaf','Lamba, purana']]},
  before:[['array-map','flatMap = map + flat(1).'],['array-creation','Array of arrays banana (jaise 2D grid).'],['array-slice-spread-copy','Spread se arrays jodne ka purana tareeka — flat uska bada bhai.']],
  after:[['array-slice-spread-copy','Ab nested arrays seedhe karke copy aur slice.'],['array-sorting','Flatten karke sort karna.'],['set-collection','Set se flatten ke baad unique.']] },

'array-slice-spread-copy': {
  deep:[
   ['slice ki seemaye aur chhote niyam', `[[slice(start, end)]] ke dono arguments pehle integer me badle jate hain: [[NaN]] → 0, decimal kat jata hai. Negative ho to [[length + n]] maana jata hai. Agar [[start]] [[end]] se aage nikla to **khali array** milta hai. [[end]] length se bada ho to bhi chal jata hai. [[slice]] strings par bhi chalta hai ([[\"hello\".slice(1, 3)]] → [[\"el\"]]) aur array-likes par bhi ([[Array.prototype.slice.call(arguments)]] purana tareeka tha — ab [[Array.from]] ya spread).`],
   ['Immutable update ka poora cheat sheet', `State ko mutate kiye bina badalne ke paanch pattern: **jodna** — [[[...arr, item]]]; **hatana** — [[arr.filter(x => x.id !== id)]]; **ek item badalna** — [[arr.map(x => x.id === id ? { ...x, done: true } : x)]]; **beech me daalna** — [[[...arr.slice(0, i), item, ...arr.slice(i)]]]; **do item adal-badal** — @@const c = [...arr]; [c[i], c[j]] = [c[j], c[i]];@@. Ye pattern React/Redux ke roz ke kaam hain, aur naye [[toSpliced]]/[[with]] inhe aur chhota bana dete hain.`],
   ['Spread ki limit aur kuch jaal', `Array literal me spread ([[[...big]]]) lakhon items par bhi theek chalta hai. Par **function call me** spread ([[Math.max(...big)]]) bahut bade arrays par \"RangeError: maximum call stack\" de sakta hai kyunki har item ek argument ban jata hai — wahan [[reduce]] ya loop use karo. Copy har baar poora O(n) kaam hai: bahut bade array ko har keystroke par copy karoge to dheema hoga. Aur kabhi nested data ko spread-copy karke chhod dena (aur sochna ki deep copy hai) — ye sabse aam galti hai.`]],
  compare:{title:'slice vs splice vs spread vs concat', head:['','slice','splice','spread [[[...a]]]','concat'], rows:[
   ['Original badalta hai?','Nahi','Haan','Nahi','Nahi'],
   ['Kya deta hai','Tukda (naya array)','Hataye hue items','Naya array','Naya array'],
   ['Kab lagao','Hissa nikalna / copy','Hatana-daalna-badalna (original me)','Copy, jodna, daalna','Arrays jodna (purana style)'],
   ['Negative index','Haan','Haan (start)','Lagu nahi','Lagu nahi']]},
  before:[['array-mutation','splice mutate karta hai, slice nahi — pehle yahi farak dekha tha.'],['array-access','Negative index ka khayal at() se aaya tha; slice me bhi wahi.'],['default-rest-spread','Spread ki shuruaat wahin se.']],
  after:[['array-join-concat-indexof-vs-includes','concat ke saath joda aur join.'],['shallow-vs-deep-copy','Spread ki shallow seema ko poori tarah samjho.'],['spread-rest-in-objects','Wahi spread, objects par.'],['usestate-objects','State ko mutate kiye bina badalna.']] },

'array-join-concat-indexof-vs-includes': {
  deep:[
   ['join andar se', `[[join]] har item par [[toString]] jaisa kaam karta hai, [[null]]/[[undefined]] ko khali string banata hai, aur nested arrays par recursion se join karta hai. Isliye **objects ke array** ka [[join]] [[\"[object Object]\"]] deta hai: [[[{ a: 1 }].join()]] → [[\"[object Object]\"]]. Objects ko text banana ho to pehle [[map]] se unke fields nikalo ya [[JSON.stringify]] lagao. Aur number ko jodte waqt [[[1, 2, 3].join(\"\")]] → [[\"123\"]] (number nahi, string).`],
   ['concat vs spread — bareeq farak', `[[concat]] ke arguments me array ho to wo ek level kholta hai; array-jaise cheez (jaise [[arguments]], NodeList) ko wo array nahi maanta. Spread ke liye cheez **iterable** honi chahiye. Spread beech me kuch bhi daalne ki aazadi deta hai: [[[...a, \"x\", ...b]]]. Do bade arrays ko lagataar jodna ho to dono ka nateeja ek hi hai; padhne me jo saaf lage wohi. (Ek advanced baat [[Symbol.isConcatSpreadable]] hai, jo tay karta hai ki koi object concat me phailega ya nahi — bas naam jaan lo.)`],
   ['includes ya indexOf — kaise chunoge', `**Haan/na** → [[includes]] ([[if (roles.includes(\"admin\"))]]). **Position** → [[indexOf]]. **Negative haan/na** → [[!arr.includes(x)]]. **NaN ho sakta ho** → [[includes]]. **Pehle index se badhkar ek point ke baad dhundhna** → dono ka [[fromIndex]]. **Bade data me baar-baar search** → [[Set]] me daalo ([[set.has(x)]] lagbhag turant). Strings me [[\"hello\".includes(\"ell\")]], [[indexOf]] bhi substring dhundhte hain. Jahan array me **objects** hain wahan [[includes]]/[[indexOf]] kaam nahi karte — [[some]]/[[find]] lagao.`]],
  compare:{title:'includes vs indexOf', head:['','includes','indexOf'], rows:[
   ['Return','[[true]] / [[false]]','Index ya [[-1]]'],
   ['[[NaN]] dhundhna','Milta hai','Nahi milta'],
   ['[[if (...)]] me seedha','Safe','Khatarnak (0 falsy, -1 truthy)'],
   ['Kab lagao','Sirf haan/na','Position chahiye']]},
  before:[['array-search','includes aur indexOf kya karte hain — wo yahin padh chuke ho.'],['strings','split + join ki jodi; includes/indexOf strings par bhi.'],['template-literals','String banane ke dusre tareeke.']],
  after:[['array-sorting','Sort ke baad join se text banana.'],['array-slice-spread-copy','Spread se arrays jodne ka aadhunik tareeka.'],['object-keys-values-entries','Object ki keys ko join se text me badalna.'],['set-collection','Set: includes ka bade data par tez bhai.']] },

'array-sorting': {
  deep:[
   ['Comparator ka contract aur aam galtiyan', `Comparator ko do kaam karne hain: sahi **number** lautana (negative/zero/positive), aur **consistent** rehna (a < b ho to b > a bhi). [[a - b]] numbers ke liye theek hai, par agar kisi item ki value [[undefined]] ya string ho sakti hai to [[NaN]] aa jata hai, aur sort ka kram bigad jata hai. Isliye mixed data ko pehle saaf karo. [[undefined]] values comparator tak pahunchti hi nahi — wo hamesha aakhir me jati hain. Aur boolean ([[a > b]]) lautana galat hai: wo 1 ya 0 deta hai, kabhi -1 nahi.`],
   ['localeCompare aur Intl.Collator', `[[a.localeCompare(b)]] bhasha ke niyam se tulna karta hai (accents, capital/small), par har tulna ke saath locale ka setup dobara karta hai — lakhon items par dheema. Bade array ke liye ek baar [[const coll = new Intl.Collator(\"en\", { numeric: true, sensitivity: \"base\" });]] banao aur [[arr.sort(coll.compare)]] likho. [[sensitivity]]: [[\"base\"]] (a = A = á), [[\"accent\"]], [[\"case\"]], [[\"variant\"]] (sab alag). [[numeric: true]] se \"item2\" < \"item10\". Hindi ya doosri bhasha ke liye locale ([[\"hi\"]]) de sakte ho; kitna sahi order milega wo browser/Node ke ICU data par depend karta hai — **verify karo**.`],
   ['Stable sort, shuffle aur top-N', `**Stable** ka faayda: pehle ek key se sort karo (jaise naam), phir doosri (jaise sheher) — sheher barabar waalon me naam ka order bacha rahega. Par ek hi comparator me do keys likhna ([[a.city.localeCompare(b.city) || ...]]) zyada seedha hai. **Shuffle** ke liye [[sort(() => Math.random() - 0.5)]] mat likho — wo kuch orders ko zyada baar deta hai (biased). Sahi algorithm Fisher-Yates hai: aakhir se shuru karke har item ko apne se pehle ke kisi random item se badlo. **Top-N** (sirf 3 sabse bade) chahiye to poora sort karna zaroori nahi, par chhote arrays me [[sort]] + [[slice(0, 3)]] hi saaf hai.`]],
  compare:{title:'Strings sort karne ke tareeke', head:['Tareeka','Likhna','Fayda','Dikkat'], rows:[
   ['Default','[[arr.sort()]]','Sabse chhota','Code-point order: capital pehle, accent bigad jata hai'],
   ['Ternary','[[(a, b) => a < b ? -1 : a > b ? 1 : 0]]','Bhasha-nirpeksh','Case/accent ka dhyan nahi'],
   ['localeCompare','[[(a, b) => a.localeCompare(b)]]','Insaani order','Bade arrays me dheema'],
   ['Intl.Collator','[[arr.sort(coll.compare)]]','Insaani order + tez','Ek line extra setup']]},
  before:[['array-mutation','sort mutate karta hai — wahan ek jhalak dekhi thi.'],['strings','localeCompare aur string comparison.'],['operators','Comparison operators aur [[||]] ka short-circuit.'],['type-coercion','Default sort ke text-order ka kaaran coercion hai.']],
  after:[['array-join-concat-indexof-vs-includes','Sort karke join se text.'],['object-keys-values-entries','Entries ko value se sort karna.'],['practice-implement-map-filter-reduce','Sort ke baad map/filter chain.'],['iterators-iterables','Iterators aur custom sorts.']] },

'objects-literal-dot-bracket': {
  deep:[
   ['Keys andar se: strings, order aur chhupe jaal', `Object ki keys hamesha **string ya Symbol** hoti hain; number likhoge to wo string ban jati hai ([[{ 1: \"a\" }]] ki key [[\"1\"]]). Jo integer jaisi keys hain wo pehle, chhote se bade; baaki keys banane ke kram me. Object ke paas pehle se bhi kuch **inherited** keys hoti hain: [[\"toString\" in {}]] → [[true]]. Isliye agar tum bina soche user-input ko key banaoge (jaise [[counts[word]++]]) to word [[\"constructor\"]] ya [[\"toString\"]] hone par ajeeb nateeje aa sakte hain — dictionary ke liye [[Object.create(null)]] ya [[Map]] (agle chapter me) behtar hain. [[delete obj.key]] key ko hata deta hai; [[obj.key = undefined]] key rakhta hai par value undefined.`],
   ['Object, array aur Map — kab kaun', `**Object** — ek cheez ke **fixed, naam-wale fields** (user: name, age, email). **Array** — **order wali list** ek jaise items ki. **Map** — jahan keys **dynamic** ya kisi bhi type ki ho aur kai baar jodna-hatana hota ho (ES6+ chapter me). Ek aam design: array of objects — [[users = [{ id, name }, ...]]] — list bhi, har item ke naam-wale fields bhi. Aur jab \"id se turant item\" chahiye ho to us array ko object (lookup table) me badal lo.`],
   ['JSON aur JS object ka rishta', `Server aur frontend ke beech data **JSON** text me chalta hai, jo JS object jaisa dikhta hai par kuch farak hain: JSON me keys **hamesha double quotes** me, trailing comma nahi, function/undefined nahi, comments nahi. [[JSON.stringify(obj)]] object ko text banata hai aur [[JSON.parse(text)]] wapas object. Isiliye API data object ke roop me aata hai aur tum use dot/bracket se padhte ho. (Date jaisi cheezein JSON me string hi ban jati hain — copy wale topic me dekhoge.)`]],
  compare:{title:'Dot vs bracket vs computed key', head:['','Dot [[obj.key]]','Bracket [[obj[\"key\"]]]','Computed [[{ [expr]: v }]]'], rows:[
   ['Kab','Naam pehle se pata, simple','Naam variable me / ajeeb naam','Object banate waqt dynamic key'],
   ['Variable ka naam use?','Nahi ([[obj.k]] = \"k\" naam)','Haan ([[obj[k]]])','Haan ([[{ [k]: 1 }]])'],
   ['Space / hyphen wali key','Nahi chalta','Chalta hai','Chalta hai'],
   ['Padhne me','Sabse saaf','Thoda lamba','Sirf creation me']]},
  before:[['primitive-types','Object ek non-primitive hai; reference se chalta hai.'],['variables-var-let-const','[[const]] object me bhi properties badal sakte ho.'],['optional-chaining','Missing nested key par safe padhna.']],
  after:[['shorthand-properties-methods','Objects ko aur chhota likhna.'],['object-keys-values-entries','Objects ko array ki tarah ghumana.'],['destructuring','Object se values ek line me nikalna.'],['map-collection','Map: keys kisi bhi type ki.']] },

'shorthand-properties-methods': {
  deep:[
   ['Method ke teen tareeke: function, shorthand aur arrow', `[[greet: function () { }]] aur [[greet() { }]] dono ke andar [[this]] us object ko dikhta hai jis par method bulaya gaya ([[user.greet()]]). Shorthand wala method [[new]] ke saath nahi chal sakta aur [[super]] use kar sakta hai — class chapter me kaam aayega. **Arrow** ka apna [[this]] hota hi nahi, wo **bahar ke scope ka [[this]]** utha leta hai, isliye object ke method ke liye arrow galat hai jab tumhe object ka [[this]] chahiye. Par callback ke andar (jaise [[setTimeout]] ya [[map]] ke andar) arrow bahut kaam aata hai, kyunki wo method ka [[this]] bacha leta hai.`],
   ['this kaise tay hota hai (ek jhalak)', `[[this]] ka matlab hai \"function kis ke saath bulaya gaya\". [[user.greet()]] — dot ke baayen wala [[user]] [[this]] banta hai. Par agar method ko alag nikaal liya: [[const g = user.greet; g();]] to ab dot nahi hai, [[this]] kho gaya ([[undefined]] strict mode me ya browser ka global object). Isi wajah se [[button.addEventListener(\"click\", user.greet)]] me bug aata hai. Hal: [[user.greet.bind(user)]] ya wrapper arrow [[() => user.greet()]]. Poori kahani Prototypes, this & OOP chapter me.`],
   ['Real project me', `Service objects: [[const api = { baseUrl, get(path) { ... }, post(path, body) { ... } }]]. Module se multiple cheezein bhejna: [[return { data, loading, error }]] (React hooks me bahut). Config objects me computed keys: [[{ [\"on\" + name]() { } }]]. Reducer ya handler maps: [[const handlers = { add(state, item) { ... }, remove(state, id) { ... } }]]. Aur ek naming-tip: shorthand tab hi use karo jab variable ka naam khud ek achhi key ban sake.`]],
  compare:{title:'Object ke method likhne ke teen tareeke', head:['','[[name: function() {}]]','[[name() {}]]','[[name: () => {}]]'], rows:[
   ['[[this]]','Bulane wala object','Bulane wala object','Bahar ka (object ka nahi)'],
   ['[[new]] ke saath','Chalta hai','Nahi chalta','Nahi chalta'],
   ['[[super]] use','Nahi','Haan','Nahi'],
   ['Kab lagao','Purana code','Object ke methods ke liye default','Callbacks (jahan this bacha ke rakhna ho)']]},
  before:[['objects-literal-dot-bracket','Object banana aur keys padhna; ab usi ko chhota likhna.'],['functions','Function ke teen roop: declaration, expression, arrow.'],['arrow-functions','Arrow ka [[this]] na hona.']],
  after:[['object-keys-values-entries','Shorthand objects ko array me ghumana.'],['destructuring','Shorthand ka ulta: object se nikalna.'],['spread-rest-in-objects','Shorthand + spread se objects banana.'],['this-binding-rules','this ka poora khel aur classes.']] },

'object-keys-values-entries': {
  deep:[
   ['Kya kya nahi aata (aur kaise laaoge)', `[[keys]]/[[values]]/[[entries]] sirf **apni (own), enumerable, string-key** properties dete hain. **Inherited** properties nahi aati (prototype se). **Non-enumerable** (jaise array ka [[length]]) nahi aati. **Symbol keys** nahi aati. Chahiye ho to: [[Object.getOwnPropertyNames(o)]] (non-enumerable string keys bhi), [[Object.getOwnPropertySymbols(o)]] (Symbols), aur [[Reflect.ownKeys(o)]] (sab ek saath). Aur [[for...in]] **inherited** keys bhi laata hai, isliye object loop ke liye [[Object.keys]] ya [[entries]] zyada surakshit hain.`],
   ['Order, speed aur Map', `Teeno har baar ek **naya array** banate hain, isliye bahut bade object par har frame/keystroke me bulaoge to kharcha badhega. Order: integer-jaisi keys chhote se bade, phir baaki keys banane ke kram me. Agar tumhara \"object\" asal me ek **dictionary** hai jisme baar-baar keys judti-hatti hain aur order zaroori hai, to [[Map]] (ES6+ chapter) behtar hai: uska [[size]], [[keys()]], [[entries()]] seedhe iterable hain aur order poori tarah guarantee.`],
   ['Real project me', `**Ginti aur khali check:** [[Object.keys(o).length]]. **Total:** [[Object.values(prices).reduce((s, p) => s + p, 0)]]. **Form ki values array me:** [[Object.values(form)]]. **Table banana object se:** [[Object.entries(stats).map(([label, n]) => ...)]]. **Value se key dhundhna:** [[Object.keys(o).find(k => o[k] === v)]]. **Sabse zyada wali key:** [[Object.entries(counts).sort((a, b) => b[1] - a[1])[0]]]. **Do objects ki keys milana:** [[Object.keys(a).filter(k => k in b)]]. Iske baad jab naya object chahiye ho to [[Object.fromEntries]] (agla-agla topic).`]],
  compare:{title:'Object ki keys ghumane ke tareeke', head:['','for...in','Object.keys','Object.entries','Reflect.ownKeys'], rows:[
   ['Inherited keys','Aati hain','Nahi','Nahi','Nahi'],
   ['Symbol keys','Nahi','Nahi','Nahi','Aati hain'],
   ['Non-enumerable','Nahi','Nahi','Nahi','Aati hain'],
   ['Kya milta hai','Ek-ek key (loop)','Keys ka array','[key, value] jodo ka array','Saari own keys ka array']]},
  before:[['objects-literal-dot-bracket','Object ki keys aur values ko ek-ek karke padhna.'],['loops','for...in aur for...of ka farak.'],['array-map','Entries par map/filter laga paoge.']],
  after:[['object-assign-freeze-create','Object ko merge/jamana.'],['object-fromentries','Entries ko wapas object banana.'],['destructuring','[[[k, v]]] jaise jodo ko seedha todna.'],['iterators-iterables','Map aur Set ke iterators.']] },

'object-assign-freeze-create': {
  deep:[
   ['Property ke chhupe attributes (descriptors)', `Har property ke peeche teen switch hote hain: **writable** (value badal sakte ho?), **enumerable** (keys/loops me dikhegi?), **configurable** (hata ya settings badal sakte ho?). [[Object.getOwnPropertyDescriptor(obj, \"name\")]] ye dikha deta hai, aur [[Object.defineProperty]] inhe set karta hai. [[Object.freeze]] asal me saari properties ko writable aur configurable = false kar deta hai aur naye jodne par bhi roak lagata hai. Roz ke code me tum shayad [[defineProperty]] kam hi likhoge, par libraries andar iska bahut use karti hain.`],
   ['freeze, seal, preventExtensions — teen star ki suraksha', `[[preventExtensions]]: sirf **naya jodna** band. [[seal]]: naya jodna aur **hatana** band, par maujooda values **badal** sakte ho. [[freeze]]: naya jodna, hatana, **aur badalna** teeno band. Teeno **shallow** hain. Check ke liye [[Object.isExtensible]], [[isSealed]], [[isFrozen]]. Strict mode (modules, classes) me in niyamon ka ulanghan **TypeError** deta hai; normal scripts me chup-chaap ignore ho jata hai — isliye \"freeze ho gaya\" par bharosa karne se pehle strict mode check karo.`],
   ['Object.create aur prototype chain', `[[Object.create(proto)]] ek object banata hai jisse property na milne par JS [[proto]] me dhundhta hai, phir uske prototype me, aur aise **chain** me upar jata hai jab tak [[null]] na aa jaye. [[Object.create(null)]] ek aisa object banata hai jiske peeche koi chain nahi — isme [[toString]], [[constructor]] jaisi inherited keys hoti hi nahi, to \"saaf dictionary\" ke liye safe hai (par us par [[obj.hasOwnProperty]] jaise methods bhi nahi chalte). Aaj kal class ya object spread ka use zyada hota hai, par [[Object.create]] samajhne se prototype ka asli khel samajh aata hai (Prototypes chapter).`]],
  compare:{title:'Object ko roakne ke tareeke', head:['','const','preventExtensions','seal','freeze'], rows:[
   ['Naya property jodna','Chalta hai','Roka','Roka','Roka'],
   ['Property hatana','Chalta hai','Chalta hai','Roka','Roka'],
   ['Value badalna','Chalta hai','Chalta hai','Chalta hai','Roka'],
   ['Variable ko dobara assign','Roka','Chalta hai','Chalta hai','Chalta hai'],
   ['Gehra (nested) asar','Nahi','Nahi','Nahi','Nahi (shallow)']]},
  before:[['objects-literal-dot-bracket','Object ki properties jodna-hatana pehle dekha.'],['variables-var-let-const','const ka matlab: naam fix, andar badal sakta hai.'],['object-keys-values-entries','Properties ko ghumane ke tareeke.']],
  after:[['spread-rest-in-objects','Merge ka aadhunik, saaf tareeka.'],['shallow-vs-deep-copy','Shallow merge aur freeze ki seemaye.'],['prototype-chain','Prototype chain, classes aur Object.create ka poora khel.']] },
};
