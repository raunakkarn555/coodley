// Stage 5.4 · Chapter c5-4-1 Classic System Design Problems · topics 4-7
const NOTE = 'Python 3.13, Node 22, Redis, sab ek 2-core VM par localhost; sab data synthetic (random/toy), asli traffic ya internet nahi. Ye DESIGN practice page hai: ek "sahi" jawab ya judge nahi; ye mera design hai. KV store aur notification ke numbers mere apne Python simulation (toy model) hain; crawler ek synthetic local web par chala (asli internet nahi). Asli Dynamo/Cassandra, FCM/APNs/SMS provider, ranking model NAHI chale. "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'box', title:'Design Key-Value Store (Mini Redis) — consistent hashing, replication, conflict resolution',
  hook:`Kai machines par key-value store: key kis machine par (consistent hashing), kitni copy (replication), aur do copy me alag value aaye to (conflict). Mere asli Python simulation (toy) ke naap: **5vi machine jodne par consistent hashing (100 vnodes) 19.3% keys hilaata (ideal 20%), seedha hash mod N 80.0%.** **LWW me clock ki galti ±50 ms aur doosra write sach me 20 ms baad: 31.68% baar naya write haar jaata.** **Sach me concurrent 5000 me 2480 jodi: LWW chupchaap ek gira deta, vector clock dono rakhta.** **N=3 par W=2,R=2: 0.00% stale read; W=1,R=1: 20.00%.**`,
  points:[
    `**Analogy:** shehar me kai **bank branches**; har khaata (key) kuch branches me copy. Branch jodna/hataana aise ho ki bahut kam khaate idhar-udhar ho.`,
    `**Consistent hashing (asli, mera sim, 1 lakh keys):** ring par nodes aur vnodes. **4 se 5 node: 19.3% keys hile (ideal 20%); hash mod N me 80.0% hile.** Isliye node jodna sasta.`,
    `**Baant (asli):** 5 node, 1 lakh keys: **A 20388, B 22592, C 19712, D 17965, E 19343** (lagbhag barabar, 100 vnodes se). Har key ke 3 replica **teen alag node** par (check kiya: sab me haan).`,
    `**Replication N=3:** key ke agle 3 distinct nodes ring par. Ek node mare to baaki do me copy.`,
    `**Quorum (mera toy model, copy 70% par jaldi pahunchi):** **W=1,R=1: 20.00% stale read; W=2,R=1: 9.98%; W=1,R=2: 3.11%; W=2,R=2: 0.00%; W=3,R=1: 0.00%.** Nियम: **W+R > N** to padhne wale ko latest copy zaroor milti (is model me).`,
    `**Conflict: LWW (last write wins):** timestamp bada jeete. **Clock theek (±0, ±10 ms): 0% galat.** **±50 ms galti, doosra write 20 ms baad: 31.68% galat; ±200 ms: 44.78%.** Doosra write 500 ms baad ho to **0%.**`,
    `**Seekh:** LWW tabhi theek jab clock bharose ke ya write door-door. Nahi to **naya write chupchaap haar sakta.**`,
    `**Vector clock (mera sim):** 5000 write-jodi: **sach me concurrent 2480; LWW har ek me ek ko gira deta (2480); vector clock dono ko "sibling" rakhta** (application merge kare). **Causal 2520 jodi me vector clock ne sahi jeetne wala 2520/2520 pehchana.**`,
    `**Daam:** vector clock ka size, aur application ko siblings merge karne padte (jaise shopping cart union).`,
    `**Mini Redis ka design (mera):** hash ring se coordinator, N=3, W=2/R=2 default, conflict ke liye vector clock ya LWW ka chunav, hinted handoff/anti-entropy (theory, **nahi chalaya**).`,
    `**Nahi chalaya:** asli replication, failure detection (gossip), hinted handoff, read repair, Merkle tree. Ye sab mere simple Python toy model, asli Dynamo/Cassandra nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **hash mod N se node jodna (80% keys hilti).** (2) **LWW par bharosa bina clock soche.** (3) **W=1,R=1 ko strongly consistent maan lena.** (4) **Concurrent write ko "ho hi nahi sakta" maan lena.** (5) **Toy model ke 20.00% ko asli maan lena.**`
  ],
  code:{demo:false, src:`# My own Python simulations (toy), not a real KV store
# add 5th node: consistent hashing (100 vnodes) moves 19.3% of keys | hash mod N moves 80.0%
# LWW, B truly 20 ms after A: clock error +/-10 ms 0% wrong | +/-50 ms 31.68% | +/-200 ms 44.78% ; at 500 ms gap 0%
# 5000 write pairs: 2480 truly concurrent -> LWW drops one each, vector clock keeps both siblings
# N=3 stale read after write: W1R1 20.00% | W2R1 9.98% | W1R2 3.11% | W2R2 0.00% | W3R1 0.00%
owners = ring.next_distinct_nodes(hash(key), n=3)`, note:NOTE},
  mistakes:[
    `**hash mod N se node jodna.** 80% keys hilti; consistent hashing me 19.3%.`,
    `**LWW par bina clock soche bharosa.** 20 ms ke fasle par bhi naya write 31.68% haara.`],
  quiz:[
    {q:`W+R > N ka matlab?`, a:`**Likhne aur padhne wale replica set jud jaate, padhne wale ko latest copy milti (is model me).**`},
    {q:`Vector clock LWW se kaise behtar?`, a:`**Sach me concurrent writes ko pehchaan kar dono rakhta, chupchaap ek nahi girata.**`}],
  recap:`Bank analogy, consistent hashing, baant, replication, quorum, LWW, seekh, vector clock, daam, mini Redis design, nahi chalaya, galtiyan.`,
  can:[`Consistent hashing aur quorum ka kaam bata sakte ho.`, `LWW aur vector clock ka farq samjha sakte ho.`]},

{ i:5, icon:'search', title:'Design Web Crawler — BFS, seed URLs, politeness (robots.txt), dedup, distributed crawl',
  hook:`Crawler seed URL se shuru kar links follow karta jaata. Maine ek **synthetic local web** (10 host, har me 300 pages, har page 8 link, 15 ms latency) par asli crawler chalaya (asli internet nahi). **1 worker 61 pages/s, 8 workers 452 pages/s (7.4x). Dedup ke bina 5000 fetch me 3025 (60%) dobara fetch; robots.txt ne 837 /private/ links roke. Politeness (100 ms per host) lagane par 41 pages/s.** **Bloom filter 10 lakh URL ko 1.20 MB me, false positive 1.02%.**`,
  points:[
    `**Analogy:** shehar ke **dak-vibhag ka survey**: ek gali se shuru, har makaan ke link se agli gali, par ek hi gali baar-baar na jao aur "andar mat aana" board ka sammaan.`,
    `**BFS:** seed URLs queue me; ek nikaalo, fetch karo, usme mile naye links queue me. Mera crawler queue + worker threads.`,
    `**Mera test-web (asli, local):** 10 host (port), 3000 pages, 70% links same host par; 15 ms latency. Asli internet jaisa nahi, **sirf kaam ka namuna.**`,
    `**Workers (asli):** **1 worker: 2995 pages, 49.1 s (61 pages/s); 8 workers: 6.6 s (452 pages/s)** = ~7.4 guna tez. Latency ke intezaar me workers baante.`,
    `**Dedup (asli):** visited-set ke saath **2995 pages me 0 duplicate fetch.** **Bina dedup (cap 5000):** 5000 fetch me **sirf 1975 alag, 3025 duplicate (60% bekaar)**; loops ki wajah se meri cap hi rok paayi.`,
    `**robots.txt (asli):** meri robots me Disallow /private/. Maanne par **837 links roke**; ignore karne par 3832 pages (private samet). Python ka robotparser use kiya.`,
    `**Politeness (asli):** ek host par 100 ms ka gap: **8 workers par 41 pages/s (73.5 s)**, jabki bina gap 452. Websites par bojh na dalne ka daam; host-wise queue se behtar kar sakte (theory).`,
    `**Dedup bade scale par (asli Bloom):** 10 lakh URL, 1% FP target: **1.20 MB, k=7, naapa false positive 1.02%, false negative 0.** Python set me ~56 MB+ (andaza). Bloom me "kabhi dekha" ke bajay "shayad dekha" aata, kuch URL chhoot sakte.`,
    `**Distributed crawl (theory, NAHI chalaya):** URL ko host-hash se alag machines me baanto taaki ek host ek hi machine se (politeness asaan) aur dedup bhi local.`,
    `**Seema:** ye ek synthetic web hai: spider traps, redirects, dynamic pages, kharab HTML, JS wale pages, tez/dheeme servers kuch nahi. **Asli crawler zyada mushkil.**`,
    `**Nahi chalaya:** asli internet, URL normalization, content dedup (simhash), JS rendering, scheduler priorities, kai machine.`,
    `**Galtiyan:** (1) **Dedup ke bina chalana (loops).** (2) **robots.txt ignore karna.** (3) **Ek host par bina gap ke bhaari requests.** (4) **Spider trap ka plan na hona.** (5) **Bloom ke false positive ko "pakka dekha" maan lena.**`
  ],
  code:{demo:false, src:`# Real crawler (Python threads) on my synthetic local web: 10 hosts x 300 pages, 8 links/page, 15 ms latency (NOT the internet)
# 1 worker 61 pages/s | 8 workers 452 pages/s | politeness 100 ms/host: 41 pages/s
# no dedup (cap 5000 fetches): 3025 duplicates (60%) | robots.txt blocked 837 /private/ links
# Bloom 1M URLs, 1% FP: 1.20 MB, measured FP 1.02%, FN 0
rp = urllib.robotparser.RobotFileParser(); rp.parse(robots_txt.splitlines())
if rp.can_fetch('*', url): fetch(url)`, note:NOTE},
  mistakes:[
    `**Dedup na lagana.** Mere test me 60% fetch bekaar, aur cap na ho to loop.`,
    `**robots.txt ignore karna.** 837 manaa links bhi fetch ho jaate.`],
  quiz:[
    {q:`Politeness kyu?`, a:`**Ek host par bahut tez requests se uska server dabta; robots.txt aur gap ka sammaan.**`},
    {q:`Bloom filter ka fayda aur daam?`, a:`**Bahut kam memory; par false positive (kuch naye URL chhoot sakte).**`}],
  recap:`Dak-survey analogy, BFS, test web, workers, dedup, robots, politeness, Bloom, distributed, seema, nahi chalaya, galtiyan.`,
  can:[`Web crawler ke mukhya hisse bata sakte ho.`, `Dedup aur politeness ka asar samjha sakte ho.`]},

{ i:6, icon:'mail', title:'Design Notification System — email/push/SMS, templates, fan-out, rate limiting, preferences',
  hook:`Ek event se email/push/SMS bhejna, user ki pasand ka dhyan rakhte hue. Mere asli Python simulation (1 lakh users, 3 channel): **pasand/quiet hours ke baad 1,10,014 messages (naive 3,00,000 nahi): email 59,206, push 42,358, SMS 8,450.** **Provider 10% fail, 2% worker crash: bina retry 90.13% delivered; 3 retry, bina idempotency 99.99% par 2,170 duplicate; 3 retry + idempotency key 99.99% aur 0 duplicate.** **Per-user cap 5/ghanta: 30,000 events me 20,005 (66.7%) roke.** Provider asli nahi.`,
  points:[
    `**Analogy:** school ka **notice-board + parent SMS + diary**: ek khabar teen tareeke, par parent ki pasand (SMS nahi, sirf diary) aur "shaanti ke ghante" ka dhyan.`,
    `**Pipeline (mera design):** event queue me, notification service preferences dekhe, channel-wise queue (email/push/SMS), alag worker har provider ke liye, status track.`,
    `**Preferences (asli sim):** 1 lakh users par ek campaign: **1,10,014 messages (email 59,206, push 42,358, SMS 8,450)** vs naive 3,00,000. Pasand maanne se ~63% bhejna bacha.`,
    `**Templates:** alag text ka dhaancha {name}, {order}; ek lakh baar render sasta: **Python str.format 20,58,067 msg/s** (ek core); asli kharcha provider call me.`,
    `**Provider fail aur retry (sim, 10% provider error, 2% worker crash):** **bina retry 99,151/1,10,014 (90.13%) delivered, 10,863 hamesha ke liye fail.**`,
    `**3 retry, par idempotency nahi:** delivered 99.99% (7 fail), par **2,170 duplicate bheje** (worker crash ke baad dobara). User ko do SMS.`,
    `**3 retry + idempotency key (sim):** delivered 99.99% (13 fail, random fark), **duplicate 0.** Har message ki unique key; pehle bheji ho to skip.`,
    `**Per-user rate limit (sim):** 2000 users par 30,000 events/ghanta, cap 5: **9,995 bheje, 20,005 (66.7%) roke, 1993 users cap tak.** Spam rokta; zaroori khabron ko alag priority do (mera suggestion).`,
    `**Fan-out ka masla:** ek event se lakhon messages; queue aur worker pool se baanto, provider ki rate limit ka dhyan.`,
    `**Priority:** OTP/payment alert turant, marketing baad me alag queue me; dono ek queue me ho to OTP phans sakta.`,
    `**Nahi chalaya:** asli provider (FCM/APNs/SMS gateway), device token expiry, bounce/unsubscribe handling, delivery receipts, templates localization. Numbers mere toy model ke.`,
    `**Galtiyan:** (1) **Retry bina idempotency (duplicate).** (2) **OTP aur marketing ek queue me.** (3) **Preferences/unsubscribe na maanna.** (4) **Provider ki rate limit anadekhi.** (5) **Toy simulation ke % ko asli maan lena.**`
  ],
  code:{demo:false, src:`# My own Python simulation (toy), no real providers. 100,000 users, 3 channels, preferences + quiet hours
# messages: 110,014 (email 59,206 | push 42,358 | sms 8,450) vs naive 300,000
# provider 10% error, 2% worker crash: no retry 90.13% | 3 retries no idempotency 99.99% + 2,170 duplicates | 3 retries + idempotency key 99.99%, 0 duplicates
# per-user cap 5/hour, 30,000 events / 2,000 users: 9,995 sent, 20,005 suppressed
if key in already_sent: return
provider.send(msg); already_sent.add(key)`, note:NOTE},
  mistakes:[
    `**Retry bina idempotency key.** Mere sim me 2,170 duplicate bheje gaye.`,
    `**OTP aur marketing ek hi queue.** Bheed me OTP der se pahunche.`],
  quiz:[
    {q:`Duplicate notification kaise roke?`, a:`**Har message ki unique idempotency key; pehle bheji ho to skip.**`},
    {q:`Fan-out kaise sambhalein?`, a:`**Channel-wise queue aur worker pool; provider ki rate limit ke andar.**`}],
  recap:`Notice-board analogy, pipeline, preferences, templates, provider fail, retry duplicate, idempotency, rate limit, fan-out, priority, nahi chalaya, galtiyan.`,
  can:[`Notification system ka design bata sakte ho.`, `Retry aur idempotency ka rishta samjha sakte ho.`]},

{ i:7, icon:'layers', title:'Design News Feed / Social Media Feed — write fanout vs read fanout, ranking, pagination',
  hook:`Feed me do mushkil: kaise banaye (push/pull) aur ranking ke saath pages kaise dein. Pichhle chapter ke asli Redis naap: **push 10,000 followers 101 ms, 2 lakh 2678 ms; padhna 0.09 ms; pull 200 followees 15.8 ms.** Ab naye naap: **pull me 200 followees x 100 posts ka top 20 heap-merge 0.04 ms vs sab sort 1.42 ms (parinaam same).** **Score se ranked feed me 30 naye top posts aane par offset pagination 30 repeat, keyset (score,id) 0 repeat.** Ranking model maine nahi chalaya.`,
  points:[
    `**Push (write fan-out):** post karte hi har follower ki timeline me daalo. **Asli (v95 Redis): 100 followers 2 ms, 10,000 par 101 ms, 2 lakh par 2678 ms; padhna 0.09 ms.**`,
    `**Pull (read fan-out):** padhte waqt followees ke posts jodo. **Asli (v95): 50 followees 4.0 ms, 200 par 15.8 ms, 1000 par 71.3 ms.**`,
    `**Hybrid:** aam log ke posts push, bade accounts ke pull. **Mera toy (v95): 0.41% posters (>=1000 followers) 78% push writes karte.** Dishaa, asli data nahi.`,
    `**Pull ka merge (asli, naya):** 200 followees x 100 posts; top 20 **heap merge (har list sorted) 0.04 ms vs sab jod ke sort 1.42 ms**, **parinaam same: True.** Sorted lists ko lazily merge karo.`,
    `**Ranking:** asli feed sirf samay se nahi, score (rishta, engagement) se. **Maine ranking model nahi chalaya**; neeche pagination ke liye mera simple score-order.`,
    `**Offset pagination (asli, mera sim):** 5 page scroll, 2 page ke baad **30 naye top-score posts aaye: offset me 30 posts dobara dikhe.** Naye posts upar aane se purane khisak jaate.`,
    `**Keyset pagination (asli):** "pichhle (score,id) ke baad ka" cursor: **0 repeat** (wahi 5 page, wahi 30 naye).`,
    `**Tiebreak zaroori (asli):** 10,000 posts, score 2 decimal tak: **9,899 adjacent jodi me equal score.** Cursor me **id** bhi, nahi to barabar score wale chhoot/dohraye jaate.`,
    `**Cache:** top-N feed har user ki list ya cache me; bahut active ke liye pehle se bana (push), baaki on-demand (pull).`,
    `**Freshness vs kharcha:** push se feed taaza par likhne ka bojh; pull se padhne ka bojh. Ranking ke saath bhi, naye post ko kab dikhana ek faisla.`,
    `**Nahi chalaya:** ranking model/ML, asli social graph, delete/edit post ka asar, block/mute, kai region. Numbers localhost ke.`,
    `**Galtiyan:** (1) **Sab par push (celebrity se likhne ki aandhi).** (2) **Offset pagination live feed par.** (3) **Cursor me tiebreak id na rakhna.** (4) **Sab posts sort karke top lena (merge ki jagah).** (5) **Toy follower data se threshold tay karna.**`
  ],
  code:{demo:false, src:`# Real/toy numbers: Redis push 10,000 followers 101 ms | 2 lakh 2678 ms ; pull merge 200 followees 15.8 ms (v95 chapter)
# New (Python): top 20 from 200 sorted lists x 100: heap merge 0.04 ms vs sort-all 1.42 ms (same result)
# 5 pages x 20, 30 new top-score posts after page 2: offset repeats 30 items | keyset (score,id) repeats 0
# 10,000 posts, scores 2 decimals: 9,899 adjacent equal-score pairs -> cursor must include id
top = list(islice(heapq.merge(*lists, reverse=True), 20))
page = [x for x in feed if (-x.score, x.id) > cursor][:20]`, note:NOTE},
  mistakes:[
    `**Live feed par offset pagination.** Naye posts aane par mere test me 30 repeat.`,
    `**Cursor me tiebreak id na rakhna.** Equal score par post chhoot ya dohra sakte.`],
  quiz:[
    {q:`Push aur pull ka farq?`, a:`**Push: post par follower timelines me likho; pull: padhte waqt followees se jodo.**`},
    {q:`Feed me keyset kyu?`, a:`**Naye posts aane par bhi repeat/chhoot nahi, aur gehrai se dheema nahi.**`}],
  recap:`Push, pull, hybrid, merge, ranking, offset, keyset, tiebreak, cache, freshness, nahi chalaya, galtiyan.`,
  can:[`Feed ke push/pull/hybrid ka design bata sakte ho.`, `Keyset pagination ka karan samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
