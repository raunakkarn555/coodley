// Stage 4.6 · Chapter c4-6-3 Number Theory & Combinatorics · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'fx', title:'Modular arithmetic — addition, subtraction, multiplication, 1e9+7',
  hook:`Jab jawab bahut bada ho sakta hai, sawal kehta hai "jawab ko 1e9+7 se bhaag dekar bacha hua hissa (remainder) batao". Ye **modular arithmetic** hai: jod, ghata, guna me har kadam par mod lo. Teen jaal: **guna me overflow, ghate me negative, bhaag direct nahi.** Asli run: **10 lakh random pairs (a, b < 1e9+7) par int me guna 10 lakh me se 10 lakh galat (signed overflow UB hai, ye is run ka natija), long long me 0 galat**; **(a - b) % MOD 4,99,613 baar negative aaya.**`,
  points:[
    `**Idea:** **mod ka matlab bhaag ke baad bacha hissa; ghadi ki tarah: 13 baje ko 12 ke mod me 1.** Jawab hamesha 0 se MOD-1 ke beech.`,
    `**Jod aur guna ke niyam:** **(a + b) % m = ((a % m) + (b % m)) % m; guna me bhi wahi.** Beech me mod lene se antim jawab nahi badalta, isliye chhote numbers par kaam karte hain.`,
    `**Ghata:** **((a - b) % m + m) % m.** Asli: 10 lakh random pairs me (a - b) % MOD 4,99,613 baar negative aaya, yaani lagbhag aadhe me.`,
    `**Guna overflow:** **a * b jab dono ~1e9 hon to ~1e18 hota; long long (~9.2e18 tak) me fit, int me nahi.** Asli: int me guna 10 lakh me se 10 lakh galat; long long me 0.`,
    `**Teen guna ek saath:** **a * b % m * c % m; har guna ke baad mod.** Bina beech ke mod ke ~1e27 ho jata, long long bhi fail.`,
    `**Kyun 1e9+7:** **ye ek prime hai (ye maanya tathya hai, verify karo) aur do numbers ka guna long long me fit.** Prime hone ki wajah aage inverse wale page me kaam aati hai.`,
    `**Asli example:** **1 se 10 lakh tak ke vargon ka jod mod 1e9+7 = 163183.**`,
    `**Wrap-around alag cheez:** **unsigned long long me 3 ki 100 vi ghaat apne aap 2^64 se mod ho gayi = 15462121228172006353; asli mod 1e9+7 me jawab 886041711.** Dono alag hain, galti se ek ko doosra mat samjho.`,
    `**Bhaag:** **(a / b) % m nahi = (a % m) / (b % m).** Iske liye modular inverse chahiye (aage page).`,
    `**Seema:** **MOD ke 1e18 jaise bade hone par long long guna overflow; tab __int128 ya mulmod.**`,
    `**Galtiyan:** (1) **int me guna.** (2) **Ghate ke baad + m bhoolna.** (3) **Beech me mod na lena.** (4) **Bhaag par mod seedha lagana.** (5) **Antim print se pehle mod bhoolna.** (6) **Test me chhote numbers se hi sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: 1e6 random pairs < 1e9+7: int multiply wrong 1000000 (signed overflow, UB), long long wrong 0
// (a-b)%MOD negative 499,613 / 1e6 ; sum of i^2 for i<=1e6 mod 1e9+7 = 163183
const long long MOD = 1000000007LL;
long long add(long long a, long long b) { return (a + b) % MOD; }
long long sub(long long a, long long b) { return ((a - b) % MOD + MOD) % MOD; }
long long mul(long long a, long long b) { return a % MOD * (b % MOD) % MOD; }`, note:NOTE},
  mistakes:[
    `**int me guna karna.** Asli run me 10 lakh me se 10 lakh pairs galat aaye (aur ye UB hai).`,
    `**Ghate me + MOD bhoolna.** Asli me lagbhag aadhe pairs me (a - b) % MOD negative nikla.`],
  quiz:[
    {q:`Mod me ghata kaise?`, a:`**((a - b) % m + m) % m.**`},
    {q:`Guna me kya dhyan?`, a:`**long long me karo aur har guna ke baad mod lo.**`}],
  recap:`Idea, jod-guna, ghata, overflow, teen guna, 1e9+7, example, wrap-around, bhaag, seema, galtiyan.`,
  can:[`Mod me jod, ghata, guna sahi kar sakte ho.`, `Overflow aur negative ki galti pakad sakte ho.`]},

{ i:1, icon:'swap', title:'GCD and LCM — Euclidean algorithm',
  hook:`**GCD** do numbers ko bhaag dene wali sabse badi sankhya; **LCM** sabse chhota saajha guna. **Euclid ka tareeka:** gcd(a, b) = gcd(b, a % b), jab tak b 0 na ho. Asli run: **Euclid vs brute (1 se 1000 ke pairs) 3000 par 0 mismatch**; **sabse bure input (Fibonacci ke do lagatar numbers, ~4.6e18) par sirf 89 kadam**; **10 lakh random ~1e18 pairs par adhiktam 58 kadam.** LCM me **a*b seedha overflow karta**: 4e9 aur 3999999999 ka asli LCM 15999999996000000000, par a/g*b long long me galat (negative) aaya.`,
  points:[
    `**Euclid:** **gcd(a, b) = gcd(b, a % b); gcd(a, 0) = a.** Reason: jo d dono ko bhaag de wo a % b ko bhi bhaag deta.`,
    `**Sahi (asli):** **1 se 1000 ke 3000 random pairs par Euclid aur std::gcd dono brute (har d try) se barabar: 0 mismatch.**`,
    `**Kadam:** **sabse bura input lagatar Fibonacci numbers (aisa maanya result hai, verify karo).** Asli: gcd(F91, F90) ~4.6e18 par 89 kadam.`,
    `**Random bade input (asli):** **10 lakh pairs, har ek ~1e18, adhiktam 58 kadam.** Yaani lagbhag log ke barabar.`,
    `**Speed (asli):** **~1e9 ke 1 crore pairs par Euclid 1199.2 ms (mod ka kharcha).**`,
    `**Ghatane wala tareeka:** **bar-bar bada minus chhota; (10 lakh, 1) par 9,99,999 kadam; Euclid me 1 kadam.** Ye seedha ginti hai.`,
    `**LCM:** **lcm(a, b) = a / gcd * b.** **Pehle bhaag, phir guna.**`,
    `**LCM overflow (asli):** **a = 4e9, b = 3999999999: asli LCM 15999999996000000000 (long long ki seema ~9.22e18 se bada); a / g * b -2446744077709551616 aaya (galat).** Jawab ke 64-bit me na aane par __int128 ya jawab ka mod.`,
    `**Chhota LCM theek:** **4e9 aur 2.5e9 ka LCM 20000000000 sahi aaya (a / g * b se).**`,
    `**Kaam me:** **fraction chhota karna, GCD of Strings, LCM of range, coprime jaanch (gcd == 1).**`,
    `**Galtiyan:** (1) **a * b / g likhna.** (2) **gcd(0, 0) ko maanya samajhna.** (3) **Negative ke liye abs na lena.** (4) **LCM ko long long me hi maan lena.** (5) **Subtraction wala tareeka bade input par.** (6) **Kadam ko sirf random se naapna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Euclid vs brute 3000 : 0 mismatch ; gcd(F91,F90) = 89 steps ; random 1e18 pairs max 58 steps
// lcm(4e9, 3999999999) true 15999999996000000000, a/g*b wrapped to -2446744077709551616
long long gcd2(long long a, long long b) { while (b) { long long t = a % b; a = b; b = t; } return a; }
long long lcm2(long long a, long long b) { return a / gcd2(a, b) * b; }   // pehle bhaag, phir guna`, note:NOTE},
  mistakes:[
    `**LCM a * b / g likhna.** Pehle guna overflow kar sakta; a / g * b likho.`,
    `**LCM ko hamesha long long me fit maanna.** Asli me 4e9 aur 3999999999 par jawab 1.6e19, long long me nahi aata.`],
  quiz:[
    {q:`Euclid ka niyam?`, a:`**gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.**`},
    {q:`LCM sahi kaise nikalein?`, a:`**a / gcd * b, pehle bhaag phir guna.**`}],
  recap:`Euclid, sahi, kadam, random, speed, ghatana, LCM, overflow, chhota LCM, kaam, galtiyan.`,
  can:[`Euclid likh sakte ho.`, `LCM overflow se bach sakte ho.`]},

{ i:2, icon:'hash', title:'Primes — trial division up to sqrt(n)',
  hook:`Prime wo sankhya jise sirf 1 aur khud se bhaag mile. **Trial division:** d = 2 se sqrt(n) tak koi bhaag de to composite. Kyun sqrt(n)? Agar n = a * b to ek factor sqrt(n) se chhota hota hai. Asli run: **trial vs sieve, 0 se 1 lakh tak, 0 mismatch (9592 primes)**; **1e9 ke aaspaas 1 lakh numbers jaanchne me 513.6 ms, 4832 primes**; **ek bada prime 999999999989 par 2.6 ms.**`,
  points:[
    `**Niyam:** **n prime tab jab n >= 2 aur koi d (2 <= d, d * d <= n) bhaag na de.**`,
    `**Sqrt kyun:** **n = a * b, a <= b ho to a * a <= n.** Isliye sirf sqrt(n) tak dekho.`,
    `**Sahi (asli):** **0 se 1,00,000 ke har n par trial division sieve se barabar: 0 mismatch; 9592 primes.**`,
    `**Condition:** **d * d <= n likho, sqrt() float nahi** (sqrt ki chhoti galti se ek kadam chhut sakta).`,
    `**d ka type:** **n ~1e12 ho to d long long; int d me d * d overflow.** Asli: int me 46341 * 46341 ka natija -2147479015 (wrap) aaya.`,
    `**Asli time (1e9 ke aaspaas):** **1 lakh numbers par 513.6 ms, 4832 prime mile.** Composite jaldi ruk jaate, prime poore sqrt tak chalte.`,
    `**Bada prime (asli):** **999999999989 par 2.6 ms; 1e9+7 par 0.079 ms (koi divisor nahi; sqrt ~31623).**`,
    `**Complexity:** **ek number par O(sqrt n).** 1e18 tak ke liye ye bahut dheema; wahan Miller-Rabin (is chapter ke bahar).`,
    `**Thoda tez:** **2 ke baad sirf odd d ya 6k±1 tak; sirf aadha ya ek-tihai kaam.** Ye idea hai, maine alag se nahi naapa.`,
    `**Kab sieve:** **ek saath bahut numbers jaanchne ho to sieve (agle page).**`,
    `**Galtiyan:** (1) **1 ko prime maan lena.** (2) **int d me d * d.** (3) **sqrt float par bharosa.** (4) **0 aur 1 ko prime bolna.** (5) **Bahut numbers par har baar trial.** (6) **Prime ko sirf chhote numbers par jaanchna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: trial division vs sieve n<=1e5 : 0 mismatch (9592 primes)
// 1e5 numbers near 1e9 : 513.6 ms (4832 primes) ; 999999999989 : prime, 2.6 ms
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long d = 2; d * d <= n; d++)
        if (n % d == 0) return false;
    return true;
}`, note:NOTE},
  mistakes:[
    `**1 ya 0 ko prime maan lena.** n < 2 par seedha false.`,
    `**int d ke saath d * d <= n.** Asli me 46341 * 46341 int me wrap karke negative nikla.`],
  quiz:[
    {q:`Sirf sqrt(n) tak kyun?`, a:`**n = a * b me ek factor sqrt(n) se chhota hota hai.**`},
    {q:`Condition kaise likhein?`, a:`**d * d <= n, long long d ke saath.**`}],
  recap:`Niyam, sqrt kyun, sahi, condition, d type, time, bada prime, complexity, tez, sieve, galtiyan.`,
  can:[`Prime jaanch likh sakte ho.`, `d * d ka overflow pakad sakte ho.`]},

{ i:3, icon:'filter', title:'Sieve of Eratosthenes and segmented sieve',
  hook:`**Sieve:** 2 se shuru, har prime ke saare guna kaat do. Jo bache wo prime. Asli run: **n = 5e6 par sieve 16.9 ms, trial division 1883.2 ms (dono 348513 primes)**; **n = 1e8 par 5761455 primes, simple sieve 829.7 ms, sirf odd numbers wala 370.4 ms (50.0 MB)**; **segmented sieve [1e12, 1e12+1e6] me 36249 primes, 4.8 ms.**`,
  points:[
    `**Tareeka:** **sab ko prime maano; i = 2 se i * i <= n tak, agar i prime hai to i * i se shuru karke i ke guna kaato.**`,
    `**i * i se kyun:** **i se chhote factor wale guna pehle hi kat chuke.**`,
    `**Sahi (asli):** **n = 1e6 par 78498, 1e7 par 664579, 1e8 par 5761455 primes; ye ginti sieve ne di, maanya sankhyaon se milti hai (verify karo).**`,
    `**Sieve vs trial (asli, n < 5e6):** **sieve 16.9 ms, trial 1883.2 ms, dono 348513.**`,
    `**Simple sieve (asli, n = 1e8):** **829.7 ms; char array se ~100 MB.**`,
    `**Odd-only (asli):** **n = 1e8 par 370.4 ms, memory ~50.0 MB.** Aadhi memory, aadha time.`,
    `**2i se shuru (asli):** **n = 1e8 par 1133.8 ms, i * i se shuru karne wale 829.7 ms se dheema.**`,
    `**Segmented sieve:** **bahut bade L se R tak ke prime chahiye (R chhota fark).** Pehle sqrt(R) tak ke primes, phir sirf [L, R] ka chhota array kaato.`,
    `**Segmented (asli):** **[1e12, 1e12 + 1e6] me 36249 primes, 4.8 ms.** Pehle 5001 numbers par segmented aur trial dono ne 178 primes diye (barabar); trial ko 639.0 ms lage.`,
    `**Complexity:** **O(n log log n) time (maanya result, verify karo), O(n) memory.**`,
    `**Galtiyan:** (1) **j = i * i int me overflow (i ~46341+).** (2) **Segmented me start = max(p * p, upar-rounded L).** (3) **0 aur 1 ko prime chhodna.** (4) **n ke liye array size n + 1 na lena.** (5) **Bada n par bool array me memory.** (6) **Segmented me L ke neeche ke guna chhodna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: n=1e8 primes 5761455: simple 829.7 ms | odd-only 370.4 ms (50.0 MB) | start-at-2i 1133.8 ms
// n=5e6: sieve 16.9 ms vs trial 1883.2 ms ; segmented [1e12, 1e12+1e6] : 36249 primes, 4.8 ms
vector<char> comp(n + 1, 0);
for (long long i = 2; i * i <= n; i++)
    if (!comp[i])
        for (long long j = i * i; j <= n; j += i) comp[j] = 1;`, note:NOTE},
  mistakes:[
    `**j = i * i ko int me rakhna.** Bade n par overflow; long long.`,
    `**Segmented sieve me start galat lena.** Start = max(p * p, L ke baad ka pehla p ka guna).`],
  quiz:[
    {q:`Inner loop i * i se kyun?`, a:`**Chhote factor wale guna pehle hi kat chuke.**`},
    {q:`Segmented sieve kab?`, a:`**Jab R bahut bada par R - L chhota ho.**`}],
  recap:`Tareeka, i*i, sahi, sieve vs trial, simple, odd-only, 2i, segmented, asli segmented, complexity, galtiyan.`,
  can:[`Sieve likh sakte ho.`, `Segmented sieve ka idea bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
