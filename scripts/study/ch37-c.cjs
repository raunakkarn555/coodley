// Stage 2.5 · Chapter c2-5-5 · topics 8-11
module.exports = [
{ i:8, slug:'failed-jobs-dead-letter-handling-alerts', icon:'warn', title:'Failed jobs, dead-letter handling and alerts',
  hook:`Jobs fail, **ye roz ki baat.** Mail provider gira, user ka email galat tha, bug nikla. **Darr fail hone ka nahi, chup-chaap fail hone ka**: kisi ne dekha hi nahi aur **200 customers ko mail nahi gayi.** Isliye **kaun fail hua, kyun, dobara karna hai ya nahi, aur kisko khabar**, ye sab pehle se tay hona chahiye.`,
  points:[
    `**Fail hone ka matlab:** worker function **error throw** kare (ya **lock chhoot** kar bahut baar stall ho). Job [[failed]] state me jaati. **Retry bacha ho** ([[attempts]]) to **backoff ke baad dobara**; **sab koshish khatam** to **final failed.** **Asli me:** [[always-fails]] (attempts 3) ke **3 failed events** aaye, **teesre par final.**`,
    `**Do tarah ke fail:** (1) **Aasthayi (transient)**: network, SMTP timeout, 503 -> **retry se theek.** (2) **Sthayi (permanent)**: galat email, missing record, validation -> **retry bekaar** (bas samay aur Redis kharch). **Pehchaan kar alag sulook:** permanent par [[throw new UnrecoverableError('email galat hai')]] (**bullmq se import**). **Asli me:** [[bad-data]] ka **attempts 5 hone par bhi ek hi baar chala** aur seedha final fail.`,
    `**Final fail ka haal dekhna:** [[queue.getFailed()]] (**list**), [[job.failedReason]], [[job.stacktrace]], [[job.attemptsMade]], [[job.data]]. **Ye tabhi rahega** jab [[removeOnFail]] ne **hataya nahi** ([[{ age: 7 * 24 * 3600 }]] jaisa; pichhla [[job-options-attempts-backoff-delay-priority-removeoncomplete]]). **Bull Board** (agle [[monitoring-bull-board]]) me ye **dikhta aur "Retry" button** deta.`,
    `**Dead-letter queue (DLQ) ka vichaar:** **jo job har koshish ke baad bhi fail**, use **alag "kabristan" queue** me bhejo, jahan **insaan dekhe.** **BullMQ me alag se "DLQ" setting nahi** (**mere jaanne me**, docs me verify karo); **tareeka:** worker ke [[failed]] event me **final fail par** dusri queue me [[add('dead', { name, data, reason, attempts })]]. **Asli me chalaya:** dono final fail wali jobs **DLQ me 2 ki ginti** me aayi, reason ke saath.`,
    `**Final kab (code):** [[job.attemptsMade >= (job.opts.attempts ?? 1)]] **ya** error [[UnrecoverableError]]. **Asli me** failed event ke andar yahi shart lagayi; **beech ke (retry bacha wale) fail DLQ me nahi gaye.** **DLQ me kya rakhein:** **job ka naam, data (id), reason, kitni koshish, kab.** **Secret/PII nahi** (pichhla [[what-to-log-never-log-secrets-passwords-pii]]).`,
    `**Dobara chalana (replay):** [[await job.retry()]] failed job ko **waapas queue me** daalta. **Asli me:** retry par job **dobara chali** (aur fail hui to **phir failed**, [[attemptsMade 4]]). **Bhoolna mat:** **pehle karan theek karo** (provider chalu, bug fix), **phir retry**; nahi to **toofan wahi.** **Bahut saari failed jobs** ek saath retry karo to **dheere-dheere** (limiter), warna **dobara bahar ki service gira do.**`,
    `**Alert (khabar dena):** (1) **Metrics:** failed jobs ka **counter** ([[jobs_failed_total{queue}]]) aur **queue ki lambai (waiting)**, **sabse purani job ki umr** (pichhla [[application-metrics-prometheus-counters-gauges-histograms]]). (2) **Alert niyam:** "**5 min me 10 se zyada final fail**" ya "**waiting 1000 se upar 10 min tak**" (pichhla [[alerting-slis-slos-alert-fatigue-on-call]]; **alert thakaan se bacho**). (3) **Sentry** me final fail ka error ([[error-tracking-sentry-sdk-source-maps-releases-breadcrumbs]]) **job ka naam aur id tag ke saath.**`,
    `**Logs:** worker ke events me [[jobId]], [[name]], [[attemptsMade]] aur error **structured log** me (pichhla [[structured-logging-pino-winston-levels-json]]); **request id ko job data me** bhejo ([[correlationId]]) taaki **API ke log aur job ke log jud** sakein (pichhla [[correlation-request-ids-across-services]]). **Job data me secret nahi.**`,
    `**Galtiyan:** (1) **Fail dekhna hi nahi** (chup-chaap). (2) **removeOnFail true** (sabut gaya). (3) **Sab fail par retry** (permanent bhi). (4) **Retry se pehle karan theek nahi.** (5) **Ek saath hazaron retry.** (6) **DLQ me poora data/secret.** (7) **Alert har fail par** (thakaan). (8) **Fail ka error message me bhi PII.** (9) **Job ka natija na jaanna** (kaun sa user prabhavit).`
  ],
  code:{demo:false, src:`import { Worker, Queue, UnrecoverableError } from 'bullmq';
const dead = new Queue('mail-dead', { connection });

const worker = new Worker('mail', async (job) => {
  const user = await db.getUser(job.data.userId);
  if (!user || !user.email) throw new UnrecoverableError('user/email nahi mila, retry bekaar');   // permanent
  await sendMail(user.email);                                                                      // transient fail -> retry
}, { connection });

worker.on('failed', async (job, err) => {
  const final = err.name === 'UnrecoverableError' || job.attemptsMade >= (job.opts.attempts ?? 1);
  logger.error({ jobId: job.id, name: job.name, attempts: job.attemptsMade, final, err: err.message }, 'job failed');
  if (final) {
    failedTotal.inc({ queue: 'mail' });                          // metric -> alert
    Sentry.captureException(err, { tags: { queue: 'mail', jobName: job.name, jobId: job.id } });
    await dead.add('dead', { name: job.name, data: job.data, reason: err.message, attempts: job.attemptsMade });   // DLQ
  }
});
// Dekhna aur dobara: await queue.getFailed();  await failedJob.retry();   (pehle karan theek karo)

// Asli natije: bad-data (attempts 5) 1 baar chala, final | always-fails (attempts 3) 3 baar, teesre par final
//   DLQ me 2 job reason ke saath | job.retry() par dobara chali (attemptsMade 4, phir failed)`, note:`Transient aur permanent fail alag, final fail par DLQ, metric, Sentry. UnrecoverableError, DLQ aur retry asli me chale; Sentry aur metric wale hisse sirf pattern.`},
  mistakes:[
    `**Permanent fail par bhi retry chalana.** Galat email jaise error par attempts khatam karne tak samay aur Redis jaata; UnrecoverableError throw karke seedha final fail karo.`,
    `**Failed jobs ko dekhna hi nahi aur removeOnFail true rakhna.** Kitne customers ko mail nahi gayi ye kabhi pata nahi chalta; failed jobs kuch din rakho, DLQ aur alert lagao.`],
  quiz:[
    {q:`Transient aur permanent fail ka sulook?`, a:`**Transient** (network/503) par **retry + backoff**. **Permanent** (galat data) par **UnrecoverableError** se seedha final fail (asli me attempts 5 ke bawajood 1 hi baar chala). Phir DLQ/alert.`},
    {q:`Failed jobs ka khayal kaise rakhte?`, a:`**removeOnFail me age** rakho, final fail par **DLQ queue + metric + Sentry**, **structured log** (jobId, attempts), **Bull Board se retry**; replay se pehle karan theek, aur dheere-dheere retry.`}],
  recap:`Fail = throw (ya stall). Transient retry; permanent UnrecoverableError. Final = attempts khatam ya Unrecoverable. DLQ = alag queue me final fail (asli: 2 job). getFailed, job.retry (karan theek karke, dheere). Metrics+alert+Sentry+structured logs. removeOnFail me age. Chup-chaap fail nahi.`,
  can:[`Failed jobs ko transient aur permanent me baant kar sahi sulook kar sakte ho.`, `Final fail par DLQ, metric aur alert laga sakte ho.`]},

{ i:9, slug:'flows-job-dependencies', icon:'branch', title:'Flows and job dependencies',
  hook:`Kabhi **kaam ek ke baad ek** hota: **pehle teen files download, phir sabko jod kar report.** Report job ko **tab tak rukna** jab tak **teeno tayyar na ho.** BullMQ ka **Flow** yahi deta: **parent-child jobs**, jahan **parent bachchon ke baad** chalta. **Par bachcha fail ho to parent ka kya?** Ye **chhoti baat hi asli kaam** hai, aur maine **teeno raaste chala kar** dekhe.`,
  points:[
    `**Flow kya:** **jobs ka ped (tree)**: **parent** aur uske **children.** **Parent tab tak [[waiting-children]]** state me, jab tak **sab children complete na ho.** **Children parallel** chal sakte (alag worker par bhi). **Flow Producer se banta:** [[new FlowProducer({ connection })]] aur [[flow.add({ name, queueName, children: [...] })]].`,
    `**Asli udaharan (chalaya):** parent [[report]] ke do bachche [[fetch-a]], [[fetch-b]]. **Dono bachche ek hi pal par chale (parallel)**, **phir parent.** Parent ne [[await job.getChildrenValues()]] se **bachchon ke natije** liye: [[["fetch-a-done","fetch-b-done"]]]. **Matlab:** bachche **natija return** karen, parent unhe **jod** le. **Bada natija Redis me nahi**, **id/URL** lautao.`,
    `**Kab flow, kab seedha job se job:** **Flow tab** jab **kai kaam ek saath chal kar ek aakhri kaam** chahiye ("fan-in"): report, video ke teen resolution banakar "taiyar" mark. **Seedha:** ek job **doosri job add** kare (**chain**: A ke baad B). **Flow ka fayda:** **Redis me dependency darz** (crash ke baad bhi), **dashboard me ped dikhta.** **Chain me** beech me crash to **agli job gum** ho sakti (**atomic nahi**).`,
    `**Child fail hone par parent (asli teen test, 1 baar attempt):** (1) **Default:** parent **[[waiting-children]] me atka** (asli me wahi dikha), **kabhi nahi chalta** jab tak bachcha **retry/replay se theek na ho.** (2) **[[ignoreDependencyOnFailure: true]]** (bachche ke opts me): parent **chala aur completed** (fail wala bachcha **nazarandaaz**). (3) **[[failParentOnFailure: true]]**: parent **[[failed]]** ([[failedReason: child ... failed]]). **Kaam ke hisaab se chuno.** (**Dusre option bhi hain, docs dekho; version 6.5.0 par chalaya.**)`,
    `**Teeno ka kab:** **Default** (atka) = "**bachcha zaroor chahiye aur manual dekhenge**" par **chup-chaap atka rehne ka khatra** (**alert** zaroor: [[waiting-children]] ki **umr**). **ignore** = "**kuch bachche optional**" (jaise thumbnails me ek size fail to bhi page chale). **failParent** = "**ek bhi fail to poora fail**" (jaise payment+inventory+invoice). **Retries pehle** ([[attempts]]) **phir ye niyam** chalta.`,
    `**Alag queue ke bachche:** parent aur children **alag queue** me ho sakte (bachche [[image]] queue me, parent [[post]] queue me). **Fayda:** **alag worker/concurrency.** **Dhyan:** **do queues ke naam, workers dono ke chalte** hone chahiye (nahi to flow atkega).`,
    `**Flow me idempotency aur ids:** har node par **stable [[jobId]]** ([[rep-2026-10-28-user42]]) taaki **flow dobara add** hone par **duplicate na ban.** **Pichhle** [[idempotent-jobs-duplicate-handling]] ke niyam **har bachche par.** **Parent ka kaam bhi** idempotent (**do baar chala to**).`,
    `**Flow aur scheduler:** **scheduler** ([[scheduled-repeatable-jobs-cron-style]]) **ek job** banata; **us job ka kaam** [[flow.add]] se **ped banana.** **Ek saath bahut bada ped** ek hi baar me add na karo ( **hazaron node**); **chhote hisso me**, ya **bachche addBulk se** aur parent ko **ek counter** se jodo. **Dependency ka chakra (cycle) nahi** banaya jaa sakta (ped hi hai).`,
    `**Galtiyan:** (1) **Child fail ka niyam na chunna** (parent chup-chaap atka). (2) **waiting-children par alert nahi.** (3) **Bada natija bachche se lautana.** (4) **Chain ko flow samajhna** (ya ulta; atomicity). (5) **Dusri queue ka worker band** (flow atka). (6) **Stable id nahi** (dobara add par duplicate). (7) **Poora bada ped ek saath.** (8) **Bachche aur parent ka timeout/lock alag soch** nahi. (9) **Version ke option ke naam bina dekhe.**`
  ],
  code:{demo:false, src:`import { FlowProducer, Worker } from 'bullmq';
const flow = new FlowProducer({ connection });

// report job tabhi chalegi jab dono fetch bachche poore hon
await flow.add({
  name: 'report', queueName: 'reports', data: { month: '2026-10' },
  children: [
    { name: 'fetch-a', queueName: 'reports', data: { src: 'orders' } },
    { name: 'fetch-b', queueName: 'reports', data: { src: 'refunds' },
      opts: { failParentOnFailure: true } },        // ya ignoreDependencyOnFailure: true
  ],
});

new Worker('reports', async (job) => {
  if (job.name === 'report') {
    const values = await job.getChildrenValues();   // { 'bull:reports:<id>': 'fetch-a-done', ... }
    return buildReport(Object.values(values));      // bachchon ke natije jodo (chhote rakho)
  }
  return fetchSource(job.data.src);                 // bachcha: natija return
}, { connection });

// Asli natije (bullmq 6.5.0, bachche 1 baar attempt):
//  - parent bachchon ke baad chala, getChildrenValues = ["fetch-a-done","fetch-b-done"]
//  - bachcha fail + default           -> parent waiting-children me atka
//  - bachche par ignoreDependencyOnFailure -> parent completed
//  - bachche par failParentOnFailure       -> parent failed ("child ... failed")`, note:`Flow ka parent-child kram aur child fail par teeno raaste asli me chalaye. Default me parent chup-chaap atkta hai, isliye waiting-children par alert lagao.`},
  mistakes:[
    `**Child fail par parent ka niyam na chunna.** Default me parent waiting-children me chup-chaap atka rehta; ignoreDependencyOnFailure ya failParentOnFailure chuno aur us state par alert lagao.`,
    `**Flow ki jagah kamzor chain banana.** Ek job se doosri add karne me beech ka crash agli job gum kar sakta; fan-in ke liye Redis me dependency darz karne wala flow use karo.`],
  quiz:[
    {q:`Flow me parent kab chalta?`, a:`Jab **sab children complete** ho jaayen (tab tak [[waiting-children]]). Children **parallel** chalte; parent [[getChildrenValues()]] se unke natije leta (asli me ["fetch-a-done","fetch-b-done"]).`},
    {q:`Child fail ho to parent ka kya?`, a:`Asli teen test: **default** parent waiting-children me atka; **ignoreDependencyOnFailure** par parent chala (completed); **failParentOnFailure** par parent failed. Retries ke baad ye niyam; kaam ke hisaab se chuno.`}],
  recap:`FlowProducer: parent-child tree; parent waiting-children jab tak bachche poore. Parallel bachche, getChildrenValues. Child fail: default atka, ignoreDependencyOnFailure completed, failParentOnFailure failed. Alag queue bachche, stable jobId, idempotent, waiting-children par alert, chhote hisso me ped.`,
  can:[`FlowProducer se fan-in wala kaam (bachche phir parent) bana sakte ho.`, `Child fail ke teen raaste jaan kar sahi chun sakte ho.`]},

{ i:10, slug:'monitoring-bull-board', icon:'activity', title:'Monitoring with Bull Board',
  hook:`Queue **andhere kamre me chalti machine** jaisi hai: kaam ho raha ya nahi, **dikhta nahi.** **Bull Board** us kamre ki **khidki** hai: **kaun si queue me kitni jobs, kaun fail, kisko dobara chalana, ek click me.** Par **khidki sab ko dikhe to khatra**, isliye **login ke peeche** lagana. Asli me chala kar dekha: bina token **401**, token ke saath **200.**`,
  points:[
    `**Bull Board kya:** **web dashboard** jo **BullMQ queues** dikhata: har state ki **ginti** (waiting, active, completed, failed, delayed...), **jobs ki list**, **data/stacktrace**, **Retry/Clean/Promote** jaise button. **Install:** [[npm i @bull-board/api @bull-board/express]] (maine **9.10.5** chalaya). **Doosre adapters** (Fastify, Hapi, Koa; **verify karo**).`,
    `**Express me lagana (asli me chala):** [[const serverAdapter = new ExpressAdapter(); serverAdapter.setBasePath('/admin/queues')]]; [[createBullBoard({ queues: [new BullMQAdapter(mailQueue)], serverAdapter })]]; [[app.use('/admin/queues', serverAdapter.getRouter())]]. **Adapter ka import** [[@bull-board/api/bullMQAdapter]] (**bina .js ke**; **.js ke saath asli error** [[ERR_PACKAGE_PATH_NOT_EXPORTED]] mila). **Kai queue** ek hi board par: array me **sab ke adapter.**`,
    `**Dashboard me kya dikha (asli):** [[GET /admin/queues/]] **HTML 200**; board ka JSON [[GET /admin/queues/api/queues]] ne **queue ke counts** diye ([[completed: 2, failed: 0, waiting: 0, active: 0, delayed: 0, prioritized: 0, waiting-children: 0]]). **Matlab:** **wahi API** se **apna chhota health check** bhi bana sakte (par **metrics behtar**, agla bindu).`,
    `**Suraksha: Bull Board me khud login nahi (zaroori!):** **jisne bhi URL khola wo jobs ka data dekh/retry/delete** kar sakta. **Router ke aage apna auth middleware:** [[app.use('/admin/queues', requireAdmin, serverAdapter.getRouter())]]. **Asli me:** bina token **401** (page aur API dono), token ke saath **200.** **requireAdmin** me **login + admin role + (zaroorat par) MFA**; ya **sirf private network/VPN** par khola. **Public internet par bina auth kabhi nahi.**`,
    `**Job data me secret kyun nahi:** Bull Board me **job ka poora data dikhta.** **Password/token/PII** rakhoge to **jo dashboard dekhe wo bhi dekh lega** (aur Redis me bhi plain). **Id rakho, data DB se** (pichhle [[queue-concepts-producer-consumer-broker-job-worker]] ke niyam). **Read-only adapter** ([[setReadOnlyMode]] jaisa; **verify**) **support team** ke liye.`,
    `**Dashboard se kya karna, kya nahi:** **Dekhna** (atke jobs, fail ka karan), **ek failed job retry**, **purani completed saaf.** **Soch ke karna:** **sab failed ek saath retry** (bahar ki service par toofan), **delete** (sabut gaya). **Roz ki nigrani dashboard se nahi**, **alert se** (agle bindu); **dashboard "jaanch ki jagah"**, "**jagaane wala alarm" nahi.**`,
    `**Metrics + alert ke saath:** Bull Board **aankh se dekhne** ko; **alarm** ke liye **Prometheus metrics**: [[queue.getJobCounts()]] **har 15s par gauge** me ([[queue_jobs{queue,state}]]), **final fail counter**, **job ki avadhi histogram** (pichhla [[application-metrics-prometheus-counters-gauges-histograms]], [[dashboards-with-grafana]]). **Alert:** **waiting badhta rahe**, **active bahut der se**, **failed spike** (pichhla [[alerting-slis-slos-alert-fatigue-on-call]]). **Worker zinda hai?** worker ka **health/heartbeat** (pichhla [[health-checks-readiness-liveness-endpoints]]).`,
    `**Kahan chalaye:** **API wale server me** mount karna **saral**; par **API ke saath badh/ghatega.** **Alag chhota "admin" service** me board **behtar** (sirf dashboard, alag deploy, alag auth, **worker ya API ke load se alag**). **Reverse proxy ke peeche** (pichhla [[nginx-reverse-proxy-static-ssl-rate-limit]]) **base path aur HTTPS** sahi rakho.`,
    `**Galtiyan:** (1) **Bull Board bina auth ke** public par. (2) **Job data me secret** (dashboard me dikh gaya). (3) **Sirf dashboard ke bharose nigrani** (alert nahi). (4) **Adapter import me .js** (ERR_PACKAGE_PATH_NOT_EXPORTED). (5) **Naye queue ko board me jodna bhoolna.** (6) **Sab failed ek click me retry.** (7) **Basepath galat** (proxy ke peeche). (8) **Sab ko admin** (support ko read-only chahiye). (9) **Board ka version aur bullmq ka mel** nahi dekha (**verify**).`
  ],
  code:{demo:false, src:`import express from 'express';
import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';      // .js nahi (asli error: ERR_PACKAGE_PATH_NOT_EXPORTED)
import { ExpressAdapter } from '@bull-board/express';

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath('/admin/queues');
createBullBoard({ queues: [new BullMQAdapter(mailQueue), new BullMQAdapter(imageQueue)], serverAdapter });

// Board me login nahi hota: apna auth middleware router ke AAGE
const requireAdmin = (req, res, next) => (req.user?.role === 'admin' ? next() : res.status(401).send('login chahiye'));
app.use('/admin/queues', requireAuth, requireAdmin, serverAdapter.getRouter());

// Asli natije (@bull-board 9.10.5, bullmq 6.5.0):
//  bina token: page 401, api 401 | token ke saath: page 200 (HTML)
//  GET /admin/queues/api/queues -> [{ name:'mail', counts:{ active:0, completed:2, delayed:0, failed:0, waiting:0, ... } }]

// Alarm ke liye metrics (dashboard sirf dekhne ko):
setInterval(async () => {
  const c = await mailQueue.getJobCounts('waiting', 'active', 'failed', 'delayed');
  for (const [state, n] of Object.entries(c)) queueJobs.set({ queue: 'mail', state }, n);   // Prometheus gauge
}, 15000);`, note:`Bull Board me apna login nahi, isliye router ke aage auth middleware asli me jaancha (bina token 401, token ke saath 200). Alarm ke liye metrics gauge alag se.`},
  mistakes:[
    `**Bull Board ko bina auth ke public URL par chhodna.** Koi bhi job data dekh, retry ya delete kar sakta; router ke aage admin auth lagao ya private network par rakho.`,
    `**Dashboard ko hi nigrani maan lena.** Koi khol kar dekhe tabhi pata chalta; failed spike aur badhti queue par metrics aur alert lagao.`],
  quiz:[
    {q:`Bull Board ko surakshit kaise karte?`, a:`Board me **khud login nahi**, isliye router ke aage **auth + admin role middleware** (asli me bina token 401, token ke saath 200), ya private network/VPN. Job data me secret nahi; support ko read-only.`},
    {q:`Dashboard aur alert me fark?`, a:`**Dashboard** dekhne/jaanch/retry ke liye; **alert** (metrics: waiting, failed spike, avadhi) khud jagata hai. Bina alert ke koi khole tabhi pata chalta.`}],
  recap:`Bull Board: queues ka web dashboard (counts, jobs, retry). Express me ExpressAdapter+BullMQAdapter (import bina .js). Apna login nahi: router ke aage requireAdmin, private network. Secret job data me nahi. Alarm ke liye Prometheus gauges+alerts. Alag admin service behtar, basepath/HTTPS.`,
  can:[`Bull Board ko Express me lagakar auth ke peeche surakshit kar sakte ho.`, `Dashboard ke saath metrics aur alert ki jod bana sakte ho.`]},

{ i:11, slug:'graceful-shutdown-of-workers', icon:'toggle', title:'Graceful shutdown of workers',
  hook:`Deploy ke waqt **purana server band** hota. Agar **beech kaam me jhatke se band** kar diya, to **aadhi bani mail, aadha kata paisa.** **Tameez se band karna** (graceful) matlab **"naya kaam mat lo, jo chal raha use khatam karo, phir jao."** Asli me chala kar dekha: **SIGTERM aaya, job poori hui, phir saaf exit.**`,
  points:[
    `**Shutdown kab hota:** **deploy/restart**, **autoscale ghatna**, **Kubernetes pod hatna**, [[docker stop]], [[pm2 reload]], **Ctrl+C.** **OS pehle [[SIGTERM]]** bhejta ("**band ho jao**"), **thodi der baad** (Docker me default **10 s**, Kubernetes me **30 s**; **verify karo**) **[[SIGKILL]]** (**jabri, rok nahi sakte**). **Tumhare paas SIGTERM se SIGKILL tak ka samay** hai; usme **saaf band hona hai** (pichhla [[process-object]] me signals).`,
    `**worker.close() ka asli asar:** [[await worker.close()]] **naya job lena band** karta aur **chalti job ke khatam hone ka intezar** karta. **Asli test:** 1.5 s ki job **0.3 s par shuru**, [[close()]] **~1.2 s** me laut aaya, [[finished = true]]. **Close ke baad add** hui job **[[waiting]] me rahi** (koi aur worker/restart ke baad le). **Matlab:** **kaam bachta bhi aur naya kaam rukta bhi.**`,
    `**SIGTERM handler (asli me chalaya):** [[process.on('SIGTERM', () => shutdown('SIGTERM'))]] jisme [[await worker.close(); await queue.close(); process.exit(0)]]. **Asli output:** [[ready]] -> [[job start]] -> [[got SIGTERM -> worker.close()]] -> [[job done]] -> [[clean exit]], **exit code 0.** **Ek baar hi chale** ([[closing]] flag; do signal aaye to dohra close nahi). **SIGINT** bhi (Ctrl+C).`,
    `**Samay ki seema (zaroori):** **job ki lambai < SIGTERM se SIGKILL tak.** **Job 5 minute ki** par **grace 30 s** to **SIGKILL aa jayega aur job beech me mar jayegi.** **Hal:** (1) **Jobs chhoti** rakho (pichhla scheduler/flow vichaar). (2) **Grace badhao** ([[terminationGracePeriodSeconds]] / [[docker stop -t]]; **verify**). (3) **Lambi job ko checkpoint** se **dobara chalne layak** banao (idempotent). (4) **Ek-do ko aakhir me force**: [[worker.close(true)]] **chalti job ko chhod deta** -> wo **stalled** ho kar **doosre worker se dobara** (pichhla [[interview-worker-crashes-midway]]).`,
    `**Kram (order) band karne ka:** (1) **Naya traffic band** (HTTP server ko [[server.close()]]; load balancer ko "ready nahi", pichhla [[health-checks-readiness-liveness-endpoints]]). (2) **Worker close** (chalti jobs khatam). (3) **Queue/FlowProducer/QueueEvents close.** (4) **DB/Redis connection close.** (5) **Logger flush** (pichhla Observability; Sentry [[flush]]). (6) [[process.exit(0)]]. **Ulta karne par jobs "DB band" se fail.**`,
    `**Kya bachta aur kya nahi:** **SIGTERM + close:** **koi job aadhi nahi marti** (agar samay me). **SIGKILL/crash/OOM/bijli:** **job aadhi mar sakti**; **BullMQ lock chhutne par stalled** maan kar **dobara chalata** (**at-least-once**, asli test agle [[interview-worker-crashes-midway]]). **Isliye graceful shutdown "aksar bachata", idempotency "hamesha bachata"**; **dono chahiye.**`,
    `**Kuch tool/jagah ke niyam:** **Node ko seedha PID 1** na banao (container me [[npm start]] ya shell ke andar chalaya to **signal Node tak nahi pahunchta**); [[CMD ["node","src/worker.js"]]] **ya** [[tini]]/[[--init]] (pichhla Docker; **verify**). **pm2** ([[pm2-process-management-cluster-restart-logs]]) [[kill_timeout]] se SIGKILL ka samay. **nodemon/dev** me bhi try karo. **Windows** par signals alag (**verify**).`,
    `**Galtiyan:** (1) **Signal handler hi nahi** (jhatke se band). (2) **close() await nahi kiya** (turant exit). (3) **process.exit seedha** (chalti job mar gayi). (4) **Do baar close** (signal do baar). (5) **Job lambi, grace chhota.** (6) **Container me Node PID 1 / npm start** (signal nahi pahunchta). (7) **Queue/DB pehle band, worker baad me.** (8) **Idempotency nahi** (SIGKILL ke liye). (9) **Test nahi** (kill -TERM chalakar dekho).`
  ],
  code:{demo:false, src:`// src/worker.js - SIGTERM par saaf band hona (asli me chalaya)
import { Worker } from 'bullmq';
const worker = new Worker('t6', async (job) => {
  console.log('job start');
  await new Promise((r) => setTimeout(r, 2000));      // 2 s ka kaam
  console.log('job done');
}, { connection });

let closing = false;
async function shutdown(sig) {
  if (closing) return;                                // do signal aaye to dohra close nahi
  closing = true;
  console.log('got', sig, '-> worker.close()');
  await worker.close();                               // naya job band, chalti job ka intezar
  await queue.close();                                // phir baaki connections / DB / logger flush
  console.log('clean exit');
  process.exit(0);
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
console.log('ready');

// Asli output (node worker.js & ; kill -TERM):  ready -> job start -> got SIGTERM -> job done -> clean exit ; exit=0
// worker.close(): 1.5s job 0.3s par shuru, close ~1.2s me laut aaya, job poori hui; close ke baad add job waiting me rahi
// Container me: CMD ["node","src/worker.js"] (exec form) - npm start/shell se signal nahi pahunchta (verify)`, note:`worker.close() chalti job ka intezar karta hai aur SIGTERM handler ne job poori karke exit code 0 diya. Kubernetes/Docker ka grace samay aur PID 1 wali baatein verify karo.`},
  mistakes:[
    `**SIGTERM handler hi na likhna ya process.exit seedha bulana.** Deploy par chalti job beech me mar jaati; handler me worker.close() await karke hi exit karo.`,
    `**Grace period se lambi job rakhna.** SIGKILL aane par job beech me marti hai; jobs chhoti rakho, grace badhao aur job ko idempotent banao taaki dobara chal sake.`],
  quiz:[
    {q:`Worker ko tameez se band kaise karte?`, a:`**SIGTERM/SIGINT par** [[await worker.close()]] (naya job band, chalti ka intezar), phir queue/DB/logger close, [[process.exit(0)]]; ek hi baar chale. Asli me job poori hui aur exit 0 mila.`},
    {q:`Graceful shutdown ke baad bhi idempotency kyun?`, a:`**SIGKILL, OOM, crash, bijli** me graceful close nahi hota; job aadhi mar sakti aur BullMQ use **stalled maan kar dobara** chalata (at-least-once). Isliye dono chahiye.`}],
  recap:`SIGTERM -> grace -> SIGKILL (Docker 10s, K8s 30s; verify). worker.close() chalti job ka intezar, naya band (asli ~1.2s). Handler ek baar, kram: HTTP, worker, queue, DB, logger, exit. Job chhoti ya grace badhao, close(true) se stalled -> dobara. PID 1/exec form. Idempotency bhi.`,
  can:[`SIGTERM par worker ko saaf band karne wala handler likh sakte ho.`, `Grace period, job ki lambai aur idempotency ka sambandh samjha sakte ho.`]},
];
