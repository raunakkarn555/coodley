// Stage 7.3 · Chapter c7-3-4 Indexing, Storage & Query Processing · topics 10-15
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 temp cluster postgres user se, shared_buffers 256 MB, parallel/jit band, psycopg 3.3.9, g++ 13.3): join algorithms (orders 1,000,000 x cust 100,000) planner default vs enable_* se zabardasti nested loop/hash/merge, indexless nested loop 5000x5000; 1M rows slow query (city + status + ORDER BY created DESC LIMIT 20) ka EXPLAIN ANALYZE teen halaat me (sirf PK, city index, composite index); apna C++ B+ tree order 3 (insert, search, range via leaf links, invariants check, std::set se milaan). Mere bug/mixed: join test me ek line ka label galat tha (5000x5000 me "default plan (hash)" likha, asal plan Merge Join tha); zabardasti hash join (290.7 ms) default hash join (173.4 ms) se dheema nikla kyunki planner ke baaki settings badalne se plan ka aakar badla aur best of 2 ka noise hai; idx_scan stats ka counter dheere update hota, isliye us par bharosa nahi kiya; C++ B+ tree toy hai (in-memory, delete nahi, disk page nahi), Java version nahi banaya; Postgres ka asli index iska mukhya vichar hai par bahut zyada complex. Interview pages mera tareeka hain, naapi hui cheez nahi. MySQL EXPLAIN, pg_stat_statements, slow query log, auto_explain maine nahi chalaye. Asli judge ya interviewer nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'swap', title:'Join algorithms and when each wins',
  hook:`Join ke teen mukhya tareeke: nested loop, hash join, merge join. **Mera test (Postgres 16): orders 1,000,000 x customers 100,000. Poori join: planner ne Hash Join chuna 173.4 ms; zabardasti nested loop 367.8 ms, hash 290.7 ms, merge 304.5 ms. Sirf 50 customers ki orders: Nested Loop 0.8 ms (index se), zabardasti hash/merge 46-47 ms. Bina index 5000 x 5000 nested loop 609 ms, jabki planner ka merge join 1.2 ms.**`,
  points:[
    `**Analogy:** do list milana: (1) har ek ke liye doosri list poori dekho (nested loop), (2) ek list ki parchi bana lo, doosri se milao (hash), (3) dono sort karke saath chalo (merge).`,
    `**Nested loop:** bahar ki har row ke liye andar ki table me dhundo. Andar index ho aur bahar ki rows kam to bahut tez. Bina index O(n x m).`,
    `**Hash join:** chhoti table ka hash table memory me, badi ko scan karke milao. Equality join ke liye achha, badi tables par. Memory chahiye.`,
    `**Merge join:** dono pehle se sorted (ya sort karo), ek saath chalo. Range/sorted data, ya jab dono bade.`,
    `**Poori join (asli):** orders x cust, planner default Hash Join: 173.4 ms. Zabardasti nested loop 367.8 ms, hash 290.7 ms, merge 304.5 ms.`,
    `**Chhoti join (asli):** sirf c.id <= 50 ke orders: planner Nested Loop 0.8 ms. Zabardasti hash 46.3 ms, merge 46.9 ms: poora scan karte.`,
    `**Bina index nested loop (asli):** 5000 x 5000: 609 ms (Join Filter, quadratic). Planner ka merge join 1.2 ms.`,
    `**Mera bug/mixed (asli):** zabardasti hash (290.7 ms) default hash (173.4 ms) se dheema nikla: enable_nestloop/enable_mergejoin band karne se plan ka aakar badla, aur best of 2 ka noise. Isse "hash 290 ms hota" na samjho. Mere 5000x5000 print me label "hash" galat tha, plan Merge Join tha.`,
    `**Join order:** planner kai tables me kaun pehle jode, wo bhi chunta (statistics se). Galat stats = galat order.`,
    `**Seekh:** koi ek hamesha jeetne wala nahi: data ka size, index, sorting, memory par nirbhar.`,
    `**Seema:** do tables, ek VM, synthetic keys. Sort-merge ka disk spill, parallel join, MySQL ka block nested loop maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15, ord 1,000,000 x cust 100,000
big join   : planner Hash Join 173.4 ms | force NL 367.8 | force hash 290.7 | force merge 304.5
50 customers: planner Nested Loop 0.8 ms | force hash 46.3 | force merge 46.9
5000 x 5000 no index: forced Nested Loop 609 ms | planner Merge Join 1.2 ms`, note:NOTE},
  mistakes:[
    `**Nested loop ko hamesha bura samajhna.** Mere chhote join me wahi sabse tez (0.8 ms).`,
    `**Join column par index na hona.** 5000 x 5000 me 609 ms.`],
  quiz:[
    {q:`Mere chhote join (50 customers) me kaunsa algorithm jeeta?`, a:`**Nested loop (0.8 ms), index se: hash/merge 46-47 ms.**`},
    {q:`Hash join kab achha?`, a:`**Badi tables par equality join (mera poora join: 173.4 ms).**`}],
  recap:`Do list analogy, nested loop, hash, merge, poori join, chhoti join, bina index, mera bug/mixed, join order, seekh, seema.`,
  can:[`Teen join algorithms bata sakte ho.`, `Kab kaunsa achha tark de sakte ho.`]},

{ i:11, icon:'clipboard', title:'Practice: load 1M rows, run a slow query, add the right index and compare EXPLAIN ANALYZE before and after',
  hook:`Practice: 1M rows par slow query pakdo, sahi index lagao, EXPLAIN ANALYZE se milao. **Maine 1,000,000 rows (138 MB) par query: city=Pune and status=active ORDER BY created DESC LIMIT 20. Sirf primary key: Seq Scan + top-N heapsort, 87.067 ms. Sirf city index: 72.979 ms (Bitmap Heap Scan, abhi bhi 80,000 rows chhaani). Composite (city, status, created DESC): 0.078 ms, buffers 23. Asli judge nahi chalaya.**`,
  points:[
    `**Step 1: data load.** users2 = 1,000,000 rows (id, email, city, age, status, created, token): generate_series se (maine ~2 s me banai).`,
    `**Step 2: slow query chuno.** WHERE city=? AND status=? ORDER BY created DESC LIMIT 20.`,
    `**Step 3: BEFORE (asli).** EXPLAIN (ANALYZE, BUFFERS): Limit > Sort (top-N heapsort, 27 kB) > Seq Scan: 80,000 rows mile, 920,000 hataye, 87.067 ms, Buffers hit=2208 read=12768.`,
    `**Step 4: pehla (adhoora) fix (asli).** city par index: Bitmap Heap Scan; Rows Removed by Filter 20,000; ab bhi Sort; 72.979 ms. Thoda sudhra par nahi.`,
    `**Step 5: sahi index (asli).** CREATE INDEX ON users2 (city, status, created DESC): equality columns pehle, sort column aakhir me.`,
    `**Step 6: AFTER (asli).** Limit > Index Scan using u2_comp: actual 0.031..0.060 ms, Buffers hit=20 read=3, Execution Time 0.078 ms. Lagbhag 1100 guna.`,
    `**Kyun:** index ne filter (city, status) aur order (created DESC) dono sambhale, 20 rows par ruk gaya, sort nahi.`,
    `**Index size (asli):** u2_city 6800 kB, u2_comp 7184 kB, primary key 21 MB, table 138 MB.`,
    `**Kharcha:** har naya index insert/update dheema (pichhle page: 3 index se insert ~5 guna). Jo index query ne chhua nahi, hatao. (pg_stat idx_scan ka counter dheere update hota, maine us par bharosa nahi kiya.)`,
    `**Jaanch ka tareeka:** EXPLAIN ANALYZE dobara, actual vs estimated rows, aur production jaisa data.`,
    `**Seema:** ek VM, ek query, cache garam; asli production me concurrency, writes, bade rows hote. Asli judge nahi chalaya.`
  ],
  code:{demo:false, src:`# My Postgres 16.15, users2 1,000,000 rows, 138 MB
Q: city='Pune' AND status='active' ORDER BY created DESC LIMIT 20
only PK            : Seq Scan + top-N heapsort            87.067 ms (hit=2208 read=12768)
index (city)       : Bitmap Heap Scan + Sort              72.979 ms
index (city,status,created DESC): Limit > Index Scan       0.078 ms (hit=20 read=3)
sizes: u2_city 6800 kB, u2_comp 7184 kB, pkey 21 MB`, note:NOTE},
  mistakes:[
    `**Sirf WHERE ke ek column par index.** Mere city index se 87 se 73 ms hi hua.`,
    `**Sort column ko index se bahar rakhna.** Top-N me sort bacha.`],
  quiz:[
    {q:`Mere composite index ke baad query kitni tez?`, a:`**87.067 ms se 0.078 ms.**`},
    {q:`Composite me column order kaise chuna?`, a:`**Equality columns (city, status) pehle, order wala (created DESC) aakhir me.**`}],
  recap:`Data load, slow query, BEFORE, adhoora fix, sahi index, AFTER, kyun, size, kharcha, jaanch, seema.`,
  can:[`Slow query ka sahi composite index bana sakte ho.`, `EXPLAIN ANALYZE before/after milakar dikha sakte ho.`]},

{ i:12, icon:'code', title:'Practice: build a B+ tree insert/search in C++ or Java (order 3)',
  hook:`Practice: B+ tree insert/search khud likho. **Maine C++ me order 3 (max 2 keys) ka B+ tree banaya: insert (leaf split, internal split, root split), search, range leaf links se. 10,20,5,6,12,30,7,17 dalne par root I[12] aur leaves L[5], L[6,7], L[10], L[12,17], L[20,30]. 200,000 random inserts ke baad invariants theek aur std::set se 0 mismatch. Java me nahi banaya.**`,
  points:[
    `**Order 3 ka matlab:** ek node me max 3 children, max 2 keys. 3 keys aayi to split.`,
    `**Node:** leaf flag, sorted keys vector, children vector, leaf ke liye next pointer.`,
    `**Search:** root se, upper_bound se child chuno, leaf tak; leaf me binary search. Depth return karo.`,
    `**Insert (leaf):** sorted jagah par key dalo. Size > 2 to split: aadha naye leaf me, naye leaf ki pehli key parent ko (copy-up), next pointer jodo.`,
    `**Insert (internal):** child split ho to separator parent me. Parent bhi bhara to split, beech ki key upar (push-up, copy nahi).`,
    `**Root split:** naya root, height +1.`,
    `**Mera natija (asli):** 10,20,5,6,12,30,7,17: I[12] -> I[6,10] (L[5], L[6,7], L[10]) aur I[20] (L[12,17], L[20,30]). Search 12 mila, depth 3; 13 nahi.`,
    `**Range (asli):** 6..20: leaf links se 6 7 10 12 17 20.`,
    `**Jaanch (asli):** invariants: keys sorted, har key apne bound me, saare leaf barabar depth par, keys <= 2, children = keys + 1. 200,000 random inserts (181,485 distinct): ok; height 15, splits 211,618; 200,000 searches aur 500 ranges std::set se 0 mismatch.`,
    `**Sequential (asli):** 100,000 sequential: height 17; leaf me ausat 1.0 key (max 2) vs random 1.5: sequential me aadha-adhoora leaf.`,
    `**Jo nahi banaya:** delete (merge/borrow), disk pages, concurrency, duplicate keys, Java version. Toy hai.`
  ],
  code:{demo:false, src:`// my C++ B+ tree, order 3 (max 2 keys): insert / search / range, split, invariant checker
insert 10 20 5 6 12 30 7 17 ->
I[12]
  I[6,10]
    L[5]   L[6,7]   L[10]
  I[20]
    L[12,17]   L[20,30]
search 12 -> found (depth 3) ; search 13 -> not found ; range 6..20 -> 6 7 10 12 17 20
200,000 random inserts: invariants ok, height 15, splits 211,618, 0 mismatches vs std::set`, note:NOTE},
  mistakes:[
    `**Leaf split me separator sirf upar daalna, leaf me na rakhna.** B+ tree me data leaf me rehna chahiye (copy-up).`,
    `**Leaf next pointer jodna bhool jana.** Range scan toot jayega.`],
  quiz:[
    {q:`Mere order 3 tree me 3 keys aane par kya?`, a:`**Node split: aadha naye node me, separator parent me.**`},
    {q:`B+ tree me range scan kaise?`, a:`**Pehli key ka leaf dhundho, phir next pointers se aage.**`}],
  recap:`Order 3, node, search, leaf insert, internal insert, root split, mera natija, range, jaanch, sequential, jo nahi banaya.`,
  can:[`B+ tree insert/search likh sakte ho.`, `Invariants se apna code jaanch sakte ho.`]},

{ i:13, icon:'help', title:'Interview: How does a B+ tree index work and why not a binary tree?',
  hook:`Interview jawab: B+ tree ek balanced, chaudi (kai keys wale) tree hai jisme data sirf leaf me aur leaf linked; disk ke liye banaya. **Ye mera tareeka hai, naapi hui cheez nahi. Mere numbers (Postgres 16): 1M rows ke index me 2745 pages, level 2, ek leaf me 367 items. Mera C++ order-3 tree 200,000 inserts me height 15; asli page me 367 keys hone se height sirf 3 star.**`,
  points:[
    `**Ek line:** B+ tree: balanced tree jisme har node ek disk page, kai keys; saari rows ke pointers leaf me, leaf aapas me linked.`,
    `**Search:** root se leaf tak, height kuch hi star. Mera Postgres: 1M rows par root, 10 internal, 2733 leaf.`,
    `**Binary tree kyun nahi:** har node 2 children, 1M keys ke liye ~20 star; har star ek disk read. Disk read mehenga (page-wise), isliye har node me kai keys.`,
    `**Fan-out numbers:** mera leaf me 367 items: teen-chaar star se arabon keys. Mera C++ order 3 (2 keys) me 200k par height 15: chhota order = gehra tree.`,
    `**Balanced:** sab leaf barabar gehrai par: split se (upar ki taraf badhta), isliye search ki cost sthir.`,
    `**Range query:** leaf linked: pehli key dhundho, aage chalo. Mera C++ range leaf links se.`,
    `**B-tree vs B+ tree:** B-tree me internal node me bhi data; B+ me sirf leaf: internal chhote, zyada fan-out, range aasaan.`,
    `**Insert/split:** leaf bhara to split (mera numbers: 200k random inserts me 211,618 splits). Random insert me index bada (5456 kB vs sequential 4408 kB, mere 200k rows).`,
    `**Follow-up: hash index kab?** sirf equality; range nahi (mera hash range query seq scan).`,
    `**Follow-up: index ke kharche?** insert dheema (mere 3 index: 0.17 s se 0.93 s), disk, update.`,
    `**Honest:** ye mera tareeka; maine Postgres B-tree aur apna toy dekha; LSM tree, delete/merge maine nahi chalaye.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 define: balanced multi-way tree, data pointers at linked leaves, node = disk page
2 my numbers: users_pkey 2745 pages (1 root, 10 internal, 2733 leaf), level 2, 367 items per leaf
3 why not binary: ~20 levels for 1M keys = ~20 page reads ; B+ tree 3 levels
4 range scans via leaf links ; insert = leaf split, maybe up to the root`, note:NOTE},
  mistakes:[
    `**B+ tree ko binary tree ka bada roop bolna.** Kai keys aur kai children har node me.`,
    `**Sirf "tez hota" bolna.** Disk page aur height ka tark do.`],
  quiz:[
    {q:`Binary tree disk par kyun kharab?`, a:`**Bahut gehra: har star ek disk read; B+ tree me 3-4 star (mera 1M rows: level 2).**`},
    {q:`B+ tree me range query kaise tez?`, a:`**Leaf nodes linked.**`}],
  recap:`Ek line, search, binary kyun nahi, fan-out, balanced, range, B-tree vs B+, split, hash, kharche, honest.`,
  can:[`B+ tree ka kaam samjha sakte ho.`, `Binary tree se tulna kar sakte ho.`]},

{ i:14, icon:'wrench', title:'Interview: A query is slow — how do you diagnose and fix it?',
  hook:`Interview jawab: pehle naapo, phir plan dekho, phir sabse bada kharcha theek karo. **Ye mera tareeka hai, naapi hui cheez nahi. Mera udaharan (1M rows): 87.067 ms ki query EXPLAIN ANALYZE me Seq Scan + sort dikhi, 920,000 rows hati; composite index (city, status, created DESC) se 0.078 ms. Aur alag udaharan: lower(email) 199.5 ms seq scan, expression index se 0.135 ms.**`,
  points:[
    `**Step 1: dikkat tay karo.** Kaunsi query, kitni dheemi (p50/p99), kab se, saare users ya kuch. (Slow query log/monitoring: maine nahi chalaya.)`,
    `**Step 2: query alag nikalo,** wahi parameters se chalao.`,
    `**Step 3: EXPLAIN (ANALYZE, BUFFERS).** Seq Scan? Rows Removed by Filter bada? Sort bada? estimated vs actual rows alag?`,
    `**Mera udaharan (asli):** Seq Scan, Rows Removed 920,000, Sort top-N, buffers 14,976, 87.067 ms.`,
    `**Step 4: karan pehchano.** Index nahi (mera case); function ne index roka (lower(email) 199.5 ms); stale stats (4426 vs 499,010); bada join bina index (5000x5000: 609 ms); zyada rows wapas.`,
    `**Step 5: fix.** Sahi composite index (mera 0.078 ms), expression index, query likhne ka tareeka (created range), ANALYZE, LIMIT/pagination, kam columns (covering).`,
    `**Step 6: dobara naapo.** EXPLAIN ANALYZE dobara; fix ke side-effect: insert dheema (mere teen index me 0.17 s se 0.93 s).`,
    `**Agar index se nahi bana:** query badlo, data model (denormalize), cache, partition, hardware.`,
    `**Follow-up: index ke baad bhi seq scan?** statistics, low cardinality (mera 98% status), cast, chhoti table.`,
    `**Follow-up: production me kaise safe?** CREATE INDEX CONCURRENTLY (theory, maine nahi chalaya), staging par test.`,
    `**Honest:** ye mera tareeka; maine Postgres par chalaya, MySQL ka EXPLAIN alag.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 measure which query / how slow   2 EXPLAIN (ANALYZE, BUFFERS)   3 find cause: seq scan, sort, bad estimate, function on column
4 fix: composite/expression index, rewrite, ANALYZE   5 re-measure and check write cost
my example: 87.067 ms -> 0.078 ms (composite index) ; lower(email) 199.5 ms -> 0.135 ms`, note:NOTE},
  mistakes:[
    `**Bina EXPLAIN ke index lagana shuru kar dena.** Pehle plan dekho.`,
    `**Fix ke baad naapna bhool jana.** Side-effects aur asli asar dekho.`],
  quiz:[
    {q:`Slow query me pehla kadam?`, a:`**Naapo aur EXPLAIN ANALYZE chalao (kya scan, kitni rows, estimate vs actual).**`},
    {q:`lower(email) wali query ka ilaaj?`, a:`**Expression index on lower(email) (mera 199.5 ms se 0.135 ms).**`}],
  recap:`Dikkat, query alag, EXPLAIN, mera udaharan, karan, fix, dobara naapo, index se na bane, follow-up, production, honest.`,
  can:[`Slow query ka diagnose ka dhancha bata sakte ho.`, `EXPLAIN se karan pehchan sakte ho.`]},

{ i:15, icon:'tag', title:'Interview: Clustered vs non-clustered index',
  hook:`Interview jawab: clustered me table ki rows khud index ke order me; non-clustered me alag index row ka pata deta. **Ye mera tareeka hai, naapi hui cheez nahi. Mera Postgres test: CLUSTER se correlation 0.009 se 1.000 aur range query 16.8 ms se 3.2 ms; par Postgres me asli clustered index nahi, aur 2000 naye rows ke baad correlation 0.993.**`,
  points:[
    `**Clustered:** table ka data leaf me, key ke order me; ek table me ek. InnoDB (PK), SQL Server (default PK) me. **Maine nahi chalaya**, theory.`,
    `**Non-clustered:** alag structure: key + row ka pata (row locator). Kai ho sakte.`,
    `**Lookup ka fark:** clustered PK lookup seedha row; non-clustered me index se pata, phir row (extra hop), jab tak covering na ho.`,
    `**Range/ORDER BY:** clustered me tez (rows saath saath). Mera CLUSTER test: 16.8 ms se 3.2 ms (correlation 1.000).`,
    `**Postgres (asli):** heap + saare non-clustered; CLUSTER ek baar sort. Maine dekha: 2000 naye rows ke baad correlation 0.993.`,
    `**Insert ka asar:** clustered me beech me insert se page split (random key bura); non-clustered me heap me aakhir me, index me split.`,
    `**Covering se rishta:** non-clustered + covering ya INCLUDE se heap hop bachti (mera Index Only Scan 0.070 ms).`,
    `**Secondary index ka daam (theory, InnoDB):** secondary index me PK value, lamba PK = sab index bade. Maine naapa nahi.`,
    `**Kab clustered chunein:** range/sorted padhna aam, PK chhota aur badhta.`,
    `**Follow-up: ek table me kai clustered?** nahi, rows ek hi order me.`,
    `**Honest:** ye mera tareeka; InnoDB/SQL Server ke numbers mere paas nahi.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
clustered     : rows live in the index leaves, one per table (InnoDB PK, SQL Server) -- not run by me
non-clustered : separate index with row locator ; extra hop unless covering
my Postgres test: CLUSTER correlation 0.009 -> 1.000, range query 16.8 ms -> 3.2 ms ; after 2000 inserts 0.993
covering: INCLUDE (city) Index Only Scan 0.070 ms`, note:NOTE},
  mistakes:[
    `**Postgres me clustered index jaisa maanna.** Wahan heap hai.`,
    `**Clustered ko hamesha tez bolna.** Random key ke saath insert dheema ho sakta.`],
  quiz:[
    {q:`Ek table me kitne clustered index?`, a:`**Ek (rows ek hi order me).**`},
    {q:`Mere CLUSTER test ka asar?`, a:`**Range query 16.8 ms se 3.2 ms, correlation 1.000.**`}],
  recap:`Clustered, non-clustered, lookup fark, range, Postgres, insert asar, covering, secondary daam, kab chunein, follow-up, honest.`,
  can:[`Clustered aur non-clustered ka fark bata sakte ho.`, `Postgres ki khasiyat samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
