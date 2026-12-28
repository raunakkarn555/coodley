// Stage 7.2 · Chapter c7-2-3 Transport Layer — TCP & UDP · topics 5-8
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13, ip netns lab ta<->tb veth, iptables statistic drop, tc tbf, ss, nstat): flow control test (receiver ne 4096 rcvbuf ke saath padha hi nahi: sender ne 2 s me 14,336 bytes bheje phir ruka; ss: Send-Q 7944, rwnd_limited 100%, rto 216 backoff 3; baad me server ne poora 14,336 padha, kuch kho nahi); congestion control reno/cubic/bbr ka tbf 20 Mbit par 3 MB transfer (19.1, 19.1, 18.9 Mbit/s: link ki seema, koi fark nahi; 1% loss par bhi ~19 Mbit/s; retransmits tbf queue ke overflow se); bufferbloat (connect idle 0.014 ms vs bulk upload ke dauran median 36.5 ms, max 46.0 ms); head-of-line blocking (1000 messages har 5 ms: TCP p50 0.16 ms, p99 195.20 ms, max 213.54 ms; UDP p50 0.14, p99 0.28, max 1.06 ms par 942/1000 delivered; TCP me loss dono taraf 5%, UDP me ek taraf 5%: tulna bilkul barabar nahi); listen(1) backlog test (6 connects me 2 ok, 4 timeout 3 s; ListenOverflows 24, ListenDrops 24; ye mera apna lab hai, spoofed SYN flood nahi). VM me tc netem nahi, lab RTT ~0.1 ms, isliye WAN delay par congestion control ka asli fark maine nahi dekha. Maine QUIC/HTTP3, asli SYN flood, DDoS, cwnd graphs, WAN nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'sliders', title:'Flow control — sliding window, receiver window',
  hook:`Flow control receiver ko overwhelm hone se bachata: receiver apni khaali buffer jagah (**receive window**) batata, sender utna hi bhejta. **Mera asli test: receiver ne 4096 byte buffer rakha aur padha hi nahi: sender ne 14,336 bytes bheje aur ruk gaya (ss: Send-Q 7944, rwnd_limited 100%). Baad me jab receiver ne padha to poore 14,336 byte mile: kuch kho nahi.**`,
  points:[
    `**Analogy:** gilas bhar gaya to paani daalna ruk jaaye.`,
    `**Receive window:** receiver har ack ke saath batata ki aur kitne byte le sakta.`,
    `**Sliding window:** window aage khisakti jaise ack aate; ek saath kai segments bina ack ke udaan me.`,
    `**Mera test (asli):** server SO_RCVBUF 4096, accept ke baad 4 s tak recv nahi; client SO_SNDBUF 4096.`,
    `**Sender ruka (asli):** 2 s me sirf 14,336 byte accept hue (non-blocking send), phir aage nahi.`,
    `**ss ka sach (asli):** Send-Q 7944 (bhejna baaki), rwnd_limited:2004ms (100.0%), rto:216, backoff:3.`,
    `**Zero window:** receiver bhar gaya to window 0; sender ruka rehta aur kabhi-kabhi probe bhejta (theory; mere ss me retransmit 1448 byte).`,
    `**Baad me (asli):** server ne padha: 14,336 byte, jitna bheja utna: koi data nahi khoya.`,
    `**Window scale (asli):** SYN me wscale 10: window 64 KB se bada ho sakta (63 x 1024 byte ka hisaab).`,
    `**Seekh:** flow control receiver ki seema hai; network ki seema alag (congestion).`,
    `**Nahi chalaya:** window update packets ka poora trace, silly window, auto-tuning. **Verify karo.**`,
    `**Galtiyan:** (1) **Flow control ko congestion control maanna.** (2) **Rukne ko data loss maanna.** (3) **Window ko packets me ginna (ye bytes me).** (4) **Window scale bhoolna.**`],
  code:{demo:false, src:`# My lab (receiver SO_RCVBUF 4096, never reads for 4 s; sender SO_SNDBUF 4096)
client: 14336 bytes accepted in 2 s, then blocked
ss -tin: Send-Q 7944  rto:216 backoff:3  rwnd_limited:2004ms(100.0%)  wscale:0,10
server later read 14336 bytes (nothing lost)`, note:NOTE},
  mistakes:[
    `**Flow aur congestion control ko ek maanna.** Flow receiver ke liye, congestion network ke liye.`,
    `**Rukne ko loss maanna.** Mere test me data poora mila.`],
  quiz:[
    {q:`Receiver na padhe to sender ka kya hota?`, a:`**Window bhar jati aur sender ruk jata (mere test me 14,336 byte par).**`},
    {q:`Kya data kho gaya?`, a:`**Nahi: server ne baad me poore 14,336 byte padhe.**`}],
  recap:`Gilas analogy, receive window, sliding window, mera test, sender ruka, ss, zero window, baad me, scale, seekh, nahi chalaya, galtiyan.`,
  can:[`Flow control samjha sakte ho.`, `Receive window ka role bata sakte ho.`]},

{ i:6, icon:'trend', title:'Congestion control — slow start, congestion avoidance, AIMD',
  hook:`Congestion control network ko bharne se bachata: sender apna **cwnd** (kitna ek saath udaan me) dheere badhata, loss par ghatata. **Slow start** (teji se), **congestion avoidance/AIMD** (dheere badhao, loss par aadha). **Mera asli test: tbf se link 20 Mbit par rokkar 3 MB bheja: reno 19.1, cubic 19.1, bbr 18.9 Mbit/s: teeno link ki seema par, koi fark nahi (WAN delay maine emulate nahi kiya). Bulk upload ke dauran connect time 0.014 ms se badhkar median 36.5 ms (bufferbloat).**`,
  points:[
    `**Analogy:** sadak par gaadiyan: jam dikhe to speed kam karo, khuli ho to dheere badhao.`,
    `**cwnd:** sender ka andaza ki network kitna sambhal sakta; flow control ke rwnd se alag.`,
    `**Slow start (theory):** cwnd har RTT me lagbhag double; ssthresh tak.`,
    `**Congestion avoidance / AIMD (theory):** har RTT +1 segment (additive increase), loss par aadha (multiplicative decrease).`,
    `**Algorithms mere VM par (asli):** reno, cubic, bbr available; default bbr (sysctl).`,
    `**Mera test (asli):** 3 MB, tbf 20 Mbit: reno 19.1 / cubic 19.1 / bbr 18.9 Mbit/s: teeno ~link rate.`,
    `**1% loss par (asli):** teeno phir bhi ~18.9-19.0 Mbit/s: lab me RTT chhota hone se loss ka asar kam.`,
    `**Kyun fark nahi dikha (andaza):** RTT ~0.1 ms aur seedhi link-limit; algorithms ka asli fark lambe RTT/loss par dikhta, jo main emulate nahi kar paya (netem nahi).`,
    `**Retransmits (asli):** loss 0 par bhi reno 17, cubic 5, bbr 25 retransmit: tbf ki queue bharne se (meri vyakhya, pakki nahi).`,
    `**Bufferbloat (asli):** idle me naya connect 0.014 ms; bulk upload chalte median 36.5 ms, max 46.0 ms: bhari queue delay badha deti.`,
    `**Nahi chalaya:** WAN RTT, cwnd graph, fairness, ECN. Isliye algorithms ka "jeetne wala" nahi bata sakta. **Verify karo.**`,
    `**Galtiyan:** (1) **cwnd aur rwnd ko ek maanna.** (2) **Ek LAN test se algorithm ka vijeta chunna.** (3) **Queue delay ko network ki speed ka hissa maanna.** (4) **AIMD ko tez badhne wala maanna (badhna dheema, ghatna aadha).**`],
  code:{demo:false, src:`# My lab: tc qdisc tbf rate 20mbit ; 3 MB transfer
loss 0     reno 19.1 Mbit/s  cubic 19.1  bbr 18.9      (all link-limited)
loss 1%    reno 19.0         cubic 18.9  bbr 18.9
bufferbloat: connect idle 0.014 ms ; during bulk median 36.5 ms max 46.0 ms
# No WAN delay (netem missing): algorithm winner NOT determined`, note:NOTE},
  mistakes:[
    `**LAN test se algorithm ka vijeta batana.** Maine WAN delay nahi dekha.`,
    `**cwnd aur rwnd ko ek maanna.** Ek network ke liye, ek receiver ke liye.`],
  quiz:[
    {q:`Mere test me teeno algorithms ka speed?`, a:`**~19 Mbit/s (reno 19.1, cubic 19.1, bbr 18.9): link ki seema.**`},
    {q:`Bufferbloat ka asli data?`, a:`**Connect idle 0.014 ms vs bulk ke dauran median 36.5 ms.**`}],
  recap:`Sadak analogy, cwnd, slow start, AIMD, algorithms, mera test, 1% loss, kyun fark nahi, retransmits, bufferbloat, nahi chalaya, galtiyan.`,
  can:[`Slow start aur AIMD samjha sakte ho.`, `Meri seema bata sakte ho.`]},

{ i:7, icon:'layers', title:'Head-of-line blocking and why HTTP/3 uses QUIC over UDP',
  hook:`TCP bytes ko order me deta: beech ka ek segment kho jaye to uske baad ke aaye hue bytes bhi ruk jaate (**head-of-line blocking**). **Mera asli test (1000 chhote messages, har 5 ms, 5% loss): TCP me p50 0.16 ms par p99 195.20 ms aur max 213.54 ms; UDP me p50 0.14 ms, p99 0.28 ms, max 1.06 ms (par 942/1000 hi pahunche).** Tulna barabar nahi: TCP me loss dono taraf, UDP me ek taraf. QUIC maine nahi chalaya.`,
  points:[
    `**Analogy:** ek line ki gaadiyan: aage wali kharab to peeche sab ruk gaye.`,
    `**Kyun TCP me:** ek hi ordered byte-stream; receiver beech ka hissa mile bina aage wala application ko nahi deta.`,
    `**Mera test (asli, TCP):** n=1000, p50 0.16 ms, p99 195.20 ms, max 213.54 ms: kuch messages ~200 ms ruke (RTO ke aas-paas).`,
    `**Mera test (asli, UDP):** n=942, p50 0.14 ms, p99 0.28 ms, max 1.06 ms: koi intezaar nahi, par 58 message kho gaye.`,
    `**Tradeoff:** TCP sab deta par der se; UDP jaldi deta par kuch kho jata.`,
    `**Tulna ki seema:** TCP me 5% drop dono directions (data aur ack), UDP me sirf data ek taraf: isliye numbers seedhe barabar nahi.`,
    `**HTTP/2 ki dikkat (theory):** kai streams ek TCP connection par: ek packet loss sab streams rok deta.`,
    `**QUIC (theory):** UDP ke upar apna reliable, alag-alag streams wala protocol: ek stream ka loss doosre ko nahi rokta; HTTP/3 isi par.`,
    `**Aur fayde (theory):** handshake me TLS jud jata, connection migration.`,
    `**Kyun UDP par:** nayi TCP kernel/middleboxes me badalna mushkil; UDP par user space me naya protocol chal jata (theory).`,
    `**Nahi chalaya:** asli QUIC/HTTP3, multi-stream test. Mera test sirf TCP vs UDP stall. **Verify karo.**`,
    `**Galtiyan:** (1) **Maanna ki TCP me loss sirf throughput girata (latency spike bhi).** (2) **HTTP/2 ko HOL se mukt maanna (TCP level par nahi).** (3) **QUIC ko "UDP jaisa unreliable" maanna.** (4) **Mere TCP/UDP test ko barabar ki tulna maanna.**`],
  code:{demo:false, src:`# My Python: 1000 messages, one every 5 ms, 5% loss (TCP: dropped at INPUT both sides; UDP: receiver side only)
tcp delivered n=1000 p50 0.16 ms  p99 195.20 ms  max 213.54 ms
udp delivered n=942  p50 0.14 ms  p99 0.28 ms    max 1.06 ms   (58 lost)
# QUIC NOT run. Comparison is not equal (loss directions differ).`, note:NOTE},
  mistakes:[
    `**Loss ko sirf throughput ka masla maanna.** Latency me bhi spike aata.`,
    `**QUIC ko unreliable maanna.** Wo UDP par apni reliability banata.`],
  quiz:[
    {q:`Mere TCP test me p99 latency?`, a:`**195.20 ms (UDP me 0.28 ms).**`},
    {q:`Head-of-line blocking kya?`, a:`**Ek segment kho jane par baad ke aaye bytes bhi ruk jaana.**`}],
  recap:`Line analogy, kyun TCP me, mera TCP, mera UDP, tradeoff, seema, HTTP/2, QUIC, fayde, kyun UDP, nahi chalaya, galtiyan.`,
  can:[`HOL blocking samjha sakte ho.`, `QUIC ka maksad bata sakte ho.`]},

{ i:8, icon:'warn', title:'SYN flood and basic DDoS ideas',
  hook:`SYN flood me attacker bahut SYN bhejta par handshake poora nahi karta, server ki half-open connections ki jagah bhar jaati. **Maine asli flood nahi chalaya (na kisi aur ko nishana banaya). Apne alag lab me sirf ek chhota backlog test kiya: server ne listen(1) kiya aur accept kabhi nahi: 6 connects me 2 ok, baaki 4 timeout (3 s); ListenOverflows=24, ListenDrops=24 (retransmitted SYN bhi jod ke).** Ye spoofed flood nahi, bas queue bharne ka chhota example hai.`,
  points:[
    `**Analogy:** restaurant me bahut log table book karke aaye hi nahi: asli customers ko jagah nahi.`,
    `**Normal handshake:** SYN aaya, server ne SYN-ACK bheja aur aadhi-khuli connection yaad rakhi, ACK aane par poori.`,
    `**SYN flood (theory):** SYN ki barish, ACK kabhi nahi: queue bhar jaati.`,
    `**Mera chhota test (asli, apna lab):** listen(1), accept nahi: pehle 2 connects turant ok (kernel ne queue me rakhe), baaki 4 ne 3 s tak jawab nahi paya.`,
    `**Counters (asli):** TcpExtListenOverflows=24, TcpExtListenDrops=24 (client ke SYN retransmit bhi ginti me).`,
    `**ss (asli):** LISTEN Recv-Q 2, Send-Q 1: queue ki seema; 2 connections CLOSE-WAIT, bina accept.`,
    `**Mera VM ke settings (asli):** tcp_syncookies=1, tcp_max_syn_backlog=512, somaxconn=4096.`,
    `**SYN cookies (theory):** server state rakhe bina cookie seq me chhupakar; jawab sahi ACK aaye tabhi connection.`,
    `**DDoS (theory):** kai machines se bhaari traffic; bachav: rate limit, anycast/CDN, filtering. Ek VM test se ye nahi dikhta.`,
    `**Naitik seema:** main sirf apne namespace me chala; kisi asli server ya network par flood nahi kiya aur karna bhi nahi chahiye.`,
    `**Nahi chalaya:** spoofed SYN flood, SYN cookies ka asar, UDP/DNS amplification, DDoS mitigation. **Verify karo.**`,
    `**Galtiyan:** (1) **Mere backlog test ko SYN flood maanna.** (2) **Asli sites par "test" karna (galat aur kanooni dikkat).** (3) **SYN cookies ko hamesha mukt hal maanna.** (4) **DDoS ko sirf ek machine ka masla maanna.**`],
  code:{demo:false, src:`# My own netns lab (not a spoofed flood): server listen(1), never accept()
6 connects: ok, ok, timeout 3s x4
nstat: TcpExtListenOverflows=24 TcpExtListenDrops=24
ss -ltn: LISTEN Recv-Q 2 Send-Q 1
sysctl: tcp_syncookies=1 tcp_max_syn_backlog=512 somaxconn=4096`, note:NOTE},
  mistakes:[
    `**Apne chhote test ko asli flood maanna.** Wo sirf queue bharna tha.`,
    `**Kisi asli server par flood test karna.** Galat hai; sirf apne lab me.`],
  quiz:[
    {q:`Mere backlog test me 6 connects ka natija?`, a:`**2 ok, 4 timeout (listen(1), accept nahi).**`},
    {q:`SYN cookies kya karte?`, a:`**Server state rakhe bina cookie seq me chhupa deta (theory).**`}],
  recap:`Restaurant analogy, normal handshake, SYN flood, mera test, counters, ss, settings, SYN cookies, DDoS, seema, nahi chalaya, galtiyan.`,
  can:[`SYN flood ka idea samjha sakte ho.`, `Backlog aur SYN cookies bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
