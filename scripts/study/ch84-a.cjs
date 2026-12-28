// Stage 6.2 · Chapter c6-2-1 Technical Interview Preparation · topics 0-4
const NOTE = 'JS/Node/React/SQL ke jawab maine asli Node 22, React 18.3.1 (jsdom) aur sqlite me chalakar dekhe; output jaisa mila waisa likha. Interview ke types, kaunsi company kya poochhti, sawalon ki frequency, hiring ka asar maine NAHI napa: wo meri rai/theory hai, "verify karo". Event-loop ka order Node 22 ka hai (browser/purane Node me fark ho sakta, verify karo). Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'users', title:'Interview types — phone screen, technical screen (coding), system design, behavioral, on-site loop',
  hook:`Interview ek hi cheez nahi, kai round ka silsila hai. **Is page par maine koi asli test nahi chalaya:** kis company me kitne round, kaunsa round kitna lamba, ya kis round par kitne log chhantte hain, ye maine nahi napa. Jo likha hai aam samajh aur meri rai hai, har company alag; **verify karo (company ke careers page ya recruiter se)**. Aage ke pages me jo jawab hain, wo maine asli Node/React/SQL par chalakar dekhe.`,
  points:[
    `**Analogy:** shaadi ki baat: pehle phone par jaan-pehchaan, phir milna, phir poora parivaar. Har padav par alag cheez parkhi jaati.`,
    `**Phone screen:** recruiter se 15-30 min ki baat: tum kaun, kya dhundh rahe ho, expectation. Zyada coding nahi (aam dhaancha, verify karo).`,
    `**Technical screen (coding):** online ya call par ek-do coding sawal, aksar ek shared editor me. Seedhe DSA ya practical.`,
    `**System design:** ek bada sawal ("URL shortener banao") jisme tum diagram aur tradeoff bolte ho. Fresher ke liye kam ya halka (andaza, verify karo).`,
    `**Behavioral:** "mushkil team situation sambhali?" jaise sawal (agla chapter).`,
    `**On-site loop:** ek din me kai round ek ke baad ek; aajkal kai jagah virtual. **Round ki ginti company par; maine nahi napi.**`,
    `**Take-home aur pair programming:** kuch jagah ghar par chhota project ya saath baithkar code (is chapter ke baad ke pages).`,
    `**Taiyari ka naksha (meri rai):** har round ke liye alag: coding (DSA), concepts (JS/React/DB), design (basics), behavioral (kahaniyan).`,
    `**Pehle poochho:** recruiter se format ("kitne round, kaunsi language, kya laaoon?"). Poochhna bura nahi.`,
    `**Fresher bnaam experienced:** fresher ko aksar fundamentals aur coding zyada, experienced ko design zyada (aam samajh, verify karo).`,
    `**Nahi chalaya:** kisi asli company ka process, round ki sankhya, kis round me kitne bahar. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf DSA ya sirf theory ki taiyari.** (2) **Format poochhe bina jaana.** (3) **Ek company ka process sab par laagu karna.** (4) **Behavioral ko halka lena.** (5) **Meri aam samajh ko pakka niyam maan lena.**`
  ],
  code:{demo:false, src:`# No real test was run on this page (theory / my opinion). Typical loop (varies by company, verify karo):
# 1 phone screen   -> recruiter chat
# 2 technical screen -> coding
# 3 system design   -> diagrams + tradeoffs (fewer for freshers: my guess)
# 4 behavioral      -> stories
# 5 on-site / virtual loop -> several rounds in one day
# Ask the recruiter: how many rounds, which language, what to prepare?`, note:NOTE},
  mistakes:[
    `**Format poochhe bina jaana.** Recruiter se rounds aur language poochho.`,
    `**Sirf DSA ki taiyari.** Concepts aur behavioral bhi parkhe jaate.`],
  quiz:[
    {q:`Interview types ke baare me maine kya napa?`, a:`**Kuch nahi; ye meri aam samajh hai, company ke hisaab se verify karo.**`},
    {q:`Sabse pehle kya karein?`, a:`**Recruiter se round ka format aur kya laana hai poochho.**`}],
  recap:`Shaadi analogy, phone screen, technical screen, system design, behavioral, on-site, take-home/pair, naksha, poochho, fresher vs experienced, nahi chalaya, galtiyan.`,
  can:[`Interview ke aam rounds bata sakte ho.`, `Har round ke liye alag taiyari soch sakte ho.`]},

{ i:1, icon:'braces', title:'Common JS/TS questions — closures, event loop, hoisting, this, prototypes, async/await, generators',
  hook:`Ye sawal aksar poochhe jaate (meri rai: kitni baar, maine nahi napa), isliye inke jawab khud chalakar dekho. Asli Node 22 par: **var wale loop ke 3 closures [3,3,3] dete, let wale [0,1,2]; var hoist hokar undefined, let ne ReferenceError (TDZ); method se this = obj, alag nikalne par undefined; async me 3 parallel promise 100 ms me, sequential 301 ms me; ordering: sync, nextTick, promise, microtask, timeout0, immediate.** TypeScript ka koi test maine nahi chalaya.`,
  points:[
    `**Analogy:** closure ek jeb-wali kameez: function apne banne ke samay ki cheezein sath le jaata.`,
    `**Closure (asli):** var wale loop me teeno function ko [3,3,3] mila (ek hi variable); let me [0,1,2] (har iteration naya).`,
    `**Hoisting (asli):** var ka naam upar chala jaata par value undefined; function declaration poora upar (typeof hf() = string). let me TDZ: pehle use par **ReferenceError**.`,
    `**this (asli):** o.reg() -> obj; const g=o.reg; g() -> undefined (alag nikala to this kho gaya); bind(o) se wapas obj. Arrow function ka apna this nahi (module level ka this).`,
    `**Prototype (asli):** new P() ka object p, p.hi() chala; getPrototypeOf(p)===P.prototype true; hasOwnProperty hi false (method prototype par).`,
    `**Event loop order (asli, Node 22):** sync > nextTick > promise > microtask > timeout0 > immediate. I/O callback ke andar: immediate pehle, timeout baad (io>immediate > io>timeout).`,
    `**Caveat:** main thread ke upar timeout0 vs immediate ka order process ki halat par badal sakta (maine ek hi run dekha), verify karo; browser ka loop alag.`,
    `**async/await (asli):** await ka reject try/catch me pakda ("boom"). 3 promise Promise.all me ~100 ms, ek-ek await karke ~301 ms.`,
    `**Generator (asli):** yield se rukta; next(5) se value andar jaati; mere run me 1, 10, done true.`,
    `**TypeScript:** type check compile-time par, runtime me nahi; **maine TS compile nahi chalaya, verify karo.**`,
    `**Jawab ka tareeka:** pehle ek line me paribhasha, phir chhota code, phir kab kaam aata (meri rai).`,
    `**Galtiyan:** (1) **var/let loop ka sach na bolna.** (2) **this ko "hamesha obj" maanna.** (3) **Promise vs setTimeout ka order ratna bina samjhe.** (4) **Sequential await se kaam dheema.** (5) **Meri ek-run ke timeout/immediate order ko niyam maan lena.**`
  ],
  code:{demo:false, src:`// Real Node 22 output
var fv=[];for(var i=0;i<3;i++)fv.push(()=>i);        // [3,3,3]
let lv=[];for(let j=0;j<3;j++)lv.push(()=>j);        // [0,1,2]
console.log(typeof hv, typeof hf()); var hv=1; function hf(){return 'ok'}   // undefined string
// let before declaration -> ReferenceError (TDZ)
// order: sync > nextTick > promise > microtask > timeout0 > immediate
// Promise.all 3x100ms ~100 ms ; sequential await ~301 ms`, note:NOTE},
  mistakes:[
    `**var loop ka closure sach na bolna.** [3,3,3] kyu aur let se [0,1,2] kyu, samjhao.`,
    `**Har jagah sequential await.** Alag kaam ho to Promise.all (mere test: 100 ms vs 301 ms).`],
  quiz:[
    {q:`var wale loop closure ka output?`, a:`**[3,3,3] (mere Node 22 run me); let me [0,1,2].**`},
    {q:`nextTick aur promise ka order?`, a:`**Mere run me nextTick pehle, phir promise/microtask, phir timeout, phir immediate.**`}],
  recap:`Kameez analogy, closure, hoisting, this, prototype, event loop order, caveat, async/await, generator, TypeScript, jawab ka tareeka, galtiyan.`,
  can:[`JS ke aam sawalon ke jawab chalakar sabit kar sakte ho.`, `Event loop ka order bata sakte ho (apne Node version par jaanch).`]},

{ i:2, icon:'layers', title:'Common React questions — virtual DOM, reconciliation, keys, hooks rules, useEffect, memo, context',
  hook:`React ke sawal asli React 18.3.1 + jsdom par maine chalakar dekhe. **Keys: index key se list ulti karne par DOM node position par reuse hua (A ka input B ke saath chala gaya), id key se node A ke saath hi chala. Hook order badalne par error: "Rendered fewer hooks than expected". StrictMode(dev) me effect: mount, cleanup, mount. React.memo: primitive prop par 2 parent update ke baad child 1 baar render, har baar naya object prop dene par 3 baar. Context value badli to consumer dobara render (2).** Browser ke asli paint ya production build maine nahi chalaye.`,
  points:[
    `**Analogy:** virtual DOM ek naksha: pehle naksha badlo, phir sirf badli hui deewar asli ghar me thok do.`,
    `**Reconciliation:** React purana aur naya tree milakar kam se kam DOM badalta. **Poori algorithm ka maine test nahi chalaya;** keys wala asar neeche asli.`,
    `**Keys (asli):** list ["A","B"] ko ["B","A"] kiya. index key: position 0 ka DOM node wahi (reuse true), A ki state B ke paas chali gayi (node for A moved with A false). id key: node A ke saath gaya (true).`,
    `**Seekh:** list badal sakti ho to stable id key do, index nahi.`,
    `**Hooks ke niyam (asli):** condition me hook rakha, doosre render me hata diya: **"Rendered fewer hooks than expected."** Hooks hamesha upar aur same order me.`,
    `**useEffect (asli):** StrictMode dev me effect ko mount, cleanup, mount (extra check). Production me aisa nahi (verify karo, maine production nahi chalaya).`,
    `**Cleanup:** subscription/timer ko cleanup se hatao.`,
    `**memo (asli):** parent 2 baar update hua. Primitive prop (a:1) par child 1 baar render. Har baar naya object ({x:1}) pass karne par 3 baar: memo ko referential equality chahiye.`,
    `**Context (asli):** Provider ki value a se b hui, consumer dobara render (cr=2) aur text b.`,
    `**Jab zaroori ho tabhi memo (meri rai):** pehle naapo; maine real app me memo ka fayda nahi napa.`,
    `**Nahi chalaya:** browser paint, production build, React 19, concurrent features ka behavior. **Verify karo.**`,
    `**Galtiyan:** (1) **Index key dynamic list me.** (2) **Hook ko condition/loop me.** (3) **Naya object prop se memo bekaar.** (4) **Effect me cleanup bhoolna.** (5) **StrictMode ke double effect ko bug samajhna.**`
  ],
  code:{demo:false, src:`// Real: React 18.3.1 + jsdom (not a browser)
// keys=index: DOM node reused for same position: true | node for A moved with A: false
// keys=id   : DOM node reused for same position: false| node for A moved with A: true
// hooks order violation: Rendered fewer hooks than expected
// StrictMode(dev) effect calls: mount,cleanup,mount
// memo child renders after 2 parent updates (primitive prop): 1 ; new object prop each time: 3
items.map(t => <Row key={t.id} t={t} />)   // stable id key`, note:NOTE},
  mistakes:[
    `**Dynamic list me index key.** Mere test me state galat item ke saath chali gayi.`,
    `**Hook ko condition me rakhna.** "Rendered fewer hooks" error aata.`],
  quiz:[
    {q:`Index key ka masla (mere test me)?`, a:`**List ulti karne par DOM node position par reuse hua, A ki state B ke saath chali gayi.**`},
    {q:`memo naya object prop ke saath?`, a:`**Bekaar: child har baar render hua (3 baar), kyunki reference naya.**`}],
  recap:`Naksha analogy, reconciliation, keys, seekh, hooks, useEffect, cleanup, memo, context, kab memo, nahi chalaya, galtiyan.`,
  can:[`React ke aam sawal asli udaharan se samjha sakte ho.`, `Keys aur memo ki galtiyan pakad sakte ho.`]},

{ i:3, icon:'zap', title:'Common Node.js questions — event loop phases, streams, cluster, process.nextTick vs setImmediate',
  hook:`Node ke sawal asli Node 22 par. **Streams ka memory test: 300 MB file stream se copy karne par RSS 34 se peak 67 MB; readFileSync se poori file padhne par 67 se 368 MB.** Aur **nextTick sabse pehle (promise se bhi), phir timeout0, phir immediate; I/O callback ke andar immediate pehle.** Cluster maine is page par nahi chalaya (verify karo).`,
  points:[
    `**Analogy:** event loop ek chai-wala jo ek-ek ticket baari-baari se sambhalta; bhaari kaam (blocking) ho to line ruk jaati.`,
    `**Event loop phases (theory, verify karo):** timers, pending, poll, check (setImmediate), close. Meri jaanch sirf order dekhne tak.`,
    `**nextTick vs setImmediate (asli):** order: sync > nextTick > promise > microtask > timeout0 > immediate. nextTick pehle, current kaam ke turant baad.`,
    `**I/O ke andar (asli):** fs.readFile ke callback me immediate pehle chala, timeout baad me. Ek hi run, maine kai baar nahi chalaya, verify karo.`,
    `**Streams (asli):** 300 MB file: stream copy me RSS **34 se 67 MB (peak)**; readFileSync se **67 se 368 MB.** Stream chunk me padhta, poori file memory me nahi.`,
    `**Mera pehla measurement galat tha:** pehle script me Buffer.alloc(300 MB) khud memory badha raha tha (337 MB start); maine saaf alag file banakar dobara napa. Ye meri galti thi, isliye dobara chalaya.`,
    `**pipeline:** stream ko errors ke saath jodne ka tareeka; **maine error-case pipeline test nahi chalaya, verify karo.**`,
    `**Backpressure:** writer dheema ho to reader ruk jaaye; pipe/pipeline ye sambhalte (theory).`,
    `**Cluster:** kai process, ek port; multi-core ke liye. **Maine cluster nahi chalaya, verify karo;** worker_threads alag cheez hai.`,
    `**CPU-heavy kaam:** loop me mat karo; worker ya alag service. (meri rai)`,
    `**Nahi chalaya:** cluster, worker_threads, backpressure ka asli test, alag Node versions. **Verify karo.**`,
    `**Galtiyan:** (1) **Badi file readFile se.** (2) **nextTick ka recursion jo I/O ko bhookha rakhe.** (3) **Blocking kaam main thread par.** (4) **Stream me error handle na karna.** (5) **Mere ek-run order ko hamesha sach maan lena.**`
  ],
  code:{demo:false, src:`// Real Node 22 (300 MB file, dd-created, RSS in MB)
// stream copy (pipeline):   start 34 -> peak 67
// fs.readFileSync whole:    before 67 -> after 368
// order: sync > nextTick > promise > microtask > timeout0 > immediate ; inside fs callback: immediate first
const {pipeline}=require('stream/promises');
await pipeline(fs.createReadStream('big.bin'), fs.createWriteStream('big2.bin'));
// cluster / worker_threads / backpressure error cases: NOT run`, note:NOTE},
  mistakes:[
    `**Badi file seedhi readFileSync/readFile se.** Mere test me 67 se 368 MB.`,
    `**Blocking CPU kaam main thread par.** Loop ruk jaata.`],
  quiz:[
    {q:`Stream kyu behtar (mere test me)?`, a:`**300 MB copy me RSS peak 67 MB; readFileSync me 368 MB.**`},
    {q:`nextTick vs setImmediate?`, a:`**Mere run me nextTick pehle (current kaam ke turant baad), immediate baad.**`}],
  recap:`Chai-wala analogy, phases, nextTick vs immediate, I/O ke andar, streams, meri galti, pipeline, backpressure, cluster, CPU kaam, nahi chalaya, galtiyan.`,
  can:[`Stream aur readFile ka memory fark samjha sakte ho.`, `Event loop ke order par bol sakte ho (apne run se).`]},

{ i:4, icon:'box', title:'Common DB questions — ACID, joins, indexing, N+1, when SQL vs NoSQL, normalization',
  hook:`DB ke sawal sqlite (in-memory) par asli chalaye. **Atomicity: transfer me doosra update fail hua (CHECK bal>=0 par IntegrityError) to balances (1,100),(2,0) waise hi (rollback). Index: 100k rows par 200 lookups, bina index plan "SCAN o" 658 ms; index ke baad "SEARCH ... USING COVERING INDEX" 0.3 ms. Joins: INNER 0 row, LEFT 1 row (bina order wale user ke).** Aur N+1 ka mera result **ulta** nikla (neeche), kyunki sqlite in-memory hai.`,
  points:[
    `**Analogy:** bank ka passbook: ya poora transfer, ya kuch nahi (ACID ka A).`,
    `**ACID (asli, atomicity):** 150 nikalne par bal 100 me CHECK toot gaya, transaction rollback: balances waise hi **(1,100), (2,0).**`,
    `**C, I, D:** consistency (rules), isolation (parallel transactions), durability (commit ke baad surakshit). **Inka asli test maine nahi chalaya, verify karo.**`,
    `**Index (asli):** 100k orders me uid=777 ke 200 lookups: plan "SCAN o" (poori table) **658 ms**; index ke baad "SEARCH o USING COVERING INDEX ix" **0.3 ms.**`,
    `**Index ki keemat (theory):** likhne par extra kaam aur space; maine write-slowdown nahi napa.`,
    `**JOINs (asli):** user 99999 ke order nahi: INNER JOIN 0 row, LEFT JOIN 1 row.`,
    `**N+1 (asli, ulta):** 500 users ke liye 501 queries 2.7 ms vs ek JOIN 4.5 ms: N+1 yahan **jyada tez** nikla, kyunki sqlite in-memory (network round-trip nahi) aur uid par index tha.`,
    `**Seekh:** N+1 ki asli keemat network round-trip hai; **asli DB over network par maine nahi napa (andaza: bahut dheema hoga), verify karo.** Mera number is baat ka saboot nahi.`,
    `**SQL vs NoSQL (meri rai):** rishte aur transaction ho to SQL; flexible shape/scale par NoSQL. **Maine yahan NoSQL nahi chalaya.**`,
    `**Normalization (theory):** data ek jagah rakho, duplicate nahi; foreign key se jodo.`,
    `**Nahi chalaya:** Postgres/MySQL, isolation levels, network N+1, NoSQL. **Verify karo.**`,
    `**Galtiyan:** (1) **Index ke bina bade table par filter.** (2) **Har column par index.** (3) **LEFT/INNER ka fark na jaanna.** (4) **N+1 ko hamesha dheema maan lena (mera test ulta)?** (5) **Normalization bina jaane tod dena.**`
  ],
  code:{demo:false, src:`-- Real sqlite (in-memory), 20k users, 100k orders
-- failed transfer (CHECK bal>=0): IntegrityError, balances stay (1,100),(2,0)
-- explain no index: SCAN o            200 lookups: 658 ms
-- create index ix on o(uid);  SEARCH o USING COVERING INDEX ix (uid=?)   0.3 ms
-- INNER JOIN for user with no orders: 0 rows ; LEFT JOIN: 1 row
-- N+1: 501 queries 2.7 ms  vs  1 JOIN 4.5 ms (in-memory, indexed; NOT a network test)
select u.id, sum(o.amt) from u join o on o.uid=u.id where u.id<=500 group by u.id;`, note:NOTE},
  mistakes:[
    `**Bade table par bina index filter.** Mere test me 658 ms vs 0.3 ms.`,
    `**N+1 ke baare me mere in-memory number se dhoka.** Network par alag; asli keemat verify karo.`],
  quiz:[
    {q:`Index se kya fark (mere test)?`, a:`**200 lookups: 658 ms (SCAN) se 0.3 ms (SEARCH ... INDEX).**`},
    {q:`N+1 mere test me dheema kyu nahi nikla?`, a:`**In-memory sqlite, network nahi, aur index tha; asli DB par alag ho sakta.**`}],
  recap:`Passbook analogy, ACID atomicity, C-I-D, index, keemat, joins, N+1, seekh, SQL vs NoSQL, normalization, nahi chalaya, galtiyan.`,
  can:[`ACID, index aur joins asli udaharan se samjha sakte ho.`, `N+1 ke mere ulte result ka karan bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
