// Stage 5.4 · Chapter c5-4-1 Classic System Design Problems · topics 8-11
const NOTE = 'ffmpeg 6.1 (libx264), Python 3.13 (cryptography 50, NumPy), 2-core VM, localhost; video synthetic (ffmpeg testsrc2, asli content nahi), drivers/files random. Ye DESIGN practice page hai: ek "sahi" jawab ya judge nahi; ye mera design hai. CDN, asli player ABR, asli maps/road network, asli Signal/WhatsApp protocol, multi-region NAHI chale. Receipts/upload-failure wale numbers mere toy simulation hain. "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'film', title:'Design YouTube / Video Upload — chunked upload, video processing pipeline, CDN, adaptive streaming',
  hook:`Video upload ke teen hisse: bada file tukdon me upload, upload ke baad alag-alag quality me transcode, aur dekhne wale ko chhote segments me stream. Asli ffmpeg (20 s ka synthetic 1080p, 50 MB source): **720p transcode 4.14 s (3.37 MB), 480p 3.02 s (1.36 MB), 360p 2.46 s (0.89 MB).** **HLS segments: keyframe 8.3 s par the to hls_time 4 ignore, 3 segments (8.33 s); -g 120 se 5 x 4.0 s.** **Upload 30 MB, 5% chunk failure: per-chunk resume 35 MB bheja (1.10x), poora dobara 148 MB (4.70x).**`,
  points:[
    `**Analogy:** bada furniture shipping: pehle tukdon me (chunks) bhejo, godown me use alag-alag size ke dabbon (480p, 720p) me repack karo, aur dukaan par pahunchane se pehle paas ke godown (CDN) me rakho.`,
    `**Chunked upload (asli, mera sim):** 30 MB, 1 MB chunk, 5% chunk fail. **Resume: 35 MB bheja (1.10x file), 3 failure; fail par poora restart: 148 MB (4.70x), 11 failure.** Dono me reassemble hash match (SHA-256).`,
    `**Seekh:** har chunk ka hash aur "kaun se chunk mil gaye" server yaad rakhe to net tootne par sirf adhoora chunk dobara. Mobile network ke liye zaroori.`,
    `**Processing pipeline (mera design):** upload khatam, queue me job, workers transcode, thumbnails, metadata; ye kaam asynchronous (pichhle chapter ke queue jaisa).`,
    `**Transcode (asli ffmpeg, synthetic video):** 20 s 1080p30 source 50.0 MB se **720p 4.14 s, 3.37 MB; 480p 3.02 s, 1.36 MB; 360p 2.46 s, 0.89 MB** (libx264 veryfast). **Ye testsrc2 nakli video hai (asli content se asaan compress), isliye size/waqt asli jaisa nahi.**`,
    `**Parallel pieces (asli, 2-core):** 4 tukde sequential **4.12 s**, parallel **3.68 s**, poori file ek ffmpeg **3.58 s.** Faayda kam, kyunki x264 pehle se dono core use karta. **Asli speedup alag-alag machines par hota, meri 2-core VM me nahi dikha.**`,
    `**HLS segments (asli):** pehli koshish: **hls_time 4 maanga par 3 segments x 8.33 s**, kyunki keyframe 250 frame (8.3 s) par. **-g 120 (har 4 s keyframe) se 5 segments x 4.00 s.** Segment ki seema keyframe par.`,
    `**Adaptive streaming (theory, NAHI chalaya):** player bandwidth dekh kar segment ki quality badalta (480p se 720p). Asli player ka ABR maine nahi chalaya; **verify karo.**`,
    `**CDN (theory, NAHI chalaya):** segments edge servers par; origin par kam bhaar. Kaun sa video garam hai uska heavy-tail, cache hit ratio naapna padta.`,
    `**Storage ka ganit (andaza):** ek video ke 3 quality x size; mera test me 720p+480p+360p = 5.6 MB vs 50 MB source (synthetic).`,
    `**Nahi chalaya:** asli content, GPU transcode, DRM, subtitles, live streaming, view count/recommendation, kai machine ka transcode farm.`,
    `**Galtiyan:** (1) **Poori file ek hi request me upload (restart par sab dobara).** (2) **Transcode ko upload request ke andar karna.** (3) **Keyframe interval ignore kar ke segment length ki umeed.** (4) **Sirf ek quality.** (5) **Synthetic video ke size ko asli maan lena.**`
  ],
  code:{demo:false, src:`# Real ffmpeg 6.1 libx264 on a synthetic 20 s 1080p30 source (50.0 MB), 2-core VM
# 720p 4.14 s 3.37 MB | 480p 3.02 s 1.36 MB | 360p 2.46 s 0.89 MB
# HLS: default keyframes (250 frames) -> hls_time 4 ignored, 3 segments of 8.33 s ; with -g 120 -sc_threshold 0 -> 5 segments of 4.00 s
# upload 30 MB in 1 MB chunks, 5% failure: resume 35 MB (1.10x) vs restart 148 MB (4.70x)
ffmpeg -i src.mp4 -vf scale=-2:720 -c:v libx264 -preset veryfast -crf 23 -g 120 -keyint_min 120 -sc_threshold 0 -f hls -hls_time 4 out.m3u8`, note:NOTE},
  mistakes:[
    `**Poori file ek hi baar upload.** Mere sim me restart par 4.70x bytes.`,
    `**Keyframe interval dekhe bina segment length tay karna.** Mere test me 4 s maanga, 8.33 s mila.`],
  quiz:[
    {q:`Chunked upload ka fayda?`, a:`**Net tootne par sirf adhoora chunk dobara; mere sim me 1.10x vs 4.70x bytes.**`},
    {q:`Adaptive streaming kya?`, a:`**Player bandwidth ke hisaab se alag-alag quality ke chhote segments chunta.**`}],
  recap:`Furniture analogy, chunked upload, seekh, pipeline, transcode, parallel pieces, HLS, ABR, CDN, storage, nahi chalaya, galtiyan.`,
  can:[`Video upload aur streaming pipeline ka design bata sakte ho.`, `Chunked/resumable upload ka fayda samjha sakte ho.`]},

{ i:9, icon:'map', title:'Design Uber / Location-Based Service — geohashing, quad-tree, driver matching, real-time location',
  hook:`Paas ke drivers dhoondhna: 1 lakh drivers me 2 km ke andar. Mere asli naap (Python, ek 40 km box me random drivers): **brute force 37.6 ms/query; quadtree 0.82 ms, koi result nahi chhoota (0/15,839); geohash-6 sirf apna cell 0.07 ms par 94.1% results chhoote; 5x5 cells 1.06 ms par 13.5% chhoote; 9x9 cells 2.58 ms par bhi 0.1% (9) chhoote.** Location update: **geohash grid 1,22,679 updates/s (Python), 25.9% pings me cell badla.**`,
  points:[
    `**Analogy:** shehar ko **chhote plots** me baant do; paas ke drivers ke liye apna plot aur padosi plots dekho, poora shehar nahi.`,
    `**Brute force (asli):** 1 lakh drivers, 2 km radius, har query sab se doori: **37.6 ms/query, ~792 results average.** Chhote scale par chalta, bahut queries par nahi.`,
    `**Geohash (theory):** lat/lon ko ek string me; lambi common prefix = paas. **Precision 6 cell ~1.2 x 0.6 km.** Index: cell se driver list.`,
    `**Geohash ka jaal (asli):** **sirf apna cell dekha: 0.07 ms, par 15,839 sahi results me 14,911 (94.1%) chhoot gaye** kyunki 2 km ka radius kai cell me phailta.`,
    `**Padosi cells (asli):** 5x5 cell: **1.06 ms, 13.5% chhoote (2136);** 9x9: **2.58 ms, 0.1% (9) chhoote.** Mere neighbour-banane ke tareeke me chhoti chook; **neighbour cells sahi nikalna asaan nahi, isliye library use karo.** Cell ki seema par paas ke do point alag cell me aa sakte (theory); mera ek 20 m wala udaharan same cell me nikla, isliye maine ise sidhdh nahi kiya.`,
    `**Quadtree (asli):** 1 lakh points ka tree **0.13-0.15 s** me bana; **radius query 0.82 ms, 0 chhoote, 0 galat.** Bheed wale ilaake me cell chhote hote jaate (adaptive).`,
    `**Update ka kharcha (asli, Python):** 1 lakh location pings par geohash grid update **1,22,679/s**, **25.9% pings me driver ka cell badla.** Chhote hilne par aksar wahi cell.`,
    `**Ganit (andaza):** 10 lakh drivers har 4 s me ping = **2,50,000 updates/s.** Isliye in-memory grid/Redis aur shard (city ke hisaab se).`,
    `**Matching (mera design):** paas ke drivers me se rider ke liye best chuno (doori + ETA + rating); ek driver ko ek hi rider (lock/lease) taaki do rider ko ek hi driver na mile (pichhle chapter ka atomic claim).`,
    `**Real-time location:** driver ka phone location bhejta, rider ko WebSocket/push se (real-time chapter). **Maine road network/ETA nahi chalaya**, sirf seedhi doori (haversine).`,
    `**Nahi chalaya:** road network/ETA, surge pricing, kai shehar ka sharding, asli GPS ka shor, S2/H3 jaisi library, driver-rider matching ka lock. Drivers random uniform hain (asli bheed alag).`,
    `**Galtiyan:** (1) **Sirf apna geohash cell dekhna (94.1% chhoote).** (2) **Neighbour cells haath se likhna.** (3) **Har ping par DB write.** (4) **Ek driver ko do riders.** (5) **Random uniform data ke naap ko asli maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python, 100,000 random drivers in a ~40 km box, radius 2 km, 20 queries)
# brute force 37.6 ms/query | geohash-6 own cell 0.07 ms (misses 94.1%) | 5x5 cells 1.06 ms (misses 13.5%) | 9x9 cells 2.58 ms (misses 0.1%)
# quadtree (cap 64/leaf): build 0.13 s, query 0.82 ms, missed 0, false 0 ; grid index update 122,679 pings/s
# arithmetic: 1,000,000 drivers pinging every 4 s = 250,000 updates/s
cells = neighbours(geohash(lat, lon, 6), rings)       # use a tested library for neighbours
cand = [d for c in cells for d in grid[c] if haversine(q, d) <= radius]`, note:NOTE},
  mistakes:[
    `**Sirf apna geohash cell.** Mere naap me 94.1% sahi results chhoote.`,
    `**Ek driver ka ek hi rider se atomic claim na karna.** Do rider ko ek hi driver mil sakta.`],
  quiz:[
    {q:`Geohash me padosi cells kyu?`, a:`**Radius kai cell me phailta aur cell ki seema par paas ke point alag cell me aa sakte.**`},
    {q:`Quadtree ka fayda?`, a:`**Bheed wale ilaake me cell chhote hote jaate (adaptive), mere test me 0 results chhoote.**`}],
  recap:`Plots analogy, brute force, geohash, jaal, padosi cells, quadtree, update kharcha, ganit, matching, real-time, nahi chalaya, galtiyan.`,
  can:[`Geohash aur quadtree ka kaam bata sakte ho.`, `Nearest-driver search ka design samjha sakte ho.`]},

{ i:10, icon:'package', title:'Design Google Drive — chunked upload, dedup (content hash), sharing, version history, sync',
  hook:`Drive me file chunks me, chunk ka hash se dedup, aur edit par sirf badla hissa sync. Mere asli naap (20 MB random file, Python): **fixed 64 KB chunk: shuru me 100 byte jodne par 321/321 chunk (20.97 MB) dobara; content-defined chunking (CDC): sirf 1/255 chunk (0.03 MB).** Beech me 100 byte badalne par dono 1 chunk. **Do user ek hi 20 MB file upload karein: 40 MB ki jagah 21.0 MB store; 10 versions (100 byte edit): 210 MB logical, 22.0 MB stored.** Mera CDC Python me 7.3 MB/s (dheema, asli C/Rust se kam).`,
  points:[
    `**Analogy:** kitaab ki **photocopy ki dukaan**: har page (chunk) ka ek taala (hash); same page pehle se ho to dobara chhapna nahi.`,
    `**Fixed-size chunk (asli):** 20 MB = 320 chunk (64 KB). **Beech me 100 byte badalne par 1/320 chunk (0.07 MB) badla; end me jodne par 1/321; par shuru me 100 byte jodne par 321/321 (20.97 MB), sab chunk khisak gaye.**`,
    `**Content-defined chunking (asli):** Gear rolling hash se chunk ki seema **data ki bhasha se** tay; **20 MB me 255 chunk, avg 80 KB.** Shuru me 100 byte jodne par **1/255 chunk (0.03 MB) badla.** Beech me badlaav par 1 chunk (0.12 MB), end me jodne par 1 chunk (0.20 MB, aakhri chunk dobara kata).`,
    `**Seekh:** fixed chunking sirf jagah badalne (insert) par jhoothi nayi file ban jaati; CDC wo bacha leta. Daam: CPU (mera pure Python 7.3 MB/s; asli C/Rust tez) aur chunk size ki zyada variation.`,
    `**Dedup (asli):** do user ek hi 20 MB file upload karein: **logical 40 MB, store 21.0 MB** (content hash ek hi).`,
    `**Version history (asli):** 10 baar 100 byte ka edit: **logical 210 MB, stored (CDC) 22.0 MB.** Purane versions sasti jagah.`,
    `**Privacy ki baat:** cross-user dedup se "kya ye file kisi ne upload ki?" ka side-channel ban sakta (theory, **maine nahi parkha**); sensitive data me user-wise dedup ya encryption ka asar sochna.`,
    `**Sync (mera design):** client chunk-hash list server se milata; sirf naye chunk upload/download. Conflict (do device ne ek file badli) par dono version rakho (pichhle chapter ka vector clock/sibling vichaar).`,
    `**Sharing:** file ke liye permission (viewer/editor), link-share token; ACL alag store me. **Maine ye nahi chalaya.**`,
    `**Metadata vs data:** file ka naam/folder/version metadata DB me; chunk blob store me (S3 jaisa). Dono ke scale alag.`,
    `**Nahi chalaya:** asli blob store, kai-device sync/conflict, delete aur garbage collection (kaun se chunk ab kisi version me nahi), encryption, sharing/ACL, bahut bade files.`,
    `**Galtiyan:** (1) **Sirf fixed chunk (insert par sab re-upload).** (2) **Chunk delete kiye bina purane versions ka GC na sochna.** (3) **Cross-user dedup ke privacy asar ko anadekha.** (4) **Poori file ka hash hi sync ka tareeka.** (5) **Python ke 7.3 MB/s ko production speed maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python + NumPy gear table), 20 MB random file, fixed 64 KB vs content-defined (min 16K, avg ~64K, max 256K)
# insert 100 bytes at front: fixed re-uploads 321/321 chunks (20.97 MB) | CDC 1/255 chunks (0.03 MB)
# overwrite 100 bytes in middle: fixed 1/320 | CDC 1/255 ; append 100 bytes: fixed 1/321 | CDC 1/255 (0.20 MB)
# 2 users same file: 40 MB logical -> 21.0 MB stored ; 10 versions: 210 MB logical -> 22.0 MB stored ; CDC speed 7.3 MB/s (pure Python)
h = ((h << 1) + GEAR[byte]) & MASK64
if (length >= MIN and (h & MASK) == 0) or length >= MAX: cut_chunk()`, note:NOTE},
  mistakes:[
    `**Sirf fixed-size chunk.** Shuru me 100 byte jodne se mere test me 321/321 chunk re-upload.`,
    `**Version history ke chunk ka garbage collection na sochna.** Storage badhti rehti.`],
  quiz:[
    {q:`CDC fixed chunk se behtar kab?`, a:`**Jab file me beech/shuru me insert ho; chunk ki seema content se tay hone se baaki chunk wahi rehte.**`},
    {q:`Dedup kaise?`, a:`**Chunk ke content-hash se; same hash ek hi baar store.**`}],
  recap:`Photocopy analogy, fixed chunk, CDC, seekh, dedup, version history, privacy, sync, sharing, metadata, nahi chalaya, galtiyan.`,
  can:[`Chunking aur content-hash dedup ka kaam bata sakte ho.`, `Fixed aur content-defined chunking ka farq samjha sakte ho.`]},

{ i:11, icon:'mail', title:'Design Chat System (WhatsApp) — messages, delivery receipts, end-to-end encryption, group chat',
  hook:`Chat me message pahunchana, tick (sent/delivered/read) dikhana, aur end-to-end encryption. Mere asli Python naap (cryptography library): **X25519 se dono ne wahi key nikali, AES-GCM se message 39 byte ka (23 byte + 16 byte tag), 1 bit badalte hi InvalidTag, galat associated data par InvalidTag, teesre vyakti ki key se khula nahi.** **Bina authentication ke key exchange me beech wale ne plaintext padh liya.** **Group 500: pairwise 499 ciphertext 0.462 ms vs sender-key 1 ciphertext 0.0011 ms.** Ye **Signal/WhatsApp ka asli protocol nahi**, sirf building blocks.`,
  points:[
    `**Analogy:** **sil-band lifafa**: bhejne wala aur lene wala hi kholte; beech ka dak-ghar (server) sirf aage badhata, padh nahi sakta.`,
    `**Message flow (mera design):** sender server ko bheje (ek tick = server ne liya), server recipient ko (do tick = pahuncha), padhne par (neela tick); offline ho to server **store-and-forward**, ciphertext jama.`,
    `**Key exchange (asli, X25519+HKDF):** dono ne apni private/public key bana kar **same shared key** nikali (check: dono equal). Server ko private keys nahi.`,
    `**Encrypt (asli, AES-GCM):** 23 byte ka message **39 byte** (16 byte tag). Server ko sirf random-jaise bytes. Receiver ne sahi decrypt kiya.`,
    `**Tamper (asli):** ciphertext me **1 bit badla to InvalidTag**; galat associated data (doosra message id) par bhi **InvalidTag**; **teesre vyakti ki apni key se decrypt nahi hua.**`,
    `**MITM ka khatra (asli):** key exchange par bharosa na ho (authentication nahi) to beech wale ne dono se alag key banakar **plaintext padh liya** (mera demo). Isiliye **safety number/fingerprint** milana hota.`,
    `**Group chat (asli, Python timing):** group 5: pairwise **0.003 ms (4 ciphertext)** vs sender-key **0.0007 ms**; 50: **0.035 vs 0.0009 ms**; **500: 0.462 ms (499 ciphertext) vs 0.0011 ms (1).** Bade group me sender-key sasta, par key baantna aur member badalne par key badalna alag masla.`,
    `**Forward secrecy ka idea (asli chhota):** hash-chain se har message ki alag key: **1000 keys sab alag.** Asli double ratchet (Signal) isse kaafi aage; **maine wo nahi chalaya.**`,
    `**Receipts (mera toy sim):** 20,000 msgs, 70% recipient online: delivery delay p50 0 s, p90 643 s (offline avg 10 min maana); read 17,006. **Ye mere maane hue numbers hain**, asli traffic nahi.`,
    `**Key exchange ka kharcha (asli):** X25519 keygen+exchange **~64 us** (Python). Aam message ke liye sasta.`,
    `**Nahi chalaya:** Signal protocol (X3DH, double ratchet), multi-device, key transparency, media encryption, push notification, backups ki encryption, WebSocket gateway. Mera kaam sirf building blocks.`,
    `**Galtiyan:** (1) **Server par plaintext rakhna aur "E2EE" kehna.** (2) **Key exchange bina authentication.** (3) **Associated data/message id na jodna.** (4) **Group me har member ke liye alag encrypt (bade group par mehnga).** (5) **Toy receipt sim ko asli traffic maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python cryptography 50): X25519 + HKDF-SHA256 + AES-GCM; NOT the Signal protocol
# same key on both sides: True ; 23 B plaintext -> 39 B ciphertext ; flipped bit -> InvalidTag ; wrong AAD -> InvalidTag ; 3rd party key -> InvalidTag
# unauthenticated exchange: MITM read plaintext ; group 500: pairwise 499 ciphertexts 0.462 ms vs sender-key 0.0011 ms ; X25519 ~64 us
key = HKDF(hashes.SHA256(), 32, None, b'chat').derive(my_priv.exchange(their_pub))
ct = AESGCM(key).encrypt(nonce, plaintext, message_id)`, note:NOTE},
  mistakes:[
    `**Key exchange bina authentication.** Mere demo me beech wale ne plaintext padh liya.`,
    `**Bade group me har member ke liye alag encrypt.** 500 ke group me 499 ciphertext.`],
  quiz:[
    {q:`E2EE me server kya dekhta?`, a:`**Sirf ciphertext; private keys sirf dono ke paas.**`},
    {q:`MITM se kaise bachein?`, a:`**Keys ko authenticate karo (safety number/fingerprint milao).**`}],
  recap:`Lifafa analogy, flow, key exchange, encrypt, tamper, MITM, group, forward secrecy, receipts, kharcha, nahi chalaya, galtiyan.`,
  can:[`Chat me E2EE ke building blocks bata sakte ho.`, `Delivery receipts aur store-and-forward samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
