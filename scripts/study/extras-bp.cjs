// Extra depth for Stage 3.2 · Redis · 15 topics
const R=['redis-data-structures-string-list-set-sorted-set-hash-stream-hyperloglog-bitmap','string-commands-get-set-mget-mset-incr-decr-append-getset-setnx','key-expiration-expire-expireat-ttl-persist-ex-option-in-set','hash-commands-hget-hset-hmget-hmset-hdel-hgetall-hkeys-hvals','list-commands-lpush-rpush-lpop-rpop-lrange-blpop-queues-stacks','set-commands-sadd-srem-smembers-sismember-sinterstore-sunion-sdiff','sorted-set-zadd-zrange-zrangebyscore-zrank-zincrby-zpopmin-leaderboards','caching-patterns-cache-aside-write-through-write-behind-read-through','cache-invalidation-ttl-event-based-tag-based-cache-busting','redis-pub-sub-publish-subscribe-psubscribe-real-time-messaging','redis-streams-xadd-xread-xgroup-xack-durable-message-queue','redis-transactions-multi-exec-discard-watch-optimistic-locking','lua-scripting-eval-atomic-custom-operations','redis-cluster-sharding-hash-slots-failover','redis-use-cases-sessions-rate-limiting-distributed-locks-job-queues-real-time-analytics'];
const MG='when-to-use-mongodb-vs-postgresql';
module.exports = {
[R[0]]: {
  deep:[
    ['HyperLogLog', `10000 alag users par ginti 9979 aayi (~0.2% galti), memory sirf ~14 KB.`],
    ['Bitmap', `Bit-position 10 lakh par ek bit set karne se string 125,001 byte (~122 KB) ban gayi.`]],
  compare:{title:'Kaam ke hisaab se type', head:['Kaam','Type'], rows:[
    ['Counter, cache','string'],['Queue/latest-N','list'],['Unique, tags','set'],['Leaderboard','sorted set'],['Object','hash'],['Durable queue','stream'],['Unique ginti (anumaan)','HyperLogLog']]},
  before:[[MG,'Mongo vs PostgreSQL.']],
  after:[[R[1],'String commands.']] },
[R[1]]: {
  deep:[
    ['INCR ke jaal', `Text, "007" aur 64-bit overflow par INCR error deta (asli me).`],
    ['SET NX', `Lock ke liye SET key val NX PX ms ek hi command me; SETNX + alag EXPIRE me beech me crash ka jaal.`]],
  compare:{title:'Commands', head:['Command','Kaam'], rows:[
    ['MSET/MGET','Kai ek round-trip me'],['INCR','Atomic counter'],['GETDEL','Padho aur hatao'],['SET NX','Sirf na ho to']]},
  before:[[R[0],'Data types.']],
  after:[[R[2],'Expiry.']] },
[R[2]]: {
  deep:[
    ['SET TTL mita deta', `SET s4 v2 ke baad TTL -1 ho gaya; KEEPTTL ya dobara EX do.`],
    ['TTL -1 aur -2', `-1: key hai par TTL nahi. -2: key hai hi nahi.`]],
  compare:{title:'Expire ke tareeke', head:['Tareeka','Baat'], rows:[
    ['SET ... EX','Set ke saath'],['EXPIRE','Baad me, seconds'],['EXPIREAT','Nishchit samay'],['PERSIST','TTL hatao']]},
  before:[[R[1],'Strings.']],
  after:[[R[3],'Hash.']] },
[R[3]]: {
  deep:[
    ['HSET ka return', `HSET kitne NAYE field jude batata; purana field badalne par 0 (fail nahi).`],
    ['Hash vs JSON', `Hash me ek field atomic badalte; JSON string me poora padho-badlo-likho.`]],
  compare:{title:'Hash vs JSON string', head:['Baat','Hash / JSON'], rows:[
    ['Ek field badalna','Seedha / poora likhna'],['Nested object','Nahi / haan'],['Atomic counter','HINCRBY / nahi']]},
  before:[[R[2],'Expiry.']],
  after:[[R[4],'Lists.']] },
[R[4]]: {
  deep:[
    ['LPUSH ka kram', `LPUSH q a b c se list c, b, a bani (har push baayein sire par).`],
    ['Reliable queue', `LMOVE se processing list me rakho, kaam ke baad LREM; seedha LPOP me crash par job kho jaata.`]],
  compare:{title:'Queue / stack', head:['Chahiye','Commands'], rows:[
    ['Queue (FIFO)','RPUSH + LPOP'],['Stack (LIFO)','LPUSH + LPOP'],['Latest N','LPUSH + LTRIM'],['Intezaar','BLPOP']]},
  before:[[R[3],'Hash.'],['background-jobs-bullmq','BullMQ queue.']],
  after:[[R[5],'Sets.']] },
[R[5]]: {
  deep:[
    ['Set ganit', `s1={b,c,d}, s2={c,d,e}: SINTER c,d; SUNION b,c,d,e; SDIFF s1 s2 = b.`],
    ['Kram', `SMEMBERS ka kram tay nahi; kram chahiye to sorted set.`]],
  compare:{title:'Set ganit', head:['Command','Natija'], rows:[
    ['SINTER','Dono me common'],['SUNION','Sab milakar'],['SDIFF A B','A me, B me nahi']]},
  before:[[R[4],'Lists.']],
  after:[[R[6],'Sorted sets.']] },
[R[6]]: {
  deep:[
    ['Syntax', `ZADD key score member: score pehle. Ulta likha to galat data ya float error.`],
    ['Barabar score', `Barabar score wale members naam ke akshar-kram se aate (a, b, c).`]],
  compare:{title:'Top-N', head:['Chahiye','Command'], rows:[
    ['Top-3 pehle','ZREVRANGE lb 0 2 WITHSCORES'],['Mera rank (top = 1)','ZREVRANK + 1'],['Score badhao','ZINCRBY'],['Sabse kam nikalo','ZPOPMIN']]},
  before:[[R[5],'Sets.']],
  after:[[R[7],'Caching patterns.']] },
[R[7]]: {
  deep:[
    ['Asli napa', `PostgreSQL ki bhaari query MISS ~110 ms, cache HIT ~0.28 ms (ek local machine par).`],
    ['Stampede', `Expire par 20 requests ne 20 baar database maara; lock (SET NX PX) lagane par sirf 1 call.`]],
  compare:{title:'Chaar pattern', head:['Pattern','Baat'], rows:[
    ['Cache-aside','App khud: dekho, na mila to DB, cache me rakho'],['Read-through','Cache khud DB se bharta'],['Write-through','Dono me sync likho'],['Write-behind','Pehle cache, DB baad me (khatra)']]},
  before:[['caching-with-redis','Redis caching ka parichay.'],['explain-analyze-read-query-plans-seq-index-bitmap-scan','Pehle query napo.']],
  after:[[R[8],'Cache kab hatayein.']] },
[R[8]]: {
  deep:[
    ['KEYS vs SCAN', `2 lakh keys par KEYS ~24 ms me server ruka; SCAN server ko nahi rokta par kai round-trip.`],
    ['Eviction', `allkeys-lru par nayi keys bachi, purani gayi; noeviction par naya likhna mana par padhna chalta.`]],
  compare:{title:'Invalidation', head:['Tareeka','Baat'], rows:[
    ['TTL','Aasan, thoda purana'],['Event-based','Taza, har jagah code'],['Tag-based','Group ek saath'],['Version busting','Ek INCR se group invalid']]},
  before:[[R[7],'Caching patterns.']],
  after:[[R[9],'Pub/Sub.']] },
[R[9]]: {
  deep:[
    ['Kho sakta', `PUBLISH nobody x ne 0 diya: koi sun nahi raha to message kho gaya.`],
    ['Alag connection', `SUBSCRIBE ke baad wo connection pub/sub mode me; subscriber ke liye alag connection.`]],
  compare:{title:'Teeno me', head:['Tareeka','Baat'], rows:[
    ['Pub/Sub','Turant, ek se kai, kho sakta'],['List','Ek worker, save'],['Stream','Save + ack + replay']]},
  before:[[R[8],'Cache invalidation.'],['websockets-ws-socket-io','WebSockets.']],
  after:[[R[10],'Durable queue.']] },
[R[10]]: {
  deep:[
    ['Ack aur claim', `XREADGROUP se padhi entry pending rehti; XACK se hatti; mare worker ki pending XAUTOCLAIM se doosre ko mili (delivery count 2).`],
    ['ID', `XADD * ms-seq ID deta; chhoti ID dene par error.`]],
  compare:{title:'XREADGROUP ke ID', head:['ID','Matlab'], rows:[
    ['>','Naye, kisi ko nahi mile'],['0','Mere pending']]},
  before:[[R[9],'Pub/Sub.'],['idempotent-jobs-duplicate-handling','Idempotent jobs.']],
  after:[[R[11],'Transactions.']] },
[R[11]]: {
  deep:[
    ['Rollback nahi', `Chalte waqt ki galti par sirf wahi command fail hua, baaki chale (asli me GET e = 5).`],
    ['Lost update', `5 threads x 200 par GET/SET se 303, INCR se 1000.`]],
  compare:{title:'Do error', head:['Kab','Natija'], rows:[
    ['Queue ke waqt galat command','EXECABORT, sab radd'],['Chalte waqt galti','Baaki chalte, rollback nahi']]},
  before:[[R[6],'Atomic INCR/ZINCRBY.']],
  after:[[R[12],'Lua.']] },
[R[12]]: {
  deep:[
    ['Safe lock release', `Galat token par 0, sahi token par 1: token check + DEL ek script me.`],
    ['Type jaal', `Float 3.7 integer 3 ban gaya; false nil ban gaya.`]],
  compare:{title:'Kaun sa', head:['Zarurat','Tareeka'], rows:[
    ['Ek command atomic','INCR/HINCRBY'],['Kuch commands ek saath','MULTI/EXEC'],['Padho-soch-likho','Lua / WATCH']]},
  before:[[R[11],'Transactions.']],
  after:[[R[13],'Cluster.']] },
[R[13]]: {
  deep:[
    ['Hash tag', `{user:1}:cart aur {user:1}:orders dono slot 10778 par; MSET {u}:a ... chal gaya.`],
    ['Failover', `Master kill karne par uski replica master bani, cluster_state ok; purana master replica bankar judd gaya.`]],
  compare:{title:'Errors', head:['Error','Matlab'], rows:[
    ['MOVED','Key doosre node ki'],['CROSSSLOT','Kai keys alag slots par']]},
  before:[[R[12],'Lua ke keys.']],
  after:[[R[14],'Asli use-cases.']] },
[R[14]]: {
  deep:[
    ['Rate limit', `Fixed window me INCR + EXPIRE (alag chalane ka jaal); sliding window sorted set se. Dono me 5 ok phir BLOCK.`],
    ['Pipeline', `2000 GET ek-ek ~203 ms, pipeline ~21 ms.`]],
  compare:{title:'Use-case', head:['Kaam','Tool'], rows:[
    ['Session','Hash + TTL'],['Rate limit','INCR+EXPIRE / zset'],['Lock','SET NX PX + Lua'],['Queue','LMOVE / Stream'],['Unique ginti','HyperLogLog']]},
  before:[[R[13],'Cluster.'],['rate-limiting-express-rate-limit','Express rate limit.']],
  after:[['er-diagrams-entities-attributes-relationships-cardinality-1-1-1-n-m-n','Agla: Stage 3.3.']] },
};
