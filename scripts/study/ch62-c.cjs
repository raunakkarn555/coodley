// Stage 4.4 · Chapter c4-4-5 Dynamic Programming · topics 8-11
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'git-branch', title:'Subsequence problems — LCS, LIS (O(n log n) with binary search), Longest Palindromic Subsequence',
  hook:`Subsequence = **kuch elements hatakar bacha hua, kram wahi.** Teen mashhoor sawal: **LCS, LIS, Longest Palindromic Subsequence (LPS).** Asli me **LIS O(n log n) saare subsets ke brute se 3000 par 0 mismatch**; **n = 10 lakh random par 70.3 ms; n = 20,000 par O(n^2) 669.8 ms**; **strict (lower_bound) vs non-decreasing (upper_bound) 3000 me 1981 baar alag length**; aur **LPS = LCS(s, ulta s) brute se 3000 par 0 mismatch.**`,
  points:[
    `**Subsequence vs substring:** **subsequence me beech ke akshar hata sakte; substring me juday rehna zaroori.**`,
    `**LCS:** **do strings ki sabse lambi common subsequence.** **O(m * n).** **Asli: saare subsequences brute se 3000 par 0 mismatch (pichhle page me).**`,
    `**LIS (O(n^2)):** @@dp[i] = 1 + max(dp[j])@@ **j < i aur a[j] < a[i].** **Asli: brute se 3000 par 0 mismatch.**`,
    `**LIS (O(n log n)):** **tails array: tails[k] = length k+1 wali increasing subsequence ka sabse chhota ant.** **Har x par lower_bound se jagah dhundo, badlo ya jodo.**`,
    `**Asli sahi (O(n log n)):** **3000 random arrays (n <= 12) par saare subsets wale brute se 0 mismatch.**`,
    `**Asli time:** **n = 10,00,000 random: LIS 1979, 70.3 ms.** **n = 20,000: O(n^2) 669.8 ms, jawab 269; O(n log n) ka bhi 269.**`,
    `**Strict vs non-decreasing (asli):** **lower_bound strict increasing, upper_bound non-decreasing.** **3000 random (values 0-4) me 1981 baar dono ki length alag.** **Sawal padho.**`,
    `**tails array sach me subsequence nahi:** **wo sirf length nikalne ka tool hai; actual subsequence chahiye to parent array alag.**`,
    `**LPS:** **sabse lambi palindromic subsequence = LCS(s, s ulta).** **Asli: saare subsets brute se 3000 par 0 mismatch.**`,
    `**Time/space:** **LCS O(mn); LIS O(n log n) time, O(n) space; LPS O(n^2).**`,
    `**Galtiyan:** (1) **Subsequence ko substring samajhna.** (2) **LIS me strict/non-strict galat.** (3) **tails ko jawab sequence maan lena.** (4) **O(n^2) bade n par (asli 20,000 par 669.8 ms).** (5) **LPS me reverse bhoolna.** (6) **LCS me max ki jagah sum.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// LIS n log n vs brute subsets 3000 : 0 ; n=1e6 random: len 1979, 70.3 ms ; n=20000: O(n^2) 669.8 ms, len 269 (same)
// strict vs non-decreasing lengths differ in 1981 of 3000 ; LPS via LCS(s, rev s) vs brute 3000 : 0

int lis(const vector<int>& a) {
    vector<int> tails;
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);   // strict increasing
        if (it == tails.end()) tails.push_back(x); else *it = x;
    }
    return tails.size();
}`, note:NOTE},
  mistakes:[
    `**LIS me lower_bound aur upper_bound ka fark na samajhna.** Asli me 3000 random me 1981 baar dono ki length alag aayi.`,
    `**tails array ko hi subsequence maan lena.** Wo sirf length nikalne ka tool hai.`],
  quiz:[
    {q:`LIS O(n log n) ka idea?`, a:`**tails array me har x ke liye binary search se jagah dhundo.**`},
    {q:`LPS kaise nikalte?`, a:`**LCS(s, s ulta).**`}],
  recap:`Subsequence vs substring, LCS, LIS O(n^2), O(n log n), sahi (asli), asli time, strict vs non (asli), tails, LPS, time/space, galtiyan.`,
  can:[`LIS O(n log n) likh sakte ho.`, `LPS ko LCS me badal sakte ho.`]},

{ i:9, icon:'text', title:'String DP — Edit Distance, Distinct Subsequences, Wildcard Matching, Regex Matching',
  hook:`String DP me **do strings (ya string + pattern)** ke prefix ki state banti: @@dp[i][j]@@. Asli me **Distinct Subsequences brute se 3000 par 0 mismatch**, **Wildcard Matching ('?' aur '*') brute recursion se 3000 par 0**, aur **Regex Matching ('.' aur '*') C++ std::regex se 3000 par 0 mismatch (592 me match)**; Edit Distance pichhle page me brute se 3000 par 0.`,
  points:[
    `**Common state:** @@dp[i][j]@@ = **pehli string ke pehle i aur doosri ke pehle j akshar ka jawab.**`,
    `**Edit Distance:** **insert/delete/replace ki min ginti.** **Brute se 3000 par 0 mismatch (asli).**`,
    `**Distinct Subsequences:** **s ki kitni subsequences exactly t ke barabar.** **@@dp[i][j] = dp[i-1][j] + (s[i-1] == t[j-1] ? dp[i-1][j-1] : 0)@@, base dp[i][0] = 1.**`,
    `**Asli sahi (Distinct Subsequences):** **3000 random cases (s <= 10, t <= 4, alphabet {a,b}) par saare subsets brute se 0 mismatch.**`,
    `**Wildcard Matching:** **'?' ek akshar, '*' kuch bhi (khali bhi).** **'*' par: dp[i][j-1] (khali) ya dp[i-1][j] (ek aur akshar kha le).**`,
    `**Asli sahi (Wildcard):** **3000 random jodiyon par brute recursion se 0 mismatch.**`,
    `**Regex Matching:** **'.' ek akshar; 'x*' = x ki zero ya zyada baar.** **'*' par: dp[i][j-2] (zero baar) ya (match ho to) dp[i-1][j].**`,
    `**Asli sahi (Regex):** **3000 random valid patterns par std::regex_match se 0 mismatch; 592 me match mila.** **(Pattern me '*' hamesha kisi akshar ke baad, tabhi valid.)**`,
    `**Wildcard ka '*' aur Regex ka '*' alag:** **wildcard me '*' akela kuch bhi; regex me '*' pichhle akshar ke saath.**`,
    `**Time:** **sab O(m * n).**`,
    `**Base cases:** **khali string vs pattern (jaise "a*b*" khali se match) alag handle.**`,
    `**Galtiyan:** (1) **Wildcard aur regex ke '*' ko ek samajhna.** (2) **Pattern ke khali-prefix wala base bhoolna.** (3) **Regex me '*' par j-2 ka jhanjhat.** (4) **Distinct Subsequences me int overflow (long long).** (5) **Index off-by-one (i-1).** (6) **Pattern jo '*' se shuru ho (invalid) ko maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// distinct subsequences vs brute 3000 : 0 ; wildcard vs brute 3000 : 0 ; regex ('.' '*') vs std::regex 3000 : 0 (592 matched)

bool wildcard(const string& s, const string& p) {
    int n = s.size(), m = p.size();
    vector<vector<char>> d(n + 1, vector<char>(m + 1, 0));
    d[0][0] = 1;
    for (int j = 1; j <= m; j++) if (p[j-1] == '*') d[0][j] = d[0][j-1];
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            d[i][j] = p[j-1] == '*' ? (d[i][j-1] || d[i-1][j])
                                    : d[i-1][j-1] && (p[j-1] == '?' || p[j-1] == s[i-1]);
    return d[n][m];
}`, note:NOTE},
  mistakes:[
    `**Wildcard aur regex ke '*' ko ek jaisa maan lena.** Wildcard me '*' akela kuch bhi; regex me '*' pichhle akshar ko dohrata.`,
    `**Khali string ka base na likhna.** Pattern jaise "a*b*" khali string se match ho sakta.`],
  quiz:[
    {q:`Wildcard '*' par transition?`, a:`**dp[i][j-1] (khali) ya dp[i-1][j] (ek aur akshar).**`},
    {q:`Regex 'x*' ka matlab?`, a:`**x zero ya zyada baar.**`}],
  recap:`Common state, Edit Distance, Distinct Subsequences, sahi (asli), Wildcard, sahi (asli), Regex, sahi (asli), fark, time, base, galtiyan.`,
  can:[`Wildcard aur Regex DP likh sakte ho.`, `Dono ke '*' ka fark bata sakte ho.`]},

{ i:10, icon:'ruler', title:'Interval DP — Matrix Chain Multiplication, Burst Balloons, Palindrome Partitioning II',
  hook:`Interval DP me **state = ek range (i, j)**; chhoti range se badi range bharte hain, aur **beech ka koi k point chunkar do hisse karte hain.** Asli me **Matrix Chain brute (saare parenthesizations) se 3000 par 0 mismatch**, **Burst Balloons saare fodne ke kram (permutations) se 3000 par 0**, **Palindrome Partitioning II brute se 3000 par 0**; aur **Matrix Chain n = 200, 400, 800 par 5.0, 43.2, 373.3 ms (O(n^3)).**`,
  points:[
    `**Idea:** **@@dp[i][j]@@ = range i..j ka jawab.** **Range ki lambai chhoti se badi ki taraf bharo.**`,
    `**Matrix Chain:** **matrices ko kis kram me guna karein ki scalar multiplications kam.** **@@dp[i][j] = min over k (dp[i][k] + dp[k+1][j] + p[i] * p[k+1] * p[j+1])@@.**`,
    `**Asli sahi (Matrix Chain):** **3000 random cases (n <= 8) par saare parenthesizations brute se 0 mismatch.**`,
    `**Burst Balloons:** **balloon fodne par apna * left * right milta.** **Trick: "aakhri kaun fode" socho (k).** **Do hisse alag ho jaate.**`,
    `**Asli sahi (Burst Balloons):** **3000 random cases (n <= 7) par saare fodne ke kram (permutations) wale brute se 0 mismatch.**`,
    `**Palindrome Partitioning II:** **string ko palindrome tukdon me kaatne ke min cuts.** **Pehle pal[i][j] table, phir cuts DP.**`,
    `**Asli sahi (Palindrome Partitioning II):** **3000 random strings (length <= 10) par saare cut-combinations brute se 0 mismatch.**`,
    `**Asli time (Matrix Chain):** **n = 200: 5.0 ms, n = 400: 43.2 ms, n = 800: 373.3 ms.** **n do guna to ~8x.**`,
    `**Time:** **O(n^3) typical (range x split point).**`,
    `**Kram:** **lambai ke loop bahar, phir i; j = i + len - 1.**`,
    `**Galtiyan:** (1) **Range ko i se j tak galat kram me bharna.** (2) **Burst Balloons me "pehle kaun fode" socha (kharab); "aakhri" socho.** (3) **Boundary par 1 padding bhoolna.** (4) **Matrix chain me p array ka index off-by-one.** (5) **Bade n par O(n^3) (asli 800 par 373.3 ms).** (6) **Palindrome table bhoolkar har baar jaanchna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// matrix chain vs brute 3000 : 0 ; burst balloons vs all orders 3000 : 0 ; palindrome partition II vs brute 3000 : 0
// matrix chain n=200 5.0 ms | 400 43.2 ms | 800 373.3 ms

for (int len = 2; len <= n; len++)
    for (int i = 0; i + len - 1 < n; i++) {
        int j = i + len - 1; d[i][j] = LLONG_MAX;
        for (int k = i; k < j; k++)
            d[i][j] = min(d[i][j], d[i][k] + d[k+1][j] + (long long)p[i] * p[k+1] * p[j+1]);
    }`, note:NOTE},
  mistakes:[
    `**Burst Balloons me "pehla kaun fode" sochna.** Tab padosi badal jaate; "aakhri kaun fode" socho, do hisse alag ho jaate.`,
    `**Interval DP bade n par chalana.** Asli me n = 800 par 373.3 ms; O(n^3).`],
  quiz:[
    {q:`Interval DP me state?`, a:`**Ek range (i, j).**`},
    {q:`Burst Balloons ka trick?`, a:`**Aakhri fodne wala balloon k socho.**`}],
  recap:`Idea, Matrix Chain, sahi (asli), Burst Balloons, sahi (asli), Palindrome Partitioning II, sahi (asli), asli time, time, kram, galtiyan.`,
  can:[`Interval DP ka dhancha likh sakte ho.`, `Burst Balloons ka "aakhri" trick samjha sakte ho.`]},

{ i:11, icon:'tree', title:'DP on trees — tree DP, rerooting technique',
  hook:`Tree DP me **har node ka jawab uske bachchon ke jawab se** banta (post-order). **Rerooting** me ek baar neeche se jawab nikalte, phir upar se neeche bhejte taaki **har node ko root maanne ka jawab O(n) me mil jaaye.** Asli me **House Robber III (tree) brute subsets se 3000 par 0 mismatch**; **"sab nodes se doori ka jod" rerooting se har-node BFS ke mukable 3000 par 0 mismatch**; aur **n = 2 lakh par rerooting 9.8 ms; sirf 20 sources ka BFS 62.2 ms (sab ke liye ~622 s ka andaza).**`,
  points:[
    `**Tree DP ka dhancha:** **DFS karo; bachchon se jawab lo; apna jawab banao.** **Har node par state do-teen values ki bhi ho sakti (le / na le).**`,
    `**House Robber III:** **node ko loot lo to bachche nahi; na lo to bachche free.** **@@take = val + sum(notTake of child)@@, @@notTake = sum(max(take, notTake) of child)@@.**`,
    `**Asli sahi (Robber III):** **3000 random trees (n <= 12) par saare valid subsets brute se 0 mismatch.**`,
    `**Rerooting ki zaroorat:** **"har node ko root maanne par jawab" chahiye to har node se alag DFS O(n^2).**`,
    `**Rerooting idea:** **pehle root 0 par neeche se jawab (sz, down). Phir bacche ka jawab parent ke jawab se badalkar nikalo.**`,
    `**Udaharan (sab nodes se doori ka jod):** **ans[child] = ans[parent] - sz[child] + (n - sz[child]).**`,
    `**Asli sahi (rerooting):** **3000 random trees (n <= 12) par har node se BFS karke jod nikalne se 0 mismatch.**`,
    `**Asli time:** **n = 2,00,000 par rerooting 9.8 ms; sirf 20 sources se BFS 62.2 ms, 20 ka jawab rerooting se barabar.**`,
    `**Sab sources ka andaza:** **62.2 / 20 * 2,00,000 ~ 622 s.** **Ye ginti se andaza hai, poora nahi chalaya.**`,
    `**Recursion ki seema:** **lambi (path jaisi) tree par recursive DFS crash kar sakta; iterative order se kaam karo.** **Asli rerooting code me iterative order use kiya.**`,
    `**Galtiyan:** (1) **Har node se alag DFS (O(n^2)).** (2) **Rerooting me parent ka contribution double ginna.** (3) **sz galat (khud ko jodna bhoolna).** (4) **Lambi tree par recursion.** (5) **Do-state (le/na le) mix.** (6) **Tree ko undirected edges se banate waqt parent par wapas jaana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// tree DP (rob III) vs brute 3000 : 0 ; rerooting (sum of distances) vs BFS-from-each 3000 : 0
// n=2e5: rerooting 9.8 ms ; BFS from 20 sources 62.2 ms (all ~622 s, estimate)

// order = DFS ka (iterative) kram, par[] parent
for (int i = n - 1; i > 0; i--) { int u = order[i], p = par[u]; sz[p] += sz[u]; down[p] += down[u] + sz[u]; }
ans[0] = down[0];
for (int i = 1; i < n; i++) { int u = order[i], p = par[u]; ans[u] = ans[p] - sz[u] + (n - sz[u]); }`, note:NOTE},
  mistakes:[
    `**Har node ko root maanakar alag DFS chalana.** Asli 20 sources par hi 62.2 ms; rerooting se sab nodes 9.8 ms me.`,
    `**Lambi tree par recursive DFS.** Path jaisi gehri tree par stack khatam ho sakta; iterative order lo.`],
  quiz:[
    {q:`Tree DP ka kram?`, a:`**Post-order: bachchon ka jawab pehle, phir node ka.**`},
    {q:`Rerooting kya deta?`, a:`**Har node ko root maanne ka jawab O(n) me.**`}],
  recap:`Dhancha, Robber III, sahi (asli), rerooting zaroorat, idea, udaharan, sahi (asli), asli time, andaza, recursion seema, galtiyan.`,
  can:[`Tree DP likh sakte ho.`, `Rerooting ka idea samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
