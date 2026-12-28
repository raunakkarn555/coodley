// Stage 4.6 · Chapter c4-6-6 Advanced DP — Bitmask, Digit & Tree DP · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'Revisit DP framework — state, transition, base case, order',
  hook:`DP ke chaar hisse: **state** (kya yaad rakhna), **transition** (chhote state se bade state kaise), **base case** (sabse chhota jawab) aur **order** (kis kram me bharna). Aage ke saare advanced DP isi saanche par. Asli run: **fib(40) seedhi recursion me 33,11,60,281 calls aur 187.6 ms, memo ke saath sirf 79 calls**; **coin change DP vs saare combinations ka brute 3000 par 0 mismatch**; **0/1 knapsack me 1D array ko aage se bharne par (loop ulta) 3000 me se 2262 baar galat jawab.**`,
  points:[
    `**State:** **kam se kam jaankari jo aage ke faisle ke liye kaafi ho (jaise (i, amount)).**`,
    `**Transition:** **bade state ka jawab chhote states ke jawab se.**`,
    `**Base case:** **jahan se shuru karte (fib(0) = 0, fib(1) = 1; amount 0 par 0 coins).**`,
    `**Order:** **jo state dusre par nirbhar, wo baad me bharo (bottom-up) ya memo me recursion khud sambhale (top-down).**`,
    `**Memo ka asar (asli):** **fib(40): seedhi recursion 33,11,60,281 calls, 187.6 ms; memo 79 calls, ~0.001 ms; dono 102,334,155.**`,
    `**Overflow:** **fib(90) = 2880067194370816120 long long me aata; fib(93) nahi.** Jawab ka size dhyan se.`,
    `**Sahi (asli):** **coin change (min coins) DP saare multiplicities ke combinations enumerate karne wale brute se 3000 par barabar: 0 mismatch.**`,
    `**Order ka jaal (asli):** **0/1 knapsack 1D me capacity peeche se (W se w tak) bharo; aage se bharne par har item kai baar lag jaata (unbounded ban jaata).** Asli: peeche se 0 galat, aage se 3000 me 2262 galat (brute: saare subsets).`,
    `**Top-down vs bottom-up:** **top-down likhna aasaan, par bahut gehri recursion me stack ka dar; bottom-up me stack nahi.**`,
    `**Seekh:** **advanced DP (bitmask, digit, tree) me sirf state ka roop badalta: subset, (position, tight), subtree.**`,
    `**Galtiyan:** (1) **State me zaroorat se zyada cheezein.** (2) **Base case chhodna.** (3) **Loop ka kram ulta.** (4) **Memo me galat key.** (5) **Overflow bhoolna.** (6) **Brute se jaanch na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: fib(40): naive 331,160,281 calls 187.6 ms | memo 79 calls ; coin change vs enumeration 3000 : 0
// 0/1 knapsack 1D: backward loop wrong 0 / 3000, forward loop wrong 2262 / 3000 (it becomes unbounded)
for (int i = 0; i < n; i++)
    for (int j = W; j >= w[i]; j--)            // peeche se: har item ek hi baar
        dp[j] = max(dp[j], dp[j - w[i]] + v[i]);`, note:NOTE},
  mistakes:[
    `**0/1 knapsack me 1D loop aage se chalana.** Asli me 3000 me se 2262 baar galat jawab.`,
    `**Memo ke bina overlapping recursion.** Asli fib(40) par 33 crore calls.`],
  quiz:[
    {q:`DP ke chaar hisse?`, a:`**State, transition, base case, order.**`},
    {q:`0/1 knapsack 1D me loop kis taraf?`, a:`**Capacity peeche se (W se w[i] tak).**`}],
  recap:`State, transition, base, order, memo, overflow, sahi, order jaal, top-down/bottom-up, seekh, galtiyan.`,
  can:[`DP ke chaar hisse bata sakte ho.`, `Loop ke kram ki galti pakad sakte ho.`]},

{ i:1, icon:'grid', title:'Bitmask DP — state as a subset, 2^n states',
  hook:`Jab n chhota (~20 tak) ho aur "kaun-kaun si cheezein le chuke" yaad rakhna ho, to subset ko ek integer (**bitmask**) bana do: bit i = 1 matlab i li gayi. States 2^n. Asli run: **bin packing (kam se kam groups) bitmask DP saare set-partitions ke brute se 3000 par 0 mismatch**; **submask enumeration n = 18 par 387,158,345 iterations (3^n ke qareeb) 243.2 ms**; **memory: 2^24 states int me 67.1 MB, par TSP jaise 2^n * n states n = 24 par 1611 MB.**`,
  points:[
    `**Idea:** **mask me bit i = 1 matlab cheez i istemal ho chuki.** 2^n masks, n ~ 20 tak.`,
    `**Basic operations:** **jaanch (mask >> i) & 1; set mask | (1 << i); hatao mask & ~(1 << i); ginti __builtin_popcount(mask).**`,
    `**Sub-subsets:** **for (s = m; s > 0; s = (s - 1) & m) m ke saare non-empty submasks.**`,
    `**Sahi (asli):** **bin packing (n <= 7 items, capacity ke andar kam se kam groups) bitmask DP saare set-partitions ke brute se 3000 par barabar: 0 mismatch.**`,
    `**Total kaam (asli):** **saare masks ke saare submasks ki ginti 3^n ke qareeb: n = 12: 527,345 (3^12 = 531,441); n = 16: 42,981,185; n = 18: 387,158,345 iterations, 243.2 ms.**`,
    `**3^n kyun:** **har cheez teen halat me: submask me, mask me par submask se bahar, ya mask me hi nahi.** Isliye n = 18 tak theek, usse upar bhaari.`,
    `**Memory (hisaab):** **2^20 ints 4.2 MB, 2^22 16.8 MB, 2^24 67.1 MB.** State par n aur gunak ho to bahut zyada.`,
    `**Order:** **mask ko chhote se bade chalao; mask ka koi bhi submask numerically chhota hota, isliye pehle bharta.**`,
    `**Kab bitmask:** **n <= ~20, "subset ya kram" par nirbhar.**`,
    `**Do prakar ke state:** **dp[mask] (sirf subset) ya dp[mask][last] (subset + abhi kahan); TSP me doosra.**`,
    `**Galtiyan:** (1) **1 << i ko int me jab i >= 31 (1LL).** (2) **Submask loop me 0 ko chhodna ya shamil karna sawal ke hisaab se.** (3) **3^n ko 2^n samajhna.** (4) **Memory ka hisaab na karna.** (5) **n bada hone par bitmask.** (6) **Bit ka index 0/1 milana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: bin packing bitmask DP vs set-partition brute 3000 : 0
// submask enumeration: n=12 527,345 (3^n=531,441) 0.3 ms ; n=16 42,981,185 27.1 ms ; n=18 387,158,345 243.2 ms
vector<int> dp(1 << n, INF); dp[0] = 0;
for (int m = 1; m < (1 << n); m++)
    for (int s = m; s; s = (s - 1) & m)                 // saare non-empty submasks
        if (sum[s] <= cap) dp[m] = min(dp[m], dp[m ^ s] + 1);`, note:NOTE},
  mistakes:[
    `**3^n ko 2^n samajhna.** Asli me n = 18 par submask enumeration 38 crore iterations.`,
    `**Bade i par 1 << i int me.** 31 ke upar 1LL << i.`],
  quiz:[
    {q:`Mask me bit i = 1 ka matlab?`, a:`**Cheez i le li gayi / chuni gayi.**`},
    {q:`Submask enumeration ka loop?`, a:`**for (s = m; s; s = (s - 1) & m).**`}],
  recap:`Idea, operations, sub-subsets, sahi, total kaam, 3^n, memory, order, kab, galtiyan.`,
  can:[`Bitmask DP ka saancha likh sakte ho.`, `2^n aur 3^n ka fark samajh sakte ho.`]},

{ i:2, icon:'map', title:'Bitmask DP — Travelling Salesman',
  hook:`**TSP:** n shahar, sab ek-ek baar ghoomkar shuru par lautna, sabse kam kharcha. Brute n! raaste. **Held-Karp** bitmask DP: dp[mask][last] = mask ke shahar ghoom chuke, abhi last par, sabse kam kharcha; O(2^n * n^2). Asli run: **Held-Karp saari permutations ke brute (n <= 8) se 3000 par 0 mismatch**; **n = 10: brute 2.4 ms, Held-Karp 0.15 ms**; **Held-Karp n = 16 par 21.6 ms, n = 18 par 77.2 ms (table 18.9 MB)**; **brute n = 16 ke liye ~88 lakh second (andaza).**`,
  points:[
    `**State:** **dp[mask][last]; mask ke shahar ghoom liye, last par khade.**`,
    `**Base:** **dp[{shahar 0}][0] = 0.**`,
    `**Transition:** **dp[mask | v][v] = min(dp[mask][u] + d[u][v]) jahan v mask me nahi.**`,
    `**Jawab:** **min over u of dp[poora mask][u] + d[u][0] (lautna).**`,
    `**Sahi (asli):** **n <= 8 par 3000 random cost-matrices me Held-Karp saari permutations ke brute se barabar: 0 mismatch.**`,
    `**Asli (n = 10):** **brute (9! = 362,880 raaste) 2.4 ms, Held-Karp 0.15 ms; jawab barabar.**`,
    `**Asli Held-Karp time:** **n = 12: 1.0 ms; n = 14: 4.3 ms; n = 16: 21.6 ms; n = 18: 77.2 ms.**`,
    `**Table size (asli/hisaab):** **n = 16 par 4.2 MB, n = 18 par 18.9 MB; n = 24 par ~1611 MB (int), isliye n ~ 20 ke aas-paas tak.**`,
    `**Brute ka andaza:** **n = 10 ke 2.4 ms se har raaste ka kharcha ~6.7e-6 ms; n = 16 ke 15! = 1.3e12 raaste par ~88 lakh second (andaza, napa nahi).**`,
    `**Complexity:** **O(2^n * n^2) time, O(2^n * n) memory.**`,
    `**Galtiyan:** (1) **Shuruaati shahar ko mask me na rakhna.** (2) **Lautne ka kharcha bhoolna.** (3) **dp ko INF ki jagah 0 se bharna.** (4) **INF + d overflow.** (5) **Memory 2^n * n ka hisaab na karna.** (6) **Brute ke est ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Held-Karp vs all permutations n<=8 3000 : 0 ; n=10 brute 2.4 ms vs 0.15 ms ; n=16 21.6 ms ; n=18 77.2 ms (18.9 MB)
// brute n=16 ~ 8.8e6 s (andaza)
dp[1][0] = 0;
for (int m = 1; m < (1 << n); m += 2)                   // sirf wahi masks jisme shahar 0 hai
    for (int u = 0; u < n; u++) if (dp[m][u] < INF)
        for (int v = 1; v < n; v++) if (!(m >> v & 1))
            dp[m | 1 << v][v] = min(dp[m | 1 << v][v], dp[m][u] + d[u][v]);`, note:NOTE},
  mistakes:[
    `**Lautne ka kharcha (d[last][0]) bhoolna.** Cycle poori nahi hoti.`,
    `**Memory ka hisaab na karna.** Asli n = 24 par ~1611 MB.`],
  quiz:[
    {q:`Held-Karp ka state?`, a:`**dp[mask][last].**`},
    {q:`Complexity?`, a:`**O(2^n * n^2) time, O(2^n * n) memory.**`}],
  recap:`State, base, transition, jawab, sahi, n=10, time, table, brute est, complexity, galtiyan.`,
  can:[`Held-Karp likh sakte ho.`, `n ki seema memory se bata sakte ho.`]},

{ i:3, icon:'code', title:'Practice: Shortest Path Visiting All Nodes, Partition to K Equal Sum Subsets, Number of Ways to Wear Different Hats',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen bitmask sawal. **Shortest Path Visiting All Nodes:** BFS (node, mask) par. **Partition to K Equal Sum Subsets:** mask me kaun-kaun se items lag chuke, mod target. **Number of Ways to Wear Different Hats:** hats par loop, mask logon ka. Asli: **Shortest Path: BFS(node, mask), Floyd + TSP-path DP aur walk-enumeration teeno barabar 3000 par 0**; **Partition bitmask DP saare assignments ke brute se 3000 par 0 (1127 me possible)**; **Hats DP enumeration se 3000 par 0; 10 log, 40 hats par 0.25 ms.**`,
  points:[
    `**Shortest Path Visiting All Nodes:** **kisi bhi node se shuru, kisi par ant; saare nodes dekhne wali sabse chhoti walk (nodes dohra sakte).**`,
    `**Tareeka:** **BFS jahan state (node, mask); mask poora hone par doori.** Saare nodes se shuru.`,
    `**Sahi (asli):** **n <= 5 par 3000 graphs me BFS(node, mask), Floyd + TSP-path DP aur walks ki enumeration teeno barabar: 0 mismatch.**`,
    `**Partition to K Equal Sum Subsets:** **array ko k barabar jod wale hisson me baanto?**`,
    `**Tareeka:** **dp[mask] = abhi chalte group ka jod (target se mod); jab dp[poora] == 0 to possible.**`,
    `**Sahi (asli):** **3000 random cases par bitmask DP har item ko k groups me baantne wale brute se barabar: 0 mismatch; 1127 cases possible the.**`,
    `**Time (asli):** **n = 20 items par DP over 2^20 masks 73.2 ms.**`,
    `**Number of Ways to Wear Different Hats:** **n log, 40 hats, har log ko sirf kuch hats pasand; sab ko alag hat dene ke tareeke (mod 1e9+7).**`,
    `**Tareeka:** **hats par bahar loop, mask logon ka (kam: n <= 10); har hat kisi ek pasand wale ko ya kisi ko nahi.** Mask ko descending chalao taaki ek hat do baar na lage.`,
    `**Sahi (asli):** **3000 random cases par DP enumeration se barabar: 0 mismatch; n = 10, 40 hats par 0.25 ms.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **BFS me visited sirf node par (mask bhi).** (2) **Partition me max item > target ki jaanch na karna.** (3) **Hats me mask ko ascending chalana (ek hat do baar).** (4) **Sirf ek source se BFS.** (5) **Mod bhoolna.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// shortest path all nodes: BFS(node,mask) = Floyd+TSP-path DP = walk enumeration (n<=5) 3000 : 0
// partition k equal sums vs assign-every-item brute 3000 : 0 (1127 feasible) ; hats vs enumeration 3000 : 0 ; n=10, 40 hats 0.25 ms
for (int h = 0; h < H; h++)
    for (int m = (1 << n) - 1; m >= 0; m--)               // descending: ek hat ek hi baar
        for (int p : like[h]) if (!(m >> p & 1)) dp[m | 1 << p] = (dp[m | 1 << p] + dp[m]) % MOD;`, note:NOTE},
  mistakes:[
    `**Hats me mask ko ascending chalana.** Ek hi hat kai logo ko lag jaata; descending chalao.`,
    `**BFS me visited sirf node par rakhna.** State (node, mask) hai.`],
  quiz:[
    {q:`Shortest Path Visiting All Nodes ka state?`, a:`**(node, mask).**`},
    {q:`Hats me loop kis par bahar?`, a:`**Hats par bahar, logo ka mask andar.**`}],
  recap:`Shortest Path, tareeka, sahi, Partition, tareeka, sahi, time, Hats, tareeka, sahi, judge, galtiyan.`,
  can:[`Teeno bitmask sawal hal kar sakte ho.`, `State chunna jaan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
