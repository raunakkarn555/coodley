// Stage 4.4 · Chapter c4-4-4 Graph Algorithms · topics 4-6
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox, 8 MB stack) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:4, slug:'topological-sort-kahn-s-bfs-in-degree-dfs-post-order-reverse', icon:'sort', title:"Topological sort — Kahn's (BFS in-degree), DFS post-order (reverse)",
  hook:`Directed acyclic graph (DAG) ke nodes ko aise line me lagana ki **har edge u -> v me u pehle aaye** (jaise course ke prerequisites). Do tareeke: **Kahn (in-degree 0 wale pehle)** aur **DFS post-order ulta.** Asli me **3000 random digraphs (747 cycle wale) par dono ke order sahi (0 invalid)**, aur **cycle ka faisla closure brute se 0 mismatch**; **Kahn n = 10 lakh, m ~ 30 lakh par 106.7 ms.**`,
  points:[
    `**Shart:** **graph DAG ho (cycle nahi).** **Cycle ho to topological order bana hi nahi sakta.**`,
    `**Kahn (BFS):** **har node ki in-degree (kitne edge aa rahe).** **in-degree 0 wale queue me.** **Queue se u nikalo, order me daalo, uske padosiyon ki in-degree 1 ghatao; 0 ho jaaye to queue me.**`,
    `**Cycle ka pata Kahn se:** **agar order me n se kam nodes aaye to cycle (baaki kabhi in-degree 0 nahi hue).**`,
    `**DFS tareeka:** **post-order me jab node ke saare bachche khatam ho jaaye tab list me daalo.** **Aakhir me list ulti karo.**`,
    `**Asli sahi hai:** **3000 random digraphs (n 1-10; aadhe jaan-boojhkar DAG), 747 me cycle: DAG par Kahn aur DFS-reverse-postorder dono ka order har edge par u pehle v baad wala: invalid 0 aur 0.**`,
    `**Cycle verdict (asli):** **Kahn (count < n) aur DFS (gray node par wapas) dono ka faisla transitive-closure (kya koi node khud tak pahunchta) wale brute se barabar: 0 mismatch.**`,
    `**Asli sample (classic 6-node: 5->2, 5->0, 4->0, 4->1, 2->3, 3->1):** **Kahn order: 4 5 2 0 3 1.** **(Order ek se zyada ho sakte; sahi order kai hote.)**`,
    `**Asli time:** **n = 10 lakh, m ~ 30 lakh random DAG par Kahn 106.7 ms, 10 lakh me se 10 lakh nodes ordered.**`,
    `**Time:** **O(V + E) dono.**`,
    `**Kaun sa kab:** **Kahn: cycle detect saath me, iterative, "level" nikalna (kitne round).** **DFS: kam code, par gehre graph par recursion ka khatra.**`,
    `**Uses:** **course schedule, build dependencies, task ordering, DP on DAG.**`,
    `**Galtiyan:** (1) **Cycle check na karna (order poora na ho to jawab mat do).** (2) **DFS ke baad list ulti karna bhoolna.** (3) **in-degree galat ginna (parallel edges).** (4) **Undirected graph par lagana.** (5) **Order ko unique maan lena.** (6) **Gehre graph par recursive DFS.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 3000 random digraphs (747 cyclic) : Kahn invalid 0, DFS-postorder invalid 0, cycle verdict mismatch 0
// 6-node example : Kahn order 4 5 2 0 3 1 ; n=1e6 m~3e6 DAG : Kahn 106.7 ms

vector<int> kahn(const vector<vector<int>>& g) {
    int n = g.size(); vector<int> in(n, 0), order;
    for (int u = 0; u < n; u++) for (int v : g[u]) in[v]++;
    queue<int> q; for (int i = 0; i < n; i++) if (!in[i]) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop(); order.push_back(u);
        for (int v : g[u]) if (--in[v] == 0) q.push(v);
    }
    if ((int)order.size() != n) order.clear();        // cycle hai
    return order;
}`, note:NOTE},
  mistakes:[
    `**Cycle hone par bhi aadha order lautana.** Kahn me order ka size n se kam ho to cycle hai; khaali/error lautao.`,
    `**DFS post-order ko ulta karna bhoolna.** Post-order me bachche pehle aate; topological order ke liye list ko reverse karna zaroori.`],
  quiz:[
    {q:`Kahn me cycle kaise pakdein?`, a:`**Order me n se kam nodes aaye to cycle.**`},
    {q:`DFS se topological order?`, a:`**Post-order list me daalo, aakhir me ulti kar do.**`}],
  recap:`Shart, Kahn, Kahn cycle, DFS tareeka, sahi (asli), cycle verdict (asli), sample, asli time, time, kaun kab, uses, galtiyan.`,
  can:[`Kahn aur DFS dono se topological sort likh sakte ho.`, `Cycle detect saath me kar sakte ho.`]},

{ i:5, slug:'cycle-detection-directed-dfs-with-3-colors-white-gray-black-undirected-dsu-or-dfs', icon:'repeat', title:'Cycle detection — directed (DFS with 3 colors: white/gray/black), undirected (DSU or DFS)',
  hook:`Directed graph me cycle: **DFS me 3 rang — white (nahi dekha), gray (abhi raaste me), black (khatam).** **Gray node par wapas pahunche to cycle.** Undirected me **DSU ya DFS (parent chhodkar).** Asli me **directed 3-color transitive-closure se 5000 par 0 mismatch**, par **sirf 2-color ("visited") 546/5000 par galat (jhoothe cycle)**; undirected DSU vs DFS 0 mismatch.`,
  points:[
    `**Directed, 3 rang:** **white = abhi nahi aaya; gray = recursion stack me (abhi chal raha); black = poora ho gaya.**`,
    `**Niyam:** **u se v par jaao: v gray to BACK EDGE = cycle.** **v black to koi baat nahi (doosre raaste se aaya, cycle nahi).**`,
    `**Asli sahi hai (directed):** **5000 random digraphs (n <= 8, self-loop bhi) par 3-color DFS ka faisla transitive-closure brute (koi node khud tak pahunchta?) se barabar: 0 mismatch.**`,
    `**2-color ki galti (asli):** **sirf visited/unvisited rakhne par "visited par wapas aaye = cycle" socha: 5000 me 546 baar galat (jhoothe cycle).** **Kyunki diamond jaisi shape (0->1, 0->2, 1->3, 2->3) me 3 do baar pahunchta par cycle nahi.**`,
    `**Undirected, DSU:** **har edge (u, v) par find(u) == find(v) to cycle; warna union.**`,
    `**Undirected, DFS:** **padosi v jo visited aur PARENT nahi, to cycle.** **Parent ko chhodna zaroori (warna har edge u-v par jhootha cycle).**`,
    `**Asli sahi hai (undirected):** **5000 random undirected graphs (parallel edges bhi) par DSU aur DFS (parent edge-id chhodkar) ka faisla barabar: 0 mismatch.**`,
    `**Parallel edges ka dhyan:** **u-v do baar ho to wo 2-node cycle hai.** **Parent ko vertex se chhodne par ye chhoot sakta (is test me hamare DFS ne pakda: 0 galat, par edge-id se chhodna sabse surakshit).**`,
    `**Self-loop:** **directed me gray u par u se u: cycle.** **Undirected me bhi cycle.**`,
    `**Kahn se bhi:** **topological sort me order n se kam to cycle (pichhla page).**`,
    `**Time:** **O(V + E) sab.**`,
    `**Galtiyan:** (1) **Directed me sirf visited rakhna (asli 546/5000 galat).** (2) **Undirected DFS me parent na chhodna.** (3) **Gray ko DFS se nikalte waqt black na karna.** (4) **Disconnected graph me sab nodes se shuru na karna.** (5) **Directed par DSU lagana.** (6) **Parallel edge ya self-loop bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// directed 3-color vs transitive closure 5000 : mismatch 0 ; 2-color (visited only) : wrong 546 of 5000
// undirected DSU vs DFS(edge-id parent) 5000 : mismatch 0

int col[N];                       // 0 white, 1 gray, 2 black
bool hasCycle(int u) {
    col[u] = 1;
    for (int v : g[u]) {
        if (col[v] == 1) return true;                    // back edge
        if (col[v] == 0 && hasCycle(v)) return true;
    }
    col[u] = 2;
    return false;
}
// undirected DSU
bool cyc = false;
for (auto [u, v] : edges) { if (find(u) == find(v)) cyc = true; else unite(u, v); }`, note:NOTE},
  mistakes:[
    `**Directed graph me sirf visited rakhkar "visited par wapas aaye to cycle" kehna.** Asli me 5000 me 546 par jhootha cycle aaya; 3 rang (gray = abhi raaste me) lo.`,
    `**Undirected DFS me parent ko na chhodna.** Har edge u-v wapas dikhne par jhootha cycle milta.`],
  quiz:[
    {q:`Directed me cycle kab?`, a:`**DFS me gray (abhi raaste me wale) node par wapas pahunche to.**`},
    {q:`Undirected me DSU se?`, a:`**Edge ke dono kinare pehle se same group me ho to cycle.**`}],
  recap:`3 rang, niyam, sahi directed (asli), 2-color galti (asli), DSU, undirected DFS, sahi undirected (asli), parallel edge, self-loop, Kahn se, time, galtiyan.`,
  can:[`Directed aur undirected dono me cycle detect kar sakte ho.`, `3 rang ki zaroorat asli numbers se samjha sakte ho.`]},

{ i:6, slug:'connected-components-undirected-dfs-bfs-dsu-strongly-connected-components-tarjan-kosaraju', icon:'share', title:'Connected components — undirected (DFS/BFS/DSU), strongly connected components (Tarjan/Kosaraju)',
  hook:`Undirected me **component = jude hue nodes ka group** (DFS/BFS/DSU). Directed me **SCC = aise nodes jo ek doosre tak pahunch sakein** (Tarjan ya Kosaraju). Asli me **components DFS vs DSU 3000 par 0 mismatch**, **SCC Kosaraju aur Tarjan dono transitive-closure brute se 0 mismatch**; par **recursive Tarjan n = 2 lakh random digraph par 8 MB stack me segfault (recursion depth ~94,217); stack badhane par 46.3 ms.**`,
  points:[
    `**Connected component (undirected):** **har uncolored node se DFS/BFS; jitne node mile ek component.** **Component ki ginti = kitni baar nayi DFS shuru ki.**`,
    `**DSU se:** **har edge par unite; aakhir me alag roots = components.** **(DSU chapter ke asli numbers.)**`,
    `**Asli sahi hai:** **3000 random graphs par DFS/BFS components aur DSU ki ginti barabar: 0 mismatch.**`,
    `**SCC (directed):** **u aur v SCC me agar u se v aur v se u dono raaste hon.** **Har SCC ko ek "bada node" maanein to condensation graph DAG banta.**`,
    `**Kosaraju:** **(1) original graph par DFS, post-order me stack.** **(2) graph ke edge ulte karo.** **(3) stack ke top se ulte graph par DFS; har DFS ek SCC.**`,
    `**Tarjan:** **ek DFS me idx (kab aaya) aur low (sabse chhota idx jahan tak pahunch sakte) rakho.** **low[u] == idx[u] par u ek SCC ki jad; stack se us SCC ke nodes nikalo.**`,
    `**Asli sahi hai (SCC):** **3000 random digraphs (n <= 10) par Kosaraju aur Tarjan dono ka SCC baantwara transitive closure (i->j aur j->i) brute se barabar: 0 aur 0 mismatch.**`,
    `**Time:** **O(V + E) Kosaraju (do DFS), Tarjan (ek DFS).**`,
    `**Asli bada input (random digraph n = 2 lakh, m = 6 lakh):** **recursive Tarjan 8 MB stack me segfault.** **Stack unlimited karne par 46.3 ms; SCC 23,061; sabse bada SCC 1,76,940 nodes; max recursion depth 94,217.**`,
    `**Seekh:** **random digraph me ek "giant SCC" ban jaata, DFS gehra jaata; bade graph par iterative Tarjan/Kosaraju likho ya stack badhao.** **(Iterative version yahan nahi chalaya; verify karo.)**`,
    `**Condensation DAG:** **SCC ko node bana kar graph DAG; topological sort ya DP ke liye.**`,
    `**Galtiyan:** (1) **Directed graph me simple component (weak) aur SCC ko ek maanna.** (2) **Kosaraju me edge ulte na karna.** (3) **Tarjan me on-stack check bhoolna (low update me).** (4) **Bade graph par recursion (asli crash).** (5) **Disconnected graph me har node se DFS na chalana.** (6) **Components ki ginti me visited reset.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// components DFS vs DSU 3000 : mismatch 0 ; SCC (Kosaraju, Tarjan) vs transitive closure 3000 : mismatch 0 / 0
// Tarjan n=2e5 m=6e5 random digraph : 8 MB stack -> segfault ; unlimited stack 46.3 ms, 23,061 SCCs, largest 176,940, depth 94,217

int idx[N], low[N], T = 0, nc = 0; bool on[N]; vector<int> st; int comp[N];
void tarjan(int u) {
    idx[u] = low[u] = T++; st.push_back(u); on[u] = 1;
    for (int v : g[u]) {
        if (idx[v] < 0)      { tarjan(v); low[u] = min(low[u], low[v]); }
        else if (on[v])        low[u] = min(low[u], idx[v]);
    }
    if (low[u] == idx[u]) {                            // SCC ki jad
        while (true) { int w = st.back(); st.pop_back(); on[w] = 0; comp[w] = nc; if (w == u) break; }
        nc++;
    }
}`, note:NOTE},
  mistakes:[
    `**Bade directed graph par recursive Tarjan 8 MB stack me chalana.** Asli n = 2 lakh random digraph par segfault aaya (depth ~94,217); stack badhao ya iterative likho.`,
    `**Tarjan me low update me on-stack check bhoolna.** Sirf stack par maujood nodes ka idx lena; warna alag SCC ke nodes mil jaate.`],
  quiz:[
    {q:`SCC kya?`, a:`**Aise nodes ka group jo ek doosre tak (dono taraf) pahunch sakte hain.**`},
    {q:`Tarjan me SCC ki jad kaise?`, a:`**low[u] == idx[u]; tab stack se u tak ke nodes us SCC me.**`}],
  recap:`Component, DSU, sahi (asli), SCC, Kosaraju, Tarjan, sahi SCC (asli), time, bada input (asli), seekh, condensation, galtiyan.`,
  can:[`Components aur SCC (Tarjan/Kosaraju) likh sakte ho.`, `Recursion depth ke khatre ko bade graph par pehchan sakte ho.`]},
];
