// Stage 7.3 · Chapter c7-3-2 Transactions & ACID · topics 10-13
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster, psycopg 3.3.9, Python threads): transfer function (FOR UPDATE, ledger insert) ko beech me fail karwakar transaction ke saath aur bina, 8 threads x 40 random transfers 5 accounts par, locks sorted order me vs bina order ke (deadlock), total conserved check; do-connection isolation tests aur crash test pichhle pages se. Mere bug/mixed: maine asli HTTP endpoint nahi banaya, sirf transfer function; idempotency key ya retry-on-serialization-failure loop maine nahi chalaya; unordered run 50.30 s isliye laga kyunki har deadlock par Postgres 1 s deadlock_timeout tak ruka (87 deadlocks), ye mere machine aur setting ka andaza hai; 8 threads x 40 chhota load hai. Interview pages mera tareeka hain, naapi hui cheez nahi. MySQL/Oracle/SQL Server maine nahi chalaye. Asli judge ya interviewer nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'code', title:'Practice: implement a money-transfer endpoint using a transaction and test a mid-way failure',
  hook:`Practice: transfer function jo beech me fail ho to paise na bigdein. **Maine Python + Postgres 16 me banaya: rows FOR UPDATE se lock, debit, credit, ledger insert, commit. Beech me crash daalne par transaction ke saath balances (1000, 1000) wapas; bina transaction (autocommit) (900, 1000), total 5000 se 4900. 8 threads x 40 random transfers: sorted lock order me 257 ok, 63 insufficient, 0 deadlock, 0.35 s, total 5000; bina order ke 87 deadlock, 50.30 s. Asli HTTP endpoint nahi banaya.**`,
  points:[
    `**Steps:** (1) BEGIN (2) dono accounts lock (FOR UPDATE) (3) debit (4) credit (5) ledger row (6) COMMIT; error par ROLLBACK.`,
    `**CHECK constraint (asli):** bal >= 0: insufficient balance par DB khud roke (CheckViolation), 63 transfers is wajah se fail hue.`,
    `**Mid-way failure test (asli):** debit ke baad RuntimeError daala. Transaction: ROLLBACK, (1,1000), (2,1000), total 5000.`,
    `**Bina transaction (asli):** wahi crash: (1,900), (2,1000), total 4900: 100 gayab.`,
    `**Concurrency test (asli):** 8 threads x 40 random transfers (320 koshish) 5 accounts par. Total hamesha 5000. Ledger rows = ok transfers = 257.`,
    `**Lock order (asli):** dono rows ko id ke sorted order me lock: **0 deadlock**, 0.35 s.`,
    `**Bina order (asli):** 191 ok, 87 deadlock, 42 insufficient, 50.30 s (har deadlock par Postgres 1 s ruka, deadlock_timeout). Total phir bhi 5000: deadlock me ek transaction roll back hui, sahi.`,
    `**Seekh:** transaction se paise nahi bigde, par lock ka order na ho to deadlock aur dheeman. Ordering deadlock hi hata deti.`,
    `**Jo maine NAHI kiya:** idempotency key (client retry par double transfer), HTTP endpoint, serialization-failure retry loop, audit ke liye double-entry. Production me ye zaroori; **verify karo.**`,
    `**Retry:** deadlock ya serialization error par transaction dobara chalao (kuch baar), kyunki ye normal hai.`,
    `**Seema:** localhost, 8 threads, chhota load; timing andaza, benchmark nahi.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 + psycopg, 5 accounts x 1000
mid-way failure, with tx    : balances (1,1000) (2,1000) total 5000
mid-way failure, autocommit : balances (1,900)  (2,1000) total 4900
8 threads x 40, sorted locks: ok 257 deadlock 0  insufficient 63 0.35 s  total 5000 ledger 257
8 threads x 40, no order    : ok 191 deadlock 87 insufficient 42 50.30 s total 5000`, note:NOTE},
  mistakes:[
    `**Lock order bina soche chhodna.** Mere test me 87 deadlock aur 50 s.`,
    `**Client retry par double transfer ka dhyan na rakhna.** Idempotency key chahiye.`],
  quiz:[
    {q:`Sorted lock order se mere test me kya badla?`, a:`**Deadlock 87 se 0, time 50.30 s se 0.35 s.**`},
    {q:`Beech me crash par bina transaction kya hua?`, a:`**Debit hua par credit nahi: total 5000 se 4900.**`}],
  recap:`Steps, CHECK, failure test, bina transaction, concurrency, lock order, bina order, seekh, jo nahi kiya, retry, seema.`,
  can:[`Safe transfer function likh sakte ho.`, `Deadlock ka sorted-order ilaaj bata sakte ho.`]},

{ i:11, icon:'help', title:'Interview: Explain ACID with a bank-transfer example',
  hook:`Interview jawab: bank transfer par chaaron ACID. **Ye mera tareeka hai, naapi hui cheez nahi. Mere asli numbers: failed transfer par (1,1000), (2,1000) wapas (atomic); bina transaction par 4900 (100 gayab); CHECK bal>=0 ne overdraft roka (consistent); 8 threads ke baad total 5000 (isolation); crash ke baad committed row bachi (durable).**`,
  points:[
    `**Setup bolo:** Ravi se Asha ko 500 bhejna: debit Ravi, credit Asha, ledger entry.`,
    `**Atomicity:** teeno ek saath ya koi nahi. Debit ke baad crash ho to rollback. (Mere test: bina transaction 4900, transaction me 5000.)`,
    `**Consistency:** niyam na toote: balance negative nahi (CHECK), total paise barabar. DB constraints + tumhara logic.`,
    `**Isolation:** do transfers ek saath chalein to aise jaise ek-ek karke. Lost update, dirty read nahi. (Mere 8-thread test me FOR UPDATE se total sahi.)`,
    `**Durability:** COMMIT ke baad crash par bhi transfer rahe: WAL. (Mere immediate-stop test: committed bacha.)`,
    `**Ek vaakya me:** "A = poora ya kuch nahi, C = niyam, I = ek saath chalne par bhi alag, D = commit ke baad pakka."`,
    `**Follow-up: do transfers ek saath same account par?** FOR UPDATE ya atomic UPDATE bal=bal-x, nahi to lost update (mera 120 vs 130).`,
    `**Follow-up: deadlock?** accounts ko fixed order me lock karo (mera 87 se 0), aur retry.`,
    `**Follow-up: dusre bank ka account?** distributed: 2PC ya saga (compensation).`,
    `**Mat bolo:** "ACID ka matlab sab kuch safe". Konsa isolation level, kaise locks, ye bolna.`,
    `**Honest:** ye mera tareeka; maine Postgres 16 par chalaya, doosre DB ka vyavahar alag ho sakta.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
Transfer 500: debit Ravi, credit Asha, ledger row
A  failed mid-way: with tx (1000,1000) total 5000 ; without tx 4900
C  CHECK (bal>=0) rejects overdraft
I  8 threads: FOR UPDATE keeps total 5000 (plain read lost updates: 57 vs 400 on a counter)
D  immediate stop: committed row survives`, note:NOTE},
  mistakes:[
    `**ACID ke naam ratna, udaharan na dena.** Bank example se pakka.`,
    `**Isolation ko "bilkul alag" bolna.** Level par nirbhar.`],
  quiz:[
    {q:`Bank transfer me atomicity ka matlab?`, a:`**Debit aur credit dono ya koi nahi (mere test me bina transaction par 4900).**`},
    {q:`Same account par do transfer ek saath ka ilaaj?`, a:`**FOR UPDATE ya atomic UPDATE; nahi to lost update.**`}],
  recap:`Setup, A, C, I, D, ek vaakya, follow-up do transfers, deadlock, dusra bank, mat bolo, honest.`,
  can:[`ACID bank udaharan se samjha sakte ho.`, `Follow-up sawalon ka jawab de sakte ho.`]},

{ i:12, icon:'layers', title:'Interview: What are isolation levels and which problems does each prevent?',
  hook:`Interview jawab: 4 isolation levels aur kaun si dikkat rokte. **Ye mera tareeka hai, naapi hui cheez nahi. Mere Postgres 16 tests: READ COMMITTED me dirty nahi par non-repeatable (10->11) aur phantom (3->4) dikhe; REPEATABLE READ me teeno nahi; write skew REPEATABLE READ par ho gaya, SERIALIZABLE ne roka.**`,
  points:[
    `**Definition:** isolation level = ek transaction doosri chalti transactions ka kitna dekhegi, concurrency aur correctness ka sauda.`,
    `**READ UNCOMMITTED:** dirty read ho sakta. (Mera sqlite read_uncommitted: 999 dikha.) Postgres me ye READ COMMITTED jaisa.`,
    `**READ COMMITTED:** dirty nahi; non-repeatable aur phantom ho sakte. (Mera 10->11, 3->4.)`,
    `**REPEATABLE READ:** non-repeatable nahi; standard me phantom ho sakta par Postgres snapshot hai to phantom bhi nahi (mera 3, 3). Write skew ho sakta.`,
    `**SERIALIZABLE:** sabhi rokta, write skew bhi: serial jaisa. Par transaction fail ho sakti: retry. (Mera: B ko serialization failure.)`,
    `**Table banao (Postgres 16, mera):** dirty/non-rep/phantom: RU: no/yes/yes, RC: no/yes/yes, RR: no/no/no, SER: no/no/no.`,
    `**Default:** Postgres READ COMMITTED; MySQL InnoDB REPEATABLE READ (theory, maine nahi chalaya).`,
    `**Kaise lagu:** locks ya MVCC snapshots (Postgres snapshots + SSI); trade-off: zyada isolation = zyada rukawat/retry.`,
    `**Follow-up: lost update kis level par?** READ COMMITTED me read-modify-write app me ho sakta (mera 120); RR me error; ya FOR UPDATE.`,
    `**Follow-up: kaun sa level chunoge?** App ki anomaly dekho, sabse kam level jo use roke, aur SERIALIZABLE par retry rakho.`,
    `**Honest:** standard aur asli DB me fark: mera Postgres natija standard se zyada majboot.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 table (dirty / non-repeatable / phantom seen)
READ UNCOMMITTED : no / yes / yes   (behaves as READ COMMITTED)
READ COMMITTED   : no / yes / yes
REPEATABLE READ  : no / no  / no    (snapshot isolation) ; write skew still happened
SERIALIZABLE     : no / no  / no    ; write skew blocked (serialization failure)`, note:NOTE},
  mistakes:[
    `**Standard ki table bina DB bataye sunana.** Bolo kaun sa DB.`,
    `**SERIALIZABLE ko free samajhna.** Retry aur rukawat ka daam.`],
  quiz:[
    {q:`Mere Postgres me kis level se phantom band hua?`, a:`**REPEATABLE READ (snapshot isolation), count 3, 3.**`},
    {q:`Write skew kaun roke?`, a:`**SERIALIZABLE (mere test me REPEATABLE READ par nahi ruka).**`}],
  recap:`Definition, 4 levels, table, default, kaise lagu, lost update, chunav, honest.`,
  can:[`Isolation levels ki table bana sakte ho.`, `Level chunne ka tark de sakte ho.`]},

{ i:13, icon:'eye', title:'Interview: What is a phantom read?',
  hook:`Interview jawab: phantom read = ek hi shart ki query do baar, beech me doosre ne naya row commit kiya, ginti ya rows badal gaye. **Ye mera tareeka hai, naapi hui cheez nahi. Mera test (Postgres 16): count(v>=10) READ COMMITTED me 3 phir 4; REPEATABLE READ me 3, 3.**`,
  points:[
    `**Definition:** ek transaction me wahi range/shart wali query do baar; beech me doosri transaction ne naye matching rows insert/delete karke commit kiya; doosri baar me rows ya count alag.`,
    `**Non-repeatable se fark:** non-repeatable me wahi row ki value badalti; phantom me **naya row aa gaya** (ya gaya).`,
    `**Mera example (asli):** A: count WHERE v>=10 = 3. B: INSERT (4,40), COMMIT. A dobara: READ COMMITTED: 4.`,
    `**Kyun problem:** report me total aur items ka jod na mile; "agar koi booking nahi to insert" jaise check-then-insert me do log ghus jaate.`,
    `**Kaun se level par:** standard me REPEATABLE READ tak ho sakta, SERIALIZABLE par nahi. Postgres me REPEATABLE READ par bhi nahi (mera 3, 3).`,
    `**Rokne ke tareeke:** snapshot isolation (Postgres), range/gap/predicate locks (InnoDB, theory), SERIALIZABLE.`,
    `**Check-then-insert ka khatra (asli, similar):** mere write skew test me dono ne dekha 2 on duty aur alag rows badle: REPEATABLE READ par 0 on duty. SERIALIZABLE roka.`,
    `**Follow-up: UNIQUE constraint se ho sakta?** haan, insert ke case me DB khud duplicate roke: kai phantom problems constraint se hal.`,
    `**Follow-up: FOR UPDATE phantom rokta?** sirf maujooda rows lock karta, naye rows nahi (theory/ mera test nahi); isliye predicate lock ya SERIALIZABLE.`,
    `**Mat bolo:** "phantom matlab dirty read". Dono alag.`,
    `**Honest:** mera test ek script me deterministic; InnoDB ke gap locks maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 test
A: select count(*) where v>=10  -> 3
B: insert (4,40); commit
A: same query again -> READ COMMITTED: 4 (phantom) | REPEATABLE READ: 3 (snapshot) | SERIALIZABLE: 3`, note:NOTE},
  mistakes:[
    `**Phantom ko non-repeatable se milana.** Phantom me naya row aata.`,
    `**FOR UPDATE se phantom ruk jata maan lena.** Naye rows par nahi.`],
  quiz:[
    {q:`Mere test me phantom READ COMMITTED me kaise dikha?`, a:`**Count 3 se 4: B ka naya row commit hua.**`},
    {q:`Phantom aur non-repeatable me fark?`, a:`**Non-repeatable: wahi row ki value badli. Phantom: naya row aa gaya ya gaya.**`}],
  recap:`Definition, fark, mera example, problem, level, rokne ke tareeke, write skew, UNIQUE, FOR UPDATE, mat bolo, honest.`,
  can:[`Phantom read ka udaharan de sakte ho.`, `Rokne ke tareeke bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
