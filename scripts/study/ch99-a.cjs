// Stage 7.2 · Chapter c7-2-1 Network Fundamentals & Layered Models · topics 0-3
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, Python 3.13, curl, nc; root, AF_PACKET raw socket chala): apna Python packet capture (Wireshark/tcpdump is VM me nahi), loopback par curl ka HTTP request capture (12 alag TCP packets, har ek 2 baar dikha), eth0 par asli ARP request/reply, ip addr/route/neigh (eth0 192.0.2.2/24, gateway 192.0.2.1, eth0 MTU 1400, default TTL 64), delay ka arithmetic aur loopback TCP RTT (Python echo, median 4.1 us, p99 33.4 us, ye network nahi balki khud ke process ka kharcha), binomial hisaab circuit vs packet. Bahar ke sites VM se block (example.com par 403 proxy), isliye internet ka asli capture, traceroute, WAN delay nahi naapa. Practice ka asli judge nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'globe', title:'What is a network — LAN, WAN, MAN, topologies',
  hook:`Network = kai devices jo data bhejne ke liye jude hain. **LAN** (ghar/office/campus), **MAN** (shehar), **WAN** (shehar-desh se bahar, internet sabse bada WAN jaisa). **Asli: mere VM ka apna chhota LAN: eth0 192.0.2.2/24, gateway 192.0.2.1 (ip addr, ip route), aur gateway ka MAC 02:fc:00:00:00:05 ip neigh me dikha.** Internet par jane wale sites is VM se block hain (proxy 403), isliye bahar ka asli WAN maine nahi naapa.`,
  points:[
    `**Analogy:** colony ki sadak (LAN), shehar ka road network (MAN), national highway (WAN).`,
    `**LAN:** chhota area, ghar/office; tez aur sasta; apna switch/router.`,
    `**MAN:** shehar bhar, jaise cable internet ya college campuses ka jal.`,
    `**WAN:** bahut bada, kai shehar/desh; ISPs ke links; internet = networks ka network.`,
    `**Mera LAN (asli):** eth0 UP, 192.0.2.2/24; default route via 192.0.2.1; ek hi gateway.`,
    `**Neighbour (asli):** ip neigh me 192.0.2.1 lladdr 02:fc:00:00:00:05 REACHABLE.`,
    `**Topologies:** bus (ek taar), star (sab ek switch se: aaj ka common), ring, mesh (kai raaste), tree.`,
    `**Star ka fayda/nuksan:** ek cable toote to sirf wo device; par switch fail to sab.`,
    `**Mesh:** reliability zyada, par links ka kharcha n(n-1)/2 (hisaab: 10 devices par 45 links).`,
    `**Seekh:** LAN/WAN ka fark size aur ownership ka hai, koi fixed meter ki seema nahi.`,
    `**Nahi chalaya:** asli WAN link, MAN, topology simulation, wireless LAN. **Verify karo.**`,
    `**Galtiyan:** (1) **Internet ko WAN ka sirf ek link maanna.** (2) **Star topology me switch ka single point of failure bhoolna.** (3) **LAN ko hamesha ghar ka maanna.** (4) **Mesh ke links ka hisaab galat (n x (n-1) / 2).**`],
  code:{demo:false, src:`# My VM (ip addr / ip route / ip neigh)
eth0 UP 192.0.2.2/24 ; default via 192.0.2.1 dev eth0
192.0.2.1 lladdr 02:fc:00:00:00:05 REACHABLE
# Mesh links: n(n-1)/2 -> n=10 gives 45 (my arithmetic)`, note:NOTE},
  mistakes:[
    `**LAN/WAN ko sirf meter se jodna.** Asli fark ownership aur scale ka.`,
    `**Mesh ke links ka hisaab galat karna.** n(n-1)/2 hota.`],
  quiz:[
    {q:`Mesh me 10 devices par kitne links?`, a:`**45 (10 x 9 / 2).**`},
    {q:`Mere VM ka gateway?`, a:`**192.0.2.1 (eth0, 192.0.2.2/24).**`}],
  recap:`Sadak analogy, LAN, MAN, WAN, mera LAN, neighbour, topologies, star, mesh, seekh, nahi chalaya, galtiyan.`,
  can:[`LAN, MAN, WAN ka fark bata sakte ho.`, `Topologies compare kar sakte ho.`]},

{ i:1, icon:'swap', title:'Switching — circuit vs packet switching',
  hook:`**Circuit switching**: baat shuru hone se pehle poora raasta reserve (purana phone). **Packet switching**: data chhote tukdon me, har ek apna raasta le (internet). **Mera hisaab (textbook toy): 1 Mbps link, har user 100 kbps par, sirf 10% waqt active. Circuit me sirf 10 users; packet me 35 users ho to 10 se zyada ek saath active hone ki sambhavna 0.0004 (binomial, meri code).** Ye textbook toy hai, asli network nahi.`,
  points:[
    `**Analogy:** train ka reserved coach (circuit) vs bus me jo bhi pehle aaye (packet).`,
    `**Circuit:** raasta pehle set; fixed bandwidth, delay kam; par baat ke beech bekaar bhi band rehta.`,
    `**Packet:** data tukdon me; links share; zyada users, par traffic bhaari ho to queue.`,
    `**Mera hisaab (asli code):** 1 Mbps / 100 kbps = 10 circuit users.`,
    `**Packet me 35 users:** P(10 se zyada active) = 0.0004 (har user 10% active maanne par, binomial).`,
    `**Seekh:** statistical multiplexing: sab ek saath nahi bolte, isliye link ka zyada upyog.`,
    `**Mera model simple:** user independent maane; asli traffic burst me aata, isliye sambhavna zyada ho sakti.`,
    `**Packet switching ka nuksan:** queue aur loss (buffer bharna); delay badalta rehta (jitter).`,
    `**Virtual circuit:** beech ka rasta: raasta set par packets, jaise MPLS ya purane ATM (theory).`,
    `**Fast switching:** store-and-forward: router poora packet lekar phir aage bhejta.`,
    `**Nahi chalaya:** asli traffic trace, queue simulation, MPLS. **Verify karo.**`,
    `**Galtiyan:** (1) **Packet switching ko hamesha tez maanna.** (2) **Circuit ko internet ka tareeka maanna.** (3) **Independence ki maanyata na batana.** (4) **Store-and-forward me poora packet aane se pehle aage bhejna.**`],
  code:{demo:false, src:`# My binomial (Python): 1 Mbps link, 100 kbps/user, 10% active
circuit: 10 users
packet: 35 users -> P(more than 10 active) = 0.0004
# assumption: users independent (real traffic is bursty; this is a textbook toy)`, note:NOTE},
  mistakes:[
    `**Independence ki maanyata na batana.** Asli traffic bursty hota.`,
    `**Packet switching me delay ki guarantee maanna.** Queue se delay badalta.`],
  quiz:[
    {q:`Circuit switching me 1 Mbps par 100 kbps wale kitne users?`, a:`**10.**`},
    {q:`Packet switching ka bada fayda?`, a:`**Links share ho jaate: kam waqt active users zyada fit (mere toy me 35 users, 0.0004 risk).**`}],
  recap:`Train/bus analogy, circuit, packet, mera hisaab, 35 users, multiplexing, model seema, nuksan, virtual circuit, nahi chalaya, galtiyan.`,
  can:[`Circuit aur packet switching compare kar sakte ho.`, `Statistical multiplexing samjha sakte ho.`]},

{ i:2, icon:'clock', title:'Delay types — transmission, propagation, queuing, processing',
  hook:`Packet ko router par chaar delay lagte: **processing** (header dekhna), **queuing** (line me), **transmission** (bits link par daalna = L/R), **propagation** (taar me chalna = doori/speed). **Mera hisaab: 1500 byte, 100 Mbps par transmission 120 us (1 Gbps par 12 us); 1000 km par propagation 5.0 ms (2x10^8 m/s maanne par).** Loopback TCP ka 1-byte RTT median 4.1 us, p99 33.4 us (mere Python echo me; ye network nahi, apne process ka kharcha).`,
  points:[
    `**Analogy:** train: station par chadhna (transmission), patri par chalna (propagation), signal ka wait (queuing), ticket check (processing).`,
    `**Transmission = L/R:** 1500 x 8 bit / 100 Mbps = 120 us (mera hisaab); 1 Gbps par 12 us.`,
    `**Propagation = d/s:** 1000 km / 2x10^8 m/s = 5.0 ms (speed andaza, taar me roshni se kam).`,
    `**Mumbai-Delhi (andaza):** ~1400 km, ek taraf ~7.0 ms; sirf hisaab, asli raasta lamba hota.`,
    `**Queuing:** router ke buffer me intezaar; traffic badhne par badhta; fixed number nahi.`,
    `**Processing:** header padhna, checksum, route chunna: aam taur par microseconds.`,
    `**Total nodal delay:** chaaron ka jod; bandwidth badhane se sirf transmission ghat'ta, propagation nahi.`,
    `**Loopback RTT (asli):** median 4.1 us, p99 33.4 us, 2000 baar, Python echo, TCP_NODELAY on.`,
    `**Ye kya dikhata:** loopback me taar nahi, isliye ye mostly mere OS aur Python ka kharcha; asli network RTT nahi.`,
    `**Seekh:** door ka server utna hi tez jitna roshni ki seema; isliye CDN paas laate.`,
    `**Nahi chalaya:** asli ping/traceroute (bahar blocked), queue simulation, bandwidth-delay product. **Verify karo.**`,
    `**Galtiyan:** (1) **Bandwidth badhane se propagation ghatne ki ummeed.** (2) **Loopback RTT ko internet RTT maanna.** (3) **Transmission aur propagation ko ek bolna.** (4) **Queuing ko fixed maanna.**`],
  code:{demo:false, src:`# My arithmetic
transmission = L/R : 1500 B on 100 Mbps = 120 us ; on 1 Gbps = 12 us
propagation = d/s  : 1000 km at 2e8 m/s = 5.0 ms (speed assumed)
# My Python loopback TCP echo, 2000 x 1 byte: median 4.1 us, p99 33.4 us (not a real network)`, note:NOTE},
  mistakes:[
    `**Bandwidth badhane par propagation delay ghatne ki ummeed.** Wo doori par depend karta.`,
    `**Loopback RTT ko asli network ka maanna.** Wo sirf local kharcha.`],
  quiz:[
    {q:`1500 byte par 100 Mbps ka transmission delay?`, a:`**120 us (L/R).**`},
    {q:`Propagation delay kis par depend karta?`, a:`**Doori aur signal ki speed (1000 km par ~5.0 ms, mere andaaze me).**`}],
  recap:`Train analogy, transmission, propagation, Mumbai-Delhi, queuing, processing, total, loopback RTT, seekh, nahi chalaya, galtiyan.`,
  can:[`Chaaron delays ka fark bata sakte ho.`, `Transmission aur propagation nikaal sakte ho.`]},

{ i:3, icon:'layers', title:'OSI model — 7 layers and what each does',
  hook:`OSI model network ke kaam ko 7 parton me baantta: Physical, Data Link, Network, Transport, Session, Presentation, Application. **Asli capture (mera Python AF_PACKET): loopback par curl ke ek packet me Ethernet type 0x0800 (layer 2 batata hai andar IPv4), IP proto=6 (layer 3 batata hai andar TCP), TCP ports 41358>8765 (layer 4), aur payload me text "GET /index.html HTTP/1.1" (layer 7).** Session aur Presentation alag se nahi dikhe.`,
  points:[
    `**Analogy:** courier: packing (7/6/5), tracking number (4), pata aur raasta (3), gali ki delivery (2), gaadi aur sadak (1).`,
    `**Layer 1 Physical:** bits ko signal banana (taar, radio).`,
    `**Layer 2 Data Link:** ek hop ka frame, MAC address, error check (Ethernet).`,
    `**Layer 3 Network:** IP address, routing: doosre network tak.`,
    `**Layer 4 Transport:** process tak: ports, TCP/UDP, reliability.`,
    `**Layer 5-7:** Session, Presentation, Application: baat ka chalana, format/encryption, aur user ka protocol (HTTP).`,
    `**Mera capture (asli) L2:** ethertype 0x0800 = IPv4 (ARP packet me 0x0806).`,
    `**Mera capture (asli) L3:** IP 127.0.0.1>127.0.0.1, proto=6 (TCP), ttl=64.`,
    `**Mera capture (asli) L4:** TCP 41358>8765, flags S, SA, A, PA, FA dikhe.`,
    `**Mera capture (asli) L7:** payload me "GET /index.html HTTP/1.1" aur reply "HTTP/1.0 200 OK".`,
    `**Seekh:** OSI ek sochne ka model hai; asli internet TCP/IP use karta, aur session/presentation alag header nahi dikhte (mere capture me bhi nahi).`,
    `**Galtiyan:** (1) **OSI ko asli protocol stack maanna.** (2) **Layers ke naam aur kaam ulte karna.** (3) **Router ko layer 2 ka device maanna.** (4) **Har layer ka alag header hamesha maanna.**`],
  code:{demo:false, src:`# My Python AF_PACKET capture on lo (curl http://127.0.0.1:8765/index.html), one frame:
eth type=0x0800 | ip 127.0.0.1>127.0.0.1 proto=6 ttl=64 | tcp 41358>8765 flags=PA | http: GET /index.html HTTP/1.1
# L2 ethertype -> L3 IPv4; L3 proto 6 -> L4 TCP; L4 port 8765 -> L7 HTTP (text)`, note:NOTE},
  mistakes:[
    `**OSI ko asli internet stack maanna.** Internet TCP/IP par chalta.`,
    `**Layer 5 aur 6 ka alag header dhundhna.** Mere capture me nahi mile.`],
  quiz:[
    {q:`Mere capture me ethertype 0x0800 ka matlab?`, a:`**Andar IPv4 hai (layer 2 ne batata).**`},
    {q:`Port kis layer ka?`, a:`**Layer 4 Transport.**`}],
  recap:`Courier analogy, saat layers, L1, L2, L3, L4, L5-7, mera capture L2-L7, seekh, galtiyan.`,
  can:[`Saat layers aur kaam bata sakte ho.`, `Ek packet me layers pehchan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
