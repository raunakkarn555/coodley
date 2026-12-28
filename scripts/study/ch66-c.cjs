// Stage 4.6 · Chapter c4-6-1 Bit Manipulation · topics 8-12
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chalaya (practice pages). Interview ki salah mera tareeka hai.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'layers', title:'Subsets using bitmask enumeration',
  hook:`n elements ke **sab 2^n subsets** ek loop se: **mask = 0 se 2^n - 1; mask ka i-wa bit 1 ho to element i us subset me.** Asli me **n = 0 se 14 tak bitmask aur recursion ke subsets ke sets barabar (0 mismatch)**; **n = 24 par saare subsets: bitmask loop 20.6 ms, recursion 72.4 ms (dono ka kul 20,13,26,592)**; aur **har mask ke saare submasks (s = (s - 1) & m) ki kul ginti = 3^n: n = 16 par 4,30,46,721.**`,
  points:[
    `**Idea:** **2^n masks, har mask ek subset.** **Bit i = 1 to element i shamil.**`,
    `**Loop:** **for mask in 0 se (1 << n) - 1: for i in 0 se n - 1: if (mask >> i) & 1: subset me a[i].**`,
    `**Asli sahi hai:** **n = 0 se 14 tak bitmask se banaye subsets aur recursion (lo/chhodo) se banaye subsets ke sets barabar; ginti 2^n: 0 mismatch.**`,
    `**Asli time (n = 24, har subset ka size jodna):** **bitmask loop 20.6 ms; recursion 72.4 ms; kul 20,13,26,592 dono me.**`,
    `**Submask enumeration:** **mask m ke saare submasks: for (s = m; ; s = (s - 1) & m) { ...; if (!s) break; }.**`,
    `**Asli (ginti):** **saare masks ke saare submasks milakar: n = 8 par 6561, n = 12 par 5,31,441, n = 16 par 4,30,46,721 = 3^n.**`,
    `**Time:** **subsets ginna O(2^n); har subset banane me O(n), kul O(n * 2^n).** **Submask sab milakar O(3^n).**`,
    `**Kab bitmask:** **n <= ~20-24, tez aur chhota code.** **n bada ho to ye nahi.**`,
    `**Order:** **mask badhne ke kram me subsets binary counting jaise; recursion ke kram se alag ho sakta.**`,
    `**Subsets II (duplicates):** **sort karke alag-se sambhalna padta; seedha mask me duplicate subsets banenge.**`,
    `**Galtiyan:** (1) **1 << n int me n >= 31 par.** (2) **Submask loop me s = 0 par rukna bhoolna (infinite).** (3) **Duplicates wale input me bitmask seedha.** (4) **n bada par 2^n.** (5) **Order ka tark lagana.** (6) **Mask ko signed int me bade n par.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// bitmask vs recursion subsets n=0..14 : mismatch 0 ; n=24: bitmask 20.6 ms | recursion 72.4 ms (both 201,326,592)
// sum over masks of submask count: n=8 6561, n=12 531441, n=16 43,046,721 (= 3^n)

for (int mask = 0; mask < (1 << n); mask++) {
    vector<int> sub;
    for (int i = 0; i < n; i++) if (mask >> i & 1) sub.push_back(a[i]);
    // subset use karo
}
// mask m ke submasks:
for (int s = m; ; s = (s - 1) & m) { /* ... */ if (!s) break; }`, note:NOTE},
  mistakes:[
    `**Submask loop me s == 0 par break bhoolna.** Tab loop kabhi khatam nahi hota; 0 bhi ek submask hai.`,
    `**Duplicates wale array par seedha bitmask.** Duplicate subsets banenge; pehle sort aur alag tareeka.`],
  quiz:[
    {q:`Mask se subset kaise?`, a:`**Bit i = 1 to element i shamil.**`},
    {q:`Saare masks ke saare submasks ki ginti?`, a:`**3^n (asli n = 16: 4,30,46,721).**`}],
  recap:`Idea, loop, sahi (asli), asli time, submask, ginti (asli), time, kab bitmask, order, Subsets II, galtiyan.`,
  can:[`Bitmask se subsets bana sakte ho.`, `Submask enumeration likh sakte ho.`]},

{ i:9, icon:'code', title:'Practice: Subsets, Maximum XOR of Two Numbers (Trie), Divide Two Integers',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Subsets** (pichhla page), **Maximum XOR of Two Numbers** (Trie ya prefix-set), **Divide Two Integers** (bina / ke, shifts se). Asli: **Max XOR me Trie aur prefix-set dono brute se 3000 par 0 mismatch; n = 2 lakh (31-bit) par Trie 149.7 ms, prefix-set 606.8 ms; n = 20,000 par brute O(n^2) 124.2 ms**; **Divide shifts se a / b ke saath 20 lakh random par 0 mismatch, aur INT_MIN / -1 ko INT_MAX par clamp.**`,
  points:[
    `**Subsets:** **bitmask loop (pichhla page) ya recursion.** **Asli: dono ke sets barabar.**`,
    `**Max XOR of two:** **array ke do numbers ka sabse bada XOR.** **Brute O(n^2).**`,
    `**Trie tareeka:** **har number ko 31 bit ka binary trie me daalo; har x ke liye ulta bit pasand karte hue neeche jao.** **O(31 * n).**`,
    `**Prefix-set tareeka:** **upar ke bit se ek-ek bit jodkar: kya do prefixes ka XOR candidate ke barabar?** **hash set.**`,
    `**Asli sahi hai:** **3000 random cases (n <= 12, values 0..63) par Trie aur prefix-set dono brute se barabar: 0 mismatch.**`,
    `**Asli time:** **n = 2,00,000, 31-bit random: Trie 149.7 ms; prefix-set 606.8 ms; dono ka jawab 2147483647.** **n = 20,000 par brute 124.2 ms (~20 crore jodiyan).**`,
    `**Brute ka andaza:** **brute n = 2 lakh par 100 guna zyada kaam (n^2) = lagbhag 12,420 ms (ginti se andaza, chalaya nahi).**`,
    `**Divide Two Integers:** **bina *, /, % ke bhaag.** **Divisor ko shift karke (b << i) sabse bade i se ghatate jao, quotient me 1 << i.**`,
    `**Asli sahi (Divide):** **20 lakh random (a, b) (negative bhi, kuch chhote divisor) par shifts wala jawab a / b se barabar: 0 mismatch.**`,
    `**Edge (asli):** **INT_MIN / -1 = 2147483648 jo int me nahi samata, isliye INT_MAX par clamp; INT_MIN / 1 = -2147483648; -7 / 2 = -3 (zero ki taraf).** **64-bit me kaam karo.**`,
    `**Galtiyan:** (1) **INT_MIN / -1 ka overflow.** (2) **abs(INT_MIN) int me.** (3) **Trie me 31 ki jagah 32 bit (sign) ya galat bit-order.** (4) **Divide me negative ko zero ki taraf round na karna.** (5) **Max XOR me O(n^2) bade n par.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// max xor: trie & prefix-set vs brute 3000 : 0 ; n=2e5 trie 149.7 ms | prefix-set 606.8 ms ; n=2e4 brute 124.2 ms
// divide by shifts vs a/b 2e6 random : 0 ; INT_MIN/-1 -> INT_MAX

int divide(int dividend, int divisor) {
    if (dividend == INT_MIN && divisor == -1) return INT_MAX;
    bool neg = (dividend < 0) != (divisor < 0);
    long long a = llabs((long long)dividend), b = llabs((long long)divisor), q = 0;
    for (int i = 31; i >= 0; i--) if ((a >> i) >= b) { q += 1LL << i; a -= b << i; }
    return neg ? -q : q;
}`, note:NOTE},
  mistakes:[
    `**INT_MIN / -1 ko sambhalna bhoolna.** Result 2147483648 int me nahi samata; INT_MAX par clamp karo.`,
    `**abs ko int me lena.** abs(INT_MIN) int me overflow; long long me badlo.`],
  quiz:[
    {q:`Max XOR ka Trie kaise chalta?`, a:`**Har x ke liye ulta bit pasand karte hue Trie me neeche jao.**`},
    {q:`Divide Two Integers ka idea?`, a:`**Divisor ko shift karke sabse bada ghatate jao, quotient me 1 << i jodo.**`}],
  recap:`Subsets, Max XOR, Trie, prefix-set, sahi (asli), asli time, brute andaza, Divide, sahi (asli), edge (asli), galtiyan.`,
  can:[`Max XOR Trie se likh sakte ho.`, `Divide Two Integers shifts se likh sakte ho.`]},

{ i:10, icon:'package', title:'Bitmask applications — state compression, flags',
  hook:`Bitmask se **ek poori state ek integer me**: kaun se items le liye, kaunse flags on hain. Isse **memory aur time dono bachte.** Asli me **N = 10 crore tak ke sieve me char array 705.4 ms aur 100.0 MB, bit array 416.8 ms aur 12.5 MB; dono ne 57,61,455 primes diye**; **TSP bitmask DP (DP chapter se) n = 20 par 352.6 ms, table ~83.9 MB.** Dhyan: yahan bit array tez nikla, par har case me aisa hona zaroori nahi.`,
  points:[
    `**State compression:** **n yes/no cheezein = ek n-bit integer.** **Jaise TSP me "kaun se shehar dekhe".**`,
    `**Flags:** **permissions (read, write, execute) alag-alag bit; OR se jodna, AND se jaanchna.**`,
    `**Asli (sieve N = 10 crore):** **char array (1 byte per number): 705.4 ms, 100.0 MB, 57,61,455 primes.** **Bit array (1 bit per number): 416.8 ms, 12.5 MB, 57,61,455 primes (barabar).**`,
    `**Seekh:** **bit array ~8 guna kam memory (100.0 se 12.5 MB) aur is run me tez bhi; cache me zyada samaata.** **Har kaam par ye tezi ka dava nahi.**`,
    `**Bit-array ka kharcha:** **har access me shift/mask ka extra kaam; chhote data par fayda kam.**`,
    `**DP me bitmask:** **TSP n = 20 par 352.6 ms, table 83.9 MB; n = 11 par bitmask 0.26 ms vs permutations 43.6 ms (DP chapter, asli).**`,
    `**Limit:** **n <= ~20-24 (2^n states).** **n 25 se bade par memory/time dono phoolte.**`,
    `**Set operations:** **union (a | b), intersection (a & b), difference (a & ~b), subset (a & b) == a.**`,
    `**std::bitset:** **fixed size ka bit array, set operations built-in.** **vector<bool> bhi packed hai.**`,
    `**Padhne me mushkil:** **bit tricks se code samajhna mushkil; naam aur comment do.**`,
    `**Galtiyan:** (1) **n bada par bitmask DP.** (2) **int me 1 << n bade n par (long long).** (3) **Har jagah bit array lagana (sirf memory ya cache kharab ho tab).** (4) **Bina comment ke bit tricks.** (5) **vector<bool> ko aam vector<T> samajhna (reference nahi milta).** (6) **Set ke operations ke priority brackets.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sieve N=1e8: char array 705.4 ms, 100.0 MB | bit array 416.8 ms, 12.5 MB ; both 5,761,455 primes
// TSP bitmask n=20 352.6 ms, table 83.9 MB (DP chapter)

vector<unsigned long long> w((N >> 6) + 1, ~0ULL);          // 1 bit per number
auto clr = [&](long long j) { w[j >> 6] &= ~(1ULL << (j & 63)); };
// set operations on masks: union a|b, intersect a&b, minus a&~b, subset (a&b)==a`, note:NOTE},
  mistakes:[
    `**Har jagah bit array ko tez maan lena.** Asli sieve me tez nikla par chhote data me shift/mask ka kharcha dikh sakta.`,
    `**Bitmask DP bade n par chalana.** 2^n states; n = 20 par hi 83.9 MB table.`],
  quiz:[
    {q:`Bit array ka asli fayda (sieve N = 10 crore)?`, a:`**Memory 100.0 se 12.5 MB, aur is run me time bhi kam (705.4 se 416.8 ms).**`},
    {q:`Set union/intersection bitmask me?`, a:`**a | b aur a & b.**`}],
  recap:`State compression, flags, sieve (asli), seekh, kharcha, DP me bitmask, limit, set operations, bitset, padhne me mushkil, galtiyan.`,
  can:[`State ko bitmask me compress kar sakte ho.`, `Bit array ke fayde aur seema bata sakte ho.`]},

{ i:11, icon:'message', title:'Interview: How do you swap two numbers without a temporary variable and what are its pitfalls?',
  hook:`Interview ka classic: **bina temp variable ke do numbers swap karo.** Teen tareeke: **XOR swap, jod-ghata swap, aur (sach me) std::swap / temp.** Asli me **XOR swap int8 ke saare 65,536 jodiyon par 0 galat**; **unsigned jod-ghata 10 lakh random par 0 galat**; par **dono me ek hi variable ko khud se swap karne par 0 ban gaya (5 se 0, 7 se 0)**; **signed jod-ghata overflow par undefined**; aur **5 crore swaps: XOR 33.9 ms, temp 42.1 ms, std::swap 39.5 ms** (koi saaf jeet nahi). Ye interview-salah mera tareeka hai.`,
  points:[
    `**XOR swap:** **a ^= b; b ^= a; a ^= b.**`,
    `**Jod-ghata:** **a = a + b; b = a - b; a = a - b.**`,
    `**Asli sahi (XOR):** **int8 ke saare 256 x 256 = 65,536 jodiyon par XOR swap sahi: 0 galat.**`,
    `**Asli sahi (jod-ghata, unsigned):** **10 lakh random 32-bit jodiyon par sahi (unsigned modulo wrap): 0 galat.**`,
    `**Pitfall 1 (aliasing, asli):** **a aur b ek hi memory ho to a ^= b se a = 0 aur sab 0.** **Asli: ek variable (7) XOR-swap karne par 0; jod-ghata me 5 se 0.** **swap(x, x) ko pehle check karo (&a != &b).**`,
    `**Pitfall 2 (overflow):** **signed int me a + b overflow undefined.** **Asli: 2e9 + 2e9 = 4e9 jo int me nahi samata (long long me samaata).** **Unsigned me wrap tay hai.**`,
    `**Pitfall 3 (kaam ki baat):** **ye tricks aaj ke compiler par tez nahi; asli me 5 crore swaps: XOR 33.9 ms, temp 42.1 ms, std::swap 39.5 ms.** **Farq noise jaisa; temp/std::swap padhne me saaf.**`,
    `**Interview me kya bolein:** **"XOR se ho sakta, par aliasing aur padhne ki dikkat; production me std::swap."** **(Ye meri salah hai.)**`,
    `**Memory ya register:** **temp variable aksar register me, memory nahi lagti; "bachat" ka dava kamzor.**`,
    `**Python jaisi bhasha:** **a, b = b, a (tuple); C++ me std::swap.**`,
    `**Galtiyan:** (1) **Same variable par swap (asli 7 se 0).** (2) **Signed jod-ghata overflow.** (3) **XOR swap ko faster maan lena (asli me nahi).** (4) **Pointer ke aliasing par socha hi nahi.** (5) **Interview me bina pitfall bataye sirf trick.** (6) **Floating point par XOR/jod-ghata.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (interview ka khaka)
// xor swap all 65536 int8 pairs : wrong 0 ; unsigned add/sub swap 1e6 random : wrong 0
// same variable: xor swap 7 -> 0, add/sub swap 5 -> 0 ; 5e7 swaps: xor 33.9 ms | temp 42.1 ms | std::swap 39.5 ms

void xorSwap(unsigned& a, unsigned& b) {
    if (&a == &b) return;          // aliasing: khud se swap par 0 ban jaata
    a ^= b; b ^= a; a ^= b;
}`, note:NOTE},
  mistakes:[
    `**Ek hi variable ko khud se XOR-swap karna.** Asli me 7 se 0 ho gaya; &a == &b pehle check karo.`,
    `**XOR swap ko tez samajhna.** Asli 5 crore swaps par XOR 33.9, temp 42.1, std::swap 39.5 ms; farq noise jaisa.`],
  quiz:[
    {q:`XOR swap ke teen step?`, a:`**a ^= b; b ^= a; a ^= b.**`},
    {q:`Sabse bada pitfall?`, a:`**Aliasing: a aur b ek hi memory ho to dono 0.**`}],
  recap:`XOR swap, jod-ghata, sahi (asli), unsigned (asli), aliasing (asli), overflow, tez nahi (asli), interview me kya bolein, register, doosri bhasha, galtiyan.`,
  can:[`Teeno swap tareeke aur unke pitfalls bata sakte ho.`, `Interview me pitfall ke saath jawab de sakte ho.`]},

{ i:12, icon:'message', title:'Interview: Find the two non-repeating numbers in an array where all others appear twice',
  hook:`Interview ka sawal: **array me do number ek-ek baar, baaki sab do-do baar; wo do nikalo (O(n) time, O(1) space).** Jawab: **sab ka XOR = a ^ b; uska ek set bit chuno; is bit se do group; har group ka XOR.** Asli me **32-bit values (negative bhi) par 20,000 random cases me 0 mismatch**; **INT_MIN wale edge case par XOR 0x80000000, lowbit 0x80000000, jawab -2147483648 aur 0 sahi nikle**; aur **n = 1 crore par (Single Number I) XOR 4.0 ms, hash map 3040.7 ms.** Ye interview-salah mera tareeka hai, asli sawal alag ho sakta.`,
  points:[
    `**Idea:** **do alag a, b; baaki do-do baar jo XOR me mit jaate.** **Sab ka XOR x = a ^ b (a != b to x != 0).**`,
    `**Bit chunna:** **x ka koi bhi set bit (jahan a aur b alag).** **Sabse neeche wala: low = x & -x (unsigned).**`,
    `**Do group:** **jinme low bit set vs na set; a aur b alag group me; har group me baaki do-do baar.** **Har group ka XOR = a aur b.**`,
    `**Asli sahi hai:** **20,000 random cases (k = 2 se 8 alag 32-bit values, negative bhi, shuffle) par jawab jaana-pehchana: 0 mismatch.**`,
    `**Edge (asli):** **{5, 3, 5, INT_MIN, 3, 0}: sab ka XOR = 0x80000000; low bit 0x80000000; jawab -2147483648 aur 0 (dono sahi).** **Unsigned se x & (0u - x) kaam kiya.**`,
    `**Signed ka khatra:** **signed -x INT_MIN par overflow; isliye unsigned me kaam.**`,
    `**Time/space:** **O(n) time, O(1) space.**`,
    `**Hash map se tulna (asli, Single Number I n = 1 crore):** **XOR 4.0 ms; hash map 3040.7 ms.** **Interview me O(1) space ki maang par XOR.**`,
    `**Kyon alag group me:** **a aur b ke us bit par alag hone ki wajah se; baaki jode har group me poore (dono ek hi group me).**`,
    `**Interview me kaise batayein:** **pehle brute (hash map/sort), phir XOR ki soch, edge cases (INT_MIN), complexity.** **(Problem-Solving Framework ka dhancha.)**`,
    `**Galtiyan:** (1) **Sab ka XOR ko hi jawab samajhna (wo a ^ b hai).** (2) **Signed INT_MIN par x & -x.** (3) **Group ka bit galat chunna jahan a, b barabar.** (4) **Hash map jab O(1) space maange.** (5) **Pitfall (INT_MIN) na batana.** (6) **Maan lena ki asli interview ka sawal yahi hoga.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (interview ka khaka)
// two singles over 32-bit values incl. negatives, 20000 random : mismatches 0
// {5,3,5,INT_MIN,3,0}: xor = 80000000, lowbit = 80000000 -> -2147483648 and 0

pair<int,int> twoSingles(const vector<int>& a) {
    unsigned x = 0; for (int v : a) x ^= (unsigned)v;      // a ^ b
    unsigned low = x & (0u - x);                            // ek set bit
    int p = 0, q = 0;
    for (int v : a) if ((unsigned)v & low) p ^= v; else q ^= v;
    return {p, q};
}`, note:NOTE},
  mistakes:[
    `**Signed INT_MIN par x & -x lagana.** Signed negate overflow hota; asli edge case me unsigned se sahi nikla.`,
    `**Sab ke XOR ko hi jawab samajhna.** Wo a ^ b hai; do group banakar alag-alag XOR karna padta.`],
  quiz:[
    {q:`Do singles ka kaun sa bit chunte?`, a:`**a ^ b ka koi bhi set bit (jaise x & -x).**`},
    {q:`Time aur space?`, a:`**O(n) time, O(1) space.**`}],
  recap:`Idea, bit chunna, do group, sahi (asli), edge (asli), signed khatra, time/space, hash map tulna (asli), kyon alag group, interview me kaise, galtiyan.`,
  can:[`Do non-repeating numbers XOR se nikal sakte ho.`, `Edge case (INT_MIN) sambhal sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
