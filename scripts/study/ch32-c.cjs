// Stage 2.4 · Chapter c2-4-2 · topics 9-12
module.exports = [
{ i:9, slug:'pm2-process-management-cluster-restart-logs', icon:'activity', title:'Process management — PM2 — cluster mode, auto-restart, log management',
  hook:`Tumne dukaan ki **chaabi** ek **chowkidar** ko di: wo **dukaan kholta**, **gir jaaye to uthata**, **kai counter** ek saath chalaata, aur **sab ka hisaab** rakhta. **PM2** Node app ka **wahi chowkidar** hai. Seedha [[node server.js]] chalaoge to **terminal band = app band**, aur **crash = khatam.** PM2 ye dono **sambhalta.** (Docker/PaaS me **platform** ye kaam karta.)`,
  points:[
    `**Problem:** [[node server.js]] **terminal par** chalta: **terminal band to app band**, **crash (error) hua to wapas nahi uthta**, aur **sirf ek CPU core** use hota. Server par **production me ye tino bekaar.** **Process manager** chahiye.`,
    `**PM2 kya hai:** **Node ke liye process manager.** **Background me chalata**, **crash par apne aap restart**, **cluster mode** (kai core), **logs jama**, **monitoring**, **reboot ke baad bhi chalu** ([[pm2 startup]] + [[pm2 save]]). [[npm i -g pm2]]. **Apne VPS/EC2 par** aam; **Docker/PaaS** me **zarurat kam** (wahan container/platform restart karta).`,
    `**Buniyadi commands:** [[pm2 start server.js --name api]], [[pm2 list]] (haal), [[pm2 logs api]], [[pm2 restart api]], [[pm2 reload api]] (**bina band kiye**), [[pm2 stop/delete api]], [[pm2 monit]] (live), [[pm2 save]] aur [[pm2 startup]] (**server reboot par bhi**). Natije me [[online]], [[errored]], [[stopped]], aur **restarts** ki ginti.`,
    `**Cluster mode:** [[instances: 2]] (ya [[max]] = **CPU cores ke barabar**) aur [[exec_mode: 'cluster']]. PM2 **kai Node process** chalata jo **ek hi port** saajha karte (**Node ke cluster module** par, jo pehle dekha). **Request ghoomti-ghoomti baant** di jaati. Asli test me **do alag pid** se jawab aaye (250, 257, 250, 257).`,
    `**Auto-restart (asli test):** ek instance **crash** ([[process.exit(1)]]) hua to PM2 ne **turant naya uthaya** ([[restarts=1]]) aur **doosra instance chalta raha**, to **users ko jhatka kam.** **Dhyan:** **crash loop** (baar-baar giri) ko **[[max_restarts]] / [[min_uptime]]** se rokte; **jad ki wajah** (bug) **theek karo**, restart par hi na tikko.`,
    `**ecosystem.config.js:** **config file** me **saari settings**: [[name]], [[script]], [[instances]], [[exec_mode]], [[max_memory_restart: '200M']] (**memory leak** par restart), [[env]] aur [[env_production]]. [[pm2 start ecosystem.config.js --env production]]. **Code ke saath git me** (secrets **mat** likho).`,
    `**Zero-downtime reload:** [[pm2 reload api]] cluster me **ek-ek instance** badalta, **purana band hone se pehle naya tayyar.** Isliye **app SIGINT/SIGTERM par graceful shutdown** kare (pichhle topic ka pattern). Asli test: reload ke baad **naye pid** se jawab aaye. [[restart]] **sab ek saath** girata.`,
    `**Logs:** PM2 **stdout/stderr** ko files me ([[~/.pm2/logs/api-out.log]], [[api-error.log]]) jama karta. [[pm2 logs]] se dekho. **Badhne se rokne** ke liye [[pm2 install pm2-logrotate]]. **Kya karein:** **structured JSON logs** (agla topic) aur **centralized logging.** Disk bharne ka khatra.`,
    `**Kab PM2, kab nahi:** **Apna VPS/EC2 par bina Docker:** PM2 achha. **Docker me:** **container ko restart policy** ([[restart: unless-stopped]]) aur **ek container = ek process** behtar; kai instances ke liye **kai containers**. **PaaS/Kubernetes:** platform karta. **Galtiyan:** (1) **crash loop ignore.** (2) **graceful shutdown nahi.** (3) **pm2 save/startup bhoolna** (reboot par gayab). (4) **logrotate nahi.** (5) **Docker me PM2** bina soche. (6) **Secrets ecosystem file me.**`
  ],
  code:{demo:false, src:`// server.js
const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/crash') process.exit(1);               // crash dikhane ke liye
  res.end('pid ' + process.pid + '\\n');
});
server.listen(process.env.PORT || 3000, () => console.log('chalu pid', process.pid));
process.on('SIGINT', () => server.close(() => process.exit(0)));   // graceful

// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'api',
    script: './server.js',
    instances: 2,                 // ya 'max' (CPU cores ke barabar)
    exec_mode: 'cluster',
    max_memory_restart: '200M',   // leak par restart
    env: { NODE_ENV: 'development', PORT: 3200 },
    env_production: { NODE_ENV: 'production', PORT: 3200 },
  }],
};

// Chalana (asli me chalaya, PM2 7):
//   pm2 start ecosystem.config.js --env production    -> 2 instances, cluster_mode, online
//   curl x4  ->  pid 250, pid 257, pid 250, pid 257   (ghoomti hui baant)
//   curl /crash -> ek instance gira, PM2 ne uthaya: restarts=1 | doosra chalta raha
//   pm2 reload api -> naye pid se jawab
// Reboot ke baad bhi: pm2 startup && pm2 save`, note:`Cluster me do pid ghoome, crash par auto-restart (restarts=1) aur reload se naye pid. Docker me aam taur par PM2 ki zaroorat nahi.`},
  mistakes:[
    `**Crash loop ko ignore karna.** PM2 baar-baar uthata rehta par bug wahi rehta; logs dekh kar jad ki wajah theek karo.`,
    `**pm2 save aur pm2 startup bhoolna.** Server reboot par app wapas nahi uthti; dono chalao.`],
  quiz:[
    {q:`PM2 cluster mode kya karta hai?`, a:`**Kai Node process** (aam taur par CPU cores jitne) chalata jo **ek hi port** saajha karte aur **requests baant** lete, to sabhi cores ka use hota aur ek gira to doosre chalte.`},
    {q:`pm2 reload aur pm2 restart me kya fark hai?`, a:`**reload** cluster me **ek-ek instance** badalta (zero downtime, graceful). **restart** sab ek saath girata aur uthata, thodi der downtime ho sakti.`}],
  recap:`node server.js terminal band ya crash par khatam, ek core. PM2: background me, crash par auto-restart, cluster mode (instances, ek port), reload zero-downtime, logs, startup/save. ecosystem.config.js me settings. Asli test: do pid, restarts=1, reload. Crash loop ke jad ki wajah theek karo. Docker/PaaS me alag restart policy.`,
  can:[`PM2 se Node app ko cluster me chala kar auto-restart aur reload dikha sakte ho.`, `PM2 aur Docker/PaaS ki restart policy ka farak samjha sakte ho.`]},

{ i:10, slug:'logging-structured-json-levels-centralized', icon:'scroll', title:'Logging — structured logs (JSON), log levels, centralized logging (Datadog, Papertrail)',
  hook:`Pilot ka **black box** (flight recorder): **gadbad hui to wahin se pata** chalta kya hua, kab, kis kadam par. **Log** tumhare app ka black box hai. Par **bina dhaanche ke** likhe log **khichdi** hain ("kuch gadbad!"), aur **JSON structured log** **saaf register**: **kaun, kab, kitna, kis request me.** Aur **sab servers ke logs ek jagah** (centralized) taaki **dhoondhna** aasaan ho.`,
  points:[
    `**Log kyun:** production me tum **debugger nahi laga sakte.** **Logs** hi **saboot**: **kya hua**, **kab**, **kis user/request** par. **Bina logs** ke "kabhi-kabhi fail hota hai" ka jawab **andaza.** Achhe logs = **jaldi bug pakdna.**`,
    `**console.log ki seema:** **bina level**, **bina samay**, **bina dhaancha**, **badi mashin ke liye bekaar** (grep se hi). **Production me** ek **logging library**: **pino** (tez, JSON), **winston** (zyada features). **pino** Node me bahut pasand (**verify karo** aaj ka haal).`,
    `**Log levels:** **debug** (vistaar se, dev me), **info** (aam ghatna: "order bana"), **warn** (**ajeeb par chal raha**: "query dheemi"), **error** (**kaam fail hua**), **fatal** (**app girne wali**). **Level set** karo: production me [[info]], **debug band** (**shor aur kharcha kam**). Asli test: [[debug]] line **info level par nahi dikhi**; [[LOG_LEVEL=debug]] par **saari 5** dikhi.`,
    `**Structured (JSON) logs:** har line **ek JSON object**: [[{"level":30,"time":"...","service":"api","userId":42,"route":"/orders","msg":"order bana"}]]. **Fayda:** tool **seedha fields par filter** kar sake (**userId=42**, **level=error**), **aggregate** (kitne error/minute). **Seedhi English line** me ye mushkil.`,
    `**Context aur request id:** har log me **kaun/kahan**: [[service]], [[env]], **[[reqId]]** (ek request ki **saari lines ek id** se jud). **Child logger** ([[logger.child({ reqId })]]) se **har line me apne aap.** **Middleware** me har request ko id do ([[X-Request-Id]]); **kai services** me **same id aage bhejo** (trace).`,
    `**Kya log karein / nahi:** **Karo:** request ka **method, path, status, samay (ms)**, **error ka stack**, **business ghatna**. **Mat karo:** **passwords, tokens, card number, Aadhaar/personal data (PII)**, **poora request body**. Pino ka **[[redact: ['password','req.headers.authorization']]]** sensitive field **[Redacted]** kar deta (asli test me [[password: "[Redacted]"]]).`,
    `**Errors aur stack:** error object **seedha pass** karo ([[{ err }]]); library **message + stack** JSON me daalti. **Sirf [[err.message]]** log karna **stack kho** deta. **Ek error ek hi jagah log** (upar-neeche **dohra** mat). **Async error** [[unhandledRejection]] bhi pakdo, log karo.`,
    `**Centralized logging:** **kai servers/containers** me logs **bikhre** to **dhoondhna mushkil**, aur **container hata = log gaya.** Isliye **ek jagah bhejo**: **Papertrail, Datadog, Grafana Loki, ELK/OpenSearch, CloudWatch Logs.** App **stdout par JSON** likhe ([[12-factor]]); **agent/platform** use utha kar bhejta. **Retention** (kitne din) aur **kharcha** tay karo (**verify karo** daam).`,
    `**Galtiyan:** (1) **console.log sab kuch.** (2) **Secrets/PII log.** (3) **Production me debug level.** (4) **Request id nahi.** (5) **Log file container me** (hata to gaya). (6) **Sirf message, stack nahi.** (7) **Alert nahi** (log hai par koi dekhta nahi). (8) **Bahut shor** (asli error chhup jaaye).`
  ],
  code:{demo:false, src:`// log1.js   (npm i pino ; asli me chalaya, pino 10)
const pino = require('pino');
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', 'password'],      // secrets chhupao
  base: { service: 'api' },
  timestamp: pino.stdTimeFunctions.isoTime,
});

logger.debug('ye info level par nahi dikhega');
logger.info({ userId: 42, route: '/orders' }, 'order bana');
logger.warn({ ms: 1800 }, 'dheema query');
logger.error({ err: new Error('db gira') }, 'request fail');

const reqLog = logger.child({ reqId: 'r-123' });           // har line me reqId
reqLog.info({ password: 'secret123', status: 201 }, 'signup');

// Natija (har line ek JSON):
// {"level":30,"time":"...","service":"api","userId":42,"route":"/orders","msg":"order bana"}
// {"level":40,"time":"...","service":"api","ms":1800,"msg":"dheema query"}
// {"level":50,...,"err":{"type":"Error","message":"db gira","stack":"..."},"msg":"request fail"}
// {"level":30,...,"reqId":"r-123","password":"[Redacted]","status":201,"msg":"signup"}
// LOG_LEVEL=debug node log1.js -> 5 lines (debug bhi)`, note:`Pino ke JSON logs, levels, child logger me reqId aur redact se password chhupa. Debug line info level par nahi dikhi. Library ka naya version verify karo.`},
  mistakes:[
    `**Passwords/tokens/personal data log karna.** Logs kai logon aur tools tak jaate, leak ka raasta; redact lagao aur sensitive cheez kabhi log mat karo.`,
    `**Request id ke bina logs.** Ek request ki lines jod nahi paate; har request ko id do aur child logger se har line me daalo.`],
  quiz:[
    {q:`Structured (JSON) logging ka fayda kya hai?`, a:`Har line **fields wala JSON**, to tools **seedha filter/aggregate** kar paate (userId, level, route). Seedhi English line me ye mushkil aur galti-bhara (regex).`},
    {q:`Log levels production me kaise rakhein?`, a:`**info** (ya warn) rakho, **debug band** (shor aur kharcha kam). Zaroorat par env se ([[LOG_LEVEL=debug]]) kuch der ke liye badlo. **error/fatal** par alert lagao.`}],
  recap:`Logs production ka black box. console.log ki jagah pino/winston: levels (debug/info/warn/error/fatal), structured JSON, context aur reqId (child logger). Sensitive data redact, error stack ke saath. App stdout par JSON, centralized logging (Papertrail, Datadog, Loki, CloudWatch) me bhejo. Alerts aur shor ka santulan.`,
  can:[`Pino se JSON logs, levels, reqId aur redact wala logger bana sakte ho.`, `Centralized logging kyun zaroori hai samjha sakte ho.`]},

{ i:11, slug:'environment-variables-env-secrets-never-hardcode', icon:'variable', title:'Environment variables — .env, platform secrets, never hardcode credentials',
  hook:`Dukaan ki **tijori ka code** tum **dukaan ki diwar par** nahi likhte; **jis ko zaroorat, usi ko batate.** Credentials (password, API key) **code me likhna** wahi diwar par code likhna hai: **jo bhi code dekhe** (git, dost, hacker) **sab paa le.** **Environment variables** me ye **code ke bahar** rehte, **har jagah (dev/prod) alag**, aur **git me nahi jaate.**`,
  points:[
    `**Hardcode kyun galat:** [[const key = 'sk_live_abc123']] **git me chala gaya** to **sab ke paas.** Bots **GitHub par secrets minutes me** dhoondh lete. **Alag environment** ke liye **code badalna** padta. **Rotate** (badalna) mushkil. **Kabhi nahi.**`,
    `**Environment variable kya hai:** **process ke maahaul ka naam=value.** Node me [[process.env.DATABASE_URL]]. Code **wahi**, **value bahar se.** **12-factor** ka niyam: **config env me.** Platform/OS/Docker/Compose sab [[-e]], [[environment:]] se dete.`,
    `**Hamesha string (jaal!):** [[process.env.PORT]] **string** hai: [[process.env.PORT + 1]] = [[40001]] (jod nahi!). [[Boolean(process.env.DEBUG)]] [[Boolean('false')]] = [[true]] (**'false' bhi sach!**). **Number/boolean ko khud badlo** ([[Number()]], [[=== 'true']]) ya **zod coerce** se (pichhle topic). **Gayab** variable [[undefined]]. (Sab asli me chalaya.)`,
    `**.env file (local):** [[KEY=value]] lines ki file, **sirf apne laptop par.** **Node 20+/22:** [[node --env-file=.env app.js]] (**bina dotenv**) ya **dotenv** library (**pehle dekha**). **Missing file** par error ([[not found]]). **Shell ka variable** file par **bhaari** padta (asli test me [[PORT=9999]] jeeta).`,
    `**.gitignore aur .env.example:** **[[.env]] ko [[.gitignore]] me**, kabhi commit nahi. **[[.env.example]]** (keys hain, **values nahi**) **commit karo**, taaki naya developer jaane kaun si keys chahiye. **Check script:** example ke keys **maujood hain?** (asli test: [[env gayab: STRIPE_KEY]], exit 1). **Startup par jaanch** (fail fast).`,
    `**Production me .env nahi:** **platform ke secrets** (Railway/Render/Vercel dashboard, **GitHub Secrets**, **AWS Secrets Manager/Parameter Store**), **Kubernetes Secrets**, **Docker secrets.** Ye **encrypted rakhte**, **access control** dete. **Server par .env file** rakhi to **permission sakht** ([[chmod 600]]) aur **backup me na jaaye.**`,
    `**Docker aur images:** **secret image me nahi** ([[ENV TOKEN=...]], [[COPY .env]] **nahi**): **image history me** dikhta. **Runtime par do**: [[docker run -e]] ya [[--env-file]], compose ka [[env_file]], ya **platform secrets.** [[.dockerignore]] me [[.env]]. **Build-time secret** ke liye [[--mount=type=secret]] (**verify karo**).`,
    `**Browser/frontend ka jaal:** **frontend ke env variables browser me chale jaate** ([[VITE_*]], [[NEXT_PUBLIC_*]]). **Wahan secret mat rakho**: wo **public** hain. **Secret sirf backend/server** par; frontend **backend se** maange. **Aur:** secret **logs/error me chhapna nahi**, **URL me nahi** ([[?token=...]] logs me aata).`,
    `**Leak hone par:** **turant rotate/revoke** (nayi key, purani band), **phir** git history saaf, aur **check** ki kisi ne use to nahi kiya. **GitHub secret scanning/push protection** chalu karo (**verify karo**). **Pre-commit hook** (gitleaks jaisa) se **commit se pehle** pakdo. **Galtiyan:** hardcode; .env commit; frontend me secret; example nahi; sab env ek key; string ko number samajhna; image me secret.`
  ],
  code:{demo:false, src:`// check-env.js : .env.example ke saare keys maujood hain? (startup/CI par)
const fs = require('fs');
const keys = fs.readFileSync('.env.example', 'utf8')
  .split('\\n').filter((l) => l && !l.startsWith('#')).map((l) => l.split('=')[0].trim());
const missing = keys.filter((k) => !process.env[k]);
if (missing.length) { console.error('env gayab:', missing.join(', ')); process.exit(1); }
console.log('env theek:', keys.length, 'keys');

// .env.example (commit karo, values nahi):
//   DATABASE_URL=
//   JWT_SECRET=
//   STRIPE_KEY=
//
// node --env-file=.env check-env.js   (STRIPE_KEY .env me nahi)
//   -> env gayab: STRIPE_KEY      (exit 1)

// String ka jaal (asli me chalaya):
//   process.env.PORT = '4000'
//   typeof process.env.PORT      -> 'string'
//   process.env.PORT + 1         -> '40001'     (jod nahi, jodna!)
//   Number(process.env.PORT) + 1 -> 4001
//   Boolean('false')             -> true        ('false' bhi sach!)
//   process.env.NOPE             -> undefined

// .gitignore:  .env   .env.*   !.env.example`, note:`Env hamesha string hota hai, Boolean('false') true. .env.example ke keys ki jaanch fail-fast. Asli me chalaya.`},
  mistakes:[
    `**Env value ko number ya boolean maan lena.** process.env.PORT + 1 string jodta aur Boolean('false') true hota; Number() ya zod coerce se badlo.`,
    `**Frontend ke env me secret rakhna.** VITE_/NEXT_PUBLIC_ wale variable browser me chale jaate; secret sirf backend par rakho.`],
  quiz:[
    {q:`Credentials code me hardcode kyun nahi karte?`, a:`Git me jaate hi **sab ke paas** (bots minutes me dhoondhte), **alag environment** ke liye code badalna padta, **rotate** mushkil. Env variables me code wahi, value bahar se.`},
    {q:`process.env ki values ke bare me kaun sa jaal hai?`, a:`Hamesha **string**: [[PORT + 1]] = [[40001]], aur [[Boolean('false')]] [[true]]. Number/boolean khud badlo ya zod coerce use karo; gayab variable [[undefined]].`}],
  recap:`Credentials kabhi hardcode nahi: env variables me (12-factor). process.env hamesha string (Number(), Boolean ka jaal). .env sirf local (.gitignore me), .env.example commit, node --env-file ya dotenv. Production me platform secrets/secret manager. Image me secret nahi, frontend env public hai. Leak par turant rotate, secret scanning aur pre-commit hooks.`,
  can:[`Env variables se config aur secrets surakshit tarah se sambhal sakte ho (.env, .env.example, platform).`, `Env ke string wale jaal aur frontend env ke khatre samjha sakte ho.`]},

{ i:12, slug:'monitoring-sentry-datadog-uptime', icon:'eye', title:'Monitoring — Sentry (errors), Datadog/New Relic (APM), uptime monitoring',
  hook:`Hospital me **ICU monitor** mareez ki **nabz, BP, oxygen** lagataar dikhata aur **gadbad par alarm** bajata. **Tum 24 ghante screen nahi dekh sakte**, isliye **machine alarm** bajaye. App ka monitoring wahi: **error aaya (Sentry)**, **kahan dheema (APM)**, **site gir gayi (uptime)** aur **tumhare phone par alert**, **user ke shikayat karne se pehle.**`,
  points:[
    `**Monitoring kyun:** deploy ke baad **app gir** sakti, **dheemi** ho sakti, ya **chupchaap error** de sakti. **User batayega to der.** Monitoring **tumhe pehle** batati. **Teen sawal:** **Chal rahi hai?** (uptime), **Theek chal rahi?** (errors), **Kitni tez?** (performance).`,
    `**Error tracking — Sentry:** app me **SDK** lagti; **exception aate hi** (stack trace, user, request, release) Sentry par. **Same error ek group**, **kitni baar, kitne users**, **kis release se.** Alert Slack/email par. **Source maps** (frontend) se asli line. [[Sentry.init({ dsn, environment, release })]], [[captureException(err)]]. (Free tier; **verify karo**.)`,
    `**Sentry me dhyan:** [[beforeSend]] me **sensitive data hatao** (headers/authorization) aur **zaroorat ho to event band** karo. **[[release]]** set karo (**kaunse deploy me bug aaya** dikhe). **[[environment]]** (prod vs staging alag). **Sampling** ([[tracesSampleRate: 0.1]]) se kharcha kam. Asli test me **TypeError ka event ban gaya**, [[beforeSend]] se dekha.`,
    `**APM (Application Performance Monitoring):** **Datadog, New Relic, Elastic APM, Grafana (Tempo/Prometheus), OpenTelemetry.** Dikhata **kaunsi request/route dheemi**, **DB query kitni der**, **bahari API ka samay**, **CPU/memory.** **Trace** = **ek request ka poora safar** (kis step me kitna samay). **OpenTelemetry** = **vendor-neutral standard** (**verify karo** aaj ka haal).`,
    `**Metrics (naap):** **RED**: **R**ate (request/sec), **E**rrors (kitne %), **D**uration (kitni der, **p95/p99**). **Saturation:** CPU, memory, disk, DB connections. **Average se dhoka**: **p95/p99 (sabse dheeme 5%/1%)** dekho. **Dashboard** par ye chaar-paanch cheez, zyada nahi.`,
    `**Uptime monitoring:** bahar se **har minute tumhari URL ko ping** karta ([[/health]]) aur **gira to alert.** **UptimeRobot, Better Stack, Pingdom, Checkly** (**verify karo** free seema). **Alag jagah se** (app ke andar se nahi, wo to khud gir sakta). **/health** me **DB/Redis ki jaanch** bhi (**deep health**) par **halka** rakho.`,
    `**Alerts aur thakaan:** **alert wahi jo kaam ki cheez**: **site down**, **error rate badha**, **p95 dheema**, **disk bhara**, **certificate expire hone wala.** **Bahut alert** = **log ignore karne lagte (alert fatigue).** Har alert ke saath **kya karna hai (runbook)**; **raat ko jaagne laayak** hi **page**, baaki **subah dekhne wale** (email).`,
    `**Incident ki aadat:** gadbad hui to (1) **dhaaran (mitigate)**: rollback/restart. (2) **Pata lagao**: Sentry, logs, traces. (3) **Theek karo.** (4) **Blameless postmortem**: kya hua, kyun, **dobara na ho** kaise. **Status page** se users ko batao. **Galtiyan:** monitoring nahi; **sirf average**; **Sentry me secrets**; **alert fatigue**; **sirf andar se ping**; **release/environment tag nahi**; **alert ka jawab nahi** (kisi ki zimmedari nahi).`
  ],
  code:{demo:false, src:`// sentry1.js   (npm i @sentry/node ; asli me chalaya, bina asli DSN ke beforeSend se dekha)
const Sentry = require('@sentry/node');
Sentry.init({
  dsn: 'https://publickey@o0.ingest.sentry.io/0',          // asli DSN env se
  environment: 'production',
  release: 'api@1.4.2',                                    // kaunse deploy ka bug
  tracesSampleRate: 0.1,                                   // 10% requests ka trace
  beforeSend(event) {                                      // bhejne se pehle jaanch/saaf
    if (event.request?.headers) delete event.request.headers.authorization;
    console.log('event ban gaya:', event.exception.values[0].type, '-', event.exception.values[0].value);
    return null;                                           // demo: asli bheja nahi
  },
});
try { null.x; } catch (e) { Sentry.captureException(e); }
Sentry.flush(2000).then(() => console.log('flush done'));

// Natija:
// event ban gaya: TypeError - Cannot read properties of null (reading 'x')
// flush done
//
// Express me: error handler me Sentry.captureException(err) (ya Sentry ka express setup, docs verify karo)
// Uptime: bahar ka tool har minute GET https://api.example.com/health, gira to alert`, note:`Sentry ne exception pakda aur event banaya, beforeSend se authorization header hataya. Asli DSN aur SDK ke naye setup ke steps docs se verify karo.`},
  mistakes:[
    `**Sirf average response time dekhna.** Dheeme 5% users chhup jaate; p95/p99 dekho.`,
    `**Bahut saare alerts lagana.** Alert fatigue se log sab ignore karte; sirf kaam ke alerts rakho aur har ek ke saath runbook.`],
  quiz:[
    {q:`Sentry, APM aur uptime monitoring me kya fark hai?`, a:`**Sentry:** errors (exception, stack, kitne users). **APM:** performance (dheemi routes, DB query, traces). **Uptime:** bahar se ping, **site chal rahi hai ya nahi.** Teeno alag sawal ke jawab.`},
    {q:`p95/p99 average se behtar kyun?`, a:`Average me **dheeme users chhup** jaate. **p95/p99** sabse dheeme **5%/1%** requests ka samay dikhate, jahan asli takleef hoti.`}],
  recap:`Monitoring tumhe user se pehle batati: errors (Sentry: release, environment, beforeSend), performance (APM: Datadog, New Relic, OpenTelemetry, traces, RED metrics, p95/p99), uptime (bahar se /health ping). Kaam ke alerts, runbook, alert fatigue se bacho. Incident me rollback, jaanch, blameless postmortem.`,
  can:[`Sentry se errors pakadne ka setup aur sensitive data hatane ka tareeka bata sakte ho.`, `Errors, performance aur uptime monitoring ka farak aur sahi alert ki aadatein samjha sakte ho.`]},
];
