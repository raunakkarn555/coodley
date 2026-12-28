// Stage 1.6 · Chapter c1-6-1 (Web Performance & Core Web Vitals) · topics 4-7
module.exports = [
{ i:4, slug:'critical-rendering-path', icon:'branch', title:'Critical rendering path — parsing, render-blocking CSS/JS, async and defer',
  hook:`Chai ki dukaan par **order** aata hai: pehle **doodh ubaalo**, **patti daalo**, **cheeni**, tab **glass me daalo**. Agar **cheeni ka dabba band godown me** ho aur tum **uski chaabi ka intezaar** karo, to **poori chai ruki** rahegi. Browser ko bhi page dikhane ke liye **kuch zaroori kadam** lene padte hain: **HTML padho → CSS padho → tab screen par ankit karo.** Jo cheez **is raste me rukawat** banti hai wo **render-blocking** hai. **Critical rendering path = pehla pixel dikhne tak ka zaroori raasta.** Aaj dekhenge **browser kya karta hai** aur **async/defer se rukawat kaise hataate hain.**`,
  points:[
    `**Browser ka kaam (kramwar):** (1) **HTML download** → **parse** karke **DOM** (tree) banata. (2) **CSS** milne par **CSSOM** (style tree). (3) **DOM + CSSOM = Render tree** (jo dikhna hai). (4) **Layout** (kaun kahan, kitna bada). (5) **Paint** (pixel bharna). (6) **Composite** (layers jodna). **Pehla pixel isi ke baad.**`,
    `**CSS render-blocking hai:** browser **CSS aane tak render nahi** karta (warna **bina-style ka flash** dikhta). Isliye **[[<link rel="stylesheet">]]** page ko **rokta** hai jab tak download+parse na ho. **Hal:** CSS **chhota** rakho, **critical CSS** (upar dikhne wali) **inline**, baaki **baad me**.`,
    `**JavaScript parser-blocking hai:** [[<script src="a.js">]] (bina attribute) mile to browser **HTML parse rok deta**, script **download+chalata**, tab aage badhta (kyunki script DOM badal sakti — [[document.write]]). **Aur** script **CSS ka intezaar** bhi karti (CSSOM chahiye ho sakta). Ye **sabse bada rukawat**. Isliye **script ko [[</body>]] se pehle** ya **[[defer]]/[[async]]** ke saath do.`,
    `**[[defer]]:** [[<script defer src="app.js">]] — **download parse ke saath saath** (rukawat nahi), par **chalta HTML parse khatam hone ke baad** (DOMContentLoaded se pehle), aur **order me** (jaise likhe). **Zyadatar app scripts ke liye behtar.** **Sirf external** ([[src]]) scripts par.`,
    `**[[async]]:** [[<script async src="x.js">]] — **download parse ke saath**, par **download hote hi turant chalta** (parse **rok kar**), **order ki guarantee nahi.** **Swatantra scripts** (analytics, ads) ke liye. **Dhyan:** doosre script par nirbhar ho to **galat order** me chal sakta.`,
    `**[[type="module"]]:** **ES modules apne aap [[defer]] jaisi** hain. [[<script type="module" src="main.js">]] — rukawat nahi. Vite ka output aise hi. [[async]] bhi laga sakte (module ke saath).`,
    `**Teeno ek nazar me:** **normal** — parse rukta, turant chalta. **[[defer]]** — rukawat nahi, parse ke baad, order me. **[[async]]** — rukawat nahi download me, par turant chalta (parse rok kar), order nahi. **Rule:** **defer** apne scripts ke liye; **async** swatantra third-party; **normal** lagbhag kabhi nahi (head me).`,
    `**CSS me tarkeeb:** (1) **Critical CSS inline** [[<style>]] me, baaki [[<link rel="preload" as="style" onload="this.rel='stylesheet'">]] (CSP me inline handler ka dhyan) ya **alag media**: [[<link rel="stylesheet" href="print.css" media="print">]] — **render-blocking nahi** (sirf print par). (2) **@import mat** (chain banata, dheema). (3) **Kam CSS** (unused hatao — Coverage tab). (4) **Fonts/images CSS se** dhundhi jaati (**late discovery** — preload se).`,
    `**Resource discovery (khoj) aur preload scanner:** browser ek **preload scanner** chalata jo HTML me aage dekhkar **images/scripts/CSS** ki **download pehle shuru** kar deta. **Par** CSS ke andar ke [[background-image]], [[@font-face]], [[import()]] aur JS se bane [[<img>]] ko wo **nahi dekh paata** — **late discovery** (LCP dheema). **Hal:** [[<link rel="preload">]] / [[fetchpriority="high"]] (topic 5).`,
    `**Resource hints:** [[<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>]] (server se pehle se connection), [[dns-prefetch]] (sirf DNS), [[preload]] (is page ko **abhi chahiye** — sahi hone par), [[prefetch]] (agle page ke liye **fursat me**), [[modulepreload]] (ES module). **Zyada preload = ulta** (bandwidth baant jaata) — **sirf LCP/zaroori** cheezon par.`,
    `**Server-side ka asar:** **TTFB** (server ka pehla jawab) **sabse pehla kadam** — dheema server = sab dheema. **HTML ko jaldi bhejo** (streaming, [[Suspense]]), **compression (gzip/brotli)**, **CDN**. **Early Hints** ([[103]]) aur [[Link: preload]] header — (verify).`,
    `**React/SPA ka sach:** CSR app me HTML **khaali** ([[<div id="root">]]) aur sab **JS download+chale+render** ke baad dikhta — **critical path bahut lamba.** Isliye **SSR/SSG** (Next.js) ya **code-splitting + preload** soch kar. **Naapo:** Performance tab me **kab pehla paint/LCP**.`
  ],
  code:{demo:false, src:`<!doctype html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Coodley</title>

  <!-- Server se pehle se connection (fonts/CDN ke liye) -->
  <link rel="preconnect" href="https://cdn.example.com" crossorigin>

  <!-- Critical CSS inline: upar dikhne wala hissa turant -->
  <style>
    body{margin:0;font-family:system-ui,sans-serif}
    .hero{min-height:60vh;display:grid;place-items:center}
  </style>

  <!-- Baaki CSS: print par hi, isliye render-blocking NAHI -->
  <link rel="stylesheet" href="/print.css" media="print">
  <!-- Asli CSS (blocking, par chhota rakho) -->
  <link rel="stylesheet" href="/app.css">

  <!-- Apni script: defer (rukawat nahi, parse ke baad, order me) -->
  <script defer src="/app.js"></script>

  <!-- Swatantra third-party: async (turant chale jab aaye) -->
  <script async src="https://analytics.example.com/a.js"></script>

  <!-- ES module: apne aap defer jaisa -->
  <script type="module" src="/main.js"></script>
</head>
<body>
  <main class="hero"><h1>Namaste</h1></main>

  <!-- GALAT: head me normal script = parse rukega
  <script src="/slow.js"></script> -->
</body>
</html>

<!-- DevTools -> Performance -> Reload: "Parse HTML" ke beech beech "Evaluate Script" dikhe to blocking hai.
     Coverage tab (Ctrl+Shift+P -> "Coverage"): kitna CSS/JS unused hai. -->`, note:`Apni scripts par [[defer]], swatantra third-party par [[async]], aur head me normal script nahi. CSS render-blocking hai — chhota rakho, critical hissa inline, aur [[media="print"]] wali file blocking nahi.`},
  mistakes:[
    `**Head me normal [[<script src>]]** (parse rukta) aur **[[async]] ko order-wale scripts par** lagana (galat order me chalta). Apni scripts par [[defer]]/[[type="module"]]; [[async]] sirf swatantra scripts par.`,
    `**CSS me [[@import]]** chain banana aur **bahut zyada [[preload]]** karna (bandwidth baant jaata). Seedha [[<link>]], unused CSS hatao, aur [[preload]] sirf LCP/zaroori cheezon par.`],
  quiz:[
    {q:`Critical rendering path ke kadam aur render-blocking resources kaun se hain?`, a:`HTML → **DOM**, CSS → **CSSOM**, dono → **render tree** → layout → paint → composite. **CSS render-blocking**; normal **[[<script>]] parser-blocking** (aur CSS ka intezaar). Inhe chhota/inline/[[defer]] karke rukawat hataate.`},
    {q:`[[defer]] aur [[async]] me farak? Kab kaun sa?`, a:`Dono download me rukawat nahi. **[[defer]]** — parse ke **baad**, **order me** (apni scripts). **[[async]]** — download hote hi **turant** chalta, **order nahi** (swatantra third-party). Normal script parse rok deti.`}],
  recap:`Browser: HTML→DOM, CSS→CSSOM, render tree, layout, paint. CSS render-blocking, normal script parser-blocking. [[defer]] (parse ke baad, order), [[async]] (turant, order nahi), [[type="module"]] = defer. Critical CSS inline, [[@import]] nahi, unused hatao. Preload scanner aur late discovery; [[preconnect]]/[[preload]]/[[prefetch]] sambhal kar. TTFB aur SSR/SSG.`,
  can:[`Render-blocking CSS/JS pehchan kar [[defer]]/[[async]]/inline-critical-CSS se hata sakte ho.`, `[[preload]]/[[preconnect]] ka sahi upyog aur late-discovered resources ki pehchan kar sakte ho.`]},

{ i:5, slug:'image-optimisation-performance', icon:'image', title:'Image optimisation — WebP/AVIF, responsive srcset, lazy loading, width and height attributes',
  hook:`Tum **shaadi ki photo WhatsApp par bhejte ho** — wo **chhoti (compress)** ho jaati hai aur **3 second me khul** jaati hai. Agar **original 25 MB** bhejte to **ghanta lagta.** Website par **images aksar sabse bhaari** cheez hoti hain — page ke **aadhe se zyada bytes** — aur **LCP ka sabse bada gunahgaar.** Isliye **sahi format (WebP/AVIF), sahi size (srcset), sahi samay (lazy), sahi jagah (width/height)** — chaaron cheezein. **Ek achha image-optimisation poore site ko bahut tez** kar deta hai.`,
  points:[
    `**Image bhaari kyun:** ek phone ki photo **3-5 MB**, jabki screen par **300 px** chaudi dikhti. Browser **poori file download** karta phir chhota dikhata — **bekaar bytes.** **Optimisation** = **sahi format + sahi chaudai + sahi quality + sahi samay.**`,
    `**Format chunav:** **JPEG** (photos, purana), **PNG** (transparency, graphics — bhaari), **WebP** (JPEG se ~25-35% chhota, lagbhag **sab browsers** par), **AVIF** (WebP se bhi chhota, **naya**, thoda dheema encode; support ab achha — verify), **SVG** (logo/icons — vector, bahut chhota). **Niyam:** photo → **AVIF/WebP (fallback JPEG)**; logo/icon → **SVG**; animation → **video** ([[mp4/webm]]), GIF nahi (bahut bhaari).`,
    `**[[<picture>]] se format fallback:** [[<picture><source type="image/avif" srcset="a.avif"><source type="image/webp" srcset="a.webp"><img src="a.jpg" alt="..." width="800" height="600"></picture>]] — browser **pehla jo samajh sake** wahi uthata. **[[img]] zaroori** (alt aur fallback).`,
    `**Responsive images — [[srcset]] aur [[sizes]]:** [[<img srcset="s-480.jpg 480w, s-800.jpg 800w, s-1200.jpg 1200w" sizes="(max-width: 600px) 100vw, 50vw" src="s-800.jpg" alt="...">]]. **[[w]]** = file ki chaudai; **[[sizes]]** = image screen par **kitni chaudi** dikhegi. Browser dono dekh kar **sahi file** utaarta (phone par chhoti, retina par badi). **[[sizes]] ke bina browser sabse badi utaar leta** — sabse aam galti.`,
    `**Density (retina):** [[srcset=\"a.jpg 1x, a@2x.jpg 2x\"]] — **fixed size** wali image ke liye. **Fluid** (container ke hisaab se) me [[w]] + [[sizes]]. **Zyada se zyada 2x** kaafi (3x par bytes bahut badhte, farak kam dikhta).`,
    `**[[width]] aur [[height]] attributes (CLS):** [[<img width="800" height="600">]] — browser **load se pehle** aspect-ratio se **jagah rok leta**, isliye image aane par **layout kood nahi** (**CLS ≈ 0**). **CSS me** [[img{max-width:100%;height:auto}]] — responsive bhi aur ratio bhi. Modern: [[aspect-ratio: 4 / 3]]. **Ye sabse aasaan CLS sudhaar.**`,
    `**Lazy loading:** [[<img loading="lazy">]] — **screen ke paas aane par hi** download. **Neeche ki images** par lagao. **LCP/hero (upar dikhne wali) par KABHI nahi** — wo **late** ho jaayegi aur **LCP bigdega.** Iframe par bhi ([[loading="lazy"]]). [[decoding="async"]] — decode main thread rok kar nahi.`,
    `**LCP image ko tez karna:** (1) **Lazy mat karo.** (2) [[fetchpriority="high"]]: [[<img src="hero.avif" fetchpriority="high">]] — browser use **upar ki priority** se laaye. (3) **Preload** (agar CSS/JS se aati ho): [[<link rel="preload" as="image" href="hero.avif" fetchpriority="high">]] (srcset ke saath [[imagesrcset]]). (4) **Sahi size/format**, **CDN.** (5) **Server-render** (HTML me [[<img>]] ho, JS se na bane).`,
    `**Compression ka santulan:** **quality 70-80** aksar aankh ko farak nahi. **Naapo:** [[Squoosh]] (squoosh.app) se **side-by-side** dekh kar. Tools: **sharp** (Node), **ImageMagick**, **Squoosh CLI**, **Vite plugins ( [[vite-imagetools]] )**, **Next.js [[<Image>]]** (apne aap), **Cloudinary/imgix/Cloudflare Images** (CDN par on-the-fly). **Metadata hatao** (EXIF).`,
    `**Aur kaam ki cheezein:** **Sprite/SVG icons** (kai chhote icons ke liye), **CSS background images** par bhi nazar (preload scanner nahi dekhta), **placeholder** (LQIP/blurhash/dominant color) — **pehle halka dikhao**, **art direction** ([[<picture media>]] — mobile par alag crop), **video poster** optimise, **CDN cache** (long Cache-Control).`,
    `**Galtiyan:** (1) **Hero par [[loading="lazy"]]** (LCP bigdega). (2) **[[sizes]] na dena.** (3) **[[width]]/[[height]] na dena** (CLS). (4) **Original photo seedha** upload. (5) **PNG photo ke liye** (bahut bhaari). (6) **GIF animation.** (7) **Zaroorat se badi** (3000 px jahan 600 dikhe). (8) **[[alt]] bhoolna** (accessibility).`
  ],
  code:{demo:false, src:`<!-- 1) HERO (LCP): lazy NAHI, high priority, sahi size, dimensions -->
<picture>
  <source type="image/avif"
          srcset="/img/hero-480.avif 480w, /img/hero-960.avif 960w, /img/hero-1600.avif 1600w"
          sizes="100vw">
  <source type="image/webp"
          srcset="/img/hero-480.webp 480w, /img/hero-960.webp 960w, /img/hero-1600.webp 1600w"
          sizes="100vw">
  <img src="/img/hero-960.jpg" alt="Garam chai ki pyali"
       width="1600" height="900"
       fetchpriority="high" decoding="async">
</picture>

<!-- 2) Neeche ki image: lazy + dimensions (CLS nahi) -->
<img src="/img/card-400.webp"
     srcset="/img/card-400.webp 400w, /img/card-800.webp 800w"
     sizes="(max-width: 600px) 100vw, 400px"
     alt="Masala chai"
     width="800" height="600"
     loading="lazy" decoding="async">

<style>
  img { max-width: 100%; height: auto; }   /* responsive + ratio bacha rahe */
</style>

<!-- 3) Agar hero CSS background hai (preload scanner nahi dekhta) -->
<link rel="preload" as="image" href="/img/hero-960.avif" fetchpriority="high">

<!-- 4) Terminal: sharp se resize + AVIF (Node)
//   npm i sharp
//   import sharp from "sharp";
//   await sharp("hero.jpg").resize(960).avif({ quality: 55 }).toFile("hero-960.avif");
-->`, note:`Hero (LCP) image par lazy nahi, [[fetchpriority="high"]] lagao; neeche ki images par [[loading="lazy"]]. [[width]]/[[height]] CLS rokte hain aur [[sizes]] ke bina browser sabse badi file utaar leta hai.`},
  mistakes:[
    `**Hero/LCP image par [[loading="lazy"]]** lagana (LCP bigdega) aur **[[width]]/[[height]] na dena** (CLS). Upar dikhne wali par lazy nahi + [[fetchpriority="high"]]; sab images par dimensions.`,
    `**[[srcset]] ke saath [[sizes]] na dena** (browser sabse badi utaarta) aur **photo ke liye PNG/GIF animation.** [[sizes]] do; photos AVIF/WebP, animation video (mp4/webm), logo SVG.`],
  quiz:[
    {q:`Image optimisation ke chaar mukhya hisse kaun se hain?`, a:`**Format** (AVIF/WebP/SVG), **size** ([[srcset]] + [[sizes]], zaroorat se badi nahi), **timing** ([[loading="lazy"]] neeche ki par; hero par nahi, [[fetchpriority]]), aur **jagah** ([[width]]/[[height]] se CLS nahi).`},
    {q:`[[srcset]], [[sizes]] aur [[width]]/[[height]] kya karte hain?`, a:`[[srcset]] alag-alag chaudai ki files batata; [[sizes]] batata ki image screen par kitni chaudi dikhegi — browser sahi file chunta. [[width]]/[[height]] load se pehle **jagah rok** leta (CLS ≈ 0).`}],
  recap:`Image sabse bhaari. Format: AVIF/WebP (fallback JPEG), SVG, video (GIF nahi). [[<picture>]] fallback. [[srcset]]+[[sizes]] sahi size. [[width]]/[[height]] + [[aspect-ratio]] (CLS). [[loading="lazy"]] sirf neeche ki; hero par [[fetchpriority="high"]]/preload. Quality 70-80 naap kar. Tools: sharp, Squoosh, CDN. [[alt]] zaroori.`,
  can:[`Hero aur neeche ki images ko sahi format, [[srcset]]/[[sizes]], lazy/priority aur dimensions ke saath laga sakte ho.`, `Image ko sharp/Squoosh se compress kar ke LCP aur CLS sudhaar sakte ho.`]},

{ i:6, slug:'font-optimisation', icon:'type', title:'Font optimisation — font-display, preload, subsetting, variable fonts',
  hook:`Tum shaadi ka **card chhapne** gaye. Chhapai wala bola \"**design aane tak khaali card** dikhaunga.\" Ya bola \"**pehle simple likhai** dikha deta hoon, design aane par badal dunga.\" **Pehla (khaali)** = **FOIT** (text gayab), **doosra (badal)** = **FOUT** (text pehle simple font me, phir badla). **Web fonts** (Google Fonts, custom) ke saath yahi hota — aur **text late dikhna** ya **font badalte hi layout hilna** (CLS) dono kharaab. **Font optimisation = text jaldi dikhana aur hilne na dena.**`,
  points:[
    `**Font ka bojh:** ek font file **20-200 KB**; **kai weights/styles** = kai files. **Late discovery:** font ka URL **CSS ke andar** ([[@font-face]]) hota, CSS aane ke baad hi browser use dhundhta aur **text dikhne par** hi download shuru — **late.** Isliye **LCP aur CLS** dono par asar (**text LCP element** ho to khaas).`,
    `**FOIT vs FOUT:** **FOIT** (Flash of Invisible Text) — font aane tak **text gayab** (3 second tak). **FOUT** (Flash of Unstyled Text) — **fallback font me turant text**, font aane par **badal.** **FOUT behtar** (content padha ja sakta). Aur badalte waqt **layout kood** sakta (alag font ka size) — **CLS.**`,
    `**[[font-display]] (sabse aasaan sudhaar):** [[@font-face { font-family:"Inter"; src:url(/f/inter.woff2) format("woff2"); font-display: swap; }]]. **[[swap]]** — fallback turant, font aane par badal (FOUT; text jaldi, par CLS ka khatra). **[[optional]]** — **chhota window**: font **jaldi na aaye to fallback hi rahe** (CLS nahi, par pehli visit par font na dikhe). **[[fallback]]** — beech ka. **[[block]]** — FOIT (bachna). **Aam salaah: [[swap]]** ya (design se jyada CLS bachana ho to) **[[optional]].**`,
    `**Format: [[woff2]]:** **sabse chhota** (brotli), **sab modern browsers** par. **Sirf woff2** do (woff/ttf/eot ki zaroorat nahi). [[format("woff2")]] likho.`,
    `**Preload (late discovery hatao):** [[<link rel="preload" href="/f/inter.woff2" as="font" type="font/woff2" crossorigin>]] — browser font **turant** dhundh kar laaye, CSS ka intezaar nahi. **[[crossorigin]] zaroori** (same-origin font par bhi) — warna **dobara download.** **Sirf zaroori (upar ke) font** preload; sab nahi.`,
    `**Subsetting (chhota karo):** font me **hazaaron glyphs** (har bhasha). Tum **sirf Latin (aur Devanagari agar chahiye)** use karte. **Subset** karke **file bahut chhoti.** **[[unicode-range]]:** [[@font-face { ... unicode-range: U+0000-00FF; }]] — browser **sirf zaroorat** par file laaye. Tools: **glyphhanger**, **pyftsubset (fonttools)**, **Google Fonts** (apne aap subset). **Hindi site** me Devanagari alag file.`,
    `**Variable fonts:** **ek hi file** me **kai weights/widths** ([[font-weight: 100–900]]). **Kai static files (400, 500, 700)** ki jagah **ek variable file** (aksar chhoti kul milakar). [[@font-face { font-weight: 100 900; src: url(inter-var.woff2) }]]. Fayda: kam requests, **smooth weight**. **Dhyan:** kam weights chahiye to static hi chhota ho sakta — **naapo.**`,
    `**Self-host vs Google Fonts:** **Self-host** (apne server/CDN) — **extra connection nahi**, **cache control apna**, **privacy** (Google ko IP nahi), **GDPR** ke saaf. **Google Fonts** — aasaan, par **doosre domain** ka connection ( [[preconnect]] chahiye ). **Aaj aam salaah: self-host** (Fontsource npm, ya **Next.js [[next/font]]** — apne aap self-host + preload + size-adjust).`,
    `**CLS rokna — fallback ko mila do:** fallback aur web font ka **size/lambai alag** to swap par **kood**. **[[size-adjust]], [[ascent-override]], [[descent-override]], [[line-gap-override]]** ( [[@font-face]] me fallback ke liye ) se **fallback ko web font jaisa naapo.** **Next.js [[next/font]]** ye **apne aap** karta. Ya **system font stack** (zero download): [[font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif]].`,
    `**Kam karo:** (1) **kam families/weights** (2-3 kaafi). (2) **Icon fonts hatao** → **SVG** (accessible, chhote). (3) **Zaroori text ke liye system font**, display/heading ke liye custom. (4) **[[font-display]] sab [[@font-face]] par.** (5) **Third-party font CSS** ko bhi dhyan (render-blocking).`,
    `**Galtiyan:** (1) **Kai weights ki alag files** bina zaroorat. (2) **[[font-display]] na dena** (FOIT). (3) **Preload me [[crossorigin]] bhoolna** (do baar download). (4) **Sab font preload** karna. (5) **Poora font (subset nahi)** — Hindi+Latin+Cyrillic sab. (6) **Icon fonts** (bhaari, a11y kharab). (7) **Fallback ka size mel na khana** (CLS).`
  ],
  code:{demo:false, src:`<!-- 1) Zaroori font ko preload (crossorigin ZAROORI) -->
<link rel="preload" href="/fonts/inter-var-latin.woff2"
      as="font" type="font/woff2" crossorigin>

<style>
  /* 2) Variable font: ek file, kai weights; sirf Latin subset */
  @font-face {
    font-family: "Inter";
    src: url("/fonts/inter-var-latin.woff2") format("woff2");
    font-weight: 100 900;          /* variable range */
    font-style: normal;
    font-display: swap;            /* text turant (fallback), phir badal */
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F;  /* Latin */
  }

  /* 3) Fallback ko web font jaisa naapo (CLS kam) */
  @font-face {
    font-family: "Inter Fallback";
    src: local("Arial");
    size-adjust: 107%;
    ascent-override: 90%;
    descent-override: 22%;
    line-gap-override: 0%;
  }

  body {
    font-family: "Inter", "Inter Fallback", system-ui, sans-serif;
  }
  h1 { font-weight: 700; }          /* variable font se koi bhi weight */
</style>

<!-- 4) Next.js me ye sab apne aap:
//   import { Inter } from "next/font/google";
//   const inter = Inter({ subsets: ["latin"], display: "swap" });
//   <body className={inter.className}>
//   (self-host + preload + size-adjust apne aap) -->

<!-- 5) Subset banana (terminal, fonttools):
//   pip install fonttools brotli
//   pyftsubset Inter.ttf --unicodes="U+0000-00FF" --flavor=woff2 --output-file=inter-latin.woff2 -->`, note:`[[font-display: swap]] text jaldi dikhata hai, preload (crossorigin ke saath) late discovery hatata hai, subset + variable font bytes ghatate hain, aur fallback ka [[size-adjust]] swap par layout kood ko kam karta hai. [[next/font]] ye sab khud karta hai.`},
  mistakes:[
    `**[[font-display]] na dena** (FOIT) ya **preload me [[crossorigin]] bhoolna** (font do baar download). [[font-display: swap]] (ya [[optional]]) sab [[@font-face]] par; preload me [[crossorigin]] zaroor.`,
    `**Kai weights ki alag files, poora (bina subset) font, aur icon fonts.** Variable font/kam weights, subset ([[unicode-range]]), aur icons ke liye SVG. Aur fallback ka size mel na karne se **CLS** — [[size-adjust]] ya [[next/font]].`],
  quiz:[
    {q:`FOIT aur FOUT kya hain? [[font-display]] ki kaun si values kab?`, a:`**FOIT** = font aane tak text gayab; **FOUT** = fallback me text, phir badal. **[[swap]]** (text turant; CLS ka khatra), **[[optional]]** (jaldi na aaye to fallback hi — CLS nahi), [[block]] (FOIT — bachna).`},
    {q:`Font ko tez kaise karein? Chaar upaay.`, a:`**woff2** + **subset** ([[unicode-range]]) / **variable font**; **preload** ([[crossorigin]] ke saath) zaroori font; **self-host** ([[next/font]]); **[[font-display: swap]]** + fallback ka [[size-adjust]]; kam weights, icons SVG.`}],
  recap:`Font late-discovered aur bhaari. FOIT vs FOUT; [[font-display]] ([[swap]]/[[optional]]). Sirf woff2; subset ([[unicode-range]], glyphhanger); variable font; preload ([[crossorigin]]); self-host ([[next/font]]); fallback [[size-adjust]] (CLS); kam weights, icon fonts hatao, system font stack.`,
  can:[`[[@font-face]] me [[font-display]], woff2, [[unicode-range]] aur preload sahi laga sakte ho.`, `Variable/self-hosted font aur fallback metrics se text jaldi dikha kar CLS kam kar sakte ho.`]},

{ i:7, slug:'javascript-cost-bundles', icon:'cpu', title:'JavaScript cost — code splitting, tree shaking, dynamic import, bundle analysis',
  hook:`Ek **kilo cheeni** aur ek **kilo kapaas** dono ka wazan barabar, par **kapaas kitni jagah gheregi?** Ek hi baat — **JavaScript ka bhaar sirf download ka nahi.** **Download** (network) + **parse/compile** (CPU) + **execute** (CPU) + **memory.** **Sasti phone par** ye **bahut dheema** hota. 200 KB image aur 200 KB JS **barabar nahi** — **JS bahut zyada mehnga.** Isliye **kam JS bhejo**, aur **sirf wahi bhejo jo abhi chahiye.** Tarike: **code splitting, tree shaking, dynamic import, bundle analysis.**`,
  points:[
    `**JS image se mehnga kyun:** image **download ke baad sirf decode.** JS: **download → parse → compile → execute**, sab **main thread** par (UI atakta). **Sasti phone (4-6x dheema CPU)** par **1 MB JS = kai second** ka freeze. **Isliye bundle size** aur **main-thread kaam** dono naapo.`,
    `**Bundle kya hai:** bundler (Vite/Rollup, webpack) **sab modules** milakar **kuch bade JS files** banata. **Faayda:** kam requests. **Nuksaan:** **ek bada file** — user ko **poore app ka code** (jo page nahi dekhega uska bhi) bhejna. Isliye **splitting.**`,
    `**Code splitting:** **bundle ko tukdon me todna** — **sirf zaroori tukda pehle load**, baaki **jab chahiye.** **Route-based** (har page ka alag chunk — **sabse aam**), **component-based** (bhaari/kam use hone wale: chart, editor, modal), **vendor** split (library alag, cache ke liye).`,
    `**Dynamic import:** **[[import("./Chart.js")]]** — ek **Promise** deta, file **tab** download jab bulaaya. React: [[const Chart = React.lazy(() => import("./Chart"))]] + [[<Suspense fallback=...>]]. Next.js: [[next/dynamic]]. **Kab:** route, modal, tab ka content, **sirf dabane par** dikhne wali bhaari cheez. **Dhyan:** [[Suspense]] fallback ka size (CLS), aur **bahut chhote chunks** (zyada requests) bekaar.`,
    `**Tree shaking:** **bundler unused exports ko hata deta.** Shart: **ES modules** ([[import]]/[[export]]) aur library **tree-shakable** (**[[sideEffects: false]]** in [[package.json]]). **Phanda:** [[import _ from "lodash"]] (poora aata) (galat); [[import debounce from "lodash/debounce"]] ya [[lodash-es]] (sahi). **[[import * as]]** aur **CommonJS** libs tree-shake kam hoti. **Dev me nahi, production build me.**`,
    `**Bundle analysis (naapo, andaze nahi):** **[[rollup-plugin-visualizer]]** (Vite), **[[webpack-bundle-analyzer]]**, Next.js **[[@next/bundle-analyzer]]**, **[[source-map-explorer]]**. **Treemap** dikhata **kaun sa package kitna bhaari.** Aksar **ek-do library** (moment.js, lodash, chart lib, icons) **aadha bundle** hoti — **inhe badlo/hatao.** **Bundlephobia** (bundlephobia.com) se **install se pehle** size dekho.`,
    `**Bhaari libraries ke halke vikalp:** **moment.js → date-fns / dayjs**, **lodash → native / lodash-es**, **axios → fetch**, bade **icon packs → sirf zaroori SVG** (named imports), **bade chart libs → lazy + halka (uPlot/Chart.js tree-shaken)**, **Redux → Zustand** (chhota). **Naapo**; aadat: **install se pehle** soch.`,
    `**Aur tareeke:** (1) **Minify + gzip/brotli** (build me; server par compression). (2) **Modern target** ([[build.target: "es2020"]]) — **legacy polyfills/transpile kam** ( [[browserslist]] ). (3) **Unused code hatao** (Coverage tab dikhata). (4) **Duplicate packages** (kai versions) ( [[npm dedupe]] / analyzer me dikhta ). (5) **Third-party scripts** alag (topic 10). (6) **Server Components** (Next.js) — **kuch code browser ko jaata hi nahi.**`,
    `**Preload/prefetch splitting ke saath:** agle page ka chunk **fursat me** ( [[<link rel="prefetch">]] / **Next.js [[Link]] ka prefetch** / **React Router ka [[prefetch]]** ) laa lo — click par **turant.** **Magic comments:** [[import(/* webpackPrefetch: true */ "./x")]] (webpack). **Santulan:** **zyada prefetch = bandwidth waste**; sirf **jo user ke agle kadam hone ke chaanse zyada.**`,
    `**JS budget:** aam salaah — **pehle load par ~170 KB gzip (JS)** ya kam (mobile). **CI me check** (bundlesize, size-limit, Lighthouse CI). **Naapo:** **Network** tab me **JS ka kul transfer**, **Performance** me **Evaluate Script** ka waqt, aur **Coverage** me **unused %.**`,
    `**Galtiyan:** (1) **Poori library import** ([[import _ from "lodash"]]). (2) **Route splitting na karna** (ek bada bundle). (3) **Bahut zyada chhote chunks** (waterfall). (4) **Analyzer kabhi na chalana.** (5) **Sirf size dekhna, execution nahi.** (6) **Dev build naapna.** (7) **Library badalne se pehle naapna nahi.**`
  ],
  code:{demo:false, src:`// ---------- 1) Route-based code splitting (React + React Router) ----------
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));   // alag chunk

export default function App() {
  return (
    <Suspense fallback={<p>Aa raha hai...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Suspense>
  );
}

// ---------- 2) Component-level dynamic import (sirf dabane par) ----------
import { useState } from "react";
function Report() {
  const [Chart, setChart] = useState(null);
  async function show() {
    const mod = await import("./HeavyChart");     // dabane par hi download
    setChart(() => mod.default);
  }
  return <>
    <button onClick={show}>Chart dikhao</button>
    {Chart && <Chart />}
  </>;
}

// ---------- 3) Tree shaking: poori library mat lo ----------
// import _ from "lodash";                    // poori lodash (~70 KB)
import debounce from "lodash/debounce";       // sirf debounce
// import { debounce } from "lodash-es";      // ES module version (tree-shakable)

// ---------- 4) Bundle analysis (Vite) ----------
//   npm i -D rollup-plugin-visualizer
//   vite.config.js:
//     import { visualizer } from "rollup-plugin-visualizer";
//     plugins: [react(), visualizer({ open: true, gzipSize: true })]
//   npm run build  -> stats.html treemap kholega: kaun sa package bhaari

// ---------- 5) Install se pehle size: bundlephobia.com/package/date-fns`, note:`Route-based splitting sabse aam aur sabse asardar hai. Tree shaking ke liye poori library ki jagah named/ES-module imports lo. Analyzer ka treemap dikhata hai ki bundle me kaun sa package kitna bhaari hai — pehle naapo, phir badlo.`},
  mistakes:[
    `**Route splitting na karna** (ek bada bundle) ya **poori library import** ([[import _ from "lodash"]]). Route-based [[lazy]]/dynamic import; named ya ES-module imports ([[lodash-es]]).`,
    `**Analyzer kabhi na chalana** (andaze se library badalna) ya **bahut zyada chhote chunks** banana (waterfall). Pehle treemap se bade kaaran dhoondho; chunks kaam ke hisaab se rakho aur agle page ko fursat me prefetch karo.`],
  quiz:[
    {q:`JavaScript image se zyada mehnga kyun? Code splitting aur tree shaking kya hain?`, a:`JS ko **download + parse + compile + execute** karna padta (main thread, sasti phone par dheema); image sirf decode. **Code splitting** = bundle tukdon me, zaroori hi pehle ([[import()]], [[lazy]]). **Tree shaking** = unused exports hata dena (ES modules + [[sideEffects]]).`},
    {q:`Bundle ko kaise naapein aur kam karein?`, a:`**Analyzer** ([[rollup-plugin-visualizer]], [[webpack-bundle-analyzer]], [[source-map-explorer]]) se treemap; bhaari libraries badlo/lazy karo (moment→dayjs); route-based splitting; modern target; compression; Coverage se unused hatao; budget (~170 KB gzip) CI me.`}],
  recap:`JS = download + parse + compile + execute (mehnga, main thread). Code splitting (route/component, [[lazy]]/[[import()]]). Tree shaking (ES modules, [[sideEffects]], named imports). Bundle analysis (visualizer, bundlephobia). Halke vikalp, modern target, compression, prefetch fursat me, budget ~170 KB gzip. Production build naapo.`,
  can:[`Route/component-level code splitting aur tree-shakable imports lagakar bundle chhota kar sakte ho.`, `Analyzer ke treemap se bhaari package pehchan kar badal/lazy kar sakte ho.`]},
];
