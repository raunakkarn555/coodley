// Stage 4.6 · Chapter c4-6-6 Advanced DP · topics 8-11
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'code', title:'Practice: House Robber III, Binary Tree Maximum Path Sum, Diameter of Binary Tree',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen tree-DP sawal. **House Robber III:** koi do jude ghar nahi (in/out DP). **Binary Tree Maximum Path Sum:** negative values ke saath sabse bada jod wala raasta. **Diameter:** sabse lamba raasta. Asli (general trees par jaanch): **independent set subsets brute se 3000 par 0**; **diameter DP aur double BFS har node se BFS ke brute se 3000 par 0**; **max path sum (negative ke saath) har node se DFS ke brute se 3000 par 0**; **n = 10 lakh random tree par independent set 88.8 ms.**`,
  points:[
    `**House Robber III:** **do jude (maa-baap, bachcha) ghar ek saath nahi; sabse zyada loot.** in[u] aur out[u].`,
    `**Sahi (asli):** **n <= 13 ke 3000 random trees par DP saare valid subsets ke brute se barabar: 0 mismatch.**`,
    `**Max Path Sum:** **raasta kahin se bhi kahin tak, bachche negative ho to chhodo.** down[u] = w[u] + max(0, bachchon ka sabse acha down).`,
    `**Ant ka jawab:** **w[u] + top do bachchon ke max(0, down) ka jod; sab nodes par max.**`,
    `**Sahi (asli):** **n <= 14, weights -10 se 10 par 3000 trees me DP har node se DFS wale brute se barabar: 0 mismatch.**`,
    `**Diameter:** **sabse lamba raasta (edges me): top do bachchon ki unchai jodkar.**`,
    `**Sahi (asli):** **diameter DP aur double BFS dono har node se BFS ke brute se 3000 par barabar: 0 mismatch.**`,
    `**Sawal ka frame:** **LeetCode me ye binary trees; maine general trees (random jodi) par jaancha, jo binary ka super-set hai.**`,
    `**Asli speed:** **n = 10 lakh random tree par independent set DP 88.8 ms (iterative).**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Max Path Sum me negative bachche ko lena (max(0, ...)).** (2) **Raaste ko root se hi shuru maanna.** (3) **House Robber me in me bachche ke in jodna.** (4) **Diameter me edges aur nodes ka farak.** (5) **Bade tree par recursion.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya; general trees par jaancha)
// independent set vs subsets 3000 : 0 ; diameter DP & double BFS vs all-start BFS 3000 : 0 ; max path sum (negatives) vs brute 3000 : 0 ; n=1e6: 88.8 ms
// max path sum: down[u] = w[u] + max(0, best child down) ; answer = max over u of w[u] + top two max(0, down[child])
long long m1 = 0, m2 = 0;
for (int v : g[u]) if (v != parent[u]) { long long x = max(0LL, down[v]); if (x > m1) { m2 = m1; m1 = x; } else if (x > m2) m2 = x; }
down[u] = w[u] + m1; ans = max(ans, w[u] + m1 + m2);`, note:NOTE},
  mistakes:[
    `**Max Path Sum me negative bachche ko bhi lena.** max(0, down) lo.`,
    `**Diameter me edges aur nodes ka farak.** Edges ki ginti nodes - 1.`],
  quiz:[
    {q:`House Robber III ka state?`, a:`**in[u] (u li) aur out[u] (u nahi li).**`},
    {q:`Max Path Sum me negative bachche?`, a:`**Chhod do, max(0, down).**`}],
  recap:`House Robber III, sahi, Max Path Sum, ant ka jawab, sahi, Diameter, sahi, frame, speed, judge, galtiyan.`,
  can:[`Teeno tree-DP sawal hal kar sakte ho.`, `Negative values ka dhyan rakh sakte ho.`]},

{ i:9, icon:'code', title:'Practice: Tree diameter, Sum of Distances in Tree (rerooting)',
  hook:`Ye **practice** ka reading-page hai; **LeetCode/CSES ka asli judge NAHI chalaya.** **Tree diameter:** do tareeke (DP ya do baar BFS). **Sum of Distances in Tree:** har node se baaki sab ki doori ka jod, **rerooting** se O(n). Asli: **rerooting har node se BFS ke brute se 3000 par 0 mismatch**; **n = 20,000: rerooting 0.7 ms, har node se BFS 7850.3 ms**; **n = 1 lakh par 9.7 ms, n = 10 lakh par 150.2 ms**; brute n = 10 lakh par ~1.96 crore ms (andaza).`,
  points:[
    `**Tree diameter (DP):** **har node par top do bachche ki unchai ka jod; sab par max.**`,
    `**Tree diameter (double BFS):** **kisi node se BFS, sabse door node a; a se BFS, sabse door b; a-b doori diameter.**`,
    `**Sahi (asli):** **dono tareeke har node se BFS ke brute se 3000 par barabar: 0 mismatch.**`,
    `**Sum of Distances:** **ans[u] = u se baaki sab nodes ki doori ka jod.**`,
    `**Rerooting ka idea:** **ek baar root 0 se sz[u] (subtree size) aur down[u] (subtree me doori ka jod).**`,
    `**Rerooting ka step:** **root se bachche v par jaate: ans[v] = ans[maa-baap] - sz[v] + (n - sz[v]).** Kyunki sz[v] nodes 1 kadam paas, baaki n - sz[v] nodes 1 kadam door.`,
    `**Sahi (asli):** **n <= 14 ke 3000 trees par ans har node se BFS ke jod se barabar: 0 mismatch.**`,
    `**Asli (n = 20,000):** **rerooting 0.7 ms; har node se BFS 7850.3 ms; jawab barabar.**`,
    `**Bade n (asli):** **n = 1 lakh 9.7 ms; n = 10 lakh 150.2 ms (iterative).**`,
    `**Brute ka andaza:** **7850.3 ms ko (n / 20,000)^2 se guna: n = 1 lakh par ~1,96,258 ms, n = 10 lakh par ~1.96 crore ms; scale hai, napa nahi.**`,
    `**Galtiyan:** (1) **Rerooting me sz aur n - sz ka galat roop.** (2) **Pehle pass me down jodte samay sz[v] bhoolna.** (3) **Bade tree par recursion.** (4) **Double BFS weighted tree par (weights ke saath alag soch).** (5) **Andaze ko napa hua batana.** (6) **Judge ka dava.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (asli judge nahi chalaya): rerooting vs BFS from every node 3000 : 0 ; n=2e4: 0.7 ms vs 7850.3 ms ; n=1e5 9.7 ms ; n=1e6 150.2 ms
// brute n=1e5 ~196,258 ms, n=1e6 ~19.6M ms (andaza)
for (int i = n - 1; i > 0; i--) { int u = order[i]; sz[par[u]] += sz[u]; down[par[u]] += down[u] + sz[u]; }
ans[0] = down[0];
for (int i = 1; i < n; i++) { int u = order[i]; ans[u] = ans[par[u]] - sz[u] + (n - sz[u]); }`, note:NOTE},
  mistakes:[
    `**Rerooting me sz[v] aur n - sz[v] ka galat update.** ans[v] = ans[p] - sz[v] + (n - sz[v]).`,
    `**Brute ke andaze (~1.96 crore ms) ko napa hua batana.** Wo 20,000 ke 7850.3 ms se scale hai.`],
  quiz:[
    {q:`Rerooting ka transition?`, a:`**ans[v] = ans[parent] - sz[v] + (n - sz[v]).**`},
    {q:`Diameter ke do tareeke?`, a:`**Top-2 bachche ki unchai wala DP, ya double BFS.**`}],
  recap:`Diameter DP, double BFS, sahi, Sum of Distances, idea, step, sahi, asli, bade n, brute est, galtiyan.`,
  can:[`Rerooting likh sakte ho.`, `Dono diameter tareeke bata sakte ho.`]},

{ i:10, icon:'sliders', title:'DP optimisations — space reduction, rolling arrays, convex hull trick overview',
  hook:`DP ko tez aur halka banane ke tareeke. **Rolling array:** jab agli row sirf pichhli row par nirbhar to do rows (ya ek). **Convex hull trick (CHT):** jab transition dp[i] = min over j of (dp[j] + kuch j aur i ka guna) ho, to lines ka hull. Asli run: **LCS rolling two rows full table se 3000 par 0 mismatch; 5000x5000 par full table 102.3 ms aur 100.0 MB, do rows 45.0 ms aur 0.04 MB**; **CHT (monotone) O(n^2) DP se 3000 par 0 mismatch; n = 20,000: O(n^2) 240.4 ms, CHT 0.34 ms; n = 10 lakh par CHT 18.2 ms, O(n^2) ~6.0 lakh second (andaza).**`,
  points:[
    `**Rolling array:** **dp[i][j] sirf dp[i-1] par nirbhar to do rows (prev, cur) rakho.**`,
    `**Sahi (asli):** **LCS rolling two rows full table se 3000 random cases par barabar: 0 mismatch.**`,
    `**Asli (LCS 5000 x 5000):** **full table 102.3 ms, 100.0 MB; do rows 45.0 ms, 0.04 MB; answer barabar (3251).**`,
    `**Seekh:** **memory 2500 guna kam, aur is run me time bhi kam (cache).** Par raasta (kya chuna) wapas nahi nikal sakte.`,
    `**1D knapsack:** **ek row hi, capacity peeche se (pehle page ka jaal).**`,
    `**CHT ka sawal roop:** **dp[i] = min over j < i of (dp[j] + (s[i] - s[j])^2 + C).** Isme j aur i ke guna ka hissa -2 * s[i] * s[j].`,
    `**Hull:** **har j ek line (slope -2 * s[j], intercept dp[j] + s[j]^2); query x = s[i] par min.** Slopes ghatti, queries badhti to deque me O(n).`,
    `**Sahi (asli):** **monotone CHT (deque) O(n^2) DP se 3000 par barabar: 0 mismatch.**`,
    `**Asli (n = 20,000):** **O(n^2) 240.4 ms; CHT 0.34 ms; answer barabar (85750362).**`,
    `**Bada (asli aur andaza):** **n = 10 lakh par CHT 18.2 ms; O(n^2) ~6.01 lakh second (andaza, 240.4 ms x 2500).**`,
    `**Galtiyan:** (1) **Rolling me raasta mangna.** (2) **CHT me slopes/queries ka kram monotone na hone par bhi deque.** (3) **Cross-product overflow (maine __int128 liya).** (4) **Rolling me swap bhoolna.** (5) **Overview ko saboot samajhna.** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: LCS rolling vs full 3000 : 0 ; 5000x5000: full 102.3 ms (100.0 MB) | rolling 45.0 ms (0.04 MB)
// CHT vs O(n^2) 3000 : 0 ; n=2e4: O(n^2) 240.4 ms | CHT 0.34 ms ; n=1e6: CHT 18.2 ms ; O(n^2) ~601,108 ms (andaza)
// line j: slope = -2*s[j], intercept = dp[j] + s[j]^2 ; query x = s[i] (increasing), min
while (hull.size() >= 2 && val(hull[0], s[i]) >= val(hull[1], s[i])) hull.pop_front();
dp[i] = val(hull[0], s[i]) + s[i] * s[i] + C;`, note:NOTE},
  mistakes:[
    `**Rolling array me raasta (chunav) wapas nikalna.** Do rows me purani rows nahi bachti.`,
    `**CHT me kram monotone na hone par bhi simple deque.** Tab Li Chao tree ya binary search chahiye.`],
  quiz:[
    {q:`Rolling array kab?`, a:`**Jab agli row sirf pichhli row par nirbhar.**`},
    {q:`CHT ka fayda?`, a:`**O(n^2) transition O(n) (monotone) me.**`}],
  recap:`Rolling, sahi, LCS asli, seekh, 1D knapsack, CHT roop, hull, sahi, asli, bada, galtiyan.`,
  can:[`Rolling array laga sakte ho.`, `CHT ka idea bata sakte ho.`]},

{ i:11, icon:'sparkles', title:'Probability and expected-value DP',
  hook:`**Expected value / probability DP:** state ka matlab "is halat me jawab (ya sambhavna)"; transition har sambhav kadam ki sambhavna ke weighted jod se. Asli run: **Knight Probability DP saare 8^K sequences ke enumeration se 3000 par 0 mismatch**; **New 21 Game sliding-window DP seedhi recursion se 3000 par 0**; **sum >= 100 tak ke expected dice rolls: DP 29.0476, simulation (seed 31, 10 lakh trials) 29.0464**; **coupon collector n = 50: DP 224.960267 = n * H_n.**`,
  points:[
    `**Probability DP:** **p[state] = us state tak pahunchne ki sambhavna; har kadam par sambhavna se baanto.**`,
    `**Expected DP:** **E[state] = 1 + sum (sambhavna x E[agla state]); ant state par 0.**`,
    `**Knight Probability:** **N x N board par K kadam tak knight board par rahe ye sambhavna; har kadam 8 chaal barabar sambhav.**`,
    `**Sahi (asli):** **N <= 4, K <= 4 par 3000 cases me DP saare 8^K sequences ginne wale brute se barabar (tolerance 1e-12): 0 mismatch.**`,
    `**New 21 Game:** **0 se shuru, jab tak jod < K ek card 1..W barabar sambhav se lo; jod <= N hone ki sambhavna.**`,
    `**Sliding window:** **f[i] = (f[i+1] + ... + f[i+W]) / W ko ek running sum se O(1).** Asli: 3000 cases par seedhi recursion se barabar (tolerance 1e-9): 0 mismatch.`,
    `**Expected rolls (asli):** **jod >= 100 tak dice pheko: DP 29.0476; simulation (10 lakh trials, seed 31) 29.0464; ek mota andaza 2 * 100 / 7 = 28.57.**`,
    `**Coupon collector (asli):** **n = 50: expected-value DP 224.960267 aur n * H_n bhi 224.960267.**`,
    `**Simulation ko saboot nahi:** **sirf paas dikhata; asli jawab DP se.** Seed badalne par simulation thoda badlega.`,
    `**Float ki seema:** **bahut chhoti sambhavna ya bahut lambe DP me tolerance rakho; exact sawal ho to mod me a / b = a * inverse(b).**`,
    `**Galtiyan:** (1) **Sambhavna ka jod 1 na hone dena.** (2) **Ant state par E = 0 na rakhna.** (3) **Self-loop wale state (E me khud) ko ulta na hal karna.** (4) **Float equality.** (5) **Simulation ko saboot maanna.** (6) **Barabar sambhav na ho to 1/8 jaisa maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: knight probability DP vs enumeration 3000 : 0 ; new 21 game vs recursion 3000 : 0
// expected rolls to reach sum >= 100: DP 29.0476 | simulation 29.0464 (1e6 trials, seed 31) ; coupon n=50: DP 224.960267 = n*H_n
for (int s = T - 1; s >= 0; s--) {                       // expected number of rolls from sum s
    double a = 0; for (int x = 1; x <= 6; x++) a += (s + x >= T ? 0 : e[s + x]);
    e[s] = 1 + a / 6;
}`, note:NOTE},
  mistakes:[
    `**Simulation ko saboot maanna.** Asli me 29.0464 vs DP 29.0476, seed par nirbhar.`,
    `**Ant state par E = 0 na rakhna.** Dice me jod >= T par aage rolls nahi.`],
  quiz:[
    {q:`Expected DP ka roop?`, a:`**E[state] = 1 + sum (sambhavna x E[agla]), ant par 0.**`},
    {q:`Simulation kya batata?`, a:`**Nazdeeki jawab; saboot nahi.**`}],
  recap:`Probability DP, expected DP, Knight, sahi, New 21, sliding window, rolls, coupon, simulation, float, galtiyan.`,
  can:[`Expected-value DP likh sakte ho.`, `DP aur simulation ka fark samajh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
