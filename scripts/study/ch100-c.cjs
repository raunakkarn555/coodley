// Stage 7.2 · Chapter c7-2-2 IP Addressing, Subnetting & Routing · topics 9-12
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 ipaddress, iptables, ip netns lab c-r1-r2-s): 10 subnetting problems Python ipaddress se (5 network/broadcast/range, VLSM 192.168.5.0/24 ko 100, 50, 25, 10 aur 2 hosts ke liye, /26 split, aggregation, same-subnet jaanch, /31 aur /32 hosts); mera apna traceroute lab me (hop 192.168.1.1, 203.0.113.2, phir server 198.51.100.2 port unreachable) kyunki VM me traceroute binary nahi aur bahar ke sites block (proxy); NAT lab (server ne client ko 203.0.113.1 dekha, PAT me do clients ke same port 50000 me se ek ko 28820 mila); ARP aur frames pichhle chapter ke asli capture se. Maine internet par asli traceroute, DNS, TLS, asli judge nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'check', title:'Practice: solve 10 subnetting problems (VLSM included)',
  hook:`Ye practice maine Python ipaddress se chalayi (asli judge nahi). **VLSM: 192.168.5.0/24 ko 100, 50, 25, 10 aur 2 (point-to-point) hosts ke liye: A /25 (192.168.5.0), B /26 (192.168.5.128), C /27 (192.168.5.192), D /28 (192.168.5.224), P2P /30 (192.168.5.240); upar tak 192.168.5.243 use hua.** Baaki 9 problems me net/broadcast/range, split, aggregation, same-subnet, /31 aur /32.`,
  points:[
    `**Analogy:** zameen ke plot: bade plot pehle, chhote baad me.`,
    `**P1-P5 (asli):** 192.168.10.77/26, 172.16.45.130/20, 10.5.5.5/30, 200.1.1.200/25, 130.5.9.9/17: network, broadcast, range (pichhle page ke outputs).`,
    `**P6 VLSM (asli):** badi zaroorat pehle: 100 hosts -> /25 (126 usable), 50 -> /26 (62), 25 -> /27 (30), 10 -> /28 (14), 2 -> /30 (2).`,
    `**VLSM addresses (asli):** 192.168.5.0/25, .128/26, .192/27, .224/28, .240/30: ek ke baad ek, overlap nahi.`,
    `**VLSM kharcha (asli):** 192.168.5.243 tak use; /24 ka bada hissa (244 se 255) bacha.`,
    `**Tareeka:** hosts + 2 ke liye sabse chhota 2^k nikalo; prefix = 32 - k; badhte order me jodo.`,
    `**P7 split (asli):** 10.0.0.0/24 ko /26 me: 10.0.0.0, .64, .128, .192 (4 subnets).`,
    `**P8 aggregation (asli):** 192.168.0.0/24 + 192.168.1.0/24 = 192.168.0.0/23.`,
    `**P9 same subnet (asli):** 192.168.1.130 aur 192.168.1.140 /26 aur /25 dono me ek subnet.`,
    `**P10 (asli):** /31 par 2 usable hosts, /32 par 1.`,
    `**Mera tareeka:** pehle haath se, phir Python se milana; asli judge/pariksha nahi chalayi. **Verify karo.**`,
    `**Galtiyan:** (1) **VLSM me chhote subnet pehle rakhna (jagah bikhar jati).** (2) **Hosts + 2 bhoolna.** (3) **Subnets overlap hona.** (4) **Aggregation ko non-adjacent networks par lagana.**`],
  code:{demo:false, src:`# My Python ipaddress: VLSM on 192.168.5.0/24
A   100 hosts -> /25 192.168.5.0/25    usable 126
B    50 hosts -> /26 192.168.5.128/26  usable 62
C    25 hosts -> /27 192.168.5.192/27  usable 30
D    10 hosts -> /28 192.168.5.224/28  usable 14
P2P   2 hosts -> /30 192.168.5.240/30  usable 2     (used up to 192.168.5.243)
split 10.0.0.0/24 into /26 -> .0 .64 .128 .192 ; collapse .0.0/24 + .1.0/24 -> 192.168.0.0/23`, note:NOTE},
  mistakes:[
    `**VLSM me chhote subnet pehle rakhna.** Badi zaroorat pehle.`,
    `**Hosts + 2 bhoolna.** Network aur broadcast ke liye.`],
  quiz:[
    {q:`100 hosts ke liye prefix?`, a:`**/25 (126 usable; /26 sirf 62).**`},
    {q:`VLSM me kis order me jodte?`, a:`**Bade se chhota.**`}],
  recap:`Plot analogy, P1-P5, VLSM, VLSM addresses, kharcha, tareeka, split, aggregation, same subnet, /31 /32, galtiyan.`,
  can:[`VLSM subnetting kar sakte ho.`, `Python se jawab milaa sakte ho.`]},

{ i:10, icon:'search', title:'Practice: run traceroute to a site and explain every hop',
  hook:`Ye practice maine asli site par nahi chalayi: is VM me traceroute binary nahi hai aur bahar ke sites block hain (example.com par proxy 403). Maine uski jagah **apna traceroute (Python, UDP + badhta TTL) apne lab me chalaya: hop 1 192.168.1.1 (ICMP type 11), hop 2 203.0.113.2 (type 11), hop 3 198.51.100.2 (type 3 code 3: server ne port unreachable diya, matlab manzil pahunch gaye).** Asli internet ke hops ka koi data mere paas nahi.`,
  points:[
    `**Analogy:** dak ke dibbe par har mod par chhapa seal dekhna.`,
    `**Mera lab (asli):** c -> r1 (192.168.1.1) -> r2 (203.0.113.2) -> s (198.51.100.2).`,
    `**Hop 1 (asli):** TTL 1 par r1 ne packet gira diya aur ICMP type 11 (time exceeded) bheja: address 192.168.1.1, 0.094 ms.`,
    `**Hop 2 (asli):** TTL 2 par r2: 203.0.113.2, 0.030 ms. Dhyan: ye r2 ka apna address hai jis taraf se reply gaya.`,
    `**Hop 3 (asli):** TTL 3 par packet server tak pahuncha; port 33437 band, isliye ICMP type 3 code 3 (port unreachable): 198.51.100.2, 0.016 ms.`,
    `**Manzil kaise pata chali (asli):** type 3 code 3 dekhkar aur address manzil ka hone se.`,
    `**Real internet par kya dikhta (theory, mera data nahi):** kai hops, kuch "* * *", alag ISPs ke naam; yahan dikha nahi sakta.`,
    `**Hop time (asli):** lab me 0.016 se 0.094 ms: virtual links, asli doori nahi.`,
    `**Seekh:** traceroute ke hop ek raasta batate, par raasta badal sakta; kuch router jawab nahi dete.`,
    `**Mera tareeka:** ye mera banaya tool hai, asli traceroute ke output jaisa format nahi.`,
    `**Nahi chalaya:** asli traceroute/tracert, MTR, internet hops, ICMP-based variant. Asli judge nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **Lab output ko internet ka output maanna.** (2) **"* * *" ko hamesha block maanna.** (3) **Ek traceroute ko hamesha wahi raasta maanna.** (4) **Last hop ke type 3 ko error maanna (wo manzil ki nishani).**`],
  code:{demo:false, src:`# My Python traceroute (UDP + increasing TTL, listens for ICMP) in my netns lab c -> 198.51.100.2
1 192.168.1.1   icmp type 11 code 0  0.094 ms
2 203.0.113.2   icmp type 11 code 0  0.030 ms
3 198.51.100.2  icmp type 3  code 3  0.016 ms   reached destination (port unreachable)
# Real internet traceroute: NOT run (no binary, outside hosts blocked).`, note:NOTE},
  mistakes:[
    `**Lab ke output ko internet ka maanna.** Ye 3 virtual hops hain.`,
    `**Type 3 code 3 ko error maanna.** Yahan wo manzil pahunchne ki nishani.`],
  quiz:[
    {q:`Mere traceroute me manzil kaise pehchani?`, a:`**ICMP type 3 code 3 (port unreachable) server ke address se.**`},
    {q:`Maine asli internet traceroute chalaya?`, a:`**Nahi: VM me tool nahi aur bahar ke sites block; apne lab me chalaya.**`}],
  recap:`Dak seal analogy, mera lab, hop 1, hop 2, hop 3, manzil, internet theory, times, seekh, tareeka, nahi chalaya, galtiyan.`,
  can:[`Traceroute output ka har hop samjha sakte ho.`, `TTL aur ICMP ka rishta bata sakte ho.`]},

{ i:11, icon:'help', title:'Interview: What is NAT and why is it needed?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: NAT private address ko public me badalta, kyunki IPv4 kam aur private addresses internet par route nahi hote. PAT port bhi badalta taaki kai devices ek public IP baantein. Mera lab: bina NAT ke client ka ping/TCP fail; MASQUERADE ke baad server ne client ko 203.0.113.1 dekha; do clients ke same source port me se ek 28820 ban gaya.**`,
  points:[
    `**Analogy:** office ka ek reception number aur extensions.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; numbers meri lab ke.`,
    `**Kyun:** IPv4 addresses kam; private ranges (10/8, 172.16/12, 192.168/16) internet par route nahi.`,
    `**Kaise:** router outgoing packet ka source badalta aur table me yaad rakhta.`,
    `**Mera lab (asli):** bina NAT ping timeout aur TCP fail: reply ka raasta nahi.`,
    `**Mera lab (asli):** NAT ke baad server ne 203.0.113.1 dekha; client ka apna 192.168.1.2.`,
    `**PAT (asli):** same source port 50000 ke do clients: server ko 50000 aur 28820.`,
    `**Fayda:** address bachte; andar ki machines seedhe bahar se nahi dikhti.`,
    `**Nuksan:** end-to-end toot jata; bahar se andar connection ke liye port forwarding; kuch protocols dikkat karte.`,
    `**Follow-up:** IPv6 me NAT ki zaroorat kam (itne address); par firewall phir bhi chahiye.`,
    `**Nahi chalaya:** port forwarding, CGNAT, UDP timeouts. **Verify karo.**`,
    `**Galtiyan:** (1) **NAT ko firewall maanna.** (2) **PAT aur NAT ka fark na batana.** (3) **State table ka zikr na karna.** (4) **Sab IPv4 problems ka hal NAT ko batana.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
NAT: rewrite private source -> public, remember in a table ; PAT: also rewrite the port so many hosts share one IP
// My lab: no NAT -> ping/TCP fail ; MASQUERADE -> server saw 203.0.113.1 ; same sport 50000 twice -> 50000 and 28820`, note:NOTE},
  mistakes:[
    `**NAT ko firewall maanna.** Wo address badalta, rokta nahi.`,
    `**State table ka zikr na karna.** Reply isi se wapas jata.`],
  quiz:[
    {q:`NAT kyun chahiye?`, a:`**IPv4 kam; private addresses internet par route nahi hote.**`},
    {q:`PAT NAT se alag kaise?`, a:`**Port bhi badalta (mere lab me 50000 se 28820).**`}],
  recap:`Reception analogy, mera tareeka, kyun, kaise, mera lab 3 baatein, fayda, nuksan, follow-up, nahi chalaya, galtiyan.`,
  can:[`NAT aur PAT samjha sakte ho.`, `Iske nuksan bata sakte ho.`]},

{ i:12, icon:'help', title:'Interview: How does a packet travel from your laptop to a server in another country?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: DNS se IP, TCP handshake, packet default gateway (ARP se MAC) tak, har router longest prefix match se agla hop chunta aur TTL ghatata, NAT router source badalta, aur har link par Ethernet frame naya banta. Meri asli lab/capture se: ARP request/reply, TTL 64 se 62, traceroute ke 3 hops, NAT me source 203.0.113.1.** DNS aur asli internet ka raasta maine nahi chalaya.`,
  points:[
    `**Analogy:** chitthi: ghar ki dak peti, mohalle ka daakghar, shehar ka sorting, desh ka hawai route, aur manzil ka daakiya.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; asli internet ka raasta nahi naapa.`,
    `**Step 1 DNS:** naam se IP (theory, maine nahi chalaya; agle chapters me).`,
    `**Step 2 TCP:** handshake S, SA, A (mera pichhle chapter ka capture).`,
    `**Step 3 gateway tak:** manzil door hai to default gateway ka MAC ARP se (mera eth0 ARP: 192.0.2.1 = 02:fc:00:00:00:05).`,
    `**Step 4 router par:** longest prefix match, agla hop (mera r2 ka test), TTL 1 ghatta (64 se 62 mere lab me).`,
    `**Step 5 NAT:** ghar ke router par source private se public (mera lab: 203.0.113.1).`,
    `**Har link par frame naya:** MAC badalte, IP wahi (NAT chhodkar).`,
    `**Raaste me:** ISP ke andar OSPF jaisa, ISPs ke beech BGP (theory).`,
    `**Manzil par:** server ka NAT/firewall, TCP port, application; reply ulte raaste (zaroori nahi wahi).`,
    `**Nahi chalaya:** DNS, TLS, BGP, internet ka asli path, CDN. **Verify karo.**`,
    `**Galtiyan:** (1) **Poora raasta laptop ko pata maanna.** (2) **MAC ko end-to-end maanna.** (3) **Reply ko wahi raasta maanna.** (4) **DNS ko bhool jana.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
DNS -> TCP handshake -> ARP for gateway MAC -> per-hop longest prefix match + TTL-1 -> NAT rewrite -> new Ethernet frame per link -> server
// My evidence: ARP 192.0.2.1=02:fc:00:00:00:05 ; reply ttl 62 (2 routers) ; traceroute 3 hops ; NAT source 203.0.113.1
// Not run: DNS, TLS, BGP, real internet path.`, note:NOTE},
  mistakes:[
    `**MAC ko end-to-end maanna.** Har hop par badalta.`,
    `**DNS ka step bhoolna.** Pehle naam se IP chahiye.`],
  quiz:[
    {q:`Har router kya karta?`, a:`**Longest prefix match, TTL 1 ghatana, naya frame banakar agle hop ko bhejna.**`},
    {q:`Mere lab me TTL 62 kyun tha?`, a:`**64 se do routers paar.**`}],
  recap:`Chitthi analogy, mera tareeka, DNS, TCP, gateway ARP, router, NAT, naya frame, BGP, manzil, nahi chalaya, galtiyan.`,
  can:[`Packet ka poora safar samjha sakte ho.`, `Har hop par kya badalta bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
