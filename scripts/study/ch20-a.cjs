// Stage 1.5 · Chapter c1-5-6 (TypeScript with React) · topics 0-3
module.exports = [
{ i:0, slug:'why-typescript', icon:'shield', title:'Why TypeScript — compile-time errors, autocomplete, safe refactoring',
  hook:`Tumne kabhi **dawai ki strip** par **expiry date** padhi hai? Dawai khane se **pehle** hi pata chal jaata hai ki kharab hai. JavaScript me galti **tab pata chalti hai jab user app chala raha ho** (\"undefined is not a function\") — yaani dawai kha li, phir tabiyat bigdi. **TypeScript expiry date** hai: code **chalne se pehle**, tumhare editor me hi bol deta hai \"yahan galti hai.\" Ek line me: **TypeScript = JavaScript + types (har cheez ki kism ka label).**`,
  points:[
    `**TypeScript kya hai:** JavaScript ka **superset** — har sahi JS code sahi TS code hai, par TS me tum values ki **kism (type)** likh sakte ho: [[let age: number = 20]]. Microsoft ne banaya. **Browser TS nahi samajhta** — ek **compiler** use **simple JavaScript** me badal deta hai (types **hat jaate** hain). To **types sirf likhne/jaanchne ke waqt** hain, chalne ke waqt nahi (**erased**).`,
    `**Problem jo hal karta hai:** JS me [[user.nmae]] (spelling galat) likha to **chalne par** [[undefined]] aata aur bug dhoondhna padta. [[add("2", 3)]] → [[\"23\"]] (string jodna!). **Dynamic typing** ki yahi keemat hai. TS in galtiyon ko **compile time par** pakadta hai — **user tak pahunchne se pehle.**`,
    `**Autocomplete aur docs editor me:** [[user.]] likhte hi VS Code **sab fields ki list** dikhata ([[name]], [[email]]...), function par hover karo to **kya leta/deta** pata. Ye TS ke **types se** hota hai — alag dastavez kholne ki zaroorat kam.`,
    `**Safe refactoring:** ek function ka naam ya parameter badla — TS **har jagah** dikha deta jahan code toot gaya. **Bade app** (jaise Next.js SaaS) me ye jaan bachaata hai: badlav karne ka **daar kam**. Isi liye **bade projects aur companies** me TS lagbhag default hai.`,
    `**Ek chhota udaharan:** [[function area(w: number, h: number) { return w * h }]]. [[area("5", 3)]] likho — **turant laal underline**: \"string ko number me nahi de sakte.\" JS me ye chal jaata aur galat nateeja aata. **Types function ka ek chhota contract hain.**`,
    `**TS ye NAHI karta:** (1) **Run-time par jaanch nahi** — server se aaya JSON galat nikla to TS use nahi pakdega (**Zod** se run-time validation, pichhle chapters). (2) **Program ko tez nahi** banata. (3) **Bug-free ki guarantee nahi** — sirf ek **bahut bada fayda** (kism ki galtiyan). Isliye **TS + tests + Zod** teeno.`,
    `**Seekhne ka sahi tareeka:** poora TS ek saath nahi — **kam se kam** se shuru: function ke parameter ko type do, object ka shape likho, baaki **TS khud samajh leta hai** (inference). Dheere-dheere union, generics. **Roz [[any]] mat likho** — ye TS ka matlab hi khatam kar deta hai (agle topics).`,
    `**React me TS:** props, state, events, refs — sab ko type milte hain. Galat prop dene par **turant error**, [[onClick]] me galat event type par error. Is chapter ka **aadha hissa** isi par hai (React + TS). Ye Next.js chapter ke [[.tsx]] code ko bhi samjhaata hai.`,
    `**Tools:** **VS Code** (TS built-in), [[tsc]] (compiler), **Vite/Next.js** (TS support built-in; types hatana wo khud karte, aksar **type-check alag** — [[tsc --noEmit]]). **Version:** TypeScript 5.x; naye native compiler (TS 7) par kaam chal raha hai — **verify** ([[typescriptlang.org]]).`,
    `**Kab TS na lo:** bahut chhota/ek din ka script, ya jab team ko seekhne ka waqt nahi aur app chhota hai. Warna **naye projects me TS** lena aaj ki salaah hai — shuruaat me thoda dheema lagega, par **aage bahut samay bachta hai.**`
  ],
  code:{demo:false, src:`// ---------- JavaScript: galti chalne par pata chalti ----------
// function area(w, h) { return w * h; }
// area("5", 3);          // 15 (chalta hai, par "5" string thi — dhokha)
// user.nmae              // undefined — spelling galat, koi error nahi

// ---------- TypeScript: galti likhte hi pata chalti ----------
type User = { name: string; email: string };

function area(w: number, h: number): number {
  return w * h;
}

area(5, 3);              // theek
// area("5", 3);         // ERROR: Argument of type 'string' is not assignable to 'number'

const user: User = { name: "Raunak", email: "r@example.com" };
// user.nmae;            // ERROR: Property 'nmae' does not exist. Did you mean 'name'?
console.log(user.name);  // "user." likhte hi autocomplete: name, email

// Compile hone par types HAT jaate hain — browser ko sirf JS milta hai:
//   function area(w, h) { return w * h; }

// Terminal:
//   npx tsc --noEmit      (sirf jaanch, file nahi banana)`, note:`Compile hone par types hat jaate hain — browser ko seedha JavaScript milta hai. TypeScript ka kaam chalne se pehle galti pakadna hai, run-time par server ke JSON ko jaanchna nahi (uske liye Zod).`},
  mistakes:[
    `Sochna ki **TS run-time par bhi jaanchta hai** (server ka JSON galat aaya to TS pakdega). Nahi — types compile ke baad hat jaate hain. Bahar se aane wale data ke liye **Zod** jaisi run-time validation lagao.`,
    `Galti aate hi **[[any]] laga dena** ya poore project me types hata dena. Isse TS ka fayda khatam. Pehle error samjho; zaroorat ho to [[unknown]] aur narrowing (agle topics) use karo.`],
  quiz:[
    {q:`TypeScript kya hai aur JavaScript se kaise alag? Browser par kya chalta hai?`, a:`TS = JavaScript + **types**. Compiler (tsc/Vite/Next) use **plain JS** me badalta hai aur types **hata deta** hai; browser sirf JS chalata hai. TS ka fayda **compile time** par galti pakadna, autocomplete aur safe refactoring.`},
    {q:`TypeScript kaun si galtiyan nahi pakad sakta? Uska ilaaj?`, a:`**Run-time** ki galtiyan — jaise server se aaya JSON expected shape ka nahi. Ilaaj: **Zod** jaisi run-time validation, aur tests. TS + Zod + tests mil kar bharosa dete hain.`}],
  recap:`TypeScript = JS + types; compile par JS ban jaata, types erased. Galti chalne se pehle, autocomplete, safe refactor. Run-time jaanch nahi (Zod). Kam se shuru, [[any]] se bacho. React me props/state/events typed. Naye projects me TS lo.`,
  can:[`TS aur JS ka farak, aur types ke run-time par na hone ka matlab samjha sakte ho.`, `Ek chhote function me types laga kar galat argument par compile error dikha sakte ho.`]},

{ i:1, slug:'tsconfig-json', icon:'sliders', title:'tsconfig.json — strict, target, lib, module, jsx, paths',
  hook:`Cricket match se pehle **umpire ke niyam** tay hote hain: kitne over, wide ball kab, no-ball par kya. Niyam **dheele** to khel dheela, **sakht** to saaf. [[tsconfig.json]] TypeScript ke **umpire ke niyam** hain: **kitna sakht jaanchna hai ([[strict]])**, **kaun si JavaScript banani hai ([[target]])**, **kahan files hain ([[include]])**, **import ke chhote raaste ([[paths]])**. Ye ek file hai par **poore project ka mizaaj** tay karti hai. Sabse zaroori ek line: **[[\"strict\": true]]**.`,
  points:[
    `**Kya hai:** project ke **root** me ek JSON file jo TS compiler ko batati hai kaise kaam kare. [[npx tsc --init]] se ban jaati hai. Vite/Next.js project me **pehle se** hoti hai ([[create-vite]]/[[create-next-app]] sahi settings deta hai). **Comments** ([[//]]) is JSON me chalte hain (**JSONC**).`,
    `**[[strict]] — sabse zaroori:** [[\"strict\": true]] ek saath kai sakht jaanch chalu karta: [[strictNullChecks]] ([[null]]/[[undefined]] ko alag kism manna — **sabse kaam ki**), [[noImplicitAny]] (bina type ka [[any]] nahi), [[strictFunctionTypes]], [[strictPropertyInitialization]] aadi. **Hamesha [[true]].** Dheela rakhne par TS aadha hi kaam karta.`,
    `**[[target]]:** **kaun si JavaScript version** banani hai ([[ES2017]], [[ES2022]], [[ESNext]]). Naya target = kam badlaav, naye browsers par. Vite/Next me aksar bundler dekhta hai — fir bhi theek value rakho (jaise [[ES2022]]).`,
    `**[[lib]]:** **kaun si built-in types** available hon: [[\"lib\": [\"dom\", \"dom.iterable\", \"esnext\"]]] — [[dom]] se [[document]], [[window]], [[HTMLElement]] ke types; [[esnext]] se [[Promise]], [[Array.at]] jaisi cheezein. **Server-only code** me [[dom]] hata do (galti se [[window]] use hone par error).`,
    `**[[module]] aur [[moduleResolution]]:** import kaise **samjhe/dhundhe** jayen. Bundler (Vite/Next) wale project me [[\"module\": \"ESNext\", \"moduleResolution\": \"bundler\"]]; Node ke liye [[NodeNext]]. **Galat chunav = \"Cannot find module\"** errors. Template ki value mat badlo jab tak wajah na ho.`,
    `**[[jsx]]:** React ke liye [[\"jsx\": \"react-jsx\"]] (naya transform — [[import React]] ki zaroorat nahi) ya Next.js me [[\"preserve\"]] (Next khud badalta). **Galat value par JSX error.**`,
    `**[[paths]] alias:** lambe [[../../../components/Button]] ki jagah **chhota alias**: [[\"paths\": { \"@/*\": [\"./src/*\"] }]] → [[import Button from \"@/components/Button\"]]. Purane projects me [[paths]] ke saath [[baseUrl]] bhi dikhta hai; **TypeScript 6 me wo deprecated hua aur 7 me hata diya gaya**, isliye use mat likho aur [[paths]] me [[./]] se shuru hone wala raasta do. **Dhyan:** ye sirf **TS ko batata** hai — **bundler ko bhi** alias batana padta (Vite: [[resolve.alias]]; Next.js [[paths]] khud padhta).`,
    `**Zaroori chhoti settings:** [[include]]/[[exclude]] (kaun si files — [[node_modules]] exclude), [[noEmit]] (Vite/Next me **sirf jaanch**, file nahi banani), [[isolatedModules]] (har file alag compile — bundlers ke liye), [[skipLibCheck]] (library ke [[.d.ts]] ki jaanch chhodo — tez, aam taur par true), [[esModuleInterop]], [[resolveJsonModule]], [[forceConsistentCasingInFileNames]] (file naam ke akshar mel khayen — Windows/Linux ka farak).`,
    `**Sakht karne wali extra settings (achhi aadat):** [[noUncheckedIndexedAccess]] ([[arr[0]]] ko [[T | undefined]] maane — bahut bugs bachaata), [[noUnusedLocals]], [[noFallthroughCasesInSwitch]], [[exactOptionalPropertyTypes]] (kam log). **Naye project me** pehle [[strict]]; fir ek-ek jodo.`,
    `**Purane JS project ko TS banana (migration):** [[allowJs]] + [[checkJs]] se dheere-dheere; [[strict]] pehle band rakh kar ek-ek file [[.ts]] banao, phir [[strict]] chalu. **Ek saath sab** mat badlo. [[// @ts-expect-error]] se kuch jagah **jaan-boojh kar** chhodo (comment me wajah) — [[any]] se behtar.`,
    `**Errors me madad:** error par **poora message padho** (aksar saaf hota); [[tsc --showConfig]] se asli config dekho; [[extends]] ( [[\"extends\": \"@tsconfig/strictest/tsconfig.json\"]]) se taiyar base lo; **monorepo** me [[references]]/[[extends]]. Editor ko TS version workspace wala chuno.`
  ],
  code:{demo:false, src:`// tsconfig.json  (Vite + React ke liye ek achha namoona — apne template se milao)
{
  "compilerOptions": {
    // --- kaun si JS aur kaun si built-in types ---
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.iterable"],

    // --- modules (bundler wala project) ---
    "module": "ESNext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,

    // --- React ---
    "jsx": "react-jsx",

    // --- SAKHT jaanch (sabse zaroori) ---
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,

    // --- Vite/Next: sirf jaanch, file nahi banani ---
    "noEmit": true,
    "skipLibCheck": true,

    // --- chhote import ---
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}

// Vite me alias bundler ko bhi batao (vite.config.ts):
//   resolve: { alias: { "@": "/src" } }
//
// Terminal:  npx tsc --noEmit      (poore project ki type-jaanch)`, note:`[[strict]] hamesha [[true]]. [[paths]] sirf TS ko batata hai — Vite me [[resolve.alias]] bhi chahiye, warna chalne par import nahi milega. [[noEmit]] isliye ki bundler hi JS banata hai, [[tsc]] sirf jaanchta hai.`},
  mistakes:[
    `**[[strict]] band rakhna** (ya [[strictNullChecks]] off) — [[null]]/[[undefined]] ki galtiyan (sabse aam bug) pakdi nahi jaati. Naye project me [[strict: true]]; purane me dheere-dheere.`,
    `[[paths]] alias likhna par **bundler me alias na dena** (editor khush, run-time par \"cannot resolve\"), aur [[module]]/[[moduleResolution]] ko bina samjhe badalna. Vite me [[resolve.alias]] jodo; template ki [[module]] settings tab tak mat chhedo.`],
  quiz:[
    {q:`[[strict: true]] kya karta hai aur kyun hamesha chalu rakhna chahiye?`, a:`Kai sakht jaanch ek saath chalu karta: [[strictNullChecks]] ([[null]]/[[undefined]] alag kism), [[noImplicitAny]], aadi. Bina iske TS aadha jaanchta aur sabse aam bugs ([[undefined]] par access) nikal jaate.`},
    {q:`[[paths]] alias ka kya kaam? Kya sirf tsconfig kaafi hai?`, a:`Lambe relative import ki jagah [[@/components/Button]] jaise chhote raaste. **Nahi** — [[tsconfig]] sirf TS ko batata; **bundler ko bhi** batana padta (Vite [[resolve.alias]]; Next.js [[paths]] khud padhta).`}],
  recap:`[[tsconfig.json]] = TS ke niyam. [[strict: true]] (hamesha), [[target]], [[lib]] ([[dom]] kab), [[module]]/[[moduleResolution: bundler]], [[jsx: react-jsx]], [[paths]] (+bundler alias), [[noEmit]], [[skipLibCheck]], [[noUncheckedIndexedAccess]]. Purana JS: [[allowJs]] se dheere-dheere. Template ki settings samajh kar badlo.`,
  can:[`Naye React + TS project ki [[tsconfig.json]] padh kar har important option ka kaam bata sakte ho.`, `[[paths]] alias lagakar bundler me bhi alias set kar sakte ho.`]},

{ i:2, slug:'ts-basic-types', icon:'type', title:'Basic types — string, number, boolean, null, undefined, any, unknown, never, void, object',
  hook:`Dukaan me **dibbe** hote hain: **\"cheeni\", \"namak\", \"haldi\"** ke label wale. Label dekh kar pata chalta hai andar kya hai aur use kaise use karna hai. **Types = variable ke dibbe ka label.** [[string]] (text), [[number]] (ginti), [[boolean]] (haan/na). Aur kuch **khaas labels**: [[null]] (dibba khaali **jaan-boojh kar**), [[undefined]] (kuch rakha hi nahi), [[any]] (**label hata diya — kuch bhi**, khatarnak), [[unknown]] (**pata nahi andar kya — pehle dekho phir use karo**, surakshit), [[never]] (is jagah kabhi pahunch hi nahi sakte), [[void]] (kuch lautata nahi).`,
  points:[
    `**Primitives (seedhe):** [[string]] ([[\"chai\"]]), [[number]] ([[10]], [[3.14]] — int aur float **dono ek hi** [[number]]), [[boolean]] ([[true]]/[[false]]), [[bigint]], [[symbol]]. **Chhote akshar** [[string]] (bada [[String]] wrapper object hai — **mat likho**). Udaharan: [[let name: string = \"Raunak\"]].`,
    `**Array aur tuple:** [[string[]]] (ya [[Array<string>]]) — kisi bhi lambai ka, ek hi kism. **Tuple** [[[string, number]]] — **tay lambai aur tay kism, order se** ([[[\"chai\", 15]]]). React ka [[useState]] ek tuple lautata hai ([[[value, setValue]]]) — isi liye. [[readonly string[]]] — badal nahi sakte.`,
    `**[[object]] aur object shape:** [[object]] bahut dheela (kuch bhi non-primitive). **Behtar:** shape likho: [[{ name: string; age: number }]]. Optional field [[age?: number]] ([[number | undefined]]). Readonly [[readonly id: number]]. (Naam dekar [[type]]/[[interface]] banana — agle topics.)`,
    `**[[null]] aur [[undefined]]:** [[strict]] me ye **alag kism** hain jo kisi aur me **nahi** milti: [[let a: string = null]] **error**. Chahiye to [[string | null]] likho (union). **Ye hi [[strictNullChecks]] ki taqat** — \"cannot read property of undefined\" jaise sabse aam bugs **compile par** pakde jaate. [[?.]] (optional chaining) aur [[??]] (nullish) se sambhalo.`,
    `**[[any]] — khatarnak chhoot:** [[any]] ka matlab \"TS, jaanch band karo.\" Kuch bhi assign, kuch bhi call — **sab chalta**, aur **doosre variables me bhi phailta** (infection). Galti run-time par. **Kab:** bahut kam — purana JS migrate karte waqt **asthayi**, ya bahut anokhi library. **Aadat:** [[any]] ka **dar** rakho.`,
    `**[[unknown]] — surakshit [[any]]:** \"kuch bhi ho sakta hai, par **pehle jaancho**, phir use karo.\" [[unknown]] par seedha [[.toUpperCase()]] **nahi** chalega; pehle **narrowing** ([[typeof x === \"string\"]]) — tab hi. **Kab:** bahar se aaya data (JSON, [[catch (e)]], user input) — **[[any]] ki jagah [[unknown]].** (Narrowing agle topics me.)`,
    `**[[void]] aur [[never]]:** **[[void]]** — function **kuch lautata nahi** ([[console.log]] jaisa): [[(): void]]. **[[never]]** — function **kabhi lautta hi nahi** ([[throw]] ya infinite loop), ya aisi jagah jahan value **ho hi nahi sakti** (switch me saare case nikalne ke baad — **exhaustive check**). Upyog: galti ka function [[: never]], aur union me **koi case chhoota to compile error.**`,
    `**[[any]] vs [[unknown]] vs [[never]] ek line me:** **[[any]]** = kuch bhi, koi jaanch nahi. **[[unknown]]** = kuch bhi, **jaanch ke baad hi use**. **[[never]]** = **koi value nahi** (kabhi nahi). Ye teen **interview ka pasandida sawal** hai (aakhri topic).`,
    `**Type annotation ka syntax:** [[variable: type]] ([[let x: number]]), function: [[(a: number, b: number): number]], object property: [[{ id: number }]], array: [[number[]]]. **Value nikaalna jaan-boojh kar:** **type assertion** [[value as string]] — **\"mujhe TS se zyada pata hai\"** (jaanch **nahi** karta!). Kam use, aur [[as any]] se bacho. [[!]] (non-null assertion: [[el!.value]]) bhi aisa hi — jokhim.`,
    `**Enums par ek nazar:** [[enum Status { Active, Inactive }]] — purana tareeka, run-time code banata. **Aaj aam salaah:** [[\"active\" | \"inactive\"]] jaisa **literal union** (agle topics) ya [[as const]] object — halka aur saaf. Enum **purane code** me milega, padhna aana chahiye.`
  ],
  code:{demo:false, src:`// ----- primitives -----
let name: string = "Raunak";
let age: number = 20;           // int aur float dono number
let isOnline: boolean = true;

// ----- array aur tuple -----
const prices: number[] = [10, 20, 30];
const pair: [string, number] = ["chai", 15];     // tay lambai aur kism, order se

// ----- object shape aur optional -----
const user: { name: string; age?: number } = { name: "Raunak" };

// ----- null / undefined (strict me alag kism) -----
let nick: string | null = null;      // null chahiye to union likho
// let bad: string = null;           // ERROR (strict)
console.log(nick?.toUpperCase() ?? "nick nahi");  // ?. aur ??

// ----- any: jaanch band (bachna) -----
let a: any = "kuch";
// a.nonsense();                      // TS chup, run-time par CRASH

// ----- unknown: pehle jaancho, phir use -----
function shout(x: unknown): string {
  // x.toUpperCase();                 // ERROR: x unknown hai
  if (typeof x === "string") return x.toUpperCase();   // narrow ke baad theek
  return "string nahi mila";
}

// ----- void aur never -----
function log(msg: string): void { console.log(msg); }          // kuch nahi lautata
function fail(msg: string): never { throw new Error(msg); }    // kabhi lautta nahi

// ----- assertion (jaanch NAHI karta — kam use) -----
const el = document.getElementById("name") as HTMLInputElement | null;`, note:`Bahar ke data aur [[catch (e)]] me [[any]] ki jagah [[unknown]] lo aur pehle narrow karo. [[as]] aur [[!]] jaanch nahi karte, sirf TS ko chup karate hain — jokhim.`},
  mistakes:[
    `**[[any]] phailana** (\"chalo abhi chalta hai\") — ek [[any]] doosre variables me bhi bahta, aur TS ki jaanch band ho jaati. Bahar ke data par [[unknown]] + narrowing (ya Zod) lo; [[as any]] ko aakhri chaara maano.`,
    `**Bade akshar [[String]]/[[Number]]/[[Object]]** likhna (wrapper types) aur [[null]]/[[undefined]] ko [[strict]] me alag na samajhna. Hamesha chhote [[string]]/[[number]]; [[null]] chahiye to [[string | null]] likho aur [[?.]]/[[??]] se sambhalo.`],
  quiz:[
    {q:`[[any]], [[unknown]] aur [[never]] me kya farak?`, a:`**[[any]]** kuch bhi, **koi jaanch nahi** (khatarnak). **[[unknown]]** kuch bhi, par **narrow karke hi use** (surakshit). **[[never]]** aisi value jo **kabhi hoti hi nahi** (throw/infinite loop/exhaustive check).`},
    {q:`[[null]]/[[undefined]] strict me kaise behave karte? [[void]] kya hai?`, a:`[[strictNullChecks]] me ye **alag kism** hain; [[string]] me [[null]] nahi de sakte — chahiye to [[string | null]]. **[[void]]** = function kuch nahi lautata.`}],
  recap:`Basic types: [[string]], [[number]], [[boolean]], [[bigint]], [[symbol]], array/tuple, object shape. [[null]]/[[undefined]] alag (strict). [[any]] = jaanch band (bacho); [[unknown]] = pehle narrow; [[never]] = kabhi nahi; [[void]] = kuch nahi lautata. [[as]]/[[!]] jaanch nahi karte. Enum ki jagah literal union.`,
  can:[`Variable, array, tuple aur object ko sahi type de sakte ho aur [[null]]/[[undefined]] safe tarah sambhal sakte ho.`, `[[any]] ki jagah [[unknown]] + narrowing lagana aur [[never]] ka matlab samjha sakte ho.`]},

{ i:3, slug:'ts-type-inference', icon:'bulb', title:'Type inference — when TS infers, when to annotate',
  hook:`Dukaan par tum **\"ek kilo cheeni\"** bolte ho aur dukaandaar **khud samajh jaata** ki dibba kaun sa, tarazu kaun si. Tumhe **har baar** \"cheeni wale dibbe se, 1000 gram wale paimane se\" nahi bolna padta. **TypeScript ka inference** wahi samajhdaar dukaandaar hai: [[const age = 20]] likha to **TS khud jaan leta** ki [[age]] ek [[number]] hai — tumhe [[: number]] likhna zaroori nahi. Aaj ka sawal: **kab TS par chhod dein, aur kab khud likhein?**`,
  points:[
    `**Inference kya hai:** TS value dekh kar **type khud nikaal leta** hai. [[let city = \"Delhi\"]] → [[string]]. [[const nums = [1, 2, 3]]] → [[number[]]]. [[const user = { name: \"R\", age: 20 }]] → [[{ name: string; age: number }]]. Editor me variable par **hover** karo — TS ne kya samjha dikhta hai (**sabse kaam ki aadat**).`,
    `**[[let]] vs [[const]] ka farak (widening):** [[let x = \"hi\"]] → [[string]] (badal sakta). [[const x = \"hi\"]] → **[[\"hi\"]]** (literal type — ye kabhi badlega nahi). Ye **widening/narrowing** hai; literal types ka kaam agle topics me. **Object ke andar** [[const o = { mode: \"dark\" }]] me [[mode]] ban jaata [[string]] (badal sakta) — literal chahiye to [[as const]].`,
    `**Function ke return ka inference:** [[function add(a: number, b: number) { return a + b }]] → return [[number]] **khud pata**. Kai log return type bhi likhte — **public/exported functions** par likhna **achha** (galti se return badla to turant pakda jaaye, aur dastavez jaisa kaam). Chhote andar ke function par chhodo.`,
    `**Kahan annotate KARNA zaroori hai:** (1) **Function ke parameters** — TS yahan se infer **nahi** kar sakta ([[function area(w, h)]] → [[any]], [[noImplicitAny]] se error). (2) **Khaali shuruaat:** [[const items = []]] ([[any[]]] jaisa) — [[const items: string[] = []]]. [[useState(null)]] — [[useState<User | null>(null)]]. (3) **Jab TS ka anumaan tumhare iraade se alag** ho. (4) **Bahar se aaya data** ([[JSON.parse]] [[any]] deta).`,
    `**Kahan annotate NAHI karna:** [[const count: number = 0]] (bekaar shor), [[const names: string[] = [\"a\", \"b\"]]], arrow function ke callback parameters jab context se pata ho: [[nums.map((n) => n * 2)]] — [[n]] ko TS **khud** [[number]] maanta (**contextual typing**). Zaroorat se zyada likhne se code bhaari aur galat annotation se bug.`,
    `**Contextual typing:** jahan function ko **kahin diya ja raha** hai wahan expected type se parameter ka type nikal aata. [[button.addEventListener(\"click\", (e) => {...})]] — [[e]] khud [[MouseEvent]]. [[arr.filter((x) => x > 1)]]. React me [[onClick={(e) => ...}]] me [[e]] khud typed. Isliye inline handlers me types **nahi** likhte; alag function banao to likhne padte.`,
    `**Best common type aur union:** [[[1, \"a\"]]] → [[(string | number)[]]]. [[const x = cond ? 1 : \"a\"]] → [[1 | \"a\"]] ([[const]] ke saath; [[let]] me [[string | number]]). **TS ek value ke liye sabse tang type** nikaalta; zaroorat se zyada chaudi type chahiye to khud likho ([[let x: number | string]]).`,
    `**Inference ki seemaayein (jab galat nikle):** (1) **Khaali object/array** — [[{}]] ya [[[]]] se shuru karke baad me bharna: TS [[never[]]] ya [[{}]] samajh leta. Annotate karo. (2) **Callback ke andar** variable ka type badalna. (3) **Async/Promise** — [[Promise<number>]]; return type TS nikaal leta. (4) **Overloaded** library functions. **Kaam ka niyam:** hover karke dekho; jo anumaan **tumhare iraade se mel na khaye** wahan annotate.`,
    `**[[satisfies]] operator (TS 4.9+):** value ko type se **jaancho par uska tang type bachaao**: [[const colors = { red: \"#f00\", green: [0, 255, 0] } satisfies Record<string, string | number[]>]]. [[colors.red]] abhi bhi [[string]] aur [[colors.green]] [[number[]]] (annotate karte to dono union ban jaate). Config objects me bahut kaam ka; **annotate = type badal do, satisfies = sirf jaancho.**`,
    `**Mool niyam (yaad rakho):** (1) **Parameters aur khaali shuruaat** — likho. (2) **Baaki** — TS par chhodo, hover se dekho. (3) **Exported/public API** — return type likho. (4) Sandeh ho to **[[unknown]]/[[any]] se bacho aur [[satisfies]]/annotation se saaf** karo. **Kam type likhna = saaf code, par sirf jahan TS sahi samjhe.**`
  ],
  code:{demo:false, src:`// ----- TS khud jaan leta (hover karke dekho) -----
let city = "Delhi";                    // string
const age = 20;                        // 20 (literal — const hai)
const nums = [1, 2, 3];                // number[]
const user = { name: "R", age: 20 };   // { name: string; age: number }
const doubled = nums.map((n) => n * 2);  // n khud number (contextual typing)

// ----- function: return khud pata, parameters likhne padte -----
function add(a: number, b: number) {   // return type: number (inferred)
  return a + b;
}
// function area(w, h) { ... }         // ERROR (noImplicitAny): w, h ka type batao

// ----- jahan annotate ZAROORI -----
const items: string[] = [];            // warna khaali array ka type nahi pata
// const [user2, setUser] = useState<User | null>(null);   // React me aise
type User = { id: number; name: string };

// ----- let vs const aur as const -----
let mode1 = "dark";                    // string
const mode2 = "dark";                  // "dark"
const cfg = { mode: "dark" } as const; // { readonly mode: "dark" }

// ----- bekaar annotation (mat likho) -----
// const count: number = 0;            // TS khud jaanta tha

// ----- satisfies: jaancho par tang type bachao -----
const colors = {
  red: "#f00",
  green: [0, 255, 0],
} satisfies Record<string, string | number[]>;

colors.red.toUpperCase();              // red abhi bhi string hai
colors.green.map((x) => x + 1);        // green abhi bhi number[]`, note:`Parameters aur khaali shuruaat par annotate karo, baaki TS par chhodo. [[satisfies]] jaancha bhi deta hai aur tang type bhi bachaata hai (annotate karte to union ban jaata).`},
  mistakes:[
    `**Har variable par type likhna** ([[const n: number = 0]]) — bekaar shor. Aur ulta: **function parameters aur khaali [[[]]]/[[useState(null)]] par type na likhna** — wahan TS infer nahi kar paata. Parameters/khaali shuruaat me likho, baaki chhodo.`,
    `Maan lena ki object ki property [[const o = { mode: \"dark\" }]] me **literal** rahegi (wo [[string]] ban jaati). Literal chahiye to [[as const]]; config jaanchna ho par type na badalni ho to [[satisfies]].`],
  quiz:[
    {q:`Kab TS par chhodein aur kab khud annotate karein?`, a:`**Chhodo:** [[const]]/local variables, callbacks (contextual typing). **Likho:** function **parameters**, khaali shuruaat ([[[]]], [[useState(null)]]), bahar ke data, aur exported function ka return type. Hover se dekho TS ne kya samjha.`},
    {q:`[[let x = "a"]] aur [[const x = "a"]] ka type kya? [[satisfies]] kab?`, a:`[[let]] → [[string]] (badal sakta); [[const]] → **[[\"a\"]]** (literal). **[[satisfies]]** jab value ko type se **jaancho par uska tang type bachaao** (config objects); annotate karne se type badal/chaudi ho jaati.`}],
  recap:`TS value se type khud nikaalta (hover dekho). [[let]] → chaudi type, [[const]] → literal; [[as const]]. Annotate: parameters, khaali shuruaat, bahar ka data, exported return. Mat likho: bekaar [[const n: number]]. Contextual typing (callbacks). [[satisfies]] = jaancho par type bachaao.`,
  can:[`Hover karke TS ka anumaan dekh kar tay kar sakte ho kahan annotate karna hai.`, `[[as const]], contextual typing aur [[satisfies]] ka sahi upyog kar sakte ho.`]},
];
