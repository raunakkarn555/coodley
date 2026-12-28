// Stage 4.4 · Chapter c4-4-5 Dynamic Programming · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'list', title:'1D DP — Fibonacci, Climbing Stairs, House Robber, Coin Change, Min Cost Climbing',
  hook:`1D DP me **state ek hi number** hota (index ya amount) aur table ek line. Paanch classic sawal: **Fibonacci, Climbing Stairs, House Robber, Coin Change, Min Cost Climbing Stairs.** Asli me **House Robber brute-force subsets se 3000 par 0 mismatch**, **Climbing Stairs aur Min Cost Climbing brute recursion se 3000 par 0 mismatch**, aur **coin change DP BFS se 3000 par 0 mismatch (greedy 794 baar galat).**`,
  points:[
    `**Fibonacci:** @@f(n) = f(n-1) + f(n-2)@@, **base f(0)=0, f(1)=1.** **Sirf pichhle do chahiye.**`,
    `**Climbing Stairs:** **n seedhi, ek ya do chadho: tareeke @@dp[n] = dp[n-1] + dp[n-2]@@.** **Asli: brute recursion se 3000 par 0 mismatch (wahi Fibonacci).**`,
    `**House Robber:** **padosi ghar nahi loot sakte, max paisa.** **@@dp[i] = max(dp[i-1], dp[i-2] + a[i])@@: i-wa ghar chhodo ya loot lo.**`,
    `**Asli sahi (House Robber):** **3000 random arrays (n <= 12, saare valid subsets brute) par 0 mismatch.**`,
    `**Coin Change (min coins):** @@dp[a] = min(dp[a - c] + 1)@@ **har coin c par.** **Asli: BFS se 3000 random par 0 mismatch; A = 10 lakh par 16.5 ms.**`,
    `**Greedy fail (asli):** **coin change me greedy 3000 me 794 baar galat.** **DP chahiye.**`,
    `**Min Cost Climbing Stairs:** **har seedhi par cost; ek ya do chadho; top par pahuncho.** **@@dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])@@.** **Asli: brute recursion se 3000 par 0 mismatch.**`,
    `**Space:** **Fibonacci/Stairs/Robber me sirf pichhle do, isliye O(1) space (do variable).**`,
    `**Base case dhyan:** **n = 0, 1 par alag; coin change me dp[0] = 0.**`,
    `**Kram:** **index chhote se bade.**`,
    `**Pattern:** **"pichhle kuch states se aaj ka state" = 1D DP.**`,
    `**Galtiyan:** (1) **House Robber me circle (II) ka alag base na samajhna.** (2) **Coin change me greedy.** (3) **dp[0] galat.** (4) **n = 0, 1 par crash.** (5) **Overflow bade n par (Fibonacci long long).** (6) **Min cost me "top" kahan hai ye galat.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// house robber vs brute subsets 3000 : mismatch 0 ; climbing stairs vs brute 3000 : 0 ; min cost climbing vs brute 3000 : 0
// coin change dp vs BFS 3000 : 0 (greedy wrong in 794)

int rob(vector<int>& a) {
    int p = 0, q = 0;                  // p = i-2, q = i-1 tak ka best
    for (int x : a) { int r = max(q, p + x); p = q; q = r; }
    return q;
}`, note:NOTE},
  mistakes:[
    `**Coin change me greedy.** Asli me 3000 random sets me 794 baar DP se alag (galat) jawab.`,
    `**Base case bhoolna.** n = 0 ya 1 par dp[n-2] jaisa index crash ya galat de sakta.`],
  quiz:[
    {q:`House Robber ka transition?`, a:`**dp[i] = max(dp[i-1], dp[i-2] + a[i]).**`},
    {q:`Climbing Stairs kis se judta?`, a:`**Fibonacci.**`}],
  recap:`Fibonacci, Stairs, Robber, sahi (asli), Coin Change, greedy fail (asli), Min Cost, space, base case, kram, pattern, galtiyan.`,
  can:[`Paanchon 1D sawal ka transition likh sakte ho.`, `Space O(1) tak le ja sakte ho.`]},

{ i:5, icon:'grid', title:'2D DP — Unique Paths, Minimum Path Sum, Edit Distance, Longest Common Subsequence',
  hook:`2D DP me **state do number** (jaise grid ki row-column, ya do strings ke index). Table ek grid jaisa. Asli me **Unique Paths DP binomial C(m+n-2, m-1) se 2000 par 0 mismatch**, **Min Path Sum brute se 3000 par 0**, **Edit Distance brute recursion se 3000 par 0**, **LCS saare subsequences ke brute se 3000 par 0**; aur **LCS 5000x5000: poori table 147.8 ms (100 MB), sirf do rows 57.7 ms (40 KB).**`,
  points:[
    `**Unique Paths:** **m x n grid, sirf neeche/daayen: @@dp[i][j] = dp[i-1][j] + dp[i][j-1]@@.** **Asli: binomial C(m+n-2, m-1) se 2000 par 0 mismatch.**`,
    `**Minimum Path Sum:** **@@dp[i][j] = g[i][j] + min(dp[i-1][j], dp[i][j-1])@@.** **Asli: brute DFS se 3000 par 0 mismatch.**`,
    `**Edit Distance:** **do string, insert/delete/replace ki kam se kam ginti.** **Agar akshar barabar: @@dp[i][j] = dp[i-1][j-1]@@; warna 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).**`,
    `**Asli sahi (Edit Distance):** **3000 random jodiyon (length <= 7, alphabet 3) par brute recursion se 0 mismatch.**`,
    `**Edit Distance base:** **@@dp[0][j] = j@@ aur @@dp[i][0] = i@@.**`,
    `**LCS:** **barabar akshar: @@dp[i][j] = dp[i-1][j-1] + 1@@; warna max(dp[i-1][j], dp[i][j-1]).**`,
    `**Asli sahi (LCS):** **3000 random jodiyon (length <= 8) par saare subsequences wale brute se 0 mismatch.**`,
    `**Asli time/space (LCS 5000x5000):** **poori (n+1)x(n+1) table 147.8 ms, 100 MB; sirf do rows 57.7 ms, 40 KB; dono ka jawab 3243.**`,
    `**Kram:** **row-by-row, har row left-to-right; dependency upar/left/upar-left.**`,
    `**Time:** **O(m * n).** **String ke liye 5000x5000 = 2.5 crore cells.**`,
    `**Galtiyan:** (1) **Base row/column galat.** (2) **String index aur table index me off-by-one (i-1).** (3) **Edit distance me replace cost bhoolna.** (4) **LCS (subsequence) ko substring se milana.** (5) **Bade strings par poori table (asli 100 MB).** (6) **Grid me obstacle ko 0 na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// unique paths vs C(m+n-2,m-1) 2000 : 0 ; min path sum vs brute 3000 : 0 ; edit distance vs brute 3000 : 0 ; LCS vs brute subsequences 3000 : 0
// LCS 5000x5000: full table 147.8 ms, 100 MB | two rows 57.7 ms, 40 KB ; both 3243

int editDistance(const string& a, const string& b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> d(n + 1, vector<int>(m + 1));
    for (int i = 0; i <= n; i++) d[i][0] = i;
    for (int j = 0; j <= m; j++) d[0][j] = j;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            d[i][j] = a[i-1] == b[j-1] ? d[i-1][j-1]
                    : 1 + min({d[i-1][j], d[i][j-1], d[i-1][j-1]});
    return d[n][m];
}`, note:NOTE},
  mistakes:[
    `**Edit Distance ka base row/column bhoolna.** dp[0][j] = j aur dp[i][0] = i ke bina sab galat.`,
    `**Bade strings par poori table rakhna.** Asli 5000x5000 par 100 MB, do rows 40 KB me wahi jawab 3243.`],
  quiz:[
    {q:`LCS ka transition?`, a:`**Akshar barabar to dp[i-1][j-1] + 1, warna max(dp[i-1][j], dp[i][j-1]).**`},
    {q:`2D DP ka time?`, a:`**O(m * n), cells ki ginti.**`}],
  recap:`Unique Paths, Min Path Sum, Edit Distance, sahi (asli), base, LCS, sahi (asli), asli time/space, kram, time, galtiyan.`,
  can:[`Teen-chaar classic 2D sawal ka transition likh sakte ho.`, `Table ka kram aur base sahi rakh sakte ho.`]},

{ i:6, icon:'package', title:'0/1 Knapsack — include or exclude each item',
  hook:`0/1 Knapsack: **har item ya to lo ya chhodo (ek hi baar).** Bag ki capacity W, max value chahiye. State = **(kitne item dekhe, bachi capacity).** Asli me **1D (ulte loop) knapsack brute-force subsets se 3000 par 0 mismatch**; **loop seedha (aage se) chalaya to 3000 me 2347 baar jawab brute se alag**; aur **n = 1000, W = 1 lakh: 2D table 324.1 ms (400 MB), 1D array 111.2 ms (400 KB), jawab same 369854.**`,
  points:[
    `**Idea:** **item i ke do raaste: chhodo (dp[i-1][j]) ya lo (dp[i-1][j - w] + v).** **Dono me max.**`,
    `**2D transition:** @@dp[i][j] = max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])@@.`,
    `**1D me kam:** **sirf pichhli row chahiye, isliye ek array, par j ulta (bade se chhota) chalao.**`,
    `**Asli sahi hai:** **1D (ulta loop) 3000 random cases (n <= 10, W <= 25) par saare subsets wale brute se barabar: 0 mismatch.**`,
    `**Seedha loop galat (asli):** **j chhote se bade chalaya to 3000 me 2347 baar jawab alag.** **Wajah: ek item kai baar ginta (wo unbounded ban jaata).**`,
    `**Asli time/space (n = 1000, W = 1,00,000):** **2D: 324.1 ms, 400 MB. 1D: 111.2 ms, 400 KB. Jawab dono me 369854.**`,
    `**Time:** **O(n * W).** **W bada (jaise 1e9) ho to ye tareeka nahi chalta (pseudo-polynomial).**`,
    `**Pehchan:** **"har cheez ek baar, limit tak, max/count" = 0/1 knapsack.**`,
    `**Variants:** **subset sum, partition equal subset sum, target sum.**`,
    `**Base:** **dp[0][j] = 0 (koi item nahi to value 0).**`,
    `**Galtiyan:** (1) **1D me j seedha chalana (asli 2347/3000 galat).** (2) **Weight > capacity par index negative.** (3) **W bahut bada par table.** (4) **0/1 aur unbounded ko ek samajhna.** (5) **Value aur weight ulta.** (6) **Poori 2D table jab 1D chal jaati (400 MB vs 400 KB).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 1D (backward) knapsack vs brute subsets 3000 : mismatch 0 ; forward loop differs from brute in 2347 of 3000
// n=1000 W=1e5: 2D 324.1 ms (400 MB) | 1D 111.2 ms (400 KB) ; both 369854

vector<int> dp(W + 1, 0);
for (int i = 0; i < n; i++)
    for (int j = W; j >= w[i]; j--)            // ulta: ek item ek hi baar
        dp[j] = max(dp[j], dp[j - w[i]] + v[i]);
int best = dp[W];`, note:NOTE},
  mistakes:[
    `**1D knapsack me j ko seedha (chhote se bade) chalana.** Asli me 3000 me 2347 baar jawab galat, kyunki item kai baar gin jaata.`,
    `**W bahut bada ho phir bhi table banana.** Time/space O(n * W) hai, isliye W bada ho to ye tareeka nahi.`],
  quiz:[
    {q:`1D knapsack me j kis disha me?`, a:`**Bade se chhote (ulta), taaki ek item ek hi baar gine.**`},
    {q:`Time?`, a:`**O(n * W).**`}],
  recap:`Idea, 2D transition, 1D, sahi (asli), seedha loop galat (asli), asli time/space, time, pehchan, variants, base, galtiyan.`,
  can:[`0/1 knapsack 2D aur 1D likh sakte ho.`, `Ulte loop ka kaaran bata sakte ho.`]},

{ i:7, icon:'infinity', title:'Unbounded knapsack — coin change, rod cutting — use item multiple times',
  hook:`Unbounded: **har item kitni bhi baar le sakte ho.** Coin change aur rod cutting iske udaharan. 1D array me **j ab chhote se bade (seedha) chalta**, jisse ek item dobara-dobara ginta. Asli me **rod cutting DP brute se 3000 par 0 mismatch**; **coin ways me coin-bahar loop 11 combinations, coin-andar loop 218 orders (A = 11, {1,2,5})**; aur 0/1 me **seedha loop galat** wahi loop yahan sahi.`,
  points:[
    `**Fark 0/1 se:** **item dobara le sakte, isliye transition me "ab bhi wahi item" jaayez.**`,
    `**1D loop:** **j chhote se bade: @@dp[j] = max(dp[j], dp[j - w] + v)@@.** **dp[j - w] me wahi item pehle se shamil ho sakta.**`,
    `**Rod cutting:** **length n ki rod, har tukde ke daam p[k]; max kamai.** **@@dp[j] = max(dp[j - k] + p[k])@@ k = 1..j.**`,
    `**Asli sahi (rod cutting):** **3000 random price lists (n <= 10) par brute recursion se 0 mismatch.**`,
    `**Coin change (min):** **wahi unbounded, min ke saath.** **Pichhle page me BFS se 3000 par 0 mismatch.**`,
    `**Coin ways ka kram (asli):** **A = 11, coins {1,2,5}: coin bahar, amount andar = 11 (combinations); amount bahar, coin andar = 218 (orders).**`,
    `**Yaad rakhne ka niyam:** **combinations chahiye to item bahar wala loop; orders chahiye to amount bahar.**`,
    `**0/1 se tulna (asli):** **wahi knapsack seedha loop se chalaya to 3000 me 2347 baar 0/1 ka jawab galat; unbounded me wahi sahi.**`,
    `**Time:** **O(n * W).**`,
    `**Initial:** **max wale me 0; min wale me INF aur dp[0] = 0; ways me dp[0] = 1.**`,
    `**Galtiyan:** (1) **0/1 aur unbounded ka loop disha ulta karna.** (2) **Combinations ko orders se milana (asli 11 vs 218).** (3) **INF + 1 overflow.** (4) **Rod cutting me tukda 0 length.** (5) **Item ke weight 0 par infinite loop jaisa.** (6) **dp[0] galat.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// rod cutting vs brute 3000 : mismatch 0
// ways A=11 {1,2,5}: coin-outer = 11 combinations | amount-outer, coin-inner = 218 orders

vector<long long> dp(n + 1, 0);                  // rod cutting
for (int j = 1; j <= n; j++)
    for (int k = 1; k <= j; k++)
        dp[j] = max(dp[j], dp[j - k] + price[k]);`, note:NOTE},
  mistakes:[
    `**Combinations aur orders ka loop kram ulta karna.** Asli A = 11, {1,2,5} par 11 (combinations) vs 218 (orders).`,
    `**0/1 aur unbounded ka loop disha mila dena.** 0/1 me j ulta, unbounded me seedha.`],
  quiz:[
    {q:`Unbounded me j kis disha me?`, a:`**Seedha (chhote se bade), taaki item dobara use ho sake.**`},
    {q:`Combinations ke liye loop?`, a:`**Coin bahar, amount andar.**`}],
  recap:`Fark, 1D loop, rod cutting, sahi (asli), coin change, ways kram (asli), niyam, 0/1 tulna (asli), time, initial, galtiyan.`,
  can:[`Unbounded knapsack likh sakte ho.`, `Combinations aur orders ka kram chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
