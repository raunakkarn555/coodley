// Stage 7.2 · Chapter c7-2-1 Network Fundamentals & Layered Models · topics 4-7
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, Python 3.13, curl, nc; root, AF_PACKET raw socket chala): apna Python packet capture (Wireshark/tcpdump is VM me nahi); loopback par curl ka HTTP request: 12 alag TCP packets (har ek 2 baar dikha, shayad lo par dono copies, andaza), frame sizes SYN 74 B (14 eth + 20 ip + 40 tcp), GET 153 B (14+20+32+87 payload), response headers 251 B (14+20+32+185), body 6 B alag segment; eth0 par asli ARP: ip neigh flush ke baad nc ne ARP request (broadcast ff:ff:ff:ff:ff:ff, sender 02:fc:00:00:00:01 192.0.2.2) aur reply (02:fc:00:00:00:05 192.0.2.1) trigger kiya, phir TCP SYN port 9 par RST+ACK; loopback ke Ethernet MAC sab 00:00:00:00:00:00; mera toy learning switch (4 ports, Python). Maine asli switch/hub/router hardware, VLAN, Wi-Fi, IPv6 nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'columns', title:'TCP/IP model — 4 layers and mapping to OSI',
  hook:`TCP/IP model me 4 layers: **Application** (OSI 5-7), **Transport** (OSI 4), **Internet** (OSI 3), **Network Access/Link** (OSI 1-2). Internet isi par chalta. **Mere capture me ye layers saaf dikhin: Ethernet (link) -> IP (internet) -> TCP (transport) -> HTTP text (application). Session/presentation ke alag headers nahi mile.**`,
  points:[
    `**Analogy:** OSI kitaab ka 7-chapter syllabus; TCP/IP wo 4-chapter guide jo sab padhte.`,
    `**Application:** HTTP, DNS, SMTP, SSH: OSI ke layer 5, 6, 7 ek saath.`,
    `**Transport:** TCP ya UDP: ports, reliability ya tez/simple.`,
    `**Internet:** IP: address aur routing (OSI layer 3).`,
    `**Network Access / Link:** Ethernet, Wi-Fi, bits aur frames (OSI layer 1-2).`,
    `**Mera capture (asli):** lo par curl: Ethernet (type 0x0800) > IP (proto 6) > TCP (port 8765) > HTTP text.`,
    `**Mapping:** OSI 7+6+5 = TCP/IP Application; OSI 4 = Transport; OSI 3 = Internet; OSI 2+1 = Link.`,
    `**Kyun TCP/IP jeeta:** pehle chala, chhota aur kaam karne wala; OSI sirf sochne ka model raha.`,
    `**Peer layers:** har layer doosre host ki wahi layer se baat karti (logical), neeche wali use le jati.`,
    `**Seekh:** 4 ya 5 layers dono padhaye jaate (5 me Physical alag); apni kitaab ka model dekho.`,
    `**Nahi chalaya:** UDP/QUIC capture, IPv6, tunneling. **Verify karo.**`,
    `**Galtiyan:** (1) **TCP/IP me 7 layers maanna.** (2) **Application ko sirf layer 7 maanna.** (3) **IP ko transport maanna.** (4) **4 aur 5 layer ke models ko mila dena.**`],
  code:{demo:false, src:`# My capture, one lo frame, layers mapped to TCP/IP
Link:        eth type=0x0800
Internet:    ip 127.0.0.1>127.0.0.1 proto=6
Transport:   tcp 41358>8765 flags=PA
Application: GET /index.html HTTP/1.1`, note:NOTE},
  mistakes:[
    `**TCP/IP ko 7 layers ka maanna.** 4 (ya 5) hote.`,
    `**Layers ke mapping me Application ko ek layer se jodna.** Wo OSI 5-7 hai.`],
  quiz:[
    {q:`TCP/IP me kitni layers?`, a:`**4: Application, Transport, Internet, Link.**`},
    {q:`OSI ke 5, 6, 7 TCP/IP me kahan?`, a:`**Application me.**`}],
  recap:`Syllabus analogy, application, transport, internet, link, mera capture, mapping, kyun jeeta, peer, seekh, galtiyan.`,
  can:[`TCP/IP aur OSI ka mapping bata sakte ho.`, `Ek packet me layers pehchan sakte ho.`]},

{ i:5, icon:'package', title:'Encapsulation and headers — what each layer adds',
  hook:`Data neeche jate waqt har layer apna **header** lagati (encapsulation), upar aate waqt hatati. **Mere capture ke asli sizes: SYN frame 74 byte = 14 Ethernet + 20 IP + 40 TCP (options ke saath) + 0 data; HTTP GET frame 153 = 14 + 20 + 32 + 87 byte payload; server ka response header frame 251 = 14 + 20 + 32 + 185.** Yani GET me 66 byte header kharcha, sirf 87 byte kaam ka.`,
  points:[
    `**Analogy:** chitthi ko lifafe me, phir courier ke bag me, phir truck me.`,
    `**Application data:** HTTP text (mera GET: 87 byte).`,
    `**Transport header:** TCP: ports, seq, ack, flags: mere GET me 32 byte (SYN par 40, options ke saath).`,
    `**Internet header:** IPv4: addresses, ttl, protocol: 20 byte (options nahi).`,
    `**Link header:** Ethernet: dono MAC aur type: 14 byte.`,
    `**Mera hisaab (asli):** SYN 14+20+40 = 74; GET 14+20+32+87 = 153; response 14+20+32+185 = 251: teeno milte.`,
    `**Overhead:** GET me 66 byte header / 153 total = 43% (mera hisaab); chhote data par overhead zyada.`,
    `**Terms:** segment (TCP), packet/datagram (IP), frame (Ethernet).`,
    `**Server ka reply 2 tukdon me (asli):** header 185 byte aur body 6 byte alag segments: HTTP/1.0 ka tareeka (andaza).`,
    `**MTU (asli):** eth0 MTU 1400, lo 65536: ek frame me data ka upar ki seema.`,
    `**Nahi chalaya:** IPv6 header, VLAN tag, fragmentation, jumbo frames. **Verify karo.**`,
    `**Galtiyan:** (1) **Frame, packet, segment ko ek hi shabd.** (2) **Header sizes ko fixed 20 maanna (TCP options).** (3) **MTU ko payload hi maanna.** (4) **Decapsulation ko ulta order me karna.**`],
  code:{demo:false, src:`# My AF_PACKET capture (lo): sizes
SYN       74 = 14 eth + 20 ip + 40 tcp + 0 data
GET      153 = 14 eth + 20 ip + 32 tcp + 87 http
response 251 = 14 eth + 20 ip + 32 tcp + 185 http headers (body 6 B came separately)
# MTU: lo 65536, eth0 1400`, note:NOTE},
  mistakes:[
    `**TCP header ko hamesha 20 byte maanna.** Options se 32 ya 40 dikha.`,
    `**Segment, packet, frame ko mila dena.** Har layer ka naam alag.`],
  quiz:[
    {q:`Mere GET frame (153 B) me headers kitne?`, a:`**66 byte (14 + 20 + 32).**`},
    {q:`Neeche jate waqt kya hota?`, a:`**Har layer apna header lagati (encapsulation).**`}],
  recap:`Lifafa analogy, data, TCP, IP, Ethernet, mera hisaab, overhead, terms, tukde, MTU, nahi chalaya, galtiyan.`,
  can:[`Encapsulation samjha sakte ho.`, `Frame size ko headers me tod sakte ho.`]},

{ i:6, icon:'monitor', title:'Devices — hub, switch, router, bridge, gateway, access point',
  hook:`**Hub** (layer 1): sabko bhej deta. **Switch/bridge** (layer 2): MAC sikhkar sirf sahi port par. **Router** (layer 3): alag networks ke beech IP se raasta. **Gateway**: alag protocols ke beech. **Access point**: Wi-Fi ko wired LAN se jodna. **Mera toy learning switch (Python, 4 ports): A->B pehli baar flood (ports 1,2,3), B->A seedha port 0, A->B ab sirf port 1.** Asli hardware nahi chalaya.`,
  points:[
    `**Analogy:** hub = loudspeaker, switch = intercom, router = dak vibhag.`,
    `**Hub:** layer 1; har bit sab ports par: takraav (collision) ka kshetra ek.`,
    `**Switch:** layer 2: MAC table sikhta; jo pata ho sirf wahi port; na pata to flood.`,
    `**Mera switch toy:** in port 0 A->B: table khaali, flood out 1,2,3; table A:0.`,
    `**Mera switch toy:** in port 1 B->A: A pata hai, sirf port 0; table B:1 bhi.`,
    `**Mera switch toy:** in port 0 A->B: ab seedha port 1; in port 2 C->A: seedha port 0.`,
    `**Router:** layer 3: IP ke hisaab se agla hop; broadcast aage nahi jata; mere VM ka gateway 192.0.2.1 aisa ek router.`,
    `**Bridge:** purana, kam port ka switch; do LAN segments jodta.`,
    `**Gateway:** protocol badalne wala: jaise email gateway; kai baar router ko bhi gateway bolte (default gateway).`,
    `**Access point:** wireless clients ko wired network se jodta.`,
    `**Nahi chalaya:** asli hub/switch/router, VLAN, STP, NAT. Toy me aging aur loops nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **Switch aur hub ko ek maanna.** (2) **Router ko layer 2 maanna.** (3) **Gateway aur router ko hamesha alag maanna (ya hamesha ek).** (4) **Switch me table ka size ya aging bhoolna.**`],
  code:{demo:false, src:`# My toy learning switch (Python, 4 ports)
in port 0 A->B | out [1,2,3] | table {A:0}
in port 1 B->A | out [0]     | table {A:0,B:1}
in port 0 A->B | out [1]
in port 2 C->A | out [0]
# no aging, no loops/STP in this toy`, note:NOTE},
  mistakes:[
    `**Hub aur switch ko ek maanna.** Hub sabko bhejta, switch seekhkar.`,
    `**Router ko layer 2 maanna.** Wo IP (layer 3) dekhta.`],
  quiz:[
    {q:`Switch na pata MAC par kya karta?`, a:`**Flood: aane wale port ke alawa sab par.**`},
    {q:`Router kis layer ka?`, a:`**Layer 3 (IP).**`}],
  recap:`Loudspeaker analogy, hub, switch, mera toy 3 steps, router, bridge, gateway, AP, nahi chalaya, galtiyan.`,
  can:[`Hub, switch, router ka fark bata sakte ho.`, `Learning switch ka tareeka samjha sakte ho.`]},

{ i:7, icon:'hash', title:'MAC address, ARP and Ethernet frames',
  hook:`**MAC** = 48-bit address jo ek LAN me device ko pehchanta. **ARP** poochta: "IP 192.0.2.1 kiska MAC?". **Asli capture (eth0): ip neigh flush ke baad nc chalaya to pehle ARP request aaya (broadcast ff:ff:ff:ff:ff:ff, sender 02:fc:00:00:00:01 / 192.0.2.2 poochh raha 192.0.2.1), reply 02:fc:00:00:00:05 se aaya, phir hi TCP SYN gaya (aur port 9 se RST+ACK).** Loopback par sab MAC 00:00:00:00:00:00.`,
  points:[
    `**Analogy:** colony me "sharma ji ka flat number?" (IP se MAC) awaaz lagana.`,
    `**MAC:** 6 byte, aam taur par hex; mere VM ka eth0 MAC 02:fc:00:00:00:01.`,
    `**Ethernet frame:** dest MAC, src MAC, type (2 byte), payload: mere capture me 14 byte header.`,
    `**Types (asli):** 0x0800 = IPv4, 0x0806 = ARP.`,
    `**Local vs door:** same LAN me ARP se seedha MAC; door ke liye default gateway ka MAC (mere VM me 192.0.2.1).`,
    `**Mera ARP (asli) step 1:** request, dest ff:ff:ff:ff:ff:ff (broadcast), "kaun hai 192.0.2.1?".`,
    `**Mera ARP (asli) step 2:** reply 02:fc:00:00:00:05 se, seedha mere MAC par.`,
    `**Mera ARP (asli) step 3:** phir TCP SYN gateway ke MAC par; port 9 band tha isliye RST+ACK.`,
    `**ARP cache:** ip neigh me 192.0.2.1 REACHABLE; flush karne par dobara poochna pada.`,
    `**Loopback:** mere capture me MAC 00:00:00:00:00:00: koi asli LAN nahi.`,
    `**Nahi chalaya:** ARP spoofing, gratuitous ARP, IPv6 ND. **Verify karo.**`,
    `**Galtiyan:** (1) **MAC ko internet par door tak jane wala maanna (har hop badalta).** (2) **ARP ko IP layer ke upar maanna.** (3) **Broadcast ko sirf ARP ka maanna.** (4) **MAC ko badla na ja sakne wala maanna.**`],
  code:{demo:false, src:`# My AF_PACKET capture on eth0 after: ip neigh flush dev eth0 ; nc -w1 -z 192.0.2.1 9
eth 02:fc:00:00:00:01 > ff:ff:ff:ff:ff:ff type=0x0806 | arp request sender 192.0.2.2 target 192.0.2.1
eth 02:fc:00:00:00:05 > 02:fc:00:00:00:01 type=0x0806 | arp reply  192.0.2.1 is at 02:fc:00:00:00:05
eth 02:fc:00:00:00:01 > 02:fc:00:00:00:05 type=0x0800 | ip 192.0.2.2>192.0.2.1 tcp 52850>9 flags=S
eth 02:fc:00:00:00:05 > 02:fc:00:00:00:01 type=0x0800 | ip 192.0.2.1>192.0.2.2 tcp 9>52850 flags=RA`, note:NOTE},
  mistakes:[
    `**MAC ko end-to-end address maanna.** Har hop par badalta, IP wahi rehta.`,
    `**ARP request ko unicast maanna.** Wo broadcast hota.`],
  quiz:[
    {q:`ARP request kis MAC par jata?`, a:`**Broadcast ff:ff:ff:ff:ff:ff.**`},
    {q:`Ethertype 0x0806 ka matlab?`, a:`**ARP.**`}],
  recap:`Flat analogy, MAC, frame, types, local vs door, ARP steps, cache, loopback, nahi chalaya, galtiyan.`,
  can:[`ARP ka tareeka bata sakte ho.`, `Ethernet frame ke fields pehchan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
