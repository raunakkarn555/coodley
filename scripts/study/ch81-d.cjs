// Stage 5.4 · Chapter c5-4-1 Classic System Design Problems · topics 12-15
const NOTE = 'Python 3.13, PostgreSQL 16, Redis (pichhle chapters), 2-core VM, localhost; sab data synthetic. Ye DESIGN/INTERVIEW practice page hai: ek "sahi" jawab ya judge nahi. Interview wale pages me jo tareeka likha hai wo "mera tareeka, naapi hui cheez nahi"; ganit wale hisse "andaza" (arithmetic), maine unhe chalaya nahi. Search autocomplete ke liye asli Elasticsearch/production trie, asli job schedulers (Airflow, Quartz, Temporal) NAHI chale. "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'search', title:'Design Search Autocomplete — trie, top K completions, real-time update, caching',
  hook:`Search box me type karte hi top suggestions. Mere asli Python naap (2 lakh synthetic queries, heavy-tail frequency, K=5): **prefix "k": brute scan 8.3 ms, sorted-list+bisect 22.89 ms, trie (har node par top-5) 0.2 us; prefix "karam": 3.6 ms, 0.01 ms, 0.3 us.** Teeno ke top-5 same. **Trie ki jagah: ~459 MB (Python objects) aur banne me 8.3 s.** **Prefix cache (LRU): 100 entries 31.1% hit, 1,000 par 67.9%, 10,000 par 93.7%.** Ye synthetic queries hain, asli search log nahi.`,
  points:[
    `**Analogy:** dictionary ke har page ke upar likha "is akshar se shuru hone wale top 5 shabd": aapko sab shabd nahi padhne, sirf upar dekhna.`,
    `**Requirement (mera design):** kuch ms me top 5 suggestions, popularity se; naye trending queries kuch der me; prefix badalte hi dobara.`,
    `**Brute scan (asli):** har query par sab string check: **"k" 8.3 ms, "ka" 6.4, "kar" 4.9, "karam" 3.6 ms** (2 lakh queries). Chhote data par theek, bahut traffic par nahi.`,
    `**Sorted list + bisect (asli):** prefix ka range binary search se, phir us range me top K: **"k": 22.89 ms (range bahut bada), "ka" 1.72, "kar" 0.10, "karam" 0.01 ms.** Chhote prefix par dheema, lambe par bahut tez.`,
    `**Trie + har node par top-K (asli):** query ke akshar chalo aur node ka top-5 lauta do: **0.2-0.3 us** (timeit: 0.26 us, sirf function; network nahi). Prefix kitna bhi chhota ho kaam wahi.`,
    `**Daam (asli):** build **8.3 s, ~459 MB** Python objects me 2 lakh queries (asli C/Rust me kam). Memory badhti, isliye bade scale par compress/shard.`,
    `**Sahi hai ya nahi (asli):** 300 random prefix par trie vs sorted-list: **3 list me alag** (barabar frequency wale ka order alag, mera tie-break), **top-5 frequencies me 0 farq.**`,
    `**Caching (asli, heavy-tail prefix traffic, 2 lakh requests, 11,658 distinct prefix):** LRU **100 entries 31.1% hit, 1,000 par 67.9%, 10,000 par 93.7%.** Chhota cache bhi bahut kaam.`,
    `**Real-time update (asli, chhota):** ek query ka count bahut badhane par us ke 8 nodes me top-5 badla, **170 us** (pehle run 70 us), aur wo ab top-5 me aaya. **Seema:** jo query top-5 se bahar girti usko dobara chunna rebuild maangta; maine wo nahi sambhala.`,
    `**Pipeline (mera design):** search logs jama, ghante/din ka batch se counts badhao, naya trie/top-K banao aur swap; trending ke liye chhota real-time layer (theory).`,
    `**Nahi chalaya:** asli search logs, typo-tolerance, personalization, kai shard par trie, Elasticsearch completion suggester, trending. Queries synthetic (syllable se bani).`,
    `**Galtiyan:** (1) **Har keystroke par DB LIKE query.** (2) **Chhote prefix par sorted-list range se top-K (22.89 ms).** (3) **Trie ki memory na ginna.** (4) **Real-time update me top-K se girne wale ka case bhoolna.** (5) **Synthetic naap ko asli log maan lena.**`
  ],
  code:{demo:false, src:`# Real (Python, 200,000 synthetic queries, heavy-tail freq, K=5), localhost, one core
# prefix 'k': brute 8.3 ms | sorted-list+bisect 22.89 ms | trie top-K 0.2 us ; prefix 'karam': 3.6 ms | 0.01 ms | 0.3 us ; same top-5
# trie build 8.3 s, ~459 MB (python objects) ; LRU prefix cache hit: 100 -> 31.1%, 1000 -> 67.9%, 10000 -> 93.7%
node = root
for ch in prefix:
    node = node.children.get(ch)
    if node is None: return []
return [q for f, q in node.top]      # top-K precomputed at every node`, note:NOTE},
  mistakes:[
    `**Har keystroke par DB LIKE query.** Mere naap me scan 3.6-8.3 ms har baar.`,
    `**Real-time update me top-K se girne wale ko bhoolna.** Mera simple update wahi nahi sambhalta.`],
  quiz:[
    {q:`Trie me har node par top-K kyu?`, a:`**Prefix ke baad turant jawab, poore subtree ko scan kiye bina (mera naap 0.2-0.3 us).**`},
    {q:`Cache kitna madad karta?`, a:`**Heavy-tail prefix traffic me chhota LRU bhi bahut (100 entries par 31.1%, 10,000 par 93.7%).**`}],
  recap:`Dictionary analogy, requirement, brute, sorted-list, trie top-K, daam, sahi-pan, cache, real-time update, pipeline, nahi chalaya, galtiyan.`,
  can:[`Trie se autocomplete ka design bata sakte ho.`, `Memory aur latency ka trade-off samjha sakte ho.`]},

{ i:13, icon:'clock', title:'Design Distributed Job Scheduler — at-least-once execution, partitioning, failure handling',
  hook:`Jobs ko kai workers me baant kar chalana, worker marne par bhi koi job khoye nahi. Asli PostgreSQL 16 test (2000 jobs, 4 worker processes, FOR UPDATE SKIP LOCKED, 1 s lease): **bina crash: 2000/2000 done, 0 duplicate. 10% crash points par plain at-least-once: 2000/2000 done, 0 lost, 102 duplicate executions, 190 jobs retried. Wahi crash par idempotent effect: 0 duplicate.** **Do scheduler instance bina coordination: 200 tick par 400 baar fire (200 duplicate); advisory lock se 200 (0 duplicate).**`,
  points:[
    `**Analogy:** **kaam ka board**: har karmchari ek chit uthata (claim), kaam karta, chit "done" karta. Kisi ne chit utha kar gayab ho jaye to kuch der baad chit wapas board par.`,
    `**Claim (asli, Postgres):** jobs table; worker "new ya lease khatam wale" me se **FOR UPDATE SKIP LOCKED** se ek utha kar status=running, lease 1 s. Do worker ek hi job nahi uthate.`,
    `**Throughput (asli, 5 ms ka job):** **1 worker 147 jobs/s, 2 workers 278, 4 workers 556** (2-core VM; idle-wait ghata kar). Workers badhane par lagbhag seedha badha (is chhote test me).`,
    `**Bina crash (asli):** 2000 jobs, 4 workers: **2000 done, 2000 executions, 0 duplicate, 0 retry.**`,
    `**Crash ke saath (asli, 10% crash points: kaam se pehle ya baad, done mark se pehle):** **2000/2000 done, kuch lost nahi, 2102 executions (102 duplicate), 190 jobs retried, max 3 attempts.** At-least-once ka seedha sabut: crash par job dobara.`,
    `**Idempotent effect (asli):** kaam ka asar "insert if not exists" se: **2000 done, 2000 executions, 0 duplicate** (jobs retried 188, max 4 attempts). Retry hue par asar ek baar.`,
    `**Lease ka tarka:** worker ko heartbeat/lease do; marne par lease khatam hote hi job dobara. Lease chhoti = jaldi recovery par asli lamba kaam beech me chheena ja sakta; lambi = der se recovery. (mera suggestion)`,
    `**Do scheduler instance (asli):** har ek 200 tick par "daily job" fire kare, **bina coordination: 400 baar fire (200 duplicate); pg_try_advisory_lock se 200 (0 duplicate).** Cron ke kai replica me ek hi fire karna.`,
    `**Partitioning (theory, NAHI naapa):** jobs ko key/hash se partition karke har worker ko partitions; ordering/affinity ke liye. Maine SKIP LOCKED hi napa.`,
    `**Failure sochna:** worker marna (lease), scheduler marna (leader election), DB marna (HA), poison job (baar baar fail: max attempts ke baad DLQ).`,
    `**Seema:** mera "crash" script ka random bahana (process ka continue), asli kill -9 ya network partition nahi. Lease ka waqt 1 s aur kaam 5 ms. **Airflow/Quartz/Temporal nahi chale.**`,
    `**Galtiyan:** (1) **Job idempotent na banana (at-least-once me duplicate).** (2) **Lease na rakhna (marne par job atka).** (3) **Kai scheduler replica me coordination nahi (double fire).** (4) **Poison job ka max attempts/DLQ na rakhna.** (5) **Mere crash-bahane ko asli failure maan lena.**`
  ],
  code:{demo:false, src:`-- Real: PostgreSQL 16, 2000 jobs, 4 worker processes, 1 s lease; "crash" = worker skips marking done (script), not kill -9
-- no crash: 2000 done, 0 dup | 10% crash points: 2000 done, 0 lost, 102 duplicate executions, 190 retried | idempotent effect: 0 dup
-- 1/2/4 workers: 147 / 278 / 556 jobs/s ; 2 schedulers x 200 ticks: no lock 400 fires, advisory lock 200 fires
update jobs set status='running', lease_until=now()+interval '1 second', attempts=attempts+1
 where id=(select id from jobs where status='new' or (status='running' and lease_until<now())
           order by id for update skip locked limit 1) returning id;`, note:NOTE},
  mistakes:[
    `**Job idempotent nahi.** Mere test me crash par 102 baar kaam dohra.`,
    `**Kai scheduler replica me coordination na karna.** Cron 400 baar fire hua, 200 chahiye tha.`],
  quiz:[
    {q:`At-least-once me duplicate kyu?`, a:`**Worker kaam ke baad done mark se pehle mara to lease khatam hone par job dobara chalta.**`},
    {q:`SKIP LOCKED ka kaam?`, a:`**Dusre worker ke uthaye hue job ko chhod kar agla uthana; do worker ek job nahi uthate.**`}],
  recap:`Board analogy, claim, throughput, bina crash, crash, idempotent, lease, do scheduler, partitioning, failure, seema, galtiyan.`,
  can:[`Job scheduler ka claim/lease design bata sakte ho.`, `At-least-once aur idempotency ka rishta samjha sakte ho.`]},

{ i:14, icon:'compass', title:'Interview framework — functional requirements → non-functional → high-level → deep dive → bottlenecks',
  hook:`System design interview ek **dhang ka kaam** hai: saval samjho, ginti karo, naksha banao, ek hissa gehrai se, phir bottleneck. **Ye page "mera tareeka" hai, naapi hui cheez nahi**: koi asli interview ya judge nahi. Neeche ka ganit mera udaharan hai (andaza, maine chalaya nahi): **10 crore naye URL/din = ~1,157 writes/s; 100:1 read ratio par ~1,15,741 reads/s; 5 saal x 500 byte = ~91.25 TB.** Pichhle pages ke asli naap sirf ye dikhane ke liye ki "ek component kitna jhel sakta" naapa ja sakta hai (mere sandbox ke).`,
  points:[
    `**Analogy:** ghar ka naksha banwana: pehle "kitne log, kitne kamre" (requirement), phir jagah ka hisaab, phir naksha, phir ek kamre ki detail, aur kamzor jagah.`,
    `**Step 1: Functional requirements.** "System kya karega?" 3-4 saaf kaam (URL shortener: banao, redirect, alias). Jo nahi karega wo bhi bolo (scope).`,
    `**Step 2: Non-functional.** Latency, availability, consistency, scale, durability. "Redirect <100 ms, 99.9%, thoda stale chalega" jaise. (mera sujhav)`,
    `**Step 3: Andaza (capacity), mera udaharan:** 10 crore URL/din / 86,400 s = **~1,157 writes/s**; 100:1 reads par **~1,15,741/s**; peak 3x maane to ~3,472 writes/s aur ~3.5 lakh reads/s. **5 saal x 365 x 10 crore x 500 byte = ~91.25 TB.** (ye mera arithmetic, maine kuch chalaya nahi)`,
    `**Step 4: API aur data model.** 2-3 endpoint (POST /shorten, GET /{code}) aur table/KV ka shape. Chhota rakho.`,
    `**Step 5: High-level naksha.** Client, load balancer, service, cache, DB, queue. Box aur teer; har box ek line me kyu.`,
    `**Step 6: Deep dive.** Interviewer ya aap sabse mushkil hissa chuno (ID generation, feed fan-out, rate limit) aur options, trade-off, numbers do.`,
    `**Step 7: Bottleneck aur failure.** Single point of failure, hot key, DB bhaar, replica lag; har ek ka upay.`,
    `**Numbers ke baare me:** pichhle pages ke "asli" naap (Redis GET 65 us, Postgres keyset 0.18 ms) **mere sandbox ke hain**; interview me bolne ke liye "andaza" ki tarah, apne hardware ke naap jaisa nahi.`,
    `**Seekhne ka tareeka:** har classic design ko 45 minute me bolna practice karo; time ka batwara (5 min requirement, 5 min ginti, 10 min naksha, 20 min deep dive, 5 min bottleneck) **mera sujhav hai.**`,
    `**Nahi chalaya:** koi asli interview, interviewer ki pasand, kisi company ki rubric, mock feedback. Ye ek dhang hai, pakka formula nahi. **Verify karo** apne target company ke format se.`,
    `**Galtiyan:** (1) **Seedha naksha bina requirement poochhe.** (2) **Ginti na karna ya andaze ko pakka bolna.** (3) **Har cheez par gehri detail (time khatam).** (4) **Trade-off na batana, sirf "ye use karenge".** (5) **Bottleneck/failure par chup rehna.**`
  ],
  code:{demo:false, src:`# Interview framework = MY approach, not measured. Example arithmetic (andaza, assumptions are mine):
# writes/s   = 100,000,000 / 86,400            = ~1,157
# reads/s    = writes/s x 100                   = ~115,741   (peak x3 ~ 347,000)
# storage 5y = 100,000,000 x 365 x 5 x 500 B    = ~91.25 TB
1. Functional  2. Non-functional  3. Estimates  4. API + data model  5. High-level  6. Deep dive  7. Bottlenecks + trade-offs`, note:NOTE},
  mistakes:[
    `**Requirement poochhe bina naksha.** Galat cheez par gehrai ho sakti.`,
    `**Ginti ko pakka bolna.** Ye andaza hai; assumptions bolkar do.`],
  quiz:[
    {q:`Interview ka pehla kadam?`, a:`**Functional requirements aur scope saaf karna.**`},
    {q:`Ginti kyu?`, a:`**Design ke bade faisle (cache, shard) scale ke andaze se aate hain; assumptions saaf bolo.**`}],
  recap:`Naksha analogy, functional, non-functional, ginti, API, high-level, deep dive, bottleneck, numbers, seekhna, nahi chalaya, galtiyan.`,
  can:[`System design interview ke saat kadam bata sakte ho.`, `Back-of-envelope ginti kar sakte ho.`]},

{ i:15, icon:'users', title:'Interview: Walk me through designing Twitter\'s home timeline.',
  hook:`Ye ek **interview jawab ka namuna** hai, "mera tareeka, naapi hui cheez nahi": koi interviewer ya judge nahi chala. Jo numbers hain wo pichhle chapter ke asli sandbox naap hain (Redis 7.0.15, localhost) aur mere toy sim: **push: 100 followers 2 ms, 10,000 par 101 ms, 2 lakh par 2678 ms; padhna LRANGE 0.09 ms; pull: 50 followees 4.0 ms, 200 par 15.8 ms, 1000 par 71.3 ms; toy heavy-tail me 0.41% posters 78% push writes karte.** Asli Twitter kaise karta wo maine nahi dekha.`,
  points:[
    `**Step 1: Requirement (mera jawab).** Functional: tweet karo, follow karo, home timeline dekho (followees ke tweets, taaze pehle). Non-functional: padhna bahut zyada, timeline <200 ms, thoda purana chalega (eventual).`,
    `**Step 2: Andaza (mere maane hue numbers).** Maan lo 20 crore users, 5 crore daily active, har ko ~10 baar timeline kholna: ~50 crore reads/din ~ **5,800 reads/s** (50 crore/86,400); tweets 10 crore/din ~1,157 writes/s. Padhna ~5x. (andaza, chalaya nahi)`,
    `**Step 3: Do rasta, push aur pull.** Push: tweet par followers ki timeline me likho. Pull: padhte waqt followees ke tweets jodo.`,
    `**Push ke naap (asli, Redis):** **100 followers 2 ms, 10,000 par 101 ms, 2,00,000 par 2678 ms;** timeline padhna **LRANGE 0.09 ms.** (1 crore followers par ~50 guna, andaza, chalaya nahi.)`,
    `**Pull ke naap (asli, Redis):** **50 followees 4.0 ms, 200 par 15.8 ms, 1000 par 71.3 ms** (pipelined fetch + merge). Followees badhne par padhna dheema.`,
    `**Faisla: hybrid (mera).** Aam accounts push, bade (celebrity) pull. **Mera toy heavy-tail data: 0.41% posters (>=1000 followers) 78% push writes; 10,000+ wale 0.06% posters 59.6%; 1 lakh+ 0.01% posters 27.0%.** Threshold apne data se nikaalo.`,
    `**Deep dive 1: timeline ki list.** Har user ki fixed-size list (mera Redis test me LTRIM 800), taaki memory bandhi rahe; purane tweets DB se.`,
    `**Deep dive 2: pagination.** Cursor (id/score + tiebreak), offset nahi: naye tweets aane par offset se repeat (pichhle page ke naap: 30 repeat vs keyset 0).`,
    `**Deep dive 3: ranking (mera sujhav).** Pehle samay-order; baad me score; ranking ke liye alag service. **Maine ranking nahi chalayi.**`,
    `**Bottleneck aur failure:** hot celebrity tweet (pull + cache), fan-out queue ka peeche padna (queue depth monitor), Redis memory (list ka size), tweet delete par timelines se hatana (alag kaam).`,
    `**Kya main interview me kehta/nahi kehta:** "Mere numbers sandbox ke hain, asli hardware par naap lunga" kehna sahi; "Twitter yahi karta" kehna galat (maine nahi dekha). **Verify karo** apni taiyari me asli engineering blogs se.`,
    `**Galtiyan:** (1) **Sirf push ya sirf pull bol dena (celebrity bhool).** (2) **Offset pagination.** (3) **Numbers ko "asli Twitter ke" kehna.** (4) **Delete/edit/block ka asar na sochna.** (5) **Is page ko ekmatra sahi jawab maan lena.**`
  ],
  code:{demo:false, src:`# Interview answer = MY approach (not measured against an interviewer). Numbers come from earlier sandbox runs (Redis 7.0.15, localhost):
# push one tweet: 100 followers 2 ms | 10,000: 101 ms | 200,000: 2678 ms ; read pushed timeline LRANGE 0.09 ms
# pull: merge 50 followees 4.0 ms | 200: 15.8 ms | 1000: 71.3 ms ; my toy heavy-tail: 0.41% of posters make 78% of push writes
# estimate (assumptions mine): 500M reads/day / 86,400 = ~5,800/s ; 100M tweets/day = ~1,157/s
LPUSH tl:{follower} {tweet_id}; LTRIM tl:{follower} 0 799        # push for normal accounts
# celebrities: pull at read time and merge`, note:NOTE},
  mistakes:[
    `**Sirf push ya sirf pull.** Celebrity par push likhne ki aandhi; sab par pull padhna dheema.`,
    `**Apne sandbox numbers ko "asli Twitter" ka kehna.** Wo maine nahi dekha.`],
  quiz:[
    {q:`Hybrid kyu?`, a:`**Aam accounts push (padhna tez), celebrity pull (likhne ki aandhi se bachaav).**`},
    {q:`Timeline me pagination kaisa?`, a:`**Cursor (keyset), offset nahi; naye tweets aane par repeat nahi.**`}],
  recap:`Requirement, andaza, push-pull, push naap, pull naap, hybrid, list, pagination, ranking, bottleneck, kya kehna, galtiyan.`,
  can:[`Home timeline ka hybrid design samjha sakte ho.`, `Numbers ko sahi dang se (andaza vs naapa) bol sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
