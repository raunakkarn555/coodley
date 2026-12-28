// Stage 1.6 · Chapter c1-6-1 (Web Performance & Core Web Vitals) · topics 12-15
module.exports = [
{ i:12, slug:'practice-lighthouse-audit', icon:'clipboard', title:'Practice: audit any site with Lighthouse and write a prioritised list of fixes',
  hook:`Doctor ki **report** me sirf \"BP 150\" likhna kaafi nahi — **\"kya karna hai, pehle kya, kaun sa sabse zaroori\"** likha hota hai. **Performance audit** bhi yahi hai: Lighthouse ne **40 sujhaav** diye, par tumhe **top 3** chunne hain jo **sabse bada asar** karein. Ye **ek kaushal** hai jo **interview aur kaam dono** me kaam aata hai: **naapo → samjho → prioritise karo → likho.** Aaj tum **koi bhi site** (apni, ya koi public) ka **audit** karke **ek page ki report** banaoge.`,
  points:[
    `**Maksad:** score sudhaarna nahi, **sahi sawal** poochhna: \"**sabse bada kaaran kya, kitna asar, kitni mehnat?**\" Output: **ek chhoti prioritised list** ( **Impact / Effort / Metric** ). Ye wahi cheez hai jo **team lead ya client** ko chahiye.`,
    `**Kadam 1 — site chuno aur sthiti likho:** apni project/portfolio site ya koi **public site** (jo allowed ho). Likho: **URL, kaun sa page (home/product), device (mobile), network (Slow 4G), tareekh, browser version.** **Ek hi page** par pura audit — **sabse mahatvapurn page** (home/landing).`,
    `**Kadam 2 — field data pehle (PSI):** [[pagespeed.web.dev]] me URL → **\"Core Web Vitals Assessment\"** (agar field data hai). **LCP/INP/CLS ke p75** aur **pass/fail** likho. **Mobile aur desktop alag.** Agar **data nahi** (kam traffic) to likho \"CrUX data nahi — sirf lab.\"`,
    `**Kadam 3 — lab data (Lighthouse):** Chrome DevTools → **Lighthouse → Mobile → Performance** (Incognito, extensions ke bina). **3 baar chalao**, **median** score aur **metrics** likho: **FCP, LCP, TBT, CLS, Speed Index.** **Throttle on rakho (default).**`,
    `**Kadam 4 — LCP kaaran dhoondho:** Lighthouse me **\"LCP element\"** dekho (kaun si image/text). **Network** me us element ki **file ka size/format/priority.** **\"Largest Contentful Paint breakdown\"** (TTFB / load delay / load time / render delay) — **kaun sa hissa bada.** Likho: \"LCP = hero.jpg (1.8 MB JPEG), lazy-loaded, 3.9 s.\"`,
    `**Kadam 5 — Opportunities aur Diagnostics padho:** Lighthouse ki list: **Eliminate render-blocking resources, Properly size images, Serve images in next-gen formats, Reduce unused JavaScript/CSS, Avoid enormous network payloads, Reduce the impact of third-party code, Avoid long main-thread tasks, Image elements have explicit width/height** — har ek ke saath **\"estimated savings\"** (ms/KB). **Sabse zyada savings** wali upar.`,
    `**Kadam 6 — Performance tab se gehri jaanch:** **CPU 4x + Slow 4G** me **page load record.** Dekho: **long tasks** (kaun sa script), **layout shifts** (kaun sa element), **LCP marker**, **kab pehla paint.** **Network waterfall:** **lamba chain**, **late-discovered** fonts/images, **bade JS**. **Coverage** tab: **unused JS/CSS %.** **Bundle analyzer** (agar tumhari site ho).`,
    `**Kadam 7 — Prioritise (Impact x Effort):** har sudhaar ko **3 cheezein** do: **Impact** (ba high/medium/low — kaun sa **Core metric** kitna sudhrega), **Effort** (ghanta/din), **Risk.** **Pehle: high impact, low effort** (jaise hero image compress + [[fetchpriority]], [[width]]/[[height]], [[defer]], font-display). Phir **medium effort** (code splitting, third-party). Aakhir me **bade badlav** (SSR, re-architecture).`,
    `**Kadam 8 — Report likho (1 page):** **(a) Sar-saaransh:** field/lab numbers, pass/fail. **(b) Top 3 samasyayein** (evidence ke saath: screenshot/number). **(c) Prioritised fix list** (table: fix, metric, impact, effort). **(d) Aage ka plan** (kaise dobara naapenge, budget). **Bhasha saaf** (non-engineer padh sake). **Number** (jaise \"LCP 3.9 s → target 2.5 s\").`,
    `**Template (table):** | # | Samasya | Saboot | Fix | Metric | Impact | Effort |. Udaharan: | 1 | Hero image bhaari aur lazy | LCP element hero.jpg 1.8 MB, [[loading=lazy]] | AVIF 120 KB, lazy hatao, [[fetchpriority=high]] | LCP | High | 1 ghanta |.`,
    `**Naya sawal poochho (gehrai):** (1) **Ye fix kaise verify** karenge (before/after, kitni baar)? (2) **Koi side-effect?** (CLS, a11y, SEO.) (3) **Maintain kaise** (budget/CI)? (4) **Asli users par** asar (RUM) kaise dekhenge? **Ye sawal** audit ko **report** se **plan** bana dete.`,
    `**Galtiyan:** (1) **Sirf score ka screenshot** (kaaran/plan nahi). (2) **Sab sujhaav barabar** maanna. (3) **Ek hi run.** (4) **Desktop par audit** (mobile bhool). (5) **Throttle band.** (6) **Bina evidence** ke \"ye dheema hai.\" (7) **Dusre ki site par** koi **kharaab test/load** na daalo — sirf **normal page load** audit.`
  ],
  code:{demo:false, src:`# PERFORMANCE AUDIT REPORT   (1 page — apni site/URL ke saath bharo)

Site: https://example.com/        Page: Home      Device: Mobile (Moto G, Slow 4G)
Tareekh: 2026-10-16               Tool: Lighthouse 12 (3 run median), PSI, DevTools

## 1) Sar-saaransh
| Metric | Field (CrUX p75) | Lab (Lighthouse median) | Target |
|--------|------------------|--------------------------|--------|
| LCP    | 4.1 s (Poor)     | 3.9 s                    | <= 2.5 s |
| INP    | 320 ms (NI)      | TBT 640 ms               | <= 200 ms |
| CLS    | 0.21 (NI)        | 0.18                     | <= 0.1 |
Performance score (lab): 52

## 2) Top 3 samasyayein (saboot ke saath)
1. LCP element = hero.jpg (1.8 MB JPEG), loading="lazy" laga hai, late discover.
2. JS 1.1 MB (gzip 380 KB) — 62% unused (Coverage), moment.js + lodash poora.
3. Images bina width/height + chat widget late aakar layout kood deta (CLS 0.18).

## 3) Prioritised fix list
| # | Fix                                           | Metric | Impact | Effort  |
|---|-----------------------------------------------|--------|--------|---------|
| 1 | Hero -> AVIF/WebP 120 KB, lazy hatao, fetchpriority=high | LCP | High   | 1 ghanta |
| 2 | Sab <img> par width/height; chat widget ka slot reserve  | CLS | High   | 1 ghanta |
| 3 | Route-based code splitting; moment->dayjs; lodash named  | INP/LCP | High | 1 din |
| 4 | Fonts: woff2 subset + font-display: swap + preload       | LCP/CLS | Med  | 2 ghante |
| 5 | Third-party (chat, analytics) idle par / facade          | INP | Med    | 3 ghante |
| 6 | Hashed assets par 1-saal immutable cache; Brotli          | Repeat | Med | 1 ghanta |

## 4) Aage ka plan
- Fix 1-3 ke baad Lighthouse (3 run) aur ek hafte baad CrUX/PSI se verify.
- web-vitals se apna RUM; Lighthouse CI me budget (LCP 2.5 s, JS 170 KB gzip).

# Chalaane ka tareeka (DevTools): F12 -> Lighthouse -> Mobile -> Performance -> Analyze (Incognito)`, note:`Report me number (before/target), saboot (kaun si file/element) aur Impact x Effort ki table hona zaroori hai. Yahi cheez interview aur kaam dono me kaam aati hai. Upar ke numbers sirf udaharan hain — apni site ke asli number bharo.`},
  mistakes:[
    `**Sirf score ka screenshot** dena (saboot aur plan nahi) aur **sab sujhaav barabar** maanna. Har samasya ke saath saboot (file/element/number), aur Impact x Effort se prioritise karo.`,
    `**Ek hi run, desktop par, bina throttle** audit karna ya **bina saboot** \"dheema hai\" likhna. Mobile + throttle, 3 run ka median, field aur lab dono, aur har baat ke saath number.`],
  quiz:[
    {q:`Performance audit report me kya-kya hona chahiye?`, a:`**Sar-saaransh** (field p75 + lab median, pass/fail), **top 3 samasyayein saboot ke saath**, **prioritised fix table** (fix, metric, Impact, Effort), aur **aage ka plan** (verify, RUM, budget/CI). Saaf bhasha, numbers ke saath.`},
    {q:`Fixes ko prioritise kaise karte hain?`, a:`**Impact x Effort**: pehle **high impact, low effort** (hero image compress + [[fetchpriority]], [[width]]/[[height]], [[defer]], font-display), phir medium (code splitting, third-party), aakhir me bade badlav (SSR). Core metric par asar dekh kar.`}],
  recap:`Audit = naapo + kaaran + prioritise + likho. Kadam: site/sthiti → PSI field → Lighthouse lab (3 run) → LCP element/breakdown → Opportunities → Performance/Network/Coverage → Impact x Effort → 1-page report (summary, top 3, table, plan). Sawal: verify kaise, side-effect, maintain, RUM. Saboot aur numbers.`,
  can:[`Kisi bhi page ka Lighthouse + PSI + DevTools se audit karke kaaran pehchan sakte ho.`, `Impact x Effort ke saath ek page ki prioritised report likh sakte ho.`]},

{ i:13, slug:'build-lighthouse-50-to-90', icon:'tool', title:'Build: take a slow demo app from Lighthouse 50 to 90+ and document each change with numbers',
  hook:`Ye **gym ke transformation photo** jaisa hai: **\"pehle\" aur \"baad me\"** — **numbers ke saath.** Tum ek **jaan-boojh kar dheemi demo app** lete ho (score ~50) aur **ek-ek sudhaar** karke **90+** tak jaate ho, har kadam ke baad **dobara naapkar** likhte ho: **\"is badlav se LCP 4.8 s → 3.9 s.\"** Ye **portfolio ka sabse acha case study** hai kyunki **recruiter** ko **tumhari soch aur saboot** dikhta hai, sirf code nahi. **Har sudhaar ek commit, har commit ke saath number.**`,
  points:[
    `**Setup:** **Vite + React** ek demo app (**\"Chai Shop\"**): hero banner (badi JPEG), 30 product cards (images), ek **bhaari library** (moment, lodash poora, ek chart library), Google Font ( **4 weights** ), ek **chat widget** ( third-party ), aur **CSR** ( sab JS se ). **Jaan-boojh kar** kharaab: **kaun si kharabiyan** neeche. Git me **\"baseline\"** commit.`,
    `**Baseline naapo (pehle kuch mat badlo):** [[npm run build && npm run preview]] → Lighthouse (Mobile, **3 run median**) → **numbers likho:** Score, FCP, LCP, TBT, CLS, **JS size (gzip)**, **total transfer.** Ek **results.md/table** banao — **har kadam isme ek row.**`,
    `**Jaan-boojh ke dosh (demo me daalo):** (1) **hero.jpg 3 MB**, [[loading="lazy"]], bina dimensions. (2) **30 images** full-size, bina [[width]]/[[height]], bina lazy. (3) [[import _ from "lodash"]], **moment.js**, poora chart library. (4) **4 font weights**, [[font-display]] nahi, Google Fonts [[<link>]] head me. (5) **chat widget** head me normal [[<script>]]. (6) **bina code splitting**, ek bada bundle. (7) **bhaari render** ( 30 cards me har ek par [[console.log]] + [[sort]] har render me ). (8) **cache headers nahi** (local preview me).`,
    `**Kadam 1 — Images (sabse bada asar):** hero ko **AVIF/WebP** ( ~120 KB ), **srcset+sizes**, **lazy hatao**, [[fetchpriority="high"]], [[width]]/[[height]]. Neeche ki 30 images: **chhote size, WebP, [[loading="lazy"]], dimensions.** **Naapo → likho** ( jaise Score 52 → 71, LCP 4.8 → 3.1 s, transfer 6.4 MB → 1.1 MB ).`,
    `**Kadam 2 — Render-blocking aur third-party:** chat widget [[defer]]/**idle par load**; Google Fonts **self-host** + [[preload]] + [[font-display: swap]] + **2 weights/variable**; [[<script>]] ko [[defer]]/[[type="module"]]. **Naapo → likho** ( FCP/LCP/CLS me sudhaar ).`,
    `**Kadam 3 — JavaScript (bundle):** **analyzer** ( [[rollup-plugin-visualizer]] ) chalao → **lodash → named/native**, **moment → dayjs/Intl**, **chart library → lazy + [[import()]]** ( sirf jab dikhe ), **route-based splitting** ( [[lazy]] + [[Suspense]] ). **Naapo → likho** ( JS 380 → 120 KB gzip, TBT 640 → 120 ms ).`,
    `**Kadam 4 — React render:** **Profiler** se dheema hissa; **state colocation**, [[memo]] + [[useCallback]] ( zaroorat par ), **console.log aur render me sort hatao** ( [[useMemo]] ), badi list ho to **virtualisation.** **Naapo → likho** ( INP/TBT, Profiler ka render time ).`,
    `**Kadam 5 — CLS aur polish:** images/embeds ka **slot reserve**; **font fallback metrics** ( [[size-adjust]] ) ya system font; **skeletons** ka size. **Naapo → likho** ( CLS 0.18 → 0.01 ).`,
    `**Kadam 6 — Delivery/cache (deploy par):** **Netlify/Vercel/Cloudflare Pages** par deploy ( CDN + Brotli + HTTP/2-3 + hashed assets cache **apne aap** ). Ya [[_headers]] se [[Cache-Control]]. **Live URL** par **PSI** chalao ( field data kam hoga — **lab** ). **Naapo → likho** ( TTFB, repeat visit ).`,
    `**Documentation (asli kaam):** **README me ek table:** | Kadam | Badlav | Score | LCP | TBT | CLS | JS gzip | Transfer |. Har row ke saath **commit link**, **before/after screenshot** ( Lighthouse + Network/waterfall ), aur **2-line \"kyun kaam kiya\".** Ant me **\"seekh\"** ( kaun sa sabse bada tha: image > JS > third-party ). **Ye hi case study hai.**`,
    `**90+ ka sach:** lab score **mobile par 90+** mushkil par **possible** chhoti app me. **Score ke peeche mat bhaago:** **LCP ≤ 2.5 s, TBT kam, CLS ≤ 0.1** asli lakshya; score uska **nateeja.** Aur **dikhao ki field me bhi** ( deploy ke baad **RUM/web-vitals** ) kaise rahe. **Trade-off** bhi likho ( jaise font-display: swap ne CLS badhaya → size-adjust se hal ).`,
    `**Jaanch-suchi:** (1) Baseline numbers likhe? (2) Har kadam ke baad **naapa** ( 3 run )? (3) Commit **chhote**? (4) **Production build** par? (5) **Mobile + throttle**? (6) Table + screenshots? (7) **Trade-offs** likhe? (8) **a11y** nahi bigdi ( alt, labels )? (9) **Live deploy** + RUM? **Galtiyan:** ek saath sab badal dena ( kaun sa kaam aaya pata nahi ), dev server par naapna, sirf score dikhana.`
  ],
  code:{demo:false, src:`// ---- results.md (README me) — har kadam ke baad ek row ----
//
// | Kadam | Badlav                                  | Score | LCP   | TBT    | CLS  | JS gzip | Transfer |
// |-------|------------------------------------------|-------|-------|--------|------|---------|----------|
// | 0     | Baseline (jaan-boojh ke dosh)           | 52    | 4.8 s | 640 ms | 0.18 | 380 KB  | 6.4 MB   |
// | 1     | Images: AVIF/WebP, srcset, lazy, dims    | 71    | 3.1 s | 620 ms | 0.06 | 380 KB  | 1.1 MB   |
// | 2     | Fonts self-host+preload; chat idle load  | 78    | 2.7 s | 540 ms | 0.04 | 380 KB  | 0.9 MB   |
// | 3     | lodash/moment hataya; chart lazy; routes | 88    | 2.2 s | 150 ms | 0.04 | 118 KB  | 0.7 MB   |
// | 4     | React: state neeche, memo, useMemo       | 91    | 2.1 s | 90 ms  | 0.04 | 118 KB  | 0.7 MB   |
// | 5     | Slot reserve, font fallback metrics      | 93    | 2.0 s | 90 ms  | 0.01 | 118 KB  | 0.7 MB   |
// (numbers udaharan hain — apne naap se bharo)

// ---- Kadam 3 ka code: pehle vs baad ----
// PEHLE (bhaari):
//   import _ from "lodash";
//   import moment from "moment";
//   import { Chart } from "heavy-chart-lib";
// BAAD:
import debounce from "lodash/debounce";                 // sirf debounce
const fmt = (d) => new Intl.DateTimeFormat("hi-IN").format(d);   // moment ki jagah native
import { lazy, Suspense } from "react";
const Chart = lazy(() => import("./Chart"));            // sirf jab dikhe
// <Suspense fallback={<div style={{ minHeight: 240 }} />}><Chart /></Suspense>

// ---- vite.config.js: analyzer + modern target ----
// import { visualizer } from "rollup-plugin-visualizer";
// export default {
//   plugins: [react(), visualizer({ open: true, gzipSize: true })],
//   build: { target: "es2020", sourcemap: false },
// };

// ---- Har kadam ke baad (terminal) ----
//   npm run build && npm run preview
//   # Lighthouse (Mobile, Incognito) 3 baar -> median likho
//   git commit -am "step 3: remove lodash/moment, lazy chart (JS 380->118KB, TBT 640->150)"`, note:`Har sudhaar ek alag commit, aur har commit ke baad 3-run median ke saath naap kar row jodo. Upar ki table ke numbers sirf udaharan hain; tumhare asli numbers alag honge. Score se zyada LCP/TBT/CLS aur trade-offs likhna case study ko mazboot banata hai.`},
  mistakes:[
    `**Ek saath sab badal dena** (kaun sa sudhaar kaam aaya pata nahi) aur **dev server par naapna.** Ek-ek sudhaar, har ke baad production build par 3-run median, aur table me row.`,
    `**Sirf score dikhana** (LCP/TBT/CLS, trade-offs, field/RUM nahi) aur **a11y bigaad dena** (alt, labels). Metrics + before/after screenshots + \"kyun\" + trade-offs likho; alt/labels bacha ke rakho.`],
  quiz:[
    {q:`Lighthouse 50 se 90+ tak jaane ka kram kya hona chahiye aur kyun?`, a:`**Baseline** naapo → **images** (sabse bada) → **render-blocking/third-party/fonts** → **JavaScript (bundle, splitting)** → **React render** → **CLS/polish** → **delivery/cache** deploy. Bade asar wale pehle; har kadam ke baad naap kar likhna.`},
    {q:`Is project ka case study kaise likhein jo portfolio me kaam aaye?`, a:`README table (kadam, badlav, Score/LCP/TBT/CLS/JS/Transfer), har row par **commit link + before/after screenshot + 2-line kyun**, **seekh** (kaun sa sabse bada), **trade-offs**, live deploy aur RUM. Saboot aur soch dikhna chahiye.`}],
  recap:`Slow demo (badi hero, 30 images, lodash/moment/chart, 4 fonts, chat widget, CSR). Baseline naapo. Kadam: images → fonts/third-party/render-blocking → JS (analyzer, splitting, lazy) → React (colocation, memo) → CLS → deploy/cache. Har kadam ek commit + 3-run median + table row. README: table, screenshots, kyun, trade-offs, seekh, RUM. Lakshya LCP/TBT/CLS.`,
  can:[`Ek slow React app ko images, fonts, third-party, JS splitting aur render sudhaar se 90+ tak le ja sakte ho.`, `Har badlav ko numbers, commits aur screenshots ke saath case study me document kar sakte ho.`]},

{ i:14, slug:'interview-slow-page-debug', icon:'help', title:'Interview: A page loads slowly on mobile — how do you debug and fix it?',
  hook:`Doctor ke paas marij aata hai: **\"mujhe thakaan hai.\"** Achha doctor **seedha dawai nahi** deta — **sawal poochta, jaanch karta, kaaran dhoondhta, phir ilaaj.** Interviewer ye sawal is liye poochta hai kyunki wo dekhna chahta hai ki tum **\"random tips\" ratte ho ya ek vyavasthit tareeke se soch sakte ho.** **Jawab ka dhaancha: \"Naapo → Pehchano → Sudhaaro → Verify → Nigrani.\"** Is topic me **ek 5-kadam ka dhaancha**, har kadam ka **udaharan**, aur **zubani jawab** taiyar karenge.`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Vyavasthit soch** (naapna pehle, andaza nahi). (2) **Lab vs field** ka farak. (3) **Mobile/throttle** ka dhyan. (4) **Kaaran → ilaaj** ka rishta. (5) **Prioritisation** (bade asar wale pehle). (6) **Verify aur nigrani.** Kaha-sunna \"image compress karo, JS kam karo\" **kaafi nahi.**`,
    `**Dhaancha (5 kadam):** **(1) Sawal poochho/dohrao** ( \"kaun sa page? sabhi users ya kuch? kab se?\" ). **(2) Naapo** ( field: CrUX/RUM; lab: Lighthouse throttled ). **(3) Kaaran dhoondho** ( waterfall, Performance tab ). **(4) Prioritise aur sudhaaro.** **(5) Verify + nigrani** ( before/after, RUM, budget ).`,
    `**Kadam 1 — Sawal poochho:** \"**Kitna dheema** ( kaun sa metric )? **Sabhi mobile users ya sirf kuch** ( Android/iOS, shahar, network )? **Kab se** ( koi release/third-party )? **Kaun sa page?**\" Isse **\"slow\" ko naapne yogya** banata. **Ye hi senior soch hai.**`,
    `**Kadam 2 — Naapo (field pehle):** **PSI/CrUX/RUM** se **kaun sa Core metric** kharaab ( LCP? INP? CLS? ) aur **kaun sa segment**. Phir **Lighthouse (Mobile, throttled)** aur **DevTools Performance** me **reproduce.** Agar **asli phone** ho to **remote debugging.** **Bina naape sudhaar shuru nahi.**`,
    `**Kadam 3 — Kaaran (metric ke hisaab se):** **LCP bada** → **TTFB? hero image bhaari/lazy/late? render-blocking CSS/font? CSR ka JS?** **INP/TBT bada** → **long tasks, bhaari JS, third-party, hydration, bhaari handler.** **CLS bada** → **size-less images, late ads/embeds, font swap.** **Waterfall** aur **Performance tab** se pakdo.`,
    `**Kadam 4 — Sudhaar (prioritise):** **bada asar + kam mehnat pehle:** images ( AVIF/WebP, srcset, lazy, [[fetchpriority]], dimensions ), [[defer]]/third-party idle, font ( [[font-display]], preload, subset ), **code splitting/bundle**, **cache + CDN + Brotli**, **TTFB** ( server/CDN/SSG ), **React render** ( state colocation, memo ), **long tasks** ( yield/worker ). **Ek ek karke** ( kaun sa kaam aaya ).`,
    `**Kadam 5 — Verify aur nigrani:** **dobara naapo** ( 3 run median, before/after number ), **hafte baad field data**, **RUM** ( web-vitals ), **perf budget + Lighthouse CI** taaki **dobara na bigde**, aur **regression alert.** **\"Ek baar sudhaar kar diya\" nahi** — **nigrani chahiye.**`,
    `**Mobile-specific baatein (bolna):** **sasti CPU** ( JS ka asar 4-6x ), **dheema/uchhal-kood network** ( bytes aur round trips ), **chhoti screen** ( sahi image size ), **touch/INP**, **battery/data.** **\"Mere laptop par tez hai\"** kaafi nahi — **CPU 4x + Slow 4G** ya asli sasta Android.`,
    `**Follow-up sawal (taiyar raho):** \"**LCP aur INP me se kis ko pehle?**\" ( jo **poor** aur **zyada users** ko ). \"**Lab me tez, field me dheema kyun?**\" ( device/network/cache/interaction, topic 3 ). \"**CDN se kya hoga?**\" ( latency, par bhaari JS/images nahi sudhaarta ). \"**SSR se?**\" ( LCP/FCP behtar, par **hydration/INP** ka dhyan ). \"**Third-party kaise?**\" ( audit, facade, idle, Partytown ). \"**React me?**\" ( Profiler, colocation, memo, virtualisation ).`,
    `**Aam galtiyan jawab me:** (1) **Seedha \"image compress karo\"** ( naape bina ). (2) **Desktop/WiFi** par socha. (3) **Lab-field farak** na bolna. (4) **Sab fix ek saath.** (5) **Verify/nigrani** bhool jaana. (6) **Sirf score** ( LCP/INP/CLS nahi ). (7) \"CDN laga do\" ko **ramban** samajhna.`,
    `**Zubani jawab (apne shabdon me bolo):** \"Pehle main sawal poochhta hoon — kaun sa page, kaun se users, kab se. Phir field data (CrUX/RUM) se dekhta hoon ki kaun sa Core metric aur kaun sa segment kharaab hai, aur Lighthouse + DevTools Performance se mobile par throttle karke reproduce karta hoon. Metric ke hisaab se kaaran dhoondhta hoon — LCP ke liye TTFB, hero image aur render-blocking, INP ke liye long tasks aur JS, CLS ke liye size-less images aur late content. Phir bade asar aur kam mehnat wale sudhaar pehle karta hoon — images, defer/third-party, fonts, code splitting, caching/CDN — ek-ek karke, aur har ke baad naapta hoon. Aakhir me field data aur RUM se verify karta hoon aur perf budget CI me lagata hoon taaki dobara na bigde.\"`,
    `**Taiyari ka tareeka:** (1) Is **5-kadam** ko yaad karo aur **topic 0-11** ke ek-ek udaharan jodo. (2) **Practice/Build** topic ka **asli number** ( 52 → 93 ) apne case study se **bolna** — **bahut asar.** (3) Zubani jawab do baar. (4) **Follow-up** ( lab/field, INP, SSR+hydration ) ke jawab.`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha — 5 kadam, ek page par yaad karne ke liye
//
// 1) POOCHHO     kaun sa page? kaun se users (device/network/shahar)? kab se? kitna dheema?
// 2) NAAPO       field: CrUX / PSI / RUM (web-vitals)   |   lab: Lighthouse (Mobile, throttled)
//                reproduce: DevTools Performance (CPU 4x, Slow 4G) ya asli phone (chrome://inspect)
// 3) KAARAN      metric ke hisaab se:
//     LCP bada ->  TTFB?  hero image bhaari/lazy/late?  render-blocking CSS/font?  CSR ka JS?
//     INP bada ->  long tasks, bhaari JS, third-party, hydration, bhaari handler
//     CLS bada ->  size-less images, late ads/embeds, font swap
// 4) SUDHAARO    bada asar + kam mehnat pehle, ek-ek karke:
//     images (AVIF/WebP, srcset, lazy, fetchpriority, dims) -> defer/third-party idle
//     -> fonts (swap, preload, subset) -> code splitting/bundle -> cache + CDN + Brotli
//     -> TTFB (SSG/edge) -> React (colocation, memo) -> long tasks (yield/worker)
// 5) VERIFY      dobara naapo (3 run median), hafte baad field data, RUM,
//                perf budget + Lighthouse CI (regression na ho)
//
// Ek chhota udaharan jo bol sakte ho:
//   "Mere case study me baseline 52 tha. Hero image (3 MB, lazy) ko AVIF 120 KB + fetchpriority
//    karne se LCP 4.8 -> 3.1 s hua. Phir lodash/moment hata kar aur chart lazy karke JS 380 -> 118 KB
//    hua aur TBT 640 -> 150 ms. Har kadam ke baad Lighthouse 3 baar chalaya."`, note:`Jawab ka dhaancha: poochho, naapo, kaaran, sudhaaro, verify. Apne case study ke asli numbers jodna jawab ko bahut mazboot banata hai. Upar ke numbers sirf udaharan hain.`},
  mistakes:[
    `**Seedha \"image compress karo, JS kam karo\"** bol dena (naape bina) aur **desktop/WiFi** ke nazariye se sochna. Pehle poochho aur naapo (field + throttled lab), phir metric ke hisaab se kaaran, phir prioritise.`,
    `**Lab-field ka farak na batana** aur **verify/nigrani bhool jaana.** Bolo ki field (CrUX/RUM) sach hai, lab kaaran; sudhaar ke baad dobara naapo, RUM aur perf budget (Lighthouse CI) lagao.`],
  quiz:[
    {q:`Interview: Mobile par page dheema hai — kaise debug aur fix karoge? (5 kadam)`, a:`**Poochho** (page, users, kab se) → **Naapo** (field CrUX/RUM + lab Lighthouse throttled) → **Kaaran** (metric ke hisaab se: LCP/INP/CLS) → **Sudhaaro** (bada asar, kam mehnat pehle, ek-ek karke) → **Verify + nigrani** (before/after, RUM, budget CI).`},
    {q:`Mobile par khaas kya dhyan? Lab me tez par field me dheema kyun?`, a:`Sasti CPU (JS 4-6x mehnga), dheema network, chhoti screen, touch/INP. Field me **alag device/network, cache, interaction, personalisation, ads/consent** — lab ek control wali setting; isliye dono dekho, throttle karo.`}],
  recap:`5 kadam: poochho, naapo (field pehle, lab throttled), kaaran (LCP/INP/CLS ke hisaab se), sudhaaro (impact/effort, ek-ek), verify + nigrani (RUM, budget). Mobile: sasti CPU, dheema network. Follow-ups: lab vs field, LCP vs INP, CDN, SSR+hydration, third-party, React. Apne case study ke numbers jodo. Zubani jawab taiyar.`,
  can:[`Mobile par dheeme page ko vyavasthit 5-kadam tareeke se debug karne ka jawab 1-2 minute me de sakte ho.`, `Apne project ke asli before/after numbers ke saath jawab ko mazboot bana sakte ho.`]},

{ i:15, slug:'interview-core-web-vitals-improve', icon:'target', title:'Interview: What are Core Web Vitals and how do you improve LCP and CLS?',
  hook:`Ye sawal **\"dhaan ke kheton ki** **teen sehat-jaanch\"** jaisa seedha hai: **\"Teen naap kaun se, kitne par theek, aur do ko kaise sudhaaroge?\"** Interviewer dekhta hai ki tumhe **naam** aur **number** pata hain, aur **sudhaar ke asli upaay** — sirf **definition** nahi. Ye wahi cheez hai jo **pichhle 15 topics ka saar** hai, **ek jawab me.** Aaj ka kaam: **chhota, sahi, number wala** jawab, aur **follow-up** ke liye taiyari.`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Teen metrics + thresholds** ( LCP 2.5 s, INP 200 ms, CLS 0.1 ). (2) **INP ne FID badli** ( taaza jaankari ). (3) **75th percentile, field data** ki samajh. (4) **LCP aur CLS ke asli upaay** ( sirf \"optimise karo\" nahi ). (5) **Naapna** ( kaise ).`,
    `**Jawab 1 — CWV kya hain (30 sec):** \"Core Web Vitals Google ke teen user-experience metrics hain: **LCP** — sabse bada content kitni jaldi dikha, **good ≤ 2.5 s**; **INP** — interaction ke baad screen kitni jaldi badli, **good ≤ 200 ms** ( FID ki jagah aaya ); **CLS** — layout kitna kooda, **good ≤ 0.1**. Ye **asli users ke 75th percentile** par, mobile aur desktop alag judge hote, aur **page experience/ranking ka ek signal** hain.\"`,
    `**LCP kaise sudhaarein (kram me):** LCP ke **4 hisse** — TTFB, load delay, load time, render delay. (1) **TTFB:** CDN/edge, tez server/DB, kam redirects, SSG. (2) **Load delay:** LCP image ko **jaldi khojna** — **lazy nahi**, **[[fetchpriority="high"]]**, **preload**, HTML me [[<img>]] ( JS se nahi ). (3) **Load time:** **AVIF/WebP, srcset+sizes**, sahi size, CDN. (4) **Render delay:** **render-blocking CSS/JS** hatao ( [[defer]], critical CSS ), **font** ( [[font-display]], preload ), CSR ki jagah **SSR/SSG**.`,
    `**CLS kaise sudhaarein (kram me):** (1) **Images/videos/iframes par [[width]]/[[height]]** ya [[aspect-ratio]]. (2) **Ads/embeds/widgets ke liye jagah pehle se** ( [[min-height]] ). (3) **Fonts:** [[font-display]] + **fallback metrics** ( [[size-adjust]] ) / [[next/font]] / preload. (4) **Upar content mat jodo** ( user ke kaam ke bina ) — banner/cookie notice **overlay** ya reserved. (5) **Animation:** [[transform]]/[[opacity]], [[top]]/[[height]] nahi.`,
    `**INP (agar poochhe):** **input delay + processing + presentation.** **Long tasks todo** ( [[scheduler.yield]] ), **bundle chhota** ( splitting ), **third-party idle/facade**, **handler halka** ( [[startTransition]], pehle paint ), **React render kam** ( colocation, memo ), **Web Worker**, **DOM chhota**, [[content-visibility]]. **Naapna:** web-vitals attribution + DevTools Performance.`,
    `**Naapna kaise:** **field:** CrUX/PSI/Search Console/**RUM ( web-vitals )**; **lab:** Lighthouse/WebPageTest/DevTools ( throttled ). **Pehle field ( kya kharaab ), phir lab ( kyun ).** **28-din CrUX** — sudhaar ka asar der se dikhta; apna RUM turant.`,
    `**Udaharan jawab 2 ( LCP aur CLS ke upaay ) ek saans me:** \"LCP ke liye main pehle dekhta hoon LCP element kaun sa aur uske chaar hisse. Aksar hero image hoti hai — to usse lazy nahi karta, [[fetchpriority=high]] aur AVIF/WebP me sahi size [[srcset/sizes]] ke saath deta hoon, render-blocking CSS/JS hata kar, aur TTFB ke liye CDN/SSG. CLS ke liye saari images/embeds par width-height ya aspect-ratio, ads/widgets ke liye slot reserve, aur fonts par font-display aur fallback metrics.\"`,
    `**Follow-up sawal (taiyar raho):** \"**INP ne FID ko kyun badla?**\" ( FID sirf pehli interaction ki shuruaati deri; INP poore jeevan ki sabse dheemi ka poora jawab ). \"**75th percentile kyun?**\" ( sirf tez users nahi — 3 me se 3 ko achha ). \"**Lab me pass, field me fail?**\" ( device/network/cache/interaction ). \"**Hero par lazy kyun nahi?**\" ( LCP late ). \"**SSR se INP badhta/ghatta?**\" ( LCP behtar; hydration INP bigaad sakti — splitting/Server Components ). \"**CLS kab nahi ginta?**\" ( user input ke 500 ms ke andar ke shifts — [[hadRecentInput]] ).`,
    `**Aam galtiyan jawab me:** (1) **FID** ko abhi bhi Core batana. (2) **Thresholds galat/na batana.** (3) \"**Optimise karo**\" bina kaise. (4) **Lighthouse score** ko hi CWV maanna. (5) **Hero par lazy** ko theek batana. (6) **LCP ke sirf image tips** ( TTFB/render-blocking bhool ). (7) **Field/lab/75th percentile** na jaanna.`,
    `**Zubani jawab (yaad karo, apne shabdon me):** \"Core Web Vitals teen metrics hain — LCP, INP, CLS. LCP sabse bada content kab dikha, 2.5 second ke andar good; INP interaction ka jawab, 200 millisecond ke andar good, ye FID ki jagah aaya; CLS layout stability, 0.1 se kam good. Ye asli users ke 75th percentile par naapte hain. LCP sudhaarne ke liye LCP element ko jaldi aur chhota laata hoon — lazy nahi, fetchpriority, AVIF, sahi srcset, render-blocking hata kar aur TTFB sudhaar kar. CLS ke liye width-height, reserved slots, aur font fallback metrics.\"`,
    `**Taiyari:** (1) **Teen number** ( 2.5 s / 200 ms / 0.1 ) rat lo. (2) LCP ke **4 hisse** aur CLS ke **5 upaay** apne udaharan se. (3) Apne **build topic ke asli numbers** jodo. (4) Zubani jawab do baar. (5) **Follow-up** ( FID vs INP, 75th percentile, lab-field, lazy hero ).`
  ],
  code:{demo:false, src:`// ---------- Ek nazar me: thresholds ----------
//   LCP  good <= 2.5 s    needs improvement 2.5-4 s     poor > 4 s
//   INP  good <= 200 ms   needs improvement 200-500 ms  poor > 500 ms
//   CLS  good <= 0.1      needs improvement 0.1-0.25    poor > 0.25
//   (asli users ka 75th percentile; mobile/desktop alag)

// ---------- LCP: hero image ko jaldi aur halka ----------
//  <link rel="preload" as="image" href="/hero-960.avif" fetchpriority="high">   (agar CSS se aati ho)
//  <img src="/hero-960.avif" alt="..." width="1600" height="900"
//       fetchpriority="high" decoding="async">      <!-- loading="lazy" NAHI -->
//  + srcset/sizes, AVIF/WebP, CDN, defer scripts, critical CSS inline, SSG/SSR

// ---------- CLS: jagah pehle se ----------
//  img, video, iframe { max-width:100%; height:auto; }
//  .hero { aspect-ratio: 16 / 9; }
//  .ad-slot { min-height: 250px; }
//  @font-face { font-display: swap; size-adjust: 107%; }   // fallback metrics
//  animation: transform/opacity (top/height nahi)

// ---------- Naapna: web-vitals ----------
import { onLCP, onINP, onCLS } from "web-vitals/attribution";
[onLCP, onINP, onCLS].forEach((fn) =>
  fn((m) => console.log(m.name, Math.round(m.value * 1000) / 1000, m.rating,
                        m.attribution && (m.attribution.element || m.attribution.interactionTarget)))
);

// Zubani sutra: "LCP = sabse bada content (<=2.5s), INP = interaction jawab (<=200ms, FID ki jagah),
//                CLS = layout stability (<=0.1); 75th percentile asli users."`, note:`Teen thresholds yaad rakho aur LCP ke chaar hisse tatha CLS ke upaay udaharan ke saath bolo. [[web-vitals/attribution]] batata hai ki kaun sa element ya interaction kaaran hai. Apne case study ke asli numbers jodna jawab ko mazboot karta hai.`},
  mistakes:[
    `**FID ko abhi bhi Core Web Vital** batana aur **thresholds** na jaanna/galat bolna. LCP ≤ 2.5 s, INP ≤ 200 ms ( FID ki jagah, March 2024 ), CLS ≤ 0.1, asli users ke 75th percentile par.`,
    `LCP ke liye **sirf \"image optimise karo\"** bolna ( TTFB, load delay, render-blocking bhool ) aur **hero par lazy** ko theek batana. LCP ke 4 hisse batao: lazy nahi + [[fetchpriority]] + AVIF/srcset + render-blocking hatao + TTFB.`],
  quiz:[
    {q:`Interview: Core Web Vitals kya hain? Thresholds aur INP-FID ka farak.`, a:`**LCP** (sabse bada content) ≤ **2.5 s**; **INP** (interaction jawab) ≤ **200 ms**; **CLS** (layout kood) ≤ **0.1**; asli users ka **75th percentile**. **INP**, **FID** ki jagah aaya (FID sirf pehli interaction ki shuruaati deri; INP poore jeevan ki sabse dheemi ka poora jawab).`},
    {q:`Interview: LCP aur CLS kaise sudhaarte ho?`, a:`**LCP:** TTFB (CDN/SSG), LCP image ko jaldi khojna (lazy nahi, [[fetchpriority="high"]], preload), AVIF/WebP + [[srcset/sizes]], render-blocking CSS/JS/font hatao, SSR. **CLS:** [[width]]/[[height]] ya [[aspect-ratio]], ads/embeds ka slot reserve, font [[font-display]] + fallback metrics, upar content mat jodo, [[transform]] animation.`}],
  recap:`CWV: LCP ≤2.5s, INP ≤200ms (FID ki jagah), CLS ≤0.1; 75th percentile, mobile/desktop. LCP: TTFB, load delay (lazy nahi, fetchpriority, preload), load time (AVIF, srcset), render delay (blocking, fonts, SSR). CLS: width/height, slot reserve, font metrics, no insert-above, transform. INP: long tasks, splitting, third-party, startTransition. Naapna field+lab. Zubani jawab + number.`,
  can:[`Core Web Vitals ke naam, thresholds aur INP-FID ka farak 1 minute me bata sakte ho.`, `LCP aur CLS ke asli upaay (hero/fetchpriority/AVIF/slots/fonts) udaharan ke saath bata sakte ho.`]},
];
