// Stage 3.1 · Chapter c3-1-3 · topics 9-13
module.exports = [
{ i:9, slug:'schema-design-normalization-1nf-2nf-3nf-when-to-denormalize', icon:'table', title:'Schema design — normalization (1NF, 2NF, 3NF), when to denormalize',
  hook:`Schema design **ghar ka naksha** jaisa: **ek baar galat bana to baad me deewar todni padti.** **Normalization** ka seedha matlab: **ek baat sirf ek jagah likho.** Asha ka sheher har order me copy kiya to **ek jagah badla, baaki jagah purana** reh jaata: **data kharab.** Asli me ye **bug banakar dekha.** Phir jaano **kab jaan-boojh kar niyam todna (denormalize)** theek hai.`,
  points:[
    `**Bina normalize ka bug (asli me):** ek hi table **flat(order_id, item, cust, cust_city)**; Asha ke 3 orders, har me **city = Pune.** **Ek order me city 'Mumbai' kar di** -> **ab Asha ke do sheher (Mumbai 1, Pune 2)!** Aur **4th order Delhi ke saath** daala -> **Asha ke 3 alag sheher.** **Isko kehte: update/insert anomaly.** **Hal:** **customer ka sheher customers table me ek baar**, orders me sirf [[customer_id]].`,
    `**1NF (First Normal Form):** **har cell me ek hi value** (list nahi: "a,b,c" text me), **har row alag pehchaan wali** (primary key), **columns ki ginti fixed** (phone1, phone2, phone3 nahi). **Galat:** [[phones = '98..,97..']]. **Sahi:** **alag phones table** (user_id, phone). **PostgreSQL ARRAY** ek bahana hai: **chhoti fixed list theek** (pichhle topic), **jis par join/FK chahiye wo alag table.**`,
    `**2NF:** **1NF + jab primary key kai column ki ho (composite), har non-key column POORI key par nirbhar ho, aadhi par nahi.** **Udaharan:** order_items(order_id, product_id, product_name, qty): **product_name sirf product_id par nirbhar** (poori key par nahi) -> **products table me.** **Seedha:** **jis cheez ka kaam ek hissa-key se chal jaaye use alag table.**`,
    `**3NF:** **2NF + non-key column dusre non-key column par nirbhar na ho** (**transitive dependency**). **Asli me** emp3(emp, dept, dept_head): **dept_head asli me dept par nirbhar**, emp par nahi. **Ek jagah Neha likh diya to Eng ke do head (Meena, Neha)** (asli me array_agg ne {Meena,Neha} dikhaya). **Hal:** **departments(dept, head)** alag. **Yaad:** **"sab kuch key par, poori key par, aur sirf key par"** (the key, the whole key, nothing but the key).`,
    `**Normalize karne ke fayde:** **data ek jagah (badlav ek jagah)**, **anomaly nahi**, **chhota storage**, **constraints/FK sahi.** **Keemat:** **zyada tables -> zyada JOIN** (pichhla chapter: ye aam baat, **index ho to sasta**). **Shuruaat me: 3NF tak normalize**, **phir naapkar** sochna.`,
    `**Denormalize kab (jaan-boojh kar):** (1) **Padhna bahut zyada, likhna kam** (**report, dashboard**). (2) **JOIN naapa aur sach me dheema nikla** (EXPLAIN). (3) **Itihaas ki cheez:** **invoice me us din ka naam/address/price copy** (**asli me badalna nahi chahiye!**, **ye galti nahi, sahi design** hai: **order me us waqt ki price**). (4) **Counter/summary:** [[likes_count]]. **Har denormalization ka jawab: "ye copy sync kaise rahegi?"**`,
    `**Denormalize ke surakshit roop:** (1) **Materialized view:** **query ka natija table ki tarah save.** **Asli me** mv_city (city-wise orders aur total): **Pune 3994.** **Naya order (100) daala, view abhi bhi 3994** (**purana**), [[refresh materialized view mv_city]] ke baad **4094.** **Unique index lagane par** [[refresh materialized view concurrently]] (**padhne wale na ruke**, asli me chala). (2) **Generated column.** (3) **Trigger se counter** (**dhyan**, trigger topic). (4) **Cache (Redis)** (pichhla caching chapter). **Sync na rakhne ka nuksan** sabse bada.`,
    `**FK ke ON DELETE niyam (asli me):** parent delete karne par **bachche ka kya?** (1) **Default/RESTRICT:** **asli me ERROR: update or delete on table "pa" violates foreign key constraint ... is still referenced.** (2) **ON DELETE CASCADE:** **bachche bhi hat gaye** (asli me cascade table me **0 bachi**). (3) **ON DELETE SET NULL:** **bachche ka pa_id NULL** (asli me khaali). **Galat FK value par** asli me **ERROR: insert or update ... violates foreign key constraint ... Key (pa_id)=(99) is not present in table "pa".** **Soch kar chuno:** **CASCADE khatarnak** (galti se poora ped ud), **kaam ki jagah** (order -> order_items).`,
    `**Roz ke design niyam:** (1) **Har table me primary key** (surrogate id). (2) **Naam saaf (snake_case, ekvachan/bahuvachan ek jaisa).** (3) **Sahi type** ([[numeric]] paise ke liye, **asli me** 0.1+0.2 = 0.3 **float me false, numeric me true**; [[timestamptz]]). (4) **NOT NULL jahan "kabhi khaali nahi"**, **CHECK/UNIQUE/FK database me.** (5) **Ek-se-kai: FK bachche me**; **kai-se-kai: bridge table.** (6) **Soft delete soch kar** (deleted_at, partial unique index). (7) **created_at/updated_at.**`,
    `**Kab JSONB:** **sach me lacheela data** ya **bahar ka payload ka raw copy** (webhook event). **Poore schema ko nahi.** **Jis par filter/join/constraint chahiye use column.** (Pichhle JSONB topic ka niyam.)`,
    `**Migration ki soch:** **schema badalna aasan ho:** **nayi column nullable ya default ke saath jodo, data bharo, phir NOT NULL.** **Bade table par** ALTER ka **lock** dhyan (locking topic). **Pehle design, phir code** (**ER diagram** kaagaz par).`,
    `**Galtiyan:** (1) **Ek baat kai jagah (anomaly).** (2) **Comma-separated list text me.** (3) **Bina naape denormalize.** (4) **Itihaas ki price/address bhi join se** (badli price purane order ko badal degi). (5) **CASCADE bina soche.** (6) **Float me paisa.** (7) **FK/constraints sirf app me.** (8) **Materialized view refresh bhoolna.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- 1) bina normalize : ek baat kai jagah
create table flat(order_id int, item text, cust text, cust_city text);
insert into flat values (1,'Pen','Asha','Pune'),(2,'Bag','Asha','Pune'),(3,'Lamp','Asha','Pune');
update flat set cust_city = 'Mumbai' where order_id = 1;
select cust, cust_city, count(*) from flat group by 1,2;      -- Asha Mumbai 1 | Asha Pune 2   <- anomaly

-- 3NF : dept_head dept par nirbhar
create table emp3(emp text, dept text, dept_head text);
insert into emp3 values ('A','Eng','Meena'),('B','Eng','Meena'),('C','Sales','Raj');
update emp3 set dept_head = 'Neha' where emp = 'A';
select dept, array_agg(distinct dept_head) from emp3 group by dept;    -- Eng {Meena,Neha}

-- FK ke ON DELETE
delete from pa where id = 1;
--  ERROR: update or delete on table "pa" violates foreign key constraint "ch_restrict_pa_id_fkey" on table "ch_restrict"
--  (CASCADE: bachche bhi gaye ; SET NULL: pa_id NULL)
insert into ch_restrict values (2, 99);
--  ERROR: insert or update on table "ch_restrict" violates foreign key constraint ...  Key (pa_id)=(99) is not present in table "pa"

-- materialized view
create materialized view mv_city as
  select u.city, count(*) n, sum(o.amount) tot from users u join orders o on o.user_id = u.id group by u.city;
-- naya order (100) ke baad Pune tot abhi 3994 ; refresh ke baad 4094
refresh materialized view mv_city;
create unique index on mv_city (city);
refresh materialized view concurrently mv_city;

select 0.1::float8 + 0.2::float8 = 0.3::float8, 0.1::numeric + 0.2::numeric = 0.3::numeric;   -- f | t`, note:`Sab output asli PostgreSQL 16.15 par chale. Bade tables par materialized view refresh ka time/lock aur normalization ke performance asar maine yahan nahi naapa: verify karo.`},
  mistakes:[
    `**Ek hi baat (customer ka sheher) kai jagah rakhna.** Ek jagah badalne par baaki purani reh jaati (asli me Asha ke do sheher dikhe); customers table me ek baar rakho.`,
    `**Bina naape denormalize karna ya copy ke sync ka sochna nahi.** Pehle EXPLAIN se JOIN ka dheemapan sabit karo aur tay karo ki copy kaise taaza rahegi (refresh/trigger).`],
  quiz:[
    {q:`3NF ka seedha matlab?`, a:`**Har non-key column sirf key par nirbhar**, kisi aur non-key column par nahi (the key, the whole key, nothing but the key). Asli me dept_head dept par nirbhar tha, isliye departments alag table.`},
    {q:`Order me us din ki price copy karna galat kyu nahi?`, a:`**Itihaas ki cheez** hai: bhavishya me product ki price badle to **purana order nahi badalna chahiye.** Ye jaan-boojh kar denormalize (snapshot).`}],
  recap:`Normalization = ek baat ek jagah. 1NF (ek cell ek value), 2NF (poori key par), 3NF (sirf key par). Anomaly asli me. Denormalize naapkar: materialized view (refresh), counter, itihaas ka snapshot. FK ON DELETE (RESTRICT/CASCADE/SET NULL). numeric/timestamptz, constraints DB me.`,
  can:[`Table ko 3NF tak normalize kar sakte ho.`, `Denormalize kab aur kaise (materialized view/snapshot) surakshit hai ye samjha sakte ho.`]},

{ i:10, slug:'connection-pooling-pgbouncer-pg-pool-prisma-connection-pool', icon:'layers', title:'Connection pooling — PgBouncer, pg pool, Prisma connection pool',
  hook:`PostgreSQL me **har connection ek poori process** hoti: **mehnga.** **100 connection ki seema** (default). **Serverless/kai app instances** me **hazaaron connection maangne** lagte, aur "**sorry, too many clients already**" aata. **Pooling:** **kuch pakke connection banao aur sabme baant do**, jaise **taxi stand: 5 taxi, 100 sawari, baari-baari.** Asli me **PgBouncer chalakar** aur **node-postgres pool** se naapa.`,
  points:[
    `**Connection mehnga kyu:** **har connection ek alag server process**, **memory** aur **start-up (login/auth, TLS) ka waqt.** **Asli me pgbench select-only:** **8 persistent connections ~45,000 tps (0.18 ms)**; **har transaction par naya connection (-C) ~515 tps (15.5 ms)**, **connection banane ka waqt hi ~7.7 ms** (**~90 guna dheema**). **Seedha seekh:** **connection baar-baar mat banao.**`,
    `**Seema (asli me):** [[show max_connections]] = **100.** **110 clients ek saath seedha** laga kar dekha: **"FATAL: sorry, too many clients already"** (**14 fail**). **Zyada max_connections** ka hal **nahi**: **har connection memory khaata**, **zyada active connection se hi dheema** ho jaata. **Sahi hal: pooler.**`,
    `**App-side pool (node-postgres):** [[new Pool({ max: 3 })]]. **Asli me 9 queries (har ek 0.3 sec) pool max 3 par ~917 ms** (**3 ke 3 batch**) aur **sirf 3 alag backends** bane. **Pool ka kaam:** **connection ko dobara istemal**, **max se zyada ho to queue**. **Seekh:** **hamesha pool**, **har request par naya Client nahi.**`,
    `**Pool ke jaal (asli me):** (1) **Connection release na karna (leak):** [[max: 2]] me **dono client le kar chhode nahi**, **teesri request: "timeout exceeded when trying to connect"** (**connectionTimeoutMillis ke baad**). **Hamesha** [[try { ... } finally { client.release() }]]. (2) **Transaction ke liye ek hi client:** [[const c = await pool.connect(); await c.query('begin') ...]] (**asli me ek hi pid**); **[[pool.query]] har baar alag connection de sakta** — **transaction ke beech [[pool.query]] mat.** (3) **max kitna:** **chhota (aam taur par 10-20 per instance)**; **instances x max <= max_connections** (verify karo).`,
    `**PgBouncer (alag pooler):** **app aur database ke beech.** **Hazaaron client connection -> kuch hi asli database connection.** **Asli me** config: [[pool_mode = transaction]], [[default_pool_size = 5]], [[max_client_conn = 200]]. **100 clients (har ek 1 sec ka query) 5 ki pool se: ~19 sec me sab poore, koi error nahi** (**100 / 5 = 20 baari**) vs **seedha 110 clients par 14 fail**. **Matlab: queue banta, fail nahi.** **PgBouncer 1.22.0** (asli me).`,
    `**Pool modes:** **session** (**client ke connection tak ek server connection**, kam bachat), **transaction** (**sirf transaction ke dauran**, **sabse aam, sabse zyada bachat**), **statement** (**har statement**, multi-statement transaction nahi). **Transaction mode me bachat sabse zyada, par kuch cheezein toot jaati** (neeche).`,
    `**Transaction mode ke jaal (asli me):** (1) **SESSION STATE leak:** **ek client ne [[set statement_timeout = '7s']] chalaya**, **baad ke naye clients ko bhi 7s dikha** (**wahi server connection**, asli me **3 alag clients par 7s**). **Hal:** [[set local]] (**transaction ke andar**), ya **connection ke parameters me**, **reset.** (2) **Prepared statements:** **asli me [[max_prepared_statements = 0]] par pgbench -M prepared: "ERROR: prepared statement "P_0" already exists"/"does not exist".** **PgBouncer 1.21+ me [[max_prepared_statements = 100]] lagane par chala (~30,500 tps)** (**verify karo apne client/driver me**). (3) **Session advisory locks, LISTEN/NOTIFY, temp tables, WITH HOLD cursor** transaction mode me **bharose ke nahi** (xact-level advisory lock theek; **verify karo**).`,
    `**Prisma ka pool:** **Prisma Client apna pool rakhta**, **connection string me** [[?connection_limit=N&pool_timeout=S]]; **default ~ (CPU cores x 2 + 1)** (**Prisma docs ke hisaab se, verify karo apne version me**). **PgBouncer ke saath:** [[?pgbouncer=true]] (**transaction mode par prepared statements ke liye**; **verify karo**). **Migrations ko seedha database (direct URL)**, **app ko pooled URL.** **Serverless:** **Prisma Accelerate/Neon pooler/Supabase pooler**, **ya per-invocation ek hi connection (max 1)**. (Maine is session me Prisma nahi chalaya: **verify karo**.)`,
    `**Kitna pool:** **database ke CPU cores se thodi zyada (aam taur par 2-4 x cores)** active connection **sabse tez**, **usse zyada ho to dheema** (**contention**). **Chhoti pool + queue > badi pool.** **Hisaab:** **instances x pool_size** (+ migration/admin ke liye jagah) **<= max_connections.** **Monitor:** [[pg_stat_activity]] ka count, PgBouncer [[show pools]] ka **cl_waiting** (**queue me kitne**).`,
    `**Galtiyan:** (1) **Har request par naya connection/Client.** (2) **Release bhoolna (leak).** (3) **Transaction me pool.query.** (4) **Serverless me har function ka bada pool.** (5) **max_connections bada karna hi hal maanna.** (6) **PgBouncer transaction mode me session state (SET) ya prepared statements bina setting.** (7) **Pool size instances se guna na karna.** (8) **Migration pooled URL par.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15, PgBouncer 1.22.0, pg 8.23.1)
-- pgbench select-only, 8 clients, 8 s
--   persistent connections : ~45,000 tps  (0.18 ms)
--   naya connection har transaction (-C) : ~515 tps (15.5 ms, connect ~7.7 ms)
--   via PgBouncer (-C)     : ~6,200 tps (connect ~0.6 ms)

-- 110 clients seedha (max_connections = 100):
--   FATAL: sorry, too many clients already     (14 fail)
-- 100 clients via PgBouncer (default_pool_size = 5, 1 s query each): ~19 s me sab poore, 0 error

-- pgbouncer.ini
-- [databases]  sqlstudy = host=/tmp port=5440 dbname=sqlstudy
-- [pgbouncer]  pool_mode = transaction ; default_pool_size = 5 ; max_client_conn = 200
--              max_prepared_statements = 100      (prepared statements ke liye, 1.21+)

-- node-postgres pool (max 3), 9 queries x 0.3 s  -> ~917 ms, 3 backends
const pool = new Pool({ max: 3 });
const client = await pool.connect();
try { await client.query('begin'); /* ... */ await client.query('commit'); }
finally { client.release(); }          // release na kiya to pool khatam: "timeout exceeded when trying to connect"

-- transaction mode me SET leak
--   client 1: set statement_timeout = '7s';   client 2,3: show statement_timeout -> 7s   (wahi server connection)`, note:`pgbench, PgBouncer, 110-client test aur node-postgres pool asli me chale. Prisma ke connection_limit default aur ?pgbouncer=true maine nahi chalaya: apne Prisma version ke docs se verify karo.`},
  mistakes:[
    `**Transaction mode wale PgBouncer ke peeche session SET chalana.** Wahi server connection doosre clients ko mil jaata hai aur setting leak ho jaati (asli me 7s statement_timeout doosron ko dikha); SET LOCAL ya connection parameter use karo.`,
    `**Pool se client leke release na karna.** Pool khaali ho jaata aur nayi requests timeout hoti hain; hamesha finally me release.`],
  quiz:[
    {q:`PostgreSQL ko pooler kyu chahiye?`, a:`**Har connection mehnga process** aur seema (default 100). Asli me har transaction par naya connection ~515 tps vs persistent ~45,000 tps, aur 110 clients se "too many clients already." Pooler kam connection par sabko baant deta.`},
    {q:`PgBouncer transaction mode me kya toot sakta?`, a:`**Session state** (SET leak), **prepared statements** (setting ke bina error), session advisory lock, LISTEN, temp tables. Asli me SET 7s doosre clients ko dikha.`}],
  recap:`Connection mehnga (~90 guna), max_connections seema. App pool (max, release, tx ke liye ek client). PgBouncer pool modes (transaction sabse aam), queue banta fail nahi. Transaction mode ke jaal: SET leak, prepared statements (max_prepared_statements). Prisma connection_limit/pgbouncer=true (verify). Pool size = chhota.`,
  can:[`App pool aur PgBouncer ka sahi size aur mode chun sakte ho.`, `Transaction mode ke jaal (SET leak, prepared statements) pehchaan sakte ho.`]},

{ i:11, slug:'replication-logical-vs-physical-read-replicas-streaming', icon:'copy', title:'Replication — logical vs physical, read replicas, streaming replication',
  hook:`Ek hi database **mar gaya** to? Ya **padhne wale bahut** ho gaye? **Replication:** **data ki copy doosre server par lagatar bhejna.** Do tarah: **physical** (**poora ka poora server ka byte-by-byte aaina**, read replica/failover ke liye) aur **logical** (**sirf chuni tables ke badlav**, alag version/alag schema/data pipeline ke liye). Asli me **dono banakar chalaye** (ek hi machine par, alag ports), **jaal ke saath.**`,
  points:[
    `**WAL (Write-Ahead Log):** **PostgreSQL har badlav pehle WAL me likhta**, phir table me. **Replication = ye WAL doosre server tak bhejna.** **Isi se crash recovery bhi.** [[wal_level]]: **replica** (default; **physical ke liye**), **logical** (**logical ke liye zyada jaankari**). **Asli me** [[alter system set wal_level = logical]] **ke baad RESTART zaruri** (verify karo: kuch settings restart maangti).`,
    `**Physical streaming replica (asli me banaya):** (1) primary par **pg_basebackup** [[pg_basebackup -h /tmp -p 5440 -D replica -R -X stream]] (**732 MB ki poori copy**, **-R** se **standby.signal + primary_conninfo** khud). (2) **Replica start (port 5441).** **Asli me primary par** [[select state, sync_state from pg_stat_replication]] -> **streaming, async**, **lag 0 bytes**; replica par [[pg_is_in_recovery()]] = **true.**`,
    `**Replica read-only (asli me):** primary par row daali, replica par **dikh gayi** (**hello**). **Replica par likhna:** **ERROR: cannot execute INSERT in a read-only transaction**; [[create table]] par bhi **same**. **Kaam:** **padhne ka bhaar (reports, search) replica par**, **primary sirf likhne.** **Failover:** primary gira to **replica ko [[pg_ctl promote]]** (asli me **promote ke baad [[pg_is_in_recovery()]] = f aur likhna chala**).`,
    `**Async ka jaal (replication lag):** **default async:** **primary commit pehle, replica baad me.** **Asli me** 20 lakh row ki table banate waqt **replica ka replay ~3.9 sec peeche** (**[[now() - pg_last_xact_replay_timestamp()]]**). **Isse:** **"abhi likha, replica par padha, nahi mila"** (**read-your-writes toot jaata**). **Aam load me ye chhota** (asli me 5 chhote insert **turant dikhe**, **local machine par**; **network par alag**). **Hal:** **likhne ke turant baad ka padhna primary se**, ya **sync replication** ([[synchronous_commit]], **likhna dheema**, **verify karo**), ya **replica ka lag dekho.**`,
    `**Split-brain (asli me):** **promote ke baad purana primary aur naya primary, dono alag chale**: **naye par 'after promote' row, purane par 0.** **Asli failover me purane primary ko BAND/fence karna zaruri**, **warna do primary alag data likhenge.** **Manual nahi: Patroni, managed (RDS/Cloud SQL/Supabase) khud karte** (verify karo).`,
    `**Replication slot:** **primary ko yaad rakhna ki replica kahan tak padh chuka**, **WAL tab tak rakhta.** **Khatra:** **replica gira aur slot chhoot gaya to primary ka disk WAL se bhar sakta** (**asli me ye nahi chalaya, verify karo**). **Monitor:** [[pg_replication_slots]]. **Replica par lambi query** primary ki **vacuum se takra sakti** (**hot_standby_feedback, max_standby_streaming_delay = 30s default asli me dikha**; verify karo).`,
    `**Logical replication (asli me banaya):** **PUBLISH/SUBSCRIBE.** primary par [[create publication pub for table lr, lr_nopk]]; doosre cluster par [[create subscription sub connection '...' publication pub]]. **Asli me: pehle poori initial copy (2 rows), phir live badlav** (insert 3, update, delete **seedha pahunche**). **Slot khud bana** ("created replication slot "sub""), plugin **pgoutput.**`,
    `**Logical ke niyam (asli me):** (1) **Table par PRIMARY KEY (ya REPLICA IDENTITY)** chahiye warna **UPDATE/DELETE par ERROR: cannot update table "lr_nopk" because it does not have a replica identity and publishes updates**; **hal: [[alter table ... replica identity full]]** (asli me chala). (2) **DDL (ALTER TABLE) replicate nahi hota!** **Primary par column jodi, subscriber ka worker rukk gaya: "logical replication target relation "public.lr" is missing replicated column: "extra""**; **subscriber par bhi column jodne ke baad khud aage badha.** (3) **Subscriber par likhna ho sakta** (read-only nahi) -> **takraav ka khatra.** (4) **Sequence, large objects** apne aap nahi (**verify karo**).`,
    `**Physical vs logical (kab kaun):** **Physical:** **poora cluster**, **same major version**, **read replica/failover/HA**, **tez, simple.** **Logical:** **chuni tables**, **alag major version me upgrade (kam downtime)**, **kisi doosre system (data warehouse, search) me badlav bhejna (CDC)**, **do-taraf ka sync (conflict ka jhanjhat)**, **par DDL aur sequences ka dhyan.** **Backup replication nahi:** **galti se DELETE bhi replica par chali jaati**, isliye **alag backup/PITR.**`,
    `**Kaise app me use:** **likhna primary, padhna replica** ( **read/write split** : app me do connection string, ya proxy, ORM ka replica plugin). **Replica ko kitna sach maanna** ye **lag par**. **Managed cloud me "read replica" ek click** (verify karo apne provider me).`,
    `**Galtiyan:** (1) **Replica ko backup samajhna.** (2) **Read-your-writes ke liye replica se padhna.** (3) **Lag na naapna.** (4) **Failover me purana primary band na karna.** (5) **Logical ki table bina PK.** (6) **Logical me DDL dono taraf na chalana.** (7) **Slot chhoot kar disk bhar jaana.** (8) **Alag major version par physical replica** (nahi chalta).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15, ek hi machine par ports 5440 aur 5441)
alter system set wal_level = logical;     -- restart ke baad (default: replica)

-- physical replica
-- pg_basebackup -h /tmp -p 5440 -D replica -R -X stream -P       (732 MB, -R: standby.signal + primary_conninfo)
-- pg_ctl -D replica -o "-p 5441" start
select state, sync_state, pg_wal_lsn_diff(sent_lsn, replay_lsn) as lag_bytes from pg_stat_replication;
--  streaming | async | 0
-- replica par:
select pg_is_in_recovery();                         -- t
insert into rp(v) values ('x');                     -- ERROR: cannot execute INSERT in a read-only transaction
-- 20 lakh row ka bulk write -> replica replay ~3.9 s peeche
select now() - pg_last_xact_replay_timestamp();
-- pg_ctl -D replica promote   -> pg_is_in_recovery() = f, likhna chalta (par purana primary alag chalta raha = split-brain)

-- logical replication
-- primary:
create publication pub for table lr, lr_nopk;
-- subscriber (alag cluster/db):
create subscription sub connection 'host=/tmp port=5440 dbname=sqlstudy user=postgres' publication pub;
--  NOTICE: created replication slot "sub" on publisher
update lr_nopk set b = 'y';
--  ERROR: cannot update table "lr_nopk" because it does not have a replica identity and publishes updates
alter table lr_nopk replica identity full;         -- ab chalta
-- DDL replicate nahi: primary par alter table lr add column extra int
--  subscriber log: ERROR: logical replication target relation "public.lr" is missing replicated column: "extra"`, note:`Physical aur logical, dono asli PostgreSQL 16.15 par ek hi machine ke do clusters par chale (network lag/real failover/Patroni nahi). Replication slot se disk bharne ka haal, sync replication aur sequence ka behaviour maine nahi chalaya: verify karo.`},
  mistakes:[
    `**Replica ko backup maan lena.** Galti se chalayi DELETE ya DROP bhi replica par pahunch jaati hai; alag backup aur PITR rakho.`,
    `**Logical replication me DDL ko saath replicate hone ki ummeed.** ALTER TABLE apne aap nahi jaata (asli me subscriber ka worker "missing replicated column" par ruka); dono taraf column jodo.`],
  quiz:[
    {q:`Physical aur logical replication me fark?`, a:`**Physical:** poore cluster ka WAL aaina, same major version, read replica/failover. **Logical:** chuni tables ke badlav (publish/subscribe), alag version/CDC ke liye; DDL, sequences aur PK ka dhyan.`},
    {q:`Async replica par "abhi likha, nahi mila" kyu?`, a:`**Replication lag:** primary commit pehle karta, replica baad me replay. Asli me bulk write ke waqt replay ~3.9 sec peeche. Turant ka padhna primary se.`}],
  recap:`WAL. Physical streaming replica (pg_basebackup -R, read-only, promote). Async lag, split-brain. Slot. Logical (publication/subscription, PK/replica identity, DDL replicate nahi). Kab kaun. Replica backup nahi. Read/write split.`,
  can:[`Physical replica aur logical replication ki bunyadi setup samjha sakte ho.`, `Lag, split-brain aur DDL ke jaal pehchaan kar sahi replication chun sakte ho.`]},

{ i:12, slug:'partitioning-range-list-hash-for-large-tables', icon:'columns', title:'Partitioning — range, list, hash — for large tables',
  hook:`Bahut bada table (logs ke arabon rows) ko **mahine-wise alag chhoti tables me baant do**, par **bahar se ek hi table dikhe.** **Partitioning** ye karta. **Fayda:** **query sirf zaroori hisse padhe (partition pruning)** aur **purana data hataana bijli ki tarah tez** (**partition hi gira do, DELETE nahi**). Asli me 30 lakh rows ke logs par chalaya: **DELETE 1 sec vs DROP 14 ms.**`,
  points:[
    `**Range partitioning (sabse aam, time-series):** [[create table logs(... ts timestamptz not null, ...) partition by range (ts)]], phir [[create table logs_2026_01 partition of logs for values from ('2026-01-01') to ('2026-02-01')]] (**[ se ) tak**). **Asli me 30 lakh rows teen mahine:** **jan 1,339,199, feb 1,209,600, mar 451,201** (**tableoid::regclass se dekha**). **Bahar se [[select * from logs]] ek hi table.**`,
    `**Partition pruning (asli faida):** [[where ts >= '2026-02-10' and ts < '2026-02-11']] -> **plan me sirf logs_2026_02 par Index Only Scan**, **baaki partition chhue hi nahi.** **Jaal (asli me):** (1) [[where level = 'error']] (**partition key nahi**) -> **sab partitions Parallel Seq Scan.** (2) [[where date_trunc('day', ts) = ...]] (**key par function**) -> **sab partitions** (pruning nahi). **Niyam: filter partition key par, seedhe (range/=) likho.**`,
    `**Default partition (asli me):** **range se bahar ki row insert:** **ERROR: no partition of relation "logs" found for row / DETAIL: Partition key of the failing row contains (ts) = (2027-01-01...)**. **Hal:** [[create table logs_default partition of logs default]] (**asli me wo row default me gayi**). **Par** default me **bahut row jama hone ka matlab** "naya partition banana bhool gaye"; **monitor**, aur **naya partition peshgi banao** (cron/pg_partman, **verify karo**).`,
    `**Purana data hataana (sabse bada fayda):** **asli me ek mahine (13.4 lakh rows) ka [[delete from logs where ...]] ~1.0 sec** (aur **vacuum ka bojh, bloat**), jabki [[alter table logs detach partition logs_2026_03]] **~1.2 ms** aur [[drop table logs_2026_03]] **~14 ms.** **Retention (90 din ka data)** partition se. **detach karke archive (dump/cold storage) phir drop** bhi.`,
    `**Primary key/unique ka niyam (asli me jaal):** **partitioned table par PK/UNIQUE me partition key ZARUR** hona chahiye: **asli me [[primary key (id)]] / [[unique index on logs(id)]] par ERROR: unique constraint on partitioned table must include all partitioning columns / DETAIL: UNIQUE constraint on table "logs" lacks column "ts"**. **Isliye** [[primary key (id, ts)]]. **Matlab: poori table me id ki global uniqueness database nahi lagayega** (sirf per-partition) -> **UUID/identity se khud sambhalo.** **FK:** **doosri table se partitioned table par FK me bhi dhyan** (verify karo apne version me).`,
    `**List aur Hash:** **LIST:** [[partition by list (city)]] + [[for values in ('Pune')]] (**sheher/region/tenant**). **HASH:** [[partition by hash (id)]] + [[for values with (modulus 3, remainder 0)]] -> **barabar baantna.** **Asli me 30,000 rows:** **9937 / 10148 / 9915** (lagbhag barabar). **Pruning:** [[where id = 77]] -> **sirf ek partition (byh2)**; [[where v = 'x']] (key nahi) -> **teeno.** **Hash kab:** **"kaunsa partition" ka koi natural key nahi, bhaar baantna** (**range-delete ka faida nahi**).`,
    `**Kab partition karo (aur kab nahi):** **Table bahut bada (aam taur par 10s-100s GB / karod rows)** aur **(1) query aksar partition key se (time)**, **(2) purana data hataana/archive**, **(3) vacuum/index bada.** **Chhoti table ya partition key se na chalne wali query ho to bekaar:** **zyada partitions = planning ka bojh.** **Pehle index aur EXPLAIN**, **partition baad me.** **Partitions ki ginti sine-bound** (**hazaaron nahi**, verify karo).`,
    `**Index aur maintenance:** [[create index on logs(ts)]] **partitioned table par har partition par index banata** (asli me). **Naya partition khud index le leta.** **Attach/detach:** **purani table ko partition bana lo** ([[attach partition]]) **bina bhare** (CHECK pehle se laga ho to **tez**, verify karo). **Vacuum/analyze** **har partition ka alag** (chhote -> tez).`,
    `**Galtiyan:** (1) **Chhoti table partition karna.** (2) **Partition key par filter na likhna / function lagana** (pruning nahi). (3) **PK me key na daalna.** (4) **Naya partition peshgi na banana (default me bharna).** (5) **Bahut zyada chhote partitions.** (6) **Purana data DELETE se hataana.** (7) **Hash ko time-series par.** (8) **Partition ke baad EXPLAIN na dekhna.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
create table logs(id bigint generated always as identity, ts timestamptz not null, level text, msg text,
                  primary key (id, ts)) partition by range (ts);
create table logs_2026_01 partition of logs for values from ('2026-01-01') to ('2026-02-01');
create table logs_2026_02 partition of logs for values from ('2026-02-01') to ('2026-03-01');
create table logs_2026_03 partition of logs for values from ('2026-03-01') to ('2026-04-01');
-- 30 lakh rows: jan 1,339,199 | feb 1,209,600 | mar 451,201

insert into logs(ts, level, msg) values ('2027-01-01', 'info', 'far');
--  ERROR: no partition of relation "logs" found for row
create table logs_default partition of logs default;       -- ab chalta

explain select count(*) from logs where ts >= '2026-02-10' and ts < '2026-02-11';   -- sirf logs_2026_02
explain select count(*) from logs where level = 'error';                           -- sab partitions
explain select count(*) from logs where date_trunc('day', ts) = '2026-02-10';       -- sab partitions (function)

create unique index on logs (id);
--  ERROR: unique constraint on partitioned table must include all partitioning columns

delete from logs where ts >= '2026-01-01' and ts < '2026-02-01';     -- ~1.0 s (13.4 lakh rows)
alter table logs detach partition logs_2026_03;                       -- ~1.2 ms
drop table logs_2026_03;                                              -- ~14 ms

create table byh(id int, v text) partition by hash (id);
create table byh0 partition of byh for values with (modulus 3, remainder 0);   -- ... 9937 / 10148 / 9915 rows`, note:`Sab output aur timing asli PostgreSQL 16.15 par ek local run ke hain. pg_partman, attach partition ki speed, FK ke niyam aur hazaaron partitions ka planning bojh maine nahi chalaya: verify karo.`},
  mistakes:[
    `**Partition key par function lagakar filter likhna.** date_trunc('day', ts) = ... par asli me sab partitions padhe gaye; ts ko seedhe range me filter karo.`,
    `**Purana data DELETE se hataana jab partition ho sakta ho.** Asli me 13.4 lakh rows ka DELETE ~1.0 sec (aur vacuum bojh), detach+drop ~15 ms.`],
  quiz:[
    {q:`Partition pruning kya aur kab nahi chalti?`, a:`Query sirf zaroori partition padhe. **Filter partition key par seedhe** ho tab; **key na ho (level='error') ya key par function ho (date_trunc)** to **sab partitions** padhe jaate (asli me dikha).`},
    {q:`Partitioned table par PRIMARY KEY (id) kyu nahi chalti?`, a:`**Partition key (ts) PK/UNIQUE me zaroor** hona chahiye: asli me "unique constraint on partitioned table must include all partitioning columns." Isliye primary key (id, ts).`}],
  recap:`Range (time), list (region/tenant), hash (barabar). Pruning (key par seedha filter). Default partition. DROP/DETACH se tez retention (DELETE ~1 s vs ~15 ms). PK me partition key. Kab nahi: chhoti table. Peshgi partitions, EXPLAIN.`,
  can:[`Range partitioned logs table bana kar partition pruning aur retention samjha sakte ho.`, `Partition ke niyam (PK me key, default partition) aur kab partition na karein ye bata sakte ho.`]},

{ i:13, slug:'pg-stat-statements-identify-slow-queries-in-production', icon:'activity', title:'pg_stat_statements — identify slow queries in production',
  hook:`Production me **hazaaron alag queries** chalti hain, **kaun dheema?** Ek-ek EXPLAIN karna mumkin nahi. **pg_stat_statements** ek extension hai jo **har tarah ki query ke liye ginti, kul time, ausat time, rows** jodta rehta: **bijli ke meter ki tarah: kaunsa device kitna khaata.** Sabse upar wali "**kul time**" wali query **pehle sudharo.** Asli me chalakar dekha.`,
  points:[
    `**Setup (asli me):** (1) [[shared_preload_libraries = 'pg_stat_statements']] (**postgresql.conf / alter system**), (2) **RESTART**, (3) [[create extension pg_stat_statements]] (**us database me**). **Bina restart/preload ke extension khaali.** **Managed cloud me aksar already chalu** (verify karo).`,
    `**Query "normalize" hoti:** **alag-alag value wali ek hi query ek ginti me.** **Asli me** [[where email = 'u1000@x.com']] ... [[u30000@x.com]] **30 alag query ek hi** [[select count(*) from ix where email=$1]] (**calls = 30**). **Sensitive value stats me nahi dikhti** (parameters $1).`,
    `**Sabse kaam ka query (top by total time):** [[select calls, total_exec_time, mean_exec_time, rows, query from pg_stat_statements order by total_exec_time desc limit 10]]. **Asli me:** **city/status/amount wali: calls 3, total 85.2 ms, mean 28.4 ms**; **order by amount limit: 1 call, 44.7 ms**; **email wali: 30 calls, total 2.1 ms, mean 0.069 ms**; **join wali: 5 calls, 0.3 ms.** **Seekh:** **top par wo jisne kul sabse zyada waqt liya**, **jaruri nahi sabse dheema ek call.** **Dhyan:** **mean kam par calls lakhon** = **bada kul bojh**; **mean bada par kabhi-kabhi** = **chhota bojh.**`,
    `**Kya dekhein (columns):** [[calls]] (kitni baar), [[total_exec_time]] (**kul ms**), [[mean_exec_time]], [[stddev_exec_time]] (**asthir? kabhi tez kabhi dheema**), [[rows]] (**kul row**), [[shared_blks_hit / shared_blks_read]] (**cache se vs disk se**). **Asli me email query: hit 79, read 41 (hit ~65.8%)**; **cache hit% kam** to **disk bhaari.** **Aur:** [[temp_blks_written]] (**sort/hash disk par spill**), [[wal_bytes]] (**likhne ka bojh**), [[plans]]/[[total_plan_time]] (**planning ka waqt**; **track_planning** chalu ho to).`,
    `**Workflow (roz ka):** (1) **top 10 by total_exec_time.** (2) **Us query ko app/ORM me dhoondo.** (3) **Parameter ke saath [[EXPLAIN (ANALYZE, BUFFERS)]]** (pichhla topic). (4) **Index/rewrite/cache.** (5) **[[pg_stat_statements_reset()]]** (**naapne se pehle**), **fir naapo**. **Asli me** reset karke naya workload chalakar saaf aankde mile. **Ek hi query ke fark** ke liye **pehle-baad ka mean** milao.`,
    `**Seema aur settings (asli me):** [[pg_stat_statements.max]] = **5000** (**kitni alag query yaad**; **zyada alag query se purani nikal jaati**), [[pg_stat_statements.track]] = **top** (sirf top-level; **all** me function ke andar ki bhi). **Normalize ka matlab ORM ke har variant (IN list ki lambai badalne par alag query) alag dikh sakti** (verify karo).`,
    `**Slow query log:** [[log_min_duration_statement = '50ms']] -> **asli me 63.8 ms wali query log me aayi:** [[LOG: duration: 63.825 ms statement: select count(*) from ix where city='Pune' ...]]. **Fark:** **log = ek-ek lamba call (asli parameter ke saath)**, **pg_stat_statements = jama aankde.** **Dono saath.** **auto_explain** (**dheemi query ka plan khud log**, extension; verify karo). **Log me parameters** hone se **sensitive data ka dhyan.**`,
    `**Abhi chalti query (live):** [[pg_stat_activity]] (state, wait_event, query_start): **lambi chalti ya atki query**: [[now() - query_start]]. **Atke hue ko** [[pg_cancel_backend]] / [[pg_terminate_backend]] (**dhyan se**). **Locks ke liye** [[pg_locks]] (pichhla locking topic).`,
    `**Aur tools:** **pgBadger** (log ka report), **pganalyze, Datadog, Grafana + postgres_exporter** (**dashboards**, Stage 2.5 ka monitoring), **managed cloud ka Performance Insights** (verify karo). **pg_stat_statements** hi **sab ki neev.**`,
    `**Galtiyan:** (1) **Extension bina preload/restart.** (2) **Sirf sabse dheemi single call dekhna** (kul time bhoolna). (3) **Reset kiye bina aankdon ka matlab.** (4) **Normalize ko na samajhna.** (5) **Slow log me sensitive parameters.** (6) **Bina EXPLAIN ke index laga dena.** (7) **max bahut chhota.** (8) **Production me log_min_duration_statement = 0** (log bhar jaayega).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
alter system set shared_preload_libraries = 'pg_stat_statements';
alter system set log_min_duration_statement = '50ms';
-- RESTART ke baad:
create extension pg_stat_statements;
select pg_stat_statements_reset();

-- workload chalayi (email x30, city/status x3, order by x1, join x5), phir:
select calls, round(total_exec_time::numeric,1) as total_ms, round(mean_exec_time::numeric,3) as mean_ms, rows,
       left(regexp_replace(query, '\\s+', ' ', 'g'), 70) as q
from pg_stat_statements where query not ilike '%pg_stat_statements%' order by total_exec_time desc limit 6;
--  3  | 85.2 | 28.414 | 3 | select count(*) from ix where city=$1 and status=$2 and amount>$3
--  1  | 44.7 | 44.667 | 5 | select * from ix order by amount desc, id limit $1
--  30 |  2.1 |  0.069 | 30 | select count(*) from ix where email=$1
--  5  |  0.3 |  0.065 | 5  | select count(*) from users u join orders o on o.amount > $1

show pg_stat_statements.max;     -- 5000
show pg_stat_statements.track;   -- top
-- log me: LOG: duration: 63.825 ms  statement: select count(*) from ix where city='Pune' and status='failed' and amount>9000

select pid, state, now() - query_start as running, left(query,40) from pg_stat_activity where state <> 'idle';`, note:`Sab output asli PostgreSQL 16.15 par chale. auto_explain, track_planning, PgBadger aur managed-cloud tools maine yahan nahi chalaye: verify karo.`},
  mistakes:[
    `**Sirf sabse dheemi ek call dekhna.** Kul bojh calls x mean hota hai; total_exec_time se sort karo (asli me 30 chhoti calls ke mukable 3 bhaari calls upar aayi).`,
    `**pg_stat_statements ko preload aur restart ke bina chalu samajhna.** shared_preload_libraries me daalke restart karna padta, phir hi create extension kaam karta hai.`],
  quiz:[
    {q:`pg_stat_statements me sabse pehle kaunsa column dekhte?`, a:`**total_exec_time** (kul waqt) se sort: sabse zyada kul bojh wali query pehle sudharo. Asli me city/status wali 3 calls ne 85.2 ms liye.`},
    {q:`pg_stat_statements aur slow query log me fark?`, a:`**pg_stat_statements:** jama aankde (ginti, ausat), normalized query. **Slow log:** ek-ek lambi call asli parameters ke saath. Dono saath kaam ke.`}],
  recap:`Preload + restart + create extension. Normalize ($1). total_exec_time, mean, calls, stddev, blks hit/read. Workflow: top -> EXPLAIN -> sudhaaro -> reset aur naapo. max/track. log_min_duration_statement. pg_stat_activity (live). Dashboards.`,
  can:[`pg_stat_statements chalu karke sabse bhaari queries dhoondh sakte ho.`, `Slow log, pg_stat_activity aur EXPLAIN ko milakar dheemi query sudhaarne ka workflow bata sakte ho.`]},
];
