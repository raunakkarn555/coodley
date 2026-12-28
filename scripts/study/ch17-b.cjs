// Stage 1.5 · Chapter c1-5-3 (React Patterns & Architecture) · topics 4-7
module.exports = [
{ i:4, slug:'code-splitting-lazy-suspense', icon:'box', title:'Code splitting — React.lazy() + Suspense — reduce initial bundle',
  hook:`Tum **train se ghar ke liye nikal rahe ho.** Kya tum **poore ghar ka saaman** (palang, almari, bartan) saath le jaate ho? Nahi — ek **jhola** lete ho, aur baaki cheezein **zaroorat padne par** baad me mangwa lete ho. Ab socho tumhari website. Agar tum **poore app ka saara JavaScript ek hi bhaari file** me daalkar user ko dete ho, to wo **pehla page dekhne se pehle hi sab kuch download** karega — jaise poora ghar sath uthakar chalna. Sasta phone, dheema internet — page der tak khaali dikhega. **Code splitting** ka matlab: **pehle sirf jhola** (jo pehle page ko chahiye), aur baaki bhaari hisse (Dashboard, Reports, Editor) **tab mangwao jab user unhe kholega.** React me iske do aasaan auzaar hain: [[React.lazy]] aur [[Suspense]].`,
  points:[
    `**Samasya:** Vite/webpack tumhare saare [[import]] ko jodkar **ek bada bundle** ( JS file ) bana dete hain. Browser ko **pehle sab download + parse + chalana** padta hai, tabhi app dikhta hai. Jitna bada bundle, utni der **khaali screen** — khaaskar sasta phone aur 3G par. (Bundler ki pehchaan Vite/webpack topics me hui thi.)`,
    `**Code splitting kya hai:** bundle ko **chhote tukdon (chunks)** me todna, aur **zaroorat par** download karna. Ye kaam JavaScript ke **dynamic [[import()]]** se hota hai ([[import(\"./Dashboard\")]] ek **promise** deta hai). Bundler jab [[import()]] dekhta hai to us file ko **alag chunk** bana deta hai. (Normal [[import ... from]] jaisa **static** hai; [[import()]] **chalte waqt** hota hai — ES Modules topic.)`,
    `**[[React.lazy]]:** [[const Dashboard = lazy(() => import(\"./Dashboard\"));]]. Ye ek **component** deta hai jo **pehli baar render hone par** hi file mangwata hai. **Zaroori shart:** wo file **default export** kare ([[export default function Dashboard]]). **Named export** ho to: [[lazy(() => import(\"./Reports\").then((m) => ({ default: m.Reports })))]].`,
    `**[[Suspense]]:** [[<Suspense fallback={<Spinner />}> <Dashboard /> </Suspense>]]. Jab tak chunk **aa raha hai**, [[fallback]] dikhta hai; aate hi asli component. **Suspense ka hona zaroori hai** — bina uske [[lazy]] component render karne par error. Ek [[Suspense]] ke andar **kai lazy** components ho sakte hain.`,
    `**Kahan todein:** (1) **Route/page level** — sabse pehla aur sabse achha katna (har page ka apna chunk). (2) **Bhaari feature jo click par khulta hai** — modal, rich-text editor, chart library, PDF viewer, markdown editor. (3) **Kam use hone wale hisse** — admin panel. **Kahan nahi:** chhote components, aur wo cheezein jo **pehle screen par hi chahiye** (above the fold) — unko lazy karna ulta nuksaan hai.`,
    `**[[lazy]] ko module ke upar banao:** component ke **andar** [[lazy(...)]] likha to har render par **naya component type** — chunk dobara mangwana, subtree remount, state loss (HOC wale niyam jaisa). File ke upar ek baar.`,
    `**Condition ke saath:** [[{open && <Editor />}]] — [[Editor]] ka chunk **tabhi** aayega jab [[open]] pehli baar [[true]] hoga. Aur **pehle se mangwane (preload)** ka tareeka: [[const loadEditor = () => import(\"./Editor\");]] aur button par [[onMouseEnter]]/[[onFocus]] me [[loadEditor()]] — user ke click tak chunk aa chuka hota hai, aur baad me [[lazy]] **turant** chal jaata hai (browser module ko yaad rakhta hai).`,
    `**Fallback achha banao:** halka aur **wahi jagah gherne wala** (skeleton) taaki layout **na hile** (CLS). Screen reader ke liye [[role=\"status\"]] ya [[aria-busy]]. [[Suspense]] ko **page/section** ke around rakho, har chhoti cheez ke around nahi (warna jagah-jagah **spinner ki jhalak** — flicker).`,
    `**Navigation par fallback ki jhalak hataana:** page badalne wala state update [[startTransition]] / [[useTransition]] ke andar karo — React **purana page dikhata rehta hai** jab tak naya chunk aa nahi jaata (spinner ke bajaye). (Is ke baare me [[useTransition]] topic me padha tha.)`,
    `**Fail ho sakta hai:** offline ho gaye, ya naya deploy hone se **purana chunk server se hat gaya** ([[Failed to fetch dynamically imported module]]). Tab [[lazy]] ka promise **reject** hota hai aur error **sabse paas ke Error Boundary** tak jaata hai. Isliye teeno **saath**: [[ErrorBoundary]] ( \"dobara koshish karo\" ) → [[Suspense]] ( loading ) → [[lazy]] ( component ). (Agla topic.)`,
    `**Check kaise karein:** [[npm run build]] ke output me **kai chunk files** dikhengi (har ek ka size kB me). Browser DevTools → Network tab me page badalte hi **naya chunk** aata dikhega. **Bundle visualizer** (Vite me [[rollup-plugin-visualizer]]) se dekho kaun si library bhaari hai. **Zyada mat todo:** bahut chhote chunks = bahut saari requests aur **waterfall** (ek ke baad ek). Pehle bade, saaf hisse todo.`],
  code:{demo:false, src:`import { lazy, Suspense, useState } from "react";

// MODULE ke upar — render ke andar nahi
const Dashboard = lazy(() => import("./Dashboard"));          // default export chahiye
const Reports = lazy(() =>
  import("./Reports").then((m) => ({ default: m.Reports }))   // named export wala
);

// hover/focus par pehle se mangwa lo (preload)
const preloadReports = () => import("./Reports");

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <nav>
        <button type="button" onClick={() => setPage("home")}>Home</button>
        <button type="button" onClick={() => setPage("dash")}>Dashboard</button>
        <button
          type="button"
          onMouseEnter={preloadReports}
          onFocus={preloadReports}
          onClick={() => setPage("reports")}
        >
          Reports
        </button>
      </nav>

      {page === "home" && <h1>Namaste</h1>}

      {/* chunk aane tak fallback */}
      <Suspense fallback={<p role="status">Load ho raha hai...</p>}>
        {page === "dash" && <Dashboard />}
        {page === "reports" && <Reports />}
      </Suspense>
    </>
  );
}`, note:`[[Home]] par [[Dashboard]]/[[Reports]] ka code **download hi nahi** hota. Network tab kholkar dekho: button dabane par hi naya chunk aata hai. [[Reports]] par hover karte hi pehle se aa jaata hai.`},
  mistakes:[
    `[[lazy(...)]] ko **component ke andar** likhna. Har render par naya type → chunk dobara, subtree remount, state loss. Hamesha **file ke upar**. Aur [[lazy]] component ko **[[Suspense]] ke bina** render karna error deta hai — ek [[Suspense]] hamesha upar chahiye.`,
    `**Named export** ko seedha [[lazy(() => import(...))]] karna (\"default undefined\" error) — [[.then((m) => ({ default: m.Naam }))]] lagao. Aur **har chhote component ko ya pehle screen ke component ko lazy karna** — ulta slow ho jaata hai; route-level aur bhaari click-wale hisse todo.`],
  quiz:[
    {q:`Code splitting kya hai aur [[React.lazy]] + [[Suspense]] kaise milkar kaam karte hain?`, a:`Bundle ko chhote **chunks** me todna jo **zaroorat par** aayein ([[import()]] se). [[lazy]] ek component banata hai jo pehli render par chunk mangwata hai; [[Suspense]] chunk aane tak [[fallback]] dikhata hai. [[lazy]] ke liye **default export** chahiye aur ek [[Suspense]] upar zaroori hai.`},
    {q:`Lazy chunk load fail ho jaye (offline) to kya hota hai? Kahan todna chahiye, kahan nahi?`, a:`Promise reject hota hai aur error paas ke **Error Boundary** tak jaata hai — isliye [[ErrorBoundary]] + [[Suspense]] + [[lazy]] teeno saath. **Todo:** route/page, bhaari click-wale hisse (editor, chart). **Mat todo:** chhote components aur pehle screen par chahiye wali cheezein.`}],
  recap:`Code splitting = bundle ko chunks me todo, zaroorat par mangwao. [[lazy(() => import(...))]] module ke upar (default export), [[Suspense]] fallback ke saath, route/bhaari hisse par. Preload se jhalak kam, Error Boundary se fail ka bachav.`,
  can:[`Page ko [[lazy]] + [[Suspense]] se alag chunk bana sakte ho aur Network tab me saabit kar sakte ho.`, `Named export, preload aur fail hone ka bachav (Error Boundary) samjha sakte ho.`]},

{ i:5, slug:'error-boundaries', icon:'shield', title:'Error boundaries — componentDidCatch, getDerivedStateFromError, react-error-boundary',
  hook:`Tumhare ghar me **MCB (circuit breaker)** laga hai. Kitchen ki wiring me **short-circuit** ho gaya — to MCB **sirf kitchen ki line** band karta hai, **poore ghar ki bijli nahi jaati.** Bina MCB ke ek chhoti kharabi se **pura ghar andhera.** React me bhi yahi hota hai: agar **ek chhote component** ke render me error aa jaye ([[user.name]] jabki [[user]] [[undefined]]), to **bina Error Boundary ke poora app gayab** — sirf **safed khaali screen** bachti hai. **Error Boundary React ka MCB hai:** ek component jo apne neeche ke tree me error **pakad** leta hai, wahi hissa **\"kuch gadbad ho gayi\"** dikhata hai, aur **baaki app chalta rehta hai.** Is topic me seekhenge ye kaise likhte hain, kya **nahi** pakadta, aur production me kaunsi library lete hain.`,
  points:[
    `**Samasya:** React ke **render ke dauran** koi bhi component error phenke (jaise [[undefined.name]]) aur **koi Error Boundary na ho** to React **poora app (root) hata deta hai** — user ko **safed khaali screen**. Ek chhote widget ki galti se poora app mar jaata hai.`,
    `**Error Boundary kya hai:** ek **component** jo apne **bachchon ke tree** me hui error (render, lifecycle, constructor) ko **pakadta** hai aur **fallback UI** dikhata hai. **Abhi bhi sirf class component** se banta hai — [[useState]]/[[useEffect]] jaisa koi hook is kaam ke liye nahi hai (React docs ke hisaab se; apne version me verify karo).`,
    `**Do methods:** (1) **[[static getDerivedStateFromError(error)]]** — error aane par **state set karne** ke liye ([[return { hasError: true }]]); ye **render phase** me chalta hai, isliye **pure** rakho (koi logging/fetch nahi). (2) **[[componentDidCatch(error, info)]]** — **side-effect** ke liye (logging, Sentry ko bhejna); [[info.componentStack]] batata hai kaun sa component chain me tha.`,
    `**Poora chhota boundary:** [[class Boundary extends Component { state = { hasError: false }; static getDerivedStateFromError() { return { hasError: true }; } componentDidCatch(e, info) { log(e, info); } render() { return this.state.hasError ? <Fallback /> : this.props.children; } }]]. Ek baar likho, kahin bhi [[<Boundary>...</Boundary>]] lagao.`,
    `**Kya NAHI pakadta (bahut zaroori):** (a) **event handlers** ke andar ki error ([[onClick]] me) — wahan [[try/catch]] likho. (b) **async code** — [[setTimeout]], [[fetch().then]], [[await]] ke baad ki error. (c) **Server-side rendering** ki error. (d) **Boundary ke apne andar** ki error (wo uske **upar wale** boundary ko jaati hai). Boundary sirf **render ke dauran** wali error ke liye hai.`,
    `**Kahan lagayein:** (1) **sabse upar** ek — aakhri bachav ([[App]] ke around). (2) **Page/route level** — ek page toote to nav-bar bacha rahe. (3) **Jokhim wale widget** ke around — chart, third-party embed, user ka likha content. **Sabse paas wala boundary** pakadta hai, isliye alag-alag widgets **ek-doosre ko gira nahi paate.** Boundary **us component ke andar nahi**, **uske upar (parent)** lagta hai — wo apni error khud nahi pakad sakta.`,
    `**react-error-boundary library (production me yahi lo):** [[npm i react-error-boundary]]. [[<ErrorBoundary FallbackComponent={Fallback} onError={log} onReset={...} resetKeys={[id]}>]]. [[Fallback]] ko milte hain [[{ error, resetErrorBoundary }]]. Class likhne ki zaroorat nahi, **reset** aur **hooks** ka support (neeche) saath aata hai. Teen tareeke fallback dene ke: [[fallback]] (element), [[FallbackComponent]], [[fallbackRender]].`,
    `**Reset (dobara koshish):** boundary ek baar error me gaya to **wahi rehta hai** jab tak reset na ho. Fallback me **\"Dobara koshish karo\"** button jo [[resetErrorBoundary()]] bulaye (bachche dobara render honge). [[resetKeys={[userId]}]] do to **key badalte hi apne aap reset** — jaise user ya route badle. Class me [[this.setState({ hasError: false })]].`,
    `**[[useErrorBoundary]] hook:** [[const { showBoundary } = useErrorBoundary();]] — event handler/async ki error ko **boundary tak bhejne** ka tareeka: [[try { await save() } catch (e) { showBoundary(e) }]]. Is se wo cheezein bhi boundary ke fallback tak pahunchti hain jo asal me boundary nahi pakadta. (Dhyan: [[fetch]] **404/500 par error nahi phenkta** — [[response.ok]] khud jaancho.)`,
    `**Fallback achha banao:** saaf, dost jaisa message (\"Ye hissa load nahi ho paya\"), **retry button**, aur [[role=\"alert\"]] taaki screen reader turant padhe. **Asli error/stack production me user ko mat dikhao** (andar ki jaankari leak hoti hai). **Logging zaroor:** [[onError]]/[[componentDidCatch]] me **Sentry** jaise service ko bhejo — sirf [[console.log]] kaafi nahi, kyunki user ke browser ka console tumhe dikhta hi nahi.`,
    `**React 19 note (verify karo):** [[createRoot(el, { onCaughtError, onUncaughtError, onRecoverableError })]] se **poore app ke level par** error ki report ek jagah se kar sakte ho. Aur lazy chunk fail hone par bhi error isi raaste boundary tak aati hai (Code splitting topic).`],
  code:{demo:false, src:`import { Component } from "react";
import { ErrorBoundary, useErrorBoundary } from "react-error-boundary";

// 1) Haath se (samajhne ke liye) — class hi chahiye
class SimpleBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {              // render me state set (pure)
    return { hasError: true };
  }
  componentDidCatch(error, info) {                 // logging yahan
    console.error("Pakda:", error, info.componentStack);
  }
  render() {
    if (this.state.hasError) return <p role="alert">Kuch gadbad ho gayi.</p>;
    return this.props.children;
  }
}

// 2) Production me: react-error-boundary
function Fallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Ye hissa load nahi ho paya.</p>
      <button type="button" onClick={resetErrorBoundary}>Dobara koshish karo</button>
    </div>
  );
}

function Profile({ user }) {
  return <h2>{user.name}</h2>;                     // user undefined => render me error
}

function SaveButton() {
  const { showBoundary } = useErrorBoundary();     // async/event ki error boundary tak
  async function save() {
    try {
      const res = await fetch("/api/save", { method: "POST" });
      if (!res.ok) throw new Error("Save fail: " + res.status);
    } catch (err) {
      showBoundary(err);
    }
  }
  return <button type="button" onClick={save}>Save</button>;
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={Fallback} onError={(e) => console.error(e)}>
      <Profile user={undefined} />
      <SaveButton />
    </ErrorBoundary>
  );
}`, note:`[[Profile]] ki render-error [[Fallback]] dikhati hai, poora app nahi marta. [[SaveButton]] ki async error ko [[showBoundary]] se boundary tak bheja — warna boundary use pakadta hi nahi.`},
  mistakes:[
    `Sochna ki boundary **har error** pakadta hai. **Event handler** ([[onClick]]), **async code** ([[setTimeout]], [[await]]) aur **SSR** ki error wo **nahi** pakadta. Wahan [[try/catch]] likho ya [[showBoundary]] (react-error-boundary) se boundary tak bhejo.`,
    `Boundary ko **usi component ke andar** rakhna jisme error hogi (wo apni error nahi pakadta — **parent** chahiye), **sirf ek** bada boundary lagana (ek widget toote to poora page fallback), ya **reset ka raasta na dena** (user fallback me atka rehta hai). Page/widget level par lagao aur retry button/[[resetKeys]] do.`],
  quiz:[
    {q:`[[getDerivedStateFromError]] aur [[componentDidCatch]] me kya farak hai?`, a:`**[[getDerivedStateFromError]]** render phase me chalta hai aur **state set** karta hai (fallback dikhane ke liye) — pure hona chahiye. **[[componentDidCatch]]** commit ke baad chalta hai aur **side-effect** (logging, Sentry) ke liye hai; [[info.componentStack]] deta hai.`},
    {q:`Error Boundary kaun si errors **nahi** pakadta aur unhe kaise sambhalein?`, a:`**Event handlers**, **async code** ([[setTimeout]], promises/[[await]]), **SSR**, aur **boundary ki apni** error. Event/async me [[try/catch]] karo ya react-error-boundary ka [[useErrorBoundary().showBoundary(err)]] se boundary tak bhejo.`}],
  recap:`Error Boundary = React ka MCB: class component jo render-error pakadke fallback dikhata hai ([[getDerivedStateFromError]] + [[componentDidCatch]]). Event/async/SSR nahi pakadta. Production me react-error-boundary: reset, [[resetKeys]], [[showBoundary]]. Page/widget level lagao, logging karo.`,
  can:[`Ek page ya widget ko Error Boundary se gherkar poore app ko girne se bacha sakte ho.`, `Boundary kya pakadta/nahi pakadta aur retry/reset kaise dein — samjha sakte ho.`]},

{ i:6, slug:'portals', icon:'move', title:'Portal — render outside parent DOM, modal/tooltip use case',
  hook:`Ek parivar me **beta hostel me rehta hai.** Rishte wahi hain — uska **naam, hisaab, phone ka rishta, parivar ke faisle** sab ghar se jude hain — bas **rehne ki jagah alag** hai. **React Portal bilkul yahi hai:** ek component ka **rishta (React tree)** apne parent se wahi rehta hai, par wo **DOM me kisi aur jagah** ( jaise [[document.body]] ) bethaya jaata hai. Ye kyun? Tumhare **Modal** ko ek **card ke andar** likha hai, par us card par [[overflow: hidden]] hai — modal **kat jaata hai.** Ya parent par [[transform]]/[[z-index]] hai — modal **peeche chhup jaata hai**, [[position: fixed]] bhi gadbad. Portal modal ko **hostel bhej deta hai** (body ke seedhe neeche), jahan koi parent usko dabaye nahi — par wo **logic me ghar ka hi** rehta hai.`,
  points:[
    `**Samasya:** Modal, tooltip, dropdown, toast jaisi cheezein **sabse upar (sab ke aage)** dikhni chahiye. Par agar tum unhe gehre tree me likhte ho to parent ki CSS unhe **bigaad** deti hai: (1) parent par [[overflow: hidden]] → modal **kat** jaata hai. (2) parent ka **stacking context** ([[z-index]], [[transform]], [[opacity]]) → modal doosron ke **peeche** (z-index topic). (3) parent par [[transform]] ho to [[position: fixed]] **viewport ke hisaab se nahi, us parent ke hisaab se** ban-ta hai.`,
    `**Portal kya hai:** [[createPortal(children, domNode)]] — [[children]] ko **React tree** me wahin rakhta hai jahan tumne likha, par **DOM me [[domNode]] ke andar** daalta hai. Import: [[import { createPortal } from \"react-dom\";]] (purani likhawat [[ReactDOM.createPortal]] bhi milegi).`,
    `**Syntax:** [[return createPortal(<div className=\"overlay\">...</div>, document.body);]]. Pehla argument **kya dikhana hai** (JSX), doosra **kahan** (ek asli DOM element). Component ko normal tarah [[<Modal />]] likhte ho — bas uska **return** portal se hota hai.`,
    `**Kahan bithayein:** seedha [[document.body]] chalta hai. **Behtar:** [[index.html]] me ek alag [[<div id=\"modal-root\"></div>]] (z-index aur styling par kaabu), aur [[document.getElementById(\"modal-root\")]] me daalo. **SSR/Next.js me** [[document]] server par nahi hota — portal **mount ke baad** hi render karo ([[useEffect]] me [[mounted]] state). Vite SPA me seedha chalta hai.`,
    `**Kya WAHI rehta hai (React tree ke hisaab se):** (1) **Context** — portal ke andar wale component ko upar ke Provider ka data **milta hai**. (2) **State/props** — normal. (3) **Events ka bubble** — portal ke andar click **React ke parent tak bubble** hota hai, chahe DOM me wo bahut door ho! (4) DevTools me wo parent ke neeche hi dikhta hai.`,
    `**Kya BADAL jaata hai (DOM tree ke hisaab se):** (1) **CSS inherit** DOM-parent se hota hai — portal body me hai to font/color [[body]] se aayenge, Card se nahi. (2) [[parent > child]] jaise CSS selectors nahi chalte. (3) **Click-outside** wala code jo [[ref.current.contains(e.target)]] dekhta hai — portal ka element ref ke DOM ke **bahar** hai, isliye wo **\"bahar click\"** maan lega. Portal ke container ko bhi jaancho.`,
    `**Sabse aam bug — bubbling:** ek **clickable Card** ([[onClick]] se detail page khulta hai) ke andar Modal portal se khola. Modal ke andar click **React tree me Card tak bubble** hota hai → Card ka [[onClick]] bhi chal jaata hai! **Ilaaj:** modal ke overlay par [[e.stopPropagation()]], ya Card ke andar se Modal ko **bahar** rakho.`,
    `**Modal ki accessibility checklist:** (1) [[role=\"dialog\"]], [[aria-modal=\"true\"]], [[aria-labelledby]] (title ka id). (2) **Khulte hi focus andar** (kisi button/heading par), **band hote hi focus wapas** us button par jisne khola tha. (3) **Focus trap** — Tab dabane par focus modal ke andar hi ghume (peeche ka page [[inert]] ya [[aria-hidden]]). (4) **Escape** se band. (5) Peeche ka **scroll band** ([[document.body.style.overflow = \"hidden\"]]) aur **band hone par wapas** ( [[useEffect]] cleanup me).`,
    `**Native [[<dialog>]] ek behtar raasta:** [[dialogRef.current.showModal()]] se khulta hai to browser use **top layer** me rakhta hai — [[overflow]]/[[z-index]] ki parwah kiye bina **sabse upar**, saath me **focus trap, Escape, [[::backdrop]], peeche inert** apne aap. Aise me Portal ki zaroorat **kam** hoti hai. Portal abhi bhi kaam ka hai: toast, dropdown, tooltip, aur jab design library custom overlay maange. (Browser support aur React ke saath use apne project me verify karo.)`,
    `**Tooltip/dropdown ka ek aur kaam:** wo **trigger ke paas** dikhna chahiye. Portal me hone ke baad position khud nikalni padti hai — [[trigger.getBoundingClientRect()]] aur scroll. Ye mushkil hai, isliye **Floating UI** ya **Radix UI / React Aria** jaisi libraries lete hain (jo portal + position + keyboard + a11y sambhalti hain; version aur API verify karo).`],
  code:{demo:false, src:`import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

function Modal({ open, title, onClose, children }) {
  const closeRef = useRef(null);

  // khulte hi: scroll band + focus andar. Band hote hi: sab wapas (cleanup)
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Escape se band
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="overlay"
      onClick={(e) => {
        e.stopPropagation();                               // React parent (Card) tak bubble roko
        if (e.target === e.currentTarget) onClose();       // sirf overlay par click
      }}
    >
      <div className="panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{title}</h2>
        {children}
        <button type="button" ref={closeRef} onClick={onClose}>Band karo</button>
      </div>
    </div>,
    document.body                                          // DOM me yahan; React tree me Card ke andar
  );
}

function ProductCard() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ overflow: "hidden", transform: "translateZ(0)" }} onClick={() => console.log("Card click")}>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen(true); }}
      >
        Details dekho
      </button>
      <Modal open={open} title="Adrak chai" onClose={() => setOpen(false)}>
        Adrak, elaichi, doodh.
      </Modal>
    </div>
  );
}`, note:`Card par [[overflow: hidden]] aur [[transform]] hai, phir bhi Modal poora dikhta hai — kyunki DOM me wo [[body]] me hai. Overlay par [[stopPropagation]] nahi lagate to modal ke andar ka click **Card ke [[onClick]]** tak pahunch jaata.`},
  mistakes:[
    `Portal ke baad bhi **DOM jaisa soch** lena: sochna ki click Card tak nahi pahunchega (**React tree me pahunchta hai** — Card ka [[onClick]] chal jaata hai), ya **click-outside** me [[ref.contains]] se portal ke andar ka click **bahar** maan lena. [[stopPropagation]] lagao aur click-outside me portal ka container bhi jaancho.`,
    `**Accessibility aur safai bhoolna:** Escape se band na hona, focus andar na jaana/wapas na aana, [[aria-modal]]/[[role=\"dialog\"]] na dena, aur **peeche ka scroll band karke wapas na kholna** (cleanup nahi likha). Effects me cleanup likho; ya native [[<dialog>]] / Radix jaisi library lo jo ye sab karti hai.`],
  quiz:[
    {q:`Portal kyun chahiye? [[createPortal]] kya karta hai?`, a:`Modal/tooltip ko parent ki [[overflow: hidden]], [[z-index]]/[[transform]] ki rukawat se bachane ke liye. [[createPortal(children, domNode)]] [[children]] ko **React tree me wahin** rakhta hai par **DOM me [[domNode]] ke andar** (jaise [[body]]) daalta hai.`},
    {q:`Portal ke andar kaun si cheezein parent jaisi rehti hain aur kaun si badal jaati hain?`, a:`**Wahi:** Context, state/props, aur **events ka bubble** (React parent tak). **Badal:** CSS inherit aur selectors (DOM-parent ke hisaab se), aur [[ref.contains]] wala click-outside (portal DOM me bahar hai).`}],
  recap:`Portal = [[createPortal(jsx, domNode)]]: React me wahi rishta (context, events), DOM me alag jagah. Modal/tooltip ko [[overflow]]/[[z-index]] se bachata hai. Bubbling aur click-outside ka dhyan; accessibility (focus, Escape, aria-modal, scroll cleanup) zaroori; native [[<dialog>]] bhi vikalp.`,
  can:[`Modal ko [[createPortal]] se [[body]] me render karke [[overflow: hidden]] wale card me bhi poora dikha sakte ho.`, `Portal me events/context/CSS kaise chalte hain aur modal ki a11y checklist samjha sakte ho.`]},

{ i:7, slug:'reconciliation', icon:'swap', title:'Reconciliation — key role, list diffing, fiber architecture overview',
  hook:`Railway ka **reservation chart** dekho. Chart me ek naya yatri jud gaya, ek ne ticket cancel kiya. Kya Railway **poora chart dobara chhapta** hai? Nahi — wo **purane chart se naye ko milata** hai aur **sirf badlav** nishaan karta hai. Aur yatri ko wo **seat number se nahi, PNR se** pehchanta hai — kyunki agar seat se pehchane aur ek yatri beech me aa jaye, to **uske baad ke sab ka naam \"badla hua\"** lagega. **React yahi karta hai.** Har state badalne par wo UI ka **naya naksha** banata hai, **purane se milata** hai, aur **asli DOM me sirf zaroori badlav** karta hai — isi milaan ko **Reconciliation** kehte hain. **[[key]] tumhara PNR hai.** Isko samjhoge to state ke **achanak reset** hone, list ki **ajeeb bugs**, aur [[StrictMode]] ke do-baar-render — sab ka kaaran samajh aayega.`,
  points:[
    `**Kya hota hai:** UI = state ka function. Har badlav par React components dobara chalata hai aur **naya tree** (React elements ka naksha — jise log **Virtual DOM** kehte hain) banata hai. Asli **DOM chhoona dheema aur mehnga** hai, isliye React naye tree ko **purane se milata** (diffing) hai aur sirf wahi DOM badalta hai jo sach me badla. **Is poori prakriya ka naam: reconciliation.** (Why React topic me iska pehla parichay tha.)`,
    `**Do phases:** (1) **Render phase** — components chalte hain, naya tree banta hai, purane se compare hota hai. Ye **pure** hona chahiye aur React ise beech me **roka/chhoda ja sakta** hai. (2) **Commit phase** — React **asli DOM badalta hai**, [[ref]] set hote hain, phir [[useLayoutEffect]] aur [[useEffect]] chalte hain. Ye **ek saath, bina ruke** hota hai. Isliye [[useEffect]] **render ke baad** chalta hai.`,
    `**Niyam 1 — type alag to poora naya:** ek hi jagah par [[<div>]] ki jagah [[<span>]] aaya, ya [[<A />]] ki jagah [[<B />]] — React purane subtree ko **unmount (state samet) hata** deta hai aur naya **mount** karta hai. **Type wahi** hai to **wahi instance update** hota hai: props badalte hain, **state bachi rehti hai.**`,
    `**State \"jagah + type\" se judi hai:** React state ko **tree me position aur type** se yaad rakhta hai, kisi variable naam se nahi. Isliye [[{isA ? <Counter label=\"A\" /> : <Counter label=\"B\" />}]] me **dono ek hi jagah, ek hi type** hain — [[isA]] badalne par ginti **reset nahi hoti**, same state chalti hai! Alag state chahiye to **alag [[key]]** do ya alag jagah rakho.`,
    `**Niyam 2 — list me [[key]]:** bhaiyon (siblings) ko pehchaanne ke liye [[key]]. **Wahi key** = wahi item (jagah badli to bhi, uska DOM aur state **saath chalta**). **Nayi key** = naya item. **Gayab key** = hata diya. Bina key React **index** (0,1,2...) maan leta hai.`,
    `**Index kyun galat:** list me **shuru me** naya item jodo to har item ka index **ek khisak** gaya — React ko lagta hai **sab badal gaye** aur har row ka input text/state **galat row me chala jaata** hai. Key me **data ki asli, sthir id** do ([[todo.id]]). Index tab theek hai jab list **kabhi reorder/insert/delete nahi hoti**.`,
    `**Key ke niyam:** (1) **siblings me unique.** (2) **sthir** — har render par wahi item wahi key. (3) **[[Math.random()]] ya [[Date.now()]] kabhi nahi** — har render nayi key → har baar **sab remount**. (4) key **prop nahi** hai ([[props.key]] nahi milta). (5) [[key]] sirf **list ke bhaiyon** ke beech matter karti hai, poore app me unique hona zaroori nahi.`,
    `**Key ka reset trick:** [[<Profile key={userId} userId={userId} />]] — [[userId]] badla to **naya instance**, state **saaf**. Ye [[useEffect]] me state reset karne se **zyada saaf** hai. Form ya chat-box ko \"naye user par shuru se\" karne ka asaan tareeka.`,
    `**Component ko component ke andar define mat karo:** [[function Parent() { function Child() {...} return <Child />; }]] — **har render par naya [[Child]] function** = naya type → React use **alag component** maanta hai → **remount**, state gayab, input ka **focus ud jaata**. [[Child]] ko **file ke upar** rakho. (HOC aur [[lazy]] ke niyam isi karan hain.)`,
    `**Fiber kya hai (sirf parichay):** React 16 se andar ka engine. Har element ke liye ek **fiber** (JS object: type, props, state, aur [[child]]/[[sibling]]/[[return]] pointers). Tree ek **linked structure** hai aur React **ek fiber ka kaam, phir doosra** karta hai — isliye wo **beech me ruk sakta, wapas aa sakta, aur zaroori kaam pehle** kar sakta hai. Yahi neev hai **Concurrent features** ki ([[useTransition]], Suspense). Do trees: **current** (screen par) aur **work-in-progress** (ban raha); commit par pointer **badal** jaata hai.`,
    `**Isse tum kya sikhte ho:** (a) **render pure rakho** — kyunki render beech me chhoda ya do baar chalaya ja sakta hai ([[StrictMode]] jaanbujhkar do baar chalata hai). (b) State ke achanak reset ya na-reset hone ka kaaran. (c) Performance: jahan **element wahi object** hai wahan React poora subtree **skip** kar deta hai ([[memo]] aur [[children]] trick isi par tike hain). **Zubani jawab:** \"State badalne par React naya tree banata hai, purane se type aur key ke hisaab se milata hai, aur sirf zaroori DOM badlav commit karta hai.\"`],
  code:{demo:false, src:`import { useState } from "react";

function Counter({ label }) {
  const [n, setN] = useState(0);
  return (
    <button type="button" onClick={() => setN(n + 1)}>
      {label}: {n}
    </button>
  );
}

function App() {
  const [who, setWho] = useState("Riya");

  return (
    <>
      <button type="button" onClick={() => setWho(who === "Riya" ? "Aman" : "Riya")}>
        Naam badlo
      </button>

      {/* 1) Same jagah + same type => STATE bachi rehti (label badalta hai, ginti nahi) */}
      <Counter label={who} />

      {/* 2) key badli => naya instance => STATE reset (ginti 0) */}
      <Counter key={who} label={who} />
    </>
  );
}

// List me:
// Galat:  todos.map((t, i) => <Row key={i} todo={t} />)     // shuru me item jodte hi row-state gadbad
// Sahi:   todos.map((t) => <Row key={t.id} todo={t} />)      // data ki sthir id

// Galat:  function Parent() { function Child() { ... } return <Child />; }   // har render remount
// Sahi:   function Child() { ... }  function Parent() { return <Child />; }`, note:`"Naam badlo" dabao: pehle [[Counter]] ki ginti **wahi rehti** hai (same jagah, same type); doosre ki **0 ho jaati** hai (key badli). Pehle kuch clicks karke ginti badhao, phir naam badlo.`},
  mistakes:[
    `**[[key={index}]]** dynamic list me (jodna/hatana/sort), ya **[[key={Math.random()}]]**. Index se state/input galat row se chipak jaata hai; random key har render **poori list remount** karti hai. Data ki **sthir unique id** do.`,
    `**Component ko dusre component ke andar define karna** aur ye sochna ki state variable naam se judi hai. Har render naya function = naya type = **remount + state gayab + focus ud jaana.** Component hamesha file ke upar; aur yaad rakho ki state **jagah + type** se judi hai (alag state chahiye to [[key]]).`],
  quiz:[
    {q:`Reconciliation ke do niyam (heuristics) kya hain?`, a:`(1) **Type alag** to purana subtree **unmount** aur naya **mount** (state gayab); **type wahi** to instance update, state bachi. (2) List me **[[key]]** se items pehchane jaate hain — wahi key wahi item (jagah badle to bhi).`},
    {q:`List me index ko key kyun nahi banate? Aur [[key]] ka reset trick kya hai?`, a:`Insert/delete/sort par index khisak jaate hain, to React ko lagta hai sab badal gaye aur state/input **galat row** me chala jaata hai — sthir [[id]] do. **Reset trick:** [[<Profile key={userId} />]] — key badli to naya instance, state saaf.`}],
  recap:`Reconciliation = React naya tree purane se milata hai aur sirf zaroori DOM badalta hai. Type alag → naya; wahi type → update (state bachi). List me sthir unique [[key]] (index/random nahi); key badlo to state reset. Component andar define mat karo. Fiber = ruk-ke-chalne wala engine; isliye render pure rakho.`,
  can:[`Samjha sakte ho ki state kab bachti hai aur kab reset hoti hai (jagah + type + key).`, `Key aur component-ke-andar-define wali bugs pehchan kar theek kar sakte ho.`]},
];
