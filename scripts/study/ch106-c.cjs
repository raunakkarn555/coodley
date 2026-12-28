// Stage 7.3 · Chapter c7-3-3 Concurrency Control & Recovery · topics 8-11
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster postgres user se, WAL archiving cp se, pg_basebackup, pg_verifybackup, restore point, recovery.signal, psycopg 3.3.9): base backup (1.33 s, verify pass), uske baad 500 rows, restore point before_oops, phir galat DELETE (1500 se 201 rows), WAL switch, naye data directory me restore aur recovery 1500 rows par ruki. Lost update practice: plain 120, FOR UPDATE 130, version column 110 (doosre ko retry chahiye). Mere bug/mixed: pehli restore koshish fail hui kyunki maine restore_command me %%f %%p likh diya (Python string me double percent), Postgres ne "could not locate required checkpoint record" diya; %f %p karke theek kiya; restore maine restore point (before_oops) se kiya, recovery_target_time se nahi; backup aur archive usi VM ke /tmp me the (asli backup alag machine/storage par hona chahiye). Maine pg_dump (logical backup), incremental backup, replica, WAL-G/pgBackRest, cloud snapshot nahi chalaye. Interview pages mera tareeka hain, naapi hui cheez nahi. Asli judge ya interviewer nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'package', title:'Backup and point-in-time recovery',
  hook:`Backup + WAL archive = kisi bhi pichhle samay par wapas jaana. **Maine Postgres me kiya: base backup 1.33 s (pg_verifybackup pass), uske baad 500 rows aur restore point before_oops, phir galti se DELETE (rows 1500 se 201) aur ek naya row. Naye data directory me base backup + archived WAL se restore point tak recovery: 1500 rows, galti wala delete nahi, naya row 9999 nahi. Mera apna bug: pehli koshish me restore_command me %%f likha, recovery fail.**`,
  points:[
    `**Analogy:** photo album (base backup) + roz ki diary (WAL): album ke baad ki diary padhte jao, jis din tak chahiye.`,
    `**Backup ke prakaar:** logical (pg_dump: SQL/data export) aur physical (files ki copy, pg_basebackup). Maine physical chalaya; pg_dump nahi.`,
    `**PITR ke 3 hisse:** (1) base backup (2) WAL archive (archive_command) (3) recovery me target tak WAL replay (restore_command + target).`,
    `**Setup (asli):** archive_mode=on, wal_level=replica, archive_command = cp %p /tmp/.../arch/%f. pg_basebackup -X none -c fast: 1.33 s. pg_verifybackup: backup successfully verified.`,
    `**Galti ka scene (asli):** 1000 rows + backup, phir 500 rows aur pg_create_restore_point before_oops (rows 1500). Phir DELETE id>200 aur row 9999: rows 201. pg_switch_wal se segment archive (archive me 18 files).`,
    `**Restore (asli):** base backup copy, naya data dir, recovery.signal + restore_command + recovery_target_name = before_oops, recovery_target_action = promote.`,
    `**Recovery log (asli):** starting point-in-time recovery to before_oops; restored log file ...10 aur ...11 from archive; recovery stopping at restore point before_oops; archive recovery complete.`,
    `**Natija (asli):** restored server: rows 1500, max id 1500, row 9999 nahi. Original server abhi bhi damaged (201 rows): restore alag jagah kiya.`,
    `**Mera bug (asli):** pehli baar restore_command me %%f %%p likha (Python string ki wajah se). Postgres ne FATAL: could not locate required checkpoint record; %f %p karke chala.`,
    `**Target ke tareeke (theory):** time, xid, LSN, restore point name. Maine sirf restore point (name) chalaya, time wala nahi.`,
    `**Jo nahi chalaya:** pg_dump/restore, incremental/differential backup, replica, WAL-G/pgBackRest, cloud snapshot. Aur asli backup alag machine par hona chahiye (mera usi VM me tha). **Restore test karte raho: bina test ka backup andaza hai.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 PITR
pg_basebackup -X none -c fast : 1.33 s ; pg_verifybackup : successfully verified
rows 1500 (restore point before_oops) -> DELETE id>200 + insert 9999 -> rows 201 ; 18 WAL files archived
restore: recovery.signal + restore_command 'cp .../arch/%f %p' + recovery_target_name before_oops
log: recovery stopping at restore point "before_oops" ; archive recovery complete
restored: rows 1500, row 9999 absent ; original (damaged): 201
first try with %%f %%p -> FATAL could not locate required checkpoint record (my typo)`, note:NOTE},
  mistakes:[
    `**Backup lena par restore kabhi test na karna.** Mere typo se restore pehli baar fail.`,
    `**Backup usi machine/disk par rakhna.** Disk gaya to dono gaye.`],
  quiz:[
    {q:`PITR ke liye kya kya chahiye?`, a:`**Base backup + WAL archive + recovery target.**`},
    {q:`Mere restore me kitne rows aur galti wala row?`, a:`**1500 rows; row 9999 nahi.**`}],
  recap:`Album analogy, logical vs physical, PITR hisse, setup, galti scene, restore, recovery log, natija, mera bug, target, jo nahi chalaya.`,
  can:[`PITR ke steps bata sakte ho.`, `Backup test karne ka mahatva samjha sakte ho.`]},

{ i:9, icon:'clipboard', title:'Practice: reproduce a lost update with two sessions and fix it with FOR UPDATE and with a version column',
  hook:`Practice: lost update dohrao aur do tareeke se theek karo. **Maine Postgres 16 me do connections se: balance 100, session A +10, session B +20 (sahi 130). Plain read-modify-write: 120. FOR UPDATE: 130 (B ruka). Version column: A ka update 1 row, B ka 0 rows, final 110, yani B ko retry karna hai (130 tak). Asli judge nahi chalaya.**`,
  points:[
    `**Table:** acct(id, bal, ver). Ek row (1, 100, 0). Do sessions A aur B.`,
    `**Step 1 (bug dohrao):** A aur B dono SELECT bal (100). A UPDATE bal=110 COMMIT. B UPDATE bal=120 COMMIT. **Mera natija: 120** (sahi 130).`,
    `**Fix 1: FOR UPDATE.** A: SELECT bal ... FOR UPDATE (100). B ka SELECT ... FOR UPDATE ruka. A +10 commit. B ko ab 110 mila, +20, commit. **Mera natija: 130.**`,
    `**Fix 2: version column.** Dono ne (bal 100, ver 0) padha. A: UPDATE ... SET bal=110, ver=ver+1 WHERE id=1 AND ver=0: 1 row. B: wahi shart: **0 rows**. **Mera natija: final 110** aur B ko retry chahiye.`,
    `**Retry likhna:** B ko dobara SELECT (110, ver 1), +20, UPDATE WHERE ver=1: 130. Maine retry loop nahi chalaya; seedha logic hai.`,
    `**Fix 3 (bonus):** UPDATE bal = bal + x ek statement me: 130 (pichhle chapter me chalaya).`,
    `**Kab kaunsa:** FOR UPDATE: conflict zyada, chhoti transaction. Version: user form khol ke der me save kare, ya lock nahi rakh sakte.`,
    `**Jaanch:** final balance, aur version wale me rowcount.`,
    `**Mera interleaving (asli):** ek hi script me do connections, step-by-step (FOR UPDATE wale case me thread se B). Asli psql terminal nahi.`,
    `**Seema:** Postgres 16.15, ek row, do sessions. Zyada sessions me retry ki aandhi aa sakti.`,
    `**Verify karo:** apne DB aur isolation level par: REPEATABLE READ me Postgres khud could not serialize access error deta.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, balance 100, A adds 10, B adds 20 (correct 130)
plain read-modify-write       : final 120
SELECT ... FOR UPDATE         : final 130 (B waited)
version column (WHERE ver=?)  : A rows updated 1, B rows updated 0 -> final 110 (B must retry)`, note:NOTE},
  mistakes:[
    `**Version column me rowcount check na karna.** Chupchap update kho jata.`,
    `**Retry bhool jana.** Conflict ke baad kaam adhoora.`],
  quiz:[
    {q:`Mere version column test me B ka update kitni rows par laga?`, a:`**0 rows: ver badal chuka tha, retry chahiye.**`},
    {q:`FOR UPDATE se final kitna?`, a:`**130.**`}],
  recap:`Table, bug dohrao, FOR UPDATE, version column, retry, bonus, kab, jaanch, interleaving, seema, verify.`,
  can:[`Lost update dohra sakte ho.`, `Do tareeke se theek kar sakte ho.`]},

{ i:10, icon:'help', title:'Interview: How does MVCC work and what are its trade-offs?',
  hook:`Interview jawab: MVCC me update nayi version banata, har transaction apne snapshot ke versions dekhti. **Ye mera tareeka hai, naapi hui cheez nahi. Mere Postgres 16 numbers: UPDATE ke baad ctid (0,1) se (0,2); REPEATABLE READ reader ne 11 hi dekha jab writer 12 commit kar chuka tha; 100,000 rows 3 baar UPDATE karne par 3544 kB se 14 MB; purani transaction ne VACUUM ko rokha (dead 300,000).**`,
  points:[
    `**Ek line:** MVCC = har row ke kai versions; padhne wale apne snapshot ka dekhte, to readers writers ko nahi rokte.`,
    `**Kaise (Postgres):** xmin/xmax har version par; snapshot me dekha kaun transactions committed the; visible version chuno.`,
    `**Mera numbers 1:** UPDATE ke baad ctid (0,2), page me purana (xmax 761) aur naya (xmin 761).`,
    `**Mera numbers 2:** REPEATABLE READ reader: 11, 11, phir 12 (transaction ke baad).`,
    `**Fayde:** padhna bina lock; consistent snapshot; kam contention.`,
    `**Trade-offs:** bloat (mera 3544 kB se 14 MB), VACUUM ki zimmedari, lambi transaction purane versions rokti (mera 17 MB, dead 300,000), write amplification.`,
    `**Writer-writer:** phir bhi rukte (row lock); lost update/write skew ke liye alag upay (FOR UPDATE, SERIALIZABLE).`,
    `**Doosre DB:** InnoDB undo log me purane versions; kuch DB me purane version alag jagah. Maine nahi chalaye (theory).`,
    `**Follow-up: VACUUM kya?** dead versions ko reuse ke liye saaf; file chhoti nahi (mera 14 MB wahi); VACUUM FULL chhota karta par table lock.`,
    `**Follow-up: MVCC serializable deta?** snapshot isolation akela nahi (mera write skew REPEATABLE READ par hua), SSI chahiye.`,
    `**Honest:** ye Postgres ka vyavahar, ek VM; doosre DB ka tareeka alag.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 define: many versions per row, snapshot decides which is visible
2 my numbers: ctid (0,1)->(0,2); reader sees 11 while writer commits 12
3 trade-offs: bloat 3544 kB -> 14 MB, VACUUM, old transactions block cleanup (dead 300,000)
4 not magic: write skew still happened at REPEATABLE READ`, note:NOTE},
  mistakes:[
    `**MVCC ko "lock nahi hote" bolna.** Writer-writer lock hote.`,
    `**VACUUM ko file chhoti karne wala samajhna.** Space reuse ke liye.`],
  quiz:[
    {q:`MVCC ka sabse bada fayda?`, a:`**Readers writers ko nahi rokte (mera plain SELECT 0.0027 s me jawab).**`},
    {q:`Mere test me MVCC ka daam?`, a:`**Bloat: 3544 kB se 14 MB, aur VACUUM chahiye.**`}],
  recap:`Ek line, kaise, numbers, fayde, trade-offs, writer-writer, doosre DB, VACUUM, serializable, honest.`,
  can:[`MVCC aur uske trade-offs samjha sakte ho.`, `VACUUM ka kaam bata sakte ho.`]},

{ i:11, icon:'target', title:'Interview: Optimistic vs pessimistic locking — which would you use for a ticket-booking app?',
  hook:`Interview jawab: ticket booking me conflict ka daam paisa/vishwas hai; mera tareeka: seat-level atomic update ya FOR UPDATE, aur seat hold ka alag state. **Ye mera tareeka hai, naapi hui cheez nahi. Mere test (100 seats, 20 threads): bina protection 13 double-book; FOR UPDATE 0 double; version column 0 double par 14 conflict jinhe retry chahiye.**`,
  points:[
    `**Sawal ka jawab shuru me:** seat booking me conflict kam par galti mehengi; mera jawab: **seat row par conditional update ya FOR UPDATE** + hold timer.`,
    `**Pessimistic (mera test):** FOR UPDATE: 87 ok, 0 double. Simple aur sahi; chhoti transaction me.`,
    `**Optimistic (mera test):** version column: 87 ok, 0 double, 14 conflict. Conflict par user ko "seat le li gayi" ya retry.`,
    `**Seat hold ka sawal:** user payment me 10 minute leta: DB lock itni der nahi. **Hold** state (owner, expires_at), phir payment, phir confirm.`,
    `**Kab optimistic:** kam conflict (alag seats), user ke sochne ka time, read-heavy.`,
    `**Kab pessimistic:** hot seat/inventory (flash sale), conflict zyada, retry ka mehnga hona.`,
    `**Ek statement ka tareeka (theory):** UPDATE seat SET owner=? WHERE id=? AND owner IS NULL: rowcount 1 to mili. Maine isko alag se nahi chalaya; version wale test ke jaisa hai.`,
    `**Follow-up: popular show me hazaron ek saath?** queue/rate limit, SKIP LOCKED (theory), seats ke liye hold, retry backoff.`,
    `**Follow-up: double booking kaise test karoge?** concurrency test (mera 20 threads), constraint (UNIQUE seat_id in booking).`,
    `**Mat bolo:** "optimistic hamesha tez". Naapo; mera 0.09 s vs 0.11 s farak bahut chhota tha (andaza).`,
    `**Honest:** ye mera tareeka; ek VM, chhota load; asli bheed me conflict rate alag.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
my test, 100 seats, 20 threads x 10 tries (Postgres 16.15):
  no protection : 13 double-booked
  FOR UPDATE    : 0 double, 0.11 s
  version column: 0 double, 14 conflicts (need retry), 0.09 s
design: seat hold (owner, expires_at) -> payment -> confirm ; UNIQUE (show, seat) as last safety net`, note:NOTE},
  mistakes:[
    `**Payment ke dauran DB lock rakhna.** Hold state use karo.`,
    `**Sirf application check par bharosa.** DB constraint aakhri suraksha.`],
  quiz:[
    {q:`Mere test me bina protection kitne double-book hue?`, a:`**13 (100 claim, 87 seats).**`},
    {q:`Seat hold kyun?`, a:`**Payment me der lagti; DB lock itni der nahi rakh sakte.**`}],
  recap:`Jawab shuru, pessimistic, optimistic, hold, kab optimistic, kab pessimistic, ek statement, follow-up, test, mat bolo, honest.`,
  can:[`Ticket booking ke liye locking ka tark de sakte ho.`, `Seat hold ka design samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
