// Stage 4.6 · Chapter c4-6-5 Advanced Graphs · topics 4-8 (shortest paths)
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'target', title:"Dijkstra's algorithm — priority queue implementation",
  hook:`**Dijkstra** ek source se baaki sab nodes ki sabse chhoti doori (non-negative weights par). Sabse chhoti doori wala node nikalo, uske padosiyon ko relax karo. Asli run: **Dijkstra vs Bellman-Ford vs Floyd 3000 par 0 mismatch (zero weights milakar)**; **n = 2 lakh, m = 10 lakh par 120.8 ms**; **set-based decrease-key 282.5 ms (jawab barabar)**; **PQ me sirf 2,89,461 push hue jabki edges 10,00,000 the.** Aur **negative edges par "ek baar final" wala Dijkstra 1200 me se 25 graphs par galat nikla.**`,
  points:[
    `**Idea:** **dist[source] = 0; min-heap me (doori, node); nikalte hi relax.** Greedy: sabse kam doori wala node ab final.`,
    `**Lazy deletion:** **nikalne par agar doori dist[u] se zyada to chhodo.** Decrease-key ki jagah naya entry push.`,
    `**Sahi (asli):** **3000 random graphs (zero weights shamil) par Dijkstra Bellman-Ford aur Floyd dono se barabar: 0 mismatch.**`,
    `**Asli speed (n = 2 lakh, m = 10 lakh, lazy deletion):** **120.8 ms; 1,98,631 node reachable, sabse door 4,736,489.**`,
    `**Set se decrease-key (asli, wahi graph):** **282.5 ms; jawab barabar.** PQ wala saral aur tez nikla.`,
    `**Push ginti (asli):** **2,89,461 pushes jabki 10,00,000 edges; har edge push nahi karti, sirf sudhar par.**`,
    `**Complexity:** **O((V + E) log V) heap ke saath.**`,
    `**Negative edges (asli, do variant):** **"ek baar final karke dobara na chhuo" wala Dijkstra 1200 (negative edge wale, negative cycle nahi) graphs me se 25 par galat; "doori se pichhe aaye to dobara relax" wala lazy variant 1273 par 0 galat.** Par ye variant worst case me bahut dheema ho sakta (theory, verify karo); negative ke liye Bellman-Ford chuno.`,
    `**Doori ka type:** **long long; INF = 1e18.** Int me jod overflow.`,
    `**Raasta (path) chahiye:** **har node ka parent rakho; ant se source tak parent chalkar ulta karo.** Maine alag se naapa nahi.`,
    `**Galtiyan:** (1) **Negative weight par Dijkstra.** (2) **Lazy deletion ki jaanch bhoolna.** (3) **INF + w overflow.** (4) **Unreachable node ko INF ki jagah 0.** (5) **Decrease-key ke liye set me purana entry na hatana.** (6) **Source ka dist 0 na rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Dijkstra vs Bellman-Ford vs Floyd 3000 : 0 ; n=2e5 m=1e6: 120.8 ms (set-based 282.5 ms) ; pushes 289,461
// negative edges: finalize-once variant wrong in 25 of 1200 graphs ; re-relax lazy variant wrong in 0 of 1273 (worst case can be slow, verify)
vector<long long> d(n, INF); d[s] = 0;
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq; pq.push({0, s});
while (!pq.empty()) {
    auto [x, u] = pq.top(); pq.pop();
    if (x > d[u]) continue;                              // lazy deletion
    for (auto [v, w] : g[u]) if (d[u] + w < d[v]) { d[v] = d[u] + w; pq.push({d[v], v}); }
}`, note:NOTE},
  mistakes:[
    `**Negative weight par Dijkstra chalana.** Asli me "ek baar final" wala variant 1200 me se 25 par galat.`,
    `**Lazy deletion ki jaanch bhoolna.** Bina x > d[u] check ke kaam bekaar duhrta.`],
  quiz:[
    {q:`Dijkstra kis shart par?`, a:`**Non-negative edge weights.**`},
    {q:`Lazy deletion kya?`, a:`**Nikalte hi purani (badi) doori wale entry ko chhod dena.**`}],
  recap:`Idea, lazy, sahi, speed, set, pushes, complexity, negative, type, galtiyan.`,
  can:[`Dijkstra likh sakte ho.`, `Negative weight ki seema bata sakte ho.`]},

{ i:5, icon:'activity', title:'Bellman-Ford — relaxation and negative cycle detection',
  hook:`**Bellman-Ford** negative weights bhi sambhalta aur negative cycle pakadta. Idea: saari edges par n - 1 baar relax; agar n-wi baar bhi sudhar hua to negative cycle. Asli run: **negative cycle ka faisla aur distances Floyd se 3000 par 0 mismatch**; **random graph (n = 5000, m = 50,000) par 1.4 ms, sirf 12 round me ruka**; par **path graph (edges ulte kram me) par 17.8 ms aur 4999 round.** **SPFA 1.6 ms (14,921 queue pops), jawab barabar.**`,
  points:[
    `**Relax:** **agar dist[u] + w < dist[v] to dist[v] badlo.**`,
    `**n - 1 round kyun:** **sabse chhota raasta zyada se zyada n - 1 edges ka; har round ek aur edge pakka.**`,
    `**Negative cycle:** **n-wi round me bhi koi sudhar ho to cycle (jo source se pahunch me ho).**`,
    `**Sahi (asli):** **3000 random graphs (negative weights, cycles) par negative-cycle ka faisla aur (cycle na ho to) saare distances Floyd se barabar: 0 mismatch.**`,
    `**Early exit:** **kisi round me kuch na badle to ruk jao.** Asli random graph (n = 5000, m = 50,000): 1.4 ms, 12 round.`,
    `**Worst case (asli):** **path graph jisme edges ulte kram me: 17.8 ms, 4999 round.** Yaani kram par bhi nirbhar.`,
    `**Complexity:** **O(V * E) worst case.**`,
    `**SPFA (queue wala sudhaar):** **jis node ki doori badli sirf wahi dobara queue me.** Asli wahi random graph par 1.6 ms, 14,921 pops, jawab barabar. Worst case Bellman-Ford jaisa ho sakta (theory, verify karo).`,
    `**Unreachable:** **INF se shuru; dist[u] < INF jaanch ke baad hi relax.**`,
    `**Dijkstra se tulna:** **negative weights par sahi; Dijkstra se dheema.**`,
    `**Galtiyan:** (1) **n - 1 se kam round.** (2) **dist[u] = INF par relax (overflow).** (3) **Negative cycle ko sirf source se pahunch ki shart bhoolna.** (4) **Early exit bhoolna.** (5) **Undirected edge ko negative rakhna (ek-edge ka cycle ban jaata).** (6) **SPFA ko hamesha tez maanna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Bellman-Ford neg-cycle verdict & distances vs Floyd 3000 : 0
// n=5000 m=50000 random: 1.4 ms, 12 rounds | path graph, edges reversed: 17.8 ms, 4999 rounds | SPFA 1.6 ms (14,921 pops)
bool negativeCycle = false;
for (int it = 0; it < n; it++) {
    bool changed = false;
    for (auto& e : edges)
        if (d[e.u] < INF && d[e.u] + e.w < d[e.v]) { d[e.v] = d[e.u] + e.w; changed = true; }
    if (!changed) break;
    if (it == n - 1) negativeCycle = true;     // n-th round still improved
}`, note:NOTE},
  mistakes:[
    `**dist[u] = INF par relax karna.** INF + w overflow ya galat doori.`,
    `**Early exit na lagana.** Random graph me 12 round me ruk jaata, bina uske n round.`],
  quiz:[
    {q:`Negative cycle kaise pata?`, a:`**n-wi round me bhi koi sudhar.**`},
    {q:`Worst case kitna?`, a:`**O(V * E).**`}],
  recap:`Relax, n-1 round, negative cycle, sahi, early exit, worst case, complexity, SPFA, unreachable, tulna, galtiyan.`,
  can:[`Bellman-Ford likh sakte ho.`, `Negative cycle pakad sakte ho.`]},

{ i:6, icon:'table', title:'Floyd-Warshall — all-pairs shortest paths',
  hook:`**Floyd-Warshall** saare nodes ke jodon ki sabse chhoti doori ek saath: teen loop (k, i, j) aur d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Asli run: **n baar Dijkstra se 3000 par 0 mismatch**; **n = 500 (m = 2500) par Floyd 98.8 ms vs n baar Dijkstra 40.6 ms; n = 800 par 386.2 vs 102.3 ms**; **INF = LLONG_MAX rakhne par INF + INF -2 ban gaya**; **memory n = 5000 par 200 MB.**`,
  points:[
    `**Idea:** **k ko beech ka node maanke dekho: i se j seedhe achha ya k se hote hue?**`,
    `**Loop ka kram:** **sabse bahar k, phir i, phir j.** Kram badalne par galat.`,
    `**Complexity:** **O(n^3) time, O(n^2) memory.**`,
    `**Sahi (asli):** **3000 random graphs par Floyd n baar Dijkstra se barabar: 0 mismatch.**`,
    `**Asli (sparse, m = 5n):** **n = 200: Floyd 7.9 ms, n x Dijkstra 6.7 ms; n = 500: 98.8 vs 40.6 ms; n = 800: 386.2 vs 102.3 ms.**`,
    `**Seekh:** **sparse graph me n baar Dijkstra Floyd se tez; dense ya negative weights me Floyd saral.**`,
    `**Negative cycle:** **kisi d[i][i] < 0 to cycle.** Asli (0 -> 1 weight 1, 1 -> 2 weight -3, 2 -> 0 weight 1): d[0][0] = -1, d[1][1] = -1, d[2][2] = -2.`,
    `**INF ka jaal (asli):** **INF = LLONG_MAX par INF + INF -2 (negative) ban gaya.** INF = 1e18 rakho aur d[i][k] < INF jaanch karo.`,
    `**Memory (hisaab):** **long long matrix n = 1000 par 8.0 MB, n = 5000 par 200 MB.**`,
    `**Seema:** **n ~ 500 se kuch hazaar tak; usse bade par n^3 bhari.**`,
    `**Galtiyan:** (1) **k ko andar wala loop banana.** (2) **INF = LLONG_MAX.** (3) **d[i][i] = 0 na rakhna.** (4) **Negative cycle ke baad doori ko bharosemand maanna.** (5) **Bade n par Floyd.** (6) **Parallel edges me min na lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Floyd vs n x Dijkstra 3000 : 0 ; n=500 m=2500: Floyd 98.8 ms vs n x Dijkstra 40.6 ms ; n=800: 386.2 vs 102.3 ms
// INF=LLONG_MAX: INF + INF wraps to -2 ; neg cycle 0->1 (1), 1->2 (-3), 2->0 (1): d[0][0] = -1, d[1][1] = -1, d[2][2] = -2
const long long INF = (long long)1e18;
for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++) if (d[i][k] < INF)
        for (int j = 0; j < n; j++) if (d[k][j] < INF && d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];`, note:NOTE},
  mistakes:[
    `**INF = LLONG_MAX rakhna.** Asli me INF + INF -2 ban gaya (negative).`,
    `**k ko andar wala loop banana.** k sabse bahar hona chahiye.`],
  quiz:[
    {q:`Floyd ka loop kram?`, a:`**k sabse bahar, phir i, phir j.**`},
    {q:`Negative cycle kaise dikhta?`, a:`**Kisi d[i][i] < 0.**`}],
  recap:`Idea, kram, complexity, sahi, sparse tulna, seekh, negative cycle, INF jaal, memory, seema, galtiyan.`,
  can:[`Floyd likh sakte ho.`, `Kab Floyd, kab n baar Dijkstra bata sakte ho.`]},

{ i:7, icon:'zap', title:'0-1 BFS and shortest paths in DAGs',
  hook:`Do khaas haalat jisme Dijkstra se saral aur tez tareeke hain. **0-1 BFS:** edge ka weight sirf 0 ya 1 to deque: weight 0 par aage, 1 par peeche. **DAG:** topological kram me ek hi pass (negative weights bhi theek). Asli run: **0-1 BFS vs Dijkstra 3000 par 0 mismatch; grid 1500x1500 par 0-1 BFS 76.3 ms vs Dijkstra 486.6 ms**; **DAG shortest path (negative weights ke saath) Bellman-Ford se 3000 par 0 mismatch**; **DAG longest path DP brute se 3000 par 0.**`,
  points:[
    `**0-1 BFS:** **deque; weight 0 wale padosi ko push_front, weight 1 wale ko push_back.** Dijkstra ka heap hat jaata.`,
    `**Sahi (asli):** **3000 random graphs par 0-1 BFS Dijkstra se barabar: 0 mismatch.**`,
    `**Asli speed (grid 1500x1500, 0 agar cell ki value barabar warna 1):** **0-1 BFS 76.3 ms, Dijkstra 486.6 ms (graph banana alag); jawab barabar.**`,
    `**Complexity:** **O(V + E).**`,
    `**DAG me shortest path:** **topological kram me har node ke baad uske edges relax.** Ek hi pass.`,
    `**Negative weights DAG me theek:** **cycle hai hi nahi.** Asli: negative weights ke saath DAG ka jawab Bellman-Ford se 3000 par 0 mismatch.`,
    `**Longest path DAG me:** **max lekar wahi DP.** Asli: brute DFS se 3000 par 0 mismatch. General graph me longest path mushkil, par DAG me aasaan.`,
    `**Asli (DAG n = 10 lakh, m ~ 30 lakh, non-negative):** **topological-order DP 28.2 ms, Dijkstra 7.9 ms, jawab barabar.** Is run me Dijkstra tez nikla (DP ko saare n nodes par chalna padta); har haal me DP jeete ye maanna galat.`,
    `**Kab kaunsa:** **weights 0/1 to 0-1 BFS; DAG ho to topological DP; baaki Dijkstra.**`,
    `**Grid me 0/1:** **same value wale padosi par 0, alag par 1; asli me maine yahi grid naapa.**`,
    `**Galtiyan:** (1) **0-1 BFS me weight 0 par push_back.** (2) **DAG me topological order na banana.** (3) **Weights 0/1 se alag ho to 0-1 BFS.** (4) **DAG me cycle ki jaanch bhoolna.** (5) **Longest path ko general graph me DP samajhna.** (6) **DP ko hamesha Dijkstra se tez bolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: 0-1 BFS vs Dijkstra 3000 : 0 ; grid 1500x1500: 0-1 BFS 76.3 ms | Dijkstra 486.6 ms
// DAG shortest (neg weights) vs Bellman-Ford 3000 : 0 ; DAG longest vs brute 3000 : 0 ; DAG n=1e6 m~3e6: topo DP 28.2 ms | Dijkstra 7.9 ms
deque<int> q; d[s] = 0; q.push_back(s);
while (!q.empty()) {
    int u = q.front(); q.pop_front();
    for (auto [v, w] : g[u]) if (d[u] + w < d[v]) { d[v] = d[u] + w; if (w == 0) q.push_front(v); else q.push_back(v); }
}`, note:NOTE},
  mistakes:[
    `**0-1 BFS me weight 0 par push_back.** 0 wale ko push_front karo, tabhi kram sahi.`,
    `**DP ko hamesha Dijkstra se tez maanna.** Asli DAG me Dijkstra 7.9 ms, DP 28.2 ms.`],
  quiz:[
    {q:`0-1 BFS me deque kaise?`, a:`**Weight 0 par push_front, weight 1 par push_back.**`},
    {q:`DAG me shortest path?`, a:`**Topological kram me ek pass; negative weights bhi theek.**`}],
  recap:`0-1 BFS, sahi, grid, complexity, DAG, negative, longest, DAG asli, kab, galtiyan.`,
  can:[`0-1 BFS likh sakte ho.`, `DAG par shortest/longest path nikal sakte ho.`]},

{ i:8, icon:'code', title:'Practice: Network Delay Time, Cheapest Flights Within K Stops, Path With Minimum Effort',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Network Delay Time** (Dijkstra, sabse door node ki doori), **Cheapest Flights Within K Stops** (Bellman-Ford ke K + 1 round), **Path With Minimum Effort** (minimax Dijkstra). Asli: **Network Delay vs Floyd 3000 par 0**; **Flights vs raaste-enumeration 3000 par 0 (par doori ki copy na lene par 3000 me 63 baar alag jawab)**; **Min Effort vs binary search + DFS vs saare simple raaste (<= 4x4) 3000 par 0**; **1000x1000 grid: Dijkstra 266.2 ms, binary search + DFS 204.2 ms, jawab 467,396.**`,
  points:[
    `**Network Delay Time:** **source se saare nodes tak pahunchne ka samay = sabse door node ki doori; koi na pahunche to -1.**`,
    `**Sahi (asli):** **Dijkstra ka jawab Floyd se 3000 par barabar: 0 mismatch.**`,
    `**Cheapest Flights Within K Stops:** **zyada se zyada K beech ke ruk (K + 1 edges) me sabse sasta.**`,
    `**Tareeka:** **Bellman-Ford ke K + 1 round, har round ke liye purani doori ki copy se relax.**`,
    `**Sahi (asli):** **raaste enumerate karne wale brute se 3000 par barabar: 0 mismatch.**`,
    `**Copy bhoolne ka asar (asli):** **in-place relax par 3000 me se 63 baar jawab alag aaya (ek round me ek se zyada edge chal jaati).**`,
    `**Path With Minimum Effort:** **grid, har kadam ka kharcha = unchai ka farak; raaste me sabse bada kadam kam karna.**`,
    `**Tareeka:** **Dijkstra me jod ki jagah max (minimax), ya answer par binary search + DFS.**`,
    `**Sahi (asli):** **Dijkstra, binary search + DFS aur saare simple raaste (<= 4x4) teeno barabar, 3000 par 0 mismatch.**`,
    `**Asli (1000x1000, unchai <= 1e6):** **Dijkstra 266.2 ms, binary search + DFS 204.2 ms (20 iterations), jawab 467,396.** Is run me binary search thoda tez.`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Flights me copy na lena.** (2) **Network Delay me sabka max na lena / -1 bhoolna.** (3) **Min Effort me doori jodna (max chahiye).** (4) **K stops aur K + 1 edges ka farak.** (5) **Source = dest ka case.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// network delay vs Floyd 3000 : 0 ; flights (K+1 rounds, with copy) vs path enumeration 3000 : 0 ; without copy different in 63 of 3000
// min effort: Dijkstra vs binary search + DFS vs all simple paths 3000 : 0 ; 1000x1000: Dijkstra 266.2 ms | binary search 204.2 ms (467,396)
for (int r = 0; r <= K; r++) {
    auto nd = d;                                          // copy: is round ki purani doori se hi relax
    for (auto& e : edges) if (d[e.u] < INF && d[e.u] + e.w < nd[e.v]) nd[e.v] = d[e.u] + e.w;
    d = nd;
}`, note:NOTE},
  mistakes:[
    `**Flights me doori ki copy na lena.** Asli me 3000 me se 63 baar jawab alag aaya.`,
    `**Min Effort me kadam jodna.** Raaste ka sabse bada kadam (max) chahiye.`],
  quiz:[
    {q:`Flights me K + 1 round kyun?`, a:`**K ruk matlab zyada se zyada K + 1 edges.**`},
    {q:`Min Effort me jod ki jagah?`, a:`**Max (minimax Dijkstra) ya binary search.**`}],
  recap:`Network Delay, sahi, Flights, tareeka, sahi, copy, Min Effort, tareeka, sahi, asli, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Round-wise relax ki copy ka kaaran bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
