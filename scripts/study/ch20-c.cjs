// Stage 1.5 · Chapter c1-5-6 (TypeScript with React) · topics 8-11
module.exports = [
{ i:8, slug:'ts-generics', icon:'copy', title:'Generics — <T>, generic functions, generic interfaces, constraints',
  hook:`Tiffin ka **dabba** socho. Dabba **wahi** hai — par andar **dal** rakho to \"dal ka dabba\", **sabzi** rakho to \"sabzi ka dabba\". Dabba banane wala **har cheez ke liye alag dabba nahi banata**; ek dabba banata hai jisme **andar kya aayega wo baad me tay** hota hai. **Generic = aisa dabba.** [[<T>]] ek **khaali jagah (placeholder)** hai jo **istemaal ke waqt** bhari jaati hai: [[Box<string>]], [[Box<number>]]. Isse tum **ek hi code** likhte ho jo **kai types ke saath surakshit** chalta. [[Array<T>]], [[Promise<T>]], [[useState<T>]] — sab generic hain, tum pehle se use kar rahe ho!`,
  points:[
    `**Samasya jo generics hal karte:** [[function first(arr: any[]): any { return arr[0] }]] — [[any]] se **type kho** jaata ([[first([1,2])]] ka nateeja [[any]]). Ya har type ke liye alag function ([[firstNumber]], [[firstString]]) — dohrav. **Generic:** ek function jo **jo type aaya wahi lautaaye.**`,
    `**Generic function:** [[function first<T>(arr: T[]): T | undefined { return arr[0] }]]. [[<T>]] = \"ek type, abhi pata nahi, jo bhi hoga\". [[first([1, 2, 3])]] → TS **khud** [[T = number]] nikaalta (**inference**) → return [[number | undefined]]. [[first([\"a\"])]] → [[string | undefined]]. **Ek code, har type surakshit.**`,
    `**Type argument khud dena:** [[first<string>([...])]] — jab TS infer na kar paye (jaise khaali array, ya [[useState<User | null>(null)]]). **Aam niyam:** pehle TS par chhodo; zaroorat par [[<...>]] likho. Naam [[T]] riwaaj hai ([[Type]]); kai ho to [[T, U]], ya matlab wale naam ([[TItem]], [[TKey]]).`,
    `**Do ya zyada type parameters:** [[function pair<A, B>(a: A, b: B): [A, B] { return [a, b] }]]. [[pair(1, \"x\")]] → [[[number, string]]]. [[function map<T, U>(arr: T[], fn: (x: T) => U): U[]]] — input aur output **alag types** (ye [[Array.map]] ka asli roop).`,
    `**Generic interface/type:** [[interface Box<T> { value: T }]]; [[const b: Box<number> = { value: 5 }]]. **API response ka wrapper:** [[interface ApiResponse<T> { data: T; error: string | null }]] — [[ApiResponse<User[]>]], [[ApiResponse<Product>]] — **ek hi wrapper, kai data**. Bahut kaam ka React/Next.js me.`,
    `**Generic class aur type alias:** [[class Stack<T> { private items: T[] = []; push(x: T) {...} pop(): T | undefined {...} }]]. [[type Maybe<T> = T | null | undefined]]. [[Stack<number>]] me [[push(\"a\")]] **error.** React me class kam, par samajhna zaroori.`,
    `**Constraints ([[extends]]):** [[T]] ko **kuch seema** do: [[function longest<T extends { length: number }>(a: T, b: T) { return a.length >= b.length ? a : b }]] — [[T]] wahi jisme [[length]] ho ([[string]], array). Bina constraint ke [[a.length]] **error**. **\"Kuch bhi\" nahi, \"is shape wala kuch bhi\".**`,
    `**[[keyof]] ke saath (surakshit property access):** [[function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key] }]]. [[getProp(user, \"name\")]] → [[string]]; [[getProp(user, \"nmae\")]] **error**. **[[T[K]]]** = us key ka type. Isi se type-safe [[pick]], [[groupBy]] bante.`,
    `**Default type parameters:** [[interface Page<T = unknown> { items: T[] }]] — [[Page]] likho to [[Page<unknown>]]. [[useState]] ki tarah. **Kam** use, par library types me aam.`,
    `**React me generics:** (1) **Hooks:** [[useState<User | null>(null)]], [[useRef<HTMLInputElement>(null)]], [[useReducer]]. (2) **Generic component:** [[function List<T>({ items, render }: { items: T[]; render: (item: T) => ReactNode })]] — [[<List items={users} render={(u) => u.name} />]] me [[u]] khud [[User]]. [[.tsx]] me arrow generic [[<T,>(...)]] likhna padta (comma) — verify. (3) **Custom hook:** [[useFetch<T>(url): { data: T | null }]].`,
    `**Sahi upyog ka niyam:** generic **tab** jab **input aur output ke types ka rishta** ho (jo aaya wahi/uska hissa lautao). Agar [[T]] **sirf ek jagah** aata to generic ki **zaroorat nahi** ([[function f<T>(x: T): void]] bekaar). **Zyada generics = padhna mushkil** — saada rakho; pehle concrete likho, phir dohrav dikhe tab generic banao.`,
    `**Galtiyan:** (1) generic me [[T]] ko seedha use karna ([[T.length]]) — constraint chahiye. (2) [[any]] ki jagah [[T]] na lena. (3) [[T]] ko **runtime value** samajhna ([[new T()]] **nahi** chalta — types erased). (4) Bina wajah **bahut zyada type parameters.** (5) Ek hi [[T]] do alag cheezon se bandhna jab alag chahiye.`
  ],
  code:{demo:false, src:`// ----- samasya: any se type kho jaata -----
function firstAny(arr: any[]): any { return arr[0]; }
const a = firstAny([1, 2]);      // any — kuch bhi kar lo, TS chup

// ----- generic function: jo aaya wahi lautao -----
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const n = first([1, 2, 3]);      // number | undefined (T = number khud mila)
const s = first(["a", "b"]);     // string | undefined

// ----- do type parameters -----
function map<T, U>(arr: T[], fn: (x: T) => U): U[] {
  return arr.map(fn);
}
const lens = map(["aa", "b"], (w) => w.length);   // number[]

// ----- generic interface: API wrapper -----
interface ApiResponse<T> { data: T; error: string | null }
type User = { id: number; name: string };
const res: ApiResponse<User[]> = { data: [{ id: 1, name: "R" }], error: null };

// ----- constraint: sirf wahi jisme length ho -----
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
longest("chai", "doodh");        // theek (string)
longest([1, 2], [3]);            // theek (array)
// longest(10, 20);              // ERROR: number me length nahi

// ----- keyof: surakshit property access -----
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const u: User = { id: 1, name: "R" };
getProp(u, "name");              // string
// getProp(u, "nmae");           // ERROR: "nmae" "id" | "name" me nahi

// ----- React: generic component (.tsx me) -----
import type { ReactNode } from "react";
function List<T>({ items, render }: { items: T[]; render: (item: T) => ReactNode }) {
  return <ul>{items.map((it, i) => <li key={i}>{render(it)}</li>)}</ul>;
}
// <List items={[u]} render={(x) => x.name} />   // x khud User`, note:`[[T]] ek khaali jagah hai jo istemaal par bharti hai (aksar TS khud nikaalta). [[extends]] se [[T]] par seema lagti hai, aur [[K extends keyof T]] se galat property naam compile par pakda jaata hai.`},
  mistakes:[
    `**Bina wajah generic** ([[function f<T>(x: T): void]]) ya [[any]] ki jagah [[T]] na dena. Generic tab jab input-output types ka rishta ho; warna saada type likho.`,
    `Generic [[T]] par **seedha property** ([[T.length]]) maangna (constraint bhoolna) ya [[T]] ko run-time value samajhna ([[new T()]]). [[T extends {...}]] lagao; types compile ke baad hat jaate hain.`],
  quiz:[
    {q:`Generics kya hain aur [[any]] se kaise behtar? Ek udaharan do.`, a:`**Type ki khaali jagah** ([[<T>]]) jo use par bharti — **input-output types ka rishta** bana rehta. [[first<T>(arr: T[]): T | undefined]] [[number[]]] ko [[number]] lautaata, [[any]] type kho deta.`},
    {q:`Generic constraint ([[extends]]) aur [[keyof]] ke saath [[getProp]] kaise kaam karta?`, a:`[[T extends { length: number }]] = \"is shape wala koi bhi\". [[K extends keyof T]] = key **T ki asli key** ho, aur return [[T[K]]] — galat key compile par pakdi.`}],
  recap:`Generic = type ki khaali jagah [[<T>]]; input-output type ka rishta. Functions, interfaces ([[ApiResponse<T>]]), classes. Constraints ([[T extends ...]]), [[K extends keyof T]] + [[T[K]]]. Default params. React: [[useState<T>]], generic component, [[useFetch<T>]]. Zaroorat par hi.`,
  can:[`Generic function aur interface likh kar [[first<T>]] aur [[ApiResponse<T>]] jaise helpers bana sakte ho.`, `[[extends]] aur [[keyof]] se generic ko surakshit seema de sakte ho aur React generic component bana sakte ho.`]},

{ i:9, slug:'ts-utility-types', icon:'wrench', title:'Utility types — Partial, Required, Pick, Omit, Record, Readonly, ReturnType, Parameters, Awaited',
  hook:`Tumhare paas ek **aadhaar card** hai (naam, pata, janm tithi, photo). Ab **kaam ke hisaab se** alag version chahiye: ek form me **sirf naam aur pata** (**Pick**), ek me **photo ke bina** (**Omit**), ek me **saari cheezein optional** (**Partial**), ek **sirf padhne ke liye** (**Readonly**). **Har baar naya form** nahi banate — **purane se kaat-chhaant** karte hain. **Utility types TS ke kaat-chhaant ke auzaar hain:** ek type se **naya type** banao bina dohrav ke.`,
  points:[
    `**Kyun chahiye:** [[interface User { id; name; email; password }]]. **Edit form** ke liye sab optional chahiye, **list** ke liye sirf [[id, name]], **public** me [[password]] ke bina. Teen alag type haath se likhne se **dohrav** aur **sync bigadta**. Utility types **ek asli type se** baaki nikaalte.`,
    `**[[Partial<T>]]:** **saare fields optional** (?). [[Partial<User>]] → sab [[?]]. **Upyog:** **update/patch** ([[updateUser(id, patch: Partial<User>)]]), form ka shuruaati draft. **Dhyan:** [[Partial]] **sirf pehli star** par (nested object ke andar nahi — [[DeepPartial]] khud banana).`,
    `**[[Required<T>]]:** **saare fields zaroori** ([[?]] hata deta). [[Required<Config>]]. **Upyog:** default bharne ke baad (sab maujood).`,
    `**[[Readonly<T>]]:** **saare fields sirf padhne ke liye.** [[const u: Readonly<User> = ...; u.name = \"x\"]] **error**. **Upyog:** immutable state/config; React state ko galti se badalne se bachaata. [[readonly string[]]] / [[ReadonlyArray<T>]] array ke liye. **Compile-time hi** (run-time par freeze nahi — [[Object.freeze]] alag).`,
    `**[[Pick<T, K>]]:** **sirf chune hue fields rakho.** [[Pick<User, \"id\" | \"name\">]] → [[{ id; name }]]. **Upyog:** list item, props ka chhota hissa. **[[K]] sirf [[T]] ki asli keys** — galat key error.`,
    `**[[Omit<T, K>]]:** **ye fields hata do, baaki rakho.** [[Omit<User, \"password\">]] → baaki sab. **Upyog:** public user, create form ([[Omit<User, \"id\">]] — id server banata). **Pick vs Omit:** thode fields chahiye → **Pick**; thode nahi chahiye → **Omit.** (Omit ki [[K]] ko kuch bhi string le leta — typo na pakadta; **Pick zyada surakshit** — verify.)`,
    `**[[Record<K, V>]]:** **keys ka set [[K]], har ek ki value [[V]].** [[Record<\"sm\" | \"md\" | \"lg\", number>]] → [[{ sm: number; md: number; lg: number }]] — **koi key chhooti to error**. [[Record<string, number>]] = koi bhi string key (dictionary). **Upyog:** lookup table, status → label map: [[const label: Record<Status, string> = {...}]] (naya Status jodo to **yahan error** — exhaustive!).`,
    `**[[ReturnType<typeof fn>]]:** function ke **return ka type** nikaalo — **dohrav ke bina.** [[type U = ReturnType<typeof getUser>]]. **[[Parameters<typeof fn>]]:** arguments ka **tuple**: [[Parameters<typeof add>]] → [[[number, number]]]. [[Parameters<typeof f>[0]]] pehla argument. Library ke function ke types nikaalne me kaam ka.`,
    `**[[Awaited<T>]]:** **Promise ke andar ka type** (nested bhi): [[Awaited<Promise<string>>]] → [[string]]. Async function ka asli nateeja: [[type Data = Awaited<ReturnType<typeof fetchUsers>>]] ([[ReturnType]] [[Promise<User[]>]] deta; [[Awaited]] se [[User[]]]).`,
    `**Aur kaam ke:** [[NonNullable<T>]] ([[null]]/[[undefined]] hatao), [[Exclude<U, X>]] (union se hatao), [[Extract<U, X>]] (sirf wahi), [[InstanceType<typeof Class>]], [[ThisParameterType]] (kam), **React: [[React.ComponentProps<typeof Button>]]** (kisi component ke props nikaalo), [[React.ComponentPropsWithoutRef<\"button\">]] (HTML element ke props). [[Capitalize]], [[Uppercase]], [[Lowercase]] (string literal ke liye).`,
    `**Jod kar chalana:** [[Partial<Pick<User, \"name\" | \"email\">>]] — sirf do field, dono optional. [[Readonly<Record<Status, string>>]]. [[Omit<User, \"id\"> & { role: Role }]]. Khud ka helper: [[type Update<T> = Partial<Omit<T, \"id\">>]]. **Padhne me mushkil ho to naam do** ([[type UserPatch = ...]]).`,
    `**Sahi upyog:** **ek asli type** (source of truth) rakho aur baaki **uske utility types se** nikalo — kal ek field jodo to sab jagah apne aap. **Galti:** utility types ka itna **gehra jaal** ki padhna mushkil — **naam deke todo.** Aur [[any]] se bacho.`
  ],
  code:{demo:false, src:`interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "member";
}

// ----- Partial / Required / Readonly -----
type UserPatch = Partial<User>;                  // sab optional (update ke liye)
function updateUser(id: number, patch: Partial<Omit<User, "id">>) { /* ... */ }
updateUser(1, { name: "Naya" });                 // sirf ek field theek

const frozen: Readonly<User> = { id: 1, name: "R", email: "r@x.in", password: "x", role: "member" };
// frozen.name = "Z";                            // ERROR: readonly

// ----- Pick / Omit -----
type UserListItem = Pick<User, "id" | "name">;           // list ke liye
type PublicUser   = Omit<User, "password">;               // password ke bina
type CreateUser   = Omit<User, "id">;                     // id server banata

// ----- Record: lookup table (koi key chhoote to ERROR) -----
type Status = "idle" | "loading" | "error";
const label: Record<Status, string> = {
  idle: "Shuru karo",
  loading: "Aa raha hai...",
  error: "Galti",
};
const counts: Record<string, number> = {};               // koi bhi string key

// ----- ReturnType / Parameters / Awaited -----
async function fetchUsers(): Promise<User[]> { return []; }
type FetchResult = ReturnType<typeof fetchUsers>;         // Promise<User[]>
type Data        = Awaited<ReturnType<typeof fetchUsers>>; // User[]

function add(a: number, b: number) { return a + b; }
type AddArgs = Parameters<typeof add>;                    // [a: number, b: number]

// ----- React: kisi component ke props nikalna -----
import type { ComponentProps } from "react";
function Button(props: { variant: "primary" | "ghost"; label: string }) { return null; }
type ButtonProps = ComponentProps<typeof Button>;`, note:`Ek asli [[User]] type rakho aur baaki [[Pick]]/[[Omit]]/[[Partial]] se nikalo — kal ek field jodoge to sab jagah apne aap. [[Record<Status, string>]] me naya status jodte hi error aata hai jahan label chhoota.`},
  mistakes:[
    `Har use-case ke liye **alag type haath se likhna** (dohrav; sync bigadta) ya [[Partial]] ko **nested** par bhi laagu maan lena (wo sirf pehli star). Asli type se [[Pick]]/[[Omit]]/[[Partial]] nikalo; gehre ke liye [[DeepPartial]] khud banao.`,
    `[[Omit]] me **typo** (wo kuch bhi string leta) aur utility types ka **itna gehra jaal** ki padha na jaaye. Thode fields chahiye to [[Pick]]; jodkar chalaao par **naam do** ([[type UserPatch = ...]]).`],
  quiz:[
    {q:`[[Partial]], [[Pick]], [[Omit]], [[Record]] ek line me batao aur ek-ek upyog.`, a:`**[[Partial<T>]]** sab optional (update). **[[Pick<T,K>]]** sirf chune fields (list item). **[[Omit<T,K>]]** ye hatao (public user). **[[Record<K,V>]]** key-set ki value-map (status → label; chhoote key par error).`},
    {q:`[[ReturnType]], [[Parameters]] aur [[Awaited]] se async function ka asli nateeja kaise nikalte?`, a:`[[ReturnType<typeof f>]] → [[Promise<User[]>]]; [[Awaited<...>]] se Promise khol kar → [[User[]]]. [[Parameters<typeof f>]] arguments ka tuple deta.`}],
  recap:`Utility types = ek type se naya type. [[Partial]] (sab optional), [[Required]], [[Readonly]], [[Pick]]/[[Omit]], [[Record]] (exhaustive map), [[ReturnType]]/[[Parameters]]/[[Awaited]], [[NonNullable]]/[[Exclude]]/[[Extract]], React [[ComponentProps]]. Asli type ek, baaki uske utility se. Jaal gehra na ho.`,
  can:[`[[Pick]]/[[Omit]]/[[Partial]] se ek asli type se list, public aur update types bana sakte ho.`, `[[Record<Status, ...>]] se exhaustive lookup table aur [[Awaited<ReturnType<...>>]] se async nateeja type nikal sakte ho.`]},

{ i:10, slug:'ts-mapped-conditional-types', icon:'layers', title:'Mapped types, conditional types, template literal types',
  hook:`Ek **photocopy machine** socho jo **har page par ek ek badlaav** karke copy nikaale: \"har page ko **laal** kar do\" (**mapped type**). Ya ek **sorting dabba**: \"agar cheez **phal** hai to **kela** wale dabbe me, **warna** doosre me\" (**conditional type**). Ya ek **naam-chhapne wali machine**: \"**\"on\" + naam ka pehla akshar bada**\" (**template literal type**). **Ye teeno TypeScript ke andar ke auzaar hain jinse upar ke saare utility types bane hain.** Roz likhna zaroori nahi — par **samajhna zaroori** taaki library ke types padh sako aur khud chhote utility bana sako.`,
  points:[
    `**Mapped type kya hai:** kisi type ki **har key par loop** karke naya type banana: [[type MyReadonly<T> = { readonly [K in keyof T]: T[K] }]]. Padho: \"[[T]] ki har key [[K]] ke liye, wahi value [[T[K]]], par [[readonly]].\" **Ye [[Readonly<T>]] ka asli code hai!** [[keyof T]] = T ki saari keys ka union; [[K in ...]] = unpar loop.`,
    `**Modifiers (+ aur -):** [[readonly]] aur [[?]] ko **jodo ya hatao**: [[{ -readonly [K in keyof T]: T[K] }]] (readonly hatao), [[{ [K in keyof T]-?: T[K] }]] (optional hatao = [[Required]]), [[{ [K in keyof T]?: T[K] }]] (= [[Partial]]). **Isi se [[Partial]], [[Required]], [[Readonly]] bane hain.**`,
    `**Mapped type ke udaaharan:** [[type Nullable<T> = { [K in keyof T]: T[K] | null }]] (sab fields me [[null]] ki ijazat). [[type Setters<T> = { [K in keyof T]: (v: T[K]) => void }]]. [[type Flags<K extends string> = { [P in K]: boolean }]] (union se object — [[Record]] jaisa).`,
    `**Key remapping ([[as]]):** keys ko **badal** do: [[type Getters<T> = { [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K] }]] → [[{ name: string }]] se [[{ getName: () => string }]]. **Filter** bhi: [[as T[K] extends Function ? never : K]] (function wali keys hata do). Advanced, library-style.`,
    `**Conditional type:** **type ka if-else:** [[T extends U ? X : Y]] — \"agar [[T]] [[U]] me aata hai to [[X]], warna [[Y]]\". [[type IsString<T> = T extends string ? \"yes\" : \"no\"]]; [[IsString<\"a\">]] → [[\"yes\"]], [[IsString<1>]] → [[\"no\"]]. **Padhne ka tareeka:** [[extends]] = \"kya ye us jagah baith sakta hai?\"`,
    `**[[infer]] — type nikaalna:** conditional ke andar **\"yahan jo bhi aaye use [[R]] naam do\"**: [[type ElementOf<T> = T extends (infer E)[] ? E : never]] — [[ElementOf<string[]>]] → [[string]]. **[[ReturnType<T>]] ka asli code:** [[T extends (...args: any) => infer R ? R : any]]. **Awaited** bhi aise. **Ye sabse shaandar auzaar hai.**`,
    `**Distributive conditional (khaas phanda):** [[T]] **union** ho to conditional **har member par alag** chalta: [[type ToArray<T> = T extends any ? T[] : never]]; [[ToArray<string | number>]] → [[string[] | number[]]] (na ki [[(string | number)[]]]). Rokne ke liye [[[T]] extends [any]]] jaise bracket me lapeto. [[Exclude<T, U>]] aur [[Extract<T, U>]] isi se bane hain.`,
    `**Template literal types:** string literals ko **jod kar naya literal:** [[type Greeting = \`Hello \${string}\`]] ([[\"Hello Raunak\"]] theek). **Union ke saath saare mel:** [[type Side = \"top\" | \"left\"; type Prop = \`margin-\${Side}\`]] → [[\"margin-top\" | \"margin-left\"]]. [[Capitalize]], [[Uppercase]], [[Lowercase]], [[Uncapitalize]] ke saath.`,
    `**Asli upyog (jahan kaam aate):** (1) **Event names:** [[\`on\${Capitalize<EventName>}\`]]. (2) **CSS/Tailwind-style** props ([[\`\${number}px\`]]). (3) **Routes:** [[\`/users/\${number}\`]]. (4) **Library types padhna** (Zod, React Query, Prisma sab inka bhaari upyog). (5) **Typed API clients.** Roz ke app-code me **kam**; library likhne ya bahut generic code me zyada.`,
    `**Jokhim aur seemaayein:** (1) **Compile slow** ho sakta (bahut gehre conditional/recursive types). (2) **Padhna mushkil** — chhote helper me todo aur **naam do**. (3) **Recursion ki seema** (~50 star; verify). (4) Chalaki **tab** jab sach me dohrav bachta ho. **Niyam:** pehle utility types, phir zaroorat par apna.`,
    `**Seekhne ka tareeka:** [[TypeScript Playground]] ([[typescriptlang.org/play]]) me [[type X = ...]] likho aur **hover** karo — nateeja turant dikhta. Pehle [[Partial]]/[[ReturnType]] ke **asli code** padho (hover → \"go to definition\" se lib.d.ts me dikhta); samajh aa jayega ki andar se **ye hi teen auzaar** hain.`
  ],
  code:{demo:false, src:`// ----- mapped type: har key par loop -----
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };      // Readonly ka asli roop
type MyPartial<T>  = { [K in keyof T]?: T[K] };              // Partial
type Mutable<T>    = { -readonly [K in keyof T]: T[K] };     // readonly hatao
type Required2<T>  = { [K in keyof T]-?: T[K] };             // optional hatao

type User = { id: number; name: string };
type NullableUser = { [K in keyof User]: User[K] | null };   // sab me null ki ijazat

// ----- key remapping (as) -----
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type UserGetters = Getters<User>;     // { getId: () => number; getName: () => string }

// ----- conditional type: type ka if-else -----
type IsString<T> = T extends string ? "yes" : "no";
type A = IsString<"x">;               // "yes"
type B = IsString<42>;                // "no"

// ----- infer: andar ka type nikaalo -----
type ElementOf<T> = T extends (infer E)[] ? E : never;
type E1 = ElementOf<string[]>;        // string

type MyReturnType<T> = T extends (...args: any) => infer R ? R : never;   // ReturnType ka roop
type R1 = MyReturnType<() => number>; // number

// ----- distributive: union par har member alag -----
type ToArray<T> = T extends any ? T[] : never;
type D = ToArray<string | number>;    // string[] | number[]

// ----- template literal types -----
type Side = "top" | "left";
type Margin = \`margin-\${Side}\`;       // "margin-top" | "margin-left"
type EventName = "click" | "hover";
type Handler = \`on\${Capitalize<EventName>}\`;   // "onClick" | "onHover"
type Px = \`\${number}px\`;               // "12px", "3.5px" ...

// Playground me hover karke nateeja dekho: typescriptlang.org/play`, note:`[[Partial]], [[Readonly]], [[ReturnType]], [[Exclude]] sab inhi teen auzaaron se bane hain: mapped (loop), conditional (if-else, [[infer]]), template literal (string jodna). Playground me hover karke nateeja dekhna seekhne ka sabse achha tareeka hai.`},
  mistakes:[
    `Mapped/conditional types ko **bina zaroorat** roz ke code me ghusa dena (padhna mushkil, compile dheema). Pehle utility types ([[Pick]], [[Partial]]...) lo; apna tab jab sach me dohrav ho, aur chhote naam wale helper me todo.`,
    `**Distributive conditional** ka phanda (union par har member alag chalta) na samajhna aur [[infer]] ko run-time cheez maan lena. Union ko roknaa ho to [[[T] extends [U]]]; types compile ke baad hat jaate hain. Playground me hover karke jaancho.`],
  quiz:[
    {q:`Mapped type, conditional type aur template literal type ek-ek line me.`, a:`**Mapped:** key par loop ([[{ [K in keyof T]: ... }]] — [[Partial]]/[[Readonly]] aise bane). **Conditional:** type ka if-else ([[T extends U ? X : Y]], [[infer]] se nikaalna — [[ReturnType]]). **Template literal:** literals jod kar naya ([[\`on\${Capitalize<E>}\`]]).`},
    {q:`[[infer]] kya karta hai? [[ReturnType]] ka asli code kaisa hai?`, a:`Conditional ke andar **type ko naam dena/nikaalna**. [[ReturnType<T>]] = [[T extends (...args: any) => infer R ? R : any]] — function ka return [[R]] nikaal leta.`}],
  recap:`Mapped: [[{ [K in keyof T]: ... }]] (+/- [[readonly]], [[?]], [[as]] remap). Conditional: [[T extends U ? X : Y]], [[infer]], distributive (union par har member). Template literal: [[\`...\${T}\`]] + [[Capitalize]]. Utility types inhi se bane. Roz kam; library padhne me zaroori. Playground me hover. Jaal gehra na ho.`,
  can:[`[[Partial]]/[[Readonly]]/[[ReturnType]] ke asli code (mapped, conditional, [[infer]]) padh kar samjha sakte ho.`, `Chhote apne helper types ([[Nullable<T>]], [[Getters<T>]], event-name types) bana sakte ho.`]},

{ i:11, slug:'react-typescript-components', icon:'code', title:'React + TypeScript — FC<Props>, ReactNode, ReactElement, event types',
  hook:`Tumne pichhle chapters me [[props]] dekhe: ek component **dusre ko cheezein deta hai.** Bina TypeScript ke **koi bhi kuch bhi** bhej sakta ([[<Button label={5} />]] — number bhej diya!). TypeScript ke saath **props ek contract** ban jaate hain: \"Button ko **[[label: string]]** chahiye aur **[[onClick]] ek function** — galat bheja to **likhte hi laal underline.**\" Aaj dekhenge **props ko type kaise dein, [[children]] ka sahi type, aur events ke types** (sabse zyada kaam ke).`,
  points:[
    `**Props ko type do (sabse saada):** [[type ButtonProps = { label: string; disabled?: boolean }]]; [[function Button({ label, disabled = false }: ButtonProps) { ... }]]. **Function ke parameter par annotation** — bas. Galat/chhoota prop par **parent me turant error.** Return type **TS khud** nikaalta ([[JSX.Element]]).`,
    `**[[FC<Props>]] ka sach:** [[const Button: React.FC<ButtonProps> = (...) => ...]] — purana, bahut milega. **Aaj aam salaah: [[FC]] mat lo**, seedha function par props annotate karo. Wajah: (1) pehle [[FC]] **implicit [[children]]** deta tha (galat). (2) **Generic components** nahi ban paate. (3) Zaroori nahi. **Purana code padhna aana chahiye**, naya seedha function.`,
    `**[[children]] ka type:** **[[React.ReactNode]]** — jo kuch bhi render ho sake (JSX, string, number, [[null]], array). [[type CardProps = { children: React.ReactNode }]]. **[[ReactNode]] sabse aam.** [[PropsWithChildren<P>]] ([[P & { children?: ReactNode }]]) bhi mil jaata. React 19 me bhi [[ReactNode]] hi.`,
    `**[[ReactNode]] vs [[ReactElement]] vs [[JSX.Element]]:** **[[ReactNode]]** = jo bhi render ho sake (sabse chaudi; [[string]], [[null]] sab). **[[ReactElement]]** = **sirf JSX element** ([[<div />]]) — [[null]]/string nahi. **[[JSX.Element]]** ≈ [[ReactElement]] (naye React types me [[React.JSX.Element]]; verify). **Niyam:** **[[children]]/render ke liye [[ReactNode]]**; [[ReactElement]] tab jab **sirf element** chahiye (jaise [[cloneElement]]).`,
    `**Event types (sabse kaam ke):** [[React.MouseEvent<HTMLButtonElement>]] ([[onClick]]), [[React.ChangeEvent<HTMLInputElement>]] ([[onChange]]), [[React.FormEvent<HTMLFormElement>]] ([[onSubmit]]), [[React.KeyboardEvent<HTMLInputElement>]] ([[onKeyDown]]), [[React.FocusEvent]], [[React.DragEvent]]. **Pattern:** [[React.XxxEvent<ElementKaType>]]. [[e.target.value]], [[e.currentTarget]] ka type isi se milta.`,
    `**Handler ke do tareeke:** (1) **Inline** — [[<input onChange={(e) => setName(e.target.value)} />]] — **[[e]] ka type khud** (contextual typing), likhna **nahi**. (2) **Alag function** — [[function handleChange(e: React.ChangeEvent<HTMLInputElement>) {...}]] — **type likhna padta**. **Handler type:** [[React.ChangeEventHandler<HTMLInputElement>]] — poora function type ek naam me.`,
    `**Callback props ke types:** [[onSave: (note: Note) => void]] — **parent ko kya milega.** [[onChange: (value: string) => void]]. **Optional callback:** [[onClose?: () => void]]; use se pehle [[onClose?.()]]. **Return [[void]]** hota (parent kuch lauta de to bhi chalega). **Naam:** [[onXxx]] (prop), [[handleXxx]] (andar ka function).`,
    `**HTML element ke saare props lena:** apna [[Button]] jo **asli [[<button>]] ke sab props** ([[type]], [[disabled]], [[aria-*]]) bhi **aage de**: [[type Props = React.ComponentPropsWithoutRef<\"button\"> & { variant: \"primary\" | \"ghost\" }]]; [[function Button({ variant, ...rest }: Props) { return <button {...rest} /> }]]. **Design system ka aadhaar.** (React 19 me [[ref]] bhi seedha prop — [[ComponentProps]]; verify.)`,
    `**Default aur optional props:** [[size?: \"sm\" | \"lg\"]] aur destructure me default ([[size = \"sm\"]]). **Required prop ko optional mat** karo \"chal jaayega\" soch kar. **Union props (variant)** aur discriminated union se **impossible combinations** hata do (pichhle topic).`,
    `**Generic components:** [[function Select<T extends { id: string }>({ options, onSelect }: { options: T[]; onSelect: (o: T) => void })]] — [[T]] khud nikal aata. [[FC]] se ye mushkil — ek aur wajah function seedha likhne ki. **Style prop:** [[React.CSSProperties]] ([[style?: React.CSSProperties]]). **Ref prop:** [[React.Ref<HTMLInputElement>]] / [[RefObject]] (agle topic).`,
    `**Common galtiyan:** (1) [[any]] se props — type kho jaata. (2) **[[children]] ka type [[JSX.Element]]** rakhna (string/null phir error) — [[ReactNode]] lo. (3) **Event ka element type galat** ([[HTMLInputElement]] ki jagah [[HTMLElement]]) — [[e.target.value]] nahi milta. (4) **Props ko [[interface]]/[[type]] naam na dena** (inline bada) — naam do aur export karo. (5) [[React.FC]] me [[children]] maan lena.`
  ],
  code:{demo:false, src:`import type { ReactNode, ComponentPropsWithoutRef } from "react";
import { useState } from "react";

// ----- 1) simple props + default -----
type GreetingProps = { name: string; excited?: boolean };
function Greeting({ name, excited = false }: GreetingProps) {
  return <h2>Namaste, {name}{excited ? "!" : "."}</h2>;
}
// <Greeting name={5} />   // ERROR: number ko string me nahi de sakte

// ----- 2) children = ReactNode -----
type CardProps = { title: string; children: ReactNode };
function Card({ title, children }: CardProps) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

// ----- 3) HTML <button> ke saare props + apna variant -----
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "ghost";
};
function Button({ variant = "primary", ...rest }: ButtonProps) {
  return <button data-variant={variant} {...rest} />;
}
// <Button onClick={() => {}} disabled aria-label="Save">Save</Button>   // sab type-safe

// ----- 4) events -----
function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");

  // alag function: event ka type likhna padta
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQ(e.target.value);
  }
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch(q.trim());
  }
  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") setQ("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">Khojo</label>
      <input id="q" value={q} onChange={handleChange} onKeyDown={handleKey} />
      {/* inline: e ka type khud (contextual typing), likhna nahi */}
      <button type="button" onClick={(e) => { e.currentTarget.blur(); }}>Band</button>
    </form>
  );
}

// ----- 5) generic component -----
type SelectProps<T> = { options: T[]; label: (o: T) => string; onSelect: (o: T) => void };
function Select<T>({ options, label, onSelect }: SelectProps<T>) {
  return (
    <ul>
      {options.map((o, i) => (
        <li key={i}><button onClick={() => onSelect(o)}>{label(o)}</button></li>
      ))}
    </ul>
  );
}`, note:`[[children]] ke liye [[ReactNode]] lo, [[FC]] ki jagah seedha function par props annotate karo. Inline handler me event ka type TS khud nikaalta; alag function me [[React.ChangeEvent<HTMLInputElement>]] jaise likhna padta hai. [[ComponentPropsWithoutRef<"button">]] se design-system ke buttons banaate hain.`},
  mistakes:[
    `[[children]] ko [[JSX.Element]] type dena (string/[[null]] par error) ya [[React.FC]] se [[children]] maan lena. [[children: React.ReactNode]] likho aur naye code me [[FC]] ki jagah seedha function par props.`,
    `Event ka **element type galat** ([[React.ChangeEvent<HTMLElement>]] — [[e.target.value]] nahi milta) ya props ko [[any]]. [[React.ChangeEvent<HTMLInputElement>]] jaisa sahi element likho; [[any]] se bacho.`],
  quiz:[
    {q:`[[children]] ka sahi type kya? [[ReactNode]], [[ReactElement]] aur [[JSX.Element]] me farak?`, a:`**[[React.ReactNode]]** — jo bhi render ho sake (JSX, string, number, [[null]], array): [[children]] ke liye. **[[ReactElement]]/[[JSX.Element]]** — sirf JSX element (string/[[null]] nahi). [[children]] = [[ReactNode]].`},
    {q:`Events ko type kaise dete? Inline aur alag function me kya farak?`, a:`[[React.XxxEvent<ElementKaType>]] ([[ChangeEvent<HTMLInputElement>]], [[MouseEvent<HTMLButtonElement>]], [[FormEvent<HTMLFormElement>]]). **Inline** handler me TS **khud** nikaalta; **alag function** me likhna padta (ya [[ChangeEventHandler<...>]]).`}],
  recap:`Props = type/interface, function par annotate ([[FC]] purana). [[children]] = [[ReactNode]]. [[ReactNode]] vs [[ReactElement]]. Events [[React.XxxEvent<Element>]]; inline me khud. Callback props ([[onSave: (x) => void]]). [[ComponentPropsWithoutRef<"button">]] se native props. Union variants, generic components. [[any]] se bacho.`,
  can:[`Component ke props, [[children]] ([[ReactNode]]) aur callbacks ko sahi type de sakte ho.`, `Form/input ke events ko sahi [[React.XxxEvent]] se type kar ke generic ya native-props wale component bana sakte ho.`]},
];
