// Stage 4.3 · Chapter c4-3-2 Hash Maps & Sets · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:3, slug:'sets-for-uniqueness-longest-consecutive-sequence-happy-number', icon:'layers', title:'Sets for uniqueness — longest consecutive sequence, happy number',
  hook:`Set = **sirf "hai ya nahi" yaaddasht, ginti nahi.** Do classic: **Longest Consecutive Sequence (sirf "shuruaat" se ginna)** aur **Happy Number (loop pakadna).** Asli me **1..20,000 par har element se ginne me 19,99,90,000 kadam, sirf shuruaat se 19,999**; aur **honest nateeja: n=40 lakh par hash-set 1,652 ms, sort wala 254.5 ms (sort tez nikla).**`,
  points:[
    `**Set kya karta:** **insert, count/contains, erase average O(1) (unordered_set).** **Duplicate khud hat jaate.** **Ordered set (set/TreeSet) me sorted aur O(log n).**`,
    `**Contains Duplicate / uniqueness:** **set me daalte jao; pehle se ho to duplicate.** **O(n) time, O(n) space.** **Alternative: sort karke padosi (O(n log n), O(1) extra).**`,
    `**Longest Consecutive Sequence:** **unsorted array me sabse lambi lagataar-ankon (x, x+1, x+2 ...) ki lambai, O(n) me.** **Sample {100,4,200,1,3,2}: 4 (1,2,3,4).**`,
    `**Idea:** **sab ko set me daalo.** **Sirf us x se ginti shuru karo jiske liye x-1 set me NAHI hai (sequence ki shuruaat).** **Phir x+1, x+2 ... jab tak set me.**`,
    `**"Shuruaat" wali shart kyon (asli):** **1..20,000 (poora lagataar): har element se ginne par 19,99,90,000 kadam (O(n²)); sirf x-1 na hone wale se: 19,999 kadam (O(n)).** **Ek hi shart se O(n²) -> O(n).**`,
    `**Kul kaam kyon O(n):** **har sequence ek hi baar (shuruaat se) chalti, aur har element ek hi sequence me; isliye andar ke loop ke kul kadam <= n.**`,
    `**Asli ginti (random values 0..2n):** **n=10 lakh: unique 7,87,442, best 14, andar ke kadam 3,09,801.** **n=20 lakh: unique 15,73,426, best 15, kadam 6,18,550.** **n=40 lakh: unique 31,47,242, best 16, kadam 12,37,873.** **Sort wale tareeke ka jawab barabar (match).**`,
    `**Time (asli, bina reserve ke set):** **hash-set 198.8 / 569.0 / 1,651.8 ms; sort + unique + ek pass 57.7 / 120.9 / 254.5 ms (n = 10 / 20 / 40 lakh).** **Yaani sort tez nikla (hash-set ke baar-baar random jaanch aur cache miss).** **Big O me hash-set O(n), sort O(n log n), par constant ne ulta kiya.**`,
    `**Isliye sach:** **"O(n) wala hamesha tez" nahi.** **LeetCode me jawab sahi O(n) set wala maanga jaata, par asli me n bahut bada ho to sort bhi tez ho sakta.** **Dono jaano; mulakat me set wala bolo, aur sort ka bhi zikr.**`,
    `**Happy Number:** **sankhya ko uske ankon ke vargon ke jod se badlo, dohrao.** **1 par pahunche to happy; warna cycle me.** **19: 1 (happy); 2, 7... (asli: 2 nahi, 7 haan, 1 haan).**`,
    `**Cycle dikhana (asli):** **2 ka raasta: 2 -> 4 -> 16 -> 37 -> 58 -> 89 -> 145 -> 42 -> 20 -> 4 (cycle).** **Do tareeke: (a) set me dekhe hue yaad rakho (O(chain) space), (b) Floyd slow/fast (O(1) space).**`,
    `**Asli jaanch:** **1 se 10 lakh tak: 1,43,071 happy; set tareeke aur Floyd tareeke me 0 mismatch.** **Kisi bhi n <= 10 lakh ke liye 1 ya cycle tak sabse lamba raasta 20 kadam.**`,
    `**Kyon cycle zaroor:** **n bada ho bhi, agla number chhota (9 ank ka max 9 x 81 = 729).** **Isliye values ek chhoti range me ghoom kar ya to 1 par ya cycle me.** **Isliye loop rukta.**`,
    `**Aur set ke sawal:** **Intersection of Two Arrays, Missing Number (pichhla page me cyclic sort), Single Number (XOR bhi), Distinct Subarrays (hash), Unique Email.**`,
    `**Galtiyan:** (1) **LCS me har element se ginti (O(n²)).** (2) **Duplicate hatana bhool kar sort wala tareeka.** (3) **Happy number me loop ka ant tay na karna (infinite).** (4) **set ko loop me badalna jab uspar iterate kar rahe ho.** (5) **Bahut bade values par int overflow (x+1).** (6) **Big O dekhkar constant ko bhoolna (asli me sort 6 guna tez).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 1..20000 consecutive : har element se ginti 199,990,000 kadam ; sirf shuruaat se 19,999 kadam
// LCS (random 0..2n)      n         unique     best  inner steps | hash-set ms | sort+unique ms
//                      1,000,000   787,442      14      309,801   |    198.8    |    57.7
//                      2,000,000  1,573,426     15      618,550   |    569.0    |   120.9
//                      4,000,000  3,147,242     16    1,237,873   |  1,651.8    |   254.5
// {100,4,200,1,3,2} -> 4
// happy: 19=1 2=0 7=1 1=1 ; <=1e6 mein 143,071 happy ; set vs Floyd 0 mismatch ; max chain 20
// 2 -> 4 -> 16 -> 37 -> 58 -> 89 -> 145 -> 42 -> 20 -> 4 (cycle)

unordered_set<int> s(a.begin(), a.end());
int best = 0;
for (int x : s) {
    if (s.count(x - 1)) continue;          // shuruaat nahi
    int y = x, len = 1;
    while (s.count(y + 1)) { y++; len++; }
    best = max(best, len);
}
auto next = [](int n) { int s = 0; while (n) { int d = n % 10; s += d * d; n /= 10; } return s; };
int slow = n, fast = next(n);
while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }
bool happy = (fast == 1);`, note:NOTE},
  mistakes:[
    `**Longest Consecutive me har element se ginti shuru karna.** Asli me 1..20,000 par 19,99,90,000 kadam lage; sirf x-1 na hone wale se 19,999.`,
    `**Hamesha maanna ki O(n) hash-set sort se tez hoga.** Asli me n=40 lakh par hash-set 1,652 ms aur sort 254.5 ms nikla; constant aur cache dekho.`],
  quiz:[
    {q:`Longest Consecutive Sequence O(n) kaise?`, a:`**Set banao; sirf us x se ginti jisme x-1 set me na ho; kul kadam <= n.** Asli 1..20,000 par 19,999 vs 19,99,90,000.`},
    {q:`Happy Number me loop kaise pakadte?`, a:`**Set (dekhe hue) ya Floyd slow/fast (O(1) space).** Asli 1 se 10 lakh tak dono ka natija barabar (1,43,071 happy).`}],
  recap:`Set, contains duplicate, LCS, shuruaat wali shart, asli ginti, kul kaam, asli time (sort tez), seekh, happy number, cycle, jaanch, cycle kyon, aur sawal, galtiyan.`,
  can:[`Longest Consecutive Sequence ko O(n) me set se kar sakte ho.`, `Happy Number me cycle pakadne ke do tareeke bata sakte ho.`]},

{ i:4, slug:'cyclic-sort-find-missing-duplicate-numbers-1-n-without-extra-space', icon:'cube', title:'Cyclic sort — find missing/duplicate numbers 1..n without extra space',
  hook:`Jab ankon ki range **1..n** hai aur array ki lambai n: **har number ko uski sahi jagah (index = number - 1) par bheje do, phir jahan galat mile wahi jawab.** Jaise **kursiyon par naam likhe: jo galat baitha, use uski kursi par bhejo.** Asli me **n=40 lakh par kul swaps 39,99,991 (<= n), O(1) extra space**; par **honest: bool-array wala tareeka 14.3 ms vs cyclic sort 296 ms (cache ki wajah se).**`,
  points:[
    `**Shart:** **array me n elements, values 1..n (kuch duplicate/kuch missing).** **Isliye value v ki sahi jagah index v-1.**`,
    `**Cyclic sort:** @@while (i < n) { c = a[i] - 1; if (a[i] != a[c]) swap(a[i], a[c]); else i++; }@@ **a[i] sahi jagah par nahi to use c par bhejo; jagah par pehle se wahi value ho (duplicate) ya i par sahi ho to aage.**`,
    `**Sorting ho jaati (asli):** **{3,1,5,4,2} -> 1 2 3 4 5.** **Har swap kam se kam ek number ko uski sahi jagah par pakka karta, isliye kul swaps <= n-1, O(n) time.**`,
    `**Guard ZAROORI: a[i] != a[c] (a[i] != i+1 nahi):** **duplicate (jaise {1,1}) par a[i] != i+1 guard se sahi jagah ka dusra copy swap hote hi rahta (infinite loop).** **a[i] != a[c] duplicate par ruk jaata.**`,
    `**Missing aur duplicate (sort ke baad):** **jis index j par a[j] != j+1: j+1 missing hai aur a[j] duplicate (jo wahan baitha).** **Asli {4,3,2,7,8,2,3,1} (n=8): missing 5, 6; duplicates 3, 2 (alag-alag).**`,
    `**Find the Missing Number (0..n), Find All Duplicates, Find the Duplicate, Set Mismatch:** **sab cyclic sort ke roop.**`,
    `**First Missing Positive (hard):** **range ke bahar (<= 0 ya > n) ko chhodo; baaki ko cyclic sort.** **Pehla j jahan a[j] != j+1: j+1.** **Warna n+1.** **Asli: {3,4,-1,1} -> 2; {1,2,0} -> 3; {7,8,9,11,12} -> 1.**`,
    `**First Missing Positive jaanch (asli):** **5000 random array (-2..9, n <= 9) par brute (set se pehla na-aaya) se 0 mismatch.**`,
    `**Asli ginti (random shuffle + ek duplicate):** **n=10 lakh: swaps 9,99,986 (<= n), 34.01 ms.** **n=20 lakh: 19,99,982, 91.37 ms.** **n=40 lakh: 39,99,991, 296.00 ms.** **Dup/missing wahi jo bool-array se mile (match).**`,
    `**Honest tulna:** **bool-array (seen[]) tareeka: 1.40 / 4.43 / 14.31 ms, O(n) extra space.** **Cyclic sort 20 guna dheema, par O(1) space.** **Wajah: random swaps = cache miss.** **Cyclic sort ka fayda space hai, speed nahi.**`,
    `**Kab kya:** **range 1..n aur O(1) space ki shart: cyclic sort.** **Space ki chinta nahi: seen[] / hash set (tez aur saaf).** **Array badalna mana ho: tab cyclic sort nahi.**`,
    `**Input badalta hai:** **cyclic sort array ko badal deta (sorted-jaisa).** **Interview me poochho "array badal sakta hoon?"; nahi to copy (O(n) space) ya negative marking (value ke index par -1 se mark).**`,
    `**Galtiyan:** (1) **a[i] != i+1 guard (infinite loop duplicate par).** (2) **i++ har baar karna (swap ke baad nayi a[i] jaanchni baaki).** (3) **Range 0..n-1 aur 1..n ka off-by-one.** (4) **Range ke bahar values (First Missing Positive me) par index nikalna (out of range).** (5) **Cyclic sort ko hamesha tez maanna (asli me 20 guna dheema).** (6) **Input badalne ki shart bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; shuffle 1..n + ek duplicate
// n         swaps (<= n)   cyclic ms | bool-array ms (dup/missing barabar)
// 1000000       999,986     34.01    |    1.40
// 2000000     1,999,982     91.37    |    4.43
// 4000000     3,999,991    296.00    |   14.31
// {3,1,5,4,2} -> 1 2 3 4 5 ; {4,3,2,7,8,2,3,1} -> missing 5 6 ; dup 3 2
// first missing positive {3,4,-1,1}=2 {1,2,0}=3 {7,8,9,11,12}=1 ; random 5000: 0 mismatch

int i = 0;
while (i < n) {
    int c = a[i] - 1;
    if (a[i] != a[c]) swap(a[i], a[c]);      // a[i] != i+1 mat likho (duplicate par infinite loop)
    else i++;
}
for (int j = 0; j < n; j++) if (a[j] != j + 1) { /* missing j+1, duplicate a[j] */ }

// first missing positive
while (i < n) {
    int c = a[i] - 1;
    if (a[i] > 0 && a[i] <= n && a[i] != a[c]) swap(a[i], a[c]); else i++;
}`, note:NOTE},
  mistakes:[
    `**Guard me a[i] != i+1 likhna.** Duplicate (jaise {1,1}) par yeh swap karta rehta (infinite loop); a[i] != a[c] sahi hai.`,
    `**Cyclic sort ko hamesha bool-array se tez maanna.** Asli me n=40 lakh par cyclic sort 296 ms aur bool-array 14.31 ms nikla; cyclic sort ka fayda O(1) space hai.`],
  quiz:[
    {q:`Cyclic sort ki shart aur complexity?`, a:`**Values 1..n, array lambai n; O(n) time (swaps <= n), O(1) space.** Asli n=40 lakh par 39,99,991 swaps.`},
    {q:`Missing aur duplicate sort ke baad kaise?`, a:`**Jis index j par a[j] != j+1: j+1 missing, a[j] duplicate.** Asli {4,3,2,7,8,2,3,1}: missing 5, 6.`}],
  recap:`Shart, cyclic sort, asli sorting, guard, missing aur duplicate, aur sawal, first missing positive, jaanch, asli ginti, honest tulna, kab kya, input badalna, galtiyan.`,
  can:[`Cyclic sort se 1..n me missing/duplicate O(1) space me nikaal sakte ho.`, `First Missing Positive ka dhaancha likh sakte ho.`]},

{ i:5, slug:'practice-two-sum-group-anagrams-top-k-frequent-longest-consecutive-sequence', icon:'target', title:'Practice: Two Sum, Group Anagrams, Top K Frequent, Longest Consecutive Sequence',
  hook:`Chaar mashhoor hash-map sawal, **pehchaan, dhaancha, asli jaanch aur mulakat ka jawab.** **Maine chaaron ke dhaanche g++ 13.3 par chalaye:** **Two Sum hash 1.3 ms, Group Anagrams dono key-tareeke ke group barabar, Top K heap 8.08 ms (n=40 lakh), Longest Consecutive {100,4,200,1,3,2} -> 4.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Sab apne experiments (brute/dusre tareeke se milan) par; aap LeetCode par khud submit karo.**`,
    `**Sawal 1 — Two Sum:** **indices lautao jinka jod target.** **Hash: har x par target - x dhoondo, phir x daalo.** **O(n), O(n).** **Asli n=10 lakh: 1.3 ms vs sort + two pointers 89.0 ms.**`,
    `**Sawal 2 — Group Anagrams:** **anagram wale strings ek group me.** **Key: sorted string ya 26-ginti.** **O(n x L) (count) ya O(n x L log L) (sorted).** **Asli: n=4 lakh par 29.2 ms (sorted) vs 19.0 ms (count); group barabar (1,279).**`,
    `**Sawal 3 — Top K Frequent Elements:** **ginti map, phir min-heap size k.** **O(n + d log k).** **Asli n=40 lakh (3,96,049 distinct), k=10: heap 8.08 ms vs sort-all 42.3 ms; teeno ki top ginti barabar.**`,
    `**Sawal 4 — Longest Consecutive Sequence:** **set + sirf shuruaat (x-1 na ho) se ginti.** **O(n).** **Asli: {100,4,200,1,3,2} -> 4; 1..20,000 par 19,999 kadam (har-element-se 19,99,90,000 ke bajay); n=40 lakh par sort wale se match (best 16).**`,
    `**Ek-ek line me pehchaan:** **"pehle dekha?" -> map/set.** **"kaun kitni baar" -> frequency map.** **"anagram/ek jaise" -> canonical key.** **"lagataar" -> set + shuruaat.** **"top k" -> heap.**`,
    `**Mulakat ka dhaancha:** (1) **Brute (O(n²) ya sort) bolo.** (2) **Hash se kya O(1) banega.** (3) **Key kya hogi (value, sorted, count tuple).** (4) **Code.** (5) **Edge (duplicate, khali, ek element).** (6) **Time + space; worst case hash O(n).**`,
    `**Zubani jawab (Longest Consecutive):** **"Sort karke O(n log n) ho jaata. O(n) ke liye sab ko set me daala. Sirf us x se ginti shuru karta jiske liye x-1 set me nahi, kyonki wahi sequence ki shuruaat hai. Isse har element ek hi sequence me ek baar chhoota, kul O(n). Asli me 1..20,000 par har-element se ginne ke 19,99,90,000 kadam vs 19,999. Dhyan: bahut bade n par sort constant me tez bhi nikla."**`,
    `**Zubani jawab (Top K):** **"Ginti map O(n). Phir min-heap size k, har distinct par push aur size > k par pop, O(d log k). k chhota ho to poora sort (d log d) se behtar; asli n=40 lakh par 8 ms vs 42 ms."**`,
    `**Edge cases:** **Two Sum me duplicate (3,3, target 6), negative, ek hi jawab maanna.** **Group Anagrams me khali string, ek akshar.** **Top K me tie.** **LCS me duplicate aur khali array.**`,
    `**Practice order:** **Two Sum -> Group Anagrams -> Top K -> Longest Consecutive -> (agle) Subarray Sum K (pichhla chapter), Isomorphic, Happy Number, First Missing Positive.**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya".** (2) **Hash ko worst-case me bhi O(1) bolna.** (3) **Top K me max-heap me sab daalna.** (4) **LCS me har-element-se ginti.** (5) **Group Anagrams ke key me separator na lagana.** (6) **Is page ke numbers ko LeetCode ka accept samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): apne experiments. LeetCode judge nahi chala.
// 1 Two Sum n=1e6 : hash 1.3 ms ; sort + 2ptr 89.0 ms
// 2 Group Anagrams n=4e5 : sorted-key 29.2 ms ; count-key 19.0 ms ; groups 1279 dono
// 3 Top K (k=10) n=4e6 distinct 396,049 : heap 8.08 ms ; sort-all 42.3 ms ; top ginti barabar
// 4 Longest Consecutive {100,4,200,1,3,2} -> 4 ; 1..20000 : 19,999 vs 199,990,000 steps ; n=4e6 best 16 (sort se match)

// pattern cheat-sheet
// pehle dekha?      -> unordered_map / unordered_set
// kaun kitni baar   -> frequency map (chhoti range: array)
// anagram / ek jaisa-> canonical key (sorted ya 26-ginti)
// lagataar sequence -> set + sirf shuruaat (x-1 nahi)
// top k             -> min-heap size k`, note:NOTE},
  mistakes:[
    `**Sirf sample chalakar sawal "solved" maan lena.** Maine har dhaancha brute ya dusre tareeke se milaya (jaise LCS ka hash-set vs sort best = 16); aap bhi chhote random test se apna code jaancho.`,
    `**Is page ke numbers ko LeetCode ka accept samajhna.** Asli judge nahi chala; sirf apne experiments hain, LeetCode par khud submit karo.`],
  quiz:[
    {q:`Longest Consecutive Sequence me shuruaat wali shart ka fayda?`, a:`**Har sequence ek hi baar (shuruaat se) chalti: O(n).** Asli 1..20,000 par 19,999 kadam vs har-element se 19,99,90,000.`},
    {q:`Top K frequent me min-heap kyon?`, a:`**Sabse chhoti ginti ko bahar nikaalna hai taaki k bade bachein; O(d log k).** Asli n=40 lakh par 8.08 ms vs sort-all 42.3 ms.`}],
  recap:`Sach, Two Sum, Group Anagrams, Top K, Longest Consecutive, pehchaan, dhaancha, do zubani jawab, edge cases, practice order, galtiyan.`,
  can:[`Chaaron sawal ko hash pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Hash ke worst case aur constant ka sach bata sakte ho.`]},
];
