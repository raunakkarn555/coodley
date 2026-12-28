// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 4-7
module.exports = [
{ i:4, slug:'useeffect', icon:'zap', title:'useEffect — runs after render, side effects: fetch, subscriptions, timers',
  hook:`Maan lo tumne **shaadi ka card chhapwaya**. Card chhapna = tumhara asli kaam (**render** — screen par kya dikhega ye tay karna). Card chhapne ke **baad** tum kuch **bahar ki duniya ke kaam** karte ho: courier se bhejna, WhatsApp par photo daalna, relatives ko phone. Ye kaam card ke **chhapne ka hissa nahi** — ye **side kaam (side effect)** hain, jo card ready hone ke **baad** hote hain. **useEffect wahi \"baad ke kaam\" ka dabba hai:** component screen par aa jaaye, **uske baad** React tumhara diya hua code chalata hai — server se data lana, timer lagana, tab ka title badalna, kisi cheez ko \"subscribe\" karna. Is page me tum seekhoge: effect kab chalta hai, kis kaam ke liye hai, aur sabse zaroori — **kis kaam ke liye nahi hai.**`,
  points:[
    `**Side effect kya hai:** wo kaam jo component ke **hisaab-kitaab (render) ke bahar** ki duniya ko chhoota hai: **server se data lana ([[fetch]])**, **timer ([[setInterval]])**, **subscription** (WebSocket, event listener), **browser tab ka title** ([[document.title]]), **[[localStorage]]**, analytics. **Render ko pure rakhna hota hai** (wahi props/state → wahi JSX), isliye ye kaam render ke andar nahi, **effect me** likhte hain.`,
    `**Syntax:** [[useEffect(() => { ...kaam... });]] — ek function do. React us function ko **render hone ke baad** (screen/DOM update hone ke baad, aam taur par browser ke paint ke baad) chalata hai. Isliye effect user ko **rokta nahi** — pehle screen dikhti hai, phir kaam.`,
    `**Sahi soch (mental model):** \"component ki **lifecycle ghatna** (mount/update/unmount) par code chalao\" nahi — balki **\"render ke baad, bahar ki duniya ko is component ke saath sync karo.\"** Yaani tum batate ho **kis cheez se sync karna hai** (jaise \"title = count ke hisaab se\") aur React tay karta hai kab chalana hai. Is soch se effect ke saare niyam samajh aate hain.`,
    `**Kab chalta hai (timeline):** (1) component render hota hai (tumhara function chalta hai). (2) React DOM ko update karta hai. (3) Browser screen banata hai. (4) **Ab effect chalta hai.** Pehli baar (mount) ke baad **zaroor** chalta hai; uske baad kab-kab chalega ye **dependency array** tay karta hai (agla topic). **Bachche ke effects pehle, parent ke baad** chalte hain.`,
    `**StrictMode me dev me do baar:** development me [[<StrictMode>]] mount par effect ko **chalata, band karta ([[cleanup]]), phir dobara chalata** hai — ye jaanchne ke liye ki tumhara effect \"dobara chalne\" ke liye safe hai ya nahi. **Sirf dev me hota hai**, production me nahi. Console me log do baar dikhe to ghabrao mat; agar kuch do baar hone se **toot** raha hai to cleanup chahiye (aage ka topic).`,
    `**Effect kab NAHI lagana (sabse zaroori):** (1) **Jo value props/state se nikal sakti ho** use effect me [[setState]] se mat banao — render me seedha nikalo: [[const total = price * qty;]]. Effect me banaoge to extra render aur bug. (2) **User ke kaam par jo karna hai** (button click par form bhejna) wo **event handler** me likho, effect me nahi. (3) Prop badalne par state reset karna ho to [[key]] lagao. (4) Ek effect doosre ko trigger kare, wo state badle, teesra effect... — ye chain mat banao. React ke docs ka naam hi hai: **\"You Might Not Need an Effect.\"**`,
    `**Effect ka callback sync hota hai:** [[useEffect(async () => ...)]] **nahi** likhte (async topic me kaaran). Effect kuch **return** kare to wo **cleanup function** hona chahiye (agla-agla topic).`,
    `**Data lana (fetch) effect me?** Seekhne ke liye theek hai (hum agle topics me karenge). Par asli app me **fetch ko effect me haath se** sambhalne me dikkatein aati hain (cache nahi, baar-baar fetch, race condition). Isliye bade projects me **TanStack Query / SWR** ya framework ke data tools lete hain. Pehle effect me karna seekho, taaki andar ka tareeka samajh aaye.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // EFFECT 1: browser tab ka title count ke saath sync karo
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);                       // count badle tabhi dobara

  // EFFECT 2: sirf pehli baar (mount) ke baad ek message
  useEffect(() => {
    console.log("Component screen par aa gaya");
  }, []);

  console.log("render hua, count =", count);   // ye PEHLE chalta hai, effect BAAD me

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Click: {count}
    </button>
  );
}

// ---------- effect NAHI chahiye (derived value) ----------
function Cart({ price, qty }) {
  // GALAT: const [total, setTotal] = useState(0); useEffect(() => setTotal(price * qty), [price, qty]);
  const total = price * qty;          // SAHI: render me hi nikaalo
  return <p>Total: {total}</p>;
}`, note:`Console me order dekho: pehle \"render hua\", fir effect ka kaam. Dev me (StrictMode) mount wala log do baar bhi aa sakta hai — normal hai.`},
  mistakes:[
    `Jo value render me seedha nikal sakti hai ([[total = price * qty]], [[fullName]], filtered list) use [[useEffect]] + [[setState]] se banana. Isse **extra render** hota hai aur sync bigadta hai. **Derived data render me nikalo**, state/effect me nahi.`,
    `User ke kaam ka logic effect me daal dena: [[setSubmitted(true)]] karke effect me form bhejna. Click/submit par jo hona hai wo **event handler** me likho. Effect **bahar ki duniya se sync** ke liye hai, har baat ke liye nahi.`],
  quiz:[
    {q:`[[useEffect]] kab chalta hai aur kis kaam ke liye hai?`, a:`**Render ke baad** (DOM update ke baad). Side effects ke liye — fetch, timer, subscription, [[document.title]], [[localStorage]] — yaani component ko **bahar ki duniya ke saath sync** karne ke liye.`},
    {q:`Do cheezein batao jinke liye effect nahi lagana chahiye.`, a:`(1) **Derived data** jo props/state se render me nikal sakta hai. (2) **Event ka kaam** (click/submit par kuch karna) — wo event handler me. (Aur effect-ki-chain, prop badalne par state reset — [[key]] se.)`}],
  recap:`Effect = render ke baad bahar ki duniya se sync. Fetch/timer/subscription/title ke liye; derived data aur event ka kaam effect me nahi. Dev me StrictMode effect do baar chalata hai.`,
  can:[`[[useEffect]] se [[document.title]] jaisa chhota sync likh sakte ho aur render/effect ka order samjha sakte ho.`, `\"Kya ye effect me chahiye?\" — ye sawal khud se pooch kar galat effects hata sakte ho.`]},

{ i:5, slug:'useeffect-dependencies', icon:'sliders', title:'useEffect dependencies — [] once, [dep] on change, none on every render',
  hook:`Tumhare mobile me **alarm** lagana socho. Teen tarah ke alarm: **\"har ghante\"** (hamesha), **\"sirf ek baar, kal subah\"** (ek hi baar), aur **\"jab bhi meri train ka time badle\"** (kisi cheez ke badalne par). **useEffect ki dependency list (doosra argument) isi alarm ka setting hai:** effect **kab dobara chalega** ye tum us se batate ho. Par ek fark hai — yahan setting tum **apni marzi se nahi** chunte; **effect ke andar jo cheezein tum use karte ho, wahi dependency hain.** Isi niyam ko na samajhne se React ke sabse zyada bug aate hain (purani value, infinite loop). Aaj ye pakka samajh lo.`,
  points:[
    `**Teen roop:** (1) **bina array** — [[useEffect(fn)]] → **har render ke baad** chalta hai. (2) **khaali array** — [[useEffect(fn, [])]] → **sirf pehli baar** (mount) ke baad. (3) **array me values** — [[useEffect(fn, [a, b])]] → **pehli baar, aur jab bhi [[a]] ya [[b]] badle.** React purani aur nayi value ko [[Object.is]] se compare karta hai.`,
    `**Asli niyam — dependency chunna nahi, batana hai:** effect ke **andar** jo bhi **reactive value** padhi (props, state, aur component ke andar bane variables/functions), wo **sab dependency array me honi chahiye.** Tum \"main sirf [] rakhunga\" nahi chun sakte, jab andar [[userId]] padh rahe ho. Is niyam ko ESLint ka **[[exhaustive-deps]]** lagu karwata hai.`,
    `**Dependency kam di to — stale closure:** effect me [[userId]] padha par array me nahi diya (ya [[]] diya). Effect sirf pehli baar chala, aur wahan ka [[userId]] **purana** rahega — user badalne par naya data nahi aayega. Lint ki warning ko [[eslint-disable]] se chup mat karao; **code ka design sudharo.**`,
    `**Dependency zyada/ugli di to — baar-baar ya infinite loop:** **object, array, function** jo component ke andar banaye gaye hain, **har render par naye** ban jaate hain (naya reference) — to dependency me daalne par effect **har render par** chalta hai. Agar effect state badalta hai, to loop: render → effect → setState → render → ... **Ilaaj:** (a) object ki **sirf wahi primitive field** lo ([[user.id]], [[filters.page]]). (b) object/function ko effect ke **andar** banao. (c) jo kabhi nahi badalta use **component ke bahar** rakho. (d) zarurat ho to [[useMemo]]/[[useCallback]] (aage ke topics).`,
    `**Kaun si cheezein dependency nahi hotin:** **[[ref.current]]** (ref badalne par re-render nahi hota), **setter functions** ([[setCount]] jaise — React unhe stable rakhta hai), module ke **bahar ke constants/imports**. Baaki sab reactive hain.`,
    `**Aam udaharan:** [[useEffect(() => { fetch(\"/api/user/\" + userId) ... }, [userId])]] — id badli to naya data. [[useEffect(() => { document.title = count }, [count])]]. [[useEffect(() => { join(roomId); return () => leave(roomId); }, [roomId])]] — room badla to purane se nikal ke naye me jao.`,
    `**Infinite loop ki pehchaan:** effect me [[setState]] hai aur deps me wahi state ya koi naya object/array hai, ya **deps array hi nahi hai.** Browser tab bhaari ho jaata hai. Pehle pooch lo: kya ye effect sach me chahiye (kahin derived data to nahi)?`,
    `**Naya aur upyogi (verify karo):** kabhi effect ke andar ek aisi value padhni hoti hai jo badalne par effect **dobara nahi chalana chahiye** (jaise log me latest theme). Aise \"event jaisa\" logic ke liye React 19.2 me **[[useEffectEvent]]** aaya hai. Naye React me docs dekhna; abhi bas pata ho ki aisa rasta hai. **Dev me [[[]]]** wale effect bhi StrictMode me do baar chalte hain.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

function Demo({ userId }) {
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);

  // 1) Bina array: HAR render ke baad
  useEffect(() => {
    console.log("har render ke baad");
  });

  // 2) []: sirf pehli baar
  useEffect(() => {
    console.log("sirf mount ke baad");
  }, []);

  // 3) [userId]: userId badle tab (aur pehli baar)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/" + userId)
      .then((r) => r.json())
      .then(setUser);
  }, [userId]);                 // effect ke andar userId padha -> deps me hona zaroori

  return <button type="button" onClick={() => setCount(count + 1)}>{count}</button>;
}

// ---------- OBJECT DEPENDENCY KA JAAL ----------
function Bad({ page }) {
  const [data, setData] = useState([]);
  const options = { page };                // har render par NAYA object
  useEffect(() => {
    fetch("/api?page=" + options.page).then((r) => r.json()).then(setData);
  }, [options]);                           // har render par chalega -> setData -> render -> loop
  return null;
}
function Good({ page }) {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("/api?page=" + page).then((r) => r.json()).then(setData);
  }, [page]);                              // primitive dependency: sirf page badle tab
  return null;
}`, note:`Rule: effect ke andar jo reactive value padhi, wahi array me. Object/array/function nayi ban-ti rehti hain, isliye unki jagah unki **primitive fields** ya **component ke bahar** ki cheezein lo.`},
  mistakes:[
    `**[[[]]]** rakh dena jabki effect ke andar props/state use ho rahe hain — effect purani value pakde rehta hai (stale closure) aur user/id badalne par data nahi badalta. Dependencies me wo **sab** daalo jo andar padhi gayi hain; lint ki warning ko band mat karo.`,
    `Component ke andar bane **object/array/function** ko dependency me daalna aur effect me [[setState]] karna — **infinite loop**. Dependency me **primitive field** ([[user.id]]) do, ya object ko effect ke andar banao, ya [[useMemo]]/[[useCallback]] lo.`],
  quiz:[
    {q:`Dependency array ke teen roop aur har ka matlab batao.`, a:`**Array nahi** → har render ke baad. **[[[]]]** → sirf mount ke baad ek baar. **[[[a, b]]]** → pehli baar aur jab [[a]]/[[b]] badle. (Compare [[Object.is]] se.)`},
    {q:`Effect me [[setState]] ho aur deps me ek naya object ho to kya hoga? Ilaaj?`, a:`Object har render par naya reference hai, to effect har render chalega aur [[setState]] se render phir hoga — **infinite loop**. Ilaaj: primitive field ko dependency banao, ya object ko effect ke andar banao, ya [[useMemo]] se stable rakho.`}],
  recap:`Dependencies = effect ke andar padhi gayi reactive values ki list — chunne ki cheez nahi. [[[]]] sirf tab jab andar kuch reactive ho hi na. Object/function ki jagah primitive; lint ki baat maano.`,
  can:[`Effect ke teen roop sahi jagah laga sakte ho aur [[exhaustive-deps]] warning ka matlab samajh kar theek kar sakte ho.`, `Infinite loop aur stale closure ke kaaran pehchan kar ilaaj bata sakte ho.`]},

{ i:6, slug:'useeffect-cleanup', icon:'rotate', title:'useEffect cleanup — return function for unsubscribe/clearInterval/abort',
  hook:`Hotel me **check-out** karte waqt tum kya karte ho? **AC band, light band, chabi wapas** — taaki agle guest ke liye kamra **saaf aur tayyar** ho. Agar tum sab chalta chhod ke chale jao, to agle guest ko ghar jaisa **chalta AC aur band chaabi** milegi. **useEffect ka cleanup bilkul check-out hai:** effect ne jo kuch shuru kiya (timer, listener, subscription), jab effect **dobara chalne wala** ho ya component **hatne wala** ho, to React pehle tumhara \"**band karne wala**\" code chalata hai. Warna timers ke dher lag jaate hain, ek hi event par kai baar code chalta hai, aur memory leak hota hai. Aao dekhein cleanup kaise likhte hain aur kab chalta hai.`,
  points:[
    `**Cleanup kya hai:** effect function se **ek function return** karo — wo cleanup hai: [[useEffect(() => { ...setup...; return () => { ...undo...; }; }, [deps])]]. Setup me jo kiya, cleanup me wahi **ulta** karo.`,
    `**Kab chalta hai (timeline):** **Mount:** setup chalta hai. **Dependency badli:** pehle **purana cleanup** (purani values ke saath), phir **naya setup**. **Unmount (component hata):** aakhri cleanup. Yaani cleanup = \"agla effect chalne se pehle, aur hatne par.\"`,
    `**Timer:** [[const id = setInterval(tick, 1000); return () => clearInterval(id);]]. Cleanup ke bina har render/dependency-badlaav par **ek aur timer** chalu ho jaata hai — dher saare timers, count tez-tez badhne lagta hai.`,
    `**Event listener:** [[window.addEventListener(\"resize\", onResize); return () => window.removeEventListener(\"resize\", onResize);]]. **Dhyan:** [[removeEventListener]] ko **wahi function reference** chahiye jo [[addEventListener]] me diya tha — isliye handler ko effect ke andar ek naam se banao, anonymous nahi.`,
    `**Subscription/WebSocket/chat room:** [[const conn = connect(roomId); return () => conn.disconnect();]]. [[roomId]] badla to pehle purane room se **nikalna**, phir naye me **judna** — cleanup + setup ka yahi kaam hai.`,
    `**Fetch rokna:** [[const controller = new AbortController(); fetch(url, { signal: controller.signal }); return () => controller.abort();]]. Component hatne ya input badalne par purani request **radd**. (Abort par aayi [[AbortError]] ko ignore karna hota hai — agle topic me.)`,
    `**StrictMode ka test:** dev me React **setup → cleanup → setup** chalata hai taaki tum dekh sako ki cleanup sahi hai. Agar tumhara effect **do baar chalne par** kuch alag ho jaata hai (do connections, do timers), to **cleanup galat ya gayab** hai. React ko mat rokna — cleanup theek karo.`,
    `**Har effect ko cleanup nahi chahiye:** [[document.title = ...]] ya ek baar ka hisaab — ise kuch \"undo\" nahi karna. Cleanup tab jab effect ne **chalte rehne wali cheez** shuru ki (timer, listener, subscription, connection, in-flight request). Aur cleanup **us render ki values** ko pakadta hai jisme wo bana tha — isiliye purane room se sahi nikalta hai.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

// 1) TIMER
function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);              // cleanup: timer band
  }, []);
  return <p>{now.toLocaleTimeString()}</p>;
}

// 2) EVENT LISTENER (same function reference)
function WindowWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    function onResize() { setW(window.innerWidth); }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return <p>Chaudai: {w}px</p>;
}

// 3) CHAT ROOM: roomId badle to purana room chhodo, naya joro
function Chat({ roomId }) {
  useEffect(() => {
    const conn = createConnection(roomId);       // (kalpanik function)
    conn.connect();
    return () => conn.disconnect();
  }, [roomId]);
  return <h2>Room: {roomId}</h2>;
}

// 4) FETCH ABORT
function User({ id }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/users/" + id, { signal: controller.signal })
      .then((r) => r.json()).then(setUser)
      .catch((e) => { if (e.name !== "AbortError") console.error(e); });
    return () => controller.abort();
  }, [id]);
  return <p>{user ? user.name : "Load ho raha hai..."}</p>;
}`, note:`Setup me jo shuru kiya, cleanup me wahi band. Timeline: mount → setup; dependency badli → cleanup(purana) + setup(naya); unmount → cleanup.`},
  mistakes:[
    `Cleanup likhna hi bhool jaana — [[setInterval]]/[[addEventListener]]/subscription ke saath. Natija: timers ke dher, ek event par kai baar code, memory leak. Jo cheez effect me **shuru** ho use cleanup me **band** karo.`,
    `[[removeEventListener]] me **doosra function** dena (anonymous arrow ya naya function), isliye listener hat hi nahi paata. Handler ko effect ke andar ek **naam wale function** me rakho aur **wahi** add aur remove me do.`],
  quiz:[
    {q:`Cleanup function kab-kab chalta hai?`, a:`(1) Dependency badalne par, **naya effect chalne se pehle** (purani values ke saath). (2) **Component hatne (unmount)** par. Mount par sirf setup chalta hai.`},
    {q:`StrictMode me effect do baar kyun chalta dikhta hai? Ye hume kya sikhata hai?`, a:`Dev me React **setup → cleanup → setup** chalata hai, ye jaanchne ke liye ki tumhara cleanup sahi hai. Agar do baar chalne par kuch toot-ta (do timers/connections) hai to cleanup adhoora hai — use theek karo, StrictMode nahi.`}],
  recap:`Effect jo shuru kare, cleanup use band kare — timer, listener, subscription, fetch. Cleanup dependency badalne se pehle aur unmount par chalta hai; StrictMode isi ki jaanch karta hai.`,
  can:[`Timer, event listener, subscription aur fetch ke liye sahi cleanup likh sakte ho.`, `Cleanup kab chalta hai aur StrictMode ka double-run kyun aata hai — samjha sakte ho.`]},

{ i:7, slug:'useeffect-async', icon:'clock2', title:'useEffect with async — create async function inside, invoke it',
  hook:`Maan lo tumne **Zomato par khana order** kiya. Delivery wale ko aane me thoda time lagega. Tum **darwaze par khade intezaar nahi karte** — tum apna kaam karte ho, aur jab khana aaye tab khate ho. Ab socho tumne ek **order cancel karke naya order** kar diya, par purana wala delivery bhi **late se aa gaya** — agar tum use bhi le lo to **galat khana** mil jaayega! **Effect me async kaam (fetch) bilkul aisa hi hai.** Effect ka function khud \"intezaar\" (async) nahi ho sakta, isliye hum **andar ek alag async function** banate hain. Aur jab input tezi se badalta hai, to **purana jawab naye ke upar na chhap jaaye** (race condition) iska dhyan rakhna padta hai. Yahi is page ka poora vishay hai.`,
  points:[
    `**Effect ka callback [[async]] nahi:** [[useEffect(async () => { ... })]] **galat** hai. [[async]] function hamesha **Promise** return karta hai, aur React effect se sirf **kuch nahi ya cleanup function** expect karta hai. Isse cleanup kaam nahi karega aur React warning dega.`,
    `**Sahi pattern:** effect ke **andar** ek [[async function]] banao aur use turant **bula do**: [[useEffect(() => { async function load() { ... } load(); }, [id]);]]. Ya [[.then()]] chain bhi chalti hai. Bahar ka effect function sync rehta hai, aur tum cleanup bhi return kar sakte ho.`,
    `**Teen halat ki state:** data lane me **loading**, **error**, **data** — teeno ko sambhalo: [[const [data, setData] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(null);]]. Aur UI me teeno dikhao (pichhle chapter ki conditional rendering). Loading par [[role=\"status\"]], error par [[role=\"alert\"]].`,
    `**[[try/catch/finally]]:** network band, JSON galat — kuch bhi ho sakta hai. [[try { ... } catch (e) { setError(e) } finally { setLoading(false) }]]. **Dhyan:** [[fetch]] **404/500 par reject nahi karta** — [[res.ok]] khud check karo aur [[throw new Error(...)]] karo. ([[fetch-api]] topic yaad karo.)`,
    `**Race condition (purana jawab naye ko mita de):** user ne tezi se id 1 → 2 badla. Request-1 dheere aayi, request-2 pehle. Natija: screen par **id 1 ka data id 2 ke header ke saath**. **Ilaaj 1 — ignore flag:** [[let ignore = false;]] ... [[if (!ignore) setData(json)]] aur cleanup me [[ignore = true]]. **Ilaaj 2 — AbortController:** cleanup me [[controller.abort()]] aur [[AbortError]] ignore karo. Dono tareeke chalte hain; abort network bhi bachata hai.`,
    `**Dev me do baar fetch:** StrictMode ki wajah se mount par request do baar jaati dikhegi. **Ye sirf dev me hai** aur cleanup (ignore/abort) ki wajah se sahi chalta hai. Isko \"theek\" karne ke liye StrictMode mat hatao.`,
    `**Effect me fetch ki seemaayein:** cache nahi, wahi data baar-baar, \"waterfall\" (ek ke baad ek), error/retry haath se. **Bade app me TanStack Query / SWR** ya framework ke loaders lo; React ka naya [[use]] + [[Suspense]] bhi hai (aage ke chapter). Is chapter ke aakhri project me hum apna [[useFetch]] banayenge, jisme ye sab ek jagah hoga.`,
    `**IIFE bhi chalta hai:** [[(async () => { ... })();]] effect ke andar. Par naam wala [[async function load()]] padhne me saaf hota hai. Aur [[setState]] unmount ke baad bulana React 18 me warning nahi deta, par **purane/bekaar jawab ko ignore** karna phir bhi zaroori hai.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

function UserCard({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();        // purani request radd karne ke liye

    async function load() {                          // async function ANDAR banao
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users/" + userId,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Server error: " + res.status);   // fetch 404 par reject nahi karta
        const data = await res.json();
        setUser(data);
      } catch (e) {
        if (e.name !== "AbortError") setError(e);     // abort ko galti mat maano
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();                                          // aur use BULAO
    return () => controller.abort();                 // cleanup: id badle/unmount par radd
  }, [userId]);

  if (loading) return <p role="status">Load ho raha hai...</p>;
  if (error) return <p role="alert">Dikkat: {error.message}</p>;
  return <h2>{user.name}</h2>;
}

// GALAT:  useEffect(async () => { ... }, []);   // async callback`, note:`Teen cheezein yaad: (1) async function **andar**, (2) [[res.ok]] check, (3) cleanup me [[abort()]] taaki purana jawab naye ko na mitaye.`},
  mistakes:[
    `[[useEffect(async () => { ... })]] likhna. Callback Promise return karta hai, cleanup kaam nahi karta aur React warning deta hai. **Andar [[async function]] banao aur bulao.**`,
    `Race condition ka dhyan na rakhna aur [[res.ok]] check na karna. Tez badalte input me purana jawab naye ke upar chhap jaata hai, aur 404/500 par bhi [[res.json()]] chal kar galat UI dikhta hai. **[[AbortController]]/ignore flag** aur **[[res.ok]]** dono lagao.`],
  quiz:[
    {q:`Effect me async kaam kaise karte hain, aur [[useEffect(async () => ...)]] kyun galat hai?`, a:`Effect ke **andar** ek [[async function]] banao aur use call karo. Seedha [[async]] callback Promise return karta hai, jabki React sirf cleanup function ya kuch nahi expect karta — cleanup toot jaata hai.`},
    {q:`Race condition kya hai aur kaise rokte ho?`, a:`Tez badalte input me **purani request ka jawab naye ke baad aakar** state ko overwrite kar deta hai. Cleanup me [[ignore = true]] flag lagao ya [[AbortController.abort()]] karo (aur [[AbortError]] ignore karo).`}],
  recap:`Effect callback async nahi — andar async function banao aur bulao. Loading/error/data teeno sambhalo, [[res.ok]] check karo, aur cleanup me abort/ignore se race condition roko.`,
  can:[`Effect me safe tareeke se data la kar loading/error/data teeno dikha sakte ho.`, `Race condition aur [[useEffect(async ...)]] ki galti dost ko samjha kar theek kar sakte ho.`]},
];
