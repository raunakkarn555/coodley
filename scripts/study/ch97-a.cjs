// Stage 7.1 · Chapter c7-1-4 Memory Management & Virtual Memory · topics 0-4
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, 2 CPU, 8 GB RAM, page size 4096, gcc/Python): /proc/self/pagemap se asli virtual-to-physical (PFN) mapping (root ke karan PFN dikhe), first/best/worst fit ka textbook example Python me, toy external-fragmentation simulation (meri banayi random alloc/free), EAT numericals Python me, aur ek TLB-latency test (random access, 4 KB pages): MERA TLB test noisy aur confounded nikla (do run me numbers alag; cache effect bhi milta hai), isliye TLB ka akela saboot nahi. CPU /proc/cpuinfo: 52 bits physical, 57 bits virtual (capability; kernel kitne level use karta, verify nahi). Maine base/limit registers, inverted page table, segmentation, TLB shootdown, huge pages, swap, Windows/macOS nahi chalaye. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'map', title:'Logical vs physical address, MMU, base and limit registers',
  hook:`Program jo address dekhta wo logical (virtual) hai; RAM me asli jagah physical address. Beech ka anuvaad hardware MMU karta. **Asli /proc/self/pagemap (mera C program, root ke saath): 4 pages ka malloc: chhune se pehle present=0, pfn=0; chhune ke baad present=1 aur physical frame numbers 0x11b045, 0x11c083, 0x11c0da, 0x11c0d8: yaani lagatar virtual pages ke frames lagatar nahi.** Aur virtual address 0x563a3ca99123 = page + offset 0x123 (offset = address mod 4096). Base/limit registers (purana tareeka) maine nahi chalaye.`,
  points:[
    `**Analogy:** hotel ka room number (logical) aur asli mazila/kamra (physical): reception (MMU) badalta.`,
    `**Logical address:** process ka dekha hua; har process ka apna naksha.`,
    `**Physical address:** RAM ki asli jagah.`,
    `**MMU:** hardware jo logical se physical badalta (aam parichay).`,
    `**Asli (pagemap):** VA 0x563a3ca99000 .. 0x563a3ca9c000, 4 pages: pehle present=0.`,
    `**Chhune ke baad (asli):** present=1; pfn 0x11b045, 0x11c083, 0x11c0da, 0x11c0d8.`,
    `**Seekh:** virtual me lagatar, physical me bikhre hue frames.`,
    `**Offset (asli):** VA 0x563a3ca99123 ka offset 0x123 = VA mod 4096 (page size 4096).`,
    `**Base/limit:** purane tareeke me ek base (shuru) + limit (lambai): address base se jod kar, limit ke andar? (aam parichay; maine nahi chalaya).`,
    `**CPU capability (cpuinfo):** 52 bits physical, 57 bits virtual; kernel kitne levels chalata, maine verify nahi kiya.`,
    `**Nahi chalaya:** base/limit, Windows/macOS. **Verify karo.**`,
    `**Galtiyan:** (1) **Virtual address ko RAM ka address samajhna.** (2) **Lagatar virtual = lagatar physical maanna.** (3) **Bina touch kiye page ko RAM me maanna.** (4) **pagemap ko bina root ke PFN dikhne ki ummeed.** (5) **Mere ek run ke PFN ko fixed maan lena.**`
  ],
  code:{demo:false, src:`// Real run (C, reading /proc/self/pagemap as root on a Linux VM, page size 4096)
before touching: VA 0x563a3ca99000 ... 0x563a3ca9c000 -> present=0 pfn=0
after touching : present=1  pfn=0x11b045, 0x11c083, 0x11c0da, 0x11c0d8     // consecutive virtual pages, scattered frames
VA 0x563a3ca99123 = page 23146515097, offset 0x123 (VA mod 4096)
// /proc/cpuinfo: 52 bits physical, 57 bits virtual (capability only)`, note:NOTE},
  mistakes:[
    `**Lagatar virtual = lagatar physical maanna.** Mere pagemap me frames bikhre the.`,
    `**Bina touch kiye page ko RAM me maanna.** Mere test me present=0 tha.`],
  quiz:[
    {q:`Mere pagemap me touch se pehle present?`, a:`**0 (frame nahi mila tha).**`},
    {q:`Offset kaise nikalta (4 KB page)?`, a:`**Virtual address mod 4096.**`}],
  recap:`Hotel analogy, logical, physical, MMU, asli pagemap, touch ke baad, seekh, offset, base/limit, CPU capability, nahi chalaya, galtiyan.`,
  can:[`Logical aur physical address me fark bata sakte ho.`, `pagemap se mapping dekh sakte ho.`]},

{ i:1, icon:'layers', title:'Contiguous allocation — first fit, best fit, worst fit',
  hook:`Contiguous allocation me har process ko RAM ka ek lagatar tukda chahiye. Teen tareeke: first fit (pehla jo samaye), best fit (sabse chhota jo samaye), worst fit (sabse bada). **Mera Python simulation, textbook example: free partitions 100, 500, 200, 300, 600 KB; processes 212, 417, 112, 426 KB. First fit: 212 -> 500, 417 -> 600, 112 -> 288 (500 ka bacha), 426 jagah nahi mili. Best fit: sab 4 aa gaye (212 -> 300, 417 -> 500, 112 -> 200, 426 -> 600). Worst fit: 426 jagah nahi mili.** Ek hi example par; har input par best fit jeete ye zaroori nahi.`,
  points:[
    `**Analogy:** bus ki seat-block booking: ek saath baithne wale group ko lagatar seats chahiye.`,
    `**First fit (asli):** 212 -> 500 (bacha 288), 417 -> 600 (bacha 183), 112 -> 288 wala hissa, 426 -> kuch nahi.`,
    `**Best fit (asli):** 212 -> 300, 417 -> 500, 112 -> 200, 426 -> 600: sab placed.`,
    `**Worst fit (asli):** 212 -> 600 (bacha 388), 417 -> 500, 112 -> 388, 426 -> kuch nahi.`,
    `**Bache hue holes (first fit):** 100, 176, 200, 300, 183.`,
    `**Seekh:** is example par best fit ne sab 4 rakhe, first aur worst ne 3; ek example se niyam nahi.`,
    `**Speed:** first fit aam taur par tez (jaldi ruk jata; aam parichay, maine nahi napa).`,
    `**Khatra:** chhote-chhote bekaar holes (agla page: fragmentation).`,
    `**Paging se tulna:** paging me lagatar jagah ki zaroorat nahi (agle pages).`,
    `**Seema:** mera example 5 partitions, 4 processes; asli OS ka allocator nahi.`,
    `**Nahi chalaya:** badi random workloads, asli allocator benchmark. **Verify karo.**`,
    `**Galtiyan:** (1) **Best fit ko hamesha behtar maanna.** (2) **Bacha hua hole list me wapas jodna bhool jana.** (3) **Fit ka matlab "kam se kam jitna chahiye" ulta lena.** (4) **Mere ek example ko saabit maan lena.** (5) **Total free se sochna (lagatar zaroori).**`
  ],
  code:{demo:false, src:`# My Python simulation. free partitions [100,500,200,300,600], processes [212,417,112,426]
first fit: 212->500, 417->600, 112->288(rest of 500), 426 -> NOT placed ; holes left [100,176,200,300,183]
best fit : 212->300, 417->500, 112->200, 426->600  (all placed)         ; holes left [100,83,88,88,174]
worst fit: 212->600, 417->500, 112->388, 426 -> NOT placed             ; holes left [100,83,200,300,276]`, note:NOTE},
  mistakes:[
    `**Best fit ko hamesha behtar maanna.** Ek hi example, sabke liye nahi.`,
    `**Total free se sochna.** Lagatar jagah chahiye: 426 ke liye 600 chahiye tha.`],
  quiz:[
    {q:`Mere example me best fit ne kya kiya?`, a:`**Sab 4 processes rakh liye.**`},
    {q:`Worst fit kya chunta?`, a:`**Sabse bada hole.**`}],
  recap:`Bus seat analogy, first fit, best fit, worst fit, bache holes, seekh, speed, khatra, paging, seema, nahi chalaya, galtiyan.`,
  can:[`Teeno fits haath se chala sakte ho.`, `Lagatar allocation ki dikkat samjha sakte ho.`]},

{ i:2, icon:'frame', title:'Fragmentation — internal, external, compaction',
  hook:`Internal fragmentation: diye hue block ke andar bekaar bacha hissa. External: bahar chhote-chhote bekaar holes. **Mera toy simulation (1000 unit memory, 400 random alloc/free, blocks 5-40 unit): 140 unit khaali par 19 alag holes me, sabse bada hole sirf 23 unit; yaani 140 maangne wali request fail, bada se bada 23 hi mil sakta.** **Internal ka hisaab: 10,001 byte ka process 4096-byte pages me 3 pages (12,288 byte) lega: 2,287 byte bekaar (arithmetic).** Compaction (sabko ek taraf khiskana) maine nahi chalaya.`,
  points:[
    `**Analogy:** thali me 3 roti ki jagah 4 de di (internal); parking me chhoti-chhoti khaali jagahein par badi gaadi nahi aa sakti (external).`,
    `**Internal (hisaab):** 10,001 byte / 4096 = 2.44 pages -> 3 pages; 12,288 - 10,001 = 2,287 byte bekaar.`,
    `**External (mera toy):** 1000 me 140 khaali, 19 holes, sabse bada 23.`,
    `**Seekh:** total free (140) kaafi hone par bhi lagatar (23) nahi.`,
    `**Mera toy ke niyam:** random 55% alloc / 45% free, size 5-40, first-fit jaisa placement; asli workload nahi.`,
    `**Compaction:** sab blocks ek taraf khiskao, ek bada hole bane; kharcha: copy aur address badalna (aam parichay; maine nahi chalaya).`,
    `**Paging se:** external fragmentation nahi (frame barabar size ke), par internal rehti.`,
    `**Page size trade-off:** bada page = zyada internal waste, chhota = badi page table (aam parichay).`,
    `**Mera hisaab:** 4096 page: ek process ka ausat waste aadha page ~2048 byte (aam kahavat; maine napa nahi).`,
    `**Seema:** ek random seed ka toy.`,
    `**Nahi chalaya:** compaction, asli allocator ka fragmentation napna. **Verify karo.**`,
    `**Galtiyan:** (1) **Internal aur external ko ulta samajhna.** (2) **Total free ko kaafi maanna.** (3) **Compaction ko muft maanna.** (4) **Paging me external bhi maanna.** (5) **Mere ek seed ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# My toy (1000 units, 400 random alloc/free)
free = 140 units in 19 holes ; largest hole = 23  -> a request for 30 fails even though 140 units are free
# Internal fragmentation (arithmetic): 10001 bytes in 4096-byte pages -> 3 pages = 12288 bytes ; waste = 2287
# Not run: compaction`, note:NOTE},
  mistakes:[
    `**Total free ko kaafi maanna.** Mere toy me 140 free par sabse bada hole 23.`,
    `**Internal aur external ko ulta samajhna.** Internal block ke andar, external bahar.`],
  quiz:[
    {q:`Mere toy me external fragmentation?`, a:`**140 free, 19 holes, sabse bada 23.**`},
    {q:`10,001 byte, 4096 page: internal waste?`, a:`**2,287 byte (3 pages = 12,288).**`}],
  recap:`Thali analogy, internal hisaab, external toy, seekh, toy niyam, compaction, paging se, page size, ausat, seema, nahi chalaya, galtiyan.`,
  can:[`Internal fragmentation nikaal sakte ho.`, `External fragmentation samjha sakte ho.`]},

{ i:3, icon:'table', title:'Paging — page table, frames, address translation',
  hook:`Paging me logical memory barabar "pages" me, RAM "frames" me tukdon me; page table batati ki kaun si page kis frame me. **Asli: is VM par page size 4096. Mere pagemap test me virtual page 23146515097 ka frame 0x11b045 mila (touch ke baad), aur address 0x...99123 ka offset 0x123.** **Hisaab: 48-bit virtual / 4 KB = 2^36 pages; flat page table me 8 byte entry = 512 GiB (isliye multi-level, agla page).**`,
  points:[
    `**Analogy:** kitaab ka index: chapter (page number) se asli panna (frame) milta.`,
    `**Page size (asli):** getconf PAGESIZE = 4096.`,
    `**Translation:** VA = (page number, offset); frame = page_table[page number]; PA = frame * 4096 + offset.`,
    `**Mera asli data:** page 23146515097 -> frame 0x11b045 (touch ke baad), offset 0x123 -> PA = 0x11b045 * 4096 + 0x123 = 0x11b045123.`,
    `**Present bit:** touch se pehle 0 (frame nahi); fault par kernel frame deta (demand paging).`,
    `**Hisaab (48 bit):** 2^48 / 2^12 = 2^36 pages; x 8 byte = 2^39 byte = 512 GiB flat table.`,
    `**Isliye:** sirf jitna use ho utna table banao: multi-level (agla page).`,
    `**Internal fragmentation:** paging me aakhri page adhoori (pichhla page).`,
    `**Protection bits:** read/write/execute alag (maps me r-xp, rw-p pichhle chapter me dikha).`,
    `**Seema:** maine page table ka kernel-structure nahi dekha, sirf pagemap.`,
    `**Nahi chalaya:** page table walk ka hardware trace, huge pages. **Verify karo.**`,
    `**Galtiyan:** (1) **Page aur frame ko ek samajhna.** (2) **Offset badal dena.** (3) **Flat table ko chhota maanna.** (4) **Frame number ko seedha address maanna (4096 se guna).** (5) **Mere ek mapping ko fixed maan lena.**`
  ],
  code:{demo:false, src:`# Translation (4 KB pages)
VA 0x563a3ca99123 = page 23146515097, offset 0x123
frame (pagemap, after touch) = 0x11b045  ->  PA = 0x11b045 * 4096 + 0x123 = 0x11b045123
# Flat table size for 48-bit VA: 2^36 pages x 8 bytes = 2^39 bytes = 512 GiB  (arithmetic)`, note:NOTE},
  mistakes:[
    `**Frame number ko seedha address maanna.** Pehle 4096 se guna, phir offset.`,
    `**Page aur frame ko ek samajhna.** Page virtual, frame physical.`],
  quiz:[
    {q:`Physical address kaise banta?`, a:`**frame * page size + offset.**`},
    {q:`48-bit VA, 4 KB page: flat table ka size?`, a:`**2^36 entries x 8 byte = 512 GiB.**`}],
  recap:`Index analogy, page size, translation, mera data, present bit, 48-bit hisaab, isliye, internal, protection, seema, nahi chalaya, galtiyan.`,
  can:[`Address translation haath se kar sakte ho.`, `Flat page table ka size nikaal sakte ho.`]},

{ i:4, icon:'zap', title:'TLB — hit ratio and effective access time numericals',
  hook:`TLB ek chhota tez cache hai jo haali page-to-frame mappings yaad rakhta. **Hisaab (mera Python): TLB 20 ns, memory 100 ns: hit ratio 80% par EAT 140 ns, 98% par 122 ns, aur bina TLB 200 ns.** **Mera asli latency test (random access, 4 KB pages): pages badhne par access time 3.8 ns (16 pages) se ~57-72 ns (65,536 pages) tak; par ye TLB ka akela saboot nahi: cache effect mila hua hai aur do run ke numbers alag aaye (jaise 4096 pages par 23.7 ns vs 45.7 ns).**`,
  points:[
    `**Analogy:** phone ki speed-dial: har baar poori contact list nahi khangalni.`,
    `**EAT formula (meri):** EAT = h x (t_tlb + t_mem) + (1-h) x (t_tlb + 2 x t_mem) (single-level).`,
    `**Numerical 1:** t_tlb 20, t_mem 100, h 0.8: 0.8 x 120 + 0.2 x 220 = 140 ns.`,
    `**Numerical 2:** h 0.98: 0.98 x 120 + 0.02 x 220 = 122 ns.`,
    `**Bina TLB:** 2 x 100 = 200 ns.`,
    `**Mera latency test (asli):** 16 pages 3.78 ns, 64: 3.81, 256: 6.28, 1024: 10.18, 4096: 23.70, 16384: 41.54, 65536: 71.86 ns.`,
    `**Dobara chalaya:** 4096: 45.65, 16384: 46.57, 65536: 57.32 ns: pehle run se alag: noisy.`,
    `**Pehla (galat) version:** har access page ke offset 0 par: cache set conflicts: usse bhi numbers badle (4096 pages par 44 ns, 65536 par 107-124 ns).`,
    `**Seekh:** pages ke saath latency badhi, par TLB aur cache dono ka asar mila hua; TLB akela nahi dikha.`,
    `**Seema:** 2 CPU VM; TLB size maine nahi pata kiya.`,
    `**Nahi chalaya:** perf se TLB miss counters, huge pages ka TLB par asar. **Verify karo.**`,
    `**Galtiyan:** (1) **TLB miss me ek hi memory access ginna (2 lagte).** (2) **Mere latency steps ko TLB ka saboot maan lena.** (3) **Hit ratio ko 100% maan lena.** (4) **Ek run se nateeja.** (5) **TLB time bhulna.**`
  ],
  code:{demo:false, src:`# EAT (single-level page table): t_tlb=20 ns, t_mem=100 ns
EAT = h*(20+100) + (1-h)*(20+2*100)   ->  h=0.80: 140 ns | h=0.98: 122 ns | no TLB: 200 ns
// My latency test (C): one random cache line per page, 4 KB pages (THP off): ns/access
// 16:3.78  64:3.81  256:6.28  1024:10.18  4096:23.70  16384:41.54  65536:71.86   (2nd run: 4096:45.65 16384:46.57 65536:57.32)
// NOT a clean TLB measurement: cache effects mixed in, runs differ`, note:NOTE},
  mistakes:[
    `**TLB miss me ek hi memory access ginna.** Page table ke liye extra access bhi.`,
    `**Mere latency steps ko TLB ka saboot maan lena.** Cache effect aur noise mila hua.`],
  quiz:[
    {q:`t_tlb 20, t_mem 100, h 0.8: EAT?`, a:`**140 ns.**`},
    {q:`Mera TLB test kyu saaf nahi?`, a:`**Cache effect mila hua, aur do run ke numbers alag aaye.**`}],
  recap:`Speed-dial analogy, EAT formula, numerical 1, numerical 2, bina TLB, mera latency test, dobara, galat version, seekh, seema, nahi chalaya, galtiyan.`,
  can:[`EAT numericals solve kar sakte ho.`, `Apne measurement ki seema pehchaan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
