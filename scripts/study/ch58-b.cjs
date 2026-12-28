// Stage 4.4 · Chapter c4-4-1 Sorting Algorithms · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'counting-sort-o-n-k-k-range-stable-for-small-integer-ranges', icon:'hash', title:'Counting sort — O(n+k), k = range — stable — for small integer ranges',
  hook:`Counting sort **tulna hi nahi karta**: **har value kitni baar aayi ginte, phir wahi kram me likh dete.** Time **O(n + k)** (k = value ki range). Asli me **n = 10 lakh, k = 1000: 5.1 ms vs std::sort 41.8 ms**; par **n = 1 lakh, k = 10 crore: 288.4 ms aur ~400 MB count array, std::sort sirf 6.1 ms.**`,
  points:[
    `**Idea:** **count[v] = v kitni baar.** **Phir prefix sum se count[v] = v ki pehli jagah (output me).** **Elements ko kram me us jagah par rakhte jao.**`,
    `**Steps:** **(1) count banao (2) prefix sum (3) input ko dekho aur output[count[x]++] = x.** **Is tarah stable.**`,
    `**Time/space:** **O(n + k) time, O(n + k) space.**`,
    `**Asli time (n = 10 lakh):** **k = 1000: counting 5.1 ms, std::sort 41.8 ms.** **k = 1 crore: counting 49.2 ms, std::sort 71.6 ms.** **Dono me output barabar.**`,
    `**k bahut bada (asli):** **n = 1 lakh, k = 10 crore: counting 288.4 ms (count array ~400 MB), std::sort 6.1 ms.** **Range n se bahut badi ho to counting nahi.**`,
    `**Thumb rule:** **k ~ n ya usse chhota ho tab counting.** **k >> n par comparison sort.**`,
    `**Stable kyon zaroori:** **radix sort (agla page) har digit par counting sort lagata aur stability par hi tikta.**`,
    `**Negative numbers:** **min nikal kar x - min se index.** **Ya do alag count.**`,
    `**Objects par:** **sirf key ginne se object nahi sort hote; output me asli object rakho (prefix-sum wala tareeka).**`,
    `**Kab use:** **marks (0-100), age, chhote characters (a-z), grade, bahut data par chhoti range.**`,
    `**Sahi hai:** **(asli) n = 10 lakh dono k par std::sort se barabar.** **Chhote random arrays ka alag mismatch test counting par nahi chalaya.**`,
    `**Galtiyan:** (1) **k bahut bada hone par memory fatna.** (2) **Prefix sum ke bina seedhe count se likhna (object par stability kho jaati).** (3) **Negative value ko index banana.** (4) **count size k + 1 bhoolna (max value include).** (5) **Output ko input ke aage se bharna (stability toot jaati; peeche se bharo ya count[x]++ forward me).** (6) **Float/bade integers par lagana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1e6 : k=1000 counting 5.1 ms | std::sort 41.8 ms ; k=1e7 counting 49.2 ms | std::sort 71.6 ms ; outputs equal
// n=1e5, k=1e8 : counting 288.4 ms (count array ~400 MB) | std::sort 6.1 ms

vector<int> countingSort(const vector<int>& a, int K) {       // values 0..K-1
    vector<int> c(K + 1, 0);
    for (int x : a) c[x + 1]++;
    for (int i = 0; i < K; i++) c[i + 1] += c[i];              // c[v] = v ki pehli jagah
    vector<int> out(a.size());
    for (int x : a) out[c[x]++] = x;                           // input kram me => stable
    return out;
}`, note:NOTE},
  mistakes:[
    `**Value ki range bahut badi hone par bhi counting sort.** Asli n = 1 lakh, k = 10 crore par 288.4 ms aur ~400 MB laga; std::sort 6.1 ms.`,
    `**Negative values par seedhe count[x].** Index negative ho jaata; min nikalkar x - min se index banao.`],
  quiz:[
    {q:`Counting sort kab theek?`, a:`**Jab range k, n ke aas-paas ya chhoti ho.** Asli k = 1000 par 5.1 vs 41.8 ms.`},
    {q:`Prefix sum kyon?`, a:`**Har value ki output me shuruaati jagah milti; isse stable aur object-sahi sort.**`}],
  recap:`Idea, steps, time/space, asli time, bade k (asli), thumb rule, stable, negative, objects, kab use, sahi, galtiyan.`,
  can:[`Counting sort stable roop me likh sakte ho.`, `Kab counting aur kab comparison sort, asli numbers se bata sakte ho.`]},

{ i:4, slug:'radix-sort-lsd-msd-o-d-n-k-for-integers-or-fixed-length-strings', icon:'columns', title:'Radix sort — LSD/MSD — O(d*(n+k)) — for integers or fixed-length strings',
  hook:`Radix sort = **digit-by-digit (ya byte-by-byte) counting sort.** LSD me **sabse chhote digit se shuru**, har round stable. Asli me **32-bit unsigned n = 10 lakh: radix (base 256) 20.2 ms vs std::sort 68.3 ms**; **8-akshar strings n = 1 lakh: 10.3 ms vs 20.7 ms**; par **negative int ko seedha unsigned cast karne par galat sort (sign-bit flip chahiye).**`,
  points:[
    `**LSD radix:** **sabse chhote digit (byte) se sabse bade tak, har digit par STABLE counting sort.** **Stability se pehle ke digit ka kram bachta.**`,
    `**Kyon chalta:** **aakhri round (sabse bada digit) se bada digit pakka; barabar bade digit par pehle ka kram (stable) chalta.**`,
    `**Time:** **O(d * (n + k)); d = digit ki sankhya, k = base.** **32-bit ko base 256 me: d = 4, k = 256.**`,
    `**Asli time (u32, n = 10 lakh, base 256):** **radix 20.2 ms; std::sort 68.3 ms; output barabar.**`,
    `**Asli strings:** **8-akshar (a-z) 1 lakh strings: LSD radix (pichhle akshar se pehle) 10.3 ms; std::sort 20.7 ms; barabar.**`,
    `**Negative integers (asli):** **int ko seedha unsigned cast karke radix lagane par output SAHI NAHI (negative bade unsigned ban jaate).** **Sign bit flip (x ^ 0x80000000) karke radix, phir wapas flip: sahi (std::sort se barabar).**`,
    `**Base ka chunav:** **bada base = kam round par bada count array (cache).** **Base 256 aam; 2^16 bhi chalta (yahan sirf 256 chalaya).**`,
    `**MSD radix:** **sabse bade digit se, har bucket par recursion.** **Variable-length strings ke liye; chhote bucket par insertion sort.** **(Yahan MSD ka code nahi chalaya.)**`,
    `**LSD vs MSD:** **LSD saral, fixed-length ke liye; MSD lambe strings ka common prefix chhod sakta.**`,
    `**Limit:** **fixed-length keys; float ke liye bit-trick; extra memory O(n + k).**`,
    `**Galtiyan:** (1) **Beech ka digit-sort unstable (radix toot jaata).** (2) **Negative par bina flip.** (3) **Digit ka order ulta (bada pehle LSD me).** (4) **Alag-alag lambai ke strings par seedha LSD.** (5) **Bahut chhote n par radix (fixed overhead).** (6) **Bahut bada base (cache miss).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// u32 n=1e6 base 256 : radix 20.2 ms | std::sort 68.3 ms ; equal
// 8-letter strings n=1e5 : LSD radix 10.3 ms | std::sort 20.7 ms ; equal
// signed ints: sign-bit flip -> sorted correctly ; plain unsigned cast -> WRONG order

void radixSort(vector<unsigned>& a) {
    vector<unsigned> b(a.size());
    for (int sh = 0; sh < 32; sh += 8) {                        // chhote byte se bade
        size_t c[257] = {0};
        for (unsigned x : a) c[((x >> sh) & 255) + 1]++;
        for (int i = 0; i < 256; i++) c[i + 1] += c[i];
        for (unsigned x : a) b[c[(x >> sh) & 255]++] = x;       // stable counting sort
        a.swap(b);
    }
}
// signed ke liye: x ^ 0x80000000 karke radix, phir wapas ^ 0x80000000`, note:NOTE},
  mistakes:[
    `**Negative int ko seedha unsigned cast karke radix sort karna.** Asli me output galat aaya (negative sabse bade ban gaye); sign bit flip karo.`,
    `**Har digit par unstable sort lagana.** LSD radix stability par hi tikta hai; counting sort jaisa stable round chahiye.`],
  quiz:[
    {q:`LSD radix me kaunsa digit pehle?`, a:`**Sabse chhota digit (byte) pehle; har round stable.**`},
    {q:`Radix ki complexity?`, a:`**O(d * (n + k)); u32 base 256 me d = 4.**`}],
  recap:`LSD, kyon chalta, time, asli u32, asli strings, negative, base, MSD, LSD vs MSD, limit, galtiyan.`,
  can:[`LSD radix sort (base 256) likh sakte ho.`, `Negative integers ke liye sign-bit trick bata sakte ho.`]},

{ i:5, slug:'bucket-sort-o-n-k-average-uniform-distribution', icon:'layers', title:'Bucket sort — O(n+k) average — uniform distribution',
  hook:`Bucket sort = **[0,1) ko n dibbon me baanto, har dibbe ko alag sort, jodo.** Uniform data par **O(n) average**; par **data ek jagah ghus jaaye to O(n²)**. Asli me **n = 10 lakh uniform doubles: bucket 196.4 ms, std::sort 128.4 ms (bucket haara)**; aur **skewed n = 20,000 (bucket me insertion sort): 20.9 ms vs std::sort 1.03 ms.**`,
  points:[
    `**Idea:** **range ko B dibbon me baanto; har element apne dibbe me; har dibbe ko (insertion/std::sort) sort; dibbe jodo.**`,
    `**Uniform par:** **har dibbe me ~1 element; sort O(1); kul O(n).**`,
    `**Worst case:** **sab ek dibbe me: dibbe ka sort O(n²) (insertion) ya O(n log n) (std::sort).**`,
    `**Asli uniform (n = 10 lakh doubles [0,1), n buckets, har bucket std::sort):** **bucket 196.4 ms vs std::sort 128.4 ms.** **Output barabar.** **Bucket tez nahi nikla: vector-of-vectors ka allocation/cache kharcha.**`,
    `**Asli skewed (n = 20,000, values 4 randoms ka guna, chhoti range me ghuse; bucket me insertion sort):** **20.9 ms vs std::sort 1.03 ms; output barabar.**`,
    `**Seekh:** **theory me O(n) par asli me constant bada.** **Sirf tab jab data sach me uniform ho aur memory sasti.** **Aam me std::sort ya radix.**`,
    `**Bucket ka size:** **B ~ n.** **Kam to bade dibbe, zyada to khaali.**`,
    `**Dibbe ka index:** **min/max se: (x - min) / (max - min) * B; seema par B-1 se clip.**`,
    `**Stable?** **dibbe ke andar stable sort + dibbe me daalne ka kram ho to stable.**`,
    `**Use:** **uniform floats [0,1), external sorting me (data ko range se baantna), distributed sort ka pehla step.**`,
    `**Counting/radix se tulna:** **counting: integer range chhoti. radix: fixed digits. bucket: float/continuous uniform.**`,
    `**Galtiyan:** (1) **Skewed data par bucket sort.** (2) **Index ko clip na karna (x == max par out of range).** (3) **Insertion sort bade bucket me.** (4) **Maan lena ki hamesha O(n) (asli: std::sort se dheema).** (5) **Bahut kam ya zyada buckets.** (6) **Negative ya [0,1) ke bahar values par formula na badalna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// uniform doubles n=1e6, n buckets : bucket 196.4 ms | std::sort 128.4 ms (equal)
// skewed n=20000, insertion inside bucket : 20.9 ms | std::sort 1.03 ms (equal)

void bucketSort(vector<double>& a) {                           // values in [0, 1)
    int B = a.size();
    vector<vector<double>> b(B);
    for (double x : a) b[min(B - 1, (int)(x * B))].push_back(x);
    a.clear();
    for (auto& v : b) { sort(v.begin(), v.end()); for (double x : v) a.push_back(x); }
}`, note:NOTE},
  mistakes:[
    `**Bucket sort ko hamesha O(n) aur tez maan lena.** Asli me uniform 10 lakh doubles par 196.4 ms vs std::sort 128.4 ms; skewed par 20.9 vs 1.03 ms.`,
    `**Index ko clip na karna.** x == max par x * B = B aata aur index out of range; min(B - 1, ...) lagao.`],
  quiz:[
    {q:`Bucket sort kab O(n)?`, a:`**Jab data uniform ho (har bucket me ~1 element).** Skewed par O(n²) tak (insertion).`},
    {q:`Asli me bucket sort kaisa?`, a:`**Uniform 10 lakh par bhi std::sort se dheema (196.4 vs 128.4 ms).**`}],
  recap:`Idea, uniform, worst, asli uniform, asli skewed, seekh, bucket size, index, stable, use, counting/radix tulna, galtiyan.`,
  can:[`Bucket sort likh sakte ho aur uski shart (uniform) bata sakte ho.`, `Counting, radix aur bucket ka chunav asli numbers se kar sakte ho.`]},
];
