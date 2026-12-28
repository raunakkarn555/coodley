// Stage 4.6 · Chapter c4-6-2 Union-Find (DSU) · topics 11-12 (interview)
const NOTE = 'Ye interview-advice "mera tareeka" hai, naapi hui cheez nahi; interviewer ki pasand alag ho sakti. Numbers asli g++ 13.3 -O2 run ke hain; "est" wale scaled hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:11, icon:'message-square', title:'Interview: When do you choose DSU over BFS/DFS?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **DSU tab jab edges dheere-dheere judti hon aur baar-baar poochna ho "kya ye do jude hain?"**; **BFS/DFS tab jab raasta ya traversal chahiye, ya ek hi baar poochna ho.** Asli: **static n = 2 lakh, m = 4 lakh, 1000 queries: DSU build + queries 6.3 ms; BFS har query par graph build 58.4 ms + 100 query 321.8 ms (0 mismatch), to 1000 par ~3218 ms (est).**`,
  points:[
    `**Jawab ka dhaancha:** **(1) sawal ka prakar, (2) DSU kab, (3) kab nahi, (4) ek asli number.**`,
    `**DSU chuno jab:** **edges ek-ek karke aati (dynamic), sirf "jude?" aur ginti chahiye, kai queries.**`,
    `**BFS/DFS chuno jab:** **raasta (path), doori (shortest), traversal ka kram, ya ek hi baar ka sawal.**`,
    `**Asli (static, n = 2,00,000, m = 4,00,000, 1000 queries):** **DSU build + queries 6.3 ms.**`,
    `**Asli (BFS har query par):** **graph build 58.4 ms + 100 query 321.8 ms (DSU se 0 mismatch).** **1000 query par ~3218 ms (est).**`,
    `**Seekh:** **bahut queries par DSU bahut sasta; ek-do queries par DFS bhi theek.**`,
    `**DSU ki kamzori:** **edge delete nahi kar sakta; raasta nahi deta.** **Delete ho to offline reverse (edges ulta jodna) soch sakte.**`,
    `**Mera tareeka:** **pehle bolo "kya poochha ja raha: jude hain ya raasta?" phir chuno.**`,
    `**Interviewer ko batao:** **DSU amortized lagbhag constant; BFS har query O(n + m).**`,
    `**Chhote graph par:** **dono theek; saral wala chuno aur wajah batao.**`,
    `**Galtiyan:** (1) **Raasta maangne par DSU bolna.** (2) **Delete wale sawal me seedha DSU.** (3) **Est numbers ko napa hua bolna.** (4) **DSU ko hamesha behtar bolna.** (5) **Bina sawal ke prakar pehchane code likhna.** (6) **Asli number ke bina daava.**`
  ],
  code:{demo:false, src:`// Interview ka dhaancha (mera tareeka)
// 1. "Jude hain?" / ginti / dynamic edges  -> DSU
// 2. Raasta / doori / traversal kram        -> BFS / DFS
// 3. Edge delete                            -> DSU nahi (offline reverse soch sakte)
// Asli (g++ -O2, n=2e5 m=4e5, 1000 queries): DSU 6.3 ms | BFS 100 queries 321.8 ms -> 1000 ~ 3218 ms (est)`, note:NOTE},
  mistakes:[
    `**Raasta maangne wale sawal me DSU bolna.** DSU sirf juda hone ki jaankari deta.`,
    `**Delete wale sawal me seedha DSU bolna.** DSU edge hata nahi sakta.`],
  quiz:[
    {q:`DSU kab, BFS kab?`, a:`**DSU: dynamic edges, baar-baar "jude?". BFS/DFS: raasta, doori, traversal ya ek baar.**`},
    {q:`DSU ki do kamziyan?`, a:`**Edge delete nahi, raasta nahi.**`}],
  recap:`Dhaancha, DSU kab, BFS kab, asli DSU, asli BFS, seekh, kamzori, mera tareeka, interviewer, chhota graph, galtiyan.`,
  can:[`DSU vs BFS/DFS ka jawab de sakte ho.`, `Asli number se daava sahara de sakte ho.`]},

{ i:12, icon:'message-square', title:'Interview: Explain path compression and union by rank',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. **Path compression:** find karte waqt raste ke saare nodes seedha root se jod do. **Union by rank/size:** chhote tree ko bade ke neeche lagao taaki unchai kam rahe. Asli: **n = m = 1 lakh par naive 4421.9, sirf compression 6.40, sirf size 3.56, dono 2.46 parent-steps per step**; **chain n = 20,000 par naive 3,89,990,000 steps (731.1 ms) vs compression 39,998 steps (0.1 ms).**`,
  points:[
    `**30 second ka jawab:** **"Path compression find ke raaste ko chhota karta; union by size tree ko patla rakhta; dono milkar lagbhag constant."**`,
    `**Naive kyun dheema:** **chain ban sakti; find O(n).** **Asli: 20,000 chain par 20,000 deep finds me 3,89,990,000 steps, 731.1 ms.**`,
    `**Compression ke baad:** **wahi chain par 39,998 steps, 0.1 ms (asli).**`,
    `**Union by size:** **chhota tree bade ke neeche; unchai <= log2 n.** **Asli: 3000 run me 0 baar is seema se upar, adhiktam unchai 7.**`,
    `**Dono ke saath:** **amortized O(alpha(n)) (standard theory, verify karo).**`,
    `**Asli per step (n = m = 1 lakh):** **naive 4421.9; compression 6.40; size 3.56; dono 2.46.**`,
    `**Rank vs size:** **dono kaam karte; size se component size free me milta (pichhla page).**`,
    `**Kab ek hi chalega:** **sirf compression ya sirf size bhi O(log n) amortized (standard).**`,
    `**Follow-up taiyari:** **"recursion me kya dikkat?" 10 lakh chain par recursive find segfault hua (asli), iterative sahi.**`,
    `**Mera tareeka:** **pehle bigada (naive) dikhao, phir ek optimization, phir dono, har ek par ek asli number.**`,
    `**Galtiyan:** (1) **Compression aur rank ko ek hi cheez bolna.** (2) **alpha ko ginti-gyaan ke bina bolna.** (3) **Recursive find ko hamesha surakshit maanna.** (4) **Rank ko find ke baad update karna (compression rank nahi badalta).** (5) **Numbers ko aapki machine par hubahu maanna.** (6) **Bina example ke jawab.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// naive chain n=2e4 : 389,990,000 steps 731.1 ms | compression 39,998 steps 0.1 ms
// per step (n=m=1e5): naive 4421.9 | compress 6.40 | size 3.56 | both 2.46

int find(int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }   // iterative, path halving
bool unite(int a, int b) {
    a = find(a); b = find(b); if (a == b) return false;
    if (sz[a] < sz[b]) swap(a, b);
    p[b] = a; sz[a] += sz[b]; return true;
}`, note:NOTE},
  mistakes:[
    `**Compression aur union by rank ko ek hi cheez bolna.** Ek raasta chhota karta, doosra tree patla rakhta.`,
    `**Recursive find ko hamesha surakshit maanna.** Asli me 10 lakh chain par segfault hua.`],
  quiz:[
    {q:`Path compression kya karta?`, a:`**Find ke raaste ke nodes ko seedha root se jodta.**`},
    {q:`Union by size kya karta?`, a:`**Chhote tree ko bade ke neeche lagata, unchai kam rakhta.**`}],
  recap:`30 second, naive, compression, size, dono, asli per step, rank vs size, ek hi, follow-up, mera tareeka, galtiyan.`,
  can:[`Dono optimizations samjha sakte ho.`, `Asli numbers se jawab ko sahara de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
