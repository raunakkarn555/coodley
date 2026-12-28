// Stage 3.3 · Chapter c3-3-1 Schema Design & Performance · topics 9-11
const NOTE = 'Sab output asli PostgreSQL 16.15 par chale (2-core, 8 GB sandbox). Timing aapki machine par alag aayegi, par anupaat aur seekh wahi rahegi.';
module.exports = [
{ i:9, slug:'audit-tables-track-who-changed-what-and-when', icon:'history', title:'Audit tables — track who changed what and when',
  hook:`**Bank ka passbook**: har len-den ki entry, **kisne, kab, kya badla.** Database me bhi **audit table** jo har badlav ka **pehle-baad ka roop, kaun aur kab** likhti hai. **Galti ya dhokhadhadi pakadne, compliance, "ye credit kisne badla?"** ke liye. Asli me **trigger se jsonb me old/new row**, **kaun (app.user) transaction-local setting se**, **bina badlav wala update skip**, aur **keemat: 1 lakh updates ~307 ms se ~1978 ms (~6.4 guna), 2 lakh audit rows = 43 MB.**`,
  points:[
    `**Audit table kya rakhe:** **kya (table, row id)**, **kaun sa kaam (I/U/D)**, **pehle ka roop (old)**, **baad ka roop (new)**, **kisne (user)**, **kab (timestamp)**, **kis transaction ka (txid)**. **Asli me:** [[audit_log(id, tbl, row_id, op, old_row jsonb, new_row jsonb, changed_by, changed_at, txid)]]. **jsonb me poori row: table ke columns badle to bhi audit table nahi tootti** (har table ke liye ek hi structure).`,
    `**Trigger se (sabse aam):** [[CREATE TRIGGER cust_audit AFTER INSERT OR UPDATE OR DELETE ON cust FOR EACH ROW EXECUTE FUNCTION audit()]]. **Function me:** INSERT par [[to_jsonb(NEW)]], UPDATE par OLD aur NEW dono, DELETE par [[to_jsonb(OLD)]]. **Fayda: kisi bhi raaste se (app, psql, doosra service) badlav pakda jaata** (app me likhne se behtar). **Trigger isi transaction me: rollback hua to audit bhi gayab, commit hua to dono.** (Pichhle chapter ke trigger functions.)`,
    `**Asli audit (customer Asha):** **admin ne insert (Pune, credit 100), credit 150 kiya; ravi ne city Delhi kiya aur row delete.** **[[audit_log]] me 4 entries (asli me):** I (new city Pune, credit 100) -> U (credit 100 se 150, by admin) -> U (city Pune se Delhi, by ravi) -> D (old city Delhi, by ravi). **"Credit kisne badla?"** [[where new_row->>'credit'='150' and op='U']] -> **admin@x.com** (asli me).`,
    `**"Kaun" kaise jaane:** **database ko app ka user nahi pata (sirf DB role).** **Hal: transaction ke shuru me app set kare:** [[SELECT set_config('app.user', 'admin@x.com', true)]] (**true = sirf is transaction ke liye**: pooling me doosre request ko leak nahi hota), trigger me [[current_setting('app.user', true)]] (**true = na ho to NULL, error nahi**). **Asli me:** setting na ho to **changed_by NULL** aayi (insert X). **App me har request ke transaction me set_config lagana** (middleware/ORM hook; Prisma $extends/transaction me; verify karo). **Session-level set (false) pooled connection par leak: RLS topic ka asli jaal.**`,
    `**Bina badlav ka update skip (asli me):** [[if to_jsonb(NEW) <> to_jsonb(OLD) then insert ...]]: **credit 150 do baar set kiya, audit me sirf ek U (doosri entry nahi)**. **Shor kam, jagah bachi.** **Sirf kuch columns ka audit** ho to unka tulna ([[NEW.credit IS DISTINCT FROM OLD.credit]]).`,
    `**Keemat (asli me):** **1 lakh rows ka UPDATE: bina trigger ~307 ms, audit trigger ke saath ~1978 ms (~6.4 guna)** (har row par ek aur INSERT + 2 jsonb). **Audit table 2 lakh entries = 43 MB** (**~215 byte/entry**): **tezi se badhti.** **Hal:** (1) **sirf zaroori tables/columns.** (2) **audit table partition (mahine-wise; pichhle partitioning chapter) aur purani archive.** (3) **bulk load/migration me trigger band (soch-samajh kar).** (4) **purani entries ka retention.**`,
    `**Audit ko surakshit rakho:** **audit table me app ka role sirf INSERT kar sake (UPDATE/DELETE nahi)**: [[REVOKE UPDATE, DELETE ON audit_log FROM app_user]]. **Warna dhokhebaaz apne nishaan mita de.** **Aur kadi suraksha:** **alag database/append-only store/WORM storage** (compliance ke liye; verify karo). **Hash-chain (har entry me pichhli ka hash)** tamper-evident (docs).`,
    `**Doosre tareeke (docs; maine nahi chalaye):** (1) **pgaudit extension** (statement-level logging, compliance), (2) **temporal tables / history table** (har row ki versions, "us tareekh ko row kaisi thi"), (3) **Event sourcing** (badlav hi sach ka srot), (4) **CDC/Debezium se bahar stream**, (5) **ORM hooks / app-level audit** (aasan par raaste se bahar ke badlav miss), (6) **MongoDB change streams** (pichhla chapter).`,
    `**Audit vs soft delete vs logging:** **Audit:** "kisne kya badla" itihaas. **Soft delete:** "hata hua dikhta nahi par row hai" (undo). **Application log:** debug/kaarya ka lekha, **sahi/poora nahi, badalne layak.** **Zaroori business badlav (paisa, permissions, personal data) ka audit; sab kuch nahi.**`,
    `**Kya audit karein:** **paisa/balance, permissions/roles, personal data, status badlav (order, KYC), settings.** **Kya nahi:** **bahut tezi se badalne wale (heartbeat, counters)**, **bulk temporary data.** **Privacy: audit me password/hash/personal data (PII) bhi na rakho/mask** (to_jsonb poori row le leta: columns hatao; verify karo).`,
    `**Padhna/jawab dena:** **row ka itihaas:** [[select * from audit_log where tbl='cust' and row_id=1 order by id]]. **Kisi samay ki sthiti:** audit se peeche chalkar (ya temporal). **Index:** [[(tbl, row_id)]] aur [[changed_at]], warna dheema (audit table bahut badi).`,
    `**Galtiyan:** (1) **Audit sirf app code me (raaste se bahar badlav miss).** (2) **"Kaun" ka koi tareeka nahi (changed_by khaali).** (3) **Session-level set_config (pooling me leak).** (4) **Audit table par UPDATE/DELETE ki ijazat.** (5) **Sab tables par audit (bhaari).** (6) **Bina badlav ke bhi entries.** (7) **PII/password ka audit me rakhna.** (8) **Audit table par index/retention na rakhna.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15
create table audit_log(id bigserial primary key, tbl text not null, row_id int, op text not null,
  old_row jsonb, new_row jsonb, changed_by text, changed_at timestamptz not null default now(), txid bigint default txid_current());

create function audit() returns trigger language plpgsql as $$
begin
  if tg_op='INSERT' then
    insert into audit_log(tbl,row_id,op,new_row,changed_by) values (tg_table_name,new.id,'I',to_jsonb(new),current_setting('app.user',true));
  elsif tg_op='UPDATE' then
    if to_jsonb(new) <> to_jsonb(old) then                                  -- bina badlav: skip
      insert into audit_log(tbl,row_id,op,old_row,new_row,changed_by) values (tg_table_name,new.id,'U',to_jsonb(old),to_jsonb(new),current_setting('app.user',true));
    end if;
  else
    insert into audit_log(tbl,row_id,op,old_row,changed_by) values (tg_table_name,old.id,'D',to_jsonb(old),current_setting('app.user',true));
  end if; return null; end $$;
create trigger cust_audit after insert or update or delete on cust for each row execute function audit();

begin; select set_config('app.user','admin@x.com',true);      -- true = sirf is transaction ke liye
  insert into cust(name,city,credit) values ('Asha','Pune',100);
  update cust set credit=150 where id=1;  update cust set credit=150 where id=1;   -- doosra: audit nahi
commit;
begin; select set_config('app.user','ravi@x.com',true); update cust set city='Delhi' where id=1; delete from cust where id=1; commit;
-- audit_log: I (Pune,100) -> U (100->150, admin) -> U (Pune->Delhi, ravi) -> D (ravi)

-- keemat: 1 lakh rows UPDATE   bina trigger ~307 ms   |   trigger ke saath ~1978 ms (~6.4x)
-- 2 lakh audit entries = 43 MB`, note:NOTE},
  mistakes:[
    `**Audit sirf application code me likhna.** psql, doosra service ya migration se hue badlav miss ho jaate hain; database trigger har raaste ka badlav pakadta hai.`,
    `**Audit table par app role ko UPDATE/DELETE dena.** Dhokhebaaz apne nishaan mita sakta hai; sirf INSERT (aur read) do.`],
  quiz:[
    {q:`Trigger ko "kaun" kaise pata chale?`, a:`App har transaction me **set_config('app.user', ..., true)** (transaction-local) lagaye, trigger **current_setting('app.user', true)** padhe. Session-level set pooling me leak hota.`},
    {q:`Audit ki keemat?`, a:`**Likhna dheema** (asli me 1 lakh updates ~307 ms se ~1978 ms) aur **table tezi se badhti** (2 lakh entries 43 MB). Sirf zaroori tables/columns, partition/retention.`}],
  recap:`Audit table (tbl, row_id, op, old/new jsonb, kaun, kab, txid). Trigger. Asli 4 entries. set_config transaction-local. Bina badlav skip. Keemat 6.4x, 43 MB. Surakshit (INSERT-only). pgaudit/temporal/event sourcing. Kya audit karein. Padhna/index.`,
  can:[`Trigger se jsonb audit table bana kar kisne-kya-badla jawab de sakte ho.`, `Audit ki keemat aur suraksha (INSERT-only, PII) ka dhyan rakh sakte ho.`]},

{ i:10, slug:'multi-tenancy-shared-schema-tenant-id-separate-schema-separate-database', icon:'users', title:'Multi-tenancy — shared schema (tenant_id), separate schema, separate database',
  hook:`SaaS me **ek hi app kai companies (tenants) ko** chalata, jaise **ek society ki building me kai flats**: sabki apni cheez, par dhaancha ek. **Teen tareeke:** **shared schema (sab ek table, tenant_id column)**, **separate schema (har tenant ka apna schema)**, **separate database (har ka apna database)**. Asli me **teeno ka kharcha**: **shared me tenant_id bhoolne par 10 lakh rows leak**, **200 schemas x 5 tables = 1000 tables 2 sec me aur migration har schema me**, aur **search_path se tenant badalna.**`,
  points:[
    `**Sawal:** **ek tenant ka data doosre ko kabhi na dikhe (isolation)**, **par kharcha kam (cost)** aur **kaam chalana aasan (operations).** **Teen tareeke is trade-off ke alag-alag bindu.**`,
    `**1) Shared schema + tenant_id (sabse aam, sabse sasta):** **ek hi table, har row me [[tenant_id]].** **Asli me:** [[inv(id, tenant_id, item, qty)]], 10 lakh rows, 1000 tenants. **Index: [[(tenant_id, id)]]**. **Query: [[where tenant_id=7]] -> 1000 rows ~2.4 ms; [[order by id limit 10]] index scan ~0.04 ms.** **Fayda: ek hi schema = migration ek baar, chhota kharcha, lakhon tenant tak.** **Unique per tenant:** [[UNIQUE (tenant_id, code)]] (asli me dono tenant ka "gold" plan chal gaya).`,
    `**Shared ka sabse bada khatra (asli me):** **tenant_id filter bhoolne par:** [[select count(*) from inv]] -> **10,00,000 (saare tenants ka data!)** (~43 ms). **Ek galat query = data leak = bahut bada bug.** **Hal:** (1) **har query me tenant_id ek jagah se (ORM scope/extension; pichhle Prisma extension ka nested-include jaal yaad rakho).** (2) **RLS (agla topic): database khud rokta.** (3) **Code review/tests (kisi tenant ka data doosre se na dikhe).**`,
    `**Shared ke aur jaal:** (1) **Noisy neighbour: ek bada tenant sab ko dheema** (asli me data barabar baanta; asli me ek tenant 10x bada hota to index/cache par asar). (2) **Tenant ka data hatana/export mushkil** (ek table se nikalna). (3) **Har tenant ka alag backup/restore mushkil.** (4) **Har table me tenant_id, har index me pehle.** (5) **FK me bhi tenant_id (composite FK) taaki doosre tenant ki row se na jude.**`,
    `**2) Schema per tenant (beech ka raasta):** **ek database, har tenant ka apna schema (namespace) jisme usi tarah ke tables.** **Asli me:** [[t1..t200]] **schemas x 5 tables = 1000 tables ~1.98 sec me bane**, **khaali par 16 MB (~16 kB har table)**. **Tenant badalna: [[SET search_path = t7]]** (**asli me t7 me Asha dikha, t8 khaali**): **ek hi SQL ("select * from users"), schema se alag data.** **Fayda: bahut achha isolation, tenant ka export/hatana/backup aasan (pg_dump -n), per-tenant badlav.** **Keemat:** **tables ki sankhya badhti**: **10,000 tenants x 50 tables = 5 lakh tables: PostgreSQL ka catalog/planner/pg_dump/autovacuum dheema (docs; maine napa nahi, verify karo).**`,
    `**Schema-per-tenant ke jaal:** (1) **Migration har schema me chalani:** **asli me ek [[ALTER TABLE ... ADD COLUMN]] 200 schemas par loop me ~9.4 ms (chhota, nullable)**, par **10,000 schemas par har ALTER ke saath lock-queue ka jaal (migrations topic)**; **kuch schemas me fail ho to adha-adhoora** (versions alag): **migration ka status har schema ka track karo.** (2) **search_path galat/leak (pooling transaction mode me session state: [[SET LOCAL search_path]] transaction me).** (3) **Connection pool ek (schema badalna), par prepared statements/plan cache sambhal ke.** (4) **ORM support kamzor ho sakta (Prisma schema-per-tenant: verify karo).**`,
    `**3) Database per tenant (sabse alag):** **har tenant ka apna database (ya apna instance).** **Fayda: sabse achha isolation (security/compliance, data residency), alag backup/restore/upgrade, bade tenant ko alag server, noisy neighbour nahi.** **Keemat: sabse mehnga**; **har database ka apna connection pool (1000 tenants = 1000 pools, max_connections ka sankat)**, **migration har database me**, **monitoring/operations bhari**, **cross-tenant reporting mushkil.** **Kab: kam par bade/regulated tenants (bank, hospital), enterprise plans.** **Asli me maine kai database nahi chalaye (sandbox seema), ye docs ka sarvamaanya vishleshan hai: verify karo.**`,
    `**Tulna (ek nazar):** **Isolation:** shared kam < schema < database. **Kharcha/density:** shared sabse sasta, database sabse mehnga. **Migration:** shared aasan, baaki har ek me. **Tenant ka export/hatana:** shared mushkil, baaki aasan. **Tenant sankhya:** shared lakhon, schema hazaaron, database sau-hazaar tak. **Cross-tenant query/analytics:** shared aasan, baaki mushkil.`,
    `**Hybrid (aam bade SaaS me):** **chhote tenants shared schema me, bade/enterprise tenants alag schema/database me.** **Tenant ko "tier" ke hisaab se rakho aur app ek router se sahi connection/schema le.** **Ye pehle se soch kar abstraction rakho.**`,
    `**Tenant kaise pehchane:** **subdomain (acme.app.com), custom domain, JWT claim (tenant_id), header.** **Login ke baad token se tenant_id (user ke saath bandha), URL se bharosa nahi** (user doosre ka subdomain likh ke ghus na jaye). **Authorization me hamesha "user is tenant ka sadasya" jaanch** (JWT/auth chapter).`,
    `**Chunav ka sujhav:** **zyadatar naye SaaS: shared schema + tenant_id + RLS (sasta, sambhalna aasan, kadi suraksha).** **Zyada isolation/compliance chahiye: schema ya database per tenant.** **Pehle se bade enterprise ko bechna hai: database per tenant ki yojna.** **Migrate karna kathin hota, isliye shuru me tay kar lo.**`,
    `**Galtiyan:** (1) **Shared me tenant_id filter bhoolna (asli me 10 lakh leak).** (2) **Index me tenant_id pehle na rakhna.** (3) **Unique/FK me tenant_id na jodna.** (4) **Schema-per-tenant me hazaaron tables ka asar na sochna.** (5) **Migration har schema ka status track na karna.** (6) **URL/subdomain se tenant par bharosa.** (7) **Database-per-tenant bina connection hisaab.** (8) **Bina soche "ek hi tareeka sab ke liye".**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15
-- 1) shared schema
create table inv(id bigserial primary key, tenant_id int not null, item text, qty int);   -- 10 lakh rows, 1000 tenants
create index inv_tenant on inv(tenant_id, id);
select count(*) from inv where tenant_id = 7;        -- 1000   (~2.4 ms)
select count(*) from inv;                            -- 1000000  <- tenant_id bhoola: SAB ka data (~43 ms)
create table plan(tenant_id int, code text, unique (tenant_id, code));
insert into plan values (1,'gold'),(2,'gold');       -- dono chale (per-tenant unique)

-- 2) schema per tenant: 200 schemas x 5 tables
do $$ declare i int; begin for i in 1..200 loop
  execute format('create schema t%s', i);
  execute format('create table t%s.users(id serial primary key, name text)', i);
  -- orders, items, logs, settings ...
end loop; end $$;                                    -- ~1.98 s ; 1000 tables ; ~16 MB khaali
insert into t7.users(name) values ('Asha');
set search_path = t7; select * from users;           -- Asha
set search_path = t8; select * from users;           -- (khaali)
-- har schema me migration (loop): add column phone -> 200 schemas par ~9.4 ms (chhota nullable)

-- 3) database per tenant: har tenant ka alag database + alag connection pool (maine nahi chalaya)`, note:NOTE+' Database-per-tenant aur 10,000 schemas jaisa bada scale maine nahi napa; wo docs/aam jaankari ke hisaab se hai: verify karo.'},
  mistakes:[
    `**Shared schema me kisi query me tenant_id filter bhool jana.** Asli me count(*) ne 10 lakh rows (sab tenants ka data) gin diye; ORM scope, RLS aur tests se tenant_id lagu karao.`,
    `**Schema-per-tenant me hazaaron tenants ke tables aur har-schema migration ka asar na sochna.** Catalog/pg_dump/autovacuum dheema hota hai aur migration adhoori rah sakti hai; status track karo.`],
  quiz:[
    {q:`Teen multi-tenancy tareeke aur trade-off?`, a:`**Shared schema (tenant_id):** sabse sasta, par leak ka khatra. **Schema per tenant:** achha isolation, tables badhte. **Database per tenant:** sabse alag, sabse mehnga. Aksar shared + RLS, bade tenant alag.`},
    {q:`Shared schema me index/unique kaise?`, a:`**tenant_id pehle:** index (tenant_id, id), unique (tenant_id, code) (asli me dono tenant ka "gold"), composite FK me bhi tenant_id.`}],
  recap:`Isolation vs cost. Shared (tenant_id, index, unique; filter bhoolne par 10 lakh leak). Schema per tenant (1000 tables 2 s, search_path, migration har me, scale seema). Database per tenant (alag sab, mehnga). Tulna, hybrid. Tenant kaise pehchane. Chunav.`,
  can:[`Teen multi-tenancy tareeko ka trade-off bata kar apne SaaS ke liye chun sakte ho.`, `Shared schema ke leak jaal aur schema-per-tenant ke migration jaal pehchaan sakte ho.`]},

{ i:11, slug:'row-level-security-postgresql-policy-based-multi-tenancy-at-db-level', icon:'shield', title:'Row Level Security (PostgreSQL) — policy-based multi-tenancy at DB level',
  hook:`Shared schema ka dar: **ek query me tenant_id bhoola to leak.** **RLS = database hi har query par khud filter laga de**, jaise **building ka guard jo har flat ki chaabi dekh kar hi andar jaane de.** **App galti kare to bhi database nahi dikhata.** Asli me **default deny, policy, WITH CHECK, owner/superuser/BYPASSRLS ka bypass, FORCE, set_config ka session-leak jaal, aur view se RLS ka bypass** sab chalakar dekha.`,
  points:[
    `**RLS kya:** **table par policies: har row ke liye "ye user dekh/badal sakta ya nahi" ki shart.** **Database har SELECT/INSERT/UPDATE/DELETE par apne aap lagata.** **Asli me:** [[ALTER TABLE docs ENABLE ROW LEVEL SECURITY]]. **Do cheezein: ENABLE + policy.**`,
    `**Default deny (asli me):** RLS chalu, **par koi policy nahi** -> **app_user ko 0 rows** (pehle 9 dikhti thi). **Policy jodni padti; bina policy sab band.** **Surakshit shuruat.**`,
    `**Policy likhna (asli me):** [[CREATE POLICY tenant_isolation ON docs USING (tenant_id = nullif(current_setting('app.tenant_id', true),'')::int) WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true),'')::int)]]. **USING = kaun si rows dikhein/badle/hate** (padhne aur UPDATE/DELETE ke liye). **WITH CHECK = kaun si nayi/badli rows likhi ja sakti** (INSERT/UPDATE). **tenant_id request ke saath [[set_config]] se aata.** **[[current_setting(..., true)]] aur nullif: setting na ho to NULL = koi row nahi match (surakshit).**`,
    `**Tenant set karna (asli me):** **tenant set nahi -> 0 rows.** **[[select set_config('app.tenant_id','2',false)]] ke baad tenant 2 ki docs (1, 4, 7) hi dikhi.** **Bina WHERE ke hi** (query me tenant_id likhna zaroori nahi): **database ne khud filter lagaya.**`,
    `**WITH CHECK ka kaam (asli me):** tenant 2 ke naam se **doosre tenant (1) ke liye INSERT -> "ERROR: new row violates row-level security policy for table docs"**; apne tenant ka INSERT chala. **Doosre tenant ki rows UPDATE/DELETE -> chupchaap 0 rows (error nahi)** (RLS unhe dikhata hi nahi). **Tenant bhool jaane ka bhi khatra khatam, aur bhool se galat tenant me likhna bhi.**`,
    `**Bypass kaun (sabse zaroori, asli me):** (1) **Superuser (postgres): saari 10 rows dikhi.** (2) **BYPASSRLS wala role: 10 rows** (migration/admin ke liye). (3) **Table ka owner: pehle sab 10 rows (RLS par asar nahi)**; **[[ALTER TABLE ... FORCE ROW LEVEL SECURITY]] ke baad owner par bhi policy lagi (asli me 10 se 4 rows).** **Seekh: app ko owner/superuser se mat chalao; alag restricted role (nobypassrls) se, aur zarurat par FORCE.**`,
    `**set_config ka session-leak jaal (asli me, pooling ka bada khatra):** [[set_config('app.tenant_id','1', false)]] (**false = session-level**) kiya, request khatam. **Agli (doosri) request ko usi connection par bina set kiye 3 rows (tenant 1 ki) dikhi!** **Pool me connection dobara istemal hota: purani setting bachi.** **Hal: transaction-local [[set_config(..., true)]]** ya [[SET LOCAL]]: **asli me tenant 3 ke transaction me 3 rows, commit ke baad 0 (setting gayi).** **Har request ek transaction me, usme set_config(..., true).** **PgBouncer transaction mode me bhi yahi surakshit (pichhle chapter ke SET leak jaal jaisa).**`,
    `**View se RLS bypass (asli me):** **view ka maalik (yahan postgres/superuser) ke adhikar se chalta**, isliye **app_user ne [[docs_v]] se 10 rows dekhi (RLS bypass).** **Hal (PostgreSQL 15+):** [[ALTER VIEW docs_v SET (security_invoker = true)]] -> **ab 0 rows (policy lagi, ab tenant set na tha).** **Views, functions ([[SECURITY DEFINER]]) RLS ko tod sakte: dhyan.**`,
    `**Performance (asli me):** policy ke saath app_user ka bina tenant_id waali query [[select count(*) from inv]] **~1.8 ms** (planner ne **Bitmap Index Scan (tenant_id, id)** me policy ka shart seedha daala: [[Index Cond: tenant_id = current_setting(...)::int]]), **manual [[where tenant_id=7]] ~1.4 ms**: **fark nagnya.** **Policy me index lagne layak seedhi shart rakho; bhaari subquery/function policy me ho to dheema.** **Policy me function (non-leakproof) par planner kuch optimizations nahi karta (docs; verify karo).**`,
    `**Policies kaise sochein:** **ek policy kai commands ke liye (FOR ALL) ya alag-alag ([[FOR SELECT / INSERT / UPDATE / DELETE]])**; **kai policies OR se jaadti (permissive), RESTRICTIVE alag (AND).** **Role ke hisaab se ([[TO app_user]]).** **Example:** [[FOR SELECT]] sab ko tenant ki rows; [[FOR UPDATE]] sirf owner (user_id match). **Tenant + user dono ki policy bana sakte.**`,
    `**App me kaise lagayein:** (1) **alag DB role (nobypassrls) app ke liye.** (2) **Har request: transaction shuru, [[set_config('app.tenant_id', $tenant, true)]], kaam, commit.** (3) **Tenant JWT/session se (client se nahi).** (4) **Migration/admin alag role.** (5) **Tests: "tenant A ka data tenant B nahi dekhe" automated.** **ORM me transaction wrapper/extension** (Prisma: $transaction ke andar $executeRaw set_config; verify karo apne ORM me).`,
    `**RLS ki seemayein:** **sirf row-level (column-level alag: GRANT/views)**, **superuser/bypass par nahi**, **galat set_config (tenant ID bhool) -> 0 rows (surakshit par "kuch nahi dikha" ka bug)**, **debug mushkil (kyon row nahi dikhi?)**, **bahut jatil policy dheemi**, **kuch backup/pg_dump me RLS bypass karne ki flag**. **RLS "aakhri deewar"; app-level filter + RLS dono.**`,
    `**Multi-tenancy ke saath mel:** **shared schema + tenant_id + RLS = sasta + kadi suraksha** (pichhla topic ka sujhaya raasta). **Audit (pichhla topic) ke trigger me bhi app.user.** **Soft delete: policy me deleted_at IS NULL bhi jod sakte.**`,
    `**Galtiyan:** (1) **App ko owner/superuser role se chalana (RLS bypass).** (2) **Session-level set_config (pool me leak, asli me 3 rows).** (3) **Policy ke bina ENABLE (sab band) ya ENABLE bhoolna.** (4) **WITH CHECK na likhna.** (5) **View/SECURITY DEFINER function se bypass.** (6) **Tenant client se lena.** (7) **Policy me bhaari/leaky function.** (8) **Sirf RLS par bharosa, tests nahi.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15
create role app_user login nobypassrls;
create table docs(id serial primary key, tenant_id int not null, title text);   -- 9 rows, tenants 1,2,3
alter table docs enable row level security;
-- (policy nahi) app_user: select count(*) from docs;   -> 0     (default deny)

create policy tenant_isolation on docs
  using      (tenant_id = nullif(current_setting('app.tenant_id', true),'')::int)
  with check (tenant_id = nullif(current_setting('app.tenant_id', true),'')::int);

set role app_user;
select count(*) from docs;                                -- 0   (tenant set nahi)
select set_config('app.tenant_id','2',false);
select id,tenant_id,title from docs order by id;          -- tenant 2 ki 3 rows (bina WHERE ke)
insert into docs(tenant_id,title) values (1,'sneaky');    -- ERROR: new row violates row-level security policy
update docs set title='hacked' where tenant_id=1;         -- UPDATE 0   (dikhti hi nahi)

-- bypass: superuser 10 rows ; bypassrls role 10 ; owner 10 -> FORCE ROW LEVEL SECURITY ke baad policy lagi (4)
-- session-level set_config = leak
select set_config('app.tenant_id','1',false);             -- request 1 (session-level)
-- request 2 (naya kaam, set nahi kiya, wahi connection):  select count(*) from docs;   -> 3  (tenant 1 ki!)
begin; select set_config('app.tenant_id','3',true); select count(*) from docs; commit;    -- 3 ; commit ke baad 0

-- view RLS bypass
create view docs_v as select * from docs;  -- app_user: 10 rows (owner ke adhikar se)
alter view docs_v set (security_invoker = true);          -- ab policy lagi: 0`, note:NOTE},
  mistakes:[
    `**Tenant ki setting ko session-level set_config(..., false) se lagana.** Asli me pooled connection par agli request ko pichhle tenant ki rows dikhi; transaction-local set_config(..., true) har request ke transaction me lagao.`,
    `**App ko table ke owner ya superuser role se chalana.** Wo RLS bypass kar deta hai (asli me 10 rows dikhi); alag nobypassrls role aur zarurat par FORCE ROW LEVEL SECURITY.`],
  quiz:[
    {q:`USING aur WITH CHECK me fark?`, a:`**USING:** kaun si rows dikhein/UPDATE/DELETE ho. **WITH CHECK:** kaun si nayi/badli rows likhi ja sakti (asli me doosre tenant ka INSERT error).`},
    {q:`RLS ko kaun bypass karta?`, a:`**Superuser, BYPASSRLS role, table owner (jab tak FORCE na ho)**, aur owner ke adhikar wali **views/SECURITY DEFINER functions** (view me security_invoker lagao).`}],
  recap:`ENABLE + policy. Default deny. USING/WITH CHECK, current_setting. Tenant set karna. Bypass (superuser, BYPASSRLS, owner, FORCE). Session set_config leak vs transaction-local. View bypass (security_invoker). Performance seedhi shart. Policies kaise. App me lagana. Seemayein. Shared schema + RLS.`,
  can:[`PostgreSQL me tenant_id par RLS policy likh kar database-level isolation de sakte ho.`, `RLS ke bypass (owner, view, session set_config leak) pehchaan kar bachav kar sakte ho.`]},
];
