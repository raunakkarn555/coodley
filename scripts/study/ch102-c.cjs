// Stage 7.2 · Chapter c7-2-4 Application Layer — DNS, HTTP, HTTPS & TLS · topics 11-15
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 + dnspython + cryptography, nginx 1.24, curl 8.5.0, openssl 3.0.13): curl -v/-I bahar ke sirf 3 sites par jo proxy ne chalne diye (pypi.org, registry.npmjs.org, files.pythonhosted.org); example.com aur google.com par proxy ne 403 diya, isliye "5 websites" nahi, 3 + mera apna local site. ZAROORI SEEMA: ye sab sandbox proxy ke raste: TLS certificate proxy ka (issuer O=Anthropic, CN=Egress Gateway SDS Issuing CA), HTTP headers asli server ke. DNS practice: dig/nslookup is VM me nahi, mera apna domain nahi, isliye apne toy DNS hierarchy (3 servers 127.0.0.1 par, dnspython) me trace kiya; asli internet ka DNS trace nahi chalaya. Local lab: apna nginx HTTPS/HTTP2 + toy CA (TLS1.3 AES-256-GCM X25519, cert signature verify, tamper fail), redirect/HSTS/ETag/gzip, reverse proxy cache, methods ka idempotency test (POST x2: 2 create; PUT x2: ek hi value; PATCH x2: mere code me counter +2; DELETE x2: dono 200). Mera bug: nginx ke 5 s cache ne /state purana dikhaya. Maine browser ka asli URL flow, Let\'s Encrypt, HTTP/3, real judge nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:11, icon:'search', title:'Practice: use curl -v to inspect headers, redirects, TLS and caching of 5 websites',
  hook:`Ye practice maine **5 nahi, 3 asli sites + mere apne local site** par chalayi: pypi.org, registry.npmjs.org, files.pythonhosted.org chale; example.com aur google.com par sandbox proxy ne 403 diya. **Sab kuch proxy ke raste: TLS certificate proxy ka (issuer O=Anthropic, CN=Egress Gateway SDS Issuing CA), HTTP headers asli server ke.** Asli judge nahi chalaya.`,
  points:[
    `**Analogy:** doctor ki jaanch: temperature (status), nabz (headers), tests (TLS).`,
    `**pypi.org/simple/requests/ (asli):** HTTP/2 200; cache-control: max-age=600, public; ETag; strict-transport-security max-age=31536000; includeSubDomains; preload; x-cache: MISS, HIT, HIT.`,
    `**pypi.org TLS (asli, proxy leg):** TLSv1.3 / TLS_AES_256_GCM_SHA384 / X25519 / RSASSA-PSS, ALPN h2; cert subject CN=pypi.org, issuer O=Anthropic CN=Egress Gateway SDS Issuing CA: proxy ka.`,
    `**Redirect (asli):** http://pypi.org -> 301 Location: https://pypi.org/ (server: Varnish).`,
    `**registry.npmjs.org/express (asli):** cache-control: public, max-age=300; ETag; age: 237; cf-cache-status: HIT; server: cloudflare; access-control-allow-origin: *; set-cookie: __cf_bm=...`,
    `**Conditional request (asli, npm):** If-None-Match ke saath HTTP/2 304: body nahi.`,
    `**Compression (asli, npm):** identity 823,570 B; Accept-Encoding: gzip 105,951 B; br maanga to 823,570 B hi aaya (br is raste par nahi mila, kaaran nahi pakda).`,
    `**files.pythonhosted.org/packages/ (asli):** 404, server: Python/3.12 aiohttp, x-cache: HIT, HIT.`,
    `**Timing pypi.org (asli):** dns 1.3 ms, connect 2.3 ms, tls 24.6 ms, first byte 48.9 ms, total 52.0 ms: proxy ke raste.`,
    `**Mera local site (asli):** HTTP/2 200, TLS1.3, ETag + 304, gzip 27,019 -> 20,469 B, HSTS, http->https 301.`,
    `**Seema:** 3 asli sites bahut kam; example.com/google.com block, isliye "5 websites" ka kaam adhoora hai.`,
    `**Galtiyan:** (1) **Proxy ki TLS chain ko site ki maanna.** (2) **Ek site se sab ka nishkarsh.** (3) **-v ke bina headers na dekhna.** (4) **gzip aur br ko ek jaisa maanna (mera br nahi mila).**`],
  code:{demo:false, src:`# curl -sv https://pypi.org/simple/requests/  (via sandbox proxy)
ALPN: server accepted h2 | TLSv1.3 / TLS_AES_256_GCM_SHA384 / X25519 | issuer: O=Anthropic; CN=Egress Gateway SDS Issuing CA (production)
HTTP/2 200 | cache-control: max-age=600, public | etag | strict-transport-security: max-age=31536000; includeSubDomains; preload | x-cache: MISS, HIT, HIT
# npm express: identity 823570 B, gzip 105951 B ; If-None-Match -> 304 ; example.com, google.com: proxy 403 (not run)`, note:NOTE},
  mistakes:[
    `**Proxy ki TLS chain ko site ki maanna.** Issuer proxy ka tha.`,
    `**3 sites se poore web ka nishkarsh.** Namoona bahut chhota.`],
  quiz:[
    {q:`Mere kitne asli sites par curl chala?`, a:`**3 (pypi.org, registry.npmjs.org, files.pythonhosted.org); baaki proxy ne block kiye.**`},
    {q:`npm ke jawab me gzip se kitna fark?`, a:`**823,570 B se 105,951 B.**`}],
  recap:`Doctor analogy, pypi, pypi TLS, redirect, npm, conditional, compression, pythonhosted, timing, mera local, seema, galtiyan.`,
  can:[`curl -v ka output padh sakte ho.`, `Meri seema bata sakte ho.`]},

{ i:12, icon:'compass', title:'Practice: use dig / nslookup to trace a DNS resolution for your own domain',
  hook:`Ye practice maine asli domain par nahi chalayi: is VM me dig/nslookup nahi hain aur mere paas apna domain nahi. **Maine uski jagah apne toy DNS hierarchy me (dnspython, 3 servers 127.0.0.1 par: root, test., coodley.test.) trace kiya: root ne referral diya "test. -> ns.test.", TLD ne "coodley.test. -> ns1.coodley.test.", authoritative ne jawab: 203.0.113.10 (3 queries).** Asli internet ka DNS trace nahi chalaya.`,
  points:[
    `**Analogy:** phone directory me kadam-kadam par dhundhna.`,
    `**Tool (mera):** dnspython: dns.message.make_query, dns.query.udp; recursion flag band, khud referral follow.`,
    `**Step 1 (asli, toy):** root (5301) se coodley.test. A poochha: jawab nahi, referral: test. NS ns.test.`,
    `**Step 2 (asli, toy):** test. (5302): referral coodley.test. NS ns1.coodley.test.`,
    `**Step 3 (asli, toy):** coodley.test. (5303): jawab 203.0.113.10, TTL 60, authoritative flag (AA).`,
    `**dig +trace jaisa (andaza):** asli dig +trace yahi kadam dikhata; maine dig chalaya nahi.`,
    `**Doosre records (asli, toy):** AAAA 2001:db8::10; MX 10 mail.coodley.test.; TXT "v=spf1 -all"; NS ns1.coodley.test.`,
    `**CNAME (asli, toy):** www.coodley.test. CNAME coodley.test.: jawab me CNAME aur A dono.`,
    `**NXDOMAIN (asli, toy):** nope.coodley.test. par rcode NXDOMAIN.`,
    `**Wire size (asli):** query 30 B, response 46 B.`,
    `**Seema:** toy me real root/TLD servers nahi, DNSSEC nahi, aur mera resolver delegation cache nahi karta (isliye har naye type par 3 queries).`,
    `**Galtiyan:** (1) **Toy ke 3 steps ko asli internet ke servers ka output maanna.** (2) **Authoritative aur recursive resolver ko ek maanna.** (3) **TTL ko dig ke baad bhoolna.** (4) **NXDOMAIN ko timeout maanna.**`],
  code:{demo:false, src:`# My dnspython trace (toy hierarchy on 127.0.0.1; real dig/nslookup NOT run)
root 5301: referral test. -> ns.test.
test. 5302: referral coodley.test. -> ns1.coodley.test.
coodley.test. 5303: A 203.0.113.10 ttl 60 (AA)   | queries sent: 3
AAAA 2001:db8::10 ; MX 10 mail.coodley.test. ; TXT "v=spf1 -all" ; NS ns1.coodley.test. ; nope.coodley.test. -> NXDOMAIN`, note:NOTE},
  mistakes:[
    `**Toy trace ko internet ka maanna.** Ye mere apne servers the.`,
    `**Authoritative aur recursive ko ek maanna.** Alag kaam hai.`],
  quiz:[
    {q:`Mere trace me teen servers kaun se?`, a:`**root, test. (TLD), coodley.test. (authoritative).**`},
    {q:`Maine asli dig chalaya?`, a:`**Nahi: tool nahi aur apna domain nahi; apna toy hierarchy.**`}],
  recap:`Directory analogy, tool, step 1-3, dig +trace, doosre records, CNAME, NXDOMAIN, wire size, seema, galtiyan.`,
  can:[`DNS resolution ke kadam trace kar sakte ho.`, `Meri seema bata sakte ho.`]},

{ i:13, icon:'help', title:'Interview: What happens when you type a URL in the browser and press Enter?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab ke kadam: URL parse, DNS se IP, TCP handshake, TLS handshake, HTTP request, server/proxy/cache, jawab, browser render. Mere lab ke asli tukde: DNS 3 queries (toy), TLS ~3.3-3.9 ms vs plain ~0.3-0.4 ms (local), http -> https 301, ETag 304, 20 requests ek h2 connection par, X-Cache MISS/HIT.** Browser ka asli flow maine nahi chalaya.`,
  points:[
    `**Analogy:** chitthi bhejna: pata dhundho, sadak jodo, muhar jaanch, sawal likho, jawab padho.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; numbers mere lab ke.`,
    `**1. URL parse:** scheme, host, port, path; HSTS ho to seedha https (mera nginx ka HSTS header).`,
    `**2. DNS:** cache dekho, nahi to resolver; mera toy: cold 3 queries, cache 0 (TTL 60).`,
    `**3. TCP:** SYN, SYN-ACK, ACK (transport chapter ke capture).`,
    `**4. TLS:** cert chain jaanch, chaabi tay: mera local TLS 3.3-3.9 ms vs plain HTTP ~0.3-0.4 ms; TLS1.3 AES-256-GCM.`,
    `**5. HTTP request:** GET / HTTP/1.1 ya h2 (ALPN); Host header; cookies.`,
    `**6. Beech me:** reverse proxy/CDN (X-Cache MISS/HIT), redirect (301), cache (ETag, 304).`,
    `**7. Jawab:** status, headers, body; gzip (mera 27,019 se 20,469 B); h2 me 20 requests 1 connection.`,
    `**8. Render (theory):** HTML parse, aur resources ke liye phir 2-7 (maine nahi naapa).`,
    `**Seema:** browser maine nahi chalaya; har kadam mere lab ke tool se alag-alag dekha.`,
    `**Galtiyan:** (1) **DNS ya TLS ka kadam chhodna.** (2) **Maanna ki har baar sab kuch hota (cache/keep-alive).** (3) **Order galat (TLS se pehle TCP).** (4) **Browser ke render ko network ka hissa maanna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
URL parse (+HSTS) -> DNS -> TCP -> TLS -> HTTP request -> (proxy/CDN/cache) -> response -> render
// My evidence: toy DNS 3 queries cold / 0 cached ; TLS ~3.3-3.9 ms vs plain ~0.3-0.4 ms (local) ; 301 http->https ; ETag 304 ; h2 20 requests on 1 connection ; X-Cache MISS/HIT
// Not run: a real browser.`, note:NOTE},
  mistakes:[
    `**DNS ya TLS ka kadam chhodna.** Dono zaroori.`,
    `**Cache aur keep-alive bhoolna.** Har baar poora nahi hota.`],
  quiz:[
    {q:`TCP aur TLS ka order?`, a:`**Pehle TCP handshake, phir TLS handshake, phir HTTP request.**`},
    {q:`Mere local TLS ki keemat?`, a:`**~3.3-3.9 ms vs plain HTTP ~0.3-0.4 ms.**`}],
  recap:`Chitthi analogy, mera tareeka, URL, DNS, TCP, TLS, HTTP, beech me, jawab, render, seema, galtiyan.`,
  can:[`URL se page tak ka poora flow bata sakte ho.`, `Har kadam par kya hota samjha sakte ho.`]},

{ i:14, icon:'help', title:'Interview: How does HTTPS keep data secure?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: HTTPS = HTTP + TLS: (1) authentication: cert chain se server ki pehchan, (2) key exchange se ek share ki hui chaabi, (3) encryption + integrity: symmetric (AES-GCM) se data. Mera lab: cert ka 1 bit badlo to signature fail, galat hostname fail, bina trusted CA ke fail; TLS1.3 X25519 + AES-256-GCM; AES ~11.1 GB/s vs RSA sign 2,648/s.**`,
  points:[
    `**Analogy:** muhar wala lifafa jo sirf aap aur server hi khol sakein.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha.`,
    `**Authentication:** CA ne cert sign kiya; mera test: CA public key se signature verify OK; 1 bit badla to InvalidSignature.`,
    `**Hostname check:** cert ke SAN me naam hona chahiye; mera test: other.test par fail.`,
    `**Trust:** client ke paas trusted CA ki list; mera test: bina meri CA ke "unable to get local issuer certificate".`,
    `**Key exchange:** TLS1.3 me X25519 (ephemeral): har session ki alag chaabi (forward secrecy, theory).`,
    `**Data encryption:** symmetric AES-256-GCM: confidentiality + integrity; mera speed ~11.1 GB/s.`,
    `**Asymmetric kyun kam:** RSA-2048 sign 2,648/s; isliye sirf shuruat me.`,
    `**Kya HTTPS nahi bachata:** server ka khud ka nuksan, DNS/IP jo dikhte, aur trusted CA ka galat cert (theory).`,
    `**Ek asli udaharan (is VM ka):** pypi.org ke cert ka issuer "Egress Gateway SDS Issuing CA" tha: ek trusted CA kisi bhi naam ka cert bana sakta; yahan meri sandbox ka apna proxy hai, isliye is chain se pypi ki asli suraksha ka nishkarsh na nikalein.`,
    `**Nahi chalaya:** OCSP/CT, certificate pinning, downgrade attacks, asli MITM. **Verify karo.**`,
    `**Galtiyan:** (1) **HTTPS = sirf encryption bolna (authentication bhi).** (2) **Padlock = site bharose ki maanna.** (3) **Asymmetric se pura data encrypt bolna.** (4) **Trusted CA ke risk ko bhoolna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
HTTPS = HTTP over TLS: cert chain (authenticate) + key exchange (X25519) + AES-GCM (encrypt+integrity)
// My lab: TLSv1.3 TLS_AES_256_GCM_SHA384 X25519 ; cert 1-bit tamper -> InvalidSignature ; wrong host -> fail ; no CA -> fail
// speed: AES-256-GCM ~11.1 GB/s vs RSA2048 sign 2648/s`, note:NOTE},
  mistakes:[
    `**HTTPS ko sirf encryption bolna.** Pehchan (cert) bhi.`,
    `**Padlock ko site ki bharosemandi maanna.** Wo sirf channel ki suraksha.`],
  quiz:[
    {q:`HTTPS ke teen kaam?`, a:`**Authentication (cert), key exchange, encryption + integrity (AES-GCM).**`},
    {q:`Mere lab me tampered cert par?`, a:`**Signature verify fail (InvalidSignature).**`}],
  recap:`Lifafa analogy, mera tareeka, authentication, hostname, trust, key exchange, encryption, asymmetric, kya nahi bachata, VM ka udaharan, nahi chalaya, galtiyan.`,
  can:[`HTTPS ke security ke parts bata sakte ho.`, `TLS ka asymmetric/symmetric split samjha sakte ho.`]},

{ i:15, icon:'help', title:'Interview: GET vs POST, PUT vs PATCH, idempotency',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Idempotent = same request baar-baar karne par server ki halat ek hi. Mera test (apna backend): POST x2 -> 2 baar "created" (posts=2); PUT x2 -> value ek hi ("v1"); PATCH x2 -> mere code me counter +2 (mera PATCH idempotent nahi tha); DELETE x2 -> dono 200 (value None).** Asli APIs me doosra DELETE aksar 404 deta, maine nahi dekha.`,
  points:[
    `**Analogy:** lift ka button: baar-baar dabao to bhi ek hi floor (idempotent) vs ATM se paise nikalna (har baar kam).`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; test mere apne backend par.`,
    `**GET:** padhna, safe (state nahi badalta), cacheable.`,
    `**POST (asli):** do baar bheja: "created #1", "created #2": do records; idempotent nahi.`,
    `**PUT (asli):** do baar same value: state "v1" ek hi; idempotent.`,
    `**PATCH (asli):** mere code me har PATCH counter +1: do baar +2: PATCH apne aap me na idempotent na non-idempotent: design par; mera non-idempotent nikla.`,
    `**DELETE (asli):** do baar: dono 200, value None; state wahi (idempotent), par asli API ka doosra status alag ho sakta.`,
    `**Final state (asli, seedha backend se):** counter 4 (2 POST + 2 PATCH), posts 2, value null.`,
    `**Mera bug:** pehli baar /state nginx ke 5 s cache se aaya aur counter 0 dikha; seedha backend se 4 mila: GET cacheable hai, isliye dynamic state par dhyan.`,
    `**Kyun idempotency zaroori:** network retry (timeout par dobara bhejna): idempotent method surakshit; POST me duplicate ban sakta (idempotency key, theory).`,
    `**Status (asli):** POST 201, PUT/PATCH/DELETE 200 (mere backend ne diye).`,
    `**Galtiyan:** (1) **POST ko retry-safe maanna.** (2) **PATCH ko hamesha idempotent maanna.** (3) **GET se state badalna.** (4) **Body ko GET me bhejne ki ummeed.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka) + my test on my own backend (direct state at the end)
POST x2 -> created #1, created #2 (201) | PUT x2 -> value set (same) | PATCH x2 -> counter +1 each (mine) | DELETE x2 -> 200, 200
final state: {"counter": 4, "value": null, "posts": 2}
// my bug: /state first read through nginx 5 s proxy_cache showed counter 0 (stale)`, note:NOTE},
  mistakes:[
    `**POST ko retry-safe maanna.** Dobara bhejne par duplicate ban sakta.`,
    `**PATCH ko hamesha idempotent maanna.** Mera PATCH counter badhata tha.`],
  quiz:[
    {q:`PUT do baar bhejne par state?`, a:`**Wahi (mere test me value ek hi): idempotent.**`},
    {q:`POST do baar par?`, a:`**Do records (mere test me created #1 aur #2).**`}],
  recap:`Lift/ATM analogy, mera tareeka, GET, POST, PUT, PATCH, DELETE, final state, mera bug, kyun, status, galtiyan.`,
  can:[`Idempotent aur non-idempotent methods bata sakte ho.`, `Retry ke asar samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
