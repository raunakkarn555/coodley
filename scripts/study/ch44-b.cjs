// Stage 3.2 · Chapter c3-2-2 Redis · topics 4-7
const NOTE = 'Sab output asli redis-server 7.0.15 par (redis-cli) chale. Naye/purane Redis ya Valkey me command ya default alag ho sakta hai: verify karo.';
module.exports = [
{ i:4, slug:'list-commands-lpush-rpush-lpop-rpop-lrange-blpop-queues-stacks', icon:'list', title:'List commands — LPUSH, RPUSH, LPOP, RPOP, LRANGE, BLPOP — queues, stacks',
  hook:`List = **dono sire se khula dibba**: **line me khade log** (queue) ya **plates ka dher** (stack). **LPUSH/RPUSH** jodo, **LPOP/RPOP** nikalo, **BLPOP** "khaali hai to intezaar karo". Asli me **LPUSH a b c ka kram ulta aaya (c, b, a)**, aur **list khaali hote hi key gayab** dekha.`,
  points:[
    `**Push/Pop:** [[LPUSH q a b c]] (**baayein se, ek-ek karke**) -> list **c, b, a** (asli me; **aakhri jodi cheez sabse aage**). [[RPUSH q d]] -> **c, b, a, d** (daayein se jode). [[LPOP q]] -> **c**, [[RPOP q]] -> **d.** **Count ke saath:** [[LPOP q 2]] -> **b, a** (asli me, Redis 6.2+, verify karo).`,
    `**LRANGE (dekhna):** [[LRANGE q 0 -1]] -> **poori list** (**-1 = aakhri**). [[LRANGE q 1 2]] -> beech ke do (asli me **2, 3**; **dono sire shaamil**). [[LINDEX q -1]] -> aakhri. [[LLEN q]]. **Bahut badi list par LRANGE 0 -1 mat** (sab ek saath).`,
    `**Queue vs stack:** **Queue (pehle aaya pehle gaya, FIFO):** **RPUSH + LPOP** (ya LPUSH + RPOP). **Stack (aakhri aaya pehle gaya, LIFO):** **LPUSH + LPOP.** **Latest-N (recent activity):** [[LPUSH recent x]] + [[LTRIM recent 0 99]] (**sirf pichhle 100 rakho**).`,
    `**Khaali list = key gayab (asli me):** [[RPUSH ql a]] -> [[LPOP ql]] -> a, phir [[EXISTS ql]] = **0.** **Khaali list ka koi vajood nahi** (hash/set/zset me bhi aisa). **[[LPOP]] khaali par nil.** **[[LPUSHX]]** (**sirf list maujood ho tabhi push**): asli me na-maujood par **0**, list nahi bani.`,
    `**BLPOP / BRPOP (intezaar karke pop):** [[BLPOP w 3]] -> **3 sec tak intezaar**, kuch aaya to **(key, value)** (asli me **w, job1** jab doosre ne beech me RPUSH kiya), nahi aaya to **nil** (asli me khaali list par 1 sec baad nil). **Kaam:** **worker loop bina baar-baar poochhe** (busy-polling nahi). **Timeout 0 = hamesha intezaar.** **Ek connection ek BLPOP me atakta**: **alag connection chahiye** worker ke liye.`,
    `**Beech me badlav:** [[LSET q 0 X]] (index par badlo, OK), [[LINSERT q BEFORE 3 2.5]] (element ke pehle; asli me nayi lambai 6), [[LREM q 1 X]] (**count 1 = pehla X hatao**; asli me 1), [[LTRIM q 0 2]] (**sirf 0..2 rakho**), [[LPOS q 2.5]] (jagah, asli me 0). **Beech ke operations dheeme (O(N))**; **sire par O(1).**`,
    `**LMOVE / RPOPLPUSH (surakshit queue ka buniyaad):** [[LMOVE jobs jobs:processing LEFT RIGHT]] -> **ek list se nikal kar doosri me atomic** (asli me j1 "processing" me gaya). **Kaam khatam par [[LREM jobs:processing 1 j1]]** (ack). **Crash ho to job "processing" me bacha, kho nahi gaya.** **Seedhe LPOP me worker crash = job kho gaya.** (Isi par BullMQ jaise tools bane, **Streams aur behtar**: topic 11.)`,
    `**Seemayein:** **lambi list ke beech ka index dheema**, **list ek key ka hissa: cluster me poori list ek hi node par.** **Kitne elements:** 2^32 tak (docs), par **chhoti rakho** (LTRIM). **Priority queue ke liye sorted set.** **Reliability (ack, retry, consumer groups) ke liye Streams ya BullMQ.**`,
    `**WRONGTYPE aur type:** [[SET str s]]; [[LPUSH str x]] -> **WRONGTYPE** (asli me). **List ka type "list", encoding "quicklist"** (asli me).`,
    `**Kab list:** **simple job queue, recent items, undo stack, chat ke pichhle N messages.** **Nahi:** **unique chahiye (set), score se kram (sorted set), ack/retry chahiye (stream), beech me search.**`,
    `**Galtiyan:** (1) **LPUSH a b c ka kram ulta samajhna (c,b,a).** (2) **LRANGE 0 -1 badi list par.** (3) **Seedhe LPOP se job uthana (crash = job gaya).** (4) **BLPOP ko usi connection par jo baaki kaam karti.** (5) **Beech wale operations bade list par.** (6) **Bina LTRIM ke recent list badhne dena.** (7) **Queue ke liye RPUSH+RPOP (stack ban gaya).** (8) **Khaali list ka key bachne ki umeed.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
LPUSH q a b c ; LRANGE q 0 -1          # c b a         (aakhri jodi cheez aage)
RPUSH q d ; LRANGE q 0 -1              # c b a d
LPOP q ; RPOP q ; LPOP q 2             # c ; d ; b a
LLEN q                                 # 0   (khaali list: key gayab)

RPUSH q 1 2 3 4 5 ; LRANGE q 1 2       # 2 3
LINDEX q -1                            # 5
LSET q 0 X ; LINSERT q BEFORE 3 2.5    # OK ; 6
LREM q 1 X ; LTRIM q 0 2 ; LRANGE q 0 -1     # 1 ; OK ; 2 2.5 3
LPOS q 2.5                             # 0

BLPOP empty 1                          # (nil)   1 sec baad
BLPOP w 3                              # w job1  (jab doosre ne RPUSH w job1 kiya)
RPUSH ql a ; LPOP ql ; EXISTS ql       # 1 ; a ; 0
LPUSHX nokey a ; EXISTS nokey          # 0 ; 0

RPUSH jobs j1 j2 ; LMOVE jobs jobs:processing LEFT RIGHT    # j1
LRANGE jobs:processing 0 -1            # j1
LREM jobs:processing 1 j1              # ack: processing khaali
SET str s ; LPUSH str x                # WRONGTYPE ...`, note:NOTE},
  mistakes:[
    `**Job ko seedhe LPOP se uthana.** Worker crash ho to job kho jaata hai; LMOVE se processing list me rakho aur kaam ke baad LREM se ack do (ya Streams/BullMQ).`,
    `**LPUSH a b c ka kram seedha maan lena.** Asli me list c, b, a bani (har push baayein sire par); queue ke liye RPUSH + LPOP rakho.`],
  quiz:[
    {q:`Queue aur stack list se kaise?`, a:`**Queue:** RPUSH + LPOP. **Stack:** LPUSH + LPOP. Latest-N: LPUSH + LTRIM.`},
    {q:`BLPOP kyu?`, a:`**Khaali list par intezaar** (timeout tak), item aate hi mil jaata; worker ko baar-baar poochhna nahi padta. Alag connection par chalao.`}],
  recap:`LPUSH/RPUSH (kram), LPOP/RPOP (+count), LRANGE (0 -1), LLEN/LINDEX. Queue vs stack. Khaali list = key gayab. BLPOP. LSET/LINSERT/LREM/LTRIM/LPOS. LMOVE reliable queue. Seemayein.`,
  can:[`List se queue, stack aur latest-N feed bana sakte ho.`, `BLPOP aur LMOVE se simple surakshit worker queue ka dhancha samajhte ho.`]},

{ i:5, slug:'set-commands-sadd-srem-smembers-sismember-sinterstore-sunion-sdiff', icon:'layers', title:'Set commands — SADD, SREM, SMEMBERS, SISMEMBER, SINTERSTORE, SUNION, SDIFF',
  hook:`Set = **unique cheezon ka thaila, bina kram ke**, jaise **cricket team ke 11 khilaadi** (koi dohra nahi). Khaas taqat: **set ka ganit**: **common (inter), milaan (union), antar (diff)**. Asli me **dohra SADD, SINTER, SUNION, SDIFF, SPOP, SMOVE** chalaye, aur dekha **natije ka kram tay nahi**.`,
  points:[
    `**SADD / SREM:** [[SADD s1 a b c]] -> **3** (**kitne NAYE jude**). [[SADD s1 a d]] -> **1** (a pehle se tha, sirf d juda: **dohra nahi**). [[SREM s1 a z]] -> **1** (asli me **kitne asli me hate**; z tha hi nahi). **Set me ek cheez ek hi baar.**`,
    `**SMEMBERS / SCARD / SISMEMBER:** [[SMEMBERS s1]] -> **saare elements, kram tay nahi** (asli me b, a, d, c jaisa ulta-seedha). [[SCARD s1]] -> **4** (ginti). [[SISMEMBER s1 a]] -> **1/0** (**tez, O(1)**). [[SMISMEMBER s1 a z]] -> **1, 0** (**kai ek saath**, Redis 6.2+, asli me chala). **Bade set par SMEMBERS bhaari: [[SSCAN]].**`,
    `**Common (SINTER):** s1 = {b, c, d}, s2 = {c, d, e}. [[SINTER s1 s2]] -> **c, d** (**dono me**; asli me d, c: kram nahi pakka). **Mutual friends, "dono ko pasand".**`,
    `**Milaan (SUNION):** [[SUNION s1 s2]] -> **b, c, d, e** (sab, dohra nahi).`,
    `**Antar (SDIFF):** [[SDIFF s1 s2]] -> **b** (**s1 me par s2 me nahi**); [[SDIFF s2 s1]] -> **e.** **Kram mayne rakhta** (A-B aur B-A alag). **Kaam: "jo maine dekha par tumne nahi", "naye users jo pichhli list me na the".**`,
    `**STORE versions:** [[SINTERSTORE s3 s1 s2]] -> **natija naye set me, ginti 2**; [[SUNIONSTORE s4 s1 s2]] -> 4 (asli me). **Kaam:** **baar-baar wahi ganit na ho, natija save** (cache jaisa).`,
    `**SPOP / SRANDMEMBER / SMOVE:** [[SPOP s4]] -> **ek random hatakar wapas** (lucky draw; asli me b aaya aur ginti 4 se 3). [[SRANDMEMBER s4 2]] -> **do random, bina hataye.** [[SMOVE s1 s2 b]] -> **ek set se doosre me atomic** (asli me 1). [[SINTERCARD 2 s1 s2]] -> **sirf common ki ginti** (Redis 7.0, asli me 2).`,
    `**Integer set (asli me):** [[SADD nums 3 1 2 10]] -> [[SMEMBERS nums]] -> **1, 2, 3, 10 (sorted!)** aur [[OBJECT ENCODING nums]] = **intset** (sirf integers ho to **kam memory, sorted**). **Par ise "sorted" ki guarantee mat maano**: ek text jodte hi encoding badal jaati, kram tay nahi (docs).`,
    `**Kab set:** **tags (post ke tags), unique visitors (chhota scale; bada ho to HyperLogLog), online users, "kisne like kiya" (dohra nahi), mutual friends/followers, blocklist/allowlist, tag-based cache invalidation (agle chapter).** **Nahi:** **kram chahiye (list/zset), score chahiye (zset).**`,
    `**Seema/dhyan:** **SMEMBERS/SINTER bade sets par bhaari** (O(N)); **cluster me inter/union ke sabhi keys ek hi slot (hash tag, topic 14)**; **set ke andar object nahi, sirf string.** **Bahut bade set ka ganit server rok sakta.**`,
    `**Galtiyan:** (1) **SMEMBERS ke kram par bharosa.** (2) **SADD ke return ko "total" maan lena (naye ginti).** (3) **SDIFF ka kram ulta.** (4) **Bade set par SMEMBERS/SINTER.** (5) **Cluster me alag slots ke sets ka ganit (CROSSSLOT).** (6) **Pakki unique ginti ke liye bahut bada set (memory).** (7) **Set me kram chahiye par set liya.** (8) **SPOP aur SRANDMEMBER ko ek jaisa maan lena.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
SADD s1 a b c ; SADD s1 a d            # 3 ; 1   (a dohra nahi juda)
SMEMBERS s1 ; SCARD s1                 # (kram tay nahi) a b c d ; 4
SISMEMBER s1 a ; SMISMEMBER s1 a z     # 1 ; 1 0
SREM s1 a z                            # 1   -> s1 = {b, c, d}
SADD s2 c d e
SINTER s1 s2                           # c d     (dono me)
SUNION s1 s2                           # b c d e
SDIFF s1 s2 ; SDIFF s2 s1              # b ; e
SINTERSTORE s3 s1 s2 ; SUNIONSTORE s4 s1 s2     # 2 ; 4
SPOP s4 ; SCARD s4                     # (koi ek random, jaise b) ; 3
SMOVE s1 s2 b ; SINTERCARD 2 s1 s2     # 1 ; 2
SADD nums 3 1 2 10 ; SMEMBERS nums     # 1 2 3 10
OBJECT ENCODING nums                   # intset`, note:NOTE},
  mistakes:[
    `**SMEMBERS ya SINTER ke natije ke kram par bharosa karna.** Set ka kram tay nahi (asli me alag-alag aaya); kram chahiye to sorted set ya list.`,
    `**Bahut bade set par SMEMBERS ya SINTER chalana.** Ye O(N) hain aur server ko rok dete hain; SSCAN ya SINTERCARD/chhote sets use karo.`],
  quiz:[
    {q:`SINTER, SUNION, SDIFF?`, a:`**SINTER:** dono me common. **SUNION:** sab milakar (dohra nahi). **SDIFF A B:** A me par B me nahi (kram mayne rakhta).`},
    {q:`SADD ka return kya?`, a:`**Kitne naye elements jude** (dohra nahi count hota). Asli me SADD s1 a d -> 1.`}],
  recap:`SADD (naye ginti)/SREM. SMEMBERS (kram nahi)/SCARD/SISMEMBER/SMISMEMBER. SINTER/SUNION/SDIFF (+STORE, SINTERCARD). SPOP/SRANDMEMBER/SMOVE. intset. Kab set. Seemayein.`,
  can:[`Set se unique data aur common/milaan/antar ke kaam kar sakte ho.`, `Set ke kram aur size ke jaal pehchaan sakte ho.`]},

{ i:6, slug:'sorted-set-zadd-zrange-zrangebyscore-zrank-zincrby-zpopmin-leaderboards', icon:'trend', title:'Sorted Set — ZADD, ZRANGE, ZRANGEBYSCORE, ZRANK, ZINCRBY, ZPOPMIN — leaderboards',
  hook:`Sorted set = **set jisme har member ka score**, aur **hamesha score se sorted**. **IPL points table** jaisa: team ka naam (member), points (score), table apne aap kram me. **Leaderboard, top-10, priority queue, time-line.** Asli me **ZADD, ZRANGE (WITHSCORES), ZREVRANGE, ZRANK, ZINCRBY, ZRANGEBYSCORE, ZPOPMIN, ZUNIONSTORE** chalaye, aur **barabari par naam ke kram** ka niyam dekha.`,
  points:[
    `**ZADD:** [[ZADD lb 100 asha 250 ravi 175 meera]] -> **3** (**score pehle, member baad me**: galat kram ka aam jaal). **Member unique**; **dobara ZADD to score update.** **Score kisi bhi number** (decimal, negative).`,
    `**Padhna (kram se):** [[ZRANGE lb 0 -1]] -> **score ke badhte kram me: asha, meera, ravi** (asli me). [[ZRANGE lb 0 -1 WITHSCORES]] -> **asha 100, meera 175, ravi 250.** **Ulta (top pehle):** [[ZREVRANGE lb 0 -1 WITHSCORES]] ya Redis 6.2+ me [[ZRANGE lb 0 -1 REV WITHSCORES]] (**asli me dono: ravi 250, meera 175, asha 100**). **Top-3: [[ZREVRANGE lb 0 2 WITHSCORES]]** (0..2 = pehle teen).`,
    `**Rank aur score:** [[ZRANK lb ravi]] -> **2** (**0 se shuru**, kam score = chhota rank), [[ZREVRANK lb ravi]] -> **0** (**top par = rank 0**; leaderboard me "mera number" ke liye +1 karo). [[ZSCORE lb meera]] -> 175. **Na-maujood member par nil** (asli me [[ZRANK nokey a]] nil).`,
    `**ZINCRBY (score badhao):** [[ZINCRBY lb 100 asha]] -> **200** (asli me; **member na ho to naya, score 100 se**). **Game me points jodna.** **Atomic.**`,
    `**Score ki range:** [[ZRANGEBYSCORE lb 100 200]] -> meera, asha (**dono sire shaamil**; asli me kram score ke hisaab se meera 175 phir asha 200 hua: **asha ab 200 hai**). **Alag sire ko "chhodna":** [[ZRANGEBYSCORE lb (100 +inf]] (**( = strictly zyada, +inf = anant**). **Naya tareeka (Redis 6.2+):** [[ZRANGE lb 150 300 BYSCORE]] (asli me chala). [[ZCOUNT lb 100 200]] -> **2** (ginti). **Kaam: "100-200 points wale", "pichhle ghante ke events" (score = time).**`,
    `**Pop (nikalna):** [[ZPOPMIN lb]] -> **sabse kam score wala hatakar** (asli me meera 175), [[ZPOPMAX lb]] -> **sabse zyada** (ravi 250). **Priority queue:** score = priority, **ZPOPMIN se agla kaam.** **Blocking: BZPOPMIN** (docs).`,
    `**ZADD ke flags (asli me):** [[NX]] (**sirf naya member**): [[ZADD lb NX 5 asha]] -> **0** (asha pehle se, badla nahi). [[XX]] (**sirf maujood**), [[GT]] (**naya score bada ho tabhi**: [[ZADD lb GT 3 asha]] kuch nahi badla), [[LT]], [[CH]] (**return me badle hue bhi ginti**: [[ZADD lb XX CH 9 asha]] -> **1**). **Default ZADD return = sirf NAYE ginti, update par 0** (HSET jaisa).`,
    `**Barabar score ka niyam (asli me):** [[ZADD tie 1 b 1 a 1 c]] -> [[ZRANGE tie 0 -1]] -> **a, b, c**: **score barabar to member ke naam ke kram (alphabetical, bytes) se.** **Isliye tie-breaker** ke liye score me chhoti cheez jodo ya naam sochkar rakho. [[ZRANGEBYLEX]] ([[- +]]) **sirf tab jab sab score barabar** (naam ke kram me range).`,
    `**Hatana aur milaana:** [[ZREM lb asha]] (member hata), [[ZREMRANGEBYSCORE lb 0 10]] (**score range hata**; asli me 1), [[ZCARD]] (ginti). **Milana:** [[ZUNIONSTORE z3 2 z2 tie]] -> **score jod kar** (asli me c 1, a 1+1 = 2, b 1+2 = 3; **[[ZINTERSTORE]]** common). **Do leaderboards ka jod, ya weights ke saath** (docs).`,
    `**Galat input (asli me):** [[ZADD lb abc x]] -> **"ERR value is not a valid float".** **Score hamesha number** (aur **bahut bade integer par float ki seema: 2^53 ke upar saaf nahi**, docs; time-ms score theek).`,
    `**Time-line / sliding window:** **score = unix time**, [[ZADD events 1730000000 id]], **purane hatao [[ZREMRANGEBYSCORE events 0 (now-60)]]**, **ginti [[ZCARD]]** (rate limit ka sliding window, topic 15).`,
    `**Galtiyan:** (1) **ZADD me member aur score ulta (score pehle).** (2) **Rank 0 se, "#1" dikhane ko +1 bhoolna.** (3) **ZRANGE aur ZREVRANGE ka kram ulta.** (4) **Barabar score ka kram na sochna.** (5) **ZADD ke return se update/naya ginti ulta samajhna.** (6) **Bahut bade leaderboard ka poora ZRANGE.** (7) **Cluster me kai zsets ka union bina hash tag.** (8) **Score ko text bhejna.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
ZADD lb 100 asha 250 ravi 175 meera          # 3     (SCORE pehle, member baad me)
ZRANGE lb 0 -1 WITHSCORES                    # asha 100 meera 175 ravi 250
ZRANGE lb 0 -1 REV WITHSCORES                # ravi 250 meera 175 asha 100   (ZREVRANGE bhi)
ZRANK lb ravi ; ZREVRANK lb ravi             # 2 ; 0     (0 se shuru)
ZSCORE lb meera                              # 175
ZINCRBY lb 100 asha                          # 200
ZREVRANGE lb 0 0 WITHSCORES                  # ravi 250     (top-1)
ZRANGEBYSCORE lb 100 200                     # meera asha
ZRANGEBYSCORE lb (100 +inf                   # meera asha ravi   ( = strictly zyada)
ZRANGE lb 150 300 BYSCORE                    # meera asha ravi
ZCOUNT lb 100 200 ; ZCARD lb                 # 2 ; 3
ZPOPMIN lb ; ZPOPMAX lb                      # meera 175 ; ravi 250

ZADD lb NX 5 asha                            # 0   (pehle se hai)
ZADD lb XX CH 9 asha                         # 1   (CH: badle hue ginti)
ZADD tie 1 b 1 a 1 c ; ZRANGE tie 0 -1       # a b c   (barabar score: naam ke kram se)
ZADD z2 1 a 2 b ; ZUNIONSTORE z3 2 z2 tie ; ZRANGE z3 0 -1 WITHSCORES    # c 1 a 2 b 3
ZRANK nokey a                                # (nil)
ZADD lb abc x                                # ERR value is not a valid float`, note:NOTE},
  mistakes:[
    `**ZADD me member pehle aur score baad me likhna.** Syntax ZADD key score member hai; ulta likha to "not a valid float" error ya galat data.`,
    `**Barabar score wale members ka kram apne aap "pehle aaya pehle" maan lena.** Asli me wo naam ke akshar-kram me aaye; tie-breaker alag se sochna padta hai.`],
  quiz:[
    {q:`Leaderboard ke top-3 kaise?`, a:`**ZREVRANGE lb 0 2 WITHSCORES** (ya ZRANGE ... REV). Rank 0 se shuru, mera rank = ZREVRANK + 1. Score badhane ko ZINCRBY.`},
    {q:`Priority queue sorted set se?`, a:`Score = priority; **ZPOPMIN** se sabse kam score (sabse zaroori) wala kaam utha lo; blocking ke liye BZPOPMIN.`}],
  recap:`ZADD score member (naye ginti), ZRANGE (+REV, WITHSCORES, BYSCORE), ZRANK/ZREVRANK 0-based, ZSCORE, ZINCRBY, ZCOUNT, ZPOPMIN/MAX, flags NX/XX/GT/LT/CH, tie = naam kram, ZREM/ZREMRANGEBYSCORE, ZUNIONSTORE, sliding window.`,
  can:[`Sorted set se leaderboard, priority queue aur time-line bana sakte ho.`, `ZADD ke syntax, rank aur tie ke jaal samjhte ho.`]},

{ i:7, slug:'caching-patterns-cache-aside-write-through-write-behind-read-through', icon:'zap', title:'Caching patterns — cache-aside, write-through, write-behind, read-through',
  hook:`Database ka **slow kaam** (bhaari query) baar-baar na karo; **jawab Redis me rakho.** Par **kaun kab cache bharega** ke 4 tareeke. **Chai ki dukaan ka vichar:** roz wahi sawaal ("sugar?") ka jawab **dimaag (cache)** me, baar-baar **godaam (database)** nahi. Asli me **PostgreSQL ki bhaari query (~110 ms) cache hit par ~0.28 ms**, aur **stampede me 20 request = 20 database call, lock lagakar sirf 1.**`,
  points:[
    `**Cache-aside (lazy loading, sabse aam):** **app khud sambhalta**: (1) **cache me dekho (GET).** (2) **mila (HIT) to wapas.** (3) **na mila (MISS) to database se lo, cache me rakho (SET EX), wapas.** **Asli me (Python + PostgreSQL 16, 20 lakh rows par sum/count):** **pehli baar MISS ~110 ms**, **agli baar HIT ~0.28 ms** (**~400 guna tez**). **Fayda:** sirf maanga hua data cache me, cache mare to app chalta. **Keemat:** **pehli request dheemi (cold)**, **data purana ho sakta (TTL tak).**`,
    `**Read-through:** **cache khud database se bharta** (app sirf cache se maangta). **Redis khud ye nahi karta**; **library/layer ya Redis ke upar tool** (docs; verify karo). **Fayda:** app ka code saaf. **Keemat:** ek aur layer.`,
    `**Write-through:** **likhte waqt dono jagah, cache bhi aur database bhi, ek saath (sync).** **Fayda:** **cache hamesha taza**. **Keemat:** **likhna dheema (do jagah)**, **jo kabhi padha nahi gaya wo bhi cache me** (jagah barbaad).`,
    `**Write-behind (write-back):** **pehle cache me likho (tez), database me baad me (async, batch).** **Fayda:** **likhna bahut tez, database par kam bojh.** **Keemat/khatra:** **cache mara/crash to beech ka data kho sakta (durability nahi)**; **database kuch der purana.** **Paisa/zaroori data ke liye mat; counters/views ke liye theek.** (Queue/stream se kaise karte: topic 11.)`,
    `**Kaun kab (jodi):** **Padhai zyada, taza chhoot sakta** -> **cache-aside + TTL.** **Taza hi chahiye** -> **write-through ya likhte hi cache hatao** (agla topic). **Bahut likhai (views, likes)** -> **write-behind/batch.** **Zyadatar app: cache-aside.**`,
    `**Cache stampede (thundering herd) asli me:** key expire ho gayi aur **20 request ek saath aayi**, sabne MISS dekha, **20 ne database ko maara** (**asli me "DB calls = 20 of 20"**). **Hal 1: lock:** [[SET lock:report 1 NX PX 5000]] jisko mile wahi database se laye, baaki **thoda ruk kar cache dobara dekhen** (**asli me DB calls = 1**). **Hal 2: TTL me jitter** (sab ek saath expire na hon). **Hal 3: expire se pehle chupke se refresh** (early refresh), ya **purana (stale) dikhao jab tak naya aaye** (verify karo). **Lock me khud ka expire zaroori** (crash par atka na rahe).`,
    `**Kya cache karein:** **bhaari/baar-baar wali, kam badalne wali query**: homepage ke top products, user profile, config, API ka jawab. **Kya nahi:** **har request alag (user-wise unique) aur kabhi dubara nahi**, **bahut zaroori taza data** (balance), **bahut chhota/sasta** (cache ka faayda nahi). **Pehle napo (EXPLAIN ANALYZE), phir cache** (pichhla chapter): **pehle index/query theek, phir cache.**`,
    `**Key design:** **jawab ko jo cheezein badalti sab key me**: [[product:42:v2]], [[search:q=shoes:page=1:sort=price]], [[user:1:feed]]. **Galat key = galat user ko doosre ka data** (**user-id key me zaroor**, jab data user-wise ho). **Version ka suffix** (v2) badalne par purana saaf (agla topic).`,
    `**Serialization:** **JSON.stringify/parse** ya hash. **Bada object poora cache na karo**, **sirf zaroori fields.** **Date ka JSON me string ban jaana** (parse ke baad Date nahi): dhyan.`,
    `**Negative caching:** **"ye record hai hi nahi" bhi chhote TTL se cache karo** (warna bar-bar database ko maarte, jaise galat id par attack). **TTL chhota (30-60 sec).**`,
    `**Redis itna tez kyu (asli me):** **RAM + chhota protocol.** **Par har command ek network round-trip.** **Asli me 2000 GET ek-ek karke ~203 ms, pipeline (ek saath bhejkar) ~21 ms** (**~10 guna**, local machine par; **network door ho to fark aur bada**). **Kai commands to pipeline/MGET** (topic 15).`,
    `**Galtiyan:** (1) **Bina TTL ke cache (purana data + memory bhar).** (2) **Stampede par dhyan na dena.** (3) **User-wise data ki key me user-id na dena (data leak!).** (4) **Write-behind par zaroori data.** (5) **Cache ko "sach ka sroot" maan lena** (database hi sach). (6) **Cache ke bharose bhaari query ko theek na karna.** (7) **Cache mare to app bhi mare (fallback nahi).** (8) **Negative cache na karna.**`
  ],
  code:{demo:false, src:`# Asli me chala: redis-py + PostgreSQL 16.15 + redis-server 7.0.15 (local machine)
def get_report():
    v = r.get('report:v1')
    if v: return json.loads(v), 'HIT'
    d = slow_report()                          # select count(*), sum(x) from generate_series(1, 2000000)
    r.set('report:v1', json.dumps(d), ex=60)   # TTL zaroor
    return d, 'MISS'
# MISS 110.21 ms ; HIT 0.28 ms ; HIT 0.27 ms        (~400x tez)

# Stampede: key expire, 20 threads ek saath
# bina lock : DB calls = 20 of 20 requests
# lock ke saath (SET lock:report 1 NX PX 5000 ; jisko mila wahi DB ko maare, baaki 20 ms ruk kar cache dobara dekhen):
#             DB calls = 1

# Pipeline vs ek-ek: 2000 GET
#   ek-ek karke  ~203 ms     pipeline ~21 ms   (local; door server par fark aur bada)
# JS ka namuna (cache-aside):
// const hit = await redis.get(key); if (hit) return JSON.parse(hit);
// const row = await db.query(...); await redis.set(key, JSON.stringify(row), 'EX', 60); return row;`, note:'Timing asli: Python redis-py + PostgreSQL 16.15 + Redis 7.0.15, ek hi local machine par; apne network/data par alag aayega. Read-through/write-behind ke tools maine nahi chalaye: verify karo.'},
  mistakes:[
    `**Cache ki key me user-id na dena jab jawab user-wise ho.** Ek user ka data doosre ko dikh sakta hai (data leak); key me wo sab rakho jisse jawab badalta hai.`,
    `**Expire par stampede ka dhyan na rakhna.** Asli me 20 requests ne 20 baar database ko maara; lock (SET NX PX) ya jitter se sirf ek ko bhejo.`],
  quiz:[
    {q:`Cache-aside kaise kaam karta?`, a:`**App pehle cache dekhta; HIT to wapas; MISS to database se laakar cache me (TTL ke saath) rakhta.** Asli me ~110 ms se ~0.28 ms.`},
    {q:`Write-through vs write-behind?`, a:`**Write-through:** cache + database dono sync (taza, par likhna dheema). **Write-behind:** pehle cache, database baad me (tez, par crash me data kho sakta).`}],
  recap:`Cache-aside (HIT/MISS, 110 ms se 0.28 ms), read-through, write-through, write-behind. Kab kaun. Stampede (20 vs 1 call) + lock/jitter. Kya cache karein. Key design (user-id). Serialization, negative cache. Pipeline 203 vs 21 ms.`,
  can:[`Cache-aside likh kar TTL aur stampede ka bachav kar sakte ho.`, `Chaaron caching patterns ka fark aur kab kaun ye bata sakte ho.`]},
];
