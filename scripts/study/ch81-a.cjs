// Stage 5.4 · Chapter c5-4-1 Classic System Design Problems · topics 0-3
const NOTE = 'Python 3.13, Redis 7.0.15, NumPy, sab ek 2-core VM par localhost; data synthetic hai (random/heavy-tail), asli traffic nahi. Ye DESIGN practice page hai: koi ek "sahi" jawab ya judge nahi; ye mera design hai, naapi hui cheez sirf wahi jo "asli" likhi hai. CDN, multi-region, asli ID generator, response-header wala server NAHI chale. Scaled/arithmetic wali cheezein "andaza". "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'link', title:'Design URL Shortener — hashing, collisions, redirect, analytics, custom aliases',
  hook:`Lamba link ko chhota code dena aur code par aane wale ko lambe link par bhejna. Asli napa: **base62 encode/decode 2,00,000 random ids par 0 mismatch; 7 char ke code = 62^7 = 3.52 kharab (trillion) combos, 6 char = 56.8 arab; counter 1 arab par bhi sirf 6 char.** Redis me **92,833 SET/s (pipelined), redirect GET p50 65 us, p99 110 us.** **Custom alias: 50 threads ek hi alias maangein to check-then-set me 3 jeete, SETNX me sirf 1.**`,
  points:[
    `**Requirement (mera design):** (1) lamba URL do, chhota code lo; (2) code kholo to redirect; (3) kuch custom alias (jaise "diwali"); (4) clicks ginna. Padhna likhne se kaafi zyada (andaza ~100:1, maine maana).`,
    `**Analogy:** library ki **index card**: kitaab (lamba URL) ke liye chhota number (code); number bolo to kitaab mil jaati.`,
    `**Code kaise banaye:** (a) **counter ko base62** me badlo (0-9, a-z, A-Z), (b) **hash (md5) ka hissa** lo, (c) random code. Page 2 me dono ki tulna.`,
    `**Base62 check (asli):** 2,00,000 random ids (1e13 tak) encode phir decode: **0 mismatch.** Counter 1 hazaar = 2 char, 10 lakh = 4 char, 1 arab = 6 char.`,
    `**Code ki jagah (asli ganit):** 62^6 = **56,800,235,584 (~56.8 arab)**, 62^7 = **~3.52 trillion.** 7 char kaafi se zyada.`,
    `**Store (asli, Redis):** short se long: **200,000 SET pipelined 92,833/s.** Redirect me ek GET: **p50 65 us, p99 110 us** (Python client, localhost). Asli network me aur.`,
    `**Redirect 301 ya 302:** 301 browser yaad rakhta (server load kam par clicks ginti miss), 302 har baar aata (analytics sahi). (docs/theory, verify karo; maine nahi napa)`,
    `**Custom alias (asli):** SETNX se pehla True, doosra None (le liya). **50 threads ek hi alias: check-then-set me 3 jeete (galat), SETNX me 1.** Atomic "agar nahi hai tabhi daalo" zaroori.`,
    `**Analytics:** har click par DB write bhaari; click ko queue/log me daalo, baad me ginti (pichhle chapter ka Kafka-jaisa). **Mera toy heavy-tail (10 lakh clicks): top 10 URL 88.4% clicks** (exponent maine chuna; asli traffic alag).`,
    `**Storage (andaza):** 10 crore URL x ~500 byte = **~50 GB**, ek DB/KV me aa jaata; sharding baad ki baat.`,
    `**Nahi chalaya:** distributed ID generator, DB (Postgres/Cassandra) par store, CDN, expiry/TTL, abuse/spam rokna, multi-region. **Verify karo.**`,
    `**Galtiyan:** (1) **Custom alias check-then-set (race).** (2) **Har click par seedha DB write.** (3) **301 laga kar analytics bhool jaana.** (4) **Sab kuch ek hi jagah (SPOF).** (5) **Synthetic ms ko asli maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python+Redis, localhost, synthetic): base62 roundtrip 200,000 ids -> 0 mismatches
# 62^6 = 56,800,235,584 ; 62^7 = ~3.52e12 ; counter 1e9 -> 6 chars
# Redis SET pipelined 92,833/s ; GET p50 65 us p99 110 us ; 50 threads same alias: check-then-set winners 3, SETNX winners 1
ALPHA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def b62(n):
    s = ''
    while n: n, r = divmod(n, 62); s = ALPHA[r] + s
    return s or '0'
# custom alias: SET alias url NX`, note:NOTE},
  mistakes:[
    `**Custom alias check-then-set.** 50 threads me 3 ne alias jeeta; SETNX se 1.`,
    `**Har click par seedha DB write.** Peak par DB bottleneck; queue me daalo.`],
  quiz:[
    {q:`6 char base62 me kitne code?`, a:`**62^6, yaani lagbhag 56.8 arab.**`},
    {q:`Alias race kaise roke?`, a:`**Atomic SETNX (agar nahi hai tabhi daalo).**`}],
  recap:`Requirement, index card analogy, code ke tareeke, base62 check, code ki jagah, store, 301/302, alias race, analytics, storage, nahi chalaya, galtiyan.`,
  can:[`URL shortener ka basic design bata sakte ho.`, `Alias race aur uska hal samjha sakte ho.`]},

{ i:1, icon:'hash', title:'URL Shortener — decisions: base62 encoding vs MD5, storage: KV store, scale: CDN',
  hook:`Teen faisle: code kaise (base62 counter ya md5 ka hissa), store kya (KV), scale kaise (cache/CDN). Asli test: **md5 ko base62 karke pehle 7 char lene par 10 lakh alag URL me 3 collision, 30 lakh me 11** (seedhe birthday ganit ka andaza ~0.14 aur ~1.3, isliye **mere naap andaze se zyada**; wajah mera anumaan: base62 ka pehla char uniform nahi, verify nahi kiya). **Counter wale code 10 lakh me sab alag (10 lakh/10 lakh).** Redis **GET p50 65 us.**`,
  points:[
    `**Faisla 1: md5 ka hissa.** Fayda: same URL ko same code (dedupe asaan), counter nahi chahiye. Nuksaan: **collision** hota; lena padta ki collision par kya karein (naya salt, dobara try).`,
    `**md5 (asli, pehle 7 base62 char):** **1 lakh URL: 0 collision; 10 lakh: 3; 30 lakh: 11.** Birthday ganit (N^2/2/62^7) ka andaza: 10 lakh par ~0.14, 30 lakh par ~1.3. **Naapa hua andaze se zyada.**`,
    `**Zyada kyu (mera anumaan, verify nahi kiya):** md5 ke bade number ko base62 karne par **pehla char uniform nahi hota**, isliye asli space chhota ho jaata. Yaani seedha formula bharose layak nahi; naapna padta.`,
    `**Faisla 2: counter base62.** Har naye URL ko ek badhta number, base62 me. **Asli: 10 lakh ids ke 10 lakh alag code (collision 0 by construction).** Sirf ek zimmedari: **number kahan se, bina doosre server se takraye.**`,
    `**Distributed counter (maine nahi chalaya):** har server ko number ki **range** baantna (jaise 1-1000) ya alag ID service. Ye mera design suggestion hai; **verify aur test baaki.**`,
    `**Predictable code ka nuksaan:** counter se code anumaan ho sakta (agla code guess). Zaroorat ho to ID ko shuffle/permute karo (theory, nahi chalaya).`,
    `**Store: KV.** Kaam bas "code se URL" (get/put): KV store ya Redis jaisa. **Asli: 2 lakh SET 92,833/s pipelined; GET p50 65 us.** Join/range ki zaroorat nahi.`,
    `**Persistence:** sirf Redis RAM me kaafi nahi; durable DB/KV peeche chahiye. Maine Redis ko durable nahi napa (`+'`--save ""`'.replace(/`/g,'')+` wale mode me chalaya).`,
    `**Cache aur CDN (theory, NAHI chalaya):** popular codes ko cache/CDN edge par rakho taaki origin tak na aaye. Kitna fayda = traffic ke heavy-tail par nirbhar; mera toy me top 10 URL 88.4% clicks (exponent maine chuna).`,
    `**Redirect ka kharcha:** ek lookup + ek HTTP response. Isliye cache me aksar sab; DB tak bahut kam.`,
    `**Nahi chalaya:** DB sharding, CDN, replication, multi-region, expiry. Mere numbers ek machine ke localhost par.`,
    `**Galtiyan:** (1) **Hash-truncate me collision ka rasta na rakhna.** (2) **Formula par bharosa bina naape (mera 3 vs 0.14).** (3) **Counter ko ek server par rakhna (SPOF/bottleneck).** (4) **Predictable code se private link khulna.** (5) **Cache/CDN ko bina naape fayda maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python, synthetic URLs): md5 -> base62 -> first 7 chars
# 100k URLs: 0 collisions | 1M: 3 | 3M: 11  (birthday estimate ~0.14 and ~1.3: measured higher, cause not verified)
# counter ids 1,000,000 -> 1,000,000 distinct codes ; Redis GET p50 65 us
import hashlib
def h7(url): return b62(int(hashlib.md5(url.encode()).hexdigest(), 16))[:7]
# on collision: retry with url + salt (not benchmarked)`, note:NOTE},
  mistakes:[
    `**Hash-truncate par collision ka plan na hona.** Mere naap me 10 lakh par 3 collision.`,
    `**Counter ko ek server par rakhna.** Bottleneck aur SPOF; range baantna behtar (theory).`],
  quiz:[
    {q:`md5-truncate vs counter?`, a:`**md5: same URL same code par collision; counter: collision nahi par number baantna padta.**`},
    {q:`Store kaisa?`, a:`**KV store: kaam sirf code se URL ka get/put.**`}],
  recap:`md5 faisla, asli collision, zyada kyu, counter, distributed counter, predictable, store KV, persistence, cache-CDN, redirect, nahi chalaya, galtiyan.`,
  can:[`Base62 counter aur md5-truncate ka farq bata sakte ho.`, `Collision ka plan samjha sakte ho.`]},

{ i:2, icon:'clock', title:'Design Rate Limiter — algorithms: token bucket, leaky bucket, fixed window, sliding window',
  hook:`Rate limiter "itne se zyada requests nahi" lagata. Paanch tareeke, mere asli naap (limit 100/min). **Boundary burst (59-60 s me 100 aur 60-61 s me 100): fixed window ne 200 jaane diye, sliding log 100, sliding counter 102, token bucket 103, leaky bucket 103.** **Random bursts me kisi bhi 60 s ke window me sabse zyada accepted: sliding log 100, sliding counter 111, fixed window 135.** Mera leaky bucket "meter" version hai (token bucket jaisa), queue wala shaping version nahi.`,
  points:[
    `**Analogy:** metro ka **token/gate**: har minute itne hi log. Kaun si ginti-vidhi: har minute ki parchi (fixed), pichhle 60 s ka register (sliding), ya jama hota hua token (bucket).`,
    `**Fixed window:** har minute ka counter 0 se shuru. Saral. Kharabi: **window ki seema par double** (neeche asli naap).`,
    `**Sliding log:** har request ka samay yaad rakho; pichhle 60 s ginke. Sahi par memory zyada.`,
    `**Sliding window counter:** pichhle window ka counter x (bacha hua hissa) + abhi ka counter. Kam memory, **andaza** (exact nahi).`,
    `**Token bucket:** bucket me max 100 token, rate se bharte; har request ek token. **Burst ki chhoot** deta (bucket full ho to ek saath 100).`,
    `**Leaky bucket:** request queue me aati, ek tay raftaar se nikalti. Mera version "meter" (level bhare, tay raftaar se ghate) jisme parinaam token bucket jaisa; **asli queue-shaping maine nahi banaya.**`,
    `**Boundary burst (asli, mera code, limit 100/min):** 59-60 s me 100 aur 60-61 s me 100: **fixed 200, sliding log 100, sliding counter 102, token 103, leaky 103.** Fixed window ne 2 second me limit se **double** jaane diya.`,
    `**Steady 2 req/s, 600 s (limit 1000 per 10 min):** fixed, log, counter teeno **1000**; token aur leaky **1099** (bucket shuru me bhara tha: 100 ka extra burst).`,
    `**Random bursts (20 trials):** kisi bhi 60 s window me sabse zyada accepted: **sliding log 100 (limit tak), sliding counter 111, fixed window 135.** Counter ka "andaza" ~11% upar gaya; fixed 35%.`,
    `**Kab kaun:** exact chahiye to sliding log (memory dekho); saste me sliding counter; burst allow ho to token bucket; samaan raftaar chahiye to leaky; sabse saral fixed.`,
    `**Seema:** simulation mera code, ek hi user ka traffic; kai servers me ginti baant-ni ho to page 4 (Redis). Asli network/clock skew nahi.`,
    `**Galtiyan:** (1) **Fixed window ki boundary par double ko anadekha.** (2) **Token bucket ka initial burst bhool jaana.** (3) **Sliding log ki memory na ginna.** (4) **Sliding counter ko exact maan lena.** (5) **Meri leaky "meter" ko asli shaping samajhna.**`
  ],
  code:{demo:false, src:`# My own Python code, limit 100/min, deterministic time
# boundary burst (100 req in 59-60 s, 100 in 60-61 s): fixed 200 | sliding log 100 | sliding counter 102 | token bucket 103 | leaky(meter) 103
# steady 2 req/s for 600 s: fixed/log/counter 1000, token/leaky 1099
# random bursts, max accepted in any 60 s window: sliding log 100 | sliding counter 111 | fixed window 135
est = prev_count * (1 - frac_into_window) + cur_count   # sliding window counter
allowed = est < LIMIT`, note:NOTE},
  mistakes:[
    `**Fixed window ki seema par double.** Mere naap me 2 second me 200.`,
    `**Sliding counter ko exact samajhna.** Mere naap me 100 ke limit par 111 tak gaya.`],
  quiz:[
    {q:`Fixed window ki kharabi?`, a:`**Window ki seema par do window ke burst jud kar limit se double.**`},
    {q:`Token bucket kya deta?`, a:`**Bucket ki chhoot tak burst, par lambe samay me tay rate.**`}],
  recap:`Metro analogy, fixed, log, counter, token, leaky, boundary, steady, random, kab kaun, seema, galtiyan.`,
  can:[`Paanch rate limit algorithm ka farq bata sakte ho.`, `Boundary burst ka asar samjha sakte ho.`]},

{ i:3, icon:'zap', title:'Rate Limiter — Redis for sliding window counter, header response (X-RateLimit-*)',
  hook:`Kai servers par rate limit ki ginti ek jagah (Redis) me. Asli test: **400 concurrent requests, limit 100: GET-then-SET ne 400 jaane diye (galat), atomic INCR ne 100.** **Lua script (INCR + EXPIRE) 13,478 checks/s; sorted-set sliding log pipelined 10,083 checks/s, 100 entries par ~496 byte per key.** Response headers (X-RateLimit-Limit/Remaining/Reset, 429 + Retry-After) ka **maine live server nahi chalaya**, ye docs/convention ki baat hai.`,
  points:[
    `**Kyu Redis:** kai app servers ek hi user ko dekhte; ginti sabke liye ek hi jagah chahiye. Redis tez aur atomic commands deta.`,
    `**Race (asli):** 400 threads ek saath, limit 100. **GET phir SET: 400 jaane diye.** **Atomic INCR: exactly 100.** "Padho phir likho" kai servers me tootta.`,
    `**Fixed window Redis me:** INCR key; pehli baar EXPIRE. **Lua script se dono ek saath: 13,478 checks/s** (Python client, ek connection, localhost). Script me ek raste me atomic.`,
    `**Sliding log Redis me (sorted set):** zremrangebyscore (purane hatao), zadd, zcard. **Pipelined chaar commands: 10,083 checks/s; 100 entries par ~496 byte per key** (memory zyada).`,
    `**Sliding window counter Redis me:** do counters (pichhla, abhi ka) aur ek ginti. Memory kam, andaza; mera naap page 3 me (limit 100 par 111 tak).`,
    `**Kharcha:** har request par Redis call (extra hop). Bahut tez traffic par local cache/approximate ginti (theory, nahi chalaya).`,
    `**Redis ruk jaye to:** fail-open (sab jaane do) ya fail-closed (sab roko)? Business faisla. **Maine Redis failure test nahi kiya.**`,
    `**Response headers (convention, verify karo):** X-RateLimit-Limit (limit), X-RateLimit-Remaining (bacha), X-RateLimit-Reset (kab reset); limit par **HTTP 429** aur Retry-After. Standard badal raha (IETF draft), isliye docs dekho.`,
    `**Client ke liye:** Retry-After ka sammaan karo, backoff + jitter se retry. Server ko bhi limit ke upar bhi bhari bheed ke liye gateway-level bachaav chahiye (pichhla chapter).`,
    `**Kiske naam par:** IP (NAT ke peeche sab ek), API key, user id. Ek hi chunav sab par theek nahi.`,
    `**Nahi chalaya:** header wala asli HTTP server, kai Redis node/cluster, Redis failure, clock skew, local approximate limiter, distributed token bucket. **Verify karo.**`,
    `**Galtiyan:** (1) **GET-then-SET (race).** (2) **INCR aur EXPIRE alag-alag (key bina expiry rah sakti).** (3) **Redis down par behaviour tay na karna.** (4) **Sirf IP par limit (NAT).** (5) **Header/429 ke bina limit (client ko pata hi nahi).**`
  ],
  code:{demo:false, src:`# Real: Redis 7.0.15, Python client, localhost. 400 concurrent, limit 100: GET-then-SET allowed 400 | atomic INCR allowed 100
# Lua INCR+EXPIRE 13,478 checks/s | sorted-set sliding log (pipelined) 10,083 checks/s, 496 bytes/key at 100 entries
# response headers NOT exercised live (convention; verify): X-RateLimit-Limit / Remaining / Reset, HTTP 429 + Retry-After
local c = redis.call('INCR', KEYS[1])
if c == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
return c`, note:NOTE},
  mistakes:[
    `**GET phir SET se ginti.** 400 concurrent requests me 400 nikle, limit 100 thi.`,
    `**INCR aur EXPIRE alag.** Beech me crash to key kabhi expire nahi hoti; Lua se saath karo.`],
  quiz:[
    {q:`Atomic INCR kyu?`, a:`**Kai servers ek saath ginne par bhi sahi ginti; GET-then-SET me race.**`},
    {q:`Limit par kya bhejte?`, a:`**HTTP 429 (aur Retry-After), saath me rate limit headers (convention).**`}],
  recap:`Kyu Redis, race, fixed Redis, sliding log Redis, sliding counter, kharcha, Redis down, headers, client, kiske naam, nahi chalaya, galtiyan.`,
  can:[`Redis me rate limiter banane ka tareeka bata sakte ho.`, `Race condition aur atomic ka matlab samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
