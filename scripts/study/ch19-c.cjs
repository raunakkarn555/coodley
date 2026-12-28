// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 8-11
module.exports = [
{ i:8, slug:'nextjs-route-handlers', icon:'swap', title:'API Routes — app/api/route.ts — export GET, POST, PUT, DELETE handlers',
  hook:`Dukaan ke **counter** par do tarah ke log aate hain: **andar ke grahak** (jo form bharte, slip dete — Server Action) aur **bahar ke supplier / delivery boy / doosri dukaan** (jo apne tareeke se saman maangte hain). Bahar walon ke liye **ek khidki** chahiye jiska **tay format** ho: \"GET se list lo, POST se naya do.\" Wahi khidki **Route Handler** hai: [[app/api/notes/route.ts]] me [[GET]], [[POST]] function likho — Next.js use **web address** bana deta hai. Isse tum **chhota backend** apne frontend ke saath hi bana lete ho.`,
  points:[
    `**Kya hai:** [[route.ts]] file jisme **HTTP method ke naam ke functions** export hote hain: [[GET]], [[POST]], [[PUT]], [[PATCH]], [[DELETE]] (aur [[HEAD]], [[OPTIONS]]). Folder ka raasta URL: [[app/api/notes/route.ts]] → [[/api/notes]]. (Pages Router ka [[pages/api]] purana hai — **App Router me [[route.ts]].**)`,
    `**Web standard [[Request]]/[[Response]]:** handler [[Request]] leta hai aur [[Response]] lautata hai (Node ke [[req, res]] nahi). **[[Response.json(data)]]** ya [[NextResponse.json(data, { status: 201 })]]. Jo browser/Node [[fetch]] me jaante ho wahi API — naya kuch nahi.`,
    `**Padhna:** body: [[await request.json()]]. Query: [[new URL(request.url).searchParams.get("q")]] (ya [[request.nextUrl.searchParams]]). Header: [[request.headers.get("authorization")]]. Cookie: [[cookies()]] ([[next/headers]]; v15 me [[await cookies()]]).`,
    `**Dynamic route:** [[app/api/notes/[id]/route.ts]] → [[/api/notes/5]]. Handler ka doosra argument [[{ params }]] — v15 me **Promise**: [[const { id } = await params]]. Alag-alag [[GET (ek note)]], [[PUT]], [[DELETE]] ek hi file me.`,
    `**Status code sahi do:** [[200]] theek, [[201]] ban gaya, [[204]] kuch lautana nahi, [[400]] input galat, [[401]] login nahi, [[403]] ijazat nahi, [[404]] mila nahi, [[500]] server ki galti. Galat code se client ko pata nahi chalta kya hua — **achhe API ki pehchaan** sahi code + saaf error message ([[{ error: "..." }]]).`,
    `**Validate aur suraksha:** body par bharosa mat karo — **Zod** se [[safeParse]]; fail par [[400]]. Auth (kaun hai) aur ijazat (kya ye isi ka hai) **har handler me**. **Public** endpoint jaisa soch kar likho; secrets ([[process.env]]) response me mat bhejna.`,
    `**Caching:** Cache Components me [[GET]] handler bhi **page wale niyam** par chalta hai: saada static jawab build par ban sakta hai; request ya uncached data ho to **request par**. Database ke jawab ko cache karna ho to alag helper me [["use cache"]] + [[cacheLife]] (handler ke andar seedha nahi likhte). [[export const revalidate]]/[[dynamic]] yahan **nahi** chalte.`,
    `**Handler vs Server Action — kab kaun:** **apne form/button** se mutation → **Server Action** (kam code). **Bahar ke clients** (mobile app, third-party, webhook jaise Stripe), **public GET/JSON API**, ya **file download/stream** → **Route Handler.** Dono ek hi kaam ke liye mat likho.`,
    `**Page aur route ek jagah nahi:** ek folder me [[page.tsx]] aur [[route.ts]] **saath nahi** (same URL). API ko [[app/api/...]] me rakho. Server Component ko apne hi [[route.ts]] ko [[fetch]] **mat** karo — seedha function bulao (extra network hop bekaar).`,
    `**CORS aur webhook:** doosre origin se bulane par **CORS** headers chahiye (OPTIONS handler). **Webhook** (Stripe) me **signature jaancho** ([[request.text()]] raw body se) — bina jaanche kisi par bharosa nahi.`
  ],
  code:{demo:false, src:`// app/api/notes/route.ts   ->  /api/notes
import { NextResponse } from "next/server";
import { z } from "zod";

type Note = { id: number; title: string };
let notes: Note[] = [{ id: 1, title: "Pehla note" }];   // naqli "database"

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.toLowerCase() ?? "";
  const list = notes.filter((n) => n.title.toLowerCase().includes(q));
  return NextResponse.json(list);                          // 200
}

const schema = z.object({ title: z.string().trim().min(1).max(80) });

export async function POST(request: Request) {
  // kaun hai? (asli app me session jaancho)
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "JSON galat" }, { status: 400 }); }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }
  const note = { id: Date.now(), title: parsed.data.title };
  notes = [...notes, note];
  return NextResponse.json(note, { status: 201 });         // ban gaya
}

// app/api/notes/[id]/route.ts   ->  /api/notes/5
// export async function DELETE(
//   _req: Request, { params }: { params: Promise<{ id: string }> }
// ) {
//   const { id } = await params;
//   notes = notes.filter((n) => n.id !== Number(id));
//   return new Response(null, { status: 204 });
// }

// Test:  curl -X POST localhost:3000/api/notes -H "Content-Type: application/json" -d '{"title":"Doodh lao"}'`, note:`Sahi status code ([[201]], [[400]], [[204]]) aur Zod se input jaanch — yahi achhe API ki neev. Upar ka [[notes]] array sirf demo hai; asli app me database aata hai (Prisma wale topic me).`},
  mistakes:[
    `**Input par bharosa karke seedha save karna** (validate nahi) aur **galat status code** (hamesha [[200]], error bhi). Zod se jaanch karo aur [[400]]/[[401]]/[[404]] sahi do, taaki client samjhe.`,
    `**Apne hi app ke Server Component se apne [[route.ts]] ko [[fetch]]** karna, ya [[page.tsx]] aur [[route.ts]] ek folder me rakhna. Server par seedha function bulao; API ko alag [[api/]] me rakho.`],
  quiz:[
    {q:`Route Handler kya hai aur Server Action se kab alag chunein?`, a:`[[route.ts]] me [[GET]]/[[POST]] jaise functions jo [[Request]] leke [[Response]] dete hain (web standard). **Bahar ke clients, webhook, public API, file/stream** ke liye Handler; **apne form/button ki mutation** ke liye Server Action.`},
    {q:`Ek achhe API response me kya hona chahiye?`, a:`**Sahi status code** ([[201]] ban gaya, [[400]] input galat, [[401]]/[[403]], [[404]], [[500]]), **saaf error message**, validated input (Zod), aur auth/ijazat ki jaanch. Secrets response me nahi.`}],
  recap:`[[route.ts]] me [[GET/POST/PUT/PATCH/DELETE]] export; [[Request]]/[[Response]] ([[NextResponse.json]]). Body/query/header/cookie padho. Dynamic [[[id]]] ([[await params]]). Sahi status code, Zod validation, auth. v15 me [[GET]] default cache nahi. Handler = bahar ke clients/webhook; apne form ke liye Server Action. Page aur route ek folder me nahi.`,
  can:[`[[route.ts]] me [[GET]] aur [[POST]] handler likh kar [[curl]] se test kar sakte ho (sahi status code ke saath).`, `Handler vs Server Action me sahi chunav kar sakte ho aur Zod se input jaanch laga sakte ho.`]},

{ i:9, slug:'nextjs-image-component', icon:'image', title:'Next.js Image component — automatic optimization, lazy loading, blur placeholder',
  hook:`Shaadi ki **photo** socho — original **25 MB**. WhatsApp par bhejoge to **chhoti (compress)** ho jaati hai — teen second me khul jaati hai. **Website par bhi yahi chahiye:** phone par chhoti, laptop par badi, aur jo **abhi screen par nahi** use baad me. Ye sab haath se karna **mushkil** hai. **[[next/image]]** ye sab **khud** karta hai: sahi size, naya format (WebP/AVIF), **lazy loading**, aur **jagah pehle se rokta** hai taaki page **hilta** nahi. Isliye **raw [[<img>]] ki jagah [[<Image>]].**`,
  points:[
    `**Image kyun bhaari bhoot hai:** page ka **sabse bada hissa** aksar images hoti hain. Badi image = **dheema load**, mobile data kharch, aur **Core Web Vitals** (LCP, CLS) kharab (Google ranking par asar). Optimization ka matlab: **sahi size + sahi format + sahi samay par.**`,
    `**Basic:** [[import Image from "next/image"]]; [[<Image src="/chai.jpg" alt="Adrak chai" width={600} height={400} />]]. [[src]] [[public/]] folder ki file ya URL; **[[alt]] zaroori** (a11y); **[[width]] aur [[height]]** (asli ratio) — in se browser **pehle se jagah rok leta** hai, isliye image aane par layout **kood** nahi jaata (**CLS = 0**).`,
    `**Next.js peeche se kya karta hai:** (1) **Chhoti karta** — device ki screen ke hisaab se alag-alag size banata ([[srcset]]). (2) **Naya format** — browser sahe to **WebP/AVIF** (JPEG se kaafi halka). (3) **Cache** karta (dobara nahi banata). (4) **Lazy loading default** — image tab load jab screen ke paas aaye.`,
    `**Local image import:** [[import chai from "./chai.jpg"]]; [[<Image src={chai} alt="..." />]] — **width/height khud** pata chal jaata (build par). **Blur placeholder** bhi aasaan: [[placeholder="blur"]] (local image me [[blurDataURL]] khud banta; remote me khud dena padta).`,
    `**Remote image ki ijazat:** bahar ke URL ([[https://cdn.example.com/x.jpg]]) ke liye **config me domain batao**: [[next.config.js]] → [[images.remotePatterns]] ([[protocol, hostname, pathname]]). Bina uske error — ye **suraksha** hai (koi bhi URL se tumhara server image na banwaye). Purana [[domains]] ab chhod do (verify).`,
    `**Responsive: [[sizes]] aur [[fill]]:** jab image **container ke hisaab se** badi-chhoti ho: [[fill]] prop (parent [[position: relative]] aur size wala) + [[style={{ objectFit: "cover" }}]]. Saath me **[[sizes]]** do: [[sizes="(max-width: 768px) 100vw, 50vw"]] — browser ko batata hai ki image kitni chaudi dikhegi, to **sahi size ki file** utaarta hai (**bahut zaroori, bhoolne par badi file jaati**).`,
    `**[[priority]] — sabse upar wali image:** **LCP image** (hero/banner jo pehle dikhti) par [[priority]] lagao (**lazy nahi, turant load**). Baaki sab par nahi. (Naye version me [[preload]]/[[fetchPriority]] jaise options — verify.) **Har image par priority = faayda khatam.**`,
    `**Quality aur format:** [[quality={75}]] default; kam karne se file chhoti. Photos ke liye theek, **logo/text wali** image me [[SVG]] ya [[quality]] zyada. **SVG/GIF** aksar optimize nahi hoti (as-is) — SVG ke liye seedha [[<img>]] ya [[unoptimized]].`,
    `**Kab raw [[<img>]]:** chhota icon/SVG, ya bahut chhoti/ek hi size ki image. **Zyadatar jagah [[<Image>]]**, khaaskar user ki upload ki hui ya badi photos. **Aur [[alt]]** hamesha: arth wali image me batao kya hai; sirf sajaavat ki me [[alt=""]].`,
    `**Server kharcha:** Vercel jaise host par image optimization ka **usage/kharcha** hota hai; apne server par Node ko ye kaam karna padta (CPU). Bahut badi site me **CDN/alag image service** soch sakte ho. **Seekhne ke liye** default theek hai.`
  ],
  code:{demo:false, src:`// next.config.js — bahar ke URL ki ijazat
module.exports = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dummyjson.com", pathname: "/**" },
    ],
  },
};

// app/page.tsx
import Image from "next/image";
import hero from "./hero.jpg";          // local: size khud pata chalta

export default function Home() {
  return (
    <main>
      {/* 1) Hero (LCP): priority + blur */}
      <Image src={hero} alt="Chai ki garam pyali" priority placeholder="blur" />

      {/* 2) Fixed size remote image */}
      <Image
        src="https://cdn.dummyjson.com/product-images/1/thumbnail.webp"
        alt="Product ka thumbnail"
        width={200}
        height={200}
      />

      {/* 3) Container ke hisaab se (fill + sizes) */}
      <div style={{ position: "relative", width: "100%", height: 300 }}>
        <Image
          src={hero}
          alt="Chai ka banner"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      </div>
    </main>
  );
}

// DevTools -> Network -> Img: format webp/avif aur chhoti file dikhegi.`, note:`Network tab me dekho: [[<Image>]] ne bhaari JPEG ko chhoti WebP/AVIF me badal diya aur [[sizes]] ke hisaab se sahi size bheji. [[priority]] sirf hero image par.`},
  mistakes:[
    `[[fill]] use karke **[[sizes]] na dena** (browser sabse badi file utaarta) ya [[width]]/[[height]] na dena (layout kood jaata, error). Hamesha ya to [[width]]+[[height]] do, ya [[fill]] + parent [[position: relative]] + [[sizes]].`,
    `**Har image par [[priority]]** laga dena (lazy loading ka fayda khatam) aur remote domain [[remotePatterns]] me **na jodna** (error). [[priority]] sirf sabse upar wali LCP image par; bahar ke URL config me.`],
  quiz:[
    {q:`[[next/image]] raw [[<img>]] se kaise behtar hai?`, a:`Automatic **sahi size** ([[srcset]]), **naya format** (WebP/AVIF), **lazy loading**, cache, aur [[width]]/[[height]] se **jagah pehle se** (CLS nahi). [[placeholder="blur"]] aur [[priority]] bhi.`},
    {q:`[[sizes]] aur [[priority]] kab dete hain?`, a:`**[[sizes]]** jab image container/viewport ke hisaab se badi-chhoti ho ([[fill]]/responsive) — browser sahi file utaare. **[[priority]]** sirf sabse upar dikhne wali (LCP/hero) image par, turant load ke liye.`}],
  recap:`[[<Image>]]: [[src]], [[alt]], [[width]]+[[height]] (ya [[fill]] + [[sizes]]); auto resize/format/lazy/cache; [[placeholder="blur"]]; [[priority]] sirf hero par. Remote URL [[remotePatterns]] me. [[alt]] zaroori. Chhote SVG/icon me raw [[<img>]] chalega.`,
  can:[`[[<Image>]] ko [[width]]/[[height]] ya [[fill]] + [[sizes]] ke saath sahi laga sakte ho.`, `Remote image ke liye [[remotePatterns]] aur hero par [[priority]]/blur laga sakte ho.`]},

{ i:10, slug:'nextjs-metadata-api', icon:'tag', title:'Metadata API — generateMetadata, static metadata, Open Graph',
  hook:`Kitaab ka **cover aur peeche ka blurb** socho. Dukaan me log pehle **cover** dekhte hain, andar baad me. Website ka cover hai: **title (tab ka naam), description (Google ke neeche ki 2 line), aur share karne par dikhne wala card (image + title)**. Ye sab [[<head>]] ke **meta tags** me hota hai. Next.js me tum [[<head>]] haath se nahi likhte — **Metadata API** se likhte ho: ek object, ya ek function. SEO aur **WhatsApp/Twitter preview** dono isi se.`,
  points:[
    `**Metadata kya hai:** [[<title>]], [[<meta name="description">]], **Open Graph** ([[og:title]], [[og:image]]) — link share par preview card, **Twitter card**, [[canonical]] (asli URL), [[robots]] (index karo ya nahi), [[icons]] (favicon), [[viewport]]/[[themeColor]]. Search engine aur social apps inhe padhte hain.`,
    `**Static metadata:** [[page.tsx]] ya [[layout.tsx]] se **[[export const metadata: Metadata = { title: "...", description: "..." }]]** ([[import type { Metadata } from "next"]]). Sirf **Server Component** file me. Layout me do to **neeche ke sab pages par** lagta hai.`,
    `**Title template:** root layout me [[title: { default: "Coodley", template: "%s | Coodley" }]]. Neeche ka page [[title: "Chai"]] de to tab me **"Chai | Coodley"**. Har page par poora naam dohrana nahi padta.`,
    `**Dynamic: [[generateMetadata]]:** jab metadata **data par nirbhar** ho (blog ka title): [[export async function generateMetadata({ params }) { const { slug } = await params; const post = await getPost(slug); return { title: post.title, description: post.excerpt }; }]]. Page aur ye function **ek hi data** maangte hain — [[fetch]]/[[cache()]] ka memoization dohrav roak deta hai.`,
    `**Merge ka niyam:** bachche ka metadata **parent ke upar chadhta** hai (same key badal jaati, baaki bachi). Poora nested object ([[openGraph]]) **poora badalta** hai, **andar se merge nahi** hota — to [[openGraph]] doge to uske sab fields likho (ya parent se [[await parent]] se lo).`,
    `**Open Graph (share card):** [[openGraph: { title, description, url, siteName, images: [{ url, width: 1200, height: 630, alt }], type: "article" }]]. **Image 1200x630** achhi rehti. Twitter ke liye [[twitter: { card: "summary_large_image" }]]. **Test:** link kisi chat me bhejo ya OG debugger tools se (verify).`,
    `**Image file se bhi:** [[app/opengraph-image.png]] / [[icon.png]] / [[favicon.ico]] folder me rakh do — Next.js khud tags jod deta. Ya [[opengraph-image.tsx]] se **code se image banao** ([[ImageResponse]]) — har blog post ka alag card.`,
    `**[[metadataBase]]:** root me [[metadataBase: new URL("https://coodley.in")]] do — warna relative image URL se OG image **sahi nahi** jaayegi. **Canonical:** [[alternates: { canonical: "/blog/chai" }]] (duplicate URL se SEO bachaata).`,
    `**SEO ke saath jodiyan:** [[app/sitemap.ts]] (sab URL ki list) aur [[app/robots.ts]] (kya crawl karna) — Next.js ye bhi generate karta. **Semantic HTML** ([[h1]] ek, headings ka kram) aur **tez load** — metadata akela SEO nahi.`,
    `**Galtiyan:** [[metadata]] aur [[generateMetadata]] **dono ek file me nahi**; Client Component ([[\"use client\"]]) me metadata export **nahi** hota (parent server layout me do). Aur **hamesha har page ka alag title/description** — sab par ek jaisa SEO ko nuksaan.`
  ],
  code:{demo:false, src:`// app/layout.tsx — poore site ka default
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://coodley.in"),
  title: { default: "Coodley", template: "%s | Coodley" },
  description: "Hinglish me free coding seekho.",
  openGraph: {
    siteName: "Coodley",
    type: "website",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Coodley" }],
  },
};

// app/blog/[slug]/page.tsx — data ke hisaab se
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

async function getPost(slug: string) {
  "use cache";                               // Cache Components: metadata ke liye zaroori
  const res = await fetch("https://example.com/api/posts/" + slug);
  if (!res.ok) return null;
  return res.json() as Promise<{ title: string; excerpt: string; cover: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);          // page ke saath same cached data
  if (!post) return { title: "Nahi mila" };
  return {
    title: post.title,                       // "Chai ki recipe | Coodley"
    description: post.excerpt,
    alternates: { canonical: "/blog/" + slug },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: post.cover, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}

async function Article({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <h1>{post.title}</h1>;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<p>Aa raha hai...</p>}>
      <Article params={params} />
    </Suspense>
  );
}`, note:`[[template: "%s | Coodley"]] se har page ka title apne aap "Naam | Coodley" banta hai. [[generateMetadata]] aur page ek hi cached [[getPost]] bulate hain; data ek hi baar laaya jaata hai.`},
  mistakes:[
    `**Har page par ek jaisa title/description** chhod dena ya [[metadataBase]] na dena (OG image ka relative URL tootna). Har page ka apna title/description aur root me [[metadataBase]] + title template.`,
    `[[metadata]] ko **Client Component** me ya [[metadata]] aur [[generateMetadata]] **dono ek file me** export karna, aur [[openGraph]] ko **adhura** (andar se merge hota nahi) dena. Server file me ek hi tareeka; [[openGraph]] poora likho.`],
  quiz:[
    {q:`Static [[metadata]] aur [[generateMetadata]] me kab kaun sa?`, a:`**Static [[metadata]] object** jab title/description fixed ho (about, home). **[[generateMetadata]]** jab **data par nirbhar** ho (blog post, product) — [[params]] se data laakar title/OG banata hai. Ek file me ek hi.`},
    {q:`Open Graph kya hai aur title template kyun?`, a:`Link share par **preview card** (title, description, image 1200x630) — WhatsApp/Twitter jaise apps [[og:*]] tags padhte. **[[title.template]]** ("%s | Coodley") har page par poora site-naam dohrane se bachaata.`}],
  recap:`Metadata = title, description, Open Graph, Twitter, canonical, robots, icons. Static [[export const metadata]] ya dynamic [[generateMetadata]] (Server file, ek hi tareeka). [[title.template]], [[metadataBase]], [[openGraph]] (1200x630), file-based [[opengraph-image]], [[sitemap.ts]]/[[robots.ts]]. Har page ka alag; nested object poora badalta hai.`,
  can:[`Layout me default metadata aur page me [[generateMetadata]] se data-based title/OG laga sakte ho.`, `Open Graph card, canonical, [[sitemap]] aur [[robots]] ka SEO setup kar sakte ho.`]},

{ i:11, slug:'nextjs-middleware', icon:'filter', title:'Proxy — proxy.ts, redirect, auth check, rewrite (pehle middleware)',
  hook:`Society ke **gate par guard** hota hai. Har aane wala **andar jaane se pehle** rukta hai: "Kaun? Kis flat me?" Guard flat tak nahi jaata, **gate par hi** faisla: andar jaane do, doosre gate bhejo, ya roko. Next.js me ye guard **[[proxy.ts]]** hai: request page tak pahunchne se **pehle** chalta hai aur redirect, rewrite, header ya auth ki pehli jaanch karta hai.`,
  points:[
    `**Kya hai:** project ke **root** (ya [[src/]]) me **[[proxy.ts]]**, jisme [[export function proxy(request: NextRequest)]] (ya default export). Poore project me **ek hi** proxy file.`,
    `**Naam kyun badla:** Next.js 16 se **[[proxy.ts]]** hi naam hai. Pehle iska naam [[middleware.ts]] tha (function [[middleware]]); wo ab **deprecated** hai. Purane code ko upgrade karte waqt **file aur function dono** ka naam badlo. Next.js ka codemod ye kar deta hai.`,
    `**Runtime:** proxy **Node.js runtime** par chalta hai, aur [[runtime]] config yahan nahi de sakte. (Purana [[middleware]] Edge par chalta tha.)`,
    `**Kya kar sakta hai:** [[NextResponse.redirect(url)]], [[NextResponse.rewrite(url)]], headers/cookies padhna aur set karna, seedha jawab dena, ya [[NextResponse.next()]] (aage jaane do).`,
    `**Redirect vs Rewrite:** Redirect me **address bar badalta** hai. Rewrite me URL wahi rehta hai, andar se doosra page (A/B test, language).`,
    `**[[matcher]]:** bina iske proxy **har request** par chalta hai, CSS/JS/images par bhi. [[export const config = { matcher: ["/dashboard/:path*", "/login"] }]]. Values **constant** hon (build par padhi jaati hain).`,
    `**Auth ki PEHLI jaanch:** cookie **hai ya nahi** dekh kar [[/login]] bhejna. Asli jaanch (session sahi? ye data isi ka?) **data ke paas** — page, Server Action, Route Handler — dobara karo. Server Function ek POST request hai; matcher badla to proxy ka pehra chupchap hat sakta hai.`,
    `**Halka rakho:** har matching request par chalta hai. Dheema database kaam yahan nahi. [["use cache"]] aur [[fetch]] ke cache options proxy me **kaam nahi karte**.`,
    `**Config redirect vs proxy:** **fixed** purana URL → naya: [[next.config.ts]] ka [[redirects()]]. **Request ke hisaab se** faisla (cookie, header): proxy.`,
    `**Debug:** [[console.log]] server terminal me aata hai. [[/login]] ko bhi guard me daal diya to **infinite redirect**.`],
  code:{demo:false, src:`// proxy.ts   (project ke root me; src/ ho to src/proxy.ts)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has("session");

  // 1) Login ke bina dashboard -> login
  if (!hasSession && pathname.startsWith("/dashboard")) {
    const url = new URL("/login", request.url);
    url.searchParams.set("from", pathname);     // login ke baad wapas
    return NextResponse.redirect(url);
  }

  // 2) Login ho chuka to /login par kya kaam
  if (hasSession && pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 3) Aage jaane do, ek header ke saath
  const res = NextResponse.next();
  res.headers.set("X-Frame-Options", "DENY");
  return res;
}

// SIRF in raaston par
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};

// Purana code upgrade:
//   npx @next/codemod@canary middleware-to-proxy .`, note:`[[matcher]] se sirf [[/dashboard]] aur [[/login]] par chalta hai. Ye sirf **pehla darwaaza** hai; asli suraksha data wali jagah par.`},
  mistakes:[
    `**[[matcher]] na dena** (har static file par chalega) ya login page ko bhi guard karna (**redirect loop**).`,
    `**Sirf proxy ko auth maan lena.** Server Component/Action/Route Handler me bhi user aur ijazat jaancho.`],
  quiz:[
    {q:`Next.js 16 me [[middleware.ts]] ka kya hua?`, a:`Naam [[proxy.ts]] ho gaya (function [[proxy]]); purana naam **deprecated** hai. Proxy **Node.js** runtime par chalta hai.`},
    {q:`Redirect aur rewrite me fark?`, a:`**Redirect** browser ko naye URL par bhejta hai (address bar badalta). **Rewrite** URL wahi rakhta hai aur andar se doosra content deta hai.`}],
  recap:`[[proxy.ts]] + [[proxy()]] request se pehle chalta hai: redirect, rewrite, headers, [[next()]]. [[matcher]] se seemit karo. Node.js runtime. Auth ka pehla darwaaza, asli jaanch data ke paas. [[middleware]] purana naam hai.`,
  can:[`[[proxy.ts]] me [[matcher]] ke saath login guard laga sakte ho.`, `Purane [[middleware.ts]] ko [[proxy.ts]] me badal sakte ho aur redirect vs config ka chunav samjha sakte ho.`]},
];
