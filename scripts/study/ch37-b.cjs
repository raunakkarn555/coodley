// Stage 2.5 · Chapter c2-5-5 · topics 4-7
module.exports = [
{ i:4, slug:'job-options-attempts-backoff-delay-priority-removeoncomplete', icon:'sliders', title:'Job options — attempts, backoff, delay, priority, removeOnComplete',
  hook:`Har job ke saath **ek chhoti parchi** lag sakti: **kitni baar koshish karni, fail par kitna ruk kar, kab shuru karni, kitni zaroori, aur khatam hone par record rakhna ya nahi.** Ye **5 option** hi **90% asli kaam** sambhalte. Yahan sab **asli me chala kar** dekha hai, kuch natije **tumhe chaunka bhi sakte.**`,
  points:[
    `**attempts:** **kul koshishen** (pehli milakar). [[attempts: 3]] = **zyada se zyada 3 baar chalegi.** Default **1** (yani **retry nahi**). Fail par **backoff** ke baad dobara. **Asli me:** flaky job ne **try 1, 2 fail, try 3 safal.** **Retry sirf wahi** jo **kabhi-kabhi fail** ho (network); **pakka galat data** par retry bekaar (agla [[failed-jobs-dead-letter-handling-alerts]] me [[UnrecoverableError]]).`,
    `**backoff:** retry ke beech **intezar.** [[{ type: 'fixed', delay: 1000 }]] (har baar 1s) ya [[{ type: 'exponential', delay: 500 }]] (**500ms, 1000ms, 2000ms...**). **Asli me** exponential 500 par **retry 0.6s aur phir 1.0s ke baad** hui (0.1s -> 0.7s -> 1.7s). **Exponential kyun:** bahar ki service gir gayi to **sab jobs ek saath tuuntne se bachti**, use **saans** milti (pichhla [[build-retry-exponential-backoff]]). **Jitter** (thodi random der) ki baat BullMQ ke naye options me hai (**verify karo**).`,
    `**delay:** **itni der baad hi shuru.** [[delay: 60000]] = 1 minute. **Asli me:** [[delay: 1500]] wali job **1.6s par** chali (baaki turant). **Kaam ke udaharan:** "signup ke **1 ghante baad** reminder mail", **payment fail par 1 din baad retry.** Job tab tak **[[delayed]] state** me rehti (Redis ke sorted set me; pichhla [[redis-basics-needed-for-bullmq]]).`,
    `**priority:** **chhota number = zyada zaroori** ([[priority: 1]] pehle, [[priority: 10]] baad me). **Asli natija chaunkane wala:** bina priority wali job **pehle** chali, phir [[high]] (1), phir [[low]] (10). **Matlab:** **priority na dene wali jobs sabse aage** (priority 0 jaisi). **Isliye** ya to **sab par priority do** ya **alag queue** rakho. **Bahut priorities** performance par asar daalti (**verify**).`,
    `**removeOnComplete / removeOnFail:** **khatam hui jobs ko Redis se hatana.** [[true]] (turant hata), [[{ age: 3600, count: 1000 }]] (**1 ghanta ya 1000 tak** rakho), [[false]] (**hamesha** rakho, Redis bharta!). **removeOnFail** alag, [[{ age: 7*24*3600 }]] jaise **fail wali ko dinon rakho** (dekhne ke liye). **Default me completed jobs rukti**, isliye **kuch limit zaroor lagao**.`,
    `**Sabse zaroori chhupi baat (asli test):** [[removeOnComplete: true]] ke saath **jobId se dohra bachav toot jaata.** Same [[jobId]] **job Redis me rahi to** doosri add **nazarandaaz** ([[runs = 1]]); **job hata di gayi to** wahi id par **nayi job chal gayi** ([[runs = 2]]). **Isliye** dedupe chahiye to **natija kuch der rakho** (age wala option) ya **DB me idempotency** ([[idempotent-jobs-duplicate-handling]]).`,
    `**Sab ko ek jagah:** **defaultJobOptions** queue par: [[new Queue('mail', { connection, defaultJobOptions: { attempts: 4, backoff: {...}, removeOnComplete: {...}, removeOnFail: {...} } })]]. **Fayda:** har [[add]] me dohrana nahi. **Job me alag option** do to **wo default ko doosre ke upar** (override). **Asli me mail queue** isi tarah chali.`,
    `**Kuch aur option (naam jaano, tab docs me dekho):** [[lifo: true]] (**aakhri aaya pehle chale**), [[timeout]] ke liye **khud Promise.race/AbortSignal** (BullMQ me seedha job timeout nahi, **verify karo**), [[jobId]], [[parent]] (flow), [[repeat]]/scheduler (agla topic). **Option ke naam version ke saath badalte**, isliye **tumhare version ke docs** (maine bullmq 6.5.0 chalaya).`,
    `**Galtiyan:** (1) **attempts default 1** par retry socha. (2) **Backoff nahi** (turant retry, toofan). (3) **removeOnComplete false/default** (Redis bharta). (4) **removeOnFail true** (fail ka sabut gaya). (5) **Priority sirf kuch par** (baaki aage). (6) **removeOnComplete true + jobId dedupe** par bharosa. (7) **Bahut lamba delay** par server restart/Redis flush ka dhyan nahi. (8) **Pakke galat par bhi attempts 10.** (9) **Option version ke docs se nahi dekhe.**`
  ],
  code:{demo:false, src:`// Queue ke defaults: har job par ye lagenge (job ke apne option unhe override karte)
const mailQueue = new Queue('mail', { connection, defaultJobOptions: {
  attempts: 4,                                       // kul 4 koshish (pehli milakar)
  backoff: { type: 'exponential', delay: 500 },      // 0.5s, 1s, 2s ...
  removeOnComplete: { age: 3600, count: 1000 },      // 1 ghanta ya 1000 tak rakho
  removeOnFail: { age: 7 * 24 * 3600 },              // fail wali 7 din (dekhne ke liye)
}});

await mailQueue.add('welcome', { userId: 1 });                         // defaults ke saath
await mailQueue.add('reminder', { userId: 1 }, { delay: 60 * 60 * 1000 });   // 1 ghante baad
await mailQueue.add('invoice', { orderId: 9 }, { priority: 1 });       // zaroori: pehle
await mailQueue.add('newsletter', { id: 3 }, { priority: 10 });        // kam zaroori

// Asli natije (bullmq 6.5.0):
//  - priority na wali job pehle chali, phir priority 1, phir 10
//  - exponential 500: retry 0.6s aur 1.0s baad (try 1 -> 2 -> 3 safal)
//  - delay 1500 wali job 1.6s par chali
//  - jobId dedupe: job Redis me rahi to runs = 1 ; removeOnComplete true par runs = 2`, note:`Chaaron option asli me chalaye. Sabse chaunkane wali baatein: priority na wali job aage chali, aur removeOnComplete true par jobId dedupe toot gaya.`},
  mistakes:[
    `**removeOnComplete true rakhkar jobId se dohra job rokne ka bharosa.** Job hat jaane par wahi id dobara chal jaati (asli test me runs 2); natija kuch der rakho ya DB me idempotency lagao.`,
    `**Backoff ke bina attempts badhana.** Fail par turant barambar retry se bahar ki service par aur bojh padta; exponential backoff lagao.`],
  quiz:[
    {q:`attempts: 3 aur backoff exponential 500 ka asar?`, a:`Job **zyada se zyada 3 baar** chalegi; fail par **~0.5s phir ~1s** ruk kar dobara (asli me 0.7s aur 1.7s par). Teesri baar bhi fail to **failed** state.`},
    {q:`Priority ka kya chaunkane wala asar dikha?`, a:`**Chhota number zyada zaroori.** Par **bina priority wali jobs priority wali se bhi pehle** chali (asli test). To ya sab par priority do ya alag queue rakho.`}],
  recap:`attempts (kul koshish, default 1), backoff (fixed/exponential), delay, priority (chhota = pehle; bina priority sabse aage), removeOnComplete/Fail (age/count). defaultJobOptions. removeOnComplete true par jobId dedupe tootta. Version ke docs dekho.`,
  can:[`Job ke attempts, backoff, delay, priority aur cleanup option sahi tarah laga sakte ho.`, `removeOnComplete aur jobId dedupe ke takraav se bach sakte ho.`]},

{ i:5, slug:'scheduled-repeatable-jobs-cron-style', icon:'clock', title:'Scheduled and repeatable jobs (cron-style)',
  hook:`**Har raat 2 baje report**, **har ghante cleanup**, **mahine ki 1 tareekh ko bill.** Ye **ghadi se chalne wale** kaam hain. Server ke cron me daalna aasaan lagta par **kai server ho to har ek par chalega!** BullMQ ka **job scheduler** ek hi jagah **ek baar** chalata, aur **restart me bachta.** Asli me chala kar dekha.`,
  points:[
    `**Do tarah ke schedule:** (1) **Delayed (ek baar):** "**1 ghante baad**" ([[delay]], pichhla topic). (2) **Repeatable (baar-baar):** "**har 1 second/minute**" ([[every]]) ya **cron pattern** ([[pattern: '0 2 * * *']] = roz 2 baje). **Naye BullMQ me** [[upsertJobScheduler]] ye karta; **purana [[repeat]] option** puraana hua (**tumhare version me verify karo**; maine **bullmq 6.5.0** chalaya).`,
    `**Asli udaharan (chalaya):** [[await queue.upsertJobScheduler('every-1s', { every: 1000 }, { name: 'cleanup', data: { x: 1 } })]]. **Worker ne ticks diye:** **0.1s, 1.1s, 2.2s, 3.2s.** **Phir** [[removeJobScheduler('every-1s')]] ke baad **koi aur tick nahi**, aur [[getJobSchedulers()]] ki ginti **0.** **Scheduler** ek **template** hai jisse **har baar nayi job banti.**`,
    `**Upsert ka jaadu (kai server ke liye zaroori):** **upsert = hai to badlo, nahi to banao.** **Do baar** wahi [[upsertJobScheduler]] chalane par **bhi scheduler 1 hi** raha (asli me ginti 1). **Isliye har app instance start par upsert** kar sakta, **duplicate nahi.** Cron me **har server par alag** chalta (**10 server = 10 baar**); yahan **Redis me ek hi scheduler**, **ek worker** job leta.`,
    `**Cron pattern:** [[pattern: '0 2 * * *']] = **minute 0, ghanta 2, roz.** Paanch hisse: **minute ghanta din-mahina mahina hafte-ka-din.** [[*/15 * * * *]] = har 15 min; [[0 9 * * 1]] = har somvar 9 baje. **Time zone** ka option ([[tz: 'Asia/Kolkata']]; **verify karo** tumhare version me). **Bina tz ke server ka time (aksar UTC)**: IST ke 2 baje ke liye UTC me **20:30** (pichhli raat). **Ye galti aam hai.**`,
    `**Kaam chhoti rakho:** scheduled job **sirf shuru kare**, **bhaari kaam bachchon me baant**. Jaise **roz ki report:** scheduler job -> **har user ke liye ek job** ([[queue.addBulk]]) ya **flow** (agle [[flows-job-dependencies]]). **Ek bhaari job** lambi chale to **lock/stall** ka dar (pichhla [[interview-worker-crashes-midway]]).`,
    `**Kab-kab chhoot sakta (sochne ki baat):** **sab worker band** the (deploy/outage) to **us dauran ki ticks** ka kya? **Behavior version par nirbhar**, **maine alag se nahi jaanchi; verify karo.** **Isliye** jo kaam **chhoot jaye to bhi sahi** rahe: **"kal tak ka jo baaki hai wo karo"** (**watermark/state se**), **"sirf ab ka"** nahi. **Idempotent** rakho (agle [[idempotent-jobs-duplicate-handling]]).`,
    `**Server cron / OS cron / cloud scheduler se tulna:** **OS cron:** simple, par **ek machine**, **fail ka retry nahi**, **dikhta nahi.** **Cloud scheduler:** manage hota par **alag vendor.** **BullMQ scheduler:** **retry, dashboard, kai server me ek hi baar**, par **Redis chahiye.** **Chhoti project** me OS cron ya [[node-cron]] bhi chalta; **queue pehle se ho to scheduler** behtar.`,
    `**Scheduler dekhna aur badalna:** [[getJobSchedulers()]] se **list**, [[removeJobScheduler(id)]] se **hatana**, **upsert se samay badalna.** **Bull Board** (agle [[monitoring-bull-board]]) me bhi dikhte. **Id ko naam do** ([[daily-report]]), taaki **upsert wahi pakde.** **Purana [[repeat]] wale jobs migrate** karne ke liye docs dekho (**verify**).`,
    `**Galtiyan:** (1) **Har server par cron/setInterval** (kai baar chalna). (2) **tz bhoolna** (UTC par 2 baje). (3) **Ek bhaari scheduled job** (lock chhoot, stall). (4) **Chhoote run ka koi hisaab nahi.** (5) **Scheduler id random** (har deploy par naya scheduler = dohre ticks). (6) **Purana repeat option** naye version me. (7) **Test me scheduler hatana bhool jaana** (tick chalte rehte). (8) **Scheduled job idempotent nahi.** (9) **Lambi interval par delayed job** ko scheduler samajhna.`
  ],
  code:{demo:false, src:`// Har app instance start par upsert: scheduler Redis me ek hi rehta (asli me chalaya)
await reportQueue.upsertJobScheduler(
  'daily-report',                                         // scheduler ki pakki id (random nahi)
  { pattern: '0 2 * * *', tz: 'Asia/Kolkata' },           // roz 2 baje IST (tz option verify karo)
  { name: 'daily-report', data: {}, opts: { attempts: 3, backoff: { type: 'exponential', delay: 1000 } } }
);

// Worker: scheduled job sirf bachche banata, khud bhaari kaam nahi
new Worker('report', async (job) => {
  if (job.name === 'daily-report') {
    const users = await db.activeUserIds();
    await reportQueue.addBulk(users.map((id) => ({ name: 'user-report', data: { id }, opts: { jobId: 'rep-' + today() + '-' + id } })));
  }
}, { connection });

// Asli test (every: 1000): ticks 0.1s, 1.1s, 2.2s, 3.2s
//   do baar upsert -> getJobSchedulers() ginti 1
//   removeJobScheduler('every-1s') -> aage koi tick nahi, ginti 0
// Chhoote run (worker band the) ka behavior: alag se nahi jaanchi, verify karo`, note:`Scheduler ke ticks, dohre upsert se duplicate na banna aur remove asli me chalaya. Cron pattern aur tz option ka live run nahi kiya, verify karo.`},
  mistakes:[
    `**Har server par setInterval ya cron chalana.** Das instance par kaam das baar chalta; upsertJobScheduler se Redis me ek hi scheduler rakho.`,
    `**Cron ke pattern me time zone na dekhna.** Server UTC par ho to IST ke 2 baje ka kaam alag samay par chalta; tz option do ya UTC me hisaab karo.`],
  quiz:[
    {q:`upsertJobScheduler se kai server par duplicate kyun nahi banta?`, a:`**Upsert = hai to badlo, nahi to banao**, scheduler ki pakki id ke saath. Asli me do baar chalane par bhi **ginti 1** rahi; **Redis me ek hi scheduler**, ek worker job leta.`},
    {q:`Scheduled job ko chhoti kyun rakhein?`, a:`Bhaari kaam se **lock/stall** ka dar aur crash par poora dobara. Scheduler job **sirf bachche jobs banaye** (addBulk/flow); har bachcha chhota aur idempotent.`}],
  recap:`Delayed (ek baar) aur repeatable (every/pattern). upsertJobScheduler: do baar chalane par bhi ek; getJobSchedulers/removeJobScheduler. Cron pattern aur time zone. Chhoti scheduler job, bachche jobs, idempotent, chhoote run ka hisaab. OS cron vs scheduler.`,
  can:[`Cron jaisa baar-baar chalne wala kaam upsertJobScheduler se laga sakte ho.`, `Time zone aur chhoote runs ke jokhim samajh kar design kar sakte ho.`]},

{ i:6, slug:'concurrency-rate-limiting-workers', icon:'zap', title:'Concurrency and rate limiting workers',
  hook:`Dukaan par **ek hi cashier** ho to line lambi; **teen cashier** to teen guna tez. Par **teen cashier bhi tabhi** jab **kaam intezar wala** ho (card machine ka). Aur kabhi **bahar ka vendor** keh deta hai "**ek second me 2 hi order bhejo.**" Yahin **concurrency** (kitne ek saath) aur **rate limit** (kitne har second) kaam aate.`,
  points:[
    `**Concurrency (ek worker me kitni jobs ek saath):** [[new Worker(name, fn, { concurrency: 5 })]]. **Default 1.** **Asli test:** 6 jobs x 500 ms: **concurrency 1 = 3.0 s** (ek ek), **concurrency 3 = 1.0 s** (teen teen; max active ginti 3). **Matlab** intezar wale kaam (network, DB, mail) me **concurrency raftar badhati.**`,
    `**Node ki seema ([[event-loop]]):** concurrency **async intezar** ko overlap karti, **CPU ke kaam ko nahi.** **Image resize/PDF jaise CPU-bhaari kaam** ek thread par **ek ke baad ek hi** chalte; concurrency badhane se **sirf lag badhta.** **CPU kaam ke liye:** **kai worker process** ([[pm2-process-management-cluster-restart-logs]], containers) ya [[worker-threads]]/[[child-process]]; (sharp jaisi library kuch kaam **libuv threadpool** me karti, **isliye thoda faayda**; **apne kaam par naap kar dekho**).`,
    `**Kul parallel kitna:** **worker process ki ginti x concurrency.** 4 process x concurrency 5 = **20 ek saath.** **Isse zyada ho to** **DB connection pool**, **bahar API ki seema** sab par asar. **Pool 10 ho aur 20 jobs DB maangein** to **intezar/timeout.** **Dono ko saath** sochkar chuno.`,
    `**Rate limiter:** [[limiter: { max: 2, duration: 1000 }]] = **har 1 second me zyada se zyada 2 jobs.** **Asli test** (concurrency 5, 6 jobs): **jobs jodi me chali: 8.9s par 2, 9.9s par 2, 11.0s par 2.** **Kab:** **bahar ki API ki seema** ("100 req/min"), **mail provider ka quota**, **SMS gateway.** **Concurrency "ek saath", limiter "samay me kitni"** (dono alag cheez, **saath** laga sakte).`,
    `**Rate limit queue-wide hai ya worker-wise?** **BullMQ ka limiter Redis me hone se aam taur par queue ke saare workers par saath lagta** (**maine kai worker ke saath alag se nahi jaanchi; docs me verify karo**). **Koi ek job par** limit dobara chahiye ([[worker.rateLimit(ms)]] se **abhi ruko**, jab bahar se **429** mile; **verify** naam). **Bahar ki 429** ko **retry-after** ke hisaab se dena behtar (pichhla [[rate-limiting-express-rate-limit]] ka doosra pehlu).`,
    `**Queue-wide global concurrency:** BullMQ me **poori queue ke liye** ek saath chalne wali jobs ki seema ka option bhi ([[queue.setGlobalConcurrency(n)]]; **maine nahi chalaya, verify karo**). **Kab:** **kai worker ho par kul** ek saath **sirf 3** jobs ek jagah (jaise **bahut bhaari report**). **Worker concurrency alag** (har process ki apni).`,
    `**Kitna chunein (soch):** **I/O wala kaam** (mail, API): concurrency **10-50** se shuru, **natija dekh kar.** **DB-bhaari:** **pool ke andar.** **CPU:** **1 per process**, process **core ke barabar.** **Bahar ki API ki seema** ho to **limiter**. **Bahut zyada concurrency** = **memory badhi, timeouts, bahar se 429.** **Naapo:** Prometheus me **queue ki lambai aur job ki avadhi** (pichhla [[application-metrics-prometheus-counters-gauges-histograms]]).`,
    `**Alag queue alag raftar:** **tez/chhoti jobs (mail)** aur **dheemi/bhaari (video)** **ek queue me mat milao**, nahi to **bhaari jobs chhoti ko rok dengi** (head-of-line blocking). **Alag queue + alag worker + alag concurrency.** **Priority** ek aur raasta (par pichhle topic ke chaunkane wale natije yaad rakho).`,
    `**Galtiyan:** (1) **CPU kaam par concurrency badhana.** (2) **DB pool se zyada kul concurrency.** (3) **Bahar ki seema par limiter nahi** (429 ki baarish). (4) **Concurrency aur limiter ko ek cheez samajhna.** (5) **Chhoti aur bhaari jobs ek queue me.** (6) **Process ki ginti x concurrency na jodna.** (7) **Bina naape badhana.** (8) **Rate limit ke baad bhi retry toofan.** (9) **Global limit ki zaroorat na pehchanna** (bahut bhaari kaam).`
  ],
  code:{demo:false, src:`// Concurrency: ek worker me 3 jobs ek saath (I/O wale kaam ke liye)
new Worker('mail', processMail, { connection, concurrency: 3 });

// Rate limit: har 1 second me zyada se zyada 2 jobs (bahar ki API ki seema)
new Worker('sms', sendSms, { connection, concurrency: 5, limiter: { max: 2, duration: 1000 } });

// Asli natije (6 jobs):
//  concurrency 1 (500ms kaam)  -> 3.0 s, max active 1
//  concurrency 3               -> 1.0 s, max active 3
//  limiter {max:2, duration:1000}, concurrency 5 -> jobs 2-2 karke: 8.9s, 8.9s | 9.9s, 9.9s | 11.0s, 11.0s

// Kul parallel = process ki ginti x concurrency  (4 x 5 = 20) -> DB pool/bahar API ki seema se milao
// CPU-bhaari (resize/PDF): concurrency nahi, zyada worker process; chhoti-bhaari jobs alag queue me
// Queue-wide limit: worker rateLimit / setGlobalConcurrency  (nahi chalaye, docs me verify karo)`, note:`Concurrency aur rate limiter ke asli natije (3.0s vs 1.0s, jodi me chalna). Kai worker ke saath limiter ka behavior aur global concurrency maine nahi chalaye.`},
  mistakes:[
    `**CPU-bhaari kaam par concurrency badhana.** Node ek thread par hai to speed nahi badhti, sirf lag badhta; zyada worker process lagao ya thread/child process use karo.`,
    `**Kul parallel jobs ko DB pool se milana bhool jaana.** Process x concurrency pool se zyada ho to connections ka intezar aur timeout; dono saath chuno.`],
  quiz:[
    {q:`Concurrency aur rate limiter me fark?`, a:`**Concurrency** = **ek saath kitni jobs** (asli me 3.0s se 1.0s). **Limiter** = **samay me kitni** (max 2 per 1s, jodi me chali). Dono alag; bahar ki API ki seema ke liye limiter.`},
    {q:`CPU wale kaam par concurrency kyun nahi badhate?`, a:`Node ek thread par hai; concurrency **async intezar ko overlap** karti, CPU ko nahi. CPU ke liye **zyada worker process** ya worker-threads/child process; chhoti-bhaari jobs alag queue me.`}],
  recap:`concurrency default 1; I/O me raftar (3.0s -> 1.0s), CPU me nahi. Kul = process x concurrency, DB pool/bahar seema se milao. limiter {max,duration}: samay me kitni (asli: 2-2 jodi). Global concurrency/rateLimit (verify). Alag queue chhoti vs bhaari. Naap kar chuno.`,
  can:[`Kaam ke prakaar ke hisaab se worker ki concurrency aur limiter chun sakte ho.`, `Kul parallelism ko DB pool aur bahar ki seema se milakar tay kar sakte ho.`]},

{ i:7, slug:'idempotent-jobs-duplicate-handling', icon:'repeat', title:'Idempotent jobs and duplicate handling',
  hook:`Queue ka vaada **"kam se kam ek baar"** hai. Matlab **kabhi kabhi do baar.** Customer ko **welcome mail do baar**, ya **paise do baar**, ye **bug nahi, queue ki fitrat** hai; **bug tab jab tumne iske liye taiyari na ki.** Idempotent job: **do baar chale tab bhi natija ek.** Payments me ye hi seekha, yahan wahi **queue ke liye.**`,
  points:[
    `**Duplicate kab aata:** (1) **Worker crash/lock chhoota**, job **dobara** (pichhla [[interview-worker-crashes-midway]]; asli test me crashed job **doosre worker ne uthayi**). (2) **Retry** (kaam aadha ho kar fail hua). (3) **Producer ne do baar add** kiya (double click, retry). (4) **Scheduler ya deploy** ke dauran overlap. (5) **Manual retry** (admin ne dobara chalaya). **Kisi ek par bharosa nahi**, **sab ke liye taiyar.**`,
    `**Idempotent ka matlab:** **jitni baar chalao, natija wahi.** [[x = 5]] idempotent, [[x = x + 1]] nahi. **Mail:** "**is user ko welcome mail bhej do**" **nahi**, "**welcome mail bheja gaya ho to chhod do**" **haan.** **Jaise payments me** (pichhla [[idempotency-keys-duplicate-payment-protection]]) **teen layer** yahan bhi.`,
    `**Layer 1: jobId se duplicate add rokna.** [[queue.add('welcome', data, { jobId: 'welcome-' + userId })]]. **Asli me:** do baar same id add: **dono ka id wahi, job 1.** **Par seema (asli test):** **job Redis me rahe tab tak** hi rokta; [[removeOnComplete: true]] ke baad **wahi id par nayi job chal gayi** (runs 2). **Isliye ye sirf pehla guard**, akela kaafi nahi. **Id me colon nahi, dash.**`,
    `**Layer 2: kaam ka asar DB me likho.** **Seedha upay:** **"bheja gaya" ki table** ([[email_log(userId, type) UNIQUE]]). **Worker pehle [[INSERT]]**, **UNIQUE fail = pehle bheja gaya**, **chhod do.** Ya **status column** ([[welcomeMailSentAt]]) **conditional update.** **Asli udaharan** me mail worker ne **"already-sent"** lautaya jab pehle bhej chuka. **DB hi sach** (Redis ki job nahi).`,
    `**Layer 3: bahar ki service ka idempotency key.** **Payment/mail provider** idempotency key leta ([[Idempotency-Key: job.id]]; **Stripe jaise me hota, verify karo**). **Job ka stable id** (retry par wahi) us key ki tarah. **Phir bahar wala bhi do baar nahi karta.**`,
    `**"Check phir kaam" me race:** [[if (!sent) { send(); markSent(); }]] me **do worker ek saath** check kar ke **dono bhej** sakte. **Sahi tareeka:** **pehle "claim" karo** (**UNIQUE insert / conditional update** jo **ek hi ko jitata**), **phir bhejo**; ya **bhejna idempotent** (provider key). **Aur bhejne ke baad mark par crash** to? **Claim "pending" -> bhej -> "sent"**; **atke pending ko timeout par dobara** (**kaam ke hisaab se: mail me kabhi-kabhi duplicate manjoor, payment me nahi**).`,
    `**Kaam ke hisaab se kitna sakht:** **Welcome mail:** ek aadh duplicate **jhelna** theek, par **sakht idempotent** behtar. **Paisa/refund/stock:** **sakht** (UNIQUE + conditional update). **Image resize:** **natural idempotent** (wahi file dobara likh do). **Report email:** **date ke saath id** ([[rep-2026-10-28-42]]). **Pehle sochna:** **"do baar chala to kya bigdega?"**`,
    `**Job ko saaf-surakshit likho:** **kaam ki guarantee DB se**, **job data me stable id** (userId, orderId), **random ya "abhi ka samay" job ke andar kam**, **side-effect (mail, charge) sabse aakhir me ek jagah**, **aur har step dobara chalne laayak.** **Aadhe kaam ka natija** ([[progress]]) ya **checkpoint** lambi jobs me (**kahan tak ho gaya**).`,
    `**Galtiyan:** (1) **At-least-once bhool kar** "ek hi baar" maan lena. (2) **Sirf jobId dedupe par bharosa** (removeOnComplete se toot-ta). (3) **Check-then-act race.** (4) **Idempotency table me UNIQUE nahi.** (5) **Bahar ke provider ko key nahi.** (6) **Random/Date.now() se id** banana (retry par naya). (7) **Side-effect pehle, record baad me** (beech me crash). (8) **Sab jobs par sakht ya sab par dheela** (kaam ke hisaab se). (9) **Test nahi** (job do baar chalakar dekho).`
  ],
  code:{demo:false, src:`// Layer 1: duplicate add rokna (sirf pehla guard; job Redis me rahe tab tak)
await mailQueue.add('welcome', { userId }, { jobId: 'welcome-' + userId });     // colon nahi, dash

// Layer 2: DB me claim (UNIQUE) -> ek hi worker jeet-ta, phir kaam
new Worker('mail', async (job) => {
  const { userId } = job.data;
  const claim = db.prepare("INSERT OR IGNORE INTO email_log (userId, type, status) VALUES (?, 'welcome', 'pending')").run(userId);
  if (claim.changes === 0) {                                   // pehle kisi ne claim kiya
    const row = db.prepare("SELECT status FROM email_log WHERE userId = ? AND type = 'welcome'").get(userId);
    if (row.status === 'sent') return 'already-sent';          // asli me yahi lautaya
    // 'pending' atka ho (purana) to timeout ke baad dobara try karne ki niti yahan
  }
  await sendMail(userId, { idempotencyKey: 'welcome-' + userId });   // Layer 3: provider ko key (verify)
  db.prepare("UPDATE email_log SET status = 'sent' WHERE userId = ? AND type = 'welcome'").run(userId);
  return 'sent';
}, { connection });

// Asli natije: same jobId do baar add -> job 1 | removeOnComplete true ke baad wahi id par job phir chali (runs 2)
// Isliye DB ka UNIQUE hi pakka guard. Test: ek hi job do baar chalakar dekho, mail ek hi gaya?`, note:`jobId dedupe, DB ka UNIQUE claim aur provider key, teen layer. jobId wale dedupe ka toot-na asli me dekha; mail provider ki key verify karo.`},
  mistakes:[
    `**Sirf jobId se dedupe par bharosa karna.** removeOnComplete ke baad wahi id par nayi job chalti (asli test me runs 2); DB me UNIQUE claim rakho jo asli guard ho.`,
    `**Pehle mail bhejna, baad me record likhna.** Beech me crash hua to job dobara chalti aur mail do baar jaata; pehle claim, phir kaam, phir sent mark.`],
  quiz:[
    {q:`Job ko idempotent kaise banate hain?`, a:`Teen layer: **(1)** jobId se duplicate add rokna, **(2)** **DB me UNIQUE claim** (email_log) jo ek hi ko jitata, **(3)** bahar ke provider ko **idempotency key**. Side-effect aakhir me, kaam dobara chalne laayak.`},
    {q:`Sirf jobId dedupe kaafi kyun nahi?`, a:`Wo **job Redis me rahe tab tak** hi rokta. Asli test: **removeOnComplete true** par job hat gayi aur wahi id par **nayi job chal gayi** (runs 2). Isliye DB ka UNIQUE asli guard.`}],
  recap:`At-least-once: crash, retry, double add, overlap, manual retry se duplicate. Idempotent = do baar bhi ek natija. Layer: jobId (seema: removeOnComplete), DB UNIQUE claim (pending->sent), provider key. Check-then-act race se bacho. Kaam ke hisaab se sakht. Side-effect aakhir me, job do baar chalakar test.`,
  can:[`Kisi bhi job ko teen layer se idempotent bana sakte ho.`, `jobId dedupe ki seema aur DB ke UNIQUE claim ki zaroorat samjha sakte ho.`]},
];
