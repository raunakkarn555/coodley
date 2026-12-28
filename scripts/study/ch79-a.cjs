// Stage 5.3 · Chapter c5-3-1 Microservices Architecture · topics 0-3
const NOTE = 'nginx 1.24, Node 22, Python 3.13 (grpcio, requests), localhost par, is sandbox (2-core VM) me chale; sab ek hi machine par hain, isliye asli network latency, kai data-center, Kubernetes, Consul, Hystrix/Resilience4j, Istio/Linkerd NAHI chale. Service discovery wala numbers mera apna Python simulation hai (toy). ms aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'Monolith vs microservices — when to use each, strangler fig pattern',
  hook:`Monolith = **ek bada ghar** (sab code ek program), microservices = **kai chhote flat** (har kaam alag service, network se baat). Asli localhost napa: **function call 0.10 us, par HTTP hop 0.71 ms (kai hazaar guna)**; 5 service ki chain **p50 3.23 ms, p99 8.72 ms.** Availability: **5 service har ek 99.9% ho to milkar 99.50%, 10 ho to 99.00%.** **Strangler fig:** nginx se /orders/ naye service par, baaki purane monolith par; **20% canary split par 10000 me 1986 (19.9%) naye par gaye.**`,
  points:[
    `**Analogy:** monolith = joint family ka ek bada ghar: sab kuch paas, par ek kamra gira to poora ghar hila. Microservices = alag-alag flat: har family apni, par ab sabko aapas me phone karna padta.`,
    `**Monolith ke fayde:** ek deploy, ek debug, seedha function call, ek transaction. **Chhoti team aur naye product ke liye aksar behtar** (meri rai, naapi nahi).`,
    `**Microservices ke fayde:** alag-alag team alag deploy kar sake, alag scale (sirf search ko 10 guna), ek tech ka bandhan nahi, ek bug poora system nahi giraata (agar sahi design).`,
    `**Network ka daam (asli, localhost):** function call **0.10 us** (Python, 5-deep chain) vs ek HTTP hop **p50 0.71 ms, p99 2.44 ms**; 3 service ki chain **2.08 / 6.00 ms**; 5 service **3.23 / 8.72 ms.** Asli network (data-center) par aur zyada.`,
    `**Availability ka hisaab (simulation = ganit):** har service 99.9% ho to **1 service 99.90%, 5 milkar 99.50%, 10 milkar 99.00%** (0.999 ki ghaat). Zyada services, zyada jodne wale tootne ke mauke. Retry/fallback se behtar ho sakta.`,
    `**Naye masle:** service dhoondhna, partial failure, kai jagah logs, versioning, data consistency. Isliye agle pages (discovery, breaker, tracing, saga).`,
    `**Kab monolith se shuru:** product abhi samajh me nahi aaya, team chhoti. **Kab microservices:** kai team, alag scale ki zaroorat, monolith deploy dar-dar kar hota.`,
    `**Strangler fig:** purane monolith ko ek jhatke me nahi todte; **ek-ek hisse ko naye service me nikaalo**, aur beech me ek proxy raasta tay kare. Naya hisse khade hone par purana hissa murjha jaata (ped ko lipti bel jaisa).`,
    `**Asli nginx test:** **/orders/ naye service par, baaki purane monolith par** (jawab me naam dikha). Dono ek hi URL ke peeche, user ko pata nahi.`,
    `**Dheere-dheere (canary) switch (asli):** nginx split_clients se /checkout ka **20%** naye par; **10000 requests me 8014 monolith, 1986 naye (19.9%).** Rollback = percent 0 karo.`,
    `**Nahi chalaya:** asli migration, data ka batwara (page 8), kai data-center, team-structure ka asar. **Verify karo.**`,
    `**Galtiyan:** (1) **Pehle din se microservices (naya product, chhoti team).** (2) **Distributed monolith: services alag par ek saath deploy aur ek DB.** (3) **Ek jhatke ka rewrite (big bang).** (4) **Network call ko function call jaisa sasta maan lena.** (5) **Localhost latency ko asli maan lena.**`
  ],
  code:{demo:false, src:`# Real: nginx 1.24, Node 22 backends, localhost
# in-process call 0.10 us | HTTP 1 hop p50 0.71 ms | 3-chain 2.08 ms | 5-chain 3.23 ms (p99 8.72)
# availability: 5 services x 99.9% = 99.50% ; 10 services = 99.00%
# strangler: /orders/ -> new service, rest -> monolith ; 20% canary on /checkout: 1986 of 10000 to new
location /orders/ { proxy_pass http://orders; }
split_clients "$request_id" $canary { 20% "new"; * "old"; }
location /checkout { if ($canary = new) { proxy_pass http://orders; break; } proxy_pass http://old; }`, note:NOTE},
  mistakes:[
    `**Naye product me pehle din se microservices.** Network daam aur operations ka bojh bina fayde ke.`,
    `**Services alag par ek hi DB aur ek saath deploy (distributed monolith).** Dono duniya ka nuksaan.`],
  quiz:[
    {q:`Strangler fig kya hai?`, a:`**Monolith ke hisse ek-ek karke naye service par le jaana, beech me proxy raasta tay kare.**`},
    {q:`Microservices ka sabse bada daam?`, a:`**Network (latency, partial failure) aur operations ki jatilta.**`}],
  recap:`Ghar vs flat, monolith fayde, microservices fayde, network daam, availability, naye masle, kab, strangler, nginx test, canary, nahi chalaya, galtiyan.`,
  can:[`Monolith aur microservices me kab kaun, bata sakte ho.`, `Strangler fig ka tareeka samjha sakte ho.`]},

{ i:1, icon:'search', title:'Service discovery — Consul, Kubernetes DNS, service registry, health checks',
  hook:`Microservices me instances aate-jaate rehte, IP badalta rehta. **Service discovery** batata "payments service ke abhi kaun se instance zinda hain." **Consul, Kubernetes DNS maine nahi chalaye.** Mera Python simulation (5 instance, 100 req/s, ek instance 10 s par mara, 60 s): **health check har 10 s, 3 strike, client cache 30 s: 400 requests fail (6.67%)**; **har 2 s, cache 5 s: 101 fail (1.68%)**; **har 1 s, cache nahi: 20 fail (0.33%).** **Ek retry doosre instance par ho to teeno me 0 fail** (toy model).`,
  points:[
    `**Analogy:** shehar ki **phone directory** jo rozana update hoti. Dukaan band ho gayi par directory me hai to aap bekaar jaate. Discovery = directory ko taaza rakhna.`,
    `**Service registry:** ek jagah (Consul, etcd, Eureka) jahan har instance apna pata darj karta (register) aur band hone par hatata; ya health check fail par registry khud hata deti.`,
    `**Do tarike (theory, verify karo):** **client-side discovery** (client registry se list leta, khud chunta) aur **server-side** (beech me load balancer/DNS, client ko bas ek naam). Kubernetes me Service ka DNS naam aur kube-proxy ye kaam karte.`,
    `**Kubernetes DNS (docs ka daava, maine nahi chalaya):** service ko ek naam milta (jaise service.namespace.svc.cluster.local); pods badalte par naam wahi. **Consul/K8s maine install nahi kiye**, isliye neeche sab **mera apna simulation** hai.`,
    `**Health check:** registry har H sekund instance ko ping; **thr baar lagataar fail** to "unhealthy" maan kar hata de. Detection time ~ H x thr.`,
    `**Client cache/DNS TTL:** client list ko TTL tak yaad rakhta; TTL badi to **marne ke baad bhi purana instance** try hota.`,
    `**Mera sim (toy, 100 req/s, ek instance 10 s par mara):** H=10 s, thr=3, cache 30 s: registry ne **t=30 s par** hataya; **400 / 6001 requests fail (6.67%).**`,
    `**Tez setting:** H=2 s, thr=2, cache 5 s: **t=12 s par hataya, 101 fail (1.68%).** H=1 s, thr=2, **cache nahi: t=11 s, 20 fail (0.33%).**`,
    `**Retry ka asar (toy):** ek retry doosre instance par karne se teeno setting me **0 fail**; ye mera simple model (retry hamesha zinda instance par), asli me retry se load/duplicate ka khatra.`,
    `**Trade-off:** tez health check = jaldi pakad par registry/instances par load aur **galat unhealthy** (network jhatka); dheema = der tak mare instance par traffic. Tuning zaroori.`,
    `**Nahi chalaya:** Consul, etcd, Eureka, Kubernetes DNS/kube-proxy, asli instances, network partition me registry ka vyavhaar, kai data-center. **Verify karo.**`,
    `**Galtiyan:** (1) **IP hard-code karna.** (2) **Bada DNS TTL aur marne par bhi purana instance.** (3) **Health check sirf "process zinda" dekhe, dependency nahi.** (4) **Retry bina limit ke (storm).** (5) **Toy sim ko asli numbers maan lena.**`
  ],
  code:{demo:false, src:`# My own Python toy simulation (Consul / Kubernetes DNS NOT run): 5 instances, 100 req/s, one dies at t=10 s, 60 s
# health 10 s x3 strikes, cache 30 s: removed at t=30 s, 400/6001 fail (6.67%)
# health 2 s x2, cache 5 s: removed t=12 s, 101 fail (1.68%) | health 1 s x2, no cache: t=11 s, 20 fail (0.33%)
# with one retry to another instance: 0 fail in all three (toy)
view = [i for i in instances if registry_says_healthy(i)]   # client refreshes this every TTL`, note:NOTE},
  mistakes:[
    `**Bada TTL/cache rakhna.** Mere sim me 30 s cache par 6.67% requests fail.`,
    `**Health check sirf "process chal raha" dekhna.** Instance zinda par uski DB band ho sakti.`],
  quiz:[
    {q:`Service discovery ka kaam?`, a:`**Batana ki kis service ke kaun se instance abhi zinda aur kahan hain.**`},
    {q:`Der tak purane instance par traffic kyu?`, a:`**Health check ya client cache/TTL dheema; marne wale instance ko list se hatne me der.**`}],
  recap:`Directory analogy, registry, do tarike, K8s DNS, health check, TTL, sim 10 s, sim tez, retry, trade-off, nahi chalaya, galtiyan.`,
  can:[`Service registry aur health check ka kaam bata sakte ho.`, `Discovery me TTL ke trade-off samjha sakte ho.`]},

{ i:2, icon:'shield', title:'API Gateway — single entry point, routing, auth, rate limiting, SSL termination, request aggregation',
  hook:`API Gateway **ek hi darwaza**: client sirf isse baat karta, ye routing, auth, rate limit, TLS sambhalta. Asli **nginx 1.24** par: **routing /orders/ naye service par; bina API key 401, key ke saath 200; rate limit 100 r/s burst 20: 1000 tez requests me 79 pass, 921 par 429; 50 r/s se dheere bhejne par 60/60 pass.** TLS 1.3 naya connection **1.98 ms vs plain naya 0.23 ms; connection reuse par 0.19 ms.** Gateway ne **0.56 ms ko 0.88 ms** kiya (+~0.3 ms).`,
  points:[
    `**Analogy:** society ka **gate/security guard**: sab visitor wahin se; guard pehchaan (auth) dekhta, bheed (rate limit) roke, aur batata kaun sa flat (service).`,
    `**Routing (asli, nginx):** URL ke hisaab se alag backend: /orders/ naye service ko, baaki purane ko. Client ko andar ka naksha nahi pata.`,
    `**Auth (asli, simple):** gateway par X-API-Key check: **bina key 401, key=secret par 200.** Ye sirf mera saada namuna; asli me JWT/OAuth ka sahi tarika alag. (verify karo)`,
    `**Rate limiting (asli):** limit_req 100 r/s, burst 20: **1000 tez requests 0.58 s me bheji: 79 pass, 921 par 429.** Ginti ka tarka: 0.58 s x 100 + burst 20 ~ 79. **Dheere (50 r/s) 60 requests: 60 sab pass.**`,
    `**SSL termination (asli):** client se gateway tak TLS, gateway se andar plain HTTP. **TLS 1.3 naya connection har request par: p50 1.98 ms vs plain naya connection 0.23 ms** (same client); **TLS connection reuse par 0.19 ms.** Handshake ka daam naya connection par; reuse se bachta.`,
    `**Gateway ka overhead (asli):** direct backend **p50 0.56 ms** vs nginx ke through **0.88 ms** (same requests client) = **~0.3 ms extra** ek hop ka.`,
    `**Request aggregation (theory, NAHI chalaya):** gateway kai services ko bula kar ek jawab banata (mobile ko ek call). Maine ye test nahi kiya; **verify karo.**`,
    `**Kharcha:** gateway **ek single point of failure** ban sakta (kai copy rakho) aur har request ek aur hop. Business logic gateway me mat bharo.`,
    `**Kab:** bahut services aur kai client (web, mobile): ek jagah auth, limit, logging.`,
    `**Rate limit ke chunav:** IP, API key ya user par; burst ki chhoot; 429 ke saath Retry-After (docs, verify karo). Mere test me sirf IP par.`,
    `**Nahi chalaya:** Kong/Envoy/AWS API Gateway, JWT verify, kai gateway instance, WebSocket proxy, aggregation. Sab ek machine localhost par.`,
    `**Galtiyan:** (1) **Gateway me business logic bharna.** (2) **Ek hi gateway instance (SPOF).** (3) **Rate limit bina burst/bina 429 jawab ke.** (4) **TLS reuse na karna (har baar handshake).** (5) **Mere simple API key ko asli auth maan lena.**`
  ],
  code:{demo:false, src:`# Real: nginx 1.24 (limit_req, split_clients, TLS 1.3 termination), Python client, localhost
# rate limit 100 r/s burst 20: 1000 fast requests -> 79 x 200, 921 x 429 ; 50 r/s paced 60 -> 60 x 200
# TLS1.3 new conn p50 1.98 ms | plain new conn 0.23 ms | TLS reused 0.19 ms | direct 0.56 ms vs via nginx 0.88 ms
limit_req_zone $binary_remote_addr zone=rl:1m rate=100r/s;
location /limited { limit_req zone=rl burst=20 nodelay; limit_req_status 429; proxy_pass http://old; }
map $http_x_api_key $keyok { "secret" 1; default 0; }`, note:NOTE},
  mistakes:[
    `**Gateway me business logic.** Wo bottleneck aur sabka bandhan ban jaata.`,
    `**Sirf ek gateway instance.** Wahi tootne par sab band.`],
  quiz:[
    {q:`SSL termination kya?`, a:`**Gateway par TLS khol dena; andar plain HTTP (ya alag TLS).**`},
    {q:`Rate limit me burst kyu?`, a:`**Chhoti achanak bheed jhel sake, par lambe samay me limit barkarar.**`}],
  recap:`Guard analogy, routing, auth, rate limit, TLS, overhead, aggregation, kharcha, kab, chunav, nahi chalaya, galtiyan.`,
  can:[`API Gateway ke kaam bata sakte ho.`, `Rate limit aur TLS termination ka asar samjha sakte ho.`]},

{ i:3, icon:'zap', title:'Circuit breaker — Hystrix/Resilience4j — fail fast, fallback, half-open state',
  hook:`Breaker bijli ke **MCB** jaisa: downstream baar-baar fail ho to **kuch der call hi band** (fail fast), phir ek jaanch call (half-open). Mere asli test (Node backend 4 s ke liye 1 s dheema, client timeout 200 ms, 9 s run): **bina breaker: 118 requests, 20 timeout (har ek 200 ms), backend ko 118 calls; breaker ke saath: 159 requests, sirf 7 timeout, 60 fast-fail (fallback), backend ko 99 calls.** Recovery me **404 ms** lage (open window 1 s ki wajah se). Transitions: open, half, open, half, open, half, closed. **Mera apna Python breaker hai; Hystrix/Resilience4j nahi chalaye.**`,
  points:[
    `**Analogy:** ghar ka **MCB**: kuch zyada current aaya to khud trip, taaki wiring na jale. Thodi der baad aap switch dobara chalaakar dekhte.`,
    `**Teen state:** **closed** (normal, calls jaati), **open** (call roki, turant fallback), **half-open** (ek-do test call; theek to closed, fail to wapas open).`,
    `**Kyu:** dheema downstream caller ke threads/connections ko bandhe rakhta; sab dheeme ho kar poora system gir sakta (cascading failure). Breaker use jaldi "nahi" bol kar bachata.`,
    `**Mera test (asli):** backend 2 s se 6 s tak **1 s dheema**, client timeout **200 ms**, har ~50 ms ek request, 9 s. **Bina breaker:** 118 requests, **20 timeout (200 ms ke) fail**, backend ko **118 calls**.`,
    `**Breaker ke saath (5 fail par open, 1 s baad half-open):** **159 requests, 92 ok, 7 timeout, 60 fast-fail (fallback "cached"), backend ko 99 calls.** Dheeme (150 ms+) requests **20 se 7.**`,
    `**Fast-fail ka fayda:** caller ko 200 ms rukna nahi padta; **bekaar calls bachi** aur dheeme backend par bojh kam (usse ubharne ka mauka).`,
    `**Recovery ka daam (asli):** backend theek hone ke **404 ms baad** pehla safal jawab, kyunki breaker open window me tha. Window chhota = jaldi wapas par bar-bar test call.`,
    `**Transitions (asli):** open, half, open, half, open, half, closed: breaker ne half-open me test fail hone par wapas open kiya (jab tak backend theek nahi hua).`,
    `**Fallback ke chunav:** purana cached jawab, default value, ya saaf error. Fallback ko bhi **jaanchna** padta (galat purana data dikhaana nuksaan ban sakta).`,
    `**Tuning:** fail threshold, open ka samay, half-open me kitni test calls, timeout. Bahut sensitive = galat trip; sust = der se bachaav.`,
    `**Seema:** mera client **ek-ek karke (sequential)** request bhejta tha, isliye bina-breaker ki request ginti kam (118 vs 159); asli me kai concurrent calls. **Hystrix, Resilience4j, bulkhead, retry+jitter** maine nahi chalaye. **Verify karo.**`,
    `**Galtiyan:** (1) **Timeout hi na lagana (breaker se pehle zaroori).** (2) **Fallback me purana galat data chupchaap dikhana.** (3) **Open window bahut lamba (der se recovery).** (4) **Har downstream ke liye ek hi breaker.** (5) **Breaker ke state ko monitor na karna.**`
  ],
  code:{demo:false, src:`# Real: Node backend (down 2-6 s = 1 s slow), my own Python breaker (Hystrix/Resilience4j NOT run), client timeout 200 ms, ~20 req/s, 9 s
# no breaker  : 118 requests, 20 timeouts, backend calls 118
# with breaker: 159 requests, ok 92, 7 timeouts, 60 fast-fail, backend calls 99, first success 404 ms after recovery
# transitions: open, half, open, half, open, half, closed
if state == 'open' and now - opened_at >= open_s: state = 'half'
try: r = call(timeout=0.2); state = 'closed' if state == 'half' else state
except Exception: fails += 1; state = 'open' if (state == 'half' or fails >= 5) else state`, note:NOTE},
  mistakes:[
    `**Breaker lagana par timeout na lagana.** Dheema backend phir bhi threads rok leta.`,
    `**Fallback me galat purana data.** Fallback ka asar sochna padta.`],
  quiz:[
    {q:`Half-open me kya hota?`, a:`**Kuch test calls jaati; safal to closed, fail to wapas open.**`},
    {q:`Breaker kya bachata?`, a:`**Dheeme downstream par bekaar calls aur caller ke threads, cascading failure se.**`}],
  recap:`MCB analogy, teen state, kyu, test bina breaker, breaker ke saath, fast-fail, recovery, transitions, fallback, tuning, seema, galtiyan.`,
  can:[`Circuit breaker ke teen state samjha sakte ho.`, `Fail fast ka fayda bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
