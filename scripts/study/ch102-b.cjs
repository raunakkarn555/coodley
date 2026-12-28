// Stage 7.2 · Chapter c7-2-4 Application Layer — DNS, HTTP, HTTPS & TLS · topics 6-10
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 + cryptography 50.0.1, nginx 1.24, curl 8.5.0, openssl 3.0.13): apni toy CA (O=My Toy CA, CN=Coodley Toy Root CA) aur uska signed server cert coodley.test (SAN coodley.test, www.coodley.test, RSA 2048, SHA-256, valid 10 din) nginx par HTTPS; openssl s_client (TLSv1.3, TLS_AES_256_GCM_SHA384, X25519, ALPN h2, Verification OK; TLS1.2 forced ECDHE-RSA-AES256-GCM-SHA384; TLS1.1 openssl client me no protocols available), curl bina CA ke fail (unable to get local issuer certificate), galat hostname par fail (no alternative certificate subject name matches), cryptography se cert signature CA public key se verify OK aur 1 bit badalne par InvalidSignature; openssl speed: AES-256-GCM ~11.1 GB/s (16 KB blocks), RSA-2048 sign 2648/s verify 52,568/s, ECDSA P-256 sign 38,413/s verify 13,317/s, X25519 22,102 ops/s (is VM par, 1 s runs); local TLS handshake 3.3-3.9 ms vs plain HTTP ~0.3-0.4 ms total; HSTS header, http->https 301; nginx reverse proxy (X-Forwarded-For) aur proxy_cache; apna backend: CORS headers/preflight, SSE, long poll (1.001 s), WebSocket handshake (101 aur Sec-WebSocket-Accept RFC key se match). ZAROORI SEEMA: bahar ke sites (pypi.org, registry.npmjs.org) is VM se sandbox proxy ke raste jate hain, unka TLS certificate proxy ka hai (issuer O=Anthropic, CN=Egress Gateway SDS Issuing CA, valid 2026-11-25 se 2026-12-25), asli site ki chain nahi; HTTP headers asli server ke. Mera bug: SSE ka timing print buffering se galat (teeno tick 5 ms me dikhe jabki server 0.5 s sota hai); nginx ka /state cache. Maine Let\'s Encrypt, browser ke CORS/mixed-content, HTTP/3, asli CDN ka user-side latency, WebSocket ke baad ke frames nahi chalaye. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'lock', title:'TLS handshake — certificates, CA chain, symmetric vs asymmetric crypto',
  hook:`TLS handshake me server apna **certificate** dikhata (CA ne sign kiya), dono taraf chaabi tay hoti, phir data **symmetric** encryption se. **Mera asli test (apni toy CA): TLSv1.3, cipher TLS_AES_256_GCM_SHA384, key exchange X25519, chain: My Toy CA -> coodley.test, Verification OK. Cert ke 1 bit badalne par signature verify FAIL (InvalidSignature); bina CA ke curl fail; galat hostname par fail. openssl speed: AES-256-GCM ~11.1 GB/s vs RSA-2048 sign 2,648/s.**`,
  points:[
    `**Analogy:** seal band lifafa jis par sarkari muhar: muhar (CA signature) asli hai to lifafa bharose ka.`,
    `**Mera setup:** maine apna CA banaya aur server cert sign kiya (coodley.test, SAN me www bhi, RSA 2048, SHA-256, 10 din valid).`,
    `**Handshake (asli, s_client):** Protocol TLSv1.3, Cipher TLS_AES_256_GCM_SHA384, Server Temp Key X25519 253 bits, Peer signing digest SHA256, ALPN h2.`,
    `**Chain (asli):** depth 1: My Toy CA / Coodley Toy Root CA; depth 0: coodley.test; "Verification: OK".`,
    `**Bina CA ke (asli):** curl: "unable to get local issuer certificate".`,
    `**Galat hostname (asli):** "no alternative certificate subject name matches target host name other.test".`,
    `**Signature check (asli, Python cryptography):** CA ki public key se server cert ka signature verify: OK.`,
    `**Tampering (asli):** cert body ka 1 bit badla: verify FAILED (InvalidSignature).`,
    `**Asymmetric vs symmetric (asli, openssl speed):** AES-256-GCM ~11.1 GB/s (16 KB blocks); RSA-2048 sign 2,648/s (0.378 ms), verify 52,568/s; ECDSA P-256 sign 38,413/s; X25519 22,102 ops/s.`,
    `**Seekh:** asymmetric dheema isliye sirf chaabi tay karne me; data symmetric se (ek hi chaabi).`,
    `**Handshake ki keemat (asli, local):** TLS ke saath 3.3-3.9 ms vs plain HTTP kul ~0.3-0.4 ms (mere VM par, loopback).`,
    `**Version (asli):** TLS1.2 zabardasti chalane par ECDHE-RSA-AES256-GCM-SHA384 mila; TLS1.1 mere openssl client me "no protocols available".`,
    `**Sandbox sachchai:** bahar ke sites (pypi.org) ka cert issuer "O=Anthropic, CN=Egress Gateway SDS Issuing CA": asli site ka nahi, mere sandbox proxy ka: us chain se TLS ka nishkarsh na nikalein.`,
    `**Galtiyan:** (1) **Cert ko encryption maanna (wo pehchan hai).** (2) **Public key se data bhi encrypt hota maanna (chaabi tay hoti).** (3) **Self-signed ko bina CA ke trust karna.** (4) **Sandbox proxy ki chain ko asli website ki maanna.**`],
  code:{demo:false, src:`# My toy CA + nginx: openssl s_client -connect 127.0.0.1:8443 -servername coodley.test -CAfile ca.crt -alpn h2
Protocol TLSv1.3 | Cipher TLS_AES_256_GCM_SHA384 | Server Temp Key X25519, 253 bits | ALPN h2 | Verification: OK
chain: depth1 O=My Toy CA CN=Coodley Toy Root CA ; depth0 CN=coodley.test
cryptography: CA.verify(cert signature) OK ; 1 bit flipped -> InvalidSignature
openssl speed: AES-256-GCM ~11.1 GB/s ; RSA2048 sign 2648/s verify 52568/s ; ECDSA P-256 sign 38413/s ; X25519 22102/s`, note:NOTE},
  mistakes:[
    `**Certificate ko encryption maanna.** Wo pehchan ka saboot hai.`,
    `**Sandbox proxy ki chain ko asli site ki maanna.** Issuer Anthropic ka gateway tha.`],
  quiz:[
    {q:`Data encrypt kis se hota: asymmetric ya symmetric?`, a:`**Symmetric (mere test me AES-256-GCM ~11.1 GB/s); asymmetric sirf chaabi tay karne me.**`},
    {q:`Cert ka 1 bit badalne par kya hua?`, a:`**Signature verify fail (InvalidSignature).**`}],
  recap:`Muhar analogy, mera setup, handshake, chain, bina CA, galat hostname, signature, tampering, speed, seekh, keemat, version, sandbox, galtiyan.`,
  can:[`TLS handshake ke kadam bata sakte ho.`, `Cert chain ka kaam samjha sakte ho.`]},

{ i:7, icon:'shield', title:"HTTPS in practice — Let's Encrypt, HSTS, mixed content",
  hook:`Asli duniya me HTTPS: CA se cert (Let's Encrypt free), **HSTS** (browser ko batao hamesha HTTPS), aur **mixed content** (HTTPS page me HTTP resource) se bachna. **Mera nginx: http://:8080 par 301 -> https://coodley.test:8443; HTTPS response me strict-transport-security: max-age=31536000; includeSubDomains. pypi.org (proxy ke raste) ne bhi max-age=31536000; includeSubDomains; preload bheja.** Let's Encrypt aur mixed content maine nahi chalaya (domain aur browser chahiye).`,
  points:[
    `**Analogy:** gate par poora pehchan-patra jaanch: aur bata do ki hamesha isi gate se aana.`,
    `**HTTP se HTTPS redirect (asli, mera nginx):** 8080 par 301 Location: https://coodley.test:8443/big.txt.`,
    `**HSTS (asli, mera nginx):** strict-transport-security: max-age=31536000; includeSubDomains (1 saal).`,
    `**HSTS (asli, pypi.org):** max-age=31536000; includeSubDomains; preload: ye asli server ka header hai (proxy ke raste aaya).`,
    `**Kya karta HSTS (theory):** browser agli baar http likhne par bhi seedha https.`,
    `**Pehli visit ka khatra (theory):** pehla request http ho to redirect hijack ho sakta: preload list isi ke liye.`,
    `**Let's Encrypt (theory, maine nahi chalaya):** free CA, ACME protocol se auto cert, aam taur par 90 din valid; verify karo. Mujhe public domain chahiye jo mere paas nahi.`,
    `**Cert ki umar (asli):** mera toy cert 10 din; sandbox proxy ke pypi.org cert ki validity 30 din (2026-11-25 se 2026-12-25).`,
    `**Mixed content (theory):** HTTPS page se http script/image: browser rokta; browser maine nahi chalaya.`,
    `**Redirect ke baad cert match (asli):** galat naam par fail (pichhla page): hostname SAN me hona chahiye.`,
    `**Nahi chalaya:** Let's Encrypt/ACME, HSTS preload submit, mixed content warnings, OCSP stapling. **Verify karo.**`,
    `**Galtiyan:** (1) **HSTS ko bina HTTPS ready kiye lagana.** (2) **Sirf redirect ko pura surakshit maanna (pehla request).** (3) **Cert expire hone dena.** (4) **Mixed content ko chhoti baat maanna.**`],
  code:{demo:false, src:`# My nginx
http://coodley.test:8080/x -> 301 Location: https://coodley.test:8443/x
HTTPS response: strict-transport-security: max-age=31536000; includeSubDomains
# real server header (via sandbox proxy): pypi.org: strict-transport-security: max-age=31536000; includeSubDomains; preload
# Let's Encrypt, mixed content, HSTS preload: NOT run`, note:NOTE},
  mistakes:[
    `**Cert expire hone dena.** Site toot jaati; auto-renew chahiye.`,
    `**Sirf redirect ko poori suraksha maanna.** Pehla http request khula hota.`],
  quiz:[
    {q:`HSTS kya karta?`, a:`**Browser ko batata ki is site par hamesha HTTPS (mere nginx me 1 saal).**`},
    {q:`Maine Let's Encrypt chalaya?`, a:`**Nahi: public domain aur ACME chahiye, mere paas nahi.**`}],
  recap:`Gate analogy, redirect, HSTS mera, HSTS pypi, kya karta, pehli visit, Let's Encrypt, cert umar, mixed content, hostname, nahi chalaya, galtiyan.`,
  can:[`HTTPS ke practical kadam bata sakte ho.`, `HSTS ka kaam samjha sakte ho.`]},

{ i:8, icon:'ban', title:'CORS and same-origin policy from a network viewpoint',
  hook:`Same-origin policy **browser** ka niyam hai: ek site ka JS doosri origin ka jawab bina ijazat nahi padh sakta. **CORS** headers se server ijazat deta. **Mera test (curl, browser nahi): backend har jawab me Access-Control-Allow-Origin: https://app.example deta; Origin: https://evil.test bheja to bhi curl ko 200 aur wahi header mila (curl rokta nahi, browser rokta). Preflight OPTIONS par 204, Allow-Methods: GET, PUT, Allow-Headers: content-type, Max-Age: 600.** Asli browser enforcement maine nahi chalaya.`,
  points:[
    `**Analogy:** school ka gate: bahar ka aadmi andar kaagaz le to jaye, par bata nahi sakta (browser padhne se rokta).`,
    `**Origin:** scheme + host + port; teeno me se ek alag to cross-origin.`,
    `**Network ka sach:** request server tak pahunchti aur jawab bhi aata; rokna browser JS ko padhne se karta (mere curl ne 200 aur body paayi).`,
    `**Simple response (asli):** Access-Control-Allow-Origin: https://app.example; Origin evil.test par bhi wahi header: browser evil.test ke liye block karta.`,
    `**Preflight (asli):** OPTIONS /cors, Access-Control-Request-Method: PUT -> 204 No Content.`,
    `**Preflight headers (asli):** Allow-Origin https://app.example, Allow-Methods GET, PUT, Allow-Headers content-type, Max-Age 600.`,
    `**Max-Age:** browser preflight 600 s yaad rakhta (theory).`,
    `**Real server (asli, npm registry):** access-control-allow-origin: * : kisi bhi origin se padho (public data).`,
    `**CORS security nahi hai server ke liye:** curl, scripts bina rok ke jaate; authentication alag.`,
    `**Mera test seema:** browser ya JS fetch nahi chalaya; "block hota" wala hissa theory.`,
    `**Nahi chalaya:** browser fetch, credentials mode, Vary: Origin, wildcard ke saath cookies. **Verify karo.**`,
    `**Galtiyan:** (1) **CORS ko server ki security maanna.** (2) **Maanna ki cross-origin request jaati hi nahi (jaati hai).** (3) **Allow-Origin: * ke saath cookies ki ummeed.** (4) **Preflight ko bhoolna.**`],
  code:{demo:false, src:`# My backend, checked with curl (NOT a browser)
GET /cors  Origin: https://evil.test -> HTTP/1.1 200 OK , Access-Control-Allow-Origin: https://app.example
OPTIONS /cors (Origin https://app.example, Request-Method PUT, Request-Headers content-type)
 -> HTTP/1.1 204 | Allow-Origin https://app.example | Allow-Methods GET, PUT | Allow-Headers content-type | Max-Age 600
# real (via proxy): registry.npmjs.org: access-control-allow-origin: *
# browser enforcement: NOT run`, note:NOTE},
  mistakes:[
    `**CORS ko server ki suraksha maanna.** Ye browser ka niyam hai.`,
    `**Maanna ki cross-origin request jaati nahi.** Request jaati, jawab padhna roka jata.`],
  quiz:[
    {q:`Mere curl ne evil.test origin par kya paya?`, a:`**200 aur ACAO: https://app.example (curl rokta nahi; browser rokta).**`},
    {q:`Preflight ka status mere test me?`, a:`**204 (Allow-Methods GET, PUT; Max-Age 600).**`}],
  recap:`Gate analogy, origin, network ka sach, simple, preflight, headers, Max-Age, npm, security nahi, seema, nahi chalaya, galtiyan.`,
  can:[`CORS preflight samjha sakte ho.`, `Browser aur server ka role bata sakte ho.`]},

{ i:9, icon:'swap', title:'WebSockets, SSE and long polling at the protocol level',
  hook:`Server se jawab bina dobara maange pahunchane ke 3 tareeke. **Long polling**: request server rok leta jab tak kuch aaye. **SSE**: ek lambi HTTP response (text/event-stream). **WebSocket**: HTTP Upgrade ke baad dono taraf frames. **Mera test: long poll 1.001 s baad jawab; SSE ne text/event-stream me "data: tick 0/1/2" bheje; WebSocket handshake: 101 Switching Protocols aur Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo= jo mere SHA-1 hisaab se mila.**`,
  points:[
    `**Analogy:** long poll = baar-baar "kuch aaya?" poochhna par jawab ruk-ruk ke; SSE = radio; WebSocket = phone call.`,
    `**Long poll (asli):** GET /poll par server 1 s soya, phir jawab: curl ne 1.001 s time diya.`,
    `**SSE (asli):** Content-Type: text/event-stream; chunked; "data: tick 0", "tick 1", "tick 2".`,
    `**Mera SSE timing bug:** pipe me print buffer hua, teeno tick 5 ms me dikhe; server 0.5 s sota hai, to asli gap maine verify nahi kiya.`,
    `**WebSocket handshake (asli):** request me Connection: Upgrade, Upgrade: websocket, Sec-WebSocket-Key; jawab HTTP/1.1 101 Switching Protocols.`,
    `**Accept check (asli):** key dGhlIHNhbXBsZSBub25jZQ== + GUID 258EAFA5-E914-47DA-95CA-C5AB0DC85B11 ka SHA-1, base64: s3pPLMBiTxaQ9kYGzzhZRbK+xOo= (server ke jawab se barabar).`,
    `**Handshake ke baad:** HTTP nahi, frames; mera server ne 2 byte payload "hi" ka frame bheja (0x81 0x02 hi): curl ne sirf headers dikhaye, frame maine nahi parse kiya.`,
    `**SSE vs WebSocket (theory):** SSE ek taraf (server se client), auto-reconnect; WebSocket dono taraf.`,
    `**Long poll kab:** purane browsers/proxies jahan Upgrade nahi chalta.`,
    `**Proxy ke peeche (asli):** mere nginx me /ws ke liye Upgrade aur Connection headers manually set kiye.`,
    `**Nahi chalaya:** WebSocket ke baad ka asli dono-taraf data, ping/pong, masking, SSE reconnect. **Verify karo.**`,
    `**Galtiyan:** (1) **WebSocket ko alag port/protocol maanna (HTTP se shuru).** (2) **SSE ko dono-taraf maanna.** (3) **Long poll ko free maanna (har baar naya request).** (4) **Proxy me Upgrade headers bhoolna.**`],
  code:{demo:false, src:`# My backend (python) via curl
GET /poll -> answered after 1.001 s
GET /sse -> Content-Type: text/event-stream ; data: tick 0 / tick 1 / tick 2   (timing print was buffered: my bug)
GET /ws (Upgrade: websocket, Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==) -> HTTP/1.1 101 Switching Protocols
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=   (my sha1+base64 gives the same)
# frames after the handshake: not parsed`, note:NOTE},
  mistakes:[
    `**WebSocket ko HTTP se alag maanna.** Shuruat HTTP Upgrade se.`,
    `**SSE ko dono-taraf maanna.** Wo sirf server se client.`],
  quiz:[
    {q:`WebSocket ka handshake status?`, a:`**101 Switching Protocols (Sec-WebSocket-Accept ke saath).**`},
    {q:`Long poll ka mera result?`, a:`**1.001 s baad jawab (server ne request rok rakhi thi).**`}],
  recap:`Radio/phone analogy, long poll, SSE, mera bug, handshake, accept, frames, SSE vs WS, long poll kab, proxy, nahi chalaya, galtiyan.`,
  can:[`Teeno tareeke compare kar sakte ho.`, `WebSocket handshake samjha sakte ho.`]},

{ i:10, icon:'layers', title:'CDN and reverse proxy — how they sit in the request path',
  hook:`**Reverse proxy** server ke aage baithta, client ki taraf se aata, backend se baat karta. **CDN** duniya bhar me aise caches. **Mera nginx: backend ne dekha X-Forwarded-For=127.0.0.1, X-Real-IP=127.0.0.1, Host=coodley.test (seedhe backend par ye headers None the, Host 127.0.0.1:9100). proxy_cache: MISS, HIT, 6 s baad EXPIRED. Asli sites (sandbox proxy ke raste): pypi: x-cache: MISS, HIT, HIT aur x-served-by teen caches; npm: server: cloudflare, cf-cache-status: HIT, age: 237.**`,
  points:[
    `**Analogy:** reception: mehmaan reception se milta, reception andar ke officer se; kai baar reception hi jawab de deta (cache).`,
    `**Reverse proxy (asli):** mere nginx ne client ki jagah backend ko request ki; backend ko client ka asli IP X-Forwarded-For se.`,
    `**Headers (asli):** backend ne dekha X-Forwarded-For=127.0.0.1 X-Real-IP=127.0.0.1 Host=coodley.test; direct: None, None, Host 127.0.0.1:9100.`,
    `**Kyun zaroori:** bina in headers ke backend ko sirf proxy ka IP dikhta.`,
    `**Cache (asli, mera nginx):** X-Cache MISS, HIT (wahi "generated at"), 6 s (TTL 5 s) baad EXPIRED.`,
    `**CDN (asli, pypi.org, Fastly jaisa):** x-cache: MISS, HIT, HIT; x-served-by cache-iad..., cache-iad..., cache-chi...; x-cache-hits: 0, 285, 1115: kai cache tiers.`,
    `**CDN (asli, npm):** server: cloudflare, cf-cache-status: HIT, age: 237, cf-ray: ...-ORD.`,
    `**Timing (asli, pypi.org, proxy ke raste):** dns 1.3 ms, connect 2.3 ms, tls 24.6 ms, first byte 48.9 ms, total 52 ms: sandbox proxy ke raste isliye user ki doori ka sach nahi.`,
    `**Reverse proxy ke aur kaam (theory):** TLS khatam karna, load balancing, compression (mera nginx gzip: 27,019 se 20,469 byte).`,
    `**Mera bug (cache):** /state cache hone se purana jawab: proxy cache me dynamic URL nahi.`,
    `**Nahi chalaya:** load balancing, asli CDN ka paas-door fark, cache purge, WAF. **Verify karo.**`,
    `**Galtiyan:** (1) **Backend par client ka IP proxy ka maanna.** (2) **Sab kuch cache karna.** (3) **CDN ko sirf images ke liye maanna.** (4) **Proxy ke headers ko seedhe bharose ka maanna (client bhi bhej sakta).**`],
  code:{demo:false, src:`# My nginx reverse proxy -> backend
GET /api/who -> X-Forwarded-For=127.0.0.1 X-Real-IP=127.0.0.1 Host=coodley.test   (direct to backend: None None Host=127.0.0.1:9100)
proxy_cache 5 s: x-cache MISS, HIT, (after 6 s) EXPIRED
# real headers (via sandbox proxy)
pypi.org: x-cache: MISS, HIT, HIT ; x-cache-hits: 0, 285, 1115 ; x-served-by: 3 caches
registry.npmjs.org: server: cloudflare ; cf-cache-status: HIT ; age: 237`, note:NOTE},
  mistakes:[
    `**Backend par client ka IP proxy ka maanna.** X-Forwarded-For padho.`,
    `**Dynamic data ko cache karna.** Mere /state me purana dikha.`],
  quiz:[
    {q:`Mere nginx ke cache ki teen states?`, a:`**MISS, HIT, EXPIRED.**`},
    {q:`Backend ko client ka IP kaise pata?`, a:`**Proxy X-Forwarded-For / X-Real-IP headers jodta.**`}],
  recap:`Reception analogy, reverse proxy, headers, kyun, cache, CDN pypi, CDN npm, timing, aur kaam, mera bug, nahi chalaya, galtiyan.`,
  can:[`Reverse proxy aur CDN ka fark bata sakte ho.`, `X-Forwarded-For ka kaam samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
