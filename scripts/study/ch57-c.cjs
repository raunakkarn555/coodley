// Stage 4.3 · Chapter c4-3-7 Tries & Advanced Structures · topics 6-8
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'disjoint-set-union-dsu-union-find-find-union-with-path-compression-rank', icon:'link', title:'Disjoint Set Union (DSU/Union-Find) — find, union with path compression + rank',
  hook:`DSU = **"kaun kis group me hai" aur "do group jodo"** ka tez tareeka. Do trick: **path compression** (find me raaste chhote karo) aur **union by rank** (chhota tree bade ke neeche). Asli me **n = 1 lakh par bina dono trick ke random 2 lakh unions 11,021.3 ms (2,11,50,31,948 kadam); dono ke saath n = 10 lakh, 20 lakh unions sirf 63.6 ms**; BFS components se **3000 random graphs par 0 mismatch.**`,
  points:[
    `**Kaam:** **find(x) = x ke group ka representative (root).** **union(a, b) = dono ke groups jodo.** **Alag ya same group = find(a) == find(b).**`,
    `**Layout:** **p[i] = i ka parent; root ka parent khud.** **Shuru me p[i] = i (har koi apna group).**`,
    `**Seedha find:** @@while (p[x] != x) x = p[x];@@ **Bina trick ke chain ban sakti, O(n).**`,
    `**Asli chain (union(i+1, i) n-1 baar), bina trick:** **n=1000: max depth 999.** **n=10,000: 9,999.** **2000 find (2F) par n=10,000: 3,79,97,000 kadam, 70.89 ms.** **n=1 lakh: 4000 find par 39,79,97,000 kadam, 743.27 ms (depth gina nahi, bahut zyada).**`,
    `**Path compression:** **find me jo raasta mila, har node seedha root se jod do.** **Agli baar chhota.**`,
    `**Union by rank:** **chhoti rank wala root bade ke neeche; barabar ho to rank +1.** **Tree ki height ~log n rehti.**`,
    `**Asli chain par — sirf rank:** **max depth 1 (n=1000 aur 10,000).** **n = 1 lakh par 4000 find me sirf 3,999 kadam.**`,
    `**Asli chain par — sirf compression:** **n=1 lakh: 2 lakh find me kul 2,99,997 kadam, 0.66 ms.**`,
    `**Asli chain par — dono:** **n=1 lakh: 2 lakh find me 1,99,999 kadam, 0.25 ms.** **(Naive me find ki sankhya 4000 thi, baaki me 2 lakh: kadam seedhe tulna nahi, sirf dikhane ke liye.)**`,
    `**Asli random (n = 10 lakh, 20 lakh unions, 19,001 components):** **sirf compression 123.0 ms (1,31,43,875 kadam); sirf rank 106.3 ms (60,88,025); dono 63.6 ms (35,00,072).**`,
    `**Asli random bina dono (n = 1 lakh, 2 lakh unions):** **11,021.3 ms, 2,11,50,31,948 kadam.** **n = 10 lakh par bina dono chalane par kaafi der me bhi khatam nahi hua, isliye chhota n liya.**`,
    `**Complexity:** **dono ke saath lagbhag O(alpha(n)) per op; alpha bahut dheere badhta, vyavhaar me <= 4 (theory; yahan alag se nahi naapa).**`,
    `**Sahi hai (asli):** **3000 random graphs (n 1-15, 0-19 edges, self-loop/parallel bhi) par DSU ke groups BFS components se barabar: 0 mismatch.**`,
    `**Galtiyan:** (1) **Bina trick ke DSU (asli 11 second).** (2) **union me roots ke bajaye seedhe a, b jodna.** (3) **Rank update bhoolna (barabar par +1).** (4) **Recursive find ka gehra chain par stack.** (5) **Compression ke baad rank ko exact height maan lena (ye upper bound hai).** (6) **Size/count ka track na rakhna jab chahiye.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// chain n=1e4 no tricks : depth 9,999 ; 2,000x2 finds 37,997,000 steps 70.89 ms
// chain n=1e5 : no tricks 4,000 finds 397,997,000 steps 743 ms | compress 200k finds 299,997 steps 0.66 ms | rank 4,000 finds 3,999 steps | both 200k finds 199,999 steps 0.25 ms
// random n=1e6 m=2e6 : compress 123.0 ms | rank 106.3 | both 63.6 ms ; no tricks n=1e5 m=2e5 : 11,021.3 ms
// vs BFS components 3000 random : mismatch 0

struct DSU {
    vector<int> p, r;
    DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) {
        int root = x; while (p[root] != root) root = p[root];
        while (p[x] != root) { int nx = p[x]; p[x] = root; x = nx; }   // path compression
        return root;
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (r[a] < r[b]) swap(a, b);
        p[b] = a; if (r[a] == r[b]) r[a]++;                             // union by rank
        return true;
    }
};`, note:NOTE},
  mistakes:[
    `**DSU bina path compression aur rank ke likhna.** Asli me n = 1 lakh, 2 lakh unions par 11,021.3 ms lage; dono trick ke saath n = 10 lakh, 20 lakh unions par 63.6 ms.`,
    `**union me seedhe a aur b jodna, roots nahi.** Pehle a = find(a), b = find(b); warna groups galat jude ya tree kharab.`],
  quiz:[
    {q:`DSU ke do trick?`, a:`**Path compression (find me raaste chhote) aur union by rank/size (chhota tree bade ke neeche).**`},
    {q:`Union se pehle kya?`, a:`**Dono ke roots dhoondo; same ho to kuch nahi; warna jodo.**`}],
  recap:`Kaam, layout, seedha find, asli chain, compression, rank, asli chain (rank / compression / dono), asli random, bina dono, complexity, sahi (asli), galtiyan.`,
  can:[`DSU ka find aur union (path compression + rank) likh sakte ho.`, `Dono trick ke fayde asli numbers se samjha sakte ho.`]},

{ i:7, slug:'dsu-applications-connected-components-kruskal-s-mst-number-of-islands-o-alpha-n', icon:'share', title:"DSU applications — connected components, Kruskal's MST, number of islands O(α(n))",
  hook:`DSU ke teen bade kaam: **connected components, Kruskal ka MST, grid ke islands.** Asli me **Kruskal(DSU) aur Prim ka MST weight 3000 random graphs par barabar (0 mismatch)**; **n = 2 lakh, m = 10 lakh: Kruskal sort 79.8 + DSU 12.3 ms, Prim 122.1 + 274.8 ms**; **2000x2000 grid par islands: DSU 55.0 ms, iterative DFS 125.4 ms (count dono 1,75,948).**`,
  points:[
    `**Connected components:** **har edge par unite.** **Components = shuru ke n - successful unites.** **Online (edges aate jaayen) me bhi kaam.**`,
    `**Kruskal MST:** **edges weight se sort; har edge par agar dono ke root alag to jodo aur weight jodo; same group to chhodo (cycle banti).**`,
    `**Kruskal kyon sahi:** **sabse sasti edge jo cycle na banaye, hamesha kisi MST me.** **DSU cycle check O(alpha) me.**`,
    `**Asli sahi hai:** **3000 random connected graphs (n 2-9, parallel edges bhi, weights 0..19) par Kruskal(DSU) aur Prim (heap) ka MST weight barabar: 0 mismatch.**`,
    `**Asli time (n = 2 lakh, m = 10 lakh, weights random):** **Kruskal: edge sort 79.8 ms + DSU 12.3 ms.** **Prim: adjacency banana 122.1 ms + chalana 274.8 ms.** **Dono ka weight barabar (23,94,89,20,571).** **Kruskal ka sort hi bhaari hissa.**`,
    `**Number of Islands (DSU):** **har '1' cell par count++; upar aur baayen ke '1' se unite jab successful to count--.** **Aakhir me count = islands.**`,
    `**Asli sahi hai:** **3000 random grids (1-8 x 1-8) par DSU count aur DFS count barabar: 0 mismatch.**`,
    `**Asli time (2000x2000, 55% zameen):** **DSU 55.0 ms; iterative DFS 125.4 ms; islands 1,75,948 dono me.** **Ek hi baar ke count me DFS bhi theek; DSU tab behtar jab cells baad me jodte jaayen (online).**`,
    `**Cell ko id:** **r * C + c.** **Sirf upar aur baayen dekhna kaafi (baaki do disha baad ki cell dekhegi).**`,
    `**Aur use:** **cycle detection (undirected graph), accounts merge, redundant connection, dynamic connectivity (sirf jodna).**`,
    `**Limit:** **DSU me edge hatana nahi aata (offline reverse trick alag).**`,
    `**Galtiyan:** (1) **Kruskal me edges sort na karna.** (2) **Unite se pehle roots alag hone ki jaanch bhoolna.** (3) **Grid me id r * C + c ke bajaye galat formula.** (4) **Islands me count-- ko successful unite par hi na karna.** (5) **Directed graph par DSU.** (6) **Disconnected graph me Kruskal ko MST (asal me forest) maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// Kruskal(DSU) vs Prim random 3000 graphs : mismatch 0 ; n=2e5 m=1e6 : Kruskal sort 79.8 + DSU 12.3 ms | Prim 122.1 + 274.8 ms ; weight 23,948,920,571 equal
// islands DSU vs DFS 3000 random grids : mismatch 0 ; 2000x2000 55% land : DSU 55.0 ms | iterative DFS 125.4 ms, count 175,948

long long kruskal(int n, vector<array<int,3>>& E) {        // {u, v, w}
    sort(E.begin(), E.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
    DSU d(n); long long total = 0;
    for (auto& e : E) if (d.unite(e[0], e[1])) total += e[2];
    return total;
}
int islands(const vector<string>& g) {
    int R = g.size(), C = g[0].size(), cnt = 0; DSU d(R * C);
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == '1') {
        cnt++;
        if (r && g[r-1][c] == '1' && d.unite(r*C + c, (r-1)*C + c)) cnt--;
        if (c && g[r][c-1] == '1' && d.unite(r*C + c, r*C + c - 1)) cnt--;
    }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Kruskal me edges ko weight se sort na karna.** Sabse sasti edge pehle na aaye to MST ka weight galat ho jaata.`,
    `**Islands me har unite par count-- kar dena.** Sirf successful unite (alag groups) par ghatao; warna same island ki edges ginti bigaadti.`],
  quiz:[
    {q:`Kruskal me DSU ka kaam?`, a:`**Cycle check: dono ke root alag ho to edge lo (jodo), same ho to chhodo.**`},
    {q:`Islands me count kaise?`, a:`**Har '1' par count++; upar/baayen ke '1' se successful unite par count--.**`}],
  recap:`Components, Kruskal, kyon sahi, asli sahi, asli time, islands, islands sahi, islands time, cell id, aur use, limit, galtiyan.`,
  can:[`DSU se components, Kruskal MST aur islands likh sakte ho.`, `DSU aur DFS/Prim me asli numbers se chunav kar sakte ho.`]},

{ i:8, slug:'practice-implement-trie-word-search-ii-number-of-islands-with-union-find', icon:'target', title:'Practice: Implement Trie, Word Search II, Number of Islands with Union-Find',
  hook:`Is page par **3 classic sawal**. **Dhyan: LeetCode ka asli judge nahi chala**; humne apne C++ me random tests chalaye: **Trie 2000 par 0 mismatch**, **Word Search II 200 boards par 0 mismatch (par trie chhote boards par dheema nikla)**, **Islands DSU vs DFS 3000 par 0 mismatch.**`,
  points:[
    `**Sawal 1: Implement Trie.** **insert, search, startsWith.** **Node: 26 children + end flag.** **Asli: set<string> brute se 2000 random sets par 0 mismatch.**`,
    `**Trie ka sabse aam bug:** **search me end flag na dekhna (startsWith jaisa).**`,
    `**Sawal 2: Word Search II.** **Shabdon ka trie; board par ek DFS; raasta trie me na mile to ruk; mile shabd answer me; visited mark/unmark.** **Asli: per-word DFS se 200 random boards par jawab barabar: 0 mismatch.**`,
    `**Word Search II seekh (asli):** **10x10 random board par trie-DFS dheema nikla (5000 words: per-word 15.7 ms, trie 28.9 ms).** **LeetCode ke test par kaisa chalega, nahi pata; verify karo.**`,
    `**Sudhaar:** **mile shabd ko trie se hatao ya flag band karo (duplicate answer aur bekar DFS band).**`,
    `**Sawal 3: Number of Islands.** **DFS/BFS ya DSU.** **Asli: DSU aur DFS ka count 3000 random grids par barabar: 0 mismatch; 2000x2000 par DSU 55.0 ms, iterative DFS 125.4 ms.**`,
    `**Islands me recursion ka khatra:** **bade grid par recursive DFS ka stack; iterative stack ya DSU lo.**`,
    `**Pattern pehchano:** **"prefix" = trie.** **"Group, jodo, same group?" = DSU.** **"Range query + update" = segment tree/Fenwick.** **"Grid ke connected hisse" = DFS/BFS ya DSU.**`,
    `**Zubani jawab — Trie:** **"Har akshar ek node, raasta = shabd; insert/search/startsWith O(L); search me end flag zaroori."**`,
    `**Zubani jawab — DSU:** **"find me path compression, union me rank; dono se lagbhag O(1) per op; components, Kruskal, islands me."**`,
    `**Apne aap karo:** **Add and Search Word (wildcard), Longest Word in Dictionary, Redundant Connection, Accounts Merge, Range Sum Query Mutable.**`,
    `**Asli note:** **LeetCode ka asli judge yahan nahi chala; pass/mismatch apne random tests ke hain. Submit karke khud dekho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 apne random tests (LeetCode judge NAHI chala)
// trie vs set<string> 2000 : 0 mismatch ; word search II 200 boards : 0 mismatch (trie dheema chhote board par) ; islands DSU vs DFS 3000 : 0 mismatch
// islands 2000x2000 : DSU 55.0 ms | iterative DFS 125.4 ms

// Implement Trie
struct Trie {
    struct Node { int c[26] = {0}; bool end = false; };
    vector<Node> t{Node()};
    void insert(const string& s) {
        int u = 0;
        for (char ch : s) { int k = ch - 'a'; if (!t[u].c[k]) { t[u].c[k] = t.size(); t.emplace_back(); } u = t[u].c[k]; }
        t[u].end = true;
    }
    bool search(const string& s) { int u = 0; for (char ch : s) { u = t[u].c[ch - 'a']; if (!u) return false; } return t[u].end; }
    bool startsWith(const string& s) { int u = 0; for (char ch : s) { u = t[u].c[ch - 'a']; if (!u) return false; } return true; }
};`, note:NOTE},
  mistakes:[
    `**Trie ke search me end flag na dekhna.** "app" insert karke search("ap") true aa jaata; flag ka matlab shabd yahin khatam.`,
    `**Practice me LeetCode pass ko pakka maan lena.** Yahan asli judge nahi chala; sirf apne random tests; khud submit karo.`],
  quiz:[
    {q:`Word Search II me trie kyon?`, a:`**Saare shabd ek DFS me dhoondne ke liye; raasta trie me na mile to ruk jao.** Asli me chhote random board par per-word DFS tez nikla.`},
    {q:`Islands DSU me count kaise?`, a:`**Har '1' par count++; upar/baayen ke '1' se successful unite par count--.**`}],
  recap:`Implement Trie, bug, Word Search II, seekh, sudhaar, Islands, recursion khatra, pattern, zubani jawab (2), apne aap karo, asli note.`,
  can:[`Trie aur DSU ke sawalon ka pattern pehchan sakte ho.`, `Har sawal ka chhota zubani jawab de sakte ho.`]},
];
