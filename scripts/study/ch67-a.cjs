// Stage 4.6 · Chapter c4-6-2 Union-Find (DSU) · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox, 8 MB stack) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "Est" wale numbers ginti se andaza hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'network', title:'The connectivity problem and why DSU exists',
  hook:`Sawal: **kuch cheezein hain, beech-beech me "A aur B ko jodo" aur "kya A aur B juday hain?" poochha jaata hai.** BFS/DFS har sawal par poora graph ghoomega. **DSU (Disjoint Set Union, Union-Find)** ek chhota data structure hai jo yehi do kaam almost O(1) me karta. Asli me **DSU aur BFS ke "connected(i, j)" jawab 3000 random graphs par saari jodiyon ke liye barabar (0 mismatch)**; **n = 2 lakh, m = 4 lakh, 1000 queries: DSU (build + saare queries) 6.3 ms; BFS har query par: 100 queries 321.8 ms (graph build 58.4 ms alag), yaani 1000 ke liye ~3218 ms (andaza).**`,
  points:[
    `**Sawal:** **do kaam: union(a, b) = do group jodo; connected(a, b) = ek hi group me ya nahi.**`,
    `**BFS/DFS ki kamzori:** **graph badalta ho (edges aati jaayein) to har query par dobara traverse; O(n + m) per query.**`,
    `**DSU ka vichar:** **har group ka ek "pratinidhi" (root). Do cheezein ek hi group me agar unka root ek.**`,
    `**Asli sahi (DSU vs BFS):** **3000 random graphs (n <= 12, m <= 15) par saari (i, j) jodiyon ka connected jawab aur component ginti BFS se barabar: 0 mismatch.**`,
    `**Asli time (static graph n = 2,00,000, m = 4,00,000, 1000 queries):** **DSU build + saare queries 6.3 ms.**`,
    `**Asli time (BFS har query par):** **graph (adjacency) banana 58.4 ms; 100 queries 321.8 ms (jawab DSU se 0 mismatch); 1000 queries ke liye ~3218 ms (ye ginti se andaza, poora nahi chalaya).**`,
    `**Seekh:** **bahut queries ho to DSU; ek hi baar poora component dekhna ho to BFS/DFS bhi theek.**`,
    `**Kahan kaam aata:** **cycle detection (undirected), Kruskal MST, components ginti, grids par islands, accounts merge.**`,
    `**Seema:** **DSU sirf jodta hai (edges add); edge hatana (delete) seedha supported nahi.**`,
    `**Kyon naam:** **"disjoint sets" = bina overlap ke groups; "union-find" = do operations ka naam.**`,
    `**Galtiyan:** (1) **Har query par BFS jab edges badalti rahein (asli ~3218 ms andaza vs 6.3 ms).** (2) **DSU se edge delete karne ki koshish.** (3) **Directed graph par DSU lagana (ye undirected connectivity ke liye).** (4) **Root ke bajaye khud node ko group ka naam maanna.** (5) **Union se pehle find bhoolna.** (6) **n, m ka andaza kiye bina structure chunna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// DSU vs BFS connected(i,j) + component count 3000 random graphs : mismatch 0
// static n=2e5 m=4e5, 1000 queries: DSU build+queries 6.3 ms | BFS per query: build 58.4 ms + 100 queries 321.8 ms (1000 est ~3218 ms)

struct DSU {
    vector<int> p;
    DSU(int n) : p(n) { iota(p.begin(), p.end(), 0); }     // har cheez apna group
    int find(int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }
    void unite(int a, int b) { p[find(a)] = find(b); }
    bool connected(int a, int b) { return find(a) == find(b); }
};`, note:NOTE},
  mistakes:[
    `**Har query par BFS chalana jab edges badalti rahein.** Asli me DSU 6.3 ms, BFS-per-query ~3218 ms (andaza) 1000 queries par.`,
    `**DSU se edge hatane ki koshish karna.** DSU sirf jodta hai; delete ke liye alag tareeka chahiye.`],
  quiz:[
    {q:`DSU ke do kaam?`, a:`**union (do group jodo) aur find/connected (ek group me hain ya nahi).**`},
    {q:`DSU kab BFS se behtar?`, a:`**Jab edges aati rahein aur bahut baar connectivity poochhi jaaye.**`}],
  recap:`Sawal, BFS kamzori, DSU vichar, sahi (asli), static time (asli), BFS (asli), seekh, kahan, seema, naam, galtiyan.`,
  can:[`Connectivity problem pehchan sakte ho.`, `DSU aur BFS me chunav kar sakte ho.`]},

{ i:1, icon:'link', title:'DSU operations — make set, find, union',
  hook:`DSU ke teen operations: **make set (har cheez apna group), find (root dhundo), union (do roots jodo).** Har cheez ka **parent** array me; root apna hi parent. Asli me **DSU 3000 random graphs par BFS se barabar (0 mismatch)**; **ek lambi chain (depth 10 lakh) par iterative find 9,99,999 steps 1.89 ms me**; par **recursive find chain par n = 1 lakh theek, n = 10 lakh aur 50 lakh par segfault (8 MB stack).**`,
  points:[
    `**Make set:** **p[i] = i (har cheez apna parent, yaani apna group).**`,
    `**Find(x):** **parent chhalang se tab tak chalo jab tak p[x] == x; wo root.**`,
    `**Union(a, b):** **ra = find(a), rb = find(b); alag hon to p[ra] = rb (ek root doosre ke neeche).**`,
    `**Connected:** **find(a) == find(b).**`,
    `**Asli sahi hai:** **3000 random graphs par union/find se bane groups BFS ke components se barabar, saari jodiyon aur ginti: 0 mismatch.**`,
    `**Iterative find (asli):** **10 lakh gehri chain par find 9,99,999 kadam, 1.89 ms; koi recursion nahi.**`,
    `**Recursive find ki seema (asli):** **chain par recursive find n = 1,00,000 par theek; n = 10,00,000 aur 50,00,000 par segfault (8 MB stack).** **Isliye iterative likhna surakshit.**`,
    `**Dhyan:** **union me roots ko jodna hai, a aur b ko seedha nahi.**`,
    `**Ek hi group me pehle se:** **ra == rb to kuch nahi; ye cycle ka sanket bhi (aage ke pages).**`,
    `**Indexing:** **cheezein 0 se n - 1 hon; string/naam ho to pehle map se index.**`,
    `**Galtiyan:** (1) **p[a] = b seedha (roots ke bina).** (2) **Bade n par recursive find (asli 10 lakh par segfault).** (3) **Make set bhoolna.** (4) **Index range se bahar.** (5) **find ke baad union galat roots par.** (6) **Ek group ke andar union par bhi size badhana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// DSU vs BFS 3000 : mismatch 0 ; chain depth 1e6: iterative find 999,999 steps 1.89 ms
// recursive find on chain: n=1e5 ok ; n=1e6 segfault ; n=5e6 segfault

int find(int x) { while (p[x] != x) x = p[x]; return x; }        // iterative
void unite(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra != rb) p[ra] = rb;                                       // roots jodo
}`, note:NOTE},
  mistakes:[
    `**Union me a aur b ko seedha jodna.** Pehle dono ke roots nikalo, phir roots jodo.`,
    `**Bade n par recursive find.** Asli me chain par n = 10 lakh par segfault; iterative likho.`],
  quiz:[
    {q:`Find kya karta?`, a:`**Parent chalte hue root tak jaata (jahan p[x] == x).**`},
    {q:`Union kya jodta?`, a:`**Dono cheezon ke roots (p[ra] = rb).**`}],
  recap:`Make set, find, union, connected, sahi (asli), iterative (asli), recursive seema (asli), dhyan, same group, indexing, galtiyan.`,
  can:[`DSU ke teeno operations likh sakte ho.`, `Recursion ki seema ke karan iterative find chun sakte ho.`]},

{ i:2, icon:'zap', title:'Path compression',
  hook:`Path compression = **find karte waqt raste ke saare nodes ko seedha root se jod do**, taaki agli baar chhota raasta ho. Asli me **n = 1 lakh random unions+finds par bina compression ke 44,21,88,008 steps (2340.4 ms); sirf compression ke saath 6,40,312 steps (5.2 ms)**; aur **20,000 lambi chain par 20,000 finds me naive 38,99,90,000 steps (731.1 ms), compression se sirf 39,998 steps (0.1 ms).**`,
  points:[
    `**Idea:** **find(x) me root milne ke baad, x se root tak ke raaste ka har node seedha root ko point kare.**`,
    `**Kyon:** **gehra raasta ek baar chhota ho jaaye to baad ke finds tez.**`,
    `**Asli (random, n = m = 1 lakh, har step me 1 union + 2 finds):** **naive (koi compression/size nahi): 44,21,88,008 parent steps (4421.9 per step), 2340.4 ms.** **Sirf compression: 6,40,312 steps (6.40 per step), 5.2 ms.**`,
    `**Asli (n = m = 10,000):** **naive 44,56,937 steps, 9.4 ms; compression 54,272 steps, 0.4 ms.**`,
    `**Asli (chain, n = 20,000):** **chain me 20,000 finds sabse gehre nodes par: naive 38,99,90,000 steps, 731.1 ms; compression sirf 39,998 steps, 0.1 ms (pehla find hi raasta chhota kar deta).**`,
    `**Do roop:** **full compression (sab ko root se) aur path halving (har node apne grandparent se: @@p[x] = p[p[x]]@@).** **Halving ek hi pass me.**`,
    `**Asli me kaunsa chala:** **mera iterative find halving jaisa (@@p[x] = p[p[x]]@@) use karta.** **Compression-only steps ke liye alag full compression wala version naapa.**`,
    `**Recursive compression:** **p[x] = find(p[x]) simple, par gehri chain par segfault (asli: 10 lakh chain par).** **Iterative lo.**`,
    `**Akela kaafi nahi worst case ke liye:** **compression + rank dono milakar sabse achha (agle pages).**`,
    `**Kharcha:** **find thoda lamba likhna; fayda bahut.**`,
    `**Galtiyan:** (1) **Compression ke bina find (asli 1 lakh par 2340.4 ms).** (2) **Compression me raasta kaatna galat jod dena.** (3) **Recursive compression gehri chain par.** (4) **Sochna ki compression union ke baad hi chalta (find me chalta).** (5) **Root ko hi badalna.** (6) **Compression ke baad size/rank galat update.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (random unions+finds, n=m=1e5)
// naive: 442,188,008 parent steps, 2340.4 ms | compression only: 640,312 steps, 5.2 ms
// chain n=2e4, 2e4 deep finds: naive 389,990,000 steps 731.1 ms | compression 39,998 steps 0.1 ms

int find(int x) {                                  // path halving (iterative)
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}`, note:NOTE},
  mistakes:[
    `**Compression ke bina find likhna.** Asli n = 1 lakh par naive 2340.4 ms, compression ke saath 5.2 ms.`,
    `**Recursive compression gehri chain par.** Asli me chain par segfault; iterative halving lo.`],
  quiz:[
    {q:`Path compression kya karta?`, a:`**Find ke raaste ke nodes ko seedha root se jodta.**`},
    {q:`Path halving?`, a:`**@@p[x] = p[p[x]]@@, har node grandparent ko point kare.**`}],
  recap:`Idea, kyon, asli random, asli chhota, asli chain, do roop, asli me kaunsa, recursive, akela kaafi nahi, kharcha, galtiyan.`,
  can:[`Path compression likh sakte ho.`, `Iska asar asli steps se bata sakte ho.`]},

{ i:3, icon:'scale', title:'Union by rank/size',
  hook:`Union by size = **chhoti tree ko badi tree ke neeche jodo**, taaki tree ki oonchai na badhe. Asli me **3000 random runs (n <= 1000) me by-size se bina compression ke bhi oonchai kabhi floor(log2 n) se zyada nahi gayi (0 violations; max oonchai 7)**; **10 lakh nodes ki chain jodne par naive oonchai 9,99,999, by-size oonchai 1**; aur **n = 10 lakh random par sirf by-size 36,39,583 steps (66.9 ms).**`,
  points:[
    `**Idea:** **union me jis tree me nodes kam (size) ya oonchai kam (rank), use doosri ke neeche jodo.**`,
    `**Size ya rank:** **size = node ginti; rank = oonchai ka upper bound.** **Dono kaam karte.** **Size likhna aasaan.**`,
    `**Asli (oonchai ki seema):** **3000 random runs (n 1-1000, m <= 2n unions), by-size aur compression ke bina: oonchai floor(log2 n) se zyada kabhi nahi (0 violations); sabse badi oonchai 7.**`,
    `**Kyon log n:** **tree ki oonchai tabhi badhti jab barabar size ki do trees milen, to nodes ki ginti kam se kam dugni.** **Isliye oonchai <= log2 n.**`,
    `**Asli (chain):** **union(i + 1, i) ke 10 lakh chain-jod: naive (b ko a ke neeche) oonchai 9,99,999; by-size oonchai 1.**`,
    `**Asli (random n = m = 1 lakh):** **sirf by-size 3,56,307 steps (3.56 per step), 3.6 ms; (naive 4421.9 per step).**`,
    `**Asli (random n = m = 10 lakh):** **sirf by-size 36,39,583 steps (3.64 per step), 66.9 ms.**`,
    `**Union by size code:** **ra, rb nikalo; sz[ra] < sz[rb] to swap; p[rb] = ra; sz[ra] += sz[rb].**`,
    `**Rank me:** **barabar rank ho to bada rank +1; warna bade rank ke neeche.**`,
    `**Kab size bhi kaam aata:** **component ka size (aage ke pages) mil jaata.**`,
    `**Galtiyan:** (1) **Size update bhoolna.** (2) **Sirf roots ka size sahi rakhna (non-root ka size mat padho).** (3) **Chhoti ko badi ke upar jodna.** (4) **Rank aur size milana.** (5) **Union me find se pehle sizes dekhna.** (6) **Maan lena ki size akela hi sabse tez (compression ke saath behtar).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// by size, no compression, 3000 random runs (n<=1000): height > floor(log2 n) in 0 runs, max height 7
// chain-building unions n=1e6: naive height 999,999 | by-size height 1
// random n=m=1e5: by-size only 356,307 steps 3.6 ms ; n=m=1e6: 3,639,583 steps 66.9 ms

bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (sz[a] < sz[b]) swap(a, b);        // chhoti badi ke neeche
    p[b] = a; sz[a] += sz[b];
    return true;
}`, note:NOTE},
  mistakes:[
    `**Chhoti tree ko badi ke upar jodna.** Asli me naive chain-jod oonchai 9,99,999 ho gayi, by-size me 1.`,
    `**Non-root node ka size padhna.** Size sirf root par sahi rehta.`],
  quiz:[
    {q:`Union by size ka niyam?`, a:`**Chhoti (kam size wali) tree ko badi ke neeche jodo.**`},
    {q:`Oonchai ki seema?`, a:`**log2 n tak (asli 3000 runs me kabhi zyada nahi, max 7).**`}],
  recap:`Idea, size/rank, oonchai (asli), kyon log n, chain (asli), random 1 lakh (asli), random 10 lakh (asli), code, rank, size ka fayda, galtiyan.`,
  can:[`Union by size likh sakte ho.`, `Oonchai ki seema ka kaaran bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
