// Stage 1.5 · Chapter c1-5-6 (TypeScript with React) · topics 12-14
module.exports = [
{ i:12, slug:'typescript-react-hooks', icon:'repeat', title:'TypeScript with hooks — useState<User|null>, useRef<HTMLInputElement>',
  hook:`Tumhare ghar me **almari** hai. Agar almari ke har khaane par **label** laga ho (\"kurte\", \"jeans\", \"dupatte\") to **andhere me bhi** sahi cheez milti hai, aur galat khaane me kuch **rakhna** mushkil. **Hooks ke generics wahi labels hain:** [[useState<User | null>(null)]] bolta hai \"ye khaana **User** ya **null** rakhta hai.\" Bina label ke TS **galat andaza** laga leta ([[useState(null)]] → sirf [[null]]) aur tum [[setUser(user)]] karte hi **error.** Aaj ek-ek hook ka **sahi type** dekhenge — yahi React + TS ka **sabse roz ka kaam** hai.`,
  points:[
    `**[[useState]] — type kab likhein:** [[useState(0)]] → [[number]] (khud), [[useState(\"\")]] → [[string]], [[useState(false)]] → [[boolean]]. **Likhna padta jab:** (1) **[[null]]/[[undefined]] se shuru:** [[useState<User | null>(null)]]. (2) **Khaali array/object:** [[useState<string[]>([])]]. (3) **Literal union:** [[useState<\"idle\" | \"loading\">(\"idle\")]] (warna [[string]] ban jaata). Ye **generic [[<T>]]** pichhle topic ka asli upyog hai.`,
    `**[[setState]] ka type:** [[Dispatch<SetStateAction<T>>]] — value **ya** function ([[prev => ...]]) dono le. **Props me setter bhejna:** [[onChange: (v: string) => void]] **simple callback** behtar; [[React.Dispatch<React.SetStateAction<string>>]] bhi chalta par bhaari. **Naam saaf rakho.**`,
    `**State me object/array:** [[useState<{ name: string; age: number }>(...)]] ya pehle [[type]] banao ([[type Form = {...}]]). **Update:** [[setForm((f) => ({ ...f, name: \"x\" }))]] — TS jaanchta ki sab fields maujood. Array: [[setItems((xs) => [...xs, newItem])]]. **Discriminated union state** ([[status]] tag) async ke liye — pichhle topic.`,
    `**[[useRef]] — do alag kaam, do alag type:** (1) **DOM element:** [[const inputRef = useRef<HTMLInputElement>(null)]]; [[inputRef.current?.focus()]] — [[.current]] **[[HTMLInputElement | null]]** (mount se pehle [[null]]), isliye [[?.]]. (2) **Badalne wali value (timer id, pichhla value):** [[const timer = useRef<number | null>(null)]] ya [[useRef<ReturnType<typeof setTimeout>>()]]; [[timer.current = ...]] (likh sakte). **Element type sahi chuno:** [[HTMLInputElement]], [[HTMLDivElement]], [[HTMLButtonElement]], [[HTMLFormElement]] — [[HTMLElement]] se kaam nahi chalta ([[.value]] nahi milta).`,
    `**[[useRef]] ki React 18 vs 19 baat:** pehle [[useRef<T>(null)]] ek **readonly [[RefObject]]** deta (DOM ke liye); [[useRef<T>()]] mutable. **React 19 types** me **initial value zaroori** ([[useRef<T>(null)]] / [[useRef<T>(undefined)]]) aur dono ek jaise — **apne [[@types/react]] version se milao** (verify).`,
    `**[[useReducer]] — action ke liye discriminated union:** [[type Action = { type: \"add\"; item: Item } | { type: \"remove\"; id: number } | { type: \"clear\" }]]; [[function reducer(state: State, action: Action): State { switch (action.type) { case \"add\": ... } }]] — har case me [[action.item]]/[[action.id]] **sahi mile**, naya action jodo to [[never]] check se error. [[useReducer(reducer, initialState)]] — types **khud** nikalte.`,
    `**[[useContext]] — null ka sawal:** [[createContext<ThemeCtx | null>(null)]] aur custom hook me jaanch: [[function useTheme() { const ctx = useContext(ThemeContext); if (!ctx) throw new Error(\"ThemeProvider ke andar use karo\"); return ctx }]] — **har jagah [[null]] check nahi**, aur provider bhoolne par **saaf error.** [[createContext({} as ThemeCtx)]] (jhoothi value) se **bacho.**`,
    `**[[useEffect]] / [[useMemo]] / [[useCallback]]:** [[useEffect]] ko type ki zaroorat nahi; **cleanup** function lautaao ya kuch nahi (**[[async]] callback nahi** — wo [[Promise]] lautata, galat). [[useMemo<number>(() => ..., deps)]] / [[useCallback((id: number) => ..., [])]] me **parameters ko type** do. Return type aksar khud.`,
    `**Custom hook ke types:** [[function useFetch<T>(url: string): { data: T | null; error: string | null; loading: boolean }]] — **generic**. Return ko object lautao (naam wale fields) ya **tuple** [[as const]] se ([[return [value, setValue] as const]] — warna [[(T | Fn)[]]] ban jaata). [[useToggle]]: [[: [boolean, () => void]]].`,
    `**[[forwardRef]] aur ref ko props me:** [[forwardRef<HTMLInputElement, Props>((props, ref) => <input ref={ref} {...props} />)]] — generic me **pehle element, phir props.** **React 19:** [[ref]] ab seedha **prop** ho sakta (forwardRef kam); [[ComponentProps<\"input\">]] me [[ref]] aata. Apne React version ka dastavez (verify).`,
    `**Server data aur TanStack Query:** [[useQuery<Product[]>({ queryKey: [\"products\"], queryFn: fetchProducts })]] — [[queryFn]] ke **return se type khud** nikalta (generic dene ki kam zaroorat). **Galti ka type:** [[Error]] default (v5). **Data par bharosa:** [[fetch]] ka [[res.json()]] [[any]] — **Zod [[parse]]** se asli type (pichhle topic).`,
    `**Common galtiyan:** (1) [[useState(null)]] ko bina generic chhodna ([[never]]/[[null]] type, [[setUser(u)]] error). (2) [[useRef(null)]] bina element type. (3) **Context ko [[{} as T]]** se bharna. (4) [[useEffect(async () => ...)]]. (5) **[[any]] state** (type kho jaata). (6) Custom hook ka return array me [[as const]] bhoolna. (7) [[e.target]] vs [[e.currentTarget]] ka type mix karna.`
  ],
  code:{demo:false, src:`import { createContext, useContext, useEffect, useReducer, useRef, useState } from "react";

type User = { id: number; name: string };

// ----- useState: null / khaali / literal par type likho -----
function Profile() {
  const [user, setUser] = useState<User | null>(null);      // null se shuru
  const [tags, setTags] = useState<string[]>([]);           // khaali array
  const [mode, setMode] = useState<"idle" | "loading">("idle");
  const [count, setCount] = useState(0);                    // khud number

  setUser({ id: 1, name: "R" });                            // theek
  // setUser("R");                                          // ERROR
  return <p>{user ? user.name : "Mehmaan"} ({tags.length}, {mode}, {count})</p>;
}

// ----- useRef: DOM element (null se shuru) -----
function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { inputRef.current?.focus(); }, []);      // .current null ho sakta
  return <input ref={inputRef} aria-label="Naam" />;
}

// ----- useRef: badalne wali value (timer) -----
function Timer() {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function start() { timer.current = setTimeout(() => console.log("ho gaya"), 1000); }
  function stop() { if (timer.current) clearTimeout(timer.current); }
  return <><button onClick={start}>Start</button><button onClick={stop}>Stop</button></>;
}

// ----- useReducer: action = discriminated union -----
type State = { items: string[] };
type Action =
  | { type: "add"; item: string }
  | { type: "remove"; index: number }
  | { type: "clear" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":    return { items: [...state.items, action.item] };     // action.item milta
    case "remove": return { items: state.items.filter((_, i) => i !== action.index) };
    case "clear":  return { items: [] };
    default: { const _x: never = action; return state; }               // naya action = ERROR
  }
}
function Cart() {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  return <button onClick={() => dispatch({ type: "add", item: "chai" })}>{state.items.length}</button>;
}

// ----- useContext: null jaanch custom hook me -----
type ThemeCtx = { theme: "light" | "dark"; toggle: () => void };
const ThemeContext = createContext<ThemeCtx | null>(null);
function useTheme(): ThemeCtx {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme ko ThemeProvider ke andar use karo");
  return ctx;                                                          // ab null nahi
}

// ----- custom hook: generic + return -----
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let ignore = false;
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json() as Promise<T>; })
      .then((d) => { if (!ignore) setData(d); })
      .catch((e: unknown) => { if (!ignore) setError(e instanceof Error ? e.message : "Galti"); });
    return () => { ignore = true; };
  }, [url]);
  return { data, error, loading: data === null && error === null };
}`, note:`[[null]]/khaali/literal se shuru hone par [[useState<T>]] likho; [[useRef]] me element type sahi do aur [[.current]] par [[?.]]. Context ko custom hook se null-jaanch ke saath do. [[r.json()]] ka [[as Promise<T>]] vaada hai, jaanch nahi — bahar ke data par Zod.`},
  mistakes:[
    `[[useState(null)]] **bina generic** (TS [[null]] samajhta, [[setUser(user)]] error) aur [[useRef(null)]] bina element type. [[useState<User | null>(null)]] aur [[useRef<HTMLInputElement>(null)]] likho.`,
    `Context ko [[createContext({} as ThemeCtx)]] se **jhoothi value** se bharna (provider bhoolne par chupke bug), aur [[useEffect(async () => ...)]] likhna. [[createContext<T | null>(null)]] + custom hook me [[throw]]; async function effect ke **andar** banao.`],
  quiz:[
    {q:`[[useState]] aur [[useRef]] me generic type kab likhna padta?`, a:`[[useState]]: **[[null]]/[[undefined]] se shuru, khaali array/object, literal union** ([[useState<User | null>(null)]]). [[useRef]]: **DOM element** ([[useRef<HTMLInputElement>(null)]], [[.current]] [[null]] ho sakta); badalne wali value ([[useRef<number | null>(null)]]).`},
    {q:`[[useReducer]] ke action ko type kaise dein aur context me [[null]] ka kya karein?`, a:`Action = **discriminated union** ([[type]] tag) — har case me sahi payload, [[never]] se exhaustive. Context [[createContext<T | null>(null)]] + **custom hook jo [[null]] par [[throw]]** kare, taaki har jagah check na ho.`}],
  recap:`[[useState<T>]] ([[null]]/khaali/literal par); [[useRef<HTMLInputElement>(null)]] ([[.current?]]) vs badalne wali value; [[useReducer]] + discriminated union action; [[createContext<T | null>(null)]] + custom hook me [[throw]]; [[useEffect]] [[async]] nahi; custom hook generic + return [[as const]]. React 19 ref/types verify. [[any]] state se bacho.`,
  can:[`[[useState]], [[useRef]], [[useReducer]] aur [[useContext]] ko sahi generics ke saath type kar sakte ho.`, `Generic custom hook ([[useFetch<T>]]) aur null-surakshit context hook likh sakte ho.`]},

{ i:13, slug:'ts-declaration-files', icon:'package', title:'Declaration files — .d.ts, @types packages, ambient declarations',
  hook:`Tumne **import** kiya ek **purani JavaScript library** — wo type ke bina likhi gayi. TS poochta hai: \"Is library ke functions kya lete aur kya dete?\" Library chup. Tab chahiye **ek parichay-patra (spec sheet)** jo bina kaam kiye **sirf batati** hai: \"Is function ko **string** do, **number** milega.\" **Wahi declaration file ([[.d.ts]]) hai** — sirf **types ki file**, koi asli code nahi. Aur [[@types/react]] jaise packages **unhi parichay-patron ka ek bhandaar** hain (**DefinitelyTyped**).`,
  points:[
    `**[[.d.ts]] kya hai:** ek file jisme **sirf type declarations** hote hain, **koi implementation nahi.** TS ko batati ki kisi (JS) code ke **types kaise hain.** Compile ke baad ye **koi JS nahi banati.** Naam [[xyz.d.ts]]. [[declare function greet(name: string): string]] — \"aisa function **maujood hai** (kahin aur likha), uska type ye.\"`,
    `**Types ki 3 jagah:** (1) **Library khud types ke saath aati hai** (aaj zyadatar — [[axios]], [[zod]], [[next]], [[vite]]). [[package.json]] me [[\"types\"]]/[[\"exports\"]] se pata. (2) **Alag [[@types/xyz]] package** ([[npm i -D @types/react @types/node]]) — purani JS library ke liye samuday ke likhe (**DefinitelyTyped**). (3) **Khud likho** ([[.d.ts]]) jab dono nahi.`,
    `**[[@types/*]] kaise kaam karta:** install karte hi TS **apne aap** [[node_modules/@types]] me dhundhta aur [[import React from \"react\"]] ko types mil jaate. [[@types/react]], [[@types/react-dom]], [[@types/node]] (Node ke [[process]], [[fs]]), [[@types/jest]]. **Dev dependency** ([[-D]]) — sirf compile ke liye. **Version library se mila ke** (jaise [[@types/react]] 19 React 19 ke saath).`,
    `**\"Could not find a declaration file for module 'xyz'\":** library ke types nahi. Hal (is kram me): (1) [[npm i -D @types/xyz]] try karo. (2) Library ka naya version dekho (types ke saath aaya?). (3) **Chhota [[.d.ts]]** likho: [[declare module \"xyz\";]] (sab [[any]] — **asthayi**) ya zaroori kuch types likh do. (4) [[// @ts-expect-error]] (kam).`,
    `**Ambient declaration ([[declare]]):** jo cheez **kahin aur se aati hai** (global variable, script tag, build-time) uska type batao: [[declare const APP_VERSION: string]]; [[declare global { interface Window { dataLayer: unknown[] } }]]. TS ko **bharosa dilata** ki ye maujood hai — **sach me hai ya nahi ye tumhari zimmedari.**`,
    `**Global/library types badhana (module augmentation):** [[declare module \"next-auth\" { interface Session { user: { id: string } & DefaultSession[\"user\"] } }]] — Auth.js ke **Session** me [[id]] jodo. [[declare module \"express\"]] me [[Request.user]]. Ye **declaration merging** (interface topic) ka asli upyog. File [[types/next-auth.d.ts]] me, aur [[tsconfig]] [[include]] me ho. Is file me kam se kam ek [[import]]/[[export]] ho (warna global script maani jaati).`,
    `**Asset imports ke types:** [[import logo from \"./logo.png\"]] — TS ko nahi pata png kya. **Vite:** [[vite-env.d.ts]] me [[/// <reference types=\"vite/client\" />]] (images, [[import.meta.env]] ke types). **Next.js:** [[next-env.d.ts]] (khud banta; **commit/edit nahi**). [[declare module \"*.svg\" { const src: string; export default src }]] jaisa bhi.`,
    `**[[import.meta.env]] / [[process.env]] typed:** [[interface ImportMetaEnv { readonly VITE_API_URL: string }]] ([[vite-env.d.ts]] me) — env variables ka **autocomplete + galti**. [[process.env]] ke liye [[declare namespace NodeJS { interface ProcessEnv { DATABASE_URL: string } }]] ya **Zod se jaancho** (behtar, run-time bhi).`,
    `**Triple-slash directive:** [[/// <reference types=\"vite/client\" />]] — \"ye types shaamil karo.\" Aaj **kam** ([[tsconfig]] [[types]] se bhi). **[[types]] option:** [[\"types\": [\"vite/client\", \"node\"]]] — **sirf ye** [[@types]] load karo (galti se globals na phailen).`,
    `**Apni library ke types banana:** TS me likhi library ho to [[\"declaration\": true]] se **[[.d.ts]] khud banti** ([[tsc]]). [[package.json]] me [[\"types\": \"dist/index.d.ts\"]]. **JS library** ho to haath se [[.d.ts]] ya JSDoc ([[// @ts-check]] + [[/** @param {string} name */]]) — chhote JS code ko bina TS ke type-check.`,
    `**Aur bhi:** [[skipLibCheck: true]] (library ke [[.d.ts]] ki jaanch chhodo — tez, zyadatar chalta). [[typeRoots]] (kahan [[@types]] dhundhna). **Common galtiyan:** (1) [[@types]] ko **dependency** me daalna (dev me). (2) [[declare module \"x\";]] se **sab [[any]]** chhod dena. (3) augmentation file ko [[tsconfig include]] se bahar rakhna. (4) [[next-env.d.ts]] edit karna.`
  ],
  code:{demo:false, src:`// ----- 1) @types install: React/Node ke types -----
//   npm i -D @types/react @types/react-dom @types/node

// ----- 2) purani JS library ke liye chhota declaration (types/legacy-lib.d.ts) -----
declare module "legacy-lib" {
  export function formatRupees(amount: number): string;
  export const VERSION: string;
}
// ab: import { formatRupees } from "legacy-lib";   // type-safe

// Jaldi me (asthayi, sab any):
// declare module "legacy-lib";

// ----- 3) ambient: global jo kahin aur se aata (types/globals.d.ts) -----
declare const APP_VERSION: string;           // build tool daalta hai
declare global {
  interface Window { dataLayer: unknown[] }  // analytics script ka
}
export {};                                   // ise "module" banata (global augment ke liye)

// ----- 4) library ka type badhana: Auth.js Session me id (types/next-auth.d.ts) -----
import type { DefaultSession } from "next-auth";
declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}

// ----- 5) Vite: env aur assets (src/vite-env.d.ts) -----
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
// import.meta.env.VITE_API_URL   -> string (autocomplete + galti pakda)

// ----- 6) tsconfig me: sirf ye @types load karo -----
// "types": ["vite/client", "node"]`, note:`[[.d.ts]] me sirf types hote hain, koi code nahi. Library ke types alag [[@types/*]] me ya khud library ke saath; na ho to chhota [[declare module]]. Module augmentation se [[Session]] jaise library types me field jodte hain — ye declaration merging ka asli upyog hai.`},
  mistakes:[
    `[[declare module \"x\";]] likh kar **sab [[any]] chhod dena** (types ka fayda gaya) ya [[@types/*]] ko dependencies me daalna. Zaroori hisse ke types likho (ya [[@types]]); [[@types]] [[-D]] me.`,
    `**Augmentation file** ko [[tsconfig]] [[include]] se bahar rakhna (type nahi dikhta), us file me [[import]]/[[export]] na hona (global script ban jaati), aur [[next-env.d.ts]] ko edit karna. [[include]] me rakho, ek [[export {}]]/[[import]] do, auto-generated file chhedo mat.`],
  quiz:[
    {q:`[[.d.ts]] file kya hai aur [[@types/react]] kaise kaam karta?`, a:`**Sirf type declarations** (koi code nahi) jo JS code ke types batati. [[@types/*]] = purani JS libraries ke liye samuday ke likhe types (DefinitelyTyped); install karte hi TS [[node_modules/@types]] me dhundh leta. Dev dependency.`},
    {q:`\"Could not find a declaration file for module\" ho to kya karein? Module augmentation kab?`, a:`Kram: [[@types/xyz]] install → library ka naya version → chhota [[declare module \"xyz\" {...}]] (sirf [[declare module \"xyz\";]] asthayi). **Augmentation** jab **library ka type badhana ho** (Auth.js [[Session]] me [[id]], Express [[Request.user]], [[Window]]).`}],
  recap:`[[.d.ts]] = sirf types. Types: library ke saath, [[@types/*]] (DefinitelyTyped, [[-D]]), ya khud likho. \"No declaration file\": [[@types]] → naya version → [[declare module]]. [[declare]] ambient (global), module augmentation (Session/Window), [[vite/client]], [[next-env.d.ts]], [[ImportMetaEnv]], [[types]]/[[skipLibCheck]]. Apni library: [[declaration: true]].`,
  can:[`Library ke types dhundh/install kar sakte ho aur na ho to chhota [[declare module]] likh sakte ho.`, `Module augmentation se Auth.js [[Session]] ya [[Window]] ko type-safe badha sakte ho aur Vite env ko type kar sakte ho.`]},

{ i:14, slug:'interview-unknown-vs-any-generics', icon:'help', title:'Interview: Difference between unknown and any? When to use generics?',
  hook:`Interview me **do sawal** TypeScript ke bahut aate hain: **\"[[unknown]] aur [[any]] me kya farak?\"** aur **\"generics kab use karte ho?\"** Ye **chhote lagte** hain par interviewer inse dekhta hai ki tumne TS sirf **likha** hai ya **samjha** bhi hai. Jaise **safe aur khuli tijori**: [[any]] = **khuli tijori** (koi bhi kuch bhi nikaal sakta), [[unknown]] = **band tijori** (pehle **chaabi lagao (jaanch)**, tab kholo). Aur generics = **ek hi dabba jo har cheez ke liye surakshit** chalta. Is topic me **jawab ka dhaancha, udaharan aur follow-up** taiyar karenge.`,
  points:[
    `**Interviewer kya dekhta hai:** (1) [[any]] ka **khatra** samjhe ya nahi. (2) [[unknown]] **kab aur kyun**. (3) **Narrowing** aati hai ya nahi. (4) Generics ka **asli upyog** (sirf syntax nahi). **Seedha definition rat kar bolna kaafi nahi** — udaharan aur \"kab\" batao.`,
    `**Jawab 1 — [[unknown]] vs [[any]] (30-60 second):** (1) **Dono me kuch bhi assign** ho sakta. (2) **[[any]]** — **jaanch band**: us par kuch bhi karo (call, property, arithmetic) TS **chup**; galti **run-time** par; aur **[[any]] doosre variables me phailta** (infection). (3) **[[unknown]]** — **surakshit [[any]]**: us par **kuch bhi nahi** kar sakte jab tak **narrow** na karo ([[typeof]], [[instanceof]], guard, Zod). (4) **Kab:** bahar ka data ([[JSON.parse]], [[catch (e)]], user input) → **[[unknown]]**. **[[any]]** lagbhag kabhi nahi (purana JS migrate karte waqt asthayi).`,
    `**Udaharan jo dikhaana hai:** [[let a: any = \"x\"; a.foo()]] — TS chup, **run-time par crash.** [[let u: unknown = \"x\"; u.foo()]] — **compile error**; [[if (typeof u === \"string\") u.toUpperCase()]] — theek. **Ek hi chhoti misaal se farak saaf** ho jaata.`,
    `**Related: [[never]]:** [[any]] = sab values, [[unknown]] = sab values (par jaanch ke saath), [[never]] = **koi value nahi.** Type hierarchy: [[unknown]] **sabse upar** (sab types iske **subtype**); [[never]] **sabse neeche** (sab types ka subtype); [[any]] **dono jagah chalta** (isliye type-system todta).`,
    `**[[any]] ke jaayaz upyog (jab puchhe):** (1) **Purane JS ko TS banate waqt asthayi.** (2) **Bahut hi anokhi library** jiske types nahi (chhota [[any]] ek jagah). (3) Test me **mock** (kam). **Phir bhi** [[unknown]] + assertion ya [[@ts-expect-error]] (comment ke saath) behtar. **Lint:** [[@typescript-eslint/no-explicit-any]].`,
    `**Jawab 2 — Generics kab (30-60 second):** **jab input aur output ke types ka rishta ho aur tum ek hi code kai types ke liye surakshit chalaana chaaho.** (1) **Problem:** [[any]] se type kho jaata; har type ke liye alag function = dohrav. (2) **Generic:** [[function first<T>(a: T[]): T | undefined]] — jo aaya wahi lautaata. (3) **Kahan:** [[useState<T>]], [[Promise<T>]], [[ApiResponse<T>]], [[Array<T>]], generic component/hook ([[useFetch<T>]]). (4) **Constraints:** [[T extends {...}]], [[K extends keyof T]]. **Kab nahi:** [[T]] sirf ek jagah aaye to zaroorat nahi.`,
    `**Generics ka udaharan jo dikhaana:** [[function first<T>(arr: T[]): T | undefined { return arr[0] }]]; [[first([1,2])]] → [[number | undefined]]; [[first([\"a\"])]] → [[string | undefined]]. **Vs** [[any]] version jo [[any]] deta. Aur [[ApiResponse<T>]] ya [[useFetch<T>]] ka **asli udaharan** dena **bahut impression** banata.`,
    `**Follow-up sawal (taiyar raho):** \"**[[unknown]] se value kaise use karoge?**\" — narrowing ([[typeof]], [[instanceof]], type guard, ya Zod [[parse]]). \"**[[as]] aur type guard me farak?**\" — [[as]] **jaanch nahi karta** (vaada), guard **run-time jaanch** karta. \"**Generic constraint kya?**\" — [[T extends X]]. \"**[[interface]] vs [[type]]?**\" (merging, union). \"**[[catch (e)]] me [[e]] ka type?**\" — [[unknown]] (strict me).`,
    `**Aam galtiyan jawab me:** (1) \"[[unknown]] aur [[any]] same hain\" bol dena. (2) \"[[unknown]] par kuch nahi kar sakte\" par **narrowing batana bhool** jaana. (3) Generics ko \"[[any]] jaisa\" bolna (**type nahi khoti** — yahi fark). (4) Sirf **definition**, **udaharan nahi.** (5) \"Generic har jagah laga do\" — **galat** (zaroorat par).`,
    `**Zubani jawab 1 ([[unknown]] vs [[any]]):** \"Dono me kuch bhi assign ho sakta hai, par [[any]] type-checking band kar deta hai — us par kuch bhi karo TS chup rehta aur galti run-time par aati, aur wo phailta bhi hai. [[unknown]] surakshit hai: use karne se pehle narrow karna padta hai ([[typeof]], [[instanceof]], guard ya Zod). Isliye bahar ke data aur [[catch]] me main [[unknown]] lunga, [[any]] lagbhag kabhi nahi.\"`,
    `**Zubani jawab 2 (generics):** \"Generics type ki ek khaali jagah hain, jab input aur output ke types ka rishta ho — jaise [[first<T>(arr: T[])]] jo jo type aaya wahi lautaata. [[any]] se type kho jaata hai, generics me bani rehti hai. [[useState<User | null>]], [[Promise<T>]], [[ApiResponse<T>]] aur [[useFetch<T>]] iske asli udaharan hain; zaroorat par [[extends]] se seema lagate hain, aur jahan [[T]] sirf ek jagah aaye wahan generic ki zaroorat nahi.\"`,
    `**Taiyari ka tareeka:** (1) Dono udaharan **haath se type karke** chalao (TS Playground). (2) **Zubani jawab** ko apne shabdon me do baar bolo. (3) Ek **asli project ka** generic (apna [[useFetch<T>]] ya [[ApiResponse<T>]]) tayyar rakho. (4) **Follow-up** — narrowing aur Zod.`
  ],
  code:{demo:false, src:`// ===== unknown vs any: ek misaal se farak =====

// ----- any: jaanch band, run-time par crash -----
let a: any = "chai";
a.foo();                    // TS chup! run-time: TypeError
const n: number = a;        // TS chup — string number me chala gaya (infection)

// ----- unknown: pehle narrow karo -----
let u: unknown = "chai";
// u.foo();                 // ERROR: 'u' is of type 'unknown'
// const m: number = u;     // ERROR
if (typeof u === "string") {
  console.log(u.toUpperCase());   // yahan string pakka — theek
}

// bahar ke data / catch me unknown:
function parse(json: string): unknown { return JSON.parse(json); }
try {
  const data = parse('{"id": 1}');
  if (typeof data === "object" && data !== null && "id" in data) {
    console.log((data as { id: number }).id);
  }
} catch (e: unknown) {
  console.log(e instanceof Error ? e.message : "anjaan galti");
}

// ===== generics: type bachi rehti =====
function firstAny(arr: any[]): any { return arr[0]; }   // type kho gaya
function first<T>(arr: T[]): T | undefined { return arr[0]; }

const x = firstAny([1, 2]);   // any
const y = first([1, 2]);      // number | undefined
const z = first(["a", "b"]);  // string | undefined

// asli upyog: API wrapper aur custom hook
interface ApiResponse<T> { data: T; error: string | null }
// function useFetch<T>(url: string): { data: T | null; error: string | null }

// constraint: sirf wahi jisme length ho
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// hierarchy:   never  <  (sab types)  <  unknown        any = dono jagah chalta (isliye khatarnak)`, note:`Ek chhoti misaal me [[any]] (TS chup, run-time par crash) aur [[unknown]] (compile error, narrow ke baad theek) ka farak dikh jaata hai. Generics me [[first<T>]] type bachaata hai, [[any]] version nahi.`},
  mistakes:[
    `**\"[[unknown]] aur [[any]] same hain\"** bolna ya [[unknown]] ke saath **narrowing** batana bhool jaana. Dono ka farak (jaanch band vs jaanch ke baad) aur [[typeof]]/[[instanceof]]/guard/Zod se use karna zaroor batao.`,
    `Generics ko **definition** me hi rok dena (udaharan nahi) ya \"generic = [[any]] jaisa\" bolna. [[first<T>]] vs [[any]] version ka farak (type bachti) dikhao aur [[useFetch<T>]]/[[ApiResponse<T>]] jaisa asli upyog do; \"kab nahi\" bhi batao.`],
  quiz:[
    {q:`Interview: [[unknown]] aur [[any]] me kya farak hai? Kab kaun sa?`, a:`Dono me kuch bhi assign. **[[any]]** type-check band — kuch bhi karo, galti run-time par, aur phailta. **[[unknown]]** — use se pehle **narrow** karna padta ([[typeof]]/[[instanceof]]/guard/Zod). **Bahar ka data aur [[catch (e)]] → [[unknown]]**; [[any]] lagbhag kabhi nahi.`},
    {q:`Interview: Generics kab use karte? [[any]] se kaise behtar?`, a:`Jab **input aur output ke types ka rishta** ho aur ek code kai types ke liye surakshit chale ([[first<T>]], [[useState<T>]], [[ApiResponse<T>]], [[useFetch<T>]]). [[any]] type kho deta; generic type bacha leta. [[T]] sirf ek jagah aaye to zaroorat nahi.`}],
  recap:`[[any]] = jaanch band (phailta, run-time crash); [[unknown]] = pehle narrow (typeof/instanceof/guard/Zod); bahar ka data/[[catch]] me [[unknown]]. [[never]] = koi value nahi; hierarchy [[never]] < sab < [[unknown]]. Generics = input-output type ka rishta ([[first<T>]], [[ApiResponse<T>]], [[useFetch<T>]]); [[extends]]/[[keyof]] constraints; zaroorat par. Udaharan + zubani jawab taiyar.`,
  can:[`[[unknown]] vs [[any]] ka farak udaharan ke saath 1 minute me bata sakte ho (narrowing ke saath).`, `Generics kab chahiye aur kab nahi, [[first<T>]] aur [[useFetch<T>]] jaise udaharan se samjha sakte ho.`]},
];
