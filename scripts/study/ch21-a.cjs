// Stage 1.6 · Chapter c1-6-1 (Web Performance & Core Web Vitals) · topics 0-3
module.exports = [
{ i:0, slug:'why-performance-matters', icon:'zap', title:'Why performance matters — conversion, SEO and Google ranking',
  hook:`Sabzi mandi me **do thele** hain. Ek wala **turant** tol kar deta hai, doosre wale par **10 minute** line. Tum kahan jaoge? **Wahi jahan jaldi ho.** Website par bhi yahi hai — bas log **chup-chap chale jaate hain**, tumhe pata bhi nahi chalta. India me bahut log **sasta Android phone aur 4G** par site kholte hain; wahan **3 second** bhi bahut lamba lagta hai. **Performance = user ka samay aur data ka samman.** Aur isse **paisa** (conversion) aur **Google ranking** dono jude hain.`,
  points:[
    `**Performance kya hai:** page **kitni jaldi dikhta**, **kitni jaldi kaam karne lagta**, aur **kitna halka** chalta. Teen sawal: (1) **Kab dikha?** (loading) (2) **Dabane par kitni jaldi jawab?** (interactivity) (3) **Beech me kood to nahi gaya?** (visual stability). Core Web Vitals (agla topic) inhi teen ko naapte hain.`,
    `**Users par asar:** page dheema ho to **bounce** badhta (log wapas chale jaate), **thakaan/jhunjhalahat**, aur **bharosa** ghatta. **Dheemi site = sasti dukaan** jaisi lagti. Khaaskar **pehla hi load** ( **first impression** ) — dobara mauka kam milta.`,
    `**Paise par asar (conversion):** e-commerce me **ek second ki deri = kam khareed.** Bade companies ke published case studies (jaise **web.dev/case-studies**) dikhate ki load time sudhrane par **conversion, sign-up, ya revenue** badha. **Dhyan:** sahi **number** apne site ke **A/B test/analytics** se nikaalo — dusron ke number ko seedha apne par mat maano.`,
    `**SEO aur Google ranking:** Google ne **page experience** (Core Web Vitals sahit) ko **ranking ka ek signal** banaya hai. **Sach:** ye **akela bada factor nahi** — **content ki gunwatta** sabse upar; par **barabar ke content me tez site aage** nikal sakti. Aur **crawl budget**: tez server par Google **zyada pages** padh pata. (Google ki **Search documentation** me nayi baatein dekho — verify.)`,
    `**India ka sach:** **kam RAM wale phone**, **dheema/uchhal-kood 4G**, **mehnga data** (log bade images/videos se bachte). Isliye **\"mere laptop par tez chalta hai\"** kaafi nahi — **throttled phone** par dekho. **Chhoti site = sabko faayda**, khaaskar tier-2/3 shahar ke users.`,
    `**Accessibility aur samaveshan:** tez site **dheeme network/purane device** wale logon ke liye bhi **kaam** karti — ye bhi ek tarah ki **accessibility** hai. **Jitna kam JS/image, utna sabke liye chalega.**`,
    `**Kharcha aur environment:** kam bytes = **server/CDN ka kharcha kam**, **battery kam**, aur **carbon kam** (data transfer bijli leta). **Performance kharche ki bachat bhi hai.**`,
    `**Perf budget (soch):** pehle hi tay karo: \"hamara JS **170 KB** (gzip) se zyada nahi\", \"LCP **2.5 s** ke andar\", \"hero image **150 KB**\". Phir **CI me check** (Lighthouse CI, bundle size). Bina budget ke site **dheere-dheere** bhaari ho jaati (**\"death by a thousand cuts\"**).`,
    `**Perf ek baar ka kaam nahi:** har naya feature/script/image **kuch bhaar** jodta. **Naapo → sudhaaro → dobara naapo → nigrani rakho.** Seekhne ka kram is chapter me: naapna → samajhna (render path) → sudhaarna (image, font, JS, cache, third-party) → React/INP.`,
    `**Galat dharnayein:** (1) \"Optimization bas aakhir me\" — **shuru se** socho. (2) \"Lighthouse 100 = sab theek\" — **lab score** asli users ka nateeja nahi. (3) \"Bas CDN laga do\" — **CDN akela** bhaari JS/images nahi sudhaarta. (4) \"Premature optimization\" ka bahana — **naap kar** sudhaaro, andaze se nahi.`
  ],
  code:{demo:false, src:`// Perf budget ka ek chhota udaharan (soch + check)
//
//   Budget (mobile, mid-range Android, 4G):
//     LCP  <= 2.5 s
//     INP  <= 200 ms
//     CLS  <= 0.1
//     JS   <= 170 KB (gzip, pehle load par)
//     Hero image <= 150 KB
//
// Vite me bundle ka size dekhna:
//   npm run build           // terminal me har file ka gzip size dikhta
//
// Lighthouse CI (budget toot-ne par build fail) — lighthouserc.json ka namoona:
{
  "ci": {
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "total-byte-weight": ["warn", { "maxNumericValue": 500000 }]
      }
    }
  }
}
// (Option ke naam version ke hisaab se badal sakte hain — verify: googlechrome.github.io/lighthouse-ci)`, note:`Budget pehle tay hota hai, phir CI use jaanchta hai. Bina budget ke site dheere-dheere bhaari ho jaati hai. Lighthouse CI ke option naam version ke hisaab se verify karo.`},
  mistakes:[
    `**Sirf apne tez laptop/WiFi par jaanchna.** Asli users ke phone aur 4G alag hain. DevTools me **CPU aur network throttle** karke (ya asli sasta phone par) dekho.`,
    `**\"Optimization aakhir me\"** ya **bina naape andaze se sudhaarna.** Pehle naapo (Lighthouse/DevTools), sabse bade kaaran ko pakdo, phir sudhaaro. Aur dusre ke \"X% conversion\" ko apna maan lena — apne data se jaancho.`],
  quiz:[
    {q:`Website performance kyun zaroori hai? Teen kaaran batao.`, a:`(1) **Users:** dheemi site par bounce badhta, bharosa ghatta. (2) **Paisa:** load time ka **conversion** par asar (apne data se naapo). (3) **SEO:** Google ke page-experience/Core Web Vitals ek signal; tez site crawl aur ranking me madad. Saath me: kam device/network wale users ke liye accessibility.`},
    {q:`Performance budget kya hai aur kyun?`, a:`Pehle se tay seema (jaise LCP 2.5 s, JS 170 KB). CI me check karte taaki **har naya feature site ko dheere-dheere bhaari na kare.** Bina budget ke slow-creep hota hai.`}],
  recap:`Performance = kab dikha, kitni jaldi chala, kya kood gaya. Users (bounce), paisa (conversion — apna data), SEO (ek signal), India ka sach (sasta phone, 4G), accessibility, kharcha. Perf budget + CI. Naapo, sudhaaro, nigrani. Throttled device par jaancho.`,
  can:[`Performance ke business/SEO/user kaaran samjha sakte ho aur ek perf budget likh sakte ho.`, `Samjha sakte ho ki laptop par tez hone ka matlab asli users ke liye tez hona nahi hai.`]},

{ i:1, slug:'core-web-vitals', icon:'activity', title:'Core Web Vitals — LCP, INP and CLS and their pass thresholds',
  hook:`Doctor teen cheezein dekh kar **sehat** batata hai: **BP, sugar, weight.** Teeno theek to \"tum fit ho.\" Google bhi website ki **sehat** teen naapon se dekhta hai — **Core Web Vitals**: (1) **LCP** — **sabse bada hissa kitni jaldi dikha** (loading). (2) **INP** — **dabane par kitni jaldi jawab** (interactivity). (3) **CLS** — **page kood to nahi gaya** (stability). Har ek ka **\"theek\" (good)** ka ek **number** tay hai. Aaj teeno ko **seedhe shabdon** me samjhenge.`,
  points:[
    `**Core Web Vitals kya hain:** Google ke **teen user-experience metrics** jo **asli users** ke anubhav ko naapte hain. Ye **\"web vitals\"** ke andar **sabse zaroori** teen hain; **kuch saal me badalte** hain (jaise **FID ki jagah INP**, March 2024) — **web.dev/vitals** par naya dekho (verify).`,
    `**LCP (Largest Contentful Paint):** screen ke **dikhne wale hisse me sabse bada element** (aksar hero image, bada heading ya video poster) **kab dikha.** **Good: ≤ 2.5 s; Needs improvement: 2.5–4 s; Poor: > 4 s.** Matlab \"**mukhya cheez** kitni jaldi dikhi.\"`,
    `**INP (Interaction to Next Paint):** user ke **click/tap/key** ke baad screen par **agla badlaav dikhne** me kitna waqt. Poore **page ke jeevan** me **sabse dheemi (lagbhag)** interaction ginte. **Good: ≤ 200 ms; NI: 200–500 ms; Poor: > 500 ms.** **FID (sirf pehli interaction ka shuru-ka-deri) ki jagah** aaya — INP **zyada sachcha**.`,
    `**CLS (Cumulative Layout Shift):** page ke chalte waqt **element kitna idhar-udhar kood gaya** (bina user ke kahe). Score = **ek number** (impact × distance). **Good: ≤ 0.1; NI: 0.1–0.25; Poor: > 0.25.** Udaharan: ad ya image late aayi aur **button neeche khisak gaya**, tum galat jagah dab gaye.`,
    `**75th percentile ka niyam:** Google **asli users ke 75%** ke anubhav ko dekhta — **page tab \"good\"** jab **75% visits** good limit ke andar ho. Isliye **sirf ek tez laptop** par theek hona kaafi nahi; **sasti phone wale 25%** bhi ginte. Aur **mobile aur desktop alag** judge hote.`,
    `**LCP me kya lagta:** **chaar hisse:** (1) **TTFB** (server ka pehla jawab), (2) **resource load delay** (image ki khoj kab shuru), (3) **resource load time** (download), (4) **element render delay.** Sudhaar jagah dhoondhne ke liye **in chaaron me se kaun sabse bada** ye dekho (web.dev ka LCP guide — verify).`,
    `**INP me kya lagta:** **teen hisse:** (1) **input delay** (main thread busy tha), (2) **processing time** (tumhara handler), (3) **presentation delay** (render/paint). **Zyadatar** problem **bhaari JS aur long tasks** ki hoti (topic 11).`,
    `**CLS ke aam kaaran:** **width/height ke bina images**, **late aane wale ads/embeds/iframes**, **web fonts ka swap** (alag size), **upar se jodi gayi dynamic content** (banner), animation jo **layout badalti** ([[top]]/[[height]]). Hal: jagah **pehle se** rokna (agle topics me).`,
    `**Baaki zaroori metrics (support):** **TTFB** (server kitni jaldi bola), **FCP** (pehla content dikha), **TBT** (lab me main thread block — INP ka lab-sahayak), **Speed Index**. Ye **Core nahi** par diagnose me kaam aate. **Core teen sirf yehi (abhi): LCP, INP, CLS.**`,
    `**Search me asar:** Core Web Vitals **page experience** ka hissa hain; **sab teen good** hone par page \"passes.\" **Search Console** ka **Core Web Vitals report** URL-groups dikhata. **Dhyan:** content gunwatta sabse upar — **vitals sirf tiebreaker/ek signal** (Google ki baat; verify).`,
    `**Galat dharnayein:** (1) \"Lighthouse me 100 = CWV pass\" — **lab/field alag** (agle topics). (2) \"Sirf LCP dekho\" — **teeno** zaroori. (3) \"CLS = animation\" — sahi **animation (transform/opacity)** CLS nahi badhaati. (4) \"INP = page load\" — INP **interaction** ki deri hai.`
  ],
  code:{demo:false, src:`// Browser me asli vitals naapna: web-vitals library (Google ki)
//   npm i web-vitals
import { onLCP, onINP, onCLS } from "web-vitals";

function send(metric) {
  // asli app me analytics ko bhejo (sendBeacon behtar: page band hone par bhi jaata)
  console.log(metric.name, Math.round(metric.value), metric.rating);
  // navigator.sendBeacon("/analytics", JSON.stringify(metric));
}

onLCP(send);   // good <= 2500 ms
onINP(send);   // good <= 200 ms
onCLS(send);   // good <= 0.1

// Bina library, seedha browser API (samajhne ke liye):
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const last = entries[entries.length - 1];      // sabse naya LCP candidate
  console.log("LCP candidate:", last.startTime, last.element);
}).observe({ type: "largest-contentful-paint", buffered: true });

// Layout shift dekhna:
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (!e.hadRecentInput) console.log("shift", e.value);
  }
}).observe({ type: "layout-shift", buffered: true });`, note:`[[web-vitals]] library asli users ke LCP/INP/CLS naapti hai aur [[rating]] (good / needs-improvement / poor) deti hai. [[hadRecentInput]] wale shifts CLS me nahi ginte (user ne khud kuch kiya tha).`},
  mistakes:[
    `**Sirf ek metric (LCP) sudhaarna** aur INP/CLS ko bhool jaana, ya **lab score ko hi sach** maan lena. Teeno dekho, aur **field data** (asli users) se pushti karo.`,
    `**FID ko ab bhi Core metric** maan lena (March 2024 me INP ne le li), ya CLS ke liye **sahi animation ko doshi** thehrana. INP ko samjho (interaction ki deri) aur animation [[transform]]/[[opacity]] se karo.`],
  quiz:[
    {q:`Core Web Vitals ke teen metrics aur unke \"good\" thresholds batao.`, a:`**LCP** (sabse bada content kab dikha) ≤ **2.5 s**; **INP** (interaction ka jawab) ≤ **200 ms**; **CLS** (layout kood) ≤ **0.1**. 75th percentile asli users par.`},
    {q:`INP, FID se kaise alag aur CLS kab badhta?`, a:`**FID** sirf **pehli** interaction ki **shuruaati deri**; **INP** poore page-jeevan ki **sabse dheemi** interaction ka **poora jawab** (input delay + processing + presentation). **CLS** tab badhta jab element **bina user ke kahe kood** jaate (image bina size, late ad, font swap, upar jodi content).`}],
  recap:`CWV: LCP ≤2.5s (sabse bada content), INP ≤200ms (interaction jawab, FID ki jagah), CLS ≤0.1 (layout stability). 75th percentile asli users, mobile/desktop alag. LCP ke 4 hisse, INP ke 3, CLS ke kaaran (size-less images, ads, fonts, upar content). Support: TTFB/FCP/TBT. [[web-vitals]] library. Content gunwatta sabse upar.`,
  can:[`LCP, INP, CLS ka matlab aur good thresholds samjha sakte ho.`, `[[web-vitals]] library se asli users ke vitals naap kar rating dekh sakte ho.`]},

{ i:2, slug:'measuring-performance-tools', icon:'search', title:'Measuring — Lighthouse, PageSpeed Insights, WebPageTest, Chrome DevTools Performance tab',
  hook:`Doctor **andaze se** dawai nahi deta — pehle **jaanch** (blood test, X-ray) karta hai. Site ke saath bhi yahi: **\"mujhe lagta hai dheema hai\"** kaafi nahi. **Naapne ke auzaar** chahiye: **Lighthouse** (ek tez health-check), **PageSpeed Insights** (Google ka check + asli users ka data), **WebPageTest** (gehri jaanch, alag shahar/phone se), aur **Chrome DevTools Performance tab** (ek-ek millisecond ka X-ray). Aaj **kaun sa auzaar kab**, aur **naapte waqt kya dhyaan rakhein** — sabse zaroori baat: **throttle karo.**`,
  points:[
    `**Lighthouse:** Chrome DevTools me ek tab ([[Lighthouse]]) ya CLI. Page ko **ek baar load** karke **score (0-100)** deta: **Performance, Accessibility, Best Practices, SEO.** Saath me **\"Opportunities/Diagnostics\"** (kya sudhaaro). **Lab data** — ek **simulated** run (Moto G jaisa phone, slow 4G). Chalaane ka tareeka: DevTools → Lighthouse → Mobile → Analyze (**Incognito** me, extensions ke bina).`,
    `**Lighthouse score kaise bante:** Performance score **kai metrics ka wazan wala jod** hai ( **LCP, TBT, CLS, FCP, Speed Index** — wazan version ke hisaab se badalte; verify). **Ek hi number** dekh kar mat chalo — **har metric alag dekho.** **Run-to-run farak** hota (±5-10) — **3 baar chalao, median lo.**`,
    `**PageSpeed Insights (PSI):** **pagespeed.web.dev** — URL daalo. **Do cheezein:** (1) **Field data (CrUX)** — **asli Chrome users** ke pichhle 28 din ka data (agar traffic kaafi ho). (2) **Lab data** — Lighthouse ka run. **Pehle field data dekho** (asli sach), phir lab se **kaaran** dhoondho.`,
    `**WebPageTest:** **webpagetest.org** — **alag shahar/browser/network/phone** chuno (jaise Mumbai, Moto G, 4G). Detail: **waterfall chart** (kaun si file kab aayi), **filmstrip** (har 0.5 s ka screenshot), **repeat view** (cache ke saath), **comparison**. **Gehri jaanch** aur **\"kyun dheema\"** ke liye behtareen.`,
    `**DevTools Performance tab:** **Record** dabao, page load/interaction karo, **Stop.** Dikhta: **Main thread ka flame chart** (kaun sa function kitni der), **long tasks** (50 ms+ laal kone wale), **Network, Frames, Layout shifts, LCP marker.** **INP/long task** dhoondhne ka **sabse shakti-shaali** auzaar (topic 11).`,
    `**DevTools Network tab:** har request ka **size, time, waterfall**, **cache status**, **priority.** **Throttle:** [[Slow 4G]]/[[Fast 3G]]. **\"Disable cache\"** pehle-load ke liye. Dekho: **sabse bade files**, **render-blocking**, **lamba chain**, **cache miss.**`,
    `**Throttling (zaroori):** DevTools me **CPU: 4x/6x slowdown** aur **Network: Slow 4G.** Bina iske tumhara **laptop-WiFi** nateeja **jhootha-tez** dikhaata. Aur **asli sasta Android phone** par **remote debugging** ( [[chrome://inspect]] ) — **sabse sachcha.** (Lighthouse **apna throttling** khud lagata.)`,
    `**Naapne ke niyam:** (1) **Incognito/clean profile** (extensions CPU khaate). (2) **Production build** par ( [[npm run build && npm run preview]] ) — **dev server par nahi.** (3) **Kai baar** chalao, median. (4) **Ek hi badlaav** ke baad dobara naapo ( **A/B** ). (5) **Number likho** (before/after) — portfolio ke kaam aata. (6) **Mobile pehle.**`,
    `**Aur auzaar (jaano):** **web-vitals library** (asli users, topic 3), **Search Console CWV report**, **Chrome UX Report (CrUX)**, **Lighthouse CI** (CI me), **bundle analyzer** (JS ka bojh), **React DevTools Profiler** (render), **Sentry/Datadog RUM** (bade apps), **Treo/CrUX Vis** (compare). **Kaun sa kab:** field = sach; lab = kaaran; DevTools = gehri jaanch.`,
    `**Galtiyan:** (1) **Dev server par naapna** (bahut dheema aur alag). (2) **Ek hi run** par bharosa. (3) **Throttle na karna.** (4) **Lighthouse score ke peeche bhaagna** (asli users bhool). (5) **Cache ke saath/bina** ka farak na dekhna. (6) Naapna **ek jagah se** (sirf apne shahar).`
  ],
  code:{demo:false, src:`// 1) Production build par naapo (dev server par nahi)
//    npm run build && npm run preview        (Vite)
//    npm run build && npm start               (Next.js)

// 2) Lighthouse CLI (CI/script me) — node ke saath
//    npm i -g lighthouse
//    lighthouse https://example.com --preset=perf --only-categories=performance \\
//      --output=json --output-path=./report.json --chrome-flags="--headless"

// 3) Kai run ka median (script)
import { execSync } from "node:child_process";
const scores = [];
for (let i = 0; i < 3; i++) {
  const out = execSync(
    'npx lighthouse http://localhost:4173 --quiet --only-categories=performance ' +
    '--output=json --chrome-flags="--headless"',
    { encoding: "utf8", maxBuffer: 1024 * 1024 * 50 }
  );
  scores.push(Math.round(JSON.parse(out).categories.performance.score * 100));
}
scores.sort((a, b) => a - b);
console.log("scores:", scores, "median:", scores[1]);

// 4) DevTools me (haath se):
//    F12 -> Performance -> (gear) CPU: 4x slowdown, Network: Slow 4G
//    -> Record (Ctrl+E) -> page reload -> Stop
//    Dekho: laal "Long task" kone, LCP marker, Layout Shift (laal patti)

// 5) Asli phone par:  chrome://inspect  (USB debugging se)`, note:`Hamesha production build par aur kai baar chalao (median lo). DevTools me CPU aur network dono throttle karo. Field data (PSI/CrUX) asli sach hai; lab (Lighthouse) kaaran dhoondhne ke liye.`},
  mistakes:[
    `**Dev server par naapna** aur **throttle na karna** (laptop-WiFi nateeja jhootha-tez). Production build par, CPU 4x + Slow 4G ke saath, incognito me, kai baar chalao.`,
    `**Ek hi Lighthouse run ya sirf score** par bharosa, aur **field data (PSI/CrUX) na dekhna.** 3 run ka median lo; pehle field data, phir lab se kaaran dhoondho; har metric alag dekho.`],
  quiz:[
    {q:`Lighthouse, PageSpeed Insights, WebPageTest aur DevTools Performance tab — kab kaun sa?`, a:`**Lighthouse** — tez lab health-check (score + sujhaav). **PSI** — **field data (CrUX) + lab**, URL se. **WebPageTest** — gehri jaanch, alag shahar/phone, waterfall/filmstrip. **DevTools Performance** — main thread, long tasks, INP ki ek-ek ms ki jaanch.`},
    {q:`Naapte waqt kaun si 3 galtiyan na karein?`, a:`**Dev server par naapna**, **throttle na karna** (CPU + network), aur **ek hi run/ek score** par bharosa. Production build, throttled, incognito, 3 run ka median.`}],
  recap:`Naapna zaroori. Lighthouse (lab score + diagnostics, 3 run median), PSI (field CrUX + lab), WebPageTest (alag location/device, waterfall), DevTools Performance (flame chart, long tasks) aur Network tab. Throttle (CPU 4x, Slow 4G), production build, incognito, before/after number. Field = sach, lab = kaaran.`,
  can:[`Lighthouse aur PSI chala kar field/lab data padh sakte ho.`, `DevTools me throttle karke Performance recording se long task aur LCP dhoondh sakte ho.`]},

{ i:3, slug:'lab-vs-field-data', icon:'users', title:'Lab data vs field data (CrUX, web-vitals library, RUM)',
  hook:`Cricket me **nets practice** (lab) aur **asli match** (field) alag hote hain. Nets me **ek jaisi pitch, ek jaisa gendbaaz**, tum 100 banate ho. **Asli match** me **kabhi dhoop, kabhi dhool, alag bowler** — wahan tum 20 banate ho. **Lab data = nets** (control kiya hua, ek hi setting, repeat ho sakta). **Field data = asli match** (asli users, asli phone, asli network). **Google ranking field data se judge karta hai**, isliye dono ka farak samajhna zaroori hai.`,
  points:[
    `**Lab data:** **control ki hui jagah par** naapa gaya — **ek tay device/network/location** (Lighthouse, WebPageTest). **Fayda:** **repeat** ho sakta, **debug** aasaan, **kaaran dikhta**, **deploy se pehle** chala sakte. **Seema:** asli users ke **vividh** halat nahi dikhta; **INP nahi** (interaction chahiye — lab me **TBT** proxy).`,
    `**Field data (RUM — Real User Monitoring):** **asli users ke browser se** aaya data — har ek ki **device/network/location** alag. **Fayda:** **asli sach**; **INP** sahi naapa; **long-tail** dikhta. **Seema:** **kaaran nahi batata** (kyun dheema), **deploy ke baad hi** milta, **kam traffic me data nahi**, **shor** zyada.`,
    `**CrUX (Chrome User Experience Report):** Google ka **public dataset** — **opt-in Chrome users** ka **pichhle 28 din** ka field data, **origin (poori site)** aur **URL** star par. **Kahan dikhta:** **PageSpeed Insights**, **Search Console CWV report**, **CrUX Dashboard/API/BigQuery.** **Google ranking isi data** par. **Dhyan:** **kam traffic wali** site/URL ka data **nahi** hota; aur **sirf Chrome** users.`,
    `**CrUX ka 28-din ka rolling window:** tum sudhaar karke **turant** CrUX me **nahi** dekhoge — **dheere-dheere** (pichhle 28 din ka jod). Isliye **sudhaar ka asar** dekhne ko **ek-do hafte** lagte. **Turant** feedback chahiye to **apna RUM** ya **lab.**`,
    `**web-vitals library se apna RUM:** [[onLCP]], [[onINP]], [[onCLS]] — **asli users** ke naap **apne server/analytics** ko bhejo ([[navigator.sendBeacon]]). Fayda: **har page, har device, har release** ka data, **apne segment** (Android/iOS, shahar, route) me. **Attribution build** ( [[web-vitals/attribution]] ) batata **kaun sa element/kaaran** ( jaise LCP element ya INP ka handler ) — **bahut kaam ka.**`,
    `**Lab aur field me farak kyun aata:** (1) **Device/network alag** (lab me ek hi). (2) **Cache** (asli users ke paas cache; lab me aksar khaali). (3) **Interaction/scroll/login** (lab nahi karta). (4) **Personalized/A-B content.** (5) **Ads/consent popups** (field me). (6) **CrUX me sirf Chrome** aur 75th percentile. (7) **Lab ek hi run.** Isliye **dono saath dekho**, **ek par bharosa nahi.**`,
    `**Kaam ka tareeka (workflow):** (1) **Field** se dekho **kaun sa metric/page/device kharaab** (PSI/CrUX/RUM). (2) **Lab** me us page ko **reproduce** karo (throttle ke saath) aur **kaaran** dhoondho. (3) **Sudhaaro**, lab me **pushti.** (4) **Deploy**, field me **hafte baad** asar dekho. **Field = kya, lab = kyun.**`,
    `**Segmentation:** field data me **mobile vs desktop**, **device**, **desh/shahar**, **connection**, **route**, **naya vs wapas aaya** — **alag** dekho. **Average chhupaata** hai; **75th percentile** ya **p95** dekho. Ek **average 2 s** ke peeche **p75 5 s** chhupa ho sakta.`,
    `**Privacy aur kharcha:** RUM me **personal data mat bhejo** (URL ke query me email, etc.); **sampling** (10% users) se kharcha kam; **consent/GDPR/DPDP** ka dhyan (verify). **Bade tools:** Sentry, Datadog RUM, SpeedCurve, Vercel Speed Insights, Cloudflare Web Analytics. **Shuruaat:** **web-vitals + apna chhota endpoint.**`,
    `**Galtiyan:** (1) **Sirf lab** par bharosa (\"Lighthouse 95, par Google ko poor\"). (2) **Sirf field** (kaaran nahi pata). (3) **CrUX me turant asar** ki ummeed. (4) **Average** dekhna. (5) **Kam traffic** par CrUX na milne par \"data kharaab\" samajhna — sirf **data hi nahi** hai (lab/RUM chuno).`
  ],
  code:{demo:false, src:`// Apna RUM: web-vitals se asli users ke naap bhejo
import { onLCP, onINP, onCLS, onTTFB } from "web-vitals/attribution";

function report(metric) {
  const body = JSON.stringify({
    name: metric.name,                 // "LCP" | "INP" | "CLS" | "TTFB"
    value: metric.value,
    rating: metric.rating,             // good | needs-improvement | poor
    id: metric.id,                     // ek page-load ki pehchaan
    // attribution: kaun sa element / kaaran
    detail: metric.attribution && {
      element: metric.attribution.element || metric.attribution.interactionTarget,
    },
    page: location.pathname,           // personal data (query/email) NAHI
    conn: navigator.connection && navigator.connection.effectiveType, // 4g, 3g...
  });
  // sendBeacon: page band hone par bhi jaata
  if (!navigator.sendBeacon("/api/vitals", body)) {
    fetch("/api/vitals", { method: "POST", body, keepalive: true });
  }
}
onLCP(report); onINP(report); onCLS(report); onTTFB(report);

// Server par (Next.js route handler) — apna chhota collector (naqli)
// export async function POST(req: Request) {
//   const m = await req.json();
//   console.log(m.name, m.rating, m.value, m.page);   // asli me database/analytics
//   return new Response(null, { status: 204 });
// }

// CrUX ka public data: pagespeed.web.dev (URL daalo) ya CrUX API (key chahiye).`, note:`Apna RUM chhota sa endpoint + [[web-vitals]] se shuru ho jaata hai. Query string/email jaisa personal data mat bhejo. [[web-vitals/attribution]] batata ki kaun sa element ya handler kaaran hai.`},
  mistakes:[
    `**Sirf lab (Lighthouse 95) par bharosa** jab CrUX me page poor hai, ya **sudhaar ka asar CrUX me turant** dhoondhna (28-din ka window). Field se pehchano, lab me kaaran, aur asar ke liye ek-do hafte ya apna RUM.`,
    `**Average** dekhna (p75/p95 chhup jaate) aur RUM me **personal data** bhejna (URL query me email). Percentile dekho, segments alag karo, URL se query hatao.`],
  quiz:[
    {q:`Lab data aur field data me kya farak? Google ranking kis par?`, a:`**Lab** = control ki hui jagah ek tay setting (Lighthouse) — repeat, debug, kaaran; INP nahi. **Field** = asli users (CrUX/RUM) — asli sach, INP, par kaaran nahi batata. **Google CrUX (field, 28-din, 75th percentile)** dekhta.`},
    {q:`CrUX kya hai aur uska data turant kyun nahi badalta? Apna RUM kaise?`, a:`**CrUX** = Chrome users ka public field dataset, **28-din rolling**, isliye sudhaar ka asar dheere dikhta. **Apna RUM:** [[web-vitals]] ([[onLCP/onINP/onCLS]]) + [[sendBeacon]] se apne endpoint par (personal data ke bina).`}],
  recap:`Lab (control, repeat, kaaran, INP nahi) vs field (asli, INP, kaaran nahi). CrUX = 28-din rolling Chrome field data (PSI, Search Console), Google isi par. Apna RUM: web-vitals + attribution + sendBeacon. Farak ke kaaran: device, cache, interaction. Kaam: field se pehchano, lab me debug, deploy, field me pushti. p75/p95, segmentation, privacy.`,
  can:[`Lab aur field data ka farak aur CrUX ki 28-din wali seema samjha sakte ho.`, `[[web-vitals]] se apna chhota RUM bhej sakte ho aur p75 se judge kar sakte ho.`]},
];
