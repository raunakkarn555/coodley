// Stage 4.4 · Chapter c4-4-1 Sorting Algorithms · topics 6-8
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) aur Python 3.13 par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'heap-sort-in-place-o-n-log-n-not-stable-build-max-heap-then-extract', icon:'layers', title:'Heap sort — in-place O(n log n) — not stable — build max-heap then extract',
  hook:`Heap sort = **array ko max-heap banao, phir root (sabse bada) ko aakhir me swap karte jao.** **O(n log n) hamesha, extra memory O(1)**, par **unstable**. Asli me **n = 10 lakh: apna heap sort 135.5 ms vs std::sort 73.3 ms**; **std::make_heap + sort_heap 168.5 ms**; aur **20 items (3 keys) par 9 jodi apne original kram se ulti.**`,
  points:[
    `**Steps:** **(1) heapify: array ko max-heap banao (O(n)).** **(2) i = n-1 se 1: a[0] (max) ko a[i] se swap, heap size ghatao, a[0] ko sift-down.**`,
    `**In-place:** **sorted hissa array ke peeche badhta, heap aage ghatta.** **Extra array nahi (merge sort jaisa O(n) nahi).**`,
    `**Time:** **O(n log n) best, avg, worst (heap ka kaam input se nahi badalta).** **Quick sort ke O(n²) worst se bachav.**`,
    `**Asli tulna ginti (random, n = 10 lakh):** **3,67,93,994 tulna (2 n log2 n = 3,98,63,137).** **Merge sort ka ~1.87 crore tha; heap sort ~2x tulna karta.**`,
    `**Asli time (n = 10 lakh random):** **apna heap sort 135.5 ms; std::sort 73.3 ms; std::make_heap + sort_heap 168.5 ms.** **Teeno ka output barabar.** **Heap sort practical me std::sort se dheema (cache-unfriendly jumps, 2x tulna).**`,
    `**Unstable (asli):** **20 items (3 alag keys) par make_heap + sort_heap ke baad 9 jodi jo barabar key par original kram se ulti.** **Stable chahiye to merge sort / stable_sort.**`,
    `**Sahi hai (asli):** **apna heap sort 3000 random arrays (duplicate/negative) par std::sort se barabar: 0 mismatch.**`,
    `**Kab use:** **O(1) extra memory + worst-case O(n log n) dono chahiye (embedded/real-time).** **Introsort me quick sort ka fallback.** **(Introsort std::sort me, library version par nirbhar; verify karo.)**`,
    `**Heap sort vs quick/merge:** **quick: average tez, worst O(n²). merge: stable, O(n) memory. heap: worst-safe, in-place, par dheema aur unstable.**`,
    `**Max-heap kyon:** **sabse bada aakhir me jaata; min-heap se descending banta.**`,
    `**Partial sort / top K:** **heap poora sort kiye bina sabse bade K deta (pichhle chapter ka Top K).**`,
    `**Galtiyan:** (1) **Heapify ke baad size ghatana bhoolna (sorted hissa heap me ghus jaata).** (2) **Sift-down ki boundary heap size se, n se nahi.** (3) **Stable maan lena.** (4) **Min-heap se ascending banane ki koshish (descending aata).** (5) **Sochna ki heap sort practical me sabse tez.** (6) **Heapify ko O(n log n) se karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1e6 random : my heap sort 135.5 ms (36,793,994 compares; 2 n log2 n = 39,863,137) | std::sort 73.3 | make_heap+sort_heap 168.5 ; equal
// stability test 20 items 3 keys : 9 out-of-order equal pairs

void siftDown(vector<int>& a, int i, int n) {
    while (true) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < n && a[l] > a[m]) m = l;
        if (r < n && a[r] > a[m]) m = r;
        if (m == i) break;
        swap(a[i], a[m]); i = m;
    }
}
void heapSort(vector<int>& a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);      // max-heap, O(n)
    for (int e = n - 1; e > 0; e--) { swap(a[0], a[e]); siftDown(a, 0, e); }  // max ko peeche
}`, note:NOTE},
  mistakes:[
    `**Heap sort ko stable maan lena.** Asli test me 20 items par 9 barabar-key jodi apne original kram se ulti nikli.`,
    `**Sochna ki heap sort practical me sabse tez hai.** Asli n = 10 lakh par apna 135.5 ms aur std::make_heap + sort_heap 168.5 ms, jabki std::sort 73.3 ms.`],
  quiz:[
    {q:`Heap sort ke do fayde?`, a:`**Worst case bhi O(n log n) aur extra memory O(1) (in-place).**`},
    {q:`Kyon unstable?`, a:`**Root ko aakhir se swap aur sift-down barabar elements ka kram tod dete.**`}],
  recap:`Steps, in-place, time, asli ginti, asli time, unstable (asli), sahi, kab use, heap vs quick/merge, max-heap, partial sort, galtiyan.`,
  can:[`Heap sort (heapify + extract) likh sakte ho.`, `Uske fayde aur kamiyaan asli numbers se bata sakte ho.`]},

{ i:7, slug:'timsort-python-java-default-hybrid-merge-insertion-o-n-log-n-worst-stable', icon:'clock', title:'TimSort — Python/Java default — hybrid merge+insertion — O(n log n) worst stable',
  hook:`TimSort = **data me pehle se maujood sorted "runs" dhoondta, unhe merge karta (chhote runs ko insertion sort se badhakar).** **Worst O(n log n), stable, aur sorted/lagbhag-sorted par lagbhag O(n).** Asli (Python 3.13 ka sorted, n = 1 lakh): **random 15,31,969 tulna; already sorted aur reversed dono sirf 99,999 tulna; 100 sorted runs 7,71,873; sorted + 100 swaps 1,12,323.**`,
  points:[
    `**Idea:** **real data aksar partially sorted hota.** **Pehle natural runs (badhta ya ghatta hua hissa) dhoondo; chhote run ko insertion sort se minrun tak badhao; runs ko merge karo (stack ke niyam se).**`,
    `**Kaun use karta:** **Python ka sorted/list.sort, Java ke objects ka Arrays.sort / Collections.sort (version par nirbhar; verify karo).** **C++ std::sort Timsort nahi (introsort-type; std::stable_sort merge-type).**`,
    `**Asli (Python 3.13, n = 1,00,000, tulna ginti ek counting-wale __lt__ se):** **random: 15,31,969 (n log2 n = 16,60,964).**`,
    `**Already sorted:** **99,999 tulna (= n - 1).** **Ek hi run mila, bas jaanch.**`,
    `**Reversed:** **99,999 tulna.** **Ghatta hua run mila to ulta kar diya.**`,
    `**100 sorted runs jode hue:** **7,71,873 tulna (random ka aadha).**`,
    `**Sorted + 100 random swaps:** **1,12,323 tulna, random se ~14x kam.**`,
    `**Sirf 5 alag values:** **5,98,856 tulna.**`,
    `**Time (Python float list, n = 1 lakh):** **random 16.33 ms; already sorted 1.96 ms; reversed 2.02; 100 runs 8.61; sorted + 100 swaps 2.34; 5 values 5.44 ms.** **(Single run ke numbers, ek machine; alag chalane par badlenge.)**`,
    `**Stable (asli):** **Python me [(2,a),(1,x),(2,b),(1,y)] ko key se sort karne par (1,x),(1,y),(2,a),(2,b): barabar key ka kram bacha.**`,
    `**Galloping:** **merge me ek taraf lagataar jeete to binary-search jaisa chhalaang.** **(Detail yahan nahi chalayi; Timsort docs me; verify karo.)**`,
    `**Kyon merge + insertion:** **insertion chhote hisse par tez (pichhla page), merge bade par O(n log n) stable.**`,
    `**Galtiyan:** (1) **Maan lena ki C++ std::sort bhi Timsort.** (2) **Python me key ke bina bhari tulna.** (3) **Sochna ki random par bhi O(n).** (4) **Java ke primitives par bhi Timsort (primitive me alag dual-pivot quick; verify).** (5) **Comparator me inconsistent kram (Java "Comparison method violates its general contract").** (6) **Stable ke bharose par galat key.**`
  ],
  code:{demo:false, src:`# Asli Python 3.13 (n = 100000, __lt__ me gina hua comparisons)
# random 1,531,969 | already sorted 99,999 | reversed 99,999 | 100 sorted runs 771,873 | sorted + 100 swaps 112,323 | 5 distinct 598,856
# time (float list): random 16.33 ms | sorted 1.96 | reversed 2.02 | runs 8.61 | nearly 2.34 | 5 values 5.44
# stable: sorted([(2,'a'),(1,'x'),(2,'b'),(1,'y')], key=lambda t: t[0]) -> [(1,'x'),(1,'y'),(2,'a'),(2,'b')]

class C:
    cnt = 0
    def __init__(self, v): self.v = v
    def __lt__(self, o):
        C.cnt += 1
        return self.v < o.v
sorted([C(x) for x in data])       # C.cnt = tulna ki ginti`, note:NOTE},
  mistakes:[
    `**Sochna ki C++ std::sort aur Python sorted ek hi algorithm hain.** Python ka sorted Timsort hai (sorted par 99,999 tulna); C++ std::sort introsort-type hai aur stable bhi nahi.`,
    `**Timsort ko random par bhi O(n) maan lena.** Asli random 1 lakh par 15,31,969 tulna (~ n log n); fayda partially-sorted data par.`],
  quiz:[
    {q:`Timsort ka asli fayda?`, a:`**Pehle se sorted runs dhoondkar sorted/lagbhag-sorted data par O(n) ke aas-paas; worst O(n log n), stable.** Asli sorted 1 lakh par 99,999 tulna.`},
    {q:`Timsort kin do ka hybrid?`, a:`**Merge sort aur insertion sort (chhote runs par).**`}],
  recap:`Idea, kaun use karta, asli random, sorted, reversed, runs, nearly sorted, 5 values, time, stable, galloping, merge+insertion kyon, galtiyan.`,
  can:[`Timsort ke runs wale idea ko samjha sakte ho.`, `Asli tulna ginti se uska fayda dikha sakte ho.`]},

{ i:8, slug:'quickselect-find-kth-smallest-in-o-n-average-partition-based', icon:'target', title:'QuickSelect — find kth smallest in O(n) average — partition-based',
  hook:`Kth chhota nikalne ke liye **poora sort zaroori nahi.** Quick sort ki tarah partition karo, par **sirf us taraf jao jahan k hai.** Average **O(n)**. Asli me **median n = 10 lakh: quickselect (random pivot) 9.8 ms, nth_element 8.1 ms, poora sort 70.7 ms**; **average tulna ~3.46 n**; aur **sorted input par pehla pivot: 19,99,90,000 tulna.**`,
  points:[
    `**Idea:** **partition ke baad pivot ki jagah m final. k == m: mil gaya. k < m: left me; k > m: right me.** **Sirf ek taraf.**`,
    `**Time:** **average O(n) (n + n/2 + n/4 + ... = 2n jaisa), worst O(n²).**`,
    `**Asli sahi hai:** **quickselect aur std::nth_element dono 3000 random arrays (duplicate bhi) par sorted[k] se barabar: 0 mismatch.**`,
    `**Asli time (median, n = 10 lakh):** **quickselect 9.8 ms (37,89,239 tulna = 3.79 n); nth_element 8.1 ms; poora sort 70.7 ms.** **Teeno ka jawab barabar.** **~7x tez.**`,
    `**Asli average (200 runs, n = 1 lakh, median):** **3.46 n tulna.**`,
    `**Worst case (asli):** **pehla element pivot, sorted input n = 20,000, k = aakhri: 19,99,90,000 tulna (n²/2 = 20,00,00,000).** **Random pivot isse bachata.**`,
    `**Random pivot kyon:** **quick sort jaisa.** **Median-of-medians se worst O(n) (yahan nahi chalaya; complex, aam me kam).**`,
    `**Kth largest:** **k' = n - k (0-indexed).** **Ya ulta comparison.**`,
    `**Top K se tulna:** **size-K heap: O(n log k), stream par; quickselect: O(n) average, poora array memory me chahiye.** **Pichhle chapter me asli: k = 1 lakh par heap 44.4 ms, nth_element 9.2 ms.**`,
    `**Input badalta:** **quickselect array ko shuffle/partition karta (andar badlav).** **Original chahiye to copy.**`,
    `**std::nth_element:** **C++ me tayyar (introselect-type, version par nirbhar; verify).** **Asli me quickselect ke barabar.**`,
    `**Galtiyan:** (1) **k ko 0 vs 1-indexed ulajhna.** (2) **Dono taraf recursion (sort ban jaata).** (3) **Sorted par pehla pivot.** (4) **Duplicate par 2-way partition (3-way lo).** (5) **Poora sort karke k-th nikalna jab O(n) chahiye.** (6) **Input ko badalne ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs sorted[k] 3000 random : mismatch 0 (quickselect aur nth_element)
// median n=1e6 : quickselect 9.8 ms (3,789,239 compares = 3.79 n) | nth_element 8.1 ms | full sort 70.7 ms
// average compares/n (n=1e5, 200 runs) = 3.46 ; first pivot + sorted n=20000, k=last : 199,990,000 compares

int quickselect(vector<int> a, int k) {                       // k: 0-indexed, a ki copy par kaam
    int l = 0, r = a.size() - 1;
    while (true) {
        if (l == r) return a[l];
        int p = l + rand() % (r - l + 1);
        swap(a[p], a[r]); int x = a[r], i = l;
        for (int j = l; j < r; j++) if (a[j] < x) swap(a[i++], a[j]);
        swap(a[i], a[r]);                                      // pivot apni jagah i par
        if (k == i) return a[i];
        if (k < i) r = i - 1; else l = i + 1;                  // sirf ek taraf
    }
}`, note:NOTE},
  mistakes:[
    `**Kth chhota nikalne ke liye poora sort karna.** Asli median n = 10 lakh par sort 70.7 ms aur quickselect 9.8 ms.`,
    `**Sorted input par pehla element pivot lena.** Asli me n = 20,000 par 19,99,90,000 tulna aaye; random pivot lo.`],
  quiz:[
    {q:`QuickSelect quick sort se kaise alag?`, a:`**Partition ke baad sirf us taraf jaata jahan k hai; isliye average O(n).**`},
    {q:`Worst case kab?`, a:`**Bure pivot (sorted par pehla) par O(n²); random pivot se bachav.**`}],
  recap:`Idea, time, sahi (asli), asli time, average, worst (asli), random pivot, kth largest, Top K tulna, input badalta, nth_element, galtiyan.`,
  can:[`QuickSelect likh sakte ho aur uska average O(n) samjha sakte ho.`, `Top K, quickselect aur sort me chunav asli numbers se kar sakte ho.`]},
];
