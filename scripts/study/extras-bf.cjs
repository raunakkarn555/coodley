// Extra depth for Stage 2.5 · Background Jobs · topics 0-7
module.exports = {
'why-background-jobs-email-image-reports-webhooks': {
  deep:[
    ['Seedha test', `**"Kya user is kaam ke khatam hone tak ruke?"** Haan (login, order ki jaanch) to request me. Nahi (welcome mail, thumbnail) to job me. Beech wala kaam: "ho raha hai" dikhao aur status poll karo. Asli me signup endpoint mail ko job me daalne par **202, 86 ms** me laut aaya (nakli mail, local).`],
    ['setTimeout kyun queue nahi', `setTimeout ya memory ke array me job **restart par kho jaati**, retry nahi, dikhti nahi, aur kai server hon to koi ek job ek hi ko nahi deta. Redis par bani queue me jobs surakshit, retry aur dashboard milta.`]],
  compare:{title:'Request me ya job me', head:['Kaam','Kahan','Kyun'], rows:[
    ['Login/order jaanch','Request','Natija turant chahiye'],
    ['Welcome mail','Job','Dheema, fail ho sakta'],
    ['Thumbnail','Job','CPU/memory'],
    ['Report PDF','Job','Kai second']]},
  before:[['event-loop','Node ek thread par.'],['background-jobs-bullmq','Pehla parichay.']],
  after:[['queue-concepts-producer-consumer-broker-job-worker','Shabdavali.']] },

'queue-concepts-producer-consumer-broker-job-worker': {
  deep:[
    ['At-least-once', `Queue **kam se kam ek baar** chalane ka vaada karti, **theek ek baar ka nahi**. Crash ya retry me job do baar chal sakti; isliye idempotent likho. Asli getJobCounts ke states: waiting, active, completed, failed, delayed, prioritized, waiting-children.`],
    ['Queue, pub/sub, stream', `**Queue**: har job ek hi worker ko (kaam baantna). **Pub/Sub**: ek khabar sab subscribers ko. **Stream (Kafka)**: log jaisa, kai consumers apni jagah se padhte. Background kaam ke liye queue.`]],
  compare:{title:'Bhoomikayen', head:['Naam','Kaam','BullMQ me'], rows:[
    ['Producer','Job daalta','Queue.add'],
    ['Broker','Jobs sambhalta','Redis'],
    ['Worker','Job chalata','new Worker'],
    ['Job','Kaam ka tukda','name + data + opts']]},
  before:[['why-background-jobs-email-image-reports-webhooks','Kyun.']],
  after:[['redis-basics-needed-for-bullmq','Redis.']] },

'redis-basics-needed-for-bullmq': {
  deep:[
    ['Asli keys', `Queue "demo" ke liye BullMQ ne **bull:demo:wait (list)**, **delayed (sorted set)**, har job ka **hash**, **events (stream)**, id counter aur meta banaya. Dekhne ko [[redis-cli --scan --pattern 'bull:demo:*']]; production me [[KEYS *]] nahi.`],
    ['Teen settings', `**maxmemory-policy noeviction** (warna jobs hat sakti), **persistence** (sandbox me appendonly no tha, restart par jobs jaati), **maxRetriesPerRequest null** (warna error "must be null"). Managed Redis ki setting verify karo.`]],
  compare:{title:'Redis types', head:['Type','BullMQ me use'], rows:[
    ['List','wait (line)'],
    ['Sorted set','delayed (samay se)'],
    ['Hash','Job ke fields'],
    ['Stream','events']]},
  before:[['caching-with-redis','Cache me Redis.'],['queue-concepts-producer-consumer-broker-job-worker','Shabdavali.']],
  after:[['bullmq-setup-queue-worker-connection','Setup.']] },

'bullmq-setup-queue-worker-connection': {
  deep:[
    ['Do process', `**start:api** aur **start:worker** alag. Worker ko API ke saath chalane par bhaari kaam API ko dhima karta aur ek crash dono girata. Queue ek baar banao, har request par nahi. **worker.on('error')** zaroor.`],
    ['Chhoti galtiyan jo asli me pakdi', `jobId me colon: **"Custom Id cannot contain :"** (dash use karo). Connection me maxRetriesPerRequest na dena: error. Bull Board ke adapter ka import .js ke saath: ERR_PACKAGE_PATH_NOT_EXPORTED.`]],
  compare:{title:'Events', head:['Event','Kab','Kaam'], rows:[
    ['completed','Job safal','Log/metric'],
    ['failed','Job fail','Log, retry dekho'],
    ['error','Redis/worker error','Zaroori listener'],
    ['stalled','Lock chhoota','Dobara chalegi']]},
  before:[['redis-basics-needed-for-bullmq','Redis.'],['pm2-process-management-cluster-restart-logs','Process chalana.']],
  after:[['job-options-attempts-backoff-delay-priority-removeoncomplete','Options.']] },

'job-options-attempts-backoff-delay-priority-removeoncomplete': {
  deep:[
    ['Asli nateeje', `Exponential 500: retry **0.6s aur 1.0s** baad. delay 1500 wali job **1.6s** par. **Bina priority wali job priority wali se bhi pehle chali**, phir priority 1, phir 10. Isliye ya sab par priority do ya alag queue.`],
    ['jobId dedupe ki seema', `Same jobId tab tak rokta jab tak job Redis me ho: completed job rakhi to **runs 1**, **removeOnComplete true** par hata di to wahi id par **runs 2**. DB UNIQUE hi pakka guard.`]],
  compare:{title:'Option', head:['Option','Kaam','Dhyan'], rows:[
    ['attempts','Kul koshish (default 1)','Retry chahiye to badhao'],
    ['backoff','Retry ke beech intezar','Exponential'],
    ['delay','Der se shuru','Redis me delayed'],
    ['priority','Chhota = pehle','Bina priority aage'],
    ['removeOnComplete','Hatana','age/count rakho']]},
  before:[['build-retry-exponential-backoff','Backoff.'],['bullmq-setup-queue-worker-connection','Setup.']],
  after:[['scheduled-repeatable-jobs-cron-style','Schedule.']] },

'scheduled-repeatable-jobs-cron-style': {
  deep:[
    ['Upsert ka jaadu', `**upsertJobScheduler** do baar chalane par bhi scheduler **1** hi raha (asli). Isliye har app instance start par upsert kar sakta; server cron se ulta (10 server = 10 baar). Ticks asli me 0.1, 1.1, 2.2, 3.2 s; **removeJobScheduler** ke baad koi tick nahi.`],
    ['Time zone aur chhoote run', `Pattern bina tz ke server ke time (aksar UTC) par: IST ke 2 baje ke liye UTC 20:30. tz option aur **worker band the to chhoote runs** ka behavior alag se nahi jaancha; **verify karo**.`]],
  compare:{title:'Schedule ke tareeke', head:['Tareeka','Fayda','Nuksan'], rows:[
    ['OS cron','Saada','Ek machine, retry nahi'],
    ['Cloud scheduler','Managed','Alag vendor'],
    ['BullMQ scheduler','Retry, dashboard, ek hi baar','Redis chahiye']]},
  before:[['job-options-attempts-backoff-delay-priority-removeoncomplete','Delay.']],
  after:[['concurrency-rate-limiting-workers','Raftar.']] },

'concurrency-rate-limiting-workers': {
  deep:[
    ['Asli naap', `6 jobs x 500 ms: **concurrency 1 = 3.0 s**, **concurrency 3 = 1.0 s**. Limiter {max 2, duration 1000}: jobs **2-2 karke** (8.9, 9.9, 11.0 s). CPU wale kaam par concurrency se faayda nahi, zyada worker process lagao.`],
    ['Kul parallel', `**Process ki ginti x concurrency** (4 x 5 = 20) ko DB pool aur bahar ki API seema se milao. Chhoti aur bhaari jobs alag queue me, warna bhaari chhoti ko rok deti.`]],
  compare:{title:'Concurrency vs limiter', head:['Pehlu','Concurrency','Limiter'], rows:[
    ['Matlab','Ek saath kitni','Samay me kitni'],
    ['Kab','I/O raftar','Bahar ki API seema'],
    ['Asli','3.0s -> 1.0s','2-2 jodi me']]},
  before:[['event-loop','Event loop.'],['rate-limiting-express-rate-limit','Rate limit.']],
  after:[['idempotent-jobs-duplicate-handling','Duplicate.']] },

'idempotent-jobs-duplicate-handling': {
  deep:[
    ['Teen layer', `**(1)** jobId se duplicate add rokna, **(2)** DB me UNIQUE claim (pending -> sent), **(3)** bahar ke provider ko idempotency key. Check-then-act me race hota; pehle claim, phir kaam, phir mark.`],
    ['Kaam ke hisaab se', `Welcome mail me ek aadh duplicate jhel sakte, paisa/refund/stock me nahi. Image resize natural idempotent (wahi path par overwrite). Pehle sochna: "do baar chala to kya bigdega?"`]],
  compare:{title:'Duplicate rokne ke layer', head:['Layer','Rokta','Seema'], rows:[
    ['jobId','Double add','removeOnComplete par toot-ta'],
    ['DB UNIQUE claim','Race, retry','Asli guard'],
    ['Provider key','Bahar ka duplicate','Provider par nirbhar']]},
  before:[['idempotency-keys-duplicate-payment-protection','Payments me idempotency.']],
  after:[['failed-jobs-dead-letter-handling-alerts','Fail.']] },
};
