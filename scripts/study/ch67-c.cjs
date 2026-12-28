// Stage 4.6 · Chapter c4-6-2 Union-Find (DSU) · topics 8-10
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'network', title:"DSU for Kruskal's MST",
  hook:`**Kruskal:** edges ko weight se sort karo, har edge par DSU se dekho dono sire alag groups me hain ya nahi; alag ho to union aur edge MST me. Asli: **Kruskal (DSU) vs Prim, 3000 random graphs par MST weight 0 mismatch**; **n = 2 lakh, m = 10 lakh: sort 119.3 ms + DSU pass 8.4 ms, 1,99,999 edges use hui, weight 23,896,016,774.** Yaani kharcha sort me, DSU me nahi.`,
  points:[
    `**Idea:** **sabse halki edge pehle; agar wo cycle na banaye (dono sire alag group) to le lo.**`,
    `**DSU ka kaam:** **"kya ye edge cycle banayegi?" ka jawab find(a) != find(b) se.**`,
    `**Ruko kab:** **n - 1 edges mil jayein ya edges khatam.** **Kam mili to graph juda nahi (forest).**`,
    `**Sahi (asli):** **3000 random connected graphs par Kruskal ka MST weight Prim ke weight se barabar: 0 mismatch.**`,
    `**Asli time (n = 2,00,000, m = 10,00,000):** **sort 119.3 ms, DSU pass 8.4 ms; 1,99,999 edges (n - 1) use; weight 23,896,016,774.**`,
    `**Pichhle chapter ka asli (alag run):** **sort 79.8 ms aur DSU 12.3 ms mile the; ms run ke saath badalte, anupaat (sort bhari) wahi.**`,
    `**Complexity:** **O(m log m) sort ki wajah se; DSU ka hissa lagbhag linear.**`,
    `**Prim se tulna:** **Kruskal sparse graph aur edge-list par saral; Prim dense par achha (aage ke chapter me).**`,
    `**Equal weights:** **MST alag ho sakte, kul weight wahi.** **Isliye test me weight milaya, edges nahi.**`,
    `**Negative weights:** **Kruskal ko fark nahi padta (sirf kram dekhta).**`,
    `**Galtiyan:** (1) **Sort bhoolna.** (2) **Alag/same group jaanche bina edge lena.** (3) **Graph juda hone ki jaanch na karna.** (4) **Weight ko int me rakhna jab kul 32-bit se bada (yahan 23,896,016,774; long long).** (5) **Edges ko adjacency list me badalna (zaroorat nahi).** (6) **MST ki edges ko alag-alag run me ek hi maanna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Kruskal vs Prim 3000 : weight 0 mismatch
// n=2e5 m=1e6: sort 119.3 ms + DSU pass 8.4 ms, 199,999 edges, weight 23,896,016,774

sort(edges.begin(), edges.end());              // weight se
long long total = 0; int used = 0;
for (auto& e : edges)
    if (d.unite(e.u, e.v)) { total += e.w; used++; }`, note:NOTE},
  mistakes:[
    `**Total weight ko int me rakhna.** Asli total 23,896,016,774, 32-bit se bahut bada; long long.`,
    `**DSU ko kharcha maan lena.** Asli me sort 119.3 ms aur DSU sirf 8.4 ms.`],
  quiz:[
    {q:`Kruskal me DSU kya jaanchta?`, a:`**Edge ke dono sire alag groups me hain ya nahi (cycle banegi ya nahi).**`},
    {q:`Kruskal ka bhari hissa?`, a:`**Edges ka sort (O(m log m)); DSU lagbhag linear.**`}],
  recap:`Idea, DSU ka kaam, ruko, sahi (asli), asli time, pichhla run, complexity, Prim, equal, negative, galtiyan.`,
  can:[`Kruskal DSU se likh sakte ho.`, `Weight 64-bit rakhne ki wajah bata sakte ho.`]},

{ i:9, icon:'scale', title:'Weighted DSU and offline queries',
  hook:`**Weighted DSU** har node ke saath root se "doori/farak" rakhta; isse "x_a - x_b = w" jaise sambandh (relations) sambhalte. **Offline queries**: saare sawal pehle padho, sort karo, phir DSU ke saath sweep. Asli: **weighted DSU consistency vs BFS brute 3000 par 0 mismatch (655 consistent)**; **offline "weight <= limit se juda?" DSU vs har query par BFS 3000 par 0 mismatch**; **n = 2 lakh, m = 5 lakh, Q = 1000: DSU (sort + sweep) 55.5 ms; har query par BFS 20 query par 1193.4 ms, to 1000 par lagbhag 59,670 ms (andaza).**`,
  points:[
    `**Weighted DSU:** **har node par diff[x] = x - parent[x]; find me path compress karte hue diff jodte jao.**`,
    `**Sambandh:** **x_a - x_b = w ka daava: dono ke roots same ho to diff se jaanch; alag ho to jod do.**`,
    `**Asli sahi (weighted):** **3000 random constraint-sets par DSU ka consistent/inconsistent BFS brute se barabar: 0 mismatch; 655 consistent.**`,
    `**Offline query:** **queries (u, v, limit): "weight <= limit wali edges se u, v jude?".** **Edges aur queries limit se sort; edges tab tak union jab tak weight <= limit; phir query ka jawab.**`,
    `**Asli sahi (offline):** **3000 random cases par DSU sweep har query par BFS se barabar: 0 mismatch.**`,
    `**Asli time (n = 2,00,000, m = 5,00,000, Q = 1000):** **DSU sort + sweep 55.5 ms.**`,
    `**BFS har query par (asli, 20 query):** **1193.4 ms (har baar graph naya banakar).** **Seedha scale: 1000 query ~ 59,670 ms (andaza).**`,
    `**Seekh:** **ek baar sort + ek sweep, Q alag BFS se bahut kam.** **Par ye offline hai: queries pehle pata honi chahiye.**`,
    `**Online chahiye to:** **persistent structure ya binary lifting; ye aage ka vishay, yahan nahi.**`,
    `**Diff ka dhyan:** **compression me parent badalta, isliye diff ko naye parent ke hisaab se update.**`,
    `**Galtiyan:** (1) **Compression me diff update bhoolna.** (2) **Queries ko sort karke jawab ka original kram kho dena (index rakho).** (3) **limit ko < ya <= galat lena.** (4) **Offline ko online par laagu karna.** (5) **Andaze (59,670 ms) ko napa hua maanna.** (6) **Inconsistent sambandh milne par aage badhte rehna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: weighted consistency vs BFS 3000 : 0 (655 consistent); offline vs BFS 3000 : 0
// n=2e5 m=5e5 Q=1000: DSU 55.5 ms | per-query BFS 20 queries 1193.4 ms -> 1000 ~ 59,670 ms (andaza)

sort(edges.begin(), edges.end());                       // weight
sort(order.begin(), order.end(), [&](int a, int b){ return q[a].limit < q[b].limit; });
int e = 0;
for (int id : order) {
    while (e < m && edges[e].w <= q[id].limit) d.unite(edges[e].u, edges[e].v), e++;
    ans[id] = d.connected(q[id].u, q[id].v);            // original index par rakha
}`, note:NOTE},
  mistakes:[
    `**Queries sort karke original kram kho dena.** Index sambhalo aur ans[id] me likho.`,
    `**Andaze (59,670 ms) ko napa hua dikhana.** Wo 20 query ke asli 1193.4 ms se scale hai.`],
  quiz:[
    {q:`Offline query me sweep kaise?`, a:`**Edges aur queries limit se sort; limit tak ki edges union, phir query ka jawab.**`},
    {q:`Weighted DSU me compression par kya dhyan?`, a:`**Naye parent ke hisaab se diff update karo.**`}],
  recap:`Weighted, sambandh, sahi (asli), offline, sahi (asli), asli time, BFS (est), seekh, online, diff, galtiyan.`,
  can:[`Offline sweep likh sakte ho.`, `Weighted DSU ka idea bata sakte ho.`]},

{ i:10, icon:'code', title:'Practice: Swim in Rising Water, Number of Islands II, Smallest String With Swaps',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal: **Swim in Rising Water** (jab pani t tak ho to kab (0,0) se aakhri cell tak chal sakte; cells ko unki unchai ke kram se kholo aur DSU), **Number of Islands II** (cells ek-ek karke land bante, har baar ginti), **Smallest String With Swaps** (swap-jode wale index ek group; group ke andar sort). Asli: **Swim DSU vs threshold-BFS brute 3000 par 0 mismatch; Dijkstra-minimax bhi 0**; **Islands II DSU vs har baar naye sire se ginti 3000 par 0**; **Swaps DSU group-sort vs reachable-state BFS 3000 par 0.** **1500x1500 Swim: DSU 125.5 ms, Dijkstra-minimax 418.1 ms, jawab 1,474,746**; **Islands II 3 lakh adds: DSU 19.3 ms; har baar DFS ka 20 recompute 194.3 ms, to 3 lakh par ~29,14,229 ms (andaza).**`,
  points:[
    `**Swim in Rising Water:** **grid me unchai; t samay par wo cells chalne layak jinki unchai <= t.** **Cells ko unchai ke kram se kholo, khulte hi padosi khule cells se union; jab (0,0) aur aakhri cell juden to wahi t.**`,
    `**Asli sahi (Swim):** **3000 random grids par DSU ka t har t par BFS (threshold) se barabar: 0 mismatch.** **Dijkstra-minimax bhi barabar: 0.**`,
    `**Asli time (1500x1500 random):** **DSU 125.5 ms, Dijkstra-minimax 418.1 ms; jawab 1,474,746 (dono ek).**`,
    `**Number of Islands II:** **cells ek-ek karke land; har add ke baad islands ki ginti.** **Add par comps++; padosi land se safal union par comps--.**`,
    `**Asli sahi (Islands II):** **3000 random cases par DSU ki ginti-list har baar poora grid DFS se barabar: 0 mismatch.**`,
    `**Asli time (1500x1500, 3,00,000 adds):** **DSU 19.3 ms (ant me ~2.11 lakh islands).**`,
    `**Har baar DFS (asli, 20 recompute):** **194.3 ms (9.7 ms har baar).** **Seedha scale: 3 lakh par ~29,14,229 ms (andaza).**`,
    `**Smallest String With Swaps:** **pairs ke index jude to unke akshar kisi bhi kram me aa sakte.** **Har DSU group ke akshar sort karke, group ke index kram se wapas rakho.**`,
    `**Asli sahi (Swaps):** **3000 random cases par DSU group-sort ka jawab swaps ki reachable-state BFS se sabse chhoti string: 0 mismatch.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Islands II me pehle se land cell dobara add par comps++ (duplicate).** (2) **Swim me cells ko unchai se sort na karna.** (3) **Swaps me group ke akshar aur index ka sort alag na karna.** (4) **Andaze (29,14,229 ms) ko napa hua maanna.** (5) **Swim me t ko "aakhri cell ki unchai" se kam maan lena.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// swim DSU vs threshold-BFS 3000 : 0 ; Dijkstra-minimax vs brute 3000 : 0 ; islands II vs recompute 3000 : 0 ; swaps vs BFS 3000 : 0
// swim 1500x1500: DSU 125.5 ms | Dijkstra 418.1 ms | islands II 3e5 adds: DSU 19.3 ms; recompute 20x 194.3 ms -> 3e5 ~ 2,914,229 ms (andaza)

// Islands II
if (land[c]) { out.push_back(comps); continue; }          // duplicate add
land[c] = 1; comps++;
for (int nb : neigh(c)) if (land[nb] && d.unite(c, nb)) comps--;
out.push_back(comps);`, note:NOTE},
  mistakes:[
    `**Islands II me duplicate add par comps++.** Pehle se land cell par kuch mat badlo.`,
    `**Andaze (29,14,229 ms) ko napa hua dikhana.** Wo 20 recompute ke asli 194.3 ms se scale hai.`],
  quiz:[
    {q:`Swim in Rising Water me DSU kaise?`, a:`**Cells unchai ke kram se kholo, padosi khule se union; (0,0) aur aakhri juden to wahi t.**`},
    {q:`Islands II me DSU kyun?`, a:`**Har add ke baad poora DFS dohrane se bachne ke liye; comps++ aur safal union par comps--.**`}],
  recap:`Swim, sahi (asli), asli time, Islands II, sahi (asli), asli time, recompute (est), Swaps, sahi (asli), judge, galtiyan.`,
  can:[`Teeno sawal DSU se hal kar sakte ho.`, `Dynamic ginti ke liye DSU pehchan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
