// Stage 3.1 · Chapter c3-1-3 · topics 6-8
module.exports = [
{ i:6, slug:'transactions-begin-commit-rollback-savepoint-isolation-levels', icon:'rotate', title:'Transactions — BEGIN, COMMIT, ROLLBACK, SAVEPOINT, isolation levels',
  hook:`Asha ke account se Ravi ko 300 bhejne hain: **pehle 300 kaato, phir 300 jodo.** Beech me bijli gayi to? **Paise hawa me!** **Transaction** kehta hai: "**ya to dono kaam ho, ya koi nahi.**" Aur jab **do log ek saath** wahi paise chhoo rahe hon, **isolation level** tay karta ki **ek ko doosre ka aadha kaam dikhe ya nahi.** Interview ka sabse pasandida topic. Asli me **do alag sessions ek saath chalaye.**`,
  points:[
    `**ACID:** **A**tomic (**sab ya kuch nahi**), **C**onsistent (**niyam (constraints) na tootein**), **I**solated (**ek saath chalne wale ek dusre se bachein**), **D**urable (**commit ke baad bijli jaaye tab bhi data bacha**). **PostgreSQL har akela statement bhi transaction me** chalata (autocommit); **kai statement ko jodne ko** [[BEGIN ... COMMIT]].`,
    `**Basic:** [[begin; update acct set bal = bal - 300 where id = 1; update acct set bal = bal + 300 where id = 2; commit;]]. **Asli me beech me select:** Asha **700**, Ravi **800**; **ROLLBACK** ke baad **dono waapis 1000 aur 500.** **Commit tak badlav sirf is session ko dikhte.**`,
    `**Galti hui to transaction "toot" jaati (asli me):** [[update acct set bal = bal - 5000 ...]] **CHECK constraint tod gaya -> ERROR**, uske baad **koi bhi command: "ERROR: current transaction is aborted, commands ignored until end of transaction block."** **Phir [[commit]] likha to bhi asli me "ROLLBACK" chhapa**: **PostgreSQL chup-chaap rollback kar deta.** **Division by zero** jaisi error bhi **isi tarah transaction giraati.** **App me:** **error par rollback karo aur dobara (naye transaction me) koshish.**`,
    `**SAVEPOINT (chhota wapsi-bindu):** [[begin; update ... ; savepoint sp; update ... (fail); rollback to sp; update ...; commit;]]. **Asli me** Asha -100 (**rakha**), Ravi ka -9999 **fail**, [[rollback to sp]] se **sirf wo hissa wapas**, phir Ravi +100, **commit** -> **Asha 900, Ravi 600.** **Kaam:** **ek lambi transaction me kuch step "try" karke chhod dena**; ORMs ke **nested transaction** isi par.`,
    `**Isolation levels (4 naam, PostgreSQL me 3 asli):** **READ COMMITTED** (**default**, asli me dikha), **REPEATABLE READ**, **SERIALIZABLE.** (READ UNCOMMITTED maangne par **READ COMMITTED hi milta**; **verify karo**.) **Anomalies:** **dirty read** (**adhura commit na hua data dikhna**; **PostgreSQL me kabhi nahi**), **non-repeatable read** (**ek hi transaction me ek row do baar padhi, alag value**), **phantom** (**nayi rows aa gayin**), **write skew.**`,
    `**READ COMMITTED (asli me):** Session A transaction me Asha ka balance **1000** padha, **sleep**, B ne beech me **900** commit kiya, A ne **dobara padha: 900** (**non-repeatable read**). **Har statement ko apna naya snapshot.** **Fayda:** **kam takraav.** **Sawal:** **ek hi transaction me do query ka mel** chahiye to galat.`,
    `**REPEATABLE READ (asli me):** wahi experiment: A ne **1000, phir bhi 1000** (**transaction ka ek hi snapshot**). **Par jab A ne wahi row update karne ki koshish ki jo B ne badal di thi:** **ERROR: could not serialize access due to concurrent update.** **App ko retry** karna hota. **READ COMMITTED me wahi do updates** ([[set bal = bal - 50]] aur [[bal - 100]]) **ek doosre ka intezaar karke sahi jode: 1000 - 50 - 100 = 850** (asli me **850**) -> isliye **update me "bal = bal - x"** (**atomic**) likhna, **app me padh ke ghataana nahi.**`,
    `**SERIALIZABLE aur write skew (asli me):** **Do doctors on-call, niyam "kam se kam ek on-call rahe"**. **Dono ne ek saath count dekha (2), dono ne apna naam hataya.** **REPEATABLE READ me dono commit ho gaye -> on-call 0!** (**asli me on_duty_left = 0**). **SERIALIZABLE me ek ko ERROR: could not serialize access due to read/write dependencies among transactions ... "The transaction might succeed if retried"**, **on_duty_left = 1.** **Serializable = "jaise ek ke baad ek chalte"**, **keemat: retry.**`,
    `**Kaun kab:** **zyadatar app: READ COMMITTED** + **atomic update/constraints/locks.** **Ek transaction me consistent report** (kai query ka mel) -> **REPEATABLE READ.** **Jatil niyam jo constraint se nahi likhe jaate** -> **SERIALIZABLE + retry loop.** **Chunav:** [[begin isolation level repeatable read]] ya [[set transaction isolation level ...]].`,
    `**Retry niyam:** **serialization failure (SQLSTATE 40001) aur deadlock (40P01)** par **poori transaction dobara chalao** (**verify karo** apne driver me code). **Retry me side-effect (email, payment) mat rakho; idempotent** (pichhla payments chapter).`,
    `**Lambi transaction ka nuksan:** **locks rokta**, **vacuum rokta (purani rows saaf nahi)**, **connection fansta.** **Transaction chhoti rakho**; **beech me network call (payment API, email) mat daalo.** **"idle in transaction"** (**BEGIN karke chhod dena**) ka khatra: [[idle_in_transaction_session_timeout]] (**asli me default 0 = band**, **production me lagao**, verify karo).`,
    `**Galtiyan:** (1) **Transaction bina rollback error par chhodna.** (2) **Padhkar app me ghataana (lost update)** ya atomic update. (3) **Transaction me network call.** (4) **Lambi transaction.** (5) **REPEATABLE/SERIALIZABLE ka retry na likhna.** (6) **Maan lena ki READ COMMITTED me ek transaction ke andar do select barabar** (**nahi**). (7) **Dirty read ka darr** (PostgreSQL me nahi). (8) **BEGIN ke baad COMMIT bhoolna** (idle in transaction).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). acct(id, name, bal check (bal >= 0))
begin; update acct set bal = bal - 300 where id = 1; update acct set bal = bal + 300 where id = 2;
select * from acct;   -- Asha 700, Ravi 800 ;  rollback -> 1000, 500

begin; update acct set bal = bal - 5000 where id = 1;
--  ERROR: new row for relation "acct" violates check constraint "acct_bal_check"
select 1;   -- ERROR: current transaction is aborted, commands ignored until end of transaction block
commit;     -- (asli me "ROLLBACK" chhapa)

begin; update acct set bal = bal - 100 where id = 1; savepoint sp;
update acct set bal = bal - 9999 where id = 2;      -- ERROR (check)
rollback to sp; update acct set bal = bal + 100 where id = 2; commit;    -- Asha 900, Ravi 600

-- do session ek saath (asli me):
-- READ COMMITTED : A: 1000 -> (B 900 commit) -> A: 900
-- REPEATABLE READ: A: 1000 -> (B 900 commit) -> A: 1000 ;  A ne update kiya: ERROR: could not serialize access due to concurrent update
-- READ COMMITTED, do "set bal = bal - x" : 1000 -50 -100 = 850
-- write skew (oncall doctors): REPEATABLE READ -> on_duty_left 0 ;
--   SERIALIZABLE -> ERROR: could not serialize access due to read/write dependencies among transactions ; on_duty_left 1
show transaction_isolation;                 -- read committed
show idle_in_transaction_session_timeout;   -- 0`, note:`Do-session wale experiments asli PostgreSQL 16.15 par chale (do psql background me, beech me pg_sleep). READ UNCOMMITTED ka READ COMMITTED banna aur SQLSTATE codes (40001, 40P01) maine yahan nahi chalaye: verify karo.`},
  mistakes:[
    `**Padhkar app me ghataana aur wapas likhna.** Do request ek saath ho to ek ka badlav kho jaata; SET bal = bal - x jaisa atomic update likho.`,
    `**Serializable/Repeatable read ke retry ka code na likhna.** Ye levels conflict par error dete hain (asli me could not serialize access); poori transaction dobara chalani hoti hai.`],
  quiz:[
    {q:`READ COMMITTED aur REPEATABLE READ me fark?`, a:`READ COMMITTED me **har statement naya snapshot** (asli me A ne 1000 phir 900 dekha). REPEATABLE READ me **poori transaction ka ek snapshot** (1000, 1000), par conflict par serialization error.`},
    {q:`Write skew kya aur kaun sa level rokta?`, a:`Do transaction **alag rows badal ke ek saath niyam todte** (dono doctors chhutti par: on-call 0). Sirf **SERIALIZABLE** rokta (ek ko 40001-type error, retry).`}],
  recap:`ACID. begin/commit/rollback, error par transaction abort (commit bhi rollback). SAVEPOINT. READ COMMITTED (default) vs REPEATABLE READ vs SERIALIZABLE (write skew). Atomic update. Retry on serialization/deadlock. Chhoti transaction, idle in transaction timeout.`,
  can:[`Transaction aur SAVEPOINT se kaam ka hissa surakshit tarah sambhal sakte ho.`, `Isolation levels ke anomalies (non-repeatable, write skew) example se samjha sakte ho.`]},

{ i:7, slug:'locking-row-table-advisory-deadlocks-for-update-skip-locked', icon:'lock', title:'Locking — row-level, table-level, advisory locks, deadlocks, FOR UPDATE SKIP LOCKED',
  hook:`Do log **ek hi seat** book karna chahein, ya **ek hi job do worker utha lein**: **takraav.** Database **taala (lock)** lagata. **Row ka taala**, **poori table ka taala**, aur **apna banaya taala (advisory)**. Aur jab **do log ek dusre ke taale ka intezaar** karein, **deadlock.** Aur sabse kaam ki cheez: **FOR UPDATE SKIP LOCKED**, jisse **job queue** database me hi ban jaati. Sab asli me **kai sessions ek saath** chalakar dekha.`,
  points:[
    `**Row-level lock (khud lagta):** [[update]]/[[delete]] **us row par taala** lagate, **doosra jo wahi row badalna chahe wo intezaar** karta (commit tak). **SELECT kisi ko rokta nahi** (MVCC: **padhne wale likhne walon ko nahi rokte**). **Seedha:** [[select ... for update]] **padhte hi row ko "mere naam" kar deta** (**"main isey badalne wala hoon"**).`,
    `**Intezaar kaise na karein:** (1) [[for update nowait]] -> **turant error:** **asli me ERROR: could not obtain lock on row in relation "jobs".** (2) [[set lock_timeout = '500ms']] -> **itni der baad hi chhod do:** **ERROR: canceling statement due to lock timeout** (**CONTEXT: while locking tuple**). (3) **[[skip locked]]** -> **jo row locked ho use chhod ke aage badho.** **Production me lock_timeout aur statement_timeout lagao** (**verify karo** values).`,
    `**FOR UPDATE SKIP LOCKED (job queue ka dil):** [[select id from jobs where state = 'new' order by id limit 2 for update skip locked]]. **Asli me** jab ek session ne **row 1 lock** kar rakhi thi, **doosre ko id 2, 3 mile** (**1 chhodi**). **Teen workers ek saath:** **W1 ko 2,3; W2 ko 4,5; W3 ko 6** (**kisi ko doosre ki job nahi mili, koi intezaar nahi**). **Pura pattern:** **transaction kholo -> claim (skip locked) -> kaam -> state='done' -> commit.** **Worker mar gaya to transaction roll back, job wapas free.** **Fayda:** **BullMQ/Redis ke bina** chhoti queue. **Kami:** **bahut zyada throughput par Redis queue behtar** (verify karo).`,
    `**FOR UPDATE ke roop:** [[for update]] (**sabse tez, badalne wala**), [[for no key update]] (**FK wali rows par kam rokta**, aam update isi tarah leta), [[for share]] (**"mere dekhte tak mat badlo"**), [[for key share]] (**FK ke liye**). **Zyadatar:** **FOR UPDATE ya SKIP LOCKED.**`,
    `**Deadlock (asli me):** **A ne row 1 lock ki, B ne row 2.** **A ko ab row 2 chahiye, B ko row 1:** **dono ek dusre ka intezaar -> deadlock.** **PostgreSQL ne ~1 sec (deadlock_timeout = 1s) baad dhoondh kar ek ko maar diya:** **ERROR: deadlock detected / DETAIL: Process X waits for ShareLock on transaction ...; blocked by process Y. / HINT: See server log**; **doosra poora ho gaya.** **Bachav:** (1) **hamesha ek hi order me lock** lo (**sabko pehle id chhoti wali**, phir badi). (2) **Transaction chhoti.** (3) **Retry (40P01).** (4) **Ek hi statement me kai row** ([[update ... where id in (...) order by id]], **verify karo**).`,
    `**Table-level lock aur lock queue (asli me jaal):** [[alter table jobs add column zz int]] **table par bhaari taala** maangta. **Ek lambi transaction ne table par SELECT chala rakha tha**, ALTER **intezaar me khada**, aur **uske peeche aane wala normal [[select count(*)]] bhi atak gaya** (**asli me lock timeout: canceling statement due to lock timeout**). **Matlab: ek intezaar karta ALTER poori table ko "jam" kar deta.** **Hal:** **migration me [[set lock_timeout = '2s']]** + **retry**, **lambi transaction pehle band.** **Version/operation ke hisaab se alag** (verify karo).`,
    `**Advisory lock (apna taala, kisi row/table se nahi bandha):** [[pg_advisory_lock(42)]]. **Asli me:** ek session ne 42 liya; **doosre ka** [[pg_try_advisory_lock(42)]] **false** (**turant jawab, intezaar nahi**), [[pg_try_advisory_lock(43)]] **true.** **Kaam:** **"sirf ek instance ye cron chalaye"**, **migration ek hi baar**, **kisi resource (file, user) par mutex.** **Do roop:** **session-level** (**manually unlock ya connection band hone par**), [[pg_advisory_xact_lock]] (**transaction khatam par khud chhoot**; **PgBouncer transaction mode me ye hi surakshit**, agla topic).`,
    `**Dekhna kaun kise rok raha:** [[pg_locks]], [[pg_stat_activity]] (**wait_event_type = Lock**), [[pg_blocking_pids(pid)]] (**verify karo**). **Atke hue ko:** [[pg_cancel_backend(pid)]] (**query roko**), [[pg_terminate_backend(pid)]] (**connection hi kaato**). **"idle in transaction"** wale ko dhoondho.`,
    `**Optimistic vs pessimistic:** **Pessimistic** = **pehle taala** (FOR UPDATE). **Optimistic** = **taala nahi, version column:** [[update ... set ..., version = version + 1 where id = ? and version = ?]] **0 rows aayi to kisi aur ne badla, retry.** **Kam takraav, form edit** jaisi jagah behtar; **zyada takraav (inventory, queue)** me FOR UPDATE.`,
    `**Galtiyan:** (1) **Lock ka order alag-alag.** (2) **Lambi transaction me lock.** (3) **ALTER bina lock_timeout ke production par.** (4) **Queue me SKIP LOCKED ke bina intezaar/duplicate kaam.** (5) **Advisory lock chhodna bhoolna.** (6) **Padhkar app me badalna** (FOR UPDATE ya atomic update). (7) **Transaction ke andar network call.** (8) **Deadlock par retry na karna.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). jobs(id, payload, state)
-- session A: begin; select id from jobs where id = 1 for update; (lock rakha)
-- session B:
select id from jobs where id = 1 for update nowait;
--  ERROR: could not obtain lock on row in relation "jobs"
set lock_timeout = '500ms'; select id from jobs where id = 1 for update;
--  ERROR: canceling statement due to lock timeout
select id from jobs where state = 'new' order by id limit 2 for update skip locked;   -- 2, 3  (1 chhodi)

-- 3 workers ek saath : W1 -> 2,3 ; W2 -> 4,5 ; W3 -> 6

-- deadlock : A: update id=1 ... update id=2 ; B: update id=2 ... update id=1
--  ERROR: deadlock detected
--  DETAIL: Process 372 waits for ShareLock on transaction 941; blocked by process 376.
show deadlock_timeout;        -- 1s

-- advisory
select pg_try_advisory_lock(42);   -- (A ne 42 rakha hai) f
select pg_try_advisory_lock(43);   -- t
select pg_try_advisory_xact_lock(7);   -- transaction khatam par khud chhoot

-- ALTER ke peeche SELECT bhi atka
--  (lambi transaction chal rahi) alter table jobs add column zz int;   <- intezaar
--  select count(*) from jobs;   --> ERROR: canceling statement due to lock timeout`, note:`Sab experiments asli PostgreSQL 16.15 par kai psql sessions ek saath chala kar kiye. Lock order, pg_blocking_pids aur PgBouncer ke saath advisory lock ka behaviour maine yahan nahi chalaya: verify karo.`},
  mistakes:[
    `**Job queue me SKIP LOCKED na lagana.** Workers ek hi job ke liye ek dusre ka intezaar karte ya duplicate kaam karte; for update skip locked se har worker ko alag job milti hai.`,
    `**Production me ALTER TABLE bina lock_timeout ke chalana.** Wo lambi transaction ke peeche intezaar me khada hokar uske baad aane wali saari queries ko bhi atka deta; lock_timeout lagao aur retry karo.`],
  quiz:[
    {q:`Deadlock se kaise bachte?`, a:`**Sab jagah ek hi order me lock** lo (chhoti id pehle), **transaction chhoti** rakho, aur **retry** karo. Asli me A (1 phir 2) aur B (2 phir 1) ne deadlock banaya; PostgreSQL ne ~1 sec baad ek ko maara.`},
    {q:`SKIP LOCKED ka fayda?`, a:`**Locked row chhod ke agli row** leta, to **kai workers bina intezaar alag jobs** pa jaate. Asli me W1: 2,3; W2: 4,5; W3: 6.`}],
  recap:`Row lock (update/delete/for update), nowait, lock_timeout, SKIP LOCKED queue. Lock modes. Deadlock (order, retry). Table lock aur queue ka jaal, ALTER me lock_timeout. Advisory (try, xact). pg_locks. Optimistic version column.`,
  can:[`FOR UPDATE SKIP LOCKED se simple job queue bana sakte ho.`, `Deadlock aur ALTER-queue jaal samjha kar usse bachne ke upaay laga sakte ho.`]},

{ i:8, slug:'constraints-and-triggers-check-exclude-plpgsql-trigger-functions', icon:'shield', title:'Constraints and triggers — CHECK, EXCLUDE, trigger functions in PL/pgSQL',
  hook:`Pehle chapter me **NOT NULL, UNIQUE, CHECK, FK** dekhe. Ab do **aage ki cheezein:** **EXCLUDE constraint** ("**do booking ek hi samay par nahi**", jo UNIQUE se nahi ban sakta) aur **trigger** ("**row badli to apne aap ye kaam karo**": updated_at, audit log). Trigger **taqatwar hai, par chhupa hua jaadu**: **zyada kiya to debug mushkil.** Asli me dono banakar dekha.`,
  points:[
    `**EXCLUDE (overlap roko):** [[create extension btree_gist; create table booking(id serial primary key, room int, during tstzrange, exclude using gist (room with =, during with &&))]]. **Matlab: "ek hi room ke do overlap karte samay nahi."** **Asli me:** room 1, 10:00-11:00 gaya; **room 1, 10:30-11:30 -> ERROR: conflicting key value violates exclusion constraint "booking_room_during_excl"** (**DETAIL: ... conflicts with existing key**, **SQLSTATE 23P01**); **room 1, 11:00-12:00 chal gaya** ([) half-open, **bagal me jaana overlap nahi**); **room 2, 10:30-11:30 chal gaya** (alag room). **UNIQUE sirf "barabar" roke, EXCLUDE "overlap" bhi.** **Race se surakshit** (app ke check-then-insert ke ulta).`,
    `**CHECK ke aur roop:** [[check (price >= 0)]], [[check (start_at < end_at)]], [[check (status in ('new','paid'))]]. **Multi-column bhi.** **Ek hi row ko dekhta**, **doosri table ki row nahi** (uske liye FK/trigger/EXCLUDE). **DOMAIN:** [[create domain pct as int check (value between 0 and 100)]] -> **asli me [[select 101::pct]] ERROR: value for domain pct violates check constraint "pct_check".** **Ek niyam kai jagah dohrane se bachao.**`,
    `**Generated column:** [[price_gst numeric generated always as (price * 1.18) stored]] -> **asli me price 25 par 29.50.** **Trigger ke bina "hamesha hisaab se bana" column**, **trigger se saaf** (**sirf apni hi row ke columns se**).`,
    `**Trigger kya:** **table par koi INSERT/UPDATE/DELETE hone par apne aap chalne wala function.** **Do hisse:** (1) **trigger function** (PL/pgSQL), (2) [[create trigger ... execute function ...]]. **Timing:** **BEFORE** (**row badalne se pehle, row badal bhi sakte / roak bhi sakte**) ya **AFTER** (**ho chuka**, **audit** ke liye), **FOR EACH ROW** ya **FOR EACH STATEMENT.**`,
    `**updated_at (BEFORE UPDATE):** [[create function touch_updated() returns trigger language plpgsql as $$ begin new.updated_at := clock_timestamp(); return new; end $$]]; [[create trigger trg_touch before update on prod for each row execute function touch_updated()]]. **Asli me** [[update prod set name='Bag XL']] ke baad **updated_at khud naya.** **[[new]] = nayi row, [[old]] = purani.** **BEFORE me [[return new]] zaruri** (**NULL return = is row ka kaam roko**).`,
    `**Audit (AFTER UPDATE):** [[if new.price is distinct from old.price then insert into prod_audit(...) values (old.id, old.price, new.price); end if]]. **Asli me** Pen ka price 20 -> 25 par **audit me 1 row (old 20, new 25)**, **sirf naam badalne par koi row nahi.** **IS DISTINCT FROM** (NULL-surakshit tulna, pichhle chapter wala).`,
    `**Roakne wala trigger:** [[raise exception 'price negative: %', new.price using errcode = '22003']]. **Asli me** [[update prod set price = -5]] -> **ERROR: price negative: -5 / CONTEXT: PL/pgSQL function no_neg() line 1 at RAISE**, **price 25 hi raha.** **Par jahan CHECK se ban sake wahan CHECK** (**saaf, tez**); **trigger jahan CHECK nahi pahunchta.**`,
    `**Shart wala trigger:** [[create trigger trg_big after update on prod for each row when (new.price > 1000) execute function audit_price()]] (**WHEN se sirf kaam ki rows par chalta**). **List dekhna:** [[pg_trigger]] (**asli me** trg_audit AFTER, trg_big AFTER, trg_neg BEFORE, trg_touch BEFORE). **Ek event par kai trigger ho to naam ke hisaab se (alphabet) chalte** (docs me likha; **verify karo**). **Band/chalu:** [[alter table prod disable trigger user]] / [[enable trigger user]].`,
    `**Trigger ki keemat (asli me):** **1 lakh rows ka bulk UPDATE:** **4 triggers ke saath ~1.49 sec**, **trigger band karke ~0.51 sec** (**~3 guna dheema**, ek local run). **Har row par function.** **Bulk load me** trigger band karke baad me kaam karna (**dhyan se**). **Aur:** **trigger ke andar network call/lambi query mat.**`,
    `**Trigger ka khatra:** (1) **Chhupa logic** (**code me dikhta nahi**, naya developer ko pata nahi). (2) **Trigger se trigger** (recursion). (3) **Bulk me dheema.** (4) **Test mushkil.** (5) **Migration/dump me yaad rakhna.** **Aadat:** **CHECK > generated column > app code > trigger**; **trigger sirf audit/updated_at jaise** saaf, **chhote kaam.** **Logic app me, rules DB me.**`,
    `**Galtiyan:** (1) **BEFORE trigger me return new bhoolna.** (2) **CHECK se bane kaam ke liye trigger.** (3) **Overlap roakne ko app me select-then-insert** (race; EXCLUDE). (4) **Trigger me bhaari kaam.** (5) **Audit me IS DISTINCT FROM ke bina NULL galat.** (6) **Trigger ka ek bhi test nahi.** (7) **Recursive trigger (apni hi table par update).** (8) **Bulk load me trigger ki keemat bhoolna.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
create extension if not exists btree_gist;
create table booking(id serial primary key, room int, during tstzrange,
  exclude using gist (room with =, during with &&));
insert into booking(room, during) values (1, '[2026-10-01 10:00+05:30, 2026-10-01 11:00+05:30)');     -- ok
insert into booking(room, during) values (1, '[2026-10-01 10:30+05:30, 2026-10-01 11:30+05:30)');
--  ERROR: conflicting key value violates exclusion constraint "booking_room_during_excl"   (SQLSTATE 23P01)
insert into booking(room, during) values (1, '[2026-10-01 11:00+05:30, 2026-10-01 12:00+05:30)');     -- ok (bagal me)
insert into booking(room, during) values (2, '[2026-10-01 10:30+05:30, 2026-10-01 11:30+05:30)');     -- ok (alag room)

create function touch_updated() returns trigger language plpgsql as $$
begin new.updated_at := clock_timestamp(); return new; end $$;
create trigger trg_touch before update on prod for each row execute function touch_updated();

create function audit_price() returns trigger language plpgsql as $$
begin
  if new.price is distinct from old.price then
    insert into prod_audit(prod_id, old_price, new_price) values (old.id, old.price, new.price);
  end if;
  return new;
end $$;
create trigger trg_audit after update on prod for each row execute function audit_price();
update prod set price = 25 where id = 1;     -- prod_audit me (1, 20, 25)

create function no_neg() returns trigger language plpgsql as $$
begin if new.price < 0 then raise exception 'price negative: %', new.price using errcode = '22003'; end if; return new; end $$;
-- update prod set price = -5 ...  -> ERROR: price negative: -5

create domain pct as int check (value between 0 and 100);
select 101::pct;     -- ERROR: value for domain pct violates check constraint "pct_check"
-- 1 lakh rows bulk update : triggers ke saath ~1.49 s ; alter table prod disable trigger user -> ~0.51 s`, note:`Sab output aur timing asli PostgreSQL 16.15 par ek local run ke hain. Ek event par kai triggers ka alphabetical order docs ke hisaab se likha hai (maine alag se nahi parkha): verify karo.`},
  mistakes:[
    `**Overlap rokne ke liye app me pehle select phir insert likhna.** Do request ek saath ho to dono nikal jaati hain (race); EXCLUDE constraint database me hi pakka roakta hai.`,
    `**BEFORE trigger me return new bhool jaana (ya NULL return karna).** Row ka kaam ruk jaata hai; BEFORE row trigger me NEW hi lautao.`],
  quiz:[
    {q:`EXCLUDE aur UNIQUE me fark?`, a:`UNIQUE sirf **barabar** value roke; **EXCLUDE overlap (&&) bhi.** Asli me room 1 ka 10:30-11:30 booking **ERROR (23P01)**, 11:00-12:00 chal gaya (half-open).`},
    {q:`Trigger kab, kab nahi?`, a:`**Audit, updated_at** jaise **saaf chhote kaam** me. **CHECK/generated column/app se ban sake to wahin.** Trigger **chhupa logic**, bulk me dheema (asli me 1 lakh rows ~1.49 s vs ~0.51 s).`}],
  recap:`EXCLUDE (btree_gist, overlap roke). CHECK, DOMAIN, generated column. Trigger = function + create trigger. BEFORE/AFTER, NEW/OLD, return new, WHEN. updated_at, audit (IS DISTINCT FROM), raise exception. Trigger ki keemat aur khatre; CHECK > generated > app > trigger.`,
  can:[`EXCLUDE constraint se overlap rok sakte ho.`, `PL/pgSQL trigger se updated_at aur audit bana kar uske khatre samjha sakte ho.`]},
];
