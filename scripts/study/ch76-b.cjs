// Stage 5.1 · Chapter c5-1-3 Databases in System Design · topics 4-7
const NOTE = 'PostgreSQL 16.15, SQLite 3.53.1 (FTS5) aur DuckDB 2.0.1 asli, is sandbox par (2-core VM) chale; data synthetic (random/Zipf) hai, asli workload nahi. MongoDB, Cassandra, InfluxDB, TimescaleDB, BigQuery, Redshift, Elasticsearch/OpenSearch nahi chalaye (install nahi). ms/us aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'hash', title:'Database indexes in scale — index bloat, index maintenance overhead',
  hook:`Index read tez karta par **likhne par kharcha** (har index update hota) aur **jagah** leta. Asli PostgreSQL (10 lakh rows): **point query bina index 44 ms, index ke saath 0.96 ms**; par **insert: 0 index 1810 ms, 1 index 3566 ms (2.0x), 3 index 9086 ms (5.0x), 5 index 14629 ms (8.1x).** **Bloat:** indexed column par poori table update karne se **table 84 MB se 169 MB, index 25 se 40 MB**; 3 updates ke baad table 338 MB; **VACUUM se file nahi ghati; REINDEX se index 72 se 20 MB.**`,
  points:[
    `**Index ka fayda (asli, 10 lakh rows):** **a = 424242 query: bina index 44 ms, index ke saath 0.96 ms.**`,
    `**Range query (asli):** **a < 1000 (~1000 rows): 32 ms se 9.17 ms; aadhi table (a < 500000): 106 ms se 39 ms.** Jitni zyada rows, utna kam fayda.`,
    `**Likhne ka kharcha (asli, 10 lakh rows insert):** **0 index 1810 ms; 1 index 3566 ms (2.0x); 3 index 9086 ms (5.0x); 5 index 14629 ms (8.1x).**`,
    `**Jagah (asli):** **table 81 MB; 1 index +24 MB; 3 index +70 MB; 5 index (text md5 samet) +168 MB.** Indexes table se bhi bade ho sakte.`,
    `**Seekh:** **har index ek tax: sirf wahi lagao jo query ko chahiye.** Padhne wale kam use hone wale index hatao.`,
    `**Bloat (asli, autovacuum band karke dikhaya):** **indexed column a par 10 lakh rows update: 14,084 ms; table 84 se 169 MB; index a 25 se 40 MB.**`,
    `**3 baar poori update ke baad (asli):** **table 338 MB; index a 72 MB, b 51 MB, c 53 MB.**`,
    `**VACUUM (asli):** **2682 ms, par table/index ki file nahi ghati (jagah dobara use ke liye khali).**`,
    `**REINDEX (asli):** **1395 ms; index 72/51/53 se 20/20/20 MB; table abhi bhi 338 MB.** Production me autovacuum chalta; maine jaanboojhkar band kiya.`,
    `**HOT update (asli):** **index-vihin column badalne par 5 lakh me 2,17,056 update "HOT" (index chhoote bina), fillfactor 70 par; us column par index lagane ke baad 0 HOT.**`,
    `**Galtiyan:** (1) **Har column par index.** (2) **Write-heavy table par bahut index.** (3) **Bloat ko anadekha karna.** (4) **VACUUM se file chhoti hone ki umeed.** (5) **Index ke fayde ko bina napey maan lena.** (6) **Synthetic data ke numbers ko asli maan lena.**`
  ],
  code:{demo:false, src:`-- Asli: PostgreSQL 16.15 (2-core VM), 1M rows, synthetic random columns
-- insert 1M rows: 0 idx 1810 ms | 1 idx 3566 | 3 idx 9086 | 5 idx 14629 ms ; indexes size 0 / 24 / 70 / 168 MB (table 81 MB)
-- point query: no index 44 ms -> 0.96 ms ; update indexed col (autovacuum off): table 84 -> 169 MB (338 MB after 3 updates)
-- after VACUUM: same size ; after REINDEX: indexes 72/51/53 -> 20/20/20 MB ; HOT updates: 217,056 of 500,000 (no index on v), 0 with index
create index t3_a on t3(a);
select pg_size_pretty(pg_relation_size('t3_a'));`, note:NOTE},
  mistakes:[
    `**Har column par index.** 5 index se insert 8.1x dheema (1810 se 14629 ms), 168 MB extra.`,
    `**VACUUM se file chhoti hone ki umeed.** Mere run me size wahi (338 MB); REINDEX se index ghata.`],
  quiz:[
    {q:`Index ka kharcha?`, a:`**Har write par update, aur jagah.**`},
    {q:`Bloat kaise ghatate?`, a:`**REINDEX / VACUUM FULL; production me autovacuum theek rakho.**`}],
  recap:`Fayda, range, likhne kharcha, jagah, seekh, bloat, 3 updates, VACUUM, REINDEX, HOT, galtiyan.`,
  can:[`Index ka fayda aur kharcha bata sakte ho.`, `Bloat ke karan aur upay jante ho.`]},

{ i:5, icon:'clock', title:'Time-series databases — InfluxDB, TimescaleDB — optimized for time-ordered data',
  hook:`**Time-series data:** har record ke saath time, mostly naya data jodna, purana kabhi nahi badalna, aur zyadatar **samay ki seema** se query. InfluxDB/TimescaleDB isi ke liye bane; **maine ye dono nahi chalaye (install nahi)**, par wahi tareeke PostgreSQL 16 me aazmaye. 50 lakh points: **1-ghante ki range (1.8 lakh rows) bina index 192.6 ms; btree 12.8 ms; BRIN 13.3 ms (BRIN sirf 24 kB, btree 35 MB)**; **retention: ek din ka 20 lakh rows DROP PARTITION 76.4 ms vs DELETE 951 ms**; **parquet 41 MB vs Postgres 261 MB; hourly rollup DuckDB 41 ms vs Postgres 451 ms.**`,
  points:[
    `**Time-series ki pehchan:** **zyadatar append, time ke kram me, purana nahi badalta, queries time-range par, purana data kuch din baad hatana (retention).**`,
    `**Mera data (asli):** **500 devices, har 10 second par ek point, 50 lakh rows; PostgreSQL me table 249 MB, likhne me 6603 ms.**`,
    `**Range query (asli, 1 ghanta = 1,80,000 rows):** **bina index 192.6 ms; btree 12.8 ms; BRIN 13.3 ms.**`,
    `**BRIN kya:** **block-range index: har kuch pages ka min/max time. Bahut chhota (24 kB vs btree 35 MB), jab data time ke kram me bhara ho.**`,
    `**BRIN ki shart (meri jaankari, nahi napi):** **data ka kram time se milta ho; out-of-order bharne par kamzor.** "verify karo".`,
    `**Retention (asli):** **ek din ka 20 lakh rows: DROP PARTITION 76.4 ms; DELETE 951 ms (aur dead rows vacuum ke liye).**`,
    `**Partition by time:** **purana data poora partition drop karke hatao; query sirf kaam ke partitions chhuti.** Ye TimescaleDB jaise tools ka asli idea (meri jaankari).`,
    `**Compression (asli, synthetic):** **50 lakh timestamp 40 MB raw; zlib 0.08 MB (bahut dohrav wala synthetic data, asli data par itna nahi hoga); delta-of-delta 0.059 MB.**`,
    `**Noisy floats (asli):** **10 lakh float 8 MB; zlib 7.16 MB (kam compress).** Shor wale values chhote nahi hote.`,
    `**Rollup (asli):** **hourly average 50 lakh rows par: Postgres 451 ms; DuckDB 41 ms.** Parquet file 41 MB vs Postgres table+BRIN 261 MB.`,
    `**Galtiyan:** (1) **Time ke bina index/partition.** (2) **DELETE se retention (dheema, bloat).** (3) **Out-of-order data par BRIN ka bharosa.** (4) **Synthetic compression ratio ko asli maan lena.** (5) **Bahut zyada cardinality (series) ko anadekha karna (maine nahi napa).** (6) **InfluxDB/TimescaleDB ke daave bina verify kiye.**`
  ],
  code:{demo:false, src:`-- Asli: PostgreSQL 16.15, 5M rows (500 devices x 10 s), 2-core VM; InfluxDB/TimescaleDB nahi chalaye
-- 1-hour range (180,000 rows): no index 192.6 ms | btree(ts) 12.8 ms | BRIN(ts) 13.3 ms ; index size btree 35 MB, BRIN 24 kB
-- retention 2M rows: DROP PARTITION 76.4 ms vs DELETE 951 ms ; hourly rollup: postgres 451 ms vs duckdb 41 ms ; parquet 41 MB vs postgres 261 MB
create index m_brin on m using brin(ts);
alter table p detach partition p_0; drop table p_0;       -- retention`, note:NOTE},
  mistakes:[
    `**DELETE se retention.** Mere run me 951 ms vs DROP PARTITION 76.4 ms, upar se dead rows.`,
    `**Synthetic compression ko asli maan lena.** 40 MB se 0.08 MB bahut dohrav wale nakli data par.`],
  quiz:[
    {q:`BRIN ka fayda?`, a:`**Bahut chhota index (24 kB) jab data time ke kram me ho.**`},
    {q:`Retention ka tez tareeka?`, a:`**Partition drop karna.**`}],
  recap:`Pehchan, mera data, range, BRIN, BRIN shart, retention, partition, compression, floats, rollup, galtiyan.`,
  can:[`Time-series ki pehchan bata sakte ho.`, `Partition aur BRIN ka idea samjha sakte ho.`]},

{ i:6, icon:'columns', title:'Column-oriented databases — Cassandra, BigQuery, Redshift — analytics at scale',
  hook:`**Row store** ek row ke saare column saath rakhta (OLTP: ek record chahiye). **Column store** ek column ke saare values saath (analytics: kuch columns ka sum/average). Maine **DuckDB (columnar) vs PostgreSQL (row) 30 lakh rows x 20 columns** par napa: **ek column ka sum DuckDB 1.7 ms vs Postgres 124 ms**; **group by 6.7 ms vs 190 ms**; par **primary key se ek row: DuckDB 632 us vs Postgres 75 us**, aur **1500 single-row insert: 1418 us vs 63 us har ek.** BigQuery, Redshift, Cassandra **nahi chalaye.**`,
  points:[
    `**Row store:** **ek row ke sab column paas-paas; ek poora record uthana aasan.** Postgres jaise.`,
    `**Column store:** **ek column ke sab values paas-paas; sirf zaroori columns padhte, compression achha.** DuckDB jaise.`,
    `**Analytics asli (30 lakh rows x 20 int columns):** **sum(c3): DuckDB 1.7 ms, Postgres 124 ms; saare 20 ka sum: 22.9 ms vs 288 ms; group by c5 avg(c7): 6.7 ms vs 190 ms.**`,
    `**Seekh:** **column store ka fayda sabse zyada jab kam columns, bahut rows. 20 me se 1 padhne par ~72 guna (1.7 vs 124 ms); saare 20 par ~13 guna.**`,
    `**Point lookup (asli):** **primary key se ek row: DuckDB p50 632 us / p99 951; Postgres 75 us / 140.** Row store yahan jeeta.`,
    `**Single-row insert (asli, autocommit):** **1500 inserts: DuckDB 1418 us har ek; Postgres 63 us (synchronous_commit=off).** Column store chhote likhne ke liye nahi.`,
    `**Compression (asli, pichhla page ka data):** **50 lakh rows: Postgres 261 MB, DuckDB file 43 MB, parquet 41 MB.**`,
    `**OLTP vs OLAP:** **OLTP (ek-ek transaction): row store; OLAP (bade analytics): column store.** Aksar dono alag-alag (data warehouse).`,
    `**Cassandra ka naam:** **"wide-column" kehlata par analytics column store (jaise BigQuery) nahi; row-keyed. Meri jaankari, "verify karo".**`,
    `**BigQuery/Redshift:** **maine nahi chalaye; scale par kaise baante, daam, wo docs me "verify karo".**`,
    `**Galtiyan:** (1) **Analytics ko row store par chalate rehna.** (2) **Column store par chhote transactional likhne.** (3) **Cassandra ko BigQuery jaisa analytics maan lena.** (4) **Saare columns padhna (SELECT *).** (5) **Ek machine ke DuckDB ke numbers ko cloud warehouse ka natija batana.** (6) **Bina data/query napey chunna.**`
  ],
  code:{demo:false, src:`-- Asli: DuckDB 2.0.1 vs PostgreSQL 16.15, 3M rows x 20 int columns, 2-core VM (BigQuery/Redshift/Cassandra nahi chalaye)
-- select sum(c3)            : duckdb 1.7 ms | postgres 124 ms
-- sum of all 20 columns     : duckdb 22.9 ms | postgres 288 ms
-- group by c5, avg(c7)      : duckdb 6.7 ms | postgres 190 ms
-- point lookup by PK p50    : duckdb 632 us | postgres 75 us
-- 1500 single-row inserts   : duckdb 1418 us each | postgres 63 us each (synchronous_commit=off)
select c5, avg(c7) from w group by c5;`, note:NOTE},
  mistakes:[
    `**Analytics ko row store par chalate rehna.** Mere run me 1 column ka sum 124 ms vs 1.7 ms.`,
    `**Column store par chhote transactional likhne.** Mere run me 1418 us vs Postgres 63 us har insert.`],
  quiz:[
    {q:`Column store kab jeeta?`, a:`**Kam columns par bahut rows ka analytics.**`},
    {q:`Row store kab jeeta?`, a:`**Ek poora record uthana ya chhote transactional likhna.**`}],
  recap:`Row store, column store, analytics, seekh, point lookup, insert, compression, OLTP vs OLAP, Cassandra, BigQuery/Redshift, galtiyan.`,
  can:[`Row aur column store ka fark bata sakte ho.`, `OLTP aur OLAP ka chunav kar sakte ho.`]},

{ i:7, icon:'search', title:'Search databases — Elasticsearch, OpenSearch — inverted index, full-text search, faceting',
  hook:`**Search database** ka dil **inverted index** hai: har shabd ke liye "kaun-kaun se documents me". Jaise **kitaab ke peeche ka index.** **Elasticsearch/OpenSearch maine nahi chalaye (install nahi)**; par wahi idea SQLite FTS5 aur PostgreSQL GIN me asli chalaya (2 lakh documents, 30 shabd har ek): **"w50 AND w200" LIKE scan 80 ms (136 rows, 4 chhoot gaye) vs FTS5 0.9 ms (140 rows)**; **Postgres GIN 1.0 ms vs LIKE 115 ms**; **facet ginti (category-wise) 4 ms.** Mera apna inverted index **3000 queries par brute se 0 mismatch.**`,
  points:[
    `**Inverted index:** **shabd se documents ki list (shabd -> doc ids).** Search = lists ka milan (AND = intersection).`,
    `**Mera test data:** **2 lakh documents x 30 shabd, 20,000 shabd ka Zipf vocabulary (synthetic).**`,
    `**Mera khud ka inverted index (asli):** **20,000 terms, 52 lakh postings; AND query ~153 us (Python sets); 3000 queries par brute (sampled docs) se 0 mismatch.**`,
    `**LIKE scan ka daam (asli):** **"w50 AND w200": 80 ms; "w1000 AND w5000": 95 ms (har baar poori table).**`,
    `**FTS5 (SQLite, asli):** **wahi queries 0.9 ms aur 0.2 ms; index build 1268 ms.**`,
    `**Sahi jawab ka sabaq (asli):** **LIKE (shabd ke baad space ke saath) ne 136 rows diye, FTS5 ne 140: 4 docs chhoot gaye (shabd shuru/ant me).** Text-match LIKE se karna jokhim bhara.`,
    `**PostgreSQL GIN (asli):** **tsvector par GIN: 1.0 ms (140 rows) vs LIKE 115 ms; tsvector banana 4188 ms, GIN build 1800 ms; GIN 19 MB, table (tsvector samet) 138 MB.**`,
    `**Faceting (asli):** **text match ke natije par category-wise ginti (book 579, laptop 589, phone 616, shoe 590, tv 545): 4 ms.** Elasticsearch me "aggregations" yahi.`,
    `**Ranking:** **BM25 jaisa score (shabd kam documents me aur zyada baar aaye to upar); FTS5 me bm25() hai.** Maine ranking ki gunvatta nahi jaanchi.`,
    `**Jo nahi chalaya:** **Elasticsearch/OpenSearch ke shards, replicas, analyzers, refresh/near-real-time; "verify karo".**`,
    `**Galtiyan:** (1) **Text search ke liye LIKE '%shabd%'.** (2) **Search index ko primary database maan lena.** (3) **Analyzer/stemming ke bina bhasha ki khoj.** (4) **Index aur source ko sync na rakhna.** (5) **Synthetic data ke numbers ko asli maan lena.** (6) **Elasticsearch ke daave bina verify kiye.**`
  ],
  code:{demo:false, src:`# Asli: SQLite 3.53.1 FTS5 + PostgreSQL 16.15 GIN + mera Python inverted index; 200000 docs x 30 words (Zipf vocab 20000); Elasticsearch nahi chalaya
# 'w50 AND w200': LIKE scan 80 ms (136 rows, misses 4) | FTS5 0.9 ms (140) | postgres GIN 1.0 ms (140) vs LIKE 115 ms
# my inverted index: 5.2M postings, AND ~153 us, 0 mismatches / 3000 vs brute ; facet count 4 ms
inv = defaultdict(list)
for i, d in enumerate(docs):
    for w in set(d): inv[w].append(i)
res = set(inv[a]) & set(inv[b])                      # AND query`, note:NOTE},
  mistakes:[
    `**Text search ke liye LIKE '%shabd%'.** Mere run me 80 ms aur 4 docs chhoot gaye (136 vs 140).`,
    `**Search index ko hi primary database maan lena.** Wo copy hai; source ke saath sync rakhna padta.`],
  quiz:[
    {q:`Inverted index kya?`, a:`**Shabd se documents ki list.**`},
    {q:`Faceting kya?`, a:`**Search natije par category-wise ginti.**`}],
  recap:`Inverted index, data, khud ka index, LIKE daam, FTS5, sabaq, GIN, faceting, ranking, nahi chalaya, galtiyan.`,
  can:[`Inverted index ka kaam samjha sakte ho.`, `LIKE ki jagah sahi tareeka chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
