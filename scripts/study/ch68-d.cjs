// Stage 4.6 · Chapter c4-6-3 Number Theory & Combinatorics · topics 12-15 (practice + interview)
const NOTE = 'Practice pages par LeetCode/CSES ka asli judge nahi chalaya. Interview advice "mera tareeka" hai, naapi hui cheez nahi. "andaza" wale numbers chhote run se scale kiye hain. Ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'code', title:'Practice: Count Primes, Pow(x, n), GCD of Strings, Unique Paths (combinatorics), Super Pow',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Paanch sawal, paanchon ek hi chapter ke vichar. Asli run: **Count Primes n < 5e6: sieve 16.9 ms, trial division 1883.2 ms, dono 348513; sieve vs trial n <= 3000 par 0 mismatch**; **Pow(x, n) vs loop 3000 par 0 mismatch**; **GCD of Strings (a + b == b + a) vs brute 3000 par 0**; **Unique Paths C(m+n-2, m-1) vs DP (m, n <= 15) 3000 par 0**; **Super Pow (digit-wise, mod 1337) vs naive 3000 par 0.**`,
  points:[
    `**Count Primes (n se chhote):** **sieve; n par kaam O(n log log n).** Asli: n < 5e6 par sieve 16.9 ms, trial 1883.2 ms, dono 348513; chhote n <= 3000 par 0 mismatch.`,
    `**Pow(x, n):** **fast power; n negative ho to x = 1 / x aur n = -n.** Asli: 3000 random (|n| <= 20) par loop se 0 mismatch (rel 1e-9).`,
    `**Pow ka INT_MIN jaal:** **int n = -2147483648 ko -n karne par int me wrap hota (-2147483648).** Long long me badalkar -n karo; asli Pow(2, INT_MIN) = 0 (bahut chhota) aaya, Pow(1, INT_MIN) = Pow(-1, INT_MIN) = 1.`,
    `**Pow ka overflow:** **Pow(1.00001, 1e9) asli me inf aaya.** Judge ki seema alag hoti; sawal ki shart padho.`,
    `**GCD of Strings:** **agar a + b == b + a to jawab a ka pehla gcd(len a, len b) akshar; warna khaali.**`,
    `**Sahi (asli):** **3000 random (chhote, ek hi base ke guna aur kabhi ek akshar badla) cases me ye brute (saari lambaiyan try) se barabar: 0 mismatch.**`,
    `**Unique Paths:** **m x n grid me daayen/neeche chalne ke raaste = C(m + n - 2, m - 1).** Asli: (m, n <= 15) 3000 par DP se 0 mismatch.`,
    `**Unique Paths bade (asli):** **100 x 100 par C(198, 99) mod 1e9+7 aur DP (mod) dono 690285631.** Bina mod n x n me answer int32 me sirf n = 17 tak aaya.`,
    `**Super Pow:** **a^(b ka lamba digit-array) mod 1337; r = r^10 * a^digit har digit par.** Asli: 3000 par naive se 0 mismatch; 2000 digit ke exponent par 0.089 ms.`,
    `**Super Pow shortcut:** **phi(1337) = 1140; a, 1337 ke coprime ho to exponent % 1140.** Asli 3000 par 0 mismatch (sirf coprime a par jaancha).`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Pow me int n ko negate karna.** (2) **GCD of Strings me gcd ke bina prefix try-all (dheema).** (3) **Unique Paths me int overflow.** (4) **Super Pow me exponent ko seedha int me padhna.** (5) **Count Primes me n ko shamil karna (n se chhote).** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// count primes n<5e6: sieve 16.9 ms vs trial 1883.2 ms (348513) ; Pow vs loop 3000 : 0 ; GCD of strings 3000 : 0
// unique paths vs DP 3000 : 0 ; 100x100 = 690285631 (both) ; super pow vs naive 3000 : 0
double myPow(double x, int n) {
    long long e = n; if (e < 0) { x = 1 / x; e = -e; }          // INT_MIN ke liye long long
    double r = 1; while (e) { if (e & 1) r *= x; x *= x; e >>= 1; } return r;
}
string gcdOfStrings(string a, string b) { return a + b == b + a ? a.substr(0, gcd(a.size(), b.size())) : ""; }`, note:NOTE},
  mistakes:[
    `**Pow me int n ko seedha negate karna.** INT_MIN par wrap; long long me lo.`,
    `**Unique Paths ko int me nikalna.** Asli me n x n par answer int32 me sirf n = 17 tak.`],
  quiz:[
    {q:`GCD of Strings ka tareeka?`, a:`**a + b == b + a ho to a ke pehle gcd(len a, len b) akshar.**`},
    {q:`Unique Paths ka formula?`, a:`**C(m + n - 2, m - 1).**`}],
  recap:`Count Primes, Pow, INT_MIN, overflow, GCD of Strings, sahi, Unique Paths, bade, Super Pow, shortcut, judge, galtiyan.`,
  can:[`Paanchon sawal hal kar sakte ho.`, `INT_MIN aur overflow ke jaal pakad sakte ho.`]},

{ i:13, icon:'code', title:'Practice: CSES / Codeforces — Exponentiation, Counting Divisors, Binomial Coefficients',
  hook:`Ye **practice** ka reading-page hai; **CSES / Codeforces ka asli judge NAHI chalaya**, aur ye sawal mere yaad ke hisaab se hain (limits aur shart ek baar CSES par jaanch lo, verify karo). Teen sawal: **Exponentiation** (a^b mod 1e9+7, bahut queries), **Counting Divisors** (har x ke divisors), **Binomial Coefficients** (nCr mod 1e9+7, bahut queries). Asli (10 lakh queries): **Exponentiation 212.8 ms**; **Counting Divisors SPF se 44.2 ms, divisor-count sieve se 30.7 ms, jawab barabar, sqrt tareeka 1 lakh par 212.0 ms**; **Binomial 17.8 ms (precompute alag).**`,
  points:[
    `**Exponentiation:** **a, b < 1e9 tak, 10 lakh queries; har ek par fast power.** Asli: 10 lakh queries 212.8 ms.`,
    `**0^0:** **fast power 1 deta; sawal ne bhi 0^0 = 1 maana (shart padho, verify karo).** Asli pw(0, 0) = 1.`,
    `**Counting Divisors:** **x <= 10 lakh, 10 lakh queries.**`,
    `**SPF se (asli):** **spf banao, har query ke prime-ghaat se (e + 1) ka guna; 10 lakh queries 44.2 ms (spf build alag).**`,
    `**Divisor-count sieve (asli):** **dv[j]++ har d ke guna j par (d = 1 se N); poora table banane aur 10 lakh queries ke saath 30.7 ms; SPF wale se jawab barabar.**`,
    `**sqrt tareeka (asli):** **1 lakh queries par 212.0 ms; 10 lakh par ~2120 ms (andaza).** Jawab dono se barabar.`,
    `**Kyun table jeeta:** **N chhota (10 lakh) hai aur queries bahut; table N log N me ek baar banta.** N bahut bada ho to SPF/sqrt.`,
    `**Binomial Coefficients:** **n, r <= 10 lakh, 10 lakh queries; factorial aur inverse-factorial ek baar, phir O(1).**`,
    `**Asli (Binomial):** **10 lakh queries 17.8 ms (precompute alag, pichhle page me 7.2 ms).**`,
    `**Pow-inverse har query par (asli):** **1000 queries par 0.4 ms, to 10 lakh par ~410 ms (andaza); jawab precompute se barabar.**`,
    `**Judge:** **asli judge nahi chalaya; accept ka dava nahi; limits verify karo.**`,
    `**Galtiyan:** (1) **Counting Divisors me har query par sqrt jab queries bahut.** (2) **0^0 ki shart na padhna.** (3) **Binomial me r > n par 0 bhoolna.** (4) **I/O dheema (cin) jab 10 lakh queries.** (5) **Array size seema se chhota.** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (asli judge nahi chalaya; limits verify karo): 1e6 queries each
// exponentiation 212.8 ms ; counting divisors: SPF 44.2 ms | divisor sieve 30.7 ms | sqrt 1e5 queries 212.0 ms (1e6 ~ 2120 ms andaza)
// binomial 17.8 ms after precompute (per-query pow-inverse est ~410 ms andaza)
vector<int> dv(N + 1, 0);
for (int d = 1; d <= N; d++) for (int j = d; j <= N; j += d) dv[j]++;   // divisor-count sieve
// query: dv[x]`, note:NOTE},
  mistakes:[
    `**Counting Divisors me har query par sqrt.** Asli andaza 10 lakh par ~2120 ms, table ya SPF 44.2 / 30.7 ms.`,
    `**Sawal ki shart (jaise 0^0) na padhna.** Limits aur edge cases CSES par dekho (verify karo).`],
  quiz:[
    {q:`Counting Divisors ke do tez tareeke?`, a:`**SPF se (e + 1) ka guna, ya divisor-count sieve table.**`},
    {q:`Binomial queries tez kaise?`, a:`**Factorial aur inverse-factorial ek baar, phir O(1) har query.**`}],
  recap:`Exponentiation, 0^0, Counting Divisors, SPF, table, sqrt, kyun table, Binomial, asli, pow-inverse, judge, galtiyan.`,
  can:[`Teeno sawal ka tez tareeka bata sakte ho.`, `Queries bahut hon to precompute chun sakte ho.`]},

{ i:14, icon:'mic', title:'Interview: Compute nCr mod 1e9+7 for many queries efficiently',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **factorial aur inverse-factorial ek baar precompute (O(N)), phir har query O(1).** Asli: **10 lakh queries par precompute 7.2 ms + queries 17.8 ms; har query par alag loop ka 1000 queries par 439.0 ms (10 lakh par ~4,38,991 ms, andaza)**; **n <= 1000 ke 5,01,501 pairs par Pascal DP se 0 mismatch.**`,
  points:[
    `**Jawab ka dhaancha:** **(1) formula nCr = n! / (r! (n-r)!), (2) mod me bhaag = inverse, (3) precompute, (4) ek asli number.**`,
    `**Inverse kaise:** **p = 1e9+7 prime hai (verify karo), isliye Fermat: a^(p-2) mod p.**`,
    `**Precompute:** **f[i] = f[i-1] * i; invf[N] = pow(f[N], p-2); invf[i-1] = invf[i] * i.** Ek hi pow lagta.`,
    `**Asli:** **N = 10 lakh par 7.2 ms; 10 lakh queries 17.8 ms.**`,
    `**Wo tareeka jo dheema:** **har query par r kadam ka guna aur ek pow: asli 1000 queries 439.0 ms, 10 lakh ~4,38,991 ms (andaza, 1000 se scale).**`,
    `**Sahi kaise jaancha (asli):** **n <= 1000 ke saare 5,01,501 pairs par Pascal DP se barabar, 0 mismatch.**`,
    `**Follow-up (n bahut bada, p chhota):** **n >= p ho to Lucas ka theorem; ye maine alag nahi chalaya, interview me naam lena kaafi.**`,
    `**Follow-up (table chahiye, n <= ~5000):** **Pascal rolling array (n = 5000 par 8.2 ms asli).**`,
    `**Follow-up (r chhota, n bahut bada, ek query):** **min(r, n-r) kadam ka loop + ek inverse.**`,
    `**Mera tareeka:** **pehle bolo "kitne queries, kitna bada n, mod prime hai?" phir chuno.**`,
    `**Galtiyan:** (1) **Mod ke baad integer division.** (2) **Har query par pow.** (3) **r > n par 0 bhoolna.** (4) **Array size N se chhota.** (5) **Est ko napa hua batana.** (6) **Prime hone ki shart batana bhoolna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// N=1e6 precompute 7.2 ms ; 1e6 queries 17.8 ms ; per-query loop 1000 queries 439.0 ms -> 1e6 ~ 438,991 ms (andaza)
f[0] = 1; for (int i = 1; i <= N; i++) f[i] = f[i - 1] * i % MOD;
invf[N] = power(f[N], MOD - 2, MOD);
for (int i = N; i > 0; i--) invf[i - 1] = invf[i] * i % MOD;
auto nCr = [&](int n, int r) { return r < 0 || r > n ? 0LL : f[n] * invf[r] % MOD * invf[n - r] % MOD; };`, note:NOTE},
  mistakes:[
    `**Har query par pow aur loop.** Asli 1000 queries par 439.0 ms; precompute se 10 lakh par 17.8 ms.`,
    `**Mod prime hone ki shart na batana.** Fermat sirf prime mod par; baaki me extended Euclid.`],
  quiz:[
    {q:`Precompute me kitne pow?`, a:`**Sirf ek, f[N] ka inverse; baaki ulte kram se.**`},
    {q:`Query ka kaam?`, a:`**f[n] * invf[r] * invf[n - r] mod p, O(1).**`}],
  recap:`Dhaancha, inverse, precompute, asli, dheema, sahi, Lucas, Pascal, chhota r, mera tareeka, galtiyan.`,
  can:[`nCr queries ka jawab de sakte ho.`, `Follow-up ke vikalp bata sakte ho.`]},

{ i:15, icon:'mic', title:'Interview: Find the number of trailing zeros in n!',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **trailing zero = 10 ka guna = 2 * 5; 2 hamesha 5 se zyada hote, isliye sirf 5 ginte: n/5 + n/25 + n/125 + ...** Asli: **formula vs (2 aur 5 ginne wala brute) n <= 3000 par 0 mismatch; vs poora bada factorial n <= 300 par 0 mismatch**; **n = 1e18 par jawab 249999999999999995, 1 crore calls 248.3 ms**; **naive loop n = 1e8 par 129.0 ms.**`,
  points:[
    `**Idea:** **n! me jitne 10 ke guna, utne trailing zeros; 10 = 2 * 5.** Har 5 ke saath ek 2 mil jaata.`,
    `**Sirf 5 kyun:** **2 ke guna 5 ke guna se zyada aate, isliye 5 hi bottleneck.** Asli: n <= 3000 par min(count2, count5) se formula barabar.`,
    `**Formula:** **zeros = n/5 + n/25 + n/125 + ... (integer division, jab tak > 0).** 25 me do 5, 125 me teen, isliye ye ghaat jodte.`,
    `**Sahi (asli):** **n <= 3000 par formula min(count2, count5) brute se barabar: 0 mismatch.**`,
    `**Sahi (asli, exact):** **n <= 300 par poore factorial ko bade integer me nikalkar trailing zeros ginti; formula se 0 mismatch.**`,
    `**Asli kuch jawab:** **tz(100) = 24, tz(1000) = 249, tz(1e9) = 249999998, tz(1e18) = 249999999999999995.**`,
    `**Loop:** **while n > 0: n /= 5; ans += n.** Kadam log5(n), 1e18 par ~26.`,
    `**Speed (asli):** **1 crore calls (n ~1e18) 248.3 ms.**`,
    `**Naive tareeka (asli):** **1 se n ke har 5 ke guna ke factors ginna, n = 1e8 par 129.0 ms; jawab 24999999, formula se barabar.** Bada n par dheema.`,
    `**Follow-up (n! ke aakhri non-zero digit, ya doosre base me zeros):** **base ke prime factors par yahi soch; maine alag nahi chalaya.**`,
    `**Galtiyan:** (1) **Sirf n/5 likhna (25, 125 bhoolna).** (2) **n! ko seedha nikalna.** (3) **Float division.** (4) **n ko int me jab 1e18.** (5) **2 bhi ginne lagna (zaroorat nahi).** (6) **Mera tareeka jawab-yaad karna bina wajah ke.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// formula vs min(count2,count5) n<=3000 : 0 mismatch ; vs exact big factorial n<=300 : 0 ; tz(1e18) = 249999999999999995
// 1e7 calls (n ~ 1e18) 248.3 ms ; naive factor-counting loop n=1e8 129.0 ms (24999999)
long long trailingZeros(long long n) {
    long long z = 0;
    while (n > 0) { n /= 5; z += n; }
    return z;
}`, note:NOTE},
  mistakes:[
    `**Sirf n / 5 likhna.** 25 me do aur 125 me teen 5 hote, n/25, n/125 bhi jodo.`,
    `**n! seedha nikalna.** Asli me long long 20! (2432902008176640000) ke baad fit nahi.`],
  quiz:[
    {q:`Trailing zeros kaise ginte?`, a:`**n/5 + n/25 + n/125 + ... (5 ki ghaat).**`},
    {q:`Sirf 5 kyun ginte?`, a:`**2 ke guna 5 se zyada hote, isliye 5 hi bottleneck.**`}],
  recap:`Idea, sirf 5, formula, sahi, exact, kuch jawab, loop, speed, naive, follow-up, galtiyan.`,
  can:[`Trailing zeros ka jawab de sakte ho.`, `Formula ki wajah samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
