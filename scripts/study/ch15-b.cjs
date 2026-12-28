// Stage 1.5 · Chapter c1-5-1 (React Fundamentals) · topics 4-7
module.exports = [
{ i:4, slug:'functional-components', icon:'cube', title:'Functional components — PascalCase, props destructuring, children prop',
  hook:`Mithai ki dukaan me **laddoo ka sancha (mould)** dekha hai? Ek hi sancha, aur usse 100 laddoo — bas **andar ki bharaai** (kesar, pista, kaju) badalti hai. **React component bilkul wahi sancha hai:** UI ka ek **dobara-dobara kaam aane wala tukda**. Sancha ek baar banta hai, aur alag-alag **props** (bharaai) dekar tum us se alag-alag screen bana lete ho — ek [[Card]] sancha, aur usse 20 product cards. Technically component sirf ek **JavaScript function** hai jo **JSX return** karta hai. Itna hi. Is page me tum seekhoge: component kaise likhte hain, uska naam kaisa ho, props kaise lete hain, aur [[children]] kya cheez hai.`,
  points:[
    `**Component kya hai:** ek **function** jo UI ka ek tukda (JSX) **return** karta hai. **\"Functional component\"** matlab function se bana component. (Purane code me **class components** milte hain; naye code me function hi likhte hain — class ki zaroorat ab bahut kam padti hai.) Function ko React **tag ki tarah** use karta hai: [[<Greeting />]].`,
    `**Naam PascalCase me:** component ka naam **Bade letter se** shuru ([[Card]], [[ProductList]], [[UserAvatar]]). **Kyun:** JSX me [[<card>]] (chhota) ko React **HTML tag** samajhta hai, aur [[<Card>]] (bada) ko **tumhara component**. File ka naam bhi wahi rakho: [[Card.jsx]]. Aam aadat: **ek file me ek main component**.`,
    `**Component ko chalane ka tareeka:** [[<Card />]] likho, **[[Card()]] nahi**. Seedha function call karoge to React us component ko **sambhal nahi paata** (aage ke Hooks wahi tootenge). Component ko hamesha **JSX tag ki tarah** lagao.`,
    `**Props — component ke inputs:** React component ko ek **object** deta hai (isi ko **props** kehte hain). Do tareeke: [[function Card(props) { ... props.title ... }]], ya (behtar) **destructuring**: [[function Card({ title, price }) { ... }]] — parameter me hi naam nikaal lo. Destructuring ke saath **default value** bhi ho sakti hai: [[{ price = 0 }]]. (Destructuring ka JS topic yaad karo.) Props ki poori kahani agle topic me.`,
    `**[[children]] prop:** tag ke **beech** me jo likhoge wo component ko **[[children]]** naam se milta hai: [[<Card>Namaste</Card>]] me [[children]] = \"Namaste\". Ye **wrapper** components ke liye kamaal hai (Card, Modal, Layout) — tum andar ka content bahar se do, component sirf frame banata hai. [[children]] text, JSX ya kai tags bhi ho sakta hai.`,
    `**Kya return kar sakte ho:** **JSX**, **[[null]]** (kuch nahi dikhana), string/number, ya array. Agar tum [[return]] likhna **bhool gaye** to function kuch return nahi karta aur screen khaali dikhti hai (naye React me error nahi aata, isliye pakadna mushkil — dhyan rakho). Multiple-line JSX ko **() me lapeto** taaki [[return]] ke baad line-break se [[undefined]] na ban jaaye.`,
    `**Component \"pure\" hona chahiye:** **same props de to same JSX de.** Render ke dauran **bahar ki cheezein mat badlo** (global variable, DOM, [[fetch]]). Ye kaam agle chapter ke Hooks me alag jagah hote hain. Isi liye dev me **StrictMode** tumhara component do baar chalata hai — agar kuch gadbad hai to pakad me aa jaye.`,
    `**Component ke andar component mat banao:** [[function Parent() { function Child() {...} ... }]] galat hai. Har render par [[Child]] ek **naya function** ban jaata hai, React ko lagta hai ye **alag component hai**, to wo purana hata kar naya lagata hai — **input ka text/state ud jaata hai, focus kho jaata hai.** Hamesha component ko **file ke upar-level** par likho, aur zaroorat ho to props se data do.`,
    `**Components ka ped (tree):** component doosre components ko use karte hain: [[App]] → [[Header]], [[Main]] → [[Card]], [[Card]]. Pura app ek ped hai. **Kab tukda banao:** (1) wahi UI **do-teen baar** dikhe, (2) component 100+ line ka ho gaya, (3) ek tukde ka ek hi kaam ho. Naam aise do ki padhte hi pata chale wo kya hai.`],
  code:{demo:false, src:`// Card.jsx — ek reusable "sancha"
function Card({ title, price = 0, children }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>Daam: Rs {price}</p>
      <div className="card-body">{children}</div>
    </article>
  );
}
export default Card;

// App.jsx — wahi sancha, alag bharaai
import Card from "./Card.jsx";

function App() {
  return (
    <main>
      <Card title="Masala Chai" price={20}>
        <p>Adrak aur elaichi ke saath.</p>
      </Card>
      <Card title="Samosa" price={15}>
        <button type="button">Order karo</button>
      </Card>
      <Card title="Paani" />   {/* price default 0 */}
    </main>
  );
}
export default App;`, note:`[[title]] aur [[price]] props se aaye; [[<Card>...</Card>]] ke beech ka sab [[children]] ban gaya. Ek component, teen alag cards.`},
  mistakes:[
    `Naam chhote letter se rakhna ([[function card()]], [[<card />]]) ya component ko function ki tarah bulana ([[Card()]]). Naam **PascalCase** me, aur use hamesha **[[<Card />]]** tag ki tarah.`,
    `Ek component ke **andar** doosra component banana. Har render par naya function banta hai, React use alag cheez maanta hai, aur **state/typing ud jaati hai.** Child component ko **bahar** (file ke upar-level) likho aur data **props** se bhejo.`],
  quiz:[
    {q:`Component ka naam bade letter se kyun shuru hota hai?`, a:`JSX me chhote letter wale tag ([[<card>]]) ko React **HTML element** maanta hai. Bade letter wale ([[<Card>]]) ko wo **tumhara component** maanta hai. Isliye PascalCase zaroori hai.`},
    {q:`[[children]] prop kya hai? Ek use-case batao.`, a:`Tag ke **beech** me jo likha ho wo component ko [[children]] ke roop me milta hai. Wrapper components (Card, Modal, Layout) me kaam aata hai — bahar se content do, component sirf frame/style de.`}],
  recap:`Component = function jo JSX return kare. Naam PascalCase, use [[<Card />]] tag ki tarah, inputs props (destructure karke), aur tag ke beech ka content [[children]]; component ke andar component nahi.`,
  can:[`Apna ek reusable component likh sakte ho jo props aur [[children]] leta hai.`, `PascalCase, tag-ki-tarah-use, aur \"andar component mat banao\" ke **kaaran** dost ko samjha sakte ho.`]},

{ i:5, slug:'props', icon:'move', title:'Props — immutable, one-way data flow, PropTypes, default values',
  hook:`Tumhare **school me principal ka circular (notice)** upar se neeche aata hai: principal → class teacher → students. Students us notice ko **padh** sakte hain, par **us par kuch likh ya badal nahi sakte**. Agar students ko kuch kehna ho to wo **arji (application)** likhkar **upar** bhejte hain. **React ke props bilkul aise hi hain:** data **parent se child ki taraf neeche** jaata hai, child use **sirf padh** sakta hai, aur agar child ko parent ko kuch batana ho to wo parent ka diya hua **function** bulata hai (arji upar jaati hai). Isse app ka data kaise bahta hai ye hamesha saaf rehta hai. Is page me props ke saare niyam seekhoge.`,
  points:[
    `**Props kya hain:** component ko diye gaye **inputs** — bilkul HTML attributes ki tarah dikhte hain: [[<Avatar name=\"Riya\" size={48} />]]. Andar component ko ek **object** milta hai: [[{ name: \"Riya\", size: 48 }]]. Parent **bhejta** hai, child **padhta** hai.`,
    `**Kya-kya bhej sakte ho:** **string** seedha quotes me ([[title=\"Chai\"]]). **Baaki sab** — number, boolean, array, object, **function**, JSX — **[[{ }]] me**: [[price={20}]], [[tags={[\"a\", \"b\"]}]], [[onSelect={handleSelect}]], [[icon={<StarIcon />}]]. Boolean shortcut: sirf [[disabled]] likhna = [[disabled={true}]].`,
    `**Props immutable (sirf padho):** child apne props **badal nahi sakta** — [[props.name = \"x\"]] ya [[props.items.push(...)]] **galat** hai. **Kyun:** agar har component data badalne lage to pata hi nahi chalega ki badlav kisne kiya (bug dhoondhna mushkil). Data badalna ho to **jiska data hai wo hi badle** (state — agle chapter me).`,
    `**One-way data flow:** data **parent → child** (neeche). **Events child → parent** (upar), aur wo bhi **function ke through**: parent child ko ek function **prop** me deta hai ([[onAdd]]), child usse bulata hai ([[onAdd(item)]]), aur parent apna data badal leta hai. Naam ki aadat: **prop ka naam [[onXxx]]**, parent ke function ka naam **[[handleXxx]]**. **Do siblings** (bhai-behen components) seedhe baat nahi karte — wo dono **parent ke through** baat karte hain (isi ko \"state upar le jaana — lifting state up\" kehte hain).`,
    `**Default values:** destructuring me hi do: [[function Badge({ tone = \"info\", size = \"md\" })]]. **[[undefined]]** milne par default chalta hai; **[[null]]** milne par **nahi** chalta (null ek asli value hai). **Dhyan:** purana [[Component.defaultProps]] function components ke liye **React 19 me hata diya gaya** — ab hamesha default parameters (destructuring) use karo.`,
    `**PropTypes (purane projects me milta hai):** [[prop-types]] package se runtime par props ki jaanch: [[Card.propTypes = { title: PropTypes.string.isRequired, price: PropTypes.number }]]. Galat type par console me warning aati hai (sirf development me). **Dhyan:** **React 19 me [[propTypes]] ki jaanch hata di gayi hai** — wo ab chup-chaap ignore hoti hai. Isliye naye projects me **TypeScript** (ya JSDoc) se types likhte hain; fir bhi purane React 18 code me [[propTypes]] khoob milta hai, isliye padhna aana chahiye.`,
    `**Spread / rest se props:** [[function Button({ variant, children, ...rest })]] — baaki saari props [[rest]] me; phir [[<button {...rest}>]] se unhe asli button ko de do (jaise [[onClick]], [[disabled]], [[aria-label]]). Reusable components me ye bahut kaam aata hai. **Dhyan:** unknown props asli HTML tag ko mat bhejo (jaise [[variant]] button par chala gaya to browser/React warning dega).`,
    `**Props vs State (ek line):** **props** = bahar se aaye, **sirf padho**. **State** = component ki **apni yaaddasht**, jo badal sakti hai (agle chapter me). Jo cheez **upar se mil rahi** ho wo prop; jo cheez **component khud badle** wo state. **Prop drilling** = props ko 4-5 levels tak neeche pass karna — jab ye dikhne lage to Context (aage ke topic) soch sakte ho.`],
  code:{demo:false, src:`import PropTypes from "prop-types";   // npm i prop-types (React 18 ya purane code me)

// CHILD: props padhta hai, badalta nahi. Default values destructuring me.
function ProductRow({ name, price = 0, inStock = true, onAdd, ...rest }) {
  return (
    <li {...rest}>
      {name} — Rs {price}
      <button type="button" disabled={!inStock} onClick={() => onAdd(name)}>
        Cart me daalo
      </button>
    </li>
  );
}
ProductRow.propTypes = {          // React 19 me ye check chalta nahi (TypeScript lo)
  name: PropTypes.string.isRequired,
  price: PropTypes.number,
  inStock: PropTypes.bool,
  onAdd: PropTypes.func.isRequired,
};

// PARENT: data neeche bhejta hai, function bhi neeche bhejta hai (event upar aata hai)
function Shop() {
  function handleAdd(name) {
    console.log(name + " cart me gaya");
  }
  return (
    <ul>
      <ProductRow name="Chai Patti" price={120} onAdd={handleAdd} />
      <ProductRow name="Namkeen" price={50} inStock={false} onAdd={handleAdd} />
      <ProductRow name="Paani" onAdd={handleAdd} />   {/* price default 0 */}
    </ul>
  );
}`, note:`Data parent se child gaya ([[name]], [[price]]); child ne [[onAdd]] bulakar parent ko bataya. Child ne koi prop **badla nahi.**`},
  mistakes:[
    `Props ko badalna: [[props.count++]], [[props.items.push(x)]], [[props.user.name = \"..\"]]. Props **read-only** hain. Badalna ho to parent se **function prop** ([[onChange]]) ke through parent ko bolo, ya wo data **state** me rakho.`,
    `Number/boolean ko **string** me bhej dena: [[<Counter start=\"5\" />]] me [[start]] ek **string** \"5\" hai ([[\"5\" + 1]] = \"51\"). Number ke liye **[[start={5}]]**, boolean ke liye [[disabled={false}]] (quotes me [[\"false\"]] bhejoge to wo **truthy string** ban jaayegi).`],
  quiz:[
    {q:`\"Props neeche, events upar\" ka kya matlab hai? Child parent ko kaise batata hai?`, a:`Data **parent → child** (props). Child ko parent ko kuch batana ho to parent ek **function prop** deta hai ([[onAdd]]), child use **call** karta hai ([[onAdd(item)]]), aur parent apna data badal leta hai.`},
    {q:`Props badalna kyun mana hai? Default value kaise dete ho (aur React 19 me kya badla)?`, a:`Taaki data ka **maalik ek hi** rahe aur bug dhoondhna aasaan ho. Default value **destructuring me** ([[{ size = \"md\" }]]). React 19 me function components ka [[defaultProps]] aur [[propTypes]] check hata diya gaya — TypeScript aur default parameters lo.`}],
  recap:`Props = parent ke diye inputs; sirf padho. Data neeche ([[props]]), event upar ([[onXxx]] function prop), default value destructuring me; types ke liye ab TypeScript (propTypes React 19 me nahi chalta).`,
  can:[`Parent se child ko data aur function dono bhej kar \"events upar\" ka pura chakkar bana sakte ho.`, `Props ko kyun nahi badalte, aur default/PropTypes ka aaj ka sahi tareeka kya hai — saaf bata sakte ho.`]},

{ i:6, slug:'conditional-rendering', icon:'toggle', title:'Conditional rendering — ternary, &&, switch, early return, null',
  hook:`**Railway station ka display board** dekho: train **time par** hai to \"Platform 3\" dikhta hai, **late** hai to \"Delayed 20 min\", aur **cancel** ho gayi to board par kuch nahi ya \"Cancelled\". Board ko koi haath se nahi badalta — **data (train ki halat) ke hisaab se board khud banta hai.** React me bhi yahi hota hai: **kab kya dikhana hai, wo normal JavaScript ke conditions se tay hota hai.** Alag se koi \"if\" tag nahi — bas JS ke tareeke. Is page me paanch tareeke seekhoge (ternary, [[&&]], [[switch]], early return, [[null]]) aur ek bahut aam jaal — **\"0\" screen par chhap jaana** — bhi.`,
  points:[
    `**Soch:** React me tum **JSX ko ek value ki tarah** use karte ho — usse variable me rakh sakte ho, return kar sakte ho, condition se chun sakte ho. To \"kab dikhana hai\" = JS ka normal [[if]], [[? :]], [[&&]]. JSX ke andar [[if]] **nahi** likh sakte (wo statement hai), isliye in tareeko me se ek lo.`,
    `**1) Ternary [[? :]] — do raaste, JSX ke andar:** [[{isLoggedIn ? <Dashboard /> : <Login />}]]. Aaram se padhne me: \"agar logged in to Dashboard warna Login.\" **Kuch nahi dikhana** ho to [[null]] do: [[{isOpen ? <Menu /> : null}]]. Kaam ho jaye to bas; **ternary ke andar ternary mat likho** (padhne me mushkil) — alag component ya variable me tod do.`,
    `**2) [[&&]] — sirf tab dikhao:** [[{hasError && <ErrorBox />}]]. **Kaise chalta hai:** [[true && X]] ka natija [[X]] hota hai (dikhta hai), [[false && X]] ka natija [[false]] (aur [[false]] screen par kuch nahi dikhata). Jab **\"agar to dikhao, warna kuch nahi\"** chahiye tab sabse chhota tareeka.`,
    `**Jaal: [[0]] ka chhap jaana.** [[{count && <List />}]] me agar [[count]] [[0]] hai to [[0 && X]] = **[[0]]** — aur React number [[0]] ko **\"0\" likh kar dikha deta hai**! Screen par bekaar 0 aa jaata hai. **Ilaaj:** condition ko **sach me boolean banao**: [[{count > 0 && <List />}]] ya [[{Boolean(count) && ...}]] ya ternary [[{count ? <List /> : null}]]. Yahi galti [[items.length && ...]] me bhi hoti hai.`,
    `**3) Early return — pehle hi nikal jao:** component ke **shuru me** hi special halat sambhal lo: [[if (loading) return <Spinner />;]], [[if (error) return <ErrorBox />;]], aur **ant me** asli UI return karo. Isse nested ternary nahi banti aur code upar se neeche seedha padha jaata hai. (**Hooks ka rule:** hooks ko **early return se pehle** likhna hota hai — Hooks chapter me.)`,
    `**4) [[null]] return karna:** component [[return null]] kare to **kuch bhi render nahi hota** (component chalta hai par screen par kuch nahi). **Nahi dikhana** ho to [[null]] likhne ki aadat rakho — [[false]] aur [[undefined]] bhi kuch nahi dikhate, par [[null]] **saaf iraada** batata hai.`,
    `**5) Variable me JSX rakho (if/else) aur [[switch]]:** jab 3-4 halat ho: [[let content;]] phir [[if ... content = <A />; else ... content = <B />;]] aur [[return <div>{content}</div>]]. Ya chhote component me [[switch (status)]] ya **object map**: [[const views = { loading: <Spinner />, error: <ErrorBox />, ok: <List /> }; return views[status] ?? null;]]. Object map [[switch]] se chhota aur padhne me saaf hota hai.`,
    `**Chhupana (CSS) vs hatana (render na karna):** **Render na karo** → element **DOM se hi hat** jaata hai, uski **state/typed text ud jaata hai**, aur wapas aane par naya bana. **CSS se chhupao** ([[hidden]] / [[display: none]]) → element DOM me **rehta hai**, state bachi rehti hai. **Jo cheez kabhi dikhni hi nahi chahiye (jaise admin ka button) use CSS se mat chhupao** — wo page source me dikhegi. Screen reader: [[display:none]] / [[hidden]] wali cheez padhi nahi jaati.`,
    `**Accessibility:** jab loading/error jaisi cheez screen par aaye to use [[role=\"status\"]] ya [[aria-live=\"polite\"]] do taaki screen reader wala bhi sune. Jo cheez conditionally aati hai usme **keyboard focus** ka dhyan rakho (jaise error aaye to us field par focus le jao).`],
  code:{demo:false, src:`function OrderStatus({ status, items, user }) {
  // EARLY RETURN: special halat pehle
  if (status === "loading") return <p role="status">Order dhoondh rahe hain...</p>;
  if (status === "error") return <p role="alert">Kuch gadbad ho gayi.</p>;

  // OBJECT MAP: kai halat ke liye chhota tareeka
  const labels = { packed: "Pack ho raha hai", shipped: "Raste me hai", done: "Pahunch gaya" };

  return (
    <section>
      {/* TERNARY: do raaste */}
      <h2>{user ? "Namaste, " + user.name : "Namaste, mehmaan"}</h2>

      <p>Halat: {labels[status] ?? "Pata nahi"}</p>

      {/* && : sirf tab dikhao. count > 0 se 0 wala jaal bacha */}
      {items.length > 0 && <p>{items.length} cheezein</p>}

      {/* null: kuch nahi */}
      {status === "done" ? <button type="button">Review likho</button> : null}
    </section>
  );
}`, note:`Dhyan do: [[items.length > 0 && ...]] — sirf [[items.length && ...]] likhte to khaali list par screen par **0** chhap jaata.`},
  mistakes:[
    `[[{items.length && <List />}]] likhna. Khaali list par [[0]] screen par chhap jaata hai. **Ilaaj:** [[items.length > 0 && ...]] (ya ternary). Number ko seedha [[&&]] ke baayen taraf mat rakho.`,
    `JSX ke andar [[if]] statement likhna ([[{ if (x) ... }]]) ya ternary ke andar ternary ki lambi zanjeer banana. **Ilaaj:** simple ho to ternary/[[&&]]; kai halat ho to **early return**, **variable**, ya **object map**; ya chhota alag component.`],
  quiz:[
    {q:`Ternary aur [[&&]] me kab kaunsa lete ho? [[&&]] ka 0 wala jaal kya hai?`, a:`Do raaste ([[A ya B]]) ho to **ternary**; sirf \"dikhao ya kuch nahi\" ho to **[[&&]]**. Jaal: [[count && <X />]] me [[count]] [[0]] ho to [[0]] khud screen par chhap jaata hai. Ilaaj: [[count > 0 && <X />]].`},
    {q:`Component [[null]] return kare to kya hota hai? Aur element ko CSS se chhupane aur render na karne me kya farak?`, a:`[[null]] = **kuch bhi render nahi hota.** **Render na karo** to element DOM se hat jaata hai aur **state ud jaati hai**; **CSS se chhupao** to DOM me rehta hai aur **state bachi rehti** hai (par page source me dikhega).`}],
  recap:`Kab kya dikhana hai = JS ke conditions. Do raaste → ternary; sirf-dikhao → [[&&]] (0 se savdhaan, [[> 0]] likho); kai halat → early return/object map; kuch nahi → [[null]].`,
  can:[`Loading, error aur success teen halat ke liye saaf, bina nested-ternary ke UI likh sakte ho.`, `[[0]] chhap jaane wale bug ko pehchan kar theek kar sakte ho.`]},

{ i:7, slug:'list-rendering-keys', icon:'list', title:'List rendering — .map() with unique stable key, never index as key for dynamic lists',
  hook:`**Cricket match** me commentator kisi khiladi ko kaise pehchanta hai? **Jersey number** se — \"number 18 ne chhakka maara.\" Batting order badal jaye, koi khiladi bahar jaye, koi aaye — number 18 **wahi khiladi** rehta hai. Ab socho commentator sirf \"**pehla, dusra, teesra**\" bolta (position se). Batting order badalte hi **galat khiladi** ka naam aa jaata! React ki list me **key = jersey number** hai: har item ko ek **pakki pehchaan**, jo us item ke saath hi rehti hai, chahe list kaise bhi badle. Position (index) **jersey number nahi** hai. Is page me tum list banana aur key ka sahi use seekhoge.`,
  points:[
    `**Array se UI banana:** data array hai to [[.map()]] se **har item ke liye JSX** banao: [[{products.map((p) => <li>{p.name}</li>)}]]. [[.map()]] JSX-ka array deta hai aur React array ko dikha deta hai. ([[array-map]] ka JS topic yaad karo.)`,
    `**[[key]] kya hai aur kyun chahiye:** list ke har item par **[[key]]** lagani hoti hai, warna console me warning: \"Each child in a list should have a unique key prop.\" **Kyun:** list badalne par React ko pata hona chahiye ki **kaunsa item wahi hai (bas jagah badli)**, **kaunsa naya**, aur **kaunsa gaya**. Key ke bina wo sirf position se milata hai — aur galat state galat item par chipak sakti hai. (Reconciliation ka (c) niyam yaad karo.)`,
    `**Key ke niyam:** (1) **Siblings me unique** (ek hi list ke bhai-behen me alag; poore app me unique hona zaroori nahi). (2) **Stable** — **wahi item har render me wahi key**. (3) **Render ke dauran naya mat banao** ([[Math.random()]] ya [[Date.now()]] render me nahi). (4) **String ya number** ho.`,
    `**Key kahan lagti hai:** **[[.map()]] ke callback ke sabse bahari element par**, aur agar tum component use kar rahe ho to **use bulate waqt**: [[<ProductRow key={p.id} ... />]] — [[ProductRow]] ke **andar** nahi. **Dhyan:** [[key]] props me **nahi aati** ([[props.key]] [[undefined]] hai). Child ko wahi id chahiye to alag prop se bhejo ([[id={p.id}]]).`,
    `**Key kahan se laye:** (1) **database/API ki [[id]]** — sabse behtar. (2) Jab item **banta hai** tab ek id generate karke **data me hi rakh do** ([[crypto.randomUUID()]]) — **render me nahi**. (3) Agar kuch nahi hai aur item me ek **pakki unique cheez** hai (jaise email) to wo.`,
    `**Index ko key kab mat banao (dynamic list):** jab list me **add, remove, sort, filter ya reorder** ho sakta hai to [[key={index}]] **mat** do. **Bug:** maan lo 3 rows me input boxes hain, tumne pehli row hata di — React index se milata hai, to purani row ki typed text **doosre item par chipak jaati hai** (kyunki position wahi hai, item badal gaya). **Index kab chalega:** list **bilkul static** ho (kabhi badle nahi), items me state/input na ho, aur reorder na ho.`,
    `**Filter aur sort pehle, map baad me:** [[items.filter((i) => i.done).map(...)]]. Sort karna ho to **copy** par: [[[...items].sort(...)]] (asli array ko [[.sort()]] se mat badlo — wo mutation hai; Array topic yaad karo).`,
    `**Khaali list sambhalo:** [[items.length === 0 ? <p>Abhi kuch nahi hai.</p> : <ul>...</ul>]]. (Aur [[items.length && ...]] ka **0 wala jaal** pichhle topic me dekha tha.) **Semantic tag:** list ho to [[ul]]/[[ol]]/[[li]], table jaisa data ho to [[table]]/[[tr]] — screen reader list ki ginti bol deta hai.`,
    `**Multi-element item:** har item ke andar kai tags ho to [[<Fragment key={id}>]] (Fragment topic). **Key ka ek trick:** kisi component ki [[key]] **badal do** to React use **naya** maan kar **state samet dobara** banata hai: [[<Profile key={userId} />]] — user badalte hi purana state saaf. (Ye aage kaam aayega.)`],
  code:{demo:false, src:`const initial = [
  { id: 101, text: "Doodh lao", done: false },
  { id: 102, text: "Sabzi lao", done: true },
  { id: 103, text: "Bill bharo", done: false },
];

function TodoItem({ text, done }) {
  return <li style={{ opacity: done ? 0.5 : 1 }}>{text}</li>;
}

function TodoList({ todos, onlyPending }) {
  // filter pehle, map baad me
  const shown = onlyPending ? todos.filter((t) => !t.done) : todos;

  if (shown.length === 0) return <p>Abhi kuch nahi hai.</p>;

  return (
    <ul>
      {shown.map((t) => (
        // KEY: stable id, component ko bulate waqt (andar nahi)
        <TodoItem key={t.id} text={t.text} done={t.done} />
      ))}
    </ul>
  );
}

// GALAT (dynamic list me):
//   todos.map((t, index) => <TodoItem key={index} ... />)     // index = position
//   todos.map((t) => <TodoItem key={Math.random()} ... />)    // har render me nayi key`, note:`[[key={t.id}]] ka matlab: item ki pehchaan uski id hai, jagah nahi. Filter karo ya reorder, har item apni state/text ke saath sahi rahega.`},
  mistakes:[
    `Dynamic list me [[key={index}]] dena. Row hatane/ghumane par **state aur typed text galat row par chipak jaati hai.** Hamesha **stable id** ([[item.id]]) lo. Index sirf bilkul static list ke liye.`,
    `[[key={Math.random()}]] ya [[key={Date.now()}]] render me banana (har render me nayi key = React har item ko **naya** maan kar tod-phod karta hai, focus udta hai, slow hota hai), ya key **bhoolna**/**andar wale tag par** lagana (ye [[.map()]] ke bahari element par honi chahiye).`],
  quiz:[
    {q:`List me [[key]] kyun chahiye? Achhi key me kya gun hone chahiye?`, a:`React ko list badalne par pata chalna chahiye ki **kaunsa item wahi hai (jagah badli), kaunsa naya, kaunsa gaya.** Achhi key **siblings me unique** aur **stable** (same item = same key) hoti hai, aur render me **random nahi** banti.`},
    {q:`Index ko key kab theek hai aur kab nahi?`, a:`**Theek:** list bilkul static ho (add/remove/sort/reorder nahi), items me state/input na ho. **Nahi:** list badal sakti ho — tab row hatane par state/typed text **galat row par chipak** jaati hai. Wahan item ki [[id]] lo.`}],
  recap:`Array → [[.map()]] → har item par stable, unique [[key]] (jersey number, position nahi). Dynamic list me index kabhi nahi; key render me random nahi; filter/sort pehle, map baad me.`,
  can:[`Kisi bhi array se saaf aur sahi key wali list bana sakte ho (filter/sort/empty-state ke saath).`, `Index-as-key wale bug ko udaharan se samjha sakte ho aur sahi key (id) dhoondh sakte ho.`]},
];
