// Extra depth for Stage 2.5 · Observability · topics 0-7
module.exports = {
'logs-metrics-traces-three-pillars': {
  deep:[
    ['Monitoring vs Observability', `**Monitoring** = **pehle se pata cheezein** dekhna ("CPU 90% to alert"). **Observability** = system itna **dikhne laayak** ho ki **anjaan sawal** ("sirf Pune ke Android users ko 500 kyun?") bhi **naye code ke bina** pooch sako. Iske liye **rich data** (structured logs, labels, traces) chahiye.`],
    ['Kharcha ka sach', `**Logs** zyada volume = mehnge (ingest + storage). **Metrics** sasta par **cardinality** se mehnga ho jaata. **Traces** sampling ke bina bhaari. Isliye **kya rakhna, kitne din, kitna sample** ye **design faisla** hai, sab kuch rakhna nahi.`]],
  compare:{title:'Teen pillars', head:['Pillar','Jawab','Kharcha','Tool'], rows:[
    ['Metrics','Kitna/kab?','Sasta','Prometheus'],
    ['Traces','Kahan?','Beech (sampling)','OpenTelemetry/Jaeger'],
    ['Logs','Kyun?','Mehnga','pino/Loki/ELK'],
    ['Errors','Kya toota?','Beech','Sentry']]},
  before:[['monitoring-sentry-datadog-uptime','Monitoring ki buniyaad.'],['logging-structured-json-levels-centralized','Logging ki buniyaad.']],
  after:[['structured-logging-pino-winston-levels-json','Logs.'],['interview-logs-vs-metrics-vs-traces','Interview jawab.']] },

'structured-logging-pino-winston-levels-json': {
  deep:[
    ['pino ka transport aur worker thread', `pino **JSON seedha stdout** par likhta; **doosra process** (Docker log driver, Loki agent) use utha leta. **pino.transport()** worker thread me bhejta (file/pretty/HTTP) taaki **main thread na ruke.** **12-factor niyam:** app **stdout** par likhe, **log ka jaana** platform ka kaam.`],
    ['Log rotation aur retention', `Agar **file** me likh rahe ho to **rotation** (size/din) aur **retention** zaroori (nahi to disk bhare). **Containers me stdout** par chhodo; platform (Docker/K8s/CloudWatch) sambhalta. **Kitne din rakhein** = kharcha + kanooni zaroorat ka sauda.`]],
  compare:{title:'pino vs winston', head:['Baat','pino','winston'], rows:[
    ['Speed','Tez','Theek'],
    ['Default','JSON','Configurable'],
    ['Transports','pino.transport','Bahut (built-in)'],
    ['Express','pino-http','express-winston'],
    ['Naye project','Aam pasand','Purane me']]},
  before:[['logging-structured-json-levels-centralized','Logging ki buniyaad.'],['express-error-handling-middleware','Errors ka handler.']],
  after:[['correlation-request-ids-across-services','Request id.'],['what-to-log-never-log-secrets-passwords-pii','Kya log nahi karna.']] },

'correlation-request-ids-across-services': {
  deep:[
    ['Queue aur jobs me context', `HTTP me header se ID jaati, par **queue/background job** me nahi apne aap. **Job ke data me** [[reqId]] daalo ([[queue.add('mail', { reqId, ... })]]); **worker** [[als.run({ reqId }, ...)]] se wahi context banaye. Nahi to **job ke logs request se kat jaate.**`],
    ['Log injection se bachao', `Client ka bheja [[x-request-id]] **log me seedha** gaya aur usme **naya line/JSON** ho ([[abc\\n{"level":60...}]]) to **nakli log** ban sakta. **Length + [[A-Za-z0-9-]]** jaanch ya **naya ID** banao. Asli code me regex se jaanch ki.`]],
  compare:{title:'ID ke prakaar', head:['ID','Kaun banata','Kahan'], rows:[
    ['x-request-id','Gateway/app','HTTP header + logs'],
    ['traceparent','OpenTelemetry','Tracing standard'],
    ['correlation id','App (business)','Queue/event chain'],
    ['job id','Queue','BullMQ job']]},
  before:[['structured-logging-pino-winston-levels-json','Structured logs.'],['express-middleware-pipeline','Middleware kram.']],
  after:[['distributed-tracing-opentelemetry-overview','Trace id.'],['background-jobs-bullmq','Jobs me context.']] },

'what-to-log-never-log-secrets-passwords-pii': {
  deep:[
    ['Data minimisation', `**Jo zaroori nahi use log mat karo.** "Debug me kabhi kaam aayega" **galat tark** hai; PII ek baar logs me gaya to **kai tools/backups** me phail jaata aur **hataana mushkil.** **DPDP/GDPR** me "**erasure**" ka haq: logs me bikhra data **dhundhna asambhav.** (Kanoon ke liye apni policy/waqeel se **verify karo**.)`],
    ['Mask kaise', `Email: [[a***@gmail.com]]; phone: **aakhri 4 digit**; card: **BIN + aakhri 4** (aur **kabhi poora nahi**). **Ya ID se** ([[userId: 7]]). Mask karne ka function **ek jagah** likho, **har log me wahi** use karo.`]],
  compare:{title:'Log karo ya nahi', head:['Cheez','Log?','Kaise'], rows:[
    ['Request id, route, status','Haan','Seedha'],
    ['userId','Haan','Seedha'],
    ['Email/phone','Kam se kam','Mask/hash'],
    ['Password/token/key','Kabhi nahi','-'],
    ['Card number/CVV','Kabhi nahi','-']]},
  before:[['environment-variables-env-secrets-never-hardcode','Secrets ka sanbhal.'],['helmet-security-headers','Suraksha ki aadat.']],
  after:[['error-tracking-sentry-sdk-source-maps-releases-breadcrumbs','Sentry me PII.'],['practice-add-pino-sentry-metrics-endpoint-express','Practice.']] },

'error-tracking-sentry-sdk-source-maps-releases-breadcrumbs': {
  deep:[
    ['Fingerprint aur grouping', `Sentry errors ko **stack trace ke hisaab** se group karta. **Dynamic message** ("order 991 fail") alag-alag issue bana deta; **fingerprint** ya **message me id na rakho** ([[err.message]] sthir, id **extra/tag** me). **Custom error classes** ([[PaymentError]]; pichhla [[custom-error-classes]]) se grouping saaf.`],
    ['Frontend ke liye alag', `**Browser** me [[@sentry/react]]; **source maps** zaroori (minified code); **DSN public** ho sakta par **auth token secret.** **Session replay** (user ka session dekhna) **PII ka khatra**: mask/block settings (**verify karo**).`]],
  compare:{title:'Sentry ke tukde', head:['Cheez','Kaam','Dhyan'], rows:[
    ['DSN','Project ka pata','Public ho sakta'],
    ['Release','Version ka nishaan','CI se set'],
    ['Source maps','Asli lines','Upload, public nahi'],
    ['Breadcrumbs','Pehle kya hua','~100 seema'],
    ['beforeSend','Chhupao/drop','PII']]},
  before:[['express-error-handling-middleware','Express error handler.'],['custom-error-classes','Custom errors.']],
  after:[['application-metrics-prometheus-counters-gauges-histograms','Metrics.'],['practice-add-pino-sentry-metrics-endpoint-express','Practice.']] },

'application-metrics-prometheus-counters-gauges-histograms': {
  deep:[
    ['Counter ka restart aur rate()', `Process restart par counter **0** ho jaata. [[rate()]] ye **sambhal leta** (girawat ko "reset" maan kar). Isliye **kabhi counter ki seedhi value** par graph/alert mat banao, **rate/increase** use karo.`],
    ['Push vs pull', `**Pull (Prometheus):** server khud scrape, **target down** ho to [[up == 0]] se pata. **Push** (chhote jobs ke liye **Pushgateway**, verify) jo **batch jobs** jaldi khatam hote. **Aam web API ke liye pull.** **Service discovery** (Kubernetes) se targets apne aap.`]],
  compare:{title:'Metric prakaar', head:['Prakaar','Badhta/Ghat ta','Kab','Dekhna'], rows:[
    ['Counter','Sirf badhta','Requests, errors','rate()'],
    ['Gauge','Upar-neeche','In-flight, queue','Seedha'],
    ['Histogram','Buckets','Latency','histogram_quantile'],
    ['Summary','Client-side quantile','Kam use','Seedha']]},
  before:[['logs-metrics-traces-three-pillars','Teen pillars.'],['caching-with-redis','Cache hit ratio jaise metrics.']],
  after:[['red-and-use-methods-what-to-measure','Kya naapna.'],['dashboards-with-grafana','Dashboard.']] },

'red-and-use-methods-what-to-measure': {
  deep:[
    ['Four Golden Signals', `Google SRE ke **chaar signals:** **Latency, Traffic, Errors, Saturation.** **RED** = Traffic + Errors + Latency (service ke liye); **USE** ka **S** (saturation) golden signals ka chautha. **Dono saath** yaad rakhna aasaan: "**kam par pakke**".`],
    ['Per-endpoint SLO', `Sab endpoints ek jaise nahi: **/health** ka error alag, **/checkout** ka bahut zaroori. **Route-wise RED** aur **mahatvapurn flows** ke alag lakshya (SLO) rakho. **Business metric** (orders/min) bhi: technical sab theek par business gira to bhi alarm.`]],
  compare:{title:'RED vs USE', head:['Method','Kiske liye','Teen cheezein'], rows:[
    ['RED','Services/requests','Rate, Errors, Duration'],
    ['USE','Resources','Utilization, Saturation, Errors'],
    ['Golden signals','Dono ka sar','Latency, Traffic, Errors, Saturation']]},
  before:[['application-metrics-prometheus-counters-gauges-histograms','Metrics ke prakaar.'],['logs-metrics-traces-three-pillars','Pillars.']],
  after:[['dashboards-with-grafana','Dashboard.'],['alerting-slis-slos-alert-fatigue-on-call','SLO aur alert.']] },

'dashboards-with-grafana': {
  deep:[
    ['Heatmap se latency dekho', `**Heatmap** panel histogram buckets ko **rang** me dikhata: **latency ka poora distribution** samay ke saath (sirf p95 nahi). **Do-modal** (kuch fast, kuch slow) jaise pattern **p95 chhupa** deta par heatmap me dikhta. **Query:** [[sum by (le) (increase(..._bucket[$__rate_interval]))]] (**verify karo** format).`],
    ['Dashboard ka kachra', `Dashboards **badhte jaate**, kisi ka malik nahi. **Naam, malik, tag**, aur **purane hatao.** **On-call ka ek "home" dashboard** (RED + SLO) aur **service-wise detail**. **Alert rules alag** (Grafana ya Prometheus) **dashboard par nirbhar na ho.**`]],
  compare:{title:'Panel prakaar', head:['Panel','Kab','Udaharan'], rows:[
    ['Time series','Samay ke saath badlav','Rate, p95'],
    ['Stat','Ek bada number','Abhi error %'],
    ['Gauge','Seema ke beech','CPU %'],
    ['Heatmap','Distribution','Latency buckets'],
    ['Table','Top-N','Sabse dheemi routes']]},
  before:[['docker-compose-multi-container','Compose me saath chalana.'],['red-and-use-methods-what-to-measure','Kya dikhana.']],
  after:[['distributed-tracing-opentelemetry-overview','Traces.'],['build-grafana-dashboard-request-rate-error-rate-p95','Project.']] },
};
