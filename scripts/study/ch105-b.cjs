// Stage 7.3 · Chapter c7-3-2 Transactions & ACID · topics 5-9
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster, psycopg 3.3.9, Python 3.13): apna toy schedule checker (precedence graph, conflict aur view serializability brute force, recoverable/cascadeless classifier) 8 schedules par; Postgres savepoint, aborted-transaction state, ROLLBACK TO; Postgres PREPARE TRANSACTION (max_prepared_transactions=5) crash ke baad bhi pending, aur prepared transaction ka row lock doosre session ko rokta (lock_timeout 1 s); apna toy saga (compensation). Practice page ke liye maine do psql terminal nahi, do psycopg connections ek script se step-by-step chalaye. Mere bug/mixed: schedule checker ke do sample pehle galat the (serial schedule ke commits aakhir me rakhe to cascadeless False aaya; "serializable" label wala interleaving asal me cycle wala tha), theek karke dobara chalaya; checker toy hai, bade schedules ke liye nahi. 2PC ka asli coordinator (XA, Kafka, microservices) maine nahi banaya, sirf Postgres ka PREPARE. Saga toy hai. Asli judge nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'branch', title:'Serializability — conflict and view serializability, precedence graph',
  hook:`Concurrent schedule tab sahi jab kisi serial schedule jaisa asar de. **Maine precedence graph checker banaya: r1(A) r2(A) w1(A) w2(A) me edges T1->T2 aur T2->T1: cycle, serializable nahi. r1(A) w1(A) r2(A) r1(B) w2(A) w1(B) me sirf T1->T2: serializable, order T1, T2. Aur r1(A) w2(A) w1(A) w3(A): conflict-serializable nahi, par view-serializable (order T1, T2, T3).**`,
  points:[
    `**Analogy:** ek jaisa result: do cashier mil-jul kar kaam karein par hisaab aisa jaise ek-ek karke kiya.`,
    `**Conflict serializable:** schedule ko non-conflicting operations ki adla-badli se serial banaya ja sake.`,
    `**Precedence graph:** har transaction ek node; kisi item par conflicting operation me Ti pehle, Tj baad me to edge Ti->Tj.`,
    `**Test:** graph me cycle nahi to conflict-serializable; topological order hi equivalent serial order.`,
    `**Mera test (asli):** r1(A) r2(A) w1(A) w2(A): edges (1,2), (2,1): cycle: NO.`,
    `**Mera test (asli):** r1(A) w1(A) r2(A) r1(B) w2(A) w1(B): edge (1,2): YES, order T1, T2.`,
    `**View serializable:** teen shart: har read wahi write dekhe, aur aakhri write wahi. Conflict serializable ka superset.`,
    `**Mera blind-write udaharan (asli):** r1(A) w2(A) w1(A) w3(A): precedence graph me cycle (T1 aur T2), par brute force se view-serializable (T1, T2, T3), kyunki aakhri write T3 ka aur kisi ne wo padha nahi.`,
    `**Kyun conflict wala hi use:** view serializability jaanchna NP-complete (theory), conflict wala graph cycle se tez. Isliye DBMS conflict-style (locks, SSI) use karte. **Verify karo.**`,
    `**Real systems:** 2PL locks, timestamps, ya snapshot + SSI (Postgres SERIALIZABLE jisme mera write skew roka gaya).`,
    `**Seema:** mera checker toy, kuch transactions, brute force permutations; asli DBMS schedule ko pehle se nahi dekhta, wo online roka-tok karta.`
  ],
  code:{demo:false, src:`# My Python checker
r1(A) r2(A) w1(A) w2(A)            edges (1,2) (2,1)  conflict-serializable False
r1(A) w1(A) r2(A) r1(B) w2(A) w1(B) edges (1,2)        True, order T1,T2
r1(A) w2(A) w1(A) w3(A)            conflict-serializable False | view-serializable order (1,2,3)`, note:NOTE},
  mistakes:[
    `**Cycle nikal kar bhi "serializable" bol dena.** Cycle = conflict-serializable nahi.`,
    `**Conflict aur view ko ek maanna.** Blind writes wale schedule me fark.`],
  quiz:[
    {q:`Precedence graph me cycle ka matlab?`, a:`**Schedule conflict-serializable nahi.**`},
    {q:`Mera blind-write schedule kaunsa tha?`, a:`**View-serializable par conflict-serializable nahi.**`}],
  recap:`Cashier analogy, conflict serializable, precedence graph, test, do tests, view serializable, blind write, kyun conflict, real systems, seema.`,
  can:[`Precedence graph banakar serializability jaanch sakte ho.`, `Conflict aur view serializability ka fark bata sakte ho.`]},

{ i:6, icon:'history', title:'Recoverable and cascadeless schedules',
  hook:`Schedule sirf serializable nahi, recoverable bhi hona chahiye. **Mere checker ne: w1(A) r2(A) c2 c1 (T2 ne T1 ka uncommitted padhkar pehle commit kiya) ko NOT recoverable bataya, w1(A) r2(A) c1 c2 ko recoverable par cascading abort wala, aur w1(A) c1 r2(A) c2 ko cascadeless.**`,
  points:[
    `**Analogy:** dost ne tumhe adhoora likha hua note padhaya, tumne kaam kar diya; phir dost ne note phaad diya: ab tumhara kaam bhi ruka.`,
    `**Recoverable:** agar Tj ne Ti ka likha padha, to Ti pehle commit kare, phir Tj. Nahi to Ti abort hone par Tj ka commit wapas nahi ho sakta.`,
    `**Mera test (asli):** w1(A) r2(A) c2 c1: T2 pehle commit, T1 baad me: NOT recoverable.`,
    `**Cascading abort:** Ti abort hui to jisne uska uncommitted padha wo bhi abort. Chain me kai.`,
    `**Mera test (asli):** w1(A) r2(A) c1 c2: recoverable (T1 pehle commit) par cascadeless nahi: agar T1 abort hoti to T2 ko bhi giraana padta.`,
    `**Cascadeless (ACA):** koi sirf committed data padhe. **Mera test (asli):** w1(A) c1 r2(A) c2: recoverable aur cascadeless.`,
    `**Rishta:** cascadeless ⊂ recoverable. Strict schedules (write bhi commit tak rukte) isse bhi sakht.`,
    `**Real DB:** Postgres dirty read allow nahi karta (mere test), isliye cascading abort ka sawal hi nahi; sqlite ke read_uncommitted me dikha sakta tha par maine schedule nahi chalaya.`,
    `**Recovery se rishta:** WAL se crash ke baad undo/redo isi par tika; agle chapter me detail.`,
    `**Mera checker ka dosh (asli, honest):** pehle sample serial schedule me commits aakhir me rakhe to cascadeless False aaya: wo meri galat sample thi, commits se pehle padhne ki. Theek karke True.`,
    `**Seema:** toy checker, chhoti schedules; **verify karo** definitions kitab ke hisaab se.`
  ],
  code:{demo:false, src:`# My Python checker
w1(A) r2(A) c2 c1 : recoverable False, cascadeless False
w1(A) r2(A) c1 c2 : recoverable True,  cascadeless False
w1(A) c1 r2(A) c2 : recoverable True,  cascadeless True
(my first serial sample had commits at the end -> cascadeless False; my sample bug, fixed)`, note:NOTE},
  mistakes:[
    `**Serializable ko hi kaafi samajhna.** Recoverable bhi chahiye.`,
    `**Recoverable aur cascadeless ek maanna.** Cascadeless zyada sakht.`],
  quiz:[
    {q:`Mera w1(A) r2(A) c2 c1 recoverable kyun nahi?`, a:`**T2 ne T1 ka uncommitted padha aur pehle commit kar liya.**`},
    {q:`Cascadeless ka niyam?`, a:`**Sirf committed data padho.**`}],
  recap:`Note analogy, recoverable, mera test, cascading abort, cascadeless, rishta, real DB, recovery, checker dosh, seema.`,
  can:[`Schedule ko recoverable/cascadeless classify kar sakte ho.`, `Cascading abort samjha sakte ho.`]},

{ i:7, icon:'rotate', title:'Savepoints and nested transaction behaviour',
  hook:`Savepoint transaction ke andar ek nishani hai jahan tak wapas ja sakte. **Mera Postgres test: +1 kiya, savepoint sp1, +10 kiya, phir duplicate INSERT fail. Uske baad agla statement "current transaction is aborted, commands ignored" se ruka. ROLLBACK TO SAVEPOINT sp1 ke baad balance 101 (sirf +1 bacha), COMMIT ke baad 101.**`,
  points:[
    `**Analogy:** video game ka checkpoint: haare to pichhle checkpoint se, poora khel dobara nahi.`,
    `**SAVEPOINT sp1:** nishani. **ROLLBACK TO SAVEPOINT sp1:** uske baad ke badlav hata. **RELEASE SAVEPOINT:** nishani hatao (badlav rehte).`,
    `**Mera test (asli):** +1, savepoint, +10, phir dup INSERT: error: duplicate key value violates unique constraint acct_pkey.`,
    `**Postgres ka aborted state (asli):** error ke baad agla SELECT bhi: current transaction is aborted, commands ignored until end of transaction block.`,
    `**ROLLBACK TO (asli):** state theek: balance 101 (+1 raha, +10 gaya). COMMIT: 101.`,
    `**Kab kaam ka:** ek bade kaam me chhota step fail ho sakta (jaise ek optional insert) par baaki rakhna ho.`,
    `**Nested transaction:** SQL me asli nested nahi; savepoints use. ORMs me "nested transaction" aksar savepoint ban jati. **Verify karo** apne ORM me.`,
    `**Doosre DB:** MySQL me error par statement-level rollback, transaction chalu rehti; Postgres me poori aborted. Maine MySQL nahi chalaya (theory).`,
    `**Autonomous/nested ki alag semantics:** kuch DB (Oracle autonomous transaction) me alag: maine nahi chalaya.`,
    `**Daam:** har savepoint ek subtransaction (Postgres me) jo bahut ban jayein to dheema kar sakti. Maine isko naapa nahi.`,
    `**Seema:** sirf Postgres me ek script me chalaya, ek connection.`
  ],
  code:{demo:false, src:`# My Postgres test (one connection)
update +1 ; SAVEPOINT sp1 ; update +10 ; insert duplicate -> duplicate key error
next statement -> current transaction is aborted, commands ignored until end of transaction block
ROLLBACK TO SAVEPOINT sp1 -> balance 101 (+1 kept) ; COMMIT -> 101`, note:NOTE},
  mistakes:[
    `**Error ke baad bhi Postgres me chalate jana.** Aborted state me ROLLBACK ya ROLLBACK TO chahiye.`,
    `**ORM ki nested transaction ko asli nested maanna.** Wo aksar savepoint hai.`],
  quiz:[
    {q:`Mere savepoint test me aakhir me balance kitna aur kyun?`, a:`**101: +1 savepoint se pehle tha, +10 rollback ho gaya.**`},
    {q:`Postgres me statement fail ke baad kya hota?`, a:`**Transaction aborted: ROLLBACK ya ROLLBACK TO SAVEPOINT chahiye.**`}],
  recap:`Checkpoint analogy, SAVEPOINT/ROLLBACK TO/RELEASE, mera test, aborted state, ROLLBACK TO, kab, nested, doosre DB, daam, seema.`,
  can:[`Savepoint ka use bata sakte ho.`, `Postgres ka aborted state samjha sakte ho.`]},

{ i:8, icon:'globe', title:'Distributed transactions — 2PC and the idea of sagas',
  hook:`Jab ek kaam kai database/services me hota, transaction ko alag tareeke se jodna padta. **Mera Postgres test: PREPARE TRANSACTION se prepared transaction banai, server ko immediate stop kiya, restart ke baad wo abhi pending thi aur COMMIT PREPARED se pakki hui. Aur prepared transaction ne row ka lock pakde rakha: doosra session 1 s me LockNotAvailable se ruka. Maine toy saga me beech ke step ke fail par compensation chalaya.**`,
  points:[
    `**Analogy:** shaadi ke teen vendor (hall, caterer, band): sab haan karein tabhi booking pakki; ek bhi na kare to sab radd.`,
    `**2PC (two-phase commit):** coordinator ke saath participants. **Phase 1 prepare:** sab "taiyar" bolein (apna data durable kar dein). **Phase 2 commit/abort:** sab haan to commit, ek na to abort.`,
    `**Postgres ka PREPARE TRANSACTION (asli):** max_prepared_transactions chalu karna padta (maine 5 rakha, default 0). Prepared tx server restart/crash ke baad bhi rehti.`,
    `**Mera crash test (asli):** prepared tx -> pg_ctl -m immediate stop -> restart: pg_prepared_xacts me tx-A pending; COMMIT PREPARED ke baad uska row dikha.`,
    `**2PC ki kamzori (asli):** prepared tx ne row lock pakda. Coordinator gayab ho to doosre session ko LockNotAvailable (1 s lock_timeout). Jab tak koi COMMIT/ROLLBACK PREPARED na kare, lock rukta (blocking).`,
    `**Doosri kamzori (theory):** coordinator ek single point of failure; zyada round trips = dheema. Maine asli coordinator nahi banaya, sirf Postgres ka PREPARE.`,
    `**Saga:** lambi transaction ko chhote local transactions me todna, har ka ek compensating action (undo jaisa), fail par ulte kram me chalana.`,
    `**Mera toy saga (asli):** order -> card charge -> stock reserve -> shipping. Shipping fail par: release_stock, refund_card, cancel_order ulte kram me. Card step fail par sirf cancel_order.`,
    `**Saga ki seema:** beech ke state dikhte (isolation nahi); compensation hamesha poora undo nahi (bheji hui email wapas nahi). Idempotency chahiye.`,
    `**2PC vs saga:** 2PC strong consistency par blocking; saga available, eventual consistency. Microservices me aksar saga, bank-level me kabhi 2PC (theory). **Verify karo.**`,
    `**Seema:** XA, Kafka, asli microservices maine nahi chalaye; saga mera toy hai.`
  ],
  code:{demo:false, src:`# My Postgres 16 (max_prepared_transactions=5) + toy saga
PREPARE TRANSACTION 'tx-A' ; pg_ctl -m immediate stop ; restart -> pg_prepared_xacts: tx-A ; COMMIT PREPARED -> row visible
orphan prepared tx holds row lock: other session -> LockNotAvailable after 1.00 s (lock_timeout)
toy saga fail at shipping: do create_order, charge_card, reserve_stock, FAIL book_shipping,
  compensate release_stock, refund_card, cancel_order`, note:NOTE},
  mistakes:[
    `**Prepared transaction ko bhool jana.** Locks rukte, VACUUM bhi.`,
    `**Saga ko ACID samajhna.** Beech ki halat dikhti.`],
  quiz:[
    {q:`Mere test me orphan prepared transaction ne kya kiya?`, a:`**Row lock pakda rakha: doosra session 1 s me LockNotAvailable.**`},
    {q:`Saga me fail par kya hota?`, a:`**Ho chuke steps ke compensating actions ulte kram me.**`}],
  recap:`Vendor analogy, 2PC phases, PREPARE, crash test, kamzori, coordinator, saga, mera saga, saga seema, 2PC vs saga, seema.`,
  can:[`2PC ke do phase bata sakte ho.`, `Saga aur compensation ka idea samjha sakte ho.`]},

{ i:9, icon:'clipboard', title:'Practice: open two psql sessions and reproduce dirty, non-repeatable and phantom reads under different isolation levels',
  hook:`Practice: do session kholkar anomalies dohrao. **Maine do psql terminal nahi, do psycopg connections ek Python script se step-by-step chalaye (A aur B, Postgres 16.15). Natija: dirty read kisi level par nahi (A ne 100 dekha jab B ne uncommitted 999 likha). READ COMMITTED: non-repeatable 10->11 aur phantom 3->4. REPEATABLE READ aur SERIALIZABLE: 10, 10 aur 3, 3. Asli judge nahi chalaya.**`,
  points:[
    `**Taiyari:** table doc(id, v) rows (1,10), (2,20), (3,30) aur acct(1,100). Do terminal A aur B.`,
    `**Dirty read test:** A: BEGIN ISOLATION LEVEL READ UNCOMMITTED; B: BEGIN; UPDATE acct SET bal=999 WHERE id=1; A: SELECT bal. **Mera natija:** 100 (Postgres dirty nahi). B ROLLBACK.`,
    `**Non-repeatable test:** A: BEGIN READ COMMITTED; SELECT v WHERE id=1 (10). B: UPDATE v=11, COMMIT. A: dobara SELECT: **11**. REPEATABLE READ me A ko 10.`,
    `**Phantom test:** A: SELECT count(*) WHERE v>=10 (3). B: INSERT (4,40) COMMIT. A: dobara: READ COMMITTED me **4**, REPEATABLE READ me 3.`,
    `**Lost update test:** A aur B dono balance padhein (100), A +10 commit, B +20 commit: **120** (sahi 130). REPEATABLE READ me B ko could not serialize access error.`,
    `**Write skew test:** oncall(Asha, Ravi) dono true. Dono transactions count dekhein (2), A Asha ko false, B Ravi ko false. REPEATABLE READ: dono commit (0 on duty). SERIALIZABLE: B commit par serialization failure.`,
    `**Asli psql me kaise:** do terminal, har me psql, BEGIN ISOLATION LEVEL ...; jaisa upar. Maine ye terminal se nahi, script se kiya: kram wahi, par asli ungliyon wala interleaving nahi.`,
    `**Sandbox seema:** mera Postgres localhost par temp cluster; asli psql session ka output formatting maine nahi dikhaya.`,
    `**Sqlite se dirty read (asli):** shared cache me read_uncommitted=1: reader ne uncommitted 999 dekha, rollback ke baad 1.`,
    `**Ye yaad rakhna:** mera interleaving ek hi script me deterministic hai; asli parallel race alag aata (jaise 8-thread test me plain read 57 aur FOR UPDATE 400).`,
    `**Verify karo:** apne Postgres version par khud chalao: behaviour version aur setting par nirbhar.`
  ],
  code:{demo:false, src:`# My results (two psycopg connections A, B; Postgres 16.15)
level            dirty  non-repeatable  phantom
READ UNCOMMITTED  no    10->11          3->4
READ COMMITTED    no    10->11          3->4
REPEATABLE READ   no    10,10           3,3
SERIALIZABLE      no    10,10           3,3
(not real psql terminals; same statements, scripted order)`, note:NOTE},
  mistakes:[
    `**Autocommit me test karna.** BEGIN ke bina isolation level ka matlab nahi.`,
    `**Postgres ke natije ko poori duniya par lagana.** MySQL/SQL Server alag.`],
  quiz:[
    {q:`Postgres me dirty read test me A ne kya dekha?`, a:`**100 (uncommitted 999 nahi).**`},
    {q:`Phantom READ COMMITTED me kyun dikha?`, a:`**Har statement ko naya snapshot: B ka commit hua row dikha (3 se 4).**`}],
  recap:`Taiyari, dirty, non-repeatable, phantom, lost update, write skew, psql kaise, seema, sqlite dirty, yaad, verify.`,
  can:[`Do session me anomalies dohra sakte ho.`, `Natije ko isolation level se jod sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
