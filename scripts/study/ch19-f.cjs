// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 18-19
module.exports = [
{ i:18, slug:'nextjs-deployment', icon:'globe', title:'Next.js app deploy karna — env, build, Vercel ya Docker',
  hook:`Ghar ki rasoi me khana achha banta hai. **Dhaba kholna** alag kaam hai: gas connection, saaman, aur taala-chaabi. Laptop par [[npm run dev]] rasoi hai; **deploy** dhaba. Teen cheezein sahi karni hain: **secrets (env)**, **production build**, aur **kahan chalega** (Vercel ya Docker/server).`,
  points:[
    `**Deploy se pehle:** apne computer par [[npm run build]] aur [[npm start]]. [[next dev]] me chhupi galtiyan build me nikalti hain.`,
    `**Do tarah ke env:** **server-only** ([[DATABASE_URL]]) aur **[[NEXT_PUBLIC_]]** wale. [[NEXT_PUBLIC_]] ki value **build ke waqt** JS me chipak jaati hai — **sabko dikhti** hai aur badalne ke liye **dobara build**.`,
    `**Server env** request ke waqt padhe jaate hain; static/cached hisse me padha to **build wali value** pakki ho sakti hai.`,
    `**[[.env.local]] git me nahi.** Repo me sirf [[.env.example]] (naam, bina value). Production values hosting ke **environment settings** me daalo.`,
    `**Vercel:** GitHub repo import karo → env variables bharo (Production aur Preview alag) → Deploy. Har push par naya deploy, har pull request par **preview URL**. Env badla to **redeploy**.`,
    `**Docker:** [[next.config.ts]] me [[output: "standalone"]]. Build se [[.next/standalone]] me chhota server banta hai. [[public]] aur [[.next/static]] **khud copy** karne padte hain (Dockerfile neeche).`,
    `**[[.dockerignore]]:** [[node_modules]], [[.next]], [[.git]], [[.env*]] bahar rakho. Secrets **image ke andar nahi** — chalate waqt do ([[docker run --env-file prod.env]]).`,
    `**Container me:** [[HOSTNAME=0.0.0.0]] aur [[PORT]] set karo, warna bahar se connect nahi hoga. Root user ki jagah [[node]] user.`,
    `**Apna server/kai instances:** aage reverse proxy (Nginx) rakho aur streaming ke liye **buffering band** karo. Cache har instance ki memory me alag hota hai — shared cache handler sochna padta hai. Server Actions ke liye sab par ek [[NEXT_SERVER_ACTIONS_ENCRYPTION_KEY]].`,
    `**Static export** ([[output: "export"]]) sirf tab jab server ki zaroorat bilkul na ho; Server Actions, proxy jaisi cheezein nahi chalengi.`,
    `**Deploy ke baad checklist:** database migrate ([[prisma migrate deploy]]), login/redirect URLs, webhook URL, error logs, aur phone par ek chakkar.`],
  code:{demo:false, src:`// next.config.ts
const nextConfig = { output: "standalone" as const };
export default nextConfig;

# Dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# NEXT_PUBLIC_ values build ke waqt chahiye
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]

# Chalao
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t shop .
docker run -p 3000:3000 --env-file prod.env shop`, note:`Secrets [[--env-file]] se **chalate waqt** jaate hain, image me nahi. Project me [[public]] folder na ho to us [[COPY]] line ko hata do.`},
  mistakes:[
    `Secret key par [[NEXT_PUBLIC_]] laga dena — wo browser bundle me sabko dikhegi. Lag chuka ho to key **turant badlo**.`,
    `Env badal kar sochna ki purana build naya padh lega. [[NEXT_PUBLIC_]] ke liye **rebuild**; Docker me standalone ke saath [[public]]/[[static]] copy bhoolna bhi aam hai (CSS/images gayab).`],
  quiz:[
    {q:`[[NEXT_PUBLIC_API_URL]] badli, sirf server restart kiya. Kya hoga?`, a:`Purani value hi dikhegi, kyunki wo **build ke waqt** bundle me likhi gayi thi. **Dobara build/deploy** karo.`},
    {q:`[[output: "standalone"]] kyun?`, a:`Sirf zaroori files aur dependencies wala chhota server banta hai, to **Docker image chhoti** hoti hai. [[public]] aur [[.next/static]] alag copy karo.`}],
  recap:`Build pehle local par; secrets hosting me, [[NEXT_PUBLIC_]] public aur build-time. Vercel: import + env + push. Docker: standalone, do folder copy, env runtime par.`,
  can:[`Next.js app ko Vercel par env ke saath deploy kar sakte ho.`, `Standalone Docker image bana kar chala sakte ho.`]},

{ i:19, slug:'nextjs-font-link-navigation', icon:'link', title:'next/font, next/link aur navigation hooks',
  hook:`Metro me **naksha** (link), **announcement** (abhi kaunsa station) aur **saaf likhe board** (font) teeno chahiye. Next.js me: [[next/font]] font ko apne hi server se deta hai, [[next/link]] bina reload ke le jaata hai, aur [[next/navigation]] ke hooks batate hain "abhi kahan ho" aur "kahan jaana hai".`,
  points:[
    `**[[next/font]]:** [[import { Inter } from "next/font/google"]], phir [[const inter = Inter({ subsets: ["latin"] })]] aur [[<html className={inter.className}>]]. Font **build par download** hokar tumhare domain se aata hai; browser Google ko request nahi bhejta.`,
    `**Layout shift kam:** milta-julta fallback font adjust hota hai. **Variable font** me [[weight]] zaroori nahi; warna [[weight: ["400","700"]]].`,
    `**Apni font file:** [[localFont({ src: "./my-font.woff2" })]] ([[next/font/local]]). **CSS variable:** [[variable: "--font-body"]] do aur CSS/Tailwind me use karo. Font ko **ek file** me define karke import karo.`,
    `**[[<Link>]]:** [[<Link href="/blog">]] — client-side navigation, layout bana rehta hai. Viewport me aate hi route **prefetch** hota hai (**sirf production** me). [[replace]], [[scroll={false}]], [[prefetch={false}]] options.`,
    `**Partial Prefetching on ho** to default me route ka **App Shell** prefetch hota hai; us link ke data tak chahiye to [[prefetch={true}]].`,
    `**[[useRouter]]** ([[next/navigation]], [[next/router]] nahi): [[push]], [[replace]], [[back]], [[forward]], [[refresh]] (server data dobara), [[prefetch]]. **Click-wale link ke liye [[<Link>]]**, router sirf code ke faisle par.`,
    `**[[usePathname]]** = [[/blog/chai]] (active link). **[[useSearchParams]]** = [[?q=]] (read-only). **[[useParams]]** = [[{ slug: "chai" }]]. **[[useSelectedLayoutSegment]]** = layout ke neeche kaunsa hissa active.`,
    `**Ye hooks sirf Client Component** me. Server Component me [[params]] aur [[searchParams]] **props** (Promise) milte hain; redirect ke liye [[redirect()]].`,
    `**[[Suspense]] ka niyam:** static page me [[useSearchParams]] wale component ko [[<Suspense>]] me lapeto, warna production build fail ho sakta hai. Cache Components me unknown dynamic params wale routes par [[usePathname]]/[[useParams]] ko bhi.`,
    `**Pending dikhana:** [[useLinkStatus()]] ([[next/link]]) — [[<Link>]] ke **andar** ke component me [[pending]].`,
    `**Accessibility:** active link par [[aria-current="page"]] do; sirf rang se mat batao.`],
  code:{demo:false, src:`// app/layout.tsx
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Nav from "./Nav";
import Search from "./Search";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {/* dynamic route par usePathname ko Suspense chahiye */}
        <Suspense fallback={null}><Nav /></Suspense>
        <Suspense fallback={null}><Search /></Suspense>
        {children}
      </body>
    </html>
  );
}

// app/Nav.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Mukhya">
      {["/", "/blog"].map((href) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          {href === "/" ? "Home" : "Blog"}
        </Link>
      ))}
    </nav>
  );
}

// app/Search.tsx
"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";
  return (
    <form action={(data) => router.push("/blog?q=" + encodeURIComponent(String(data.get("q"))))}>
      <label htmlFor="q">Khojo</label>
      <input id="q" name="q" defaultValue={q} />
    </form>
  );
}`, note:`Teen files hain. Layout me koi Google Fonts [[<link>]] nahi. Navigate karne par Network tab me poora HTML nahi, sirf route ka data aata hai.`},
  mistakes:[
    `App Router me [[useRouter]] ko [[next/router]] se import karna (wo Pages Router ka hai). Sahi: [[next/navigation]].`,
    `Andar ke page ke liye [[<a href>]] ya [[onClick]] + [[router.push]] use karna. [[<Link>]] lo: prefetch, middle-click, screen reader sab sahi.`],
  quiz:[
    {q:`[[next/font]] Google Fonts ke [[<link>]] tag se kyun behtar?`, a:`Font **build par** aakar apne domain se milta hai (extra request nahi, privacy), aur fallback adjust hone se **layout shift** kam.`},
    {q:`[[useSearchParams]] ke saath [[Suspense]] kyun?`, a:`Search params **request par** hi pata hote hain. Prerendered page me Suspense boundary batati hai ki kaunsa hissa baad me bharna hai, baaki shell ban jaata hai.`}],
  recap:`[[next/font]] self-hosted font; [[<Link>]] client navigation + prefetch; [[useRouter]], [[usePathname]], [[useSearchParams]], [[useParams]] sab [[next/navigation]] se, Client Component me. Suspense ka dhyan.`,
  can:[`Google ya local font bina layout shift ke laga sakte ho.`, `Active nav, search params aur code se navigation bana sakte ho.`]},
];
