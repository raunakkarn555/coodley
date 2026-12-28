// Stage 4.6 · Chapter c4-6-4 Segment Tree & Fenwick Tree · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'code', title:'Practice: Range Sum Query - Mutable, Count of Smaller Numbers After Self',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Do sawal, dono BIT ke. **Range Sum Query - Mutable:** point update (delta) + range sum. **Count of Smaller Numbers After Self:** array ko peeche se chalo, values ko compress karo, BIT me ginti. Asli: **Smaller-After BIT vs brute 3000 par 0 mismatch**; **n = 20,000: BIT 2.8 ms, brute O(n^2) 81.1 ms (jod barabar)**; **n = 5 lakh: BIT 113.6 ms, brute ~50,688 ms (andaza).**`,
  points:[
    `**Range Sum Query - Mutable:** **update(i, val) aur sumRange(l, r).** BIT me delta = val - purana; purana alag array me.`,
    `**Sahi (asli):** **BIT point add/range sum 3000 cases par brute se barabar: 0 mismatch (pichhla page).**`,
    `**Count of Smaller After Self:** **har i ke baad kitne chhote elements.** Peeche se chalo; har x ke liye pehle se daale gaye x se chhote ginte.`,
    `**Compression kyun:** **values bade/negative ho sakti, BIT ko chhote index chahiye.** Sort + unique + lower_bound se rank.`,
    `**Tareeka:** **rank r nikalo; jawab = prefix(r - 1); phir add(r, 1).**`,
    `**Sahi (asli):** **3000 random arrays (n <= 25, values -10 se 10) par BIT ka jawab brute se barabar: 0 mismatch.**`,
    `**Asli time (n = 20,000):** **BIT 2.8 ms, brute 81.1 ms; dono ka kul jod barabar (100234985).**`,
    `**Asli time (n = 5 lakh):** **BIT 113.6 ms; brute O(n^2) ~50,688 ms (andaza, 81.1 ms ko (5e5 / 2e4)^2 = 625 se guna; napa nahi).**`,
    `**Doosra tareeka:** **merge sort se bhi ho sakta; maine alag nahi naapa.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Aage se chalna (chhote "baad" wale ginne hain).** (2) **Compression bhoolna.** (3) **Barabar values ko chhota ginna (prefix(r - 1), r nahi).** (4) **Update me naya value add karna (delta).** (5) **int me bade jod.** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): smaller-after BIT vs brute 3000 : 0
// n=20000: BIT 2.8 ms vs brute 81.1 ms ; n=5e5: BIT 113.6 ms, brute ~50,688 ms (andaza)
vector<int> s = a; sort(s.begin(), s.end()); s.erase(unique(s.begin(), s.end()), s.end());
BIT B(s.size()); vector<int> res(n);
for (int i = n - 1; i >= 0; i--) {
    int r = lower_bound(s.begin(), s.end(), a[i]) - s.begin();
    res[i] = r ? B.prefix(r - 1) : 0;        // strictly smaller
    B.add(r, 1);
}`, note:NOTE},
  mistakes:[
    `**Barabar values ko bhi chhota ginna.** prefix(r - 1) lo, prefix(r) nahi.`,
    `**Compression bhoolna.** Bade ya negative values par BIT index kaam nahi karta.`],
  quiz:[
    {q:`Smaller After Self me kis kram me chalein?`, a:`**Peeche se aage, BIT me ginti jodte hue.**`},
    {q:`Compression kyun?`, a:`**Values ko 0..m-1 ke chhote rank me badalne ke liye.**`}],
  recap:`RSQ, sahi, smaller after, compression, tareeka, sahi, n=20000, n=5 lakh, merge sort, judge, galtiyan.`,
  can:[`Dono sawal BIT se hal kar sakte ho.`, `Compression ka kaam samajh sakte ho.`]},

{ i:5, icon:'branch', title:'Segment tree — structure, build in O(n), recursive and iterative forms',
  hook:`**Segment tree** ek tree hai jisme har node array ke ek tukde (segment) ka jawab (jod/min/max/gcd) rakhta. Patte = array ke elements; maa-baap = do bachchon ka milan. **Recursive** rup (node v, bachche 2v, 2v+1; size 4n) aur **iterative** rup (patte n se, size 2n). Asli run: **dono vs brute 3000 par 0 mismatch**; **n = 10 lakh build: recursive 15.1 ms (4n = 40 lakh nodes, 32.0 MB), iterative 8.8 ms (2n, 16.0 MB)**; **10 lakh range-sum queries: recursive 308.7 ms, iterative 152.2 ms.**`,
  points:[
    `**Structure:** **root poore array ka; bachche aadhe-aadhe; patte ek element.** Unchai ~log2(n).`,
    `**Build (recursive):** **build(v, l, r): l == r to patta; warna bachche banao phir t[v] = t[2v] + t[2v+1].** Kul O(n).`,
    `**Array size:** **recursive me 4n (safe seema); iterative me 2n.**`,
    `**Iterative:** **t[n + i] = a[i]; for i = n-1 se 1: t[i] = t[2i] + t[2i+1].**`,
    `**Sahi (asli):** **recursive aur iterative dono brute (jod) se 3000 par barabar: 0 mismatch.**`,
    `**Asli build (n = 10 lakh):** **recursive 15.1 ms, 4n = 40,00,000 nodes, 32.0 MB; iterative 8.8 ms, 2n, 16.0 MB.**`,
    `**Asli queries (10 lakh range-sum):** **recursive 308.7 ms, iterative 152.2 ms; jod barabar.**`,
    `**Non power of two n:** **iterative bottom-up me n kisi bhi ho sakta; asli n = 7 par sum(2..5) = 18 sahi aaya.** Maine ye sirf sum par jaancha; kuch operations me kram ka dhyan chahiye (aage ke page).`,
    `**Query (iterative):** **l += n, r += n + 1; jab l < r: l odd to l++ ka jod, r odd to --r ka jod; l, r aadhe.**`,
    `**Kab recursive:** **lazy propagation aur complex update me aasaan.** Simple point-update/range-query me iterative tez.`,
    `**Galtiyan:** (1) **Recursive me size 2n rakhna (out-of-range).** (2) **Mid ke baad (m + 1) ka galat bachcha.** (3) **Iterative query me r ko inclusive/exclusive milana.** (4) **0 aur 1 index milana.** (5) **Build me patte bhoolna.** (6) **Query range ke bahar ka identity galat.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: recursive & iterative vs brute 3000 : 0 ; n=1e6 build: recursive 15.1 ms (4n, 32.0 MB) | iterative 8.8 ms (2n, 16.0 MB)
// 1e6 range-sum queries: recursive 308.7 ms | iterative 152.2 ms
for (int i = 0; i < n; i++) t[n + i] = a[i];
for (int i = n - 1; i > 0; i--) t[i] = t[2 * i] + t[2 * i + 1];
long long query(int l, int r) {            // [l, r] inclusive
    long long s = 0;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) { if (l & 1) s += t[l++]; if (r & 1) s += t[--r]; }
    return s;
}`, note:NOTE},
  mistakes:[
    `**Recursive segment tree me 2n size.** 4n rakho; warna bahar likh jayega.`,
    `**Iterative query me r ko inclusive maan ke r += n.** r + 1 (exclusive) lo.`],
  quiz:[
    {q:`Recursive aur iterative ka size?`, a:`**Recursive 4n, iterative 2n.**`},
    {q:`Build ki complexity?`, a:`**O(n).**`}],
  recap:`Structure, build, size, iterative, sahi, asli build, asli queries, non power, query, kab recursive, galtiyan.`,
  can:[`Dono rup likh sakte ho.`, `Size aur indexing ki galti pakad sakte ho.`]},

{ i:6, icon:'calc', title:'Point update and range query — sum, min, max, gcd',
  hook:`Segment tree ka sabse aam kaam: **point update** (i-wa element badlo) aur **range query** (l se r ka sum/min/max/gcd). Idea: update me patta badlo, phir ooper chalte hue maa-baap ko dobara jodo; query me sirf O(log n) node. Asli run: **sum, min, max, gcd chaaron brute se 3000 par 0/0/0/0 mismatch**; **n = 10 lakh: gcd build 34.4 ms, 10 lakh gcd queries 299.2 ms, 10 lakh min queries 163.7 ms.**`,
  points:[
    `**Combine function:** **jod, min, max, gcd, XOR, ya koi bhi associative operation.**`,
    `**Identity:** **khaali range ka jawab: jod ke liye 0, min ke liye bahut bada, max ke liye bahut chhota, gcd ke liye 0.**`,
    `**Point update:** **p += n; t[p] = v; phir p >>= 1 se ooper: t[p] = f(t[2p], t[2p+1]).**`,
    `**Sahi (asli):** **sum, min, max, gcd ke 3000 random cases (update + query) brute se: 0/0/0/0 mismatch.**`,
    `**Asli (n = 10 lakh, gcd):** **build 34.4 ms; 10 lakh queries 299.2 ms.**`,
    `**Asli (n = 10 lakh, min):** **10 lakh queries 163.7 ms.**`,
    `**gcd kyun dheema:** **har combine me ek gcd (Euclid) lagta, jod/min se bhaari.**`,
    `**Galat identity ka asar (asli):** **min tree me identity 0 rakhne par 5, 7, 9 me query(0, 2) 0 aaya, sahi 5.**`,
    `**Non-commutative operation:** **f(a, b) != f(b, a) ho to iterative me left aur right ka alag-alag natija rakhna padta; maine yahan sirf commutative (sum, min, max, gcd) jaanche.**`,
    `**Query ke node:** **zyada se zyada ~2 log2(n) node.**`,
    `**Galtiyan:** (1) **Galat identity.** (2) **Update ke baad maa-baap na badalna.** (3) **Query range inclusive/exclusive.** (4) **Non-associative operation (jaise median).** (5) **Operation commutative hone ki galat maanyata.** (6) **int overflow jod me.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: sum/min/max/gcd vs brute 3000 : 0/0/0/0 ; n=1e6 gcd build 34.4 ms, 1e6 gcd queries 299.2 ms, 1e6 min queries 163.7 ms
// identity: sum 0 | min LLONG_MAX | max LLONG_MIN | gcd 0   (min with identity 0 gave 0, expected 5)
void update(int p, long long v) { for (t[p += n] = v; p > 1; p >>= 1) t[p >> 1] = f(t[p & ~1], t[p | 1]); }
// f = plus, min, max or gcd`, note:NOTE},
  mistakes:[
    `**Galat identity.** Asli min tree me identity 0 rakhne par 5, 7, 9 ka min 0 aaya.`,
    `**Operation associative na hona.** Median jaise operation tree me combine nahi hote.`],
  quiz:[
    {q:`Min ke liye identity?`, a:`**Bahut bada number (jaise LLONG_MAX).**`},
    {q:`Update me kya karte?`, a:`**Patta badlo aur ooper maa-baap dobara combine karo.**`}],
  recap:`Combine, identity, update, sahi, gcd, min, gcd dheema, galat identity, non-commutative, node ginti, galtiyan.`,
  can:[`Kisi bhi associative operation par tree bana sakte ho.`, `Sahi identity chun sakte ho.`]},

{ i:7, icon:'zap', title:'Lazy propagation for range updates',
  hook:`Jab update bhi **poori range** par ho (l se r sab me +v) to har patta alag badalna O(n). **Lazy propagation:** node par "baad me lagana" tag rakho; query/update me neeche jaate samay tag bachchon ko de do (push-down). Asli run: **lazy range add / range sum brute se 3000 par 0 mismatch; range assign / range sum bhi 0**; **n = 2 lakh, 2 lakh ops par 81.0 ms; naive loop ke pehle 2000 ops 16.9 ms, to 2 lakh par ~1689 ms (andaza)**; **push-down bina kiye namoona 3000 me se 3000 baar galat.**`,
  points:[
    `**Idea:** **node poori tarah range me aaye to turant uska jawab badlo aur bachchon ke liye tag chhodo.**`,
    `**Range add + sum:** **s[v] += x * (lambai); z[v] += x.**`,
    `**Push-down:** **kisi node se neeche jaane se pehle z[v] ko dono bachchon me lagao aur z[v] = 0.**`,
    `**Sahi (asli):** **lazy range add / range sum 3000 cases par brute se barabar: 0 mismatch.**`,
    `**Range assign (asli):** **assign + sum bhi 3000 par 0 mismatch; sentinel -1 (value 0 allowed).**`,
    `**Asli time (n = 2,00,000, 2,00,000 ops):** **lazy 81.0 ms.**`,
    `**Naive loop (asli):** **pehle 2000 ops 16.9 ms; to 2 lakh par ~1689 ms (andaza, 100 guna scale, napa nahi).**`,
    `**Push-down na karne par (asli):** **ek namoona jisme query me tag neeche nahi diye: 3000 me se 3000 runs me galat jawab.**`,
    `**Kaun si update ke tag:** **add, assign, chmax; do tag saath ho to unka kram (assign ke baad add) soch ke compose karo.**`,
    `**Time:** **update aur query dono O(log n).**`,
    `**Galtiyan:** (1) **Query ya update me push-down bhoolna.** (2) **Lambai se guna bhoolna (x * len).** (3) **Assign ke sentinel me valid value (0).** (4) **Do tag ka kram galat.** (5) **Update ke baad maa-baap recompute bhoolna.** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: lazy add/sum vs brute 3000 : 0 ; lazy assign/sum vs brute 3000 : 0 ; n=2e5 Q=2e5 lazy 81.0 ms
// naive loop first 2000 ops 16.9 ms -> 2e5 ~ 1689 ms (andaza) ; no push-down variant wrong in 3000/3000 runs
void apply(int v, int l, int r, long long x) { s[v] += x * (r - l + 1); z[v] += x; }
void push(int v, int l, int r) { if (z[v]) { int m = (l + r) / 2; apply(2 * v, l, m, z[v]); apply(2 * v + 1, m + 1, r, z[v]); z[v] = 0; } }`, note:NOTE},
  mistakes:[
    `**Query ya update me push-down bhoolna.** Asli me ek aisa namoona 3000 me se 3000 baar galat nikla.`,
    `**Tag me lambai se guna bhoolna.** Sum badhta x * (r - l + 1).`],
  quiz:[
    {q:`Lazy propagation kyun?`, a:`**Range update par har patta na badlana pade, tag baad me neeche dena.**`},
    {q:`Push-down kab?`, a:`**Kisi node se bachchon me jaane se pehle.**`}],
  recap:`Idea, add+sum, push-down, sahi, assign, asli time, naive, push-down na karna, tag kram, time, galtiyan.`,
  can:[`Lazy segment tree likh sakte ho.`, `Push-down kab zaroori ye bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
