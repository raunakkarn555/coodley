// Stage 2.1 · Chapter c2-1-1 (Node.js Core) · topics 0-3
module.exports = [
{ i:0, slug:'what-is-nodejs-v8-libuv', icon:'cpu', title:'What Node.js is — V8 engine + libuv — non-blocking I/O event loop',
  hook:`Ek **dhaba** socho jahan **sirf ek waiter** hai. Wo **order leta**, kitchen ko parchi pakda deta, aur **turant agle table** ka order lene chala jaata. Khaana ready hote hi kitchen **ghanti bajaata**, waiter parosta. Waiter kabhi **ek jagah khada hokar intezaar nahi** karta. Node.js bhi aisa hi hai: **ek hi JavaScript thread (waiter)**, par **I/O ka kaam (kitchen)** dusron ko dekar wo **hazaaron customers** sambhaal leta hai. Bas ek sharat: waiter khud **10 minute ek roti belne** lag jaaye (heavy calculation) to **baaki sab table bhookhe** rahenge.`,
  points:[
    `**Node.js kya hai:** ek **runtime** — yaani wo jagah jahan **JavaScript browser ke bahar** chalti hai (laptop, server). Ye **nayi bhasha nahi**, aur **framework bhi nahi.** Bhasha wahi JavaScript hai; Node use **server, tools aur scripts** me chalane ka tareeka deta hai. 2009 me Ryan Dahl ne banaya.`,
    `**V8 engine ka kaam:** V8 **Google Chrome wala JS engine** hai (C++ me). Wo tumhara **JS code padhta aur machine code me badal kar chalata** hai. Variables, functions, objects, promises — **JavaScript ki saari bhasha V8 sambhalta hai.** V8 ko **file padhna ya network** nahi aata.`,
    `**libuv ka kaam:** libuv ek **C library** hai jo **event loop**, **async file/network I/O** aur ek **thread pool** sambhalti hai. Jab tum [[fs.readFile]] ya network request karte ho, asli kaam **libuv ke zariye OS** tak jaata hai. **V8 = bhasha ka dimaag, libuv = I/O ke haath.**`,
    `**Non-blocking I/O ka matlab:** file padhne ya network ka **jawab aane tak JS thread ruka nahi rehta.** Tum kaam shuru karke **callback/promise** de dete ho; JS **agla code chalata** hai; jawab aate hi **event loop** tumhara callback chala deta hai. Isi se **ek thread par bahut saare connections** chalte hain.`,
    `**Event loop (seedhi tasveer):** ek **loop** jo baar-baar dekhta: "kaunsa callback ready hai?" Ready ho to chalao, nahi to agla check karo. Poori detail agle do topics me (phases aur order).`,
    `**"Single-threaded" ka sahi matlab:** **tumhara JS code ek hi thread par** chalta hai, par **libuv ke paas thread pool** hai (default **4 threads**, **verify karo** apne version me) jo **file system, crypto, zlib, dns.lookup** jaise kaam peeche se karta hai. Network sockets **OS ke async system** se chalte, pool se nahi. Isliye **Node pura single-thread nahi**, bas **JS wala hissa** hai.`,
    `**Kab achha:** **I/O-bound kaam** — APIs, chat, database calls, file serving, streaming. Yahan **waiting zyada, calculation kam.** **Kab nahi:** **CPU-bound kaam** — bade video/image processing, heavy loops, badi encryption/compression ek saath. Wo **event loop atka dete** hain. Uske liye **worker threads / child process** (aage ke topics).`,
    `**Browser JS se farak:** Node me **DOM nahi** ([[document]], [[window]] nahi), par **[[fs]], [[process]], [[http]], [[path]]** jaise modules hain. Browser me **security ke liye file system band**; Node me tumhare **poore computer** tak pahunch hai, isliye **bharose wala code hi chalao.**`,
    `**Chalane ke tareeke:** terminal me **[[node file.js]]** se file chalao. Sirf **[[node]]** likho to **REPL** khulta hai (ek-ek line try karo, Ctrl+C do baar ya [[.exit]] se bahar). Development me **[[node --watch file.js]]** file badalte hi dobara chalata hai (naye Node me, **verify karo** version). Version dekhne ko **[[node -v]]**.`,
    `**Galtiyan:** (1) Node ko **"language"** ya **"Express jaisa framework"** kehna. (2) **"Single thread hai to ek time par ek hi request"** sochna (galat — waiting ke dauran dusre chalte). (3) **Heavy loop** server me chala dena aur sab users atak jaana.`
  ],
  code:{demo:false, src:`// server.js — sabse chhota Node server (http built-in module)
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Namaste from Node');          // har request par yehi jawab
});

server.listen(3000, () => {
  console.log('Listening on 3000');
});

// Terminal:  node server.js     ->  Listening on 3000
// Browser:   http://localhost:3000  ->  Namaste from Node
// Ek hi JS thread, par bahut saare log ek saath connect rah sakte hain.`, note:`Is server me na framework hai na install. Sab built-in [[http]] module se. V8 ne ye JS chalayi, libuv ne network sambhala.`},
  mistakes:[
    `Node ko **bhasha ya framework** samajhna. Node ek **runtime** hai; bhasha JavaScript hai, framework (Express waghera) alag cheez hai.`,
    `Server ke andar **bhaari CPU loop** chalana (jaise bahut bada [[for]] loop). Event loop ruk jaata hai aur **saare users ko jawab aana band**.`],
  quiz:[
    {q:`V8 aur libuv me kaun kya karta hai?`, a:`**V8** JavaScript code ko padhkar machine code me chalata hai (bhasha ka kaam). **libuv** event loop, async I/O aur thread pool sambhalta hai (file/network ka kaam). Dono milkar Node banate hain.`},
    {q:`Node ko "single-threaded" kehna kab galat ho jaata hai?`, a:`JS code ek thread par chalta hai, par **libuv ka thread pool** (default 4) file system, crypto, zlib, dns.lookup jaise kaam alag threads par karta hai. Isliye poora Node sirf ek thread nahi chalata.`}],
  recap:`Node.js ek runtime hai jo JavaScript ko browser ke bahar chalata hai. V8 JS chalata hai, libuv event loop, async I/O aur thread pool deta hai. JS ek thread par chalta hai, par I/O ka intezaar nahi karta, isliye I/O-bound kaam me bahut achha hai. CPU-bound kaam event loop atka deta hai. Browser se farak: DOM nahi, fs aur process hain.`,
  can:[`Node.js kya hai aur V8 aur libuv ka kaam alag-alag bata sakte ho.`, `Non-blocking I/O ko dhaba waiter ki tarah samjha sakte ho aur [[node file.js]] se code chala sakte ho.`]},

{ i:1, slug:'node-event-loop-phases', icon:'rotate', title:'Node.js event loop phases — timers, I/O callbacks, idle/prepare, poll, check (setImmediate), close callbacks',
  hook:`Society ka **watchman** roz ek **chakkar** lagata hai: pehle **alarm wali ghadi** dekhta (kisi ka samay ho gaya?), phir **gate par aaye courier** sambhalta, phir **dak (letters)** dekhta, aur aakhir me **band hone wale darwaze** lock karta. Har chakkar me **kaam ka ek fixed order.** Node ka **event loop** bhi aise hi **phases ke chakkar** lagata hai. Order samajh liya to **"pehle kaun chalega"** wale sawal aasaan ho jaate.`,
  points:[
    `**Phase 1 — timers:** yahan **[[setTimeout]] aur [[setInterval]]** ke callbacks chalte hain, **agar unka time ho gaya ho.** Dhyan rahe: time **kam se kam itna** hota, theek utna nahi (loop busy ho to der ho sakti hai).`,
    `**Phase 2 — pending callbacks (I/O callbacks):** kuch **system-level callbacks jo pichle chakkar me taal diye gaye** (jaise kuch TCP errors) yahan chalte hain. Roz ke code me **seedha dikhta nahi**, par loop ka hissa hai.`,
    `**Phase 3 — idle, prepare:** ye **sirf Node ke andar ke kaam** ke liye hain. Tum inme **callback nahi laga sakte.** Bas naam yaad rakho taaki diagram padhna aaye.`,
    `**Phase 4 — poll:** sabse **important.** Yahan loop **naye I/O events** (file padhne ka jawab, network data) lekar unke **callbacks chalata** hai. Agar kuch ready nahi aur **check phase me kaam pending nahi**, to loop yahan **thodi der intezaar** karta hai (blocking nahi, aane wale event ke liye).`,
    `**Phase 5 — check:** yahan **[[setImmediate]]** ke callbacks chalte hain. Matlab "**poll ke turant baad** chalao." Poll khatam hote hi loop seedha check par aata.`,
    `**Phase 6 — close callbacks:** **band hone wali cheezon** ke callbacks, jaise socket ka [[close]] event ([[socket.on('close')]]). Aakhri phase, phir naya chakkar timers se.`,
    `**Beech me kya chalta hai:** **har callback ke baad** (Node 11 se har timer callback ke baad bhi) **[[process.nextTick]] aur promise microtasks** chalte hain. Ye phase nahi, **beech ka VIP queue** hai. Order ka poora khel agle topic me.`,
    `**libuv thread pool:** **default 4 threads** ([[UV_THREADPOOL_SIZE]] se badha sakte ho, **verify karo** limit). Ye pool **fs, crypto (pbkdf2, scrypt, randomBytes), zlib aur dns.lookup** ke kaam karta hai. **Network sockets pool nahi lete**, OS ke async system (epoll/kqueue/IOCP) se chalte. Isliye **5 bhaari crypto calls ek saath** do to **paanchva pehle chaar ke baad** shuru hota.`,
    `**Kyun jaanna zaroori:** "mera callback der se kyun chala" ya "setTimeout aur setImmediate ka order" jaise sawal **phases se hi** solve hote. **Kab nahi:** roz ke Express code me phases yaad rakhne ki zaroorat nahi; bas **loop ko block mat karo.**`,
    `**Galtiyan:** (1) **setTimeout 0 ko "turant"** maanna. (2) Maan lena ki **saara async kaam thread pool** karta (network nahi karta). (3) Poll phase me **bhaari sync kaam** karke loop atkana.`
  ],
  code:{demo:false, src:`// Phases ka asli nazara: I/O callback ke andar setTimeout vs setImmediate
const fs = require('fs');

fs.readFile(__filename, () => {            // ye callback poll phase me chalta hai
  setTimeout(() => console.log('timeout'), 0);   // agle chakkar ke timers phase me
  setImmediate(() => console.log('immediate'));  // isi chakkar ke check phase me
});

// Output (har baar yahi):
// immediate
// timeout
// Wajah: poll ke baad seedha check phase aata hai, timers phase baad me.`, note:`I/O callback ke andar [[setImmediate]] hamesha [[setTimeout]] se pehle chalta hai, kyunki poll ke baad agla phase check hai.`},
  mistakes:[
    `**[[setTimeout(fn, 0)]] ko turant chalne wala** samajhna. Wo **timers phase** me chalta hai aur loop busy ho to der se.`,
    `Sochna ki **har async kaam thread pool** me jata hai. **Network sockets** pool nahi lete; **fs, crypto, zlib, dns.lookup** lete hain. Pool ke 4 threads bhar gaye to baaki kaam line me lagte hain.`],
  quiz:[
    {q:`Event loop ke chhe phases ke naam order me batao.`, a:`**timers → pending callbacks → idle/prepare → poll → check → close callbacks.** Timers me setTimeout/setInterval, poll me naye I/O events, check me setImmediate, close me close events.`},
    {q:`libuv thread pool ka default size kitna hai aur kaun se kaam use karte hain?`, a:`Default **4 threads** ([[UV_THREADPOOL_SIZE]] se badal sakte ho). **fs, crypto, zlib aur dns.lookup** use karte hain. **Network sockets** nahi; wo OS ke async mechanism se chalte.`}],
  recap:`Event loop ek chakkar hai jisme phases ka fixed order hota hai: timers, pending callbacks, idle/prepare, poll, check aur close callbacks. Timers me setTimeout, poll me naye I/O callbacks, check me setImmediate. Har callback ke baad nextTick aur promise microtasks chalte hain. libuv thread pool (default 4) fs, crypto, zlib aur dns.lookup sambhalta hai, network sockets nahi.`,
  can:[`Event loop ke chhe phases naam aur kaam ke saath bata sakte ho.`, `Thread pool kaun se kaam leta hai aur kaun se nahi, ye samjha sakte ho.`]},

{ i:2, slug:'nexttick-setimmediate-settimeout-promise-order', icon:'list', title:'process.nextTick vs setImmediate vs setTimeout vs Promise.resolve order',
  hook:`Bank me **line** socho. Pehle **VIP counter** (nextTick) khaali karte hain, phir **senior citizen counter** (promises), tab jaakar **aam line** (timers aur setImmediate) chalti hai. Ye order **interview ka favourite sawal** hai: "ye console.log kis order me aayenge?" Rat-ne ki jagah **VIP, senior, aam** ka niyam yaad rakho to har baar sahi jawab milega.`,
  points:[
    `**Sabse pehle: synchronous code.** Jo line seedhi chal jaati hai ([[console.log]] jaise) wo **sab queue se pehle** chalti. Jab tak poora current code khatam nahi, koi callback nahi chalta.`,
    `**Phir [[process.nextTick]]:** sync code ke turant baad, **kisi bhi promise se pehle** (CommonJS file me). Ye Node ka **special queue** hai. Kab use: "**isi operation ke turant baad**" kuch chalana ho (jaise listener lagne dena, error ko async banana).`,
    `**Phir promise microtasks:** [[Promise.resolve().then(...)]] aur [[async/await]] ke baad ka code. nextTick queue khali hone ke baad **microtask queue** chalti hai.`,
    `**Phir event loop ke phases:** **[[setTimeout]]** timers phase me, **[[setImmediate]]** check phase me. Ye **macrotasks** hain (macro vs micro ki base: [[macrotasks-vs-microtasks]] page).`,
    `**setTimeout(0) vs setImmediate (main module me):** order **pakka nahi** hota. Process ki speed par nirbhar — kabhi timeout pehle, kabhi immediate. **Kabhi is par bharosa mat karo.**`,
    `**I/O callback ke andar:** **[[setImmediate]] hamesha pehle** chalta, kyunki poll ke baad seedha check phase aata hai. Ye **pakka** hai.`,
    `**Poora order yaad rakhne ka sutra:** **sync → nextTick → promise → timers/immediate.** Aur har callback ke baad phir **nextTick, phir promise** queue khaali hoti hai.`,
    `**nextTick starvation (khatra):** agar nextTick ke andar **phir nextTick** lagate raho, to queue kabhi khaali nahi hoti aur **event loop aage badhta hi nahi** — I/O ya timers kabhi nahi chalte. **Recursive nextTick se bachna.** Naye code me [[queueMicrotask]] ya [[setImmediate]] behtar.`,
    `**ES Modules me thoda alag:** ESM file khud ek promise-jaise tareeke se chalti hai, isliye wahan **promise callbacks nextTick se pehle** aa sakte hain. **CommonJS** me nextTick pehle. **verify karo** apne Node version me chalakar.`,
    `**Galtiyan:** (1) **setTimeout 0 aur setImmediate ka fixed order** maan lena. (2) **nextTick aur Promise ko ek hi** samajhna. (3) **Recursive nextTick** se loop bhookha kar dena.`
  ],
  code:{demo:false, src:`// CommonJS file (node order.js)
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');

// Output:
// sync
// nextTick
// promise
// timeout      <- in dono ka order main module me pakka nahi:
// immediate    <- kabhi immediate pehle bhi aa sakta hai`, note:`Pehle teen line (sync, nextTick, promise) ka order pakka hai. Sirf last do ka order machine par nirbhar karta hai.`},
  mistakes:[
    `**setTimeout(0) aur setImmediate** ka order fixed maan lena. Main module me ye pakka nahi; sirf I/O callback ke andar [[setImmediate]] pehle aata hai.`,
    `**[[process.nextTick]] ko baar-baar chain** karna. Queue kabhi khaali nahi hoti, event loop bhookha reh jaata hai (starvation) aur server atak jaata hai.`],
  quiz:[
    {q:`sync, nextTick, Promise.then aur setTimeout(0) ka CommonJS me order kya hai?`, a:`**sync → nextTick → Promise.then → setTimeout(0).** nextTick VIP queue hai jo promise microtasks se bhi pehle khaali hoti hai; timers event loop ke phase me aate hain.`},
    {q:`nextTick starvation kya hai?`, a:`Agar nextTick ke callback ke andar baar-baar naya nextTick lagate raho, to nextTick queue kabhi khaali nahi hoti aur event loop aage nahi badhta. Timers aur I/O callbacks chalte hi nahi. Isse bachne ke liye setImmediate ya queueMicrotask use karo.`}],
  recap:`Order ka sutra: sync code, phir process.nextTick, phir promise microtasks, phir event loop phases (setTimeout timers me, setImmediate check me). setTimeout(0) aur setImmediate main module me pakke order me nahi hote; I/O callback ke andar setImmediate pehle chalta hai. Recursive nextTick se starvation hota hai. ESM me promise nextTick se pehle aa sakta hai.`,
  can:[`Diye gaye code ka console output sahi order me bata sakte ho (sync, nextTick, promise, timers/immediate).`, `nextTick starvation ka khatra aur uska safer vikalp samjha sakte ho.`]},

{ i:3, slug:'commonjs-require-module-exports', icon:'package', title:'CommonJS — require(), module.exports, exports, __dirname, __filename',
  hook:`School ke **alag-alag register** socho: ek me **attendance**, ek me **marks**. Kisi ko marks chahiye to **marks wala register uthata**, saari attendance ka register nahi. **CommonJS** Node ka purana, abhi bhi bahut use hone wala tareeka hai jisme **har file ek alag register (module)** hai. Jo cheez bahar dikhani hai wo **[[module.exports]]** me rakho, aur dusri file **[[require()]]** se wahi maange.`,
  points:[
    `**Module kya hai:** Node me **har [[.js]] file ek module** hai. File ke andar ke variables **private** rehte hain, jab tak tum unhe **export** na karo. Isse bade project me **naam takraate nahi.**`,
    `**[[require()]] ka kaam:** dusri file/package ko **load karke uska export** wapas deta hai. Jaise [[const add = require('./math')]]. **Synchronous** hai: file padhkar, chalakar, tab aage badhta hai.`,
    `**require kahan dhoondhta hai (order):** (1) **Core module** ([[fs]], [[path]], ya [[node:fs]]). (2) Agar path **[[./]] ya [[../]] ya [[/]]** se shuru ho to **wo file** (pehle exact naam, phir [[.js]], [[.json]], [[.node]], phir folder me [[package.json]] ka main ya [[index.js]]). (3) Baaki sab **[[node_modules]]** me, **current folder se upar parent folders tak** dhundhta jaata hai.`,
    `**[[module.exports]]:** wo **asli cheez** jo [[require]] dene wale ko milti hai. Poora object ya ek function ek saath de sakte ho: [[module.exports = { add, PI }]] ya [[module.exports = add]].`,
    `**[[exports]] shortcut:** shuru me [[exports]] aur [[module.exports]] **ek hi object** ki taraf point karte hain, isliye [[exports.add = fn]] chalta hai. **Par [[exports = {...}]] likha to sirf local variable badla**, [[module.exports]] wahi purana khaali object raha. Isliye **poora object dena ho to hamesha [[module.exports =]]** use karo.`,
    `**Require cache:** ek file **sirf pehli baar chalti** hai. Result [[require.cache]] me **file ke poore path ke naam par** save ho jaata hai; dobara [[require]] karne par **wahi object** milta hai. Matlab file ke andar ka **side effect (jaise [[console.log]]) ek hi baar** hoga, aur module ke variables **sabke beech shared** rehte.`,
    `**Module wrapper function:** Node tumhari file ko ek function me lapet deta hai: [[(function (exports, require, module, __filename, __dirname) { ... })]]. Isi wajah se ye paanch naam **har file me bina banaye** milte hain. Ye **global nahi**, har file ke apne hain.`,
    `**[[__filename]] aur [[__dirname]]:** [[__filename]] = **is file ka poora path**, [[__dirname]] = **is file wale folder ka path.** Kaam: **file ke saath rakhi** cheezein dhoondhna, jaise [[path.join(__dirname, 'data.json')]]. [[process.cwd()]] se alag hai (wo **terminal jahan se chalaya**).`,
    `**Circular dependency:** [[a.js]] ne [[b.js]] ko aur [[b.js]] ne [[a.js]] ko require kiya to beech me **adhoora (partial) export** milta hai, undefined jaisi samasya. **Seedha ilaaj:** shared cheez teesri file me rakho ya [[require]] function ke andar karo.`,
    `**ESM me [[__dirname]] kyun nahi:** [[import/export]] wali files wrapper function me nahi chalti, isliye ye naam wahan nahi milte. Alag tareeka agle topic me. **Kab CommonJS:** purane code aur kai tools; **naya code** aksar ESM. Galtiyan: (1) [[exports = ...]] likhna. (2) Maan lena ki [[require]] har baar file dobara chalata hai. (3) **Case ka dhyan na rakhna** (Linux me [[Math.js]] aur [[math.js]] alag).`
  ],
  code:{demo:false, src:`// math.js
const PI = 3.14;
function add(a, b) { return a + b; }
module.exports = { PI, add };           // yehi bahar jaata hai

// app.js
const { add, PI } = require('./math');  // .js likhna zaroori nahi
console.log(add(2, 3), PI);             // 5 3.14
console.log(__filename);                // is file ka poora path
console.log(__dirname);                 // is file wala folder

// GALAT (kuch export nahi hoga):
// exports = { add };      <- sirf local variable badla
// SAHI:
// module.exports = { add };`, note:`[[exports = ...]] se poora object nahi diya jaata. Poora object dena ho to [[module.exports =]] likho.`},
  mistakes:[
    `**[[exports = { ... }]]** likhna. Isse sirf local variable badalta hai; [[require]] karne wale ko wahi khaali object milta hai. [[module.exports =]] use karo.`,
    `Sochna ki **[[require]] har baar file dobara chalata hai.** Ek baar chalkar cache me jaata hai; dobara wahi object milta hai, isliye state shared rehti hai.`],
  quiz:[
    {q:`exports aur module.exports me kya farak hai?`, a:`Dono shuru me ek hi object par point karte hain. require wala **module.exports** hi pata hai. Isliye exports.x = 1 chalta hai, par **exports = {...}** se sirf local variable badalta hai aur kuch export nahi hota.`},
    {q:`__dirname aur process.cwd() me farak?`, a:`**__dirname** wo folder hai jisme **ye file** rakhi hai (file ke saath fixed). **process.cwd()** wo folder hai jahan se **terminal me node chalaya** gaya, jo badal sakta hai.`}],
  recap:`CommonJS me har file ek module hai. require() core module, relative path ya node_modules se load karta hai aur result cache karta hai, isliye file ek hi baar chalti hai. Export module.exports se hota hai; exports sirf shortcut hai aur exports = ... galat hai. Wrapper function se hi exports, require, module, __filename aur __dirname har file me milte hain. Circular dependency me adhoora export milta hai.`,
  can:[`Ek file se doosri file me function export aur require kar sakte ho.`, `exports vs module.exports ka farak aur __dirname ka sahi use samjha sakte ho.`]},
];
