// Stage 1.4 · Chapter c1-4-2 (Browser Storage & APIs) · topics 0-5
module.exports = [
{ i:0, slug:'localstorage', icon:'box', title:'localStorage — setItem, getItem, removeItem, clear — persists',
  hook:`Tumhare ghar me ek **chhoti si almari** hai jisme tum apni zaroori cheezein rakhte ho — chaabi, diary, thoda paisa. Tum ghar se bahar jao, wapas aao, kal aao, hafte baad aao — **almari wahin hai, cheezein wahin hain**, jab tak tum khud na hatao. **localStorage browser ki aisi hi almari hai**, jo har website ko milti hai. Tum usme chhoti-chhoti cheezein ("mera theme dark hai", "mera naam Raj hai", "to-do list") **likh kar rakh sakte ho**, aur tab band karke, browser band karke, computer restart karke bhi wo **wahin milti hain**. Pichhle chapter ke to-do app me tumne dekha tha ki refresh par list gayab ho jati thi — localStorage usi ka hal hai. Par is almari ke kuch **niyam** hain (sirf text rakhti hai, chhoti hai, aur **taala nahi hai**), jo samajhna zaroori hai.`,
  points:[
    `**localStorage kya hai:** browser ke andar ek **chhota key-value store** (naam → value ki jodi), jo **page band hone par bhi bacha rehta hai**. Har **website (origin)** ka apna alag dabba hota hai. Ye JavaScript ke [[window]] me pehle se milta hai — kuch install nahi karna. **Origin** = **protocol + domain + port** ([[https://coodley.in]]). [[http://coodley.in]] aur [[https://coodley.in]] alag origins hain, isliye dono ka storage **alag** hai.`,
    `**5 mukhya methods:** **[[localStorage.setItem("key", "value")]]** — likho/badlo. **[[localStorage.getItem("key")]]** — padho (nahi mila to **[[null]]**). **[[localStorage.removeItem("key")]]** — ek hatao. **[[localStorage.clear()]]** — **is origin ka sab kuch** hata do (savdhan!). **[[localStorage.key(i)]]** aur **[[localStorage.length]]** — kitni chaabiyan hain aur i-th ka naam. Shortcut: [[localStorage.theme = "dark"]] bhi chalta hai par **methods behtar** hain (kyunki [[length]], [[key]] jaise naam takra sakte hain).`,
    `**Sirf STRING rakhta hai (sabse bada gotcha):** jo bhi do, wo **string ban jata hai**. [[setItem("age", 25)]] → [[ "25" ]]. Array/object do to [[ "[object Object]" ]] ban jata hai — kaam ka nahi! **Isliye:** likhte waqt **[[JSON.stringify(data)]]**, padhte waqt **[[JSON.parse(text)]]**. Number chahiye to [[Number(...)]]; boolean ke liye [[=== "true"]] (kyunki [[ "false" ]] string truthy hai!).`,
    `**Padhne ka surakshit tareeka:** [[getItem]] na milne par [[null]] deta hai, aur [[JSON.parse(null)]] [[null]] hi deta hai (crash nahi), par **kharab/purana text** par [[JSON.parse]] **error phenkta hai**. Isliye ek chhota helper: [[function read(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } }]]. Aur likhne ka bhi [[try/catch]] — **quota bhar jaye ya private mode ho** to error aata hai.`,
    `**Limit — lagbhag 5 MB:** har origin ko aam taur par **~5 MB** milte hain (browser ke hisaab se thoda alag). Zyada likhne par **[[QuotaExceededError]]** aata hai. Isliye localStorage me **chhoti cheezein** rakho (settings, chhoti list) — bade data (photos, bahut saari rows) ke liye **IndexedDB** (agle-agle topic me).`,
    `**Synchronous hai (dhyan do):** [[getItem]]/[[setItem]] **turant kaam karte hain aur page ko roke rakhte hain** (main thread block). Chhote data me farak nahi padta, par **bahut bade string** ko baar-baar likhoge to page atakega. Har keypress par likhne ki jagah thoda ruk kar likho (**debounce**).`,
    `**Kab tak rehta hai:** jab tak **user khud hataye** (browser ka "clear site data") ya tum code se hatao. Koi expiry **nahi** hoti. Agar tumhe "7 din baad khatam" chahiye to value ke saath ek **time** bhi rakho: [[{ value, expires: Date.now() + 7*864e5 }]] aur padhte waqt jaanch lo. Private/incognito me session ke baad saaf ho jata hai, aur kuch browsers ek lambe waqt tak site na kholne par bhi data hata sakte hain.`,
    `**[[storage]] event — dusre tab ko khabar:** jab ek tab localStorage badalta hai, to **usi origin ke baaki tabs** me [[window]] par **[[storage]] event** aata hai ([[e.key]], [[e.oldValue]], [[e.newValue]]). **Jis tab ne badla usme ye event nahi aata.** Isse do tabs ko sync rakhna aasaan hai (jaise ek tab me logout/theme badalte hi doosre me bhi). [[window.addEventListener("storage", (e) => {...})]].`,
    `**Security — localStorage taala-band nahi hai:** (1) **Koi bhi JS** jo tumhare page par chal rahi ho (apni, third-party, ya **XSS** se aayi hui) use padh sakti hai. Isliye **password, login token, card number, personal data kabhi mat rakho.** (2) User khud DevTools se dekh/badal sakta hai — isliye jo bhi padho use **bharose ke layak mat maano** (jaise "isAdmin": "true"). (3) Login ke liye **HttpOnly cookie** behtar hai (cookies wale topic me). Aur **Web Workers / Service Workers me localStorage nahi milta**.`],
  code:{demo:false, src:`// 1) likho aur padho (sirf string)
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));       // "dark"
console.log(localStorage.getItem("nahi-hai"));    // null

// 2) number string ban jata hai
localStorage.setItem("visits", 5);
console.log(typeof localStorage.getItem("visits"));  // "string"
console.log(Number(localStorage.getItem("visits")) + 1);  // 6

// 3) object/array ke liye JSON
const todos = [{ id: 1, text: "Doodh", done: false }];
localStorage.setItem("todos", JSON.stringify(todos));
const back = JSON.parse(localStorage.getItem("todos"));
console.log(back[0].text);                         // "Doodh"

// 4) safe padhne/likhne ke helpers
function read(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : JSON.parse(v);
  } catch { return fallback; }                     // kharab JSON ya storage band
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }                          // quota bhar gaya / private mode
}
write("prefs", { lang: "hi", fontSize: 18 });
console.log(read("prefs", {}).lang);               // "hi"

// 5) hatana
localStorage.removeItem("theme");
console.log(localStorage.length);                  // baaki chaabiyon ki ginti
// localStorage.clear();                           // is origin ka SAB kuch hata deta hai

// 6) dusre tab me badlav ki khabar
window.addEventListener("storage", (e) => {
  console.log(e.key, ":", e.oldValue, "->", e.newValue);
});`, note:`localStorage **sirf string** rakhta hai — object ke liye [[JSON.stringify]] / [[JSON.parse]], aur har padhna-likhna [[try/catch]] me.`},
  mistakes:[
    `Array/object ko seedha [[setItem("todos", todos)]] karna. Wo [[ "[object Object]" ]] ban jata hai aur data khatam. Likhte waqt [[JSON.stringify]], padhte waqt [[JSON.parse]] lagao. Aur [[ "false" ]] string ko boolean samajhna ([[if (localStorage.getItem("dark"))]] hamesha true) — [[=== "true"]] se tulna karo.`,
    `Login token, password ya personal data localStorage me rakhna. Page par chalne wali koi bhi script (XSS se aayi hui bhi) use padh leti hai. Aise secret ke liye **HttpOnly cookie**. Aur [[JSON.parse]] / [[setItem]] ko bina [[try/catch]] ke chalana — private mode ya bhare quota par page tut sakta hai.`],
  quiz:[
    {q:`localStorage me object kaise rakhte aur padhte hain, aur kyun?`, a:`localStorage **sirf string** rakhta hai. Likhte waqt [[JSON.stringify(obj)]], padhte waqt [[JSON.parse(text)]]. Seedha object doge to [[ "[object Object]" ]] ban jata hai.`},
    {q:`localStorage me kaun si cheezein nahi rakhni chahiye, aur [[storage]] event kab aata hai?`, a:`Password, token, personal/secret data nahi — koi bhi script (XSS) ise padh sakti hai. [[storage]] event **usi origin ke doosre tabs** me aata hai jab ek tab data badalta hai (badalne wale tab me nahi).`}],
  recap:`localStorage = origin-wise, persistent key-value (setItem/getItem/removeItem/clear). Sirf string — JSON.stringify/parse. ~5 MB, synchronous, quota/private mode ke liye try/catch. storage event dusre tabs ko khabar deta hai. Secret data nahi; workers me nahi.`,
  can:[`localStorage me data likh, padh, hata sakte ho (JSON ke saath)`, `Limit, sync hona aur [[QuotaExceededError]] jaise jaal bata sakte ho`, `Kya rakhna aur kya nahi (security) tay kar sakte ho, aur [[storage]] event se tabs sync kar sakte ho`] },

{ i:1, slug:'sessionstorage', icon:'clock2', title:'sessionStorage — same API, cleared on tab close',
  hook:`Tumne kabhi **railway station par "clock room" (cloak room)** me saaman rakha hai? Tumhe ek **parchi** milti hai, aur jab tak tumhara **safar (session)** chalta hai saaman surakshit hai. Safar khatam, parchi khatam, saaman bhi gaya. **sessionStorage** bilkul aisa hai: localStorage jaisa hi, par uska **jeevan sirf ek tab ke safar jitna** hai. Tab band karte hi sab saaf. Aur har tab ka **apna alag** dabba — ek hi site do tabs me khol lo to dono ka sessionStorage **alag** rahega. Ye un cheezon ke liye bahut kaam ka hai jo **thodi der ke liye** yaad rakhni hain: aadhi bhari hui form, abhi ka filter, abhi ka step.`,
  points:[
    `**sessionStorage kya hai:** localStorage ka **chhota bhai**: wahi key-value store, wahi API, par data **sirf us tab (browsing session) tak** rehta hai. Tab ya window band hote hi data **apne aap hat jata hai**. Ye bhi **origin-wise** hai (protocol+domain+port).`,
    `**API bilkul wahi:** [[sessionStorage.setItem(k, v)]], [[getItem(k)]], [[removeItem(k)]], [[clear()]], [[key(i)]], [[length]]. Values yahan bhi **sirf string** — object ke liye [[JSON.stringify]] / [[JSON.parse]]. Jo localStorage ke topic me seekha wo sab yahan lagta hai (null, try/catch, quota ~5 MB).`,
    `**Kitna der rehta hai:** (1) **page refresh** par **bacha rehta hai**. (2) **Tab band** → khatam. (3) Usi tab me **doosre page par jao** (same origin) to bacha rehta hai. (4) **Naya tab** me wahi site kholo → **naya, khali** storage. (5) Browser band-kholne par ("restore tabs" se) kuch browsers use wapas laate hain — iski guarantee **mat** maano.`,
    `**Har tab ka apna dabba:** ek hi site do tabs me khuli ho to dono ke sessionStorage **alag** hain — ek tab ka data doosre me nahi dikhta. Isiliye ye [[storage]] event se tabs sync karne ke liye **nahi** (wo localStorage ka kaam hai). **Tab ko duplicate** karo to us waqt ka data **copy** ho jata hai (par uske baad dono alag chalte hain). Link se [[target="_blank"]] naya tab kholne par aam taur par **naya khali** storage milta hai.`,
    `**Kaun si cheezein yahan rakhni chahiye:** (1) **form ka draft** (user ne aadha likha, galti se refresh ho gaya, to bacha lo); (2) **abhi ka UI halat**: kaun sa tab khula, filter, sort, scroll position, accordion; (3) **multi-step form** ka beech ka data; (4) **ek baar dikhane wale** messages ("welcome banner dekh liya"); (5) **redirect ke baad wapas kahan jana hai** wo URL.`,
    `**localStorage vs sessionStorage — chunav ka seedha niyam:** "kya ye user ko **kal bhi** yaad rehna chahiye?" → **localStorage** (theme, language, saved list). "Kya ye sirf **abhi ke kaam** ke liye hai?" → **sessionStorage** (draft, step, filter). Sochte raho: user ko surprise kya karega — "main kal aaya aur mera filter wahi laga hai" ya "main wapas aaya to sab reset"?`,
    `**Form draft ka pattern:** input par [[input]] event me (thoda ruk kar — debounce) [[sessionStorage.setItem("draft", textarea.value)]]; page khulte hi [[textarea.value = sessionStorage.getItem("draft") ?? ""]]; **safal submit par** [[removeItem("draft")]]. Dhyan: **password field ka draft kabhi nahi** rakhna.`,
    `**Security aur jaal:** localStorage jaisi hi baatein: **XSS koi bhi script padh sakti hai**, isliye secret nahi. Aur ye bhi **workers me nahi**. Kabhi-kabhi [[iframe]] ke andar alag-alag origins ka storage alag hota hai (third-party iframe me block bhi ho sakta hai). Aur **private/incognito** me bhi ye kaam karta hai par session ke saath saaf.`],
  code:{demo:false, src:`// HTML: <textarea id="note"></textarea>  <form id="f">...</form>

// 1) wahi API, bas jeevan ek tab ka
sessionStorage.setItem("step", "2");
console.log(sessionStorage.getItem("step"));     // "2"  (refresh par bhi rahega)
sessionStorage.removeItem("step");

// 2) object ke liye JSON (localStorage jaisa)
sessionStorage.setItem("filter", JSON.stringify({ tag: "js", sort: "new" }));
const filter = JSON.parse(sessionStorage.getItem("filter") ?? "{}");
console.log(filter.tag);                          // "js"

// 3) form draft: aadha likha hua bacha lo
const note = document.getElementById("note");
note.value = sessionStorage.getItem("draft") ?? "";        // page khulte hi wapas bharo

let timer;
note.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {                                // thoda ruk kar likho (debounce)
    sessionStorage.setItem("draft", note.value);
  }, 300);
});

document.getElementById("f").addEventListener("submit", () => {
  sessionStorage.removeItem("draft");                       // submit ho gaya, draft hatao
});

// 4) dono ka farak ek line me
localStorage.setItem("language", "hi");        // kal bhi yaad rahe
sessionStorage.setItem("openTab", "pricing");  // sirf abhi ke tab ke liye`, note:`Wahi API, bas **tab band hote hi saaf**. Draft/filter/step jaisi **thodi der ki** cheezein yahan, "kal bhi yaad rahe" wali localStorage me.`},
  mistakes:[
    `Settings jaise theme/language sessionStorage me rakhna, aur phir "naya tab kholne par sab reset kyun?" par ulajhna. Jo cheez **kal bhi** yaad rehni chahiye wo localStorage me rakho.`,
    `Do tabs ke beech data share karne ke liye sessionStorage use karna ya [[storage]] event ki ummeed rakhna. Har tab ka sessionStorage **alag** hai. Tabs sync karne ho to localStorage + [[storage]] event (ya [[BroadcastChannel]]).`],
  quiz:[
    {q:`sessionStorage aur localStorage me kya farak hai?`, a:`API wahi hai. **localStorage** tab/browser band hone par bhi rehta hai (jab tak hataya na jaye); **sessionStorage** sirf us **tab** tak, tab band hote hi saaf. Aur har tab ka sessionStorage alag hai.`},
    {q:`Sessionstorage ke 2 achhe use batao.`, a:`(1) **Form draft** bachana (galti se refresh par bhi). (2) **Abhi ka UI halat** — filter, sort, multi-step form ka step, scroll position.`}],
  recap:`sessionStorage = localStorage ki tarah key-value (sirf string), par jeevan ek tab ka (refresh par rehta, tab band par saaf) aur har tab ka alag. Draft, filter, step ke liye; "kal bhi chahiye" ho to localStorage. Secret data nahi.`,
  can:[`localStorage aur sessionStorage me sahi chunav kar sakte ho`, `Form draft bachane ka pattern (debounce + submit par hatana) likh sakte ho`, `Tabs ke beech alag-alag storage ka matlab samjha sakte ho`] },

{ i:2, slug:'indexeddb', icon:'table', title:'IndexedDB — async, large amounts of structured data',
  hook:`localStorage ek **chhoti almari** thi. Par maan lo tumhe **poora godown (warehouse)** chahiye: hazaron saamaan, har ek par label, aur "sirf laal dabbe wale nikalo" jaisa **turant search**. Tum saamaan ek-ek karke almari me gin kar nahi rakhoge. Tumhe chahiye **aisa godown jisme alag-alag shelves (object stores)**, har saamaan ka apna **number (key)**, aur **index-register** ho. **IndexedDB browser ka wahi godown hai**: bahut zyada data, **objects seedha** (JSON banaye bina), **tez search**, aur **page ko roke bina** (asynchronous). Iska ek hi nuksan hai — iska **raw API thoda bhaari** hai (callbacks/events), isliye zyadatar log iske upar ek **chhota wrapper (Dexie)** use karte hain.`,
  points:[
    `**IndexedDB kyun, localStorage kyun nahi:** localStorage me (1) sirf string, (2) ~5 MB, (3) synchronous (page rokta hai), (4) search nahi (sab padho phir khud filter karo). **IndexedDB:** (1) **objects, arrays, Date, Blob, File** seedha (structured clone), (2) **bahut zyada jagah** (disk ka bada hissa — kai sau MB se GB tak, browser tay karta hai), (3) **asynchronous** (page nahi atakta), (4) **indexes** se tez search, (5) **transactions** (ya poora kaam, ya kuch nahi).`,
    `**Bhasha ke shabd:** **Database** (ek naam + version, jaise [[coodley-db]] v1). **Object store** = table jaisa dabba ([[todos]], [[users]]). **Record** = ek item (JS object). **Key** = har record ka unique pehchaan — ya to **keyPath** (object ki ek property, jaise [[id]]) ya **autoIncrement** (apne aap 1, 2, 3...). **Index** = kisi aur property par tez search ka register (jaise [[done]] par). **Transaction** = ek saath hone wale kaamon ka package (readonly ya readwrite).`,
    `**Database kholna aur banana:** [[const req = indexedDB.open("naam", version)]]. Ye **turant result nahi deta** — ek **request** deta hai jis par events aate hain: **[[onupgradeneeded]]** (pehli baar ya version badhne par — yahin [[createObjectStore]] aur [[createIndex]] karte hain; **structure sirf yahin badalta hai**), **[[onsuccess]]** (khul gaya — [[req.result]] me [[db]]), **[[onerror]]** (fail). Version badhane par purana data **bacha rehta hai**, tum [[onupgradeneeded]] me migration likhte ho.`,
    `**Transaction ke andar kaam:** [[const tx = db.transaction("todos", "readwrite")]]; [[const store = tx.objectStore("todos")]]. Phir: [[store.add(obj)]] (naya; key pehle se ho to error), [[store.put(obj)]] (naya ya badlo — upsert), [[store.get(key)]], [[store.getAll()]], [[store.delete(key)]], [[store.clear()]], [[store.count()]]. Har call ek **request** deti hai ([[.onsuccess]] / [[.result]]). Poora kaam khatam hone par **[[tx.oncomplete]]**; beech me error aaye to **poori transaction wapas (rollback)**.`,
    `**Index se search:** [[store.createIndex("done", "done")]] (naam, keyPath). **Dhyan:** index/key ke liye **boolean valid nahi** hai (true/false index me jaate hi nahi) — isliye [[done]] ko **0/1 number** rakho. Phir [[store.index("done").getAll(0)]] — sirf jo [[done: 0]] hain. Range ke liye [[IDBKeyRange.bound(a, b)]], [[lowerBound]], [[upperBound]]. **Cursor** ([[openCursor]]) se record-by-record chalna. Index ke bina bhi chalega par **sab padhkar khud filter** karna padega (dheere).`,
    `**Sab kuch event-based (isliye mushkil):** raw IndexedDB me **callbacks/events** hain, [[await]] seedha nahi chalta. Log iska **Promise wrapper** use karte hain: **[[idb]]** (chhota, raw API ke qareeb) ya **[[Dexie.js]]** (sabse aasaan, tracker ki salah): [[const db = new Dexie("app"); db.version(1).stores({ todos: "++id, done" }); await db.todos.add({ text: "Doodh", done: 0 }); const open = await db.todos.where("done").equals(0).toArray();]]. (Dexie me [[++id]] = auto key, baaki naam = index.) Seekhne ke liye raw API ek baar dekho, kaam me wrapper lo.`,
    `**Kya rakh sakte ho, kya nahi:** structured clone ke laayak: object, array, string, number, Date, Map, Set, Blob, File, ArrayBuffer. **Nahi:** functions, DOM nodes, class instances ki methods (sirf data bachta hai). **Origin-wise** hai (localStorage jaisa), **Web Workers aur Service Workers me bhi milta hai** (localStorage nahi). **Private mode** me kuch browsers me limit/band ho sakta hai — error sambhalo.`,
    `**Jaal aur savdhaniyan:** (1) **Transaction auto-commit** ho jati hai jab koi pending request na bache — beech me [[await fetch()]] jaisa kuch karoge to transaction **band ho jayegi** (data ke kaam transaction ke andar, bahar ke async alag). (2) Version badalna ya dusre tab me purana db khula ho to [[onblocked]]. (3) Storage **hamesha ke liye pakka nahi** — browser **jagah kam hone par hata sakta hai** ([[navigator.storage.persist()]] se maang sakte ho). (4) Secret data yahan bhi **encrypt hua nahi** hota. **Kab kya:** chhota setting → localStorage; bada ya structured data / offline app / search → IndexedDB.`],
  code:{demo:false, src:`// ---- RAW API: ek chhota to-do database ----
const open = indexedDB.open("coodley-db", 1);       // naam, version

open.onupgradeneeded = () => {                      // pehli baar / version badhne par
  const db = open.result;
  const store = db.createObjectStore("todos", { keyPath: "id", autoIncrement: true });
  store.createIndex("done", "done");                // done par tez search
};

open.onerror = () => console.log("khul nahi paya:", open.error);

open.onsuccess = () => {
  const db = open.result;

  // likho (readwrite transaction)
  const tx = db.transaction("todos", "readwrite");
  const store = tx.objectStore("todos");
  store.add({ text: "Doodh", done: 0 });         // boolean index key nahi banta, isliye 0/1
  store.add({ text: "Roti", done: 1 });
  tx.onerror = () => console.log("transaction fail:", tx.error);

  tx.oncomplete = () => {
    // padho (readonly)
    const req = db.transaction("todos").objectStore("todos").getAll();
    req.onsuccess = () => console.log(req.result);  // [{id:1,...}, {id:2,...}]

    // index se: sirf baaki kaam
    const pend = db.transaction("todos").objectStore("todos").index("done").getAll(0);
    pend.onsuccess = () => console.log(pend.result.length);   // 1
  };
};

// ---- DEXIE (wrapper) se wahi kaam, await ke saath ----
// const db = new Dexie("coodley-db");
// db.version(1).stores({ todos: "++id, done" });
// await db.todos.add({ text: "Doodh", done: 0 });
// const baaki = await db.todos.where("done").equals(0).toArray();`, note:`Raw IndexedDB event-based hai, isliye roz ke kaam me **Dexie / idb** jaisa wrapper lo. **Structure** ([[createObjectStore]]) sirf [[onupgradeneeded]] me badalta hai.`},
  mistakes:[
    `[[indexedDB.open(...)]] ke baad seedha [[db]] mil gaya samajhna ([[const db = indexedDB.open(...)]]). Wo ek **request** hai; [[db]] [[onsuccess]] me [[req.result]] se milta hai. Aur [[createObjectStore]] [[onupgradeneeded]] ke bahar chalane ki koshish karna (error aata hai).`,
    `Transaction ke beech [[await fetch(...)]] jaisa bahar ka async kaam karna — transaction auto-commit hokar band ho jati hai ("TransactionInactiveError"). Pehle bahar ka data lao, phir ek chhoti transaction me likho. Aur bade data ke liye localStorage me JSON bhar dena (sync + 5 MB).`],
  quiz:[
    {q:`localStorage ki jagah IndexedDB kab aur kyun?`, a:`Jab data **bada ya structured** ho (objects, Blob), **search/index** chahiye, ya page ko **rokna nahi** hai. IndexedDB async hai, bahut zyada jagah deta hai aur objects seedha rakhta hai; localStorage chhota, sync, sirf string.`},
    {q:`Object store, key, index aur transaction ka matlab batao.`, a:`**Object store** = table jaisa dabba. **Key** = har record ki unique pehchaan ([[keyPath]]/[[autoIncrement]]). **Index** = kisi property par tez search. **Transaction** = ek saath hone wale kaamon ka package — poora ho ya poora wapas.`}],
  recap:`IndexedDB = async, bada, structured data (objects/Blob), indexes aur transactions. indexedDB.open → onupgradeneeded (structure banao) → onsuccess (db) → transaction → store.add/put/get/getAll/delete. Raw API event-based, isliye Dexie/idb. Structure sirf upgrade me; transaction ke beech bahar ka async nahi.`,
  can:[`IndexedDB kab chunna hai (vs localStorage) bata sakte ho`, `Database, object store, index banakar data add/read kar sakte ho`, `Dexie jaisa wrapper kyun aur transaction ke jaal samjha sakte ho`] },

{ i:3, slug:'cache-api', icon:'package', title:'Cache API — Service Worker cache for offline',
  hook:`Tumne kabhi **tiffin service** wala dekha hai jo subah hi **agle din ka khana pehle se pack karke rakh leta hai**? Customer ke aate hi use **turant** de deta hai — kitchen ja kar banane ka intezaar nahi. Agar kabhi gas khatam ho jaye (internet na ho), to bhi **pehle ka pack kiya hua** khana mil jata hai. **Cache API bhi yahi kaam karti hai**: tum **network se aaye hue jawab (response)** — page, CSS, image, JSON — ko **pehle se ek tijori me rakh lete ho**, aur agli baar network ke bajaye **wahin se turant** de dete ho. Isse site **tez** bhi chalti hai aur **offline** bhi. Ye Service Worker aur PWA ki neev hai (agle-agle topics me), par **ye alag se bhi** page ke JS me chalti hai.`,
  points:[
    `**Cache API kya hai:** browser me ek **storage jo Request → Response ki jodiyan** rakhta hai (yaani "is URL par ye jawab aaya tha"). Ye localStorage jaisa text nahi rakhta — poora **HTTP response (headers + body)** rakhta hai. Isme tum **khud** tay karte ho ki kya rakhna aur kab hatana; browser apne aap kuch hatata/badalta **nahi** (sirf jagah kam hone par poora origin saaf kar sakta hai).`,
    `**Zaroori shart:** Cache API **secure context** me hi milti hai — **HTTPS** par (ya [[localhost]] par). Normal [[http://]] site par [[caches]] undefined hota hai. Ye **window me aur Service Worker dono me** chalti hai, aur **Web Worker me bhi**.`,
    `**Bade-chhote objects:** [[caches]] ek **CacheStorage** hai (kai naam wale caches ka manager). [[caches.open("v1")]] ek **Cache** deta hai (naam ke saath, na ho to banata hai). Alag-alag naam ("static-v1", "images-v1", "api-v1") rakhna bahut kaam ka hai taaki purane versions aasaani se hata sako. Sab async hain — **Promise** lautate hain, [[await]] se chalte hain.`,
    `**Cache me rakhna:** [[cache.put(request, response)]] — ek jodi rakho (response ek baar hi padha ja sakta hai, isliye **[[response.clone()]]** rakho!). [[cache.add(url)]] — URL **khud fetch karke** rakhta hai. [[cache.addAll([url1, url2, ...])]] — kai URLs ek saath (ek bhi fail to **sab fail**). Dhyan: Cache API sirf **GET** requests rakhti hai, aur **partial (206)** responses nahi.`,
    `**Cache se nikalna:** [[cache.match(request)]] — us cache me dhoondho (na mile to [[undefined]]). [[caches.match(request)]] — **sab caches** me dhoondho. Ye **Response** deta hai jise tum seedha page ko de sakte ho. URL string bhi chalti hai: [[cache.match("/logo.png")]].`,
    `**Hatana aur safai:** [[cache.delete(request)]] — ek entry hatao (true/false). [[caches.delete("v1")]] — **poora cache** hatao. [[caches.keys()]] — sab cache ke naam (purane versions pehchan kar hatane ke liye). **Versioning:** naya app version aaye to naya naam ("v2"), phir purane ("v1") hata do. Jab tak safai nahi karoge, cache **badhta rahega**.`,
    `**Teen aam strategies (kab network, kab cache):** (1) **Cache first:** pehle cache dekho, na mile to network (images, fonts, CSS/JS jo kam badalte hain — bahut tez, offline ok). (2) **Network first:** pehle network, fail ho to cache (news, API jahan taaza data zaroori hai). (3) **Stale-while-revalidate:** **cache wala turant do**, saath me network se **naya laakar cache update** karo (profile, feed — tez aur taaza dono). Sabka chunav **data kitna badalta hai** par nirbhar.`,
    `**Browser ke HTTP cache se alag:** browser ka apna **HTTP cache** hota hai jo headers ([[Cache-Control]]) ke hisaab se chalta hai aur tumhare control me kam hai. **Cache API tumhare control me** hai (JS se). Dono saath chal sakte hain. **Jaal:** (1) cache me purana kharab response phans sakta hai (users ko purana app dikhta rehta hai) — versioning aur safai zaroori. (2) Authenticated/personal data cache karte waqt savdhan (shared device par). (3) Quota ke baare me [[navigator.storage.estimate()]].`],
  code:{demo:false, src:`// (page ke JS me bhi chalta hai; Service Worker me aur kaam aata hai)
// HTTPS ya localhost zaroori

// 1) cache kholo aur kuch URLs rakho
const cache = await caches.open("static-v1");
await cache.addAll(["/", "/styles.css", "/logo.png"]);   // ek bhi fail -> sab fail

// 2) nikalo
const res = await cache.match("/logo.png");
if (res) console.log("cache se mila:", res.status);      // 200

// 3) CACHE FIRST: pehle cache, nahi to network (aur cache me daalo)
async function cacheFirst(url) {
  const c = await caches.open("static-v1");
  const hit = await c.match(url);
  if (hit) return hit;                                    // turant
  const fresh = await fetch(url);
  if (fresh.ok) await c.put(url, fresh.clone());          // clone: body ek hi baar padhi jati hai
  return fresh;
}

// 4) NETWORK FIRST: taaza data chahiye, fail ho to cache
async function networkFirst(url) {
  const c = await caches.open("api-v1");
  try {
    const fresh = await fetch(url);
    if (fresh.ok) await c.put(url, fresh.clone());
    return fresh;
  } catch {
    const old = await c.match(url);
    if (old) return old;
    throw new Error("offline aur cache me bhi nahi");
  }
}

// 5) purane versions hatao
const keep = ["static-v1", "api-v1"];
for (const name of await caches.keys()) {
  if (!keep.includes(name)) await caches.delete(name);
}`, note:`Response ka body **ek hi baar** padha ja sakta hai — cache me rakhne ke liye **[[response.clone()]]** do. Aur naya version aaye to purane caches **hatana** na bhoolo.`},
  mistakes:[
    `[[cache.put(url, response)]] ke baad wahi [[response]] page ko dena (ya ulta) — "body already used" error. Cache me [[response.clone()]] rakho aur asli wapas lautao.`,
    `Cache ko kabhi saaf na karna aur versioning na rakhna. Users ko purani CSS/JS dikhti rehti hai aur storage badhta rehta hai. Cache ka **naam versioned** rakho aur activate/safai me purane hatao. Aur [[addAll]] me ek galat URL se **poora fail** ho jata hai.`],
  quiz:[
    {q:`Cache API kya rakhti hai aur localStorage se kaise alag hai?`, a:`Cache API **Request → Response** ki jodiyan (poora HTTP jawab: headers + body, jaise page, image, CSS) rakhti hai, async hai aur HTTPS/secure context me chalti hai. localStorage sirf chhote **string** rakhta hai.`},
    {q:`Cache first, network first aur stale-while-revalidate me kya farak hai?`, a:`**Cache first:** pehle cache, nahi to network (kam badalne wali files). **Network first:** pehle network, fail par cache (taaza data). **Stale-while-revalidate:** cache wala turant do aur saath me network se naya laakar cache update karo.`}],
  recap:`caches.open(name) → cache.put/add/addAll rakho, cache.match nikalo, cache.delete / caches.delete hatao. Request→Response jodiyan, async, HTTPS. response.clone() zaroori. Strategies: cache-first, network-first, stale-while-revalidate. Versioned naam aur safai.`,
  can:[`Cache API se response rakh aur nikal sakte ho`, `Teen caching strategies ka farak aur kab kaunsi bata sakte ho`, `[[clone()]], versioning aur safai ke jaal pehchan sakte ho`] },

{ i:4, slug:'cookies', icon:'shield', title:'Cookies — HttpOnly, Secure, SameSite, expires, domain, path',
  hook:`Tum kisi **mela ya sarkari daftar** me jaate ho. Gate par guard tumhe ek **chhoti parchi (token)** pakda deta hai: "ye parchi dikhana jab bhi andar kisi counter par jao." Har counter par tumhe wohi parchi dikhani padti hai, aur counter wala samajh jata hai ki "ye wahi aadmi hai jo pehle aaya tha." **Cookie bhi aisi hi ek chhoti parchi hai** jo website tumhare browser ko deti hai, aur **browser us site ko har request ke saath apne aap wapas dikhata hai.** Isi se site yaad rakhti hai ki tum **login ho**. Ab socho: agar koi doosra us parchi ko **chura** le, ya parchi **galat jagah** dikha di jaye to? Isliye cookies ke saath kuch **suraksha ke tale** hote hain — **HttpOnly, Secure, SameSite** — jo is topic ka sabse zaroori hissa hain.`,
  points:[
    `**Cookie kya hai:** ek **chhota text (naam=value)** jo **server** ya JS browser ko deta hai, aur browser use **us site ki har agli request ke saath** header me **apne aap bhej deta hai**. Ye localStorage se bada farak hai: localStorage browser me **rehta** hai, cookie **server tak bhi jaati hai**. Isliye login/session ke liye cookies hi standard hain.`,
    `**Kaun banata hai:** (1) **Server** — response header [[Set-Cookie: sid=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600]]. (2) **JavaScript** — [[document.cookie = "theme=dark; path=/; max-age=31536000"]]. Padhne ke liye [[document.cookie]] **ek hi string** deta hai: [[ "theme=dark; lang=hi" ]] — use [[split("; ")]] se todna padta hai. **Likhne par ek baar me ek hi cookie** set hoti hai (baaki hat nahi jaati).`,
    `**Kitni der: [[expires]] aur [[max-age]]:** agar dono **nahi** diye to cookie **session cookie** hai — browser band hote hi khatam. **[[max-age=seconds]]** — itne second baad khatam ([[max-age=3600]] = 1 ghanta). **[[expires=<date>]]** — us tarikh par khatam (GMT format). **Hatane ka tareeka:** wahi naam, wahi path/domain ke saath **[[max-age=0]]** (ya purani tarikh) set karo.`,
    `**[[domain]] aur [[path]] — kis ko bhejna:** **[[path=/]]** — poori site par bhejo (nahi diya to current page ke folder par hi). **[[path=/admin]]** — sirf [[/admin]] ke neeche. **[[domain]]** nahi doge to cookie **sirf isi host** par jaati hai; [[domain=coodley.in]] doge to **subdomains** ([[app.coodley.in]]) par bhi. Hatane/badalne ke liye **same name + domain + path** chahiye, warna alag cookie ban jaati hai.`,
    `**[[HttpOnly]] — JS se chhupao:** is flag ki cookie **[[document.cookie]] se padhi nahi ja sakti** — sirf browser use server ko bhejta hai. Isse **XSS** hone par bhi hacker JS se tumhara login token **chura nahi sakta**. Ye flag **server hi laga sakta hai** (JS se [[HttpOnly]] cookie nahi banti). **Login/session token ke liye hamesha [[HttpOnly]].** (Tracker ki line: "HttpOnly: JS se nahi — auth tokens ke liye.")`,
    `**[[Secure]] — sirf HTTPS par:** [[Secure]] cookie **sirf HTTPS connection** par bheji jaati hai, plain HTTP par nahi (jahan koi beech me sun sakta hai). Login cookies par **hamesha [[Secure]]** (localhost par development me kai browsers chhoot dete hain).`,
    `**[[SameSite]] — doosri site se aati request par?** CSRF (kisi aur site se tumhare naam par chhupi request) se bachav. **[[Strict]]** — cookie **sirf apni hi site se shuru hui** requests me jaati hai (bahar ke link se aao to pehli request me nahi). **[[Lax]]** — apni site + **bahar se seedha link par click (top-level GET)** me jaati hai, par doosri site ke form POST/iframe/image requests me **nahi**; **aaj ke browsers me default Lax** hai. **[[None]]** — har jagah bhejo, par **[[Secure]] ke saath hi** (third-party use, jaise embed/ads — aur browsers is par pabandi laga rahe hain, **verify karo**).`,
    `**Naam ke prefix aur aur flags:** [[__Host-sid]] jaisa prefix browser se **extra suraksha** lagwata hai ([[Secure]], [[Path=/]], domain nahi). **[[Partitioned]]** (CHIPS) third-party cookie ko site-wise alag rakhta hai. Cookie ka size **~4 KB** tak. Ek domain par cookies ki ginti bhi seemit (kuch dozen).`,
    `**Cookie vs localStorage vs sessionStorage:** cookie **har request ke saath server jaati hai** (bandwidth badhati hai — isliye badi cheezein mat rakho), localStorage/sessionStorage **kabhi nahi jaate**. Auth ke liye: **HttpOnly + Secure + SameSite cookie**, localStorage me token nahi. **Privacy aur kanoon:** tracking/analytics cookies ke liye kai jagah **user ki sahmati (consent)** zaroori hoti hai (jaise GDPR, India ka DPDP) — kaun si zaroori hai, ye **verify karo**. Aur third-party cookies browsers me kam ho rahi hain — unpar nirbhar mat raho.`],
  code:{demo:false, src:`// ---- JS se (document.cookie) ----
document.cookie = "theme=dark; path=/; max-age=31536000";   // 1 saal
document.cookie = "lang=hi; path=/; max-age=31536000";       // doosri cookie (pehli nahi hati)
console.log(document.cookie);                                 // "theme=dark; lang=hi"

// helper: set / get / delete
function setCookie(name, value, days = 365) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value) +
    "; path=/; max-age=" + maxAge + "; SameSite=Lax";
}
function getCookie(name) {
  const pairs = document.cookie ? document.cookie.split("; ") : [];
  for (const p of pairs) {
    const i = p.indexOf("=");
    if (decodeURIComponent(p.slice(0, i)) === name) return decodeURIComponent(p.slice(i + 1));
  }
  return null;
}
function deleteCookie(name) {
  document.cookie = encodeURIComponent(name) + "=; path=/; max-age=0";   // wahi path chahiye
}

setCookie("user", "Raj Kumar");
console.log(getCookie("user"));        // "Raj Kumar"
deleteCookie("user");
console.log(getCookie("user"));        // null

// ---- Server se (response header) — login token aise ----
// Set-Cookie: sid=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600
//   HttpOnly  -> document.cookie me dikhegi hi nahi (XSS se chori nahi)
//   Secure    -> sirf HTTPS par jayegi
//   SameSite  -> doosri site se aayi request me (Lax/Strict) nahi jayegi

console.log(document.cookie.includes("sid"));   // false (HttpOnly hai, JS ko dikhti hi nahi)`, note:`**Auth token** ke liye server se [[HttpOnly; Secure; SameSite]] cookie. JS wali cookie sirf chhoti preferences ke liye (theme, language).`},
  mistakes:[
    `Login/session token ko [[document.cookie]] ya localStorage me rakhna. XSS hone par script use padh leti hai. Server se [[HttpOnly; Secure; SameSite=Lax]] cookie bhejo. Aur [[SameSite=None]] bina [[Secure]] ke likhna — browser use reject kar deta hai.`,
    `Cookie hatane ke liye sirf [[max-age=0]] likhna jab bani thi [[path=/app]] par — path/domain alag ho to **alag cookie** ban jaati hai aur purani nahi hat-ti. Wahi **name + path + domain** do. Aur [[document.cookie = "a=1"]] se sochna ki baaki cookies mit gayin (nahi, sirf ek set hoti hai).`],
  quiz:[
    {q:`[[HttpOnly]], [[Secure]] aur [[SameSite]] flags kya karte hain?`, a:`**HttpOnly:** JS ([[document.cookie]]) se cookie nahi padhi ja sakti (XSS se bachav). **Secure:** sirf HTTPS par bheji jaati hai. **SameSite:** doosri site se aayi request me cookie bhejna rokta/seemit karta hai (CSRF se bachav; Strict/Lax/None).`},
    {q:`Cookie aur localStorage me mukhya farak kya hai?`, a:`Cookie **har request ke saath server tak jaati hai** (aur server set kar sakta hai, expiry/flags hote hain), size ~4 KB. localStorage sirf browser me rehta hai, server ko apne aap nahi jaata, ~5 MB.`}],
  recap:`Cookie = naam=value jo browser har request ke saath server ko bhejta hai. Server Set-Cookie se, JS document.cookie se banata. max-age/expires (nahi to session), domain, path. HttpOnly (JS se chhupi), Secure (HTTPS), SameSite (Strict/Lax/None). Auth token = HttpOnly+Secure+SameSite cookie; localStorage me nahi.`,
  can:[`Cookie padh, likh aur hata sakte ho (helper functions ke saath)`, `HttpOnly, Secure, SameSite aur max-age/path/domain ka matlab bata sakte ho`, `Cookie vs localStorage me sahi chunav aur auth ka surakshit tareeka bata sakte ho`] },

{ i:5, slug:'history-api', icon:'history', title:'History API — pushState, replaceState, popstate',
  hook:`Tum **kitab ka ek hi kitab** padh rahe ho, par **page number** badalte rehte ho: "page 5", "page 6", "page 7". Kitab wahi hai, bas **tumhari jagah (bookmark)** badal rahi hai. Aur tumhare haath me ek **back button** bhi hai jo pichhle page par le jata hai. Web par bhi aisa hi ho sakta hai: **bina page reload kiye address bar ka URL badalna** aur **back/forward button se pichhle haal par aana**. Instagram, YouTube, Gmail ye hi karte hain: tum ek video se doosre par jaate ho, URL badalta hai, par **poora page dobara load nahi hota**. Ye jaadu **History API** ka hai, aur **React Router** jaise tools isi par bane hain.`,
  points:[
    `**Browser history kya hai:** browser tumhari **dekhi hui pages ki ek list** rakhta hai (back/forward isi par chalte hain). Normal links par click karne se **naya page load hota hai** aur list me ek nayi entry judti hai. **History API** tumhe **bina load kiye** is list me entry jodne/badalne deti hai — yahi **SPA (Single Page App) routing** ki neev hai.`,
    `**[[history.pushState(state, "", url)]] — nayi entry jodo:** URL badal jata hai (address bar me) aur ek **nayi history entry** judti hai, par **page reload nahi hota**. **[[state]]** — us entry ke saath ek object (jo baad me wapas milega; ~kai MB tak par chhota rakho). **Dusra argument** ("title") **ignore hota hai** — khali string [[""]] do. **[[url]]** — naya URL ([[ "/courses/js" ]], [[ "?page=2" ]]); **sirf same-origin** ho sakta hai (doosri site ka dene par error).`,
    `**[[history.replaceState(state, "", url)]] — maujooda entry badlo:** pushState jaisa hi, par **nayi entry nahi jodta, abhi wali ko hi badal deta hai** (back dabane par is page par wapas nahi aayega). Kab: filter/search box me type karte waqt URL ko update rakhna (har akshar par history na bharo), redirect jaisa kaam, ya page ki shuruaati state set karna.`,
    `**[[popstate]] event — back/forward dabaya:** jab user **back/forward** dabata hai (ya [[history.back()]] / [[forward()]] / [[go(n)]] chalate ho), to [[window]] par **[[popstate]]** event aata hai, aur [[e.state]] me us entry ka state milta hai. **Dhyan:** [[pushState]] / [[replaceState]] khud [[popstate]] **nahi** chalate — wo sirf back/forward par aata hai. Isliye tumhe "URL badla → screen badlo" ka kaam **do jagah** karna padta hai: link click par aur [[popstate]] par.`,
    `**Aur kaam ke members:** [[history.length]] (kitni entries), [[history.state]] (abhi ki entry ka state), [[history.back()]], [[history.forward()]], [[history.go(-2)]] (2 peeche), [[history.scrollRestoration]] ([[ "auto" ]] ya [[ "manual" ]] — back dabane par scroll jagah yaad rakhna ya khud sambhalna).`,
    `**Ek chhota SPA router ka dhaancha:** (1) saare [[<a>]] links par **event delegation**: click par [[e.preventDefault()]] (page reload roko). (2) [[history.pushState({}, "", link.pathname)]]. (3) ek [[render(path)]] function jo URL dekh kar sahi "page" dikhaye. (4) [[window.addEventListener("popstate", () => render(location.pathname))]]. (5) shuru me bhi [[render(location.pathname)]]. Bas — yahi har router ka dil hai. **Aur dhyan:** modifier keys ([[Ctrl/Cmd]] click, [[target="_blank"]]) par apna router mat chalao — browser ko naya tab kholne do.`,
    `**Server ki zimmedari (bada jaal):** SPA me URL [[/courses/js]] sirf JS se bana hai. Agar user wahin **refresh** kare ya link seedha khole, to browser **server se [[/courses/js]] maangta hai** — jo shayad exist hi nahi karta (404). Isliye server/host ko **sab unknown paths par [[index.html]] bhejna** padta hai (SPA fallback — Netlify me [[_redirects]] / [[netlify.toml]] rule). **Pre-rendering/SSG** (jaise is site me) har route ka asli HTML bana deti hai.`,
    `**History vs hash routing:** purane tareeke me URL me [[#/courses]] (hash) use hota tha — server ko kuch pata nahi chalta isliye 404 nahi aata ([[hashchange]] event). **History API ke URLs saaf hote hain** ([[/courses/js]]) aur SEO ke liye behtar. Aur naya **Navigation API** ([[navigation.navigate()]]) iska behtar vikalp ban raha hai — **browser support verify karo**, abhi History API hi sab jagah chalta hai.`,
    `**Savdhaniyan:** (1) [[state]] me **sirf serializable chhota data** (object/array/string); functions/DOM nahi. (2) Bahut tezi se baar-baar [[pushState]] karne par browser **rok** deta hai ("Too many calls") — loop me mat chalao. (3) [[pushState]] page ka title nahi badalta — [[document.title]] khud badlo. (4) **Accessibility:** page badalne par focus/title/announcement ka dhyan (screen reader ko pata chale ki "page badal gaya") — SPA ki aam kami. (5) Search/filter me **shareable URL** ([[?q=js&page=2]]) rakho — user link bhej sake.`],
  code:{demo:false, src:`// HTML: <nav id="nav"><a href="/">Home</a> <a href="/courses">Courses</a> <a href="/about">About</a></nav>
//       <main id="view"></main>

const view = document.getElementById("view");

function render(path) {                                   // URL dekh kar screen banao
  const pages = { "/": "Ghar", "/courses": "Saare courses", "/about": "Hamare baare me" };
  view.textContent = pages[path] ?? "404 - page nahi mila";
  document.title = (pages[path] ?? "404") + " | Coodley";  // title khud badlo
}

// 1) link click: reload roko, URL badlo, screen badlo
document.getElementById("nav").addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target === "_blank") return;  // browser ko karne do
  e.preventDefault();
  history.pushState({ from: location.pathname }, "", a.pathname);   // nayi entry, reload nahi
  render(location.pathname);
});

// 2) back / forward dabane par
window.addEventListener("popstate", (e) => {
  console.log("state:", e.state);
  render(location.pathname);
});

// 3) shuru me bhi ek baar
render(location.pathname);

// 4) replaceState: search box me URL update, par history na bhare
const search = document.getElementById("q");
search?.addEventListener("input", () => {
  const url = new URL(location.href);
  url.searchParams.set("q", search.value);
  history.replaceState(null, "", url);                    // entry badli, nayi nahi judi
});

// 5) program se chalna
// history.back();  history.forward();  history.go(-2);`, note:`[[pushState]] / [[replaceState]] khud [[popstate]] nahi chalate — "URL badla → screen badlo" ka kaam link click par aur [[popstate]] par, dono jagah karo.`},
  mistakes:[
    `Sochna ki [[pushState]] ke baad [[popstate]] chalega aur screen apne aap badlegi. [[popstate]] sirf back/forward par aata hai. [[pushState]] ke baad [[render()]] khud bulao. Aur link click par [[e.preventDefault()]] bhool jana (page reload ho jata hai).`,
    `SPA deploy karke refresh par 404 aana. Server ko sab paths par [[index.html]] bhejna hota hai (SPA fallback), ya pre-rendering lagao. Aur [[pushState]] ke dusre argument (title) ya doosri site ke URL par bharosa karna — title ignore hota hai, doosri origin par error.`],
  quiz:[
    {q:`[[pushState]] aur [[replaceState]] me kya farak hai?`, a:`[[pushState]] **nayi history entry** jodta hai (back dabane par pichhla page milta hai). [[replaceState]] **maujooda entry ko hi badal** deta hai (nayi entry nahi). Dono me page reload nahi hota aur [[popstate]] nahi chalta.`},
    {q:`[[popstate]] event kab aata hai aur SPA me refresh par 404 kyun aata hai?`, a:`[[popstate]] jab user **back/forward** dabata (ya [[history.back()]] chalte) hai. Refresh par browser server se wahi URL maangta hai jo server me nahi hai — isliye server ko sab paths par [[index.html]] bhejna (fallback) padta hai.`}],
  recap:`History API: pushState(state,"",url) nayi entry bina reload; replaceState maujooda entry badle; popstate back/forward par (pushState par nahi). SPA router = link click par preventDefault + pushState + render, aur popstate par render. Server par fallback ya pre-render. React Router isi par bana hai.`,
  can:[`pushState / replaceState / popstate se bina reload ka URL badlav kar sakte ho`, `Ek chhota SPA router likh sakte ho (click + popstate + render)`, `Refresh par 404 ka kaaran aur hal bata sakte ho`] },
];
