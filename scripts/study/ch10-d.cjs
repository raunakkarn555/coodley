// Stage 1.3 · Chapter c1-3-4 (Async JavaScript — Critical) · topics 15-18
module.exports = [
{ i:15, slug:'server-sent-events', icon:'volume', title:'Server-Sent Events — one-way server push, EventSource',
  hook:`Radio par **cricket ki live commentary** chalti hai. Tum radio se kuch **poochhte nahi** — bas **sunte** ho, aur jab bhi kuch hota hai (chauka, wicket) commentator turant bol deta hai. Khabar **sirf ek taraf** se aati hai: station → tum. Normal website me hum **baar-baar server se poochhte** hain: \"koi nayi khabar? koi nayi khabar?\" (polling) — jo bekaar mehnat hai. **Server-Sent Events (SSE)** me browser ek baar connection kholta hai aur **server jab chahe** naya data **dhakel** (push) deta hai. Live score, notifications, progress bar, logs — jahan sirf server se client ko updates chahiye wahan ye sabse saaf tareeka hai.`,
  points:[
    `**Kya hai:** ek **normal HTTP connection jo khula rehta hai**, aur server us par **text ke tukde** bhejta rehta hai. Browser ka [[EventSource]] object ise sambhalta hai. **Sirf server → client** (one-way). Client ko kuch bhejna ho to alag normal [[fetch]] se.`,
    `**Client side (bahut chhota):** [[const es = new EventSource(\"/events\");]] phir [[es.onmessage = (e) => console.log(e.data);]]. [[e.data]] hamesha **string** hota hai — JSON ho to [[JSON.parse(e.data)]]. Naam wale events ke liye [[es.addEventListener(\"score\", (e) => ...)]]. Band karne ke liye [[es.close()]].`,
    `**Server ka format (text/event-stream):** response ka [[Content-Type: text/event-stream]] hona chahiye, aur har message **text lines** ka tukda jo **khali line se khatam** hota hai: [[data: hello\\n\\n]]. Kai lines ka data: [[data: line1\\ndata: line2\\n\\n]]. Aur options: [[event: score]] (naam), [[id: 42]] (message ki pehchan), [[retry: 5000]] (reconnect delay ms me). [[: comment]] se shuru line sirf keep-alive hai.`,
    `**Auto-reconnect (bina kuch kiye):** connection toot jaye to browser **apne aap dobara jodta hai** (default kuch second baad). Reconnect par wo header [[Last-Event-ID]] me aakhri [[id]] bhejta hai, taaki server **chhute hue messages wahin se bhej sake**. Ye WebSocket me haath se likhna padta hai.`,
    `**[[readyState]] aur events:** [[es.readyState]]: [[0]] CONNECTING, [[1]] OPEN, [[2]] CLOSED. Events: [[onopen]], [[onmessage]], [[onerror]] (network error par bhi — browser ab reconnect karega; [[2]] ho gaya to reconnect nahi karega).`,
    `**SSE vs WebSocket vs Polling:** **Polling** — baar-baar poochho; saada par bekaar traffic aur der. **SSE** — server se push, saada HTTP par, auto-reconnect, text only. **WebSocket** — **do-tarfa** (dono taraf se), binary bhi, par zyada complex (alag protocol, reconnect khud). Sirf server-to-client ho to **SSE kaafi hai**; chat jaisi do-tarfa baat me WebSocket.`,
    `**Limits aur savdhani:** (1) **Custom headers nahi** bhej sakte ([[EventSource]] me [[Authorization]] header nahi lagta) — cookies ya URL me token ya fetch-stream use karo. (2) HTTP/1.1 me ek domain ke liye ~**6 connections** ki browser limit — kai tabs me problem; HTTP/2 me ye limit kaafi badi hoti hai. (3) Sirf **text** (UTF-8). (4) CORS ke niyam yahan bhi lagte hain ([[new EventSource(url, { withCredentials: true })]]). (5) Proxies/servers buffering band rakhein, warna messages atak jate hain.`,
    `**Real use:** live scores/stocks, notification feeds, deployment/job ka progress, log tailing, collaborative app me \"kisi ne update kiya\" ka sanket, aur **AI chat ka token-by-token streaming jawab** (aksar isi tarah ke stream se aata hai). Naye APIs me [[fetch]] ke [[res.body]] (ReadableStream) se bhi aisa stream padh sakte ho (header ya POST ke saath).`],
  code:{demo:false, src:`// ---------- SERVER (Node, bina library) ----------
import http from "node:http";

http.createServer((req, res) => {
  if (req.url !== "/events") { res.writeHead(404).end(); return; }

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
    "Access-Control-Allow-Origin": "*",         // dusre origin se chalana ho to
  });

  let id = 0;
  const timer = setInterval(() => {
    id++;
    res.write("id: " + id + "\\n");
    res.write("event: score\\n");
    res.write("data: " + JSON.stringify({ runs: id * 4, over: id }) + "\\n\\n");  // khali line = message khatam
  }, 1000);

  req.on("close", () => clearInterval(timer));  // client gaya, safai
}).listen(3000);

// ---------- CLIENT (browser) ----------
const es = new EventSource("http://localhost:3000/events");

es.addEventListener("score", (e) => {
  const { runs, over } = JSON.parse(e.data);    // e.data string hota hai
  console.log("over", over, "-> runs", runs, "| lastEventId:", e.lastEventId);
});

es.onopen  = () => console.log("jud gaya");
es.onerror = () => console.log("toota, browser dobara jodega (readyState:", es.readyState + ")");

// band karna ho:
// es.close();`, note:`SSE = **ek baar connection, server jab chahe push**. Client me [[EventSource]], server me [[text/event-stream]] aur **khali line** se message ka ant.`},
  mistakes:[
    `Server me message ke aakhir me **khali line** (\\n\\n) na likhna — browser message ko poora hi nahi maanta aur [[onmessage]] chalta hi nahi. Aur [[Content-Type: text/event-stream]] dena bhool jana.`,
    `SSE se client → server data bhejne ki koshish ya [[Authorization]] header lagana. [[EventSource]] ek-tarfa hai aur custom headers nahi deta. Bhejne ke liye alag [[fetch]]; auth ke liye cookie ya WebSocket.`],
  quiz:[
    {q:`SSE aur WebSocket me sabse bada fark kya hai? Kab SSE chuna jaye?`, a:`SSE **ek-tarfa** (server → client) hai, saada HTTP par, text only, auto-reconnect ke saath. WebSocket do-tarfa aur binary bhi. Sirf server se updates chahiye (scores, notifications, progress) to SSE kaafi hai.`},
    {q:`Connection toot jaane par [[EventSource]] kya karta hai aur [[Last-Event-ID]] kya hai?`, a:`Browser apne aap dobara jodta hai aur header [[Last-Event-ID]] me aakhri mila hua [[id]] bhejta hai, taaki server chhute hue messages wahin se bhej sake.`}],
  recap:`SSE: ek khula HTTP connection, server → client push; client EventSource (onmessage/addEventListener, close); server text/event-stream, data:/event:/id:/retry:, khali line se ant; auto-reconnect + Last-Event-ID; ek-tarfa, headers nahi.`,
  can:[`EventSource aur text/event-stream ka chhota server-client example likh sakte ho`, `SSE, polling aur WebSocket me sahi chunav kar sakte ho`] },

{ i:16, slug:'build-weather-app', icon:'sun', title:'Build: Weather app with fetch + async/await + OpenWeather API',
  hook:`Ab tak tumne **kal-purze** alag-alag seekhe: fetch, async/await, try/catch, JSON, AbortController. Aaj in sab ko jodkar **ek asli, kaam karne wala mini-app** banate hain — **mausam ka app**. User shehar ka naam likhta hai, tumhara code **OpenWeather ke server se aaj ka mausam** mangwata hai aur screen par dikha deta hai. Ye wahi chhota project hai jo har beginner ke portfolio me hota hai, aur isi se pata chalta hai ki **loading, error aur safal** — teeno halaton ko kaise sambhalte hain. Pehle plan, phir code.`,
  points:[
    `**Kya banana hai:** ek input box (shehar), ek \"Dekho\" button, aur ek jagah jahan shehar ka naam, temperature, \"feels like\", humidity, hawa ki raftaar aur description dikhe. Galat shehar likhne par **saaf message** (\"Shehar nahi mila\"). Last dekha hua shehar yaad rakhe.`,
    `**API key lena:** [[openweathermap.org]] par free account banao, **API key** lo ([[appid]]). Aaj ka mausam wala endpoint: [[https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=KEY&units=metric&lang=hi]]. [[units=metric]] se Celsius. (Free plan, endpoints aur key activate hone ka waqt **docs me verify karo** — API badal sakti hai.)`,
    `**Response ka shape (kaam ke hisse):** [[name]] (shehar), [[main.temp]], [[main.feels_like]], [[main.humidity]], [[wind.speed]], [[weather[0].description]], [[weather[0].icon]], [[sys.country]]. Galat shehar par status **404** aur body me [[{ cod: \"404\", message: \"city not found\" }]]. Galat key par **401**.`,
    `**Step 1 — data laane wala function:** [[async function getWeather(city, signal)]]: URL banao (**[[URLSearchParams]]** se, city encode ho), [[fetch(url, { signal })]], **[[res.ok]] check karo** — 404 par apna [[NotFoundError]], 401 par [[AuthError]], baaki par [[HttpError]], phir [[res.json()]]. (Custom errors wale topic ka use!)`,
    `**Step 2 — UI ke teen halaat:** **loading** (\"Dhoondh raha hoon...\", button band), **success** (card dikhao), **error** (message dikhao). Ek chhota [[state]] object ya [[setStatus(\"loading\" | \"error\" | \"ok\")]] rakho. [[try/catch/finally]] me [[finally]] me loading band karo.`,
    `**Step 3 — safe render:** shehar ka naam API se aata hai, to use [[innerHTML]] me mat daalo (XSS). [[textContent]] use karo, ya [[createElement]]. Icon image URL: [[https://openweathermap.org/img/wn/10d@2x.png]] (icon code se banta hai).`,
    `**Step 4 — race condition aur double-click:** har nayi search me purani ko [[AbortController]] se cancel karo ([[AbortError]] ko ignore). Button ko loading ke dauran [[disabled]] rakho. **Input khali ho** to request mat bhejo; shuru ke aur aakhir ke space [[trim()]] karo.`,
    `**Step 5 — yaaddasht aur extras:** aakhri shehar [[localStorage]] me ([[JSON.stringify]]), page khulte hi wahi dikhao. Bonus: **5-din ki forecast** ([[/forecast]] endpoint) ko [[Promise.all]] se saath me maango; Celsius/Fahrenheit toggle; aur search me thoda delay (**debounce**) lagao.`,
    `**API key ka sach:** frontend JS me rakhi key **koi bhi dekh sakta hai** (DevTools). Seekhne ke liye theek hai (free key, usage limit), par **asli projects me server/proxy ke peeche** rakho aur key ko git me commit mat karo ([[.env]], Vite me [[import.meta.env.VITE_KEY]]).`,
    `**Checklist:** (a) [[res.ok]] check hua. (b) 404/401/network teeno ke alag message. (c) loading band [[finally]] me. (d) [[textContent]], innerHTML nahi. (e) purani request abort hoti hai. (f) khali input par request nahi. (g) key hard-code git me nahi gayi. (h) last city yaad rehta hai.`],
  code:{demo:false, src:`// ---------- weather.js ----------
const API_KEY = "YOUR_OPENWEATHER_KEY";              // yahan apni key (git me mat daalo)
const BASE = "https://api.openweathermap.org/data/2.5/weather";

class HttpError extends Error {
  constructor(message, status) { super(message); this.name = "HttpError"; this.status = status; }
}

async function getWeather(city, signal) {
  const params = new URLSearchParams({ q: city, appid: API_KEY, units: "metric", lang: "hi" });
  const res = await fetch(BASE + "?" + params, { signal });

  if (res.status === 404) throw new HttpError("Shehar nahi mila", 404);
  if (res.status === 401) throw new HttpError("API key galat hai", 401);
  if (!res.ok) throw new HttpError("Server error (" + res.status + ")", res.status);

  const d = await res.json();
  return {
    city: d.name + ", " + d.sys.country,
    temp: Math.round(d.main.temp),
    feels: Math.round(d.main.feels_like),
    humidity: d.main.humidity,
    wind: d.wind.speed,
    text: d.weather[0].description,
    icon: "https://openweathermap.org/img/wn/" + d.weather[0].icon + "@2x.png",
  };
}

// ---------- main.js (index.html me: input#city, button#go, div#out) ----------
const input = document.querySelector("#city");
const button = document.querySelector("#go");
const out = document.querySelector("#out");
let controller;

async function search(city) {
  city = city.trim();
  if (!city) { out.textContent = "Shehar ka naam likho"; return; }

  controller?.abort();                               // purani request cancel
  controller = new AbortController();
  button.disabled = true;
  out.textContent = "Dhoondh raha hoon...";

  try {
    const w = await getWeather(city, controller.signal);
    out.replaceChildren();                            // purana saaf
    const title = document.createElement("h2");
    title.textContent = w.city;                       // textContent: XSS safe
    const line = document.createElement("p");
    line.textContent = w.temp + "°C (mehsoos: " + w.feels + "°C) · " + w.text +
      " · humidity " + w.humidity + "% · hawa " + w.wind + " m/s";
    const img = document.createElement("img");
    img.src = w.icon; img.alt = w.text;
    out.append(img, title, line);
    localStorage.setItem("lastCity", JSON.stringify(city));
  } catch (err) {
    if (err.name === "AbortError") return;            // naya search aa gaya
    out.textContent = err instanceof HttpError ? err.message : "Internet check karo";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", () => search(input.value));
input.addEventListener("keydown", (e) => { if (e.key === "Enter") search(input.value); });

const last = JSON.parse(localStorage.getItem("lastCity") ?? "null");
if (last) { input.value = last; search(last); }`, note:`Pehle **khud banane ki koshish karo**, phir ye dekho. Is ek app me fetch, async/await, try/catch/finally, custom error, JSON, AbortController, URLSearchParams aur localStorage — sab laga hai.`},
  mistakes:[
    `API ke [[404]]/[[401]] ko [[catch]] me aane ki ummeed karna aur [[res.ok]] check na karna. Fetch in par reject nahi hota; bina check ke [[d.main.temp]] par TypeError aata hai (error body me [[main]] nahi hota).`,
    `API key ko public repo me commit kar dena, ya shehar ka naam [[innerHTML]] me daal dena. Key leak hoti hai aur data XSS ka rasta ban sakta hai. [[.env]] aur [[textContent]] use karo.`],
  quiz:[
    {q:`Is app ko loading, success aur error teeno halaat me kaise dikhaoge?`, a:`Request shuru hote hi \"loading\" message aur button disable; safal par card render; [[catch]] me error type ke hisaab se message; aur [[finally]] me button wapas enable karo.`},
    {q:`Weather app me [[AbortController]] kyun lagaya?`, a:`User jaldi-jaldi search kare to purani request ko cancel karne ke liye, taaki der se aayi purani city ka data nayi search ke upar na likh jaye (race condition).`}],
  recap:`Plan: key → getWeather (URLSearchParams, res.ok, custom errors) → UI ke teen halaat (loading/success/error) → textContent se safe render → AbortController + disabled button → localStorage me last city. Key ko public mat karo.`,
  can:[`fetch + async/await se ek poora chhota API-app (loading/success/error ke saath) bana sakte ho`, `Safe rendering (textContent), error handling aur race-condition (AbortController) ko app me laga sakte ho`] },

{ i:17, slug:'build-retry-exponential-backoff', icon:'rotate', title:'Build: Retry function with exponential backoff',
  hook:`Tum kisi **mashhoor restaurant ka phone number** lagate ho aur line **busy** hai. Kya karte ho? Pehle turant dobara lagate ho (busy), phir 10 second ruke (busy), phir ek minute ruke... aur kuch der baad **lag jata hai**. Agar tum har **1 second par** hi lagate rehte to wo phone aur bhi busy ho jata, aur tumhari bhi mehnat jaati. Internet me bhi servers kabhi **thodi der ke liye** fail ho jate hain (traffic, restart, network jhatka). Aise **temporary failure** me **dobara koshish** karna sahi hai — par **har baar zyada der ruk kar**. Isi ko **exponential backoff** kehte hain, aur isse ek reusable [[retry()]] function banayenge.`,
  points:[
    `**Retry kab sahi hai:** **temporary** errors me — network error (internet jhatka), **5xx** (server problem: 500, 502, 503, 504), **429** (bahut zyada requests; \"thodi der baad\") aur timeout. **Kabhi retry nahi:** 4xx jahan galti **tumhari request me hai** (400 galat data, 401 login nahi, 403 mana, 404 nahi mila) — dobara bhejne par wahi jawab milega.`,
    `**Idempotent hona zaroori:** retry tab surakshit hai jab wahi request **dobara** chalne se nuksaan na ho. GET, PUT, DELETE normally idempotent; **POST nahi** (do baar \"order dena\"!). POST retry karna ho to server ko **idempotency key** do jo duplicate pehchan sake.`,
    `**Exponential backoff ka formula:** pehle fail ke baad kam wait, har baar **double**: [[delay = baseDelay * 2 ** attempt]]. Jaise base 500 ms → 500, 1000, 2000, 4000... Saath me ek **maximum limit (cap)** rakho ([[Math.min(maxDelay, ...)]]) taaki delay hazaar second na ho jaye.`,
    `**Jitter (thodi randomness):** agar 1000 clients ek saath fail hue aur sab ek hi pal (500 ms, 1000 ms...) par retry karein to server par **ek saath bhaari laat** aati hai (thundering herd). Isliye delay me **random hissa** jodte hain: **full jitter** — [[Math.random() * delay]]. Isse retries bikhar jate hain.`,
    `**Max attempts:** hamesha ek seema ([[retries = 3]]) — warna infinite loop. Aakhri attempt bhi fail ho to **aakhri error ko fenk do** (rethrow) taaki caller ko pata chale.`,
    `**[[shouldRetry]] hook:** caller tay kare ki kaun sa error retry layak hai: [[shouldRetry: (err) => err.status >= 500 || err.name === \"TypeError\"]] (fetch ke network failure par [[TypeError]] aata hai). Default me sab retry karna theek nahi.`,
    `**[[Retry-After]] header:** 429/503 par server kabhi-kabhi header me batata hai kitni der ruko ([[Retry-After: 3]] seconds). Ho sake to usko maano, apne formula se pehle.`,
    `**Cancel aur logging:** retry ke beech me user cancel kare to **[[AbortSignal]]** se roko ([[signal.aborted]] dekhkar), aur har retry par [[onRetry(err, attempt, delay)]] callback se log karo. Sleep ke liye wahi chhota [[wait(ms)]] promise.`,
    `**Testing:** ek **flaky function** banao jo pehle 2 baar fail aur teesri baar safal ho; jitter band ([[jitter: false]]) rakho taaki delays predictable hon (50, 100, 200 ms). Jitter ke saath test me [[Math.random]] ko pakka karo ya sirf range check karo. **Aage (circuit breaker):** agar service lagataar fail ho rahi hai to kuch der ke liye request bhejna hi band kar do — alag, advanced idea.`],
  code:{demo:false, src:`const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, {
  retries = 3,                 // kitni baar dobara koshish (pehli ke baad)
  baseDelay = 500,             // pehla wait (ms)
  maxDelay = 8000,             // wait ki upari seema
  jitter = true,               // thodi randomness
  shouldRetry = () => true,    // kaun sa error retry layak
  onRetry,                     // log/UI ke liye
} = {}) {
  let attempt = 0;
  while (true) {
    try {
      return await fn(attempt);                       // safal: nateeja lautao
    } catch (err) {
      if (attempt >= retries || !shouldRetry(err)) throw err;   // aakhri ya retry ke layak nahi

      const exp = Math.min(maxDelay, baseDelay * 2 ** attempt); // 500, 1000, 2000...
      const delay = jitter ? Math.random() * exp : exp;         // full jitter
      onRetry?.(err, attempt + 1, Math.round(delay));
      await sleep(delay);
      attempt++;
    }
  }
}

// ---- test: flaky function (2 baar fail, 3rd par safal) ----
let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error("server busy " + calls);
  return "success on call " + calls;
};

retry(flaky, {
  jitter: false,
  baseDelay: 50,
  onRetry: (e, n, d) => console.log("retry", n, "after", d + "ms:", e.message),
}).then(console.log);
// retry 1 after 50ms: server busy 1
// retry 2 after 100ms: server busy 2
// success on call 3

// ---- hamesha fail: aakhri error bahar aata hai ----
retry(async () => { throw new Error("always"); }, { retries: 1, baseDelay: 10, jitter: false })
  .catch((e) => console.log("final:", e.message));       // "final: always"

// ---- fetch ke saath: sirf temporary errors par retry ----
// await retry(async () => {
//   const res = await fetch(url);
//   if (res.status >= 500 || res.status === 429) { const e = new Error("HTTP " + res.status); e.status = res.status; throw e; }
//   if (!res.ok) { const e = new Error("HTTP " + res.status); e.status = res.status; e.fatal = true; throw e; }
//   return res.json();
// }, { shouldRetry: (e) => !e.fatal });`, note:`**Fail → ruko → double ruko → seema tak → thoda random → aakhir me error fenko.** 4xx par retry nahi, POST par idempotency key.`},
  mistakes:[
    `Har error par retry karna (404, 401 jaise 4xx par bhi) ya bina seema ke infinite retry. Wahi jawab baar-baar aata hai aur server par bojh badhta hai. [[shouldRetry]] aur [[retries]] limit lagao.`,
    `Fix delay (har baar 1 second) ya sabke liye ek hi delay (bina jitter). Server par ek saath laat aati hai. Exponential + jitter + cap lagao. Aur aakhri failure par error ko nigal jana — rethrow karo.`],
  quiz:[
    {q:`Delay ka exponential formula kya hai aur jitter kyun?`, a:`[[delay = base * 2 ** attempt]] (cap ke saath). Jitter (random hissa) isliye ki sab clients ek hi waqt retry na karein, jisse server par ek saath bhaari laat (thundering herd) na aaye.`},
    {q:`POST request ko retry karna khatarnak kyun hai?`, a:`Wo idempotent nahi hota — retry se kaam do baar ho sakta hai (do orders). Server ko idempotency key do ya sirf safe/idempotent requests retry karo.`}],
  recap:`retry(fn, opts): try → fail par shouldRetry/limit check → delay = min(cap, base * 2**attempt) (jitter) → sleep → dobara; aakhir me rethrow. Sirf temporary (network, 5xx, 429), idempotent kaamo par.`,
  can:[`Reusable retry function likh sakte ho (exponential backoff, cap, jitter, shouldRetry)`, `Batate ho kab retry karna chahiye aur kab nahi (idempotency, 4xx)`] },

{ i:18, slug:'interview-event-loop-output-order', icon:'mic', title:'Interview: Event loop — output order of setTimeout/Promise/async code?',
  hook:`Interview me tumhe ek **chhota sa code** dikhaya jata hai (10 line) aur poochha jata hai: \"**isme console.log kis order me print honge?**\" Ye sawal **kisi ratte** ka nahi, **soch** ka test hai. Interviewer dekhna chahta hai ki tum event loop ko **ek tarteeb se (step-by-step)** chala sakte ho ya nahi. Is page par tumhe **ek hi chhota tarika** milega jo har aise sawal par lagta hai, aur 5 aise sawal (aasan se mushkil) jinke jawab tum **khud pehle likhna**, phir dekhna.`,
  points:[
    `**Tarika (5 kadam, har sawal par yehi):** (1) **Sync code** upar se neeche chalao aur turant print karo. (2) Jo [[setTimeout]] mile use **macrotask queue** me daalo (delay ke hisaab se), jo [[.then]]/[[await]]-ke-baad mile use **microtask queue** me daalo. (3) Sync khatam hone par **saare microtasks** (FIFO) chalao — chalte waqt naye microtasks jud sakte hain, unhe bhi isi round me. (4) Phir **ek macrotask** uthao, uska sync code chalao. (5) Dobara kadam 3.`,
    `**Kaun si line sync hai (aksar yahin galti):** [[new Promise(executor)]] ka **executor sync** hai. [[async function]] ka **pehla [[await]] tak ka hissa sync** hai. Sirf [[.then/.catch/.finally]] ke callbacks aur [[await]] ke **baad** ka code microtask hai.`,
    `**[[await]] ka hisaab:** [[await p]] (native promise) ke baad ka code **ek microtask** me jata hai (lagbhag 1 tick). Isliye [[await]] ke baad ki line wahi kaam karti hai jaise [[p.then(() => baaki)]].`,
    `**Do chains ka milan:** do alag promise chains **baari-baari** (interleaved) chalti hain — ek step ek chain ka, ek doosri ka. Isliye ek chain poori khatam hone ke baad doosri nahi chalti.`,
    `**Tricky: then ke andar promise return karna:** [[.then(() => Promise.resolve(\"v\"))]] ek promise return karta hai, jise apnane me **2 extra microtask ticks** lagte hain. Isliye agle [[.then]] ke chalne me **der** ho jati hai (puzzle 5 me dekho).`,
    `**Ek hi macrotask ke andar microtasks:** macrotask (jaise ek timer callback) ke andar [[Promise.then]] lagao to wo **usi timer ke turant baad**, agle timer se **pehle** chalta hai.`,
    `**Interview me bolna kaise:** \"Pehle sync code chalega... phir microtask queue... phir macrotask.\" **Bolkar likho** — queue ko kaagaz par do dabbe (Microtasks | Macrotasks) bana ke dikhao. Galti ho bhi jaye to tarika dikha chuke ho. Aur batao: \"Isme sabse bada pehchan wala point ye hai ki executor sync hai.\"`,
    `**Aam follow-up sawal:** \"[[setTimeout(fn, 0)]] aur [[queueMicrotask]] me fark?\" \"Node me [[process.nextTick]] kahan?\" (microtask se bhi pehle) \"[[requestAnimationFrame]] kab?\" (render se pehle, microtasks ke baad). \"Microtask loop se page kyun jam hota hai?\" (starvation). \"async function ka return kaise promise banta hai?\"`,
    `**Practice ka tareeka:** har puzzle ko **pehle haath se likho**, phir chalao. Galat nikle to us step ko pakdo jahan tumne galat queue me daala. 10-12 puzzles ke baad pattern samajh aa jata hai.`],
  code:{demo:false, src:`// --- Puzzle 1: basic ---
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Jawab: 1, 4, 3, 2

// --- Puzzle 2: async/await ---
async function a1() { console.log("a1 start"); await a2(); console.log("a1 end"); }
async function a2() { console.log("a2"); }
console.log("script start");
setTimeout(() => console.log("setTimeout"), 0);
a1();
new Promise((res) => { console.log("promise1"); res(); }).then(() => console.log("promise2"));
console.log("script end");
// Jawab: script start, a1 start, a2, promise1, script end, a1 end, promise2, setTimeout

// --- Puzzle 3: timer ke andar microtask ---
setTimeout(() => { console.log("t1"); Promise.resolve().then(() => console.log("m1")); }, 0);
setTimeout(() => console.log("t2"), 0);
Promise.resolve().then(() => { console.log("m2"); setTimeout(() => console.log("t3"), 0); });
// Jawab: m2, t1, m1, t2, t3

// --- Puzzle 4: do chains interleave ---
Promise.resolve().then(() => console.log(1)).then(() => console.log(2)).then(() => console.log(3));
Promise.resolve().then(() => console.log("a")).then(() => console.log("b"));
// Jawab: 1, a, 2, b, 3

// --- Puzzle 5: then me promise return (2 extra ticks) ---
Promise.resolve().then(() => { console.log("x1"); return Promise.resolve("v"); }).then(() => console.log("x2"));
Promise.resolve().then(() => console.log("y1")).then(() => console.log("y2")).then(() => console.log("y3"));
// Jawab: x1, y1, y2, y3, x2`, note:`Har puzzle me wahi 5 kadam: **sync → microtasks (FIFO, naye bhi) → ek macrotask → dobara microtasks.** Pehle kaagaz par likho, phir chalao.`},
  mistakes:[
    `Promise executor ya [[async]] function ke pehle hisse ko async maan lena. Wo sync chalta hai. Output ka sabse aam galat order isi se aata hai — executor / [[await]] se pehle wali line sync print hoti hai.`,
    `[[setTimeout(fn, 0)]] ko [[.then]] se pehle ya \"turant\" maanna, ya ek chain ko doosri chain se pehle poora chalane ki sochna. Microtasks timers se pehle chalte hain, aur chains baari-baari chalti hain.`],
  quiz:[
    {q:`[[console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);]] ka output kya hai aur kyun?`, a:`1, 4, 3, 2. Pehle sync (1, 4), phir microtask (3), phir macrotask timer (2).`},
    {q:`[[async function f() { console.log(\"a\"); await null; console.log(\"b\"); }]] ko [[f(); console.log(\"c\");]] se bulaya to order?`, a:`a, c, b. [[await]] se pehle ka hissa sync (a), phir baaki sync (c), aur [[await]] ke baad ka (b) microtask me aata hai.`}],
  recap:`5 kadam: sync → microtasks (FIFO, naye bhi) → ek macrotask → dobara. Executor aur await se pehle sync; await ke baad aur .then microtask; chains baari-baari; then me promise return = 2 extra ticks; bolkar likho.`,
  can:[`Kisi bhi setTimeout/Promise/async code ka output order step-by-step bata sakte ho`, `Interview me queues ko likhkar aur bolkar samjha sakte ho`] },
];
