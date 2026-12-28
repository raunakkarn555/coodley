// Stage 5.3 · Chapter c5-3-1 Microservices Architecture · topics 4-7
const NOTE = 'nginx 1.24 (hand-made sidecar), OpenTelemetry Python SDK, grpcio, RabbitMQ 3.12.1, PostgreSQL 16 asli, is sandbox (2-core VM) me, sab ek machine par localhost; asli Istio/Linkerd, Jaeger/Zipkin, Kubernetes, kai machine ka network NAHI chale. Discovery/outage wale kuch numbers mere apne toy simulation/scripts hain. ms aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'layers', title:'Service mesh — Istio, Linkerd — sidecar proxy, mTLS, observability, traffic management',
  hook:`Service mesh me har service ke saath ek **sidecar proxy** baithta jo uska poora network traffic sambhalta (mTLS, retry, metrics). **Istio/Linkerd maine nahi chalaye;** maine **do nginx ko haath se sidecar** banaya aur mTLS lagayi. Asli napa: **direct app p50 0.63 ms, 2 plain sidecars se 1.17 ms, 2 sidecars ke beech mTLS ke saath 1.30 ms.** **mTLS ne bina certificate wale ko 400 diya, mesh-CA ke certificate wale ko 200, khud-banaye (rogue) certificate wale ko 400.** Har request par **naya mTLS connection: 4.34 ms vs naya plain 0.13 ms.**`,
  points:[
    `**Analogy:** har flat ke darwaze par ek **personal guard (sidecar)**. Flat ki family guard se hi baat karti; guard doosre guard se pehchaan dikha kar (mTLS) baat karta, aur aane-jaane ka register bhi rakhta.`,
    `**Sidecar proxy:** har service pod ke saath ek chhota proxy (Istio me Envoy). App ko kuch nahi pata; traffic proxy se guzarta. App ka code nahi badalna padta.`,
    `**mTLS (mutual TLS):** dono taraf certificate; server bhi client ko pehchaanta. Isse **service-to-service** traffic encrypt aur "sirf mesh ki service hi bol sake."`,
    `**Mera hand-made test (asli, nginx):** sidecar A (plain) to sidecar B, ya A se B tak mTLS. **Latency (n=1000, localhost): direct 0.63 ms (p99 2.66), 2 plain sidecars 1.17 ms (3.09), mTLS wale 1.30 ms (2.90).**`,
    `**Noise ka sach:** ek pehle run me mTLS wala (1.12 ms) plain sidecars (1.30 ms) se **tez** nikla; yaani dono ke beech ka farq **noise ke andar**. Pakka: **sidecar ke do hop ~0.5-0.7 ms jodte** (mere localhost par).`,
    `**mTLS ki pehchaan (asli):** bina client certificate: **400 "No required SSL certificate"**; mesh-CA se sign certificate: **200**; **khud ka self-signed (rogue) certificate: 400.** Yaani sirf CA ke bharose wale andar.`,
    `**Naya connection ka daam (asli):** **har request par naya mTLS connection p50 4.34 ms vs naya plain connection 0.13 ms.** Connection reuse (keep-alive) zaroori.`,
    `**Mesh kya deta (docs ka daava, verify karo):** mTLS auto, retries/timeouts/breaker config se, traffic split (canary), metrics/trace har hop ke. **Control plane** certificate baantta aur policy sidecars tak pahunchata.`,
    `**Mesh kya lagata:** har pod me extra proxy (CPU/memory), ek aur hop, naya control plane sambhalna, debug ki nayi parat. Chhoti services par aksar bhaari (meri rai, naapi nahi).`,
    `**Nahi chalaya:** Istio, Linkerd, Envoy, certificate rotation, control plane, Kubernetes, retries/traffic-split policy. Mera sidecar sirf nginx ka namuna.`,
    `**Galtiyan:** (1) **Mesh bina zaroorat ke lagana.** (2) **mTLS me certificate rotation ka plan na hona.** (3) **Har request par naya connection.** (4) **Sidecar ke resource ko ginti me na lena.** (5) **Mere nginx numbers ko Istio ka overhead maan lena.**`
  ],
  code:{demo:false, src:`# Real: 2 nginx 1.24 as hand-made sidecars + mTLS (my own CA via openssl); Istio/Linkerd NOT run; localhost
# direct 0.63 ms | 2 plain sidecars 1.17 ms | 2 sidecars with mTLS 1.30 ms (earlier run: 0.60 / 1.30 / 1.12 -> difference is noise)
# no client cert -> 400 | CA-signed cert -> 200 | rogue self-signed cert -> 400 ; new mTLS conn per request 4.34 ms vs plain 0.13 ms
ssl_client_certificate /pki/ca.pem; ssl_verify_client on;     # sidecar B: require client cert
proxy_ssl_certificate /pki/a.pem; proxy_ssl_verify on;        # sidecar A: present its cert`, note:NOTE},
  mistakes:[
    `**Mesh ko bina zaroorat ke lagana.** Har pod me extra proxy aur ek hop; mere test me ~0.5-0.7 ms.`,
    `**Naya mTLS connection har request par.** 4.34 ms vs 0.13 ms; keep-alive rakho.`],
  quiz:[
    {q:`mTLS me kya alag?`, a:`**Dono taraf certificate; server bhi client ko verify karta.**`},
    {q:`Sidecar proxy kya?`, a:`**Har service ke saath ka proxy jo uska network traffic sambhalta (mTLS, retry, metrics).**`}],
  recap:`Guard analogy, sidecar, mTLS, hand-made test, noise, pehchaan, naya connection, mesh kya deta, kya lagata, nahi chalaya, galtiyan.`,
  can:[`Service mesh aur sidecar ka kaam samjha sakte ho.`, `mTLS ka matlab bata sakte ho.`]},

{ i:5, icon:'search', title:'Distributed tracing — OpenTelemetry, Jaeger, Zipkin — trace ID propagation, spans',
  hook:`Ek user request 3-4 services se guzarti; tracing batata **kahan kitna waqt gaya.** Mera asli test (OpenTelemetry Python SDK, 3 services HTTP se jude, memory exporter): **propagation ke saath 6 spans, 1 hi trace id; propagation band karne par 6 spans par 4 alag trace id (trace toot gaya).** Header: **traceparent: 00-<trace-id>-<span-id>-03.** Overhead: **bina tracing p50 4.12 ms, 100% sampling 4.55 ms, 10% sampling 4.81 ms** (noise ke andar). **Jaeger/Zipkin maine nahi chalaye.**`,
  points:[
    `**Analogy:** courier ka **tracking number**: parcel kai godown se guzarta, har godown (service) us number par apni entry (span) likhta. Ek number se poori yatra dikhti.`,
    `**Trace aur span:** **trace** = ek request ki poori yatra; **span** = us me ek kaam (kisi service ka handler, ek downstream call) jiska start/end time hai.`,
    `**Trace ID propagation:** pehli service trace id banati; har agli call ke HTTP header me wahi id bheji jaati. Standard header **traceparent (W3C)**: version-traceid-spanid-flags.`,
    `**Mera test (asli, OpenTelemetry SDK):** client, gateway, orders, payments: **6 spans, 1 trace id.** Span ka ped dikha: client request, gateway handle, gateway call next, orders handle, orders call next, payments handle (har ek kuch ms).`,
    `**Header (asli):** **traceparent: 00-23c4aa79...-e18f3395...-03** (maine chhota dikhaya; 32 hex trace id, 16 hex span id).`,
    `**Propagation band (asli):** header na bhejne par **6 spans par 4 alag trace id**: har service ki apni adhoori kahani, jodna mushkil. Isliye **har hop par inject/extract zaroori.**`,
    `**Overhead (asli, 3 services, 300 requests):** bina tracing **p50 4.12 ms (p99 8.14)**; 100% sampling **4.55 ms (8.56)**; 10% sampling **4.81 ms.** Teeno **noise ke andar**; ye ek chhote toy chain par, bhaari load par asar alag ho sakta.`,
    `**Sampling:** sab trace rakhna mehnga; **10% sampling (TraceIdRatioBased) par 300 me ~29 trace (174 spans, 6 span per trace) rakhe gaye** (~9.7%). Mera exporter memory me tha, Jaeger me bhejna nahi.`,
    `**Kya dikhta:** dheema hissa (kaun si service/call), error kahan, kaun kisko bulata (dependency map). Logs me trace id jodo to ek request ke log mil jaate.`,
    `**Jaeger/Zipkin:** spans jama karne aur dikhaane wale backends (docs ka daava, verify karo). **Maine unhe nahi chalaya**; SDK ka exporter bas memory me tha.`,
    `**Nahi chalaya:** Jaeger/Zipkin/Tempo, OTel Collector, kai language ke SDK, async queue ke across propagation, baggage, bahut load. Header W3C standard; baaki docs.`,
    `**Galtiyan:** (1) **Kisi ek service me header aage na bhejna (trace tootna).** (2) **100% sampling bhaari traffic par.** (3) **Logs me trace id na jodna.** (4) **Queue/async hop par propagation bhool jaana.** (5) **Mere chhote toy overhead ko production maan lena.**`
  ],
  code:{demo:false, src:`# Real: OpenTelemetry Python SDK, 3 HTTP services in one process (memory exporter; Jaeger/Zipkin NOT run), localhost
# propagation ON: 6 spans, 1 trace id | OFF: 6 spans, 4 trace ids
# p50: no tracing 4.12 ms | 100% sampled 4.55 ms | 10% sampled 4.81 ms (all within noise) ; 10%: 174 spans ~29 of 300 traces
# traceparent: 00-<32 hex trace-id>-<16 hex span-id>-03
h = {}; propagate.inject(h); requests.get(next_url, headers=h)      # caller
ctx = propagate.extract(dict(request.headers))                       # callee
with tracer.start_as_current_span('orders handle', context=ctx): ...`, note:NOTE},
  mistakes:[
    `**Ek hop par header aage na bhejna.** Mere test me propagation band hone par 4 alag trace id.`,
    `**Sab trace 100% rakhna bhaari traffic par.** Sampling se kharcha ghatao.`],
  quiz:[
    {q:`Trace id kaise aage jaati?`, a:`**HTTP header (traceparent) me; har service use extract karke apni agli call me inject karti.**`},
    {q:`Span kya hai?`, a:`**Trace ka ek kaam (service handler ya call) jiska start/end time hai.**`}],
  recap:`Tracking number analogy, trace-span, propagation, mera test, header, propagation band, overhead, sampling, kya dikhta, Jaeger, nahi chalaya, galtiyan.`,
  can:[`Trace, span aur trace id propagation samjha sakte ho.`, `Sampling ka karan bata sakte ho.`]},

{ i:6, icon:'swap', title:'Inter-service communication — synchronous (HTTP/gRPC) vs asynchronous (message queue)',
  hook:`Do service kaise baat karein: **sync** (phone: jawab tak ruko) ya **async** (chitthi/queue). Mera asli test (email service 3 s ke liye band, client timeout 200 ms, ~10 s, 100 orders): **sync: 85 ok, 15 fail; async (RabbitMQ): 100/100 accept, saari 100 emails baad me gayi, delivery lag p50 11 ms, max 3041 ms.** **HTTP vs gRPC: ek hop p50 gRPC 0.45 ms, HTTP 0.68 ms**, par **dono ke server alag stack (Python vs Node)**, isliye seedhi tulna nahi.`,
  points:[
    `**Analogy:** **phone call** (sync): dusre ne uthaya tabhi baat, nahi uthaya to aap atke. **Chitthi/SMS** (async): bhej kar aap aage badho, wo jab dekhe tab padhe.`,
    `**Sync (HTTP/gRPC):** caller jawab ka intezaar karta. Saral, turant jawab (balance dikhao). Par **downstream band to caller par asar** aur latency judti.`,
    `**Async (queue):** caller msg queue me daal kar aage; downstream apni raftaar se. Downstream band bhi ho to kaam jama. (pichhla chapter dekho)`,
    `**Outage test (asli):** email service **3 s band** (dheema, client timeout 200 ms), ~10 s me 100 orders. **Sync: 85 order ok, 15 fail** (order ke saath email call jodna). Order ki latency p50 1.8 ms, par outage me **200 ms ka timeout** tak.`,
    `**Async (asli, RabbitMQ durable queue):** **100/100 orders accept** (publish p50 0.19 ms, max 0.6 ms). Email consumer ne band ke dauran retry (nack, requeue) kiya; **baad me saari 100 emails gayi**; **delivery lag p50 11 ms, max 3041 ms** (outage ka asar).`,
    `**Seekh:** jo kaam **user ko turant nahi chahiye** (email, analytics) async karo; jo jawab ke liye chahiye (payment ka natija) sync ya async ke saath status.`,
    `**HTTP vs gRPC (asli, par seedhi tulna nahi):** gRPC unary (Python server, raw bytes, protobuf nahi) **p50 0.45 ms, p99 0.99**; HTTP (Node server) **0.68 / 1.51.** Server alag stack, isliye "gRPC tez" nahi kehte. gRPC ke fayde (typed, binary, streaming) docs ke daave, verify karo.`,
    `**Availability (ganit):** sync chain me har service sab par asar: 5 service har ek 99.9% to **99.50%**; async me upstream ko downstream ki availability seedhi nahi chubhti.`,
    `**Async ka daam:** consistency der se (eventually), duplicate/order ka dhyan (idempotency), debug mushkil (trace queue ke paar), queue khud ek system.`,
    `**Mix:** aksar dono: user ka jawab sync, baaki kaam async event se (pichhle chapter ka outbox/saga).`,
    `**Nahi chalaya:** gRPC streaming, protobuf schema evolution, kai instance par load balancing, backpressure, retries ka storm. Ek machine localhost par.`,
    `**Galtiyan:** (1) **Sab kuch sync chain me (ek band to sab band).** (2) **Sab kuch async (jawab chahiye wahan bhi).** (3) **Sync call me timeout/retry/breaker na lagana.** (4) **Async me idempotency bhoolna.** (5) **HTTP vs gRPC ko alag-alag stack par tulna.**`
  ],
  code:{demo:false, src:`# Real: Node flaky backend (down 3 s), RabbitMQ 3.12.1, ~10 s, 100 orders, client timeout 200 ms
# sync HTTP: 85 ok / 15 failed | async queue: 100/100 accepted, 100 emails processed, lag p50 11 ms max 3041 ms
# 1 hop p50: gRPC (Python server, raw bytes) 0.45 ms vs HTTP (Node server) 0.68 ms  -> different stacks, NOT a fair comparison
requests.get(email_url, timeout=0.2)                       # sync: order fails if email is down
channel.basic_publish('', 'email', body, pika.BasicProperties(delivery_mode=2))   # async: order accepted`, note:NOTE},
  mistakes:[
    `**Sab kuch sync chain me.** Mere test me email band hone se 15 orders fail.`,
    `**gRPC ko HTTP se tez maan lena alag server stack par napkar.** Seedhi tulna nahi.`],
  quiz:[
    {q:`Async kab behtar?`, a:`**Jab kaam user ko turant nahi chahiye aur downstream band ho to bhi order accept karna ho.**`},
    {q:`Async ka daam?`, a:`**Eventual consistency, duplicate/order ka dhyan, debug mushkil.**`}],
  recap:`Phone vs chitthi, sync, async, outage test, async test, seekh, HTTP vs gRPC, availability, daam, mix, nahi chalaya, galtiyan.`,
  can:[`Sync aur async ka farq aur chunav bata sakte ho.`, `Outage me dono ka behavior samjha sakte ho.`]},

{ i:7, icon:'box', title:'Data isolation — each service owns its data — no shared database',
  hook:`Microservices ka niyam: **har service ka apna data**, doosri service uski table ko seedha nahi chhoo sakti, sirf API se. Asli PostgreSQL 16 test: **shared DB me users team ne column rename kiya to orders team ki query toot gayi ("column u.name does not exist")**; **FK ne shared DB me user delete roka, alag DB me user 5 delete hua aur 10 orders orphan bache.** 100 orders + user names: **shared join 16.33 ms, alag DB me N+1 (100 queries) 22.47 ms, 1 batched query 11.84 ms** (ek machine par, asli network nahi).`,
  points:[
    `**Analogy:** har flat ka apna **almari-locker**. Padosi seedha aapki almari nahi kholta; maange to aap hi dete (API). Nahi to aap kuch badlo to padosi ka saaman gum.`,
    `**Shared DB ka masla (asli):** users team ne **column name se full_name** kiya; orders team ki query turant **"column u.name does not exist"** se fail. Dono teams DB se bandhi (coupling), alag deploy ka fayda gaya.`,
    `**Niyam:** service ka data sirf wahi service badle/padhe; baaki **uski API ya uske events** se. Schema andar ki baat.`,
    `**Data ka alag DB (asli):** orders_db aur users_db alag. **Isolation ke baad FK nahi:** user 5 delete hone par **orders me 10 rows ab bhi user 5 ko point (orphan)**; shared DB me FK ne delete **roka** tha. Is consistency ko ab **events/saga** se sambhalna.`,
    `**Join ka kya:** alag DB me SQL join nahi. Tarike: (1) **API composition** (alag se bulaakar jodna) (2) **replica copy / events se local read-model** (CQRS, pichhle chapter).`,
    `**N+1 (asli, ek machine, 10 lakh orders, 1 lakh users):** 100 orders ke user naam: **shared join 16.33 ms; do DB me N+1 (100 alag query) 22.47 ms; ek batched query (id = any) 11.84 ms.**`,
    `**Padhna sahi se:** yahan sab **ek hi machine par**, to N+1 ke 100 round trip **sasta** dikha. **Asli network par har call ~ms, 100 calls bahut bhaari**; isliye batch karo. Join vs batch ka farq mere query ke shape ka bhi, seedha "join dheema" mat padho.`,
    `**Asli sach ka dar:** alag DB hone ka matlab alag **transaction nahi** (saga), alag **backup/restore**, alag **reporting** (data jama karna).`,
    `**Kab shared DB chal jaata:** chhoti team, ek hi deploy; tab microservices ka fayda wahin nahi. (meri rai, naapi nahi)`,
    `**Chhoti chhoot:** "alag DB server" zaruri nahi; **alag schema + alag credentials** bhi ek hi server par isolation de sakte (theory, maine nahi chalaya).`,
    `**Nahi chalaya:** asli kai-machine network, API composition ki latency, CDC/replica read-models, alag DB engines (polyglot), backup/restore, GDPR delete. **Verify karo.**`,
    `**Galtiyan:** (1) **Services alag par ek hi DB (distributed monolith).** (2) **Doosri service ki table me seedha SQL.** (3) **N+1 API calls network par.** (4) **Orphan data ka koi plan na hona.** (5) **Ek machine ke ms ko asli maan lena.**`
  ],
  code:{demo:false, src:`-- Real: PostgreSQL 16, 1,000,000 orders, 100,000 users, one machine (no network between 'services')
-- shared DB, users team renames name -> full_name: orders query fails: column u.name does not exist
-- separate DBs: delete user 5 succeeds, 10 orders still point to user 5 (no cross-DB FK)
-- 100 orders + user names: shared join 16.33 ms | separate DBs N+1 22.47 ms | separate DBs 1 batched query 11.84 ms
select id, name from users where id = any(:ids);      -- batch lookup in the users service's own DB`, note:NOTE},
  mistakes:[
    `**Doosri service ki table se seedha SQL.** Unka rename mere test me turant toot gaya.`,
    `**Network par N+1 calls.** Ek machine par sasta dikha par asli network par bhaari; batch karo.`],
  quiz:[
    {q:`Data isolation ka niyam?`, a:`**Har service apna data rakhe; baaki sirf uski API ya events se.**`},
    {q:`Alag DB me FK kyu nahi?`, a:`**Do alag DB ke beech DB-level FK nahi hota; consistency events/saga se.**`}],
  recap:`Almari analogy, shared DB masla, niyam, alag DB, join ka hal, N+1, sahi padhna, asli dar, kab shared, schema, nahi chalaya, galtiyan.`,
  can:[`Data isolation aur uska daam bata sakte ho.`, `Cross-service join ke tarike samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
