// Stage 3.2 · Chapter c3-2-2 Redis · topics 12-14
const NOTE = 'Sab output asli redis-server 7.0.15 (redis-cli / redis-py; cluster me 6 local nodes) par chale. Naye/purane Redis ya Valkey me command ya default alag ho sakta hai: verify karo.';
module.exports = [
{ i:12, slug:'lua-scripting-eval-atomic-custom-operations', icon:'code', title:'Lua scripting — EVAL — atomic custom operations',
  hook:`MULTI/WATCH me **"padhkar soch kar likho"** mushkil tha. **Lua script**: **apna chhota program Redis ke andar, poora ek atomic kaam**, jaise **ek hi counter par baith kar sab kuch kar dena**, beech me koi nahi ghusta. **Lock ko surakshit chhodna, rate limit, "agar ye ho to wo" waale kaam.** Asli me **safe-release lock script, errors, type conversion ke jaal, EVALSHA, NOSCRIPT** chalaye.`,
  points:[
    `**EVAL ka dhancha:** [[EVAL script numkeys key1 key2 ... arg1 arg2 ...]]. **Script me [[KEYS[1]]], [[ARGV[1]]]**; **redis.call('command', ...) se Redis ke commands.** **Asli me:** [[EVAL "return 1+1" 0]] -> **2**; [[EVAL "return {KEYS[1],ARGV[1]}" 1 k v]] -> **k, v**; [[EVAL "return redis.call('set',KEYS[1],ARGV[1])" 1 lk 5]] -> OK, phir [[INCR]] wali script **6**.`,
    `**Atomic kyu:** **script chalte waqt koi aur command nahi chalta** (Redis ek-ek command chalata, poori script ek command jaisi). **Isliye "padho, if-else, likho" bina race ke.** **Seekh topic 11 ka lost update yahan nahi** (asli me GET/SET 303/1000).`,
    `**Safe lock release (sabse mashhoor namuna):** **sirf wahi lock hatao jo mera ho** (token milta ho): [[local v = redis.call('get', KEYS[1]); if v == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end]]. **Asli me:** key na hone par **0**, **galat token par 0 (lock bacha)**, **sahi token (tok) par 1 (hata)**. **Bina script ke "GET phir DEL" me beech me lock expire hokar kisi aur ka ho sakta: tum doosre ka lock hata do** (topic 15).`,
    `**Return ke jaal (Lua -> Redis type, asli me):** (1) **Float 3.7 -> integer 3 (digit kat gayi)!** **Dashamlav chahiye to string bhejo** ([[tostring]]). (2) **true -> 1, false -> nil** (asli me [1,2,a,1,nil]). (3) **[[tonumber('abc')]] -> nil.** (4) **Na-maujood key ka [[redis.call('get', ...)]]** -> Lua me **false** (nil nahi); return karne par **nil** (asli me). **Isliye "if v then" ke saath dhyan: false/nil.**`,
    `**Errors (asli me):** **Na-maujood command:** [[redis.call('nosuch')]] -> **"ERR Unknown Redis command called from script"** (script ka SHA aur line bhi). **Chalte waqt galat type:** **[[SET mix x]] ho gaya, phir [[LPUSH mix y]] ne WRONGTYPE diya, script ruk gayi, par pehle wala SET (mix = x) rehe**: **rollback nahi** (asli me [[GET mix]] = x). **MULTI jaisa wahi seekh.** **Error ko pakadna: [[redis.pcall]]** (error ko value ki tarah lauta deta, script nahi rukti; docs).`,
    `**EVALSHA / SCRIPT LOAD (bhaari script baar-baar nahi bhejni):** [[SCRIPT LOAD "..."]] -> **SHA1 (asli me fd758d1589d0...)**; [[EVALSHA sha numkeys ...]] -> **chalta**. **Na-maujood SHA par "NOSCRIPT No matching script. Please use EVAL."** (asli me). [[SCRIPT EXISTS sha]] -> 1. **Library me aam: pehle EVALSHA, NOSCRIPT par EVAL/LOAD.** **Redis restart/failover par script cache khali ho sakta**, isliye ye fallback zaroori (docs).`,
    `**KEYS aur ARGV ka niyam:** **jo keys script chhuegi unhe KEYS me do** (hardcode ya ARGV se key banakar nahi), taaki **cluster sahi slot/node pahchane** (docs). **Cluster me script ki saari keys ek hi slot par (hash tag).**`,
    `**Python/Node me:** **redis-py [[r.register_script(src)]]** (asli me safe-release isi se chala; EVALSHA khud sambhalta), **ioredis [[defineCommand]]**. **Script ka naam/version code me rakho.**`,
    `**Lua ke bahut kaam:** **rate limiter (INCR + EXPIRE ek saath), check-and-set, "stock ghatao agar kaafi ho", leaderboard update + trim, lock extend.** **Maine sirf lock-release chalaya; baaki ka namuna docs ke hisaab se** (verify karo).`,
    `**Seemayein (zaroori):** (1) **Script chalte waqt poora server rukta**: **lambi/bhaari script (bade loops, KEYS) mat.** **Chhoti, tez.** (2) **Bahut tarah ke random/time par nirbhar kaam purane version me mana** (determinism; naye me dheel: verify). (3) **Debug mushkil.** (4) **Business logic Redis me bhar dena maintenance ka sir-dard.** (5) **Cluster me keys ek slot.** (6) **Bahut script se SCRIPT cache badhta.**`,
    `**Redis Functions (7.0, naya):** [[FUNCTION LOAD]], [[FCALL name numkeys ...]] -- **scripts ko library ki tarah save, restart par bhi bachte** (EVAL cache nahi). **Asli me 7.0.15 par [[FUNCTION LIST]] khaali aur na-maujood par "ERR Function not found"**; **maine koi function banakar nahi chalaya: verify karo.**`,
    `**Galtiyan:** (1) **Float ka integer ban jaana (3.7 -> 3).** (2) **false/nil ka farq.** (3) **Keys ko KEYS ki jagah ARGV ya hardcode.** (4) **Bhaari/lambi script (server ruka).** (5) **Script me rollback ki umeed (SET ho gaya).** (6) **EVALSHA ke NOSCRIPT ko handle na karna.** (7) **Lock release GET+DEL se bina script.** (8) **Zyada business logic Lua me.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
EVAL "return 1+1" 0                                         # 2
EVAL "return {KEYS[1],ARGV[1]}" 1 k v                       # k v
EVAL "return redis.call('set',KEYS[1],ARGV[1])" 1 lk 5      # OK
EVAL "return redis.call('incr',KEYS[1])" 1 lk               # 6

# safe lock release: sirf mera token ho tabhi DEL
EVAL "local v=redis.call('get',KEYS[1]) if v==ARGV[1] then return redis.call('del',KEYS[1]) else return 0 end" 1 lock tok
#   lock hai hi nahi -> 0 ; SET lock tok ke baad galat token 'wrong' -> 0 ; sahi token 'tok' -> 1

EVAL "return 3.7" 0                                         # 3         <- float kat gaya
EVAL "return {1,2,'a',true,false}" 0                        # 1 2 a 1 (nil)
EVAL "return tonumber('abc')" 0                             # (nil)
EVAL "return redis.call('get','missing')" 0                 # (nil)

EVAL "return redis.call('nosuch')" 0                        # ERR Unknown Redis command called from script ...
EVAL "redis.call('set',KEYS[1],'x'); return redis.call('lpush',KEYS[1],'y')" 1 mix    # WRONGTYPE ...
GET mix                                                     # x   (SET ho chuka, rollback nahi)

SCRIPT LOAD "return redis.call('get',KEYS[1])"              # fd758d1589d044dd850a6f05d52f2eefd27f033f
EVALSHA fd758d1589d044dd850a6f05d52f2eefd27f033f 1 lock    # (nil)
EVALSHA deadbeef 1 x                                        # NOSCRIPT No matching script. Please use EVAL.
FCALL nofunc 0                                              # ERR Function not found`, note:NOTE},
  mistakes:[
    `**Lock ko GET phir DEL se (bina script) chhodna.** Beech me lock expire hokar kisi aur ka ho sakta hai aur tum uska lock hata dete ho; token check + DEL ek Lua script me karo.`,
    `**Lua se float lautane par poora number maan lena.** Asli me 3.7 integer 3 ban gaya; decimal chahiye to string (tostring) bhejo.`],
  quiz:[
    {q:`Lua script atomic kyu?`, a:`Script chalte waqt **koi aur command nahi chalta** (ek hi bada command jaisa), isliye padho-soch-likho bina race ke. Par lambi script poore server ko rok deti.`},
    {q:`EVALSHA aur NOSCRIPT?`, a:`**SCRIPT LOAD se SHA1**, EVALSHA se chhota call. Cache khali (restart/failover) ho to **NOSCRIPT** error; tab EVAL/LOAD se dobara.`}],
  recap:`EVAL, KEYS/ARGV, redis.call. Atomic. Safe lock release (0/0/1). Type conversion jaal (float kat, nil/false). Errors, rollback nahi, pcall. EVALSHA/SCRIPT LOAD/NOSCRIPT. KEYS niyam. Seemayein (server rukta). Functions (7.0).`,
  can:[`Chhoti Lua script se atomic check-and-set ya safe lock release likh sakte ho.`, `Lua ke return type, error aur seemaon ke jaal pehchaan sakte ho.`]},

{ i:13, slug:'redis-cluster-sharding-hash-slots-failover', icon:'grid', title:'Redis Cluster — sharding, hash slots, failover',
  hook:`Ek Redis server ki RAM aur taqat seemit. **Cluster = data kai servers (nodes) me baant do (sharding)** aur **har ek ki copy (replica)** rakho (failover). **Bade school ke 3 section: har section ke apne bachche (data), har ek ka assistant teacher (replica)** jo section teacher na aaye to uski jagah leta. Asli me **6 local nodes (3 master + 3 replica) ka cluster banaya: 16384 slots, MOVED, CROSSSLOT, hash tags, aur master kill karke failover.**`,
  points:[
    `**Hash slots (data kaise baantta):** **16384 slots.** **Har key ka slot = CRC16(key) mod 16384.** **Har master kuch slots ka malik.** **Asli me 3 masters: 0-5460, 5461-10922, 10923-16383.** **Asli me:** [[CLUSTER KEYSLOT foo]] = **12182**, [[user:1]] = 10778, [[user:2]] = 6777, [[name]] = 5798. **Key ke naam se tay hota kaun sa node** (data apne aap baant jaata): **asli me 300 keys 93 / 105 / 105 teen masters me.**`,
    `**Cluster banana (asli me):** 6 redis-server, har ek [[--cluster-enabled yes]] ke saath alag port (7001-7006). [[redis-cli --cluster create 127.0.0.1:7001 ... 127.0.0.1:7006 --cluster-replicas 1]] -> **3 master + 3 replica, slots baante.** [[CLUSTER INFO]] -> **cluster_state:ok, slots_assigned 16384, known_nodes 6, size 3** (asli me). **Kam se kam 3 masters** (docs). **Production me alag machines/zones par.**`,
    `**MOVED (client ko sahi node):** **galat node par key maangi to** (asli me, normal client): [[SET foo bar]] -> **"MOVED 12182 127.0.0.1:7003"** (**"ye slot 7003 ka hai"**). **Cluster-aware client (redis-cli -c)** **khud wahan jaakar chalata**: asli me OK, bar. **App me cluster client zaroori** (ioredis Cluster, redis-py RedisCluster: verify karo), jo **slot ka nakshaa yaad rakhta aur MOVED par update.**`,
    `**CROSSSLOT (kai keys ek saath):** [[MSET a 1 b 2]] -> **asli me "CROSSSLOT Keys in request don't hash to the same slot"** (**a aur b alag slots**). **Isi tarah MGET, SINTER, MULTI, Lua, WATCH ke saare keys ek slot par chahiye.**`,
    `**Hash tag (ek slot par laana):** **key me [[{tag}]]**: **sirf { } ke andar ka hissa hash hota.** **Asli me:** [[{user:1}:cart]] aur [[{user:1}:orders]] dono slot **10778** (wahi jo [[user:1]] ka). [[MSET {u}:a 1 {u}:b 2]] -> **OK**, [[MGET {u}:a {u}:b]] -> 1, 2 (asli me). **Fayda: ek user ka sab ek node par, multi-key kaam chalte.** **Jaal: bahut keys ek tag => ek node par bheed (hot shard).** **Tag chhoti rakho (user-id), bahut bada group nahi.**`,
    `**Failover (asli me):** **ek master ko kill kiya.** **Kuch second me uski replica master ban gayi** (election; asli me wo replica **0-5460 slots ki naya master**), **cluster_state: ok**, **data padha ja saka (foo = bar) aur likha ja saka.** **Purana master wapas chalu kiya to "slave" (replica) ban kar judd gaya** (asli me). **Epoch badha (election ka number).** **Ye sab apne aap, bina insaan ke.** **Majority masters ko sehmat hona padta** (isliye 3+ masters).`,
    `**Replication async (zaroori jaal, docs):** **master "OK" kehta replica tak pahunchne se pehle**; **master turant mara to wo aakhri kuch writes kho sakte** (replica me nahi pahunche). **Cluster "bilkul consistent" ka vaada nahi karta** (docs; verify). **Zaroori data ke liye ye jaan lo.** [[WAIT]] command kuch had tak (docs).`,
    `**Resharding (slots hilana):** **naya node jodo, slots usme le jao** ([[redis-cli --cluster reshard]], [[add-node]]), **chalte cluster me.** **Slot ki keys migrate hoti, beech me [[ASK]] redirection** (docs; **maine reshard nahi chalaya: verify karo**).`,
    `**Cluster ki seemayein (docs):** **sirf database 0** ([[SELECT]] nahi), **multi-key commands ek slot par**, **Lua/transaction ek slot par**, **bade hot key par ek node par bhar**, **client library ko cluster aana chahiye**, **operations (monitoring, upgrade) zyada.** **Chhote app ko cluster ki zarurat shayad nahi**: **ek node + replica + Sentinel** (aksar kaafi; **Sentinel maine nahi chalaya: verify karo**).`,
    `**Kab cluster:** **data ek machine ki RAM se bada**, **bahut zyada throughput**, **high availability chahiye.** **Kab nahi:** **chhota data**, **multi-key kaam zyada (slot ki dikkat)**, **team chhoti.** **Managed (ElastiCache, Upstash, Redis Cloud) ye sab sambhalte.**`,
    `**Galtiyan:** (1) **Cluster ke bina non-cluster client.** (2) **Alag-alag slots ke keys par multi-key command.** (3) **Bahut bada hash tag (ek node par bheed).** (4) **Replica ko "kabhi data nahi khota" maan lena.** (5) **2 masters/chhota cluster (majority nahi).** (6) **Cluster me SELECT/DB number ki umeed.** (7) **Chhoti zarurat par cluster (over-engineering).** (8) **Sab nodes ek hi machine par production me.**`
  ],
  code:{demo:false, src:`# Asli me: 6 redis-server (ports 7001-7006), local machine
redis-server --port 7001 --cluster-enabled yes --cluster-config-file nodes.conf --cluster-node-timeout 2000    # (har port ke liye)
redis-cli --cluster create 127.0.0.1:7001 ... 127.0.0.1:7006 --cluster-replicas 1
#   Master slots: 0-5460 | 5461-10922 | 10923-16383  (+ 3 replicas)
CLUSTER INFO               # cluster_state:ok  cluster_slots_assigned:16384  cluster_known_nodes:6  cluster_size:3
CLUSTER KEYSLOT foo        # 12182     user:1 -> 10778   user:2 -> 6777   name -> 5798

redis-cli -p 7001 SET foo bar          # MOVED 12182 127.0.0.1:7003      (normal client)
redis-cli -c -p 7001 SET foo bar       # OK (-c: cluster client redirect follow karta)
redis-cli -c -p 7001 MSET a 1 b 2      # CROSSSLOT Keys in request don't hash to the same slot
redis-cli -c -p 7001 MSET {u}:a 1 {u}:b 2      # OK       (hash tag {u})
CLUSTER KEYSLOT {user:1}:cart ; CLUSTER KEYSLOT {user:1}:orders      # 10778 ; 10778

# 300 keys ka batwara : 93 / 105 / 105
# Failover: ek master kill -> kuch second me uski replica master (slots 0-5460), cluster_state ok,
#           foo padha ja sakta, naya SET chalta ; purana master wapas aaya to replica ban gaya`, note:NOTE},
  mistakes:[
    `**Alag-alag slots ki keys par MSET, MGET, SINTER ya transaction chalana.** Asli me CROSSSLOT error aaya; keys me ek hi hash tag rakho (par bahut bada tag ek node par bheed lagata hai).`,
    `**Cluster ki replication ko bilkul pakka (sync) maan lena.** Replication async hai, master turant mara to aakhri kuch writes kho sakte hain; zaroori data ka alag bachav sochna.`],
  quiz:[
    {q:`Hash slots kya?`, a:`**16384 slots**; key ka slot = CRC16(key) mod 16384; har master kuch slots ka malik. Isse data nodes me baantta aur resharding me slots hilte.`},
    {q:`MOVED aur CROSSSLOT?`, a:`**MOVED:** "ye key doosre node ki" (cluster client redirect karta). **CROSSSLOT:** ek command ke kai keys alag slots me; hash tag { } se ek slot par laao.`}],
  recap:`16384 hash slots, CRC16. 3 master + replicas. MOVED, cluster client. CROSSSLOT, hash tag {}. Failover (replica master, purana replica ban gaya). Async replication jaal. Resharding. Seemayein (db 0, multi-key). Kab cluster / Sentinel / managed.`,
  can:[`Cluster ke slots, MOVED aur CROSSSLOT ka matlab samjha sakte ho.`, `Kab cluster chahiye aur kab ek node + replica kaafi, ye soch sakte ho.`]},

{ i:14, slug:'redis-use-cases-sessions-rate-limiting-distributed-locks-job-queues-real-time-analytics', icon:'target', title:'Redis use cases — sessions, rate limiting, distributed locks, job queues, real-time analytics',
  hook:`Ab sab jod kar **asli kaam**: **login session, rate limit, lock, job queue, live analytics.** Har ek asli Redis par chalakar dekha: **session 1800 sec TTL ke saath, 5 request ke baad BLOCK (fixed aur sliding window), lock jo expire hokar doosre ko mila, surakshit release, LMOVE queue, pipeline 203 ms vs 21 ms.**`,
  points:[
    `**1) Session store:** **login ke baad session-id (cookie me) -> Redis me user ka data.** [[HSET sess:abc uid 1 role user]]; [[EXPIRE sess:abc 1800]]. **Asli me hash {uid:1, role:user} aur TTL 1800.** **Sliding:** har request par [[EXPIRE]] (ya [[GETEX]]). **Fayda:** **kai server instances me ek hi session**, **logout = DEL (turant)**, **JWT ko turant radd karna kathin, session me aasan** (JWT chapter ka sambandh). **Cookie: httpOnly + secure** (pichhla cookie/JWT chapter). **Session-id lamba random (guess na ho).**`,
    `**2) Rate limiting - fixed window:** [[n = INCR rl:u1]]; **agar n == 1 to [[EXPIRE rl:u1 60]]**; **n > 5 to roko (429, HTTP status codes chapter).** **Asli me 7 requests: pehli 5 ok, chhathi-saatvi BLOCK, TTL 60.** **Jaal:** **INCR aur EXPIRE alag (beech me crash = key hamesha rahe, user hamesha blocked)** -> **Lua me ek saath ya pehli baar SET NX EX.** **Fixed window ka jaal: window ke ant/shuru par 2x burst** (59 sec me 5, 61 sec me 5 = 2 sec me 10).`,
    `**Rate limiting - sliding window (sorted set):** **har request ka time score ke saath:** [[ZREMRANGEBYSCORE sw 0 (now-60)]], [[ZADD sw now id]], [[ZCARD sw]], [[EXPIRE sw 60]] **ek pipeline/Lua me.** **Asli me 7 requests: 5 ok, phir BLOCK** (wahi nateeja par burst ka jaal nahi). **Keemat: har request ki ek entry (memory).** **Library:** [[rate-limiter-flexible]] ya [[express-rate-limit]] + Redis store (rate-limiting chapter; verify karo).`,
    `**3) Distributed lock:** **kai servers me "ek hi kaam ek baar" (cron, payment).** [[SET lock:a tok NX PX 500]]. **Asli me:** pehla **True**, doosra (dusre token se) **None**; **500 ms baad (expire)** doosre ne **True** liya. **Release sirf apna** (Lua: token check + DEL): **asli me galat token 0, sahi token 1.** **Token = random (uuid).** **Expire zaroori** (crash par atka na rahe).`,
    `**Lock ke jaal (docs; verify karo):** (1) **Kaam lock ke expire se zyada chala to doosra ghus gaya (do log ek saath).** **Hal:** TTL badhana (watchdog/extend) + **fencing token** (har lock par badhta number, database dekhe ki purana nahi). (2) **Failover me lock kho sakta** (async replication). **Redlock** (kai alag Redis ke majority) ek sujhav, **par vivad bhi hai**: **bahut zaroori correctness ke liye database ka lock/constraint behtar** (pichhle chapter ka FOR UPDATE, advisory lock). **Redis lock "efficiency" ke liye theek (dohra kaam bachana), "correctness" ke liye akela nahi.**`,
    `**4) Job queue:** **producer [[RPUSH jobs j1]], worker [[BLPOP]].** **Surakshit:** [[LMOVE jobs jobs:processing LEFT RIGHT]] -> **asli me j1 processing me**, **kaam ke baad [[LREM jobs:processing 1 j1]] -> khaali.** **Behtar: Streams (ack, retry, consumer group; topic 11) ya BullMQ** (pichhla BullMQ chapter; wo Redis par). **Idempotent job** (dohra chale to bhi theek).`,
    `**5) Real-time analytics (chhote data-structures):** **Page view:** [[INCR views:page:42]] (atomic). **Unique visitors aaj:** [[PFADD uv:2026-11-01 user]] aur [[PFCOUNT]] (**10000 users ~9979, ~14 KB**, topic 1). **Daily active user:** [[SETBIT dau:2026-11-01 userId 1]], [[BITCOUNT]] (**10 lakh users ~122 KB**). **Top-10 products/leaderboard:** [[ZINCRBY]] + [[ZREVRANGE 0 9]]. **Live dashboard** (Pub/Sub ya Streams se). **Doosre raat ko batch me database me** (write-behind jaisa).`,
    `**6) Aur kaam:** **Caching (topic 7-8)**, **feature flags**, **idempotency key** ([[SET idem:key 1 NX EX 3600]]; payment ka dohra request roke; idempotent jobs chapter), **OTP/verification code (TTL)**, **leaderboard**, **geo (GEOADD, GEOSEARCH, docs; maine nahi chalaya)**, **pub/sub chat**.`,
    `**Pipelining (tezi ka bada raaz, asli me):** **2000 GET ek-ek karke ~203 ms, ek saath bhejkar ~21 ms (~10x).** **Har command ek round-trip; pipeline kai ek saath.** **Rate limiter (4 command), session padhna** jaise kaam ek pipeline me. **Atomic nahi (MULTI se alag).**`,
    `**Persistence aur durability (docs; maine nahi chalaya):** **RDB (snapshot), AOF (har likhai ka log)**; **restart par data wapas, par beech ka kho sakta.** **Cache ke liye aksar band, session/queue ke liye soch-samajh kar.** **Redis ko asli sachchai ka sroot mat (database ho)**, **jab tak data kho jaana theek ho.** **Verify karo apne config ko.** **Managed Redis ke plans me persistence/failover alag.**`,
    `**Security (docs):** **Redis ko internet par kabhi seedha nahi**, **password (requirepass/ACL)**, **private network/TLS**, **khatarnaak commands (FLUSHALL, CONFIG) band/ACL se.** **Khula Redis hack ka aam rasta.** **Verify karo apne setup ke liye.**`,
    `**Galtiyan:** (1) **INCR aur EXPIRE alag (user permanent blocked).** (2) **Lock bina expire ya bina token check ke release.** (3) **Redis lock ko correctness ke liye akela bharosa.** (4) **Session bina TTL/random id.** (5) **Seedhe LPOP queue (job kho jaaye).** (6) **Fixed window ke 2x burst ko andekha.** (7) **Pipeline na lagana (round-trips).** (8) **Khula/bina password Redis.**`
  ],
  code:{demo:false, src:`# Asli me: redis-py + redis-server 7.0.15
# Session
r.hset('sess:abc', mapping={'uid': '1', 'role': 'user'}); r.expire('sess:abc', 1800)   # {'uid':'1','role':'user'} ttl 1800

# Rate limit (fixed window, limit 5)
n = r.incr('rl:u1');  if n == 1: r.expire('rl:u1', 60)        # 7 requests -> ok ok ok ok ok BLOCK BLOCK , ttl 60
# Sliding window (zset): ZREMRANGEBYSCORE + ZADD + ZCARD + EXPIRE (pipeline)   # ok x5 , BLOCK BLOCK

# Distributed lock
r.set('lock:a', 'tok123', nx=True, px=500)                    # True
r.set('lock:a', 'other',  nx=True, px=500)                    # None   (pehle se hai)
# 0.6 sec baad expire ho gayi:
r.set('lock:a', 'other',  nx=True, px=500)                    # True
release = r.register_script("if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) else return 0 end")
release(keys=['lock:a'], args=['tok123'])                     # 0  (galat token)
release(keys=['lock:a'], args=['other'])                      # 1

# Reliable job queue
r.rpush('jobs', 'j1', 'j2'); j = r.lmove('jobs', 'jobs:processing', 'LEFT', 'RIGHT')   # j1  (processing me)
r.lrem('jobs:processing', 1, j)                               # ack -> processing khaali

# Pipeline: 2000 GET   ek-ek ~203 ms   |   pipeline ~21 ms`, note:NOTE+' Redlock, fencing token, persistence (RDB/AOF), ACL/TLS aur GEO maine nahi chalaye: verify karo.'},
  mistakes:[
    `**Rate limiter me INCR aur EXPIRE alag-alag chalana.** INCR ke baad crash ho to key par TTL nahi lagti aur user hamesha blocked rehta hai; Lua me saath chalao ya pehli baar SET NX EX.`,
    `**Distributed lock ko bina token check ke DEL se chhodna ya expire na lagana.** Doosre ka lock hat sakta hai, ya crash par lock hamesha atka rehta hai; token + Lua release, hamesha PX.`],
  quiz:[
    {q:`Fixed window aur sliding window rate limit?`, a:`**Fixed:** INCR + EXPIRE, aasan par window ke kinaron par 2x burst. **Sliding:** sorted set me har request ka time, purane hatao, ZCARD; sahi par memory zyada. Asli me dono me 5 ok phir BLOCK.`},
    {q:`Redis lock kab bharosemand nahi?`, a:`Kaam lock ke expire se lamba chale ya failover me lock kho jaye. Zaroori correctness ke liye database lock/constraint; Redis lock efficiency ke liye, fencing token ke saath.`}],
  recap:`Session (hash + TTL 1800, sliding). Rate limit fixed (INCR+EXPIRE jaal) aur sliding (zset). Lock (SET NX PX + token Lua release, jaal, Redlock vivad). Job queue (LMOVE, Streams, BullMQ). Analytics (INCR, HLL, bitmap, zset). Pipelining 203 vs 21 ms. Persistence, security.`,
  can:[`Redis se session, rate limit, lock aur queue ke simple surakshit namune likh sakte ho.`, `Redis lock aur rate limit ke jaal pehchaan kar bachav soch sakte ho.`]},
];
