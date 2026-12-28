// Extra depth for Stage 2.5 · Observability · topics 8-15
module.exports = {
'distributed-tracing-opentelemetry-overview': {
  deep:[
    ['Collector ka kaam', `**OpenTelemetry Collector** beech ka sahayak: services use **OTLP** se data bhejti; Collector **batch, filter, sampling, secrets chhupana** karke **kai backends** (Jaeger, Datadog) ko bhejta. **Fayda:** app me backend ka config nahi, **backend badalna** aasaan, **tail sampling** yahin hota. (**Maine chalaya nahi; verify karo.**)`],
    ['Span ke attributes ka niyam', `**Semantic conventions** (standard naam): [[http.request.method]], [[http.response.status_code]], [[db.system]]. **Apne** attributes me **order.id** jaise, par **PII/secret nahi**, aur **high-cardinality span name nahi** ([[GET /users/:id]], [[GET /users/991]] nahi).`]],
  compare:{title:'Sampling', head:['Tareeka','Kab tay','Fayda','Nuksan'], rows:[
    ['Head','Request shuru par','Sasta, saral','Error chhoot sakte'],
    ['Tail','Poora trace dekhkar','Error/dheema rakho','Collector, memory'],
    ['Always on','-','Sab milta','Bahut mehnga'],
    ['Parent-based','Parent ke hisaab','Poora trace ek jaisa','-']]},
  before:[['correlation-request-ids-across-services','Request id.'],['logs-metrics-traces-three-pillars','Pillars.']],
  after:[['health-checks-readiness-liveness-endpoints','Health.'],['interview-logs-vs-metrics-vs-traces','Interview.']] },

'health-checks-readiness-liveness-endpoints': {
  deep:[
    ['Probe ke time ka hisaab', `Probe ka **interval, timeout, failureThreshold** milkar tay karte ki **kitni der me restart.** Jaise 10s interval x 3 failures = **~30s** me restart. **Bahut tez (1s timeout)** to **GC pause par jhoothe restart**; **bahut dheema** to **kharab pod der tak traffic le.** App ke **startup time** ke hisaab se.`],
    ['Dependency girne par kya', `**DB gira:** readiness fail -> **traffic band** par **pod zinda** (jab DB wapas aaye turant ready). Agar liveness me DB hota to **sab pods restart** ho kar **thundering herd** se DB par aur bojh. Ye **cascading failure** ka asli udaharan.`]],
  compare:{title:'Probes', head:['Probe','Sawal','Fail par','Check'], rows:[
    ['Liveness','Zinda?','Restart','Saada'],
    ['Readiness','Traffic ke liye taiyar?','Traffic band','Dependencies'],
    ['Startup','Shuru ho gaya?','Doosre probes ruke','Warm-up']]},
  before:[['docker-commands-build-run-ps-logs-exec','Docker commands.'],['pm2-process-management-cluster-restart-logs','Process restart.']],
  after:[['alerting-slis-slos-alert-fatigue-on-call','Alerts.'],['uptime-monitoring-and-status-pages','Bahar ka monitoring.']] },

'alerting-slis-slos-alert-fatigue-on-call': {
  deep:[
    ['Burn rate ka hisaab', `**Burn rate** = budget kitni tezi se jal raha. **1** = poore mahine me ek baar khatam (theek). **14.4** = 30 din ka budget **~2 din** me khatam. Isliye **fast burn** (14.4x, 1 ghanta) = **page**; **slow burn** (1x, 3 din) = **ticket.** Google SRE workbook ka tareeka; **verify karo** exact numbers.`],
    ['Alert me kya likhein', `**Summary** (kya toota), **asar** (kaun prabhavit), **dashboard/runbook link**, **pehla kadam** (rollback?), **owner/team.** **Raat 3 baje** ka insaan **bina soche** kaam shuru kar sake. Jisme **link/kadam nahi**, wo **adhoora alert.**`]],
  compare:{title:'SLO ke mayne', head:['SLO (30 din)','Error budget','Matlab'], rows:[
    ['99%','7.2 ghante','Chhote internal tools'],
    ['99.9%','43.2 min','Aam web API'],
    ['99.95%','21.6 min','Zaroori seva'],
    ['99.99%','4.3 min','Bahut mehnga']]},
  before:[['red-and-use-methods-what-to-measure','RED/USE.'],['dashboards-with-grafana','Dashboards.']],
  after:[['uptime-monitoring-and-status-pages','Uptime.'],['interview-api-returning-500s-production-investigate','Incident interview.']] },

'uptime-monitoring-and-status-pages': {
  deep:[
    ['Monitor ki apni suraksha', `Uptime tool ko **/health/ready** do to **andar ki jaankari na jaaye** (sirf status). **Monitor ke IP** ko **rate limit/WAF** se bachao. **Secret header** se auth. Aur **monitor kharab ho** (uska apna down) to **jhooti "sab theek"** na lage: **do alag providers** ya **heartbeat**.`],
    ['Status page aur SLA', `Status page ka **uptime %** **SLA** ke liye saboot ban sakta. **Sach** dikhao, **planned maintenance** alag. **Postmortem** public karna **bharosa badhata** (bade log karte). **Alag domain/provider** par host: status page ka apna **single point of failure** nahi.`]],
  compare:{title:'Bahar ke checks', head:['Check','Pakdta','Dhyan'], rows:[
    ['HTTP 200','Site down','Keyword bhi'],
    ['SSL expiry','Certificate nikalna','30/14/7 din'],
    ['Synthetic flow','Login/payment toot','Test account'],
    ['Heartbeat','Cron nahi chala','Ulta check'],
    ['Multi-region','Jhooti alarm','2-3 jagah']]},
  before:[['ssl-tls-lets-encrypt-certbot-https-hsts','SSL.'],['monitoring-sentry-datadog-uptime','Monitoring.']],
  after:[['practice-add-pino-sentry-metrics-endpoint-express','Practice.'],['interview-api-returning-500s-production-investigate','Incident.']] },

'practice-add-pino-sentry-metrics-endpoint-express': {
  deep:[
    ['Sentry ko pehle load karna (ESM)', `Sentry ko **doosre modules se pehle** load hona chahiye taaki wo **http/express** ko instrument kare. **ESM** me alag [[instrument.mjs]] banao aur [[node --import ./instrument.mjs app.mjs]] chalao (OpenTelemetry jaisa; **verify karo** apne SDK version me). **CJS** me [[require('./instrument')]] sabse upar.`],
    ['Local me Prometheus chalana', `Prometheus **ek binary** hai: [[prometheus --config.file=prom.yml]]; UI [[:9090]]. **Targets** page par app [[UP]] dikhe. **Docker** se bhi ([[prom/prometheus]]). **Compose** me **api + prometheus + grafana**: agle project me. Production me **scrape_interval 15s**.`]],
  compare:{title:'Practice ke kadam', head:['Kadam','Jaanch'], rows:[
    ['Logger + reqId','Header wapas, logs me reqId'],
    ['Redact','Password/authorization [REDACTED]'],
    ['/metrics','http_requests_total badhta'],
    ['Sentry','Event me release/user'],
    ['Health','503 phir 200; SIGTERM graceful']]},
  before:[['structured-logging-pino-winston-levels-json','pino.'],['what-to-log-never-log-secrets-passwords-pii','Redaction.']],
  after:[['build-grafana-dashboard-request-rate-error-rate-p95','Dashboard.'],['interview-api-returning-500s-production-investigate','Incident.']] },

'build-grafana-dashboard-request-rate-error-rate-p95': {
  deep:[
    ['Zero traffic aur NaN', `Error % = errors / total. **Total 0** ho to **0/0 = NaN**; panel "No data". Hal: [[... / (sum(rate(...)) > 0)]] ya Grafana ka **"Null value" setting**; ya **chhota traffic generator** (synthetic check). **Alert me bhi NaN** se kuch nahi bajta: **dhyan.**`],
    ['Dashboard ko alert se jodna', `Dashboard **dekhne** ke liye, **alert** **bajne** ke liye. **Wahi PromQL** alert rule me ([[HighErrorRate]]). **Grafana panel se "Create alert"** ya **Prometheus rules git me**. **On-call ko dashboard link** alert me. (Pichhla [[alerting-slis-slos-alert-fatigue-on-call]].)`]],
  compare:{title:'Dashboard ke panels', head:['Panel','Query','Unit'], rows:[
    ['Request rate','sum by (route) (rate(...))','req/s'],
    ['Error %','100 * 5xx / total','percent'],
    ['p95','histogram_quantile(0.95, ...)','seconds'],
    ['In-flight','http_requests_in_flight','short'],
    ['Event loop lag','nodejs_eventloop_lag_seconds','seconds']]},
  before:[['dashboards-with-grafana','Grafana ki buniyaad.'],['application-metrics-prometheus-counters-gauges-histograms','Metrics.']],
  after:[['interview-api-returning-500s-production-investigate','Interview.'],['alerting-slis-slos-alert-fatigue-on-call','Alerts.']] },

'interview-api-returning-500s-production-investigate': {
  deep:[
    ['Rollback ka dar', `Log kehte "**rollback me data/migration ka khatra**." **Isliye** deploy se pehle **rollback ka plan** (backward-compatible migrations, feature flags, **blue-green/canary**). **Incident me rollback pehla vikalp** jab **naya deploy sabse bada shak** ho. (Pichhla [[cd-pipeline-deploy-on-merge]].)`],
    ['Communication', `**Khamoshi** bura. **Status page** par **jaldi** ("Investigating"), **internal channel** me **incident commander** (ek insaan jo faisle le), **scribe** (timeline likhe). **Chhoti team** me bhi **ek insaan** roles bata de. **Technical aur communication** dono saath.`]],
  compare:{title:'Incident ke charan', head:['Charan','Kaam','Output'], rows:[
    ['Detect','Alert/user report','Ack'],
    ['Triage','Scope (RED), severity','Status page'],
    ['Mitigate','Rollback/flag/scale','Dard kam'],
    ['Diagnose','reqId, logs, traces','Kaaran'],
    ['Learn','Postmortem','Action items']]},
  before:[['interview-slow-page-debug','Slow page ka interview.'],['monitoring-sentry-datadog-uptime','Monitoring.']],
  after:[['interview-logs-vs-metrics-vs-traces','Teen pillars.'],['how-online-payments-work-gateway-acquirer-issuer-networks-upi','Agla chapter.']] },

'interview-logs-vs-metrics-vs-traces': {
  deep:[
    ['"Logs sab kar sakte" ka jawab', `Logs se **count nikaal** sakte (log-based metrics), par **mehnga aur dheema**; **latency distribution** logs se mushkil; **kai services ka ped** logs me haath se jodna padta. **Har pillar ki jagah** hai; **log-based metrics** kabhi kaam aate, par **asli metrics** sasta aur tez.`],
    ['Observability maturity', `**Starter:** console + uptime ping. **Beech:** structured logs + Sentry + basic metrics. **Aage:** SLOs, traces, dashboards as code, alert review. **Interview me** batao **tum kahan** ho aur **agla kadam kya**: imaandari acchi lagti.`]],
  compare:{title:'Kab kaun', head:['Sawal','Pillar','Tool'], rows:[
    ['Error rate badha?','Metrics','Prometheus'],
    ['Kaun si service dheemi?','Traces','OTel/Jaeger'],
    ['Is request me kya hua?','Logs','pino/Loki'],
    ['Kaunsa code toota?','Errors','Sentry']]},
  before:[['logs-metrics-traces-three-pillars','Pillars.'],['interview-api-returning-500s-production-investigate','500s ka interview.']],
  after:[['how-online-payments-work-gateway-acquirer-issuer-networks-upi','Agla chapter.']] },
};
