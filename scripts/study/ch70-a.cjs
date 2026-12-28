// Stage 4.6 · Chapter c4-6-5 Advanced Graphs · topics 0-3 (MST)
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'branch', title:'Minimum spanning tree — cut and cycle properties',
  hook:`**Spanning tree** juda hua graph ke saare nodes ko bina cycle ke jodne wali edges ka set (n - 1 edges). **Minimum spanning tree (MST)** wo jiska kul weight sabse kam. Do niyam isse sahi banate: **cut property** (kisi bhi cut ki sabse halki edge MST me jaa sakti) aur **cycle property** (kisi cycle ki sabse bhaari edge MST me nahi). Asli run: **Kruskal aur Prim saare spanning trees ke brute (n <= 6) se 3000 par 0 mismatch**; **cycle property 3000 graphs par 0 violation, cut property 0 violation.**`,
  points:[
    `**Spanning tree:** **graph ke saare n nodes, n - 1 edges, koi cycle nahi, juda hua.**`,
    `**MST:** **saare spanning trees me sabse kam kul weight wala.** Ek se zyada MST ho sakte.`,
    `**Cut property:** **nodes ko do hisson me baanto (cut); beech ki sabse halki edge kisi MST me aa sakti hai.**`,
    `**Cycle property:** **kisi bhi cycle ki akeli sabse bhaari edge kisi MST me nahi aati.**`,
    `**Sahi (asli):** **Kruskal aur Prim ka weight saare spanning trees try karne wale brute se (n <= 6, 3000 graphs) barabar: 0 mismatch.**`,
    `**Cycle property jaanch (asli):** **3000 graphs (n <= 14) me har non-MST edge ka weight tree-path ki sabse bhaari edge se kam nahi: 0 violation.**`,
    `**Cut property jaanch (asli):** **har MST edge hatane par bane cut me wahi sabse halki: 3000 graphs me 0 violation.**`,
    `**Weights alag-alag ho to MST ek hi:** **asli: alag-alag weights par Kruskal aur Prim ke edge-set 3000 me se 0 baar alag.**`,
    `**Weights barabar ho to:** **kul weight wahi par edge-set alag ho sakta.** Asli: sab weight 1 par input ka kram ulta karne se edge-set 3000 me se 2742 baar badla, weight hamesha 4.`,
    `**Juda na ho to:** **MST nahi, minimum spanning forest.**`,
    `**Galtiyan:** (1) **MST ko shortest path tree samajhna (alag cheez).** (2) **Barabar weights me MST ko ek hi maan lena.** (3) **Cut property ko "sabse halki edge hamesha" bolna (sirf ek MST me aa sakti).** (4) **Juda hone ki jaanch na karna.** (5) **Negative weights se darrna (MST ko fark nahi padta).** (6) **n - 1 se kam edges par bhi tree kehna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Kruskal & Prim vs all spanning trees (n<=6) 3000 : 0 mismatch
// cycle property violations 0 / cut property violations 0 (3000 graphs, n<=14)
// distinct weights: Kruskal edge set != Prim edge set in 0 of 3000 ; all-equal weights: edge set changed with input order in 2742 of 3000
// MST: n - 1 edges, connected, no cycle, minimum total weight (a forest if graph is not connected)`, note:NOTE},
  mistakes:[
    `**MST ko shortest path tree maan lena.** MST kul weight kam karta, kisi ek source se doori nahi.`,
    `**Barabar weights par MST ko ek hi maanna.** Asli me edge-set 3000 me se 2742 baar badla (weight wahi).`],
  quiz:[
    {q:`Cut property kya kehti?`, a:`**Kisi cut ki sabse halki edge kisi MST me aa sakti.**`},
    {q:`Cycle property?`, a:`**Cycle ki sabse bhaari edge MST me nahi aati.**`}],
  recap:`Spanning tree, MST, cut, cycle, sahi, cycle jaanch, cut jaanch, alag weights, barabar weights, juda na ho, galtiyan.`,
  can:[`MST ke do niyam bata sakte ho.`, `Barabar weights ka asar samajh sakte ho.`]},

{ i:1, icon:'link', title:"Kruskal's algorithm with DSU",
  hook:`**Kruskal:** edges ko weight se sort karo, har edge par DSU se dekho dono sire alag group me hain ya nahi; alag to jodo. Asli run: **n = 2 lakh, m = 10 lakh random: sort 77.2 ms, DSU pass 8.0 ms, 1,99,991 edges use hui (graph juda nahi tha, 9 components), weight 24,009,580,477,564**; **Kruskal kul 85.1 ms, Prim (PQ) 525.9 ms, weight barabar**; **forests, self-loops, parallel edges par Kruskal vs Prim 3000 par 0 mismatch.**`,
  points:[
    `**Idea:** **sabse halki edge pehle; agar do sire pehle se jude nahi to jodo.**`,
    `**DSU ka kaam:** **find(a) != find(b) se cycle ki jaanch.** DSU ka poora chapter pichhle section me.`,
    `**Complexity:** **O(m log m) sort ki wajah se.**`,
    `**Asli (n = 2 lakh, m = 10 lakh):** **sort 77.2 ms, DSU pass 8.0 ms; kharcha sort me.**`,
    `**Edges use hui:** **1,99,991 = n - components; graph me 9 components the, isliye n - 1 nahi, MST ki jagah forest.**`,
    `**Weight bada:** **24,009,580,477,564 yaani 32-bit se bahut bada; long long.**`,
    `**Kruskal vs Prim (asli, wahi graph):** **Kruskal kul 85.1 ms (sort + DSU), Prim PQ 525.9 ms (adjacency build milakar); weight barabar, components barabar.**`,
    `**Sahi (asli):** **forests, self-loops, parallel edges wale 3000 chhote graphs par Kruskal Prim se barabar: 0 mismatch.**`,
    `**Self-loop aur parallel edge:** **find barabar aane se self-loop apne aap chhoot jaata; parallel me halki wali lagti.**`,
    `**Kab Kruskal:** **edge-list diya ho aur graph sparse ho.**`,
    `**Galtiyan:** (1) **Sort bhoolna.** (2) **Weight int me.** (3) **Graph juda hone ki jaanch (used == n - 1) na karna.** (4) **Edges ko adjacency me badalna (zaroorat nahi).** (5) **DSU me path compression na lagana.** (6) **Barabar weights me dusre kram par alag edge-set ko bug samajhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: n=2e5 m=1e6: sort 77.2 ms + DSU pass 8.0 ms, 199,991 edges (9 components), weight 24,009,580,477,564
// Kruskal total 85.1 ms vs Prim(PQ) 525.9 ms, weights equal ; vs Prim on forests/self-loops/parallel edges 3000 : 0 mismatch
sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) { return a.w < b.w; });
long long total = 0; int used = 0;
for (auto& e : edges) if (dsu.unite(e.u, e.v)) { total += e.w; used++; }
bool connected = (used == n - 1);`, note:NOTE},
  mistakes:[
    `**Graph juda hone ki jaanch na karna.** Asli me 9 components the; used = n - 1 nahi aaya.`,
    `**Total weight ko int me rakhna.** Asli total 24,009,580,477,564.`],
  quiz:[
    {q:`Kruskal ka bhari hissa?`, a:`**Edges ka sort, O(m log m).**`},
    {q:`Juda hone ki jaanch?`, a:`**Use hui edges n - 1 hain ya nahi.**`}],
  recap:`Idea, DSU, complexity, asli, edges use, weight, Prim tulna, sahi, self-loop, kab, galtiyan.`,
  can:[`Kruskal likh sakte ho.`, `Forest aur juda hone ka fark bata sakte ho.`]},

{ i:2, icon:'compass', title:"Prim's algorithm with a priority queue",
  hook:`**Prim:** ek node se shuru, har baar tree se jude sabse halki edge ke saath ek naya node jodo (priority queue). Asli run: **sparse graph (n = 2 lakh, m = 10 lakh) par Prim PQ 525.9 ms vs Kruskal 85.1 ms**; par **complete graph n = 5000 (1,24,97,500 edges) par Prim O(V^2) (bina PQ ke) sirf 149.0 ms, Prim PQ (adjacency build milakar) 6777.9 ms, Kruskal 1326.4 ms**, teeno ka weight barabar (1198718). Yaani **sparse par Kruskal, dense par O(V^2) Prim**.`,
  points:[
    `**Idea:** **tree se jude nodes ka set; har kadam par tree se bahar jaati sabse halki edge chuno.**`,
    `**PQ wala Prim:** **(weight, node) heap; nikalte hi agar node pehle se tree me hai to chhodo (lazy deletion).** Complexity O(E log V).`,
    `**O(V^2) Prim:** **key array; har baar sabse chhota key wala bahar ka node chuno; padosiyon ke key update.** Heap nahi.`,
    `**Sahi (asli):** **Kruskal se barabar: sparse 3000 forests par 0 mismatch (pichhla page), dense par weight barabar 1198718.**`,
    `**Sparse (asli, n = 2 lakh, m = 10 lakh):** **Prim PQ 525.9 ms, Kruskal 85.1 ms.**`,
    `**Dense (asli, complete n = 5000, 1,24,97,500 edges):** **Prim O(V^2) 149.0 ms; Prim PQ 6777.9 ms (adjacency build milakar); Kruskal 1326.4 ms.**`,
    `**Seekh:** **dense graph me V^2 ~ E, to heap ka log fayda nahi, bas bojh.** Sparse me heap-less O(V^2) bekaar.`,
    `**Memory (dense):** **edge list ya adjacency 1.2 crore edges ki alag keemat; O(V^2) Prim ko seedhe matrix chahiye (ya formula se weight).**`,
    `**Disconnected par:** **har component ke liye naya shuruaati node (forest).**`,
    `**Kruskal vs Prim:** **Kruskal edge-list aur DSU par; Prim adjacency aur heap par.**`,
    `**Galtiyan:** (1) **Heap ke bina bhi O(E log V) maanna.** (2) **Nikalne par "pehle se tree me" jaanch bhoolna.** (3) **Dense par PQ Prim.** (4) **Sparse par O(V^2) Prim.** (5) **Disconnected graph ke liye sirf ek source.** (6) **Weight int me.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: sparse n=2e5 m=1e6: Prim(PQ) 525.9 ms vs Kruskal 85.1 ms
// complete n=5000 (12,497,500 edges): Prim O(V^2) 149.0 ms | Prim(PQ, adjacency build incl.) 6777.9 ms | Kruskal 1326.4 ms ; weights equal 1198718
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
pq.push({0, s});
while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (inTree[u]) continue;                  // lazy deletion
    inTree[u] = 1; total += w;
    for (auto [v, x] : g[u]) if (!inTree[v]) pq.push({x, v});
}`, note:NOTE},
  mistakes:[
    `**Dense graph par PQ wala Prim chalana.** Asli complete n = 5000 par 6777.9 ms vs O(V^2) Prim 149.0 ms.`,
    `**Nikalne par inTree jaanch bhoolna.** Purane pushed entries ginti badha dete.`],
  quiz:[
    {q:`Dense graph par kaunsa Prim?`, a:`**O(V^2), bina heap ke.**`},
    {q:`Sparse par kaun?`, a:`**Kruskal (ya PQ Prim); asli me Kruskal 85.1 ms vs Prim PQ 525.9 ms.**`}],
  recap:`Idea, PQ, O(V^2), sahi, sparse, dense, seekh, memory, disconnected, vs Kruskal, galtiyan.`,
  can:[`Dono Prim likh sakte ho.`, `Dense/sparse ke hisaab se chun sakte ho.`]},

{ i:3, icon:'map', title:'Practice: Min Cost to Connect All Points, Connecting Cities With Minimum Cost',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Min Cost to Connect All Points:** points ke Manhattan doori se complete graph ka MST. **Connecting Cities:** MST, par agar juda na ho to -1. Asli: **Kruskal vs Prim O(n^2) (n <= 8) aur saare trees brute (n <= 6) 3000 par 0 mismatch**; **n = 3000 points (44,98,500 edges): Prim O(n^2) 34.0 ms, Kruskal (edges banana + sort) 475.8 ms, weight barabar (89,624,828)**; **Connecting Cities 3000 par 0 mismatch.**`,
  points:[
    `**Min Cost Connect All Points:** **n points, kisi do ke beech edge ka weight |x1 - x2| + |y1 - y2|; sabko jodne ka kam kharcha = MST.**`,
    `**Complete graph:** **n * (n - 1) / 2 edges; n = 3000 par 44,98,500.**`,
    `**Prim O(n^2):** **weight ko seedhe coordinates se nikalo; edge list banane ki zaroorat nahi.** Asli n = 3000 par 34.0 ms.`,
    `**Kruskal (asli):** **n = 3000 par edges banakar sort karne me 475.8 ms; weight Prim se barabar (89,624,828).**`,
    `**Seekh:** **dense/complete graph me bina edge-list ke O(n^2) Prim jeeta (34.0 vs 475.8 ms).**`,
    `**Sahi (asli):** **n <= 8 par Kruskal aur Prim barabar, n <= 6 par saare spanning trees brute se bhi: 3000 cases par 0 mismatch.**`,
    `**Connecting Cities With Minimum Cost:** **n shahar, kuch connections (cost ke saath); sab jode ka kam kharcha, na jud sake to -1.**`,
    `**Tareeka:** **Kruskal; ant me used == n - 1 to total warna -1.**`,
    `**Sahi (asli):** **Kruskal aur Prim ka -1 / total ka jawab alag se connectivity jaanch se 3000 par barabar: 0 mismatch.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Euclid doori lena (Manhattan chahiye).** (2) **Complete graph ke edges alag banakar memory phulana.** (3) **Connecting Cities me -1 bhoolna.** (4) **Shahar 1-indexed ho to index shift bhoolna.** (5) **Weight int me.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// Kruskal vs Prim vs all-trees brute 3000 : 0 ; n=3000 points: Prim O(n^2) 34.0 ms | Kruskal 475.8 ms ; weight 89,624,828 (equal)
// connecting cities: -1 if not connected, 3000 : 0
vector<long long> key(n, LLONG_MAX); vector<char> in(n, 0); key[0] = 0; long long total = 0;
for (int it = 0; it < n; it++) {
    int u = -1; for (int i = 0; i < n; i++) if (!in[i] && (u < 0 || key[i] < key[u])) u = i;
    in[u] = 1; total += key[u];
    for (int v = 0; v < n; v++) if (!in[v]) key[v] = min(key[v], (long long)(abs(x[u] - x[v]) + abs(y[u] - y[v])));
}`, note:NOTE},
  mistakes:[
    `**Complete graph ka edge-list banakar Kruskal chalana bade n par.** Asli n = 3000 par 475.8 ms vs Prim 34.0 ms.`,
    `**Connecting Cities me juda na hone par -1 bhoolna.** Used edges n - 1 se kam ho to -1.`],
  quiz:[
    {q:`All Points ke liye kaunsa MST?`, a:`**Dense hone se O(n^2) Prim, weight Manhattan doori.**`},
    {q:`Connecting Cities me -1 kab?`, a:`**Jab MST me n - 1 edges na ban paaye (graph juda nahi).**`}],
  recap:`All Points, complete graph, Prim, Kruskal, seekh, sahi, Connecting Cities, tareeka, sahi, judge, galtiyan.`,
  can:[`Dono sawal hal kar sakte ho.`, `Dense/sparse ke hisaab se algorithm chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
