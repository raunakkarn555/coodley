// Stage 4.6 · Chapter c4-6-2 Union-Find (DSU) · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'timer', title:'Time complexity — near O(alpha n)',
  hook:`Dono optimizations (path compression + union by size) ke saath DSU ka har operation **amortized O(alpha(n))**, jahan alpha inverse Ackermann function hai, jo practical n ke liye bahut chhota (4 se kam, ye standard theoretical result hai, **verify karo**). Asli me maine **ek "step" = 1 union + 2 finds** maanakar parent-steps gine: **dono ke saath har n (10,000; 1 lakh; 10 lakh) par ek hi 2.46 steps per step**; jabki **naive 10,000 par 445.7 aur 1 lakh par 4421.9 steps per step**; **sirf compression 5.43, 6.40, 7.39**; **sirf size 3.51, 3.56, 3.64.** Time: **dono ke saath 10 lakh par 51.1 ms.**`,
  points:[
    `**Claim (theory):** **dono optimizations ke saath m operations ka kul kaam O(m * alpha(n)), alpha(n) <= 4 practical n ke liye.** **Ye maine saboot se nahi, standard result se likha; verify karo.**`,
    `**Sirf ek optimization (theory):** **sirf size ya sirf compression se bhi O(log n) amortized (standard result).**`,
    `**Naive (koi optimization nahi):** **worst case O(n) per find.**`,
    `**Naapne ka tareeka:** **ek step = 1 union + 2 finds (union ke andar 2 finds bhi: kul 4 find calls); parent-pointer ke har kadam ko gina.**`,
    `**Asli (n = m = 10,000):** **naive 445.7 steps per step; sirf compression 5.43; sirf size 3.51; dono 2.46.**`,
    `**Asli (n = m = 1,00,000):** **naive 4421.9; compression 6.40; size 3.56; dono 2.46 (time: naive 2340.4 ms; dono 2.8 ms).**`,
    `**Asli (n = m = 10,00,000):** **compression 7.39; size 3.64; dono 2.46; naive nahi chalaya (bahut dheema hota).** **Dono ke saath time 51.1 ms.**`,
    `**Seekh:** **dono ke saath steps per step n badhne par bhi 2.46 par sthir rahe (is random input par).** **Ye alpha ke "lagbhag constant" ke anuroop hai, par saboot nahi.**`,
    `**Sirf size ka halka badhna:** **3.51 se 3.64 (log ki tarah dheere).** **Sirf compression 5.43 se 7.39.**`,
    `**Space:** **O(n): parent aur size arrays.**`,
    `**Galtiyan:** (1) **Naive DSU ko O(1) maanna (asli 1 lakh par 4421.9 steps per step).** (2) **alpha ko "ek" ya bilkul constant ka saboot samajhna.** (3) **Sirf ek optimization par rukna jab dono saste.** (4) **Steps ko seedhe time maanna.** (5) **Worst-case aur amortized ko milana.** (6) **Input ke prakar (random) ke bina aam daava.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (random n = m; step = 1 union + 2 finds; parent steps per step)
//            n=1e4   n=1e5   n=1e6
// naive      445.7   4421.9  (not run)
// compress   5.43    6.40    7.39
// size       3.51    3.56    3.64
// both       2.46    2.46    2.46   (51.1 ms at n=1e6)`, note:NOTE},
  mistakes:[
    `**Naive DSU ko O(1) maan lena.** Asli me n = 1 lakh par 4421.9 parent-steps per step, 2340.4 ms.`,
    `**alpha(n) ko saboot ke bina "pakka constant" bol dena.** Ye standard theoretical result hai (verify karo); meri jaanch sirf random input par 2.46 steps dikhati.`],
  quiz:[
    {q:`Dono optimizations ke saath complexity?`, a:`**Amortized O(alpha(n)), practically lagbhag constant.**`},
    {q:`Asli me dono ke saath steps per step kitne rahe?`, a:`**2.46 (10,000, 1 lakh aur 10 lakh teeno par).**`}],
  recap:`Claim, ek optimization, naive, naapne ka tareeka, 10,000 (asli), 1 lakh (asli), 10 lakh (asli), seekh, halka badhna, space, galtiyan.`,
  can:[`DSU ki complexity bata sakte ho.`, `Steps naapkar optimizations ka asar dikha sakte ho.`]},

{ i:5, icon:'pie-chart', title:'Counting components and group sizes',
  hook:`DSU se **components ki ginti** aur **har group ka size** aasaani se: **shuru me n components; har safal union par ek ghat.** **Size root par rakho.** Asli me **n = 10 lakh, m = 8 lakh random edges: DSU ne 2,55,660 components aur sabse bada group 6,42,532 diya, 35.9 ms me; iterative DFS ne wahi (2,55,660 aur 6,42,532), 300.9 ms me (adjacency build ke saath)**; aur ginti 3000 random graphs par BFS se barabar.`,
  points:[
    `**Component ginti:** **comps = n; union me alag roots mile to comps--.**`,
    `**Group size:** **sz[root] (union by size ke saath free me).** **Kisi cheez ka group size = sz[find(x)].**`,
    `**Sabse bada group:** **saare roots par max(sz).**`,
    `**Asli sahi hai:** **3000 random graphs par DSU ki component ginti BFS ke components se barabar (pehle page ka test): 0 mismatch.**`,
    `**Asli (n = 10,00,000, m = 8,00,000):** **DSU: 2,55,660 components, sabse bada 6,42,532, 35.9 ms.**`,
    `**Asli (wahi graph, iterative DFS):** **2,55,660 components, sabse bada 6,42,532 (barabar), 300.9 ms (adjacency list banana milakar).**`,
    `**Seekh:** **edges list me ho aur sirf ginti/size chahiye to DSU kam kaam karta (adjacency list nahi chahiye).**`,
    `**Kab DFS:** **raaste ya traversal-order chahiye to DFS/BFS; DSU raasta nahi deta.**`,
    `**Size ka dhyan:** **non-root ka sz purana ho sakta; hamesha find ke baad padho.**`,
    `**Self-loop aur repeated edges:** **find barabar aayega, union nahi hoga; ginti par asar nahi.**`,
    `**Galtiyan:** (1) **Non-root ka sz padhna.** (2) **comps-- har union par (sirf safal par).** (3) **Components ke naam (labels) alag maangne par find bhoolna.** (4) **DSU se raasta maangna.** (5) **Size union se pehle update.** (6) **Isolated nodes ko ginti me na jodna (comps = n se shuru).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1e6 m=8e5: DSU 255,660 components, largest 642,532, 35.9 ms | iterative DFS same, 300.9 ms (incl. adjacency)

int comps = n;
for (auto [a, b] : edges) if (unite(a, b)) comps--;      // safal union par hi
int largest = 0;
for (int i = 0; i < n; i++) if (p[i] == i) largest = max(largest, sz[i]);`, note:NOTE},
  mistakes:[
    `**Non-root node ka sz padhna.** Size sirf root par sahi hai; sz[find(x)] padho.`,
    `**Har union call par comps-- karna.** Sirf safal union (alag roots) par ghatao.`],
  quiz:[
    {q:`Components ginti kaise?`, a:`**n se shuru, har safal union par ek ghatao.**`},
    {q:`Group ka size kahan?`, a:`**Root ke sz me; sz[find(x)].**`}],
  recap:`Ginti, size, sabse bada, sahi (asli), asli DSU, asli DFS, seekh, kab DFS, size ka dhyan, self-loop, galtiyan.`,
  can:[`DSU se components aur sizes nikal sakte ho.`, `DSU aur DFS ka fark bata sakte ho.`]},

{ i:6, icon:'code', title:'Practice: Number of Provinces, Redundant Connection, Number of Islands (DSU version)',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal: **Number of Provinces** (components ginti), **Redundant Connection** (wo edge jo cycle banati, DSU me union fail), **Number of Islands (DSU)**. Asli: **Provinces DSU vs DFS 3000 par 0 mismatch**; **Redundant Connection (aakhri cycle-closing edge) DSU vs "prefix graph me BFS" 3000 par 0 mismatch**; aur **2000x2000 (55% land) islands: DSU 1,76,179 islands 70.6 ms, iterative DFS 1,76,179 islands 64.1 ms** (is run me DFS thoda tez nikla).`,
  points:[
    `**Number of Provinces:** **adjacency matrix me juday cities ke groups.** **DSU me har juda jodi union; ant me comps.**`,
    `**Asli sahi (Provinces):** **3000 random matrices (n <= 9) par DSU ki ginti DFS se barabar: 0 mismatch.**`,
    `**Redundant Connection:** **tree me ek extra edge jodi gayi; wo edge dhundo jo cycle banati.** **Edges kram se union; jis edge par find(a) == find(b) wahi (aakhri aisi edge).**`,
    `**Asli sahi (Redundant):** **3000 random edge-lists par DSU ka "aakhri cycle-closing edge index" har edge se pehle ke graph par BFS se milaan: 0 mismatch.**`,
    `**Number of Islands (DSU):** **grid ke juday land cells ko union; ant me ginti (land cells - safal unions).**`,
    `**Asli time (2000x2000, 55% land):** **DSU 1,76,179 islands, 70.6 ms; iterative DFS 1,76,179 islands, 64.1 ms.** **Dono barabar ginti.**`,
    `**Pichhle chapter ka asli (alag run):** **Graph Algorithms me DSU 55.0 ms aur iterative DFS 125.4 ms mile the.** **Yaani jeet run aur layout par badalti; DSU har haal me tez nahi.**`,
    `**Kab DSU islands me:** **jab cells dheere-dheere land bane (Islands II, aage ka page).** **Ek-baar ginti me DFS bhi theek.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Redundant Connection ka dhyan:** **agar kai valid edges ho sakti to "aakhri jo input me" maangta; sawal padho.**`,
    `**Galtiyan:** (1) **Provinces me matrix ke dono taraf (i, j) aur (j, i) alag ginti.** (2) **Redundant me edge ka kram bhoolna.** (3) **Islands DSU me bounds.** (4) **DSU ko hamesha tez maanna (asli 70.6 vs 64.1 ms).** (5) **Cells ko 2D index se 1D me galat badalna.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// provinces DSU vs DFS 3000 : 0 ; redundant connection vs prefix-BFS brute 3000 : 0
// islands 2000x2000 55% land: DSU 176,179 islands 70.6 ms | iterative DFS 176,179 islands 64.1 ms

vector<int> findRedundantConnection(vector<vector<int>>& edges) {
    DSU d(edges.size() + 1);
    vector<int> ans;
    for (auto& e : edges) if (!d.unite(e[0], e[1])) ans = e;   // cycle banane wali edge
    return ans;
}`, note:NOTE},
  mistakes:[
    `**DSU ko islands me hamesha tez maan lena.** Asli is run me DSU 70.6 ms, iterative DFS 64.1 ms; pichhle chapter me alag nikla.`,
    `**Edges ka kram na dekhna Redundant Connection me.** Kram se union karte hain; cycle-closing edge wahi jo find barabar de.`],
  quiz:[
    {q:`Redundant Connection ka idea?`, a:`**Edges kram se union; jis par dono roots barabar mile wahi redundant.**`},
    {q:`Islands me DSU kab zaroori?`, a:`**Jab land dheere-dheere add ho (Islands II); ek-baar ginti me DFS bhi theek.**`}],
  recap:`Provinces, sahi (asli), Redundant, sahi (asli), Islands DSU, asli time, pichhla run, kab DSU, judge, Redundant dhyan, galtiyan.`,
  can:[`Teeno sawal DSU se hal kar sakte ho.`, `DSU ki jeet har baar nahi, ye samajh sakte ho.`]},

{ i:7, icon:'code', title:'Practice: Accounts Merge, Most Stones Removed, Satisfiability of Equality Equations',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal, teeno ka dil **DSU se groups banana**: **Accounts Merge** (jo email share kare unke accounts ek), **Most Stones Removed** (stones jo row ya column share karein ek group; jawab = stones - groups), **Satisfiability of Equality Equations** (pehle "==" union, phir "!=" jaanch). Asli: **Accounts Merge DSU vs email-graph BFS 3000 par 0 mismatch**; **Stones (n - components) saare tareeke search se 2000 par 0 mismatch**; **Equality Equations saare assignments brute se 3000 par 0 mismatch (1084 me satisfiable).**`,
  points:[
    `**Accounts Merge:** **har account ka email-set; kisi common email wale accounts ek.** **Pehle email -> pehla account map; dobara mile to union.**`,
    `**Asli sahi (Accounts):** **3000 random cases (<= 6 accounts, <= 8 emails) par DSU se bane email-groups email-graph BFS ke groups se barabar: 0 mismatch.**`,
    `**Most Stones Removed:** **stone hata sakte agar usi row ya column me koi aur stone ho.** **Ek group me stones jud jaate; har group se ek stone bachta, baaki sab hat sakte.** **Jawab = stones - groups.**`,
    `**Asli sahi (Stones):** **2000 random cases (<= 8 stones, 4x4 grid par) par n - components ka jawab saari hatane ki sequences ki search (memo) se barabar: 0 mismatch.**`,
    `**Equality Equations:** **"a==b" aur "a!=b" ke list se kya saare ek saath sach ho sakte?** **Pehle saare == par union, phir har != par dekho: dono ek hi group me to galat.**`,
    `**Asli sahi (Equations):** **3000 random cases (2-5 variables, <= 7 equations) par DSU ka haan/na saare value-assignments ke brute se barabar: 0 mismatch; 1084 me satisfiable.**`,
    `**Kram zaroori:** **pehle saare ==, phir != jaanch.** **Beech me != dekhne par galat.**`,
    `**Stones me tareeke:** **seedha pairwise unite (maine yahi kiya) ya rows aur columns ko nodes banakar union; dono barabar group dete.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Accounts ke output me:** **sorted emails aur naam; ye format sawal ke hisaab se; mera test group-sets par tha.**`,
    `**Galtiyan:** (1) **Equations me != ko pehle jaanchna.** (2) **Stones me answer = groups likhna (stones - groups chahiye).** (3) **Accounts me sirf pehle email se union.** (4) **Email ko index me badalna bhoolna.** (5) **Single-letter variables ko 26 se zyada maan lena.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// accounts merge vs email-graph BFS 3000 : 0 ; most stones (n - components) vs exhaustive 2000 : 0
// equality equations vs all assignments 3000 : 0 (satisfiable 1084)

bool equationsPossible(vector<string>& eq) {
    DSU d(26);
    for (auto& e : eq) if (e[1] == '=') d.unite(e[0] - 'a', e[3] - 'a');      // pehle ==
    for (auto& e : eq) if (e[1] == '!' && d.connected(e[0] - 'a', e[3] - 'a')) return false;
    return true;
}`, note:NOTE},
  mistakes:[
    `**Equality Equations me != ko pehle jaanchna.** Pehle saare == union, phir != jaanch.`,
    `**Most Stones me jawab = groups likhna.** Jawab stones - groups hai.`],
  quiz:[
    {q:`Most Stones Removed ka jawab?`, a:`**Stones ki ginti - groups (components) ki ginti.**`},
    {q:`Equality Equations ka kram?`, a:`**Pehle saare ==, phir har != jaanch.**`}],
  recap:`Accounts Merge, sahi (asli), Stones, sahi (asli), Equations, sahi (asli), kram, stones tareeke, judge, output, galtiyan.`,
  can:[`Teeno sawal DSU se hal kar sakte ho.`, `Groups banane ka pattern pehchan sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
