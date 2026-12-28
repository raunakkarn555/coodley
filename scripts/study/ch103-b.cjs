// Stage 7.2 · Chapter c7-2-5 Network Security & Troubleshooting · topics 5-9
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 + dnspython, nginx 1.24, OpenSSH, iptables, tc tbf, ip netns labs, curl 8.5.0): nginx load balancer 3 backends ke saath (B1, B2 10 ms, B3 100 ms) round robin vs least_conn, L7 path routing, failover, sab backend band par 502; broken-setup debug lab (toy DNS server wrong IP, app sirf 127.0.0.1 par, firewall DROP; har fault ke baad diagnose aur fix, curl timings aur exit codes); "slow for some users" ke 4 namespaces/conditions (slow link 5 Mbit tbf, 5% loss, slow DNS 1.5 s, SYN ek baar gira); OpenSSH -L/-R/-D tunnel. Ye sab mere apne alag namespaces/127.0.0.1 par. Is VM me tcpdump, traceroute, nmap, mtr, nslookup, dig nahi hain (which se nahi mile); mera apna Python AF_PACKET capture aur ping/traceroute pichhle chapters me banaye the; netstat maine check nahi kiya. Mere bug/mixed: user B (5% loss) me chhoti request par koi asar nahi dikha (3 runs, ek packet ki request); user D ka SYN-drop niyam deterministic (har doosra SYN) tha isliye 4 me se 4 baar 1 s deri aayi, ye random nahi; load test me concurrency 20 aur synthetic delays (10/10/100 ms) hain, asli traffic nahi. Maine active health checks, L4 stream mode, Cloudflare Tunnel (account/internet chahiye), asli judge nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'columns', title:'Load balancing basics — L4 vs L7, round robin, least connections',
  hook:`Load balancer kai servers me traffic baantta. **Mera nginx test (3 backends: B1, B2 10 ms, B3 100 ms; 300 requests, 20 ek saath): round robin: 100/100/100 baat, total 0.70 s, p99 104 ms; least_conn: 139/140/21, total 0.35 s.** Matlab round robin ne dheeme backend ko barabar kaam diya, least_conn ne kam diya. Ek backend marne par nginx dusre ko bhejta gaya; sab marne par 502.`,
  points:[
    `**Analogy:** bank me line: sab counter par barabar (round robin) vs jis counter par kam bheed wahan bhejna (least connections).`,
    `**Round robin (asli):** B1 100, B2 100, B3-slow 100: total 0.70 s, p50 12 ms, p99 104 ms.`,
    `**Least connections (asli):** B1 139, B2 140, B3-slow 21: total 0.35 s, p50 12 ms, p99 110 ms.`,
    `**Seekh:** backends barabar tez nahi hon to round robin dheeme ko bhi barabar deta; least_conn dheeme se bachta.`,
    `**L7 (asli):** nginx http me path dekhkar: /one/hello sidhe B1 ko gaya: "B1 /hello".`,
    `**L4 (theory):** sirf IP/port dekhta, andar ka HTTP nahi; tez, par path/cookie par fark nahi kar sakta. Mere nginx me stream module hai par maine L4 chalaya nahi.`,
    `**Failover (asli):** B2 band kiya: baaki 60 requests B1 aur B3 me 30-30, koi error nahi.`,
    `**Do backend band (asli):** sirf B1 bacha: 60 requests, sab B1, p50 12 ms.`,
    `**Sab band (asli):** nginx ne 502 Bad Gateway diya.`,
    `**Health check (theory):** nginx ka free version max_fails se passive check karta (jaisa maine configure kiya); active health checks maine nahi chalaye.`,
    `**Mera test seema:** synthetic delays (10/10/100 ms), 20 concurrency, ek hi machine: asli traffic nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **Round robin ko hamesha behtar maanna.** (2) **L4 aur L7 ko ek maanna.** (3) **Health check bhoolna (marte backend ko bhejna).** (4) **Load balancer ko khud single point of failure na maanna.**`],
  code:{demo:false, src:`# My nginx upstream, 3 python backends (B1 10 ms, B2 10 ms, B3 100 ms), 300 requests, 20 concurrent
round robin : {'B1': 100, 'B2': 100, 'B3-slow': 100}  total 0.70 s  p50 12 ms p99 104 ms
least_conn  : {'B1': 139, 'B2': 140, 'B3-slow': 21}   total 0.35 s  p50 12 ms p99 110 ms
L7 /one/hello -> "B1 /hello" ; B2 killed -> B1 30 + B3 30 ; B2+B3 killed -> B1 60 ; all killed -> 502`, note:NOTE},
  mistakes:[
    `**Round robin ko hamesha behtar maanna.** Mere test me least_conn aadhe time me khatam hua.`,
    `**Health check bhoolna.** Marta backend requests kha jata.`],
  quiz:[
    {q:`Mere test me least_conn ne round robin se kya behtar kiya?`, a:`**Total 0.35 s vs 0.70 s: dheeme B3 ko sirf 21 requests mile.**`},
    {q:`L7 balancer kya kar sakta jo L4 nahi?`, a:`**URL path/header dekhkar routing (mera /one/ -> B1).**`}],
  recap:`Bank line analogy, round robin, least conn, seekh, L7, L4, failover, do band, sab band, health check, seema, galtiyan.`,
  can:[`Round robin aur least connections compare kar sakte ho.`, `L4 aur L7 ka fark bata sakte ho.`]},

{ i:6, icon:'tool', title:'Troubleshooting toolkit — ping, traceroute, netstat/ss, nslookup, curl, tcpdump',
  hook:`Network ki dikkat me tools ek-ek sawal ka jawab dete. **Is VM me mile: ss, ip, iptables, nft, nc, wget, curl, openssl. Nahi mile: tcpdump, traceroute, nmap, mtr, nslookup, dig. Maine unki jagah apna Python capture/ping/traceroute (pichhle chapters) aur dnspython use kiya. Mere debug lab me: ss ne dikhaya port kis address par sun raha, ip neigh ne FAILED neighbour, iptables -L -v ne DROP counter, curl -w ne dns/connect/ttfb ka time.**`,
  points:[
    `**Analogy:** doctor ke instruments: har ek alag sawal.`,
    `**ss (asli):** ss -ltn: LISTEN 0.0.0.0:8080 vs 127.0.0.1:8080: pata chala app bahar se kyun nahi dikh raha.`,
    `**ip neigh (asli):** 10.7.0.99 dev vc FAILED: wo IP LAN me hai hi nahi (galat DNS ka sanket).`,
    `**curl -w (asli):** dns, connect, ttfb, total aur exit code alag: exit 7 (connect fail), exit 28 (timeout).`,
    `**iptables -L -v -n (asli):** DROP rule par pkts 4, 240 bytes: firewall ne roka.`,
    `**DNS jaanch (asli):** dnspython se resolver se poochha: app.lab -> 10.7.0.99 (galat); dig/nslookup nahi the.`,
    `**ping/traceroute (pichhle chapters):** mere apne Python raw-socket tools: ICMP echo, TTL hops.`,
    `**Capture (pichhle chapters):** tcpdump nahi, mera AF_PACKET script: SYN, SYN-ACK, RST dekh sakte.`,
    `**Kram:** DNS -> routing/ARP -> port/firewall -> app -> TLS: neeche se upar ya andaze se.`,
    `**Signals (asli):** timeout = packet gira (firewall/galat IP); refused = pahunch gaya par koi sun nahi raha.`,
    `**Nahi chalaya:** tcpdump/Wireshark, mtr, nmap, netstat (check nahi kiya). **Verify karo.**`,
    `**Galtiyan:** (1) **Seedha app ko dosh dena (pehle DNS/port dekho).** (2) **Ek tool se nishkarsh.** (3) **Timeout aur refused ko ek maanna.** (4) **Lab ke tool ko production par bina soche chalana.**`],
  code:{demo:false, src:`# Tools I actually used in the debug lab
ss -ltn 'sport = :8080'   -> LISTEN 127.0.0.1:8080  (bound locally only)
ip neigh                  -> 10.7.0.99 dev vc FAILED
curl -w ...               -> exit=7 (connect fail) / exit=28 (timeout); dns=, connect=, total=
iptables -L INPUT -v -n   -> DROP tcp dpt:8080   pkts 4 bytes 240
dnspython query           -> app.lab -> ['10.7.0.99']
# not available here: tcpdump, traceroute, nmap, mtr, nslookup, dig`, note:NOTE},
  mistakes:[
    `**Seedha app ko dosh dena.** Pehle DNS, routing, port, firewall dekho.`,
    `**Timeout aur refused ko ek maanna.** Dono ka karan alag.`],
  quiz:[
    {q:`ip neigh me FAILED ka matlab?`, a:`**Wo IP LAN me jawab nahi de raha (mere test me galat DNS wala 10.7.0.99).**`},
    {q:`Mere VM me kaun se bade tools nahi the?`, a:`**tcpdump, traceroute, nmap, mtr, nslookup, dig.**`}],
  recap:`Doctor analogy, ss, ip neigh, curl -w, iptables, DNS, ping/traceroute, capture, kram, signals, nahi chalaya, galtiyan.`,
  can:[`Har tool ka kaam bata sakte ho.`, `Timeout aur refused me fark kar sakte ho.`]},

{ i:7, icon:'check', title:'Practice: debug a broken setup — DNS wrong, port closed, firewall blocking — and fix it',
  hook:`Ye practice maine apne lab me asli chalayi (judge nahi). **Teen fault, har ek par diagnose aur fix. A) DNS galat IP (10.7.0.99): curl 3.075 s baad exit 7; ip neigh me FAILED; sahi IP par fix: 200 OK 2.5 ms. B) App sirf 127.0.0.1 par: curl turant exit 7 (refused); ss me LISTEN 127.0.0.1:8080; 0.0.0.0 par rebind: 200. C) Firewall DROP: curl 4.002 s baad exit 28 (timeout); ss me LISTEN theek, iptables me DROP counter 4; rule hata: 200.**`,
  points:[
    `**Analogy:** gaadi nahi chal rahi: petrol, battery, tyre ek-ek jaanchna.`,
    `**Setup (asli):** client 10.7.0.1, server 10.7.0.2: toy DNS server, app app.lab:8080.`,
    `**Fault A, lakshan (asli):** DNS ne app.lab -> 10.7.0.99 diya: curl: dns 0.005 s, connect nahi, total 3.075 s, exit 7.`,
    `**Fault A, diagnose (asli):** dnspython ne galat IP dikhayi; ip neigh: 10.7.0.99 FAILED jabki 10.7.0.2 REACHABLE; seedha IP 10.7.0.2 par app chala.`,
    `**Fault A, fix (asli):** DNS answer sahi: curl http=200 remote 10.7.0.2, total 0.0025 s.`,
    `**Fault B, lakshan (asli):** curl turant exit 7, total 0.0015 s (refused).`,
    `**Fault B, diagnose (asli):** server par ss: LISTEN 127.0.0.1:8080: sirf localhost par sun raha.`,
    `**Fault B, fix (asli):** 0.0.0.0 par rebind: 200 OK, 0.004 s.`,
    `**Fault C, lakshan (asli):** curl 4.002 s baad exit 28 (timeout).`,
    `**Fault C, diagnose (asli):** ss: LISTEN 0.0.0.0:8080 theek; iptables: DROP tcp dpt:8080 pkts 4, 240 B.`,
    `**Fault C, fix (asli):** rule delete: 200 OK, 0.0026 s; ant me "hello from app on 0.0.0.0".`,
    `**Seekh:** lakshan (kitni der me, kaun sa exit code) hi nidaan batata: dheere = timeout, turant = refused.`,
    `**Galtiyan:** (1) **Teeno faults ko "server down" bolna.** (2) **Fix ke baad dobara test na karna.** (3) **App ko 127.0.0.1 par bind chhodna.** (4) **DNS cache/TTL bhoolna.**`],
  code:{demo:false, src:`# My lab (curl exit codes)
A DNS wrong IP 10.7.0.99 : curl exit 7 after 3.075 s ; ip neigh: 10.7.0.99 FAILED ; fix DNS -> 200 in 0.0025 s
B app on 127.0.0.1 only   : curl exit 7 after 0.0015 s (refused) ; ss: LISTEN 127.0.0.1:8080 ; rebind 0.0.0.0 -> 200
C firewall DROP dpt:8080  : curl exit 28 after 4.002 s ; ss LISTEN ok ; iptables DROP pkts 4 ; delete rule -> 200
# real judge NOT run`, note:NOTE},
  mistakes:[
    `**Sab faults ko ek jaisa "down" bolna.** Timing aur exit code alag batate.`,
    `**Fix ke baad dobara test na karna.** Har baar curl chalao.`],
  quiz:[
    {q:`Turant exit 7 kis fault ka sanket?`, a:`**Port band ya app sirf localhost par (refused): mera fault B.**`},
    {q:`Exit 28 (timeout) kis ka?`, a:`**Packet gira: firewall DROP (mera fault C) ya galat IP.**`}],
  recap:`Gaadi analogy, setup, fault A lakshan/diagnose/fix, fault B, fault C, seekh, galtiyan.`,
  can:[`Teen aam network faults pehchan sakte ho.`, `Tools se ek-ek karke nidaan kar sakte ho.`]},

{ i:8, icon:'link', title:'Practice: expose a local app via SSH tunnel or Cloudflare Tunnel',
  hook:`Ye practice maine **SSH tunnel se** chalayi (asli OpenSSH, apna sshd 127.0.0.1:2222); **Cloudflare Tunnel maine nahi chalaya** (account aur internet chahiye, wo is sandbox me nahi). **Mera app sirf 127.0.0.1:9100 par tha. -L se 127.0.0.1:18081 par curl ne app ka jawab paya; -R se server ke 19090 par app ka /state mila; -D SOCKS5 se curl ne app ka /who diya. Forwarding band karne par curl exit 56.**`,
  points:[
    `**Analogy:** ghar ka local STD booth: bahar se seedha nahi, par ek surakshit taar se jod diya.`,
    `**Mera app (asli):** sirf 127.0.0.1:9100 par (ss: LISTEN 127.0.0.1:9100).`,
    `**-L local forward (asli):** ssh -L 127.0.0.1:18081:127.0.0.1:9100: curl localhost:18081/who ne app ka jawab diya (Host=127.0.0.1:18081).`,
    `**Capture (asli):** forward ke dauran ssh port 2222 par "new visitor" text wale packets 0; app port 9100 par 4 (mera pichhla page).`,
    `**-R remote forward (asli):** ssh -R 127.0.0.1:19090:127.0.0.1:9100: sshd side 19090 par app ka /state: {"counter": 0, "value": null, "posts": 0}.`,
    `**Ye "expose" jaisa:** -R se app ek doosre server ke port se dikhta; bahar ke logon ko dikhane ke liye us server par port bahar khula (aur GatewayPorts) chahiye: maine sirf loopback par test kiya, GatewayPorts nahi badla.`,
    `**-D dynamic (asli):** ssh -D 127.0.0.1:11080; curl --socks5-hostname 127.0.0.1:11080 http://127.0.0.1:9100/who ne jawab diya.`,
    `**Forwarding band (asli):** server par AllowTcpForwarding no: forward bana par curl exit 56.`,
    `**Cloudflare Tunnel (theory, nahi chalaya):** app ke paas ka agent Cloudflare tak bahar ka connection kholta; account aur internet chahiye.`,
    `**Suraksha (theory):** exposed app par authentication; tunnel sirf raasta hai.`,
    `**Mera seema:** sab kuch ek hi machine par (127.0.0.1): asli do alag machines nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **-L aur -R ki disha ulti karna.** (2) **Tunnel ko authentication maanna.** (3) **App ko 0.0.0.0 par khol dena (jab tunnel kaafi tha).** (4) **Cloudflare Tunnel ka output mera maanna (maine nahi chalaya).**`],
  code:{demo:false, src:`# Real OpenSSH to my own sshd (127.0.0.1:2222); app only on 127.0.0.1:9100
ssh -f -N -L 127.0.0.1:18081:127.0.0.1:9100 labuser@127.0.0.1 ; curl http://127.0.0.1:18081/who -> X-Forwarded-For=None ... Host=127.0.0.1:18081
ssh -f -N -R 127.0.0.1:19090:127.0.0.1:9100 ... ; curl http://127.0.0.1:19090/state -> {"counter": 0, "value": null, "posts": 0}
ssh -f -N -D 127.0.0.1:11080 ... ; curl --socks5-hostname 127.0.0.1:11080 http://127.0.0.1:9100/who -> ok
AllowTcpForwarding no -> curl exit 56 ; Cloudflare Tunnel: NOT run`, note:NOTE},
  mistakes:[
    `**Tunnel ko authentication maanna.** App par login phir bhi chahiye.`,
    `**-L aur -R ki disha ulti karna.** -L apne taraf port kholta, -R server ke taraf.`],
  quiz:[
    {q:`-L aur -R me fark?`, a:`**-L apni machine par port kholta (server ke andar ke app tak); -R server par port kholta (apni machine ke app tak).**`},
    {q:`Maine Cloudflare Tunnel chalaya?`, a:`**Nahi: account aur internet chahiye; sirf SSH tunnel chalaya.**`}],
  recap:`STD booth analogy, mera app, -L, capture, -R, expose, -D, forwarding band, Cloudflare, suraksha, seema, galtiyan.`,
  can:[`SSH tunnel se local app tak pahunch sakte ho.`, `-L, -R, -D ka fark bata sakte ho.`]},

{ i:9, icon:'help', title:'Interview: A website is slow for some users only — how do you investigate?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab ka dhancha: pehle "kaun, kahan, kab" alag karo, phir load ke chaar hisse (dns, connect, ttfb, download) alag naapo. Mere lab ke 4 users: A (slow link 5 Mbit): chhota page 0.0025 s par 2 MB ki file 3.514 s (baseline 0.006 s); C (slow DNS): dns 1.502 s, baaki sab theek; D (SYN ek baar gira): connect 1.01-1.03 s, 4 me se 4 baar; B (5% loss): chhoti request par koi asar nahi dikha.**`,
  points:[
    `**Analogy:** dukaan kuch graahakon ke liye dheemi: kisi ko line, kisi ko raasta, kisi ko counter.`,
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha; numbers mere nakli lab ke.`,
    `**Step 1: segment:** kin users par? (desh/ISP, device, browser, naya ya purana user, time); kya sab pages ya ek?`,
    `**Step 2: timing todo (curl -w):** dns, connect, ttfb, total alag.`,
    `**User A (asli lab, 5 Mbit link):** /small total 0.0025 s; /big (2 MB) 3.514 s (baseline 0.006 s): bandwidth ka sanket: chhota theek, bada dheema.`,
    `**User C (asli lab, DNS 1.5 s):** dns 1.502 s, connect/ttfb ke baad ka samay normal: DNS resolver ka sanket.`,
    `**User D (asli lab, SYN drop):** connect 1.017, 1.033, 1.015, 1.013 s: pehla SYN gira, 1 s baad retransmit. Meri rule deterministic (har doosra SYN) thi, isliye 4/4.`,
    `**User B (asli lab, 5% loss):** /small 3 runs: 3.6, 2.4, 2.8 ms: koi asar nahi dikha (ek-packet ki request ko loss kam lagta); mixed result.`,
    `**Step 3: server side:** kya kuch backends dheeme (mera load balancer test: B3-slow 100 ms), cache MISS, CDN ka door ka node?`,
    `**Step 4: ek-ek karke hypothesis:** DNS, rasta/packet loss, TLS, server, client (device/network).`,
    `**Seema:** nakli lab, ek hi machine par; asli users, RUM data aur CDN logs mere paas nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **Seedha server ko dosh dena.** (2) **Sab users ko ek jaisa maanna.** (3) **Total time dekhna, hisse nahi.** (4) **Ek hi baar naap kar nishkarsh.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka): segment users -> split timing (dns/connect/ttfb/download) -> check server/CDN -> hypothesis one by one
// My lab, curl -w:  baseline /small 0.0049 s, /big 0.0061 s
A slow link (tbf 5 Mbit): /small 0.0025 s, /big 3.514 s ; C slow DNS: dns=1.502 s ; D SYN dropped: connect 1.013-1.033 s (4 of 4, deterministic rule)
B 5% loss: /small 3.6 / 2.4 / 2.8 ms (no visible effect in 3 runs)`, note:NOTE},
  mistakes:[
    `**Sirf total time dekhna.** Hisse alag naapo: dns, connect, ttfb, download.`,
    `**Seedha server ko dosh dena.** Pehle dekho kin users ko dikkat.`],
  quiz:[
    {q:`Chhota page theek par bada file dheemi: kiska sanket?`, a:`**Bandwidth/slow link (mere user A: 0.0025 s vs 3.514 s).**`},
    {q:`Sirf dns time bada (1.5 s) to?`, a:`**DNS resolver ki dikkat (mere user C).**`}],
  recap:`Dukaan analogy, mera tareeka, segment, timing, user A, C, D, B, server side, hypothesis, seema, galtiyan.`,
  can:[`Slow-for-some-users ki jaanch ka dhancha bata sakte ho.`, `Timing se karan pehchan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
