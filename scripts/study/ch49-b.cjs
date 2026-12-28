// Stage 4.2 · Chapter c4-2-2 Two Pointers & Sliding Window · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; steps/ops ki ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:3, slug:'sliding-window-variable-size-longest-substring-minimum-window', icon:'sliders', title:'Sliding window — variable size — longest substring, minimum window',
  hook:`Is baar khidki ki **chaudai badalti** hai: **right pointer failata hai, left pointer shart tootne par sikodta hai.** Jaise **rubber band: kheencho jab tak kaam ka na ho, chhodo jab tak bigde.** Asli me **Longest Substring Without Repeating: n=10 lakh par left kul 9,99,995 baar hila (<= n)**; **Minimum Window Substring 2000 random jaanch me brute se 0 mismatch.**`,
  points:[
    `**Template:** @@for (r = 0; r < n; r++) { add(a[r]); while (shart toot gayi) { remove(a[l]); l++; } best = max/min(best, r - l + 1); }@@ **r kabhi peeche nahi, l kabhi peeche nahi: dono milkar kul <= 2n kadam, O(n).**`,
    `**Do tarah ke sawal:** **(a) LONGEST jahan shart sahi rahe (khidki ko valid rakho, bada karo).** **(b) SHORTEST jahan shart poori ho (valid hote hi chhota karo).** **Pehle pehchano kaunsa.**`,
    `**Longest Substring Without Repeating Characters:** **count array; r par char aaya to count++; jab count > 1, l badhao aur gino ghatao jab tak sahi.** **Asli me abcabcbb: 3, pwwkew: 3.**`,
    `**Asli kadam (26 akshar random string):** **n=2000: brute 13,648 kadam vs window 3,989 (r + l ki chaal).** **n=4000: 28,432 vs 7,989; n=8000: 57,226 vs 15,991; teeno me jawab match (18, 19, 17).** **Dhyan: chhote alphabet (26) me brute bhi jaldi toot jaata (~7n), isliye farq tab dikhta jab har akshar alag ho sakta (Unicode, ya ankon ki array).**`,
    `**n=10 lakh par:** **best = 23, left ki kul chaal 9,99,995 (n se kam).** **Isliye while ke andar hone par bhi kul kaam O(n): har element ek baar andar, ek baar bahar.**`,
    `**Amortized soch (pichhla chapter):** **while loop kabhi-kabhi lamba, par kul l ki chaal <= n.** **Isliye "loop ke andar loop = O(n²)" yahan galat.**`,
    `**Minimum Window Substring:** **need[c] (t ke akshar ki ginti), have = kitne alag akshar poore hue, req = t ke alag akshar.** **r badhao; jab have == req khidki valid: chhoti karo (l++) jab tak valid rahe, aur har baar best update.** **Asli me ADOBECODEBANC aur ABC: BANC.**`,
    `**Edge cases (asli):** **s = a, t = aa: khali (mumkin nahi).** **s = a, t = a: a.** **s = aa, t = aa: aa.** **t me duplicate: ginti se tulna, sirf mauzoodgi se nahi.**`,
    `**Sahi hone ka saboot (jaanch):** **2000 random chhote (A-D) s, t par window ka jawab ek triple-loop brute se milaya: 0 galat.** **n = 10 lakh, t = 10 akshar par 12 lambai ki window 12.4 ms me.**`,
    `**Kab nahi chalta (asli):** **"sum >= K ki sabse chhoti subarray" jab negative ho.** **Asli me 5000 random jaanch: sirf positive par 0 mismatch; negatives hon to 699/5000 galat.** **Misaal -3,5,-2,4, K=7: window -1 (nahi mila) par brute 3.** **Kaaran: window ko bada karne se sum hamesha badhta nahi; "monotonic" gun toot gaya.** **Wahan prefix sum + monotonic deque (agle chapter ke baad).**`,
    `**Aur is pattern ke sawal:** **at most k distinct characters, longest repeating replacement, fruit into baskets, subarray product < k, minimum size subarray sum (positive), permutation in string (fixed).** **Har jagah "state kaun sa rakhun" (count array, set, map, sum).**`,
    `**State chunne ka tarika:** **shart kya check karni hai?** **Duplicate: count array/set.** **Distinct <= k: map + distinct ginti.** **Sum: ek number.** **Agar state O(1) me add/remove na ho paye to khidki ki jagah dusra tareeka.**`,
    `**Galtiyan:** (1) **Negative numbers par sum-window.** (2) **Valid hote hi best update na karna (shortest me) ya galat jagah (longest me).** (3) **have/req me duplicate akshar ka dhyan na rakhna.** (4) **while ki jagah if lagana (ek hi baar sikodna).** (5) **Left ko peeche karna.** (6) **Answer ki jagah l, r ke index na rakhna jab substring maanga ho (shuru + lambai save karo).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random 26-letter string :  n     brute steps   window steps(r + l moves)   answer
//                          2000      13,648            3,989                  18
//                          4000      28,432            7,989                  19
//                          8000      57,226           15,991                  17
// n=1e6 : best=23, l moves = 999,995 (<= n)

int cnt[256] = {}, l = 0, best = 0;
for (int r = 0; r < n; r++) {
    cnt[(int)s[r]]++;
    while (cnt[(int)s[r]] > 1) { cnt[(int)s[l]]--; l++; }
    best = max(best, r - l + 1);
}
// abcabcbb -> 3 ; pwwkew -> 3

// Minimum Window Substring: have == req par valid
//  ADOBECODEBANC / ABC -> BANC ; a/aa -> "" ; a/a -> a ; aa/aa -> aa
//  2000 random brute jaanch : 0 mismatches ; n=1e6, |t|=10 -> 12.4 ms

// negatives par sum >= K window: 699/5000 galat ; {-3,5,-2,4}, K=7 : window -1, brute 3`, note:NOTE},
  mistakes:[
    `**Negative numbers wale array par "sum >= K" ki sabse chhoti subarray window se nikalna.** Asli me 5000 me 699 jaanch galat aayi (-3,5,-2,4 par window -1, sahi 3).`,
    `**Minimum window me t ke duplicate akshar ki ginti ignore karna.** need ginti se tulna hoga; warna aa/a jaise case galat milenge.`],
  quiz:[
    {q:`Variable window while ke andar hote hue bhi O(n) kyon?`, a:`**r aur l dono sirf aage badhte hain, har element ek baar andar, ek baar bahar: kul <= 2n.** Asli me n=10 lakh par l ki chaal 9,99,995.`},
    {q:`Sum-window kab galat hota?`, a:`**Jab negative numbers hon** (sum monotonic nahi). Asli me 699/5000 jaanch galat.`}],
  recap:`Template, longest vs shortest, no-repeat, asli kadam, n=10 lakh, amortized, minimum window, edge cases, jaanch, negatives, aur sawal, state chunna, galtiyan.`,
  can:[`Longest/shortest condition wale substring-subarray sawal window se kar sakte ho.`, `Window ki seema (negatives) pehchan kar tark de sakte ho.`]},

{ i:4, slug:'two-sum-three-sum-four-sum-sorting-two-pointers', icon:'layers', title:'Two Sum, Three Sum, Four Sum — sorting + two pointers',
  hook:`**Teeno ek hi kahani:** **ek (ya do) element tay karo, baaki me two pointers.** Asli me **3Sum n=2000: brute 1,33,13,34,000 triple (2,522 ms) vs sort + two pointers 9,90,369 kadam (3.9 ms), 1,32,132 alag triplets dono me barabar.**`,
  points:[
    `**Two Sum (value dikhana, index lautana):** **(a) hash: ek pass, dekho target - a[i] pehle aaya? O(n) average, space O(n).** **(b) sort + two pointers: O(n log n), space O(1) par index kho jaate, isliye (value, index) jodi sort karo.** **Asli me n=10 lakh: hash 1.3 ms, sort + two pointers 89.0 ms.** **(Dono ne valid jodi di, alag index ho sakte kyon ki kai jodi sahi.)**`,
    `**Kab kaunsa:** **index chahiye aur unsorted: hash.** **Sirf values/existence ya sorted already: two pointers (space O(1)).** **Sorted + index chahiye: two pointers seedhe (Two Sum II).**`,
    `**3Sum (alag triplets jo 0 deti):** **sort karo; i ko tay karo; baaki (i+1..n-1) me two pointers target -a[i] ke liye.** **Time O(n²), space O(1) (sort ka chhod kar).**`,
    `**Asli 3Sum (random n, -1000..1000):** **n=500: brute 2,07,08,500 triple, 40.9 ms vs 1,02,127 kadam, 0.34 ms; alag triplets 5,295 dono.** **n=1000: 16,61,67,000 triple, 328 ms vs 3,47,857 kadam, 1.15 ms; 31,696.** **n=2000: 1,33,13,34,000, 2,522 ms vs 9,90,369, 3.94 ms; 1,32,132.** **Brute n dugna par ~8 guna (O(n³)), sort + 2ptr ~4 guna (O(n²)).**`,
    `**Duplicate triplet kaise rokein:** **(1) i par: @@if (i > 0 && a[i] == a[i-1]) continue;@@.** **(2) jawab mil jaaye to l++, r-- aur @@while (l < r && a[l] == a[l-1]) l++;@@ aur r ke liye bhi.** **Isse har value-triplet ek baar.**`,
    `**Sample asli:** **-1,0,1,2,-1,-4 sort ke baad -4,-1,-1,0,1,2: jawab [-1,-1,2] aur [-1,0,1] (do).**`,
    `**4Sum:** **do element tay (i, j), baaki me two pointers: O(n³).** **Asli me n=4000 (-1000..1000, bahut duplicate): 1,555,238,176 kadam, 4,692 ms, 12,48,49,869 alag quadruplets (n³ = 6.4 x 10^10 se kam, kyonki prune/duplicate-skip).** **Output bada ho to time uske hisaab se hi badhega.**`,
    `**kSum general:** **recursion: k > 2 par ek element tay karo, k-1 sum; k = 2 par two pointers.** **Time O(n^(k-1)).** **Pruning: sorted me chhota/bada sum se pehle hi bahar.**`,
    `**3Sum Closest:** **wahi dhaancha, par target ke sabse paas ka sum yaad rakho (abs fark).**`,
    `**Hash se 3Sum?** **Duplicate sambhalna mushkil; sort + two pointers saaf aur O(1) extra space, isliye mulakat me wahi.**`,
    `**Overflow:** **4Sum me int + int + int + int overflow kar sakta.** **Asli me sum long long me liya.**`,
    `**Galtiyan:** (1) **Sort karna bhool jaana.** (2) **i, l ke duplicate skip na karna (alag triplet ke badle repeat).** (3) **Index chahiye par sort karke indices kho dena.** (4) **4Sum me sum int rakhna.** (5) **Jawab milne ke baad sirf ek pointer hilana (repeat/infinite).** (6) **Count aur list me farq na samajhna (n dugna se output n²/n³ tak bada ho sakta).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; values -1000..1000
// n     brute triples      brute ms | sort+2ptr steps  ms   | unique triplets (match)
// 500      20,708,500       40.9    |      102,127   0.342  |  5,295
// 1000    166,167,000      328.2    |      347,857   1.151  | 31,696
// 2000  1,331,334,000    2,522.5    |      990,369   3.942  | 132,132
// 4Sum n=4000 : 1,555,238,176 steps, 4,692 ms, 124,849,869 quadruplets
// Two Sum n=1e6 : hash 1.3 ms ; sort + two pointers 89.0 ms

sort(a.begin(), a.end());
for (int i = 0; i < n - 2; i++) {
    if (i > 0 && a[i] == a[i - 1]) continue;
    int l = i + 1, r = n - 1;
    while (l < r) {
        int s = a[i] + a[l] + a[r];
        if (s == 0) { /* triplet */ l++; r--;
            while (l < r && a[l] == a[l - 1]) l++;
            while (l < r && a[r] == a[r + 1]) r--; }
        else if (s < 0) l++; else r--;
    }
}
// {-1,0,1,2,-1,-4} -> [-1,-1,2] [-1,0,1]`, note:NOTE},
  mistakes:[
    `**3Sum me duplicate skip na karna.** Bina i, l, r ke skip ke wahi triplet kai baar aata; skip ke saath asli me 1,32,132 alag triplets brute ke barabar mile.`,
    `**Two Sum me sort karke original index kho dena.** Index chahiye to (value, index) jodi sort karo ya hash use karo.`],
  quiz:[
    {q:`3Sum ki complexity aur dhaancha?`, a:`**Sort (n log n) + har i par two pointers: O(n²) time, O(1) extra space.** Asli me n=2000 par 9,90,369 kadam vs brute 1.33 arab.`},
    {q:`Two Sum me hash ya sort + two pointers?`, a:`**Index chahiye aur unsorted: hash (O(n), asli me 1.3 ms).** Sorted/space kam: two pointers.`}],
  recap:`Two Sum (hash vs sort), kab kaunsa, 3Sum dhaancha, asli ginti, duplicate skip, sample, 4Sum, kSum, closest, hash se 3Sum, overflow, galtiyan.`,
  can:[`Two/Three/Four Sum sort + two pointers se, duplicate sambhaalkar likh sakte ho.`, `Hash vs two pointers ka sahi chunaav kar sakte ho.`]},

{ i:5, slug:'practice-container-with-most-water-3sum-longest-substring-without-repeating-min-window-substring', icon:'target', title:'Practice: Container With Most Water, 3Sum, Longest Substring Without Repeating, Min Window Substring',
  hook:`Chaar mashhoor sawal, **ek-ek ka dhaancha, jaanch, aur mulakat me bolne ka tareeka.** **Maine chaaron ko g++ 13.3 par sample aur random-brute se jaancha:** **water 49, 3Sum [-1,-1,2] [-1,0,1], no-repeat abcabcbb 3, min window ADOBECODEBANC/ABC BANC.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Neeche sab sample aur apni random brute-jaanch (alag likhi dheemi sahi solution se milan) par hai.** **Aap LeetCode par khud submit karke dekho.**`,
    `**Sawal 1 — Container With Most Water:** **height array, do deewar chuno jisse paani sabse zyada.** **Pehchaan: opposite-ends two pointers.** **Chhoti deewar ko hatao.** **O(n), O(1).** **Asli: 1,8,6,2,5,4,8,3,7 par 49; 3000 random par brute aur two pointers dono 29,012,860, two pointers 2,999 kadam.**`,
    `**Sawal 2 — 3Sum:** **alag triplets jinka jod 0.** **Pehchaan: sort + tay ek + two pointers.** **O(n²), duplicate skip.** **Asli: -1,0,1,2,-1,-4 par [-1,-1,2], [-1,0,1]; random n=2000 par 1,32,132 triplets brute ke barabar, 3.94 ms vs 2,522 ms.**`,
    `**Sawal 3 — Longest Substring Without Repeating Characters:** **pehchaan: variable window, longest.** **O(n), O(alphabet).** **Asli: abcabcbb 3, pwwkew 3; n=10 lakh par best 23, left chaal 9,99,995.**`,
    `**Sawal 4 — Minimum Window Substring:** **pehchaan: variable window, shortest, need/have/req.** **O(n + m).** **Asli: ADOBECODEBANC aur ABC par BANC; edge cases a/aa khali, a/a a, aa/aa aa; 2000 random brute se 0 mismatch.**`,
    `**Ek-ek line me pehchaan:** **sorted + jodi/sima: opposite ends.** **Array saaf karna/linked list: slow-fast.** **k size: fixed window.** **"longest/shortest jahan shart": variable window.** **kSum: tay k-2, baaki two pointers.**`,
    `**Mulakat ka dhaancha (har sawal par):** (1) **Brute bolo aur uski laagat (3Sum O(n³): asli 2,522 ms n=2000).** (2) **Dikkat kahan (dohraav ya sorted hona).** (3) **Pattern ka naam.** (4) **Code.** (5) **Dry run chhote input par.** (6) **Complexity time + space.** (7) **Edge cases.**`,
    `**Edge case checklist:** [ ] **khali/ek element.** [ ] **sab barabar.** [ ] **negative.** [ ] **target ya k > n.** [ ] **duplicate.** [ ] **overflow (long long).** [ ] **t me duplicate akshar.** [ ] **jawab maujood nahi (-1/khali).**`,
    `**Zubani jawab ka dhaancha (Container):** **"Brute: har jodi O(n²). Dekha ki chaudai r-l ghat rahi hai, to chhoti deewar hi bottleneck: use hata do. Do pointers dono kinaaron se, O(n) time, O(1) space. Maine 3000 random par brute se milaya, dono 29,012,860."**`,
    `**Zubani jawab (Min Window):** **"Khidki r se badhti; need aur have ginti se pata ki valid hai; valid hote hi l se sikodta aur best update karta. r aur l dono sirf aage, isliye O(n + m). Edge: t me duplicate to ginti se tulna."**`,
    `**Practice order:** **pehle fixed window max sum -> container -> no-repeat -> 3Sum -> min window.** **Har ek ko pehle brute se likho, phir pattern lagao, aur dono ka random-test se milan karo (jaise maine kiya).**`,
    `**Aage ke follow-up:** **3Sum Closest, 4Sum, Trapping Rain Water (do pointers + max), Longest Repeating Character Replacement, Permutation in String (fixed window).** **Har ek isi chaar-pattern ka roop.**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya" maan lena.** (2) **Brute ko skip karna aur galat pattern pakadna.** (3) **Complexity na bolna.** (4) **Edge cases (khali, t me duplicate) bhoolna.** (5) **3Sum me duplicate skip bhoolna.** (6) **Substring ki jagah sirf lambai save karke jawab na dena.** (7) **Is page ke numbers ko LeetCode ka verdict samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): sample + random brute-jaanch. LeetCode judge nahi chala.
// 1 Container: {1,8,6,2,5,4,8,3,7} -> 49 ; 3000 random: brute = 2-ptr = 29012860 (2999 steps)
// 2 3Sum: {-1,0,1,2,-1,-4} -> [-1,-1,2] [-1,0,1] ; n=2000: 132,132 triplets (brute match), 3.94 ms
// 3 Longest no-repeat: abcabcbb -> 3 ; pwwkew -> 3 ; n=1e6 -> 23, l moves 999,995
// 4 Min window: ADOBECODEBANC / ABC -> BANC ; a/aa -> "" ; a/a -> a ; aa/aa -> aa ; 2000 random: 0 mismatch

// pattern cheat-sheet
// sorted + pair/sima          -> l, r opposite
// saaf karna / linked list    -> slow, fast
// size k                      -> fixed window
// longest/shortest + shart    -> variable window (while se sikodo)
// kSum                        -> sort, k-2 tay, baaki two pointers`, note:NOTE},
  mistakes:[
    `**Sirf sample chalakar sawal "solved" maan lena.** Maine har sawal ko random brute se bhi milaya (min window par 2000 jaanch, 0 mismatch); aap bhi chhote random test se apna code jaancho.`,
    `**Is page ke numbers ko LeetCode ka accept samajhna.** Asli judge nahi chala; sirf apna sample/brute-jaanch hai, LeetCode par khud submit karo.`],
  quiz:[
    {q:`Container With Most Water me kaunsi deewar hatate hain aur kyon?`, a:`**Chhoti wali**, kyunki chaudai ghat rahi hai aur ooncha hona tabhi kaam aata jab chhoti deewar badle. O(n), O(1).`},
    {q:`Min Window Substring me valid kaise pata?`, a:`**need ginti vs have ginti; have == req (alag akshar poore)**. Valid hote hi l se sikodo, best update.`}],
  recap:`Sach, chaar sawal (container, 3Sum, no-repeat, min window) pehchaan aur asli jaanch, pattern line, mulakat dhaancha, edge checklist, do zubani jawab, practice order, follow-up, galtiyan.`,
  can:[`Chaaron sawal ko pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Apne code ko random brute-test se jaanchne ki aadat laga sakte ho.`]},
];
