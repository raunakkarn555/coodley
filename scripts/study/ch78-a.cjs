// Stage 5.2 · Chapter c5-2-2 Real-Time Systems · topics 0-3
const NOTE = 'Node 22.23 + ws library (server) aur Node ka built-in WebSocket client, Chromium (headless, Playwright) ka WebRTC, sab localhost par, is sandbox (2-core VM) me chale; asli internet, TLS (wss/https), load balancer, mobile network, browser ke EventSource ka auto-reconnect aur STUN/TURN server NAHI chale. Latency numbers localhost ke hain, aapke network par alag; "verify karo" wale daave docs/RFC se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'zap', title:'WebSockets — bidirectional, persistent connection, ws:// protocol, handshake',
  hook:`HTTP me hamesha **client poochta, server jawab deta**. WebSocket ek baar jud kar **dono taraf** se kabhi bhi bolne deta. Asli test (localhost): **RFC ka sample key dene par mere nikaale Accept ne RFC ka jawab diya (s3pPLMBiTxaQ9kYGzzhZRbK+xOo=), server ne 101 Switching Protocols bheja.** Echo RTT p50: **WebSocket 0.030 ms, HTTP keep-alive 0.048 ms, har baar naya connection 0.217 ms.** **9974 / 10000** connection ek saath khule rahe, 100 byte ka broadcast sabko **200 ms** me.`,
  points:[
    `**Analogy:** HTTP = **chitthi** (poochho, jawab lo, khatam). WebSocket = **phone call** (ek baar lag gaya, dono kabhi bhi bolo).`,
    `**Handshake:** shuru HTTP request se (Upgrade: websocket, Sec-WebSocket-Key). Server **101 Switching Protocols** bhejta, uske baad wahi TCP connection WebSocket ban jaata.`,
    `**Accept ki ginti (asli):** server key + ek fixed GUID ko SHA-1 aur base64 karta. **RFC ke sample key par mera output RFC ke jawab se match hua.** Ye authentication nahi, sirf "tumne sach me WebSocket maanga" ka saboot.`,
    `**ws:// aur wss://:** ws plain, wss TLS ke upar (https jaisa). Production me **wss** hi lo. **Maine TLS nahi chalaya (localhost plain).**`,
    `**Same port par HTTP bhi (asli):** meri server par plain GET ka jawab **200** aaya, aur upgrade wali request ka **101.** Ek hi port dono sambhalta.`,
    `**Latency (asli, localhost, n=2000):** WebSocket echo **p50 0.030 ms, p99 0.401 ms**; HTTP keep-alive **0.048 / 0.676**; har request naya connection **0.217 / 0.763.** Localhost me farq chhota; asli network me naye connection ke handshake round trips (TCP+TLS) zyada chubhte.`,
    `**Frame ka kharcha (RFC 6455, naapa nahi, verify karo):** chhote msg par header 2 byte, client se server ko **masked** (+4 byte). HTTP headers (kai sau byte) har baar nahi jaate.`,
    `**Connection ka daam (asli):** **9974 of 10000 khule** (26 nahi khule, maine karan nahi dhoondha); process ki memory **71 se 466 MB, ~40 KB per connection pair**, par server aur client **dono ek hi process me** the, isliye server ka akela hissa isse kam hoga (naapa nahi).`,
    `**Broadcast (asli):** ek msg (100 byte) **9974 clients ko 200 ms me** pahuncha. Ek server ki seema: connections ki ginti aur memory.`,
    `**Kab WebSocket:** chat, game, live collaboration, trading screen: jahan dono taraf se frequent msg. Agar sirf server se client ko chahiye to **SSE** kaafi (agla page).`,
    `**Nahi chalaya:** ping/pong heartbeat, backpressure (dheema client), reconnect storm (sab ek saath wapas), load balancer ke peeche sticky routing, auth, proxy jo upgrade kaat de, mobile network. **Verify karo.**`,
    `**Galtiyan:** (1) **Har kaam ke liye WebSocket (HTTP kaafi hota).** (2) **Reconnect/heartbeat ka plan na hona.** (3) **Connection state ko ek hi server me bandh karna (scale na hona).** (4) **Auth sirf handshake par, token expiry ignore.** (5) **Localhost latency ko internet ki latency maan lena.**`
  ],
  code:{demo:false, src:`// Real: Node 22 + ws, localhost. RFC 6455 sample key -> Accept matched.
// echo RTT p50: WebSocket 0.030 ms | HTTP keep-alive 0.048 ms | new connection per request 0.217 ms
// 9974/10000 connections open at once; broadcast 100 B to all: 200 ms
GET / HTTP/1.1
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
// -> HTTP/1.1 101 Switching Protocols ; Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=`, note:NOTE},
  mistakes:[
    `**Har live kaam ke liye WebSocket.** Sirf server-to-client ho to SSE saral hai.`,
    `**Reconnect aur heartbeat bhool jaana.** Connection chupchaap mar sakta hai; maine ye test nahi kiya.`],
  quiz:[
    {q:`WebSocket HTTP se kaise shuru?`, a:`**HTTP Upgrade request, server 101 Switching Protocols deta, fir wahi TCP connection WebSocket.**`},
    {q:`WebSocket ka daam?`, a:`**Har connection memory leta aur state rakhta; scale me connections ginna padta.**`}],
  recap:`Phone-call analogy, handshake, Accept, wss, same port, latency, frame, connection daam, broadcast, kab, nahi chalaya, galtiyan.`,
  can:[`WebSocket handshake samjha sakte ho.`, `WebSocket aur HTTP me sahi chun sakte ho.`]},

{ i:1, icon:'zap', title:'Server-Sent Events (SSE) — server to client only, automatic reconnect, text/event-stream',
  hook:`SSE me ek HTTP connection khula rehta aur **server khabrein dhakelta rehta** (sirf server se client). Format saada text, **text/event-stream**. Browser ka EventSource khud reconnect karta aur **Last-Event-ID** bhejta. Mere asli Node server par (connection har ~2 s kaat kar, 300 events): **Last-Event-ID ke saath 8 reconnect, 300/300 mile, 0 lost, 0 duplicate; bina uske mere server ne shuru se dobara bheja: 1163 duplicate.**`,
  points:[
    `**Analogy:** radio ka live commentary: aap sirf **sunte** ho, bolte nahi. Bolna ho to alag phone (normal HTTP request).`,
    `**Format:** Content-Type text/event-stream; har event "id: 5", "data: ..." aur khaali line se khatam. Saada text, curl se bhi dikhta.`,
    `**Auto reconnect (docs ka daava, verify karo):** browser ka EventSource connection tootne par khud dobara judta aur **Last-Event-ID** header me aakhri id bhejta. **Maine browser ka EventSource nahi chalaya** (Node 22 me default nahi); mera apna parser aur reconnect loop chalaya.`,
    `**Resume ka kaam server ka:** Last-Event-ID dekh kar chhute events bhejna server ki zimmedari. **Mere test (asli, Node):** connection har ~2 s kata, **8 reconnect, 300 me se 300 distinct, 0 lost, 0 duplicate**, latency p50 **0.3 ms.**`,
    `**Bina Last-Event-ID (mere server ka design):** server ne history **shuru se** dobara bheji: **1163 duplicate**, p50 latency 3289 ms. Agar server "abhi se" shuru karta to events **kho jaate**; ye **mere server ka chunav** tha, sach me duplicate/loss ka rasta dono khula.`,
    `**SSE vs WebSocket:** SSE sirf server-to-client, saada HTTP (proxy/auth aasaan), text. WebSocket dono taraf, binary bhi.`,
    `**Seema (theory, verify karo):** HTTP/1.1 par browser ek domain par **kam connections (6)** deta, kai tab me SSE rukawat; HTTP/2 me kam dikkat. **Maine browser me nahi napa.**`,
    `**Kab SSE:** notifications, live score, progress bar, dashboard: sirf server se push. LLM ka streaming jawab bhi aksar isi se.`,
    `**Kharcha:** har client ek khula connection; WebSocket jaisa. Server par connections ginti ki seema.`,
    `**Proxy/buffering:** kuch proxy response ko buffer karte, event der se aate. Test karo (maine nahi kiya).`,
    `**Nahi chalaya:** asli browser EventSource, HTTP/2, proxy buffering, bahut zyada clients, retry: field. Mera server aur client dono mere likhe, localhost par.`,
    `**Galtiyan:** (1) **Last-Event-ID ko ignore kar dena (loss ya duplicate).** (2) **Event id ka koi order/storage na rakhna.** (3) **SSE se client-to-server bhejne ki koshish.** (4) **Proxy buffering na jaanchna.** (5) **Browser ke connection limit ko na jaanna.**`
  ],
  code:{demo:false, src:`// Real: Node 22 server + my own SSE client (browser EventSource NOT run), localhost
// 300 events, connection cut every ~2 s: with Last-Event-ID -> 8 reconnects, 300/300, lost 0, dup 0
// without Last-Event-ID (my server replays from start) -> 1163 duplicates
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-cache

id: 5
data: hello

// reconnect request carries:  Last-Event-ID: 5`, note:NOTE},
  mistakes:[
    `**Last-Event-ID ko na sambhalna.** Mere test me ya 1163 duplicate, ya (doosre design me) loss.`,
    `**SSE ko do-taraf ka channel samajhna.** Sirf server se client.`],
  quiz:[
    {q:`SSE me resume kaun karta?`, a:`**Client Last-Event-ID bhejta, server wahin se events dobara bhejta.**`},
    {q:`SSE kab WebSocket se behtar?`, a:`**Jab sirf server se client ko push chahiye; saada aur HTTP-friendly.**`}],
  recap:`Radio analogy, format, auto reconnect, resume, bina id, SSE vs WS, seema, kab, kharcha, proxy, nahi chalaya, galtiyan.`,
  can:[`SSE ka format aur resume samjha sakte ho.`, `SSE aur WebSocket me chun sakte ho.`]},

{ i:2, icon:'zap', title:'Long polling — client holds request open until server has data, then reconnect',
  hook:`Long polling: client request bhejta, server **jawab tab tak rokta jab tak data na ho**, jawab milte hi client turant nayi request. Mere asli Node test (300 events, har 5-100 ms par): **short polling 1 s: 17 request, latency p50 522 ms, p99 997 ms; short polling 200 ms: 79 request, p50 99 ms; long polling: 300 request, latency p50 0.5 ms.** Ulta nateeja: **events tez aane par long polling ne short polling se zyada request kiye**, kyunki har event ek request.`,
  points:[
    `**Analogy:** short polling = har 5 minute dukaan par jaakar poochna "mera parcel aaya?". Long polling = dukaan wale ko bolna "aaye to tabhi bata dena, main yahi khada hoon."`,
    `**Tarika:** GET /poll?since=N. Server ke paas naya data ho to turant jawab; nahi ho to request **latka kar rakhta** (timeout tak). Jawab ke baad client turant naya GET.`,
    `**Short polling (asli):** har **1000 ms** par poochne par 300 events me **17 request, latency p50 522 ms, p99 997 ms** (interval ka lagbhag aadha).`,
    `**Short polling tez karke (asli):** har **200 ms** par **79 request, p50 99 ms, p99 200 ms.** Latency kam karne ke liye request badhani padi.`,
    `**Long polling (asli):** **300 request, 0 khaali, latency p50 0.5 ms, p99 1.2 ms.** Latency bahut kam.`,
    `**Ulta nateeja:** mere events ~5-100 ms me aa rahe the (tez), to har event ke liye ek request: **300 request, short 200 ms ke 79 se zyada.** Long polling tab kaam ka jab events **kam aur beech beech me** aaye. Is test me khaali/dheema case maine **nahi napa.**`,
    `**Timeout:** server ko request kuch sekund (maine 5 s rakha) baad khaali jawab dena padta, nahi to proxy/load balancer kaat dete. Isliye khaali response aate rehte.`,
    `**since/ID zaroori:** do request ke beech aaye events kho na jaayein, isliye client "main kahan tak" bhejta. Mere test me 300/300 mile.`,
    `**Kab:** purane browser, WebSocket/SSE blocked ho, ya saada fallback. Aaj aksar SSE/WebSocket pehle, long polling fallback.`,
    `**Kharcha:** har latka request ek connection aur server thread/slot rokta; async server chahiye (mera Node async tha).`,
    `**Nahi chalaya:** thread-per-request server, proxy timeout, kai clients, idle stream. Localhost par, ek client.`,
    `**Galtiyan:** (1) **Short polling tez karke "real-time" kehna (server par load).** (2) **since/cursor na rakhna (events kho jaate).** (3) **Thread-per-request server par long polling.** (4) **Timeout proxy se lamba rakhna.** (5) **Tez events par long polling ko hamesha sasta maan lena.**`
  ],
  code:{demo:false, src:`// Real: Node 22 server+client, 300 events spaced 5-100 ms, localhost
// short poll 1000 ms: 17 requests, latency p50 522 ms p99 997 ms
// short poll  200 ms: 79 requests, latency p50  99 ms p99 200 ms
// long poll          : 300 requests, 0 empty, latency p50 0.5 ms p99 1.2 ms (one request per event here)
GET /lp?since=41      // server holds it open until event 42 exists (or 5 s timeout)
// -> [{"id":42,...}]  then client immediately sends GET /lp?since=42`, note:NOTE},
  mistakes:[
    `**Tez short polling ko real-time maan lena.** 200 ms par 79 request aur phir bhi p50 99 ms.`,
    `**Long polling ko hamesha kam request wala maan lena.** Tez events par mere test me 300 request.`],
  quiz:[
    {q:`Long polling me server kya karta?`, a:`**Data aane tak request latka kar rakhta, aate hi jawab deta; client fir nayi request.**`},
    {q:`Short polling ki latency kitni?`, a:`**Lagbhag interval ka aadha (1 s par p50 522 ms).**`}],
  recap:`Dukaan analogy, tarika, short 1 s, short 200 ms, long, ulta nateeja, timeout, since, kab, kharcha, nahi chalaya, galtiyan.`,
  can:[`Long polling ka kaam samjha sakte ho.`, `Polling ke teen tarike ka daam bata sakte ho.`]},

{ i:3, icon:'zap', title:'WebRTC — peer-to-peer media, ICE, STUN, TURN, signaling server needed',
  hook:`WebRTC browsers ko **seedhe ek doosre se** audio/video/data bhejne deta, beech ke server ke bina. Par pehle **signaling** (SDP, ICE ki khabar) kisi server se hi pahunchani padti. Mera asli test (headless Chromium, ek page me do peers, **internet nahi**): **data channel 33 ms me khula (STUN likhne par 9.3 ms), RTT p50 0.3 ms, p99 0.7 ms; dono taraf sirf host (local) candidates.** **STUN, TURN aur NAT traversal maine nahi chalaya.**`,
  points:[
    `**Analogy:** do log seedha baat karna chahte par ek doosre ka **pata** nahi. Pehle ek **dost (signaling server)** se pata aur "kaise baat karenge" ka parcha badalte; baat seedhi hoti.`,
    `**Signaling:** WebRTC ye khud nahi deta. SDP (offer/answer: kaun sa codec, kya capability) aur ICE candidates ko **tumhara server (WebSocket etc.)** forward karta. Isliye "peer-to-peer par server chahiye."`,
    `**ICE:** raaste dhoondhne ki prakriya; dono peers apne **candidates** (IP:port) badalte, jo pair chale usse jud jaate.`,
    `**STUN:** server jo bataye "bahar se tumhara public IP:port ye dikhta" (NAT ke peeche ka). **TURN:** jab seedha raasta na bane, **relay** server beech me data dhota (mahanga, bandwidth). (theory, verify karo)`,
    `**Mera test (asli, Chromium):** ek page me peer A, B; offer/answer ko **ek function call se** pass kiya (signaling ka nakli roop). **Data channel 33 ms me open, pair state "succeeded".**`,
    `**Candidates:** dono taraf **host:udp** hi mile (local network). **Koi srflx (STUN) ya relay (TURN) candidate nahi**, kyunki sandbox me internet nahi aur maine STUN/TURN server nahi chalaya.`,
    `**STUN config ke saath:** connect **9.3 ms** (pehle run 33 ms); ye **sirf run-to-run/pehli baar ka farq**, STUN ka fayda nahi (STUN tak pahuncha hi nahi).`,
    `**Data channel RTT (asli):** n=500 par **p50 0.3 ms, p99 0.7-0.8 ms**; ye ek hi machine ka loopback hai, internet par bilkul alag.`,
    `**Kab WebRTC:** video call, screen share, P2P file/data. Bahut logon ki call me **SFU/MCU** server beech me (har peer sabko seedha bheje to bandwidth fat jaati) (theory).`,
    `**NAT ka sach:** kai networks me seedha raasta nahi banta; **TURN fallback zaroori** (aksar kuch % calls). Ye ginti maine nahi napi, verify karo.`,
    `**Nahi chalaya:** audio/video media, STUN/TURN (coturn), do alag machine/NAT, packet loss, bandwidth adaptation, SFU. **Verify karo.**`,
    `**Galtiyan:** (1) **"P2P hai to server nahi chahiye" maan lena (signaling chahiye).** (2) **TURN na rakhna (kuch users jud nahi paayenge).** (3) **Bahut logon ki call me full mesh P2P.** (4) **Localhost latency ko internet maan lena.** (5) **Signaling channel ko surakshit na karna.**`
  ],
  code:{demo:false, src:`// Real: headless Chromium (Playwright), 2 RTCPeerConnections in one page, NO internet, NO STUN/TURN server run
// data channel open in 33 ms (9.3 ms in a second run); candidates seen: host:udp only; RTT p50 0.3 ms p99 0.7 ms
const a = new RTCPeerConnection({iceServers:[{urls:'stun:stun.example.org:19302'}]});
const dc = a.createDataChannel('x');
const offer = await a.createOffer(); await a.setLocalDescription(offer);
// send offer to the other peer via YOUR signaling server (WebSocket etc.)`, note:NOTE},
  mistakes:[
    `**P2P ka matlab "server ki zaroorat nahi" samajhna.** Signaling aur (kai baar) TURN chahiye.`,
    `**Mere host-only test se NAT ka nateeja nikalna.** STUN/TURN maine chalaya hi nahi.`],
  quiz:[
    {q:`Signaling kyu chahiye?`, a:`**Peers ko ek doosre ka SDP aur ICE candidates pahunchane ke liye; WebRTC ye khud nahi deta.**`},
    {q:`TURN kab kaam aata?`, a:`**Jab seedha P2P raasta na bane; server data relay karta.**`}],
  recap:`Pata-dost analogy, signaling, ICE, STUN/TURN, mera test, candidates, STUN config, RTT, kab, NAT, nahi chalaya, galtiyan.`,
  can:[`WebRTC me signaling, STUN, TURN ka kaam bata sakte ho.`, `P2P ki seema samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
