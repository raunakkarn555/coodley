// Stage 7.3 · Chapter c7-3-3 Concurrency Control & Recovery · topics 4-7
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster, psycopg 3.3.9, pageinspect extension, pg_waldump, pg_controldata): MVCC xmin/xmax/ctid aur page ke sabhi tuple versions, snapshot (REPEATABLE READ) me purana version, bloat (100,000 rows, har row 3 baar UPDATE) aur VACUUM / VACUUM FULL, purani transaction ka VACUUM rokna; optimistic (version column) vs pessimistic (FOR UPDATE) 20 threads ticket booking; WAL bytes, synchronous_commit on/off, CHECKPOINT, pg_waldump record types; crash (immediate stop) ke baad redo, apna toy ARIES-jaisa redo+undo. Mere bug/mixed: optimistic test me conflict par maine retry nahi lagaya (sirf ginti); WAL numbers ek VM disk par, andaza; stat ka dead-tuple count (299935) approximate counter hai; Postgres me undo pass nahi hota (MVCC), isliye mera toy ARIES-jaisa hai, asli ARIES (CLR, LSN, dirty page table) nahi. MySQL/InnoDB undo log, Oracle, SQL Server maine nahi chalaye. Asli judge nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'copy', title:'MVCC — multi-version concurrency control',
  hook:`MVCC me update purani row ko badalta nahi, nayi version banata; padhne wale apne snapshot ka version dekhte. **Maine Postgres me dekha: UPDATE ke baad ctid (0,1) se (0,2) ho gaya; pageinspect ne ek page me dono versions dikhaye (purane ka xmax 761). REPEATABLE READ reader ko writer ke commit ke baad bhi purana 11 dikha, transaction khatam hone par 12. Bloat: 100,000 rows ko 3 baar UPDATE karne par table 3544 kB se 14 MB; VACUUM ne chhota nahi kiya; VACUUM FULL ne 3544 kB.**`,
  points:[
    `**Analogy:** Google Doc ka version history: likhne wala naya version banata, padhne wale apne samay ka dekhte.`,
    `**Idea:** readers writers ko nahi rokte, writers readers ko nahi rokte. Bas writer-writer rukte.`,
    `**Postgres me (asli):** har row version me xmin (kisne banaya) aur xmax (kisne hataya/badla). UPDATE = purane ka xmax set + nayi row.`,
    `**Mera test (asli):** pehle ctid (0,1) xmin 760; UPDATE ke baad ctid (0,2) xmin 761.`,
    `**pageinspect (asli):** heap page me do tuples: (lp 1, xmin 760, xmax 761, t_ctid (0,2)) aur (lp 2, xmin 761, xmax 0).`,
    `**Snapshot (asli):** REPEATABLE READ reader ne 11 dekha; writer ne 12 commit kiya; reader ko phir bhi 11; transaction khatam hone ke baad 12.`,
    `**Bloat (asli):** 100,000 rows: 3544 kB. 3 baar UPDATE sabhi rows: 14 MB (dead tuples stat 299,935, approximate). VACUUM: size 14 MB wahi (jagah dobara use ke liye). 3 aur UPDATE: phir bhi 14 MB. VACUUM FULL: 3544 kB.`,
    `**Purani transaction ka asar (asli):** ek purana snapshot khula rakha to VACUUM purane versions saaf nahi kar paya: size 17 MB, dead tuples 300,000. Transaction khatam + VACUUM: dead 0.`,
    `**Fayde:** padhna bina lock; consistent snapshot; kam blocking.`,
    `**Nuksan:** bloat, VACUUM ka kaam, lambi transaction ka bojh, write amplification (index bhi).`,
    `**Doosre DB (theory):** InnoDB purane version undo log me rakhta; Oracle bhi undo; Postgres heap me. Maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15
before UPDATE: ctid (0,1) xmin 760 ; after: ctid (0,2) xmin 761
heap page: (lp1 xmin 760 xmax 761 ctid (0,2)) (lp2 xmin 761 xmax 0)
REPEATABLE READ reader: 11 -> (writer commits 12) -> 11 -> after tx ends 12
100,000 rows: 3544 kB -> 3x UPDATE all: 14 MB -> VACUUM 14 MB -> 3x UPDATE 14 MB -> VACUUM FULL 3544 kB
old snapshot open + updates + VACUUM: 17 MB, dead 300000 ; after it ends + VACUUM: dead 0`, note:NOTE},
  mistakes:[
    `**UPDATE ko jagah par badalna samajhna.** Naya version banta.`,
    `**Lambi transaction khuli chhodna.** Mere test me VACUUM saaf nahi kar paya.`],
  quiz:[
    {q:`Mere test me UPDATE ke baad ctid kya hua?`, a:`**(0,1) se (0,2): nayi physical version.**`},
    {q:`Purani transaction khuli ho to VACUUM ka kya hota?`, a:`**Purane versions nahi hat paate (mere test me dead 300000, size 17 MB).**`}],
  recap:`Version history analogy, idea, xmin/xmax, ctid test, pageinspect, snapshot, bloat, purani transaction, fayde, nuksan, doosre DB.`,
  can:[`MVCC kaise kaam karta samjha sakte ho.`, `Bloat aur VACUUM ka sambandh bata sakte ho.`]},

{ i:5, icon:'toggle', title:'Optimistic vs pessimistic locking, SELECT FOR UPDATE',
  hook:`Pessimistic: pehle lock, phir kaam. Optimistic: bina lock kaam, likhte samay jaancho ki kisi ne badla to nahi. **Mera test: 100 seats, 20 threads x 10 koshish. Bina protection (check-then-update): 100 booking "ok", par seats owned 87 yani 13 overwrite (double-book). FOR UPDATE: 87 ok, 0 double. Version column: 87 ok, 0 double, 14 conflict (maine retry nahi lagaya).**`,
  points:[
    `**Analogy:** pessimistic: shaadi hall pehle se booking amount deke lock. Optimistic: bina advance ke plan, aakhir me dekho kisi ne le liya to nahi.`,
    `**Pessimistic:** SELECT ... FOR UPDATE row lock leta jab tak commit; doosre ko rukna.`,
    `**Optimistic:** table me version column; UPDATE ... WHERE id=? AND version=? ; rowcount 0 mile to conflict: dobara padho aur retry.`,
    `**Blind check-then-update (asli):** 100 booking ok, 87 seats owned: 13 double-booked (race).`,
    `**FOR UPDATE (asli):** ok 87, taken 113, double 0, 0.11 s.`,
    `**Optimistic (asli):** ok 87, taken 99, conflict 14, double 0, 0.09 s. Conflict wale 14 ko maine retry nahi kiya: asli app me karna padega.`,
    `**Do session lost update (asli):** plain: 120; FOR UPDATE: 130 (dusra ruka); version column: pehla update 1 row, doosra 0 rows, final 110 (doosre ko retry karke 130 hona tha).`,
    `**Kab pessimistic:** conflict zyada, galti mehengi (paise, seat), lock ka daam sahi.`,
    `**Kab optimistic:** conflict kam, user sochta bahut (form khulne se save tak, lock nahi rakh sakte), read-heavy.`,
    `**Variants (theory):** SELECT FOR UPDATE SKIP LOCKED (queue workers), NOWAIT (turant fail). Maine inhe nahi chalaya.`,
    `**Seema:** localhost, 20 threads, chhota load; timing andaza; asli bheed me conflict rate alag.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, 100 seats, 20 threads x 10 tries
blind check-then-update : ok 100, seats owned 87 -> 13 overwritten (double-booked)
FOR UPDATE (pessimistic): ok 87, double 0, 0.11 s
version column (optim.) : ok 87, conflict 14 (no retry written), double 0, 0.09 s
two-session lost update : plain 120 | FOR UPDATE 130 | version column 110 (second update 0 rows -> must retry)`, note:NOTE},
  mistakes:[
    `**Optimistic me rowcount 0 ko ignore karna.** Wo conflict hai: retry/error do.`,
    `**Pessimistic lock ko user ke sochne tak rakhna.** Lock bahut der rukega.`],
  quiz:[
    {q:`Mere blind booking test me kya hua?`, a:`**100 ok par 87 seats: 13 double-book (race).**`},
    {q:`Optimistic me conflict kaise pata?`, a:`**UPDATE ... WHERE version=? ka rowcount 0.**`}],
  recap:`Hall analogy, pessimistic, optimistic, blind test, FOR UPDATE, optimistic test, lost update, kab, kab, variants, seema.`,
  can:[`Optimistic aur pessimistic ka fark bata sakte ho.`, `Version column se conflict pakad sakte ho.`]},

{ i:6, icon:'scroll', title:'Write-ahead logging (WAL) and checkpoints',
  hook:`WAL: data page badalne se pehle badlav ka record log me, log pehle disk par. **Mera test (Postgres 16): 10,000 rows (~1 MB data) dalne par 2,299,112 bytes WAL. 1000 alag commit: synchronous_commit=on 0.353 s (353 us per commit) vs off 0.077 s; 1000 insert ek hi transaction me 0.069 s. CHECKPOINT 0.067 s. Ek single-row UPDATE ne ~15,864 bytes WAL likha (full-page write ke saath).**`,
  points:[
    `**Analogy:** dukaandar pehle bahi-khata me likhta, phir saman tijori me rakhta. Bijli gayi to bahi se dobara bana lo.`,
    `**Niyam:** log record pehle durable, phir data page. COMMIT tab maana jab uska log record disk par (flush).`,
    `**Faida:** data pages baad me (lazy) likh sakte; log sequential likhna sasta; crash par redo.`,
    `**WAL ka size (asli):** 10,000 rows x ~100 B = ~1 MB data, WAL 2,299,112 bytes (heap + index + transaction records).`,
    `**Commit ka daam (asli):** synchronous_commit=on: 1000 alag commit 0.353 s (353 us har); off: 0.077 s (77 us). **Ek hi transaction me 1000 insert: 0.069 s.** Fsync har commit par.`,
    `**Safety ka sauda:** synchronous_commit=off me crash par aakhri kuch commit kho sakte (data corrupt nahi). Maine kho jaana naapa nahi, theory.`,
    `**Checkpoint:** sabhi dirty pages disk par likhkar log me nishani; recovery wahin se shuru. Mera CHECKPOINT 0.067 s; pg_controldata me latest checkpoint aur REDO location dikhi.`,
    `**pg_waldump (asli):** ek UPDATE ke records: Heap LOCK xmax, Heap UPDATE, Btree INSERT_LEAF (FPW), Transaction COMMIT.`,
    `**Full-page write (asli):** checkpoint ke baad pehli baar page chhune par poora page (8 KB) log: ek row UPDATE ne ~15,864 bytes WAL likha (heap aur index dono FPW). Baad ke chhote badlav chhote.`,
    `**Fayde aur sauda:** durability + tez commit; par WAL ka disk aur bandwidth, checkpoint ke time I/O spike.`,
    `**Seema:** VM disk, ek machine, andaza; asli SSD/NVMe, replica, synchronous_standby nahi chalaye.`
  ],
  code:{demo:false, src:`# My Postgres 16.15
10,000 rows x ~100 B  -> WAL 2,299,112 bytes
1000 autocommit inserts: synchronous_commit=on 0.353 s (353 us) | off 0.077 s (77 us)
1000 inserts in one transaction: 0.069 s ; CHECKPOINT: 0.067 s
pg_waldump one UPDATE: Heap LOCK, Heap UPDATE, Btree INSERT_LEAF (FPW), Transaction COMMIT ; ~15,864 bytes`, note:NOTE},
  mistakes:[
    `**Har row par alag commit.** Mere test me 5 guna dheema (0.353 s vs 0.069 s).`,
    `**synchronous_commit=off ko bina soche lagana.** Crash par aakhri commits ja sakte.`],
  quiz:[
    {q:`WAL ka pehla niyam?`, a:`**Data page se pehle log record disk par.**`},
    {q:`Mere test me ek-ek commit vs ek transaction ka fark?`, a:`**0.353 s vs 0.069 s (1000 inserts).**`}],
  recap:`Bahi analogy, niyam, faida, WAL size, commit daam, safety sauda, checkpoint, waldump, full-page write, fayde sauda, seema.`,
  can:[`WAL ka niyam aur fayda bata sakte ho.`, `Checkpoint ka kaam samjha sakte ho.`]},

{ i:7, icon:'history', title:'Recovery — undo, redo, ARIES overview',
  hook:`Crash ke baad DB ko sahi halat me lana: committed ko redo, uncommitted ko undo. **Mera test: 50,000 committed rows aur 50,000 uncommitted, phir immediate stop. Restart aur recovery 0.32 s; log: "redo starts at 0/12066BB8, redo done at 0/129EBF70" (~9.98 MB WAL replay). Baad me sirf 50,000 committed dikhe. Postgres me undo pass nahi hota (MVCC me uncommitted row invisible). Apna toy ARIES-jaisa: redo sab, undo losers: {A:30, B:7, C:2} se {A:20, B:5, C:1}.**`,
  points:[
    `**Analogy:** school ki copy jali: bahi se sab dobara likho (redo), phir jo bachche ne pura nahi kiya wo mita do (undo).`,
    `**Redo:** committed badlav jo disk par nahi pahunche unhe log se dobara lagao. **Undo:** uncommitted badlav jo disk par pahunch gaye unhe wapas.`,
    `**ARIES (overview):** 3 pass: (1) Analysis (log padhkar dekho kaun dirty, kaun active) (2) Redo (repeat history: sab dohrao) (3) Undo (losers ko ulte kram me, CLR record likhkar).`,
    `**Steal / no-force:** uncommitted page disk par ja sakta (steal), committed page turant nahi (no-force): isliye redo aur undo dono chahiye.`,
    `**Mera crash test (asli):** 50,000 committed + 50,000 uncommitted (alag session, commit nahi), pg_ctl -m immediate stop.`,
    `**Restart (asli):** log: database system was not properly shut down; redo starts at 0/12066BB8; redo done at 0/129EBF70 (9,982,904 bytes); 0.05 s CPU, total restart 0.32 s.`,
    `**Natija (asli):** committed 50,000; uncommitted 0. Postgres me dobara undo nahi chalta: rows heap me hain par xmin uncommitted hone se kisi snapshot ko dikhti nahi (baad me VACUUM).`,
    `**Mera toy (asli):** log: T1 w A 10->20, T2 w B 5->7, T1 commit, T3 w C 1->2, T2 w A 20->30. Crash par disk A=10, B=7, C=2. Redo: {A:30, B:7, C:2}. Undo losers (T2, T3): {A:20, B:5, C:1}.`,
    `**Toy ki seema:** LSN, dirty page table, CLR, checkpoint, lock nahi: asli ARIES nahi, sirf redo-phir-undo ka idea.`,
    `**Doosre DB (theory):** InnoDB redo log + undo log, SQL Server bhi ARIES jaisa. Maine nahi chalaye. **Verify karo.**`,
    `**Recovery time:** kitna WAL checkpoint ke baad bana, utna redo: isliye checkpoint ki frequency aur crash recovery time ka sauda.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 crash test + toy
50,000 committed + 50,000 uncommitted rows, pg_ctl -m immediate stop
log: not properly shut down ; redo starts at 0/12066BB8 ; redo done at 0/129EBF70 (9,982,904 bytes) ; restart 0.32 s
after: committed 50000 , uncommitted none (no undo pass in Postgres)
toy ARIES-like: crash disk {A:10,B:7,C:2} -> REDO {A:30,B:7,C:2} -> UNDO losers T2,T3 {A:20,B:5,C:1}`, note:NOTE},
  mistakes:[
    `**Sirf redo se kaam chalana.** Disk par pahunche uncommitted ke liye undo (ya MVCC) chahiye.`,
    `**Toy ko asli ARIES maan lena.** Mera sirf idea hai.`],
  quiz:[
    {q:`Steal aur no-force ka matlab?`, a:`**Uncommitted page disk par ja sakta; committed page turant nahi: isliye undo aur redo dono.**`},
    {q:`Mere crash test me restart me kya hua?`, a:`**Redo 9.98 MB WAL, 0.32 s; sirf committed 50,000 dikhe.**`}],
  recap:`Copy analogy, redo, undo, ARIES teen pass, steal/no-force, crash test, restart, natija, toy, toy seema, doosre DB, recovery time.`,
  can:[`Redo aur undo ka fark bata sakte ho.`, `ARIES ke teen pass bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
