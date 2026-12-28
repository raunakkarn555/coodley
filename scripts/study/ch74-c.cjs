// Stage 5.1 · Chapter c5-1-1 Core System Design Concepts · topics 6-9
const NOTE = 'Ye system design ka page hai; numbers is sandbox me asli run ya mere banaye simulation/hisaab se aaye hain. Sandbox 2-core virtual machine hai, isliye cache/disk/network ke numbers asli hardware ya cloud par alag aayenge. Cross-datacenter latency, HDD seek, aur cloud provider ke asli SLA maine nahi napa; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'layers', title:'Consistency models — strong, eventual, causal, monotonic read, read-your-writes',
  hook:`**Consistency model:** replicas wale system me "kaun sa data kab dikhega" ka vaada. **Strong:** hamesha latest. **Eventually:** thodi der me sab barabar. **Read-your-writes:** apna likha turant dikhe. **Monotonic reads:** ek baar naya dekha to purana wapas na dikhe. **Causal:** karan-natija ka kram bana rahe. Mera simulation (3 replicas, lag mean 5 ms): **random replica se padhne par read-your-writes 38.5% tuta, monotonic reads 12.72% tute; ek hi replica se (sticky) monotonic 0%, par read-your-writes 38.4% phir bhi tuta; primary se padhne par dono 0%.**`,
  points:[
    `**Strong consistency:** **write ke baad har read latest dekhe, jaise ek hi copy ho.** Mehnga: replicas ka intezar (pichhle page ka PACELC).`,
    `**Eventual consistency:** **likhne ke baad kuch der tak purana dikh sakta, par aakhir me sab barabar.** Tez aur scalable.`,
    `**Read-your-writes:** **jo maine abhi likha wo mujhe turant dikhe (doosre ko der se chalega).** Jaise profile photo badalte hi apne ko dikhe.`,
    `**Monotonic reads:** **ek baar naya dekha to agli read me purana wapas na aaye.** Jaise comment aaya fir gayab na ho.`,
    `**Causal consistency:** **agar B A ke jawab me hua to A ke bina B na dikhe.** Maine ise simulate nahi kiya; "verify karo".`,
    `**Simulation (random replica har read par):** **read-your-writes 38.5% tuta; monotonic reads 12.72% tute.**`,
    `**Simulation (ek hi replica par chipke raho):** **monotonic reads 0% tute (naya dekhne ke baad usi replica se padhna), par read-your-writes 38.4% tuta (wo replica abhi likha hua nahi laya).**`,
    `**Simulation (primary se padho):** **dono 0%.** Par sab padhne ka bojh ek jagah, aur wo gira to?`,
    `**Seekh:** **alag-alag guarantee alag tarah se milti; sticky replica ek ko theek kare to dusra nahi.** Isiliye "eventually consistent" ke saath ye session guarantees mange jate.`,
    `**Kaise dete:** **apne likhe ke baad kuch der primary se padho; ya version/timestamp ke saath padho aur chhota version mile to dobara.** Meri soch; asli system ke tareeke alag.`,
    `**Galtiyan:** (1) **Eventual ka matlab "kabhi bhi theek" samajhna.** (2) **Sirf sticky replica lagakar read-your-writes maan lena (simulation me 38.4% tuta).** (3) **Strong ko free maan lena.** (4) **Alag-alag guarantee ko ek maan lena.** (5) **Simulation ko asli system ka natija batana.** (6) **Causal ko bina jaanch ke daava.**`
  ],
  code:{demo:false, src:`// Mera toy simulation (Python): 3 replicas, async lag mean 5 ms, client writes then reads twice (t1 < t2)
// read from random replica : read-your-writes violated 38.5% | monotonic reads violated 12.72%
// read from one sticky replica : read-your-writes 38.4% | monotonic reads 0.00%
// read from primary : 0.0% | 0.00%
// causal consistency simulate nahi kiya ("verify karo")`, note:NOTE},
  mistakes:[
    `**Sticky replica se read-your-writes maan lena.** Simulation me wo 38.4% tuta; sirf monotonic reads 0% hue.`,
    `**Eventual ko "kabhi bhi theek" samajhna.** Beech me purana dikh sakta, ye vaada nahi.`],
  quiz:[
    {q:`Read-your-writes kya?`, a:`**Apna likha turant apne ko dikhe.**`},
    {q:`Monotonic reads kya?`, a:`**Naya dekhne ke baad purana wapas na dikhe.**`}],
  recap:`Strong, eventual, read-your-writes, monotonic, causal, random sim, sticky sim, primary sim, seekh, kaise dete, galtiyan.`,
  can:[`Paanch consistency models bata sakte ho.`, `Session guarantees ka farak samjha sakte ho.`]},

{ i:7, icon:'clock', title:'Latency numbers every engineer should know — L1 cache 1ns, RAM 100ns, SSD 100μs, network 1ms, HDD 10ms',
  hook:`Ye mashhoor list ek **andaza dene ka tareeka** hai; asli numbers machine par nirbhar. Maine **is sandbox (2-core virtual machine) par napa:** **cache-chase 16 KB par 1.35 ns/load, 1 MB par 5.54 ns, 8 MB par 108.15 ns, 512 MB par 210.14 ns**; **syscall 84 ns; mutex 3.1 ns; loopback TCP round trip p50 34.2 us (p99 66.7 us)**; **4 KB write + fsync p50 196.0 us (p99 727.2 us)**; **page cache se 4 KB read 0.74 us**; **memcpy 8.88 GB/s.** Cross-datacenter network aur HDD **nahi napa, "verify karo".**`,
  points:[
    `**List ka asli kaam:** **kaun si cheez kitni dheemi, uska andaza (hazaar guna ke farak).** Sahi sankhya se zyada kram (order of magnitude) maayne.`,
    `**CPU cache/RAM (asli, pointer chasing):** **16 KB par 1.35 ns, 128 KB par 3.59, 1 MB par 5.54, 8 MB par 108.15, 64 MB par 176.16, 512 MB par 210.14 ns/load.**`,
    `**Seekh:** **cache me hone par lagbhag 1-6 ns, bahar jate hi 100-200 ns.** Mere virtual machine me 8 MB par hi bahar jaisa dikha (cache shared ya chhota hone ki sambhavna).`,
    `**Syscall aur lock (asli):** **getppid syscall 84 ns; mutex lock+unlock (akela) 3.1 ns.**`,
    `**RAM bandwidth (asli):** **256 MB memcpy 30.2 ms = 8.88 GB/s.**`,
    `**Loopback network (asli):** **ek bayt ka TCP ping-pong: p50 34.2 us, p99 66.7 us, p99.9 152.7 us.** Ye ek hi machine ke andar; asli network, alag machine, aur datacenter ke beech ye nahi.`,
    `**Disk write (asli):** **4 KB likhkar fsync: p50 196.0 us, p99 727.2 us, max 1051.3 us (300 baar).** Page cache se 4 KB read p50 0.74 us.`,
    `**Sequential write (asli):** **256 MB likhkar fsync 332.2 ms = 0.81 GB/s.**`,
    `**Jo nahi napa:** **ek datacenter se doosre tak network (kai ms se sau ms), aur HDD seek (kai ms).** Ye mashhoor list ke hisaab ke hain; apne cloud par napo.`,
    `**Ye numbers system design me kaise:** **RAM > SSD > network > HDD ka kram; ek network call kai lakh CPU instructions ke barabar.** Isliye round trips kam karo, cache lagao.`,
    `**Galtiyan:** (1) **Mashhoor numbers ko exact maan lena.** (2) **Virtual machine ke numbers ko hardware ke numbers maan lena.** (3) **Network ko bhool jana (round trips ginne wala).** (4) **fsync ke daam ko anadekha karna.** (5) **Average dekhna, p99 nahi.** (6) **Nahi napi cheezon (HDD, cross-region) par apni mohar lagana.**`
  ],
  code:{demo:false, src:`// Asli: g++ 13.3 -O2, 2-core virtual machine (sandbox)
// pointer chase ns/load : 16KB 1.35 | 128KB 3.59 | 1MB 5.54 | 8MB 108.15 | 64MB 176.16 | 512MB 210.14
// getppid syscall 84 ns | mutex lock+unlock 3.1 ns | memcpy 256MB 30.2 ms (8.88 GB/s)
// loopback TCP 1-byte RTT : p50 34.2 us, p99 66.7 us, p99.9 152.7 us
// 4KB write+fsync : p50 196.0 us, p99 727.2 us, max 1051.3 us ; 4KB page-cache read p50 0.74 us
// sequential 256MB write+fsync 332.2 ms (0.81 GB/s)  |  cross-datacenter / HDD : nahi napa`, note:NOTE},
  mistakes:[
    `**Mashhoor list ko exact maan lena.** Mere sandbox me RAM-jaise load 108-210 ns aaye; hardware par alag.`,
    `**Sirf average dekhna.** fsync p50 196.0 us par p99 727.2 us.`],
  quiz:[
    {q:`Is list ka kaam?`, a:`**Kaun si cheez kitni dheemi ka kram (order of magnitude) batana.**`},
    {q:`fsync ke numbers me kya dikha?`, a:`**p50 196.0 us, p99 727.2 us; tail alag.**`}],
  recap:`List ka kaam, cache/RAM, seekh, syscall-lock, bandwidth, loopback, disk, sequential, nahi napa, system design me, galtiyan.`,
  can:[`Latency ke kram bata sakte ho.`, `Apni machine par napne ka tareeka jante ho.`]},

{ i:8, icon:'calc', title:'Back-of-envelope estimation — requests/sec, storage, bandwidth calculations',
  hook:`**Back-of-envelope:** kaagaz par jaldi ka andaza: kitne requests/sec, kitni storage, kitni bandwidth. **Dhyaan se maani gayi sankhyaen likho, phir guna-bhaag.** Ek udaharan (meri maani hui sankhyaen): **10 crore DAU, har user 0.5 post aur 50 feed-read roz.** Hisaab: **write QPS ~579 (peak 1736), read QPS ~57,870 (peak 1,73,611), read:write 100:1**; **1 KB/post par 50 GB/din, 5 saal me ~91.2 TB (3 copy me ~273.8 TB)**; **peak par feed egress ~3.47 GB/s (27.8 Gbit/s).**`,
  points:[
    `**Kadam 1:** **sankhyaen maan lo aur likh lo (DAU, har user kitne kaam, har kaam kitna bada).** Interview me ye maanyata bolkar likhna.`,
    `**Kadam 2: QPS:** **din me 86,400 second; QPS = roz ke kaam / 86,400.** Peak ke liye avg ka 2-3 guna (meri maanyata).`,
    `**Mera udaharan (maanyata):** **10 crore DAU, 0.5 post/user/din, 50 feed-read/user/din.**`,
    `**Hisaab (QPS):** **write 579, peak (x3) 1736; read 57,870, peak 1,73,611; read:write 100:1.**`,
    `**Kadam 3: storage:** **roz ke naye data x size x saal.** Maanyata: 1 KB/post (metadata samet).`,
    `**Hisaab (storage):** **50.0 GB/din; 18.2 TB/saal; 5 saal 91.2 TB; 3 copy ke saath 273.8 TB.**`,
    `**Ek asli jaanch:** **140 akshar ke post ke ek record ko JSON me napa: 236 byte.** Isliye 1 KB maanna ghabrahat ke liye theek, par napo.`,
    `**Media:** **10% posts par 500 KB image maanne par 2.50 TB/din, 912.5 TB/saal.** Media hi storage ka bada hissa.`,
    `**Kadam 4: bandwidth:** **peak QPS x response size.** 20 KB/feed maanne par ~3.47 GB/s = 27.8 Gbit/s.`,
    `**Servers:** **peak QPS / ek server ki capacity (maanyata 2000 QPS) = 87; 30% headroom ke saath ~124.**`,
    `**Galtiyan:** (1) **Maanyata bina likhe sankhya dena.** (2) **Peak aur average ko milana.** (3) **Replication ko bhool jana (3 guna).** (4) **Media ko na jodna.** (5) **Asli capacity napi nahi, maanyata ko sach batana.** (6) **Bahut sahi dikhne ke chakkar me ginti me atakna.**`
  ],
  code:{demo:false, src:`# Hisaab (Python); maanyata: 100M DAU, 0.5 post/user/day, 50 feed reads/user/day, peak = 3 x avg
# write QPS 579 (peak 1736) ; read QPS 57,870 (peak 173,611) ; read:write = 100:1
# 1 KB/post -> 50.0 GB/day, 18.2 TB/year, 91.2 TB/5y (x3 replicas 273.8 TB)
# measured: JSON for one 140-char post record = 236 bytes
# media 10% x 500 KB -> 2.50 TB/day ; peak egress at 20 KB/read = 3.47 GB/s (27.8 Gbit/s)
# servers at 2000 QPS each: 87 at peak (124 with 30% headroom)`, note:NOTE},
  mistakes:[
    `**Maanyata likhe bina sankhya dena.** Interviewer ko pata nahi chalta kahan se aayi.`,
    `**Replication aur media bhool jana.** 91.2 TB, 3 copy me 273.8 TB; media alag 912.5 TB/saal.`],
  quiz:[
    {q:`QPS kaise?`, a:`**Roz ke kaam / 86,400 (peak ke liye 2-3 guna).**`},
    {q:`Sabse pehle kya karte?`, a:`**Maanyata likhte (DAU, kaam, size).**`}],
  recap:`Kadam 1, QPS, udaharan, QPS hisaab, storage, storage hisaab, asli jaanch, media, bandwidth, servers, galtiyan.`,
  can:[`Ek system ka QPS aur storage ka andaza laga sakte ho.`, `Maanyata aur napi hui cheez ka farak rakhte ho.`]},

{ i:9, icon:'activity', title:'SLA/SLO — uptime percentages — 99.9% = 8.7 hours downtime/year, 99.99% = 52 minutes',
  hook:`**SLI** napi hui cheez (jaise success %), **SLO** hamara lakshya, **SLA** grahak se kiya vaada (toote to jurmana/credit). **Uptime % ko downtime me badlo:** 365 din ke saal par **99.9% = 8.76 ghante/saal (43.2 min/30-din mahina); 99.99% = 52.6 min/saal; 99.999% = 5.3 min/saal.** Mehnat ka hisaab: **3 services series me, har ek 99.9% to kul 99.7003% (26.25 ghante/saal)**; **2 replicas parallel, har ek 99% to 99.99%** (Monte Carlo: 99.9897%).`,
  points:[
    `**SLI/SLO/SLA:** **SLI = napi hui cheez (success %, latency); SLO = lakshya (99.9%); SLA = grahak se vaada, toota to credit/jurmana.**`,
    `**Downtime ka hisaab (365 din):** **99% = 87.60 ghante/saal; 99.5% = 43.80; 99.9% = 8.76 ghante; 99.95% = 4.38; 99.99% = 52.6 min; 99.999% = 5.3 min.**`,
    `**Mahine par (30 din):** **99.9% = 43.2 min; 99.99% = 4.3 min.** Hafte par 99.9% = 10.08 min, din par 86.4 second.`,
    `**Syllabus ki line ka sudhaar:** **"99.9% = 8.7 ghante" pura 8.76 ghante hai (365 din ke saal par).**`,
    `**Error budget:** **SLO 99.9% to 0.1% gunjaish; jab tak budget bacha, naye feature/risk; khatam to sthirta par dhyan.** Ye meri soch.`,
    `**Series (ek ke baad ek, sab chalna zaroori):** **availability guna hoti: 3 x 99.9% = 99.7003% (26.25 ghante/saal); 5 x 99.9% = 99.5010% (43.71 ghante).**`,
    `**Monte Carlo (series):** **20 lakh trials me 3 x 99.9% = 99.69845%, hisaab (99.7003%) ke paas.**`,
    `**Parallel (replica, ek bhi chale):** **1 - (1 - a)^n: 2 replicas x 99% = 99.99%; 3 replicas x 99% = 99.9999%.** Monte Carlo (2 x 99%): 99.9897%.`,
    `**Shart:** **replicas ke fail hone ke swatantra hone ki maanyata.** Ek hi karan se sab gire (jaise ek hi power ya deploy) to formula ghalat.`,
    `**Dependency ka asar:** **service 99.99%, par uska database 99.9% series me to kul ~99.89%.** Apne se kam wale par tik nahi sakte.`,
    `**Galtiyan:** (1) **Aadha-aadha 99.9% ko "lagbhag 100%" samajhna.** (2) **Series ko bhool jana (dependencies guna).** (3) **Parallel me swatantrata ki shart bhoolna.** (4) **Maintenance window ko ginti se bahar rakhna jabki SLA me ginti ho.** (5) **Cloud provider ke SLA ko bina padhe maan lena (verify karo).** (6) **Napne ka tareeka tay kiye bina SLO likhna.**`
  ],
  code:{demo:false, src:`# Hisaab aur Monte Carlo (Python); 365-day year
# 99.9% -> 8.76 h/year (43.2 min / 30d) ; 99.99% -> 52.6 min/year ; 99.999% -> 5.3 min/year
# series 3 x 99.9% = 0.997003 (26.25 h/year) ; Monte Carlo (2e6 trials) 0.9969845
# parallel 2 x 99% = 0.9999 ; Monte Carlo 0.999897 ; 3 x 99% = 0.999999 (maanyata: swatantra failure)
# availability = uptime / (uptime + downtime) ; series: product ; parallel: 1 - product(1 - a_i)`, note:NOTE},
  mistakes:[
    `**Series me availability guna karna bhool jana.** 3 services x 99.9% ka kul 99.7003% (26.25 ghante/saal).`,
    `**Parallel replicas ko swatantra maan lena.** Ek hi karan se sab gire to 99.99% nahi milta.`],
  quiz:[
    {q:`99.9% ka saal bhar ka downtime?`, a:`**8.76 ghante (365 din).**`},
    {q:`Series me availability?`, a:`**Sabka guna: 3 x 99.9% = 99.7003%.**`}],
  recap:`SLI/SLO/SLA, downtime hisaab, mahina, syllabus sudhaar, error budget, series, Monte Carlo, parallel, shart, dependency, galtiyan.`,
  can:[`Uptime % ko downtime me badal sakte ho.`, `Series aur parallel ka hisaab laga sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
