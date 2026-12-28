// Stage 2.5 · Chapter c2-5-3 · topics 0-3
module.exports = [
{ i:0, slug:'logs-metrics-traces-three-pillars', icon:'activity', title:'Logs vs metrics vs traces — the three pillars',
  hook:`Marij ki **jaanch** teen tarah se: **diary (logs)** me likha "10 baje bukhaar aaya, 11 baje dawa di"; **chart (metrics)** par **bukhaar ka graph** ghante-ghante; aur **pura safar (traces)**: reception se lab, lab se doctor, kahan kitna samay laga. **Teeno alag sawal ka jawab** dete. **Observability** = in teeno se **bahar se dekh kar andar ki haalat** samajhna.`,
  points:[
    `**Observability kya hai:** system **kya kar raha hai aur kyun** ye **uske output (logs, metrics, traces) dekh kar** batana, **bina code badle** naye sawal puchh paana. **Monitoring** = pehle se tay cheezein dekhna ("CPU 90% to alert"). **Observability** = **anjaan sawal** ("sirf Pune ke Android users ko 500 kyun?") ke jawab dhundhna.`,
    `**Logs:** **ek ghatna ka byora**, samay ke saath. "[[14:02:11 order 991 payment fail: timeout]]". **Fayda:** **bahut detail**, **kaaran** batate. **Nuksan:** **bahut zyada** (mehnge), **dhundhna dheema**, **trend** dekhna mushkil. **Kab:** "**ye ek request me kya hua?**" Aage: **structured JSON logs.**`,
    `**Metrics:** **sankhyaein samay ke saath** (number + time). "[[http_requests_total = 18402]]", "[[p95 latency = 0.36 s]]". **Fayda:** **sasta**, **tez**, **trend aur alert** ke liye bahut achha. **Nuksan:** **kaaran nahi batate** (sirf "kitna"), **ek ghatna ka byora nahi.** **Kab:** "**ab sab theek hai? pichhle ghante se kya badla?**"`,
    `**Traces:** **ek request ka poora safar** kai services se: **spans** ka ped (kaun kise bulaya, kitna samay). **Fayda:** "**dheema kahan?**" seedha dikhta. **Nuksan:** **setup bhaari**, **sab request ka rakhna mehnga** (**sampling**). **Kab:** **microservices** me "**request kis service me atki?**" Asli test: **ek trace id** orders aur stock **dono services** me mila.`,
    `**Teeno saath kaise (flow):** **Metric** bataye "**error rate badh gaya**" (alert) -> **Trace** dikhaye "**stock service dheema hai**" -> **Log** batayega "**us request me DB timeout**." Yaani **metric = pata chala, trace = kahan, log = kyun.** **Teeno jodne wali cheez: request id / trace id.**`,
    `**Ek hi ghatna teeno me:** ek **500 error**: **log** me stack aur request id, **metric** me [[http_requests_total{status="500"}]] +1, **trace** me us span par error mark. **Asli me chalaya:** [[/boom]] par **log level 50 (error)**, **counter status=500 +1**, aur **histogram me latency.** Teeno ek hi galti ke **alag-alag nazariye.**`,
    `**Cardinality (zaroori jaal):** metrics me **labels** ([[route]], [[status]]) **kam values** wale rakho. **User id, URL ka poora path, request id** label banaoge to **time-series ka dhher** (har naya = naya series): **memory aur bill phat.** **Logs/traces** me ye ghus sakte. Asli me **route pattern** ([[/hello/:name]]) label banaya, raw URL nahi.`,
    `**Tools ka naksha:** **Logs:** pino/winston -> **Loki / ELK / CloudWatch / Datadog.** **Metrics:** prom-client -> **Prometheus -> Grafana.** **Traces:** **OpenTelemetry -> Jaeger / Tempo / Datadog.** **Errors:** **Sentry** (log + context ka khaas roop). **Ek hi vendor** (Datadog) sab de sakta, ya **open-source jod.** Pichhla [[monitoring-sentry-datadog-uptime]] aur [[logging-structured-json-levels-centralized]] buniyaad the.`,
    `**Galtiyan:** (1) **Sirf logs** (trend aur alert nahi). (2) **Sirf metrics** (kaaran nahi). (3) **Teeno ko jodne wali id nahi.** (4) **High-cardinality labels.** (5) **Sab kuch log** (kharcha, shor). (6) **Traces sab request ke** (mehnga; sampling). (7) **Alert sirf CPU par**, user ka dard nahi.`
  ],
  code:{demo:false, src:`// Ek hi 500 error teeno pillars me (asli me chalaya: Express 5 + pino + prom-client)

// LOG   (ek ghatna ka byora, reqId ke saath)
{"level":50,"reqId":"960de097-...","err":{"message":"db password galat: secret123","stack":"..."},"msg":"unhandled"}

// METRIC (sankhya, kam labels)
http_requests_total{method="GET",route="/boom",status="500"} 1
http_request_duration_seconds_bucket{le="0.005",route="/boom",status="500"} 1

// TRACE  (do services, ek traceId; asli me OpenTelemetry se)
orders  trace 92c38de4  GET /order              (parent: -)
orders  trace 92c38de4  GET (outgoing fetch)    (parent: handler)
stock   trace 92c38de4  GET /stock              (parent: orders ka outgoing span)

// Flow:  metric = PATA CHALA (error badha)  ->  trace = KAHAN  ->  log = KYUN`, note:`Ek hi ghatna teeno ne alag tarah se dikhayi. Jodne wali cheez request id/trace id.`},
  mistakes:[
    `**Sirf logs par nirbhar rehna.** Trend aur alert nahi milte aur logs bahut mehnge ho jaate; metrics se pata chalao, logs se kaaran dhundho.`,
    `**Metrics me user id ya poora URL label banana.** Time-series ka dhher ban jaata (high cardinality) aur Prometheus ya bill phat jaata; route pattern jaise kam values wale labels do.`],
  quiz:[
    {q:`Logs, metrics aur traces ka alag-alag kaam kya hai?`, a:`**Logs:** ek ghatna ka byora (kyun). **Metrics:** samay ke saath sankhya (kitna, trend, alert). **Traces:** ek request ka kai services me safar (kahan dheema). Teeno saath: metric pata, trace jagah, log kaaran.`},
    {q:`High cardinality kya hai aur kyun khatarnaak?`, a:`Metric ke **label ki values bahut zyada** (user id, raw URL): har naya combination **naya time-series**, memory/bill phat jaata. **Route pattern** jaise kam values wale labels rakho.`}],
  recap:`Observability = output se andar ki haalat samajhna. Logs (ghatna ka byora), metrics (sankhya, trend, alert, sasta), traces (kai services ka safar). Flow: metric -> trace -> log, jodne wali request/trace id. Cardinality ka dhyan. Tools: pino->Loki/ELK, prom-client->Prometheus->Grafana, OpenTelemetry->Jaeger/Tempo, Sentry.`,
  can:[`Logs, metrics aur traces ka farak aur kab kaun use karna hai samjha sakte ho.`, `Ek incident me teeno ko kram se kaise jodte hain bata sakte ho.`]},

{ i:1, slug:'structured-logging-pino-winston-levels-json', icon:'scroll', title:'Structured logging with pino or winston — levels and JSON format',
  hook:`Dukaan ka **hisaab ka register**: agar har entry **apni marzi ke vakya** me ho ("aaj kuch bika shayad") to **kuch dhundhna** mushkil. Agar har entry me **tay column** (tarikh, item, rakam) ho to **sort aur filter** turant. **Structured logging** = log ko **text nahi, data** banana: **JSON ke fields**, taaki **machine dhundh sake.**`,
  points:[
    `**Unstructured vs structured:** **Unstructured:** [[console.log('user 7 ne order 991 diya')]] — **insaan padhe**, machine ko regex lagana. **Structured:** [[{"level":30,"msg":"order diya","userId":7,"orderId":991}]] — **har cheez ek field**: "**userId=7 ke sab logs**" ek query. Asli me pino ne yahi JSON diya.`,
    `**pino kya hai:** Node ka **tez, JSON-first** logger. [[pino()]] banao, [[logger.info({ orderId: 991 }, 'order diya')]]. **Pehle object (fields), phir message.** Asli me **pino 10.4**: har line [[{"level":30,"time":...,"pid":...,"hostname":...,"msg":...}]]. **Kam overhead** (async, bina bhaari formatting); isliye production me pasand.`,
    `**winston kya hai:** **zyada flexible** (kai transports: file, console, HTTP), [[winston.createLogger({ format: combine(timestamp(), errors({stack:true}), json()), transports: [...] })]]. Asli me chalaya: [[{"level":"info","message":"server chalu","port":3000,"service":"api","timestamp":...}]]. **Dhyan:** [[log.error('fail', new Error('boom'))]] ne message **"fail boom"** jod diya; **error ko alag field me** rakhne ke liye [[format.errors]] aur sahi tareeka chuno (**verify karo**).`,
    `**pino vs winston:** **pino** = **tez, saada, JSON, ecosystem (pino-http, pino-pretty)**; **winston** = **zyada configurable, purana, transports bahut**. **Naya Node API:** aam taur par **pino**. **Console.log** chhoti script ke liye; **server me nahi.** (Pichhla [[logging-structured-json-levels-centralized]].)`,
    `**Log levels:** pino ke asli numbers (asli me chhapa): [[trace 10, debug 20, info 30, warn 40, error 50, fatal 60]]. **info** = normal ghatna, **warn** = galat par sambhal liya (retry, deprecated), **error** = request fail, **fatal** = process ab nahi chalega. **Level set karo** ([[level: 'warn']]): **asli me** [[info]] chhupa aur sirf [[warn]] dikha.`,
    `**Production me kaun sa level:** **info** (ya **warn** bahut shor ho to). **debug/trace sirf jab zaroori** (env se: [[LOG_LEVEL=debug]]), **kharcha aur shor** ki wajah se. **Development me** [[pino-pretty]] ([[node app | pino-pretty]]) se **rangeen aur padhne laayak**; **production me raw JSON** (machine ke liye).`,
    `**Child logger aur context:** [[logger.child({ module: 'payments' })]]: **har log me** [[module]] field. **Request ke liye** [[req.log]] (pino-http) jisme **request id** pehle se. **AsyncLocalStorage + [[mixin()]]** se **bina har jagah logger paas kiye** reqId jaata (asli me chalaya: har log me [[reqId]]). Agla topic isi par.`,
    `**Error ko sahi log karo:** [[logger.error({ err }, 'unhandled')]] (pino ka **err serializer** message aur stack alag fields me). [[logger.error(err.message)]] se **stack kho** jaata. **Ek error ek hi baar** log (har layer par nahi, **duplicate shor**). **Expected 4xx** ko **error nahi, warn/info** (pino-http me [[customLogLevel]]: asli me 500 -> error, 404 -> warn).`,
    `**Galtiyan:** (1) **console.log** server me. (2) **String jodna** ([["user " + id]] jaisa) fields ki jagah. (3) **Har request par debug level.** (4) **Error ka sirf message** log (stack nahi). (5) **Har layer par wahi error dobara log.** (6) **Production me pino-pretty.** (7) **Sab 4xx ko error level.** (8) **Log file par koi rotation nahi** (disk bhare; ya stdout par chhodo, platform sambhale).`
  ],
  code:{demo:false, src:`// asli me chalaya: pino 10.4, pino-http 11, winston
import pino from 'pino';
import pinoHttp from 'pino-http';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'info' });
logger.info({ orderId: 991, userId: 7 }, 'order diya');
// {"level":30,"time":1792920412095,"pid":311,"hostname":"vm","orderId":991,"userId":7,"msg":"order diya"}

logger.error({ err: new Error('db timeout') }, 'unhandled');     // err serializer: message + stack alag fields
const pay = logger.child({ module: 'payments' });                // har log me module

// pino-http: 500 -> error, 4xx -> warn, baaki info   (asli me dekha: /boom=50, /nahi-hai=40)
app.use(pinoHttp({ logger,
  customLogLevel: (req, res, err) => res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info' }));

// levels: pino.levels.values -> { trace: 10, debug: 20, info: 30, warn: 40, error: 50, fatal: 60 }
// level:'warn' par info chhup gaya, warn dikha (asli me)

// winston (asli me): {"level":"info","message":"server chalu","port":3000,"service":"api","timestamp":"..."}
// dev me:  node app.js | pino-pretty        prod me: raw JSON`, note:`Fields ke saath JSON log. Levels ke numbers, child logger, aur status ke hisaab se level. winston me error ka message jud jaata, dhyan rakho.`},
  mistakes:[
    `**Log me string jodna aur fields na dena.** "user 7 order 991" jaisa text dhundhna mushkil; object me userId, orderId do taaki query ho sake.`,
    `**Error ka sirf message log karna.** Stack kho jaata aur debug mushkil; {err} pass karo taaki serializer stack aur message alag fields me rakhe.`],
  quiz:[
    {q:`Structured logging kyun?`, a:`Log ko **JSON fields** banane se **machine filter/search** kar sake ("userId=7 ke sab logs"). Text me regex ka jhanjhat. pino har line JSON deta.`},
    {q:`Production me kaun sa log level aur kyun?`, a:`Aam taur par **info** (warn bhi). **debug/trace** sirf zaroorat par (env se) kyunki **shor aur kharcha** badhta. Dev me pino-pretty, production me raw JSON.`}],
  recap:`Structured log = JSON fields. pino (tez, JSON, pino-http, child, err serializer) vs winston (flexible, transports). Levels: trace10 debug20 info30 warn40 error50 fatal60; production me info. Dev me pino-pretty. Error {err} se, ek baar log, 4xx warn. mixin/ALS se context, child logger se module.`,
  can:[`pino se structured logs, levels aur child logger laga sakte ho.`, `Error ko sahi tarah (stack ke saath, ek baar) log kar sakte ho.`]},

{ i:2, slug:'correlation-request-ids-across-services', icon:'link', title:'Correlation and request IDs across services',
  hook:`Courier ka **tracking number**: parcel **kai shehron aur gaadiyon** se guzarta, par **ek number** se poora safar. Request ID wahi: ek user request ka **ek pehchaan-patra**, jo **har log, har service** me chipka rehta. Bina uske **hazaar logs me ek request** dhundhna **bhoosa me sui.**`,
  points:[
    `**Samasya:** ek user ka click -> **API gateway -> orders service -> payment service -> DB.** Har jagah **apne logs.** "Order 991 fail kyun?" **Kaun se logs us request ke hain?** **Hazaaron requests ek saath** chal rahi hoti, logs **mile-jule.** Hal: **har request ko ek ID**, **sab logs me wahi ID.**`,
    `**Request ID (x-request-id):** request aate hi **ID** lo: **client/gateway ne bheji ho ([[x-request-id]] header) to wahi**, nahi to **naya banao** ([[crypto.randomUUID()]]). **Response header me wapas do** ([[res.setHeader('x-request-id', id)]]) taaki **user/support ko dikhe.** Asli test: header [[abc-123]] bheja to **wahi wapas aaya aur logs me bhi.**`,
    `**Har log me kaise aaye (AsyncLocalStorage):** Node ka [[AsyncLocalStorage]] **request ke poore async chain** me ek "bag" rakhta. Middleware me [[als.run({ reqId }, next)]]; logger ke [[mixin()]] me [[als.getStore()?.reqId]]. **Fayda:** **koi bhi function** ([[logger.info]] kahin se) **bina reqId paas kiye** sahi ID ke saath log. Asli me **har log line me [[reqId]]** aaya, **/boom ke error log me bhi.**`,
    `**pino-http ka genReqId:** [[pinoHttp({ genReqId: (req) => als.getStore()?.reqId })]]: **request ka "completed" log** aur **req.log** bhi **wahi ID** (asli me [[req.id]] aur [[reqId]] mila-jula; **ek hi source rakho**, dohrav hata do). Express me **middleware ka kram** zaroori: **pehle ID middleware**, phir logger.`,
    `**Services ke beech (propagation):** jab tum **doosri service bulao**, **header me ID aage bhejo**: [[fetch(url, { headers: { 'x-request-id': reqId } })]]. Doosri service **wahi ID** padhti (upar ka logic). Isse **ek ID teen services ke logs** me. **Queue/background jobs** me bhi **job ke data me ID** (BullMQ: [[job.data.reqId]]).`,
    `**Correlation id vs trace id:** **Request ID** = **simple, haath ka**, logs ko jodne ke liye. **Trace id (W3C [[traceparent]] header)** = **OpenTelemetry ka standard**, **spans ke ped** ke saath. Asli me OTel ne **[[traceparent]] khud bheja**, **ek traceId** orders aur stock dono me. **Aage ka raasta:** trace id ko hi **log me bhi** daalo (ek hi ID).`,
    `**Trace id log me (OTel ke saath):** [[trace.getActiveSpan()?.spanContext().traceId]] ko pino ke [[mixin]] me jodo; phir **Grafana/Datadog me log se trace par ek click.** **Verify karo** apne tooling ke hisaab se. **Seekh:** ID **ek hi** ho to teeno pillars (logs, metrics exemplars, traces) jud jaate.`,
    `**Client tak ID:** error response me bhi ID do: [[{ "error": "internal", "requestId": "abc-123" }]]. **User support ko ye ID bataye** to **seedha log dhundh** sakte ho. **Dhyan:** ID me **koi personal info nahi** (random UUID). **Client ke bheje ID par bharosa** kuch had tak ([[length]] seema aur **sirf [[a-zA-Z0-9-]]**, **log injection** se bachne ke liye).`,
    `**Galtiyan:** (1) **ID har log me nahi** (kuch jagah logger bina context). (2) **Doosri service ko ID aage nahi bheji.** (3) **Naya ID har service me** (chain tooti). (4) **Client ka ID bina jaanch** (lamba/ganda text, log injection). (5) **ID response me nahi** (support ko nahi milti). (6) **Background job me ID gum.** (7) **AsyncLocalStorage ko galat jagah** (run ke bahar). (8) **ID me user ka email/id.**`
  ],
  code:{demo:false, src:`// asli me chalaya (Express 5 + pino-http + AsyncLocalStorage)
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
const als = new AsyncLocalStorage();

const logger = pino({ mixin() { const s = als.getStore(); return s ? { reqId: s.reqId } : {}; } });

app.use((req, res, next) => {
  const incoming = req.get('x-request-id');
  const reqId = /^[A-Za-z0-9-]{1,64}$/.test(incoming ?? '') ? incoming : randomUUID();   // log injection se bacho
  res.setHeader('x-request-id', reqId);                        // client ko wapas
  als.run({ reqId }, next);
});
app.use(pinoHttp({ logger, genReqId: () => als.getStore()?.reqId }));

// doosri service bulao to ID aage bhejo
await fetch('http://stock/stock', { headers: { 'x-request-id': als.getStore().reqId } });

// Natija (asli me):  curl -H 'x-request-id: abc-123' /hello/Asha
//   response header: x-request-id: abc-123
//   log: {"reqId":"abc-123","name":"Asha","msg":"hello bulaya"}  aur "completed" log me bhi abc-123
// OpenTelemetry ne traceparent khud bheja: orders aur stock me ek hi traceId (92c38de4...)`, note:`ID aate hi lo ya banao, response me wapas do, AsyncLocalStorage se har log me jodo, aur doosri service ko aage bhejo.`},
  mistakes:[
    `**Doosri service ko request id aage na bhejna.** Chain tooti, har service ka alag ID ban jaata aur ek request ke logs jod nahi paate; header me aage do.`,
    `**Client ka bheja ID bina jaanch ke log me daalna.** Lamba ya ganda text log injection kar sakta; length aur allowed characters jaanch kar ya naya ID banao.`],
  quiz:[
    {q:`AsyncLocalStorage se request id ka kya fayda?`, a:`Request ke poore async chain me ek "bag"; logger ka **mixin** wahan se reqId padhta. Isliye **kahin se bhi log karo, bina reqId paas kiye** sahi ID aati. Asli me har log line me [[reqId]] aaya.`},
    {q:`Request id aur trace id me farak?`, a:`**Request ID:** simple, logs jodne ke liye. **Trace ID (traceparent):** OpenTelemetry ka standard, spans ke ped ke saath. Aage dono ko **ek hi** karke log me trace id daalna behtar.`}],
  recap:`Request ID har request ki pehchaan: aaye to lo ya randomUUID, response header me wapas, AsyncLocalStorage + mixin se har log me. Doosri service/queue ko aage bhejo. W3C traceparent trace id deta (asli me ek traceId do services me). Log me trace id jodo. Client ke ID ki jaanch, error response me ID.`,
  can:[`Express me request id middleware aur har log me reqId laga sakte ho.`, `Request id aage propagate karna aur trace id se jodna samjha sakte ho.`]},

{ i:3, slug:'what-to-log-never-log-secrets-passwords-pii', icon:'shield', title:'What to log and what never to log — secrets, passwords, PII',
  hook:`Dukaan ka **cctv aur register**: chori ki jaanch ke liye **kaun aaya, kab gaya** zaroor likho, par **tijori ka code register me mat likho!** Logs **bahut logon** (developer, vendor, tool) ko dikhte aur **mahino** rehte. Jo **log me gaya, wo leak ho sakta.** Kya likhna aur **kya kabhi nahi**, ye **suraksha ka seedha sawal.**`,
  points:[
    `**Kya log karna chahiye:** (1) **Request ka saar:** method, route, status, **samay (duration)**, request id. (2) **Mahatvapurn ghatnayein:** login safal/asafal, order bana, payment hua, **permission deny.** (3) **Errors:** message, stack, **context ids** (orderId). (4) **Process:** server chalu/band, config load ho gaya (**kya**, **secret nahi**). (5) **Bahari calls:** kis seva ko bulaya, kitna samay, safal/asafal.`,
    `**Kabhi mat log karo (secrets):** **password** (plain ya hash), **token** (JWT, API key, session id), **cookies**, **Authorization header**, **database connection string (password ke saath)**, **private keys**, **payment details** (poora card number, CVV). **Ek baar log me gaya to** **logs ko jaanne wale sabko mila.**`,
    `**PII (personal info) bhi sambhalke:** **email, phone, address, Aadhaar/PAN, IP**, naam, health/financial data. **Kanoon ka mudda:** India ka **DPDP Act 2023**, GDPR jaise. **Niyam:** **kam se kam** (data minimisation), **chhupa kar** (mask: [[a***@gmail.com]]), ya **ID se** ([[userId: 7]], email nahi), aur **retention** (kitne din rakhein). **Kanoon/niyam ke liye apne yahan ke waqeel/policy se verify karo.**`,
    `**Redaction (pino ka):** [[redact: { paths: ['req.headers.authorization', 'req.headers.cookie', 'password', '*.password', 'user.email'], censor: '[REDACTED]' }]]. **Asli test:** login log me [[password]], [[user.email]] aur [[authorization]] header **[REDACTED]** aaye; [[user.id: 7]] bacha. **Paths pehle se likhne padte** (jo likha nahi wo nahi chhupta!).`,
    `**Asli jhatka (error message me secret):** [[/boom]] me [[throw new Error('db password galat: secret123')]]; **log me [[err.message]] me [[secret123]] chhap gaya** (redact sirf **tay paths** chhupata). **Seekh:** **error messages me secret na daalo**, aur **connection error** jaise jagah (DB URL) par dhyan. **Redaction safety net hai, pehla upay nahi.**`,
    `**Allow-list vs deny-list:** **Deny-list** (ye fields chhupao) **chook sakti** (naya field aaya, bhool gaye). **Allow-list** (sirf ye fields log karo) **zyada surakshit**: request ka **method, url, status** hi (pino-http ke [[serializers]] me **sirf chuni hui fields**; header poora nahi). **Dono saath.**`,
    `**Request/response body mat log karo (default):** body me **password, card, personal data**. Zaroori ho to **chuni hui fields** aur **chhupa kar**, **sirf debug me**, **seema ke saath** (size). **Health check aur metrics** jaise **shor wale routes** ka log band (**[[autoLogging.ignore]]**).`,
    `**Logs ki suraksha:** **access control** (sab ko nahi), **encryption in transit/at rest**, **retention** (30-90 din; zaroorat se zyada nahi), **third-party tools** (Datadog/Sentry) ko bhejne se pehle **chhupana**. **Sentry ke [[beforeSend]]** me headers/cookies hatao (asli me [[authorization]] hataya aur nahi mila). **Verify karo** tool ke privacy settings.`,
    `**Galtiyan:** (1) **Poora request body log.** (2) **Authorization/cookie header** log. (3) **Error me secret** (connection string). (4) **Redact path bhoolna** (naya field). (5) **Email/phone plain** log. (6) **Logs bina retention** (hamesha). (7) **Debug level production me** (zyada data). (8) **Third-party ko bina chhupaye bhejna.** (9) **Log me user ka password "galat" dikhane ke liye** (jaise "password galat: hunter2").`
  ],
  code:{demo:false, src:`// asli me chalaya: pino redact
const logger = pino({
  redact: {
    paths: ['req.headers.authorization', 'req.headers.cookie', 'password', '*.password', 'user.email'],
    censor: '[REDACTED]',
  },
});

// login par:
req.log.info({ password: req.body.password, user: { email: 'a@b.c', id: 7 } }, 'login try');
// Natija (asli me):
//   password: "[REDACTED]"
//   user: { email: "[REDACTED]", id: 7 }            // id bacha, email nahi
//   req.headers.authorization: "[REDACTED]"

// LEKIN: redact sirf tay paths chhupata. Error message me secret chala gaya (asli me):
throw new Error('db password galat: secret123');
// log: err.message = "db password galat: secret123"   <- LEAK!   (message me secret mat daalo)

// Behtar: allow-list serializer (sirf chuni fields)
pinoHttp({ serializers: { req: (req) => ({ id: req.id, method: req.method, url: req.url }) } });`, note:`Redact se password, email, authorization chhupe, par error message me secret phir bhi chhap gaya. Redact safety net hai; asli upay secret ko log tak jaane hi na dena aur allow-list.`},
  mistakes:[
    `**Redaction ko akela upay samajhna.** Redact sirf likhe hue paths chhupata; naya field ya error message me secret chhap jaata, isliye secret log tak jaane hi mat do aur allow-list serializer lagao.`,
    `**Poora request body ya headers log karna.** Password, token aur personal data log me ja kar leak ho jaate; sirf chuni fields (method, url, status) log karo.`],
  quiz:[
    {q:`Logs me kya kabhi nahi jaana chahiye?`, a:`**Passwords, tokens/JWT/API keys, cookies, Authorization header, connection strings, private keys, card details.** Personal info (email, phone) bhi kam se kam, chhupa kar ya ID se.`},
    {q:`pino redact kya karta hai aur uski seema?`, a:`Tay **paths** ki value [[[REDACTED]]] kar deta (asli me password, email, authorization). **Seema:** **jo path likha nahi wo nahi chhupta**, aur **error message ke andar** ka secret nahi. Isliye allow-list bhi.`}],
  recap:`Log karo: request ka saar, mahatvapurn ghatnayein, errors+ids, bahari calls. Kabhi nahi: passwords, tokens, cookies, auth header, connection strings, keys, card. PII kam se kam/mask/ID, retention, DPDP/GDPR (verify). pino redact (paths) + allow-list serializers; error message me secret nahi (asli me leak mila). Body default me nahi. Logs ki access aur third-party ko chhupana.`,
  can:[`Tay kar sakte ho kya log karna hai aur kya kabhi nahi.`, `pino redact aur allow-list se logs me secrets aur PII roak sakte ho.`]},
];
