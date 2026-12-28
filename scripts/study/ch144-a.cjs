// Stage 1.7 · Chapter c1-7-1 (TypeScript ki Shuruaat) · topics 0-8
module.exports = [
{ i:0, slug:'typescript-intro-setup', icon:'code', title:'TypeScript kya hai aur setup — tsc, type check, pehli .ts file',
  hook:`Railway reservation form me "Age" ke khaane me koi **naam** likh de to counter wala **wahi** rok deta hai, train chalne ke baad nahi. **TypeScript wahi counter wala hai:** galti **code likhte waqt** pakadta hai, user ke phone par phatne se pehle.`,
  points:[
    `**TypeScript = JavaScript + types.** Har sahi JavaScript lagbhag sahi TypeScript hai; tum dheere-dheere types jodte ho.`,
    `**Types sirf jaanch ke liye hain:** chalne se pehle hata diye jaate hain. Browser aur Node aakhir me **JavaScript** hi chalate hain.`,
    `**Install:** project folder me [[npm i -D typescript]], phir [[npx tsc --init]] ([[tsconfig.json]] banta hai). Global install ki zaroorat nahi.`,
    `**Do kaam alag samjho:** **type check** ([[npx tsc --noEmit]]) aur **JavaScript banana** ([[npx tsc]]). Vite, Next.js jaise tools aksar sirf types hataate hain, **check nahi** karte, isliye CI me [[--noEmit]] alag chalao.`,
    `**Seedha chalana:** naye Node versions (22.18+, 24) [[node app.ts]] chala dete hain: types **hata** kar. Ye **type check nahi** karta.`,
    `**Version:** TypeScript **7** ka compiler Go me dobara likha gaya hai, isliye bahut tez hai. [[strict]] ab **default on** hai.`,
    `**Editor hi teacher hai:** VS Code me laal line par mouse le jao, error padho; kisi variable par hover karke uska type dekho.`,
    `**Galti padhne ka tareeka:** "Type X is not assignable to type Y" = **tumne X diya, chahiye Y**.`],
  code:{demo:false, src:`// Terminal
//   mkdir ts-seekho && cd ts-seekho
//   npm init -y
//   npm i -D typescript
//   npx tsc --init

// hello.ts
function greet(name: string): string {
  return "Namaste, " + name;
}

console.log(greet("Asha"));
// greet(42);   // Error: number ko string ki jagah nahi de sakte

//   npx tsc --noEmit     <- sirf jaanch
//   node hello.ts        <- chalao (Node 22.18+ / 24)`, note:`Comment hata kar [[greet(42)]] chalao: [[tsc]] rokega, par [[node hello.ts]] chala dega. Yahi **check aur run ka fark** hai.`},
  mistakes:[
    `Sochna ki TypeScript **runtime par data jaanchta** hai. API se aaya galat data type likhne se sahi nahi ho jaata.`,
    `Sirf dev server chalna dekh kar maan lena ki types theek hain. [[tsc --noEmit]] alag chalao.`],
  quiz:[
    {q:`Types runtime par kya karte hain?`, a:`**Kuch nahi.** Build ya run se pehle hata diye jaate hain; fayda editor aur [[tsc]] ki jaanch me hai.`},
    {q:`[[node app.ts]] aur [[tsc --noEmit]] me fark?`, a:`[[node]] types hata kar **chalata** hai, jaanchta nahi. [[tsc --noEmit]] **jaanchta** hai, file nahi banata.`}],
  recap:`TypeScript = JS + compile time jaanch. [[npm i -D typescript]], [[tsc --init]], [[tsc --noEmit]]. Types runtime par nahi rehte.`,
  can:[`Naya TypeScript project shuru karke type check chala sakte ho.`, `Type error message padh kar samajh sakte ho.`]},

{ i:1, slug:'typescript-primitive-annotations', icon:'type', title:'Primitive types aur type annotation — string, number, boolean, inference',
  hook:`Kirane ki dukaan me dabbon par **parchi** lagi hoti hai: "cheeni", "namak". Galat cheez daalne wale ko parchi rok deti hai. **Type annotation** variable ke dabbe ki wahi parchi hai.`,
  points:[
    `**Likhne ka tareeka:** [[let city: string = "Pune";]] naam, colon, type, value.`,
    `**Primitive types:** [[string]], [[number]] (int aur decimal dono), [[boolean]], [[bigint]], [[symbol]], [[null]], [[undefined]].`,
    `**Chhote akshar:** [[string]] likho, [[String]] nahi. Bada wala JavaScript ka object wrapper hai.`,
    `**Inference:** [[let price = 250;]] se TypeScript khud [[number]] samajh leta hai. Har jagah likhna zaroori nahi.`,
    `**[[const]] aur [[let]] ka fark:** [[const mode = "dark"]] ka type **exact** [["dark"]] hota hai; [[let mode = "dark"]] ka [[string]].`,
    `**Kab likhein:** function ke **parameters**, bina value wale variable, aur jahan inference galat ya bahut chauda ho.`,
    `**[[null]] aur [[undefined]]:** [[strict]] me ye apne aap [[string]] me nahi ghus sakte; [[string | null]] likhna padta hai.`,
    `**Number ke phande:** [[Number("abc")]] bhi [[number]] hai ([[NaN]]). Type sahi hona value sahi hone ki guarantee nahi.`],
  code:{demo:false, src:`let city: string = "Pune";
let qty = 2;                    // inferred: number
const unit = "kg";              // inferred: "kg" (exact)
let isPaid: boolean = false;

let coupon: string | null = null;   // abhi nahi hai
coupon = "DIWALI50";

// qty = "do";                  // Error: string -> number nahi
// let x: string = null;        // Error (strict)

function total(price: number, count: number): number {
  return price * count;
}
console.log(city, unit, isPaid, coupon, total(250, qty));`, note:`[[qty]] par hover karo: [[number]] dikhega, bina likhe. [[unit]] par hover karo: [["kg"]].`},
  mistakes:[
    `Har variable par type likhna, jahan value se saaf hai. Shor badhta hai, faayda nahi.`,
    `[[String]], [[Number]], [[Boolean]] (bade akshar) ko type ki tarah use karna.`],
  quiz:[
    {q:`[[let a = 5]] ka type?`, a:`[[number]], inference se.`},
    {q:`[[const b = "yes"]] ka type?`, a:`[["yes"]] (literal type), kyunki [[const]] badal nahi sakta.`}],
  recap:`Annotation [[: type]]. Primitive chhote akshar me. Jahan value se saaf ho, inference par chhodo; parameters par type likho.`,
  can:[`Variables aur parameters ko sahi primitive types de sakte ho.`, `Inference aur literal type ka fark bata sakte ho.`]},

{ i:2, slug:'typescript-arrays-tuples', icon:'list', title:'Arrays aur tuples — string[], Array<T>, readonly, [name, age]',
  hook:`Anda tray me **sirf ande** (array). Par tiffin ke dabbe me **pehle khaane me roti, doosre me sabzi**: jagah aur cheez dono tay (**tuple**).`,
  points:[
    `**Array:** [[string[]]] ya [[Array<string>]], dono ek hi. Poori list me **ek type**.`,
    `**Mila-jula:** [[(string | number)[]]]. Bracket zaroori, warna matlab badal jaata hai.`,
    `**Khaali array** ko type do: [[const names: string[] = [];]], taaki baad me galat cheez na ghuse.`,
    `**Tuple:** [[[string, number]]]: lambai aur har jagah ka type tay. [[useState]] jaisi [[[value, setter]]] jodi yahi hai.`,
    `**Naam wale tuple:** [[[x: number, y: number]]] padhne me saaf. Optional: [[[string, number?]]].`,
    `**[[readonly]]:** [[readonly string[]]] par [[push]] mana. Function ko array sirf padhna ho to yahi do.`,
    `**Index ka dhokha:** [[arr[10]]] ka type [[string]] dikhta hai, asal me [[undefined]]. [[noUncheckedIndexedAccess]] on karne se [[string | undefined]] milta hai.`,
    `**[[map]], [[filter]]** me element ka type apne aap pata hota hai; dobara likhne ki zaroorat nahi.`],
  code:{demo:false, src:`const fruits: string[] = ["aam", "kela"];
fruits.push("seb");
// fruits.push(5);                    // Error

const mixed: (string | number)[] = ["A", 1];

const point: [x: number, y: number] = [10, 20];
const [x, y] = point;

function printAll(items: readonly string[]) {
  // items.push("x");                 // Error: readonly
  console.log(items.map((i) => i.toUpperCase()).join(", "));
}
printAll(fruits);
console.log(mixed, x + y);`, note:`[[printAll]] array badal nahi sakta, ye signature se hi dikhta hai.`},
  mistakes:[
    `[[string | number[]]] likhna jab [[(string | number)[]]] chahiye tha. Pehla matlab: ek string **ya** numbers ki array.`,
    `Tuple ki jagah array likh dena aur phir har index par type jaanchna.`],
  quiz:[
    {q:`Array aur tuple me fark?`, a:`Array: kitne bhi, ek type. Tuple: **tay lambai**, har jagah ka apna type.`},
    {q:`[[readonly]] array kyun?`, a:`Function input ko galti se **badal na de**, aur padhne wale ko bharosa mile.`}],
  recap:`[[T[]]] list ke liye, [[[A, B]]] tay jodi ke liye, [[readonly]] badlav rokne ke liye.`,
  can:[`Array aur tuple me sahi chunav kar sakte ho.`, `Readonly parameter likh sakte ho.`]},

{ i:3, slug:'typescript-object-types', icon:'box', title:'Object types — optional, readonly, nested aur index signature',
  hook:`Aadhaar card ka **format tay** hai: naam, number zaroori; kuch jankari optional; number **badla nahi** ja sakta. Object type yahi format likhta hai.`,
  points:[
    `**Seedha likho:** [[{ name: string; age: number }]].`,
    `**Optional:** [[phone?: string]]. Padhte waqt type [[string | undefined]] hai, pehle jaancho.`,
    `**[[readonly]]:** [[readonly id: number]] ko banane ke baad badal nahi sakte (sirf compile time par).`,
    `**Nested:** [[address: { city: string; pin: string }]]. Bada ho jaaye to alag naam do.`,
    `**Anjaan keys:** [[{ [city: string]: number }]] ya [[Record<string, number>]].`,
    `**Extra property jaanch:** seedha object literal me galat ya faaltu key par error. Typo pakadne ke liye bahut kaam ka.`,
    `**Structural typing:** naam nahi, **shape** dekhi jaati hai. Jisme zaroori fields hain wo fit hai.`,
    `**Safe padhna:** [[user.address?.city ?? "pata nahi"]].`],
  code:{demo:false, src:`type User = {
  readonly id: number;
  name: string;
  phone?: string;
  address?: { city: string };
};

const user: User = { id: 1, name: "Asha" };

// user.id = 2;                          // Error: readonly
// const u: User = { id: 2, nme: "R" };  // Error: typo pakda gaya

console.log(user.phone?.length ?? 0);
console.log(user.address?.city ?? "shehar nahi diya");

const stock: Record<string, number> = { atta: 5 };
stock["dal"] = 2;
console.log(stock);`, note:`Typo wali line kholo: TypeScript batata hai [[nme]] jaisa koi field nahi.`},
  mistakes:[
    `Optional field ko bina jaanche use karna, ya [[!]] se chup kara dena.`,
    `Har object ko [[Record<string, any>]] bana dena: saari jaanch chali jaati hai.`],
  quiz:[
    {q:`[[age?: number]] ka matlab?`, a:`Field **ho bhi sakti hai, nahi bhi**; padhne par [[number | undefined]].`},
    {q:`[[readonly]] runtime par rokta hai?`, a:`**Nahi**, sirf type check me. Runtime rok ke liye [[Object.freeze]].`}],
  recap:`Object shape likho; [[?]] optional, [[readonly]] pakka, [[Record]] anjaan keys. Shape milni chahiye, naam nahi.`,
  can:[`API jaisa object type likh sakte ho.`, `Optional fields surakshit tareeke se padh sakte ho.`]},

{ i:4, slug:'typescript-functions', icon:'fx', title:'Functions — parameter, return type, optional, default, rest aur callbacks',
  hook:`Chai wale se order: "**kitni cup** (zaroori), **cheeni** (na bolo to normal)". Aur badle me **chai** hi milegi, samosa nahi. Function type yahi vaada hai.`,
  points:[
    `**Parameter type likhna zaroori:** bina type ke [[strict]] me "implicitly has an any type" error.`,
    `**Return type:** aksar infer ho jaata hai; public/export wale function par likho, galti sahi jagah dikhti hai.`,
    `**Optional:** [[title?: string]] (aakhir me). **Default:** [[count = 1]] (type khud samajh aata hai).`,
    `**Rest:** [[...nums: number[]]].`,
    `**Function type:** [[type Compare = (a: number, b: number) => number;]].`,
    `**Callback me type mat dohrao:** [[[1,2].map((n) => n * 2)]] me [[n]] khud [[number]] hai (contextual typing).`,
    `**[[void]]:** jiska return value use nahi karna. [[forEach]] ka callback.`,
    `**Options object:** 3 se zyada parameter ho to [[{ a, b, c }: Options]] lo; call padhne me saaf.`],
  code:{demo:false, src:`function order(cups: number, sugar = 1, note?: string): string {
  return cups + " chai, cheeni " + sugar + (note ? " (" + note + ")" : "");
}

function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}

type Operation = (a: number, b: number) => number;
const add: Operation = (a, b) => a + b;   // a, b apne aap number

type Options = { name: string; loud?: boolean };
function hello({ name, loud = false }: Options): void {
  console.log(loud ? name.toUpperCase() : name);
}

console.log(order(2), order(1, 0, "adrak"), sum(1, 2, 3), add(2, 3));
hello({ name: "Ravi", loud: true });`, note:`[[order()]] bina argument ke likho: error. [[order(1, "zyada")]] bhi error.`},
  mistakes:[
    `Optional parameter ko zaroori parameter se **pehle** rakhna.`,
    `Type [[Function]] likhna: kuch bhi bulaya ja sakta hai, jaanch gayab. Poora signature likho.`],
  quiz:[
    {q:`Optional aur default parameter me fark?`, a:`Optional na dene par [[undefined]]; default na dene par **tay value**.`},
    {q:`Callback ke parameter par type kab nahi likhna?`, a:`Jab function ka type pehle se pata ho, TypeScript **context se** samajh leta hai.`}],
  recap:`Parameters par type, return public API par; [[?]], default, rest; function type [[(a) => b]].`,
  can:[`Saaf signature wale functions likh sakte ho.`, `Callback type bana sakte ho.`]},

{ i:5, slug:'typescript-any-unknown-never-void', icon:'shield', title:'any, unknown, never, void — chaar khaas types',
  hook:`Courier ka **band dabba**: [[any]] wala bina dekhe andar haath daal deta hai; [[unknown]] wala pehle **kholkar jaanchta** hai. Doosra hi samajhdar hai.`,
  points:[
    `**[[any]]:** jaanch **band**. Kuch bhi karo, error nahi. Ek [[any]] aage failta hai.`,
    `**[[unknown]]:** kuch bhi rakh sakte ho, par **use karne se pehle jaanch** zaroori. Bahar ke data ke liye sahi.`,
    `**[[never]]:** jo **kabhi ho hi nahi sakta**: hamesha throw karne wala function, ya saare case nikalne ke baad bachi value.`,
    `**[[void]]:** function ka return value matlab ka nahi.`,
    `**[[catch (e)]]:** [[strict]] me [[e]] [[unknown]] hota hai; [[e instanceof Error]] se jaancho.`,
    `**[[JSON.parse]]** [[any]] deta hai. Turant [[unknown]] me rakho aur validate karo.`,
    `**[[noImplicitAny]]** ([[strict]] ka hissa) chupke se [[any]] banne nahi deta.`,
    `**Purana code migrate** karte waqt [[any]] thodi der theek; TODO likho aur ghatao.`],
  code:{demo:false, src:`let a: any = "hello";
a.foo.bar;                 // compile OK, chalne par crash  (khatra)

const raw: unknown = JSON.parse('{"name":"Asha"}');
// raw.name;               // Error: pehle jaancho

if (typeof raw === "object" && raw !== null && "name" in raw) {
  console.log(raw.name);   // ab safe
}

function fail(msg: string): never {
  throw new Error(msg);
}

try {
  fail("kuch gadbad");
} catch (e) {
  console.log(e instanceof Error ? e.message : "anjaan galti");
}`, note:`[[a.foo.bar]] par TypeScript chup hai, par ye line **crash** karegi. Isse hata kar chalao.`},
  mistakes:[
    `Error chup karne ke liye [[any]] laga dena. [[unknown]] + jaanch behtar.`,
    `[[catch]] me seedha [[e.message]] maan lena: throw kuch bhi ho sakta hai.`],
  quiz:[
    {q:`[[any]] aur [[unknown]] me fark?`, a:`Dono me kuch bhi rakh sakte ho; [[unknown]] use se pehle **narrow** karwata hai, [[any]] nahi.`},
    {q:`[[never]] kab?`, a:`Jahan value **aa hi nahi sakti**: throw, anant loop, ya exhaustive check.`}],
  recap:`[[any]] se bacho, [[unknown]] lo; [[never]] namumkin; [[void]] bekaar return.`,
  can:[`Bahar ke data ko [[unknown]] se surakshit handle kar sakte ho.`, `Chaaron types ka sahi use bata sakte ho.`]},

{ i:6, slug:'typescript-union-literal-basics', icon:'branch', title:'Union aur literal types — "ya ye ya wo" aur pehli narrowing',
  hook:`Ticket me class: **SL, 3AC, 2AC**. "Business" likhoge to form manega hi nahi. **Literal union** yahi tay list hai.`,
  points:[
    `**Union:** [[string | number]] = dono me se koi ek.`,
    `**Literal type:** [["pending" | "paid" | "failed"]]. Typo compile par pakda jaata hai, editor suggest bhi karta hai.`,
    `**Union par sirf common cheez** chalti hai jab tak jaanch na karo.`,
    `**Narrowing:** [[typeof x === "string"]] ke andar TypeScript ko pata hai [[x]] string hai.`,
    `**[[===]] se bhi narrow:** [[if (status === "paid")]].`,
    `**Object ki value chaudi ho jaati hai:** [[const c = { method: "GET" }]] me type [[string]]. [[as const]] se [["GET"]] bana rehta hai.`,
    `**Number literal:** [[1 | 2 | 3]] rating ke liye.`,
    `**Boolean flags ke dher** se behtar ek [[status]] union.`],
  code:{demo:false, src:`type Status = "pending" | "paid" | "failed";

function label(status: Status): string {
  if (status === "paid") return "Paisa aa gaya";
  if (status === "failed") return "Fail hua";
  return "Intezaar";
}

function show(id: string | number) {
  if (typeof id === "string") console.log(id.toUpperCase());
  else console.log(id.toFixed(0));
}

const config = { method: "GET" } as const;

console.log(label("paid"), config.method);
// label("payed");            // Error: typo
show("ab12");
show(42);`, note:`[[label("payed")]] wali line kholo: TypeScript turant typo pakadta hai.`},
  mistakes:[
    `[[status: string]] likhna jab values tay hain.`,
    `Union par bina jaanche [[.toUpperCase()]] chalana.`],
  quiz:[
    {q:`[[as const]] kya karta hai?`, a:`Values ko **exact literal** aur [[readonly]] banata hai.`},
    {q:`Narrowing kya hai?`, a:`Jaanch ke baad TypeScript ka type ko **chhota** samajhna.`}],
  recap:`Union = ya-ya; literal = tay values; [[typeof]]/[[===]] se narrow; [[as const]] se literal bachao.`,
  can:[`Status jaise union bana sakte ho.`, `Basic narrowing likh sakte ho.`]},

{ i:7, slug:'typescript-type-alias-interface-basics', icon:'layers', title:'type alias aur interface — apne types ko naam do',
  hook:`Har baar "do chammach chai patti, ek cup doodh..." bolne se achha hai naam de do: **"cutting chai"**. Type ko naam dena yahi hai.`,
  points:[
    `**[[type]]:** kisi bhi type ko naam: [[type Id = string | number]].`,
    `**[[interface]]:** object shape ke liye: [[interface User { name: string }]].`,
    `**Badhana:** [[interface Admin extends User {}]] ya [[type Admin = User & { role: string }]].`,
    `**Declaration merging:** ek naam ke do [[interface]] jud jaate hain; [[type]] me duplicate naam error.`,
    `**Union, tuple, mapped type** sirf [[type]] se.`,
    `**Niyam:** team ka ek tareeka chuno. Aam rivaaz: object ke liye [[interface]], baaki [[type]].`,
    `**Naam PascalCase** me; [[I]] prefix (IUser) TypeScript me aam nahi.`,
    `**Reuse:** ek jagah likho, [[export]] karo, [[import type]] se lo.`],
  code:{demo:false, src:`type Id = string | number;

interface User {
  id: Id;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

type Timestamped = { createdAt: Date };
type SavedUser = User & Timestamped;

const boss: Admin = { id: 1, name: "Asha", permissions: ["delete"] };
const saved: SavedUser = { id: "u2", name: "Ravi", createdAt: new Date() };

console.log(boss.name, saved.createdAt.getFullYear());`, note:`[[extends]] aur [[&]] dono se shape badhti hai.`},
  mistakes:[
    `Ek hi shape ko kai files me copy karna. Ek [[type]] banao aur import karo.`,
    `Galti se do [[interface]] ka ek naam rakhna: chupchap merge ho jaate hain.`],
  quiz:[
    {q:`Union ko naam dene ke liye kya?`, a:`[[type]]; [[interface]] union nahi ban sakta.`},
    {q:`Declaration merging kya hai?`, a:`Ek hi naam ke [[interface]] declarations ka **jud jaana**.`}],
  recap:`[[type]] kuch bhi naam deta hai; [[interface]] object shape, extend aur merge. Consistent raho.`,
  can:[`Reusable types bana kar share kar sakte ho.`, `[[type]] vs [[interface]] ka chunav samjha sakte ho.`]},

{ i:8, slug:'typescript-practice-todo-cli', icon:'monitor', title:'Practice: typed Todo CLI banao (basics ka poora istemaal)',
  hook:`Cycle chalana kitaab se nahi aata. Ab tak ke types ko ek chhote kaam me lagao: **terminal wala todo**.`,
  points:[
    `**Lakshya:** [[add]], [[done]], [[list]] commands wala program.`,
    `**Type pehle socho:** [[Todo = { id; title; done }]], [[Command]] ek literal union.`,
    `**Input bharosemand nahi:** [[process.argv]] se aaya string jaancho, tabhi [[Command]] maano.`,
    `**[[@types/node]]** chahiye: [[npm i -D @types/node]], aur [[tsconfig]] me [["types": ["node"]]].`,
    `**Exhaustive switch:** [[never]] check se naya command bhoolne par error.`,
    `**Chalao:** [[node todo.ts add "Doodh lao"]], check: [[npx tsc --noEmit]].`,
    `**Aage badhao:** [[remove]], [[fs]] se JSON file me save.`,
    `**Success ka paimana:** code me ek bhi [[any]] nahi.`],
  code:{demo:false, src:`// todo.ts
type Todo = { id: number; title: string; done: boolean };
type Command = "add" | "done" | "list";

const todos: Todo[] = [{ id: 1, title: "TypeScript padho", done: false }];

function isCommand(x: string): x is Command {
  return x === "add" || x === "done" || x === "list";
}

function run(command: Command, arg: string): void {
  switch (command) {
    case "add":
      todos.push({ id: todos.length + 1, title: arg, done: false });
      break;
    case "done": {
      const todo = todos.find((t) => t.id === Number(arg));
      if (todo) todo.done = true;
      else console.log("Ye id nahi mili");
      break;
    }
    case "list":
      break;
    default: {
      const bacha: never = command;   // naya command bhoole to error
      return bacha;
    }
  }
  console.table(todos);
}

const [first = "list", second = ""] = process.argv.slice(2);
if (isCommand(first)) run(first, second);
else console.log("Commands: add, done, list");`, note:`[[Command]] me [["remove"]] jodo aur [[tsc]] chalao: [[default]] wali line batayegi ki case baaki hai.`},
  mistakes:[
    `[[process.argv[2] as Command]] likh dena: galat input bhi "sahi" maan liya jaata hai.`,
    `[[@types/node]] ya [[types]] setting bhool kar "Cannot find name process" par atakna.`],
  quiz:[
    {q:`[[x is Command]] kya hai?`, a:`**Type predicate**: function [[true]] de to TypeScript [[x]] ko [[Command]] maanta hai.`},
    {q:`[[never]] wali line kyun?`, a:`Koi case chhoot jaaye to **compile error** aaye.`}],
  recap:`Types pehle, input jaancho, switch exhaustive rakho, [[any]] nahi.`,
  can:[`Chhota typed Node program bana sakte ho.`, `User input ko type guard se jaanch sakte ho.`]},
];
