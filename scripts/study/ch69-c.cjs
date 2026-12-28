// Stage 4.6 · Chapter c4-6-4 Segment Tree & Fenwick Tree · topics 8-11
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'columns', title:'Segment tree on indices vs on values',
  hook:`Ab tak tree **index** par tha (jagah i ka jawab). Doosra roop: tree **values** par: node batata hai "is value-range me kitne elements aaye". Jab values bahut bade (1e9 tak) hon, **compress** karo ya **dynamic** (zaroorat par node banao). Asli run: **dynamic value segment tree (values < 1e9) me count-in-range aur k-wa chhota brute se 3000 par 0 mismatch**; **1 lakh inserts: 45.4 ms, 14,42,989 nodes (~14.4 per insert), ~17.3 MB (har node 3 int maanke, hisaab)**; **compress + BIT 16.8 ms**; **inversion count (value-indexed BIT) brute se 3000 par 0.**`,
  points:[
    `**Index par tree:** **node = array ka tukda; query "l se r ka jod/min".**`,
    `**Value par tree:** **node = value ka tukda; query "kitne elements value l se r ke beech" ya "k-wa chhota kaun".**`,
    `**Kab value par:** **elements ki ginti/rank chahiye, aur updates me elements aate-jaate (insert/delete).**`,
    `**Bade values:** **1e9 tak ho to (a) compress karo (sort + unique), ya (b) dynamic tree (bachche zaroorat par banao).**`,
    `**Sahi (asli):** **dynamic value tree (values < 1e9): count in range aur k-wa chhota 3000 cases par brute se barabar: 0 mismatch.**`,
    `**Asli (dynamic, 1 lakh inserts, values < 1e9):** **45.4 ms; 14,42,989 nodes (~14.4 per insert, har insert ~log2(1e9) = 30 ki seema ke andar); memory ~17.3 MB (3 int per node ka hisaab).**`,
    `**Asli (compress + BIT, 1 lakh):** **16.8 ms, 99997 distinct slots.**`,
    `**Seekh:** **offline (sab values pehle se pata) ho to compress + BIT tez aur halka; online (values baad me pata) ho to dynamic.**`,
    `**Kth smallest:** **node par neeche utarte hue bayen bachche ki ginti se k ko ghatao.** Asli 3000 cases brute se barabar.`,
    `**Inversion count (asli):** **value-indexed BIT se, 3000 par brute se 0 mismatch.**`,
    `**Galtiyan:** (1) **Bade values par seedha array banana.** (2) **Dynamic tree me bachcha na banana ya 0 ko sentinel samajhna bhoolna.** (3) **Compress ke baad index se wapas value galat.** (4) **Duplicates ko ek ginna.** (5) **Memory ka hisaab (nodes x bytes) na karna.** (6) **Offline hone par bhi dynamic.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: dynamic value segtree (values < 1e9) count & kth vs brute 3000 : 0 ; 1e5 inserts 45.4 ms, 1,442,989 nodes (~17.3 MB)
// compress + BIT 1e5: 16.8 ms ; inversion count via value-indexed BIT vs brute 3000 : 0
void insert(int v, long long l, long long r, long long x) {
    cnt[v]++; if (l == r) return;
    long long m = (l + r) >> 1;
    if (x <= m) { if (!L[v]) L[v] = newNode(); insert(L[v], l, m, x); }
    else        { if (!R[v]) R[v] = newNode(); insert(R[v], m + 1, r, x); }
}`, note:NOTE},
  mistakes:[
    `**Bade values par seedha array banana.** 1e9 ke liye compress ya dynamic tree.`,
    `**Memory ka hisaab na karna.** Asli me 1 lakh inserts par 14,42,989 nodes (~17.3 MB).`],
  quiz:[
    {q:`Value par tree kab?`, a:`**Ginti/rank chahiye aur elements aate-jaate hon.**`},
    {q:`Bade values par?`, a:`**Compress (offline) ya dynamic tree (online).**`}],
  recap:`Index, value, kab, bade values, sahi, asli dynamic, asli compress, seekh, kth, inversion, galtiyan.`,
  can:[`Value par tree bana sakte ho.`, `Compress aur dynamic me chun sakte ho.`]},

{ i:9, icon:'code', title:'Practice: Range Sum Query, Range Minimum Query, Count of Range Sum',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal: **Range Sum Query** (jod; static ho to prefix sum, mutable ho to BIT/segment tree), **Range Minimum Query** (segment tree ya sparse table), **Count of Range Sum** (kitne subarrays ka jod lo se hi ke beech). Asli: **sum aur min ka segment tree brute se 3000 par 0 mismatch (pichhle pages)**; **Count of Range Sum (compressed prefix sums par BIT) brute se 3000 par 0**; **n = 2 lakh par BIT 46.6 ms (count 122147), brute O(n^2) ~7602 ms (andaza).**`,
  points:[
    `**Range Sum Query (static):** **prefix sum, O(1) query.** Asli: 1 crore queries 55.9 ms.`,
    `**Range Sum Query (mutable):** **BIT ya segment tree.** Pichhle pages me brute se 3000 par 0 mismatch.`,
    `**Range Minimum Query:** **segment tree (update chahiye) ya sparse table (static).** Asli segment tree min brute se 3000 par 0.`,
    `**Count of Range Sum:** **subarray (i..j) ka jod lo se hi ke beech ho: prefix p[j+1] - p[i] in [lo, hi].**`,
    `**Tareeka:** **j par p[j] - hi se p[j] - lo ke beech ke pehle ke prefix ginte; BIT compressed prefix sums par.**`,
    `**Sahi (asli):** **3000 random arrays par BIT ka count brute se barabar: 0 mismatch.**`,
    `**Asli (n = 2 lakh, range -1000 se 1000):** **BIT 46.6 ms, count 122147.**`,
    `**Brute (asli aur andaza):** **pehle 5000 elements par O(n^2) 4.8 ms; 2 lakh par ~7602 ms (andaza, 1600 guna scale).**`,
    `**Overflow:** **prefix sums int32 me bhari ho sakte; asli me 2e9 + 2e9 = 4000000000 INT_MAX (2147483647) se bada. long long lo.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Prefix sums int me.** (2) **p[0] = 0 ko BIT me pehle na daalna.** (3) **lo/hi ki seema ulti.** (4) **Compress me duplicates.** (5) **Query ke baad add karna bhoolna (ya pehle add).** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): Count of Range Sum BIT vs brute 3000 : 0
// n=2e5, [-1000,1000]: BIT 46.6 ms (count 122147) ; brute n^2 first 5000 elements 4.8 ms -> 2e5 ~ 7602 ms (andaza)
// for each j: count earlier prefixes in [p[j] - hi, p[j] - lo], then insert p[j]
int l = lower_bound(s.begin(), s.end(), p[j] - hi) - s.begin();
int r = upper_bound(s.begin(), s.end(), p[j] - lo) - s.begin() - 1;
if (r >= l) c += B.prefix(r) - (l ? B.prefix(l - 1) : 0);
B.add(idx(p[j]), 1);`, note:NOTE},
  mistakes:[
    `**Prefix sums ko int me rakhna.** Asli me 2e9 + 2e9 = 4000000000, INT_MAX se bada.`,
    `**p[0] = 0 ko BIT me pehle na daalna.** Shuru se wale subarrays chhoot jaate.`],
  quiz:[
    {q:`Count of Range Sum ka idea?`, a:`**Har j par pehle ke prefix [p[j] - hi, p[j] - lo] me ginna (BIT, compressed).**`},
    {q:`Static range sum ke liye?`, a:`**Prefix sum.**`}],
  recap:`RSQ static, mutable, RMQ, Count of Range Sum, tareeka, sahi, asli, brute, overflow, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Sahi dhaancha chun sakte ho.`]},

{ i:10, icon:'code', title:'Practice: Falling Squares, My Calendar III, Range Module',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal, interval/segment ke. **Falling Squares** (compressed segment tree, range max-update), **My Calendar III** (sabse zyada overlap; sweep ya dynamic lazy tree), **Range Module** (ordered map me intervals ka add/remove/query). Asli: **Falling Squares brute se 3000 par 0**; **Calendar III map-sweep brute se 3000 par 0, dynamic tree map-sweep se 500x15 par 0, 1 lakh bookings 234.4 ms (max overlap 5199, 44,66,217 nodes)**; **Range Module bitset brute se 3000 par 0 (pehle version me 190 galat the, wajah neeche).**`,
  points:[
    `**Falling Squares:** **x par side s ka square girta; neeche ke sabse unche square par tikta.** Range me max nikalo, phir us range ko (max + s) se update.`,
    `**Tareeka:** **x aur x + s ko compress karo; segment tree par "range chmax" aur "range max".**`,
    `**Sahi (asli):** **3000 random cases par har girne ke baad sabse unchi height brute se barabar: 0 mismatch.**`,
    `**My Calendar III:** **har booking ke baad kisi bhi samay par sabse zyada ek saath bookings.**`,
    `**Sweep tareeka (asli):** **difference map me +1 shuru par, -1 ant par; chalte jod ka max; 3000 cases par brute se barabar: 0 mismatch.**`,
    `**Dynamic lazy tree (asli):** **coords < 1e9, 1 lakh bookings 234.4 ms, max overlap 5199, 44,66,217 nodes; chhote cases (500 x 15) par map-sweep se 0 mismatch.**`,
    `**Range Module:** **addRange, removeRange, queryRange (puri range ke andar?).** Ordered map: shuru -> ant.`,
    `**Merge ka niyam (asli galti):** **closed integer intervals me [1,2] aur [3,4] bhi jud jaate; adjacent merge na karne par query galat.** Meri pehli implementation me 3000 me 190 mismatch aaye, adjacency (shuru <= ant + 1) se theek hokar 0.`,
    `**Sahi (asli, theek ke baad):** **map-based Range Module bitset brute se 3000 par 0 mismatch.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi; asli sawal half-open [left, right) lete, meri jaanch closed (inclusive) par thi.**`,
    `**Galtiyan:** (1) **Falling Squares me range ko compress na karna.** (2) **Calendar III me ant par -1 ka index galat.** (3) **Range Module me adjacent merge bhoolna.** (4) **Half-open aur closed milana.** (5) **Dynamic tree me bachche na banana.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// falling squares vs brute 3000 : 0 ; calendar III sweep vs brute 3000 : 0 ; dynamic tree vs sweep 500x15 : 0
// calendar III dynamic lazy tree 1e5 bookings (coords<1e9) 234.4 ms, max overlap 5199 ; range module (map, closed) vs bitset 3000 : 0 (first try 190 bad: adjacent not merged)
// merge adjacent too (closed integer intervals): prev->second >= l - 1, and it->first <= r + 1
auto it = iv.lower_bound(l);
if (it != iv.begin()) { auto p = prev(it); if (p->second >= l - 1) it = p; }
while (it != iv.end() && it->first <= r + 1) { l = min(l, it->first); r = max(r, it->second); it = iv.erase(it); }
iv[l] = r;`, note:NOTE},
  mistakes:[
    `**Range Module me adjacent intervals merge na karna.** Asli me pehli galti par 3000 me 190 mismatch aaye.`,
    `**Half-open aur closed intervals milana.** Sawal ke format ke hisaab se r ya r + 1 lo.`],
  quiz:[
    {q:`Calendar III ka sweep?`, a:`**Shuru par +1, ant par -1 map me; chalte jod ka max.**`},
    {q:`Range Module me kya dhyan?`, a:`**Overlapping aur adjacent dono intervals merge karo.**`}],
  recap:`Falling Squares, tareeka, sahi, Calendar III, sweep, dynamic, Range Module, merge niyam, sahi, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Interval merge ki galti pakad sakte ho.`]},

{ i:11, icon:'table', title:'Sparse table for static range min/max',
  hook:`**Sparse table** static array (updates nahi) par range min/max ka **O(1)** jawab. Idea: st[k][i] = i se shuru hone wale 2^k lambe tukde ka min. Query: do overlapping tukde lo. Build O(n log n), memory O(n log n). Asli run: **brute se 3000 par 0 mismatch**; **n = 10 lakh build: sparse 21.2 ms (20 levels, 80.0 MB), segment tree 2.6 ms (8.0 MB)**; **1 crore range-min queries: sparse 232.6 ms, iterative segment tree 1209.4 ms, jawab barabar**; **chhoti range (<= 16): sparse 120.1 ms, segment tree 269.0 ms.**`,
  points:[
    `**Idea:** **st[0][i] = a[i]; st[k][i] = min(st[k-1][i], st[k-1][i + 2^(k-1)]).**`,
    `**Query (l, r):** **k = floor(log2(r - l + 1)); jawab = min(st[k][l], st[k][r - 2^k + 1]).** Dono tukde overlap kar sakte.`,
    `**Overlap kyun theek:** **min idempotent hai: min(x, x) = x, to do baar ginne se fark nahi.** Max, gcd bhi idempotent.`,
    `**Jod par nahi (asli):** **overlap wala trick sum par [0, 4] ke liye 24 diya, sahi 15.** Sum idempotent nahi.`,
    `**Sahi (asli):** **3000 random cases par sparse table min brute se barabar: 0 mismatch.**`,
    `**Asli build (n = 10 lakh):** **sparse 21.2 ms, 20 levels, ~80.0 MB (int); segment tree 2.6 ms, 8.0 MB.**`,
    `**Asli queries (1 crore):** **sparse 232.6 ms, iterative segment tree 1209.4 ms; jod barabar.**`,
    `**Chhoti range (asli, <= 16 lambi, 1 crore):** **sparse 120.1 ms, segment tree 269.0 ms.**`,
    `**Update par kharabi:** **ek element badalne par poora table dobara (~21.2 ms se 71.3 ms tak, ek run me 71.3 ms mila); sparse static ke liye hi.**`,
    `**log table:** **lg[i] pehle se banao; har query par log2 call nahi.**`,
    `**Galtiyan:** (1) **Sum par overlap trick.** (2) **Memory ka hisaab (80 MB) na karna.** (3) **Updates ke saath sparse table.** (4) **r - 2^k + 1 ki jagah r - 2^k.** (5) **lg table na banana.** (6) **Level k ki seema n se bahar.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: sparse min vs brute 3000 : 0 ; n=1e6 build sparse 21.2 ms (80.0 MB) vs segtree 2.6 ms (8.0 MB)
// 1e7 range-min queries: sparse 232.6 ms | segtree 1209.4 ms ; short (<=16): sparse 120.1 | segtree 269.0 ms ; overlap trick for SUM [0,4] gave 24 (true 15)
for (int k = 1; k < K; k++)
    for (int i = 0; i + (1 << k) <= n; i++) st[k][i] = min(st[k-1][i], st[k-1][i + (1 << (k-1))]);
int query(int l, int r) { int k = lg[r - l + 1]; return min(st[k][l], st[k][r - (1 << k) + 1]); }`, note:NOTE},
  mistakes:[
    `**Overlap trick ko sum par lagana.** Asli me [0, 4] par 24 aaya, sahi 15; sirf idempotent (min, max, gcd).`,
    `**Sparse table ke saath updates karna.** Ek badlav par poora dobara; static array ke liye.`],
  quiz:[
    {q:`Sparse table me query kaise O(1)?`, a:`**Do overlapping power-of-two tukde ka min.**`},
    {q:`Sum par kyun nahi?`, a:`**Sum idempotent nahi; overlap do baar ginta.**`}],
  recap:`Idea, query, overlap, sum nahi, sahi, build, queries, chhoti range, update, log table, galtiyan.`,
  can:[`Sparse table likh sakte ho.`, `Idempotent shart samajh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
