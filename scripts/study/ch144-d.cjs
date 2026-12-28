// Stage 1.7 · Chapter c1-7-4 (Real Projects me TypeScript) · topics 0-8
module.exports = [
{ i:0, slug:'typescript-tsconfig-depth', icon:'sliders', title:'tsconfig gehraai me — strict, module, target, aur TS 6/7 ke badlav',
  hook:`Ghar ka **main switchboard**: ek jagah se tay hota hai kitni sakhti, kya output, kaunsi files. Wahi [[tsconfig.json]] hai.`,
  points:[
    `**[[strict]]:** TypeScript 6 se default [[true]]. Band mat karo.`,
    `**[[target]]** = kaunsa JavaScript; **[[module]]** = import/export ka roop; **[[lib]]** = kaunse built-in types.`,
    `**Node app:** [["module": "nodenext"]]. **Bundler (Vite):** [["module": "preserve"]] ya [["moduleResolution": "bundler"]].`,
    `**[[types]]** ab default **khaali**: [[["node"]]] jaise naam khud do.`,
    `**[[baseUrl]] hata diya gaya;** [[paths]] relative raaste ke saath likho.`,
    `**Extra sakhti:** [[noUncheckedIndexedAccess]], [[exactOptionalPropertyTypes]].`,
    `**[[noEmit]]** jab bundler build karta ho.`,
    `**[[include]] / [[exclude]] / [[extends]]:** kaunsi files, aur shared base config.`],
  code:{demo:false, src:`// Node project ka tsconfig.json
{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "types": ["node"],
    "rootDir": "src",
    "outDir": "dist",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
// Jaanch:  npx tsc --noEmit
// Asli config dekho:  npx tsc --showConfig`, note:`[[paths]] sirf type check ko batata hai; runtime/bundler me bhi alias set karna padta hai.`},
  mistakes:[
    `Purane tutorial se [[baseUrl]] ya [[target: "es5"]] copy karna: TypeScript 7 me error.`,
    `Error aate hi [[strict: false]] kar dena.`],
  quiz:[
    {q:`[[target]] aur [[module]] me fark?`, a:`[[target]] bhasha ka **version**; [[module]] **import/export** ka system.`},
    {q:`[[process]] ka type nahi mil raha, kya karein?`, a:`[[@types/node]] install karo aur [[types]] me [["node"]] do.`}],
  recap:`Strict on, sahi [[module]], [[types]] khud batao, [[baseUrl]] nahi.`,
  can:[`Naye project ki config samajh kar likh sakte ho.`, `Upgrade ke aam errors theek kar sakte ho.`]},

{ i:1, slug:'typescript-modules-import-type', icon:'package', title:'Modules — export, import type, ESM vs CommonJS',
  hook:`Dabbewala sirf wahi dabba le jaata hai jo **asli khana** hai; naam ki parchi nahi. [[import type]] batata hai "ye sirf parchi hai".`,
  points:[
    `**[[export]] / [[import]]** JavaScript jaise; types bhi export hote hain.`,
    `**[[import type { User }]]:** sirf type, output se poori line hat jaati hai.`,
    `**[[verbatimModuleSyntax]]:** jo type hai use [[type]] likhna zaroori.`,
    `**Named export** refactor me default se aasaan.`,
    `**ESM vs CommonJS:** [[package.json]] me [["type": "module"]].`,
    `**Node ESM me extension zaroori:** [[./user.ts]] (type stripping) ya [[./user.js]] (compile karke).`,
    `**Barrel [[index.ts]]** sambhal kar; bada barrel build aur cycle ki dikkat.`,
    `**Side-effect import** ([[import "./setup"]]) ka file maujood honi chahiye.`],
  code:{demo:false, src:`// user.ts
export type User = { name: string };
export function greet(u: User): string {
  return "Namaste " + u.name;
}

// main.ts
import { greet } from "./user.ts";
import type { User } from "./user.ts";

const u: User = { name: "Asha" };
console.log(greet(u));

// package.json:  { "type": "module" }
// tsconfig:  "allowImportingTsExtensions": true, "noEmit": true
// Chalao:  node main.ts`, note:`[[type User]] ko bina [[import type]] ke [[node]] se chalao: Node use asli value samajh kar fail hota hai.`},
  mistakes:[
    `Type ko saade [[import]] se lana jab code type stripping se chalta ho.`,
    `Extension chhod dena aur "Cannot find module" par atakna.`],
  quiz:[
    {q:`[[import type]] output me?`, a:`**Kuch nahi** bachta.`},
    {q:`ESM project kaise batate hain?`, a:`[[package.json]] me [["type": "module"]].`}],
  recap:`Types ke liye [[import type]]; module system aur extension ka dhyan.`,
  can:[`Multi-file TypeScript project chala sakte ho.`, `ESM/CJS errors pehchaan sakte ho.`]},

{ i:2, slug:'typescript-declaration-augmentation', icon:'braces', title:'.d.ts, @types aur module augmentation',
  hook:`Videshi machine ke saath **Hindi manual** aata hai: machine wahi, bas samajhne ka kaagaz. [[.d.ts]] JavaScript ka manual hai.`,
  points:[
    `**[[.d.ts]]:** sirf types, koi code nahi.`,
    `**Kai libraries** types saath laati hain; baaki ke liye [[npm i -D @types/naam]].`,
    `**Types na milein:** [[declare module "naam"]] me jitna use karte ho utna likho.`,
    `**Module augmentation:** kisi library ke interface me field jodna.`,
    `**Global jodna:** [[declare global]].`,
    `**Augmentation file module** honi chahiye ([[export {}]]).`,
    `**Apni library:** [["declaration": true]] se [[.d.ts]] banti hai.`,
    `**Jhootha declaration** sabse khatarnak: compiler maan leta hai.`],
  code:{demo:false, src:`// types/globals.d.ts
export {};                      // isse ye module banta hai

declare global {
  interface Window {
    appVersion?: string;
  }
}

// types/legacy-sms.d.ts  (alag file, bina import/export)
declare module "legacy-sms" {
  export function send(to: string, text: string): boolean;
}

// app.ts
import { send } from "legacy-sms";

window.appVersion = "1.0";
send("9999999999", "OTP bheja");`, note:`Ye teen files hain. [[declare]] sirf batata hai; asli [[legacy-sms]] package install hona chahiye.`},
  mistakes:[
    `Poore module ko [[declare module "x";]] likhkar sab [[any]] kar dena aur bhool jaana.`,
    `[[export {}]] bhoolna aur [[declare global]] par error.`],
  quiz:[
    {q:`[[.d.ts]] se JavaScript banta hai?`, a:`Nahi.`},
    {q:`[[@types/react]] kya hai?`, a:`React ke liye **community types** package.`}],
  recap:`[[.d.ts]] = type manual; augmentation se jodo; jhooth mat likho.`,
  can:[`Untyped package ko type de sakte ho.`, `Global/library type badha sakte ho.`]},

{ i:3, slug:'typescript-runtime-validation-zod', icon:'shield', title:'Runtime validation — Zod aur bahar ka data',
  hook:`Airport par ticket par naam likha hai, phir bhi **ID check** hota hai. Type ticket hai; validation ID check.`,
  points:[
    `**Types runtime par nahi hote:** API, form, env, file sab bharosemand nahi.`,
    `**Zod schema** jaanch bhi aur type bhi deta hai.`,
    `**[[z.infer<typeof Schema>]]:** type alag se mat likho.`,
    `**[[safeParse]]** error value deta hai; [[parse]] throw karta hai.`,
    `**Seema par validate karo,** andar bharosa karo.`,
    `**[[z.coerce.number()]]** form/query string ke liye, soch kar.`,
    `**Env variables** shuru me hi jaancho.`,
    `**Galti user ko saaf batao,** andar ki detail nahi.`],
  code:{demo:false, src:`// npm i zod
import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(1),
  age: z.coerce.number().int().positive(),
});

type User = z.infer<typeof UserSchema>;

function readUser(input: unknown): User | null {
  const result = UserSchema.safeParse(input);
  if (!result.success) {
    console.log(result.error.issues.map((i) => i.path.join(".")));
    return null;
  }
  return result.data;
}

console.log(readUser({ name: "Asha", age: "21" }));
console.log(readUser({ name: "", age: -1 }));`, note:`Doosra call [[name]] aur [[age]] dono ko galat batata hai.`},
  mistakes:[
    `[[(await res.json()) as User]] par bharosa.`,
    `Schema aur type alag-alag haath se likhna, dono bhatak jaate hain.`],
  quiz:[
    {q:`[[safeParse]] kya lautata hai?`, a:`[[success]] ke saath [[data]] ya [[error]].`},
    {q:`Validation kahan?`, a:`**Bahar se data aane ki jagah** par.`}],
  recap:`Seema par Zod, type [[z.infer]] se.`,
  can:[`API data surakshit padh sakte ho.`, `Schema se type nikaal sakte ho.`]},

{ i:4, slug:'typescript-async-errors', icon:'clock', title:'Async code aur errors — Promise<T>, Awaited, Result type',
  hook:`Online order: **abhi parchi** (Promise), **baad me saaman** ya "stock khatam". Dono ke liye tayyar raho.`,
  points:[
    `**[[async]] function** hamesha [[Promise<T>]] lautata hai.`,
    `**[[Promise.all]]** tuple type deta hai, har jagah ka apna.`,
    `**[[Promise.allSettled]]:** [[status]] se discriminated union.`,
    `**[[catch]] me [[unknown]]**; [[instanceof Error]].`,
    `**Custom error class** ya [[Result]] union, ek tareeka chuno.`,
    `**Throw ka type** signature me nahi dikhta; Result me dikhta hai.`,
    `**Bhoola hua [[await]]** lint rule se pakdo.`,
    `**[[fetch]]** HTTP error par throw nahi karta; [[res.ok]] jaancho.`],
  code:{demo:false, src:`type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function safe<T>(job: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await job() };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

const getPrice = async () => 250;
const getName = async () => "Atta";

async function main() {
  const [price, name] = await Promise.all([getPrice(), getName()]);  // [number, string]
  const r = await safe(async () => {
    throw new Error("server band");
  });
  console.log(name, price, r.ok ? r.data : r.error);
}
main();`, note:`[[safe]] ek baar likho, har risky kaam me lagao.`},
  mistakes:[
    `[[catch (e: any)]] likhkar [[e.message]] maan lena.`,
    `[[await]] bhool kar Promise ko hi value samajhna.`],
  quiz:[
    {q:`[[async]] function ka return type?`, a:`[[Promise<T>]].`},
    {q:`[[allSettled]] result kaise narrow?`, a:`[[status === "fulfilled"]] se.`}],
  recap:`Promise ka andar wala type socho; galti ko [[unknown]] ya Result se sambhalo.`,
  can:[`Typed async helpers likh sakte ho.`, `Error ko surakshit handle kar sakte ho.`]},

{ i:5, slug:'typescript-node-runtime', icon:'monitor', title:'Node.js me TypeScript — type stripping, tsx aur build',
  hook:`Mooli **chheel kar** seedha kha sakte ho (type stripping), ya **paka kar** pack karo (build). Dono ke apne mauke.`,
  points:[
    `**Built-in:** naye Node (22.18+, 24) [[node app.ts]] chalate hain.`,
    `**Sirf hatne wali syntax:** [[enum]], parameter properties, runtime [[namespace]] nahi.`,
    `**[[tsconfig]] Node nahi padhta;** [[paths]] alias runtime par nahi chalte.`,
    `**[[erasableSyntaxOnly]]** editor me hi rok deta hai.`,
    `**[[tsx]]** ([[npx tsx app.ts]]) zyada features aur watch.`,
    `**Production:** [[tsc]] se [[dist]] banao ya seedha stripping; CI me type check zaroor.`,
    `**[[--watch]]:** [[node --watch app.ts]].`,
    `**[[node_modules]] ke [[.ts]]** Node nahi chalata; library JavaScript publish kare.`],
  code:{demo:false, src:`// server.ts
import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";

function handler(req: IncomingMessage, res: ServerResponse): void {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("Namaste " + (req.url ?? "/"));
}

const server = createServer(handler);
server.listen(0, () => {
  console.log("chalu");
  server.close();
});

// npm i -D typescript @types/node
// node server.ts              (chalao)
// npx tsc --noEmit            (jaancho)`, note:`[[server.listen(0)]] koi bhi khaali port leta hai; yahan demo turant band ho jaata hai.`},
  mistakes:[
    `Stripping par chalna aur type check **kabhi na** chalana.`,
    `[[enum]] wala code [[node]] se chalane ki koshish.`],
  quiz:[
    {q:`Node types ko check karta hai?`, a:`**Nahi**, sirf hataata hai.`},
    {q:`Alias [[@/]] Node me kyun fail?`, a:`Node [[tsconfig]] nahi padhta.`}],
  recap:`Run alag, check alag; erasable syntax likho.`,
  can:[`Node me TS file chala aur jaanch sakte ho.`, `[[tsx]] aur build me chunav kar sakte ho.`]},

{ i:6, slug:'typescript-migrate-javascript', icon:'history', title:'JavaScript project ko TypeScript me badalna',
  hook:`Purane ghar ki wiring **ek kamra ek baar** badlo, poora ghar andhere me mat karo.`,
  points:[
    `**Ek saath nahi:** [[allowJs]] se [[.js]] aur [[.ts]] saath chalte hain.`,
    `**[[// @ts-check]]** aur JSDoc se bina rename shuruaat.`,
    `**Kram:** utilities aur types pehle, phir API layer, phir UI.`,
    `**Sakhti dheere:** shuru me flags dheele, har hafte kaso.`,
    `**[[any]] ka hisaab** rakho; [[// TODO]] ke saath.`,
    `**[[@ts-expect-error]]** behtar hai [[@ts-ignore]] se: error theek hote hi batata hai.`,
    `**CI me type check** pehle din se, naye errors na badhein.`,
    `**Behaviour mat badlo** migration ke saath; tests chalate raho.`],
  code:{demo:false, src:`// bill.js  -> rename se pehle hi jaanch
// @ts-check

/** @typedef {{ name: string, price: number }} Item */

/** @param {Item[]} items */
export function total(items) {
  return items.reduce((sum, i) => sum + i.price, 0);
}

// tsconfig.json (migration ke dauran)
// { "compilerOptions": { "allowJs": true, "checkJs": false, "noEmit": true,
//     "strict": false }, "include": ["src"] }`, note:`[[total([{ name: "x", price: "10" }])]] likho: [[.js]] file me bhi error dikhega.`},
  mistakes:[
    `Poora project ek hi PR me rename karna.`,
    `Har error par [[any]] aur phir use kabhi na hatana.`],
  quiz:[
    {q:`[[allowJs]] kyun?`, a:`JS aur TS **saath** rakhne ke liye.`},
    {q:`[[@ts-expect-error]] ka fayda?`, a:`Error na rahe to **khud error** deta hai.`}],
  recap:`Dheere, chhote PR, tests aur CI ke saath.`,
  can:[`Migration plan bana sakte ho.`, `JSDoc se JS me jaanch laga sakte ho.`]},

{ i:7, slug:'typescript-tooling-performance', icon:'trend', title:'Tooling — typescript-eslint, type tests aur tez type check',
  hook:`Gaadi chalti hai, phir bhi **servicing** chahiye: lint, tests, aur engine ki speed.`,
  points:[
    `**typescript-eslint** types wali galtiyan pakadta hai, jaise bhoola [[await]].`,
    `**TS 7 ke saath** apne tools ka support pehle dekho; kuch tools ko abhi TypeScript 6 wala package chahiye.`,
    `**Type tests:** [[@ts-expect-error]] se "ye error aana chahiye" likho.`,
    `**Editor ki raftaar:** bahut bade unions aur gehre recursive types se bacho.`,
    `**[[--extendedDiagnostics]]** se pata karo samay kahan ja raha.`,
    `**[[incremental]] / project references** bade repo me.`,
    `**[[skipLibCheck]]** raftaar deta hai, par kuch galtiyan chhupa sakta hai.`,
    `**CI:** [[tsc --noEmit]], lint, test.`],
  code:{demo:false, src:`// types.test.ts  — type ka test (chalane ki zaroorat nahi, tsc jaanchta hai)
function add(a: number, b: number) {
  return a + b;
}

const ok: number = add(1, 2);

// @ts-expect-error  string nahi chalni chahiye
add("1", 2);

console.log(ok);

// npx tsc --noEmit
// npx tsc --noEmit --extendedDiagnostics
// package.json: "scripts": { "typecheck": "tsc --noEmit" }`, note:`Comment wali line hatao: asli error dikhega. [[add]] ko [[any]] banao: "unused @ts-expect-error" aayega.`},
  mistakes:[
    `Sirf lint chala kar maanna ki types bhi check ho gaye.`,
    `[[@ts-ignore]] se galti dabana.`],
  quiz:[
    {q:`Type test kaise likhein?`, a:`[[@ts-expect-error]] ya [[satisfies]] se expected type jaancho.`},
    {q:`Check dheema ho to?`, a:`[[--extendedDiagnostics]] dekho, bade types aur [[include]] jaancho.`}],
  recap:`Lint + type check + tests; speed naap kar sudharo.`,
  can:[`Typecheck script aur CI step jod sakte ho.`, `Type test likh sakte ho.`]},

{ i:8, slug:'typescript-interview-questions', icon:'help', title:'Interview: TypeScript ke 10 zaroori sawaal',
  hook:`Interview me ratta nahi, **"kyun" aur chhota example** chahiye.`,
  points:[
    `**[[any]] vs [[unknown]]:** jaanch band vs jaanch zaroori.`,
    `**[[type]] vs [[interface]]:** union/mapped vs merge/extends.`,
    `**Generics** kyun: input-output ka rishta.`,
    `**[[never]]:** exhaustive check.`,
    `**Structural typing** aur excess property check.`,
    `**[[as]] vs [[satisfies]]:** daava vs jaanch.`,
    `**Narrowing** ke tareeke aur discriminated union.`,
    `**Types runtime par?** Nahi; isliye validation.`,
    `**[[strict]] me kya:** [[noImplicitAny]], [[strictNullChecks]] waghairah.`,
    `**Utility types** se ek khud likh kar dikhao: [[MyPartial]].`],
  code:{demo:false, src:`// "Partial khud likho"
type MyPartial<T> = { [K in keyof T]?: T[K] };

// "Pick khud likho"
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

// "ReturnType khud likho"
type MyReturn<F> = F extends (...args: never[]) => infer R ? R : never;

type U = { a: number; b: string };
const p: MyPartial<U> = {};
const q: MyPick<U, "a"> = { a: 1 };
const r: MyReturn<() => boolean> = true;
console.log(p, q, r);`, note:`Teeno ko bina dekhe likhne ki practice karo aur har hissa bol kar samjhao.`},
  mistakes:[
    `Definition ratna par example na de paana.`,
    `Kehna ki TypeScript runtime errors **rok deta** hai.`],
  quiz:[
    {q:`[[strictNullChecks]] kya karta hai?`, a:`[[null]]/[[undefined]] ko alag type maanta hai, jaanch majboori.`},
    {q:`[[MyPartial]] me [[?]] kya karta hai?`, a:`Har key optional.`}],
  recap:`Har jawab: ek line matlab + ek example + kab use.`,
  can:[`Core sawaalon ke jawab example ke saath de sakte ho.`, `Chhote utility types likh sakte ho.`]},
];
