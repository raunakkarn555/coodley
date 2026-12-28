// Stage 1.3 · Chapter c1-3-4 (Async JavaScript — Critical) · topics 10-14
module.exports = [
{ i:10, slug:'fetch-post', icon:'mail', title:'Fetch POST — method, headers, body: JSON.stringify()',
  hook:`GET me tum dakiye se sirf **kuch maangte** ho — \"mujhe ye lifafa laa do\". POST me tum **khud ek chitthi bhejte ho**: form bharke, uspar likhte ho ki **kaisa kaagaz hai** (headers — \"ye JSON hai\"), aur **andar ka maal** (body) rakhte ho. Server wo chitthi kholta hai, naya record banata hai (naya user, naya order) aur jawab bhejta hai. Fetch ke doosre argument me ye teeno cheezein — **method, headers, body** — likhne se hi POST request banti hai, aur sabse aam galti **body ko stringify aur Content-Type dena bhoolna** hai.`,
  points:[
    `**Poora dhaancha:** [[fetch(url, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify(data) })]]. Teen parts: **method** (kaun sa kaam), **headers** (body ka type, auth), **body** (bheja jane wala maal). Doosre argument ko **options object** kehte hain.`,
    `**Methods ka matlab (REST):** **GET** padhna, **POST** naya banana, **PUT** poora badalna, **PATCH** thoda badalna, **DELETE** hatana. Method ka naam bade akshar me likhna achha rivaaz hai; kuch methods ke liye [[fetch]] naam ko khud uppercase karta hai, par sab ke liye nahi — isliye bade akshar me hi likho.`,
    `**Body me JSON bhejna:** [[body]] sirf **string** (ya FormData, Blob, URLSearchParams...) ho sakta hai — seedha object nahi. [[body: JSON.stringify({ name: \"Asha\" })]] likho. Object seedha doge to [[\"[object Object]\"]] text jayega aur server samajh nahi payega.`,
    `**[[Content-Type: application/json]] zaroori:** ye header server ko batata hai ki body JSON hai. Iske bina zyadatar servers ([[express.json()]]) body ko parse hi nahi karte aur data khali milta hai. (Dhyan: custom header ya JSON content-type wali cross-origin request par **preflight** hota hai — CORS topic me.)`,
    `**Response padhna:** POST ke jawab me aksar naya bana hua object ya [[id]] aata hai, status [[201 Created]] ho sakta hai. Wahi pattern: [[res.ok]] check karo, phir [[res.json()]]. Server error body me bhi JSON de sakta hai ([[{ message: \"Email pehle se hai\" }]]) — fail par bhi use padho aur custom error me daalo.`,
    `**FormData bhejna (file upload/form):** [[body: new FormData(form)]] ya [[formData.append(\"photo\", file)]]. Yahan **[[Content-Type]] khud mat likho** — browser [[multipart/form-data]] aur zaroori \"boundary\" apne aap jod deta hai. Haath se likhoge to boundary gum ho jayega aur upload fail.`,
    `**Form-urlencoded:** [[body: new URLSearchParams({ a: 1, b: 2 })]] — purane form-style servers ke liye ([[application/x-www-form-urlencoded]]). Content-Type browser apne aap lagata hai.`,
    `**Auth aur cookies:** token ke liye [[headers: { Authorization: \"Bearer \" + token }]]. Cookies cross-origin bhejni ho to [[credentials: \"include\"]] (aur server me [[Access-Control-Allow-Credentials]]). Token ko frontend code me **hard-code mat karo**.`,
    `**Safe reuse ke liye helper:** [[async function postJson(url, data) { const res = await fetch(url, { method: \"POST\", headers: {...}, body: JSON.stringify(data) }); const body = await res.json().catch(() => null); if (!res.ok) throw new Error(body?.message ?? \"HTTP \" + res.status); return body; }]]. POST ko **double-click se do baar** mat jaane do (button disable karo ya AbortController), warna do records ban sakte hain.`],
  code:{demo:false, src:`// ek chhota reusable helper
async function sendJson(url, method, data) {
  const res = await fetch(url, {
    method,                                        // "POST" / "PUT" / "PATCH" / "DELETE"
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),                    // object -> JSON string
  });
  const body = await res.json().catch(() => null); // error body bhi padho
  if (!res.ok) {
    throw new Error(body?.message ?? "HTTP " + res.status);
  }
  return body;
}

async function main() {
  try {
    const created = await sendJson(
      "https://jsonplaceholder.typicode.com/posts",
      "POST",
      { title: "chai", body: "adrak wali", userId: 1 }
    );
    console.log(created);          // { title: "chai", body: "adrak wali", userId: 1, id: 101 }

    const updated = await sendJson(
      "https://jsonplaceholder.typicode.com/posts/1",
      "PATCH",
      { title: "naya title" }
    );
    console.log(updated.title);    // "naya title"
  } catch (err) {
    console.log("error:", err.message);
  }

  // headers ke saath auth
  // fetch("/api/me", { headers: { Authorization: "Bearer " + token } });

  // form + file upload: Content-Type khud mat likho
  // const fd = new FormData();
  // fd.append("photo", fileInput.files[0]);
  // await fetch("/api/upload", { method: "POST", body: fd });

  // galat: object seedha body me
  // fetch(url, { method: "POST", body: { a: 1 } });   // "[object Object]" jayega
}
main();`, note:`POST = **method + headers (Content-Type) + body (JSON.stringify)**. FormData me Content-Type khud mat do.`},
  mistakes:[
    `[[body]] me seedha object dena ya [[JSON.stringify]] bhool jana. Server ko [[\"[object Object]\"]] milta hai. Aur [[Content-Type: application/json]] header na dena — server body ko parse nahi karta.`,
    `FormData bhejte waqt [[Content-Type]] haath se [[multipart/form-data]] likh dena. Boundary gum ho jati hai aur upload fail hota hai. FormData ke saath header mat do, browser dega.`],
  quiz:[
    {q:`JSON POST request me kaun si teen cheezein zaroori hain?`, a:`[[method: \"POST\"]], [[headers: { \"Content-Type\": \"application/json\" }]] aur [[body: JSON.stringify(data)]].`},
    {q:`FormData bhejte waqt [[Content-Type]] header kyun nahi likhte?`, a:`Kyunki browser khud [[multipart/form-data]] ke saath zaroori **boundary** string jodta hai. Haath se likhne par boundary gum ho jati hai aur server body nahi padh pata.`}],
  recap:`fetch(url, { method, headers, body }); JSON ke liye Content-Type + JSON.stringify; PUT/PATCH/DELETE bhi isi tarah; FormData me header mat do; auth header; error body padho; double-submit rokko.`,
  can:[`JSON POST/PATCH/DELETE request likh sakte ho aur server ke error message ko dikha sakte ho`, `FormData aur JSON bodies ka farak jante ho`] },

{ i:11, slug:'abortcontroller', icon:'ban', title:'AbortController — cancel in-flight requests on unmount, race conditions',
  hook:`Tumne **taxi bulayi** aur kuch minute baad plan badal gaya. Tum **\"cancel\" ka button** dabate ho aur driver ko raaste me hi wapas bhej diya jata hai — warna wo aata, tumhe na paakar paise kaatta. Internet requests me bhi aisa hota hai: user ne **search box me \"ch\" likha**, request gayi; phir \"chai\" likha, nayi request gayi. **Purani request ab bekaar hai** — par agar wo **nayi se der me aayi** to screen par galat purana result dikhne lagega (**race condition**). **AbortController** wahi cancel button hai: ek control jisse tum chalte hue kaam ko beech me roak sakte ho.`,
  points:[
    `**Do cheezein:** [[const controller = new AbortController();]] — cancel ka button. [[controller.signal]] — ek \"signal\" object jo tum kaam ko dete ho. Tumne [[controller.abort()]] dabaya to signal par **\"abort\" ho gaya** ki khabar chali jati hai.`,
    `**fetch ke saath:** [[fetch(url, { signal: controller.signal })]]. [[abort()]] karne par request **cancel** ho jati hai aur promise **[[AbortError]] ke saath reject** hota hai (error ka [[name]] [[\"AbortError\"]]). Isko normal error se alag pehchanna padta hai: [[catch (e) { if (e.name === \"AbortError\") return; throw e; }]].`,
    `**Race condition kya hai:** do requests jaati hain (A phir B). Agar **A der se wapas aayi** to wo B ke baad aakar screen ko purane data se **dobara likh deti hai**. Ye \"search-as-you-type\" aur tab/route badalne par hota hai. Hal: nayi request ke saath **purani ko abort karo**.`,
    `**\"Latest wins\" pattern:** [[let current; async function search(q) { current?.abort(); current = new AbortController(); try { const res = await fetch(url + q, { signal: current.signal }); render(await res.json()); } catch (e) { if (e.name !== \"AbortError\") showError(e); } }]]. Har nayi search purani ko cancel karti hai.`,
    `**Component hat jaye (unmount) to:** page/component band ho gaya aur request abhi chal rahi hai — wo wapas aakar band ho chuke UI par data likhne ki koshish karegi. Isliye cleanup me abort karo: React me [[useEffect(() => { const c = new AbortController(); load(c.signal); return () => c.abort(); }, [])]]. Ye cleanup function ka sabse mashhoor use hai.`,
    `**Timeout:** [[AbortSignal.timeout(5000)]] ek aisa signal deta hai jo 5 second baad apne aap abort kar deta hai ([[fetch(url, { signal: AbortSignal.timeout(5000) })]]); error [[TimeoutError]] hota hai. Do signals ko jodna ([[AbortSignal.any([a, b])]]) naya hai — support **verify karo**. Purane tareeke me [[setTimeout(() => controller.abort(), 5000)]] chalta hai (aur kaam khatam hone par [[clearTimeout]]).`,
    `**Signal ko padhna:** [[signal.aborted]] ([[true/false]]), [[signal.reason]] (abort ka kaaran; default [[AbortError]]), [[signal.addEventListener(\"abort\", fn)]], aur [[signal.throwIfAborted()]] (aborted ho to turant throw). Tum [[controller.abort(new Error(\"user ne roka\"))]] se apna reason bhi de sakte ho.`,
    `**Apne async functions me bhi:** tum [[signal]] ko apne kaam me bhi lo — [[function wait(ms, signal) {...}]] me [[signal.addEventListener(\"abort\", () => { clearTimeout(id); reject(signal.reason); })]]. Aur [[addEventListener(type, fn, { signal })]] se kai event listeners ko ek hi [[abort()]] se hata sakte ho.`,
    `**Yaad rakho:** ek controller ek hi baar kaam karta hai — abort ke baad wo **dobara use nahi hota**, nayi request ke liye naya controller banao. Abort karne se **server par chali gayi request wapas nahi hoti** (server shayad pura kar de); cancel sirf tumhare side ka intezaar aur data process rokta hai.`],
  code:{demo:false, src:`// 1) apna cancelable kaam
function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => resolve("poora hua"), ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);                   // default: AbortError
    }, { once: true });
  });
}

const controller = new AbortController();
wait(1000, controller.signal)
  .then(console.log)
  .catch((e) => console.log("cancel hua:", e.name));   // "AbortError"

setTimeout(() => controller.abort(), 100);

// 2) "latest wins": purani search ko cancel karo
let current;
async function search(q) {
  current?.abort();
  current = new AbortController();
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users?q=" + q, {
      signal: current.signal,
    });
    const data = await res.json();
    console.log("result for", q, data.length);
  } catch (e) {
    if (e.name === "AbortError") return;      // purani request, chup-chap chhodo
    console.log("error:", e.message);
  }
}
search("c");
search("ch");          // pehli request abort ho jayegi
search("chai");        // aur doosri bhi

// 3) timeout
// fetch(url, { signal: AbortSignal.timeout(5000) })   // 5s baad TimeoutError

// 4) React cleanup (concept)
// useEffect(() => {
//   const c = new AbortController();
//   fetch(url, { signal: c.signal }).then(...);
//   return () => c.abort();
// }, []);`, note:`**Nayi request → purani abort. Component hat gaya → abort.** Aur [[AbortError]] ko normal error ki tarah mat dikhao.`},
  mistakes:[
    `Abort ke baad aaye [[AbortError]] ko normal error ki tarah user ko dikha dena. Ye jaan-bujh kar cancel hua hai: [[if (e.name === \"AbortError\") return;]] se chup-chaap chhodo.`,
    `Ek hi controller ko kai requests ke liye dobara use karna ya abort ke baad naya kaam us par lagana. Abort ke baad wo hamesha aborted rehta hai. Har nayi request ka naya [[AbortController]].`],
  quiz:[
    {q:`Race condition search box me kaise hoti hai aur hal kya hai?`, a:`Purani request nayi se der me wapas aati hai aur purane data se screen overwrite kar deti hai. Hal: nayi request shuru karte hi purani ko [[AbortController]] se abort karo (latest wins).`},
    {q:`[[abort()]] ke baad [[fetch]] ka promise kis error se reject hota hai?`, a:`[[AbortError]] (error ka [[name]] [[\"AbortError\"]]); [[AbortSignal.timeout()]] ke case me [[TimeoutError]]. Dono ko normal failure se alag handle karo.`}],
  recap:`AbortController + signal se in-flight kaam cancel; fetch AbortError se reject; race condition me latest-wins; unmount par cleanup me abort; AbortSignal.timeout; ek controller ek baar; server ko roka nahi jata, sirf tumhara intezaar.`,
  can:[`Search-as-you-type me purani request ko abort karke race condition rok sakte ho`, `Component cleanup aur timeout me AbortController laga sakte ho`] },

{ i:12, slug:'cors', icon:'shield', title:'CORS — why it exists, preflight, Access-Control-Allow-Origin, same-origin policy',
  hook:`Society ke **gate par chowkidaar** hai. Society ke andar rehne wale **apne logon** ko wo seedha jaane deta hai. Bahar ka koi aaye to chowkidaar **society ki list me naam dekhta hai** — agar secretary ne us visitor ko pehle se \"allow\" kiya hai tabhi andar jaane deta hai. **Browser wahi chowkidaar hai**, aur **server wo secretary hai jo list banata hai**. CORS ka poora matlab ye hai: ek website (origin) ke JS ko doosre website ka data padhne se pehle **browser permission maangta hai**, aur server apne headers se bolta hai \"haan, isko allow hai\". Ye wahi error hai jisse har beginner pareshan hota hai: **\"blocked by CORS policy\"**.`,
  points:[
    `**Origin kya hai:** **scheme + host + port** ka jod. [[https://shop.in:443]] aur [[https://shop.in]] same (443 default); par [[http://shop.in]] (scheme alag), [[https://api.shop.in]] (host alag) aur [[https://shop.in:3000]] (port alag) **sab alag origins** hain.`,
    `**Same-Origin Policy (SOP):** browser ka basic suraksha niyam: ek origin ka JS **doosre origin ka response padh nahi sakta** (request jaa sakti hai, par jawab script ko nahi milta). Kyun? Maan lo tum bank me login ho aur ek evil.com khuli hai; bina SOP ke evil.com ka JS bank ka data tumhari cookies ke saath padh leta. SOP isse rokta hai.`,
    `**CORS kya hai:** SOP ko **server ki ijaazat se dhila karne** ka tareeka. Server response me headers deta hai jo browser ko batate hain ki ye origin allow hai. Sabse mukhya: **[[Access-Control-Allow-Origin: https://myapp.in]]** (ya sab ke liye [[*]]). Agar ye header nahi mila ya origin mel nahi khata to browser jawab **script se chhupa leta hai** aur console me CORS error dikhata hai.`,
    `**Zaroori sachchai:** CORS **browser** ka niyam hai. **Server ko request phir bhi pahunch sakti hai** (aur kaam bhi ho sakta hai). **Postman, curl, Node (server-to-server)** me CORS hota hi nahi. Isliye CORS **server ko attackers se nahi bachata**; wo sirf **user ke browser ko doosri site se bachata hai**. Aur isliye CORS ka error **frontend code se theek nahi hota — server ko badalna padta hai**.`,
    `**Simple request:** GET/HEAD/POST (sirf kuch simple content-types: [[text/plain]], form) bina custom headers ke. Ye seedhi jati hai aur browser sirf **jawab me [[Access-Control-Allow-Origin]] dekhta hai**.`,
    `**Preflight (pehle pooch-taach):** jab request **\"simple\" nahi** hoti — method [[PUT]]/[[DELETE]]/[[PATCH]], ya custom header ([[Authorization]]), ya [[Content-Type: application/json]] — to browser **pehle ek [[OPTIONS]] request bhejta hai** puchte hue: \"kya main ye method aur headers bhej sakta hoon?\" Server ko [[Access-Control-Allow-Methods]] aur [[Access-Control-Allow-Headers]] ke saath [[204/200]] jawab dena padta hai. Haan kehne par hi **asli request** jaati hai. [[Access-Control-Max-Age]] se browser is jawab ko kuch der yaad rakhta hai.`,
    `**Cookies/credentials:** [[fetch(url, { credentials: \"include\" })]] ke saath server ko [[Access-Control-Allow-Credentials: true]] dena padta hai, aur tab [[Allow-Origin]] **[[*]] nahi ho sakta** — ek **specific origin** dena zaroori hai (aur [[Vary: Origin]]). Ye sabse zyada galti wali jagah hai.`,
    `**Dev me hal:** (1) Server me [[cors]] middleware lagao (Express: [[app.use(cors({ origin: \"http://localhost:5173\" }))]]). (2) Dev server ka **proxy** (Vite me [[server.proxy]]) — browser ko lagta hai request same-origin ko ja rahi hai. (3) [[mode: \"no-cors\"]] **hal nahi** hai: wo \"opaque\" response deta hai jise tum padh hi nahi sakte.`,
    `**Public API me:** [[Access-Control-Allow-Origin: *]] theek hai agar data sabke liye khula hai aur cookies nahi chahiye. Private API me hamesha **sirf apni origins ki list** allow karo. Aur server me **origin ko bina check kiye reflect mat karo** (jo bheja wahi wapas likh dena) — ye asal me sab ko allow karna hai.`],
  code:{demo:false, src:`// ---------- CLIENT (https://myapp.in) ----------
// Simple GET: browser sirf response ka header dekhta hai
const res = await fetch("https://api.shop.in/products");

// JSON POST + Authorization = simple nahi -> pehle OPTIONS (preflight) jayega
await fetch("https://api.shop.in/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
  body: JSON.stringify({ item: "chai" }),
  credentials: "include",            // cookies bhi: server ko specific origin dena padega
});

// ---------- SERVER (Express) ----------
// import cors from "cors";
// app.use(cors({
//   origin: "https://myapp.in",              // * nahi (credentials ke saath)
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   credentials: true,
//   maxAge: 600,                             // preflight 10 min yaad rakho
// }));

// ---------- Browser aur server ke beech (headers) ----------
// 1) OPTIONS /orders
//    Origin: https://myapp.in
//    Access-Control-Request-Method: POST
//    Access-Control-Request-Headers: content-type, authorization
//
// 2) 204 No Content
//    Access-Control-Allow-Origin: https://myapp.in
//    Access-Control-Allow-Methods: GET, POST, PUT, DELETE
//    Access-Control-Allow-Headers: Content-Type, Authorization
//    Access-Control-Allow-Credentials: true
//
// 3) POST /orders  (asli request)   ->  response me bhi Allow-Origin chahiye

// Console error (matlab server ne allow nahi kiya):
// "Access to fetch at 'https://api.shop.in/orders' from origin 'https://myapp.in'
//  has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header..."`, note:`CORS = **server ki ijaazat, browser ka chowkidaar**. Error aaye to **server ke headers theek karo**, frontend me [[no-cors]] se chhupao mat.`},
  mistakes:[
    `CORS error ko frontend me [[mode: \"no-cors\"]] ya headers jodkar theek karne ki koshish. Hal server me hai (Allow-Origin header) ya dev proxy. [[no-cors]] se jawab \"opaque\" ho jata hai jise padh nahi sakte.`,
    `Credentials ([[credentials: \"include\"]]) ke saath server me [[Access-Control-Allow-Origin: *]] rakhna. Credentials ke saath specific origin dena padta hai aur [[Allow-Credentials: true]]; warna browser block kar deta hai.`],
  quiz:[
    {q:`Preflight request kab hoti hai aur kaun si method/header ke saath?`, a:`Jab request simple nahi hoti: [[PUT/DELETE/PATCH]] method, custom header ([[Authorization]]) ya [[Content-Type: application/json]]. Browser pehle [[OPTIONS]] bhejkar puchta hai, server haan kahe tabhi asli request jaati hai.`},
    {q:`CORS server ko hackers se bachata hai ya kisi aur ko?`, a:`Ye **user ke browser ko doosri site ke JS se** bachata hai. curl/Postman/server code par CORS lagta hi nahi, isliye server ko attackers se bachane ke liye alag auth/validation chahiye.`}],
  recap:`Origin = scheme+host+port. SOP doosre origin ka jawab padhne se rokta hai; CORS server ke headers se ijaazat deta hai (Access-Control-Allow-Origin). Non-simple requests par preflight OPTIONS. Credentials ke saath specific origin. Hal server/proxy me.`,
  can:[`Samjha sakte ho CORS kyun hai aur preflight kab hota hai`, `CORS error milne par sahi jagah (server header/dev proxy) par theek kar sakte ho`] },

{ i:13, slug:'json', icon:'braces', title:'JSON — parse, stringify, replacer, reviver, formatting',
  hook:`Courier ko parcel dene se pehle tum use **ek standard dabbe me** pack karte ho jise har shehar ka courier pehchanta hai — taaki bheje gaye saaman ka dabba wahan khulne par wahi cheez nikle. **JSON** (JavaScript Object Notation) data ka wahi **standard dabba** hai: ek **text format** jisme har language, har server aur har app data bhej-le sakta hai. JS object ko JSON text me pack karna **[[JSON.stringify]]** hai, aur text ko khol kar wapas object banana **[[JSON.parse]]**. Do chhote helpers — **replacer** (pack karte waqt kya rakhna) aur **reviver** (kholte waqt kya badalna) — ise aur taqatwar banate hain.`,
  points:[
    `**JSON ke niyam (ye JS object nahi, text hai):** keys **hamesha double quotes** me ([[\"name\"]]), strings **double quotes** me (single nahi), **trailing comma nahi**, **comments nahi**, values sirf: string, number, boolean, [[null]], array, object. [[undefined]], function, Symbol, Date, Map, Set JSON me hote hi nahi.`,
    `**[[JSON.parse(text)]]:** JSON text se JS value. **Galat JSON par [[SyntaxError]]** fenkta hai — isliye server/user se aaya text hamesha [[try/catch]] me parse karo. Helper: [[function safeParse(text, fallback = null) { try { return JSON.parse(text); } catch { return fallback; } }]].`,
    `**[[JSON.stringify(value)]]:** JS value se JSON text. Jo skip ya badal jata hai: [[undefined]]/function/Symbol wali **object keys hat jati hain** (array me [[null]] ban jate hain); [[NaN]]/[[Infinity]] → [[null]]; **Date** → ISO string (kyunki Date me [[toJSON()]] hai); **Map/Set** → khali [[{}]]; **BigInt** → TypeError; **circular reference** → TypeError.`,
    `**[[toJSON()]]:** agar kisi object me [[toJSON]] method hai to [[stringify]] us ka return value use karta hai. Date isi se ISO string banata hai. Apni class me bhi likh sakte ho taaki control rahe ki kaun sa data bahar jaye (jaise password hata dena).`,
    `**Formatting — teesra argument ([[space]]):** [[JSON.stringify(obj, null, 2)]] — 2 spaces se **sundar, padhne wala** output. [[\"\\t\"]] bhi chalta hai. Debugging, config files aur log ke liye bahut kaam ka. (Doosra argument [[null]] yahan replacer ke liye khali chhoda gaya.)`,
    `**Replacer — doosra argument:** (1) **Array:** sirf wahi keys rakho — [[JSON.stringify(user, [\"name\", \"age\"])]]. (2) **Function [[(key, value) => ...]]:** har pair par bulaya jata hai; jo lautaoge wahi jayega; [[undefined]] lautao to wo key hat jati hai. [[JSON.stringify(user, (k, v) => k === \"password\" ? undefined : v)]].`,
    `**Reviver — [[JSON.parse]] ka doosra argument:** [[(key, value) => ...]] — har pair par chalta hai (andar se bahar ki taraf). Date jaise strings ko wapas Date banane me kaam aata hai: [[JSON.parse(text, (k, v) => k === \"joined\" ? new Date(v) : v)]]. Kyunki parse hone par Date wapas Date nahi banti, string hi rehti hai.`,
    `**Deep copy ka purana tareeka:** [[JSON.parse(JSON.stringify(x))]] sirf aise data par chalta hai jo upar ke niyamo me fit ho (Date string ban jati hai, undefined/function gum). Aaj [[structuredClone]] behtar hai (Shallow vs deep copy topic).`,
    `**Browser storage aur API me:** [[localStorage]] sirf strings rakhta hai, to objects [[JSON.stringify]] karke daalo aur [[JSON.parse]] karke nikalo. [[fetch]] ka [[res.json()]] andar [[JSON.parse]] hi hai. Bahut bade integers (> 2⁵³) ka precision JS number me jata hai — server se string me maango ya BigInt library lo.`],
  code:{demo:false, src:`const user = {
  name: "Asha",
  age: 21,
  password: "secret",
  joined: new Date("2024-01-15T10:00:00Z"),
  nickname: undefined,
  greet() {},
};

// 1) stringify: undefined/function gayab, Date -> string
console.log(JSON.stringify(user));
// {"name":"Asha","age":21,"password":"secret","joined":"2024-01-15T10:00:00.000Z"}

// 2) sundar format (3rd argument)
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
// {
//   "a": 1,
//   "b": [
//     1,
//     2
//   ]
// }

// 3) replacer: array = sirf ye keys; function = filter/badlo
console.log(JSON.stringify(user, ["name", "age"]));                       // {"name":"Asha","age":21}
console.log(JSON.stringify(user, (k, v) => (k === "password" ? undefined : v)));

// 4) parse + reviver: Date wapas Date
const text = JSON.stringify(user);
const back = JSON.parse(text, (k, v) => (k === "joined" ? new Date(v) : v));
console.log(back.joined instanceof Date, back.joined.getUTCFullYear());   // true 2024

// 5) galat JSON -> SyntaxError
function safeParse(t, fallback = null) {
  try { return JSON.parse(t); } catch { return fallback; }
}
console.log(safeParse("{ 'a': 1 }"));        // null  (single quotes JSON me nahi)
console.log(safeParse('{"a": 1}'));          // { a: 1 }

// 6) jo JSON me nahi jata
console.log(JSON.stringify([undefined, NaN, new Map([[1, 2]])]));  // [null,null,{}]
// JSON.stringify({ n: 10n });              // TypeError: BigInt

// 7) toJSON: apna control
const account = { id: 1, secret: "xyz", toJSON() { return { id: this.id }; } };
console.log(JSON.stringify(account));       // {"id":1}`, note:`JSON = **text**. [[stringify]] (object → text), [[parse]] (text → object, [[try/catch]] me). Replacer pack karte waqt, reviver kholte waqt.`},
  mistakes:[
    `JSON ko JS object jaisa likhna: single quotes, bina quotes ke keys ([[{ name: 'Asha' }]]), trailing comma ya comments. Ye valid JSON nahi hai aur [[JSON.parse]] [[SyntaxError]] dega. Keys aur strings double quotes me.`,
    `[[JSON.parse(JSON.stringify(obj))]] ko bina soche deep copy samajhna aur Date, [[undefined]], Map, function wale data par chalana. Date string ban jati hai, baaki gayab; bahut baar [[structuredClone]] behtar hai.`],
  quiz:[
    {q:`[[JSON.stringify]] [[undefined]], function aur Date ke saath kya karta hai?`, a:`Object ki keys me [[undefined]]/function wali keys **hat jati hain** (array me [[null]] ban jate hain). Date ek **ISO string** ban jati hai (kyunki uske paas [[toJSON]] hai).`},
    {q:`Reviver ka kaam kya hai aur ek udaharan do.`, a:`[[JSON.parse]] ka doosra argument jo har key-value par chalta hai taaki value badli ja sake. Jaise date-string ko wapas Date banana: [[(k, v) => k === \"joined\" ? new Date(v) : v]].`}],
  recap:`JSON = text format (double quotes, no comments/trailing comma). parse (SyntaxError se bachne ko try/catch), stringify (undefined/function gum, Date string, Map {}), toJSON, space (formatting), replacer, reviver; localStorage me JSON.`,
  can:[`JSON ko safely parse/stringify kar sakte ho aur nikalne wali chhoti dikkatein pehchan sakte ho`, `Replacer se secret hatana aur reviver se Date wapas banana jante ho`] },

{ i:14, slug:'xmlhttprequest', icon:'clock', title:'XMLHttpRequest — legacy, understanding only',
  hook:`Purani **Ambassador gaadi** ko dekho. Wo aaj bhi sadko par kabhi-kabhi dikh jati hai, kai logon ki yaadon me hai, aur kabhi-kabhi kisi purani sarkari file me use chal rahi hoti hai. Par aaj koi nayi gaadi **Ambassador jaisi** nahi banata — **fetch** aaj ki gaadi hai. **XMLHttpRequest (XHR)** wahi Ambassador hai: ye pehla tareeka tha jisse browser page ko reload kiye bina server se data mangwa sakta tha (isi se \"AJAX\" ka daur shuru hua). Tum ise **likhne ke liye nahi, sirf pehchanne ke liye** seekh rahe ho — taaki purane code, tutorials, aur jQuery/axios ke andar ka kaam samajh sako.`,
  points:[
    `**Naam ka chakkar:** \"XML\" naam sirf itihaas hai. XHR kisi bhi data (JSON, text, HTML, file) ke liye chalta hai, XML ke liye zaroori nahi. \"AJAX\" = Asynchronous JavaScript And XML, jo isi par bana tha.`,
    `**Basic tareeka:** [[const xhr = new XMLHttpRequest(); xhr.open(\"GET\", url); xhr.onload = () => { ... }; xhr.onerror = () => { ... }; xhr.send();]]. Pehle [[open(method, url)]], phir handlers, aakhir me [[send(body)]]. Callback-based hai — Promise nahi.`,
    `**Jawab padhna:** [[xhr.status]] (200, 404...), [[xhr.statusText]], [[xhr.responseText]] (text), [[xhr.response]], aur [[xhr.responseType = \"json\"]] set karo to [[xhr.response]] seedha parsed object hota hai. Header ke liye [[xhr.getResponseHeader(\"content-type\")]].`,
    `**[[readyState]] ki 5 awasthaayein:** [[0]] UNSENT, [[1]] OPENED, [[2]] HEADERS_RECEIVED, [[3]] LOADING (data aa raha hai), [[4]] DONE. Purane code me [[onreadystatechange]] me [[if (xhr.readyState === 4)]] likha milta hai. Aaj ke liye [[onload]] kaafi hai.`,
    `**Events:** [[onload]] (response aa gaya, status chahe 404 ho — fetch ki tarah), [[onerror]] (network fail), [[ontimeout]] ([[xhr.timeout = 5000]]), [[onabort]], aur [[onprogress]] (download progress). Header bhejne ke liye [[xhr.setRequestHeader(name, value)]] ([[open]] ke baad, [[send]] se pehle).`,
    `**Cancel:** [[xhr.abort()]]. (Fetch me iske liye [[AbortController]] hai.) **Synchronous mode** ([[open(method, url, false)]]) page ko rok deta hai aur ab **band (deprecated)** hai — kabhi use mat karo.`,
    `**Fetch se kyun badla gaya:** (1) Promise-based — async/await ke saath saaf. (2) Chhota, saaf API. (3) Request/Response/Headers alag objects. (4) Streams ka support. Fetch ki kamiyaan: upload ka progress nahi (XHR me [[xhr.upload.onprogress]] hai), aur timeout ke liye [[AbortSignal.timeout]] chahiye.`,
    `**Aaj kab milega:** purane projects, jQuery ([[$.ajax]]), purani libraries, aur **axios** ka browser version (andar XHR hi use karta hai). File upload ka progress bar dikhana ho to kai log aaj bhi XHR lagate hain. Interview me \"fetch vs XHR\" puch sakte hain.`,
    `**Promise me lapetna (jaanne ke liye):** [[new Promise((resolve, reject) => { xhr.onload = () => (xhr.status < 400 ? resolve(xhr.response) : reject(new Error(xhr.status))); xhr.onerror = () => reject(new Error(\"network\")); xhr.send(); })]]. Isse dikhta hai ki fetch ne yahi boilerplate hata diya.`],
  code:{demo:false, src:`// Purane tareeke: XHR (sirf pehchaan ke liye)
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://jsonplaceholder.typicode.com/todos/1");
xhr.responseType = "json";          // response seedha object
xhr.timeout = 5000;                 // 5 second

xhr.onload = () => {
  // 404/500 par bhi onload chalta hai (fetch ki tarah); status khud dekho
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log(xhr.response.title);   // "delectus aut autem"
  } else {
    console.log("HTTP error", xhr.status);
  }
};
xhr.onerror   = () => console.log("network error");
xhr.ontimeout = () => console.log("timeout");
xhr.send();

// Upload progress: aaj bhi XHR ki ek khaas taqat
// xhr.upload.onprogress = (e) => console.log(Math.round((e.loaded / e.total) * 100) + "%");

// Wahi kaam fetch me (aaj ka tareeka)
async function todo() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return (await res.json()).title;
}
todo().then(console.log);`, note:`XHR = **callbacks + events**, fetch = **Promise**. Naya code fetch me likho; XHR purane code padhne aur upload-progress ke liye jaano.`},
  mistakes:[
    `Naye project me XHR se shuru karna. Fetch (ya axios/ky jaisi library) zyada saaf aur Promise-based hai. XHR sirf purane code ya upload progress ke liye.`,
    `[[open]] se pehle [[setRequestHeader]] bulana ya [[send]] ke baad header jodna (InvalidStateError). Order: [[open]] → headers → [[send]]. Aur synchronous mode ([[false]] argument) use karna — wo page jam karta hai aur band ho chuka hai.`],
  quiz:[
    {q:`XHR aur fetch ke beech teen bade farak batao.`, a:`XHR callback/event-based hai, fetch Promise-based. Fetch ka API saaf aur chhota hai (Request/Response/Headers). XHR me upload progress milta hai, fetch me nahi (timeout/cancel ke liye fetch me AbortController).`},
    {q:`XHR ka [[readyState === 4]] ka matlab kya hai?`, a:`[[DONE]] — request poori ho chuki hai aur response aa chuka hai (safal ya fail dono me). Aaj ke code me ise [[onload]] event se hi pakda jata hai.`}],
  recap:`XHR purana (AJAX wala) tareeka: open → handlers → send; callback/events; readyState 0-4; onload/onerror/ontimeout; abort; sync mode band. Fetch ne promise-based saaf API diya; XHR purane code aur upload progress ke liye jaano.`,
  can:[`Purane XHR code ko padhkar fetch me badal sakte ho`, `Batate ho ki fetch kya behtar karta hai aur XHR ki kya khaas taqat hai`] },
];
