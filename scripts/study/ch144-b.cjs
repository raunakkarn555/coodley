// Stage 1.7 · Chapter c1-7-2 (Core TypeScript) · topics 0-8
module.exports = [
{ i:0, slug:'typescript-discriminated-unions', icon:'branch', title:'Narrowing aur discriminated unions — exhaustive check',
  hook:`Hospital me har file par **rang ka sticker**: laal = emergency, hara = checkup. Sticker dekhte hi pata, andar kya milega. Union me wahi sticker **discriminant** hai.`,
  points:[
    `**Discriminant:** har variant me ek common field, alag literal value ke saath: [[kind: "circle"]].`,
    `**[[switch (shape.kind)]]** ke har case me sirf us variant ki fields milti hain.`,
    `**Narrowing ke tareeke:** [[typeof]], [[instanceof]], [["x" in obj]], [[===]], truthiness.`,
    `**Truthiness ka phanda:** [[if (count)]] me [[0]] bhi gayab ho jaata hai.`,
    `**Exhaustive check:** [[default]] me [[const x: never = shape]].`,
    `**Loading state:** [[idle | loading | success | error]] union, taaki "loading bhi aur error bhi" ban hi na sake.`,
    `**Apna guard:** [[function isUser(x: unknown): x is User]]. Andar ki jaanch sahi likhna **tumhari** zimmedari.`,
    `**Callback ke andar** [[let]] variable ki narrowing kho sakti hai; [[const]] me rakh lo.`],
  code:{demo:false, src:`type State =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function view(state: State): string {
  switch (state.status) {
    case "loading":
      return "Aa raha hai...";
    case "success":
      return state.data.join(", ");   // data sirf yahan
    case "error":
      return "Galti: " + state.message;
    default: {
      const bacha: never = state;
      return bacha;
    }
  }
}

console.log(view({ status: "success", data: ["a", "b"] }));
// view({ status: "loading", data: [] });   // Error`, note:`Naya variant [["empty"]] jodo: TypeScript [[default]] par turant error dega.`},
  mistakes:[
    `Sab fields optional wala ek bada object: [[{ loading?; data?; error? }]]. Namumkin states banne lagti hain.`,
    `Type guard me adhoori jaanch karke [[x is User]] ka jhootha vaada.`],
  quiz:[
    {q:`Discriminated union me zaroori kya hai?`, a:`Ek **common literal field**, har variant me alag value.`},
    {q:`[[never]] default ka fayda?`, a:`Naya variant add hone par **bhoole hue switch** compile par dikhte hain.`}],
  recap:`Sticker field + [[switch]] = surakshit narrowing; [[never]] se koi case na chhoote.`,
  can:[`UI state ko discriminated union se model kar sakte ho.`, `Apna type guard likh sakte ho.`]},

{ i:1, slug:'typescript-enums-as-const', icon:'list', title:'Enum vs as const object — tay values ka set',
  hook:`Traffic light ki **teen hi batti** hain. Unhe ek set me likhna hai. Do tareeke: [[enum]] aur [[as const]] object.`,
  points:[
    `**[[enum]]:** [[enum Role { Admin, User }]] runtime par **asli object** banata hai.`,
    `**Number enum** ki value 0, 1... apne aap; **string enum** me khud likho, logs me padhne layak.`,
    `**Type stripping ke saath enum nahi chalta:** [[node file.ts]] aur [[erasableSyntaxOnly]] ise mana karte hain.`,
    `**[[as const]] object:** saada JavaScript, har jagah chalta hai.`,
    `**Usse type:** [[type Role = (typeof ROLES)[keyof typeof ROLES]]].`,
    `**Sirf type chahiye** (runtime list nahi) to literal union sabse saada.`,
    `**Purane projects** me enum milega; samajhna zaroori, hatana zaroori nahi.`,
    `**Values par loop:** [[Object.values(ROLES)]].`],
  code:{demo:false, src:`const ROLES = {
  admin: "ADMIN",
  editor: "EDITOR",
  viewer: "VIEWER",
} as const;

type Role = (typeof ROLES)[keyof typeof ROLES];  // "ADMIN" | "EDITOR" | "VIEWER"

function canEdit(role: Role): boolean {
  return role !== ROLES.viewer;
}

console.log(Object.values(ROLES), canEdit("EDITOR"));
// canEdit("OWNER");            // Error

// enum wala tareeka (tsc se chalta hai, sirf type stripping se nahi):
// enum Color { Red = "RED", Green = "GREEN" }`, note:`[[ROLES]] me ek key jodo: [[Role]] type apne aap badal jaata hai.`},
  mistakes:[
    `[[as const]] bhool jaana: values [[string]] ban jaati hain aur [[Role]] bekaar.`,
    `Number enum par bharosa karke beech me member jodna: saved numbers ka matlab badal jaata hai.`],
  quiz:[
    {q:`[[enum]] aur literal union me runtime fark?`, a:`[[enum]] JavaScript **object banata** hai; union **kuch nahi** banata.`},
    {q:`[[as const]] ke bina kya hota?`, a:`Value ka type chauda [[string]] ho jaata.`}],
  recap:`Sirf type: union. List bhi chahiye: [[as const]] object. [[enum]] padhna aana chahiye.`,
  can:[`[[as const]] se type nikaal sakte ho.`, `Enum kab na lein, bata sakte ho.`]},

{ i:2, slug:'typescript-assertions-satisfies', icon:'check', title:'Type assertion (as), non-null (!) aur satisfies',
  hook:`Dost bole "**bharosa rakh**, ye ghee asli hai" (that is [[as]]). Samajhdar pehle **jaanch** karta hai aur phir bhi asliyat yaad rakhta hai (that is [[satisfies]]).`,
  points:[
    `**[[value as Type]]:** tum TypeScript se kehte ho "maan lo". Runtime par **koi badlav nahi**.`,
    `**Bilkul alag types** par [[as]] error deta hai; [[as unknown as T]] zabardasti hai, khatra.`,
    `**[[el!]]:** "ye null nahi". Galat nikla to crash.`,
    `**Behtar:** [[if (!el) throw ...]] ya [[instanceof]] jaanch.`,
    `**[[satisfies]]:** value ko type se **jaanchta** hai, par inferred sateek type **bachata** hai.`,
    `**Annotation vs satisfies:** [[: Type]] likhne par sateek jankari kho sakti hai.`,
    `**[[as const]]** assertion surakshit hai: sirf type sankra karta hai.`,
    `**Kab [[as]] jaayaz:** jab tumhare paas sach me zyada jankari ho (test fixtures, DOM jiski tumne jaanch ki).`],
  code:{demo:false, src:`type Color = string | [number, number, number];

const theme = {
  primary: "#3de8b0",
  danger: [255, 0, 0],
} satisfies Record<string, Color>;

theme.primary.toUpperCase();   // OK: TS ko pata hai string hai
theme.danger.map((n) => n);    // OK: tuple hai

// const bad = { primary: 5 } satisfies Record<string, Color>;  // Error

const input: unknown = "42";
// const n = input as number;   // chalega, par jhooth
const n = typeof input === "string" ? Number(input) : 0;
console.log(n + 1);`, note:`[[satisfies]] ki jagah [[: Record<string, Color>]] likho: [[theme.primary.toUpperCase()]] par error aayega.`},
  mistakes:[
    `API response par [[as User]] lagakar maan lena ki data sahi hai.`,
    `Har [[possibly null]] error ko [[!]] se dabana.`],
  quiz:[
    {q:`[[as]] value badalta hai?`, a:`**Nahi.** Sirf compile time ka daava hai.`},
    {q:`[[satisfies]] ka fayda?`, a:`Jaanch bhi, aur **sateek inferred type** bhi.`}],
  recap:`[[as]] aur [[!]] daave hain, jaanch nahi. Config objects par [[satisfies]].`,
  can:[`[[satisfies]] sahi jagah laga sakte ho.`, `Khatarnak assertion pehchaan sakte ho.`]},

{ i:3, slug:'typescript-classes', icon:'box', title:'Classes — public, private, readonly, implements, abstract',
  hook:`Bank locker: kuch cheez **sab dekh sakte**, kuch sirf **bank**, kuch sirf **tum**. Class ke access modifiers yahi pehra hain.`,
  points:[
    `**Field type** class me upar likho; [[strict]] me constructor me value dena zaroori.`,
    `**[[public]]** default; **[[private]]** sirf class me; **[[protected]]** bachche class me bhi.`,
    `**[[private]] vs [[#field]]:** [[private]] sirf compile time; [[#]] JavaScript ka asli private.`,
    `**[[readonly]]:** constructor ke baad nahi badlega.`,
    `**Parameter properties** ([[constructor(private name: string)]]) chhota syntax hai, par type stripping me nahi chalta.`,
    `**[[implements]]:** class interface ka vaada poora kare.`,
    `**[[abstract]]:** adhoori base class, seedha [[new]] nahi.`,
    `**Zaroorat par hi class:** saade data ke liye object type kaafi.`],
  code:{demo:false, src:`interface Payable {
  pay(amount: number): string;
}

abstract class Account implements Payable {
  readonly owner: string;
  #balance = 0;

  constructor(owner: string) {
    this.owner = owner;
  }
  deposit(n: number) { this.#balance += n; }
  get balance() { return this.#balance; }
  abstract pay(amount: number): string;
}

class Savings extends Account {
  pay(amount: number) {
    return this.owner + " ne " + amount + " diye";
  }
}

const a = new Savings("Asha");
a.deposit(500);
console.log(a.balance, a.pay(100));
// a.#balance;            // Error
// new Account("x");      // Error: abstract`, note:`[[implements]] hata kar [[pay]] ka naam badlo aur dekho error kahan aata hai.`},
  mistakes:[
    `[[private]] ko security samajhna: runtime par padha ja sakta hai.`,
    `Lambi inheritance chain. Aksar composition saada hota hai.`],
  quiz:[
    {q:`[[private]] aur [[#]] me fark?`, a:`[[private]] sirf type check; [[#]] **runtime** par bhi private.`},
    {q:`[[abstract]] method ka matlab?`, a:`Base me sirf signature; bachche class ko **likhna hi** padega.`}],
  recap:`Modifiers se pehra, [[implements]] se vaada, [[abstract]] se dhaancha.`,
  can:[`Typed class hierarchy likh sakte ho.`, `[[private]] aur [[#]] me chunav kar sakte ho.`]},

{ i:4, slug:'typescript-generics-basics', icon:'variable', title:'Generics basics — ek code, kai types',
  hook:`Tiffin box ek hi design, andar **idli** rakho ya **paratha**; bahar wahi nikalta hai jo rakha tha. Generic function wahi box hai.`,
  points:[
    `**Samasya:** [[any]] se reuse milta hai par type kho jaata hai.`,
    `**Hal:** [[function first<T>(list: T[]): T | undefined]].`,
    `**[[T]] placeholder hai;** call par apne aap bharta hai.`,
    `**Haath se dena:** [[useState<string | null>(null)]] jaisa, jab inference ke paas jankari na ho.`,
    `**Generic type:** [[type ApiResponse<T> = { ok: boolean; data: T }]].`,
    `**Built-in generics:** [[Array<T>]], [[Promise<T>]], [[Map<K, V>]].`,
    `**Kai parameters:** [[<K, V>]].`,
    `**Niyam:** [[T]] kam se kam do jagah dikhe (input-output jodne ke liye), warna generic ki zaroorat nahi.`],
  code:{demo:false, src:`function first<T>(list: T[]): T | undefined {
  return list[0];
}

const a = first([1, 2, 3]);       // number | undefined
const b = first(["x", "y"]);      // string | undefined

type ApiResponse<T> = { ok: boolean; data: T };

const res: ApiResponse<{ name: string }[]> = {
  ok: true,
  data: [{ name: "Asha" }],
};

function pair<K, V>(key: K, value: V): [K, V] {
  return [key, value];
}

console.log(a, b, res.data[0]?.name, pair("age", 21));`, note:`[[a]] aur [[b]] par hover karo: ek hi function, alag types.`},
  mistakes:[
    `Generic ki jagah [[any]] likhna.`,
    `[[function log<T>(x: T): void]] jaisa bekaar generic; [[unknown]] kaafi tha.`],
  quiz:[
    {q:`[[<T>]] kya hai?`, a:`**Type parameter**: call ke waqt asli type se bharta hai.`},
    {q:`[[any]] se behtar kyun?`, a:`Input aur output ka **rishta bacha** rehta hai.`}],
  recap:`Generic = type ka placeholder; input-output jodta hai.`,
  can:[`Generic function aur type likh sakte ho.`, `Kab generic nahi chahiye, bata sakte ho.`]},

{ i:5, slug:'typescript-generic-constraints', icon:'filter', title:'Generic constraints — extends, keyof aur default type',
  hook:`"Koi bhi gaadi parking me aa sakti hai, **bas number plate ho**." [[T extends]] wahi shart hai.`,
  points:[
    `**Constraint:** [[<T extends { id: number }>]] matlab T me kam se kam [[id]].`,
    `**Faayda:** andar [[item.id]] safely, aur bahar poora T wapas.`,
    `**[[K extends keyof T]]:** sirf maujood key ka naam.`,
    `**[[T[K]]]:** us key ki value ka type.`,
    `**Default:** [[<T = string>]] na bataya jaaye to.`,
    `**Constraint vs parameter type:** [[(x: HasId)]] lautate waqt baaki fields bhula deta hai; generic nahi.`,
    `**[[const]] type parameter:** [[<const T>]] literal values bachata hai.`,
    `**Zyada constraint** se code padhna mushkil; jitna chahiye utna.`],
  code:{demo:false, src:`function findById<T extends { id: number }>(list: T[], id: number): T | undefined {
  return list.find((item) => item.id === id);
}

function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const users = [{ id: 1, name: "Asha", city: "Pune" }];

console.log(findById(users, 1)?.city);        // city bachi hai
console.log(getValue(users[0]!, "name"));
// getValue(users[0]!, "age");                 // Error: aisi key nahi

type Box<T = string> = { value: T };
const s: Box = { value: "chai" };
console.log(s.value);`, note:`[["age"]] wali line kholo: galat key compile par ruk jaati hai.`},
  mistakes:[
    `Constraint bhool kar andar [[item.id]] par error, phir [[as any]].`,
    `[[key: string]] lena jab [[keyof T]] chahiye tha.`],
  quiz:[
    {q:`[[K extends keyof T]] ka matlab?`, a:`[[K]] sirf [[T]] ki **kisi key ka naam** ho sakta hai.`},
    {q:`Default type parameter kab lagta hai?`, a:`Jab na diya jaaye aur infer bhi na ho.`}],
  recap:`[[extends]] se shart, [[keyof]] se sahi key, [[T[K]]] se value type.`,
  can:[`Surakshit [[getValue]] jaisa function likh sakte ho.`, `Constraint aur seedhe parameter type ka fark bata sakte ho.`]},

{ i:6, slug:'typescript-keyof-typeof-indexed', icon:'hash', title:'typeof, keyof aur indexed access — ek source se kai types',
  hook:`Menu card ek baar chhapa; **order form, bill, rate list** sab usi se banao. Do jagah likhoge to ek din mel tootega.`,
  points:[
    `**[[typeof value]]** (type ki jagah par): value se type nikaalo.`,
    `**[[keyof T]]:** T ki keys ka union.`,
    `**[[T["field"]]]:** us field ka type.`,
    `**Array element:** [[(typeof list)[number]]].`,
    `**Function se:** [[ReturnType<typeof fn>]], [[Parameters<typeof fn>]].`,
    `**Single source of truth:** value badli to type apne aap.`,
    `**[[as const]]** ke saath exact values milti hain.`,
    `**JavaScript ka [[typeof]]** runtime string deta hai; type wala [[typeof]] compile time ka.`],
  code:{demo:false, src:`const MENU = [
  { item: "chai", price: 15 },
  { item: "samosa", price: 20 },
] as const;

type MenuItem = (typeof MENU)[number];
type ItemName = MenuItem["item"];            // "chai" | "samosa"

const settings = { theme: "dark", fontSize: 16 };
type Settings = typeof settings;
type SettingKey = keyof Settings;            // "theme" | "fontSize"

function priceOf(name: ItemName): number {
  return MENU.find((m) => m.item === name)!.price;
}

const key: SettingKey = "theme";
console.log(priceOf("chai"), settings[key]);`, note:`[[MENU]] me "lassi" jodo: [[ItemName]] apne aap badhta hai.`},
  mistakes:[
    `Wahi list value me bhi aur type me bhi alag-alag likhna.`,
    `[[keyof settings]] likhna; value par pehle [[typeof]] chahiye.`],
  quiz:[
    {q:`[[keyof typeof obj]] kya deta hai?`, a:`Object ki **keys ka union**.`},
    {q:`Array ke element ka type?`, a:`[[(typeof arr)[number]]].`}],
  recap:`[[typeof]] se value→type, [[keyof]] se keys, [[[ ]]] se field type.`,
  can:[`Ek constant se related types nikaal sakte ho.`, `Duplicate types hata sakte ho.`]},

{ i:7, slug:'typescript-utility-types-practical', icon:'tool', title:'Utility types kaam me — Partial, Pick, Omit, Record, Awaited',
  hook:`Ek hi **aadhaar data** se: form ko sab optional chahiye, ID card ko sirf naam-photo, public list ko password ke bina. Utility types yahi kainchi hain.`,
  points:[
    `**[[Partial<T>]]** sab optional (update/patch); **[[Required<T>]]** ulta.`,
    `**[[Pick<T, K>]]** chuni hui fields; **[[Omit<T, K>]]** chhod kar baaki.`,
    `**[[Record<K, V>]]:** keys ka set, sabki value ek type.`,
    `**[[Readonly<T>]]**, **[[NonNullable<T>]]**.`,
    `**[[Exclude]] / [[Extract]]:** union se hatao ya nikaalo.`,
    `**[[ReturnType]], [[Parameters]], [[Awaited]]:** function aur Promise se type.`,
    `**Sab shallow hain:** nested object ke andar [[Partial]] asar nahi karta.`,
    `**API me sensitive field** hataane ke liye type kaafi nahi: runtime object se bhi hatao.`],
  code:{demo:false, src:`type User = { id: number; name: string; email: string; password: string };

type PublicUser = Omit<User, "password">;
type UserPatch = Partial<Pick<User, "name" | "email">>;
type ByRole = Record<"admin" | "guest", PublicUser[]>;

function toPublic({ password, ...rest }: User): PublicUser {
  return rest;                        // runtime se bhi hataya
}

async function load() {
  return { total: 3 };
}
type Loaded = Awaited<ReturnType<typeof load>>;   // { total: number }

const patch: UserPatch = { name: "Ravi" };
const groups: ByRole = { admin: [], guest: [] };
const x: Loaded = { total: 1 };
console.log(toPublic({ id: 1, name: "A", email: "a@b.in", password: "s" }), patch, groups, x);`, note:`Output me [[password]] nahi dikhega kyunki use **object se** nikala gaya, sirf type se nahi.`},
  mistakes:[
    `[[as PublicUser]] likhkar maanna ki password hat gaya.`,
    `[[Omit]] me typo: galat key par bhi error nahi aata, field bani rehti hai.`],
  quiz:[
    {q:`[[Pick]] aur [[Omit]] me fark?`, a:`[[Pick]] batao kya **rakhna**; [[Omit]] batao kya **hataana**.`},
    {q:`[[Awaited<Promise<number>>]]?`, a:`[[number]].`}],
  recap:`Ek base type se roop banao; runtime data alag se saaf karo.`,
  can:[`CRUD ke types utility se bana sakte ho.`, `Shallow hone ki seema jaante ho.`]},

{ i:8, slug:'typescript-project-library-system', icon:'book', title:'Project: typed Library system — generics, unions aur classes saath me',
  hook:`Mohalle ki library: kitaabein, member, issue-return. Chhota hai, par **har core concept** iske andar lag jaata hai.`,
  points:[
    `**Types:** [[Book]], [[Member]], aur [[Loan]] ki state union.`,
    `**Generic [[Repo<T>]]:** add, find, all.`,
    `**Result type:** galti ko value ki tarah lautao.`,
    `**Niyam:** issued kitaab dobara issue na ho.`,
    `**Encapsulation:** data [[#]] field me.`,
    `**Jaanch:** [[tsc --noEmit]] bina error.`,
    `**Tests:** [[node --test]] se do-teen case.`,
    `**Aage:** JSON file me save aur Zod se load validate.`],
  code:{demo:false, src:`type Book = { id: number; title: string; issuedTo?: string };
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

class Repo<T extends { id: number }> {
  #items: T[] = [];
  add(item: T): void { this.#items.push(item); }
  find(id: number): T | undefined { return this.#items.find((i) => i.id === id); }
}

const books = new Repo<Book>();
books.add({ id: 1, title: "Godaan" });

function issue(id: number, member: string): Result<Book> {
  const book = books.find(id);
  if (!book) return { ok: false, error: "Kitaab nahi mili" };
  if (book.issuedTo) return { ok: false, error: "Pehle se issued" };
  book.issuedTo = member;
  return { ok: true, value: book };
}

for (const r of [issue(1, "Asha"), issue(1, "Ravi")]) {
  console.log(r.ok ? r.value.title + " mili" : r.error);
}`, note:`[[r.value]] sirf [[r.ok]] true wali shaakha me milta hai.`},
  mistakes:[
    `Har galti par [[throw]]: caller ko pata nahi kya-kya ho sakta hai.`,
    `[[#items]] bahar lauta kar koi bhi badal de. Zaroorat ho to copy lautao.`],
  quiz:[
    {q:`[[Result<T>]] ka fayda?`, a:`Caller ko **galti handle karni padti** hai, type majboor karta hai.`},
    {q:`[[Repo<T>]] me constraint kyun?`, a:`[[find]] ko [[id]] chahiye.`}],
  recap:`Union state + generic repo + Result = chhota par pakka design.`,
  can:[`Ek chhota domain type-safe bana sakte ho.`, `Error ko type me dikha sakte ho.`]},
];
