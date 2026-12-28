// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 8-11
module.exports = [
{ i:8, slug:'useref', icon:'pointer', title:'useRef — mutable .current, DOM access, persist values without re-render',
  hook:`Tumhare ghar me **TV ka remote** hai. Remote se tum **seedha TV ko control** karte ho — volume badhao, channel badlo — bina TV ke andar ka circuit khole. **useRef React me wahi remote hai:** ye tumhe **asli DOM element (jaise input box)** ka seedha **handle** deta hai, taaki tum use \"focus karo\", \"scroll karo\", \"play karo\" bol sako. Aur ek doosra roop bhi hai — **notebook ke peeche likha rough kaam**: tum us me kuch likhte ho (timer ka number, pichhli value), wo **yaad rehta hai**, par **screen par nahi dikhta**, aur use badalne par **React screen dobara nahi banata.** Ye dono kaam ek hi hook se hote hain: [[useRef]]. Aaj dono roop seekhoge.`,
  points:[
    `**useRef kya deta hai:** [[const ref = useRef(initial);]] — ek **object** [[{ current: initial }]]. Ye object **har render me wahi rehta hai** (naya nahi banta), aur tum [[ref.current]] ko **seedha badal** sakte ho. **Sabse zaroori baat:** [[ref.current]] badalne par **React re-render nahi karta** (state ke ulta).`,
    `**Roop 1 — DOM element ka handle:** [[const inputRef = useRef(null);]] aur JSX me [[<input ref={inputRef} />]]. React us input ke ban jaane ke baad [[inputRef.current]] me **asli DOM node** daal deta hai. Phir [[inputRef.current.focus()]] se input par cursor laa sakte ho. Hatne par [[current]] phir [[null]] ho jaata hai.`,
    `**Ref kab padho/likho — render me nahi:** [[ref.current]] **render ke dauran** mat padho/badlo (isse component impure ho jaata hai; apvaad: pehli baar ki lazy shuruaat). Sahi jagah: **event handler** ya **[[useEffect]]**. Isliye [[inputRef.current.focus()]] ko component ke seedha top me likhoge to error aayega (abhi [[null]] hai — DOM bana hi nahi). Handler/effect me likho, wahan tak DOM ban chuka hota hai.`,
    `**Roop 2 — chhupi hui yaaddasht:** jo cheez **screen par nahi dikhti** par yaad rakhni hai: **timer ka id** ([[setInterval]] ka id, jisse baad me [[clearInterval]] karna hai), **pichhli value**, [[AbortController]], \"pehli baar hai?\" ka flag, render ki ginti. Ye [[useRef]] me rakhte hain — badalne par faltu re-render nahi.`,
    `**DOM par kaun se kaam jaayez:** **focus** ([[focus()]]), **scroll** ([[scrollIntoView()]]), **naap** ([[getBoundingClientRect()]]), **media** ([[video.play()]], [[pause()]]), text select karna, canvas, kisi bahari library (map/chart) ko DOM dena. **Aise kaam jinke liye React ke paas apna tareeka hai** (text badalna, class lagana, dikhana/chhupana) wahan ref se DOM mat chhedo — **state** lo.`,
    `**Callback ref (zarurat par):** [[ref={(node) => { ... }}]] — node aane aur jaane par React tumhara function bulata hai. List me **har item ka alag ref** chahiye ho, ya node ke aate hi kuch karna ho to kaam aata hai. **React 19:** callback ref ek **cleanup function** bhi return kar sakta hai (node hatne par chalta hai). Zyadatar log shuru me sirf [[useRef(null)]] se kaam chala lete hain.`,
    `**Shuruaati value aur dependency:** [[useRef(initial)]] ki value sirf pehli baar kaam aati hai. **Ref ko dependency array me nahi daalna padta** — kyunki [[ref]] object kabhi badalta nahi, aur [[ref.current]] badalne se effect trigger nahi hota (isliye [[ref.current]] ko deps me daalna bekaar hai). Aur **uncontrolled input** me bhi [[ref.current.value]] se padhte hain (pichhle chapter ka topic).`,
    `**DevTools me:** component select karoge to Hooks me **Ref** dikhega aur uski [[current]] value. Debug me kaam aata hai.`],
  code:{demo:false, src:`import { useRef, useState, useEffect } from "react";

// ---------- Roop 1: DOM ka handle ----------
function SearchBox() {
  const inputRef = useRef(null);

  function handleClear() {
    inputRef.current.value = "";     // DOM seedha (uncontrolled input)
    inputRef.current.focus();        // cursor wapas input me
  }
  useEffect(() => {
    inputRef.current.focus();        // mount ke baad (DOM ban chuka hota hai)
  }, []);

  return (
    <div>
      <input ref={inputRef} aria-label="Khojo" placeholder="Khojo..." />
      <button type="button" onClick={handleClear}>Saaf karo</button>
    </div>
  );
}

// ---------- Roop 2: chhupi yaaddasht (timer id) ----------
function Stopwatch() {
  const [secs, setSecs] = useState(0);
  const timerId = useRef(null);       // dikhane ki cheez nahi -> ref

  function start() {
    if (timerId.current) return;      // dobara start na ho
    timerId.current = setInterval(() => setSecs((s) => s + 1), 1000);
  }
  function stop() {
    clearInterval(timerId.current);
    timerId.current = null;
  }
  useEffect(() => stop, []);          // component hatne par timer band
  return (
    <div>
      <p>{secs} second</p>
      <button type="button" onClick={start}>Start</button>
      <button type="button" onClick={stop}>Stop</button>
    </div>
  );
}

// ---------- Pichhli value yaad rakhna ----------
function usePrevious(value) {
  const prev = useRef();
  useEffect(() => { prev.current = value; });   // render ke BAAD update
  return prev.current;                          // is render me purani value
}`, note:`[[ref.current]] badalne par screen nahi badalti. Isliye ref me wo cheez rakho jo screen par dikhani nahi — timer id, DOM node, pichhli value.`},
  mistakes:[
    `Ref ki value badal kar umeed rakhna ki screen badlegi ([[countRef.current++]] aur JSX me [[{countRef.current}]]). Ref badalne par **re-render nahi hota**, to screen purani dikhti rahegi. Jo cheez **screen par dikhni hai wo state** me rakho.`,
    `[[ref.current]] ko **render ke dauran** use karna ya DOM ban-ne se pehle: component ke top par [[inputRef.current.focus()]] likhna ([[null]] ka error). Ref ka DOM wala [[current]] **mount ke baad** milta hai — [[useEffect]] ya **event handler** me use karo.`],
  quiz:[
    {q:`[[useRef]] ke do mukhya upyog batao.`, a:`(1) **DOM element ka handle** ([[ref={inputRef}]] → [[inputRef.current.focus()]]). (2) **Bina re-render ke value yaad rakhna** — timer id, pichhli value, flags.`},
    {q:`[[ref.current]] badalne par kya hota hai, aur use render ke andar kyun nahi padhte?`, a:`**Re-render nahi hota.** Render ke dauran padhne/badalne se component impure ho jaata hai (aur DOM ka [[current]] pehle render me [[null]] hota hai). Handler ya [[useEffect]] me use karo.`}],
  recap:`[[useRef]] = ek aisa dabba jo render ke beech yaad rehta hai aur badalne par re-render nahi karwata. DOM ka handle (focus/scroll/play) aur chhupi hui values (timer id) ke liye; handler/effect me padho.`,
  can:[`Input par focus, scroll, ya video play/pause [[useRef]] se kar sakte ho.`, `Timer id ya pichhli value bina faltu re-render ke yaad rakh sakte ho.`]},

{ i:9, slug:'useref-vs-usestate', icon:'swap', title:'useRef vs useState — when to use which',
  hook:`Tumhare **mohalle ke notice board** par lagi cheez **sab dekhte hain** — jab bhi koi nayi notice lagti hai, **poora mohalla** jaan jaata hai. Ye **state** hai: badla to sab ko (screen ko) pata chalta hai. Aur tumhari **jeb ki chhoti parchi** (jisme tumne dukaan ka number likha hai) sirf **tumhare liye** hai — usse badalne se kisi ko koi farak nahi. Ye **ref** hai. Dono me cheez **yaad rehti hai**; farak sirf itna hai ki **kaun badlav ko dekhta hai.** Bahut beginners confuse hote hain ki kab kaunsa lein. Ek sawal se ye faisla ho jaata hai — aur wo is page me hai.`,
  points:[
    `**Asli farak ek line me:** **state badalne par component re-render hota hai; ref badalne par nahi.** Dono render ke beech value yaad rakhte hain, dono har component instance ke apne hote hain.`,
    `**Faisla karne wala sawal:** \"**Kya ye value screen par dikhni hai ya UI badalna hai?**\" **Haan → state.** **Nahi, ye bas peeche ka kaam hai → ref.** Udaharan: counter ka number (dikhta hai → state); stopwatch ka [[setInterval]] id (dikhta nahi → ref); input me likha text (dikhta hai → state); DOM node (dikhta nahi, handle chahiye → ref).`,
    `**Badalne ka tareeka alag:** state **read-only** hai — badalne ke liye **setter** ([[setCount]]) aur naya copy. Ref **seedha mutable** hai — [[ref.current = x]]. Isliye ref me wo cheezein jaati hain jinke badalne se UI ko koi matlab nahi.`,
    `**Snapshot vs taaza value:** state ki value ek **render ka snapshot** hai (us render me nahi badalti). [[ref.current]] hamesha **taaza** value hoti hai (bas kisi bhi waqt padho). Isliye async callback me **sabse latest value** padhni ho (aur re-render nahi karwana) to ref kaam aata hai — par **render me ref padhna** mana hai. Dikhane ki cheez ho to state hi lo.`,
    `**Kab-kab ref:** timer/animation id, DOM nodes, [[AbortController]], pichhli value ([[usePrevious]]), \"pehli baar hai?\" flag, kisi bahari library ka instance, **latest callback** ya value ko effect ke andar bina dependency ke padhne ke liye (stale closure bachane ke liye, savdhani ke saath).`,
    `**Galat jagah lagaya to:** **Dikhne wali value ko ref me** rakha → screen purani dikhegi (kyunki re-render nahi hua). **Peeche ke kaam ki value ko state me** rakha → faltu re-render, aur kabhi stale value ka bug (jaise timer id state me — [[clearInterval]] ke samay purana id mil sakta hai).`,
    `**Dono saath:** ek component me aksar dono hote hain. Stopwatch: **[[running]] state** (button par \"Start/Stop\" dikhane ke liye) + **[[intervalId]] ref** (band karne ke liye). Form: **values state me**, **submit button ka DOM ref** me.`,
    `**Shak ho to:** pehle **state se shuru** karo. Agar dikhe ki value ke badalne par faltu re-render ho raha hai aur wo screen par kahin nahi dikhti, tab usse ref me le jao.`],
  code:{demo:false, src:`import { useState, useRef } from "react";

function Stopwatch() {
  // STATE: UI badalta hai (button ka text, seconds ka number)
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);

  // REF: dikhane ki cheez nahi, bas timer ka id yaad rakhna
  const intervalId = useRef(null);

  function toggle() {
    if (running) {
      clearInterval(intervalId.current);
      intervalId.current = null;
    } else {
      intervalId.current = setInterval(() => setSecs((s) => s + 1), 1000);
    }
    setRunning(!running);            // UI ko khabar -> state
  }
  function reset() {
    clearInterval(intervalId.current);
    intervalId.current = null;
    setRunning(false);
    setSecs(0);
  }

  return (
    <div>
      <p aria-live="polite">{secs} second</p>
      <button type="button" onClick={toggle}>{running ? "Roko" : "Chalu karo"}</button>
      <button type="button" onClick={reset}>Reset</button>
    </div>
  );
}

// GALAT 1: const [timerId, setTimerId] = useState(null);   // faltu re-render, stale ka khatra
// GALAT 2: const count = useRef(0); ... <p>{count.current}</p>  // screen update nahi hogi`, note:`**Dikhta hai → state** ([[secs]], [[running]]). **Peeche ka kaam → ref** ([[intervalId]]). Ek hi component me dono saath.`},
  mistakes:[
    `Jo value screen par dikhani hai use [[useRef]] me rakhna ([[<p>{countRef.current}</p>]]). Ref badalne par re-render nahi hota, to screen purani rehti hai. **Dikhne wali value state me.**`,
    `Timer id, DOM node jaisi peeche ki cheez ko [[useState]] me rakhna. Har badlav par **faltu re-render** hota hai aur kabhi purani value (stale) milti hai. Ye sab **[[useRef]]** me rakho.`],
  quiz:[
    {q:`Ek sawal jisse tay ho ki state lein ya ref?`, a:`\"**Kya ye value screen par dikhni hai / UI badalna hai?**\" Haan → **state**. Nahi, peeche ka kaam (timer id, DOM node, pichhli value) → **ref**.`},
    {q:`Stopwatch me kaunsi cheez state me aur kaunsi ref me hogi, aur kyun?`, a:`**State:** [[secs]] aur [[running]] (screen par dikhte hain, badalne par UI badalni hai). **Ref:** [[setInterval]] ka id (dikhana nahi, sirf [[clearInterval]] ke liye yaad rakhna).`}],
  recap:`State = UI ke liye (badla to re-render). Ref = peeche ke kaam ke liye (badla to chup-chaap). Dikhta hai → state; timer id/DOM node/pichhli value → ref; shak ho to state se shuru.`,
  can:[`Kisi bhi nayi value ke liye turant tay kar sakte ho ki wo state hogi ya ref.`, `Dono ko ek component me (jaise stopwatch) sahi tarah mila sakte ho.`]},

{ i:10, slug:'forwardref', icon:'move', title:'forwardRef — pass ref through component to underlying DOM element',
  hook:`Tumhari society me ek **security guard** hai. Tumhara dost **courier bhejta hai** aur kehta hai \"ye parcel flat 304 tak pahuncha do.\" Guard **gate par** hi parcel le leta hai, par tumhe ye parcel **andar flat tak** chahiye. Guard ko batana padta hai: \"**ye parcel aage badha do, andar tak.**\" **forwardRef wahi \"aage badha do\" ka kaam hai.** Tumhara apna [[MyInput]] component ek guard ki tarah hai — bahar se [[ref]] (parcel) aata hai, aur **normal haalat me wo gate par hi ruk jaata hai** (andar ke asli [[<input>]] tak nahi pahunchta). [[forwardRef]] (aur React 19 me seedha [[ref]] prop) us ref ko **andar ke asli DOM element tak pahuncha deta hai.** Ye reusable input/button components ke liye bahut zaroori hai.`,
  points:[
    `**Samasya:** [[ref]] ek **khaas naam** hai — wo [[props]] me nahi aata. React 18 aur pehle me agar tum apne function component ko [[<MyInput ref={r} />]] likhte ho to [[ref]] component tak pahunchta hi nahi (console: \"Function components cannot be given refs\"). Parent chahta hai ki [[r.current.focus()]] andar ke [[<input>]] par chale — par nahi chalta.`,
    `**forwardRef ka hal (React 18 aur purane code):** [[const MyInput = forwardRef(function MyInput(props, ref) { return <input ref={ref} {...props} />; });]]. Ab function ko **do argument** milte hain: **[[props]]** aur **[[ref]]**. Ye [[ref]] ko tum andar ke asli element par laga dete ho. Parent: [[const r = useRef(null); <MyInput ref={r} />; r.current.focus();]].`,
    `**React 19 me aasaan:** function component ko [[ref]] **normal prop** ki tarah milta hai: [[function MyInput({ ref, ...props }) { return <input ref={ref} {...props} />; }]]. **[[forwardRef]] ki zaroorat nahi.** React ne bataya hai ki [[forwardRef]] aage chalkar **deprecate** hoga (abhi bhi chalta hai). Naye project me seedha [[ref]] prop; React 18 ya purane code me [[forwardRef]] — dono padhna aana chahiye.`,
    `**Kab zaroori hai:** **reusable UI components** — design system ke [[Input]], [[Button]], [[TextArea]] — jinke andar asli HTML element hai aur bahar wale ko uska DOM chahiye (focus, scroll, measure ya form library ka register). Agar wrapper component khud hi har kaam kar leta hai to forward ki zaroorat nahi.`,
    `**Naam (DevTools ke liye):** [[forwardRef]] ke andar **naam wala function** likho ([[function MyInput(...)]]) taaki DevTools me component ka naam dikhe. Anonymous arrow dene par \"ForwardRef\" jaisa naam dikhta hai.`,
    `**Dhyan — ref kahan lagana:** ref ko **us asli element par** lagao jo bahar wale ko chahiye ([[<input ref={ref}>]]), kisi aise child component ko nahi jo khud ref aage nahi bhejta. Aur agar tumhe **andar ke liye bhi apna ref** chahiye aur **bahar ke liye bhi**, to dono ko **mila** do (merge refs — ek chhota callback ya library).`,
    `**Ref ek \"escape hatch\" hai:** jahan **prop se kaam ho jaaye** ([[autoFocus]], [[disabled]]) wahan ref mat do. Ref sirf unhi kaamon ke liye jo declarative props se nahi hote — focus, scroll, measure, media control.`,
    `**Ek aur raasta:** parent ko poora DOM node dene ki jagah sirf **kuch chuninda kaam** dene ho (focus, reset) to [[useImperativeHandle]] — agla topic.`],
  code:{demo:false, src:`import { forwardRef, useRef } from "react";

// ---------- React 18 / purana code: forwardRef ----------
const MyInput = forwardRef(function MyInput({ label, ...rest }, ref) {
  return (
    <label>
      {label}
      <input ref={ref} {...rest} />      {/* ref asli input tak pahunch gaya */}
    </label>
  );
});

// ---------- React 19: ref seedha prop ----------
function MyInput19({ label, ref, ...rest }) {
  return (
    <label>
      {label}
      <input ref={ref} {...rest} />
    </label>
  );
}

// ---------- Parent ----------
function Form() {
  const nameRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nameRef.current.value.trim()) {
      nameRef.current.focus();           // andar ke asli <input> par focus
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <MyInput label="Naam" ref={nameRef} />
      <button type="submit">Bhejo</button>
    </form>
  );
}`, note:`Dono version ka kaam ek hai — parent ka [[nameRef]] andar ke asli [[<input>]] tak pahunchta hai. React 19 me [[forwardRef]] hataya ja sakta hai.`},
  mistakes:[
    `React 18 me function component ko seedha [[ref]] dena ([[<MyInput ref={r} />]]) bina [[forwardRef]] ke — [[r.current]] [[null]] rehta hai aur console me warning aati hai. [[forwardRef]] lagao (ya React 19 me [[ref]] ko prop ki tarah lo).`,
    `[[forwardRef]] ke andar [[ref]] ko kisi element par lagana bhool jaana, ya React 18 me [[props.ref]] padhna (wo [[undefined]] hai). **Ref ko asli element par ([[<input ref={ref}>]]) lagao**; React 18 me wo function ka **dusra argument** hai.`],
  quiz:[
    {q:`Function component me [[ref]] props me kyun nahi aata (React 18)? [[forwardRef]] kaise madad karta hai?`, a:`[[ref]] React ka **khaas naam** hai, isliye component ko props me nahi milta. [[forwardRef]] function ko **dusre argument** ke roop me [[ref]] deta hai, jise tum andar ke asli element par laga dete ho.`},
    {q:`React 19 me [[forwardRef]] ke baare me kya badla?`, a:`Function components ko [[ref]] **normal prop** ki tarah milta hai ([[function X({ ref })]]), isliye [[forwardRef]] ki zaroorat nahi. [[forwardRef]] abhi chalta hai par aage deprecate hoga.`}],
  recap:`[[forwardRef]] (React 18) ya [[ref]] prop (React 19) = parent ke ref ko andar ke asli DOM element tak pahunchana. Reusable input/button banate waqt zaroori; ref ek escape hatch hai — pehle props socho.`,
  can:[`Ek reusable [[Input]] component banakar parent se uspar focus kara sakte ho (dono React versions ke tareeke se).`, `\"Ref props me kyun nahi aata\" aur React 19 ka badlav dost ko bata sakte ho.`]},

{ i:11, slug:'useimperativehandle', icon:'keyboard', title:'useImperativeHandle — expose specific methods from forwardRef component',
  hook:`Hotel me **reception** par tum guest ko **poore building ki master-key** nahi dete. Tum bas **teen sewayein** dete ho: \"wake-up call, safai, taxi.\" Guest un teen ke alawa kuch nahi kar sakta — building andar se kaisi bhi ho. **useImperativeHandle yahi kaam karta hai.** Pichhle topic me [[forwardRef]] ne parent ko **poora DOM node** de diya — parent chahe to uski style badal de, usse hata de, kuch bhi. Agar tum chaho ki parent **sirf kuch chuninda kaam** kar sake — jaise [[focus()]], [[reset()]], [[validate()]] — to [[useImperativeHandle]] se ek **chhota, saaf API** bana ke do. Isse component ke andar ka asli dhaancha **chhupa rehta** hai aur baad me badalna aasaan hota hai.`,
  points:[
    `**Kya samasya:** [[forwardRef]] ya [[ref]] prop se parent ko seedha **DOM node** milta hai — wo uspar **kuch bhi** kar sakta hai ([[ref.current.style...]], [[remove()]]), aur tumhara component ka andar ka dhaancha parent ke code se **jud** jaata hai. Baad me andar badalo to parent toot sakta hai.`,
    `**Syntax:** [[useImperativeHandle(ref, () => ({ focus() {...}, reset() {...} }), [deps]);]]. **Pehla argument** — bahar se aaya [[ref]]. **Doosra** — ek function jo ek **object** return kare (tumhara chuna hua API). **Teesra** — dependencies (jab ye badlein to object dobara bane). Parent ka [[ref.current]] ab **wahi object** hoga, DOM node nahi.`,
    `**Andar ka asli ref alag:** component ke andar apna [[useRef]] rakho jo asli [[<input>]] se juda ho ([[innerRef]]). Handle ke methods usi [[innerRef]] ko chalate hain. Bahar wala parent sirf [[focus()]], [[clear()]] jaise methods dekhta hai, [[innerRef]] nahi.`,
    `**Kab lo — kaam jo props se nahi hote:** [[focus()]] (kisi field par le jana), [[scrollToBottom()]], [[play()]]/[[pause()]], [[reset()]], [[validate()]] jo form ko ek saath chalata ho, animation trigger. Ye sab **\"abhi ye kaam karo\"** jaise commands hain, data nahi.`,
    `**Kab mat lo:** jahan **prop se kaam ho** wahan imperative mat banao. \"Modal kholo\" ke liye [[ref.open()]] ki jagah [[open]] **prop** (aur [[onClose]]) behtar hai — **props neeche, events upar** wala React ka mool niyam. Imperative handle ko **kam se kam** rakho.`,
    `**Dependencies na dene ka jaal:** handle ke methods jo props/state padhte hain unhe [[deps]] me do, warna wo **purani values** (stale) par kaam karenge. Ya methods ko chhota rakho jo sirf asli DOM/ref par chalte hon.`,
    `**Version ke saath:** React 18 me [[forwardRef(function ...(props, ref))]] ke andar [[useImperativeHandle(ref, ...)]]; React 19 me [[ref]] prop se hi ([[function X({ ref })]]). [[useImperativeHandle]] dono me waise hi chalta hai.`,
    `**Fayda:** parent ka code chhota aur saaf: [[formRef.current.validate()]]. Component ke andar ka dhaancha badalna ho (input ki jagah textarea) to parent par asar nahi, jab tak API wahi hai.`],
  code:{demo:false, src:`import { forwardRef, useImperativeHandle, useRef } from "react";

// Chhota API: focus(), clear(), validate()  (React 18 style; React 19 me ref prop)
const SmartInput = forwardRef(function SmartInput({ label, required }, ref) {
  const innerRef = useRef(null);                  // asli <input> ka ref

  useImperativeHandle(ref, () => ({
    focus() { innerRef.current.focus(); },
    clear() { innerRef.current.value = ""; },
    validate() {
      const ok = !required || innerRef.current.value.trim() !== "";
      innerRef.current.setAttribute("aria-invalid", String(!ok));
      return ok;
    },
  }), [required]);                                // required badle to handle dobara bane

  return (
    <label>
      {label}
      <input ref={innerRef} required={required} />
    </label>
  );
});

// Parent: sirf diye gaye methods dikhte hain, input ka DOM nahi
function Form() {
  const nameRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nameRef.current.validate()) {
      nameRef.current.focus();                    // custom method
      return;
    }
    nameRef.current.clear();
  }
  return (
    <form onSubmit={handleSubmit}>
      <SmartInput label="Naam" required ref={nameRef} />
      <button type="submit">Bhejo</button>
    </form>
  );
}`, note:`Parent ko [[innerRef]] ya DOM node nahi milta — sirf [[focus]], [[clear]], [[validate]]. Teesra argument [[[required]]] taaki handle me hamesha taaza [[required]] ho.`},
  mistakes:[
    `Har cheez ke liye imperative handle banana ([[open()]], [[setValue()]], [[setTitle()]]) jo props se ho sakta tha. Isse React ka \"props neeche, events upar\" tootta hai. **Handle sirf focus/scroll/reset/validate jaise commands** ke liye; baaki props se.`,
    `Handle ke methods me props/state use karna par [[deps]] na dena — methods **purani value** par chalte hain. Jo bhi value method padhe use **dependency array** me do (ya method ko sirf DOM/ref par rakho).`],
  quiz:[
    {q:`[[forwardRef]] ke baad [[useImperativeHandle]] kyun? Isse kya fayda?`, a:`[[forwardRef]]/[[ref]] prop parent ko **poora DOM node** deta hai. [[useImperativeHandle]] se tum parent ko sirf **chuninda methods** ([[focus]], [[reset]], [[validate]]) ka object dete ho — andar ka dhaancha chhupa rehta hai aur badalna aasaan hota hai.`},
    {q:`[[useImperativeHandle]] ke teen arguments kya hain? Kab use nahi karna?`, a:`**(ref, createHandle, deps)** — bahar se aaya ref, API object banane wala function, aur dependencies. **Mat lo** jab kaam prop se ho sakta ho (jaise modal ka [[open]] prop) — imperative sirf focus/scroll/reset jaise commands ke liye.`}],
  recap:`[[useImperativeHandle(ref, () => ({ ...methods }), deps)]] parent ko poora DOM ki jagah ek chhota, chuna hua API deta hai. Sirf commands (focus/reset/validate) ke liye, baaki sab props se.`,
  can:[`Ek component banakar [[focus()]], [[reset()]], [[validate()]] jaisa API parent ko de sakte ho.`, `Kab handle lena hai aur kab prop — ye farak samjha sakte ho.`]},
];
