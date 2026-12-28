// Stage 1.3 · Chapter c1-3-1 (JS Core — The Non-Negotiables) · topics 0-5
module.exports = [
{ i:0, slug:'how-js-runs', icon:'cpu', title:'How JS runs — single-threaded, synchronous execution model, JIT compilation',
  hook:`Ek chhoti si dhaba socho jisme **sirf ek rasoiya** hai. Order slip aati hai, wo ek-ek karke banata hai — pehla order khatam hoga tabhi doosra shuru. JavaScript bhi aisi hi hai: **ek hi kaarigar (single thread)**, ek samay par ek hi kaam, upar se neeche line by line. Is ek baat ko samajh liya to aage ke aadhe bugs (khaaskar async wale) tum pehle hi pakad loge.`,
  points:[
    `**Single-threaded:** JS ke paas **ek call stack** hota hai — yani ek samay par sirf ek line chalti hai. Do kaam "ek saath" nahi chalte; ek khatam hoga tabhi doosra shuru hoga.`,
    `**Synchronous execution:** code upar se neeche, line by line chalta hai. Har function call stack par chadhta hai (push), kaam karke utar jata hai (pop). Function ke andar function bulaya to wo uske upar chadhta hai — jaise thaliyon ki dher: **sabse upar wali pehle** uthti hai.`,
    `**Execution context:** jab file chalna shuru karti hai to pehle ek **global context** banta hai (variables aur functions ke liye jagah taiyaar). Phir har function call par ek naya context. Isi ke andar variables, scope aur [[this]] ka hisaab rehta hai.`,
    `**Blocking = sabko rokna:** koi bhaari kaam (jaise [[while (true) {}]] ya 10 lakh items ka loop) chal raha ho to **poora page freeze** ho jata hai — click, scroll kuch nahi chalta, kyunki rasoiya busy hai. Isliye lambe kaam todte hain ya async/Web Worker se karte hain.`,
    `**JIT compilation:** JS engine (Chrome aur Node me **V8**, Firefox me **SpiderMonkey**, Safari me **JavaScriptCore**) code ko sirf "padh-padh ke" nahi chalata. Pehle parse karke bytecode banata hai aur chalata hai; jo hissa **baar-baar chalta (hot)** hai use chalte-chalte **machine code me optimize** kar deta hai. Ise **JIT (Just-In-Time)** kehte hain — isi se aaj ki JS tez hai.`,
    `**Phir async kaise hota hai?** JS khud ek kaam karti hai, par browser ke paas aur "kaarigar" hain (timer, network, file). JS unhe kaam saunp kar aage badh jati hai, aur jawab aane par **event loop** use wapas bulata hai. Poori kahani Async chapter me aayegi — abhi yaad rakho: **JS ek, browser kai.**`],
  code:{demo:false, src:`console.log("1: chai chadhao");
setTimeout(() => console.log("3: timer ka kaam (baad me)"), 0);
console.log("2: biscuit nikalo");

// Output:
// 1: chai chadhao
// 2: biscuit nikalo
// 3: timer ka kaam (baad me)`, note:`0 ms ka timer bhi neeche ki chalti hui lines ke **baad** hi chalta hai — rasoiya pehle apni abhi ki line (call stack) khatam karta hai.`},
  mistakes:[
    `Sochna ki "JS ek saath kai kaam kar leti hai" — nahi, ek samay par ek hi line chalti hai. Async ka matlab "**baad me chalao**" hai, "ek saath chalao" nahi.`,
    `Bhaari loop ya [[alert()]] jaisi cheez beech me chala dena — poora page atak jata hai (blocking).`],
  quiz:[
    {q:`[[setTimeout(f, 0)]] ke neeche 3 [[console.log]] hain. Kaun pehle chalega?`, a:`Neeche ke teeno [[console.log]] pehle. Timer ka function tabhi chalta hai jab call stack khali ho jaye.`},
    {q:`JS single-threaded hai to browser me timer aur network kaise chalte rehte hain?`, a:`Wo kaam browser ke apne hisse (Web APIs) karte hain. Jawab aane par event loop callback ko JS ke call stack par bhejta hai.`}],
  recap:`JS = ek rasoiya, ek call stack, line by line. JIT use tez banata hai; async ka khel baad me.`,
  can:[`Samjha sakte ho ki JS ko single-threaded kyun kehte hain`, `Chhote code ka output order bata sakte ho (sync lines pehle, timer baad me)`] },

{ i:1, slug:'variables-var-let-const', icon:'variable', title:'Variables — var (hoisted, function scope), let (block scope), const (block scope, no reassign)',
  hook:`Ghar me **steel ke dabbe** hote hain jin par naam ki chit lagi hoti hai — "chini", "haldi", "chawal". Chit dekho, andar ka saaman mil jata hai. JavaScript me variable wahi dabba hai: ek **naam** jiske andar koi value rakhi hai. Dabbe teen tarah ke hain — [[var]] (purana, dhokhebaaz), [[let]] (badal sakne wala) aur [[const]] (taala-band naam).`,
  points:[
    `**Variable kya hai:** value ko yaad rakhne wala naam. [[let age = 21;]] — "age" naam ke dabbe me 21 rakh diya. Naam case-sensitive hai ([[age]] aur [[Age]] alag), digit se shuru nahi hota, spaces nahi, aur camelCase me likhte hain ([[userName]]).`,
    `**[[const]]** — block scope, **dobara assign nahi** ho sakta. Ye tumhara default hona chahiye. Dhyan do: [[const]] ka matlab "naam kisi aur value par nahi jayega" hai, "andar ka object nahi badlega" nahi. [[const user = {}; user.name = "A";]] chalta hai.`,
    `**[[let]]** — block scope, **dobara assign** ho sakta hai: counter, total, loop ka index. Same naam do baar [[let]] se declare karoge to SyntaxError.`,
    `**[[var]]** — purana tareeka. **Function scope** hai (block ka lihaaz nahi), same naam dobara declare ho jata hai, aur hoist hota hai (value [[undefined]] ke saath). Naye code me [[var]] mat likho; purana code padhne ke liye samajhna zaroori hai.`,
    `**Declare vs assign:** [[let x;]] sirf dabba banata hai (value [[undefined]]). [[x = 5;]] usme value rakhta hai. [[const]] ko declare karte waqt hi value deni padti hai.`,
    `**Niyam:** pehle [[const]], zaroorat pade to [[let]], [[var]] kabhi nahi. Padhne wale ko turant pata chal jata hai ki kaun si value badalti hai.`],
  code:{demo:false, src:`const school = "Coodley";       // badla nahi jayega
let marks = 40;
marks = 55;                     // let: dobara assign OK
// school = "Other";            // TypeError: Assignment to constant variable

const student = { name: "Asha" };
student.name = "Riya";          // OK: naam wahi, andar ka saaman badla

if (true) {
  var a = "var bahar bhi dikhta";
  let b = "let sirf yahin";
}
console.log(a);                 // "var bahar bhi dikhta"
console.log(typeof b);          // "undefined" (b block se bahar nahi)`, note:`[[var]] if-block se bahar "leak" ho gaya, [[let]] nahi — yahi sabse bada fark hai.`},
  mistakes:[
    `[[const]] ko "bilkul na badalne wali" cheez samajhna — object/array ke andar ke items badal sakte hain ([[Object.freeze]] alag cheez hai).`,
    `[[let]]/[[const]] likhna bhool jana: [[count = 5;]] (bina keyword) sloppy mode me chupke se **global** variable bana deta hai.`],
  quiz:[
    {q:`[[const arr = [1, 2]; arr.push(3);]] — error aayega?`, a:`Nahi. [[arr]] naam wahi array pakde hai; array ke andar badlav allowed hai. Error tab aata jab [[arr = [9]]] likhte.`},
    {q:`Naye code me kaun sa keyword avoid karna chahiye aur kyun?`, a:`[[var]] — function scope, dobara declare ho jana aur hoisting ki wajah se bugs.`}],
  recap:`Pehle [[const]], zaroorat par [[let]], [[var]] kabhi nahi.`,
  can:[`Teeno keywords ka fark bata sakte ho`, `Bina soche [[const]] chuno aur zaroorat par hi [[let]] par jao`] },

{ i:2, slug:'primitive-types', icon:'cube', title:'Primitive types — string, number, boolean, null, undefined, symbol, BigInt',
  hook:`Kirana dukaan par jo cheezein **gino ya naapo** — ek packet, ek litre, "haan/na" — wo simple cheezein hain. JS me aisi **sabse chhoti, simple values** ko **primitive** kehte hain. Inki sirf **7 jaatiyan** hain. Baaki sab kuch (array, function, object) ek alag, badi category me aata hai.`,
  points:[
    `**string** — text: [["Namaste"]], [['Hi']]. Quotes ke andar hai to string. [["5"]] number nahi, text hai.`,
    `**number** — saare numbers ek hi type me: [[42]], [[3.14]], [[-7]]. Khaas values: [[Infinity]] aur [[NaN]] (Not-a-Number, par type phir bhi number hai!).`,
    `**boolean** — sirf [[true]] ya [[false]]. Haan/na ka switch.`,
    `**undefined** — "dabba bana hai par kuch rakha nahi gaya"; JS khud deti hai. **null** — "maine jaanbujh kar khaali rakha hai"; tum likhte ho.`,
    `**symbol** — hamesha unique pehchaan: [[Symbol("id")]] ek doosre ke barabar kabhi nahi hote. Object ke chhupe hue keys ke kaam aata hai (ES6+ chapter).`,
    `**bigint** — bahut bade integers: [[123456789012345678901234567890n]] (aakhir me [[n]]). Normal number [[Number.MAX_SAFE_INTEGER]] (9007199254740991) ke baad exact nahi rehta.`,
    `**Primitive ka rule:** ye **immutable** hain (badal nahi sakte, sirf nayi value ban sakti hai) aur **value se compare** hote hain: [["a" === "a"]] true. Object **reference se** compare hote hain: [[{} === {}]] false.`],
  code:{demo:false, src:`let name = "Asha";        // string
let age = 21;             // number
let isStudent = true;     // boolean
let city;                 // undefined (kuch rakha nahi)
let phone = null;         // null (jaanbujh kar khaali)
const id = Symbol("id");  // symbol
const big = 9007199254740993n; // bigint

console.log(typeof name, typeof age, typeof big); // string number bigint

let a = 10; let b = a; b = 20;
console.log(a, b);        // 10 20  (primitive ki copy ban gayi)

const x = { v: 1 }; const y = x; y.v = 2;
console.log(x.v);         // 2  (x aur y same object ko dekhte hain)`, note:`Primitive copy hote hain, objects ka sirf "pata" (reference) copy hota hai — isi se aage ke bahut bugs samajh aayenge.`},
  mistakes:[
    `[[null]] aur [[undefined]] ko ek hi cheez samajhna — dono "khaali" hain par matlab alag: pehla jaanbujh kar, doosra "abhi tak kuch nahi".`,
    `Sochna ki [[NaN]] ka type "NaN" hota hai — [[typeof NaN]] [["number"]] deta hai.`],
  quiz:[
    {q:`JS ke 7 primitive types ke naam batao.`, a:`string, number, boolean, null, undefined, symbol, bigint. Baaki sab object hai.`},
    {q:`[[let p = "hi"; p[0] = "H";]] ke baad [[p]] kya hoga?`, a:`Wahi [["hi"]]. Strings immutable hain; naya text chahiye to nayi string banao: [[p = "H" + p.slice(1)]].`}],
  recap:`7 primitives: string, number, boolean, null, undefined, symbol, bigint. Copy value ki hoti hai; object ka reference copy hota hai.`,
  can:[`Saare 7 primitive types naam se bata sakte ho`, `Samjha sakte ho ki primitive aur object copy karne par alag kyun behave karte hain`] },

{ i:3, slug:'typeof-operator', icon:'scan', title:'typeof — all return values, typeof null === "object" bug',
  hook:`Mohalle ka chaukidaar har aane wale ko dekh kar ek parchi par likhta hai — "doodhwala", "daakiya", "mehmaan". [[typeof]] bhi wahi chaukidaar hai: kisi bhi value ko dekh kar uski **jaati ek chhote text (string)** me bata deta hai. Par kabhi-kabhi chaukidaar se **purani galti** ho jati hai — jaise null ko "object" likh dena!`,
  points:[
    `**Syntax:** [[typeof value]] ya [[typeof(value)]] — dono chalte hain; ye operator hai, function nahi. Hamesha ek **string** lautata hai.`,
    `**Saare 8 jawab:** [["string"]], [["number"]], [["boolean"]], [["undefined"]], [["symbol"]], [["bigint"]], [["object"]], [["function"]].`,
    `**Galti #1 — [[typeof null]] === [["object"]]:** 1995 ka purana bug hai. Itni websites is par nirbhar ho gayi ki ise sudhara nahi gaya. Null check ke liye [[value === null]] likho.`,
    `**Function special hai:** [[typeof function(){}]] → [["function"]], jabki function asal me object hi hai. Class bhi [["function"]] deti hai.`,
    `**Array aur Date bhi [["object"]]:** [[typeof []]] → [["object"]]. Array pehchanne ke liye [[Array.isArray(x)]].`,
    `**Bina declare kiye variable par safe:** [[typeof naamNahiHai]] error nahi deta, [["undefined"]] deta hai. (Par [[let]]/[[const]] ke TDZ me ye bhi ReferenceError deta hai — Hoisting topic me.)`,
    `**[[NaN]]** par bhi [[typeof]] [["number"]] hi deta hai.`],
  code:{demo:false, src:`console.log(typeof "hi");        // "string"
console.log(typeof 42);          // "number"
console.log(typeof NaN);         // "number"
console.log(typeof 10n);         // "bigint"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object"  <- purana bug
console.log(typeof [1, 2]);      // "object"
console.log(typeof function () {}); // "function"
console.log(typeof naamNahiHai); // "undefined" (error nahi aata)

console.log(Array.isArray([1, 2]));  // true
const v = null;
console.log(v === null);             // true  (null check ka sahi tareeka)`, note:`[[typeof]] primitives aur function ke liye bharosemand hai; null aur array ke liye alag check chahiye.`},
  mistakes:[
    `[[typeof x === "object"]] likh kar maan lena ki "ye object hai" — [[null]] aur array bhi [["object"]] dete hain.`,
    `Result ko galat spelling ya galat case se compare karna ([["Number"]], [["undefind"]]) — galti chup-chaap [[false]] deti hai, error nahi.`],
  quiz:[
    {q:`[[typeof typeof 1]] kya dega?`, a:`[["string"]] — andar wala [["number"]] deta hai, aur wo khud ek string hai.`},
    {q:`Value array hai ya nahi, kaise check karoge?`, a:`[[Array.isArray(value)]]. [[typeof]] [["object"]] dega jo kaafi nahi.`}],
  recap:`[[typeof]] ek string deta hai. Khatre: [[null]] → [["object"]], array → [["object"]]. Inke liye [[=== null]] aur [[Array.isArray]].`,
  can:[`Kisi bhi value ka [[typeof]] result bata sakte ho`, `Null aur array ko sahi tareeke se pakad sakte ho`] },

{ i:4, slug:'type-coercion', icon:'swap', title:'Type coercion — implicit vs explicit, truthy/falsy rules, Abstract Equality Algorithm',
  hook:`Sabzi mandi me tum bolo "teen kilo aloo" aur dukaandaar **khud samajh leta hai** ki "teen" matlab 3. Kabhi tum kehte ho "5 aur 3" aur wo "53" bana deta hai! JS bhi **khud-ba-khud** ek type ko doosre type me badal deti hai — ise **type coercion** kehte hain. Kabhi ye madad karta hai, kabhi bhayanak bug banata hai. Isliye iske niyam jaanna zaroori hai.`,
  points:[
    `**Explicit coercion** (tumne khud kaha): [[Number("42")]], [[String(42)]], [[Boolean(0)]], [[parseInt("42px")]]. Saaf aur safe.`,
    `**Implicit coercion** (JS ne chupke se kiya): [["5" * 2]] → 10, [["5" + 2]] → [["52"]], [[if ("hello")]] → truthy. Bugs yahin se aate hain.`,
    `**[[+]] ka niyam:** agar koi ek side **string** hai to [[+]] jodta nahi, **text jod deta** hai (concatenation). Baaki [[-]], [[*]], [[/]] hamesha **number** banate hain. Isliye [["10" - 2]] = 8 par [["10" + 2]] = [["102"]].`,
    `**Number() ke niyam:** [[Number("")]] → 0, [[Number(" 42 ")]] → 42, [[Number("12px")]] → [[NaN]], [[Number(true)]] → 1, [[Number(null)]] → 0, [[Number(undefined)]] → [[NaN]].`,
    `**[[==]] (loose) vs [[===]] (strict):** [[===]] type aur value dono dekhta hai, koi coercion nahi. [[==]] pehle type ek jaisa banata hai, phir compare karta hai. Isliye [[0 == "0"]] true, par [[0 === "0"]] false.`,
    `**Abstract Equality Algorithm (== ke andar), aasaan roop me:** (1) type same ho to [[===]] jaisa. (2) [[null == undefined]] true — aur ye dono kisi aur ke barabar nahi. (3) number vs string → string ko number banao. (4) boolean ho to pehle use number (0/1) banao. (5) object vs primitive → object ko primitive banao ([[valueOf]]/[[toString]]). (6) [[NaN]] kisi ke barabar nahi, khud ke bhi nahi.`,
    `**Niyam:** hamesha [[===]] aur [[!==]]. Ek jaayaz apvaad: [[x == null]] jo [[null]] aur [[undefined]] dono pakadta hai (team ka style dekh lo).`],
  code:{demo:false, src:`console.log("5" + 3);        // "53"   (string jeeti, text jud gaya)
console.log("5" - 3);        // 2      (- hamesha number)
console.log(+"42", +"");     // 42 0
console.log(Number("12px")); // NaN
console.log(Number(null), Number(undefined)); // 0 NaN

console.log(0 == "0");       // true  (string -> number)
console.log(0 === "0");      // false
console.log(null == undefined);  // true
console.log(null == 0);      // false (null sirf undefined ke barabar)
console.log([] == false);    // true  (dono 0 ban jaate hain) - ajeeb!
console.log(NaN == NaN);     // false`, note:`Ajeeb results se daro mat — bas [[===]] likho aur type khud badlo ([[Number()]], [[String()]]).`},
  mistakes:[
    `Form input ki value ([[input.value]]) hamesha **string** hoti hai — [[value + 1]] text jod deta hai ([["5" + 1]] → [["51"]]). Pehle [[Number()]] karo.`,
    `[[==]] likhna aur sochna ki "sahi hi chalega" — [[[] == false]] jaisi cheezein [[true]] aa jaati hain.`],
  quiz:[
    {q:`[["10" + 5]], [["10" - 5]], [["10" * "2"]] — teeno ke jawab?`, a:`[["105"]], 5, 20.`},
    {q:`[[null == undefined]] aur [[null === undefined]]?`, a:`true aur false — loose me dono "khaali" maane jaate hain, strict me type alag hai.`}],
  recap:`[[+]] string dekhe to text jodta hai; baaki operators number banate hain. Hamesha [[===]]; type badalna ho to [[Number()]]/[[String()]] khud likho.`,
  can:[`Kisi bhi [[+]] ya [[==]] expression ka result soch kar bata sakte ho`, `Form ki string values ko sahi tareeke se number banate ho`] },

{ i:5, slug:'falsy-values', icon:'ban', title:'Falsy values — false, 0, -0, 0n, "", null, undefined, NaN — all 8',
  hook:`Exam me tumhe 0 marks mile ya sheet **khaali** chhodi — dono me teacher ke liye "kuch nahi mila" hi hai. JavaScript ke paas bhi **8 aisi "khaali/nakaam" values** hain jo [[if]] ke andar **false** ki tarah behave karti hain. Inhe **falsy** kehte hain. Baaki sab kuch **truthy** hai — chahe wo khaali array hi kyun na ho!`,
  points:[
    `**Saare 8 falsy:** [[false]], [[0]], [[-0]], [[0n]] (BigInt zero), [[""]] (khaali string), [[null]], [[undefined]], [[NaN]]. Bas — itni hi list hai.`,
    `**Baaki sab truthy:** [["0"]], [["false"]], [[" "]] (space wali string), [[[]]], [[{}]], [[function(){}]], [[Infinity]], [[-1]] — jo bhi upar ki list me nahi.`,
    `**Kahan kaam aata hai:** [[if (value)]], [[while (value)]], [[!value]], [[value && ...]], ternary — jahan bhi boolean chahiye wahan JS value ko Boolean me badal leti hai.`,
    `**Boolean me badalne ke tareeke:** [[Boolean(x)]] ya short me [[!!x]] (do baar NOT). Ek [[!]] ulta karta hai, doosra wapas seedha.`,
    `**Sabse bada jaal — 0 ek valid value hai:** [[if (quantity)]] 0 quantity ko "nahi hai" maan lega. Aisi jagah [[quantity !== undefined]] ya [[quantity ?? default]] use karo.`,
    `**DOM ka udaharan:** [[document.getElementById("x")]] element na mile to [[null]] deta hai (falsy) — isliye [[if (el)]] se check karte hain.`],
  code:{demo:false, src:`console.log(Boolean(0), Boolean(""), Boolean(null), Boolean(NaN)); // false false false false
console.log(Boolean("0"), Boolean(" "), Boolean([]), Boolean({}));  // true true true true

let cart = 0;
if (cart) { console.log("items hain"); } else { console.log("cart khaali"); } // "cart khaali"

console.log(!!"hello", !!"");                // true false
console.log(0 || "default", 0 ?? "default"); // "default" 0`, note:`Aakhri line me [[||]] ne 0 ko "nahi hai" maan liya, [[??]] ne nahi — ye fark Operators topic me poora padhoge.`},
  mistakes:[
    `[[if (arr)]] se "array me items hain" check karna — khaali [[[]]] bhi truthy hai. [[arr.length]] check karo.`,
    `Valid [[0]] ya khaali string ko galti se "missing" maan lena — jaise score 0 ko default value se badal dena.`],
  quiz:[
    {q:`8 falsy values kaun si hain?`, a:`[[false]], [[0]], [[-0]], [[0n]], [[""]], [[null]], [[undefined]], [[NaN]].`},
    {q:`[[if ("false")]] ka block chalega?`, a:`Haan — [["false"]] ek non-empty string hai, isliye truthy.`}],
  recap:`Sirf 8 falsy: false, 0, -0, 0n, "", null, undefined, NaN. Baaki sab truthy.`,
  can:[`Kisi bhi value ko dekh kar bata sakte ho ki [[if]] me chalegi ya nahi`, `[[0]] aur khaali string jaisi valid values ko galti se missing nahi maante`] },
];
