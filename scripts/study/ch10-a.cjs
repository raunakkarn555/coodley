// Stage 1.3 · Chapter c1-3-4 (Async JavaScript — Critical) · topics 0-4
module.exports = [
{ i:0, slug:'event-loop', icon:'rotate', title:'Event loop — call stack, Web APIs, macrotask queue, microtask queue, render steps',
  hook:`Ek chhote se restaurant me **sirf ek waiter** hai. Wo ek time par ek hi kaam kar sakta hai — order lena, thali pahunchana, bill dena. Agar wo kitchen ke saamne khada hokar biryani ke pakne ka intezaar karne lage to baaki saare customers bhookhe baithe rahenge. To wo kya karta hai? **Order kitchen ko pakda deta hai** aur turant agle customer ke paas chala jata hai. Jab biryani taiyar hoti hai to kitchen **ghanti bajati hai**, aur waiter **apna current kaam khatam karke** wo thali uthata hai. **JavaScript bilkul aisa hi hai**: ek hi waiter (single thread), ek kitchen (browser ke Web APIs), aur ghanti sunkar kaam uthane wala ek loop — **Event Loop**. Ye topic poore async JavaScript ki neev hai; isse samajh liya to Promises, async/await aur setTimeout ke saare ajeeb nateeje saaf ho jayenge.`,
  points:[
    `**JavaScript single-threaded hai:** ek hi **call stack** hai, matlab ek waqt par **ek hi function** chal sakta hai. Isse do threads ke ek hi data ko ek saath badalne wale (race condition) khatre nahi aate, aur code samajhna aasaan hota hai. Bas ek kimat hai: agar ek kaam lamba chal gaya to **baaki sab ruk jata hai**.`,
    `**Call stack kya hai:** ek **dher (LIFO)** jisme function calls ek ke upar ek rakhe jate hain. Function bulao to uska frame upar **push** hota hai, [[return]] ho to **pop**. [[a()]] ne [[b()]] bulaya aur [[b()]] ne [[c()]] to stack me a, b, c — c khatam hone par pop, phir b, phir a. Stack ka sabse upar wala hi chal raha hota hai. Recursion bina ruke chali to stack bhar jata hai: **\"Maximum call stack size exceeded\"**.`,
    `**Slow kaam ka problem:** network request, timer, file padhna — ye sab **intezaar wale** kaam hain. Agar JS inka intezaar stack par karta to page jam jata (scroll, click kuch nahi chalta). Isliye ye kaam **JS engine ko nahi, host ko (browser/Node) diye jate hain**.`,
    `**Web APIs (host ke kaarigar):** [[setTimeout]], [[setInterval]], [[fetch]], DOM events ([[click]]), [[requestAnimationFrame]] — ye **JavaScript language ka hissa nahi** hain, browser ke diye hue tools hain (Node me inke alag versions hain). Tum inhe kaam pakadkar aage badh jate ho; wo **alag se, background me** kaam karte hain. Isi liye tumhara JS thread free rehta hai.`,
    `**Task (callback) queue:** jab Web API ka kaam poora hota hai (timer khatam, click hua, response aaya) to uska **callback ek queue me jaakar line me** lagta hai — jaise ghanti baj gayi par thali waiter ke haath me abhi nahi aayi. Is queue ko **macrotask queue** kehte hain (agle topic me detail).`,
    `**Event loop ka kaam (ek line me):** loop hamesha dekhta hai — **\"call stack khali hai? Haan? to queue se agla kaam uthao aur stack par daalo.\"** Stack khali na ho to wo intezaar karta hai. Isse niyam nikalta hai: **run-to-completion** — ek baar function chalna shuru hua to wo **poora khatam hone tak beech me koi nahi ghus sakta**.`,
    `**Microtask queue (VIP line):** Promise ke [[.then]], [[async/await]] ke baad ka code aur [[queueMicrotask]] ek **alag, zyada priority wali queue** me jate hain. Event loop har kaam ke baad **sabse pehle saare microtasks khatam karta hai**, tabhi agla macrotask uthata hai. Isi wajah se [[Promise.then]] hamesha [[setTimeout(..., 0)]] se pehle chalta hai (ordering ki poori kahani agle topic me).`,
    `**Render steps (screen ka update):** browser screen ko ~**60 baar per second** (har ~16.7 ms) naya banata hai. Render **tabhi** ho sakta hai jab stack khali ho aur microtasks khatam ho chuke hon — yaani **do tasks ke beech**. Order lagbhag: ek macrotask → saare microtasks → (agar frame ka time ho) [[requestAnimationFrame]] callbacks → style/layout/paint → agla macrotask. Isliye 100 ms ka lamba JS loop **animation aur click dono jam kar deta hai** (50 ms se lambe kaam ko \"long task\" kehte hain).`,
    `**[[setTimeout(fn, 0)]] ka sach:** \"0 ms baad turant\" nahi, balki \"**jab current code khatam ho aur stack khali ho tab**, queue me lagne ke baad\". Delay hamesha **kam se kam** hota hai, guarantee nahi. Nested timers me browser kam se kam ~4 ms ka gap bhi daal deta hai, aur background tab me timers aur dheere ho sakte hain. Async ka matlab **\"parallel me kaam\" nahi**, balki **\"abhi ruko, baad me wapas aao\"** hai — JS ke code ke do hisse kabhi ek saath nahi chalte.`],
  code:{demo:false, src:`console.log("1: shuru (sync)");

setTimeout(() => console.log("4: setTimeout 0 (macrotask)"), 0);

Promise.resolve().then(() => console.log("3: promise (microtask)"));

console.log("2: khatam (sync)");

// Output order: 1, 2, 3, 4
// Pehle poora sync code, phir microtasks, phir macrotask.

// --- run-to-completion: timer 0ms ka tha, par block ne roka ---
const t0 = Date.now();
setTimeout(() => {
  const waited = Date.now() - t0;
  console.log("timer kitna ruka:", waited >= 100 ? "100ms se zyada" : "jaldi");
}, 0);
while (Date.now() - t0 < 100) { /* 100 ms tak stack khali hi nahi hua */ }
console.log("block khatam");
// "block khatam" pehle, phir "timer kitna ruka: 100ms se zyada"`, note:`Yaad rakho: **stack khali hona zaroori hai.** Pehle sync, phir microtasks, phir ek macrotask — aur dobara wahi chakkar.`},
  mistakes:[
    `[[setTimeout(fn, 0)]] ko \"turant chalao\" samajhna. Wo current code, saare microtasks aur queue ke aage ke kaamon ke **baad** chalta hai. Aur agar stack busy hai to 0 ms ka timer bhi der se chalega.`,
    `Async ko \"alag thread me parallel kaam\" samajhna aur bhaari loop ko event handler me daal dena. Loop JS thread par chalta hai, to **poora page jam** ho jata hai. Bhaari kaam ko chhote tukdon me todo ya Web Worker me bhejo.`],
  quiz:[
    {q:`Event loop ka kaam ek line me kya hai?`, a:`Baar-baar dekhna ki **call stack khali hai ya nahi**; khali ho to pehle microtasks (agar hon) aur phir queue ka agla task uthakar stack par chalana.`},
    {q:`[[setTimeout]] aur [[fetch]] JavaScript ke hisse kyun nahi maane jate?`, a:`Ye **host environment (browser ya Node) ke Web APIs** hain, JS engine ke nahi. Wo background me kaam karte hain aur poora hone par callback ko queue me daalte hain.`}],
  recap:`Single thread + call stack. Slow kaam Web APIs ko, nateeja callback queue me. Event loop stack khali hone par pehle microtasks, phir ek macrotask chalata hai; render do tasks ke beech hota hai; long task page jam karta hai.`,
  can:[`Call stack, Web APIs, macrotask queue, microtask queue aur render ka role bata sakte ho`, `Samjha sakte ho ki setTimeout(fn, 0) turant kyun nahi chalta aur lamba loop page kyun jam karta hai`] },

{ i:1, slug:'macrotasks-vs-microtasks', icon:'layers', title:'Macrotasks vs microtasks — setTimeout vs Promise — execution order',
  hook:`Bank ke counter par **normal line** lagi hai. Har customer ko clerk ek-ek karke nipatata hai. Par ek niyam hai: **ek customer ka kaam khatam hote hi**, clerk pehle apni **urgent tokens ki tray** dekhta hai (jaise \"is form par bas ek sign baaki hai\") aur **jab tak tray khali na ho jaye, agle customer ko nahi bulata**. Normal line wale customers **macrotasks** hain, urgent tray wale **microtasks**. Is ek niyam se JavaScript ke saare \"ye pehle kyun chala?\" wale sawaal solve ho jate hain.`,
  points:[
    `**Macrotask kaun hote hain:** poori script ka pehla chalna, [[setTimeout]]/[[setInterval]] ke callbacks, DOM events (click, input), [[MessageChannel]]/[[postMessage]], I/O callbacks. Event loop ek turn me **sirf ek macrotask** uthata hai.`,
    `**Microtask kaun hote hain:** Promise ke [[.then]], [[.catch]], [[.finally]] callbacks; [[async]] function me [[await]] ke baad wala hissa; [[queueMicrotask(fn)]]; [[MutationObserver]] ke callbacks. (Node me [[process.nextTick]] aur bhi pehle chalta hai — ye browser me nahi hota.)`,
    `**Sabse zaroori niyam:** (1) ek macrotask (ya main script) chalao. (2) Ab **saare microtasks chalao — jab tak microtask queue bilkul khali na ho jaye** (naye jode gaye microtasks bhi isi round me chalte hain). (3) Agar render ka waqt ho to screen update. (4) Agla macrotask. Isliye [[Promise.then]] **hamesha** [[setTimeout(..., 0)]] se pehle chalta hai.`,
    `**Order ek queue ki tarah (FIFO):** microtasks us order me chalte hain jis order me **queue me gaye**. [[.then]] ka callback tabhi queue me jaata hai jab promise **settle (fulfill/reject) ho chuka ho**. Already-resolved promise par [[.then]] lagao to callback turant microtask queue me chala jata hai — par chalta tab hai jab current sync code khatam ho.`,
    `**Promise ka executor sync hai:** [[new Promise((res) => { console.log(\"A\"); res(); })]] ke andar ka code **turant, sync** chalta hai. Sirf [[.then]] ke callbacks async (microtask) hote hain. Ye interview ka bahut aam trap hai.`,
    `**async/await ka hisaab:** [[async]] function ka code [[await]] tak **sync chalta hai**. [[await x]] ke baad ka sab kuch ek **microtask** ban jata hai (aam native promise par lagbhag 1 tick). Isliye [[await]] ke baad ka code kisi [[setTimeout]] se pehle chalta hai, par baaki sync code ke baad.`,
    `**Chain ka interleaving:** do alag promise chains ek-ek step me **baari-baari** chalti hain, na ki ek poori khatam hoke doosri. [[p1.then(a).then(b)]] aur [[p2.then(x).then(y)]] ka order: a, x, b, y.`,
    `**Microtask starvation (bhookhe macrotask):** agar microtask khud naya microtask jodta rahe ([[function f() { Promise.resolve().then(f); }]]) to queue kabhi khali nahi hoti aur **page, timers, click — sab ruk jate hain**. [[setTimeout]] wale infinite loop me ye problem nahi, kyunki har baar macrotask ke beech render aur doosre tasks ko mauka milta hai.`,
    `**Kab kaun use karein:** kuch kaam **abhi ke current kaam ke turant baad, par render se pehle** karna ho to microtask ([[queueMicrotask]], Promise). **Page ko saans lene do, baad me karo** (lamba kaam tukdon me) to macrotask ([[setTimeout]], ya naya [[scheduler.yield()]] jahan available ho — verify karo). Animation ke liye [[requestAnimationFrame]].`],
  code:{demo:false, src:`console.log("A: sync");

setTimeout(() => console.log("B: setTimeout (macrotask)"), 0);

Promise.resolve()
  .then(() => console.log("C: promise 1 (microtask)"))
  .then(() => console.log("D: promise 2 (microtask)"));

queueMicrotask(() => console.log("E: queueMicrotask"));

(async () => {
  console.log("F: async function ka sync hissa");
  await null;                                  // yahan se aage microtask
  console.log("G: await ke baad");
})();

new Promise((resolve) => {
  console.log("H: Promise executor (sync!)");
  resolve();
}).then(() => console.log("I: executor wale promise ka then"));

console.log("J: sync khatam");

// Output order:
// A, F, H, J         <- poora sync code pehle
// C, E, G, I, D      <- microtasks, queue me jaane ke order me
//                       (D tab queue me gaya jab C chal chuka tha)
// B                  <- aakhir me macrotask`, note:`**Ek macrotask → saare microtasks (naye wale bhi) → tab agla macrotask.** Is niyam ko pakad lo, baaki sab uski chhaya hai.`},
  mistakes:[
    `Sochna ki [[setTimeout(fn, 0)]] aur [[Promise.resolve().then(fn)]] ek jaise \"turant\" chalte hain. Promise (microtask) hamesha timeout (macrotask) se pehle chalta hai, kyunki microtasks har task ke baad poore khali kiye jate hain.`,
    `Promise executor ([[new Promise(fn)]] ka [[fn]]) ko async maanna. Wo **turant sync** chalta hai; sirf [[.then/.catch/.finally]] ke callbacks microtask me jate hain.`],
  quiz:[
    {q:`[[setTimeout(a, 0); Promise.resolve().then(b);]] ke baad pehle kaun chalega aur kyun?`, a:`[[b]] pehle chalega. Current script (macrotask) khatam hote hi saare microtasks chalte hain; [[a]] ek alag macrotask hai jo agle turn me aata hai.`},
    {q:`Microtask starvation kya hota hai?`, a:`Jab microtask khud naya microtask jodta rahe aur queue kabhi khali na ho. Tab event loop agle macrotask ya render tak pahunchta hi nahi, aur page jam ho jata hai.`}],
  recap:`Macrotask: script, setTimeout, events, I/O. Microtask: promise then/catch/finally, await ke baad, queueMicrotask. Ek macrotask ke baad saare microtasks khali hote hain, phir render, phir agla macrotask.`,
  can:[`Kisi bhi chhote code ka output order macrotask/microtask niyam se likh sakte ho`, `Promise executor sync hai aur await ke baad ka code microtask hai — ye samjha sakte ho`] },

{ i:2, slug:'callbacks', icon:'swap', title:'Callbacks — definition, passing, callback hell (pyramid of doom), error-first convention',
  hook:`Tum chai wale se kehte ho: \"bhaiya, chai bane to **awaaz de dena**.\" Tum wahin khade nahi rehte — apna phone dekhte ho, aur jab chai taiyar hoti hai to wo tumhe **bulata hai**. Tumne use ek **kaam bataya hai jo tab karna hai jab chai ban jaye**. JavaScript me isi ko **callback** kehte hain: ek function jo tum kisi aur ko dete ho taaki wo **baad me, jab kaam ho jaye, use bulaye**. Ye async programming ka sabse purana aur sabse seedha tareeka hai — aur isse hi seekhne ke baad samajh aata hai ki Promises ki zaroorat kyun padi.`,
  points:[
    `**Callback kya hai:** koi bhi function jo tum **argument ki tarah** dusre function ko dete ho, taaki wo use baad me bulaye. Ye isliye mumkin hai kyunki JS me functions **first-class** hain: unhe variable me rakh sakte ho, pass kar sakte ho, return kar sakte ho. [[arr.map(fn)]] me [[fn]] bhi ek callback hi hai.`,
    `**Do tarah ke callbacks:** **Synchronous** — turant, usi waqt bulaye jate hain ([[map]], [[filter]], [[forEach]], [[sort]] ka comparator). **Asynchronous** — **baad me**, kisi event ya kaam ke poora hone par ([[setTimeout]], click handler, file/network ka kaam). \"Callback = async\" galat hai; async me callback bahut use hota hai, par callback sync bhi ho sakta hai.`,
    `**Pass karne ka sahi tareeka:** function ko **bina bracket ke** do: [[setTimeout(sayHi, 100)]]. Agar [[setTimeout(sayHi(), 100)]] likha to [[sayHi]] **abhi chal gaya** aur uska return value (aksar [[undefined]]) callback ban gaya. Arguments chahiye to wrapper: [[setTimeout(() => greet(\"Asha\"), 100)]].`,
    `**Error-first convention (Node style):** async callback ko do cheezein milti hain — **pehla argument error**, **doosra result**: [[function (err, data) { ... }]]. Kaam safal hua to [[err]] [[null]] hota hai. **Pehla kaam hamesha [[if (err) { ... return; }]]** — error handle karo aur wapas jao, tabhi data use karo. Isse sab ek jaisa pattern follow karte hain ([[fs.readFile]] jaise purane Node APIs).`,
    `**Callback hell (pyramid of doom):** jab ek async kaam ke baad doosra, phir teesra — har ek **pichhle ke callback ke andar** — to code daayen taraf dhakelta jata hai: ek tikon-jaisa pyramid. Dikkatein: **padhna mushkil**, har level par alag error handling, naye step jodna ya beech me badalna mushkil, aur variables ka scope ulajh jata hai.`,
    `**Inversion of control (bharose ki dikkat):** callback dene ka matlab tum **apne code ka control kisi aur ko** de rahe ho. Wo callback do baar bula de, kabhi na bulaye, ya bahut der se bulaye — tum kuch nahi kar sakte. Promises is bharose ki problem ko hi solve karte hain (ek hi baar settle hone ki guarantee).`,
    `**Pyramid se bachne ke tareeke:** (1) **Naam wale functions** me todo — har step ek alag function, nesting ghatti hai. (2) Early [[return]] se error ko turant handle karo. (3) Zyada bade kaam ke liye **Promises ya async/await** (aane wale topics). Naam wale functions wala style Promises ke bina bhi aaj tak kaam aata hai.`,
    `**Do aur chhote jaal:** (1) **Zalgo** — ek callback kabhi turant (sync) aur kabhi baad me (async) bulaya jaye to code ka order unpredictable ho jata hai; ya hamesha sync ya hamesha async rakho. (2) Callback ke andar [[this]] kho sakta hai — arrow function use karo ya [[bind]] (Prototypes chapter me).`],
  code:{demo:false, src:`// async functions jo callback leti hain (error-first style)
function getUser(id, cb) {
  setTimeout(() => {
    if (id <= 0) return cb(new Error("galat id"));
    cb(null, { id, name: "Asha" });
  }, 100);
}
function getOrders(user, cb) {
  setTimeout(() => cb(null, ["chai", "samosa"]), 100);
}

// 1) Pyramid of doom: har step pichhle ke andar
getUser(1, (err, user) => {
  if (err) return console.log("error:", err.message);
  getOrders(user, (err2, orders) => {
    if (err2) return console.log("error:", err2.message);
    console.log(user.name, "ke orders:", orders);   // 200 ms baad
  });
});

// 2) Wahi kaam, naam wale functions me (nesting kam)
function showOrders(err, orders) {
  if (err) return console.log("error:", err.message);
  console.log("orders:", orders);
}
function afterUser(err, user) {
  if (err) return console.log("error:", err.message);
  getOrders(user, showOrders);
}
getUser(1, afterUser);

// 3) Error path
getUser(0, afterUser);                  // "error: galat id"

// galat: callback ko turant bula diya
// setTimeout(afterUser(), 100);        // afterUser abhi chal gaya!`, note:`Callback = \"baad me bulane ke liye diya hua function\". Error-first: **pehle err dekho, phir data**. Pyramid se bachne ke liye naam wale functions.`},
  mistakes:[
    `Callback ko bracket ke saath dena: [[setTimeout(fn(), 1000)]]. Isse [[fn]] **abhi** chal jata hai aur uska return value callback ban jata hai. Bina bracket [[fn]] do, ya [[() => fn(args)]].`,
    `Error-first callback me [[err]] check kiye bina seedha [[data]] use karna. Error aane par [[data]] [[undefined]] hota hai aur aage kahin ajeeb TypeError aata hai. Pehle [[if (err) return ...]].`],
  quiz:[
    {q:`Error-first callback me arguments kaun se hote hain aur pehla kaam kya hona chahiye?`, a:`[[(err, data)]]. Pehla kaam [[err]] check karna ([[if (err) { ...; return; }]]), phir hi [[data]] use karna.`},
    {q:`Callback hell ke teen nuksaan batao.`, a:`Padhna mushkil (daayen taraf badhta pyramid), har level par alag error handling, aur naye step jodna ya order badalna mushkil. Saath hi callback ko bulane ka control dusre ke paas hota hai.`}],
  recap:`Callback = baad me bulane ke liye diya function (sync ya async). Error-first: (err, data). Callback hell se bachne ke liye naam wale functions, aur aage Promises/async-await. Bracket mat lagao jab sirf pass karna ho.`,
  can:[`Callback likhkar async kaam (timer/event) sambhal sakte ho aur error-first pattern follow kar sakte ho`, `Callback hell ko naam wale functions me toda sakte ho aur uski kamiyan samjha sakte ho`] },

{ i:3, slug:'promises', icon:'package', title:'Promises — 3 states, creating with new Promise, resolve/reject, .then()/.catch()/.finally()',
  hook:`Restaurant me jab bheed hoti hai to tumhe ek **pager (buzzer)** mil jata hai. Abhi khana nahi mila, par tumhare paas ek **vaada** hai: \"khana taiyar hoga to ye buzz karega, ya agar item khatam ho gaya to bhi batayega.\" Tum aaram se baith sakte ho. **Promise** JavaScript ka wahi pager hai: ek **object jo kisi aise kaam ke nateeje ka vaada hai jo abhi pura nahi hua**. Wo ya to **safal (fulfilled)** hoga ya **fail (rejected)**, aur tum pehle se likh sakte ho ki dono me kya karna hai. Callbacks ki \"kisi ne callback do baar bula diya\" wali bharose ki kami Promise hataata hai: wo **sirf ek hi baar** settle hota hai.`,
  points:[
    `**Teen states:** **pending** (abhi kaam chal raha hai), **fulfilled** (safal, ek value ke saath), **rejected** (fail, ek reason/error ke saath). **Settled** = fulfilled ya rejected. **Ek baar settle hone ke baad promise kabhi nahi badalta** — dobara resolve/reject karne ki koshish chup-chaap ignore hoti hai.`,
    `**Banana: [[new Promise((resolve, reject) => { ... })]]:** andar ka function (executor) **turant, sync** chalta hai. Kaam safal ho to [[resolve(value)]], fail ho to [[reject(error)]] bulao. Executor me [[throw]] ho jaye to wo bhi apne aap [[reject]] ban jata hai. Reject me hamesha **Error object** do ([[new Error(\"...\")]]), string nahi — stack trace milta hai.`,
    `**[[.then(onFulfilled, onRejected)]]:** safal hone par pehla function bulata hai, value ke saath. Ye **hamesha ek naya promise lautata hai** (isiliye chaining hoti hai). Callbacks **async** chalte hain (microtask), chahe promise pehle se resolved ho.`,
    `**[[.catch(onRejected)]]:** [[.then(undefined, onRejected)]] ka chhota roop. Pichhle promise ya pichhle [[.then]] ke andar ke kisi bhi error ko pakadta hai. Chain ke **aakhir me ek [[.catch]]** lagana achha tareeka hai.`,
    `**[[.finally(fn)]]:** safal ho ya fail, **dono me** chalta hai — safai ke kaam ke liye (loading spinner band karna). [[fn]] ko koi argument nahi milta, aur wo promise ki value/error ko **jyon ka tyon aage** jaane deta hai (jab tak [[finally]] ke andar khud error na aaye).`,
    `**Seedhe bane promises:** [[Promise.resolve(value)]] — already fulfilled; [[Promise.reject(error)]] — already rejected. Test karne ya function ko hamesha promise lautane wala banane me kaam aate hain.`,
    `**Purane callback API ko Promise me lapetna (promisify):** [[function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }]]. Aaj ke zyadatar naye APIs ([[fetch]], [[fs.promises]]) khud promise lautate hain.`,
    `**Resolve me promise do to:** [[resolve(anotherPromise)]] ka matlab hai \"us promise ke nateeje ko apnao\" — tumhara promise us doosre ke hisaab se settle hoga. **Thenable** (jis object me [[.then]] method ho) bhi isi tarah apnaya jata hai.`,
    `**Unhandled rejection:** agar kisi rejected promise par koi [[.catch]] nahi laga, to browser console me \"Uncaught (in promise)\" aata hai (Node me process crash tak ho sakta hai). Har promise chain ke aakhir me error handling zaroor rakho.`],
  code:{demo:false, src:`function wait(ms, ok = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ok) resolve("done after " + ms);
      else reject(new Error("failed after " + ms));
    }, ms);
  });
}

console.log("start");

wait(100)
  .then((value) => {
    console.log(value);            // "done after 100"
    return value.length;
  })
  .then((n) => console.log("length:", n))   // 14
  .finally(() => console.log("finally 1"));

wait(50, false)
  .then(() => console.log("ye nahi chalega"))
  .catch((e) => console.log("catch:", e.message))   // "failed after 50"
  .finally(() => console.log("finally 2"));

const p = new Promise((res) => {
  console.log("executor sync chala");
  res(1);
});
console.log("end", p);   // end Promise { 1 }

// Order: start, executor sync chala, end Promise { 1 },
// (50ms) catch..., finally 2, (100ms) done..., length: 14, finally 1`, note:`Promise = **pending → fulfilled / rejected** (ek hi baar). [[.then]] safal ke liye, [[.catch]] error ke liye, [[.finally]] dono ke baad safai ke liye.`},
  mistakes:[
    `[[reject]] ko string ke saath bulana ([[reject(\"fail\")]]) aur [[.catch]] me [[e.message]] ki ummeed karna. String me [[.message]] nahi hota, stack bhi nahi. Hamesha [[reject(new Error(\"...\"))]].`,
    `Promise chain ke aakhir me [[.catch]] na lagana. Error chup-chaap \"Uncaught (in promise)\" ban jata hai aur bug dhundhna mushkil hota hai. Har chain ke baad ek [[.catch]] (ya async/await me [[try/catch]]).`],
  quiz:[
    {q:`Promise ke teen states kaun se hain, aur settle hone ke baad kya hota hai?`, a:`pending, fulfilled, rejected. Settle (fulfilled/rejected) hone ke baad promise **kabhi nahi badalta**; baad ke resolve/reject ignore ho jate hain.`},
    {q:`[[new Promise(fn)]] ka [[fn]] sync chalta hai ya async?`, a:`**Sync, turant**. Sirf [[.then/.catch/.finally]] ke callbacks async (microtask) chalte hain.`}],
  recap:`Promise = kisi baad ke nateeje ka vaada. pending → fulfilled/rejected (ek hi baar). new Promise((resolve, reject) => ...) sync chalta hai; .then/.catch/.finally async; Error object se reject karo; chain ke aakhir me catch lagao.`,
  can:[`Callback-based kaam ko Promise me lapet sakte ho (jaise wait(ms))`, `then/catch/finally ka sahi use aur teeno states samjha sakte ho`] },

{ i:4, slug:'promise-chaining', icon:'link', title:'Promise chaining — returning values/promises from .then()',
  hook:`Relay race me ek **baton** ek dhavak se doosre ko diya jata hai. Pehla dhavak daudta hai, baton doosre ko deta hai, doosra apna hissa daudkar teesre ko. Agar beech me koi **gir jaye** to baton aage nahi badhta — race wahin atak jati hai aur referee ko khabar di jati hai. **Promise chaining** bilkul yahi hai: har [[.then]] ek dhavak hai, jo pichhle ka nateeja **baton** ki tarah leta hai, apna kaam karta hai aur naya nateeja aage deta hai. Isi se callback hell ka pyramid ek **seedhi lambi line** me badal jata hai.`,
  points:[
    `**Kyun chalta hai:** [[.then()]] hamesha ek **naya promise** lautata hai. To usi par fir [[.then()]] laga sakte ho, aur fir se... Ye lambi zanjeer hi **chain** hai: [[p.then(a).then(b).then(c).catch(h)]].`,
    `**Value return karo:** [[.then(x => x * 2)]] me jo bhi [[return]] karoge wo **agle [[.then]] ka input** banega. [[return]] na likha to agla [[.then]] ko [[undefined]] milega (sabse aam galti).`,
    `**Promise return karo (flatten):** [[.then(user => getOrders(user))]] — agar tum **promise lautao**, to chain **us promise ke settle hone ka intezaar karti hai**, aur agle [[.then]] ko uska **asli nateeja** milta hai (promise ke andar promise nahi). Isi wajah se async steps ek ke baad ek lag jate hain.`,
    `**Error ka safar:** kisi [[.then]] me [[throw]] ho ya rejected promise lautao to chain **neeche ke saare [[.then]] chhodkar** seedha agle [[.catch]] par pahunchti hai. Beech ke [[.then]] skip ho jate hain.`,
    `**[[.catch]] ke baad chain chalti rehti hai:** [[.catch]] jo value lautaye wo agla [[.then]] ko milti hai — error ko \"sambhal liya\" maana jata hai. Agar [[.catch]] me phir [[throw]] karo (ya [[Promise.reject]] lautao) to error aage barhta hai (rethrow).`,
    `**[[.finally]] chain ko kharab nahi karta:** value/error ko aage jaane deta hai. Loading band karna, connection band karna jaise safai ke kaam yahi karte hain.`,
    `**Nesting mat karo (naya pyramid):** [[.then(a => { return fetchB(a).then(b => { ... }) })]] jaise andar [[.then]] bharne ki jagah **seedha [[return fetchB(a)]]** karo aur chain ko chapta rakho. Agar do alag cheezein (a aur b) saath chahiye to ya to unhe ek object me return karo, ya aage async/await use karo (jahan variables sidhe dikhte hain).`,
    `**Ek hi promise par kai [[.then]] (branching):** [[p.then(x)]] aur [[p.then(y)]] **do alag, swatantra chains** hain, dono ko p ka wahi nateeja milta hai. Ye chain nahi, shaakha hai.`,
    `**Sabse aam bug — function bulana vs dena:** [[.then(doIt())]] me [[doIt]] **abhi** chal gaya aur uska nateeja [[.then]] me gaya. Sahi: [[.then(doIt)]] ya [[.then(() => doIt(x))]]. Aur [[.then(promise)]] (promise ko seedha dena) ignore hota hai — hamesha function do.`],
  code:{demo:false, src:`const wait = (ms, v) => new Promise((res) => setTimeout(() => res(v), ms));

const getUser   = (id)   => wait(50, { id, name: "Asha" });
const getOrders = (user) => wait(50, ["chai", "samosa"]);
const getTotal  = (orders) => wait(50, orders.length * 10);

getUser(1)
  .then((user) => {
    console.log("user:", user.name);
    return getOrders(user);          // promise return -> chain intezaar karti hai
  })
  .then((orders) => {
    console.log("orders:", orders);
    return getTotal(orders);
  })
  .then((total) => {
    console.log("total:", total);    // 20
    return total + 5;                // value return
  })
  .then((x) => console.log("final:", x))   // 25
  .catch((err) => console.log("error:", err.message))
  .finally(() => console.log("done"));

// error ka safar
Promise.resolve(1)
  .then((x) => { throw new Error("beech me phata"); })
  .then(() => console.log("ye skip hoga"))
  .catch((e) => { console.log("pakda:", e.message); return "sambhal liya"; })
  .then((v) => console.log("chain chalti rahi:", v));   // "sambhal liya"

// return bhool gaye
Promise.resolve(10)
  .then((x) => { x * 2; })           // return nahi!
  .then((v) => console.log("v =", v));   // undefined`, note:`[[.then]] me **return** = agle step ka input. Promise return karo to chain **intezaar** karti hai. [[throw]] = seedha [[.catch]] par.`},
  mistakes:[
    `[[.then]] ke andar kaam karke [[return]] na karna. Agla [[.then]] [[undefined]] leta hai. Braces wale arrow me [[return]] khud likhna padta hai.`,
    `Chain ke andar chain (nested [[.then]]) bana dena — wahi pyramid wapas aa jata hai. Inner promise ko [[return]] karo aur chain ko seedha rakho. Aur [[.then(fn())]] ki jagah [[.then(fn)]] likho.`],
  quiz:[
    {q:`[[.then(x => getData(x))]] aur [[.then(x => { getData(x); })]] me kya fark hai?`, a:`Pehle me promise **return** ho raha hai, to chain uska intezaar karti hai. Doosre me braces ke andar [[return]] nahi, to agla [[.then]] turant [[undefined]] ke saath chalta hai (aur promise ka error bhi chain me nahi aata).`},
    {q:`Chain me beech ke [[.then]] me error aaye to kya hota hai?`, a:`Neeche ke saare [[.then]] skip ho jate hain aur control agle [[.catch]] par jata hai. [[.catch]] value lautaye to uske baad chain normal chalti rehti hai.`}],
  recap:`.then naya promise deta hai, isliye chain banti hai. Return value agle step ko jati hai, return promise to intezaar; throw seedha catch par; catch ke baad chain chalti hai; finally safai karta hai; nesting aur return bhoolna avoid karo.`,
  can:[`Teen async steps ko ek ke baad ek chain karke likh sakte ho (return promise ke saath)`, `Chain me error ka safar aur catch ke baad ka behaviour batate ho`] },
];
