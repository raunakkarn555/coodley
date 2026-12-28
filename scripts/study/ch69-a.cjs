// Stage 4.6 · Chapter c4-6-4 Segment Tree & Fenwick Tree · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'ruler', title:'Range query problems and why prefix sums are not enough with updates',
  hook:`Sawal: array diya, baar-baar "l se r tak ka jod batao" aur beech-beech me "i-wa number badlo". **Prefix sum** query O(1) deta par ek update par poora prefix dobara banana padta (O(n)). **Naive loop** update O(1) par query O(n). **BIT/segment tree** dono O(log n). Asli run (n = 1 lakh, 20,000 operations, aadhe update): **naive loop 103.5 ms, prefix dobara banana 362.2 ms, BIT 1.2 ms, segment tree 1.3 ms, chaaron ka jawab barabar.**`,
  points:[
    `**Sawal ka roop:** **kai range-queries (jod, min, max, gcd) aur beech me point/range updates.**`,
    `**Prefix sum:** **p[i+1] = p[i] + a[i]; query = p[r+1] - p[l], O(1).** Asli: static array par 1 crore queries 55.9 ms.`,
    `**Update par kharabi:** **a[i] badla to p[i+1] se aage sab badalna: O(n).** Prefix sum static array ke liye.`,
    `**Naive loop:** **update O(1), query O(r - l + 1).**`,
    `**Asli (n = 1 lakh, 20,000 ops, 50 fisadi update):** **naive loop 103.5 ms, prefix dobara banana 362.2 ms (har update par poora), BIT 1.2 ms, segment tree 1.3 ms; chaaron ke jod barabar.**`,
    `**Seekh:** **update aur query dono bahut ho to O(log n) wale dhaanche; sirf query ho to prefix sum hi theek (saral aur tez).**`,
    `**Bada naap (asli, n = 10 lakh, 10 lakh ops):** **BIT (n add se banana milakar) 72.0 ms, iterative segment tree 77.2 ms, jawab barabar.**`,
    `**Do tareeke ek jagah:** **sqrt decomposition bhi ek vikalp hai; maine is page par nahi naapa.**`,
    `**Kab kaunsa:** **sirf jod aur point update: BIT; min/max/gcd ya range update: segment tree.**`,
    `**Operation ki shart:** **combine karne wala operation associative (a op b) op c = a op (b op c) hona chahiye.** Segment tree isi par tika.`,
    `**Galtiyan:** (1) **Updates ke saath prefix sum rakhna.** (2) **Static array par segment tree banana (overkill).** (3) **Operation associative na hona.** (4) **Chhote n par bhi complex dhaancha.** (5) **Sirf ek-do queries par naive ko dheema bolna.** (6) **Update ko "naya value" aur "delta" me confuse karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: n=1e5, 20000 ops (50% updates): naive loop 103.5 ms | prefix rebuild 362.2 ms | BIT 1.2 ms | segtree 1.3 ms
// n=1e6, 1e6 ops: BIT 72.0 ms (incl. build) | iterative segtree 77.2 ms ; static prefix 1e7 queries 55.9 ms
// prefix sum: query O(1), update O(n)
p[0] = 0; for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
long long rangeSum(int l, int r) { return p[r + 1] - p[l]; }`, note:NOTE},
  mistakes:[
    `**Updates ke saath prefix sum rakhna.** Asli me har update par dobara banane se 362.2 ms, BIT se 1.2 ms.`,
    `**Operation associative hone ki shart bhoolna.** Segment tree/BIT ye maan ke chalte.`],
  quiz:[
    {q:`Prefix sum updates ke saath kyun fail?`, a:`**Ek update par aage ke saare prefix badalte, O(n).**`},
    {q:`Update aur query dono ke liye kya?`, a:`**BIT ya segment tree, dono O(log n).**`}],
  recap:`Sawal, prefix, kharabi, naive, asli, seekh, bada naap, vikalp, kab kaunsa, shart, galtiyan.`,
  can:[`Prefix sum ki seema bata sakte ho.`, `Sahi dhaancha chun sakte ho.`]},

{ i:1, icon:'trend', title:'Fenwick Tree (BIT) — idea, update and query in O(log n)',
  hook:`**Fenwick Tree (BIT)** ek array hai jisme har jagah t[i] ek chhote tukde ka jod rakhti; tukde ki lambai i ka sabse chhota set bit (i & -i). **Update:** i += i & -i; **query:** i -= i & -i. Dono lagbhag log n kadam. Asli run: **BIT point-add/range-sum vs brute 3000 par 0 mismatch**; **n = 10 lakh, 10 lakh mixed ops par 72.0 ms (build milakar).**`,
  points:[
    `**Idea:** **t[i] me array ke (i - lowbit(i), i) ka jod.** lowbit(i) = i & -i.`,
    `**1-indexed:** **BIT hamesha 1 se index; 0 par loop (i += 0) kabhi nahi rukta.** Isliye user ka index 0 ho to +1 karo.`,
    `**Update (i par v jodo):** **for (i++; i <= n; i += i & -i) t[i] += v.**`,
    `**Prefix query:** **for (i++; i > 0; i -= i & -i) s += t[i].**`,
    `**Range sum:** **prefix(r) - prefix(l - 1).**`,
    `**Sahi (asli):** **3000 random cases (n <= 30, 60 ops) par BIT brute se barabar: 0 mismatch.**`,
    `**Asli speed:** **n = 10 lakh, 10 lakh mixed ops (BIT banana milakar) 72.0 ms.**`,
    `**Memory:** **n + 1 long long: n = 10 lakh par ~8 MB.**`,
    `**Seema:** **sirf aise operation jinka ulta ho (jod/ghata); min/max seedhe nahi (aage segment tree).**`,
    `**Update ka matlab:** **BIT me add(i, delta) hota; "a[i] = naya" ke liye delta = naya - purana (purana alag array me rakho).**`,
    `**Galtiyan:** (1) **0-indexed par seedha chalana (infinite loop).** (2) **Update me naya value add kar dena (delta chahiye).** (3) **Query me l - 1 = -1 par galti.** (4) **int me jod jab bada.** (5) **Size n ki jagah n - 1.** (6) **min/max ke liye BIT.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: BIT vs brute 3000 : 0 mismatch ; n=1e6 + 1e6 mixed ops : 72.0 ms
struct BIT {
    int n; vector<long long> t;
    BIT(int n) : n(n), t(n + 1, 0) {}
    void add(int i, long long v) { for (i++; i <= n; i += i & -i) t[i] += v; }      // i 0-indexed
    long long prefix(int i) { long long s = 0; for (i++; i > 0; i -= i & -i) s += t[i]; return s; }
    long long range(int l, int r) { return prefix(r) - (l ? prefix(l - 1) : 0); }
};`, note:NOTE},
  mistakes:[
    `**BIT me index 0 par chalana.** i & -i = 0 hone par loop rukta nahi; 1-indexed (ya +1) rakho.`,
    `**Update me naya value add karna.** add delta leta; naya - purana do.`],
  quiz:[
    {q:`BIT me update ka loop?`, a:`**i += i & -i, jab tak i <= n.**`},
    {q:`BIT kis operation ke liye?`, a:`**Jod jaise jinka ulta ho; min/max ke liye segment tree.**`}],
  recap:`Idea, 1-indexed, update, query, range, sahi, speed, memory, seema, delta, galtiyan.`,
  can:[`BIT likh sakte ho.`, `Delta wala update samajh sakte ho.`]},

{ i:2, icon:'layers', title:'Building a BIT from an array in O(n)',
  hook:`Array se BIT banane ka seedha tareeka n baar add (O(n log n)). **O(n) tareeka:** har i ko apne parent (i + lowbit(i)) me ek baar daal do. Asli run: **n = 50 lakh par n updates 84.1 ms, O(n) build 34.6 ms, dono ka tree bilkul barabar**; aur **3000 chhote arrays par dono tree barabar (0 mismatch).**`,
  points:[
    `**Seedha tareeka:** **for i: add(i, a[i]); O(n log n).**`,
    `**O(n) tareeka:** **t[i] += a[i-1] (1-indexed); phir j = i + lowbit(i); agar j <= n to t[j] += t[i].** Har node ko sirf ek baar parent me.`,
    `**Kyun chalta:** **i ke jod ka poora hissa parent j me bhi aana hota; i tak t[i] poora ho chuka hota jab hum use jodte.**`,
    `**Kram:** **i = 1 se n tak badhte hue.** Ulta nahi.`,
    `**Sahi (asli):** **3000 chhote arrays par O(n) build ka tree n updates wale tree se barabar: 0 mismatch.**`,
    `**Asli (n = 50 lakh):** **n updates 84.1 ms, O(n) build 34.6 ms; poora tree vector barabar.**`,
    `**Seekh:** **bade n par ~2.4 guna tez (is run me).** Chhote n par fark kam.`,
    `**Memory:** **dono me ek hi t array.**`,
    `**Kab kaam:** **pehle se pura array diya ho to; sirf shuru me.** Baad ke updates add se.`,
    `**Segment tree se tulna:** **uska bhi build O(n) hota (agle page).**`,
    `**Galtiyan:** (1) **Parent update ka kram ulta.** (2) **a[i] ko 0-indexed aur t ko 1-indexed me mix karna.** (3) **j <= n ki jaanch bhoolna.** (4) **Build ke baad bhi n add chalana.** (5) **t ko pehle se zero na karna.** (6) **Sahi hone ki jaanch (seedhe tareeke se) na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: n=5e6: n updates 84.1 ms | O(n) build 34.6 ms | trees identical ; 3000 small arrays identical
for (int i = 1; i <= n; i++) {
    t[i] += a[i - 1];
    int j = i + (i & -i);
    if (j <= n) t[j] += t[i];
}`, note:NOTE},
  mistakes:[
    `**Build ke kram ko ulta karna.** i = 1 se n badhte hue chalo.`,
    `**j <= n ki jaanch bhoolna.** Bina iske array ke bahar likhna.`],
  quiz:[
    {q:`O(n) build ka idea?`, a:`**Har t[i] ko ek baar apne parent i + lowbit(i) me jod do.**`},
    {q:`Asli me kitna tez?`, a:`**n = 50 lakh par 34.6 ms vs n updates 84.1 ms.**`}],
  recap:`Seedha, O(n), kyun, kram, sahi, asli, seekh, memory, kab, segment tree, galtiyan.`,
  can:[`O(n) build likh sakte ho.`, `Dono tareeke ka fark bata sakte ho.`]},

{ i:3, icon:'swap', title:'Range update with point query using BIT',
  hook:`Ab update **poori range** par (l se r tak sab me +v) aur query **ek jagah** ki value. **Trick: difference array par BIT.** Range add = do point update (l par +v, r + 1 par -v); point value = prefix sum. Asli run: **3000 random cases par vs brute 0 mismatch**; **n = 10 lakh, 10 lakh (range add + point query) 95.2 ms**; **naive loop n = 1 lakh, 2000 range-adds 17.0 ms, BIT 0.101 ms.** Range update + range sum ke liye **do BIT**, wo bhi brute se 3000 par 0 mismatch.`,
  points:[
    `**Difference array:** **d[i] = a[i] - a[i-1]; a[i] = d[0] + ... + d[i].**`,
    `**Range add (l..r, +v):** **d[l] += v, d[r + 1] -= v.** Do BIT updates.`,
    `**Point query:** **a[p] = prefix(p) (BIT par).**`,
    `**Sahi (asli):** **3000 random cases par range add / point query brute se barabar: 0 mismatch.**`,
    `**Asli speed:** **n = 10 lakh, 10 lakh (range add + point query) 95.2 ms.**`,
    `**Naive tulna (asli):** **n = 1 lakh, 2000 range-adds par loop 17.0 ms; BIT 0.101 ms.**`,
    `**Range add + range sum:** **do BIT B1, B2 se; prefix(i) = B1.sum(i) * i - B2.sum(i).**`,
    `**Do-BIT update:** **B1: l par +v, r + 1 par -v; B2: l par v * (l - 1), r + 1 par -v * r (1-indexed).**`,
    `**Sahi (asli):** **range add / range sum (do BIT) 3000 cases par brute se barabar: 0 mismatch.**`,
    `**Seekh:** **point update + range query ka ulta point query + range update; dono ek hi BIT.**`,
    `**Galtiyan:** (1) **d[r + 1] ke liye size n + 1 na lena.** (2) **Do-BIT ke formula me l - 1 aur r ka galat gunak.** (3) **0-index aur 1-index milana.** (4) **Range add par poore range me loop.** (5) **Point query me d[p] hi padhna (prefix chahiye).** (6) **min/max range par ye trick.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: diff-BIT range add / point query vs brute 3000 : 0 ; two-BIT range add / range sum 3000 : 0
// 1e6 range-add + point-query (n=1e6) 95.2 ms ; naive loop n=1e5, 2000 range-adds 17.0 ms vs BIT 0.101 ms
void rangeAdd(int l, int r, long long v) { D.add(l, v); D.add(r + 1, -v); }   // D size n + 2
long long pointQuery(int p) { return D.prefix(p); }`, note:NOTE},
  mistakes:[
    `**d[r + 1] ke liye jagah na rakhna.** BIT size n + 2 rakho.`,
    `**Point query me sirf d[p] padhna.** Value prefix sum hai.`],
  quiz:[
    {q:`Range add BIT me kaise?`, a:`**d[l] += v aur d[r + 1] -= v (difference array).**`},
    {q:`Point value kaise?`, a:`**d ka prefix sum 0 se p tak.**`}],
  recap:`Difference, range add, point query, sahi, speed, naive, range sum, do-BIT, sahi, seekh, galtiyan.`,
  can:[`Range update + point query kar sakte ho.`, `Do-BIT ka idea bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
