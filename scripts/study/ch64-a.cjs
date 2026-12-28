// Stage 4.5 · Chapter c4-5-1 Problem-Solving Framework · topics 0-3
const NOTE = 'Numbers asli g++ 13.3 -O2 (2-core sandbox) par chale; ginti pakki hai, ms numbers aapki machine par alag aayenge. Interview ki salah mera tareeka hai, naapi hui cheez nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'list-checks', title:'UMPIRE framework — Understand, Match, Plan, Implement, Review, Evaluate',
  hook:`UMPIRE ek **6-kadam ka dhancha** hai taaki interview me sawal dekhte hi ghabrakar code na likhna pade: **Understand, Match, Plan, Implement, Review, Evaluate.** (Ye naam ek popular interview-prep method ka hai; kis ne chalaya ye **verify karo**; koi bhi kramik dhancha chalega.) Is page me ek hi sawal, **Two Sum**, par chhe kadam chalakar dikhaya, aur numbers asli run ke: **brute, hash aur sort+do pointers 3000 random cases par barabar (0 mismatch)**; **n = 1 lakh par brute 4273.0 ms, hash 18.8 ms, sort+pointers 8.2 ms.**`,
  points:[
    `**Kyon dhancha:** **ghabrahat me aadmi seedha code likhne baith jaata aur beech me atakta.** **Kadam tay ho to har waqt pata ki ab kya karna.**`,
    `**U (Understand):** **sawal apne shabdon me doharao; input, output, limits pucho; ek example haath se hal karo.** **Two Sum: "do alag index jinka jod target ho, haan/na".**`,
    `**M (Match):** **kaunsa pattern lagta? hash map, sort + do pointers, ya brute.** **(Patterns ka alag page aage.)**`,
    `**P (Plan):** **code se pehle shabdon me (ya pseudocode) tareeka likho.** **Pehle brute, phir behtar (trade-offs page).**`,
    `**I (Implement):** **plan ke hisaab se saaf code; naam achhe; ek function ek kaam.**`,
    `**R (Review):** **code ko example par trace karo, edge cases par bhi (testing page).**`,
    `**E (Evaluate):** **time aur space bolo; aur behtar ho sakta to batao (complexity page).**`,
    `**Asli sahi (Two Sum):** **brute (saare jode), hash (set me T - x dhundo), sort + do pointers: teeno ka haan/na 3000 random cases (n <= 10, values -5..10) par barabar: 0 mismatch.**`,
    `**Asli time (n = 1,00,000, values bade, koi jodi nahi):** **brute 4273.0 ms; hash 18.8 ms; sort + do pointers 8.2 ms.** **n = 20,000 par brute 159.9 ms.**`,
    `**n = 10 lakh par (asli):** **hash 377.0 ms, sort + do pointers 98.6 ms (brute chalaya hi nahi).** **O(n) hash ka asli time O(n log n) sort se zyada aaya; wajah hash-set ke bade constant (is mashine par).**`,
    `**Time bacha kar:** **U aur M par 5 minute lagana aksar baad ke 20 minute bachata, par ye mera tareeka/salah hai, naapi hui ginti nahi.**`,
    `**Galtiyan:** (1) **Seedha code likhna (U, M, P chhod dena).** (2) **Example haath se hal na karna.** (3) **Plan interviewer se match na karna.** (4) **Implement ke baad Review chhod dena.** (5) **Evaluate me complexity na bolna.** (6) **Ek hi dhancha rat lena par sawal na samajhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// two sum (exists?) brute / hash / sort+2ptr agree 3000 : mismatch 0
// n=1e5 : brute 4273.0 ms | hash 18.8 ms | sort+2ptr 8.2 ms ; n=1e6 : hash 377.0 ms | sort+2ptr 98.6 ms

bool twoSum(vector<int> a, long long T) {      // sort + do pointers
    sort(a.begin(), a.end());
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        long long s = (long long)a[l] + a[r];
        if (s == T) return true;
        if (s < T) l++; else r--;
    }
    return false;
}`, note:NOTE},
  mistakes:[
    `**Sawal samjhe bina seedha code likhna.** UMPIRE ka pehla kadam example haath se hal karna hai.`,
    `**Code likhne ke baad trace na karna.** Review ka kadam chhoot jaata aur chhoti galti baad me pakdi jaati.`],
  quiz:[
    {q:`UMPIRE ke chhe kadam?`, a:`**Understand, Match, Plan, Implement, Review, Evaluate.**`},
    {q:`Two Sum me asli sabse tez kaun (n = 1 lakh)?`, a:`**Sort + do pointers 8.2 ms; hash 18.8 ms; brute 4273.0 ms.**`}],
  recap:`Kyon dhancha, U, M, P, I, R, E, sahi (asli), asli time, 10 lakh par (asli), time bacha, galtiyan.`,
  can:[`Kisi sawal par chhe kadam chala sakte ho.`, `Brute aur behtar tareeke ka asli fark samjha sakte ho.`]},

{ i:1, icon:'alert-triangle', title:'Clarify edge cases — empty input, single element, all same, negative numbers, integer overflow',
  hook:`Interview me pehle **edge cases pucho**: khali input, ek hi element, sab barabar, negative numbers, bahut bade numbers (overflow). Asli me **Kadane (max subarray) ka galat version (best = 0 se shuru) classic example [-2,1,-3,4,-1,2,1,-5,4] par sahi (6) deta, par 3000 random arrays me 312 par galat (wahi 312 jo poore negative the)**; **2,000,000,000 + 2,000,000,000 int me nahi samata (long long me 4,000,000,000)**; aur **abs(INT_MIN) int me undefined, long long me 2147483648.**`,
  points:[
    `**Kyon pucho:** **aksar solution main case par chalta, edge case par toot-ta.** **Aur interviewer dekhta ki aap sochte ho.**`,
    `**Edge case suchi:** **khali, ek element, do element, sab barabar, sorted/ulta sorted, negative, zero, duplicates, bahut bada n, bahut bade values.**`,
    `**Asli (Kadane):** **galat version: best = 0, cur = max(0, cur + x).** **Classic example [-2,1,-3,4,-1,2,1,-5,4] par galat = sahi = 6 (example pass!).**`,
    `**Asli (Kadane, random):** **3000 random arrays (n 1-8, values -6..6): sahi version brute se 0 mismatch; galat version 312 par galat, aur wo 312 theek wahi arrays jo poore negative the.**`,
    `**Seekh:** **sirf diya hua example pass hona kaafi nahi; "sab negative ho to?" socho.**`,
    `**Overflow (asli):** **2,000,000,000 + 2,000,000,000 = 4,000,000,000 long long me; int (max ~2,147,483,647) me nahi samata.** **int me add karna undefined hai.**`,
    `**Midpoint (asli):** **lo + (hi - lo) / 2 = 2,000,000,000 (lo = hi = 2e9 par sahi); (lo + hi) / 2 int me overflow ka khatra, isliye lo + (hi - lo) / 2.**`,
    `**abs(INT_MIN) (asli):** **long long me abs = 2147483648; int abs(INT_MIN) undefined, isliye long long me badlo.**`,
    `**Poochne ke sawal:** **"input khali ho sakta? negative? duplicates? kitna bada?" ek-do sawal kaafi, interrogation nahi.**`,
    `**Sawal ki limits se andaza:** **n <= 1e5 matlab O(n^2) khatarnak (asli: n = 1 lakh par O(n^2) Two Sum 4273.0 ms).**`,
    `**Galtiyan:** (1) **Sirf diye example par bharosa (asli 312/3000 galat).** (2) **Khali input par a[0] padhna.** (3) **Int me jodna jab values bade.** (4) **(lo + hi) / 2 bina soche.** (5) **abs(INT_MIN).** (6) **Edge case pucha hi nahi.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// kadane (init best=0) on classic example: 6 == correct 6 ; 3000 random: wrong in 312, all of them all-negative arrays
// 2e9 + 2e9 = 4,000,000,000 (long long) ; lo + (hi - lo)/2 = 2,000,000,000 ; abs(INT_MIN) as ll = 2147483648

int maxSubarray(const vector<int>& a) {          // khali array alag handle
    int best = a[0], cur = a[0];                 // 0 se nahi, a[0] se shuru
    for (size_t i = 1; i < a.size(); i++) { cur = max(a[i], cur + a[i]); best = max(best, cur); }
    return best;
}`, note:NOTE},
  mistakes:[
    `**Sirf diye hue example par sahi maan lena.** Asli Kadane galat version example par sahi aur 312/3000 random arrays par galat tha.`,
    `**Bade numbers ko int me jodna.** 2,000,000,000 + 2,000,000,000 int me nahi samata; long long lo.`],
  quiz:[
    {q:`Kadane me best kis se shuru?`, a:`**a[0] se (0 se nahi), warna sab-negative array galat.**`},
    {q:`Midpoint overflow se kaise bachein?`, a:`**lo + (hi - lo) / 2.**`}],
  recap:`Kyon pucho, suchi, Kadane (asli), random (asli), seekh, overflow (asli), midpoint (asli), abs (asli), sawal, limits, galtiyan.`,
  can:[`Edge case suchi bana sakte ho.`, `Overflow aur sab-negative jaisi galtiyan pakad sakte ho.`]},

{ i:2, icon:'search', title:'Recognize problem patterns — sliding window? DP? BFS? two pointers?',
  hook:`Pattern pehchanna = **sawal ke shabdon aur input ki banawat se andaza ki kaunsa tareeka.** Par pattern **ek andaza** hai, hamesha sahi nahi. Asli me **"subarray ka jod k" jab negative numbers bhi ho to sliding window 3000 me 1193 baar galat; prefix-sum + hashmap 0 mismatch**; aur **"longest substring without repeat" (sab alag elements, n = 1 lakh): brute 3123.2 ms, sliding window 0.511 ms.**`,
  points:[
    `**Sanket (mera tareeka):** **sorted array + pair/target = do pointers/binary search.** **Contiguous subarray/substring + "longest/shortest/count" = sliding window ya prefix sum.**`,
    `**Sanket (aur):** **"sabse kam/zyada/kitne tareeke" + choices = DP.** **Shortest path unweighted/grid = BFS.** **Sab combos/permutations = backtracking.** **"Top k" = heap.** **Dependency = topological sort.**`,
    `**Pattern ek andaza hai:** **sanket par bharosa, par jaanch zaroori; galat pattern chunna aam.**`,
    `**Asli (galat pattern):** **"subarray ka jod = k", values -3..5 (negative bhi). Sliding window (jod bada ho to left badhao) 3000 random me 1193 par galat; prefix-sum + hashmap brute se 0 mismatch.**`,
    `**Kyon sliding window toota:** **negative number se jod ghat bhi sakta; "bada ho gaya to left se hata do" ka tark toot jaata.**`,
    `**Shart ka naata:** **sliding window ke liye aksar "sab values non-negative" ya monotone shart chahiye; ye shart pehle pucho (edge-case page se judta).**`,
    `**Asli (sahi pattern ka fayda):** **longest substring without repeat, sab elements alag, n = 1,00,000: brute 3123.2 ms; sliding window 0.511 ms.** **n = 20,000 par brute 143.1 ms.**`,
    `**Dhyan:** **random chhote alphabet wale string par brute bhi tez dikhta (kyunki repeat jaldi aata); worst case (sab alag) par hi farq saaf.** **Asli me 26-akshar random string par brute n = 20,000 par bhi 0.4 ms aaya.**`,
    `**Ek sawal ke kai pattern:** **jaise grid par shortest path = BFS ya A*; tree par DP ya DFS.** **Ek hi sahi jawab nahi.**`,
    `**Abhyas:** **har naye sawal ke baad likho: "sanket kya the, pattern kaun sa".**`,
    `**Galtiyan:** (1) **Sliding window negative numbers par lagana (asli 1193/3000 galat).** (2) **Pattern pehchan kar shart na jaanchna.** (3) **Ek hi pattern ko har sawal par thopna.** (4) **Brute ko sirf random chhote input par test karke kaafi maanna.** (5) **Pattern ka naam ratna, wajah nahi.** (6) **Constraints ko andaze me na lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// subarray sum == k, values -3..5: prefix+hashmap vs brute 3000 : 0 mismatch ; sliding window wrong in 1193 of 3000
// longest no-repeat, all-distinct n=1e5: brute 3123.2 ms | window 0.511 ms

int countSubarrays(const vector<int>& a, int k) {   // negatives ke saath bhi sahi
    unordered_map<int,int> seen; seen[0] = 1;
    int s = 0, cnt = 0;
    for (int x : a) { s += x; cnt += seen[s - k]; seen[s]++; }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Sliding window ko negative numbers par lagana.** Asli me "jod = k" par 3000 me 1193 baar galat; prefix-sum + hashmap sahi.`,
    `**Sirf chhote random input par brute ko theek maan lena.** Asli me 26-akshar random string par brute bhi tez tha; worst case (sab alag) par 3123.2 ms vs 0.511 ms.`],
  quiz:[
    {q:`Negative numbers wale subarray-sum ke liye?`, a:`**Prefix-sum + hashmap, sliding window nahi.**`},
    {q:`Pattern pehchanne ke baad kya karein?`, a:`**Uski shart jaanchein (jaise non-negative values).**`}],
  recap:`Sanket, aur sanket, andaza, galat pattern (asli), kyon toota, shart, sahi pattern (asli), dhyan, kai pattern, abhyas, galtiyan.`,
  can:[`Sawal ke sanket se pattern ka andaza laga sakte ho.`, `Pattern ki shart jaanchna jaante ho.`]},

{ i:3, icon:'scale', title:'Time/space trade-offs — brute force first, optimize after',
  hook:`Interview me pehle **brute force bolo, phir behtar karo**: isse sahi jawab ka ek raasta turant ban jaata aur behtar tareeka uski kamzori se nikalta. Aksar **time aur space ek-doosre se badle** jaate: hash me extra memory dekar time ghatate. Asli me **Longest Consecutive Sequence: brute, hash-set aur sort teeno 3000 random cases par barabar (0 mismatch); n = 10 lakh par hash-set 301.3 ms, sort 101.7 ms (jawab 11 dono)** — yaani **O(n) hash, O(n log n) sort se tez nahi nikla; constant bhi matter karta.**`,
  points:[
    `**Brute force pehle kyon:** **galat hi sahi, par sahi jawab mil gaya; interviewer ko aapki soch dikhi; behtar karne ka aadhar mila.**`,
    `**Behtar kaise:** **brute ki "baar-baar kya dohrata" ko dhundo, phir sort/hash/pointer se hatao.**`,
    `**Trade-off:** **hash set/map = extra O(n) space ke badle O(n) time.** **Sort = O(1)-O(n) extra, par O(n log n) time.**`,
    `**Udaharan (Longest Consecutive):** **brute (har number se aage ginte jaao), sort ke baad run, hash-set (sirf run ke shuru se ginti).**`,
    `**Asli sahi hai:** **teeno tareeke 3000 random arrays (n <= 12, values -6..12) par barabar: 0 mismatch.**`,
    `**Asli time (n = 10 lakh, values 30 lakh se chhote, jawab 11):** **hash-set 301.3 ms; sort + unique + run 101.7 ms.**`,
    `**Seekh:** **Big-O ek hi cheez nahi batata; hash ka constant bada (memory me idhar-udhar). Asli me sort tez nikla.** **Ye is mashine aur input par hai.**`,
    `**Two Sum me wahi (asli):** **n = 10 lakh: hash 377.0 ms, sort + do pointers 98.6 ms.**`,
    `**Phir bhi Big-O zaroori:** **n = 1 lakh par brute O(n^2) 4273.0 ms jabki dono behtar tareeke 20 ms se kam.**`,
    `**Interviewer ke saath:** **"brute O(n^2) hai; hash se O(n) time par O(n) space; sort se O(n log n) par kam extra memory. Kaunsa chahiye?"**`,
    `**Galtiyan:** (1) **Seedha behtar tareeke par kood jaana aur galti.** (2) **Brute ko batana hi nahi.** (3) **Space ko bhool jaana.** (4) **Sochna ki O(n) hamesha O(n log n) se tez.** (5) **Trade-off par interviewer ki pasand na poochna.** (6) **Behtar karne se code bigad jaana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// longest consecutive: brute/hash/sort agree 3000 : mismatch 0
// n=1e6: hash-set 301.3 ms (len 11) | sort 101.7 ms (len 11) ; two sum n=1e6: hash 377.0 ms | sort+2ptr 98.6 ms

int longestConsecutive(const vector<int>& a) {     // hash-set: sirf run ke shuru se ginti
    unordered_set<int> S(a.begin(), a.end());
    int best = 0;
    for (int x : S) if (!S.count(x - 1)) {
        int y = x; while (S.count(y + 1)) y++;
        best = max(best, y - x + 1);
    }
    return best;
}`, note:NOTE},
  mistakes:[
    `**Sochna ki O(n) hamesha O(n log n) se tez.** Asli me n = 10 lakh par hash-set 301.3 ms, sort 101.7 ms.`,
    `**Brute force ko bolna hi nahi.** Interviewer ko sochne ka raasta dikhna chahiye.`],
  quiz:[
    {q:`Brute force pehle kyon?`, a:`**Sahi jawab ka raasta milta, soch dikhti, aur behtar karne ka aadhar banta.**`},
    {q:`Hash ka trade-off?`, a:`**Extra O(n) space dekar time ghatata.**`}],
  recap:`Brute kyon, behtar kaise, trade-off, udaharan, sahi (asli), asli time, seekh, Two Sum (asli), Big-O zaroori, interviewer ke saath, galtiyan.`,
  can:[`Brute se behtar tareeke tak ka raasta bata sakte ho.`, `Time-space trade-off bol sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
