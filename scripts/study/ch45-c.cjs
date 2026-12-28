// Stage 3.3 · Chapter c3-3-1 Schema Design & Performance · topics 6-8
const NOTE = 'Sab output asli PostgreSQL 16.15 par chale (2-core, 8 GB sandbox). Timing aapki machine par alag aayegi, par anupaat aur seekh wahi rahegi.';
module.exports = [
{ i:6, slug:'database-connection-pooling-pool-size-tuning-connection-limits', icon:'cpu', title:'Database connection pooling — pool size tuning, connection limits',
  hook:`Pichhle chapter me pooling ka **kya aur kaise** dekha (PgBouncer, pg Pool). Yahan **"kitna bada pool?"** Soch: **bank ke 100 customer, 2 counter**: 100 counter kholne se kaam tez nahi hota, **bheed ke saath context switch aur mehnga.** Asli me **pgbench se 2-core machine par clients badhaye: TPS ~8 clients par peak (4164), 100 clients par ghat kar 3091 aur latency 32 ms**, **har transaction par naya connection ~110 guna dheema (559 vs ~62000 TPS)**, aur **role connection limit ka error.**`,
  points:[
    `**Connection mehnga kyu:** **PostgreSQL me har connection = ek alag process (OS process), RAM + startup.** **Asli me ek idle client backend ~16.6 MB RSS (3.2 MB anonymous)** (**zyadatar shared libs; asli per-connection kharcha query ke hisaab se badhta, work_mem alag: verify karo**). **Connection kholna (TCP + auth + process) 10-100 ms tak**, isliye **pool me bane-banaye connection dobara istemal.**`,
    `**Naya connection har baar (asli me):** [[pgbench -S -C]] (**har transaction par naya connection**) **8 clients ~559 TPS**, jabki **persistent connections (-S) par ~60000+ TPS.** **~100 guna fark.** **Seekh: har request par [[new Client()/connect()]] mat; pool.** **Serverless/Lambda me aur khatarnaak: har invocation naya connection => PgBouncer/proxy/serverless driver.**`,
    `**Zyada connection = tez? Nahi (asli me, 2-core):** **tpcb-like (likhne wala) TPS vs clients:** **2 clients ~3169 TPS (latency 0.63 ms)**, **8 clients ~4164 (peak, 1.9 ms)**, **32 clients ~4015 (7.97 ms)**, **100 clients ~3092 (32.3 ms).** **Select-only: ~8 clients ~62.7k, 100 clients ~45k.** **CPU 2 core ek saath utna hi kaam karte; zyada clients = line (latency badhi) + context switch (TPS ghata).** **Throughput ek had ke baad badhta nahi, latency badhti.** (Pehla select-only 1-client ka aankda warm-up ka tha, bhool jao.)`,
    `**Pool size ka sutra (docs/shuruati andaza; verify karo):** **connections ~ (CPU cores x 2) + effective disk spindles** (PostgreSQL wiki/HikariCP ka sujhav). **2-core par ~4-6 se 10.** **SSD par spindle ~1.** **Chhota pool + queue behtar bada pool se** (HikariCP "pool sizing" ka mashhoor tark). **Par ye shuruaat ka andaza; apne workload par load-test se tay.** **Zyada I/O-wait (bahar ke API call transaction ke andar) wale kaam me thoda bada.**`,
    `**Little's Law (soch):** **chal rahe queries = request rate x har query ka waqt.** **Maan lo 1000 requests/sec, har query 5 ms = 5 queries ek saath chal rahe** => **~5-10 connection kaafi (1000 nahi).** **Asli sauda: connection ke bajaye query ka waqt kam karo** (index, query theek) **to kam connection se kaam.**`,
    `**max_connections aur role limit (asli me):** **server ka [[max_connections]] (default 100; asli me bhi 100).** **Kam par: [[CREATE ROLE ... CONNECTION LIMIT 2]]** -> **teesra connection par asli me "FATAL: too many connections for role "lim"".** **Server-wide seema par: "sorry, too many clients already"** (docs; verify karo). **Har app instance ka pool x instances <= max_connections (superuser ke liye ~3 bacha kar)**. **10 instances x pool 20 = 200 > 100 = error.** **Hisaab pehle.**`,
    `**Hisaab (instances x pool):** **Kubernetes me 20 pods x pool 10 = 200 connections** (max_connections 100 par chhoota). **Hal:** (1) **pool chhota (per pod 3-5)**, (2) **PgBouncer/RDS Proxy beech me** (hazaaron client, kam server connection; pichhla chapter), (3) **managed DB ki limit dekho** (instance size ke hisaab se; verify karo). **Autoscaling me pods badhe to connections bhi: dhyan.**`,
    `**Pool ke settings (node-postgres [[Pool]]; verify karo):** [[max]] (pool size), [[idleTimeoutMillis]] (idle connection kitni der baad band), [[connectionTimeoutMillis]] (pool me jagah na ho to kitna intezaar, phir error). **Prisma:** [[connection_limit]], [[pool_timeout]] (URL/adapter me; pichhla topic: verify karo). **Timeout lagao** taaki bhari bheed me request hamesha atki na rahe (error do, 503).`,
    `**Connection leak (sabse aam bug):** **[[pool.connect()]] liya par [[client.release()]] bhoola** (error ke raaste me) => **pool dheere-dheere khali, phir sab request atki.** **Hal: [[try/finally]] me release**, ya **[[pool.query()]] (khud release)**; **transaction me bhi try/finally.** **Dekhna: [[pg_stat_activity]] me "idle in transaction" bahut** => leak/lambi transaction.`,
    `**Lambi transaction pool khaati:** **transaction ke andar bahari API call/email = connection pakda rahta.** **Chhoti transaction rakho** (pichhle Prisma transaction ka P2028 timeout wahi seekh). **[[idle_in_transaction_session_timeout]]** (server par bacha; verify karo).`,
    `**Pool modes (PgBouncer, pichhla chapter):** **transaction mode** me **SET/session state/prepared statement ka dhyan** (pichhla chapter ke asli jaal). **Is topic ka dhyan: size tay karna, mode nahi.**`,
    `**Tune karne ka tareeka:** (1) **pgbench ya apna load-test (k6, autocannon) chalao.** (2) **Pool size badalkar TPS aur p95/p99 latency napo.** (3) **Jahan TPS ruk jaaye aur latency badhe, wahi limit.** (4) **CPU, disk, lock-wait (pg_stat_activity) dekho.** (5) **Chhota rakho, queue/timeout lagao.** **Andaze ke bajaye napa hua sankhya.**`,
    `**Galtiyan:** (1) **Har request par naya connection.** (2) **"Zyada connection = tez" soch.** (3) **Instances x pool ko max_connections se na milana.** (4) **release bhoolna (leak).** (5) **Transaction ke andar network call.** (6) **Pool/queue timeout na lagana.** (7) **Serverless me seedhe database connection.** (8) **Andaze ka pool size bina load-test.**`
  ],
  code:{demo:false, src:`# Asli me chala: pgbench scale 10, PostgreSQL 16.15, 2-core machine (-j 2)
pgbench -S -c 8  -T 4 ...         # select-only      ~62,700 TPS
pgbench -S -c 100 -T 4 ...        # select-only      ~45,000 TPS   (zyada clients = kam)
pgbench -c 2   -T 5 ...           # tpcb-like        ~3,169 TPS   latency 0.63 ms
pgbench -c 8   -T 5 ...           # tpcb-like        ~4,164 TPS   latency 1.92 ms   <- peak
pgbench -c 32  -T 5 ...           # tpcb-like        ~4,015 TPS   latency 7.97 ms
pgbench -c 100 -T 5 ...           # tpcb-like        ~3,092 TPS   latency 32.3 ms
pgbench -S -C -c 8 -T 4 ...       # har transaction par NAYA connection   ~559 TPS   (~100x dheema)

-- role par seema
create role lim login connection limit 2;
-- 3 sessions (pg_sleep) chalakar chautha: FATAL: too many connections for role "lim"

// node-postgres (verify karo apna version)
const pool = new Pool({ max: 8, idleTimeoutMillis: 30000, connectionTimeoutMillis: 2000 });
const client = await pool.connect();
try { await client.query('begin'); /* chhota kaam */ await client.query('commit'); }
catch (e) { await client.query('rollback'); throw e; }
finally { client.release(); }          // bhoola to leak

-- hisaab: 20 pods x pool 10 = 200 connections > max_connections 100`, note:NOTE+' 2-core par optimum ~8 clients; aapki machine par alag. Pool-size ka (cores x 2) + spindles sutra docs ka andaza hai, verify karo.'},
  mistakes:[
    `**Har request par naya database connection kholna.** Asli me har transaction par naya connection ~559 TPS vs persistent ~60000+ (~100 guna dheema); pool use karo.`,
    `**Bada pool = zyada tez maan lena.** Asli me 2-core par TPS ~8 clients par peak (4164) tha aur 100 clients par 3092 TPS aur latency 32 ms ho gayi; pool chhota rakhkar load-test se tay karo.`],
  quiz:[
    {q:`Pool size kaise tay karein?`, a:`Shuruaat: ~(cores x 2) + spindles; phir **load-test** me size badhao, jahan TPS ruke aur latency badhe wahi had. Chhota pool + queue/timeout behtar. Asli me 2-core par peak ~8 clients.`},
    {q:`20 pods x pool 10 me kya dikkat?`, a:`**200 connections > max_connections (100).** Pool chhota rakho, PgBouncer/proxy lagao, ya server limit badhao; instances x pool hisaab pehle.`}],
  recap:`Connection = process (~16 MB RSS). Naya har baar 559 vs 60000 TPS. TPS peak 8 clients, 100 par ghata + latency 32 ms. Sutra (cores x 2 + spindles). Little's law. max_connections, role limit error, instances x pool. Timeouts. Leak, lambi transaction. Tune karne ka tareeka.`,
  can:[`Load-test se apne app ke liye pool size ka andaza laga sakte ho.`, `Pool leak aur instances x pool ki dikkat pehchaan sakte ho.`]},

{ i:7, slug:'migrations-best-practices-never-destructive-zero-downtime-backward-compatible', icon:'rotate', title:'Migrations best practices — never destructive, zero-downtime, backward compatible',
  hook:`Schema badalna **chalti gaadi ka pahiya badalna** hai: **app chalu, users aate-jaate.** Galat migration = **site thap**. Asli me 10 lakh rows par **kaunsa ALTER turant (1 ms) aur kaunsa 3.4 sec table lock** napa, **CREATE INDEX ne writes roke (CONCURRENTLY ne nahi)**, aur **ek ALTER queue me atakne se baaki simple SELECT bhi 3 sec ruke**. Rules: **destructive nahi, zero-downtime, backward compatible.** (Tools: Prisma/Drizzle migrate pichhle chapter.)`,
  points:[
    `**Teen niyam:** (1) **Never destructive (bina plan ke data/column mat hatao).** (2) **Zero-downtime (lock chhota, ya bilkul nahi).** (3) **Backward compatible (purana app code bhi chalta rahe jab tak naya na aaye).** **Deploy me kuch der purana aur naya code saath chalte** (rolling deploy), isliye **dono ke saath chalne wali schema.**`,
    `**Kaunsa ALTER sasta, kaunsa mehnga (asli me, 10 lakh rows):** **[[ADD COLUMN c1 text]] (nullable, default nahi): ~8.6 ms.** **[[ADD COLUMN c2 int NOT NULL DEFAULT 0]] (constant default): ~1.0 ms** (**PostgreSQL 11+ me sirf metadata, table rewrite nahi**). **[[ADD COLUMN c3 timestamptz NOT NULL DEFAULT clock_timestamp()]] (volatile default): ~3441 ms (table rewrite, poori lock)**. **Seekh: "default constant hai ya har row alag?"** (volatile = rewrite).`,
    `**SET NOT NULL (asli me):** **pehle column me NULL rows bharo, phir [[ALTER COLUMN c1 SET NOT NULL]]: ~325 ms** (poori table scan **lock ke andar**). **Bade table par lamba.** **Naya tareeka (docs, verify karo):** pehle [[CHECK (c1 IS NOT NULL) NOT VALID]] + [[VALIDATE]] (halka lock), phir SET NOT NULL (PostgreSQL 12+ check dekh kar scan chhod deta).`,
    `**CHECK/FK ka NOT VALID + VALIDATE (asli me):** [[ADD CONSTRAINT amt_pos CHECK (amount >= 0)]] seedha: **~151 ms** (poori table jaanch lock me). **[[... NOT VALID]]: ~0.7 ms** (sirf naye likhe hue par lagu), phir **[[VALIDATE CONSTRAINT]] ~133 ms (halke lock me: padhna-likhna chalta, docs)**. **Fayda: lock chhota.** **FK par bhi wahi.**`,
    `**Backfill (data bharna) kabhi ek hi bade UPDATE me nahi (asli me):** **ek hi UPDATE se ~9.4 lakh rows bharna ~19 sec (poori transaction, locks, dead tuples, WAL).** **Hal: batches** ([[WHERE id BETWEEN a AND b]] ya [[LIMIT]] + loop), **har batch alag transaction, beech me thoda ruko**, **background job.** **Pehle nayi rows ke liye default/trigger, phir purani rows batches me.**`,
    `**CREATE INDEX (asli me):** **plain [[CREATE INDEX]] chalte waqt ek INSERT ~0.46 s ruka rahaa** (likhna blocked); **[[CREATE INDEX CONCURRENTLY]] me INSERT ~0.09 s (nahi ruka).** **CONCURRENTLY dheema aur transaction ke andar nahi chalta, fail ho to INVALID index bacha** ([[DROP INDEX]] karke dobara). **Production me hamesha CONCURRENTLY** (pichhle index topic ka dohrav).`,
    `**Lock queue ka jaal (sabse zaroori, asli me):** **ek lambi transaction (select + 4 sec sleep) chal rahi thi.** **Beech me [[ALTER TABLE ... ADD COLUMN]] aaya: wo ACCESS EXCLUSIVE lock maangta, isliye lambi transaction ke khatam hone tak intezaar.** **Us intezaar ke dauran ek mamooli [[SELECT ... WHERE id=1]] bhi ~3.14 sec atka** (**kyunki ALTER queue me aage khada, usse peeche aane walon ko bhi rok deta**). **Ek chhota ALTER poori table band kar sakta!** **Hal: [[SET lock_timeout = '500ms']]**: **asli me "ERROR: canceling statement due to lock timeout"** aur kuch nahi atka. **Migration ko retry ke saath chalao.**`,
    `**Type badalna (int -> bigint):** **table rewrite (lambi lock)**: **asli me 3 lakh rows ~762 ms** (10 lakh par ~3 guna ka andaza, maine napa nahi). **Aur materialized view/view par nirbhar column par error** ("cannot alter type of a column used by a view or rule", asli me). **Bade table par:** **naya column bigint, dual-write, backfill batches me, switch (expand/contract)**; **id ki seema se pehle hi bigint chuno.**`,
    `**Expand and contract (backward compatible ka mool):** **column ka naam badalna ho:** (1) **Expand: naya column jodo** (nullable). (2) **App dono me likhe**, (3) **purana data batches me copy**, (4) **app naye se padhe**, (5) **purane se likhna band**, (6) **Contract: purana column hatao (baad ke release me).** **Asli me [[RENAME COLUMN name TO full_name]]** karte hi **purana code [[select name ...]] ne "column name does not exist" error diya** (**purana app toot'ta**). **RENAME seedha mat; expand/contract.** **Hatana (DROP COLUMN) sabse aakhri, jab koi nahi padhta.**`,
    `**Destructive operations (DROP, TRUNCATE, type narrow, NOT NULL naya):** (1) **Pehle app se istemal band, phir kuch release baad hatao.** (2) **Backup/restore tested.** (3) **Data hatana ho to pehle archive.** **DROP COLUMN asli me turant (~0.5 ms), par wapas nahi.** **Prisma migrate me "destructive" warning padho** (pichhla topic).`,
    `**Migration likhne ki aadatein:** (1) **Migration code ke saath git me, review.** (2) **Chhoti, ek kaam ki.** (3) **Staging par asli jaisa data par chalakar waqt napo** (ye topic ke aankde jaise). (4) **[[lock_timeout]] aur [[statement_timeout]] set.** (5) **Rollback/forward plan** (aksar "aage ki taraf theek karo", down migration bharosemand nahi). (6) **Deploy ka kram: pehle schema (backward compatible), phir code, phir (baad me) safayi.** (7) **Kam-traffic samay (bhaari ho to).** (8) **Monitoring (locks, replication lag).**`,
    `**Tools (docs; maine nahi chalaye):** **Prisma Migrate, Drizzle Kit, Flyway, Liquibase, Rails/Django migrations**; **PostgreSQL ke liye safe-migration linters (squawk, strong_migrations; verify karo)** jo "ye ALTER lock lega" batate.`,
    `**Galtiyan:** (1) **Peak time par ALTER bina lock_timeout ke.** (2) **Volatile default se naya NOT NULL column bade table par.** (3) **Ek bade UPDATE se backfill.** (4) **CREATE INDEX bina CONCURRENTLY.** (5) **Column RENAME/DROP seedha (purana code toot).** (6) **Staging par chhote data par test (waqt andaza nahi).** (7) **Lambi transaction chalte ALTER chalana.** (8) **Down migration par andha bharosa.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15 (shop_orders ~10 lakh rows)
alter table shop_orders add column c1 text;                                   -- ~8.6 ms
alter table shop_orders add column c2 int not null default 0;                 -- ~1.0 ms   (constant default: metadata)
alter table shop_orders add column c3 timestamptz not null default clock_timestamp();   -- ~3441 ms (rewrite)
update shop_orders set c1='a' where c1 is null;                               -- ek bada UPDATE ~19 s  (batches me karo)
alter table shop_orders alter column c1 set not null;                         -- ~325 ms (scan, lock ke andar)

alter table shop_orders add constraint amt_pos check (amount >= 0);                     -- ~151 ms
alter table shop_orders add constraint amt_pos check (amount >= 0) not valid;           -- ~0.7 ms
alter table shop_orders validate constraint amt_pos;                                    -- ~133 ms (halka lock)

alter table ix0 alter column user_id type bigint;     -- 3 lakh rows ~762 ms (rewrite) ; view par nirbhar ho to ERROR: cannot alter type of a column used by a view or rule

create index tmp_ix on shop_orders(amount, created_at);                -- chalte waqt INSERT ~0.46 s ruka
create index concurrently tmp_ix_b on shop_orders(amount, created_at); -- INSERT ~0.09 s (nahi ruka)

-- lock queue: lambi txn (4 s) chal rahi, beech me ALTER aaya -> ek mamooli SELECT ~3.14 s atka
set lock_timeout = '500ms';
alter table shop_orders add column lq2 int;      -- ERROR: canceling statement due to lock timeout   (kuch nahi atka)

alter table shop_users rename column name to full_name;
select name from shop_users limit 1;              -- ERROR: column "name" does not exist   (purana code toota)`, note:NOTE},
  mistakes:[
    `**ALTER TABLE ko bina lock_timeout ke chalana.** Asli me lambi transaction ke peeche queue me atka ALTER ek mamooli SELECT ko bhi ~3 sec rokne laga; lock_timeout lagao aur retry karo.`,
    `**Column ka naam seedha RENAME kar dena.** Asli me purane code ka select name turant "column does not exist" se toota; expand/contract se naya column jodo, dono me likho, phir purana hatao.`],
  quiz:[
    {q:`Kaunsa ADD COLUMN sasta?`, a:`**Nullable ya constant DEFAULT (PostgreSQL 11+) metadata-only** (asli me ~1-9 ms). **Volatile default (clock_timestamp)** poori table rewrite (asli me ~3.4 s, lock).`},
    {q:`Expand and contract kya?`, a:`**Pehle naya jodo (expand), app dono me likhe/padhe badle, backfill batches me, phir purana hatao (contract).** Backward compatible aur zero-downtime ka mool.`}],
  recap:`Teen niyam. ALTER ki keemat (1 ms vs 3.4 s). SET NOT NULL scan. CHECK NOT VALID + VALIDATE. Backfill batches. CREATE INDEX CONCURRENTLY. Lock queue + lock_timeout. Type badalna. Expand/contract, RENAME jaal. Destructive aakhri. Aadatein, tools.`,
  can:[`Kaun sa migration chalte app par safe hai, ye napa kar bata sakte ho.`, `Expand/contract se column rename ya type change surakshit kar sakte ho.`]},

{ i:8, slug:'soft-delete-vs-hard-delete-deleted-at-timestamp-pattern', icon:'ban', title:'Soft delete vs hard delete — deleted_at timestamp pattern',
  hook:`**Hard delete:** row **hamesha ke liye gayi.** **Soft delete:** row **table me hi, par "hata hua" chinh** ([[deleted_at]] timestamp). **Mobile ka "recycle bin"** jaisa: wapas aa sakta. Par **keemat**: har query me filter, unique constraint toote, aur DB me kachra. Asli me **"filter bhoolne" ka bug, unique email ka jaal aur uska partial-unique-index hal, partial index se query 54 ms se 9.6 ms** dekha. (Prisma extension wala soft delete pehle dekha; yahan database design.)`,
  points:[
    `**Hard delete:** [[DELETE FROM acct WHERE id = 1]] -> **row gayi (backup me hi mil sakti).** **Fayda:** **saaf, chhota table, GDPR "right to erasure" aasan, koi extra filter nahi.** **Keemat:** **galti se hataya to wapas mushkil, itihaas nahi, FK se roka ja sakta (child rows hain).**`,
    `**Soft delete:** [[deleted_at timestamptz NULL]] (NULL = zinda; time = kab hata). **Hatana: [[UPDATE acct SET deleted_at = now() WHERE id = 1]].** **Fayda: wapas (undo), itihaas, audit, FK sambhalna aasan.** **Keemat: neeche ke jaal.** **(Alternative: [[is_deleted boolean]]: par timestamp me "kab" bhi mil jaata, behtar.)**`,
    `**Jaal 1: filter bhoolna (asli me):** 2 accounts, ek soft-deleted. [[select count(*) from acct]] -> **2** (hata hua bhi gina); [[where deleted_at is null]] -> **1.** **Har query me ye shart likhna hoga, ek bhi chhoot gayi to "hata hua" data dikhega (privacy/galat ginti).** **Hal: view** [[CREATE VIEW acct_live AS select * from acct where deleted_at is null]] (asli me 2 zinda row), **app me hamesha view se padho**; ya **ORM extension/scope** (Prisma extension, nested include ka jaal pichhle chapter me asli dekha) ya **RLS** (aakhri topic).`,
    `**Jaal 2: UNIQUE toot'ta (asli me):** [[email text NOT NULL UNIQUE]]. **a@x.com soft-delete hua, wahi email se dobara signup -> asli me "duplicate key value violates unique constraint acct_email_key".** **Hal: partial unique index:** [[CREATE UNIQUE INDEX acct_email_live ON acct(email) WHERE deleted_at IS NULL]] -> **asli me hata hua a@x.com ke baad naya A2 sahi gaya, par teesra (A3, zinda dobara) "duplicate" se roka.** **Yani sirf zinda rows me unique.** **Yahi naye soft-delete design ka pehla niyam.**`,
    `**Jaal 3: FK aur bachchon ka kya (asli me):** user soft-delete hua par **uske 3 posts ab bhi** ([[posts_of_deleted_user = 3]]); **database ko nahi pata user "hata".** **Hal:** **cascade soft delete** (transaction me bachchon ko bhi deleted_at), **ya app me niyam**, **ya bachche ko dikhana mat (JOIN me parent ka deleted_at jaanch).** **Hard delete me FK khud roka/cascade karta.** **Soft delete me ye zimmedari tumhari.**`,
    `**Jaal 4: table aur index fulna (asli me aankde):** **10 lakh rows, 30% soft-deleted.** [[where k=5 and deleted_at is null]] **~54 ms** (hata hua bhi padhna padta). **Partial index [[CREATE INDEX ... (k) WHERE deleted_at IS NULL]] ke baad ~9.6 ms** (**~5.6 guna**) aur **index chhota: poora ~6.8 MB vs partial ~4.8 MB.** **Seekh: soft-deleted rows ki sankhya badhti, queries dheemi.** **Zinda rows par partial indexes** (pichhle chapter ka partial index).`,
    `**Jaal 5: kachra jama (retention):** **soft-deleted rows hamesha table me.** **Hal: purge job**: [[DELETE FROM acct WHERE deleted_at < now() - interval '90 days']] (retention policy) **ya archive table me le jao.** **GDPR/privacy: "delete" ka matlab asli hatana (anonymize/hard delete)**: **soft delete se kaam nahi chalta jab kanoon kahe "hamesha ke liye hatao"** (legal salah; verify karo apne desh ke niyam).`,
    `**Kab soft delete:** **galti se hatane ka dar/undo chahiye (user account, order, document)**, **itihaas/audit zaroori (business record)**, **FK se bandhe records.** **Kab hard delete:** **temporary/kachra data (session, OTP, cache)**, **privacy/erasure ki maang**, **bahut bada, kam kaam ka data**, **log/events (partition drop karna sasta).**`,
    `**Beech ka raasta:** **hard delete + audit/archive table** (hatane se pehle row ki copy [[deleted_rows]] me, ya audit trigger: agla topic). **Table saaf, itihaas bhi.** **Wapas lane ke liye archive se.**`,
    `**Design checklist (soft delete lena ho to):** (1) **[[deleted_at timestamptz]] (+ [[deleted_by]] optional).** (2) **Partial unique indexes (WHERE deleted_at IS NULL).** (3) **Zinda rows par partial indexes.** (4) **Live view ya ek hi jagah ka scope.** (5) **Child records ka niyam.** (6) **Retention/purge.** (7) **Restore ka tareeka** ([[SET deleted_at = NULL]]; unique conflict dhyan).`,
    `**Galtiyan:** (1) **Kuch queries me deleted_at filter bhoolna.** (2) **UNIQUE ko poore table par rakhna.** (3) **Bachchon ko bhool jaana.** (4) **Purge/retention na rakhna.** (5) **Privacy "delete" ke liye sirf soft delete.** (6) **Poore table par index jabki zinda rows chahiye.** (7) **boolean is_deleted (kab, nahi pata).** (8) **Har table par soft delete bina zarurat.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15
create table acct(id serial primary key, email text not null unique, name text, deleted_at timestamptz);
insert into acct(email,name) values ('a@x.com','A'),('b@x.com','B');
update acct set deleted_at = now() where email='a@x.com';
select count(*) from acct;                           -- 2   (filter bhoola: hata hua bhi gina)
select count(*) from acct where deleted_at is null;  -- 1

insert into acct(email,name) values ('a@x.com','A2');
-- ERROR: duplicate key value violates unique constraint "acct_email_key"   <- soft-deleted email atka

alter table acct drop constraint acct_email_key;
create unique index acct_email_live on acct(email) where deleted_at is null;   -- sirf zinda rows me unique
insert into acct(email,name) values ('a@x.com','A2');   -- ab chala
insert into acct(email,name) values ('a@x.com','A3');   -- ERROR: duplicate ... "acct_email_live"

create view acct_live as select * from acct where deleted_at is null;           -- hamesha isse padho

-- 10 lakh rows, 30% soft-deleted
select count(*) from big_sd where k=5 and deleted_at is null;                    -- ~54 ms
create index big_sd_live on big_sd(k) where deleted_at is null;
select count(*) from big_sd where k=5 and deleted_at is null;                    -- ~9.6 ms
-- index size: poora ~6.8 MB, partial ~4.8 MB
-- user soft-delete ke baad uske 3 posts ab bhi maujood (FK ko pata nahi)`, note:NOTE},
  mistakes:[
    `**Soft delete ke saath poore table par UNIQUE rakhna.** Asli me hata hua email dobara signup par duplicate key error de deta hai; WHERE deleted_at IS NULL wala partial unique index lagao.`,
    `**Privacy/erasure ki maang par sirf soft delete karna.** Row table me bani rehti hai; asli hatana (hard delete ya anonymize) zaroori ho sakta hai, apne desh ke niyam dekho.`],
  quiz:[
    {q:`Soft delete me unique email ka jaal aur hal?`, a:`Hata hua row bhi UNIQUE rokta (asli me duplicate key). Hal: **partial unique index** [[UNIQUE (email) WHERE deleted_at IS NULL]] jo sirf zinda rows me unique rakhta.`},
    {q:`Soft delete kab, hard delete kab?`, a:`**Soft:** undo/itihaas/audit/FK bandhe business records. **Hard:** session/OTP jaisa kachra, privacy erasure, bahut bada kam-kaam ka data. Beech ka: hard delete + archive/audit.`}],
  recap:`Hard vs soft. deleted_at. Jaal: filter bhoolna (view), UNIQUE (partial unique index), bachche (cascade), table/index fulna (54 -> 9.6 ms partial index), kachra (purge) aur privacy. Kab kaun. Hard + archive. Checklist.`,
  can:[`Soft delete ko partial unique index, view aur purge ke saath sahi design kar sakte ho.`, `Soft aur hard delete me se soch-samajh kar chun sakte ho.`]},
];
