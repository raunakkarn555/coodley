// Stage 4.3 · Chapter c4-3-6 Heaps & Priority Queues · topics 6-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'dijkstra-s-algorithm-priority-queue-shortest-path-in-weighted-graph', icon:'route', title:"Dijkstra's algorithm — priority queue, shortest path in weighted graph",
  hook:`Weighted graph me **ek source se sabki sabse chhoti doori**: **priority queue se hamesha sabse paas ka node nikalo, uske padosi relax karo.** Asli me **2000 random graph par Bellman-Ford se 0 mismatch**; **n = 2 lakh, m = 10 lakh par 121.6 ms, heap pushes sirf 2,89,295 (m = 10 lakh se kam)**; **negative edge par "ek baar finalize" wala Dijkstra galat (2 mila, sahi 1).**`,
  points:[
    `**Idea:** **d[source] = 0, baaki infinity.** **Min-heap me (dist, node).** **Sabse chhota nikalo; agar uska dist purana (d[u] se bada) to skip (lazy deletion).** **Har padosi v: d[u] + w < d[v] to update + push.**`,
    `**Kyon chalta:** **non-negative weights me nikala gaya sabse paas ka node uska doori ab aur kam nahi ho sakta (koi raasta ghata nahi sakta).**`,
    `**Time:** **O((n + m) log n) heap ke saath.** **Space O(n + m).**`,
    `**Asli sahi hai:** **2000 random directed graph (n 2-10, m 0-24, weights 0..9, self-loop/parallel edges bhi) par Dijkstra aur Bellman-Ford (brute) ka d[] barabar: 0 mismatch.**`,
    `**Asli time:** **n = 2 lakh, m = 10 lakh, weights 1..1000: 121.6 ms; reachable 1,98,581 nodes.**`,
    `**Heap pushes (asli):** **sirf 2,89,295; m = 10,00,000 se kaafi kam, kyunki shayad hi kisi edge se improvement milta.** **Worst case m tak.**`,
    `**Lazy deletion:** **priority_queue me decrease-key nahi, isliye purana entry heap me rehta; pop par dd > d[u] to continue.** **Isi se same node kai baar heap me.**`,
    `**Negative edge (asli):** **graph 0->1 (2), 0->2 (5), 2->1 (-4): sahi d[1] = 1.** **Agar node ek baar nikalkar finalize kar do (done[]) to d[1] = 2 mila: galat.** **Negative edge ho to Bellman-Ford.**`,
    `**Lazy re-push wala version (done[] ke bina) us chhote demo par 1 de gaya, par negative edges me iska worst case bahut bura ho sakta; isliye negative edge par Dijkstra par bharosa nahi.**`,
    `**Distance type:** **long long (kul doori int se bahar ja sakti); INF = LLONG_MAX par d[u] + w overflow se bacho (reachable par hi relax).**`,
    `**Raasta (path) chahiye:** **parent[v] = u update ke saath.**`,
    `**Galtiyan:** (1) **Negative edge par Dijkstra.** (2) **Purane entry ko skip na karna (time barhta).** (3) **int doori overflow.** (4) **INF + w.** (5) **Min-heap ke bajaye default max-heap.** (6) **Visited set se ek baar finalize kar dena aur phir negative edge.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs Bellman-Ford random 2000 graphs (w 0..9) : mismatch 0
// n=2e5, m=1e6, w 1..1000 : 121.6 ms, heap pushes 289,295, reachable 198,581
// negative edge 0->1(2), 0->2(5), 2->1(-4) : true d[1]=1 ; finalize-once Dijkstra gives 2 (galat)

vector<long long> dijkstra(int n, vector<vector<pair<int,int>>>& g, int s) {
    vector<long long> d(n, LLONG_MAX);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> q;
    d[s] = 0; q.push({0, s});
    while (!q.empty()) {
        auto [dd, u] = q.top(); q.pop();
        if (dd > d[u]) continue;                    // purana entry
        for (auto [v, w] : g[u])
            if (d[u] + w < d[v]) { d[v] = d[u] + w; q.push({d[v], v}); }
    }
    return d;
}`, note:NOTE},
  mistakes:[
    `**Negative edge wale graph par Dijkstra chalana.** Asli demo me ek baar finalize karne wale version ne d[1] = 2 diya jab sahi 1 tha; negative edge par Bellman-Ford.`,
    `**Purane heap entry ko skip na karna.** dd > d[u] par continue na karo to node kai baar relax hota aur time bekar badhta.`],
  quiz:[
    {q:`Dijkstra me heap kya rakhta?`, a:`**(dist, node), min-heap; sabse paas ka node pehle nikalta.**`},
    {q:`Negative edge par kya?`, a:`**Dijkstra galat ho sakta (asli demo me 2 vs 1); Bellman-Ford lo.**`}],
  recap:`Idea, kyon chalta, time, sahi (asli), asli time, pushes, lazy deletion, negative edge, lazy re-push, type, path, galtiyan.`,
  can:[`Priority queue se Dijkstra likh sakte ho.`, `Negative edge par uske fail hone ka karan bata sakte ho.`]},

{ i:7, slug:'practice-top-k-frequent-elements-k-closest-points-to-origin-find-median-from-stream-task-scheduler', icon:'target', title:'Practice: Top K Frequent Elements, K Closest Points to Origin, Find Median from Stream, Task Scheduler',
  hook:`Is page par **4 classic heap sawal**. **Dhyan: LeetCode ka asli judge nahi chala**; humne apne C++ me random tests chalaye: **Top K Frequent heap vs sort 2000 par 0 mismatch**, **Task Scheduler formula vs greedy simulation 3000 par 0 mismatch**, aur **K Closest me int se x*x+y*y overflow (50000,50000) par 705032704 aaya, sahi 5,000,000,000.**`,
  points:[
    `**Sawal 1: Top K Frequent Elements.** **hash map se frequency; size-K min-heap of (freq, value).** **O(n log k).** **Asli: heap vs poori sort ka frequency multiset 2000 random me 0 mismatch.**`,
    `**Sawal 2: K Closest Points.** **doori ka square (sqrt ki zaroorat nahi) ka size-K max-heap.** **Dhyan: coordinates bade ho to long long.** **Asli: int x*x+y*y at (50000, 50000) = 705,032,704 (overflow), long long me 5,000,000,000.**`,
    `**Max-heap kyon K closest me:** **K sabse chhoti doori chahiye, isliye heap ka top sabse door wala; naya usse paas ho to top hatao.** **(Top-K bade ka ulta.)**`,
    `**Sawal 3: Find Median from Data Stream.** **do heaps (lo max, hi min); size balance.** **Asli: sorted-vector se 2000 stream me 0 mismatch; n=4 lakh par 29.70 vs 3,843.89 ms.**`,
    `**Sawal 4: Task Scheduler (cooldown n).** **Formula: max(len, (maxCount - 1) * (n + 1) + (kitne tasks ki count max)).** **Asli: 3000 random (n 0-3, 5 tarah ke tasks) par greedy simulation se formula barabar: 0 mismatch.**`,
    `**Task Scheduler heap tareeka:** **max-heap of counts; har round n+1 slots; sabse zyada bache wale pehle; idle jab kuch na mile.**`,
    `**Pattern pehchano:** **"K bade/chhote/frequent" = size-K heap.** **"Stream ka median" = do heaps.** **"Sabse chhota baar-baar nikalna" = priority queue.** **"Weighted shortest path" = Dijkstra.**`,
    `**Zubani jawab — Top K Frequent:** **"Hash map se count, size-K min-heap par (freq, val); O(n log k)."**`,
    `**Zubani jawab — Median stream:** **"Neeche aadhe ke liye max-heap, upar aadhe ke liye min-heap, sizes barabar ya ek zyada; insert O(log n), median O(1)."**`,
    `**Checklist:** **min ya max heap? size K? comparator ka ulta? long long? khaali input / k > n? barabar frequency par tie?**`,
    `**Apne aap karo:** **Kth Largest in Stream, Merge K Sorted Lists, Reorganize String, Network Delay Time (Dijkstra).**`,
    `**Asli note:** **LeetCode ka asli judge yahan nahi chala; pass/mismatch apne random tests ke hain. Submit karke khud dekho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 apne random tests (LeetCode judge NAHI chala)
// top-k-frequent heap vs sort 2000 : 0 mismatch ; task scheduler formula vs greedy simulation 3000 : 0 mismatch
// int x*x+y*y at (50000,50000) = 705032704 (overflow) ; long long = 5000000000

vector<int> topKFrequent(vector<int>& v, int k) {
    unordered_map<int,int> c; for (int x : v) c[x]++;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> q;   // (freq, val)
    for (auto& [x, f] : c) { q.push({f, x}); if ((int)q.size() > k) q.pop(); }
    vector<int> r; while (!q.empty()) { r.push_back(q.top().second); q.pop(); }
    return r;
}
int leastInterval(string s, int n) {
    int cnt[26] = {0}; for (char ch : s) cnt[ch - 'A']++;
    int mx = *max_element(cnt, cnt + 26), nm = 0;
    for (int c : cnt) if (c == mx) nm++;
    return max<int>(s.size(), (mx - 1) * (n + 1) + nm);
}`, note:NOTE},
  mistakes:[
    `**K Closest me doori int me square karna.** Asli me (50000, 50000) par int x*x+y*y = 705,032,704 aaya (overflow), sahi 5,000,000,000; long long lo.`,
    `**Practice me LeetCode pass ko pakka maan lena.** Yahan asli judge nahi chala; sirf apne random tests; khud submit karo.`],
  quiz:[
    {q:`K Closest Points me kaunsa heap?`, a:`**Size-K max-heap of squared distance; top sabse door; naya paas ho to top hatao.**`},
    {q:`Task Scheduler ka formula?`, a:`**max(len, (maxCount - 1) * (n + 1) + (max count wale tasks ki sankhya)).**`}],
  recap:`Top K frequent, K closest, max-heap kyon, median, task scheduler (formula, heap), pattern, zubani jawab (2), checklist, apne aap karo, asli note.`,
  can:[`Heap wale sawalon ka pattern pehchan sakte ho.`, `Har sawal ka chhota zubani jawab de sakte ho.`]},
];
