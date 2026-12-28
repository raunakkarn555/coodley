// Stage 7.2 · Chapter c7-2-3 Transport Layer — TCP & UDP · topics 9-13
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13, ip netns lab ta<->tb veth, iptables statistic drop, tc tbf, ss, apna AF_PACKET capture): Python TCP echo server/client (client ne hello bheja, server ne wahi lautaya; capture me S, SA, A, PA, A, PA, A, FA, A, FA, A); UDP sender/receiver loss test (10% drop par 1000 me 903 pahunche, 0 duplicate, 0 out-of-order); TCP vs UDP 1000 messages 5% loss par (TCP sab 1000 pahunche par p99 195.20 ms; UDP 942 pahunche p99 0.28 ms; loss dono taraf vs ek taraf: barabar tulna nahi); flow control (receiver na padhe to sender 14,336 bytes par ruka); cubic/reno/bbr tbf 20 Mbit par ~19 Mbit/s (WAN delay emulate nahi hua, netem nahi). Mera bug: UDP loss pehle sender OUTPUT par lagaya to sendto EPERM (1/1000); rule receiver INPUT par karke theek kiya. Maine Node.js echo, UDP chat ka interactive version, asli judge, QUIC, WAN nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'code', title:'Practice: write a TCP echo server and client in Node.js (net module) or Python sockets',
  hook:`Ye practice maine **Python sockets** me chalayi (Node.js version nahi chalaya, asli judge nahi). **Server 10.9.0.2:7100 par listen, ek client ne b"hello" bheja, server ne wahi lautaya aur band kiya. Mere capture me: S, SA, A, PA (5 byte), A, PA (5 byte echo), A, phir FA, A, FA, A.** Server ne pehle band kiya, isliye uske paas TIME-WAIT dikha.`,
  points:[
    `**Analogy:** pahadon me awaaz lagao, wahi laut kar aaye (echo).`,
    `**Server (Python):** socket, bind, listen, accept, recv, send wahi data, close.`,
    `**Client (Python):** create_connection, send, recv, close.`,
    `**Mera run (asli):** client ne hello bheja, recv se b'hello' mila.`,
    `**Capture se (asli):** S, SA, A: handshake; PA 5 byte; A; PA 5 byte; A.`,
    `**Close (asli):** FA (server), A, FA (client), A: server ne pehle band kiya.`,
    `**TIME-WAIT (asli):** ss me server side 10.9.0.2:7100 TIME-WAIT.`,
    `**Lab ke ports (asli):** server 7100; client ka ephemeral port 51158 (is run me).`,
    `**Ek client par ruk jata:** mera server ek hi connection sambhalta tha; kai clients ke liye thread ya async chahiye (pichhle chapter me epoll).`,
    `**Mera tareeka:** sirf Python version; Node net module ka code mera nahi chala, isliye uska output nahi.`,
    `**Edge cases:** partial recv (TCP byte-stream hai, message sima nahi): loop me recv karna.`,
    `**Nahi chalaya:** Node.js, kai clients, bade data par partial reads, asli judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Maanna ki ek send = ek recv.** (2) **Close ko bhoolna (fd leak).** (3) **SO_REUSEADDR ke bina restart par "Address already in use".** (4) **Blocking server par ek client ke atakne par baaki ka rukna.**`],
  code:{demo:false, src:`# Server (Python)
s=socket.socket(); s.setsockopt(SOL_SOCKET,SO_REUSEADDR,1); s.bind(('10.9.0.2',7100)); s.listen()
c,a=s.accept(); d=c.recv(100); c.send(d); c.close()
# Client
s=socket.create_connection(('10.9.0.2',7100)); s.send(b'hello'); print(s.recv(10)); s.close()
# My run printed b'hello'; Node.js version NOT run, real judge NOT run`, note:NOTE},
  mistakes:[
    `**Ek send ko ek recv maanna.** TCP byte-stream hai.`,
    `**SO_REUSEADDR bhoolna.** Restart par bind fail ho sakta.`],
  quiz:[
    {q:`Echo server ke kadam?`, a:`**bind, listen, accept, recv, send wahi, close.**`},
    {q:`Mere run me kaun pehle band hua?`, a:`**Server (isliye uske paas TIME-WAIT).**`}],
  recap:`Pahaad analogy, server, client, mera run, capture, close, TIME-WAIT, ports, ek client, tareeka, edge cases, nahi chalaya, galtiyan.`,
  can:[`TCP echo server/client likh sakte ho.`, `Byte-stream ka matlab samjha sakte ho.`]},

{ i:10, icon:'mail', title:'Practice: write a UDP chat sender and receiver and compare behavior on packet loss',
  hook:`Ye practice maine asli lab me chalayi (judge nahi). **UDP sender ne 1000 numbered datagram bheje, 10% receiver par gira diye: 903 pahunche, 0 duplicate, 0 out-of-order, koi dobara nahi bheja gaya. Tulna me TCP par 5% loss me 1000 me se sab 1000 pahunche par p99 195.20 ms (UDP: 942 pahunche, p99 0.28 ms).** Interactive chat nahi banayi, sirf sender/receiver ka loss test.`,
  points:[
    `**Analogy:** postcard (UDP) vs registry (TCP).`,
    `**Sender (asli):** UDP socket, 1000 baar sendto, har ek me ginti, beech me 0.5 ms ruk.`,
    `**Receiver (asli):** bind, recvfrom, set me ginti rakhta, 2 s ke baad ruk jata.`,
    `**Loss (asli, 10%):** 903 of 1000 distinct pahunche; 97 kho gaye, koi retransmit nahi.`,
    `**Duplicate/order (asli):** 0 duplicate, 0 out-of-order: chhote LAN par.`,
    `**Mera bug:** pehle drop rule sender ke OUTPUT par lagaya to sendto me PermissionError (Operation not permitted) aaya aur sirf 1 aaya; rule receiver INPUT par rakha.`,
    `**TCP ke saath tulna (asli, 5% loss):** TCP: 1000 me 1000 pahunche, p50 0.16 ms, p99 195.20 ms, max 213.54 ms.`,
    `**UDP ke saath tulna (asli, 5% loss):** 942 pahunche, p50 0.14 ms, p99 0.28 ms, max 1.06 ms.`,
    `**Seekh:** TCP me kuch nahi khota par kuch der ruk jata; UDP me kuch kho jata par jaldi.`,
    `**Chat ke liye matlab:** kho gaya message dubara bhejna ho to application ko ack aur retry khud likhna padega.`,
    `**Nahi chalaya:** interactive chat, WAN, reordering. Tulna barabar nahi (TCP me loss dono taraf). Asli judge nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **UDP me sab message pahunchne ki ummeed.** (2) **Loss rule galat jagah lagana.** (3) **Maanna ki TCP aur UDP ke numbers seedhe barabar tulna hain.** (4) **recvfrom ko bina timeout ke chhodna (hamesha atka rahe).**`],
  code:{demo:false, src:`# My Python lab (10% UDP drop at receiver INPUT)
UDP received 903 of 1000 distinct, dup 0, out-of-order 0
# 5% loss, 1000 msgs every 5 ms:
tcp delivered n=1000 p50 0.16 ms p99 195.20 ms max 213.54 ms
udp delivered n=942  p50 0.14 ms p99 0.28 ms   max 1.06 ms
# my bug: drop rule on sender OUTPUT -> sendto PermissionError; fixed`, note:NOTE},
  mistakes:[
    `**UDP me sab message pahunchne ki ummeed.** Mere test me 97 kho gaye.`,
    `**TCP/UDP numbers ko seedhi tulna maanna.** Loss ki directions alag thi.`],
  quiz:[
    {q:`10% loss par mere UDP me kitne pahunche?`, a:`**903 of 1000.**`},
    {q:`TCP ka p99 UDP se itna zyada kyun?`, a:`**Kho gaye segment ke dobara aane tak baaki ruke (~200 ms).**`}],
  recap:`Postcard/registry analogy, sender, receiver, loss, duplicate, mera bug, TCP tulna, UDP tulna, seekh, chat, nahi chalaya, galtiyan.`,
  can:[`UDP aur TCP ka loss behaviour compare kar sakte ho.`, `Meri tulna ki seema bata sakte ho.`]},

{ i:11, icon:'help', title:'Interview: TCP vs UDP — when would you choose UDP?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: TCP connection-oriented, reliable, ordered, flow aur congestion control ke saath; UDP connectionless, bina guarantee ke, 8 byte header. UDP chuno jab purana data bekaar ho (call, game, live video), jab chhota sawal-jawab ho (DNS), ya jab apna protocol banana ho (QUIC). Mere lab me 5% loss par TCP ka p99 195.20 ms vs UDP 0.28 ms (UDP me 58 message kho gaye).**`,
  points:[
    `**Analogy:** registry vs postcard.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; numbers meri lab ke (LAN, tiny RTT).`,
    `**TCP:** handshake, ack, retransmission, order, flow aur congestion control; header 20 byte+ (mere me 32-40 options ke saath).`,
    `**UDP:** koi connection nahi, header 8 byte (mera capture: udplen 17 = 8 + 9).`,
    `**Mera data (asli):** 10% loss par UDP 903/1000; 5% loss par TCP p99 195.20 ms vs UDP p99 0.28 ms (942 pahunche).`,
    `**UDP kab:** real-time media, games (purana state bekaar), DNS (ek chhota sawal), multicast.`,
    `**TCP kab:** file/web/email: jahan har byte sahi aur order me chahiye.`,
    `**QUIC (theory):** UDP par reliable, multi-stream; HTTP/3.`,
    `**Follow-up:** UDP par reliability chahiye to ack/sequence khud: itna kaam to TCP kyun nahi (jawab: HOL, control).`,
    `**Seekh:** UDP "kam" nahi, alag tradeoff hai.`,
    `**Nahi chalaya:** WAN, QUIC, real-time media. **Verify karo.**`,
    `**Galtiyan:** (1) **UDP ko hamesha tez maanna.** (2) **UDP me security/order ki ummeed.** (3) **TCP ko real-time ke liye hamesha galat maanna.** (4) **Congestion control ko UDP me bhoolna (apps ko khud karna chahiye).**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
TCP: connection, reliable, ordered, flow+congestion control ; UDP: 8-byte header, no guarantee
choose UDP: real-time (call/game), DNS, custom protocol (QUIC)
// My lab: 5% loss -> TCP p99 195.20 ms (all 1000 delivered) vs UDP p99 0.28 ms (942 delivered)`, note:NOTE},
  mistakes:[
    `**UDP ko hamesha tez bolna.** Tradeoff hai, loss ka risk.`,
    `**Congestion control bhoolna.** UDP apps ko khud sochna padta.`],
  quiz:[
    {q:`UDP kab chunein?`, a:`**Jab purana data bekaar ho (call, game), DNS jaisa chhota sawal, ya apna protocol (QUIC).**`},
    {q:`Mere lab me TCP aur UDP ka p99?`, a:`**195.20 ms aur 0.28 ms (5% loss).**`}],
  recap:`Registry analogy, mera tareeka, TCP, UDP, mera data, UDP kab, TCP kab, QUIC, follow-up, seekh, nahi chalaya, galtiyan.`,
  can:[`TCP aur UDP ka fark bata sakte ho.`, `UDP chunne ke karan de sakte ho.`]},

{ i:12, icon:'help', title:'Interview: Explain the TCP three-way handshake and why it is needed',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: client SYN (apna starting number), server SYN-ACK (apna number + client ka +1 ack), client ACK. Isse dono taraf ke starting sequence numbers sync hote aur dono directions ki pahunch confirm hoti. Mera capture: SYN seq=1237431408, SYN-ACK seq=3889073890 ack=1237431409, phir ACK ack=3889073891. SYN gira dene par connect 1.007 s me hua (retransmit 1 s par).**`,
  points:[
    `**Analogy:** phone: "hello?" "haan, hello, aap sunn rahe?" "haan sunn raha".`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha.`,
    `**Step 1 (asli):** SYN, seq=1237431408 (random), options MSS=1460, SACK, timestamps, wscale 10.`,
    `**Step 2 (asli):** SYN-ACK, seq=3889073890, ack=1237431409 (+1): server ne bhi apna number diya.`,
    `**Step 3 (asli):** ACK, ack=3889073891 (+1): client ne server ka number maana.`,
    `**Kyun zaroori:** dono taraf ke starting numbers sync hon; ek taraf ka bhej/sunn confirm; purane (stale) SYN se bachav.`,
    `**Random starting number kyun (theory):** purane connection ke packets ya andaza lagane se bachav.`,
    `**Options (asli):** isi waqt MSS, window scale tay hote.`,
    `**Failure (asli):** SYN kho jaye to client 1 s baad dobara bhejta (mera test: 1.007 s).`,
    `**Follow-up:** 4-way close kyun: dono directions alag band; TIME_WAIT (mera test: server par).`,
    `**Nahi chalaya:** SYN cookies ka asar, simultaneous open. **Verify karo.**`,
    `**Galtiyan:** (1) **Teen ki jagah do packet bolna.** (2) **SYN me data bhejne wala maanna (aam taur par nahi).** (3) **ISN ko hamesha 0 bolna.** (4) **Ack ka +1 bhoolna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka) + my capture
SYN      seq=1237431408 (MSS=1460 SACK TS WS=10)
SYN-ACK  seq=3889073890 ack=1237431409
ACK      seq=1237431409 ack=3889073891
// SYN dropped for 0.6 s -> connect 1.007 s`, note:NOTE},
  mistakes:[
    `**Kyun zaroori batana bhoolna.** Sirf teen naam ratna kaafi nahi.`,
    `**Ack ka +1 bhoolna.** SYN ek sequence number kharch karta.`],
  quiz:[
    {q:`Handshake kyun zaroori?`, a:`**Dono taraf ke starting sequence numbers sync aur dono directions confirm.**`},
    {q:`Mere capture me SYN-ACK ka ack?`, a:`**1237431409 (client ke seq + 1).**`}],
  recap:`Phone analogy, mera tareeka, step 1-3, kyun, random ISN, options, failure, follow-up, nahi chalaya, galtiyan.`,
  can:[`Handshake samjha sakte ho.`, `Seq/ack ka hisaab dikha sakte ho.`]},

{ i:13, icon:'help', title:'Interview: Flow control vs congestion control?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: Flow control receiver ko bachata (receive window, rwnd), congestion control network ko (cwnd). Sender utna bhejta jo dono me kam ho. Mera asli test: receiver ne nahi padha to sender 14,336 bytes par ruka, ss me rwnd_limited 100% (flow control). Alag test: tbf 20 Mbit par cubic/reno/bbr ~19 Mbit/s, aur bulk ke dauran queue delay median 36.5 ms (congestion/network ki seema).**`,
  points:[
    `**Analogy:** gilas bhar jaana (flow) vs sadak ka jam (congestion).`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha.`,
    `**Flow control:** receiver ke liye; receive window ack me; mera test: 14,336 byte par ruka.`,
    `**Congestion control:** network ke liye; sender ka khud ka cwnd: slow start, AIMD.`,
    `**Sender kitna bhejta:** min(cwnd, rwnd) (theory).`,
    `**Mera flow test (asli):** ss: rwnd_limited:2004ms(100.0%), Send-Q 7944, wscale 0,10.`,
    `**Mera network-limit test (asli):** tbf 20 Mbit: reno 19.1, cubic 19.1, bbr 18.9 Mbit/s.`,
    `**Bufferbloat (asli):** connect idle 0.014 ms vs bulk ke dauran median 36.5 ms.`,
    `**Seekh:** dono sender ko roke par alag wajah se: ek receiver, ek network.`,
    `**Follow-up:** loss kaise congestion ka sanket (theory): duplicate ack/timeout.`,
    `**Nahi chalaya:** WAN RTT par algorithms ka fark, cwnd graph. **Verify karo.**`,
    `**Galtiyan:** (1) **Dono ko ek maanna.** (2) **rwnd ko network ki speed maanna.** (3) **Congestion ke liye receiver ko zimmedar maanna.** (4) **min(cwnd, rwnd) bhoolna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
flow control : receiver's window (rwnd) in ACKs ; congestion control : sender's cwnd (slow start, AIMD)
send limit = min(cwnd, rwnd)
// My lab: receiver not reading -> sender stuck at 14336 B (rwnd_limited 100%) ; tbf 20 Mbit -> ~19 Mbit/s for reno/cubic/bbr`, note:NOTE},
  mistakes:[
    `**Flow aur congestion control ko ek maanna.** Karan aur nishana alag.`,
    `**Sender ke limit me min(cwnd, rwnd) bhoolna.** Dono lagte.`],
  quiz:[
    {q:`Flow control kis ke liye?`, a:`**Receiver ko bharne se bachane ke liye (rwnd).**`},
    {q:`Congestion control kis ke liye?`, a:`**Network ko bharne se bachane ke liye (cwnd).**`}],
  recap:`Gilas/sadak analogy, mera tareeka, flow, congestion, min, mera flow test, network test, bufferbloat, seekh, follow-up, nahi chalaya, galtiyan.`,
  can:[`Flow aur congestion control ka fark bata sakte ho.`, `min(cwnd, rwnd) samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
