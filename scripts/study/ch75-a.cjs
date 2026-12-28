// Stage 5.1 · Chapter c5-1-2 Caching Deep Dive · topics 0-3
const NOTE = 'Redis 7.0.15 aur SQLite asli, is sandbox par (2-core VM, localhost) chale; Zipf traffic aur "DB 2 ms / 10 ms door" ki maanyata meri banayi hui hai. Memcached, Redis Cluster, asli CDN (Cloudflare/CloudFront) nahi chalaye. ms/us aapki machine par alag aayenge; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'zap', title:'Why cache — reduce latency, reduce DB load, increase throughput',
  hook:`**Cache** matlab baar-baar maange jaane wale jawab ko tez, paas wali jagah rakhna. Jaise **chai wala roz ka mashhoor order pehle se tayyar rakhe.** Fayda: **latency kam, database ka bojh kam, throughput zyada.** Par **hamesha nahi:** asli run me **embedded SQLite ka point read p50 2.5 us**, **Redis GET (localhost TCP) p50 66.8 us**, yaani akele laptop par Redis dheema! Cache tab jeete jab **DB door ya bhaari** ho. Mera hisaab: **DB 2 ms door, hit 90% par average 267 us, DB load 10%.**`,
  points:[
    `**Latency kam:** **jawab paas ki RAM se, DB tak ka safar nahi.**`,
    `**DB load kam:** **hit 90% to DB tak sirf 10% requests.** Hit ratio hi sab kuch.`,
    `**Throughput zyada:** **asli (redis-benchmark, 50 clients, localhost): SET 1,17,508/s, GET 1,07,758/s; pipeline 16 par SET 14,70,588/s, GET 15,50,387/s.**`,
    `**Asli chetavni (mera run):** **SQLite (file, embedded, page cache garam) point read p50 2.5 us, p99 7.4 us; Redis GET p50 66.8 us, p99 108.8 us.** Local DB se cache dheema nikla (network hop).`,
    `**Seekh:** **cache tab fayda de jab DB alag machine par, bhaari query, ya zyada load me ho.** Bina napey cache mat lagao.`,
    `**Average latency ka formula:** **avg = hit x c + (1 - hit) x (c + d); c = cache latency, d = DB latency.**`,
    `**Hisaab (c = 66.8 us, DB 2 ms maani hui):** **hit 50% par 1067 us; 80% par 467; 90% par 267; 99% par 87 us.**`,
    `**Hisaab (DB 10 ms maani hui):** **50% par 5067 us; 80% par 2067; 90% par 1067; 99% par 167 us.**`,
    `**Hit ratio kya decide karta:** **traffic ka jhukaav (kuch keys bahut popular) aur cache ka size.** Zipf traffic par LRU: 5% size par 61.3%, 10% par 69.3% (mera simulation).`,
    `**Nuksaan:** **stale data, nayi jatilata (invalidation), aur cache gira to DB par achanak bojh.** Agle pages par.`,
    `**Galtiyan:** (1) **Bina napey cache lagana.** (2) **Hit ratio napna bhoolna.** (3) **Local DB se cache ko tez maan lena.** (4) **Maani hui DB latency ko asli batana.** (5) **Stale data ke nuksaan ko anadekha karna.** (6) **Cache ko hi database samajhna (uda ja sakta hai).**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + SQLite, localhost, redis-py (is sandbox par)
# sqlite point read p50 2.5 us / p99 7.4 us ; redis GET p50 66.8 us / p99 108.8 us
# redis-benchmark (50 clients): SET 117,508/s GET 107,758/s ; with pipeline 16: SET 1,470,588/s GET 1,550,387/s
# model: avg = hit*c + (1-hit)*(c+d), c = 66.8 us ; DB d = 2 ms (maani hui): hit 90% -> 267 us, DB load 10%
v = cache.get(key)
if v is None:
    v = db.query(key); cache.set(key, v)`, note:NOTE},
  mistakes:[
    `**Bina napey cache lagana.** Mere run me local SQLite (2.5 us) Redis (66.8 us) se tez nikla.`,
    `**Hit ratio na napna.** Cache ka faayda isi se hai: 90% par DB load 10%.`],
  quiz:[
    {q:`Cache kab nahi jeetta?`, a:`**Jab DB khud paas aur tez ho (network hop mehnga).**`},
    {q:`Average latency ka formula?`, a:`**hit x c + (1 - hit) x (c + d).**`}],
  recap:`Latency, DB load, throughput, chetavni, seekh, formula, hisaab 2 ms, hisaab 10 ms, hit ratio, nuksaan, galtiyan.`,
  can:[`Cache ke teen fayde bata sakte ho.`, `Kab cache bekaar hai samjha sakte ho.`]},

{ i:1, icon:'search', title:'Cache-aside (lazy loading) — app checks cache, miss loads DB, writes to cache',
  hook:`**Cache-aside:** app khud sambhalta: pehle cache dekho; miss ho to DB se padho aur cache me daalo. Likhte samay DB badlo aur cache ka purana entry hatao (invalidate). Asli run (Redis + SQLite): **invalidate na karne par 17,981 reads me 16,055 stale (89.3%)**; **delete-on-write par 17,991 me 0**; par **ek race me cache me purani value rah gayi: cache user7|1, DB user7|2.**`,
  points:[
    `**Padhna:** **cache me dekho; mila to wapas; nahi to DB se lo, cache me rakho, wapas do.**`,
    `**Likhna:** **DB me likho, phir cache ka key hata do (delete); agle read par naya load.**`,
    `**Kyun "lazy":** **cache tabhi bharta jab koi maange.** Jo nahi maanga wo cache me nahi.`,
    `**Fayda:** **seedha, cache gira to bhi app chalta (DB se)**, aur sirf maange hue data se cache bharta.`,
    `**Stale ka asar (asli):** **200 keys, 10% writes; DB badalne par cache na hataya: 17,981 reads me 16,055 (89.3%) purane.**`,
    `**Delete-on-write (asli):** **wahi load, 17,991 reads me 0 stale.**`,
    `**Race (asli, jaanboojhkar banaya kram):** **reader ne DB se purani value (1) padhi; writer ne DB 2 kiya aur cache delete kiya; ab reader ne purani (1) cache me rakh di.** Natija cache user7|1, DB user7|2.`,
    `**Race ka ilaaj:** **TTL (purani value kuch der me hat jaye), ya version/lock ke saath set.** Poora ilaaj mushkil; TTL surakshit jaal.`,
    `**Pehla miss mehnga:** **cold key par DB tak jana padta.** Warming page par.`,
    `**TTL kitna:** **chhota TTL = kam stale par DB par zyada hits; bada TTL ulta.** Asli staleness numbers invalidation page par.`,
    `**Galtiyan:** (1) **Likhne par cache na hatana.** (2) **Cache pehle badalna, DB baad me (kram ulta).** (3) **TTL bilkul na rakhna.** (4) **Race ko anadekha karna.** (5) **Har read par DB bhi (cache ka matlab hi gaya).** (6) **Cache gira to DB par bojh ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + SQLite. no-invalidate: stale 16055/17981 (89.3%) ; delete-on-write: 0/17991
# race: reader reads DB(old) -> writer updates DB + deletes cache -> reader sets cache(old)  => cache 'user7|1', db 'user7|2'
def read(i):
    v = r.get(f"u:{i}")
    if v is None:
        v = db_get(i); r.set(f"u:{i}", v, ex=300)      # TTL = surakshit jaal
    return v
def write(i, val):
    db_update(i, val); r.delete(f"u:{i}")`, note:NOTE},
  mistakes:[
    `**Likhne par cache na hatana.** Asli run me 89.3% reads purane.`,
    `**Race ko anadekha karna.** Delete ke baad bhi purani value cache me aa sakti; TTL ka jaal rakho.`],
  quiz:[
    {q:`Cache-aside me likhte samay?`, a:`**DB me likho, cache ka key hata do.**`},
    {q:`Race me kya hota?`, a:`**Purana padha hua value delete ke baad cache me chala jata.**`}],
  recap:`Padhna, likhna, lazy, fayda, stale asli, delete asli, race, ilaaj, pehla miss, galtiyan.`,
  can:[`Cache-aside likh sakte ho.`, `Race ka khatra bata sakte ho.`]},

{ i:2, icon:'lock', title:'Write-through — write to cache AND DB synchronously — no stale data',
  hook:`**Write-through:** likhte samay **cache aur DB dono me, ek saath (synchronously)**, tabhi write poora maana. Fayda: **cache me purana data nahi.** Kharcha: **har write do jagah, isliye dheema.** Asli run (3000 writes, Redis + SQLite): **sirf DB 241 ms (80 us/write); write-through 916 ms (305 us/write).** Seekh: write ka daam badhta, read ka fayda milta.`,
  points:[
    `**Idea:** **write aaya to cache aur DB dono badlo; dono ho jaye tab "ho gaya".**`,
    `**Fayda:** **cache hamesha DB jaisa; invalidation ki jhanjhat kam.** Read hit par naya data.`,
    `**Kharcha (asli):** **3000 writes: sirf DB 241 ms (80 us/write); write-through 916 ms (305 us/write).**`,
    `**Ye mera setup:** **local SQLite aur localhost Redis; asli me DB door ho to dono ka jod alag.**`,
    `**Kab theek:** **read zyada, write kam, aur data ko hamesha taaza chahiye.** Meri soch.`,
    `**Jo likha par kabhi padha nahi:** **cache me bekaar data (write-through har likhe ko cache me daalta).** TTL ya eviction se saaf.`,
    `**Atomicity ka sawal:** **cache ho gaya par DB fail? ya ulta?** Dono ek saath atomic nahi; DB pehle, cache baad, aur cache fail par retry/delete.`,
    `**Order:** **DB pehle likho (sach ka source), phir cache.** Cache fail ho to key hata do, taaki purana na bache.`,
    `**Cache-aside se farak:** **cache-aside me likhne par hata dete; write-through me naya value daalte.**`,
    `**Seekh:** **write-through consistency kharidta, write latency dekar.**`,
    `**Galtiyan:** (1) **Cache pehle, DB baad me likhna.** (2) **Cache likhna fail hone par chup rehna.** (3) **Write-through ko atomic maan lena.** (4) **Write-heavy load par bhi laga dena.** (5) **Naya value daalne se pehle TTL bhoolna.** (6) **Local numbers ko asli (door DB) par laga dena.**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + SQLite (WAL, synchronous=FULL), 3000 writes
# db-only: 241 ms (80 us/write) | write-through: 916 ms (305 us/write)
def write_through(i, val):
    db_update(i, val)            # pehle sach ka source
    r.set(f"u:{i}", val)         # phir cache ; fail ho to r.delete(...)`, note:NOTE},
  mistakes:[
    `**Cache pehle, DB baad me likhna.** DB fail hua to cache me jhootha data.`,
    `**Write-heavy load par bhi write-through.** Mere run me har write 80 se 305 us hua.`],
  quiz:[
    {q:`Write-through ka fayda?`, a:`**Cache me purana data nahi.**`},
    {q:`Kharcha?`, a:`**Har write do jagah, dheema (mere run me 80 se 305 us).**`}],
  recap:`Idea, fayda, kharcha, mera setup, kab theek, bekaar data, atomicity, order, farak, seekh, galtiyan.`,
  can:[`Write-through samjha sakte ho.`, `Uska daam bata sakte ho.`]},

{ i:3, icon:'clock2', title:'Write-behind (write-back) — write to cache, async write to DB — faster writes',
  hook:`**Write-behind:** write **pehle cache me**, DB me **baad me, alag se (async), aksar batch me.** Fayda: write jaldi ho, DB par kam bojh. **Khatra: cache gira to pending writes kho sakte hain.** Asli run (3000 writes): **DB 241 ms, write-behind (500 ke batch) 307 ms (102 us/write)**, yaani mere setup me **tez nahi nikla**, kyunki SQLite local aur tez hai aur Redis SET ka apna hop hai. Aur crash test: **1250 acked writes, flush har 500 par, crash par 250 kho gaye.**`,
  points:[
    `**Idea:** **write cache me likho aur turant "ho gaya" batao; DB me peeche se (queue ya batch me).**`,
    `**Kab kaam:** **DB bahut dheema ya door ho, aur ek hi key bar-bar badalti (batch me ek hi write).**`,
    `**Mera asli run:** **3000 writes: sirf DB 241 ms (80 us/write); write-behind 307 ms (102 us/write).** Is setup me DB itna tez tha ki fayda nahi mila.`,
    `**Seekh:** **write-behind ka fayda DB ke daam par nirbhar; bina napey maan mat lo.**`,
    `**Khatra (asli crash test):** **1250 acked writes, flush har 500 distinct keys par: crash par 250 pending kho gaye.**`,
    `**Matlab:** **ack mila par data sirf cache me; cache/process gira to gaya.** Durability kam.`,
    `**Kam karne ke tareeke:** **cache me persistence (AOF), chhota flush interval, ya queue (durable).** Meri soch; har ek ka apna daam.`,
    `**Order ka sawal:** **peeche se likhte samay purani value se naya na dab jaye; version ya order rakho.**`,
    `**Kab theek:** **likes/counters/analytics jaise data jahan thoda khona chalta.** Paise me nahi.`,
    `**Write-through se farak:** **write-through DB tak ruk-ke; write-behind nahi (tez par jokhim).**`,
    `**Galtiyan:** (1) **Paise jaise data par write-behind.** (2) **Durability ke bina ack dena.** (3) **Fayda napna bhoolna (mere run me nahi mila).** (4) **Flush ka order na rakhna.** (5) **Crash ke baad pending ka hisaab na rakhna.** (6) **Batch bahut bada rakhna (zyada khone ka jokhim).**`
  ],
  code:{demo:false, src:`# Asli: Redis 7.0.15 + SQLite, 3000 writes: db-only 241 ms | write-behind (flush every 500 keys) 307 ms (102 us/write)
# crash test: 1250 acked writes, flush at 500 pending -> 250 lost
def write_behind(i, val):
    r.set(f"u:{i}", val); pending[i] = val               # ack turant
    if len(pending) >= 500: flush(pending)               # DB me batch, ek transaction`, note:NOTE},
  mistakes:[
    `**Paise jaise data par write-behind.** Crash par pending kho jaate (mere test me 250).`,
    `**Fayda bina napey maan lena.** Mere setup me write-behind 307 ms, sirf DB 241 ms.`],
  quiz:[
    {q:`Write-behind ka sabse bada khatra?`, a:`**Cache gira to pending writes kho jaate.**`},
    {q:`Kab chalta?`, a:`**Jahan thoda data khona theek (likes, counters).**`}],
  recap:`Idea, kab kaam, asli run, seekh, khatra, matlab, kam karna, order, kab theek, farak, galtiyan.`,
  can:[`Write-behind ka khatra bata sakte ho.`, `Kab lagana hai kab nahi, tay kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
