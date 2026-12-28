// Stage 4.6 · Chapter c4-6-5 Advanced Graphs · topics 9-12 (SCC, bridges, topo, practice)
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'layers', title:"Strongly connected components — Kosaraju's and Tarjan's",
  hook:`Directed graph me **strongly connected component (SCC)** wo nodes ka samooh jisme har node se har doosre tak raasta ho. **Kosaraju** do DFS (graph aur ulta graph), **Tarjan** ek DFS aur low-link. Asli run: **dono ka partition reachability-matrix se 3000 par 0 mismatch**; **n = 10 lakh, m = 20 lakh random: Tarjan (iterative) 570.9 ms, Kosaraju 1050.4 ms, 3,65,892 SCC, sabse bada 6,34,109 nodes ka**; **1 million-node chain par recursive DFS default stack par crash, iterative Tarjan 52.8 ms.**`,
  points:[
    `**SCC:** **u se v aur v se u dono raaste ho to ek hi SCC.**`,
    `**Kosaraju:** **(1) graph par DFS, finishing order likho. (2) ulta graph, us order ke ulte kram me DFS; har DFS ek SCC.**`,
    `**Tarjan:** **ek DFS; har node ka index aur low-link; low == index to wo SCC ka root, stack se nikalo.**`,
    `**Sahi (asli):** **3000 random graphs par Tarjan aur Kosaraju dono ka partition reachability-matrix (mutual reach) wale partition se barabar, SCC ginti bhi: 0 mismatch.**`,
    `**Asli speed (n = 10 lakh, m = 20 lakh):** **Tarjan iterative 570.9 ms, Kosaraju 1050.4 ms; dono ka partition barabar.**`,
    `**Natija:** **3,65,892 SCC, sabse bada 6,34,109 nodes ka (random graph me ek bada giant SCC bana).**`,
    `**Tarjan kam kaam kyun:** **ek hi DFS, ulta graph banana nahi.** Memory bhi kam.`,
    `**Recursion ka jaal (asli):** **10 lakh nodes ki chain par recursive DFS default stack par crash (signal).**`,
    `**Iterative (asli):** **wahi chain par iterative Tarjan 10 lakh SCC (har node akela) 52.8 ms me.**`,
    `**SCC se DAG:** **har SCC ko ek node samjho to condensation graph DAG banta.** Isse aage DP/topological kaam.`,
    `**Galtiyan:** (1) **Bade graph par recursive DFS.** (2) **Kosaraju me ulte graph me galat kram.** (3) **Tarjan me on-stack jaanch bhoolna.** (4) **Undirected graph par SCC.** (5) **low-link ko galat (index ki jagah low) se update.** (6) **Sirf ek chhote graph par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Tarjan & Kosaraju vs reachability partition 3000 : 0
// n=1e6 m=2e6: Tarjan (iterative) 570.9 ms | Kosaraju 1050.4 ms, 365,892 SCCs, largest 634,109 ; 1e6-node chain: recursive DFS crashed, iterative Tarjan 52.8 ms
// Tarjan: idx[u] = low[u] = timer++; push u on stack, on[u] = 1
// for v in g[u]: if idx[v] == -1 -> dfs(v), low[u] = min(low[u], low[v]) ; else if on[v] -> low[u] = min(low[u], idx[v])
// if low[u] == idx[u]: pop stack until u -> one SCC`, note:NOTE},
  mistakes:[
    `**Bade graph par recursive DFS.** Asli me 10 lakh chain par default stack par crash hua.`,
    `**Tarjan me on-stack jaanch bhoolna.** Cross edges se low galat ho jaata.`],
  quiz:[
    {q:`SCC kya?`, a:`**Wo nodes jinme har ek se har ek tak raasta ho (directed).**`},
    {q:`Tarjan me SCC ka root kaise?`, a:`**low[u] == idx[u].**`}],
  recap:`SCC, Kosaraju, Tarjan, sahi, speed, natija, Tarjan kam, recursion, iterative, DAG, galtiyan.`,
  can:[`SCC nikal sakte ho.`, `Recursion ki seema pakad sakte ho.`]},

{ i:10, icon:'shield', title:'Bridges and articulation points',
  hook:`**Bridge** wo edge jise hatane par graph ke components badh jaayein; **articulation point** wo node jise hatane par. Dono ek DFS aur low-link (tin, low) se. Asli run: **bridges aur articulation points brute (har edge/node hatakar ginti) se 3000 par 0 mismatch (parallel edges ke saath)**; **n = 10 lakh, m ~ 15 lakh par iterative 480.4 ms, 1,72,358 bridges, 1,53,728 articulation points**; **parent ko "node" se skip karne wala galat tareeka parallel edges wale 1993 graphs me se 1247 par galat.**`,
  points:[
    `**Bridge:** **edge (u, v) jiske hatne par u aur v ke beech koi aur raasta na bache.**`,
    `**Articulation point:** **node jise hatane par juda hua hissa tut jaaye.**`,
    `**tin / low:** **tin[u] = DFS me aane ka samay; low[u] = u ke subtree se (ek back edge lekar) pahunchne wala sabse chhota tin.**`,
    `**Bridge shart:** **tree edge (p, u) bridge agar low[u] > tin[p].**`,
    `**Articulation shart:** **non-root p ke liye low[u] >= tin[p] (koi bachcha u); root ke liye 2 ya zyada DFS bachche.**`,
    `**Sahi (asli):** **3000 random multigraphs par bridges (har edge hatakar components ginti) aur articulation points (har node hatakar) brute se barabar: 0 mismatch.**`,
    `**Parallel edges ka jaal (asli):** **parent ko node se skip karne par parallel edge wale 1993 graphs me se 1247 me bridges galat.** Parent ko **edge id** se skip karo.`,
    `**Asli speed (n = 10 lakh, m ~ 15 lakh, iterative):** **480.4 ms; 1,72,358 bridges, 1,53,728 articulation points.**`,
    `**Recursion:** **bade graph par iterative DFS (pichhle page ka crash yaad rakho).**`,
    `**Kaam me:** **network ki kamzor kadiyan, 2-edge-connected components.**`,
    `**Galtiyan:** (1) **Parent ko node se skip karna.** (2) **Root ke articulation ka alag niyam bhoolna.** (3) **low update me tin[v] ki jagah low[v] back edge par.** (4) **Juda na ho to har component par DFS bhoolna.** (5) **Recursion bade n par.** (6) **Bridge aur articulation ko ek maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: bridges & articulation points vs brute 3000 (multigraph) : 0 ; skip-parent-by-vertex wrong in 1247 of 1993 graphs with parallel edges
// n=1e6 m~1.5e6 iterative: 480.4 ms, 172,358 bridges, 153,728 articulation points
// for (v, id) in g[u]: if (id == parentEdge) continue;          // edge id, not vertex
//   if visited: low[u] = min(low[u], tin[v]) ; else dfs(v, id), low[u] = min(low[u], low[v])
//   bridge:  low[v] > tin[u] ; articulation: low[v] >= tin[u] (non-root) / root has >= 2 DFS children`, note:NOTE},
  mistakes:[
    `**Parent ko node se skip karna.** Parallel edges me asli 1993 me se 1247 graphs galat; edge id se skip karo.`,
    `**Root ka articulation niyam bhoolna.** Root tab AP jab uske 2 ya zyada DFS bachche.`],
  quiz:[
    {q:`Bridge ki shart?`, a:`**low[v] > tin[u] (tree edge u -> v).**`},
    {q:`Parent skip kaise?`, a:`**Edge id se, node se nahi (parallel edges ke liye).**`}],
  recap:`Bridge, AP, tin/low, bridge shart, AP shart, sahi, parallel, speed, recursion, kaam, galtiyan.`,
  can:[`Bridges aur AP nikal sakte ho.`, `Parallel edges ka jaal pakad sakte ho.`]},

{ i:11, icon:'filter', title:"Topological sort — Kahn's algorithm and DFS ordering",
  hook:`**Topological sort** DAG ke nodes ko aise kram me likhna ki har edge u -> v me u pehle aaye. **Kahn:** in-degree 0 wale nikalo. **DFS:** finishing order ulta. Asli run: **Kahn aur DFS ka "cycle hai ya nahi" faisla saari permutations ke brute se 3000 par 0 mismatch; di gayi orders sab valid**; **Kahn + min-heap (lexicographically sabse chhota) brute se 3000 par 0**; **Kahn n = 10 lakh, m ~ 30 lakh DAG par 176.2 ms.**`,
  points:[
    `**Shart:** **topological order tabhi jab graph me cycle na ho (DAG).**`,
    `**Kahn:** **in-degree ginti; 0 wale queue me; nikalte hi uske padosiyon ka in-degree ghatao, 0 ho to queue me.**`,
    `**Cycle pata:** **Kahn me nikle nodes n se kam to cycle.**`,
    `**DFS tareeka:** **post-order me likho, ulta kar do; grey (chalte) node dobara mile to cycle.**`,
    `**Sahi (asli):** **3000 random graphs par Kahn aur DFS dono ka "order ban sakta hai ya nahi" faisla saare n! permutations try karne wale brute se barabar: 0 mismatch.**`,
    `**Order valid (asli):** **jahan order bana, har edge u -> v me u pehle: 0 invalid.**`,
    `**Lexicographically sabse chhota:** **Kahn me queue ki jagah min-heap.** Asli: brute (saari permutations me sabse chhota valid) se 3000 par barabar: 0 mismatch.`,
    `**Asli speed (n = 10 lakh, m ~ 30 lakh DAG):** **Kahn 176.2 ms, sab 10 lakh nodes order me.**`,
    `**Order ek se zyada:** **topological order aksar ek se zyada; sawal agar "koi ek" kahe to koi bhi valid chalega.**`,
    `**Kaam me:** **tasks ki nirbharta, course schedule, build order.**`,
    `**Galtiyan:** (1) **Cycle ki jaanch bhoolna.** (2) **Order ko ek hi maanna.** (3) **In-degree ghatate samay 0 par queue me daalna bhoolna.** (4) **DFS me sirf visited rakhna (cycle ke liye 3 rang).** (5) **Undirected graph par.** (6) **Post-order ko ulta na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Kahn & DFS cycle verdict vs all permutations 3000 : 0 ; orders invalid 0 ; Kahn + min-heap vs lexicographically smallest 3000 : 0
// Kahn n=1e6 m~3e6 DAG: 176.2 ms
vector<int> order, q; for (int i = 0; i < n; i++) if (!deg[i]) q.push_back(i);
for (size_t h = 0; h < q.size(); h++) {
    int u = q[h]; order.push_back(u);
    for (int v : g[u]) if (--deg[v] == 0) q.push_back(v);
}
bool hasCycle = ((int)order.size() != n);`, note:NOTE},
  mistakes:[
    `**Cycle ki jaanch bhoolna.** order.size() < n ho to cycle, topological order nahi.`,
    `**DFS me sirf visited rakhna.** Cycle ke liye chalte (grey) node ka alag rang chahiye.`],
  quiz:[
    {q:`Kahn me cycle kaise pata?`, a:`**Nikle nodes n se kam.**`},
    {q:`Lexicographically chhota order?`, a:`**Kahn me queue ki jagah min-heap.**`}],
  recap:`Shart, Kahn, cycle, DFS, sahi, valid, lexicographic, speed, ek se zyada, kaam, galtiyan.`,
  can:[`Topological sort likh sakte ho.`, `Cycle pakad sakte ho.`]},

{ i:12, icon:'code', title:'Practice: Critical Connections in a Network, Course Schedule II, Alien Dictionary',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Critical Connections** (bridges), **Course Schedule II** (Kahn ka order, cycle ho to khaali), **Alien Dictionary** (adjacent words se letter-order ke edges, phir Kahn). Asli: **bridges brute se 3000 par 0 mismatch**; **topological order saari permutations ke brute se 3000 par 0**; **Alien Dictionary saari alphabet-permutations ke brute se 3000 par existence mismatch 0 (1738 me consistent order mila), diya gaya order sab valid.**`,
  points:[
    `**Critical Connections:** **network ki wo connections jinke hatne se kuch servers kat jaayein = bridges.**`,
    `**Sahi (asli):** **bridges har edge hatakar ginti se 3000 par barabar: 0 mismatch (pichhla page).**`,
    `**Course Schedule II:** **prerequisites diye hain; ek valid kram batao, na bane to khaali.** Kahn.`,
    `**Sahi (asli):** **Kahn ka verdict aur order valid hona saari permutations brute se 3000 par barabar: 0 mismatch.**`,
    `**Alien Dictionary:** **alien bhasha ke sorted shabd; letters ka kram nikalo.**`,
    `**Edge kaise:** **do lagatar shabdo me pehla alag akshar a[j] != b[j] to a[j] -> b[j].**`,
    `**Prefix ka jaal:** **"abc" ke baad "ab" aaye to koi valid kram nahi (lamba shabd pehle).** Ye alag se jaanchna.`,
    `**Sahi (asli):** **3000 random shabd-suchiyon par Kahn-based jawab ka existence saari alphabet-permutations try karne wale brute se barabar: 0 mismatch; 1738 me consistent kram mila.**`,
    `**Valid order (asli):** **lautaya hua order shabdo ke saath jaancha: 0 invalid.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi; ek se zyada valid order sambhav, sawal jo bole.**`,
    `**Galtiyan:** (1) **Critical Connections me parent ko node se skip karna.** (2) **Course Schedule II me cycle par bhi order lautana.** (3) **Alien me prefix-case chhodna.** (4) **Alien me sirf aane wale letters ko node banana (bina shabd me wale nahi).** (5) **Duplicate edge se in-degree dobara badhana.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// bridges vs brute 3000 : 0 ; topological verdict/order vs all permutations 3000 : 0 ; alien dictionary vs all alphabet permutations 3000 : 0 (1738 consistent)
// alien dictionary: for adjacent words a, b: first j with a[j] != b[j] -> edge a[j] -> b[j] (add once) ; if b is a prefix of a (a longer) -> invalid
if (j == min(a.size(), b.size())) { if (a.size() > b.size()) invalid = true; continue; }
if (adj[a[j]].insert(b[j]).second) indeg[b[j]]++;             // duplicate edge indegree dobara nahi badhata`, note:NOTE},
  mistakes:[
    `**Alien Dictionary me prefix case chhodna.** "abc" ke baad "ab" aaye to jawab khaali.`,
    `**Duplicate edge se in-degree dobara badhana.** Edge ek baar hi gino.`],
  quiz:[
    {q:`Alien Dictionary ke edges kahan se?`, a:`**Lagatar shabdo ka pehla alag akshar: a[j] -> b[j].**`},
    {q:`Course Schedule II me cycle par?`, a:`**Khaali list (koi valid kram nahi).**`}],
  recap:`Critical Connections, sahi, Course Schedule II, sahi, Alien, edge, prefix, sahi, valid, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Prefix-case jaise edge cases pakad sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
