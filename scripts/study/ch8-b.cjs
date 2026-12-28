// Stage 1.3 · Chapter c1-3-2 (Arrays & Objects — Daily Tools) · topics 5-9
module.exports = [
{ i:5, slug:'array-filter', icon:'filter', title:'.filter() — return elements passing test',
  hook:`Ghar me **chhalni** se aata chhante ho: baareek aata neeche gir jata hai, moti bhusi chhalni me reh jati hai. Chhalni ne aate ko **badla nahi**, bas ye tay kiya ki kaun **ruka rahega** aur kaun nahi. [[filter]] bhi yahi hai: har item par ek **sawal (shart)** poochta hai — \"tum pass ho?\" Jo \"haan\" bole wo naye array me aate hain, baaki bahar. Result me items utne ya usse **kam** ho sakte hain, zyada kabhi nahi.`,
  points:[
    `**Syntax:** [[arr.filter((item, index, array) => condition)]]. Callback ko [[true]]/[[false]] (ya koi bhi truthy/falsy value) lautana hai. Jin items par **truthy** mila wahi naye array me jate hain.`,
    `**Return:** hamesha ek **naya array**. Agar kisi ne pass nahi kiya to **khali array [[[]]]** milta hai — [[undefined]] nahi. Original array **nahi badalta**. Ye [[find]] se bada fark hai: [[find]] ek item (ya [[undefined]]) deta hai; [[filter]] hamesha array deta hai.`,
    `**Khali array ka jaal:** [[if (arr.filter(...))]] hamesha true hota hai, kyunki khali array bhi **truthy** hai! Pehle length dekho: [[if (arr.filter(...).length > 0)]] ya seedha [[some]] use karo.`,
    `**Items vahi rehte hain, badalte nahi:** [[filter]] items ka sirf chunav karta hai. Agar items objects hain to naye array me **wahi objects (same reference)** hote hain, copy nahi. Ek ko naye array me badla to original array me bhi badlega.`,
    `**[[filter(Boolean)]]:** ek famous shortcut jo saari **falsy** values hata deta hai ([[0]], [[\"\"]], [[null]], [[undefined]], [[NaN]], [[false]]). Khali strings ya [[null]] hatane ke liye mast hai, par dhyan rakho — **0 bhi chala jata hai**, jo kabhi sahi data hota hai (marks = 0).`,
    `**Hatane ka immutable tareeka:** kisi id wale item ko hatana ho to [[arr.filter(x => x.id !== id)]] — ye array ko badalta nahi, naya deta hai. React/Redux me state aise hi update hoti hai. Yaha [[splice]] se ye isliye behtar hai ki original safe rehta hai.`,
    `**Duplicates hatana:** [[arr.filter((x, i) => arr.indexOf(x) === i)]] — sirf wahi item rakho jo apni **pehli** position par ho. (Chhote array ke liye theek; bade ke liye [[new Set(arr)]] tez hai — ES6+ chapter me.)`,
    `**Chain me:** [[filter]] ko [[map]] ke saath lagaya jata hai: **pehle chhaanto, phir badlo**. [[users.filter(u => u.active).map(u => u.name)]] — chhote array par map chalega, to kaam bhi kam. Dhyan: [[filter]] beech me rukta nahi — poora array dekhta hai. Pehla hi chahiye to [[find]] use karo.`],
  code:{demo:false, src:`const marks = [35, 78, 0, 91, 42, 66];
const passed = marks.filter(m => m >= 40);
console.log(passed);   // [78, 91, 42, 66]
console.log(marks);    // [35, 78, 0, 91, 42, 66]  <- original safe

const nobody = marks.filter(m => m > 100);
console.log(nobody);   // []  (khali array, undefined nahi)
console.log(Boolean(nobody)); // true  (khali array bhi truthy!)

const users = [
  { id: 1, name: "Asha", active: true },
  { id: 2, name: "Bilal", active: false },
  { id: 3, name: "Chitra", active: true },
];
console.log(users.filter(u => u.active).map(u => u.name)); // ["Asha", "Chitra"]

// id se hatana (original nahi badalta)
const afterDelete = users.filter(u => u.id !== 2);
console.log(afterDelete.length, users.length); // 2 3

// filter(Boolean) ka jaal: 0 bhi hat gaya
console.log([0, 1, "", "hi", null, 5].filter(Boolean)); // [1, "hi", 5]`, note:`[[filter]] = \"sirf unko rakho jo shart pass karein\". Count kam ho sakta hai, items badalte nahi.`},
  mistakes:[
    `[[filter]] ke result ko seedha [[if]] me daalna ([[if (arr.filter(...))]]). Khali array bhi truthy hota hai, to condition hamesha chalti hai. [[.length]] check karo ya [[some]] use karo.`,
    `[[filter(Boolean)]] se sirf \"khali\" values hatane ki soch kar [[0]] ya [[false]] jaise sahi data ko bhi hata dena. Zaroorat ho to saaf likho: [[filter(x => x != null && x !== \"\")]].`],
  quiz:[
    {q:`[[[1, 2, 3, 4].filter(x => x % 2 === 0)]] ka result aur length kya hoga? Original kya hoga?`, a:`Result [[[2, 4]]], length 2. Original [[[1, 2, 3, 4]]] hi rahega, filter use nahi badalta.`},
    {q:`Ek item ko id se array me se hatana ho (original badle bina) to kya likhoge?`, a:`[[arr.filter(item => item.id !== idToRemove)]]. Ye naya array deta hai jisme wo item nahi hota.`}],
  recap:`filter shart pass karne walon ka naya (chhota ya barabar) array deta hai; khali array bhi truthy hai; items nahi badalte; hatane ke liye filter(x => x.id !== id).`,
  can:[`Kisi bhi shart se array chhaan sakte ho aur khali result ko sahi handle kar sakte ho`, `Original badle bina item hatana aur filter ke baad map chain karna aata hai`] },

{ i:6, slug:'array-reduce', icon:'calc', title:'.reduce() — accumulate to single value',
  hook:`Mahine ke aakhir me kirana dukaan wale **galla (cash box)** kholkar poore din ki parchiyan jodte hain: pehli parchi 120, usme doosri 80 jodi to 200, teesri 50 jodi to 250. Har parchi ke saath ek **chalta hua total** badhta jata hai, aur aakhir me ek hi number haath me aata hai. [[reduce]] yahi karta hai: poore array ko ek hi cheez me **sameit (reduce)** deta hai — wo cheez number ho sakti hai, object ho sakti hai, ya doosra array bhi. Isi liye ise sabse taqatwar array method kehte hain.`,
  points:[
    `**Syntax:** [[arr.reduce((acc, cur, index, array) => ..., initialValue)]]. **[[acc]]** (accumulator) = ab tak ka jama hua nateeja, **[[cur]]** = abhi wala item. Callback jo **return** karega wahi **agle round ka [[acc]]** ban jayega. Aakhri round ka [[acc]] hi poora reduce ka answer hai.`,
    `**Pehle round me kya hota hai?** Agar tumne [[initialValue]] diya (jaise [[0]]), to pehle round me [[acc = 0]] aur [[cur = arr[0]]]. Agar nahi diya, to [[acc = arr[0]]] aur [[cur = arr[1]]] — loop index 1 se shuru hota hai.`,
    `**Hamesha initialValue do.** Bina diye khali array par [[reduce]] **TypeError** fenkta hai (\"Reduce of empty array with no initial value\"). Aur kabhi-kabhi galat nateeja bhi deta hai (jaise objects ke array ka sum nikalte waqt pehla object hi [[acc]] ban jata hai). [[0]], [[\"\"]], [[[]]], [[{}]] — jo bhi tumhare answer ka shape hai wahi do.`,
    `**Sabse aam kaam — sum/total:** [[nums.reduce((s, n) => s + n, 0)]]. Isi me thoda badlav karke **max**, **min**, **average**, **count** nikal sakte ho. Jaise cart ka total: [[cart.reduce((t, i) => t + i.price * i.qty, 0)]].`,
    `**Object banana:** initialValue [[{}]] do aur har round me [[acc]] me key jodte jao. **Ginti (frequency):** [[acc[v] = (acc[v] || 0) + 1; return acc;]]. **Group by:** [[acc[k] = [...(acc[k] || []), item]; return acc;]] — key ke hisaab se items ko alag-alag dabbo me daalna. Aise \"array se object\" ke saare kaam [[reduce]] se hote hain.`,
    `**[[return acc]] mat bhoolo:** callback me [[acc]] ko badla par [[return]] nahi kiya to agle round me [[acc]] [[undefined]] ho jayega aur [[acc.x]] par error aayega. Arrow me braces ({}) lagao to [[return]] khud likhna hai.`,
    `**Reduce kisi bhi array method ko likh sakta hai:** [[map]], [[filter]], [[find]], [[flat]], sab [[reduce]] ke upar bane ja sakte hain (iska practice agle chapter ke \"Practice\" topic me karoge). Par saaf code ke liye jo method seedha ho wahi lagao — sum ke liye [[reduce]] theek hai, par sirf filter chahiye to [[filter]].`,
    `**Kab nahi:** agar [[reduce]] ka callback 8-10 lines ka ho gaya aur padhna mushkil ho raha ho to simple [[for...of]] loop likh do. \"Chhota aur samajhne wala\" jeet-ta hai. Naye browsers me group-by ke liye [[Object.groupBy]] bhi aa gaya hai (ES2024) — use karne se pehle support **verify karo**.`],
  code:{demo:false, src:`const prices = [100, 250, 50];
const total = prices.reduce((acc, p) => acc + p, 0);
console.log(total);   // 400
// acc=0,   p=100 -> 100
// acc=100, p=250 -> 350
// acc=350, p=50  -> 400

const max = [4, 9, 2].reduce((m, n) => (n > m ? n : m), -Infinity);
console.log(max);     // 9

// ginti: kisko kitne vote mile
const votes = ["A", "B", "A", "C", "A", "B"];
const count = votes.reduce((acc, v) => {
  acc[v] = (acc[v] || 0) + 1;
  return acc;               // return mat bhoolna
}, {});
console.log(count);   // { A: 3, B: 2, C: 1 }

// khali array + initialValue = safe
console.log([].reduce((a, b) => a + b, 0)); // 0
// khali array bina initialValue = TypeError
// [].reduce((a, b) => a + b);`, note:`Socho: **acc** = haath me jama hua thaila, **cur** = abhi ka item. Har round me thaila bhar ke wapas do.`},
  mistakes:[
    `[[initialValue]] na dena. Khali array par TypeError aata hai, aur objects ke array me pehla poora object hi [[acc]] ban jata hai, jisse total galat aata hai. Hamesha [[0]]/[[{}]]/[[[]]] do.`,
    `Callback se [[acc]] **return** karna bhool jana (khaaskar braces wale arrow me). Agle round me [[acc]] [[undefined]] hota hai aur [[Cannot read properties of undefined]] jaisa error aata hai.`],
  quiz:[
    {q:`[[[1, 2, 3].reduce((a, b) => a + b, 10)]] ka answer aur pehle round ka [[acc]] kya hai?`, a:`Answer [[16]]. Pehle round me [[acc = 10]], [[cur = 1]] → 11; phir 13; phir 16.`},
    {q:`[[reduce]] me [[initialValue]] dena kyun zaroori maana jata hai?`, a:`Khali array par bina initialValue ke TypeError aata hai, aur initialValue se answer ka shape (number/object/array) saaf rehta hai, jisse galat total ya galat type nahi banta.`}],
  recap:`reduce poore array ko ek value me sameit-ta hai: acc = ab tak ka nateeja, cur = abhi ka item, return = agla acc. Hamesha initialValue do aur acc return karo.`,
  can:[`Sum, max, count aur group jaisa koi bhi aggregate reduce se bana sakte ho`, `Callback me acc return karna aur initialValue dena yaad rakhte ho`] },

{ i:7, slug:'array-reduce-right', icon:'rotate', title:'.reduceRight() — reduce from right to left',
  hook:`Maan lo tumhare paas **kapde ki dukaan** ka purana khata hai: sabse naya hisaab **aakhri panne** par likha hai. Agar tumhe sabse naye entry se **piche ki taraf** chalte hue total nikalna ho, to tum aakhri panne se shuru karoge. [[reduceRight]] bilkul [[reduce]] jaisa hai — wahi acc, wahi cur — bas wo array ko **aakhri item se pehle item ki taraf** ghumata hai. Jodne-guna me ye farak nahi daalta, par jahan **order matter karta hai** (ghatana, string jodna, functions lagana) wahan answer hi badal jata hai.`,
  points:[
    `**Syntax bilkul reduce jaisa:** [[arr.reduceRight((acc, cur, index, array) => ..., initialValue)]]. Fark sirf **direction** ka hai: pehle round me [[cur]] **aakhri item** hota hai, aur index [[length - 1]] se girte hue [[0]] tak jata hai.`,
    `**Array ulta nahi hota:** [[reduceRight]] array ko reverse nahi karta, bas padhta ulte kram me hai. Original array wahi rehta hai. Aur [[initialValue]] ke baare me [[reduce]] wale saare niyam yahan bhi lagte hain: khali array par bina initialValue ke TypeError.`,
    `**Kab fark padta hai?** Sirf tab jab operation ka **order matter** karta ho — jaise ghatana (-), bhaag (/), string jodna, ya function lagana. Jodna ya guna (+, *) me fark nahi padta, kyunki 1+2+3 aur 3+2+1 same hain.`,
    `**Ghatane ka udaharan:** [[[10, 3, 2].reduce((a, b) => a - b)]] = (10-3)-2 = [[5]], jabki [[reduceRight]] = (2-3)-10 = [[-11]]. Ek hi array, do alag answers — direction ne farq daala.`,
    `**Right-associative cheezein:** power ([[2 ** 3 ** 2]] = 2^(3^2) = 512, na ki (2^3)^2 = 64) jaise right se bandhne wale operations [[reduceRight]] se naturally likhe jate hain.`,
    `**Function composition:** [[compose(f, g, h)(x)]] ka matlab hai [[f(g(h(x)))]] — **sabse daayen wala function pehle** chalta hai. Ye [[reduceRight]] ka sabse mashhoor use hai: [[fns.reduceRight((acc, fn) => fn(acc), input)]]. Iska ulta (**pipe**, left se right) [[reduce]] se banta hai. Functional programming aur Redux/middleware jaisi libraries me ye pattern dikhta hai.`,
    `**Ulte kram me nayi cheez banana:** [[[\"a\",\"b\",\"c\"].reduceRight((s, ch) => s + ch, \"\")]] → [[\"cba\"]] (string reverse). Par asli kaam me [[toReversed]] / [[[...arr].reverse()]] ke baad seedha kaam karna zyada padhne me aasaan hota hai.`,
    `**Sach kahun to:** [[reduceRight]] bahut kam use hota hai. Isko jaan lena zaroori hai ki jab order matter kare tab ye hai, aur interview me ye puchha ja sakta hai. Roz ke kaam me [[reduce]] hi chalta hai.`],
  code:{demo:false, src:`// Jodne me fark nahi padta
console.log([1, 2, 3].reduce((a, b) => a + b, 0));       // 6
console.log([1, 2, 3].reduceRight((a, b) => a + b, 0));  // 6

// Ghatane me padta hai
console.log([10, 3, 2].reduce((a, b) => a - b));         // 5   ((10-3)-2)
console.log([10, 3, 2].reduceRight((a, b) => a - b));    // -11 ((2-3)-10)

// String ko ulta karna
console.log(["a", "b", "c"].reduceRight((s, ch) => s + ch, "")); // "cba"

// Power: right se bandhta hai -> 2 ** (3 ** 2)
console.log([2, 3, 2].reduceRight((acc, x) => x ** acc)); // 512

// compose: sabse daayen function pehle chalta hai
const add1 = n => n + 1;
const double = n => n * 2;
const compose = (...fns) => input => fns.reduceRight((acc, fn) => fn(acc), input);
console.log(compose(add1, double)(5)); // add1(double(5)) = 11`, note:`Pehle round me **aakhri** item milta hai: [[reduceRight]] ka matlab \"peeche se shuru\".`},
  mistakes:[
    `Sochna ki [[reduceRight]] array ko ulta kar deta hai. Wo sirf ulte kram me padhta hai; array jyon ka tyon rehta hai. Aur sum jaisi commutative operations me [[reduce]] aur [[reduceRight]] ka nateeja same hota hai, to bina wajah [[reduceRight]] mat lagao.`,
    `Compose (right se left) aur pipe (left se right) ko ulta likh dena. [[compose(f, g)(x)]] = [[f(g(x))]] (g pehle); [[pipe(f, g)(x)]] = [[g(f(x))]] (f pehle). Ek me [[reduceRight]], doosre me [[reduce]].`],
  quiz:[
    {q:`[[[10, 3, 2].reduceRight((a, b) => a - b)]] ka answer kya hai aur [[reduce]] se alag kyun?`, a:`[[-11]]. [[reduceRight]] peeche se chalta hai: pehle [[acc = 2]], [[cur = 3]] → -1; phir [[cur = 10]] → -11. Ghatana order par depend karta hai, isliye answer badal gaya.`},
    {q:`[[reduceRight]] kab sach me kaam aata hai?`, a:`Jab operation ka order matter kare: function composition (right se left), right-associative operations jaise power, ya jab ulte kram me kuch banana ho.`}],
  recap:`reduceRight = reduce, par aakhri item se pehle ki taraf. Fark sirf tab jab order matter kare (ghatana, string, compose); array ulta nahi hota.`,
  can:[`Batao ki reduce aur reduceRight kab same aur kab alag answer denge`, `reduceRight se compose function ka rough idea samajh aur likh sakte ho`] },

{ i:8, slug:'array-foreach', icon:'repeat', title:'.forEach() — iterate for side effects, returns undefined',
  hook:`Shaadi ke baad **mithai ke dibbe** baante ja rahe hain. Bhaiya ek-ek mehmaan ke paas jaata hai aur dibba pakda deta hai. Isme koi **nayi list** nahi banti, bas **har mehmaan ko ek kaam** (dibba dena) karna hota hai. Aakhir me bhaiya ke haath me kuch wapas nahi aata — sirf kaam hua. [[forEach]] bilkul aisa hai: har item par ek kaam chalata hai (kuch print karna, kisi ko bhejna, page me kuch dikhana) aur **kuch return nahi karta**.`,
  points:[
    `**Syntax:** [[arr.forEach((item, index, array) => { ... })]]. Har item par callback ek baar chalta hai, upar se neeche, **order me**. Aam taur par sirf [[item]] (aur kabhi [[index]]) chahiye.`,
    `**Return:** [[forEach]] hamesha **[[undefined]]** lautata hai. Isliye [[const r = arr.forEach(...)]] karna bekaar hai, aur isko chain nahi kar sakte ([[.forEach(...).map(...)]] error dega — [[undefined]] par [[.map]] nahi hota).`,
    `**Side effect kya hota hai?** Aisa kaam jo function ke **bahar** kuch badle ya dikhaye: [[console.log]], page me HTML daalna, server ko bhejna, bahar ke kisi variable ko badalna. Jahan **data se data** banana ho wahan [[map]]/[[filter]]/[[reduce]]; jahan \"bas kaam kar do\" wahan [[forEach]].`,
    `**Beech me rok nahi sakte:** [[forEach]] me [[break]] aur [[continue]] **nahi chalte**. Callback ke andar [[return]] likhne se sirf **us ek round** ka callback khatam hota hai (loop ke [[continue]] jaisa), loop nahi rukta. Rukna ho to [[for...of]] + [[break]], ya [[some]]/[[every]] use karo.`,
    `**Async ka bada jaal:** [[arr.forEach(async (x) => { await save(x); })]] — [[forEach]] callback ke [[await]] ka **intezaar nahi karta**; sab ek saath shuru ho jate hain aur [[forEach]] turant khatam. Ek-ek karke chalana ho to [[for...of]] ke andar [[await]]; sab ek saath chalakar intezaar karna ho to [[await Promise.all(arr.map(...))]]. (Poori kahani Async chapter me.)`,
    `**Khali slots (holes):** [[map]] ki tarah [[forEach]] bhi sparse array ke khali slots par callback nahi chalata. Isliye [[Array(3).forEach(...)]] kuch nahi karega.`,
    `**Chalte-chalte array badalna:** [[forEach]] ke andar usi array me [[push]]/[[splice]] karoge to ghumne wala kram bigad sakta hai. Shuru me hi jitne items the unhi par ghumta hai (length baad me nahi badhta), par hataane par items **chhut** sakte hain. Aisa mat karo; naya array bana lo.`,
    `**Doosre loop se mukabla:** [[for]] sabse tez aur flexible; [[for...of]] saaf aur [[break]]/[[await]] ke saath dosti; [[forEach]] chhota aur declarative par [[break]]/[[await]] nahi. Zyada tar kaam me [[for...of]] ya [[forEach]] dono chalte hain — style tay karo aur uspar tikke raho.`],
  code:{demo:false, src:`const items = ["chai", "samosa", "jalebi"];

items.forEach((item, i) => {
  console.log((i + 1) + ". " + item);
});
// 1. chai
// 2. samosa
// 3. jalebi

const r = items.forEach(x => x);
console.log(r);   // undefined  (forEach kuch return nahi karta)

// bahar ka total badalna = side effect
let total = 0;
[10, 20, 30].forEach(n => { total += n; });
console.log(total);  // 60

// return se loop nahi rukta, sirf wo round khatam
const seen = [];
[1, 2, 3, 4].forEach(n => {
  if (n === 2) return;       // sirf ye round skip
  seen.push(n);
});
console.log(seen);  // [1, 3, 4]

// rukna ho to for...of
for (const n of [1, 2, 3, 4]) {
  if (n === 3) break;
  console.log(n);   // 1, 2
}`, note:`**Naya array chahiye → map. Sirf kaam karna hai → forEach. Beech me rukna hai → for...of.**`},
  mistakes:[
    `[[forEach]] ke andar [[break]] ya [[continue]] likhna (SyntaxError) ya [[return]] se pura loop rokne ki ummeed karna. [[return]] sirf us ek callback ko khatam karta hai; loop poora chalta hai. [[for...of]] ya [[some]] use karo.`,
    `[[forEach(async ...)]] me [[await]] lagakar sochna ki ek-ek karke chalega. [[forEach]] intezaar nahi karta. [[for...of]] ke andar [[await]] likho ya [[Promise.all(arr.map(...))]] use karo.`],
  quiz:[
    {q:`[[forEach]] kya return karta hai aur isse kya dikkat aati hai?`, a:`[[undefined]]. Isliye uska nateeja kisi variable me nahi rakh sakte aur [[.map]]/[[.filter]] jaisa chain nahi kar sakte.`},
    {q:`[[forEach]] me [[return]] likhne se kya hota hai?`, a:`Sirf wahi ek callback call khatam hoti hai (jaise loop ka [[continue]]); poora [[forEach]] baki items par chalta rehta hai.`}],
  recap:`forEach har item par kaam chalata hai, undefined lautata hai, break nahi hota, aur async callbacks ka intezaar nahi karta. Data banana ho to map/filter/reduce.`,
  can:[`Samajh sakte ho kab forEach, kab map aur kab for...of lagana hai`, `forEach ke break aur await ke jaal ko pehchan kar bach sakte ho`] },

{ i:9, slug:'array-some-every', icon:'check', title:'.some() and .every() — short-circuit boolean checks',
  hook:`Class teacher ne poochha: \"Kya class me **koi bhi** bachcha aaj fail hua?\" Teacher list dekhti hai, **pehla fail** mila to turant bol deti hai \"haan\" aur baaki naam dekhti hi nahi. Doosra sawal: \"Kya **sab ke sab** bachche pass hue?\" Yahan **pehla fail** milte hi turant \"nahi\" bol deti hai. Pehla sawal [[some]] hai, doosra [[every]]. Dono sirf **haan/na (true/false)** dete hain aur jaise hi jawab pakka ho jaye, ruk jate hain.`,
  points:[
    `**[[some(callback)]]** — \"kya **kam se kam ek** item shart pass karta hai?\" Jaise hi pehla [[true]] mila, [[true]] return aur **loop ruk gaya**. Koi nahi mila to [[false]].`,
    `**[[every(callback)]]** — \"kya **sabke sab** items shart pass karte hain?\" Jaise hi pehla [[false]] mila, [[false]] return aur **loop ruk gaya**. Sab pass ho gaye to [[true]].`,
    `**Short-circuit ka matlab:** jawab pakka hone par baaki items check hi nahi hote. Isse kaam bachta hai (bade arrays me tez) aur aise callbacks jinme side effect ya mehenga kaam ho, wo bhi kam chalte hain. Dhyan rakho ki callback me [[console.log]] daaloge to tum dekhoge ki sab items par nahi chala.`,
    `**Khali array ka rule (bahut poochha jata hai):** [[[].some(...)]] → **[[false]]** (koi hai hi nahi). [[[].every(...)]] → **[[true]]** (kisi ne shart todi hi nahi — ise \"vacuous truth\" kehte hain). Isliye form validation me dhyan rakho: khali array par [[every]] hamesha pass dikhata hai.`,
    `**[[some]] vs [[includes]]/[[find]]:** value dhundhni ho to [[includes]]; item chahiye to [[find]]; sirf \"hai ya nahi\" aur wo bhi shart se — to [[some]] sabse saaf padhta hai. [[users.some(u => u.isAdmin)]] seedha angrezi jaisa padhta hai.`,
    `**Dono ek doosre ke ulte hain:** [[arr.every(c)]] barabar hai [[!arr.some(x => !c(x))]] ke, aur [[arr.some(c)]] barabar hai [[!arr.every(x => !c(x))]] ke. Jo bhi padhne me aasaan lage wahi likho.`,
    `**Real use:** form ke saare fields bhare hain? [[fields.every(f => f.value.trim() !== \"\")]]. Cart me koi out-of-stock item hai? [[cart.some(i => i.stock === 0)]]. User ke paas required permission hai? [[required.every(p => perms.includes(p))]]. Saare marks pass? [[marks.every(m => m >= 40)]].`,
    `**Callback ko kya milta hai:** wahi [[(item, index, array)]]. Return value truthy/falsy se maani jati hai, par saaf rakhne ke liye seedha [[true]]/[[false]] wale conditions likho.`],
  code:{demo:false, src:`const marks = [72, 85, 38, 90];

console.log(marks.some(m => m < 40));    // true   (38 mil gaya, 90 tak gaya hi nahi)
console.log(marks.every(m => m >= 40));  // false  (38 par ruk gaya)
console.log(marks.every(m => m > 0));    // true

// short-circuit dekho
[5, 12, 8].some(n => {
  console.log("check", n);   // check 5, check 12  (8 tak nahi pahunche)
  return n > 10;
});

// khali array ka rule
console.log([].some(x => x > 0));    // false
console.log([].every(x => x > 0));   // true  (!)

// real use
const required = ["read", "write"];
const perms = ["read", "write", "delete"];
console.log(required.every(p => perms.includes(p))); // true

const cart = [{ n: "pen", stock: 3 }, { n: "ink", stock: 0 }];
console.log(cart.some(i => i.stock === 0));          // true`, note:`**some = koi ek bhi, every = sab ke sab.** Dono jawab milte hi ruk jate hain.`},
  mistakes:[
    `Khali array par [[every]] ko [[false]] samajhna. [[[].every(...)]] [[true]] deta hai. Validation me pehle [[arr.length > 0]] bhi check karo agar \"kam se kam ek hona chahiye\" ho.`,
    `[[some]]/[[every]] ke bajaye [[filter(...).length > 0]] ya poora [[forEach]] likhna. Wo poore array par chalte hain, jabki [[some]]/[[every]] pehle jawab par ruk jate hain aur padhne me bhi saaf hain.`],
  quiz:[
    {q:`[[[3, 5, 7].some(n => n % 2 === 0)]] aur [[[3, 5, 7].every(n => n % 2 === 1)]] ke jawab kya hain?`, a:`Pehla [[false]] (koi even nahi). Doosra [[true]] (saare odd hain).`},
    {q:`[[[].every(x => false)]] kya deta hai aur kyun?`, a:`[[true]]. Khali array me koi item hai hi nahi jo shart tode, isliye \"sab pass\" maana jata hai (vacuous truth).`}],
  recap:`some = kam se kam ek pass, every = sabke sab pass; dono short-circuit karte hain; khali array par some false, every true.`,
  can:[`Form/cart/permission jaise checks some aur every se saaf likh sakte ho`, `Khali array ke result aur short-circuit ka behaviour samjha sakte ho`] },
];
