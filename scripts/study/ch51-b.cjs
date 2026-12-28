// Stage 4.3 · Chapter c4-3-1 Arrays & Strings · topics 3-4
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'boyer-moore-majority-vote-find-element-appearing-n-2-times-o-1-space', icon:'users', title:'Boyer-Moore majority vote — find element appearing >n/2 times O(1) space',
  hook:`**Chunav ka jod-ghatao:** **har alag-alag jodi ek-doosre ko "kaat" deti hai; jo bacha wahi majority ka ummeedwar.** Asli me **n=10 lakh aur 40 lakh par ek pass, O(1) space**; aur **bina majority wale array me ummeedwar mil to jaata hai par verify pass me fail hota hai.**`,
  points:[
    `**Majority element:** **jo n/2 se zyada baar aaye.** **Agar maujood ho to ek hi ho sakta.** **Hash map: O(n) time, O(n) space. Sort: O(n log n). Boyer-Moore: O(n) time, O(1) space.**`,
    `**Algorithm:** [[if (c == 0) { cand = x; c = 1; } else if (x == cand) c++; else c--;]] **Har alag element ek cand ko "kaat" deta.** **Majority zyada hai, isliye sab kaatne ke baad bhi bach jaata.**`,
    `**Sahi kyon (soch):** **har baar jab cand ke khilaaf x aaya, ek cand aur ek non-cand ki jodi ban gayi aur dono hat gaye.** **Majority ke n/2 se zyada hain, isliye sab jodiyon me hat kar bhi kam se kam ek bachega.**`,
    `**Verify pass ZAROORI (agar majority guaranteed nahi):** **candidate sirf "ummeedwar" hai.** **Asli me {1,2,3,4,5}: candidate 5, par uski ginti 1 (majority nahi).** **LeetCode ka "majority hamesha hai" wala sawal verify chhod sakta.**`,
    `**Asli bina-majority test:** **n=10 lakh me 7 ki ginti 4,23,599 (n/2 se kam, majority nahi): BM candidate 7, verify fail (False).** **n=40 lakh: 7 ki ginti 16,94,642 (majority nahi), candidate 7, verify fail.** **Yeh dikhata ki candidate bhale sahi ho, dawa sirf verify se pakki.**`,
    `**Time (asli):** **n=10 lakh: BM (ek pass + verify pass) 5.17 ms; hash map (1000 alag key) 3.31 ms.** **n=40 lakh: 21.12 ms vs 13.11 ms.** **Yaani is chhoti key-range par hash bhi tez; BM ka asli fayda O(1) space hai, hamesha tez hona nahi.**`,
    `**Jaanch (asli):** **5000 random array (n <= 11, values 0..2) me jahan majority maujood tha, BM ne kabhi nahi chhoda (missed = 0).**`,
    `**Complexity:** **time O(n) (verify ke saath 2 pass), space O(1).**`,
    `**Doosre tareeke:** **sort karke beech ka element (majority hamesha beech me), randomization (random pick, verify), bit-by-bit vote, hash map.**`,
    `**n/3 variant (Majority Element II):** **> n/3 baar aane wale: zyada se zyada 2 ho sakte.** **Do candidates aur do counts; teesra alag aaye to dono ghatao.** **Phir verify.** **Asli {1,1,1,3,3,2,2,2}: candidates 2 aur 1 (dono 3 baar, n/3 = 2.67 se zyada).**`,
    `**General n/k:** **k-1 candidates (Misra–Gries), verify pass.** **Stream me heavy hitters.**`,
    `**Dhyan:** **count c = 0 par naya candidate, aur pehle x == cand wali shart ke baad hi c--.** **Candidate badalte waqt c = 1 (0 nahi).**`,
    `**Galtiyan:** (1) **Verify pass bhoolna jab majority guaranteed nahi.** (2) **c = 0 par candidate badalte hue c = 0 rakhna.** (3) **n/3 me ek hi candidate rakhna.** (4) **Candidate ko hi "majority" maan kar print karna.** (5) **Sorted array maan lena.** (6) **BM ko "hamesha hash se tez" samajhna (asli me chhoti key-range par hash tez nikla).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// {1,2,3,4,5} : candidate=5, ginti=1 -> majority nahi (verify zaroori)
// n=1e6, 7 ki ginti 423,599 (majority nahi): BM cand=7, verified=false, BM 5.17 ms ; hash 3.31 ms
// n=4e6, 7 ki ginti 1,694,642 (majority nahi): BM 21.12 ms ; hash 13.11 ms
// random 5000: majority tha par BM ne miss kiya = 0
// n/3 variant {1,1,1,3,3,2,2,2} -> candidates 2 aur 1

int cand = 0, c = 0;
for (int x : a) {
    if (c == 0) { cand = x; c = 1; }
    else if (x == cand) c++;
    else c--;
}
int cnt = 0; for (int x : a) cnt += (x == cand);
bool hasMajority = cnt > n / 2;      // verify pass`, note:NOTE},
  mistakes:[
    `**Candidate ko seedha majority maan lena (verify pass chhodna).** Asli me {1,2,3,4,5} par candidate 5 mila jiski ginti sirf 1 thi.`,
    `**Boyer-Moore ko hamesha hash map se tez maanna.** Asli me 10 lakh elements (1000 alag key) par hash 3.31 ms aur BM (verify ke saath) 5.17 ms nikla; BM ka fayda O(1) space.`],
  quiz:[
    {q:`Boyer-Moore ka space aur verify kyon?`, a:`**O(1) space, O(n) time.** Candidate sirf ummeedwar hai; majority guaranteed na ho to ginti se verify zaroori (asli: {1,2,3,4,5} me candidate 5, ginti 1).`},
    {q:`n/3 se zyada aane wale kitne ho sakte?`, a:`**Zyada se zyada 2**, isliye do candidates aur do counts, phir verify.`}],
  recap:`Majority problem, algorithm, sahi kyon, verify, asli bina-majority test, asli time, jaanch, complexity, doosre tareeke, n/3, n/k, dhyan, galtiyan.`,
  can:[`Boyer-Moore likh kar verify pass ke saath O(1) space me majority nikaal sakte ho.`, `n/3 variant ka dhaancha bata sakte ho.`]},

{ i:4, slug:'string-problems-anagrams-palindromes-string-matching-kmp-rabin-karp', icon:'quote', title:'String problems — anagrams, palindromes, string matching (KMP, Rabin-Karp)',
  hook:`String ke teen bade sawal: **anagram (ek hi akshar ek hi ginti)**, **palindrome (ulta-seedha barabar)**, **string matching (badi string me chhoti dhoondo).** Asli me **anagram n=40 lakh: ginti-array 3.06 ms vs sort 159 ms**; **matching worst case n=4 lakh: naive 158 crore tulna (591 ms) vs KMP ~8 lakh (1.1 ms)**; **Rabin-Karp me chhota mod (101) par 1,984 jhoothe match.**`,
  points:[
    `**Anagram check:** **dono string ke akshar ginti barabar.** **Ek 26-size array: ek me +1, doosre me -1, ant me sab 0?** **O(n), O(1) (26).** **Sort karke tulna O(n log n).**`,
    `**Asli anagram ginti:** **n=10 lakh: ginti 0.88 ms vs sort 49.44 ms.** **n=20 lakh: 2.71 vs 99.22 ms.** **n=40 lakh: 3.06 vs 159.19 ms.** **Dono tareeke ka jawab barabar (sahi).**`,
    `**Group anagrams / find all anagrams in s:** **fixed window (pichhla chapter) + ginti array.** **Group: har string ka sorted roop ya 26-ginti key banakar hash map.**`,
    `**Palindrome check:** **do pointers dono kinaare se (O(n), O(1)).**`,
    `**Palindromic substrings ginna / longest palindromic substring: "centre se failao":** **2n-1 centres (akshar par aur do aksharon ke beech), har centre se l--, r++ jab tak barabar.** **O(n²) worst, O(1) space.**`,
    `**Asli expand-around-center:** **a ke 3000 akshar (sab 'a'): 45,01,500 palindromic substrings = n(n+1)/2, utne hi kadam (O(n²) worst).** **Random 26-akshar ki 3000 lambai string: sirf 3,247 (zyadatar 1-2 lambai wale).**`,
    `**Behtar: Manacher O(n) (docs/aage), DP O(n²) space O(n²).** **Mulakat me expand-center kaafi.**`,
    `**String matching (P ko T me dhoondo), naive:** **har shuruaat par P ko T se milao.** **Worst O(n x m): T = aaaa...a, P = aa...ab.**`,
    `**Asli naive worst (T = a ki n baar, P = (m-1) a + b, m = n/100):** **n=1 lakh, m=1000: 9,90,01,000 tulna, 30.65 ms.** **n=2 lakh, m=2000: 39,60,02,000, 146.95 ms.** **n=4 lakh, m=4000: 158,40,04,000, 591.25 ms.** **n dugna par ~4 guna: O(nm).**`,
    `**KMP:** **P ka "failure/lps" array banao: har prefix ka sabse lamba proper prefix jo suffix bhi ho.** **Mismatch par T me peeche nahi jaate, P ke pointer ko f[k-1] par le jaate.** **O(n + m) time, O(m) space.**`,
    `**Asli KMP (wahi worst):** **tulna ~2,00,001 (n=1 lakh), 4,00,001 (2 lakh), 8,00,001 (4 lakh): kul ~2n.** **Time 0.196, 0.547, 1.112 ms.** **std::find us size par 1.497, 6.487, 22.726 ms (library ka simple algorithm, KMP se dheema yahan).** **Teeno ne jawab "nahi mila" diya (barabar).**`,
    `**Rabin-Karp:** **rolling hash: window ka hash O(1) me badlo, hash barabar ho to tabhi asli tulna.** **Average O(n + m); worst O(nm) (bahut collision).**`,
    `**Hash ke collision (asli):** **n=2 lakh, m=8 random, asli match 0.** **mod=101: 1,984 jhoothe match (false positives).** **mod=10,007: 23.** **mod=1,000,000,007: 0.** **Isliye hit par tulna zaroori aur bada mod / do mod.**`,
    `**Kab kya:** **ek baar dhoondna: std::find ya naive theek.** **Bahut baar / worst case ka dar: KMP.** **Bahut saare patterns ya 2D: Rabin-Karp / Aho-Corasick (docs).**`,
    `**Galtiyan:** (1) **Anagram me case/space ka dhyan na rakhna.** (2) **Palindrome expand me sirf akshar-centre rakhna (even lambai chhoot jaati).** (3) **KMP me lps galat banana.** (4) **Rabin-Karp me hit par tulna na karna.** (5) **Hash me negative mod.** (6) **Naive matching ko worst case me bhi theek maanna (asli: 591 ms vs 1.1 ms).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// anagram n=1e6/2e6/4e6 : ginti 0.88/2.71/3.06 ms ; sort 49.44/99.22/159.19 ms
// palindromic substrings a^3000 : 4,501,500 = n(n+1)/2 ; random26: 3,247
// matching worst (T=a^n, P=a^(m-1) b, m=n/100)
// n       naive cmps       naive ms | KMP cmps(~)  KMP ms  | std::find ms
// 100000      99,001,000      30.65 |   200,001    0.196   |  1.497
// 200000     396,002,000     146.95 |   400,001    0.547   |  6.487
// 400000   1,584,004,000     591.25 |   800,001    1.112   | 22.726
// Rabin-Karp n=2e5 m=8 (asli match 0): mod 101 -> 1984 false+ ; 10007 -> 23 ; 1e9+7 -> 0

vector<int> f(m, 0);                       // KMP failure
for (int i = 1, k = 0; i < m; i++) {
    while (k && P[i] != P[k]) k = f[k - 1];
    if (P[i] == P[k]) k++;
    f[i] = k;
}
for (int i = 0, k = 0; i < n; i++) {
    while (k && T[i] != P[k]) k = f[k - 1];
    if (T[i] == P[k]) k++;
    if (k == m) { /* match at i-m+1 */ k = f[k - 1]; }
}`, note:NOTE},
  mistakes:[
    `**Rabin-Karp me hash barabar hote hi match maan lena.** Asli me mod=101 par 1,984 jhoothe match aaye (asli match 0); hit par seedhi tulna karo aur bada mod lo.`,
    `**Naive matching ko worst case me bhi theek maanna.** T = aaa..a, P = aa..ab par n=4 lakh me 158 crore tulna (591 ms) lagi, KMP ne ~8 lakh me kar diya.`],
  quiz:[
    {q:`KMP ki complexity aur naive ka worst case?`, a:`**KMP O(n + m); naive O(n x m)** (T = a^n, P = a^(m-1)b). Asli n=4 lakh par 591 ms vs 1.1 ms.`},
    {q:`Anagram check sort se behtar kaise?`, a:`**26-size ginti array: ek me +1, doosre me -1, sab 0?** O(n) time, O(1) space; asli n=40 lakh par 3.06 ms vs sort 159 ms.`}],
  recap:`Anagram, asli ginti, group/find anagrams, palindrome, expand center, asli ginti, Manacher, naive matching, asli naive worst, KMP, asli KMP, Rabin-Karp, collision (asli), kab kya, galtiyan.`,
  can:[`Anagram, palindrome (expand center) aur KMP likh sakte ho.`, `Rabin-Karp ke collision ka kaaran aur ilaaj bata sakte ho.`]},
];
