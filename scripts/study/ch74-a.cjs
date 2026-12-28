// Stage 5.1 · Chapter c5-1-1 Core System Design Concepts · topics 0-2
const NOTE = 'Ye system design ka page hai; numbers is sandbox me asli run ya mere banaye simulation se aaye hain (simulation mera chhota model hai, asli load balancer ya cloud nahi). Sandbox 2-core virtual machine hai, isliye asli hardware par ms alag aayenge. Cloud provider ke daam/limits aur L4/L7 ke asli product-wise farak "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'trend', title:'Scalability — vertical (bigger machine) vs horizontal (more machines)',
  hook:`**Scalability** matlab load badhne par system ka kaam karte rehna. Do raaste: **vertical (ek hi machine bada karo: zyada CPU/RAM)** ya **horizontal (zyada machines lagao).** Jaise **ek bada truck kharidna ya kai chhote truck lagana.** Asli (mera sandbox, 2 core): **bina serial hisse ke kaam par 2 thread ka speedup 1.94x**; **30% serial hisse par sirf 1.53x**; aur **ek server 90% busy ho to latency 97.2 ms vs 50% par 19.9 ms** (simulation).`,
  points:[
    `**Vertical scaling (scale up):** **ek hi machine me zyada CPU, RAM, disk.** Aasan: code nahi badalta. Seema: ek machine ki chhat, aur wo ek hi jagah (single point of failure).`,
    `**Horizontal scaling (scale out):** **machines ki sankhya badhao, load baanto.** Seema kam, par code ko badalna padta (state, data baantna).`,
    `**Truck ka udaharan:** **vertical = ek bada truck (par ek khrab hua to sab ruk gaya); horizontal = kai chhote truck (ek khrab hua to baaki chalte).**`,
    `**Asli (Amdahl, 2 core):** **bina serial hisse (0%) ke 2 thread ne 1 thread se 1.94x tez (636 ms se 328 ms).** Aadarsh 2.00x se thoda kam.`,
    `**Serial hisse ka asar (asli):** **10% serial par 1.73x (Amdahl ka hisaab 1.82x); 30% serial par 1.53x (hisaab 1.54x).** Jitna kaam saath nahi ho sakta, utna faayda kam.`,
    `**Seekh:** **machines badhane se tabhi tez jab kaam baant sake.** Shared lock, ek hi database, ek hi queue serial hisse hain.`,
    `**Utilisation aur latency (simulation):** **10 ms ke service wale ek server par 50% busy hone par jawab ka mean 19.9 ms; 70% par 33.2 ms; 80% par 50.6 ms; 90% par 97.2 ms.**`,
    `**Ye mera simulation:** **M/M/1 queue, 4 lakh requests; 95% aur 99% par simulation (189.0, 616.1 ms) theory (200, 1000 ms) se kam aaya, kyunki bahut busy queue me converge dheere hota.** Seekh wahi: 80-90% ke baad latency tezi se badhti.`,
    `**Isliye headroom:** **70-80% se upar utilisation par tikna khatarnak; scale out pehle.** Ye meri salah, koi kanoon nahi; apne load test se tay karo.`,
    `**Kab kaunsa:** **chhote system ya database ke liye pehle vertical (aasan); jab ek machine kam pade ya failure sehna ho to horizontal.** Aksar dono mile-jule.`,
    `**Galtiyan:** (1) **"Machine badhao" kehna, serial hisse ke bina.** (2) **100% utilisation ko theek maan lena.** (3) **Vertical ke single point of failure ko bhool jana.** (4) **Horizontal ke liye state par dhyan na dena.** (5) **Simulation ko asli production maan lena.** (6) **Bina load test ke "ye 10 guna scale karega" kehna.**`
  ],
  code:{demo:false, src:`// Asli: g++ 13.3 -O2, 2-core sandbox. Amdahl speedup (1 thread vs 2 threads):
// serial 0%  : 636 ms -> 328 ms = 1.94x (Amdahl 2.00x)
// serial 10% : 641 ms -> 371 ms = 1.73x (Amdahl 1.82x)
// serial 30% : 637 ms -> 417 ms = 1.53x (Amdahl 1.54x)
// M/M/1 simulation (service mean 10 ms): mean response 19.9 ms @50% busy, 50.6 @80%, 97.2 @90%
// Amdahl: speedup = 1 / (serial + (1 - serial) / cores)`, note:NOTE},
  mistakes:[
    `**Sirf "zyada machines" kehna, serial hisse ke bina.** 30% serial par 2 core se sirf 1.53x mila.`,
    `**90-100% utilisation par chalana.** Simulation me 90% par latency 97.2 ms (50% par 19.9 ms).`],
  quiz:[
    {q:`Vertical aur horizontal ka farak?`, a:`**Vertical: ek machine bada; horizontal: zyada machines.**`},
    {q:`Serial hissa kyun mehnga?`, a:`**Wo saath nahi chal sakta; Amdahl ke hisaab se speedup kam.**`}],
  recap:`Vertical, horizontal, truck, Amdahl, serial hissa, seekh, utilisation, simulation, headroom, kab kaunsa, galtiyan.`,
  can:[`Vertical aur horizontal ka fark bata sakte ho.`, `Serial hisse ka asar samjha sakte ho.`]},

{ i:1, icon:'swap', title:'Load balancers — L4 (transport) vs L7 (application), algorithms (round-robin, least connections, IP hash, weighted)',
  hook:`**Load balancer:** aane wali requests ko kai servers me baantne wala. **L4** TCP/UDP ke level par (IP aur port dekhta), **L7** HTTP ke level par (URL, header, cookie dekhta). Algorithms: **round-robin, least connections, IP hash, weighted.** Mera simulation (10 servers, 75% load, lambi-poonchh wale request time): **round-robin mean 34.6 ms, p99 231.1; random 49.7, 291.6; least connections 12.7, 78.4.** Alag speed ke servers par **round-robin bigad gaya (mean 5407.5 ms), weighted 23.1 ms, least connections 8.9 ms.**`,
  points:[
    `**L4 load balancer:** **sirf IP aur port dekhkar connection aage bhejta; request ke andar nahi jhankta.** Tez aur sasta; URL ya cookie par faisla nahi.`,
    `**L7 load balancer:** **HTTP request padhta (URL, header, cookie); isse "/api" ek group ko, "/images" doosre ko bhej sakta.** Zyada kaam, zyada flexible.`,
    `**Ye farak theory hai; kaun sa product kya kare, "verify karo".** Maine asli L4/L7 balancer nahi chalaya.`,
    `**Round-robin:** **baari-baari se.** Simple; har request ek jaisi aur servers ek jaise ho tabhi theek.`,
    `**Least connections:** **jis server par abhi sabse kam chalte requests.** Lambi-poonchh wale kaam me achha.`,
    `**IP hash:** **client ke IP se server tay; ek client hamesha wahi server.** Sticky jaisa asar; par ek bhaari client ek server ko dab sakta.`,
    `**Weighted:** **taaqatwar server ko zyada hissa.** Alag-alag size ke servers ke liye.`,
    `**Simulation (10 servers, 75% load, lognormal request time):** **round-robin mean 34.6 / p99 231.1 ms; random 49.7 / 291.6; least connections 12.7 / 78.4; IP hash (barabar clients) 63.0 / 383.3.**`,
    `**IP hash ka khatra (simulation):** **popular clients (zipf) ke saath ek server 2.31 guna load par; mean 39,115 ms (overload).** Mera model chhota hai, par ishara saaf.`,
    `**Alag speed (5 server 1x, 5 server 2x) (simulation):** **round-robin mean 5407.5 ms (dheere server dooba), weighted 23.1 ms (p99 148.1), least connections 8.9 ms (p99 55.8).**`,
    `**Hash aur server badalna (asli hisaab):** **N se N+1 par mod-N hash me 80.1% (4 se 5), 91.0% (10 se 11), 98.0% (50 se 51) keys hile; consistent hashing (100 vnodes) me 20.4%, 8.9%, 1.9%.**`,
    `**Galtiyan:** (1) **Round-robin alag speed ke servers par.** (2) **IP hash bhaari clients ke saath.** (3) **Health check na lagana (mara hua server ko bhi bhejna).** (4) **Load balancer ko hi single point of failure chhodna.** (5) **Simulation ko asli product ka natija batana.** (6) **L4/L7 ke asli product-wise farak ko bina verify kiye dohrana.**`
  ],
  code:{demo:false, src:`// Mera simulation (Python, 10 servers, 75% load, lognormal service sigma 1, 200000 requests); asli LB nahi chalaya
// equal servers  : round-robin 34.6/231.1 ms | random 49.7/291.6 | least-conn 12.7/78.4 | ip-hash 63.0/383.3   (mean/p99)
// ip-hash + zipf clients : max load 2.31x avg, mean 39,115 ms (overloaded)
// mixed speeds   : round-robin 5407.5 ms | weighted 23.1/148.1 | least-conn 8.9/55.8
// server added   : mod-N moved 80.1% / 91.0% / 98.0% (N=4/10/50) ; consistent hashing (100 vnodes) 20.4% / 8.9% / 1.9%
server = hash(client_ip) % N        // IP hash`, note:NOTE},
  mistakes:[
    `**Round-robin alag speed ke servers par.** Mere simulation me mean 5407.5 ms, weighted me 23.1 ms.`,
    `**IP hash par bhaari clients ke saath bharosa.** Ek server 2.31 guna load par.`],
  quiz:[
    {q:`L4 aur L7 ka farak?`, a:`**L4 IP/port dekhta; L7 HTTP (URL, header, cookie) dekhta.**`},
    {q:`Lambi-poonchh wale requests ke liye kaunsa?`, a:`**Least connections (mere simulation me).**`}],
  recap:`L4, L7, verify, round-robin, least, IP hash, weighted, simulation, hash ka khatra, alag speed, hash badalna, galtiyan.`,
  can:[`L4 aur L7 ka farak bata sakte ho.`, `Algorithm ka chunav sochkar kar sakte ho.`]},

{ i:2, icon:'users', title:'Horizontal scaling — stateless servers, sticky sessions problem, how to solve',
  hook:`Horizontal scaling tabhi aasan jab **server stateless ho: request ke beech ki jankari (login, cart) server ki apni yaad me na ho.** Warna **sticky session (ek user hamesha ek hi server)** lagana padta, jiske nuksaan hain. Mera simulation (10 servers, 20,000 users): **server 0 gira to 9.6% users ka session gaya**; **zipf traffic par sticky se ek server 1.94 guna load par, ek 0.68 par.** Hal: **shared session store, ya signed token.**`,
  points:[
    `**Stateless server:** **server apne paas user ki jankari nahi rakhta; har request me sab zaroori jankari aati (ya bahar ke store se).** Isse koi bhi server koi bhi request sambhal sakta.`,
    `**Stateful ka matlab:** **login session ya cart server ki RAM me.** User doosre server par gaya to "kaun ho aap?".`,
    `**Sticky session:** **load balancer ek user ko hamesha ek hi server par bhejta (cookie ya IP hash se).** Jodna aasan.`,
    `**Sticky ka nuksaan 1 (simulation):** **server 0 ke girne par 9.6% users (10 me se ek server) ka session gaya.**`,
    `**Sticky ka nuksaan 2 (simulation):** **zipf (kuch users bahut active) par server load ka max/avg 1.94, min 0.68.** Barabar baantna toota.`,
    `**Sticky ka nuksaan 3:** **naya server jodne par purane users purane server par hi atke; naya server kam kaam par.** (Ye soch hai; maine alag se nahi napa.)`,
    `**Hal 1: shared session store:** **sessions ek bahari store (jaise Redis) me; koi bhi server padh le.** Store par ek network hop jodta aur store ko bhi sambhalna padta.`,
    `**Hal 2: signed token (jaise JWT):** **session ki jankari token me, server signature se jaanchta.** Store nahi, par token wapas lena (revoke) mushkil, size bada.`,
    `**Hal 3: session replication:** **servers aapas me sessions copy karte.** Chhote cluster me chalta, bade me mehnga. Meri soch.`,
    `**Baaki state:** **file upload, cache, background kaam bhi bahar rakho (object store, shared cache, queue).**`,
    `**Galtiyan:** (1) **Session ko server ki RAM me rakhkar scale karna.** (2) **Sticky ko hi hal maan lena.** (3) **Token me secret jankari rakhna.** (4) **Shared store ko single point of failure chhodna.** (5) **Local disk par upload rakhna.** (6) **Simulation ko asli traffic maan lena.**`
  ],
  code:{demo:false, src:`// Mera simulation (Python): 10 servers, 20,000 users, sticky = user -> fixed server
// server 0 dies: 9.6% users lose in-memory session ; with shared store 0%
// zipf traffic on sticky sessions: max server load 1.94x avg, min 0.68x
// stateless: session = f(request) ya shared store ; koi bhi server koi bhi request
GET /cart  Cookie: sid=abc123   ->  any server: session = redis.get("sess:abc123")`, note:NOTE},
  mistakes:[
    `**Session server ki RAM me rakhkar scale karna.** Server girne par 9.6% users ka session gaya (simulation).`,
    `**Shared store ko single point rakhna.** Store gira to sab server ruk jate.`],
  quiz:[
    {q:`Stateless server kya?`, a:`**Jisme user ki jankari uski RAM me nahi.**`},
    {q:`Sticky session ka ek nuksaan?`, a:`**Server girne par users ka session jaata, load asantulit.**`}],
  recap:`Stateless, stateful, sticky, nuksaan 1, nuksaan 2, nuksaan 3, shared store, token, replication, baaki state, galtiyan.`,
  can:[`Sticky session ka problem samjha sakte ho.`, `Teen hal bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
