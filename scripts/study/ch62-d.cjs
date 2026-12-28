// Stage 4.4 · Chapter c4-4-5 Dynamic Programming · topics 12-15
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'binary', title:'DP with bitmask — traveling salesman, assignment problems',
  hook:`Bitmask DP me **"kaun-kaun se items le liye" ek integer ke bits se likhte hain** (bit 1 = ho gaya). Isse **n! ki jagah 2^n * n^2** me kaam hota. Asli me **TSP bitmask saare orderings (permutations) se 2000 par 0 mismatch**, **Assignment problem permutations se 3000 par 0**; **n = 11 par permutations 36,28,800 orders 43.6 ms, bitmask 0.26 ms**; aur **TSP n = 20 par 352.6 ms (table ~83.9 MB).**`,
  points:[
    `**Bitmask:** **ek int ke i-wa bit = 1 to item i le liya.** **n <= ~20-22 tak chalta.**`,
    `**TSP:** **n shehar, har ek ko ek baar milkar shuru ke shehar par wapas, kam se kam kharch.** **State = (mask, last shehar).**`,
    `**TSP transition:** @@dp[mask | (1<<j)][j] = min(dp[mask][i] + w[i][j])@@ **j mask me nahi ho to.**`,
    `**Asli sahi (TSP):** **2000 random cases (n 2-8) par saare orderings brute se 0 mismatch.**`,
    `**Assignment problem:** **n kaam, n log, har ko ek kaam, min kul kharch.** **i-wa banda mask ke popcount se pehchaan: @@dp[mask | (1<<j)] = dp[mask] + c[i][j]@@.**`,
    `**Asli sahi (Assignment):** **3000 random cases (n <= 8) par saare permutations brute se 0 mismatch.**`,
    `**Asli time (n = 11):** **permutations 36,28,800 orders: 43.6 ms; bitmask 0.26 ms; jawab dono 178.**`,
    `**Asli time (TSP bitmask):** **n = 12: 0.6 ms, n = 16: 15.5 ms, n = 18: 72.8 ms, n = 20: 352.6 ms.** **Table n = 20 par ~83.9 MB.**`,
    `**Time/space:** **O(2^n * n^2) time, O(2^n * n) space.**`,
    `**Kab nahi:** **n 25+ ho to ye bhi bhaari; tab approximation ya doosre tareeke.**`,
    `**Bit tricks:** **(mask >> j) & 1 jaanch; mask | (1 << j) jodna; __builtin_popcount ginti.**`,
    `**Galtiyan:** (1) **1 << j int overflow bade j par.** (2) **Shuru ka mask/shehar galat.** (3) **Wapasi ka kharch bhoolna.** (4) **Table size n = 25 par memory khatam.** (5) **INF + w overflow.** (6) **Permutations bade n par (asli 11 par 43.6 ms, 12+ par aur bhaari).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// TSP bitmask vs permutations 2000 : 0 ; assignment bitmask vs permutations 3000 : 0
// n=11: permutations 43.6 ms (3,628,800 orders) | bitmask 0.26 ms ; TSP n=20: 352.6 ms (83.9 MB)

const int INF = 1e9; int F = 1 << n;
vector<int> dp((size_t)F * n, INF);
dp[1 * n + 0] = 0;                                   // shuru: sirf shehar 0
for (int m = 1; m < F; m++)
    for (int i = 0; i < n; i++) {
        int cur = dp[(size_t)m * n + i]; if (cur >= INF) continue;
        for (int j = 0; j < n; j++) if (!(m >> j & 1)) {
            int& x = dp[(size_t)(m | 1 << j) * n + j];
            x = min(x, cur + w[i][j]);
        }
    }`, note:NOTE},
  mistakes:[
    `**TSP me n! wale permutations lagana.** Asli n = 11 par permutations 43.6 ms, bitmask 0.26 ms; n bada ho to farq aur bhaari.`,
    `**n bada (25+) par bitmask table.** Memory aur time dono 2^n ke saath phoolte; n = 20 par hi 83.9 MB.`],
  quiz:[
    {q:`Bitmask DP me state?`, a:`**(mask = kaun se items ho gaye, aur last item).**`},
    {q:`Time?`, a:`**O(2^n * n^2).**`}],
  recap:`Bitmask, TSP, transition, sahi (asli), Assignment, sahi (asli), n = 11 time (asli), TSP time (asli), time/space, kab nahi, bit tricks, galtiyan.`,
  can:[`TSP bitmask DP likh sakte ho.`, `Bit tricks sahi use kar sakte ho.`]},

{ i:13, icon:'minimize', title:'Space optimization — rolling array, reduce 2D to 1D when possible',
  hook:`Zyadatar DP me **aaj ki row sirf pichhli row (ya do) par depend** karti. To poori table ki jagah **sirf do rows ya ek array** chalta. Asli me **LCS 5000x5000: poori table 100 MB, 147.8 ms; do rows 40 KB, 57.7 ms; jawab dono 3243**; **knapsack n = 1000, W = 1 lakh: 2D 400 MB 324.1 ms, 1D 400 KB 111.2 ms**; aur **House Robber n = 1 crore: array 75.4 ms (80 MB), do variable 9.7 ms, jawab same.**`,
  points:[
    `**Kyon:** **space bachti, aur cache me chhota data rehta isliye aksar time bhi kam (asli numbers neeche).**`,
    `**Rolling array:** **do rows (prev, cur) rakho; har row ke baad swap.**`,
    `**Asli (LCS 5000x5000):** **poori (n+1)x(n+1) table: 100 MB, 147.8 ms. Do rows: 40 KB, 57.7 ms. Dono ka jawab 3243.**`,
    `**2D se 1D (ek hi array):** **agar dp[i][j] sirf dp[i-1][j] aur dp[i-1][j-w] par depend (knapsack) to ek array, j ulta chalao.**`,
    `**Asli (knapsack n = 1000, W = 1,00,000):** **2D: 400 MB, 324.1 ms. 1D: 400 KB, 111.2 ms. Jawab 369854 dono me.**`,
    `**O(1) space (do variable):** **jab sirf pichhle ek-do cells chahiye (Fibonacci, House Robber).**`,
    `**Asli (House Robber n = 1 crore):** **array: 75.4 ms, 80 MB. Do variable: 9.7 ms. Jawab 294093855 dono.**`,
    `**Seema:** **path/actual solution rebuild karni ho to poori table ya parent info chahiye hoti.** **Space bachane se wo chali jaati.**`,
    `**Loop disha dhyan se:** **1D me disha galat to galat jawab (knapsack ulta, unbounded seedha).**`,
    `**Time same, space kam:** **time O(mn) hi rehta; sirf space O(n).**`,
    `**Kab karein:** **jab sirf value chahiye, ya memory limit tang ho.**`,
    `**Galtiyan:** (1) **1D me loop disha galat.** (2) **Rolling me swap ke baad purani row ko galat samajhna.** (3) **Path chahiye aur space kam kar di.** (4) **Row size m+1 ki jagah m.** (5) **In-place update me upar-baaye ka purana value kho dena (alag variable me rakho).** (6) **Optimization pehle, sahi jawab baad me.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// LCS 5000x5000: full table 147.8 ms (100 MB) | two rows 57.7 ms (40 KB) ; both 3243
// knapsack n=1000 W=1e5: 2D 324.1 ms (400 MB) | 1D 111.2 ms (400 KB) ; both 369854
// house robber n=1e7: array 75.4 ms (80 MB) | two variables 9.7 ms ; both 294093855

vector<int> prev(m + 1, 0), cur(m + 1, 0);
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++)
        cur[j] = a[i-1] == b[j-1] ? prev[j-1] + 1 : max(prev[j], cur[j-1]);
    swap(prev, cur);
}
int lcs = prev[m];`, note:NOTE},
  mistakes:[
    `**Space kam karte waqt loop ki disha galat kar dena.** Knapsack 1D me ulta, unbounded me seedha.`,
    `**Actual solution (path) chahiye aur table hata dena.** Rolling array me path wapas nahi banta.`],
  quiz:[
    {q:`LCS me kitni rows kaafi?`, a:`**Do (prev aur cur); asli 5000x5000 par 100 MB se 40 KB.**`},
    {q:`Fibonacci/House Robber me kitna space?`, a:`**O(1), do variable.**`}],
  recap:`Kyon, rolling array, LCS asli, 2D se 1D, knapsack asli, O(1), robber asli, seema, loop disha, time same, kab, galtiyan.`,
  can:[`Rolling array se space kam kar sakte ho.`, `2D ko 1D me badalte waqt disha sahi rakh sakte ho.`]},

{ i:14, icon:'list-checks', title:'NeetCode 150 — complete all problems categorized by pattern. Track on neetcode.io',
  hook:`Ye page **practice** ka reading-page hai. **LeetCode/NeetCode ka asli judge yahan NAHI chalaya;** NeetCode 150 ki poori list bhi yahan nahi di, **neetcode.io par dekhkar verify karo.** Yahan DP-pattern ke paanch sawalon ke solutions maine **brute se milakar** jaanche: **Decode Ways, Word Break, Partition Equal Subset Sum, Target Sum, Longest Palindromic Substring** — sab par **0 mismatch** (har ek 3000 random cases).`,
  points:[
    `**Kaise karein:** **pattern ke hisaab se karo, random nahi.** **Ek pattern ke 4-5 sawal ek ke baad ek.**`,
    `**DP ke patterns (is chapter ke):** **1D, 2D, knapsack (0/1 aur unbounded), subsequence, string, interval, tree, bitmask.**`,
    `**Decode Ways:** **"1226" ko A-Z me kitne tareeke.** **@@dp[i] = (ek ank valid ? dp[i-1] : 0) + (do ank 10-26 ? dp[i-2] : 0)@@.** **Asli: brute recursion se 3000 par 0 mismatch.**`,
    `**Word Break:** **string dictionary ke words me kat sakti?** **@@dp[i] = koi word w jahan dp[i - len(w)] aur s ka tukda w@@.** **Asli: brute se 3000 par 0 mismatch (942 me true).**`,
    `**Partition Equal Subset Sum:** **do barabar-jod wale hisse?** **Kul jod ka aadha target, 0/1 subset-sum.** **Asli: saare subsets brute se 3000 par 0.**`,
    `**Target Sum:** **+/- lagakar target?** **Subset-sum me badlo: (kul + target)/2.** **Asli: saare +/- combinations brute se 3000 par 0.**`,
    `**Longest Palindromic Substring:** **centre se failao (expand) ya dp[i][j].** **Asli: dono tareeke brute se 3000 par 0 mismatch.**`,
    `**Judge:** **LeetCode/NeetCode ka asli judge nahi chalaya; unke hidden tests par pass hone ka daawa nahi.**`,
    `**Track karna:** **neetcode.io par har sawal ke aage tick; kamzor pattern dubara.**`,
    `**Har sawal ke liye likho:** **state, transition, base, kram, time/space.** **Ye paanch cheezein.**`,
    `**Galtiyan:** (1) **Pattern pehchane bina seedha solution dekhna.** (2) **Solution padhna par khud na likhna.** (3) **Sirf example pass dekhkar sahi maan lena.** (4) **Ek hi pattern ke baar-baar sawal.** (5) **State likhe bina code.** (6) **Apne solution ko brute se na milana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode/NeetCode ka asli judge nahi chalaya)
// decode ways vs brute 3000 : 0 ; word break vs brute 3000 : 0 (942 true) ; partition equal subset vs brute 3000 : 0
// target sum (subset-sum reduction) vs brute 3000 : 0 ; longest palindromic substring (expand & dp) vs brute 3000 : 0

int numDecodings(const string& s) {
    int n = s.size(); vector<long long> d(n + 1, 0); d[0] = 1;
    for (int i = 1; i <= n; i++) {
        if (s[i-1] != '0') d[i] += d[i-1];
        if (i >= 2) { int x = (s[i-2]-'0') * 10 + (s[i-1]-'0'); if (x >= 10 && x <= 26) d[i] += d[i-2]; }
    }
    return d[n];
}`, note:NOTE},
  mistakes:[
    `**Sirf LeetCode example pass hone par solution sahi maan lena.** Yahan bhi apne random tests brute se milaye, par asli judge nahi chala.`,
    `**State, transition, base likhe bina seedha code likhna.** Galti pakadna mushkil ho jaata.`],
  quiz:[
    {q:`Target Sum ko kis sawal me badlte?`, a:`**Subset-sum: (kul + target)/2.**`},
    {q:`NeetCode list kahan?`, a:`**neetcode.io (yahan list nahi di; verify karo).**`}],
  recap:`Kaise karein, DP patterns, Decode Ways, Word Break, Equal Subset Sum, Target Sum, Palindromic Substring, judge, track, paanch cheezein, galtiyan.`,
  can:[`In paanchon sawalon ka pattern pehchan sakte ho.`, `Apne solution ko brute se milana jaante ho.`]},

{ i:15, icon:'message', title:'Interview: How do you approach a DP problem? Walk through coin change.',
  hook:`Interview me DP ka jawab **tareeke se** dena hota: **brute force se shuru, overlap dikhao, state aur transition likho, base case, kram, phir space.** Coin change par asli numbers: **greedy {1,3,4}, 6 par 3 (sahi 2)**; **top-down A = 1 lakh par theek, 3 lakh par segfault**; **bottom-up A = 10 lakh par 16.5 ms**; **DP BFS se 3000 par 0 mismatch.** Ye page ek **tayyari ka khaka** hai; asli interview me kya poochha jaayega uski guarantee nahi.`,
  points:[
    `**Step 1: sawal samjho.** **Input, output, limits (n kitna bada).** **Examples se check.**`,
    `**Step 2: brute force.** **Coin change: har coin try karo, recursion. Time exponential.**`,
    `**Step 3: overlap dikhao.** **Wahi chhota amount baar-baar (jaise fib ke fib(33)).** **Isliye DP.**`,
    `**Step 4: greedy kyon nahi.** **Asli: {1,3,4}, amount 6 par greedy 4+1+1 = 3 coin, sahi 3+3 = 2.** **3000 random sets me 794 baar greedy galat.**`,
    `**Step 5: state aur transition.** **state = amount a.** **dp[a] = min(dp[a - c] + 1) har coin c par.**`,
    `**Step 6: base case.** **dp[0] = 0; dp[a] = INF (na ban sake).** **Jawab INF ho to -1.**`,
    `**Step 7: top-down ya bottom-up.** **Bottom-up: a chhote se bade (asli A = 10 lakh par 16.5 ms).** **Top-down me gehrai ki seema (asli 3 lakh par segfault).**`,
    `**Step 8: jaanch.** **Chhote example haath se; asli me BFS se 3000 random par 0 mismatch.**`,
    `**Step 9: complexity.** **Time O(amount * coins); space O(amount).**`,
    `**Step 10: sudhaar ke sawal.** **"Kitne tareeke?" to coin bahar loop (combinations, asli 11), amount bahar (orders, asli 218).**`,
    `**Bolkar sochna:** **interviewer ko har step batao; chup rehkar likhna kam achha.**`,
    `**Galtiyan:** (1) **Seedha formula bolna bina brute se sochkar.** (2) **Greedy se shuru karna aur jaanche bina chhodna.** (3) **Base case bhoolna.** (4) **Complexity na batana.** (5) **Edge case (amount 0, jawab nahi) na sochna.** (6) **Space optimization ki zabardasti jab sawal na maange.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (interview ka khaka; asli interview ka sawal alag ho sakta)
// coin change: dp vs BFS 3000 : 0 ; greedy wrong in 794 of 3000 ; {1,3,4},6: dp 2, greedy 3
// bottom-up A=1e6: 16.5 ms ; top-down A=3e5 segfault

// 1) brute: solve(a) = 1 + min(solve(a - c)) 2) cache 3) table
vector<int> dp(A + 1, INF); dp[0] = 0;
for (int a = 1; a <= A; a++)
    for (int c : coins) if (c <= a && dp[a - c] < INF) dp[a] = min(dp[a], dp[a - c] + 1);
return dp[A] >= INF ? -1 : dp[A];`, note:NOTE},
  mistakes:[
    `**Seedha DP formula bolna bina brute force se soche.** Interviewer ko soch ka raasta dikhna chahiye: brute, overlap, state, transition.`,
    `**Greedy ko bina jaanche chhod dena ya apna lena.** Asli me {1,3,4}, 6 par greedy galat; ye ek counter-example dikhana achha.`],
  quiz:[
    {q:`DP problem ka pehla kadam?`, a:`**Brute force recursion likho, overlap dikhao.**`},
    {q:`Coin change ka time?`, a:`**O(amount * coins).**`}],
  recap:`Samjho, brute, overlap, greedy kyon nahi, state/transition, base, top-down/bottom-up, jaanch, complexity, "kitne tareeke", bolkar sochna, galtiyan.`,
  can:[`DP sawal ka tareeke se jawab de sakte ho.`, `Coin change poora samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
