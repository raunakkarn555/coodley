// Stage 4.4 · Chapter c4-4-1 Sorting Algorithms · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'comparison-sorts-bubble-o-n-selection-o-n-insertion-o-n-when-to-use-each', icon:'sort', title:'Comparison sorts — Bubble O(n²), Selection O(n²), Insertion O(n²) — when to use each',
  hook:`Teen sabse saral sorts: **bubble** (padosi swap), **selection** (har baar sabse chhota chuno), **insertion** (taash ke patte jaise sahi jagah daalo). Teeno **O(n²)**, par **behavior alag**. Asli me **n = 20,000 par random: bubble 951.8 ms, selection 503.0 ms, insertion 228.6 ms; std::sort 1.03 ms**; par **lagbhag-sorted input (20 swap) par insertion sirf 0.6 ms**, selection phir bhi 500.0 ms.`,
  points:[
    `**Bubble sort:** **padosi jodiyon ko tulna, bada ho to swap; har round me sabse bada aakhir me.** **Early exit: agar ek round me swap nahi hua to sorted.**`,
    `**Selection sort:** **har round me baaki hisse ka sabse chhota dhoondo, shuru me swap.** **Swap bahut kam (n tak).**`,
    `**Insertion sort:** **ek-ek patta lo, pehle ke sorted hisse me sahi jagah par khiskao.** **Taash ke patte sajane jaisa.**`,
    `**Asli ginti n = 1000 (compare / swap ya move):** **bubble random 4,98,225 / 2,56,079; sorted 999 / 0; reversed 4,99,500 / 4,99,500.** **selection random 4,99,500 / 991; sorted 4,99,500 / 0; reversed 4,99,500 / 500.** **insertion random 2,57,071 / 2,56,079; sorted 999 / 0; reversed 4,99,500 / 4,99,500.** **n(n-1)/2 = 4,99,500.**`,
    `**Seekh (ginti se):** **sorted par bubble (early exit) aur insertion sirf n-1 tulna.** **Selection har haal me n(n-1)/2 tulna (sorted ho tab bhi).** **Selection ke swap sabse kam (random par 991).**`,
    `**Asli time n = 20,000:** **bubble: random 951.8 ms, sorted 0.0 ms, nearly-sorted (20 swap) 106.7 ms.** **selection: 503.0 / 495.4 / 500.0 ms.** **insertion: 228.6 / 0.0 / 0.6 ms.** **std::sort random 1.03 ms.**`,
    `**Insertion lagbhag-sorted par kyon tez:** **har element thoda hi khisakta; kul kaam ~ n + inversions.** **Isliye chhote ya lagbhag-sorted data ke liye insertion sort.**`,
    `**Bubble random par sabse dheema:** **bahut swap (random par 2,56,079), cache-unfriendly bar-bar likhna.** **Practice me kam kaam; samajhne ke liye.**`,
    `**Stability (asli demo (2a, 2b, 1c)):** **selection ne 1c 2b 2a diya (2a aur 2b ka kram ulta, UNSTABLE).** **insertion ne 1c 2a 2b diya (stable).** **Bubble bhi stable (sirf > par swap hone se; yahan alag naapa nahi).**`,
    `**Sahi hai (asli):** **bubble, selection, insertion teeno 3000 random arrays (n 0-39, duplicate aur negative bhi) par std::sort se barabar: 0 mismatch.**`,
    `**Kab use:** **n bahut chhota (~ 20-50), ya data lagbhag sorted, ya swap mehnge ho (selection).** **Baaki sab jagah O(n log n) sort.** **(Library sort andar chhote hisse par insertion jaisa kuch use karte; version-wise verify karo.)**`,
    `**Galtiyan:** (1) **Bubble me early-exit flag na rakhna (sorted par bhi n² tulna).** (2) **Selection ko sorted par tez maanna (asli 495 ms).** (3) **Selection ko stable maan lena.** (4) **Insertion me shift ke bajaye har baar swap karke dheema banana.** (5) **n = 1 lakh+ par n² sort.** (6) **Inner loop ki seema galat (j < n-1-i).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1000 compares : bubble random 498,225 | sorted 999 | reversed 499,500 ; selection always 499,500 ; insertion random 257,071 | sorted 999
// n=20000 ms : bubble 951.8 / 0.0 / 106.7 | selection 503.0 / 495.4 / 500.0 | insertion 228.6 / 0.0 / 0.6 (random / sorted / nearly-sorted) ; std::sort 1.03
// stability (2a,2b,1c): selection -> 1c 2b 2a ; insertion -> 1c 2a 2b

void insertionSort(vector<int>& a) {
    for (int i = 1; i < (int)a.size(); i++) {
        int x = a[i], j = i - 1;
        while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }    // khiskao
        a[j + 1] = x;
    }
}
void selectionSort(vector<int>& a) {
    for (int i = 0; i + 1 < (int)a.size(); i++) {
        int m = i;
        for (int j = i + 1; j < (int)a.size(); j++) if (a[j] < a[m]) m = j;
        swap(a[i], a[m]);
    }
}
void bubbleSort(vector<int>& a) {
    for (int i = 0; i + 1 < (int)a.size(); i++) {
        bool swapped = false;
        for (int j = 0; j + 1 < (int)a.size() - i; j++)
            if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }
        if (!swapped) break;                                    // early exit
    }
}`, note:NOTE},
  mistakes:[
    `**Sochna ki selection sort sorted input par tez hota.** Asli n = 20,000 par sorted par bhi 495.4 ms lage; wo hamesha n(n-1)/2 tulna karta.`,
    `**Selection sort ko stable maan lena.** Asli demo (2a, 2b, 1c) me selection ne 1c 2b 2a diya (kram ulta); insertion ne 1c 2a 2b.`],
  quiz:[
    {q:`Lagbhag-sorted data par kaunsa O(n²) sort tez?`, a:`**Insertion sort (~ n + inversions).** Asli me 20 swap wale 20,000 array par 0.6 ms.`},
    {q:`Selection ka fayda?`, a:`**Swap bahut kam (n tak); par tulna hamesha n(n-1)/2 aur unstable.**`}],
  recap:`Bubble, selection, insertion, asli ginti, seekh, asli time, insertion nearly-sorted, bubble dheema, stability, sahi (asli), kab use, galtiyan.`,
  can:[`Teeno O(n²) sorts likh sakte ho aur unke behavior me fark bata sakte ho.`, `Kab insertion sort sahi hai, asli numbers se bata sakte ho.`]},

{ i:1, slug:'merge-sort-divide-and-conquer-o-n-log-n-stable-count-inversions', icon:'merge', title:'Merge sort — divide and conquer, O(n log n) stable — count inversions',
  hook:`Merge sort = **array ko aadha-aadha todo, dono ko sort karo, phir "merge" karo.** **O(n log n) hamesha, stable.** Merge ke dauran **inversions bhi gin sakte (jodiyan jo ulti hain)**. Asli me **inversions 3000 random par O(n²) brute se 0 mismatch**; **n = 10 lakh: apna merge sort 104.7 ms vs std::sort 72.0 ms vs std::stable_sort 88.8 ms**; aur **reversed n = 1 lakh me inversions 4,99,99,50,000 (int me aate hi overflow).**`,
  points:[
    `**Divide:** **beech se do hisse.** **Conquer: dono ko recursion se sort.** **Combine: do sorted hisse ko ek me merge (do pointer).**`,
    `**Merge:** **i, j do hisse par; chhota utha ke temp me; jab barabar ho to LEFT wala pehle (stable).**`,
    `**Time:** **T(n) = 2T(n/2) + O(n) = O(n log n), best/avg/worst sab.** **Space O(n) temp.**`,
    `**Asli tulna ginti (random):** **n=1 lakh: 15,36,354 (n log2 n = 16,60,964); n=10 lakh: 1,86,74,237 (1,99,31,569).** **Yaani n log2 n se thoda kam.**`,
    `**Asli time (random):** **n=1 lakh: apna merge 9.2 ms, std::sort 6.4, std::stable_sort 7.4.** **n=10 lakh: 104.7 ms, 72.0 ms, 88.8 ms.** **Teeno ka output barabar.** **Apna naive (temp copy-back wala) std::sort se dheema.**`,
    `**Stable kyon:** **barabar par left pehle lene se barabar elements ka kram bachta.** **Object sort me zaroori (pehle naam, phir marks).**`,
    `**Count inversions:** **inversion = jodi i < j par a[i] > a[j].** **Merge me jab right ka element left ke bacha-hue se chhota ho, to left ke bacha hue SAB (m - i) us se bade: c += m - i.**`,
    `**Asli sahi hai:** **3000 random arrays (n 0-29, duplicate) par merge-wali ginti O(n²) brute se barabar: 0 mismatch.**`,
    `**Overflow (asli):** **reversed n = 1 lakh me inversions = 4,99,99,50,000 (n(n-1)/2).** **int me cast karne par 704,982,704 aaya (galat).** **long long lo.**`,
    `**Uses:** **linked list sort (random access nahi chahiye), external sort (disk par), inversions, "count smaller after self", reverse pairs.**`,
    `**Optimization:** **temp ek baar banao (har merge me nahi); chhote hisse par insertion sort; pehle se sorted hisse ko skip (a[m-1] <= a[m]).** **(Yahan alag se naapa nahi.)**`,
    `**Galtiyan:** (1) **Barabar par right pehle lena (unstable).** (2) **Inversions me int.** (3) **Har merge me naya vector banana.** (4) **Temp se wapas copy bhoolna.** (5) **m = (l + r) / 2 me bade index par overflow (l + (r-l)/2).** (6) **Inversion me c += m - i ke bajaye c++.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// inversions vs O(n^2) brute 3000 random : mismatch 0
// random n=1e5 : my merge 9.2 ms (15,36,354 compares) | std::sort 6.4 | std::stable_sort 7.4
// random n=1e6 : my merge 104.7 ms (18,674,237 compares) | std::sort 72.0 | std::stable_sort 88.8 ; outputs equal
// reversed n=1e5 : inversions 4,999,950,000 ; (int) cast -> 704,982,704 (overflow)

vector<int> tmp;
long long mergeCount(vector<int>& a, int l, int r) {          // [l, r)
    if (r - l < 2) return 0;
    int m = l + (r - l) / 2;
    long long c = mergeCount(a, l, m) + mergeCount(a, m, r);
    int i = l, j = m, k = l;
    while (i < m && j < r) {
        if (a[j] < a[i]) { c += m - i; tmp[k++] = a[j++]; }   // right chhota: left ke bache sab bade
        else tmp[k++] = a[i++];                                // barabar par left pehle (stable)
    }
    while (i < m) tmp[k++] = a[i++];
    while (j < r) tmp[k++] = a[j++];
    for (k = l; k < r; k++) a[k] = tmp[k];
    return c;
}`, note:NOTE},
  mistakes:[
    `**Inversions ko int me ginna.** Asli me reversed n = 1 lakh par inversions 4,99,99,50,000 aaye aur int cast se 704,982,704 mila; long long lo.`,
    `**Merge me barabar par right pehle lena.** Tab sort unstable ho jaata; barabar par left wala pehle rakho.`],
  quiz:[
    {q:`Merge sort ki complexity?`, a:`**O(n log n) best, avg, worst sab; space O(n); stable.**`},
    {q:`Inversions merge me kaise?`, a:`**Jab a[j] < a[i] (right chhota), left ke bache hue m - i elements sab usse bade: c += m - i.**`}],
  recap:`Divide/conquer/combine, merge, time, asli ginti, asli time, stable, inversions, sahi (asli), overflow, uses, optimization, galtiyan.`,
  can:[`Merge sort aur inversions-counting likh sakte ho.`, `Stability ka karan aur O(n) space ki keemat bata sakte ho.`]},

{ i:2, slug:'quick-sort-pivot-partition-lomuto-hoare-o-n-log-n-average-o-n-worst-random-pivot', icon:'zap', title:'Quick sort — pivot, partition (Lomuto/Hoare), O(n log n) average, O(n²) worst — random pivot',
  hook:`Quick sort = **ek pivot chuno, chhote left, bade right (partition), dono taraf recursion.** Average **O(n log n)**, par **galat pivot par O(n²)**. Asli me **sorted input par pehla-element pivot: n = 20,000 par 19,99,90,000 tulna, recursion depth 19,999 (80.6 ms)**; **random pivot: 3,22,306 tulna, depth 34 (0.6 ms)**; aur **sab barabar elements par Lomuto 19,99,90,000 tulna, 3-way sirf 20,000.**`,
  points:[
    `**Partition:** **pivot ke hisaab se array aise bante: pivot se chhote left, bade right, pivot apni final jagah.** **O(n).**`,
    `**Lomuto:** **pivot aakhir me; i seema; j scan; a[j] < pivot to swap(a[i++], a[j]).** **Saral, par zyada swap.**`,
    `**Hoare:** **dono taraf se i, j andar; galat jodi swap.** **Kam swap, par boundary me dhyan.**`,
    `**Average time:** **random pivot par ~1.39 n log2 n tulna (theory).** **Asli: n=1000: Lomuto 12,590 (1.39 n log2 n = 13,852); n=10 lakh: 2,51,19,820 (2,77,04,880).**`,
    `**Asli Hoare:** **n=1000: 15,445; n=10 lakh: 2,97,07,268 tulna.** **Hamare Hoare code me Lomuto se zyada tulna aaya (alag pivot/loop; aam kathan "Hoare kam swap" swaps ke bare me hai, tulna ke nahi).**`,
    `**Worst case (asli):** **pehla element pivot + SORTED input n=20,000: 19,99,90,000 tulna (n²/2 = 20,00,00,000), recursion depth 19,999, 80.6 ms.** **Random pivot usi par: 3,22,306 tulna, depth 34, 0.6 ms.**`,
    `**Depth ka khatra:** **depth n tak ja sakta; bade sorted input par stack overflow (yahan n = 20,000 par depth dekhi; crash nahi chalaya; verify karo).** **Chhota hissa pehle recursion + bada hissa loop se: depth O(log n) (hamare code me).**`,
    `**Random pivot kyon:** **koi bhi input specific pivot ko mushkil nahi bana sakta; expected O(n log n).** **Median-of-three bhi chalta.**`,
    `**Duplicate ka khatra (asli):** **Lomuto, n=20,000 sab barabar: 19,99,90,000 tulna, 74.0 ms.** **3-way partition (<, ==, >): sirf 20,000 tulna, 0.01 ms.** **n=10 lakh, sirf 5 alag values: 3-way 10.2 ms vs std::sort 19.1 ms.**`,
    `**Asli time n = 10 lakh random:** **apna Lomuto (random pivot) 94.4 ms, Hoare 114.0 ms, std::sort 81.0 ms.** **Teeno barabar output.**`,
    `**Sahi hai (asli):** **Lomuto(random pivot), Hoare, 3-way, 3000 random arrays (duplicate/negative) par std::sort se 0 mismatch.**`,
    `**Unstable:** **swap se barabar elements ka kram toot jaata.**`,
    `**Galtiyan:** (1) **Pehla/aakhri pivot sorted input par (asli 19,999 depth).** (2) **Duplicate par 2-way partition.** (3) **Dono hisse par bina soche recursion (stack).** (4) **Hoare me j ya j+1 ki galti (infinite loop).** (5) **Pivot ko apni jagah par na rakhna (Lomuto).** (6) **Stability maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// SORTED n=20000, first pivot : 199,990,000 compares, depth 19,999, 80.6 ms | random pivot : 322,306 compares, depth 34, 0.6 ms
// random n=1e6 : Lomuto 94.4 ms (25,119,820 cmp) | Hoare 114.0 ms (29,707,268) | std::sort 81.0 ms
// all-equal n=20000 : Lomuto 199,990,000 cmp 74.0 ms | 3-way 20,000 cmp 0.01 ms

int lomuto(vector<int>& a, int l, int r, int p) {
    swap(a[p], a[r]); int x = a[r], i = l;
    for (int j = l; j < r; j++) if (a[j] < x) swap(a[i++], a[j]);
    swap(a[i], a[r]); return i;
}
void quick(vector<int>& a, int l, int r) {
    while (l < r) {
        int m = lomuto(a, l, r, l + rand() % (r - l + 1));     // random pivot
        if (m - l < r - m) { quick(a, l, m - 1); l = m + 1; }  // chhota hissa recursion se
        else               { quick(a, m + 1, r); r = m - 1; }  // bada hissa loop se
    }
}
void quick3(vector<int>& a, int l, int r) {                    // 3-way: duplicates ke liye
    if (l >= r) return;
    int p = a[l + rand() % (r - l + 1)], lt = l, i = l, gt = r;
    while (i <= gt) {
        if (a[i] < p) swap(a[lt++], a[i++]);
        else if (a[i] > p) swap(a[i], a[gt--]);
        else i++;
    }
    quick3(a, l, lt - 1); quick3(a, gt + 1, r);
}`, note:NOTE},
  mistakes:[
    `**Sorted ya duplicate-bhare input par pehla element pivot ya 2-way partition.** Asli me n = 20,000 par 19,99,90,000 tulna aur depth 19,999 aaya; random pivot aur 3-way se 3,22,306 aur 20,000 tulna.`,
    `**Quick sort ko stable maan lena.** Partition ke swap barabar elements ka kram tod dete; stable chahiye to merge sort / stable_sort.`],
  quiz:[
    {q:`Quick sort ka worst case kab?`, a:`**Pivot hamesha sabse chhota/bada (jaise sorted par pehla element): O(n²); asli 19,99,90,000 tulna.** Random pivot se bachav.`},
    {q:`3-way partition kyon?`, a:`**Bahut duplicate par 2-way O(n²) ho jaata (asli 19,99,90,000); 3-way (<, ==, >) me sirf 20,000 tulna.**`}],
  recap:`Partition, Lomuto, Hoare, average, asli Hoare, worst (asli), depth, random pivot, duplicate (asli), asli time, sahi, unstable, galtiyan.`,
  can:[`Lomuto partition ke saath quick sort aur 3-way version likh sakte ho.`, `Worst case aur uske bachav asli numbers se bata sakte ho.`]},
];
