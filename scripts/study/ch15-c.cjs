// Stage 1.5 · Chapter c1-5-1 (React Fundamentals) · topics 8-12
module.exports = [
{ i:8, slug:'controlled-vs-uncontrolled-inputs', icon:'sliders', title:'Controlled vs uncontrolled inputs — value+onChange vs ref',
  hook:`**Kirana dukaan** me do tarah se hisaab hota hai. **Pehla:** dukaandaar **har saaman turant apne khate (ledger) me chadhata** hai — use **har waqt pata** hai ki kya-kya gaya, aur wo kisi bhi waqt rok sakta hai (\"ye mat do\"). **Doosra:** customer apne **jhole me** saaman daalta jaata hai, aur **counter par aakar** sab ek saath ginta hai. **Controlled input = khate wala tareeka:** React (state) **har akshar** ka hisaab rakhta hai. **Uncontrolled input = jhole wala tareeka:** value browser ke DOM me rehti hai, aur tum use **sirf zaroorat par** padhte ho. Dono sahi hain — par kaun kab? Is page me tum dono seekhoge, aur ye bhi ki **95% jagah** controlled kyun chunte hain.`,
  points:[
    `**Sawal ek hi hai: input ki value ka \"sach\" kaun rakhta hai?** **React state** (controlled) ya **DOM khud** (uncontrolled). Normal HTML input me DOM khud rakhta hai; React me tum chaho to ye zimmedari state ko de sakte ho.`,
    `**Controlled input:** [[<input value={name} onChange={(e) => setName(e.target.value)} />]]. **Kaise chalta hai:** user ek akshar likhta hai → [[onChange]] chalta hai → tum state badalte ho → React naya [[value]] dikhata hai. **Input ki value hamesha state se aati hai.** (Yahan [[useState]] use hua: **state = component ki yaaddasht** jo badle to React screen dobara banata hai. Iski poori detail agle chapter me — abhi bas pattern pakdo.)`,
    `**[[value]] aur [[onChange]] dono saath:** sirf [[value]] diya aur [[onChange]] nahi → input **jam jaata hai** (type hi nahi hota) aur console me warning aati hai. Sirf-padhne wala input chahiye to [[readOnly]] lagao. Shuruaati value dene ke liye par **badalne dene ke liye** [[defaultValue]] (uncontrolled) hai.`,
    `**Controlled ka fayda:** (1) **Live validation** (galat email par turant red). (2) **Format** (phone number ko xxxxx-xxxxx banana, sab bade letter). (3) **Dusri cheezein value par nirbhar** (button tab hi on jab sab bhara ho; character counter). (4) **Reset aasaan** (state ko khaali kar do). (5) Ek jagah se value ka poora control.`,
    `**Uncontrolled input:** value DOM me rehti hai; tum use **zaroorat par** padhte ho. **Tareeka 1 — ref:** [[const ref = useRef(null)]], [[<input ref={ref} defaultValue=\"\" />]], aur submit par [[ref.current.value]]. **Tareeka 2 — FormData (behtar):** form submit par [[new FormData(e.currentTarget)]] se **saare fields ek saath** padho: [[Object.fromEntries(formData)]]. Isme har akshar par React re-render nahi hota.`,
    `**Alag-alag input ke liye alag prop:** text/email/[[textarea]]/[[select]] → **[[value]]**. **Checkbox/radio → [[checked]]** (aur [[e.target.checked]] padho). React me [[<textarea value={text} />]] likhte hain (HTML ki tarah beech me text nahi). [[<select value={city}>]] par value aati hai ([[option]] par [[selected]] nahi). **[[type=\"file\"]] hamesha uncontrolled** hota hai (security ki wajah se value set nahi kar sakte; [[e.target.files]] padhte ho).`,
    `**Kai fields ke liye ek hi handler:** har input par [[name]] do aur ek object state rakho: [[setForm({ ...form, [e.target.name]: e.target.value })]]. (**[[ [e.target.name] ]]** = dynamic key — Objects topic ka computed property; [[...form]] = spread, purana data bacha kar.) Isse 10 fields ke liye 10 handler nahi likhne padte.`,
    `**Common warning: \"uncontrolled se controlled\":** agar state ki shuruaati value [[undefined]] ya [[null]] hui, to pehle input uncontrolled tha, phir controlled ho gaya — React warning deta hai. **Ilaaj:** text input ka initial state **hamesha [[\"\"]]** rakho (checkbox ka [[false]]). Ek input ya to poora controlled ya poora uncontrolled — beech me mat badlo.`,
    `**[[onChange]] har akshar par chalta hai:** React ka [[onChange]] browser ke [[input]] event jaisa hai (har keystroke), purane HTML [[change]] (jo focus hatne par chalta tha) jaisa nahi. Form bhejne ke liye [[<form onSubmit={handleSubmit}>]] aur button [[type=\"submit\"]]; handler me **[[e.preventDefault()]]** (page reload roko). **Reset:** controlled me state ko initial par laao; uncontrolled me [[form.reset()]].`,
    `**Kab kaunsa:** **Controlled lo** (95%): login/signup/search box, jahan validation, live preview ya dusri cheez value par nirbhar hai. **Uncontrolled lo:** bahut simple form jahan value sirf **submit par** chahiye, **file input**, kisi non-React library ke saath jodna, ya bahut bade form me re-render kam karne ho (**react-hook-form** isi soch par bana hai — aage ke chapter me). **Naya React 19:** [[<form action={fn}>]] bhi hai jo **FormData** ke saath chalta hai (verify karo apne version me).`,
    `**Accessibility:** har input ka **[[<label htmlFor>]]** + [[id]] jodo (placeholder label nahi hota). Error message ko [[aria-describedby]] se input se jodo aur [[aria-invalid]] do. Galat field par focus le jao. (Poora a11y forms topic: [[accessible-forms]].)`],
  code:{demo:false, src:`import { useState, useRef } from "react";

// ---------- CONTROLLED: khate wala tareeka ----------
function SignupControlled() {
  const [form, setForm] = useState({ name: "", email: "", agree: false });  // initial "" (undefined nahi)

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Bhej rahe hain:", form);
  }
  const ready = form.name.trim() && form.email.includes("@") && form.agree;

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="n">Naam</label>
      <input id="n" name="name" value={form.name} onChange={handleChange} />

      <label htmlFor="e">Email</label>
      <input id="e" name="email" type="email" value={form.email} onChange={handleChange} />

      <label><input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} /> Shartein maanta hoon</label>

      <button type="submit" disabled={!ready}>Bhejo</button>   {/* value par nirbhar */}
    </form>
  );
}

// ---------- UNCONTROLLED: jhole wala tareeka ----------
function SearchUncontrolled() {
  const inputRef = useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));   // saare fields ek saath
    console.log(data.q, "|", inputRef.current.value);                  // dono tareeke
  }
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">Khojo</label>
      <input id="q" name="q" ref={inputRef} defaultValue="" />
      <button type="submit">Khojo</button>
    </form>
  );
}`, note:`Controlled me [[value]] state se aati hai, isliye [[ready]] jaisi cheezein live ban jaati hain. Uncontrolled me hum value sirf submit par padhte hain.`},
  mistakes:[
    `[[value={name}]] likhna par [[onChange]] na likhna — input **jam jaata hai** (type hi nahi hota). Ya to [[value]] + [[onChange]] dono do, ya sirf shuruaati value ke liye [[defaultValue]], ya read-only ke liye [[readOnly]].`,
    `State ki shuruaati value [[undefined]] / [[null]] rakhna ([[useState()]]), aur checkbox ke liye [[value]] ki jagah [[checked]] na lena. Text input ka initial state **[[\"\"]]**, checkbox ka **[[false]]** rakho; checkbox me [[e.target.checked]] padho, [[e.target.value]] nahi.`],
  quiz:[
    {q:`Controlled aur uncontrolled input me kya farak hai? Controlled ko 95% jagah kyun chunte hain?`, a:`**Controlled:** value React **state** me rehti hai ([[value]] + [[onChange]]). **Uncontrolled:** value **DOM** me rehti hai, [[ref]]/[[FormData]] se padhte ho. Controlled me live validation, formatting, reset aur value par nirbhar UI aasaan hai, isliye zyadatar wahi chunte hain.`},
    {q:`File input aur bahut simple submit-only form ke liye kaunsa tareeka? [[useState()]] bina value ke dene par kya warning aati hai?`, a:`**File input hamesha uncontrolled** ([[e.target.files]]). Simple submit-only form me **uncontrolled + FormData** kaafi hai. Initial value [[undefined]] ho to \"uncontrolled se controlled\" warning aati hai — isliye text ka initial [[\"\"]] rakho.`}],
  recap:`Controlled = React state ka khata ([[value]] + [[onChange]]); uncontrolled = DOM ka jhola ([[ref]]/[[FormData]], [[defaultValue]]). Zyadatar controlled; file input aur simple submit-only form uncontrolled.`,
  can:[`Ek form controlled tareeke se bana sakte ho (kai fields, checkbox, live validation, submit).`, `Kab uncontrolled/[[FormData]] chunna hai ye bata sakte ho, aur \"uncontrolled se controlled\" warning ko theek kar sakte ho.`]},

{ i:9, slug:'react-event-handling', icon:'pointer', title:'Event handling — camelCase, function reference vs call, synthetic events',
  hook:`Maan lo mehmaan aane waale hain aur tumne mummy ko **parchi (slip)** di: \"mehmaan **aaye tab** chai bana dena.\" Ek tareeka hai ki tum parchi pakdao — **kaam tab hoga jab mehmaan aayega.** Doosra tareeka: tum **abhi hi chai bana ke** mummy ko pakda do — chai **pehle hi ban gayi**, mehmaan aate-aate thandi ho jayegi! React me **[[onClick={handler}]]** parchi dena hai (click hone par chalana), aur **[[onClick={handler()}]]** abhi hi chai banana hai (page banate waqt hi chal gaya!). Ye ek chhoti si galti nayon ki sabse badi pareshani hai, aur kabhi \"Too many re-renders\" jaisa bhayanak error bhi laati hai. Is page me events ke saare niyam saaf ho jaayenge.`,
  points:[
    `**Events kaise likhte hain:** JSX me **camelCase** attribute: [[onClick]], [[onChange]], [[onSubmit]], [[onKeyDown]], [[onMouseEnter]], [[onFocus]], [[onBlur]]. Value **ek function** hota hai ([[{ }]] me), **string nahi** (HTML ka [[onclick=\"...\"]] React me nahi chalta).`,
    `**Sabse zaroori farak — reference vs call:** **[[onClick={handleClick}]]** = function ka **reference** (parchi) — React use **click hone par** bulayega. **[[onClick={handleClick()}]]** = function ko **abhi (render ke waqt)** chala diya aur uska **natija** onClick ko de diya. Agar handler state badalta hai to ye **infinite loop** ban sakta hai (\"Too many re-renders\"). Rule: **bracket () mat lagao** (jab tak koi value dena ho — agla point).`,
    `**Argument dena ho to arrow function:** [[onClick={() => handleDelete(item.id)}]]. Ye ek **nayi parchi** hai jisme likha hai \"click par [[handleDelete(item.id)]] chalao.\" Yahan [[()]] arrow function ke **andar** hai, isliye render ke waqt nahi chalta. Aam use me inline arrow bilkul theek hai.`,
    `**Handler kahan likho:** component ke **andar** ek function [[function handleClick(event) { ... }]] (naam ki aadat **[[handleXxx]]**), aur jab prop ke roop me bhejo to prop ka naam **[[onXxx]]** ([[<Child onSave={handleSave} />]]). Choti logic ho to seedha inline arrow bhi chalta hai.`,
    `**Event object — SyntheticEvent:** handler ko ek event object milta hai ([[e]]). React ka **SyntheticEvent** browser ke asli event ka **wrapper** hai jo **har browser me ek jaisa** chalta hai, aur uske wahi methods hote hain jo tumne DOM me padhe: [[e.target]], [[e.currentTarget]], [[e.key]], [[e.preventDefault()]], [[e.stopPropagation()]]. Asli browser event chahiye to [[e.nativeEvent]]. (React 17 se **event pooling hata di gayi** — ab [[e.persist()]] ki zaroorat nahi.)`,
    `**[[target]] vs [[currentTarget]]:** [[e.target]] = jis element par **asli click** hua (bachcha bhi ho sakta hai). [[e.currentTarget]] = jis element par **tumhara handler laga** hai. Button ke andar icon par click ho to [[target]] icon, [[currentTarget]] button. (Bubbling topic: [[event-bubbling-capturing-delegation]].)`,
    `**Bubbling React me bhi:** event bachche se upar parent tak chadhta hai. Rokne ke liye [[e.stopPropagation()]]. Capture phase ke liye [[onClickCapture]]. **Andar ki baat:** React sab events root par **ek jagah** sunta hai (event delegation khud kar leta hai — React 17+ me app ke root container par), isliye har element par alag listener lagane ki fikr tumhe nahi.`,
    `**Forms aur [[onChange]]:** [[onSubmit]] me **[[e.preventDefault()]]** likho (page reload roko). React ka [[onChange]] input me **har akshar par** chalta hai (purane HTML ke [[change]] jaisa nahi jo focus hatne par chalta tha). Handler **async** ho sakta hai ([[async function handleSave() { await ... }]]); events me side effects (fetch, console, state badalna) **normal** hain — wo render me nahi, isliye theek.`,
    `**Component par [[onClick]] sirf prop hai:** [[<Button onClick={save}>]] me [[onClick]] tumhare [[Button]] component ko ek **prop** ki tarah milta hai — wo apne aap kuch nahi karta. Tumhe [[Button]] ke andar use asli [[<button onClick={onClick}>]] se **jodna** padta hai. Isliye reusable components me aksar [[...rest]] se baaki props asli tag ko pass karte hain.`,
    `**Window/document events** ([[resize]], [[scroll]], document par [[keydown]]) JSX me nahi lagte — unke liye [[addEventListener]] aur **cleanup** ke saath [[useEffect]] (Hooks chapter me). **Accessibility:** click ke liye hamesha asli **[[<button>]]** (ya [[<a>]]) lo, [[<div onClick>]] nahi — button Enter/Space aur focus **free** me deta hai.`],
  code:{demo:false, src:`import { useState } from "react";

function Demo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  function handleAdd() {                      // reference: click par chalega
    setCount(count + 1);
  }
  function handleDelete(id) {                 // argument chahiye
    console.log("Hatao:", id);
  }
  function handleKey(e) {                     // synthetic event
    if (e.key === "Enter") console.log("Enter dabaya:", e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();                       // page reload roko
    console.log("Submit:", text);
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="button" onClick={handleAdd}>Jodo ({count})</button>

      {/* SAHI: arrow ke andar call, click par chalega */}
      <button type="button" onClick={() => handleDelete(7)}>Hatao 7</button>

      {/* GALAT: render ke waqt hi chal jaata (state badalta to infinite loop)
      <button onClick={handleAdd()}>Jodo</button> */}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}   // har akshar par
        onKeyDown={handleKey}
        aria-label="Kuch likho"
      />
      <button type="submit">Bhejo</button>
    </form>
  );
}`, note:`Dhyan do: [[onClick={handleAdd}]] (bina bracket) aur [[onClick={() => handleDelete(7)}]] (arrow ke saath) — dono sahi; [[handleAdd()]] sidha likhna galat.`},
  mistakes:[
    `[[onClick={handleClick()}]] likhna (bracket ke saath). Function **render ke waqt hi chal jaata** hai; state badalta ho to \"Too many re-renders\" error aata hai. Likho [[onClick={handleClick}]], aur argument chahiye to [[onClick={() => handleClick(id)}]].`,
    `Click ke liye [[<div onClick>]] / [[<span onClick>]] lagana (keyboard se nahi chalta, screen reader button nahi samajhta), ya [[<Button onClick={save}>]] likh kar sochna ki apne aap chalega — [[Button]] component ke andar [[onClick]] ko asli [[<button>]] se jodna padta hai. **Asli [[button]] lo** aur prop ko wire karo.`],
  quiz:[
    {q:`[[onClick={fn}]], [[onClick={fn()}]] aur [[onClick={() => fn(id)}]] me kya farak hai?`, a:`[[fn]] = reference, click par chalega. [[fn()]] = **render ke waqt hi chal jaata** hai (galat). [[() => fn(id)]] = nayi function jo click par [[fn(id)]] chalati hai — argument dene ka sahi tareeka.`},
    {q:`SyntheticEvent kya hai? [[e.target]] aur [[e.currentTarget]] me farak?`, a:`Browser ke asli event ka **cross-browser wrapper** (same methods: [[preventDefault]], [[stopPropagation]], [[key]]...). [[target]] = jis element par asli click hua; [[currentTarget]] = jis par tumhara handler laga hai.`}],
  recap:`Events camelCase me, value function ka reference ([[handler]], [[handler()]] nahi). Argument ho to arrow; [[e]] SyntheticEvent hai; click ke liye asli [[button]]; window events [[useEffect]] me.`,
  can:[`Click, input aur form events sahi tarah laga sakte ho (reference vs call ka bug kabhi nahi karoge).`, `[[target]]/[[currentTarget]], [[preventDefault]] aur SyntheticEvent ko dost ko samjha sakte ho.`]},

{ i:10, slug:'css-in-react', icon:'palette', title:'CSS in React — CSS Modules, plain CSS, Tailwind, styled-components',
  hook:`**Hostel** ka mahaul socho. Ek **common almari** hai jisme sabke kapde mile-jule hain — kisi ne apni kameez ko \"blue shirt\" naam diya, doosre ne bhi \"blue shirt\" — ab kiski kaunsi? Jhagda! Ab socho **har kamre ka apna locker** hai, us par kamre ka number likha — koi mix-up nahi. **Plain CSS common almari hai** (sab classes **global**, naam takra sakte hain), aur **CSS Modules apna locker** (class ka naam **sirf us component ke liye**). React me styling ke kai raaste hain — plain CSS, CSS Modules, Tailwind, styled-components. Har ka apna fayda-nuksaan hai. Is page me tum chaaron seekhoge aur samjhoge ki **kaun, kab.**`,
  points:[
    `**Sabse pehle baat:** React me style lagane ka asli tareeka wahi hai jo tumne CSS chapter me seekha — **class** lagao aur CSS likho. Bas JSX me [[class]] nahi, **[[className]]** likhte hain. Neeche ke chaar tareeke bas ye batate hain ki CSS **kahan likhi jaaye aur naam kaise sambhale jaayein.**`,
    `**1) Plain CSS:** ek [[.css]] file banao aur component me [[import \"./Card.css\";]] karo. Vite use page me jod deta hai. **Dhyan:** ye CSS **global** hai — [[.title]] class do alag files me hai to **dono sab par lagti hain** (naam takrate hain). Chhote project, **global styles, reset aur CSS variables** ke liye theek; bade app me naming discipline (BEM) chahiye ([[css-architecture]] topic yaad karo).`,
    `**2) Inline style:** [[style={{ width: percent + \"%\", backgroundColor: color }}]]. **Kab:** jab value **data se dynamic** ho (progress bar ki chaudai, user ka chuna hua rang). **Seemaayein:** [[:hover]], [[:focus]], media query **nahi** likh sakte. Isliye saari styling ke liye mat lo. Dynamic value ko CSS tak pahunchane ka sundar tareeka: [[style={{ \"--accent\": color }}]] aur CSS me [[var(--accent)]].`,
    `**3) CSS Modules (sabse safe, seekhne wale ke liye best):** file ka naam **[[Button.module.css]]**. Component me [[import styles from \"./Button.module.css\";]] aur [[className={styles.primary}]]. **Jaadu:** Vite har class ka naam **unique** bana deta hai (jaise [[_primary_x7k2a_1]]), isliye naam kabhi nahi takrate — **local scoping**. Class naam **camelCase** rakho ([[.primaryBtn]] → [[styles.primaryBtn]]). Hyphen wala ([[.btn-primary]]) ho to [[styles[\"btn-primary\"]]] likhna padta hai. Do classes jodni ho: [[[styles.btn, styles.large].join(\" \")]]; shart ke saath ho to [[clsx]] library ([[clsx(styles.btn, isActive && styles.active)]]).`,
    `**4) Tailwind CSS (utility-first):** CSS file kam, **classes seedhe JSX me**: [[className=\"flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white\"]]. **Vite me (Tailwind v4):** [[npm install tailwindcss @tailwindcss/vite]], [[vite.config.js]] me plugin, aur apni CSS me [[@import \"tailwindcss\";]] — **version ke hisaab se docs dekho (verify)**. **Fayda:** naam sochne ki zaroorat nahi, design consistent, tez. **Nuksaan:** lambi class strings, shuru me class-naam yaad karne padte hain; **repeat hone par component banao**, na ki [[@apply]] ka dher. (Tailwind ka alag topic: [[tailwind-css]].)`,
    `**5) styled-components (CSS-in-JS):** CSS **JavaScript ke andar**, ek component ki tarah: [[const Button = styled.button\`...\`]] — props se style badal sakte ho, scoping apne aap. **Dhyan:** ye **runtime** par style banata hai (browser me thoda kaam), SSR me extra setup, aur **styled-components ab maintenance mode me hai** (naye features nahi, sirf zaroori fixes — latest status verify karo). Isliye **naye project me aksar CSS Modules/Tailwind** chune jaate hain; par purane codebase me styled-components khoob milta hai, isliye parichay zaroori hai. Zero-runtime options bhi hain (vanilla-extract, Panda CSS).`,
    `**Dynamic classes (conditionally):** [[className={isActive ? \"tab active\" : \"tab\"}]]; zyada shartein ho to [[clsx]]. **Tailwind ka jaal:** class naam **jod kar mat banao** — [[\"bg-\" + color + \"-500\"]] Tailwind ko **dikhta hi nahi** (wo code me poora text dhoondhta hai), isliye wo class ban hi nahi paati. Poore naam likho: [[const tone = { ok: \"bg-green-500\", bad: \"bg-red-500\" }]].`,
    `**Theme / dark mode:** [[:root]] par **CSS variables** ([[--bg]], [[--text]]) rakho aur [[[data-theme=\"dark\"]]] par unhe badlo; React me sirf [[data-theme]] attribute badalna hai. Ye har approach ke saath chalta hai. ([[css-custom-properties]] topic.)`,
    `**Kaunsa lo:** **Seekhne ke liye / chhote app:** plain CSS (global/reset) + **CSS Modules** (components). **Tez design, team me:** Tailwind. **Purana project:** jo wo use karta hai wahi. **Sabse badi galti:** ek hi app me paanch tareeke ek saath mila dena. Ek-do chuno, aur sab ek hi tareeke se likho.`,
    `**Accessibility aur dhyan:** [[:focus-visible]] ki style **mat hatao** ([[outline: none]] bina badle ke galat hai). Animations me [[prefers-reduced-motion]] ka dhyan rakho. Rang ke contrast ka dhyan rakho. CSS file ka import order jahan bhi matter kare use component me saaf rakho.`],
  code:{demo:false, src:`/* ---------- Button.module.css ---------- */
.btn { padding: 10px 18px; border: 0; border-radius: 10px; font: inherit; cursor: pointer; }
.btn:focus-visible { outline: 3px solid #f4a942; outline-offset: 2px; }
.primary { background: #00805b; color: #fff; }
.danger  { background: #c01f1f; color: #fff; }
.disabled { opacity: .5; cursor: not-allowed; }

// ---------- Button.jsx ----------
import styles from "./Button.module.css";

function Button({ variant = "primary", disabled = false, children, ...rest }) {
  const cls = [styles.btn, styles[variant], disabled && styles.disabled]
    .filter(Boolean)          // false / undefined hata do
    .join(" ");
  return (
    <button type="button" className={cls} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
export default Button;
// DOM me class dikhegi jaise: "_btn_1x2ab _primary_9f3kz"  -> kabhi nahi takrati

// ---------- Inline style (dynamic value ke liye) ----------
// <div style={{ width: percent + "%" }} className={styles.bar} />

// ---------- Tailwind (Vite + Tailwind v4: docs dekho) ----------
// <button className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800">Save</button>

// ---------- styled-components (purane projects me milta hai) ----------
// import styled from "styled-components";
// const Btn = styled.button\`
//   padding: 10px 18px;
//   background: \${(p) => (p.$danger ? "#c01f1f" : "#00805b")};
// \`;`, note:`CSS Modules me [[styles.primary]] ek unique naam deta hai, isliye do components me [[.primary]] hone par bhi tussle nahi. Baaki tareeke bas dekhne ke liye comments me hain.`},
  mistakes:[
    `Plain global CSS me aam naam ([[.title]], [[.card]], [[.button]]) rakhna aur hairan hona ki doosre component ka style bigad gaya. Global CSS ke class naam **takrate hain.** **Ilaaj:** CSS Modules lo, ya BEM jaisa naam-niyam ([[card__title]]).`,
    `Class naam galat tareeke se banana: CSS Modules me [[styles.btn-primary]] likhna ([[btn - primary]] ka **minus** ban jaata hai, natija [[NaN]]) — camelCase lo ya [[styles[\"btn-primary\"]]]. Tailwind me [[\"bg-\" + color + \"-500\"]] jodna — Tailwind ko wo class dikhti hi nahi; **poore naam** likho.`],
  quiz:[
    {q:`CSS Modules class-naam ke takrao ko kaise rokta hai? Plain CSS me ye kyun hota hai?`, a:`Build ke waqt har class ka naam **unique (hash wala)** ban jaata hai ([[_primary_x7k2a_1]]), isliye alag files me same naam hone par bhi alag rehte hain (local scope). Plain CSS **global** hota hai — ek naam ki class sab elements par lagti hai.`},
    {q:`Inline [[style]] kab theek hai aur uski seemaayein kya hain?`, a:`Jab value **data se dynamic** ho (progress bar ki width, chuna hua rang). Seemaayein: [[:hover]]/[[:focus]] jaise pseudo-class aur media query nahi likh sakte. Isliye aam styling ke liye class (Modules/Tailwind) behtar hai.`}],
  recap:`Plain CSS = global (reset/variables), CSS Modules = component-local (seekhne ke liye best), Tailwind = utility classes, styled-components = CSS-in-JS (purane projects). Ek-do tareeke chuno, class naam poore likho, aur focus style mat hatao.`,
  can:[`Ek component ko CSS Modules se style kar sakte ho (conditional class ke saath).`, `Chaaron tareeko ke fayde/nuksaan bata kar apne project ke liye ek chun sakte ho.`]},

{ i:11, slug:'react-devtools', icon:'search', title:'React DevTools — component tree, props, state, hooks inspection',
  hook:`Jab tumhe chot lagti hai to doctor **X-ray** karta hai. Bahar se sirf **sooja hua haath** dikhta hai, X-ray me **haddi ka asli haal** dikhta hai. Browser ka normal DevTools ([[Elements]] tab) tumhe sirf **bahar ka HTML** dikhata hai — par React ka asli haal (kaunsa component, usko kaunse props mile, andar ki state kya hai) **wahan nahi dikhta.** **React DevTools React ka X-ray hai:** ye ek browser extension hai jo tumhare app ka **component tree**, har component ke **props, state aur hooks** dikha deta hai — aur tum unhe **live badal ke** dekh bhi sakte ho. Bug dhoondhne ka sabse tez dost. Aaj hi install karo.`,
  points:[
    `**Kya hai aur kaise install:** React team ka banaya **browser extension** (Chrome, Firefox, Edge). Browser ke extension store me **\"React Developer Tools\"** dhoondho aur add karo. Jab ek React site khuli ho to extension ka icon **rangeen** hota hai (dev build) ya halka/alag (production build). Agar icon par kuch na dikhe to site React nahi hai ya production me hai.`,
    `**Kholna:** [[F12]] ya [[Ctrl+Shift+I]] (Mac par [[Cmd+Option+I]]) se DevTools kholo. Do **naye tabs** dikhenge: **Components** aur **Profiler**. (Agar na dikhe to tab-bar ke [[>>]] me dekho, ya page reload karo.)`,
    `**Components tab — component tree:** left side me tumhare **components ka ped** ([[App]] → [[Header]] → [[Card]] ...) dikhta hai — HTML tags ka nahi, **tumhare components** ka. Kisi par click karo to right side me uski poori jaankari aati hai: **props**, **hooks**, **rendered by** (kiske andar bana), aur **source** (kaunsi file). Upar [[search]] box me naam likh kar component dhoondh sakte ho.`,
    `**Page se seedha chuno:** upar-baayen kone ka **arrow/pointer icon** dabao aur page par kisi bhi UI ke tukde par click karo — DevTools turant **us element ka component** chun leta hai. \"Ye button kaunse component se bana?\" ka sabse tez jawab.`,
    `**Props aur state live badlo:** right side me kisi **prop ya state value** par click karke use badal do (true/false toggle ho jaata hai, text/number type kar sakte ho). Page **turant** badal jaata hai. Isse bina code badle dekh sakte ho ki \"agar [[loading]] true ho to UI kaisi dikhegi.\" **Dhyan:** ye badlav **sirf abhi ke liye** hai — refresh karte hi chale jaate hain, aur code me kuch nahi badla.`,
    `**Hooks ki jaanch:** right side me [[State]], [[Ref]], [[Memo]], [[Context]] jaise hooks apni **current values** ke saath dikhte hain (custom hooks ke andar ke hooks bhi nested dikhte hain). Agle chapter me jab [[useState]], [[useEffect]] seekhoge to yahi tab tumhara roz ka saathi hoga.`,
    `**Console se jodna:** kisi component ko chuno aur console me **[[$r]]** likho — chuna hua component console me mil jaata hai ([[$r.props]] jaisa; version ke hisaab se thoda alag ho sakta hai). Component par **right-click** karke \"Log component data to console\" jaise options bhi milte hain. **\"Highlight updates\":** settings (gear icon) me \"Highlight updates when components render\" chalu karo — jab bhi koi component dobara render hoga, uske aas-paas **rangeen dabba chamakta** hai. Faltu re-render pakadne ka aasaan tareeka.`,
    `**Profiler tab (parichay):** **Record** (gol button) dabao, app me kuch karo, **Stop** karo — flamegraph/ranked chart batata hai ki **kaunsa component kitna time** liya aur **kitni baar render** hua. Settings me \"Record why each component rendered\" chalu karo to wajah bhi dikhti hai. (Performance ka poora topic aage ke chapter me.)`,
    `**Roz ke debugging nuskhe:** (1) **UI galat dikha?** component ke **props** dekho — galti parent me hai ya child me? (2) **State update nahi hui?** Hooks me value dekho. (3) **Bahut re-render?** Highlight updates chalao. (4) **List ka warning?** Components tab me item ki [[key]] dekho. (5) **\"Rendered by\"** se pata karo kiska bachcha hai.`,
    `**Seemaayein:** DevTools sirf **React ka ped** dikhata hai — CSS ke liye **Elements** tab, network ke liye **Network** tab, aur [[console.log]] ab bhi kaam ka hai. Production site par component naam chhote (minified) ho sakte hain aur kam jaankari milti hai. Dev server me [[StrictMode]] ki wajah se components do baar render dikh sakte hain — normal hai. Safari ya dusre environment ke liye alag [[react-devtools]] standalone app hai (verify karo).`],
  code:{demo:false, src:`// Ye component DevTools me kaise dikhega, dekho:
function Counter({ label, step }) {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount(count + step)}>
      {label}: {count}
    </button>
  );
}
// function App() { return <main><Counter label="Likes" step={1} /></main>; }

// ------ React DevTools -> Components tab ------
//   App
//    └─ Counter                       <- ispar click karo
//         props:
//           label: "Likes"
//           step: 1
//         hooks:
//           State: 0                   <- ispar click karke 100 likh do, page badal jayega
//
// ------ Console me ------
//   $r.props          // { label: "Likes", step: 1 }  (chuna hua component)
//
// ------ Settings (gear) me ------
//   "Highlight updates when components render"   // re-render par dabba chamakta hai`, note:`DevTools tumhare **component tree** ko dikhata hai, HTML ko nahi. Value badal ke sirf dekhne ke liye hai — code me kuch nahi badalta.`},
  mistakes:[
    `Elements tab me React ki state/props dhoondhna. Wahan sirf HTML/CSS dikhta hai. Props/state/hooks ke liye **Components tab** kholo. Aur agar tab dikhe hi na, to check karo ki extension laga hai aur site **React hai** (production build me kam jaankari milti hai).`,
    `DevTools me value badal kar sochna ki code theek ho gaya (ya bug \"fix\" ho gaya). Wo badlav sirf **abhi ke liye** hain — refresh par ud jaate hain. DevTools me **pata karo** kya galat hai, phir **code** me theek karo.`],
  quiz:[
    {q:`React DevTools install karne par kaun se do naye tabs aate hain, aur har ka kaam kya hai?`, a:`**Components** — component tree dekhna aur props/state/hooks inspect + live edit karna. **Profiler** — record karke dekhna ki kaunsa component kitna time aur kitni baar render hua.`},
    {q:`Kaise pata karoge ki koi component bina zaroorat baar-baar re-render ho raha hai?`, a:`DevTools settings me **\"Highlight updates when components render\"** chalu karo (re-render par rangeen dabba chamakta hai), ya **Profiler** me record karke \"why did this render\" dekho.`}],
  recap:`React DevTools = React ka X-ray. Components tab me ped, props, state, hooks dekho/badlo; Profiler me render ka time; $r aur \"Highlight updates\" se debug.`,
  can:[`React DevTools install karke apne component ke props/state dekh aur live badal sakte ho.`, `Bug aane par sahi tarah decide kar sakte ho ki Components tab, Elements tab ya Profiler me kya dekhna hai.`]},

{ i:12, slug:'build-five-standalone-components', icon:'tool', title:'Build: 5 standalone components — Button, Badge, Card, Avatar, Modal',
  hook:`Puja ki thali me **diya, roli, chawal, agarbatti, aarti** — har cheez **alag aur taiyar** hoti hai, aur kisi bhi thali me lag jaati hai. Ek ka doosre par nirbhar rehna zaroori nahi. **Aaj hum UI ki aisi hi paanch \"puja ki cheezein\" banayenge:** **Button, Badge, Card, Avatar, Modal** — har ek **standalone** (apne aap me poora), kahin bhi, kisi bhi project me lagane layak. Is chhote project me tumhare **pichhle saare topics ek saath kaam aayenge**: components, props, [[children]], conditional rendering, events, CSS Modules, aur accessibility. Ye har React developer ke portfolio ki neev hai, aur interview me \"reusable component kaise banate ho?\" ka seedha jawab. Pehle plan banate hain, phir code.`,
  points:[
    `**Kya banana hai:** paanch components — **Button** (variants, disabled, click), **Badge** (rang ke saath chhota label), **Card** (title + content + footer), **Avatar** (photo ya naam ke initials), **Modal** (khulne-band hone wala popup). **\"Standalone\"** matlab: har ek apne aap me poora; app ke kisi khaas data par nirbhar nahi; **props se** poori tarah chalta hai.`,
    `**Pehle API (props ka contract) socho:** code likhne se pehle tay karo ki har component ko kya milega. **Button:** [[variant]] (primary/secondary/danger), [[disabled]], [[type]] (default [[\"button\"]]), [[onClick]], [[children]], [[...rest]]. **Badge:** [[tone]] (info/success/warning/danger), [[children]]. **Card:** [[title]], [[footer]] (optional), [[children]]. **Avatar:** [[src]], [[name]], [[size]]. **Modal:** [[open]], [[title]], [[onClose]], [[children]]. Naam saaf rakho; zyada props mat do.`,
    `**Folder aur setup:** [[npm create vite@latest ui-kit]] (React, JavaScript). [[src/components/]] me har component ka apna folder: [[Button/Button.jsx]] + [[Button/Button.module.css]]. Ek [[App.jsx]] me **playground** banao jahan paancho dikhe (jaise ek chhota showcase page). CSS **Modules** lo taaki naam na takrayein.`,
    `**1) Button:** asli [[<button>]] use karo. **[[type=\"button\"]] default** rakho (warna form ke andar click par form submit ho jaata hai). Variants **CSS Module classes** se ([[styles.primary]], [[styles.danger]]). [[disabled]] do. Baaki saari props [[...rest]] se asli button ko pass karo ([[onClick]], [[aria-label]]). **Accessibility:** [[:focus-visible]] style rakho, chhoone layak size (kam se kam ~44px).`,
    `**2) Badge:** ek chhota [[<span>]] jis par [[tone]] ki class. **Dhyan:** sirf **rang par bharosa mat karo** — text me bhi kuch likho (\"Paid\", \"Pending\"). Rang aur background ka **contrast** theek rakho.`,
    `**3) Card:** [[<article>]] + andar heading + [[children]] + optional footer. **Optional footer** ke liye conditional rendering: [[{footer && <footer>{footer}</footer>}]] (footer ek JSX ho sakta hai — prop me JSX bhej sakte ho). Heading ka level app ke hisaab se sahi ho (zaroorat par [[headingLevel]] prop).`,
    `**4) Avatar:** [[src]] ho to [[<img>]] (width/height do taaki layout na hile), na ho to **naam ke pehle akshar** (initials). Ek chhota helper [[getInitials(name)]] likho. **Alt text:** agar naam avatar ke paas likha hai to [[alt=\"\"]] (sajaavti); warna [[alt={name}]]. Size ke liye CSS variable ya class.`,
    `**5) Modal:** [[open]] false ho to [[return null]]. Warna ek **overlay** ([[div]]) aur uske andar **dialog panel**: [[role=\"dialog\"]], [[aria-modal=\"true\"]], [[aria-labelledby]] (title ka id). **Band karna:** (a) panel me ek **Close button** jis par [[autoFocus]] ho (focus andar chala jaaye), (b) overlay par [[onKeyDown]] se **Escape**, (c) overlay par click se band — par **sirf tab** jab click overlay par hi hua ([[e.target === e.currentTarget]]), warna panel ke andar click par bhi band ho jaata. Modal ka [[open]] **bahar se (parent se)** aata hai aur [[onClose]] upar jaata hai — \"props neeche, events upar.\"`,
    `**Modal ki seemaayein (jo aage seekhoge):** poora **focus trap** (Tab dabane par focus modal ke andar hi ghume), page ka scroll lock, aur modal ko **Portal** se [[body]] me render karna — ye sab \"React Patterns\" chapter ke **Portal** topic me. Ek aur raasta: native **[[<dialog>]]** element ([[showModal()]] se). Abhi ke liye upar wala simple, samajhne layak version banao.`,
    `**Kya-kya sahi karna hai (checklist):** (a) naam **PascalCase**, ek file me ek component. (b) props **destructure**, defaults ke saath. (c) **[[...rest]]** se extra props asli tag ko. (d) **semantic tags** ([[button]], [[article]], [[img alt]]). (e) props **kabhi badle nahi.** (f) styles **CSS Modules** me, hard-coded text kam. (g) **keyboard** se sab chale (Tab, Enter/Space, Escape). (h) har component **akele** chalta ho — ek-doosre par nirbhar nahi.`,
    `**Test aur bonus:** DevTools me har component ke props **live badal** kar dekho ([[disabled]], [[tone]], [[open]]). **Bonus:** Button me [[loading]] state, Avatar me image error par initials ([[onError]] + state), Card me [[as]] prop, Modal me [[size]], sabko [[index.js]] se ek jagah se export karna.`,
    `**Interview me zubani jawab:** \"Main pehle component ka **props contract** tay karta hoon. Asli HTML element use karta hoon (button, article), [[...rest]] se extra props aage bhejta hoon, aur defaults destructuring me deta hoon. Modal ka [[open]] parent se aata hai aur [[onClose]] upar jaata hai. Styles CSS Modules se scope karta hoon, aur keyboard/accessibility (focus, alt, Escape) ka dhyan rakhta hoon.\" Ye jawab batata hai ki tum **reusable aur accessible** component banana jaante ho.`],
  code:{demo:false, src:`// src/components/Button/Button.jsx
import styles from "./Button.module.css";
export function Button({ variant = "primary", disabled = false, type = "button", children, ...rest }) {
  const cls = [styles.btn, styles[variant], disabled && styles.disabled].filter(Boolean).join(" ");
  return <button type={type} className={cls} disabled={disabled} {...rest}>{children}</button>;
}

// Badge.jsx
export function Badge({ tone = "info", children }) {
  return <span className={[styles.badge, styles[tone]].join(" ")}>{children}</span>;
}

// Card.jsx
export function Card({ title, footer, children }) {
  return (
    <article className={styles.card}>
      <h3>{title}</h3>
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </article>
  );
}

// Avatar.jsx
function getInitials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}
export function Avatar({ src, name = "", size = 40 }) {
  const box = { width: size, height: size };
  if (src) return <img className={styles.avatar} style={box} src={src} alt={name} width={size} height={size} />;
  return <span className={styles.avatar} style={box} role="img" aria-label={name}>{getInitials(name)}</span>;
}

// Modal.jsx (open parent se, onClose upar)
export function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div
      className={styles.overlay}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}   // sirf overlay par click
    >
      <div className={styles.panel} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{title}</h2>
        {children}
        <Button onClick={onClose} autoFocus>Band karo</Button>
      </div>
    </div>
  );
}

// App.jsx (playground)
import { useState } from "react";
function App() {
  const [open, setOpen] = useState(false);       // state ki detail agle chapter me
  return (
    <main>
      <Button onClick={() => setOpen(true)}>Modal kholo</Button>
      <Badge tone="success">Paid</Badge>
      <Avatar name="Riya Sharma" />
      <Card title="Chai" footer={<Badge>Garam</Badge>}>Adrak wali.</Card>
      <Modal open={open} title="Namaste" onClose={() => setOpen(false)}>Ye ek popup hai.</Modal>
    </main>
  );
}`, note:`Ek file me dikhane ke liye saare components saath rakhe hain — asli project me **har component alag file/folder** me hoga. [[Modal]] ke [[autoFocus]] wale Button me [[...rest]] ke through [[autoFocus]] asli [[button]] tak jaata hai.`},
  mistakes:[
    `Button me [[type]] na dena. Form ke andar bina [[type]] ka [[<button>]] **submit button** ban jaata hai aur click par form bhej deta hai. Reusable Button me **[[type=\"button\"]] default** rakho aur zaroorat par [[type=\"submit\"]] bahar se do.`,
    `Modal ke overlay par seedha [[onClick={onClose}]] lagana. Panel ke andar click karne par bhi event **upar overlay tak bubble** hota hai aur modal band ho jaata hai. Check lagao: [[e.target === e.currentTarget]] (click overlay par hi hua), ya panel par [[stopPropagation]].`],
  quiz:[
    {q:`Reusable component banane se pehle \"props contract\" kyun sochte hain? Modal ka API kaisa rakha?`, a:`Taaki component **akele chale**, aur use karne wale ko saaf pata ho ki kya dena hai. Modal: [[open]] aur [[title]] **parent se (props neeche)**, aur [[onClose]] function prop (event upar). Modal khud nahi tay karta ki wo khula hai ya band — parent karta hai.`},
    {q:`Avatar me [[alt]] kaise tay karoge? Image na ho to kya karoge?`, a:`Naam avatar ke paas likha ho to [[alt=\"\"]] (sajaavti, repeat nahi); warna [[alt={name}]]. Image na ho to **naam ke initials** dikhao ([[role=\"img\"]] + [[aria-label]] ke saath).`}],
  recap:`Paanch standalone components: Button, Badge, Card, Avatar, Modal — props contract pehle, semantic HTML, [[...rest]], CSS Modules, aur keyboard/accessibility. Modal ka [[open]] parent se, [[onClose]] upar.`,
  can:[`Paanch reusable, accessible components ek playground me bana kar dikha sakte ho.`, `\"Reusable component kaise banate ho?\" ka zubani jawab (contract, semantic tag, rest, scoped CSS, a11y) de sakte ho.`]},
];
