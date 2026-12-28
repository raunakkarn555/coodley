// Stage 1.4 · Chapter c1-4-3 (Build Tools, Bundlers & Dev Tooling) · topics 11-13
module.exports = [
{ i:11, slug:'chrome-devtools', icon:'search', title:'Chrome DevTools — Elements, Console, Network, Performance, Memory, Sources, Lighthouse',
  hook:`Jab tumhari **bike kharab** hoti hai to mechanic bonnet kholkar **andar ke saare purze** dekhta hai — engine, chain, brake, tel. Bina kholay wo bata nahi sakta ki dikkat kahan hai. Website ke liye bhi ek aisa **\"bonnet kholne wala\" tool** hai: **Chrome DevTools**. Ye Chrome ke **andar hi** hota hai (Edge, Firefox, Brave me bhi milte-julte). Isse tum **kisi bhi website ke andar jhaank** sakte ho — uska HTML, CSS, JS, network ki awaaz, kitna slow hai, kahan memory bhar rahi hai. Tumhari **apni** site me bug dhundhna ho ya kisi ki site kaise bani ye seekhna ho — **DevTools tumhara sabse taqatwar saathi** hai. Jo developer isme tez hai, wo bug **minuton me** pakadta hai, doosra ghanton me.`,
  points:[
    `**Kholna:** **F12** ya **Ctrl+Shift+I** (Mac: **Cmd+Option+I**), ya page par right-click → **Inspect**. **Ctrl+Shift+C** = \"inspect element mode\" — page par kisi cheez par click karo to wo Elements me dikhe. **Ctrl+Shift+P** = **Command Menu** (kuch bhi dhundho: \"screenshot\", \"dark mode\"). **Ctrl+Shift+M** = device toolbar (phone/tablet). Panel ko neeche/side/alag window me **dock** kar sakte ho. Settings me **dark theme** aur \"Preserve log\" jaisi cheezein.`,
    `**Elements panel (HTML/CSS ko abhi badalkar dekhna):** **live DOM tree** (jo browser ne asli me banaya, na ki sirf tumhari file). Kisi element par **double-click** karke text/attribute badlo, **Styles** pane me CSS ki value badlo (checkbox se on/off, [[+]] se naya rule), **Computed** me final value, **box model** ka chitra (margin/border/padding). **[[:hov]]** button se [[:hover]], [[:focus]] ki state **zabardasti** dikhao. **flex/grid** ke badge par click karke layout overlay dekho. **Accessibility** tab me element ka role/name/contrast. **Dhyan:** ye badlav **sirf abhi ke liye** hain — refresh par ud jaate hain; pasand aaye to code me wapas likho.`,
    `**Console (jaanch-padtaal ka terminal):** [[console.log()]] ke alawa — [[console.table(arrayOfObjects)]] (table), [[console.error]] / [[warn]] / [[info]], [[console.group]] (samooh), [[console.time(\"x\")]] + [[console.timeEnd(\"x\")]] (samay), [[console.assert(cond, msg)]], [[console.dir(obj)]]. **Shortcuts:** [[$0]] (Elements me chuna hua element), [[$_]] (pichhla result), [[$(\"sel\")]] / [[$$(\"sel\")]] ( [[querySelector]] / [[querySelectorAll]] ). Yahan **seedha JS likhkar** page ke saath khelo. **Laal error** ke link par click karo to seedha us line par Sources me pahunch jaoge. Filter se sirf Errors dekho.`,
    `**Sources (debugger — bug ka sabse bada hathiyaar):** line number par click karke **breakpoint** lagao — code wahan **ruk** jata hai. Phir: **Resume** (F8), **Step over** (F10, agle line), **Step into** (F11, function ke andar), **Step out** (Shift+F11). Dekho: **Scope** (variables ke values), **Call Stack** (kaun kisko bulakar yahan aaya), **Watch** (apna expression). **Conditional breakpoint** (right-click: sirf jab [[i === 50]]), **Logpoint** (bina code badle log). Code me [[debugger;]] likhne se bhi wahin rukta hai (shipping se pehle hata do). **Snippets**, aur **\"Pretty print\" [[{}]]** (minified code ko padhne layak karna).`,
    `**Network (internet ka hisaab):** page ne **kaun-kaun si request** ki — HTML, CSS, JS, images, **API calls**. Har request ka **status** ([[200]] ok, [[404]] nahi mila, [[500]] server galti, [[304]] cache se), **size**, **time**, **Headers / Preview / Response**. **Waterfall** — kaun kab shuru/khatam hua (dheemi cheez dhundho). Upar ke filters: **Fetch/XHR** (sirf API), **JS**, **Img**. **Throttling** (\"Slow 4G\", \"Offline\") se kamzor internet ka haal dekho. **Disable cache** (DevTools khula ho tab). **Preserve log** (redirect/refresh par bhi). Request par right-click → **Copy as cURL / fetch**. **Aam sawal:** \"API call ja bhi rahi hai? kya bhej rahi hai? kya aaya?\" — yahin pata chalta hai. CORS ki galti yahin + Console me dikhti hai.`,
    `**Performance (page kyun dheema?):** **Record** dabao, page chalao/refresh karo, **Stop**. **Flame chart** me dikhta hai main thread par **kaun sa kaam kitni der** (lambe **Long Tasks** laal tikoni se). Dekho: **FPS**, **CPU**, kab paint hua, **Core Web Vitals** ke sanket (LCP, CLS; interaction ke liye INP). **CPU throttling (4x/6x slowdown)** se kamzor phone jaisa test. Bade-bade function dhundho aur sochho: kya kam kiya ja sakta hai, defer ho sakta hai, ya worker me ja sakta hai ([[web-workers]])?`,
    `**Memory aur Application:** **Memory** — **Heap snapshot** (abhi memory me kya-kya hai), do snapshot ka **comparison** (kya badhta jaa raha hai = **leak ka shak**), **Allocation timeline**. Aam leak: hata diye gaye DOM elements ka reference (**\"Detached\" nodes**), na hatayi gayi event listeners/timers, bade global arrays. **Application** panel — [[localStorage]] / [[sessionStorage]], **Cookies**, **IndexedDB**, **Cache Storage**, **Service Workers** (**Update on reload**, **Offline**, Unregister), Manifest — **pichhle chapter ke saare topics yahin dikhte aur badle jaa sakte hain.**`,
    `**Aur kaam ki cheezein:** **Lighthouse** panel (agla topic), **Sensors/Device toolbar** (phone ka size, touch, location), **Rendering** tab (**\"Emulate prefers-reduced-motion\"**, dark mode emulate, paint flashing — accessibility test!), **Issues** panel (browser khud sujhav de), **Recorder** (user-flow record), **Coverage** (kitna CSS/JS use hi nahi hua), **Security**. **Aadat:** bug aaye to pehle **Console ka laal error** padho → **Network** (API sahi?) → **Elements** (DOM/CSS sahi?) → **Sources** (breakpoint). **Dhyan:** DevTools me jo dikha wo tumhare **browser** ka sach hai — doosre browser/phone par alag ho sakta hai, isliye test karte raho.`],
  code:{demo:false, src:`// ---- Console me aajmao (kisi bhi site par F12 -> Console) ----
console.table([
  { naam: "Asha", sheher: "Delhi" },
  { naam: "Ravi", sheher: "Pune" }
]);                                   // sundar table

console.time("loop");
for (let i = 0; i < 1e6; i++) {}
console.timeEnd("loop");              // loop: 3.2 ms (jaisa bhi)

console.group("Login");
console.log("form bheja");
console.error("password galat");
console.groupEnd();

// Elements me kuch chuna ho to uske liye:
// $0                    -> wahi element
// $$("a").length        -> page par kitne links
// $0.style.outline = "3px solid red"   -> dikhane ke liye

// ---- Sources: breakpoint ka alternative ----
function total(items) {
  let sum = 0;
  for (const it of items) {
    // debugger;                  // yahan code ruk jayega (DevTools khula ho to)
    sum += it.price * it.qty;
  }
  return sum;
}

// ---- Network me API jaanchna ----
fetch("/api/courses")
  .then(r => r.json())
  .then(console.log);                 // Network: status, headers, response yahin dikhenge

// Shortcuts: F12 kholo | Ctrl+Shift+C inspect | Ctrl+Shift+P command menu
//            F8 resume | F10 step over | F11 step into | Ctrl+Shift+M phone mode`, note:`Pehle Console ka laal error, phir Network, Elements, Sources. Breakpoint [[console.log]] se behtar hai. DevTools ke badlav sirf abhi ke liye hain.`},
  mistakes:[
    `Har bug me sirf [[console.log]] ke bharose rehna aur Sources ka **breakpoint** / Network ki **request jaanch** kabhi na karna. Breakpoint se tum variables ko **ruk kar** dekh sakte ho; Network me dikhta hai API ne asli me kya bheja/mangaya — bahut baar bug wahin hota hai.`,
    `DevTools me CSS/DOM badalkar sochna ki \"theek ho gaya\" — refresh par sab ud jata hai. Pasand aaye badlav ko **code me wapas likho**. Aur DevTools me \"Disable cache\" / throttling / emulation chalu chhod dena (phir bhoolkar kharab nateeje dekhna) — kaam ke baad band karo.`],
  quiz:[
    {q:`Bug aane par DevTools ke kaunse panels kis kram me dekhoge aur kyun?`, a:`**Console** (laal error) → **Network** (API request/status/response) → **Elements** (DOM/CSS) → **Sources** (breakpoint se andar ki value). Isse gal-sahi jagah jaldi pakad me aati hai.`},
    {q:`Breakpoint aur [[console.log]] me kya farak? [[$0]] aur [[$$]] kya hain?`, a:`Breakpoint code ko **rokkar** variables, call stack dekhne deta hai (code badle bina). [[$0]] = Elements me chuna hua element; [[$$(\"sel\")]] = [[querySelectorAll]] ka shortcut.`}],
  recap:`DevTools (F12): Elements (live DOM/CSS), Console (log, error, $0, $$), Sources (breakpoint, step, debugger), Network (requests, status, throttling), Performance (flame chart), Memory (heap snapshot, leak), Application (storage, cache, service worker), Lighthouse. Badlav temporary hain; pehle Console error, phir Network.`,
  can:[`Elements me live CSS badalkar aur Console se page ko jaanch sakte ho`, `Breakpoint lagakar bug ka kaaran dhundh sakte ho aur Network me API jaanch sakte ho`, `Performance/Memory/Application panels ka kaam bata sakte ho`] },

{ i:12, slug:'lighthouse', icon:'activity', title:'Lighthouse — performance, accessibility, SEO, PWA scores, optimization tips',
  hook:`School me **report card** aati hai: Hindi me 82, Maths me 91, Science me 76 — saath me teacher ki **tippani**: \"Science me practicals par dhyan do.\" Tum turant jaan jate ho ki **kahan mehnat karni hai**. **Lighthouse** tumhari **website ki report card** hai. Google ka ye **free, open-source** tool tumhari site ko **kholkar jaanchta** hai aur **0 se 100** ke number deta hai — **Performance** (kitni tez), **Accessibility** (sabke liye), **Best Practices** (achhi aadatein), **SEO** (search me milna) — aur saath me **likhta hai ki kya theek karo**. Ye **seedha Chrome DevTools me** aata hai. Goal: **sab me 90+**.`,
  points:[
    `**Kahan chalaye:** (1) **DevTools → Lighthouse tab** → Mode (Navigation), Device (**Mobile/Desktop**), categories chuno → **Analyze page load**. (2) **PageSpeed Insights** (online, kisi bhi URL ke liye). (3) **CLI:** [[npx lighthouse https://example.com --view]]. (4) **Lighthouse CI** — har PR par automatic. **Sahi tareeka:** **Incognito window** me chalao (extensions number bigaad dete hain), baaki tabs band, **production build** ([[vite preview]]/deployed site) par — dev server par nahi.`,
    `**Score ka rang:** **90-100 hara (achha)**, **50-89 narangi (sudhaar chahiye)**, **0-49 laal (kharab)**. Har category ka ek number. **Dhyan:** Score **thoda upar-neeche hota rehta hai** (network/CPU ki wajah se) — **ek-do number ke farak par ghabrao mat**, 3-5 baar chalakar dekho. Lighthouse **lab data** (ek khaas nakli phone/network par) hai; asli users ka haal alag ho sakta hai (**field data**: Chrome UX Report / PageSpeed ke upar ka hissa).`,
    `**Performance (kitni tez):** mukhya naap (lab me): **FCP** (First Contentful Paint — pehli cheez kab dikhi), **LCP** (Largest Contentful Paint — sabse bada hissa kab dikha; **\"achha\" ≤ 2.5 s**), **TBT** (Total Blocking Time — page kitni der **atka**; field me **INP** isse milta-julta hai, **\"achha\" ≤ 200 ms**), **CLS** (Cumulative Layout Shift — page **idhar-udhar kitna kooda**; **\"achha\" ≤ 0.1**), **Speed Index**. Inme se **LCP, INP, CLS = Core Web Vitals** (Google ke SEO me bhi gine jaate hain; thresholds apne aap **verify** karo kyunki Google badal sakta hai).`,
    `**Performance sudhaarne ke aam tareeke:** (1) **Images:** sahi size, **WebP/AVIF**, [[loading=\"lazy\"]] (neeche wali), [[width]]/[[height]] do (CLS ghatega), [[srcset]], LCP image ko **lazy mat karo** (aur [[fetchpriority=\"high\"]] soch sakte ho). (2) **JS kam:** unused code hatao, **code splitting**, tree shaking (bundler topics!), bade libraries ki jagah chhote. (3) **Render-blocking** CSS/JS ko [[defer]]/[[async]] ya inline critical CSS. (4) **Fonts:** [[font-display: swap]], kam weights, preload. (5) **Caching & compression** (gzip/brotli, lambe cache headers, hash wale file names). (6) **Third-party scripts** (ads, chat widgets) bahut bhaari — kam rakho.`,
    `**Accessibility score:** **axe** engine ke **automatic** checks — image me [[alt]], buttons/links ka naam, form [[label]], **color contrast**, [[lang]] attribute, heading ka kram, [[aria-*]] sahi. **Bahut zaroori sach:** **100/100 ka matlab \"poori tarah accessible\" nahi** — automatic tool sirf **kuch** problems pakadta hai. **Keyboard se poori site chalao, screen reader se test karo, zoom/mobile jaancho** (Stage 1.1 ke a11y topics). Score ko **minimum** samjho, manzil nahi.`,
    `**Best Practices aur SEO:** **Best Practices:** HTTPS, console me errors nahi, purane/unsafe libraries ya APIs nahi, sahi image aspect ratio, doctype/charset. **SEO:** [[<title>]], [[<meta name=\"description\">]], [[viewport]] meta, **crawlable links** (asli [[<a href>]]), [[robots.txt]] galat block nahi, [[alt]], [[hreflang]]/[[canonical]] sahi, text padhne layak size. Ye sab tum **meta tags** wale topic me seekh chuke ho. **PWA:** purane Lighthouse me ek alag PWA category thi (installable, offline, service worker); **naye versions me wo hata di gayi** — ab bhi **service worker + manifest** ke guun maane jaate hain, par apne **version ki list verify karo**.`,
    `**Report kaise padhe:** har category me **Opportunities** (\"ye karo to itne second bachenge\"), **Diagnostics** (jaankari), **Passed audits** (jo theek hai). **Top 3 sabse bhaari** cheez se shuru karo — chhoti baaton me mat uljho. **Modes:** **Navigation** (page load — sabse aam), **Timespan** (ek interaction ke dauran, jaise click par kya hua), **Snapshot** (page ki ek halat, a11y ke liye achha). **Mobile par chalao** — kyunki wahan CPU/network dheemi simulate hoti hai, score zyada sach batata hai.`,
    `**Aadat aur anuman:** (1) **Badlav se pehle aur baad** score note karo (ek-ek change). (2) **Performance budget** (jaise JS 200 KB se zyada nahi) CI me lagao. (3) Score ke peeche mat bhaago — **asli users ka anubhav** (tez khulna, padhne layak, keyboard se chalna) maksad hai. (4) Lighthouse **login ke peeche** ke pages nahi dekh paata (Timespan/Snapshot ya CI me login steps se). (5) Dev server par score kharab aayega — **production build** par jaancho.`],
  code:{demo:false, src:`# ---- CLI se chalana ----
npx lighthouse https://coodley.in --view                     # report browser me
npx lighthouse https://coodley.in --only-categories=performance,accessibility
npx lighthouse https://coodley.in --preset=desktop --output=json --output-path=report.json

# ---- local build par jaanchna (dev server par nahi!) ----
npm run build
npm run preview          # http://localhost:4173 (jo bhi port aaye)
# DevTools -> Lighthouse -> Incognito me chalao

<!-- ---- aam sudhaar (HTML) ---- -->
<!-- CLS ghatane ke liye size do, aur neeche wali image lazy karo -->
<img src="hero.webp" alt="Students coding together" width="1200" height="600" fetchpriority="high">
<img src="card.webp" alt="Course card" width="400" height="300" loading="lazy">

<!-- SEO + a11y ke bunyadi tag -->
<html lang="hi">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Coodley — Free coding seekho</title>
<meta name="description" content="India ka free coding platform">

<!-- render-blocking JS ko defer -->
<script src="/main.js" defer></script>

/* font ka kaam jaldi dikhana */
@font-face { font-family: "DM Sans"; src: url(dm-sans.woff2) format("woff2"); font-display: swap; }`, note:`Mobile, Incognito, production build par chalao. Top 3 bhaari cheez se shuru. Accessibility 100 ka matlab poori tarah accessible nahi.`},
  mistakes:[
    `Dev server ([[npm run dev]]) par Lighthouse chalakar kharab score se ghabra jana, ya sirf Desktop par jaanchna. **Production build** ([[build]] + [[preview]] ya deployed URL) par, **Incognito + Mobile** me chalao. Dev me code bina minify ke hota hai, isliye score hamesha kharab aata hai.`,
    `Accessibility score 100 aane par maan lena ki site accessible hai, ya score ke liye hi galat tareeke se \"jugaad\" karna. Automatic tool sirf kuch cheezein pakadta hai — **keyboard + screen reader** se khud jaancho. Aur score ke peeche bhaagne ki jagah **asli users ka anubhav** sudharo.`],
  quiz:[
    {q:`Lighthouse kin chaar mukhya cheezon ka score deta hai? Score ka rang kaise padhte hain?`, a:`**Performance, Accessibility, Best Practices, SEO** (purane versions me PWA bhi thi — verify). **90-100 hara, 50-89 narangi, 0-49 laal.** Score chalne par thoda badalta hai, kai baar chalao.`},
    {q:`LCP, CLS aur TBT/INP ka matlab? Performance sudharne ke 3 tareeke batao.`, a:`**LCP** sabse bada hissa kab dikha, **CLS** layout kitna kooda, **TBT/INP** page kitni der atka/interaction ka jawab. Tareeke: images chhoti/WebP + [[width/height]] + lazy, JS kam (code splitting/tree shaking), render-blocking ko [[defer]], fonts [[swap]], caching/compression.`}],
  recap:`Lighthouse = website ki report card (Performance, Accessibility, Best Practices, SEO; 0-100, 90+ target). Incognito + Mobile + production build par chalao. LCP/INP/CLS Core Web Vitals; top Opportunities se sudhaar. Accessibility score minimum hai, manual test zaroori.`,
  can:[`DevTools/CLI se Lighthouse chalakar report padh sakte ho`, `LCP, CLS, TBT/INP ka matlab aur 3-4 sudhaar bata sakte ho`, `Score ki seema (lab vs field, a11y automatic) samjha sakte ho`] },

{ i:13, slug:'source-maps', icon:'map', title:'Source maps — debugging minified code in production',
  hook:`Soch lo tumne apne dost ko ek **lambi chitthi** likhi. Dak se bhejne se pehle tumne use **bahut chhote akshar me, bina space ke, sirf shorthand me** likh diya taaki kaagaz bache. Ab dost ko samajh nahi aa raha. Tab tum ek **\"matlab ki parchi\"** (decoder sheet) bhejte ho: \"is shorthand ka matlab ye, is line me ye.\" **Source map** wahi **decoder parchi** hai. Jab tum website **production ke liye banate** ho, bundler/minifier code ko **bahut chhota aur ulta-seedha** bana deta hai (naam [[a]], [[b]], poora code **ek hi line** me). Ab error aaye to likha hota hai **\"main.8f3a.js line 1 column 23901\"** — kuch samajh nahi! **Source map** browser ko batata hai ki \"is column ka matlab tumhari **asli file [[src/Cart.jsx]] ki line 42** hai.\" Isse **production ka bug bhi asli code me** dikhta hai.`,
  points:[
    `**Dikkat kya hai:** build me **minify** (naam chhote, space/comment hata, ek line), **bundle** (kai files ek me), **transpile** (Babel/JSX → JS). Nateeja: browser me jo chal raha hai wo tumhare **likhe** code jaisa **dikhta hi nahi**. Error stack trace ya breakpoint sab **bundled file** par dikhte hain — padhna lagbhag asambhav. Minified code me ek chhoti galti ghanton kha jaati hai.`,
    `**Source map kya hai:** ek **alag [[.map]] file** (JSON) jo batati hai: \"bani hui file ke **is hisse** = asli file ki **is line/column**.\" Mukhya fields: **[[version]]** (3), **[[file]]**, **[[sources]]** (asli files ki list), **[[sourcesContent]]** (asli code ki poori nakal — optional), **[[names]]** (asli variable/function ke naam), **[[mappings]]** (ek lambi, **VLQ base64** me sankshipt string — asli jodi). Tum ise haath se nahi padhte; tools aur browser padhte hain.`,
    `**Browser ko kaise pata chalta hai:** bundle ke **aakhir me ek comment**: [[//# sourceMappingURL=main.8f3a.js.map]] (CSS me [[/*# sourceMappingURL=... */]]). Ya server ka [[SourceMap]] **HTTP header**. **Zaroori baat:** browser **[[.map]] file tabhi download karta hai jab DevTools khula ho** — aam users ko ye file download nahi hoti (unka page **tez** rehta hai, map ka bojh nahi). DevTools Sources me tumhe **asli files ka tree** dikhta hai ([[webpack://]] / [[src/]] ke andar), breakpoint wahan lagao to bundled code me sahi jagah ruk jata hai.`,
    `**Vite me:** [[vite.config.js]] me [[build: { sourcemap: true }]] — alag [[.map]] files banti hain. Vikalp: [[true]] (map + comment), **[[\"hidden\"]]** (map **banao par bundle me comment mat daalo** — browser apne aap nahi dhundhega), **[[\"inline\"]]** (map bundle ke **andar hi**, file bhaari). Default production build me **band** hota hai. **Dev server** me source maps pehle se hote hain (isliye dev me asli code dikhta hai).`,
    `**Webpack me [[devtool]]:** **dev ke liye** — [[\"eval-source-map\"]] (aam, achha rebuild+debug) ya [[\"cheap-module-source-map\"]]. **production ke liye** — [[\"source-map\"]] (poora, alag file, comment ke saath), **[[\"hidden-source-map\"]]** (file banti par comment nahi), **[[\"nosources-source-map\"]]** (line numbers theek par **asli code ka text nahi** — stack trace ke liye ok, code chhupa rehta hai), [[false]] / [[\"none\"]] (kuch nahi). Jitni **tez** build chahiye utni **kam bareek** map; jitna **achha** debug utni **dheemi** build — dev aur prod ka chunav alag.`,
    `**Production me suraksha ka sawaal (bahut zaroori):** agar tumne public server par [[.map]] files **khuli** rakhi to **koi bhi** tumhara **asli, comments samet** source code padh sakta hai (jo minified code ke saath bhi doosre mehnat se samajh lete, par map se bilkul aasan). Kya nikalega: logic, internal API ke raaste, TODO/comments, kabhi-kabhi galti se secret ki jhalak. **Yaad rakho:** JS jo browser ko jaata hai wo waise bhi dikhta hai — **secret kabhi frontend code me hota hi nahi** (server par rakho). Phir bhi **business logic** ya kam-se-kam jhanjhat se bachne ke liye map ko public mat rakho.`,
    `**Sahi tareeka (best practice):** (1) Production me **[[hidden]]** source maps banao. (2) Unhe **error-tracking service** (Sentry, Rollbar) par **upload** karo, **release version** ke saath — wo asli errors ko **asli file/line** me badal kar dikhati hai. (3) Public server par [[.map]] files **deploy mat karo** (ya auth/IP se band karo). (4) [[sourcesContent]] hatane ya [[nosources]] ka option soch sakte ho agar kod chhupana ho. (5) **Build ID/version** map aur bundle me match rakho warna line galat dikhengi. Dusra tareeka: **staging** par full maps, **production** par hidden.`,
    `**Aur kaam ki baatein:** (1) **CSS ke source maps** — SCSS/PostCSS ke baad bhi asli [[.scss]] line dikhe ([[css: { devSourcemap: true }]] Vite me dev ke liye). (2) **Node.js:** [[node --enable-source-maps app.js]] — transpile hue server code ka sahi stack. (3) **Map nahi hai to** DevTools Sources me **Pretty print [[{}]]** minified code ko padhne layak banata hai (naam phir bhi chhote). (4) **Debug na dikhe?** DevTools settings me **\"Enable JavaScript source maps\"** on hai? [[.map]] ka URL sahi? Cache? Aur **Network** me [[.map]] ki request 200 aati hai? Map galat jagah ho to line number khisak jaate hain.`],
  code:{demo:false, src:`// ---- Bina source map: production error ----
// Uncaught TypeError: a is not a function
//     at t (main.8f3a.js:1:23901)        <- kuch samajh nahi

// ---- Source map ke saath (DevTools / error tracker me) ----
// Uncaught TypeError: calculateTotal is not a function
//     at Cart (src/components/Cart.jsx:42:15)   <- seedha asli line

// ---- bundle ke aakhir me ye comment hota hai ----
// //# sourceMappingURL=main.8f3a.js.map

// ---- main.8f3a.js.map ka dhancha (chhota roop) ----
// {
//   "version": 3,
//   "file": "main.8f3a.js",
//   "sources": ["../src/components/Cart.jsx", "../src/utils/math.js"],
//   "sourcesContent": ["...asli code..."],
//   "names": ["calculateTotal", "items", "price"],
//   "mappings": "AAAA,SAASA,..."      // asli jodi (VLQ me)
// }

// ---- vite.config.js ----
import { defineConfig } from 'vite';
export default defineConfig({
  build: {
    sourcemap: 'hidden'    // true | 'hidden' | 'inline' | false
  }
});

// ---- webpack.config.js ----
// module.exports = {
//   devtool: process.env.NODE_ENV === 'production'
//     ? 'hidden-source-map'      // prod: map banao, public comment nahi
//     : 'eval-source-map'        // dev: tez rebuild + achha debug
// };

// ---- Node server ----
// node --enable-source-maps dist/server.js`, note:`[[.map]] file ek decoder hai. [[hidden]] map banao, error tracker (Sentry) par upload karo, public server par mat rakho.`},
  mistakes:[
    `Production me [[sourcemap: true]] / [[devtool: \"source-map\"]] ke saath [[.map]] files public server par deploy kar dena — koi bhi tumhara asli source padh sakta hai. [[hidden]] (ya [[nosources]]) maps banao, error-tracker par upload karo, aur public deploy se hata do.`,
    `Source map ko \"code ko surakshit/chhupane wala tool\" samajhna, ya build aur map ke versions mismatch hone dena. Map **sirf debugging ka decoder** hai; secrets frontend code me hone hi nahi chahiye. Aur har release par naya map **usi build ke saath** upload karo — warna line numbers galat dikhte hain.`],
  quiz:[
    {q:`Source map kya hai aur browser ko wo kaise milta hai? Aam users ko wo download hota hai?`, a:`Ek [[.map]] (JSON) file jo bani hui (minified) file ki jagah ko **asli file/line/naam** se jodti hai. Bundle ke aakhir ke comment [[//# sourceMappingURL=...]] ya header se milti hai. Browser use **sirf tab** download karta hai jab DevTools khula ho — aam users ko nahi.`},
    {q:`Production me source maps ka surakshit tareeka kya hai? [[hidden]] aur [[nosources]] me kya farak?`, a:`**Hidden** maps banao (bundle me comment nahi), error-tracking service (Sentry) par release version ke saath **upload** karo, public server par mat rakho. [[hidden]]: map banti par link nahi; [[nosources]]: line numbers sahi par asli code ka text map me nahi.`}],
  recap:`Source map = decoder file jo minified/bundled code ko asli file-line me badalti hai (sourceMappingURL se jud ti, DevTools khula ho tab hi download). Vite: build.sourcemap (true/hidden/inline); Webpack: devtool (eval-source-map dev, hidden-source-map prod). Production me hidden maps + Sentry upload, public server par nahi.`,
  can:[`Source map kya hai aur kaise kaam karti hai bata sakte ho`, `Vite aur Webpack me dev/prod ke liye sahi source map option laga sakte ho`, `Production me maps ke suraksha khatre aur hidden-map + error tracker ka tareeka samjha sakte ho`] },
];
