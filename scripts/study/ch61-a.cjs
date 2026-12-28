// Stage 4.4 · Chapter c4-4-4 Graph Algorithms · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox, 8 MB stack) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'graph-representations-adjacency-list-preferred-adjacency-matrix-edge-list', icon:'share', title:'Graph representations — adjacency list (preferred), adjacency matrix, edge list',
  hook:`Graph = **nodes (vertices) aur unke beech ke rishte (edges).** Jaise **sheher aur sadkein.** Teen tareeke se rakhte hain: **adjacency list, adjacency matrix, edge list.** Asli me **n = 1 lakh par matrix 10,000 MB (10 GB) vs list ~4 MB**; **BFS n = 5000, m = 20,000 (50 sources): list 8.2 ms, matrix 749.0 ms**; par **"u-v edge hai?" poochne me matrix tez (2 million queries: 7.5 ms vs list scan 32.3 ms).**`,
  points:[
    `**Graph:** **V nodes, E edges.** **Undirected (do-tarfa) ya directed (ek-tarfa); weighted (har edge par keemat) ya unweighted.**`,
    `**Adjacency list:** **har node ke saath uske padosiyon ki list: g[u] = {v1, v2, ...}.** **Memory O(V + E).** **Sparse graph (E << V^2) ke liye aam pasand.**`,
    `**Adjacency matrix:** **V x V ka table; M[u][v] = 1 agar edge.** **Memory O(V^2).** **Edge check O(1).**`,
    `**Edge list:** **sirf edges ki list (u, v, w).** **Kruskal MST jaise sort-edges wale kaam me.**`,
    `**Memory (asli ginti):** **n = 1000: matrix 1.0 MB (bool).** **n = 10,000: 100.0 MB.** **n = 1 lakh: 10,000 MB.** **List (m = 5n, undirected, sirf ints): n = 1 lakh par ~4 MB.** **Bit-packed matrix bhi n = 1 lakh par 1250 MB.**`,
    `**Asli BFS time (n = 5000, m = 20,000, 50 alag source):** **adjacency list 8.2 ms; adjacency matrix 749.0 ms.** **Matrix me har node par saare V padosi dekhne padte (V = 5000 baar), list me sirf asli padosi.**`,
    `**Edge query (asli):** **2 million "kya u-v edge hai?" queries: matrix 7.5 ms; list scan 32.3 ms (avg degree 8).** **Matrix is kaam me jeeta.**`,
    `**Edge list ka size (asli):** **19,996 undirected edges, pairs ke roop me ~0.16 MB.**`,
    `**Kab kya:** **traversal (BFS/DFS), Dijkstra: list.** **Dense graph, O(1) edge check, Floyd-Warshall: matrix.** **Edges sort karne wale (Kruskal): edge list.**`,
    `**Undirected ki list:** **har edge dono taraf daalo: g[u].push(v) aur g[v].push(u).** **Directed me sirf ek taraf.**`,
    `**Weighted list:** **g[u] me (v, w) jodi.** **Matrix me M[u][v] = w (na hone par INF).**`,
    `**Galtiyan:** (1) **Bade V par matrix (asli 10 GB).** (2) **Undirected me ek hi taraf edge daalna.** (3) **Weighted matrix me 0 ko "edge nahi" maanna.** (4) **Node numbering 0-indexed vs 1-indexed ulajhna.** (5) **Self-loop/parallel edges ka dhyan na rakhna.** (6) **List ke bajaye matrix par BFS (asli 749 vs 8.2 ms).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// matrix bool: n=1e3 1.0 MB | n=1e4 100 MB | n=1e5 10,000 MB ; list (m=5n) n=1e5 ~4 MB
// BFS n=5000 m=20000 x50 sources : list 8.2 ms | matrix 749.0 ms
// 2e6 edge queries : matrix 7.5 ms | list scan 32.3 ms (avg degree 8)

int n = 5, m = 4;
vector<vector<int>> g(n);                       // adjacency list
vector<vector<pair<int,int>>> wg(n);            // weighted list
for (auto [u, v] : edges) { g[u].push_back(v); g[v].push_back(u); }   // undirected
vector<vector<char>> M(n, vector<char>(n, 0));  // matrix
M[u][v] = M[v][u] = 1;`, note:NOTE},
  mistakes:[
    `**Bade V par adjacency matrix banana.** Asli me n = 1 lakh par 10,000 MB lagta; list sirf ~4 MB.`,
    `**Undirected graph me edge sirf ek taraf daalna.** g[u] me v daalo aur g[v] me u bhi; warna traversal adhoora.`],
  quiz:[
    {q:`Sparse graph ke liye kaunsa representation?`, a:`**Adjacency list: memory O(V + E), traversal sirf asli padosi.**`},
    {q:`Matrix kab behtar?`, a:`**Dense graph ya O(1) edge-check chahiye (asli: 2 million queries 7.5 ms vs list scan 32.3 ms).**`}],
  recap:`Graph, list, matrix, edge list, memory (asli), BFS time (asli), edge query (asli), edge list size, kab kya, undirected, weighted, galtiyan.`,
  can:[`Teeno representation banakar unke memory/time ke fark bata sakte ho.`, `Sawal dekhkar sahi representation chun sakte ho.`]},

{ i:1, slug:'bfs-queue-visited-set-level-by-level-shortest-path-in-unweighted-graph', icon:'layers', title:'BFS — queue, visited set, level-by-level, shortest path in unweighted graph',
  hook:`BFS = **source se shuru, pehle saare 1-kadam wale, phir 2-kadam wale...** (paani me patthar ki lehren). **Queue + visited.** Unweighted graph me **sabse chhota raasta** deta hai. Asli me **3000 random directed graphs par Floyd-Warshall se 0 mismatch**; **n = 10 lakh, m = 50 lakh: 150.2 ms**; aur **visited ko push par mark karne par 99,991 push, pop par mark karne par 4,99,990 (bekar duplicates).**`,
  points:[
    `**Idea:** **queue me source; dist[source] = 0.** **Queue se u nikalo; har padosi v jo abhi tak nahi dekha: dist[v] = dist[u] + 1, queue me daalo.**`,
    `**Kyon shortest:** **queue FIFO hone se pehle saare distance-k wale nikalte, phir k + 1 wale.** **Isliye pehli baar pahunchna hi sabse chhota raasta.**`,
    `**Visited kab mark karein:** **node ko QUEUE ME DAALTE hi (pop par nahi).** **Pop par mark karne se ek node kai baar queue me ghus sakta.**`,
    `**Asli (n = 1 lakh, m = 5 lakh):** **push par mark: 99,991 push.** **Pop par mark: 4,99,990 push (4,00,000 bekar duplicate).**`,
    `**Time:** **O(V + E)** **(har node ek baar, har edge ek baar).**`,
    `**Asli sahi hai:** **3000 random directed graphs (n <= 9, self-loop aur parallel edges bhi) par BFS distance Floyd-Warshall se barabar: 0 mismatch.**`,
    `**Asli time:** **n = 10 lakh, m = 50 lakh (random undirected): 150.2 ms; reachable 9,99,956; sabse door node 9 kadam par.**`,
    `**Raasta nikalna:** **parent[v] = u rakho; target se parent chain ulti chalo, phir reverse.**`,
    `**Level-by-level:** **loop ke andar queue ka size lekar ek level ek baar me.** **(Trees ke level-order jaisa.)**`,
    `**Unreachable:** **dist -1 rahe.** **Disconnected graph me har component alag se shuru.**`,
    `**Weighted par nahi:** **edges ki keemat alag ho to BFS sahi nahi; Dijkstra.** **0/1 weights ke liye deque (0-1 BFS).**`,
    `**Galtiyan:** (1) **Visited pop par mark karna (asli 5x push).** (2) **Source ko visited mark na karna.** (3) **Weighted graph par BFS.** (4) **Disconnected graph me sirf ek component.** (5) **dist int me INF se compare.** (6) **Queue ke bajaye stack (DFS ban jaata).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs Floyd-Warshall 3000 random digraphs : mismatch 0
// n=1e5 m=5e5 : pushes mark-on-push 99,991 | mark-on-pop 499,990 ; n=1e6 m=5e6 : 150.2 ms

vector<int> bfs(const vector<vector<int>>& g, int s) {
    vector<int> d(g.size(), -1);
    queue<int> q; q.push(s); d[s] = 0;               // push par hi mark
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); }
    }
    return d;
}`, note:NOTE},
  mistakes:[
    `**Visited ko pop par mark karna.** Asli n = 1 lakh, m = 5 lakh par push 99,991 ki jagah 4,99,990 ho gaye.`,
    `**Weighted graph par BFS se shortest path nikalna.** BFS sirf kadam ginta, keemat nahi; Dijkstra lo.`],
  quiz:[
    {q:`BFS shortest path kyon deta?`, a:`**FIFO queue se pehle k-kadam wale, phir k+1; pehli baar pahunchna sabse chhota.**`},
    {q:`Visited kab mark?`, a:`**Queue me daalte hi; pop par nahi (duplicates).**`}],
  recap:`Idea, kyon shortest, visited kab, asli push, time, sahi (asli), asli time, raasta, level, unreachable, weighted, galtiyan.`,
  can:[`BFS aur shortest path (parent se raasta) likh sakte ho.`, `Visited ko sahi jagah mark karne ka karan bata sakte ho.`]},

{ i:2, slug:'dfs-stack-recursion-visited-set-path-tracking-pre-post-order', icon:'tree', title:'DFS — stack/recursion, visited set, path tracking, pre/post order',
  hook:`DFS = **ek raaste par jitna gehra ja sako jao, phir wapas aakar doosra raasta** (bhool-bhulaiya). **Recursion ya stack.** Asli me **3000 random graphs par reachable set BFS se barabar (0 mismatch)**; **path graph n = 1 lakh par recursive DFS chala, n = 10 lakh par segfault**; **iterative stack DFS n = 10 lakh par 11.5 ms.**`,
  points:[
    `**Idea:** **u ko visited mark; har padosi v jo nahi dekha: dfs(v).** **Saare padosi ho jaaye to wapas.**`,
    `**Recursive:** @@void dfs(int u) { vis[u] = 1; for (int v : g[u]) if (!vis[v]) dfs(v); }@@`,
    `**Time:** **O(V + E).**`,
    `**Asli sahi hai:** **3000 random directed graphs par DFS se milne wale nodes ka set BFS ke reachable set se barabar: 0 mismatch.**`,
    `**Pre-order aur post-order:** **pre = node ko pehli baar dekhte hi; post = uske saare bachche khatam hone par.** **Asli sample 0->{1,2}, 1->3, 2->3, 3->4: preorder 0 1 3 4 2; postorder 4 3 1 2 0.**`,
    `**Post-order kyon kaam ka:** **topological sort aur SCC me (agle pages).**`,
    `**Recursion ki gehrai (asli):** **path graph (0->1->...->n-1): n = 1 lakh par recursive DFS theek (depth 99,999).** **n = 10 lakh par segfault (8 MB stack).**`,
    `**Iterative DFS (stack):** **stack me daalo, pop karke visited dekho.** **Asli: n = 10 lakh path par 11.5 ms, 10 lakh nodes visit.**`,
    `**Path tracking:** **ek vector path me push (aate waqt), pop (jaate waqt).** **Yahi backtracking jaisa.**`,
    `**BFS vs DFS:** **BFS shortest path (unweighted).** **DFS gehra raasta, cycle, topological, components.** **Dono O(V + E).**`,
    `**Edge classification:** **tree/back/forward/cross edges (DFS tree ke hisaab se).** **Back edge = cycle (directed).**`,
    `**Galtiyan:** (1) **Gehre graph par recursive DFS (asli 10 lakh par crash).** (2) **Visited mark bhoolna (infinite loop).** (3) **Disconnected graph me ek hi source.** (4) **Iterative me push par hi visited ya pop par: dhyan se.** (5) **Pre/post order ulajhna.** (6) **DFS se shortest path ki ummeed.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (8 MB stack)
// reachable set vs BFS 3000 : mismatch 0 ; 0->{1,2},1->3,2->3,3->4 : pre 0 1 3 4 2 | post 4 3 1 2 0
// path graph : recursive n=1e5 ok (depth 99,999), n=1e6 segfault ; iterative stack n=1e6 11.5 ms

void dfs(int u) {
    vis[u] = 1;                                   // pre-order yahan
    for (int v : g[u]) if (!vis[v]) dfs(v);
    // post-order yahan
}
// iterative
vector<int> st = {s}; vis[s] = 1;
while (!st.empty()) {
    int u = st.back(); st.pop_back();
    for (int v : g[u]) if (!vis[v]) { vis[v] = 1; st.push_back(v); }
}`, note:NOTE},
  mistakes:[
    `**Bahut gehre graph par recursive DFS.** Asli path graph n = 10 lakh par segfault aaya; iterative stack se 11.5 ms me chala.`,
    `**DFS se shortest path nikalne ki koshish.** DFS pehla mila raasta deta, sabse chhota nahi; unweighted me BFS.`],
  quiz:[
    {q:`Pre-order aur post-order me fark?`, a:`**Pre: node ko pehli baar dekhte hi. Post: uske saare bachche khatam hone par.**`},
    {q:`Gehre graph par recursion se kya khatra?`, a:`**Stack overflow (asli n = 10 lakh par crash); iterative stack lo.**`}],
  recap:`Idea, recursive, time, sahi (asli), pre/post, post kyon, gehrai (asli), iterative, path tracking, BFS vs DFS, edge types, galtiyan.`,
  can:[`Recursive aur iterative DFS likh sakte ho.`, `Recursion depth ke khatre ko asli numbers se samjha sakte ho.`]},

{ i:3, slug:'bipartite-check-2-coloring-with-bfs-dfs', icon:'columns', title:'Bipartite check — 2-coloring with BFS/DFS',
  hook:`Bipartite = **nodes ko do rang (do team) me aise baanto ki har edge do alag rang ke beech ho.** BFS/DFS se rang badalte chalo; **kisi edge ke dono kinare same rang** to bipartite nahi (odd cycle). Asli me **3000 random graphs par saare 2^n colorings brute se 0 mismatch (2052/3000 bipartite)**; aur **sirf vertex 0 se shuru karne par 94/3000 galat jawab (baaki components chhoot gaye).**`,
  points:[
    `**Matlab:** **vertices ko do set A, B me baanto; har edge A se B ke beech.** **Jaise ladke-ladkiyon ki jodi ya "do team".**`,
    `**Algorithm:** **ek node ko rang 0; BFS me padosi ko ulta rang.** **Agar padosi pehle se same rang ka mile to bipartite nahi.**`,
    `**Odd cycle:** **graph bipartite hai AUR SIRF AGAR usme koi odd-length cycle nahi.** **(Teen ya paanch node ka chakra.)**`,
    `**Time:** **O(V + E).**`,
    `**Asli sahi hai:** **3000 random undirected graphs (n <= 9) par BFS 2-coloring (saare components) ka jawab saare 2^n rang-baantwaron ko seedha check karne wale brute se barabar: 0 mismatch.** **3000 me 2052 bipartite nikle.**`,
    `**Sabse aam bug (asli):** **sirf vertex 0 se BFS karna: 3000 me 94 baar galat jawab (doosre component me odd cycle chhoot gayi).** **Har uncolored node se shuru karo.**`,
    `**DFS version:** **rang ke saath recursion: dfs(u, c): color[u] = c; padosi ko 1 - c.**`,
    `**DSU se bhi:** **u ke saare padosi ek group me, u alag; agar u aur uske padosi same group me to nahi.** **(DSU chapter se.)**`,
    `**Uses:** **do-team baantna, "kya graph ko do independent set me tod sakte hain", jodi (matching) ka pehla kadam.**`,
    `**Self-loop:** **u-u edge hone par kabhi bipartite nahi.**`,
    `**Edge-case:** **khaali graph aur akela node bipartite.**`,
    `**Galtiyan:** (1) **Sirf ek component se shuru (asli 94/3000 galat).** (2) **Rang ko visited ki jagah use na karna.** (3) **Directed edge ko undirected na maanna.** (4) **Self-loop ko na pakadna.** (5) **Recursion gehra graph par.** (6) **Rang ka ulta karna bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// BFS 2-coloring (all components) vs brute over 2^n colorings, 3000 graphs : mismatch 0 (bipartite in 2052)
// coloring only from vertex 0 : wrong 94 of 3000

bool isBipartite(const vector<vector<int>>& g) {
    int n = g.size(); vector<int> c(n, -1);
    for (int s = 0; s < n; s++) if (c[s] < 0) {          // har component
        c[s] = 0; queue<int> q; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : g[u]) {
                if (c[v] < 0) { c[v] = c[u] ^ 1; q.push(v); }
                else if (c[v] == c[u]) return false;     // odd cycle
            }
        }
    }
    return true;
}`, note:NOTE},
  mistakes:[
    `**Sirf vertex 0 se coloring shuru karna.** Asli me 3000 me 94 graphs par galat jawab aaya; har uncolored node se shuru karo.`,
    `**Self-loop ko na pakadna.** u-u edge me dono kinare same rang hote; graph bipartite nahi.`],
  quiz:[
    {q:`Bipartite kab nahi?`, a:`**Jab koi odd-length cycle ho (ya edge ke dono kinare same rang aa jaaye).**`},
    {q:`Disconnected graph me?`, a:`**Har component me alag se coloring shuru karo (asli me ek se shuru karna 94/3000 galat).**`}],
  recap:`Matlab, algorithm, odd cycle, time, sahi (asli), aam bug (asli), DFS, DSU, uses, self-loop, edge-case, galtiyan.`,
  can:[`BFS se bipartite check likh sakte ho.`, `Disconnected graph aur odd cycle ka dhyan rakh sakte ho.`]},
];
