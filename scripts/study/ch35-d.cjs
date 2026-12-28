// Stage 2.5 · Chapter c2-5-3 · topics 12-15
module.exports = [
{ i:12, slug:'practice-add-pino-sentry-metrics-endpoint-express', icon:'wrench', title:'Practice: add pino, Sentry and a /metrics endpoint to your Express project',
  hook:`Ab **haath gande** karne ka waqt. Tumhare paas ek **Express project** hai (jaise pichhla blog API ya notes app). Aaj uski **aankhein, kaan aur nabz** lagani hain: **pino** (logs), **Sentry** (errors), **/metrics** (sankhyaein), aur **health checks.** **Ek ek kadam, har kadam par jaanch**, taaki kuch bhi "andha" na rahe.`,
  points:[
    `**Aaj ka lakshya:** ek Express 5 app me **(1)** structured logs (pino + request id), **(2)** Sentry se errors, **(3)** Prometheus [[/metrics]], **(4)** [[/health/live]] aur [[/health/ready]]. **Aakhir me:** ek [[/boom]] error **teeno jagah** dikhe: **log me, Sentry me, metric me.** (Asli me banaya aur chalaya: Express 5.3, pino 10.4, pino-http 11, prom-client 15.1, @sentry/node 11.9.)`,
    `**Kadam 1 — Install:** [[pnpm add pino pino-http prom-client @sentry/node]] aur dev me [[pino-pretty]]. **Dhyan:** [[pnpm add]] (ya npm) me **peer-dependency ka jhanjhat** aaye (OpenTelemetry jaise bade packages ke saath mujhe [[--legacy-peer-deps]] lagana pada); **tumhare chhote install me nahi aana chahiye.** **Env:** [[LOG_LEVEL]], [[SENTRY_DSN]], [[PORT]] ([[.env]] se, pichhla [[environment-variables-env-secrets-never-hardcode]]).`,
    `**Kadam 2 — Logger aur request id:** [[logger.js]] me [[pino({ level, redact, mixin })]], **AsyncLocalStorage** me [[reqId]], **middleware sabse pehle** (ID, phir logger). [[app.use(pinoHttp({ logger, genReqId, customLogLevel }))]]. **Jaanch:** [[curl -H 'x-request-id: abc-123' localhost:4100/hello/Asha -i]] -> **header wapas** aur **logs me [[reqId":"abc-123"]].** (Pichhle teen topics ka sar.)`,
    `**Kadam 3 — Secrets chhupao:** [[redact: { paths: ['req.headers.authorization','req.headers.cookie','password','*.password','user.email'] }]]. **Jaanch (asli me):** [[/login]] par [[{"password":"hunter2"}]] aur [[Authorization: Bearer SECRET]] bheja; **log me dono [[[REDACTED]]]**, [[user.id]] bacha. **Aur error message me secret nahi** (asli me [[secret123]] chhap gaya tha: **apne messages dekho**).`,
    `**Kadam 4 — Metrics:** [[Registry]], [[collectDefaultMetrics]], [[Counter http_requests_total]], [[Gauge http_requests_in_flight]], [[Histogram http_request_duration_seconds]], middleware ([[res.on('finish')]]), aur [[/metrics]] route. **Label me [[req.route?.path ?? 'unmatched']]** (raw URL nahi). **Jaanch:** [[curl localhost:4100/metrics | grep http_requests_total]] -> [[http_requests_total{method="GET",route="/hello/:name",status="200"} 1]], 404 par [[route="unmatched"]].`,
    `**Kadam 5 — Sentry:** [[Sentry.init({ dsn, release, environment, beforeSend })]] **app ki sabse pehli line** (doosre imports se pehle; ESM me [[--import ./instrument.mjs]] ka tareeka, **verify karo**), **routes ke baad** [[Sentry.setupExpressErrorHandler(app)]], phir **apna final error handler** ([[req.log.error({ err })]] + [[res.status(500).json({ error: 'internal', requestId })]]). **Bina DSN ke** ([[SENTRY_DSN]] khaali) SDK **chup**, local me theek.`,
    `**Kadam 6 — Health:** [[/health/live]] (saada), [[/health/ready]] (warm-up + DB ping + [[shuttingDown]]), [[SIGTERM]] handler. **Jaanch (asli me):** chalu hone ke turant baad **503**, 300ms baad **200**; [[kill -TERM]] par chalti request poori hui aur process gaya. **Health aur metrics routes ke logs band** ([[autoLogging.ignore]]) taaki shor na ho.`,
    `**Kadam 7 — Teeno ek saath jaanch:** [[curl localhost:4100/boom]]. **(a) Log:** [[level 50]], [[reqId]], [[err.message]], [[stack]]. **(b) Metric:** [[http_requests_total{route="/boom",status="500"}]] +1. **(c) Sentry:** event me wahi error + [[release]] (asli me nakli transport se pakda). **Teeno me ek hi ghatna**, aur **reqId** se **log <-> Sentry** jodo ([[Sentry.setTag('request_id', id)]]).`,
    `**Kadam 8 — Prometheus se scrape (chhota test):** [[prom.yml]] me [[static_configs targets: ['localhost:4100']]], [[./prometheus --config.file=prom.yml]], **UI** ([[:9090]]) me [[up]] = **1** aur [[sum(rate(http_requests_total[1m]))]]. **Asli me chalaya** (Prometheus 3.5): **12 req/s, error ratio 0.083.** **Agla topic me** isse **Grafana dashboard** banega.`,
    `**Aam galtiyan (jo mujhe mili aur jo tum karoge):** (1) **Sentry handler routes se pehle** ya final handler nahi (request atakna). (2) **Middleware ka kram** (ID logger se pehle). (3) **Label me raw URL.** (4) **/metrics aur /health par logs ka shor.** (5) **Redact path bhoolna.** (6) **Error message me secret.** (7) **Bina DSN ke crash** (SDK ko khaali DSN par chup rakho). (8) **pino-pretty production me.** (9) **[[/metrics]] public** (nginx/network se band karo).`
  ],
  code:{demo:false, src:`// app.mjs  (asli me chalaya: Express 5 + pino-http + prom-client; Sentry alag test me)
import express from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import client from 'prom-client';
import * as Sentry from '@sentry/node';
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

Sentry.init({ dsn: process.env.SENTRY_DSN, release: process.env.RELEASE, environment: process.env.NODE_ENV });  // DSN khaali = chup

const als = new AsyncLocalStorage();
const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: { paths: ['req.headers.authorization', 'req.headers.cookie', 'password', '*.password', 'user.email'], censor: '[REDACTED]' },
  mixin() { const s = als.getStore(); return s ? { reqId: s.reqId } : {}; },
});
const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });
const httpTotal = new client.Counter({ name: 'http_requests_total', help: 'Total', labelNames: ['method','route','status'], registers: [registry] });
const latency = new client.Histogram({ name: 'http_request_duration_seconds', help: 'Latency', labelNames: ['method','route','status'],
  buckets: [0.005,0.01,0.025,0.05,0.1,0.25,0.5,1], registers: [registry] });

const app = express();
app.use((req, res, next) => { const reqId = req.get('x-request-id') ?? randomUUID(); res.setHeader('x-request-id', reqId); als.run({ reqId }, next); });
app.use((req, res, next) => { const end = latency.startTimer();
  res.on('finish', () => { const l = { method: req.method, route: req.route?.path ?? 'unmatched', status: res.statusCode }; httpTotal.inc(l); end(l); }); next(); });
app.use(pinoHttp({ logger, genReqId: () => als.getStore()?.reqId, autoLogging: { ignore: (req) => req.url.startsWith('/health') || req.url === '/metrics' } }));

app.get('/health/live', (req, res) => res.json({ status: 'ok' }));
app.get('/metrics', async (req, res) => { res.set('Content-Type', registry.contentType); res.end(await registry.metrics()); });
app.get('/boom', () => { throw new Error('payment gateway timeout'); });        // secret nahi!

Sentry.setupExpressErrorHandler(app);                                          // routes ke BAAD
app.use((err, req, res, next) => { req.log.error({ err }, 'unhandled'); res.status(500).json({ error: 'internal', requestId: als.getStore()?.reqId }); });
app.listen(4100);

// curl /boom ->  log (level 50, reqId, stack)  +  metric http_requests_total{route="/boom",status="500"} 1  +  Sentry event`, note:`Teeno pillars ek hi app me. Ek /boom error log, metric aur Sentry me dikha. Health, redact aur graceful shutdown pichhle topics jaise jode.`},
  mistakes:[
    `**Middleware ka galat kram.** Request id logger se baad aaye to logs me reqId nahi aati aur metrics bina route ke chhootte; pehle id, phir metrics, phir logger, phir routes.`,
    `**/metrics aur /health ko public chhodna aur unke logs bharna.** Andar ki jaankari bahar jaati aur logs shor se bhar jaate; network/nginx se band karo aur autoLogging.ignore lagao.`],
  quiz:[
    {q:`Ek /boom error teeno pillars me kaise dikhega?`, a:`**Log:** level 50 + reqId + stack. **Metric:** [[http_requests_total{route="/boom",status="500"}]] +1 aur histogram me latency. **Sentry:** wahi exception release/user/breadcrumbs ke saath. reqId se jod sakte.`},
    {q:`Sentry setup me kram ka kya dhyan?`, a:`[[Sentry.init]] sabse pehle, **routes ke baad** [[setupExpressErrorHandler]], phir **apna final error handler** jo response de. Galat kram me errors nahi pakde ya request atak sakti.`}],
  recap:`Express me pino (redact, reqId, level), Sentry (init pehle, handler routes ke baad), prom-client (/metrics, route label), health endpoints + SIGTERM. Har kadam par curl se jaanch. /boom teeno jagah (log, metric, Sentry). Prometheus se scrape (up, rate). Galtiyan: kram, raw URL label, shor, redact, secret message.`,
  can:[`Ek Express app me logs, errors, metrics aur health checks sahi kram me laga sakte ho.`, `Ek error ko log, metric aur Sentry me jod kar dekh sakte ho.`]},

{ i:13, slug:'build-grafana-dashboard-request-rate-error-rate-p95', icon:'layout', title:'Build: a Grafana dashboard showing request rate, error rate and p95 latency for your API',
  hook:`Ab **dashboard banana** hai: **ek nazar me** batana ki API **kitni busy hai (rate)**, **kitni galat (errors)**, aur **kitni dheemi (p95).** Jaise **gaadi ka dashboard**: do second me samajh aaye. Ye wahi **RED** hai, **Grafana panels** me. Aur **jab kuch kharab ho to rang laal.**`,
  points:[
    `**Kya banana hai:** **ek dashboard "API overview"**: upar **3 Stat panels** (abhi req/s, abhi error %, abhi p95), neeche **3 Time series** (rate **route-wise**, error % **time ke saath**, p95 latency), aur **ek in-flight** gauge. **Variable** [[$route]]. **Data:** pichhle practice ki app + Prometheus.`,
    `**Seedhi baat (imaandari):** mere sandbox me **Grafana ka download block** tha, to **Grafana UI me dashboard maine chalaya nahi.** Jo **asli me chalaya:** **har panel ka PromQL query Prometheus par** (neeche natije). Dashboard **JSON/steps** Grafana ke docs ke hisaab se likhe; **import karke verify karo.**`,
    `**Setup (compose, verify karo):** **3 containers:** [[api]] (4100), [[prometheus]] (9090, [[prom.yml]] scrape [[api:4100]]), [[grafana]] (3000). Grafana me **data source Prometheus** ([[http://prometheus:9090]]). **Traffic banao** (bina traffic ke graph khaali): [[for i in $(seq 1 200); do curl -s localhost:4100/hello/a; done]], kuch [[/slow]] aur [[/boom]].`,
    `**Panel 1 — Request rate:** query [[sum by (route) (rate(http_requests_total[$__rate_interval]))]]; **Time series**, unit **req/s** ([[reqps]]), legend [[{{route}}]]. **Asli natija (Prometheus):** kul **12 req/s**; route-wise [[/hello/:name]] 5, [[/slow]] 5, [[/boom]] 1, [[/metrics]] 1. **Stat panel ke liye** [[sum(rate(http_requests_total[$__rate_interval]))]].`,
    `**Panel 2 — Error rate %:** [[100 * sum(rate(http_requests_total{status=~"5.."}[$__rate_interval])) / sum(rate(http_requests_total[$__rate_interval]))]]; unit **percent (0-100)**; **thresholds:** hara < 1, peela 1-5, **laal > 5.** **Asli natija:** ratio **0.083** = **8.3%** (laal!). **Zero traffic par** divide-by-zero se **NaN** aata: [[or vector(0)]] ya "**No data**" ka dhyan (**verify**).`,
    `**Panel 3 — p95 latency:** [[histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[$__rate_interval])))]]; unit **seconds**; threshold **> 0.3 s** laal (SLO se). **Asli natija:** **0.365 s** (laal). **p50 aur p99** bhi daalo ([[0.5]], [[0.99]]) ek hi graph me. **Yaad:** [[histogram_quantile]] **bucket-interpolation** hai, **buckets SLO ke paas** (pichhla topic).`,
    `**Panel 4-5:** **in-flight** ([[http_requests_in_flight]], gauge), **event loop lag** ([[nodejs_eventloop_lag_seconds]]) aur **memory** ([[process_resident_memory_bytes]]) = **USE ki jhalak** neeche. **Variable [[$route]]:** query [[label_values(http_requests_total, route)]]; panels me [[{route=~"$route"}]]. **Multi-select + All.**`,
    `**Dashboard as code:** **Dashboard -> Export JSON**, git me [[grafana/dashboards/api.json]], aur [[provisioning/dashboards/dash.yml]] ([[providers: [{ name: api, type: file, options: { path: /var/lib/grafana/dashboards } }]]]) se **apne aap load** (verify). **Fayda:** review, history, naye environment me ek command. **Annotation:** deploy par **release ka nishaan** (verify).`,
    `**Jaanch (dashboard sach bol raha hai?):** **/boom** ki zyada requests chalao -> **error % laal**, aur **alert rule** (pichhla topic) **firing** (asli me pending -> firing dekha). **/slow** zyada -> **p95 upar.** **Traffic band** -> rate 0. **Agar graph nahi hilta** to **query ya scrape galat** ([[up]] dekho, Prometheus **Targets** page). **Galtiyan:** (1) **Rate window galat** ([[$__rate_interval]]). (2) **Unit/threshold nahi.** (3) **Sirf average.** (4) **Variable bina "All".** (5) **Panels bahut.** (6) **Dashboard sirf UI me.** (7) **Zero traffic NaN.** (8) **Admin password default.**`
  ],
  code:{demo:false, src:`# Panel queries - ye PromQL asli Prometheus par chalaye gaye (natije saath me).
# Grafana me panel ke Query box me yahi daalo ($__rate_interval Grafana ka variable).

# 1) Request rate (Time series, unit reqps, legend {{route}})
sum by (route) (rate(http_requests_total[$__rate_interval]))
#    asli: kul 12 req/s;  /hello/:name 5,  /slow 5,  /boom 1,  /metrics 1

# 2) Error rate % (Stat/Time series, unit percent; hara <1, peela 1-5, laal >5)
100 * sum(rate(http_requests_total{status=~"5.."}[$__rate_interval])) / sum(rate(http_requests_total[$__rate_interval]))
#    asli: ratio 0.083  =>  8.3 %  (laal)

# 3) p95 latency (unit seconds; laal > 0.3)
histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[$__rate_interval])))
#    asli: 0.365 s  (laal)

# 4) Variable \$route:   label_values(http_requests_total, route)    ->  panels me {route=~"$route"}

# Provisioning (verify karo - Grafana yahan nahi chalaya)
# grafana/provisioning/dashboards/dash.yml
apiVersion: 1
providers:
  - { name: api, type: file, options: { path: /var/lib/grafana/dashboards } }`, note:`Dashboard ke teeno RED panels ke PromQL asli Prometheus par chale aur natije dikhe. Grafana UI aur provisioning yahan nahi chalaye, isliye import karke verify karo.`},
  mistakes:[
    `**Bina traffic ke dashboard ko "toota hua" samajhna.** Rate 0 aur error % NaN aata; pehle traffic banao aur Prometheus Targets me up dekho.`,
    `**Rate ki window apne aap na chhodna.** Bahut chhoti window noisy graph aur bahut badi dheemi pratikriya deti; $__rate_interval use karo.`],
  quiz:[
    {q:`API overview dashboard ke teen mukhya panels aur unki queries?`, a:`**Request rate:** [[sum by (route) (rate(http_requests_total[$__rate_interval]))]]. **Error %:** 5xx rate / total rate. **p95:** [[histogram_quantile(0.95, sum by (le) (rate(..._bucket[$__rate_interval])))]].`},
    {q:`Dashboard sach bol raha hai ye kaise jaanchein?`, a:`**/boom** chalao -> error % laal aur alert firing; **/slow** chalao -> p95 upar; traffic band -> rate 0. Na hile to **up** aur Targets page dekho.`}],
  recap:`API overview dashboard: rate (route-wise), error %, p95 (+ in-flight, event loop lag). PromQL asli Prometheus par chale (12 req/s, 8.3%, 0.365s). Variable $route, thresholds, units, $__rate_interval. Dashboard as code (JSON + provisioning, verify). Traffic banakar jaanch, galat/NaN case. Grafana UI yahan nahi chalaya.`,
  can:[`Prometheus data par RED ka Grafana dashboard design aur query kar sakte ho.`, `Dashboard ko code ki tarah rakhkar aur traffic se jaanch kar sakte ho.`]},

{ i:14, slug:'interview-api-returning-500s-production-investigate', icon:'help', title:'Interview: Your API is returning 500s in production — how do you investigate?',
  hook:`Interviewer: **"Raat 2 baje alert: API 500 de rahi hai. Kya karoge?"** Ye **rataa hua jawab nahi, tareeka** dekhta hai: **ghabraana nahi**, **pehle user ka dard kam**, **phir kaaran**, aur **jo seekha use dobara na hone dena.** **Tumhara kram** hi tumhari **maturity** dikhata.`,
  points:[
    `**Pehle ek line me kram:** "**Pehle batata hoon, phir naapta hoon (kitna, kab se, kahan), recent badlav dekhta hoon (deploy/config), agar user ko dard hai to turant mitigate (rollback), phir logs/traces se kaaran, aur ant me postmortem.**" **Pehle bachao, phir dhundho.**`,
    `**Step 1 — Jaano aur batao:** alert kaisa? **Alert acknowledge**, **severity**, **status page par "Investigating"**, team ko batao. **Chup mat raho.** **Kitna bada?** (sab users ya kuch?) Ye **mitigation ki tezi** tay karta.`,
    `**Step 2 — Metrics se scope (RED):** **error rate kab se badha?** ([[sum(rate(http_requests_total{status=~"5.."}[5m]))]]). **Kaun sa route?** ([[sum by (route)]]) — **ek route ya sab?** **Kaun sa status** (500 vs 502/503/504)? **Latency bhi badhi?** (timeouts?). **Dashboard par deploy annotation** dekho. Asli me **/boom** ka alag spike dikha tha: **ek route = chhota scope.**`,
    `**Step 3 — Kya badla (sabse aam kaaran):** **deploy**, **config/env**, **migration**, **traffic spike**, **dependency (DB, Redis, payment)**, **certificate expiry**, **disk bhara**, **third-party outage.** **Sentry me release** ke hisaab se "**naya issue kis release se?**" **Git log/CI** dekho. **90% incidents ek badlav se.**`,
    `**Step 4 — Mitigate (kaaran se pehle):** **recent deploy** hai to **rollback/feature flag band**; **traffic ka bojh** to scale/rate limit; **dependency down** to **fallback/circuit breaker/cache**. **Mukhya sawal: "user ka dard kaise kam ho?" "Kaaran kya?" baad me.** Phir **metrics wapas aaye** ye dekho.`,
    `**Step 5 — Kaaran logs/traces se:** **ek failing request ka reqId** (response me tha) -> **logs me us reqId ke saare** ([[reqId:"..."]]), **stack, [[err.message]]**; **Sentry issue** me stack + breadcrumbs + release; **trace** me **kaun sa downstream span fail/dheema** (asli me ek traceId do services me). **Jaisa asli /boom me:** error log + stack + reqId + metric ek saath.`,
    `**Step 6 — Dependency aur resource (USE):** **DB connection pool bhara?** **Event loop lag?** **Memory/CPU?** ([[nodejs_eventloop_lag_seconds]], pool wait). **Downstream health** (DB up?). **Readiness fail** ho raha? **Pod restart/OOM?** **Verify karo** apne infra ke commands ([[kubectl logs/describe]], [[pm2 logs]], [[docker logs]]).`,
    `**Step 7 — Fix, verify, communicate:** **fix** (ya rollback ke baad sahi fix), **canary/staging** par test, **metrics saaf**, **status page "Resolved"**, **hitdharakon ko update.** **Postmortem (blameless):** **timeline, asar (kitne users, kitni der, error budget kitna gaya), mool kaaran, kya achha/bura, action items** (alert, test, runbook). **Is baar jo chhoota use agli baar pakadne ka upay.**`,
    `**Mere jawab ka dhaancha (30-40 sec):** "Pehle **scope** (RED: kab, kaun sa route/status), phir **kya badla** (deploy/config/dependency), **turant mitigate** (rollback), phir **reqId se logs, Sentry, traces** se kaaran, **fix + status page**, aur **blameless postmortem + alert/test** jodna." **Galtiyan:** (1) **Seedha code me ghusna** bina scope. (2) **Mitigate se pehle kaaran** dhoondhna. (3) **Kisi ko batana nahi.** (4) **Rollback ka plan nahi.** (5) **Sirf logs** (metrics nahi). (6) **Postmortem me doshi dhoondhna.**`
  ],
  code:{demo:false, src:`// Zubani dhaancha: "bachao, scope, badlav, mitigate, kaaran, seekh"

// 1) Batao        : alert ack, severity, status page "Investigating", team ko sooch
// 2) Scope (RED)  : error rate kab se?  kaun sa route?  500 ya 502/503/504?  latency bhi?
//                   sum by (route) (rate(http_requests_total{status=~"5.."}[5m]))
// 3) Kya badla    : deploy? config/env? migration? dependency (DB/Redis)? cert? disk? traffic?
//                   Sentry: naya issue kis release se?
// 4) Mitigate     : rollback / feature flag off / scale / fallback   <- kaaran se pehle
// 5) Kaaran       : ek failing reqId -> logs (stack, err.message), Sentry (breadcrumbs), trace (kaun sa downstream)
// 6) USE          : DB pool, event loop lag, memory/CPU, restarts/OOM
// 7) Fix + verify : metrics saaf, status page "Resolved"
// 8) Postmortem   : blameless: timeline, asar, mool kaaran, action items (alert/test/runbook)

// Yaad ka sutra:  "Pehle bachao, phir dhundho, phir seekho."`, note:`Production 500 ka kram: batao, scope, kya badla, mitigate, kaaran, fix, postmortem. Pehle user ka dard, phir kaaran.`},
  mistakes:[
    `**Mitigate karne se pehle kaaran dhundhne me lag jaana.** User ka dard badhta rehta; recent deploy ho to pehle rollback ya feature flag band karo, phir kaaran.`,
    `**Seedha code me ghusna aur scope na dekhna.** Ek route ka mudda poori API ka lag sakta ya ulta; pehle metrics se kab, kahan, kitna dekho.`],
  quiz:[
    {q:`Production me 500s aaye to pehle 3 kadam?`, a:`**(1) Batao** (ack, status page). **(2) Scope** metrics se (kab se, kaun sa route/status, latency). **(3) Kya badla** (deploy/config/dependency); mitigate (rollback) kaaran se pehle.`},
    {q:`Ek failing request ka kaaran kaise dhundhoge?`, a:`Response ka **request id** -> **logs** (stack, err), **Sentry issue** (release, breadcrumbs), **trace** (kaun sa downstream span fail/dheema). Phir USE se DB pool/event loop dekho.`}],
  recap:`500s: batao (status page), scope RED se, kya badla (deploy/config/dependency), mitigate pehle (rollback/flag/scale), phir reqId se logs, Sentry, traces, USE se resources. Fix, verify, resolve. Blameless postmortem + action items. Sutra: pehle bachao, phir dhundho, phir seekho.`,
  can:[`Production 500 incident ka vyavasthit tareeka interview me bata sakte ho.`, `Metrics, logs, Sentry aur traces ko sahi kram me jod kar jaanch sakte ho.`]},

{ i:15, slug:'interview-logs-vs-metrics-vs-traces', icon:'help', title:'Interview: Logs vs metrics vs traces',
  hook:`Interviewer: **"Logs, metrics aur traces me kya farak? Kab kaun?"** Ye **observability ki buniyaad** ka sawal hai. Jawab **teen paribhashayein ratna nahi**, **kab kaun use hota aur teeno ek incident me kaise milte** ye dikhana hai. **Ek udaharan** sab samjha deta.`,
  points:[
    `**Ek line me:** "**Metrics batate hain *kuch galat hai* (kitna, trend, alert), traces batate hain *kahan* (kai services me kahan dheema/fail), logs batate hain *kyun* (us ghatna ka byora).** **Teeno ko ek request/trace id jodti hai.**"`,
    `**Metrics:** **sankhya + samay**, **sasta, tez, aggregate** (poore system ka haal). **Alert aur dashboard** ke liye. **Nuksan:** **kaaran nahi**, **high-cardinality se mehnga.** **Udaharan:** [[http_requests_total{status="500"}]], p95 latency. **Tools:** Prometheus/Grafana.`,
    `**Logs:** **ek ghatna ka byora (text/JSON)**, **sabse zyada detail** (stack, ids). **Debugging ka aakhri hathiyaar.** **Nuksan:** **bahut volume (mehnge)**, **dhundhna dheema**, **aggregate mushkil.** **Udaharan:** structured log {reqId, err, stack}. **Tools:** pino -> Loki/ELK/Datadog.`,
    `**Traces:** **ek request ka kai services me safar** (spans ka ped). **Dheemi/failing service** seedha dikhti. **Nuksan:** **setup bhaari**, **sampling** zaroori (mehnga), **propagation tootne par bekaar.** **Udaharan:** orders -> stock, ek traceId. **Tools:** OpenTelemetry -> Jaeger/Tempo/Datadog.`,
    `**Tulna ka jhatpat naksha:** **Sawal:** metrics = "**kitna/kab?**", traces = "**kahan?**", logs = "**kyun?**". **Volume:** metrics kam, traces beech (sampling), logs zyada. **Kharcha:** metrics sasta, logs/traces mehnge. **Use:** metrics = alert, traces = latency/dependency, logs = root cause.`,
    `**Ek incident me teeno (kahani):** "**Alert** (metrics): checkout ka error rate 8%. **Trace**: checkout -> payment service ka span dheema aur fail. **Log** (reqId se): payment service me **'gateway timeout'**, DB nahi. **Fix:** retry+timeout, **alert** aur **runbook** jode." **Asli sandbox:** /boom par log (reqId), metric (500 +1), Sentry event teeno me ek ghatna.`,
    `**Teeno ko jodna:** **request/trace id** log me, **traceId** span me, metrics me **exemplars** (verify) aur **Sentry me request id tag.** **Grafana** me **metrics se log/trace par ek click.** **Ek hi ID** teeno pillars ko ek kahani banati.`,
    `**Follow-up sawal:** "**Sirf logs kyun nahi?**" (trend/alert nahi, mehnga). "**Sirf metrics kyun nahi?**" (kaaran nahi). "**Cardinality kya?**" (labels ki values bahut = series dhher). "**Sampling kya?**" (sab trace nahi rakhte: head/tail). "**Observability vs monitoring?**" (anjaan sawal ke jawab vs tay cheezein dekhna). "**SLO?**" (user-anubhav ka lakshya, error budget).`,
    `**Anubhav ki line:** "Maine Express app me **pino (reqId, redact), prom-client (/metrics), Sentry** lagaya, **Prometheus se RED queries** chalayi aur **OpenTelemetry se do services ka ek trace** dekha; **/boom ek hi ghatna teeno me** dikhi." **Galtiyan (mat bolna):** "teeno ek hi cheez hain," "logs sab kuch kar sakte," ya **bina udaharan ke** paribhasha.`
  ],
  code:{demo:false, src:`// Zubani dhaancha (30 second)

// 1) Ek line: metrics = kuch galat hai (kitna)   traces = kahan   logs = kyun
// 2) Metrics : sankhya+samay, sasta, alert/dashboard.     Nuksan: kaaran nahi, cardinality
// 3) Logs    : ghatna ka byora, root cause.               Nuksan: volume/kharcha, dhundhna
// 4) Traces  : request ka kai-service safar.              Nuksan: setup, sampling, propagation
// 5) Kahani  : alert (error 8%) -> trace (payment dheema) -> log (gateway timeout, reqId) -> fix + alert
// 6) Jodna   : request/trace id log me, traceId span me, Sentry tag
// 7) Anubhav : pino + prom-client + Sentry + OTel; ek /boom teeno me

// Yaad ka sutra:  "Metric batata hai KUCH galat hai, trace batata hai KAHAN, log batata hai KYUN."`, note:`Teeno ka kaam, nuksan, ek incident ki kahani aur jodne wali id. Aakhir me ek sutra.`},
  mistakes:[
    `**Teeno ko ek hi cheez ya ek-doosre ka vikalp batana.** Teeno alag sawal ka jawab dete (kitna, kahan, kyun) aur milkar kaam karte; udaharan ke saath alag-alag rol batao.`,
    `**Bina udaharan ke sirf paribhasha ratna.** Interviewer ek asli incident ki kahani sunna chahta hai; alert se trace se log tak ka kram batao.`],
  quiz:[
    {q:`Logs, metrics aur traces ko ek vaakya me kaise samjhaoge?`, a:`**Metrics:** kuch galat hai (kitna/kab). **Traces:** kahan (kai services me). **Logs:** kyun (ghatna ka byora). Teeno ko request/trace id jodti hai.`},
    {q:`Ek incident me teeno ka kram?`, a:`**Metric alert** (error rate badha) -> **trace** (kaun si service dheemi/fail) -> **log** (reqId se asli kaaran) -> fix aur naya alert/runbook.`}],
  recap:`Metrics = kitna/trend/alert (sasta, cardinality ka dhyan), traces = kahan (OTel, sampling, propagation), logs = kyun (volume, root cause). Teeno ek incident me alert->trace->log. Request/trace id se jodna. Follow-ups: sirf logs/metrics kyun nahi, cardinality, sampling, observability vs monitoring, SLO. Sutra: kuch galat, kahan, kyun.`,
  can:[`Logs, metrics aur traces ka farak aur kab kaun, ek kahani ke saath bata sakte ho.`, `Teeno ko ek id se jodne ka tareeka samjha sakte ho.`]},
];
