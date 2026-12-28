// Stage 5.2 · Chapter c5-2-1 Message Queues & Event Systems · topics 5-8
const NOTE = 'RabbitMQ 3.12.1, Redis 7.0.15 aur PostgreSQL 16 asli, is sandbox par (2-core VM, localhost, Python client) chale; CQRS aur Saga ke numbers mere apne Python toy simulation hain, asli system nahi. Kafka, Debezium/CDC, Temporal/Step Functions NAHI chalaye. Crash mere script me exception se daala gaya (kill -9 nahi). ms aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'layers', title:'Event-driven architecture — events, commands, queries — CQRS basics',
  hook:`**Event** = jo ho chuka ("OrderPlaced"), **command** = jo karwana hai ("PlaceOrder"), **query** = sirf poochna. **CQRS** likhne aur padhne ke model ko alag karta. Mere toy simulation me: **event se state banana (snapshot + baaki events) vs seedha state: 3000 random sequence me 0 mismatch.** Par **read-model async hone par likhne ke turant baad 400/400 reads purane (stale) mile**, aur likhna ruka to **catch-up me 411 ms** laga; **10 lakh events se read model dobara banana Python me 128 ms.**`,
  points:[
    `**Analogy:** bank passbook. **Command** = "500 jama karo" (kaam ki farmaish), **event** = "500 jama hua" (jo ho gaya, ab badla nahi ja sakta), **query** = "balance kitna?"`,
    `**Event vs command:** command **ho sakta hai reject ho** ("paisa kam hai"); event **past tense**, ho chuka, sab ko sunaya jaata. Naam isi se rakho: PlaceOrder (command), OrderPlaced (event).`,
    `**Event-driven:** services seedhe ek doosre ko call nahi karte; **event chhodte** aur jise chahiye sunta. Coupling kam, par flow samajhna mushkil (kaun kisko sunta?).`,
    `**CQRS:** likhne ka model (commands, rules) aur padhne ka model (tez view, joins ready) **alag.** Padhne wala sirf dikhaane ke liye optimized.`,
    `**Event sourcing (alag idea, aksar saath):** state sirf **events ka register**; balance = sab events jodo. Hisaab ka itihaas free.`,
    `**Mera test (toy):** 3000 random deposit/withdraw sequences; seedha state vs **midpoint snapshot + baaki events replay**: **0 mismatch.** Ye logic sahi, par asli system ke versioning/schema-badlaav ka test nahi.`,
    `**Eventual consistency ka daam (toy sim):** writer 1 ms/event, read-model worker 2 ms/event. **Likhte hi padhne par 400/400 baar purana data**, aur likhna rukne ke **411 ms baad** read model pakda. Worker dheema hone par lag badhta.`,
    `**Rebuild (toy):** 10 lakh events se read model dobara banana **128 ms Python me** (sirf jod-ghata). Asli me DB write, network sab alag; ye lower-bound jaisa hai.`,
    `**Kab CQRS:** padhne aur likhne ka load/shape bahut alag ho, ya kai tarah ke read view chahiye. **Chhote CRUD app ke liye bhaari** (meri rai, naapi nahi).`,
    `**Read-your-writes:** user ne abhi likha, turant padhe to purana dikhe. Upay: likhne ke baad usi ko write-side se padhao, ya version ka intezaar.`,
    `**Nahi chalaya:** asli event store, schema versioning, Kafka, kai projections ka replay, out-of-order events. Mera simulation single-thread toy.`,
    `**Galtiyan:** (1) **Har app par CQRS thopna.** (2) **Eventual consistency ko UI me na sambhalna.** (3) **Event aur command ko ek maan lena.** (4) **Event ka schema badalna bina versioning ke.** (5) **Toy simulation ko benchmark samajhna.**`
  ],
  code:{demo:false, src:`# My own Python toy model
# snapshot + tail replay vs direct state, 3000 random sequences: 0 mismatches
# CQRS projection (worker 2 ms/event, writer 1 ms/event): stale reads right after write 400/400; catch-up 411 ms
# rebuild read model from 1,000,000 events: 128 ms (Python, in memory, no DB)
def apply(state, ev):
    kind, amt = ev
    if kind == 'dep': return state + amt
    if kind == 'wd' and state >= amt: return state - amt
    return state`, note:NOTE},
  mistakes:[
    `**Event aur command ko ek hi naam dena.** Command reject ho sakta, event ho chuka.`,
    `**Async read-model ke stale hone ko UI me na sambhalna.** Mere sim me turant padhne par 400/400 purana mila.`],
  quiz:[
    {q:`Event aur command me farq?`, a:`**Command farmaish (reject ho sakti), event jo ho chuka (past tense).**`},
    {q:`CQRS ka daam?`, a:`**Eventual consistency: read model peeche reh sakta.**`}],
  recap:`Passbook analogy, event/command, event-driven, CQRS, event sourcing, replay test, stale, rebuild, kab, read-your-writes, nahi chalaya, galtiyan.`,
  can:[`Event, command aur query ka farq bata sakte ho.`, `CQRS ka fayda aur daam samjha sakte ho.`]},

{ i:6, icon:'swap', title:'Pub/Sub pattern — publishers, subscribers, topics, fan-out',
  hook:`Pub/Sub me ek publisher ka msg **kai subscribers** tak jaata, jaise society ka loudspeaker. Par **loudspeaker sirf unhe sunai deta jo tab maujood ho.** Asli Redis 7.0.15: **20,000 PUBLISH, 2 subscribers ne dono ne 20,000 paaye (85,246 publish/s pipelined); par baad me judne wale subscriber ko 0 purane msg.** Redis Streams me naya consumer **1000 me se 1000** shuru se padh paya. **RabbitMQ fanout (durable queue): A, B aur "offline" queue teeno ke paas 1000; par publish ke baad bani queue ke paas 0.**`,
  points:[
    `**Analogy:** society ka loudspeaker/WhatsApp group. Admin (publisher) ne ek baar bola, sab sunne wale (subscriber) ko mila. Admin ko pata nahi kaun kaun sun raha.`,
    `**Topic:** kis vishay par msg. Subscriber sirf apne topic ke msg sunta. Publisher aur subscriber ek doosre ko nahi jaante.`,
    `**Fan-out:** ek msg, N copies (har subscriber ko apni). Isse ek event se email, analytics, search-index sab chal jaate.`,
    `**Redis PUBLISH/SUBSCRIBE (asli):** **20,000 msg, 2 subscribers, dono ko 20,000 mile, pipelined 85,246 publish/s.** Fire-and-forget, koi ack nahi.`,
    `**Redis Pub/Sub me history nahi (asli):** subscriber **baad me judne** par **0 purane msg mila.** Offline ya dheema ho to msg gaya. Pata hi nahi chalta.`,
    `**Redis Streams (asli):** naye consumer ne **1000 me se 1000** shuru se padhe. History rakhta, isliye "offline subscriber" ko bhi mil jaata.`,
    `**RabbitMQ fanout (asli):** 3 queue bandhi (A, B, OFF jisme koi consumer nahi), durable. 1000 msg par **A 1000, B 1000, OFF 1000.** Par **publish ke baad bani queue me 0.** Queue pehle se bandhi honi chahiye.`,
    `**Seekh:** "subscriber" ke paas **jama karne ki jagah (queue/log)** ho to offline me bhi msg bachta. Bina uske msg hawa me.`,
    `**Slow subscriber:** Redis Pub/Sub me output buffer ki limit par client kat sakta (docs ka daava, **maine dheema subscriber nahi chalaya**, verify karo).`,
    `**Dhyan:** subscribers ko **idempotent** rakho; delivery at-least-once ho sakti; order ki guarantee subscribers ke beech nahi.`,
    `**Nahi chalaya:** Kafka topics, Google Pub/Sub/SNS-SQS, wildcard subscriptions ki bheed, bahut zyada subscribers par fan-out kharcha. Numbers localhost ke.`,
    `**Galtiyan:** (1) **Redis Pub/Sub ko durable maan lena.** (2) **Subscriber ki queue baad me banana.** (3) **Bahut zyada subscribers par fan-out ka kharcha na sochna.** (4) **Duplicate se bachne ka tareeka na rakhna.** (5) **Ek hi event ko har tarah ke kaam ke liye thopna.**`
  ],
  code:{demo:false, src:`# Real: Redis 7.0.15 + RabbitMQ 3.12.1 (localhost)
# Redis PUBLISH 20,000 msgs, 2 subscribers: each got 20,000 | publish ~85,246/s (pipelined)
# subscriber joining AFTER publish: 0 old msgs | Redis Streams new consumer: 1000/1000 from start
# RabbitMQ fanout 1000 msgs: queue A 1000, B 1000, OFF (no consumer, durable) 1000, queue created after publish 0
PUBLISH news hello
SUBSCRIBE news`, note:NOTE},
  mistakes:[
    `**Redis Pub/Sub ko durable samajhna.** Judne se pehle ka kuch nahi milta; mere test me 0.`,
    `**Subscriber ki queue publish ke baad banana.** Mere test me us queue me 0 msg.`],
  quiz:[
    {q:`Offline subscriber ka msg kab bachta?`, a:`**Jab uske liye queue ya log pehle se ho (RabbitMQ durable queue, Redis Streams).**`},
    {q:`Fan-out ka matlab?`, a:`**Ek msg ki har subscriber ko apni copy.**`}],
  recap:`Loudspeaker analogy, topic, fan-out, Redis pubsub, history nahi, Streams, RabbitMQ fanout, seekh, slow, dhyan, nahi chalaya, galtiyan.`,
  can:[`Pub/Sub ka kaam aur seema bata sakte ho.`, `Offline subscriber ke liye sahi design chun sakte ho.`]},

{ i:7, icon:'box', title:'Outbox pattern — write to DB + outbox table atomically, CDC or poller sends event',
  hook:`Problem: order DB me likho **aur** event queue me bhejo; do alag systems, ek saath atomic nahi. Asli PostgreSQL 16 + RabbitMQ (5% crash, N=2000): **pehle DB phir publish: 2000 order, 1910 events, 90 orders bina event. Pehle publish phir DB: 1895 order, 2000 events, 105 bhoot-event.** **Outbox:** order + outbox row **ek transaction**: 1904 order, 1904 outbox, 0 mismatch. Poller (10% crash): **1904 me se 1904 pahunche, 0 lost, 100 duplicate.**`,
  points:[
    `**Dual-write problem:** DB aur queue do alag dukaan. Ek me kaam hua doosre me crash to **dono ka hisaab alag.**`,
    `**Tarika A (asli, Postgres + RabbitMQ): DB commit phir publish.** Beech me 5% crash: **2000 order, 1910 events, 90 orders ka koi event nahi** (jaise payment hua par email event gaya hi nahi).`,
    `**Tarika B (asli): pehle publish phir DB.** **1895 order, 2000 events, 105 events aise jinke order bane hi nahi** (bhoot-event).`,
    `**Outbox idea:** order ke saath hi **outbox table me ek row**, **ek hi DB transaction** me. Ya dono bane, ya dono nahi.`,
    `**Asli test:** 5% crash commit se pehle: **1904 order, 1904 outbox rows, bina outbox wale order 0.** Atomicity DB ne di.`,
    `**Poller:** alag process outbox se "unsent" rows padh kar queue me bhejta aur sent mark karta. **Query: ORDER BY id LIMIT 100 FOR UPDATE SKIP LOCKED.**`,
    `**Poller crash (asli):** publish ke baad par mark se pehle 10% crash: **queue me 2004 events, distinct 1904 me se 1904, lost 0, duplicate 100, unsent bacha 0, 0.12 s.** At-least-once, isliye **consumer idempotent chahiye.**`,
    `**Do poller saath (asli):** FOR UPDATE SKIP LOCKED ke saath 2 poller, bina crash: **queue depth 1904 = outbox rows 1904 → duplicate 0.** Par ye sirf bina-crash me; crash me duplicate ho sakte (upar).`,
    `**CDC (theory, NAHI chalaya):** poller ki jagah Debezium jaisa tool DB ka **write-ahead log** padh kar events banata; DB par query load nahi. **Maine Debezium nahi chalaya, verify karo.**`,
    `**Outbox ka daam:** extra table, poller, cleanup (purani sent rows hatao), thoda latency (poll interval).`,
    `**Seema:** meri "crash" script me exception hai, **kill -9 ya network partition nahi.** Order ka poora ordering guarantee bhi nahi parkha.`,
    `**Galtiyan:** (1) **Dual-write karke "bas ho jaayega" maan lena.** (2) **Outbox rows kabhi saaf na karna.** (3) **Consumer ko idempotent na rakhna (poller duplicate deta).** (4) **Outbox ko alag transaction me likhna.** (5) **Do poller bina SKIP LOCKED ke.**`
  ],
  code:{demo:false, src:`-- Real: PostgreSQL 16 + RabbitMQ 3.12.1, N=2000, 5% injected crash (exception in my script, not kill -9)
-- dual write: DB-then-publish -> 90 orders without event | publish-then-DB -> 105 events for non-existent orders
-- outbox: 1904 orders = 1904 outbox rows; poller (10% crash between publish and mark): lost 0, duplicates 100
BEGIN;
  INSERT INTO orders VALUES (1, 100);
  INSERT INTO outbox(order_id) VALUES (1);
COMMIT;
SELECT id, order_id FROM outbox WHERE NOT sent ORDER BY id LIMIT 100 FOR UPDATE SKIP LOCKED;`, note:NOTE},
  mistakes:[
    `**DB aur queue ko alag-alag likhna.** Mere test me 90 order bina event ya 105 bhoot-event.`,
    `**Poller ke duplicate ko bhool jaana.** 100 duplicate aaye; consumer idempotent chahiye.`],
  quiz:[
    {q:`Outbox ka kaam?`, a:`**Order aur event ki row ek DB transaction me, phir poller/CDC event bhejta.**`},
    {q:`Outbox me duplicate kyu?`, a:`**Publish ke baad mark se pehle crash; at-least-once, isliye consumer idempotent.**`}],
  recap:`Dual-write, DB phir publish, publish phir DB, outbox idea, asli test, poller, poller crash, do poller, CDC, kharcha, seema, galtiyan.`,
  can:[`Dual-write problem aur outbox ka hal bata sakte ho.`, `Poller aur CDC ka farq samjha sakte ho.`]},

{ i:8, icon:'swap', title:'Saga pattern — distributed transaction across microservices — choreography vs orchestration',
  hook:`Microservices me ek order ke kai steps (stock, payment, shipping), har ek alag DB. Ek ACID transaction nahi, to **saga**: har step apna local transaction, fail ho to **pichhle steps ka compensation** (undo). Mere toy simulation (3000 run, har step 15% fail): **orchestration: 1845 ok, 1155 compensated, 0 stuck.** Crash 5% par aur **state sirf memory me: 505 run atak gaye, 314 adhoore state me** (paisa kata, shipping nahi); **state persist karke: 0 atke, 0 adhoore.** **Choreography me 2% event loss par 118 run atak gaye.**`,
  points:[
    `**Analogy:** shaadi ka booking: hall, caterer, DJ alag-alag. Agar DJ na mile to hall aur caterer ka **advance wapas** karna padta. Wahi **compensation.**`,
    `**Saga:** lambi transaction ko **chhote local transactions ki chain** me todo; har ek ka ek **undo** step. Compensation **rollback nahi**, ek naya kaam hai (refund, stock wapas).`,
    `**Orchestration:** ek **conductor** (orchestrator) sab ko batata kab kya karna; flow ek jagah likha, samajhna asaan. Khatra: conductor khud crash/bottleneck.`,
    `**Choreography:** koi conductor nahi; har service **event sun kar** agla kaam karti aur apna event chhodti. Dhila coupling, par flow **bikhra** aur samajhna/debug mushkil.`,
    `**Simulation (toy, 3000 run, har step 15% fail):** **bina crash orchestration: 1845 ok, 1155 compensated, 0 stuck.** Theory: **0.85 ki teen ghaat ~ 61.4%** ok yaani ~1842 ke paas; mera run ussi ke andar.`,
    `**Orchestrator crash, state memory me:** 5% crash per step: **1551 ok, 944 compensated, 505 stuck; 314 run adhoore state me.** Conductor ko yaad hi nahi kahan tha.`,
    `**State persist karke:** wahi crash rate (568 crash): **1822 ok, 1178 compensated, 0 stuck, 0 adhoora.** Isiliye saga ka **progress DB me rakhna zaroori.**`,
    `**Choreography event loss (toy):** bina loss **1846 ok, 1154 compensated**; **2% event loss par 118 atak gaye, 118 adhoore state me.** Isliye events ko **outbox se bhejo** (pichhla page).`,
    `**Isolation ka masla:** saga me beech ka state doosron ko dikhta (ACID ka "I" nahi). Mera forced worst-case: **1 unit stock par do saga check-then-reserve: 3000/3000 me oversell** (ye banawat se hi hota, naapa nahi). **DB me atomic conditional decrement se 0/3000.** Semantic lock jaise upay theory me.`,
    `**Compensation fail na ho:** mere toy me compensation hamesha safal mana (retry se); asli me **idempotent, retryable** hona chahiye, nahi to khud atak jaata.`,
    `**Nahi chalaya:** Temporal, Step Functions, Camel, asli microservices, timeouts, network partition. Mera simulation single-process toy hai.`,
    `**Galtiyan:** (1) **Compensation ko "rollback" maan lena.** (2) **Orchestrator ka state sirf memory me.** (3) **Choreography me event loss ka plan na hona.** (4) **Compensation ko idempotent na banana.** (5) **Saga ke beech ke state ko doosron se chhupa maan lena.**`
  ],
  code:{demo:false, src:`# My own Python toy model, 3000 runs, 3 steps (stock, payment, shipping), 15% step failure
# orchestration no crash: ok 1845 / compensated 1155 / stuck 0
# 5% crash per step, state in memory: ok 1551 / comp 944 / stuck 505 (314 partial) | state persisted: ok 1822 / comp 1178 / stuck 0
# choreography 2% event loss: ok 1783 / comp 1099 / stuck 118 (118 partial)
# forced interleaving, 1 unit: check-then-reserve oversold 3000/3000 ; atomic conditional decrement 0/3000
steps = [(reserve_stock, release_stock), (charge, refund), (ship, cancel_ship)]
# on failure at step k: run compensations for steps k-1 .. 0, each idempotent and retried`, note:NOTE},
  mistakes:[
    `**Orchestrator ka progress sirf memory me rakhna.** Mere sim me 505 run atak gaye, 314 adhoore.`,
    `**Compensation ko rollback samajhna.** Wo naya kaam hai (refund), aur khud idempotent chahiye.`],
  quiz:[
    {q:`Orchestration vs choreography?`, a:`**Orchestration: ek conductor flow chalata; choreography: services events sun kar khud chalti.**`},
    {q:`Saga me fail par?`, a:`**Pichhle local steps ke compensation chalte (rollback nahi, naya undo kaam).**`}],
  recap:`Shaadi analogy, saga, orchestration, choreography, sim, crash memory, persist, event loss, isolation, compensation, nahi chalaya, galtiyan.`,
  can:[`Saga aur compensation samjha sakte ho.`, `Orchestration aur choreography me chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
