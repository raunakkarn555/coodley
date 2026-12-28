// Stage 2.5 · Chapter c2-5-3 · topics 4-7
module.exports = [
{ i:4, slug:'error-tracking-sentry-sdk-source-maps-releases-breadcrumbs', icon:'warn', title:'Error tracking with Sentry — SDK, source maps, releases, breadcrumbs',
  hook:`Log ek **bahut lamba register** hai, usme **galti dhundhna** mehnat. Sentry ek **dhyan dene wala munshi** hai: **har naya error pakadta**, **ek jaisi galtiyon ko ek me jodta** ("ye 340 baar hua"), batata **kis version me shuru hua**, **kis user ko**, aur **galti se pehle kya hua (breadcrumbs).** **Seedha "yahan dekho"** wali suchna.`,
    points:[
    `**Sentry kya hai:** **error tracking** seva (cloud ya self-hosted). SDK app me lagao; **unhandled error aur exception** apne aap **Sentry ko jaate**: **stack trace, request info, user, environment, release.** **Grouping:** ek jaise errors **ek "issue"** (fingerprint se), **count, pehli/aakhri baar, kitne users.** (Pichhla [[monitoring-sentry-datadog-uptime]] ka vistaar.)`,
    `**Node/Express SDK:** [[pnpm add @sentry/node]] (asli me **@sentry/node 11.9**). [[Sentry.init({ dsn, release, environment, sendDefaultPii: false })]]. **Express:** [[Sentry.setupExpressErrorHandler(app)]] **sabhi routes ke baad**, aur uske baad **apna final error handler** (jo response de). **DSN** = project ka pata (**bahar ke frontend me public ho sakta**, par **auth token secret**).`,
    `**Asli test (transport nakli, Sentry ko bheje bina):** ek route me error pheka. Event me mila: [[type: Error]], [[value: 'gateway timeout']], [[release: 'api@1.4.2']], [[environment: 'production']], [[user: { id: 'u42' }]], [[tags: { plan: 'pro' }]], **10 stack frames.** **Pehli koshish me test hang hua** jab error handler ka kram aur final handler sahi nahi tha; **routes ke baad Sentry handler, phir apna handler** rakhne par chala.`,
    `**Breadcrumbs:** error se **pehle ki ghatnayein** ka chhota itihaas: [[Sentry.addBreadcrumb({ category: 'db', message: 'SELECT order 99' })]]. **Asli me event me mile:** [[console:listening]] (SDK ne **console.log khud** pakda), [[db:SELECT order 99]], [[payment:gateway call]]. **Fayda:** error ke saath **"kya karte-karte hua"** dikhta (**HTTP calls, console, clicks** bhi apne aap). **Seema** ~100 breadcrumbs.`,
    `**Context: user, tags, extra:** [[Sentry.setUser({ id })]] (**id**, email nahi; **PII ka dhyan**), [[Sentry.setTag('plan','pro')]] (**filter/search** ke liye), [[Sentry.setContext('order', {...})]]. **Scope:** [[Sentry.withScope(...)]] (sirf ek error ke liye). **Request ke saath** request id tag karo (pichhla topic) taaki **Sentry se logs par** jaayein.`,
    `**Release aur environment:** [[release: 'api@1.4.2']] (ya **git commit sha**), [[environment: 'production'|'staging']]. **Fayda:** "**ye error kis release se shuru hua?**", "**release X ne naye errors laaye?**" (**regression pakadna**), aur **"staging ka shor production alert me nahi."** CI se [[SENTRY_RELEASE=$GIT_SHA]] jaise set kare (**verify karo**).`,
    `**Source maps (production me stack padhne laayak):** bundled/compiled code ka stack **a.js:3** hota. **Source map** use **a.ts:2** karta. **Asli test:** [[tsc --sourceMap]], [[node out/a.js]] ne **out/a.js:3** dikhaya, [[node --enable-source-maps out/a.js]] ne **a.ts:2.** **Sentry me:** build ke baad **source maps upload** ([[sentry-cli sourcemaps upload]] ya bundler plugin) **release ke saath**; **upload ke baad maps server par mat bhejo** (public na ho). **Maine upload nahi chalaya, verify karo.**`,
    `**Kharcha aur shor kam:** [[tracesSampleRate]] (performance traces ka hissa), [[sampleRate]] (errors ka), [[ignoreErrors]] (jaise network cut), [[beforeSend]] (**chhupana/chhodna**: asli me [[authorization]] header hataya, [[null]] lautane se **event drop**). **Expected 4xx** ko **error nahi** banao. **Alert rules**: "**naya issue**", "**count spike**", "**regression**" par Slack/email.`,
    `**Galtiyan:** (1) **Sentry handler routes se pehle** ya **final handler nahi.** (2) **Source maps upload nahi** (stack bekaar). (3) **Release set nahi** (regression nahi dikhta). (4) **PII/secrets bheje** ([[sendDefaultPii]], headers; [[beforeSend]] se hatao). (5) **Har 4xx/expected error** Sentry me (shor, bill). (6) **Auth token repo/frontend me.** (7) **Sab environment ek me.** (8) **Sampling 100%** bade traffic par. (9) **Sirf Sentry**, logs/metrics nahi.`
  ],
  code:{demo:false, src:`// asli me chalaya: @sentry/node 11.9 (transport nakli, beforeSend se event pakda)
import * as Sentry from '@sentry/node';
import express from 'express';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: 'api@1.4.2', environment: 'production', sendDefaultPii: false,
  beforeSend(event) {
    if (event.request?.headers) delete event.request.headers.authorization;   // chhupao
    return event;                                                              // null = drop
  },
});

const app = express();
app.get('/pay/:id', (req, res) => {
  Sentry.addBreadcrumb({ category: 'db', message: 'SELECT order ' + req.params.id });
  Sentry.setUser({ id: 'u42' }); Sentry.setTag('plan', 'pro');
  throw new Error('gateway timeout');
});
Sentry.setupExpressErrorHandler(app);                       // routes ke BAAD
app.use((err, req, res, next) => res.status(500).json({ error: 'internal' }));   // phir apna final handler

// Event me mila: Error 'gateway timeout', release api@1.4.2, env production, user u42, tag plan=pro,
//   breadcrumbs [console:listening, db:SELECT order 99, payment:gateway call], 10 frames, authorization nahi.

// Source map (asli me):  node out/a.js -> out/a.js:3   |   node --enable-source-maps -> a.ts:2
// Sentry par:  build ke baad source maps release ke saath upload  (sentry-cli sourcemaps upload; verify karo)`, note:`Sentry ne exception, release, user, tag aur breadcrumbs pakde. beforeSend se header hataya. Source maps ka asar node flag se dikha; Sentry upload yahan nahi chalaya.`},
  mistakes:[
    `**Sentry error handler ko routes se pehle ya final handler ke bina lagana.** Errors sahi nahi pakde jaate ya request atak jaati; routes ke baad Sentry handler, phir apna final handler rakho.`,
    `**Source maps upload na karna.** Production ka stack minified code dikhata aur debug mushkil; release ke saath source maps upload karo aur public mat rakho.`],
  quiz:[
    {q:`Sentry me breadcrumbs aur release ka kya kaam hai?`, a:`**Breadcrumbs:** error se pehle ki ghatnayein (db, http, console) jo "kya karte-karte hua" batati. **Release:** kis version me error shuru hua, regression pakadne ke liye.`},
    {q:`Source maps kyun zaroori aur kaise kaam karte?`, a:`Compiled/bundled stack **out/a.js:3** dikhata; map use **a.ts:2** (asli source) par le jaata. Sentry me **release ke saath upload**; asli me node ke --enable-source-maps se farak dekha.`}],
  recap:`Sentry: unhandled errors pakadta, issues me group, release/environment/user/tags/breadcrumbs ke saath. @sentry/node init, setupExpressErrorHandler routes ke baad + final handler. Source maps upload se asli source lines (verify). beforeSend se chhupao/drop, sampling aur ignoreErrors se shor kam, alert rules. PII aur token ka dhyan.`,
  can:[`Express me Sentry lagakar release, user aur breadcrumbs ke saath errors pakad sakte ho.`, `Source maps aur beforeSend se readable aur surakshit error reports bana sakte ho.`]},

{ i:5, slug:'application-metrics-prometheus-counters-gauges-histograms', icon:'trend', title:'Application metrics — Prometheus basics, counters, gauges, histograms',
  hook:`Gaadi ka **dashboard**: **odometer (sirf badhta, counter)**, **speedometer/petrol (upar-neeche, gauge)**, aur **trip me kitni der kitni speed (histogram)**. Prometheus aisi **sankhyaon** ko har kuch second par **khud padhne aata** (**pull**) aur **samay ke saath** sambhal kar rakhta. Tum sirf **ek /metrics page** dikhate ho.`,
  points:[
    `**Prometheus kya hai:** **metrics database + scraper + query language (PromQL).** **Pull model:** wo tumhare app ke **[[/metrics]] page** ko **har [[scrape_interval]]** par **khud padhta** aur **time-series** rakhta. App sirf **text me sankhyaein** dikhata. (Asli me **Prometheus 3.5** chalaya, [[scrape_interval: 1s]] test ke liye; production me aam taur par **15s**.)`,
    `**prom-client (Node):** [[pnpm add prom-client]] (asli me **15.1.3**). [[const registry = new client.Registry()]], [[client.collectDefaultMetrics({ register: registry })]] (**process aur Node ke metrics apne aap**: [[process_cpu_user_seconds_total]], [[nodejs_eventloop_lag_seconds]], memory, GC). **/metrics route:** [[res.set('Content-Type', registry.contentType); res.end(await registry.metrics())]].`,
    `**Counter:** **sirf badhta** (kabhi ghatta nahi, restart par 0). [[new client.Counter({ name: 'http_requests_total', help, labelNames: ['method','route','status'] })]], [[counter.inc(labels)]]. **Naam:** [[_total]]. **Kab:** requests, errors, jobs. **Kabhi value seedha mat dekho, [[rate()]] se dekho** (kitni tezi se badh raha).`,
    `**Gauge:** **upar-neeche** ho sakta: [[http_requests_in_flight]] ([[inc()]] aate hi, [[dec()]] khatam par). **Kab:** abhi kitne connection, queue ki lambai, memory. Asli me **in-flight gauge** ne chalte request dikhaye. **Seedha value** dekhne laayak (rate nahi).`,
    `**Histogram:** **values ko "buckets" me ginta**: [[new client.Histogram({ name: 'http_request_duration_seconds', buckets: [0.005,0.01,0.025,0.05,0.1,0.25,0.5,1] })]]. **Teen cheezein banti:** [[_bucket{le="0.1"}]] (**0.1s se kam wale kitne**, cumulative), [[_sum]] (kul samay), [[_count]] (kul ginti). **Kab:** **latency, response size.** **Average se behtar: percentile (p95).** **Buckets apne traffic ke hisaab se** (zaroori; neeche).`,
    `**Naming aur units:** **snake_case**, **unit naam me** ([[_seconds]], [[_bytes]], [[_total]]), **base units** (seconds, millisecond nahi). **Labels kam aur band values** ([[method]], [[route]], [[status]]). **Asli me [[route]] = [[req.route.path]]** ([[/hello/:name]]), raw URL nahi; **404 par [[unmatched]]** (nahi to har galat URL naya series!). **Cardinality ka dhyan.**`,
    `**PromQL ke asli natije (load ke baad, meri API par):** [[sum(rate(http_requests_total[10s]))]] = **12 req/s**; **error ratio** [[sum(rate(...{status=~"5.."}[10s])) / sum(rate(...[10s]))]] = **0.083**; [[histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[10s])))]] = **0.365 s**; sirf [[/slow]] ka p95 = **0.444 s**. **Ye sab asli Prometheus se.**`,
    `**histogram_quantile ek anumaan hai:** wo **bucket ke beech interpolate** karta, isliye **p95 0.444 s** aaya jab asli requests 80-300ms ki thin ([[/slow]] ka asli range). **Bucket chaude ho to anumaan sahi**, **chhote** ho to **ghalat.** **Seekh:** buckets **SLO ke aas-paas** rakho (jaise 0.3 s ka target to 0.25, 0.3, 0.5 ke buckets). **Verify:** **native histograms** naya tareeka hain.`,
    `**Galtiyan:** (1) **Counter ko seedha** dekhna (rate nahi). (2) **High-cardinality labels** (user id, raw URL). (3) **Average latency** par bharosa (p95/p99 chahiye). (4) **Galat buckets** (sab ek bucket me). (5) **/metrics public** (nginx/auth se band; **verify**). (6) **Metric naam/unit asangat.** (7) **Counter ko gauge** (ghatne wala counter banana). (8) **/metrics khud ki ginti** aur shor. (9) **Restart par counter 0** ko galti samajhna (rate() sambhalta).`
  ],
  code:{demo:false, src:`// asli me chalaya: prom-client 15.1.3 + Prometheus 3.5
import client from 'prom-client';
const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });            // CPU, memory, event loop lag, GC

const httpTotal = new client.Counter({ name: 'http_requests_total', help: 'Total', labelNames: ['method','route','status'], registers: [registry] });
const inflight  = new client.Gauge({ name: 'http_requests_in_flight', help: 'In-flight', registers: [registry] });
const latency   = new client.Histogram({ name: 'http_request_duration_seconds', help: 'Latency',
  labelNames: ['method','route','status'], buckets: [0.005,0.01,0.025,0.05,0.1,0.25,0.5,1], registers: [registry] });

app.use((req, res, next) => {
  inflight.inc(); const end = latency.startTimer();
  res.on('finish', () => {
    inflight.dec();
    const labels = { method: req.method, route: req.route?.path ?? 'unmatched', status: res.statusCode };  // raw URL nahi
    httpTotal.inc(labels); end(labels);
  });
  next();
});
app.get('/metrics', async (req, res) => { res.set('Content-Type', registry.contentType); res.end(await registry.metrics()); });

# prom.yml
scrape_configs:
  - job_name: api
    scrape_interval: 15s
    static_configs: [{ targets: ['localhost:4100'] }]

# PromQL (asli me chalaya)
sum(rate(http_requests_total[10s]))                                                          # 12 req/s
sum(rate(http_requests_total{status=~"5.."}[10s])) / sum(rate(http_requests_total[10s]))     # 0.083
histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[10s])))      # 0.365 s`, note:`Counter, gauge aur histogram, route pattern label, aur asli PromQL ke natije. p95 bucket-interpolation se aata, buckets sochkar rakho.`},
  mistakes:[
    `**Metric labels me raw URL ya user id rakhna.** Har naya URL naya time-series ban kar memory phula deta; route pattern aur kam values wale labels rakho, 404 ko ek label do.`,
    `**Latency ka sirf average dekhna.** Dheemi requests chhup jaati; histogram se p95/p99 dekho aur buckets target ke aas-paas rakho.`],
  quiz:[
    {q:`Counter, gauge aur histogram me kab kaun?`, a:`**Counter:** sirf badhta (requests, errors), rate() se dekho. **Gauge:** upar-neeche (in-flight, queue). **Histogram:** distribution (latency); _bucket/_sum/_count se p95.`},
    {q:`Prometheus ka pull model kya hai?`, a:`Prometheus **khud har scrape_interval par** app ka [[/metrics]] padhta aur time-series sambhalta. App sirf text me sankhyaein dikhata; kisi ko bhejna nahi padta.`}],
  recap:`Prometheus pull model: /metrics scrape, time-series, PromQL. prom-client: Registry, collectDefaultMetrics, Counter (rate se), Gauge, Histogram (buckets, _bucket/_sum/_count). Naming snake_case + unit, kam labels (route pattern, unmatched). Asli PromQL: 12 req/s, error ratio 0.083, p95 0.365s. histogram_quantile anumaan, buckets target ke aas-paas.`,
  can:[`Express me counter, gauge aur histogram wala /metrics endpoint bana sakte ho.`, `PromQL se request rate, error ratio aur p95 nikaal sakte ho.`]},

{ i:6, slug:'red-and-use-methods-what-to-measure', icon:'target', title:'The RED and USE methods for what to measure',
  hook:`Hospital me **sau naap** ho sakte, par **kaam ke paanch** hi zaroori: **bukhaar, nabz, BP, saans, oxygen.** Monitoring me bhi **hazaar metrics** se gadbada jaate; **do chhote formule** batate ki **kya naapna**: **RED** (**seva ke liye**) aur **USE** (**sansaadhan ke liye**). **Ye yaad rakho to dashboard saaf.**`,
  points:[
    `**RED method (services/requests ke liye):** **R**ate (**kitni requests/sec**), **E**rrors (**kitni fail**), **D**uration (**kitni der** lagi). **User ke nazariye se**: "**kya log aa rahe?, kya kaam ho raha?, kitni tezi se?**" **Har service/endpoint ke liye ye teen.** Asli me: rate **12 req/s**, errors **0.083**, p95 **0.365 s**.`,
    `**RED ke PromQL (jo asli me chalaye):** **Rate:** [[sum(rate(http_requests_total[5m]))]]. **Errors:** [[sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))]]. **Duration:** [[histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))]]. **Route-wise** ke liye [[sum by (route) (...)]].`,
    `**USE method (resources ke liye):** **U**tilization (**kitna bhara**, % samay busy), **S**aturation (**kitna kaam intezaar me**, queue), **E**rrors (**resource ki galtiyan**). **Har resource** (CPU, memory, disk, network, DB connection pool, thread pool) ke liye. **"Ye cheez thak to nahi gayi?"**`,
    `**USE ka Node ka udaharan:** **CPU:** [[rate(process_cpu_user_seconds_total[1m])]] (utilization). **Event loop:** [[nodejs_eventloop_lag_seconds]] (**saturation**: loop **ruka hua** to sab dheema). **Memory:** [[process_resident_memory_bytes]]. **DB pool:** **busy connections / total** (utilization), **intezaar karne wale requests** (saturation). **In-flight:** [[http_requests_in_flight]] (saturation ka sanket).`,
    `**RED vs USE:** **RED** = **kaam (requests)** ka haal, **USE** = **auzaar (resources)** ka haal. **Dono milkar:** RED me **latency badhi** -> USE me **dekho kaun sa resource saturated** (CPU? DB pool?). **RED pehle** (user ko kya dikh raha), **USE phir** (kaaran). **Ye metric -> kaaran ka rasta** hai.`,
    `**Four Golden Signals (Google SRE):** **Latency, Traffic, Errors, Saturation.** **RED + saturation** hi. **Ek hi baat:** **kam, par pakke signals.** **Ek naya developer** bhi dashboard dekh ke samajh jaaye.`,
    `**Success aur failure ki latency alag:** **fail hone wali request jaldi** laut sakti (**500 turant**) aur **average gira de**; isliye **latency success par** aur **errors alag** dekho ([[status=~"2.."]] ke latency). **Timeout** wali galat requests **bahut dheemi**: unka alag dhyan. **Asli me /boom (500) turant** laut gaya (2ms).`,
    `**Business metrics bhi:** **orders/min**, **signups**, **payment success %**. **Technical sab theek par business gira** to bhi alarm. **Counter se** ([[orders_total{status}]]). **User ke dard** se jodo (aage **SLO**).`,
    `**Galtiyan:** (1) **Sirf CPU/memory** dekhna (user ko kya dikh raha, pata nahi). (2) **Average latency.** (3) **Kai sau panels** (kuch kaam ke nahi). (4) **Saturation na dekhna** (event loop lag, queue). (5) **Success/fail latency mila di.** (6) **Per-endpoint nahi** (ek route ki dikkat chhupi). (7) **Business signal nahi.** (8) **Naam alag-alag service me alag** (http_reqs vs requests_total).`
  ],
  code:{demo:false, src:`# RED (service ka haal)  - PromQL asli me chalaye
rate     : sum(rate(http_requests_total[5m]))
errors   : sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))
duration : histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))
by route : sum by (route) (rate(http_requests_total[5m]))

# USE (resource ka haal)  - Node
utilization (CPU)   : rate(process_cpu_user_seconds_total[1m])
saturation (loop)   : nodejs_eventloop_lag_seconds
saturation (inflight): http_requests_in_flight
memory              : process_resident_memory_bytes
DB pool             : busy / total  (utilization),  waiting requests (saturation)

# Flow:  RED me latency badhi  ->  USE me dekho kaun sa resource saturated
# Asli natije (meri API): 12 req/s, error ratio 0.083, p95 0.365 s`, note:`RED seva ka haal (rate, errors, duration), USE resource ka (utilization, saturation, errors). Pehle RED, phir USE se kaaran.`},
  mistakes:[
    `**Sirf CPU aur memory dekhna.** User ko kya dikh raha (errors, latency) pata nahi chalta; RED se shuru karo aur USE se kaaran dhundho.`,
    `**Saturation (queue, event loop lag) ko na dekhna.** Resource busy nahi dikhta par kaam intezaar me atka hota; loop lag, in-flight aur pool ka intezaar naapo.`],
  quiz:[
    {q:`RED aur USE me farak?`, a:`**RED** (Rate, Errors, Duration) **seva/requests** ka haal, user ke nazariye se. **USE** (Utilization, Saturation, Errors) **resources** (CPU, memory, pool) ka haal. Pehle RED, phir USE se kaaran.`},
    {q:`Node app ke liye saturation ke do sanket?`, a:`**Event loop lag** ([[nodejs_eventloop_lag_seconds]]) aur **in-flight requests / DB pool ka intezaar.** Ye batate ki kaam atka hua hai.`}],
  recap:`RED: Rate, Errors, Duration (services). USE: Utilization, Saturation, Errors (resources). Golden signals = latency, traffic, errors, saturation. PromQL asli me chalaye. Node USE: CPU, event loop lag, memory, pool, in-flight. Success/fail latency alag, business metrics bhi. Per-endpoint, kam par pakke signals.`,
  can:[`RED aur USE se tay kar sakte ho ki kya naapna hai.`, `Node API ke liye RED aur USE ke PromQL likh sakte ho.`]},

{ i:7, slug:'dashboards-with-grafana', icon:'layout', title:'Dashboards with Grafana',
  hook:`Gaadi ke **dashboard** par **alag-alag meter** ek nazar me. Prometheus ke paas **sankhyaein** hain par **dekhne laayak roop** nahi. **Grafana** wo **dashboard** hai: **graph, gauge, table**, jisse **ek nazar me** pata chale **sab theek hai ya nahi.** **Achha dashboard sawal ka jawab deta, sankhyaon ka dher nahi.**`,
  points:[
    `**Grafana kya hai:** **open-source dashboard aur visualization** tool. **Data sources** se jud ta: **Prometheus (metrics)**, **Loki (logs)**, **Tempo (traces)**, SQL, CloudWatch. **Ek dashboard me teeno pillars.** **Dhyan:** mere sandbox me **Grafana ka download block** tha, isliye **ise yahan chalaya nahi**; **panels ke queries Prometheus par asli me chalaye.** Baaki **verify karo.**`,
    `**Chalana (Docker, verify karo):** [[docker run -d -p 3000:3000 grafana/grafana]]; **browser:** [[http://localhost:3000]] (pehli baar [[admin/admin]], **badal do**). **Docker Compose** me **prometheus + grafana + app** saath (pichhla [[docker-compose-multi-container]]). **Production:** managed (Grafana Cloud) ya apna server, **login/SSO** zaroor.`,
    `**Data source jodna:** **Connections -> Data sources -> Prometheus**, URL [[http://prometheus:9090]] (compose me **service ka naam**), **Save & test.** **As code (provisioning):** [[grafana/provisioning/datasources/prom.yml]]: [[apiVersion: 1; datasources: [{ name: Prometheus, type: prometheus, url: http://prometheus:9090, isDefault: true }]]] (**verify karo** format). **Fayda:** har naya Grafana **bina haath ke** taiyar.`,
    `**Panel kya:** ek graph/number. **Query** (PromQL) + **visualization** (Time series, Stat, Gauge, Table, Heatmap) + **unit** (req/s, seconds, percent) + **threshold** (laal/hara). **Pehle query Prometheus UI me chalao** (asli me chalayi), **phir panel me.** **Time series** latency/rate ke liye, **Stat** ek bade number (current error %) ke liye.`,
    `**Zaroori panels (RED):** **Request rate** ([[sum by (route) (rate(http_requests_total[$__rate_interval]))]]), **Error rate %** ([[100 * sum(rate(...{status=~"5.."}[$__rate_interval])) / sum(rate(...[$__rate_interval]))]]), **p95 latency** ([[histogram_quantile(0.95, sum by (le) (rate(..._bucket[$__rate_interval])))]]). [[$__rate_interval]] Grafana ka **apne aap sahi window** chunne wala variable (scrape interval ke hisaab se; **verify karo**).`,
    `**Variables aur filters:** dashboard ke upar **dropdown**: [[$route]], [[$env]], [[$instance]]; query me [[{route=~"$route"}]]. **Ek dashboard, kai services/environments.** **Time range** (last 1h/24h) aur **refresh** (10s). **Annotations:** **deploy ke samay** line (release se **graph ke badlav ka milan**).`,
    `**Achhe dashboard ke niyam:** (1) **Upar sabse zaroori** (RED, SLO status), **neeche detail** (USE). (2) **Har panel ka title me sawal/unit** ("p95 latency (s)"). (3) **Kam panels.** (4) **Threshold ke rang** (laal = kharab). (5) **Ek dashboard ek kahani** (service overview). (6) **Link** (panel se logs/traces par). (7) **On-call ko 5 second me jawab.**`,
    `**Dashboards as code:** dashboard **JSON** hota; **git me rakho** ([[grafana/dashboards/api.json]]) aur **provisioning** se load. **Fayda:** **review, history, copy** ek environment se doosre. **Tools:** Grafana ka export, **grafonnet/Terraform** (verify karo). **UI se badlav** git se mil kar khone na dein.`,
    `**Galtiyan:** (1) **Default admin/admin** chhodna. (2) **Panel bina unit/title.** (3) **Kai sau panels**, kaam ke nahi. (4) **Galat rate window** (zyada chhoti = noisy; [[$__rate_interval]]). (5) **Average latency** panel. (6) **Dashboard sirf UI me** (git me nahi). (7) **Grafana public internet par bina login.** (8) **Query dheemi** (bahut labels/lamba range). (9) **Alert dashboard me** hi daalna (alert rules alag, agla topic).`
  ],
  code:{demo:false, src:`# docker-compose.yml  (idea; verify karo - Grafana yahan nahi chalaya)
services:
  api:        { build: ., ports: ["4100:4100"] }
  prometheus:
    image: prom/prometheus
    volumes: ["./prom.yml:/etc/prometheus/prometheus.yml"]
    ports: ["9090:9090"]
  grafana:
    image: grafana/grafana
    ports: ["3000:3000"]
    volumes: ["./grafana/provisioning:/etc/grafana/provisioning"]

# grafana/provisioning/datasources/prom.yml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus:9090
    isDefault: true

# Panels ke queries  (PromQL Prometheus par asli me chalaye; Grafana panel me yahi daalna)
Request rate  : sum by (route) (rate(http_requests_total[$__rate_interval]))
Error rate %  : 100 * sum(rate(http_requests_total{status=~"5.."}[$__rate_interval])) / sum(rate(http_requests_total[$__rate_interval]))
p95 latency   : histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[$__rate_interval])))`, note:`Grafana ka setup yahan chalaya nahi (download block), isliye compose aur provisioning verify karo. Panels ke PromQL queries asli Prometheus par chale.`},
  mistakes:[
    `**Dashboard me bahut saare panels bharna.** On-call ko 5 second me jawab nahi milta; upar RED aur SLO, neeche detail rakho aur har panel ka title aur unit do.`,
    `**Dashboard sirf UI me banana aur git me na rakhna.** Badlav khoye ya copy nahi hote; JSON ko git me rakho aur provisioning se load karo.`],
  quiz:[
    {q:`Prometheus aur Grafana ka kaam alag kaise?`, a:`**Prometheus:** metrics ikatthe karke time-series me sambhalta aur PromQL se query. **Grafana:** un queries ko **dashboard** (graph, stat, table) me dikhata; Loki/Tempo jaise aur data sources bhi jod sakta.`},
    {q:`Ek achhe API dashboard ke teen RED panels?`, a:`**Request rate** (route-wise), **error rate %**, aur **p95 latency** (histogram_quantile). Upar rakho; neeche USE (CPU, event loop lag, pool).`}],
  recap:`Grafana: dashboards, data sources (Prometheus, Loki, Tempo). Docker/compose, provisioning se datasource aur dashboards as code (verify; yahan chalaya nahi). Panel = PromQL + visualization + unit + threshold. RED panels: rate, error %, p95 ($__rate_interval). Variables, annotations. Kam panels, upar zaroori, git me JSON, admin password badlo.`,
  can:[`Grafana me Prometheus jodkar RED panels bana sakte ho.`, `Achhe dashboard ke niyam aur dashboards-as-code samjha sakte ho.`]},
];
