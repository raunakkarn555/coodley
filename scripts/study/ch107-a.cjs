// Stage 7.3 · Chapter c7-3-4 Indexing, Storage & Query Processing · topics 0-4
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster postgres user se, shared_buffers 256 MB, parallel aur jit band, psycopg 3.3.9, pageinspect, numpy): 1,000,000 row ki users table (id, email, city, age, status, created, token), heap page ka andar ka dhancha, seq scan vs index lookup, EXPLAIN ANALYZE, indexes ka insert par kharcha, row vs column ka chhota Python/numpy test, B-tree ka asli shape (bt_metap, bt_page_stats), CLUSTER, composite index. Mere bug/mixed: pehle composite/covering test galat design ke the (id<0 jaisi shart se planner primary key chun leta tha, aur LIKE prefix default collation me index nahi use karta), unhe naye test (1M rows, har column ki 1000 distinct values) se badla; insert test ke print me 100k likha tha par asal me 200k rows the; CLUSTER test ke label me "5000 ids" likha tha par query age 30-31 ki thi (~33,000 rows); users table 117 MB se 140 MB ho gayi kyunki maine beech me UPDATE kiye (bloat); "row vs column" test asli column store nahi (Postgres row store hai, narrow table sirf ek column ki table, aur numpy/Python list memory me), isliye wo sirf idea dikhata hai; timings ek VM par best of 3, andaza. Postgres me InnoDB/SQL Server jaisa clustered index nahi hota, wo maine nahi chalaya. MySQL, Oracle, ClickHouse/Parquet maine nahi chalaye, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'How data is stored — pages, heap files, row vs column stores',
  hook:`DB data ko fixed size ke pages me rakhta, aur pages ek file (heap) me. **Mera Postgres test: 1,000,000 rows ki table 117 MB = 14,976 pages x 8192 bytes, yani lagbhag 66.8 rows har page par. Pehle page me rows ke offsets 8080, 7968, 7856 aur har row 105 bytes; page header me lower=304, upper=352: row pointers neeche se badhte, rows upar se. Aur ek chhota test: ek column ka sum wide table se 50.4 ms, usi ek column ki alag narrow table se 32.0 ms, numpy me 0.474 ms.**`,
  points:[
    `**Analogy:** register ke pannon me likhna: har panna (page) ek saath padhte; ek panne par kai entries.`,
    `**Page:** disk se padhne ki ikai (Postgres me 8 KB, maine block_size dekha: 8192). DB ek row nahi, poora page padhta.`,
    `**Heap file:** pages ki bina order wali list; naye row jahan jagah mile wahin.`,
    `**Mera numbers (asli):** 1M rows: 117 MB, 14,976 pages, ~66.8 rows/page. Primary key index alag: 21 MB.`,
    `**Page ke andar (asli, pageinspect):** pehli teen rows lp 1, 2, 3, offsets 8080, 7968, 7856, length 105 har. Header: lower 304, upper 352, pagesize 8192. Item pointers lower se badhte, row data upper se ghatte; beech ki khaali jagah.`,
    `**Row kitni badi:** mere 7 columns ki row ~105 bytes data + header; isliye ek page par ~67.`,
    `**Row store:** ek row ke saare columns saath. Faida: poori row ek jagah (OLTP: ek order ka sab kuch). Nuksan: sirf ek column chahiye to bhi poori row padhni.`,
    `**Column store:** ek column ke saare values saath. Faida: analytics (sum, avg ek column par), achhi compression. Nuksan: poori row jodna mehenga, ek row insert/update mehenga.`,
    `**Mera chhota test (asli, par asli column store nahi):** wide table users (140 MB baad me bloat se) sum(age): 50.4 ms. Alag narrow table age_only (35 MB): 32.0 ms. numpy int16 column memory me (2 MB): 0.474 ms. Python tuples me ek field sum: 20.7 ms vs list me 4.3 ms.`,
    `**Seekh:** jitna kam data padhna, utna tez. Par meri narrow table bhi row store hai (har row ka header 24 bytes), isliye 35 MB. Asli column store (Parquet, ClickHouse) maine nahi chalaya. **Verify karo.**`,
    `**Full row lookup (asli):** wide table me primary key se poori row 0.125 ms: row store ka asli fayda.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, 1M-row users table
table 117 MB = 14,976 pages x 8192 B (~66.8 rows/page) ; pk index 21 MB
page 0: line pointers lp1..3 offsets 8080 7968 7856, length 105 ; header lower=304 upper=352
sum(age): wide table 50.4 ms (140 MB after my updates) | narrow age_only 32.0 ms (35 MB) | numpy int16 0.474 ms
python tuples 20.7 ms vs list 4.3 ms ; full-row lookup by pk 0.125 ms`, note:NOTE},
  mistakes:[
    `**Sochna ki DB ek-ek row padhta.** Wo page padhta.`,
    `**Column store ko OLTP ke liye hamesha behtar maanna.** Mera full row lookup row store me tez tha.`],
  quiz:[
    {q:`Mere Postgres me page ka size aur ek page par kitni rows?`, a:`**8192 bytes, lagbhag 66.8 rows (1M rows, 14,976 pages).**`},
    {q:`Column store kab achha?`, a:`**Analytics jahan ek-do column ka sum/avg (mera numpy sum 0.474 ms vs 50.4 ms).**`}],
  recap:`Register analogy, page, heap, mere numbers, page ke andar, row store, column store, chhota test, seekh, full row lookup.`,
  can:[`Page aur heap file samjha sakte ho.`, `Row store aur column store ka fark bata sakte ho.`]},

{ i:1, icon:'search', title:'Why indexes exist — full table scan vs index lookup',
  hook:`Index ek alag sorted structure hai jo row ka pata batata, poori table nahi padhni padti. **Mera test (1M rows): email se ek user dhoondhna: bina index seq scan 83.129 ms (999,999 rows hataye, 14,976 pages buffers), index ke baad 0.091 ms (sirf 4 buffers). Primary key lookup 0.281 ms. Par index mufta nahi: 200,000 rows insert: 0 extra index 0.17 s, 1 index 0.47 s, 3 index 0.93 s.**`,
  points:[
    `**Analogy:** kitab ka index: poori kitab padhne ke bajay pichhle panne par dekho kis page par.`,
    `**Full table scan:** har page padhna, har row jaanchna. Cost table ke size ke saath badhti.`,
    `**Index lookup:** sorted structure me khojna (B-tree: kuch hi page), phir seedha row ka page.`,
    `**EXPLAIN ANALYZE bina index (asli):** Seq Scan on users, Rows Removed by Filter: 999999, Buffers hit=2434 read=12542, Execution Time 83.129 ms.`,
    `**EXPLAIN ANALYZE index ke baad (asli):** Index Scan using idx_email, Buffers hit=1 read=3, Execution Time 0.091 ms. Lagbhag 900 guna.`,
    `**Doosre numbers (asli):** forced seq scan id=765432: 51.0 ms; pk index lookup 0.281 ms; unindexed email 59.97 ms; email index ke baad 0.456 ms (pehli baar thanda cache).`,
    `**Index ka size (asli):** email par index 39 MB; primary key 21 MB. Table 117 MB.`,
    `**Index ka kharcha 1 (asli):** insert 200,000 rows: koi index nahi 0.17 s; ek index 0.47 s; teen index 0.93 s. (Mere print me 100k likha tha, asal me 200k rows the.)`,
    `**Kharcha 2:** disk space, update/delete par bhi index badalna, VACUUM ka kaam.`,
    `**Kab banao:** jin columns par WHERE, JOIN, ORDER BY aksar ho aur table badi ho.`,
    `**Seema:** mera timing ek VM, best of 3; cache garam hone par seq scan bhi tez dikhta (60 ms jaisa). Asli workload par EXPLAIN ANALYZE khud chalao.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, 1M rows, email = 'user765432@mail.in'
before index: Seq Scan, Rows Removed by Filter 999999, Buffers hit=2434 read=12542, 83.129 ms
after  index: Index Scan using idx_email, Buffers hit=1 read=3, 0.091 ms ; idx_email size 39 MB
insert 200,000 rows: 0 extra indexes 0.17 s | 1 index 0.47 s | 3 indexes 0.93 s`, note:NOTE},
  mistakes:[
    `**Har column par index lagana.** Mere test me teen index se insert 5 guna dheema.`,
    `**Bina EXPLAIN ke index maan lena ki use ho raha.** Planner kabhi seq scan chun leta.`],
  quiz:[
    {q:`Mere email lookup me index se kitna fark?`, a:`**83.129 ms se 0.091 ms (seq scan se index scan).**`},
    {q:`Index ka ek daam?`, a:`**Insert dheema (mere 200k insert: 0.17 s se 0.93 s teen index ke saath) aur extra disk.**`}],
  recap:`Kitab analogy, full scan, index lookup, EXPLAIN before/after, doosre numbers, size, insert kharcha, aur kharche, kab banao, seema.`,
  can:[`Index kyun chahiye samjha sakte ho.`, `Index ke fayde aur kharche bata sakte ho.`]},

{ i:2, icon:'branch', title:'B-tree and B+ tree — structure, order, search, insert, split',
  hook:`B-tree/B+ tree balanced tree hai: chhoti height, har node ek page. **Mera Postgres test (pageinspect): 1M rows ke primary key index me 2745 pages: 1 root, 10 internal, 2733 leaf; level 2 (yani root se leaf tak teen star); root me sirf 10 items; ek leaf page me 367 items. 1000 rows par height 1 (5 pages), 100,000 par 1 (276 pages), 1,000,000 par 2. Aur maine apna C++ B+ tree (order 3) banaya: 200,000 random inserts ke baad invariants theek, std::set se 0 mismatch.**`,
  points:[
    `**Analogy:** dictionary ke pannon ke upar ke tab: pehle akshar, phir panna, phir shabd.`,
    `**B-tree node:** ek page; kai keys sorted; har key ke beech child pointers. **Order:** ek node ke max children.`,
    `**B+ tree:** asli data/row-pointer sirf leaf me; internal node sirf raasta. Leaf aapas me linked: range scan aasaan.`,
    `**Search:** root se key ke hisaab se child chuno, leaf tak. Cost = height (kuch hi page).`,
    `**Insert:** leaf me sahi jagah. Bhar gaya (overflow) to **split**: aadha naye leaf me, beech ki key upar parent me. Parent bhi bhare to wo bhi split; root split to height 1 badhti.`,
    `**Mera Postgres shape (asli):** metapage: root 290, level 2. Root: 10 items. Total pages 2745: root 1, internal 10, leaf 2733. Root ke downlinks ke saath keys jaise 0x...96.. (har ek ek subtree).`,
    `**Height vs rows (asli):** 1,000 rows: level 1, 5 pages. 100,000: level 1, 276 pages. 1,000,000: level 2, 2745 pages. 1000 guna zyada data par sirf ek star zyada.`,
    `**Fan-out ka jaadu:** ek leaf me 367 keys, to teen-chaar star se arabon rows tak. Isliye binary tree (har node 2 children, bahut gehra) disk ke liye kharab.`,
    `**Sequential vs random insert (asli, 200k rows):** sequential 0.30 s, index 4408 kB; random 0.44 s, 5456 kB (random me splits zyada, pages adhoore).`,
    `**Mera C++ B+ tree (asli, order 3: max 2 keys):** 10,20,5,6,12,30,7,17 dalne par root I[12], leaf L[5], L[6,7], L[10], L[12,17], L[20,30]. Search 12 mila (depth 3), 13 nahi. Range 6..20 leaf links se: 6 7 10 12 17 20.`,
    `**Mera C++ stress (asli):** 200,000 random inserts (181,485 distinct): invariants ok, height 15, splits 211,618 (leaf 120,897), search aur range 0 mismatches. Sequential 100,000: height 17, leaf me ausat 1.0 key (random me 1.5): order 3 chhota hai, isliye height badi; asli Postgres page me 367 keys.`
  ],
  code:{demo:false, src:`# My Postgres 16.15 pageinspect, users_pkey (1M rows)
bt_metap: root=290 level=2 ; pages: 1 root, 10 internal, 2733 leaf (2745 total) ; leaf page 367 items
height (level) : 1,000 rows -> 1 (5 pages) | 100,000 -> 1 (276 pages) | 1,000,000 -> 2 (2745 pages)
insert 200k: sequential 0.30 s, 4408 kB | random 0.44 s, 5456 kB
# my C++ B+ tree order 3: 200,000 random inserts, invariants ok, 0 search/range mismatches vs std::set`, note:NOTE},
  mistakes:[
    `**B-tree ko binary tree samajhna.** Har node me kai keys, isliye height bahut kam.`,
    `**Split ko galti samajhna.** Wo normal tareeka hai jagah banane ka.`],
  quiz:[
    {q:`Mere 1M-row index ki height?`, a:`**Level 2 (root, 10 internal, 2733 leaf pages).**`},
    {q:`B+ tree me range scan kaise tez?`, a:`**Leaf nodes linked: pehli key dhundho, phir aage ke leaf padho.**`}],
  recap:`Dictionary analogy, node, B+ tree, search, insert/split, Postgres shape, height vs rows, fan-out, sequential vs random, C++ tree, C++ stress.`,
  can:[`B+ tree ki search aur insert/split samjha sakte ho.`, `Height kam kyun rehti bata sakte ho.`]},

{ i:3, icon:'move', title:'Clustered vs non-clustered indexes',
  hook:`Clustered index me table ki rows khud index ke order me rakhi hoti; non-clustered me alag index rows ka pata deta. **Postgres me heap hota aur CLUSTER ek baar ki sorting hai. Mera test: age column par CLUSTER se pehle physical order se correlation 0.009, baad me 1.000; query (age 30-31, ~33,000 rows) 16.8 ms se 3.2 ms. Phir 2000 naye rows daale to correlation 0.993: CLUSTER apne aap nahi banta rehta.**`,
  points:[
    `**Analogy:** clustered: kitab ke pannon ka kram hi index ke hisaab se (dictionary). Non-clustered: kitab ke piche ka alag index.`,
    `**Clustered:** table ki rows leaf me khud, key ke order me; ek table me ek hi. (InnoDB me primary key, SQL Server me by default PK. **Maine nahi chalaya**, theory.)`,
    `**Non-clustered (secondary):** alag index, key + row ka pata (Postgres me ctid, InnoDB me PK value). Row tak ek aur hop.`,
    `**Postgres ki khasiyat:** heap table; saare indexes non-clustered. CLUSTER table ko ek index ke order me ek baar likh deta.`,
    `**Mera CLUSTER test (asli):** table copy cl, index cl_age. Correlation (pg_stats) pehle 0.009 (random order).`,
    `**CLUSTER ke baad (asli):** correlation 1.000. Query count(*), avg(id) where age between 30 and 31: 16.8 ms se 3.2 ms; plan cost 16073 se 1567.`,
    `**Kyun tez:** milti-julti rows ek saath ke pages me, to kam pages padhne padte; non-clustered me rows bikhri hui, har ek alag page.`,
    `**Rakhrakhav (asli):** 2000 naye rows (age=30) daalne par correlation 0.993: naye rows aakhir me gaye. CLUSTER dobara chalana padega; chalte waqt table lock.`,
    `**Faida clustered ka:** range query aur ORDER BY tez. **Nuksan:** insert beech me page split, secondary index bade (InnoDB me PK value rakhte).`,
    `**Random key ka khatra (theory):** UUID jaisa random primary key clustered table me page splits badhata. Maine naapa nahi.`,
    `**Seema:** meri query, ek table, ek VM; Postgres me asli clustered index nahi, isliye InnoDB/SQL Server ke numbers nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15: CLUSTER cl USING cl_age (1M rows)
correlation(age) before 0.009 -> after CLUSTER 1.000
query age BETWEEN 30 AND 31 (~33,000 rows): 16.8 ms -> 3.2 ms ; plan cost 16073 -> 1567
after inserting 2000 new rows: correlation 0.993 (CLUSTER is not maintained)`, note:NOTE},
  mistakes:[
    `**Postgres me CLUSTER ko hamesha chalta clustered index samajhna.** Ye ek baar ki sorting hai.`,
    `**Ek table me kai clustered index sochna.** Rows ek hi order me ho sakti.`],
  quiz:[
    {q:`Mere CLUSTER test me query kitni tez hui?`, a:`**16.8 ms se 3.2 ms (correlation 0.009 se 1.000).**`},
    {q:`Postgres me clustered index kaisa?`, a:`**Heap table; CLUSTER ek baar sort karta, naye rows ke saath nahi banta rehta.**`}],
  recap:`Dictionary analogy, clustered, non-clustered, Postgres, CLUSTER test, baad, kyun tez, rakhrakhav, fayde/nuksan, random key, seema.`,
  can:[`Clustered aur non-clustered ka fark bata sakte ho.`, `Postgres me CLUSTER ki seema samjha sakte ho.`]},

{ i:4, icon:'columns', title:'Composite indexes and the leftmost prefix rule',
  hook:`Composite index kai columns par ek index; leftmost prefix rule: index (a, b, c) a, (a,b), (a,b,c) par sabse achha chalta. **Mera test (1M rows, har column ki 1000 distinct values, index (a,b,c)): a=5 aur a=5 and b=5 aur a,b,c teeno index se tez (0.11-0.12 ms). Surprise: sirf b=5 par Postgres ne phir bhi index use kiya (poore index ko scan karke, Bitmap Heap Scan 2.00 ms) jabki forced seq scan 56.5 ms tha; par alag b ka index 1.36 ms.**`,
  points:[
    `**Analogy:** phone book (surname, naam): surname se dhundhna aasaan; sirf naam se nahi.`,
    `**Rule:** index (a,b,c) a se shuru hone wale prefix (a), (a,b), (a,b,c) ko achhi tarah sambhalta. Beech ya aakhir se akele shuru hone wali shart ko kam.`,
    `**Order mayne rakhta:** index me pehle a se sort, phir b, phir c. Isliye a pe equality ho to uske andar b sorted.`,
    `**Mera test (asli):** a=5: Bitmap Heap Scan, 2.08 ms. a=5 and b=5: Index Scan, 0.11 ms. a, b, c teeno: 0.12 ms.`,
    `**WHERE me order alag (asli):** c=5 and b=5 and a=5: wahi Index Scan 0.10 ms (planner order khud theek karta).`,
    `**Surprise 1 (asli):** b=5 akela: Bitmap Heap Scan, index t3abc ko poora scan karke (Bitmap Index Scan 2.5 ms), total 2.00 ms. Forced seq scan: 56.5 ms. Alag b ka index: 1.36 ms.`,
    `**Seekh:** Postgres 16 non-leading column par bhi index ko poora padh sakta (index table se chhota: 7176 kB vs 97 MB), par seekh-seekh ke (seek) nahi, poora scan. Isliye rule "kam achha", "bekaar" nahi. Doosre DB me alag ho sakta. **Verify karo.**`,
    `**a=5 and c=5 (asli):** b chhoot gaya: Index Scan 0.10 ms: a se seek, c index ke andar filter. b and c: 0.49 ms. a>500 and b=5: 1.87 ms (range pehle column par, b ka seek nahi).`,
    `**Order kaise chunein:** equality wale pehle, range baad me; jo query sabse aksar. Ek composite kai prefix queries sambhalta, alag-alag indexes se kam jagah.`,
    `**Mera pehla test bekar tha (asli, honest):** shuru me "id<0" jaisi shart se planner primary key chun leta tha, aur users table me columns correlated thi (0 rows), isliye wo natija chhod diye; naya test t3 table se.`,
    `**Seema:** synthetic data (har column g ka function), ek VM. Asli data me selectivity alag.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, t3 1M rows, index (a,b,c), each column 1000 distinct values
a=5                : Bitmap Heap Scan (via index)  2.08 ms
a=5 and b=5        : Index Scan                    0.11 ms
a=5 and b=5 and c=5: Index Scan                    0.12 ms
c=5 and b=5 and a=5: Index Scan                    0.10 ms (WHERE order does not matter)
b=5 only           : Bitmap Heap Scan over whole index 2.00 ms ; forced seq scan 56.5 ms ; separate index on b 1.36 ms
a=5 and c=5        : Index Scan                    0.10 ms`, note:NOTE},
  mistakes:[
    `**Leftmost prefix ko "kabhi index nahi chalta" samajhna.** Mere Postgres me b akela bhi poora index scan se chala.`,
    `**Column order bina soche rakhna.** Sabse aksar equality wala pehle.`],
  quiz:[
    {q:`Index (a,b,c) par a=5 and b=5 mere test me kitna tez?`, a:`**0.11 ms (Index Scan).**`},
    {q:`Mere b=5 akela test me kya hua?`, a:`**Index poora scan hua (2.00 ms) forced seq scan 56.5 ms se tez, par alag b index (1.36 ms) behtar.**`}],
  recap:`Phone book analogy, rule, order, mere numbers, WHERE order, surprise, seekh, a and c, order kaise, pehla test bekar, seema.`,
  can:[`Leftmost prefix rule samjha sakte ho.`, `Composite index ka column order chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
