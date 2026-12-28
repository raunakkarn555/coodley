// Stage 1.3 · Chapter c1-3-2 (Arrays & Objects — Daily Tools) · topics 10-14
module.exports = [
{ i:10, slug:'array-flat-flatmap', icon:'layers', title:'.flat(depth) and .flatMap() — flatten nested arrays',
  hook:`Tiffin carrier me **dabbe ke andar dabba, uske andar aur ek dabba** hota hai: upar sabzi, uske andar chhota dabba achaar ka, uske andar ek aur chhoti katori. Khaana khana ho to tumhe sab dabbe **kholkar ek thali me** daalna padta hai. Nested array bhi aisa hi dabbe-ke-andar-dabba hai, aur [[flat]] use ek **seedhi thali** me badal deta hai. [[flatMap]] ek aur chalaaki karta hai: pehle har dabbe par ek kaam (map), aur turant uska ek-level khol dena.`,
  points:[
    `**Nested array kya hai:** array ke andar array — [[[1, [2, 3], [4, [5]]]]]. Ye tab milta hai jab API se \"orders ki list, har order me items ki list\" aati hai, ya jab [[map]] har item ke liye ek array lautata hai.`,
    `**[[flat(depth)]]:** ek **naya** array lautata hai jisme andar ke arrays ko **depth** level tak khol diya jata hai. **Default depth = 1** (sirf ek level). @@[1, [2, [3]]].flat()@@ → [[[1, 2, [3]]]]. Teen level ho to [[flat(2)]]; kitna bhi gehra ho to [[flat(Infinity)]].`,
    `**Depth ka matlab:** [[0]] = kuch nahi kholta. [[1]] = andar ke arrays ke items bahar. [[2]] = unke andar ke bhi. Jab gehraai pata na ho to [[Infinity]] — par sirf tab jab tumhe sach me poora seedha chahiye.`,
    `**[[flat]] khali slots hata deta hai:** [[[1, , 3].flat()]] → [[[1, 3]]]. (Ye array ke holes ka ek side-effect hai.) Strings ko [[flat]] nahi kholta — [[[\"ab\"].flat()]] → [[[\"ab\"]]].`,
    `**[[flatMap(callback)]]:** pehle [[map]], phir result par **sirf [[flat(1)]]**. Ek hi call me. [[sentences.flatMap(s => s.split(\" \"))]] — har sentence ke shabdon ka array bana, aur sabko ek seedhi list me jod diya.`,
    `**[[flatMap]] ki khaas takat — items ko 0, 1 ya zyada me badalna:** callback agar **[[[]]]** (khali array) lautaye to wo item **gayab** ho jata hai (filter jaisa). Agar **[[[x]]]** lautaye to ek item. Agar **[[[x, y]]]** lautaye to ek ke do ban gaye. Isse \"filter + map\" ek hi pass me ho jata hai.`,
    `**[[flatMap]] sirf ek level kholta hai:** gehra khulwana ho to [[map(...).flat(2)]]. Aur [[flatMap]] ka callback jo kuch lautaye wo array hona zaroori nahi; non-array bhi chalta hai (wo seedha ek item ban jata hai) — par naya parhne wala bhram me pad sakta hai, isliye array hi lautao.`,
    `**Purana tareeka:** [[arr.reduce((a, b) => a.concat(b), [])]] ya [[[].concat(...arr)]]. Ye ab bhi dikhta hai, par [[flat]] saaf hai. Naye code me [[flat]]/[[flatMap]] use karo.`],
  code:{demo:false, src:`const nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat());          // [1, 2, 3, 4, [5, 6]]   (1 level)
console.log(nested.flat(2));         // [1, 2, 3, 4, 5, 6]
console.log(nested.flat(Infinity));  // [1, 2, 3, 4, 5, 6]

// flatMap = map + flat(1)
const lines = ["jai hind", "chai peelo"];
console.log(lines.map(l => l.split(" ")));      // [["jai","hind"], ["chai","peelo"]]
console.log(lines.flatMap(l => l.split(" ")));  // ["jai","hind","chai","peelo"]

// flatMap se filter + map ek saath: khali array = item gayab
const nums = [1, 2, 3, 4, 5];
const evenSquares = nums.flatMap(n => (n % 2 === 0 ? [n * n] : []));
console.log(evenSquares);            // [4, 16]

// ek ke do bana do
console.log([1, 2].flatMap(n => [n, n * 10])); // [1, 10, 2, 20]

// orders -> saare items
const orders = [
  { id: 1, items: ["pen", "ink"] },
  { id: 2, items: ["copy"] },
];
console.log(orders.flatMap(o => o.items));     // ["pen", "ink", "copy"]`, note:`**flat** sirf kholta hai; **flatMap** pehle badalta hai phir ek level kholta hai.`},
  mistakes:[
    `[[flat()]] ko poora flatten karne wala samajhna. Default depth 1 hai, isliye @@[1, [2, [3]]].flat()@@ me [[[3]]] ab bhi nested rehta hai. Poora kholna ho to [[flat(Infinity)]].`,
    `[[flatMap]] se do level khulne ki ummeed karna. [[flatMap]] sirf ek level kholta hai. Do level ke liye [[map(...).flat(2)]] likho.`],
  quiz:[
    {q:`@@[[1, 2], [3, [4]]].flat()@@ ka result kya hai?`, a:`[[[1, 2, 3, [4]]]]. Default depth 1 hai, to sirf bahar ke level ke arrays khule; [[[4]]] abhi bhi nested hai.`},
    {q:`[[flatMap]] me callback se khali array [[[]]] lautaye to kya hota hai?`, a:`Wo item result se **hat jata hai**. Isliye [[flatMap]] filter aur map ko ek saath kar leta hai.`}],
  recap:`flat(depth) nested array ko kholta hai (default 1 level); flatMap = map + flat(1), aur khali array lautane se item hat jata hai.`,
  can:[`Nested array ko flat(1), flat(2) ya flat(Infinity) se seedha kar sakte ho`, `flatMap se filter + map ek hi pass me likh sakte ho`] },

{ i:11, slug:'array-slice-spread-copy', icon:'copy', title:'.slice() — extract without mutation, spread — copy',
  hook:`Kitab ke ek chapter ki **photocopy** nikalwani ho to tum kitab ke panne **faadte nahi** — copier machine me rakh kar kuch panne ki copy leke aate ho. Original kitab jyon ki tyon. [[slice]] bhi yahi hai: array ka ek hissa **nikaal kar naye array me** deta hai, original ko chhoota bhi nahi. Aur [[[...arr]]] (spread) poori kitab ki photocopy hai. Saath hi ek khatarnak baat bhi yaad rakhni hai: ye photocopy **upar-upar ki** hoti hai (shallow).`,
  points:[
    `**[[slice(start, end)]]:** index [[start]] se shuru karke [[end]] se **pehle tak** (end shamil **nahi**) ke items ka **naya array**. [[[10,20,30,40].slice(1, 3)]] → [[[20, 30]]]. Original **nahi badalta** — isi liye ye mutating [[splice]] se alag hai.`,
    `**Shortcuts:** [[slice(2)]] = index 2 se aakhir tak. [[slice()]] (bina argument) = poore array ki copy. [[slice(0, 2)]] = pehle 2 items. [[end]] length se bada ho to bhi error nahi, bas aakhir tak jata hai.`,
    `**Negative index:** [[slice(-2)]] = aakhri 2 items. [[slice(1, -1)]] = pehla aur aakhri chhodkar beech ke sab. Negative ginti peeche se hoti hai. (Ye [[at()]] jaisa hi socho: -1 matlab aakhri.)`,
    `**Spread se copy:** [[const copy = [...arr]]] — naye array me saare items **ek-ek karke** daal deta hai. Padhne me saaf aur aaj ka sabse aam tareeka. [[slice()]], [[Array.from(arr)]], [[arr.concat()]] bhi shallow copy dete hain; fark sirf likhne ka hai.`,
    `**Spread se jodna/daalna:** do arrays jodne ke liye [[[...a, ...b]]]. Beech me item daalne ke liye [[[...arr.slice(0, i), x, ...arr.slice(i)]]] — splice jaisa kaam, par original ko chhue bina. Shuru me [[[x, ...arr]]], aakhir me [[[...arr, x]]].`,
    `**Immutable update ka teen-kadam saath:** **add** → [[[...arr, item]]]; **remove** → [[arr.filter(x => x.id !== id)]]; **update** → [[arr.map(x => x.id === id ? { ...x, done: true } : x)]]. React/Redux me state ko aise hi badla jata hai, kabhi [[push]]/[[splice]] se nahi.`,
    `**Pagination:** [[items.slice((page - 1) * size, page * size)]] — page number se ek page ke items. Ye [[slice]] ka sabse mashhoor real use hai.`,
    `**Shallow ka matlab:** copy sirf **upar ki level** nayi hoti hai. Agar array ke andar objects/arrays hain to naye array me bhi **wahi objects (wahi pata)** hote hain. Ek me badlav karoge to dono array me dikhega. Ye khatarnak baat poori tarah **Shallow vs deep copy** topic me aayegi.`],
  code:{demo:false, src:`const a = [10, 20, 30, 40, 50];
console.log(a.slice(1, 3));   // [20, 30]   (end shamil nahi)
console.log(a.slice(2));      // [30, 40, 50]
console.log(a.slice(-2));     // [40, 50]
console.log(a.slice(1, -1));  // [20, 30, 40]
console.log(a);               // [10, 20, 30, 40, 50]  <- original safe

const copy = [...a];          // copy
copy.push(60);
console.log(a.length, copy.length);  // 5 6

const joined = [...[1, 2], ...[3, 4]];
console.log(joined);          // [1, 2, 3, 4]

// beech me daalna (original ko chhue bina)
const inserted = [...a.slice(0, 2), 99, ...a.slice(2)];
console.log(inserted);        // [10, 20, 99, 30, 40, 50]

// pagination
const page = 2, size = 2;
console.log(a.slice((page - 1) * size, page * size)); // [30, 40]

// shallow copy ka jaal
const rows = [{ n: 1 }];
const rowsCopy = [...rows];
rowsCopy[0].n = 99;
console.log(rows[0].n);       // 99  <- andar ka object share hua`, note:`Copy chahiye to [[[...arr]]]; tukda chahiye to [[slice]]. Dono original nahi badalte.`},
  mistakes:[
    `[[slice]] aur [[splice]] ko ek samajhna. [[slice]] sirf copy me tukda deta hai (safe); [[splice]] original array me se items hata/badal deta hai (mutating). Naam me [[p]] wala [[splice]] \"surgery\" hai.`,
    `[[[...arr]]] ko deep copy samajhna. Andar ke objects dono arrays me share hote hain. Nested data ko safely copy karna ho to [[structuredClone]] (aage ka topic) use karo.`],
  quiz:[
    {q:`[[[5, 6, 7, 8].slice(1, 3)]] aur [[[5, 6, 7, 8].slice(-1)]] kya dete hain?`, a:`[[[6, 7]]] (index 1 se 3 se pehle tak) aur [[[8]]] (aakhri item ka array).`},
    {q:`Array ke beech me original badle bina item kaise daaloge?`, a:`[[[...arr.slice(0, i), item, ...arr.slice(i)]]] — i se pehle ka hissa, naya item, aur baaki hissa naye array me.`}],
  recap:`slice(start, end) naya tukda deta hai (end shamil nahi, negative chalta hai); [...arr] shallow copy hai; add/remove/update ke immutable tareeke slice, spread, filter, map se bante hain.`,
  can:[`slice se kisi bhi hisse ko (peeche se bhi) nikal sakte ho aur pagination bana sakte ho`, `Spread se array copy, join aur beech me insert bina original badle kar sakte ho`] },

{ i:12, slug:'array-join-concat-indexof-vs-includes', icon:'link', title:'.join(), .concat(), .indexOf() vs includes',
  hook:`**Phool-wala** mala banata hai: alag-alag phoolon ko dhaage me **piro** kar ek lambi mala bana deta hai. Wo dhaaga hi [[join]] ka **separator** hai — comma ho, space ho, ya kuch bhi. Aur railway me **do train ke dibbe jodna** ho to ek ke peeche doosri ke dibbe lagte hain — wo [[concat]] hai. Ye dono methods chhote lagte hain par roz kaam aate hain: array ko ek string me badalna aur do arrays ko ek karna. Aur ant me ek decision: \"mujhe sirf haan/na chahiye ya position bhi?\" — [[includes]] ya [[indexOf]].`,
  points:[
    `**[[join(separator)]]:** array ke saare items ko ek **string** me jodta hai, beech me [[separator]] lagakar. Default separator **comma** hai: [[[1,2,3].join()]] → [[\"1,2,3\"]]. [[join(\" \")]] space se, [[join(\"\")]] bina kisi gap ke, [[join(\" - \")]] kuch bhi.`,
    `**[[join]] ke chhote niyam:** [[null]] aur [[undefined]] items **khali string** ban jate hain ([[[1, null, 3].join(\"-\")]] → [[\"1--3\"]]). Nested array ho to wo bhi andar se join hoke aata hai (@@[1,[2,3]].join(\"-\")@@ → [[\"1-2-3\"]]). Original array nahi badalta. [[toString()]] asal me [[join(\",\")]] hi hai.`,
    `**Kaam ke combos:** string ulta karna — [[str.split(\"\").reverse().join(\"\")]]. Words ko capital karna — [[str.split(\" \").map(w => w[0].toUpperCase() + w.slice(1)).join(\" \")]]. URL ya CSV line banana — [[parts.join(\"/\")]], [[row.join(\",\")]]. [[split]] aur [[join]] jodi ki tarah kaam karte hain (string ↔ array).`,
    `**[[concat(...values)]]:** original ko chhue bina **naya array** deta hai jisme original ke baad diye hue items/arrays jude hote hain. [[[1,2].concat([3,4], 5)]] → [[[1,2,3,4,5]]]. Array arguments ko **ek level** kholkar jodta hai; nested arrays ke andar ke arrays nahi khulte.`,
    `**[[concat]] vs spread:** [[a.concat(b)]] aur [[[...a, ...b]]] ek jaisa nateeja dete hain. Spread aaj ke code me zyada aam hai (ek hi syntax se item aur array dono jod sakte ho aur beech me kuch bhi daal sakte ho); [[concat]] purane code me milega, to padhna aana chahiye.`,
    `**Ab decision — [[includes]] ya [[indexOf]]** (dono kya karte hain wo **Array search** topic me padh chuke ho). Yahan sirf chunav: sirf \"hai ya nahi\" chahiye to **[[includes]]** — [[if (list.includes(x))]] seedha padhta hai. **Position** chahiye (us item par kuch karna hai, ya pehla/aakhri alag) to **[[indexOf]]**/[[lastIndexOf]].`,
    `**Do bareeq fark:** (1) **NaN** — [[includes]] use dhundh leta hai, [[indexOf]] nahi. (2) **Return type** — [[includes]] [[true/false]], [[indexOf]] number: nahi mila to [[-1]]. Isliye [[if (arr.indexOf(x))]] khatarnak hai (index 0 falsy aur -1 truthy). Agar [[indexOf]] lagana hi hai to [[if (arr.indexOf(x) !== -1)]] likho.`,
    `**Doosra argument [[fromIndex]]:** dono me hai — [[arr.includes(x, 3)]] index 3 se dhundhna shuru. Negative diya to peeche se ginti ([[-2]] = aakhri do me se). Strings par bhi [[includes]], [[indexOf]] ek jaise chalte hain, bas wahan substring dhundhte hain.`],
  code:{demo:false, src:`const parts = ["home", "blog", "post-1"];
console.log(parts.join("/"));     // "home/blog/post-1"
console.log(parts.join());        // "home,blog,post-1"
console.log(parts.join(""));      // "homeblogpost-1"
console.log([1, null, 3].join("-")); // "1--3"

// split + join: string ulta karna
console.log("namaste".split("").reverse().join("")); // "etsaman"

// concat: nayi array, original safe
const a = [1, 2];
const b = a.concat([3, 4], 5);
console.log(b);   // [1, 2, 3, 4, 5]
console.log(a);   // [1, 2]
console.log(a.concat([[9, 9]])); // [1, 2, [9, 9]]  (sirf ek level khula)
console.log([...a, ...[3, 4], 5]); // [1, 2, 3, 4, 5] (spread se wahi)

// includes vs indexOf
const list = [NaN, 5, "x"];
console.log(list.includes(NaN));  // true
console.log(list.indexOf(NaN));   // -1   (NaN === NaN false)
console.log(list.includes(5));    // true
console.log(list.indexOf(5));     // 1
console.log(list.indexOf("zzz")); // -1`, note:`**Haan/na** → [[includes]]. **Kahan** → [[indexOf]]. Aur [[indexOf]] ke result ko hamesha [[!== -1]] se check karo.`},
  mistakes:[
    `[[join]] ko array me hi rakhne wala samajhna. [[join]] ek **string** lautata hai; uspar array methods ([[.map]], [[.push]]) nahi chalte. Aur [[join]] se pehle items me [[null]]/[[undefined]] ho to wo khali ban jate hain.`,
    `[[if (arr.indexOf(x))]] likhna. Index 0 par mile to [[0]] falsy hai (\"nahi mila\" samajh liya), nahi mila to [[-1]] truthy hai (\"mil gaya\" samajh liya). [[includes]] use karo ya [[!== -1]] likho.`],
  quiz:[
    {q:`[[[\"a\", \"b\", \"c\"].join(\" + \")]] aur @@[1, 2].concat([3], [4, [5]])@@ ke answer kya hain?`, a:`[[\"a + b + c\"]] aur [[[1, 2, 3, 4, [5]]]] — concat sirf ek level kholta hai, to [[[5]]] nested hi rehta hai.`},
    {q:`[[includes]] aur [[indexOf]] me do bade farak batao.`, a:`(1) [[includes]] NaN dhundh leta hai, [[indexOf]] nahi. (2) [[includes]] true/false deta hai, [[indexOf]] position ya [[-1]].`}],
  recap:`join array ko string banata hai (default separator comma), concat/spread arrays jodte hain, haan/na ke liye includes aur position ke liye indexOf (aur -1 se compare karo).`,
  can:[`Array se string aur string se array (split + join) ka rasta pakka kar sakte ho`, `includes aur indexOf me sahi chunav kar sakte ho aur [[-1]] ka jaal pehchan sakte ho`] },

{ i:13, slug:'array-sorting', icon:'move', title:'Array sorting — comparator function, locale-aware sort',
  hook:`School me **line banwate** waqt teacher kehti hai \"height ke hisaab se lag jao\". Do bachche aamne-saamne aate hain; teacher dekhti hai kaun lamba hai aur use peeche bhej deti hai. Poori line is **do-do ki tulna** se bani. JavaScript ka [[sort]] bhi yahi karta hai — par use ye tulna **tum** sikhate ho: ek chhota function (comparator) jo do items dekhkar bataye \"pehle kaun\". Agar tum kuch nahi sikhaoge, to wo **sab kuch ko akshar (text) maan kar** sort kar dega, aur numbers bigad jayenge.`,
  points:[
    `**Default sort ki sachchai:** bina comparator ke [[sort()]] har item ko **string** me badalta hai aur **UTF-16 code order** me lagata hai. Isliye [[[10, 9, 1].sort()]] → [[[1, 10, 9]]] aur [[[\"b\", \"B\", \"a\"].sort()]] → [[[\"B\", \"a\", \"b\"]]] (capital akshar pehle aate hain).`,
    `**Comparator function:** [[sort((a, b) => ...)]]. Ye do items leta hai aur ek **number** lautata hai. **Negative** → [[a]] pehle. **Positive** → [[b]] pehle. **Zero** → jyon ke tyon (barabar). Bas itna contract hai.`,
    `**Numbers:** ascending [[(a, b) => a - b]], descending [[(a, b) => b - a]]. Subtraction isiliye kaam karta hai ki wo negative/zero/positive deta hai. Par bahut bade ya Infinity wale numbers me dhyan rakho ([[Infinity - Infinity]] = NaN).`,
    `**Objects ke field se:** [[users.sort((a, b) => a.age - b.age)]]. Strings ke field se: [[a.name.localeCompare(b.name)]] — **[[a.name > b.name]] jaisa boolean mat lautao**. Boolean ko number me badla jata hai (true=1, false=0) aur kabhi bhi negative nahi aata; sort galat chalega.`,
    `**[[localeCompare]] — bhasha ke hisaab se sort:** [[\"a\".localeCompare(\"B\")]] insaani order deta hai (a, B, c), na ki code order. Options: [[a.localeCompare(b, \"en\", { sensitivity: \"base\" })]] (A aur a barabar), aur **[[{ numeric: true }]]** se \"file2\" ko \"file10\" se pehle rakhta hai. Hindi/Indian naamon ke liye locale diya ja sakta hai ([[\"hi\"]]); browser/Node ke ICU support par depend karta hai — **verify karo**.`,
    `**Ek se zyada shart (multi-key):** [[(a, b) => a.city.localeCompare(b.city) || a.age - b.age]]. Pehli tulna barabar nikli (0 = falsy) to [[||]] dusri tulna chalata hai. Pehle sheher, phir umar.`,
    `**Stable sort:** aaj ke JS (ES2019 se) me [[sort]] **stable** hai: jin items ki tulna barabar nikle wo apna **purana aapsi order** banaye rakhte hain. Isse tum pehle ek key se sort karke phir doosri key se sort kar sakte ho.`,
    `**Mutation aur [[undefined]]:** [[sort]] **original array badal deta hai** aur wahi array lautata hai. Copy pe karna ho to [[[...arr].sort(...)]] ya [[arr.toSorted(...)]] (ES2023). [[undefined]] values comparator ko diye bina **hamesha aakhir me** jati hain. **Random shuffle** ke liye [[sort(() => Math.random() - 0.5)]] mat likho — ye uniform nahi hota; Fisher-Yates algorithm use karo.`],
  code:{demo:false, src:`console.log([10, 9, 1].sort());                   // [1, 10, 9]   (text order)
console.log([10, 9, 1].sort((a, b) => a - b));    // [1, 9, 10]
console.log([10, 9, 1].sort((a, b) => b - a));    // [10, 9, 1]
console.log(["b", "B", "a"].sort());              // ["B", "a", "b"]
console.log(["b", "B", "a"].sort((x, y) => x.localeCompare(y))); // ["a", "b", "B"]

console.log(["file10", "file2", "file1"].sort((a, b) =>
  a.localeCompare(b, "en", { numeric: true })
));                                               // ["file1", "file2", "file10"]

const people = [
  { name: "Zoya", city: "Pune", age: 22 },
  { name: "Aman", city: "Delhi", age: 30 },
  { name: "Ravi", city: "Delhi", age: 25 },
];
// pehle sheher, phir umar
people.sort((a, b) => a.city.localeCompare(b.city) || a.age - b.age);
console.log(people.map(p => p.name));   // ["Ravi", "Aman", "Zoya"]

// original bachana ho to copy par sort
const marks = [3, 1, 2];
const asc = [...marks].sort((a, b) => a - b);
console.log(marks, asc);                // [3, 1, 2] [1, 2, 3]

// jaal: boolean comparator galat hai
console.log([3, 1, 2].sort((a, b) => a > b)); // order bharosemand nahi`, note:`Comparator ka kaam: **negative = a pehle, positive = b pehle, zero = barabar**. Strings ke liye [[localeCompare]].`},
  mistakes:[
    `Numbers par bina comparator ke [[sort()]] chalana. [[[100, 20, 3].sort()]] → [[[100, 20, 3]]] (text order). Hamesha [[(a, b) => a - b]].`,
    `Comparator me boolean lautana ([[(a, b) => a > b]]). Ye kabhi negative nahi lautata, isliye order galat/browser-dependent hota hai. Number lautao: [[a - b]] ya [[localeCompare]].`],
  quiz:[
    {q:`[[[5, 25, 100].sort()]] ka nateeja kya aata hai aur use kaise theek karoge?`, a:`[[[100, 25, 5]]] — kyunki default sort text order me chalta hai (\"100\" < \"25\" < \"5\"). Theek: [[sort((a, b) => a - b)]].`},
    {q:`Pehle sheher ke naam se, phir umar se sort karne wala comparator likho.`, a:`[[(a, b) => a.city.localeCompare(b.city) || a.age - b.age]] — sheher barabar ho (0, falsy) tabhi [[||]] doosri tulna chalata hai.`}],
  recap:`Default sort text order me chalta hai; numbers ke liye (a, b) => a - b; strings ke liye localeCompare; multi-key me || se jodo; sort original ko badalta hai (copy par karo).`,
  can:[`Numbers, strings aur objects ko kisi bhi key se, ascending/descending sort kar sakte ho`, `Multi-key, locale-aware aur copy-par-sort ka pattern likh sakte ho`] },

{ i:14, slug:'objects-literal-dot-bracket', icon:'braces', title:'Objects — literal syntax, dot vs bracket notation, computed keys',
  hook:`Tumhara **Aadhaar card** dekho: naam, janm-tithi, pata, number — har cheez ke saamne ek **label** aur uski **value**. Label se value dhundhna aasaan hai (\"pata\" dekho to ghar ka pata mil jata hai) aur card me koi **fixed order** zaroori nahi. JavaScript ka **object** bilkul aisa hi hai: **naam-wali cheezon (key: value)** ka ek dabba. Array me cheezein **number** (index) se milti hain, object me **naam** (key) se. Real duniya ka sab kuch — user, product, order — object me hi aata hai.`,
  points:[
    `**Object literal:** [[const user = { name: \"Asha\", age: 21, city: \"Delhi\" };]]. Curly braces ke andar [[key: value]] ke jode, **comma** se alag. Har jode ko **property** kehte hain. Khali object [[{}]].`,
    `**Keys ke niyam:** key hamesha **string (ya Symbol)** hoti hai. Number likhoge ([[{ 1: \"a\" }]]) to wo bhi string \"1\" ban jati hai. Simple naam (letters, digits, [[_]], [[$]], digit se shuru nahi) ho to quotes ki zaroorat nahi; space ya hyphen wali key quotes me likho: [[{ \"first-name\": \"Asha\" }]].`,
    `**Dot notation:** [[user.name]]. Chhota aur saaf. Ye tab kaam karta hai jab key ka naam **tumhe pehle se pata ho** aur wo simple identifier ho.`,
    `**Bracket notation:** [[user[\"name\"]]]. Andar string (ya koi bhi expression) hota hai. **Ye tab zaroori hai jab** (1) key variable me ho ([[const k = \"age\"; user[k]]]), (2) key me space/hyphen ho ([[user[\"first-name\"]]]), (3) key digit se shuru ho. [[user.k]] ka matlab hai \"k naam ki key\", variable [[k]] ki value nahi.`,
    `**Computed keys (literal ke andar):** [[{ [expr]: value }]] — square brackets me jo expression ho, uska **nateeja** key banta hai. [[const field = \"email\"; const o = { [field]: \"a@b.in\" }]] → [[{ email: \"a@b.in\" }]]. Dynamic form fields, counters (frequency object) aur reducer me khoob kaam aata hai.`,
    `**Jodna, badalna, hatana:** [[user.email = \"a@b.in\"]] nayi key jodta hai, [[user.age = 22]] purani value badalta hai, [[delete user.city]] key hata deta hai. [[const]] object par bhi ye sab chalta hai — [[const]] sirf variable ko dobara assign hone se rokta hai.`,
    `**Jo key nahi hai:** [[user.phone]] → **[[undefined]]** (error nahi). Par agar **beech ka hissa hi nahi hai** — [[user.address.city]] jab [[user.address]] undefined ho — to **TypeError**. Bachne ka tareeka [[?.]] (optional chaining) hai, jo pehle padh chuke ho aur aage gehrai me aayega.`,
    `**Key hai ya nahi:** [[\"age\" in user]] → [[true]] (key maujood, value kuch bhi, [[undefined]] bhi). [[user.age !== undefined]] se alag baat: ek key ki value [[undefined]] ho sakti hai aur phir bhi key maujood hai. Aur objects **reference** se compare hote hain: [[{} === {}]] → [[false]]; do alag objects ek jaise dikhne par bhi barabar nahi.`,
    `**Order ka niyam:** integer jaisi keys ([[\"1\"]], [[\"2\"]]) pehle, **chhote se bade** order me; baaki keys **jis order me banayi** us order me. Isliye object ko \"order wala dabba\" maan kar uspar mat chalo — order chahiye to array.`],
  code:{demo:false, src:`const user = {
  name: "Asha",
  age: 21,
  "first-name": "Asha",        // hyphen => quotes
  address: { city: "Delhi" },  // object ke andar object
};

console.log(user.name);           // "Asha"
console.log(user["first-name"]);  // "Asha"   (dot nahi chalega)
const key = "age";
console.log(user[key]);           // 21       (variable se)
console.log(user.key);            // undefined (isme "key" naam ki key dhundhi)

// computed key
const field = "email";
const withMail = { name: "Asha", [field]: "asha@mail.in" };
console.log(withMail);            // { name: "Asha", email: "asha@mail.in" }

user.age = 22;                    // badla
user.phone = "99999";             // jodi
delete user["first-name"];        // hatayi
console.log(user.phone, user.pincode); // "99999" undefined

console.log("age" in user);       // true
console.log({} === {});           // false  (alag objects)

// beech ka hissa nahi hai to TypeError
// console.log(user.work.company); // user.work undefined hai -> TypeError
console.log(user.work?.company);  // undefined (?. se safe)`, note:`Naam pata hai → **dot**. Naam variable me hai ya ajeeb hai → **bracket**. Naam banana hai → **[expr]: value**.`},
  mistakes:[
    `Variable ke andar rakhi key ke liye dot use karna: [[obj.key]]. Wo \"key\" naam ki property dhundhta hai. Variable ki value chahiye to [[obj[key]]] likho.`,
    `Do alag objects ko [[===]] se compare karna ([[{a:1} === {a:1}]] → [[false]]). Objects ka compare **reference** se hota hai. Value ka compare karna ho to key-by-key ya JSON string compare karo.`],
  quiz:[
    {q:`[[const k = \"city\"; const o = { city: \"Pune\" };]] ke baad [[o.k]] aur [[o[k]]] kya dete hain?`, a:`[[o.k]] → [[undefined]] (\"k\" naam ki key nahi hai). [[o[k]]] → [[\"Pune\"]] (k ki value \"city\" thi, wahi key use hui).`},
    {q:`[[const o = { [\"a\" + \"b\"]: 1 }]] me key kya banegi?`, a:`[[\"ab\"]] — computed key me square brackets ke andar ka expression chalta hai aur uska nateeja key banta hai: [[{ ab: 1 }]].`}],
  recap:`Object = key: value ke jode. Naam pata ho to dot, variable/ajeeb naam ho to bracket, key banana ho to [expr]: value. Missing key undefined deti hai; beech ka hissa missing ho to TypeError.`,
  can:[`Object banakar uski values padh, badal, jod aur hata sakte ho`, `Dot aur bracket notation me sahi chunav karke dynamic keys use kar sakte ho`] },
];
