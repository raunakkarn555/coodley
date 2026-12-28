// Stage 7.2 · Chapter c7-2-3 Transport Layer — TCP & UDP · topics 0-4
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13, ip netns lab ta<->tb 10.9.0.1/10.9.0.2 veth, iptables statistic drop, tc tbf, ss, nstat, apna AF_PACKET capture): TCP handshake/data/close capture (SYN options MSS=1460, SACK, timestamps, window scale 10; headers 40 B SYN, 32 B baad me), UDP frame capture (8 B header), ports/sockets (same ip:port par doosra bind "Address already in use"; ek listening port par 3 clients, alag source ports), TIME-WAIT ss se, SYN drop karne par connect 1.007 s, loss test (UDP 10% par 903/1000; TCP 2 MB par 5% loss: 45 fast retransmit), flow control test (receiver ne nahi padha: sender 14,336 bytes par ruka), cubic/reno/bbr ka tbf 20 Mbit par 3 MB transfer (teeno ~19 Mbit/s), bufferbloat (connect idle 0.014 ms vs bulk ke dauran median 36.5 ms), head-of-line blocking (TCP p99 195.2 ms vs UDP p99 0.28 ms), listen(1) backlog test. Is VM me tc netem nahi hai (delay emulate nahi ho saka), isliye lab ka RTT ~0.1 ms hai, asli WAN jaisa nahi. Mera bug: pehle UDP loss iptables OUTPUT par lagaya to sendto ko EPERM mila (1/1000 aaya); loss ko receiver ke INPUT par rakhkar dobara chalaya. Maine QUIC, asli SYN flood (spoofed), WAN congestion nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'link', title:'Ports, sockets and multiplexing',
  hook:`IP address machine tak pahunchata, **port** batata kaun si application. Socket = (IP, port) ka sira. **Asli test: ek hi 10.9.0.2:7301 par listen karne wale server ne 3 clients accept kiye, jinke source ports 43048, 43056, 43064 alag the; doosra bind same ip:port par "Address already in use" se fail hua. Linux ka ephemeral port range 32768-60999.**`,
  points:[
    `**Analogy:** building ka pata (IP) aur flat number (port).`,
    `**Port:** 16 bit number, 0-65535; chhote numbers (0-1023) aam taur par standard services ke liye (theory).`,
    `**Socket:** program ka network sira; TCP me connection ek 4-tuple se pehchana jata: (src IP, src port, dst IP, dst port).`,
    `**Mera test (asli):** server 10.9.0.2:7301; 3 clients ke source ports 43048, 43056, 43064: teeno ka server side ek hi local address.`,
    `**Multiplexing:** ek port par kai connections: 4-tuple alag hone se kernel unhe alag rakhta.`,
    `**Demultiplexing:** aane wale segment ko 4-tuple (ya UDP me dst port) se sahi socket tak pahunchana.`,
    `**Double bind (asli):** doosre socket ka same 10.9.0.2:7300 par bind: "Address already in use".`,
    `**Ephemeral ports (asli):** /proc/sys/net/ipv4/ip_local_port_range = 32768 60999: client ko khud chunne wale ports.`,
    `**ss (asli):** ss -tan me connections ki state aur local/peer address dikhte; mere test ke baad 3 TIME-WAIT entries.`,
    `**Seekh:** server ko har client ke liye alag port nahi chahiye; kernel 4-tuple se baant leta.`,
    `**Nahi chalaya:** SO_REUSEPORT ka load-balancing, UDP socket sharing, port exhaustion. **Verify karo.**`,
    `**Galtiyan:** (1) **Maanna ki har client ke liye server ko alag port chahiye.** (2) **Port ko IP ka hissa maanna.** (3) **Do server ek hi ip:port par bind karne ki koshish.** (4) **Ephemeral range ko fixed 1024-65535 maanna.**`],
  code:{demo:false, src:`# My lab (python sockets + ss)
server listens 10.9.0.2:7301 ; 3 clients -> local ports [43048, 43056, 43064]
  accepted from ('10.9.0.1', 43048) on local ('10.9.0.2', 7301)  (same for 43056, 43064)
second bind 10.9.0.2:7300 -> Address already in use
cat /proc/sys/net/ipv4/ip_local_port_range -> 32768 60999`, note:NOTE},
  mistakes:[
    `**Server ko har client ke liye alag port sochna.** Ek port par kai connections chalte.`,
    `**Do processes ko ek hi ip:port par bind karna.** Address already in use aata.`],
  quiz:[
    {q:`TCP connection ko kaun pehchanta?`, a:`**4-tuple: src IP, src port, dst IP, dst port.**`},
    {q:`Mere test me 3 clients ka server port?`, a:`**Teeno ka 7301; source ports alag (43048, 43056, 43064).**`}],
  recap:`Flat number analogy, port, socket, mera test, multiplexing, demux, double bind, ephemeral, ss, seekh, nahi chalaya, galtiyan.`,
  can:[`Port aur socket ka fark bata sakte ho.`, `Multiplexing samjha sakte ho.`]},

{ i:1, icon:'mail', title:'UDP — header, use cases (DNS, video, games, QUIC)',
  hook:`UDP simple: bina connection ke datagram bhejo, na ack, na retransmission. **Mere capture me 9 byte ke "hello udp" ke saath UDP length 17 (8 byte header + 9), frame 51 byte (14 + 20 + 17). Loss test: 10% drop par 1000 me se 903 hi pahunche, koi dobara nahi bheja gaya.** Use cases: DNS, video/voice call, games, QUIC (theory).`,
  points:[
    `**Analogy:** postcard: daal do, pahunche ya na pahunche, koi rasid nahi.`,
    `**Header (asli):** 8 byte: src port, dst port, length, checksum; mere capture me udplen = 17 jab payload 9 byte.`,
    `**Frame size (asli):** 14 Ethernet + 20 IP + 8 UDP + 9 data = 51.`,
    `**Connectionless:** handshake nahi; pehla packet hi data.`,
    `**Loss (asli):** 10% drop par 903/1000 pahunche; 0 duplicate, 0 out-of-order (chhote LAN par).`,
    `**Mera bug:** pehle drop rule sender ke OUTPUT par lagaya to sendto ko "Operation not permitted" mila aur sirf 1 aaya; rule receiver ke INPUT par rakha tab 903.`,
    `**Latency (asli):** 5% loss par UDP ka p99 0.28 ms, 942/1000 delivered: koi intezaar nahi.`,
    `**Kab UDP (theory):** real-time (call, game) jahan purana data bekaar, DNS ka chhota sawal-jawab, aur QUIC jaisa naya protocol jo reliability khud banata.`,
    `**Kya application ko khud sambhalna:** loss, order, duplicate (agar zaroori ho).`,
    `**Broadcast/multicast:** UDP me hota, TCP me nahi (theory).`,
    `**Nahi chalaya:** DNS-over-UDP, QUIC, jitter buffers, UDP checksum failure. **Verify karo.**`,
    `**Galtiyan:** (1) **UDP ko "bekaar" protocol maanna.** (2) **UDP par order/delivery ki ummeed.** (3) **Bade UDP packet (MTU se bade) ke fragmentation ko bhoolna.** (4) **Loss test me galat jagah (OUTPUT) rule lagana.**`],
  code:{demo:false, src:`# My capture (lab veth): udp 10.9.0.1:35431>10.9.0.2:7200 udplen=17 frame=51
# 17 = 8 (header) + 9 ("hello udp")   ; 51 = 14 + 20 + 17
# My Python: 1000 datagrams, 10% dropped at receiver INPUT -> received 903 of 1000, dup 0, out-of-order 0
# first attempt (drop on sender OUTPUT) gave sendto PermissionError: my bug`, note:NOTE},
  mistakes:[
    `**UDP se delivery ki guarantee maanna.** Wo nahi deta.`,
    `**Loss rule galat jagah lagana.** Sender ke OUTPUT par sendto error aata.`],
  quiz:[
    {q:`UDP header kitne byte ka?`, a:`**8 byte (mere capture me udplen 17 = 8 + 9).**`},
    {q:`10% drop par mere 1000 me kitne pahunche?`, a:`**903.**`}],
  recap:`Postcard analogy, header, frame size, connectionless, loss, mera bug, latency, kab UDP, application ka kaam, multicast, nahi chalaya, galtiyan.`,
  can:[`UDP ka header bata sakte ho.`, `UDP ke use cases samjha sakte ho.`]},

{ i:2, icon:'table', title:'TCP — segment header, sequence and acknowledgement numbers',
  hook:`TCP har byte ko ginti deta (sequence number); receiver batata "ab tak itna mila" (ack number). **Mere asli capture: SYN seq=1237431408 (random starting number), SYN-ACK seq=3889073890 ack=1237431409. Client ne 5 byte "hello" bheje (seq 1237431409), server ka ack 1237431414 (= seq + 5). SYN ke options: MSS=1460, SACK, timestamps, window scale 10; header SYN me 40 byte, baad me 32 byte.**`,
  points:[
    `**Analogy:** kitaab ke page number: "mujhe 1000 tak mil gaya, ab 1001 bhejo".`,
    `**Header (theory):** ports, seq, ack, header length, flags (SYN, ACK, FIN, RST, PSH), window, checksum, options.`,
    `**Starting number random (asli):** mera SYN seq=1237431408; server ka 3889073890: har connection me alag (ISN).`,
    `**SYN ek number kharch karta (asli):** SYN-ACK ka ack = 1237431409 (= 1237431408 + 1).`,
    `**Data par seq (asli):** 5 byte data seq 1237431409 par; server ka ack 1237431414 = +5: ack agla chahiya hua byte batata.`,
    `**Reply (asli):** server ne 5 byte seq 3889073891 par bheje; client ka ack 3889073896 (= +5).`,
    `**Options (asli):** SYN me MSS=1460, SACK permitted, timestamps, window scale 10 (40 byte header); baad ke segments me timestamps (32 byte).`,
    `**Window (asli):** header me win=63 aur WS=10 -> 63 x 1024 = 64,512 byte ka window (mera hisaab).`,
    `**MSS 1460:** 1500 MTU - 20 IP - 20 TCP.`,
    `**Seekh:** TCP byte-stream hai; message sima nahi, sirf bytes ka sequence.`,
    `**Nahi chalaya:** urgent pointer, TCP checksum ki verification, seq wrap-around. **Verify karo.**`,
    `**Galtiyan:** (1) **Seq ko segment ki ginti maanna (ye byte ki ginti).** (2) **Ack ko "mila hua aakhri byte" maanna (wo agla chahiya).** (3) **SYN ko koi number na lena maanna.** (4) **Har connection ka ISN 0 maanna.**`],
  code:{demo:false, src:`# My AF_PACKET capture (raw numbers)
S    seq=1237431408                       hdr=40 | MSS=1460 SACKok TS NOP WS=10
SA   seq=3889073890 ack=1237431409        hdr=40
PA   seq=1237431409 ack=3889073891 len=5   (client "hello")
A    seq=3889073891 ack=1237431414         (1237431409 + 5)
PA   seq=3889073891 ack=1237431414 len=5   (server echo) ; A ack=3889073896`, note:NOTE},
  mistakes:[
    `**Ack ko mila hua aakhri byte maanna.** Ack agla chahiya hua byte hota.`,
    `**Seq ko packet ki ginti maanna.** Ye bytes ki ginti hai.`],
  quiz:[
    {q:`Mere capture me 5 byte ke baad ack kya tha?`, a:`**1237431414 (seq 1237431409 + 5).**`},
    {q:`SYN-ACK ka ack SYN ke seq se +1 kyun?`, a:`**SYN ek sequence number kharch karta hai.**`}],
  recap:`Page number analogy, header, ISN, SYN +1, data seq, reply, options, window, MSS, seekh, nahi chalaya, galtiyan.`,
  can:[`Seq aur ack ka hisaab laga sakte ho.`, `TCP header ke fields bata sakte ho.`]},

{ i:3, icon:'repeat', title:'TCP three-way handshake and four-way close, TIME_WAIT',
  hook:`TCP shuru: **SYN, SYN-ACK, ACK**; band: **FIN, ACK, FIN, ACK**. **Mera asli capture: S, SA, A phir data, phir server ne pehle band kiya: FA (server), A (client), FA (client), A (server). Band karne wale (server) par ss me TIME-WAIT dikha (10.9.0.2:7100). Jab maine SYN 0.6 s tak gira diye to connect 1.007 s laga (SYN 1 s baad dobara gaya).**`,
  points:[
    `**Analogy:** phone: "hello?" "haan, hello" "theek hai, bolo" (handshake), phir "chalo rakhta hoon", "theek", "main bhi", "theek" (close).`,
    `**Handshake (asli):** S (client), SA (server), A (client): teen packet.`,
    `**Kyun teen:** dono taraf ke starting numbers ek dusre ko pata chalein aur confirm hon.`,
    `**Close (asli):** FA (server), A (client), FA (client), A (server): chaar packet, kyunki har direction alag band hoti.`,
    `**Half-close:** ek taraf FIN de to doosri abhi bhej sakti (theory); mere test me dono ne turant band kiya.`,
    `**TIME_WAIT (asli):** jisne pehle band kiya uske paas: mere server par 10.9.0.2:7100 TIME-WAIT; teen connections ke baad teen TIME-WAIT entries.`,
    `**TIME_WAIT kyun (theory):** aakhri ACK kho jaye to dobara bhejna, aur purane packets ko naye connection se milne na dena. Linux me ~60 s (theory, maine time nahi naapa).`,
    `**SYN retransmit (asli):** SYN 0.6 s gira diya: connect 1.007 s me hua: pehla retransmit 1 s par.`,
    `**Seekh:** kaun pehle band kare uske paas TIME_WAIT; busy server par bahut TIME_WAIT dikh sakte.`,
    `**Mera lab:** RTT ~0.1 ms isliye saari baat turant; WAN par handshake ek RTT leta (theory).`,
    `**Nahi chalaya:** simultaneous open/close, RST se band, TIME_WAIT ki asli duration. **Verify karo.**`,
    `**Galtiyan:** (1) **Close ko 3 packet maanna.** (2) **TIME_WAIT ko bug maanna.** (3) **Maanna ki dono ko TIME_WAIT milta (sirf pehle band karne wale ko).** (4) **Handshake ko bina RTT ka maanna.**`],
  code:{demo:false, src:`# My capture (lab)
S, SA, A                 handshake
PA(5) / A / PA(5) / A    data
FA (server), A (client), FA (client), A (server)    close; server side: TIME-WAIT 10.9.0.2:7100
# SYN dropped for 0.6 s -> connect took 1.007 s (SYN retransmit after 1 s)`, note:NOTE},
  mistakes:[
    `**TIME_WAIT ko bug maanna.** Ye safai ke liye hai.`,
    `**Close ko teen packet maanna.** Aam taur par chaar.`],
  quiz:[
    {q:`TIME_WAIT kis side par aaya mere test me?`, a:`**Jisne pehle band kiya: server (10.9.0.2:7100).**`},
    {q:`SYN 0.6 s gira dene par connect kitni der me hua?`, a:`**1.007 s (retransmit 1 s par).**`}],
  recap:`Phone analogy, handshake, kyun teen, close, half-close, TIME_WAIT, kyun, SYN retransmit, seekh, lab, nahi chalaya, galtiyan.`,
  can:[`Handshake aur close ke packets bata sakte ho.`, `TIME_WAIT samjha sakte ho.`]},

{ i:4, icon:'rotate', title:'Reliable delivery — retransmission, timeouts, fast retransmit',
  hook:`TCP kho gaye bytes dobara bhejta: **timeout** (ack nahi aaya) ya **fast retransmit** (3 duplicate ack). **Mera asli test (lab, 2 MB transfer): 5% loss par 45 fast retransmit, 0 timeouts; 1% par 0 retransmit; SYN ka retransmit 1 s par; ss me rto:216 ms dikha. Head-of-line test me 5% loss par TCP ka p99 195.2 ms, max 213.5 ms (kyunki ek kho gaya to baaki ruk jaate).** Lab ka RTT ~0.1 ms, isliye transfer ka time lagbhag nahi badla.`,
  points:[
    `**Analogy:** registry: rasid nahi aayi to dobara bhejna.`,
    `**ACK + timer:** har segment par timer; ack na aaya to RTO ke baad dobara.`,
    `**RTO (asli):** ss me rto:216 (ms) dikha; Linux me minimum 200 ms ke aas-paas (theory).`,
    `**Fast retransmit:** 3 duplicate ack = beech ka segment kho gaya, timer ka intezaar nahi.`,
    `**Mera 5% loss test (asli):** 2 MB cubic: TcpRetransSegs=45, TcpExtTCPFastRetrans=45, TcpExtTCPTimeouts=0.`,
    `**Mera 1% loss test (asli):** is run me 0 retransmit (bhagya se koi segment nahi gira; 2 MB me kam segments).`,
    `**Transfer time (asli):** 0 loss 0.003 s, 5% loss 0.002 s: LAN RTT 0.1 ms par loss ka asar nahi dikha; WAN par alag hota (maine nahi naapa).`,
    `**SYN (asli):** SYN gira diya to 1.007 s par dobara; shuru ka RTO 1 s.`,
    `**SACK (asli):** SYN me SACKok: receiver bata sakta kaun se tukde mile (theory).`,
    `**Seekh:** timeout dheema (kam se kam 200 ms), fast retransmit tez; isliye aakhri packet ka kho jana mehnga.`,
    `**Nahi chalaya:** RTT estimation, exponential backoff ka poora trace, WAN delay (netem nahi). **Verify karo.**`,
    `**Galtiyan:** (1) **Loss ko sirf timeout se jodna.** (2) **LAN ke numbers se WAN ka andaza lagana.** (3) **1 s SYN RTO ko bhoolna.** (4) **TCP ko loss se na ghabrane wala maanna (throughput girta).**`],
  code:{demo:false, src:`# My lab: 2 MB TCP (cubic), loss dropped at INPUT on both sides
loss 0    : 0.003 s  retrans 0
loss 0.01 : 0.003 s  retrans 0
loss 0.05 : 0.002 s  TcpRetransSegs=45 TcpExtTCPFastRetrans=45 TcpExtTCPTimeouts=0
ss -ti: rto:216  ; SYN dropped 0.6 s -> connect 1.007 s
# lab RTT ~0.1 ms (no netem here); WAN not simulated`, note:NOTE},
  mistakes:[
    `**LAN ke numbers se WAN ka andaza lagana.** RTT bahut alag hota.`,
    `**Sab loss ko timeout maanna.** Fast retransmit alag raasta hai.`],
  quiz:[
    {q:`Fast retransmit kab?`, a:`**3 duplicate ack milne par (mere 5% test me 45 baar).**`},
    {q:`Mere lab me loss ne time kyun nahi badhaya?`, a:`**RTT ~0.1 ms tha; retransmit turant ho gaye.**`}],
  recap:`Registry analogy, ack/timer, RTO, fast retransmit, mera 5%, 1%, time, SYN, SACK, seekh, nahi chalaya, galtiyan.`,
  can:[`Timeout aur fast retransmit ka fark bata sakte ho.`, `Meri seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
