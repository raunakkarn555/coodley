// Stage 5.1 · Chapter c5-1-3 Databases in System Design · topics 0-3
const NOTE = 'PostgreSQL 16.15 (primary + streaming replica, localhost), SQLite 3.53.1 aur DuckDB 2.0.1 asli, is sandbox par (2-core VM) chale. Sharding/consistent hashing ka placement mera Python simulation hai; Postgres ke partitions ek hi machine par hain (asli network-wale shards nahi). MongoDB, Cassandra, InfluxDB, TimescaleDB, BigQuery, Redshift, Elasticsearch nahi chalaye (install nahi). ms/us aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'table', title:'SQL vs NoSQL in system design — relational integrity vs flexibility/scale',
  hook:`**SQL (relational)** me table, rishte (foreign key), pakki rules. **NoSQL** ek chhatri-shabd hai (document, key-value, wide-column, graph...). System design me sawal: **integrity chahiye ya flexibility/scale?** Asli PostgreSQL run: **foreign key ne galat order reject kiya; JSONB document store ne wahi galat order (user 99999 jo hai hi nahi) maan liya.** **20 lakh rows par naya column nullable: 1 ms; volatile default ke saath table rewrite: 2191 ms.** **Order + user padhna: join p50 132 us, embedded document 80 us**; par **user ka naam badalna: relational 1 row 3.0 ms, embedded me 200 order docs 47 ms.**`,
  points:[
    `**SQL ki takat:** **foreign key, constraint, join, transaction: database khud rules nibhata.**`,
    `**Asli (integrity):** **orders ka user_id users me nahi to PostgreSQL ne "violates foreign key constraint" se reject kiya.** Wahi galat order JSONB doc table me ghus gaya (koi FK nahi).`,
    `**Flexibility (asli, 20 lakh rows):** **nullable column jodna 1 ms, constant default ke saath 1 ms (sirf metadata; naye Postgres me, "verify karo"), volatile default (random) ke saath 2191 ms (poori table likhi gayi).**`,
    `**Document store me:** **naya field jodne ke liye DDL nahi; maine 1000 docs me field jodi 10 ms me; purane docs me bas wo field nahi.**`,
    `**Padhna (asli, 2 lakh orders):** **join (order + user) p50 132 us / p99 286 us; embedded JSONB p50 80 us / p99 466 us.** Embedded p50 me tez, par p99 me nahi.`,
    `**Likhna/badalna (asli):** **user ka naam badalna: relational me 1 row, 3.0 ms; embedded me 200 order docs, 47 ms (seq scan).** Copy kai jagah to badalna kai jagah.`,
    `**Size (asli):** **normalized (orders + users) 29 MB; embedded docs 31 MB.** Is chhote test me lagbhag barabar.`,
    `**"NoSQL scale karta hai" ka sach:** **kuch NoSQL shuru se baant ke chalne ke liye bane; par Postgres bhi partition/replica se bahut door tak jaata.** Meri soch; asli system alag.`,
    `**Chunav ka tareeka:** **rishte aur transaction zyada, query ka tareeka badalta rahe: SQL. Ek-do query pattern fix, bahut bada scale, ya schema bahut badalta: document/wide-column.** Meri salah, koi kanoon nahi.`,
    `**Jo maine nahi chalaya:** **MongoDB, Cassandra, DynamoDB (install nahi); unke asli behaviour "verify karo".**`,
    `**Galtiyan:** (1) **"NoSQL = tez" maan lena.** (2) **Integrity ka kaam app par chhod dena aur test na karna.** (3) **Har cheez embed karna (update kai jagah).** (4) **SQL ko "scale nahi hota" kehna.** (5) **Bina query pattern jaane DB chunna.** (6) **Ek chhote test ko asli scale maan lena.**`
  ],
  code:{demo:false, src:`-- Asli: PostgreSQL 16.15 (localhost, 2-core VM)
insert into orders(user_id, amt) values (99999, 5);                  -- ERROR: violates foreign key constraint
insert into orders_doc(doc) values ('{"user_id":99999,"amt":5}');    -- jsonb: accepted (no FK)
-- 2M rows: add nullable column 1 ms | add column default 7 : 1 ms | add column default (random()*100)::int : 2191 ms
-- order+user read p50: join 132 us, embedded jsonb 80 us ; rename user: 1 row 3.0 ms vs 200 embedded docs 47 ms`, note:NOTE},
  mistakes:[
    `**"NoSQL = tez" maan lena.** Mere test me embedded p50 80 us par p99 466 us (join ka p99 286 us).`,
    `**Integrity ka kaam app par chhod dena.** JSONB ne user 99999 wala galat order chupchap le liya.`],
  quiz:[
    {q:`Foreign key ka fayda?`, a:`**Galat rishta (jo user hai hi nahi) database hi rok deta.**`},
    {q:`Embedded document ka nuksaan?`, a:`**Wahi data kai jagah; badalna kai jagah (200 docs, 47 ms).**`}],
  recap:`SQL takat, integrity asli, flexibility, document me, padhna, likhna, size, scale ka sach, chunav, nahi chalaya, galtiyan.`,
  can:[`SQL aur NoSQL ka trade-off bata sakte ho.`, `Query pattern dekhkar chunav kar sakte ho.`]},

{ i:1, icon:'grid', title:'Database sharding — horizontal partitioning — range, hash, directory-based sharding',
  hook:`**Sharding:** ek bada database kai chhote hisson (shards) me baantna, har shard alag machine par. Teen tareeke: **range, hash, directory.** Jaise **ek bada mohalla kai ward me baantna.** Mera simulation (8 shards): **naye likhe 90% rows nayi ids par ho to range me ek shard 7.30 guna load par, hash me 1.01**; **Zipf (kuch users bahut active) par hash 1.99, range 6.30, directory 1.03.** Naya (9wa) shard jodne par **hash-mod 88.9% keys hilti, range 49.8%.** Asli Postgres partition: **shard-key wali query 1 partition tak, baaki query sabhi 8 tak (scatter).**`,
  points:[
    `**Kyun:** **ek machine ki storage/write seema paar ho gayi; data ko baantkar zyada machines.**`,
    `**Shard key:** **wo column jis se tay hota row kis shard me jayegi (jaise user_id).** Sabse bada faisla.`,
    `**Range sharding:** **ids ki seema se (1-10 lakh shard A, ...).** Range query aasan; naye likhe data par ek shard garam.`,
    `**Hash sharding:** **hash(key) % shards.** Barabar baant; range query mushkil; shard badalna mehnga.`,
    `**Directory-based:** **ek lookup table batata kaun key kis shard par.** Lachila (ek hot key hata sakte), par lookup table khud ek jagah ban jaati.`,
    `**Simulation (8 shards, barabar random ids):** **max/avg load hash 1.01, range 1.00.** Dono theek.`,
    `**Simulation (90% likhna naye 10% ids par):** **hash 1.01, range 7.30.** Range me ek shard hot-spot.`,
    `**Simulation (Zipf, 10,000 users):** **hash 1.99, range 6.30; directory (naya key sabse kam bhare shard par) 1.03, 9,899 entries ke saath.**`,
    `**Naya shard jodna (simulation):** **8 se 9: hash-mod me 88.9% keys hilti; barabar tukde dobara kaatne wali range me 49.8%.** Isliye consistent hashing (agla page).`,
    `**Asli Postgres hash partition (8 partitions, 40 lakh rows, ek hi machine):** **user_id (shard key) se query 1 partition chhuti; ts (shard key nahi) se query sabhi 8.** p50: shard key par partitioned 176 us vs single 124 us; non-shard par 396 vs 162 us.`,
    `**Cross-shard kaam mehnga:** **group by poore data par: partitioned 411 ms vs single 925 ms (ek hi machine par parallelism se tez); par asli shards me network aur merge ka daam judta (maine nahi napa).**`,
    `**Galtiyan:** (1) **Aisi shard key jo kuch shard hot kare.** (2) **Mod-N hash se shard badalna.** (3) **Cross-shard join/transaction ko aam maan lena.** (4) **Directory ko single point chhodna.** (5) **Ek machine ke partition ko asli sharding ka natija batana.** (6) **Pehle chhota upay (index, replica, cache) na aazmana.**`
  ],
  code:{demo:false, src:`-- Asli: PostgreSQL 16.15, 8 hash partitions on user_id, 4M rows, ek machine (asli network shards nahi)
create table ev(id bigint, user_id int, ts int, pay text) partition by hash(user_id);
create table ev_0 partition of ev for values with (modulus 8, remainder 0);   -- ... ev_7
-- where user_id=5 -> 1 partition ; where ts=5 -> all 8 (scatter)
# Mera simulation (8 shards, max shard/avg): uniform: hash 1.01 range 1.00 | append-heavy: hash 1.01 range 7.30 | zipf: hash 1.99 range 6.30 directory 1.03
# add 9th shard: hash-mod moves 88.9% of keys ; range 49.8%`, note:NOTE},
  mistakes:[
    `**Aisi shard key chunna jo ek shard ko garam kare.** Append-heavy par range me max load 7.30 guna.`,
    `**Mod-N hash se shard jodna.** 8 se 9 par 88.9% keys hilti (mera simulation).`],
  quiz:[
    {q:`Shard key kya?`, a:`**Wo column jo tay karta row kis shard me.**`},
    {q:`Range sharding ka khatra?`, a:`**Naye likhe data par ek shard hot-spot.**`}],
  recap:`Kyun, shard key, range, hash, directory, uniform sim, append sim, zipf sim, naya shard, Postgres asli, cross-shard, galtiyan.`,
  can:[`Teen sharding tareeke bata sakte ho.`, `Shard key ka asar samjha sakte ho.`]},

{ i:2, icon:'repeat', title:'Consistent hashing — virtual nodes, adding/removing nodes minimizes data movement',
  hook:`**Consistent hashing:** keys aur nodes dono ko ek gol "ring" par hash karo; har key ghadi ki disha me agle node ki. **Node jodne/hatane par sirf padosi ki keys hilti.** **Virtual nodes (vnodes):** ek node ke kai point ring par, taaki barabar baante. Mera simulation (10 nodes, 2 lakh keys): **1 vnode par sabse bhaari node 2.26 guna aur sabse halka 0.06 guna; 100 vnodes par 1.20 aur 0.88; 500 par 1.07 aur 0.96.** **11wa node jodne par 100 vnodes me 8.2% keys hili (mod-N me 90.9%).**`,
  points:[
    `**Mod-N ki dikkat:** **node ginti badli to hash % N badalta; lagbhag sab keys hilti (simulation: 10 se 11 par 90.9%).**`,
    `**Ring:** **hash ki seema ek gol maano; nodes ke hash us par; key ke hash se aage chalke pehla node uska maalik.**`,
    `**Node jodna (simulation, 100 vnodes):** **11wa node jodne par 8.2% keys hili, saari naye node par; aadarsh 9.1%.**`,
    `**Node hatana (100 vnodes):** **n9 hatane par 10.2% keys hili (aadarsh 10.0%).**`,
    `**Sirf ek point per node (1 vnode):** **barabar nahi baantta: max/avg 2.26, min/avg 0.06 (koi node lagbhag khali).**`,
    `**Vnodes badhane par (simulation, 10 nodes, 2 lakh keys):** **max/avg 10 vnodes 1.44; 50 par 1.24; 100 par 1.20; 500 par 1.07.** Stdev 72.8% se 3.3%.`,
    `**1 vnode par node hatana:** **21.8% keys hili (aadarsh 10%)** — padosi par bojh asantulit.`,
    `**Lookup ka daam:** **ring ek sorted list; bisect se. Python me 100 node x 100 vnodes par 0.40 us/key (mera simulation).**`,
    `**Replication:** **key ke baad ke agle 3 alag nodes par copy.** 20,000 keys ke replica sets me hamesha 3 alag node (mera test).`,
    `**Kharcha vnodes ka:** **ring bada (metadata), nodes ke beech data ka baantna zyada hisson me.** Zyada vnodes = barabar par jod-tod zyada; meri soch.`,
    `**Galtiyan:** (1) **Mod-N hash se cluster badhana.** (2) **Ek hi point per node.** (3) **Hash function jo achhe se na bikhere.** (4) **Replicas ko ek hi machine par rakhna.** (5) **Simulation ko asli system (Dynamo/Cassandra) ka natija batana.** (6) **Hatne par data ki copy banana bhoolna.**`
  ],
  code:{demo:false, src:`# Mera simulation (Python, md5, 10 nodes, 200000 keys): max/avg load -> vnodes 1: 2.26 | 10: 1.44 | 50: 1.24 | 100: 1.20 | 500: 1.07
# add 11th node: mod-N moves 90.9% ; consistent hashing 100 vnodes moves 8.2% (ideal 9.1%) ; remove a node: 10.2% (ideal 10.0%)
def owner(ring_hashes, ring_nodes, key_hash):
    i = bisect.bisect(ring_hashes, key_hash) % len(ring_hashes)
    return ring_nodes[i]`, note:NOTE},
  mistakes:[
    `**Mod-N se cluster badhana.** 10 se 11 par 90.9% keys hilti (simulation).`,
    `**Ek hi point per node (1 vnode).** Ek node 2.26 guna, ek lagbhag khali (0.06).`],
  quiz:[
    {q:`Consistent hashing ka fayda?`, a:`**Node jodne/hatane par sirf thodi keys hilti (100 vnodes par ~8%).**`},
    {q:`Vnodes kyun?`, a:`**Load barabar baantne ke liye (1 se 500 vnodes: max/avg 2.26 se 1.07).**`}],
  recap:`Mod-N dikkat, ring, jodna, hatana, 1 vnode, vnodes badhana, 1 vnode hatana, lookup, replication, kharcha, galtiyan.`,
  can:[`Consistent hashing samjha sakte ho.`, `Vnodes ka karan bata sakte ho.`]},

{ i:3, icon:'copy', title:'Database read replicas — scale reads, async replication, replication lag',
  hook:`**Read replica:** primary ki copy jo sirf padhne ke liye; padhne ka bojh baant do. Replication aksar **async**: primary commit karke aage badh jaata, replica baad me. **Replication lag:** replica kuch peeche. Asli PostgreSQL 16 streaming replica (localhost): **idle lag p50 0.40 ms, p99 3.79 ms, max 15.35 ms**; par **commit ke turant baad replica se padhne par 500 me 492 baar (98.4%) naya row nahi mila.** Replica par write karne par **"cannot execute INSERT in a read-only transaction".** Aur **ek hi 2-core machine par primary aur replica saath chalane se kul tps badhi nahi (81,819 akela vs 59,683 dono).**`,
  points:[
    `**Idea:** **primary likhta; replicas uski copy se padhte. Padhne wali requests replicas par.**`,
    `**Asli setup:** **PostgreSQL 16.15 primary + streaming replica (pg_basebackup), dono localhost par.**`,
    `**Replica read-only (asli):** **replica par insert: "cannot execute INSERT in a read-only transaction".**`,
    `**Lag (asli, idle):** **commit se replica par dikhne tak p50 0.40 ms, p99 3.79 ms, max 15.35 ms (500 writes).**`,
    `**Read-your-writes toota (asli):** **likhne ke turant baad replica se padha: 500 me 492 (98.4%) baar naya row nahi.** Localhost par bhi, kyunki turant padha.`,
    `**Ilaaj:** **apne likhe ke baad kuch der primary se padho, ya replica ko version/LSN tak ruko.** Meri soch; consistency page ke sessions wale numbers dekho.`,
    `**Bhaari likhne par (asli):** **30 lakh rows ek transaction me 6201 ms; replica primary ke commit ke 285 ms baad pakda; beech me 24.5 MB WAL peeche.**`,
    `**Capacity ka sawal (asli):** **pgbench point reads (2 clients): primary akela 81,819 tps, replica akela 84,433; dono saath 29,627 + 30,056 = 59,683 tps.**`,
    `**Seekh:** **replicas tabhi capacity badhate jab alag machines par ho.** Mere ek 2-core VM par dono ne CPU baanta, kul kam hua.`,
    `**Failover:** **primary gira to replica ko primary banana; async me aakhri kuch commit kho sakte.** Maine failover nahi chalaya; "verify karo".`,
    `**Galtiyan:** (1) **Replica ko hamesha taaza maan lena.** (2) **Read-your-writes ka khayal na rakhna.** (3) **Replicas ko ek hi machine par rakhna.** (4) **Lag napna nahi.** (5) **Write bhi replica par bhejna.** (6) **Async failover me data khone ko anadekha karna.**`
  ],
  code:{demo:false, src:`-- Asli: PostgreSQL 16.15 primary (5440) + streaming replica (5441), localhost, 2-core VM
-- replica write: ERROR: cannot execute INSERT in a read-only transaction
-- idle lag (commit -> visible on replica): p50 0.40 ms, p99 3.79 ms, max 15.35 ms ; immediate read on replica stale: 492/500 (98.4%)
-- 3M-row insert 6201 ms; replica caught up 285 ms later; max 24.5 MB WAL behind
-- pgbench read-only (2 clients): primary 81,819 tps | replica 84,433 | both together 29,627 + 30,056 = 59,683
select pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) from pg_stat_replication;   -- lag in bytes`, note:NOTE},
  mistakes:[
    `**Replica ko hamesha taaza maan lena.** Turant padhne par 98.4% baar naya row nahi mila.`,
    `**Replicas ko ek hi machine par rakhna.** Mere 2-core VM par dono saath chalne se kul tps 59,683 (akela 81,819).`],
  quiz:[
    {q:`Replication lag kya?`, a:`**Replica ka primary se peeche rehna.**`},
    {q:`Read-your-writes kaise bachaein?`, a:`**Apne likhe ke baad primary se padho ya replica ke pakadne tak ruko.**`}],
  recap:`Idea, setup, read-only, lag, read-your-writes, ilaaj, bhaari likhna, capacity, seekh, failover, galtiyan.`,
  can:[`Read replica ka fayda aur lag samjha sakte ho.`, `Read-your-writes ke upay bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
