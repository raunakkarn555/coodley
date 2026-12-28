// Stage 1.3 · Chapter c1-3-1 (JS Core) · topics 12-17
module.exports = [
{ i:12, slug:'conditionals', icon:'branch', title:'Conditionals — if/else, switch/case, guard clauses, switch with no default',
  hook:`Subah ghar se nikalte waqt maa puchti hai: "Baarish ho rahi hai? **To** chhata le jao. **Warna** dhoop hai? **To** topi pehno. Nahi to kuch nahi." Conditionals wahi sawal-jawab hain: condition dekho aur raasta chuno.`,
  points:[
    `**if / else if / else:** upar se neeche **pehli sachi (truthy)** condition ka block chalta hai, baaki skip ho jate hain. Range wali shartein ([[marks >= 90]]) ke liye sabse achha.`,
    `**switch / case:** ek value ko kai exact options se milana. Ye [[===]] (strict) se compare karta hai. Har [[case]] ke ant me [[break]] likho, warna **fall-through** — neeche ke case bhi chal jate hain.`,
    `**default:** koi case match na ho to chalega. Optional hai (bina default ke bhi switch chalta hai), par laga do — "unknown value" ko sambhalne ke liye.`,
    `**Jaayaz fall-through:** kai case ka kaam ek hi ho to khaali case ek ke neeche ek likho: [[case "sat": case "sun": return "weekend";]].`,
    `**Guard clause (early return):** pehle galat/edge cases par turant [[return]] kar do, phir asli kaam bina gehri nesting ke likho. Code seedha upar se neeche padhta hai.`,
    `**Ternary aur lookup object:** do raaston ke liye [[a ? b : c]]. Kai options ke liye object map: [[const msg = {ok: "Done", fail: "Error"}[status] ?? "Unknown"]].`,
    `**Switch ka block scope:** [[case]] ke andar [[let]]/[[const]] declare karna ho to braces lagao: [[case 1: { let x = 1; break; }]] — warna sab cases ek hi scope share karte hain.`],
  code:{demo:false, src:`function grade(marks) {
  if (typeof marks !== "number" || marks < 0 || marks > 100) return "Galat marks"; // guard clause
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 40) return "C";
  return "Fail";
}
console.log(grade(82), grade(20), grade(150)); // B Fail Galat marks

function dayType(day) {
  switch (day) {
    case "sat":
    case "sun":
      return "weekend";
    case "mon":
      return "hafta shuru";
    default:
      return "kaam ka din";
  }
}
console.log(dayType("sun"), dayType("wed")); // weekend kaam ka din`, note:`Guard clause pehle galat input rok deta hai, isliye neeche ka code seedha rehta hai.`},
  mistakes:[
    `[[switch]] me [[break]] bhool jana — match hone ke baad neeche ke saare case bhi chal jate hain.`,
    `Sochna ki [[switch]] me [["5"]] aur [[5]] match honge — switch strict ([[===]]) compare karta hai, isliye nahi honge.`],
  quiz:[
    {q:`Guard clause kya hai?`, a:`Function ke shuru me galat input par turant [[return]], taaki baaki code nesting ke bina seedha chale.`},
    {q:`[[case 1]] me [[break]] nahi hai, value 1 aayi. Kya hoga?`, a:`Case 1 ke saath neeche wale case ka code bhi chalega (fall-through), jab tak [[break]] ya [[return]] na mile.`}],
  recap:`Range ke liye if/else, exact options ke liye switch (break mat bhoolo), aur galat input par guard clause se jaldi bahar.`,
  can:[`Guard clauses se gehri nesting hata sakte ho`, `[[switch]] ko bina fall-through bug ke likh sakte ho`] },

{ i:13, slug:'loops', icon:'repeat', title:'Loops — for, while, do-while, for...of, for...in, break, continue, labeled statements',
  hook:`Tumhe 10 aangan me diye jalane hain. Har aangan par jaakar alag-alag "diya jalao" likhne ki jagah tum bolte ho: "1 se 10 tak har aangan par ye karo." **Loop** wahi hai: ek kaam ko dobara-dobara likhe bina baar-baar chalana.`,
  points:[
    `**for:** teen hisse — [[for (let i = 0; i < 5; i++)]]: shuruaat; jab tak condition true; har round ke baad kya. Gine-chune (counted) kaam ke liye.`,
    `**while:** [[while (condition) { ... }]] — pehle condition dekho, true ho to chalao. Kitni baar chalega pata na ho tab (jaise user sahi password dale).`,
    `**do...while:** [[do { ... } while (condition)]] — pehle chalao, baad me jaancho. Kam se kam **ek baar** zaroor chalta hai.`,
    `**for...of:** iterable ki **values** par: [[for (const ch of "abc")]], arrays, Map, Set. Roz ka sabse saaf loop. Index bhi chahiye to [[arr.entries()]].`,
    `**for...in:** object ke **keys** (property ke naam) par. Arrays par mat lagao: index **string** milte hain aur inherited properties bhi aa sakti hain.`,
    `**break / continue:** [[break]] poora loop todta hai; [[continue]] sirf is round ko chhod kar agle par jata hai.`,
    `**Labeled statement:** nested loops me bahar wala loop todna ho to naam do: [[outer: for (...) { for (...) { break outer; } }]]. Aam taur par function me [[return]] behtar rehta hai.`,
    `**Khatre:** infinite loop (condition kabhi false nahi), off-by-one ([[<]] vs [[<=]]), aur loop ke andar wahi array badalna jis par loop chal raha hai.`],
  code:{demo:false, src:`for (let i = 1; i <= 3; i++) console.log("diya", i);   // diya 1, diya 2, diya 3

let tries = 0;
while (tries < 2) { tries++; }
console.log(tries);                          // 2

do { console.log("ek baar to chalega"); } while (false);

for (const ch of "Hi") console.log(ch);      // H, i

const marks = { maths: 90, hindi: 80 };
for (const subject in marks) console.log(subject, marks[subject]); // maths 90, hindi 80

for (let n = 1; n <= 10; n++) {
  if (n % 2 === 0) continue;   // even chhodo
  if (n > 7) break;            // 7 ke baad ruk jao
  console.log(n);              // 1 3 5 7
}

outer: for (let a = 1; a <= 3; a++) {
  for (let b = 1; b <= 3; b++) {
    if (a * b === 4) break outer;   // dono loop band
    console.log(a, b);              // 1 1, 1 2, 1 3, 2 1
  }
}`, note:`Labeled break dono loops ek saath tod deta hai; bina label ke [[break]] sirf andar wala todta.`},
  mistakes:[
    `[[for...in]] ko array par lagana ([[for (i in arr)]]) — [[i]] string aata hai ("0", "1") aur extra keys ka khatra. Array ke liye [[for...of]].`,
    `Off-by-one: array ke [[length]] tak [[<=]] likhna, ya loop ka update ([[i++]]) bhool jana — wrong output ya infinite loop.`],
  quiz:[
    {q:`[[for...of]] aur [[for...in]] me ek line me fark?`, a:`[[of]] → values deta hai, [[in]] → keys (property ke naam).`},
    {q:`[[while]] aur [[do...while]] me kya fark hai?`, a:`[[while]] pehle condition dekhta hai (zero baar bhi chal sakta hai); [[do...while]] pehle body chalata hai (kam se kam ek baar).`}],
  recap:`Counted kaam ke liye [[for]], values ke liye [[for...of]], keys ke liye [[for...in]]. [[break]] loop todta hai, [[continue]] round chhodta hai.`,
  can:[`Sahi loop chun sakte ho aur infinite loop se bach sakte ho`, `Nested loop ko label ya return se sahi tarah tod sakte ho`] },

{ i:14, slug:'functions', icon:'fx', title:'Functions — declaration (hoisted), expression (not hoisted), arrow functions',
  hook:`Chai banana ek **recipe** hai: doodh, patti, chini, ubaal. Roz recipe dobara likhne ki jagah tum use ek naam deti ho — "chai banao" — aur jab zaroorat ho bol deti ho. **Function** wahi named recipe hai: ek baar likho, kitni bhi baar chalao, har baar alag saaman (arguments) de sakte ho.`,
  points:[
    `**Declaration:** [[function greet(name) { return "Namaste " + name; }]]. **Hoisted** hota hai — poora function (naam + body) taiyaar milta hai, isliye declaration se pehle bhi call kar sakte ho.`,
    `**Expression:** [[const greet = function (name) { ... }]] — function ek **value** hai jo variable me rakhi gayi. **Hoist nahi** hota: [[const]] ke saath TDZ error, [[var]] ke saath "is not a function".`,
    `**Arrow function:** [[const greet = (name) => "Namaste " + name;]] — chhota roop (agle topic me poori detail). Ye bhi expression hai, hoist nahi hota.`,
    `**Parameters vs arguments:** [[function add(a, b)]] me [[a]], [[b]] **parameters** (khaali dabbe); [[add(2, 3)]] me [[2]], [[3]] **arguments** (asli saaman). Kam arguments diye to baaki [[undefined]]; zyada diye to chhoot jate hain.`,
    `**return:** jawab wapas bhejta hai aur function **wahin ruk jata hai**. [[return]] na likho to [[undefined]] milta hai. Dhyan: [[return]] ke turant baad value agli line me mat likho — JS wahin semicolon laga deti hai aur kuch return nahi hota.`,
    `**First-class:** functions values hain — variable me rakho, argument me do (callback), function se return karo. Yahin se [[map]], [[addEventListener]] aur closures nikalte hain.`,
    `**Pure function:** jo sirf input se output banaye aur bahar ka kuch na badle — test karna aur samajhna aasaan hota hai.`],
  code:{demo:false, src:`function add(a, b) { return a + b; }            // declaration
const mul = function (a, b) { return a * b; };   // expression
const sub = (a, b) => a - b;                     // arrow

console.log(add(2, 3), mul(2, 3), sub(5, 3));    // 5 6 2
console.log(add(2));                             // NaN  (b undefined hai)
console.log(hello("Asha"));                      // "Namaste Asha"  (hoisting se chala)
function hello(name) { return "Namaste " + name; }

function noReturn() { const x = 1; }
console.log(noReturn());                         // undefined

function apply(fn, v) { return fn(v); }          // function ko argument banaya
console.log(apply(Math.sqrt, 81));               // 9

// later(1);   // ReferenceError: const TDZ me hai
const later = (x) => x;`, note:`Declaration upar se call ho gayi, expression nahi — isi liye commented line error deti.`},
  mistakes:[
    `Function ko bina [[()]] ke call samajhna: [[greet]] function ko hi deta hai, [[greet()]] use chalata hai.`,
    `[[return]] bhool jana (output [[undefined]]) ya [[return]] ke baad value ko agli line me likhna.`],
  quiz:[
    {q:`Declaration aur expression me sabse bada fark?`, a:`Declaration poora hoist hota hai (pehle se call kar sakte ho); expression nahi.`},
    {q:`Parameter aur argument me kya fark hai?`, a:`Parameter function ki definition me naam hai; argument call karte waqt di gayi asli value.`}],
  recap:`Function = naam wali recipe. Declaration hoist hoti hai, expression/arrow nahi. [[return]] se jawab milta hai, warna [[undefined]].`,
  can:[`Teeno tareeke se function likh sakte ho`, `Function ko argument ya return value ki tarah use kar sakte ho`] },

{ i:15, slug:'arrow-functions', icon:'zap', title:'Arrow functions — syntax variants, implicit return, no this/arguments',
  hook:`SMS ki shorthand dekhi hai — "pls call me asap"? Kam akshar me wahi baat. **Arrow function** bhi function ka **SMS-shorthand** hai: [[function]] shabd ki jagah ek tira [[=>]]. Par ye sirf chhota nahi, ek khaas baat me alag bhi hai: iska **apna [[this]] nahi** hota.`,
  points:[
    `**Syntax ke roop:** [[() => 5]] (koi parameter nahi), [[x => x * 2]] (ek parameter — bracket optional), [[(a, b) => a + b]] (kai parameters — bracket zaroori), [[(a, b) => { ...; return a + b; }]] (block body).`,
    `**Implicit return:** body bina [[{ }]] ke ho to expression ka result **apne aap return** hota hai: [[const double = n => n * 2]]. [[{ }]] lagaoge to [[return]] khud likhna padega.`,
    `**Object return karna:** [[() => ({ a: 1 })]] — object ko **bracket** me lapeto, warna [[{ }]] ko function body samajh liya jata hai.`,
    `**Apna [[this]] nahi:** arrow function [[this]] us jagah se **udhaar** leta hai jahan wo likha gaya (lexical this). Callback ke andar [[this]] kho jane ki samasya hal ho jati hai (poori kahani Prototypes chapter me).`,
    `**Apna [[arguments]] nahi:** zaroorat ho to rest use karo: [[(...args) => ...]].`,
    `**Constructor nahi:** [[new]] ke saath nahi chalta (TypeError) aur [[prototype]] property nahi hoti. Object ki method banane ke liye bhi aam taur par theek nahi.`,
    `**Kab arrow, kab regular:** callbacks ([[map]], [[filter]], [[setTimeout]]) me arrow. Object method, constructor, ya jahan khud ka [[this]] chahiye wahan regular function / method shorthand.`],
  code:{demo:false, src:`const square = x => x * x;                 // implicit return
const add = (a, b) => a + b;
const greet = () => "Namaste";
const makeUser = (name) => ({ name: name, active: true }); // object: bracket zaroori
const withBlock = (a, b) => {
  const sum = a + b;
  return sum * 2;                          // block me return likhna padega
};
console.log(square(5), add(2, 3), greet()); // 25 5 Namaste
console.log(makeUser("Asha"));              // { name: "Asha", active: true }
console.log(withBlock(1, 2));               // 6

const timer = {
  seconds: 0,
  start() {
    setTimeout(() => { this.seconds++; console.log(this.seconds); }, 0); // this = timer
  }
};
timer.start();                              // 1`, note:`Timer ke andar arrow function ne [[start()]] wala [[this]] (yani [[timer]]) hi use kiya.`},
  mistakes:[
    `Object return karte waqt bracket bhool jana: [[() => { a: 1 }]] me [[a:]] ek label ban jata hai aur function [[undefined]] deta hai.`,
    `Object ke method ko arrow bana dena ([[greet: () => this.name]]) — [[this]] wo object nahi, bahar wala hota hai.`],
  quiz:[
    {q:`[[const f = x => { x * 2 };]] ke baad [[f(3)]] kya dega?`, a:`[[undefined]] — [[{ }]] lagaya to [[return]] khud likhna tha.`},
    {q:`Arrow aur regular function me teen farak batao.`, a:`Arrow ka apna [[this]] nahi, apna [[arguments]] nahi, aur [[new]] se nahi chalta.`}],
  recap:`Arrow = chhota syntax + implicit return + lexical [[this]]. Callbacks me arrow, methods aur constructors me regular function.`,
  can:[`Kisi bhi function ko arrow me badal sakte ho (aur sahi jagah par nahi bhi)`, `Object return karne wale arrow ka syntax sahi likh sakte ho`] },

{ i:16, slug:'default-rest-spread', icon:'copy', title:'Default, rest, spread parameters',
  hook:`Mela jaane ki taiyaari: tum bolte ho "chhata zaroor lena; **agar** kisi ne kuch aur nahi bola to ek **tiffin bhi** le lena" (**default**). Phir "baaki jo bhi saaman bache wo ek **thaile me daal do**" (**rest** — baaki sab ikattha). Aur "thaila **ulta kar do**, saaman bahar nikalo" (**spread** — kholna). Teen tarah ke kaam, aur nishan wahi ek: [[...]].`,
  points:[
    `**Default parameters:** [[function greet(name = "Guest")]] — argument [[undefined]] ho (ya diya hi na ho) to default lagta hai. **[[null]] par default nahi lagta** — null ek asli value hai.`,
    `**Default me expression:** [[function f(a, b = a * 2)]] — pehle wale parameters use kar sakte ho. Default har call par naye sire se nikalta hai (function call bhi ho sakta hai: [[b = getId()]]).`,
    `**Rest parameter:** [[function sum(...nums)]] — baaki saare arguments ek **asli array** me. Hamesha **aakhri** parameter hota hai, aur sirf ek.`,
    `**Spread in calls:** [[Math.max(...[3, 9, 5])]] — array ko alag-alag arguments me khol deta hai.`,
    `**Spread in arrays:** [[[...a, ...b]]] — do arrays jodo; [[[...arr]]] — shallow copy (upar ki level ki nayi copy); [[[..."abc"]]] → [["a", "b", "c"]].`,
    `**Spread in objects:** [[{ ...obj, age: 21 }]] — copy + badlav (baad wali key jeet-ti hai). Poori detail Arrays & Objects chapter me.`,
    `**Rest vs spread:** nishan same [[...]], kaam ulta. **Parameter ya destructuring me ho to rest** (ikattha karo); **call, array ya object me ho to spread** (khol do).`],
  code:{demo:false, src:`function greet(name = "Guest", greeting = "Namaste") {
  return greeting + " " + name;
}
console.log(greet());                // "Namaste Guest"
console.log(greet("Asha"));          // "Namaste Asha"
console.log(greet(undefined, "Hi")); // "Hi Guest"
console.log(greet(null));            // "Namaste null"  (null par default nahi)

function sum(first, ...rest) {
  console.log(first, rest);          // 1 [2, 3, 4]
  return rest.length + 1;
}
console.log(sum(1, 2, 3, 4));        // 4

const a = [1, 2], b = [3, 4];
console.log(Math.max(...a, ...b));   // 4
console.log([...a, 99, ...b]);       // [1, 2, 99, 3, 4]
const copy = [...a];                 // nayi array (a se alag)`, note:`Default sirf [[undefined]] par lagta hai; [[null]] ko JS "jaanbujhkar di gayi value" maanti hai.`},
  mistakes:[
    `[[null]] dene par default lagne ki ummeed — default sirf [[undefined]] par lagta hai.`,
    `Rest ko beech me rakhna ([[function f(...a, b)]]) — SyntaxError; rest hamesha aakhri parameter hota hai.`],
  quiz:[
    {q:`[[function f(a, b = 5) {}]] me [[f(1, undefined)]] par [[b]] kya hoga?`, a:`5 — [[undefined]] dene par default lagta hai.`},
    {q:`[[Math.max(arr)]] kaam kyun nahi karta, aur kya karein?`, a:`Array ek hi argument ban jata hai. Spread karo: [[Math.max(...arr)]].`}],
  recap:`Default = khaali par bharo (sirf undefined par). Rest = baaki sab ikattha (parameter me). Spread = kholo (call/array/object me).`,
  can:[`Function me optional arguments ke default de sakte ho`, `Rest aur spread me fark samjha kar sahi jagah use kar sakte ho`] },

{ i:17, slug:'scope', icon:'frame', title:'Scope — global, function, block scope, lexical scoping',
  hook:`Mohalla, ghar, kamra. Kamre ke andar baithkar tum **kamre ki cheezein** bhi dekh sakte ho, **ghar ki** bhi, aur **mohalle ki** bhi. Par ghar ke bahar khade vyakti ko kamre ke andar kuch nahi dikhta. **Scope** wahi tay karta hai ki kaun sa variable kahan se dikhega. Rule ek hi: **andar se bahar dikhta hai, bahar se andar nahi.**`,
  points:[
    `**Global scope:** sabse bahar (mohalla) — jo kahin bhi dikhta hai. Browser me normal script ke [[var]] aur functions [[window]] se jud jate hain; [[let]]/[[const]] nahi. Zyada global variables = naam takraav. ES module me upar ke variables us file tak hi rehte hain.`,
    `**Function scope:** function ke andar bane variables ([[var]], [[let]], [[const]], parameters) sirf us function me dikhte hain. Bahar se padhoge to [[ReferenceError]].`,
    `**Block scope:** [[{ }]] ke andar [[let]]/[[const]] sirf us block me — [[if]], [[for]], [[while]]. [[var]] block ko nahi maanta, function tak failta hai.`,
    `**Lexical (static) scope:** scope isse tay hota hai ki code **likha kahan hai**, bulaya kahan se nahi. Function apne **janm-sthan** ka scope yaad rakhta hai.`,
    `**Scope chain:** variable dhundhne par JS pehle apna scope dekhti hai, phir bahar wala, phir uske bhi bahar... global tak. Pehli baar milte hi ruk jati hai. Kahin na mile to [[ReferenceError]].`,
    `**Shadowing:** andar ke scope me same naam ka variable bahar wale ko **dhak** leta hai (bahar wala badalta nahi). Confusion se bachne ke liye alag naam rakho.`,
    `**Accidental global:** bina [[let]]/[[const]] ke [[x = 5]] likhna sloppy mode me global bana deta hai (bug ka ghar); strict mode ya modules me ye ReferenceError hai.`],
  code:{demo:false, src:`const city = "Delhi";                 // global
function show() {
  const area = "Karol Bagh";          // function scope
  if (true) {
    let shop = "Chai ki tapri";       // block scope
    var board = "Open";               // var: function tak failta hai
    console.log(city, area, shop);    // Delhi Karol Bagh Chai ki tapri
  }
  console.log(board);                 // "Open"
  // console.log(shop);               // ReferenceError
}
show();
// console.log(area);                 // ReferenceError

const x = "global x";
function outer() {
  const x = "outer x";                // shadowing
  function inner() { console.log(x); }
  return inner;
}
outer()();                            // "outer x"  (jahan likha, wahan ka x)`, note:`[[inner]] ko bahar se bulaya gaya, phir bhi usne apne likhe jaane ki jagah wala [[x]] dekha — yahi lexical scope hai.`},
  mistakes:[
    `Block ke andar [[var]] likh kar sochna ki wo block tak seemit hai — [[var]] function tak "leak" karta hai.`,
    `Sochna ki function jahan se bulaya jaye wahan ka variable dikhega — scope **likhne ki jagah** se tay hota hai (lexical), call ki jagah se nahi.`],
  quiz:[
    {q:`Upar ke code me [[outer()()]] kaun sa [[x]] chhapata hai aur kyun?`, a:`[["outer x"]] — [[inner]] ke bahar sabse paas wala [[x]] [[outer]] ke andar hai (scope chain).`},
    {q:`Scope chain me variable na mile to?`, a:`[[ReferenceError]] — global tak dhundhne ke baad bhi naam nahi mila.`}],
  recap:`Variable andar se bahar dikhta hai, bahar se andar nahi. Scope code likhne ki jagah se tay hota hai (lexical).`,
  can:[`Bata sakte ho ki koi variable kis line par dikhega aur kis par nahi`, `Shadowing aur accidental global se bach sakte ho`] },
];
