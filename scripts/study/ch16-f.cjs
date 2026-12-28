// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 20-22
module.exports = [
{ i:20, slug:'usedeferredvalue-usetransition', icon:'clock', title:'useDeferredValue, useTransition — concurrent features for UI responsiveness',
  hook:`Sadak par **traffic** socho. **Ambulance** (urgent) ko hamesha pehle raasta milta hai, aur **bhaari bus** (jo dheere chalti hai, kam urgent) thodi der ruk sakti hai. Agar bus ambulance ke aage aa jaaye aur sab ruk jaayein, to **jaan par ban sakti hai.** Tumhari React app me bhi do tarah ke update hote hain: **urgent** — user ne **type kiya, click kiya** (turant dikhna chahiye); aur **kam urgent** — 20,000 items ki **list dobara banana** (thoda ruk sakta hai). Agar bhaari list render hone me atak gayi, to **typing bhi atakti hai** — jaise ambulance bus ke peeche fans gayi. **useTransition** aur **useDeferredValue** React ko batate hain: \"ye bhaari update **kam urgent** hai — pehle urgent kaam nipta do, ye baad me, aur beech me koi urgent aaye to ise **rok do.**\" Is page me tum ye \"traffic police\" ka kaam seekhoge.`,
  points:[
    `**Samasya:** kuch renders **bhaari** hote hain (hazaaron rows filter karna, bhaari tab ka content). JavaScript **ek thread** par chalti hai — jab tak ye render chal raha hai, **browser typing/click ko jawab nahi de pata.** Natija: input me akshar dheere dikhte hain, UI \"jam\" jaati hai.`,
    `**Concurrent rendering (React 18):** React ab render ko **chhote tukdon me baant** sakta hai, **beech me rok** sakta hai, aur zaroorat par **chhod** bhi sakta hai — taaki urgent kaam (typing, click) pehle ho. Ye **asli parallel kaam nahi** hai (thread ek hi hai); React bas kaam ko **chatur tareeke se baant-ta** hai. Aur ye tab hi hota hai jab tum update ko **\"transition\" (kam urgent)** bata do.`,
    `**useTransition:** [[const [isPending, startTransition] = useTransition();]]. Jis [[setState]] ko kam urgent banana hai use [[startTransition(() => { setTab(\"posts\"); })]] me lapeto. Ab React us update ko **kam urgent** maanta hai: beech me user kuch click/type kare to **purana transition render rok** deta hai. [[isPending]] **true** hota hai jab transition chal raha hai — us par spinner ya halka dhundhla UI dikhao.`,
    `**useTransition ke niyam:** (1) [[startTransition]] ke andar **state updates** hi do (aur wo bhi sidha). (2) **Input ki apni [[value]] ka update transition me mat daalo** — input ko **turant** badalna hi chahiye, nahi to typing me deri lagegi. Input ki value normal update, **dikhne wali bhaari list** ki state transition me. (3) [[isPending]] nahi chahiye to bina hook ke seedha [[import { startTransition } from \"react\"]] bhi chalta hai. (React 19 me [[startTransition]] **async function** bhi le sakta hai — verify karo.)`,
    `**useDeferredValue:** [[const deferred = useDeferredValue(value);]] — ye [[value]] ki ek **\"peeche chalne wali\" copy** deta hai. Jab [[value]] badalti hai, pehle **purani** [[deferred]] rehti hai (aur urgent kaam turant ho jaata hai), phir React **background me** nayi value ke saath dobara render karta hai. Input [[value]] se, bhaari list [[deferred]] se banao: typing turant, list thodi der baad.`,
    `**Kab kaunsa:** jab **tum khud [[setState]] bulate ho** (tab-switch, button) → **[[useTransition]]**. Jab **value kahin aur se aati hai** (props se, ya aisi state jise wrap karna aasaan nahi) → **[[useDeferredValue]]**. Dono ka asar milta-julta hai. [[useDeferredValue]] ke saath bhaari child ko **[[memo]]** karo, taaki jab [[deferred]] nahi badla to wo bachcha re-render skip kare.`,
    `**Debounce se farak:** **debounce** ek **tay samay (jaise 300ms)** tak ruk-ta hai — phir bhi bhaari render ek baar **poora atakata** hai. **Deferred/transition** koi tay deri nahi rakhte, **tez computer par turant dikhte hain**, aur chal rahe render ko **beech me rok** sakte hain. Par ye **network requests kam nahi karte** — API call kam karni ho to debounce hi lo.`,
    `**Dhyan — ye kaam ko tez nahi karte:** render ka **kul time wahi** hai; bas **urgent kaam ko pehle** mauka milta hai. Agar render khud bahut bhaari hai to pehle uski **bhaar kam** karo (virtualization, state neeche). Staleness dikhana ho to [[query !== deferredQuery]] se halka dhundhla/\"updating...\" dikhao ([[aria-busy]] bhi lagao).`,
    `**Suspense ke saath:** transition ke andar state badalne par agar naya content load ho raha hai, to React **purana UI dikhata rehta hai** aur phir naya laga deta hai — beech me \"loading...\" ka jhatka nahi aata. (Suspense ka poora topic aage ke chapter me.) **React 19 note:** [[useDeferredValue(value, initialValue)]] ka dusra argument bhi aaya hai — verify karo.`],
  code:{demo:false, src:`import { useState, useDeferredValue, useTransition, memo } from "react";

const items = Array.from({ length: 20000 }, (_, i) => "Item " + i);

// Bhaari list: memo -> deferred value nahi badli to dobara render nahi
const BigList = memo(function BigList({ query }) {
  const rows = items.filter((s) => s.toLowerCase().includes(query.toLowerCase()));
  return (
    <ul>
      {rows.slice(0, 500).map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
});

// ---------- useDeferredValue ----------
function Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);      // peeche chalti copy
  const stale = query !== deferredQuery;

  return (
    <div>
      <label htmlFor="s">Khojo</label>
      <input id="s" value={query} onChange={(e) => setQuery(e.target.value)} />   {/* turant */}
      <div style={{ opacity: stale ? 0.5 : 1 }} aria-busy={stale}>
        <BigList query={deferredQuery} />                {/* baad me */}
      </div>
    </div>
  );
}

// ---------- useTransition ----------
function Tabs() {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();

  function choose(next) {
    startTransition(() => setTab(next));                // kam urgent
  }
  return (
    <div>
      <button type="button" onClick={() => choose("home")}>Home</button>
      <button type="button" onClick={() => choose("posts")}>Posts (bhaari)</button>
      {isPending && <span role="status">Load ho raha hai...</span>}
      {tab === "posts" ? <BigList query="" /> : <p>Namaste</p>}
    </div>
  );
}`, note:`Input turant badalta hai; bhaari list [[deferredQuery]] se thodi der baad. Tab badalne par bhi purani tab rukti nahi — [[isPending]] se halka sanket.`},
  mistakes:[
    `Input ki **apni value** ka [[setState]] [[startTransition]] me daal dena — typing me deri aati hai (input ko turant badalna hi hota hai). Input normal rakho; **bhaari dikhne wali state** ko transition/deferred karo.`,
    `Maan lena ki ye render tez kar dete hain ya network calls kam karte hain. Ye sirf **urgent kaam ko pehle** jagah dete hain. Bhaari child ko [[memo]] karo (warna deferred ka fayda nahi), render ki bhaar kam karo, aur API calls ke liye debounce lo.`],
  quiz:[
    {q:`[[useTransition]] aur [[useDeferredValue]] kis samasya ko hal karte hain, aur kab kaunsa lete ho?`, a:`Bhaari render ki wajah se **urgent updates (typing/click) atak** jaate hain. Ye React ko batate hain ki bhaari update **kam urgent** hai. **[[useTransition]]** jab tum khud [[setState]] bulate ho (tab switch); **[[useDeferredValue]]** jab value kahin aur se aati ho / wrap karna mushkil ho (props, input ka query).`},
    {q:`Debounce aur [[useDeferredValue]] me kya farak hai?`, a:`Debounce **tay deri** tak ruk-ta hai aur phir bhi ek baar poora render atakata hai; [[useDeferredValue]] koi tay deri nahi rakhta, tez machine par turant dikhta hai aur chal rahe render ko **rok** sakta hai. Par ye API calls kam nahi karta — wahan debounce.`}],
  recap:`Urgent (typing, click) pehle, bhaari render baad me. [[useTransition]] (apna [[setState]] wrap) ya [[useDeferredValue]] (value ki peeche chalti copy); input ko turant rakho, bhaari list [[memo]] ke saath; ye speed nahi, responsiveness dete hain.`,
    can:[`Bhaari list ke search me typing ko smooth rakhne ke liye [[useDeferredValue]] laga sakte ho.`, `Tab/page switch ko [[useTransition]] se baant kar [[isPending]] sanket de sakte ho.`]},

{ i:21, slug:'build-custom-hooks', icon:'tool', title:'Build: useFetch, useLocalStorage, useDebounce, useWindowSize, useMediaQuery, useOnClickOutside',
  hook:`**Mixer-grinder** me ek hi **motor** hota hai, aur uske upar alag-alag **jar** (chutney, juice, atta) lagte hain. Motor ek baar banta hai; jar badalte rehte hain. **Custom hook wahi motor hai:** ek **dobara kaam aane wali logic** (state + effect + cleanup) jise tum kai components me **bina copy-paste** ke laga sakte ho. Component = jar (dikhne wala UI), hook = motor (peeche ki taaqat). Is chhote project me tum **chhe kaam ke hooks** banaoge — **[[useFetch]], [[useLocalStorage]], [[useDebounce]], [[useWindowSize]], [[useMediaQuery]], [[useOnClickOutside]]** — jo is chapter ke saare topics (state, effect, cleanup, ref, deps) ek saath kaam me laayenge. Real projects me ye hooks roz milte hain, aur interview me \"ek custom hook likho\" ka seedha jawab hain.`,
  points:[
    `**Custom hook kya hai:** ek **function jiska naam [[use]] se shuru** ho aur jo andar **doosre hooks** ([[useState]], [[useEffect]]...) bulaye. Iska maqsad **logic share** karna hai — **state share nahi.** Do components me wahi hook bulaoge to **dono ki state alag-alag** hogi (har call ke apne hooks hain).`,
    `**Rules:** (1) naam **[[use]] + Bada letter**. (2) Rules of Hooks wahi — **top level** par, condition/loop me nahi. (3) **Return kuch bhi** ho sakta hai — ek value, array ([[[value, setValue]]]) ya object ([[{ data, loading, error }]]). (4) Har chhoti cheez ke liye hook mat banao — jab **logic dohrai** ya UI se alag karni ho tab.`,
    `**Setup:** [[npm create vite@latest hooks-lab]] (React, JS). [[src/hooks/]] folder me **har hook ki alag file** ([[useDebounce.js]]...). [[App.jsx]] me ek **playground** banao jahan chhe ke chhe dikhein. **Checklist ke saath chalo:** naam, cleanup, dependencies, shuruaati value, SSR-surakshit (window par jaane se pehle check), kam re-render.`,
    `**1) [[useDebounce(value, delay)]]:** value ki **ek peeche-chalti copy** jo [[delay]] ms baad hi badalti hai. State + [[useEffect]] me [[setTimeout]], aur **cleanup me [[clearTimeout]]** (taaki tez typing me purane timer radd hon). Search box ke saath: [[const q = useDebounce(query, 400)]] aur API call [[q]] par.`,
    `**2) [[useLocalStorage(key, initial)]]:** [[useState]] jaisa, par value **[[localStorage]]** me bhi bachti hai. **Lazy initializer** se shuruat me padho ([[try/catch]] + [[JSON.parse]], kyunki storage khali/kharab ya band ho sakta hai). Value badalne par [[JSON.stringify]] karke likho. Functional update ([[setValue(prev => ...)]]) bhi chalne do. **Bonus:** doosre tab ka badlav [[storage]] event se sunna.`,
    `**3) [[useWindowSize()]]:** [[{ width, height }]] state; [[useEffect]] me [[resize]] listener **aur cleanup me remove**. Shuruat [[window.innerWidth]] se (SSR me window na ho to [[0]]). **4) [[useMediaQuery(query)]]:** [[window.matchMedia(query)]] se [[matches]] boolean; [[change]] event sunna aur cleanup. (Behtar, bade tareeke se ye [[useSyncExternalStore]] ka kaam hai — aage ke chapter me; verify karo.)`,
    `**5) [[useOnClickOutside(ref, handler)]]:** dropdown/modal ke **bahar click** par band karne ke liye. [[document]] par [[mousedown]] aur [[touchstart]] sunte hain; **agar click [[ref.current]] ke andar nahi** ([[!ref.current.contains(e.target)]]) to [[handler]] bulao. **Cleanup me dono listener hatao.** Dhyan: [[handler]] har render par naya ho sakta hai — use **ref me rakho** ya [[useCallback]] se, warna listener baar-baar lagta/hatta hai.`,
    `**6) [[useFetch(url)]]:** [[{ data, loading, error }]] lautaye. [[useEffect]] me [[AbortController]], [[res.ok]] check, [[try/catch/finally]], aur cleanup me [[abort()]] ([[AbortError]] ko galti mat maano). [[[url]]] dependency. **Seemaayein yaad rakho:** cache nahi, retry nahi — asli app me TanStack Query/SWR. Ye isliye banate hain taaki andar ka kaam samajh aaye.`,
    `**Test aur interview:** playground me har hook ko chalao, DevTools me Hooks dekho. (Hooks ko alag test karne ke liye React Testing Library ka [[renderHook]].) **Zubani jawab:** \"Custom hook ek [[use]] naam ka function hai jo hooks bulakar **logic** share karta hai, state nahi. Main usme cleanup, sahi dependencies aur safe shuruaati value ka dhyan rakhta hoon, aur component ko sirf UI ke liye chhodta hoon.\"`],
  code:{demo:false, src:`import { useState, useEffect, useRef } from "react";

// 1) useDebounce
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);                   // purana timer radd
  }, [value, delay]);
  return debounced;
}

// 2) useLocalStorage
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage band */ }
  }, [key, value]);
  return [value, setValue];
}

// 3) useWindowSize
export function useWindowSize() {
  const get = () => ({ width: window.innerWidth, height: window.innerHeight });
  const [size, setSize] = useState(get);
  useEffect(() => {
    const onResize = () => setSize(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

// 4) useMediaQuery
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

// 5) useOnClickOutside
export function useOnClickOutside(ref, handler) {
  const latest = useRef(handler);
  useEffect(() => { latest.current = handler; });     // hamesha taaza handler
  useEffect(() => {
    function listener(e) {
      if (!ref.current || ref.current.contains(e.target)) return;
      latest.current(e);
    }
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref]);
}

// 6) useFetch
export function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setState({ data: null, loading: true, error: null });
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Server: " + res.status);
        setState({ data: await res.json(), loading: false, error: null });
      } catch (e) {
        if (e.name !== "AbortError") setState({ data: null, loading: false, error: e });
      }
    }
    load();
    return () => controller.abort();
  }, [url]);
  return state;
}

// ---------- Playground ----------
// const [name, setName] = useLocalStorage("name", "");
// const q = useDebounce(name, 400);
// const { width } = useWindowSize();
// const isMobile = useMediaQuery("(max-width: 600px)");
// const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
// const boxRef = useRef(null); useOnClickOutside(boxRef, () => setOpen(false));`, note:`Har hook me **cleanup** hai (timer, listener, abort) aur **dependencies** saaf. [[useOnClickOutside]] me handler ko ref me rakha taaki listener baar-baar na lage.`},
  mistakes:[
    `Maan lena ki do components me wahi custom hook ([[useLocalStorage]]) bulaane se **state live share** hogi. **Nahi** — har call ki state alag hai (sirf storage me value wahi). Live share chahiye to Context ya [[storage]] event/library lo.`,
    `Cleanup bhool jaana ([[clearTimeout]], [[removeEventListener]], [[abort]]) ya dependencies galat dena (jaise [[useOnClickOutside]] me inline handler ko deps me daalna — listener har render par lagta/hatta hai). Har hook me pooch lo: **kya kuch chalta rehta hai jise band karna hai?**`],
  quiz:[
    {q:`Custom hook kya share karta hai aur kya nahi? Naam ka niyam?`, a:`**Logic** share karta hai, **state nahi** — har component ki call ki state alag hoti hai. Naam **[[use]] + Bada letter** ([[useFetch]]) aur Rules of Hooks wahi.`},
    {q:`[[useDebounce]] andar se kaise kaam karta hai, aur cleanup kyun zaroori hai?`, a:`Ek state me value ki copy rakhta hai aur [[useEffect]] me [[setTimeout]] se [[delay]] baad use update karta hai. Cleanup me [[clearTimeout]] se **purana timer radd** hota hai, isliye tez typing me sirf **aakhri value** hi aage jaati hai.`}],
  recap:`Custom hook = [[use]] naam ka function jo hooks bulakar logic share kare. Chhe hooks — debounce, localStorage, window size, media query, click-outside, fetch — me cleanup, sahi deps aur safe shuruaati value ka dhyan.`,
  can:[`In chhe hooks me se kam se kam teen (debounce, localStorage, click-outside) bina dekhe likh sakte ho.`, `Cleanup aur dependencies ke bina custom hook ki kya galtiyan hoti hain ye bata sakte ho.`]},

{ i:22, slug:'interview-rules-of-hooks', icon:'help', title:'Interview: Rules of hooks. Why can hooks not be called conditionally?',
  hook:`Bank me **locker ki row** dekho — **locker number 1, 2, 3...** Tumhe pata hai ki tumhara saaman **\"teesre number wale locker\"** me hai. Manager tumhe **number se** hi pehchanta hai, naam se nahi. Ab socho ek din bank beech ka **locker number 2 chhod kar** ginti kare — to jo pehle locker 3 tha wo ab **2 ban gaya**, aur tumhe **kisi aur ka saaman** mil jaayega! **React hooks ka storage bilkul aisa hai** — React ko hooks ka **naam nahi, sirf order** pata hai: \"is component ka pehla hook, dusra hook, teesra hook.\" Isiliye hooks **condition me nahi** bulaye jaate. Ye interview ka **bahut pasandida sawal** hai — aur aksar log sirf \"rule hai\" bol kar atak jaate hain. Is page me tum **kyun** ka asli jawab, ek saaf dhaancha aur follow-up sawal seekhoge.`,
  points:[
    `**Sawal kya hai:** interviewer do cheezein jaanna chahta hai — (1) **Rules of Hooks kya hain?** (2) **Hooks condition me kyun nahi bula sakte?** Dusra sawal asli hai: wo dekhta hai ki tumhe **andar ki kahani** (React hooks ko kaise yaad rakhta hai) pata hai ya sirf rata hua rule.`,
    `**Jawab ka dhaancha (30-60 second):** (1) **Rules** — do niyam. (2) **Kyun** — React hooks ko **bulane ke order** se yaad rakhta hai. (3) **Kya galat hoga** — order badla to state galat hook ko mil jaayegi / error. (4) **Ilaaj** — condition hook ke andar ya alag component. (5) **ESLint** ka zikr. Is order me bolo.`,
    `**Rules (ek saans me):** hooks sirf **function component ya custom hook** ke andar bulao, aur sirf **top level** par — **if/loop/nested function/try-catch/early return ke baad nahi.** (Poora detail is chapter ke pehle topic me.)`,
    `**Andar kya hota hai (core):** har component ke liye React ek **list** (linked list) rakhta hai jisme har hook ka **\"khana (cell)\"** hota hai — usme us hook ki state/ref/effect rakhi hoti hai. **Pehli render** me jaise-jaise hooks bulte hain, khane order se bante jaate hain: pehla [[useState]] = khana 0, doosra hook = khana 1... **Agli render** me React **order se** padhta hai: \"pehla hook call → khana 0, doosra → khana 1.\" Koi **naam ya key nahi** — sirf **position.**`,
    `**Tod ka udaharan (trace):** **Render 1:** [[useState(\"A\")]] → khana 0; [[if (flag) useState(\"B\")]] chala → khana 1; [[useEffect]] → khana 2. **Render 2 (ab [[flag]] false):** [[useState(\"A\")]] → khana 0 (theek); [[if]] chhoota (kuch nahi bulaya); [[useEffect]] ab **khana 1** padhta hai — par wahan to **B ki state** rakhi hai! Type match nahi → React **error** deta hai: \"Rendered fewer hooks than expected\" (ya \"more hooks\"; dev me \"React has detected a change in the order of Hooks\").`,
    `**Yahi design kyun?** (a) **Aasaan API** — hooks ko naam dene nahi padte ([[useState(\"count\")]] jaisa). (b) **Naam takrane ka darr nahi** — do custom hooks me same naam ki state hui to bhi alag. (c) **Custom hooks aasani se jud-te hain** — ek custom hook ke andar ke hooks bhi isi ek order wali list me lagte hain. Iska **keemat** ye hai ki order **sthir** rakhna padta hai — isi liye rules.`,
    `**Ilaaj ke tareeke:** (1) **Shart hook ke andar:** [[useEffect(() => { if (flag) {...} }, [flag])]]. (2) **Hook ko hamesha bulao, phir condition:** saare hooks upar, [[return]] baad me. (3) **Alag component:** jis hisse ko hook chahiye use alag child banao aur condition se dikhao — child ke hooks apne aap surakshit. (4) **Loop:** har item ke liye **child component** (uske apne hooks).`,
    `**Follow-up sawal (taiyar raho):** \"Hook ka naam [[use]] se kyun?\" — **lint aur convention**, ESLint isi se pehchanta hai. \"Do components wahi custom hook bulayein to state share hoti hai?\" — **nahi**, har call ke apne khane. \"Effect ke **andar** [[if]] likh sakte ho?\" — **haan**, wo hook bulana nahi, hook ke **callback ka andar** hai. \"Kya koi hook condition me chalta hai?\" — React 19 ka **[[use]]** API alag tarah se bana hai aur condition/loop me chal sakta hai (par try/catch me nahi — verify).`,
    `**Aam galtiyan jawab me:** (1) bas \"React allow nahi karta\" bol dena, **mechanism** nahi batana. (2) [[if]] ko **kahin bhi** mana bata dena (effect ke callback ke andar condition theek hai). (3) \"Naam se pehchanta hai\" bol dena (galat — **order** se). (4) ESLint ka zikr na karna.`,
    `**Zubani jawab (yaad karo, apne shabdon me bolo):** \"Hooks sirf function components ya custom hooks me, aur sirf top level par bulaye jaate hain — condition, loop ya nested function me nahi. Wajah ye hai ki React har component ke hooks ko **bulane ke order** se ek list me yaad rakhta hai; har render par wo pehle hook ko pehle khane se, dusre ko dusre se milata hai. Agar kisi render me condition ki wajah se ek hook chhoot jaye, to baad ke sab hooks ek khana khisak jaate hain aur galat hook ko galat state mil jaati hai — React tab error deta hai. Isliye condition hook ke **andar** lagate hain ya hook ko alag component me le jaate hain, aur ESLint ka rules-of-hooks plugin ye galtiyan pehle hi pakad leta hai.\"`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

// ---------- GALAT: order badal jaata hai ----------
function Bad({ flag }) {
  const [a, setA] = useState("A");                 // khana 0
  if (flag) {
    const [b, setB] = useState("B");               // kabhi khana 1, kabhi nahi
  }
  useEffect(() => {});                             // kabhi khana 2, kabhi khana 1  -> TOD
  return <p>{a}</p>;
}
// Render 1 (flag=true):  khana0=A, khana1=B, khana2=effect
// Render 2 (flag=false): khana0=A, effect ko khana1 mil gaya (jisme B hai) -> error
//   "Rendered fewer hooks than expected"

// ---------- SAHI 1: shart hook ke ANDAR ----------
function Good1({ flag }) {
  const [a] = useState("A");
  useEffect(() => {
    if (flag) console.log("flag on");              // condition callback ke andar: theek
  }, [flag]);
  return <p>{a}</p>;
}

// ---------- SAHI 2: alag component, condition se dikhao ----------
function Child() {
  const [b] = useState("B");                       // Child ke apne hooks, hamesha same order
  return <p>{b}</p>;
}
function Good2({ flag }) {
  const [a] = useState("A");
  return <div><p>{a}</p>{flag && <Child />}</div>;
}`, note:`Hooks **naam se nahi, order se** yaad kiye jaate hain. Order sthir rakho: shart hook ke andar, ya alag component.`},
  mistakes:[
    `Jawab me sirf \"rule hai, React allow nahi karta\" kehna. Interviewer **kyun** sunna chahta hai: hooks **bulane ke order** se list me yaad kiye jaate hain; order badla to state galat hook ko mil jaati hai. **Mechanism** batao.`,
    `Ye keh dena ki [[if]] hooks ke saath kabhi nahi chal sakta (effect ke callback me bhi nahi) ya \"hooks naam se pehchane jaate hain.\" Sahi: condition **hook ke andar** (callback me) theek hai; **hook bulana** condition me galat; aur pehchaan **order** se hoti hai, naam se nahi.`],
  quiz:[
    {q:`Hooks conditionally kyun nahi bula sakte? Ek vaakya me jawab do.`, a:`React har component ke hooks ko **bulane ke order** se ek list me yaad rakhta hai; condition se order badla to baad ke hooks ek khana khisak jaate hain aur **galat hook ko galat state** mil jaati hai (error: \"Rendered fewer hooks than expected\").`},
    {q:`Agar kisi hook ko kisi shart par hi chalana ho to kya karoge?`, a:`Hook ko **hamesha bulao** aur **shart uske andar** lagao (jaise [[useEffect]] ke callback me [[if]]), ya jis hisse ko hook chahiye use **alag child component** me daal kar condition se dikhao. Loop me har item ke liye alag component.`}],
  recap:`Hooks order se yaad kiye jaate hain, naam se nahi — isliye top level par, har render me ek hi order me. Jawab ka dhaancha: rules → kyun (order list) → tod ka udaharan → ilaaj → ESLint.`,
  can:[`Interview me \"hooks conditionally kyun nahi\" ka mechanism ke saath saaf jawab de sakte ho.`, `Galat hook-order wale code ko pehchan kar do tareeke se theek kar sakte ho.`]},
];
