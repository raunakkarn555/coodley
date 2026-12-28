// Stage 2.5 · Chapter c2-5-5 · topics 12-15
module.exports = [
{ i:12, slug:'build-email-on-signup-queue-retries-bull-board', icon:'mail', title:'Build: an email-on-signup queue with retries and a Bull Board dashboard',
  hook:`Pehla asli **queue project:** user **signup** kare, API **turant 202** de, aur **welcome mail background me** jaye, **fail par retry**, **double click par ek hi mail**, aur **dashboard par sab dikhe.** Poora **local par chala kar** dekha (nakli mail provider ke saath), taaki **har claim asli natije** par tike.`,
  points:[
    `**Kya banana hai:** [[POST /signup]] (user banao, mail job daalo, **202**), **mail worker** (alag process), **retry/backoff**, **idempotent** (double signup/duplicate add par ek mail), **Bull Board** ([[/admin/queues]], **auth ke peeche**), **graceful shutdown.** **Mail provider:** pichhla [[email-nodemailer-resend-sendgrid]]; **yahan test ke liye nakli** ([[fakeSend]]) jo **pehli 2 koshish fail** karta.`,
    `**Dhaancha:** [[src/queues/mail.queue.js]] (Queue + [[addWelcomeMail]]), [[src/workers/mail.worker.js]], [[src/worker.js]] (entry + shutdown), [[src/server.js]] (API + board), [[src/mail/send.js]]. **Redis** env se ([[REDIS_URL]]; pichhla [[environment-variables-env-secrets-never-hardcode]]). **Scripts:** [[start:api]], [[start:worker]]. **Do process**, ek hi repo.`,
    `**Step 1: Queue ke defaults:** [[defaultJobOptions: { attempts: 4, backoff: { type: 'exponential', delay: 300 }, removeOnComplete: { age: 3600, count: 1000 }, removeOnFail: { age: 7 * 24 * 3600 } }]] (pichhla [[job-options-attempts-backoff-delay-priority-removeoncomplete]]). **Asli me** ye queue par rakha, job me dohrana nahi.`,
    `**Step 2: Signup endpoint:** user DB me banao, phir [[await mailQueue.add('welcome', { userId, to }, { jobId: 'welcome-' + userId })]], [[res.status(202).json({ ok: true })]]. **Asli me:** signup **202, 86 ms me** (nakli mail; asli SMTP ka samay alag). **Job data me id aur email** (id se DB se laana behtar; yahan demo ke liye email bhi). **jobId me colon nahi.**`,
    `**Step 3: Worker (idempotent):** [[if (sent.has(to)) return 'already-sent']]; [[await send(to, job.attemptsMade)]]; [[return 'sent']]. **Asli me DB ke bajaye ek Set** use kiya; **production me DB UNIQUE claim** (pichhla [[idempotent-jobs-duplicate-handling]]). [[concurrency: 5]] (mail I/O wala kaam; pichhla [[concurrency-rate-limiting-workers]]). **Events:** failed/error log.`,
    `**Asli natije (maine chalaya):** (1) [[asha@example.com]] **attempt 1 par gayi.** (2) [[flaky-ravi@example.com]] **attempt 3 par gayi** (pehli do fail, exponential backoff ke baad). (3) **Asha ke liye signup do baar** (double click) bheja par **mail ek hi** (jobId dedupe). (4) Antim counts: [[completed: 2, failed: 0, waiting: 0, active: 0]].`,
    `**Step 4: Bull Board:** [[createBullBoard({ queues: [new BullMQAdapter(mailQueue)], serverAdapter })]] aur [[app.use('/admin/queues', requireAdmin, serverAdapter.getRouter())]] (pichhla [[monitoring-bull-board]]). **Asli me:** page **200**, board ki api ne [[mail]] queue ke counts diye. **Auth ke bina public nahi** (bina token 401).`,
    `**Step 5: Saaf band hona aur ops:** worker me **SIGTERM par [[worker.close()]]** (pichhla [[graceful-shutdown-of-workers]]), [[worker.on('error')]], **final fail par log + metric + DLQ** (pichhla [[failed-jobs-dead-letter-handling-alerts]]). **Alert:** waiting badhta ya failed spike. **Mail provider ka quota** ho to [[limiter]].`,
    `**Jaanch ki list (kar ke dekho):** (1) signup 202 jaldi. (2) mail provider band karke signup chale (signup na tute). (3) provider wapas aaye to **retry se mail gayi.** (4) double click = ek mail. (5) worker beech me **kill -9** karke dekho (agla [[interview-worker-crashes-midway]]). (6) **SIGTERM** par chalti job poori. (7) final fail DLQ/dashboard me dikhe. (8) Bull Board bina login band.`,
    `**Galtiyan (is project me):** (1) **Mail request ke andar bhejna.** (2) **Retry nahi / turant retry.** (3) **jobId nahi** (double mail). (4) **Dedupe sirf jobId par.** (5) **Worker aur API ek process.** (6) **Bull Board bina auth.** (7) **Job data me password/token** (email verify link ka token ho to **DB me rakho**, job me id). (8) **removeOnComplete true + jobId** par bharosa. (9) **Fail ka alert nahi.** (10) **Test me asli SMTP** (fake adapter use karo).`
  ],
  code:{demo:false, src:`// src/queues/mail.queue.js
export const mailQueue = new Queue('mail', { connection, defaultJobOptions: {
  attempts: 4, backoff: { type: 'exponential', delay: 300 },
  removeOnComplete: { age: 3600, count: 1000 }, removeOnFail: { age: 7 * 24 * 3600 } } });

// src/server.js (API)
app.post('/signup', async (req, res) => {
  const user = await db.createUser(req.body);                                   // pehle user DB me
  await mailQueue.add('welcome', { userId: user.id, to: user.email }, { jobId: 'welcome-' + user.id });
  res.status(202).json({ ok: true });                                           // mail ka intezar nahi
});
app.use('/admin/queues', requireAuth, requireAdmin, serverAdapter.getRouter()); // Bull Board

// src/workers/mail.worker.js (alag process)
const worker = new Worker('mail', async (job) => {
  const { userId, to } = job.data;
  if (await alreadySent(userId, 'welcome')) return 'already-sent';              // DB UNIQUE claim (idempotent)
  await sendMail(to, 'Swagat hai');                                             // fail -> retry (backoff)
  await markSent(userId, 'welcome');
  return 'sent';
}, { connection, concurrency: 5 });
worker.on('failed', (job, err) => logger.error({ id: job.id, n: job.attemptsMade, err: err.message }));
worker.on('error', (err) => logger.error({ err }, 'worker error'));
process.on('SIGTERM', async () => { await worker.close(); process.exit(0); });

// Asli natije (nakli mail, Redis 7.0): signup 202 (86 ms) | asha: attempt 1 | flaky-ravi: attempt 3
//   double signup -> mail ek | counts completed 2, failed 0 | board page 200, bina token 401`, note:`Signup, retry, jobId dedupe, Bull Board aur worker ka poora chhota project local par chala. Nakli mail provider tha; asli SMTP/Resend par samay alag hoga.`},
  mistakes:[
    `**Mail ko signup request ke andar await karna.** Provider dheema ya band ho to user ka signup atakta ya fail hota; job me daalkar 202 do.`,
    `**Sirf jobId se double mail rokne ka bharosa.** removeOnComplete ya expire ke baad wahi id dobara chal sakti; worker me DB ka UNIQUE claim rakho.`],
  quiz:[
    {q:`Signup ko tez aur mail ko bharose wala kaise banaya?`, a:`Signup me **user DB me, mail job queue me, 202 turant** (asli 86 ms). Worker alag process, **attempts + exponential backoff** se retry (flaky ravi 3rd attempt par gayi), **jobId + DB claim** se ek hi mail.`},
    {q:`Is project ki jaanch me kaun se raste dekhne?`, a:`Signup tez, provider band par bhi signup safal, retry se mail, double click = ek mail, worker kill par job dobara, SIGTERM par poori job, final fail dashboard/DLQ me, Bull Board bina login band.`}],
  recap:`Signup: user DB, add(welcome, jobId welcome-id), 202. Worker alag: idempotent claim, sendMail, retry backoff. defaultJobOptions, removeOnComplete/Fail. Bull Board auth ke peeche. Graceful shutdown, alert. Asli: attempt1/attempt3, double signup = ek mail, board 200/401.`,
  can:[`Signup ke baad mail bhejne wala poora queue system retries aur dashboard ke saath bana sakte ho.`, `Har raaste ko test se jaanch kar dikha sakte ho.`]},

{ i:13, slug:'build-image-resize-job-pipeline-after-upload', icon:'image', title:'Build: an image-resize job pipeline triggered after upload',
  hook:`User **photo upload** karta. **Original 8 MB**, par **page par thumbnail 200 px aur medium 800 px** chahiye. Resize **request me kiya to upload dheema**, isliye **upload ke baad job.** Yahan **sharp** se **asli resize** chala kar dekha: **teen size, progress, bad file ka fail**, aur **CPU kaam ki seema.**`,
  points:[
    `**Kya banana hai:** [[POST /photos]] (upload lo), **original surakshit jagah** (disk/S3), **job** [[resize]] queue me, **worker** [[thumb 200, medium 800]] banaye (**webp**), **DB me status** ([[processing -> ready/failed]]), **frontend status poll**, **bad file par saaf fail.** **Upload ka tareeka:** pichhla [[file-uploads-multer]] ya **presigned URL se seedha S3** ([[file-storage-s3-cloudinary-presigned-urls]]).`,
    `**Flow:** (1) **Upload** (multer ya presigned) -> **original ka key/path.** (2) **DB me photo row** ([[status: 'processing']]). (3) [[imageQueue.add('resize', { photoId, src, sizes })]] ([[jobId: 'resize-' + photoId]]). (4) API **202** + [[photoId]]. (5) **Worker** original padhe, sizes banaye, **save**, DB [[ready]]. (6) **Frontend** [[GET /photos/:id]] poll karke [[ready]] par dikhaye. **Job data me file ka path/key, file ke bytes nahi.**`,
    `**sharp se resize (asli me chalaya, sharp 0.35.5):** [[sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest)]]. **3000x2000 ki test image par:** [[thumb: 200x133]], [[medium: 800x533]], aur [[huge: 5000]] maangne par [[withoutEnlargement]] ke karan **3000x2000 hi** (**bada nahi kiya**). **[[.rotate()]]** mobile photo ki **EXIF orientation** theek karta. **Aspect ratio** apne aap.`,
    `**Progress aur natija:** har size ke baad [[await job.updateProgress(n)]]. **Asli me progress events: 33, 67, 100.** **Natija** [[return [{ name, w, h, bytes }]]] (chhota; **bytes nahi, jaankari**). **Original aur banaye hue ke size ki tulna** (asli me original **35519 bytes**; **meri test image ek rang ki thi**, to **webp ke chhote byte asli photo ka sanket nahi**). **Asli photo par khud naapo.**`,
    `**Bad/nakli file:** [[sharp]] **galat file par error** deta: asli me [[Input file contains unsupported image format]] (file me bas text tha). **Worker me ye permanent fail** (retry bekaar) -> [[UnrecoverableError]] (pichhla [[failed-jobs-dead-letter-handling-alerts]]) aur **DB [[failed]]**, user ko "**photo sahi nahi**". **Upload par hi** type/size jaancho ([[multer limits]], mimetype **par bharosa nahi**, **magic bytes**; **verify**). **Bahut bade pixel** (decompression bomb) ke liye sharp [[limitInputPixels]] (**docs me verify**).`,
    `**CPU ki seema aur concurrency:** resize **CPU kaam** hai (sharp libvips ke native threads me bahut kaam karta, isliye **Node ka event loop** utna nahi rukta; par **memory/CPU khaata**). **Concurrency chhoti** (2 se shuru, **naap kar**), **zyada raftar ke liye zyada worker process.** **Bahut bade image** par **memory badhegi**: [[sharp.concurrency()]] ka bhi option (**verify**). (Pichhla [[concurrency-rate-limiting-workers]].)`,
    `**Idempotent aur surakshit:** **output ka path/key photoId se tay** ([[p1-thumb.webp]]), to **job dobara chale to wahi file ke upar likh** (natural idempotent). **Pehle temp file me likho, phir rename** (aadhi file na bache). **S3 par** [[PutObject]] wahi key par overwrite. **Original kabhi na badlo/hatao** jab tak sab size ban na jaayen. **DB update conditional** ([[WHERE status = 'processing']]).`,
    `**Flow ka istemaal (agar kai size alag job me):** **har size ek bachcha job**, **parent "ready mark"** (pichhla [[flows-job-dependencies]]); **ek size fail par parent kya** (**failParentOnFailure** ya **ignore**). **Chhoti image app me ek job me teen size** saral; **bade video/image me bachche.** **Serve karte waqt:** CDN/**nextjs-image-component** ([[nextjs-image-component]]) ya **seedha banaye hue size.** **EXIF me location (GPS) hatana** privacy ke liye (**sharp default me metadata hata deta; verify**).`,
    `**Galtiyan:** (1) **Upload request me resize.** (2) **Job data me poori image bytes.** (3) **Bad file par retry.** (4) **withoutEnlargement nahi** (chhoti image bada kar dhundhli). (5) **.rotate() nahi** (ulti photo). (6) **Bahut zyada concurrency** (memory). (7) **Aadhi file bachi** (temp+rename nahi). (8) **Original par hi likh dena.** (9) **Mimetype par bharosa.** (10) **Status DB me nahi** (frontend atka). (11) **Ek photo ke 10 size ek hi lambi job me** (lock).`
  ],
  code:{demo:false, src:`// src/workers/image.worker.js (asli me chalaya, sharp 0.35.5)
import sharp from 'sharp';
import { Worker, UnrecoverableError } from 'bullmq';

new Worker('image', async (job) => {
  const { photoId, src, sizes } = job.data;                 // sizes: { thumb: 200, medium: 800 }
  const out = [];
  try {
    for (const [name, w] of Object.entries(sizes)) {
      const dest = 'out/' + photoId + '-' + name + '.webp';   // path photoId se tay -> dobara chale to overwrite (idempotent)
      const info = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
      out.push({ name, w: info.width, h: info.height, bytes: info.size });
      await job.updateProgress(Math.round((out.length / Object.keys(sizes).length) * 100));   // 33, 67, 100
    }
  } catch (e) {
    if (/unsupported image format/i.test(e.message)) {
      await db.photos.update(photoId, { status: 'failed' });
      throw new UnrecoverableError('photo sahi nahi: ' + e.message);                           // retry bekaar
    }
    throw e;                                                                                   // baaki transient -> retry
  }
  await db.photos.update(photoId, { status: 'ready', variants: out });                         // frontend yahi poll karta
  return out;
}, { connection, concurrency: 2 });

// API: upload ke baad
await imageQueue.add('resize', { photoId, src: file.path, sizes: { thumb: 200, medium: 800 } },
  { jobId: 'resize-' + photoId, attempts: 3, backoff: { type: 'exponential', delay: 500 } });
res.status(202).json({ photoId, status: 'processing' });

// Asli natije: 3000x2000 -> thumb 200x133, medium 800x533, huge(5000) -> 3000x2000 (withoutEnlargement)
//   progress 33/67/100 | bad file -> "Input file contains unsupported image format"`, note:`Teen size, progress, bad file ka fail aur idempotent path asli me chale. Test image ek rang ki thi, isliye webp ke byte asli photo ka andaza nahi dete.`},
  mistakes:[
    `**Upload request ke andar hi resize karna.** Upload dheema aur server par bojh; original surakshit rakhkar job me resize karo aur status DB me rakho.`,
    `**Bad file par retry karte rehna.** Galat format retry se theek nahi hota; UnrecoverableError se seedha failed karo aur user ko saaf sandesh do.`],
  quiz:[
    {q:`Upload ke baad resize pipeline ka flow?`, a:`Upload -> original surakshit -> DB **processing** -> [[add('resize', {photoId, src, sizes})]] -> 202 -> worker sharp se sizes banaye -> DB **ready** -> frontend status poll. Job me **path/key**, bytes nahi.`},
    {q:`sharp me kaun si chhoti baatein dhyan me?`, a:`**withoutEnlargement** (chhoti ko bada nahi), **.rotate()** (EXIF orientation), **bad file par error** (asli: unsupported image format) -> permanent fail, output path photoId se tay (idempotent), temp+rename.`}],
  recap:`Upload -> original -> DB processing -> resize job -> sharp (rotate, resize, withoutEnlargement, webp) -> ready. Progress 33/67/100, natija chhota. Bad file UnrecoverableError, DB failed. Concurrency chhoti, CPU/memory, zyada worker. Path photoId se (idempotent), temp+rename, original na badlo. Status poll.`,
  can:[`Upload ke baad image resize ka poora job pipeline bana sakte ho.`, `Bad file, CPU/memory aur idempotency ke jokhim sambhal sakte ho.`]},

{ i:14, slug:'interview-design-reliable-background-job-system', icon:'help', title:'Interview: How do you design a reliable background job system?',
  hook:`"**Bharose wala job system kaise banaoge?**" Is sawal me **"queue lagao"** bolna **kaafi nahi.** Interviewer **bharose ke har pehlu** sunna chahta: **jobs kho na jaayen, do baar ka asar na ho, fail dikhe, raftar sambhle, band hona saaf ho.** Neeche **ek jawab ka dhaancha** jo **maine asli me chala kar** parakha.`,
  points:[
    `**Pehle bharose ko todo (1 minute):** "**Bharosa** = (1) **job kho na jaaye** (durability), (2) **kam se kam ek baar chale** (retry), (3) **do baar chalne ka asar nahi** (idempotency), (4) **fail dikhe aur sambhale** (visibility), (5) **raftar/overload par kaabu** (backpressure), (6) **saaf band hona/deploy.**" **Phir har ek par ek line.**`,
    `**1) Durability:** **jobs Redis me** (list/sorted set; pichhla [[redis-basics-needed-for-bullmq]]) — par Redis **memory me**: **AOF/persistence**, **noeviction**, **replica/managed Redis.** **Bahut zaroori kaam** (payment) me **pehle DB me intent likho** (outbox: **DB transaction me job ki row**, phir queue me) taaki **DB aur queue ka beech me tootna** na ho. **API me "DB commit ke baad hi job add".**`,
    `**2) At-least-once + retry:** **attempts + exponential backoff** (pichhla [[job-options-attempts-backoff-delay-priority-removeoncomplete]]); **crash par stalled job dobara** (agle [[interview-worker-crashes-midway]]). **Transient vs permanent** (UnrecoverableError). **Exactly-once ka daava nahi.**`,
    `**3) Idempotency (sabse zaroori):** **jobId, DB UNIQUE claim, provider idempotency key** (pichhla [[idempotent-jobs-duplicate-handling]]). **Asli test jo bolne layak:** "**jobId dedupe removeOnComplete par toot jaata, isliye DB UNIQUE asli guard.**" Ye **tum ne khud dekha** ye batana **bharosa badhata.**`,
    `**4) Visibility:** **failed jobs rakho** (removeOnFail age), **DLQ queue**, **final fail par metric + Sentry + alert**, **Bull Board** (**auth ke peeche**), **structured log (jobId, attempts, correlationId).** **Metrics:** waiting, active, failed, **job ki avadhi**, **sabse purani job ki umr** (pichhla [[failed-jobs-dead-letter-handling-alerts]], [[monitoring-bull-board]]).`,
    `**5) Backpressure aur raftar:** **alag queue** (chhoti/bhaari), **concurrency** (I/O me zyada, CPU me 1 + zyada process), **rate limiter** (bahar ki API ki seema), **priority** (par **bina priority wali pehle chali**, asli test), **queue ki lambai par alert/autoscale** (pichhla [[concurrency-rate-limiting-workers]]). **Producer par bhi** rok: queue bahut bhari ho to **naye add par 429/503** (load shedding).`,
    `**6) Band hona, deploy:** **SIGTERM par worker.close()**, **job < grace period**, **PID 1 sahi**, **stalled se bachav** (pichhla [[graceful-shutdown-of-workers]]). **Rolling deploy me purana aur naya worker saath:** **job data ka schema purane-naye dono ke sath** chale (**version field**, additive badlav).`,
    `**Kuch aur pehlu (sambhalo to plus):** **Scheduler** ek jagah (upsert, pichhla [[scheduled-repeatable-jobs-cron-style]]); **flows** fan-in ke liye aur child fail ka niyam (pichhla [[flows-job-dependencies]]); **security** (Redis password/VPC/TLS, job data me secret nahi); **testing** (job ko do baar chalao, fake provider); **cost** (Redis memory, removeOnComplete).`,
    `**Jawab ka dhaancha (60-90 s) aur follow-up:** "**Durability (Redis persistence + outbox), at-least-once retries, idempotency teen layer, visibility (DLQ/alert/board), backpressure, graceful shutdown.**" **Follow-up:** "**Redis gir gaya?**" -> persistence/replica, **outbox se dobara add.** "**Job bahut dheemi?**" -> chhoti todna, alag queue. "**Kram chahiye?**" -> concurrency 1 / flow / ek key par ek worker. "**Exactly-once?**" -> **nahi, idempotency.** **Galtiyan:** "**BullMQ lagao**" par ruk jaana, exactly-once ka daava, visibility bhoolna, outbox na jaanna.`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha, chhote code ke saath

// (1) Durability + outbox: DB commit aur job add ek saath bachaao
await db.tx(async (t) => {
  const order = await t.orders.create(data);
  await t.outbox.insert({ type: 'welcome', refId: order.id });        // intent DB me (commit ke saath surakshit)
});
// alag chhota poller: outbox rows ko queue me daale (jobId = outbox id), phir mark kare

// (2) At-least-once: attempts + backoff ; permanent par UnrecoverableError
// (3) Idempotency: jobId + DB UNIQUE claim + provider key   (jobId akela removeOnComplete par toot-ta, asli test)
// (4) Visibility: removeOnFail age, DLQ, final fail par metric+Sentry, Bull Board (auth), structured logs
// (5) Backpressure: alag queue, concurrency, limiter, queue-lambai alert, load shedding (naye add par 429)
// (6) Shutdown: SIGTERM -> worker.close() ; job < grace ; PID 1 ; job schema versioned

// Bolne layak asli nateeje (BullMQ 6.5.0, Redis 7.0):
//  - jobId dedupe: job Redis me rahi to runs 1 ; removeOnComplete true par runs 2
//  - crash (kill -9) par job stalled -> doosre worker ne dobara uthayi, attemptsMade 0, stalledCounter 1
//  - priority na wali job pehle chali ; SIGTERM par job poori, exit 0`, note:`Jawab ke chhe sthambh aur kuch asli nateeje jo bolne se bharosa badhta hai. Outbox ka chhota pattern sirf design hai, maine nahi chalaya.`},
  mistakes:[
    `**Sirf "queue lagaunga" bolkar rukna.** Interviewer durability, retry, idempotency, visibility, backpressure aur shutdown ke sawal poochta; chhe sthambh batao.`,
    `**Exactly-once ka daava karna.** Distributed queue me at-least-once milta; sach jawab idempotency se asar ek baar rakhna hai.`],
  quiz:[
    {q:`Reliable job system ke mukhya sthambh?`, a:`**Durability** (Redis persistence, outbox), **retry/at-least-once**, **idempotency** (jobId + DB UNIQUE + provider key), **visibility** (DLQ, alert, board), **backpressure** (concurrency, limiter, alag queue), **graceful shutdown.**`},
    {q:`DB aur queue ke beech consistency kaise?`, a:`**Outbox pattern:** DB transaction me **intent row** likho (commit ke saath surakshit), phir alag poller use queue me daale (jobId = row id) aur mark kare. Isse "DB me likha par job add nahi hui" wala beech ka tootna nahi.`}],
  recap:`Chhe sthambh: durability (persistence, noeviction, outbox), retry (attempts+backoff, stalled), idempotency (jobId+UNIQUE+provider key), visibility (DLQ, alert, board, logs), backpressure (concurrency, limiter, alag queue, load shedding), shutdown (SIGTERM close, job<grace, versioned schema). Exactly-once nahi. Asli test ke nateeje batao.`,
  can:[`Reliable background job system ka design 90 second me samjha sakte ho.`, `Har sthambh ke peeche ka karan aur follow-up sawal sambhal sakte ho.`]},

{ i:15, slug:'interview-worker-crashes-midway', icon:'help', title:'Interview: What happens to a job when a worker crashes mid-way?',
  hook:`Sawal chhota, par **sach jawab ke liye BullMQ ka andar jaanna padta.** Maine **worker ko seedha kill -9** karke **asli me dekha** ki kya hota: **job gum nahi hui, kuch der baad doosre worker ne utha li**, aur **ek chhoti baat jo aksar galat batayi jaati.** Jawab **"retry ho jaati hai"** se zyada **sateek** hona chahiye.`,
  points:[
    `**Seedha jawab (30 s):** "**Active job par worker ka lock hota. Worker marta to lock renew nahi hota; lock expire hone par BullMQ job ko stalled maanta aur queue me waapas daalta; koi doosra worker use dobara uthata. Isliye at-least-once; job idempotent chahiye.**" **Phir "asli me dekha" ke saath detail.**`,
    `**Lock aur stalled kaise kaam karta:** worker job uthate hi **Redis me lock** leta aur **har kuch der me (lockDuration ka aadha) renew** karta. **Worker mara** to **renew band**, lock **lockDuration ke baad** khatam. **Ek alag checker** ([[stalledInterval]] par) **active jobs me bina lock wali** dhundhta -> **stalled.** **Default me lockDuration aur stalledInterval 30 s** ke aas-paas (**verify karo**), isliye **asli crash ka pata 30-60 s me**; **maine test me chhote kiye** (2 s / 1 s).`,
    `**Asli test A (chalaya):** worker 1 **alag process**, job **60 s ki** ([[lockDuration: 2000, stalledInterval: 1000]]). Job **active** (counts: active 1), worker **kill -9 @1.6s.** **Natija:** [[stalled event @3.6s]], worker 2 ne **wahi job id 1 uthayi** ([[W2 picked job 1]]), **[[attemptsMade 0]]**, **[[stalledCounter 1]]**, job **completed.** Final counts: **completed 1, failed 0.** **Job gum nahi hui; kam se kam ek baar (shayad do baar) chali.**`,
    `**Chhoti par aham baat:** **stalled hona "attempt" nahi gina jaata** ([[attemptsMade]] 0 raha). **Matlab** [[attempts: 3]] ke bawajood **crash ke karan** job **kai baar** chal sakti; **seema alag**: [[maxStalledCount]] (default **1**, **verify karo**). **Isliye crash se bachne ke liye retry ki ginti nahi, idempotency chahiye.**`,
    `**Asli test B: bahut baar stall:** [[maxStalledCount: 0]] ke saath job stall hui to **failed** state me gayi, reason: [[job stalled more than allowable limit]]. **Matlab:** **ek hi job baar-baar worker ko maarti** (bahut bhaari/memory-khaau) ho to **"poison job"** ban sakti; **maxStalledCount ke baad failed** rakhna **us se bachata** (**DLQ/alert** ke saath; pichhla [[failed-jobs-dead-letter-handling-alerts]]).`,
    `**Aadhe kaam ka kya:** job **beech tak** kar chuki thi (mail bheji par record nahi, 3 me se 2 size bane). **Dobara chalne par** wahi kaam **phir se.** **Isliye:** **side-effect ke baad ke record ka kram**: **claim -> kaam -> mark** (pichhla [[idempotent-jobs-duplicate-handling]]); **output path tay** (overwrite); **bahar ke provider ko idempotency key.** **Mail jaise me "kabhi-kabhi duplicate" ka faisla** kaam ke hisaab se.`,
    `**Graceful vs crash:** **SIGTERM par worker.close()** me **job poori** hoti (pichhla [[graceful-shutdown-of-workers]]), **stalled nahi.** **SIGKILL/OOM/bijli** me **stalled raasta.** **Kuch bhi ho job khoti nahi** (Redis me), **jab tak Redis zinda aur persistent** (pichhla [[redis-basics-needed-for-bullmq]]). **Redis hi gir gaya?** **persistence ke bina jobs bhi gayi**: **outbox** se dobara.`,
    `**Event loop block hone par bhi stall:** worker **zinda hai par CPU me atka** (lamba synchronous kaam) to **lock renew ka timer nahi chalta** -> **stalled** maan liya gaya, **doosra worker utha leta**, par **purana worker bhi chalta raha** = **ek hi job do jagah.** **Bachav:** **lamba sync kaam todo/[[worker-threads]]**, **lockDuration badhao**, **idempotent** (pichhla [[event-loop]]).`,
    `**Interview follow-up aur galtiyan:** "**Kitni der me pata chalega?**" lockDuration/stalledInterval (~30 s default, verify). "**Dono worker ne ek saath chalayi to?**" idempotency. "**Exactly-once?**" nahi. "**Kram?**" bigad sakta. **Galtiyan jawab me:** "**job gum ho jaati**" (galat), "**attempts se retry hota**" (stalled alag ginti), "**exactly-once**", **poison job ka zikr nahi.**`
  ],
  code:{demo:false, src:`// Asli test (bullmq 6.5.0): worker 1 ko kill -9, worker 2 ne job utha li
// w_crash.mjs  (alag process)
new Worker('t3', async (j) => { console.log('W1 started job', j.id, 'attemptsMade', j.attemptsMade);
  await new Promise((r) => setTimeout(r, 60000)); },
  { connection, lockDuration: 2000, stalledInterval: 1000 });          // test ke liye chhote (default ~30s, verify)

// main test
child.kill('SIGKILL');                                                 // worker 1 jhatke se band (@1.6s)
const w2 = new Worker('t3', async (j) => { console.log('W2 picked', j.id, 'attemptsMade', j.attemptsMade, 'stalledCounter', j.stalledCounter); return 'done'; },
  { connection, lockDuration: 2000, stalledInterval: 1000 });
w2.on('stalled', (id) => console.log('stalled job', id));              // @3.6s

// Asli output:
//   W1 started job 1 attemptsMade 0 -> counts active:1 -> worker KILLED (-9) @1.6s
//   stalled job 1 @3.6s -> W2 picked job 1 attemptsMade 0 stalledCounter 1 -> completed 1, failed 0
// maxStalledCount: 0 par job stall hui -> failed: "job stalled more than allowable limit"
// Seekh: job khoti nahi, dobara chalti ; stalled "attempt" nahi ginta ; isliye idempotent likho`, note:`Asli kill -9 test: job stalled, doosre worker ne uthayi, attemptsMade 0 raha, maxStalledCount 0 par failed. Default lockDuration/maxStalledCount ke maan verify karo.`},
  mistakes:[
    `**Kehna ki crash par job gum ho jaati hai.** Job Redis me rehti; lock expire hone par stalled maan kar doosra worker use dobara uthata, asli test me yahi hua.`,
    `**Retry ginti (attempts) ko crash se bachav samajhna.** Stalled hona attempt nahi ginta (attemptsMade 0 raha); crash ke liye maxStalledCount aur idempotency dekho.`],
  quiz:[
    {q:`Worker crash par job ka kya hota?`, a:`**Lock renew band -> lockDuration ke baad stalled** -> queue me waapas -> **doosra worker dobara** uthata (asli test: kill -9 ke baad 2 s me stalled, W2 ne chalayi, completed). **At-least-once**, isliye idempotent job.`},
    {q:`Stalled aur attempts me fark?`, a:`**Stalled "attempt" nahi ginta** (attemptsMade 0 raha); uski alag seema **maxStalledCount** (ho jaane par failed: "job stalled more than allowable limit"). Event loop atkne se bhi lock renew nahi hota aur stall ho sakta.`}],
  recap:`Worker lock renew karta; crash par lock expire -> stalled -> doosra worker dobara. Asli: kill -9, stalled @2s, W2 ne uthayi, attemptsMade 0, stalledCounter 1, completed. maxStalledCount ke baad failed (poison job). Stalled attempt nahi. Event loop block se bhi stall. Idempotent claim->kaam->mark. Graceful vs crash.`,
  can:[`Crash par job ke jeevan ka sateek jawab (lock, stalled, re-run) de sakte ho.`, `Stalled, attempts aur poison job ka fark samjha sakte ho.`]},
];
