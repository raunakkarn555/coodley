// Stage 7.3 · Chapter c7-3-5 SQL vs NoSQL, CAP & Scaling Theory · topics 0-3
const NOTE = 'Asli maine (Linux VM, PostgreSQL 16.15 primary + streaming replica, Redis 7 apne network namespaces me bridge + iptables se asli partition, pgbouncer 1.22, Python 3.13): relational vs jsonb document model (200,000 orders), schema flexibility, Redis INCR vs Postgres UPDATE, Redis MULTI/EXEC vs Postgres transaction, Redis master-replica network partition (default policy vs min-replicas-to-write), Postgres async vs sync replica jab replica ack band kare, read-your-writes (1000 trials), apna quorum toy (N=3). Mere bug/mixed: pehle Redis replication test me master 5 s diskless-sync delay le raha tha aur mera sleep kam tha, replica kabhi jud hi nahi paya (natija fenka); phir SIGSTOP se partition banaya par wo asli partition nahi tha (data replica ke socket buffer me pahunch chuka tha, 0 writes lost dikhe) isliye wo bhi fenka; netns + iptables wala natija use hua. Postgres sync test me ek baar meri ek aadhi-chalti run se synchronous_standby_names=* bacha reh gaya aur "async" label galat nikla; use hata kar fresh cluster par dobara chalaya. Postgres me statement_timeout sync-commit ka intezaar nahi todta, maine thread se cancel kiya (COMMIT local pe ho chuka tha). Postgres UPDATE counter numbers ek hot row par, replica chalte hue, andaza. MongoDB, Cassandra, DynamoDB, multi-leader aur leaderless asli systems maine nahi chalaye; wo pages theory hain, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'columns', title:'SQL vs NoSQL — data model, consistency, scaling',
  hook:`SQL (relational) me tables, schema aur joins; NoSQL me kai tarah ke models (document, key-value, column-family, graph). **Mere Postgres test (200,000 orders): ek poora order padhna: relational join 0.205 ms vs ek jsonb document 0.149 ms. Par poore data par analytics (sku-wise revenue): relational 57 ms vs jsonb 207 ms. jsonb ne typo wala field qtty chupchap le liya; relational ne galat type aur orphan item roka. Redis INCR ek-ek karke 8,903 ops/s, pipelined 190,669 ops/s.**`,
  points:[
    `**Analogy:** SQL = bank ka register (tay column, tay niyam). NoSQL me kai tarah ki almariyan: ek file me poora form (document), chaabi-taala (key-value), gaon-wale rishte (graph).`,
    `**Relational:** tables, schema pehle se, joins, constraints, ACID transactions, SQL.`,
    `**Document:** ek record = ek nested JSON jaisa document, schema dheela. **Key-value:** key se value (Redis). **Column-family:** wide rows (Cassandra). **Graph:** nodes aur edges. (Mongo, Cassandra maine nahi chalaye.)`,
    `**Mera model test (asli):** 200,000 orders, har me ~3 items. Ek poora order: relational (2 table join) 0.205 ms; jsonb document 0.149 ms. Document me ek jagah se poora order: thoda tez.`,
    `**Analytics (asli):** sab orders par sku-wise revenue: relational 57 ms; jsonb_array_elements 207 ms. Document model sab sawal ke liye acha nahi.`,
    `**Size (asli):** relational 48 MB; jsonb 65 MB (keys har document me dohrati).`,
    `**Schema flexibility ka daam (asli):** jsonb ne item me typo field qtty chupchap rakh liya; padhne par qty NULL. Relational ne qty ko "two" dene par InvalidTextRepresentation aur orphan item par ForeignKeyViolation diya.`,
    `**Schema badalna (asli):** relational ALTER TABLE ADD COLUMN default 200k rows par 2.0 ms (Postgres 11+ me metadata-only): "schema badalna mushkil" hamesha sach nahi.`,
    `**Redis vs Postgres counter (asli, andaza):** Redis INCR ek-ek 8,903 ops/s; pipelined 190,669 ops/s. Postgres UPDATE autocommit ek-ek 1,808 ops/s; ek transaction me 3,149 ops/s (ek hot row, replica chalte hue).`,
    `**Scaling:** SQL aam taur par pehle vertical (bada server) aur read replicas; NoSQL aksar shuru se horizontal (sharding) ke liye. Par Postgres bhi shard hota; NoSQL me bhi vertical.`,
    `**Chunav:** paise/rishte/joins/constraints = relational; bahut tez simple key lookups/cache = key-value; nested, badalte records = document. **Seema:** ek VM; MongoDB/Cassandra maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 / Redis 7 (200,000 orders)
read ONE order : relational join 0.205 ms | jsonb document 0.149 ms
revenue per sku over all orders: relational 57 ms | jsonb_array_elements 207 ms ; size 48 MB vs 65 MB
jsonb accepted item field 'qtty' (typo) silently ; relational: bad type -> error, orphan item -> FK violation
ALTER TABLE ADD COLUMN default (200k rows): 2.0 ms
Redis INCR 8,903 ops/s one-by-one, 190,669 pipelined | Postgres UPDATE 1,808 (autocommit) / 3,149 (one tx)`, note:NOTE},
  mistakes:[
    `**"NoSQL = tez, SQL = dheema" maan lena.** Mere test me ek order padhna dono me 0.2 ms ke aas-paas; analytics me SQL tez.`,
    `**Schema-less ko bina-niyam ki chhoot samajhna.** Typo field chupchap ghus gaya.`],
  quiz:[
    {q:`Mere test me analytics kis model me tez thi?`, a:`**Relational (57 ms vs jsonb 207 ms).**`},
    {q:`Document model ka ek khatra mere test se?`, a:`**Typo field qtty bina error ke ghus gaya (padhne par NULL).**`}],
  recap:`Register analogy, relational, NoSQL ke prakaar, model test, analytics, size, flexibility ka daam, schema badalna, counter, scaling, chunav.`,
  can:[`SQL aur NoSQL ke models ka fark bata sakte ho.`, `Kaun sa kab achha, udaharan se bata sakte ho.`]},

{ i:1, icon:'shield', title:'CAP theorem — consistency, availability, partition tolerance',
  hook:`CAP: network partition ke dauran ek distributed system consistency aur availability dono nahi de sakta. **Maine asli partition banaya (Redis master 10.9.0.1 aur replica 10.9.0.2 alag network namespaces, iptables se aapas ki traffic DROP): default (availability) me master ne 500 writes ack kiye, replica purana raha (b0 None), master crash par replica leader bana aur 500 acknowledged writes lost. min-replicas-to-write 1 (consistency) me master ne 69 writes ke baad (3.5 s par) NOREPLICAS se likhna roka.**`,
  points:[
    `**Analogy:** do bank branch aur tut gayi phone line: ya to dono transaction rokte (consistent par band), ya apni-apni karte (chalu par balance alag).`,
    `**C (Consistency):** har read ko sabse naya write dikhe (linearizable jaisa). **A (Availability):** har chalu node ko har request par jawab (error nahi). **P (Partition tolerance):** network tootne par bhi system chalta.`,
    `**Asli baat:** network partition hota hi hai, P chhoda nahi ja sakta; sawal C ya A ka. "CA system" distributed me tabhi jab partition ho hi na.`,
    `**Mera lab (asli):** do namespaces pm (master) aur pr (replica), bridge br0, iptables INPUT/OUTPUT DROP dono taraf. Client dono tak pahunch sakta.`,
    `**AP-jaisa (default, asli):** partition me master ne 500 writes acknowledge kiye (dbsize 1500); replica 1000 par atka; replica se b0 padhna: None (stale read).`,
    `**Phir master crash (asli):** replica ko REPLICAOF NO ONE se leader banaya: dbsize 1000, b* 0 of 500: **500 acknowledged writes lost**. Availability mili, consistency (aur durability) gayi.`,
    `**CP-jaisa (asli):** master par min-replicas-to-write 1, min-replicas-max-lag 2: partition ke baad 69 writes accept hue (jab tak replica ka ack lag 2 s se kam), phir 3.5 s par NOREPLICAS Not enough good replicas to write: 50 koshishen refuse. Consistent par unavailable.`,
    `**Postgres synchronous (asli):** replica ne ack band kiya to synchronous_standby_names=* wala COMMIT 3 s tak atka raha (mujhe cancel karna pada); async me turant. Wahi C vs A.`,
    `**Mera pehla SIGSTOP wala partition (asli, honest):** replica process ko SIGSTOP karne par 0 writes lost dikhe, kyunki data replica ke kernel socket buffer me pahunch chuka tha: wo asli partition nahi tha, isliye natija nahi liya.`,
    `**Galat fehmi:** CAP "teen me se do chuno" nahi: P ke dauran C ya A. Normal samay me dono mil sakte (PACELC agle page).`,
    `**Seema:** Redis ek configuration udaharan hai, Redis "CP" ya "AP" system nahi; MongoDB, Cassandra maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: Redis master (10.9.0.1, netns pm) + replica (10.9.0.2, netns pr), iptables DROP both ways
default config: partition -> master acked 500 writes | replica still 1000 keys, GET b0 -> None
master killed, replica promoted -> b* present 0 of 500 acked (500 acknowledged writes LOST)
min-replicas-to-write 1, max-lag 2: accepted 69 writes, first refusal at 3.5 s: NOREPLICAS
Postgres synchronous_standby_names=* with replica not acking: COMMIT blocked 3 s (cancelled by me)`, note:NOTE},
  mistakes:[
    `**CAP ko "teen me se do" samajhna.** Partition ke dauran C ya A.`,
    `**SIGSTOP ko partition maan lena.** Mere test me data buffer me pahunch gaya.`],
  quiz:[
    {q:`Mere default Redis partition me kya hua?`, a:`**500 writes ack hue par master crash par 500 lost (availability mili, consistency gayi).**`},
    {q:`min-replicas-to-write 1 se kya badla?`, a:`**Partition me likhna roka (NOREPLICAS): consistency, par unavailable.**`}],
  recap:`Branch analogy, C A P, P ki sachchai, lab, AP-jaisa, master crash, CP-jaisa, Postgres sync, SIGSTOP galti, galat fehmi, seema.`,
  can:[`CAP ko real udaharan se samjha sakte ho.`, `C vs A ka sauda dikha sakte ho.`]},

{ i:2, icon:'clock', title:'PACELC and eventual consistency',
  hook:`PACELC: Partition ho to A ya C; Else (normal samay) Latency ya Consistency. **Mere Postgres test (async replica): primary par insert karke turant replica par wahi row padhi: 1000 me se 976 baar pehli read stale thi (median 0.57 ms me dikhi, max 4.12 ms). 1M rows ka commit: turant replica par 0 rows, 0.22 s me barabar. Aur quorum toy (N=3): W=1,R=1 par 66.6% stale reads, W=2,R=2 par 0%.**`,
  points:[
    `**Analogy:** akhbaar ka edition: dilli me pehle chhapa, doosre sheher me baad me; thodi der me sabke paas wahi khabar.`,
    `**PACELC:** agar Partition (P) to A ya C; Else (E) Latency (L) ya Consistency (C). Normal samay me bhi sauda: sync replication = consistent par dheema.`,
    `**Eventual consistency:** koi naya update na aaye to kuch der baad saari copies barabar ho jayengi. Beech me purana dikh sakta.`,
    `**Mera read-your-writes test (asli):** primary par insert, turant replica par SELECT. 1000 me 976 baar pehli read stale (row abhi nahi). Row dikhne tak median 0.57 ms, max 4.12 ms.`,
    `**Bade write ke baad (asli):** primary par 1M rows commit; turant replica par count 0; 0.22 s me poora.`,
    `**Sync par (asli, anjaane me):** ek baar mere test me synchronous_standby_names=* chalu reh gaya tha: tab 1000 me sirf 4 baar pehli read stale (median 0.17 ms). Sync me commit replica ke flush ka intezaar karta, to replica jaldi taiyar.`,
    `**Kaun si guarantees:** read-your-writes (apna likha padho), monotonic reads (peeche ka purana na dikhe), causal (karan-parinaam ka kram). Eventual ye teeno ki guarantee nahi deta.`,
    `**Quorum toy (asli, mera):** N=3. W=1,R=1: stale 66.6%. W=2,R=1: 33.4%. W=1,R=2: 33.2%. W=2,R=2: 0%. W=3,R=1: 0%. W=1,R=3: 0%. Jahan W+R>N wahan 0% (padhne aur likhne ke set milte).`,
    `**Toy ki seema:** mera toy sirf set overlap ginta; asli systems me failures, hinted handoff, read repair, clocks alag. Maine Cassandra/Dynamo nahi chalaya.`,
    `**Ilaaj app-level:** apne likhe ko primary se padho, ya version/token se replica ka intezaar, ya sticky session.`,
    `**Seema:** localhost par replication tez (ms); asli WAN me lag bahut zyada. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Postgres 16.15 primary (5444) + async streaming replica (5445), localhost
insert on primary then read on replica immediately (1000 trials, async):
  first read STALE in 976 of 1000 ; median wait until visible 0.57 ms ; max 4.12 ms
1M-row COMMIT: replica count right after = 0 ; caught up after 0.22 s
(accidental sync config run: stale 4 of 1000, median 0.17 ms)
# my quorum toy N=3 : W=1,R=1 stale 66.6% | W=2,R=1 33.4% | W=2,R=2 0% | W=3,R=1 0%`, note:NOTE},
  mistakes:[
    `**Replica se padhna aur turant naya likha dikhne ki ummeed.** Mere test me 976/1000 stale.`,
    `**Eventual ko "kabhi consistent nahi" samajhna.** Thodi der me ho jata.`],
  quiz:[
    {q:`Mere async replica test me pehli read kitni baar stale thi?`, a:`**1000 me 976 baar (row ~0.57 ms me dikhi).**`},
    {q:`Quorum me W+R>N par stale read?`, a:`**0% (mere toy me), kyunki read aur write sets milte.**`}],
  recap:`Akhbaar analogy, PACELC, eventual, read-your-writes test, bada write, sync ka asar, guarantees, quorum toy, toy seema, ilaaj, seema.`,
  can:[`PACELC ka E hissa samjha sakte ho.`, `Read-your-writes problem pehchan sakte ho.`]},

{ i:3, icon:'toggle', title:'BASE vs ACID',
  hook:`ACID: Atomicity, Consistency, Isolation, Durability. BASE: Basically Available, Soft state, Eventual consistency. **Mera test: wahi sequence Redis MULTI/EXEC me: SET a 1, LPUSH a x (galat type, error), SET b 2: EXEC ke baad a = 1 aur b = 2 dono laga (rollback nahi). Postgres transaction me wahi tarah ki galti par rollback, rows 0. BASE ka asli nuksan mere partition test me dikha: 500 acknowledged writes lost.**`,
  points:[
    `**Analogy:** ACID = bank counter par kaam ek-ek karke pakka; BASE = bheed wale mela stall: kaam chalta rehta, hisaab baad me milaya jata.`,
    `**ACID (pichhle chapters):** poora ya kuch nahi, niyam, alag, pakka.`,
    `**BASE:** Basically Available (chalu rehna), Soft state (state beech me badal sakti), Eventually consistent (baad me barabar).`,
    `**Ye do dhruv nahi, spectrum:** kai NoSQL ab ACID transactions dete; kai SQL replicas eventual hote (mera replica test).`,
    `**Mera Redis MULTI/EXEC (asli):** SET a 1, LPUSH a x, SET b 2: EXEC ne [True, ResponseError, True] diya; a = 1, b = 2. Beech wali command fail hui par baaki lag gayi: Redis ka MULTI atomic-execution hai (beech me koi aur nahi aata), par rollback nahi.`,
    `**Postgres (asli):** do INSERT, doosra duplicate key: UniqueViolation, ROLLBACK, rows 0.`,
    `**BASE ka daam (asli):** mere partition test me availability mili par 500 acknowledged writes lost; replica stale padha (976/1000 turant read).`,
    `**BASE kab theek:** like counts, feed, cache, search index, analytics: thodi der ka purana chalega.`,
    `**ACID kab zaroori:** paise, inventory ki ginti, booking: galat ek baar bhi mehenga.`,
    `**Beech ke raaste:** SQL me read replicas par ACID leader par; ya saga/compensation (pichhle chapter me toy).`,
    `**Seema:** Redis ka vyavahar version/config par nirbhar (AOF, Lua scripts alag); maine MongoDB/DynamoDB transactions nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Redis 7 vs Postgres 16
Redis MULTI: SET a 1 ; LPUSH a x (WRONGTYPE) ; SET b 2 ; EXEC -> [True, ResponseError, True]
  after EXEC: a = 1, b = 2  (no rollback of the others)
Postgres: INSERT ('a',1) ; INSERT ('a',2) -> UniqueViolation -> ROLLBACK -> rows left 0`, note:NOTE},
  mistakes:[
    `**BASE ko "ACID se behtar" ya "kharab" ek line me bolna.** Kaam ke hisaab se.`,
    `**Redis MULTI ko rollback wala transaction samajhna.** Mere test me baaki commands lag gayi.`],
  quiz:[
    {q:`BASE ke teen hisse?`, a:`**Basically Available, Soft state, Eventual consistency.**`},
    {q:`Mere Redis MULTI test me beech ki command fail hui to kya hua?`, a:`**Baaki lagi (a = 1, b = 2): rollback nahi.**`}],
  recap:`Bank/mela analogy, ACID, BASE, spectrum, Redis MULTI, Postgres rollback, BASE daam, kab theek, kab ACID, beech ke raaste, seema.`,
  can:[`BASE aur ACID ka fark bata sakte ho.`, `Kaam ke hisaab se chunav kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
