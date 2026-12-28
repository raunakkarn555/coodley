// Stage 3.1 · Chapter c3-1-1 · topics 4-7
module.exports = [
{ i:4, slug:'dml-insert-update-delete-with-where', icon:'tool', title:'DML — INSERT (single, multi-row, INSERT...SELECT), UPDATE (always with WHERE!), DELETE (always with WHERE!)',
  hook:`**Register me likhna, kaatna aur mitana:** ye **DML (Data Manipulation Language)** hai. **INSERT** nayi line likhta, **UPDATE** purani badalta, **DELETE** hatata. Teen me se **do khatarnak:** **WHERE bhool gaye to poori table par asar.** Asli me chala kar dekha: bina WHERE ke UPDATE ne **3 ki 3 rows** badal di (rollback se bache). Aur **RETURNING** jaisi chhoti shakti jo **ek hi call me naya data wapas** deti.`,
  points:[
    `**INSERT (ek row):** [[insert into users (email, name, age) values ('asha@example.com', 'Asha', 22)]]. **Column ki list hamesha likho** (order badalne par bhi sahi). **Jo column na likho** unka **DEFAULT** ya **NULL** (NOT NULL ho to error). **Multi-row:** [[values (...), (...), (...)]] **ek hi statement me**: **kam round-trips, tez**, aur **ya sab ya koi nahi** (ek hi statement atomic). **Asli me** teen orders ek saath daale: [[INSERT 0 3]].`,
    `**RETURNING (PostgreSQL ki mast cheez):** [[insert ... returning id, user_id, amount_paise]], [[update ... returning id, status]], [[delete ... returning id]]. **Fayda:** **auto id/default wali values turant** wapas, **alag SELECT nahi** (race/dohra kaam nahi). **App me:** [[const { rows } = await pool.query('insert ... returning id', [..])]]. **Asli me** teen naye orders ke **id 1, 2, 3** is tarah mile.`,
    `**INSERT ... SELECT:** doosre table/query se rows bharo: [[insert into ins_t (v) select name from users where city = 'Pune']] (asli me **3 rows**). **Dhyan (asli me pakda):** table me [[generated always as identity]] ho aur tum [[insert into orders_archive select * from orders]] karo to **ERROR: cannot insert a non-DEFAULT value into column "id" ... Use OVERRIDING SYSTEM VALUE.** **Hal:** **column list likho** (id chhod kar) ya [[overriding system value]] (soch kar). **Hamesha [[select *]] ki jagah columns ginao.**`,
    `**UPDATE:** [[update orders set status = 'paid' where id = 3 returning id, status]]. **WHERE ke bina saari rows!** **Asli me:** [[begin; update orders set status = 'refunded'; ... rollback;]] -> **UPDATE 3** (har row badli; **rollback se bache**). **Psql me lagao:** [[\\set AUTOCOMMIT off]] ya **hamesha [[begin]]** karke chalao, **UPDATE ginti dekho** ([[UPDATE 1]] expected thi?), **tab [[commit]].** **Pehle SELECT chalao** (wahi WHERE ke saath) to **kitni rows asar** dikh jaaye.`,
    `**UPDATE ke chaar roop:** (1) **kai column:** [[set a = 1, b = 2]]. (2) **purane value se:** [[set n = n + 1]] (**atomic**, race-safe; **"read, +1 in app, write" nahi**). (3) **doosre table se:** [[update orders o set status = 'refunded' from users u where u.id = o.user_id and u.email = 'asha@example.com' and o.amount_paise = 99900 returning o.id, o.status]] (asli me **1 row**). (4) **conditional update (ek hi jeete):** [[update orders set status='paid' where id = 3 and status = 'created']] aur **kitni rows badli ye check** ([[rowCount]]); **pichhle Payments/Jobs ka idempotent fulfill yahi**.`,
    `**DELETE:** [[delete from orders_archive where amount_paise > 50000 returning id]]. **WHERE ke bina poori table khaali** (aur **table bachi rehti**, DROP nahi). **Doosre table ke saath:** [[delete from ins_t using users u where ins_t.v = u.name and u.age > 25 returning ins_t.*]] (asli me **2 rows** gayi: Meera, Dev). **FK ki wajah se** referenced row ka delete **error** (pichhla [[constraints-not-null-unique-check-default-primary-foreign-key]]). **Bahut sari rows:** **batch me** ([[delete ... where id in (select id ... limit 1000)]]) taaki **lock/WAL** na phule.`,
    `**Soft delete vs hard delete:** **hard** = row hamesha ke liye gayi. **Soft** = [[deleted_at timestamptz]] set karo, **queries me [[where deleted_at is null]]** (galti se purana dikha na de: **view/partial index** ya ORM ka scope). **Kab soft:** **undo/audit/legal** chahiye, paise ke records. **Nuksan:** har query me filter, **unique constraint ka jhanjhat** (partial unique index; aage), **data badhta.** **Personal data** par **sach me hatane ke kanoon** ([[verify]]). **Zyadatar paise/orders me hard delete nahi.**`,
    `**Safe tareeka (aadat):** (1) **pehle SELECT** (wahi WHERE). (2) **transaction me** ([[begin]]). (3) **ginti dekho** ([[UPDATE n]] / [[DELETE n]]). (4) **[[returning]] se dekho kya badla.** (5) **sahi ho to [[commit]], nahi to [[rollback]].** (6) **Production me kam role** (app ke user ko **sirf zaroori** permission; **admin se haath-se-UPDATE nahi**). (7) **Backup/PITR** (aage ka chapter). (8) **Parameterized query** (pichhla [[sql-injection-parameterized-queries]]): **[[$1, $2]] se values, string jodkar nahi.**`,
    `**Galtiyan:** (1) **UPDATE/DELETE bina WHERE.** (2) **WHERE galat table/condition** (AND/OR ka jhanjhat). (3) **Column list ke bina INSERT.** (4) **INSERT...SELECT * identity ke saath.** (5) **"read-modify-write" app me** (race; [[n = n + 1]] SQL me). (6) **Ginti na dekhna.** (7) **Transaction ke bina manual chalana.** (8) **Ek-ek row ke 10000 INSERT** (multi-row/COPY use karo). (9) **Bada DELETE ek saath** (lock, WAL). (10) **String jodkar SQL** (injection).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- multi-row insert + RETURNING
insert into orders (user_id, amount_paise, status) values (1,49900,'paid'),(1,99900,'paid'),(2,49900,'created')
  returning id, user_id, amount_paise;                         -- INSERT 0 3 ; id 1,2,3

-- INSERT...SELECT: identity ALWAYS ho to column list do (select * se error aaya)
insert into orders_archive select * from orders where status='paid';
--  ERROR: cannot insert a non-DEFAULT value into column "id" ... Use OVERRIDING SYSTEM VALUE.
insert into orders_archive (user_id, amount_paise, status) select user_id, amount_paise, status from orders where status='paid';

-- UPDATE bina WHERE (transaction me, rollback se bache)
begin; update orders set status='refunded';                    -- UPDATE 3  <- teeno badli!
select status, count(*) from orders group by status; rollback;

-- conditional update (ek hi jeete) + doosre table se update
update orders set status='paid' where id=3 and status='created' returning id,status;
update orders o set status='refunded' from users u
  where u.id=o.user_id and u.email='asha@example.com' and o.amount_paise=99900 returning o.id,o.status;   -- UPDATE 1

-- DELETE ... USING + RETURNING
delete from ins_t using users u where ins_t.v = u.name and u.age > 25 returning ins_t.*;   -- DELETE 2

-- atomic counter (race-safe) : set n = n + 1, "app me padh ke +1" nahi
update counters set n = n + 1 where name = 'visits';`, note:`Multi-row insert, RETURNING, identity wali INSERT...SELECT ka error, WHERE bina UPDATE (rollback) aur DELETE USING asli PostgreSQL 16.15 par chale.`},
  mistakes:[
    `**UPDATE ya DELETE me WHERE bhool jaana.** Saari rows badal ya ud jaati; pehle wahi WHERE ka SELECT, transaction me chalao, UPDATE n ginti dekho aur tab commit karo.`,
    `**App me value padhkar +1 karke wapas likhna.** Do request ek saath ho to ek ka badlav kho jaata; SQL me hi set n = n + 1 (atomic) rakho.`],
  quiz:[
    {q:`RETURNING ka fayda kya?`, a:`INSERT/UPDATE/DELETE ke saath **badli hui rows turant wapas** (naya id, default values). **Alag SELECT nahi**, race nahi, ek round-trip. Asli me teen naye orders ke id 1,2,3 mile.`},
    {q:`UPDATE/DELETE ko surakshit kaise chalate?`, a:`Pehle **wahi WHERE ka SELECT**, phir **transaction me**, **ginti dekho**, RETURNING se jaancho, sahi ho to commit. Asli me bina WHERE UPDATE **3 rows** badal gayi thi, rollback se bacha.`}],
  recap:`INSERT column list, multi-row, RETURNING. INSERT...SELECT (identity ALWAYS par select * error). UPDATE (WHERE, set n=n+1 atomic, FROM join, conditional rowCount). DELETE (USING, batch). Soft vs hard delete. Safe aadat: SELECT, begin, ginti, returning, commit. Parameterized queries.`,
  can:[`INSERT, UPDATE, DELETE ko RETURNING aur transaction ke saath surakshit tarah chala sakte ho.`, `Atomic update aur conditional update ka fark samajh kar race se bach sakte ho.`]},

{ i:5, slug:'upsert-insert-on-conflict-do-update-merge', icon:'repeat', title:'UPSERT — INSERT ... ON CONFLICT DO UPDATE (PostgreSQL), MERGE (SQL standard)',
  hook:`"**Hai to badlo, nahi to banao**" — roz ka kaam: **user ka profile save**, **counter badhao**, **cart me item**. Pehle **SELECT** karke **phir INSERT ya UPDATE** karoge to **do request ek saath** me **dono INSERT** kar dengi (race). **UPSERT ek hi atomic statement me** ye karta. PostgreSQL ka [[ON CONFLICT]] aur naya [[MERGE]] dono asli me chala kar dekhe.`,
  points:[
    `**Upsert kyun:** **check-then-act race:** do request ek saath [[select]] karke dono "nahi hai" dekhein aur dono [[insert]] karein -> **duplicate ya unique error.** **Upsert** database ke andar **ek atomic statement.** **Kahan:** counters, "last seen", settings, **idempotent webhook/job** (pichhla [[idempotent-jobs-duplicate-handling]]), sync/import.`,
    `**ON CONFLICT DO UPDATE:** [[insert into counters (name, n) values ('visits', 1) on conflict (name) do update set n = counters.n + 1 returning *]]. **Pehli baar:** row bani **n=1**; **dobara chalane par** conflict par update **n=2** (asli me **1 -> 2**). **[[conflict target]]** ([[(name)]]) **UNIQUE/PK wala column** hona chahiye. **Asli me galat target** ([[on conflict (n)]], jisme unique nahi) -> **ERROR: there is no unique or exclusion constraint matching the ON CONFLICT specification.**`,
    `**[[excluded]] aur purani value:** conflict par **do version**: **[[counters.n]]** (table ki purani row) aur **[[excluded.n]]** (jo insert karne ki koshish thi). **Asli me:** [[set n = counters.n + excluded.n]] se **(1) + (1) = 2**; **user profile:** [[on conflict (email) do update set name = excluded.name, age = excluded.age returning id, name, age]] -> **Asha ka naam "Asha K", age 23** ho gayi (**id wahi 1**). **Kuch column na badalna ho** to **set me na likho.**`,
    `**ON CONFLICT DO NOTHING:** conflict par **chup-chaap chhod do**: [[insert ... on conflict (name) do nothing]]. **Asli me:** **[[INSERT 0 0]]**, aur [[returning *]] **khaali** (0 rows). **Dhyan:** **RETURNING chhodi hui rows nahi deta**; row chahiye to **ya DO UPDATE** (kuch bhi trivial set karke) **ya alag SELECT.** **Kaam:** **"pehli baar aaya to kaam karo"** ([[insert into processed_events (id) values ($1) on conflict do nothing]] aur [[rowCount = 1]] to hi kaam karo: **webhook event-id dedupe**, pichhla [[payment-webhooks-signature-retries-idempotency]]).`,
    `**Conditional upsert:** [[do update set ... where counters.n < excluded.n]] (**sirf badi value rakho**), WHERE lagne par jo row nahi badli wo **na update hoti na dobara insert**. **Multi-row upsert:** [[values (...), (...)]] **ek saath**, **ek hi row ko do baar** target karo to **error** ("**cannot affect row a second time**"; **verify**). **Partial unique index** ke saath: [[on conflict (email) where deleted_at is null]] (**verify**).`,
    `**MERGE (SQL standard, PostgreSQL 15+):** [[merge into counters c using (values ('visits',10),('clicks',5)) as s(name,n) on c.name = s.name when matched then update set n = c.n + s.n when not matched then insert (name, n) values (s.name, s.n)]]. **Asli me [[MERGE 2]]:** visits 2 + 10 = **12**, clicks **5** (naya). **Fayda:** **kai tarah ke case** ([[when matched and ... then delete]], [[when not matched by source]] **sab DB me nahi, verify**), **source query** se. **Dhyan:** **MERGE concurrency me ON CONFLICT jaisa guard nahi** deta: **do session ek saath insert** par **unique error** aa sakta (PostgreSQL docs; **verify**). **Simple key-upsert me ON CONFLICT**, **jatil sync me MERGE.**`,
    `**ON CONFLICT vs MERGE (kab kaun):** **ON CONFLICT:** PostgreSQL-only, **concurrency me bharose wala** (atomic insert-or-update), **simple "ek unique key" upsert.** **MERGE:** **standard** (doosre DB me bhi), **jatil logic/bulk sync**, par **concurrency me dhyan.** **Naya code:** zyadatar **ON CONFLICT**. **ORM me** Prisma [[upsert]] (aage: **ye kabhi-kabhi select+insert hota**, native upsert tab jab unique where aur kuch conditions; **verify**).`,
    `**Galtiyan:** (1) **Select phir insert/update** (race). (2) **ON CONFLICT ka target galat** (error). (3) **excluded aur table value ko ulta samajhna.** (4) **DO NOTHING ke saath RETURNING se row ki ummeed.** (5) **Counter ko app me +1.** (6) **Ek hi statement me ek key do baar.** (7) **MERGE ko concurrency-safe maan lena.** (8) **Upsert me sab column overwrite** (created_at bhi!). (9) **UNIQUE constraint bina upsert** (chalega hi nahi). (10) **Upsert ko "update karne ki jagah dikhe bina" chhodna** (audit/updated_at na badalna).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
create table counters (name text primary key, n int not null default 0);

insert into counters (name, n) values ('visits', 1) on conflict (name) do update set n = counters.n + 1 returning *;   -- n = 1 (nayi row)
insert into counters (name, n) values ('visits', 1) on conflict (name) do update set n = counters.n + excluded.n returning *;   -- n = 2

insert into counters (name, n) values ('visits', 1) on conflict (name) do nothing;                    -- INSERT 0 0
insert into counters (name, n) values ('visits', 1) on conflict (name) do nothing returning *;        -- 0 rows (RETURNING khaali)
insert into counters (name, n) values ('visits', 1) on conflict (n) do nothing;
--  ERROR: there is no unique or exclusion constraint matching the ON CONFLICT specification

-- upsert by email (profile)
insert into users (email, name, age) values ('asha@example.com', 'Asha K', 23)
  on conflict (email) do update set name = excluded.name, age = excluded.age returning id, name, age;   -- id 1, "Asha K", 23

-- MERGE (PG15+): MERGE 2  -> visits 2 + 10 = 12, clicks 5 (naya)
merge into counters c using (values ('visits',10),('clicks',5)) as s(name, n) on c.name = s.name
  when matched then update set n = c.n + s.n
  when not matched then insert (name, n) values (s.name, s.n);

-- idempotent event dedupe: pehli baar hi kaam
-- insert into processed_events (id) values ($1) on conflict do nothing;   rowCount = 1 to hi kaam karo`, note:`ON CONFLICT DO UPDATE/NOTHING, excluded, galat target ka error aur MERGE 2 asli PostgreSQL 16.15 par chale. MERGE ki concurrency guarantee docs se verify karo.`},
  mistakes:[
    `**Pehle SELECT karke phir INSERT ya UPDATE karna.** Do request ek saath dono insert kar deti ya unique error aata; ek atomic INSERT ... ON CONFLICT chalao.`,
    `**DO NOTHING ke saath RETURNING se purani row milne ki ummeed rakhna.** Conflict par RETURNING khaali aata; row chahiye to DO UPDATE ya alag SELECT use karo.`],
  quiz:[
    {q:`excluded aur table ki value me kya fark?`, a:`Conflict par **excluded.col** = jo **insert karne ki koshish thi**, **table.col** = **purani row ki value.** Asli me counters.n + excluded.n se 1 + 1 = 2.`},
    {q:`ON CONFLICT aur MERGE me kab kaun?`, a:`**ON CONFLICT** PostgreSQL-only, ek unique key ka atomic upsert, concurrency me bharose wala. **MERGE** (PG15+) SQL standard, jatil/bulk sync, par concurrency me alag dhyan. Naye simple upsert me ON CONFLICT.`}],
  recap:`Upsert = atomic insert-or-update (check-then-act race se bachta). ON CONFLICT (unique target) DO UPDATE (excluded vs table) / DO NOTHING (RETURNING khaali, rowCount se dedupe). Galat target error. MERGE (PG15+) jatil sync. Counter set n = n + excluded.n.`,
  can:[`ON CONFLICT se race-free upsert aur idempotent dedupe likh sakte ho.`, `excluded aur DO NOTHING ke RETURNING ka sahi istemaal jaante ho.`]},

{ i:6, slug:'select-from-where-order-by-limit-offset-distinct', icon:'search', title:'SELECT — FROM, WHERE, ORDER BY, LIMIT, OFFSET, DISTINCT, AS',
  hook:`Data **daalna** to hua, ab **nikalna.** **SELECT** SQL ka sabse zyada likha jaane wala command hai. **Library me kitaab dhoondhne** jaisa: **kis shelf se (FROM)**, **kaun si (WHERE)**, **kis kram me (ORDER BY)**, **kitni (LIMIT)**. Yahan **asli data par** chala kar dekha: ek **sachchai** — **ORDER BY ke bina kram ki guarantee nahi** — aur **OFFSET kitna dheema** hota.`,
  points:[
    `**Sabse chhota SELECT:** [[select name, city from users]]. **Columns ginao** ([[select *]] sirf khoj-bin me; **app me nahi**: column badle to code toote, **bekaar data bheje**, index-only scan na ho). **Alias:** [[select name as naam, age + 1 as next_age from users]]. **Bina FROM:** [[select 1 + 1, now()]]. **Table ka alias:** [[from users u]] (joins me kaam aayega).`,
    `**Execution ka asli kram (dimaag me):** likhte hain **SELECT -> FROM -> WHERE -> ORDER BY**, par **chalta aise:** **FROM** (table) -> **WHERE** (rows chhaano) -> **GROUP BY** -> **HAVING** -> **SELECT** (columns/alias) -> **DISTINCT** -> **ORDER BY** -> **LIMIT/OFFSET.** **Isliye:** [[where]] me **SELECT ka alias nahi chalta** (abhi bana nahi), par **[[order by]] me chalta.** (Aage [[group-by-and-having]] me ye kaam aayega.)`,
    `**ORDER BY:** [[order by age desc, name]] (pehle age ghatte, barabar par naam). **[[asc]]** default. **Position se:** [[order by 2]]. **NULLS ka sthaan (asli me):** [[order by city]] -> **NULL sabse aakhir** (asc me), [[order by city desc]] -> **NULL sabse pehle.** **Badlo:** [[nulls first]]/[[nulls last]] ([[order by age desc nulls last]]: Om 40, Kabir 35, Ravi 31). **Sachchai: ORDER BY ke bina kram tay nahi** (aaj insertion jaisa dikhe, kal badal sakta; **update/vacuum/plan** se). **Jahan kram zaroori, ORDER BY likho.** **Ties me tiebreaker** ([[order by created_at, id]]).`,
    `**LIMIT aur OFFSET:** [[order by city nulls last, name limit 3 offset 2]] (asli me: Isha, Kabir (Mumbai), Asha (Pune)). **LIMIT n** = sirf n rows; **OFFSET m** = pehli m **chhodo.** **ORDER BY ke saath hi** (nahi to kaunsi rows? tay nahi). **Pagination:** page p, size s -> [[limit s offset (p-1)*s]]. **Bada fark (neeche).** **Total count** alag [[count(*)]] query (mehnga ho sakta).`,
    `**OFFSET ka asli dam (500,000 row table par maapa):** [[select id from big order by id limit 10 offset 400000]] = **~71.5 ms** (DB ko 400,000 rows **ginkar chhodni padi**), jabki **keyset:** [[select id from big where id > 400000 order by id limit 10]] = **~0.46 ms** (index se seedha). **Offset jitna bada, utna dheema.** **Production pagination:** **keyset/cursor** ([[where (created_at, id) < ($1, $2) order by created_at desc, id desc limit 20]]); **kam page wali screens** me offset theek. (Ek hi run ka local naap; **tumhare data par naapo**, agle EXPLAIN topics.) Pichhla [[prisma-nextjs]] ki pagination bhi yahi.`,
    `**DISTINCT:** [[select distinct city from users order by city]] -> **Delhi, Mumbai, Pune, (NULL)** (NULL ek alag value ginta). [[count(distinct city)]] = **3** (NULL nahi ginta), [[count(city)]] = 7, [[count(*)]] = 8 (asli). **[[distinct on (user_id)]]** (PostgreSQL): har user ki **ek (pehli) row** ([[select distinct on (user_id) * from orders order by user_id, amount desc]] = **har user ka sabse bada order**; **ORDER BY ka pehla hissa DISTINCT ON se match**). **DISTINCT mehnga** (sort/hash); **kyun lag raha ye pooch** (join se duplicate to nahi bane?).`,
    `**Computed columns aur functions:** [[select name, upper(name), length(name), age + 1, coalesce(city, '(none)') from users]]. **Text jodna:** [[name || ' ' || city]] (**NULL ho to puri NULL**, asli me [['a' || null]] = **NULL**), [[concat('a', null)]] = **a**, [[concat_ws(', ', name, city)]]. **CASE:** [[case when age < 18 then 'minor' when age < 60 then 'adult' else 'senior' end as band]]. **Cast:** [[age::text]]. **Date:** [[now()]], [[current_date]], [[date_trunc('week', ordered_on)]] (asli me weekly sums me use). **Doosre aggregates agle topics me.**`,
    `**Galtiyan:** (1) **SELECT * app code me.** (2) **ORDER BY bina, kram par bharosa.** (3) **LIMIT bina ORDER BY.** (4) **Bade OFFSET se pagination.** (5) **WHERE me alias** (chalega nahi). (6) **Ties me tiebreaker nahi** (pages me row do baar/gayab). (7) **DISTINCT se join ke duplicate chhupana** (asli bug dabaana). (8) **NULL ko ORDER BY me soche bina.** (9) **|| me NULL se poori string NULL.** (10) **Column naam ka quotes jhanjhat.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15; users 8 rows, 1 NULL city)
select name, city from users order by city nulls last, name limit 3 offset 2;      -- Isha Mumbai | Kabir Mumbai | Asha Pune
select city from users order by city;                  -- NULL aakhir me (asc)
select city from users order by city desc limit 2;     -- NULL pehle (desc)
select name, age from users order by age desc nulls last limit 3;                  -- Om 40, Kabir 35, Ravi 31
select distinct city from users order by city;         -- Delhi, Mumbai, Pune, (NULL)
select count(*), count(city), count(distinct city) from users;                     -- 8 | 7 | 3

-- har user ka sabse bada order (PostgreSQL DISTINCT ON)
select distinct on (user_id) user_id, id, amount from orders order by user_id, amount desc, id;

select 'a' || null as concat_null, concat('a', null) as concat_fn;                 -- NULL | a

-- Pagination: OFFSET vs keyset (500,000 rows table "big", ek local run)
select id from big order by id limit 10 offset 400000;             -- ~71.5 ms
select id from big where id > 400000 order by id limit 10;         -- ~0.46 ms   (index se seedha)`, note:`Natije users/orders par asli PostgreSQL 16.15 se. OFFSET 71.5 ms vs keyset 0.46 ms ek local run ka naap hai; apne data par naapo.`},
  mistakes:[
    `**ORDER BY ke bina rows ke kram par bharosa karna.** Aaj insertion jaisa dikhe par kal plan ya vacuum se badal sakta; jahan kram zaroori ho ORDER BY (aur tiebreaker) likho.`,
    `**Bade OFFSET se pagination karna.** 400,000 offset par database ko utni rows ginkar chhodni padti (71.5 ms vs 0.46 ms keyset); cursor/keyset pagination use karo.`],
  quiz:[
    {q:`SQL ka chalne ka kram aur isse kya seekha?`, a:`**FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.** Isliye WHERE me SELECT ka alias nahi chalta, ORDER BY me chalta.`},
    {q:`OFFSET pagination dheema kyun, kya upay?`, a:`DB ko **offset tak ki rows ginkar chhodni** padti: 400,000 par ~71.5 ms. **Keyset** ([[where id > last order by id limit n]]) index se seedha ~0.46 ms. ORDER BY aur tiebreaker zaroori.`}],
  recap:`SELECT columns ginao, alias. Kram: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. ORDER BY (asc/desc, NULLS asc me aakhir, nulls first/last, tiebreaker), bina ORDER BY kram nahi. LIMIT/OFFSET, keyset (71.5ms vs 0.46ms). DISTINCT, DISTINCT ON. || NULL, concat, CASE.`,
  can:[`SELECT ko sahi kram, NULL aur pagination ke jaal samajh kar likh sakte ho.`, `OFFSET aur keyset pagination ka fark naap kar bata sakte ho.`]},

{ i:7, slug:'filtering-and-or-in-between-like-ilike-is-null', icon:'filter', title:'Filtering — AND, OR, NOT, IN, NOT IN, BETWEEN, LIKE, ILIKE (case-insensitive), IS NULL, IS NOT NULL',
  hook:`WHERE ki **chhanni** me **sabse zyada galtiyan NULL ki wajah se** hoti: **"22 saal ke alawa sab" maango to jinki umar pata hi nahi wo bhi gayab!** Yahan **teen valued logic** (true/false/**unknown**) ko **asli outputs** se samajhte: kyun [[age <> 22]] Sana ko nahi laata, kyun [[NOT IN]] kabhi-kabhi **0 rows** deta, aur [[BETWEEN]] dates par kyun dagaa deta.`,
  points:[
    `**AND, OR, NOT aur bracket:** [[where age > 25 and not (city = 'Pune')]] (asli me **Ravi, Kabir**). **Precedence:** **NOT > AND > OR**: [[a or b and c]] = [[a or (b and c)]]. **Hamesha bracket lagao** jahan AND/OR mile. **Bracket bhoolna** = galat rows (jaise "free ya pro, aur active" ka matlab alag).`,
    `**Teen-value logic (zaroori):** SQL me condition **true, false ya UNKNOWN (NULL)**. **WHERE sirf true wali rows rakhta** (false aur unknown dono hatati). **Asli me:** [[null = null]] -> **NULL** (true nahi!); [[true and null]] -> **NULL**; [[false and null]] -> **false**; [[null is null]] -> **true.** **Isliye NULL se compare [[= NULL]] kabhi nahi, [[IS NULL]] likho.**`,
    `**IS NULL / IS NOT NULL:** [[where city is null]] (asli me **Om**). **[[<> ]] ka jaal (asli me):** [[where age <> 22]] -> **6 rows** (Ravi, Meera, Kabir, Dev, Isha, Om): **Sana (age NULL) gayab!** Kyunki [[NULL <> 22]] **unknown.** **Hal:** [[where age <> 22 or age is null]] ya **[[age is distinct from 22]]** (**NULL ko ek value maanta**: asli me **7 rows**, Sana saath). Ginti: [[count(*) filter (where age <> 22)]] = **6** vs [[where age is distinct from 22]] = **7.**`,
    `**IN aur NOT IN:** [[where city in ('Pune','Delhi')]] = [[city = 'Pune' or city = 'Delhi']] (asli me Asha, Ravi, Meera, Dev). **Subquery ke saath:** [[id in (select user_id from orders where status='paid')]]. **[[city in ('Pune', null)]]** me NULL **match nahi karta** (Pune wali rows hi aayin). **NOT IN ka bada jaal (asli me):** [[where city not in ('Pune','Delhi')]] -> **Kabir, Isha** (Om jiski city NULL **nahi aaya**); aur **[[id not in (select age from users)]]** (age me **NULL** hai) -> **0 rows!** **Kyunki [[x not in (..., NULL)]] kabhi true nahi.** **Hal:** [[NOT EXISTS]] ya subquery me [[where col is not null]] (agle [[subqueries-correlated-exists-in-scalar]]).`,
    `**BETWEEN:** [[age between 24 and 31]] = [[age >= 24 and age <= 31]] (**dono sire shamil**: asli me [[5 between 5 and 10]] aur [[10 between 5 and 10]] dono **true**). **Dates/timestamps par dhyan:** [[ordered_at between '2026-10-01' and '2026-10-05']] **5 Oct ki 15:00 wali row chhod deta** (kyunki 2026-10-05 = 00:00). **Asli me:** [['2026-10-05 15:00'::timestamp between '2026-10-01' and '2026-10-05']] -> **false.** **Sahi:** **half-open** [[ordered_at >= '2026-10-01' and ordered_at < '2026-10-06']] (asli me **true**). **Hamesha "se (>=) ... tak (<)" agle din se.**`,
    `**LIKE aur ILIKE (patterns):** [[%]] = kuch bhi (kai akshar), [[_]] = ek akshar. [[name like 'A%']] (A se shuru: Asha), [[like '_s%']] (doosra akshar s: Asha, Isha), [[like '%v']] (v par khatam: Dev). **LIKE case-sensitive**, **[[ILIKE]]** (PostgreSQL) **case-insensitive:** [[name ilike '%a%']] -> Asha, Isha, Kabir, Meera, Ravi, Sana. **Literal % dhoondhna:** [['50% off' like '50\\% off']] (backslash default) ya [[escape '!']] (asli me dono **true**). **Dhyan:** [[like '%abc%']] (shuru me %) **normal index nahi use karta** -> bade table par dheema (**trigram index [[pg_trgm]]**, aage). [[lower(name) = 'asha']] bhi chalta par **index ke liye expression index** chahiye.`,
    `**Doosre helpful:** [[= any (array['Pune','Delhi'])]] (**array se match**, parameter me list dene me upyogi), [[coalesce(age, 0)]], [[nullif(age, 22)]] (**22 ho to NULL**: asli me), [[~]] **regex** ([[email ~ '@x\\.com$']]; **verify**), **[[similar to]]** (kam), **[[is true]]/[[is not true]]** (boolean NULL sambhalna). **Case/format:** pehle [[lower()]] **dono taraf**, ya [[citext]] extension (verify).`,
    `**Galtiyan:** (1) **[[= NULL]]** ya [[<> x]] se NULL wali rows ki ummeed. (2) **[[NOT IN]] subquery jisme NULL** (0 rows!). (3) **AND/OR bina bracket.** (4) **BETWEEN dates par** (aakhri din ka samay chhoot-ta). (5) **[[%abc%]] bade table par** (dheema). (6) **LIKE me case ka jhanjhat** (ILIKE/lower). (7) **User input se pattern seedha jodna** (injection + % wildcard: parameter + escape). (8) **WHERE me alias.** (9) **[[IN ()]] khaali list** (error). (10) **count me NULL ka hisaab bhoolna** ([[count(col)]] NULL nahi ginta).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15; users: Sana ki age NULL, Om ki city NULL)
select name from users where age <> 22 order by id;                  -- 6 rows: Sana gayab (NULL <> 22 = unknown)
select name from users where age is distinct from 22 order by id;    -- 7 rows: Sana saath
select name from users where city is null;                           -- Om

select name from users where city in ('Pune','Delhi') and age is not null;      -- Asha, Ravi, Meera, Dev
select name from users where city not in ('Pune','Delhi');                       -- Kabir, Isha   (Om nahi: NULL)
select count(*) from users where id not in (select age from users);             -- 0 !  (age me NULL hai)
select count(*) from users u where not exists (select 1 from users x where x.age = u.id);   -- sahi tarika (NOT EXISTS)

select 5 between 5 and 10, 10 between 5 and 10;                                   -- t, t (dono sire shamil)
select '2026-10-05 15:00'::timestamp between '2026-10-01' and '2026-10-05';      -- f  (5 Oct 15:00 chhoot gaya)
select '2026-10-05 15:00'::timestamp >= '2026-10-01' and '2026-10-05 15:00'::timestamp < '2026-10-06';   -- t (half-open)

select name from users where name ilike '%a%' order by 1;           -- Asha Isha Kabir Meera Ravi Sana
select '50% off' like '50\\% off', '50% off' like '50!% off' escape '!';           -- t, t
select nullif(age, 22), coalesce(age, 0) from users where id in (1, 5);           -- NULL,22 | NULL,0`, note:`Sab natije asli PostgreSQL 16.15 par. NULL ke teen-valued logic wale jaal (<>, NOT IN, BETWEEN dates) sabse kaam ke hain.`},
  mistakes:[
    `**NOT IN ke subquery me NULL aane dena.** x NOT IN (..., NULL) kabhi true nahi hota aur 0 rows aati; NOT EXISTS ya subquery me is not null lagao.`,
    `**Dates par BETWEEN use karna.** Aakhri din ka samay (15:00) chhoot jaata kyunki tareekh 00:00 maani jaati; half-open >= shuru aur < agle din use karo.`],
  quiz:[
    {q:`age <> 22 se NULL age wali row kyun gayab?`, a:`**NULL <> 22 = UNKNOWN**, WHERE sirf true rakhta. Asli me 6 rows aayin (Sana gayab). **IS DISTINCT FROM 22** NULL ko ek value maanta: 7 rows. Ya `+"`or age is null`"+` lagao.`},
    {q:`NOT IN kab 0 rows deta?`, a:`Subquery/list me **NULL** ho to `+"`x not in (..., NULL)`"+` kabhi true nahi: asli me id NOT IN (select age ...) = 0 rows. **NOT EXISTS** ya `+"`where col is not null`"+` use karo.`}],
  recap:`WHERE true rakhta; condition true/false/unknown. NULL: = NULL nahi, IS NULL; <> par NULL gayab (IS DISTINCT FROM). NOT > AND > OR, bracket. IN, NOT IN + NULL jaal (NOT EXISTS). BETWEEN dono sire; dates par half-open. LIKE %, _; ILIKE; escape; leading % dheema (pg_trgm). any(array).`,
  can:[`NULL ke teen-valued logic se bachkar sahi WHERE likh sakte ho.`, `NOT IN, BETWEEN aur LIKE ke jaal pehchan kar sahi vikalp chun sakte ho.`]},
];
