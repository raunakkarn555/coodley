// Stage 4.4 · Chapter c4-4-3 Recursion & Backtracking · topics 6-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'combinations-c-n-k-choose-k-from-n-without-repeats', icon:'grid', title:'Combinations — C(n,k) — choose k from n without repeats',
  hook:`n me se k chunna (kram matter nahi): **C(n, k).** Backtracking me **start index** se repeat rokte hain. Asli me **C(30, 25): bina pruning 1,07,37,09,893 node, pruning ke saath sirf 7,36,281**; **C(20, 10) = 1,84,756: 6,16,666 vs 3,52,716 node**; aur **Combination Sum (dohraya ja sakta) DP se 3000 par 0 mismatch.**`,
  points:[
    `**Combination vs permutation:** **combination me {1,2} aur {2,1} ek.** **start index se sirf aage ke elements chuno.**`,
    `**Template:** [[void bt(int start) { if (cur.size() == k) { save; return; } for (i = start; i <= n; i++) { push i; bt(i + 1); pop; } }]]`,
    `**Asli ginti:** **C(20, 10) = 1,84,756 combinations (dono tareeko se barabar).**`,
    `**Pruning (asli):** **agar bacha hua hissa (n - i + 1) zaroori (k - cur.size()) se kam ho to ruk jao: i <= n - (k - cur.size()) + 1.**`,
    `**Nodes ki ginti (asli):** **C(20, 10): bina pruning 6,16,666, pruning ke saath 3,52,716.** **C(30, 25): bina pruning 1,07,37,09,893, pruning ke saath 7,36,281 (~1,458x kam).**`,
    `**Seekh:** **pruning se jawab wahi (1,42,506 dono me), kaam bahut kam.** **k bada ho to fayda zyada.**`,
    `**Combination Sum I (candidates dobara le sakte):** **sorted candidates; bt(j, rem) me agla bhi j se hi (repeat allowed).** **c[j] > rem par break.**`,
    `**Asli sahi hai (Sum I):** **3000 random (1-5 alag candidates, target 1-15) par jawab ki ginti coin-change "ways" DP se barabar aur har combination ka jod target: 0 mismatch.**`,
    `**Combination Sum II (har ek ek baar, duplicate candidates):** **sorted; agla j + 1 se; same level par j > i aur c[j] == c[j - 1] par skip.**`,
    `**Asli sahi hai (Sum II):** **3000 random (1-8 candidates, target 1-14) par bitmask-set brute se barabar: 0 mismatch.**`,
    `**Time:** **O(C(n, k) * k) jawab banane me.** **Sirf ginti chahiye to DP / nCk formula (backtracking nahi).**`,
    `**Galtiyan:** (1) **start ke bajaye 1 se shuru (permutations ban jaati).** (2) **Pruning ki seema galat (jawab chhoot jaate).** (3) **Sum II me skip shart.** (4) **Sum I me j + 1 (repeat band ho jaata).** (5) **Candidates sort na karna (break kaam nahi karta).** (6) **Ginti ke liye poora backtracking.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// C(20,10)=184,756 : nodes no-prune 616,666 | prune 352,716 ; C(30,25)=142,506 : nodes 1,073,709,893 | 736,281
// Combination Sum I vs coin-change DP 3000 : mismatch 0 ; Sum II vs bitmask-set brute 3000 : mismatch 0

void combine(int n, int k, int start, vector<int>& cur, vector<vector<int>>& out) {
    if ((int)cur.size() == k) { out.push_back(cur); return; }
    int limit = n - (k - (int)cur.size()) + 1;           // pruning
    for (int i = start; i <= limit; i++) {
        cur.push_back(i);
        combine(n, k, i + 1, cur, out);
        cur.pop_back();
    }
}
void sumII(vector<int>& c, int i, int rem, vector<int>& cur, vector<vector<int>>& out) {   // c sorted
    if (rem == 0) { out.push_back(cur); return; }
    for (int j = i; j < (int)c.size() && c[j] <= rem; j++) {
        if (j > i && c[j] == c[j - 1]) continue;         // duplicate skip
        cur.push_back(c[j]);
        sumII(c, j + 1, rem - c[j], cur, out);           // har ek baar
        cur.pop_back();
    }
}`, note:NOTE},
  mistakes:[
    `**Combinations me start index ke bajaye har baar 1 se loop.** Tab {1,2} aur {2,1} dono aate (permutations).`,
    `**Pruning na lagana.** Asli C(30, 25) par bina pruning 1,07,37,09,893 nodes lage aur pruning ke saath sirf 7,36,281.`],
  quiz:[
    {q:`Combination me repeat kaise rokte?`, a:`**start index: agla element i + 1 se, taaki pehle ke elements dobara na aaye.**`},
    {q:`Combination Sum II me duplicate?`, a:`**Sorted; same level par j > i aur c[j] == c[j - 1] par skip; agla j + 1 se.**`}],
  recap:`Combination vs permutation, template, asli ginti, pruning, nodes (asli), seekh, Sum I, Sum I sahi, Sum II, Sum II sahi, time, galtiyan.`,
  can:[`Combinations aur Combination Sum I/II likh sakte ho.`, `Pruning ka asar asli node ginti se dikha sakte ho.`]},

{ i:7, slug:'constraint-satisfaction-n-queens-sudoku-solver-word-search-prune-invalid-branches-early', icon:'crown', title:'Constraint satisfaction — N-Queens, Sudoku solver, word search — prune invalid branches early',
  hook:`Jahan **niyam (constraints)** hon: har kadam par niyam todne wale vikalp wahin kaat do. Asli me **N-Queens (n = 8) 92, (n = 12) 14,200 solutions**; **n = 10: saari 10! permutations banakar check 25.9 ms, backtracking-pruning 1.79 ms, bitmask 0.24 ms**; aur **Sudoku (hard) me smart "kam candidate wala cell pehle" ne placements 49,558 se 10,101 kiye, par mere code me time 4.0 se 23.4 ms ho gaya.**`,
  points:[
    `**Idea:** **ek ek variable (row/cell) par vikalp chuno; niyam todne wala vikalp turant chhodo.** **Poora jawab ban-ne se pehle hi galat shakha kaat do.**`,
    `**N-Queens:** **n x n board par n queens, koi do ek row/column/diagonal me nahi.** **Row-by-row: har row me ek queen; column aur dono diagonals ke liye boolean array.**`,
    `**Diagonal ka index:** **r + c (ek diagonal), r - c + n - 1 (doosri).**`,
    `**Asli solutions (n = 4..12):** **2, 10, 4, 40, 92, 352, 724, 2680, 14200 (sab known ginti se barabar).**`,
    `**Asli nodes (array-pruning):** **n = 8: 2,057; n = 10: 35,539; n = 12: 8,56,189.**`,
    `**Pruning ka asli fayda:** **n = 10: saari 10! permutations banakar check 25.9 ms; backtracking (array) 1.79 ms; bitmask 0.24 ms.** **n = 12: array 48.39 ms, bitmask 4.91 ms.**`,
    `**Bitmask N-Queens:** **cols, d1, d2 ko bits me; available = ~(cols | d1 | d2); sabse neeche ka set bit chuno.** **Bahut tez (n = 12 par 4.91 ms).**`,
    `**Sudoku solver:** **pehla khaali cell dhoondo; 1-9 me jo row/col/box ke niyam na tode, rakho, recursion, wapas hatao.**`,
    `**Asli Sudoku (ek mushkil maana jaane wala puzzle):** **naive (pehla khaali cell): 49,558 placements, 4.0 ms; MRV (kam candidate wala cell pehle): 10,101 placements, 23.4 ms.** **Dono ne sahi (valid) hal nikala.**`,
    `**Seekh (honest):** **MRV placements ghatata (~5x), par mere code me har cell ke candidates har baar dobara ginne se time badh gaya.** **Fayda tab dikhta jab candidates ko incremental sambhaalo.** **Asli easy puzzle: naive 4,208 placements 0.30 ms; MRV 51 placements 0.08 ms.**`,
    `**Word Search:** **board par shabd: har cell se DFS, visited mark/unmark, galat akshar par turant ruko.** **(Pichhle chapter me per-word DFS vs trie ke asli numbers.)**`,
    `**Galtiyan:** (1) **Saare vikalp banakar baad me check (asli 25.9 vs 1.79 ms).** (2) **Diagonal index galat.** (3) **Unmark bhoolna (visited / board).** (4) **Sudoku box ka index (r / 3 * 3).** (5) **Heuristic ko bina naape tez maan lena (asli time badh gaya).** (6) **Pehla solution milne par rukna bhoolna jab ek hi chahiye.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// N-Queens solutions n=4..12 : 2 10 4 40 92 352 724 2680 14200 (known) ; n=12 : array pruning 48.39 ms | bitmask 4.91 ms
// n=10 : all-permutations-then-check 25.9 ms | pruning 1.79 ms | bitmask 0.24 ms
// Sudoku hard : naive 49,558 placements 4.0 ms | MRV 10,101 placements 23.4 ms (my recompute-candidates code)

long long queens(int n, int full, int cols, int d1, int d2) {       // bitmask
    if (cols == full) return 1;
    long long cnt = 0;
    int avail = full & ~(cols | d1 | d2);
    while (avail) {
        int b = avail & -avail; avail -= b;
        cnt += queens(n, full, cols | b, ((d1 | b) << 1) & full, (d2 | b) >> 1);
    }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Saare vikalp banakar baad me check karna.** Asli N-Queens n = 10 par saari permutations banakar check 25.9 ms laga, pruning wale backtracking me 1.79 ms.`,
    `**Heuristic (jaise MRV) ko bina naape tez maan lena.** Asli Sudoku me placements 49,558 se 10,101 hue par mere implementation me time 4.0 se 23.4 ms ho gaya.`],
  quiz:[
    {q:`N-Queens me row-by-row kyon?`, a:`**Har row me ek hi queen hoti; isse row-niyam apne aap pure; bas column aur do diagonals check.**`},
    {q:`Diagonal ka index?`, a:`**r + c aur r - c + n - 1 (alag-alag diagonal ke liye).**`}],
  recap:`Idea, N-Queens, diagonal, asli solutions, nodes, pruning fayda (asli), bitmask, Sudoku, asli Sudoku, seekh (honest), Word Search, galtiyan.`,
  can:[`N-Queens aur Sudoku backtracking se likh sakte ho.`, `Pruning aur heuristic ke asli fayde-nuksaan bata sakte ho.`]},
];
