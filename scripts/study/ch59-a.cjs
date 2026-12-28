// Stage 4.4 · Chapter c4-4-2 Binary Search · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'classic-binary-search-lo-0-hi-n-1-mid-lo-hi-lo-2-search-target-t', icon:'search', title:'Classic binary search — lo=0, hi=n-1, mid=lo+(hi-lo)/2, search target t',
  hook:`Sorted array me target dhoondna: **beech dekho, aadha hissa fenk do.** Jaise **dictionary me beech se kholkar left ya right.** **O(log n).** Asli me **n = 10 crore par sirf 27 kadam tak (floor(log2 n) + 1)**; **(lo + hi) / 2 par 1.5e9 aur 2e9 ka mid -397483648 aaya (overflow)**; aur **n = 1 crore, 10 lakh queries: binary search 374.4 ms, seedha loop ka andaza ~13 lakh ms (22 minute).**`,
  points:[
    `**Shart:** **array SORTED ho.** **Bina sorted ke binary search ka koi matlab nahi.**`,
    `**Loop:** [[lo = 0, hi = n - 1; while (lo <= hi) { mid = lo + (hi - lo) / 2; ... }]] **a[mid] == t: mil gaya. a[mid] < t: lo = mid + 1. warna hi = mid - 1.**`,
    `**mid overflow (asli):** **(lo + hi) / 2 me lo = 1.5e9, hi = 2e9 par -397,483,648 aaya (int overflow).** **lo + (hi - lo) / 2 par sahi 1,750,000,000.** **Hamesha doosra likho.**`,
    `**Kadam ki ginti (asli, random target):** **n = 1000: avg 9.49, max 10 (floor(log2 n) + 1 = 10).** **n = 10 lakh: avg 19.46, max 20.** **n = 10 crore: avg 26.35, max 27.** **Yaani max = floor(log2 n) + 1.**`,
    `**Sahi hai (asli):** **5000 random sorted distinct arrays par apna binary search std::binary_search/lower_bound se barabar: 0 mismatch.**`,
    `**Galat update (asli):** **lo = mid (mid + 1 ke bajaye) par [1, 3, 5, 7] me target 7 dhoondte hue 20 iteration ke baad bhi atka (lo = 2, hi = 3): infinite loop.** **lo = mid + 1 aur hi = mid - 1 hi likho (ya half-open style).**`,
    `**Loop shart:** **lo <= hi (dono seema inclusive).** **lo < hi wala style tab jab hi = mid hota (agle pages).** **Ek style chuno aur uspar tike raho.**`,
    `**Time (asli, n = 1 crore sorted, 10 lakh queries):** **apna 374.4 ms; std::lower_bound 399.5 ms; seedha loop (std::find) shuru ke 200 queries 271.1 ms => 10 lakh ke liye ~13,55,545 ms (andaza, poora nahi chalaya).**`,
    `**Kyon itna fark:** **seedha loop O(n) per query; binary search ~log2(1 crore) = 24 kadam.**`,
    `**Return:** **index ya -1.** **Duplicate ho to koi bhi ek index (pehla nahi; asli: 3118/5000 queries par pehla index nahi mila).** **Pehla chahiye to lower_bound (agle pages).**`,
    `**Recursion ya loop:** **loop saaf aur stack nahi.** **Recursive bhi O(log n) depth.**`,
    `**Galtiyan:** (1) **(lo + hi) / 2 par overflow.** (2) **lo = mid ya hi = mid se infinite loop.** (3) **Unsorted array par chalana.** (4) **lo <= hi aur lo < hi ka ulajhna.** (5) **Duplicate me pehle index ki ummeed.** (6) **Khaali array (hi = -1) ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs std::binary_search 5000 random : mismatch 0 ; steps max = floor(log2 n)+1 : n=1e3 -> 10, n=1e6 -> 20, n=1e8 -> 27
// (lo+hi)/2 with lo=1.5e9 hi=2e9 -> -397483648 ; lo+(hi-lo)/2 -> 1750000000
// n=1e7 sorted, 1e6 queries : my BS 374.4 ms | lower_bound 399.5 ms | linear find ~1,355,545 ms (estimate from 200 queries)

int binarySearch(const vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;            // overflow-safe
        if (a[mid] == t) return mid;
        if (a[mid] < t) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`, note:NOTE},
  mistakes:[
    `**mid = (lo + hi) / 2 likhna.** Asli me lo = 1.5e9, hi = 2e9 par -397,483,648 aaya; lo + (hi - lo) / 2 likho.`,
    `**Update me lo = mid ya hi = mid rakhna (+1/-1 ke bina) jab loop lo <= hi ka ho.** Asli me [1, 3, 5, 7] me target 7 par loop atak gaya.`],
  quiz:[
    {q:`n = 10 crore par max kitne kadam?`, a:`**floor(log2 n) + 1 = 27 (asli me max 27 mila).**`},
    {q:`Duplicate me classic search kya deta?`, a:`**Koi bhi ek index, pehla nahi (asli: 3118/5000 queries par pehla nahi mila); pehla chahiye to lower_bound.**`}],
  recap:`Shart, loop, mid overflow (asli), kadam ginti, sahi, galat update, loop shart, time, fark, return, recursion, galtiyan.`,
  can:[`Classic binary search overflow-safe likh sakte ho.`, `Kadam ki ginti aur infinite loop ka karan bata sakte ho.`]},

{ i:1, slug:'binary-search-on-answer-space-min-max-value-satisfying-a-monotonic-condition', icon:'target', title:'Binary search on answer space — min/max value satisfying a monotonic condition',
  hook:`Binary search sirf array par nahi: **agar jawab ki range ho aur shart monotonic ho (ek point ke baad hamesha sahi), to jawab par hi binary search.** Jaise **Koko ki khaane ki speed, ship ki capacity.** Asli me **Koko (n = 1 lakh piles, values 1e9 tak): sirf 30 feasibility checks (seedha scan 1e9 tak)**; **3000 random par brute se 0 mismatch**; aur **monotonic na ho to binary search galat (2597/3000)**.`,
  points:[
    `**Idea:** **jawab x ki ek range [lo, hi]. check(x) = "x chalega ya nahi".** **Agar check monotonic (x chalega to x+1 bhi, ya ulta) to sabse chhota/bada chalne wala x binary search se.**`,
    `**Template (min jo chale):** [[while (lo < hi) { mid = lo + (hi - lo) / 2; if (check(mid)) hi = mid; else lo = mid + 1; }]] **Aakhir me lo = jawab.**`,
    `**Koko Eating Bananas:** **piles aur h ghante; speed k (ghante me k kele); minimum k jisse sab h me kha le.** **check(k): sum(ceil(p / k)) <= h.** **k badhe to ghante kam: monotonic.**`,
    `**Asli sahi hai:** **3000 random (n 1-6 piles, values 1-30, h) par binary search aur linear k scan barabar: 0 mismatch.**`,
    `**Asli bada input:** **n = 1 lakh piles, values 1e9 tak, h = 2 lakh: jawab 332,776,726, sirf 30 feasibility checks.** **Seedha k = 1 se scan 1e9 tak checks.**`,
    `**Ship Packages within D days:** **capacity c; lo = max weight, hi = total weight; check(c): greedy din ginti <= D.** **Asli: 3000 random par linear scan se 0 mismatch.**`,
    `**Integer sqrt:** **sabse bada m jahan m*m <= x.** **"Sabse bada jo chale" me mid = lo + (hi - lo + 1) / 2 (upar ka mid) aur if (ok) lo = mid; else hi = mid - 1.** **Asli: 1e5 random par sqrtl se 0 mismatch.**`,
    `**Upper-mid kyon:** **lo = mid wale update par neeche ka mid atkata (pichhle page ka infinite loop).** **Isliye +1.**`,
    `**Monotonic ki jaanch (asli):** **random (non-monotonic) shart par 20 slots me "pehla true" binary search se dhoondne par 2597/3000 baar galat.** **Pehle sochiye: kya check monotonic hai?**`,
    `**Real-number jawab:** **sqrt(2): lo = 1, hi = 2, jab tak hi - lo > 1e-9.** **Asli: 30 iteration, 1.414213561919 (sahi 1.414213562373).** **Fixed iteration (jaise 100) bhi chalte; epsilon me float ki seema dekho.**`,
    `**Range kaise chunein:** **lo = sabse chhota possible, hi = sabse bada.** **Galat hi (bahut chhota) to jawab chhoot jaata.**`,
    `**Galtiyan:** (1) **Non-monotonic check par binary search (asli 2597/3000 galat).** (2) **lo/hi galat (jawab range ke bahar).** (3) **Min aur max wale template ka mid ulajhna.** (4) **check me overflow (long long).** (5) **Ceil me (x + k - 1) / k ki jagah x / k.** (6) **Real answer me epsilon bahut chhota.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// Koko vs linear k scan 3000 random : mismatch 0 ; n=1e5 piles up to 1e9, h=2e5 : answer 332,776,726 in 30 checks
// ship D days vs linear capacity scan 3000 : mismatch 0 ; integer sqrt 1e5 random : mismatch 0
// non-monotonic random predicate : wrong 2597 of 3000 ; sqrt(2) bisection : 30 iterations -> 1.414213561919

long long minEatingSpeed(vector<int>& piles, int h) {
    long long lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;      // ceil(p / mid)
        if (hours <= h) hi = mid;                               // chalta: aur chhota try
        else lo = mid + 1;
    }
    return lo;
}`, note:NOTE},
  mistakes:[
    `**Non-monotonic shart par binary search lagana.** Asli me random shart par 2597/3000 baar galat jawab aaya; pehle pakka karo ki check(x) ek point ke baad hamesha true.`,
    `**"Sabse bada jo chale" wale case me neeche ka mid lena.** lo = mid update par loop atakta; mid = lo + (hi - lo + 1) / 2 lo.`],
  quiz:[
    {q:`Answer-space binary search ki shart?`, a:`**check(x) monotonic ho: ek point ke baad hamesha true (ya hamesha false).**`},
    {q:`Koko me kadam kitne?`, a:`**log2(max pile) ~ 30 checks (asli n = 1 lakh, 1e9 values par 30).**`}],
  recap:`Idea, template, Koko, sahi, bada input (asli), ship, sqrt, upper-mid, monotonic jaanch (asli), real-number, range, galtiyan.`,
  can:[`Koi bhi "minimum jo chale" sawal answer-space binary search se hal kar sakte ho.`, `Monotonic hone ki shart pehle jaanchna jaante ho.`]},

{ i:2, slug:'lower-bound-first-element-val-upper-bound-first-element-val', icon:'sliders', title:'Lower bound — first element >= val; upper bound — first element > val',
  hook:`**lower_bound = pehla element >= val; upper_bound = pehla element > val.** Inse **pehla/aakhri index, count, insert position** sab mil jaata. Asli me **apne dono std ke barabar 5000 duplicate-bhare arrays par (0 mismatch)**; **count = ub - lb std::count se 0 mismatch**; aur **sample [1,2,2,2,5,8]: lb(2) = 1, ub(2) = 4, count = 3.**`,
  points:[
    `**lower_bound(v):** **pehla index i jahan a[i] >= v.** **Na mile to n.**`,
    `**upper_bound(v):** **pehla index i jahan a[i] > v.** **Na mile to n.**`,
    `**Half-open template:** @@lo = 0, hi = n; while (lo < hi) { mid = lo + (hi - lo) / 2; if (a[mid] < v) lo = mid + 1; else hi = mid; } return lo;@@ **upper_bound me bas a[mid] <= v.**`,
    `**Asli sample [1, 2, 2, 2, 5, 8]:** **lb(2) = 1, ub(2) = 4, count = ub - lb = 3.** **lb(3) = 4 (3 yahan daalna hoga: insert position).** **lb(9) = 6 = n (sab chhote).**`,
    `**Asli sahi hai:** **5000 random arrays (duplicate bhare, n 0-39) par apna lower_bound aur upper_bound std::lower_bound/upper_bound se barabar: 0 mismatch; count (ub - lb) std::count se barabar: 0 mismatch.**`,
    `**Pehla aur aakhri index:** **pehla = lb(v) (agar a[lb] == v).** **Aakhri = ub(v) - 1.**`,
    `**Existence:** **i = lb(v); i < n && a[i] == v.**`,
    `**Classic search se fark (asli):** **duplicate wale arrays par classic binary search ne 3118/5000 queries me PEHLA index nahi diya.** **lower_bound hamesha pehla deta.**`,
    `**Insert position:** **sorted rakhte hue v daalna ho to lb(v) par.**`,
    `**Floor/ceiling:** **ceiling(v) = a[lb(v)]; floor(v) = a[ub(v) - 1].** **(Pichhle chapter ke BST floor/ceiling ka array roop.)**`,
    `**Sahi mid kaise:** **hi = n (n-1 nahi) aur loop lo < hi: half-open [lo, hi).** **hi = mid (mid - 1 nahi).**`,
    `**Galtiyan:** (1) **Duplicate me classic binary search se pehla index maangna.** (2) **hi = n - 1 rakhkar half-open template chalana.** (3) **lb aur ub me < aur <= ulajhna.** (4) **Na milne par n (out of range) ko index banakar padhna.** (5) **Pehle element ke liye a[lb] == v check bhoolna.** (6) **Descending array par seedha lagana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// own lower/upper_bound vs std, 5000 random arrays with duplicates : mismatch 0 ; count = ub - lb vs std::count : mismatch 0
// [1,2,2,2,5,8] : lb(2)=1 ub(2)=4 count=3 ; lb(3)=4 ; lb(9)=6
// classic search on duplicate arrays: first index NOT returned in 3118 of 5000 queries

int lowerBound(const vector<int>& a, int v) {          // pehla a[i] >= v
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < v) lo = mid + 1; else hi = mid;
    }
    return lo;
}
int upperBound(const vector<int>& a, int v) {          // pehla a[i] > v
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= v) lo = mid + 1; else hi = mid;
    }
    return lo;
}`, note:NOTE},
  mistakes:[
    `**Duplicate wale array me classic binary search se pehla index maanna.** Asli me 5000 me se 3118 queries par pehla index nahi mila; lower_bound lo.`,
    `**Half-open template me hi = n - 1 rakhna.** lo < hi style me hi = n hona chahiye warna aakhri element kabhi nahi dekha jaata.`],
  quiz:[
    {q:`Value ki ginti sorted array me?`, a:`**upper_bound(v) - lower_bound(v). Asli sample me 3.**`},
    {q:`lower_bound aur upper_bound me fark?`, a:`**lb: pehla >= v. ub: pehla > v. Bas < ya <= ka fark.**`}],
  recap:`lb, ub, template, asli sample, sahi (asli), pehla/aakhri, existence, classic fark (asli), insert position, floor/ceiling, mid, galtiyan.`,
  can:[`lower_bound aur upper_bound likh sakte ho.`, `Unse count, pehla/aakhri index aur insert position nikaal sakte ho.`]},
];
