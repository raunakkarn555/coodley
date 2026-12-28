// Stage 5.1 · Chapter c5-1-1 Core System Design Concepts · topics 3-5
const NOTE = 'Ye system design ka page hai; numbers is sandbox me asli run ya mere banaye simulation se aaye hain (simulation mera chhota model hai, asli Cassandra/MongoDB/cloud database nahi). SQLite ke numbers is sandbox ke disk par hain; asli disk/cloud par alag aayenge. CAP/PACELC ki asli definitions aur kisi database ka default behaviour "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:3, icon:'toggle', title:'CAP theorem — Consistency, Availability, Partition tolerance — pick 2',
  hook:`**CAP:** jab network toote (**partition**) aur data kai jagah ho, tab **Consistency (sab ko wahi latest data)** aur **Availability (har request ka jawab)** me se ek chunna padta. "Pick 2" ka asli matlab: **partition to hoga hi, isliye asli chunav C ya A ka.** Mera simulation (5 replicas, 3 aur 2 me bate, 1000 writes): **CP: 674 swikar, 326 ruke (chhota hissa band); AP: sab 1000 swikar par dono taraf alag aakhri value.**`,
  points:[
    `**Consistency (C):** **koi bhi padhe to sabse naya likha hua data mile (jaise ek hi copy ho).**`,
    `**Availability (A):** **jo node chal raha hai wo har request ka jawab de (error nahi).**`,
    `**Partition tolerance (P):** **network toot jaaye (kuch nodes aapas me baat na kar saken) tab bhi system chale.**`,
    `**Pick 2 ka bhram:** **P ko chhodna asli system me ho nahi sakta (network tootta hai), isliye bachta C ya A.** Partition na ho to dono mil sakte.`,
    `**CP system:** **partition me chhoti taraf wale requests ko mana (error/intezar) taaki data aapas me na bhidey.**`,
    `**AP system:** **dono taraf likhne do; baad me jod-tod (conflict hal).**`,
    `**Mera simulation:** **5 replicas, 3 aur 2 me bate; 1000 writes, kareeb ek-tihai client chhoti taraf.** Ye ek anuman ka model hai.`,
    `**CP ka natija (simulation):** **674 writes swikar (bada hissa), 326 mana.**`,
    `**AP ka natija (simulation):** **1000 swikar; par bade hissa ka aakhri write #999 aur chhote ka #996, dono alag. Judne par kaun jeete? tay karna padega.**`,
    `**Kaun kaha:** **paise/inventory jaise sawal me CP ki taraf; feed/like count me AP chalta.** Meri soch; sawal ke hisaab se.`,
    `**Galtiyan:** (1) **"CA system" ko asli maan lena.** (2) **C aur ACID ke C ko ek samajhna (alag cheezein).** (3) **Partition ke bina bhi C vs A ka sawal puchna (wahan latency vs consistency, agla page).** (4) **Poore database ko ek label dena (setting par nirbhar).** (5) **Simulation ko asli system ka natija batana.** (6) **Asli definition ko bina verify kiye dohrana.**`
  ],
  code:{demo:false, src:`// Mera toy simulation (Python): 5 replicas split 3|2, 1000 writes from clients on random sides
// CP (majority needed): accepted 674, rejected 326 (minority side unavailable)
// AP (both sides accept): accepted 1000 ; majority side last write #999, minority side last write #996 -> conflict after heal
// asli database ka behaviour setting par nirbhar ("verify karo")`, note:NOTE},
  mistakes:[
    `**"CA system" ko asli maan lena.** Network toot sakta hai, to P chhoda nahi ja sakta.`,
    `**CAP ke C aur ACID ke C ko ek samajhna.** CAP ka C replicas ka same data; ACID ka C rules (constraints) ka pura hona.`],
  quiz:[
    {q:`Partition me kya chunna padta?`, a:`**Consistency ya Availability.**`},
    {q:`AP system me baad me kya hota?`, a:`**Dono taraf ke alag data ka conflict hal.**`}],
  recap:`C, A, P, pick 2 bhram, CP, AP, simulation, CP natija, AP natija, kaun kaha, galtiyan.`,
  can:[`CAP ka asli matlab samjha sakte ho.`, `CP aur AP ka farak bata sakte ho.`]},

{ i:4, icon:'clock2', title:'PACELC — extends CAP: even without partition, tradeoff between latency and consistency',
  hook:`**PACELC:** agar **P**artition hai to **A** ya **C** (CAP wala); **E**lse (sab theek hai) tab bhi **L**atency ya **C**onsistency ka chunav. Reason: **zyada replicas ke jawab ka intezar karo to consistent, par dheema.** Mera simulation (3 replicas, ek hi region, median 2 ms): **1 ack ka intezar p50 1.3 ms, p99 3.0; 3 ack ka p50 3.0, p99 7.8.** Ek replica door (60 ms) ho to **3 ack ka p50 60.1 ms, p99 192.0 ms.** Aur quorum: **R + W > N par stale read 0%.**`,
  points:[
    `**CAP ki kami:** **sirf partition ki baat; par partition kabhi-kabhi hota, normal din me bhi kuch chunna padta.**`,
    `**PACELC ka roop:** **If Partition: Availability vs Consistency; Else: Latency vs Consistency.**`,
    `**Reason (Else wale hisse ka):** **write ko kai replicas tak pahunchana ho to unka jawab ka intezar; jitne zyada ka intezar, utna consistent aur utna dheema.**`,
    `**Simulation 1 (ek hi region, median 2 ms):** **1 ack: p50 1.3 ms, p99 3.0; 2 ack: 2.0, 4.4; 3 ack: 3.0, 7.8.**`,
    `**Simulation 2 (2 paas + 1 door replica 60 ms):** **1 ack p50 1.5 / p99 3.8; 2 ack 2.6 / 7.3; 3 ack 60.1 / 192.0 ms.** Door wale ka intezar sab ko dheema kar deta.`,
    `**Quorum:** **N replicas, write ke W aur read ke R; R + W > N ho to read me kam se kam ek replica latest wala.**`,
    `**Stale read (simulation, N = 3, replica lag mean 5 ms, 0-10 ms ke beech padha):** **R=1, W=1: 28.81%; R=1, W=2: 14.35%; R=2, W=1: 8.19%.**`,
    `**R + W > N wale (simulation):** **R=2, W=2; R=1, W=3; R=3, W=1: stale read 0.00%.**`,
    `**Seekh:** **W ya R badhana = consistency badhi, latency badhi.** Yahi PACELC ka E hissa.`,
    `**Kaun sa database kya (jaise "ye PA/EL hai")?** **Ye label maine napa nahi; docs me dekho, "verify karo".**`,
    `**Galtiyan:** (1) **Sochna ki partition na ho to koi chunav nahi.** (2) **Replica ke latency ko ek jaisa maan lena.** (3) **R + W > N ko poori guarantee maan lena (aur bhi shartein).** (4) **Door region wale replica ko write me jodna bina soche.** (5) **Simulation ko asli database ka natija batana.** (6) **Kisi database ke label ko bina dekhe maan lena.**`
  ],
  code:{demo:false, src:`// Mera toy simulation (Python); lognormal replica latency, sigma 0.5; asli database nahi
// 3 replicas, median 2 ms : wait 1 ack p50 1.3/p99 3.0 | 2 acks 2.0/4.4 | 3 acks 3.0/7.8 ms
// 2 near + 1 far (60 ms)  : wait 1 ack 1.5/3.8 | 2 acks 2.6/7.3 | 3 acks 60.1/192.0 ms
// quorum stale reads (N=3): R=1,W=1 28.81% | R=1,W=2 14.35% | R=2,W=1 8.19% | R=2,W=2 0% | R=1,W=3 0% | R=3,W=1 0%
// rule: R + W > N`, note:NOTE},
  mistakes:[
    `**Sochna ki partition na ho to koi chunav nahi.** Normal samay bhi latency vs consistency.`,
    `**Door replica ko write quorum me jodna bina soche.** Mere simulation me 3 ack ka p50 60.1 ms.`],
  quiz:[
    {q:`PACELC ka E hissa?`, a:`**Else (partition nahi): latency vs consistency.**`},
    {q:`Quorum ki shart?`, a:`**R + W > N.**`}],
  recap:`CAP ki kami, roop, reason, simulation 1, simulation 2, quorum, stale, R+W>N, seekh, label, galtiyan.`,
  can:[`PACELC samjha sakte ho.`, `Quorum se latency-consistency ka trade-off dikha sakte ho.`]},

{ i:5, icon:'lock', title:'ACID vs BASE — atomicity/consistency/isolation/durability vs basically available/soft state/eventually consistent',
  hook:`**ACID:** ek transaction ya poora ya bilkul nahi (**Atomicity**), rules na toote (**Consistency**), saath chalte transactions ek-dusre se alag (**Isolation**), commit ke baad data pakka (**Durability**). **BASE:** zyada scale ke liye dheeli shartein: **Basically Available, Soft state, Eventually consistent.** Asli SQLite run: **beech me crash par rollback se balance wahi (100, 50)**; **overdraft CHECK constraint ne roka**; **commit se pehle dusre connection ko purani value (100)**; **2000 alag commit: FULL + DELETE journal 1654 ms (827 us/commit), FULL + WAL 397 ms, NORMAL + WAL 28 ms; 20,000 inserts ek transaction me 19 ms.**`,
  points:[
    `**Atomicity (asli):** **100 aur 50 balance; 70 nikala par beech me crash, rollback.** Natija wahi 100 aur 50.`,
    `**Consistency (asli):** **bal >= 0 ka CHECK; overdraft (500 nikalna) par "CHECK constraint failed".** Database rules todne nahi deta.`,
    `**Isolation (asli):** **ek connection ne likha par commit nahi kiya; dusre ne padha to purani value 100.** Dusra likhne wala "database is locked".`,
    `**Commit ke baad (asli):** **dusre connection ne 90 dekha.**`,
    `**Durability ka daam (asli):** **2000 inserts, har ek apna commit: synchronous=FULL, journal=DELETE: 1654 ms (827 us/commit).**`,
    `**WAL se (asli):** **FULL + WAL 397 ms (199 us/commit); NORMAL + WAL 28 ms (14 us/commit).** NORMAL me har commit par disk-flush nahi; power jaane par ant ke kuch commit ja sakte ("verify karo" docs me).`,
    `**Ek transaction (asli):** **20,000 inserts ek hi transaction me 19 ms.** Commit ka daam sabse bada kharcha.`,
    `**Sandbox ki chetavni:** **ye virtual machine ka disk hai; asli disk, cloud volume par ye numbers alag.**`,
    `**BASE:** **Basically Available (zyada tar chalta), Soft state (data beech me badal sakta), Eventually consistent (aakhir me sab barabar).**`,
    `**ACID vs BASE:** **ACID = pakki shart, kam scale/zyada kharcha; BASE = dheeli shart, zyada scale.** Kaun sa, sawal par nirbhar (paisa vs like count).`,
    `**Galtiyan:** (1) **ACID aur BASE ko "achha vs bura" samajhna.** (2) **NoSQL = BASE, SQL = ACID jaisa seedha label.** (3) **Durability ke daam ko anadekha karna.** (4) **Har insert ka alag commit (bulk me ek).** (5) **SQLite ke numbers ko asli server par laga dena.** (6) **Isolation ke star ko bina jaane maan lena.**`
  ],
  code:{demo:false, src:`# Asli: Python 3 + SQLite 3.53.1 (sandbox disk), 2000 single-row commits
# FULL + DELETE journal : 1654 ms (827 us/commit) | FULL + WAL : 397 ms | NORMAL + WAL : 28 ms | OFF : 49 ms
# 20000 inserts in ONE transaction (FULL): 19 ms
begin; update acct set bal = bal - 70 where id = 1; -- crash --> rollback  : balances stay (100, 50)
create table acct(id integer primary key, bal integer not null check(bal >= 0));`, note:NOTE},
  mistakes:[
    `**Har insert ka alag commit.** 2000 alag commit 1654 ms, ek transaction me 20,000 insert sirf 19 ms.`,
    `**ACID ko achha aur BASE ko bura samajhna.** Dono alag zaroorat ke liye.`],
  quiz:[
    {q:`Atomicity kya?`, a:`**Transaction poora ya bilkul nahi.**`},
    {q:`BASE ka Eventually consistent?`, a:`**Aakhir me sab copies barabar ho jati.**`}],
  recap:`Atomicity, Consistency, Isolation, commit ke baad, durability daam, WAL, ek transaction, chetavni, BASE, ACID vs BASE, galtiyan.`,
  can:[`ACID ke chaar hisse sikha sakte ho.`, `Durability ke daam ka asar bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
