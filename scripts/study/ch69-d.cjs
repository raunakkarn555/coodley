// Stage 4.6 · Chapter c4-6-4 Segment Tree & Fenwick Tree · topics 12-13 (interview)
const NOTE = 'Ye interview-advice "mera tareeka" hai, naapi hui cheez nahi; interviewer ki pasand alag ho sakti. Numbers asli g++ 13.3 -O2 run ke hain, ms aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'mic', title:'Interview: Segment tree vs Fenwick tree — which would you pick?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **sirf jod (ya aisa operation jiska ulta ho) aur point update to BIT (chhota code, kam memory); min/max/gcd, range update ya aur zyada soch chahiye to segment tree.** Asli (n = 10 lakh, 10 lakh mixed ops): **BIT 72.0 ms (build milakar), iterative segment tree 77.2 ms, jawab barabar**; **memory: BIT n + 1 long long ~8 MB, iterative segment tree 16.0 MB, recursive (4n) 32.0 MB**; **BIT O(n) build n = 50 lakh par 34.6 ms.**`,
  points:[
    `**Jawab ka dhaancha:** **(1) kaunsa operation, (2) update ka prakar, (3) chunav, (4) ek asli number.**`,
    `**BIT chuno jab:** **jod/XOR jaise invertible operation, point update + prefix/range query, ya range add + point query.**`,
    `**Segment tree chuno jab:** **min/max/gcd, ya range update + range query (lazy), ya node par kuch bhi jama karna.**`,
    `**Asli speed (n = 10 lakh, 10 lakh ops):** **BIT 72.0 ms, iterative segment tree 77.2 ms; yaani sum ke liye dono lagbhag barabar.**`,
    `**Memory (asli hisaab):** **BIT n + 1 long long ~8 MB; iterative segment tree 2n, 16.0 MB; recursive 4n, 32.0 MB.**`,
    `**Code ki lambai:** **BIT ~10 line; segment tree zyada, lazy aur zyada.** Interview me samay kam ho to ye bhi ek wajah.`,
    `**Build:** **BIT O(n) build n = 50 lakh par 34.6 ms; segment tree n = 10 lakh par 8.8 ms (alag n, seedhi tulna nahi).**`,
    `**Do-BIT ka jaal:** **range add + range sum do BIT se ho jaata (asli 3000 par 0 mismatch), par logic nazuk; lazy segment tree zyada seedhi soch.**`,
    `**Mera tareeka:** **pehle poocho "sirf sum hai ya min/max bhi, range update hai kya?"; sum + point update par BIT, baaki par segment tree.**`,
    `**Follow-up taiyari:** **"sparse table kab?" static array aur sirf min/max/gcd; agla page.**`,
    `**Galtiyan:** (1) **Min par BIT chalana.** (2) **Chhote sawal par lazy segment tree.** (3) **Speed ka farq badha-chadha ke batana (asli sum par barabar).** (4) **0-index par BIT.** (5) **Recursive tree me 2n size.** (6) **Bina operation poochhe chunav.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// n=1e6, 1e6 mixed ops: BIT 72.0 ms | iterative segtree 77.2 ms (same answers)
// memory: BIT ~8 MB | iterative segtree 16.0 MB | recursive 4n 32.0 MB ; BIT O(n) build n=5e6 34.6 ms
// sum + point update            -> BIT
// min/max/gcd, range update     -> segment tree (lazy for range update + range query)
// static, min/max/gcd only      -> sparse table`, note:NOTE},
  mistakes:[
    `**Min par BIT chalana.** BIT ko ulta chahiye (jod jaise); min ke liye segment tree.`,
    `**Sum par speed ka bada farq batana.** Asli me 72.0 vs 77.2 ms, lagbhag barabar.`],
  quiz:[
    {q:`BIT kab, segment tree kab?`, a:`**BIT: jod + point update. Segment tree: min/max/gcd ya lazy range update.**`},
    {q:`Asli me sum par kaun tez?`, a:`**Lagbhag barabar (72.0 vs 77.2 ms).**`}],
  recap:`Dhaancha, BIT, segment tree, speed, memory, code, build, do-BIT, mera tareeka, follow-up, galtiyan.`,
  can:[`BIT aur segment tree me chunav kar sakte ho.`, `Wajah asli numbers se de sakte ho.`]},

{ i:13, icon:'mic', title:'Interview: When is a sparse table better than a segment tree?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **array static ho (updates nahi) aur operation idempotent (min, max, gcd) ho aur queries bahut ho to sparse table: query O(1).** Asli (n = 10 lakh, 1 crore range-min queries): **sparse 232.6 ms, iterative segment tree 1209.4 ms (jawab barabar)**; **par build sparse 21.2 ms aur 80.0 MB, segment tree 2.6 ms aur 8.0 MB.** Sum par sparse ka overlap trick galat (24 vs sahi 15).`,
  points:[
    `**Jawab ka dhaancha:** **(1) static ya updates, (2) idempotent ya nahi, (3) queries ki ginti, (4) memory.**`,
    `**Sparse table jeete jab:** **static array, min/max/gcd, bahut queries.**`,
    `**Asli queries (1 crore, n = 10 lakh):** **sparse 232.6 ms, iterative segment tree 1209.4 ms; ~5 guna tez.**`,
    `**Chhoti range (asli, <= 16):** **sparse 120.1 ms, segment tree 269.0 ms; fark kam (~2 guna).**`,
    `**Kab nahi (updates):** **ek badlav par poora table dobara banana; segment tree me O(log n).**`,
    `**Kab nahi (sum):** **overlap do baar ginta; sum idempotent nahi (asli 24 vs 15). Static sum ke liye prefix sum.**`,
    `**Memory ki keemat (asli):** **n = 10 lakh par 20 levels, ~80.0 MB (int) vs segment tree 8.0 MB.**`,
    `**Build ki keemat (asli):** **21.2 ms vs 2.6 ms.** Kam queries ho to build hi bhari.`,
    `**Break-even soch:** **queries bahut kam ho to segment tree/seedhi loop; bahut zyada ho to sparse.** Maine break-even ka ek number nahi naapa.`,
    `**Mera tareeka:** **pehle poocho "updates hain? sum hai?" phir bolo "static min/max par sparse, warna segment tree, sum par prefix/BIT".**`,
    `**Galtiyan:** (1) **Sparse table par updates.** (2) **Sum par sparse overlap.** (3) **Memory 80 MB ko bhoolna.** (4) **Kam queries par sparse.** (5) **Speed ka daava bina asli number.** (6) **lg table bhoolna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2, n=1e6
// 1e7 range-min queries: sparse 232.6 ms | segtree 1209.4 ms ; short (<=16): 120.1 | 269.0 ms
// build: sparse 21.2 ms, ~80.0 MB | segtree 2.6 ms, 8.0 MB ; overlap trick for SUM: 24 (true 15)
// static + min/max/gcd + many queries -> sparse table
// updates, or sum                       -> segment tree / BIT / prefix sum`, note:NOTE},
  mistakes:[
    `**Sum par sparse table ka overlap trick.** Asli me 24 aaya, sahi 15.`,
    `**Memory aur build ki keemat chhodna.** Asli me 80.0 MB aur 21.2 ms vs 8.0 MB aur 2.6 ms.`],
  quiz:[
    {q:`Sparse table kab behtar?`, a:`**Static array, idempotent operation, bahut queries.**`},
    {q:`Uski keemat?`, a:`**O(n log n) memory/build aur updates nahi.**`}],
  recap:`Dhaancha, jeete, asli queries, chhoti, updates, sum, memory, build, break-even, mera tareeka, galtiyan.`,
  can:[`Sparse table vs segment tree ka jawab de sakte ho.`, `Keemat aur shart bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
