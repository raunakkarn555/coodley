// Stage 5.2 · Chapter c5-2-2 Real-Time Systems · topics 4-6
const NOTE = 'Redis 7.0.15 aur PostgreSQL 16 asli, is sandbox par (2-core VM, localhost, Python client) chale; presence ke false-offline wale numbers aur feed ka heavy-tail follower data mere apne Python toy simulation hain (asli users nahi). Chat me 20 lakh synthetic msgs. Cassandra/DynamoDB, Elasticsearch, Kafka, asli WebSocket gateway, kai server par presence NAHI chale. ms aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'eye', title:'Presence system — online/offline/typing indicators, heartbeat, timeout',
  hook:`Presence = "kaun abhi online hai, kaun type kar raha." Tarika: client har kuch sekund **heartbeat** bhejta, server key par **TTL** lagata; heartbeat band to key expire, yaani offline. Asli Redis: **200 users, heartbeat ~0.5 s, TTL 1.5 s; 50 crashed users sab 50 offline pakde gaye, aakhri heartbeat ke 1511 ms (p50) aur max 1524 ms baad.** Mere toy sim me **timeout bahut chhota to galat "offline" ki jhadi:** 1 beat/s par timeout 1.5 s: **36.8 galat flips/user/300 s; 3 s: 0.63; 5 s: 0.003.**`,
  points:[
    `**Analogy:** school ki **hazri**: bachha roz bol kar "present" kehta; kuch din na bole to absent maante. Heartbeat = "main yahin hoon" ka chhota sandesha.`,
    `**Heartbeat + TTL:** har ~H sekund par client bhejta; server Redis me key **SET ... PX ttl** (TTL = kuch guna H). Key hai to online, nahi to offline. Crash par koi "logout" bhejne wala nahi, isliye TTL hi sahara.`,
    `**Asli test (Redis 7.0.15):** 200 users, heartbeat ~0.5 s, TTL 1.5 s: **200/200 online.** 50 ko band kiya: **sab 50 offline pakde gaye; aakhri heartbeat se 1511 ms (p50), max 1524 ms.** Yani **detection delay lagbhag TTL jitna.**`,
    `**Trade-off:** chhota TTL = jaldi pakad par **galat offline** (network jhatka), bada TTL = der se pakad. Teen cheezein: heartbeat interval, TTL, network jitter.`,
    `**Toy sim (mera, 1 beat/s, 5% beat lost, lognormal delay, 2000 users):** timeout **1.5 s: 36.8 galat offline-flips/user/300 s; 2 s: 12.0; 3 s: 0.63; 5 s: 0.003.**`,
    `**Beats lost badhne par:** timeout 3 s par loss **0%: 0.042, 20%: 6.4 flips/user/300 s.** Kharab network wale (mobile) ko zyada bada timeout/grace chahiye.`,
    `**Ye toy model hai:** delay ka lognormal aur 5%/20% loss maine maane; asli network ka distribution alag. Isliye **bhaav nahi, dishaa** dekho.`,
    `**Typing indicator:** "type kar raha" ek **chhota TTL (kuch sekund)** wala event; har keystroke par nahi, throttle karke bhejo, aur ruk jaane par khud expire.`,
    `**Fan-out ka kharcha (ginti, naapa nahi):** 200 doston wala user din me 10 baar online/offline ho to **2000 notifications/din**; heartbeat ko friends tak **mat** pahunchao, sirf **badlaav** (flip) ko.`,
    `**Kai server:** presence ek shared store (Redis) me; ya connection-server apne users ka status rakhe. **Maine kai-server wala design nahi chalaya.**`,
    `**Nahi chalaya:** asli WebSocket gateway ke saath, Redis cluster, graceful disconnect (tab band hone par turant offline), multi-device (ek user ke do device), privacy settings. **Verify karo.**`,
    `**Galtiyan:** (1) **TTL heartbeat interval ke barabar rakhna (har jhatke par offline).** (2) **Har heartbeat ko friends ko fan-out karna.** (3) **Multi-device (ek band, ek chalu) bhool jaana.** (4) **Typing ko har keystroke par bhejna.** (5) **Toy sim ke numbers ko asli network maan lena.**`
  ],
  code:{demo:false, src:`# Real: Redis 7.0.15, 200 users, heartbeat ~0.5 s, TTL 1.5 s; 50 crashed -> all detected, p50 1511 ms after last heartbeat (max 1524 ms)
# My toy sim (1 beat/s, 5% lost, lognormal delay): false-offline flips per user per 300 s: timeout 1.5s 36.8 | 2s 12.0 | 3s 0.63 | 5s 0.003
SET p:42 1 PX 1500     # heartbeat: refresh every ~0.5 s
EXISTS p:42            # 1 = online, 0 = offline (key expired)`, note:NOTE},
  mistakes:[
    `**TTL ko heartbeat ke barabar rakhna.** Mere sim me 1.5 s par 36.8 galat flips; 3 guna ya zyada rakho.`,
    `**Presence flip ko sabko turant bhejna.** Notifications 2000/din/user tak ginte.`],
  quiz:[
    {q:`Crash par user offline kaise pata chalta?`, a:`**Heartbeat band hone se key ka TTL khatam ho jaata.**`},
    {q:`TTL chhota rakhne ka nuksaan?`, a:`**Network jhatke par galat offline flips (mere sim me 36.8/user/300 s).**`}],
  recap:`Hazri analogy, heartbeat+TTL, Redis test, trade-off, sim, loss, toy seema, typing, fan-out, kai server, nahi chalaya, galtiyan.`,
  can:[`Heartbeat aur TTL se presence banana samjha sakte ho.`, `Timeout chunne ka trade-off bata sakte ho.`]},

{ i:5, icon:'mail', title:'Chat system design — messages, rooms, fan-out writes, pagination, search',
  hook:`Chat ke chaar bade sawaal: msg kahan rakhein, group me fan-out kaise, purane msg kaise dikhaayein, search kaise. Asli PostgreSQL 16 (20 lakh msgs, ek room me 10 lakh): **offset pagination: shuruat 0.17 ms par row 9 lakh par 160 ms; keyset (id < cursor) usi gehrai par 0.18 ms.** **Naye 10 msg aate hi offset ke pages me 10 repeat.** **Search: LIKE 123 ms, GIN full-text 0.9 ms.** **500 logon ke group me per-recipient inbox 368 ms vs room model 1.3 ms (2000 msgs).**`,
  points:[
    `**Analogy:** WhatsApp group = **ek register** (room) jisme sab ke msg likhe; har member ke liye alag copy banana (inbox model) kharcha.`,
    `**Do model:** (1) **room model:** msg ek baar room ke register me, member apne "kahan tak padha" ka bookmark rakhe. (2) **inbox/fan-out model:** har recipient ke liye alag row/entry.`,
    `**Fan-out write (asli, Postgres unlogged tables, 2000 msgs):** group 5: room **1.4 ms** vs inbox **5.5 ms**; group 50: **1.0 vs 29.5 ms**; group 500: **1.3 vs 368.2 ms (10 lakh rows).** Group badhne par inbox model ka likhna seedha badhta.`,
    `**Padhne ka tarka:** inbox me padhna saral (apni hi rows); room model me padhna bhi saral par "unread count" ke liye bookmark chahiye. Bade group me room model, 1-1 chat me inbox bhi chalta (meri rai, naapi nahi).`,
    `**Pagination offset (asli, 10 lakh msgs ka room, index room+id):** page shuruat **0.17 ms**, row 1000 se **0.29 ms**, row 1 lakh se **18.4 ms**, row 9 lakh se **159.9 ms.** Jitna gehra, utna dheema (DB ko gine hue rows chhodne padte).`,
    `**Keyset pagination (asli):** "id < pichhla cursor" se wahi page **0.18 ms**; **offset wale page ke id bilkul wahi** (match True). Gehrai se farq nahi padta.`,
    `**Naye msg aane par (asli):** page 1 aur 2 ke beech 10 naye msg aaye: **offset se page 2 me 10 id repeat; keyset me 0.** Chat me naye msg lagatar aate, isliye keyset behtar.`,
    `**Search (asli):** 10 lakh msgs ke room me "pizza party": **LIKE 123 ms (400 hits); GIN full-text index 0.9 ms (400 hits).** Bade scale par Elasticsearch jaise alag index; **maine wo nahi chalaya.**`,
    `**Kramank (ordering):** msg ko ek **badhti id/timestamp** do; kai server par clock ka farq hota, isliye server-side id ya sequence rakho (theory, kai-server order maine nahi napa).`,
    `**Real-time delivery:** msg DB me likhne ke baad online members ko WebSocket se push; offline ko push notification ya agli baar padhne par. **Maine WebSocket gateway aur DB ko jodkar poora chat nahi banaya.**`,
    `**Nahi chalaya:** kai-server order, read receipts, media upload, end-to-end encryption, Cassandra/DynamoDB jaise store, shard kiye room. Data synthetic hai.`,
    `**Galtiyan:** (1) **Bade group me har member ke liye row likhna.** (2) **Offset pagination gehre chat history par.** (3) **LIKE se search bade data par.** (4) **Client ke clock se msg ka order.** (5) **Synthetic ms ko asli users par laagu karna.**`
  ],
  code:{demo:false, src:`-- Real: PostgreSQL 16, 2,000,000 synthetic msgs (room 1 has 1,000,000), index (room, id desc)
-- offset: row 0 0.17 ms | 1000 0.29 | 100000 18.4 | 900000 159.9 ms ; keyset at same depth 0.18 ms (identical ids)
-- 10 new msgs between pages: offset repeats 10 ids, keyset 0 ; LIKE 123 ms vs GIN 0.9 ms
-- group fan-out (2000 msgs): G=500 inbox 368 ms (1M rows) vs room 1.3 ms
select id, body from msgs where room = 1 and id < :cursor order by id desc limit 50;
create index msgs_fts on msgs using gin (to_tsvector('simple', body));`, note:NOTE},
  mistakes:[
    `**Offset pagination chat history par.** Mere test me row 9 lakh par 160 ms aur naye msg se 10 repeat.`,
    `**Har member ke liye alag row (bade group).** 500 ke group me 368 ms vs 1.3 ms.`],
  quiz:[
    {q:`Chat history ke liye pagination kaun sa?`, a:`**Keyset (id < cursor); gehrai se dheema nahi, naye msg se repeat nahi.**`},
    {q:`Bade group me fan-out kaise?`, a:`**Room model: msg ek baar, har member ka apna read bookmark.**`}],
  recap:`Register analogy, do model, fan-out write, padhna, offset, keyset, naye msg, search, order, delivery, nahi chalaya, galtiyan.`,
  can:[`Chat ke msg, room aur fan-out ka design bata sakte ho.`, `Keyset pagination aur search ka fayda samjha sakte ho.`]},

{ i:6, icon:'layers', title:'Live feed / timeline — push model (write to followers) vs pull model (read from followees)',
  hook:`Feed ke do rasta: **push** (post karte hi har follower ki timeline me likh do) aur **pull** (padhte samay jin logon ko follow karte unke posts jodo). Asli Redis: **push: 100 followers 2 ms, 10,000 followers 101 ms, 2 lakh followers 2678 ms**; **padhna ek LRANGE 0.09 ms.** **Pull: 50 followees 4.0 ms, 200 par 15.8 ms, 1000 par 71.3 ms.** Mere heavy-tail toy data me sirf **0.41% posters (>=1000 followers) 78% push writes** karte, isliye **hybrid** (celebrity ko pull).`,
  points:[
    `**Analogy:** akhbaar. **Push** = akhbar wala har ghar me akhbar daal jaata (likhna mehnga, padhna turant). **Pull** = aap khud har dukaan se khabrein jama karte (likhna sasta, padhna mehnga).`,
    `**Push (asli, Redis LPUSH+LTRIM pipelined, ek post):** 100 followers **2 ms**, 10,000 **101 ms**, 2,00,000 **2678 ms.** Followers badhe to seedha badhta; 1 crore par **andaza ~50 guna (~2 minute), chalaya nahi.**`,
    `**Push ka padhna (asli):** timeline pehle se bani, **LRANGE 20: p50 0.09 ms.**`,
    `**Pull (asli, Redis sorted sets, 100 posts/account):** padhte samay **50 followees 4.0 ms, 200 par 15.8 ms, 1000 par 71.3 ms** (pipelined fetch + merge). Followees badhe to padhna dheema.`,
    `**Trade-off:** push = padhna tez, likhna mehnga (aur **celebrity** ka post lakhon likhe). Pull = likhna sasta, padhna mehnga (har feed khulne par).`,
    `**Celebrity problem (mera toy sim: 2 lakh posters, Pareto a=0.8, cap 50 lakh):** median 2 followers, mean 52, max 8,22,444. **1000+ followers wale 815 posters (0.41%) 78.0% push writes karte; 10,000+ wale 129 (0.06%) 59.6%; 1 lakh+ wale 11 (0.01%) 27.0%.**`,
    `**Hybrid:** aam log ke posts **push**, celebrity ke posts **pull** (padhte samay merge). Bhaari writes kat jaati. Threshold (1000/10,000) kaam ke hisaab se chuno.`,
    `**Ye toy data hai:** follower distribution maine banaya (Pareto), asli app ka nahi. **Bhaav nahi, dishaa** dekho; asli threshold apne data se nikalo.`,
    `**Timeline ka size:** push me har user ki list kaat do (maine LTRIM 800 rakha); purane posts ke liye pull/DB.`,
    `**Ranking:** asli feed time se nahi, score se sort hoti (ML/relevance). **Maine ranking nahi chalayi**, sirf time-order ke jod-ghata.`,
    `**Nahi chalaya:** asli social graph, delete/edit post ka asar, ranking, kai Redis shard, memory ka hisaab, fan-out queue/worker. **Verify karo.**`,
    `**Galtiyan:** (1) **Sab par push (celebrity se likhne ki aandhi).** (2) **Sab par pull (feed khulna dheema).** (3) **Timeline list ko bina kaate badhne dena.** (4) **Post delete hone par timelines saaf na karna.** (5) **Toy follower data se threshold tay karna.**`
  ],
  code:{demo:false, src:`# Real: Redis 7.0.15, pipelined, 2-core VM. Push one post to N timelines (LPUSH + LTRIM 799):
# N=100: 2 ms | 10,000: 101 ms | 200,000: 2678 ms (10M would be ~50x = andaza, not run)
# push read: LRANGE 20 p50 0.09 ms | pull read: merge 50 followees 4.0 ms, 200: 15.8 ms, 1000: 71.3 ms
# My toy heavy-tail (200k posters): 0.41% posters (>=1000 followers) cause 78% of push writes
LPUSH tl:123 99887
LTRIM tl:123 0 799
LRANGE tl:123 0 19`, note:NOTE},
  mistakes:[
    `**Sab accounts par push.** Mere toy me 0.41% posters 78% writes karte; celebrity ko pull do.`,
    `**Toy follower distribution se asli threshold nikalna.** Apne data se napo.`],
  quiz:[
    {q:`Push model ka daam?`, a:`**Likhna mehnga (post har follower ki timeline me); celebrity par bahut zyada.**`},
    {q:`Hybrid kaise?`, a:`**Aam accounts push, bade accounts pull; padhte samay merge.**`}],
  recap:`Akhbaar analogy, push, push padhna, pull, trade-off, celebrity, hybrid, toy seema, size, ranking, nahi chalaya, galtiyan.`,
  can:[`Push aur pull timeline ka farq bata sakte ho.`, `Hybrid ka karan samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
