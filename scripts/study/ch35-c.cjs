// Stage 2.5 · Chapter c2-5-3 · topics 8-11
module.exports = [
{ i:8, slug:'distributed-tracing-opentelemetry-overview', icon:'branch', title:'Distributed tracing and OpenTelemetry overview',
  hook:`Courier ka parcel **Delhi se Pune** kai hubs se guzarta. **Dheema kahan?** Har hub par **scan hota hai (span)** aur sab scans **ek tracking id** se jude. **Distributed tracing** wahi: ek request **kai services** me ghoomti, har service **apna span** likhti, aur **ek trace id** sabko jodta. Dikhta hai **kahan kitna samay gaya.**`,
  points:[
    `**Trace aur span:** **Trace** = **ek request ka poora safar.** **Span** = us safar ka **ek kaam** (ek HTTP handler, ek DB query, ek outgoing call): naam, **start, duration**, **parent span**, attributes, status. **Spans ka ped:** root span (entry), bachche (andar ke kaam). Dheemi cheez **sabse lambe span** me dikhti.`,
    `**Context propagation:** service A, B ko bulaye to **trace context header** me bhejti: **W3C [[traceparent]]** ([[00-<traceId>-<spanId>-01]]). B use padh kar **apna span parent ke neeche** banati. **Isi se do services ke spans ek trace me jude.** Bina propagation ke **do alag trace.** (Pichhla [[correlation-request-ids-across-services]] ka standard roop.)`,
    `**OpenTelemetry (OTel) kya hai:** tracing (aur metrics, logs) ka **vendor-neutral open standard + SDKs.** **Fayda:** ek baar instrument karo, **data kisi bhi backend** (Jaeger, Tempo, Datadog, Honeycomb, Sentry) **par bhejo**, vendor me **lock nahi.** **Parts:** **API** (code me), **SDK** (kaam karne wala), **Exporter** (bhejne wala), **Collector** (beech ka sahayak, optional).`,
    `**Auto-instrumentation (asli me chalaya):** [[pnpm add @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node]]. [[otel.mjs]] me [[new NodeSDK({ serviceName, spanProcessors: [...], instrumentations: [getNodeAutoInstrumentations()] }); sdk.start()]]. **Chalao:** [[node --import ./otel.mjs app.mjs]] — **app ka code nahi badla**, **http, express, fetch (undici), DB drivers** ke spans **apne aap.** **ESM me** [[--import]] ka tareeka (**verify karo** apne version me).`,
    `**Asli test (do services, ek trace):** **orders** [[/order]] ne **stock** [[/stock]] ko [[fetch]] kiya. Console exporter me **ek hi traceId ([[92c38de4...]]) dono me.** **Spans:** orders me [[GET]] (server, root), [[request handler - /order]], outgoing [[GET]] (client) aur [[tcp.connect]]; **stock me** [[GET]] (server) **jiska parent orders ka outgoing span**, phir [[request handler - /stock]]. **Yaani propagation apne aap chala.**`,
    `**Backend aur exporter:** development me [[ConsoleSpanExporter]] (asli me). **Production:** **OTLP exporter** ([[@opentelemetry/exporter-trace-otlp-http]]) se **Collector/Jaeger/Tempo/Datadog** ko; env se [[OTEL_EXPORTER_OTLP_ENDPOINT]], [[OTEL_SERVICE_NAME]], [[OTEL_TRACES_SAMPLER]]. **Maine OTLP backend nahi chalaya**; **verify karo** apne backend ke docs. **Jaeger UI** me trace ka **waterfall** dikhta.`,
    `**Custom span (apne kaam ka):** [[tracer.startActiveSpan('charge-card', span => { ...; span.setAttribute('order.id', id); span.end(); })]] (**[[trace.getTracer('api')]]**). **Attributes** ([[order.id]], [[http.status_code]]) se **filter**. **Error:** [[span.recordException(err); span.setStatus({ code: SpanStatusCode.ERROR })]]. **Span ko hamesha [[end()]]** (try/finally).`,
    `**Sampling (kharcha):** **har request ka trace** rakhna **mehnga.** **Head sampling:** shuru me tay ([[10%]], [[TraceIdRatioBased]]). **Tail sampling:** **poora trace dekhkar** ("**error ya dheema** rakho") — **Collector** me. **Sampling ka faisla** parent se **sab services me wahi** (parent-based). **Asli me sab sample** hue (chhota test).`,
    `**Logs aur traces jodna:** log me [[traceId]] daalo ([[trace.getActiveSpan()?.spanContext().traceId]] ko pino ke [[mixin]] me). **Grafana/Datadog me log se trace par.** **Metrics me exemplars** (kuch backends me; **verify**). **Galtiyan:** (1) **Propagation toot** (header strip, queue me context nahi). (2) **Sab trace 100%** bade traffic par. (3) **Span end nahi** (leak). (4) **Attributes me secret/PII.** (5) **Auto-instrumentation import me der** (app ke modules ke **baad** load = spans nahi; [[--import]] se **pehle**). (6) **High-cardinality span names** (URL ka poora path naam). (7) **Collector bina**, har service seedha backend.`
  ],
  code:{demo:false, src:`// otel.mjs   (asli me chalaya: sdk-node + auto-instrumentations-node)
import { NodeSDK } from '@opentelemetry/sdk-node';
import { ConsoleSpanExporter, SimpleSpanProcessor } from '@opentelemetry/sdk-trace-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

new NodeSDK({
  serviceName: process.env.SVC,
  spanProcessors: [new SimpleSpanProcessor(new ConsoleSpanExporter())],       // prod me OTLP exporter
  instrumentations: [getNodeAutoInstrumentations({ '@opentelemetry/instrumentation-fs': { enabled: false } })],
}).start();

# chalao (app ka code nahi badla):
SVC=orders node --import ./otel.mjs svc.mjs      # /order  -> fetch -> stock /stock
SVC=stock  node --import ./otel.mjs svc.mjs

# Asli natija: curl localhost:4301/order
orders  trace 92c38de4  span 6ba68e  parent -       GET                          (server, root)
orders  trace 92c38de4  span 93459f  parent 6ba68e  request handler - /order
orders  trace 92c38de4  span af9e42  parent 93459f  GET                          (outgoing fetch)
stock   trace 92c38de4  span 72e4f9  parent af9e42  GET                          (server)   <- parent orders ka outgoing span
stock   trace 92c38de4  span 057329  parent 72e4f9  request handler - /stock
# ek hi traceId do services me: traceparent header khud gaya`, note:`Auto-instrumentation se bina code badle spans bane aur do services ek trace me jude. Production me OTLP exporter aur sampling lagao (yahan nahi chalaya).`},
  mistakes:[
    `**Trace context propagate na hona (header hatna, queue me context na bhejna).** Do services ke spans alag trace me bante aur safar tooti dikhti; traceparent header aage jaane do aur job data me context bhejo.`,
    `**Production me 100% traces rakhna.** Kharcha aur storage bahut badhta; head ya tail sampling lagao aur error ya dheemi requests zaroor rakho.`],
  quiz:[
    {q:`Trace, span aur traceparent kya hain?`, a:`**Trace** = ek request ka poora safar; **span** = us me ek kaam (handler, query, call) parent ke saath; **traceparent** = W3C header jo trace id/span id doosri service ko bhejta taaki spans ek trace me jude.`},
    {q:`OpenTelemetry ka fayda kya hai?`, a:`**Vendor-neutral standard + SDKs**: ek baar instrument karo, data Jaeger/Tempo/Datadog jaise kisi bhi backend par bhejo. Auto-instrumentation se bina code badle http/express/fetch ke spans. Asli me ek traceId do services me aaya.`}],
  recap:`Trace = request ka safar, span = ek kaam (parent/duration/attributes). traceparent se context propagation. OpenTelemetry = vendor-neutral SDK/exporter/collector. Auto-instrumentation (--import) se bina code badle spans (asli: ek traceId do services). Prod me OTLP exporter + sampling (head/tail). Custom spans, logs me traceId. Propagation aur PII ka dhyan.`,
  can:[`OpenTelemetry auto-instrumentation lagakar do services ka ek trace dekh sakte ho.`, `Trace, span, propagation aur sampling samjha sakte ho.`]},

{ i:9, slug:'health-checks-readiness-liveness-endpoints', icon:'heart', title:'Health checks, readiness and liveness endpoints',
  hook:`Hospital me **nurse har kuch der me** poochhti: "**jaag rahe ho? (liveness)**" aur ward me **bhejne se pehle** dekhti: "**ab tum naye marij ko le sakte ho? (readiness)**". Server bhi **do sawal** ka jawab de: **"main zinda hoon?"** (zinda nahi to **restart**) aur **"main kaam ke liye taiyar hoon?"** (taiyar nahi to **traffic mat bhejo**). **Dono alag**, mila diye to **bada gadbad.**`,
  points:[
    `**Health check kya hai:** ek chhota **endpoint** jise **load balancer, Docker, Kubernetes, uptime tool** **baar-baar bulate** ye jaanne ko ki **app theek hai.** **Jawab:** **200** (theek) ya **503** (nahi). **Tez aur halka** hona chahiye (**har kuch second** chalega).`,
    `**Liveness (zinda hai?):** "**process atka to nahi, deadlock to nahi?**" **Fail = container restart.** **Bahut saada**: [[res.json({ status: 'ok' })]]. **Dependency (DB, Redis) mat jaancho liveness me!** DB gira to **sab pods restart hote rahenge** (**cascading failure**), aur DB wapas aane par bhi **ghoomte rahenge.**`,
    `**Readiness (taiyar hai?):** "**abhi traffic le sakta hoon?**" **Fail = traffic band** (restart nahi). **Check:** **start ho gaya (warm-up khatam)**, **DB/Redis se jud gaya**, **migration ho gaya**, aur **band ho raha nahi.** Asli test: server chalu hone ke **300ms baad hi [[/health/ready]] 200** deta (pehle 503); [[ready = true]] baad me.`,
    `**Startup probe (Kubernetes):** **dheere start hone wali app** ke liye **pehle liveness fail na ho.** **Teeno probes:** [[startupProbe]], [[livenessProbe]], [[readinessProbe]]. **Verify karo** (K8s yahan nahi chalaya). **Docker:** [[HEALTHCHECK CMD curl -f http://localhost:3000/health/live || exit 1]] (pichhla [[dockerfile-from-workdir-copy-run-cmd]]).`,
    `**Readiness me dependency check (sambhal ke):** [[await db.query('SELECT 1')]] **timeout ke saath** ([[Promise.race]] ya [[AbortSignal.timeout(1000)]]); **chhota aur cache** (har probe par **bhaari query nahi**). **Zaroori dependencies hi** jaancho (jiske bina app **kaam nahi kar sakti**); **optional** (analytics) nahi. **Result me kaun fail hua** dikhao (**par secret/andar ki baat nahi**).`,
    `**Graceful shutdown ke saath (asli me chalaya):** **SIGTERM** par [[shuttingDown = true]] (readiness **503**), phir [[server.close()]]: **naye connections band, chalte request poore.** Asli test: [[/slow]] chal rahi thi, **SIGTERM** aaya, **request poori hui**, process **gaya**, aur naya connection **refused**. **Kubernetes me**: readiness fail hone par **load balancer traffic hata de**, tabhi **thoda ruk kar** ([[preStop sleep]]) band karo (**verify karo**). (Pichhla [[docker-commands-build-run-ps-logs-exec]] me SIGTERM/exit 137.)`,
    `**Endpoint ka design:** [[/health/live]], [[/health/ready]] (ya [[/livez]], [[/readyz]]). **Auth nahi** (probes bina login), par **sirf andar ke network se** (nginx se **bahar band**), **rate limit/logging se bahar** (shor: pino-http [[autoLogging.ignore]]; **metrics me alag route label**). **Response chhota**, **version/build info** theek ([[{ status, version }]]), **secrets nahi.**`,
    `**Health check se kya nahi hona:** **bhaari kaam** (poori table scan), **side effects** (likhna), **external seva par nirbhar** liveness. Aur **"/health sab theek" jhooth** na bole: **app atki ho par endpoint 200 de** (alag thread/port par chalta ho to). **Event loop** atka ho to endpoint bhi atkega (**yehi sahi**, restart ho).`,
    `**Galtiyan:** (1) **Liveness me DB check** (cascading restart). (2) **Readiness ek hi endpoint** liveness ke saath. (3) **Probe ka timeout/interval galat** (bahut tez = jhoothe restart). (4) **Bhaari health query.** (5) **Warm-up se pehle ready.** (6) **SIGTERM par readiness 503 nahi** (band hote server ko traffic). (7) **/health public aur andar ki jaankari** dikhaye. (8) **Health ke logs ka shor.** (9) **Sab dependency ko zaroori maan lena** (optional ke girne par pura app out).`
  ],
  code:{demo:false, src:`// asli me chalaya (Express 5)
let ready = false, shuttingDown = false;

app.get('/health/live',  (req, res) => res.json({ status: 'ok' }));                       // saada: dependency nahi
app.get('/health/ready', async (req, res) => {
  if (!ready || shuttingDown) return res.status(503).json({ status: 'not ready' });
  try {
    await Promise.race([db.query('SELECT 1'), new Promise((_, rej) => setTimeout(() => rej(new Error('db timeout')), 1000))]);
    res.json({ status: 'ready' });
  } catch { res.status(503).json({ status: 'db dikkat' }); }                            // andar ki baat nahi
});

const server = app.listen(4100, () => setTimeout(() => { ready = true; }, 300));       // warm-up ke baad ready

process.on('SIGTERM', () => {
  shuttingDown = true;                                    // readiness 503: naya traffic mat bhejo
  server.close(() => process.exit(0));                    // naye connection band, chalte request poore
});

// Asli natije: warm-up se pehle ready 503, 300ms baad 200;
//   SIGTERM par chalti /slow poori hui, process gaya, naya connection refused.
// Kubernetes:  livenessProbe -> /health/live,  readinessProbe -> /health/ready   (verify karo)
// Docker:      HEALTHCHECK CMD curl -f http://localhost:4100/health/live || exit 1`, note:`Liveness saada, readiness dependency aur warm-up ke saath. SIGTERM par readiness 503 aur server.close se graceful band. Kubernetes aur Docker wale hisse yahan nahi chalaye.`},
  mistakes:[
    `**Liveness endpoint me DB ya Redis check karna.** Dependency girne par saare pods baar-baar restart hote (cascading failure); liveness saada rakho, dependency readiness me jaancho.`,
    `**SIGTERM par readiness ko 503 na karna aur seedha band kar dena.** Load balancer band hote server ko traffic bhejta rehta aur requests toot jaati; pehle readiness fail, phir server.close.`],
  quiz:[
    {q:`Liveness aur readiness me farak?`, a:`**Liveness:** "zinda hai?" fail par **restart**, saada (dependency nahi). **Readiness:** "traffic le sakta hai?" fail par **traffic band** (restart nahi); warm-up, DB, shutdown dekhta.`},
    {q:`Graceful shutdown ka sahi kram?`, a:`**SIGTERM** par [[shuttingDown = true]] (readiness 503), phir [[server.close()]]: naye connection band, **chalte request poore**, phir exit. Asli me chalti /slow poori hui.`}],
  recap:`Health endpoints: /health/live (saada, restart ke liye) aur /health/ready (warm-up, zaroori dependencies timeout ke saath, shutting-down). Liveness me dependency nahi (cascade). Startup probe dheeme start ke liye. SIGTERM par readiness 503 + server.close (asli: chalti request poori). Andar ke network tak, shor/logs band, bhaari kaam nahi. K8s/Docker verify.`,
  can:[`Express me alag liveness aur readiness endpoints bana sakte ho.`, `SIGTERM par graceful shutdown readiness ke saath laga sakte ho.`]},

{ i:10, slug:'alerting-slis-slos-alert-fatigue-on-call', icon:'clock', title:'Alerting — SLIs, SLOs, alert fatigue, on-call basics',
  hook:`Ghar ka **dhuaan alarm**: **dhuaan par bajna** theek, par agar **har toast jalne par** bajne lage to **tum use band kar doge** (alert fatigue), aur **asli aag me** chup! Achha alert **tabhi** bajta jab **insaan ko turant kuch karna ho.** Aur **kitna kharab "theek" hai** ye pehle tay: **SLI, SLO, error budget.**`,
  points:[
    `**SLI (Service Level Indicator):** **ek naapi hui sankhya** jo **user ke anubhav** ka haal batati. **Udaharan:** "**safal requests ka %**" (availability), "**requests jo 300ms me poori**" (latency). **PromQL:** [[sum(rate(http_requests_total{status!~"5.."}[5m])) / sum(rate(http_requests_total[5m]))]]. **User ke dard se jura**, CPU se nahi. (**RED** se aaya.)`,
    `**SLO (Objective):** SLI ka **lakshya**: "**30 din me 99.9% requests safal.**" **100% mat rakho** (asambhav aur mehnga). **Team aur business milkar tay.** **SLA** = **grahak ko kiya vaada** (paise lautane tak), **SLO usse thoda kadak** (andar ka). **SLO = andar ka target, SLA = bahar ka kanooni vaada.**`,
    `**Error budget (kitna kharab chalega):** **100% - SLO.** **99.9% par 30 din me [[43.2 minute]]** ki galti ki chhoot ([[30*24*60*0.001]]). **99.95% par 21.6 min**, **99% par 7.2 ghante.** **Budget bacha** = **naye features/risk lo**; **khatam** = **naye release roko, stability par kaam.** **Ye engineering aur product ke beech nishpaksh niyam.**`,
    `**Alert kab bajna chahiye:** **insaan ko turant kuch karna ho** aur **user par asar** ho/hone wala ho. **Symptom-based** (user ko dard: **error rate, latency**) > **cause-based** (CPU 80%). **Cause** (disk bhar raha) tab alert jab **jaldi asar aane wala** ho. **Har alert par sawal:** "**ye raat 3 baje jagane laayak hai?**" Nahi to **ticket/dashboard.**`,
    `**Prometheus alert rule (asli me chalaya):** [[alert: HighErrorRate, expr: sum(rate(http_requests_total{status=~"5.."}[10s])) / sum(rate(http_requests_total[10s])) > 0.2, for: 3s, labels: { severity: page }, annotations: { summary: ... }]]. **States:** [[inactive]] -> [[pending]] ([[for]] ka intezaar) -> [[firing]]. **Asli me dekha:** t=2s **koi alert nahi**, t=4s **pending**, t=14s **firing.** **[[for]]** se **chhoti uchhal par nahi** bajta. (Test ke liye chhote numbers; **production me** [[for: 5m]], window [[5m]].)`,
    `**Ek asli jhatka:** pehli baar alert **dikha hi nahi** jabki error ratio **0.857** tha. **Wajah:** Prometheus ka [[evaluation_interval]] **default 1 minute** (rules har minute jaanche jaate). **Hal:** [[global: evaluation_interval: 2s]] (test me); **production me 15-60s theek**, par **jaano ki alert me itni der**. **Seekh:** **rule ka [[for]] + evaluation interval + scrape interval** milkar **alert ki deri.**`,
    `**Burn-rate alerts (behtar tareeka; verify karo):** **error budget kitni tezi se jal raha.** "**Budget 1 ghante me 2% jal gaya**" (**fast burn**, page) aur "**6 ghante me 5%**" (**slow burn**, ticket). **Do windows saath** (chhoti + badi) se **jhoothi uchhal** kam. Google SRE book ka tareeka; **Sloth/Pyrra** jaise tools SLO rules banate. **Maine ye chalaya nahi.**`,
    `**Alertmanager aur routing (verify karo):** Prometheus **alert banata**, **Alertmanager** use **group, dedupe, silence, route** karta (**severity=page -> PagerDuty/phone, ticket -> Slack/email**). **Groups** (ek outage par 50 alerts ek message). **Inhibit** (bada alert aaye to chhote chup). **Silence** (planned maintenance).`,
    `**Alert fatigue:** **bahut alerts, zyadatar shor** -> log **ignore** karte -> **asli aag chhoot.** **Hal:** (1) **sirf actionable** alerts. (2) **Page vs ticket** alag. (3) **Roz/saptaah alert review**: jo bina kaam ke tha **hatao ya theek karo.** (4) **Group/dedupe.** (5) **Runbook link** har alert me. **Metric:** "**kitne pages jo bekaar the**".`,
    `**On-call basics:** **rota** (kaun kab jawabdeh), **escalation** (na uthaye to agla), **severity** (SEV1 poora down ... SEV3 chhota), **runbook** ("alert aaya to ye 3 kadam"), **handoff**, aur **blameless postmortem** (galti se seekho, dosh nahi). **Pehle shaant, status page par batao, mitigate (rollback), phir jaanch.** **Chhoti team** me bhi: **ek naam, ek phone, ek runbook.**`,
    `**Galtiyan:** (1) **Cause-based alerts ka dher** (CPU 70%). (2) **SLO 100%** ya bina SLO ke. (3) **[[for]] bina** (har uchhal par page). (4) **Runbook nahi.** (5) **Sab alert phone par** (page vs ticket nahi). (6) **Alert ka koi malik nahi.** (7) **Alert kabhi review nahi.** (8) **Evaluation/scrape interval ka dhyan nahi** (der se alert). (9) **Planned maintenance par silence nahi.** (10) **Alert test nahi kiya** (chup tab jab zaroorat).`
  ],
  code:{demo:false, src:`# rules.yml   (asli me chalaya: Prometheus 3.5; test ke liye chhote numbers)
groups:
  - name: api
    rules:
      - alert: HighErrorRate
        expr: sum(rate(http_requests_total{status=~"5.."}[10s])) / sum(rate(http_requests_total[10s])) > 0.2
        for: 3s                        # production me: 5m, window [5m]
        labels: { severity: page }
        annotations:
          summary: "5xx 20% se zyada"
          runbook: "https://wiki/runbooks/high-error-rate"

# prom.yml
global:
  scrape_interval: 1s                  # production: 15s
  evaluation_interval: 2s              # DEFAULT 1m hai! bina iske alert dikha hi nahi (asli me)
rule_files: [rules.yml]

# Asli natija (error traffic ke dauran):
#   t=2s  koi alert nahi   ->   t=4s  HighErrorRate pending   ->   t=14s  HighErrorRate firing

# Error budget (30 din):  99.9% -> 43.2 min,  99.95% -> 21.6 min,  99% -> 7.2 ghante
# SLI:  sum(rate(http_requests_total{status!~"5.."}[5m])) / sum(rate(http_requests_total[5m]))`, note:`Alert rule ne inactive, pending aur firing states dikhaye. Evaluation interval default 1 minute hone se pehli baar alert nahi dikha. Error budget ka hisaab python se nikala.`},
  mistakes:[
    `**Har chhoti uchhal par alert bajana (for ke bina).** Shor se alert fatigue hoti aur asli aag chhoot jaati; for aur sahi window lagao aur sirf actionable alerts rakho.`,
    `**Sirf cause-based alerts (CPU 70%) lagana.** User ko dard ho ya na ho alert bajta; symptom-based alerts (error rate, latency, SLO burn) rakho.`],
  quiz:[
    {q:`SLI, SLO aur error budget me farak?`, a:`**SLI:** naapi hui sankhya (safal requests %). **SLO:** uska lakshya (30 din me 99.9%). **Error budget:** 100% - SLO (99.9% par 43.2 min); bacha to risk lo, khatam to stability.`},
    {q:`Alert fatigue kaise kam karein?`, a:`Sirf **actionable** alerts, **page vs ticket** alag, **for** se uchhal chhaano, group/dedupe, **runbook link**, aur **alerts ka niyamit review** (bekaar hatao).`}],
  recap:`SLI (user-anubhav ki sankhya), SLO (lakshya, SLA se kadak), error budget (99.9% = 43.2 min/30 din). Symptom-based alerts, for se uchhal chhaano. Prometheus rule asli me inactive->pending->firing; evaluation_interval default 1m ka jhatka. Burn-rate alerts, Alertmanager routing (verify). Alert fatigue ke upay, on-call: rota, escalation, runbook, blameless postmortem.`,
  can:[`SLI, SLO aur error budget ka hisaab laga sakte ho.`, `Actionable alert rules aur on-call ki buniyaadi aadatein samjha sakte ho.`]},

{ i:11, slug:'uptime-monitoring-and-status-pages', icon:'globe', title:'Uptime monitoring and status pages',
  hook:`Tumhari dukaan **andar se** dekhti hai ki sab theek hai (metrics), par **grahak ke nazariye se** kaun dekhega ki **darwaza khula hai ya nahi?** **Uptime monitor** wo **bahar ka aadmi** hai jo **har minute aakar darwaza khatkhatata** hai; aur **status page** dukaan ke bahar ka **"aaj band/der se" ka board** jo **grahak ko sachchai batata.**`,
  points:[
    `**Uptime monitoring kya hai:** **bahar ke server se** tumhari site/API ko **har 30s-5min bulana** aur **jawab/time** dekhna. **Fayda:** **andar ke metrics sab theek** par **DNS/SSL/CDN/network** toota ho to **bahar se hi pata** chalta. **Tools:** **UptimeRobot, Better Stack, Pingdom, StatusCake** (cloud); **Uptime Kuma** (self-hosted); **Prometheus blackbox_exporter**. **Maine ye chalaye nahi, verify karo** apne tool me.`,
    `**Kya check karein:** (1) **HTTP(S) 200** ([[/health/ready]] ya homepage). (2) **Keyword** (page me "Login" likha ho; **200 par khaali page** pakadne ko). (3) **Response time** (dheema to alert). (4) **SSL certificate expiry** (30/14/7 din pehle alert; pichhla [[ssl-tls-lets-encrypt-certbot-https-hsts]]). (5) **DNS** aur **TCP port**. (6) **Domain expiry.**`,
    `**Synthetic (asli user ka safar):** sirf homepage nahi, **login -> order -> payment** ka **scripted flow** (Playwright jaisa; pichhla [[playwright-cypress-e2e-page-object-model]]) har kuch minute. **Kai region se** check (ek jagah ka network problem **galat alarm** na de): **2-3 jagah se fail** to alert. **Test account/test mode** ka dhyan (**asli paisa nahi**).`,
    `**Health endpoint ka sahi use:** uptime tool ko **[[/health/ready]]** (andar ke dependencies ke saath) ya **[[/health/live]]** do; **auth wale endpoint** ke liye **token/secret header** (**verify**). **Rate limit/WAF** me monitor ke IP **allow.** **Check ka nuksan:** bahut tez interval = **load** aur kharcha; **1 min** aam taur par theek.`,
    `**Jhooti alarm kam karo:** **confirmation** (2-3 baar fail ho tab alert), **kai region**, **retry**, **maintenance window** (planned kaam par pause). **Detection ki deri:** **5-minute check** ka matlab **outage 5 min tak pata na chale** sakta; **1 min** ya kam par kharcha. **Kritik service** ke liye **tez**, baaki dheema.`,
    `**Heartbeat / dead man's switch:** **cron jobs aur background workers** ke liye **ulta check**: job **khatam hone par URL ping kare** (healthchecks.io, Better Stack heartbeat); **ping na aaye** to alert. **"Kuch hua hi nahi"** jaisi galti (cron chala hi nahi) **sirf isi se pakdi jaati.** Pichhla [[background-jobs-bullmq]] ke jobs ke liye bhi.`,
    `**Status page kya hai:** **public page** jo **sab services ka haal** ("Operational / Degraded / Outage") aur **chal rahe incidents ki updates** dikhata. **Fayda:** **grahak bina support ticket** jaane (**support ka bojh kam**), **bharosa** (imaandar baat). **Tools:** **Atlassian Statuspage, Better Stack, Instatus, Uptime Kuma (self-host)**, ya apni static page. **Verify karo** tool ka free plan.`,
    `**Status page ke niyam:** (1) **Alag infra par** (tumhari site gire to status page bhi gire to bekaar; **alag provider/domain**). (2) **Jaldi aur seedhi** update: "**Investigating**" -> "**Identified**" -> "**Monitoring**" -> "**Resolved**" (**har 30 min naya update**). (3) **Saaf bhasha**, **kaaran par jhoot nahi**, **samay.** (4) **Components** (API, Web, Payments) alag. (5) **Subscribe** (email/Slack/RSS). (6) **Incident ke baad postmortem** link. (7) **Uptime % sach** dikhao.`,
    `**Galtiyan:** (1) **Sirf homepage 200** (login/payment toot ho). (2) **Ek region se check** (jhooti alarm). (3) **Status page usi infra par.** (4) **Update bahut der se/jhoothi** (bharosa toote). (5) **SSL expiry monitor nahi** (certificate nikla, site down). (6) **Cron/worker ke liye heartbeat nahi.** (7) **Monitor ke liye rate limit/WAF ne block.** (8) **Bahut tez interval** (load). (9) **Alert sirf email** (raat ko koi nahi dekhta).`
  ],
  code:{demo:false, src:`# Uptime monitoring ka naksha (SaaS tools; yahan chalaye nahi, verify karo)
check 1: GET https://api.example.com/health/ready   har 1 min, 3 region se   -> 200 + body "ready"
check 2: GET https://example.com/                   keyword "Login" maujood
check 3: SSL certificate expiry                     alert 30/14/7 din pehle
check 4: heartbeat (cron/worker)                    job khatam par  curl https://hc-ping.example/uuid
                                                    ping na aaye  -> alert ("kuch hua hi nahi")

# Alert niyam:  2-3 jagah se fail  ya  3 baar lagatar fail  ->  page ;  maintenance window me pause

# Prometheus blackbox_exporter (idea, verify karo)
- job_name: blackbox
  metrics_path: /probe
  params: { module: [http_2xx] }
  static_configs: [{ targets: ['https://example.com'] }]
  # (relabel_configs se target ko probe ko do)

# Status page incident ka kram:
#   Investigating -> Identified -> Monitoring -> Resolved   (har 30 min update; alag infra par host)`, note:`Bahar se uptime check, keyword, SSL expiry, heartbeat aur multi-region. Status page alag infra par aur saaf updates ke saath. Ye tools yahan nahi chalaye.`},
  mistakes:[
    `**Status page ko apni hi infra par host karna.** Site gire to status page bhi girti aur grahak ko kuch pata nahi chalta; alag provider ya domain par rakho.`,
    `**Sirf homepage ka 200 check karna.** Login ya payment toote hone par bhi green dikhta; keyword aur scripted synthetic flow jodo aur kai region se check karo.`],
  quiz:[
    {q:`Uptime monitoring ke baad bhi andar ke metrics kyun chahiye (aur ulta)?`, a:`**Bahar ka check** DNS/SSL/CDN/network ki dikkat pakadta jo andar ke metrics nahi dekh pate. **Andar ke metrics** kaaran aur trend dete. Dono ek-doosre ke purak.`},
    {q:`Heartbeat monitor kab kaam aata hai?`, a:`**Cron/worker** ke liye ulta check: job khatam par URL ping kare, **ping na aaye to alert.** Isse "job chala hi nahi" jaisi chup galti pakdi jaati.`}],
  recap:`Uptime monitoring bahar se: HTTP/keyword/response time/SSL/DNS, synthetic flow, kai region, confirmation se jhooti alarm kam. Heartbeat cron/workers ke liye. Status page: alag infra, components, update ka kram (Investigating->Identified->Monitoring->Resolved), imaandari. Tools verify (yahan nahi chalaye). Andar ke metrics + bahar ka monitor dono.`,
  can:[`Uptime monitor, heartbeat aur SSL expiry alerts ki yojana bana sakte ho.`, `Achhi status page ke niyam aur incident updates ka kram bata sakte ho.`]},
];
