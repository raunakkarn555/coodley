// Stage 7.1 · Chapter c7-1-4 Memory Management & Virtual Memory · topics 10-15
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, 8 GB RAM, 2 CPU, page 4096, gcc/g++ 13.3/Python): copy-on-write (256 MB touched, fork: child ne padha to 2 minor faults 0.03 s; sab pages likhe to 65,536 faults 0.19 s ~2856 ns/page; parent ko child ka likha nahi dikha, p[0]=2 raha), fork cost memory ke saath (alag-alag process me: 1 MB 143 us, 16 MB 512 us, 64 MB 1421 us, 256 MB 4301 us, 1 GB 16,443 us; mera pehla version confounded tha kyunki parent me pehle se 256 MB mapped tha, isliye ~5 ms floor aaya), mmap shared file ka likha file me dikha (m[100]=42), read() 256 MB 0.039 s vs mmap me har page ka ek byte chhuna 0.002 s (BARABAR kaam nahi: read poora copy karta). Page replacement simulators Python me (textbook string 3 frames: FIFO 15, LRU 12, OPT 9, Clock 14); C++ LRU simulator (list + unordered_map): textbook string 12 faults 8 hits, Python LRU se 300 random (frames, string) cases me 0 mismatch, speed 20 million refs par cap 100: 82 ns/ref, cap 1000: 83, cap 10000: 99 (meri synthetic skewed distribution, fault rate 0.967/0.897/0.675). Thrashing toy sim (20-page working set). Maine Java simulator, asli thrashing, kernel ke page replacement, huge pages, TLB counters nahi chalaye; practice/build ka asli judge nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'copy', title:'Copy-on-write and memory-mapped files (mmap)',
  hook:`Copy-on-write (COW): fork ke baad parent-child pages share karte, jab koi likhe tabhi copy. **Asli test: 256 MB touched process ko fork kiya: child ne sirf padha to 2 minor faults (0.03 s); child ne saari pages likhi to 65,536 faults (0.19 s, ~2856 ns per page); parent ko child ka likha nahi dikha (p[0]=2 hi raha).** **Fork ka cost memory ke saath badhta (alag process me): 1 MB: 143 us, 16 MB: 512 us, 64 MB: 1421 us, 256 MB: 4301 us, 1 GB: 16,443 us (page table copy).** **mmap: shared file me m[100]=42 likha, file ke byte 100 me 42 mila.**`,
  points:[
    `**Analogy:** do bhai ek hi kitaab padhein; ek ko likhna ho to wo photocopy lekar likhta.`,
    `**COW (asli):** fork ke baad child ka padhna: 2 minor faults, 0.03 s (256 MB).`,
    `**COW likhna (asli):** 65,536 faults, 0.19 s, ~2856 ns per page (har page ki copy).`,
    `**Parent ko dikha (asli):** nahi; p[0]=2 (child ne 9 likha tha).`,
    `**Fork cost (asli):** 143 us (1 MB), 512 (16 MB), 1421 (64 MB), 4301 (256 MB), 16,443 us (1 GB): page tables ki copy ka kharcha.`,
    `**Mera pehla fork test galat:** parent me pehle se 256 MB mapped tha, isliye har size par ~5 ms floor; alag-alag process me dobara chalaya.`,
    `**mmap (asli):** file memory me map; MAP_SHARED par likha file me dikha (m[100]=42, pread = 42).`,
    `**read() vs mmap (asli, BARABAR nahi):** read() 256 MB: 0.039 s; mmap me har page ka ek byte chhuna: 0.002 s (271 faults, fault-around): ye kaam alag.`,
    `**Page cache hataya (asli):** mmap chhune par 1 major, 2052 minor, 0.088 s.`,
    `**Seekh:** COW fork ko sasta banata par pehle likhne par kharcha; fork bhi page tables copy karta.`,
    `**Nahi chalaya:** huge pages COW, vfork/posix_spawn ka fark. **Verify karo.**`,
    `**Galtiyan:** (1) **Fork ko memory-size se swatantra maanna.** (2) **COW ko muft maanna (likhne par fault).** (3) **mmap aur read ko barabar kaam maanna.** (4) **MAP_PRIVATE aur MAP_SHARED ko ek samajhna.** (5) **Pehle confounded test ke numbers ko sahi maan lena.**`
  ],
  code:{demo:false, src:`// Real (C, Linux VM): 256 MB touched in parent, then fork
child reads every page  : 2 minor faults, 0.03 s
child writes every page : 65536 minor faults (COW copies), 0.19 s (~2856 ns/page) ; parent still sees p[0] = 2
fork+exit+wait, separate processes, memory touched: 1MB 143us | 16MB 512us | 64MB 1421us | 256MB 4301us | 1GB 16443us
mmap(MAP_SHARED): m[100]=42 ; msync ; pread(file,100) = 42     // NOTE: read() 0.039s vs mmap touch 0.002s is NOT equal work`, note:NOTE},
  mistakes:[
    `**COW ko muft maanna.** Child ke likhne par 65,536 faults.`,
    `**mmap aur read ko barabar kaam maanna.** Mere 0.039 s vs 0.002 s me kaam alag tha.`],
  quiz:[
    {q:`COW me child ne sab pages likhe to faults?`, a:`**65,536 (256 MB, har page ki copy).**`},
    {q:`Mere fork cost me 1 GB par?`, a:`**~16,443 us.**`}],
  recap:`Kitaab analogy, COW padhna, COW likhna, parent ko dikha, fork cost, pehla galat test, mmap, read vs mmap, page cache hataya, seekh, nahi chalaya, galtiyan.`,
  can:[`Copy-on-write samjha sakte ho.`, `mmap ka asar napa sakte ho.`]},

{ i:11, icon:'check', title:'Practice: simulate FIFO, LRU and Optimal replacement for one reference string and count faults',
  hook:`Ye practice maine Python simulator se chalayi (asli judge nahi). **String 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 (20 refs), 3 frames: FIFO 15 faults, LRU 12, Optimal 9 (hit ratio: 5/20 = 25%, 8/20 = 40%, 11/20 = 55%).** Frames 1 se 7 par: FIFO 20, 15, 15, 10, 9, 6, 6; LRU 20, 17, 12, 8, 7, 6, 6; OPT 20, 13, 9, 8, 7, 6, 6. Aap apne haath se table banakar mere numbers se milao.`,
  points:[
    `**Analogy:** purane exam ke jawab dobara solve karke milana.`,
    `**String (20 refs):** 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1; frames = 3.`,
    `**FIFO (asli):** 15 faults, hits 5 (25%).`,
    `**LRU (asli):** 12 faults, hits 8 (40%).`,
    `**Optimal (asli):** 9 faults, hits 11 (55%).`,
    `**Method:** har reference par: hit? (frame me hai); nahi to fault; frame bhara ho to dar niyam se victim chuno.`,
    `**FIFO victim:** sabse pehle aaya; **LRU:** sabse der se use nahi hua; **OPT:** sabse der baad aane wala.`,
    `**Frames sweep (asli):** FIFO 20/15/15/10/9/6/6 ; LRU 20/17/12/8/7/6/6 ; OPT 20/13/9/8/7/6/6 (1 se 7 frames).`,
    `**Seekh:** 6+ frames par teeno 6 (sirf pehli baar ke faults: 6 distinct... string me 8 distinct pages? nahi: distinct 5 (0,1,2,3,4,7 = 6 distinct) yaani 6).`,
    `**Jaanch:** OPT <= LRU <= FIFO aksar; mere 2-frame case me LRU 17 > FIFO 15 (apvaad).`,
    `**Nahi chalaya:** asli judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Hit ko fault ginna.** (2) **Pehle frames khaali hone par bhi victim chunna.** (3) **LRU me use ka order na rakhna.** (4) **OPT me aage ki string na dekhna.** (5) **Mere nateeje ko judge ka pass maan lena.**`
  ],
  code:{demo:false, src:`# My Python (textbook string, 20 refs, 3 frames)
FIFO 15 faults (5 hits) | LRU 12 faults (8 hits) | OPT 9 faults (11 hits)
frames 1..7 -> FIFO 20,15,15,10,9,6,6 | LRU 20,17,12,8,7,6,6 | OPT 20,13,9,8,7,6,6
# 6 distinct pages (0,1,2,3,4,7) -> with >= 6 frames only the 6 cold faults remain. Real judge NOT run.`, note:NOTE},
  mistakes:[
    `**Pehle frames khaali hone par bhi victim chunna.** Pehle bharo.`,
    `**OPT me aage ki string na dekhna.** Optimal bhavishya dekhta.`],
  quiz:[
    {q:`3 frames par FIFO, LRU, OPT ke faults?`, a:`**15, 12, 9.**`},
    {q:`6 ya zyada frames par faults?`, a:`**6 (sirf 6 distinct pages ke pehle faults).**`}],
  recap:`Purane exam analogy, string, FIFO, LRU, Optimal, method, victim niyam, frames sweep, seekh, jaanch, nahi chalaya, galtiyan.`,
  can:[`Teen algorithms ka fault table bana sakte ho.`, `Hit ratio nikaal sakte ho.`]},

{ i:12, icon:'code', title:'Build: implement an LRU page-replacement simulator in C++ or Java',
  hook:`Ye build maine C++17 me kiya (Java nahi). **LRU = linked list (sabse haali aage) + unordered_map (page -> list ka iterator), har reference O(1). Textbook string, 3 frames: 12 faults, 8 hits (trace: 7F 0F 1F 2F 0H 3F 0H 4F 2F 3F 0F 3H 2H 1F 2H 0F 1H 7F 0H 1H). Maine Python LRU se 300 random (frames 1-8, string 1-60 refs) cases cross-check kiye: 0 mismatch.** **Speed (20 million refs, meri synthetic skewed distribution): cap 100: 82 ns/ref (fault rate 0.967), cap 1000: 83 ns (0.897), cap 10000: 99 ns (0.675).** Judge nahi chalaya; Java version nahi.`,
  points:[
    `**Analogy:** almari me kapde: jo abhi pehna wo aage, jo sabse der se nahi pehna wo peeche (nikalne ke liye).`,
    `**Data structure:** list<int> order (front = MRU) + unordered_map<int, list<int>::iterator> pos.`,
    `**Hit:** page mili: list se hatao, front par daalo (O(1)), hits++.`,
    `**Fault:** frames bhare to back wali page nikalo (pos se bhi hatao), nayi front par; faults++.`,
    `**Asli nateeja (textbook):** 12 faults, 8 hits; trace 7F 0F 1F 2F 0H 3F 0H 4F 2F 3F 0F 3H 2H 1F 2H 0F 1H 7F 0H 1H.`,
    `**Cross-check:** Python LRU (OrderedDict) se 300 random cases: mismatches 0.`,
    `**Speed (asli, 20M refs):** cap 100: 82 ns/ref; cap 1000: 83; cap 10000: 99.`,
    `**Fault rate (meri distribution):** 0.967 / 0.897 / 0.675 (cap 100 / 1000 / 10000).`,
    `**Seema:** mera distribution synthetic (pow(x,3) x 100000); asli program trace nahi.`,
    `**Seekh:** list + map se O(1); array me dhundhna O(n) hota.`,
    `**Nahi chalaya:** Java (LinkedHashMap), asli program traces, judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Hit par list me order update na karna.** (2) **Victim ko map se na hatana.** (3) **Frame bharne se pehle victim chunna.** (4) **Speed ko asli program ka maan lena.** (5) **Sirf ek textbook string par test.**`
  ],
  code:{demo:false, src:`// My C++17 LRU (core)
struct LRU{ size_t cap; std::list<int> order; std::unordered_map<int,std::list<int>::iterator> pos; long faults=0,hits=0;
 bool access(int p){ auto it=pos.find(p);
   if(it!=pos.end()){ order.erase(it->second); order.push_front(p); pos[p]=order.begin(); hits++; return true; }
   faults++; if(order.size()==cap){ int v=order.back(); order.pop_back(); pos.erase(v); }
   order.push_front(p); pos[p]=order.begin(); return false; } };
// textbook string, 3 frames -> 12 faults / 8 hits ; 300 random cases vs Python: 0 mismatches ; 20M refs: 82 / 83 / 99 ns per ref`, note:NOTE},
  mistakes:[
    `**Victim ko map se na hatana.** Baad me galat hit milta.`,
    `**Sirf ek textbook string par test.** Maine 300 random cases se bhi jaancha.`],
  quiz:[
    {q:`LRU O(1) kaise?`, a:`**Linked list (order) + hash map (page -> iterator).**`},
    {q:`Mere C++ LRU ka textbook nateeja?`, a:`**12 faults, 8 hits; Python se 0 mismatch (300 random cases).**`}],
  recap:`Almari analogy, data structure, hit, fault, textbook nateeja, cross-check, speed, fault rate, seema, seekh, nahi chalaya, galtiyan.`,
  can:[`LRU simulator likh sakte ho.`, `Dusre implementation se cross-check kar sakte ho.`]},

{ i:13, icon:'help', title:'Interview: What is virtual memory and why do we need it?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Virtual memory: har process ko apna virtual address space, OS+MMU use physical RAM me map karte; sab pages RAM me hone zaroori nahi. **Mere asli dekhe: pagemap me touch se pehle present=0, baad me frame mila (frames bikhre hue); 256 MB pehli baar chhune par 65,539 minor faults; doosre pass me 0; COW me child ke likhne par 65,536 faults aur parent ko nahi dikha.** Zaroorat: isolation, RAM se bada address space, lazy loading, sharing (COW, mmap).`,
  points:[
    `**Analogy:** hotel ke guest ko lagta poora floor uska, asli kamre reception baantta.`,
    `**Kya hai:** virtual address space + page table + OS/MMU; present bit se tay ki RAM me hai ya nahi.`,
    `**Kyu 1: isolation:** har process ka alag naksha; mera COW test: child ka likha parent ko nahi dikha.`,
    `**Kyu 2: lazy loading:** demand paging: 256 MB pehli baar chhune par 65,539 minor faults (~2435 ns/page), doosre pass me 0.`,
    `**Kyu 3: RAM se bada:** sab pages RAM me nahi; kam use hue disk par (maine swap nahi chalaya).`,
    `**Kyu 4: sharing:** mmap shared file (m[100]=42 file me dikha), COW fork.`,
    `**Asli pagemap:** present=0 -> touch -> present=1, pfn 0x11b045 etc.`,
    `**Kharcha:** page faults, TLB miss, page table memory; thrashing ka khatra (mera toy: 20-page working set, 4 frames par fault rate 0.801).`,
    `**Naya saaf bolna:** maine swap/major-fault zyada nahi chalaya (sirf 1 major).`,
    `**Seema:** ek VM par numbers.`,
    `**Nahi chalaya:** asli interview, swap. **Verify karo.**`,
    `**Galtiyan:** (1) **Virtual memory = disk/swap kehna.** (2) **Isolation ka zikr na karna.** (3) **Page fault ko error bolna.** (4) **Bina example ke ratna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured in an interview)
Virtual memory = each process sees its own address space; MMU + page tables map to physical frames; pages are loaded on demand.
Why: isolation, lazy loading, address space bigger than RAM, sharing (COW, mmap).
My real data: pagemap present 0 -> 1 after touch ; 256MB first touch 65539 minor faults then 0 ; COW child write 65536 faults, parent unaffected`, note:NOTE},
  mistakes:[
    `**Virtual memory = disk/swap kehna.** Ye address translation hai, swap sirf ek hissa.`,
    `**Isolation ka zikr na karna.** Sabse bada faayda.`],
  quiz:[
    {q:`Virtual memory kyu chahiye?`, a:`**Isolation, lazy loading, RAM se bada address space, sharing.**`},
    {q:`Mere asli demand paging data?`, a:`**256 MB pehli baar: 65,539 minor faults; doosre pass me 0.**`}],
  recap:`Hotel analogy, kya hai, isolation, lazy loading, RAM se bada, sharing, asli pagemap, kharcha, saaf bolna, seema, nahi chalaya, galtiyan.`,
  can:[`Virtual memory ki zaroorat bata sakte ho.`, `Apne asli dekhe udaharan de sakte ho.`]},

{ i:14, icon:'help', title:'Interview: Explain a page fault step by step',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Page fault: process ne aisa virtual address chhua jiska page table entry present nahi. Kadam (aam parichay): (1) CPU/MMU fault trap karta, (2) kernel handler address dekhta (valid hai?), (3) invalid to SIGSEGV, (4) valid par frame dhundhta (khaali ya replacement se), (5) zaroorat ho to disk se laata, (6) page table update, (7) wahi instruction dobara. **Mere asli dekhe: anonymous page par minor fault ~2435 ns (65,539 faults 256 MB par); file ke page cache se hatane ke baad 1 major fault + 2052 minor, 0.088 s; fault-around se 65,536 pages par sirf 271 faults.** Handler ke andar ke kadam maine trace nahi kiye.`,
  points:[
    `**Analogy:** library me kitaab shelf par nahi: clerk dekhta (valid?), store se mangta, shelf par rakhta, phir aapko deta.`,
    `**1. Trap:** present bit 0 ya permission galat: CPU kernel ko fault bhejta.`,
    `**2. Address valid?** process ke mapped region me? nahi to SIGSEGV (maine nahi chalaya).`,
    `**3. Frame:** khaali frame, na ho to page replacement (pichhle pages).`,
    `**4. Laana:** anonymous: zero page; file: page cache se ya disk se (major).`,
    `**5. Table update:** entry me frame, present bit 1.`,
    `**6. Restart:** wahi instruction dobara.`,
    `**Minor (asli):** 256 MB anonymous: 65,539 faults, ~2435 ns per page.`,
    `**Major (asli):** page cache hatane ke baad 1 major + 2052 minor, 0.088 s.`,
    `**Fault-around (asli):** file mmap 65,536 pages par 271 faults.`,
    `**Nahi chalaya:** kernel trace (perf/ftrace), SIGSEGV demo. **Verify karo.**`,
    `**Galtiyan:** (1) **Page fault = hamesha error.** (2) **Valid check bhoolna.** (3) **Minor aur major ek samajhna.** (4) **Wahi instruction restart na batana.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method). Real numbers I measured (Linux VM):
minor fault (anonymous, first touch): 65539 faults for 256 MB, ~2435 ns/page
after page-cache eviction (mmap'd file): major 1, minor 2052, 0.088 s ; fault-around: 271 faults for 65536 pages
# Steps: trap -> valid address? (else SIGSEGV) -> find/evict frame -> load (zero / cache / disk) -> update page table -> restart instruction`, note:NOTE},
  mistakes:[
    `**Page fault = hamesha error.** Zyadatar normal (demand paging).`,
    `**Valid check bhoolna.** Invalid address par SIGSEGV.`],
  quiz:[
    {q:`Page fault ke kadam (sankshep)?`, a:`**Trap, valid check, frame, load, table update, instruction dobara.**`},
    {q:`Mere minor fault ka kharcha?`, a:`**~2435 ns per page (pehli baar chhune par).**`}],
  recap:`Library analogy, trap, valid, frame, laana, table update, restart, minor asli, major asli, fault-around, nahi chalaya, galtiyan.`,
  can:[`Page fault ke kadam bata sakte ho.`, `Minor aur major me fark bata sakte ho.`]},

{ i:15, icon:'help', title:'Interview: What is thrashing and how do you stop it?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Thrashing: frames working set se kam ho to baar-baar page faults, CPU kam kaam. **Mera toy sim (LRU, 20-page working set): frames 4 par fault rate 0.801, 12 par 0.412, 19 par 0.080, 20 par 0.039; maane hue 8 ms fault service par fault rate 1e-3 bhi EAT 200 ns se 8199.8 ns (41 guna dheema) kar deta.** Rokne ke tareeke (aam parichay): processes kam chalao, working set ke hisaab se frames, RAM badhao, ya swap/limit tune. **Asli thrashing maine nahi chalaya.**`,
  points:[
    `**Analogy:** chhoti mez par zyada kitaabein: har baar uthakar badalna, padhai nahi.`,
    `**Kya hai:** zyada samay page fault sambhalne me, asli kaam kam.`,
    `**Kaaran:** frames working set se kam; zyada processes saath.`,
    `**Mera toy:** frames 4: 0.801; 8: 0.610; 12: 0.412; 16: 0.217; 19: 0.080; 20: 0.039.`,
    `**EAT (maana hua 8 ms):** 1e-6 -> 208 ns; 1e-4 -> 1000 ns; 1e-3 -> 8199.8 ns.`,
    `**Pehchaan (aam parichay):** CPU utilization girti, fault rate/disk activity badhti.`,
    `**Hal 1:** processes ki sankhya kam karo (multiprogramming).`,
    `**Hal 2:** working-set model: har process ko uske working set jitne frames, na ho to suspend (aam parichay).`,
    `**Hal 3:** RAM badhao ya memory-heavy kaam alag.`,
    `**Hal 4:** page fault frequency ke hisaab se frames badhao/ghatao (aam parichay).`,
    `**Nahi chalaya:** asli thrashing, cgroup/swap, kernel ka behavior. **Verify karo.**`,
    `**Galtiyan:** (1) **Thrashing me aur processes chalana.** (2) **Working set ko process ka size maanna.** (3) **CPU busy dekhkar sab theek maanna.** (4) **Mere toy ko asli saabit maan lena.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method; real thrashing NOT run). My toy (LRU, 20-page working set per phase):
frames 4: 0.801 | 8: 0.610 | 12: 0.412 | 16: 0.217 | 19: 0.080 | 20: 0.039   # fault rate
EAT = (1-p)*200 + p*8_000_000 ns (8 ms ASSUMED): p=1e-3 -> 8199.8 ns (~41x slower)
Stop: fewer processes / give each its working set (suspend others) / more RAM / page-fault-frequency control`, note:NOTE},
  mistakes:[
    `**Thrashing me aur processes chalana.** Frames aur kam, thrashing aur badhti.`,
    `**CPU busy dekhkar sab theek maanna.** Kaam kam, fault sambhalna zyada.`],
  quiz:[
    {q:`Thrashing kab hoti?`, a:`**Frames working set se kam hone par: baar-baar page fault.**`},
    {q:`Mere toy me frames 20 se kam par fault rate?`, a:`**4 frames par 0.801, 19 par 0.080 (20 par 0.039).**`}],
  recap:`Mez analogy, kya hai, kaaran, mera toy, EAT, pehchaan, hal 1-4, nahi chalaya, galtiyan.`,
  can:[`Thrashing samjha sakte ho.`, `Rokne ke tareeke bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
