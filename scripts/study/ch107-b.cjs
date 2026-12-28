// Stage 7.3 · Chapter c7-3-4 Indexing, Storage & Query Processing · topics 5-9
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster postgres user se, shared_buffers 256 MB, parallel/jit band, psycopg 3.3.9, pg_trgm): covering index (INCLUDE) aur index-only scan with Heap Fetches aur visibility map, hash vs btree, BRIN, GIN (tsvector, jsonb, pg_trgm), bitmap AND, un halaaton me index kaam nahi karta (low cardinality, function on column, leading wildcard, id+1, type cast), planner ke estimate vs actual (stale statistics, correlated columns), EXPLAIN ANALYZE ka padhna. Mere bug/mixed: pehla covering test LIKE prefix par tha jo default collation me index use hi nahi karta (seq scan), isliye exact-match se dobara kiya; maine GiST aur asli bitmap index (Oracle ke jaise) nahi chalaye, Postgres ka "bitmap scan" alag cheez hai; created::date wale test me planner ne poora index scan kiya (Index Only Scan par seek nahi), isliye 67.8 ms; users table me city aur age columns correlated nikle (city=Pune and age=30 asal me 0 rows, planner ne ~1672 socha) jo mere data ki khasiyat hai; timings ek VM par best of 3, andaza. MySQL, Oracle, SQL Server ka vyavahar maine nahi chalaya, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'check', title:'Covering indexes and index-only scans',
  hook:`Covering index me query ke saare columns index me hi hote, to table (heap) chhuna nahi padta. **Mera test: exact email se email+city maangna: simple index me Index Scan 0.135 ms; INCLUDE (city) wale index me Index Only Scan 0.070 ms (Heap Fetches: 0). Par 1001 rows UPDATE karne ke baad Heap Fetches 2 ho gaye, VACUUM ke baad phir 0: visibility map ka khel.**`,
  points:[
    `**Analogy:** kitab ke index me hi jawab likha ho (page number ke saath shabd ka arth), to kitab kholni nahi padti.`,
    `**Index-only scan:** agar query ke saare columns index me, to heap ke pages nahi padhte.`,
    `**Postgres me INCLUDE:** CREATE INDEX ... ON users(email) INCLUDE (city): city payload ki tarah, search key nahi.`,
    `**Mera test (asli, 1M rows):** select email where email=...: Index Only Scan (0.304 ms, pehli baar thanda cache). select email, city: Index Scan 0.135 ms (city ke liye heap jana padta).`,
    `**INCLUDE ke baad (asli):** email, city: Index Only Scan using e2, 0.070 ms. Index size 44 MB (pehle 39 MB).`,
    `**Heap Fetches (asli):** EXPLAIN ANALYZE me Heap Fetches: 0.`,
    `**Visibility map ka jaal (asli):** 1001 rows UPDATE ki to wahi query Heap Fetches: 2 (un pages ki visibility poochhne heap gaya). VACUUM ke baad 0.`,
    `**Kyun:** MVCC me index row dikh rahi ya nahi, ye heap se pata; visibility map batata ki page me sab rows sabko dikhti, tab heap chhodna safe.`,
    `**Mera pehla test galat tha (asli, honest):** LIKE 'user7654%' par try kiya, par default collation me btree LIKE prefix ke liye use hi nahi hua (seq scan). Isliye exact-match se dobara.`,
    `**Daam:** index bada, update par zyada kaam; bahut saare columns INCLUDE na karo.`,
    `**Seema:** Postgres vyavahar; MySQL me "covering index" (Using index), SQL Server me INCLUDE: maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15, users 1M, email exact match
select email           : Index Only Scan using e1  0.304 ms
select email, city     : Index Scan using e1       0.135 ms
INCLUDE (city) e2      : Index Only Scan using e2  0.070 ms ; size 44 MB ; Heap Fetches: 0
after UPDATE of 1001 rows : Heap Fetches: 2 ; after VACUUM : Heap Fetches: 0
LIKE 'user7654%' (my first attempt) : Seq Scan (default collation: btree not used)`, note:NOTE},
  mistakes:[
    `**Index-only scan ko hamesha guaranteed maanna.** Visibility map par nirbhar; VACUUM zaroori.`,
    `**Har column INCLUDE kar dena.** Index phool jata.`],
  quiz:[
    {q:`Mere test me INCLUDE (city) se kya badla?`, a:`**Index Scan 0.135 ms se Index Only Scan 0.070 ms.**`},
    {q:`UPDATE ke baad Heap Fetches kyun aaye?`, a:`**Un pages ki visibility map saaf: VACUUM tak heap jana padta.**`}],
  recap:`Kitab analogy, index-only scan, INCLUDE, mera test, INCLUDE ke baad, Heap Fetches, visibility map, kyun, pehla test galat, daam, seema.`,
  can:[`Covering index aur index-only scan samjha sakte ho.`, `Heap Fetches ka matlab bata sakte ho.`]},

{ i:6, icon:'tag2', title:'Hash indexes, bitmap indexes, GIN/GiST (Postgres), full-text indexes',
  hook:`B-tree har kaam ke liye nahi; alag index alag sawal ke liye. **Mera test (Postgres 16): hash vs btree equality (md5 token, 1M rows): 0.143 ms vs 0.116 ms, size 32 MB vs 56 MB, par hash range query nahi sambhalta (seq scan). BRIN: 24 kB (btree 21 MB), 1.48 ms vs 0.65 ms. Full-text GIN: 200k docs: 28.6 ms se 3.67 ms. LIKE %steel% pg_trgm GIN se 20.0 ms se 7.1 ms. jsonb @> GIN: 30.1 ms se 1.53 ms.**`,
  points:[
    `**Analogy:** alag-alag index ke prakaar: dictionary (B-tree), exact locker number (hash), kitab ke har chapter ka ek-line saar (BRIN), shabd se panna-list (GIN).`,
    `**Hash index (asli):** sirf equality. token = ...: 0.143 ms (btree 0.116 ms); size 32 MB vs 56 MB. Range query par seq scan.`,
    `**BRIN (asli):** block range index: har block range ka min/max. Physically ordered column par. t3.id par: 24 kB (btree 21 MB); query 1.48 ms vs 0.65 ms. Chhota par kam sateek.`,
    `**GIN (inverted index):** value se rows ki list; arrays, jsonb, full-text ke liye. **GiST:** geometric/range jaise data ke liye (maine nahi chalaya).`,
    `**Full-text (asli):** tsvector + GIN: 200,000 docs par "steel & laptop": seq scan 28.6 ms, GIN 3.67 ms (index 12 MB).`,
    `**LIKE %steel% (asli):** bina trigram seq scan 20.0 ms; pg_trgm GIN ke saath 7.1 ms (index 8912 kB). Leading wildcard ka ilaaj.`,
    `**jsonb (asli):** j @> {tag: c, n: 7}: seq scan 30.1 ms; GIN 1.53 ms (1888 kB).`,
    `**Bitmap (Postgres ka scan):** do index ke matching pages ka bitmap AND/OR. Mere city + age query me BitmapAnd. Ye Oracle ke "bitmap index" (alag index type) jaisa nahi; wo maine nahi chalaya.`,
    `**Mera data ka dhyan (asli):** city=Pune and age=30 asal me 0 rows nikli (meri columns correlated), jabki planner ne ~1672 socha: estimates independence maanti.`,
    `**Chunav:** equality + range = B-tree; sirf equality (kam jagah) = hash; bahut badi ordered table = BRIN; text/array/json = GIN.`,
    `**Seema:** teeno ek VM par, ek data shape, best of 3; GiST, Oracle bitmap index, Elasticsearch maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15
hash vs btree token = ... : 0.143 ms (32 MB) vs 0.116 ms (56 MB) ; hash range query -> Seq Scan
BRIN vs btree on ordered id : 24 kB, 1.48 ms vs 21 MB, 0.65 ms
tsvector GIN (200k docs) : 28.6 ms -> 3.67 ms (12 MB)
LIKE '%steel%' : 20.0 ms -> pg_trgm GIN 7.1 ms (8912 kB)
jsonb @> : 30.1 ms -> GIN 1.53 ms (1888 kB)`, note:NOTE},
  mistakes:[
    `**Har sawal ke liye B-tree.** Text search/json ke liye GIN.`,
    `**Hash index ko range ke liye lagana.** Wo sirf equality.`],
  quiz:[
    {q:`Mere test me BRIN aur btree ka size fark?`, a:`**24 kB vs 21 MB (par BRIN thoda dheema: 1.48 ms vs 0.65 ms).**`},
    {q:`LIKE %steel% ko tez kaise kiya?`, a:`**pg_trgm GIN index: 20.0 ms se 7.1 ms.**`}],
  recap:`Index prakaar analogy, hash, BRIN, GIN/GiST, full-text, LIKE trigram, jsonb, bitmap, correlated data, chunav, seema.`,
  can:[`Hash, BRIN aur GIN ka kaam bata sakte ho.`, `Sawal ke hisaab se index prakaar chun sakte ho.`]},

{ i:7, icon:'ban', title:'When indexes do not help — low cardinality, functions on columns, leading wildcards',
  hook:`Index hone par bhi planner seq scan chun leta ya index bekar jata. **Mera test (1M rows): status=inactive (2%) index scan 8.4 ms; status=active (98%) seq scan 69.5 ms (zabardasti index 75.0 ms). lower(email)=... seq scan 199.5 ms, expression index ke baad 0.135 ms. created::date = ... poora index scan 67.8 ms, range likhne par 0.17 ms. id+1=... seq scan 43.2 ms vs id=... 0.082 ms.**`,
  points:[
    `**Analogy:** agar kitab ke 98% pannon par wahi shabd ho to index dekhne se acchha poori kitab padho.`,
    `**Low cardinality (asli):** status ke do value, 98%-2%. inactive (2%): Index Scan 8.4 ms. active (98%): Seq Scan 69.5 ms; zabardasti index (enable_seqscan off) 75.0 ms: index se kuch nahi mila.`,
    `**Beech ka case (asli):** city=Pune (10%, 100,000 rows): Bitmap Heap Scan 21.2 ms.`,
    `**Column par function (asli):** lower(email)='...': Seq Scan 199.5 ms (har row par function). Plain email=: Index Scan 0.101 ms. **Ilaaj:** expression index lower(email): 0.135 ms.`,
    `**created::date (asli):** cast ki wajah se seek nahi; poora index scan 67.8 ms. **Range likho:** created >= d and created < d+1: 0.17 ms.`,
    `**Column par arithmetic (asli):** id+1=765433: Seq Scan 43.2 ms; id=765432: 0.082 ms. Arithmetic constant ki taraf karo.`,
    `**Leading wildcard (asli):** email LIKE '%76543@mail.in': Seq Scan 70.2 ms. LIKE 'user76543%' bhi mere default (C.UTF-8) me btree se seq scan 50.8-72.4 ms; **text_pattern_ops** index se 0.13 ms.`,
    `**Type cast (asli):** id::text='765432': Seq Scan 74.9 ms. Par id='765432' (string literal) me Postgres literal ko int banata, index use hua.`,
    `**OR (asli):** id=5 OR email=...: Bitmap OR se index chala (0.10 ms): hamesha OR bekar nahi.`,
    `**Chhoti table (asli):** 100 rows: Seq Scan: index ka fayda nahi.`,
    `**Seema:** Postgres planner ke natije; MySQL/Oracle me function-based index aur cast ke niyam alag. **Verify karo.** Planner ka faisla statistics par bhi nirbhar.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, users 1M
status='inactive' (2%) Index Scan 8.4 ms | status='active' (98%) Seq Scan 69.5 ms (forced index 75.0 ms)
lower(email)=...  Seq Scan 199.5 ms -> expression index 0.135 ms
created::date = ... full Index Only Scan 67.8 ms -> range rewrite 0.17 ms
id+1=765433 Seq Scan 43.2 ms | id=765432 0.082 ms ; id::text='765432' Seq Scan 74.9 ms
LIKE 'user76543%' with default btree: Seq Scan ; with text_pattern_ops: 0.13 ms`, note:NOTE},
  mistakes:[
    `**Index banakar maan lena ki query tez hogi.** EXPLAIN dekho.`,
    `**WHERE me column par function lagana.** Seq scan; function ko constant par lagao ya expression index.`],
  quiz:[
    {q:`Mere active (98%) query me planner ne seq scan kyun chuna?`, a:`**Zyadatar rows chahiye: index ghumna mehenga (zabardasti index 75.0 ms vs seq 69.5 ms).**`},
    {q:`lower(email) ka ilaaj?`, a:`**Expression index on lower(email): 199.5 ms se 0.135 ms.**`}],
  recap:`Kitab analogy, low cardinality, beech ka case, function, cast, arithmetic, wildcard, type cast, OR, chhoti table, seema.`,
  can:[`Index kab bekar hota pehchan sakte ho.`, `Function ya wildcard wali query ka ilaaj bata sakte ho.`]},

{ i:8, icon:'sliders', title:'Query execution — parser, planner, optimizer, executor',
  hook:`SQL query chaar kadam se guzarti: parse, rewrite/analyze, plan (optimizer), execute. **Mera test: EXPLAIN ANALYZE me Planning Time aur Execution Time alag dikhe (email lookup: planning 0.150 ms, execution 0.091 ms). Planner statistics par chalta: naye table me 499,000 rows k=7 daale bina ANALYZE ke, planner ne 4,426 rows socha (asal 499,010) aur bitmap scan chuna; ANALYZE ke baad sahi 499,000 aur seq scan.**`,
  points:[
    `**Analogy:** restaurant ka order: waiter samjhe (parser), menu se check kare (analyzer), chef sabse sasta tareeka chune (optimizer), phir pakaye (executor).`,
    `**Parser:** SQL text ko parse tree me; syntax ki jaanch.`,
    `**Analyzer/rewriter:** table, column naam resolve, views ko expand.`,
    `**Planner/optimizer:** kai tareeke (seq scan, index, join order, join algorithm) ki cost andaza (statistics se) aur sabse sasta plan.`,
    `**Executor:** plan ke nodes chalata, rows ek-ek karke upar bhejta.`,
    `**Planning vs execution (asli):** email lookup: Planning Time 0.150 ms, Execution Time 0.091 ms: chhoti query me plan banana hi bada hissa. Maine parser ka alag time nahi naapa.`,
    `**Statistics (asli, stale):** table st: 1,000 rows ANALYZE, phir 499,000 rows k=7 (bina ANALYZE). Planner: rows=4426 (asal 499,010), Bitmap Heap Scan.`,
    `**ANALYZE ke baad (asli):** rows=499,000: Seq Scan sahi chuna. Purane stats = galat plan.`,
    `**Correlated columns (asli):** city=Pune and age=30: planner ~1672, asal 0 (meri columns correlated, planner independence maanta).`,
    `**Cost model:** planner ki cost abstract units hai (page padhna, row jaanchna), milliseconds nahi.`,
    `**Seema:** Postgres ka planner; MySQL/Oracle ka alag. Prepared statements ke generic vs custom plan maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15
Planning Time 0.150 ms ; Execution Time 0.091 ms (email lookup with index)
stale stats: estimate rows=4426, actual 499,010 -> Bitmap Heap Scan
after ANALYZE: estimate rows=499,000 -> Seq Scan
city='Pune' and age=30: estimate ~1672, actual 0 (correlated columns in my data)`, note:NOTE},
  mistakes:[
    `**Optimizer ko hamesha sahi maanna.** Mere stale-stats test me 4426 vs 499,010.`,
    `**ANALYZE bhoolna bade data change ke baad.** Plan bigad sakta.`],
  quiz:[
    {q:`Mere stale statistics test me planner ne kitni rows socha aur asal kitni?`, a:`**4426 socha, asal 499,010; ANALYZE ke baad 499,000.**`},
    {q:`Query ke chaar kadam?`, a:`**Parse, analyze/rewrite, plan (optimizer), execute.**`}],
  recap:`Restaurant analogy, parser, analyzer, optimizer, executor, planning vs execution, stale stats, ANALYZE, correlated, cost, seema.`,
  can:[`Query ke chaar kadam bata sakte ho.`, `Statistics ka plan par asar samjha sakte ho.`]},

{ i:9, icon:'activity', title:'EXPLAIN and EXPLAIN ANALYZE — seq scan, index scan, nested loop, hash join, merge join',
  hook:`EXPLAIN plan dikhata (andaza), EXPLAIN ANALYZE query chalakar asli time/rows. **Mere test: Seq Scan cost 27476, actual 64-83 ms, Rows Removed by Filter 999,999, Buffers hit=2434 read=12542; Index Scan cost 8.44, actual 0.026 ms, Buffers 4. Top-N query me Limit > Sort (top-N heapsort, Memory 27 kB) > Seq Scan: 87.067 ms, buffers ~14,976, jabki composite index me sirf Index Scan 0.078 ms.**`,
  points:[
    `**EXPLAIN:** plan ka tree, cost (startup..total) aur estimated rows; query chalti nahi.`,
    `**EXPLAIN ANALYZE:** query chalata, actual time aur rows, loops. **Dhyan:** INSERT/UPDATE ko ANALYZE se chalaoge to asal me chalega (transaction me rakho).`,
    `**BUFFERS (asli):** shared hit (cache), read (disk/OS). Seq scan: hit=2434 read=12542.`,
    `**Seq Scan (asli):** cost 0.00..27476, Rows Removed by Filter 999,999, actual 64-83 ms.`,
    `**Index Scan (asli):** cost 0.42..8.44, actual 0.026..0.027 ms, Buffers hit=1 read=3.`,
    `**Padhne ka tareeka:** andar ke node se bahar; estimated rows vs actual rows (bada fark = stats ki dikkat), loops, Rows Removed by Filter (zyada = filter index me nahi), Sort Method (disk spill?).`,
    `**Top-N (asli):** Limit > Sort (Sort Method: top-N heapsort Memory 27kB) > Seq Scan: 80,000 rows chhaan kar 20 rakhe: 87.067 ms, buffers hit=2208 read=12768.`,
    `**Composite index ke baad (asli):** Limit > Index Scan using u2_comp (city, status, created DESC): actual 0.031..0.060 ms, buffers hit=20 read=3, total 0.078 ms: sort ka kaam index ne le liya.`,
    `**Join nodes:** Nested Loop, Hash Join, Merge Join (agle page me naape).`,
    `**Estimate vs actual (asli):** stale stats me rows=4426 vs actual 499,010: yahi sabse bada sanket.`,
    `**Seema:** time ek VM par; cost units alag; Postgres format. MySQL EXPLAIN alag dikhta. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15, EXPLAIN (ANALYZE, BUFFERS)
Seq Scan on users (cost=0.00..27476.00 rows=1) actual 64..83 ms ; Rows Removed by Filter 999999 ; Buffers hit=2434 read=12542
Index Scan using idx_email (cost=0.42..8.44) actual 0.026..0.027 ms ; Buffers hit=1 read=3
Top-N: Limit > Sort (top-N heapsort, Memory 27kB) > Seq Scan ; 87.067 ms
after composite (city, status, created DESC): Limit > Index Scan, 0.031..0.060 ms, Execution 0.078 ms`, note:NOTE},
  mistakes:[
    `**Sirf EXPLAIN dekhna, ANALYZE nahi.** Andaza aur asli alag ho sakte.`,
    `**Estimated aur actual rows ka fark ignore karna.** Wahi aksar asli wajah.`],
  quiz:[
    {q:`EXPLAIN aur EXPLAIN ANALYZE me fark?`, a:`**EXPLAIN sirf plan/andaza; ANALYZE query chalakar asli time aur rows.**`},
    {q:`Mere top-N query ne composite index ke baad sort kyun nahi kiya?`, a:`**Index (city, status, created DESC) pehle se sorted tha: seedha 20 rows.**`}],
  recap:`EXPLAIN, ANALYZE, BUFFERS, Seq Scan, Index Scan, padhne ka tareeka, top-N, composite ke baad, join nodes, estimate vs actual, seema.`,
  can:[`EXPLAIN ANALYZE padh sakte ho.`, `Estimate aur actual ka fark pakad sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
