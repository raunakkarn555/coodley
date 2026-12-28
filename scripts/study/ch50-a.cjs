// Stage 4.2 · Chapter c4-2-3 Prefix Sum & Difference Array · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'prefix-sum-precompute-cumulative-sums-for-o-1-range-queries', icon:'trend', title:'Prefix sum — precompute cumulative sums for O(1) range queries',
  hook:`**Pehle ek baar "ab tak ka jod" likh lo, phir kisi bhi hisse ka jod ek ghatav se.** Jaise **passbook ka running balance: do tareekhon ke balance ghata do to beech ka kul kharcha.** Asli me **n=4 lakh, 20,000 queries: brute 267 crore jod (948 ms) vs prefix 2.9 ms (build + saare queries).**`,
  points:[
    `**Problem:** **array a aur bahut saare sawal "l se r tak ka sum?".** **Har baar jodna O(n) per query => q x n.**`,
    `**Prefix array:** **P[0] = 0; P[i+1] = P[i] + a[i].** **P[i] = pehle i elements ka sum (a[0..i-1]).** **Build O(n), extra space O(n).**`,
    `**Range sum [l, r] (dono shamil):** @@P[r+1] - P[l]@@ **Kyon: P[r+1] me 0..r ka jod; P[l] me 0..l-1 ka; ghatao to l..r bachta.**`,
    `**P[0] = 0 kyon:** **l = 0 par P[l] = P[0] ko "kuch nahi" banana hai, warna alag if lagana padega.** **Yeh ek sentinel hai.**`,
    `**Asli sample (-2,0,3,-5,2,-1):** **sum(0,2) = 1, sum(2,5) = -1, sum(0,5) = -3.** **Haath se jodo: -2+0+3 = 1 ✓; 3-5+2-1 = -1 ✓.**`,
    `**Asli ginti (q = 20,000 random range):** **n=1,00,000: brute 66,35,40,272 jod, 197.6 ms vs prefix (build + saari queries) 0.537 ms.** **n=2,00,000: 133,00,26,607 jod, 401.7 ms vs 1.259 ms.** **n=4,00,000: 267,89,84,857, 947.9 ms vs 2.927 ms.** **Teeno me sum ka match.**`,
    `**Complexity:** **build O(n), har query O(1), space O(n).** **q query ka kul O(n + q) vs brute O(n x q).** **Sirf ek hi query ho to prefix ka fayda nahi (O(n) build barabar).**`,
    `**Overflow (bahut zaroori):** **asli me n=1,00,000 elements har ek 1,00,000: int sum = 1410065408 (galat), long long = 10,000,000,000.** **Prefix array hamesha long long (jab values ya n bade).**`,
    `**0-indexed vs 1-indexed:** **P ki lambai n+1 rakho; query [l, r] 0-indexed ho to P[r+1] - P[l].** **LeetCode ke kai sawal "left, right inclusive" dete.**`,
    `**Sirf sum nahi:** **prefix XOR (range XOR = P[r+1] ^ P[l]), prefix count (kitne vowels), prefix product (zero ka dhyan), prefix max (par range ke liye nahi chalta).** **Jo operation ulta ho sake (sum <-> ghatav, XOR <-> XOR) wahi range-query banata.**`,
    `**Max/min range nahi:** **max ka "ulta" nahi hota, isliye prefix se range max nahi; uske liye sparse table / segment tree (aage ke chapters).**`,
    `**Mutable array:** **agar beech me a[i] badalta rahe to prefix har update par O(n) bigadta.** **Tab Fenwick / segment tree (aage).**`,
    `**Mulakat me kab socho:** **"bahut queries", "range sum", "subarray ka jod", "cumulative", "ab tak ka".** **Prefix sum + hash map = subarray sum sawal (4th page).**`,
    `**Galtiyan:** (1) **Prefix int me rakhna (overflow).** (2) **P[r] - P[l] likhna (off-by-one; sahi P[r+1] - P[l]).** (3) **P[0] = 0 bhoolna.** (4) **Ek hi query par prefix banana.** (5) **Array badalte rehne par bhi static prefix.** (6) **Range max par prefix lagana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; 20000 random queries
// n        brute adds         brute ms | prefix (build + all queries) ms
// 100000      663,540,272       197.6  |      0.537
// 200000    1,330,026,607       401.7  |      1.259
// 400000    2,678,984,857       947.9  |      2.927
// n=1e5, har a[i]=1e5 : int sum = 1410065408 ; long long = 10000000000

vector<long long> P(n + 1, 0);
for (int i = 0; i < n; i++) P[i + 1] = P[i] + a[i];
// sum of a[l..r] inclusive:
long long s = P[r + 1] - P[l];
// {-2,0,3,-5,2,-1}: (0,2)=1  (2,5)=-1  (0,5)=-3`, note:NOTE},
  mistakes:[
    `**Prefix array ko int me rakhna.** Asli me 1,00,000 elements (har ek 1,00,000) ka int sum 1410065408 aaya, sahi 10,000,000,000; long long lo.`,
    `**Range sum ko P[r] - P[l] likhna.** Sahi P[r+1] - P[l] (P[0] = 0 sentinel ke saath); chhote array par haath se jaanch lo.`],
  quiz:[
    {q:`Prefix sum se range sum kitne me aur kaise?`, a:`**O(1): P[r+1] - P[l]**, build O(n). Asli me n=4 lakh, 20,000 queries par 947.9 ms vs 2.9 ms.`},
    {q:`Range maximum prefix se kyon nahi nikalta?`, a:`**Max ka ulta (ghatav) nahi hota**; uske liye sparse table / segment tree.`}],
  recap:`Problem, prefix array, range formula, P[0]=0, asli sample, asli ginti, complexity, overflow, indexing, XOR/count, max nahi, mutable, kab socho, galtiyan.`,
  can:[`Prefix sum banakar O(1) range sum nikaal sakte ho.`, `Overflow aur off-by-one se bach sakte ho.`]},

{ i:1, slug:'2d-prefix-sum-sum-of-rectangle-in-o-1', icon:'grid', title:'2D prefix sum — sum of rectangle in O(1)',
  hook:`Wahi idea, ab **grid ke liye**: **(0,0) se (i,j) tak ke rectangle ka jod pehle se likh lo; kisi bhi rectangle ka sum chaar entry se.** Jaise **chaadar ka ek kona kaata aur teen hisse ghatana-jodna.** Asli me **n=2000 (40 lakh cell), 2000 queries: brute 89,18,27,468 cell (344 ms) vs build 18.9 ms + saare queries 0.069 ms.**`,
  points:[
    `**Problem:** **n x m grid aur bahut saare rectangle sum (r1, c1, r2, c2).** **Brute har query O(area).**`,
    `**Build:** @@P[i+1][j+1] = g[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]@@ **P[i][j] = upar-baayen i x j ke rectangle ka sum.** **(Upar wala + baayen wala - dono ka overlap + khud ka cell.)**`,
    `**Inclusion–exclusion kyon:** **P[i][j+1] aur P[i+1][j] dono me P[i][j] wala hissa shamil, isliye ek baar ghatana.** **Venn diagram jaisa.**`,
    `**Query (r1,c1)-(r2,c2):** @@P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]@@ **Bada rectangle - upar ki patti - baayi patti + dobara ghati hui kone ki jagah.**`,
    `**Asli sample (1..9 ka 3x3 grid):** **poora grid = 45; neeche-daayen 2x2 ((1,1)-(2,2)) = 5+6+8+9 = 28 ✓.**`,
    `**Asli ginti (2000 random queries, values -30..69):** **n=500: brute 5,55,35,710 cell, 27.9 ms vs build 0.84 ms (2,50,000 cell) + queries 0.0215 ms.** **n=1000: 22,10,65,297 cell, 108.4 ms vs build 6.25 ms + 0.0332 ms.** **n=2000: 89,18,27,468 cell, 344.3 ms vs 18.85 ms + 0.0690 ms.** **Sab me match.**`,
    `**Complexity:** **build O(n x m), query O(1), space O(n x m).** **q queries: O(nm + q).**`,
    `**Padding ka fayda:** **P ko (n+1) x (m+1) rakho, pehli row/column 0.** **Isse kinaare (r1 = 0 ya c1 = 0) ke liye if nahi lagana.**`,
    `**Overflow:** **n x m bade ho to long long (asli me long long P).**`,
    `**Use:** **Range Sum Query 2D, max sum rectangle (idea), image ka box-blur / integral image, matrix block sum, count ones in sub-grid.**`,
    `**Memory ka dhyan:** **vector<vector<ll>> 2001 x 2001 ~ 32 MB (8 byte).** **Bahut bade grid me int ya compress ka vichaar.**`,
    `**Update ho to:** **ek cell badalne par poora neeche-daayen hissa badalta (O(nm)).** **Tab 2D Fenwick.**`,
    `**Galtiyan:** (1) **Query me chaar me se ek term galat ya + - ulta.** (2) **Build me overlap P[i][j] ghatana bhoolna.** (3) **Row, column ko ulta (i, j) mix.** (4) **r2+1, c2+1 ki jagah r2, c2.** (5) **int overflow.** (6) **Bina padding ke kinaare par out-of-bounds.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; 2000 random rectangle queries
// n     brute cells        brute ms | build ms (cells)    | all queries ms
// 500      55,535,710        27.9   | 0.84  (250,000)     | 0.0215
// 1000    221,065,297       108.4   | 6.25  (1,000,000)   | 0.0332
// 2000    891,827,468       344.3   | 18.85 (4,000,000)   | 0.0690

vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        P[i+1][j+1] = g[i][j] + P[i][j+1] + P[i+1][j] - P[i][j];

long long rect = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];
// {{1,2,3},{4,5,6},{7,8,9}} : whole = 45 ; (1,1)-(2,2) = 28`, note:NOTE},
  mistakes:[
    `**Build me P[i][j] ghatana bhoolna (overlap ek baar zyada jud jaata).** Chhote 3x3 grid par haath se jaanch lo: poora 45 aur neeche-daayen 2x2 28 aana chahiye.`,
    `**Padding ke bina kinaare ki query (r1 = 0 ya c1 = 0).** (n+1) x (m+1) P me pehli row/column 0 rakho.`],
  quiz:[
    {q:`2D prefix sum ka query formula?`, a:`**P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]**, O(1). Build O(nm).`},
    {q:`Build me P[i][j] ghatana kyon?`, a:`**P[i][j+1] aur P[i+1][j] dono me wahi hissa hai, isliye ek baar ghatao** (inclusion–exclusion).`}],
  recap:`Problem, build, inclusion–exclusion, query, asli sample, asli ginti, complexity, padding, overflow, upyog, memory, update, galtiyan.`,
  can:[`2D prefix sum build aur rectangle query kar sakte ho.`, `Inclusion–exclusion ka tark samjha sakte ho.`]},

{ i:2, slug:'difference-array-range-updates-in-o-1-reconstruct-in-o-n', icon:'filter', title:'Difference array — range updates in O(1), reconstruct in O(n)',
  hook:`Prefix sum ka **ulta**: **range par "+v" ka kaam sirf do jagah likho, aakhir me ek pass me poora array bana lo.** Jaise **bus route: "stop 3 par v chadhe, stop 7 ke baad utre" likh do, phir har stop ki bheed ek ghoom me.** Asli me **n=4 lakh, 80,000 range-update: brute 1,06,64,92,1,728 kadam (2,106 ms) vs difference 1.14 ms.**`,
  points:[
    `**Problem:** **bahut saare "l se r tak sab me +v" aur ant me poora array chahiye.** **Brute har update par O(r-l).**`,
    `**Difference array d:** **d[i] = a[i] - a[i-1] (d[0] = a[0]).** **Prefix sum (sab d ko jodna) wapas a deta hai.** **Isliye d prefix sum ka ulta hai.**`,
    `**Update [l, r] += v:** @@d[l] += v; d[r+1] -= v;@@ **Do hi jagah badalni: O(1).** **Kyon: l se aage sab v zyada, r+1 se aage wapas utar do.**`,
    `**Reconstruct:** **s = 0; for i: s += d[i]; a[i] = s.** **O(n).** **Kul: q updates O(q) + O(n).**`,
    `**Asli sample (n=5, shuru sab 0):** **[1,3] me +5 aur [2,4] me +2 => 0 5 7 7 2.** **Haath se: index 1: 5; 2: 5+2 = 7; 3: 7; 4: 2 ✓.**`,
    `**Asli ginti (q = n/5 random update, value 1..10):** **n=1,00,000, q=20,000: brute 66,77,12,222 kadam, 111.0 ms vs difference 0.243 ms.** **n=2,00,000, q=40,000: 267,77,51,655, 444.2 ms vs 0.488 ms.** **n=4,00,000, q=80,000: 10,66,49,21,728, 2,105.7 ms vs 1.136 ms.** **Teeno me final array barabar (match).**`,
    `**d ki lambai n+1:** **r+1 = n par bhi likhna paye.** **Bhoolne par out-of-bounds.**`,
    `**Kab banaao:** **"range me add" ek ke baad ek, par beech me value padhni nahi hai, sirf ant me.** **Beech me bhi padhni ho to Fenwick/segment tree (lazy).**`,
    `**Misaal ke sawal:** **Corporate Flight Bookings, Car Pooling, Range Addition, meeting rooms (kitne ek saath).** **Intervals ki "kitne overlap" ginti.**`,
    `**Asli overlap misaal:** **10 lakh ki line par 5 lakh random interval ([l,r] me +1): sabse zyada overlap 2,50,336.** **Ek pass me, sort ya segment tree nahi.**`,
    `**Prefix aur difference ka rishta:** **prefix: static array par range QUERY.** **difference: range UPDATE, ant me ek query.** **Dono saath: range update + range query ke liye (do baar prefix / BIT).**`,
    `**2D difference (idea):** **rectangle +v ke liye 4 corner: d[r1][c1] += v; d[r1][c2+1] -= v; d[r2+1][c1] -= v; d[r2+1][c2+1] += v; phir 2D prefix.** **(Is page me yeh asli run nahi hua; verify karo.)**`,
    `**Galtiyan:** (1) **d[r+1] -= v bhoolna.** (2) **d ki lambai n (n+1 nahi).** (3) **Reconstruct me s = 0 se shuru na karna.** (4) **Update ke beech me a[i] padhna (abhi taiyar nahi).** (5) **int overflow jab bahut updates.** (6) **Shuruaati a ko d me badalna bhoolna (a[0] = d[0], d[i] = a[i]-a[i-1]).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; q = n/5 random updates
// n       q       brute steps          brute ms | difference ms (updates + rebuild)
// 100000  20000       667,712,222        111.0  |   0.243
// 200000  40000     2,677,751,655        444.2  |   0.488
// 400000  80000    10,664,921,728      2,105.7  |   1.136
// sample n=5: [1,3]+5 and [2,4]+2 -> 0 5 7 7 2 ; 5e5 intervals / 1e6 line : max overlap 250336

vector<int> d(n + 1, 0);
// har update (l, r, v):
d[l] += v; d[r + 1] -= v;
// ant me:
int s = 0;
for (int i = 0; i < n; i++) { s += d[i]; a[i] = s; }`, note:NOTE},
  mistakes:[
    `**d[r+1] -= v likhna bhool jaana.** Tab l ke baad poora array v se bhara rehta; sample (1,3)+5 par 0 5 5 5 5 aata, sahi 0 5 5 5 0.`,
    `**Update ke beech me a[i] padhne ki koshish.** Difference array ant me ek baar prefix jodkar hi sahi array deta hai.`],
  quiz:[
    {q:`Difference array me range update ki laagat aur reconstruct?`, a:`**Update O(1) (d[l] += v, d[r+1] -= v); reconstruct O(n) prefix sum.** Asli me n=4 lakh, 80,000 update par 2,106 ms vs 1.14 ms.`},
    {q:`Prefix aur difference me kya farq?`, a:`**Prefix: static par range query; difference: range update, ant me ek baar array.**`}],
  recap:`Problem, difference array, update, reconstruct, asli sample, asli ginti, n+1, kab, sawal, overlap misaal, rishta, 2D idea, galtiyan.`,
  can:[`Range updates ko difference array se O(1) me kar sakte ho.`, `Interval overlap jaise sawal ek pass me hal kar sakte ho.`]},
];
