// Stage 7.3 · Chapter c7-3-2 Transactions & ACID · topics 0-4
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 apni temp cluster me postgres user se, psycopg 3.3.9, Python sqlite3 3.53.1): BEGIN/COMMIT/ROLLBACK, CHECK se beech me fail hone wala transfer (transaction ke saath aur bina), do connections se dirty/non-repeatable/phantom/lost update/write skew chaaron isolation levels par, savepoint. Mere bug/mixed: Postgres me READ UNCOMMITTED asal me READ COMMITTED jaisa hai, isliye asli dirty read maine sqlite shared-cache read_uncommitted se dikhaya; Postgres REPEATABLE READ me phantom bhi nahi dikha (SQL standard se zyada majboot, Postgres-specific); do connections ek hi script se step-by-step chalaye (deterministic interleaving), asli parallel load nahi. MySQL/InnoDB, Oracle, SQL Server ka vyavahar maine nahi chalaya, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'swap', title:'What is a transaction — BEGIN, COMMIT, ROLLBACK',
  hook:`Transaction kaamon ka ek samooh hai jo ya poora hota ya bilkul nahi. **Mera test (Postgres 16): account 2 me 50 the, 70 transfer karna tha. Pehle account 1 me +70, phir account 2 me -70 (CHECK bal>=0 ne roka). Transaction ke saath: ROLLBACK ke baad balances (100, 50) jaise the. Bina transaction (autocommit): account 1 me 170 reh gaya, total 150 se 220 ho gaya: paise bina kisi ke diye ban gaye.**`,
  points:[
    `**Analogy:** ATM se paise nikalna: ya to card se kate aur note mile, ya dono nahi. Beech me atka to galat.`,
    `**Transaction:** ek logical unit of work: kai SQL statements jo saath me poore ya saath me radd.`,
    `**BEGIN:** shuru. **COMMIT:** pakka karo, sab dikhne lage aur durable. **ROLLBACK:** sab badlav wapas.`,
    `**Autocommit:** zyadatar clients me har akela statement apne aap ek transaction. Do statements ka ek unit chahiye to khud BEGIN.`,
    `**Mera atomic test (asli):** credit +70 phir debit -70 fail (check violation): rollback ke baad (1,100), (2,50), total 150.`,
    `**Bina transaction (asli):** wahi do statements autocommit me: (1,170), (2,50), total 220. Credit pakka ho chuka tha, debit nahi hua.`,
    `**Transaction me error (asli):** Postgres me ek statement fail hone par poori transaction aborted: aage ke commands ignored jab tak ROLLBACK. (Savepoint wale page me dekhoge.)`,
    `**Kab transaction:** paise, inventory, kai table ek saath badalna; jahan aadhi halat galat ho.`,
    `**Kab zaroori nahi:** ek akela INSERT/UPDATE: wo khud atomic hota.`,
    `**Lambi transaction ka daam:** locks aur purane versions rukte, doosron ko rokti. Transaction chhoti rakho, user ke input ka intezaar uske andar mat karo.`,
    `**Seema:** maine sirf Postgres chalaya. DDL (CREATE TABLE) ki transactional hone ki baat database par nirbhar (Postgres me haan; MySQL me nahi, theory). **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 test (psycopg), debit fails on CHECK bal>=0
with transaction : error -> ROLLBACK -> balances (1,100) (2,50), total 150
autocommit       : error after credit -> balances (1,170) (2,50), total 220 (was 150)`, note:NOTE},
  mistakes:[
    `**Do jude kaam alag-alag autocommit statements me chalana.** Mere test me paise ban gaye.`,
    `**Transaction ke andar user ke jawab ka intezaar.** Locks bahut der rukte.`],
  quiz:[
    {q:`Mere test me bina transaction ke total 150 se 220 kyun hua?`, a:`**Credit commit ho chuka tha, debit fail hua: koi rollback nahi.**`},
    {q:`ROLLBACK kya karta?`, a:`**Transaction ke saare badlav wapas.**`}],
  recap:`ATM analogy, transaction, BEGIN/COMMIT/ROLLBACK, autocommit, atomic test, bina transaction, error, kab, kab nahi, lambi transaction, seema.`,
  can:[`Transaction ka matlab aur use bata sakte ho.`, `BEGIN/COMMIT/ROLLBACK ka asar dikha sakte ho.`]},

{ i:1, icon:'shield', title:'ACID — atomicity, consistency, isolation, durability with real examples',
  hook:`ACID transaction ki chaar guarantee hain. **Mere Postgres tests: Atomicity: debit fail hua to credit bhi wapas. Consistency: CHECK ne negative balance roka. Isolation: doosra connection mera uncommitted 999 nahi dekh paya. Durability: maine server ko immediate stop (bina clean shutdown) kiya aur restart ke baad committed row thi, uncommitted gayab.**`,
  points:[
    `**Analogy:** shaadi ka registry: dono dastakhat (atomic), niyam bhang nahi (consistent), alag-alag shaadiyan ek doosre me dakhal nahi (isolated), register me likha mita nahi (durable).`,
    `**A, Atomicity:** sab ya kuch nahi. (Asli: failed transfer ke baad (1,100), (2,50).)`,
    `**C, Consistency:** transaction database ko ek valid halat se doosri valid halat me le jaye: constraints (PK, FK, CHECK) nibhe. (Asli: CHECK bal>=0 ne debit roka.)`,
    `**C ki sachchai:** constraints DB nibhata, par "total paise barabar" jaise business niyam tumhare code/constraint par. Consistency akeli DB ki zimmedari nahi.`,
    `**I, Isolation:** chalti transactions ek doosre ko adhoora data na dikhayein. (Asli: Postgres me uncommitted 999 kisi level par nahi dikha.)`,
    `**D, Durability:** commit ke baad crash par bhi data rahe. Kaise: WAL (write-ahead log) disk par fsync.`,
    `**Mera durability test (asli):** committed row, ek uncommitted INSERT, ek prepared transaction. pg_ctl -m immediate stop (clean shutdown nahi). Restart: committed hai, uncommitted gayab, prepared abhi pending.`,
    `**Recovery log (asli):** Postgres log me redo done aaya: WAL se dobara chalaya.`,
    `**Durability ki seema:** mera VM ek chhota disk hai; asli power-cut ya disk lie (fsync off) maine nahi chalaya. fsync off karne par durability nahi (theory, maine test nahi kiya).`,
    `**Sabhi database ACID nahi:** kai NoSQL sirf ek document tak atomic (theory, agle chapters me). **Verify karo.**`,
    `**Yaad rakhne ka tarika:** A = sab ya kuch nahi, C = niyam, I = alag, D = pakka.`
  ],
  code:{demo:false, src:`# My Postgres tests
A: failed transfer -> balances unchanged
C: CHECK (bal>=0) rejected the debit
I: other connection did not see uncommitted bal=999 (all four levels)
D: pg_ctl -m immediate stop -> after restart: committed row present, uncommitted row gone`, note:NOTE},
  mistakes:[
    `**Consistency ko poori tarah DB par chhod dena.** Business niyam tumhe likhne.`,
    `**ACID ko har database ki guarantee maan lena.** Kai systems alag.`],
  quiz:[
    {q:`Mere crash test me kaunsa data bacha?`, a:`**Committed row; uncommitted gayab (prepared transaction pending rahi).**`},
    {q:`Durability kis cheez se milti?`, a:`**WAL (write-ahead log) disk par likhkar.**`}],
  recap:`Registry analogy, A, C, C ki sachchai, I, D, durability test, recovery log, seema, NoSQL, yaad.`,
  can:[`ACID ke chaaron hisse udaharan se bata sakte ho.`, `Durability ka tareeka (WAL) bata sakte ho.`]},

{ i:2, icon:'history', title:'Transaction states and schedules — serial, concurrent',
  hook:`Transaction ki kuch avasthayein hoti hain aur kai transactions ke operations ka kram schedule kehlata. **Maine schedules ko likhne ka chhota format (r1(A) w1(A) c1) banaya aur apne Python checker se jaancha: serial schedule (T1 poora phir T2) serializable aur cascadeless; ek interleaved schedule (T1 ke write ke baad T2 ka read) bhi serializable, par r1(A) r2(A) w1(A) w2(A) (lost-update shape) nahi.**`,
  points:[
    `**Analogy:** do cashier ek hi register me: ya ek-ek karke (serial) ya beech me mixing (concurrent): mixing me galti ka khatra.`,
    `**States:** Active (chal rahi) -> Partially committed (aakhri statement) -> Committed. Failed -> Aborted (rollback) -> restart/kill.`,
    `**Schedule:** kai transactions ke read/write operations ka ek kram. Notation: r1(A) = T1 ne A padha, w2(A) = T2 ne A likha, c1 = commit.`,
    `**Serial schedule:** ek transaction poori hone ke baad doosri. Hamesha sahi par dheema (concurrency nahi).`,
    `**Concurrent schedule:** operations mile hue. Tez par sahi tabhi jab serial jaisa asar de.`,
    `**Mera test (asli, toy checker):** r1(A) w1(A) c1 r2(A) w2(A) c2: serial, conflict-serializable, recoverable, cascadeless.`,
    `**Mera test (asli):** r1(A) w1(A) r2(A) r1(B) w2(A) w1(B): interleaved par precedence edge sirf T1->T2: serializable.`,
    `**Mera test (asli):** r1(A) r2(A) w1(A) w2(A): edges T1->T2 aur T2->T1 (cycle): serializable nahi (lost update shape).`,
    `**Conflict:** do operations ek hi item par, alag transactions, kam se kam ek write (R-W, W-R, W-W). Conflict hi order ka matlab banate.`,
    `**Kitne schedules:** n transactions ke operations ke mil-jul kai tareeke (bahut zyada); isliye DBMS locks/versions se unhe sahi tak seemit karta.`,
    `**Seema:** mera checker toy hai (do-teen transactions, ek-do items); asli DBMS schedule ko isi tarah check nahi karta, wo locks/snapshots/SSI use karta. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Python schedule checker
r1(A) w1(A) c1 r2(A) w2(A) c2 : edges (1,2) conflict-serializable True, recoverable True, cascadeless True
r1(A) w1(A) r2(A) r1(B) w2(A) w1(B) : edges (1,2) -> serializable, order T1,T2
r1(A) r2(A) w1(A) w2(A) : edges (1,2),(2,1) -> NOT serializable`, note:NOTE},
  mistakes:[
    `**Concurrent schedule ko hamesha galat samajhna.** Serial jaisa asar de to sahi.`,
    `**Conflict sirf write-write samajhna.** R-W aur W-R bhi.`],
  quiz:[
    {q:`Mere r1(A) r2(A) w1(A) w2(A) me kya dikkat?`, a:`**Precedence graph me cycle (T1->T2 aur T2->T1): serializable nahi.**`},
    {q:`Conflict kab banta?`, a:`**Ek hi item, alag transactions, kam se kam ek write.**`}],
  recap:`Cashier analogy, states, schedule, serial, concurrent, mere teen tests, conflict, ginti, seema.`,
  can:[`Schedule ko r/w notation me likh sakte ho.`, `Conflict pehchan sakte ho.`]},

{ i:3, icon:'warn', title:'Concurrency problems — dirty read, non-repeatable read, phantom read, lost update',
  hook:`Jab transactions saath chalti to chaar classic dikkatein. **Mere asli tests: Lost update: dono ne balance 100 padha, +10 aur +20 likha: final 120 (sahi 130). UPDATE bal=bal+x se 130. Postgres me dirty read kabhi nahi dikha (A ne bal 100 dekha jabki B ne uncommitted 999 likha). Asli dirty read maine sqlite ke read_uncommitted se dikhaya: reader ne 999 dekha, writer ke rollback ke baad 1.**`,
  points:[
    `**Analogy:** do log ek hi Excel sheet par: ek ka adhoora likha dusra padh le (dirty), ya padhte-padhte sheet badal jaye (non-repeatable).`,
    `**Dirty read:** doosri transaction ka uncommitted data padhna. **Mera sqlite (asli):** shared cache me PRAGMA read_uncommitted=1: reader ne 999 dekha; writer ne rollback kiya, phir 1. Default reader ko "database table is locked" mila.`,
    `**Postgres me dirty read (asli):** chaaron isolation levels par A ne 100 dekha: Postgres dirty read allow hi nahi karta.`,
    `**Non-repeatable read:** ek hi row do baar padhi, beech me doosre ne commit kiya, alag value. (Asli, READ COMMITTED: 10 phir 11.)`,
    `**Phantom read:** ek hi shart ki query do baar, beech me naya row insert/commit hua, ginti badli. (Asli, READ COMMITTED: count 3 phir 4.)`,
    `**Lost update:** do transactions padhkar likhti, ek ka likha doosra mita deta. (Asli: 100 + 10 aur +20 = 120, sahi 130.)`,
    `**Lost update ka ilaaj 1 (asli):** UPDATE bal = bal + x: DB khud padhkar badhata: 130.`,
    `**Ilaaj 2 (asli):** SELECT ... FOR UPDATE: 8 threads x 50 read-modify-write: plain read se 57 (expected 400), FOR UPDATE se 400 (0.20 s vs 0.26 s).`,
    `**Ilaaj 3 (asli):** REPEATABLE READ me doosri transaction ko "could not serialize access due to concurrent update" mila; retry karna padega. Final 110 (ek hi update jeeta).`,
    `**Write skew (asli, aage ke page me):** ek aur dikkat jo chaar me nahi ginti.`,
    `**Seema:** do connections ek script me step-by-step (deterministic), asli parallel load nahi; "lost update" ko kuch kitabein alag ginati. **Verify karo.**`
  ],
  code:{demo:false, src:`# My tests
sqlite (shared cache, read_uncommitted=1): reader saw 999 (uncommitted), after rollback 1
Postgres dirty read: A saw 100 while B had uncommitted 999 (all four levels)
READ COMMITTED: non-repeatable 10 -> 11 ; phantom count 3 -> 4
lost update (read in app): 100 +10 +20 -> 120 | UPDATE bal=bal+x -> 130
REPEATABLE READ rmw: B failed could not serialize access due to concurrent update, final 110
8 threads x 50 increments: plain read 57, FOR UPDATE 400`, note:NOTE},
  mistakes:[
    `**Read-modify-write app me karna.** Mere test me 130 ki jagah 120.`,
    `**Sochna ki Postgres me phantom aur dirty dono hamesha aate.** Dirty kabhi nahi, phantom REPEATABLE READ par nahi.`],
  quiz:[
    {q:`Mere lost update test me final kitna aur kyun?`, a:`**120 (sahi 130): dono ne 100 padha, doosre ka write pehle ka mita diya.**`},
    {q:`Phantom read kya?`, a:`**Ek hi shart ki query me beech me naya row aane se ginti badalna (mera 3 se 4).**`}],
  recap:`Excel analogy, dirty, Postgres dirty, non-repeatable, phantom, lost update, teen ilaaj, write skew, seema.`,
  can:[`Chaaron concurrency problems udaharan se bata sakte ho.`, `Lost update ke teen ilaaj bata sakte ho.`]},

{ i:4, icon:'layers', title:'Isolation levels — read uncommitted, read committed, repeatable read, serializable',
  hook:`Isolation level tay karta ki transaction doosron ka kitna dekhegi. **Maine chaaron levels par Postgres me dirty/non-repeatable/phantom test kiye: READ UNCOMMITTED aur READ COMMITTED: dirty nahi, non-repeatable (10->11) aur phantom (3->4) dono dikhe. REPEATABLE READ aur SERIALIZABLE: teeno nahi (10, 10 aur 3, 3). Write skew REPEATABLE READ par ho gaya (on duty 0), SERIALIZABLE par ek transaction ko serialization failure mila (on duty 1).**`,
  points:[
    `**Analogy:** photocopy ka daftar: kab ki copy do (abhi ki, shuru ke samay ki).`,
    `**SQL standard ke 4 level:** READ UNCOMMITTED (dirty ho sakta), READ COMMITTED (dirty nahi), REPEATABLE READ (non-repeatable nahi), SERIALIZABLE (phantom bhi nahi).`,
    `**Postgres 16 (asli table):** UNCOMMITTED: dirty No, non-rep Yes, phantom Yes. COMMITTED: No, Yes, Yes. REPEATABLE READ: No, No, No (!). SERIALIZABLE: No, No, No.`,
    `**Postgres ki khasiyat:** READ UNCOMMITTED asal me READ COMMITTED jaisa; REPEATABLE READ snapshot isolation hai isliye phantom bhi nahi. Ye Postgres ka vyavahar hai, standard ka kam se kam.`,
    `**Snapshot:** REPEATABLE READ me transaction ka pehla query jab chala tab ka database dikhta, baad ke commits nahi.`,
    `**Write skew (asli):** niyam "kam se kam ek doctor on duty". Dono ne dekha 2 on duty, ek ne Asha, doosre ne Ravi ko off kiya. REPEATABLE READ: dono commit, on duty 0. SERIALIZABLE: B ko "could not serialize access due to read/write dependencies", on duty 1.`,
    `**SERIALIZABLE ka daam:** transaction fail ho sakti, **retry loop** likhna padega.`,
    `**Kaun sa level kab:** default zyadatar me READ COMMITTED (Postgres me bhi); paise/niyam wale logic me FOR UPDATE ya SERIALIZABLE + retry.`,
    `**Doosre DB (theory):** MySQL InnoDB ka default REPEATABLE READ, locks (gap locks) se alag tareeke se; SQL Server snapshot alag. Maine ye chalaye nahi. **Verify karo.**`,
    `**Performance:** maine level badalne ka throughput nahi naapa; sirf correctness tests.`,
    `**Rule:** pehle sochho kaunsi anomaly tumhare app ko tod sakti, phir sabse kam level jo use rokta.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 results (dirty / non-repeatable / phantom seen?)
READ UNCOMMITTED : no / yes (10->11) / yes (3->4)
READ COMMITTED   : no / yes / yes
REPEATABLE READ  : no / no (10,10) / no (3,3)
SERIALIZABLE     : no / no / no
write skew: REPEATABLE READ both committed (0 on duty); SERIALIZABLE one failed (1 on duty)`, note:NOTE},
  mistakes:[
    `**Standard ki table ko har DB par maan lena.** Mere Postgres me REPEATABLE READ me phantom nahi.`,
    `**SERIALIZABLE lagakar retry na likhna.** Mere test me ek transaction fail hui.`],
  quiz:[
    {q:`Mere test me write skew kis level par ho gaya?`, a:`**REPEATABLE READ (on duty 0); SERIALIZABLE par roka gaya.**`},
    {q:`Postgres me READ UNCOMMITTED kaisa?`, a:`**READ COMMITTED jaisa (dirty read nahi).**`}],
  recap:`Daftar analogy, 4 level, Postgres table, Postgres khasiyat, snapshot, write skew, SERIALIZABLE daam, kab, doosre DB, performance, rule.`,
  can:[`Chaaron levels aur unki rokthaam bata sakte ho.`, `Write skew ka udaharan de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
