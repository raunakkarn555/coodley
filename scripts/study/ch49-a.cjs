// Stage 4.2 · Chapter c4-2-2 Two Pointers & Sliding Window · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; steps/ops ki ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'two-pointers-opposite-ends-left-right-sorted-array', icon:'repeat', title:'Two pointers — opposite ends: left/right (sorted array)',
  hook:`Do ungliyan, **ek shuru par, ek aakhir par**, beech ki taraf badhti hain: jaise **kitaab ke dono kinaare se ek saath padhna.** Asli me **sorted array me pair-sum: n=16000 par brute 12,79,92,000 kadam (66.8 ms) vs two pointers sirf 15,999 kadam (0.0146 ms).**`,
  points:[
    `**Idea:** **left = 0, right = n-1.** **Har kadam par dekho aur ek pointer ek jagah khisko** (left aage ya right peeche). **Kabhi peeche nahi lautte, isliye kul kadam <= n.**`,
    `**Shart: array SORTED ho (ya sort kar lo).** **Sorted hone se hi ek kadam me pata chalta hai kaunsa pointer hilana hai.** **Asli me unsorted par yahi loop 5000 me se 948 random jaanch me galat jawab diya.**`,
    `**Pair-sum template:** @@while (l < r) { s = a[l] + a[r]; if (s == t) ...; else if (s < t) l++; else r--; }@@ **sum chhota => left bada karo; bada => right chhota karo.** **Dono taraf se sahi hissa kabhi nahi chhootta.**`,
    `**Sahi kyon (bahas ka dhaancha):** **agar s < t, to a[l] ke saath koi bhi right se chhota-ya-barabar a[r'] sum t se chhota hi hoga, isliye l is index par kabhi jawab nahi bana sakta, usko hata do.** **Yehi "ek jagah hatana" kadam-kadam par.**`,
    `**Asli kadam-ginti (sorted, target absent = worst case):** **n=2000: brute 19,99,000 vs 1,999; n=4000: 79,98,000 vs 3,999; n=8000: 3,19,96,000 vs 7,999; n=16000: 12,79,92,000 vs 15,999.** **Time brute 1.00, 4.01, 16.06, 66.84 ms (n dugna par ~4 guna: O(n²)); two pointers 0.0013 se 0.0146 ms (~dugna: O(n)).**`,
    `**Time O(n) (sorted ho to), space O(1).** **Agar sort karna pade to O(n log n) + O(n).** **Pichhle chapter ki seekh: ek power ghatao.**`,
    `**Reverse array / string:** @@while (l < r) swap(a[l++], a[r--])@@ **in-place, O(n), O(1).**`,
    `**Palindrome check:** **l, r se dono kinaare milao; alag ho to false.** **Zyada praktikal: sirf akshar/ankon ko lo, baaki (space, comma) chhod do: @@while (l < r && !isalnum(s[l])) l++@@.**`,
    `**Container With Most Water (idea):** **area = (r - l) x min(h[l], h[r]).** **Chhoti deewar ko hatao, kyonki chaudai ghat rahi hai aur kam ooncha hi bottleneck hai.** **Asli me 3000 deewaron par brute aur two pointers ka max area dono 29,012,860 (match), two pointers ke 2,999 kadam.** **Sample 1,8,6,2,5,4,8,3,7: 49.**`,
    `**Sorted + opposite ends ke aur kaam:** **Two Sum II (sorted), 3Sum/4Sum ka andar ka loop, "closest sum", sorted squares (dono kinaare se bada square), partition (Dutch flag, l, m, r).** **Aage ke pages me.**`,
    `**Overflow ka dhyan:** **a[l] + a[r] int me overflow kar sakta.** **Asli me INT_MAX + INT_MAX: long long me 4294967294, int me wrap hokar -2.** **Sum ko long long me lo.**`,
    `**Duplicate ho to:** **jawab mil jaane par dono pointer saath hilao aur barabar values chhodo, warna ek hi jodi baar-baar milegi (3Sum page).**`,
    `**Galtiyan:** (1) **Unsorted par two pointers.** (2) **l <= r likhna jab l == r wala ek hi element dobara na chalna chahiye (pair me do alag index).** (3) **Dono pointer ek saath hilana (jab sirf ek hilna tha).** (4) **int overflow.** (5) **Index return karna ho to sort ke baad purane index kho dena (pair<value, index> rakho).** (6) **Palindrome me case/space/punctuation ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; sorted, target absent (worst case)
// n      brute steps     brute ms | two-pointer steps   ms
// 2000      1,999,000      1.00   |        1,999    0.0013
// 4000      7,998,000      4.01   |        3,999    0.0031
// 8000     31,996,000     16.06   |        7,999    0.0070
// 16000   127,992,000     66.84   |       15,999    0.0146

int l = 0, r = n - 1;
while (l < r) {
    long long s = (long long)a[l] + a[r];
    if (s == target) { /* mila */ break; }
    if (s < target) l++; else r--;
}
// Container With Most Water
int best = 0; l = 0; r = n - 1;
while (l < r) { best = max(best, (r - l) * min(h[l], h[r])); if (h[l] < h[r]) l++; else r--; }
// {1,8,6,2,5,4,8,3,7} -> 49 ; 3000 random: brute = two-pointer = 29012860`, note:NOTE},
  mistakes:[
    `**Unsorted array par two pointers chalana.** Asli me 5000 random jaanch me 948 me galat jawab aaya; pehle sort karo (ya hash use karo).`,
    `**Do ints ka sum int me rakhna.** INT_MAX + INT_MAX asli me -2 bana; sum long long me lo.`],
  quiz:[
    {q:`Opposite-ends two pointers ki time/space complexity aur shart?`, a:`**O(n) time, O(1) space, array sorted ho.** Asli me n=16000 par 15,999 kadam vs brute 12,79,92,000.`},
    {q:`Sum target se chhota ho to kaunsa pointer hilate hain?`, a:`**Left ko aage (l++)**, kyonki sorted me sum badhane ka wahi raasta hai; bada ho to right ko peeche.`}],
  recap:`Idea, sorted ki shart, pair-sum template, sahi kyon, asli kadam-ginti, complexity, reverse, palindrome, container with most water, aur upyog, overflow, duplicates, galtiyan.`,
  can:[`Sorted array par pair-sum aur reverse/palindrome two pointers se kar sakte ho.`, `Container With Most Water ka tark (chhoti deewar hatao) samjha sakte ho.`]},

{ i:1, slug:'two-pointers-same-direction-slow-fast-linked-list-duplicate-removal', icon:'ffwd', title:'Two pointers — same direction: slow/fast (linked list, duplicate removal)',
  hook:`Do pointer **ek hi disha me**: **fast aage dekhta, slow "likhne ki jagah" sambhalta.** Jaise **ek aadmi (fast) padhkar dekhta, doosra (slow) saaf-suthri copy likhta.** Asli me **10 lakh ke sorted array me duplicate hataya: 1000 unique mile, std::unique se barabar**; linked list me **10,00,001 nodes ka beech 5,00,000 kadam me**, **cycle ka shuru bhi sahi (5,00,000)**.`,
  points:[
    `**Do roop:** **(a) read/write pointer: fast padhta hai, slow likhta hai (array ko jagah par saaf karna).** **(b) tez-dheema (tortoise-hare): fast do kadam, slow ek kadam (linked list).**`,
    `**Remove duplicates from sorted array (O(1) extra space):** @@w = 0; for (i = 0..n-1) if (i == 0 || a[i] != a[w-1]) a[w++] = a[i];@@ **w naya length. Time O(n), space O(1).** **Asli me n = 10 lakh (1000 alag values) par 1000 unique mile aur std::unique ke natija se bilkul barabar (match = 1).**`,
    `**Galat tareeka (loop me erase):** **har erase baaki element khisakata hai.** **Asli me n=20000 par 199,780,507 element-moves (~n²/2 jaisa), jab ki slow/fast me ~20000 kadam.**`,
    `**Kitne ke baad ek ya do baar rakhna (at most 2):** @@if (w < 2 || x != a[w-2]) a[w++] = x;@@ **Asli me 1,1,1,2,2,3 par length 5 aur array 1 1 2 2 3.** **Kuch bhi k baar: a[w-k] se tulna.**`,
    `**Move zeroes / remove element:** **non-zero wala har element slow ki jagah par likho, baad me baaki ko 0 se bharo.** **O(n), O(1), kram (order) bana rehta hai.**`,
    `**Linked list ka beech (slow/fast):** [[while (f && f->next) { s = s->next; f = f->next->next; }]] **jab fast khatam, slow beech me.** **Asli me 10,00,001 nodes par slow ne 5,00,000 par ruka (beech), kul 5,00,000 kadam (n/2).**`,
    `**Cycle detect (Floyd):** **agar cycle hai to fast kabhi na kabhi slow se mil jaata hai, warna fast null par.** **Asli me 10,00,001 nodes me tail se node 5,00,000 tak cycle: dono 5,00,001 kadam me mile.** **Space O(1).** **Set se: 10,00,001 pointer yaad rakhne padte (O(n) space).**`,
    `**Cycle ka shuru kahan:** **mulakat ke baad ek pointer ko head par bhejo; dono ek-ek kadam chalo; jahan milein wahi cycle ka shuru.** **Asli me 5,00,000 kadam baad node 5,00,000 par mile (sahi) aur set wale tareeke se bhi wahi node mila.** **Tark: head se shuru tak ka fasla = mulakat se shuru tak ka fasla (cycle ke ek ghere ke multiple ke saath).**`,
    `**Time O(n), space O(1).** **Fast ke do kadam ka matlab kul kadam ~ 1.5n tak, phir bhi O(n).**`,
    `**Kth from end:** **fast ko k kadam aage bhejo, phir dono ek-ek kadam chalao; fast ke end par pahunchte hi slow answer par.**`,
    `**Linked list ka tareeka array se alag:** **random access nahi (pichhle pages), isliye do pointer wale hi hal chalte hain.** **Cache ki wajah se array par kaam aksar tez.**`,
    `**Galtiyan:** (1) **f->next->next par null check bhoolna (f aur f->next dono).** (2) **Duplicate loop me erase.** (3) **a[w-1] se tulna jab w = 0 (pehla element alag se).** (4) **Unsorted array par yeh duplicate-hatana tareeka.** (5) **Slow aur fast ko ek hi jagah se shuru na karna / cycle ke baad shuru wala step na samajhna.** (6) **Move zeroes me order bigaadna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sorted 1e6 ints (1000 values): slow/fast unique = 1000 ; std::unique = 1000 ; match
// loop me erase n=20000 : 199,780,507 moves   -> slow/fast ~20000 steps

int w = 0;
for (int i = 0; i < n; i++)
    if (i == 0 || a[i] != a[w - 1]) a[w++] = a[i];   // w = naya length

// at most 2 :   if (w < 2 || x != a[w - 2]) a[w++] = x;   // {1,1,1,2,2,3} -> 1 1 2 2 3

// linked list middle (n=1000001): mid = 500000, steps = 500000
Node *s = head, *f = head;
while (f && f->next) { s = s->next; f = f->next->next; }

// cycle (tail -> node 500000): met after 500001 steps
// phase 2: head se + meeting se ek-ek kadam -> 500000 kadam baad start = 500000`, note:NOTE},
  mistakes:[
    `**Sorted array me duplicate hatane ke liye har baar erase() lagana.** Asli me n=20000 par 199,780,507 element moves lage; read/write pointer me ek pass.`,
    `**Fast pointer me sirf f check karna, f->next nahi.** f->next->next par null dereference crash dega; dono check karo.`],
  quiz:[
    {q:`Floyd cycle detection me space aur time?`, a:`**O(1) space, O(n) time.** Asli me 10,00,001 nodes par 5,00,001 kadam me mulakat, set tareeka O(n) space leta.`},
    {q:`Sorted array me duplicate hatane ka slow/fast code?`, a:`**if (i == 0 || a[i] != a[w-1]) a[w++] = a[i];** O(n), O(1); asli me 10 lakh par 1000 unique, std::unique se match.`}],
  recap:`Do roop, remove duplicates, loop me erase galat, at most 2, move zeroes, linked list beech, Floyd cycle, cycle shuru, complexity, kth from end, array vs list, galtiyan.`,
  can:[`Sorted array se duplicate in-place hata sakte ho.`, `Linked list ka beech aur cycle (shuru samet) slow/fast se nikaal sakte ho.`]},

{ i:2, slug:'sliding-window-fixed-size-max-sum-of-k-elements', icon:'grid', title:'Sliding window — fixed size — max sum of k elements',
  hook:`Khidki jo **ek jagah se agle par sarakti** hai: **naya ek element andar aaya, purana ek bahar gaya, sum bas us hisaab se badlo.** Asli me **n=4 lakh, k=40,000: brute 14,40,00,40,000 jod (6,824 ms) vs sliding 4,00,000 kadam (0.32 ms).**`,
  points:[
    `**Problem:** **har lagataar k elements ke sum me sabse bada.** **Brute: har shuruaat par k element jodo => O((n-k+1) x k).**`,
    `**Sliding window idea:** **pehli khidki (pehle k) ka sum nikalo.** **Phir har kadam: sum += a[i] - a[i-k] (naya jodo, purana ghatao).** **Har kadam O(1), kul O(n).**`,
    `**Asli ginti aur time (k = n/10):** **n=1,00,000, k=10,000: brute 90,00,10,000 jod, 463 ms; sliding 1,00,000 kadam, 0.102 ms.** **n=2,00,000, k=20,000: 3,60,00,20,000 jod, 1,778 ms; sliding 2,00,000, 0.290 ms.** **n=4,00,000, k=40,000: 14,40,00,40,000, 6,824 ms; sliding 4,00,000, 0.324 ms.** **Teeno me best sum ka match (match = 1).**`,
    `**Brute kaise badhta:** **n dugna ho aur k bhi dugna (k = n/10): kaam ~4 guna (463 -> 1778 -> 6824 ms).** **O(n x k) = O(n²) jab k ~ n.**`,
    `**Code (template):** @@s = sum of first k; best = s; for (i = k; i < n; i++) { s += a[i] - a[i-k]; best = max(best, s); }@@`,
    `**Edge cases:** **k > n (jawab nahi/-1), k = 0, k = n (ek hi khidki), khali array.** **Pehle check karo.**`,
    `**Sum type:** **n x value ke hisaab se long long lo.** **Asli me 4 lakh x ~1000 = ~10^8 tak, par 10^6 x 10^9 aise me int overflow.**`,
    `**Average of k elements:** **wahi sum, bas k se bhaag (double me).** **Count of elements in a window with a property (jaise k me kitne vowels):** **naya element property wala to +1, bahar jaane wala property wala to -1.**`,
    `**Sliding window MAXIMUM (har window ka max):** **multiset se O(n log k); monotonic deque se O(n).** **Asli me n=10 lakh, k=1000: dono ka jod 998,023,749,182 barabar (match); deque 12.5 ms vs multiset 150.8 ms (~12 guna).** **Deque me bachte hain sirf kaam ke bade candidate index (ghatate kram me).**`,
    `**Deque ka niyam:** **naya a[i] aaye to peechhe se jo chhote-ya-barabar hain unhe hatao; i pushed; aage ka index agar i-k ya usse purana to hatao; aage wala hi max.** **Har index ek baar push, ek baar pop: O(n).**`,
    `**Fixed window kab pehchaano:** **"har lagataar k elements", "size k ka subarray", "k length ka substring" (jaise anagram search: har k-length window ke character-count tulna).**`,
    `**Galtiyan:** (1) **Purana element a[i-k] ki jagah a[i-k+1] ghatana (off-by-one).** (2) **Pehli khidki ka sum alag se na nikalna.** (3) **Har window me phir se jodna (naya brute).** (4) **int overflow.** (5) **k > n check na karna.** (6) **Max ke liye multiset par ruk jaana (O(n log k)); deque se O(n) mumkin.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; k = n/10 ; best sum match
// n        k      brute ops          brute ms | slide ops      ms
// 100000   10000     900,010,000        463   |   100,000    0.102
// 200000   20000   3,600,020,000      1,778   |   200,000    0.290
// 400000   40000  14,400,040,000      6,824   |   400,000    0.324

long long s = 0;
for (int i = 0; i < k; i++) s += a[i];
long long best = s;
for (int i = k; i < n; i++) { s += a[i] - a[i - k]; best = max(best, s); }

// sliding window MAX (n=1e6, k=1000): deque 12.5 ms ; multiset 150.8 ms ; sum 998023749182 dono
deque<int> dq;
for (int i = 0; i < n; i++) {
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (dq.front() <= i - k) dq.pop_front();
    if (i >= k - 1) { /* max = a[dq.front()] */ }
}`, note:NOTE},
  mistakes:[
    `**Har window ka sum phir se shuru se jodna.** Asli me n=4 lakh, k=40,000 par 14,40,00,40,000 jod (6,824 ms); sliding me 4,00,000 kadam (0.32 ms).`,
    `**Naya index i aur purana index i-k me off-by-one.** Window [i-k+1, i] hai, isliye jo bahar gaya wo a[i-k] hai; chhote array par haath se jaanch lo.`],
  quiz:[
    {q:`Fixed window max sum ka complexity?`, a:`**O(n) time, O(1) space** (sum += naya - purana). Brute O(n x k); asli me n=4 lakh, k=40,000 par 6,824 ms vs 0.32 ms.`},
    {q:`Sliding window maximum ke liye kaunsa DS aur kyon?`, a:`**Monotonic deque: O(n).** Asli me n=10 lakh, k=1000: deque 12.5 ms vs multiset 150.8 ms (O(n log k)).`}],
  recap:`Problem, sliding idea, asli ginti aur time, brute badhna, template, edge cases, sum type, average/count, window max (deque vs multiset), deque niyam, pehchaan, galtiyan.`,
  can:[`Fixed size window ka sum/avg/count O(n) me nikaal sakte ho.`, `Monotonic deque se sliding window max bana sakte ho.`]},
];
