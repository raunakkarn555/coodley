// Stage 3.1 · Chapter c3-1-3 · topics 3-5
module.exports = [
{ i:3, slug:'indexes-btree-gin-gist-hash-brin', icon:'zap', title:'Indexes — B-tree (default), GIN (JSONB/arrays), GiST (ranges/geo), Hash, BRIN (time-series)',
  hook:`Kitaab me **topic dhoondhna:** ya to **har page palto** (seq scan), ya **peeche ki index (suchi)** dekho aur seedha **page number par** jao. **Database index bhi yehi.** Par PostgreSQL me **5 tarah ki index**, har ek **alag kisam ke sawal** ke liye. Asli me 10 lakh (1,000,000) rows ki table par naapa: **~48 ms se ~0.02 ms**, aur **index ki keemat bhi** dekhi (har index **insert dheema** karta).`,
  points:[
    `**Bina index kya hota:** 10 lakh rows (table **78 MB**), [[where email = 'u424242@x.com']] -> **Parallel Seq Scan**, har worker ne **~333,333 rows padhi-chhodi**, **execution ~48 ms.** **Index ke baad:** [[create index ix_email on ix(email)]] (**banne me ~0.7 sec**) -> **Index Scan, execution ~0.022 ms**, aur **cost 8.44** ka andaza. **Rows jitni badhengi, seq scan utna dheema; index lagbhag same.**`,
    `**B-tree (default, 90% kaam):** [[create index ... on t(col)]]. **Sorted ped.** **Kaam:** [[=]], [[<, >, between]], [[order by]] (**asli me** [[order by email limit 5]] **Index Scan, alag sort nahi**), [[like 'abc%']] (**prefix**, **sahi operator class ke saath**, neeche), [[is null]]. **Size:** email par **30 MB** (table ka ~40%).`,
    `**LIKE prefix ka jaal (asli me):** database ka collation **C.UTF-8**; [[where email like 'u4242%']] par **plain B-tree ne kaam nahi kiya, Parallel Seq Scan** hua. **Hal:** [[create index ... on ix(email text_pattern_ops)]] -> **Index Cond: email ~>=~ 'u4242' AND email ~<~ 'u4243'** (**prefix ko range me badla**). **Doosre collation (en_US)** par bhi **aise hi** zaroori (**verify karo apne database ka collation**). **Beech ka (%x%) ya ILIKE** ke liye **pg_trgm** (pichhla topic).`,
    `**Function par index (expression):** [[where lower(email) = 'u1@x.com']] **plain index se nahi chalta** (asli me **Seq Scan**). **Hal:** [[create index ... on ix (lower(email))]] -> **Bitmap Index Scan.** **Soch:** **query me jo expression, index me wahi.**`,
    `**GIN (ek row me kai cheez):** **JSONB, ARRAY, tsvector** ke liye ("**kya andar ye hai?**"). Pichhle topics me **@> par ~38.8 ms -> ~2.3 ms**, tsvector par **~22 ms -> ~0.5 ms.** **Keemat:** **banne me aur update me bhaari** (ek row ke kai entries). **Fast-update/pending list** (**verify karo**).`,
    `**GiST (range, geometry, nearest):** **overlap, "paas wala", geo.** **Kaam:** [[tstzrange]] **overlap** ([[&&]]) aur **EXCLUDE constraint** (agla chapter hissa), **PostGIS** (map), **trigram** ka doosra roop. **btree_gist** extension se **= wale normal column ko GiST me** jodte (room = aur during &&).`,
    `**Hash:** sirf **[[=]]** ke liye. **Asli me** email par hash index **32 MB** (B-tree se **bada nikla!**). **Aaj kal B-tree hi kaafi**, hash ka fayda kam aur **limited** (verify karo). **Seekhne ke liye jaano, likhne me kam.**`,
    `**BRIN (bahut bade, kram me bhare data):** **har 128 page ke block ka min/max** rakhta. **Time-series, logs, append-only** jahan **created time badhta hi jaata** (physical order = value order). **Asli me:** created par **BRIN 24 kB** vs **B-tree 21 MB** (**~900 guna chhota**). **Query:** 1 ghante ka range **~3.3 ms** (**Heap Blocks: lossy=256**, **22,000 extra rows recheck me**): **thoda kam exact par bahut sasta.** **Data bikhra ho (random insert, update)** to **BRIN bekaar**.`,
    `**Index ki keemat (asli me):** 5 index wali table me **5 lakh rows insert ~9.07 sec**, bina index **~1.95 sec** (**~4.6 guna dheema**), aur **index ka size 134 MB** jabki **table 60 MB.** **Seekh:** **sirf zaroori index**, **bina use wale hatao** (**[[pg_stat_user_indexes.idx_scan]] = 0** wale: asli me **ix_lower_email, ix_pkey** jaise ke scans 0 the; **statistics reset ke baad** dekhna, **verify karo** pura ek cycle).`,
    `**Primary/unique:** **PRIMARY KEY aur UNIQUE khud B-tree index** banate. **FK par khud nahi** banta (join topic). **Concurrent build:** [[create index concurrently]] (**table lock nahi, par dheema aur kuch shartein; production me**, **verify karo** apne case me).`,
    `**Index jab kaam nahi karta:** (1) **Bahut kam rows hatani** (table ka bada hissa chahiye -> seq scan sasta). (2) **Function/cast column par** (lower, ::text). (3) **Galat operator class** (LIKE). (4) **Purane stats** ([[analyze]]). (5) **Index ki pehli column query me nahi** (agla topic). **Hamesha EXPLAIN dekho.**`,
    `**Galtiyan:** (1) **Har column par index.** (2) **LIKE prefix par plain B-tree.** (3) **lower() ya cast par plain index.** (4) **JSONB/array par B-tree** (GIN chahiye). (5) **BRIN bikhre data par.** (6) **Hash ko B-tree se behtar maan lena.** (7) **Bina use wale index na hatana.** (8) **Production me index banane se table lock** (CONCURRENTLY).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). ix = 1,000,000 rows (78 MB)
select * from ix where email = 'u424242@x.com';            -- Parallel Seq Scan ~48 ms
create index ix_email on ix(email);                         -- ~0.7 s, 30 MB
select * from ix where email = 'u424242@x.com';            -- Index Scan, execution ~0.022 ms

-- LIKE prefix : plain B-tree kaam nahi (C.UTF-8 db) -> text_pattern_ops
explain select * from ix where email like 'u4242%';         -- Seq Scan
create index ix_email_pat on ix (email text_pattern_ops);
--  Index Cond: (email ~>=~ 'u4242') AND (email ~<~ 'u4243')

-- function par index
create index ix_lower_email on ix (lower(email));           -- ab where lower(email) = 'u1@x.com' index se

-- hash vs btree size ; BRIN
create index ix_email_hash on ix using hash (email);        -- 32 MB (btree 30 MB)
create index ix_brin on ix using brin (created);            -- 24 kB  (btree 21 MB)
--  1 ghante ka range ~3.3 ms, Heap Blocks: lossy=256

-- index ki keemat : 500,000 rows insert
-- 0 index ~1.95 s  |  5 index ~9.07 s ; indexes 134 MB vs heap 60 MB

-- bina use wale index
select relname, indexrelname, idx_scan from pg_stat_user_indexes where relname = 'ix' order by idx_scan;`, note:`Sab output aur timing asli PostgreSQL 16.15 par ek local run ke hain. Hash/BRIN/GiST ke fayde-nuksan apne data aur version par verify karo; CREATE INDEX CONCURRENTLY maine is chapter me nahi chalaya.`},
  mistakes:[
    `**Har column par index laga dena.** Asli me 5 index se insert ~4.6 guna dheema hua aur index ka size table se bhi bada ho gaya; sirf zaroori index rakho.`,
    `**LIKE prefix ya lower(col) par plain B-tree se kaam chalane ki ummeed.** Asli me dono par seq scan hua; text_pattern_ops ya expression index chahiye.`],
  quiz:[
    {q:`B-tree, GIN, GiST, Hash, BRIN me se time-series logs ke liye kaun?`, a:`**BRIN** (jab data kram me bhara ho). Asli me created par **BRIN 24 kB vs B-tree 21 MB**; query thodi lossy par sasti.`},
    {q:`Index ki sabse badi keemat kya?`, a:`**Write dheema aur jagah.** Asli me 5 index se 5 lakh rows ka insert ~9.07 sec (bina index ~1.95 sec) aur index 134 MB vs table 60 MB.`}],
  recap:`Index = suchi. B-tree default (=, range, order by, prefix like with text_pattern_ops). Expression index. GIN (jsonb/array/tsvector), GiST (range/geo), Hash (= only, aaj kam), BRIN (kram me bhara bada data). Keemat: write dheema, jagah. Bina use wale hatao. EXPLAIN dekho.`,
  can:[`Sahi index type chun sakte ho (B-tree, GIN, GiST, BRIN).`, `Index ki keemat aur bina-use wale index pehchaan sakte ho.`]},

{ i:4, slug:'composite-partial-covering-indexes-include', icon:'layers', title:'Composite indexes, partial indexes, covering indexes (INCLUDE)',
  hook:`Ek column par index to samjha. Par asli queries me **do-teen shartein** hoti: [[city = 'Pune' AND status = 'failed' AND amount > 9000]]. Teen tarah ke "samajhdaar" index: **composite** (kai column ek index me, **order maayne rakhta**), **partial** (**sirf kuch rows** ki index, bahut chhota), **covering** (**index me hi saara jawab**, table chhoo hi nahi). Asli 10 lakh rows par chalaya.`,
  points:[
    `**Composite:** [[create index ix_c_cs on ix(city, status)]]. **Asli me** [[city='Pune' and status='failed' and amount>9000]] (**900 rows**) **bina index ~43 ms**, **index ke baad ~10 ms** (**Bitmap Index Scan** city+status par, **amount ka Filter baad me**). **Teen column ki shart, index sirf do ki.**`,
    `**Column ka ORDER (sabse zaroori niyam):** **index ko pehle column se shuru karke hi use kar sakte** (phone book: **pehle surname, phir naam**; sirf naam se dhoondna mushkil). **Asli me** index **(city, status)** par: [[city AND status]] -> **index**, [[city]] akela -> **index (Parallel Bitmap Heap Scan)**, **[[status]] akela -> Seq Scan** (pehla column nahi). **Ulta index (status, city)** banaya to [[city = 'Goa']] **akela Seq Scan**, par [[status AND city]] **index.** **Niyam:** **barabari (=) wale column pehle**, **range/order wala baad me**; **jis column par akele bhi filter ho wo pehle.**`,
    `**Ek composite do-teen index ki jagah:** (a,b) index **a akele ko bhi** sambhalta, isliye **alag (a) index zaruri nahi** (faltu). **Par (b) akele ke liye alag.**`,
    `**Sort bhi bachta:** [[where status='paid' and city='Goa' order by amount limit 3]] **asli me Gather Merge + Sort** (index sirf status,city). **Index (status, city, amount)** ho to **sort ka kaam bhi index se** (verify karo). **Soch:** **WHERE ke = wale, phir ORDER BY wale column.**`,
    `**Partial index (sirf kuch rows):** [[create index ix_failed on ix(created) where status = 'failed']]. **Asli me** 10 lakh me **sirf 10,000 failed (1%)**: **partial index sirf 240 kB** vs **poora (created,status) index 30 MB** (**~125 guna chhota**). **Query:** [[where status='failed' and created > '2026-01-10']] **Index Only Scan, ~2.9 ms.** **Shart:** **query me wahi WHERE (status='failed')** dikhni chahiye, tabhi index chalega.`,
    `**Partial ke kaam:** (1) **Kam hone wali cheez** (failed, pending, unread, active=true). (2) **Soft delete:** [[where deleted_at is null]]. (3) **Unique, par sirf kuch rows me:** [[create unique index ... on ix(email) where status = 'paid']] (**"paid wali email unique"**; **active user ka email unique**, deleted ka nahi). **Asli me banaya.**`,
    `**Covering (INCLUDE):** [[create index ix_cover on ix(city, created) include (amount)]]. **Query sirf index ke columns maange** (city, created, amount) to **Index Only Scan, "Heap Fetches: 0"** (**table chhua hi nahi**). **Asli me:** covering **~0.057 ms**, bina INCLUDE wale ke **Bitmap Heap Scan ~0.081 ms** (**120 rows par farak chhota**, **jyada rows ya bade table par badhta**; verify karo). **INCLUDE ke column search ke kaam nahi**, sirf **saath chalte** (index chhota rehta).`,
    `**Index Only Scan ka shart:** **visibility map** saaf ho (**VACUUM ke baad**). **Asli me** partial index par **"Heap Fetches: 2224"** aaya (vacuum se pehle), **vacuum ke baad covering par 0.** **Aksar update hone wali table par Heap Fetches badhte**, fayda ghat jaata.`,
    `**Kab banayein:** **EXPLAIN me slow query dikhe**, **uski WHERE + ORDER BY dekho**, **uske hisaab se ek index.** **Zyada columns wale composite** (4+) **sochkar**: **bada aur write dheema** (pichhle topic ka 4.6 guna). **Purane index hatana** jab naya aa jaye.`,
    `**Galtiyan:** (1) **Composite me column order galat.** (2) **Pehle column ke bina query se index ki ummeed.** (3) **(a) aur (a,b) dono rakhna.** (4) **Partial index ki WHERE query se mel nahi khati.** (5) **Covering me bahut saare columns.** (6) **VACUUM ke bina Index Only Scan ki ummeed.** (7) **Range column pehle, = column baad me.** (8) **Bina EXPLAIN ke andaza.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). ix = 1,000,000 rows
-- composite
create index ix_c_cs on ix (city, status);
select count(*) from ix where city='Pune' and status='failed' and amount > 9000;   -- ~43 ms (seq) -> ~10 ms (Bitmap, amount Filter)
explain select count(*) from ix where status = 'failed';                            -- Seq Scan (pehla column nahi)
explain select count(*) from ix where city = 'Pune';                                -- Bitmap Index Scan on ix_c_cs

-- ulta order (status, city): sirf city par kaam nahi
create index ix_s_c on ix (status, city);
explain select count(*) from ix where city = 'Goa';                                 -- Seq Scan

-- partial : 1% rows
create index ix_failed on ix (created) where status = 'failed';                    -- 240 kB   (poora (created,status) index: 30 MB)
select count(*) from ix where status='failed' and created > '2026-01-10';           -- Index Only Scan ~2.9 ms
create unique index ix_uniq_active on ix (email) where status = 'paid';

-- covering
create index ix_cover on ix (city, created) include (amount);
select city, created, amount from ix where city='Goa' and created < '2026-01-01 00:10';
--  Index Only Scan, Heap Fetches: 0, ~0.057 ms   (bina include: Bitmap Heap Scan ~0.081 ms)`, note:`Sab output aur timing asli PostgreSQL 16.15 par ek local run ke hain. Covering ka fayda 120 rows par bahut chhota dikha; bade result/table par apne data se verify karo. (status, city, amount) se sort bachne ki baat maine nahi chalayi: verify karo.`},
  mistakes:[
    `**Composite index me column order galat rakhna.** Index pehle column se shuru hokar hi kaam aata; asli me (city,status) par akela status query Seq Scan hui.`,
    `**Partial index banana par query me uski WHERE na likhna.** Planner tabhi use karta jab query ki shart index ki shart ko pakki tarah cover kare.`],
  quiz:[
    {q:`(city, status) index par kaun si query index use karegi?`, a:`**city akela** aur **city + status.** **status akela nahi** (pehla column nahi) -> Seq Scan (asli me dikha).`},
    {q:`Partial index kab sabse kaam ka?`, a:`Jab **kam rows** par kaam ho (failed, active, deleted_at is null). Asli me 1% failed rows par **240 kB** index vs poora **30 MB.**`}],
  recap:`Composite: order maayne (barabari pehle, range baad me, pehla column zaruri). Partial: kuch rows ka chhota index, query me wahi WHERE, unique-partial. Covering: INCLUDE se Index Only Scan, VACUUM ke baad Heap Fetches 0. Faltu index hatao, EXPLAIN se jaancho.`,
  can:[`Query dekh kar composite index ka sahi column order tay kar sakte ho.`, `Partial aur covering index kab banate ye samjha sakte ho.`]},

{ i:5, slug:'explain-analyze-read-query-plans-seq-index-bitmap-scan', icon:'activity', title:'EXPLAIN ANALYZE — read query plans, Seq Scan vs Index Scan vs Bitmap Scan',
  hook:`Query dheema hai: **kyu?** Andaza mat lagao, **database se puchho**: [[EXPLAIN ANALYZE]] **"maine ye raasta liya, itna waqt laga, itni rows"** bata deta. Jaise **GPS ka route + asli safar ka time.** Seekhne wali cheez: **plan padhna**, **Seq/Index/Bitmap scan ka matlab**, aur **andaza (estimate) vs asli (actual) rows** ka fark, jahan se **asli bug** pakadte. Sab asli 10 lakh rows par.`,
    points:[
    `**Teen command:** [[EXPLAIN query]] (**sirf plan, query chalti nahi**, andaze ke saath), [[EXPLAIN ANALYZE query]] (**asli me chalata, asli time/rows**), [[EXPLAIN (ANALYZE, BUFFERS)]] (**kitne page memory/disk se**). **Dhyan (bada):** **ANALYZE query ko sach me chalata**, **UPDATE/DELETE par asli badlav** hota! **Asli me** [[begin; explain analyze update ...; rollback;]] se **9 rows badli par rollback se wapas** (count 9 -> rollback ke baad 0). **Hamesha transaction + rollback.**`,
    `**Plan padhna:** **ped (tree)**, **andar wala pehle chalta**, **upar wala uska result leta.** **Har node:** [[cost=0.42..8.44 rows=1 width=79]] (**shuru..kul cost, andaza rows, row ki chaudai**) aur ANALYZE me [[actual time=0.017..0.017 rows=1 loops=1]]. **Cost ek andaze ki ikai**, **milliseconds nahi.**`,
    `**Seq Scan:** **poori table.** **Kab theek:** **chhoti table**, ya **query table ka bada hissa** chahti. **Asli me** [[where id > 10]] (**10 lakh me se sirf 10 chhodi**) **Parallel Seq Scan ~36 ms** (index se bhi bada hissa padhna padta). **Dikhe aur table badi, rows kam chahiye** -> **index sochna.**`,
    `**Index Scan:** **index se row dhoondo, phir table (heap) se row lao**, **ek ek karke.** **Asli me** [[where email = '...']] **Index Scan, 0.017 ms, Buffers: shared hit=4**; [[where id between 100 and 105]] **Index Scan.** **Kam rows ke liye.**`,
    `**Index Only Scan:** **sab kuch index me**, table nahi. **Asli me** [[count(*) where id < 20000]] **Index Only Scan, Heap Fetches: 0 (~2.1 ms).** **VACUUM ke baad.**`,
    `**Bitmap Heap Scan (beech ka raasta):** **pehle index se saari matching jagahon ka naksha (bitmap)** banao, **phir table ke page ek baar order me padho.** **Beech ki matra (na bahut kam na bahut zyada rows)** ya **kai index jodne** par. **Asli me** (city,status) wale sawal me **Bitmap Index Scan + Bitmap Heap Scan.** **"Recheck Cond"** dikhe to **bitmap lossy ho sakta**; **"Heap Blocks: exact/lossy".**`,
    `**Estimate vs Actual (sabse kaam ki cheez):** **Asli me** table st: **pehle analyze**, phir **100,000 rows ko 'rare' me badla bina analyze:** plan ne **rows=1 ka andaza** diya jabki **actual rows=100000** (**100,000 guna galat!**). **Galat andaza -> galat raasta** (jaise join/index ka chunav). **Hal:** [[analyze st]] -> **andaza 58,596** (actual 50,000 per worker x2). **Seekh:** **estimate aur actual me bada farak** dekho to **ANALYZE, stats ya index sochna.** **Autovacuum aam taur par khud karta** par **bade badlav ke turant baad** dheema.`,
    `**Sort ke tareeke:** [[order by amount, id limit 10]] -> **top-N heapsort, Memory: 26kB (~60 ms)**, **jabki** [[limit 50000 offset 900000]] ko **work_mem = 64kB** par **"Sort Method: external merge  Disk: 39808kB" (~3.2 sec)** (**disk par spill**). **Kaam:** **sort wale plan me "external merge / Disk"** dikhe to **work_mem badhao ya index se kram lo** (**default 4MB**, har sort par).`,
    `**Kya dekhna (checklist):** (1) **sabse zyada actual time wala node.** (2) **estimate vs actual rows.** (3) **Seq Scan jo badi table par kam rows ke liye.** (4) **Rows Removed by Filter bahut bada** (**asli me 333,333 per worker**). (5) **Sort Disk.** (6) **loops=bahut** (nested loop me andar wala baar-baar). (7) **Buffers read** (disk). (8) **Planning vs Execution time.**`,
    `**Sahi tarah nahi naapna:** **pehli chalne par cache garam nahi** (disk padhna), **doosri baar tez.** **2-3 baar chalao.** **Chhote data par plan alag** (seq scan sasta). **Production jaisa data** par dekho. **Time machine par nirbhar** (verify karo).`,
    `**Galtiyan:** (1) **EXPLAIN ANALYZE UPDATE/DELETE bina rollback.** (2) **Cost ko milliseconds samajhna.** (3) **Estimate-actual ka farak anadekha.** (4) **Chhote test data par optimise.** (5) **Seq Scan ko hamesha bura maanna.** (6) **Index bana kar plan na dekhna.** (7) **work_mem global bahut badha dena** (har sort/hash par, connections se guna). (8) **EXPLAIN ke bina "mujhe lagta hai".**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). ix = 1,000,000 rows
explain (analyze, buffers) select * from ix where email = 'u424242@x.com';
--  Index Scan using ix_email on ix  (cost=0.42..8.44 rows=1 width=79) (actual time=0.017..0.017 rows=1 loops=1)
--    Buffers: shared hit=4        Execution Time: 0.040 ms

explain (analyze, costs off) select count(*) from ix where id < 20000;     -- Index Only Scan, Heap Fetches: 0
explain (analyze, costs off) select count(*) from ix where id > 10;        -- Parallel Seq Scan (~36 ms) : bada hissa chahiye

-- estimate vs actual (stale stats)
create table st as select g id, case when g <= 10 then 'rare' else 'common' end kind from generate_series(1,200000) g;
analyze st;
update st set kind = 'rare' where id <= 100000;
explain analyze select count(*) from st where kind = 'rare';
--  Parallel Seq Scan ... (rows=1) (actual rows=50000 loops=2)    <- andaza 1, asli 100000 total
analyze st;     -- ab andaza ~58,596

-- sort spill
set work_mem = '64kB';
explain (analyze, costs off) select * from ix order by amount, id limit 50000 offset 900000;
--  Sort Method: external merge  Disk: 39808kB   (~3.2 s) ;  limit 10 par: top-N heapsort Memory: 26kB (~60 ms)

-- ANALYZE query ko chalata bhi hai : DML ko transaction me
begin; explain (analyze, costs off) update st set kind = 'x' where id < 10; rollback;`, note:`Sab plan aur timing asli PostgreSQL 16.15 par ek local run ke hain (machine par nirbhar). Cost ki ikai/formula aur parallel plan ka chunav apne version/settings par verify karo.`},
  mistakes:[
    `**EXPLAIN ANALYZE ko UPDATE/DELETE par bina transaction ke chalana.** ANALYZE query sach me chalata hai aur badlav ho jaata hai; begin ... rollback me chalao.`,
    `**Estimate aur actual rows ka farak anadekha karna.** Asli me stale stats se andaza 1 tha aur actual 100,000; ANALYZE ke baad theek hua. Galat andaza galat raasta chunwata.`],
  quiz:[
    {q:`Seq Scan, Index Scan, Bitmap Scan me fark?`, a:`**Seq:** poori table. **Index:** index se row, phir table se ek ek. **Bitmap:** index se jagahon ka naksha, phir page order me ek baar. Beech ki matra ya kai index jodne par Bitmap.`},
    {q:`Estimate aur actual rows me bada farak kya batata?`, a:`**Stats purane/galat** (ANALYZE chahiye) ya correlation ka jhanjhat. Asli me andaza rows=1 tha, actual 100,000; ANALYZE ke baad ~58,596 (per-worker ginti ke saath).`}],
  recap:`EXPLAIN (andaza), EXPLAIN ANALYZE (asli, DML par rollback), BUFFERS. Ped upar se neeche. Seq/Index/Index Only/Bitmap scan. Estimate vs actual (stale stats, analyze). Sort external merge Disk -> work_mem. Checklist. Garam cache, 2-3 baar chalao.`,
  can:[`EXPLAIN ANALYZE ka plan padh kar dheemapan ki jagah pakad sakte ho.`, `Seq, Index, Bitmap scan aur estimate-vs-actual ka matlab samjha sakte ho.`]},
];
