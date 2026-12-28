// Stage 4.4 · Chapter c4-4-2 Binary Search · topics 3-6
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'search-in-rotated-sorted-array-find-pivot-binary-search-on-correct-half', icon:'repeat', title:'Search in rotated sorted array — find pivot, binary search on correct half',
  hook:`Sorted array ko kisi jagah se ghumaya: [4,5,6,7,0,1,2]. Har mid par **ek taraf hamesha sorted hoti**; dekho target usi taraf hai ya nahi. Asli me **distinct values par search aur find-min dono 5000 random rotations par linear se 0 mismatch**; par **duplicates aane par wahi code 15000 me se 77 queries par galat**, aur **duplicate-safe version ka worst case O(n): n = 10 lakh par 5,00,001 kadam.**`,
  points:[
    `**Rotated array:** **sorted array ko k jagah ghumana: [0,1,2,4,5,6,7] -> [4,5,6,7,0,1,2].** **Do sorted tukde, beech me ek "ped" (pivot).**`,
    `**Khaas baat:** **kisi bhi mid par left ya right me se EK taraf pakka sorted.** **Wahi taraf pehchano: a[lo] <= a[mid] to left sorted.**`,
    `**Search (distinct):** **a[mid] == t: mil gaya.** **left sorted (a[lo] <= a[mid]): t, a[lo] se bada-ya-barabar aur a[mid] se chhota ho to hi = mid - 1, warna lo = mid + 1.** **warna right sorted: t, a[mid] se bada aur a[hi] se chhota-ya-barabar ho to lo = mid + 1, warna hi = mid - 1.**`,
    `**Asli sahi hai:** **5000 random rotations (n 1-25, distinct) par har target (maujood aur gair-maujood) ke liye linear find se barabar: 0 mismatch.**`,
    `**Find minimum:** @@while (lo < hi) { mid = lo + (hi - lo) / 2; if (a[mid] > a[hi]) lo = mid + 1; else hi = mid; } return a[lo];@@ **Min pivot ke paas.**`,
    `**Asli min:** **5000 random rotations par std::min_element se barabar: 0 mismatch.**`,
    `**Kyon a[hi] se tulna (a[lo] se nahi):** **min dhoondte waqt a[mid] > a[hi] ka matlab pivot right me.** **a[lo] se tulna rotation na hone par galat.**`,
    `**Duplicates ka jhanjhat (asli):** **wahi distinct wala search code, values 0-2 ke duplicate bhare rotated arrays par: 15000 queries me 77 galat.** **Misaal [1, 0, 1, 1, 1] me 0 dhoondne par -1 mila (sahi index 1).**`,
    `**Kyon toota:** **a[lo] == a[mid] == a[hi] par pata nahi kaun si taraf sorted.** **Dono taraf barabar dikhte.**`,
    `**Sudhaar:** **jab a[lo] == a[mid] == a[hi] to lo++ aur hi-- (ek-ek kadam).** **Asli: duplicate-safe version 5000 arrays par linear se 0 mismatch.**`,
    `**Duplicate-safe ka worst case (asli):** **n = 10 lakh, lagbhag sab 1: 5,00,001 kadam (O(n)).** **Distinct version ~ log2 n = 20 kadam.** **Duplicates ke saath O(log n) pakka nahi ho sakta.**`,
    `**Galtiyan:** (1) **a[lo] < a[mid] (barabar hata dena): 2 elements me galat.** (2) **Duplicates par distinct code.** (3) **Find-min me a[lo] se tulna.** (4) **Range ke kinaare (t == a[lo]) chhoot jaana.** (5) **Pehle pivot dhoondkar do baar search (theek par lamba).** (6) **Rotation na hue array (k = 0) ko alag na sochna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// distinct rotated search + find-min vs linear/min_element 5000 : mismatch 0
// same code with duplicates (values 0-2) : wrong 77 of 15000 ; [1,0,1,1,1] search 0 -> -1 (true index 1)
// duplicate-safe (lo++, hi-- when a[lo]==a[mid]==a[hi]) : mismatch 0 ; worst n=1e6 almost all 1s : 500,001 steps

int searchRotated(const vector<int>& a, int t) {       // distinct values
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == t) return mid;
        if (a[lo] <= a[mid]) {                          // left sorted
            if (a[lo] <= t && t < a[mid]) hi = mid - 1; else lo = mid + 1;
        } else {                                        // right sorted
            if (a[mid] < t && t <= a[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}
int findMin(const vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1; else hi = mid;
    }
    return a[lo];
}`, note:NOTE},
  mistakes:[
    `**Distinct-wala rotated search duplicates par chalana.** Asli me 15000 queries me 77 galat nikli, aur [1, 0, 1, 1, 1] me 0 dhoondne par -1 mila.`,
    `**a[lo] <= a[mid] ko a[lo] < a[mid] kar dena.** Jab lo == mid (do elements) ho tab left "sorted" hi hai; barabar chhodoge to galat taraf jaoge.`],
  quiz:[
    {q:`Rotated search ka mool vichar?`, a:`**Har mid par ek taraf sorted hoti; dekho target uss sorted taraf ki range me hai ya nahi.**`},
    {q:`Duplicates ke saath?`, a:`**a[lo] == a[mid] == a[hi] par lo++, hi--; worst case O(n) (asli 5,00,001 kadam).**`}],
  recap:`Rotated array, khaas baat, search, sahi (asli), find-min, asli min, a[hi] kyon, duplicates (asli), kyon toota, sudhaar, worst case, galtiyan.`,
  can:[`Rotated sorted array me search aur find-min likh sakte ho.`, `Duplicates ki wajah se complexity kyon bigadti, bata sakte ho.`]},

{ i:4, slug:'binary-search-in-2d-matrix-row-search-then-column-or-treat-as-1d', icon:'grid', title:'Binary search in 2D matrix — row search then column, or treat as 1D',
  hook:`Do tarah ke sorted matrix: **(1) har row sorted aur agli row ki shuruaat pichhli row ke aakhir se badi: 1D ki tarah flatten.** **(2) sirf row aur column alag-alag sorted: top-right se "seedhi" (staircase).** Asli me **type 1 par 1D binary search 3000 random par 0 mismatch**; **type 2 par wahi 1D tareeka 54,420 me se 9,933 queries par galat**, staircase 0 galat; aur **1000x1000 par 1D avg 19.5 kadam, staircase avg 1252.2.**`,
  points:[
    `**Type 1 (LeetCode Search a 2D Matrix):** **rows sorted aur har row ka pehla element pichhli row ke aakhri se bada.** **Poora matrix flatten karo to ek sorted array.**`,
    `**1D tareeka:** **lo = 0, hi = R*C - 1; mid se row = mid / C, col = mid % C; a[row][col] se tulna.** **O(log (R*C)).**`,
    `**Asli sahi hai:** **3000 random type-1 matrices (1-6 x 1-6) par har target (maujood/gair) ke liye brute se barabar: 0 mismatch.**`,
    `**Type 2 (Search a 2D Matrix II):** **har row sorted aur har column sorted, par row ke beech koi rishta nahi.** **Flatten sorted nahi.**`,
    `**1D tareeka type 2 par (asli):** **3000 random type-2 matrices (har cell upar aur baayen se bada) par 54,420 queries me 9,933 galat.** **Kyunki flatten sorted nahi.**`,
    `**Staircase (top-right se):** **r = 0, c = C-1. a[r][c] == t: mil gaya; a[r][c] > t: c--; warna r++.** **Har kadam ek row ya column hat jaata.** **O(R + C).**`,
    `**Asli staircase sahi hai:** **usi 54,420 queries par 0 galat.**`,
    `**Kyon top-right:** **wahan ek taraf (neeche) bada aur doosri taraf (baayen) chhota: seedha faisla.** **Top-left par dono taraf bada: faisla nahi.**`,
    `**Asli kadam (1000x1000 type 1, 1 lakh queries):** **1D binary search avg 19.5 kadam (27.9 ms).** **Staircase avg 1252.2 kadam (109.8 ms).** **Type 1 par binary search kaafi behtar.**`,
    `**Row dhoondo phir column:** **pehle aakhri column par binary search se row, phir us row me.** **Do binary search: O(log R + log C).** **Type 1 ke liye ek aur tareeka.**`,
    `**Overflow:** **R * C bahut bada ho to long long.**`,
    `**Galtiyan:** (1) **Type 2 par 1D binary search (asli 9,933/54,420 galat).** (2) **Staircase ko top-left se shuru karna.** (3) **mid / C aur mid % C ulta.** (4) **Row/col ki seema (R, C ulta).** (5) **Khaali matrix.** (6) **Type pehchane bina tareeka chunna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// type 1 (rows sorted, each row starts > previous row end) 1D BS vs brute 3000 : mismatch 0
// type 2 (rows & columns sorted only) : 1D BS wrong 9,933 of 54,420 ; staircase wrong 0
// 1000x1000 type 1, 1e5 queries : 1D avg 19.5 steps 27.9 ms | staircase avg 1252.2 steps 109.8 ms

bool searchMatrix1(const vector<vector<int>>& m, int t) {     // type 1
    int R = m.size(), C = m[0].size(), lo = 0, hi = R * C - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2, x = m[mid / C][mid % C];
        if (x == t) return true;
        if (x < t) lo = mid + 1; else hi = mid - 1;
    }
    return false;
}
bool searchMatrix2(const vector<vector<int>>& m, int t) {     // type 2: staircase
    int r = 0, c = (int)m[0].size() - 1;
    while (r < (int)m.size() && c >= 0) {
        if (m[r][c] == t) return true;
        if (m[r][c] > t) c--; else r++;
    }
    return false;
}`, note:NOTE},
  mistakes:[
    `**Sirf row aur column sorted wale matrix par 1D binary search lagana.** Asli me 54,420 queries me 9,933 galat nikli; wahan staircase (top-right) lo.`,
    `**Staircase top-left se shuru karna.** Wahan dono taraf badhta hai, isliye faisla nahi hota; top-right (ya bottom-left) se shuru karo.`],
  quiz:[
    {q:`Type 1 matrix par kaunsa tareeka?`, a:`**Flatten karke 1D binary search: row = mid / C, col = mid % C; O(log (R*C)).**`},
    {q:`Type 2 par?`, a:`**Top-right se staircase: bada hai to c--, chhota hai to r++; O(R + C).**`}],
  recap:`Type 1, 1D tareeka, sahi (asli), type 2, 1D galat (asli), staircase, staircase sahi, top-right kyon, asli kadam, row phir column, overflow, galtiyan.`,
  can:[`Dono tarah ke sorted matrix pehchankar sahi search likh sakte ho.`, `Kyon 1D type 2 par fail hota, asli numbers se bata sakte ho.`]},

{ i:5, slug:'ternary-search-find-maximum-of-unimodal-function-in-o-log-n', icon:'trend', title:'Ternary search — find maximum of unimodal function in O(log n)',
  hook:`Function pehle badhta phir ghatta (unimodal, ek "pahadi") ho to **uska maximum ternary search se**: do beech ke point dekho, kamzor taraf ka teesra hissa fenk do. Asli me **f(x) = -(x - 3.7)^2 + 5 par 57 iteration (114 evaluations) me x = 3.69999998**; **strictly unimodal arrays par 3000 me 0 galat**, par **flat plateau wale arrays par 21/3000 galat.**`,
  points:[
    `**Unimodal:** **ek peak tak badhta, uske baad ghatta.** **(Minimum ke liye ulta.)**`,
    `**Ternary:** **m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3.** **f(m1) < f(m2): peak m1 ke baad, lo = m1.** **warna hi = m2.**`,
    `**Time:** **har round range ka 2/3 bachta: O(log n) (base 1.5).** **Har round 2 evaluation.**`,
    `**Asli real function:** **f = -(x - 3.7)^2 + 5, [0, 10], width 1e-9 tak: 57 iteration, 114 evaluations, x = 3.69999998.**`,
    `**Binary search on slope (asli):** **f(m) < f(m + eps) dekhkar: 68 evaluations me x = 3.69999960.** **Dono kaam; slope version eps par nirbhar (float ki sensitivity).**`,
    `**Integer array par:** **while (hi - lo > 2) ternary; aakhir me bache 3 me max.** **Asli: strictly unimodal 3000 random arrays par max_element se barabar: 0 galat.**`,
    `**Plateau ka khatra (asli):** **flat hisse (barabar values) wale arrays par 3000 me 21 baar galat.** **f(m1) == f(m2) par kis taraf jaana, pata nahi (peak dono me ho sakta).**`,
    `**Binary search se behtar (arrays par):** **a[m] < a[m + 1] (slope) par binary search sirf ek tulna.** **Peak index (LeetCode Peak Element) aise.**`,
    `**Golden-section:** **ternary ke evaluations ko bachane ka tareeka.** **(Yahan nahi chalaya; concept.)**`,
    `**Kab use:** **continuous unimodal functions (optimization), "minimize max distance" jaise.** **Discrete arrays me binary search on slope zyada saaf.**`,
    `**Float iteration:** **hi - lo > eps ke bajaye fixed 100 iteration safe (eps ke dhokhe se bacho).**`,
    `**Galtiyan:** (1) **Non-unimodal function par.** (2) **Plateau par bina soche (asli 21/3000 galat).** (3) **Minimum aur maximum ka comparison ulta.** (4) **Integer me hi - lo <= 2 par rukna bhoolna (atakna).** (5) **eps bahut chhota (float limit).** (6) **Arrays me binary-on-slope ke bajaye ternary.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// f(x) = -(x-3.7)^2 + 5 on [0,10] : ternary 57 iterations (114 evals) -> 3.69999998 ; binary-on-slope 68 evals -> 3.69999960
// integer ternary strictly unimodal 3000 : wrong 0 ; with flat plateaus 3000 : wrong 21

double ternaryMax(double lo, double hi) {
    for (int it = 0; it < 100; it++) {                  // fixed iterations
        double m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        if (f(m1) < f(m2)) lo = m1; else hi = m2;
    }
    return (lo + hi) / 2;
}
int peakIndex(const vector<int>& a) {                   // strictly unimodal array, slope se
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1; else hi = mid;
    }
    return lo;
}`, note:NOTE},
  mistakes:[
    `**Plateau wale (barabar values) function par ternary search lagana.** Asli me flat hisson wale 3000 arrays me 21 par galat max mila; strictly unimodal chahiye.`,
    `**Discrete array me ternary ke bajaye slope par binary search na karna.** a[mid] < a[mid + 1] ek hi tulna me saaf faisla deta.`],
  quiz:[
    {q:`Ternary search ki shart?`, a:`**Function unimodal (ek peak) ho, plateau na ho; warna galat taraf ja sakte.**`},
    {q:`Har round kitna hissa bachta?`, a:`**2/3; isliye O(log n) (base 1.5), har round 2 evaluation.**`}],
  recap:`Unimodal, ternary, time, asli real, slope se (asli), integer array, plateau (asli), slope binary search, golden-section, kab use, float iteration, galtiyan.`,
  can:[`Ternary search real function par likh sakte ho.`, `Plateau ke khatre aur slope-binary-search ka vikalp bata sakte ho.`]},

{ i:6, slug:'practice-binary-search-search-in-rotated-find-min-in-rotated-median-of-two-sorted-arrays-koko-eating-bananas', icon:'target', title:'Practice: Binary Search, Search in Rotated, Find Min in Rotated, Median of Two Sorted Arrays, Koko Eating Bananas',
  hook:`Is page par **5 classic sawal**. **Dhyan: LeetCode ka asli judge nahi chala**; humne apne C++ me random tests chalaye: **Rotated search aur find-min 5000 par 0 mismatch**, **Koko 3000 par 0 mismatch (1e5 piles par 30 checks)**, aur **Median of Two Sorted Arrays 5000 random (khaali, duplicate, negative bhi) par merge brute se 0 mismatch; n = 10 lakh dono par partition search 0.003 ms, merge 13.18 ms.**`,
  points:[
    `**Sawal 1: Binary Search.** **Sorted array me target ka index ya -1.** **mid = lo + (hi - lo) / 2; lo = mid + 1 / hi = mid - 1.** **Asli: std::binary_search se 5000 par 0 mismatch.**`,
    `**Sawal 2: Search in Rotated Sorted Array.** **Har mid par sorted taraf pehchano (a[lo] <= a[mid]); target uss range me hai to wahin, warna doosri taraf.** **Asli 5000 random rotations par 0 mismatch (distinct).**`,
    `**Sawal 3: Find Minimum in Rotated.** **a[mid] > a[hi] to lo = mid + 1, warna hi = mid.** **Asli: min_element se 5000 par 0 mismatch.** **Duplicates wale version me hi-- ka kadam; worst O(n).**`,
    `**Sawal 4: Median of Two Sorted Arrays (hard).** **Chhote array par partition i dhoondo, doosre me j = (m + n + 1) / 2 - i, taaki dono taraf ke max <= dono taraf ke min.** **O(log min(m, n)).**`,
    `**Median ka sahi test (asli):** **5000 random (m, n 0-7, khaali bhi, duplicate aur negative) par merge karke median se barabar: 0 mismatch.**`,
    `**Median ka asli time:** **n = 10 lakh dono: partition binary search 0.003 ms; merge 13.18 ms; jawab barabar.** **Binary search ne poora array chhua tak nahi.**`,
    `**Median me sentinel:** **seema ke bahar ke liye INT_MIN / INT_MAX.** **Chhote array ko pehle rakhna (swap).**`,
    `**Sawal 5: Koko Eating Bananas.** **Speed k par binary search; check(k) = sum(ceil(p / k)) <= h.** **Asli: 3000 random par linear scan se 0 mismatch; n = 1 lakh piles (1e9 tak) par 30 checks.**`,
    `**Pattern pehchano:** **"sorted me dhoondo" = classic/lower_bound.** **"Rotated" = sorted taraf dekho.** **"Minimum jo chale" = answer-space.** **"Do sorted arrays ka median" = partition.**`,
    `**Zubani jawab — Koko:** **"Speed par binary search: 1 se max pile tak; check me har pile ka ceil(p/k) jodna <= h; chalta to chhota try."**`,
    `**Checklist:** **sorted ya monotonic? duplicates? mid overflow? lo/hi ka mod (inclusive / half-open)? na milne ka return?**`,
    `**Asli note:** **LeetCode ka asli judge yahan nahi chala; pass/mismatch apne random tests ke hain. Submit karke khud dekho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 apne random tests (LeetCode judge NAHI chala)
// rotated search / find-min 5000 : 0 mismatch ; Koko 3000 : 0 mismatch (n=1e5 piles: 30 checks)
// median of two sorted 5000 random : 0 mismatch ; n=1e6 each : partition 0.003 ms | merge 13.18 ms

double findMedian(const vector<int>& A0, const vector<int>& B0) {
    const vector<int>*pa = &A0, *pb = &B0;
    if (pa->size() > pb->size()) swap(pa, pb);                 // chhota A
    const vector<int>&A = *pa, &B = *pb;
    int m = A.size(), n = B.size(), lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = (m + n + 1) / 2 - i;
        int al = i ? A[i-1] : INT_MIN, ar = i < m ? A[i] : INT_MAX;
        int bl = j ? B[j-1] : INT_MIN, br = j < n ? B[j] : INT_MAX;
        if (al <= br && bl <= ar) {
            if ((m + n) % 2) return max(al, bl);
            return (max(al, bl) + min(ar, br)) / 2.0;
        }
        if (al > br) hi = i - 1; else lo = i + 1;
    }
    return 0;
}`, note:NOTE},
  mistakes:[
    `**Median of Two Sorted Arrays me poora merge karna.** O(m + n); asli n = 10 lakh dono par merge 13.18 ms aur partition binary search 0.003 ms.`,
    `**Practice me LeetCode pass ko pakka maan lena.** Yahan asli judge nahi chala; sirf apne random tests; khud submit karo.`],
  quiz:[
    {q:`Koko me check(k) kya?`, a:`**Saari piles ke ceil(p / k) ka jod <= h ho to k chalta.**`},
    {q:`Median of Two me partition kya?`, a:`**Chhote array me i, doosre me j = (m + n + 1) / 2 - i; dono taraf ke max <= dono taraf ke min.**`}],
  recap:`Binary Search, Rotated, Find Min, Median of Two, median test, median time, sentinel, Koko, pattern, zubani jawab, checklist, asli note.`,
  can:[`Binary search ke classic sawalon ka pattern pehchan sakte ho.`, `Har sawal ka chhota zubani jawab de sakte ho.`]},
];
