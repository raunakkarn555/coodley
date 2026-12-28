// Stage 4.3 · Chapter c4-3-7 Tries & Advanced Structures · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'segment-tree-range-query-point-update-in-o-log-n', icon:'layers', title:'Segment tree — range query + point update in O(log n)',
  hook:`Array par **baar baar "l se r ka sum/min" aur "ek index badlo"** poochna ho to **segment tree: har node ek range ka jawab rakhta.** Query aur update dono **O(log n)**. Asli me **n = 10 lakh, 1 lakh mixed ops: 10.3 ms; seedha loop wala tareeka ~6,431 ms (shuru ke 2000 ops se andaza)**; sum aur min **2000 random runs par brute se 0 mismatch.**`,
  points:[
    `**Problem:** **a[l..r) ka sum/min/max baar baar, beech me a[i] badalta.** **Seedha loop: query O(n).** **Prefix sum: query O(1) par update O(n).** **Segment tree dono O(log n).**`,
    `**Idea:** **leaf = ek element; parent = bachchon ka jod (ya min).** **Root = poore array ka jawab.** **Array me: t[i] = t[2i] + t[2i+1].**`,
    `**Bottom-up (iterative) layout:** **n elements: t ka size 2n; leaf t[n + i].** **Build: i = n-1 se 1 tak t[i] = t[2i] + t[2i+1].**`,
    `**Point update:** **t[i + n] = v; phir i /= 2 karke upar: t[i] = t[2i] + t[2i+1].** **O(log n).**`,
    `**Range query [l, r):** **l += n, r += n; jab tak l < r: l odd to t[l++] jodo; r odd to t[--r] jodo; dono /2.** **O(log n) nodes.**`,
    `**Sum, min, max, gcd:** **koi bhi associative operation.** **Min ke liye identity INT_MAX.**`,
    `**Asli sahi hai:** **2000 random runs (n 1-20, 40 ops: update ya query, negative values bhi) par sum aur min dono tree ke jawab brute loop se barabar: sum 0, min 0 mismatch.**`,
    `**Asli time (1 lakh mixed ops, aadha update aadha query):** **n = 10,000: 5.2 ms (shuruaati run, warm-up shamil ho sakta).** **n = 1 lakh: 7.1 ms.** **n = 10 lakh: 10.3 ms.**`,
    `**Seedha loop (asli andaza):** **shuru ke 2000 ops chalakar poore 1 lakh ka andaza: n=10,000 ~39 ms; n=1 lakh ~472 ms; n=10 lakh ~6,431 ms.** **Yaani andaza (naapa nahi poore 1 lakh); n barhne par aasmaan ka fark.**`,
    `**Seekh (asli):** **chhote n (10,000) par fark kam (5.2 vs ~39 ms).** **n bada hone par tree kaafi tez.** **Query kam ho to seedha loop bhi chalega.**`,
    `**Memory:** **bottom-up 2n.** **Recursive version 4n rakhta.**`,
    `**Galtiyan:** (1) **Range [l, r] aur [l, r) ka ulajhna.** (2) **Min me identity 0 rakhna.** (3) **Non-commutative operation (jaise string jodna) par bottom-up bina dhyan.** (4) **Size 2n ke bajaye n.** (5) **Update ke baad parents update na karna.** (6) **n power-of-2 na ho to recursive me 4n bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sum / min vs brute 2000 random runs : mismatch 0 / 0
// 1e5 mixed ops : n=1e4 5.2 ms | n=1e5 7.1 ms | n=1e6 10.3 ms ; brute O(n)/query estimate (first 2000 ops scaled): ~39 | ~472 | ~6431 ms

struct Seg {
    int n; vector<long long> t;
    Seg(int n) : n(n), t(2 * n, 0) {}
    void build(const vector<long long>& a) {
        for (int i = 0; i < n; i++) t[n + i] = a[i];
        for (int i = n - 1; i > 0; i--) t[i] = t[2 * i] + t[2 * i + 1];
    }
    void update(int i, long long v) {
        for (t[i += n] = v; i > 1; i >>= 1) t[i >> 1] = t[i] + t[i ^ 1];
    }
    long long query(int l, int r) {            // [l, r)
        long long s = 0;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) s += t[l++];
            if (r & 1) s += t[--r];
        }
        return s;
    }
};`, note:NOTE},
  mistakes:[
    `**Query ko hamesha seedha loop se karna.** n = 10 lakh par seedha loop ka andaza ~6,431 ms (1 lakh ops) aur segment tree me 10.3 ms.`,
    `**Range [l, r) aur [l, r] milana.** Bottom-up code half-open [l, r) leta; ek off-by-one se jawab chupke galat.`],
  quiz:[
    {q:`Segment tree kis problem ke liye?`, a:`**Baar baar range query (sum/min/max) aur point update; dono O(log n).**`},
    {q:`Prefix sum se fark?`, a:`**Prefix sum me query O(1) par update O(n); segment tree me dono O(log n).**`}],
  recap:`Problem, idea, layout, update, query, operations, sahi (asli), asli time, seedha loop andaza, seekh, memory, galtiyan.`,
  can:[`Iterative segment tree se range sum/min aur point update likh sakte ho.`, `Prefix sum aur segment tree me chunav kar sakte ho.`]},

{ i:4, slug:'segment-tree-with-lazy-propagation-range-update-in-o-log-n', icon:'layers', title:'Segment tree with lazy propagation — range update in O(log n)',
  hook:`**Poori range me ek saath +v** karna ho (range update) to har element chhoone se bachne ke liye **lazy tag: "ye kaam baad me bachchon par karna".** Asli me **n = 1 lakh, 1 lakh range ops: lazy tree 43.5 ms; har element par point update karne ka andaza ~13,321 ms (shuru ke 300 ops se)**; **2000 random runs par brute se 0 mismatch.**`,
  points:[
    `**Problem:** **a[l..r] me sab +v, aur a[l..r] ka sum.** **Point-update tree me range update = har element par update: O(n log n).**`,
    `**Lazy idea:** **node ki poori range us update ke andar aaye to sirf us node ka sum badlo (v * len) aur tag z[node] += v rakho; bachchon ko baad me.**`,
    `**Push down:** **kisi node ke bachchon me jaane se pehle uska tag bachchon par lagao (unka sum, tag), phir node ka tag 0.**`,
    `**Update (a, b, v):** **range bahar: return; poori andar: apply; warna push down, dono bachche, phir sum = left + right.**`,
    `**Query (a, b):** **bahar 0; poori andar: s[node]; warna push down, dono bachche ka jod.** **Query me bhi push down zaroori.**`,
    `**Complexity:** **update aur query O(log n).** **Space 4n (recursive).**`,
    `**Asli sahi hai:** **2000 random runs (n 1-20, 40 ops, range add ya range sum, negative bhi) par lazy tree aur brute loop ka jawab barabar: 0 mismatch.**`,
    `**Asli time (n = 1 lakh, 1 lakh ops, aadha range add aadha range sum, random ranges):** **lazy tree 43.5 ms.**`,
    `**Non-lazy tareeka (asli andaza):** **har element par point update: shuru ke 300 ops 40.0 ms; poore 1 lakh ke liye ~13,321 ms (scaled andaza, poora nahi chalaya).** **Lazy ~300x tez.**`,
    `**Sirf sum ke liye zaroori sochna:** **range add + range sum Fenwick ke do-BIT trick se bhi (yahan nahi chalaya).**`,
    `**Tag combine:** **add tag add hote; assign tag alag nikla: assign ke baad purane add ko bhoolna padta.** **Dono saath ho to tag ka order dhyan se.**`,
    `**Galtiyan:** (1) **Query me push down bhoolna (galat sum).** (2) **Sum me v * len ke bajaye v.** (3) **Tag ko bachchon par dene ke baad zero na karna.** (4) **Update ke baad parent ka sum recompute bhoolna.** (5) **int overflow (long long lo).** (6) **Assign aur add tag ko jod dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// range add / range sum vs brute 2000 random runs : mismatch 0
// n=1e5, 1e5 range ops : lazy 43.5 ms ; non-lazy (point update per element) first 300 ops 40.0 ms => ~13,321 ms scaled estimate

struct Lazy {
    int n; vector<long long> s, z;
    Lazy(int n) : n(n), s(4 * n, 0), z(4 * n, 0) {}
    void apply(int o, int l, int r, long long v) { s[o] += v * (r - l + 1); z[o] += v; }
    void push(int o, int l, int r) {
        if (z[o]) { int m = (l + r) / 2; apply(2*o, l, m, z[o]); apply(2*o+1, m+1, r, z[o]); z[o] = 0; }
    }
    void add(int o, int l, int r, int a, int b, long long v) {
        if (b < l || r < a) return;
        if (a <= l && r <= b) { apply(o, l, r, v); return; }
        push(o, l, r); int m = (l + r) / 2;
        add(2*o, l, m, a, b, v); add(2*o+1, m+1, r, a, b, v);
        s[o] = s[2*o] + s[2*o+1];
    }
    long long sum(int o, int l, int r, int a, int b) {
        if (b < l || r < a) return 0;
        if (a <= l && r <= b) return s[o];
        push(o, l, r); int m = (l + r) / 2;
        return sum(2*o, l, m, a, b) + sum(2*o+1, m+1, r, a, b);
    }
};`, note:NOTE},
  mistakes:[
    `**Query me push down na karna.** Upar ke node par rukne wale tags neeche ke nodes tak nahi pahunchte aur sum galat aata.`,
    `**Range add ko element-by-element point update se karna.** Asli andaza n = 1 lakh par ~13,321 ms vs lazy 43.5 ms.`],
  quiz:[
    {q:`Lazy tag kya karta?`, a:`**Poori-andar wali range par sirf us node ka jawab badalta aur "bachchon par baad me" ka tag rakhta.**`},
    {q:`Push down kab?`, a:`**Node ke bachchon me jaane se pehle, update aur query dono me.**`}],
  recap:`Problem, lazy idea, push down, update, query, complexity, sahi (asli), asli time, non-lazy andaza, Fenwick, tag combine, galtiyan.`,
  can:[`Lazy segment tree se range add + range sum likh sakte ho.`, `Push down kab zaroori hai samjha sakte ho.`]},

{ i:5, slug:'fenwick-tree-binary-indexed-tree-bit-prefix-sum-with-point-updates-o-log-n', icon:'sliders', title:'Fenwick tree (Binary Indexed Tree / BIT) — prefix sum with point updates O(log n)',
  hook:`Fenwick tree = **segment tree ka chhota, tez bhai** (sirf prefix sum / aise invertible kaam). Code **10 line se kam**, memory **n**. Asli me **n = 10 lakh, 10 lakh mixed ops: Fenwick 73.0 ms vs segment tree 150.7 ms, memory 8 MB vs 16 MB**; **2000 random runs par brute se 0 mismatch.**`,
  points:[
    `**Kaam:** **point update + prefix sum, dono O(log n).** **Range [l, r) = pre(r) - pre(l).**`,
    `**Trick:** **index i ka jawab ek aise block ka sum rakhta jiski lambai i ka sabse chhota set bit (i & -i).**`,
    `**Update (i, v):** @@for (i++; i <= n; i += i & -i) f[i] += v;@@ **(1-indexed andar).**`,
    `**Prefix sum:** @@for (; i > 0; i -= i & -i) s += f[i];@@ **pre(i) = pehle i elements ka sum.**`,
    `**i & -i kya:** **sabse neeche ka set bit.** **12 (1100) -> 4.** **Isse jump chalta.**`,
    `**Memory aur code:** **sirf n+1 long long.** **Segment tree (bottom-up) 2n.** **Code bahut chhota.**`,
    `**Asli sahi hai:** **2000 random runs (n 1-30, 50 ops, update/range query, negative bhi) par Fenwick ka jawab brute se barabar: 0 mismatch.**`,
    `**Asli time (10 lakh mixed ops):** **n = 1 lakh: Fenwick 28.3 ms, segment tree 75.1 ms.** **n = 10 lakh: 73.0 ms vs 150.7 ms.** **Dono ke total sum barabar (equal=1).**`,
    `**Asli memory:** **n = 10 lakh: Fenwick 8.0 MB, segment tree 16.0 MB.**`,
    `**Seekh:** **Fenwick sum jaise invertible kaam me ~2x tez aur aadhi memory.** **Par min/max range query (invertible nahi) Fenwick se seedha nahi hoti; wahan segment tree.**`,
    `**Build O(n):** **f[i] ko apne parent f[i + (i & -i)] me jodte jao.** **n updates O(n log n).** **(Yahan build alag nahi naapa.)**`,
    `**Galtiyan:** (1) **0-indexed par seedha lagana (i & -i ka loop 0 par atak jaata).** (2) **Range [l, r] aur [l, r) ulajhna.** (3) **Range min/max ke liye Fenwick.** (4) **Update me delta (naya - purana) ki jagah naya value jodna.** (5) **int overflow.** (6) **n+1 size bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs brute 2000 random runs : mismatch 0
// 1e6 mixed ops : n=1e5 Fenwick 28.3 ms | segtree 75.1 ms ; n=1e6 73.0 ms | 150.7 ms ; memory 8.0 MB vs 16.0 MB ; sums equal

struct Fen {
    int n; vector<long long> f;
    Fen(int n) : n(n), f(n + 1, 0) {}
    void add(int i, long long v) { for (i++; i <= n; i += i & -i) f[i] += v; }   // delta jodo
    long long pre(int i) { long long s = 0; for (; i > 0; i -= i & -i) s += f[i]; return s; } // pehle i elements
    long long range(int l, int r) { return pre(r) - pre(l); }                      // [l, r)
};`, note:NOTE},
  mistakes:[
    `**Fenwick me update par naya value jodna.** Wahan delta (naya - purana) jodte hain; warna sum galat bahut bade ho jaate.`,
    `**Range min/max ke liye Fenwick lagana.** Wo invertible nahi (pre(r) - pre(l) nahi chalta); wahan segment tree.`],
  quiz:[
    {q:`i & -i kya deta?`, a:`**i ka sabse neeche wala set bit; upar aur neeche jump isi se.**`},
    {q:`Fenwick segment tree se kab behtar?`, a:`**Prefix/range sum aur point update me: asli me 73.0 vs 150.7 ms aur 8 vs 16 MB; min/max me nahi.**`}],
  recap:`Kaam, trick, update, prefix, i & -i, memory, sahi (asli), asli time, asli memory, seekh, build, galtiyan.`,
  can:[`Fenwick tree ka update aur prefix sum likh sakte ho.`, `Fenwick aur segment tree me sahi chunav kar sakte ho.`]},
];
