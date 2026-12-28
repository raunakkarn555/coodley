// Stage 1.3 · Chapter c1-3-1 (JS Core) · topics 6-11
module.exports = [
{ i:6, slug:'strings', icon:'quote', title:'Strings — immutability, methods: slice, indexOf, includes, replace, replaceAll, split, trim, padStart, padEnd, repeat, at()',
  hook:`Shaadi ka card ek baar chhap gaya to us par naam **marker se nahi badal sakte** — badalna ho to **naya card** chhapna padta hai. JS me strings bhi aise hi **immutable** hain: koi method purani string ko nahi badalta, hamesha **nayi string** deta hai. Ye ek baat samajh li to string ke saare methods aasaan lagenge.`,
  points:[
    `**Immutability:** [[let s = "chai"; s[0] = "C";]] kuch nahi karta (strict mode me error). [[s.toUpperCase()]] nayi string lautata hai — result ko variable me rakhna zaroori hai: [[s = s.toUpperCase()]].`,
    `**Length aur index:** [[s.length]] kitne akshar; [[s[0]]] pehla akshar (index 0 se shuru); [[s.at(-1)]] **aakhri** akshar — negative index sirf [[at()]] me chalta hai.`,
    `**Dhoondhna:** [[indexOf("x")]] position deta hai (nahi mila to [[-1]]); [[includes("x")]] true/false; [[startsWith]] / [[endsWith]] shuruaat aur ant jaanchte hain.`,
    `**Kaatna:** [[slice(start, end)]] — end shamil nahi hota; negative bhi chalta hai: [["coodley".slice(-3)]] → [["ley"]]. [[trim()]] dono taraf ke space hatata hai ([[trimStart]] / [[trimEnd]] alag-alag).`,
    `**Badalna aur todna:** [[replace("a", "b")]] sirf **pehla** match badalta hai; [[replaceAll("a", "b")]] saare. [[split(",")]] string ko array me todta hai.`,
    `**Bharna aur dohrana:** [[padStart(5, "0")]] aage se bharta hai ([["7"]] → [["00007"]]), [[padEnd]] peeche se; [[repeat(3)]] string 3 baar dohrata hai. Ticket number aur time (09:05) formatting me kaam aata hai.`,
    `**Case:** [[toUpperCase()]] / [[toLowerCase()]] — comparison se pehle dono taraf ka case ek karo.`],
  code:{demo:false, src:`const s = "  Namaste Coodley  ";
const t = s.trim();
console.log(t);                          // "Namaste Coodley"
console.log(t.length, t[0], t.at(-1));   // 15 N y
console.log(t.slice(0, 7));              // "Namaste"
console.log(t.indexOf("Coo"), t.indexOf("xyz")); // 8 -1
console.log(t.includes("ley"));          // true
console.log("a-b-c".replace("-", "+"));    // "a+b-c"  (sirf pehla)
console.log("a-b-c".replaceAll("-", "+")); // "a+b+c"
console.log("a,b,c".split(","));         // ["a", "b", "c"]
console.log("7".padStart(3, "0"), "ab".repeat(3)); // 007 ababab
t[0] = "X";
console.log(t[0]);                       // "N"  (string badli nahi)`, note:`Har method ne nayi string di; [[t]] jaisa tha waisa hi raha.`},
  mistakes:[
    `Sochna ki [[s.toUpperCase()]] original [[s]] ko badal dega — result ko naye variable me lena padta hai.`,
    `[[replace]] se saare match badalne ki ummeed — wo sirf pehla badalta hai; [[replaceAll]] (ya regex [[/a/g]]) use karo.`],
  quiz:[
    {q:`[["Coodley".slice(-3)]] aur [["Coodley".at(-1)]] ke jawab?`, a:`[["ley"]] aur [["y"]].`},
    {q:`Number 5 ko [["005"]] kaise banaoge?`, a:`[[String(5).padStart(3, "0")]] — [[padStart]] sirf string par chalta hai, isliye pehle [[String()]].`}],
  recap:`Strings immutable hain: har method nayi string deta hai. [[slice]], [[includes]], [[replaceAll]], [[split]], [[padStart]] roz ke kaam ke hain.`,
  can:[`Kisi bhi text ko kaat, dhoondh, badal aur format kar sakte ho`, `Samjha sakte ho ki string methods original ko kyun nahi badalte`] },

{ i:7, slug:'template-literals', icon:'braces', title:'Template literals — interpolation, tagged templates, multiline',
  hook:`Purane zamane me chitthi likhte waqt har baar "Pyare ", naam, " ji, aapka bill ", amount... **tukde jodte** the. Template literal ek **chhapa-chhapaya form** jaisa hai — jahan khaali jagah (blank) hai wahan value daal do, baaki text waisa hi. Single/double quote ki jagah **backtick** ( \` ) me likho aur khaali jagah ke liye [[\${...}]] lagao.`,
  points:[
    `**Syntax:** quote ki jagah **backtick** ([[\`...\`]]). Andar [[\${expression}]] me koi bhi JS expression chalta hai — variable, math, function call, ternary.`,
    `**Interpolation:** [[\`Namaste \${name}\`]] — [["Namaste " + name]] se kahin saaf. Number apne aap text ban jata hai.`,
    `**Multiline:** backtick ke andar Enter dabake nayi line likh sakte ho — wo line-break string me shamil rehta hai. Normal quotes me ya to error aata hai ya [[\\n]] likhna padta hai.`,
    `**Nesting:** [[\${}]] ke andar doosra template literal bhi aa sakta hai — condition ke hisaab se text banane me kaam aata hai.`,
    `**Tagged template:** function ke naam ke turant baad backtick: [[tag\`Hi \${name}\`]]. JS function ko do cheezein deti hai: **text ke tukdon ka array** aur **values** (alag arguments). Function jo chahe wo return kare.`,
    `**Tagged kyun?** Safe aur smart banane ke liye: styled-components (CSS), SQL libraries ([[sql\`... \${id}\`]] value ko query me jodne ke bajay alag parameter bana deti hain — SQL injection rukta hai), HTML escape, translation (i18n).`,
    `**[[String.raw]]:** [[String.raw\`C:\\new\\table\`]] backslash ko waise ka waisa rakhta hai (escape nahi karta) — file path aur regex ke liye.`],
  code:{demo:false, src:`const name = "Asha";
const price = 49.5;
console.log(\`Namaste \${name}! Total: Rs \${(price * 2).toFixed(2)}\`);
// Namaste Asha! Total: Rs 99.00

const msg = \`Line 1
Line 2\`;
console.log(msg);                    // do alag lines

const stock = 0;
console.log(\`Stock: \${stock > 0 ? "hai" : "khatam"}\`); // Stock: khatam

function tag(strings, ...values) {
  console.log(strings);              // ["Hello ", ", price ", ""]
  console.log(values);               // ["Asha", 49.5]
  return "tag ne apna kaam kiya";
}
console.log(tag\`Hello \${name}, price \${price}\`);`, note:`Tagged template me text ke tukde hamesha values se ek zyada hote hain (shuru, beech ke, aakhir ke).`},
  mistakes:[
    `Normal quotes ke andar [[\${name}]] likhna — wo sirf plain text chhapega. Backtick zaroori hai.`,
    `User ke diye text ko seedha HTML ya SQL string me jod dena — XSS/injection ka khatra. Alag se escape karo ya tagged/parameterised tareeka lo.`],
  quiz:[
    {q:`[[\`\${1 + 2} aam\`]] kya banega?`, a:`[["3 aam"]] — [[\${}]] ke andar poora expression chalta hai.`},
    {q:`Tagged template me function ko kya milta hai?`, a:`Pehla argument text ke tukdon ka array, baaki arguments har [[\${}]] ki value.`}],
  recap:`Backtick + [[\${}]] se text banao; multiline free; tag laga do to function text aur values ko apne hisaab se sambhal leta hai.`,
  can:[`Variables se saaf, padhne layak messages bana sakte ho`, `Samjha sakte ho ki styled-components jaisi libraries tagged templates kyun use karti hain`] },

{ i:8, slug:'numbers', icon:'hash', title:'Numbers — parseInt, parseFloat, Number(), isNaN(), isFinite(), toFixed(), toPrecision(), Number.EPSILON',
  hook:`Dukaan ka kaanta (tarazu) 100 gram aur 1 kilo dono tolta hai — **ek hi kaanta**. JS me bhi 5, 5.5, -2, 1000000 sab **ek hi type: number** hai. Par is kaante me ek chhoti si kamzori hai: kuch dashmalav (decimal) values wo **bilkul sahi store nahi kar pata**. Isiliye [[0.1 + 0.2]] barabar [[0.3]] nahi aata!`,
  points:[
    `**Ek hi type:** JS me int/float alag nahi — saare numbers **64-bit floating point (IEEE 754)** hain. [[Infinity]], [[-Infinity]], [[NaN]] bhi isi type me aate hain.`,
    `**Text se number:** [[Number("42")]] poori string ko number banata hai (zara bhi kachra ho to [[NaN]]). [[parseInt("42px", 10)]] shuru ke digits padhta hai → 42. [[parseFloat("3.14abc")]] → 3.14. [[parseInt]] me hamesha radix [[10]] do.`,
    `**Jaanchna:** [[isNaN(x)]] pehle x ko number banata hai, isliye [[isNaN("abc")]] true deta hai. Behtar: [[Number.isNaN(x)]] — sirf asli [[NaN]] par true. [[isFinite]] / [[Number.isFinite]] ka bhi yahi fark hai. [[Number.isInteger(5)]] true.`,
    `**Dashmalav ka dhokha:** [[0.1 + 0.2]] → [[0.30000000000000004]]. Computer binary me 0.1 ko pura nahi likh sakta (jaise 1/3 = 0.333...). Compare ke liye [[Math.abs(a - b) < Number.EPSILON]]. Paise ka hisaab **integers (paise)** me rakho.`,
    `**Round karna:** [[x.toFixed(2)]] 2 decimal tak deta hai par result **string** hota hai ([["3.14"]]). [[x.toPrecision(3)]] kul 3 significant digits. [[(1.005).toFixed(2)]] "1.00" deta hai — wahi dhokha yahan bhi.`,
    `**Surakshit seema:** [[Number.MAX_SAFE_INTEGER]] (9007199254740991) ke baad integers exact nahi rehte. Bade ids ke liye BigInt ya string use karo.`,
    `**Indian formatting:** [[new Intl.NumberFormat("en-IN", {style: "currency", currency: "INR"}).format(1234567.5)]] → lakh-crore wale commas ke saath rupaye ki sahi formatting deta hai.`],
  code:{demo:false, src:`console.log(0.1 + 0.2);                    // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);            // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true

console.log(Number("42"), Number("42px"));  // 42 NaN
console.log(parseInt("42px", 10), parseFloat("3.14abc")); // 42 3.14
console.log(isNaN("abc"), Number.isNaN("abc")); // true false

console.log((3.14159).toFixed(2));          // "3.14"  (string!)
console.log(typeof (3.14159).toFixed(2));   // "string"
console.log((1234.5678).toPrecision(6));    // "1234.57"
console.log(Number.MAX_SAFE_INTEGER);       // 9007199254740991
console.log(5 / 0, -5 / 0);                 // Infinity -Infinity
console.log(new Intl.NumberFormat("en-IN").format(1234567.5)); // "12,34,567.5"`, note:`[[toFixed]] sirf dikhane ke liye; hisaab hamesha asli number par, aakhir me hi round karo.`},
  mistakes:[
    `Paisa ko decimal me jodna ([[0.1 + 0.2]] jaisa dhokha) — paise (integers) me hisaab karo, aakhir me hi rupaye dikhao.`,
    `[[toFixed()]] ka result number samajhna — wo string hai; aage jodoge to [["3.14" + 1]] → text ban jayega.`],
  quiz:[
    {q:`[[parseInt("08", 10)]], [[Number("")]], [[Number("12 ")]] ke jawab?`, a:`8, 0 aur 12 (aas-paas ke space hat jate hain).`},
    {q:`[[0.1 + 0.2 === 0.3]] false kyun hai?`, a:`0.1 aur 0.2 binary me exact store nahi hote, isliye jod me thodi si galti aa jati hai. [[Number.EPSILON]] se tolerance ke saath compare karo.`}],
  recap:`Number ek hi type hai (floating point). Text ko [[Number()]] se badlo, decimals par barabari ka bharosa mat karo, paisa integers me rakho.`,
  can:[`Text ko safely number me badal sakte ho`, `Samjha sakte ho ki [[0.1 + 0.2 !== 0.3]] kyun aur uska hal kya hai`] },

{ i:9, slug:'math', icon:'calc', title:'Math — Math.floor, ceil, round, abs, max, min, pow, sqrt, random, PI, trunc, sign, log2',
  hook:`[[Math]] ek **scientific calculator** hai jo JS ke bag me pehle se rakha hai. Tumhe use "banana" nahi padta — seedha button dabao: [[Math.round(...)]]. Bas ek niyam: calculator ke saare buttons [[Math.]] ke baad hi milte hain.`,
  points:[
    `**Round ke 4 bhai:** [[Math.floor(x)]] neeche, [[Math.ceil(x)]] upar, [[Math.round(x)]] sabse paas (.5 par upar), [[Math.trunc(x)]] sirf decimal kaat do. Negative numbers par floor aur trunc alag jawab dete hain!`,
    `**abs aur sign:** [[Math.abs(-7)]] → 7 (doori hamesha positive). [[Math.sign(x)]] → 1, -1 ya 0.`,
    `**max / min:** [[Math.max(3, 9, 5)]] → 9. Array ke liye spread: [[Math.max(...arr)]]. Khaali [[Math.max()]] → [[-Infinity]].`,
    `**Power aur root:** [[Math.pow(2, 3)]] = 8 (ya [[2 ** 3]]), [[Math.sqrt(16)]] = 4, [[Math.cbrt(27)]] = 3, [[Math.hypot(3, 4)]] = 5.`,
    `**Log aur constants:** [[Math.log2(8)]] = 3, [[Math.log10(1000)]] = 3, [[Math.log(x)]] natural log. [[Math.PI]] (3.14159...) se circle ka area: [[Math.PI * r * r]].`,
    `**Random:** [[Math.random()]] 0 se (1 ke bina) tak ka decimal deta hai. **Decimal range:** [[Math.random() * (max - min) + min]]. **Integer range (dono shamil):** [[Math.floor(Math.random() * (max - min + 1)) + min]]. Dice: [[Math.floor(Math.random() * 6) + 1]].`,
    `**Dhyan:** [[Math.random()]] security (OTP, password) ke liye safe nahi hai — wahan [[crypto.getRandomValues]] use karo.`],
  code:{demo:false, src:`console.log(Math.floor(4.7), Math.ceil(4.2), Math.round(4.5), Math.trunc(-4.7)); // 4 5 5 -4
console.log(Math.floor(-4.7), Math.round(-2.5));  // -5 -2
console.log(Math.abs(-7), Math.sign(-7));          // 7 -1
console.log(Math.max(3, 9, 5), Math.min(3, 9, 5)); // 9 3
const marks = [72, 91, 65];
console.log(Math.max(...marks));                   // 91
console.log(Math.pow(2, 10), 2 ** 10, Math.sqrt(144)); // 1024 1024 12
console.log(Math.PI.toFixed(4));                   // "3.1416"

function randomBetween(min, max) {                 // min aur max dono shamil
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const dice = randomBetween(1, 6);
console.log(dice >= 1 && dice <= 6);               // true`, note:`Random ka output har baar alag aayega; isliye yahan sirf range check dikhaya hai.`},
  mistakes:[
    `[[Math.round(Math.random() * 6)]] se dice banana — 0 bhi nikal sakta hai aur 0/6 ki chance aadhi hoti hai. [[Math.floor(Math.random() * 6) + 1]] use karo.`,
    `[[Math.max(arr)]] likhna — array seedha nahi leta (aksar [[NaN]]); [[Math.max(...arr)]] likho.`],
  quiz:[
    {q:`[[Math.floor(-3.2)]] aur [[Math.trunc(-3.2)]] ke jawab?`, a:`-4 aur -3. Floor neeche (chhote number) ki taraf jata hai, trunc zero ki taraf.`},
    {q:`10 se 20 ke beech (dono shamil) random integer kaise banaoge?`, a:`[[Math.floor(Math.random() * (20 - 10 + 1)) + 10]].`}],
  recap:`[[Math]] ke static methods seedha chalao. Round: floor/ceil/round/trunc; random range ka formula yaad rakho.`,
  can:[`Sahi round method chun sakte ho (negative numbers ke saath bhi)`, `Kisi bhi range ka random number bana sakte ho`] },

{ i:10, slug:'operators', icon:'sliders', title:'Operators — arithmetic, comparison, logical, ternary, bitwise, spread, nullish coalescing ??',
  hook:`Cricket scoreboard dekho: runs **jodte** hain (+), wicket **ghatate** hain, "India aage hai?" **tulna** hai, aur "agar toss jeete **aur** pitch sahi hai to batting, **warna** bowling" ek **tark (logic)** hai. Operators wahi chinh hain jo values par kaam karte hain.`,
  points:[
    `**Arithmetic aur assignment:** [[+]] [[-]] [[*]] [[/]] [[%]], aur [[++]] / [[--]]. [[%]] remainder deta hai: [[10 % 3]] → 1; even check [[n % 2 === 0]]. Remainder ka sign pehle number ka hota hai: [[-7 % 3]] → -1. [[x += 5]] matlab [[x = x + 5]].`,
    `Power ke liye [[2 ** 3]] (= 8). [[5 / 0]] error nahi deta, [[Infinity]] deta hai.`,
    `**Comparison:** [[>]] [[<]] [[>=]] [[<=]] aur [[===]] / [[!==]] (loose [[==]], [[!=]] se bacho). Result hamesha boolean.`,
    `**Logical:** [[&&]] (aur), [[||]] (ya), [[!]] (ulta). Ye **short-circuit** hote hain aur **boolean nahi, asli value** lautate hain: [[0 || "hi"]] → [["hi"]]; [[user && user.name]] — [[user]] falsy ho to wahi falsy value.`,
    `**Nullish [[??]]:** sirf [[null]]/[[undefined]] par right side deta hai: [[0 ?? 5]] → 0, [[0 || 5]] → 5. [[??]] ko [[||]]/[[&&]] ke saath bina bracket mix karoge to SyntaxError.`,
    `**Ternary:** [[condition ? A : B]] — chhota if/else jo value deta hai: [[age >= 18 ? "vote" : "wait"]].`,
    `**Bitwise:** [[&]] [[|]] [[^]] [[~]] [[<<]] [[>>]] bits par kaam karte hain. Roz kam, par flags aur permissions me aate hain; [[n & 1]] odd check hai. **Spread [[...]]** array/object ko "khol" deta hai (Default, rest, spread topic). Aur [[typeof]], [[in]], [[instanceof]], [[delete]] bhi operators hain.`],
  code:{demo:false, src:`console.log(10 % 3, -7 % 3, 2 ** 10);       // 1 -1 1024
let score = 10; score += 5; score++;
console.log(score);                          // 16
console.log(5 > 3, "a" < "b", 5 === "5");    // true true false

console.log(0 || "default", 0 ?? "default"); // "default" 0
console.log(null ?? "khaali", "" || "khaali"); // "khaali" "khaali"
const user = { name: "Asha" };
console.log(user && user.name);              // "Asha"
const age = 20;
console.log(age >= 18 ? "vote de sakte ho" : "abhi nahi"); // vote de sakte ho
console.log(6 & 1, 5 & 1);                   // 0 1  (even / odd)
console.log("5" + 3, "5" - 3);               // "53" 2
console.log(1 + 2 + "3");                    // "33"`, note:`[[1 + 2 + "3"]] me pehle 1+2=3 hota hai, phir 3 + "3" text jud jata hai — left se right.`},
  mistakes:[
    `[[=]] aur [[===]] me confusion — [[if (x = 5)]] compare nahi, assign karta hai (aur hamesha truthy).`,
    `[[||]] se default dena jab [[0]] ya [[""]] valid ho sakti hai — [[??]] use karo.`],
  quiz:[
    {q:`[[null ?? "A"]], [[0 ?? "A"]], [[0 || "A"]] ke jawab?`, a:`[["A"]], 0, [["A"]].`},
    {q:`[[console.log(1 + 2 + "3")]] kya chhapega?`, a:`[["33"]] — pehle 1 + 2 = 3, phir 3 + [["3"]] text jodta hai.`}],
  recap:`[[&&]] aur [[||]] asli value lautate hain; [[??]] sirf null/undefined par default deta hai; ternary chhota if/else hai.`,
  can:[`Kisi bhi operator expression ka result soch kar bata sakte ho`, `[[||]] aur [[??]] me sahi chunav kar sakte ho`] },

{ i:11, slug:'optional-chaining', icon:'link', title:'Optional chaining ?. — objects, arrays, functions',
  hook:`Dost ka ghar dhoondhna: "Sharma ji ke ghar ke andar, rasoi, uski almari, uske upar ka dabba." Agar **Sharma ji** hi ghar par na mile to aage ghusna hi nahi chahiye, warna darwaza khulta nahi aur dhakka lagta hai (**TypeError**). Optional chaining [[?.]] kehta hai: "Jahan tak raasta saaf hai chalo; jahan **null/undefined** mile, wahin ruk jao aur [[undefined]] de do — error mat phenko."`,
  points:[
    `**Problem:** [[user.address.city]] — agar [[user.address]] undefined hai to **TypeError: Cannot read properties of undefined**. Pehle [[user && user.address && user.address.city]] likhte the — lamba aur gandha.`,
    `**Property:** [[user?.address?.city]] — kisi bhi step par [[null]]/[[undefined]] mila to **poori chain wahin ruk jati** hai aur [[undefined]] milta hai.`,
    `**Array / dynamic key:** [[arr?.[0]]], [[obj?.[key]]] — bracket ke saath [[?.[ ]]] likhte hain.`,
    `**Function call:** [[callback?.()]] — function hai to chalao, nahi to [[undefined]]. [[obj.method?.()]] — method ho tabhi chalega.`,
    `**Short-circuit:** shuruaat null ho to **aage ka poora hissa chalta hi nahi** — [[a?.b(c())]] me [[c()]] bhi nahi chalega.`,
    `**Default ke saath:** [[user?.address?.city ?? "Unknown"]] — missing ho to default. [[||]] ki jagah [[??]] lo, warna valid [[0]] / [[""]] bhi default se badal jayenge.`,
    `**Seemayein:** assignment ke baayen taraf nahi ([[a?.b = 1]] SyntaxError); bina declare kiye variable par nahi (ReferenceError); aur sirf [[null]]/[[undefined]] par rukta hai, [[0]] ya [[""]] par nahi.`,
    `**Sahi istemaal:** jahan data **sach me optional** ho (API ka optional field). Har jagah [[?.]] lagaoge to asli bug chhup jayenge.`],
  code:{demo:false, src:`const user = { name: "Asha", address: { city: "Pune" }, tags: ["a", "b"] };
const guest = { name: "Guest" };

console.log(user.address.city);          // "Pune"
// console.log(guest.address.city);      // TypeError!
console.log(guest.address?.city);        // undefined
console.log(guest?.address?.city ?? "Unknown"); // "Unknown"
console.log(user.tags?.[1], guest.tags?.[1]);   // "b" undefined
console.log(user.greet?.());             // undefined (greet hai hi nahi)

const key = "name";
console.log(guest?.[key]);               // "Guest"
let n = null;
console.log(n?.value.deep.chain);        // undefined (poori chain ruk gayi)`, note:`Aakhri line me [[n]] null hai, isliye [[.value.deep.chain]] ko dekha hi nahi gaya.`},
  mistakes:[
    `Har property par [[?.]] laga dena — jo cheez hona hi chahiye uska missing hona bug hai, use chhupao mat.`,
    `[[a?.b.c]] me sochna ki [[b]] bhi safe hai — nahi: [[a]] hai par [[b]] undefined hai to [[.c]] par error aayega. [[a?.b?.c]] likho.`],
  quiz:[
    {q:`[[null?.x.y.z]] kya deta hai?`, a:`[[undefined]] — null par chain wahin ruk gayi, aage [[.x.y.z]] dekhe hi nahi gaye.`},
    {q:`[[user.score]] 0 ho to [[user?.score ?? 100]] kya dega?`, a:`0 — [[??]] sirf null/undefined par default deta hai.`}],
  recap:`[[?.]] null/undefined par chain rok deta hai aur [[undefined]] deta hai. Default ke liye [[??]] ke saath use karo; sirf sach me optional data par.`,
  can:[`API response ke optional fields ko bina crash ke padh sakte ho`, `Samjha sakte ho ki [[?.]] kab madadgaar hai aur kab bug chhupata hai`] },
];
