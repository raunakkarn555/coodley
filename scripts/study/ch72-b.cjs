// Stage 4.6 · Chapter c4-6-7 String Algorithms · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par LeetCode ka asli judge nahi chalaya. Hash collision wale numbers is seed/base ke hain; dusre base par thode alag aa sakte.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'ruler', title:'Z-algorithm — Z-array and pattern search',
  hook:`**Z-array:** z[i] = i se shuru hone wale suffix ka s ke saath sabse lamba common prefix. **Pattern search:** p + "#" + t ka Z-array, jahan z[i] == m wahin match. Time **O(n + m).** Asli: **Z-array har i par seedhe compare wale brute se 3000 par 0 mismatch; Z-search naive se 3000 par 0**; **n = 1 crore par 79.5 ms** (LPS ka 81.1 ms).`,
  points:[
    `**Z-array ka matlab:** **z[i] = s aur s[i..] kitne akshar tak ek jaise.**`,
    `**Example (asli):** **"aabxaabxcaabxaabxay" ke pehle 10 Z: 19 1 0 0 4 1 0 0 0 8.** z[0] ko poori lambai (19) rakha.`,
    `**Z-box idea:** **ab tak ka sabse door tak gaya match ka tukda (l, r) yaad rakho.**`,
    `**Reuse:** **agar i < r to z[i] ko pehle se pata (z[i - l]) se shuru karo, r se aage jaana ho tabhi akshar compare karo.**`,
    `**Time:** **O(n) amortised, kyunki r kabhi peeche nahi jaata.**`,
    `**Pattern search:** **c = p + "#" + t; z[i] == m to p text ke i - m - 1 par shuru.**`,
    `**Sahi (asli):** **n <= 14 par 3000 strings me Z har i par seedhe compare wale brute se barabar: 0 mismatch.**`,
    `**Sahi (asli):** **3000 cases me Z se mile saare match positions naive ke barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 1 crore random binary par Z 79.5 ms; LPS usi par 81.1 ms.** Dono ek hi daam ke.`,
    `**Kab konsa:** **meri pasand: jab prefix se match poochha ho to Z; jab period ya border chahiye to LPS.** Ye pasand hai, kanoon nahi.`,
    `**Galtiyan:** (1) **Separator bhoolna.** (2) **z[0] ko 0 rakhna aur use jod dena.** (3) **r ko update na karna.** (4) **min(r - i, z[i - l]) bhoolna.** (5) **Bina separator ke z[i] > m.** (6) **Z aur LPS ko aapas me badal dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Z-array vs brute 3000 : 0 ; Z-search vs naive 3000 : 0 ; n=1e7: 79.5 ms
vector<int> zf(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    z[0] = n;
    int l = 0, r = 0;
    for (int i = 1; i < n; i++) {
        if (i < r) z[i] = min(r - i, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
}`, note:NOTE},
  mistakes:[
    `**Pattern aur text ke beech separator bhoolna.** Match pattern ke bahar bah jaata.`,
    `**min(r - i, z[i - l]) ke bina seedha compare.** Time O(n^2) ho sakta.`],
  quiz:[
    {q:`z[i] kya hai?`, a:`**i se shuru suffix aur s ka sabse lamba common prefix.**`},
    {q:`Z-search me match kab?`, a:`**Jab p + "#" + t me z[i] == m.**`}],
  recap:`Matlab, example, Z-box, reuse, time, search, sahi, sahi, speed, kab konsa, galtiyan.`,
  can:[`Z-array haath se bhar sakte ho.`, `Z se pattern search kar sakte ho.`]},

{ i:5, icon:'hash', title:'Rolling hash — Rabin-Karp, polynomial hash, mod choice',
  hook:`**Rolling hash:** har window ka ek number (hash); window ek akshar aage khiskne par hash O(1) me badalta. Hash barabar ho to **verify karke** match maano (Rabin-Karp). Asli: **Rabin-Karp (hash + verify) naive se 3000 par 0 mismatch**; **mod 1e9+7 par 10 lakh alag strings me 516 collision (andaza n^2/2p = 500)**; **mod 2^61-1 par 0**; **mod 2^64 par random me 0, par Thue-Morse string par 4 alag bases par hash barabar jabki string alag.**`,
  points:[
    `**Polynomial hash:** **h = s[0] * B^(m-1) + ... + s[m-1], kisi mod M me.**`,
    `**Roll:** **naya hash = (purana - s[i] * B^(m-1)) * B + s[i + m].** Ek jod, ek guna, mod.`,
    `**Rabin-Karp:** **p ka hash aur har window ka hash milao; barabar to verify (seedha compare) karo.** Verify se galat match nahi.`,
    `**Sahi (asli):** **hash + verify naive se 3000 par barabar: 0 mismatch.**`,
    `**Collision aana normal:** **10 lakh alag random strings (lambai 12), mod 1e9+7: 516 jode ek hi hash par.** Andaza n^2 / (2p) = 500; paas hai.`,
    `**Bada mod (asli):** **mod 2^61-1 par usi input par 0 collision.** Guna 128-bit me karo, phir mod.`,
    `**Mod 2^64 (natural overflow):** **random strings par 0 collision, par Thue-Morse string (lambai 2048) par asli run me 4 alag bases (ek random odd) par dono hash barabar, jabki strings alag.**`,
    `**Seekh:** **2^64 overflow wala hash jaanboojhkar bane input se toot sakta; aise judge (jaise hacks wale) me khatarnak.** Meri salah: bada prime mod aur random base.`,
    `**Wahi pair 2^61-1 par (asli):** **random base ke saath hash barabar nahi aaya.**`,
    `**Base kaisa:** **akshar ki sankhya se bada, random.** Chhota fixed base hacks me phansta.`,
    `**Galtiyan:** (1) **Hash barabar ko seedha match maan lena (verify na karna).** (2) **mod me guna overflow (int ya 64-bit me bade mod ka).** (3) **Negative mod.** (4) **Fixed base.** (5) **2^64 par bharosa.** (6) **Akshar ko 0 map karna (aaa ka hash 0).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Rabin-Karp (hash + verify) vs naive 3000 : 0 mismatch
// 1e6 distinct strings (len 12): mod 1e9+7 -> 516 colliding pairs (n^2/2p ~ 500) ; mod 2^61-1 -> 0 ; 2^64 random -> 0
// Thue-Morse len 2048: 2^64 hash equal while strings differ (anti-hash)
typedef unsigned long long ull;
const ull M = (1ULL << 61) - 1;
ull mul(ull a, ull b) {
    __uint128_t x = (__uint128_t)a * b;
    ull r = (ull)(x & M) + (ull)(x >> 61);
    return r >= M ? r - M : r;
}
// roll: h = (mul((h + M - mul(s[i], pw)) % M, B) + s[i + m]) % M`, note:NOTE},
  mistakes:[
    `**Hash barabar ko match maan lena, verify kiye bina.** 1e9+7 par 10 lakh strings me 516 collision.`,
    `**Mod 2^61-1 ke guna me seedha * ka use.** Overflow; mul 128-bit se (is chapter ke practice page par meri apni bug).`],
  quiz:[
    {q:`Rabin-Karp me galat match kaise hatate?`, a:`**Hash barabar ho to seedha compare (verify).**`},
    {q:`2^64 overflow hash ka khatra?`, a:`**Thue-Morse jaise bane input par collision.**`}],
  recap:`Polynomial hash, roll, Rabin-Karp, sahi, collision, bada mod, 2^64, seekh, wahi pair, base, galtiyan.`,
  can:[`Rolling hash likh sakte ho.`, `Mod aur base sochkar chun sakte ho.`]},

{ i:6, icon:'code', title:'Practice: Longest Duplicate Substring, Repeated DNA Sequences, Distinct Echo Substrings',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Longest Duplicate Substring:** lambai par binary search + rolling hash. **Repeated DNA:** 10-akshar windows, 2-bit encode. **Distinct Echo Substrings:** aise substrings jo a + a ho, alag-alag ginti. **Meri apni bug:** hash me 2^61-1 mod ka guna overflow hua to LDS **366/3000 galat**; mul 128-bit se karne par **0 mismatch** (pehle aadha fix kiya tha, phir bhi 366; doosri jagah ka guna bhi theek karna pada). Baaki do **0 mismatch.**`,
  points:[
    `**Longest Duplicate Substring:** **sabse lamba substring jo kam se kam 2 baar (overlap bhi) aaye.**`,
    `**Idea:** **lambai L par "koi L-lambai ka tukda do baar?" monotone (L kaam kare to L - 1 bhi), isliye binary search.**`,
    `**Check(L):** **sab windows ka rolling hash set me; kisi ka dohrav mila to verify karo.**`,
    `**Meri bug (asli):** **hash me guna overflow hone se 3000 me 366 mismatch.** Pehle fix me sirf roll ka guna badla (366 hi raha), phir pehle window ke hash ka guna bhi mul se kiya to 0.`,
    `**Sahi (asli, fix ke baad):** **n <= 16 par 3000 strings me jawab ki lambai saare lengths aazmane wale brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 1 lakh: binary alphabet par lambai 31, 213.3 ms; 26 akshar par 7, 147.8 ms.** Brute n = 2000 binary par hi 524.8 ms.`,
    `**Repeated DNA:** **10-akshar ke windows jo 2+ baar aaye; ACGT ko 2 bit me encode, window 20-bit number.**`,
    `**Sahi (asli):** **encode wala tareeka seedhe string map se 3000 par barabar (chhoti window 3 par jaancha): 0 mismatch.** 10-lambai par asli judge jaisa nahi chalaya.`,
    `**Distinct Echo Substrings:** **a + a roop wale alag substrings ginte; hash set me 2L lambai ke saath.**`,
    `**Sahi (asli):** **n <= 16 par 3000 strings me hash set ki ginti string set se barabar: 0 mismatch.**`,
    `**Galtiyan:** (1) **Hash ka guna overflow.** (2) **Binary search ke bajaye lambai-lambai chalana.** (3) **Collision ko verify na karna.** (4) **Overlap wale dohrav ko na ginna.** (5) **Encoding me 0 akshar.** (6) **Judge ka dava.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// LDS hash+binary search vs brute 3000 : 0 (pehle overflow bug se 366/3000) ; DNA encode vs map 0 ; echo hash set vs string set 0
// n=1e5: binary 213.3 ms (len 31), 26 letters 147.8 ms
auto ok = [&](int L) {
    ull h = 0, pw = 1;
    unordered_map<ull,int> seen;
    for (int i = 0; i < L; i++) { h = (mul(h, B) + s[i]) % M; if (i) pw = mul(pw, B); }
    seen[h] = 0;
    for (int i = 1; i + L <= n; i++) {
        h = (mul((h + M - mul(s[i-1], pw)) % M, B) + s[i+L-1]) % M;
        if (seen.count(h)) return true;       // production me yahin verify karo
        seen[h] = i;
    }
    return false;
};`, note:NOTE},
  mistakes:[
    `**2^61-1 mod me seedha * se guna karna.** Overflow se 366/3000 galat jawab aaye.`,
    `**Dohrav par bina verify kiye jawab dena.** Collision se galat lambai.`],
  quiz:[
    {q:`LDS me binary search kyun chalta?`, a:`**Jo lambai L par dohrav hai, wo L - 1 par bhi hoga (monotone).**`},
    {q:`Meri bug ka karan?`, a:`**Mod 2^61-1 ke guna me overflow.**`}],
  recap:`LDS, idea, check, bug, sahi, speed, DNA, sahi, Echo, sahi, galtiyan.`,
  can:[`Hash + binary search likh sakte ho.`, `Overflow bug pehchan sakte ho.`]},

{ i:7, icon:'repeat', title:"Manacher's algorithm for palindromes",
  hook:`**Manacher:** string ke har center par sabse bada palindrome radius **O(n)** me, pichhle palindrome ke mirror se. **Count Palindromic Substrings** aur **Longest Palindromic Substring** dono isse. Asli: **Manacher (ginti + sabse lamba) brute se 3000 par 0 mismatch**; **n = 10 lakh 'a' par 8.6 ms (ginti 500,000,500,000)**; expand-around-center **n = 20,000 'a' par 128.9 ms (ginti 200,010,000).**`,
  points:[
    `**Do roop:** **odd (centre ek akshar) aur even (centre do aksharon ke beech).** d1 aur d2 do arrays.`,
    `**d1[i]:** **i ko centre maanke kitne palindrome (radius + 1).** d2[i]: even palindromes jinka dayan centre i.`,
    `**Mirror idea:** **ab tak ka sabse bada palindrome (l, r); i uske andar to d1[i] ko mirror d1[l + r - i] se shuru karo.**`,
    `**Phir bhi badhao:** **r se aage jaana ho tabhi akshar compare karo.** r peeche nahi jaata, isiliye O(n).`,
    `**Ginti:** **kul palindromic substrings = sum d1[i] + d2[i].** Sabse lamba = max(2 d1 - 1, 2 d2).`,
    `**Sahi (asli):** **n <= 16, 1 se 3 akshar par 3000 strings me ginti aur sabse lamba dono saare substrings jaanchne wale brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 10 lakh 'a' par 8.6 ms; ginti 500,000,500,000; sabse lamba 10 lakh.** Ginti int me nahi, long long me.`,
    `**Expand-around-center (asli):** **n = 20,000 'a' par 128.9 ms (ginti 200,010,000).** Ye O(n^2) hai.`,
    `**Andaza:** **n = 10 lakh par expand-around-center ~3.2 lakh ms (n^2 scaling, 128.9 x 2500); napa nahi.**`,
    `**Kab expand kafi:** **n <= ~5000 ya random string (palindrome chhote).** Seedhe aur kam bug.`,
    `**Galtiyan:** (1) **Ginti int me (overflow).** (2) **Even palindromes bhool jana.** (3) **Mirror index galat.** (4) **r update na karna.** (5) **Andaze ko napa hua batana.** (6) **Even aur odd ke centre ko ek mana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Manacher vs brute 3000 : 0 mismatch ; n=1e6 all 'a': 8.6 ms, count 500,000,500,000
// expand-around-center n=2e4 all 'a': 128.9 ms ; n=1e6 est ~322,250 ms (andaza)
vector<int> d1(n), d2(n);                                    // odd, even
for (int i = 0, l = 0, r = -1; i < n; i++) {
    int k = (i > r) ? 1 : min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] == s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
}
// total palindromic substrings = sum of d1[i] + d2[i]  (long long)`, note:NOTE},
  mistakes:[
    `**Ginti ko int me rakhna.** 10 lakh 'a' par 500,000,500,000 aata.`,
    `**Even palindromes ko bhool jana.** Jaise "abba" ka centre do aksharon ke beech.`],
  quiz:[
    {q:`Manacher ka time?`, a:`**O(n), mirror se r kabhi peeche nahi.**`},
    {q:`Kul palindromic substrings?`, a:`**sum d1[i] + d2[i].**`}],
  recap:`Do roop, d1, mirror, badhao, ginti, sahi, speed, expand, andaza, kab expand, galtiyan.`,
  can:[`Manacher likh sakte ho.`, `Palindromes ginte samay even-odd dono dekhte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
