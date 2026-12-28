// Stage 4.3 · Chapter c4-3-1 Arrays & Strings · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'array-manipulation-rotate-reverse-merge-sorted-arrays-dutch-national-flag', icon:'repeat', title:'Array manipulation — rotate, reverse, merge sorted arrays, Dutch National Flag',
  hook:`Array ke **chaar bunyaadi jod-tod**: **ghumana (rotate), ulta karna (reverse), do sorted ko milana (merge), teen rang me baantna (Dutch flag).** Asli me **rotate n=80,000: naive 213 crore moves (162.9 ms) vs teen-reverse 0.060 ms**; **Dutch flag n=40 lakh: 32.6 ms vs std::sort 74.7 ms.**`,
  points:[
    `**Reverse (in-place):** @@l = 0, r = n-1; while (l < r) swap(a[l++], a[r--]);@@ **O(n), O(1).** **Aadhe kadam swap ke.** **Std: reverse(a.begin(), a.end()).**`,
    `**Rotate right by k (a[i] -> i+k):** **pehle k = k % n.** **Teen-reverse trick: poora ulta, phir pehle k ulte, phir baaki n-k ulte.** **Asli me 1..7 aur k=3: 5 6 7 1 2 3 4.**`,
    `**Asli rotate ginti (k = n/3):** **n=20,000: naive (k baar ek-ek khiskana) 13,33,13,334 moves, 10.9 ms vs teen-reverse 0.014 ms.** **n=40,000: 53,33,06,667, 41.9 ms vs 0.027 ms.** **n=80,000: 213,32,53,334, 162.9 ms vs 0.060 ms.** **Teeno tareeke (naive, 3-reverse, std::rotate, extra array) ka natija barabar.**`,
    `**Tareeke ka hisaab:** **naive O(n x k), O(1).** **Extra array O(n), O(n) (asli me 0.171 ms n=80,000).** **Teen-reverse O(n), O(1).** **std::rotate bhi O(n), O(1).**`,
    `**Rotate kyon chalta:** **ulta karne se pichhle k element aage aa jaate, par ulte kram me; dono hisse alag-alag ulte karne se apna sahi kram wapas.** **A B ka ulta = B' A'; phir har ek ko seedha karo to B A.**`,
    `**Merge two sorted arrays (A me peeche jagah, B alag):** **PEECHE se bharo: i = m-1, j = n-1, w = m+n-1; bada wala w par.** **Kyon peeche se: A ke aage ke elements abhi kaam ke, overwrite ho jaate.** **O(m+n), O(1).**`,
    `**Asli merge:** **m = n = 5 lakh (kul 10 lakh) par peeche se merge 5.03 ms, std::merge ke natija se barabar.** **Aage se insert karte hue (2000 + 2000) 20,04,636 element-moves lage: ek ek insert O(n) hai.**`,
    `**Dutch National Flag (0, 1, 2 ko alag karo, ek pass):** **lo, mid, hi.** **a[mid] == 0: swap(a[lo++], a[mid++]); == 1: mid++; == 2: swap(a[mid], a[hi--]) (mid nahi badhta, kyonki aaya hua naya element jaancha nahi).** **O(n), O(1).** **Asli me 2,0,2,1,1,0 -> 0 0 1 1 2 2.**`,
    `**Asli Dutch ginti (0/1/2 random):** **n=10 lakh: 6.61 ms, 6,66,142 swaps vs std::sort 13.04 ms.** **n=20 lakh: 13.64 ms vs 33.48 ms; n=40 lakh: 32.59 ms vs 74.68 ms.** **Natija sorted ke barabar.**`,
    `**Counting-sort se tulna:** **0/1/2 ginkar likhna bhi O(n), do pass.** **Dutch flag ek pass aur in-place, interview ka classic.**`,
    `**Kab kya:** **k ghumana: 3-reverse.** **Do sorted array: merge (peeche se agar jagah di).** **Kuch categories me baantna (partition): Dutch flag / quick sort ka partition.** **Pichhle chapter ke two pointers hi yeh sab.**`,
    `**Edge cases:** **k = 0 ya k % n = 0, n = 1, khali, k > n, left rotate (k -> n-k), B khali ya A ke saare elements B se bade.**`,
    `**Galtiyan:** (1) **k % n bhoolna (k > n par out-of-range).** (2) **Left aur right rotate ulta.** (3) **Merge aage se karna (overwrite).** (4) **Dutch flag me 2 wale swap ke baad mid++ karna.** (5) **Naive rotate ko "kaafi hai" maanna.** (6) **Reverse ki range galat (n-k ke baad wala hissa).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; rotate right by k = n/3
// n       naive moves           naive ms | 3-reverse ms | std::rotate ms | extra array ms
// 20000      133,313,334          10.9   |   0.014      |   0.014        |  0.036
// 40000      533,306,667          41.9   |   0.027      |   0.035        |  0.073
// 80000    2,133,253,334         162.9   |   0.060      |   0.056        |  0.171
// {1..7}, k=3 -> 5 6 7 1 2 3 4
// merge peeche se n+m=1e6 : 5.03 ms (std::merge se match)
// Dutch flag n=1e6 : 6.61 ms vs sort 13.04 ; n=4e6 : 32.59 vs 74.68 ms

k %= n;
reverse(a.begin(), a.end());
reverse(a.begin(), a.begin() + k);
reverse(a.begin() + k, a.end());

int i = m - 1, j = n - 1, w = m + n - 1;
while (j >= 0) { if (i >= 0 && A[i] > B[j]) A[w--] = A[i--]; else A[w--] = B[j--]; }

int lo = 0, mid = 0, hi = n - 1;
while (mid <= hi) {
    if (a[mid] == 0) swap(a[lo++], a[mid++]);
    else if (a[mid] == 1) mid++;
    else swap(a[mid], a[hi--]);
}`, note:NOTE},
  mistakes:[
    `**Rotate me k % n na karna.** k >= n par index bahar nikalta ya bekaar chakkar lagte; asli me naive k = n/3 par bhi n=80,000 par 213 crore moves lage, teen-reverse 0.060 ms.`,
    `**Dutch flag me 2 wale swap ke baad bhi mid++ kar dena.** hi se aaya element abhi jaancha nahi hota; mid ruka rehna chahiye.`],
  quiz:[
    {q:`Array ko k jagah ghumane ka O(n) time O(1) space tareeka?`, a:`**Teen reverse: poora, phir pehle k, phir baaki n-k** (k %= n). Asli me n=80,000 par 0.060 ms vs naive 162.9 ms.`},
    {q:`Sorted merge (A me jagah) peeche se kyon?`, a:`**Aage se karne par A ke abhi kaam wale elements overwrite ho jaate**; peeche ki jagah khaali hoti hai, isliye O(m+n), O(1).`}],
  recap:`Reverse, rotate (3-reverse), asli ginti, tareeke ka hisaab, rotate kyon, merge peeche se, asli merge, Dutch flag, asli Dutch ginti, counting se tulna, kab kya, edge cases, galtiyan.`,
  can:[`Rotate, reverse, in-place merge aur Dutch flag O(n) me likh sakte ho.`, `Har ek ke edge cases aur off-by-one pakad sakte ho.`]},

{ i:1, slug:'matrix-problems-rotate-90-spiral-order-diagonal-traversal-set-matrix-zeroes', icon:'grid', title:'Matrix problems — rotate 90°, spiral order, diagonal traversal, set matrix zeroes',
  hook:`Grid ke chaar classic: **90 degree ghumana**, **ghonghe jaisa spiral chalna**, **tirchhi (diagonal) patti me chalna**, aur **ek zero se poori row-column zero.** Asli me **rotate n=2000 in-place 5.11 ms vs extra matrix 13.98 ms**; **spiral 2000 random aakaar par har cell theek ek baar (0 galat)**; **set zeroes O(1) space version 5000 random jaanch me extra-array wale se 0 mismatch.**`,
  points:[
    `**Rotate 90° clockwise (n x n, in-place):** **pehle transpose (a[i][j] <-> a[j][i], j > i), phir har row ko reverse.** **O(n²), O(1).** **Asli 3x3 (1..9): {7,4,1}, {8,5,2}, {9,6,3}.**`,
    `**Doosra tareeka (extra matrix):** @@o[j][n-1-i] = a[i][j]@@ **O(n²) space.** **Asli me n=2000: in-place 5.11 ms vs extra 13.98 ms (n=500: 0.22 vs 0.46; n=1000: 1.31 vs 2.21).** **Dono ka natija barabar.**`,
    `**Anti-clockwise:** **transpose + columns ulta, ya pehle rows ulta phir transpose.** **180°: dono taraf reverse.**`,
    `**Spiral order (m x n):** **chaar seema top, bottom, left, right.** **Upar ki row (left -> right), top++; daayi column (top -> bottom), right--; agar top <= bottom: neeche ki row (right -> left), bottom--; agar left <= right: baayi column (bottom -> top), left++.**`,
    `**Spiral ke do "agar" kyon:** **ek row ya ek column wale grid me ghoomte hue wahi cell dobara na likhi jaaye.** **Asli: 3x4 par 1 2 3 4 8 12 11 10 9 5 6 7; 1x4 par 1 2 3 4; 3x1 par 1 2 3; 3x3 par 1 2 3 6 9 8 7 4 5.**`,
    `**Spiral jaanch (asli):** **2000 random aakaar (1..7 x 1..7) me har cell theek ek baar aayi: 0 failures.** **O(mn), O(1) extra (output ke alawa).**`,
    `**Diagonal traversal:** **ek hi diagonal par i + j = s (anti-diagonal).** **s = 0..R+C-2; har s ke liye i badhao, j = s - i; sahi range me ho to lo.** **Zigzag version me s ke even/odd par ulta.** **Asli 3x3 zigzag: 1 2 4 7 5 3 6 8 9.**`,
    `**Diagonal (main wali, i - j = d) ke liye:** **i - j sthir.** **Doosre sawal (diagonal sort, toeplitz) me yeh pehchaan.**`,
    `**Set Matrix Zeroes:** **jis cell me 0, uski poori row aur column 0.** **Seedha scan karte hue zero karna GALAT: naye banaye zero khud jaanch me aa jaate.** **Asli me 3x4 me do zero se naive tareeke ne 12 zero kar diye, sahi 8 hain.**`,
    `**Sahi (extra O(R + C)):** **pehle rows aur columns ke flags banao, phir ek aur pass me zero karo.** **O(1) space: pehli row aur pehli column ko hi flag-ghar banao, aur unke apne zero hone ke liye do alag bool (r0, c0).**`,
    `**Asli jaanch:** **O(1)-space version vs flags wala: 5000 random grid (1..6 x 1..6) me 0 mismatch.** **Sample 3x3 ({1,1,1},{1,0,1},{1,1,1}) -> {1,0,1},{0,0,0},{1,0,1}.**`,
    `**Matrix ke kaam ka dhyan:** **row-major me row-by-row chalna cache ke liye achha (column-by-column dheema, pichhle C++ chapter).** **Transpose me j > i hi chalao (warna do baar swap = wapas).**`,
    `**Galtiyan:** (1) **Transpose me poore j par swap (dobara ulta).** (2) **Spiral me do "agar" bhoolna (ek row/column par dobara).** (3) **Zero scan karte hue hi zero karna.** (4) **Pehli row/column ke apne zero ka alag dhyan na rakhna.** (5) **Rectangle (m != n) par in-place rotate lagana (naya shape chahiye).** (6) **Rows-columns (i, j) ulta.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// rotate 90: 1..9 3x3 -> {7,4,1},{8,5,2},{9,6,3}
// n     in-place ms | extra matrix ms
// 500      0.22     |   0.46
// 1000     1.31     |   2.21
// 2000     5.11     |  13.98
// spiral 3x4 -> 1 2 3 4 8 12 11 10 9 5 6 7 ; 2000 random: 0 failures
// diagonal zigzag 3x3 -> 1 2 4 7 5 3 6 8 9
// set zeroes : naive zeroing-in-scan 12 zeros (galat) vs 8 (sahi); O(1)-space vs flags: 0 mismatches / 5000

for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) swap(g[i][j], g[j][i]);
for (auto& row : g) reverse(row.begin(), row.end());

bool r0 = false, c0 = false;
for (int j = 0; j < C; j++) if (!m[0][j]) r0 = true;
for (int i = 0; i < R; i++) if (!m[i][0]) c0 = true;
for (int i = 1; i < R; i++) for (int j = 1; j < C; j++) if (!m[i][j]) m[i][0] = m[0][j] = 0;
for (int i = 1; i < R; i++) for (int j = 1; j < C; j++) if (!m[i][0] || !m[0][j]) m[i][j] = 0;
if (r0) for (int j = 0; j < C; j++) m[0][j] = 0;
if (c0) for (int i = 0; i < R; i++) m[i][0] = 0;`, note:NOTE},
  mistakes:[
    `**Set Matrix Zeroes me scan ke dauraan hi row-column zero karna.** Asli me 3x4 par aisa karne se 12 cell zero hue, sahi 8; pehle flags/markers lo, phir zero karo.`,
    `**Spiral me ek row ya ek column bachne par dobara cell likhna.** Neeche aur baayi taraf ke "agar top <= bottom" aur "agar left <= right" check zaroori hain (1x4 aur 3x1 par jaanch lo).`],
  quiz:[
    {q:`90° clockwise in-place rotate kaise?`, a:`**Transpose (j > i par swap), phir har row reverse.** O(n²) time, O(1) space; asli me n=2000 par 5.11 ms.`},
    {q:`Set Matrix Zeroes me O(1) space kaise?`, a:`**Pehli row aur pehli column ko flags banao, aur unke apne zero ke liye do bool (r0, c0).**`}],
  recap:`Rotate (transpose + reverse), extra matrix, anticlockwise, spiral, spiral ke agar, spiral jaanch, diagonal, main diagonal, set zeroes, O(1) space, jaanch, cache, galtiyan.`,
  can:[`Rotate 90, spiral, diagonal aur set zeroes bina galti ke likh sakte ho.`, `O(1) space ka tark samjha sakte ho.`]},

{ i:2, slug:'kadane-s-algorithm-maximum-subarray-o-n', icon:'trend', title:"Kadane's algorithm — maximum subarray O(n)",
  hook:`**Sabse bada lagataar hissa ka sum**, bas ek pass me. Idea: **"yahan khatam hone wali sabse achhi subarray" ya to naya shuru ya pichhli ko badhao.** Jaise **kamai ke dino me: pichhle dino ka khaata negative ho gaya to naya khaata kholo.** Asli me **n=8000: brute 3,20,04,000 jodi 19.8 ms vs Kadane 0.0086 ms, best 9465 dono me.**`,
  points:[
    `**Problem:** **integer array (negative bhi) me sabse bada lagataar sum.** **Brute: har (i, j) par sum => O(n²) (prefix se) ya O(n³).**`,
    `**Kadane:** @@cur = max(a[i], cur + a[i]); best = max(best, cur);@@ **cur = a[i] par KHATAM hone wali subarray ka best sum.**`,
    `**Sahi kyon:** **a[i] par khatam hone wali best subarray ya sirf a[i], ya (a[i-1] par khatam hone wali best) + a[i].** **Agar pichhla cur negative hai to use jodna ghatata hai, isliye max(a[i], ...) naya shuru karta.**`,
    `**Asli ginti (random -100..100):** **n=2000: brute 20,01,000 jodi, 1.31 ms vs Kadane 0.0021 ms, best 3228.** **n=4000: 80,02,000, 4.88 ms vs 0.0042 ms, best 7967.** **n=8000: 3,20,04,000, 19.81 ms vs 0.0086 ms, best 9465.** **Teeno me match.**`,
    `**Asli sample (-2,1,-3,4,-1,2,1,-5,4):** **best 6, subarray index 3..6 (4,-1,2,1).**`,
    `**Index bhi chahiye:** **jab naya shuru (a[i] > cur + a[i]) tab start = i; best badhe to (start, end) save.** **Asli me 3..6 mila.**`,
    `**Sabse badi galti — sab negative array:** **best ko 0 se shuru karoge to khali subarray ka 0 aa jaata.** **Asli me -3,-1,-2: galat version 0, sahi -1.** **best ko pehle element ya LLONG_MIN se shuru karo.**`,
    `**Overflow (asli):** **1,00,000 elements har ek 30,000: int sum -1294967296 (galat), long long 3,000,000,000.** **cur aur best long long.**`,
    `**Jaanch (asli):** **5000 random chhote array (-10..10, n <= 10) par Kadane aur brute ka best barabar, 0 mismatch.**`,
    `**Complexity:** **O(n) time, O(1) space, ek pass (streaming bhi chalega).**`,
    `**Circular array ka max subarray:** **max( normal Kadane, total - (min subarray) ).** **Asli {5,-3,5}: normal Kadane 7; total 7, sabse chhota subarray -3, to total - min = 10: jawab 10 (5 + 5, kinaare jod kar).** **Dhyan: sab negative ho to total - min = 0 galat; us case me normal hi.**`,
    `**Variations:** **max product subarray (max aur min dono rakho), max sum with at most one deletion, 2D max sum rectangle (Kadane + prefix), DP jaisa soch ("dp[i] = i par khatam").**`,
    `**Galtiyan:** (1) **Sab negative par 0 return.** (2) **int overflow.** (3) **cur ko kabhi 0 se reset karna par best ko galat initialise karna.** (4) **Index track karte hue strict/non-strict (> vs >=) ka dhyan na rakhna.** (5) **Brute ko O(n³) likhna aur "Kadane = prefix sum + min" ka rishta na jaanna.** (6) **Circular me sab-negative case.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; values -100..100
// n      brute pairs     brute ms | Kadane ms    | best (match)
// 2000     2,001,000       1.31   | 0.0021       | 3228
// 4000     8,002,000       4.88   | 0.0042       | 7967
// 8000    32,004,000      19.81   | 0.0086       | 9465
// {-2,1,-3,4,-1,2,1,-5,4} -> 6, index 3..6
// {-3,-1,-2} : galat (best=0 se shuru) 0 ; sahi -1 ;  random 5000: 0 mismatches
// 1e5 elements x 30000 : int sum -1294967296 ; long long 3000000000

long long cur = 0, best = LLONG_MIN;
for (int x : a) { cur = max((long long)x, cur + x); best = max(best, cur); }

// index ke saath
int s = 0, bs = 0, be = 0; long long cur2 = 0, best2 = LLONG_MIN;
for (int i = 0; i < n; i++) {
    if (a[i] > cur2 + a[i]) { cur2 = a[i]; s = i; } else cur2 += a[i];
    if (cur2 > best2) { best2 = cur2; bs = s; be = i; }
}`, note:NOTE},
  mistakes:[
    `**best ko 0 se shuru karna.** Sab negative array (-3,-1,-2) par asli me 0 aaya, jabki sahi jawab -1 hai; best ko LLONG_MIN ya a[0] se shuru karo.`,
    `**cur ya best ko int rakhna.** 1,00,000 elements (har ek 30,000) par int sum -1294967296 aaya; long long lo.`],
  quiz:[
    {q:`Kadane ka recurrence?`, a:`**cur = max(a[i], cur + a[i]); best = max(best, cur).** O(n), O(1); asli me n=8000 par 0.0086 ms vs brute 19.8 ms.`},
    {q:`Sab negative array par kya dhyan?`, a:`**best ko LLONG_MIN/a[0] se shuru karo**, 0 se nahi; (-3,-1,-2) par sahi -1.`}],
  recap:`Problem, Kadane, sahi kyon, asli ginti, sample, index, sab negative, overflow, jaanch, complexity, circular, variations, galtiyan.`,
  can:[`Kadane likh kar index sahit max subarray nikaal sakte ho.`, `Sab-negative aur overflow jaise edge cases sambhal sakte ho.`]},
];
