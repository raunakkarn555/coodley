// Stage 1.5 · Chapter c1-5-1 (React Fundamentals) · topics 0-3
module.exports = [
{ i:0, slug:'why-react', icon:'zap', title:'Why React — virtual DOM, reconciliation algorithm, declarative vs imperative',
  hook:`Maan lo tum auto me baithe ho. **Ek tareeka:** tum driver ko har mod batate ho — \"seedha chalo, phir left, phir right, phir signal par ruko.\" Ek bhi mod bhoole to galat jagah pahunch gaye. **Doosra tareeka:** tum bas bolte ho — \"**mujhe India Gate jaana hai**\" — aur rasta driver dhoondhta hai. Pehla tareeka **imperative** hai (kaise karna hai), doosra **declarative** (kya chahiye). Pichhle chapter me tumne to-do app **seedhe DOM se** banaya: har badlav par khud [[createElement]], [[append]], [[remove]] likha. App chhota tha to chal gaya; bada hua to \"data badla par screen update karna bhool gaye\" wale bug aane lagte hain. **React** wo driver hai jo bolta hai: \"tum bas batao ki data ke hisaab se screen **kaisi dikhni chahiye** — baaki mera kaam.\" Is page ke ant tak tum jaanoge: React kyun bana, virtual DOM kya hai (aur kya nahi), aur React screen ko kaise update karta hai.`,
  points:[
    `**React kya hai:** user interface (UI — jo screen par dikhta hai) banane ki ek **JavaScript library**. Meta (Facebook) ne 2013 me open-source ki. **Library hai, framework nahi:** React sirf UI sambhalta hai. Page badalna (routing), server se data lana, form validation — ye sab alag libraries se aate hain (agle topics me). Isliye React ko seekhna ek-ek tukde me hota hai — ghabrao mat.`,
    `**Problem jo React hal karta hai:** jab data aur screen dono manually sync karne pade (to-do app yaad karo: array badla, phir [[render()]] chalaya). App me 50 jagah data badalta ho to 50 jagah screen update likhni padegi, aur ek jagah bhoolne se **data kuch aur, screen kuch aur** dikhta hai. React ye \"sync\" ka kaam apne upar le leta hai.`,
    `**Imperative vs Declarative (sabse badi soch):** **Imperative** = \"kaise\" step-by-step likho ([[document.createElement]], [[textContent = ...]], [[classList.add]]). **Declarative** = \"kya\" likho — **is data par screen aisi dikhni chahiye** — aur step React nikalta hai. Ek line me: **UI = function(data)**. Data badlo, screen apne aap naye data se bana di jaati hai.`,
    `**Component — UI ko tukdon me todna:** pura page ek bada tukda nahi; **Navbar, Card, Button, Footer** jaise chhote, alag-alag tukde (components). Ek baar banao, kahin bhi baar-baar lagao (mithai ke sanche ki tarah). Har tukda apna kaam jaanta hai, isliye bada app bhi samajh me rehta hai. Component ki detail agle topics me.`,
    `**Virtual DOM kya hai:** asli DOM (browser ka page ka tree) bhaari cheez hai — usme hazaaron properties hoti hain. React ek **halka JavaScript object-tree** banata hai jo sirf batata hai \"UI kaisi dikhni chahiye\" (jaise ek **naksha / blueprint**). Ye naksha asli screen nahi hai, bas **vivaran (description)** hai. Har baar data badalne par React **naya naksha** banata hai.`,
    `**Reconciliation (purana-naya milana):** React purane naksha aur naye naksha ko **compare** karta hai (diffing) aur dekhta hai ki **kya badla**. Phir asli DOM me **sirf utna hi** badalta hai. Jaise ghar ki marammat me poora ghar tod ke dobara nahi banate — sirf ek kamre ki tile badalte ho. Niyam (heuristics) simple hain: (a) **element ka type alag** (div → span, ya ek component → doosra) to purana poora hatao, naya banao (andar ki state bhi jaati hai). (b) **type same** to wahi DOM node rakho, bas badli hui attributes/text update karo. (c) **list me [[key]]** se pehchano ki kaunsa item wahi hai. Ye niyam diffing ko tez rakhte hain.`,
    `**Myth todo: \"Virtual DOM isliye tez hai\" — ye adhi sachchai hai.** Virtual DOM asli DOM se tez **nahi** hota. Fayda ye hai: tum **bina soche** poora UI \"dobara likh\" sakte ho, aur React **sirf zaroori badlav** DOM me lagata hai — to ye **aaraamdeh aur kaafi tez** hota hai. Haath se bahut soch-samajh kar likha vanilla JS kabhi-kabhi aur tez ho sakta hai. React ki asli taaqat **sochne me aasaani aur bade app me bug kam** hai, na ki sabse tez hona.`,
    `**Render vs Commit (do alag cheez):** **Render** = React tumhare component functions **chalata** hai aur naya naksha banata hai (sirf hisaab-kitaab, screen nahi chhoota). **Commit** = React compare karke asli DOM me badlav **lagata** hai. \"Component dobara render hua\" ka matlab sirf **function dobara chala** — ye zaroori nahi ki DOM bhi badla. Render tab hota hai jab **state badle**, **parent render ho**, ya context badle (aage ke topics).`,
    `**Fiber aur concurrent (sirf parichay):** React 16 me andar ka engine naya bana — **Fiber**. Isse React bada kaam **chhote tukdon me baant** kar beech me rok sakta hai (jaise user typing kar raha ho to pehle typing dikhao). React 18 se ye \"concurrent\" features ban gaye ([[useTransition]] wagairah — Hooks chapter). Abhi sirf itna yaad: React app ko **hang hone se bachane** ki koshish karta hai.`,
    `**Kab React lo, kab nahi:** **Lo** — bahut interactive app (dashboard, chat, shopping cart), bada team, jahan UI baar-baar badalti hai. **Mat lo** — simple static page, blog, landing page jahan interaction nahi; wahan plain HTML/CSS ya static-site tools kaafi hain. **Aur options:** Vue, Angular, Svelte, Solid (Svelte/Solid me virtual DOM nahi hota — compile-time trick) — sab ek hi problem alag tareeke se hal karte hain. Naye production app me React team khud ek **framework** (jaise Next.js) ya Vite ke saath router lene ko kehti hai — roadmap me aage aayega.`],
  code:{demo:false, src:`// ---------- IMPERATIVE (vanilla JS): har step tum batate ho ----------
// HTML: <button id="btn">Like</button> <p id="label">Likes: 0</p>
const btn = document.getElementById("btn");
const label = document.getElementById("label");
let count = 0;
btn.addEventListener("click", () => {
  count = count + 1;
  label.textContent = "Likes: " + count;   // DOM ko KHUD update kiya
});

// ---------- DECLARATIVE (React): batao screen kaisi dikhe ----------
import { useState } from "react";

function LikeButton() {
  const [count, setCount] = useState(0);   // count = component ki yaaddasht (state)
  return (
    <button onClick={() => setCount(count + 1)}>
      Likes: {count}
    </button>
  );
}
// Yahan document.getElementById / textContent kahin nahi.
// count badla -> React naya naksha banata hai -> sirf text badalta hai.`, note:`Dono ka kaam ek hai. Farak ye hai ki React me tum DOM ko **chhoote hi nahi** — sirf batate ho ki [[count]] ke hisaab se button par kya likha ho. ([[useState]] ki detail agle chapter me.)`},
  mistakes:[
    `Maan lena ki \"virtual DOM hamesha asli DOM se tez hota hai.\" Aisa nahi hai. React ka fayda **likhne aur sambhalne ki aasaani** hai, aur wo kaafi tez bhi hai. Bina zaroorat \"React tez hai\" ke bharose koi bhi bhaari kaam mat chhodo — slow lage to **measure** karo (Profiler, aage ke topics).`,
    `React ke andar bhi [[document.querySelector(...).textContent = ...]] se screen badalna. React ko is badlav ka pata hi nahi chalta, aur **agle render me tumhara badlav ud sakta hai** ya do jagah se tussle hota hai. React ke andar screen badalni ho to **state** badlo, DOM nahi (jab tak bahut zaroori na ho — ref wala topic aage).`],
  quiz:[
    {q:`Imperative aur declarative me farak ek udaharan ke saath batao.`, a:`**Imperative** = \"kaise\" — [[label.textContent = \"Likes: \" + count]] khud likhna. **Declarative** = \"kya\" — [[<button>Likes: {count}</button>]] likhna aur React ko update karne dena. Auto wale udaharan me: har mod batana vs seedha \"India Gate chalo\" bolna.`},
    {q:`Virtual DOM kya hai, aur reconciliation me agar element ka type badal jaye (div → span) to React kya karta hai?`, a:`Virtual DOM = UI ka halka JS-object **naksha**. Reconciliation = purane aur naye naksha ko milana. **Type badla** to React purana subtree (andar ki **state samet**) hata kar naya bana deta hai; **type same** to wahi DOM node rakh kar sirf badli hui cheezein update karta hai.`}],
  recap:`React ek UI library hai jisme tum declare karte ho ki data par screen kaisi dikhe; React naya virtual-DOM naksha banakar purane se compare karta hai aur asli DOM me sirf farak lagata hai.`,
  can:[`Imperative aur declarative ka farak dost ko auto ke udaharan se samjha sakte ho.`, `Virtual DOM, reconciliation aur render-vs-commit ko apne shabdon me bata sakte ho (aur \"virtual DOM tez hai\" wale myth ko sudhaar sakte ho).`]},

{ i:1, slug:'vite-react-setup', icon:'package', title:'Vite setup — npm create vite@latest, project structure, JSX config',
  hook:`Naya ghar banane se pehle plot chahiye, naksha chahiye, bijli-paani ki wiring chahiye — ye sab khud karoge to hafte lag jayenge. Ya ek **builder** se **ready-to-move flat** ki chaabi mil jaye to? **Vite** wo builder hai. Ek command chalate ho, aur 1 minute me tumhare paas **taiyar React project** hota hai — folders bane hue, server chalne ko taiyar, aur code badalte hi browser **turant** update. Pehle log **Create React App (CRA)** use karte the; wo ab **purana (deprecated)** ho chuka hai aur dheema tha — isliye aaj seekhne wale ke liye Vite hi sahi raasta hai. Is page me tum project banaoge, har file ka kaam samjhoge, aur ye bhi ki JSX kaise chalta hai.`,
  points:[
    `**Pehle kya chahiye:** **Node.js** (LTS version) — [[node -v]] aur [[npm -v]] terminal me chalao, version dikhna chahiye. Naye Vite ko naye Node chahiye (abhi Node 20.19+ ya 22.12+ jaisa — **verify karo vite.dev par**, version badalta rehta hai). Ek achha code editor (VS Code) rakho. Node ke bina [[npm]] nahi chalega.`,
    `**Project banana:** terminal me [[npm create vite@latest my-app]] chalao ([[my-app]] = tumhare project ka naam). Vite poochta hai: **framework** (React chuno), phir **variant** (JavaScript ya TypeScript; ek \"SWC\" wala option bhi hota hai — bas ek tez compiler). Ek hi line me bhi ho sakta hai: [[npm create vite@latest my-app -- --template react]]. Options ke naam versions ke saath thode badalte hain — **screen par jo likha ho wo padho**. Seekhte waqt **JavaScript** variant lo.`,
    `**Chalana:** [[cd my-app]] (folder me jao) → [[npm install]] (zaroori packages utaro — ek baar) → [[npm run dev]] (server chalu). Terminal me ek link aayega, aam taur par **[[http://localhost:5173]]** — browser me kholo. Ab [[src/App.jsx]] me kuch likho aur save karo — page **bina reload** ke badal jaata hai (isse **HMR / Fast Refresh** kehte hain; component ki state bhi bachi rehti hai).`,
    `**Folder structure (har file ka kaam):** **[[index.html]]** — project ke **root** par, isme ek khaali [[<div id=\"root\">]] aur ek [[<script type=\"module\" src=\"/src/main.jsx\">]] hota hai. Vite me **index.html hi entry hai**. **[[src/main.jsx]]** — React ko page se jodta hai. **[[src/App.jsx]]** — tumhara pehla component (yahin se shuru karo). **[[src/assets/]]** — images jo code se import hoti hain. **[[public/]]** — files jo **jaise-hai-waise** serve hoti hain (favicon, robots.txt). **[[package.json]]** — project ka parichay-patra: naam, scripts, dependencies. **[[vite.config.js]]** — Vite ki settings. **[[eslint.config.js]]** — code ki galtiyan pakadne wala. **[[node_modules/]]** — utare hue packages (bahut bada — **kabhi mat chhedo, git me mat daalo**).`,
    `**[[main.jsx]] andar se:** @@createRoot(document.getElementById(\"root\")).render(<StrictMode><App /></StrictMode>)@@. Matlab: \"page ke [[root]] div me React ka app lagao, aur shuruat [[App]] se karo.\" **[[StrictMode]]** sirf **development me** tumhare components ko **do baar** chala kar chhupe bug pakadta hai — isliye [[console.log]] kabhi do baar dikhe to ghabrao mat; production me ye nahi hota.`,
    `**Scripts ([[package.json]] me):** [[npm run dev]] — roz ka development server (HMR ke saath). [[npm run build]] — **production** ke liye chhota, tez bundle [[dist/]] folder me banata hai. [[npm run preview]] — banaye hue [[dist]] ko laptop par check karne ka server. [[npm run lint]] — ESLint se code ki jaanch. **Upload [[dist/]] hota hai, [[src/]] nahi.**`,
    `**JSX config — kuch karna nahi padta:** React template me [[@vitejs/plugin-react]] pehle se lagaa hota hai ([[vite.config.js]] me [[plugins: [react()]]]). Wahi JSX ko normal JS banata hai. Naye \"automatic runtime\" ki wajah se har file me [[import React from \"react\"]] **likhna nahi padta**. **Ek niyam:** JSX wali file ka naam **[[.jsx]]** (ya [[.tsx]]) rakho. Seedhe [[.js]] me JSX likha to parse error aa sakta hai.`,
    `**Dev vs production ka farak:** development me Vite files ko browser ke native **ES modules** ki tarah turant dikhata hai (isliye shuruat tez). [[build]] me sab files ko ek saath **jod-tod, chhota karke (bundle, minify)** deta hai (andar ka bundler version ke hisaab se badalta hai). Yahi bundling ka concept tumne Stage 1.4 ke Vite/Webpack topic me padha tha.`,
    `**Environment variables:** [[.env]] file me [[VITE_API_URL=https://...]] likho aur code me [[import.meta.env.VITE_API_URL]] se padho. **Sirf [[VITE_]] se shuru** hone wale variables browser tak pahunchte hain. **Dhyan:** browser me bheji hui har cheez user dekh sakta hai — isliye **secret key kabhi [[VITE_]] variable me mat rakho.**`],
  code:{demo:false, src:`# ---------- terminal ----------
node -v                          # Node chal raha hai? (version dikhna chahiye)
npm create vite@latest my-app    # framework: React, variant: JavaScript
cd my-app
npm install
npm run dev                      # http://localhost:5173

# ---------- folder ----------
# my-app/
#   index.html          <- entry (root par)
#   package.json
#   vite.config.js
#   public/             <- jaise-hai-waise files
#   src/
#     main.jsx          <- React ko page se jodta hai
#     App.jsx           <- tumhara pehla component
#     assets/

// ---------- src/main.jsx ----------
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// ---------- src/App.jsx ----------
function App() {
  return <h1>Namaste, React!</h1>;
}
export default App;`, note:`Itna hi chahiye — [[App.jsx]] me jo likhoge wahi screen par dikhega. [[index.html]] ke [[root]] div ko tum khud kabhi nahi chhedte.`},
  mistakes:[
    `[[index.html]] ko double-click karke seedha browser me kholna ([[file://...]]). React project is tarah nahi chalta — module scripts aur JSX ko **dev server** chahiye. Hamesha [[npm run dev]] chalao aur [[localhost]] wala link kholo.`,
    `JSX ko [[.js]] file me likhna, ya [[npm install]] bhool jaana (aur phir \"module not found\" par ghabrana). Rule: **JSX = [[.jsx]]**, aur naya project ya [[git clone]] ke baad sabse pehle **[[npm install]]**. Saath me [[node_modules]] ko kabhi git/zip me mat daalo — [[.gitignore]] me pehle se hota hai.`],
  quiz:[
    {q:`Naya React project banane aur chalane ke commands batao. Server aam taur par kis address par chalta hai?`, a:`[[npm create vite@latest my-app]] → [[cd my-app]] → [[npm install]] → [[npm run dev]]. Address aam taur par **[[http://localhost:5173]]** (terminal me jo link aaye wahi sahi).`},
    {q:`[[public/]] folder aur [[src/assets/]] me kya farak hai?`, a:`[[public/]] ki files **jaise-hai-waise** serve hoti hain (code se import nahi hoti, naam same rehta hai) — favicon, robots.txt. [[src/assets/]] ki files code me **import** hoti hain aur build me process hoti hain (naam me hash, optimization).`}],
  recap:`Vite = React project ka tez builder: [[npm create vite@latest]] → [[npm install]] → [[npm run dev]]. Entry [[index.html]] → [[main.jsx]] → [[App.jsx]]; JSX wali file [[.jsx]] me; upload [[dist/]] hota hai.`,
  can:[`Terminal se naya React + Vite project bana kar chala sakte ho aur browser me dekh sakte ho.`, `Har important file/folder ka kaam (index.html, main.jsx, App.jsx, public, package.json, dist) bata sakte ho.`]},

{ i:2, slug:'jsx', icon:'braces', title:'JSX — rules: single root (or Fragment), className, htmlFor, camelCase events, curly braces for JS',
  hook:`Tumne **sarkari form** bhara hoga — chhapa hua form, jisme **khaali jagah** hoti hain jahan tum apna naam, umar haath se bharte ho. **JSX bilkul wahi hai:** HTML jaisa dikhne wala chhapa hua dhaancha, aur jahan **[[{ }]]** (curly braces) lagao wahan **JavaScript ki value** bhar do. Shuru me lagta hai \"ye to HTML hai!\" — par **ye HTML nahi, JavaScript hai**, jo HTML jaisa dikhta hai. Isiliye HTML se thode alag **niyam** hain. Wo niyam ek baar pakke ho gaye to React ke 80% error khatam. Is page me har niyam **kyun** hai, ye bhi samjhoge.`,
  points:[
    `**JSX kya hai:** **J**ava**S**cript **X**ML — JavaScript ka ek **syntax extension**. HTML-jaise tags JS ke andar likhne ka tareeka. Browser JSX **samajhta hi nahi**; Vite/Babel use compile karke normal JS bana deta hai: [[<h1 className=\"t\">Hi</h1>]] → [[React.createElement(\"h1\", { className: \"t\" }, \"Hi\")]] (naye tareeke me [[_jsx(\"h1\", { className: \"t\", children: \"Hi\" })]]). Natija ek **plain JS object** (React element) hai — wahi \"naksha\" jo pichhle topic me padha.`,
    `**Niyam 1 — Ek hi root:** component ek function hai, aur function **ek hi value** return kar sakta hai. Isliye saare tags ko **ek parent** me lapeto — ya bina extra div ke **Fragment** [[<> ... </>]] me (agla topic). Do alag sibling tags bina wrapper ke return karoge to error aayega.`,
    `**Niyam 2 — [[className]] aur [[htmlFor]]:** HTML ke [[class]] aur [[for]] JavaScript ke **reserved words** hain, isliye JSX me [[className=\"card\"]] aur [[<label htmlFor=\"email\">]] likhte ho. (Galat likha to React console me warning deta hai.)`,
    `**Niyam 3 — camelCase attributes aur events:** [[onclick]] → **[[onClick]]**, [[onchange]] → **[[onChange]]**, [[tabindex]] → **[[tabIndex]]**, [[readonly]] → **[[readOnly]]**, [[maxlength]] → **[[maxLength]]**, [[autofocus]] → **[[autoFocus]]**, SVG me [[stroke-width]] → **[[strokeWidth]]**. **Apwaad:** [[aria-*]] aur [[data-*]] attributes **kebab-case hi rehte** hain ([[aria-label]], [[data-id]]) — accessibility attributes waise hi likhne hain.`,
    `**Niyam 4 — har tag band karo:** HTML me [[<br>]], [[<img>]], [[<input>]] bina band kiye chal jaate hain; JSX me **[[<br />]], [[<img src=\"...\" alt=\"...\" />]], [[<input />]]** likhna zaroori hai. Jo tag band nahi hoga wo compile error dega. Aur [[img]] par **[[alt]] likhna mat bhoolo** (screen reader ke liye).`,
    `**Niyam 5 — curly braces = JS ki khidki:** [[{ }]] ke andar **expression** (jo ek value de) likh sakte ho: variable [[{name}]], calculation [[{a + b}]], function call [[{getYear()}]], ternary [[{ok ? \"Haan\" : \"Nahi\"}]], [[{items.map(...)}]]. **Statements** ([[if]], [[for]], [[switch]]) [[{ }]] ke andar **nahi** chalte — unhe [[return]] se **pehle** likho aur result variable me rakh ke dikhao. Braces **do jagah** lagte hain: tag ke andar content me ([[<p>{name}</p>]]) aur attribute ki value me ([[src={url}]]). **Tag ke naam** me nahi.`,
    `**Style do braces me:** [[style={{ color: \"red\", fontSize: 18 }}]]. **Bahar wala brace** = \"yahan JS aa raha hai\", **andar wala brace** = ek **object**. Property naam **camelCase** ([[fontSize]], [[backgroundColor]]). Number do to React [[px]] laga deta hai. Zyada styling ke liye [[className]] behtar hai (CSS topic aage).`,
    `**Kya screen par aata hai, kya nahi:** **string aur number** dikhte hain. **[[true]], [[false]], [[null]], [[undefined]]** kuch **nahi** dikhate (isi par conditional rendering bani hai). **Array** (renderable cheezon ka) dikh jaata hai. **Plain object** [[{ a: 1 }]] seedha daloge to error: \"Objects are not valid as a React child.\" Number [[0]] **\"0\"** ban kar dikhta hai — isse aage ke topic me galti hoti hai.`,
    `**Safety aur naming:** [[{ }]] se aayi har string React **apne aap escape** karta hai (HTML tag ki tarah nahi chalta) — isliye **XSS se bachat default hai**. Sirf [[dangerouslySetInnerHTML]] jaisa naam batata hai ki wo khatarnak hai — jab tak bahut zaroori na ho mat lo. **Naam ka niyam:** tumhare component ka naam **Capital letter** se ([[<Card />]]); chhote letter ([[<card />]]) ko React HTML tag samajhta hai. **Comments:** [[{/* ye comment hai */}]].`],
  code:{demo:false, src:`// Ek component jo JSX ke saare niyam dikhata hai
function ProfileCard() {
  const name = "Riya";
  const city = "Jaipur";
  const skills = ["HTML", "CSS", "React"];
  const inputId = "city-input";

  return (
    // Niyam 1: ek hi root (yahan <section>)
    <section className="card" style={{ padding: 16, backgroundColor: "#f4f4f4" }}>
      {/* comment aise likhte hain */}
      <h2>Namaste, {name}!</h2>
      <p>Shehar: {city.toUpperCase()}</p>
      <img src="/riya.png" alt="Riya ki photo" />

      <label htmlFor={inputId}>Shehar badlo</label>
      <input id={inputId} type="text" maxLength={20} readOnly />

      <ul>
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <button onClick={() => alert("Hi " + name)} aria-label="Salaam bolo">
        Salaam
      </button>
    </section>
  );
}
export default ProfileCard;

// Compile hone ke baad (roughly): React.createElement("section", { className: "card" ... }, ...)`, note:`Dekho: [[className]], [[htmlFor]], [[maxLength]], [[onClick]] camelCase me; [[img]] aur [[input]] band hue; [[{name}]] aur [[{skills.map(...)}]] JS ki khidkiyan; [[aria-label]] kebab-case me.`},
  mistakes:[
    `HTML wali aadat: [[class=\"x\"]], [[for=\"id\"]], [[onclick=\"...\"]] likhna, ya [[<img>]] / [[<input>]] / [[<br>]] ko band na karna. JSX me **[[className]], [[htmlFor]], [[onClick]]** aur **self-closing [[<img />]]** likho. Console ki warning ko padho — wo saaf bata deti hai (\"Did you mean className?\").`,
    `[[{ }]] ke andar [[if]] ya [[for]] likhna, ya seedha **object** dikhana ([[{user}]] jab [[user]] ek object ho). [[{ }]] me sirf **expression** chalta hai. Condition ke liye ternary [[? :]] ya [[&&]] lo; list ke liye [[.map()]]; object ka dikhna ho to uski **ek field** ([[{user.name}]]) do.`],
  quiz:[
    {q:`JSX browser me kaise chalta hai? [[<h1 className=\"a\">Hi</h1>]] compile hone par kya banta hai?`, a:`Browser JSX nahi samajhta; **Vite/Babel** use normal JS me badalta hai: [[React.createElement(\"h1\", { className: \"a\" }, \"Hi\")]] (ya naya [[_jsx(...)]]). Natija ek plain JS object (React element) hai.`},
    {q:`[[style={{ color: \"red\" }}]] me do curly braces kyun?`, a:`**Bahar wala** brace JSX ko batata hai ki ab JavaScript aa raha hai; **andar wala** brace ek JS **object** hai ([[{ color: \"red\" }]]). Do alag matlab, isliye do braces.`}],
  recap:`JSX = JavaScript jo HTML jaisa dikhta hai. Niyam: ek root, [[className]]/[[htmlFor]], camelCase events/attributes, har tag band, aur [[{ }]] me sirf expression.`,
  can:[`JSX likhte waqt HTML se hone wali common galtiyan ([[class]], [[onclick]], unclosed tag) khud pakad sakte ho.`, `JSX kaise [[createElement]] / [[_jsx]] me badalta hai, aur [[{ }]] me kya jaa sakta hai aur kya nahi — dost ko samjha sakte ho.`]},

{ i:3, slug:'react-fragment', icon:'box', title:'React.Fragment — <> </> shorthand — avoid wrapper divs',
  hook:`Tumne shaadi me **tiffin carrier** dekha hoga — teen dabbe ek saath utha ke le jaate ho. Ab socho tumhe teen alag dabbe ek saath le jaane hain, par haath me sirf ek cheez pakad sakte ho. Tum ek **rubber band** se teeno ko baandh lete ho. **Rubber band khud khaane ka hissa nahi hai** — wo bas dabbe ek saath rakhne ke liye hai. **React Fragment wahi rubber band hai:** ek component se kai tags ek saath return karne ka tareeka, **bina DOM me ek bhi extra tag banaye.** Warna log har jagah faltu [[<div>]] daalte hain, aur page \"div ka jungle\" ban jaata hai.`,
  points:[
    `**Problem kya hai:** ek component **sirf ek** root return kar sakta hai. Do tags ek saath dene ho (jaise ek [[<h1>]] aur ek [[<p>]]) to log unhe ek [[<div>]] me lapet dete hain. Par ye extra [[div]] **asli DOM me jaa baithta** hai — kabhi bekaar, aur kabhi **nuksaan-deh**.`,
    `**Fragment ka tareeka:** **[[<React.Fragment> ... </React.Fragment>]]** ya uska chhota rup **[[<> ... </>]]**. Dono me jo bhi bachche (children) ho, wo **seedha parent me** lagte hain — Fragment ke liye DOM me **koi element nahi** banta. Bilkul rubber band jaisa.`,
    `**Import kaise:** chhote rup [[<> </>]] ke liye **kuch import nahi** chahiye. Lamba rup chahiye to [[import { Fragment } from \"react\"]] karo aur [[<Fragment>]] likho. (Naye tooling me [[<>]] har jagah chalta hai; purane setup me chalta na ho to Babel/tooling ka version dekho.)`,
    `**Kab zaroori hai (asli udaharan):** (1) **Table me:** [[<tr>]] ke andar sirf [[<td>]]/[[<th>]] hone chahiye; ek component [[<td>]]-[[<td>]] return kare aur tum use [[div]] me lapeto to **HTML hi galat** ban jaata hai. (2) **[[<ul>]]/[[<ol>]]** ke seedhe bachche sirf [[<li>]] hone chahiye — beech me [[div]] dena invalid hai. (3) **Flexbox/Grid:** parent ke **seedhe bachche** hi flex-item/grid-item bante hain; extra [[div]] ho to layout toot jaata hai. (4) Ek component se ek heading + ek paragraph (bina wrapper ke) dena ho.`,
    `**Key ke saath Fragment:** list me har item ke andar **kai** tags ho (jaise [[<dt>]] + [[<dd>]]) to [[map]] me **[[<Fragment key={item.id}>]]** likhna padta hai. **Chhota rup [[<> </>]] [[key]] ya koi bhi attribute nahi le sakta.** (Key ka poora kaam list-rendering topic me.)`,
    `**Kab Fragment NAHI, asli tag lo:** agar tumhe wrapper ko **styling** deni hai, uspar **event**/[[ref]] lagana hai, ya wo **semantic** hai (jaise [[<section>]], [[<nav>]], [[<ul>]]) to **asli tag** lo. Faltu [[div]] ki jagah Fragment lo; par jahan wrapper ka **matlab** hai wahan semantic tag lo (accessibility ke liye behtar).`,
    `**Ek Fragment kafi hai:** agar tumhare paas pehle se **ek hi root** ([[<section>]] jaisa) hai to uske upar Fragment lagane ki zaroorat nahi. Aur Fragment ke andar Fragment (nested) ki bhi aam taur par zaroorat nahi padti.`,
    `**Purana tareeka — array return karna:** [[return [<h1 key=\"a\"/>, <p key=\"b\"/>]]] bhi chalta hai, par har item par **key** lagani padti hai aur padhne me ajeeb hai. **Fragment behtar hai** — saaf aur bina key ke.`],
  code:{demo:false, src:`// Ek component jo do <td> return karta hai (Fragment ke bina HTML galat hota)
function NameCells({ first, last }) {
  return (
    <>
      <td>{first}</td>
      <td>{last}</td>
    </>
  );
}

function Row() {
  return (
    <tr>
      <NameCells first="Aman" last="Verma" />   {/* DOM: <tr><td/><td/></tr> */}
    </tr>
  );
}

// Key chahiye? Lamba rup <Fragment key=...> lo (chhote <> me key nahi lag sakti)
import { Fragment } from "react";

function Glossary({ terms }) {
  return (
    <dl>
      {terms.map((t) => (
        <Fragment key={t.id}>
          <dt>{t.word}</dt>
          <dd>{t.meaning}</dd>
        </Fragment>
      ))}
    </dl>
  );
}`, note:`DOM me [[Fragment]] dikhta hi nahi — [[tr]] ke andar seedhe do [[td]], aur [[dl]] ke andar seedhe [[dt]]/[[dd]]. Extra [[div]] hota to dono jagah HTML invalid ho jaata.`},
  mistakes:[
    `Chhote rup me key dena: [[<key={id}> ... </>]] ya [[<> key=... >]] — **chalta hi nahi**. List me Fragment ko key deni ho to **[[<Fragment key={id}>]]** likho (aur [[Fragment]] import karo).`,
    `Faltu [[<div>]] se wrap karna jisse **[[<tr>]], [[<ul>]]** ya flex/grid layout toot jaaye (console me \"validateDOMNesting\" warning bhi aati hai). Aise jagah **Fragment** lo; aur jahan wrapper ka matlab ho wahan [[section]]/[[nav]] jaisa **semantic tag**.`],
  quiz:[
    {q:`Fragment kya karta hai aur ye extra [[div]] se behtar kyun hai?`, a:`Fragment ek component se kai tags bina wrapper ke return karne deta hai aur **DOM me koi element nahi banata**. Extra [[div]] DOM bhaari karta hai aur table/list/flex jaisi jagahon par **HTML ya layout tod** sakta hai.`},
    {q:`[[<> </>]] aur [[<Fragment>]] me kya farak hai? Kab lamba rup zaroori hai?`, a:`Dono ka kaam ek hai. Chhota rup bina import ke chalta hai par **[[key]] ya attribute nahi le sakta**. List me har item ke liye key chahiye ho to **[[<Fragment key={...}>]]** lena padta hai.`}],
  recap:`Fragment = bina DOM-element ka wrapper. Faltu [[div]] ki jagah [[<> </>]]; key chahiye to [[<Fragment key>]]; matlab wala wrapper ho to semantic tag.`,
  can:[`Ek component se kai tags bina extra [[div]] ke return kar sakte ho (table row, list, flex children).`, `List me [[dt]]+[[dd]] jaise jode ke liye [[Fragment key]] sahi tarah laga sakte ho.`]},
];
