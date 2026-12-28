// Stage 1.5 · Chapter c1-5-4 (React Router & State Management) · topics 0-2
module.exports = [
{ i:0, slug:'react-router-basics', icon:'compass', title:'React Router v8 — BrowserRouter, Routes, Route, Link, NavLink, Outlet',
  hook:`Dilli **Metro ke station** par jaao. Har platform ke upar **board** laga hai: \"Yellow Line — Huda City Centre.\" Tum board padhte ho aur **us platform par** pahunch jaate ho. Station wahi hai, **dheere-dheere alag-alag platform** dikhte hain. **React Router wahi board-system hai.** Tumhara React app ek hi HTML page hai (**Single Page App**). Par user ko chahiye ki **address bar ka URL badle** ([[/about]], [[/products]]), **back button chale**, aur kisi ko **link bhejo** to wahi page khule. Router **URL dekhta hai aur tay karta hai kaun sa component dikhana hai** — page reload kiye bina. Pichhle chapter ke Notes app me tumne screens **if-else** se badle the — wahan URL nahi badalta tha, refresh karte hi wapas shuru. Ab asli tareeka seekhte hain.`,
  points:[
    `**Samasya:** SPA me **ek hi HTML file** hoti hai. Bina router ke: URL kabhi nahi badalta, **refresh par pehle screen**, **back button** site se bahar le jaata hai, aur kisi page ka **link share nahi** ho sakta. Router **URL aur screen ka rishta** banata hai: URL badla → component badla; component badla → URL badla.`,
    `**Install aur version:** [[npm i react-router]] — abhi **React Router v8** hai, aur import seedha [[\"react-router\"]] se hota hai. Purana [[react-router-dom]] package v8 me **hata diya gaya** hai. v8 ko **React 19.2.7+** aur **Node 22.22+** chahiye, aur ye sirf ESM hai. [[RouterProvider]] (data router) [[\"react-router/dom\"]] se aata hai. Purane project me: [[react-router-dom]] uninstall karo, [[react-router]] lagao, imports badlo, phir upgrade guide dekho.`,
    `**[[BrowserRouter]]:** poore app ko ek baar lapeto, [[main.jsx]] me: [[<BrowserRouter><App /></BrowserRouter>]]. Ye browser ki **History API** ([[pushState]]) use karta hai, isliye **saaf URL** ([[/about]]). Isse purani wali [[HashRouter]] [[/#/about]] deti hai (server ki zaroorat nahi, par URL bhadda).`,
    `**[[Routes]] aur [[Route]]:** [[<Routes><Route path=\"/\" element={<Home />} /><Route path=\"/about\" element={<About />} /></Routes>]]. Har [[Route]] ek **URL pattern ([[path]])** ko ek **component ([[element]])** se jodta hai. React Router **sabse achha match** chunta hai ([[exact]] likhne ki zaroorat nahi — v5 ki cheez). [[element]] me **JSX** jaata hai ([[<Home />]]), sirf naam ([[Home]]) nahi.`,
    `**Khaas routes:** [[index]] route ([[<Route index element={<Home />} />]]) — parent ke URL par default. **Catch-all** [[path=\"*\"]] — koi bhi anjaan URL → **404 page** ([[<NotFound />]]). 404 page zaroor banao, warna galat URL par khaali screen.`,
    `**[[Link]]:** [[<Link to=\"/about\">Baare me</Link>]]. Ye asal me ek **[[<a href>]]** banata hai, par click par **page reload nahi karta** (React Router URL badal kar naya component dikhata hai). **Andar ke raaste ke liye hamesha [[Link]]**, [[<a href>]] nahi — [[<a>]] se **poora page reload** hota hai aur app ki **state mit jaati** hai. **Bahar ki site** ([[https://...]]) ke liye normal [[<a>]].`,
    `**[[NavLink]]:** [[Link]] jaisa, par jab URL us link se **match** kare to **apne aap [[active]] class** aur **[[aria-current=\"page\"]]** laga deta hai (screen reader ko bhi \"abhi yahan ho\" pata chalta hai). Style: [[className={({ isActive }) => isActive ? \"on\" : \"\"}]]. **[[end]] prop:** [[<NavLink to=\"/\" end>]] — warna [[/]] **har URL se match** karke hamesha active dikhega.`,
    `**Relative links:** [[to=\"about\"]] (bina [[/]]) **current route ke hisaab se** judta hai; [[to=\"..\"]] ek level upar. Nested routes me ye bahut kaam aata hai (agla topics). Shuruaat me [[/]] wale **poore raaste** likhna saaf rehta hai.`,
    `**Teen mode:** (1) **Declarative** — [[<BrowserRouter>]] + [[<Routes>]], saada JSX (is chapter me yahi). (2) **Data** — [[createBrowserRouter([...])]] + [[<RouterProvider>]]: routes array me, saath me **loaders/actions/[[errorElement]]**. (3) **Framework** — Vite plugin ke saath file/config routes, SSR aur type safety. Pehle (1) se concept pakdo; data wali zaroorat badhe to (2).`,
    `**Deploy ka dhyan:** [[/products]] par **refresh** karo to browser server se [[/products]] maangta hai — server ke paas aisi file nahi → **404**. Hal: server ko kaho **har URL par [[index.html]] do.** Netlify: [[public/_redirects]] me [[/* /index.html 200]]. Vite dev server ye khud karta hai; deploy par tumhe karna padta hai.`,
    `**Accessibility (SPA ki kami):** page reload nahi hota, to screen reader ko **\"naya page aaya\"** pata nahi chalta aur focus purani jagah rehta hai. Karo: har page par [[document.title]] badlo, route badalne par **[[h1]] par focus** (ya ek [[aria-live]] sandesh), aur [[skip link]] rakho. Ye behad zaroori aur aksar bhooli jaane wali cheez hai.`],
  code:{demo:false, src:`// main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";       // react-router-dom ab nahi
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// App.jsx
import { NavLink, Route, Routes } from "react-router";

const Home = () => <h1>Ghar</h1>;
const About = () => <h1>Hamare baare me</h1>;
const NotFound = () => <h1>Ye page nahi mila</h1>;

function App() {
  return (
    <>
      <nav aria-label="Mukhya">
        {/* end: warna "/" har URL par active dikhta */}
        <NavLink to="/" end>Home</NavLink>{" "}
        <NavLink to="/about">About</NavLink>
      </nav>

      <main>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />   {/* 404 */}
        </Routes>
      </main>
    </>
  );
}
export default App;

// NavLink active hone par <a aria-current="page" class="active"> banata hai.
// CSS:  nav a.active { font-weight: 700; }
// Netlify deploy: public/_redirects  =>  /*  /index.html  200`, note:`[[Link]]/[[NavLink]] click par page reload **nahi** hota (Network tab me dekho: naya HTML nahi aata). [[NavLink]] active hone par [[aria-current=\"page\"]] khud lagata hai.`},
  mistakes:[
    `Andar ke raaste ke liye **[[<a href=\"/about\">]]** use karna. Poora page reload hota hai, **sab state mit jaati** hai aur app dheema lagta hai. Andar ke liye [[Link]]/[[NavLink]]; [[<a>]] sirf bahar ki site ke liye.`,
    `Deploy ke baad **refresh par 404** (server ko [[index.html]] par fallback nahi bataya) aur [[NavLink to=\"/\"]] me **[[end]] bhoolna** (home hamesha active). Fallback ([[_redirects]]) lagao aur [[/]] par [[end]] do. Ek [[path=\"*\"]] 404 route bhi rakho.`],
  quiz:[
    {q:`SPA me router kyun chahiye? [[Link]] aur [[<a>]] me kya farak?`, a:`Ek hi HTML page hai, to router **URL ↔ screen** ka rishta banata hai (back button, refresh, share link). [[Link]] click par **reload nahi** karta (URL badal kar component badalta hai); [[<a href>]] **poora reload** karta hai aur state mita deta hai.`},
    {q:`[[NavLink]] [[Link]] se alag kaise hai? [[end]] prop kab chahiye?`, a:`[[NavLink]] match hone par **[[active]] class aur [[aria-current=\"page\"]]** khud lagata hai. [[to=\"/\"]] par [[end]] chahiye, warna [[/]] har URL se match hokar hamesha active dikhega.`}],
  recap:`Router = URL aur screen ka rishta. [[BrowserRouter]] app ko lapetta hai, [[Routes]]/[[Route path element]] mapping karte hain ([[index]], [[*]] for 404), [[Link]] bina reload ke chalta hai, [[NavLink]] active dikhata hai ([[end]] ke saath). Deploy par [[index.html]] fallback; a11y me title aur focus.`,
  can:[`Teen-chaar page ka app [[Routes]], [[Link]] aur [[NavLink]] se bana sakte ho (404 ke saath).`, `[[Link]] vs [[<a>]], [[end]] prop aur deploy par refresh-404 ka hal samjha sakte ho.`]},

{ i:1, slug:'route-params-search-params', icon:'hash', title:'Route params — :id — useParams(); query strings — useSearchParams()',
  hook:`Railway ticket par **PNR number** hota hai — **ye batata hai kaun si ticket.** Aur booking window par tum bolte ho: \"**3AC, kal ki date, sirf Rajdhani**\" — ye **dekhne ka tareeka (filter)** hai, ticket ki pehchaan nahi. **URL me bhi yahi do cheezein hoti hain.** **Route param** ([[/products/42]]) — **kaun si cheez** (pehchaan). **Query string** ([[/products?category=chai&page=2]]) — **kaise dikhana hai** (filter, sort, page). Dono ko URL me rakhne ka bada fayda: **link share karo, refresh karo, back dabao — sab wahi dikhega.** Aaj seekhte hain [[useParams]] aur [[useSearchParams]], aur kab kaun sa.`,
  points:[
    `**Route param (dynamic segment):** [[<Route path=\"/products/:id\" element={<ProductPage />} />]]. [[:id]] ek **khaali jagah** hai jo kuch bhi ho sakti hai ([[/products/7]], [[/products/chai]]). Ek pattern **hazaaron URLs** ko sambhalta hai — har product ke liye alag Route nahi likhna.`,
    `**[[useParams]]:** [[const { id } = useParams();]] — ek object milta hai ([[{ id: \"42\" }]]). **Hamesha STRING** hota hai! [[id === 42]] **false** hai. Number chahiye to [[Number(id)]]. Kai params: [[/users/:userId/posts/:postId]] → [[{ userId, postId }]]. **Optional** segment ([[:lang?]]) URL me ho bhi sakta hai aur nahi bhi. **Splat** [[*]] baaki poora raasta deta hai ([[params[\"*\"]]]).`,
    `**Link banana:** [[<Link to={"/products/" + p.id}>{p.title}</Link>]] (template literal bhi chalta hai). Agar segment me **khula text** ho (space, [[/]], [[?]]) to [[encodeURIComponent(text)]] karo, warna URL toot sakta hai.`,
    `**Param badalne par data laana:** [[/products/1]] se [[/products/2]] par jaane par **wahi component** (instance) rehta hai — sirf [[id]] badalta hai. Data **[[useEffect]] me [[[id]]] dependency** par fetch karo (cleanup ke saath), ya **TanStack Query** me [[id]] ko query key banao (aage). Bhoolne par **purana product** dikhta rehta hai.`,
    `**Query string:** [[?q=chai&page=2]] — **?** ke baad [[key=value]] jodi, [[&]] se alag. **Zaroori nahi** hota (URL bina uske bhi chalta hai). Filter, sort, search, page number — isi me. Browser ka asli tool [[URLSearchParams]] hai (URL API topic); React Router uska hi wrapper deta hai.`,
    `**[[useSearchParams]]:** [[const [searchParams, setSearchParams] = useSearchParams();]]. **Padho:** [[searchParams.get(\"q\")]] (na ho to [[null]]), [[getAll(\"tag\")]], [[has(\"x\")]]. **Likho:** [[setSearchParams({ q: \"chai\", page: \"1\" })]] — ye **saare** params ko is naye object se **badal deta hai** (purane hat jaate hain!). Purane rakhne ho to function form: [[setSearchParams((prev) => { prev.set(\"page\", \"2\"); return prev; })]] (verify). Value hamesha **string**.`,
    `**Path ya query?** **Path = pehchaan** (kaun sa product, kaun sa user). **Query = nazariya** (filter, sort, page, search). Test: \"agar ye hataa dun to bhi wahi cheez rahegi?\" — haan to query. Aur \"kya ise bookmark/share karna chahiye?\" — haan to URL me, [[useState]] me nahi.`,
    `**URL ko state ka source banao:** search/filter ko **[[useState]] aur URL dono** me mat rakho (do jagah = bekaar sync). **URL se padho, URL me likho:** [[const page = Number(searchParams.get(\"page\")) || 1;]]. Fayda: refresh, back button, share sab apne aap. Search box me type karte waqt [[setSearchParams(..., { replace: true })]] taaki **har akshar ek nayi history entry** na banaye.`,
    `**URL ka data bharosemand nahi:** koi bhi [[?page=abc]] ya [[?page=-5]] type kar sakta hai. **Default aur jaanch** do: [[Number(x) || 1]], [[Math.max(1, ...)]], allowed values ki list. Zod se [[safeParse]] bhi (pichhla chapter).`,
    `**Galat id par kya:** [[/products/99999]] — fetch ke baad **\"nahi mila\"** dikhao ya [[<Navigate to=\"/404\" replace />]]. Khaali screen ya crash nahi. **Accessibility:** page number **link** ya button ho, natijon ki ginti ek [[aria-live=\"polite\"]] me (\"12 products mile\").`],
  code:{demo:false, src:`import { Link, Route, Routes, useParams, useSearchParams } from "react-router";

const PRODUCTS = [
  { id: 1, name: "Adrak chai", category: "chai" },
  { id: 2, name: "Masala chai", category: "chai" },
  { id: 3, name: "Samosa", category: "snack" },
];

// /products?category=chai  — filter URL me
function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "all";      // URL se padho (string/null)

  const shown = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  function choose(value) {
    // all hone par param hata do, warna set; replace: history me bheed nahi
    setSearchParams(value === "all" ? {} : { category: value }, { replace: true });
  }

  return (
    <section>
      <label htmlFor="cat">Category</label>
      <select id="cat" value={category} onChange={(e) => choose(e.target.value)}>
        <option value="all">Sab</option>
        <option value="chai">Chai</option>
        <option value="snack">Snack</option>
      </select>
      <p role="status">{shown.length} cheezein mili</p>
      <ul>
        {shown.map((p) => (
          <li key={p.id}>
            <Link to={"/products/" + p.id}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// /products/2  — pehchaan path me
function ProductPage() {
  const { id } = useParams();                       // "2" — STRING
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) return <p>Ye product nahi mila. <Link to="/products">Wapas</Link></p>;
  return <h1>{product.name}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductPage />} />
    </Routes>
  );
}`, note:`Dropdown badalte hi URL badalta hai ([[?category=chai]]) — page refresh karo ya link kisi ko bhejo, wahi filter dikhega. [[id]] string hai, isliye [[Number(id)]].`},
  mistakes:[
    `[[useParams]] ke [[id]] ko **number** samajhna ([[p.id === id]] → [[1 === \"1\"]] false) aur [[/products/1]] se [[/products/2]] par jaate waqt **data dobara na laana** (wahi component, sirf [[id]] badla). [[Number(id)]] karo aur data ko [[id]] par nirbhar rakho ([[useEffect]] ya query key).`,
    `[[setSearchParams({ page: 2 })]] se **baaki params mita dena** ([[q]], [[category]] gayab), ya filter ko **[[useState]] aur URL dono** me rakhna. URL ko **ek hi sach** banao: URL se padho, URL me likho (purane rakhne ho to function form), aur typing par [[replace: true]].`],
  quiz:[
    {q:`Route param aur query string me kya farak? Kab kaun sa?`, a:`**Param** ([[/products/42]]) = **pehchaan** (kaun si cheez), path ka hissa, zaroori. **Query** ([[?page=2&sort=price]]) = **dekhne ka tareeka** (filter/sort/page), optional. Jo share/bookmark hona chahiye wo URL me.`},
    {q:`[[useParams]] ki value ka type kya hota hai? [[setSearchParams]] purane params ke saath kya karta hai?`, a:`Hamesha **string** ([[Number(id)]] karo). [[setSearchParams(obj)]] saare purane params ko naye object se **badal deta** hai; purane rakhne ke liye [[prev]] wala function form use karo.`}],
  recap:`Param ([[:id]], [[useParams]]) = pehchaan, hamesha string. Query ([[useSearchParams]]) = filter/sort/page, [[setSearchParams]] sab badalta hai. URL ko state ka source banao (refresh/back/share), default aur jaanch do, typing par [[replace]], galat id par saaf \"nahi mila\".`,
  can:[`[[/products/:id]] page aur [[?category=...]] filter wala list banakar URL se state chala sakte ho.`, `Path vs query aur string-type ke phande samjha sakte ho.`]},

{ i:2, slug:'usenavigate-uselocation', icon:'move', title:'useNavigate, useLocation — programmatic navigation',
  hook:`Auto-rickshaw me baithe ho. **Tarika 1:** tum **board par likha rasta** dekhkar khud chalte ho — ye **[[Link]]** hai (user click karta hai). **Tarika 2:** rickshaw-wale ko bolte ho \"**kaam ho jaaye to seedha station chhod dena**\" — yaani **kuch hone ke baad (login hua, form save hua) code khud raasta badle.** Ye **[[useNavigate]]** hai. Aur [[useLocation]] ek **GPS** hai jo batata hai \"**tum abhi kahan ho**\" (kaun sa raasta, kaun si query, kahan se aaye). Login ke baad dashboard par bhejna, save ke baad list par lautna, \"wapas jao\" button — sab isi se hote hain.`,
  points:[
    `**[[Link]] vs [[navigate]]:** **user ke click** par raasta badalna ho to [[Link]]. **Code ke faisle** se (login safal, form save, timer, guard) to **[[useNavigate]]**. [[Link]] accessible aur crawl-yogya hai, isliye jahan seedha click ho wahan [[Link]] hi lo.`,
    `**Syntax:** [[const navigate = useNavigate();]] phir [[navigate(\"/dashboard\")]]. **Peeche/aage:** [[navigate(-1)]] (back button jaisa), [[navigate(1)]] (forward). **Relative:** [[navigate(\"..\")]] ek level upar. Hook sirf **component ya custom hook** me chalta hai (Hooks ke niyam).`,
    `**[[replace]] option:** [[navigate(\"/dashboard\", { replace: true })]] — **nayi history entry nahi**, current wali ko **badal** deta hai. **Kab:** login ke baad (taaki back dabane par login page wapas na aaye), redirects, form submit ke baad. Bina [[replace]] ke back dabane par wahi purana page.`,
    `**Render ke dauran [[navigate]] mat bulao:** [[function Page() { navigate(\"/x\"); ... }]] — render me side-effect hai, warning/loop. **Handler ya [[useEffect]]** me bulao. Render ke andar redirect chahiye to **declarative [[<Navigate to=\"/x\" replace />]]** component return karo ([[if (!user) return <Navigate to=\"/login\" replace />]]).`,
    `**[[useLocation]]:** [[const location = useLocation();]] → [[{ pathname, search, hash, state, key }]]. [[pathname]] = [[/products/7]]; [[search]] = [[?page=2]] (string); [[hash]] = [[#reviews]]; [[state]] = chhupa data; [[key]] = history entry ki pehchaan. URL badalne par component **dobara render** hota hai.`,
    `**[[location.state]] — URL ke bina data:** [[navigate(\"/login\", { state: { from: location } })]] aur doosre page par [[useLocation().state?.from]]. Kaam: **\"wapas wahin bhejo\"** (login ke baad), ek baar dikhne wala sandesh. **Sabr:** refresh par bachta hai par **naye tab/share link me nahi**, to **zaroori data** iske bharose mat chhodo (URL ya server me rakho). Hamesha [[?.]] se padho (state [[null]] ho sakta hai).`,
    `**Form save ke baad pattern:** [[await saveNote(data); navigate(\"/notes/\" + id, { replace: true });]] — [[replace]] se back dabane par **wahi form dobara submit** hone ka darr nahi. Ya list par: [[navigate(\"/notes\")]].`,
    `**Safe \"Wapas\" button:** [[navigate(-1)]] tab **bahar le jaata** hai jab user ne seedha is page ka link khola ho (peeche koi entry nahi). Jaancho: [[location.key !== \"default\"]] — haan to [[navigate(-1)]], nahi to [[navigate(\"/\")]] (fallback). ([[key]] pehli entry par [[\"default\"]] hoti hai.)`,
    `**[[useLocation]] ke aam upyog (effect me [[pathname]] par):** (1) **Scroll to top** — naya page khule to [[window.scrollTo(0, 0)]]. (2) **Analytics** — page-view bhejna. (3) **[[document.title]]** badalna. (4) Menu band karna. (5) Focus [[h1]] par le jaana (a11y). Sab [[useEffect(() => {...}, [pathname])]] me.`,
    `**Unsaved changes se pehle roko:** form adhura ho aur user dusre page par jaaye to pooch sako — data-router me [[useBlocker]] (verify), aur tab band hone par browser ka [[beforeunload]] event. Ye sirf **jahan data khone ka nuksaan** ho wahan lagao; har form par nahi.`,
    `**Accessibility:** raasta badalne ke baad screen reader ko pata nahi chalta. **[[h1]] par focus** ([[tabIndex={-1}]] + [[ref.current.focus()]]) ya [[aria-live]] me \"X page khula.\" Aur [[window.location.href = ...]] **mat** use karo — wo poora reload hai (state mit jaati hai).`],
  code:{demo:false, src:`import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";

// 1) Login ke baad wahin bhejo jahan se aaye the
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";   // state null ho sakta

  function onLogin() {
    // ... login safal ...
    navigate(from, { replace: true });          // back dabane par login wapas nahi
  }
  return <button type="button" onClick={onLogin}>Login karo</button>;
}

// 2) Safe "Wapas" button
function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const canGoBack = location.key !== "default";  // seedha link se aaye to "default"
  return (
    <button type="button" onClick={() => (canGoBack ? navigate(-1) : navigate("/"))}>
      Wapas
    </button>
  );
}

// 3) Har page badalne par: upar scroll + title + h1 par focus
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const h1 = document.querySelector("h1");
    if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus(); }
  }, [pathname]);
  return null;
}

// 4) Render ke andar redirect: <Navigate>, navigate() nahi
function OldPage() {
  return <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        <Route path="/old" element={<OldPage />} />
      </Routes>
    </>
  );
}`, note:`[[navigate(from, { replace: true })]] se login page history me nahi rehta. [[Navigate]] **render ke andar** ka declarative redirect hai; [[navigate()]] **handler/effect** ka.`},
  mistakes:[
    `**Render ke andar [[navigate()]] bulana** (component body me) — render me side-effect, warning ya infinite loop. Handler ya [[useEffect]] me bulao, aur render ke andar redirect chahiye to [[<Navigate to=\"...\" replace />]] return karo.`,
    `[[navigate(-1)]] ko bina soche \"Wapas\" banana (seedha link se aaye user ko **site se bahar** le jaata hai) aur login/submit ke baad [[replace]] na dena (back par login/form wapas). [[location.key !== \"default\"]] se jaancho aur [[replace: true]] lagao.`],
  quiz:[
    {q:`[[Link]], [[useNavigate]] aur [[<Navigate>]] kab kaun sa?`, a:`**[[Link]]:** user ka click. **[[useNavigate]]:** event handler/effect me code ke faisle se (login/save ke baad). **[[<Navigate>]]:** **render ke andar** declarative redirect ([[if (!user) return <Navigate to=\"/login\" />]]). [[window.location.href]] se poora reload hota hai, wo nahi.`},
    {q:`[[replace: true]] kya karta hai aur [[location.state]] kab kaam aata hai?`, a:`[[replace]] nayi history entry nahi banata, current ko badal deta hai (login ke baad back par login wapas nahi). [[location.state]] URL ke bina chhota data ([[from]], ek-baar ka sandesh) le jaata hai — par naye tab/share me nahi milta, isliye zaroori data uske bharose nahi.`}],
  recap:`[[useNavigate]] code se raasta badalta hai ([[navigate(path)]], [[-1]], [[{ replace }]], [[{ state }]]); render ke andar [[<Navigate>]]. [[useLocation]] batata hai kahan ho ([[pathname]], [[search]], [[state]], [[key]]) — scroll/title/focus/analytics effect ke liye. Wapas ka fallback aur [[replace]] yaad rakho.`,
  can:[`Login/save ke baad [[navigate]] (with [[replace]]) aur \"jahan se aaye wahin wapas\" flow bana sakte ho.`, `Safe back button, scroll-to-top aur focus effect likh sakte ho.`]},
];
