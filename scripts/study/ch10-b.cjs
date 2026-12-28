// Stage 1.3 · Chapter c1-3-4 (Async JavaScript — Critical) · topics 5-9
module.exports = [
{ i:5, slug:'promise-combinators', icon:'columns', title:'Promise combinators — all, allSettled, race, any — differences and use cases',
  hook:`Cricket team ke selectors **chaar tarah ke sawal** poochh sakte hain. (1) \"Kya **saare** 11 khiladi fit hain?\" — ek bhi unfit to jawab \"nahi\" (**all**). (2) \"Har khiladi ki fitness report **do**, fit ho ya unfit\" — sabka haal chahiye (**allSettled**). (3) \"**Jo sabse pehle** report de usi ka jawab lo\" (**race**). (4) \"**Koi ek bhi** fit mil jaye to kaafi hai\" (**any**). Promises ke chaar combinators bilkul inhi chaar sawalon ke jawab hain: ek saath kai promises ko ek hi promise me jodna.`,
  points:[
    `**Kyun chahiye:** jab kai async kaam **ek-doosre par nirbhar nahi** hain (user, orders, settings alag-alag API se), unhe ek ke baad ek chalane se samay barbaad hota hai. Unhe **ek saath shuru** karke ek combinator se sabka intezaar karte hain. Sabhi combinators ek **iterable of promises** lete hain aur ek **naya promise** lautate hain. Normal (non-promise) values bhi chalti hain.`,
    `**[[Promise.all([p1, p2, p3])]]:** **saare** safal hon to ek **array of results** (aur order wahi jo input ka tha, chahe kaun pehle khatam hua). **Ek bhi fail** hua to **turant reject** (fail-fast), us pehle error ke saath; baaki promises chalte rehte hain par unka nateeja ignore ho jata hai. Use: saare data **zaroori** ho (page tab banta hai jab sab aa jaye).`,
    `**[[Promise.allSettled([...])]]:** **kabhi reject nahi hota**. Sab ke settle hone ka intezaar karta hai aur har ek ka report deta hai: [[{ status: \"fulfilled\", value }]] ya [[{ status: \"rejected\", reason }]]. Use: kai **independent** kaam jahan kuch fail hone par bhi baaki ka nateeja chahiye (dashboard ke alag-alag widgets, bulk upload).`,
    `**[[Promise.race([...])]]:** **sabse pehle jo bhi settle ho** (safal ya fail) usi ka nateeja. Use: **timeout** lagana — [[Promise.race([fetchData(), timeout(3000)])]] — jo pehle aaye. Dhyan: jo haara wo bhi chalta rehta hai (cancel nahi hota), isliye real timeout/cancel ke liye [[AbortController]] (aage ka topic).`,
    `**[[Promise.any([...])]]:** **pehla safal** nateeja deta hai; fail hue promises ko ignore karta hai. **Saare fail** hon to [[AggregateError]] se reject hota hai jiske [[.errors]] me saari failures ka array hota hai. Use: kai mirror servers me se jo pehle jawab de (CDN fallback).`,
    `**Ek table me yaad:** all = sab safal (ek fail → fail). allSettled = sabka report. race = pehla settle (safal ya fail). any = pehla safal. \"Kaun ek fail hone par fail?\" → sirf **all** (aur race, agar pehla fail ho).`,
    `**Khali array par behaviour:** [[Promise.all([])]] → turant [[[]]] ke saath fulfilled. [[Promise.allSettled([])]] → [[[]]]. [[Promise.race([])]] → **hamesha pending** (kabhi settle nahi hota!). [[Promise.any([])]] → [[AggregateError]] se reject. Edge-case wala interview sawal.`,
    `**Results ka order:** [[all]] aur [[allSettled]] me result array ka order **input ke order** me hota hai, chaahe kaun pehle khatam hua. Isliye destructure kar sakte ho: [[const [user, orders] = await Promise.all([getUser(), getOrders()])]].`,
    `**Zaroori savdhani:** combinators **promises** par chalte hain, **functions** par nahi. [[Promise.all([getUser(), getOrders()])]] me functions ko **bulakar** unke promises do. Agar tum pehle se [[await]] karke phir [[Promise.all]] lagaoge to kaam sequential ho jayega aur combinator ka fayda gayab (agle-agle topic me).`],
  code:{demo:false, src:`const wait = (ms, v, fail) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(v)) : res(v)), ms));

// 1) all: sab safal -> input ke order me
Promise.all([wait(30, "A"), wait(10, "B"), 7])
  .then((r) => console.log("all:", r));                  // ["A", "B", 7]

// all: ek fail -> fail-fast
Promise.all([wait(30, "A"), wait(10, "boom", true)])
  .catch((e) => console.log("all fail:", e.message));     // "boom"

// 2) allSettled: kabhi reject nahi
Promise.allSettled([wait(10, "ok"), wait(20, "bad", true)]).then((r) =>
  console.log(r.map((x) => x.status + ":" + (x.value ?? x.reason.message)))
);                                                         // ["fulfilled:ok", "rejected:bad"]

// 3) race: pehle jo settle ho
Promise.race([wait(30, "slow"), wait(10, "fast")])
  .then((v) => console.log("race:", v));                   // "fast"

// timeout pattern
const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms));
Promise.race([wait(200, "data"), timeout(50)])
  .catch((e) => console.log("race timeout:", e.message));  // "timeout"

// 4) any: pehla safal; sab fail -> AggregateError
Promise.any([wait(10, "x", true), wait(20, "y")])
  .then((v) => console.log("any:", v));                    // "y"
Promise.any([wait(10, "x", true), wait(20, "z", true)])
  .catch((e) => console.log(e.constructor.name, e.errors.length)); // AggregateError 2`, note:`**all** = sab safal chahiye, **allSettled** = sabka report, **race** = pehla settle, **any** = pehla safal.`},
  mistakes:[
    `Optional/independent kaamo par [[Promise.all]] lagana aur sochna ki ek fail hone par baaki ke result bhi milenge. [[all]] ek fail par poora reject ho jata hai; sabka haal chahiye to [[allSettled]].`,
    `[[Promise.race]] ko \"pehla safal\" samajhna. Wo **pehla settle** (fail bhi) lautata hai — pehla safal chahiye to [[Promise.any]]. Aur race ka haara hua kaam cancel nahi hota.`],
  quiz:[
    {q:`[[Promise.all]], [[allSettled]], [[race]] aur [[any]] me se kaun kabhi reject nahi hota?`, a:`Sirf [[allSettled]]. [[all]] ek fail par reject hota hai, [[race]] pehle settle ke hisaab se, [[any]] saare fail hone par [[AggregateError]] se.`},
    {q:`Timeout lagane ke liye kaun sa combinator aur kyun?`, a:`[[Promise.race([kaam, timeout])]] — jo pehle settle ho (timeout ka reject ya kaam ka result) wahi jeet-ta hai. Par kaam cancel nahi hota, uske liye [[AbortController]] chahiye.`}],
  recap:`all: sab safal ya fail-fast. allSettled: sabki report, kabhi reject nahi. race: pehla settle. any: pehla safal (sab fail to AggregateError). Results input ke order me; khali array ka behaviour alag.`,
  can:[`Sahi combinator chun sakte ho (all/allSettled/race/any) aur apne words me fark samjha sakte ho`, `Promise.race se timeout pattern aur allSettled se partial-failure handling likh sakte ho`] },

{ i:6, slug:'async-await', icon:'zap', title:'async/await — syntax, how it desugars to Promises, error handling with try/catch',
  hook:`Promise chain me tum **\"pehle ye, phir wo\"** ki kahani bohot sare [[.then]] ke saath likhte ho. Ye kaam karta hai, par padhne me thoda **ulta-pulta** lagta hai, jaise kisi ko tamam parchon ka jodkar nirdesh dena. **async/await** ne vahi kahani **seedhi ek-ek line me, upar se neeche** likhne ka tareeka diya: jaise koi **recipe** — \"pehle pyaz kaato, phir tel garam karo, phir tadka daalo\". Peeche se ye **Promises hi** hain (aur unke upar bana hua chhota sa jaadu), par code bilkul normal, sync-jaisa dikhta hai aur [[try/catch]] se error bhi saaf pakde jate hain.`,
  points:[
    `**[[async]] function:** function ke aage [[async]] likhne par wo **hamesha ek Promise lautata hai**. Jo [[return]] karoge wo us promise ki fulfilled value ban jati hai; jo [[throw]] karoge wo rejection. [[async function f() { return 5; }]] ka [[f()]] ek [[Promise]] hai jo 5 se fulfill hota hai.`,
    `**[[await]]:** [[const x = await promise;]] — us line par **function (sirf wo function) ruk jata hai** jab tak promise settle na ho, phir safal value [[x]] me aati hai (ya error [[throw]] hota hai). **Thread ya page nahi rukta** — baaki JS chalta rehta hai. [[await]] sirf **async function ke andar** chalta hai (ya modules ke top-level par).`,
    `**Peeche kya hota hai (desugaring):** [[await p]] ke baad ka saara code ek [[.then]] callback me chala jata hai: kuch aisa [[p.then(x => { ... baaki function ... })]]. Isliye [[await]] ke baad ka hissa **microtask** hai. Code ka sync hissa (await se pehle) turant chalta hai. (Purane tareeke se generators + promise helper yahi karte the — async/await uska saaf roop hai.)`,
    `**Error handling — [[try/catch/finally]]:** [[await]] par rejected promise [[throw]] ki tarah behave karta hai, isliye [[try { const d = await load(); } catch (e) { ... } finally { ... }]] bilkul normal sync jaisa kaam karta hai. Ek [[try]] me kai [[await]] ho sakte hain; koi bhi fail ho to seedha [[catch]] par.`,
    `**Sirf [[await]] bhoolna sabse badi galti:** [[const data = load();]] (await nahi) → [[data]] ek **pending Promise** hai, na ki asli value. Aur [[if (load())]] hamesha true (promise object truthy hai). [[await]] lagana na bhoolo; linters ke [[no-floating-promises]] jaise rules pakad lete hain.`,
    `**[[return await]] ka farak:** try/catch ke andar [[return await load();]] likho to error usi [[catch]] me pakda jata hai. Bina [[await]] ([[return load();]]) likho to promise bahar nikal jata hai aur error function ke bahar rejection banke aata hai. Sirf try/catch ke andar [[return await]] zaroori hota hai.`,
    `**Kahan likhein:** [[async function f() {}]], [[const f = async () => {}]], object/class methods ([[async load() {}]]), aur IIFE: [[(async () => { ... })();]]. Modules me **top-level await** ([[const data = await fetch(...)]]) bhi seedha chalta hai (ES2022).`,
    `**[[await]] non-promise par bhi chalta hai:** [[await 5]] bhi ek microtask tick leta hai aur 5 deta hai. Aur [[await]] ek [[thenable]] ko bhi apnata hai. Isliye [[await]] ke baad ka code hamesha **baaki sync code ke baad** chalta hai.`,
    `**Kab [[.then]] behtar:** chhote, ek-line transformations ([[fetch(url).then(r => r.json())]]) ya promises ko chain ke bina pass karna ho. Zyadatar real kaam (beech me variables, conditions, loops, try/catch) ke liye async/await zyada saaf hota hai.`],
  code:{demo:false, src:`const wait = (ms, v, fail) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(v)) : res(v)), ms));

// Promise chain
function loadChain() {
  return wait(50, { id: 1, name: "Asha" })
    .then((user) => wait(50, ["chai", "samosa"]).then((orders) => user.name + ": " + orders.length));
}

// Wahi kaam async/await me: seedhi recipe jaisi
async function load() {
  const user = await wait(50, { id: 1, name: "Asha" });
  const orders = await wait(50, ["chai", "samosa"]);
  return user.name + ": " + orders.length;          // promise ki value
}

async function main() {
  console.log(await load());                        // "Asha: 2"

  try {
    const x = await wait(20, "server down", true);  // reject -> throw jaisa
    console.log("yahan nahi aayega", x);
  } catch (e) {
    console.log("pakda:", e.message);               // "server down"
  } finally {
    console.log("safai");
  }

  // await bhoolne ka nateeja
  const p = load();                                 // await nahi
  console.log(p instanceof Promise);                // true  (value nahi, promise)
  console.log(await p);                             // "Asha: 2"
}

main();
console.log("main ke baad ka sync code pehle chalega");`, note:`**async** = hamesha Promise. **await** = us function ko rok kar value nikaalo (page nahi rukta). Error = **try/catch**.`},
  mistakes:[
    `[[await]] lagana bhool jana: [[const user = getUser();]] me [[user]] ek Promise hai. [[user.name]] [[undefined]] aata hai. Hamesha [[await getUser()]].`,
    `Sochna ki [[await]] poora page ya thread rok deta hai. Wo sirf **us async function** ko rokta hai; baaki JS (events, timers) chalta rehta hai. Aur [[await]] ko non-async normal function ke andar likhna SyntaxError hai.`],
  quiz:[
    {q:`async function kya lautata hai, chahe tum seedha number [[return]] karo?`, a:`Hamesha ek **Promise** — jo us number se fulfill hota hai. Throw karne par wo rejected promise banta hai.`},
    {q:`[[await]] ke baad wala code kab chalta hai?`, a:`Jab awaited promise settle ho jaye, tab ek **microtask** ke roop me. Isliye wo hamesha baaki sync code ke baad chalta hai.`}],
  recap:`async function hamesha Promise deta hai; await us function ko promise settle hone tak rokta hai (page nahi), error try/catch se pakda jata hai; peeche se promises hi hain; await bhoolna aur return await ka farak yaad rakho.`,
  can:[`Promise chain ko async/await me aur ulta likh sakte ho`, `try/catch/finally se async errors sambhal sakte ho aur missing await ka bug pehchan sakte ho`] },

{ i:7, slug:'parallel-vs-sequential-async', icon:'columns', title:'Parallel vs sequential async — await in loops gotcha',
  hook:`Tumhe mohalle ki **teen dukaano** se saaman mangwana hai. **Pehla tareeka:** pehli dukaan jao, saaman lo, wapas aao; phir doosri jao, wapas aao; phir teesri. Agar har dukaan me 10 minute lage to **30 minute**. **Doosra tareeka:** teen dost ek saath teen dukaano par bhej do — **sab 10 minute me** wapas aa jayenge. Async code me bhi yehi hota hai. [[await]] ko ek ke baad ek likhna pehla tareeka hai (sequential), aur promises ko ek saath shuru karke [[Promise.all]] se intezaar karna doosra (parallel). Ek jagah galat chunav page ko 3 gune dheema bana sakta hai.`,
  points:[
    `**Sequential (ek ke baad ek):** [[const a = await getA(); const b = await getB(); const c = await getC();]] — [[getB]] tab shuru hota hai jab [[getA]] khatam ho gaya. Agar har ek 100 ms leta hai to **~300 ms**. Ye tab sahi hai jab **doosra kaam pehle ke nateeje par nirbhar ho** (user mil gaya, phir uske orders).`,
    `**Parallel (ek saath):** [[const [a, b, c] = await Promise.all([getA(), getB(), getC()]);]] — teeno **abhi shuru** ho jate hain aur sab ke poora hone tak intezaar. Waqt = sabse lamba wala (**~100 ms**). Ye tab, jab kaam **ek-doosre par nirbhar nahi** hain.`,
    `**Pehle shuru karo, baad me await karo:** [[const pa = getA(); const pb = getB(); const a = await pa; const b = await pb;]] — promise [[getA()]] bulate hi **kaam shuru ho jata hai**; [[await]] sirf nateeja lene ke liye rukta hai. Isse dono parallel chalte hain aur beech me kuch aur kaam bhi kar sakte ho.`,
    `**[[await]] in loop ka jaal:** [[for (const id of ids) { results.push(await fetchUser(id)); }]] har id ko **ek-ek karke** karta hai — 10 ids × 100 ms = 1 second. Agar kaam independent hain to [[await Promise.all(ids.map(id => fetchUser(id)))]] likho — sab ek saath, ~100 ms.`,
    `**[[forEach]] ke saath async nahi:** [[ids.forEach(async id => { await save(id); })]] — [[forEach]] callback ke promise ka intezaar nahi karta, to \"poora ho gaya\" tak koi ruka hi nahi. Sequential chahiye to [[for...of]] + [[await]]; parallel chahiye to [[Promise.all(ids.map(...))]].`,
    `**Kab sequential hi sahi hai:** (1) next step pichhle ke result par nirbhar. (2) **Order important** (ek ke baad ek likhna, jaise database steps). (3) **Rate limit** — server ek saath bahut requests allow nahi karta. (4) Bahut zyada parallel requests browser/server ko dabaa dete hain.`,
    `**Concurrency limit (beech ka raasta):** 1000 requests ek saath bhejna theek nahi; chhote batches me bhejo: [[for (let i = 0; i < ids.length; i += 5) { await Promise.all(ids.slice(i, i + 5).map(load)); }]] — ek baar me 5. Ya \"pool\" pattern jisme ek kaam khatam hote hi agla shuru hota hai (library [[p-limit]] ye karti hai).`,
    `**Error handling ka farak:** [[Promise.all]] ek fail par poora reject (fail-fast), baaki chalte rehte hain. Agar partial result chahiye to [[Promise.allSettled]]. Sequential loop me tum har step par [[try/catch]] laga ke aage badh sakte ho.`,
    `**Naapo mat bhoolo:** [[console.time(\"label\")]] / [[console.timeEnd(\"label\")]] ya [[performance.now()]] se seconds me naapna: parallel aur sequential ka farak turant dikh jata hai.`],
  code:{demo:false, src:`const wait = (ms, v) => new Promise((res) => setTimeout(() => res(v), ms));
const job = (name) => wait(100, name);        // har kaam ~100 ms
const round = (ms) => Math.round(ms / 100) * 100;

async function sequential() {
  const t = Date.now();
  const a = await job("A");
  const b = await job("B");
  const c = await job("C");
  console.log("sequential", [a, b, c], "~" + round(Date.now() - t) + "ms");   // ~300ms
}

async function parallel() {
  const t = Date.now();
  const [a, b, c] = await Promise.all([job("A"), job("B"), job("C")]);
  console.log("parallel  ", [a, b, c], "~" + round(Date.now() - t) + "ms");   // ~100ms
}

async function startEarly() {
  const t = Date.now();
  const pa = job("A");                         // kaam abhi shuru
  const pb = job("B");
  const a = await pa;
  const b = await pb;
  console.log("startEarly", [a, b], "~" + round(Date.now() - t) + "ms");      // ~100ms
}

async function loops() {
  const ids = [1, 2, 3];
  let t = Date.now();
  const seq = [];
  for (const id of ids) seq.push(await job("u" + id));            // ek-ek karke
  console.log("for await     ~" + round(Date.now() - t) + "ms");  // ~300ms

  t = Date.now();
  const par = await Promise.all(ids.map((id) => job("u" + id)));  // ek saath
  console.log("Promise.all   ~" + round(Date.now() - t) + "ms");  // ~100ms

  t = Date.now();
  ids.forEach(async (id) => { await job("u" + id); });             // intezaar nahi!
  console.log("forEach async ~" + round(Date.now() - t) + "ms");  // ~0ms (kisi ne roka hi nahi)
}

(async () => { await sequential(); await parallel(); await startEarly(); await loops(); })();`, note:`**Dependent → sequential. Independent → Promise.all.** Loop me [[await]] dekhte hi poochho: kya ye kaam ek-doosre par nirbhar hain?`},
  mistakes:[
    `Independent API calls ko ek ke baad ek [[await]] karna ([[await a(); await b(); await c();]]). Page 3 gune dheema. [[await Promise.all([a(), b(), c()])]] likho.`,
    `[[forEach(async ...)]] me [[await]] lagake sochna ki sab ho jayega ya ek-ek karke chalega. [[forEach]] intezaar nahi karta. [[for...of]] (sequential) ya [[Promise.all(arr.map(...))]] (parallel) use karo.`],
  quiz:[
    {q:`3 independent calls, har ek 100 ms ki. Sequential aur parallel me kitna waqt lagega?`, a:`Sequential ~300 ms (100+100+100). Parallel ~100 ms (sab ek saath, sabse lambe wale tak).`},
    {q:`Parallel me bahut zyada (jaise 1000) requests ek saath bhejne se kya dikkat hai aur hal kya?`, a:`Server/browser par bhaari load aur rate limit ban sakta hai. Hal: chhote batches ([[Promise.all]] 5-5 ke) ya concurrency-limit/pool pattern.`}],
  recap:`Sequential (await ek ke baad ek) tab jab kaam dependent hon; parallel (Promise.all) jab independent. Loop me await aur forEach+async jaal; early-start pattern; concurrency limit; time naapo.`,
  can:[`Dependent aur independent async kaamo me sahi tareeka chun sakte ho`, `Loop me await aur forEach+async ka jaal pehchan kar Promise.all se theek kar sakte ho`] },

{ i:8, slug:'custom-error-classes', icon:'warn', title:'Custom error classes — class NetworkError extends Error',
  hook:`Hospital me report aati hai to usme sirf \"kuch gadbad hai\" nahi likha hota. Report par **type** likha hota hai — \"blood test fail\", \"X-ray unclear\" — aur **kuch zaroori jaankari** (kaun sa patient, kaun sa test). Isse doctor turant jaan jata hai ki **kya karna hai**. JavaScript me bhi bina soche [[throw new Error(\"fail\")]] likhna aise hi hai jaise report par sirf \"gadbad\" likhna. **Custom error classes** se tum apne errors ko **naam aur extra data** dete ho (jaise [[NetworkError]] ke saath [[status: 503]]), taaki code [[catch]] me **pehchan sake ki kaun sa error aaya** aur uske hisaab se kaam kare.`,
  points:[
    `**Built-in [[Error]] ka dhaancha:** [[new Error(\"message\")]] — properties: [[message]] (text), [[name]] (jaise [[\"Error\"]], [[\"TypeError\"]]), [[stack]] (kahan se aaya, string). Built-in types: [[TypeError]], [[RangeError]], [[SyntaxError]], [[ReferenceError]]. Hamesha **Error object [[throw]] karo** (string nahi) — tabhi stack trace milta hai.`,
    `**[[try/catch/finally]] ki yaad:** [[try]] me risky code, [[catch (e)]] me error pakadna, [[finally]] me hamesha chalne wala kaam (safai). [[throw]] se kahin se bhi error uthaya ja sakta hai. Async me [[await]] wala rejection bhi [[catch]] me aata hai.`,
    `**Custom class banana:** [[class NetworkError extends Error { constructor(message, status) { super(message); this.name = \"NetworkError\"; this.status = status; } }]]. Do niyam: **[[super(message)]] pehle** bulao, aur [[this.name]] set karo (warna name \"Error\" hi dikhega). Extra fields (status, url, field) apne hisaab se jodo.`,
    `**[[instanceof]] se pehchaan:** [[catch (e) { if (e instanceof NetworkError) { ... } else if (e instanceof ValidationError) { ... } else throw e; }]] — alag error ke liye alag kaam. **Jo error tumhara nahi** use [[throw e]] se **dobara fenk do**, nigal mat jao. Isse real bugs chhupte nahi.`,
    `**Hierarchy:** ek base [[AppError extends Error]] banao aur baaki sab ([[NetworkError]], [[ValidationError]], [[NotFoundError]]) us se. Phir [[e instanceof AppError]] se \"mere app ka koi bhi error\" pakad sakte ho. Name auto set karne ke liye base me [[this.name = this.constructor.name]] likho.`,
    `**[[cause]] (error ka kaaran):** [[new Error(\"Profile load nahi hua\", { cause: originalError })]] (ES2022) — upar wale error me neeche wale asli kaaran ko lapet do. Isse **\"kya hua aur kyun\"** dono bacha rehta hai. [[e.cause]] se wapas nikalo.`,
    `**fetch aur HTTP errors:** [[fetch]] **404/500 par reject nahi hota** (sirf network failure par). To khud check karo aur custom error fenko: [[if (!res.ok) throw new HttpError(res.status, res.url);]]. Isse [[catch]] me status ke hisaab se kaam (401 → login, 404 → \"nahi mila\") saaf ho jata hai.`,
    `**Serialization aur logging:** [[JSON.stringify(error)]] [[message]] aur [[stack]] ko nahi dikhata (wo non-enumerable hain). Log/server ko bhejne ke liye khud [[toJSON()]] likho ya [[{ name, message, status }]] object banao. Aur [[Error.captureStackTrace(this, Ctor)]] (V8/Node/Chrome) stack se constructor ki line hata deta hai — optional.`],
  code:{demo:false, src:`class AppError extends Error {
  constructor(message, options) {
    super(message, options);            // options me { cause }
    this.name = this.constructor.name;  // subclass ka naam apne aap
  }
}

class NetworkError extends AppError {
  constructor(message, status, options) {
    super(message, options);
    this.status = status;
  }
}

class ValidationError extends AppError {
  constructor(message, field) {
    super(message);
    this.field = field;
  }
}

function load() {
  throw new NetworkError("Server down", 503);
}

try {
  load();
} catch (e) {
  if (e instanceof NetworkError) {
    console.log(e.name, e.status, e.message);   // NetworkError 503 Server down
  } else if (e instanceof ValidationError) {
    console.log("field:", e.field);
  } else {
    throw e;                                    // jo apna nahi, dobara fenko
  }
}

const e = new ValidationError("Email galat hai", "email");
console.log(e instanceof ValidationError, e instanceof AppError, e instanceof Error); // true true true
console.log(e.name, e.field);                   // ValidationError email

// cause: kaaran ko lapetna
const wrapped = new Error("Profile load nahi hua", { cause: new NetworkError("timeout", 504) });
console.log(wrapped.cause.name, wrapped.cause.status);   // NetworkError 504

// JSON me message nahi aata
console.log(JSON.stringify(new Error("hi")));            // {}`, note:`Custom error = **naam + extra data**. [[catch]] me [[instanceof]] se pehchano, apna na ho to [[throw e]].`},
  mistakes:[
    `[[super(message)]] bhoolna ya [[this.name]] set na karna. Bina super ke ReferenceError, bina name ke har error \"Error\" dikhta hai. Base class me [[this.name = this.constructor.name]] likh do.`,
    `[[catch (e) {}]] me har error ko nigal jana ya sab ko ek jaisa log kar dena. Jo error pehchane nahi usko [[throw e]] se dobara fenko. Aur [[fetch]] ke 404/500 ko error maan ke chalna — wahan [[res.ok]] check karke khud throw karna padta hai.`],
  quiz:[
    {q:`Custom error class me do zaroori cheezein kaun si hain?`, a:`[[super(message)]] bulana (constructor me pehle) aur [[this.name]] set karna. Saath me zaroorat ke extra fields (status, field).`},
    {q:`[[catch]] me aise error ko kaise sambhaloge jo tumhara custom error nahi hai?`, a:`[[instanceof]] se check karo; agar apna type nahi hai to [[throw e]] se dobara fenk do, taaki wo chhup na jaye.`}],
  recap:`Error ke type aur extra data ke liye class X extends Error; super(message) + this.name; instanceof se pehchan; apna na ho to rethrow; cause se kaaran; fetch ke HTTP errors khud throw karo.`,
  can:[`NetworkError/ValidationError jaise custom errors banakar catch me alag-alag sambhal sakte ho`, `cause aur rethrow ka sahi use karna jante ho`] },

{ i:9, slug:'fetch-api', icon:'globe', title:'Fetch API — fetch(url), response.ok, response.json(), response.text(), response.blob()',
  hook:`Tum **dakiye (postman)** ko ek chitthi dete ho: \"ye pata (URL) par jao aur jawab laao\". Dakiya jaata hai aur ek **lifafa** laata hai — par lifafa abhi band hai. Pehle tum dekhte ho ki **lifafa theek se aaya ya nahi** (status), phir use **kholkar** andar ka kaagaz padhte ho (JSON, text, tasveer). Isi tarah [[fetch]] **do kadam** me kaam karta hai: pehle server se **Response** aata hai (sirf headers aur status), phir [[.json()]]/[[.text()]]/[[.blob()]] se **body ko padhna** padta hai. Ye dono kadam alag-alag promises hain, aur ek khaas jaal: **404 par bhi [[fetch]] reject nahi hota**.`,
  points:[
    `**Syntax:** [[fetch(url)]] ek **Promise** lautata hai jo [[Response]] object se fulfill hota hai. Default method **GET** hai. Browsers me hamesha, aur **Node 18+** me bhi built-in hai.`,
    `**Sabse zaroori baat:** [[fetch]] ka promise sirf **network failure** (internet nahi, DNS fail, CORS block) par **reject** hota hai. Server ne **404 ya 500** diya to bhi promise **fulfill** hota hai, kyunki response to mila! Isliye [[response.ok]] khud check karna padta hai.`,
    `**Response ki properties:** [[ok]] ([[true]] jab status 200-299), [[status]] (jaise 200, 404), [[statusText]], [[headers]] ([[res.headers.get(\"content-type\")]]), [[url]], [[redirected]]. Ye body padhne se pehle hi milti hain.`,
    `**Body padhne ke methods (sab promise lautate hain):** [[res.json()]] (JSON ko object me parse), [[res.text()]] (plain text/HTML), [[res.blob()]] (file, image), [[res.arrayBuffer()]] (raw bytes), [[res.formData()]]. Jo data ka format hai wahi method chuno.`,
    `**Body sirf ek baar padhi ja sakti hai:** [[res.json()]] ke baad dobara [[res.text()]] bulaoge to error (\"body used already\"). Do baar padhna ho to pehle [[res.clone()]] banao. [[.json()]] galat JSON par [[SyntaxError]] se reject hota hai.`,
    `**Standard pattern (async/await):** [[const res = await fetch(url); if (!res.ok) throw new Error(\"HTTP \" + res.status); const data = await res.json();]] — teen kadam: bhejo, check karo, body padho, aur sab ko [[try/catch]] me. Isko ek chhote helper function me lapet lo aur har jagah wahi use karo.`,
    `**Query string banana:** URL me haath se text jodne ki jagah [[new URLSearchParams({ q: \"chai\", page: 2 })]] use karo: [[fetch(\"/api/search?\" + params)]]. Special characters apne aap encode ho jate hain ([[encodeURIComponent]] ka kaam).`,
    `**Options object (doosra argument):** [[method]], [[headers]], [[body]], [[credentials]] (cookies bhejna: [[\"include\"]]), [[cache]], [[signal]] (cancel — aage ka topic), [[mode]]. Poora POST ka kaam agle topic me.`,
    `**Compare — [[fetch]] vs purana [[XMLHttpRequest]] vs [[axios]]:** fetch promise-based aur chhota hai par 404 ko error nahi maanta aur upload-progress nahi deta; axios (library) HTTP errors par reject karta hai aur JSON apne aap parse karta hai. Naye code me [[fetch]] hi base hai.`],
  code:{demo:false, src:`// --- ek chhota helper: ok check + json ---
async function getJson(url) {
  const res = await fetch(url);                     // kadam 1: response aaya
  if (!res.ok) {                                    // 404/500 yahan pakde jate hain
    throw new Error("HTTP " + res.status + " " + res.statusText);
  }
  return res.json();                                // kadam 2: body padhna
}

async function main() {
  try {
    const user = await getJson("https://jsonplaceholder.typicode.com/users/1");
    console.log(user.name);                         // "Leanne Graham"
    console.log(user.address.city);                 // "Gwenborough"

    await getJson("https://jsonplaceholder.typicode.com/users/99999");
    // 404 -> fetch fulfill hua, par humne res.ok check karke error fenka
  } catch (err) {
    console.log("error:", err.message);             // "HTTP 404 Not Found"
  }

  // query string safe tareeke se
  const params = new URLSearchParams({ q: "chai latte", page: 2 });
  console.log("/api/search?" + params);             // /api/search?q=chai+latte&page=2

  // alag-alag body readers
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  console.log(res.ok, res.status, res.headers.get("content-type")); // true 200 application/json; charset=utf-8
  const copy = res.clone();                         // body do baar padhni ho to clone
  console.log(await res.json());                    // { userId: 1, id: 1, title: ..., completed: false }
  console.log((await copy.text()).length > 0);      // true

  // const blob = await (await fetch(imageUrl)).blob();   // image/file ke liye
}
main();`, note:`**fetch ka promise network fail par hi reject hota hai.** [[res.ok]] check karo, phir [[res.json()]]. Body ek hi baar padhi jati hai.`},
  mistakes:[
    `Sochna ki [[fetch]] 404/500 par [[catch]] me aayega. Wo nahi aata! [[if (!res.ok) throw ...]] khud likho, warna error page par [[.json()]] ya \"data undefined\" jaisa ajeeb bug aata hai.`,
    `[[fetch(url)]] ke baad seedha data padhne ki koshish ([[const data = await fetch(url); data.name]]) — pehle [[await res.json()]] bhi chahiye. Aur body ko do baar padhna ([[res.json()]] phir [[res.text()]]) bina [[clone()]] ke.`],
  quiz:[
    {q:`[[fetch]] ka promise kab reject hota hai aur kab nahi?`, a:`Reject sirf network-level failure par (internet nahi, DNS, CORS block). Server ke 404/500 par **reject nahi** hota — wahan [[res.ok]] ya [[res.status]] check karna padta hai.`},
    {q:`Response ki body do baar kaise padhoge?`, a:`Pehle [[res.clone()]] banao aur ek copy se [[.json()]], doosri se [[.text()]] padho. Body ek hi baar consume hoti hai.`}],
  recap:`fetch(url) Response deta hai; network fail par hi reject; res.ok check karo; body ke liye json/text/blob (ek hi baar, ya clone); query ke liye URLSearchParams; standard pattern: await fetch → !ok to throw → await json.`,
  can:[`Safe GET request helper likh sakte ho (ok check + json)`, `Batate ho ki fetch kab reject karta hai aur kab nahi, aur body kaise padhte hain`] },
];
