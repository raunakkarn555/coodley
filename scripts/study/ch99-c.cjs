// Stage 7.2 · Chapter c7-2-1 Network Fundamentals & Layered Models · topics 8-11
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, Python 3.13, curl, nc; root, AF_PACKET raw socket chala): parity, 16-bit Internet checksum aur zlib CRC32 ke Python tests (parity: 1-bit flip pakda, 2-bit nahi; checksum: do 16-bit words swap karne par wahi checksum; CRC32: 100-byte message me 20,000 random 1-bit aur 20,000 random 2-bit errors me 0 chhute; 200,000 random garbage me 16-bit checksum 1 baar match, ~3 expected, kam ginti me noisy; mera pehla checksum verify test bug wala tha: odd-length message me checksum jodne se alignment bigad gaya (61200 aaya), even-length me sahi 0 aaya); apna Python packet capture (Wireshark/tcpdump is VM me nahi): loopback par curl HTTP ke 12 TCP packets (har ek 2 baar dikha), eth0 par ARP. Maine Wireshark GUI, asli judge, asli hub/switch/router, internet ka capture (bahar ke sites blocked) nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'shield', title:'Error detection — parity, checksum, CRC',
  hook:`Taar me bits palat sakte: receiver ko pata chalna chahiye. **Parity** (ek extra bit), **checksum** (16-bit jod), **CRC** (polynomial division, Ethernet me). **Mere tests: parity 1-bit error pakadta, 2-bit nahi; Internet checksum do 16-bit words ki jagah badalne par wahi rehta (miss); CRC32 par 100-byte message me 20,000 random 1-bit aur 20,000 random 2-bit errors me 0 miss.** Mera pehla checksum verify bug wala tha (niche).`,
  points:[
    `**Analogy:** parcel par weight likhna: weight alag aaye to kuch gadbad.`,
    `**Even parity:** ek bit jodkar 1 ka count even rakhna; "Coodley" (7 byte) par parity bit 1 aaya.`,
    `**Parity (asli):** 1-bit flip pakda gaya; 2-bit flip nahi (count phir even).`,
    `**Internet checksum:** 16-bit words ka jod, carry wapas jodna, ulta karna; mera 22-byte message: 0x8f7f.`,
    `**Verify (asli):** message + checksum par dobara checksum nikalne se 0 aaya (even-length message par).`,
    `**Mera bug:** pehle 21-byte (odd) message par checksum jodkar verify kiya to 61200 aaya, 0 nahi: padding ki wajah se alignment bigda; even-length par theek kiya.`,
    `**Checksum ki kamzori (asli):** do 16-bit words ki jagah badal di, checksum wahi: order ka error nahi pakadta.`,
    `**CRC32 (asli, zlib):** 100-byte message par 20,000 random 1-bit errors me 0 miss, 20,000 random 2-bit me 0 miss.`,
    `**Random garbage (asli):** 200,000 random 100-byte par 16-bit checksum se 1 match (andaaza ~3, ginti kam isliye noisy).`,
    `**Seekh:** CRC burst errors me achha (theory), hardware me sasta; checksum software me sasta par kamzor.`,
    `**Nahi chalaya:** burst-error test, CRC polynomial haath se, Hamming code. **Verify karo.**`,
    `**Galtiyan:** (1) **Parity se 2-bit error pakadne ki ummeed.** (2) **Checksum ko order-sensitive maanna.** (3) **Error detection ko correction maanna.** (4) **Odd-length par padding bhoolna.**`],
  code:{demo:false, src:`# My Python tests
parity: 1-bit flip detected True | 2-bit flip detected False
inet checksum (22 B) 8f7f ; verify (message + checksum) -> 0
swap two 16-bit words: same checksum True
CRC32 (100 B): 1-bit missed 0/20000, 2-bit missed 0/20000
# my first verify on an odd-length message printed 61200 (alignment bug, fixed)`, note:NOTE},
  mistakes:[
    `**Parity se 2-bit error pakadna.** Count phir even ho jata.`,
    `**Detection ko correction maanna.** Detection sirf batata ki galti hui.`],
  quiz:[
    {q:`Parity 2-bit error pakadta?`, a:`**Nahi (mere test me 2-bit flip nahi pakda gaya).**`},
    {q:`Checksum me words ki jagah badalne par?`, a:`**Wahi checksum aata (mere test me): miss.**`}],
  recap:`Parcel analogy, parity, checksum, verify, mera bug, kamzori, CRC32, garbage, seekh, nahi chalaya, galtiyan.`,
  can:[`Parity, checksum, CRC ka fark bata sakte ho.`, `Kamzoriyan samjha sakte ho.`]},

{ i:9, icon:'search', title:'Practice: capture packets with Wireshark while opening a website and identify each layer',
  hook:`Ye practice maine Wireshark se nahi chalayi: is VM me Wireshark/tcpdump nahi hai, aur bahar ke sites block hain (example.com par proxy 403). Maine **apna Python AF_PACKET capture** likha aur apne local server par curl chalaya. **Result: 12 alag TCP packets (24 lines, har ek do baar): S, SA, A, PA (GET, 87 B), A, PA (HTTP response header, 185 B), A, PA (body, 6 B), A, FA, FA, A.** Asli judge/Wireshark nahi chalaya.`,
  points:[
    `**Analogy:** dak ke dibbe me aaye har lifafe ko kholkar andar ke lifafe dekhna.`,
    `**Mera setup:** python3 -m http.server (127.0.0.1:8765) + curl; capture lo par AF_PACKET se.`,
    `**Mera tareeka, Wireshark nahi:** wahi kaam: Ethernet, IP, TCP, HTTP ke header khud parse kiye.`,
    `**Layer 2 (asli):** Ethernet type 0x0800, MAC 00:00:00:00:00:00 (loopback).`,
    `**Layer 3 (asli):** IP 127.0.0.1>127.0.0.1, proto=6, ttl=64.`,
    `**Layer 4 (asli):** TCP 41358>8765; pehle 3 packets S, SA, A (3-way handshake).`,
    `**Layer 7 (asli):** PA 87 B: GET /index.html HTTP/1.1; PA 185 B: HTTP/1.0 200 OK ke header; PA 6 B: body.`,
    `**Band (asli):** FA (server), FA (client), A: connection close.`,
    `**Do baar dikhna:** har packet 2 baar aaya (shayad lo par dono copies); andaza, maine kaaran nahi pakda.`,
    `**eth0 par (asli):** ARP request/reply, phir TCP SYN: asli MAC dikhe.`,
    `**Nahi chalaya:** Wireshark ke filters, HTTPS (TLS) ka capture, bahar ka website. Asli judge nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **Loopback ko asli LAN maanna (MAC zero).** (2) **Har packet ko do alag maanna (copies).** (3) **HTTPS ka text padhne ki ummeed.** (4) **Capture bina root ke chalane ki koshish.**`],
  code:{demo:false, src:`# My Python AF_PACKET capture (lo) of: curl http://127.0.0.1:8765/index.html  (Wireshark NOT run)
S, SA, A                 tcp handshake
PA 87 B   GET /index.html HTTP/1.1
PA 185 B  HTTP/1.0 200 OK + headers
PA 6 B    body (hello)
A, FA, FA, A             close
# every packet appeared twice on lo (probable duplicate copies, not verified)`, note:NOTE},
  mistakes:[
    `**HTTPS ka text capture me padhne ki ummeed.** Wo encrypted hota.`,
    `**Loopback capture ko asli network maanna.** MAC zero aur koi taar nahi.`],
  quiz:[
    {q:`Mere capture ke pehle 3 packets?`, a:`**S, SA, A (TCP handshake).**`},
    {q:`GET ka payload kitna tha?`, a:`**87 byte.**`}],
  recap:`Dak analogy, setup, mera tareeka, L2, L3, L4, L7, band, copies, eth0, nahi chalaya, galtiyan.`,
  can:[`Packet me layers pehchan sakte ho.`, `TCP handshake aur close dekh sakte ho.`]},

{ i:10, icon:'help', title:'Interview: Explain the OSI model with a real example',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: browser se page kholne ka example: Application (HTTP GET), Transport (TCP port), Network (IP address), Data Link (MAC, frame), Physical (bits). Mera capture: ek frame me Ethernet type 0x0800 -> IP proto 6 -> TCP 41358>8765 -> "GET /index.html HTTP/1.1" saaf dikha.** Session/Presentation alag header nahi dikhe.`,
  points:[
    `**Analogy:** chitthi ka safar: likhna, lifafa, pata, sorting office, gaadi.`,
    `**Mera tareeka, naapi hui cheez nahi:** ye jawab ka dhancha hai.`,
    `**Step 1 (L7):** browser HTTP GET banata (mera capture: 87 byte).`,
    `**Step 2 (L4):** TCP: port, seq, reliability; handshake S, SA, A.`,
    `**Step 3 (L3):** IP: source/dest address, ttl=64, proto=6.`,
    `**Step 4 (L2):** Ethernet frame: dest/src MAC, type 0x0800; ARP se MAC mila (mera eth0 test).`,
    `**Step 5 (L1):** bits taar/radio par.`,
    `**L5/L6 ka sach:** TCP/IP me alag header nahi; HTTP/TLS jaisi cheezein ye kaam karti.`,
    `**Receiver:** ulte order me header hatata (decapsulation).`,
    `**Follow-up:** OSI vs TCP/IP: 7 vs 4; internet TCP/IP par.`,
    `**Nahi chalaya:** HTTPS ke saath ye example, Wireshark. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf layer ke naam ratna, example na dena.** (2) **OSI ko asli stack bolna.** (3) **Layer 5, 6 ke header ka daava karna.** (4) **Encapsulation ka direction ulta bolna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
L7 HTTP GET -> L4 TCP (ports) -> L3 IP (addresses) -> L2 Ethernet (MAC) -> L1 bits
// My capture: eth 0x0800 | ip proto 6 | tcp 41358>8765 | GET /index.html HTTP/1.1`, note:NOTE},
  mistakes:[
    `**Sirf layer ke naam ratna.** Ek chalta example do.`,
    `**Layer 5, 6 ke headers ka daava karna.** Asli packets me nahi dikhte.`],
  quiz:[
    {q:`Browser se site kholne par L4 kya jodta?`, a:`**TCP header (ports, seq, flags).**`},
    {q:`Receiver headers kis order me hatata?`, a:`**Neeche se upar (Ethernet, IP, TCP, phir data).**`}],
  recap:`Chitthi analogy, mera tareeka, L7, L4, L3, L2, L1, L5/L6, receiver, follow-up, nahi chalaya, galtiyan.`,
  can:[`OSI ko ek example se samjha sakte ho.`, `Encapsulation order bata sakte ho.`]},

{ i:11, icon:'help', title:'Interview: Difference between a hub, switch and router?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: Hub (L1) sab ports par bheje; Switch (L2) MAC table se sirf sahi port par; Router (L3) IP se alag networks ke beech. Mera toy switch: pehli baar A->B flood (ports 1,2,3), phir B->A seedha port 0, phir A->B sirf port 1. Mera VM ka default gateway 192.0.2.1 router jaisa hai.**`,
  points:[
    `**Analogy:** hub = loudspeaker, switch = intercom, router = dak vibhag.`,
    `**Mera tareeka, naapi hui cheez nahi:** ye jawab ka dhancha hai, asli device nahi chalaya.`,
    `**Hub:** layer 1, bits ko sab ports par; ek collision domain; ab lagbhag purana.`,
    `**Switch:** layer 2; MAC table seekhta: jo pata sirf wahi port, na pata to flood (mera toy).`,
    `**Mera toy (asli code):** in port 0 A->B: flood [1,2,3]; B->A: [0]; phir A->B: [1]; C->A: [0].`,
    `**Router:** layer 3; IP ke hisaab se agla hop; do networks jodta; broadcast rokta.`,
    `**Broadcast domain:** switch broadcast aage bhejta; router rokta (theory).`,
    `**Mera VM (asli):** default via 192.0.2.1; uska MAC ARP se mila: gateway router ka kaam.`,
    `**Follow-up:** layer 3 switch bhi hota (routing karne wala switch).`,
    `**Follow-up 2:** home "router" aksar router + switch + Wi-Fi AP ka combo.`,
    `**Nahi chalaya:** asli hardware, VLAN, NAT. **Verify karo.**`,
    `**Galtiyan:** (1) **Switch ko hub jaisa bolna.** (2) **Router ko MAC par chalne wala bolna.** (3) **Broadcast domain ka zikr na karna.** (4) **Home router ko sirf ek hi cheez maanna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
hub: L1 floods all ports | switch: L2 learns MAC, forwards or floods | router: L3 forwards by IP between networks
// My toy switch: A->B flood [1,2,3]; B->A [0]; A->B [1]; C->A [0]   (no aging/loops)`, note:NOTE},
  mistakes:[
    `**Hub aur switch ko ek bolna.** Switch seekhta, hub nahi.`,
    `**Broadcast domain ko chhodna.** Router use rokta.`],
  quiz:[
    {q:`Switch na pata MAC par?`, a:`**Flood (aane wale ke alawa sab ports).**`},
    {q:`Router kis ke hisaab se forward karta?`, a:`**IP address (layer 3).**`}],
  recap:`Loudspeaker analogy, mera tareeka, hub, switch, toy, router, broadcast, mera VM, follow-ups, nahi chalaya, galtiyan.`,
  can:[`Hub, switch, router ka fark bata sakte ho.`, `Broadcast domain ka idea samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
