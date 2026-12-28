// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 4-7
module.exports = [
{ i:4, slug:'nextjs-server-data-fetching', icon:'activity', title:'Data fetching in Server Components — async/await, no useEffect needed',
  hook:`Pehle (React me) tum **dukaan ka saman khud lene** jaate the: ghar se nikle ([[useEffect]]), bazaar gaye ([[fetch]]), wapas aaye ([[setState]]), tab khana banaya. Ab **kitchen ke andar hi godown** hai — wahi se uthao aur banao. **Server Component** me data **seedha** lete ho: [[const data = await fetch(...)]]. Na [[useEffect]], na [[useState]], na loading flag ki jhanjhat. Kam code, **tez** (server database ke paas hota hai), aur **secrets surakshit.**`,
  points:[
    `**Seedha async component:** [[export default async function Page() { const posts = await getPosts(); return ... }]]. Component hi [[async]] ho sakta hai — **sirf Server Components me.** Client Component [[async]] nahi ho sakta (wahan TanStack Query/[[useEffect]]).`,
    `**Kyun tez:** (1) request **server se server** ko jaati hai (database/API ke paas), browser se nahi. (2) **Waterfall kam:** browser me pehle JS download, phir fetch; yahan HTML aane se pehle data ready. (3) Data ka **JS bundle me bojh nahi.**`,
    `**Kahan se data:** (1) **[[fetch]]** (Web standard, Next.js usme caching jodta hai). (2) **Seedha database/ORM** ([[prisma.post.findMany()]]) — kyunki code server par hai. (3) **File system** ([[fs]]). Secret keys ([[process.env.DB_URL]]) **browser tak nahi jaati.**`,
    `**Parallel fetch (waterfall se bacho):** do **alag** cheezein chahiye to [[await]] ek ke baad ek mat likho (doosra pehle ka intezaar karega). Pehle dono **shuru** karo, phir [[Promise.all]] se saath mein wait: [[const [user, posts] = await Promise.all([getUser(), getPosts()])]]. **Dependent** data (doosra pehle par nirbhar) me hi ek-ek karo.`,
    `**Loading UI (streaming):** data dheema ho to poora page rukta hai. Hal: [[loading.tsx]] (poore route ke liye) ya **[[<Suspense fallback={...}>]]** (sirf us hisse ke liye). Baaki page **turant** dikhta hai aur dheema hissa **baad me stream** hota hai. Ye \"Suspense for data\" asli roop me.`,
    `**Galti sambhalna:** [[fetch]] **HTTP error par throw nahi karta** ([[404]]/[[500]] me bhi [[res]] milta hai) — [[if (!res.ok) throw new Error(...)]] khud karo. Throw hua to nazdeeki **[[error.tsx]]** pakad leta hai. \"Mila hi nahi\" ke liye [[notFound()]].`,
    `**Data ko neeche kaise dein:** props se (server → server ya server → client serializable). **Ek hi data kai components ko:** React ka [[cache()]] ya [[fetch]] ka **dohrav-roka (request memoization)** — ek render me ek hi URL ka [[fetch]] **do baar** likha to request **ek hi** jaati hai. To har component apna data **khud** le sakta hai, props ka jaal nahi.`,
    `**Client me kab data fetch:** jab data **user ke kaam par, turant, baar-baar** badle (search-as-you-type, live polling, infinite scroll). Tab Client Component me **TanStack Query** (pichhla chapter). Aur **shuruaati data** server se do, phir client usse chalaye (hydration ke saath) — ye advanced hai.`,
    `**Request-time cheezein:** [[cookies()]], [[headers()]], [[searchParams]] (sab [[await]] wale). Cache Components me inhe aur har **uncached** data ko [[<Suspense>]] (ya [[loading.tsx]]) ke andar padho, warna Next.js **blocking route** error deta hai. Baaki page shell ban kar turant jaata hai.`
  ],
  code:{demo:false, src:`// app/dashboard/page.tsx   (Server Component)
import { Suspense } from "react";

type User = { id: number; name: string };
type Post = { id: number; title: string };

async function getUser(): Promise<User> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  if (!res.ok) throw new Error("User nahi mila");   // error.tsx pakdega
  return res.json();
}
async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  if (!res.ok) throw new Error("Posts nahi mile");
  return res.json();
}

// Data wale hisse alag component me, Suspense me lapete
async function Greeting() {
  const user = await getUser();
  return <h1>Namaste, {user.name}</h1>;
}

async function Posts() {
  const posts = await getPosts();
  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}

export default function Dashboard() {
  return (
    <main>
      <Suspense fallback={<h1>Namaste...</h1>}>
        <Greeting />
      </Suspense>
      <Suspense fallback={<p>Posts aa rahe hain...</p>}>
        <Posts />                         {/* apne time par stream */}
      </Suspense>
    </main>
  );
}

// Ek hi component me do independent cheezein? Parallel:
// const [user, posts] = await Promise.all([getUser(), getPosts()]);`, note:`[[Posts]] dheema ho to bhi heading nahi rukti — dono ki apni [[Suspense]] boundary hai. Browser ke Network tab me koi [[fetch]] nahi dikhega kyunki data server par laaya gaya.`},
  mistakes:[
    `**Waterfall banana:** do independent [[await]] ek ke baad ek likhna ([[await a(); await b();]]). Doosra pehle ka intezaar karta hai. [[Promise.all]] se saath chalao ya Suspense se alag-alag stream karo.`,
    `[[fetch]] ke baad **[[res.ok]] na dekhna** (404/500 par bhi [[res.json()]] chalane ki koshish), ya Client Component ko [[async]] bana dena. [[res.ok]] jaanch kar throw karo; [[async]] sirf Server Component me.`],
  quiz:[
    {q:`Server Component me data fetch React ke [[useEffect]] wale tareeke se kaise behtar hai?`, a:`Seedha [[async/await]], na [[useState]]/[[useEffect]]/loading flag; request **server se** jaati (tez, database ke paas), data bundle me nahi, secrets surakshit, aur HTML ke saath data ready (SEO). [[loading.tsx]]/[[Suspense]] se streaming.`},
    {q:`Do independent fetch ko waterfall se kaise bachayein?`, a:`Dono ko pehle **shuru** karo aur [[await Promise.all([a(), b()])]] se saath wait karo, ya alag components me [[Suspense]] se alag-alag stream karo. Sirf **dependent** data ek-ek karo.`}],
  recap:`Server Component [[async]] hota hai: seedha [[await fetch]] ya database. Tez, bundle chhota, secrets surakshit. Waterfall se bacho ([[Promise.all]], Suspense). [[res.ok]] jaanch, [[error.tsx]], [[notFound()]]. Request memoization se dohrav nahi. Live/baar-baar data ke liye Client me TanStack Query. [[cookies]]/[[headers]] page ko dynamic banate hain.`,
  can:[`Server Component me [[async]] data fetch karke [[Suspense]] se dheema hissa stream kara sakte ho.`, `Waterfall pehchan kar [[Promise.all]] se theek kar sakte ho aur [[res.ok]] se galti sambhal sakte ho.`]},

{ i:5, slug:'nextjs-fetch-caching', icon:'history', title:'Next.js caching — "use cache", cacheLife, cacheTag (Cache Components)',
  hook:`Dudhwala socho. **Chai ke liye taaza doodh** har baar naya chahiye. Par **ghee** ek baar banaya to hafton chalta hai, aur dabbe par **parchi** lagi hai: "kab bana, kab tak theek, kya hai". Next.js 16 ka naya caching bilkul yahi hai: **by default sab taaza** (har request par chalta hai), aur jo cheez **yaad rakhni** ho us par tum khud parchi lagate ho — [["use cache"]] (yaad rakho), [[cacheLife]] (kitni der), [[cacheTag]] (naam, taaki baad me hata sako).`,
  points:[
    `**Chalu kaise:** [[next.config.ts]] me [[cacheComponents: true]] (saath me [[partialPrefetching: true]]). **Naye [[create-next-app]] projects (16.4+) me ye pehle se on** hai. Purane project me khud on karna padta hai.`,
    `**Naya niyam:** jis code par [["use cache"]] nahi, wo **request ke waqt** chalta hai. "Kya cache hua?" ka jawab ab code me **likha** dikhta hai, chhupe default me nahi.`,
    `**[["use cache"]] kahan:** (1) **function** ke andar sabse upar (data-level), (2) **component/page** ke andar (UI-level), (3) **file ke upar** (saare export). Function/component [[async]] hona chahiye.`,
    `**Cache key apne aap:** function ke **arguments** (aur bahar se pakdi values) key ka hissa hain. [[getProduct("1")]] aur [[getProduct("2")]] ki alag entry. Arguments aur return value **serializable** hon.`,
    `**[[cacheLife]] (kitni der):** profile [["seconds"]], [["minutes"]], [["hours"]], [["days"]], [["weeks"]], [["max"]]. [["hours"]] = client par 5 min taaza, server har 1 ghante me peeche se naya, 1 din me expire. Ya apna object: [[cacheLife({ stale: 300, revalidate: 3600, expire: 86400 })]]. Har [["use cache"]] ke saath likho, warna [[default]] profile lagta hai.`,
    `**[[cacheTag]] (naam):** [[cacheTag("products")]] ya [[cacheTag("product-" + id)]]. Baad me usi naam se cache hataate ho.`,
    `**Mutation ke baad:** **[[updateTag("products")]]** — turant expire, user ko **apna badlav abhi** dikhe (sirf **Server Action** me). **[[revalidateTag("products", "max")]]** — purana dikhao, peeche naya banao (Action ya Route Handler). [[revalidatePath("/shop")]] — poore raaste ka.`,
    `**[[cookies()]]/[[headers()]]/[[searchParams]]** ko [["use cache"]] ke **andar nahi** padh sakte. Bahar padho aur value **argument** bana kar do. Aur **user-wise data** ko shared cache me daalte waqt [[userId]] argument zaroor ho, warna **kisi aur ka data** dikh sakta hai.`,
    `**Kahan rakha jaata hai:** default **server ki memory** me. Serverless par ye har instance me alag aur thodi der ka ho sakta hai; sabke liye tikau cache chahiye to [["use cache: remote"]].`,
    `**Purana tareeka (jab [[cacheComponents]] off ho):** [[fetch(url, { cache: "force-cache" })]], [[{ cache: "no-store" }]], [[{ next: { revalidate: 3600, tags: ["x"] } }]] aur [[export const revalidate]]. Purane projects me milega, isliye pehchano. Cache Components me [[export const revalidate]]/[[dynamic]] **nahi** chalte; unki jagah [["use cache"]] + [[cacheLife]].`,
    `**Debug:** asli nateeja [[npm run build && npm start]] par dekho. Build output batata hai kaunsa route static shell + streaming ([[◐]]) hai.`],
  code:{demo:false, src:`// next.config.ts
const nextConfig = { cacheComponents: true, partialPrefetching: true };
export default nextConfig;

// app/lib/products.ts
import { cacheLife, cacheTag } from "next/cache";

export async function getProducts() {
  "use cache";                 // jawab yaad rakho
  cacheLife("hours");          // kitni der
  cacheTag("products");        // naam

  const res = await fetch("https://dummyjson.com/products?limit=5");
  if (!res.ok) throw new Error("Products nahi mile");
  const data = await res.json();
  return data.products as { id: number; title: string }[];
}

// app/shop/actions.ts
"use server";
import { updateTag } from "next/cache";

export async function addProduct(formData: FormData) {
  // 1) auth + validation  2) database me save
  updateTag("products");       // agli screen par naya data
}

// app/shop/page.tsx
import { getProducts } from "../lib/products";

export default async function Shop() {
  const products = await getProducts();    // cache se: shell ka hissa
  return (
    <ul>
      {products.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}`, note:`Ye chaar alag files hain. [["use cache"]] hata do aur [[Suspense]] na ho to Next.js batata hai ki route **ruk raha** hai — yaani cache karo ya Suspense me lapeto.`},
  mistakes:[
    `**User-wise data** ko bina [[userId]] argument ke cache karna — ek user ka data doosre ko. Jo cheez user par nirbhar hai, wo key me honi chahiye (ya cache hi mat karo).`,
    `Mutation ke baad tag **na hatana**, ya [[revalidateTag]] se ummeed ki user ko turant naya dikhe. Apna badlav turant dikhana ho to Server Action me [[updateTag]].`],
  quiz:[
    {q:`Cache Components me bina [["use cache"]] wala data kab laaya jaata hai?`, a:`**Har request par** (runtime). Aise hisse ko [[Suspense]] me lapeto taaki baaki page turant jaaye.`},
    {q:`[[updateTag]] aur [[revalidateTag(tag, "max")]] me fark?`, a:`[[updateTag]] **turant expire** (sirf Server Action; apna likha turant dikhe). [[revalidateTag]] **stale-while-revalidate**: purana dikhe, peeche naya bane; Route Handler me bhi chalta hai.`}],
  recap:`Cache Components me default taaza; yaad rakhna ho to [["use cache"]] + [[cacheLife]] + [[cacheTag]]. Badlav par [[updateTag]] / [[revalidateTag]] / [[revalidatePath]]. Request data cache ke andar nahi, argument banao. [[force-cache]]/[[no-store]] purana model hai.`,
  can:[`Data function ko [["use cache"]] se sahi lifetime aur tag ke saath cache kar sakte ho.`, `Mutation ke baad sahi invalidation API chun sakte ho aur purane [[fetch]] options wala code pehchaan sakte ho.`]},

{ i:6, slug:'generate-static-params', icon:'copy', title:'generateStaticParams — pre-render dynamic routes at build time',
  hook:`Shaadi ke card chhapne se pehle **mehmaano ki list** pata honi chahiye. List hai to **sab card pehle se tayyar** — mehmaan aaye, card haath me. Na ho to **us waqt chhapo** (dheema). [[generateStaticParams]] **mehmaan ki list** hai: Next.js ko build ke waqt hi bata do ki [[/blog/chai]], [[/blog/samosa]], [[/blog/lassi]] ye **sab pages banane hain** — to users ko **turant** mil jaayen (static, tez). Dynamic route ([[blog/[slug]]]) ke saath ye **zaroori jodi** hai.`,
  points:[
    `**Samasya:** [[app/blog/[slug]/page.tsx]] ek hi template hai; asal me **kitne slug** hain Next.js ko nahi pata. Bina bataye wo page **request aane par** banata hai. **Hum chaahte hain build par hi** jaane-pehchane pages bana lein.`,
    `**Function:** [[export async function generateStaticParams() { const posts = await getPosts(); return posts.map((p) => ({ slug: p.slug })); }]]. Ye **ek array** lautata hai — har item ek page ke **params** ka object. Next.js **build par** har ek ke liye page banata hai.`,
    `**Params ka shape folder jaisa:** [[blog/[slug]]] → [[{ slug: "chai" }]]. [[shop/[category]/[id]]] → [[{ category, id }]]. **Catch-all** [[[...path]]] → [[{ path: ["a","b"] }]] (array).`,
    `**Jo list me nahi, uska kya:** Cache Components me wo slug **request aane par** serve hota hai (isliye [[await params]] [[<Suspense>]] ke andar). Data na mile to [[notFound()]]. Array **khaali nahi** ho sakti: [[cacheComponents]] on hone par kam se kam **ek** param do, warna build error.`,
    `**Bade sites ke liye:** 1 lakh product ka build **bahut lamba** ho sakta hai. Rasta: **sirf popular 100** build par do, baaki request par banein; data ki taazagi [[cacheLife]] se. **Static + on-demand ka mel.**`,
    `**Data ek baar:** [[generateStaticParams]] me jo [[fetch]] hai aur page me jo [[fetch]] hai wo **alag** jaayenge, par Next.js same URL ka dohrav roak deta hai. Alag-alag function me wahi [[getPost(slug)]] helper bulao, to data laane ka tareeka ek hi rahe.`,
    `**v15 ki baat:** page me [[params]] ek **Promise** hai: [[const { slug } = await params]]. [[generateStaticParams]] ke andar **parent ke params** bhi mil sakte hain (nested me). **Verify:** apne version me [[params]] ka roop.`,
    `**Purane route exports:** [[export const dynamicParams]] / [[revalidate]] Cache Components ke saath **nahi chalte**. Purane projects (bina [[cacheComponents]]) me [[dynamicParams = false]] list ke bahar **404** deta hai aur [[revalidate]] ISR karta hai — pehchaan lo.`,
    `**Jaanch kaise:** [[npm run build]] ke output me route ke neeche bane hue slugs ki list dikhti hai. Wahi **pakka saboot** hai ki pages build par bane.`
  ],
  code:{demo:false, src:`// app/blog/[slug]/page.tsx   (cacheComponents: true)
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";

type Post = { slug: string; title: string; body: string };

async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");                       // taazagi yahan se
  const res = await fetch("https://example.com/api/posts");
  if (!res.ok) throw new Error("Posts nahi mile");
  return res.json();
}

// Build par ye saare slug ke pages ban jaayenge (kam se kam ek)
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p>Aa raha hai...</p>}>
      <Article params={params} />
    </Suspense>
  );
}

// npm run build  ->  neeche  /blog/chai, /blog/samosa ... ki list dikhegi`, note:`[[npm run build]] ke output me [[/blog/chai]], [[/blog/samosa]] jaise bane hue pages dikhte hain — saboot ki build par pre-render hua. List ke bahar wala slug request par banta hai; post na mile to [[notFound()]].`},
  mistakes:[
    `**[[generateStaticParams]] ka return shape galat** (sirf slug ki array [[["a","b"]]] lautana). Har item **object** hona chahiye: [[{ slug: "a" }]], aur key **folder ke naam jaisi**.`,
    `[[params]] ko [[<Suspense>]] ke **bahar** await karna (naye slug par blocking route error), ya [[generateStaticParams]] se **khaali array** lautana. Aur lakhon pages build par mat banao — chhoti popular list do, baaki on-demand.`],
  quiz:[
    {q:`[[generateStaticParams]] kya karta hai aur dynamic route ke saath kyun chahiye?`, a:`Build ke waqt **params ki list** deta hai ([[[{ slug: "a" }]]]) taaki Next.js un sab pages ko **pehle se bana** le (static, tez). Bina uske dynamic route request aane par banta hai.`},
    {q:`List me jo slug nahi tha, uski request aaye to kya hoga?`, a:`Cache Components me page **request par** serve hota hai ([[await params]] Suspense ke andar); data na mile to [[notFound()]]. Purane model me [[dynamicParams = false]] ho to seedha **404**.`}],
  recap:`[[generateStaticParams]] build par params ki list deta hai (har item object, folder ke naam jaisi key; kam se kam ek). Bahar wale slug request par bante hain. Badi site me popular build par, baaki on-demand; taazagi [[cacheLife]] se. [[build]] output se pakka karo.`,
  can:[`Dynamic route ke liye [[generateStaticParams]] likh kar build par pages bana sakte ho.`, `Chhoti ya badi site ke hisaab se build par kitne pages banane hain, chun sakte ho.`]},

{ i:7, slug:'nextjs-server-actions', icon:'send', title:'Server Actions — "use server", form actions, mutations without API routes',
  hook:`Restaurant me **order slip** hoti hai. Tum slip bharte ho aur **kitchen ko de dete ho** — beech me waiter ka raasta tumhe nahi dekhna padta. **Server Action** wahi slip hai: ek **server par chalne wala function** jise tum **form se seedha bula sakte ho**. Pehle: [[fetch("/api/notes", { method: "POST" ... })]] likhna, API route banana, JSON badalna, galti sambhalna. Ab: ek function, [[\"use server\"]], aur form ka [[action]]. **Kam code, kam boilerplate.** Par **suraksha tumhari zimmedari** hai.`,
  points:[
    `**Kya hai:** ek **async function** jo **server par chalta hai** par tum use **client se bula sakte ho** (Next.js peeche se HTTP request bhejta hai). Declare: function ke andar [[\"use server\"]] ya **file ke upar** [[\"use server\"]] (sab export kiye function actions).`,
    `**Form se seedha:** [[<form action={createNote}>...</form>]] — submit par [[createNote(formData)]] **server par** chalta hai; [[formData.get("title")]] se field. Bina JavaScript ke bhi chalta hai (**progressive enhancement**) — JS load hone se pehle bhi form kaam karta.`,
    `**Mutation ke baad kya:** data badla to dikhna bhi chahiye. Action ke andar: [[updateTag("notes")]], [[revalidateTag("notes", "max")]] ya [[revalidatePath("/notes")]] (cache hatao) aur/ya [[redirect("/notes")]]. Phir page **naya data** dikhata hai, bina poore reload ke.`,
    `**Validation server par zaroor:** form ke data par **bharosa mat karo** (koi bhi kuch bhej sakta hai). **Zod** se [[schema.safeParse(Object.fromEntries(formData))]]. Galti ho to **error object lautao** (throw nahi) taaki form dikha sake.`,
    `**Form ke hooks (client):** **[[useActionState]]** (React 19) — action ka **nateeja/galti** state me deta hai ([[const [state, formAction] = useActionState(action, initial)]]). **[[useFormStatus]]** — submit button ke andar **pending** dikhane ke liye (button [[form]] ke **andar** ke alag component me ho). **[[useOptimistic]]** — turant UI badlo, galti par wapas. (Pehle [[useFormState]] naam tha — verify.)`,
    `**Client se bulana (form ke bina):** Client Component me [[onClick={() => deleteNote(id)}]] — import kiya hua action function aise bula sakte ho (ya [[startTransition]] me). Par **sirf mutation ke liye**; data **padhne** ke liye Server Component/[[fetch]].`,
    `**SURAKSHA (sabse zaroori):** Server Action ek **public HTTP endpoint** jaisa hai — **koi bhi seedha bula sakta hai.** Isliye **har action ke andar** (1) **kaun hai** (session/auth) jaancho, (2) **ijazat** hai ya nahi (kya ye note isi user ka hai?), (3) **input validate** karo. UI me button chhupa dena **suraksha nahi** hai. **Kabhi apni jaankari par bharosa nahi — server par dobara jaanch.**`,
    `**Server Action vs Route Handler:** **Action** = apne app ke **form/button se mutation** (type-safe, kam code). **Route Handler** ([[route.ts]]) = **bahar ke log/apps** bhi use karein (mobile app, webhook, third-party), ya **GET** jaisa public API. Dono ek project me rakho, kaam ke hisaab se.`,
    `**Sach ki baatein:** Actions **[[POST]]** se chalte hain aur ek ke baad ek **queue** hote hain (ek saath nahi); **bade files/data** ke liye limit hoti hai (config, verify). Action ka return value **serializable** hona chahiye. Aur galti sambhalne ka mukhya tareeka: **error ko value ki tarah lautao**, sirf anokhi galti throw karo ([[error.tsx]] pakdega).`
  ],
  code:{demo:false, src:`// app/notes/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

const schema = z.object({ title: z.string().trim().min(1, "Title zaroori hai").max(80) });

export type FormState = { error?: string; ok?: boolean };

export async function createNote(_prev: FormState, formData: FormData): Promise<FormState> {
  // 1) KAUN HAI? (asli app me session se; yahan naqli)
  // const user = await auth(); if (!user) return { error: "Pehle login karo" };

  // 2) INPUT JAANCHO (server par, hamesha)
  const parsed = schema.safeParse({ title: formData.get("title") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // 3) KAAM (database me save)
  // await prisma.note.create({ data: { title: parsed.data.title, userId: user.id } });

  revalidatePath("/notes");   // list naya dikhe
  return { ok: true };
}

// app/notes/NoteForm.tsx
"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createNote, type FormState } from "./actions";

function Submit() {
  const { pending } = useFormStatus();          // form ke ANDAR ke component me
  return <button disabled={pending}>{pending ? "Save ho raha..." : "Save"}</button>;
}

export default function NoteForm() {
  const [state, formAction] = useActionState<FormState, FormData>(createNote, {});
  return (
    <form action={formAction}>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" required />
      <Submit />
      {state.error && <p role="alert">{state.error}</p>}
      {state.ok && <p role="status">Save ho gaya</p>}
    </form>
  );
}`, note:`Action ke andar **teen kaam**: kaun hai, input theek hai kya, phir kaam. [[useActionState]] se galti form me dikhti hai, [[useFormStatus]] se button ka pending. [[useFormStatus]] [[form]] ke **andar ke** component me hi chalta hai.`},
  mistakes:[
    `Server Action ko **\"sirf mera form bulayega\"** maan lena aur **auth/ijazat/validation na karna.** Action public endpoint jaisa hai — koi bhi seedha bula sakta hai. **Har action ke andar** user, ijazat aur input jaancho.`,
    `[[useFormStatus]] ko **us component me** bulana jisme [[<form>]] khud hai (pending [[false]] hi rehta), ya **Server Component** me [[\"use server\"]] / hooks ki gadbad. [[useFormStatus]] [[form]] ke **andar ke bachche** me; hooks Client Component me.`],
  quiz:[
    {q:`Server Action kya hai aur [[fetch]] + API route se kaise behtar (aur kab nahi)?`, a:`Server par chalne wala function jo form/button se seedha bulaya jaata — API route, JSON, [[fetch]] ka boilerplate nahi, type-safe, JS ke bina bhi chalta. **Bahar ke apps/webhook/public GET** ke liye Route Handler behtar.`},
    {q:`Server Action me suraksha ke liye kya zaroori hai?`, a:`Wo **public endpoint** jaisa hai. Har action me: **kaun hai** (auth), **ijazat** (ye data isi ka hai?), **input validate** (Zod). UI me button chhupana suraksha nahi.`}],
  recap:`Server Action = server par chalne wala [[async]] function ([[\"use server\"]]), form [[action]] se seedha. Baad me [[revalidatePath]]/[[redirect]]. Hooks: [[useActionState]], [[useFormStatus]], [[useOptimistic]]. Server par validation (Zod) + auth + ijazat — wo public endpoint hai. Bahar ke clients ke liye Route Handler.`,
  can:[`Form se [[action]] jod kar server par data save kara sakte ho aur cache refresh kar sakte ho.`, `Action me auth, ijazat aur Zod validation laga kar use surakshit bana sakte ho.`]},
];
