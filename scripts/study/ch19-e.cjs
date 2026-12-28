// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 16-17
module.exports = [
{ i:16, slug:'nextjs-streaming-hydration', icon:'activity', title:'Next.js streaming, Suspense aur hydration errors',
  hook:`Shaadi ki daawat me **sab dishes banne ka intezaar** nahi karate. Salad aur paani **turant**, roti **garam-garam baad me** aati rehti hai. Ye **streaming** hai. Aur socho card par likha tha "hall me 100 kursi", andar jaakar 98 nikli — list aur asliyat me fark. Server ne jo HTML banaya aur browser me React ne jo banaya, **wo mel na khaaye** to yahi **hydration error** hai.`,
  points:[
    `**SSR ka purana atkaav:** sabse dheemi query ke liye **poora page** rukta tha. **Streaming** me server HTML **tukdon** me bhejta hai: jo ready, wo pehle.`,
    `**[[loading.tsx]]:** route folder me rakho; Next.js page ko apne aap [[<Suspense>]] me lapet deta hai. Navigate karte hi skeleton dikhta hai.`,
    `**[[<Suspense>]] chhote hisson par:** [[<Suspense fallback={<p>Orders aa rahe...</p>}><Orders /></Suspense>]]. Har boundary **alag** stream hoti hai; ek dheemi doosri ko nahi rokti.`,
    `**[[await]] neeche le jao:** page me sabse upar [[await]] karoge to poora page rukega. Jis component ko data chahiye, **wahi** [[await]] kare.`,
    `**Skeleton aakaar me mel khaaye**, warna content aate hi layout kood jaata hai (CLS).`,
    `**Galti:** streaming ke dauran throw hua to nazdeeki [[error.tsx]] pakadta hai. Response shuru hone ke baad **status code nahi badalta**.`,
    `**Hydration kya hai:** server ka HTML pehle dikhta hai, phir React use browser me **zinda** karta hai (events jodta hai). Iske liye **pehla client render = server HTML** hona chahiye.`,
    `**Error ke aam kaaran:** render me [[Date.now()]], [[new Date()]], [[Math.random()]]; [[typeof window !== "undefined"]] se alag UI; render me [[localStorage]]; [[toLocaleString()]] (server aur user ka locale/timezone alag); **galat HTML nesting** ([[<p>]] ke andar [[<div>]]); kabhi browser extension.`,
    `**Hal:** (1) browser wali value [[useEffect]] ke baad lagao ya [[useSyncExternalStore]] ka server snapshot do; (2) locale aur [[timeZone]] **fix** karo; (3) HTML theek nest karo; (4) sirf browser me chalne wala widget: Client Component me [[dynamic(() => import("./Chart"), { ssr: false })]].`,
    `**[[suppressHydrationWarning]]:** sirf wahan jahan fark **jaan-boojh kar** hai (jaise ek timestamp). Ye ek level tak hi kaam karta hai aur bug theek nahi karta, sirf chup karata hai.`,
    `**Cache Components ka dhyan:** prerender ke waqt Client Component me bhi current time/random padhne par Next.js [[Suspense]] maangta hai.`,
    `**Accessibility:** fallback me saaf text ya [[role="status"]] do, sirf ghoomta spinner nahi.`],
  code:{demo:false, src:`// app/dashboard/page.tsx  (Server Component)
import { Suspense } from "react";
import { connection } from "next/server";
import Clock from "./Clock";

async function Orders() {
  await connection();                                  // har request par
  await new Promise((ok) => setTimeout(ok, 2000));     // dheema kaam
  return <p>3 naye orders</p>;
}

export default function Dashboard() {
  return (
    <main>
      <h1>Dashboard</h1>                 {/* turant */}
      <Suspense fallback={<p role="status">Orders aa rahe...</p>}>
        <Orders />                       {/* baad me stream */}
      </Suspense>
      <Clock />
    </main>
  );
}

// app/dashboard/Clock.tsx
"use client";
import { useEffect, useState } from "react";

export default function Clock() {
  // GALAT: <p>{new Date().toLocaleTimeString()}</p>  -> hydration mismatch
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString("en-IN")), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>{time ?? "--:--:--"}</p>;     // server aur pehla client render same
}`, note:`Heading aur fallback pehle aate hain, 2 second baad orders. Clock pehle "--:--:--" dikhata hai, phir time. Galat wali line try karke browser console me hydration error dekho.`},
  mistakes:[
    `Page ke sabse upar **saare [[await]]** kar dena aur phir sochna streaming kyun nahi hui. [[await]] ko [[Suspense]] ke andar wale component me le jao.`,
    `Hydration error ko [[suppressHydrationWarning]] ya [[ssr: false]] se **har jagah dabana**. Pehle wajah dhoondo (time, random, window, nesting).`],
  quiz:[
    {q:`[[loading.tsx]] aur [[<Suspense>]] me kya fark?`, a:`[[loading.tsx]] **poore page** segment ka fallback (apne aap Suspense). [[<Suspense>]] se **chhote hisse** ko alag stream karte ho.`},
    {q:`[[new Date()]] render me likhne se hydration error kyun?`, a:`Server aur browser **alag waqt** (aur timezone) par render karte hain, to HTML mel nahi khaata. Value mount ke baad lagao ya server se prop do.`}],
  recap:`Streaming = page tukdon me; [[loading.tsx]] aur [[Suspense]] se boundary. Data wahi await karo jahan chahiye. Hydration error = server aur client ka pehla render alag; wajah theek karo, chhupao mat.`,
  can:[`Dheeme hisse ko [[Suspense]] se stream kar sakte ho.`, `Hydration mismatch ki wajah pehchaan kar theek kar sakte ho.`]},

{ i:17, slug:'cache-components-ppr', icon:'layers', title:'Cache Components aur Partial Prerendering',
  hook:`Akhbaar ka **chhapa hua hissa** raat me hi tayyar ho jaata hai. Par pehle panne par "**aaj ka aapka rashifal**" wala khaana subah aapke naam se bharta hai. Ek hi page: zyadatar **pehle se chhapa**, thoda **maange par**. Next.js me ise **Partial Prerendering (PPR)** kehte hain, aur [[cacheComponents: true]] se ye default tareeka ban jaata hai.`,
  points:[
    `**Purani majboori:** har route ya to **static** ya **dynamic**. Ek [[cookies()]] se poora page dynamic. PPR me faisla **component** ke level par hota hai.`,
    `**Teen tarah ke hisse:** (1) **static** — sirf markup/saada hisaab: apne aap shell me. (2) **cached** — [["use cache"]] wala data: ye bhi shell me. (3) **dynamic** — request par: [[<Suspense>]] ke andar, **stream** hota hai.`,
    `**Static shell:** build par bana HTML jisme static + cached content aur Suspense ke **fallback** hote hain. CDN se turant milta hai; baaki stream hota hai.`,
    `**Chalu:** [[next.config.ts]] me [[cacheComponents: true]] aur [[partialPrefetching: true]]. Naye [[create-next-app]] (16.4+) me on. Next.js team ke mutabik agle major me ye har jagah default hoga.`,
    `**Sakht niyam:** koi uncached data ya request API ([[cookies]], [[headers]], [[searchParams]], unknown [[params]]) **Suspense ke bahar** padha to dev/build me **blocking route** wali error. Teen raaste: **[[Suspense]]**, **[["use cache"]]**, ya jaan-boojh kar opt-out.`,
    `**Time aur random:** [[Date.now()]], [[Math.random()]], [[crypto.randomUUID()]] ko ya to cache karo, ya pehle [[await connection()]] (next/server) aur Suspense.`,
    `**Suspense neeche rakho:** boundary jitni gehri, shell utna bada. Poore page ko ek Suspense me lapetne se shell khaali reh jaata hai.`,
    `**Dynamic routes:** [[generateStaticParams]] me **kam se kam ek** param do. [[dynamicParams]], [[export const dynamic]], [[revalidate]] aur [[runtime]] exports **hata do** — ye is mode me nahi chalte.`,
    `**Navigation par state:** is mode me Next.js pichhle page ko [[<Activity>]] se **chhupa** kar rakhta hai, to wapas aane par form ka likha aur scroll bache rehte hain. Reset chahiye to [[key]] ya cleanup se karo.`,
    `**Purana app migrate:** ek saath nahi karna padta — Next.js ke "Migrating to Cache Components" guide aur dev errors ke saath route-dar-route.`],
  code:{demo:false, src:`// app/shop/page.tsx   (cacheComponents: true)
import { Suspense } from "react";
import { cookies } from "next/headers";
import { cacheLife, cacheTag } from "next/cache";

export default function Shop() {
  return (
    <main>
      <h1>Kirana Store</h1>              {/* 1) static */}
      <Products />                       {/* 2) cached */}
      <Suspense fallback={<p>Cart dekh rahe...</p>}>
        <CartBadge />                    {/* 3) dynamic */}
      </Suspense>
    </main>
  );
}

async function Products() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const items = ["Atta", "Dal", "Chai patti"];      // asli app me DB
  return <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

async function CartBadge() {
  const count = (await cookies()).get("cartCount")?.value ?? "0";
  return <p>Cart: {count}</p>;
}

// npm run build  ->  /shop ke aage  ◐ (Partial Prerender)`, note:`Heading aur products shell me aate hain, cart ki ginti baad me stream hoti hai. [[Suspense]] hata kar build chalao: error batayega ki kaunsa access page ko rok raha hai.`},
  mistakes:[
    `Har error par **poora page** ek [[<Suspense>]] me lapet dena. Boundary sirf us hisse par lagao jo sach me dynamic hai.`,
    `[["use cache"]] ke andar [[cookies()]] padhne ki koshish, ya purane [[export const dynamic]]/[[revalidate]] chhod dena. Request data bahar padho; lifetime [[cacheLife]] se do.`],
  quiz:[
    {q:`PPR me static shell me kya hota hai?`, a:`Static markup, [["use cache"]] wala content aur Suspense ke **fallback**. Dynamic hisse baad me **stream** hote hain.`},
    {q:`Uncached data Suspense ke bahar padha to?`, a:`**Blocking route** error. [[Suspense]] me lapeto, [["use cache"]] lagao, ya soch-samajh kar us route ko opt-out karo.`}],
  recap:`Cache Components = component level par static, cached, dynamic. PPR: shell turant, baaki stream. Uncached cheez Suspense me, cacheable par [["use cache"]]. Route segment configs ki jagah ab yahi.`,
  can:[`Ek page ko static + cached + streaming hisson me baant sakte ho.`, `Blocking route error padh kar sahi hal chun sakte ho.`]},
];
