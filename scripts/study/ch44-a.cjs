// Stage 3.2 · Chapter c3-2-2 Redis · topics 0-3
const NOTE = 'Sab output asli redis-server 7.0.15 par (redis-cli) chale. Naye/purane Redis ya Valkey me command ya default alag ho sakta hai: verify karo.';
module.exports = [
{ i:0, slug:'redis-data-structures-string-list-set-sorted-set-hash-stream-hyperloglog-bitmap', icon:'cube', title:'Redis data structures — String, List, Set, Sorted Set, Hash, Stream, HyperLogLog, Bitmap',
  hook:`Redis ek **tez, memory me rehne wala "data-structure server"**: sirf key-value nahi, **key ke peeche asli data-structures** (list, set, hash...). Socho **kirana dukaan ka alag-alag dabba**: namak ka dabba, dal ka dabba, masale ka dibba, har ek ka apna tareeka. Asli **Redis 7.0.15** par har type banakar [[TYPE]] aur andar ka [[OBJECT ENCODING]] dekha.`,
  points:[
    `**Redis kya hai:** **in-memory** (data RAM me, isliye bahut tez), **key -> value**, **commands server par chalte** (poora data app me nahi laate). **Zyadatar commands ek ke baad ek** (single-threaded command execution, docs), isliye **ek command atomic.** **Kaam:** cache, session, leaderboard, queue, rate limit (aage ke topics). **Primary database ki jagah aam taur par nahi**, data RAM jitna hi aur persistence ke apne tareeke (verify karo).`,
    `**8 types (asli me [[TYPE]] se dekhe):** [[string]], [[list]], [[set]], [[zset]] (sorted set), [[hash]], [[stream]]; aur **HyperLogLog** aur **Bitmap** asli me **[[string]] type** ke upar bane (asli me [[TYPE hll]] = string, [[TYPE bm]] = string). **Key hamesha string.** Value ka type tay karta kaunse commands chalenge.`,
    `**String:** **text ya number ya bytes** (512 MB tak, docs). [[SET name Asha]]. **Sabse buniyadi**, counters aur cache ka JSON isi me. **Asli encoding:** chhota text **embstr**, number **int** ([[OBJECT ENCODING n]] = int).`,
    `**List:** **kram wali sequence**, dono sire se jodo/hatao. [[RPUSH l a b]]. **Queue/stack/latest-N** ke liye. **Asli encoding: quicklist.**`,
    `**Set:** **unique elements, bina kram ke.** [[SADD s a]]. **Tags, unique users, mutual friends.** **Asli me:** sirf integers wala set **intset** (kam jagah, sorted), baaki **hashtable.**`,
    `**Sorted set (zset):** **unique elements, har ek ka score, score se sorted.** [[ZADD z 1 a]]. **Leaderboard, priority queue, time-sorted.** **Chhota ho to asli me listpack.**`,
    `**Hash:** **ek key ke andar field-value ka chhota table** (ek "row" jaisa). [[HSET user:1 name Asha age 25]]. **User profile/object.** **Asli encoding: listpack (chhota), bada ho to hashtable** (docs).`,
    `**Stream:** **kewal-jodne wali log (append-only), consumer groups ke saath**: **durable message queue.** [[XADD orders * item shoes]] (topic 11).`,
    `**HyperLogLog (anumaan se unique ginti):** [[PFADD hll a b c a b]] -> [[PFCOUNT hll]] = **3** (asli me). **Do HLL milaao:** [[PFMERGE]] -> asli me {a,b,c} aur {c,d,e} ka union **5**. **10000 asli alag users daale to ginti 9979 aayi** (**~0.2% galti**) aur **memory sirf ~14 KB** ([[MEMORY USAGE]] = 14384 byte). **Kaam: "aaj kitne unique visitors", bahut bade scale par.** **Keemat:** **anumaan**, aur **element wapas nahi mil sakte.**`,
    `**Bitmap (bit ka array):** [[SETBIT b 7 1]], [[GETBIT b 7]], [[BITCOUNT b]] (**asli me 2** do bit set). **Bit-position 1,000,000 par ek bit set karne se string 125,001 byte** (**~122 KB: 10 lakh users ka haan/na ek-ek bit me**). [[BITOP AND r a c]] se **kai bitmaps ka AND/OR** (asli me common bit 1). **Kaam: daily active (user-id = bit number), feature flags.** **Dhyan:** **bahut bada offset = bahut memory ek saath.**`,
    `**Naming convention:** **colon se:** [[user:1]], [[session:abc]], [[cart:42:items]]. **Chhote par saaf naam** (key bhi memory leti). **Dhyan: koi table/namespace nahi**, isliye **prefix hi tumhara naamsthan.**`,
    `**WRONGTYPE (asli me):** [[SET str s]] ke baad [[LPUSH str x]] -> **asli me error: "WRONGTYPE Operation against a key holding the wrong kind of value"**. **Ek key ek hi type.** **Do cheezon ko ek key naam mat do.**`,
    `**Galtiyan:** (1) **Redis ko hi primary database maan lena.** (2) **Ek key naam par alag type.** (3) **Bahut bade bitmap offset.** (4) **HLL se pakki ginti ki umeed.** (5) **Bina prefix ke key naam.** (6) **Bahut bada value (MBs) ek key me.** (7) **Sab kuch string me JSON karke jabki hash/zset behtar.** (8) **Kaunse type me kya, ye soche bina commands.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15 par (redis-cli)
SET name Asha          ; TYPE name           # string      (OBJECT ENCODING name = embstr)
SET n 100              ; OBJECT ENCODING n   # int
RPUSH l a b            ; TYPE l              # list        (quicklist)
SADD s a               ; TYPE s              # set         (hashtable) ; SADD si 1 2 3 -> intset
ZADD z 1 a             ; TYPE z              # zset        (listpack)
HSET h f v             ; TYPE h              # hash        (listpack)
XADD st * a 1          ; TYPE st             # stream

PFADD hll a b c a b    ; PFCOUNT hll         # 3
PFADD hll2 c d e ; PFMERGE hll3 hll hll2 ; PFCOUNT hll3      # 5
# 10000 alag users PFADD karne par PFCOUNT = 9979 (~0.2% galti) ; MEMORY USAGE = 14384 byte
TYPE hll                                     # string (HLL string ke upar bana)

SETBIT b 7 1 ; SETBIT b 0 1 ; GETBIT b 7     # 1
BITCOUNT b                                   # 2
SETBIT day 1000000 1 ; STRLEN day            # 125001 byte (~122 KB)

SET str s ; LPUSH str x                      # WRONGTYPE Operation against a key holding the wrong kind of value`, note:NOTE},
  mistakes:[
    `**Ek hi key par pehle string phir list jaisa alag type use karna.** Asli me LPUSH ne WRONGTYPE error diya; ek key ka ek hi type, aur naming me prefix rakho.`,
    `**HyperLogLog se bilkul pakki ginti ki umeed.** Asli me 10000 par 9979 aaya (anumaan); pakki ginti ya element wapas chahiye to set use karo (par memory zyada).`],
  quiz:[
    {q:`Redis ke mukhya data types?`, a:`**String, list, set, sorted set, hash, stream**; saath me **HyperLogLog aur bitmap** (asli me ye string type ke upar bane).`},
    {q:`HyperLogLog kab, aur keemat?`, a:`**Bahut bade scale par unique ginti, thodi memory (~14 KB).** Keemat: **anumaan (~0.2% galti)** aur elements wapas nahi milte.`}],
  recap:`Redis = in-memory data-structure server. Types: string, list, set, zset, hash, stream; HLL/bitmap string ke upar. Encodings (embstr/int/quicklist/intset/listpack). HLL 9979 vs 10000, 14 KB. Bitmap 122 KB. Key prefix. WRONGTYPE.`,
  can:[`Kaam ke hisaab se sahi Redis data type chun sakte ho.`, `HyperLogLog aur bitmap ke fayde aur seema samjhte ho.`]},

{ i:1, slug:'string-commands-get-set-mget-mset-incr-decr-append-getset-setnx', icon:'type', title:'String commands — GET, SET, MGET, MSET, INCR, DECR, APPEND, GETSET, SETNX',
  hook:`String Redis ka sabse aam type: **naam, token, counter, JSON ka cache.** Commands chhote par **kuch ajeeb jaal** (jaise "007" par INCR nahi chalta). Asli me **GET/SET, MGET/MSET, INCR/DECR, APPEND, SETNX, GETSET, GETDEL** chalaye aur **galti ke messages** dekhe.`,
  points:[
    `**SET / GET:** [[SET k1 v1]] -> OK, [[GET k1]] -> **v1**; **na ho to (nil)** (asli me khaali). **SET purani value bina poochhe badal deta.** **Options:** [[EX seconds]], [[PX ms]], [[NX]] (sirf na ho to), [[XX]] (sirf ho to), [[GET]] (purani wapas), [[KEEPTTL]].`,
    `**MSET / MGET (kai ek saath, ek round-trip):** [[MSET a 1 b 2 c 3]], [[MGET a b zzz]] -> **1, 2, (nil)** (asli me; **na hone wali key ki jagah nil**). **Atomic** (MSET sab ya kuch nahi). **Round-trip bachta = tez** (pipelining topic 15).`,
    `**INCR / DECR / INCRBY / DECRBY:** [[INCR cnt]] -> **1** (key na ho to 0 se shuru), [[INCRBY cnt 10]] -> 11, [[DECR cnt]] -> 10, [[DECRBY cnt 3]] -> 7 (asli me). **Atomic**: do log ek saath INCR karen to **dono gine jaate** (**asli me 5 threads x 200 INCR = 1000**, sahi; topic 12). **Kaam: page views, likes, rate limit, id.** [[INCRBYFLOAT price 1.5]] -> 1.5.`,
    `**INCR ke jaal (asli me):** (1) **text par:** [[SET txt hello]]; [[INCR txt]] -> **"ERR value is not an integer or out of range"**. (2) **"007" par:** [[SET num 007]]; [[GET num]] = 007 par [[INCR num]] **error** (leading zero valid integer nahi). (3) **overflow:** [[SET big 9223372036854775807]]; [[INCR big]] -> **"ERR increment or decrement would overflow"** (64-bit seema). **Value string rehti hai, INCR use number maan kar chalata.**`,
    `**APPEND / STRLEN / GETRANGE / SETRANGE:** [[APPEND txt " world"]] -> **11** (nayi lambai), [[STRLEN txt]] 11, [[GETRANGE txt 0 4]] -> **hello**, [[SETRANGE txt 0 J]] -> txt **"Jello world"** (asli me). **STRLEN bytes ginta**: Hindi "नमस्ते" par **asli me 18** (6 akshar x 3 byte), **akshar nahi.**`,
    `**GETSET aur GETDEL:** [[GETSET k1 v2]] -> **purani v1 lautayi aur nayi set** (asli me). **GETSET purana (deprecated)**; **naya tareeka [[SET k v GET]]** (docs, verify). [[GETDEL k1]] -> **value lekar hata do** (asli me v2, phir GET nil). **Ek baar padhna ("one-time token") ke liye.**`,
    `**SETNX / SET NX (lock jaisa):** [[SETNX lock 1]] -> **1 (set hua)**, dobara [[SETNX lock 2]] -> **0 (pehle se hai)**, [[GET lock]] -> **1** (asli me). **Naya aur behtar: [[SET lock 3 NX]]** (asli me **nil**, kyunki hai) aur **SET lock3 3 NX -> OK.** **SETNX purana style (docs)**; **expire ke saath SET NX EX/PX ek hi command me** (alag SETNX + EXPIRE me beech me crash ka jaal: lock chhoot nahi paata). **XX (sirf ho to):** asli me [[SET a 9 XX]] OK, na ho to nil.`,
    `**GETEX:** [[GETEX k EX 100]] -> **padho aur TTL lagao/badlo ek saath** (asli me ttl 100). **Session ko padhte waqt umr badhana.**`,
    `**Value me kya rakhein:** **chhota text, number, JSON (cache), serialized data.** **Bada JSON baar-baar poora padhna-badalna** ho to **hash** behtar (ek field badlo). **Value 512 MB tak, par chhoti rakho** (bade value se server dheema, network bhaari).`,
    `**Atomicity ka matlab:** **ek command bina beech me kisi aur ke ghuse chalta.** **Par GET phir SET (do commands) atomic nahi** (beech me doosra badal sakta, topic 12 me asli lost update 303/1000). **Isliye INCR jaise ek-command wale ya Lua/transaction.**`,
    `**Galtiyan:** (1) **GET + app me +1 + SET (race).** (2) **INCR text/leading-zero value par.** (3) **SETNX + alag EXPIRE (beech me crash).** (4) **STRLEN ko akshar ginti maan lena.** (5) **Bahut bade string value.** (6) **Purana GETSET/SETNX par bharosa bina docs dekhe.** (7) **MGET ke nil ko galti maan lena.** (8) **Counter ko database ke bina kabhi save na karna (restart par kho sakta).**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
SET k1 v1 ; GET k1 ; GET nokey               # v1 ; (nil)
MSET a 1 b 2 c 3 ; MGET a b zzz              # 1 2 (nil)
INCR cnt ; INCRBY cnt 10 ; DECR cnt ; DECRBY cnt 3     # 1 11 10 7
INCRBYFLOAT price 1.5                        # 1.5

SET txt hello ; INCR txt                     # ERR value is not an integer or out of range
SET num 007  ; INCR num                      # ERR value is not an integer or out of range
SET big 9223372036854775807 ; INCR big       # ERR increment or decrement would overflow

APPEND txt " world"                          # 11
STRLEN txt ; GETRANGE txt 0 4                # 11 ; hello
SETRANGE txt 0 J ; GET txt                   # Jello world
SET e नमस्ते ; STRLEN e                      # 18  (bytes, akshar nahi)

GETSET k1 v2 ; GETDEL k1 ; GET k1            # v1 ; v2 ; (nil)
SETNX lock 1 ; SETNX lock 2 ; GET lock       # 1 ; 0 ; 1
SET lock 3 NX                                # (nil)  pehle se hai
SET lock3 3 NX                               # OK
SET a 9 XX                                   # OK       ;  SET nokey2 9 XX -> (nil)
SET k 1 ; GETEX k EX 100 ; TTL k             # 1 ; 100`, note:NOTE},
  mistakes:[
    `**GET karke app me +1 karke SET karna.** Parallel requests me gintiyan kho jaati hain (asli me 5 threads x 200 par sirf 303); ek-command INCR use karo.`,
    `**Lock ke liye SETNX ke baad alag se EXPIRE lagana.** Beech me app crash ho to lock hamesha rahta; SET key val NX PX ms ek hi command me.`],
  quiz:[
    {q:`INCR kab error deta?`, a:`Value **integer na ho** (text, "007") ya **64-bit seema se bahar** (asli me overflow error). Key na ho to 0 se shuru.`},
    {q:`SETNX/SET NX ka kaam?`, a:`**Sirf na ho to set** (1/OK), warna 0/nil. Lock/"pehle mujhe" jaisa; expire ke saath SET NX PX ek hi command me.`}],
  recap:`SET/GET (nil), options EX/NX/XX/GET/KEEPTTL. MSET/MGET. INCR family (atomic, jaal: text, 007, overflow). APPEND/STRLEN (bytes)/GETRANGE/SETRANGE. GETSET/GETDEL/GETEX. SETNX vs SET NX. Ek command atomic, do nahi.`,
  can:[`String commands se counter, one-time token aur simple lock bana sakte ho.`, `INCR aur SETNX ke jaal pehchaan sakte ho.`]},

{ i:2, slug:'key-expiration-expire-expireat-ttl-persist-ex-option-in-set', icon:'clock', title:'Key expiration — EXPIRE, EXPIREAT, TTL, PERSIST, EX option in SET',
  hook:`Cache aur session **hamesha ke liye nahi** rehte: OTP 5 minute, session 30 minute. Redis me **key par TTL (time to live)**: samay baad **apne aap gayab**. Jaise **dahi ka expiry date**. Asli me **TTL ke -1 / -2 ke matlab, SET se TTL mit jaana, KEEPTTL, expire ke naye flags (NX/GT/LT)** sab chalakar dekha.`,
  points:[
    `**Lagana:** [[SET s1 v EX 100]] (set ke saath, **sabse surakshit**), [[EXPIRE s1 50]] (baad me, seconds), [[PEXPIRE]] (milliseconds), [[EXPIREAT key unix_time]] (**kisi nishchit samay par**), [[PEXPIREAT]]. **Asli me:** [[SET s1 v EX 100]] ke baad [[TTL s1]] = **100**, [[EXPIRE s1 50]] -> **1** aur TTL **50.**`,
    `**TTL ke jawab (asli me):** **positive number = bache seconds**, **-1 = key hai par TTL nahi (kabhi expire nahi)**, **-2 = key hai hi nahi.** Asli me [[SET s2 v]] ke baad [[TTL s2]] = **-1**, [[TTL nokey]] = **-2.** [[PTTL]] milliseconds me. **Bina TTL wali key hamesha rehti**: **memory bharne ka aam karan.**`,
    `**PERSIST:** [[PERSIST s1]] -> **1** aur TTL **-1** (**expire hatao, hamesha ke liye**). Asli me chala.`,
    `**Sabse bada jaal (asli me): SET TTL mita deta!** [[SET s4 v EX 100]] ke baad [[SET s4 v2]] (**bina EX ke**) -> [[TTL s4]] = **-1** (**TTL gayab**!). **Hal:** dobara EX do, **ya [[KEEPTTL]]**: [[SET s5 v2 KEEPTTL]] -> **TTL 100 bacha** (asli me). **Session/cache update karte waqt ye galti aam: key hamesha ke liye ban jaati.**`,
    `**EXPIRE ko 0 ya beete samay par (asli me):** [[EXPIRE s6 0]] -> **key turant hat gayi** ([[EXISTS s6]] = 0). [[EXPIREAT s2 1]] (**1970 ka samay**) -> key turant gayab. **SET ... EX 0 par error:** "ERR invalid expire time in 'set' command". **Na-maujood key par EXPIRE:** [[EXPIRE s7 5]] -> **0** (kuch nahi hua, error nahi).`,
    `**Redis 7 ke flags (asli me):** [[EXPIRE key 100 NX]] (**sirf tab jab pehle se TTL na ho**) -> pehli baar 1, dusri baar **0**; [[GT]] (**naya TTL bada ho tabhi**), [[LT]] (**chhota ho tabhi**). Asli me [[EXPIRE s6 200 GT]] -> 1, [[EXPIRE s6 100 LT]] -> 1, TTL 100. **Purane versions me ye flags nahi (verify karo apna version).**`,
    `**Milliseconds ka asli namuna:** [[SET s3 v PX 1500]]; [[PEXPIRE s3 100]]; 0.3 sec baad [[EXISTS s3]] = **0** (asli me). **Python me bhi: ex=1 key, 1.2 sec baad GET -> None** (asli me).`,
    `**Redis expire kaise karta (docs, verify karo):** **do tareeke ek saath**: (1) **lazy/passive:** key **chhute hi** (access par) check, expire ho to hata deta. (2) **active:** **background me samay-samay par kuch random keys** check karke expired hata deta. **Isliye "bilkul usi second" memory nahi ghatti**, par **padhne par kabhi expired nahi dikhta.**`,
    `**Replication/persistence ka asar (docs):** **replica khud expire nahi karta, master ka DEL sunta.** **RDB/AOF me TTL bachta**, restart ke baad bhi absolute time se. **Verify karo apne setup me.**`,
    `**Jaal: sab ek saath expire (thundering herd):** **1000 keys ek hi second par expire** to **ek saath cache miss + database par dhaava.** **Hal: TTL me randomness (jitter):** [[3600 + random(0, 300)]] (agle chapter ka cache stampede).`,
    `**Kitna TTL:** **OTP 300 sec, session 1800 sec (ya sliding: har request par badhao), cache 60-3600 sec (data kitna purana chalega), rate-limit window 60 sec.** **Sliding session:** padhte waqt [[EXPIRE]] ya [[GETEX]] se badhao.`,
    `**Galtiyan:** (1) **SET se TTL mita dena (KEEPTTL bhoolna).** (2) **Cache key par TTL hi na lagana (memory bhar jaana).** (3) **EXPIRE ke na-maujood key par 0 ko success maan lena.** (4) **Sab keys ek hi TTL (herd).** (5) **TTL ko seconds/ms me gadbad (EXPIRE vs PEXPIRE).** (6) **EXPIREAT me local time/seconds-ms ka galat unit.** (7) **Redis se turant memory ghatne ki umeed.** (8) **Session ko bina TTL ke rakhna.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
SET s1 v EX 100 ; TTL s1                 # 100
EXPIRE s1 50 ; TTL s1                    # 1 ; 50
PERSIST s1 ; TTL s1                      # 1 ; -1      (hamesha ke liye)
TTL nokey                                # -2          (key hai hi nahi)
SET s2 v ; TTL s2                        # -1          (key hai, TTL nahi)
EXPIREAT s2 1 ; EXISTS s2                # 1 ; 0       (beeta samay = turant gayab)

SET s4 v EX 100 ; SET s4 v2 ; TTL s4     # -1   <- SET ne TTL mita diya!
SET s5 v EX 100 ; SET s5 v2 KEEPTTL ; TTL s5     # 100

SET s6 v ; EXPIRE s6 100 NX ; EXPIRE s6 200 NX   # 1 ; 0   (NX: sirf jab TTL na ho)
EXPIRE s6 200 GT ; EXPIRE s6 100 LT ; TTL s6     # 1 ; 1 ; 100
EXPIRE s6 0 ; EXISTS s6                  # 1 ; 0
EXPIRE s7 5                              # 0   (key hi nahi)
SET s8 v EX 0                            # ERR invalid expire time in 'set' command
SET s3 v PX 1500 ; PEXPIRE s3 100 ; (0.3 sec baad) EXISTS s3     # 0`, note:NOTE},
  mistakes:[
    `**TTL wali key ko bina KEEPTTL ya EX ke dobara SET karna.** Asli me TTL -1 ho gaya aur key hamesha ke liye ban gayi; EX dobara do ya KEEPTTL lagao.`,
    `**Cache keys par TTL hi na lagana.** Memory dheere-dheere bharti hai; har cache key par TTL (aur thoda jitter) rakho.`],
  quiz:[
    {q:`TTL ke -1 aur -2 ka matlab?`, a:`**-1:** key hai par TTL nahi (kabhi expire nahi). **-2:** key hai hi nahi.`},
    {q:`SET ne TTL kyu mita diya aur hal?`, a:`**Bina EX/KEEPTTL ke SET naya value + TTL hata deta** (asli me -1). **KEEPTTL** ya EX dobara do.`}],
  recap:`SET ... EX / EXPIRE / PEXPIRE / EXPIREAT / PERSIST. TTL: sankhya, -1, -2. SET TTL mita deta -> KEEPTTL. EXPIRE 0/beeta = turant gayab. NX/GT/LT flags. Lazy + active expiry. Jitter. TTL ka chunav.`,
  can:[`Cache, OTP aur session par sahi TTL laga sakte ho.`, `SET se TTL mitne ka jaal aur -1/-2 ka matlab samjhte ho.`]},

{ i:3, slug:'hash-commands-hget-hset-hmget-hmset-hdel-hgetall-hkeys-hvals', icon:'table', title:'Hash commands — HGET, HSET, HMGET, HMSET, HDEL, HGETALL, HKEYS, HVALS',
  hook:`Hash = **ek key ke andar chhota table (field -> value)**, jaise **ek student ka admit card**: naam, roll, class sab ek jagah. User profile ya cart ke liye **poora JSON string rakhne se behtar**: **sirf ek field padho/badlo.** Asli me **HSET, HGET, HMGET, HGETALL, HINCRBY, HDEL** chalaye aur ek **bhram: HSET ka return value "kitne naye field"** hai.`,
  points:[
    `**HSET / HGET:** [[HSET user:1 name Asha age 25 city Pune]] -> **3** (**kitne NAYE field jude**). [[HGET user:1 name]] -> **Asha**; na-maujood field -> **nil.** **Naya jaal (asli me):** [[HSET user:1 name Asha2]] (**purana field badla**) -> **0** (kyunki **naya field nahi juda**; **error nahi, update ho gaya**). **0 = fail nahi.**`,
    `**HMSET purana, HSET naya:** [[HMSET user:2 a 1 b 2]] -> OK (**purana command, docs me deprecated: ab HSET me kai field-value de sakte**; verify karo). **HSET me field bina value ke:** asli me **error "wrong number of arguments for 'hset' command".**`,
    `**HMGET:** [[HMGET user:1 name zzz age]] -> **Asha, (nil), 25** (asli me; **na-maujood field nil**, kram wahi jo maanga).`,
    `**HGETALL / HKEYS / HVALS:** [[HGETALL user:1]] -> **name, Asha, age, 25, city, Pune** (**field, value, field, value ki seedhi list**; app me object banana padega; client library khud banati). [[HKEYS]] sirf field naam, [[HVALS]] sirf values. [[HLEN]] -> 3, [[HEXISTS user:1 age]] -> 1, [[HSTRLEN user:1 name]] -> 5 (asli me). **HGETALL bade hash par bhaari** (sab ek saath): **bade hash par [[HSCAN]]** (asli me [[HSCAN user:1 0]] ne cursor 0 aur field-values di).`,
    `**HINCRBY / HINCRBYFLOAT:** [[HINCRBY user:1 age 1]] -> **26**, [[HINCRBYFLOAT user:1 score 1.5]] -> 1.5 (asli me; **field na ho to 0 se**). **Atomic counter ek object ke andar** (product ke views, stock).`,
    `**HSETNX / HDEL:** [[HSETNX user:1 name X]] -> **0** (field pehle se; **badla nahi**). [[HDEL user:1 city zzz]] -> **1** (**kitne asli me hate**; zzz tha hi nahi). **Aakhri field hatane par poori key gayab** (list ki tarah, asli me dekha list/set me: key khaali = gayab).`,
    `**Hash vs JSON string:** **String me JSON:** poora padho-badlo (app me parse), **ek field badalne ko poora likhna** (race: do jagah se alag field badle to ek ka badlav kho). **Hash:** **sirf wahi field padho/badlo, atomic field-level, HINCRBY.** **Seema: hash ke andar nested object nahi** (sirf string value); **nested ho to JSON field me ya RedisJSON module (verify karo).**`,
    `**WRONGTYPE (asli me):** [[GET user:1]] hash par -> **"WRONGTYPE Operation against a key holding the wrong kind of value".** **Sahi command type ke hisaab se.**`,
    `**Encoding aur memory (asli me):** chhota hash **listpack** (kam memory), bada hone par **hashtable** (docs; limit config me, verify karo). **Bahut saare chhote objects ke liye hash memory me sasta** ("ek user = ek hash", **par har field ka alag TTL nahi**: **key par hi TTL**; **field-level TTL (HEXPIRE/HTTL) naye Redis me**: **asli me 7.0.15 par [[HTTL]] "unknown command" aaya**, verify karo apne version me).`,
    `**Kab hash:** **user profile, cart (productId -> qty), session data, settings, product ka chhota data.** **Naming:** [[user:1]], [[cart:42]]. **Nahi:** **bahut bada, nested, ya har field par alag TTL chahiye.**`,
    `**Galtiyan:** (1) **HSET ka 0 dekh kar fail maan lena.** (2) **Bade hash par HGETALL (blocking).** (3) **Nested JSON hash me zabardasti.** (4) **Field ke TTL ki umeed purane Redis me.** (5) **Poore object ko JSON string karke har field ke liye poora likhna.** (6) **HMSET naye code me.** (7) **HGETALL ki flat list ko object samajhna bina library ke.** (8) **Type galat (GET hash par).**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
HSET user:1 name Asha age 25 city Pune        # 3   (naye field)
HGET user:1 name ; HGET user:1 zzz            # Asha ; (nil)
HMGET user:1 name zzz age                     # Asha (nil) 25
HGETALL user:1                                # name Asha age 25 city Pune   (flat list)
HKEYS user:1 ; HVALS user:1 ; HLEN user:1     # name age city ; Asha 25 Pune ; 3
HEXISTS user:1 age                            # 1
HINCRBY user:1 age 1                          # 26
HINCRBYFLOAT user:1 score 1.5                 # 1.5
HSETNX user:1 name X                          # 0  (pehle se hai, badla nahi)
HDEL user:1 city zzz                          # 1  (sirf city hata)
HSET user:1 name Asha2                        # 0  (purana field badla: naya nahi juda)
HSET user:1 age                               # ERR wrong number of arguments for 'hset' command
GET user:1                                    # WRONGTYPE Operation against a key holding the wrong kind of value
HSCAN user:1 0                                # 0  name Asha2 age 26 score 1.5
OBJECT ENCODING user:1                        # listpack
HTTL user:1 FIELDS 1 name                     # ERR unknown command 'httl' (7.0.15 par; naye Redis me hai: verify karo)`, note:NOTE},
  mistakes:[
    `**HSET ka return 0 dekh kar maan lena ki write fail hua.** Wo sirf "kitne naye field jude" batata hai; purana field badalne par bhi 0 aata hai (asli me).`,
    `**Bade hash par HGETALL baar-baar chalana.** Poora hash ek saath aata aur server rukta hai; HSCAN ya sirf zaroori field HMGET se lo.`],
  quiz:[
    {q:`Hash JSON string se kab behtar?`, a:`Jab **ek-ek field** padhna/badalna ho: field-level atomic, HINCRBY. JSON string me poora padho-parse-likho (race ka khatra). Nested object hash me nahi.`},
    {q:`HSET ne 0 diya, matlab?`, a:`**Koi naya field nahi juda** (purana update hua, ya same value). Fail nahi.`}],
  recap:`HSET (naye field ginti, update par 0), HGET/HMGET (nil), HGETALL flat list, HKEYS/HVALS/HLEN/HEXISTS, HINCRBY, HSETNX, HDEL, HSCAN. Hash vs JSON string. listpack. Field-TTL naye version me. Jaal.`,
  can:[`Hash me user ya cart jaisa object rakh aur badal sakte ho.`, `HSET ke return aur HGETALL ki seema samjhte ho.`]},
];
