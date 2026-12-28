// Stage 1.3 · Chapter c1-3-2 (Arrays & Objects — Daily Tools) · topics 0-4
module.exports = [
{ i:0, slug:'array-creation', icon:'list', title:'Array creation — [], Array.from(), Array.of(), Array(n).fill()',
  hook:`Railway platform par khadi **train** ko dekho: ek ke peeche ek **dibbe** jude hain, aur har dibbe par number likha hai — S1, S2, S3. Fark bas itna ki JavaScript ki train me gino **0 se** shuru hoti hai: pehla dibba number 0, doosra number 1. **Array** bilkul yahi train hai — values ki ek **ordered line**, jisme har value ka ek seat number (index) hota hai. Is topic me hum sirf ye seekhenge ki ye train **banate kaise hain** — chaar tareeke, aur har tareeke ka apna faayda aur apna jaal.`,
  points:[
    `**Array kya hai:** ek hi variable me **kai values ek order me** rakhna. [[const marks = [78, 91, 64];]] — teen values, ek naam. Andar kuch bhi ja sakta hai: numbers, strings, objects, functions, yahan tak ki doosre arrays bhi, aur alag-alag type ek saath bhi ([[[1, \"a\", true]]]). Ye ek **non-primitive (object)** hai, isliye [[typeof []]] bhi [[\"object\"]] deta hai — array pakadne ke liye [[Array.isArray(x)]] use karo.`,
    `**Tareeka 1 — literal [[[]]]:** sabse aam aur sabse saaf. Khali array [[[]]], bhara hua [[[1, 2, 3]]]. 95% jagah yahi use hota hai. Aakhri item ke baad trailing comma allowed hai ([[[1, 2, 3,]]]) aur length nahi badhata. Do commas ke beech kuch na likho to ek **khali slot (hole)** ban jata hai — ise jaan-bujh kar mat banao.`,
    `**Tareeka 2 — [[Array.from(source, mapFn)]]:** kisi bhi **iterable** (jise [[for...of]] se ghuma sakte hain: string, Set, Map) ya **array-like** (jiske paas [[length]] aur index hon: [[{ length: 3 }]], browser ka NodeList) se **asli array** banata hai. [[Array.from(\"hey\")]] → [[[\"h\",\"e\",\"y\"]]]. Doosra argument optional **mapFn** hai jo har item par chalta hai — banate-banate hi badal do.`,
    `**[[Array.from({ length: 5 }, (_, i) => i)]]** — ye pattern bahut kaam aata hai. [[{ length: 5 }]] ek naqli array-like hai (5 slots, andar kuch nahi). Callback ko do cheezein milti hain: value (jo yahan khali/undefined hai, isliye naam [[_]] rakha — \"mujhe iski parwah nahi\") aur **index [[i]]**. Result: [[[0,1,2,3,4]]]. Isse tum 1 se 10 ki list, page numbers, ya 5 khali cards ek line me bana lete ho.`,
    `**Tareeka 3 — [[Array.of(...items)]]:** jo bhi do, usi ka array. [[Array.of(7)]] → [[[7]]]. Ye isliye bana kyunki purana constructor [[Array(7)]] **7 khali slots** wala array deta hai, [[[7]]] nahi! Aur [[Array(7, 8)]] → [[[7, 8]]]. Ek hi function ka do tarah ka behaviour = confusion. [[Array.of]] hamesha seedha chalta hai (par practice me literal [[[7]]] hi kaafi hai).`,
    `**Tareeka 4 — [[Array(n).fill(value)]]:** pehle [[n]] slots ka khali array, phir [[fill]] sabme ek hi value bhar deta hai. [[Array(3).fill(0)]] → [[[0,0,0]]]. Dhyan: khali slots par [[map]], [[forEach]] jaise methods chalte hi nahi (wo holes ko **chhod dete** hain). Isiliye [[Array(3).map(...)]] se kuch nahi milta — [[Array.from({length:3}, fn)]] ya [[Array(3).fill().map(fn)]] use karo.`,
    `**Sabse bada jaal — [[fill]] me object ya array:** [[fill]] **ek hi value ko sab slots me daalta hai**. Value primitive ho to koi dikkat nahi. Par agar tumne [[fill([])]] kiya to saare slots me **ek hi array ka pata (reference)** gaya — ek me kuch daalo to sab me dikhega. 2D grid ya \"har row ek alag array\" ke liye [[Array.from({ length: n }, () => [])]] likho, taaki **har baar naya array** bane.`,
    `**Aur kuch kaam ke tareeke:** [[[...\"abc\"]]] (spread se string ke akshar), [[\"a,b,c\".split(\",\")]] (string se array), [[Object.keys(obj)]] (object ki chaabiyon ka array), [[new Set(arr)]] se nikala hua unique array. Aur ek baat: [[const]] array ke andar ki cheezein badal sakte ho — [[const]] sirf naam ko rokta hai, andar ke dabbe ko nahi.`],
  code:{demo:false, src:`const a = [10, 20, 30];                       // literal
const b = Array.from("hey");                  // iterable se
const c = Array.from({ length: 5 }, (_, i) => i * 2); // banate-banate
const d = Array.of(7);                        // jo diya wahi
const e = Array(3).fill(0);                   // 3 slots, sab me 0

console.log(a);              // [10, 20, 30]
console.log(b);              // ["h", "e", "y"]
console.log(c);              // [0, 2, 4, 6, 8]
console.log(d);              // [7]
console.log(e);              // [0, 0, 0]
console.log(Array(3));       // 3 khali slots (empty items) — 0 nahi!
console.log(Array.isArray(a)); // true

// Jaal: fill me ek hi array ka pata sab me chala gaya
const bad = Array(2).fill([]);
bad[0].push("x");
console.log(bad);            // [["x"], ["x"]]  <- dono me dikha

// Sahi: har slot ke liye naya array
const good = Array.from({ length: 2 }, () => []);
good[0].push("x");
console.log(good);           // [["x"], []]`, note:`Rule: **value ho to [[fill]], har slot ko alag object/array chahiye to [[Array.from({length:n}, fn)]]**.`},
  mistakes:[
    `[[Array(3)]] ko [[[3]]] ya [[[0,0,0]]] samajhna. Ye **3 khali slots** hain. Uspar [[.map()]] chalaoge to kuch nahi hoga kyunki khali slots skip ho jate hain. Sahi: [[Array.from({ length: 3 }, (_, i) => i)]].`,
    `[[Array(3).fill({})]] ya [[.fill([])]] likhna aur sochna ki teen alag object bane. Teeno **ek hi object** hain; ek me badlav karoge to teeno me dikhega. Har slot ke liye naya chahiye to [[Array.from({ length: 3 }, () => ({}))]] likho.`],
  quiz:[
    {q:`[[Array.from({ length: 3 }, (_, i) => i + 1)]] kya deta hai aur [[_]] kya hai?`, a:`[[[1, 2, 3]]]. [[_]] pehla parameter hai (value), jo yahan khali hai, isliye naam [[_]] rakha — \"ise use nahi karna\". Asli kaam doosre parameter [[i]] (index) se hota hai.`},
    {q:`[[Array(3).map((x, i) => i)]] se [[[0,1,2]]] kyun nahi milta?`, a:`Kyunki [[Array(3)]] ke slots **khali (holes)** hain aur [[map]] khali slots par callback chalata hi nahi. [[Array.from({length:3}, (_, i) => i)]] ya [[[...Array(3).keys()]]] use karo.`}],
  recap:`Array = index 0 se shuru hone wali values ki line. Banane ke tareeke: literal, Array.from, Array.of, Array(n).fill — aur fill me object daaloge to sab slot ek hi object honge.`,
  can:[`Chaaro tareeko se array bana sakte ho aur har ek ka sahi use bata sakte ho`, `Array(n) ke khali slots aur fill ke reference wale jaal ko pehchan kar bach sakte ho`] },

{ i:1, slug:'array-mutation', icon:'swap', title:'Array mutation — push, pop, shift, unshift, splice, sort (in-place!), reverse, fill, copyWithin',
  hook:`Ration ki dukaan ki **line** socho. Naya aadmi aaya to line ke **peeche** laga (push). Line ke **aage** wale ko saaman mila to wo chala gaya (shift). Kabhi koi VIP aaya to seedha aage ghus gaya (unshift), aur kabhi peeche wala thak kar chala gaya (pop). In sab se **wahi line badalti hai** — koi nayi line nahi banti. JavaScript me aise methods ko **mutating** kehte hain: wo **original array ko hi badal dete hain**. Inhe seekhna zaroori hai, par us se zyada zaroori ye jaanna ki kaun sa method badalta hai aur kaun sa nahi.`,
  points:[
    `**Mutation kya hai?** Jis method ke baad **tumhara apna array badal jaye** wo mutating hai. Ye bhi dhyan rakho ki array ek reference hai: [[const b = a;]] ke baad [[b.push(1)]] karoge to [[a]] bhi badlega, kyunki dono ek hi line ko dekh rahe hain.`,
    `**[[push(...items)]]** — array ke **end** me item(s) jodta hai. Return karta hai **naya length**. [[[1,2].push(3, 4)]] → array [[[1,2,3,4]]], return [[4]]. Sabse zyada use hone wala method.`,
    `**[[pop()]]** — **aakhri** item hata kar wahi item return karta hai. Khali array par [[undefined]] deta hai. Stack (thaliyon ki dher) banane me kaam aata hai: jo aakhir me gaya wahi pehle nikla.`,
    `**[[unshift(...items)]]** — **shuru** me jodta hai, naya length return karta hai. **[[shift()]]** — **pehla** item hata kar return karta hai. Queue (line) me [[push]] + [[shift]] ki jodi chalti hai. Dhyan: shuru me add/remove karne par baaki sab items ko ek seat khisakna padta hai, isliye bahut bade arrays me [[shift]]/[[unshift]] [[push]]/[[pop]] se dheeme hote hain.`,
    `**[[splice(start, deleteCount, ...items)]]** — sabse taqatwar aur sabse confusing. Ye **beech se** hata bhi sakta hai, daal bhi sakta hai, badal bhi sakta hai. **Hataye hue items ka array return karta hai.** [[splice(1, 2)]] = index 1 se 2 items hatao. [[splice(1, 0, \"a\")]] = kuch mat hatao, index 1 par \"a\" daalo. [[splice(1, 1, \"x\")]] = index 1 ka item \"x\" se badlo.`,
    `**[[sort()]]** — array ko **usi jagah** sort karta hai aur wahi array wapas deta hai. **Sabse bada jaal:** bina comparator ke ye sab kuch **string** bana kar akshar-order me sort karta hai. [[[10, 9, 1].sort()]] → [[[1, 10, 9]]]! Number ke liye hamesha [[(a, b) => a - b]] do (ascending) ya [[b - a]] (descending). Poori detail Array sorting topic me.`,
    `**[[reverse()]]** — array ko **ulta** kar deta hai, usi jagah. **[[fill(value, start, end)]]** — ek range me ek hi value bhar deta hai ([[end]] shamil nahi). **[[copyWithin(target, start, end)]]** — array ke ek hisse ko usi array me doosri jagah copy kar deta hai; bahut kam use hota hai, bas pehchan lo.`,
    `**Naye non-mutating bhai (ES2023):** [[toSorted()]], [[toReversed()]], [[toSpliced()]] aur [[with(index, value)]] — ye wahi kaam karte hain par **nayi copy** lautate hain, original safe rehta hai. Naye browsers aur Node 20+ me chalte hain; purane environment me chalane se pehle compatibility **verify karo**. React/Redux jaise jagah jahan state mutate nahi karni hoti wahan ye bahut kaam ke hain.`],
  code:{demo:false, src:`const q = ["Amit", "Neha"];
q.push("Ravi");           // peeche jodo -> length 3
q.unshift("Sita");        // aage jodo   -> length 4
console.log(q);           // ["Sita", "Amit", "Neha", "Ravi"]
console.log(q.pop());     // "Ravi"  (peeche se nikala)
console.log(q.shift());   // "Sita"  (aage se nikala)
console.log(q);           // ["Amit", "Neha"]

const n = [1, 2, 3, 4, 5];
const removed = n.splice(1, 2);   // index 1 se 2 item hatao
console.log(removed, n);          // [2, 3] [1, 4, 5]
n.splice(1, 0, "a", "b");         // kuch hatao mat, beech me daalo
console.log(n);                   // [1, "a", "b", 4, 5]

console.log([10, 9, 1].sort());                  // [1, 10, 9]  (string order!)
console.log([10, 9, 1].sort((a, b) => a - b));   // [1, 9, 10]

const orig = [3, 1, 2];
const sorted = orig.toSorted((a, b) => a - b);   // nayi copy
console.log(orig, sorted);        // [3, 1, 2] [1, 2, 3]`, note:`Yaad rakhne ka tareeka: **push/pop = peeche, unshift/shift = aage, splice = beech**.`},
  mistakes:[
    `[[sort()]] ko bina comparator ke numbers par chalana. [[[100, 25, 9].sort()]] → [[[100, 25, 9]]] (\"1\" < \"2\" < \"9\"). Hamesha [[(a, b) => a - b]] do. Aur yaad rakho ki [[sort]] original array ko badal deta hai.`,
    `[[const copy = arr;]] likhkar sochna ki copy ban gayi, phir [[copy.push(...)]] karna. [[arr]] bhi badal jayega kyunki wo ek hi array hai. Sachchi copy ke liye [[[...arr]]] ya [[arr.slice()]] likho.`],
  quiz:[
    {q:`[[const a = [1,2,3]; const r = a.splice(1, 1);]] ke baad [[a]] aur [[r]] kya honge?`, a:`[[a]] = [[[1, 3]]] aur [[r]] = [[[2]]]. [[splice]] hataye hue items ka array return karta hai aur original [[a]] ko badal deta hai.`},
    {q:`[[push]] kya return karta hai aur [[pop]] kya?`, a:`[[push]] **naya length** return karta hai; [[pop]] **hataya gaya item** return karta hai (khali array par [[undefined]]).`}],
  recap:`push/pop end par, unshift/shift shuru me, splice beech me — ye sab original array badalte hain. sort bina comparator ke string order me chalta hai, aur toSorted jaise naye methods copy dete hain.`,
  can:[`Batao ki kaun sa array method original ko badalta hai aur wo kya return karta hai`, `splice se hatana, daalna aur badalna teeno kar sakte ho`] },

{ i:2, slug:'array-access', icon:'pointer', title:'Array access — indexing, .length, .at(-1), .at(-2)',
  hook:`Kisi badi building me **floor numbers** dekho: zameen wali manzil ko log \"ground floor\" kehte hain, yani **0**. Uske upar 1, phir 2. Array ke seats bhi aise hi hote hain — pehla item index **0** par, doosra **1** par. Aur agar kisi ko \"aakhri floor\" par jana ho to wo gino nahi karta, seedha kehta hai \"sabse upar wala\". JavaScript me [[.at(-1)]] bilkul yahi kehta hai: \"aakhri\". Is topic me hum seekhenge ki array ke andar se cheez **uthate** kaise hain.`,
  points:[
    `**Index se access:** [[arr[0]]] pehla item, [[arr[1]]] doosra. Index **hamesha 0 se** shuru hota hai. Square brackets ke andar koi bhi expression chalta hai: [[arr[i]]], [[arr[i + 1]]], [[arr[arr.length - 1]]].`,
    `**Galat index par error nahi aata:** agar [[arr]] me 3 item hain aur tum [[arr[10]]] maango to **[[undefined]]** milta hai, error nahi. Ye achha bhi hai (crash nahi) aur khatarnak bhi (galti chhup jati hai, aur [[undefined]] aage kisi aur jagah error banke phootta hai).`,
    `**[[length]]** — items ki **ginti**. Aakhri index hamesha [[length - 1]] hota hai. Khali array ka [[length]] [[0]] hota hai. Dhyan: [[length]] sirf padhne ki cheez nahi, **likhne** ki bhi hai — [[arr.length = 0]] array ko poora khaali kar deta hai aur [[arr.length = 2]] use 2 items tak kaat deta hai (baaki items **hamesha ke liye gayab**).`,
    `**Aakhri item ka purana tareeka:** [[arr[arr.length - 1]]]. Chalta hai par lamba hai, aur agar array ek lambe expression se aa raha ho to use do baar likhna padta hai ([[getUsers().length]] aur phir [[getUsers()[...]]] — do baar function chalega!).`,
    `**[[at(index)]]** — naya aur saaf tareeka. **Negative index** samajhta hai: [[at(-1)]] aakhri, [[at(-2)]] doosra-aakhri, [[at(0)]] pehla. Range ke bahar ho to [[undefined]]. Ye strings par bhi chalta hai ([[\"hello\".at(-1)]] → [[\"o\"]]).`,
    `**[[arr[-1]]] kaam nahi karta!** Square brackets me [[-1]] ek **property ka naam** ban jata hai (\"-1\"), jo array me hai hi nahi, isliye [[undefined]] milta hai. Negative index sirf [[at()]] aur [[slice()]] samajhte hain.`,
    `**Item badalna aur jodna:** [[arr[1] = \"naya\"]] us seat ki value badal deta hai. [[arr[arr.length] = x]] aakhir me jodta hai ([[push]] jaisa). Par [[arr[10] = x]] jab length 3 ho to beech me 6 **khali slots** ban jate hain (sparse array) — aisa mat karo.`,
    `**Loop me bounds:** [[for (let i = 0; i < arr.length; i++)]] — yahan [[<]] hai, [[<=]] nahi. [[<=]] likhoge to aakhri step par [[arr[arr.length]]] (yani [[undefined]]) milega. Ye \"off-by-one\" galti sabse aam hai.`],
  code:{demo:false, src:`const fruits = ["aam", "kela", "santra", "angoor"];

console.log(fruits[0]);                 // "aam"
console.log(fruits[2]);                 // "santra"
console.log(fruits.length);             // 4
console.log(fruits[fruits.length - 1]); // "angoor"  (purana tareeka)
console.log(fruits.at(-1));             // "angoor"  (naya, saaf)
console.log(fruits.at(-2));             // "santra"
console.log(fruits[10]);                // undefined (error nahi)
console.log(fruits[-1]);                // undefined (negative bracket kaam nahi karta)

fruits.length = 2;                      // kaat diya!
console.log(fruits);                    // ["aam", "kela"]

const empty = [];
console.log(empty.at(-1));              // undefined
console.log("hello".at(-1));            // "o"`, note:`Aakhri item chahiye? [[at(-1)]]. Gino mat — seedha \"aakhri\" bolo.`},
  mistakes:[
    `[[arr[-1]]] likhna aur aakhri item ki ummeed karna. Wo [[undefined]] dega. Aakhri item ke liye [[arr.at(-1)]] ya [[arr[arr.length - 1]]].`,
    `Loop me [[i <= arr.length]] likhna. Aakhri round me [[arr[i]]] [[undefined]] hota hai aur aage kahin error aata hai. Sahi: [[i < arr.length]].`],
  quiz:[
    {q:`[[const a = [5, 6, 7]]] ke liye [[a.at(-2)]] aur [[a[5]]] kya dete hain?`, a:`[[a.at(-2)]] = [[6]] (doosra-aakhri). [[a[5]]] = [[undefined]] kyunki itna index hai hi nahi — error nahi aata.`},
    {q:`[[arr.length = 0]] se kya hota hai?`, a:`Array poora khaali ho jata hai (same array, referenced har jagah se). Ye kabhi-kabhi array \"reset\" karne ka tareeka hai, par dhyan rakho ki baaki references bhi khaali dikhenge.`}],
  recap:`Index 0 se shuru hota hai, galat index par undefined milta hai, length writable hai, aur at(-1) negative gino samajhta hai jabki arr[-1] nahi.`,
  can:[`Pehla, aakhri aur doosra-aakhri item bina galti ke nikal sakte ho`, `Off-by-one aur [[arr[-1]]] jaisi galtiyan pehchan sakte ho`] },

{ i:3, slug:'array-search', icon:'search', title:'Array search — indexOf, lastIndexOf, includes, find, findIndex, findLast, findLastIndex',
  hook:`Kirana dukaan me tum bolte ho \"bhaiya, Tata namak hai?\" — dukandaar bas \"haan\" ya \"na\" bolta hai (**includes**). Ya tum bolte ho \"namak **kahan** rakha hai?\" — wo \"teesri shelf\" batata hai (**indexOf**, position). Aur kabhi tum bolte ho \"jo bhi **sasta wala** namak ho wo laa do\" — ab dukandaar khud dhundh kar **packet hi** haath me deta hai (**find**). Ek hi sawal teen tarah se, aur JavaScript me har sawal ka ek alag method hai.`,
  points:[
    `**[[includes(value)]]** — \"ye value array me hai?\" Jawab sirf [[true]]/[[false]]. Dusra optional argument [[fromIndex]] hai (kahan se dhundhna shuru). Ye [[NaN]] ko bhi dhundh leta hai ([[[NaN].includes(NaN)]] → [[true]]). Sirf **primitive** values ke liye bharosemand hai.`,
    `**[[indexOf(value)]]** — \"kis position par hai?\" Pehla milne wala **index** deta hai, nahi mila to **[[-1]]**. [[lastIndexOf(value)]] wahi, par **peeche se** dhundhta hai (aakhri match ka index). Dono [[===]] se compare karte hain, isliye [[[NaN].indexOf(NaN)]] → [[-1]] (NaN khud ke barabar nahi hota).`,
    `**Object ya array dhundhna:** [[includes]] aur [[indexOf]] **reference** compare karte hain. [[[{ id: 1 }].includes({ id: 1 })]] → [[false]], kyunki dono alag objects hain (ek jaisa dikhna kaafi nahi). Objects ke liye **condition** wala method chahiye: [[find]] ya [[findIndex]].`,
    `**[[find(callback)]]** — pehla item deta hai jis par callback [[true]] de. Nahi mila to **[[undefined]]**. Aur jaise hi mil gaya, ruk jata hai (baaki items dekhta hi nahi). Ye \"id se user nikalo\" jaise kaamo ka roz ka tool hai: [[users.find(u => u.id === 7)]].`,
    `**[[findIndex(callback)]]** — [[find]] jaisa hi, par **item ki jagah index** deta hai, nahi mila to [[-1]]. Tab kaam aata hai jab tumhe us item ko **hatana ya badalna** ho ([[splice]] ya [[with]] ko index chahiye).`,
    `**[[findLast(callback)]]** aur **[[findLastIndex(callback)]]** — wahi, par **peeche se** dhundhte hain. Jaise \"is user ka sabse **aakhri** order\". (ES2023 me aaye; naye browsers/Node 18+ me chalte hain, purane me **verify karo**.)`,
    `**Callback ko kya milta hai:** [[(item, index, array)]]. Zyadatar sirf [[item]] chahiye hota hai, par index/array bhi hote hain jab zaroorat ho. Callback ka result **truthy/falsy** maana jata hai.`,
    `**Kaun sa kab:** value ka sirf \"hai ya nahi\" → [[includes]]. Value ki position → [[indexOf]]. Object/condition se **item** → [[find]]. Condition se **position** → [[findIndex]]. Aakhri match → [[findLast]]/[[findLastIndex]]. Aur agar \"koi bhi hai kya\" bas yahi jaanna hai to [[some]] (agla-agla topics me) sabse saaf padhta hai.`],
  code:{demo:false, src:`const nums = [4, 9, 2, 9, 7];
console.log(nums.includes(9));      // true
console.log(nums.indexOf(9));       // 1  (pehla 9)
console.log(nums.lastIndexOf(9));   // 3  (aakhri 9)
console.log(nums.indexOf(100));     // -1 (nahi mila)

const users = [
  { id: 1, name: "Asha", city: "Delhi" },
  { id: 2, name: "Bilal", city: "Pune" },
  { id: 3, name: "Chitra", city: "Delhi" },
];
console.log(users.find(u => u.id === 2));          // { id: 2, name: "Bilal", city: "Pune" }
console.log(users.find(u => u.id === 99));         // undefined
console.log(users.findIndex(u => u.city === "Delhi")); // 0
console.log(users.findLast(u => u.city === "Delhi"));  // { id: 3, name: "Chitra", ... }
console.log(users.findLastIndex(u => u.city === "Delhi")); // 2

console.log([{ id: 1 }].includes({ id: 1 }));      // false (alag objects)`, note:`**Value** dhundhni ho to [[includes]]/[[indexOf]]; **shart** se dhundhni ho to [[find]] family.`},
  mistakes:[
    `[[if (arr.indexOf(x))]] likhna. Agar [[x]] pehle seat (index 0) par hai to [[0]] falsy hai — \"nahi mila\" samajh liya jayega; aur [[-1]] truthy hai — \"mil gaya\" samajh liya jayega. Hamesha [[!== -1]] se compare karo ya seedha [[includes]] use karo.`,
    `Objects ke array me [[includes(obj)]] ya [[indexOf(obj)]] se naya bana hua jaisa object dhundhna. Wo kabhi nahi milega kyunki reference alag hai. [[find(o => o.id === 1)]] likho.`],
  quiz:[
    {q:`[[find]] aur [[findIndex]] me kya fark hai? Nahi milne par dono kya dete hain?`, a:`[[find]] **item** deta hai (nahi mila to [[undefined]]); [[findIndex]] **position** deta hai (nahi mila to [[-1]]).`},
    {q:`[[[NaN].includes(NaN)]] aur [[[NaN].indexOf(NaN)]] ka jawab kya hai?`, a:`[[true]] aur [[-1]]. [[includes]] NaN ko pehchanta hai; [[indexOf]] [[===]] se compare karta hai aur [[NaN === NaN]] false hota hai.`}],
  recap:`includes = hai ya nahi, indexOf = kahan, find = item shart se, findIndex = position shart se, findLast/findLastIndex = peeche se. Nahi mila: find/undefined, index/-1.`,
  can:[`Sahi search method chun sakte ho (value ya condition, item ya position, aage se ya peeche se)`, `[[-1]] aur [[undefined]] ke result ko galti se truthy/falsy samajhne se bach sakte ho`] },

{ i:4, slug:'array-map', icon:'repeat', title:'.map() — transform every element, returns new array',
  hook:`Sabzi mandi me **tamatar ki tokri** socho. Dukandaar har tamatar ko ek-ek karke uthata hai, dhota hai, aur chamka kar nayi tokri me rakh deta hai. Purani tokri jyon ki tyon pari hai, nayi tokri me utne hi tamatar hain — bas **chamke hue**. [[map]] yahi karta hai: har item par **ek hi kaam** chalata hai aur **naye array** me nateeja jama karta hai. Ginti wahi rehti hai, original array safe rehta hai.`,
  points:[
    `**Syntax:** [[const newArr = arr.map(function (item, index, array) { return ... })]]. Aam taur par arrow se: [[arr.map(x => x * 2)]]. Callback me teen cheezein milti hain: **[[item]]** (abhi wala), **[[index]]** (position), **[[array]]** (poora original). 90% me sirf [[item]] chahiye.`,
    `**Ye kya deta hai:** hamesha ek **naya array**, jiska **length original ke barabar** hota hai. Naye array ka har item = callback ka return value. Original array **kabhi nahi badalta** (map non-mutating hai).`,
    `**Return zaroori hai:** callback ka return value hi naya item banta hai. Agar [[{ }]] curly braces lagake [[return]] bhool gaye to har item [[undefined]] ho jayega. Arrow me **braces nahi** → implicit return; **braces hain** → [[return]] khud likho.`,
    `**Object return karna ho to bracket lagao:** [[users.map(u => ({ name: u.name }))]]. Bahar ki [[( )]] zaroori hain. Warna JS [[{ }]] ko function ka body samajhta hai, object nahi, aur tumhe [[undefined]] milta hai.`,
    `**Kaun se kaam:** (1) har value badalna — [[prices.map(p => p * 1.18)]]. (2) Objects me se ek field nikalna — [[users.map(u => u.name)]]. (3) Naya shape banana — [[{ id, label }]]. (4) Strings par kaam — [[names.map(n => n.trim())]]. (5) UI banana — React me [[items.map(i => <li>...</li>)]] se list render hoti hai.`,
    `**Chain karna:** [[map]] naya array deta hai, isliye aage [[.filter()]], [[.map()]], [[.reduce()]] seedhe laga sakte ho: [[arr.filter(...).map(...)]]. Ye JavaScript ka sabse saaf style hai: \"pehle chhaanto, phir badlo\".`,
    `**[[map(parseInt)]] ka mashhoor jaal:** [[[\"1\",\"2\",\"3\"].map(parseInt)]] → [[[1, NaN, NaN]]]! Kyunki [[map]] callback ko **teen** argument deta hai (item, index, array) aur [[parseInt]] ka doosra argument \"radix\" (base) hota hai — to [[parseInt(\"2\", 1)]] [[NaN]] ho jata hai. Safe: [[map(Number)]] ya [[map(s => parseInt(s, 10))]].`,
    `**[[map]] ka galat use:** sirf side effect (console.log, DOM me daalna, data bhejna) ke liye [[map]] mat chalao — nateeja ghoom hi jata hai aur phenk diya jata hai. Uske liye [[forEach]] ya [[for...of]]. Aur khali slots (holes) par [[map]] callback chalata hi nahi, wahan hole jyon ka tyon rehta hai.`],
  code:{demo:false, src:`const prices = [100, 250, 80];
const withGst = prices.map(p => p * 1.18);
console.log(withGst);   // [118, 295, 94.4]
console.log(prices);    // [100, 250, 80]  <- original safe

const users = [
  { id: 1, first: "Asha", last: "Rao" },
  { id: 2, first: "Bilal", last: "Khan" },
];
const names = users.map(u => u.first + " " + u.last);
console.log(names);     // ["Asha Rao", "Bilal Khan"]

// naya shape: object return karna ho to ( ) lagao
const cards = users.map(u => ({ key: u.id, title: u.first }));
console.log(cards);     // [{ key: 1, title: "Asha" }, { key: 2, title: "Bilal" }]

// index ka use
const numbered = ["chai", "samosa"].map((item, i) => (i + 1) + ". " + item);
console.log(numbered);  // ["1. chai", "2. samosa"]

// jaal
console.log(["1", "2", "3"].map(parseInt)); // [1, NaN, NaN]
console.log(["1", "2", "3"].map(Number));   // [1, 2, 3]`, note:`[[map]] = \"har ek ko badlo, count wahi rakho, naya array do\".`},
  mistakes:[
    `Curly braces ke andar [[return]] likhna bhool jana: [[arr.map(x => { x * 2 })]] → har item [[undefined]]. Ya to [[x => x * 2]] (bina braces) likho ya [[x => { return x * 2; }]].`,
    `[[map]] ko sirf loop ki tarah side effect ke liye chalana aur uska result use na karna. Result chahiye nahi to [[forEach]] ya [[for...of]] use karo; [[map]] se bekaar ka naya array banta hai.`],
  quiz:[
    {q:`[[[1, 2, 3].map(x => x * 2)]] ke baad original array kya hoga?`, a:`Wahi [[[1, 2, 3]]]. [[map]] original ko nahi badalta; wo [[[2, 4, 6]]] naya array deta hai.`},
    {q:`Arrow function me object return karna ho to [[u => { name: u.name }]] kyun kaam nahi karta?`, a:`Kyunki [[{ }]] ko JS function ka body maan leta hai, object nahi. [[u => ({ name: u.name })]] likho — bahar ki [[( )]] batati hain ki ye object hai.`}],
  recap:`map har item badal kar naya, barabar length ka array deta hai; original safe rehta hai; return mat bhoolo; object return ho to ( ) lagao.`,
  can:[`Array ke har item par kaam chalakar naya array bana sakte ho`, `[[map(parseInt)]] aur missing return jaise jaal pehchan sakte ho`] },
];
