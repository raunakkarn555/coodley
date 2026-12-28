// Stage 5.1 · Chapter c5-1-2 Caching Deep Dive · topics 4-7
const NOTE = 'Redis 7.0.15 aur SQLite asli, is sandbox par (2-core VM, localhost) chale; eviction ke hit-ratio mere Python simulation (Zipf traffic) se, aur Redis ke asli numbers 3 MB maxmemory par. Memcached, Redis Cluster, asli CDN (Cloudflare/CloudFront) nahi chalaye. "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'move', title:'Read-through — cache loads from DB on miss automatically',
  hook:`**Read-through:** app sirf cache se maangta; **miss par cache khud DB se load karke deta** (loader cache layer ya library me). Cache-aside se farak: **kaun load karta.** Asli run (Redis + SQLite): **loader wrapper + likhne par invalidate; 5000 mixed reads me direct DB se 0 mismatch.** Yaani sahi chalta, par stale/race ki wahi baatein.`,
  points:[
    `**Idea:** **app ke liye cache hi "data source"; miss par cache ke andar ka loader DB se laata aur rakhta.**`,
    `**Cache-aside se farak:** **cache-aside me app if-else likhta; read-through me wo logic cache layer me, app saaf.**`,
    `**Fayda:** **app ka code chhota, load karne ka logic ek jagah (sab services me ek jaisa).**`,
    `**Nuksaan:** **cache layer ko DB ka jaankar hona padta; sab cache products me built-in nahi.** Meri jaankari; "verify karo" apne cache ke liye.`,
    `**Asli jaanch:** **chhota wrapper (get: cache me nahi to DB se load aur set), likhne par DB update + cache delete.**`,
    `**Natija (asli):** **5000 mixed reads (20% writes) me direct DB se 0 mismatch.**`,
    `**Wahi stale ki baat:** **bina invalidate ya TTL ke read-through bhi purana de sakta (cache-aside jaisa).**`,
    `**Cold miss aur herd:** **ek hi key par kai miss to kai load; wrapper me single-flight chahiye (herd page par asli numbers).**`,
    `**Kab:** **bahut jagah same load logic ho, ya framework/library ye de.** Meri soch.`,
    `**Write-through se jodi:** **read-through + write-through saath: cache hi pura raasta (sirf cache se baat).**`,
    `**Galtiyan:** (1) **Read-through ko stale se mukt maan lena.** (2) **Loader me DB error ko cache kar dena.** (3) **Ek key par kai loaders.** (4) **Null/not-found ko cache na karna (baar-baar DB).** (5) **Product ka asli behaviour bina padhe maan lena.** (6) **Wrapper ko test kiye bina bharosa.**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + SQLite: read-through wrapper + invalidate-on-write, 5000 mixed ops vs direct DB: 0 mismatch
class ReadThrough:
    def get(self, i):
        v = r.get(f"u:{i}")
        if v is None:
            v = db_get(i)            # loader cache layer me
            r.set(f"u:{i}", v, ex=300)
        return v`, note:NOTE},
  mistakes:[
    `**Read-through ko stale se mukt maan lena.** Likhne par invalidate ya TTL phir bhi chahiye.`,
    `**Loader ke DB error ko cache kar dena.** Galat value ya error chipak jaata.`],
  quiz:[
    {q:`Read-through me kaun load karta?`, a:`**Cache layer khud.**`},
    {q:`Cache-aside se farak?`, a:`**Cache-aside me app load karta, read-through me cache.**`}],
  recap:`Idea, farak, fayda, nuksaan, jaanch, natija, stale, herd, kab, jodi, galtiyan.`,
  can:[`Read-through aur cache-aside ka farak bata sakte ho.`, `Uska nuksaan jante ho.`]},

{ i:5, icon:'filter', title:'Cache eviction — LRU (most common), LFU, FIFO, TTL-based',
  hook:`Cache chhota hai, data bada; **jagah bharne par kise nikaalo?** **LRU:** sabse purane use ko. **LFU:** sabse kam use hone wale ko. **FIFO:** sabse pehle aaye ko. **TTL:** samay ke baad apne aap (ye expiry hai, eviction nahi). Mera simulation (20,000 keys, Zipf 1.0, 150,000 requests): **cache 5% par LRU 61.3%, FIFO 56.9%, random 56.9%; LFU (pehle 50k) 66.3% vs LRU 61.0%.** Asli Redis 3 MB par: **LRU 76.4%, LFU 77.7%, random 74.0%; noeviction me 9685 write error.**`,
  points:[
    `**LRU (Least Recently Used):** **jo sabse der se use hua use nikalo.** Sabse aam; "haal ka use" ko bhavishya ka sanket maanta.`,
    `**LFU (Least Frequently Used):** **jisne sabse kam use pai use nikalo.** Lambe samay ke popular ko bachata.`,
    `**FIFO:** **jo pehle aaya wo pehle gaya.** Use ki parwah nahi.`,
    `**TTL:** **entry apni umra ke baad hat jaati.** Ye bahar jane ka tareeka hai, jagah bharne par chunna nahi.`,
    `**Simulation (Zipf 1.0, 20,000 keys, 150,000 requests):** **5% size par LRU 61.3%, FIFO 56.9%, random 56.9%; 10% size par LRU 69.3%, FIFO 65.3%.**`,
    `**LFU vs LRU (pehle 50,000 requests):** **5% par LFU 66.3% vs LRU 61.0%; 1% par 52.7% vs 43.0%.** Is traffic par LFU aage.`,
    `**Traffic ka asar:** **Zipf 0.8 (halka jhukaav) par 5% LRU 34.5%; Zipf 1.2 (tez jhukaav) par 83.3%.**`,
    `**Scan ka test (simulation):** **hit 96.7% se shuru; 20,000 naye keys ek baar padhne (scan) ke baad LRU aur FIFO 84.5%, LFU 99.7%.** Ek baar ka scan LRU ko bigaad deta.`,
    `**LFU ki kamzori (maine napi nahi):** **purana popular chip kar rehta, naya kam-popular aa nahi paata (aging chahiye).** Meri jaankari; "verify karo".`,
    `**Asli Redis 7.0.15 (maxmemory 3 MB, 60,000 requests, 400 byte values):** **allkeys-lru hit 76.4% (10,025 evicted), allkeys-lfu 77.7% (9,211), allkeys-random 74.0% (11,468), noeviction 76.9% par 9,685 writes OOM error se mana.**`,
    `**Galtiyan:** (1) **Eviction aur TTL ko ek samajhna.** (2) **Redis ke LRU ko exact maan lena (wo sample se nikalta; verify karo).** (3) **Ek hi traffic par poora faisla.** (4) **Scan wale kaam ko cache se na bachana.** (5) **maxmemory aur policy na lagana.** (6) **Simulation ko asli traffic ka natija batana.**`
  ],
  code:{demo:false, src:`# Mera simulation (Python, Zipf 1.0, 20000 keys, 150000 reqs): cache 5% -> LRU 61.3 | FIFO 56.9 | random 56.9 ; LFU (first 50k) 66.3 vs LRU 61.0
# scan test: hit 96.7% -> after 20000-key scan: LRU 84.5, FIFO 84.5, LFU 99.7
# Asli Redis 7.0.15, maxmemory 3mb: allkeys-lru 76.4% | allkeys-lfu 77.7% | allkeys-random 74.0% | noeviction: 9685 OOM write errors
config set maxmemory 3mb
config set maxmemory-policy allkeys-lru`, note:NOTE},
  mistakes:[
    `**Eviction aur TTL ko ek samajhna.** TTL samay se hatata; eviction jagah bharne par.`,
    `**Ek hi traffic par LRU/LFU ka faisla.** Mere scan test me LFU 99.7% par LRU 84.5%, par aur traffic par ulta ho sakta.`],
  quiz:[
    {q:`LRU kise nikalta?`, a:`**Jo sabse der se use hua.**`},
    {q:`Ek baar ka bada scan kise bigaadta?`, a:`**LRU aur FIFO ko (mere test me 84.5%).**`}],
  recap:`LRU, LFU, FIFO, TTL, simulation, LFU vs LRU, traffic, scan, LFU kamzori, Redis asli, galtiyan.`,
  can:[`Chaar tareeke bata sakte ho.`, `Policy traffic dekhkar chun sakte ho.`]},

{ i:6, icon:'rotate', title:'Cache invalidation — the hard problem — TTL, event-based, cache tags',
  hook:`"Computer science me do mushkil cheezein: naming aur cache invalidation" (mashhoor mazaak). Teen tareeke: **TTL (samay ke baad)**, **event-based (data badle to turant hatao)**, **tags (ek tag se kai keys ek saath).** Mera simulation (data ~30 s me ek baar badalta, read ~1 s me): **TTL 1 s par stale 0.8%, 5 s par 6.8%, 30 s par 34.7%, 300 s par 90.7%.** Asli Redis tags: **10,000 pages ek tag se: tag se invalidate 8 ms (sets padhna) + 44 ms (delete).**`,
  points:[
    `**TTL:** **entry kuch samay baad apne aap hat jaati.** Aasan; us beech purana dikh sakta.`,
    `**TTL ka asar (simulation):** **data ~30 s me ek baar badalta, read ~1 s me: TTL 1 s par 0.8% stale, 5 s par 6.8%, 30 s par 34.7%, 300 s par 90.7%.**`,
    `**TTL ka dilemma:** **chhota TTL = kam stale par DB par zyada hits; bada = ulta.**`,
    `**Event-based:** **data badalte hi cache ka key hata do (ya naya daalo).** Stale lagbhag 0 (asli cache-aside run: delete-on-write par 0).`,
    `**Event-based ki mushkil:** **kaun si keys is data par nirbhar? kai keys (list, page, search) ek data se bani ho sakti.**`,
    `**Cache tags:** **har cache key ko tag do (jaise product:42); tag ka set rakho; tag badalte hi uski saari keys hata do.**`,
    `**Asli (Redis sets):** **10,000 pages cache karke ek tag-set me jodne me 134 ms; tag se invalidate: members padhna 8 ms + delete 44 ms; baad me 0 keys bachi.**`,
    `**Race wapas:** **purana padha hua value delete ke baad cache me ja sakta (pichhla page ka asli run); TTL jaal bachata.**`,
    `**Praktikal mel:** **event-based + TTL jaal (dono).** Meri salah; asli system me sawal par nirbhar.`,
    `**Distributed cache me:** **kai app servers apne local cache rakhte ho to invalidate sab tak pahunchana (pub/sub).** Maine nahi napa; "verify karo".`,
    `**Galtiyan:** (1) **Sirf TTL par bharosa jab turant sahi chahiye.** (2) **Sirf event par bharosa, TTL ke bina.** (3) **Nirbhar keys ko na hatana.** (4) **Tag set ko khud bada hone dena.** (5) **Local aur shared cache ko alag-alag na hatana.** (6) **Simulation ko asli traffic ka natija batana.**`
  ],
  code:{demo:false, src:`# Mera simulation (Python): TTL staleness, update ~every 30 s, read ~every 1 s: TTL 1s 0.8% | 5s 6.8% | 30s 34.7% | 300s 90.7%
# Asli Redis 7.0.15: 10000 pages + tag set 134 ms ; invalidate by tag: smembers 8 ms + delete 44 ms
pipe.set(f"page:{i}", html); pipe.sadd("tag:product:42", f"page:{i}")
for k in r.smembers("tag:product:42"): pipe.delete(k)
pipe.delete("tag:product:42")`, note:NOTE},
  mistakes:[
    `**Sirf TTL par bharosa jab turant sahi chahiye.** 30 s TTL par 34.7% stale (mere simulation me).`,
    `**Nirbhar keys na hatana.** Ek data par kai pages/lists bani hoti.`],
  quiz:[
    {q:`Cache tags ka kaam?`, a:`**Ek tag se juri saari keys ek saath hatana.**`},
    {q:`TTL ka dilemma?`, a:`**Chhota: DB par bojh; bada: purana data.**`}],
  recap:`TTL, TTL asar, dilemma, event-based, mushkil, tags, Redis asli, race, mel, distributed, galtiyan.`,
  can:[`Teen invalidation tareeke bata sakte ho.`, `TTL ke trade-off ko samjha sakte ho.`]},

{ i:7, icon:'globe', title:'CDN — Cloudflare, CloudFront — edge caching for static assets and API responses',
  hook:`**CDN (Content Delivery Network):** duniya bhar ke "edge" servers par aapki files/responses ki copy, taaki user ke paas wale server se mile. Jaise **Amul ka warehouse har sheher me, Gujarat se nahi mangwana.** Maine **asli CDN (Cloudflare/CloudFront) nahi chalaya**, kyunki sandbox me internet nahi. Asli mera chhota local run: **origin par ETag + Cache-Control max-age=60; pehli request 200 aur 50,000 byte (8.8 ms); revalidate (If-None-Match) par 304 aur 0 byte body (0.7 ms).**`,
  points:[
    `**Idea:** **edge server aapke origin ki copy rakhta; user ko paas ka edge jawab deta (kam doori, kam origin load).**`,
    `**Kya cache hota:** **static files (image, JS, CSS) sabse aasan; kuch API responses bhi (jo sabke liye ek jaise).**`,
    `**Cache-Control header:** **origin batata kitni der cache kare (jaise max-age=60).** Mera local origin ne max-age=60 bheja.`,
    `**ETag aur revalidation (asli, local):** **pehli GET: 200, 50,000 byte body, 8.8 ms. Ab "If-None-Match: ETag" ke saath: 304, 0 byte body, 0.7 ms.**`,
    `**Seekh:** **revalidation me body nahi, sirf pooch-tach; bandwidth bachti.**`,
    `**Cache key:** **edge kis cheez par "wahi request" maanta (URL, query, kuch headers).** Galat key = galat user ko galat jawab.`,
    `**Vary aur personal data:** **user-specific response (login ke baad) ko public cache me mat daalo (Cache-Control private).**`,
    `**Purge/invalidate:** **origin me badla to edge ki purani copy hatao (purge) ya file ke naam me version daalo (app.v123.js).** Versioned naam sabse bharosemand tareeka (meri salah).`,
    `**Origin load ka hisaab:** **edge hit 95% to origin tak 5% requests.** Ye formula hai; asli CDN par maine napa nahi.`,
    `**Cloudflare/CloudFront ke asli features, limits aur daam:** **maine nahi chalaye; "verify karo" unke docs me.**`,
    `**Galtiyan:** (1) **Personal response ko public cache me daalna.** (2) **Versioned naam ke bina lamba max-age.** (3) **Cache key me zaroori query ya header bhoolna.** (4) **Purge ko turant maan lena.** (5) **Bina napey CDN ka fayda maan lena.** (6) **Local test ko asli CDN ka natija batana.**`
  ],
  code:{demo:false, src:`# Mera chhota local origin (Python http.server): asli CDN nahi chalaya
# GET /a            -> 200, 50000 bytes, ETag, Cache-Control: max-age=60  (8.8 ms)
# GET /a  If-None-Match: <ETag> -> 304, body 0 bytes (0.7 ms)
Cache-Control: public, max-age=31536000, immutable      # versioned file: app.v123.js
Cache-Control: private, no-store                       # user-specific response`, note:NOTE},
  mistakes:[
    `**Personal response ko public cache me daalna.** Doosre user ko pehle ka data dikh sakta.`,
    `**Versioned naam ke bina lamba max-age.** Badalne par purani file atak jaati.`],
  quiz:[
    {q:`304 ka matlab?`, a:`**Badla nahi; purani copy chalao (body nahi bheji).**`},
    {q:`Static file ko kaise taaza rakhein?`, a:`**Naam me version (app.v123.js).**`}],
  recap:`Idea, kya cache, Cache-Control, ETag asli, seekh, cache key, private, purge, hisaab, asli CDN nahi, galtiyan.`,
  can:[`CDN ka kaam bata sakte ho.`, `ETag/304 ka asar samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
