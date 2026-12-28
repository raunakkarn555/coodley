// Stage 4.2 · Chapter c4-2-1 Time & Space Complexity · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; "operations ki ginti" machine se alag aur pakki hai, ms wale numbers aapki machine par alag aayenge. Java ArrayList ka growth OpenJDK 21 se napa.';
module.exports = [
{ i:0, slug:'big-o-notation-formal-definition-o-1-o-log-n-o-n-o-n-log-n-o-n-o-2-o-n', icon:'trend', title:'Big O notation — formal definition, O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!)',
  hook:`Big O = **"input bada hone par kaam kitni tezi se badhta hai"** ka naap, jaise **taxi ka kiraya: 5 km me kitna, 50 km me kitna.** Ye **seconds nahi batata, badhne ki raftaar batata.** Asli me **har class ki ginti** (binary search 20 kadam par 10 lakh, n² par 10 lakh = 10^12), **n dugna karne par samay kitna badha (O(n²) me ~4 guna)**, aur **2^n/n! kyon 25 ke aage rukte hain.**`,
  points:[
    `**Kyon chahiye:** **do code ki tulna bina machine ke: kaun bada input sambhalega?** **Contest/interview me pehla sawal: n kitna? to kaunsi complexity chalegi?** **Seconds machine par nirbhar; Big O nahi.**`,
    `**Formal definition (ganit):** **f(n) = O(g(n))** ka matlab: **koi sthir c > 0 aur n0 aise hain ki n >= n0 par f(n) <= c x g(n).** **Asli me jaanch: f(n) = 3n² + 5n + 2 aur g(n) = n², c = 4:** n=1..5 par **f > 4n² (10 > 4, 24 > 16, 44 > 36, 70 > 64, 102 > 100)**, par **n=6 se hamesha chhota-barabar (140 <= 144, 184 <= 196, n=100 par 30502 <= 40000).** **To 3n² + 5n + 2 = O(n²), c=4, n0=6.** **Matlab: chhote n ko ignore, bade n par upar ki seema.**`,
    `**Do niyam jo roz kaam aate:** (1) **Sthir guna (constant) hatao: 3n² aur 100n² dono O(n²).** (2) **Chhote pad hatao: n² + n + 7 = O(n²).** **Do alag hisse jodo to bada rakho: O(n) + O(n²) = O(n²).** **Alag input ho (n aur m) to dono likho: O(n + m), O(n x m).**`,
    `**Log ka aadhar mayne nahi rakhta:** [[log2]], [[log10]], [[ln]] sab ek hi class (sthir guna ka fark). **Asli me log2(10^6) = 19.93, log10(10^6) = 6.** **Isliye bas O(log n).**`,
    `**Ginti ki table (asli me, n kadam):** **n=16: log n 4 (binary search, asli me 5 kadam worst), n 16, n log n 64, n² 256, 2^n 65536, n! 20922789888000.** **n=1024: log n 10 (11 kadam), n 1024, n log n 10240, n² 1048576.** **n=10^6: binary search 20 kadam, n 10^6, n log n ~2 x 10^7, n² 10^12.** **n=32 par 2^n = 4294967296 (~4 arab) aur n! asman.**`,
    `**O(1) (constant):** **input kitna bhi ho, kadam barabar.** **Misaal: @@a[i]@@ access, stack push/pop, [[unordered_map]] ka avg lookup, formula n(n+1)/2.**`,
    `**O(log n) (aadha-aadha karte jao):** **har kadam par input aadha: binary search, balanced tree ki gehrai, [[i *= 2]] wala loop.** **Asli me:** [[for(i=1; i<n; i*=2)]] **n=1000 par 10 baar, n=2000 par 11 baar (dugna karne par sirf +1)**. **10 lakh me 20, 100 crore me 30 kadam.**`,
    `**O(n):** **ek baar saare dekho: linear search, sum, max.** **Asli me [[for(i<n)]] ka samay n dugna karne par dugna** (0.0004 ms se 0.0006, 0.0012, 0.0025, 0.0049 ms; n=1000 se 16000).`,
    `**O(n log n):** **sort, merge sort, "n kaam, har ek me log n".** **Asli me merge sort ke recurrence ki ginti n=2^20 par 20971520 = n log2 n bilkul.** **Asli me [[for i<n, for(j=1; j<n; j*=2)]]: n=1000 par 10000, n=2000 par 22000 (x2.2).** **10 lakh ko sort ~75 ms (asli me std::sort).**`,
    `**O(n²) (nested, har jodi):** **bubble/insertion sort, sab jodiyan.** **Asli me n dugna karne par samay lagbhag 4 guna: n=1000: 0.32 ms, 2000: 1.3, 4000: 5.1, 8000: 20.3, 16000: 94.9 ms.** **n=10^5 par ~10^10 kadam = TLE (contest sutra: ~10^8 simple ops/sec ka andaza).** **Tight loop ki raftaar machine par nirbhar: asli me 10^9 simple iterations bhi ~355 ms me nikle (compiler ne tez bana diya): isliye sutra andaza hai, kanoon nahi.**`,
    `**O(2ⁿ) aur O(n!) (exponential/factorial, brute force):** **subsets: 2^n; permutations: n!.** **Asli me samay (2^n masks): n=20: 2.3 ms, n=22: 7 ms, n=24: 29 ms, n=26: 111 ms (har +2 par ~4 guna).** **Permutations (next_permutation): n=8: 0.08 ms, n=9: 0.7, n=10: 7.3, n=11: 84 ms (har +1 par ~10 guna).** **Isiliye n <= ~20 (2^n) ya n <= ~10 (n!) tak hi chalte.**`,
    `**Constant bhi kabhi matter karta (asli me):** **1000n vs n²: n=999 tak n² chhota, n=1000 se 1000n.** **Bade input par class jeet-ti hai; chhote par constant.** **Isliye 100 elements par O(n²) bhi theek, aur [[std::sort]] chhote array par insertion sort jaisa chalta.**`,
    `**Big O sirf upar ki seema hai (loose):** **O(n) wala code O(n²) bhi kehna "sahi" hai par bekaar.** **Asli batane ke liye tight bound: Theta (dono taraf), Omega (neeche ki seema) (docs; interview me aam taur par "Big O" hi bolte aur tight maante).**`,
    `**Galtiyan:** (1) **seconds ko Big O samajhna.** (2) **n aur m ko ek hi n bana dena.** (3) **sthir guna/chhote pad na hatana (ya zaroorat se zyada kaatna).** (4) **log ka aadhar likhna.** (5) **O(n²) ko hamesha bura maanna (chhote n par theek).** (6) **n=10^5 par O(n²) chalana.** (7) **2^n/n! ko bade n par chalana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2. Ginti n ke saath kaise badhti:
//  n      log2 n  n        n*log2 n   n^2           2^n          n!
//  16     4       16       64         256           65536        20922789888000
//  1024   10      1024     10240      1048576       -            -
//  1e6    20      1000000  19931568   1000000000000 -            -

// f(n)=3n^2+5n+2 <= 4n^2 sirf n>=6 se  ->  f(n)=O(n^2), c=4, n0=6
for(int i=1;i<n;i*=2) c++;                       // n=1000: 10 baar, n=2000: 11 baar   O(log n)
for(int i=0;i<n;i++) for(int j=0;j<n;j++) c++;    // n dugna -> 4 guna                  O(n^2)
for(int i=0;i<n;i++) for(int j=1;j<n;j*=2) c++;   // n=1000: 10000, n=2000: 22000       O(n log n)
// samay (ms), n dugna karte hue:  O(n)  0.0004 0.0006 0.0012 0.0025 0.0049
//                                 O(n^2) 0.32  1.3   5.1   20.3  94.9
// subsets 2^n: n=20 2.3ms, 22 7ms, 24 29ms, 26 111ms ; permutations: n=9 0.7ms, 10 7.3ms, 11 84ms`, note:NOTE},
  mistakes:[
    `**Big O ko seconds samajhna.** Wo machine par nirbhar hai; Big O sirf badhne ki raftaar batata hai (n dugna karne par O(n²) ~4 guna).`,
    `**O(n²) ko hamesha bura aur 2^n ya n! ko bade n par chalana.** O(n²) chhote n par theek hai; par 2^n har +2 par ~4 guna aur n! har +1 par ~10 guna badhta hai, n=25 ke aage nahi chalte.`],
  quiz:[
    {q:`3n² + 5n + 2 ka Big O aur kyon?`, a:`**O(n²)**: sthir guna aur chhote pad hatate. Formal: c=4, n0=6 par 3n²+5n+2 <= 4n² (asli me n=5 par 102 > 100, n=6 par 140 <= 144).`},
    {q:`n dugna karne par O(n), O(n log n), O(n²) kitne badhte?`, a:`**O(n): dugna, O(n log n): thoda zyada dugna (asli me x2.2), O(n²): ~4 guna.**`}],
  recap:`Kyon Big O, formal definition (c, n0), do niyam, log aadhar, ginti table, O(1), O(log n), O(n), O(n log n), O(n²), O(2^n), O(n!), constant ka asar, upar ki seema, galtiyan.`,
  can:[`Kisi bhi code ki growth ko Big O me bata sakte ho aur formal definition samjha sakte ho.`, `n ki seema dekh kar sahi complexity chun sakte ho.`]},

{ i:1, slug:'best-average-worst-case-why-worst-case-matters-most', icon:'clock', title:'Best, average, worst case — why worst case matters most',
  hook:`Ek hi code **input ke hisaab se alag tezi** se chalta, jaise **kisi dost ka ghar dhoondhna: pehli gali me mil jaye (best), beech me (average), aakhri gali me ya mile hi nahi (worst).** **Worst case guarantee deta ("isse zyada kabhi nahi")**, isliye interview/judge usi par. Asli me **linear search 1 / 50001 / 100000 kadam**, **insertion sort sorted par 4999 vs ulte par 1.25 crore**, aur **quicksort sorted input par 20 crore comparisons vs random par 3 lakh.**`,
  points:[
    `**Teen cases:** **Best: sabse aasan input, sabse kam kaam. Worst: sabse mushkil input, sabse zyada. Average: sab inputs par ausat (maanna padta kaunsa input kitna aam).** **Alag-alag Big O ho sakte (Best O(1), Worst O(n)).**`,
    `**Linear search (asli me, n = 1 lakh):** **pehla element: 1 kadam (best O(1)); beech ka: 50001; aakhri: 100000; maujood hi nahi: 100000 (worst O(n)); average ~n/2 = O(n).**`,
    `**Binary search (asli me):** **worst case (target sabse bada/na mile): n=16 par 5 kadam, n=1024 par 11, n=10^6 par 20 = floor(log2 n) + 1.** **Best: pehle hi mid par mil jaye: O(1).** **Worst O(log n) pakki.**`,
    `**Insertion sort (asli me, n=5000):** **pehle se sorted: sirf 4999 comparisons, 0 shifts (best O(n)).** **Random: 6,257,232 comparisons (~n²/4 = 6,250,000; average O(n²)).** **Ulta sorted: 12,497,500 (= n²/2, worst O(n²)).** **Ek hi algorithm, teen alag raftaar.** **Almost sorted data par insertion sort tez hai.**`,
    `**Quicksort (pehla element pivot) (asli me):** **sorted input par har baar sabse chhota pivot: comparisons n=5000: 12,497,500; n=10000: 49,995,000; n=20000: 199,990,000 (= n²/2, worst O(n²)), recursion depth ~n (19998!).** **Random input par n=20000: 321,125 comparisons, depth 30 (O(n log n)).** **Samay n=20000: sorted ~105 ms vs random ~1.4 ms (~75 guna).**`,
    `**Worst case se bachna (asli me quicksort):** **random pivot: sorted input par bhi 339,160 comparisons, depth 32 (n=20000).** **middle pivot: sorted par 247,248, depth 13 (par adversarial input me ab bhi toot sakta).** **Real library: [[std::sort]] introsort hai (quicksort + heap sort backup): worst O(n log n) pakka: asli me 10 lakh already-sorted 11 ms, random 75 ms.** **Kabhi pehle/aakhri element ko pivot na banao jab input sorted ho sakta.**`,
    `**Hash table (asli me):** **average O(1) lookup, worst O(n) (sab key ek bucket me).** **Asli me bucket_count ke multiples wali keys: 10000 inserts: normal 0.46 ms vs 162 ms; 20000: 0.84 vs 662 ms; 40000: 2.0 vs 2633 ms (n dugna to ~4 guna: O(n²) pura!).** **Contest me log jaan-boojh kar aisa input dete (hack): custom hash/map.** **Java 8+ HashMap ek bucket ko tree bana leta (worst O(log n)): docs; verify karo.**`,
    `**Average case kaise nikalte:** **maanna padta input ka sambhavna-vitaran (jaise sab permutations barabar sambhav).** **Quicksort random pivot: expected ~1.39 n log2 n comparisons (docs; asli me n=20000 par 333,168 vs n log2 n ~285,754: ~1.17 guna).** **Kabhi "average" ka bharosa mat karo jab koi dushman input de sakta.**`,
    `**Worst case kyon sabse zaroori:** (1) **guarantee: "time limit se zyada kabhi nahi".** (2) **judge ke tests worst case daalte (sorted, saare barabar, anti-hash).** (3) **real-time/server me ek dhimi request sab ko rok sakti.** **Isliye interview me default: worst case batao; jab alag ho to best/average bhi bolo.**`,
    `**Best case par bharosa mat:** **"mere code ka best O(1)" ek bekaar claim hai: koi bhi code kisi input par tez hota.** **Aksar Big O = worst case; Theta/Omega alag cheez (agla Big-O page me).**`,
    `**Early exit se best case:** [[for(x : a) { if(x == t) break; }]] **asli me pehle par 1 iteration, aakhir/na-mile par 100000.** **Isiliye "break wale loop" ki complexity worst se.**`,
    `**Galtiyan:** (1) **Sirf average ya best bolna.** (2) **Sorted/ulta/barabar-elements input ko test na karna.** (3) **Quicksort me pehla pivot sorted data par.** (4) **Hash table ko hamesha O(1) maanna (anti-hash).** (5) **Average ko bina maane-input-vitaran ke bolna.** (6) **Best case ko algorithm ki raftaar bata dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (n=1 lakh linear search ; n=5000 insertion sort ; n=20000 quicksort)
// linear search: best 1 | middle 50001 | worst 100000
// binary search worst: n=16 -> 5 | n=1024 -> 11 | n=1e6 -> 20   (floor(log2 n)+1)

void insSort(vector<int> a,long long& cmps){ for(int i=1;i<(int)a.size();i++){ int k=a[i],j=i-1;
  while(j>=0){ cmps++; if(a[j]>k){ a[j+1]=a[j]; j--; } else break; } a[j+1]=k; } }
// sorted: 4999 | random: 6257232 | ulta: 12497500 (n^2/2)

// quicksort pivot = pehla element
// sorted input n=20000: 199990000 comparisons, depth 19998, 105 ms
// random input         :    321125 comparisons, depth 30,    1.4 ms
// pivot = random, sorted input : 339160 comparisons, depth 32
// std::sort (introsort) 1e6 sorted: 11 ms ; random: 75 ms

// unordered_map, keys = multiples of bucket_count: 10000 -> 162 ms ; 20000 -> 662 ms ; 40000 -> 2633 ms
// normal keys: 0.46 ms ; 0.84 ms ; 2.0 ms`, note:NOTE},
  mistakes:[
    `**Sirf average ya best case bolna.** Judge aur asli system worst case (sorted, saare barabar, anti-hash) test karte hain; asli me quicksort ka sorted input ek random se ~75 guna dheema nikla.`,
    `**Hash table ko hamesha O(1) maan lena.** Average O(1) hai par worst O(n): asli me bucket-ke-multiples keys par 40000 inserts 2633 ms le gaye (normal 2 ms).`],
  quiz:[
    {q:`Worst case sabse zyada kyon dekhte?`, a:`**Guarantee deta**: "isse zyada kabhi nahi". Judge/server me worst input aa sakta (asli me sorted par quicksort ~75 guna dheema).`},
    {q:`Insertion sort ke best/average/worst?`, a:`**Best O(n)** (sorted: asli me 4999), **average O(n²)** (random ~n²/4), **worst O(n²)** (ulta: n²/2 = 12,497,500 n=5000 par).`}],
  recap:`Teen cases, linear search, binary search, insertion sort, quicksort pivot, worst se bachna (random/introsort), hash table worst, average kaise, worst kyon, best par bharosa nahi, early exit, galtiyan.`,
  can:[`Kisi bhi algorithm ke best, average, worst case bata sakte ho.`, `Worst-case input (sorted, anti-hash) pehchaan kar bachav kar sakte ho.`]},

{ i:2, slug:'amortized-analysis-arraylist-resize-o-1-amortized-per-push', icon:'repeat', title:'Amortized analysis — ArrayList resize — O(1) amortized per push',
  hook:`Kabhi-kabhi ek operation **bahut mehnga** hota par **zyadatar sasta**; to **ausat (poori sequence par)** nikalna = **amortized**. Jaise **mahine me ek baar bada bijli bill, par har din ka ausat chhota.** Asli me **vector push_back: n=40 lakh push me ek push ~6.5 ms (resize), par ausat 69 ns**; **dugna karne se kul copy ~n (1.05 per push), +1 karne se 5 lakh per push**; aur **binary counter: 10 lakh increment = 19,99,993 bit flips (< 2n).**`,
  points:[
    `**Amortized kya (galat-fehmi hatao):** **ye "average case" nahi (koi probability nahi)!** **Ye worst-case sequence ka kul kharch / operations ki ginti.** **Guarantee: kisi bhi n operations ka kul <= n x (amortized kharch).**`,
    `**Dynamic array (vector/ArrayList):** **bhar jaye to dugni badi nayi array banao, sab purana copy karo.** **Asli me vector capacity 1000 push par: 1 2 4 8 16 32 64 128 256 512 1024 (dugna).** **Un 1000 push me kul copy/move = 1023 (n=1000, 2n se kam).**`,
    `**Ek push kabhi mehnga (asli me):** **n=10 lakh push: kul 69.2 ms (~69 ns per push)**, par **sabse mehnga ek push ~1.7 ms (resize ke samay)**; n=20 lakh: 132 ms kul, worst ek ~3.2 ms; n=40 lakh: 277 ms, worst ~6.6 ms. **Sirf 21 push (10,48,576 me) resize trigger karte (aakhri 5 ki laagat: 63.8, 146, 303, 657, 1294 microseconds: har baar ~dugni).** **Baaki push O(1).**`,
    `**Hisaab (dugna karne par):** **resize par copy 1, 2, 4, 8, ... , n/2, n: jod = 2n - 1 < 2n.** **n push ka kul kaam = n (asli push) + 2n (copy) = 3n = O(n) => per push O(1) amortized.** **Asli me n=1000: 1023 copies; n=10 lakh: 10,48,575 copies (1.05 per push).**`,
    `**Growth factor ka asar (asli me simulation, kul copy):** **n=1 lakh: x2 => 1,31,071 (1.3 per push); x1.5 => 2,76,521 (2.8); +10 => 49,99,60,000 (~5000 per push!); +1 => 4,99,99,50,000 (~50,000 per push).** **n=10 lakh: x2 1.05/push, x1.5 2.1/push, +10 ~50,000/push, +1 ~5,00,000/push.** **Seekh: gunaa (multiply) se badhao, jodkar (add) nahi: jod se O(n²).**`,
    `**Asli container ka growth:** **C++ vector (libstdc++): dugna (1, 2, 4, ...).** **C++ string: capacity 30, 60, 120, ... 3840 (dugna).** **Java ArrayList (OpenJDK 21, asli me): 10, 15, 22, 33, 49, 73, 109, 163, 244, 366, 549, 823, 1234, 1851, 2776 (~1.5 guna).** **x1.5 me copy thoda zyada (2.1/push) par memory kam barbaad.** **Dono amortized O(1).**`,
    `**Binary counter (aggregate method, asli me):** **n increments me kul bit flips <= 2n.** **10 lakh increments: 19,99,993 flips (< 2,000,000), yaani ~2 per increment** (bit 0 har baar, bit 1 aadhe baar, bit 2 chauthai: n(1 + 1/2 + 1/4 ...) = 2n).`,
    `**Teen tareeke (idea):** (1) **Aggregate: kul kharch / n** (counter, vector). (2) **Accounting (credit): har sasta kaam thoda extra "credit" jama kare jo mehnge kaam ko cukata** (push par 3 sikke: 1 apna, 2 bachat jo resize me copy ke kaam aayenge). (3) **Potential function (docs; maine napa nahi): jama-bachat ka ganit.** **Interview me aggregate/accounting kaafi.**`,
    `**Multipop stack (asli me):** **push 10 lakh, beech-beech me kai pop: pops 40,221 <= pushes 10,00,000.** **Pop kabhi push se zyada nahi ho sakte, isliye n operations ka kul O(n) bhale ek pop O(n) ho: amortized O(1).** **Monotonic stack/two pointers me yahi sach.**`,
    `**Hash table rehash (asli me):** **load factor badhne par bucket ginti ~dugni: 13, 29, 59, 127, 257, 541, 1109, 2357, 5087, 10273, 20753, 42043, 85229, 172933 (1 lakh tak).** **Insert amortized O(1), par kabhi ek insert O(n) (rehash).** **Real-time me ye pause dikhta: pehle se [[reserve(n)]] ya size do.**`,
    `**Kab amortized dhokha de:** **latency chahiye (game frame, trading): ek 6 ms ka pause bhi bura.** **Tab pehle se capacity do ([[reserve]], [[new ArrayList<>(n)]]) ya incremental resize.** **Aur: shrink bhi dugna-aadha karne par thrash na kare (50% par nahi, 25% par aadha karo: docs).**`,
    `**Galtiyan:** (1) **Amortized ko average case bolna.** (2) **Ek mehnge push ko dekh kar O(n) kehna (poori sequence dekho).** (3) **Capacity +constant se badhana (O(n²)).** (4) **Latency-sensitive code me reserve na karna.** (5) **Amortized ko har operation ki guarantee maanna (sirf sequence ki).** (6) **Shrink aur grow ka thrash.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; Java ArrayList OpenJDK 21
vector<T> v; for(int i=0;i<1000;i++) v.emplace_back(i);
// capacities: 1 2 4 8 16 32 64 128 256 512 1024 ; total copies/moves = 1023 (< 2n)

// kul copy, n=1 lakh (simulation): x2 -> 131071 | x1.5 -> 276521 | +10 -> 499960000 | +1 -> 4999950000
// push_back n=10 lakh : kul 69 ms (69 ns/push) ; sabse mehnga ek push ~1.7 ms ; resize sirf 21 baar

// binary counter: 10 lakh increments -> bit flips 1999993 (< 2n)
unsigned long long x=0; long long flips=0;
for(long long i=0;i<1000000;i++){ unsigned long long y=x^(x+1); flips+=__builtin_popcountll(y); x++; }

// Java ArrayList growth: 10 15 22 33 49 73 109 163 244 366 549 ...  (~1.5x)
// multipop stack: pushes 1000000, pops 40221  (pops <= pushes)
// unordered_map rehash buckets: 13 29 59 127 257 541 1109 2357 5087 10273 20753 ...`, note:NOTE},
  mistakes:[
    `**Amortized O(1) ko average case ya har push ki guarantee samajhna.** Asli me kul 10 lakh push 69 ms (O(1)/push) par ek push ~1.7 ms laga; guarantee poori sequence par hai.`,
    `**Capacity ko har baar sthir miqdar (+10 ya +1) se badhana.** Asli me 1 lakh push par +10 ne ~5000 copies/push (kul 49,99,60,000) kiye jabki dugna ~1.3; gunaa se badhao.`],
  quiz:[
    {q:`Vector push_back amortized O(1) kyon?`, a:`Resize par copy 1+2+4+...+n/2 < 2n, to n push ka kul ~3n = O(n); per push O(1) (asli me 1000 push par 1023 copies).`},
    {q:`Amortized aur average case me fark?`, a:`**Average me input ka vitaran maana jaata; amortized worst-case sequence ka kul kharch / ginti** (koi probability nahi).`}],
  recap:`Amortized kya, dynamic array, ek push mehnga, 2n hisaab, growth factor (x2 vs +1), asli containers ka growth, binary counter, 3 tareeke, multipop stack, rehash, kab dhokha, galtiyan.`,
  can:[`Vector/ArrayList ka O(1) amortized push hisaab se samjha sakte ho.`, `Latency-sensitive jagah reserve se mehnge resize bacha sakte ho.`]},

{ i:3, slug:'space-complexity-call-stack-space-for-recursion-auxiliary-vs-total', icon:'cpu', title:'Space complexity — call stack space for recursion, auxiliary vs total',
  hook:`Samay ke saath **jagah (memory)** bhi gino: **kitni extra jagah chahiye jab input n ho.** Jaise **ek kamre me kitni almari rakhne ki jagah.** **Auxiliary = input ke upar jo extra lagi; total = input + auxiliary.** **Recursion ka stack bhi jagah hai (chhupi hui)!** Asli me **har frame ~32-48 bytes, 1 lakh gehrai = ~4.7 MB**, **set me har element 48 bytes (vector me 4)**, aur **merge sort ko n ka tmp array chahiye.**`,
  points:[
    `**Space complexity kya:** **extra memory ka Big O (n ke saath kaise badhti).** **Auxiliary space = input ko chhodkar jo algorithm banata/maanga; total space = input + auxiliary.** **Interview me aksar "auxiliary" (ya space jo aapne use kiya) poochte: batao kya maan rahe ho.**`,
    `**O(1) space (in-place):** **chhote variables: i, j, sum.** **Asli me [[reverse(v.begin(), v.end())]] 50 lakh ints par RSS badhna ~0 MB (O(1) aux); jabki [[vector w(v.rbegin(), v.rend())]] ki copy +19 MB (O(n)).** **Two pointers, swap, XOR trick me aksar O(1).**`,
    `**O(n) space:** **n size ka array/map/copy.** **Asli me (RSS napa):** [[vector<int>]] 10 lakh = 4.1 byte/element (**total 4 MB**); [[deque<int>]] 4.3 byte/elem; **[[list<int>]] 32.1 byte/elem (payload 4)**; **[[set<int>]] 48.1 byte/elem**; **[[map<int,int>]] 48.1 byte/entry (payload 8)**; **[[unordered_set<int>]] 43.7 byte/elem**; **[[unordered_map<int,int>]] 43.7 byte/entry**. **Big O same O(n), par constant 10 guna: bade n par memory limit (256 MB) yahin tootti.**`,
    `**O(n²) space:** **n x n table (DP, adjacency matrix).** **Asli me 3000 x 3000 int = 34 MB (RSS +34 MB).** **n=10^5 par 10^10 int = 40 GB: nahi chalta.** **Graph me adjacency list O(V + E) behtar.**`,
    `**Recursion ka call stack (asli me):** **har call ek stack frame (return pata, parameters, local) leti.** [[sumRec(n)]] (**-O0**) **n=1000 par ~48,043 bytes = ~48 byte per frame; n=1 lakh par ~4,800,043 bytes (~4687 KB).** **Gehrai d => stack O(d) space.** **Linear recursion f(n)=f(n-1)+1: O(n) space; binary-search recursion: O(log n); DFS: O(gehrai); merge sort recursion: O(log n) stack.**`,
    `**Stack ki seema (asli me):** [[ulimit -s]] = **8192 KB (8 MB)**. **-O0 par seedhi recursion f(n) = 1 + f(n-1): n=2,50,000 theek, n=3,00,000 par crash (segfault): ~8 MB / ~32 byte = ~2.6 lakh gehrai.** **-O2 par wahi n=10^8 par bhi chala (compiler ne recursion ko loop bana diya, stack ~0)**; **par ye optimization pakki nahi (judge/flags/dusre compiler me alag): recursion par bharosa mat karo, gehrai ~10^5 se upar loop/apna stack.** **Java me default stack par ~10^4 (pichhle Java recursion page).**`,
    `**Auxiliary ko jodna (asli me merge sort):** **10 lakh ints: merge ke liye tmp array n ints (4 MB) = O(n) auxiliary; saath me recursion stack O(log n); kul auxiliary O(n).** **Element-moves 1,99,51,424 (~n log n) par extra jagah O(n).** **Quicksort in-place: O(log n) stack average (par worst n: sorted input par depth 19998).**`,
    `**Time-space tradeoff:** **zyada jagah de kar samay bachao: hash set (O(n) space) se Two Sum O(n) vs brute O(1) space par O(n²).** **Memoization: O(n) table se fib(40) 591 ms se ~33 microseconds (Java page).** **Kabhi ulta: kam jagah, zyada samay (in-place sort).**`,
    `**Input ki jagah gino ya nahi:** **"auxiliary" me input nahi; "total" me hai.** **Output ki jagah (jaise n size ka answer list): kabhi gino (O(n)), kabhi nahi: interview me poochho.** **Jab fn input ko badal (in-place) de to bhi batao.**`,
    `**Hidden jagah:** (1) **recursion stack.** (2) **string/substr copy (har [[substr]] naya).** (3) **hash map ka overhead (10x).** (4) **Java me boxed Integer (16+ byte each).** (5) **vector ka extra capacity (zyada se 2x).** **Isliye "O(n)" bolne se pehle constant bhi dekho.**`,
    `**Memory kaise napein (docs/asli):** **Linux par [[/proc/self/status]] ka VmRSS (jo maine use kiya), [[valgrind --tool=massif]] / heap profiler (docs; maine nahi chalaya).** **Java: [[Runtime.totalMemory() - freeMemory()]] (pichhla page).**`,
    `**Galtiyan:** (1) **Recursion stack ko space me na ginna.** (2) **O(n) ko "kam" maan lena (set 48 byte/elem).** (3) **Input aur auxiliary ko milana bina bataye.** (4) **n² table bade n par.** (5) **Gehri recursion par compiler optimization ka bharosa.** (6) **Output ki jagah ka ullekh na karna.** (7) **Space bachane me samay ko barbaad (ya ulta) bina tolke.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 (RSS: /proc/self/status VmRSS ; 10 lakh elements, alag-alag process)
// vector<int> 4.1 B/elem | deque 4.3 | list 32.1 | set 48.1 | map 48.1 | unordered_set 43.7 | unordered_map 43.7
// 3000x3000 int (O(n^2) space): +34 MB
// reverse in-place (O(1) aux): +0 MB ; reversed copy (O(n) aux): +19 MB (50 lakh ints)

long long sumRec(long long n){ char probe; if(n==0){ low=&probe; return 0; } return n+sumRec(n-1); }
// -O0: n=1000 -> ~48 byte/frame ; n=1 lakh -> ~4.7 MB stack  => O(n) space
// ulimit -s = 8192 KB ; f(n)=1+f(n-1): -O0 n=250000 ok, n=300000 crash ; -O2 n=1e8 ok (compiler ne loop bana diya)

void mergeSort(vector<int>& a,vector<int>& tmp,int l,int r){   // tmp = n ints (O(n) auxiliary)
  if(r-l<=1) return; int m=(l+r)/2; mergeSort(a,tmp,l,m); mergeSort(a,tmp,m,r);
  merge(a.begin()+l,a.begin()+m,a.begin()+m,a.begin()+r,tmp.begin()+l); copy(tmp.begin()+l,tmp.begin()+r,a.begin()+l); }
// quicksort sorted input: recursion depth 19998 (n=20000) => O(n) stack worst`, note:NOTE},
  mistakes:[
    `**Recursion ke stack ko space me na ginna.** Asli me har frame ~48 byte tha aur 1 lakh gehrai ~4.7 MB stack khaati; linear recursion O(n) space hai bhale koi array na ho.`,
    `**O(n) space ko "chhota" maan lena.** Asli me set/map me har element ~48 byte aur unordered ~44 byte tha (vector me 4): 10 lakh me 40+ MB, memory limit jaldi tootti hai.`],
  quiz:[
    {q:`Auxiliary aur total space me fark?`, a:`**Auxiliary: input ke alawa extra jagah. Total: input + auxiliary.** Merge sort: auxiliary O(n) (tmp array), in-place reverse: O(1).`},
    {q:`Recursion ki space complexity?`, a:`**Gehrai x har frame ka size**: linear recursion O(n), binary-search recursion O(log n). Asli me ~48 byte/frame, 1 lakh gehrai ~4.7 MB.`}],
  recap:`Space kya, O(1)/O(n)/O(n²) space, asli memory per element, recursion call stack, stack ki seema (-O0 vs -O2), merge sort auxiliary, time-space tradeoff, input/output ki jagah, hidden jagah, napna, galtiyan.`,
  can:[`Kisi algorithm ki auxiliary aur total space bata sakte ho (recursion stack ke saath).`, `Container ka asli memory kharcha samajh kar sahi chunav kar sakte ho.`]},
];
