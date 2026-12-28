// Stage 7.2 · Chapter c7-2-2 IP Addressing, Subnetting & Routing · topics 4-8
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13, ip netns lab c-r1-r2-s): longest-prefix-match r2 par routes 10.0.0.0/8, 10.1.0.0/16, 10.1.2.0/24 ke saath (ip route get: 10.9.9.9 -> /8 wala, 10.1.9.9 -> /16 wala, 10.1.2.7 -> /24 wala, 8.8.8.8 -> Network is unreachable kyunki r2 par default route nahi); mera Python ICMP echo (raw socket): 127.0.0.1 0.785 ms (pehla call, warm-up), gateway 192.0.2.1 0.152 ms, apna 192.0.2.2 0.015 ms; lab me client se server ping ttl 62; mera apna traceroute (UDP + badhta TTL + ICMP type 11/3 sunna): hop1 192.168.1.1, hop2 203.0.113.2, hop3 198.51.100.2 (type 3 code 3 port unreachable); mera toy graph par Dijkstra (OSPF jaisa, cost) aur hop-count (RIP jaisa); Python ipaddress se IPv6 compress/explode; apna DHCP DISCOVER 244 byte packet banaya par bheja nahi. Nahi chalaya: asli DHCP server/client (tool nahi), IPv6 network (VM me IPv6 address nahi), RIP/OSPF/BGP daemons, internet par traceroute. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'repeat', title:'DHCP — DORA process',
  hook:`DHCP device ko IP, mask, gateway, DNS automatically deta. Chaar kadam: **D**iscover, **O**ffer, **R**equest, **A**cknowledge (DORA). **Maine asli DHCP server/client nahi chalaya (is VM me tool nahi).** Maine sirf ek DISCOVER packet khud bytes me banaya (bheja nahi): 244 byte = 236 fixed header + 4 magic cookie + 4 options. Baaki theory hai.`,
  points:[
    `**Analogy:** hotel reception: naya mehmaan aakar kehta "kamra chahiye" (Discover), reception offer deta (Offer), mehmaan haan kehta (Request), chaabi milti (Ack).`,
    `**Discover:** naya device broadcast karta (src 0.0.0.0, dst 255.255.255.255): "koi DHCP server hai?" (theory).`,
    `**Offer:** server ek address ka prastaav deta, saath me mask, gateway, DNS, lease time (theory).`,
    `**Request:** client ek offer chunke maangta (broadcast, taaki baaki servers ko pata chale).`,
    `**Acknowledge:** server confirm karta, lease shuru.`,
    `**Ports (theory):** UDP: server 67, client 68.`,
    `**Mera DISCOVER (asli, khud banaya):** op=1, htype=1, hlen=6, xid, mac 02:fc:00:00:00:01, magic cookie 63 82 53 63, option 53 = 1, end: kul 244 byte. Bheja nahi.`,
    `**Lease:** address kuch waqt ke liye milta; aadhe waqt par renew (theory).`,
    `**Relay:** broadcast router paar nahi karta, isliye alag network ke server ke liye DHCP relay (theory).`,
    `**Seekh:** DHCP ARP/NAT se alag; ye address dene wali baat hai.`,
    `**Nahi chalaya:** asli DORA capture, lease renew, relay. Ye page zyada theory hai. **Verify karo.**`,
    `**Galtiyan:** (1) **DHCP ko TCP maanna.** (2) **Discover ko unicast maanna.** (3) **Address ko hamesha permanent maanna.** (4) **DORA ke order me gadbad.**`],
  code:{demo:false, src:`# My Python (built, NOT sent): DHCP DISCOVER bytes
op=1 htype=1 hlen=6 xid=0x12345678 chaddr=02:fc:00:00:00:01 | magic cookie 63 82 53 63 | option 53 = 1 (DISCOVER) | end
total 244 bytes = 236 fixed + 4 cookie + 4 options
# Real DHCP server/client: NOT run (no tool in this VM).`, note:NOTE},
  mistakes:[
    `**DHCP ko TCP maanna.** Ye UDP (67/68) par.`,
    `**Poora DORA yaad na rakhna.** Discover, Offer, Request, Ack.`],
  quiz:[
    {q:`DORA ka poora naam?`, a:`**Discover, Offer, Request, Acknowledge.**`},
    {q:`Maine DHCP asli chalaya?`, a:`**Nahi: sirf DISCOVER bytes khud banaye (244 byte), bheje nahi.**`}],
  recap:`Reception analogy, Discover, Offer, Request, Ack, ports, mera DISCOVER, lease, relay, seekh, nahi chalaya, galtiyan.`,
  can:[`DORA ke chaar kadam bata sakte ho.`, `DHCP ka kaam samjha sakte ho.`]},

{ i:5, icon:'globe', title:'IPv6 basics — why, address format, no broadcast',
  hook:`IPv4 ke 2^32 address kam pad gaye. IPv6 128 bit ka: 2^128 address. **Mera Python: 2^32 = 4,294,967,296; 2^128 = 340,282,366,920,938,463,463,374,607,431,768,211,456; ek /64 me 18,446,744,073,709,551,616 address. 2001:0db8:0000:0000:0000:ff00:0042:8329 ko compress karne par 2001:db8::ff00:42:8329.** Is VM me IPv6 address nahi dikhe, isliye asli IPv6 network nahi chalaya.`,
  points:[
    `**Analogy:** pin code 6 ank se kam pada, to 32 ank ka bana diya.`,
    `**Kyun:** IPv4 khatam ho raha (NAT ek patch).`,
    `**Format:** 8 groups x 16 bit, hex, colon se alag: 2001:0db8:0000:0000:0000:ff00:0042:8329.`,
    `**Compression (asli Python):** leading zeros hatao, lagataar zero groups ek :: se: 2001:db8::ff00:42:8329. :: ek hi baar.`,
    `**Size (asli):** 2^128 vs 2^32 (upar ke numbers Python se).`,
    `**/64 (asli):** ek subnet me 2^64 = 18,446,744,073,709,551,616 address.`,
    `**No broadcast:** multicast aur anycast; ARP ki jagah Neighbor Discovery (theory).`,
    `**Auto-config:** SLAAC se device khud address bana leta (theory).`,
    `**Header (theory):** fixed 40 byte, checksum nahi, router fragment nahi karta.`,
    `**Mera VM (asli):** ip -6 addr me kuch nahi dikha: IPv6 configured nahi.`,
    `**Nahi chalaya:** asli IPv6 traffic, NDP, dual-stack, tunneling. Ye page theory + Python arithmetic. **Verify karo.**`,
    `**Galtiyan:** (1) **:: ko do baar use karna.** (2) **IPv6 me broadcast dhundhna.** (3) **IPv6 ko sirf bada IPv4 maanna (ARP nahi, NDP).** (4) **Documentation prefix 2001:db8 ko asli internet ka maanna.**`],
  code:{demo:false, src:`# My Python ipaddress
2001:0db8:0000:0000:0000:ff00:0042:8329 -> compressed 2001:db8::ff00:42:8329
2**128 = 340282366920938463463374607431768211456 ; 2**32 = 4294967296
2001:db8::/64 -> 18446744073709551616 addresses
# VM: ip -6 addr showed nothing; real IPv6 NOT run`, note:NOTE},
  mistakes:[
    `**:: ko do baar likhna.** Pata nahi chalega kitne zero.`,
    `**IPv6 me broadcast dhundhna.** Wo nahi hota.`],
  quiz:[
    {q:`IPv6 address kitne bit ka?`, a:`**128 bit.**`},
    {q:`2001:0db8:0000:0000:0000:ff00:0042:8329 ka compressed roop?`, a:`**2001:db8::ff00:42:8329.**`}],
  recap:`Pin code analogy, kyun, format, compression, size, /64, no broadcast, auto-config, header, mera VM, nahi chalaya, galtiyan.`,
  can:[`IPv6 address compress kar sakte ho.`, `IPv4 se fark bata sakte ho.`]},

{ i:6, icon:'map', title:'Routing basics — routing table, longest prefix match, default gateway',
  hook:`Router har packet ke liye routing table dekhta; jis route ka prefix sabse lamba match kare, wahi jeetta (**longest prefix match**). **Mera asli test (r2 par routes 10.0.0.0/8, 10.1.0.0/16, 10.1.2.0/24): ip route get 10.9.9.9 -> /8 wala (via 203.0.113.1); 10.1.9.9 -> /16 wala (via 198.51.100.2); 10.1.2.7 -> /24 wala (via 203.0.113.1); 8.8.8.8 -> Network is unreachable (default route nahi).**`,
  points:[
    `**Analogy:** dak sorting: "Mumbai" ka alag dabba, "Mumbai Andheri" ka aur specific: specific jeetta.`,
    `**Routing table:** prefix, next hop, interface; mera r2: 198.51.100.0/24 dev r2-s, 203.0.113.0/24 dev r2-r1 plus meri jodi 3 routes.`,
    `**Longest prefix (asli):** 10.9.9.9 sirf /8 se match: via 203.0.113.1.`,
    `**Longest prefix (asli):** 10.1.9.9 /8 aur /16 dono se, /16 lamba: via 198.51.100.2.`,
    `**Longest prefix (asli):** 10.1.2.7 teeno se, /24 sabse lamba: via 203.0.113.1 (/16 ka raasta nahi liya).`,
    `**Default route:** 0.0.0.0/0 sabse chhota prefix; koi aur match na ho to ye. Mere client par default via 192.168.1.1.`,
    `**Bina default (asli):** r2 par 8.8.8.8 ke liye "Network is unreachable": r2 ke paas default route nahi tha.`,
    `**Forwarding:** router sirf agla hop dekhta, poora raasta nahi; ip_forward on hona chahiye (mere lab me on kiya).`,
    `**Mera VM (asli):** default via 192.0.2.1 dev eth0, 192.0.2.0/24 dev eth0.`,
    `**Seekh:** bina return route ke baat adhoori: mera NAT-less test isi wajah se fail (pichhla topic).`,
    `**Nahi chalaya:** asymmetric routing, policy routing, ECMP. **Verify karo.**`,
    `**Galtiyan:** (1) **Pehla match chunna (lamba nahi).** (2) **Default route ko sabse pehle dekhna.** (3) **Sirf aane ka raasta sochna, wapsi bhoolna.** (4) **Router ko poora raasta pata maanna.**`],
  code:{demo:false, src:`# My netns lab, r2: ip route add 10.0.0.0/8 via 203.0.113.1 ; 10.1.0.0/16 via 198.51.100.2 ; 10.1.2.0/24 via 203.0.113.1
ip route get 10.9.9.9 -> via 203.0.113.1 dev r2-r1
ip route get 10.1.9.9 -> via 198.51.100.2 dev r2-s
ip route get 10.1.2.7 -> via 203.0.113.1 dev r2-r1
ip route get 8.8.8.8  -> RTNETLINK answers: Network is unreachable (no default route on r2)`, note:NOTE},
  mistakes:[
    `**Sabse pehla match maanna.** Sabse lamba prefix jeetta.`,
    `**Wapsi ka raasta bhoolna.** Reply bhi route hona chahiye.`],
  quiz:[
    {q:`10.1.2.7 kaun sa route lega mere test me?`, a:`**10.1.2.0/24 (sabse lamba prefix).**`},
    {q:`Default route na ho to?`, a:`**Network is unreachable (mere r2 par 8.8.8.8).**`}],
  recap:`Dak analogy, table, longest prefix teen misal, default, bina default, forwarding, mera VM, seekh, nahi chalaya, galtiyan.`,
  can:[`Longest prefix match laga sakte ho.`, `Default gateway ka kaam bata sakte ho.`]},

{ i:7, icon:'branch', title:'Routing algorithms — distance vector (RIP), link state (OSPF), BGP overview',
  hook:`Routing table kaun bharta? **Distance vector (RIP)**: padosi se sunkar, hop-count. **Link state (OSPF)**: sab ko poora nakshaa, Dijkstra, cost. **BGP**: alag ISPs (AS) ke beech. **Mera toy graph (A-B 1, B-D 1, A-C 1, C-D 5, D-E 2, B-E 20): OSPF jaisa (cost) A se E: 4 via A,B,D,E; RIP jaisa (hops) A se E: 2 hops via A,B,E (cost 21).** Asli RIP/OSPF/BGP daemons nahi chalaye.`,
  points:[
    `**Analogy:** RIP = padosi se "wahan tak kitne mod" sunna; OSPF = poora Google Maps nakshaa.`,
    `**Distance vector:** har router padosiyon ko apni doori batata; Bellman-Ford jaisa; RIP me metric = hop count, max 15 (theory).`,
    `**Link state:** har router apne links sabko batata; sabke paas ek hi nakshaa; Dijkstra se shortest path (theory).`,
    `**Mera toy (asli code):** OSPF jaisa: A se E cost 4, path A,B,D,E.`,
    `**Mera toy (asli code):** RIP jaisa (hops): A se E 2 hops, path A,B,E: par uska link cost 20 hai, to asli cost 21.`,
    `**Seekh:** hop count link ki speed nahi dekhta; isliye RIP kabhi mehnga raasta chun leta.`,
    `**Convergence:** RIP dheema, count-to-infinity ka khatra (theory); OSPF tez.`,
    `**BGP:** AS ke beech, policy par chalta (kaun kisko traffic dega); internet ki reedh (theory).`,
    `**IGP vs EGP:** RIP/OSPF ek organisation ke andar; BGP organisations ke beech.`,
    `**Meri seema:** toy me update messages, convergence time, failures nahi.`,
    `**Nahi chalaya:** asli RIP/OSPF/BGP, count-to-infinity, split horizon. **Verify karo.**`,
    `**Galtiyan:** (1) **Hop count ko best path maanna.** (2) **BGP ko RIP/OSPF jaisa maanna.** (3) **Link state me sirf padosi ki jaankari maanna.** (4) **RIP ki 15 hop seema bhoolna.**`],
  code:{demo:false, src:`# My Python toy graph: A-B 1, B-D 1, A-C 1, C-D 5, D-E 2, B-E 20
OSPF-like (Dijkstra, cost): A->E 4 via A,B,D,E
RIP-like (hop count):       A->E 2 hops via A,B,E (real cost 21)
# No update messages / convergence / failure in this toy; real daemons NOT run.`, note:NOTE},
  mistakes:[
    `**Hop count ko best path maanna.** Mere toy me wo 21 cost wala raasta chun leta.`,
    `**BGP ko aam routing protocol maanna.** Wo AS ke beech policy ka hai.`],
  quiz:[
    {q:`Mere toy me OSPF jaisa A se E ka cost?`, a:`**4 (A,B,D,E).**`},
    {q:`RIP ka metric?`, a:`**Hop count (max 15).**`}],
  recap:`Maps analogy, distance vector, link state, OSPF toy, RIP toy, seekh, convergence, BGP, IGP/EGP, seema, nahi chalaya, galtiyan.`,
  can:[`RIP aur OSPF ka fark bata sakte ho.`, `BGP ka role samjha sakte ho.`]},

{ i:8, icon:'activity', title:'ICMP, ping and traceroute',
  hook:`ICMP network ka sandesh-vahak: errors aur test. **Ping** echo request/reply bhejta; **traceroute** TTL 1, 2, 3 bhejkar har router ka "time exceeded" sunta. **Mera asli test: apna Python ping (raw ICMP): gateway 192.0.2.1 se reply 0.152 ms; lab me client se server ka reply ttl 62. Mera apna traceroute (UDP + badhta TTL): hop 1 192.168.1.1, hop 2 203.0.113.2, hop 3 198.51.100.2 (ICMP type 3 code 3, port unreachable).**`,
  points:[
    `**Analogy:** chitthi par "do din me expire": har postman ek din ghatata; jo pehle zero kare wo wapas likh deta.`,
    `**ICMP:** IP ke upar (proto 1): errors (unreachable, time exceeded) aur echo.`,
    `**Ping (asli):** type 8 bheja, type 0 aaya; gateway 192.0.2.1 se 0.152 ms, apne address se 0.015 ms.`,
    `**Pehla reply 0.785 ms (asli):** 127.0.0.1 par pehla call; warm-up ki wajah se, andaza; maine kaaran pakka nahi kiya.`,
    `**TTL:** har router par 1 ghatta; 0 par packet girta aur ICMP type 11 bhejta.`,
    `**Lab me ttl 62 (asli):** server ne 64 se bheja, 2 router paar karke 62 pahunchna.`,
    `**Mera traceroute (asli):** TTL 1 par 192.168.1.1 ne type 11 diya, TTL 2 par 203.0.113.2, TTL 3 par server ne type 3 code 3 (UDP port band).`,
    `**Hop times (asli):** 0.094, 0.030, 0.016 ms: lab ke andar, internet jaisa nahi.`,
    `**Traceroute ki seema:** "* * *" kuch routers jawab nahi dete (theory); raaste har baar alag ho sakte.`,
    `**Mera VM ki seema (asli):** traceroute binary nahi, aur bahar ke sites block: internet par asli traceroute nahi chala.`,
    `**Nahi chalaya:** internet traceroute, ping -s/fragmentation, ICMP redirect, Path MTU. **Verify karo.**`,
    `**Galtiyan:** (1) **Ping fail ko "server down" maanna (ICMP block ho sakta).** (2) **TTL ko seconds maanna.** (3) **Traceroute ke har hop ko ek hi raasta maanna.** (4) **Lab ke ms ko internet ke ms maanna.**`],
  code:{demo:false, src:`# My Python raw-socket ping and traceroute
ping 192.0.2.1 : echo reply 0.152 ms ttl 64 ; ping 127.0.0.1: 0.785 ms (first call)
lab ping c->s (after NAT): reply ttl 62
traceroute c -> 198.51.100.2 :
 1 192.168.1.1   icmp type 11 code 0  0.094 ms
 2 203.0.113.2   icmp type 11 code 0  0.030 ms
 3 198.51.100.2  icmp type 3  code 3  0.016 ms   (reached)`, note:NOTE},
  mistakes:[
    `**Ping fail hone par server band maanna.** ICMP filter ho sakta.`,
    `**TTL ko samay maanna.** Wo hop ginti hai.`],
  quiz:[
    {q:`Traceroute har router kaise pehchanta?`, a:`**TTL badhate hue bhejta; router ICMP time exceeded (type 11) lautata.**`},
    {q:`Mere lab me reply ttl 62 kyun?`, a:`**64 se do routers paar: 64 - 2.**`}],
  recap:`Postman analogy, ICMP, ping, pehla reply, TTL, ttl 62, traceroute, hop times, seema, mera VM, nahi chalaya, galtiyan.`,
  can:[`Ping aur traceroute ka tareeka bata sakte ho.`, `TTL ka matlab samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
