// Stage 4.2 · Chapter c4-2-1 Time & Space Complexity · topics 4-6
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; "operations ki ginti" machine se alag aur pakki hai, ms wale numbers aapki machine par alag aayenge.';
module.exports = [
{ i:4, slug:'common-complexities-hashmap-o-1-avg-treemap-o-log-n-array-sort-o-n-log-n', icon:'table', title:'Common complexities — HashMap O(1) avg, TreeMap O(log n), array sort O(n log n)',
  hook:`Interview me **"is data structure ka operation kitne ka?"** ratne ki cheez nahi, **samajhne ki cheez** hai. Asli me **n=8 lakh par 8 lakh lookups: unordered_map 41 ms, binary search (sorted vector) 144 ms, std::map 770 ms**; **sort 67 ms**; **vector me aage insert 80,000 par 302 ms vs deque 0.14 ms**; aur **sort + two pointers pair-sum 0.58 ms vs nested 28 ms.**`,
  points:[
    `**Array/vector:** **index access O(1); end me push amortized O(1); aage/beech me insert/erase O(n); search (unsorted) O(n); sorted me binary search O(log n).** **Asli me aage insert: n=20000: vector 12.9 ms vs deque 0.02 ms; 40000: 69 vs 0.07; 80000: 302 ms vs 0.14 ms (vector n dugna par ~4 guna: O(n²) kul).**`,
    `**Linked list:** **head par insert/delete O(1), kisi node tak pahunchna O(n), index nahi.** **Cache ki wajah se vector aksar behtar (pichhle C++ aur Java pages: LinkedList.get(i) 50k par 1203 ms vs ArrayList 4 ms).**`,
    `**Hash table (unordered_map / HashMap / HashSet):** **insert, find, erase: average O(1); worst O(n) (anti-hash).** **Asli me 8 lakh lookups ~41 ms (n=8 lakh) aur n dugna par ~dugna (3.2, 8.8, 19.6, 41 ms: n = 1, 2, 4, 8 lakh): O(1) per lookup.** **Order tay nahi; range query nahi.**`,
    `**Balanced BST (std::map/set, Java TreeMap/TreeSet):** **insert, find, erase O(log n) hamesha (worst bhi).** **Sorted order, floor/ceiling, range sab milta.** **Asli me 8 lakh lookups ~770 ms (n=1 lakh: 31 ms, 2 lakh: 100, 4 lakh: 284, 8 lakh: 770: n log n jaisa badhna).** **Hash se ~19 guna dheema (pointer chase, cache miss).** **Memory bhi ~48 byte/entry.**`,
    `**Sorted vector + binary search (asli me):** **8 lakh lookups ~144 ms (hash ke 3.5 guna, map ke 5 guna tez).** **Static data ho (baar-baar badalta nahi) to sort + binary search sabse sasta-aur-tez.** **Badalta rahe to insert O(n).**`,
    `**Sorting:** **comparison sort ka lower bound O(n log n) (docs, teen choti line me proof nahi).** **std::sort / Collections.sort / Arrays.sort: O(n log n).** **Asli me n = 1, 2, 4, 8 lakh: 7.4, 16.3, 32.4, 67 ms (~dugna+: n log n).** **Counting/radix sort chhote integer range par O(n + k) (docs).** **Almost sorted par insertion sort O(n).**`,
    `**Heap / priority_queue:** **push, pop O(log n); top O(1); heapify (ek saath banana) O(n).** **Asli me n = 1, 2, 4, 8 lakh push+pop sab: 11.6, 25.1, 54.5, 119 ms (n log n).** **Top-K, Dijkstra, merge K lists.**`,
    `**Stack/queue/deque:** **push/pop/front O(1) (array ya deque par).** **Java ArrayDeque aur C++ deque: dono siron par O(1).**`,
    `**String ke kaam:** **length O(1) (C++/Java), compare O(min(len)), concat O(len), substr O(len) (copy).** **Asli me substr(n/2) x2000: n = 1, 2, 4 lakh par 3.4, 6.4, 11.6 ms (n ke saath linear).** **Loop me [[s = s + c]] O(n²) (pichhla string page).**`,
    `**Graph/DP ke aam:** **BFS/DFS O(V + E); Dijkstra (heap) O((V + E) log V); DP table: states x har state ka kaam; adjacency matrix O(V²) space.** **Aage ke chapters me.**`,
    `**Do tareeke ek problem ke (asli me pair-sum):** **n=8000: nested loops ~28.4 ms (O(n²)); sort + two pointers ~0.58 ms (O(n log n)).** **n=2000: 1.60 ms vs 0.10; n=4000: 6.6 vs 0.27.** **Seekh: sort/hash lagakar ek power ghatao.**`,
    `**Java vs C++ (nam, complexity same):** **HashMap/unordered_map O(1) avg; TreeMap/map O(log n); ArrayList/vector; ArrayDeque/deque; PriorityQueue/priority_queue.** **Java HashMap bahut collision par ek bucket tree me badal leta (worst O(log n)); C++ unordered_map nahi.**`,
    `**Galtiyan:** (1) **Hash ko hamesha O(1) maanna (anti-hash).** (2) **Map ko hash jaisa tez maanna (asli me ~19 guna dheema).** (3) **vector me aage/beech me baar-baar insert.** (4) **Sorted data par bhi linear search.** (5) **Complexity ratna, constant na dekhna.** (6) **Unordered par floor/ceiling/range chahna.** (7) **Sort ka lower bound na jaanna aur O(n) sort ka sapna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n = 1, 2, 4, 8 lakh ; har baar n lookups
// unordered_map : 3.2   8.8   19.6   41.3 ms     O(1) avg
// map           : 31    99.7  283.8  769.5 ms     O(log n)
// binary_search(sorted vector) : 12.4  30.8  61.8  143.7 ms
// sort          : 7.4   16.3  32.4   67.0 ms      O(n log n)
// heap push+pop : 11.6  25.1  54.5   118.8 ms     O(log n) per op
// aage insert n=20000/40000/80000 : vector 12.9/69/302 ms ; deque 0.02/0.07/0.14 ms

// pair-sum n=8000: nested O(n^2) 28.4 ms ; sort + two pointers O(n log n) 0.58 ms
vector<int> s=v; sort(s.begin(),s.end()); int i=0,j=n-1;
while(i<j){ int sum=s[i]+s[j]; if(sum==target){ i++; j--; } else if(sum<target) i++; else j--; }

// substr(n/2) x2000: n=1/2/4 lakh -> 3.4 / 6.4 / 11.6 ms   (O(n) copy)`, note:NOTE},
  mistakes:[
    `**std::map ya TreeMap ko hash jaisa tez maan lena.** Asli me 8 lakh lookups map ~770 ms aur unordered_map ~41 ms the; sorted order ya range chahiye tabhi map lo.`,
    `**vector ya ArrayList me aage baar-baar insert karna.** Har insert O(n) hai: asli me 80,000 aage-inserts 302 ms (deque 0.14 ms); deque/ArrayDeque ya ulta bharke reverse.`],
  quiz:[
    {q:`HashMap aur TreeMap me kab kaunsa?`, a:`**HashMap: O(1) avg, order nahi.** **TreeMap: O(log n) hamesha, sorted + floor/ceiling/range.** Asli me 8 lakh lookups 41 ms vs 770 ms.`},
    {q:`Comparison sorting ki best possible complexity?`, a:`**O(n log n)** (lower bound). Asli me n dugna par samay ~dugna+: 7.4, 16.3, 32.4, 67 ms.`}],
  recap:`Array/vector, linked list, hash table, balanced BST, sorted vector + binary search, sorting, heap, stack/queue/deque, string, graph/DP, do tareeke pair-sum, Java vs C++, galtiyan.`,
  can:[`Har common data structure aur sort ki complexity bata sakte ho.`, `Kaam ke hisaab se sahi structure (hash, map, sorted vector, deque) chun sakte ho.`]},

{ i:5, slug:'analyzing-nested-loops-recursive-relations-master-theorem-overview', icon:'calc', title:'Analyzing nested loops, recursive relations — Master Theorem overview',
  hook:`Code padhkar complexity nikalne ke **do hunar**: **loops ko ginna** aur **recursion ko recurrence (T(n) = ...) me badalna.** **Master Theorem = recurrence ka "tayyar nuskha".** Asli me **10 tarah ke loops ki ginti**, **9 recurrences ki ginti sahi formula se mili (merge sort n=2^20 par 20971520 = n log2 n)**, aur **Master theorem ke teeno case.**`,
  points:[
    `**Loop ginne ka niyam:** **kul kaam = (outer ginti) x (inner ginti), jab inner outer par nirbhar ho to jodkar (sum) dekho.** **Pehle ek se ginti likho, phir Big O.**`,
    `**Asli ginti (n=1000 | n=2000 | n dugna par badhna):** **[[for i<n, for j<n]]: 10,00,000 | 40,00,000 | x4.00 => O(n²).** **[[for i<n, for j<i]]: 4,99,500 | 19,99,000 | x4.00 => O(n²) (n²/2, aadha par wahi class).** **[[for i<n, for j=1; j<n; j*=2]]: 10,000 | 22,000 | x2.20 => O(n log n).** **[[for i=1; i<n; i*=2]] (akela): 10 | 11 | x1.10 => O(log n).**`,
    `**Aur loops (asli me):** **[[for i*=2, inner j<i]]: 1023 | 2047 | x2.00 => O(n) (geometric: 1+2+4+...+n/2 = n-1).** **[[for(i=n; i>0; i/=2) for(j<i)]]: 1994 | 3994 | x2.00 => O(n) (~2n).** **Teen nested (n=100 | 200): 10,00,000 | 80,00,000 | x8.00 => O(n³).** **Do loop ek ke baad ek: 2000 | 4000 | x2 => O(n) (jodo: 2n).** **[[j += i]] harmonic (j=i; j<n; j+=i): 8053 | 17498 | x2.17 => O(n log n) (n(1 + 1/2 + 1/3 + ...) = n ln n).** **[[for j*j<n]] inner: 32,000 | 90,000 | x2.81 => O(n sqrt n).**`,
    `**Trick: "n + n/2 + n/4 + ..." = O(n)** (geometric badhta nahi), **par "n + n + n + ... (log n baar)" = n log n.** **Asli me [[i/=2]] wale loop ke do roop: pehle (inner i tak) O(n), doosra (inner n tak) O(n log n).**`,
    `**Do alag input (n aur m):** [[for i<n, for j<m]] = **O(n x m)** (asli me n=300, m=200: 60,000), O(n²) nahi. **Alag-alag loops me O(n + m).**`,
    `**Recursion ko recurrence me likhna:** **T(n) = (kitni baar khud ko bulaya) x T(chhota input) + (har call ka apna kaam).** **Misaal: merge sort T(n) = 2T(n/2) + n.**`,
    `**Asli recurrences (ginti, formula se milan):** **T(n)=2T(n/2)+1: calls n=1024: 2047 = 2n-1 => O(n).** **T(n)=2T(n/2)+n (merge sort): n=1024: 10240; n=2^20: 20,971,520 = n log2 n bilkul => O(n log n).** **T(n)=T(n/2)+1 (binary search): n=2^20: 21 = log2 n + 1 => O(log n).** **T(n)=T(n-1)+1: O(n). T(n)=T(n-1)+n: n=1000: 500,500 = n(n+1)/2 => O(n²).**`,
    `**Ghatne wali (n-1) recursion exponential bhi (asli me):** **T(n)=2T(n-1)+1: n=10: 2047, n=20: 2,097,151, n=25: 67,108,863, n=30: 2,147,483,647 = 2^(n+1) - 1 => O(2ⁿ).** **fib(n) ke calls: n=10: 177, 20: 21,891, 30: 2,692,537, 35: 29,860,703 ~ O(1.618ⁿ) (phi^n se ~1.4 guna).** **Memo lagao: fib(35) ke calls 69 = 2n-1 (O(n)).** **Fark: n/2 (log) vs n-1 (linear ya exponential).**`,
    `**Recursion tree (soch):** **levels x har level ka kaam.** **Merge sort: log n levels, har level par kul n kaam => n log n.** **T(n)=2T(n-1)+1: 2^k nodes level k par => ~2^n.** **Pehle picture, phir formula.**`,
    `**Master Theorem (form: T(n) = a T(n/b) + f(n), a >= 1, b > 1):** **c = log_b(a) (kitni badi "ped ki patti" ginti) ko f(n) se tolo.** **Case 1: f(n) = O(n^(c-eps)) (patte bhaari) => T = Theta(n^c).** **Case 2: f(n) = Theta(n^c) (barabar) => T = Theta(n^c log n).** **Case 3: f(n) = Omega(n^(c+eps)) (jad bhaari, regularity ke saath) => T = Theta(f(n)).** **Seedhe isi se sab ginti ke sawal.**`,
    `**Asli jaanch (har case):** **Case 1: 4T(n/2)+n: c=2, f=n chhota: T ~ n²: n=1024 par 2,096,128 = 2n²-n ✓ (n² class).** **Case 2: 2T(n/2)+n: c=1, f=n barabar: T = n log n: 20,971,520 ✓.** **Case 3: 2T(n/2)+n²: c=1, f=n² bada: T ~ f: n=1024 par 2,096,128 ≈ 2n² ✓ (Theta(n²)).** **Karatsuba 3T(n/2)+n: c=log2(3)=1.585: n=4096 par 1,586,131; n^1.585 = 531,441: ratio 2.98 (sthir) ✓ Theta(n^1.585).** **Strassen 7T(n/2)+n²: c=log2(7)=2.807: ratio 2.33 sthir ✓.** **Ratio sthir rehna = class sahi.**`,
    `**Master theorem kahan nahi chalta:** **T(n) = T(n-1) + ... (n/b nahi).** **a ya b sthir nahi, f(n) bahut ulta-seedha (n log n type "gap" cases), ya ghatne wali alag-alag size (T(n/3)+T(2n/3)) — akra-bazzi/recursion tree (docs).** **T(n) = 2T(n-1) + 1 par Master nahi: tree se 2^n.**`,
    `**Galtiyan:** (1) **Inner loop ki seema ko outer se alag samajhna (j<i ko n maan lena: sahi class par, par j*=2 jaise me galat).** (2) **i/=2 me geometric jod ko n log n bolna.** (3) **n aur m ko ek n.** (4) **T(n-1) type recursion par Master lagana.** (5) **Case chunne me log_b(a) ki jagah a use karna.** (6) **Recursion me har call ka apna kaam (f(n)) bhoolna.** (7) **Formula yaad karke, ginti se jaanch na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 : loop iterations (n=1000 | n=2000 | badhna)
// for i<n, for j<n                : 1000000 | 4000000 | x4.00   O(n^2)
// for i<n, for j<i                :  499500 | 1999000 | x4.00   O(n^2)
// for i<n, for(j=1;j<n;j*=2)      :   10000 |   22000 | x2.20   O(n log n)
// for(i=1;i<n;i*=2)               :      10 |      11 | x1.10   O(log n)
// for(i*=2){ for(j<i) }           :    1023 |    2047 | x2.00   O(n)
// 3 nested (n=100|200)            : 1000000 | 8000000 | x8.00   O(n^3)
// for j+=i (harmonic)             :    8053 |   17498 | x2.17   O(n log n)

long long msort(long long n){ if(n<=1) return 0; return msort(n/2)+msort(n-n/2)+n; }   // T=2T(n/2)+n
// msort(2^20) = 20971520 = n*log2(n) ; T=2T(n-1)+1 n=30 -> 2147483647 = 2^(n+1)-1
// Master: a T(n/b)+f(n), c=log_b(a)
//  4T(n/2)+n   : c=2 , f chhota  -> n^2           (n=1024: 2096128)
//  2T(n/2)+n   : c=1 , f barabar -> n log n       (n=2^20: 20971520)
//  2T(n/2)+n^2 : c=1 , f bada    -> n^2           (n=1024: 2096128)
//  3T(n/2)+n   : c=1.585          -> n^1.585      (ratio 2.98 sthir)
//  7T(n/2)+n^2 : c=2.807          -> n^2.807      (ratio 2.33 sthir)`, note:NOTE},
  mistakes:[
    `**Geometric jod wale loop ko O(n log n) bolna.** [[for(i=1; i<n; i*=2) for(j<i)]] asli me n=2000 par 2047 (O(n)) deta hai; log n baar poora n wala loop hi n log n hai.`,
    `**T(n) = T(n-1) + ... ya T(n) = 2T(n-1) + 1 par Master theorem lagana.** Wo sirf n/b (b > 1) wale recurrence ke liye hai; 2T(n-1)+1 asli me 2^(n+1)-1 nikla (n=30 par 2,147,483,647).`],
  quiz:[
    {q:`Merge sort ka recurrence aur uska hal?`, a:`**T(n) = 2T(n/2) + n**; Master case 2 (c = log2 2 = 1, f(n) = n barabar) => **Theta(n log n)**. Asli me n=2^20 par ginti 20,971,520 = n log2 n.`},
    {q:`Master theorem ke teen case?`, a:`**c = log_b(a) se f(n) ki tulna:** f chhota => n^c; barabar => n^c log n; f bada => f(n).`}],
  recap:`Loop ginne ka niyam, 10 loops ki asli ginti, geometric vs n log n, do input (n, m), recurrence likhna, asli recurrences, T(n-1) exponential, recursion tree, Master theorem (3 case), asli jaanch, seemayein, galtiyan.`,
  can:[`Nested loops ki ginti nikal kar Big O bata sakte ho.`, `Recurrence likh kar Master theorem se (ya recursion tree se) hal kar sakte ho.`]},

{ i:6, slug:'interview-what-is-the-time-and-space-complexity-of-this-code', icon:'help', title:'Interview: What is the time and space complexity of this code?',
  hook:`Interview ka sabse aam sawal. **Seedha "O(n)" mat bol do; ek dhaancha follow karo**, jaise **doctor pehle lakshan sunta, phir jaanch, phir nidaan.** Neeche **12 asli code-snippets ki ginti (jo maine chala kar napi)**, **ek 6-step plan**, **checklist**, aur **zubani jawab ka dhaancha.**`,
  points:[
    `**6-step plan (har baar yahi):** (1) **Input ka size kya? Naam do (n, m, string ki lambai).** (2) **Har loop/recursion ki ginti likho.** (3) **Andar ke call ki laagat jodo (sort O(n log n), substr O(n), map O(1)).** (4) **Nested = guna, ek ke baad ek = jod.** (5) **Bada pad rakho, constant/chhote hatao.** (6) **Space alag: extra memory + recursion stack.** **Aakhir me worst case bolo, aur best/average agar alag ho.**`,
    `**Checklist (bolne se pehle):** [ ] **n aur m alag?** [ ] **loop me break/early exit (worst par kya)?** [ ] **loop ke andar library call (substr, sort, insert(begin), +)?** [ ] **recursion: branching x depth, memo hai?** [ ] **hash worst case?** [ ] **space: recursion stack, naya array/string?** [ ] **input badla (in-place)?**`,
    `**Snippet 1: [[for i<n: s = s + 'a']] (string loop me jodna):** **asli me n=50000: copy hue akshar 1,250,025,000 (~n²/2).** **Time O(n²), space O(n).** **Fix: [[s += 'a']] / StringBuilder => O(n).**`,
    `**Snippet 2: [[while (n > 1) n /= 2]]:** **asli me n=2^20: 20 iterations.** **Time O(log n), space O(1).**`,
    `**Snippet 3: [[for(i=1; i<n; i*=2) for(j<n)]]:** **asli me n=4096: 49,152 = n log2 n.** **Time O(n log n), space O(1).**`,
    `**Snippet 4: seedhi [[fib(n)]] (do recursive call) vs memo:** **asli me fib(35): calls 29,860,703 (O(2ⁿ), ~1.6ⁿ) vs memo calls 69 = 2n-1 (O(n)).** **Space: seedhi O(n) stack (gehrai n), memo O(n) table + O(n) stack.**`,
    `**Snippet 5: [[for x in a { if x == t break }]] (early exit):** **asli me target pehle par 1 iteration, aakhir/absent par 100000.** **Worst O(n), best O(1). Space O(1).**`,
    `**Snippet 6: [[sort(a)]] phir ek pass:** **asli me n=10 lakh: comparator calls 24,200,959 (n log2 n = 19,931,568 ka ~1.21 guna).** **Time O(n log n) + O(n) = O(n log n); space sort ke hisaab se O(log n) ya O(n) (docs: introsort stack O(log n); merge-based O(n)).**`,
    `**Snippet 7: hash set me n elements:** **asli me n=10 lakh: size 1,000,000, buckets 1,447,153.** **Time O(n) average (har insert O(1)), worst O(n²) (anti-hash). Space O(n) (asli me ~44 byte/elem).**`,
    `**Snippet 8: [[for i<n, for j<m]]:** **asli me n=300, m=200: 60,000 = n x m.** **O(n x m) (O(n²) nahi); space O(1).**`,
    `**Snippet 9: [[f(n) = f(n-1) + ...]] (linear recursion):** **asli me n=5000 par max depth 5000.** **Time O(n), space O(n) (call stack).** **Fix/note: loop me O(1).**`,
    `**Snippet 10: [[for i<n: t = s.substr(i)]]:** **asli me n=20000: copy hue akshar 200,010,000 = n(n+1)/2.** **Time O(n²) (har substr O(n)), space O(n).** **Snippet 11: [[while(!v.empty()) v.erase(v.begin())]]:** **asli me n=20000: element moves 199,990,000 = n(n-1)/2.** **Time O(n²), space O(1).** **Fix: peeche se hatao ya deque.**`,
    `**Snippet 12: [[for i=n/2..n, for(j=2; j<n; j*=2)]]:** **asli me n=1000: 4500 = (n/2) x log2 n.** **O(n log n).** **Lesson: n/2 ek sthir guna hai, hatao.**`,
    `**Zubani jawab ka dhaancha (hindi/angrezi dono):** **"Is code me ek bahari loop n baar chalta; har baar andar [kya]. Isliye time **O(...)**. Auxiliary space **O(...)** kyonki [array/stack/map]. Worst case [kab]; best case [kab]." Phir "Isse behtar: [hash/sort + two pointers/memo] se time O(...), space O(...)".** **Bolne ka tarika: pehle jawab, phir kyon, phir behtar.**`,
    `**Follow-up sawal jo aate:** **"Space kam kar sakte?" (in-place, two pointers).** **"Time kam kar sakte?" (hash, sort, memo, binary search).** **"Worst input kya?" (sorted, saare barabar, anti-hash).** **"Amortized?" (vector push).** **"n=10^6 par chalega?" (10^8 ops/sec andaza).**`,
    `**Galtiyan:** (1) **Seedha "O(n)" bol dena bina ginne.** (2) **Library call ki laagat na jodna (substr, erase(begin), +).** (3) **n aur m ko ek karna.** (4) **Recursion ka stack space bhoolna.** (5) **Sirf best/average bolna.** (6) **Hash ko O(1) bina worst ke.** (7) **Behtar tareeka (optimization) na batana.** (8) **Bina ginti ke sirf yaadasht par bharosa.**`
  ],
  code:{demo:false, src:`// 12 snippet, asli g++ 13.3 par ginti (n/m jo likha hai)
// 1  s = s + 'a'           n=50000 : 1250025000 copies   O(n^2)  space O(n)   -> s += 'a' : O(n)
// 2  while(n>1) n/=2       n=2^20  : 20 iterations       O(log n) space O(1)
// 3  i*=2 ; j<n            n=4096  : 49152 = n log2 n    O(n log n)
// 4  fib(35) plain 29860703 calls O(2^n) | memo 69 calls (2n-1) O(n)
// 5  loop with break       best 1 | worst 100000          O(n) worst, O(1) best
// 6  sort + pass           n=1e6   : 24200959 compares   O(n log n)
// 7  unordered_set n=1e6   buckets 1447153               O(n) avg, space O(n)
// 8  i<n, j<m              300*200 = 60000                O(n*m)
// 9  f(n)=f(n-1)+..        n=5000  : depth 5000           time O(n), space O(n) stack
// 10 s.substr(i) in loop   n=20000 : 200010000 chars      O(n^2)
// 11 v.erase(v.begin())    n=20000 : 199990000 moves      O(n^2)   -> deque / peeche se
// 12 i=n/2..n ; j*=2       n=1000  : 4500 = (n/2) log2 n  O(n log n)`, note:NOTE},
  mistakes:[
    `**Seedha "O(n)" bol dena bina loop ke andar ki library call ginne.** Asli me s.substr(i) aur v.erase(v.begin()) har baar O(n) nikle, kul O(n²) (n=20000 par 20 karod kadam).`,
    `**Recursion ya naya array/string ki space bhoolna.** Linear recursion asli me depth 5000 par O(n) stack use karti hai; space alag se batao.`],
  quiz:[
    {q:`Snippet: for i<n: t = s.substr(i). Time aur space?`, a:`**Time O(n²)** (har substr O(n) copy; asli me n=20000 par 200,010,000 akshar), **space O(n)** (ek copy). Fix: index/view se kaam.`},
    {q:`Complexity bolne ka dhaancha?`, a:`**Input ka naam -> loops/recursion ki ginti -> andar ki library laagat -> nested guna, sequential jod -> bada pad -> space (extra + stack) -> worst case, aur behtar tareeka.**`}],
  recap:`6-step plan, checklist, 12 snippet ki asli ginti (string +, log loop, n log n, fib vs memo, break, sort, hash, n x m, recursion stack, substr, erase, n/2), zubani dhaancha, follow-up, galtiyan.`,
  can:[`Kisi bhi snippet ki time aur space complexity dhaanche ke saath bata sakte ho.`, `Behtar tareeka (hash, sort, memo, deque) batakar follow-up sambhal sakte ho.`]},
];
