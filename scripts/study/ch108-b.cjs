// Stage 7.3 · Chapter c7-3-5 SQL vs NoSQL, CAP & Scaling Theory · topics 4-7
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 primary + streaming replica via pg_basebackup -R, Redis 7 master-replica apne network namespaces me, pgbouncer 1.22 transaction mode, Python 3.13): leader-follower replication (replica read-only, pg_stat_replication, async/sync), failover (replica ko leader banana aur acknowledged writes ka loss), apna sharding calculation (200,000 ids, hash mod vs range, 4 se 5 shard, zipf traffic), apna consistent hashing ring (1 aur 100 virtual nodes), pgbouncer pooling (300 clients, connect cost). Mere bug/mixed: Redis replication ke pehle do test galat the (master ka 5 s diskless-sync delay; SIGSTOP asli partition nahi) aur fenke gaye; Postgres sync test me ek baar purani config bacha reh gayi thi, fresh cluster par dobara; pgbouncer test me maine prepared statements band rakhe (prepare_threshold None), transaction mode me session state aur prepared statements ke jhanjhat maine nahi chalaye; pgbouncer ka 300-client natija 15.05 s hai kyunki 10 server connection par 0.5 s ke 300 queries (theory 15 s) - ye throughput nahi, latency ka sauda hai; sharding aur consistent hashing meri apni Python hai (md5 hash), asli DB ka sharding (Citus, Vitess, MongoDB) maine nahi chalaya. Multi-leader aur leaderless replication sirf theory hai (maine Cassandra/CouchDB nahi chalaya), verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'users', title:'Replication — leader-follower, multi-leader, leaderless',
  hook:`Replication = data ki kai copies alag machines par: availability aur read scale ke liye. **Mere Postgres test: primary ke saath streaming replica; replica par INSERT karne par ReadOnlySqlTransaction error (follower read-only). pg_stat_replication ne streaming/async dikhaya. Redis lab me master crash par replica ko leader banaya to 500 acknowledged writes lost (async replication ka daam).**`,
  points:[
    `**Analogy:** kitab ki photocopy kai dukaanon par: kisi ek ke paas nayi edition aaye to baaki ko bhi bhejna padta.`,
    `**Leader-follower:** ek leader sab writes leta; followers leader se changes (log) lekar copy karte; reads followers se ho sakte.`,
    `**Mera Postgres (asli):** pg_basebackup -R se replica; replica pg_is_in_recovery() = True. Replica par INSERT: ReadOnlySqlTransaction cannot execute INSERT in a read-only transaction. pg_stat_replication: streaming, async.`,
    `**Sync vs async (asli):** async me leader turant commit (mera 0.00 s); sync (synchronous_standby_names=*) me replica ack band ho to COMMIT 3 s tak atka (mujhe cancel karna pada). Statement_timeout is intezaar ko nahi todta.`,
    `**Failover (asli, Redis lab):** master crash par replica ko REPLICAOF NO ONE se leader banaya. Async tha, to partition ke dauran ack hue 500 writes naye leader ke paas the hi nahi: lost.`,
    `**Asli failover ke sawal:** leader mara kaun tay kare? (health check, quorum), do leader (split brain) kaise rokein? (fencing), purane leader ko wapas kaise jodein? Maine automatic failover (Patroni, Sentinel) nahi chalaya.`,
    `**Multi-leader (theory):** kai leaders likhte; alag datacenters ke liye. Dikkat: dono ne ek hi row badli to conflict (last write wins, merge, CRDT). Maine nahi chalaya.`,
    `**Leaderless (theory):** koi bhi node likhta; quorum W aur R (Dynamo/Cassandra jaisa). Mera quorum toy N=3: W=1,R=1 par 66.6% stale; W=2,R=2 par 0%.`,
    `**Replication lag (asli):** async replica par turant read 976/1000 baar stale; 1M row commit ke baad replica 0.22 s peeche.`,
    `**Kaun kab:** ek region, simple = leader-follower; do region me likhna = multi-leader (jhanjhat ke saath); hamesha likhne wala, bahut available = leaderless (consistency ka daam).`,
    `**Seema:** localhost par lag chhota; multi-leader/leaderless asli system nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 primary + replica (async by default)
replica: pg_is_in_recovery = True ; INSERT on replica -> ReadOnlySqlTransaction (read-only transaction)
pg_stat_replication: streaming, async ; synchronous_standby_names='*' + replica not acking: COMMIT blocked (cancelled at 3 s)
Redis lab: master killed, replica promoted -> 500 acknowledged writes lost (async)
# multi-leader and leaderless: not run (only my quorum toy)`, note:NOTE},
  mistakes:[
    `**Replica ko bhi write ke liye chalu samajhna.** Follower read-only.`,
    `**Async replication me "ack mila to safe" maan lena.** Mere test me 500 lost.`],
  quiz:[
    {q:`Leader-follower me writes kahan jaate?`, a:`**Sirf leader par; followers copy karte (mere replica par INSERT ne error diya).**`},
    {q:`Async replica ko leader banane par kya khatra mere test me dikha?`, a:`**Ack hue writes lost (500).**`}],
  recap:`Photocopy analogy, leader-follower, Postgres, sync vs async, failover, failover ke sawal, multi-leader, leaderless, lag, kab kaun, seema.`,
  can:[`Teen replication models ka fark bata sakte ho.`, `Async replication ka khatra samjha sakte ho.`]},

{ i:5, icon:'grid', title:'Sharding — range, hash, directory based',
  hook:`Sharding = data ko kai machines par baant dena (har ek par ek hissa). **Mera calculation (200,000 ids, 4 shards): hash(id) mod 4 se har shard ~50,000 (spread 1.003). Range (50,000 har) bhi barabar, par agle 20,000 naye ids sab aakhri shard par gaye (hot shard). Hash se naye ids 5,002/5,002/4,994/5,002 baante. 4 se 5 shard karne par hash mod N me 80.0% keys hil gayi.**`,
  points:[
    `**Analogy:** library ki kitabein alag-alag almariyon me: akshar ke hisaab (range), roll number ke hisaab se (hash), ya ek register me likhna kaun si kitab kahan (directory).`,
    `**Range sharding:** key ki range (1-50k shard 0...). Faida: range query ek shard me. Nuksan: sequential keys me naye writes sab aakhri shard par (mera 20,000 naye ids sab shard 3 par).`,
    `**Hash sharding:** shard = hash(key) mod N. Faida: barabar bantwara (mera spread max/min 1.003). Nuksan: range query sab shards me.`,
    `**Directory-based:** ek lookup table batata key kahan. Faida: lachila (kisi key ko kahin bhi rakho). Nuksan: directory khud ek bottleneck/failure point.`,
    `**Mera bantwara (asli):** hash mod 4: 49,945 / 49,966 / 50,011 / 50,078. Range: 50,000 x 4.`,
    `**Naye ids (asli):** range par 20,000/20,000 aakhri shard par (hot). Hash par 5,002 / 5,002 / 4,994 / 5,002.`,
    `**Shard badhana (asli):** hash mod N me 4 se 5: 80.0% keys ka shard badal gaya: bahut data hilega. (Consistent hashing agle page me.)`,
    `**Hot key (asli):** zipf jaisa traffic (1M requests, 10,000 keys): shard par load 176,525 / 250,497 / 277,409 / 295,569; sabse garam ek key akeli 15.1% traffic. Hash se key to bante par ek hot key ek hi shard par.`,
    `**Shard key chunna:** high cardinality, barabar bantwara, zyadatar queries me ho (nahi to scatter-gather), badalti nahi.`,
    `**Daam:** cross-shard joins aur transactions mushkil, resharding mehenga, har query ko shard pata hona chahiye.`,
    `**Seema:** meri apni Python (md5), data ghoomta nahi; asli DB (Citus, Vitess, MongoDB) maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Python on 200,000 sequential ids, 4 shards (md5 hash)
hash mod 4 : 49945 49966 50011 50078 (max/min 1.003) | range : 50000 x 4
next 20,000 NEW ids: range -> {3: 20000} (hot) | hash -> {0:5002, 1:5002, 2:4994, 3:5002}
4 -> 5 shards, hash mod N: 80.0% of keys move
zipf traffic 1M requests / 10,000 keys: per shard 176525, 250497, 277409, 295569 ; hottest key 15.1%`, note:NOTE},
  mistakes:[
    `**Sequential id par range sharding.** Naye writes sab ek shard par (mere test me).`,
    `**Shard key aisa jo query me aata hi nahi.** Har query sab shards me.`],
  quiz:[
    {q:`Mere range sharding me naye 20,000 ids kahan gaye?`, a:`**Sab aakhri shard par (hot shard).**`},
    {q:`Hash mod N me shard 4 se 5 karne par kitni keys hili?`, a:`**80.0% (mere 200,000 ids me).**`}],
  recap:`Library analogy, range, hash, directory, bantwara, naye ids, shard badhana, hot key, shard key, daam, seema.`,
  can:[`Teen sharding tareeke bata sakte ho.`, `Shard key chunne ke criteria bata sakte ho.`]},

{ i:6, icon:'repeat', title:'Consistent hashing',
  hook:`Consistent hashing me keys aur nodes dono ek ring par; node jodne par sirf thodi keys hilti. **Mera Python ring (200,000 keys): ek node (E) jodne par 1 virtual node/node me 17.4% keys hili aur load stddev ideal ka 93.7%; 100 virtual nodes me 19.4% hili (ideal 20%), stddev sirf 2.2%, aur hilne wali saari keys naye node E par gayi. Mod N me 80.0% hili thi.**`,
  points:[
    `**Analogy:** ek gol mez par kursiyan (nodes) aur plates (keys): har plate ghadi ki disha me agli kursi par. Nayi kursi lagi to sirf uske aage-peeche ki plates hilti.`,
    `**Ring:** hash space ko gol maano (0 se 2^128). Har node ka hash ring par ek point. Key ka hash, aage jo pehla node mile wahi key ka ghar.`,
    `**Node jodna:** naya node ring par baitha; sirf uske pichhle node se uske beech wali keys naye node par aati. Baaki nahi hilti.`,
    `**Mera test (asli, 1 vnode):** 4 nodes A-D, phir E jodna: 17.4% keys hili (ideal 1/5 = 20%); par load bahut asantulit: stddev 93.7% of ideal (kisi node par bahut, kisi par kam).`,
    `**Virtual nodes (asli, 100/node):** har asli node ring par 100 jagah. Load stddev 2.2%; E jodne par 19.4% keys hili, saari E par gayi (check: True).`,
    `**Mod N se tulna (asli):** hash mod N me 4 se 5 par 80.0% keys hili. Consistent hashing me ~20%.`,
    `**Node hatna:** uski keys agle node par; baaki jagah sthir.`,
    `**Replication ke saath:** key ke ghar ke agle N-1 nodes par copies (Dynamo/Cassandra ka tareeka, theory).`,
    `**Hot key ka ilaaj nahi:** consistent hashing sirf bantwara/rehash sambhalta, ek bahut garam key ka nahi (mera 15.1% wali key).`,
    `**Kahan use:** caches (memcached clients), Dynamo, Cassandra, load balancer (nginx hash consistent). Maine inme se kuch nahi chalaya, sirf apna ring.`,
    `**Seema:** mera toy: md5, bina data move, bina failures, bina bounded loads. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Python consistent-hash ring, 200,000 keys, nodes A-D then add E
1 vnode/node   : load stddev 93.7% of ideal ; adding E moves 17.4% of keys (all moved keys go to E: True)
100 vnodes/node: load stddev 2.2% of ideal  ; adding E moves 19.4% of keys (all to E: True)
for comparison: hash mod N 4 -> 5 moves 80.0%`, note:NOTE},
  mistakes:[
    `**Virtual nodes ke bina ring par bharosa.** Mere 1-vnode test me load stddev 93.7%.`,
    `**Consistent hashing ko hot key ka ilaaj samajhna.** Wo sirf rehash kam karta.`],
  quiz:[
    {q:`Consistent hashing me naya node jodne par kitni keys hilti (mere 100 vnodes test me)?`, a:`**19.4% (ideal 20%), saari naye node par.**`},
    {q:`Virtual nodes kyun?`, a:`**Load barabar (stddev 93.7% se 2.2%).**`}],
  recap:`Mez analogy, ring, node jodna, 1 vnode, 100 vnodes, mod N se tulna, node hatna, replication, hot key, kahan use, seema.`,
  can:[`Consistent hashing ka kaam samjha sakte ho.`, `Virtual nodes ka fayda bata sakte ho.`]},

{ i:7, icon:'filter', title:'Read replicas, connection pooling, PgBouncer',
  hook:`Read replicas padhne ka bojh baantte; connection pool connections ko dobara use karta. **Mera test (Postgres max_connections=100): 300 clients ek saath direct: 99 chale, 201 "too many clients" se fail. PgBouncer (pool 10, transaction mode) ke saath saare 300 chale (15.05 s me, kyunki 10 connection par 0.5 s ke 300 kaam). Connect+select 1+close: direct 3.09 ms vs pgbouncer 0.69 ms.**`,
  points:[
    `**Analogy:** bank ke 10 counter par 300 log: sab ek saath andar ghuse to bheed (error); token se line me lagao, har counter baari-baari kaam kare (pool).`,
    `**Read replica:** primary ki copy jo sirf reads ke liye. Read-heavy app me bojh baant deta. Daam: replica lag (mera 976/1000 pehli read stale), likha turant padhna mushkil.`,
    `**Read/write split:** writes primary par, reads replicas par; jahan apna likha turant padhna ho wahan primary.`,
    `**Connection ki laagat (asli):** har Postgres connection ek process; max_connections = 100. 300 clients direct: 99 ok, 201 OperationalError (too many clients).`,
    `**Pool kya karta:** clients ke bahut sare logical connections ko kam server connections par chalata; connection reuse.`,
    `**PgBouncer (asli):** pool_mode transaction, default_pool_size 10, max_client_conn 500. 300 clients sab ok; 15.05 s (300 x 0.5 s / 10 = 15 s theory). Throughput nahi badha, bas fail nahi hue aur server par 10 hi connection.`,
    `**Connect ka kharcha (asli):** 200 x (connect + select 1 + close): direct 0.62 s (3.09 ms har); pgbouncer 0.14 s (0.69 ms har).`,
    `**Pool modes (theory):** session, transaction, statement. Transaction mode me session state (SET, advisory lock, kuch prepared statements) tik nahi paata. Maine prepared statements band rakh kar chalaya; in jhanjhaton ko nahi chalaya. **Verify karo.**`,
    `**Application pool vs PgBouncer:** app ka apna pool (HikariCP, SQLAlchemy) per-process; bahut instances ho to PgBouncer beech me sabko sametta.`,
    `**Pool size kitna:** CPU cores ke 2-4 guna se shuru (thumb rule, andaza), naap kar badlo. Zyada = context switching.`,
    `**Seema:** localhost, pg_sleep ka nakli kaam; asli workload me queries alag, transaction mode ki seemayein. Read replica se read-split ka throughput maine nahi naapa (2 CPU VM).`
  ],
  code:{demo:false, src:`# My Postgres 16.15 (max_connections 100) + pgbouncer 1.22 (transaction mode, pool 10)
300 clients at once, each pg_sleep(0.5):
  direct   : 99 ok, 201 failed (too many clients) in 0.69 s
  pgbouncer: 300 ok in 15.05 s (10 server connections)
200 x (connect + select 1 + close): direct 0.62 s (3.09 ms) | pgbouncer 0.14 s (0.69 ms)`, note:NOTE},
  mistakes:[
    `**Connections ko free samajhna.** Mere test me 201 fail hue.`,
    `**Pool ko speed badhane wala samajhna.** Wo connections sambhalta, kaam wahi.`],
  quiz:[
    {q:`Mere test me 300 clients direct aur PgBouncer ke saath?`, a:`**Direct: 99 ok, 201 fail; PgBouncer: 300 ok (15.05 s).**`},
    {q:`Read replica ka ek khatra?`, a:`**Replica lag: turant read stale (mere 976/1000).**`}],
  recap:`Counter analogy, read replica, read/write split, connection laagat, pool, PgBouncer, connect kharcha, pool modes, app pool vs PgBouncer, pool size, seema.`,
  can:[`Connection pooling ka fayda samjha sakte ho.`, `Read replica aur lag ka sauda bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
