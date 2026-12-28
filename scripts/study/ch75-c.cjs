// Stage 5.1 · Chapter c5-1-2 Caching Deep Dive · topics 8-10
const NOTE = 'Redis 7.0.15 asli, is sandbox par (2-core VM, localhost) chala; threads/Zipf/DB-delay mere banaye test hain. Memcached install nahi ho paya (package nahi mila), isliye Memcached ke daave chalaye nahi; Redis Cluster aur asli CDN bhi nahi chalaye. Thundering herd ka early-expiration wala hissa mera simple model hai. "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'box', title:'Redis vs Memcached — persistence, data structures, Lua scripts, clustering',
  hook:`**Redis** aur **Memcached** dono in-memory cache. Redis zyada features wala, Memcached seedha-saada. **Maine sirf Redis 7.0.15 chalaya; Memcached sandbox me install nahi ho paya (package nahi mila), isliye uske baare me "verify karo".** Asli Redis: **SIGKILL se maarne par bina persistence 0 keys bache, RDB (SAVE) aur AOF everysec dono par 1000 me 1000**; **8 threads x 5000 INCR = 40,000 sahi, par GET-phir-SET se sirf 8,239**; **Lua se 100 stock sahi bike, naive check-then-set me 400 bik gaye (oversell).**`,
  points:[
    `**Redis ke data structures (asli):** **string, hash, list, set, sorted set.** Maine zset se leaderboard (meena 150, asha 120 upar) aur hash/list/set chalaye.`,
    `**Memcached:** **seedha key-value (string/byte blob).** Zyada features nahi; meri jaankari, "verify karo".`,
    `**Persistence (asli Redis):** **1000 keys likhkar SIGKILL: bina persistence restart par 0; RDB (SAVE ke baad) 1000; AOF everysec (1.2 s ruk ke) 1000.**`,
    `**Matlab:** **Redis ko cache aur chhota database dono banaya ja sakta (persistence se).** Ye jhukaav asar, par har setting ka apna jokhim.`,
    `**Memcached ki persistence:** **maine nahi chalaya; meri jaankari: nahi hoti, "verify karo".**`,
    `**Atomic INCR (asli):** **8 threads x 5000 INCR = 40,000 (sahi). Wahi GET phir SET: sirf 8,239 (bahut updates kho gaye).**`,
    `**Lua script (asli):** **stock 100, 8 threads x 50 buy; Lua me "agar stock >= 1 to ghatao": bika 100, bacha 0.**`,
    `**Naive tareeka (asli):** **GET se check, SET se ghatao: 400 bik gaye (oversell), stock 1 bacha.** Beech me race.`,
    `**Throughput (asli, redis-benchmark localhost, 50 clients):** **SET 1,17,508/s, GET 1,07,758/s; pipeline 16 par 14,70,588 aur 15,50,387/s.**`,
    `**Clustering:** **Redis Cluster aur Memcached ke client-side hashing ka farak maine nahi chalaya; "verify karo".** Dono me data kai nodes par baanta jata.`,
    `**Galtiyan:** (1) **Redis ko cache aur DB dono maan lena bina persistence ki setting dekhe.** (2) **GET-phir-SET se counter badhana.** (3) **Check-then-update ko atomic maan lena (Lua/transaction chahiye).** (4) **Memcached ke daave bina verify kiye dohrana.** (5) **Localhost benchmark ko production capacity maan lena.** (6) **Cluster bina napey.**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 (localhost). 8 threads x 5000 increments: INCR -> 40000 | GET then SET -> 8239
# Lua (atomic): stock 100 -> sold 100, left 0 | naive GET-check-SET -> sold 400 (oversell)
# persistence after SIGKILL (1000 keys): none -> 0 | RDB (SAVE) -> 1000 | AOF everysec -> 1000
local s = tonumber(redis.call('GET', KEYS[1]))
if s and s >= tonumber(ARGV[1]) then return redis.call('DECRBY', KEYS[1], ARGV[1]) else return -1 end`, note:NOTE},
  mistakes:[
    `**GET phir SET se counter badhana.** Asli run me 40,000 ke bajaye 8,239.`,
    `**Check-then-update ko atomic maan lena.** Asli run me 100 stock par 400 bik gaye.`],
  quiz:[
    {q:`Atomic counter ke liye?`, a:`**INCR (ya Lua), GET-phir-SET nahi.**`},
    {q:`Memcached ke baare me maine kya napa?`, a:`**Kuch nahi; install nahi hua, "verify karo".**`}],
  recap:`Data structures, Memcached, persistence, matlab, Memcached persistence, INCR, Lua, naive, throughput, clustering, galtiyan.`,
  can:[`Redis ke features bata sakte ho.`, `Atomic operation ka fark samjha sakte ho.`]},

{ i:9, icon:'activity', title:'Thundering herd problem — cache stampede — mutex/probabilistic early expiration',
  hook:`**Thundering herd (cache stampede):** ek bahut popular key expire hui aur **ek saath hazaaron requests DB par toot padi.** Jaise **chai ki sabse mashhoor dukaan ka shutter ek saath khule aur sab line todkar bhagein.** Asli run (200 saath ki requests, DB load 50 ms): **bina bachav 94 baar DB load (p50 147 ms, p99 189 ms); mutex (SET NX) se 2 baar (p50 173, p99 226 ms).** Mera model (200 req/s, TTL 60 s, 1 ghanta): **early expiration se DB loads 634 se 73.**`,
  points:[
    `**Kaise hota:** **popular key expire; us par saari requests miss; sabhi DB se wahi data load karne lagti.**`,
    `**Asli test (Redis 7.0.15):** **200 threads ek saath, key abhi expire hui, DB load 50 ms.**`,
    `**Bina bachav (asli):** **94 baar DB load (200 me se, baaki ne baad me cache me paya); latency p50 147 ms, p99 189 ms.**`,
    `**Mutex / single-flight (asli):** **SET key NX (lock) lene wala hi DB jaye, baaki ruk ke cache dekhein.** DB loads 2.`,
    `**Do kyun, ek nahi:** **ek sambhavit karan: lock chhodne ke baad kisi der se aaye thread ne key khaali dekhkar lock le liya.** Maine iski jaanch nahi ki; production me double-check (lock lekar dobara cache dekho) lagao.`,
    `**Mutex ki kimat (asli):** **latency badhi: p50 173 ms, p99 226 ms (baaki wait karte, poll karte).**`,
    `**Probabilistic early expiration:** **expire hone se pehle hi koi ek request thodi sambhavna se naya load shuru kare; baaki purana chalaen.**`,
    `**Mera model (200 req/s, TTL 60 s, recompute 50 ms, 1 ghanta = 59 expiries):** **seedhi expiry par DB loads 634, 50 ms ki sabse bhaari khidki me 18; early expiration (beta=1) par 73 aur 11.**`,
    `**Model ki seema:** **mera simple model hai (kai chhoti baaton ko saral kiya); asli system me alag. "verify karo".**`,
    `**Aur tareeke:** **TTL me random jod (sab ek saath expire na ho), purani value kuch der chalana (serve stale while revalidate), warming.** Meri jaankari.`,
    `**Galtiyan:** (1) **Popular key par seedha TTL, bachav ke bina.** (2) **Lock bina expiry (lock lene wala mar gaya to sab ruk jaye).** (3) **Lock chhodne me race.** (4) **Sab keys ka TTL ek hi.** (5) **Model ko asli natija batana.** (6) **Mutex ke wait ki latency ko anadekha karna.**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + 200 threads, DB load = 50 ms: no protection -> 94 DB loads (p50 147 / p99 189 ms) ; mutex -> 2 loads (p50 173 / p99 226 ms)
# Mera model (200 req/s, ttl 60 s, 1 hour): plain expiry 634 loads (worst 50 ms window 18) ; early expiration 73 loads (worst 11)
if r.set("lock:" + key, "1", nx=True, px=2000):         # lock par expiry zaroori
    v = db_load(); r.set(key, v, ex=60); r.delete("lock:" + key)
else:
    wait_and_poll_cache()
# early expiration: recompute if now - delta * beta * log(rand()) >= expiry`, note:NOTE},
  mistakes:[
    `**Lock par expiry na lagana.** Lock lene wala mar gaya to baaki hamesha ruk jate.`,
    `**Popular key par bina bachav seedha TTL.** Asli run me 200 me se 94 requests DB tak gayi.`],
  quiz:[
    {q:`Thundering herd kya?`, a:`**Popular key expire hote hi saari requests DB par.**`},
    {q:`Mutex ka daam?`, a:`**Baaki requests ruk-ke poll karti, latency badhti (p50 147 se 173 ms).**`}],
  recap:`Kaise hota, asli test, bina bachav, mutex, do kyun, mutex kimat, early expiration, model, seema, aur tareeke, galtiyan.`,
  can:[`Stampede ke do bachav bata sakte ho.`, `Mutex ke jokhim samjha sakte ho.`]},

{ i:10, icon:'sun', title:'Cache warming — pre-populate cache before traffic — deployment strategy',
  hook:`**Cache warming:** traffic aane se pehle cache me popular data bhar dena, taaki **naya cache/naya server "thanda" (cold) na ho.** Jaise **savere dukaan khulne se pehle chai ka pehla ubaal tayyar.** Mera simulation (50,000 keys, cache 5,000, Zipf 1.0): **khaali cache ka hit ratio pehle 2000 requests me 47.8%, phir 57.6, 65.2, ... 73.5%**; **top-5000 hottest keys se warm kiya to pehle hi 79.2%**; steady state 72.6%.`,
  points:[
    `**Cold cache ka dard:** **naya deploy, restart, ya naya node: cache khaali, har request miss, DB par achanak bojh.**`,
    `**Simulation (khaali LRU, har 2000 requests ka hit%):** **47.8, 57.6, 65.2, 66.8, 69.1, 70.8, 71.0, 72.5, 72.0, 73.5.**`,
    `**Warmed (top-5000 hottest keys pehle se):** **79.2, 77.8, 81.0, 78.2, 77.8, 76.6, 73.6, 72.5, 72.0, 73.5.**`,
    `**Steady state (100,000 requests ke baad):** **72.6%.**`,
    `**Ek hairat ki baat (asli natija):** **warm cache ka shuruaati hit 79.2% steady state 72.6% se bhi upar tha.** Kyunki LRU steady me sirf top keys nahi, aakhir ke use hue rakhta; mera setup, har traffic par ye nahi hoga.`,
    `**Seekh:** **khaali cache ko steady hit tak pahunchne me kai hazaar requests lagti (mere run me ~20,000).**`,
    `**Kya warm karein:** **sabse popular keys (pichhle din ke access logs se), ya critical pages.** Sab kuch nahi; cache chhota hai.`,
    `**Kaise:** **deploy se pehle script jo popular keys DB se laakar cache me daale; ya purane node se copy.** Meri jaankari.`,
    `**Warming ka apna khatra:** **warming ke dauraan DB par bojh; dheere-dheere, throttle karke chalao.**`,
    `**TTL bikhera:** **warm keys ko ek hi TTL denge to ek saath expire (herd); random jod do.** Pichhla page.`,
    `**Galtiyan:** (1) **Naye cache ko seedha poori traffic dena.** (2) **Poora DB cache me bharne ki koshish.** (3) **Warming ko throttle na karna.** (4) **Sab keys ka ek hi TTL.** (5) **Purane access logs se hi hamesha warm karna (traffic badal sakta).** (6) **Simulation ko asli traffic ka natija batana.**`
  ],
  code:{demo:false, src:`# Mera simulation (Python): 50000 keys, LRU cache 5000, Zipf 1.0 ; hit% per 2000 requests
# cold  : 47.8 57.6 65.2 66.8 69.1 70.8 71.0 72.5 72.0 73.5
# warmed: 79.2 77.8 81.0 78.2 77.8 76.6 73.6 72.5 72.0 73.5   (steady state 72.6%)
for key in top_keys_from_yesterdays_logs[:5000]:        # throttle karke
    cache.set(key, db.get(key), ex=ttl + random_jitter())`, note:NOTE},
  mistakes:[
    `**Naye cache ko seedha poori traffic dena.** Mere run me pehle 2000 requests par hit sirf 47.8%.`,
    `**Warming ko throttle na karna.** Warming khud DB par bojh daalti.`],
  quiz:[
    {q:`Cache warming kyun?`, a:`**Cold cache ke miss se DB par bojh bachane.**`},
    {q:`Kya warm karein?`, a:`**Sabse popular keys.**`}],
  recap:`Cold dard, cold curve, warm curve, steady, hairat, seekh, kya warm, kaise, khatra, TTL bikhera, galtiyan.`,
  can:[`Cache warming ka karan bata sakte ho.`, `Warming ka khatra samajhte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
