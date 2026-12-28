// Extra depth for Stage 1.3 · Chapter 2 (Arrays & Objects) · topics 0-8 (keyed by slug)
module.exports = {
'array-creation': {
  deep:[
   ['Array andar se kaisa hota hai?', `Array asal me ek **khaas object** hai jiski keys [[\"0\"]], [[\"1\"]], [[\"2\"]]... (strings) hoti hain, aur ek khaas property [[length]] jo apne aap \"sabse bada index + 1\" rehti hai. Isliye [[arr[100] = x]] likhne par [[length]] apne aap 101 ho jata hai aur beech ke slots **khali (holes)** reh jate hain. Hole aur [[undefined]] alag cheezein hain: [[0 in [undefined]]] true hai, jabki [[0 in [,]]] false. Holes wale (sparse) arrays engine ke liye dheeme hote hain aur [[map]]/[[forEach]] unhe chhod dete hain — isliye jaan-bujh kar mat banao.`],
   ['Array.from ke teen kaam', `(1) **Iterable se array:** string, [[Set]], [[Map]] — [[Array.from(new Set(arr))]] se duplicates hatte hain. (2) **Array-like se array:** jiske paas [[length]] aur index ho — [[{ length: 3 }]], browser ka NodeList ([[document.querySelectorAll]]) ya purana [[arguments]]. (3) **Doosra argument mapFn:** [[Array.from(x, fn)]] seedha [[Array.from(x).map(fn)]] se behtar hai kyunki beech ka extra array nahi banta. Isi tarah [[[...x].map(fn)]] bhi chalta hai, par [[{ length: n }]] par spread nahi chalta (wo iterable nahi hai).`],
   ['Real project me kahan kaam aata hai', `Pagination ke page numbers: [[Array.from({ length: totalPages }, (_, i) => i + 1)]]. Loading ke waqt 5 \"skeleton\" cards dikhane ke liye: [[Array.from({ length: 5 }, (_, i) => i)]]. Rating ke 5 stars. Tic-tac-toe ya game ka grid: [[Array.from({ length: 3 }, () => Array(3).fill(null))]] — yahan **har row alag array** zaroori hai, isliye [[fill]] me array nahi daalte. Bahut bhaari numeric data (graphics, audio) ke liye alag \"typed arrays\" hote hain ([[Uint8Array]]), jo is chapter ke bahar hain.`]],
  compare:{title:'Array banane ke chaar tareeke', head:['Tareeka','Kab use karo','Result','Jaal'], rows:[
   ['Literal','Pata ho kya daalna hai: [[[1, 2, 3]]]','Seedha array','Beech me khali comma = hole'],
   ['[[Array.from]]','Iterable/array-like se, ya n items banate-banate','Naya array','[[{length:n}]] me value undefined hoti hai'],
   ['[[Array.of]]','Jo diya wahi array ([[Array.of(7)]])','Single value ka bhi array','Kam use; literal kaafi hai'],
   ['[[Array(n).fill(v)]]','n baar ek hi primitive value','n items wala array','Object/array daaloge to sab ek hi reference']]},
  before:[['primitive-types','Array ek non-primitive (object) hai — copy karne par pata copy hota hai, value nahi.'],['loops','Array ke saath loops ka sabse zyada kaam padta hai.'],['arrow-functions','[[Array.from]] ka callback arrow se hi likha jata hai.']],
  after:[['array-mutation','Array ban gaya; ab usme push/pop/splice se badlav.'],['array-access','Index, length aur at() se items nikalna.'],['array-slice-spread-copy','Array ko copy aur jodna.'],['set-collection','Set/Map se unique array aur iterables.']] },

'array-mutation': {
  deep:[
   ['Kaun sa method kya return karta hai (table jaisa yaad rakho)', `[[push]] aur [[unshift]] → **naya length**. [[pop]] aur [[shift]] → **hataya hua item**. [[splice]] → hataye hue items ka **array**. [[sort]], [[reverse]], [[fill]], [[copyWithin]] → **wahi array** (same reference). Isi se ek mashhoor galti aati hai: [[arr = arr.push(5)]] likhne par [[arr]] ek number (naya length) ban jata hai, array gum! Doosri galti: [[const sorted = arr.sort()]] se lagta hai nayi copy mili, par [[sorted === arr]] hota hai — dono ek hi array hain.`],
   ['sort andar se kaise chalta hai', `Modern engines (V8 me TimSort) comparator ko do items ke saath baar-baar bulate hain aur uske negative/zero/positive jawab se order tay karte hain. ES2019 se [[sort]] **stable** hai: jo items barabar nikle unka purana order bana rehta hai. Comparator ko hamesha number lautana hai (boolean nahi), aur wo \"consistent\" hona chahiye (a<b aur b<a dono sach nahi). Poori detail Array sorting topic me.`],
   ['Mutation kyun khatarnak hai, aur kab theek hai', `Array ek reference hai, isliye ek jagah badlav sabko dikhta hai: function ko array bheja aur usne [[push]] kar diya to tumhara apna array badal gaya. React jaisi libraries \"naya reference aaya?\" se dekhti hain ki UI badalna hai ya nahi — agar tum purane array me hi [[push]] karoge to React ko pata hi nahi chalta. Isliye state me [[[...arr, x]]], [[filter]], [[toSorted]] jaise non-mutating tareeke use hote hain. Par local, chhote kaam me (apna hi array banakar usme [[push]] karna) mutation bilkul theek hai aur tez bhi. Aur [[shift]]/[[unshift]] bade arrays me dheeme hote hain kyunki baaki sab items ek seat khiskte hain.`]],
  compare:{title:'Mutating vs non-mutating (jodiyan)', head:['Kaam','Mutating (original badalta hai)','Non-mutating (nayi copy)'], rows:[
   ['End me jodna','[[push]]','[[[...arr, x]]] ya [[concat]]'],
   ['Hatana','[[splice]], [[pop]], [[shift]]','[[filter]], [[slice]], [[toSpliced]]'],
   ['Sort','[[sort]]','[[toSorted]] ya [[[...arr].sort()]]'],
   ['Ulta','[[reverse]]','[[toReversed]] ya [[[...arr].reverse()]]'],
   ['Ek item badalna','[[arr[i] = v]]','[[with(i, v)]] ya [[map]]']]},
  before:[['array-creation','Array banana aaya; ab usme badlav.'],['primitive-types','Object ka reference wali baat: ek hi array do naamo se.'],['variables-var-let-const','[[const]] array me bhi [[push]] chalta hai — naam nahi badalta.']],
  after:[['array-sorting','sort ka comparator aur locale — poori kahani.'],['array-slice-spread-copy','Copy karke badlav (immutable tareeke).'],['array-filter','Hatane ka non-mutating tareeka.'],['shallow-vs-deep-copy','Reference aur copy ki gehri baat.']] },

'array-access': {
  deep:[
   ['Index asal me property ka naam hai', `[[arr[0]]] ka matlab hai \"[[\"0\"]] naam ki property do\". Isliye [[arr[\"1\"]]] bhi chalta hai, aur [[arr.foo = 1]] likh sakte ho (par wo [[length]] nahi badhata). [[arr[-1] = 5]] ek property [[\"-1\"]] jodta hai, index nahi — [[length]] jyon ka tyon. Aur [[length]] hamesha \"sabse bada integer index + 1\" hota hai, isliye khaali jagah wale (sparse) arrays me [[length]] items ki asli ginti se zyada ho sakta hai.`],
   ['at() aur arr[i] me kab kaun', `[[at(i)]] index ko integer me badal leta hai (2.7 → 2, \"1\" → 1) aur **negative** samajhta hai. [[arr[i]]] sidha property lookup hai. Pehla item ya seedha index jab pata ho to [[arr[0]]]; **aakhri ya peeche se** chahiye to [[at(-1)]]. Dono me range ke bahar [[undefined]] milta hai. [[at]] chain me bhi achha lagta hai: [[getUsers().at(-1)]] — function ek hi baar chalta hai.`],
   ['Real project me', `Sabse naya message — [[messages.at(-1)]]. Default select hua pehla option — [[options[0]]]. Khali array hai ya nahi — [[arr.length === 0]] (ya [[!arr.length]]). Loops ke bounds — [[i < arr.length]]. API ka data [[undefined]] aa sakta ho to [[arr?.[0]]] (optional chaining index par bhi chalta hai). Aakhri item **hatana** ho to [[pop()]]; sirf **dekhna** ho to [[at(-1)]] — [[pop]] array badal deta hai!`]],
  compare:{title:'Aakhri item nikalne ke tareeke', head:['Tareeka','Likhna','Array badalta hai?','Khali array par'], rows:[
   ['Length se','[[arr[arr.length - 1]]]','Nahi','[[undefined]]'],
   ['at()','[[arr.at(-1)]]','Nahi','[[undefined]]'],
   ['slice()','[[arr.slice(-1)[0]]]','Nahi (par nayi array banti hai)','[[undefined]]'],
   ['pop()','[[arr.pop()]]','Haan (item hat jata hai)','[[undefined]]']]},
  before:[['array-creation','Array bana liya; ab uske items tak pahunchna.'],['operators','[[arr.length - 1]] jaisa hisaab arithmetic operators se.']],
  after:[['array-search','Index nahi pata to value se dhundhna.'],['array-slice-spread-copy','Negative index slice me bhi chalta hai.'],['destructuring','[[const [first] = arr]] — index ka naya, saaf tareeka.'],['optional-chaining-nullish-deep-access','[[arr?.[0]]] jaisa safe access.']] },

'array-search': {
  deep:[
   ['Teen tarah ka \"barabar\"', `[[includes]] **SameValueZero** se tulna karta hai: [[===]] jaisa, par [[NaN]] ko [[NaN]] ke barabar maanta hai (aur [[+0]] aur [[-0]] ko bhi barabar). [[indexOf]]/[[lastIndexOf]] **strict equality ([[===]])** lagate hain, to [[NaN]] kabhi nahi milta. [[find]] family me tulna **tumhara callback** karta hai — isliye wahi objects ya \"shart wale\" search me kaam aati hai. Objects ke liye teeno default me **reference** tulna karte hain, value nahi.`],
   ['Search ki speed', `In sabka kaam **linear** hai: array ke har item se guzarna padta hai, to 1 lakh items me 1 lakh tak check. [[find]]/[[findIndex]]/[[includes]]/[[indexOf]] pehla match milte hi ruk jate hain. Agar tumhe **baar-baar** (hazaron baar) search karna hai to ek baar data ko [[Set]] ya object (lookup table: [[Object.fromEntries(users.map(u => [u.id, u]))]]) me badal lo — fir har search lagbhag turant hoti hai. Chhote arrays (<~1000) par ye sab sochna zaroori nahi.`],
   ['Real project me', `Id se user: [[users.find(u => u.id === id)]]. Us user ko update karna: [[findIndex]] se index nikalo, phir [[map]] ya [[with]] se naya array. Log me aakhri error: [[logs.findLast(l => l.level === \"error\")]]. Role ki permission: [[allowed.includes(role)]]. Cart me item pehle se hai ya nahi: [[cart.some(i => i.id === id)]] (sirf haan/na chahiye to [[some]] sabse saaf). Ye bhi dhyan rakho ki [[find]] ka result [[undefined]] ho sakta hai — usse seedha [[.name]] mat padho, [[?.]] lagao.`]],
  compare:{title:'Search methods ek nazar me', head:['Method','Kya lautata hai','Nahi mila','Kaise tulna karta hai'], rows:[
   ['[[includes]]','[[true]]/[[false]]','[[false]]','SameValueZero (NaN milta hai)'],
   ['[[indexOf]]','Pehla index','[[-1]]','[[===]] (NaN nahi milta)'],
   ['[[lastIndexOf]]','Aakhri index','[[-1]]','[[===]]'],
   ['[[find]]','Pehla item','[[undefined]]','Tumhara callback'],
   ['[[findIndex]]','Pehle item ka index','[[-1]]','Tumhara callback'],
   ['[[findLast]] / [[findLastIndex]]','Aakhri item / uska index','[[undefined]] / [[-1]]','Tumhara callback (peeche se)']]},
  before:[['array-access','Index se seedha item; ab value/condition se dhundhna.'],['arrow-functions','[[find]] ke callback arrow me hi likhe jate hain.'],['falsy-values','[[0]] aur [[-1]] ke truthy/falsy hone ka jaal yahin kaam aata hai.']],
  after:[['array-some-every','Sirf haan/na chahiye to some saaf padhta hai.'],['array-filter','Ek nahi, saare matching items chahiye to filter.'],['array-join-concat-indexof-vs-includes','includes vs indexOf ka chunav, gehrai me.'],['set-collection','Set: bade data par O(1) search.']] },

'array-map': {
  deep:[
   ['map andar se kaise chalta hai', `Dhaancha ye hai: khali [[result]] banao, har index par [[result.push(fn(arr[i], i, arr))]] karo, aakhir me [[result]] lautao (holes par callback skip hota hai aur result me hole hi rehta hai). Is wajah se [[map]] hamesha **barabar length** ka array deta hai. Ek bareeq jaal: items agar **objects** hain to callback ko wahi objects (reference) milte hain. [[users.map(u => { u.active = true; return u; })]] likhoge to **original users bhi badal jayenge**! Naya object banana ho to [[{ ...u, active: true }]] likho.`],
   ['Chain aur speed', `[[arr.filter(...).map(...).map(...)]] har step par ek naya array banata hai. Ye lakh-dedh lakh items tak aam taur par bilkul theek chalta hai aur code saaf rehta hai. Agar sach me bada data ho aur profile karne par ye dheema nikle to ek hi [[for]] loop ya [[reduce]]/[[flatMap]] me kaam sameit lo. Pehle saaf code likho, phir naapkar optimize karo.`],
   ['Real project me', `UI list: React me [[items.map(item => <li key={item.id}>...</li>)]] — har item ek element ban jata hai (aur [[key]] me stable id do, index nahi jab list badalti ho). API ka data saaf karna: [[res.map(r => ({ id: r.id, title: r.name }))]]. Strings ko numbers: [[map(Number)]]. Dropdown ke options: [[cities.map(c => ({ value: c, label: c }))]]. Sirf side effect chahiye (console.log, DOM me daalna) to [[forEach]] — [[map]] ka result phenk dena galat use hai.`]],
  compare:{title:'map vs forEach vs for...of vs flatMap', head:['','map','forEach','for...of','flatMap'], rows:[
   ['Kya lautata hai','Naya array (barabar length)','[[undefined]]','Kuch nahi','Naya array (flat 1 level)'],
   ['Kab use karo','Har item ko badalna','Side effect karna','Break/await ke saath loop','Ek item se 0, 1 ya zyada nikalna'],
   ['[[break]]','Nahi','Nahi','Haan','Nahi'],
   ['Chain ho sakta hai','Haan','Nahi','Nahi','Haan']]},
  before:[['arrow-functions','[[map]] ka callback arrow function me, implicit return ke saath.'],['loops','[[map]] ek loop ka saaf, return karne wala roop hai.'],['array-creation','Pehle array ban jaye, tabhi map lagta hai.']],
  after:[['array-filter','Pehle chhaanto, phir map karo.'],['array-reduce','map ka bada bhai: sab kuch ek value me.'],['array-flat-flatmap','map jab har item ke liye array de.'],['practice-implement-map-filter-reduce','map ko khud likh kar dekho.']] },

'array-filter': {
  deep:[
   ['Truthy ka niyam', `[[filter]] callback ke return ko **truthy/falsy** me dekhta hai, na ki sirf [[true]]/[[false]] me. Isliye [[filter(x => x.name)]] (name khali nahi to rakho) chalta hai. Ye bhi kaam karta hai: [[filter(Boolean)]]. Par khatarnak bhi hai — callback me galti se [[=]] (assignment) likh diya ([[x => x.id = 3]]) to wo value assign karke truthy lautayega aur saare items pass honge. Aur arrow me braces ke saath [[return]] bhoolna: har item falsy (undefined) maana jayega aur nateeja khali array aayega.`],
   ['Items vahi hote hain (reference)', `[[filter]] items ki copy nahi banata. Agar items objects hain to naye array me **wahi objects** hote hain. [[const active = users.filter(u => u.active); active[0].name = \"X\";]] karoge to [[users]] ke andar bhi wahi user badla hua dikhega. Kuch badalna ho to pehle [[map(u => ({ ...u }))]] se copy banao ya immutable update ka pattern use karo.`],
   ['filter, find, some, includes — kab kaun', `Saare matching items chahiye → [[filter]]. **Pehla** item chahiye → [[find]] (ruk jata hai, tez). Sirf haan/na → [[some]]. Value ka haan/na → [[includes]]. Kitne match hue → [[filter(...).length]]. Real use: search box ([[products.filter(p => p.name.toLowerCase().includes(q))]]), tab (active/completed todos), item delete ([[filter(x => x.id !== id)]]), duplicates hatana, aur [[filter(Boolean)]] se khali entries hatana — par 0 ka dhyan rakho.`]],
  compare:{title:'filter vs find vs some vs includes', head:['','filter','find','some','includes'], rows:[
   ['Lautata hai','Array (match wale)','Pehla item ya undefined','true / false','true / false'],
   ['Nahi mila','[[[]]]','[[undefined]]','[[false]]','[[false]]'],
   ['Pehle match par ruk jata hai','Nahi (poora dekhta hai)','Haan','Haan','Haan'],
   ['Kya check karta hai','Tumhari shart','Tumhari shart','Tumhari shart','Value (===-jaisa)']]},
  before:[['array-map','map ne item badle; filter item chunta hai.'],['falsy-values','Callback ka truthy/falsy hone ka niyam wahin se.'],['conditionals','Shart likhne ke saare tareeke (&&, ||, comparisons) yahan kaam aate hain.']],
  after:[['array-reduce','filter aur map dono reduce se ban sakte hain.'],['array-some-every','Sirf haan/na chahiye to.'],['array-slice-spread-copy','Item hatane ka immutable tareeka filter se.'],['practice-implement-map-filter-reduce','filter khud likhna.']] },

'array-reduce': {
  deep:[
   ['Reduce ko step-by-step trace karo', `Jab bhi reduce samajh na aaye, ek chhoti table banao: round, acc, cur, naya acc. [[[1, 2, 3, 4].reduce((a, c) => a + c, 0)]] ke liye: (0, 1 → 1), (1, 2 → 3), (3, 3 → 6), (6, 4 → 10). Sochne ka tareeka: **acc = haath ka thaila**, har round me thaile me ek item daalo aur thaila agle round ko pakda do. Thaile ka shape initialValue tay karta hai: [[0]] → number, [[{}]] → object, [[[]]] → array, [[\"\"]] → string.`],
   ['Reduce se map aur filter (aur kyun nahi likhte)', `[[map]] = [[arr.reduce((acc, x) => { acc.push(fn(x)); return acc; }, [])]]. [[filter]] = [[arr.reduce((acc, x) => { if (fn(x)) acc.push(x); return acc; }, [])]]. Isse dikhta hai ki reduce sabka adhaar hai. Par asli code me [[map]]/[[filter]] chhote aur seedhe padhe jate hain. Ek aur jaal: reduce ke andar har round me [[{ ...acc, [k]: v }]] likhna har baar poora object copy karta hai — bade data par bahut dheema ho jata hai (n gune n). Wahan [[acc[k] = v; return acc;]] likho.`],
   ['Real project me', `Cart ka total: [[cart.reduce((t, i) => t + i.price * i.qty, 0)]]. Category ke hisaab se group: [[acc[c] = [...(acc[c] || []), item]]]. Ginti (kisko kitne vote). Sabse bada/chhota ([[Math.max(...arr)]] bhi chalta hai par bahut bade arrays me limit aati hai, reduce nahi). Array of objects ko id-wali lookup table me badalna. Aur ek mashhoor pattern: kai chhote functions ko ek ke baad ek chalana (pipeline). Aaj ke naye browsers me [[Object.groupBy]] bhi hai (ES2024) — support **verify karo**.`]],
  compare:{title:'Kaam ke hisaab se kaun sa tool', head:['Kaam','Sabse saaf tool','Kyun'], rows:[
   ['Har item badal kar naya array','[[map]]','Barabar length, ek hi kaam'],
   ['Kuch items chhaantna','[[filter]]','Seedha padhta hai'],
   ['Sum, max, average','[[reduce]]','Poore array se ek value'],
   ['Group, ginti, lookup-table','[[reduce]]','Output array nahi, object hai'],
   ['Sirf side effect','[[forEach]] / [[for...of]]','Nateeja chahiye hi nahi']]},
  before:[['array-map','map aur filter pehle; reduce ab unka bada bhai.'],['functions','Callback ek function hi hai jo har round bulaya jata hai.'],['closures','acc ek chhota sa \"jama hua state\" hai, closure jaisa ahsaas.']],
  after:[['array-reduce-right','Wahi reduce, par peeche se.'],['array-flat-flatmap','reduce se flatten kaise hota hai aur flat kyun behtar hai.'],['object-fromentries','Entries se object banane ka saaf tareeka.'],['practice-implement-map-filter-reduce','reduce khud likhna.']] },

'array-reduce-right': {
  deep:[
   ['Direction ka asli matlab', `Jab operation **associative aur commutative** ho (jodna, guna) tab left-to-right ya right-to-left se answer same aata hai. Par ghatana aur bhaag **left-associative** hain ([[a - b - c]] = [[(a - b) - c]]) aur power **right-associative** ([[a ** b ** c]] = [[a ** (b ** c)]]). [[reduce]] naturally left-associative style me jodta hai; [[reduceRight]] right-associative style me. Isiliye power jaisi cheezein ya function compose [[reduceRight]] se natural lagti hain.`],
   ['compose aur pipe', `[[compose(f, g, h)(x)]] = [[f(g(h(x)))]] — **daayen se baayen** (jaise math me f of g of h of x). [[pipe(f, g, h)(x)]] = [[h(g(f(x)))]] — **baayen se daayen** (jaise Unix pipes). compose [[fns.reduceRight((acc, fn) => fn(acc), x)]] se banta hai, pipe [[fns.reduce((acc, fn) => fn(acc), x)]] se. Redux ke middleware aur functional libraries (Ramda, lodash/fp) me ye dono milte hain. Roz ke kaam me zyada tar pipe ka order padhne me aasaan lagta hai (jo pehle likha wo pehle chala).`],
   ['Linked list jaisi structure banana (aur kab nahi lagana)', `Right-fold ka ek mazedaar example: [[[1, 2, 3].reduceRight((next, value) => ({ value, next }), null)]] → [[{ value: 1, next: { value: 2, next: { value: 3, next: null } } }]]. Ye \"linked list\" hai: har node apne agle ko point karta hai. Par agar tumhe sirf order ulta karna hai to [[toReversed()]] ya [[[...arr].reverse()]] ke baad seedha [[reduce]] likhna zyada saaf hai. [[reduceRight]] tab lagao jab uska right-to-left hona sach me **matlab** rakhta ho.`]],
  compare:{title:'reduce vs reduceRight', head:['','reduce','reduceRight'], rows:[
   ['Shuruaat kahan se','Index 0 (ya 1)','Aakhri index'],
   ['[[[10, 3, 2]]] par a - b','[[5]]','[[-11]]'],
   ['Function compose / pipe','pipe (baayen se daayen)','compose (daayen se baayen)'],
   ['Array badalta hai?','Nahi','Nahi (ulta nahi karta)']]},
  before:[['array-reduce','reduceRight reduce ka hi ulta-chalne wala roop hai — pehle reduce pakka karo.'],['functions','Compose me functions ko values ki tarah ek-doosre me daalna.']],
  after:[['array-foreach','Ab bina nateeje wale kaam ke liye forEach.'],['practice-implement-map-filter-reduce','Reduce likhne ke baad reduceRight bhi aasaani se likh loge (bas index ulta).'],['generators','Iterators aur generators me bhi \"kram\" ka khel.']] },

'array-foreach': {
  deep:[
   ['forEach andar se', `Dhaancha: shuru me [[length]] note karo, phir [[for (let i = 0; i < len; i++) { if (i in arr) cb(arr[i], i, arr); }]]. Is wajah se (1) holes skip hote hain, (2) chalte waqt [[push]] se jode gaye items nahi ghoomte (length pehle hi note ho chuki thi), (3) beech me rukne ka koi raasta nahi — sirf exception fenkne se (jo koi acchi practice nahi). Dusra argument [[thisArg]] hai jo callback ke [[this]] ko tay karta hai (arrow me kaam nahi karta).`],
   ['Async ka sach', `[[forEach]] callback ke return value (promise) ko dekhta hi nahi, to usne intezaar ka koi tareeka hi nahi. [[arr.forEach(async x => { await save(x); })]] sab [[save]] ko ek saath shuru kar deta hai aur turant aage nikal jata hai. **Ek-ek karke chalana ho:** [[for (const x of arr) { await save(x); }]]. **Saare ek saath chalakar poore hone ka intezaar:** [[await Promise.all(arr.map(x => save(x)))]]. Ye Async chapter me poori tarah aayega, bas abhi yaad rakho: async ho to [[forEach]] nahi.`],
   ['Real project me', `Logging aur debugging, analytics events bhejna, localStorage me ek-ek item likhna, browser ke NodeList par [[document.querySelectorAll(\".card\").forEach(...)]] (DOM stage me aayega), Map/Set par bhi [[forEach]] hota hai. React ka UI banane ke liye [[forEach]] kaam nahi karta (wo kuch return nahi karta) — wahan [[map]] chahiye. Aur ek style baat: aaj kal bahut log [[for...of]] ko [[forEach]] se behtar maante hain kyunki [[break]], [[continue]] aur [[await]] seedhe chalte hain.`]],
  compare:{title:'forEach vs map vs for...of vs for', head:['','forEach','map','for...of','for (i)'], rows:[
   ['Return','[[undefined]]','Naya array','Kuch nahi','Kuch nahi'],
   ['[[break]]/[[continue]]','Nahi','Nahi','Haan','Haan'],
   ['[[await]] ek-ek karke','Nahi chalta','Nahi chalta','Haan','Haan'],
   ['Index milta hai','Haan (2nd arg)','Haan (2nd arg)','Nahi (entries() se milta hai)','Haan'],
   ['Kab lagao','Chhota side-effect','Data badalna','Control + async','Index par poora control']]},
  before:[['loops','forEach ek callback wala loop hai; pehle normal loops dekhe the.'],['arrow-functions','Callback arrow me likhna.'],['array-map','map aur forEach ka farak yaad rakho: return hota hai ya nahi.']],
  after:[['array-some-every','Jab beech me rukna ho to some/every.'],['array-flat-flatmap','Nested data par kaam.'],['parallel-vs-sequential-async','Async callbacks, for...of + await, Promise.all.'],['selecting-elements','NodeList.forEach se elements par kaam.']] },
};
