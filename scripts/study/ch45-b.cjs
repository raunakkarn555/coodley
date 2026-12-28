// Stage 3.3 · Chapter c3-3-1 Schema Design & Performance · topics 3-5
const NOTE = 'Sab output asli PostgreSQL 16.15 par chale (2-core, 8 GB sandbox, shop_orders 10 lakh rows). Timing aapki machine par alag aayegi, par anupaat aur seekh wahi rahegi.';
module.exports = [
{ i:3, slug:'indexes-deep-dive-when-indexes-help-vs-hurt-write-overhead', icon:'zap', title:'Indexes deep dive — when indexes help vs hurt (write overhead)',
  hook:`Index kitaab ka **pichhla index**: padhna tez, par **har nayi line likhne par index bhi badalna** padta. **Zyada index = likhna dheema + jagah zyada.** Pichhle chapters me index kaise bante wo dekha; yahan **"kab madad, kab nuksaan"** napa: **5 index ke saath insert ~6.6 guna dheema, update bhi dheema (HOT ka jaal), kam-selectivity column par index bekaar, aur "kabhi na use hone wale" index pakadna.**`,
  points:[
    `**Madad kab (asli me):** **user_id par index na hone par** [[select * from shop_orders where user_id=123]] **Parallel Seq Scan, ~86 ms** (10 lakh rows, 41592 page padhi); **index ke baad Index Scan ~0.049 ms** (**~1700 guna tez**, 8 page). **Index ka kaam: "poori kitaab nahi, sirf zaroori panne".** (Index ke prakaar: B-tree/GIN/GiST: pichhla chapter.)`,
    `**Nuksaan 1: likhna dheema (asli me):** **3 lakh rows insert: bina index (sirf primary key) ~478 ms, 5 extra indexes ke saath ~3145 ms (~6.6 guna).** **Kyun:** **har row ke liye har index me entry bhi** (B-tree me sahi jagah dhoondh kar). **Index size: heap 47 MB, indexes 38 MB** (data se kuch hi kam). **Bulk load me pehle data, baad me index** (aksar tez).`,
    `**Nuksaan 2: update bhi (asli me):** **1 lakh rows update (amount, jo indexed): bina index ~397 ms, 5 index ke saath ~2152 ms.** **Aur note column (jo kisi index me nahi) update bhi ~2162 ms (tez nahi hua!).** **Kyun:** **PostgreSQL ka "HOT update" (sirf heap me, index nahi chhune wala) tabhi chalta jab same page me khaali jagah ho**; **asli me 2 lakh updates me sirf 253 HOT** ([[pg_stat_user_tables.n_tup_hot_upd]]): **page bhari thi (fillfactor 100).** **Hal: update-heavy table par [[fillfactor]] 70-90 (verify karo) taaki jagah mile.** **Seekh: "index wale column ko mat chhedo" kaafi nahi, page ki jagah bhi chahiye.**`,
    `**Nuksaan 3: jagah aur maintenance:** **har index disk + RAM (cache) khaata**, **VACUUM/REINDEX bhi zyada kaam**, **planner ko bhi zyada vikalp (thoda zyada soch).** **Bade index RAM me na fit hon to padhna bhi dheema.**`,
    `**Kam-selectivity column par index (asli me):** [[status]] me sirf **5 values** (har ek ~20% rows). [[where status='paid']] **200001 rows (20%)**: planner ne **Bitmap Heap Scan** liya, **~139 ms**; **kam rows wali shart ([[status='paid' and id<100]]) me primary key index** use hua (**status index ka koi kaam nahi**: asli me [[idx_scan = 0]], 7 MB bekaar). **Niyam: jo column ek-do value le (haan/na, status) akela index mushkil se kaam ka; partial index ya composite sochna.** (Pichhla composite/partial chapter.)`,
    `**Bekaar index pakadna (asli me):** [[select relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) from pg_stat_user_indexes where relname='shop_orders' order by idx_scan]] -> **shop_orders_status: idx_scan 0, 7 MB.** **idx_scan 0 (lambe samay tak) = hatane ka ummeedwar.** **Dhyan: stats reset/restart ke baad ginti 0 se; mahino ka data dekho; unique/FK ka index constraint ke liye (idx_scan 0 par bhi zaroori).** **Pehle kaam ke logo se poochho, phir [[DROP INDEX CONCURRENTLY]]** (verify karo).`,
    `**Index-only scan (padhna aur tez):** [[create index ... (user_id) include (amount)]] -> [[select user_id, amount ...]] **Index Only Scan, Heap Fetches 0, ~0.93 ms**, jabki [[select *]] **Bitmap Heap Scan ~21 ms** (asli me, 10005 rows). **Covering index ka fayda, keemat: index bada.** (Agle topic me SELECT * ka asar.)`,
    `**Kaun se columns par index:** (1) **Primary key (khud).** (2) **Foreign key columns** (JOIN aur ON DELETE ke liye; PostgreSQL khud nahi banata). (3) **WHERE/JOIN/ORDER BY me baar-baar aane wale.** (4) **Zyada selective (bahut alag values).** (5) **Composite: kram (equality pehle, phir range)**, **query ki shakl ke hisaab se.** (6) **Partial: sirf kaam ki rows** (soft delete wale topic me 54 ms se 9.6 ms).`,
    `**Kaun se par nahi:** **chhoti table (seq scan hi tez)**, **ek-do value wale akele columns**, **bahut update hone wale columns (har update index badle)**, **kabhi query me na aane wale**, **jo kisi aur index ka hissa (prefix) pehle se.** **Write-heavy table (logs/events) par kam index.**`,
    `**Decide kaise (tareeka):** (1) **Dheemi queries pakdo** ([[pg_stat_statements]], slow query log). (2) **EXPLAIN ANALYZE se dekho: Seq Scan, bahut rows filter?** (3) **Ek index banao, dubara napo.** (4) **Write par asar napo (insert/update benchmark).** (5) **Hataane layak index (idx_scan 0) hatao.** **"Andaze se index" nahi; napkar.**`,
    `**Production me index banana:** [[CREATE INDEX]] **table par likhna rok'ta jab tak ban jaaye** (asli me ek insert ~0.46 s ruka); [[CREATE INDEX CONCURRENTLY]] **likhna nahi rokta (insert ~0.09 s)**, par **dheema aur do pass** (migrations topic).`,
    `**Galtiyan:** (1) **Har column par index.** (2) **Likhai-heavy table par bahut index.** (3) **Kam-selectivity column par akela index.** (4) **FK par index na lagana.** (5) **Bekaar index na hatana (idx_scan 0).** (6) **Update-heavy table par fillfactor 100 (HOT nahi).** (7) **Bina napay index.** (8) **Production me plain CREATE INDEX (likhna ruke).**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15 (shop_orders: 10 lakh rows)
explain (analyze, buffers, costs off) select * from shop_orders where user_id=123;
--  bina index : Parallel Seq Scan, Execution Time ~86 ms  (41592 page)
create index shop_orders_user on shop_orders(user_id);
--  index ke baad: Index Scan, ~0.049 ms  (8 page)

-- likhna: 3 lakh rows insert
--  ix0 (sirf primary key)             ~478 ms
--  ix5 (+5 indexes)                   ~3145 ms   (~6.6x)       heap 47 MB, indexes 38 MB
-- update 1 lakh rows
--  ix0 (amount update)                ~397 ms
--  ix5 (amount, indexed)              ~2152 ms
--  ix5 (note, KISI index me nahi)     ~2162 ms   <- n_tup_hot_upd sirf 253 / 200000 (page me jagah nahi)

-- low selectivity: status me 5 values
explain (analyze, costs off) select * from shop_orders where status='paid';        -- Bitmap Heap Scan, ~139 ms (20% rows)

-- bekaar index pakadna
select relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) size
from pg_stat_user_indexes where relname='shop_orders' order by idx_scan;
--  shop_orders_status | idx_scan 0 | 7088 kB

-- covering index
create index shop_orders_user_amt on shop_orders(user_id) include (amount);
select user_id, amount from shop_orders where user_id between 1000 and 3000;     -- Index Only Scan, ~0.93 ms
select * from shop_orders where user_id between 1000 and 3000;                    -- Bitmap Heap Scan, ~21 ms`, note:NOTE},
  mistakes:[
    `**Har column par index lagana.** Asli me 5 extra indexes se 3 lakh inserts ~478 ms se ~3145 ms ho gaye aur update bhi dheema hua; sirf wahi index jo query me kaam aate.`,
    `**Kabhi use na hone wale index ko dhyan se na dekhna.** pg_stat_user_indexes me idx_scan 0 wala index sirf jagah aur likhai ka kharcha deta hai; mahino ke data aur kaam ke logo se puchh kar hatao.`],
  quiz:[
    {q:`Index likhna dheema kyu karta?`, a:`**Har insert/update par har index me bhi entry** badalni padti. Asli me 5 extra indexes se 3 lakh inserts ~6.6 guna dheeme.`},
    {q:`Index wale column ko chhoone se bachne par bhi update dheema kyu?`, a:`**HOT update** ke liye page me **khaali jagah** chahiye; bhari page (fillfactor 100) par asli me 2 lakh me sirf 253 HOT hue. Update-heavy table par fillfactor kam rakho.`}],
  recap:`Madad: 86 ms -> 0.049 ms. Nuksaan: insert 6.6x, update (HOT/fillfactor), jagah. Kam-selectivity (status). idx_scan 0. Index-only scan. Kahan lagayein/nahi. Decide kaise (napo). CONCURRENTLY.`,
  can:[`Napkar tay kar sakte ho ki kaun sa index madad karega aur kaun nuksaan.`, `Bekaar index pakad kar hatane ki soch sakte ho.`]},

{ i:4, slug:'query-optimization-rewrite-subqueries-as-joins-avoid-select-avoid-functions-in-where', icon:'tool', title:'Query optimization — rewrite subqueries as JOINs, avoid SELECT *, avoid functions in WHERE',
  hook:`Chalte-phirte salah: **"subquery ko JOIN banao, SELECT * mat likho, WHERE me function mat lagao."** Inme **do sahi, ek adhoora**. Asli me teeno ko napa: **SELECT * ke bajaye zaroori columns ~21 ms se ~0.93 ms**, **WHERE me function ~18 ms se ~0.036 ms (index ke saath)**, **date_trunc ~222 ms se range ~0.19 ms**; aur **"subquery -> JOIN" kabhi-kabhi ulta dheema nikla!** Isliye **mantra nahi, napna.**`,
    points:[
    `**1) Subquery vs JOIN: myth tutna (asli me):** **"IN / EXISTS / JOIN distinct"** (paid, amount > 490 wale users, 801 users): **teeno ~97-120 ms** (**PostgreSQL IN aur EXISTS ko khud semi-join me badal deta**; plan lagbhag ek hi). **Isliye "IN ko JOIN banao" se fark nahi.** **Kab alag:** **JOIN se duplicate rows aate (isliye distinct)**, **NOT IN me NULL ka jaal (niche)**.`,
    `**Select-list ka correlated subquery (asli me ulta!):** [[select u.id, (select count(*) from shop_orders o where o.user_id=u.id) from shop_users u where u.id<=20000]] **~35-50 ms**, jabki **JOIN + GROUP BY ~120-150 ms** (3 baar chalakar). **Kyun:** **chhote slice par har user ke liye index se seedha ginti (nested loop)** jabki JOIN ne **poori orders table scan** ki. **Saare 2 lakh users par dono barabar (~577 ms vs ~557 ms).** **Seekh: "subquery dheema, JOIN tez" aadha sach; slice chhota aur index ho to subquery bhi tez.** **Hamesha EXPLAIN ANALYZE.**`,
    `**NOT IN ka NULL jaal (asli me):** a = {1,2,3}, b = {1, NULL}. [[select * from a where x not in (select y from b)]] -> **khaali (0 rows)!** (NULL ke saath tulna "pata nahi"). [[where not exists (select 1 from b where b.y=a.x)]] -> **2, 3 (sahi).** **Niyam: "kaun nahi hai" ke liye NOT EXISTS (ya LEFT JOIN ... IS NULL), NOT IN nahi** (jab subquery me NULL aa sakta).`,
    `**2) SELECT * se bachna (asli me):** [[select * from shop_orders where user_id between 1000 and 3000]] **Bitmap Heap Scan, ~21 ms** (10005 rows, bahut page). [[select user_id, amount ...]] **covering index se Index Only Scan, ~0.93 ms (Heap Fetches 0)** (~22 guna tez). **Kyun:** **kam column = kam data padhna/bhejna; aur index ka puri tarah istemal.** **Aur: SELECT * me baad me column jud jaye to app toot/dheema (bade text/JSON column), password/hash bhi bahar.** **Sirf zaroori columns likho.**`,
    `**3) WHERE me column par function (asli me):** [[where lower(email)='user777@x.com']] **Seq Scan ~18 ms** (plain index [[email]] par chala hi nahi, kyunki **function ne column badal diya**), jabki [[where email='user777@x.com']] **Index Scan ~0.034 ms.** **Hal 1: function ko index me:** [[create index on shop_users (lower(email))]] -> **asli me Bitmap Index Scan ~0.036 ms.** **Hal 2: data hi sahi rakho** (email lowercase me store, ya [[citext]], verify karo).`,
    `**date function vs range (asli me):** [[where date_trunc('day', created_at) = date_trunc('day', now() - interval '10 days')]] **~222 ms** (index chhoota nahi; **Rows Removed by Filter 346191 x 3** workers). **Range me likho:** [[where created_at >= start and created_at < next_start]] **~0.193 ms, Index Only Scan** (**~1150 guna tez**). **Niyam: column ko akela chhodo, doosri taraf hisaab karo** ([[WHERE col >= x AND col < y]]; [[WHERE amount * 2 > 100]] ki jagah [[amount > 50]]).`,
    `**Doosre "index tod" jaal (asli me):** (1) **Leading wildcard:** [[email like '%777@x.com']] **Seq Scan ~16 ms**; [[like 'user777%']] (**prefix**) **Index scan ~0.05 ms.** **Beech/ant ka text search ke liye pg_trgm/FTS** (pichhla chapter). (2) **Column par cast:** [[where id::text='123']] **Seq Scan ~19 ms**, [[where id=123]] **~0.028 ms.** (3) **Galat type tulna:** [[email = 777]] -> **PostgreSQL ne error diya "operator does not exist: text = integer"** (MySQL jaisa chupchaap cast nahi; **achha: galti turant pakdi**). (4) **OR alag columns par** [[email='x' or city='Pune']] **Seq Scan ~17 ms** (dono par index ya UNION se alag karna sochna).`,
    `**4) Aur aam sudhar:** (1) **LIMIT ke saath ORDER BY index wale column par.** (2) **Bade OFFSET ki jagah keyset** (pichhla chapter: 71.5 ms vs 0.46 ms). (3) **Bahut chhote queries ki jagah ek batch** (N+1, agla topic). (4) **EXISTS jab sirf "hai ya nahi"** ([[count(*)]] poora ginti karta). (5) **DISTINCT/GROUP BY ka zyada istemal na** (sort/hash mehnga). (6) **Jahan filter rows kam kare use pehle (planner khud karta, par statistics ke liye [[ANALYZE]]).**`,
    `**Napne ka tareeka (chhota):** [[EXPLAIN (ANALYZE, BUFFERS) query]]: **(a) Seq Scan on bade table + "Rows Removed by Filter" bahut = index/shart badlo.** **(b) Actual rows vs estimated rows bahut alag = [[ANALYZE]] (stats purane).** **(c) Buffers read bahut = bahut data chhoo raha.** **(d) Nested Loop me loops bahut = JOIN/index soch.** **Teen baar chalao** (pehli baar cache thanda), **best/median lo.** (Pichhle EXPLAIN chapter ka dohrav, ab "kya badlein" ke saath.)`,
    `**Seekh:** **mantra nahi, saboot.** **Mere test me do "salah" (SELECT *, WHERE me function) 20-1000 guna madad, ek ("subquery -> JOIN") bekaar/ulta.** **Apne data par napo.**`,
    `**Galtiyan:** (1) **Subquery ko andhadhund JOIN banana.** (2) **NOT IN jab NULL aa sakta.** (3) **SELECT * production me.** (4) **WHERE me column par function/cast/hisaab.** (5) **Leading wildcard par index ki umeed.** (6) **Pehli baar ke (thande cache) timing par faisla.** (7) **ANALYZE bhoole, purane stats.** (8) **Bina EXPLAIN ke "optimize".**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15 (shop_orders 10 lakh, shop_users 2 lakh)
-- 1) IN / EXISTS / JOIN: planner teeno ko lagbhag ek jaisa banata (~97-120 ms, 801 users)
select count(*) from shop_users u where u.id in (select user_id from shop_orders where amount>490 and status='paid');
select count(*) from shop_users u where exists (select 1 from shop_orders o where o.user_id=u.id and o.amount>490 and o.status='paid');
select count(distinct u.id) from shop_users u join shop_orders o on o.user_id=u.id where o.amount>490 and o.status='paid';

-- select-list subquery vs JOIN+GROUP BY (20000 users): subquery ~35-50 ms ; JOIN ~120-150 ms ; (saare 2 lakh: ~577 vs ~557 ms)

-- NOT IN + NULL    a={1,2,3}  b={1,NULL}
select * from a where x not in (select y from b);                 -- 0 rows (!)
select * from a where not exists (select 1 from b where b.y=a.x);  -- 2, 3

-- 2) SELECT *                      21 ms   vs   select user_id, amount (covering index)  0.93 ms
-- 3) function in WHERE
select * from shop_users where lower(email)='user777@x.com';        -- Seq Scan ~18 ms
create index on shop_users (lower(email));                          -- ab ~0.036 ms
select count(*) from shop_orders where date_trunc('day', created_at)=date_trunc('day', now()-interval '10 days');   -- ~222 ms
select count(*) from shop_orders where created_at >= date_trunc('day', now()-interval '10 days')
                                   and created_at <  date_trunc('day', now()-interval '9 days');                  -- ~0.193 ms
select count(*) from shop_users where email like '%777@x.com';      -- Seq Scan ~16 ms
select count(*) from shop_users where email like 'user777%';        -- ~0.05 ms
select * from shop_users where id::text='123';                      -- Seq Scan ~19 ms   (id=123: ~0.028 ms)
select * from shop_users where email = 777;                         -- ERROR: operator does not exist: text = integer`, note:NOTE},
  mistakes:[
    `**NOT IN ke subquery me NULL aa sakta ho to bhi NOT IN use karna.** Asli me result khaali (0 rows) aaya; NOT EXISTS ya LEFT JOIN ... IS NULL use karo.`,
    `**WHERE me indexed column par function lagana (lower(email), date_trunc, ::text).** Index chhoota nahi (asli me ~222 ms vs ~0.19 ms); column akela rakho, function doosri taraf ya index me.`],
  quiz:[
    {q:`Kya subquery hamesha JOIN se dheema?`, a:`**Nahi.** PostgreSQL IN/EXISTS ko khud semi-join banata; asli me chhote slice par select-list subquery (~35-50 ms) JOIN+GROUP BY (~120-150 ms) se tez nikla. EXPLAIN ANALYZE se napo.`},
    {q:`WHERE lower(email)=... ko tez kaise?`, a:`**Expression index** [[create index on t (lower(email))]] (asli me ~18 ms se ~0.036 ms), ya data pehle se lowercase rakho/citext.`}],
  recap:`IN/EXISTS/JOIN lagbhag same; subquery kabhi tez. NOT IN + NULL jaal. SELECT * vs covering (21 -> 0.93 ms). Function/cast/hisaab column par = index band; expression index ya range. Leading wildcard. OR. Napne ke 4 sanket. Mantra nahi, saboot.`,
  can:[`EXPLAIN ANALYZE se kisi rewrite ka asli fayda ya nuksaan napa sakte ho.`, `Index tod'ne wale aam WHERE jaal pehchaan kar theek kar sakte ho.`]},

{ i:5, slug:'n-1-problem-how-to-detect-and-fix-with-eager-loading-or-batching', icon:'repeat', title:'N+1 problem — how to detect and fix with eager loading or batching',
  hook:`**1 query se 200 users, phir har user ke liye 1 query = 201 queries.** Isse kehte **N+1**. Har query **chhoti**, par **kul bahut aur har ek network ka round-trip**. **Dukaan se 200 cheezein ek-ek karke mangwana, ek thaila bharke nahi.** Asli me 200 users ke orders **N+1 se 201 server calls (~15.6 ms)**, **JOIN se 1 call (~2.4 ms)**, **batch ANY se 2 calls (~2.5 ms)**; aur **pg_stat_statements se N+1 pakadna**. (Prisma include wala hissa pehle dekha; yahan database ki taraf se.)`,
  points:[
    `**N+1 kya aur kaise banta:** [[users = SELECT * FROM users LIMIT 200]]; phir **loop me har user ke liye** [[SELECT * FROM orders WHERE user_id = ?]]. **1 (users) + N (har ke liye 1) = N+1.** **ORM me chhupa**: [[user.posts]] **loop me** touch karna (lazy loading), **GraphQL/tRPC resolver me bhi.** (Prisma pages me include se 3 se 2 queries dekhe.)`,
    `**Asli napa (Python + PostgreSQL, ek hi machine, unix socket):** **200 users ke orders (1000 rows):** **N+1: 201 server calls, best ~15.6 ms**, **JOIN: 1 call ~2.4 ms**, **batch ANY: 2 calls ~2.5 ms.** **Local me bhi ~6.5 guna; kyun dheema: har query ka parse/plan/round-trip.**`,
    `**Asli sauda: network (hisaab, maine napa nahi):** local me round-trip ~0.07 ms; **app aur database alag machines par ~1-2 ms har query.** **201 x 2 ms = ~400 ms sirf network** (N+1) vs **2 x 2 = 4 ms** (batch). **Isliye cloud me N+1 aur mehnga.** **Database ko har query bahut sasti (asli me mean 0.006 ms) par kul milakar bhaari.**`,
    `**Detect 1: query ginti (sabse seedha):** **ek request me kitni queries?** ORM ka **query log** chalu (Prisma [[log:['query']]], pichhla topic), ya **request ke saath count.** **Ek page = 1-5 queries normal; 50+ = shak.**`,
    `**Detect 2: pg_stat_statements (asli me):** [[select calls, mean_exec_time, query from pg_stat_statements order by calls desc]] **-> top par: 200 calls, mean 0.006 ms, "select id,amount from shop_orders where user_id=$1"** (**ek hi shakl ki chhoti query bahut baar = N+1 ki pehchaan**) aur 1 call users ki. **Khud pakda: bina app code padhe.** **Production me bhi (pg_stat_statements chalu rakho; pichhle chapter me preload kiya).**`,
    `**Detect 3: tools/APM:** **Sentry/Datadog/New Relic ke "N+1 detection"**, **Rails me bullet, Django me debug toolbar** (verify karo apne stack me). **Test me "query count assert"** (ek endpoint ke liye max queries) taaki naya N+1 CI me pakda jaye.`,
    `**Fix 1: JOIN (ek query):** [[select u.id, u.name, o.id, o.amount from users u left join orders o on o.user_id=u.id where u.id between 1000 and 1199]] (asli me 1 call, 1000 rows). **Fayda: ek round-trip.** **Dhyan:** **parent ki row bachchon ki ginti baar dohri (fan-out)**; **bachche zyada hon to data bahut badhta** (pichhle JOIN chapter ka fan-out). **LEFT JOIN** (bina orders wale users bhi).`,
    `**Fix 2: batch (do query, IN/ANY):** (1) users lo. (2) **[[select * from orders where user_id = any($1)]]** (**$1 = users ki id ki array**; asli me 2 calls, 1000 rows). (3) **app me jodo (map).** **Fayda: fan-out nahi (parent ek baar), bachche bahut ho to behtar.** **Ye Prisma ke include (2 query) aur DataLoader ka tareeka.** **Bahut bade list (hazaaron id) ko tukdon me.**`,
    `**Fix 3: DataLoader (GraphQL/tRPC):** **resolver me alag-alag maange gaye ids ek event-loop-tick me jod kar ek batch query** (facebook/dataloader; verify karo). **Request-wise cache bhi.** **N+1 jahan "resolver alag-alag chalte" wahan ye aam fix.**`,
    `**Fix 4: ORM ka eager loading:** **Prisma [[include]]/[[select]] ya [[relationLoadStrategy:'join']]** (pichhla chapter), **Django [[select_related/prefetch_related]], Rails [[includes]], Sequelize [[include]], TypeORM [[relations/leftJoinAndSelect]]** (verify karo). **Naam alag, vichar wahi: bachche pehle se maango.**`,
    `**Fix 5: cache aur denormalization:** **bachchon ki ginti hi chahiye to counter column** (pichhla topic) ya **cache** (Redis). **Hamesha pehle query kam karo.**`,
    `**Kab N+1 theek:** **N bahut chhota (2-3) aur sada**, **ya alag-alag bachche alag shart se**. **Par badhta data par chupke se bhaari: soch-samajh kar.**`,
    `**Galtiyan:** (1) **Loop me query/lazy relation.** (2) **Sirf local me napna (network hisaab bhoolna).** (3) **JOIN me fan-out dhyan na dena.** (4) **Hazaaron ids ek ANY me.** (5) **Query log/pg_stat_statements na dekhna.** (6) **Naya N+1 CI me na pakadna.** (7) **Eager loading me zarurat se zyada relations (over-fetch).** (8) **GraphQL resolver me DataLoader na lagana.**`
  ],
  code:{demo:false, src:`# Asli me chala: Python psycopg2 + PostgreSQL 16.15 (unix socket), 200 users, 1000 orders
def nplus1():                                  # 201 server calls, best ~15.6 ms
    cur.execute("select id,name from shop_users where id between 1000 and 1199 order by id")
    for uid, _ in cur.fetchall():
        cur.execute("select id,amount from shop_orders where user_id=%s", (uid,))
        cur.fetchall()

def join():                                    # 1 call, ~2.4 ms
    cur.execute("""select u.id,u.name,o.id,o.amount from shop_users u
                   left join shop_orders o on o.user_id=u.id where u.id between 1000 and 1199 order by u.id""")

def batch():                                   # 2 calls, ~2.5 ms
    cur.execute("select id,name from shop_users where id between 1000 and 1199 order by id")
    users = cur.fetchall()
    cur.execute("select user_id,id,amount from shop_orders where user_id = any(%s)", ([u[0] for u in users],))

-- pg_stat_statements se pakda
select calls, round(mean_exec_time::numeric,3), left(query,60) from pg_stat_statements order by calls desc limit 3;
--  200 | 0.006 | select id,amount from shop_orders where user_id=$1       <- N+1 ki pehchaan
--    1 | 0.226 | select id,name from shop_users where id between $1 and $2 ...

-- hisaab (napa nahi): har query par 2 ms network -> N+1 ~402 ms, batch ~4 ms`, note:NOTE+' Network wala hisaab (2 ms har query) sirf arithmetic hai, maine alag machine par napa nahi.'},
  mistakes:[
    `**Loop ke andar har item ke liye alag query (ya lazy relation) chalana.** Asli me 200 users par 201 calls (~15.6 ms) vs JOIN 1 call (~2.4 ms); network door ho to farak aur bada.`,
    `**Sirf local machine par napkar N+1 ko "theek hai" maan lena.** Round-trip local me ~0.07 ms par cloud me ~1-2 ms hota hai; 200 queries x 2 ms ~ 400 ms.`],
  quiz:[
    {q:`N+1 pakadne ke tareeke?`, a:`**Query log/count**, **pg_stat_statements** (ek hi shakl ki chhoti query bahut calls: asli me 200 calls), **APM/N+1 detectors**, aur **test me query-count assert**.`},
    {q:`JOIN aur batch (ANY) fix me kab kaun?`, a:`**JOIN:** ek query, par parent ki row dohrti (fan-out). **Batch (ANY):** 2 queries, parent ek baar, bachche bahut hon to behtar; DataLoader/Prisma include yahi karte.`}],
  recap:`N+1 = 1 + N. Asli napa: 201 calls 15.6 ms vs 1 call 2.4 ms vs 2 calls 2.5 ms. Network hisaab. Detect: query log, pg_stat_statements, APM, CI. Fix: JOIN, batch ANY, DataLoader, ORM eager loading, counter/cache. Fan-out dhyan.`,
  can:[`N+1 ko query log ya pg_stat_statements se pakad sakte ho.`, `JOIN ya batch se N+1 theek kar sakte ho aur uski keemat samjha sakte ho.`]},
];
