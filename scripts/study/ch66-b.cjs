// Stage 4.6 · Chapter c4-6-1 Bit Manipulation · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chalaya (practice pages).';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'square', title:'Power of two check and lowest set bit trick',
  hook:`Do kaam ke trick: **n power of two? = n > 0 aur (n & (n - 1)) == 0**, aur **sabse neeche ka set bit = x & -x.** Asli me **saare 2^32 unsigned values par**: **power of two ki ginti 32 (2^0 se 2^31)**, **x > 0 ki jaanch hataane par 33 (0 bhi ginta)**, aur **x & -x aur 1 << ctz(x) me 0 violations.** INT_MIN ko unsigned dekhne par wo 2^31 hai, **power of two.**`,
  points:[
    `**Power of two ki pehchan:** **ek hi bit set (1, 2, 4, 8, ...).**`,
    `**Trick:** **n & (n - 1) sabse neeche ka 1 hata deta; agar kuch na bache to ek hi bit tha.** **n > 0 bhi jaanchna.**`,
    `**Asli (saare 2^32 unsigned):** **n > 0 && (n & (n - 1)) == 0 ke saath ginti 32 (2^0 se 2^31).** **n > 0 hataane par 33, kyunki 0 bhi pass.**`,
    `**Lowest set bit:** **x & -x (unsigned me x & (0u - x)).** **Sabse neeche ka 1 bit hi bachta.**`,
    `**Asli sahi (lowbit):** **saare 2^32 unsigned x (x != 0) par x & (0u - x) == 1u << __builtin_ctz(x): 0 violations (poora loop 4416 ms).**`,
    `**Kyon kaam:** **-x = ~x + 1; neeche ke zero ulte hoke 1 banke carry se wapas 0, sirf sabse neeche ka 1 dono me barabar.**`,
    `**INT_MIN ka dhyan (asli):** **INT_MIN ka unsigned roop 2147483648 = 2^31 power of two hai (pehle test me (u & (u - 1)) == 0 sach).** **Signed int me n > 0 jaanch use galat bata deti.** **Sawal ke hisaab se.**`,
    `**Signed -x ka khatra:** **signed INT_MIN par -x overflow; isliye x & -x me unsigned lo.**`,
    `**Upyog:** **Fenwick tree me lowbit, subset iteration, hash table size power-of-two (index = hash & (size - 1)).**`,
    `**Power of four/three:** **four = power of two + sahi bit position (mask 0x55555555); three alag (loop/division).** **Ye yahan alag nahi chalaya.**`,
    `**Galtiyan:** (1) **n > 0 jaanch bhoolna (0 ko power maan lena, asli 33 vs 32).** (2) **Signed INT_MIN par x & -x.** (3) **Power of two ko "ek set bit" ki jagah "even" samajhna.** (4) **Brackets: n & (n - 1) == 0 galat priority.** (5) **Negative n ko check na karna.** (6) **Power of three ko bit trick samajhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (saare 2^32 unsigned values)
// powers of two = 32 ; without n>0 check = 33 ; (x & (0u - x)) != (1u << ctz(x)) : 0 (4416 ms)

bool isPow2(unsigned n)  { return n > 0 && (n & (n - 1)) == 0; }
unsigned lowbit(unsigned x) { return x & (0u - x); }`, note:NOTE},
  mistakes:[
    `**n > 0 ki jaanch chhodna.** Asli saare 2^32 par 0 bhi pass hota, ginti 32 ki jagah 33.`,
    `**Signed INT_MIN par x & -x lagana.** Signed negate overflow hota; unsigned lo.`],
  quiz:[
    {q:`Power of two kaise jaanchein?`, a:`**n > 0 aur (n & (n - 1)) == 0.**`},
    {q:`Sabse neeche ka set bit?`, a:`**x & -x (unsigned me x & (0u - x)).**`}],
  recap:`Pehchan, trick, 2^32 (asli), lowbit, sahi (asli), kyon kaam, INT_MIN (asli), signed khatra, upyog, four/three, galtiyan.`,
  can:[`Power of two jaanch sakte ho.`, `Lowest set bit nikal sakte ho.`]},

{ i:5, icon:'shuffle', title:'XOR properties — a^a=0, a^0=a, commutative',
  hook:`XOR ke niyam bit tricks ki jaan hain: **a ^ a = 0, a ^ 0 = a, a ^ b = b ^ a (commutative), (a ^ b) ^ c = a ^ (b ^ c) (associative), (a ^ b) ^ b = a.** Asli me **10 lakh random teen-teen unsigned par paanchon niyam 0 violations**; **0 se n tak ka XOR ek formula (n % 4) se: n = 2,000,000 tak 0 violations**; aur **ek variable ko khud se XOR-swap karne par 7 badal kar 0 ho gaya.**`,
  points:[
    `**a ^ a = 0:** **barabar bit mitkar 0.**`,
    `**a ^ 0 = a:** **0 ke saath kuch nahi badalta.**`,
    `**Commutative aur associative:** **kram badalne ya bracket badalne se farq nahi; isliye kisi bhi kram me XOR.**`,
    `**(a ^ b) ^ b = a:** **dobara XOR se wapas.** **Isi se swap aur encryption jaise tricks.**`,
    `**Asli sahi hai:** **10 lakh random (a, b, c) 32-bit par paanchon niyam: 0 violations.**`,
    `**0 se n ka XOR (asli pattern):** **n % 4 == 0 to n; == 1 to 1; == 2 to n + 1; == 3 to 0.** **n = 0 se 2,000,000 tak har n par formula sahi: 0 violations.**`,
    `**Duplicate khatam:** **jo number do baar aaye wo XOR me mit jaata; baki bachta (Single Number ka aadhar).**`,
    `**XOR swap ka khatra (asli):** **x ^= y; y ^= x; x ^= y me agar x aur y ek hi memory ho (aliasing), to pehle step me x ^ x = 0 aur sab 0.** **Asli: ek variable (7) ko pointers se khud se swap karne par 0 mila.**`,
    `**Parity:** **XOR of bits = 1 ka count odd hai ya even.**`,
    `**Gray code, nim jaise khel me bhi XOR;** **yahan nahi chalaya.**`,
    `**Galtiyan:** (1) **XOR swap me aliasing (asli 7 se 0).** (2) **XOR ko jod (+) samajhna.** (3) **Formula n % 4 bhool kar 0 se n tak ka loop.** (4) **Duplicates ke tark me teen baar wale ko XOR se hal karna (nahi chalega).** (5) **Signed aur unsigned XOR me confusion.** (6) **Niyam ratna, kaaran nahi.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// xor properties (a^a=0, a^0=a, commutative, associative, (a^b)^b=a) 1e6 random : violations 0
// xor of 0..n by n%4 formula for n<=2e6 : violations 0 ; xor-swap of a variable with itself: 7 -> 0

unsigned xor0toN(unsigned n) {
    switch (n % 4) { case 0: return n; case 1: return 1; case 2: return n + 1; default: return 0; }
}`, note:NOTE},
  mistakes:[
    `**XOR swap me aliasing bhoolna.** Asli me ek hi variable ko pointers se swap karne par 7 badalkar 0 ho gaya.`,
    `**Teen baar aane wale duplicates ko XOR se mitane ki koshish.** XOR sirf do-do ke jode mitata.`],
  quiz:[
    {q:`a ^ a?`, a:`**0.**`},
    {q:`XOR duplicate ko kaise mitata?`, a:`**Do baar XOR karne par bit wapas 0 ho jaata.**`}],
  recap:`a^a, a^0, commutative/associative, (a^b)^b, sahi (asli), 0 se n (asli), duplicate, XOR swap khatra (asli), parity, aur upyog, galtiyan.`,
  can:[`XOR ke niyam samjha sakte ho.`, `XOR swap ka khatra bata sakte ho.`]},

{ i:6, icon:'code', title:'Practice: Single Number I, II, III',
  hook:`Ye **practice** ka reading-page hai. **LeetCode ka asli judge yahan NAHI chalaya;** apne random tests se jaanch ki. Single Number **I** (baaki sab do baar): **sab ka XOR**. **II** (baaki sab teen baar): **har bit ka count mod 3**. **III** (do alag, baaki do-do baar): **XOR ke sabse neeche ke bit se do hisse.** Asli: **teeno 3000 random cases par 0 mismatch**; **n = 1 crore par XOR 4.0 ms, hash map 3040.7 ms, sort 887.3 ms.**`,
  points:[
    `**Single Number I:** **baaki sab do baar; sab ka XOR (do-do mit jaate).** **O(n) time, O(1) space.**`,
    `**Single Number II:** **baaki sab teen baar; har bit position par 1 ginti, count % 3 jo bacha wo uska bit.** **O(32 * n).**`,
    `**Single Number III:** **do number a aur b alag, baaki do baar.** **Sab ka XOR = a ^ b; uska ek set bit chuno (x & -x); is bit se do group; har group ka XOR.**`,
    `**Asli sahi hai:** **3000 random cases (k = 1 se 6 alag values, shuffle ke saath, values -1000 se 1000) par I, II, III teeno ka jawab jaana-pehchana: mismatch 0, 0, 0.**`,
    `**Asli time (Single Number I, 1,00,00,001 elements):** **XOR 4.0 ms; unordered_map ginti 3040.7 ms; sort ke baad jode dekhna 887.3 ms.** **Teeno ka jawab 777.**`,
    `**Seekh:** **XOR sirf ek pass aur O(1) memory; hash map ki memory aur cache ki wajah se dheema (is mashine par, 50 lakh alag keys).**`,
    `**Asli (II ka dhyan):** **negative numbers ke liye bit ginti 32 bit (unsigned dekho).** **Meri jaanch me negative values bhi the (-1000 se).**`,
    `**III me bit chunna:** **koi bhi set bit chalega; lowest bit asaan.** **Unsigned me.**`,
    `**Time/space:** **I: O(n), O(1). II: O(32n), O(1). III: O(n), O(1).**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **II par XOR lagana.** (2) **III me x & -x signed INT_MIN par.** (3) **Hash map jab O(1) space chahiye.** (4) **II me bit ginti 31 tak (sign bit chhoot jaata).** (5) **Shuffle/ordering par nirbhar.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// single number I/II/III vs known answer 3000 : mismatches 0, 0, 0
// n=1e7+1: xor 4.0 ms | unordered_map 3040.7 ms | sort 887.3 ms

int single1(const vector<int>& a) { int x = 0; for (int v : a) x ^= v; return x; }
int single2(const vector<int>& a) {
    int r = 0;
    for (int b = 0; b < 32; b++) {
        int c = 0; for (int v : a) c += ((unsigned)v >> b) & 1;
        if (c % 3) r |= 1 << b;
    }
    return r;
}`, note:NOTE},
  mistakes:[
    `**Single Number II par XOR lagana.** Teen baar aane wale XOR se nahi mitte; bit ginti mod 3 chahiye.`,
    `**Hash map jab O(1) space maange.** Asli me n = 1 crore par XOR 4.0 ms, hash map 3040.7 ms.`],
  quiz:[
    {q:`Single Number III ka trick?`, a:`**Sab ka XOR (a ^ b), uska ek set bit chunkar do group me baantna.**`},
    {q:`Single Number II ka tareeka?`, a:`**Har bit par 1 ginti, count % 3.**`}],
  recap:`I, II, III, sahi (asli), asli time, seekh, II ka dhyan, III bit, time/space, judge, galtiyan.`,
  can:[`Teeno Single Number sawal hal kar sakte ho.`, `Kab XOR, kab bit ginti, bata sakte ho.`]},

{ i:7, icon:'code', title:'Practice: Missing Number, Number of 1 Bits, Counting Bits, Reverse Bits',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Chaar sawal: **Missing Number** (XOR ya jod se), **Number of 1 Bits** (popcount, pichhle page), **Counting Bits** (dp[i] = dp[i >> 1] + (i & 1)), **Reverse Bits.** Asli: **Missing Number XOR aur jod dono 3000 par 0 mismatch**; **Counting Bits n = 1 crore par popcount se 0 mismatch, 7.6 ms**; **Reverse Bits loop aur swap-steps dono 1 crore random par 0 mismatch**; aur **5 crore par loop 584.9 ms, swap-steps 67.1 ms.**`,
  points:[
    `**Missing Number:** **0 se n tak ka ek number gayab; XOR (n ^ i ^ a[i] sab) ya jod (n(n+1)/2 - sum).** **Asli: dono 3000 random cases par jaana-pehchana jawab: 0 mismatch.**`,
    `**Number of 1 Bits:** **popcount; Kernighan ya __builtin_popcount (Count set bits page).**`,
    `**Counting Bits:** **0 se n tak har number ke set bits.** **dp[i] = dp[i >> 1] + (i & 1).**`,
    `**Asli (Counting Bits):** **n = 1,00,00,000 par dp se __builtin_popcount ka milan: 0 mismatch; dp 7.6 ms.**`,
    `**Reverse Bits:** **32-bit ke bit ulte.** **Loop (ek-ek bit) ya divide-and-conquer swap (16, 8, 4, 2, 1 ke blocks).**`,
    `**Asli sahi (Reverse):** **loop aur swap-steps 1 crore random 32-bit par barabar; aur do baar reverse karne par wapas wahi (involution): 0 mismatch.**`,
    `**Asli time (Reverse, 5 crore):** **loop 584.9 ms; swap-steps 67.1 ms.**`,
    `**Overflow ka dhyan:** **Missing Number me n(n+1)/2 bade n par int overflow; long long ya XOR lo.**`,
    `**Unsigned:** **Reverse Bits me unsigned (sign shift se bacho).**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; hidden tests par pass hone ka dava nahi.**`,
    `**Galtiyan:** (1) **Missing Number me jod ka overflow.** (2) **Reverse Bits me signed shift.** (3) **Counting Bits me har number par alag loop (dheema).** (4) **Number of 1 Bits me negative signed par loop.** (5) **Range 0 se n (n + 1 number) bhoolna.** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// missing number xor & sum vs known 3000 : 0 ; counting bits n=1e7 vs popcount : 0 (7.6 ms)
// reverse bits loop vs swap-steps 1e7 random : 0 ; 5e7: loop 584.9 ms | swap-steps 67.1 ms

vector<int> countBits(int n) {
    vector<int> dp(n + 1, 0);
    for (int i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
    return dp;
}`, note:NOTE},
  mistakes:[
    `**Missing Number me n(n + 1) / 2 ko int me jodna.** Bade n par overflow; long long ya XOR lo.`,
    `**Reverse Bits me signed shift.** Sign bhar jaata; unsigned par kaam karo.`],
  quiz:[
    {q:`Counting Bits ka transition?`, a:`**dp[i] = dp[i >> 1] + (i & 1).**`},
    {q:`Missing Number ke do tareeke?`, a:`**XOR (n ^ i ^ a[i]) ya jod (n(n+1)/2 - sum).**`}],
  recap:`Missing Number, 1 Bits, Counting Bits, asli, Reverse Bits, asli sahi, asli time, overflow, unsigned, judge, galtiyan.`,
  can:[`Chaaron sawal hal kar sakte ho.`, `Reverse Bits ke do tareeke bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
