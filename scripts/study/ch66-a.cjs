// Stage 4.6 · Chapter c4-6-1 Bit Manipulation · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. C++ standard ke niyam (UB/shift) version-specific, verify karo.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'binary', title:"Binary representation, two's complement and signed numbers",
  hook:`Computer sab kuch **0 aur 1** me rakhta. Negative number ke liye **two's complement** use hota: **-x = ~x + 1** (sab bit ulte karo, phir 1 jodo). Asli me **int8 ke saare 256 values par pattern aur "-x == ~x + 1" 0 violations**; **-1 ka 32-bit pattern ffffffff, INT_MIN ka 80000000, -5 ka fffffffb**; aur **int8 me -(-128) wapas -128 hi aata (wrap).**`,
  points:[
    `**Bit aur byte:** **ek bit = 0 ya 1; 8 bit = 1 byte.** **n bit se 2^n alag patterns.**`,
    `**Unsigned:** **sab bit value ke hisse; n bit me 0 se 2^n - 1.**`,
    `**Signed (two's complement):** **sabse upar ka bit sign-bit (1 = negative).** **n bit me -2^(n-1) se 2^(n-1) - 1.**`,
    `**Asli (int8):** **saare 256 values par: x >= 0 ka pattern x, negative ka 256 + x; aur -x == ~x + 1 (-128 ko chhodkar): 0 violations.** **Range -128 se 127.**`,
    `**Asli (32-bit hex):** **5 = 00000005; -1 = ffffffff; -5 = fffffffb; INT_MIN = 80000000.**`,
    `**-x kaise banta:** **sab bit ulte (~x), phir +1.** **-5: 5 = 0101, ~ = 1010, +1 = 1011 (4 bit me -5).**`,
    `**Asymmetry (asli):** **int8 me -128 hai par +128 nahi; -(-128) = -128 (wrap).** **int me yahi INT_MIN ke saath (abs(INT_MIN) problem, Ch Problem-Solving me).**`,
    `**Asli (int16):** **65536 patterns me se 32768 negative (upar ka bit 1).** **Adha-adha.**`,
    `**Sign extension:** **chhote signed ko bade me badalte waqt sign-bit copy hota (jaise int8 -1 = ff se int32 ffffffff).**`,
    `**Signed overflow:** **C++ me signed int overflow undefined behaviour; unsigned wrap hota (modulo 2^n).** **Isliye bit tricks me aksar unsigned.**`,
    `**Hex padhna:** **4 bit = 1 hex digit; ffffffff = 32 bit sab 1.**`,
    `**Galtiyan:** (1) **Sochna ki int ke negative ka alag sign-bit alag se rakha jaata.** (2) **abs(INT_MIN) ko theek maanna.** (3) **Signed overflow ko wrap samajhna (UB).** (4) **Sign extension bhoolna.** (5) **Bit-width ka andaza galat (int = 32 bit sabhi par nahi, verify karo).** (6) **Binary ko ulta (LSB/MSB) padhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// int8 all 256 values: pattern == (x>=0 ? x : 256+x) and -x == ~x+1 (except -128) : violations 0
// 32-bit: -1 = ffffffff, INT_MIN = 80000000, -5 = fffffffb ; int8 -(-128) = -128 ; int16: 32768 of 65536 negative

int8_t v = -5;
uint8_t pat = (uint8_t)v;                 // 251 = 0xfb (bit pattern)
int8_t neg = (int8_t)(~v + 1);            // 5  (two's complement negate)`, note:NOTE},
  mistakes:[
    `**abs(INT_MIN) ko theek maanna.** Two's complement me -(-128) wapas -128 aata (int8); int me INT_MIN ke saath wahi.`,
    `**Signed overflow ko "wrap" samajhna.** C++ me signed overflow undefined hai; wrap sirf unsigned me tay hai.`],
  quiz:[
    {q:`Two's complement me -x?`, a:`**~x + 1.**`},
    {q:`int8 ki range?`, a:`**-128 se 127.**`}],
  recap:`Bit/byte, unsigned, signed, int8 (asli), 32-bit hex (asli), -x, asymmetry (asli), int16 (asli), sign extension, overflow, hex, galtiyan.`,
  can:[`Negative number ka bit pattern bana sakte ho.`, `INT_MIN jaisi seemaon ka dhyan rakh sakte ho.`]},

{ i:1, icon:'cpu', title:'Bitwise operators — AND, OR, XOR, NOT, shifts',
  hook:`Bitwise operators har bit par alag-alag kaam karte: **& (AND), | (OR), ^ (XOR), ~ (NOT), << aur >> (shift).** Asli me **a + b == (a ^ b) + 2 * (a & b) 10 lakh random jodiyon par 0 violations**, **De Morgan (~(a & b) == ~a | ~b) 0 violations**, **x << k == x * 2^k 0 violations (overflow ke bina)**; aur **-7 >> 1 = -4 par -7 / 2 = -3** (shift floor jaisa, divide zero ki taraf).`,
  points:[
    `**AND (&):** **dono 1 to 1.** **Mask se bit nikalne me.**`,
    `**OR (|):** **koi bhi 1 to 1.** **Bit set karne me.**`,
    `**XOR (^):** **alag ho to 1, barabar ho to 0.**`,
    `**NOT (~):** **har bit ulta.**`,
    `**Shift:** **x << k = x ko k bit baayen (2^k se guna); x >> k = k bit daayen (2^k se bhaag).**`,
    `**Asli (jod ki pehchan):** **a + b == (a ^ b) + 2 * (a & b); 10 lakh random unsigned jodiyon par 0 violations.** **XOR bina carry ka jod, AND carry nikalta.**`,
    `**Asli (De Morgan):** **~(a & b) == (~a | ~b): 10 lakh random par 0 violations.**`,
    `**Asli (shift = guna):** **x << k == x * 2^k, x 16-bit aur k < 10 (overflow nahi): 0 violations.**`,
    `**Asli (negative ka shift):** **g++ par -7 >> 1 = -4 aur -7 >> 2 = -2 (arithmetic shift, sign bhara jaata).** **Par -7 / 2 = -3 aur -7 / 4 = -1 (zero ki taraf).** **Shift floor jaisa.**`,
    `**Niyam:** **negative ka >> pichhle C++ standard me implementation-defined, C++20 se arithmetic; verify karo.** **Shift ki ginti bit-width se kam ho (varna undefined).**`,
    `**Asli (1 shift):** **1u << 31 = 2147483648; 1ULL << 40 = 1099511627776.** **Bade shift ke liye unsigned/long long.**`,
    `**Galtiyan:** (1) **Negative par >> ko divide samajhna (-7 >> 1 = -4, -7 / 2 = -3).** (2) **Shift ki ginti width se zyada.** (3) **int ke 1 << 31 ya 1 << 40 par bharosa.** (4) **& aur && ko milana.** (5) **Priority bhoolna (agle page).** (6) **~ ko sirf positive socha.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// a+b == (a^b) + 2*(a&b) : 1e6 random violations 0 ; De Morgan violations 0 ; x<<k == x*2^k violations 0
// -7>>1 = -4, -7/2 = -3 ; -7>>2 = -2, -7/4 = -1 ; 1u<<31 = 2147483648 ; 1ULL<<40 = 1099511627776

unsigned a = 13, b = 7;
unsigned sum = (a ^ b) + ((a & b) << 1);   // bina + ke jod: 20
int x = -7;
int s = x >> 1;                             // -4 (floor), x / 2 = -3`, note:NOTE},
  mistakes:[
    `**Negative number par >> ko divide samajhna.** Asli me -7 >> 1 = -4 aur -7 / 2 = -3.`,
    `**Shift ki ginti type ki width se bada rakhna.** Undefined behaviour; bade shift ke liye 1ULL ya long long.`],
  quiz:[
    {q:`XOR kab 1 deta?`, a:`**Jab dono bit alag hon.**`},
    {q:`x << k ka matlab?`, a:`**x ko 2^k se guna (overflow ke bina).**`}],
  recap:`AND, OR, XOR, NOT, shift, jod pehchan (asli), De Morgan (asli), shift=guna (asli), negative shift (asli), niyam, 1 shift (asli), galtiyan.`,
  can:[`Chaaron operators aur shift sahi lagaa sakte ho.`, `Negative par shift aur divide ka fark bata sakte ho.`]},

{ i:2, icon:'toggle-left', title:'Check, set, clear and toggle the i-th bit',
  hook:`i-wa bit par chaar kaam: **check (x >> i) & 1, set x | (1 << i), clear x & ~(1 << i), toggle x ^ (1 << i).** Asli me **chaaron ko 10 lakh random operations par std::bitset se milaya: 0 mismatch**; **galat priority (x & 1 == 0) 100 me se 50 x par (sab even par) galat nateeja deta**; aur **1 << 40 int par undefined, 1LL << 40 = 1099511627776.**`,
  points:[
    `**Get (check):** **(x >> i) & 1.** **Ya (x & (1 << i)) != 0.**`,
    `**Set (1 karo):** **x |= (1 << i).**`,
    `**Clear (0 karo):** **x &= ~(1 << i).**`,
    `**Toggle (ulta):** **x ^= (1 << i).**`,
    `**Asli sahi hai:** **set, clear, toggle, get ko std::bitset ke saath 10 lakh random operations (i = 0..63, 64-bit) par milaya: 0 mismatch.**`,
    `**Priority ki galti (asli):** **x & 1 == 0 asal me x & (1 == 0) = x & 0 = 0 banta; "x even hai?" ka jawab hamesha galat.** **100 me se 50 x (sab even) par (x & 1 == 0) aur ((x & 1) == 0) alag.** **Bracket lagao.**`,
    `**Bade i ke liye:** **1 << i int me 31+ par undefined; 1LL << i ya 1ULL << i.** **Asli: 1LL << 40 = 1099511627776.**`,
    `**Mask banana:** **(1 << k) - 1 neeche ke k bit 1.**`,
    `**Range clear:** **x & ~(((1 << k) - 1))** ya similar; k bits ka dhyan.`,
    `**Zero-indexed:** **i = 0 sabse kam mahatva wala (LSB).**`,
    `**Galtiyan:** (1) **x & 1 == 0 bina bracket (asli 50/100 galat).** (2) **1 << i int me bade i par.** (3) **Clear me ~ bhoolna.** (4) **Set/clear ko ulta likhna.** (5) **i ko 1-indexed maan lena.** (6) **Signed x par bade shift se sign ka kharab hona.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// set/clear/toggle/get vs std::bitset<64>, 1e6 random ops : mismatches 0
// (x & 1 == 0) differs from ((x & 1) == 0) for 50 of 100 x ; 1LL<<40 = 1099511627776

bool get(unsigned long long x, int i)    { return (x >> i) & 1ULL; }
unsigned long long setb(unsigned long long x, int i)   { return x | (1ULL << i); }
unsigned long long clearb(unsigned long long x, int i) { return x & ~(1ULL << i); }
unsigned long long togg(unsigned long long x, int i)   { return x ^ (1ULL << i); }`, note:NOTE},
  mistakes:[
    `**x & 1 == 0 bina bracket likhna.** Priority se ye x & (1 == 0) banta; asli me 100 me 50 x par galat.`,
    `**Bade i par int ka 1 << i.** 1 << 40 int par undefined hai; 1LL ya 1ULL lo.`],
  quiz:[
    {q:`i-wa bit clear kaise?`, a:`**x &= ~(1 << i).**`},
    {q:`"x even hai?" ka sahi tareeka?`, a:`**(x & 1) == 0, bracket ke saath.**`}],
  recap:`Get, set, clear, toggle, sahi (asli), priority (asli), bade i, mask, range clear, zero-indexed, galtiyan.`,
  can:[`Chaaron bit operations likh sakte ho.`, `Priority aur bade shift ki galtiyan pakad sakte ho.`]},

{ i:3, icon:'hash', title:"Count set bits — Brian Kernighan's algorithm, __builtin_popcount",
  hook:`Set bits (1 wale bit) ginne ke teen tareeke: **har bit ghoom kar (loop)**, **Brian Kernighan (x &= x - 1, har baar sabse neeche ka 1 hat jaata)**, aur **__builtin_popcount.** Asli me **teeno exhaustive 2^24 aur 1 crore random 64-bit par 0 mismatch**; **2 crore random 64-bit par builtin 107.7 ms, Kernighan 414.0 ms, loop 902.2 ms**; aur **jab sirf 2 bit set the: Kernighan 20.3 ms, loop 486.6 ms.** **-mpopcnt ke saath builtin 86.4 se 26.1 ms.**`,
  points:[
    `**Loop:** **jab tak x > 0: count += x & 1; x >>= 1.** **Utni baar jitne bit ki lambai.**`,
    `**Kernighan:** **x &= x - 1 sabse neeche ka 1 hata deta.** **Loop utni baar jitne 1 bit.**`,
    `**Kyon kaam:** **x - 1 sabse neeche ka 1 ko 0 aur uske neeche ke 0 ko 1 banata; & se wo 1 gayab.**`,
    `**__builtin_popcount:** **compiler ka built-in; CPU me popcnt instruction ho to ek hi instruction.**`,
    `**Asli sahi hai:** **teeno tareeke 0 se 2^24 - 1 exhaustive, aur 1 crore random 64-bit par barabar: 0 mismatch.**`,
    `**Asli time (2 crore random 64-bit, ek hi run):** **builtin 107.7 ms; Kernighan 414.0 ms; loop 902.2 ms.**`,
    `**Asli time (sparse):** **64-bit me sirf 2 bit set, 2 crore baar: Kernighan 20.3 ms; loop 486.6 ms.** **Kam set bits par Kernighan loop se bahut tez.**`,
    `**-mpopcnt (asli):** **2 crore random 64-bit par alag program me builtin default 86.4 ms; -mpopcnt ke saath 26.1 ms; jawab barabar.** **Compiler flag se farq (verify karo, CPU par depend).**`,
    `**Kaam ki baat:** **chhote kaam me builtin; competitive me aksar yahi.**`,
    `**Related:** **parity (kitne 1 odd/even), Hamming distance (a ^ b ka popcount).**`,
    `**Galtiyan:** (1) **Loop jab bit zyada lambe aur 1 kam.** (2) **__builtin_popcount (32-bit) ko 64-bit par lagana; __builtin_popcountll lo.** (3) **Negative signed par loop (sign bit se infinite loop).** (4) **Kernighan ka kaaran na samajhna.** (5) **Flag ke bina speed ka dava.** (6) **Hamming distance me XOR bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// kernighan / loop / builtin : exhaustive 2^24 + 1e7 random 64-bit mismatches 0
// 2e7 random 64-bit: builtin 107.7 ms | kernighan 414.0 ms | loop 902.2 ms ; 2 set bits: kernighan 20.3 ms | loop 486.6 ms
// separate run: builtin default 86.4 ms | -mpopcnt 26.1 ms

int kernighan(unsigned long long x) {
    int c = 0;
    while (x) { x &= x - 1; c++; }     // har baar sabse neeche ka 1 hata
    return c;
}`, note:NOTE},
  mistakes:[
    `**64-bit par __builtin_popcount (32-bit version) lagana.** Upar ke bit chhoot jaate; __builtin_popcountll lo.`,
    `**Negative signed par shift wala loop chalana.** Arithmetic shift se sign bhar jaata aur loop khatam nahi hota; unsigned lo.`],
  quiz:[
    {q:`Kernighan ka ek kadam?`, a:`**x &= x - 1 (sabse neeche ka 1 hat jaata).**`},
    {q:`Kab Kernighan loop se tez?`, a:`**Jab set bits kam hon (asli: 2 bit par 20.3 vs 486.6 ms).**`}],
  recap:`Loop, Kernighan, kyon kaam, builtin, sahi (asli), asli time, sparse (asli), -mpopcnt (asli), kaam ki baat, related, galtiyan.`,
  can:[`Set bits teen tareeke se gin sakte ho.`, `Kernighan ka kaaran bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
