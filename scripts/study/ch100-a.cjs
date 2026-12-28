// Stage 7.2 · Chapter c7-2-2 IP Addressing, Subnetting & Routing · topics 0-3
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 ipaddress module, iptables, ip netns): network namespaces se 4-node lab banaya (client c 192.168.1.2 - router r1 - router r2 - server s 198.51.100.2; WAN 203.0.113.0/24; ip_forward on), bina NAT ke ping timeout aur TCP fail (r2 ko 192.168.1.0/24 ka raasta nahi), r1 par iptables MASQUERADE lagane ke baad ping reply (ttl 62) aur TCP connect, server ne client ko 203.0.113.1 dekha jabki client ka apna address 192.168.1.2 raha; do clients (192.168.1.2, 192.168.1.3) ne same source port 50000 se connect kiya: server ne 203.0.113.1:50000 aur 203.0.113.1:28820 dekha (/proc/net/nf_conntrack me port rewrite dikha, conntrack tool nahi tha). Subnetting/VLSM Python ipaddress se. Is VM me IPv6 address nahi dikhe (ip -6 addr khaali), internet ke sites block (proxy), DHCP server/client tool nahi, traceroute binary nahi: isliye in ke asli runs nahi hain. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'hash', title:'IPv4 address structure and classes (A–E), private ranges',
  hook:`IPv4 address 32 bit ka hota, 4 octets me likha (jaise 192.168.1.2). **Classes (purana tareeka, theory): A 1-126, B 128-191, C 192-223, D 224-239 (multicast), E 240-255 (reserved).** **Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.** **Mera Python ipaddress check: 10.1.1.1 private, 172.15.0.1 nahi, 172.16.0.1 haan, 172.32.0.1 nahi, 192.168.1.1 haan, 8.8.8.8 nahi; 100.64.0.1 ko Python ne private nahi bola (shared/CGNAT range).** Mere VM ka eth0 192.0.2.2 ek documentation range ka address hai.`,
  points:[
    `**Analogy:** pata: sheher (network part) + flat number (host part).`,
    `**Structure:** 32 bit = 4 x 8 bit; har octet 0-255; total 2^32 = 4,294,967,296 addresses (Python se).`,
    `**Classes (theory):** A pehla octet 1-126, B 128-191, C 192-223, D 224-239, E 240-255. 127 loopback ke liye alag.`,
    `**Class ka matlab:** default network/host split: A /8, B /16, C /24. Aaj classless (CIDR) chalta, classes sirf padhai me.`,
    `**Private ranges:** 10.0.0.0/8, 172.16.0.0/12 (172.16.x se 172.31.x), 192.168.0.0/16: internet par route nahi hote.`,
    `**Meri jaanch (asli, Python):** 10.1.1.1 True, 172.15.0.1 False, 172.16.0.1 True, 172.32.0.1 False, 192.168.1.1 True, 8.8.8.8 False.`,
    `**Interesting (asli):** 100.64.0.1 par Python ne is_private False diya: ye RFC 1918 list me nahi, shared (CGNAT) space hai. Alag cheez.`,
    `**Mere VM ka address (asli):** eth0 192.0.2.2/24: ye documentation (TEST-NET) range ka hai; asli internet address nahi.`,
    `**Mere lab ke addresses:** 203.0.113.x aur 198.51.100.x bhi documentation ranges: maine inhe nakli "internet" ke liye chuna.`,
    `**Special:** 127.0.0.1 loopback; 0.0.0.0 "koi nahi/sab"; host bits sab 1 = broadcast.`,
    `**Nahi chalaya:** class boundaries ka asli routing test, multicast. Class ke numbers theory hai. **Verify karo.**`,
    `**Galtiyan:** (1) **127 ko class A me ginna.** (2) **172.15 ya 172.32 ko private maanna.** (3) **Classes ko aaj ka routing niyam maanna.** (4) **Documentation range ko asli internet address maanna.**`],
  code:{demo:false, src:`# My Python ipaddress
10.1.1.1 True | 172.15.0.1 False | 172.16.0.1 True | 172.32.0.1 False | 192.168.1.1 True | 100.64.0.1 False | 8.8.8.8 False
2**32 = 4294967296
# My VM: eth0 192.0.2.2/24 (documentation range)`, note:NOTE},
  mistakes:[
    `**172.15 ya 172.32 ko private maanna.** Private sirf 172.16.0.0/12 hai.`,
    `**Classes ko aaj ka niyam maanna.** Aaj CIDR chalta.`],
  quiz:[
    {q:`Private ranges kaun se?`, a:`**10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.**`},
    {q:`Class D ka kaam?`, a:`**Multicast (224-239).**`}],
  recap:`Pata analogy, structure, classes, class ka matlab, private, meri jaanch, 100.64, mera VM, lab, special, nahi chalaya, galtiyan.`,
  can:[`Address ki class pehchan sakte ho.`, `Private ranges bata sakte ho.`]},

{ i:1, icon:'sliders', title:'CIDR notation and subnet masks',
  hook:`CIDR me address ke saath /n likhte: pehle n bit network ke. **Mera Python output: 192.168.10.77/26 -> mask 255.255.255.192; 172.16.45.130/20 -> 255.255.240.0; 130.5.9.9/17 -> 255.255.128.0; 10.5.5.5/30 -> 255.255.255.252.** Hosts = 2^(32-n) - 2.`,
  points:[
    `**Analogy:** pin code ke pehle kuch ank = area, baaki = ghar; n batata kitne ank area ke.`,
    `**Notation:** 192.168.10.77/26: pehle 26 bit network, baaki 6 bit host.`,
    `**Mask:** n ek wale bit phir zero: /26 = 255.255.255.192 (mera Python output).`,
    `**Mere masks (asli):** /20 = 255.255.240.0; /17 = 255.255.128.0; /30 = 255.255.255.252; /25 = 255.255.255.128.`,
    `**Network address:** address AND mask: 192.168.10.77/26 se 192.168.10.64 (mera Python).`,
    `**Hosts formula:** 2^(32-n) - 2 (network aur broadcast ghata ke): /26 par 62, /20 par 4094, /30 par 2 (mere outputs).`,
    `**Special cases (asli):** /31 par Python ne 2 usable hosts diye (point-to-point), /32 par 1.`,
    `**CIDR kyun:** classes ki barbadi rokne, aur routes ko jodna (aggregation).`,
    `**Aggregation (asli):** 192.168.0.0/24 + 192.168.1.0/24 = 192.168.0.0/23 (Python collapse).`,
    `**Seekh:** bada n = chhota network; /24 ke andar /26 chaar tukde (mera split test).`,
    `**Nahi chalaya:** wildcard masks, non-contiguous masks. **Verify karo.**`,
    `**Galtiyan:** (1) **Mask ko decimal me galat jodna.** (2) **Hosts me -2 bhoolna.** (3) **/31, /32 ko aam network jaisa maanna.** (4) **Bada n ko bada network maanna.**`],
  code:{demo:false, src:`# My Python ipaddress
192.168.10.77/26 -> net 192.168.10.64 mask 255.255.255.192 hosts 62
172.16.45.130/20 -> mask 255.255.240.0 hosts 4094
130.5.9.9/17 -> mask 255.255.128.0 hosts 32766
10.5.5.5/30 -> mask 255.255.255.252 hosts 2
collapse 192.168.0.0/24 + 192.168.1.0/24 -> 192.168.0.0/23`, note:NOTE},
  mistakes:[
    `**Hosts me -2 bhoolna.** Network aur broadcast address kaam ke nahi.`,
    `**Bade n ko bada network maanna.** Bada n chhota network deta.`],
  quiz:[
    {q:`/26 ka mask aur hosts?`, a:`**255.255.255.192, 62 hosts.**`},
    {q:`/24 ko /26 me todne par kitne subnets?`, a:`**4 (mera split test).**`}],
  recap:`Pin code analogy, notation, mask, mere masks, network address, hosts formula, /31 /32, kyun, aggregation, seekh, nahi chalaya, galtiyan.`,
  can:[`CIDR se mask nikaal sakte ho.`, `Hosts ki ginti bata sakte ho.`]},

{ i:2, icon:'calc', title:'Subnetting numericals — network id, broadcast, host range',
  hook:`Subnetting ke sawal me 4 cheezein: network id, broadcast, pehla aur aakhri host. **Meri Python jaanch: 192.168.10.77/26: net 192.168.10.64, broadcast 192.168.10.127, hosts 192.168.10.65-126 (62). 172.16.45.130/20: net 172.16.32.0, bcast 172.16.47.255, hosts 4094. 200.1.1.200/25: net 200.1.1.128, bcast 200.1.1.255, 126 hosts. 130.5.9.9/17: net 130.5.0.0, bcast 130.5.127.255, 32,766 hosts.**`,
  points:[
    `**Analogy:** mohalle ke plot: pehla plot network ka naam, aakhri sabko awaaz (broadcast).`,
    `**Tareeka:** block size = 256 - mask ka octet (jaise /26: 256-192 = 64); address kis block me hai, wahi network.`,
    `**Misal 1 (asli):** 192.168.10.77/26: block 64, 77 block 64-127 me: net .64, bcast .127, hosts .65-.126.`,
    `**Misal 2 (asli):** 172.16.45.130/20: block 16 (teesre octet me): 45 block 32-47: net 172.16.32.0, bcast 172.16.47.255.`,
    `**Misal 3 (asli):** 200.1.1.200/25: block 128: 200 block 128-255: net .128, bcast .255, hosts .129-.254 (126).`,
    `**Misal 4 (asli):** 130.5.9.9/17: net 130.5.0.0, bcast 130.5.127.255, hosts 130.5.0.1-130.5.127.254.`,
    `**Misal 5 (asli):** 10.5.5.5/30: net 10.5.5.4, bcast 10.5.5.7, hosts .5 aur .6 (2).`,
    `**Same subnet?** 192.168.1.130 aur .140 /26 aur /25 dono me ek hi subnet (Python se True, True).`,
    `**Jaanch:** hosts = broadcast - network - 1; mere 5 me Python se match.`,
    `**Seekh:** haath se block-size tareeka, phir Python se milana; galti zyada octet-boundary par hoti.`,
    `**Nahi chalaya:** asli pariksha ka judge, IPv6 subnetting. **Verify karo.**`,
    `**Galtiyan:** (1) **Block size me 256 se ghatana bhoolna.** (2) **Broadcast ko host maanna.** (3) **Galat octet me block dhundhna (/20 me teesra).** (4) **Hosts me -2 bhoolna.**`],
  code:{demo:false, src:`# My Python ipaddress (network, broadcast, range)
192.168.10.77/26   net .10.64  bcast .10.127  hosts .65-.126 (62)
172.16.45.130/20   net 172.16.32.0  bcast 172.16.47.255  (4094)
200.1.1.200/25     net .128  bcast .255  (126)
130.5.9.9/17       net 130.5.0.0  bcast 130.5.127.255  (32766)
10.5.5.5/30        net .4  bcast .7  hosts .5-.6`, note:NOTE},
  mistakes:[
    `**Broadcast ko host ginna.** Wo kaam ka nahi.`,
    `**/20 me galat octet dekhna.** Block teesre octet me aata.`],
  quiz:[
    {q:`192.168.10.77/26 ka network aur broadcast?`, a:`**192.168.10.64 aur 192.168.10.127.**`},
    {q:`10.5.5.5/30 par hosts?`, a:`**2 (10.5.5.5 aur 10.5.5.6).**`}],
  recap:`Plot analogy, tareeka, misal 1-5, same subnet, jaanch, seekh, nahi chalaya, galtiyan.`,
  can:[`Network, broadcast, host range nikaal sakte ho.`, `Python se jawab milaa sakte ho.`]},

{ i:3, icon:'swap', title:'NAT and PAT — how many devices share one public IP',
  hook:`NAT private address ko public me badalta; PAT port bhi badalta taaki kai devices ek public IP baantein. **Mera asli lab (network namespaces): bina NAT ke client (192.168.1.2) ka ping time out aur TCP fail. r1 par iptables MASQUERADE lagane ke baad ping reply aaya (ttl 62), TCP connect hua, aur server ne client ko 203.0.113.1 dekha (client ka apna address 192.168.1.2 raha). Do clients ne same source port 50000 use kiya: server ne 203.0.113.1:50000 aur 203.0.113.1:28820 dekha.**`,
  points:[
    `**Analogy:** office ka ek reception number: andar ke log extension se, bahar wale ko sirf reception dikhta.`,
    `**Kyun chahiye:** private addresses internet par route nahi hote; IPv4 kam bhi hain.`,
    `**Mera lab (asli):** c (192.168.1.2) -> r1 -> r2 -> s (198.51.100.2); r2 ko 192.168.1.0/24 ka raasta nahi.`,
    `**Bina NAT (asli):** ping timeout, TCP connect timeout: server tak packet gaya par reply ka raasta nahi.`,
    `**NAT ke baad (asli):** ping reply ttl 62 (do routers), TCP connect ok.`,
    `**Server ne kya dekha (asli):** client ka source 203.0.113.1 (r1 ka WAN address), 192.168.1.2 nahi.`,
    `**Client ne kya dekha (asli):** uska apna address 192.168.1.2 hi raha.`,
    `**PAT (asli):** c aur c2 dono source port 50000: server ne 203.0.113.1:50000 aur 203.0.113.1:28820: ek ka port badla gaya.`,
    `**Conntrack table (asli):** /proc/net/nf_conntrack me original aur reply tuples dikhe: sport=50000 se dport=28820.`,
    `**Seekh:** NAT ek state table hai: bina table ke reply wapas nahi pahunch sakta.`,
    `**Limit (andaza):** ek public IP par ~64,511 ports (1024-65535), yani zyada se zyada utne simultaneous connections ek server tak.`,
    `**Nahi chalaya:** port forwarding, CGNAT, UDP NAT timeouts, IPv6. Mera lab ek hi NAT par. **Verify karo.**`,
    `**Galtiyan:** (1) **NAT ko security ka pura upay maanna.** (2) **NAT ko end-to-end ke liye achha maanna (server ko asli client nahi dikhta).** (3) **Table ke bina reply ki ummeed.** (4) **PAT aur NAT ko ek hi bolna.**`],
  code:{demo:false, src:`# My netns lab (c -> r1 -> r2 -> s), iptables -t nat -A POSTROUTING -o r1-r2 -j MASQUERADE on r1
before NAT: ping timeout ; tcp connect timed out
after  NAT: ping reply ttl 62 ; client: connected, own addr 192.168.1.2 ; server saw client 203.0.113.1
two clients, same sport 50000 -> server saw 203.0.113.1:50000 and 203.0.113.1:28820
nf_conntrack: src=192.168.1.3 sport=50000 ... dst=203.0.113.1 dport=28820`, note:NOTE},
  mistakes:[
    `**NAT ko pura security maanna.** Wo sirf address badalta, firewall nahi.`,
    `**Reply ke liye table bhoolna.** Bina state ke wapas kaise jaye.`],
  quiz:[
    {q:`Server ne mere lab me client ko kaun sa IP dekha?`, a:`**203.0.113.1 (NAT router ka WAN address).**`},
    {q:`Dono clients ka same source port hone par?`, a:`**Ek ka port badal gaya (28820): PAT.**`}],
  recap:`Reception analogy, kyun, mera lab, bina NAT, NAT ke baad, server ne kya dekha, client, PAT, conntrack, seekh, limit, nahi chalaya, galtiyan.`,
  can:[`NAT aur PAT ka fark bata sakte ho.`, `NAT table kyun chahiye samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
