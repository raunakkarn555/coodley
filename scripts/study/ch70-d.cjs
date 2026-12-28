// Stage 4.6 · Chapter c4-6-5 Advanced Graphs · topics 13-16 (bipartite + interview)
const NOTE = 'Interview pages "mera tareeka" hain, naapi hui cheez nahi. Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) run ki; ms aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:13, icon:'users', title:'Bipartite check and basic bipartite matching idea',
  hook:`Graph **bipartite** hai agar nodes ko do rang (do teams) me baanta ja sake ki har edge alag rang ke beech ho. Equivalent: **koi odd cycle nahi.** BFS/DFS se rang lagao. **Matching:** ek-ek jodi aise jisme koi node do baar na aaye; bipartite me Kuhn (augmenting path) se. Asli run: **BFS colouring saare 2-colourings ke brute se 3000 par 0 mismatch (self-loop = bipartite nahi)**; **Kuhn matching saari jodiyon ke brute se 3000 par 0 mismatch**; **3000x3000, har left node par 5 random edges: matching 2973, 14.6 ms.**`,
  points:[
    `**Bipartite:** **nodes do group, har edge alag group ke beech.**`,
    `**Odd cycle:** **graph bipartite tabhi jab koi odd length cycle na ho (maanya result, verify karo).**`,
    `**Rang lagana:** **BFS se; padosi ko ulta rang; kisi padosi ka wahi rang mila to bipartite nahi.**`,
    `**Sahi (asli):** **3000 random graphs par BFS colouring ka haan/na saare 2^n 2-colourings try karne wale brute se barabar: 0 mismatch.**`,
    `**Self-loop:** **koi node apne se juda to bipartite nahi.** Asli jaanch me shamil.`,
    `**Disconnected:** **har component par alag BFS.**`,
    `**Matching:** **left-right jodiyon me koi node do baar nahi.** Maximum matching sabse zyada jodiyan.`,
    `**Kuhn:** **har left node ke liye augmenting path DFS se dhundo; mile to matching ek badhti.** O(V * E).`,
    `**Sahi (asli):** **3000 random bipartite graphs par Kuhn ka size saari jodiyon wale exhaustive brute se barabar: 0 mismatch.**`,
    `**Asli (3000 x 3000, 5 random edges har left node par):** **matching 2973, 14.6 ms.**`,
    `**Galtiyan:** (1) **Disconnected graph ke liye ek hi BFS.** (2) **Self-loop bhoolna.** (3) **Matching ko "har edge ek baar" samajhna.** (4) **Kuhn me visited har left node ke liye naya na karna.** (5) **Directed edge ko bhi undirected ki tarah maan lena.** (6) **Odd cycle wale result ko bina shart ke general graph par laagu karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: BFS 2-colouring vs all 2-colourings 3000 : 0 ; Kuhn matching vs exhaustive 3000 : 0 ; Kuhn 3000x3000 (5 edges/left): matching 2973, 14.6 ms
bool tryKuhn(int u, vector<char>& vis) {
    for (int v : g[u]) {
        if (vis[v]) continue; vis[v] = 1;
        if (matchR[v] == -1 || tryKuhn(matchR[v], vis)) { matchR[v] = u; return true; }
    }
    return false;
}
for (int i = 0; i < L; i++) { vector<char> vis(R, 0); if (tryKuhn(i, vis)) matching++; }`, note:NOTE},
  mistakes:[
    `**Disconnected graph ke liye ek hi BFS.** Har component par alag rang lagao.`,
    `**Kuhn me har left node par naya visited na banana.** Purane markers se galat natija.`],
  quiz:[
    {q:`Bipartite hone ki shart?`, a:`**Koi odd cycle nahi; do rang ka vibhajan.**`},
    {q:`Kuhn kya karta?`, a:`**Har left node ke liye augmenting path dhundta, matching badhata.**`}],
  recap:`Bipartite, odd cycle, rang, sahi, self-loop, disconnected, matching, Kuhn, sahi, asli, galtiyan.`,
  can:[`Bipartite check likh sakte ho.`, `Kuhn matching ka idea bata sakte ho.`]},

{ i:14, icon:'mic', title:'Interview: Dijkstra vs Bellman-Ford vs Floyd-Warshall — when do you use each?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **ek source, non-negative weights: Dijkstra. Negative weights ya negative cycle ka pata lagana: Bellman-Ford. Saare jodon ki doori, chhota graph (n ~ kuch sau): Floyd-Warshall.** Asli (n = 2 lakh, m = 10 lakh random): **Dijkstra 124.8 ms, Bellman-Ford (early exit) 64.5 ms (16 round)**; par **path graph ulte kram par Bellman-Ford 4999 round, 17.8 ms (n = 5000)**; **Floyd n = 500 par 98.8 ms vs n x Dijkstra 40.6 ms.**`,
  points:[
    `**Jawab ka dhaancha:** **(1) negative weight? (2) kitne sources? (3) graph ka size/dense? (4) ek asli number.**`,
    `**Dijkstra:** **ek source, non-negative; O((V + E) log V).** Sabse aam.`,
    `**Bellman-Ford:** **negative weights, negative cycle detection; O(V * E).**`,
    `**Floyd-Warshall:** **all pairs, n chhota; O(n^3), memory n^2.**`,
    `**Asli (random n = 2 lakh, m = 10 lakh):** **Dijkstra 124.8 ms; Bellman-Ford early exit 64.5 ms, 16 round; jawab barabar.** Random graph par BF kam round me ruka.`,
    `**Seekh:** **worst case aur typical alag; BF ki O(V * E) asli input par nirbhar (path graph ulte kram par 4999 round, 17.8 ms n = 5000).**`,
    `**Floyd vs n x Dijkstra (asli, sparse):** **n = 500: 98.8 vs 40.6 ms; n = 800: 386.2 vs 102.3 ms.** Floyd saral, par sparse me n x Dijkstra tez.`,
    `**Negative edge par Dijkstra:** **asli me "ek baar final" wala 1200 me se 25 graphs par galat; isliye negative par Dijkstra nahi bolna.**`,
    `**0/1 weights ya DAG:** **0-1 BFS / topological DP; ye bhi bolna aapko alag dikhata.**`,
    `**Mera tareeka:** **pehle poocho "negative weights hain? ek source ya sab?" phir chuno aur ek number se wajah do.**`,
    `**Galtiyan:** (1) **Negative weight par Dijkstra.** (2) **Bellman-Ford ko hamesha dheema bolna (random par tez nikla).** (3) **Floyd ko bade n par.** (4) **INF + INF overflow.** (5) **Complexity bina input ka prakar bataye.** (6) **Asli number ke bina daava.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// n=2e5 m=1e6 random: Dijkstra 124.8 ms | Bellman-Ford early exit 64.5 ms (16 rounds) ; path graph reversed n=5000: BF 4999 rounds 17.8 ms
// Floyd vs n x Dijkstra (m=5n): n=500 98.8 vs 40.6 ms ; n=800 386.2 vs 102.3 ms
// one source, non-negative -> Dijkstra | negative weights / negative cycle -> Bellman-Ford | all pairs, small n -> Floyd`, note:NOTE},
  mistakes:[
    `**Negative weight par Dijkstra batana.** Asli me "ek baar final" wala 1200 me se 25 par galat.`,
    `**Bellman-Ford ko hamesha dheema bolna.** Random graph par wo 16 round me ruka aur Dijkstra se tez nikla.`],
  quiz:[
    {q:`Negative weights par?`, a:`**Bellman-Ford.**`},
    {q:`All pairs, chhota n?`, a:`**Floyd-Warshall (sparse me n x Dijkstra bhi).**`}],
  recap:`Dhaancha, Dijkstra, BF, Floyd, asli, seekh, Floyd tulna, negative, 0/1, mera tareeka, galtiyan.`,
  can:[`Teeno me chunav kar sakte ho.`, `Wajah asli numbers se de sakte ho.`]},

{ i:15, icon:'mic', title:'Interview: How do you detect a negative cycle?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **Bellman-Ford chalao; n-wi round me bhi koi sudhar ho to negative cycle. Ya Floyd chalakar kisi d[i][i] < 0 dekho.** Asli: **virtual source (sab doori 0) wala Bellman-Ford Floyd diagonal se 3000 par 0 mismatch**; **cycle nikalne par (1603 cases me) har nikali hui cycle sach me negative nikli, 0 galat**; **source se pahunch wali cycle ka faisla bhi Floyd se 3000 par barabar.**`,
  points:[
    `**Bellman-Ford tareeka:** **n - 1 round ke baad ek aur round; sudhar hua to negative cycle.**`,
    `**Floyd tareeka:** **Floyd ke baad kisi bhi d[i][i] < 0 to cycle.** Asli: 0 -> 1 (1), 1 -> 2 (-3), 2 -> 0 (1) me d[0][0] = -1.`,
    `**Source se pahunch ki shart:** **ek source se chalao to sirf wahi cycle dikhegi jo source se pahunch me ho.** Poore graph ke liye virtual source (sab nodes ki doori 0 se shuru).`,
    `**Sahi (asli):** **virtual-source Bellman-Ford ka faisla Floyd diagonal se 3000 par barabar: 0 mismatch.**`,
    `**Source se pahunch (asli):** **3000 graphs par "source se pahunch wali negative cycle" ka faisla Floyd se barabar: 0 mismatch.**`,
    `**Cycle nikalna:** **jis node par n-wi round me sudhar hua use parent par n baar chalo (cycle ke andar pahunchne ko), phir parent chalkar cycle likho.**`,
    `**Sahi (asli):** **1603 cases me nikali gayi cycle ke edges maujood aur kul weight negative: 0 galat.**`,
    `**Complexity:** **O(V * E); Floyd O(n^3).**`,
    `**Zero-weight cycle:** **negative nahi, isliye cycle nahi maanna (strictly < 0).**`,
    `**Mera tareeka:** **bolo "Bellman-Ford ka n-wa round; poore graph ke liye sab doori 0; cycle chahiye to parent chalo".**`,
    `**Galtiyan:** (1) **Sirf n - 1 round par ruk jaana.** (2) **Source se na pahunch wali cycle ko bhi dekhna (ya na dekhna) sawal padhe bina.** (3) **Zero-weight cycle ko negative maanna.** (4) **Undirected negative edge ko cycle na samajhna (ek edge u-v-u cycle ban jaata).** (5) **INF se relax.** (6) **Cycle nikalne me n baar parent chalna bhoolna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// virtual-source Bellman-Ford verdict vs Floyd diagonal 3000 : 0 ; extracted cycles (1603) all truly negative ; reachable-from-source verdict vs Floyd 3000 : 0
vector<long long> d(n, 0); vector<int> par(n, -1); int x = -1;
for (int it = 0; it < n; it++) {
    x = -1;
    for (auto& e : edges) if (d[e.u] + e.w < d[e.v]) { d[e.v] = d[e.u] + e.w; par[e.v] = e.u; x = e.v; }
    if (x == -1) break;
}
// x != -1 -> negative cycle ; for (i < n) x = par[x]; then walk par from x to list the cycle`, note:NOTE},
  mistakes:[
    `**Sirf n - 1 round par ruk jaana.** Cycle ke liye n-wi round chahiye.`,
    `**Zero-weight cycle ko negative maanna.** Strictly negative (< 0) chahiye.`],
  quiz:[
    {q:`Bellman-Ford se negative cycle kaise?`, a:`**n-wi round me bhi sudhar.**`},
    {q:`Poore graph ke liye?`, a:`**Virtual source: sab nodes ki doori 0 se shuru.**`}],
  recap:`Bellman-Ford, Floyd, pahunch ki shart, sahi, pahunch, cycle nikalna, sahi, complexity, zero-weight, mera tareeka, galtiyan.`,
  can:[`Negative cycle pakad sakte ho.`, `Cycle nikal sakte ho.`]},

{ i:16, icon:'mic', title:'Interview: Find critical connections in a network',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **critical connection = bridge; ek DFS me tin/low se O(V + E).** Brute: har edge hatakar juda hone ki jaanch O(E * (V + E)). Asli: **n = 2000, m = 2500 par Tarjan 0.13 ms, brute 233.6 ms, dono ke 522 bridges barabar**; **brute ko n = 1 lakh, m = 1.25 lakh par le jaayein to ~5,84,114 ms (andaza, scale)**; **n = 10 lakh, m ~ 15 lakh par iterative bridges 480.4 ms.**`,
  points:[
    `**Jawab ka dhaancha:** **(1) bridge kya, (2) brute, (3) tin/low wala O(V + E), (4) edge-id aur recursion ke jaal.**`,
    `**Brute:** **har edge hatao, components ginti dekho; badhi to bridge.** O(E * (V + E)).`,
    `**Optimal:** **DFS, tin aur low; tree edge (p, u) bridge jab low[u] > tin[p].** O(V + E).`,
    `**Asli (n = 2000, m = 2500):** **Tarjan 0.13 ms, brute 233.6 ms, 522 bridges, dono barabar.**`,
    `**Scale (andaza):** **brute ko n = 1,00,000, m = 1,25,000 par ~5,84,114 ms; ye 233.6 ms ko m * (n + m) ke anupaat se badhaya, napa nahi.**`,
    `**Bada naap (asli, iterative):** **n = 10 lakh, m ~ 15 lakh par 480.4 ms, 1,72,358 bridges.**`,
    `**Jaal 1 (parallel edges):** **parent ko edge id se skip karo; node se karne par 1993 me se 1247 multigraphs galat.**`,
    `**Jaal 2 (recursion):** **10 lakh chain par recursive DFS default stack par crash (asli); iterative DFS.**`,
    `**Jaal 3 (juda nahi):** **har component par DFS.**`,
    `**Mera tareeka:** **pehle brute bolo (saral), phir kaho "ek DFS me low-link se O(V + E)", phir parallel edge aur recursion ka dhyan.**`,
    `**Galtiyan:** (1) **Parent ko node se skip karna.** (2) **Bade n par recursion.** (3) **low[v] > tin[u] ki jagah >= (wo articulation point ki shart).** (4) **Juda na ho to ek hi DFS.** (5) **Brute ke est ko napa hua batana.** (6) **Bina brute ke seedha formula ratna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// n=2000 m=2500: Tarjan 0.13 ms vs remove-each-edge brute 233.6 ms (522 bridges, equal) ; brute n=1e5, m=1.25e5 ~ 584,114 ms (andaza)
// n=1e6 m~1.5e6 iterative: 480.4 ms, 172,358 bridges ; skip-parent-by-vertex wrong in 1247 of 1993 multigraphs
tin[u] = low[u] = timer++;
for (auto [v, id] : g[u]) {
    if (id == parentEdge) continue;                  // edge id, not vertex
    if (tin[v] != -1) low[u] = min(low[u], tin[v]);
    else { dfs(v, id); low[u] = min(low[u], low[v]); if (low[v] > tin[u]) bridges.push_back(id); }
}`, note:NOTE},
  mistakes:[
    `**Bridge ki jagah articulation shart (>=) likhna.** Bridge ke liye low[v] > tin[u] (strict).`,
    `**Brute ke andaze (~5,84,114 ms) ko napa hua batana.** Wo m * (n + m) se scale kiya hua hai.`],
  quiz:[
    {q:`Critical connection kya?`, a:`**Bridge; hatane par network toote.**`},
    {q:`O(V + E) tareeka?`, a:`**Ek DFS me tin/low; low[v] > tin[u] par bridge.**`}],
  recap:`Dhaancha, brute, optimal, asli, scale, bada naap, parallel edge, recursion, juda nahi, mera tareeka, galtiyan.`,
  can:[`Critical connections ka jawab de sakte ho.`, `Brute se optimal tak ka safar bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
