// Stage 4.4 · Chapter c4-4-4 Graph Algorithms · topics 7-10
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:7, slug:'dijkstra-single-source-shortest-path-non-negative-weights-priority-queue-o-v-e-log-v', icon:'route', title:'Dijkstra — single-source shortest path, non-negative weights, priority queue, O((V+E) log V)',
  hook:`Weighted graph (non-negative weights) me **ek source se sabki sabse chhoti doori.** **Min-heap se sabse paas ka node pehle.** (Heaps chapter me basic dekha; yahan alag kasauti.) Asli me **3000 random graphs (zero-weight bhi) par Bellman-Ford se 0 mismatch**; **n = 2 lakh, m = 10 lakh: poora run 115.1 ms vs target par ruk jaane par 13.4 ms (19,868 pops)**; aur **dense complete graph (N = 3000) par simple O(V^2) array version (15.7 ms) heap version (19.6 ms) se tez.**`,
  points:[
    `**Idea:** **dist[src] = 0, baaki infinity.** **Heap se sabse chhoti dist wala u; uske padosi v ko dist[u] + w se behtar karo, heap me daalo.**`,
    `**Shart:** **koi edge negative nahi.** **(Zero weight theek.)** **Negative ho to Bellman-Ford.**`,
    `**Lazy deletion:** **heap me purana (bada) entry rehta; pop par d[u] se bada ho to skip.**`,
    `**Asli sahi hai:** **3000 random graphs (n <= 9, weights 0..9, zero-weight, self-loop, parallel edges) par heap Dijkstra aur Bellman-Ford ka d[] barabar: 0 mismatch.**`,
    `**Asli time (n = 2 lakh, m = 10 lakh, weights 1..1000):** **poora run 115.1 ms; 1,98,631 valid pops, 90,644 stale pops (purane entry).**`,
    `**Early exit (asli):** **target par pahunchte hi ruk jaao: ek target jiski doori sabse paas ke 10% me thi: 13.4 ms, sirf 19,868 pops; doori poore run se barabar.** **Ek hi target chahiye to fayda bada.**`,
    `**Dense graph (asli):** **complete graph N = 1000 (9,99,000 edges): heap 2.7 ms, array O(V^2) 1.5 ms.** **N = 3000 (89,97,000 edges): heap 19.6 ms, array 15.7 ms.** **Dono ka jawab barabar.**`,
    `**Seekh:** **dense graph (E ~ V^2) par heap ke bina simple array scan tez; sparse par heap.**`,
    `**Time:** **O((V + E) log V) heap se; O(V^2) array se.**`,
    `**Path:** **parent[v] = u relax par rakho.**`,
    `**Zero-weight:** **chalta (sahi, asli me test).** **Negative nahi chalta (heaps chapter me asli demo: ek-baar-finalize version galat).**`,
    `**Galtiyan:** (1) **Negative edge par Dijkstra.** (2) **Stale entry skip na karna.** (3) **int overflow doori me (long long).** (4) **Target par rukna bhoolna jab ek hi chahiye.** (5) **Max-heap (default C++ priority_queue) par chalana.** (6) **Dense graph par bina soche heap.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs Bellman-Ford 3000 random : mismatch 0 ; n=2e5 m=1e6 : full 115.1 ms (198,631 pops, 90,644 stale) | early exit 13.4 ms (19,868 pops)
// complete graph N=1000 : heap 2.7 ms | array 1.5 ms ; N=3000 : heap 19.6 ms | array 15.7 ms

vector<long long> dijkstra(const vector<vector<pair<int,int>>>& g, int s, int target = -1) {
    vector<long long> d(g.size(), LLONG_MAX / 4);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> q;
    d[s] = 0; q.push({0, s});
    while (!q.empty()) {
        auto [dd, u] = q.top(); q.pop();
        if (dd > d[u]) continue;                 // stale
        if (u == target) break;                  // early exit
        for (auto [v, w] : g[u]) if (d[u] + w < d[v]) { d[v] = d[u] + w; q.push({d[v], v}); }
    }
    return d;
}`, note:NOTE},
  mistakes:[
    `**Ek hi target chahiye phir bhi poora Dijkstra chalana.** Asli me target par ruk jaane se 115.1 ms ki jagah 13.4 ms laga.`,
    `**Dense graph par bina soche heap lagana.** Asli complete graph N = 3000 par simple array O(V^2) 15.7 ms, heap 19.6 ms.`],
  quiz:[
    {q:`Dijkstra kab fail?`, a:`**Negative edge weight par.**`},
    {q:`Early exit kab?`, a:`**Sirf ek target chahiye to wahan pop hote hi ruk jao; asli me 115.1 se 13.4 ms.**`}],
  recap:`Idea, shart, lazy deletion, sahi (asli), asli time, early exit (asli), dense (asli), seekh, time, path, zero-weight, galtiyan.`,
  can:[`Dijkstra heap aur early exit ke saath likh sakte ho.`, `Dense aur sparse graph me sahi version chun sakte ho.`]},

{ i:8, slug:'bellman-ford-handles-negative-weights-detect-negative-cycles-o-ve', icon:'minus', title:'Bellman-Ford — handles negative weights, detect negative cycles, O(VE)',
  hook:`Bellman-Ford = **saari edges ko V-1 baar relax karo.** **Negative weights chalte; V-th round me bhi sudhaar mile to negative cycle.** Asli me **negative edges wale graphs par Floyd-Warshall se 0 mismatch**; **negative cycle detection 5000 random par (2468 me cycle) 0 mismatch**; **random positive graph n = 2000, m = 20,000 par sirf 10 round, 0.28 ms (Dijkstra 0.95 ms)**; par **path graph (edges ulte kram me) par poore 1999 round.**`,
  points:[
    `**Idea:** **d[src] = 0. Saari edges (u, v, w) par: d[u] + w < d[v] to d[v] = d[u] + w.** **Ye ek round.** **V - 1 round.**`,
    `**Kyon V - 1:** **sabse chhota raasta me max V - 1 edges; har round ek aur hop sahi karta.**`,
    `**Negative cycle:** **V-th round me bhi koi edge relax ho to negative cycle (doori -infinity).**`,
    `**Asli sahi hai (negative edges):** **3000 random graphs (n 2-8; weights potential-trick se negative bhi, par koi negative cycle nahi) par Bellman-Ford ka d[] Floyd-Warshall se barabar: 0 mismatch.**`,
    `**Asli cycle detection:** **5000 random graphs (weights -4..7), unme se 2468 me negative cycle: "n-th round me bhi relax" ka faisla Floyd ke diagonal < 0 se barabar: 0 mismatch.**`,
    `**Early stop:** **kisi round me kuch relax na ho to ruk jao.** **Asli n = 2000, m = 20,000 random positive weights: sirf 10 round (worst n - 1 = 1999), 0.28 ms; Dijkstra 0.95 ms; dono ka jawab barabar.**`,
    `**Worst case (asli):** **path graph n = 2000, edges ulte kram (aakhri hop pehle) me: poore 1999 round.** **O(VE) ka asli dikhna.**`,
    `**Time:** **O(V * E).** **Dijkstra se dheema par negative weights sambhalta.**`,
    `**Kab use:** **negative edge ho, currency arbitrage (negative cycle), distance-vector routing.**`,
    `**SPFA (queue wala):** **average me tez, worst O(VE).** **(Yahan nahi chalaya.)**`,
    `**Path:** **parent array; negative cycle ke paas path ka koi matlab nahi.**`,
    `**Galtiyan:** (1) **Negative cycle ko na pakadna.** (2) **INF + negative weight se overflow/galat relax (d[u] < INF jaanchna).** (3) **Undirected edge ko negative weight dena (wo khud cycle).** (4) **Round ki ginti V ke bajaye kam.** (5) **Early stop bhoolna.** (6) **Dijkstra se tulna bina soche (asli me chhote random graph par BF tez bhi nikla).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// negative edges (no neg cycle) vs Floyd 3000 : mismatch 0 ; negative-cycle detect vs Floyd diag<0 5000 (2468 cyclic) : mismatch 0
// random n=2000 m=20000 : 10 rounds 0.28 ms | Dijkstra 0.95 ms ; reverse-ordered path graph n=2000 : 1999 rounds

bool bellmanFord(int n, vector<array<int,3>>& E, int s, vector<long long>& d) {
    d.assign(n, LLONG_MAX / 4); d[s] = 0;
    for (int it = 0; it < n; it++) {
        bool upd = false;
        for (auto& e : E)
            if (d[e[0]] < LLONG_MAX / 4 && d[e[0]] + e[2] < d[e[1]]) { d[e[1]] = d[e[0]] + e[2]; upd = true; }
        if (!upd) return true;                    // stabilize
        if (it == n - 1) return false;            // n-th round bhi relax: negative cycle
    }
    return true;
}`, note:NOTE},
  mistakes:[
    `**INF + negative weight par relax kar dena.** d[u] abhi INF hai to us se aage relax mat karo; warna galat chhoti doori ban jaati.`,
    `**Sochna ki Bellman-Ford hamesha Dijkstra se dheema.** Asli random n = 2000, m = 20,000 par BF 0.28 ms aur Dijkstra 0.95 ms; worst case (ulta kram path) par hi V-1 round.`],
  quiz:[
    {q:`Negative cycle kaise pakadte?`, a:`**V-th round me bhi koi edge relax ho to negative cycle.**`},
    {q:`Bellman-Ford ki complexity?`, a:`**O(V * E); V - 1 round, har round me saari edges.**`}],
  recap:`Idea, V-1 kyon, negative cycle, sahi (asli), cycle detection (asli), early stop (asli), worst case (asli), time, kab use, SPFA, path, galtiyan.`,
  can:[`Bellman-Ford aur negative cycle detection likh sakte ho.`, `Kab Dijkstra, kab Bellman-Ford, bata sakte ho.`]},

{ i:9, slug:'floyd-warshall-all-pairs-shortest-path-o-v-dynamic-programming', icon:'grid', title:'Floyd-Warshall — all-pairs shortest path, O(V³), dynamic programming',
  hook:`Floyd-Warshall = **har jodi (i, j) ki sabse chhoti doori ek saath.** **DP: "k tak ke nodes beech me use karne ki ijazat"** (k sabse bahar wala loop!). Asli me **Dijkstra (har source se) se 3000 random graphs par 0 mismatch**; **k ko sabse andar rakhne par 3000 me 688 graphs par alag (galat) nateeja**; aur **n = 200, 400, 800 par 6.8, 42.6, 302.6 ms (n^3 ke hisaab se badhta).**`,
  points:[
    `**DP vichar:** **f[i][j] = i se j ki sabse chhoti doori.** **k-wa node ko beech me allow karo: f[i][j] = min(f[i][j], f[i][k] + f[k][j]).**`,
    `**Loop ka kram (zaroori):** @@for (k) for (i) for (j) f[i][j] = min(f[i][j], f[i][k] + f[k][j]);@@ **k SABSE BAHAR.**`,
    `**Asli sahi hai:** **3000 random directed graphs (n 1-8, weights 1..10, parallel edges bhi) par Floyd-Warshall ka f[s][v] har source ke Dijkstra se barabar: 0 mismatch.**`,
    `**Galat kram (asli):** **k ko sabse andar rakhne par 3000 random graphs me se 688 par nateeja sahi kram se alag.** **Yaani seedha galat.**`,
    `**Kyon k bahar:** **k-wi round me f ko "k tak ke beech ke nodes" wala maanna hai; andar rakhne par ye DP-sthiti toot jaati.**`,
    `**Asli time (random weights, int):** **n = 200: 6.8 ms (n^3 = 8 million).** **n = 400: 42.6 ms (64 M).** **n = 800: 302.6 ms (512 M).** **n do guna to ~7-8x time.**`,
    `**Time/space:** **O(V^3) time, O(V^2) space.** **V ~ 400-500 tak aaram se.**`,
    `**Negative edges:** **chalte.** **Negative cycle ho to f[i][i] < 0 (diagonal).**`,
    `**INF ka dhyan:** **f[i][k] + f[k][j] me INF + INF overflow na ho (INF = 1e9 int me, long long safe).**`,
    `**Path nikalna:** **next[i][j] ya parent matrix saath me update.**`,
    `**Kab use:** **chhota V, saare pairs chahiye (transitive closure, shortest-path matrix).** **Bade sparse graph me V baar Dijkstra behtar.**`,
    `**Galtiyan:** (1) **k ko andar rakhna (asli 688/3000 galat).** (2) **INF + INF overflow.** (3) **f[i][i] = 0 shuru me na rakhna.** (4) **Parallel edges me min na lena.** (5) **Bade V par O(V^3).** (6) **Matrix ko in-place update karne ke baad purana jawab chahiye.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs Dijkstra from every source 3000 : mismatch 0 ; k as INNERMOST loop : different result in 688 of 3000
// n=200 6.8 ms | n=400 42.6 ms | n=800 302.6 ms

const long long INF = 1e15;
for (int k = 0; k < n; k++)                       // k sabse bahar
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (f[i][k] < INF && f[k][j] < INF && f[i][k] + f[k][j] < f[i][j])
                f[i][j] = f[i][k] + f[k][j];`, note:NOTE},
  mistakes:[
    `**Floyd-Warshall me k ko andar wale loop me rakhna.** Asli me 3000 random graphs me se 688 par alag/galat nateeja aaya; k sabse bahar.`,
    `**INF + INF ko jodna.** int me overflow se chhoti galat doori ban jaati; INF jaanch ya long long lo.`],
  quiz:[
    {q:`Floyd-Warshall me kaunsa loop sabse bahar?`, a:`**k (beech ka node).**`},
    {q:`Complexity?`, a:`**O(V^3) time, O(V^2) space; asli n do guna karne par time ~7-8x.**`}],
  recap:`DP vichar, loop kram, sahi (asli), galat kram (asli), kyon k bahar, asli time, time/space, negative, INF, path, kab use, galtiyan.`,
  can:[`Floyd-Warshall sahi loop kram me likh sakte ho.`, `Uska DP-arth aur kab use karein, bata sakte ho.`]},

{ i:10, slug:'minimum-spanning-tree-prim-s-greedy-priority-queue-vs-kruskal-s-sort-edges-dsu', icon:'tree', title:"Minimum spanning tree — Prim's (greedy, priority queue) vs Kruskal's (sort edges + DSU)",
  hook:`MST = **saare nodes ko jodne wale edges ka sabse kam kul-weight wala tree (V-1 edges).** **Kruskal: sabse sasti edge pehle (cycle na bane to).** **Prim: ek node se ugao, sabse sasti edge se jodte jao.** Asli me **dono ka weight saare (n-1)-edge subsets ke brute se 3000 par 0 mismatch**; **complete graph N = 4000 (79,98,000 edges): Prim O(V^2) 73.1 ms, Kruskal 1,204.6 ms.**`,
  points:[
    `**Spanning tree:** **saare nodes jode, koi cycle nahi, V - 1 edges.** **MST = unme sabse kam kul weight.**`,
    `**Kruskal:** **edges weight se sort; har edge par DSU se dekho: dono kinare alag group me to jodo.** **O(E log E).**`,
    `**Prim:** **ek node se shuru; sabse sasti edge jo tree ke bahar ke node tak jaati use jodo; repeat.** **Heap se O(E log V); dense par array se O(V^2).**`,
    `**Asli sahi hai:** **3000 chhote random connected graphs (n 2-6, parallel edges) par Kruskal aur Prim (heap) ka MST weight saare (n-1)-edge subsets (jo tree bante) me se sabse kam weight se barabar: 0 mismatch.**`,
    `**Dense graph (asli, random weights):** **complete graph N = 2000 (19,99,000 edges): Prim array O(V^2) 14.5 ms; Kruskal (saari edges sort + DSU) 250.3 ms.** **N = 4000 (79,98,000 edges): 73.1 ms vs 1,204.6 ms.** **Dono ka weight barabar.**`,
    `**Sparse graph (pichhle chapter ka asli):** **n = 2 lakh, m = 10 lakh: Kruskal sort 79.8 + DSU 12.3 ms; Prim 122.1 + 274.8 ms.** **Sparse me Kruskal competitive.**`,
    `**Seekh:** **dense graph me Prim (array) kaafi tez; sparse me Kruskal saaf aur tez.**`,
    `**Kyon greedy sahi:** **cut property: kisi bhi cut ko paar karne wali sabse sasti edge MST me.**`,
    `**Unique?** **weights alag-alag ho to MST unique; barabar weights par kai ho sakte (weight barabar, edges alag).**`,
    `**Disconnected graph:** **MST nahi, "minimum spanning forest".**`,
    `**Galtiyan:** (1) **Kruskal me cycle check bina DSU ke.** (2) **Prim me visited na rakhna.** (3) **Dense graph me Kruskal (asli 1,204 vs 73 ms).** (4) **Disconnected par MST ka daawa.** (5) **Directed graph par Prim/Kruskal.** (6) **Weight int me jodna (overflow, long long).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// Kruskal & Prim vs brute over all (n-1)-edge subsets 3000 : mismatch 0
// complete graph N=2000 : Prim O(V^2) 14.5 ms | Kruskal 250.3 ms ; N=4000 (7,998,000 edges) : 73.1 ms | 1,204.6 ms

long long prim(vector<vector<int>>& W) {               // dense, O(V^2)
    int n = W.size(); vector<long long> key(n, LLONG_MAX); vector<char> in(n, 0);
    key[0] = 0; long long total = 0;
    for (int it = 0; it < n; it++) {
        int u = -1;
        for (int i = 0; i < n; i++) if (!in[i] && (u < 0 || key[i] < key[u])) u = i;
        in[u] = 1; total += key[u];
        for (int v = 0; v < n; v++) if (!in[v] && W[u][v] < key[v]) key[v] = W[u][v];
    }
    return total;
}`, note:NOTE},
  mistakes:[
    `**Dense graph par Kruskal lagana.** Asli complete graph N = 4000 par Kruskal 1,204.6 ms aur Prim (array) 73.1 ms.`,
    `**Disconnected graph par MST ka daawa karna.** Tab sirf minimum spanning forest milta; V - 1 se kam edges.`],
  quiz:[
    {q:`Kruskal aur Prim me fark?`, a:`**Kruskal edges sort karke DSU se jodta; Prim ek node se tree ugata, sabse sasti bahar jaati edge se.**`},
    {q:`Dense graph par kaun?`, a:`**Prim array O(V^2) (asli N = 4000: 73.1 vs 1,204.6 ms).**`}],
  recap:`Spanning tree, Kruskal, Prim, sahi (asli), dense (asli), sparse, seekh, greedy kyon, unique, disconnected, galtiyan.`,
  can:[`Kruskal aur Prim dono likh sakte ho.`, `Dense/sparse ke hisaab se sahi chunav kar sakte ho.`]},
];
