// Stage 3.2 · Chapter c3-2-2 Redis · topics 8-11
const NOTE = 'Sab output asli redis-server 7.0.15 par (redis-cli / redis-py) chale. Naye/purane Redis ya Valkey me command ya default alag ho sakta hai: verify karo.';
module.exports = [
{ i:8, slug:'cache-invalidation-ttl-event-based-tag-based-cache-busting', icon:'rotate', title:'Cache invalidation — TTL, event-based, tag-based, cache busting',
  hook:`Computer science ki mashhoor kahavat: **"do hi mushkil kaam: cache invalidation aur naming."** Database me price badla par **cache me purana price** dikhta rahe to? Chaar tareeke: **TTL (samay se), event-based (badalte hi hatao), tag-based (ek tag ki sab keys), cache busting (naya naam/version).** Asli me **tag se 2 keys ek saath hatayi, version number se purani cache "chhodi", KEYS vs SCAN, aur memory bharne par eviction** dekhe.`,
  points:[
    `**TTL (sabse aasan):** [[SET product:42 json EX 300]]: **5 minute tak purana chalega, phir khud gayab.** **Fayda:** koi khaas code nahi. **Keemat:** **5 minute tak purana data.** **Kab theek:** **jahan thoda purana chalta** (homepage ke top products, view count). **Jahan nahi (balance, stock): event-based.**`,
    `**Event-based (badalte hi hatao):** **data badalne wale code me hi cache hatao:** [[await db.update(...); await redis.del('product:42')]]. **Agli padhai MISS -> naya data cache me** (cache-aside). **Fayda: taza.** **Jaal:** (1) **kai jagah se badalta (admin, cron, doosra service) to har jagah DEL bhoolna.** (2) **Ek jagah DEL-update ka kram:** pehle DB likho **phir** DEL (ulta kiya to beech me koi purana padh kar cache me rakh de: **race**; verify karo). (3) **DEL fail ho gaya to purana rehta**: isliye **TTL bhi saath rakho (suraksha-jaal).** **Bade system me DB ke badlav sunkar (change stream/CDC, Mongo ka pichhla topic) hatao.**`,
    `**Tag-based (ek tag ki sab keys):** **ek hi category badle to uske saare cached pages hatao.** **Tareeka:** **har key ko ek tag-set me likho:** [[SADD tag:cat:shoes product:1 product:2]]. **Badlav par:** [[SMEMBERS tag:cat:shoes]] se keys lo, [[DEL]] sab aur tag-set bhi. **Asli me:** do keys (prod:1, prod:2) ko tag me daal kar hatane ke baad [[EXISTS prod:1 prod:2]] = **0.** **Seema:** **tag-set aur cache ke beech sync tumhara kaam** (expire ho chuki key tag me rehti), **bahut bade tag par DEL bhaari (UNLINK behtar: peeche se hatata, docs, verify)**, **cluster me alag slots ki keys ek saath DEL par CROSSSLOT (topic 14)**.`,
    `**Cache busting (hatao nahi, naya naam do):** **key me version:** [[product:42:v2]] ya **namespace version:** [[INCR ver:products]] (**asli me 1**) aur **key = "products:" + version + ":42"**. **Version badhao -> sab purani keys "anaath" ho jaati (koi nahi padhta), TTL se khud saaf.** **Fayda:** **ek INCR se poora group "invalid" (DEL ki bheed nahi), atomic.** **Keemat:** **purani keys memory me TTL tak.** **Frontend ka cache busting:** **file ka naam hash ke saath ([[app.3f9a.js]])**, **purana CDN cache apne aap chhoot jaata** (frontend deployment ke pichhle chapter jaisa).`,
    `**Sabka tulna:** **TTL:** aasan, thoda purana. **Event-based:** taza, par har jagah code. **Tag:** group ko ek saath, sync ka kaam. **Version:** ek INCR, memory me TTL tak purani. **Aksar milakar: event-based DEL + TTL suraksha-jaal.**`,
    `**KEYS vs SCAN (pattern se hatana ho to):** [[KEYS pattern]] **sab keys ek saath, server ko rok deta.** **Asli me 2 lakh keys par [[KEYS k1999*]] ~24 ms (ek hi command me server ruka)**; **production me kabhi nahi** (10 lakh+ keys par lambi der). **[[SCAN cursor MATCH pattern COUNT n]]:** **thoda-thoda karke, server nahi rukta**, **par kai round-trip aur duplicate/ghalat-chhoote dikh sakte** (docs). **Asli me [[SCAN]] se 111 keys milne me ~137 ms (kai round-trip; ek user ke liye kul dheema, par baaki ko block nahi karta).** **Seekh: pattern se bhari ghadi mat chalao, tag/version se design karo.**`,
    `**Eviction (memory bhar jaaye):** **[[maxmemory]] seema par Redis ya naya likhna rokta, ya purani keys hata deta ([[maxmemory-policy]]).** **Asli me (seema = ~2 MB zyada):** **[[allkeys-lru]]** par **20000 me se 7311 keys bachi: nayi (e19999) bachi, purani (e0) hat gayi**, evicted counter badha. **[[noeviction]]** par **~7252 keys ke baad "OOM command not allowed when used memory > 'maxmemory'" error**, **par padhna chalta raha.** **Cache ke liye aam: allkeys-lru ya allkeys-lfu**; **volatile-* sirf TTL wali keys hatate** (bina TTL wali kabhi nahi: seema bhar sakti). **Data store (sirf cache nahi) ho to noeviction.** (Naam/default verify karo.)`,
    `**Race condition (kaise galat purana data ghus jaata):** (1) **A: cache MISS, DB se purana price padha.** (2) **B: DB me naya price likha, cache DEL kiya.** (3) **A: purana price cache me rakh diya.** **Cache me purana, DB me naya** (TTL tak). **Isliye TTL zaroori; aur kam karne ko "delayed double delete" ya versioned write (verify karo).** **Bilkul sahi invalidation kathin; "kitna purana chalega" ka jawab pehle socho.**`,
    `**Kya invalidate:** **sirf wahi jo asar me aaye**: product badla -> **product:42, uski category list, search results (!)**. **Search/aggregate wali cache ke liye aksar TTL hi** (poora hisab mushkil). **Dependency ka nakshaa banao.**`,
    `**Galtiyan:** (1) **Invalidation ke bina bhi TTL na lagana.** (2) **Sirf event-based, TTL bina (ek DEL chhoota to hamesha purana).** (3) **Production me KEYS.** (4) **Pehle cache DEL phir DB likhna (race).** (5) **Tag-set aur keys ka sync na dekhna.** (6) **Version ka purana data memory me bahut der (bada TTL).** (7) **Eviction policy ka default na jaanna.** (8) **Sab kuch invalidate (poora FLUSHALL) har badlav par.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15 + redis-py
# Tag-based
SET prod:1 a ; SET prod:2 b ; SADD tag:cat:shoes prod:1 prod:2
SMEMBERS tag:cat:shoes                    # prod:1 prod:2  -> in sab ko DEL, phir tag-set bhi
DEL prod:1 prod:2 tag:cat:shoes ; EXISTS prod:1 prod:2      # 0

# Version se (cache busting)
INCR ver:products                         # 1   (key = "products:" + ver + ":42" ; ver badhte hi purani keys bekaar)

# KEYS vs SCAN  (2,00,006 keys)
KEYS k1999*                               # ~24 ms, server ruka rahta
SCAN 0 MATCH k1999* COUNT 1000            # (loop me) 111 keys, ~137 ms kul, par server nahi rukta

# Eviction (maxmemory = base + 2 MB)
CONFIG SET maxmemory-policy allkeys-lru   # 20000 SET me se 7311 bachi: e19999 hai, e0 hat gayi
CONFIG SET maxmemory-policy noeviction    # ~7252 ke baad: OOM command not allowed when used memory > 'maxmemory' ; GET chalta raha`, note:NOTE},
  mistakes:[
    `**Event-based invalidation ke saath TTL na rakhna.** Ek DEL chhoot ya fail ho gaya to purana data hamesha cache me rehta hai; TTL suraksha-jaal hai.`,
    `**Production me KEYS pattern chalana.** Asli me 2 lakh keys par bhi server ruka; badi keyspace par lambi der ke liye sab kuch atak jaata hai; SCAN ya tag/version design.`],
  quiz:[
    {q:`Cache busting kaise kaam karta?`, a:`**Key me version/namespace**; version badhao (INCR) to purani keys bekaar (koi nahi padhta, TTL se saaf). Ek hi atomic kaam se group invalid.`},
    {q:`allkeys-lru aur noeviction?`, a:`**allkeys-lru:** memory bharne par sabse purani keys hata deta (asli me nayi bachi, purani gayi). **noeviction:** naya likhna mana (OOM error), padhna chalta.`}],
  recap:`TTL (aasan, thoda purana), event-based (DEL + TTL jaal), tag-based (SADD + DEL), cache busting (version INCR). KEYS vs SCAN. Eviction (allkeys-lru vs noeviction). Race (purana cache me ghusna). Kya invalidate. Milakar.`,
  can:[`Kaam ke hisaab se TTL, event, tag ya version invalidation chun sakte ho.`, `KEYS ke khatre aur eviction policy ka asar samjhte ho.`]},

{ i:9, slug:'redis-pub-sub-publish-subscribe-psubscribe-real-time-messaging', icon:'volume', title:'Redis Pub/Sub — PUBLISH, SUBSCRIBE, PSUBSCRIBE — real-time messaging',
  hook:`Pub/Sub = **radio**: **station (channel) par bolo, jo us waqt sun raha wahi sunega**; baad me sunne wale ko purana nahi milega. **Chat, live notification, cache-invalidation ka signal.** Asli me **do subscriber (ek channel, ek pattern) ke saath publish kiya, aur "koi nahi sun raha" par message seedha kho gaya** (publish ne 0 diya).`,
  points:[
    `**Teen kaam:** [[SUBSCRIBE news]] (channel sunna), [[PUBLISH news hello]] (bhejna), [[PSUBSCRIBE news.*]] (**pattern wale kai channels**). **Subscriber ko message turant push hota** (poll nahi).`,
    `**Asli me (do terminal jaisa):** **Terminal A:** [[SUBSCRIBE news]] -> "subscribe, news, 1". **Terminal B:** [[PSUBSCRIBE news.*]]. **Phir [[PUBLISH news hello]] -> return 1** (**kitne subscribers ko mila**), A ko **"message, news, hello"** mila. **[[PUBLISH news.in hi]] -> 1**, B ko **"pmessage, news.*, news.in, hi"** (**pattern, channel, message**). **[[PUBLISH nobody x]] -> 0** (**koi sunne wala nahi**).`,
    `**Fire-and-forget (sabse zaroori):** **message kahin save nahi.** **Jo us pal sun raha uska, warna kho gaya** (asli me nobody par 0, aur wo message ab kahin nahi). **Subscriber ka connection toota to beech ke messages gaye.** **At-most-once delivery.** **Isliye kaam ka data (order) Pub/Sub se nahi; Streams/queue se** (agla topic).`,
    `**Dekhna:** [[PUBSUB CHANNELS]] (**kaun se channels me sunne wale**; asli me news), [[PUBSUB NUMSUB news]] (**kitne**: 1), [[PUBSUB NUMPAT]] (**kitne pattern**: 1). **Debugging me kaam.**`,
    `**Subscriber ki connection (dhyan):** **SUBSCRIBE ke baad wo connection sirf pub/sub commands (subscribe/unsubscribe/ping) ke liye** (RESP2, docs). **Isliye alag connection** (client libraries me alag subscriber client). **Node (ioredis):** [[const sub = new Redis(); sub.subscribe('news'); sub.on('message', (ch, msg) => ...)]]; **publish ke liye alag [[const pub = new Redis()]].**`,
    `**Kaam:** (1) **Chat/live notification** (server -> Socket.io/WebSocket clients; WebSocket wala chapter): **kai server instances me ek hi message sab ko** (har server subscriber, ek publish sab tak). (2) **Cache invalidation ka signal** (sab app instances ka local cache saaf). (3) **Chhote events, jahan miss chal jaaye** (live cursor, typing indicator).`,
    `**Seemayein:** **koi history/ack/retry nahi.** **Slow subscriber ka buffer bharne par Redis use kaat sakta** (client-output-buffer-limit, docs; verify). **Pattern subscribe bahut ho to har publish par matching ka kharcha.** **Cluster me message sab nodes tak jaata (bhaari ho sakta)**; **sharded pub/sub (SPUBLISH, Redis 7.0)** hash slot ke hisaab se (docs; verify, maine nahi chalaya).`,
    `**Pub/Sub vs List vs Stream:** **Pub/Sub:** turant, **ek se kai**, kho sakta. **List (BLPOP):** **ek job ek worker**, save hota (par ack nahi). **Stream:** **save + consumer group + ack + replay** (agla topic). **Kaam ka message hai to Stream; "abhi kisi ko bata do" hai to Pub/Sub.**`,
    `**Reliable banana (sujhav):** **pehle database/stream me likho, Pub/Sub se sirf "kuch badla" ka ishara bhejo**, **subscriber ishara pa kar data database se padhe.** **Ishara kho gaya to bhi (polling/TTL se) theek.**`,
    `**Galtiyan:** (1) **Zaroori data ko Pub/Sub se bhejna (kho sakta).** (2) **Ek hi connection se subscribe aur doosre commands.** (3) **Subscriber ke aane se pehle ke messages ki umeed.** (4) **PUBLISH ke return 0 ko ignore karna.** (5) **Bahut zyada patterns.** (6) **Slow subscriber ko chhod dena (buffer).** (7) **Cluster me bhaari broadcast na sochna.** (8) **Ack/retry ki umeed.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15 (do redis-cli subscriber chalakar)
# A: SUBSCRIBE news            -> subscribe news 1
# B: PSUBSCRIBE news.*         -> psubscribe news.* 1
PUBLISH news hello             # 1     (A ko mila)  : message news hello
PUBLISH news.in hi             # 1     (B ko mila)  : pmessage news.* news.in hi
PUBLISH nobody x               # 0     (koi sun nahi raha: message kho gaya)
PUBSUB CHANNELS                # news
PUBSUB NUMSUB news             # news 1
PUBSUB NUMPAT                  # 1

// Node (ioredis) ka roop (maine nahi chalaya)
// const sub = new Redis(); const pub = new Redis();        // alag connections
// sub.subscribe('news'); sub.on('message', (ch, msg) => console.log(ch, msg));
// await pub.publish('news', 'hello');`, note:NOTE},
  mistakes:[
    `**Zaroori data (order, payment) ko Pub/Sub se bhejna.** Koi sun nahi raha to message seedha kho jaata hai (asli me PUBLISH ne 0 diya); durable ke liye Streams.`,
    `**Subscribe ki hui connection se hi doosre normal commands chalana.** Wo connection pub/sub mode me atak jaati hai; subscriber ke liye alag connection rakho.`],
  quiz:[
    {q:`Pub/Sub me message kho kab jaata?`, a:`**Jab us waqt koi subscriber na ho ya connection tooti ho.** Save/ack nahi hota (at-most-once). Asli me PUBLISH nobody ne 0 diya.`},
    {q:`PUBLISH ka return kya?`, a:`**Kitne subscribers tak message gaya** (channel + pattern milakar).`}],
  recap:`SUBSCRIBE/PSUBSCRIBE/PUBLISH. Return = receivers. Fire-and-forget, kho sakta. PUBSUB CHANNELS/NUMSUB/NUMPAT. Alag subscriber connection. Chat/signals. Seemayein. vs List vs Stream. Ishara + database.`,
  can:[`Pub/Sub se simple live notification/broadcast bana sakte ho.`, `Pub/Sub kab kaafi nahi (kho sakta), ye pehchaan sakte ho.`]},

{ i:10, slug:'redis-streams-xadd-xread-xgroup-xack-durable-message-queue', icon:'activity', title:'Redis Streams — XADD, XREAD, XGROUP, XACK — durable message queue',
  hook:`Pub/Sub kho jaata hai; List me ack nahi. **Stream = "gaadi ki ledger": har entry ka ID, jodi hui entries save, kai workers ka group, har kaam ka acknowledge.** **Order process karne, email bhejne** ke liye. Asli me **XADD, XRANGE, XREAD, consumer group, XPENDING, XACK, XAUTOCLAIM (mare worker ka kaam doosre ko)** sab chalaya.`,
  points:[
    `**XADD (jodna):** [[XADD orders * item shoes qty 2]] -> **ID lauta jaise 1793466141739-0** (**asli me: milliseconds time - sequence**). **[[*]] = Redis khud ID de.** **ID hamesha badhti**: **asli me chhoti ID (1-1) dene par error "The ID specified in XADD is equal or smaller than the target stream top item".** **Entry = field-value jodi** (hash jaisi). [[XLEN orders]] -> entries ki ginti.`,
    `**XRANGE / XREAD (padhna):** [[XRANGE orders - + COUNT 2]] -> **pehli 2 entries** (**[[- +]] = shuru se ant**). [[XREAD COUNT 2 STREAMS orders 0]] -> **ID 0 ke baad ki entries** (asli me dono). **[[XREAD STREAMS orders $]]** -> **sirf naye (abhi se)**: asli me kuch naya nahi to khaali; [[BLOCK ms]] ke saath **naye ka intezaar.** **Fark List se: entries padhne se hat'ti nahi** (log jaisa), **kaun kahan tak padha wo tumhari ID.**`,
    `**Consumer group (kaam baantna):** [[XGROUP CREATE orders workers 0]] (**group "workers", shuru se**; [[$]] = sirf naye). **Group ke andar kai consumers (c1, c2), ek entry ek hi consumer ko:** [[XREADGROUP GROUP workers c1 COUNT 1 STREAMS orders >]] -> **ek entry (asli me shoes)**; **[[>]] = "jo kisi ko nahi mili"**. **Jitne worker, kaam baant jaata.**`,
    `**Pending aur ack (surakshit):** **Padh lene se entry "pending" (kaam chal raha)**: [[XPENDING o w]] -> **asli me 1 pending, id aur consumer c1.** **Kaam khatam: [[XACK o w <id>]] -> 1** (asli me), phir [[XPENDING]] -> **0.** **Ack ke bina wo pending rehti.** **Galat id par XACK 0 deta** (asli me "1-1" par 0, kuch nahi hua).`,
    `**Mare hue worker ka kaam doosre ko (asli me):** c1 ne entry padhi par **ack nahi kiya (crash)**. **[[XAUTOCLAIM o w c2 100 0]]** (**jo 100 ms se zyada pending, c2 apne naam kar le**) -> **asli me wahi "bag" entry c2 ko mil gayi**; [[XPENDING o w - + 10]] me ab **owner c2, delivery count 2.** **c2 ne kaam karke XACK -> pending 0.** **Retry/crash-recovery built-in** (List me ye khud likhna padta). **Delivery count dekh kar bahut baar fail wali entry "dead letter" me.**`,
    `**Apni pending dubara padhna:** [[XREADGROUP GROUP workers c1 STREAMS orders 0]] (**ID 0** = **mere pending**; asli me wahi entries). **Restart ke baad worker pehle apne pending khatam kare, phir [[>]]** se naye.`,
    `**Dekhna:** [[XINFO GROUPS orders]] (asli me consumers, pending, **last-delivered-id**, **lag**), [[XINFO CONSUMERS orders workers]] (har consumer ka pending/idle), [[XGROUP CREATECONSUMER]] (c3 jodna). **Monitoring me lag aur pending badhta to worker dheema/mara.**`,
    `**Stream ko chhota rakhna:** **Stream badhta hi jaata**: [[XTRIM orders MAXLEN 1]] (asli me 1 entry hatayi) ya [[XADD ... MAXLEN ~ 100 * ...]] (**~ = lagbhag, tez**). [[XDEL id]] ek entry. **Policy: kitna itihaas** (ginti/MINID samay). **Group me bina ack wali entry trim hone se kho sakti (verify karo).**`,
    `**Stream vs Pub/Sub vs List:** **Pub/Sub:** kho sakta. **List:** ek worker, ack khud (LMOVE). **Stream:** **save, itihaas, consumer groups, ack, retry, replay**, thoda zyada seekhna. **Kafka jaisa chhota (Kafka se kam scale/ecosystem).** **BullMQ jaise tools queue ke liye bhi Redis (List/Zset/Stream) par bane** (pichhla BullMQ chapter).`,
    `**Seemayein:** **Redis RAM me: stream badha to memory**; **durability persistence (AOF/RDB) par nirbhar** (verify karo); **at-least-once**: **ack se pehle crash = dobara milega**, isliye **handler idempotent** (idempotent jobs ka chapter). **Order ek stream me theek, kai streams ke beech nahi.** **Cluster me ek stream ek hi node (slot).**`,
    `**Galtiyan:** (1) **XACK bhoolna (pending badhti, kaam dobara).** (2) **Handler idempotent na hona.** (3) **Stream ko bina trim ke badhne dena (memory).** (4) **XREADGROUP me > aur 0 ka farq na samajhna.** (5) **Mare consumer ke pending ko XAUTOCLAIM na karna.** (6) **Khud ID de kar chhoti ID dena (error).** (7) **Redis ko Kafka ki jagah bade pairaimane par.** (8) **Ek hi consumer naam kai workers me.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15
XADD orders * item shoes qty 2                 # 1793466141739-0   (ms-seq, Redis ne di)
XADD orders 1-1 item x                         # ERR The ID specified in XADD is equal or smaller than the target stream top item
XRANGE orders - + COUNT 2                      # 2 entries
XREAD COUNT 2 STREAMS orders 0                 # purani entries
XREAD STREAMS orders $                         # (khaali: abhi koi naya nahi)

XGROUP CREATE o w 0
XREADGROUP GROUP w c1 COUNT 1 STREAMS o >      # ek entry: item shoes
XPENDING o w                                   # 1 pending (c1)
XACK o w <id>                                  # 1       -> XPENDING: 0

# c1 ne entry li par ack nahi kiya (mar gaya):
XREADGROUP GROUP w c1 COUNT 1 STREAMS o >      # item bag
XAUTOCLAIM o w c2 100 0                        # bag entry c2 ko mil gayi
XPENDING o w - + 10                            # <id> c2 ... delivery count 2
XACK o w <id>                                  # 1       -> pending 0

XREADGROUP GROUP w c1 STREAMS o 0              # c1 ke apne pending
XINFO GROUPS orders                            # consumers, pending, last-delivered-id, lag
XTRIM orders MAXLEN 1                          # 1 (entries hatayi)`, note:NOTE},
  mistakes:[
    `**Kaam khatam hone par XACK na bhejna.** Entry pending rehti hai aur XAUTOCLAIM/restart par dobara milti hai (kaam dohra); handler idempotent aur ack hamesha.`,
    `**Stream ko trim kiye bina badhne dena.** Redis RAM me hai, memory bharti jaati hai; XTRIM MAXLEN ya XADD ... MAXLEN ~ lagao.`],
  quiz:[
    {q:`Consumer group ka fayda?`, a:`**Entries kai workers me baant-ti (ek entry ek worker)**, pending/ack se crash me bhi kaam nahi khota (XAUTOCLAIM se doosra utha leta). List me ye khud likhna padta.`},
    {q:`XREADGROUP me > aur 0?`, a:`**>** = jo kisi ko nahi mili (naye). **0** = mere pending (jo padhi par ack nahi hui).`}],
  recap:`XADD (ID ms-seq, badhti), XLEN, XRANGE, XREAD ($ naye, BLOCK). Consumer group: XGROUP CREATE, XREADGROUP >, XPENDING, XACK. XAUTOCLAIM. XINFO. XTRIM/MAXLEN. vs Pub/Sub, List. At-least-once, idempotent.`,
  can:[`Stream aur consumer group se durable queue ka dhancha samajh sakte ho.`, `Pending/ack/XAUTOCLAIM se crash-recovery ki soch lagaa sakte ho.`]},

{ i:11, slug:'redis-transactions-multi-exec-discard-watch-optimistic-locking', icon:'swap', title:'Redis transactions — MULTI, EXEC, DISCARD, WATCH — optimistic locking',
  hook:`SQL ka transaction yaad hai: **sab ya kuch nahi, rollback.** **Redis ka MULTI/EXEC alag**: **commands line me lagao, EXEC par ek saath chalte** (beech me koi nahi ghusta), **par rollback nahi.** **WATCH** se "meri padhi cheez badli to ruk jao" (optimistic lock). Asli me **dono tarah ke error, WATCH ka asli takraav, aur lost update: 5 threads x 200 par GET/SET se 303 (1000 chahiye), INCR se 1000** dekhe.`,
  points:[
    `**MULTI / EXEC:** [[MULTI]] -> OK; **har command QUEUED** (chalta nahi, line me); [[EXEC]] -> **sab ek saath, natije ki list.** **Asli me:** [[SET a 1]], [[INCR a]], [[GET a]] queue karke EXEC -> **[OK, 2, 2]**. **Beech me koi doosra client nahi ghusta** (ek block atomic).`,
    `**DISCARD:** [[MULTI]]; [[SET f 1]]; [[DISCARD]] -> **queue fenk di**, asli me [[EXISTS f]] = **0.**`,
    `**Error 1: galat command (queue ke waqt, asli me):** [[MULTI]]; [[SET b 1]]; [[BADCMD x]] -> **turant error "unknown command"**; [[SET c 3]]; [[EXEC]] -> **"EXECABORT Transaction discarded because of previous errors"**: **poora transaction radd** (asli me b aur c dono set nahi hue). Galat argument ([[SET]] bina value) par bhi wahi.`,
    `**Error 2: chalte waqt (asli me, ROLLBACK NAHI):** [[d]] pehle se string (x). [[MULTI]]; **[[LPUSH d 1]]** (string par list command) aur [[SET e 5]] queue kiye: [[EXEC]] -> **natije [OK, WRONGTYPE error, OK]**: **galat wali fail hui, baaki chale** (asli me [[GET e]] = 5 aur [[GET d]] = x). **Redis rollback nahi karta** (docs ka tark: **code ki galti queue me pakadi jaani chahiye, itna kaam badhata**). **SQL se bada fark: partial commit ho sakta.**`,
    `**Isolation (padhna):** **MULTI ke andar GET queue me jaata, natija EXEC par** (beech me padhkar if-else nahi kar sakte). **"Padho, soch kar likho" ke liye WATCH ya Lua** (agla topic).`,
    `**WATCH (optimistic lock):** [[WATCH bal]]; [[val = GET bal]]; ...; [[MULTI]]; [[SET bal val-30]]; [[EXEC]]. **Agar WATCH ke baad kisi aur ne [[bal]] badla to EXEC fail (nil/WatchError), kuch nahi chala.** **Asli me (redis-py):** hamne bal=100 padhne ke baad **doosre client ne 500 kar diya**, to **EXEC ne WatchError diya aur bal 500 hi raha** (galat 70 nahi likha). **Retry loop:** [[while True: try: watch; read; multi; set; execute; break; except WatchError: continue]] -> **asli me 500 se 470 sahi.** **"Optimistic": lock nahi lagate, takraav par dobara.**`,
    `**Lost update ka asli saboot:** **5 threads x 200 baar "GET, +1, SET"** -> **asli me final 303** (1000 chahiye the): **beech me doosre ke badlav kho gaye.** **Wahi kaam [[INCR]] se** -> **asli me 1000.** **Seekh:** **ek-command atomic (INCR/HINCRBY) pehle; nahi to WATCH/Lua.** (SQL me pichhle chapter ka lost update 4/20 jaisa.)`,
    `**Client me transaction:** **redis-py me [[pipeline()]] default transaction jaisa (MULTI/EXEC)**, **ioredis me [[multi().set().incr().exec()]]**, **WATCH ke liye alag API (verify karo apni library).** **Pipeline aur transaction alag**: **pipeline sirf round-trip bachata (atomic nahi)**, **transaction atomic.** (redis-py me [[transaction=False]] se sirf pipeline.)`,
    `**Cluster me:** **MULTI ke sab keys ek hi slot par (hash tag, topic 14)**, warna CROSSSLOT. **WATCH bhi.**`,
    `**Kab kya:** **do-teen writes ek saath, koi beech me na aaye** -> **MULTI/EXEC.** **Padhkar likhna** -> **WATCH + retry** (kam takraav) **ya Lua** (zyada/jatil). **Bahut takraav** -> **Lua/ek-command atomic.** **Paise jaise zaroori hisaab Redis me mat (database)** (persistence aur rollback ki kami).`,
    `**Galtiyan:** (1) **Redis transaction me rollback ki umeed (asli me partial chala).** (2) **MULTI me padh kar if-else.** (3) **GET + SET ko atomic maan lena (303/1000).** (4) **WATCH ke baad retry na likhna.** (5) **Pipeline ko transaction samajhna.** (6) **Alag slots ke keys cluster me.** (7) **Bahut lambi MULTI (server rukta).** (8) **Paise ka hisaab sirf Redis me.**`
  ],
  code:{demo:false, src:`# Asli redis-server 7.0.15 + redis-py
MULTI ; SET a 1 ; INCR a ; GET a ; EXEC          # OK QUEUED QUEUED QUEUED -> [OK, 2, 2]
MULTI ; SET b 1 ; BADCMD x ; SET c 3 ; EXEC      # ... ERR unknown command ... EXECABORT Transaction discarded because of previous errors
MGET b c                                         # (nil) (nil)   <- dono nahi hue
SET d x
MULTI ; LPUSH d 1 ; SET e 5 ; EXEC              # [WRONGTYPE ..., OK]   <- galat wali fail, doosri chali (rollback nahi)
GET d ; GET e                                    # x ; 5
MULTI ; SET f 1 ; DISCARD ; EXISTS f             # 0

# WATCH (redis-py): bal = 100
# p.watch('bal'); v = int(p.get('bal'))          # 100
# (doosra client: SET bal 500)
# p.multi(); p.set('bal', v - 30); p.execute()   # WatchError ; bal 500 hi raha
# retry loop: watch -> read -> multi -> set -> execute   # 470

# Lost update (5 threads x 200)
#   GET + app me +1 + SET   -> final 303   (1000 chahiye)
#   INCR                    -> final 1000`, note:NOTE},
  mistakes:[
    `**Redis transaction ko SQL jaisa rollback wala maan lena.** Asli me chalte waqt ki galti (list command string par) sirf wahi command fail hui, baaki chale; code ki galtiyan pehle pakdo.`,
    `**Padh kar likhne ke liye bina WATCH ke GET + SET karna.** Asli me 5 threads x 200 par 303 aaya (1000 chahiye); INCR, WATCH + retry ya Lua use karo.`],
  quiz:[
    {q:`WATCH kya karta?`, a:`**Optimistic lock**: WATCH ke baad kisi aur ne key badli to EXEC fail (WatchError), kuch nahi chalta; app **retry**. Asli me bal 500 hi raha, retry se 470.`},
    {q:`Redis me rollback hota?`, a:`**Nahi.** Queue ke waqt galat command par poora EXECABORT, par chalte waqt ki galti par baaki commands chal jaate (partial).`}],
  recap:`MULTI/EXEC (queue, ek saath), DISCARD. Do error (EXECABORT, chalte waqt partial, rollback nahi). Padhna queue me. WATCH + retry. Lost update 303 vs INCR 1000. Pipeline != transaction. Cluster slots. Kab MULTI/WATCH/Lua.`,
  can:[`MULTI/EXEC aur WATCH se simple atomic kaam aur optimistic lock likh sakte ho.`, `Redis transaction aur SQL transaction ka fark (rollback nahi) bata sakte ho.`]},
];
