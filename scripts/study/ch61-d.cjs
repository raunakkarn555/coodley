// Stage 4.4 · Chapter c4-4-4 Graph Algorithms · topics 11-15
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:11, slug:'grid-as-graph-4-directional-neighbors-obstacles-as-walls-multi-source-bfs', icon:'grid', title:'Grid as graph — 4-directional neighbors, obstacles as walls, multi-source BFS',
  hook:`2D grid ka har cell ek node, upar-neeche-left-right padosi edge. **Deewar ('#') wale cell skip.** **Kai starting points se ek saath BFS (multi-source) = "sabse paas wale source tak doori".** Asli me **BFS vs Floyd 3000 random grids par 0 mismatch**; **multi-source vs Manhattan brute 3000 grids par 0 mismatch**; **2000x2000 grid, 1 lakh sources: multi-source BFS 186.3 ms; har source se alag BFS 20 sources par hi 1411.9 ms (sabke liye ~7060 s ka andaza).**`,
  points:[
    `**Grid = graph:** **cell (r, c) node; padosi (r+1,c), (r-1,c), (r,c+1), (r,c-1).** **Alag adjacency list banane ki zaroorat nahi.**`,
    `**Direction array:** [[dr = {1,-1,0,0}, dc = {0,0,1,-1}]] **loop se padosi.** **Bounds aur deewar jaanch zaroori.**`,
    `**Shortest path (unweighted):** **BFS se steps ginti.**`,
    `**Asli sahi hai:** **3000 random grids (deewar '#' ke saath) par BFS ki doori Floyd-Warshall se barabar: 0 mismatch.**`,
    `**Multi-source BFS:** **saare sources ko shuru me queue me doori 0 par daalo; ek BFS.** **Har cell ko sabse paas wale source ki doori milti.**`,
    `**Asli sahi hai (multi-source):** **3000 random grids par "sabse paas 1 tak doori" Manhattan brute (saare 1 se min) se barabar: 0 mismatch.**`,
    `**Asli time:** **2000x2000 grid, 1 lakh sources: multi-source BFS 186.3 ms (max doori 18).**`,
    `**Har source se alag BFS (asli):** **sirf 20 sources par 1411.9 ms.** **1 lakh ke liye ~7060 s ka andaza (ginti se, poora nahi chalaya).**`,
    `**Seekh:** **multi-source ek BFS me sab; sources se alag-alag BFS lagana kaafi dheema.**`,
    `**Kahan aata:** **rotting oranges, walls and gates, 01 matrix (nearest 0).**`,
    `**Visited:** **doori array -1 se bharo ya visited grid; push par mark.**`,
    `**Galtiyan:** (1) **Bounds jaanch bhoolna.** (2) **Deewar par chalna.** (3) **Har source se alag BFS (asli ~7060 s andaza).** (4) **Pop par visited mark.** (5) **r, c ulta-sidha index.** (6) **Source hi deewar ho to alag handle na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// BFS vs Floyd 3000 grids : mismatch 0 ; multi-source vs Manhattan brute 3000 : mismatch 0
// 2000x2000, 1e5 sources : multi-source BFS 186.3 ms ; separate BFS per source: 20 sources 1411.9 ms

int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
vector<vector<int>> dist(R, vector<int>(C, -1));
queue<pair<int,int>> q;
for (auto [r,c] : sources) { dist[r][c] = 0; q.push({r,c}); }   // sab ek saath
while (!q.empty()) {
    auto [r,c] = q.front(); q.pop();
    for (int k = 0; k < 4; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr<0||nc<0||nr>=R||nc>=C||g[nr][nc]=='#'||dist[nr][nc]!=-1) continue;
        dist[nr][nc] = dist[r][c] + 1; q.push({nr,nc});
    }
}`, note:NOTE},
  mistakes:[
    `**Har source se alag BFS chalana.** Asli me 20 sources par hi 1411.9 ms; multi-source se 1 lakh sources par 186.3 ms.`,
    `**Bounds jaanch bhoolna.** Grid ke kinare par index bahar jaakar galat/crash.`],
  quiz:[
    {q:`Multi-source BFS kaise?`, a:`**Saare sources ko doori 0 ke saath shuru me queue me daalo aur ek BFS chalao.**`},
    {q:`Grid ke padosi?`, a:`**4 direction (ya 8); bounds aur deewar jaanch ke saath.**`}],
  recap:`Grid=graph, direction array, BFS, sahi (asli), multi-source, sahi (asli), time, alag BFS, seekh, kahan, visited, galtiyan.`,
  can:[`Grid par BFS likh sakte ho.`, `Multi-source BFS pehchan kar lagaa sakte ho.`]},

{ i:12, slug:'number-of-islands-bfs-dfs-dsu-flood-fill', icon:'map', title:'Number of islands — BFS/DFS/DSU — flood fill',
  hook:`Islands = **juda hua land ka har tukda.** **Flood fill: ek land cell se shuru, uske saare juday land cells ko "visited" karo; ek baar shuru = ek island.** Asli me **BFS vs DSU 3000 grids par 0 mismatch**; **8-direction ginti 4-direction se 3000 me 1379 grids par alag**; **recursive flood fill all-land grid par 300x300 theek, 1000x1000 aur 2000x2000 par segfault; BFS 2000x2000 (40 lakh cells) par theek.**`,
  points:[
    `**Flood fill:** **grid ke har cell par dekho; land aur unvisited ho to ginti +1 aur uske saare juday land mark karo.**`,
    `**Teen tareeke:** **BFS (queue), DFS (recursion ya stack), DSU (juday cells union).**`,
    `**Asli sahi hai:** **3000 random grids par BFS flood fill aur DSU ki island ginti barabar: 0 mismatch.**`,
    `**4 vs 8 direction (asli):** **8-direction (tirche bhi juday) ginti 4-direction se 3000 me 1379 grids par alag.** **Sawal padho: tirche juday maane jaate?**`,
    `**Recursion ki seema (asli):** **sab land grid par recursive flood fill: 300x300 theek, 1000x1000 segfault, 2000x2000 segfault (8 MB stack).**`,
    `**BFS (asli):** **2000x2000 (40 lakh cells) sab land par bhi theek chala.** **Bade grid par BFS ya iterative.**`,
    `**DSU vs iterative DFS (pichhle chapter ka asli):** **2000x2000, 55% land: DSU 55.0 ms, iterative DFS 125.4 ms.**`,
    `**Visited ka tareeka:** **grid me hi '1' ko '0' kar do (input badalna) ya alag visited array.** **Input badalna sawal ki ijazat par.**`,
    `**Time/space:** **O(R * C) time; space visited + queue/stack (ya recursion depth).**`,
    `**Variants:** **max area of island, surrounded regions, closed islands.**`,
    `**Kab DSU:** **jab cells dheere-dheere land bane (islands II) tab online ginti.**`,
    `**Galtiyan:** (1) **Bade grid par recursion (asli 1000x1000 segfault).** (2) **4/8 direction galat samajhna (1379/3000 alag).** (3) **Visited mark pop par.** (4) **Char '1' aur int 1 ka mismatch.** (5) **Bounds.** (6) **Input badalna jab mana ho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// BFS vs DSU 3000 grids : mismatch 0 ; 8-direction differs from 4-direction in 1379 of 3000
// all-land recursive flood fill : 300x300 ok, 1000x1000 segfault, 2000x2000 segfault ; BFS 2000x2000 ok

int numIslands(vector<vector<char>> g) {
    int R = g.size(), C = g[0].size(), cnt = 0;
    int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
    for (int i = 0; i < R; i++) for (int j = 0; j < C; j++) if (g[i][j] == '1') {
        cnt++; g[i][j] = '0';
        queue<pair<int,int>> q; q.push({i,j});
        while (!q.empty()) {
            auto [r,c] = q.front(); q.pop();
            for (int k = 0; k < 4; k++) {
                int nr = r+dr[k], nc = c+dc[k];
                if (nr>=0 && nc>=0 && nr<R && nc<C && g[nr][nc]=='1') { g[nr][nc]='0'; q.push({nr,nc}); }
            }
        }
    }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Bade grid par recursive flood fill.** Asli me sab-land 1000x1000 par segfault aaya; BFS 2000x2000 par theek.`,
    `**Tirche padosi ko juday maan lena ya nahi, bina padhe.** Asli me 3000 me 1379 grids par ginti alag.`],
  quiz:[
    {q:`Island ginti ka vichar?`, a:`**Har unvisited land par flood fill; ek baar shuru = ek island.**`},
    {q:`Bade grid par kya?`, a:`**BFS ya iterative DFS, recursion nahi.**`}],
  recap:`Flood fill, teen tareeke, sahi (asli), 4 vs 8, recursion seema, BFS, DSU vs DFS, visited, time, variants, DSU kab, galtiyan.`,
  can:[`Number of Islands BFS se likh sakte ho.`, `Recursion ki seema pehchan sakte ho.`]},

{ i:13, slug:'word-ladder-bfs-on-word-graph-each-word-node-edit-distance-1-edge', icon:'link', title:'Word ladder — BFS on word graph — each word = node, edit distance 1 = edge',
  hook:`Word Ladder: **ek word se doosre tak, har step me ek akshar badlo, har beech ka word dictionary me ho.** **Har word node, ek akshar ka fark = edge; sabse chhota raasta = BFS.** Asli me **teen tareeke (pattern map, pairwise graph, bidirectional) 2000 random dictionaries par 0 mismatch**; **graph banana N = 10,000 par pairwise 138.0 ms vs pattern 10.9 ms**; **60,000 words par bidirectional BFS ne 47,876 nodes dekhe vs ek-taraf 569,113.**`,
  points:[
    `**Graph:** **word = node; do word me ek hi akshar alag to edge.** **BFS se sabse chhoti ladder.**`,
    `**Pairwise graph:** **saari jodiyan compare: O(N^2 * L).** **Dheema.**`,
    `**Wildcard pattern map:** **har word ke L patterns (h*t, *ot, ho*) banao; ek hi pattern wale words padosi.** **O(N * L) approx.**`,
    `**Asli sahi hai:** **teeno tareeke (pattern map BFS, pairwise graph BFS, bidirectional BFS) 2000 random dictionaries (3-akshar words {a,b,c}, 5-24 words) par barabar: 0 mismatch; 2000 me se 1745 me raasta mila.**`,
    `**Graph banana (asli):** **N = 2000: pairwise 10.2 ms (19,99,000 jodiyan) vs pattern 2.5 ms.** **N = 5000: 62.6 vs 6.6 ms.** **N = 10,000: 138.0 vs 10.9 ms (doosre run me 166.0 vs 12.0).** **Adjacency lists barabar.**`,
    `**Bidirectional BFS (asli):** **60,000 words (lambai 6, 7 akshar), 20 random jodiyan: ek-taraf BFS kul 5,69,113 nodes dekhta; bidirectional 47,876; jawab 20/20 barabar.**`,
    `**Kyon bidirectional tez:** **do chhote gole, ek bada gola nahi: dono taraf se milne tak.**`,
    `**Ladder ki lambai:** **LeetCode me words ki ginti (start milake) maangte; sawal padho.**`,
    `**Edge case:** **end word dictionary me nahi to 0 / koi raasta nahi.**`,
    `**Visited:** **dictionary se word hataate jao ya visited set.**`,
    `**Galtiyan:** (1) **O(N^2 L) pairwise graph bade N par (asli 138 vs 10.9 ms).** (2) **End word jaanch na karna.** (3) **Ek-taraf BFS par bade dictionary (asli 5.7 lakh vs 47 hazaar).** (4) **Lambai alag wale words compare.** (5) **Begin word ko dictionary me maanna.** (6) **Ladder lambai off-by-one.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 3 methods on 2000 random dictionaries : mismatch 0 (reachable 1745/2000)
// graph build N=10,000 : pairwise 138.0 ms | pattern 10.9 ms
// 60,000 words : one-way BFS visited 569,113 | bidirectional 47,876 ; 20/20 agree

int ladder(string b, string e, vector<string>& dict) {
    unordered_map<string, vector<string>> pat;
    for (auto& w : dict) for (int i = 0; i < (int)w.size(); i++) { string p = w; p[i] = '*'; pat[p].push_back(w); }
    queue<pair<string,int>> q; q.push({b, 1}); unordered_set<string> seen{b};
    while (!q.empty()) {
        auto [w, d] = q.front(); q.pop();
        if (w == e) return d;
        for (int i = 0; i < (int)w.size(); i++) { string p = w; p[i] = '*';
            for (auto& nx : pat[p]) if (seen.insert(nx).second) q.push({nx, d + 1}); }
    }
    return 0;
}`, note:NOTE},
  mistakes:[
    `**Saari jodiyan compare karke graph banana.** Asli N = 10,000 par 138.0 ms, pattern map se 10.9 ms.`,
    `**Bade dictionary par sirf ek-taraf BFS.** Asli 60,000 words par 5,69,113 nodes dekhe; bidirectional ne 47,876.`],
  quiz:[
    {q:`Word ladder me edge kab?`, a:`**Do word me ek hi akshar ka fark ho.**`},
    {q:`Pattern map ka fayda?`, a:`**Padosi dhundhne ke liye saari jodiyan compare nahi karni (asli 138.0 vs 10.9 ms).**`}],
  recap:`Graph, pairwise, pattern, sahi (asli), graph banana (asli), bidirectional (asli), kyon, lambai, edge case, visited, galtiyan.`,
  can:[`Word Ladder pattern map ke saath likh sakte ho.`, `Bidirectional BFS ka fayda bata sakte ho.`]},

{ i:14, slug:'a-search-bfs-with-heuristic-optimal-if-heuristic-admissible', icon:'compass', title:'A* search — BFS with heuristic — optimal if heuristic admissible',
  hook:`A* = Dijkstra jaisa, par heap me **f = g + h** se chunte (g = ab tak ki doori, h = manzil tak ka andaza). **h kabhi zyada na bataye (admissible) to jawab sabse chhota raasta.** Asli me **Manhattan-heuristic A* BFS se 3000 chhote grids par 0 mismatch**; **1000x1000, 25% deewar: A* ne 2,74,789 nodes kholay (35.6 ms) vs Dijkstra 7,45,086 (84.7 ms), dono lambai 1998**; **weighted A* (h x 3) 3,819 nodes, 1.3 ms par raasta ~14% lamba (2278)**; aur **khule grid par A* aur Dijkstra dono 10 lakh nodes.**`,
  points:[
    `**Idea:** **heap ko f(n) = g(n) + h(n) se kramit karo.** **h = manzil ki taraf ka andaza.**`,
    `**Admissible:** **h asli doori se kabhi bada nahi.** **Grid (4-direction) me Manhattan doori admissible.**`,
    `**Asli sahi hai:** **A* (Manhattan) ka raasta BFS ki lambai se 3000 chhote random grids par barabar: 0 mismatch.**`,
    `**Asli time (1000x1000, 25% deewar, kone se kone):** **A* Manhattan: lambai 1998, 2,74,789 nodes, 35.6 ms.** **Dijkstra (h = 0): lambai 1998, 7,45,086 nodes, 84.7 ms.** **Yaani A* kam khojta.**`,
    `**Weighted A* (asli):** **h ko 3 se guna (admissible nahi): raasta 2278 (~14% lamba), sirf 3,819 nodes, 1.3 ms.** **Tez par optimal nahi.**`,
    `**Khula grid (asli):** **1000x1000 bina deewar par A* aur Dijkstra dono ne 10,00,000 nodes khole (barabar f par tie-breaking).** **Har haal me A* tez nahi.**`,
    `**h = 0:** **A* = Dijkstra.**`,
    `**Consistent heuristic:** **h(u) <= w(u,v) + h(v); to har node ek hi baar finalize.**`,
    `**Kab use:** **game pathfinding, maps, puzzle (8-puzzle), jab ek manzil ho aur achha h mile.**`,
    `**Kab nahi:** **saari doori chahiye ya h na mile: Dijkstra/BFS.**`,
    `**Galtiyan:** (1) **Inadmissible h par optimal ka daawa (asli 2278 vs 1998).** (2) **Hamesha A* ko tez maanna (khula grid par barabar).** (3) **h ko g ke saath galat jodna.** (4) **Stale entry skip na karna.** (5) **8-direction par Manhattan.** (6) **Tie-breaking se mapi expansions par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// A* (Manhattan) vs BFS 3000 small grids : mismatch 0
// 1000x1000 25% walls : A* len 1998, 274,789 expanded, 35.6 ms | Dijkstra len 1998, 745,086, 84.7 ms
// weighted (h*3): len 2278, 3,819 expanded, 1.3 ms | open grid: both 1,000,000 expanded

auto h = [&](int r, int c) { return abs(r - tr) + abs(c - tc); };   // Manhattan, admissible
priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> q;  // (f, r, c)
g[sr][sc] = 0; q.push({h(sr,sc), sr, sc});
while (!q.empty()) {
    auto [f, r, c] = q.top(); q.pop();
    if (f > g[r][c] + h(r,c)) continue;           // stale
    if (r == tr && c == tc) break;
    for (int k = 0; k < 4; k++) { /* padosi: g badhao, q.push({g+h, nr, nc}) */ }
}`, note:NOTE},
  mistakes:[
    `**Inadmissible heuristic par optimal jawab maan lena.** Asli me h x 3 se raasta 2278 mila jabki sahi 1998.`,
    `**Sochna ki A* hamesha tez.** Asli khule 1000x1000 grid par A* aur Dijkstra dono ne 10 lakh nodes khole.`],
  quiz:[
    {q:`Admissible heuristic kya?`, a:`**Jo asli bachi doori ko kabhi zyada na bataye.**`},
    {q:`h = 0 par A*?`, a:`**Dijkstra.**`}],
  recap:`Idea, admissible, sahi (asli), asli time, weighted (asli), khula grid (asli), h=0, consistent, kab, kab nahi, galtiyan.`,
  can:[`A* ka f = g + h samjha sakte ho.`, `Admissible heuristic ka matlab bata sakte ho.`]},

{ i:15, slug:'practice-number-of-islands-clone-graph-course-schedule-i-ii-pacific-atlantic-water-flow-word-ladder', icon:'code', title:'Practice: Number of Islands, Clone Graph, Course Schedule I&II, Pacific Atlantic Water Flow, Word Ladder',
  hook:`Ye page **practice** ka reading-page hai. **LeetCode ka asli judge yahan NAHI chalaya;** apne tareeke se random jaanch (brute se milaan) ki. Asli me **Clone Graph (DFS + original-to-copy map) 2000 random graphs par 0 mismatch**; **Pacific Atlantic (border se ulta multi-source BFS) per-cell DFS brute se 3000 grids par 0 mismatch**; baaki teen pichhle pages ke asli nateeje.`,
  points:[
    `**Number of Islands:** **flood fill (BFS), asli: DSU se 0 mismatch; bade grid par recursion segfault (pichhla page).**`,
    `**Clone Graph:** **DFS/BFS ke saath map original-node se copy-node.** **Map hi visited bhi.**`,
    `**Asli sahi hai (Clone Graph):** **2000 random graphs par clone ka structure original ke barabar aur koi node original ke saath saajha nahi: 0 mismatch.**`,
    `**Course Schedule I:** **kya sab course ho sakte? = directed graph me cycle nahi.** **Kahn ya 3-color DFS (topological-sort page ke asli nateeje: cycle faisla 0 mismatch).**`,
    `**Course Schedule II:** **ek valid order = topological order.** **Kahn aur DFS dono ke order valid nikle (asli).**`,
    `**Pacific Atlantic:** **border se ulta chadho (ucha ya barabar padosi), do multi-source BFS; dono me aane wale cells.**`,
    `**Asli sahi hai (Pacific Atlantic):** **per-cell DFS brute se 3000 random grids par 0 mismatch.**`,
    `**Asli time (Pacific Atlantic):** **2000x2000 random heights: 2.8 ms, par sirf 11 cells dono ocean tak; ye aasaan case, har input ka daawa nahi.**`,
    `**Word Ladder:** **pattern map + BFS; bade par bidirectional (asli 47,876 vs 5,69,113 nodes).**`,
    `**Pehchan:** **grid ka juda hissa -> flood fill; dependency -> topological sort; "kai jagah se ek saath" -> multi-source BFS.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; Ranking/accept ka daawa nahi.**`,
    `**Galtiyan:** (1) **Pacific Atlantic me seedha (neeche) chadhna ki jagah ulta na sochna.** (2) **Clone Graph me map bhoolna (cycle me infinite loop).** (3) **Course Schedule me cycle ka faisla bina visited state.** (4) **Island me recursion bade grid par.** (5) **Word Ladder me end jaanch.** (6) **Sirf example pass dekh kar sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// Clone Graph 2000 random : structure/sharing mismatch 0
// Pacific Atlantic vs per-cell DFS brute 3000 : mismatch 0 ; 2000x2000 : 2.8 ms (11 cells)

Node* cloneGraph(Node* n) {
    if (!n) return nullptr;
    unordered_map<Node*, Node*> m;
    function<Node*(Node*)> dfs = [&](Node* u) -> Node* {
        if (m.count(u)) return m[u];
        Node* c = new Node(u->val); m[u] = c;     // pehle map, phir padosi
        for (Node* v : u->neighbors) c->neighbors.push_back(dfs(v));
        return c;
    };
    return dfs(n);
}`, note:NOTE},
  mistakes:[
    `**Clone Graph me map pehle na daalna.** Cycle wale graph me infinite recursion.`,
    `**Sirf LeetCode example pass hone par solution sahi maan lena.** Yahan bhi randomized brute se milaan kiya, par asli judge nahi chala.`],
  quiz:[
    {q:`Course Schedule ka graph sawal?`, a:`**Directed graph me cycle hai ya nahi (topological sort).**`},
    {q:`Pacific Atlantic ka trick?`, a:`**Border se ulta chadhte hue do multi-source BFS, dono ka intersection.**`}],
  recap:`Islands, Clone Graph, Course Schedule I/II, Pacific Atlantic, Word Ladder, pehchan, judge, galtiyan.`,
  can:[`In paanchon sawalon ka pattern pehchan sakte ho.`, `Apne solution ko brute se milaan karna jaante ho.`]},
];
