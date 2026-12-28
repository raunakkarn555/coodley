// Stage 2.2 · Chapter c2-2-3 · topics 8-10
module.exports = [
{ i:8, slug:'email-nodemailer-resend-sendgrid', icon:'mail', title:'Email — nodemailer, Resend, SendGrid — transactional emails',
  hook:`Bank se **"OTP hai 4821"** ya Flipkart se **"order bhej diya"** wale mail **transactional emails** hain: **kisi kaam ke natije** me **ek vyakti ko**, apne aap. Ye **marketing** (sabko ek saath) se alag. Inhe bhejna aasaan lagta, par **inbox me pahunchana** (spam me na jana) asli mehnat hai, isliye log **Resend/SendGrid** jaise **seva** lete.`,
  points:[
    `**Transactional mail kya:** **kisi ke kaam par** auto: **signup welcome, OTP, password reset, order receipt.** **Marketing/newsletter** se alag (alag niyam, **unsubscribe** zaroori). Aksar **ek hi vyakti** ko, **turant**, aur **zaroori.**`,
    `**nodemailer:** Node ki sabse aam **mail library.** **SMTP** (mail ka purana protocol) se kisi bhi **mail server** par bhejta. [[createTransport({...})]] banao, [[transporter.sendMail({ from, to, subject, text, html })]]. **Library sirf bhejti**; **server** (Gmail SMTP, SES, aapka) **alag** chahiye.`,
    `**Seva (Resend, SendGrid, Postmark, SES):** ye **API se** bhejti ([[POST]] ke saath **API key**). **Fayda:** **deliverability** (inbox me pahunchna), **tracking (bounce, open)**, **templates**, **retry.** Apna SMTP server **chalana mushkil** (IP reputation). **Shuru me seva** lo; **free tier** hota (**verify karo** abhi ki seema aur daam).`,
    `**Domain verify (SPF, DKIM, DMARC):** inbox me pahunchne ki **asli chaabi.** Tum **apne domain** se bhejte ([[no-reply@meriapp.com]]); **DNS records** (SPF, DKIM) se **saabit** karte ki **hum hi ne bheja.** Nahi to **spam me** ya **reject.** **Gmail ka free address** se app ka mail mat bhejo. Seva ke docs ke **steps follow** karo.`,
    `**HTML aur text dono:** [[html]] sundar mail ke liye, [[text]] **backup** (purane clients, spam filter ko bhi pasand). **Email HTML purani style** (table layout, inline CSS) me likhte; **modern CSS** sab clients me nahi chalti.`,
    `**Bhejna hamesha background me:** mail bhejne me **seconds** lag sakte, aur **seva down** ho sakti. **Request ke andar mat bhejo** (user intezaar kare, fail ho to signup bhi toote). **Queue (aage BullMQ)** me daalo; **retry** ke saath. Nahi to **user ka jawab** dhima.`,
    `**Suraksha aur dhyan:** **API key env me**, code me nahi. **User ka diya input** subject/header me **seedha mat jodo** (**header injection**: [[\\n]] daalkar naya header). **Password reset link** me **ek baar ka, chhota expiry wala token**; **mail me password kabhi nahi.** **Bhejne ki seema** (rate limit) taaki koi tumhare form se **spam** na kare.`,
    `**Local test:** asli mail bhejne ki jagah **[[jsonTransport]]** (nodemailer ka, **sirf JSON lautata**), ya **Mailpit/Ethereal** (nakli inbox). **Test me asli logo ko mail na jaaye.** Neeche ka code **bina internet** chalta.`,
    `**Galtiyan:** (1) **Request ke andar** mail bhejna. (2) **API key code me.** (3) **Domain verify na karna** (spam). (4) **Sirf html, text nahi.** (5) **Test me asli users ko mail.** (6) **Bounce/failure ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`const nodemailer = require('nodemailer');

// Asli SMTP ki jagah jsonTransport: mail bhejta nahi, JSON lautata (test ke liye)
const transporter = nodemailer.createTransport({ jsonTransport: true });

async function sendWelcome(to, name) {
  const info = await transporter.sendMail({
    from: '"Coodley" <no-reply@coodley.example>',
    to,
    subject: 'Swagat hai, ' + name,
    text: 'Namaste ' + name + ', account ban gaya.',                  // backup
    html: '<p>Namaste <b>' + name + '</b>, account ban gaya.</p>',
  });
  return JSON.parse(info.message);
}

sendWelcome('asha@example.com', 'Asha').then((m) => {
  console.log('to:', m.to[0].address);
  console.log('subject:', m.subject);
});

// Asli SMTP (jaise seva ka): createTransport({ host, port: 587, auth: { user, pass } })
// Resend ka namuna (HTTP API, verify karo SDK ka naya tareeka):
//   const { Resend } = require('resend'); const r = new Resend(process.env.RESEND_API_KEY);
//   await r.emails.send({ from, to, subject, html });`, note:`jsonTransport se bina asli mail bheje test. Asli me SMTP ya seva ka API, aur bhejna queue me.`},
  mistakes:[
    `**Request ke andar mail bhejna.** Seva dhimi ya down ho to user atka rehta; queue me daalo aur retry rakho.`,
    `**Domain verify (SPF/DKIM) na karna.** Mail spam me jaata ya reject hota; apne domain se bhejo aur DNS records lagao.`],
  quiz:[
    {q:`nodemailer aur Resend/SendGrid me kya fark hai?`, a:`**nodemailer** sirf **bhejne ki library** (SMTP), server alag chahiye. **Resend/SendGrid** poori **seva** hain: API, **deliverability**, tracking, retry. Inbox me pahunchna seva se aasaan.`},
    {q:`Mail bhejna request ke andar kyun nahi karna chahiye?`, a:`Mail me **der** lag sakti aur **seva down** ho sakti; user atka rahega ya signup bhi fail. **Queue (BullMQ)** me daalo, jawab turant do, aur **retry** karo.`}],
  recap:`Transactional mail kaam ke natije me apne aap (OTP, receipt). nodemailer SMTP se bhejti; Resend/SendGrid jaisi seva deliverability, tracking deti. SPF/DKIM se domain verify, html ke saath text. Bhejna queue me, API key env me, header injection aur spam se bacho. Test me jsonTransport ya nakli inbox.`,
  can:[`Nodemailer se ek welcome mail bana sakte ho (test transport me).`, `Seva vs SMTP aur domain verify ka mahatva samjha sakte ho.`]},

{ i:9, slug:'background-jobs-bullmq', icon:'clock2', title:'Background jobs — BullMQ (Redis-based) — queues, workers, schedulers',
  hook:`Restaurant me **order lene wala** aur **rasoiya** alag hote. Waiter **parchi** rasoi me **laga deta** aur **turant agle grahak** ko dekhta. Rasoiya **apni raftar** se banata. Agar waiter hi khana banane lage to **line lag jaati.** **Background job** wahi parchi hai: **web request jaldi** nipti, **bhaari kaam** (mail, image resize, report) **alag worker** karta. **BullMQ** ye **parchi system** (queue) Redis par chalata.`,
  points:[
    `**Queue ka idea:** **producer** (tumhara API) **job queue me daalta**, **worker** (alag process) **queue se uthakar** karta. API **turant 202/200** de deti. Bhaari kaam **API ko dhima nahi** karta, aur **fail par dobara** try ho sakta. **Mail, image resize, PDF, report, webhook-processing** ke liye.`,
    `**BullMQ kya hai:** Node ki **Redis par bani job queue library.** **Redis** me jobs rakhta (isliye **Redis chahiye**), to **server restart par bhi jobs bachi** rehti. **Teen cheez:** [[Queue]] (jobs daalo), [[Worker]] (jobs chalao), [[QueueEvents]] (haal sunno).`,
    `**Job daalna:** [[await queue.add('welcome-mail', { to, name })]]. Pehla **naam** (kis tarah ka), doosra **data** (JSON). **Chhota data** do (id), **bada data nahi**; worker **id se DB se** laaye. Options: [[attempts: 3]], [[backoff]], [[delay]], [[removeOnComplete]].`,
    `**Worker:** [[new Worker('mail', async (job) => { ... }, { connection })]]. Function **success** to job **complete**, **error throw** to **fail** (aur **retry**). Worker **alag process** me chalao (tumhare API wale server se **alag**), taki **kaam ka bojh** API ko na hile. **concurrency** se ek saath kai jobs.`,
    `**Retry aur backoff:** [[attempts: 5, backoff: { type: 'exponential', delay: 1000 }]]: fail par **1s, 2s, 4s...** me dobara. **Kabhi-kabhi ka fail** (network) khud theek. **Pakka fail** (galat data) **kuch attempts ke baad failed list** me jaata; **dekhna aur theek karna** (dead-letter jaisa).`,
    `**Delayed aur repeatable (scheduler):** [[delay: 60000]] = **1 minute baad.** **Repeat:** **har raat 2 baje report**, **har ghante cleanup** ([[upsertJobScheduler]] ya purane [[repeat]] option; **verify karo** tumhare version me naam). Ye **cron ka behtar roop**, kyunki **Redis me** hai, **kai servers** ho to bhi **ek hi baar** chalta.`,
    `**Idempotent job likho:** retry ki wajah se job **do baar** chal sakti. **Do baar chalne par bhi** natija **ek hi** (jaise **mail bheja gaya ya nahi** DB me likho; [[jobId]] se **dohra job roko**). Nahi to **customer ko do mail.**`,
    `**Dekhna aur suraksha:** jobs ka **dashboard** (Bull Board) lagao: kaun atka, kaun fail. **Redis par password aur private network.** **Job data me secret/password mat rakho** (Redis me dikhta). **Memory** ka dhyan: purane complete jobs **hatao** ([[removeOnComplete]]).`,
    `**Galtiyan:** (1) **Worker aur API ek hi process.** (2) **Bada data job me** (id do). (3) **Retry me idempotency na rakhna.** (4) **Failed jobs dekhna hi nahi.** (5) **Complete jobs jama** hone dena (Redis bhar). (6) **Redis ke bina** socha (BullMQ ko chahiye).`
  ],
  code:{demo:false, src:`// Redis chalna chahiye: redis-server
const { Queue, Worker } = require('bullmq');
const connection = { host: '127.0.0.1', port: 6379, maxRetriesPerRequest: null };

// Producer: API ka hissa. Job daalo aur aage badho
const queue = new Queue('mail', { connection });

// Worker: alag process me (yahan demo ke liye ek hi file)
const worker = new Worker('mail', async (job) => {
  if (job.name === 'welcome') {
    if (job.attemptsMade === 0) throw new Error('network atka');     // pehli baar fail (retry dikhane ko)
    console.log('mail gaya:', job.data.to, '(koshish', job.attemptsMade + 1 + ')');
    return { sent: true };
  }
}, { connection, concurrency: 2 });

worker.on('completed', async (job) => {
  console.log('job', job.id, 'complete');
  await worker.close(); await queue.close();                          // demo ke baad band
});

(async () => {
  await queue.add('welcome', { to: 'asha@example.com' }, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 500 },                     // 0.5s, 1s, ...
    removeOnComplete: true,
  });
  console.log('job daal di, API jawab de sakti');
})();`, note:`Producer job daal kar aage badha. Worker ne pehli baar fail kiya, backoff ke baad doosri koshish me safal. Complete jobs hata di (removeOnComplete).`},
  mistakes:[
    `**Worker ko API wale process me chalana.** Bhaari kaam API ko dhima karta; worker alag process me chalao.`,
    `**Retry me idempotency na rakhna.** Job do baar chal sakti; mail/payment jaise kaam me natija ek hi rakho (jobId, DB flag).`],
  quiz:[
    {q:`Background job queue ka fayda kya hai?`, a:`API **turant jawab** deti, **bhaari kaam** (mail, resize) **alag worker** karta. **Fail par retry** hota aur **restart par jobs bachti** (Redis me), API dhima nahi hoti.`},
    {q:`Job idempotent kyun honi chahiye?`, a:`**Retry** ya crash ki wajah se job **do baar** chal sakti. Idempotent ho to **dobara chalne par bhi natija ek hi** (jaise mail do baar na jaaye), warna customer ko double kaam.`}],
  recap:`Background job me API job queue me daalti, alag worker karta. BullMQ Redis par Queue, Worker, QueueEvents deta, restart par jobs bachti. attempts/backoff se retry, delay aur repeat se scheduling, concurrency. Worker alag process, job chhoti aur idempotent, failed aur purane jobs sambhalo, Redis surakshit.`,
  can:[`BullMQ me ek queue aur worker likh kar retry ke saath job chala sakte ho.`, `Samajha sakte ho ki bhaari kaam API se alag kyun chalate.`]},

{ i:10, slug:'caching-with-redis', icon:'zap', title:'Caching with Redis — get/set/del/expire, cache-aside pattern, invalidation',
  hook:`Tumne ek baar **mushkil sawal ka jawab** kitaab se dhoondha aur **chit par likh liya**. Agli baar **chit dekhi**, kitaab nahi. **Cache** wahi chit hai: **dheemi cheez (database) ka jawab** ek **tez jagah (memory)** me rakho. **Redis** wo **tez notebook** hai. Par **chit purani** ho gayi to **galat jawab**: asli mushkil **"kab chit phenkni"** (invalidation).`,
  points:[
    `**Cache kyun:** database ya bahari API **dheemi/mehngi.** Wahi **sawal baar-baar** ho (home page ke top products) to **har baar** DB kyun? **Pehli baar** DB se, **jawab Redis me** rakho; **agli baar** wahin se (**millisecond**). DB ka **bojh kam**, jawab **tez.**`,
    `**Redis kya hai:** **memory me chalne wala key-value store.** Bahut **tez** (RAM). Data **keys** ke naam se. Kai **types** (string, hash, list, set, sorted set). Cache ke alawa **queue (BullMQ), session, rate-limit, pub/sub** me bhi. **ioredis** ya **node-redis** Node ki library.`,
    `**Buniyadi commands:** [[SET key value]], [[GET key]], [[DEL key]], [[EXPIRE key seconds]], [[TTL key]]. **Ek saath:** [[SET key value EX 60]] (60 sec baad **khud gayab**). **Redis me sirf string** (JSON ko [[JSON.stringify]] karke rakho). [[INCR]] counters ke liye.`,
    `**Cache-aside pattern (sabse aam):** (1) **Pehle cache dekho.** (2) **Mila** to wahi lautao (hit). (3) **Nahi mila** (miss) to **DB se lao**, **cache me daalo (TTL ke saath)**, phir lautao. **App khud** cache sambhalta. Sabse **seedha aur surakshit** tareeka.`,
    `**TTL (expire) zaroori:** har cache entry par **samay** lagao (jaise 60s, 5 min). **TTL ke bina** cache **kabhi saaf nahi** hota aur **purana data** hamesha. **Kitna TTL:** data **kitni jaldi badalta** aur **purana dikhna** kitna chalta. **Verify**: kabhi **bilkul taaza** zaroori (balance) to cache mat karo.`,
    `**Invalidation (sabse mushkil):** data **badle** to cache **hatao.** **Update/delete par [[DEL key]]** karo (**write ke baad delete**, update nahi, ye aasaan). Warna **purana data.** Mashhoor kahawat: **"computer science me do mushkil: naming aur cache invalidation."** **Chhota TTL + delete on write** milakar chalao.`,
    `**Key ka naam:** **saaf, namespace ke saath**: [[user:42]], [[products:list:page=1]]. **Query params** key me **jodo** (alag filter, alag key). **Alag users ka private data** key me **user id** bina **kabhi share cache nahi** (**ek ka data doosre ko**, bada bug).`,
    `**Khatre:** **Cache stampede** (popular key **ek saath expire**, hazaaron requests DB par): **TTL me thoda random** jodo ya **lock**. **Redis band** ho to **app girni nahi chahiye**: cache fail par **DB se** lo (**graceful**). **Redis me secret/sensitive** data mat rakho bina soche. **Memory seema** aur **eviction policy** tay karo (**verify karo**).`,
    `**Galtiyan:** (1) **TTL na lagana.** (2) **Write par cache na hatana.** (3) **User-wise key bhoolna** (data leak). (4) **Redis fail par poori app girna.** (5) **Har cheez cache** karna (jo kabhi dobara nahi chahiye). (6) **Bade object** bina soche.`
  ],
  code:{demo:false, src:`// Redis chalna chahiye: redis-server
const Redis = require('ioredis');
const redis = new Redis();                                     // 127.0.0.1:6379

let dbCalls = 0;
async function slowDbGetUser(id) {                              // dheemi cheez ka naqli roop
  dbCalls++;
  await new Promise((r) => setTimeout(r, 200));
  return { id, name: 'Asha', plan: 'free' };
}

// Cache-aside
async function getUser(id) {
  const key = 'user:' + id;
  const hit = await redis.get(key);
  if (hit) return { ...JSON.parse(hit), from: 'cache' };       // 1) hit

  const user = await slowDbGetUser(id);                        // 2) miss -> DB
  await redis.set(key, JSON.stringify(user), 'EX', 60);        // TTL 60 sec
  return { ...user, from: 'db' };
}

// Update par cache hatao (invalidation)
async function updateUser(id, patch) {
  // ... DB me update ...
  await redis.del('user:' + id);
}

(async () => {
  await redis.del('user:1');
  console.log((await getUser(1)).from);        // db
  console.log((await getUser(1)).from);        // cache
  await updateUser(1, { plan: 'pro' });
  console.log((await getUser(1)).from);        // db (cache hata di thi)
  console.log('DB calls:', dbCalls, ' TTL:', await redis.ttl('user:1'));
  await redis.quit();
})();`, note:`Pehli baar DB, doosri baar cache. Update par DEL se cache hata di, to agli baar phir DB. TTL 60 sec lagaya.`},
  mistakes:[
    `**TTL na lagana.** Cache kabhi saaf nahi hota, purana data hamesha dikhta; har entry par samay lagao.`,
    `**Private data ka key user se alag na karna.** Ek user ka data doosre ko dikh sakta; key me user id jodo.`],
  quiz:[
    {q:`Cache-aside pattern ke teen kadam batao.`, a:`(1) **Cache dekho.** (2) **Mila (hit)** to lautao. (3) **Nahi mila (miss)** to **DB se lo**, **TTL ke saath cache me daalo**, phir lautao.`},
    {q:`Cache invalidation kyun mushkil hai aur aam tareeka kya hai?`, a:`Data badle par cache **purana** reh sakta, aur kab-kya hatana ye sahi tay karna mushkil. Aam tareeka: **write par [[DEL key]]** karo aur saath me **chhota TTL** rakho.`}],
  recap:`Cache dheemi cheez ka jawab tez jagah rakhta; Redis memory ka key-value store. SET/GET/DEL/EXPIRE, SET key val EX 60. Cache-aside: pehle cache, miss par DB aur cache me TTL ke saath. Write par DEL (invalidation). Key saaf aur user-wise, stampede aur Redis-fail ke liye tayyari, TTL hamesha.`,
  can:[`Cache-aside pattern Redis ke saath Node me likh sakte ho.`, `TTL aur invalidation kyun zaroori, samjha sakte ho.`]},
];
