// Stage 7.2 · Chapter c7-2-4 Application Layer — DNS, HTTP, HTTPS & TLS · topics 0-5
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 + dnspython 2.9.2, nginx 1.24, curl 8.5.0, openssl 3.0.13): apna toy DNS hierarchy 127.0.0.1 par (root 5301 -> test. 5302 -> coodley.test. 5303) dnspython se, iterative resolver cache ke saath; apna nginx (HTTPS/HTTP2) + apni toy CA (coodley.test); curl se headers/redirect/ETag/cookies/h2; raw socket HTTP/1.1; bahar ke 3 sites (pypi.org, registry.npmjs.org, files.pythonhosted.org) par curl -v. ZAROORI SEEMA: is VM se internet ek sandbox proxy se jata hai: bahar ke sites ka TLS certificate asli site ka nahi, proxy ka (issuer: O=Anthropic, CN=Egress Gateway SDS Issuing CA) dikhta hai; HTTP response headers asli server ke hain par proxy ke raste se aaye; DNS bhi proxy karti. example.com aur google.com proxy ne block kiye (403), dig/nslookup nahi hain, mera apna domain nahi hai. Mera bug: nginx ke 5 s proxy cache me /state purana (counter 0) dikha jabki asli 4 tha; SSE timing print buffering se galat nikla. Maine QUIC/HTTP3 (curl me support nahi), Let\'s Encrypt, asli browser (CORS/same-origin/mixed content), asli internet DNS trace nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'globe', title:'DNS — hierarchy, resolvers, record types (A, AAAA, CNAME, MX, TXT, NS)',
  hook:`DNS naam ko IP me badalta. Ye ek **hierarchy** hai: root, phir TLD (jaise .com), phir us domain ka authoritative server. **Maine apna chhota nakli hierarchy banaya (3 servers: root, "test." TLD, coodley.test authoritative) aur dnspython se resolve kiya: 3 sawal (root se referral, TLD se referral, authoritative se jawab) -> 203.0.113.10.** Ye asli internet DNS nahi, mera toy hai.`,
  points:[
    `**Analogy:** phone directory: pehle desh ka code (root), phir shehar (TLD), phir mohalle ka dukandaar (authoritative).`,
    `**Hierarchy (mera toy, asli code):** root (port 5301) ne bataya "test. ke liye ns.test. se poochho"; test. (5302) ne bataya "coodley.test. ke liye ns1.coodley.test. se poochho"; auth (5303) ne jawab diya.`,
    `**Resolver ka kaam:** aapke liye ye sab sawal poochhta (mera Python resolver 3 queries bhejta).`,
    `**A record (asli, toy):** coodley.test. A 203.0.113.10, TTL 60.`,
    `**AAAA (asli, toy):** 2001:db8::10: IPv6 address.`,
    `**CNAME (asli, toy):** www.coodley.test. CNAME coodley.test.: jawab me CNAME aur uske saath A dono aaye.`,
    `**MX (asli, toy):** 10 mail.coodley.test. (email server, 10 = priority).`,
    `**TXT aur NS (asli, toy):** TXT "v=spf1 -all"; NS ns1.coodley.test. (TTL 86400).`,
    `**Na-maujood naam (asli, toy):** nope.coodley.test. par rcode NXDOMAIN.`,
    `**Wire size (asli):** mera query 30 byte, jawab 46 byte: UDP ke chhote datagram (pichhle chapter ka UDP).`,
    `**Mera sandbox note:** is VM me dig/nslookup nahi aur internet DNS proxy ke raste; maine asli internet ka DNS trace nahi chalaya.`,
    `**Galtiyan:** (1) **DNS ko ek hi server samajhna.** (2) **CNAME ko IP maanna (wo doosra naam hai).** (3) **Mere toy ko asli DNS ka poora roop maanna (DNSSEC, recursion flags nahi).** (4) **NXDOMAIN ko server down maanna.**`],
  code:{demo:false, src:`# My toy (dnspython, 127.0.0.1): root 5301 -> test. 5302 -> coodley.test. 5303
referral: ask test. NS -> ns.test. ; referral: ask coodley.test. NS -> ns1.coodley.test.
answer: coodley.test. A 203.0.113.10 ttl 60 | queries sent: 3
AAAA 2001:db8::10 | MX 10 mail.coodley.test. ttl 3600 | TXT "v=spf1 -all" | NS ns1.coodley.test. ttl 86400
www.coodley.test. CNAME coodley.test. + A 203.0.113.10 ; nope.coodley.test. -> NXDOMAIN
wire: query 30 B, response 46 B`, note:NOTE},
  mistakes:[
    `**CNAME ko IP maanna.** Wo ek naam se doosre naam ka alias hai.`,
    `**Mere toy ko poora DNS maanna.** DNSSEC, caching of delegation, recursion nahi hain.`],
  quiz:[
    {q:`Mere toy me coodley.test. ke liye kitne queries gaye?`, a:`**3 (root, TLD, authoritative).**`},
    {q:`MX record kis ke liye?`, a:`**Email server ka pata (priority ke saath), jaise 10 mail.coodley.test.**`}],
  recap:`Directory analogy, hierarchy, resolver, A, AAAA, CNAME, MX, TXT/NS, NXDOMAIN, wire size, sandbox note, galtiyan.`,
  can:[`DNS hierarchy samjha sakte ho.`, `Record types ka kaam bata sakte ho.`]},

{ i:1, icon:'clock', title:'DNS caching, TTL and propagation',
  hook:`Resolver jawab yaad rakhta jab tak **TTL** (time to live) khatam na ho. **Mera toy test: cold cache me 3 queries, wahi naam dobara 0 queries (cache HIT, TTL 60 s). Record ko 2 s TTL par badalkar naya IP (203.0.113.99) kiya: turant baad cache ne purana 203.0.113.10 hi diya; TTL khatam hone ke baad naya mila.** "Propagation" asal me purane caches ka expire hona hai.`,
  points:[
    `**Analogy:** dukaan ka purana menu card: jab tak naya na chhape, log purana dekhte.`,
    `**Cache kyun:** har baar root se poochhna dheema aur bhaari.`,
    `**TTL:** seconds me: record kitni der yaad rakha jaye (mera toy A: 60; NS: 86400; MX/TXT: 3600).`,
    `**Mera cache test (asli):** 1st: 3 queries; 2nd: "cache HIT ... ttl left 60 s", 0 queries.`,
    `**Record badalna (asli):** TTL 2 s par A badla 203.0.113.10 se 203.0.113.99: turant baad resolver ne purana dikhaya (stale).`,
    `**TTL ke baad (asli):** 2.2 s ruka: naya 203.0.113.99 mila, 3 queries.`,
    `**Propagation ka matlab:** koi alag "failne" wali cheez nahi; alag-alag resolvers me purane TTL ka alag-alag samay par khatam hona.`,
    `**Practical (theory):** badlav se pehle TTL ghatao, badlav ke baad badhao.`,
    `**Mere toy ki seema:** maine sirf final answer cache kiya; asli resolvers delegation (NS) bhi cache karte, isliye unke baad ke queries 3 nahi 1 hote. Mere har naye type par 3 queries is wajah se.`,
    `**Negative caching (theory):** NXDOMAIN bhi kuch der yaad rehta; maine nahi chalaya.`,
    `**Nahi chalaya:** asli resolver (8.8.8.8), browser/OS cache, TTL ignore karne wale. **Verify karo.**`,
    `**Galtiyan:** (1) **Badlav turant sab jagah dikhne ki ummeed.** (2) **TTL ko record ki zindagi maanna (wo cache ki).** (3) **Lamba TTL rakhkar jaldi badlav ka sochna.** (4) **Apne toy ke 3 queries ko asli resolver ka maanna.**`],
  code:{demo:false, src:`# My toy resolver (cache by name+type, TTL honoured)
cold: queries sent 3 | again: cache HIT for coodley.test. A, ttl left 60 s, queries 0
TTL=2 s, A 203.0.113.10 cached ; zone changed to 203.0.113.99
right after change: cache still 203.0.113.10 (stale) ; after 2.2 s: 203.0.113.99, queries 3
# toy does not cache NS delegations (real resolvers do)`, note:NOTE},
  mistakes:[
    `**Badlav turant dikhne ki ummeed.** Purane caches TTL tak purana dete.`,
    `**TTL ko record ki zindagi maanna.** Wo cache ke liye hai.`],
  quiz:[
    {q:`Mere test me TTL ke andar record badalne par cache ne kya diya?`, a:`**Purana IP (203.0.113.10), TTL ke baad naya (203.0.113.99).**`},
    {q:`DNS propagation asal me kya?`, a:`**Alag-alag caches ke TTL ka expire hona.**`}],
  recap:`Menu analogy, cache kyun, TTL, cache test, badlav, TTL ke baad, propagation, practical, toy seema, negative cache, nahi chalaya, galtiyan.`,
  can:[`TTL aur caching samjha sakte ho.`, `Propagation ka sach bata sakte ho.`]},

{ i:2, icon:'monitor', title:'HTTP/1.1 — methods, status codes, headers, keep-alive',
  hook:`HTTP text me sawal-jawab: request line (method, path, version), headers, body. **Mera raw socket test: GET /api/who HTTP/1.1 + Host header -> 200; usi TCP connection par dusra request bhi chala (keep-alive); Host header ke bina nginx ne 400 Bad Request diya. curl se 3 requests ek hi connection par (Re-using existing connection x2).** Asli status codes jo maine dekhe: 101, 200, 201, 204, 301, 304, 400, 403, 404.`,
  points:[
    `**Analogy:** counter par parchi: kya chahiye (method), kahan (path), kiske liye (Host).`,
    `**Request (asli):** GET /api/who HTTP/1.1, Host: coodley.test, blank line.`,
    `**Response (asli):** HTTP/1.1 200 OK, Server, Date, Content-Type, Content-Length: 55, Connection: keep-alive.`,
    `**Keep-alive (asli):** dusra request usi socket par chala aur HTTP/1.1 200 OK aaya: nayi TCP connection nahi.`,
    `**curl (asli):** 3 URLs: "Re-using existing connection" 2 baar, "Connected to" 1 baar.`,
    `**Host header zaroori (asli):** Host ke bina request par nginx ne 400 Bad Request diya.`,
    `**Methods:** GET (padhna), POST (banana/action), PUT (poora badalna), PATCH (hissa), DELETE; mera test: POST -> 201, PUT/PATCH/DELETE -> 200.`,
    `**Status codes jo dekhe (asli):** 101 (WebSocket), 200, 201 (POST), 204 (CORS preflight), 301 (redirect), 304 (ETag), 400 (Host nahi), 403 (mera nginx permission galti se), 404 (pypi files).`,
    `**Redirect (asli):** http://pypi.org -> 301, Location: https://pypi.org/; mera nginx: 8080 -> 301 -> https://coodley.test:8443.`,
    `**Mera bug (nginx 403):** pehli baar nginx worker ko meri folder padhne ki permission nahi thi, 403 aaya; user root karke theek kiya.`,
    `**Nahi chalaya:** chunked upload, pipelining, Range requests, 100-continue. **Verify karo.**`,
    `**Galtiyan:** (1) **Har request par nayi connection maanna (keep-alive hai).** (2) **403 aur 401 ko ek maanna.** (3) **Host header bhoolna.** (4) **HTTP ko binary maanna (1.1 text hai).**`],
  code:{demo:false, src:`# My raw socket to nginx (port 8081)
GET /api/who HTTP/1.1 + Host: coodley.test -> HTTP/1.1 200 OK ... Content-Length: 55 | Connection: keep-alive
2nd GET on the same TCP connection -> HTTP/1.1 200 OK
GET without Host -> HTTP/1.1 400 Bad Request
curl 3 URLs: Connected to x1, Re-using existing connection x2
http://pypi.org -> 301 Location: https://pypi.org/ (via sandbox proxy)`, note:NOTE},
  mistakes:[
    `**Host header bhoolna.** HTTP/1.1 me zaroori hai; mere test me 400 aaya.`,
    `**Har request par nayi connection maanna.** Keep-alive me ek hi chalti.`],
  quiz:[
    {q:`Host ke bina request par kya hua?`, a:`**400 Bad Request (mere nginx ne).**`},
    {q:`Keep-alive ka saboot mere test me?`, a:`**Dusra request usi TCP connection par chala (curl: Re-using existing connection).**`}],
  recap:`Parchi analogy, request, response, keep-alive, curl, Host, methods, status codes, redirect, mera nginx bug, nahi chalaya, galtiyan.`,
  can:[`HTTP request/response padh sakte ho.`, `Keep-alive samjha sakte ho.`]},

{ i:3, icon:'tag', title:'Cookies, sessions, caching headers (Cache-Control, ETag)',
  hook:`HTTP bhoolne wala hai; **cookie** browser ko yaad rakhne ko deta. Caching me **Cache-Control** (kitni der) aur **ETag** (version). **Asli: mera backend ne Set-Cookie: sid=abc123; Path=/; HttpOnly; Max-Age=60; SameSite=Lax diya, curl ne jar me rakha aur agle request me bheja ("welcome back"). npm registry: Cache-Control: public, max-age=300, ETag, aur If-None-Match bhejne par 304. Mera nginx static file: ETag "6b0d70e8-698b" par 304.**`,
  points:[
    `**Analogy:** cookie = dukaan ki token parchi: agli baar dikhao to pehchan lete.`,
    `**Set-Cookie (asli, mera backend):** sid=abc123; Path=/; HttpOnly; Max-Age=60; SameSite=Lax.`,
    `**Cookie jar (asli, curl):** sid abc123 coodley.test ke liye save (HttpOnly flag ke saath).`,
    `**Session:** server sid se apna data dhundhta; cookie me sirf id (theory).`,
    `**Cache-Control (asli):** pypi simple page: max-age=600, public; npm: public, max-age=300.`,
    `**ETag + 304 (asli, npm):** pehle ETag mila; If-None-Match ke saath dobara bheja to HTTP/2 304, body nahi.`,
    `**ETag + 304 (asli, mera nginx):** big.txt par ETag "6b0d70e8-698b"; If-None-Match par 304.`,
    `**Proxy cache (asli, mera nginx 5 s):** pehla X-Cache MISS, doosra HIT (wahi "generated at"), 6 s baad EXPIRED aur naya time.`,
    `**Mera bug:** /state ko bhi nginx ne 5 s cache kiya, isliye POST ke baad bhi purana counter 0 dikha jabki asli 4 tha: dynamic data ko cache me na daalo.`,
    `**Vary (asli, pypi/npm):** vary: accept-encoding: alag encoding ka alag cache.`,
    `**Age header (asli, npm):** age: 237: cache me 237 s se.`,
    `**Nahi chalaya:** browser ka cookie behaviour, Secure flag, SameSite=None, session store. **Verify karo.**`,
    `**Galtiyan:** (1) **Cookie me secret data rakhna.** (2) **Dynamic API ko lamba cache karna (mera bug).** (3) **ETag ko cache-control ka replacement maanna.** (4) **HttpOnly ko HTTPS maanna.**`],
  code:{demo:false, src:`# My backend via nginx: GET /cookie -> Set-Cookie: sid=abc123; Path=/; HttpOnly; Max-Age=60; SameSite=Lax
curl -b jar -> "welcome back, cookie seen: sid=abc123"
# real (via sandbox proxy): registry.npmjs.org/express: cache-control public, max-age=300, etag, age 237 ; If-None-Match -> 304
# my nginx proxy_cache 5s: x-cache MISS, HIT (same generated time), after 6 s EXPIRED (new time)
# my bug: /state cached too -> showed counter 0 while real value was 4`, note:NOTE},
  mistakes:[
    `**Dynamic API ko cache karna.** Mere /state me purana data dikha.`,
    `**Cookie me secret rakhna.** Session id rakho, data server par.`],
  quiz:[
    {q:`304 kab aata?`, a:`**Jab client If-None-Match ke saath ETag bheje aur file badli na ho (body nahi).**`},
    {q:`Mere nginx cache me teen X-Cache values?`, a:`**MISS, HIT, EXPIRED.**`}],
  recap:`Token analogy, Set-Cookie, jar, session, Cache-Control, ETag npm, ETag mera, proxy cache, mera bug, Vary, Age, nahi chalaya, galtiyan.`,
  can:[`Cookie aur ETag ka kaam bata sakte ho.`, `Caching ke headers padh sakte ho.`]},

{ i:4, icon:'columns', title:'HTTP/2 — multiplexing, header compression, server push',
  hook:`HTTP/2 binary hai aur ek TCP connection par kai requests ek saath (**multiplexing**), headers ka compression (HPACK). **Asli test (mera nginx): curl --http2 se 20 requests parallel: sirf 1 connection ("Connected to" 1 baar); HTTP/1.1 se wahi 20 requests: 20 connections. ALPN me h2 chuna gaya. Ek chhoti request ka time barabar (h1.1 4.99 ms vs h2 4.60 ms).** pypi aur npm ne bhi h2 diya. Server push aur header compression maine nahi naapa.`,
  points:[
    `**Analogy:** ek hi sadak par kai gaadiyan (h2) vs har gaadi ke liye alag sadak (h1.1 ke 6-ish connections).`,
    `**ALPN (asli):** TLS handshake me h2 chuna: "ALPN protocol: h2" (openssl s_client).`,
    `**Multiplexing (asli):** 20 parallel requests: 1 connection (h2); h1.1 me 20 connections.`,
    `**Seekh:** h2 me connection ginti kam: kam handshakes (TCP + TLS).`,
    `**Ek chhoti request (asli):** h1.1 total 4.99 ms, h2 4.60 ms: fark nahi (ek request me multiplexing ka fayda nahi).`,
    `**Binary framing (theory):** har message frames me; streams ke ids.`,
    `**HPACK (theory):** repeated headers (Cookie, User-Agent) chhote: maine size nahi naapa.`,
    `**Server push (theory):** server bina maange resource bhejta: aaj kam use; maine nahi chalaya.`,
    `**HOL ki baat:** h2 TCP par chalta, to ek packet loss sab streams rokta (pichhle chapter ka HOL test).`,
    `**Real sites (asli):** pypi.org, registry.npmjs.org ne HTTP/2 diya (curl: HTTP/2 200), proxy ke raste.`,
    `**Nahi chalaya:** HPACK compression ratio, server push, stream priorities, flow control frames. **Verify karo.**`,
    `**Galtiyan:** (1) **h2 ko hamesha tez maanna (ek request par fark nahi).** (2) **h2 ko HOL se mukt maanna.** (3) **Server push ko ab bhi zaroori maanna.** (4) **h2 ko bina TLS ke maanna (browsers me TLS par).**`],
  code:{demo:false, src:`# My nginx (HTTPS, http2) + curl
openssl s_client -alpn h2 -> ALPN protocol: h2
curl --http2 --parallel 20 URLs -> Connected to x1 ("using HTTP/2")
curl --http1.1 --parallel 20 URLs -> Connected to x20
one small request: --http1.1 total 4.988 ms ; --http2 total 4.604 ms`, note:NOTE},
  mistakes:[
    `**h2 ko ek request par bhi tez maanna.** Mere test me barabar.`,
    `**h2 ko HOL se mukt maanna.** TCP level par wahi problem.`],
  quiz:[
    {q:`Mere test me 20 parallel requests ke liye h2 aur h1.1 ke connections?`, a:`**h2: 1, h1.1: 20.**`},
    {q:`h2 ka HOL kyun?`, a:`**Sab streams ek TCP connection par; ek packet loss sab rokta.**`}],
  recap:`Sadak analogy, ALPN, multiplexing, seekh, ek request, binary, HPACK, push, HOL, real sites, nahi chalaya, galtiyan.`,
  can:[`Multiplexing samjha sakte ho.`, `h2 ki seema bata sakte ho.`]},

{ i:5, icon:'zap', title:'HTTP/3 and QUIC',
  hook:`HTTP/3 QUIC par chalta, jo UDP ke upar hai: alag-alag streams ka loss ek-dusre ko nahi rokta aur handshake me TLS 1.3 judi hoti. **Maine HTTP/3 chalaya nahi: is VM ke curl 8.5.0 me HTTP/3 support nahi ("the installed libcurl version doesn't support this"), aur mere nginx me QUIC test nahi kiya.** Ye page zyada theory hai; mera asli sabut pichhle chapter ka head-of-line test hai: TCP p99 195.20 ms vs UDP 0.28 ms (5% loss).`,
  points:[
    `**Analogy:** h2 = ek sadak, h3 = alag-alag lanes jo ek-dusre ko nahi rokti.`,
    `**Mera test (asli):** curl --http3 par error: "the installed libcurl version doesn't support this".`,
    `**Isliye:** maine HTTP/3 ya QUIC ka koi asli packet capture ya timing nahi liya.`,
    `**QUIC (theory):** UDP par apna reliability, congestion control, streams aur TLS 1.3 handshake.`,
    `**HOL ka fayda (theory):** ek stream ka packet kho jaye to doosre streams chalte rehte.`,
    `**Mera asli sandarbh:** TCP par 5% loss me p99 195.20 ms; UDP me 0.28 ms: yahi karan QUIC UDP par.`,
    `**Handshake (theory):** TCP + TLS ke alag round trips ki jagah ek saath: kam RTT.`,
    `**Connection migration (theory):** wifi se mobile data par jane par connection chalta rehta.`,
    `**Deployment (theory):** kuch networks UDP rokte; browser fallback h2 par.`,
    `**Mera bhaas:** ye saari baatein padhai/theory hain; kisi ko mere lab me naapa nahi gaya.`,
    `**Nahi chalaya:** HTTP/3, QUIC, 0-RTT, Alt-Svc, connection migration. **Verify karo.**`,
    `**Galtiyan:** (1) **HTTP/3 ko TCP par maanna.** (2) **UDP par hone ka matlab unreliable maanna.** (3) **Theory ko naapa hua maanna.** (4) **HTTP/3 ko sab networks par chalne wala maanna.**`],
  code:{demo:false, src:`# My check (nothing about HTTP/3 was measured)
curl --http3 -sI https://pypi.org -> curl: option --http3: the installed libcurl version doesn't support this
# related real number from the transport chapter (5% loss, 1000 msgs): TCP p99 195.20 ms vs UDP p99 0.28 ms
# QUIC / HTTP3 capture: NOT run`, note:NOTE},
  mistakes:[
    `**HTTP/3 ko TCP par maanna.** Wo QUIC (UDP) par hai.`,
    `**Theory ko naapa hua batana.** Is page par maine kuch naapa nahi.`],
  quiz:[
    {q:`HTTP/3 kis transport par?`, a:`**QUIC, jo UDP ke upar hai.**`},
    {q:`Maine HTTP/3 chalaya?`, a:`**Nahi: curl me support nahi tha aur mera nginx QUIC par test nahi kiya.**`}],
  recap:`Lanes analogy, mera curl check, isliye, QUIC, HOL, mera sandarbh, handshake, migration, deployment, bhaas, nahi chalaya, galtiyan.`,
  can:[`HTTP/3 ka maksad bata sakte ho.`, `Meri seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
