// Stage 7.1 · Chapter c7-1-4 Memory Management & Virtual Memory · topics 5-9
const NOTE = 'Asli maine (Linux VM, 8 GB RAM, page 4096, gcc/Python): 256 MB anonymous mmap ko pehli baar chhune par 65,539 minor faults (~65,536 pages) ~2435 ns/page, doosre pass me 0 faults 16 ns/page; file mmap (page cache me) 65,536 pages chhune par sirf 271 minor faults (kernel fault-around; meri umeed 65,536 thi); fadvise DONTNEED ke baad 2052 minor + 1 major fault, 0.088 s. Page replacement simulators Python me (FIFO, LRU, Optimal, Clock): textbook string (7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1) 3 frames: FIFO 15, LRU 12, OPT 9, Clock 14; Belady string 1,2,3,4,1,2,5,1,2,3,4,5: FIFO 9 -> 10 (3 -> 4 frames), meri Clock implementation bhi 9 -> 10, LRU 10 -> 8, OPT 7 -> 6; 2000 random strings me FIFO anomaly sirf 1, LRU/OPT 0. Thrashing ka toy sim (20-page working set, LRU, 20 phases x 500 refs) aur EAT numericals (8 ms fault service TEXTBOOK jaisa MAANA hua). Maine inverted page table, segmentation, asli thrashing (swap/cgroup), kernel ke LRU approximations, working-set ka asli kernel implementation, Windows/macOS nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'branch', title:'Multi-level and inverted page tables',
  hook:`Flat page table bahut bada hota; multi-level me table ko hisson me tod dete, sirf jo use ho wahi banate. **Hisaab: 48-bit VA, 4 KB page: flat table 2^36 entries x 8 byte = 512 GiB. x86-64 ka aam 4-level tareeka: 9+9+9+9 bits index + 12 bits offset = 48 bits; har level 512 entries x 8 byte = ek 4 KB page.** **Mera EAT hisaab (TLB 1 ns, memory 100 ns, 4-level, TLB miss par 4 extra access): h=0.99: 105 ns; h=0.9: 141 ns; h=0.5: 301 ns.** Mere VM ki CPU 57-bit virtual address (5-level) ki capability batati; kernel kitne level use karta, maine nahi dekha. Inverted page table maine nahi chalayi.`,
  points:[
    `**Analogy:** kitaab ka index chapter, phir section, phir panna: sab ek lambe index se behtar.`,
    `**Problem:** flat table 512 GiB (hisaab).`,
    `**Multi-level:** upar ka table neeche ke tables ko batata; khaali hisse ke tables banate hi nahi.`,
    `**x86-64 (aam parichay):** 4 levels x 9 bits + 12 bits offset = 48 bits; har table 512 x 8 B = 4096 B.`,
    `**Cost:** TLB miss par 4 extra memory access (mera hisaab: 5 total accesses).`,
    `**Mera EAT (4-level, t_tlb 1, t_mem 100):** h=0.99: 105.0; h=0.9: 141.0; h=0.5: 301.0 ns.`,
    `**Seekh:** TLB hit ratio multi-level me aur zyada zaroori.`,
    `**Inverted page table:** ek global table frame ke hisaab se (frame -> kis process ka kaun sa page): table chhota, search mehnga (aam parichay; maine nahi chalaya).`,
    `**CPU capability (cpuinfo):** 52 bits physical, 57 bits virtual.`,
    `**Seema:** kernel ke levels maine nahi dekhe (user addresses 0x56.. bhi 47-bit range me).`,
    `**Nahi chalaya:** inverted page table, hashed page tables, kernel page table dump. **Verify karo.**`,
    `**Galtiyan:** (1) **Multi-level me sirf ek memory access maanna.** (2) **Inverted ko chhota-search-tez maanna.** (3) **Level ke bits jodna bhool.** (4) **CPU capability ko kernel ka use maanna.** (5) **Mere EAT hisaab ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# My arithmetic (x86-64 style, 4 levels)
bits: 9 + 9 + 9 + 9 (indexes) + 12 (offset) = 48 ; each table = 512 entries x 8 B = 4096 B
EAT = h*(t_tlb + t_mem) + (1-h)*(t_tlb + 5*t_mem)   with t_tlb=1, t_mem=100:
h=0.99 -> 105.0 ns | h=0.90 -> 141.0 ns | h=0.50 -> 301.0 ns
# /proc/cpuinfo here: 52 bits physical, 57 bits virtual (capability). Inverted page table: NOT run`, note:NOTE},
  mistakes:[
    `**Multi-level me sirf ek memory access maanna.** TLB miss par 4 extra.`,
    `**CPU capability ko kernel ka use maanna.** Maine kernel ke levels nahi dekhe.`],
  quiz:[
    {q:`Multi-level kyu?`, a:`**Flat table bahut bada (512 GiB); sirf use hue hisse ke table banate.**`},
    {q:`Mere 4-level EAT me h=0.9?`, a:`**141 ns (t_tlb 1, t_mem 100).**`}],
  recap:`Index analogy, problem, multi-level, x86-64, cost, mera EAT, seekh, inverted, CPU capability, seema, nahi chalaya, galtiyan.`,
  can:[`Multi-level ke bits jod sakte ho.`, `4-level EAT nikaal sakte ho.`]},

{ i:6, icon:'columns', title:'Segmentation vs paging',
  hook:`Segmentation me memory program ke arth-wale hisson (code, stack, heap) me; paging me barabar size ke tukde. **Maine segmentation ka koi hardware ya OS test nahi chalaya;** is page me jo dekha wo pichhle chapter ke /proc/self/maps ka layout hai: code r-xp, data rw-p, [heap], [stack] alag regions (ye software-level regions hain, hardware segmentation nahi: verify karo). Ye page seedha-saadha concept-compare hai.`,
  points:[
    `**Analogy:** segmentation = alag-alag size ke dabbe (kitab, kapde); paging = sab barabar size ke dabbe.`,
    `**Segmentation:** logical hisse (code, data, stack); har ka base aur limit; size alag-alag (aam parichay).`,
    `**Paging:** barabar size, bina arth; external fragmentation nahi.`,
    `**Segmentation ka khatra:** external fragmentation (alag size ke tukde).`,
    `**Paging ka khatra:** internal fragmentation (aakhri page).`,
    `**Mera dekha (maps):** r-xp code, rw-p data, [heap], [stack]: har region ka alag permission.`,
    `**Seekh:** Linux me regions page-level permission se bante (meri samajh; segmentation hardware par nahi, verify karo).`,
    `**Segmented paging:** dono ka mel (aam parichay; maine nahi dekha).`,
    `**Protection:** segment me arth ke hisaab (code read-only); paging me bits (r/w/x).`,
    `**Seema:** is page me koi naya asli napa nahi.`,
    `**Nahi chalaya:** x86 segment registers, segmented paging. **Verify karo.**`,
    `**Galtiyan:** (1) **Linux maps ko hardware segmentation samajhna.** (2) **Dono me external fragmentation maanna.** (3) **Segment ko barabar size maanna.** (4) **Aadhunik CPU me sirf segmentation maanna.** (5) **Is page ko asli test maan lena.**`
  ],
  code:{demo:false, src:`# What I actually observed earlier (/proc/self/maps, Linux): separate regions with permissions
r-xp  code (text)    rw-p  data    [heap]    [stack]
# These are page-granular regions (software view). Hardware segmentation / segmented paging: NOT run by me.`, note:NOTE},
  mistakes:[
    `**Linux maps ko hardware segmentation samajhna.** Wo page-level regions hain.`,
    `**Segment ko barabar size maanna.** Segment alag size ke hote.`],
  quiz:[
    {q:`Segmentation aur paging me size ka fark?`, a:`**Segment alag size (arth wale); page barabar size.**`},
    {q:`Maine segmentation ka test chalaya?`, a:`**Nahi.**`}],
  recap:`Dabbe analogy, segmentation, paging, segmentation khatra, paging khatra, maps, seekh, segmented paging, protection, seema, nahi chalaya, galtiyan.`,
  can:[`Dono ka fark bata sakte ho.`, `Dono ki fragmentation samjha sakte ho.`]},

{ i:7, icon:'clock', title:'Virtual memory and demand paging — page faults',
  hook:`Virtual memory me process ko lagta poori memory uski hai; asli page tab laate jab chhua jaye (demand paging). **Asli: 256 MB anonymous mmap ko pehli baar chhua: 65,539 minor page faults (65,536 pages ke aaspaas), ~2435 ns per page; doosre pass me 0 faults, 16 ns per page.** **File mmap (page cache me): 65,536 pages chhune par sirf 271 minor faults (kernel ek fault par aas-paas ke pages bhi map kar deta: "fault-around", meri umeed 65,536 thi); page cache se hataya (fadvise DONTNEED) to 2052 minor + 1 major fault, 0.088 s.**`,
  points:[
    `**Analogy:** library: sab kitaabein shelf par nahi, maangne par laate (demand), jo bahar se laani padi wo major.`,
    `**Demand paging:** page tab laao jab chhua jaye; pehle present bit 0 (pagemap me dekha).`,
    `**Minor fault (asli):** frame mil gaya par table me nahi (jaise pehli baar anonymous page): 65,539 faults 256 MB par.`,
    `**Cost (asli):** ~2435 ns per page pehli baar; 16 ns baad me.`,
    `**Doosra pass (asli):** 0 faults.`,
    `**Fault-around (asli):** file mmap par 65,536 pages me sirf 271 minor faults.`,
    `**Major fault (asli):** page cache khaali karne ke baad file ke pages mangwane par 1 major, 2052 minor, 0.088 s.`,
    `**Kyu 1 major:** readahead se bahut pages ek saath aaye (meri vyakhya; maine nahi dekha).`,
    `**Virtual memory ka faayda:** RAM se bada address space, process ka alag naksha, lazy loading.`,
    `**Kharcha:** har fault par kernel ka kaam (asli ~2.4 us minor fault).`,
    `**Nahi chalaya:** swap-in (swap config nahi dekha), perf trace. **Verify karo.**`,
    `**Galtiyan:** (1) **Page fault ko hamesha error samajhna.** (2) **Minor aur major ko ek samajhna.** (3) **Har page par ek fault maanna (fault-around).** (4) **Pehle touch ke kharche ko bhulna.** (5) **Mere VM ke numbers ko sab machine par maan lena.**`
  ],
  code:{demo:false, src:`// Real (C, Linux VM, 4 KB pages)
anonymous mmap 256 MB, first touch of every page : minor faults 65539 (pages 65536), ~2435 ns/page
second pass                                          : minor faults 0, 16 ns/page
file mmap (in page cache), touch every page          : 271 minor faults for 65536 pages  (fault-around)
after posix_fadvise(DONTNEED), touch every page      : minor 2052, major 1, 0.088 s`, note:NOTE},
  mistakes:[
    `**Har page par ek fault maanna.** Mere file mmap me 65,536 pages par 271 faults.`,
    `**Minor aur major ko ek samajhna.** Major me disk se laana padta.`],
  quiz:[
    {q:`256 MB pehli baar chhune par minor faults?`, a:`**65,539 (~65,536 pages).**`},
    {q:`Doosre pass me faults?`, a:`**0.**`}],
  recap:`Library analogy, demand paging, minor fault, cost, doosra pass, fault-around, major fault, kyu 1 major, faayda, kharcha, nahi chalaya, galtiyan.`,
  can:[`Demand paging samjha sakte ho.`, `Minor aur major fault me fark bata sakte ho.`]},

{ i:8, icon:'repeat', title:'Page replacement — FIFO, LRU, Optimal, Clock',
  hook:`Frames bhar jaye to kaun si page nikaali jaye? **Mere Python simulators, textbook reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 (20 refs) aur 3 frames: FIFO 15 faults, LRU 12, Optimal 9, Clock 14.** **Belady's anomaly (string 1,2,3,4,1,2,5,1,2,3,4,5): FIFO 3 frames par 9 faults, 4 frames par 10 (frames badhe, faults bhi badhe); LRU 10 se 8, OPT 7 se 6; meri Clock implementation bhi 9 se 10.** 2000 random strings me FIFO anomaly sirf 1 me mili, LRU/OPT me 0. Ek ajeeb baat: 2 frames par LRU (17) FIFO (15) se kharab nikla.`,
  points:[
    `**Analogy:** chhoti almari: purane kapde nikalna (FIFO), jo sabse der se pehne gaye (LRU), ya jo kabhi nahi pehnoge (Optimal, sirf bhavishya jaanne wala).`,
    `**FIFO (asli):** sabse purani page: textbook string 3 frames par 15 faults.`,
    `**LRU (asli):** sabse der se use nahi hui: 12 faults.`,
    `**Optimal (asli):** jo sabse der baad use hogi: 9 faults (sirf simulation; bhavishya pata hona zaroori).`,
    `**Clock (asli, meri implementation):** reference bit wala second-chance: 14 faults.`,
    `**Frames sweep (textbook string):** FIFO 20/15/15/10/9/6/6 (1 se 7 frames); LRU 20/17/12/8/7/6/6; OPT 20/13/9/8/7/6/6; Clock 20/15/14/9/9/6/6.`,
    `**Belady (asli):** FIFO 9 -> 10, Clock 9 -> 10 (3 se 4 frames); LRU 10 -> 8; OPT 7 -> 6.`,
    `**Random strings (30 refs, pages 0-6, 2000 strings):** FIFO anomaly 1/2000; LRU/OPT anomaly 0.`,
    `**Ajeeb:** 2 frames par LRU 17 faults, FIFO 15: LRU hamesha FIFO se behtar nahi.`,
    `**Seema:** meri Clock ek simple version; asli kernel LRU ke approximations alag.`,
    `**Nahi chalaya:** asli kernel ka replacement, working-set based. **Verify karo.**`,
    `**Galtiyan:** (1) **LRU ko hamesha FIFO se behtar maanna (mere 2-frame example me ulta).** (2) **Belady ko aam maanna (1/2000).** (3) **Optimal ko asli me chalne wala maanna.** (4) **Clock ko LRU ke barabar maanna.** (5) **Mere ek string ke nateeje ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# My Python simulators. R = 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1  (20 refs)
frames=3 : FIFO 15 | LRU 12 | OPT 9 | Clock 14
Belady B = 1,2,3,4,1,2,5,1,2,3,4,5 : FIFO 3 frames 9 -> 4 frames 10 ; Clock 9 -> 10 ; LRU 10 -> 8 ; OPT 7 -> 6
random strings (30 refs, pages 0..6): FIFO anomaly in 1 of 2000 ; LRU/OPT anomaly in 0
frames=2 on R: FIFO 15, LRU 17 (LRU worse here), OPT 13`, note:NOTE},
  mistakes:[
    `**LRU ko hamesha FIFO se behtar maanna.** Mere 2-frame example me LRU 17, FIFO 15.`,
    `**Optimal ko asli me chalne wala maanna.** Bhavishya pata hona chahiye.`],
  quiz:[
    {q:`Textbook string, 3 frames: FIFO, LRU, OPT?`, a:`**15, 12, 9 faults.**`},
    {q:`Belady's anomaly kya?`, a:`**Frames badhane par bhi FIFO ke faults badhe (mere test me 9 se 10).**`}],
  recap:`Almari analogy, FIFO, LRU, Optimal, Clock, frames sweep, Belady, random strings, ajeeb, seema, nahi chalaya, galtiyan.`,
  can:[`Teeno algorithms haath se chala sakte ho.`, `Belady's anomaly pehchaan sakte ho.`]},

{ i:9, icon:'warn', title:'Thrashing and working set model',
  hook:`Thrashing me system zyada samay pages laane-bhejne me lagata, kaam kam. Working set = process ko abhi chahiye pages ka samooh. **Mera toy sim (LRU, har phase me 20-page working set, 20 phases x 500 refs): fault rate frames 4: 0.801, 8: 0.610, 12: 0.412, 16: 0.217, 19: 0.080, 20: 0.039, 24: 0.039, 32: 0.038; yaani frames working set (20) se kam ho to fault rate ek dam badh jaati.** **EAT (memory 200 ns, fault service 8 ms: textbook jaise MAANE hue): fault rate 1e-6 par 208 ns, 1e-4 par 1000 ns, 1e-3 par 8199.8 ns (41 guna dheema).** Asli thrashing (swap ya cgroup limit ke saath) maine nahi chalaya.`,
  points:[
    `**Analogy:** padhai ki mez ke liye jagah kam: baar-baar kitaab almari se lana-rakhna, padhai kam.`,
    `**Working set:** abhi ke kuch samay me chhui gayi pages (aam parichay).`,
    `**Mera toy:** phase me 20 distinct pages random; naye phase me nayi base.`,
    `**Fault rate (LRU):** 4: 0.801; 8: 0.610; 12: 0.412; 16: 0.217; 19: 0.080; 20: 0.039; 24: 0.039; 32: 0.038.`,
    `**Seekh:** frames >= working set (20) hote hi dar gir kar ~0.039 par (naye phase ke pehle chhune wale faults).`,
    `**EAT (maana hua 8 ms):** 1e-6 -> 208 ns; 1e-4 -> 1000 ns; 1e-3 -> 8199.8 ns.`,
    `**Seekh:** 0.1% faults bhi 41 guna dheema (maane hue numbers par).`,
    `**Rokne ke tareeke (aam parichay):** processes kam chalao (multiprogramming ghatao), RAM badhao, working set ke hisaab se frames dena.`,
    `**Mera test:** sirf simulation: asli thrashing nahi.`,
    `**Seema:** random phases wala simple model.`,
    `**Nahi chalaya:** asli thrashing, swap, cgroup memory limit. **Verify karo.**`,
    `**Galtiyan:** (1) **Thrashing ko "CPU busy" samajhna.** (2) **Zyada processes chalakar hal sochna.** (3) **Working set ko process ka poora size maanna.** (4) **Mere toy ko asli thrashing ka saboot maan lena.** (5) **8 ms ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# My toy simulation (LRU, 20-page working set per phase, 20 phases x 500 refs)
frames: 4 -> 0.801 | 8 -> 0.610 | 12 -> 0.412 | 16 -> 0.217 | 19 -> 0.080 | 20 -> 0.039 | 24 -> 0.039 | 32 -> 0.038
EAT = (1-p)*200 + p*8_000_000 ns   (8 ms fault service is a TEXTBOOK-style assumption)
p=1e-6 -> 208 ns | p=1e-4 -> 1000 ns | p=1e-3 -> 8199.8 ns        # real thrashing NOT run`, note:NOTE},
  mistakes:[
    `**Zyada processes chalakar hal sochna.** Frames aur kam, thrashing aur badhti.`,
    `**8 ms ko napa hua maan lena.** Wo maana hua textbook number.`],
  quiz:[
    {q:`Mere sim me frames 20 se kam hone par?`, a:`**Fault rate ek dam badhi (4 frames par 0.801).**`},
    {q:`Thrashing rokne ka tareeka?`, a:`**Processes kam karna, RAM badhana, working set ke hisaab se frames dena (aam parichay).**`}],
  recap:`Mez analogy, working set, mera toy, fault rate, seekh, EAT, seekh 2, rokne ke tareeke, mera test, seema, nahi chalaya, galtiyan.`,
  can:[`Working set ka matlab samjha sakte ho.`, `Fault rate ka EAT par asar nikaal sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
