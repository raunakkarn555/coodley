// Stage 7.3 · Chapter c7-3-5 SQL vs NoSQL, CAP & Scaling Theory · topics 8-10
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 primary + replica, Redis 7 master-replica apne network namespaces me, Python 3.13): Redis aur Postgres ke partition/sync/async test; apna sharding aur consistent hashing calculation. MongoDB aur Cassandra maine NAHI chalaye: unki CAP-spectrum wali baatein sirf theory/documentation ki meri samajh hain, naapi hui nahi, verify karo (unke asli versions ka vyavahar config par badalta). Practice page me classification mera tark hai, koi asli judge ya answer key maine nahi chalaya. Interview pages mera tareeka hain, naapi hui cheez nahi. Mere bug/mixed: Redis ke pehle do partition test galat the (master ka 5 s diskless-sync delay; SIGSTOP asli partition nahi) aur fenke gaye; ek Postgres sync run me purani config bacha reh gayi thi, dobara fresh cluster par chalaya. Redis ek configuration udaharan hai, "Redis CP hai ya AP" ek line ka jawab nahi. Asli judge ya interviewer nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'clipboard', title:'Practice: classify MongoDB, Cassandra, Redis and PostgreSQL on the CAP spectrum and justify each',
  hook:`Practice: chaar databases ko CAP spectrum par rakho aur tark do. **Mere asli tests sirf do par: Redis (master-replica, asli partition): default me AP-jaisa (500 acked writes lost), min-replicas-to-write 1 me CP-jaisa (69 writes ke baad NOREPLICAS); Postgres (primary + replica): async me available par stale (976/1000), sync me commit atka. MongoDB aur Cassandra maine nahi chalaye: unke jawab sirf theory. Asli judge nahi chalaya.**`,
  points:[
    `**Pehle yaad:** CAP partition ke dauran C ya A ka sawal hai; ek database ka label config par badalta; "CP" ya "AP" ek line ka jawab adhoora.`,
    `**Tark ka dhancha:** (1) topology (single leader? leaderless?) (2) partition me kya hota (likhna rokta ya leta?) (3) read kahan se (4) config ke knobs.`,
    `**PostgreSQL (asli test):** single leader, async replica: partition me leader likhta rehta (available), replica stale (976/1000 turant read). Sync mode (synchronous_standby_names=*): replica na mile to COMMIT atka (3 s, mujhe cancel karna pada): consistency ke liye availability chhodi. Isliye config par: async = AP-jaisa, sync = CP-jaisa (replica ke liye).`,
    `**Redis (asli test):** master-replica, async. Asli partition (iptables) me master ne 500 writes ack kiye, master crash par woh lost: AP-jaisa (availability, durability gayi). min-replicas-to-write 1, max-lag 2 lagane par 69 writes ke baad (3.5 s par) NOREPLICAS: CP-jaisa. Kaun "Redis ka label" nahi, config ka label.`,
    `**MongoDB (theory, nahi chalaya):** replica set, ek primary; write concern majority + read concern majority se consistency majboot, nahi to rollback ho sakta; partition me minority wala primary step down karta. Meri samajh: default ke paas CP ki taraf, par write/read concern par nirbhar. Verify karo.`,
    `**Cassandra (theory, nahi chalaya):** leaderless, tunable consistency (ONE, QUORUM, ALL). Meri samajh: default AP ki taraf (hinted handoff, read repair); QUORUM par W+R>N se consistency badhti (mera toy N=3 W=2,R=2 par 0% stale). Verify karo.`,
    `**Table (meri raay):** Postgres: single-leader; async AP-jaisa/sync CP-jaisa (mera test). Redis: async AP-jaisa, min-replicas CP-jaisa (mera test). MongoDB: CP ki taraf, concern par (theory). Cassandra: AP ki taraf, tunable (theory).`,
    `**Mera quorum toy (asli):** N=3: W=1,R=1: 66.6% stale; W=2,R=1: 33.4%; W=2,R=2: 0%; W=3,R=1: 0%. Ye leaderless tuning ka idea hai, asli Cassandra nahi.`,
    `**Justify karte samay:** "partition me X karta, kyunki Y config; maine Z naapa" aur jo naapa nahi use "theory" bolo.`,
    `**Galtiyan:** "Redis AP hai" ya "Postgres CA hai" jaisa sidha label; CAP me C ka matlab linearizability hai, ACID wala C nahi.`,
    `**Seema:** do ke asli tests, do ki theory; spectrum meri vyakhya hai, kisi kitab ka answer key nahi. Asli judge nahi chalaya.`
  ],
  code:{demo:false, src:`# What I ran vs what I did not
PostgreSQL (run): async replica -> available but stale (976/1000) ; sync standby not acking -> COMMIT blocked
Redis      (run): real partition: default -> 500 acked writes lost ; min-replicas-to-write 1 -> NOREPLICAS after 69 writes
MongoDB    (NOT run): theory only (replica set, write/read concern majority)
Cassandra  (NOT run): theory only (leaderless, tunable consistency) ; my quorum toy N=3 shows the W+R>N idea`, note:NOTE},
  mistakes:[
    `**Database ko ek label (CP/AP) dena.** Config aur partition-behaviour dekho.`,
    `**Jo nahi chalaya use naapa hua batana.** MongoDB/Cassandra yahan theory.`],
  quiz:[
    {q:`Redis ko CP ya AP kya bolein mere test ke hisaab se?`, a:`**Config par: default async AP-jaisa (500 lost), min-replicas-to-write 1 CP-jaisa (NOREPLICAS).**`},
    {q:`Cassandra W+R>N par kya milta?`, a:`**Zyada consistency (mere quorum toy me 0% stale); asli Cassandra maine nahi chalaya.**`}],
  recap:`Pehle yaad, tark ka dhancha, Postgres, Redis, MongoDB, Cassandra, table, quorum toy, justify, galtiyan, seema.`,
  can:[`Database ko CAP par config ke saath rakh sakte ho.`, `Theory aur naapi hui baat alag bata sakte ho.`]},

{ i:9, icon:'help', title:'Interview: Explain the CAP theorem with a real example',
  hook:`Interview jawab: CAP = network partition me consistency ya availability me se ek chunni padti. **Ye mera tareeka hai, naapi hui cheez nahi. Mera example (asli lab): Redis master-replica, partition me master ne 500 writes ack kiye, replica purana, master crash par 500 lost (availability chuni). min-replicas-to-write 1 par master ne 3.5 s ke baad likhna roka (consistency chuni).**`,
  points:[
    `**Ek line:** CAP: partition ke dauran ek distributed store ya to consistent rehta (kuch requests ko error) ya available rehta (par purana/alag data de sakta).`,
    `**Teen shabd:** C = har read ko sabse naya write (linearizable), A = har chalu node ko jawab, P = network tootne par bhi chalna.`,
    `**Example sunao (mera lab):** do machine, master aur replica; network kaat di (iptables).`,
    `**Option A (availability):** master likhta raha, 500 writes ack; replica stale (b0 None). Master mara, replica leader: 500 lost.`,
    `**Option C (consistency):** min-replicas-to-write 1: master ne 69 writes ke baad NOREPLICAS se rok diya. Koi lost nahi, par user ko error.`,
    `**Bank vs like count:** paise me C chuno (error theek), like count me A (thoda purana theek).`,
    `**Follow-up: "CA system?"** distributed me P chhoda nahi ja sakta; single-node DB me partition ka sawal hi nahi.`,
    `**Follow-up: PACELC?** normal samay bhi latency vs consistency: mera Postgres replica test: async me 976/1000 pehli read stale, sync me commit replica ka intezaar karta.`,
    `**Follow-up: ACID wala C?** alag: wo constraints; CAP ka C linearizability.`,
    `**Mat bolo:** "teen me se do chuno". Aur "MongoDB CP, Cassandra AP" bina config ke. Maine unhe chalaya nahi.`,
    `**Honest:** ye mera tareeka; Redis ek configuration udaharan hai; asli systems me aur bhi sookshm baatein (failover, fencing).`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 define C, A, P and say P is unavoidable ; 2 choose: consistent-but-erroring vs available-but-stale
3 my lab: partition -> default master acked 500 writes, 500 lost after failover (A) ; min-replicas-to-write 1 -> NOREPLICAS after 69 writes (C)
4 real world: money -> C ; like counts -> A ; 5 mention PACELC (Postgres async replica 976/1000 stale)`, note:NOTE},
  mistakes:[
    `**"Teen me se do" ratna.** Partition me C ya A.`,
    `**ACID ke C aur CAP ke C ko ek samajhna.** Alag cheezein.`],
  quiz:[
    {q:`Mere lab me availability choose karne ka nateeja?`, a:`**500 acknowledged writes lost (master crash par).**`},
    {q:`CAP me P ko kyun chhoda nahi ja sakta?`, a:`**Network partition hota hi hai; sirf C ya A chunna padta.**`}],
  recap:`Ek line, teen shabd, mera example, option A, option C, bank vs like, CA?, PACELC, ACID ka C, mat bolo, honest.`,
  can:[`CAP ko real example se samjha sakte ho.`, `Follow-up (PACELC, CA) ka jawab de sakte ho.`]},

{ i:10, icon:'grid', title:'Interview: How would you shard a users table?',
  hook:`Interview jawab: pehle sharding ki zaroorat poochho, phir shard key (user_id ka hash), phir resharding aur cross-shard queries ka plan. **Ye mera tareeka hai, naapi hui cheez nahi. Mere numbers (Python, 200,000 ids): hash mod 4 se barabar bantwara (spread 1.003); range par naye ids sab aakhri shard par; hash mod N par 4 se 5 shard me 80.0% keys hili, consistent hashing (100 vnodes) me 19.4%.**`,
  points:[
    `**Pehle sawal:** zaroorat? Ek server ki limit kab (size, write throughput)? Pehle index, replicas, caching, vertical scaling dekho. Sharding aakhri hathiyar.`,
    `**Shard key:** user_id (high cardinality, zyadatar queries me aata). Email se login ho to email-to-user lookup alag.`,
    `**Range vs hash (mere numbers):** range (50,000 har): barabar par naye ids sab aakhri shard par (20,000/20,000 hot). Hash mod 4: 49,945-50,078 har shard; naye ids barabar baante.`,
    `**Resharding:** hash mod N me 4 se 5: 80.0% keys hili. Consistent hashing + virtual nodes: 19.4% (ideal 20%), load stddev 2.2%.`,
    `**Directory-based:** ek lookup (user_id -> shard); lachila, par directory khud ek point of failure/bottleneck.`,
    `**Cross-shard queries:** "sab users jinhone X kiya" sab shards me (scatter-gather). Global unique constraints (email) mushkil: alag index/lookup service.`,
    `**Transactions:** ek user ka sab data ek shard me rakho (shard key se); cross-shard transaction se bacho (saga, 2PC theory).`,
    `**Hot key (mera test):** zipf traffic me ek key akeli 15.1% traffic; shard par load 176,525 se 295,569. Hot users ke liye cache/replica/split.`,
    `**Id generation:** global unique id (snowflake jaisa) shard-aware; auto-increment har shard me ghadbad. Maine isko nahi chalaya.`,
    `**Follow-up: ek shard bhar gaya?** split karo (consistent hashing me naya node, ya range split), copy, switch; downtime kam. Maine asli data move nahi chalaya.`,
    `**Honest:** ye mera tareeka; mera calculation toy (md5, bina data move); Citus/Vitess/MongoDB maine nahi chalaye.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 do we need it? (indexes, replicas, cache, bigger box first) ; 2 shard key = user_id (hash) ; 3 resharding via consistent hashing + vnodes
my numbers (200,000 ids, 4 shards): hash spread 1.003 ; range: 20,000 new ids all on last shard ; mod N 4->5 moves 80.0% ; ring (100 vnodes) 19.4%
4 cross-shard queries scatter-gather ; unique email via lookup table ; hot users via cache`, note:NOTE},
  mistakes:[
    `**Seedha sharding se shuru karna.** Pehle zaroorat aur saste upay.`,
    `**Shard key bina soche chunna.** Sequential key par range hot shard banata.`],
  quiz:[
    {q:`Users table ka shard key aur kyun?`, a:`**user_id ka hash: high cardinality, barabar bantwara (mera spread 1.003), zyadatar queries me aata.**`},
    {q:`Resharding kam kaise hilao?`, a:`**Consistent hashing + virtual nodes (mera 19.4% vs mod N ka 80.0%).**`}],
  recap:`Pehle sawal, shard key, range vs hash, resharding, directory, cross-shard, transactions, hot key, id generation, shard bhar gaya, honest.`,
  can:[`Users table ka sharding plan bata sakte ho.`, `Resharding aur hot key ke tark de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
