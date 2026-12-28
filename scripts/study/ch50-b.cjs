// Stage 4.2 · Chapter c4-2-3 Prefix Sum & Difference Array · topics 3-4
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:3, slug:'running-sum-product-except-self-subarray-sum-equals-k', icon:'cube', title:'Running sum, product except self, subarray sum equals k',
  hook:`Prefix idea ke **teen mashhoor roop**: **running sum (khud prefix)**, **product except self (left x right guna)**, aur **subarray sum = k (prefix + hash map).** Asli me **subarray sum = k: n=8000 par brute 3,20,04,000 jodi (11 ms) vs hash 0.062 ms, dono me 1,58,076 subarray.**`,
  points:[
    `**Running Sum of 1d Array:** **r[i] = a[0] + ... + a[i].** **Yahi prefix hai.** **Asli me 1,2,3,4 -> 1 3 6 10.** **O(n), in-place bhi ho sakta.**`,
    `**Product of Array Except Self:** **har i ke liye baaki sab ka guna, bina division.** **Idea: L[i] = a[0..i-1] ka guna, R[i] = a[i+1..n-1] ka; jawab L[i] x R[i].**`,
    `**Space O(1) wali chaal:** **pehle jawab me L bharo (left se), phir right se ek chalta p = 1 se guna karte jao.** **Asli me 1,2,3,4 -> 24 12 8 6.**`,
    `**Zero ke saath (asli):** **1,2,0,4 -> 0 0 8 0.** **"Poora guna / a[i]" tareeka yahan toot jaata (0 se bhaag).** **Isliye left x right.**`,
    `**Bada array aur overflow:** **guna bahut tezi se bada.** **Asli me n=10 lakh, values 1..5: asli guna int me nahi aata, isliye maine (mod 1,000,000,007) L, R ke saath nikaala aur 1000 random index par "poora guna x a[i] ka modular inverse" se milaya: 0 mismatch.** **LeetCode me guarantee hoti ki jawab 32-bit me aata.**`,
    `**Subarray Sum Equals K (count karo kitne):** **prefix sum s; "pehle kitni baar prefix = s - k aaya" jodo; phir s ki ginti badhao.** **Kyon: P[j] - P[i] = k <=> P[i] = P[j] - k.**`,
    `**Hash map shuru me m[0] = 1:** **(khali prefix).** **Asli me array 3,4,7,2, k = 7 par bina m[0]=1: 1 (galat), saath me: 2 (sahi: {3,4} aur {7}).**`,
    `**Asli ginti (-5..5 values, k = 7):** **n=2000: brute 20,01,000 jodi, 0.7 ms vs hash 0.027 ms, count 14,804.** **n=4000: 80,02,000, 2.8 ms vs 0.033 ms, 50,086.** **n=8000: 3,20,04,000, 11.0 ms vs 0.062 ms, 1,58,076.** **Teeno me match.**`,
    `**Negative numbers me bhi chalta:** **sliding window yahan fail (pichhla page: 699/5000 galat), prefix + hash nahi.** **Isliye "negative ho sakte ho" sunte hi prefix + hash.**`,
    `**n=10 lakh par:** **hash tareeka 10.4 ms, count 117,326,039 (aaj bhi int me; bahut bade n par count long long lo).** **Alag-alag prefix values sirf 6,398 (chhoti range ki wajah se).**`,
    `**Complexity:** **O(n) average time, O(n) space (hash).** **Worst case hash O(n²) (anti-hash; competitive me custom hash/sort).**`,
    `**Doosre sawal isi dhaanche ke:** **Subarray sums divisible by k, longest subarray sum = k (pehli baar ka index yaad rakho), binary subarrays with sum, contiguous array (0 -> -1).**`,
    `**Galtiyan:** (1) **Product me division se zero par fail.** (2) **m[0] = 1 bhoolna.** (3) **Map update ko lookup se pehle karna (k = 0 par khud ko ginna).** (4) **int guna overflow.** (5) **Negative par window.** (6) **Count ko int me rakhna jab bahut bade ho sakta.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// running sum {1,2,3,4} -> 1 3 6 10
// product except self {1,2,3,4} -> 24 12 8 6 ; {1,2,0,4} -> 0 0 8 0
// subarray sum = k (k=7, values -5..5)
// n      brute pairs      brute ms | hash ms   | count (match)
// 2000     2,001,000        0.7    | 0.027     | 14,804
// 4000     8,002,000        2.8    | 0.033     | 50,086
// 8000    32,004,000       11.0    | 0.062     | 158,076
// {3,4,7,2}, k=7 : bina m[0]=1 -> 1 (galat) ; m[0]=1 ke saath -> 2

vector<int> out(n); int p = 1;
for (int i = 0; i < n; i++) { out[i] = p; p *= a[i]; }
p = 1;
for (int i = n - 1; i >= 0; i--) { out[i] *= p; p *= a[i]; }

unordered_map<long long,int> m; m[0] = 1; long long s = 0, cnt = 0;
for (int x : a) { s += x; auto it = m.find(s - k); if (it != m.end()) cnt += it->second; m[s]++; }`, note:NOTE},
  mistakes:[
    `**Hash map me m[0] = 1 daalna bhool jaana.** Asli me 3,4,7,2 (k=7) par jawab 1 aaya; sahi 2, kyonki shuru se bana subarray chhoot gaya.`,
    `**Product except self me poore guna ko a[i] se bhaag dena.** 1,2,0,4 jaise array me zero se bhaag ho jaata; left x right wala tareeka sahi (0 0 8 0).`],
  quiz:[
    {q:`Subarray sum = k me kaunsa dhaancha aur kyon negative par bhi chalta?`, a:`**Prefix sum + hash map: P[j] - P[i] = k <=> P[i] = P[j] - k, m[0] = 1 ke saath.** Window ki tarah sum ke monotonic hone par nirbhar nahi.`},
    {q:`Product except self bina division kaise?`, a:`**Left guna x right guna** (L[i] x R[i]); O(1) extra me do pass (left se bharo, right se chalta p).`}],
  recap:`Running sum, product except self, O(1) space chaal, zero, overflow, subarray sum = k, m[0]=1, asli ginti, negatives, n=10 lakh, complexity, doosre sawal, galtiyan.`,
  can:[`Product except self bina division likh sakte ho.`, `Subarray sum = k ko prefix + hash map se negative ke saath bhi hal kar sakte ho.`]},

{ i:4, slug:'practice-range-sum-query-product-of-array-except-self-subarray-sum-equals-k-continuous-subarray-sum', icon:'target', title:'Practice: Range Sum Query, Product of Array Except Self, Subarray Sum Equals K, Continuous Subarray Sum',
  hook:`Chaar sawal, **har ek ka pehchaan-dhaancha, jaanch aur mulakat ka jawab.** **Maine chaaron ko g++ 13.3 par sample aur random-brute se jaancha:** **RSQ (0,2) = 1, (2,5) = -1, (0,5) = -3; product 24 12 8 6; subarray sum k par brute se match; Continuous Subarray Sum par 5000 random jaanch me 0 mismatch.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Sab sample aur apni random brute-jaanch par hai; aap LeetCode par khud submit karo.**`,
    `**Sawal 1 — Range Sum Query (Immutable):** **prefix sum, P[r+1] - P[l].** **O(n) build, O(1) query.** **Asli sample -2,0,3,-5,2,-1: (0,2) = 1, (2,5) = -1, (0,5) = -3.** **Asli ginti n=4 lakh, 20,000 queries: 947.9 ms vs 2.9 ms.**`,
    `**Sawal 2 — Product of Array Except Self:** **left x right guna, bina division.** **O(n), extra O(1) (output ke alawa).** **Asli: 1,2,3,4 -> 24 12 8 6; 1,2,0,4 -> 0 0 8 0.**`,
    `**Sawal 3 — Subarray Sum Equals K:** **prefix + hash map, m[0] = 1.** **O(n).** **Asli: n=8000 par 1,58,076 subarray, brute se match; 3,4,7,2 (k=7) par 2.**`,
    `**Sawal 4 — Continuous Subarray Sum (multiple of k, lambai >= 2):** **prefix sum ka mod k map me pehli baar ka index; wahi mod dobara aaye aur index fark >= 2 to haan.** **Map me m[0] = -1.**`,
    `**Continuous Subarray Sum asli jaanch:** **23,2,4,6,7 aur k=6: haan (2,4 ya poora).** **23,2,6,4,7 aur k=6: haan.** **23,2,6,4,7 aur k=13: nahi.** **5000 random chhote test (n <= 8, k <= 9) me brute se 0 mismatch.**`,
    `**Negative mod ka jaal:** **asli me C++ me -7 % 3 = -1 (python jaisa 2 nahi).** **Isliye ((s % k) + k) % k.** **Java me bhi -7 % 3 = -1.**`,
    `**"Pehli baar ka index" kyon:** **length >= 2 ke liye sabse door ka purana index chahiye, isliye map me sirf pehli baar daalo, dobara overwrite mat karo.**`,
    `**Pehchaan ek-ek line me:** **"range sum bahut baar" -> prefix.** **"ek chhod kar baaki sab" -> left x right.** **"subarray ka sum = k (negative ok)" -> prefix + hash.** **"multiple of k" -> prefix mod k + hash.**`,
    `**Mulakat ka dhaancha:** (1) **Brute (O(n²) subarray) bolo.** (2) **Prefix ka idea: P[j] - P[i].** (3) **Hash me kya rakhun (count ya pehla index).** (4) **Code.** (5) **m[0] aur negative-mod edge.** (6) **Complexity time + space.**`,
    `**Zubani jawab (Subarray Sum K):** **"Brute har subarray O(n²). Maine prefix sum liya: subarray (i, j] ka sum P[j] - P[i], k chahiye to P[i] = P[j] - k. Har j par pehle ke itne prefix dekhne ka count hash map se O(1). m[0] = 1. Negative me bhi sahi, window nahi. O(n) time, O(n) space. Asli me n=8000 par brute se count 1,58,076 barabar."**`,
    `**Practice order:** **RSQ -> product except self -> subarray sum k -> continuous subarray sum -> (agla) 2D RSQ, range addition.** **Har ek ko pehle brute se likho aur random-test se milao.**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya" maan lena.** (2) **m[0] = 1 (ya -1) bhoolna.** (3) **Negative mod ka dhyan na rakhna.** (4) **Map me index overwrite karna (length >= 2 toot jaata).** (5) **Prefix int me.** (6) **Is page ke numbers ko LeetCode ka accept samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): sample + random brute-jaanch. LeetCode judge nahi chala.
// 1 RSQ {-2,0,3,-5,2,-1}: (0,2)=1 (2,5)=-1 (0,5)=-3
// 2 Product except self {1,2,3,4} -> 24 12 8 6 ; {1,2,0,4} -> 0 0 8 0
// 3 Subarray sum = k: n=8000 -> 158,076 (brute match) ; {3,4,7,2},k=7 -> 2
// 4 Continuous subarray sum: {23,2,4,6,7},6 -> true ; {23,2,6,4,7},6 -> true ; {23,2,6,4,7},13 -> false
//   5000 random brute tests : 0 mismatches ; C++ -7 % 3 = -1

unordered_map<int,int> first; first[0] = -1; int s = 0;
for (int i = 0; i < n; i++) {
    s = ((s + a[i]) % k + k) % k;
    if (first.count(s)) { if (i - first[s] >= 2) return true; }
    else first[s] = i;           // sirf pehli baar
}
return false;`, note:NOTE},
  mistakes:[
    `**Continuous Subarray Sum me map me index baar-baar overwrite karna.** Pehli baar ka index hi rakho, warna "lambai >= 2" wala check galat ho jaata.`,
    `**Negative sum par % k seedha lena.** Asli me C++ me -7 % 3 = -1 aaya; ((s % k) + k) % k lagao.`],
  quiz:[
    {q:`Continuous Subarray Sum me hash map me kya rakhte aur kyon m[0] = -1?`, a:`**Prefix mod k ka pehli baar ka index; m[0] = -1 khali prefix ke liye** taaki shuru se bana subarray (lambai >= 2) pakda jaaye.`},
    {q:`Product except self me division kyon nahi?`, a:`**Zero ho to bhaag toot jaata**; left x right se 1,2,0,4 -> 0 0 8 0 sahi.`}],
  recap:`Sach, RSQ, product except self, subarray sum k, continuous subarray sum, asli jaanch, negative mod, pehla index, pehchaan, dhaancha, zubani jawab, practice order, galtiyan.`,
  can:[`Chaaron sawal ko prefix-pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Negative mod aur m[0] jaise edge cases pakad sakte ho.`]},
];
