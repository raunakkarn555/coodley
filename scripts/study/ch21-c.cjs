// Stage 1.6 · Chapter c1-6-1 (Web Performance & Core Web Vitals) · topics 8-11
module.exports = [
{ i:8, slug:'react-performance-rerenders', icon:'repeat', title:'React performance — memo, useMemo, useCallback, virtualisation, avoiding re-renders',
  hook:`Tumhari **recipe book** me ek line badli to kya **poori kitaab dobara chhapoge**? Nahi, sirf **wo ek page.** React me kabhi-kabhi **ek chhoti state badalne par poora component tree dobara render** hota hai — bekaar kaam. **Sahi jagah par sahi auzaar** (memo, useMemo, useCallback, virtualisation) se **faltu render roke** jaate hain. **Par sabse zaroori niyam:** **pehle naapo (Profiler), phir sudhaaro** — andaze se har jagah [[memo]] lagana khud ek **bojh** hai. Ye topic **Hooks/Patterns chapter ke React performance** ka **Web Vitals ke nazariye se** doosra roop hai: **INP aur LCP** par asar.`,
  points:[
    `**React kab render karta hai:** (1) **State badli** (us component aur **uske bachchon** ka render). (2) **Parent render hua** to **bachche bhi** (props wahi hon tab bhi). (3) **Context value badli** (sab consumers). **Render ≠ DOM update** — React pehle **virtual compare** karta; asli DOM kam badalta. Par **render function chalana hi** mehnga ho sakta (bhaari list/calculation).`,
    `**Pehle naapo — React DevTools Profiler:** **Record** → interaction karo → **Stop.** Dikhta **kaun sa component kitni der** aur **kyun** render hua ([[Why did this render?]]). **Highlight updates** (render par border). **Production build** par bhi (profiling build) — **dev me StrictMode double render** bhrama deta. **Jo component sach me dheema/baar-baar render** ho, **wahi** sudhaaro.`,
    `**State neeche karo (colocation):** state **jahan chahiye wahin** rakho. Search box ki state **poore page** me ho to **har akshar par poora page render.** Use **chhote component me** nikaalo — bahut baar **kisi [[memo]] ke bina hi** hal. **Sabse sasta aur saaf ilaaj** — pehle yahi.`,
    `**[[children]] pattern (content ko upar uthao):** [[<Layout><HeavyPage /></Layout>]] — [[Layout]] ki state badle to [[children]] (HeavyPage) **dobara nahi banta** (wahi element reference). **Context Provider** ke saath: [[<ThemeProvider>{children}</ThemeProvider>]] me [[children]] render nahi hote jab provider ki state badle. **Bina [[memo]] ka render-roka.**`,
    `**[[React.memo]]:** component ko **lapeto** — **props wahi (shallow compare)** to render **chhodo.** [[const Row = memo(function Row({ item }) {...})]]. **Kaam tab** jab (1) component **bhaari**, (2) **parent baar-baar render** ho, (3) **props aksar wahi.** **Bekaar tab** jab props **har baar badal** (naya object/function har render me) — compare ka kharcha bhi.`,
    `**Props me naya object/function (memo toot-ta):** [[<Row style={{ a: 1 }} onClick={() => ...} />]] — **har render me naya reference** → [[memo]] bekaar. Hal: **[[useCallback]]** (function), **[[useMemo]]** (object/array) **ya** wo cheez **component ke bahar** (constant) rakho. **Dono (memo + stable props) saath chahiye.**`,
    `**[[useMemo]]:** **mehnga calculation ka nateeja yaad rakho** (deps wahi to dobara nahi): [[const sorted = useMemo(() => bigSort(items), [items])]]. **Kab:** (1) calculation **sach me mehnga** (naapo — Profiler/[[console.time]]). (2) **Object/array** jo [[memo]] bachche ko ya [[useEffect]] deps me jaaye. **Bekaar:** har chhoti cheez par ( [[a + b]] ). **Yaad:** [[useMemo]] **performance hint hai, guarantee nahi.**`,
    `**[[useCallback]]:** **function ka reference sthir** (deps wahi to wahi function): [[const onSave = useCallback((id) => {...}, [])]]. **Sirf tab zaroori** jab wo function **[[memo]] wale bachche ko prop** ya **[[useEffect]] deps** me jaaye. **Akele bekaar** (function banana sasta). **[[useCallback]] = [[useMemo]]** ka function-roop.`,
    `**React Compiler (naya, verify):** **React Compiler** (React 19 ke aas-paas, opt-in) **apne aap memoization** daalta — haath se [[memo]]/[[useMemo]]/[[useCallback]] ki **zaroorat kam.** **Phir bhi** pehle **state colocation** aur **naapna** zaroori. Apne version ka **react.dev/learn/react-compiler** dekho (verify). **Haath se memo purane code me milta** — padhna aana chahiye.`,
    `**Keys aur lists:** [[key]] **sthir aur unique** ([[item.id]]; **index nahi** jab list badle) — warna React **galat DOM reuse** karta, state mismatch aur **faltu kaam.** **Key badalna = naya instance** (state reset) — kabhi **jaan-boojh kar** use.`,
    `**Bhaari list — virtualisation (windowing):** **10,000 rows** ek saath render = **DOM bhaari, scroll dheema.** **Windowing:** **sirf dikhne wali (~20) rows** render, baaki khaali jagah. Libraries: **[[react-window]]** (halka), **[[@tanstack/react-virtual]]**, **react-virtuoso.** **Kab:** **sainkdon+ rows.** **Dhyan:** **a11y** (screen reader ko pata nahi sab rows), **Ctrl+F** nahi milta, **dynamic height** thoda mushkil. **Alternatif:** **pagination/infinite scroll**, [[content-visibility: auto]] (CSS).`,
    `**Aur INP ke liye React:** (1) **[[startTransition]] / [[useDeferredValue]]** — **bhaari update ko kam-zaroori** maano, **typing/clicking turant** rahe (React 18+). (2) **Event handler halka** (bhaari kaam [[setTimeout]]/worker/[[startTransition]] me). (3) **Debounce** search. (4) **Context ko todo** (ek bada context = sab render). (5) **Bade tree ko [[Suspense]]/lazy.** (6) **Production build** hamesha.`
  ],
  code:{demo:false, src:`import { memo, useCallback, useMemo, useState, useDeferredValue, startTransition } from "react";

// ---------- 1) STATE NEECHE KARO: search ki state sirf SearchBox me ----------
function SearchBox({ onSearch }) {
  const [text, setText] = useState("");           // har akshar par sirf ye render
  return (
    <input value={text} aria-label="Khojo"
           onChange={(e) => { setText(e.target.value); onSearch(e.target.value); }} />
  );
}

// ---------- 2) memo + sthir props ----------
const Row = memo(function Row({ item, onRemove }) {
  console.log("render", item.id);                  // Profiler/console se jaancho
  return <li>{item.name} <button onClick={() => onRemove(item.id)}>Hatao</button></li>;
});

export default function List({ items }) {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(items);

  // function sthir (Row memo ke kaam aaye)
  const remove = useCallback((id) => setRows((r) => r.filter((x) => x.id !== id)), []);

  // mehnga filter: deps badle tabhi dobara
  const visible = useMemo(
    () => rows.filter((r) => r.name.toLowerCase().includes(query.toLowerCase())),
    [rows, query]
  );

  // typing turant, bhaari list peeche (INP ke liye)
  const deferred = useDeferredValue(visible);

  return (
    <>
      <SearchBox onSearch={(q) => startTransition(() => setQuery(q))} />
      <ul>{deferred.map((it) => <Row key={it.id} item={it} onRemove={remove} />)}</ul>
    </>
  );
}

// ---------- 3) Bahut badi list: virtualisation (@tanstack/react-virtual / react-window) ----------
// import { FixedSizeList } from "react-window";
// <FixedSizeList height={400} width="100%" itemCount={10000} itemSize={36}>
//   {({ index, style }) => <div style={style}>Row {index}</div>}
// </FixedSizeList>
//
// ---------- 4) Pehle naapo: React DevTools -> Profiler -> Record -> interact -> Stop`, note:`Pehle state ko neeche karo (sabse sasta ilaaj), phir zaroorat par [[memo]] + sthir props ([[useCallback]]/[[useMemo]]). [[startTransition]]/[[useDeferredValue]] typing ko turant rakhte hain (INP). Sainkdon rows ho to virtualisation. Hamesha Profiler se naap kar.`},
  mistakes:[
    `**Har component par [[memo]]/[[useMemo]]/[[useCallback]]** lagana (bojh, padhna mushkil) aur **naya object/function prop** de kar [[memo]] ko bekaar kar dena. Pehle Profiler se naapo, state neeche karo; [[memo]] ke saath props bhi sthir rakho.`,
    `**List me [[key={index}]]** (jab list badle/sort ho) aur **sainkdon rows bina virtualisation.** [[key]] sthir [[id]]; badi list par windowing ([[react-window]]/[[@tanstack/react-virtual]]) ya pagination.`],
  quiz:[
    {q:`React me faltu re-render kaise rokte hain? Kram se.`, a:`**Naapo (Profiler)** → **state neeche karo** → [[children]] pattern → **[[memo]] + sthir props** ([[useCallback]]/[[useMemo]]) → bhaari list par **virtualisation** → [[startTransition]]/[[useDeferredValue]] (INP). Andaze se sab par [[memo]] nahi.`},
    {q:`[[useMemo]] aur [[useCallback]] kab zaroori? [[memo]] kab bekaar?`, a:`[[useMemo]] — **mehnga calculation** ya **sthir object/array** (jo memo-child/[[useEffect]] deps me jaaye); [[useCallback]] — **sthir function** jo memo-child/deps me jaaye. [[memo]] **bekaar** jab props har render badlein ya component sasta ho.`}],
  recap:`Render: state badli, parent render, context badla. Pehle Profiler. State colocation, [[children]] pattern. [[memo]] + sthir props, [[useMemo]] (mehnga/sthir object), [[useCallback]] (sthir function). Sthir [[key]]. Virtualisation (sainkdon rows). INP: [[startTransition]], [[useDeferredValue]], halka handler. React Compiler (verify). Production build.`,
  can:[`Profiler se dheema/baar-baar render hone wala component pehchan kar state colocation ya [[memo]] se sudhaar sakte ho.`, `Badi list me virtualisation aur typing ke liye [[useDeferredValue]]/[[startTransition]] laga sakte ho.`]},

{ i:9, slug:'caching-and-delivery', icon:'history', title:'Caching and delivery — Cache-Control, CDN, preload, preconnect, HTTP/2',
  hook:`Society ke **doodhwale** ko socho: wo **roz subah** doodh laata hai. Agar tum **hafte bhar ka doodh ek saath fridge me rakh lo** (cache), to **roz darwaaze par jaane ki zaroorat nahi.** Par **doodh kharab** bhi ho sakta — isliye **\"kitne din chalega\"** ka label chahiye. **Web caching bhi yahi hai:** browser/CDN **file yaad rakhte** hain (dobara download nahi), aur **Cache-Control** label batata **kitni der.** Saath me **CDN** = **paas ki dukaan** (door ke godown ki jagah), aur **HTTP/2-3** = **ek hi gaadi me kai saman.** **Repeat visit ko lagbhag turant** banane ka **sabse bada** tareeka.`,
  points:[
    `**Cache kyun:** **dobara download na karna** = **sabse tez request wo jo hui hi nahi.** **Repeat visitors** ke liye bahut bada fayda, aur **server/CDN ka kharcha kam.** Do jagah: **browser cache** (har user ka apna) aur **CDN/shared cache** (kai users ke beech).`,
    `**[[Cache-Control]] header (sabse zaroori):** [[Cache-Control: max-age=31536000, immutable]] — **1 saal tak** dobara pooche bina cache se (**immutable** = badlegi nahi). [[max-age=0, must-revalidate]] / [[no-cache]] — **har baar server se poochho** (par agar badli nahi to **304**, body nahi). [[no-store]] — **kabhi cache nahi** (nijee/sensitive data). [[public]] (CDN bhi) vs [[private]] (sirf user ka browser).`,
    `**Hashed filenames + lambi cache (best practice):** build me file ka naam **content ke hash** se: [[app.3f9a1c.js]]. File **badli to naam badla** → **naya URL** → naya download. Isliye purani file ko **1 saal** cache de sakte (**immutable**) — **kabhi purana nahi dikhega.** **HTML** ko **chhoti/no-cache** (taaki naye hashed files ka link mile). Vite/webpack/Next ye **apne aap** karte.`,
    `**HTML ka cache:** **[[no-cache]]** (har baar revalidate) ya **chhota [[max-age]]** + **ETag**. Agar HTML lambe cache hui to **naye JS/CSS ka link** users ko **din tak** nahi milega. **CDN par** [[s-maxage]] (CDN ke liye alag) + [[stale-while-revalidate]] (turant purana, peeche se naya).`,
    `**Validation: ETag aur Last-Modified:** server file ke saath **ETag** (pehchaan/hash) bhejta; browser agli baar **[[If-None-Match]]** bhejta; **badla nahi to server [[304 Not Modified]]** (khaali body — chhota, tez). **Fayda:** purane-par-bharosa nahi, par **poora download bhi nahi.**`,
    `**[[stale-while-revalidate]]:** [[Cache-Control: max-age=60, stale-while-revalidate=600]] — 60 s tak taaza; uske baad **600 s tak purana turant dikhao aur peeche se naya laao.** **Tezi + taazagi** dono. API/HTML par kaam ka. **Next.js ISR** isi soch par (pichhle chapter).`,
    `**CDN (Content Delivery Network):** **duniya bhar ke server** (**edge**) jo tumhari files **user ke paas** se dete. **Fayda:** **kam latency** (door ka server nahi), **origin par load kam**, **DDoS bachav**, **compression/image resize.** **Udaharan:** Cloudflare, Vercel/Netlify edge, CloudFront, Fastly. **Static assets** par **zaroori**; **dynamic HTML** par bhi (edge cache/SSR edge). **India me** **local PoP** wala CDN chuno.`,
    `**Compression:** **Brotli ([[br]])** > **gzip** — text (HTML/CSS/JS/JSON/SVG) **60-80% chhota.** Server/CDN me **chalu** karo (aksar default). **Images/video par nahi** (pehle se compressed). **Network tab** me [[content-encoding: br]] dekho.`,
    `**HTTP/2 aur HTTP/3:** **HTTP/1.1** me ek connection par **ek request** (bhaari file peeche ruk jaati — head-of-line). **HTTP/2** — **ek connection par kai requests saath (multiplexing)**, header compression; **kai chhote files ki sazaa kam** (par har chhota file ab bhi overhead). **HTTP/3 (QUIC, UDP)** — **dheeme/atakte network (mobile)** par behtar; **connection setup tez.** **Zyadatar CDN apne aap.** **Purani salaah \"files jodo (sprite/concat)\" ab zaroori nahi**; fir bhi **bahut zyada chhote requests** bekaar.`,
    `**Resource hints dobara:** [[preconnect]] (**doosre origin** ka connection pehle: DNS+TCP+TLS), [[dns-prefetch]], [[preload]] (**is page ko abhi** chahiye — LCP image/font/critical), [[prefetch]] (**agle page** ke liye fursat me), [[modulepreload]]. **Early Hints (103)**: server HTML se pehle hi hints bhej de (CDN support — verify). **Zyada preconnect/preload = bandwidth baant** — **chun kar.**`,
    `**TTFB sudhaar (pehla kadam):** (1) **CDN/edge cache** HTML ka. (2) **Server/database tez** (query, index). (3) **Redirects kam** (har redirect = ek round trip). (4) **Keep-alive/HTTP2-3.** (5) **Static generation (SSG)** jahan ho sake. (6) **Server location** users ke paas. **TTFB kharaab = LCP kharaab.** **bfcache** (back/forward cache) — **Back button par turant** (page ko memory me rakhta) — [[unload]] listener aur [[Cache-Control: no-store]] isse rokte (verify).`,
    `**Service Worker cache (aage ka):** **offline/instant** repeat loads (app shell). **Seekhne me lamba** aur **update/invalidation ka jokhim** — **pehle HTTP cache + CDN pakke karo.** (Workbox / PWA — alag topic.) **Galtiyan:** (1) **Hashed naam bina lambi cache** (repeat par dobara download). (2) **HTML par lambi cache** (purani site). (3) **[[no-store]] har cheez par.** (4) **CDN par private data** [[public]] cache. (5) **Compression band.** (6) **Bahut preload/preconnect.**`
  ],
  code:{demo:false, src:`// ---------- Cache-Control ka khaka (kya, kitni der) ----------
//
//  HTML (index.html)         Cache-Control: no-cache            (har baar revalidate, ETag se 304)
//  app.3f9a1c.js / .css      Cache-Control: public, max-age=31536000, immutable   (hashed => 1 saal)
//  images (hashed/versioned) Cache-Control: public, max-age=31536000, immutable
//  API (public, thoda purana ok)  Cache-Control: public, s-maxage=60, stale-while-revalidate=600
//  User ka nijee data        Cache-Control: private, no-store
//
// ---------- Express me (Node) ----------
import express from "express";
import path from "node:path";
const app = express();

// hashed static files: lambi cache
app.use("/assets", express.static("dist/assets", {
  maxAge: "1y", immutable: true,
}));

// HTML: har baar revalidate
app.get("*", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.sendFile(path.resolve("dist/index.html"));
});

// ---------- Next.js: next.config.js headers ----------
// async headers() {
//   return [{
//     source: "/_next/static/:path*",
//     headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
//   }];
// }

// ---------- Netlify: public/_headers ----------
//   /assets/*
//     Cache-Control: public, max-age=31536000, immutable
//   /index.html
//     Cache-Control: no-cache

// ---------- Jaanch: terminal ----------
//   curl -sI https://example.com/assets/app.3f9a1c.js | grep -i "cache-control\\|content-encoding\\|etag"`, note:`Hashed filenames ko 1 saal ki [[immutable]] cache do aur HTML ko [[no-cache]] — naya deploy hote hi naya hash, naya URL. Nijee data par [[private, no-store]]. [[curl -sI]] se headers jaancho.`},
  mistakes:[
    `**Hashed (versioned) files ko lambi cache na dena** (repeat par dobara download) aur **HTML ko lambi cache dena** (naye JS ka link users tak nahi). Hashed assets [[max-age=1y, immutable]]; HTML [[no-cache]].`,
    `**Nijee data par [[public]] cache** (CDN me dusre ko dikhe) aur **compression band** rakhna, ya **bahut zyada [[preload]]/[[preconnect]].** Nijee par [[private, no-store]]; Brotli/gzip chalu; hint sirf zaroori cheezon par.`],
  quiz:[
    {q:`Hashed filenames + [[immutable]] cache ka kya faayda aur HTML par kya header?`, a:`File badli to **naam (hash) badla** → naya URL, isliye purani ko **1 saal** [[immutable]] cache de sakte — kabhi purana nahi dikhega, repeat visit turant. **HTML par [[no-cache]]** (ya chhota [[max-age]]) taaki naye hashed files ka link mile.`},
    {q:`CDN, compression aur HTTP/2-3 kya karte? TTFB kaise sudhaarein?`, a:`**CDN** = paas ka edge server (kam latency, origin par load kam). **Brotli/gzip** text ko 60-80% chhota. **HTTP/2-3** = ek connection par kai requests (multiplexing), HTTP/3 mobile/atakte network par behtar. **TTFB:** edge-cached HTML, tez server/DB, kam redirects, SSG.`}],
  recap:`Cache: browser + CDN. [[Cache-Control]]: [[max-age]], [[immutable]], [[no-cache]], [[no-store]], [[public/private]], [[s-maxage]], [[stale-while-revalidate]]. Hashed assets = 1 saal immutable, HTML = no-cache. ETag/304. CDN (edge). Brotli. HTTP/2-3. [[preconnect]]/[[preload]]/[[prefetch]] chun kar. TTFB: CDN, tez server, kam redirect. bfcache. Service worker baad me.`,
  can:[`Hashed assets aur HTML ke liye sahi [[Cache-Control]] laga kar [[curl -sI]] se jaanch sakte ho.`, `CDN, compression aur HTTP/2-3 se TTFB aur repeat-visit ko tez karne ka plan bana sakte ho.`]},

{ i:10, slug:'third-party-scripts-cost', icon:'package', title:'Third-party scripts — analytics, chat widgets, ads and their cost',
  hook:`Tumne ghar me **bijli ka meter** lagwaya, phir **ek-ek karke** mehmaan aaye: **plumber, painter, TV wala, AC wala** — har ek ne **kuch na kuch** badla. Ek din ghar **bhara-bhara** aur **dheema** lagne laga. **Third-party scripts bhi aise mehmaan hain:** **analytics, chat widget, ad, A/B test, heatmap, social button, tag manager.** Har ek **kuch KB** laata, **kuch CPU** khaata, **kuch network calls** karta. **Ek ek kar ke chhota**, par **milkar** site ko **bahut dheema** kar dete — aur **tumhare control me nahi.** Aaj **inki keemat** aur **kaise sambhalein.**`,
  points:[
    `**Third-party script kya:** **tumhare domain ke bahar** se aayi JS ([[<script src="https://other.com/x.js">]]): **Google Analytics/Tag Manager, Meta Pixel, Hotjar, Intercom/Crisp chat, ads (AdSense), A/B (Optimizely), video/maps embeds, Razorpay/Stripe checkout, cookie banners.** Zyadatar **marketing/business** ki maang.`,
    `**Unki keemat:** (1) **Download** (bytes). (2) **Parse/execute** (main thread — **INP/TBT**). (3) **Extra connections** (DNS+TLS har domain par). (4) **Aur scripts khinchna** (ek script **dusre** laati — chain). (5) **Layout shift** (ads/widget late). (6) **Memory.** (7) **Privacy/cookies.** (8) **Tumhare control me nahi** — kal unka naya version dheema ho sakta.`,
    `**Naapo (kitna bhaari):** DevTools → **Network** → **\"3rd-party\"** filter; **Lighthouse** me **\"Reduce the impact of third-party code\"** (blocking time); **Performance** tab (kis domain ka script kitni der); **WebPageTest ka Request Map/domain breakdown**; **\"Block request domain\"** karke **before/after** dekho. **Aksar 1-2 script** aadhe ka kaaran hoti.`,
    `**Zaroorat par hi (audit):** har script par poocho: (1) **Kya sach me chahiye?** (kisi ne dekha bhi analytics ko?). (2) **Kaun istemaal karta?** (3) **Kitna kharcha** (naapo)? (4) **Halka vikalp** hai? (jaise **Plausible/Umami/Cloudflare Analytics** — chhote). **Purane/bhoole hue scripts** hatao. **Sabse tez script wo jo load hi nahi hui.**`,
    `**Load kaise karein (rukawat nahi):** (1) **[[async]]/[[defer]]** hamesha. (2) **Late load:** **page load ke baad** ya **user ke kuch karne par** ( [[requestIdleCallback]], [[load]] event, **scroll/click par** ). (3) **Facade pattern:** **asli widget ki jagah halka nakli (screenshot/button)**, **click par asli load** — **YouTube embed** ([[lite-youtube-embed]]), **chat widget**, **maps.** **Bahut bada fayda.**`,
    `**Facade ka udaharan:** YouTube iframe **~500 KB+** laata. **Facade:** **thumbnail image + play button** (chhota). **Click par** asli iframe daalo. Chat widget: **ek chhota button**, **click par** script load. **LCP/INP dono bachte.**`,
    `**Worker me chalao (Partytown):** **[[@builder.io/partytown]]** — third-party scripts ko **web worker** me chalaata (**main thread khali**). Analytics/tag manager ke liye kaam ka; **sab scripts sahi nahi chalti** (DOM access chahiye) — test. **Next.js [[next/script]]** — [[strategy]]: [[afterInteractive]] (default), [[lazyOnload]] (idle par), [[beforeInteractive]] (kam), [[worker]] (experimental — verify).`,
    `**Layout shift rokna:** ads/embeds ke liye **jagah pehle se** ( [[min-height]], [[aspect-ratio]], fixed container ). Cookie banner **overlay** (content dhakel kar nahi, **dhakka dekar nahi**). **Late ad** [[display:none]] se bachna ya **reserved slot.**`,
    `**Tag manager ka khatra:** **GTM** me marketing log **bina developer** scripts jod dete — **dheere-dheere bhaari.** **Niyam:** GTM ka **audit** (kaun si tags), **trigger sahi** (har page par nahi), **dev ki nigrani**, aur **perf budget.** **Server-side tagging** (bade) — script server par.`,
    `**Self-host ya proxy:** kuch scripts (analytics, fonts) **apne domain par** (ya CDN proxy) se — **extra DNS/TLS nahi**, **cache control**, par **update ki zimmedari.** **Versions pin** karo, **SRI** ([[integrity="sha384-..."]]) jahan versioned file ho — **supply-chain suraksha** (script badal kar kuch kharaab na kare). **CSP** se bhi seemit karo (kaun se domain allowed).`,
    `**Galtiyan:** (1) **Bina naape** scripts jodte jaana. (2) **Head me normal [[<script>]]** (blocking). (3) **Facade na banana** (chat/video). (4) **GTM ko khula chhodna.** (5) **Reserved space na dena** (CLS). (6) **Purane/unused scripts** na hatana. (7) **Third-party par poora bharosa** (security/privacy).`
  ],
  code:{demo:false, src:`<!-- 1) Third-party ko hamesha async/defer; critical path se bahar -->
<script async src="https://analytics.example.com/a.js"></script>

<!-- 2) YouTube facade: pehle sirf thumbnail+button, click par asli iframe -->
<div class="yt" data-id="dQw4w9WgXcQ" style="aspect-ratio:16/9;background:#000;position:relative">
  <button type="button" aria-label="Video chalao" style="position:absolute;inset:0;width:100%;
          background:url(https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg) center/cover;border:0;cursor:pointer">
    Chalao
  </button>
</div>
<script type="module">
  // click par hi asli iframe load (bahut halka facade)
  document.querySelectorAll(".yt").forEach((box) => {
    box.querySelector("button").addEventListener("click", () => {
      box.innerHTML =
        '<iframe width="100%" height="100%" allow="autoplay; encrypted-media" allowfullscreen ' +
        'src="https://www.youtube-nocookie.com/embed/' + box.dataset.id + '?autoplay=1"></iframe>';
    }, { once: true });
  });
</script>

<!-- 3) Chat widget: page idle hone par load -->
<script type="module">
  function loadChat() {
    const s = document.createElement("script");
    s.src = "https://chat.example.com/widget.js"; s.async = true;
    document.head.appendChild(s);
  }
  if ("requestIdleCallback" in window) requestIdleCallback(loadChat, { timeout: 5000 });
  else window.addEventListener("load", () => setTimeout(loadChat, 3000));
</script>

<!-- 4) Next.js me:
//   import Script from "next/script";
//   <Script src="https://analytics.example.com/a.js" strategy="lazyOnload" />
-->

<!-- 5) Versioned script par SRI (supply-chain suraksha)
<script src="https://cdn.example.com/lib@1.2.3/lib.min.js"
        integrity="sha384-HASH_YAHAN" crossorigin="anonymous" defer></script> -->

<style>
  /* ads/embeds ke liye jagah pehle se (CLS nahi) */
  .ad-slot { min-height: 250px; }
</style>`, note:`Third-party scripts [[async]]/[[defer]], idle par ya click par (facade) load karo, aur ads/embeds ke liye jagah pehle se rakho. SRI sirf versioned file par lagti hai. Naap kar dekho ki kaun si script sabse bhaari hai.`},
  mistakes:[
    `**Bina naape scripts jodte jaana** aur **head me normal [[<script>]]** (blocking). Audit karo (zaroorat? vikalp?), [[async]]/[[defer]], aur idle/click par load.`,
    `**Video/chat/maps ka facade na banana** aur ads/embeds ke liye **jagah pehle se na rokna** (CLS). Click par asli widget load karo; [[min-height]]/[[aspect-ratio]] se slot reserve karo; GTM ka audit bhi.`],
  quiz:[
    {q:`Third-party scripts ki keemat kya hoti hai aur kaise naapein?`, a:`Download + **main-thread execute (INP/TBT)** + extra connections + aur scripts khinchna + layout shift + control nahi. **Naapna:** Network ka 3rd-party filter, Lighthouse (third-party impact), Performance tab, domain **block** karke before/after.`},
    {q:`Facade pattern aur Partytown kya hain?`, a:`**Facade** = asli widget ki jagah halka nakli (thumbnail/button), **click par asli load** (YouTube, chat). **Partytown** = third-party scripts **web worker** me (main thread khali) — par sab scripts nahi chalti, test karo.`}],
  recap:`Third-party = analytics, chat, ads, A/B, embeds — bytes + CPU + connections + chain + CLS + control nahi. Naapo (Network/Lighthouse/block domain). Audit (zaroorat, vikalp, hatao). [[async]]/[[defer]], idle/click par, facade, Partytown, [[next/script]] strategy. Slot reserve (CLS). GTM audit. SRI, CSP, pin versions.`,
  can:[`Third-party scripts ka asar naap kar bade kaaran pehchan sakte ho.`, `Facade, late load aur reserved slot se unka asar kam kar sakte ho.`]},

{ i:11, slug:'main-thread-long-tasks-inp', icon:'clock', title:'Main thread work — long tasks, scheduler.yield, web workers',
  hook:`Ek **chai ki dukaan** par **ek hi dukaandaar** hai. Wo **ek bade order** (50 chai) me laga hai, aur **naya grahak** aakar bolta hai \"ek chai.\" **Use intezaar karna padega** jab tak bada order khatam na ho — chahe uska kaam 10 second ka ho. **Browser ka main thread bhi ek hi dukaandaar** hai: **JS chalana, click sunna, layout, paint — sab ek hi line me.** Agar **koi JS 300 ms** lagaata hai (**long task**), to **us dauran click/scroll ka jawab nahi** — user ko **atakta** lagta. **INP isi ka naap hai.** Aaj **long tasks todna** aur **kaam main thread se hatana.**`,
  points:[
    `**Main thread kya karta:** **JavaScript chalana**, **event handlers**, **style/layout/paint**, **user input** sunna — **sab ek hi thread** par, **ek ke baad ek.** Jab wo **busy**, to **click, tap, typing, scroll** sab **line me ruki.** Isliye **kam kaam, chhote tukde.**`,
    `**Long task kya hai:** **koi bhi task jo 50 ms se zyada** main thread rokta. DevTools Performance me **laal kone wale** blocks. **Lighthouse TBT (Total Blocking Time)** = sab long tasks ka **50 ms se upar ka hissa** jod. **INP** par seedha asar: **input delay** (click aaya par thread busy).`,
    `**INP ke teen hisse (dobara):** (1) **Input delay** — event aaya par **main thread busy** (long task). (2) **Processing time** — **tumhara handler** kitna chala. (3) **Presentation delay** — handler ke baad **render/paint** kitni der. **Sudhaar:** (1) long tasks todo; (2) **handler halka**; (3) **kam DOM / kam layout kaam.**`,
    `**Kaam kahan se aata:** **bhaari JS (bundle/parse)**, **bade loops/sorting/filter**, **JSON.parse bade**, **bade DOM updates (kai nodes)**, **forced layout/reflow** (padhna-likhna mix), **third-party scripts**, **React ka bada render**, **hydration** (SSR ke baad), **bhaari CSS selectors/animations.**`,
    `**Tukde karo — yield to main thread:** **bade kaam ko chhote tukdon me** aur **beech me thread chhodo** taaki browser **input** sambhaal sake. **Purana:** [[setTimeout(fn, 0)]] (nayi task). **Behtar (naya):** **[[scheduler.yield()]]** — **chhodo aur wapas wahin se (priority ke saath)**: [[await scheduler.yield()]]. **Support:** Chrome ne diya, **baaki browsers me fallback** chahiye (verify): [[const yieldNow = () => (\"scheduler\" in globalThis && scheduler.yield) ? scheduler.yield() : new Promise(r => setTimeout(r))]].`,
    `**Chunking ka udaharan:** 10,000 items process: **ek loop me sab** (long task) (galat). **100-100 ke tukde**, har tukde ke baad [[await yieldNow()]] (sahi). Ya **time-based:** **~50 ms se zyada** chale to yield. **Fayda:** beech me **click ka jawab** milta.`,
    `**Handler halka rakho:** click par **sirf zaroori turant kaam** (UI badlao), **baaki baad me** ( [[setTimeout]]/[[requestIdleCallback]]/[[startTransition]]/analytics [[sendBeacon]] ). **\"Pehle paint, phir kaam\"** — handler me [[await yieldNow()]] ya [[requestAnimationFrame]] se **paint hone do**, phir bhaari kaam. React: [[startTransition(() => setState(...))]].`,
    `**Web Workers (kaam main thread se hata do):** **alag thread** par JS — **bhaari hisaab (image process, bada sort/search, parse CSV, crypto, WASM)**. [[const w = new Worker(new URL("./w.js", import.meta.url), { type: "module" })]]; [[w.postMessage(data)]]; [[w.onmessage]]. **Seema:** **DOM nahi**; data **copy (structured clone)** hota (bada data mehnga → [[Transferable]] / [[SharedArrayBuffer]]). **Libraries:** **Comlink** (worker ko normal function jaisa), **Vite worker support**, **Partytown** (third-party).`,
    `**Aur auzaar:** **[[requestIdleCallback]]** (khaali samay par — kam zaroori kaam), **[[requestAnimationFrame]]** (paint se pehle UI kaam), **[[content-visibility: auto]]** (CSS — screen ke bahar ka render chhodo), **[[isInputPending()]]** (input aaya? — kam-support, verify), **debounce/throttle** (baar-baar events), **passive listeners** ([[{ passive: true }]] scroll/touch), **layout thrashing** se bachna (reads ek saath, phir writes).`,
    `**Layout thrashing:** loop me **padhna ([[offsetHeight]]) aur likhna ([[style.height]])** mix — har padhne par browser **layout dobara** karta (**forced reflow**). **Hal:** pehle **sab padho**, phir **sab likho** (batch); ya [[requestAnimationFrame]]; ya CSS (transform/opacity — layout nahi). DevTools Performance me **\"Forced reflow\"** warning.`,
    `**Naapna aur seekhna:** (1) **DevTools Performance** → record interaction → **laal long tasks**, **\"Interactions\"** track (INP). (2) **web-vitals attribution** ( **INP ka kaaran: kaun sa handler/element** ). (3) **Lighthouse TBT.** (4) **Long Tasks API / Long Animation Frames (LoAF) API** — **kaun sa script** kitni der (verify support). **Galtiyan:** (1) **Ek bada loop** bina yield. (2) **Handler me bhaari kaam.** (3) **Layout thrashing.** (4) **Worker me DOM** chhedna (nahi chalega). (5) **Bade data ka baar-baar postMessage.** (6) **[[scheduler.yield]]** ko bina fallback ke maan lena.`
  ],
  code:{demo:false, src:`// ---------- 1) yield helper (scheduler.yield, na ho to setTimeout) ----------
const yieldNow = () =>
  (typeof scheduler !== "undefined" && scheduler.yield)
    ? scheduler.yield()
    : new Promise((resolve) => setTimeout(resolve));

// ---------- 2) Bada loop todna: har ~50 ms par yield ----------
async function processAll(items, processOne) {
  let last = performance.now();
  for (const item of items) {
    processOne(item);
    if (performance.now() - last > 50) {   // long task banne se pehle
      await yieldNow();                    // browser ko click/scroll sambhalne do
      last = performance.now();
    }
  }
}

// ---------- 3) Handler halka: pehle paint, phir bhaari kaam ----------
button.addEventListener("click", async () => {
  statusEl.textContent = "Ho raha hai...";     // turant UI badlao
  await yieldNow();                            // paint hone do
  heavyWork();                                 // phir bhaari kaam
  statusEl.textContent = "Ho gaya";
});

// ---------- 4) Layout thrashing se bacho: padho sab, phir likho sab ----------
const els = [...document.querySelectorAll(".box")];
const heights = els.map((el) => el.offsetHeight);            // sab padho
els.forEach((el, i) => { el.style.height = heights[i] + 10 + "px"; });  // phir sab likho

// ---------- 5) Web Worker: bhaari hisaab main thread se bahar ----------
// worker.js
//   self.onmessage = (e) => {
//     const result = e.data.numbers.reduce((a, b) => a + b, 0);   // bhaari kaam
//     self.postMessage(result);
//   };
// main.js
const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
worker.postMessage({ numbers: Array.from({ length: 5_000_000 }, (_, i) => i) });
worker.onmessage = (e) => { console.log("nateeja:", e.data); worker.terminate(); };

// ---------- 6) CSS: screen ke bahar ka render chhodo ----------
//   .card-list > .card { content-visibility: auto; contain-intrinsic-size: 0 300px; }`, note:`Long task (50 ms+) todne ke liye beech-beech me yield karo ([[scheduler.yield]], fallback [[setTimeout]]). Handler me pehle UI badlao, phir bhaari kaam. Bhaari hisaab ke liye Web Worker. Padhna aur likhna alag-alag batch me karo (layout thrashing se bacho).`},
  mistakes:[
    `**Ek bada loop bina yield** (long task, click ka jawab nahi) aur **handler me bhaari kaam pehle** (paint late). 50 ms se pehle [[yield]], handler me pehle UI badlao phir kaam; bhaari hisaab Web Worker me.`,
    `**Layout thrashing** (loop me [[offsetHeight]] padhna + [[style]] likhna) aur **worker me DOM** chhedna ya bade data ka baar-baar [[postMessage]]. Sab padho phir sab likho; worker me DOM nahi (sirf data), bade data ke liye [[Transferable]].`],
  quiz:[
    {q:`Long task kya hai aur INP ko kaise bigaadta? Kaise todein?`, a:`**50 ms se zyada** main thread rokne wala task. Click aane par thread busy to **input delay** badhta (INP). **Todna:** chhote tukde + beech me [[await scheduler.yield()]] (fallback [[setTimeout]]), handler halka, [[startTransition]], bhaari kaam **Web Worker** me.`},
    {q:`Web Worker kab aur uski seema kya?`, a:`**Bhaari hisaab** (image process, bada sort/parse, crypto) main thread se hatane ko. **Seema:** **DOM nahi**, data **copy** hota (bada data mehnga — [[Transferable]]). Comlink se aasaan; third-party ke liye Partytown.`}],
  recap:`Main thread ek hi: JS, events, layout, paint. Long task (>50 ms) = atakna; TBT/INP. INP = input delay + processing + presentation. Tukde + [[scheduler.yield]] (fallback [[setTimeout]]), halka handler (pehle paint), [[startTransition]], [[requestIdleCallback]], [[content-visibility]], passive listeners, layout thrashing se bacho. Web Worker (DOM nahi, data copy; Comlink/Partytown). DevTools + web-vitals attribution + LoAF.`,
  can:[`Long task pehchan kar chunking aur [[yield]] se INP sudhaar sakte ho.`, `Bhaari hisaab Web Worker me daal kar main thread khali rakh sakte ho.`]},
];
