// Stage 1.5 · Chapter c1-5-6 (TypeScript with React) · topics 4-7
module.exports = [
{ i:4, slug:'ts-interfaces-vs-types', icon:'clipboard', title:'Interfaces vs type aliases — extendable, declaration merging',
  hook:`**Form ka dhaancha** socho — aadhaar form me: naam, janm tithi, pata. Har form ka **tay dhaancha (shape)** hota hai. TypeScript me **object ka dhaancha** do tareeke se likhte hain: **[[interface]]** aur **[[type]]**. Dono lagbhag **ek jaise** kaam karte hain (80% jagah kaam chalega), par **kuch khaas farak** hain jo interview me poochhe jaate. Aaj dono ko sidha-sidha tulna karenge, aur **ek simple niyam** lenge jo kaam me aaye.`,
  points:[
    `**Dono kya hain:** object ke shape ko **naam dena**. [[interface User { id: number; name: string }]] aur [[type User = { id: number; name: string }]] — dono se [[const u: User = { id: 1, name: \"R\" }]] chalta. **Galat field/missing field par error** dono me. **Zyadatar jagah dono badal sakte** — farak **kinare ke cases** me.`,
    `**Syntax ka chhota farak:** [[interface]] me **[[=]] nahi** hota, [[type]] me hota ([[type X = ...]]). [[interface]] sirf **object/function/class ke shape** ke liye; **[[type]] kuch bhi** ka naam de sakta: [[type ID = string | number]] (union), [[type Pair = [string, number]]] (tuple), [[type Name = string]] (primitive), [[type Fn = (a: number) => void]].`,
    `**Extend karna:** [[interface Admin extends User { role: string }]] ([[extends]] keyword). [[type]] me **intersection** [[&]]: [[type Admin = User & { role: string }]]. Dono se **naya shape purane + naye fields** ka. **Fark:** [[interface extends]] me agar **takrao** (same field alag type) ho to **turant error** (saaf); [[&]] me chupke **[[never]]** ban sakta (aur baad me confusing error).`,
    `**Declaration merging (interface ki khaas taqat):** **ek hi naam ke do [[interface]]** apne aap **mil** jaate: [[interface Window { myApp: string }]] — ab [[window.myApp]] chalega. [[type]] me ye **nahi** ([[Duplicate identifier]] error). **Kaam kahan:** **library ke types badhana** (global [[Window]], Express [[Request]], [[Auth.js Session]]) — ye **sabse aam asli upyog** hai.`,
    `**[[type]] ki khaas taqat:** (1) **Union** ([[\"a\" | \"b\"]]) — [[interface]] me nahi ban sakta. (2) **Tuple, primitive, function** ko naam. (3) **Mapped/conditional/template types** (aage). (4) [[typeof x]] se nikala hua type ([[type Config = typeof config]]). **Is liye union ya computed type chahiye to [[type]] hi.**`,
    `**Performance ka chhota point:** bade projects me [[interface extends]] aksar [[type &]] se **compiler ke liye halka** (cache hota). Aam app me farak **mehsoos nahi** hoga; **chinta mat karo**, par pata rahe (TS wiki me bhi likha hai).`,
    `**Classes ke saath:** [[class Dog implements Animal]] — class ko [[interface]] (ya object-shape [[type]]) ka **vaada** nibhana padta. Dono chalte; [[interface]] ka chalan zyada. React me ab class components kam, to ye kam kaam aata.`,
    `**Kaam ka NIYAM (yaad rakho):** **Object ka shape** (props, API response, public API/library) → **[[interface]]** (extend, merge, saaf error) **ya** [[type]] — **ek team me ek hi chuno aur wahi lagao** (consistency). **Union/tuple/function/computed** → **[[type]]** (majboori). React props me log dono use karte; **zyadatar teams [[type Props = {...}]]** ya [[interface Props]] — dono theek.`,
    `**Nested aur optional:** [[interface Order { id: number; items: Item[]; address?: { city: string; pin: string } }]]. [[?]] = optional ([[T | undefined]]). [[readonly id: number]] = badal nahi sakte. **Index signature:** [[{ [key: string]: number }]] (kai ek-jaise key). Bahut ho to [[Record<string, number>]] (aage).`,
    `**API response ko type dena (asli udaaharan):** [[interface Product { id: number; title: string; price: number }]]; [[const res = await fetch(url); const data: Product = await res.json()]]. **Dhyan:** [[res.json()]] [[any]] deta; yahan annotation **vaada** hai, **jaanch nahi** — sahi me **Zod** ([[z.infer]]) se schema se type nikalo (neeche).`,
    `**Zod se type nikalna (best practice):** [[const ProductSchema = z.object({ id: z.number(), title: z.string() })]]; [[type Product = z.infer<typeof ProductSchema>]] — **ek jagah schema**, usi se **type aur run-time jaanch dono**. Isse type aur asli data ka **fark** nahi hota.`
  ],
  code:{demo:false, src:`// ----- interface aur type: shape ke liye dono -----
interface User { id: number; name: string; email?: string }
type UserT = { id: number; name: string; email?: string };

// ----- extend: interface = extends, type = & -----
interface Admin extends User { role: "admin" | "owner" }
type AdminT = UserT & { role: "admin" | "owner" };

// ----- declaration merging: sirf interface -----
interface Window { appVersion: string }   // global Window me jod diya
// ab: window.appVersion  chalega

// ----- type ki taqat: union, tuple, function, typeof -----
type ID = string | number;                 // union — interface se nahi
type Pair = [string, number];              // tuple
type Handler = (id: ID) => void;           // function type
const config = { theme: "dark", retries: 3 };
type Config = typeof config;               // { theme: string; retries: number }

// ----- API response: annotation sirf vaada hai, jaanch nahi -----
interface Product { id: number; title: string; price: number }
async function getProduct(id: number): Promise<Product> {
  const res = await fetch("https://dummyjson.com/products/" + id);
  if (!res.ok) throw new Error("Product nahi mila");
  return res.json();                       // res.json() any deta — TS ko "maan" liya
}

// ----- BEHTAR: Zod se type bhi, jaanch bhi -----
import { z } from "zod";
const ProductSchema = z.object({ id: z.number(), title: z.string(), price: z.number() });
type ProductZ = z.infer<typeof ProductSchema>;      // schema se type
// const product = ProductSchema.parse(await res.json());   // run-time jaanch bhi`, note:`Declaration merging sirf [[interface]] me hota hai (library ke types badhane me kaam aata). Union/tuple/function/computed ke liye [[type]] hi. API ka [[res.json()]] type vaada hai, jaanch nahi — Zod se type aur jaanch dono mil jaate.`},
  mistakes:[
    `Sochna ki **[[interface]] aur [[type]] bilkul alag hain** ya ek **\"galat\"** hai. 80% jagah dono chalte; farak merging, union, extend ke taur me. Team me **ek niyam** rakho aur union/tuple par [[type]], library-extend par [[interface]].`,
    `API ke [[res.json()]] par [[const d: Product = await res.json()]] likh kar **maan lena ki data sahi hai**. Ye sirf vaada hai (run-time jaanch nahi). Zod se [[parse]] karo aur [[z.infer]] se type lo.`],
  quiz:[
    {q:`[[interface]] aur [[type]] me mukhya farak?`, a:`Dono object shape likhte. **[[interface]]**: [[extends]], **declaration merging** (same naam milte), sirf object/function/class shape. **[[type]]**: **union, tuple, primitive, mapped/conditional**, [[typeof]] se; merging nahi; [[&]] se extend.`},
    {q:`Declaration merging kya hai aur kab kaam aata?`, a:`Ek hi naam ke do [[interface]] **apne aap mil** jaate. Kaam: **library/global ke types badhana** ([[Window]], Express [[Request]], Auth.js [[Session]]). [[type]] me ye error deta.`}],
  recap:`[[interface]] vs [[type]]: dono object shape; [[interface]] = [[extends]] + merging; [[type]] = union/tuple/function/computed, [[&]] se extend. Merging ka kaam: library types badhana. Niyam: ek team me ek chuno; union par [[type]]. API response annotation vaada hai — Zod se [[z.infer]].`,
  can:[`Object shape ke liye [[interface]]/[[type]] sahi chun sakte ho aur [[extends]] vs [[&]] samjha sakte ho.`, `Declaration merging se global/library type badha sakte ho aur Zod se type nikal sakte ho.`]},

{ i:5, slug:'ts-union-intersection', icon:'branch', title:'Union and intersection types — string|number, TypeA & TypeB, discriminated unions',
  hook:`Tumhare paas **do raaste** hain ghar jaane ke: metro **ya** auto. Tum **ek** hi lete ho — ye **union (ya)**: [[Metro | Auto]]. Ab ek **thali** socho jisme roti **aur** sabzi **dono** milte hain — ye **intersection (aur)**: [[Roti & Sabzi]]. Union = **\"inme se koi ek\"**, Intersection = **\"ye sab ek saath\"**. Aur **discriminated union** ek **tag** wala union hai — jaise train ticket par **\"class: SL/3A/2A\"** likha ho to turant pata chale kaun si ticket hai. **React me ye sabse zyada kaam aata hai** (loading/success/error state).`,
  points:[
    `**Union ([[|]]):** value **kai types me se ek** ho sakti hai. [[let id: string | number]] → [[\"abc\"]] ya [[123]] dono theek. [[type Result = Success | Failure]]. **Dhyan:** union par **sirf wahi** kaam kar sakte jo **sab members me common** hain — [[id.toFixed()]] **error** (string me nahi). Pehle **narrow** karo (agla topic).`,
    `**Object union:** [[type Shape = Circle | Square]]. [[Circle]] me [[radius]], [[Square]] me [[side]]. [[shape.radius]] seedha **error** (Square me nahi). Common field ([[kind]], [[id]]) hi seedha milega. **Kaun sa member hai** ye pata karne ke liye **narrowing** — aur uska **sabse achha tareeka: discriminated union.**`,
    `**Intersection ([[&]]):** do (ya zyada) types **jod kar ek bada type** — value me **dono ke saare fields** chahiye. [[type Admin = User & { role: string }]]. **Aam upyog:** shapes ko **mila** dena (mixin). **Jokhim:** same field alag type ho to [[never]] ban sakta ([[string & number]] = [[never]]).`,
    `**Union vs intersection ka dimaag:** union me **values ka set bada** hota (zyada options), par **kaam kam** (sirf common). Intersection me **values ka set chhota** (sakht), par **kaam zyada** (sab fields). Ulta lagta hai — **yaad rakhne ka tareeka:** *union = \"ya\" = fields ka common hissa; intersection = \"aur\" = fields ka jod.*`,
    `**Discriminated union (tagged union) — sabse kaam ki cheez:** har member me ek **common field jisme alag literal value** ho (**tag/discriminant**): [[type Shape = { kind: \"circle\"; radius: number } | { kind: \"rect\"; w: number; h: number }]]. Ab [[if (s.kind === \"circle\")]] ke andar TS **jaan leta** ki [[s.radius]] hai. **Ek check se poora type theek** — saaf, surakshit.`,
    `**React ka asli udaaharan: async state:** [[type State = { status: \"idle\" } | { status: \"loading\" } | { status: \"success\"; data: User[] } | { status: \"error\"; message: string }]]. Ab [[state.status === \"success\"]] ke andar [[state.data]] **milta**, [[error]] me [[state.message]]. Alag [[isLoading]], [[isError]], [[data?]], [[error?]] booleans se **behtar** — **impossible state nahi** ban sakti (jaise [[isLoading: true]] aur [[data]] dono).`,
    `**Props me union ka upyog:** Button jo ya to [[href]] (link) le ya [[onClick]] (button), **dono nahi**: [[type Props = { href: string; onClick?: never } | { onClick: () => void; href?: never }]]. **Variant props:** [[type Alert = { type: \"error\"; message: string } | { type: \"info\" }]]. Galat mel par **compile error.**`,
    `**Exhaustive check (koi case na chhoote):** switch me saare tag handle karke **default me [[never]] check**: [[default: { const _x: never = s; throw new Error(...) }]]. Kal ko naya [[kind]] **jodoge to compile error** aayega jahan handle nahi hua — bahut bada fayda.`,
    `**Union ko chhota/bada karna:** [[Exclude<T, U>]] (union se hatao), [[Extract<T, U>]] (sirf wahi rakho), [[NonNullable<T>]] ([[null]]/[[undefined]] hatao) — utility types agle topics me. [[Shape[\"kind\"]]] se tag ke saare values ka union nikalo ([[\"circle\" | \"rect\"]]).`,
    `**Common galtiyan:** (1) union par **seedha** member-specific field maangna. (2) discriminated union me **tag ko [[string]]** rakhna ([[kind: string]]) — literal chahiye. (3) **Optional fields ka dher** ([[data?]], [[error?]]) union ki jagah — impossible states. (4) intersection se bade, takrate shapes. **Naya code:** union me **tag** daalo.`
  ],
  code:{demo:false, src:`// ----- union: "ya" -----
let id: string | number = "abc";
id = 123;
// id.toFixed();                      // ERROR: string me toFixed nahi
if (typeof id === "number") id.toFixed();   // narrow ke baad theek

// ----- intersection: "aur" (fields jud jaate) -----
type User = { id: number; name: string };
type WithRole = { role: "admin" | "member" };
type Member = User & WithRole;        // id, name, role teeno chahiye
const m: Member = { id: 1, name: "R", role: "admin" };

// ----- discriminated union: tag se pehchaan -----
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.radius ** 2;   // yahan radius milta
    case "rect":   return s.w * s.h;                 // yahan w, h
    default: {
      const _never: never = s;                       // naya kind jodoge to ERROR
      return _never;
    }
  }
}

// ----- React: async state (impossible state nahi banti) -----
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function view(state: State): string {
  if (state.status === "success") return state.data.join(", ");   // data milta
  if (state.status === "error") return "Galti: " + state.message; // message milta
  return state.status === "loading" ? "Aa raha hai..." : "Shuru karo";
}`, note:`[[state.status === "success"]] ke andar TS jaan leta hai ki [[data]] maujood hai. [[never]] wala default exhaustive check hai — naya [[kind]] jodte hi compile error aata hai jahan handle nahi hua.`},
  mistakes:[
    `Union par **seedha** ek member ka field maangna ([[shape.radius]]) ya **tag ko [[string]]** rakhna. Pehle narrow karo; discriminated union me tag **literal** ([[\"circle\"]]) hona chahiye aur har member me wahi field.`,
    `Async state ke liye **kai alag booleans/optional** ([[isLoading]], [[data?]], [[error?]]) — impossible state ban sakti ([[isLoading]] aur [[data]] dono). Ek discriminated union ([[status]] tag) lo; aur switch me [[never]] exhaustive check lagao.`],
  quiz:[
    {q:`Union ([[|]]) aur intersection ([[&]]) me kya farak? Union par kaun se fields seedha milte?`, a:`Union = **ya** (kisi ek type ki value); sirf **common fields** seedha milte, baaki ke liye narrow. Intersection = **aur** (sab types ek saath); **sab fields** chahiye (same field alag type ho to [[never]]).`},
    {q:`Discriminated union kya hai aur React async state me kaise kaam aata?`, a:`Har member me ek common **literal tag** ([[status: \"loading\" | \"success\" ...]]). Tag check karte hi TS jaan leta baaki fields ([[data]]/[[message]]) — impossible state nahi banti, aur [[never]] se exhaustive check.`}],
  recap:`Union [[A | B]] = ya (common fields; narrow chahiye). Intersection [[A & B]] = aur (sab fields; [[never]] ka jokhim). Discriminated union: common literal tag ([[kind]]/[[status]]) → TS khud narrow. React async state aur variant props me best. [[never]] se exhaustive check. [[Exclude]]/[[Extract]].`,
  can:[`Discriminated union se loading/success/error jaisi state impossible-state ke bina model kar sakte ho.`, `Union aur intersection ka farak samjha kar [[never]] se exhaustive switch likh sakte ho.`]},

{ i:6, slug:'ts-literal-types', icon:'quote', title:'Literal types — "GET"|"POST", 1|2|3 — exact value constraints',
  hook:`Bijli ke **switch** par sirf do halat hoti hain: **ON ya OFF.** Koi aur nahi. **Lift ke button** me sirf 0, 1, 2, 3, 4 ... jitni manzil hain. Tum **\"koi bhi number\"** nahi daba sakte. TypeScript me **literal type** aisa hi hai: [[string]] nahi bolna, balki bolna **\"sirf [[\"GET\"]] ya [[\"POST\"]]\"** — **ek tay, sahi value hi chalegi.** Galat spelling (jaise [[\"POTS\"]]) **likhte hi laal underline.** Chhoti cheez par **bahut kaam ki.**`,
  points:[
    `**Literal type kya hai:** **ek exact value** ko hi type bana dena. [[let a: \"hi\"]] mein sirf [[\"hi\"]] aa sakta. [[let n: 3]] me sirf [[3]]. Alag se bekaar lagta, par **union ke saath** bahut kaam ka: [[type Method = \"GET\" | \"POST\" | \"PUT\" | \"DELETE\"]].`,
    `**String literal union (sabse aam):** [[type Size = \"sm\" | \"md\" | \"lg\"]]. [[function setSize(s: Size)]]. [[setSize(\"xl\")]] **error**; [[setSize(\"md\")]] theek; editor **autocomplete** me teeno dikhata. **Typo (\"POTS\") compile par pakda** — run-time par nahi. Ye **enum ka halka-phulka vikalp** hai.`,
    `**Number aur boolean literal:** [[type Dice = 1 | 2 | 3 | 4 | 5 | 6]], [[type Yes = true]]. **Rare par kaam ki:** HTTP status ([[200 | 404 | 500]]), config. [[boolean]] asal me [[true | false]] ka union hai.`,
    `**[[const]] aur literal inference:** [[const x = \"GET\"]] → [[\"GET\"]]. [[let x = \"GET\"]] → [[string]] (**widening**). Isliye jab [[let]]/object property ke saath function me bhejo to **kabhi-kabhi error** ([[string]] → [[Method]] nahi ja sakta). Hal: [[as const]], ya type likho: [[let x: Method = \"GET\"]].`,
    `**[[as const]]:** value ko **poori tarah literal + readonly** bana deta: [[const ROLES = [\"admin\", \"member\"] as const]] → [[readonly [\"admin\", \"member\"]]]. Object: [[const cfg = { method: \"GET\", retries: 3 } as const]] → [[{ readonly method: \"GET\"; readonly retries: 3 }]]. **Kaam ka jod:** [[type Role = (typeof ROLES)[number]]] → [[\"admin\" | \"member\"]] — **ek jagah list, usi se type** (dohrav nahi).`,
    `**Discriminated union ka aadhaar:** pichhle topic ka [[kind: \"circle\"]] literal type hi hai. Literal ke bina tag nahi ban sakta. **React props:** [[variant: \"primary\" | \"secondary\"]], [[size: \"sm\" | \"lg\"]] — **galat variant compile par pakda.**`,
    `**Template literal types:** literal ko **jod kar** naya string-type: [[type EventName = \`on\${Capitalize<\"click\" | \"hover\">}\`]] → [[\"onClick\" | \"onHover\"]]. [[type Route = \`/\${string}\`]] ([[/]] se shuru koi bhi string). Advanced par bahut upyogi (CSS, route, event names). Poori kahani **mapped/conditional types** wale topic me.`,
    `**Literal vs enum:** TS [[enum]] run-time code banata, aur numeric enum me **galat number** bhi chal jaata (purane versions). **Literal union** — **zero run-time code**, saaf. **Aaj ki salaah: literal union ya [[as const]] object.** Enum purane code me padhna aana chahiye.`,
    `**Exhaustive aur autocomplete ka fayda:** literal union se (1) typo pakda, (2) **autocomplete**, (3) [[switch]] me **saare case** handle hue ya nahi ([[never]]), (4) **refactor** — ek jagah naya value jodo, saari galat jagah dikhengi. **Isliye [[string]] ki jagah literal union** jahan values tay hain.`,
    `**Sach ki seemaayein:** literal type **compile-time** hai — **run-time par** koi [[\"POTS\"]] bhej de (server se, user input) to TS nahi rokta. **Bahar ke data ko Zod se** ([[z.enum([\"GET\",\"POST\"])]] ya [[z.union([z.literal(...)])]]) jaancho. Aur [[Object.keys]]/[[for in]] ke keys [[string]] hote, [[keyof]] jaisa nahi (agle topics).`
  ],
  code:{demo:false, src:`// ----- string literal union: sirf yehi values -----
type Method = "GET" | "POST" | "PUT" | "DELETE";

function request(url: string, method: Method) {
  console.log(method + " " + url);
}
request("/api/notes", "POST");      // theek
// request("/api/notes", "POTS");   // ERROR: '"POTS"' is not assignable to Method

// ----- number aur boolean literal -----
type Dice = 1 | 2 | 3 | 4 | 5 | 6;
const roll: Dice = 4;

// ----- let vs const (widening) -----
const m1 = "GET";                   // "GET"
let m2 = "GET";                     // string — request(url, m2) ERROR
let m3: Method = "GET";             // theek

// ----- as const: list se type nikalna (ek hi jagah) -----
const ROLES = ["admin", "member", "guest"] as const;
type Role = (typeof ROLES)[number]; // "admin" | "member" | "guest"

const cfg = { method: "GET", retries: 3 } as const;
// cfg.retries = 4;                 // ERROR: readonly

// ----- React props me variant -----
type ButtonProps = {
  variant: "primary" | "secondary";
  size?: "sm" | "lg";
};
function Button({ variant, size = "sm" }: ButtonProps) {
  return null;
}

// ----- template literal type -----
type Side = "top" | "left";
type Margin = \`margin-\${Side}\`;     // "margin-top" | "margin-left"

// ----- run-time ke liye Zod -----
import { z } from "zod";
const MethodSchema = z.enum(["GET", "POST", "PUT", "DELETE"]);`, note:`[[as const]] se list ek hi jagah rahti aur usi se [[Role]] type nikal aata. Literal types sirf compile-time hain — bahar se aaye data ko Zod ([[z.enum]]) se run-time par jaancho.`},
  mistakes:[
    `[[let m = \"GET\"]] ko function me dena aur **error se hairaan hona** ([[string]] ban gaya). [[const]], [[as const]] ya [[let m: Method]] likho. Aur options ko [[string]] rakhna jahan values tay hain — literal union lo.`,
    `Maan lena ki literal type **run-time par bhi rokti** hai. Nahi — bahar ka data ([[request.json()]], query string) kuch bhi ho sakta; Zod ([[z.enum]]) se jaancho. Aur naye code me [[enum]] ki jagah literal union/[[as const]] lo.`],
  quiz:[
    {q:`Literal type kya hai aur [[string]] se behtar kab?`, a:`Ek **exact value** hi type ([[\"GET\"]], [[3]]). Union me ([[\"GET\" | \"POST\"]]) jahan values **tay** hain — typo compile par pakda, autocomplete, exhaustive switch, safe refactor.`},
    {q:`[[as const]] kya karta hai aur [[(typeof ROLES)[number]]] kyun?`, a:`Value ko **literal + readonly** banata. [[(typeof ROLES)[number]]] se list ke saare elements ka **union** type nikalta — **list ek jagah**, usi se type, dohrav nahi.`}],
  recap:`Literal type = exact value. [[\"a\" | \"b\"]] union: typo pakda, autocomplete, exhaustive. [[const]] literal, [[let]] [[string]] (widening). [[as const]] + [[(typeof X)[number]]] list se type. Template literal types. Enum ki jagah literal union. Compile-time hi — bahar ka data Zod se.`,
  can:[`String literal union se props/options ko tay values tak seemit kar sakte ho.`, `[[as const]] se list se type nikal kar dohrav hata sakte ho.`]},

{ i:7, slug:'ts-type-narrowing', icon:'filter', title:'Type narrowing — typeof, instanceof, in, discriminated union, type guards',
  hook:`Airport par **security** me pehle sab ek line me hote hain: **\"yatri\"**. Phir scanner dekh kar **tay hota hai**: ye **crew** hai, ye **yatri**, ye **bachcha** — **kisi ek ko ek alag raasta** milta. **Narrowing** wahi hai: TS ke paas ek value hai jo **kai types me se kuch bhi** ho sakti ([[string | number]]); tum **ek jaanch** karte ho ([[typeof x === \"string\"]]), aur us **if ke andar** TS **jaan leta** ki ab ye **sirf string** hai — to [[x.toUpperCase()]] chalta. **Jaanch = TS ko sabut dena.**`,
  points:[
    `**Narrowing kya hai:** **union ya [[unknown]]** type ko **jaanch ke baad chhota (tang)** karna. [[function f(x: string | number)]] me [[x]] par seedha [[toUpperCase]] **error**. [[if (typeof x === \"string\") { x.toUpperCase() }]] — ab theek. TS code ke **flow** ko padhta (**control-flow analysis**) aur har jagah type ka anumaan badalta.`,
    `**[[typeof]] guard:** primitives ke liye: [[typeof x === \"string\" | \"number\" | \"boolean\" | \"bigint\" | \"symbol\" | \"undefined\" | \"function\" | \"object\"]]. **Phanda:** [[typeof null === \"object\"]] (JS ka purana bug!) — isliye [[typeof x === \"object\" && x !== null]] likho.`,
    `**Truthiness narrowing:** [[if (x)]] — [[null]], [[undefined]], [[\"\"]], [[0]], [[false]] hat jaate. [[if (name) { name.length }]]. **Dhyan:** [[0]] aur [[\"\"]] bhi hat jaate — number ho to [[x !== undefined]] / [[x != null]] likho. [[?.]] aur [[??]] bhi inhi par bane.`,
    `**Equality narrowing:** [[===]] se: [[if (a === b)]] — dono ka common type. [[if (x === null)]]; [[if (x !== undefined)]]. [[x == null]] ([[null]] **aur** [[undefined]] dono) bahut kaam ka — [[null]] aur [[undefined]] ek saath hatane ka **ek jaayaz** upyog.`,
    `**[[instanceof]] guard:** **class ke instance** ke liye: [[if (err instanceof Error) { err.message }]]; [[if (d instanceof Date)]]. [[catch (e)]] me [[e]] [[unknown]] — **pehle [[instanceof Error]]**. **Phanda:** plain object/interface par [[instanceof]] nahi chalta (run-time me interface hota hi nahi).`,
    `**[[in]] guard:** **property ki maujoodgi** se: [[if (\"radius\" in shape) { shape.radius }]]. Union ke members me **alag property** ho to kaam. **Behtar:** discriminated union ([[kind]] tag) — [[in]] se zyada saaf.`,
    `**Discriminated union se narrowing:** [[if (s.kind === \"circle\")]] / [[switch (s.kind)]] — sabse **saaf aur surakshit** tareeka (pichhla topic). Naye code me jahan ho sake **tag wala union** banao taaki [[in]]/[[instanceof]] ki zaroorat hi kam pade.`,
    `**Custom type guard (user-defined):** function jo [[x is Type]] lautata: [[function isString(v: unknown): v is string { return typeof v === \"string\" }]]. [[if (isString(v)) { v.toUpperCase() }]] — TS **tumhare** function par bharosa karke narrow karta. **Dhyan:** TS **andar ki jaanch dekhta nahi** — galat likha to **jhooth** bolta. Chhote, **sahi** guards likho.`,
    `**Assertion function ([[asserts]]):** [[function assertIsUser(v: unknown): asserts v is User { if (!isUser(v)) throw new Error(...) }]] — **fail par throw**, pass par [[v]] ki type badal jaati. **Zod [[parse]]** wahi kaam karta, aur **sahi** (run-time jaanch ke saath) — bahar ke data par pehle Zod.`,
    `**Narrowing kahan toot-ti hai:** (1) **callback** ke andar ([[setTimeout(() => x.length)]]) — TS bharosa nahi karta ki [[x]] badla nahi (khaaskar [[let]]/property). Hal: [[const y = x]] ya pehle local variable. (2) **Alag function me** jaane par. (3) **Object property** ([[obj.a]]) function call ke baad. **Seekhne ka sach:** jaanch ke **turant baad** use karo.`,
    `**Early return pattern (saaf code):** [[if (!user) return null; user.name]] — [[null]] wale case ko pehle nipta do, baaki **poore function me type saaf**. React me [[if (isLoading) return <Spinner />; if (error) return <Err />; data.map(...)]] — yahi narrowing hai.`
  ],
  code:{demo:false, src:`// ----- typeof -----
function format(x: string | number): string {
  if (typeof x === "string") return x.toUpperCase();   // yahan string
  return x.toFixed(2);                                  // yahan number
}

// ----- truthiness aur null check -----
function len(s: string | null | undefined): number {
  if (!s) return 0;           // null, undefined, "" teeno yahan
  return s.length;            // yahan string pakka
}
// x == null  ->  null aur undefined dono

// ----- instanceof (catch me unknown) -----
try { JSON.parse("{bad"); }
catch (e) {                   // e: unknown
  const msg = e instanceof Error ? e.message : "anjaan galti";
  console.log(msg);
}

// ----- in -----
type Dog = { bark(): void };
type Cat = { meow(): void };
function speak(p: Dog | Cat) {
  if ("bark" in p) p.bark(); else p.meow();
}

// ----- discriminated union (sabse saaf) -----
type Result = { ok: true; value: number } | { ok: false; error: string };
function show(r: Result) {
  return r.ok ? r.value : r.error;
}

// ----- custom type guard (x is Type) -----
type User = { id: number; name: string };
function isUser(v: unknown): v is User {
  return typeof v === "object" && v !== null
    && typeof (v as User).id === "number"
    && typeof (v as User).name === "string";
}
function hello(v: unknown) {
  if (isUser(v)) return "Namaste " + v.name;   // v: User
  return "user nahi";
}

// ----- early return (React jaisa) -----
function label(user: User | null) {
  if (!user) return "Mehmaan";
  return user.name;           // yahan null nahi
}`, note:`[[catch (e)]] me [[e]] [[unknown]] hota hai — pehle [[instanceof Error]] se narrow karo. Custom guard ([[v is User]]) par TS bharosa karta hai, andar ki jaanch nahi dekhta — bahar ke data ke liye Zod [[parse]] behtar.`},
  mistakes:[
    `[[typeof x === \"object\"]] ke baad **[[null]] bhool jaana** ([[typeof null]] bhi [[\"object\"]] hai), aur [[if (x)]] se **[[0]]/[[\"\"]] bhi hata dena**. [[x !== null]] / [[x != null]] / [[x !== undefined]] sahi jagah lagao.`,
    `**Galat custom type guard** likhna (TS bharosa karke [[v is User]] maan leta) ya interface par [[instanceof]] chalana. Guard poori jaanch kare, ya Zod [[parse]] lo; [[instanceof]] sirf classes par.`],
  quiz:[
    {q:`Narrowing kya hai? [[typeof]], [[instanceof]], [[in]] kab?`, a:`Union/[[unknown]] ko **jaanch ke baad tang** karna (TS flow dekhta). **[[typeof]]** primitives ([[null]] ka dhyan); **[[instanceof]]** classes ([[Error]], [[Date]]); **[[in]]** property ki maujoodgi se; sabse saaf **discriminated union** ([[kind]] tag).`},
    {q:`Custom type guard ([[v is T]]) ka jokhim kya hai?`, a:`TS **tumhare function par bharosa** karta, andar ki jaanch nahi dekhta — galat likha to **jhooth** bolta aur run-time par crash. Isliye sahi/poori jaanch likho, ya bahar ke data par Zod [[parse]].`}],
  recap:`Narrowing = jaanch se union/[[unknown]] tang. [[typeof]] ([[null]] phanda), truthiness ([[0]]/[[\"\"]] dhyan), equality ([[== null]]), [[instanceof]] (classes; [[catch]] me [[Error]]), [[in]], discriminated union (best), custom guard ([[v is T]], [[asserts]]). Callback me narrowing toot-ti. Early return se saaf. Bahar ka data Zod se.`,
  can:[`[[typeof]], [[instanceof]], [[in]] aur discriminated union se union ko surakshit tarah narrow kar sakte ho.`, `[[catch (e)]] ko [[instanceof Error]] se sambhal kar sahi type guard likh sakte ho.`]},
];
