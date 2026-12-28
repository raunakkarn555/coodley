// Stage 7.3 · Chapter c7-3-3 Concurrency Control & Recovery · topics 0-3
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 apni temp cluster postgres user se, psycopg 3.3.9, Python 3.13 threads): row lock modes ka conflict matrix (lock_timeout 300 ms se), reader vs writer, pg_locks, deadlock aur pg_blocking_pids me cycle, apna toy timestamp-ordering aur wait-for-graph simulator. Mere bug/mixed: plain 2PL vs strict 2PL wali do lines mere simulator me sirf likhe hue print hain, computed nahi (maine 2PL ka koi lock manager nahi banaya); Postgres asal me MVCC + row locks use karta hai, textbook 2PL ka pura implementation nahi, isliye Postgres ke natije 2PL ke udaharan ke roop me "kareeb" hain; deadlock_timeout maine 300 ms kiya (default 1 s) tez test ke liye; timestamp ordering sirf toy hai (Thomas write rule nahi). MySQL/InnoDB, SQL Server ke lock modes maine nahi chalaye, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'lock', title:'Lock-based protocols — shared and exclusive locks',
  hook:`Lock woh taala hai jo ek item ko ek samay par ek hi (ya kai padhne wale) ko deta. **Maine Postgres me row lock ke chaar modes ka conflict matrix naapa (holder vs requester, 300 ms me na mile to WAIT): FOR SHARE ke saath FOR SHARE ok, par FOR SHARE ke saath FOR UPDATE WAIT; FOR UPDATE ne chaaron ko roka. Aur ek plain SELECT writer ke row lock ke bawajood 0.0027 s me jawab de gaya.**`,
  points:[
    `**Analogy:** library ki kitab: padhne wale kai ek saath (shared), par kitab me likhna ho to akela (exclusive).`,
    `**Shared (S) lock:** padhne ke liye; kai transactions ek saath le sakti. **Exclusive (X) lock:** likhne ke liye; akeli.`,
    `**Compatibility:** S-S theek, S-X aur X-X rukte. Yehi lock manager ki asli table hai.`,
    `**Granularity:** row, page, table. Chhota lock = zyada concurrency par zyada lock ka bojh.`,
    `**Mera matrix (asli, Postgres 16):** holder FOR KEY SHARE: requester KEY SHARE ok, SHARE ok, NO KEY UPDATE ok, UPDATE WAIT.`,
    `**Mera matrix (asli):** holder FOR SHARE: SHARE ok, NO KEY UPDATE WAIT, UPDATE WAIT. Holder FOR NO KEY UPDATE: sirf KEY SHARE ok. Holder FOR UPDATE: chaaro WAIT.`,
    `**Reader vs writer (asli):** writer ne row UPDATE kiya (uncommitted); plain SELECT 0.0027 s me purana value 10 laya: **reader block nahi hua** (MVCC, agle page me).`,
    `**Writer vs writer (asli):** doosra UPDATE usi row par 500 ms lock_timeout par LockNotAvailable: block hua.`,
    `**pg_locks (asli):** writer ke paas table par RowExclusiveLock (teen me se do relation: table aur index) aur apne transactionid par ExclusiveLock.`,
    `**Lock kaun roke kaun nahi:** textbook S/X sirf reads bhi block karte; Postgres reads ko snapshot se alag rakhta. Isliye textbook aur Postgres alag. **Verify karo.**`,
    `**Seema:** maine sirf Postgres row locks naape; MySQL InnoDB ke intention/gap locks, SQL Server lock escalation nahi chalaye.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 row-lock matrix (holder rows, requester columns, lock_timeout 300 ms)
holder\\requester   KEY SHARE  SHARE  NO KEY UPDATE  UPDATE
FOR KEY SHARE        ok        ok     ok             WAIT
FOR SHARE            ok        ok     WAIT           WAIT
FOR NO KEY UPDATE    ok        WAIT   WAIT           WAIT
FOR UPDATE           WAIT      WAIT   WAIT           WAIT
plain SELECT while writer holds row: 0.0027 s (not blocked) ; second writer: LockNotAvailable`, note:NOTE},
  mistakes:[
    `**Sochna ki padhne wale ko hamesha rukna padta.** Postgres me plain SELECT nahi rukta.`,
    `**Sirf row lock dekhna.** Table-level locks (DDL) bhi sabko rok sakte.`],
  quiz:[
    {q:`Mere matrix me FOR SHARE holder ke saath FOR UPDATE requester ka natija?`, a:`**WAIT (lock_timeout 300 ms me nahi mila).**`},
    {q:`Plain SELECT ne writer ki wajah se wait kiya?`, a:`**Nahi: 0.0027 s me purana value mila (MVCC).**`}],
  recap:`Library analogy, S aur X, compatibility, granularity, matrix, reader vs writer, writer vs writer, pg_locks, textbook vs Postgres, seema.`,
  can:[`Shared aur exclusive locks ka fark bata sakte ho.`, `Lock compatibility table samjha sakte ho.`]},

{ i:1, icon:'rotate', title:'Two-phase locking (2PL), strict 2PL',
  hook:`2PL niyam: transaction pehle sirf lock leti (growing), phir sirf chhodti (shrinking); ek baar chhoda to naya lock nahi. **2PL conflict-serializable schedule deta, par cascading abort ho sakta. Strict 2PL me X locks commit/abort tak rakhte, to wo cascadeless bhi. Honest: maine 2PL ka lock manager nahi banaya; Postgres ke row locks commit tak rukte (strict jaise), maine usi ko dekha.**`,
  points:[
    `**Analogy:** shaadi ki kharidari: pehle saari dukaanon se saman lo (growing), phir ek-ek karke wapas do (shrinking), beech me naya mat lo.`,
    `**Basic 2PL:** growing phase (lock lo), shrinking phase (chhodo). **Lock point:** jab aakhri lock mila.`,
    `**Guarantee:** 2PL se bane saare schedules conflict-serializable (theory, serial order lock point ke hisaab se).`,
    `**2PL ki dikkat 1:** deadlock ho sakta (agle page me). **Dikkat 2:** cascading abort: T1 ne X lock chhoda, T2 ne padha, T1 abort.`,
    `**Strict 2PL:** saare X locks commit ya abort tak. Nateeja: cascadeless (pichhle chapter ka concept) aur recoverable.`,
    `**Rigorous 2PL:** S aur X dono commit tak. Aur sakht, aur aasaan.`,
    `**Mera toy (honest):** meri toy file me plain 2PL aur strict 2PL ke do udaharan sirf **likhe hue print** hain, simulate nahi kiye. Isse koi naapi hui cheez mat samjho.`,
    `**Postgres me asli (asli):** UPDATE ne row lock liya aur doosra writer 500 ms tak ruka jab tak pehla commit/rollback nahi karta: yani X lock transaction ke ant tak: strict jaisa. Magar Postgres ka serializability SSI se aata, pure 2PL se nahi.`,
    `**Performance:** strict 2PL me lock der tak: concurrency kam. Lambi transaction = zyada intezaar (pichhle chapter ka sabak).`,
    `**Kahan use:** kai purane/enterprise DB (jaise SQL Server ke kuch levels, InnoDB ke locking reads) me; **verify karo** apne DB ke liye.`,
    `**Yaad:** 2PL = serializable, strict 2PL = serializable + cascadeless.`
  ],
  code:{demo:false, src:`# What I actually ran here (not a 2PL simulator)
Postgres: writer holds row lock until COMMIT/ROLLBACK -> second writer LockNotAvailable after 500 ms (strict-like)
my toy file prints plain 2PL and strict 2PL examples as text only (not computed)`, note:NOTE},
  mistakes:[
    `**2PL ko "do baar lock" samajhna.** Do phase hain: lete, phir chhodte.`,
    `**Basic 2PL ko cascadeless maan lena.** Strict chahiye.`],
  quiz:[
    {q:`Strict 2PL me X locks kab tak?`, a:`**Commit ya abort tak.**`},
    {q:`2PL kya guarantee deta?`, a:`**Conflict-serializable schedule (par deadlock aur cascading abort ho sakte).**`}],
  recap:`Kharidari analogy, growing/shrinking, guarantee, dikkatein, strict, rigorous, mera toy ki honesty, Postgres, performance, kahan, yaad.`,
  can:[`2PL ke do phase bata sakte ho.`, `Strict 2PL ka fayda samjha sakte ho.`]},

{ i:2, icon:'repeat', title:'Deadlocks in databases — wait-for graph, detection and timeouts',
  hook:`Deadlock: do transactions ek doosre ke lock ka intezaar. **Maine Postgres me banaya: T1 row 1 phir 2, T2 row 2 phir 1. pg_blocking_pids ne cycle dikhaya: (1271 blocked by 1273) aur (1273 blocked by 1271). 300 ms deadlock_timeout ke baad T2 ko DeadlockDetected mila aur T1 ok. Message me "Process waits for ShareLock on transaction ..., blocked by process ..." tha.**`,
  points:[
    `**Analogy:** do gaadi tang gali me aamne-saamne: dono peeche nahi hati, dono ruki.`,
    `**Shart:** mutual exclusion, hold and wait, no preemption, circular wait (chaaron saath).`,
    `**Wait-for graph:** node = transactions, edge Ti->Tj agar Ti, Tj ke lock ka intezaar kare. **Cycle = deadlock.**`,
    `**Mera Postgres (asli):** wait ke dauran pg_blocking_pids: (1271, [1273]) aur (1273, [1271]): seedha cycle.`,
    `**Detection (asli):** Postgres lock par deadlock_timeout tak ruk kar graph me cycle dhundhta. Maine 300 ms kiya (default 1 s); T2 0.30 s par victim.`,
    `**Victim:** ek transaction chuni jaati aur abort. Chuni gayi T2: ERROR: deadlock detected; T1 aage badhi aur ok.`,
    `**Message (asli):** DETAIL: Process 1273 waits for ShareLock on transaction 757; blocked by process 1271 (aur ulta).`,
    `**Mera toy graph (asli):** T1->T2, T2->T3 cycle nahi (None); T3->T1 jodne par cycle T1, T2, T3, T1.`,
    `**Rok-thaam:** (1) locks fixed order me lo (pichhle chapter me 87 deadlock se 0), (2) transaction chhoti, (3) retry, (4) timeout lagao.`,
    `**Timeout approach:** lock_timeout (mera 300/500 ms par LockNotAvailable) simple par bina cycle ke bhi gira sakta (dheema kaam bhi).`,
    `**Daam (asli):** pichhle chapter me bina order ke 87 deadlock me 50.30 s kyunki har ek par 1 s rukna pada. Deadlock sasta nahi.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 deadlock (deadlock_timeout 300 ms)
while waiting: pg_blocking_pids -> (1271 blocked by 1273) and (1273 blocked by 1271)   # cycle
result: T2 DEADLOCK victim after 0.30 s ; T1 ok
DETAIL: Process 1273 waits for ShareLock on transaction 757; blocked by process 1271.
my toy graph: T1->T2, T2->T3 -> None ; add T3->T1 -> cycle T1,T2,T3,T1`, note:NOTE},
  mistakes:[
    `**Deadlock ko bug maan kar chhupana.** Ye normal hai: retry chahiye.`,
    `**Lock ka order tay na karna.** Mere test me 87 deadlock.`],
  quiz:[
    {q:`Wait-for graph me deadlock ka sanket?`, a:`**Cycle.**`},
    {q:`Mere test me deadlock ke baad kya hua?`, a:`**T2 abort (DeadlockDetected, 0.30 s), T1 ok.**`}],
  recap:`Tang gali analogy, chaar shart, wait-for graph, pg_blocking_pids, detection, victim, message, toy graph, rok-thaam, timeout, daam.`,
  can:[`Deadlock ki chaar shart bata sakte ho.`, `Wait-for graph se deadlock pehchan sakte ho.`]},

{ i:3, icon:'clock', title:'Timestamp ordering protocol',
  hook:`Timestamp ordering me har transaction ko ek timestamp milta aur operations us order me chalne chahiye, nahi to abort. **Maine toy simulator banaya (basic TO, bina Thomas write rule). r1(A) w1(A) r2(A) w2(A): sab ok. r2(A) w1(A) w2(A): w1 ABORT (R=2, T1 purani thi par T2 ne A padh liya). r1(A) r2(A) w2(A) w1(A): w1 ABORT (R=2 W=2).**`,
  points:[
    `**Analogy:** token number: chhota token pehle. Koi bada token wale ne pehle kaam kar liya to chhote wale ko wapas bhejo.`,
    `**Timestamp TS(T):** transaction shuru hone ka samay/number. **Item par:** R-TS (sabse bada padhne wala TS), W-TS (sabse bada likhne wala TS).`,
    `**Read niyam:** agar TS(T) < W-TS(item) to T abort (item ko aage ke samay me likha ja chuka). Nahi to read ok, R-TS update.`,
    `**Write niyam:** agar TS(T) < R-TS ya TS(T) < W-TS to abort; nahi to write ok, W-TS update.`,
    `**Mera test 1 (asli, toy):** r1(A) w1(A) r2(A) w2(A): sab ok, koi abort nahi.`,
    `**Mera test 2 (asli):** r2(A) w1(A) w2(A): T2 ne A padh liya (R=2), T1 (TS=1) ka write ABORT.`,
    `**Mera test 3 (asli):** r1(A) r2(A) w2(A) w1(A): T1 ka w1(A) ABORT (R=2, W=2).`,
    `**Fayde:** lock nahi to deadlock nahi; serializable (timestamp order me).`,
    `**Nuksan:** abort zyada, restart ke baad naya timestamp; cascading abort ho sakta (dirty read) jab tak commit tak na rokein; lambi transaction bhooki.`,
    `**Thomas write rule (theory):** purana write jo koi nahi padhega use skip. Maine nahi chalaya.`,
    `**Seema:** mera simulator toy hai: commit/abort restart, cascading abort nahi. Postgres/MySQL isko aise use nahi karte (Postgres MVCC + SSI); real me timestamps MVCC ke saath (agla page). **Verify karo.**`
  ],
  code:{demo:false, src:`# My toy basic timestamp ordering
r1(A) w1(A) r2(A) w2(A)  -> all ok
r2(A) w1(A) w2(A)        -> w1(A) ABORT (R=2 W=0)
r1(A) r2(A) w2(A) w1(A)  -> w1(A) ABORT (R=2 W=2)`, note:NOTE},
  mistakes:[
    `**Timestamp ordering me deadlock sochna.** Lock nahi hota, to deadlock nahi, par abort aate.`,
    `**Purani transaction ko hamesha jeetne wali maanna.** Mere test me purani T1 abort hui.`],
  quiz:[
    {q:`Write ke samay abort kab?`, a:`**TS(T) < R-TS ya TS(T) < W-TS.**`},
    {q:`Mere toy me r2(A) w1(A) w2(A) me kya hua?`, a:`**w1(A) ABORT kyunki T2 A padh chuka tha (R=2).**`}],
  recap:`Token analogy, TS, read niyam, write niyam, teen tests, fayde, nuksan, Thomas rule, seema.`,
  can:[`Timestamp ordering ke read/write niyam bata sakte ho.`, `Chhota schedule hand se check kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
