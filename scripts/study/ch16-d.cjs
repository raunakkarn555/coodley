// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 12-15
module.exports = [
{ i:12, slug:'usememo', icon:'calc', title:'useMemo — memoize expensive computed value, recalculate only when deps change',
  hook:`Tumhari **kirana dukaan** hai. Roz shaam ko tum **din ki bikri ka total** jodte ho — 200 bills jodne me 10 minute lagte hain. Ab agar har grahak aane par tum **dobara saare 200 bills jodne** baith jao, jabki **koi nayi bikri hui hi nahi**, to kitna bekaar kaam! Samajhdaari ye hai: total **ek baar nikaal ke likh lo**, aur **tab hi dobara jodo jab nayi bikri jude.** **useMemo bilkul yahi karta hai:** ek mehengi calculation ka **natija yaad rakhta hai**, aur sirf tab dobara nikaalta hai jab uske **input (dependencies) badlein.** Component har render par poora dobara chalta hai — isliye bhaari hisaab ko har baar nikaalna sach me dheema pad sakta hai. Par dhyan: ye **dawa** hai, **roz ka khana nahi** — aur ye bhi is page me samjhoge.`,
  points:[
    `**Samasya:** component har render par **poora dobara chalta** hai. Agar usme ek **bhaari kaam** hai (hazaaron items filter/sort karna) to wo **har render par** chalega — chahe render kisi **doosri, chhoti** wajah se hua ho (jaise input me ek akshar type karna). Natija: typing atakti hai.`,
    `**Syntax:** [[const result = useMemo(() => compute(a, b), [a, b]);]]. Pehla argument: **natija nikaalne wala function**. Doosra: **dependencies**. React pehli baar function chalata hai aur **natija yaad rakhta hai**; agle renders me agar [[a]] aur [[b]] **wahi** hain ([[Object.is]]) to **purana natija seedha deta hai**, function chalata hi nahi.`,
    `**Upyog 1 — mehengi calculation chhodna:** badi list ko filter/sort/group karna: [[const visible = useMemo(() => filterAndSort(products, query), [products, query]);]]. Ab counter badalne par ya doosre state badalne par ye dobara nahi chalega.`,
    `**Upyog 2 — reference ko sthir rakhna:** object/array jo har render par naya ban-te hain unhe [[useMemo]] se sthir rakho, jab wo (a) [[React.memo]] wale child ko prop jaaye, ya (b) kisi [[useEffect]]/hook ki **dependency** ho: [[const options = useMemo(() => ({ page, size }), [page, size]);]]. (Pichhle topic ka \"object dependency ka jaal\" yaad karo.)`,
    `**\"Mehenga\" kaise pata chalega — naap ke dekho:** andaza mat lagao. [[console.time(\"filter\")]] ... [[console.timeEnd(\"filter\")]] se naapo, ya React **Profiler** use karo. Aam thumb-rule: agar ek baar me **~1 millisecond se zyada** lag raha hai (aur wo baar-baar chal raha hai) tab socho. DevTools me CPU ko \"4x slowdown\" karke bhi dekh sakte ho (aur **production build** par, dev build dheema hota hai).`,
    `**Ye ek hint hai, guarantee nahi:** React zaroorat par (jaise memory kam ho) purana cache **phenk bhi sakta hai** aur dobara nikaal sakta hai. Isliye tumhara code is par **sahi chalna chahiye** chahe [[useMemo]] ho ya na ho — [[useMemo]] sirf **speed** ke liye hai, kisi logic ke liye nahi.`,
    `**Niyam:** (1) function **pure** ho — andar [[fetch]], [[setState]], [[console.log]] jaise side effects nahi. (2) **dependencies poori** do (lint [[exhaustive-deps]] dekhta hai) warna purana natija milega. (3) **Pehla render tez nahi hota** — pehli baar to calculation chalti hi hai. (4) Return kuch bhi ho sakta hai — number, list, object, hatta ki JSX bhi.`,
    `**useMemo vs effect+state:** \"value se value banani hai\" ke liye [[useEffect]] + [[setState]] **mat** lo (extra render). Ya to render me seedha nikaalo, ya mehenga ho to [[useMemo]]. **Aur kab nahi:** chhoti calculation ([[a + b]], chhoti list ka [[map]]) par [[useMemo]] lagana **ulta nuksaan** hai (memory + compare ka kaam). Agla aur uske baad ka topic isi par hai.`],
  code:{demo:false, src:`import { useState, useMemo } from "react";

function ProductList({ products }) {
  const [query, setQuery] = useState("");
  const [likes, setLikes] = useState(0);        // alag, hilka state

  // BHAARI KAAM: sirf products ya query badle tab dobara
  const visible = useMemo(() => {
    console.time("filter+sort");
    const q = query.toLowerCase();
    const result = products
      .filter((p) => p.name.toLowerCase().includes(q))
      .sort((a, b) => a.price - b.price);
    console.timeEnd("filter+sort");
    return result;
  }, [products, query]);                         // likes isme nahi -> likes badalne par kaam skip

  // STHIR REFERENCE: effect/memo child ke liye
  const options = useMemo(() => ({ sort: "price", query }), [query]);

  return (
    <section>
      <label htmlFor="q">Khojo</label>
      <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button type="button" onClick={() => setLikes((l) => l + 1)}>Like ({likes})</button>
      <ul>
        {visible.map((p) => <li key={p.id}>{p.name} — Rs {p.price}</li>)}
      </ul>
    </section>
  );
}

// GALAT: useMemo ke andar fetch/setState (side effect)
// GALAT: useMemo(() => a + b, [a, b])   // itni chhoti cheez par faltu`, note:`[[Like]] dabane par [[likes]] badalta hai, par [[products]] aur [[query]] wahi hain, isliye [[visible]] dobara **nahi nikalta** — console me \"filter+sort\" nahi chhapta.`},
  mistakes:[
    `Har chhoti cheez par [[useMemo]] lagana (jaise [[a + b]], chhoti list ka [[map]]). Memoize karne ka bhi kharcha hai (memory, dependency compare). **Pehle naapo**, jab sach me bhaari ho tabhi lagao.`,
    `Dependencies adhoori dena (purana natija milta hai), ya function ke andar side effect ([[setState]], [[fetch]]) karna, ya [[useMemo]] ko \"guarantee\" maan lena. Function **pure** rakho, deps poori do, aur code is par nirbhar mat karo ki cache hamesha rahega.`],
  quiz:[
    {q:`[[useMemo]] kya karta hai aur kab dobara calculation karta hai?`, a:`Ek calculation ka **natija yaad rakhta hai** aur sirf tab dobara nikaalta hai jab **dependencies badlein** ([[Object.is]] se). Isse bhaari kaam har render par nahi chalta.`},
    {q:`[[useMemo]] ke do upyog aur do savdhaniyan batao.`, a:`**Upyog:** (1) mehengi calculation chhodna; (2) object/array ka reference sthir rakhna ([[memo]] child ya effect deps ke liye). **Savdhaniyan:** pehle naapo (har jagah mat lagao); function pure ho aur deps poori hon — aur ye sirf hint hai, guarantee nahi.`}],
  recap:`[[useMemo(() => compute, deps)]] = mehenge natije ko yaad rakho, deps badle tabhi dobara nikaalo. Naapo pehle; chhoti cheez par mat lagao; pure function, poori deps; ye speed ka hint hai, logic ka nahi.`,
  can:[`Badi list ke filter/sort ko [[useMemo]] se tez kar sakte ho aur [[console.time]]/Profiler se asar naap sakte ho.`, `Object/array ko [[useMemo]] se sthir rakh kar effect/memo ka re-run roke sakte ho.`]},

{ i:13, slug:'usecallback', icon:'link', title:'useCallback — memoize function reference, stable for child props',
  hook:`Dost ko tumhara **mobile number** pata hai, aur wo tumhe **number se pehchanta** hai. Ab socho tum **har ghante** naya SIM le lo — number badalta rahe. Dost har baar kahega \"**ye kaun naya insaan hai?**\" — chahe tum wahi insaan ho! **Component ke andar bane function ke saath React me yahi hota hai.** Har render par component dobara chalta hai aur andar ka function **naya (naye \"number\" ka)** ban jaata hai — wahi kaam karta hai par uski **pehchaan (reference)** alag hoti hai. Agar tum use kisi child ko dete ho, to child ko lagta hai \"prop badla hai!\" aur wo dobara render hota hai. **useCallback tumhe ek hi pakka number** deta hai — jab tak [dependencies] na badlein, **wahi function reference** milta hai. Par dhyan: ye hamesha kaam ka nahi — kab aur kyun, aaj samjho.`,
  points:[
    `**Samasya (reference ki baat):** [[function handleAdd() {...}]] component ke andar likha hai to **har render par ek naya function object** banta hai. JS me do alag function objects kabhi barabar nahi hote ([[() => {} === () => {}]] [[false]]). Isliye har render par [[handleAdd]] ka reference badalta hai, chahe wo kaam ek hi kare.`,
    `**Syntax:** [[const handleAdd = useCallback((id) => { ... }, [deps]);]]. Ye **wahi function** deta hai jab tak [[deps]] na badlein; badle to naya function. Asal me [[useCallback(fn, deps)]] = [[useMemo(() => fn, deps)]] — sirf function ke liye shortcut.`,
    `**Kab asar dikhta hai (3 jagah):** (1) function ko ek aise **child** ko prop me dena jo **[[React.memo]]** se lapeta hai (memo prop ko compare karta hai — function ka reference sthir ho to child skip hota hai). (2) function kisi **[[useEffect]]/[[useMemo]] ki dependency** ho. (3) **custom hook** jo functions return kare (users ke liye sthir rahein). Inke bina [[useCallback]] **kuch nahi** karta.`,
    `**[[React.memo]] ki do line me jaankari:** [[const Row = memo(function Row(props) {...})]] — jab uske **props wahi** ho (shallow compare) to React child ko dobara render **nahi** karta. Iska poora topic aage \"React Patterns\" chapter me aayega. Abhi bas itna: **[[memo]] + [[useCallback]] saath chalte hain.**`,
    `**Kab nahi:** native element par [[onClick={handle}]] ke liye [[useCallback]] **bekaar** hai ([[<button>]] re-render ka koi bojh nahi). Function banana khud **bahut sasta** hai; [[useCallback]] ka bhi apna kharcha hai. Bina [[memo]] child ke ya bina dependency use ke [[useCallback]] likhna sirf code ghana karta hai.`,
    `**Stale closure ka jaal:** [[useCallback]] function ko **us render ki values** ke saath pakad ke rakhta hai. Agar deps me value nahi di to function **purani value** par chalega. **Mazboot upaay:** [[setItems((prev) => ...)]] jaise **functional update** use karo — taaki function ko [[items]] chahiye hi nahi aur deps khaali ([[[]]]) rakh sako, aur function phir bhi sahi chale.`,
    `**Aur seedhe tareeke (pehle ye socho):** (a) agar function sirf effect me use ho to use **effect ke andar** hi likho. (b) agar function component ki kisi value par nirbhar nahi to usse **component ke bahar** (file ke upar) likh do — wo kabhi nahi badalta. (c) Tab bhi zaroorat ho to [[useCallback]].`,
    `**Naya zamana:** React ka **Compiler** build ke waqt aise [[useMemo]]/[[useCallback]] **apne aap** lagane ki koshish karta hai (verify karo apne project me). Compiler ho to haath se bahut kam likhna padta hai. Par ye sab samajhna isliye zaroori hai taaki tum purane code padh sako aur samajh sako ki andar kya hota hai.`],
  code:{demo:false, src:`import { useState, useCallback, memo } from "react";

// Child: memo se lapeta -> props wahi to dobara render nahi
const ProductRow = memo(function ProductRow({ product, onAdd }) {
  console.log("render:", product.name);
  return (
    <li>
      {product.name}
      <button type="button" onClick={() => onAdd(product.id)}>Cart me daalo</button>
    </li>
  );
});

function Shop({ products }) {
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState("light");     // alag state, rows se koi lena-dena nahi

  // Sthir function: deps khaali kyunki functional update use hua
  const handleAdd = useCallback((id) => {
    setCart((prev) => [...prev, id]);              // prev -> cart deps me nahi chahiye
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Theme: {theme}
      </button>
      <p>Cart: {cart.length}</p>
      <ul>
        {products.map((p) => <ProductRow key={p.id} product={p} onAdd={handleAdd} />)}
      </ul>
    </section>
  );
}
// handleAdd ke bina: theme badalte hi har ProductRow dobara render hota
// (kyunki onAdd ka reference har render par naya)`, note:`[[Theme]] dabane par [[Shop]] dobara chalta hai, par [[handleAdd]] ka reference wahi hai aur [[product]] wahi — isliye [[memo]] ke kaaran **koi [[ProductRow]] dobara render nahi hota.**`},
  mistakes:[
    `[[useCallback]] ko har function par lagana — khaaskar jab child [[memo]] me nahi hai ya function native [[button]] par jaa raha hai. Wahan [[useCallback]] **kuch nahi badalta**, bas kharcha badhata hai. Pehle dekho: kya sach me koi [[memo]] child ya effect-dependency hai?`,
    `Dependencies adhoori dena — function purani value par chalta hai (stale closure). Ya to sab deps do, ya functional update ([[setX(prev => ...)]]) se function ko value ki zaroorat hi mat padne do.`],
  quiz:[
    {q:`[[useCallback]] kya deta hai, aur ye kab asar dikhata hai?`, a:`Dependencies na badlein tab tak **wahi function reference** deta hai. Asar tab dikhta hai jab function (1) [[React.memo]] wale child ko prop jaaye, (2) kisi [[useEffect]]/[[useMemo]] ki dependency ho, ya (3) custom hook se return ho. Inke bina bekaar.`},
    {q:`Component me function har render par naya kyun ban jaata hai? [[useCallback]] ke bina bhi kab chinta nahi?`, a:`Component har render par poora chalta hai, to andar ka function **naya object** banta hai (naya reference). Agar function native element ([[<button onClick>]]) par jaa raha hai ya kisi [[memo]]/effect se judi nahi hai, to chinta nahi — function banana sasta hai.`}],
  recap:`[[useCallback(fn, deps)]] = function ka reference sthir rakhta hai. Sirf [[memo]] child, hook-dependency ya custom hook ke liye kaam ka; functional update se deps chhote rakho; har function par mat lagao.`,
  can:[`[[memo]] + [[useCallback]] se child ke faltu re-render roke sakte ho (aur Profiler se dekh sakte ho).`, `Kab [[useCallback]] bekaar hai ye pehchan kar bina zaroorat ke use nahi karoge.`]},

{ i:14, slug:'when-not-to-memoize', icon:'ban', title:'When NOT to memoize — profiler first, premature optimization is real',
  hook:`Tumhari **chhoti kirana dukaan** hai aur kisi ne salaah di: \"barcode scanner, computerized inventory, CCTV, aur 3 cashier lagwa lo — dukaan **tez** chalegi!\" Par tumhare paas din me **20 grahak** hi aate hain. Kharcha lakho me, fayda nahi ke barabar. Pehle dekhna chahiye: **bheed kahan hai? kahan deri ho rahi hai?** Agar deri sirf **ek counter** par hai, to wahi sudharo. **React me memoization ke saath bhi yahi hota hai.** [[useMemo]], [[useCallback]], [[memo]] har jagah lagaana **tez nahi, bhaari** code banata hai — aur kai baar **bug** bhi laata hai. Is page ka sabak: **pehle naapo, phir sochkar, aasaan upaay se sudharo; memoization aakhri hathiyar hai.** Isse tum \"over-engineering\" se bacha rahoge.`,
  points:[
    `**Sach ye hai:** zyadatar React apps **pehle se kaafi tez** hain. React ka dobara render karna sasta hai. Memoization ek dawa hai, **vitamin nahi** — jab bimari ho (sach me slowness ho) tab lo. \"Premature optimization is the root of all evil\" — pehle se jaldbaazi me optimize karna ek asli samasya hai.`,
    `**Memoization ka chhupa kharcha:** (1) har render par **dependencies compare** karne ka kaam. (2) **Yaad rakhne ki memory.** (3) **Code ghana** aur padhne me mushkil. (4) **Bug ka khatra** — dependency chhoot gayi to stale value. (5) Kai baar sach me **tez nahi** hota (agar props har baar badalte hi hain to memo ka koi fayda nahi).`,
    `**Pehle naapo — Profiler:** React DevTools ka **Profiler** (Record → app chalao → Stop) batata hai **kaunsa component kitna time** aur **kyun** render hua. Chrome ka **Performance** tab bhi. Dhyan: **production build** par (dev me StrictMode aur extra checks dheema karte hain) aur zaroorat par CPU ko **throttle** karke dekho. Asli sawal: **kya user ko sach me atakna mehsoos ho raha hai?** (~16 ms/frame ka dhyan.)`,
    `**Memo se pehle ke aasaan upaay (1) — state ko neeche le jao:** agar ek chhota input ya toggle ki state **upar** parent me hai, to har akshar par **poora parent** (aur uske bhaari bachche) dobara render hota hai. Us state ko **usi chhote component me** rakh do jo use istemal karta hai. Aksar bas itne se masla gayab.`,
    `**(2) [[children]] upar uthao:** [[<Layout><Heavy /></Layout>]] — [[Heavy]] ko parent ke state-wale component ke **bahar** bana ke [[children]] ki tarah do; state badalne par [[children]] ka reference wahi rehta hai, to [[Heavy]] dobara render nahi hota. **(3) Bhaari kaam render se hatao** ya chhota karo. **(4) Bade lists:** pagination ya **virtualization** ([[react-window]]). **(5) Tez typing:** [[useDeferredValue]]/debounce (aage ke topics). **(6) Sahi [[key]]** lagao.`,
    `**Kab memoization sahi hai:** (a) Profiler ne dikhaya ki **ek khaas calculation bhaari** hai → [[useMemo]]. (b) **Bhaari child** ko **sthir props** milte hain aur parent bahut render hota hai → [[memo]] + [[useCallback]]/[[useMemo]]. (c) **Reference ki sthirta** ek effect/hook ki sahi chalne ke liye zaroori hai. Aur jab lagao, **ek comment** likho ki kyun (taaki baad me koi hatane se na dare).`,
    `**React Compiler:** React ka **Compiler** (build-time tool) component ko padh kar zaroori jagah **apne aap memoize** kar deta hai (v1.0 pichhle saal aaya; **apne project me status verify karo**). Iska matlab, naye projects me haath se [[useMemo]]/[[useCallback]] likhna aur bhi kam ho gaya. Par Compiler ke saath bhi ye sab **samajhna** zaroori hai.`,
    `**Memo se \"bug chhupana\" mat karo:** infinite loop ya baar-baar chalne wala effect aksar **design ki galti** hota hai. [[useMemo]] lagakar use chhupaoge to bug chhup jaayega, khatam nahi hoga. Pehle **kaaran** samjho (Profiler/\"why did this render\"), phir tay karo ki upaay memo hai ya design.`],
  code:{demo:false, src:`import { useState } from "react";

// ---------- PEHLE: state upar, bhaari list har akshar par render ----------
function SlowPage({ items }) {
  const [text, setText] = useState("");           // har akshar par poora SlowPage render
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <HeavyList items={items} />                  // bekaar dobara render
    </div>
  );
}

// ---------- UPAAY 1: state ko neeche le jao (memo nahi!) ----------
function FastPage({ items }) {
  return (
    <div>
      <SearchBox />                                {/* state yahan, sirf yeh render hoga */}
      <HeavyList items={items} />                  {/* ab typing par render nahi hota */}
    </div>
  );
}
function SearchBox() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

// ---------- UPAAY 2: children upar uthao ----------
function Panel({ children }) {
  const [open, setOpen] = useState(false);          // state yahan badle ...
  return (
    <section>
      <button type="button" onClick={() => setOpen(!open)}>Toggle</button>
      {open && children}                            {/* ... par children ka reference wahi */}
    </section>
  );
}
// <Panel><HeavyList items={items} /></Panel>        // HeavyList Panel ke state se prabhavit nahi`, note:`Dono upaay me [[useMemo]]/[[useCallback]]/[[memo]] **kuch nahi** lagaya — fir bhi bekaar re-render band. Pehle ye socho, memoization baad me.`},
  mistakes:[
    `\"Kahin dheema na ho jaaye\" ke darr se **har** [[useMemo]]/[[useCallback]]/[[memo]] pehle se laga dena. Kharcha aur bug badhta hai, tez kuch nahi hota. **Pehle Profiler se naapo**, phir sahi jagah, sahi upaay lagao.`,
    `Memo ko \"jaadui ilaaj\" maan kar bug chhupana (infinite loop, baar-baar fetch). Kaaran dhoondho: aksar **object/function dependency**, ya state galat jagah. Aur memo tab bhi nahi chalega jab **props har baar sach me badalte** hain.`],
  quiz:[
    {q:`Memoization lagane se pehle kya-kya karoge? Do aasaan upaay batao jo memo ke bina kaam karte hain.`, a:`Pehle **Profiler se naapo** (production build, kaunsa component aur kyun). Aasaan upaay: (1) **state ko us chhote component me le jao** jo use istemal karta hai; (2) **[[children]] upar uthao** taaki state badalne par bhaari bachche dobara render na hon. (Aur pagination/virtualization, sahi key.)`},
    {q:`Memoization ke kharche kya hain? Kab sahi hai?`, a:`Dependencies compare karne ka kaam, memory, ghana code, aur stale-value ka bug. **Sahi tab** jab Profiler ne bhaari calculation/child dikhaya, ya reference ki sthirta effect/hook ke liye zaroori ho.`}],
  recap:`Pehle naapo (Profiler), phir aasaan upaay (state neeche, children upar, bade list ke liye virtualization), memoization aakhri. Premature memo = ghana code + bug; React Compiler zyadatar kaam khud kar deta hai.`,
  can:[`Profiler se asli slow component dhoondh kar sahi upaay (state neeche le jana) laga sakte ho.`, `\"Har jagah [[useMemo]] kyun nahi?\" ka jawab interview me aatmavishwas se de sakte ho.`]},

{ i:15, slug:'usecontext', icon:'users', title:'useContext — consume context without prop drilling',
  hook:`Tumhari **society me kisi ko ek zaroori sandesh** dena hai — jaise \"kal paani nahi aayega.\" **Tareeka 1:** tum har flat ke darwaze par jaakar sandesh dete ho, aur wo agle flat ko — **kaagaz ek flat se doosre flat tak haath-dar-haath** pahunchta hai. Beech ke flat walon ko is sandesh se koi lena-dena nahi, par wo **kaagaz le jaate** hain. Ye **prop drilling** hai. **Tareeka 2:** society ka **PA system (loudspeaker)** — ek jagah se bolo, aur jis flat ko **sunna ho wo sun le.** **Context wo PA system hai.** Data ko **ek jagah (Provider) se prasaarit** karo aur kisi bhi neeche ke component me [[useContext]] se seedha **\"suno\"**, beech ke components ko kaagaz thamaye bina. Theme, login wala user, bhasha — aisi cheezon ke liye ye kamaal hai.`,
  points:[
    `**Prop drilling kya hai:** data sabse upar hai aur sabse neeche wale component ko chahiye, beech ke 4-5 components ko props **sirf aage sarkaane** padte hain. Code ganda, badalna mushkil. **Pehle composition try karo** ([[children]] ya JSX ko prop me dena — Props topic ke deep section me), phir bhi bahut jagah chahiye to **Context**.`,
    `**Teen kadam:** **(1) Banao:** [[const ThemeContext = createContext(\"light\");]] (argument = **default value**). **(2) Do (Provide):** upar ek jagah [[<ThemeContext.Provider value={theme}> ... </ThemeContext.Provider>]]. (React 19 me seedha [[<ThemeContext value={theme}>]] bhi chalta hai — verify karo.) **(3) Lo (Consume):** neeche kisi bhi component me [[const theme = useContext(ThemeContext);]].`,
    `**Default value kab:** [[createContext(default)]] ka default sirf **tab** milta hai jab upar koi **Provider hi nahi** ho. Provider ho to uska [[value]] milta hai. Sabse paas wala Provider jeet-ta hai (nested providers override karte hain).`,
    `**Kaun re-render hota hai:** jab Provider ka [[value]] **badalta hai** ([[Object.is]]), to **us context ko padhne wale sabhi components** dobara render hote hain — chahe beech me [[memo]] ho. Isliye [[value]] ko **sambhal ke** do: [[value={{ theme, toggle }}]] har render par **naya object** ban-ta hai → har baar sab consumers re-render. **Ilaaj:** [[useMemo]] se object sthir karo, ya state aur functions ko **alag contexts** me baanto.`,
    `**Kab lo:** **kam badalne wala, bahut jagah chahiye** — theme (dark/light), bhasha, **logged-in user**, feature flags. **Kab nahi:** **tezi se badalne wala** data (mouse ki position, har akshar par badalne wala form input) ya bada list-state — wahan har badlav par saare consumers render honge. Aise me state ko paas rakho ya **state library** (Redux/Zustand) lo.`,
    `**Achha pattern — Provider component + custom hook:** [[ThemeProvider]] me [[useState]] rakho aur [[value]] do; ek [[useTheme()]] hook banao jo [[useContext]] bulaye **aur** agar Provider na mile to saaf error de ([[throw new Error(\"useTheme ko ThemeProvider ke andar chalao\")]]). Isse galti turant pakdi jaati hai.`,
    `**State + Context:** Provider ke andar [[useState]] ho, aur [[value]] me **value + badalne ka function** dono jaayein ([[{ theme, toggle }]]). Neeche ka consumer [[toggle()]] bulaye to Provider ki state badalti hai aur sab consumers naya theme dekhte hain. (Bade logic ke liye aage [[useReducer]] bhi saath me.)`,
    `**React 19 ka [[use]] (verify):** [[use(ThemeContext)]] bhi context padh sakta hai aur **condition/loop me** bulaya ja sakta hai (jabki [[useContext]] nahi). Abhi [[useContext]] seekho; wo har React version me hai. **Poora Context API pattern** (kab, kaise, performance) agle chapter ke \"Context API\" topic me aayega.`],
  code:{demo:false, src:`import { createContext, useContext, useState, useMemo } from "react";

// 1) BANAO
const ThemeContext = createContext(null);

// 2) PROVIDER component: state yahan, value sthir (useMemo)
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const value = useMemo(
    () => ({ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }),
    [theme]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// 3) CUSTOM HOOK: Provider na mile to saaf error
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === null) throw new Error("useTheme ko ThemeProvider ke andar chalao");
  return ctx;
}

// ---------- Kahin bhi neeche, bina prop drilling ----------
function ThemeButton() {
  const { theme, toggle } = useTheme();
  return <button type="button" onClick={toggle}>Abhi: {theme}</button>;
}
function Header() { return <header><ThemeButton /></header>; }   // beech ka component, koi prop nahi

function App() {
  return (
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
}`, note:`[[Header]] ko [[theme]] ka koi prop nahi diya — [[ThemeButton]] ne seedha [[useTheme()]] se liya. [[useMemo]] se [[value]] sthir hai, isliye faltu re-render nahi.`},
  mistakes:[
    `[[useContext]] bulana par Provider lagana bhool jaana — chup-chaap **default value** milti hai (ya [[null]] ho to crash). Provider ke andar hi component rakho aur custom hook me **error throw** karo taaki galti turant dikhe.`,
    `Provider me [[value={{ a, b }}]] seedha likhna (har render par naya object → sabhi consumers re-render), ya **tezi se badalne wala/bada data** context me daalna. [[useMemo]] se [[value]] sthir karo, contexts baanto, aur tez data ke liye state paas rakho ya library lo.`],
  quiz:[
    {q:`Prop drilling kya hai aur Context usse kaise bachata hai?`, a:`Data ko beech ke un components se **gujarna** padta hai jinhe uski zaroorat nahi. Context me ek jagah **Provider** se data deke neeche kisi bhi component me [[useContext]] se seedha le sakte ho.`},
    {q:`Context ke teen kadam batao. Provider ka [[value]] badalne par kya hota hai?`, a:`[[createContext]] → [[<Context.Provider value>]] → [[useContext(Context)]]. [[value]] badalne par us context ko padhne wale **sabhi consumers dobara render** hote hain — isliye [[value]] ko [[useMemo]] se sthir rakho.`}],
  recap:`Context = PA system. [[createContext]] → Provider se do → [[useContext]] se lo. Theme/user/language jaise kam badalne wale data ke liye; [[value]] sthir rakho; tez badalne wale data ke liye nahi.`,
  can:[`Ek [[ThemeProvider]] + [[useTheme]] hook banakar prop drilling hata sakte ho.`, `Context kab sahi hai aur kab nahi (re-render ke kaaran) — samjha sakte ho.`]},
];
