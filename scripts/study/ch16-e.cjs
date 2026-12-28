// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 16-19
module.exports = [
{ i:16, slug:'usereducer', icon:'layers', title:'useReducer — complex state machine, dispatch+action pattern',
  hook:`**Bank ke passbook** ko dekho. Tum bank manager ko ye nahi kehte ki \"mere balance me Rs 3,740 likh do.\" Tum **parchi (transaction)** bharte ho: \"**jama Rs 500**\" ya \"**nikasi Rs 200**.\" Bank ke **niyam** (reducer) tay karte hain ki is parchi se balance **kaise badlega.** Balance ko seedha koi nahi chhedta — sirf parchiyan aati hain, aur ek hi jagah (bank ke niyam) unka hisaab hota hai. **useReducer ka pattern bilkul yahi hai:** component sirf batata hai ki **kya hua** (\"ek item jodo\") — ise **action** kehte hain — aur ek alag function (**reducer**) tay karta hai ki naya state **kaisa banega.** Jab state ke kai-kai badlav ho (cart: jodo, hatao, ginti badhao, saaf karo), to saari logic **ek saaf jagah** ho jaati hai. Aao dekhein kaise.`,
  points:[
    `**Kya samasya:** ek component me state ke **bahut saare badlav** ho (jaise shopping cart: add, remove, +1, -1, clear). Agar har badlav ke liye alag [[setState]] logic alag-alag handlers me bikhri hui ho to **dohrav aur bug** badhte hain. [[useReducer]] saari logic ko **ek function me** ikattha karta hai.`,
    `**Syntax:** [[const [state, dispatch] = useReducer(reducer, initialState);]]. Teen cheezein: **[[state]]** (abhi ki state), **[[dispatch]]** (action bhejne wala function), **[[reducer]]** (niyam wala function). [[initialState]] shuruaati value.`,
    `**Action kya hai:** ek **plain object** jo batata hai ki **kya hua**: [[{ type: \"ADD_ITEM\", payload: item }]]. [[type]] = ghatna ka naam, [[payload]] = extra jaankari. **Naam ghatna ka rakho** (\"ITEM_ADDED\"), setter jaisa nahi (\"SET_ITEMS\"). Bulate hain: [[dispatch({ type: \"ADD_ITEM\", payload: item })]].`,
    `**Reducer kya hai:** [[function reducer(state, action) { switch (action.type) { case \"ADD_ITEM\": return {...}; ... } }]]. Ye **purani state aur action** leta hai aur **naya state return** karta hai. **Rule: pure ho** — wahi input par wahi output; **mutation nahi** ([[push]], [[state.x = 1]]); **side effect nahi** (fetch, random, [[Date.now()]], [[setState]]). Hamesha **naya object/array** return karo ([[...state]]).`,
    `**Default case:** [[default: throw new Error(\"Anjaan action: \" + action.type);]] — typo wale action turant pakde jaate hain. Har [[case]] me **[[return]]** likhna mat bhoolo, warna state [[undefined]] ho jaayegi.`,
    `**Reducer kahan likho:** component ke **bahar** (file me upar) — wo pure function hai aur props par nirbhar nahi, aur test karna aasaan hota hai ([[reducer(state, action)]] seedha chalao, React ki zaroorat nahi). Bahut bade app me alag file ([[cartReducer.js]]).`,
    `**dispatch sthir hai:** [[dispatch]] ka reference **kabhi nahi badalta** — isliye use child ko de sakte ho, ya [[useEffect]] ki deps me **bina chinta** rakh sakte ho. Aur [[dispatch]] hamesha **taaza state** par kaam karta hai (stale closure ka darr kam).`,
    `**Lazy shuruaat:** [[useReducer(reducer, arg, init)]] — teesra argument ek function jo [[arg]] se shuruaati state banata hai (jaise [[useState(() => ...)]]). **Context ke saath:** [[state]] aur [[dispatch]] ko Provider me do, to poore app ke components [[dispatch]] se state badal sakte hain — chhote/darmiyaane apps me Redux jaisa kaam.`,
    `**Nested state ke liye:** reducer me gehre update ke liye **Immer** ([[useImmerReducer]]) kaam aata hai. **Fayda:** (1) saari logic ek jagah, (2) kya hua ye **actions ke log** se samajh aata hai (debug), (3) reducer **test** karna aasaan, (4) state ke badlav ke **raaste kam aur saaf**.`],
  code:{demo:false, src:`import { useReducer } from "react";

// ---------- REDUCER (bahar, pure) ----------
const initialState = { items: [] };           // item: { id, name, qty }

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === exists.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case "CLEAR":
      return initialState;
    default:
      throw new Error("Anjaan action: " + action.type);
  }
}

// ---------- COMPONENT ----------
function Cart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <section>
      <button type="button" onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: 1, name: "Chai Patti" } })}>
        Chai Patti jodo
      </button>
      <button type="button" onClick={() => dispatch({ type: "CLEAR" })}>Saaf karo</button>
      <ul>
        {state.items.map((i) => (
          <li key={i.id}>
            {i.name} x {i.qty}
            <button type="button" onClick={() => dispatch({ type: "REMOVE_ITEM", payload: i.id })}>Hatao</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Reducer ko seedha test: cartReducer(initialState, { type: "CLEAR" })  // koi React nahi`, note:`Component sirf [[dispatch]] karta hai (kya hua). **Sab niyam [[cartReducer]] me hain** — pure, test-yogya.`},
  mistakes:[
    `Reducer me **state ko mutate** karna ([[state.items.push(x)]]; [[return state]]) — React ko badlav nahi dikhta. Hamesha **naya object/array** return karo ([[{ ...state, items: [...state.items, x] }]]). Aur kisi [[case]] me [[return]] bhool gaye to state [[undefined]] ho jaati hai.`,
    `Reducer me **side effect** daalna (fetch, [[Date.now()]], [[Math.random()]], [[console.log]] ke alawa kuch). Reducer **pure** hona chahiye (StrictMode use do baar chalata hai). Aise kaam handler/effect me karo aur natija [[payload]] me bhejo.`],
  quiz:[
    {q:`[[useReducer]] ke teen hisse (state, dispatch, reducer) aur action kya hota hai?`, a:`[[state]] abhi ki state, [[dispatch]] action bhejta hai, [[reducer(state, action)]] naya state return karta hai. **Action** ek plain object hai jo batata hai **kya hua** ([[{ type: \"ADD_ITEM\", payload }]]).`},
    {q:`Reducer ke do zaroori niyam batao.`, a:`**Pure** hona (wahi input par wahi output) — **mutation nahi** (naya object/array return) aur **side effect nahi** (fetch/random/Date). Aur har case me [[return]] aur [[default]] me anjaan action par error.`}],
  recap:`[[useReducer]] = state badalne ke niyam ek pure [[reducer]] me, component sirf [[dispatch(action)]] karta hai. Action ghatna batata hai; reducer naya state banata hai (pure, mutation nahi); [[dispatch]] sthir hai.`,
  can:[`Cart/todo jaisi kai-badlav wali state [[useReducer]] se banakar saaf logic de sakte ho.`, `Reducer ko React ke bina test kar sakte ho aur uske niyam (pure, no mutation) samjha sakte ho.`]},

{ i:17, slug:'usereducer-vs-usestate', icon:'columns', title:'useReducer vs useState — when to switch',
  hook:`**Ghar ka chhota kharcha** tum ek **diary** me likh lete ho — \"chai 20, sabzi 80.\" Chhoti baat, seedha tareeka. Par jab tum ek **badi company** chalate ho, to wahan **accounts department**, rules, approvals, entries ka format hota hai — kyunki hazaaron transactions hain aur galti mehengi padti hai. **useState diary hai, useReducer accounts department.** Dono sahi hain — **kaun kab?** Bahut log do galtiyan karte hain: ya to har chhoti cheez ke liye [[useReducer]] (over-engineering), ya sab kuch [[useState]] me thoos kar **ulte-seedhe bug**. Is page me tum seekhoge ki **kab switch karna hai** — saaf nishaniyon ke saath.`,
  points:[
    `**Dono state hi hain:** [[useState]] aur [[useReducer]] ek hi kaam karte hain — state rakhna aur badalna. Farak ye hai ki **badlav ki logic kahan rehti hai**: [[useState]] me **handlers me bikhri** (setter bulate hain), [[useReducer]] me **ek reducer me ikatthi** (action bhejte hain). [[useState]] andar se khud ek reducer ka hi roop hai.`,
    `**[[useState]] kab:** **chhoti, alag-alag, seedhi** state — ek boolean ([[isOpen]]), ek input ka text, ek counter. Kam code, padhna aasaan. **Shuruaat hamesha [[useState]] se** karo.`,
    `**Nishani 1 — kai values jo saath badalti hain:** [[isLoading]], [[error]], [[data]] teeno ek saath badalte hain. Alag-alag [[useState]] me tum ek ko update karke doosre ko bhool sakte ho, aur **asambhav halat** ban jaati hai (loading bhi aur error bhi). Ek [[useReducer]] me ek action sab ek saath sahi badal deta hai.`,
    `**Nishani 2 — kai handlers me wahi update logic dohrai ja rahi:** 6 jagah [[setCart(...)]] ki alag-alag lambi logic. Ek [[reducer]] me ek baar likho, handlers sirf [[dispatch]] karein.`,
    `**Nishani 3 — naya state purane par kai tarah se nirbhar:** \"ginti badhao\", \"ginti ghatao\", \"hatao\", \"sab saaf\", \"copy kar do\" — jitni ghatnayein, utna reducer saaf. **Nishani 4 — logic ko alag se test karna:** reducer ek pure function hai, bina React ke test hota hai. **Nishani 5 — gehre/jatil badlav**, ya bahut saare components ko badlav karne dene hain (Context me [[dispatch]] dena).`,
    `**State machine ka udaharan:** data lane ki state ko **ek [[status]]** ([[\"idle\"]], [[\"loading\"]], [[\"success\"]], [[\"error\"]]) se chalao aur reducer me tay karo ki kis [[status]] se kaunsa action ho sakta hai. Isse \"loading aur error dono true\" jaisi galat halat **ban hi nahi sakti.** Reducer ka sabse bada fayda yahi hai.`,
    `**[[useState]] se [[useReducer]] me jaana (3 kadam):** (1) [[setX(...)]] ki jagah [[dispatch({ type: ..., ... })]] likho. (2) ek [[reducer]] banao jisme purani logic **actions** ke hisaab se rakho. (3) [[useState]] ko [[useReducer(reducer, init)]] se badlo. Dono ek hi component me saath bhi chal sakte hain.`,
    `**Galat-fehmiyan:** \"[[useReducer]] tez hai\" — **nahi**, speed ka farak nahi. \"[[useReducer]] Redux hai\" — nahi, ye React ka apna chhota tool hai (par Context ke saath Redux jaisa chalta hai). **Bahut bade, poore-app ke state** ke liye Redux Toolkit/Zustand jaise tools aage dekhoge.`],
  code:{demo:false, src:`import { useState, useReducer } from "react";

// ---------- useState: simple aur theek ----------
function Toggle() {
  const [open, setOpen] = useState(false);
  return <button type="button" onClick={() => setOpen(!open)}>{open ? "Band" : "Khol"}</button>;
}

// ---------- useState se: asambhav halat ka khatra ----------
function FetchBad() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  // load() me galti se setLoading(true) ke saath error reset bhoolo to
  // "loading + purana error" ek saath dikhega
  return null;
}

// ---------- useReducer: ek status, sambhav halat hi ----------
const init = { status: "idle", data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case "START":   return { status: "loading", data: null, error: null };
    case "SUCCESS": return { status: "success", data: action.payload, error: null };
    case "FAILURE": return { status: "error", data: null, error: action.error };
    default: throw new Error("Anjaan action: " + action.type);
  }
}

function FetchGood({ url }) {
  const [state, dispatch] = useReducer(fetchReducer, init);

  async function load() {
    dispatch({ type: "START" });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Server: " + res.status);
      dispatch({ type: "SUCCESS", payload: await res.json() });
    } catch (e) {
      dispatch({ type: "FAILURE", error: e.message });
    }
  }

  if (state.status === "loading") return <p role="status">Load ho raha hai...</p>;
  if (state.status === "error") return <p role="alert">{state.error}</p>;
  return (
    <div>
      <button type="button" onClick={load}>Load karo</button>
      {state.status === "success" && <pre>{JSON.stringify(state.data).slice(0, 80)}</pre>}
    </div>
  );
}`, note:`Reducer me [[loading]], [[error]], [[data]] **ek saath, ek jagah** badalte hain — isliye \"loading + error dono\" jaisi galat halat ban hi nahi sakti.`},
  mistakes:[
    `Har chhoti state ke liye [[useReducer]] (ek boolean ya ek input ke liye) — **over-engineering**. Seedhi aur alag-alag state [[useState]] me hi rakho; [[useReducer]] tab jab nishaniyan dikhein (saath badalti values, dohrai logic, jatil transitions).`,
    `Kai related values ko alag-alag [[useState]] me rakhkar update karte waqt ek ko bhool jaana (jaise loading par purana error reset na karna) — **asambhav halat** aati hai. Aise me ek [[status]] wala [[useReducer]] (state machine) lo.`],
  quiz:[
    {q:`[[useState]] chhodkar [[useReducer]] kab lena chahiye? Do nishaniyan batao.`, a:`Jab (1) **kai related values saath badalti** hain (loading/error/data) aur asambhav halat ka khatra hai, (2) **wahi update logic kai handlers me dohrai** ja rahi hai, ya (3) transitions jatil hain / logic alag se test karni hai / Context se [[dispatch]] baantna hai.`},
    {q:`Kya [[useReducer]] [[useState]] se tez hai? Ek state machine se kya fayda?`, a:`**Nahi**, speed ka farak nahi — farak sanrachna ka hai. State machine ([[status]] + reducer) me sirf **sambhav halatein** ban sakti hain, isliye \"loading aur error dono\" jaise bug nahi aate.`}],
  recap:`Shuruaat [[useState]] se; saath badalti values, dohrai logic ya jatil transitions dikhein to [[useReducer]]. Ek [[status]] wali state machine asambhav halat rokti hai; speed ka farak nahi.`,
  can:[`Kisi state ke liye tay kar sakte ho ki [[useState]] ya [[useReducer]] — nishaniyon ke saath.`, `Fetch jaisi state ko reducer se state-machine bana sakte ho.`]},

{ i:18, slug:'uselayouteffect', icon:'frame', title:'useLayoutEffect — synchronous after DOM mutations, before paint',
  hook:`Natak (drama) me **parda (curtain)** hota hai. Parda **band** rehta hai jab tak peeche **scene set ho** — kursi sahi jagah, roshni sahi. Scene set hone ke **baad** hi parda uthta hai, aur darshak ko **seedha tayyar mancha** dikhta hai. Agar parda **pehle hi utha** diya jaata aur darshak ke saamne kursi **khisakai** jaati, to wo **hilta-dulta, jhapakta** mancha dekhte — bura lagta. **useLayoutEffect \"parda uthne se pehle\" ka set-up hai.** Ye DOM ban jaane ke **turant baad, par browser ke screen banane (paint) se pehle** chalta hai — taaki tum DOM naap kar (size, position) kuch **badal do aur user ko beech ka \"jhapakta\" roop dikhe hi nahi.** Ye rare kaam ka hai, par jab chahiye tab bahut kaam ka.`,
  points:[
    `**Order samjho:** (1) Render. (2) React DOM badalta hai. (3) **[[useLayoutEffect]] chalta hai** (synchronously). (4) **Browser screen paint karta hai.** (5) **[[useEffect]] chalta hai.** Yaani [[useLayoutEffect]] **paint se pehle**, [[useEffect]] **paint ke baad**.`,
    `**Syntax bilkul [[useEffect]] jaisa:** [[useLayoutEffect(() => { ...; return cleanup; }, [deps]);]]. Sirf **kab chalta hai** ka farak hai.`,
    `**Kab zaroori:** jab tumhe **DOM naapna** ho (chaudai, unchai, position — [[getBoundingClientRect()]]) aur us naap ke hisaab se **kuch badalna** ho (position, size), aur **user ko beech ka galat roop (flicker)** nahi dikhana ho. Agar tum yehi [[useEffect]] me karo, to pehle **galat jagah par ek frame paint** hota hai, phir theek — **jhapak** dikhta hai.`,
    `**Classic udaharan — tooltip:** tooltip ko button ke **upar** dikhana hai par jagah ki kami ho to **neeche**. Pehle tooltip render hota hai, [[useLayoutEffect]] me uski [[height]] naapi, aur [[setPosition(...)]] kiya. React is state-update ko **paint se pehle hi** dobara render karta hai — to user ko tooltip **seedha sahi jagah** dikhta hai. [[useEffect]] me ye karte to ek frame galat jagah dikhta.`,
    `**Aur udaharan:** textarea ko **text ke hisaab se auto-resize** karna, scroll position wapas laana (restore), bahari library ko DOM ka size dena, animation ki shuruaati position naapna.`,
    `**Mehengi cheez — paint ko rokta hai:** [[useLayoutEffect]] chal rahi hai to **browser screen nahi banata.** Isme bhaari kaam hua to **page atka hua** lagega. Isliye iske andar kaam **bahut chhota** rakho (naapo, set karo, bas). Data lana, timers jaisi cheezein yahan **kabhi nahi.**`,
    `**Faisla:** **hamesha pehle [[useEffect]]**. Sirf tab [[useLayoutEffect]] jab (a) tumhe DOM naapna hai **aur** (b) [[useEffect]] se **flicker dikh raha hai.** Is kaam me doosra [[useEffect]] jaisa hi chalta hai.`,
    `**SSR ka dhyan (Next.js jaise):** server par DOM hota hi nahi, isliye [[useLayoutEffect]] **server par nahi chalta**; shuruaati HTML me iska asar nahi hoga. Aise frameworks me ise sirf **client** par chalne wale kaam ke liye rakho (ya [[useEffect]] lo). Aur [[state]] badalna [[useLayoutEffect]] me **paint se pehle ek aur render** karwata hai — ye jaanboojh kar hota hai.`],
  code:{demo:false, src:`import { useState, useRef, useLayoutEffect, useEffect } from "react";

function Tooltip({ children, text }) {
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const [show, setShow] = useState(false);
  const tipRef = useRef(null);
  const anchorRef = useRef(null);

  // paint se PEHLE: tooltip ki unchai naapo aur sahi jagah rakho
  useLayoutEffect(() => {
    if (!show) return;
    const tip = tipRef.current.getBoundingClientRect();
    const anchor = anchorRef.current.getBoundingClientRect();
    const above = anchor.top - tip.height - 8;
    setPos({
      top: above < 0 ? anchor.bottom + 8 : above,   // jagah kam to neeche
      left: anchor.left,
    });
  }, [show]);

  return (
    <>
      <span
        ref={anchorRef}
        tabIndex={0}
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
      >
        {children}
      </span>
      {show && (
        <div ref={tipRef} role="tooltip" style={{ position: "fixed", top: pos.top, left: pos.left }}>
          {text}
        </div>
      )}
    </>
  );
}

// Auto-resize textarea bhi isi tarah: useLayoutEffect me el.style.height = el.scrollHeight + "px"
// Agar yahi useEffect me hota to ek frame galat jagah dikhta (flicker).`, note:`[[useLayoutEffect]] me naapa aur [[setPos]] kiya — React ise **paint se pehle** hi dobara render karta hai, isliye tooltip sahi jagah par hi dikhta hai.`},
  mistakes:[
    `[[useLayoutEffect]] ko **default** bana lena (har effect me). Ye paint rokta hai aur page atkata hai. Pehle [[useEffect]]; [[useLayoutEffect]] sirf jab DOM naapna ho aur flicker dikh raha ho.`,
    `[[useLayoutEffect]] ke andar **bhaari kaam** ya data lana/timer lagana. Ye UI ko tab tak dikhne se rokta hai jab tak kaam khatam na ho. Andar sirf **naapo-set karo**; baaki sab [[useEffect]] me.`],
  quiz:[
    {q:`[[useEffect]] aur [[useLayoutEffect]] me kab chalne ka farak hai?`, a:`[[useLayoutEffect]] DOM update ke turant baad, **browser ke paint se pehle** (synchronously) chalta hai; [[useEffect]] **paint ke baad**. Isliye [[useLayoutEffect]] me kiya badlav user ko beech ka flicker nahi dikhata.`},
    {q:`Kab [[useLayoutEffect]] chunoge? Iska nuksaan kya hai?`, a:`Jab DOM naap kar (size/position) kuch badalna ho aur [[useEffect]] se **flicker** dikh raha ho — jaise tooltip positioning. Nuksaan: ye **paint ko rokta** hai, isliye andar ka kaam bahut chhota ho.`}],
  recap:`[[useLayoutEffect]] = DOM ke baad, paint se pehle. DOM naap kar flicker bina badalne ke liye; default hamesha [[useEffect]]; andar ka kaam chhota (paint rukta hai); SSR me server par nahi chalta.`,
  can:[`Tooltip/auto-resize jaise kaam me flicker [[useLayoutEffect]] se hata sakte ho.`, `[[useEffect]] vs [[useLayoutEffect]] ka order aur chunaav ka kaaran dost ko samjha sakte ho.`]},

{ i:19, slug:'useid', icon:'hash', title:'useId — stable unique IDs for accessibility label pairs',
  hook:`Pariksha me har bachche ko ek **roll number** milta hai — **sabka alag**, aur wo **admit card aur answer sheet dono par wahi** hota hai, taaki sheet sahi bachche tak pahunche. Agar do bachchon ka roll number **same** ho jaaye to sheet **galat bachche** ko chali jaayegi. **Web form me label aur input ka rishta bhi aisa hi hai:** [[<label htmlFor=\"email\">]] aur [[<input id=\"email\">]] ek **common id** se jude hote hain. Agar tumne apna [[EmailField]] component **do baar** lagaya aur dono me [[id=\"email\"]] hard-code kar diya, to **do input ki ek hi id** — label **galat input** ko jaayega, screen reader bhatak jaayega. **useId** React ko kehta hai: \"**mujhe har component-instance ke liye ek alag, pakka roll number do.**\" Accessible forms ke liye ye bahut kaam ka hai.`,
  points:[
    `**Kyun chahiye:** form fields me [[label]] ko [[input]] se [[htmlFor]]/[[id]] se jodna zaroori hai (click par focus aur screen reader ke liye). Aise hi [[aria-describedby]] (help text), [[aria-labelledby]] bhi **id** se jodte hain. Ye ids **poore page par unique** hone chahiye.`,
    `**Hard-coded id ka jaal:** [[<input id=\"email\" />]] wale component ko do baar lagaya to **duplicate ids** — invalid HTML, label galat input se jud jaata hai, accessibility toot jaati hai. Aur [[Math.random()]]/counter se id banane par **server aur client me alag** id aati hai (SSR hydration error).`,
    `**useId ka use:** [[const id = useId();]] — ek **unique string** milti hai jo **har render me wahi** rehti hai aur **server/client dono par same** hoti hai. Phir: [[<label htmlFor={id}>Email</label> <input id={id} />]].`,
    `**Ek se zyada id chahiye:** ek [[useId]] ke saath **suffix** jodo: [[const id = useId();]] phir [[id + \"-hint\"]], [[id + \"-error\"]]. Ek component me kai baar [[useId]] bulane ki zaroorat nahi — ek base id se sab bana lo.`,
    `**Har instance ki alag id:** [[<Field label=\"Naam\" />]] aur [[<Field label=\"Email\" />]] ke andar [[useId]] **alag-alag** id dega. Isliye reusable form components me [[useId]] ka istemal tay samjho.`,
    `**Kahan mat lo:** (1) **list ke [[key]]** ke liye nahi — key data ki id (database id) se banti hai. (2) **CSS selector ([[#id]])** ke liye nahi — [[useId]] ki id me special chinh (jaise colon) ho sakte hain aur format React versions me badalta rehta hai; uski banawat par **nirbhar mat raho.** (3) **Database/API ki id** ke liye nahi. (4) **Loop ke andar** [[useId]] mat bulao — hooks ka rule. List ke har item ko alag id chahiye to item ke liye **alag component** banao.`,
    `**Accessibility ka poora chitra:** [[<input id={id} aria-describedby={id + \"-hint\"} aria-invalid={!!error} />]] aur [[<p id={id + \"-hint\"}>Kam se kam 8 akshar</p>]] — screen reader field ke saath hint bhi padhega. (Poora topic: [[accessible-forms]] aur [[aria-attributes]].) Pichhle chapter ke Modal me [[aria-labelledby=\"modal-title\"]] hard-coded tha — [[useId]] se use bhi har modal ke liye unique kar sakte ho.`],
  code:{demo:false, src:`import { useId } from "react";

function Field({ label, hint, error, type = "text" }) {
  const id = useId();                      // har Field instance ki apni unique id
  const hintId = id + "-hint";
  const errorId = id + "-error";

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        aria-describedby={error ? errorId : hintId}   // error ho to error padho, warna hint
        aria-invalid={error ? "true" : "false"}
      />
      {hint && <p id={hintId}>{hint}</p>}
      {error && <p id={errorId} role="alert">{error}</p>}
    </div>
  );
}

function Signup() {
  return (
    <form>
      {/* Do Field, dono ki alag id: label sahi input se jud-ta hai */}
      <Field label="Naam" hint="Poora naam likho" />
      <Field label="Email" type="email" error="Email galat hai" />
    </form>
  );
}

// GALAT: <input id="email" /> do baar -> duplicate id
// GALAT: key={useId()}  ya  CSS me #:r1:  (useId in kaamon ke liye nahi)`, note:`Ek [[Field]] ko kitni bhi baar lagao, har ek ki alag id hai — label hamesha apne hi input ko focus karta hai, aur screen reader hint/error sahi padhta hai.`},
  mistakes:[
    `Reusable component me id **hard-code** karna ([[id=\"email\"]]) ya [[Math.random()]] se banana. Component do baar lagaane par duplicate ids; random se SSR hydration mismatch. **[[useId]]** lo.`,
    `[[useId]] ko list ke [[key]] ya CSS selector ([[#id]]) ke liye use karna, ya loop ke andar bulana. Ye **sirf label/aria jodne** ke liye hai; key ke liye data ki id, aur loop ke liye alag child component.`],
  quiz:[
    {q:`[[useId]] kyun chahiye? Hard-coded [[id]] me kya dikkat hai?`, a:`Form field ko label/aria se jodne ke liye page par **unique id** chahiye. Reusable component me hard-coded id do baar aane par **duplicate** hoti hai (label galat input se judta hai). [[useId]] har instance ko unique aur server/client par same id deta hai.`},
    {q:`[[useId]] se ek se zyada id (input, hint, error) kaise banate hain? Kahan use nahi karte?`, a:`Ek base id lekar **suffix** jodo ([[id + \"-hint\"]], [[id + \"-error\"]]). **Mat lo:** list [[key]] ke liye, CSS selector ke liye, database id ke liye, aur loop ke andar.`}],
  recap:`[[useId]] = har component-instance ke liye unique, stable (SSR-safe) id. Label/input aur [[aria-describedby]] jodne ke liye; suffix se kai ids; key/CSS selector ke liye nahi.`,
  can:[`Reusable [[Field]] component me label, hint aur error ko [[useId]] se sahi jod sakte ho.`, `Duplicate-id bug aur SSR mismatch ka kaaran samjha kar [[useId]] ka sahi use bata sakte ho.`]},
];
