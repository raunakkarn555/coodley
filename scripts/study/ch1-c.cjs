// Stage 1.1 · Chapter c1-1-3 · HTML interview & performance essentials (topics 30-34)
module.exports = [
{ i:0, slug:'block-vs-inline-elements', icon:'blocks', title:'Block vs Inline elements',
  hook:`Bookshelf aur sentence socho. **Almirah ka khana** poori chaudai le leta hai — agli cheez neeche hi aayegi. **Sentence ka ek word** sirf utni jagah leta hai jitna bada wo hai — agla word bagal me aata hai. HTML me pehla wala **block** hai, doosra **inline**.`,
  points:[
    `**Block** elements nayi line se shuru hote hain aur parent ki poori chaudai le lete hain: [[<div>]], [[<p>]], [[<h1>]]–[[<h6>]], [[<ul>]], [[<li>]], [[<section>]], [[<form>]], [[<table>]].`,
    `**Inline** elements line ke andar hi bahte hain aur sirf content jitni jagah lete hain: [[<span>]], [[<a>]], [[<strong>]], [[<em>]], [[<code>]], [[<label>]].`,
    `Inline element par [[width]] / [[height]] aur upar-neeche ka [[margin]] **asar nahi karta**. Upar-neeche ki [[padding]] dikhti hai, par aas-paas ki lines ko door nahi dhakelti.`,
    `**Inline-block** beech ka raasta hai: line me rehta hai par width/height maanta hai. [[<button>]], [[<input>]], [[<select>]] browser me aise hi behave karte hain. [[<img>]] inline hai, par photo (replaced element) hone ke karan width/height leta hai.`,
    `CSS ka [[display]] sirf **dikhne ka tareeka** badalta hai, HTML ke nesting ke niyam nahi. [[<p>]] ke andar [[<div>]] tab bhi galat hi rahega.`,
    `HTML5 spec ab "block/inline" ki jagah **content categories** (flow content, phrasing content) kehta hai. Interview me ye ek line bol doge to alag dikhoge.`],
  code:{demo:true, src:`<style>div{padding:2px 6px}p{margin:8px 0}</style>
<div style="background:#dbeafe">Main block hoon (poori line)</div>
<div style="background:#bfdbfe">Main bhi block, isliye neeche</div>

<span style="background:#fde68a; width:300px; height:80px">inline</span>
<span style="background:#fcd34d">inline bagal me</span>

<p>
  <span style="display:inline-block; width:150px; background:#bbf7d0">inline-block 150px</span>
  <span style="display:inline-block; width:150px; background:#86efac">ye bhi 150px</span>
</p>`, shown:`<div style="background:#dbeafe">Main block hoon (poori line)</div>
<div style="background:#bfdbfe">Main bhi block, isliye neeche</div>

<span style="background:#fde68a; width:300px; height:80px">inline</span>
<span style="background:#fcd34d">inline bagal me</span>

<p>
  <span style="display:inline-block; width:150px; background:#bbf7d0">inline-block 150px</span>
  <span style="display:inline-block; width:150px; background:#86efac">ye bhi 150px</span>
</p>`, note:`Preview me dekho: pehle [[span]] par width:300px likha hai, phir bhi wo chhota hi hai.`},
  mistakes:[`[[span]] par width/height ya [[margin-top]] lagakar sochna ki CSS toot gayi (pehle [[display:inline-block]] ya [[block]] do).`, `[[<p>]] ke andar [[<div>]] ya [[<ul>]] daalna — browser [[p]] ko wahin band kar deta hai aur layout ajeeb ho jaata hai.`, `Sirf nayi line ke liye [[<div>]] use karna jahan sahi tag [[<p>]] ya list hota.`],
  quiz:[{q:`[[span]] par [[width:200px]] kyun kaam nahi karta?`, a:`Kyunki span inline hai; inline element width/height ignore karta hai. [[display:inline-block]] ya [[block]] do.`}, {q:`Kya [[<a>]] ke andar [[<div>]] rakh sakte hain?`, a:`HTML5 me haan, agar parent ise allow karta ho aur andar koi doosra clickable element (link, button) na ho. Poora card clickable banane me ye kaam aata hai.`}],
  recap:`Block = poori line, inline = bas apni jagah, inline-block = bagal me bhi aur size bhi.`,
  can:[`Bata sakte ho ki kisi element par width kyun nahi lag rahi`] },

{ i:1, slug:'dialog-details-summary', icon:'layers', title:'dialog, details aur summary — modal aur accordion',
  hook:`Dukaan par **"Terms padhne ke liye yahan dabao"** wala parda socho: dabao to khulta hai, dobara dabao to band — ye [[<details>]] hai. Aur ATM ka **"Pakka paise nikalne hain?"** wala box, jiske jawab bina aage kuch nahi hota — ye [[<dialog>]] hai. Pehle in dono ke liye dher saara JavaScript likhna padta tha.`,
  points:[
    `[[<details>]] + [[<summary>]] — bina JavaScript ka accordion. [[summary]] hamesha dikhta hai, baaki content click par. Keyboard (Enter/Space) aur screen reader support apne aap milta hai.`,
    `[[<details open>]] se pehle se khula rahega. Kai details ko **same** [[name]] do to ek khulne par baaki apne aap band — exclusive accordion.`,
    `[[<dialog>]] ko [[showModal()]] se kholo to **modal** banta hai: peeche ka page band (inert), focus andar, [[Esc]] se close, aur [[::backdrop]] se peeche ka parda style hota hai. [[show()]] se non-modal khulta hai.`,
    `Dialog ke andar [[<form method="dialog">]] ka button bina JavaScript ke dialog band karta hai; button ki [[value]] [[dialog.returnValue]] me milti hai.`,
    `Naye browsers me kholne ke liye bhi JS nahi chahiye: [[<button commandfor="id" command="show-modal">]]. Purane browser ke users hain to [[showModal()]] wala tareeka rakho.`,
    `Sirf [[open]] attribute lagane se modal **nahi** banta — na backdrop, na focus control.`],
  code:{demo:true, src:`<style>p{margin:4px 0}dialog{position:static;margin:8px 0 0;padding:8px 12px}</style>
<details name="faq" open>
  <summary>Course free hai?</summary>
  <p>Haan, reading pages free hain.</p>
</details>
<details name="faq">
  <summary>Certificate milta hai?</summary>
  <p>Course poora karne par.</p>
</details>

<dialog open>
  <p>Logout karna chahte ho?</p>
  <form method="dialog">
    <button value="no">Nahi</button>
    <button value="yes">Haan</button>
  </form>
</dialog>`, shown:`<!-- Accordion: bina JavaScript -->
<details name="faq" open>
  <summary>Course free hai?</summary>
  <p>Haan, reading pages free hain.</p>
</details>
<details name="faq">
  <summary>Certificate milta hai?</summary>
  <p>Course poora karne par.</p>
</details>

<!-- Modal -->
<button id="kholo">Logout</button>
<dialog id="box">
  <p>Kya aap logout karna chahte ho?</p>
  <form method="dialog">
    <button value="no">Nahi</button>
    <button value="yes">Haan</button>
  </form>
</dialog>

<script>
  kholo.onclick = () => box.showModal();
  box.onclose = () => console.log(box.returnValue); // "yes" / "no"
</script>`, note:`Preview me JavaScript band hai, isliye dialog pehle se khula dikhaya hai. Asli modal ke liye upar wala code apni file me chalao.`},
  mistakes:[`Modal ke liye [[show()]] ya sirf [[open]] use karna aur sochna ki peeche ka page lock ho gaya.`, `[[summary]] ko [[details]] ka pehla child na rakhna, ya [[summary]] ke andar link/button daal dena.`, `Dialog me band karne ka koi saaf button na dena (phone par Esc key nahi hoti).`],
  quiz:[{q:`[[show()]] aur [[showModal()]] me kya fark hai?`, a:`[[showModal()]] peeche ka page band karta hai, backdrop deta hai aur Esc se band hota hai; [[show()]] ye sab nahi karta.`}, {q:`Ek time par ek hi accordion khula rahe, bina JS kaise?`, a:`Sab [[<details>]] ko same [[name]] attribute do.`}],
  recap:`details/summary = free accordion. dialog + showModal() = free accessible modal.`,
  can:[`Bina library ke accordion aur modal bana sakte ho`] },

{ i:2, slug:'svg-vs-canvas', icon:'palette', title:'SVG vs Canvas',
  hook:`**Sticker** aur **painting** socho. Sticker-wali diary me har sticker alag cheez hai — utha sakte ho, badal sakte ho (**SVG**). Canvas par paint kar diya to bas rang ban gaye; kuch badalna hai to dobara paint karo (**Canvas**).`,
  points:[
    `**SVG** vector hai: shapes tags se likhte ho ([[<circle>]], [[<rect>]], [[<path>]]). Kitna bhi zoom karo, dhundhla nahi hota.`,
    `SVG ka har shape **DOM element** hai — CSS se style karo, [[click]] event lagao, [[<title>]] se screen reader ko naam do.`,
    `**Canvas** ek pixel wala board hai: [[<canvas>]] khaali tag hai, drawing JavaScript karti hai. Banne ke baad browser ko yaad nahi rehta ki wahan circle tha.`,
    `Canvas me kisi shape par click pakadna ho to coordinates se khud hisaab lagana padta hai.`,
    `**Kab kya:** icon, logo, illustration, chhota-medium chart → SVG. Game, photo editing, hazaron particles/data points → Canvas (ya WebGL).`,
    `High-DPI (Retina/phone) screen par canvas dhundhla na ho, isliye uski size [[devicePixelRatio]] se guna karte hain.`],
  code:{demo:true, src:`<svg width="220" height="110" viewBox="0 0 220 110" role="img" aria-labelledby="t">
  <title id="t">Neela gola aur hara dabba</title>
  <circle cx="55" cy="55" r="45" fill="#2563eb" />
  <rect x="120" y="15" width="80" height="80" rx="10" fill="#16a34a" />
</svg>`, shown:`<!-- SVG: tags se drawing -->
<svg width="220" height="110" viewBox="0 0 220 110" role="img" aria-labelledby="t">
  <title id="t">Neela gola aur hara dabba</title>
  <circle cx="55" cy="55" r="45" fill="#2563eb" />
  <rect x="120" y="15" width="80" height="80" rx="10" fill="#16a34a" />
</svg>

<!-- Canvas: wahi drawing JavaScript se -->
<canvas id="c" width="220" height="110" aria-label="Neela gola aur hara dabba" role="img"></canvas>
<script>
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(55, 55, 45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(120, 15, 80, 80);
</script>`, note:`Preview SVG wala hai (yahan JavaScript band hai). Canvas wala code apni file me chalakar zoom karo aur fark dekho.`},
  mistakes:[`Hazaron SVG elements banakar page slow kar dena.`, `Canvas me text/chart bana kar koi fallback ya [[aria-label]] na dena — screen reader ko kuch nahi dikhta.`, `SVG se [[viewBox]] hata dena — phir wo sahi se resize nahi hota.`],
  quiz:[{q:`10,000 moving dots wale game ke liye kya chunoge?`, a:`Canvas — 10,000 DOM elements ko SVG me sambhalna mehenga hai.`}, {q:`Company logo ke liye?`, a:`SVG — har size par saaf, chhoti file aur CSS se rang badal sakte ho.`}],
  recap:`SVG = DOM wali vector shapes. Canvas = JavaScript se pixels.`,
  can:[`Interview me SVG aur Canvas ka fark example ke saath bata sakte ho`] },

{ i:3, slug:'script-loading-preload', icon:'zap', title:'Script loading — defer, async, module aur preload',
  hook:`Class me teacher padha rahi hai (HTML padhna) aur beech me parcel (script) aa gaya. **Normal script:** padhai rok kar parcel mangwao aur kholo. **async:** padhai chalti rahe, parcel jab aaye tabhi rok kar kholo. **defer:** parcel rakh lo, class khatam hone par line se kholo.`,
  points:[
    `**Normal** [[<script src>]] — HTML padhna **ruk jaata hai** jab tak file download aur run na ho. [[head]] me ho to safed screen lambi hoti hai.`,
    `[[defer]] — download saath-saath, run HTML poora padhne ke baad aur **likhe hue order me** ([[DOMContentLoaded]] se pehle). App ki scripts ke liye aam taur par sahi default.`,
    `[[async]] — download saath-saath, aate hi run. **Order ki guarantee nahi.** Analytics jaisi independent script ke liye.`,
    `[[type="module"]] — apne aap defer jaisa, [[import]]/[[export]] chalta hai, strict mode, variables global nahi bante. Iske saath [[async]] bhi laga sakte ho.`,
    `[[<link rel="preload" href="..." as="...">]] — browser ko bolta hai "ye file **jaldi** chahiye" (font, LCP wali photo). Sirf download karta hai, run/apply nahi.`,
    `Rishtedaar: [[preconnect]] (server se pehle hi connection), [[prefetch]] (agle page ki file), [[modulepreload]] (modules), [[fetchpriority="high"]] (zaroori photo).`],
  code:{demo:false, src:`<head>
  <!-- pehle hi connection -->
  <link rel="preconnect" href="https://api.example.com">

  <!-- zaroori font jaldi mangwao (fonts me crossorigin zaroori) -->
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>

  <!-- upar dikhne wali badi photo -->
  <link rel="preload" href="/hero.webp" as="image">

  <script src="/app.js" defer></script>
  <script src="https://example.com/analytics.js" async></script>
  <script type="module" src="/main.js"></script>
</head>`},
  mistakes:[`Ek doosre par depend karne wali scripts par [[async]] lagana — kabhi chalega, kabhi "not defined" error.`, `Har cheez preload kar dena: tab kuch bhi priority nahi rehta aur console me "preloaded but not used" warning aati hai.`, `Inline script par [[defer]] likhna — bina [[src]] wali classic script par iska asar nahi hota.`],
  quiz:[{q:`[[defer]] aur [[async]] me sabse bada fark?`, a:`defer HTML padhne ke baad order me chalta hai; async download hote hi chalta hai, order pakka nahi.`}, {q:`Font preload karte waqt kaunsa attribute log bhool jaate hain?`, a:`[[crossorigin]] — iske bina font do baar download ho sakta hai.`}],
  recap:`App script = defer ya module. Independent script = async. Zaroori file = preload (thoda hi).`,
  can:[`Render-blocking scripts pehchaan kar theek kar sakte ho`] },

{ i:4, slug:'structured-data-json-ld', icon:'search', title:'Structured data (JSON-LD) — SEO ke liye',
  hook:`Courier par sirf saaman nahi, bahar **label** bhi hota hai: kya hai, kisne bheja, kab. Google tumhara page padh to leta hai, par JSON-LD wo label hai jo saaf batata hai — "ye article hai, ye author hai, ye date hai".`,
  points:[
    `**Structured data** = page ki jaankari ek tay format me. Shabd-kosh [[schema.org]] se aata hai ([[Article]], [[Product]], [[Organization]], [[BreadcrumbList]]).`,
    `**JSON-LD** Google ka recommended format hai: ek [[<script type="application/ld+json">]] ke andar JSON. Ye code run nahi hota, sirf padha jaata hai.`,
    `[[@context]] = kaunsi vocabulary, [[@type]] = kya cheez hai, baaki uski details.`,
    `Fayda: Google result me **rich result** mil sakta hai (breadcrumb, product ka price/rating). **Guarantee nahi** hai, aur ye akela ranking nahi badhata.`,
    `Jo JSON-LD me likho wo page par **sach me dikhna** chahiye. Nakli rating daalne par Google action le sakta hai.`,
    `Har type ka rich result nahi banta aur Google list badalta rehta hai (jaise FAQ wala band ho chuka hai). Lagane se pehle Google ke docs aur **Rich Results Test** me check karo.`],
  code:{demo:false, src:`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "HTML Forms kaise banayein",
  "author": { "@type": "Person", "name": "Asha Verma" },
  "datePublished": "2026-01-15",
  "image": "https://example.com/forms.png"
}
</script>`, note:`(JSON me aakhri item ke baad comma mat lagao, warna poora block ignore ho jaata hai.)`},
  mistakes:[`Page par jo nahi hai (fake review/rating) wo markup me daalna.`, `JSON ki syntax galti — trailing comma ya single quotes.`, `User ka likha text seedha JSON-LD me daalna bina [[<]] ko escape kiye (XSS ka raasta).`],
  quiz:[{q:`JSON-LD lagane se Google ranking pakki badh jaati hai?`, a:`Nahi. Ye page samajhne me madad karta hai aur rich result ka mauka deta hai, guarantee nahi.`}, {q:`Check karne ke liye kaunsa tool?`, a:`Google Rich Results Test, ya [[validator.schema.org]].`}],
  recap:`JSON-LD = search engine ke liye saaf label. Sach likho, test karo.`,
  can:[`Article aur breadcrumb ka structured data likh aur test kar sakte ho`] },
];
