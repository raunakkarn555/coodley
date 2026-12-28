// Stage 2.5 · Chapter c2-5-5 · topics 0-3
module.exports = [
{ i:0, slug:'why-background-jobs-email-image-reports-webhooks', icon:'clock2', title:'Why background jobs — email, image processing, reports, webhooks',
  hook:`Chai ki tapri par **chai banane me 2 minute** lagte. Agar har grahak ke liye **line rok kar** chai banti, to **line lambi.** Isliye **order lo, parchi do, agle ko dekho**, chai peeche banti rehti. **API ke saath bhi yahi:** jo kaam **grahak ko turant dikhana zaroori nahi**, use **background job** bana do.`,
  points:[
    `**Problem:** request ke andar **bhaari kaam** karo to **user ko spinner**, **timeout**, aur **server ki line** lag jaati. Node ek thread par chalta ([[event-loop]]), to **ek bhaari kaam sabko rokta.** Jo kaam **jawab ke liye zaroori nahi**, use **baad me, alag jagah** karo.`,
    `**Kaun se kaam background me jaate:** (1) **Email/SMS/notification** (SMTP dheema, kabhi fail). (2) **Image/video processing** (resize, compress). (3) **Reports/PDF/export** (kai second). (4) **Webhook bhejna** ya **bahar ki API bulana** (doosre ka server dheema ho sakta). (5) **Search index/cache update.** (6) **Payment ke baad invoice** (pichhla [[gst-invoices-reconciliation-basics-indian-businesses]]). (7) **Saaf-safai (cleanup)** aur **schedule wale kaam.**`,
    `**Seedha test:** "**kya user is kaam ke khatam hone tak intezar kare?**" **Haan** (login, order ki jaanch) to **request me.** **Nahi** (welcome mail, thumbnail) to **job me.** **Beech wala:** user ko **"ho raha hai"** dikha kar **status poll** karo (pichhle Payments ka status page jaisa).`,
    `**Fayda 1: tez jawab.** Asli me signup endpoint **202 sirf 86 ms me** laut aaya (mail ka intezar nahi; ye local fake mail ke saath tha, asli SMTP par samay alag). **Fayda 2: retry.** Mail provider ek minute gira to **job dobara chalegi**, user ka signup nahi tootta. **Fayda 3: raftar par kaabu** (ek saath kitni jobs: concurrency, rate limit). **Fayda 4: API aur kaam alag scale.**`,
    `**Nuksan/keemat:** (1) **Naya hissa: Redis + worker process** chalane, dekhne, deploy karne. (2) **Eventually consistent:** mail "abhi" nahi, **kuch der me.** (3) **Debugging mushkil** (error kisi aur process me). (4) **Job do baar chal sakti** (idempotent likho). (5) **Order ki guarantee kam.** **Chhote kaam ke liye** [[setTimeout]] ya seedha await kaafi ho sakta; **queue tab jab bharose ya raftar ki zaroorat ho.**`,
    `**"setTimeout se kaam chala lo" kyun galat:** (1) **Server restart/crash** par **jo memory me tha, gaya** (job kho gayi). (2) **Retry nahi.** (3) **Dikhta nahi** kaun atka. (4) **Kai server** hon to koi **ek hi job kisi ek ko** nahi deta. Queue ye sab deti: **Redis me jobs surakshit**, retry, dashboard.`,
    `**Alag process kyun (worker):** API ka kaam **jawab dena**; worker ka kaam **bhaari kaam.** **Alag process** me worker ka **CPU/crash API ko nahi chhuta.** Bahut bhaari CPU kaam ke liye [[worker-threads]]/[[child-process]] bhi, par **queue ka worker** to saamanya **alag Node process** hai. Pehle ka overview: [[background-jobs-bullmq]].`,
    `**Webhook ka udaharan:** payment gateway ka webhook **jaldi 200** chahta; **bhaari kaam queue me** (pichhla [[payment-webhooks-signature-retries-idempotency]]). **Apne webhook bhejne** me bhi: **bahar ka URL dheema/band** ho sakta, to **retry + backoff** job se (pichhla [[build-retry-exponential-backoff]]).`,
    `**Galtiyan:** (1) **Sab kuch queue me** (login bhi!). (2) **Queue me daalkar bhool jaana** (fail dekhna nahi). (3) **Job me bada data.** (4) **Idempotency nahi.** (5) **Worker API ke andar.** (6) **User ko "ho gaya" bol dena** jabki job abhi baaki. (7) **Redis ke bina "queue"** (memory array). (8) **Chhoti cheez ke liye bhaari system.** (9) **Job ka natija kahin nahi rakhna** (status page kaise?).`
  ],
  code:{demo:false, src:`// Pehle (dheema): mail request ke andar -> user mail ka intezar karta
app.post('/signup', async (req, res) => {
  const user = await db.createUser(req.body);
  await sendWelcomeMail(user.email);          // 2-3 second, SMTP gira to signup bhi fail
  res.status(201).json(user);
});

// Baad me (tez): sirf job daalo, turant jawab
app.post('/signup', async (req, res) => {
  const user = await db.createUser(req.body);
  await mailQueue.add('welcome', { userId: user.id }, { jobId: 'welcome-' + user.id });
  res.status(202).json({ ok: true });         // asli me 86 ms (local, nakli mail)
});

// Worker (alag process): mail yahan jaata, fail par retry
new Worker('mail', async (job) => sendWelcomeMail(await db.getUser(job.data.userId)), { connection });

// Nuksan yaad rakho: mail "abhi" nahi, "kuch der me" -> eventually consistent`, note:`Mail ko request se hataakar job me daalne par signup tez ho gaya aur retry mil gayi. Ye sab local Redis par chala; asli SMTP ka samay alag hoga.`},
  mistakes:[
    `**Har kaam ko queue me daal dena.** Login jaise kaam jinka natija turant chahiye queue me gaye to user atak jaata; sirf wahi kaam queue me jo jawab ke liye zaroori nahi.`,
    `**setTimeout ya memory ke array ko queue samajhna.** Restart par jobs kho jaati, retry aur dashboard nahi hota; Redis par bani queue se jobs surakshit rehti.`],
  quiz:[
    {q:`Kaun sa kaam background me jaana chahiye?`, a:`Jiska **natija user ko turant nahi chahiye** aur jo **dheema ya fail ho sakta**: email/SMS, image/video processing, reports/PDF, bahar ki API ya webhook bhejna, cleanup. Login jaise turant natije wale kaam request me.`},
    {q:`Queue ke fayde aur keemat?`, a:`**Fayde:** tez jawab, retry, raftar par kaabu, API/worker alag scale, restart par jobs surakshit. **Keemat:** Redis + worker chalana, eventually consistent, debugging mushkil, job do baar chal sakti isliye idempotent likhna.`}],
  recap:`Bhaari/dheema/fail hone wale kaam jawab ke liye zaroori nahi to job me. Email, image, report, webhook, cleanup. Fayde: tez jawab, retry, raftar, alag scale. Keemat: Redis+worker, eventual consistency, debugging, idempotency. setTimeout/memory array queue nahi.`,
  can:[`Pehchan sakte ho ki kaun sa kaam request me aur kaun sa background job me jaaye.`, `Queue ke fayde aur keemat dono samjha sakte ho.`]},

{ i:1, slug:'queue-concepts-producer-consumer-broker-job-worker', icon:'swap', title:'Queue concepts — producer, consumer, broker, job, worker',
  hook:`**Post office** socho. Tum **chitthi daalte** (producer), **letter box** use sambhalta (broker), **dakiya** uthakar baantta (worker/consumer). **Chitthi khud (job)** me pata aur saaman hota. **Teen alag log**, isliye **ek ruk jaye to baaki chalte.** Queue ki saari shabdavali yahin se samajh aati.`,
  points:[
    `**Producer:** wo jo **job banata aur queue me daalta.** Aam taur par **tumhari API** ([[queue.add(...)]]). **Job daalkar aage badhta**, natije ka intezar nahi. Ek queue ke **kai producer** ho sakte (API, cron, doosri service).`,
    `**Broker:** beech ka **godaam**: jobs **tab tak sambhalta** jab tak koi **uthaye.** **BullMQ me broker = Redis.** (Doosre: RabbitMQ, SQS, Kafka.) **Broker band to queue band**, isliye **Redis ka khayal** (pichhla [[redis-basics-needed-for-bullmq]]).`,
    `**Job:** **kaam ka ek tukda**: [[name]] (kis tarah ka, jaise [[welcome-mail]]), [[data]] (JSON, chhota), [[opts]] (attempts, delay...), aur **state.** **Job me id do, poora data nahi**: worker id se DB se laaye (taaki **purana/bada data Redis me na ho**, aur **taaza hi mile**).`,
    `**Worker / Consumer:** jo **queue se job uthakar chalata.** Function **bina error ke khatam** to **completed**, **error throw** to **failed** (aur retry). **Alag process**; **kai worker** ek hi queue par laga sakte, har job **ek hi worker** ko milti (BullMQ lock se).`,
    `**Job ki zindagi (states):** [[waiting]] (line me) -> [[active]] (chal rahi) -> [[completed]] ya [[failed]]. **Side raaste:** [[delayed]] (baad ke liye), [[prioritized]] (priority wali), [[waiting-children]] (flow me bachchon ka intezar). **Asli getJobCounts ne ye naam diye** (waiting, active, completed, failed, delayed, prioritized, waiting-children).`,
    `**At-least-once delivery (zaroori vichaar):** queue aam taur par **"kam se kam ek baar"** chalane ka vaada karti, **"theek ek baar" ka nahi.** Worker **crash** ho ya **lock chhoote** to **job dobara chalti** (pichhla [[interview-worker-crashes-midway]] me asli test). **Isliye job idempotent** (agle topics).`,
    `**Order aur parallel:** **FIFO** (jo pehle aaya pehle) **default**, par **concurrency > 1** ya **kai worker** ho to **poora kram guarantee nahi.** **Asli test:** priority wali jobs **bina priority wali ke baad** chali (dekho agla [[job-options-attempts-backoff-delay-priority-removeoncomplete]]). **Kram chahiye** to concurrency 1 ya flow/dependency.`,
    `**Queue vs Pub/Sub vs Stream:** **Queue**: har job **ek hi** worker ko (kaam baantna). **Pub/Sub**: ek message **sab subscribers** ko (khabar phailana). **Stream (Kafka)**: **log** ki tarah, kai consumers apni jagah se padhte, **dobara padh sakte.** **Background kaam = queue.**`,
    `**Galtiyan:** (1) **Producer aur worker ko ek hi cheez** samajhna (alag process zaroori). (2) **Exactly-once maan lena.** (3) **Job me bada/purana data.** (4) **Kram ki guarantee maan lena** (concurrency ke saath). (5) **Queue ko database** ki tarah use (natija/state wahi nahi). (6) **Pub/sub aur queue mila dena.** (7) **Job ka naam har baar naya/aleatory** (monitoring kharab). (8) **Ek hi queue me sab** (mail, image, report mile; alag queue behtar).`
  ],
  code:{demo:false, src:`// Teeno ek nazar me (BullMQ + Redis, asli me chalaya)
import { Queue, Worker } from 'bullmq';
const connection = { host: '127.0.0.1', port: 6379, maxRetriesPerRequest: null };

// PRODUCER: job banata aur queue me daalta
const queue = new Queue('mail', { connection });
await queue.add('welcome', { userId: 42 });          // name + data (chhota, id)

// BROKER = Redis (jobs yahin rehti): redis-cli me bull:mail:* keys dikhti

// WORKER / CONSUMER: job uthakar chalata
new Worker('mail', async (job) => {
  console.log(job.name, job.data);                   // welcome { userId: 42 }
  return 'sent';                                     // return -> completed ; throw -> failed
}, { connection });

// Asli getJobCounts ke naam: waiting, active, completed, failed, delayed, prioritized, waiting-children
// At-least-once: crash par job dobara chal sakti -> idempotent likho`, note:`Producer, broker aur worker teen alag bhoomikayen hain. States ke naam asli getJobCounts se liye.`},
  mistakes:[
    `**Queue ko exactly-once maan lena.** Crash ya lock chhootne par job dobara chalti; mail ya payment jaise kaam me idempotency na ho to double asar hota.`,
    `**Job me poora bada data rakhna.** Redis bharta aur data purana ho jaata; job me id do aur worker DB se taaza data laaye.`],
  quiz:[
    {q:`Producer, broker, worker me kaun kya?`, a:`**Producer** job banata/daalta (API). **Broker** jobs sambhalta (BullMQ me Redis). **Worker/consumer** job uthakar chalata; success par completed, throw par failed.`},
    {q:`At-least-once ka matlab aur asar?`, a:`Job **kam se kam ek baar** chalegi, par **crash/retry me do baar** bhi ho sakti. Isliye **job idempotent** likhni chahiye (natija ek hi).`}],
  recap:`Producer daalta, broker (Redis) sambhalta, worker chalata. Job = name+data(id)+opts+state. States: waiting, active, completed, failed, delayed, prioritized, waiting-children. At-least-once, order ki guarantee nahi. Queue != pub/sub != stream.`,
  can:[`Queue ki shabdavali (producer, broker, job, worker) sahi samjha sakte ho.`, `At-least-once ka asar jaan kar job idempotent rakhna jaante ho.`]},

{ i:2, slug:'redis-basics-needed-for-bullmq', icon:'layers', title:'Redis basics needed for BullMQ',
  hook:`BullMQ ka **godaam Redis** hai. Poora Redis seekhna zaroori nahi; **bas itna ki jobs wahan kaise dikhti**, aur **kaun si 3 setting galat to dukh.** Jaise **gaadi chalane ke liye engine ka poora gyaan nahi**, par **petrol aur oil dekhna** aana chahiye.`,
  points:[
    `**Redis kya:** **memory me chalne wala key-value store**, bahut tez. **Data types:** string, **list**, hash, set, **sorted set**, stream. **Cache** ke liye mashhoor ([[caching-with-redis]]); BullMQ **isi ko queue ki tarah** use karta. Port **6379** default.`,
    `**Zaroori commands (asli me chalaye):** [[SET greeting namaste]] / [[GET greeting]]; [[EXPIRE greeting 100]] / [[TTL greeting]] (100 second); [[LPUSH q a b c]], [[RPOP q]], [[LLEN q]] (list = line); [[HSET job:1 to a@b.com tries 0]] / [[HGETALL job:1]] (hash = job ke fields); [[ZADD delayed 1700000000 j1]] / [[ZRANGE delayed 0 -1 WITHSCORES]] (sorted set = samay se chhanta hua).`,
    `**BullMQ Redis me kya banata (asli keys):** queue "demo" ke liye: [[bull:demo:wait]] (**list**, line), [[bull:demo:delayed]] (**sorted set**, baad wali), [[bull:demo:1]] (**hash**: name, data, opts, timestamp, delay, priority), [[bull:demo:id]] (id counter), [[bull:demo:events]] (**stream**), [[bull:demo:meta]], [[bull:demo:marker]]. **Matlab:** queue = list + sorted set + hashes; **dekhne ke liye** [[redis-cli --scan --pattern 'bull:demo:*']].`,
    `**Keys ka prefix:** default [[bull:<queueName>:...]]. **Kai app ek hi Redis** share karen to **prefix badlo** ya alag Redis/DB, warna **naam takrane** ka dar. **Production me** [[KEYS *]] **mat chalao** (poora Redis rok deta); [[SCAN]] use karo.`,
    `**maxmemory-policy = noeviction (zaroori):** Redis memory bhare to **kuch keys hata sakta** (eviction). **Queue ki jobs hatna = job ka gum hona.** Isliye BullMQ ke Redis me [[maxmemory-policy noeviction]] chahiye (asli Redis 7.0 me default yehi tha: [[noeviction]]; **managed Redis (ElastiCache/Upstash) me dekho**, aksar [[allkeys-lru]] hota; **verify karo**). **Cache aur queue ke liye alag Redis** behtar.`,
    `**Persistence:** Redis **memory me**; restart par data jaa sakta. **RDB** (snapshot) aur **AOF** (har likhai ka log). **Asli sandbox me** [[appendonly no]] aur [[save]] khaali tha, yani **restart par jobs gayi.** Jobs ko bachana ho to **AOF (appendonly yes)** ya **managed Redis jo persistence deta** (verify). **Saaf soch:** queue ka Redis bhi **bharose ka** hona chahiye.`,
    `**Connection ka niyam:** Worker ke liye ioredis options me [[maxRetriesPerRequest: null]] zaroori. **Bhoolne par** asli error: [[BullMQ: Your redis options maxRetriesPerRequest must be null.]] **Queue (producer) ke liye** zaroori nahi par **ek hi config sab jagah** rakhna aasaan. **Blocking connection:** Worker apne liye **alag connection** banata (isliye ek ioredis instance **share** karne me dhyan; seedha options object dena saada).`,
    `**Redis ko surakshit rakho:** **password** ([[requirepass]]/ACL), **private network** (internet par 6379 khula **kabhi nahi**: bots minuton me dhoondhte), **TLS** (managed me [[rediss://]]). **Job data me secret/password nahi** (Redis me plain dikhta). **Backup/replica** ki yojana. (Pichhla [[environment-variables-env-secrets-never-hardcode]] se URL env me.)`,
    `**Galtiyan:** (1) **maxRetriesPerRequest** na dena (error). (2) **Eviction wale Redis** par queue (jobs ghaayab). (3) **Redis public internet par**, bina password. (4) **KEYS * production me.** (5) **Persistence ke bina** socha jobs bachengi. (6) **Cache aur queue ek hi Redis**, memory ki jang. (7) **Ek hi Redis par kai app, same prefix.** (8) **Job data me secret.** (9) **Local aur prod ka Redis alag version/setting** (verify).`
  ],
  code:{demo:false, src:`# redis-cli me (asli me chalaya, Redis 7.0)
SET greeting namaste        # OK
GET greeting                # namaste
EXPIRE greeting 100         # 1
TTL greeting                # 100
LPUSH q a b c ; RPOP q ; LLEN q          # list = line  -> a ; 2
HSET job:1 to a@b.com tries 0 ; HGETALL job:1     # hash = job ke fields
ZADD delayed 1700000000 j1 ; ZRANGE delayed 0 -1 WITHSCORES   # sorted set = samay se

# BullMQ ne queue "demo" ke liye ye keys banai (redis-cli --scan --pattern 'bull:demo:*'):
#   bull:demo:wait (list)  bull:demo:delayed (zset)  bull:demo:1 (hash: name,data,opts,timestamp,delay,priority)
#   bull:demo:id  bull:demo:events (stream)  bull:demo:meta  bull:demo:marker

CONFIG GET maxmemory-policy   # noeviction  (queue ke liye zaroori; managed me verify karo)
CONFIG GET appendonly         # no -> restart par jobs jaa sakti hain

// Node me: worker ke liye maxRetriesPerRequest: null warna
// "BullMQ: Your redis options maxRetriesPerRequest must be null."
const connection = { host: '127.0.0.1', port: 6379, maxRetriesPerRequest: null };`, note:`Redis ke zaroori commands aur BullMQ ki asli keys redis-cli se dekhi gayi. noeviction aur persistence ki setting queue ke liye khaas dhyan ki baat hai.`},
  mistakes:[
    `**Queue ke Redis me eviction policy na dekhna.** Memory bharne par jobs hat sakti; BullMQ ke liye noeviction rakho aur managed Redis ki setting verify karo.`,
    `**Redis ko bina password internet par khula chhodna.** Koi bhi jobs padh ya badal sakta; private network, password aur TLS lagao.`],
  quiz:[
    {q:`BullMQ Redis me jobs kaise rakhta?`, a:`Asli keys se dikha: **wait (list)**, **delayed (sorted set)**, **har job ka hash** (name, data, opts...), **events (stream)**, id counter aur meta. Dekhne ko **redis-cli --scan --pattern 'bull:<queue>:*'**.`},
    {q:`maxmemory-policy noeviction kyun zaroori?`, a:`Eviction wale Redis me memory bharne par **keys (yani jobs) hat sakti**. Queue me job hatna kaam ka gum hona; isliye **noeviction**, aur cache/queue ke liye alag Redis behtar.`}],
  recap:`Redis in-memory key-value store; list, hash, sorted set, stream. BullMQ keys: wait(list), delayed(zset), job hash, events(stream). noeviction zaroori, persistence (AOF) sochna, maxRetriesPerRequest null, password+private network+TLS, KEYS * nahi SCAN. Cache aur queue alag Redis.`,
  can:[`Redis me BullMQ ki keys redis-cli se dekh kar queue ka haal samajh sakte ho.`, `Queue ke Redis ki safe settings (noeviction, persistence, security) jaanch sakte ho.`]},

{ i:3, slug:'bullmq-setup-queue-worker-connection', icon:'wrench', title:'BullMQ setup — Queue, Worker, connection',
  hook:`Ab **haath gande** karte hain: **install, Redis chalu, Queue banao, Worker banao, job chalao.** Kaam teen line ka, par **kuch chhoti baatein** (connection, alag process, events) **na samjhe to raat ko dikkat.** Yahan sab **asli me chalaya** hua hai.`,
  points:[
    `**Install aur Redis:** [[npm i bullmq]] (maine **bullmq 6.5.0** chalaya; **tumhare version me API badal sakti, docs dekho**). **Redis chahiye:** local par [[redis-server]] ya Docker ([[docker run -p 6379:6379 redis:7]]; pichhla Docker chapter). **Connection:** [[{ host, port, maxRetriesPerRequest: null }]] (pichhla topic).`,
    `**Queue banana (producer):** [[const queue = new Queue('mail', { connection })]]. **Naam** queue ki pehchan; **worker usi naam se** jodta. **Job daalna:** [[await queue.add('welcome', { userId: 42 })]] -> **Job object** lautta ([[job.id]]). **Queue ko app me ek baar banao**, har request par naya nahi (connection leak).`,
    `**Worker banana (consumer):** [[new Worker('mail', async (job) => { ... }, { connection })]]. **Function me** [[job.name]], [[job.data]], [[job.attemptsMade]]. **Return** = completed (value [[job.returnvalue]] me), **throw** = failed. **Worker banate hi chalna shuru**, **alag file/process** me rakho ([[worker.js]]).`,
    `**Project ka dhaancha:** [[src/queues/mail.queue.js]] (Queue + job helpers), [[src/workers/mail.worker.js]] (Worker), [[src/worker.js]] (entry: sab workers shuru), [[src/server.js]] (API). **package.json me do script:** [[start:api]], [[start:worker]]. **Deploy me do alag process/container** (pichhla [[pm2-process-management-cluster-restart-logs]]). **Helper:** [[addWelcomeMail(userId)]] taaki **job ka naam/options ek jagah.**`,
    `**Events (haal sunna):** [[worker.on('completed', (job, result) => ...)]], [[worker.on('failed', (job, err) => ...)]], [[worker.on('error', err => ...)]] (**error listener zaroor**, warna **Redis tootne par process gir sakta**), [[worker.on('stalled', ...)]], [[worker.on('progress', ...)]]. **Poori queue ka haal** [[QueueEvents]] se (alag connection). **Asli me chalaya:** failed event me [[job.attemptsMade]] aur [[err.message]] mile.`,
    `**Job ka natija aur progress:** [[return { sent: true }]] -> [[job.returnvalue]]. **Lambi job** me [[await job.updateProgress(50)]] (asli me image job ne **33, 67, 100** diya). **UI ko batane** ke liye ye (status page poll). **Bada natija Redis me mat rakho**, **DB/file me rakho** aur id lautao.`,
    `**Job nikalna aur dekhna:** [[await queue.getJob(id)]], [[await queue.getJobCounts('waiting','active','completed','failed')]], [[await queue.getFailed()]], [[await job.retry()]], [[await job.remove()]], [[await queue.obliterate({ force: true })]] (**saari queue saaf, sirf test me!**). **Asli getJobCounts** ne counts diye (test ke dauran dekhe).`,
    `**Naming ke niyam:** **queue ka naam chhota, kaam ke hisaab se** ([[mail]], [[image]], [[report]]); **job ka naam kriya jaisa** ([[welcome]], [[resize]]). **jobId me [[:]] nahi** (asli error: [[Custom Id cannot contain :]]), **dash [[-]] use karo** ([[welcome-42]]). **Queue ke naam badalna** = **nayi queue** (purani jobs wahin rah jaati).`,
    `**Galtiyan:** (1) **Worker aur API ek process** (production me). (2) **Har request par new Queue()** (connection leak). (3) **worker.on('error') nahi.** (4) **maxRetriesPerRequest null nahi.** (5) **Job me bada data.** (6) **jobId me colon.** (7) **Queue ka naam badal dena** (jobs bhool gayi). (8) **Test me obliterate production Redis par chalana.** (9) **Version ki API (docs) na dekhna.**`
  ],
  code:{demo:false, src:`// src/queues/mail.queue.js  (producer)
import { Queue } from 'bullmq';
export const connection = { host: process.env.REDIS_HOST, port: 6379, maxRetriesPerRequest: null };
export const mailQueue = new Queue('mail', { connection });
export const addWelcomeMail = (userId) =>
  mailQueue.add('welcome', { userId }, { jobId: 'welcome-' + userId });   // colon nahi, dash

// src/workers/mail.worker.js  (consumer) - ALAG process me chalta
import { Worker } from 'bullmq';
export const mailWorker = new Worker('mail', async (job) => {
  const user = await db.getUser(job.data.userId);            // id se taaza data
  await sendMail(user.email, 'Swagat hai');
  await job.updateProgress(100);
  return { sent: true };                                     // job.returnvalue
}, { connection, concurrency: 5 });

mailWorker.on('completed', (job) => console.log('done', job.id));
mailWorker.on('failed', (job, err) => console.error('fail', job.name, job.attemptsMade, err.message));
mailWorker.on('error', (err) => console.error('redis/worker error', err));   // zaroori

// package.json: "start:api": "node src/server.js", "start:worker": "node src/worker.js"
// Asli me chala (bullmq 6.5.0, Redis 7.0): job completed, progress 33/67/100, galat jobId (colon) par error`, note:`Queue, Worker, events aur do alag process ka dhaancha. Chhoti galtiyan (colon wali jobId, error listener) asli me pakdi gayi.`},
  mistakes:[
    `**Worker ko API server ke saath hi chalana.** Bhaari kaam API ko dhima karta aur ek crash dono girata; start:api aur start:worker alag chalao.`,
    `**Worker par error listener na lagana.** Redis connection tootne par unhandled error se process gir sakta; hamesha worker.on('error') lagao.`],
  quiz:[
    {q:`Queue aur Worker ko kaise jodte?`, a:`**Same queue naam** se: [[new Queue('mail')]] job daalta, [[new Worker('mail', fn)]] chalata. Dono ko **Redis connection** (maxRetriesPerRequest null). Worker alag process me.`},
    {q:`Setup me kaun si chhoti galtiyan bachni chahiye?`, a:`Har request par new Queue, **error listener na hona**, **jobId me colon** (asli error: Custom Id cannot contain :), maxRetriesPerRequest na dena, aur worker ko API process me chalana.`}],
  recap:`npm i bullmq + Redis. Queue (producer) ek baar, Worker (consumer) alag process. connection maxRetriesPerRequest null. Events completed/failed/error (error zaroor). updateProgress, returnvalue, getJobCounts, retry. jobId me colon nahi. Do scripts: start:api, start:worker.`,
  can:[`BullMQ ka Queue aur Worker alag process me sahi connection ke saath chala sakte ho.`, `Events se job ka haal sun sakte ho.`]},
];
