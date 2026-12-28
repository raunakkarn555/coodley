// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 0-3
module.exports = [
{ i:0, slug:'why-nextjs', icon:'zap', title:'Why Next.js — SSR, SSG, ISR, file routing, API routes, image optimization, SEO',
  hook:`Maan lo tumne ghar par **chai ka masala** banaya. Ab ise **dukaan** me bechna hai. Dukaan ke liye chahiye: packing, label, shelf, billing, delivery. **React sirf masala** hai (UI banata hai). **Next.js poori dukaan** hai: routing, server par pehle se page banana, images chhoti karna, SEO, API — sab ek jagah. Aaj dekhte hain **Next.js kyun aaya**, aur wo kaun si **dikkatein** hatata hai jo tumne Vite + React me mehsoos ki thi.`,
  points:[
    `**Pehle samasya (plain React/Vite ki):** Browser ko **khaali HTML** milta hai ([[<div id="root">]]), phir **JavaScript download → chale → tab** screen banti hai. Isko **CSR (Client-Side Rendering)** kehte hain. Nuksaan: (1) **pehla load dheema** (khaali screen dikhti hai). (2) **SEO kamzor** — Google ko shuru me khaali page dikhta hai. (3) WhatsApp/Twitter ka **link preview** khaali. (4) Routing, data, images sab **khud jodna** padta hai.`,
    `**SSR (Server-Side Rendering):** har request par **server** page ka **poora HTML** banata hai aur bhejta hai. Browser ko **bana-banaya content** milta hai (turant dikhta hai, SEO achha). Phir JavaScript aakar use **jinda (interactive)** karta hai — is step ko **hydration** kehte hain. Kab: **user-wise / roz badalne wala** data (dashboard, feed).`,
    `**SSG (Static Site Generation):** page **build ke waqt ek baar** bana liya jaata hai (sirf HTML file). Request par **bas file bhejo** — sabse tez aur sasta (CDN par). Kab: **kam badalne wala** content (blog, docs, marketing page). Nuksaan: content badle to **dobara build** chahiye.`,
    `**ISR (Incremental Static Regeneration):** SSG + **taazagi.** Page static hai, par har **N second baad** (ya jab tum kaho) **peeche se naya ban jaata** hai. Blog ho aur har ghante naya chahiye — poora rebuild nahi. **Naam me \"incremental\"**: sirf badla hua page dobara banta hai.`,
    `**Next.js kya deta hai (ek jagah):** (1) **File-based routing** — folder banao, route ban gaya. (2) **Server Components** — kuch code sirf server par chale (JS bundle chhota). (3) **Data fetching** seedha component me ([[async/await]]). (4) **API routes / Server Actions** — alag backend ke bina chhota backend. (5) **Image/Font optimization.** (6) **Metadata/SEO API.** (7) **Proxy** (pehle Middleware). (8) **Deploy** (Vercel par ek click; ya Node server/Docker par bhi).`,
    `**Rendering ka chunav, har page par alag:** Next.js me **poora app ek hi tareeka nahi** hota. Home/blog = static; dashboard = dynamic (har request); product = ISR. Ek hi app me **teeno** mil sakte hain. Faisla ye: **\"kya ye content sabke liye ek jaisa hai aur kam badalta hai?\"** haan → static/ISR. **\"User-wise ya har pal badalta?\"** → dynamic.`,
    `**Next.js kab NAHI:** (1) **Bahut chhota/andar ka tool** (admin panel jo login ke peeche hai, SEO ki zaroorat nahi) — Vite + React kaafi hai. (2) **Poori tarah statically hosted app** (sirf GitHub Pages). (3) Team ko server ki jhanjhat nahi chahiye. Next.js ek **framework** hai (niyam tay hain); React ek **library** hai (azaadi). Dono me sahi galat nahi — **zaroorat dekho.**`,
    `**Version ka dhyan:** Next.js tezi se badalta hai. Ye chapter **App Router** (v13+) par hai; **v15 aur v16** ke badlav (jaise [[params]] ka Promise hona, Cache Components, [[proxy.ts]], Turbopack) topics me bataye hain. **Hamesha apne version ke [[nextjs.org/docs]] se milao** — "verify karo" jahan likha hai.`,
    `**Shuru kaise karein:** [[npx create-next-app@latest]] — sawal poochta hai (TypeScript, ESLint, Tailwind, App Router, [[src/]] folder). Phir [[npm run dev]] → [[localhost:3000]]. **Is chapter me TypeScript** ([[.tsx]]) use ho raha hai jaisa tracker me hai; agar abhi TypeScript nahi aata to **Chapter 6** ke baad dobara dekho — seekhne me kuch nahi bigadta, bas type annotations ko abhi ignore karo.`
  ],
  code:{demo:false, src:`// Naya project:  npx create-next-app@latest my-shop
// Phir:           cd my-shop && npm run dev   ->  http://localhost:3000

// app/page.tsx  (ye "/" ka page hai — Server Component, default)
export default function Home() {
  // ye console.log SERVER ke terminal me dikhega, browser me nahi
  console.log("server par chala");
  return (
    <main>
      <h1>Coodley Chai Shop</h1>
      <p>Ye HTML server par ban kar aaya hai.</p>
    </main>
  );
}

// "View page source" (Ctrl+U) kholo: content HTML me MAUJOOD hai.
// Vite+React me wahan sirf <div id="root"></div> milta hai.

// Rendering ka chunav (aage topics me):
//   static   -> build par ek baar (blog, docs)
//   ISR      -> static + har N second par naya
//   dynamic  -> har request par (dashboard)`, note:`Browser me **View page source** kholo: Next.js me content HTML ke andar milta hai, Vite + React me sirf khaali [[<div id="root">]]. Yahi SEO aur tez pehle load ka fark hai.`},
  mistakes:[
    `Sochna ki **Next.js = hamesha SSR**. Asal me **default static** hota hai jahan tak koi dynamic cheez (cookies, har-request data) na ho. Har page ke liye sahi tareeka chuno, sab par ek jaisa nahi.`,
    `Chhote login-wale internal tool ke liye bhi **Next.js laga dena** (SEO ki zaroorat nahi, server ka kharcha aur seekhne ka bojh). Zaroorat dekho: SEO, tez pehla load, server-side kaam chahiye to Next.js; warna Vite + React kaafi.`],
  quiz:[
    {q:`CSR, SSR, SSG aur ISR me kya farak hai? Blog aur dashboard ke liye kaun sa?`, a:`**CSR** browser me banta hai; **SSR** har request par server banata hai; **SSG** build par ek baar; **ISR** static + peeche se N second baad naya. **Blog = SSG/ISR** (kam badalta, sabke liye same). **Dashboard = SSR/dynamic** (user-wise, taaza data).`},
    {q:`Next.js, plain React (Vite) se kaun si dikkatein hal karta hai?`, a:`**Khaali pehla HTML** (SEO, link preview, dheema pehla load), aur routing/data/images/API jaisi cheezein **khud jodna**. Next.js server par HTML banata hai aur routing, optimization, metadata sab saath deta hai.`}],
  recap:`React library hai, Next.js framework. CSR browser me banata hai; SSR har request par; SSG build par; ISR static + taazagi. Next.js: file routing, Server Components, data fetching, API/Actions, images, metadata, proxy. Page-wise rendering chuno. Chhote andar ke tool me zaroori nahi.`,
  can:[`CSR, SSR, SSG, ISR ka farak aur kab kaun sa, ye samjha sakte ho.`, `[[create-next-app]] se project shuru karke page source me server-rendered HTML dikha sakte ho.`]},

{ i:1, slug:'app-router-vs-pages-router', icon:'layers', title:'App Router vs Pages Router — App Router is the future',
  hook:`Ek purani **kirana dukaan** hai (**Pages Router**) — chalti hai, sabko aati hai, par naye tareeke nahi. Aur ek **naya supermarket** (**App Router**) — layouts, server par chalne wale components, streaming, sab naye. Dono **ek hi building** me ho sakte hain. Tumhe **dono ka farak** pata hona chahiye, kyunki **internet par purane tutorial** aur **kaam ke purane projects** Pages Router wale hote hain — par **naya kaam App Router** me hota hai.`,
  points:[
    `**Do folder, do systems:** **[[pages/]]** — purana Pages Router (Next.js 1 se). **[[app/]]** — naya App Router (v13 me aaya, ab **default** aur sikhne wala). Dono ek hi project me **saath** chal sakte hain (migration ke liye); par **ek hi URL dono me** ho to conflict.`,
    `**Routing ka tareeka:** Pages me **har file ek page** ([[pages/about.tsx]] → [[/about]]). App me **har folder ek route**, aur folder ke andar **khaas naam wali files** ([[page.tsx]], [[layout.tsx]], ...). Sirf [[page.tsx]] wala folder **public route** banta hai — baaki files (components, helpers) wahi rakh sakte ho bina route bane.`,
    `**Layouts:** Pages me **[[_app.tsx]]** (ek hi global) aur har page me khud layout lagana. App me **nested layouts** built-in: [[layout.tsx]] har folder me, **navigate karne par layout dobara nahi banta** (state bachti hai) — wahi vichaar jo React Router ke [[Outlet]] me dekha.`,
    `**Components ka model:** Pages me **sab components client par** (hydrate hote). App me **default Server Component** (browser ko JS nahi jaata), aur jahan interactivity chahiye wahan [[\"use client\"]]. **Ye sabse bada farak hai** (agle topics).`,
    `**Data fetching:** Pages me **[[getServerSideProps]]**, **[[getStaticProps]]**, **[[getStaticPaths]]** (page ke bahar alag functions). App me **component ke andar seedha [[async/await]]**; static/dynamic kaise ho — [[fetch]] options aur route config se. **Kam concepts, zyada seedha.**`,
    `**API:** Pages me [[pages/api/hello.ts]] ([[req, res]] Node style). App me **Route Handlers** ([[app/api/hello/route.ts]], Web standard [[Request]]/[[Response]]) aur **Server Actions** (forms ke liye).`,
    `**Naye features sirf App Router me:** Server Components, **streaming** ([[loading.tsx]], Suspense), **nested layouts**, **Server Actions**, naya **Metadata API**, parallel/intercepting routes. Isliye \"App Router future hai.\" **Pages Router band nahi hua** — purane projects wahi chalte rahenge aur support milta hai (verify: dastavez).`,
    `**Migration ka tareeka:** badhne wala (incremental) — ek-ek route [[pages/]] se [[app/]] me le jao. **Dhyan:** [[next/router]] ([[useRouter]] purana) **sirf [[pages/]] me**; [[app/]] me [[next/navigation]] ([[useRouter, usePathname, useSearchParams]]) use hota hai. Ye **sabse aam galti** hai.`,
    `**Tutorial kaise padhein:** agar code me [[getServerSideProps]], [[_app.tsx]], [[next/router]] dikhe — **purana Pages Router** hai. Agar [[app/]], [[page.tsx]], [[\"use client\"]], [[async function Page()]] dikhe — **App Router.** Naya seekhne wale ko **App Router** pakadna chahiye, par **purana code padhna** aana chahiye (naukri me milega).`
  ],
  code:{demo:false, src:`// ===== PURANA: Pages Router =====
// pages/blog/[slug].tsx
import type { GetStaticProps } from "next";
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const post = await getPost(params!.slug as string);
  return { props: { post }, revalidate: 3600 };
};
export default function BlogPost({ post }: { post: { title: string } }) {
  return <h1>{post.title}</h1>;
}

// ===== NAYA: App Router =====
// app/blog/[slug]/page.tsx   (v15: params ek Promise hai)
import { Suspense } from "react";
import { cacheLife } from "next/cache";

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CachedPost slug={slug} />;
}
async function CachedPost({ slug }: { slug: string }) {
  "use cache";
  cacheLife("hours");                 // purane revalidate: 3600 ki jagah
  const post = await getPost(slug);
  return <h1>{post.title}</h1>;
}
export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<p>Aa raha hai...</p>}><Article params={params} /></Suspense>;
}

// Router hook: app/ me  "next/navigation"  (purana "next/router" nahi)
// "use client"
// import { useRouter, usePathname } from "next/navigation";`, note:`Dono me wahi page hai, par App Router me **data function alag nahi** — component khud [[async]] hai. v15 se [[params]] ek **Promise** hai, isliye [[await params]].`},
  mistakes:[
    `App Router ([[app/]]) me **[[next/router]]** import karna. Wo sirf [[pages/]] ke liye hai; [[app/]] me [[next/navigation]] se [[useRouter]], [[usePathname]], [[useSearchParams]] lo. Galat import par error aata hai.`,
    `Purane tutorial ka **[[getServerSideProps]] [[app/]] me** likhna. App Router me ye **kaam nahi karta**; component ke andar seedha [[await fetch(...)]] karo. Tutorial ka **tareeka (Pages ya App)** pehle pehchano.`],
  quiz:[
    {q:`Pages Router aur App Router ke 3 bade farak batao.`, a:`(1) **Routing:** file = page vs folder + [[page.tsx]]. (2) **Components:** sab client vs **default Server Component**. (3) **Data:** [[getServerSideProps]] jaise alag functions vs component me seedha [[async/await]]. Aur nested layouts, streaming, Server Actions sirf App Router me.`},
    {q:`Router hook [[useRouter]] kahan se import hota hai app/ aur pages/ me?`, a:`[[app/]] me [[next/navigation]], [[pages/]] me [[next/router]]. Alag hain — galat jagah se import karne par error.`}],
  recap:`[[pages/]] purana, [[app/]] naya aur sikhne wala; dono saath chal sakte hain. App me folder = route, nested layouts, default Server Components, seedha async data, Route Handlers, Server Actions. Hook import [[next/navigation]]. Tutorial pehchano: [[getServerSideProps]] = purana. Migration ek-ek route.`,
  can:[`Pages aur App Router ke code ko dekh kar pehchan sakte ho aur farak bata sakte ho.`, `[[next/navigation]] vs [[next/router]] ki galti pehchan kar theek kar sakte ho.`]},

{ i:2, slug:'nextjs-file-routing', icon:'branch', title:'File routing — page.tsx, layout.tsx, loading.tsx, error.tsx, not-found.tsx, route.ts',
  hook:`Society ke **flat number** socho: **Tower B → 3rd floor → Flat 302**. Kaun sa gate, kaun sa lift, kaun sa darwaza — **raasta khud ek folder jaisa** hai. Next.js me bhi **folder ka raasta hi URL** hai: [[app/blog/chai/page.tsx]] → [[/blog/chai]]. Aur har folder me **khaas naam wali files** ek-ek kaam karti hain: page dikhao, dhaancha lagao, loading dikhao, galti sambhalo, 404 dikhao. Ye **naam yaad rakhna hi poora routing hai.**`,
  points:[
    `**Folder = route segment:** [[app/dashboard/settings/page.tsx]] → [[/dashboard/settings]]. [[app]] ke andar **sirf folder ka naam URL banta hai**; file ka naam nahi. Bina [[page.tsx]] ke folder **route nahi** (jaise [[components]] folder URL nahi banta).`,
    `**[[page.tsx]]:** us route ka **UI.** Zaroori: **default export** ek component. Ek folder me ek hi [[page.tsx]]. Ye **public** banata hai us raaste ko.`,
    `**[[layout.tsx]]:** **dhaancha** jo us folder aur uske **andar ke sab routes** ko lapetta hai ([[children]] prop leta hai). **Root layout** ([[app/layout.tsx]]) **zaroori** hai aur usme [[<html>]] aur [[<body>]] hote hain. Navigate karne par layout **dobara nahi banta** (state/scroll bachta). Nested: [[app/dashboard/layout.tsx]] sirf dashboard ke andar.`,
    `**[[template.tsx]]:** layout jaisa, par **har navigation par naya instance** (state mit jaati hai) — jab har page par animation/effect dobara chahiye. Kam use hota hai.`,
    `**[[loading.tsx]]:** route load hote waqt **turant dikhne wala UI** (skeleton/spinner). Andar se ye [[page]] ko **[[Suspense]]** me lapetta hai — **streaming** se pehle shell turant, baad me content aata hai. Bahut kaam ka: data wala page dheema ho to bhi **khaali nahi lagta**.`,
    `**[[error.tsx]]:** us route me **galti** (render/data) hui to **fallback UI** — React ke **Error Boundary** par bana hai, isliye **[[\"use client\"]] zaroori** hai; [[error]] aur [[reset]] (dobara koshish) props milte hain. Layout par asar nahi (bahar ka layout chalta rehta).`,
    `**[[not-found.tsx]]:** **404** ka UI. [[notFound()]] ([[next/navigation]]) bulane par ye dikhta hai — jaise [[/blog/xyz]] par post na mile. Root par [[app/not-found.tsx]] anjaan URL ke liye.`,
    `**Dynamic segments:** @@[slug]@@ folder → [[/blog/anything]] ([[params.slug]]). **Catch-all** @@[...slug]@@ → [[/docs/a/b/c]] (array). **Route groups** [[(marketing)]] — bracket me naam **URL me nahi aata**, sirf organize/alag layout ke liye. **Private folder** [[_utils]] — underscore se route nahi banta.`,
    `**[[route.ts]]:** **API endpoint** ([[GET, POST...]] export). **Ek folder me [[page.tsx]] aur [[route.ts]] saath nahi** (same URL conflict). Alag [[app/api/...]] me rakho. (Pura topic aage.)`,
    `**Link aur navigation:** [[import Link from "next/link"]] — [[<Link href="/blog">]] (client-side navigation + **prefetch**: viewport me aate hi page peeche se laa leta hai, isliye click par tez). Code se: [[useRouter().push]] ([[next/navigation]], client component me) ya server par [[redirect("/x")]].`
  ],
  code:{demo:false, src:`// app/
//   layout.tsx            <- root layout (html + body) ZAROORI
//   page.tsx              -> /
//   not-found.tsx         -> anjaan URL
//   blog/
//     layout.tsx          <- sirf /blog/* ke liye
//     loading.tsx         <- data aane tak skeleton
//     error.tsx           <- galti par fallback
//     page.tsx            -> /blog
//     [slug]/page.tsx     -> /blog/chai
//   (shop)/cart/page.tsx  -> /cart   ((shop) URL me nahi)

// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <nav>Coodley</nav>
        {children}
      </body>
    </html>
  );
}

// app/blog/error.tsx   (Client Component hona ZAROORI)
"use client";
export default function BlogError(
  { error, reset }: { error: Error; reset: () => void }
) {
  return (
    <div role="alert">
      <p>Kuch galat hua.</p>
      <button onClick={() => reset()}>Dobara koshish</button>
    </div>
  );
}

// app/blog/loading.tsx
export default function Loading() { return <p>Aa raha hai...</p>; }

// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
export default async function Post(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = await getPost(slug);   // tumhara function
  if (!post) notFound();              // -> not-found.tsx
  return <h1>{post.title}</h1>;
}`, note:`Ek folder me ye khaas naam (page, layout, loading, error, not-found) apne-apne kaam ke liye hain. [[error.tsx]] me [[\"use client\"]] zaroori hai kyunki Error Boundary client par chalta hai.`},
  mistakes:[
    `**[[page.tsx]] ka naam badalna** ([[Page.tsx]], [[index.tsx]]) ya [[error.tsx]] me **[[\"use client\"]] bhoolna**. Naam **ekdum waise hi** hone chahiye (chhota akshar), aur [[error.tsx]] hamesha Client Component hota hai.`,
    `**Root layout me [[<html>]]/[[<body>]] na dena**, ya @@[slug]@@ me [[params]] ko v15 me **bina [[await]]** use karna. Root layout zaroori hai; v15 me [[params]] Promise hai (verify apne version me).`],
  quiz:[
    {q:`[[page.tsx]], [[layout.tsx]], [[loading.tsx]], [[error.tsx]], [[not-found.tsx]] — har ka kaam ek line me.`, a:`**page** = route ka UI; **layout** = dhaancha jo navigate par bachta; **loading** = data aane tak turant UI (Suspense); **error** = galti ka fallback (Client Component, [[reset]] ke saath); **not-found** = 404 ([[notFound()]] ya anjaan URL).`},
    {q:`[[(shop)]] aur [[_utils]] jaise folder naam ka kya matlab?`, a:`**[[(shop)]]** route group — URL me nahi aata, sirf organize ya alag layout ke liye. **[[_utils]]** private folder — underscore se **route nahi** banta.`}],
  recap:`Folder = route; khaas files: [[page]] (UI), [[layout]] (dhaancha, root me html/body), [[template]], [[loading]] (Suspense), [[error]] (client, reset), [[not-found]] ([[notFound()]]), [[route]] (API). @@[slug]@@, @@[...slug]@@, [[(group)]], [[_private]]. Navigate: [[next/link]] + prefetch, [[redirect]].`,
  can:[`Folder structure se bata sakte ho ki kaun sa URL banega aur kaun sa layout lagega.`, `Ek route me [[loading.tsx]], [[error.tsx]] aur [[not-found.tsx]] sahi tarah laga sakte ho.`]},

{ i:3, slug:'server-vs-client-components', icon:'cpu', title:'Server Components vs Client Components — default is server, "use client" opts in',
  hook:`Restaurant socho. **Kitchen** (server) me kaam hota hai: sabzi kaatna, pakana, gas, fridge. Customer ko **plate** (browser) milti hai. Customer ko **poori kitchen nahi bhejte** — sirf **tayyar khana.** **Server Component** wo kaam hai jo **kitchen me** hota hai (database, secret keys, bhaari kaam) aur browser ko **sirf nateeja** jaata hai. **Client Component** wo hai jo **plate par** customer ke saath chalta hai (button dabana, type karna). Aaj ka sawal: **kaun sa kaam kahan?**`,
  points:[
    `**Default = Server Component.** App Router me har component **server par** chalta hai jab tak tum [[\"use client\"]] na likho. Server par ek baar render hota hai, **uska JavaScript browser ko nahi jaata** — **bundle chhota**, load tez. Isme **seedha database/file/secret** use kar sakte ho.`,
    `**Server Component kya kar sakta hai:** [[async/await]] se data lana, database/ORM bulana, **secret keys** (API key, [[process.env.SECRET]]) use karna, bhaari library (markdown parser) bina bundle badhaye. **Kya NAHI kar sakta:** [[useState]], [[useEffect]], [[onClick]] jaise **event handlers**, browser APIs ([[window]], [[localStorage]]), aur wo hooks jo state/effect chahte hain.`,
    `**Client Component:** file ke **sabse upar** [[\"use client\"]] likho. Ab ye (aur jo ise import kare) **browser me bhi** chalega: [[useState]], [[useEffect]], events, browser APIs sab chalenge. **Phir bhi server par pehle HTML ban jaata** hai (SSR) aur browser me hydrate hota hai.`,
    `**[[\"use client\"]] ek SEEMA (boundary) hai:** isse **us file aur uske import kiye gaye saare** components client ke ho jaate hain. Isliye **sirf zaroorat wali chhoti jagah** par lagao — poore page par nahi. Jaise: poora page server, sirf **LikeButton** client.`,
    `**Server ko Client ke andar kaise:** Client Component **Server Component ko import nahi kar sakta**, par **[[children]]/props ke roop me** le sakta hai. Jaise [[<ClientModal><ServerContent /></ClientModal>]] — [[ServerContent]] server par ban kar [[children]] ke roop me jaata hai. Ye pattern **bundle chhota** rakhta hai.`,
    `**Props ki shart:** Server se Client ko jo props jaate hain wo **serializable** hone chahiye (string, number, array, object, Date, ...). **Function nahi** ja sakta (Server Action ko chhodkar). Isliye \"server se [[onClick]] function client ko\" **nahi** chalega.`,
    `**Faisla ka tareeka:** Pehle **server** me likho. Jab ye cheezein chahiye tab **chhote hisse** ko client banao: (1) [[useState]]/[[useReducer]]/[[useEffect]]; (2) [[onClick]], [[onChange]], form events; (3) browser API ([[window]], [[localStorage]], geolocation); (4) client-only library (chart, map); (5) **Context Provider** (client hota hai).`,
    `**Context Provider ka pattern:** [[createContext]] client me chalta hai. Isliye [[ThemeProvider]] ek **alag [[\"use client\"]] file** me banao, aur [[layout.tsx]] (server) me [[<ThemeProvider>{children}</ThemeProvider>]] lagao. [[children]] phir bhi server component rahte hain.`,
    `**Secret leak ka khatra:** server ka kaam client me gaya to **secret browser tak** pahunch sakta hai. Bachav: sirf [[NEXT_PUBLIC_]] wale env client ko jaate hain; baaki nahi. Aur [[import \"server-only\"]] package server file me daalo — galti se client me import hua to **build fail** ho jaayega.`,
    `**Aur dhyan:** Server Component me [[console.log]] **terminal** me aata hai. Client Component ka [[console.log]] **browser** me (aur pehle render par terminal me bhi). Ye farak **debug** me bahut kaam aata hai.`
  ],
  code:{demo:false, src:`// app/products/page.tsx   (Server Component — koi "use client" nahi)
import LikeButton from "./LikeButton";

type Product = { id: number; title: string; price: number };

export default async function Products() {
  // Server par seedha fetch (browser me ye code jaata hi nahi)
  const res = await fetch("https://dummyjson.com/products?limit=5");
  const data: { products: Product[] } = await res.json();

  return (
    <ul>
      {data.products.map((p) => (
        <li key={p.id}>
          {p.title} — Rs {p.price}
          {/* sirf chhota interactive hissa client hai */}
          <LikeButton />
        </li>
      ))}
    </ul>
  );
}

// app/products/LikeButton.tsx   (Client Component)
"use client";
import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)} aria-pressed={liked}>
      {liked ? "Pasand" : "Pasand karo"}
    </button>
  );
}

// Context Provider pattern:
// app/Providers.tsx  ->  "use client"; export function Providers({children}){...}
// app/layout.tsx     ->  <Providers>{children}</Providers>   (layout server hi rahega)`, note:`[[Products]] server par chalta hai (data wahin laaya). Sirf [[LikeButton]] client hai kyunki usme [[useState]] aur [[onClick]] hai. Browser ka JavaScript sirf us chhote button ka hai.`},
  mistakes:[
    `Poore page ke upar **[[\"use client\"]] laga dena** (error se bachne ke liye). Isse server ke fayde (chhota bundle, seedha data, secret) chale jaate hain. **Sirf wahi chhota component** client banao jisme [[useState]]/events hain.`,
    `Server Component me **[[useState]]/[[onClick]]** likhna ya Server se Client ko **function prop** bhejna. Dono error dete hain — interactivity wala hissa alag [[\"use client\"]] file me, aur props serializable rakho.`],
  quiz:[
    {q:`Server Component aur Client Component me kya farak hai? Default kaun sa?`, a:`**Default Server Component** hai: server par chalta hai, JS browser ko nahi jaata, seedha database/secret use kar sakta hai, par [[useState]]/events nahi. **Client Component** ([[\"use client\"]]): browser me bhi chalta hai, hooks/events/browser APIs chalte hain.`},
    {q:`[[\"use client\"]] ko chhote se chhote hisse par kyun lagana chahiye?`, a:`Ye ek **seema** hai — us file aur uske import kiye sab components client ke ho jaate hain. Poore page par lagane se bundle bada ho jaata aur server ke fayde jaate hain. Chhota interactive hissa alag karo.`}],
  recap:`Default Server Component (seedha data, secret, chhota bundle; hooks/events nahi). [[\"use client\"]] = client seema (hooks, events, browser API); chhote hisse par lagao. Server ko Client me [[children]] se do. Props serializable. Provider alag client file me. Secret ke liye [[server-only]] aur [[NEXT_PUBLIC_]] ka dhyan.`,
  can:[`Kisi UI ko Server aur Client hisson me bant kar sahi jagah [[\"use client\"]] laga sakte ho.`, `[[children]] pattern aur Provider pattern se bina poora page client banaye interactivity de sakte ho.`]},
];
