// Stage 4.6 · Chapter c4-6-3 Number Theory & Combinatorics · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'branch', title:'Prime factorisation and smallest prime factor sieve',
  hook:`Har sankhya prime numbers ke guna me tootti hai (jaise 360 = 2^3 * 3^2 * 5). **Trial division** har number par O(sqrt n). **SPF sieve** (smallest prime factor) ek baar banao, phir har number ko sirf log kadam me todo. Asli run: **N = 1e7 par SPF banane me 109.3 ms; 10 lakh random numbers ko todna SPF se 82.4 ms, trial division se 1507.5 ms, dono ka natija barabar**; **divisor ginti SPF vs brute, n <= 1 lakh, 0 mismatch**; **1 se 10 lakh me sabse zyada divisors: n = 720720 ke 240.**`,
  points:[
    `**Trial division se todna:** **d = 2 se d * d <= n; jab tak bhaag de, d likho aur n ko bhaago; ant me n > 1 to wo bhi prime.**`,
    `**SPF array:** **spf[x] = x ka sabse chhota prime factor.** Sieve ki tarah banta: har prime i ke guna j par, agar spf[j] abhi 0 hai to spf[j] = i.`,
    `**SPF se todna:** **while x > 1: p = spf[x]; p likho; x /= p.** Har kadam par x kam se kam aadha ho jata, isliye kadam log2(x) se zyada nahi.`,
    `**Asli (N = 1e7):** **SPF banane me 109.3 ms; memory int array se ~40.0 MB.**`,
    `**Asli (10 lakh queries):** **SPF se 82.4 ms, trial division se 1507.5 ms; dono me prime factors ka jod 548995294156 (barabar).**`,
    `**Sahi (asli):** **3000 numbers par SPF ke factors ka guna wapas n; 0 mismatch.**`,
    `**Divisors ki ginti:** **n = p1^e1 * p2^e2 ... ho to divisors = (e1 + 1)(e2 + 1)...** Asli: SPF se ye ginti brute (har d try) se n <= 1 lakh par 0 mismatch.`,
    `**Asli sabse zyada divisors:** **n <= 10 lakh me n = 720720, divisors 240.**`,
    `**Kab SPF, kab trial:** **bahut queries aur n <= ~1e7 to SPF; ek bada n (1e12 tak) ho to trial division.**`,
    `**Fark:** **SPF sirf array ki seema (N) tak ke numbers par kaam; usse bade par nahi.**`,
    `**Galtiyan:** (1) **Ant me bacha n > 1 prime likhna bhoolna.** (2) **SPF se bahar ke number par index.** (3) **Exponent ginte samay x ko dobara na bhaagna.** (4) **spf[1] par loop.** (5) **Memory 40 MB ko bhoolna.** (6) **Divisor formula me e + 1 ki jagah e.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: SPF build N=1e7 109.3 ms (40.0 MB) ; 1e6 factorisations SPF 82.4 ms vs trial 1507.5 ms ; match
// divisor count via SPF vs brute n<=1e5 : 0 mismatch ; max divisors <=1e6 : 720720 -> 240
vector<int> spf(N + 1, 0);
for (int i = 2; i <= N; i++)
    if (!spf[i]) for (long long j = i; j <= N; j += i) if (!spf[j]) spf[j] = i;
// factorise x
while (x > 1) { int p = spf[x]; /* p likho */ x /= p; }`, note:NOTE},
  mistakes:[
    `**Trial division me ant ka bacha n > 1 chhod dena.** Wo bacha bhi ek prime hota.`,
    `**Divisor formula me (e1)(e2) likhna.** Sahi (e1 + 1)(e2 + 1).`],
  quiz:[
    {q:`SPF se todne me kitne kadam?`, a:`**Har kadam x kam se kam aadha karta, isliye log2(x) tak.**`},
    {q:`Divisors ki ginti ka formula?`, a:`**(e1 + 1)(e2 + 1)... jahan e prime ki ghaat hai.**`}],
  recap:`Trial, SPF array, SPF se todna, asli N=1e7, asli queries, sahi, divisors, sabse zyada divisors, kab, fark, galtiyan.`,
  can:[`SPF sieve se numbers tod sakte ho.`, `Divisors ki ginti nikal sakte ho.`]},

{ i:5, icon:'zap', title:'Fast exponentiation (binary power) and modular exponent',
  hook:`a^e seedha e baar guna karne me O(e) lagta. **Binary power:** e ke bits dekho; har kadam par a ko khud se guna (square) aur e ko aadha karo, to sirf **log2(e) kadam**. Asli run: **fast power vs naive loop 3000 par 0 mismatch (mod 1e9+7 par bhi 0)**; **e = 1e8 par naive loop 567.1 ms, fast power turant (dono ka jawab 280212335)**; **10 lakh calls, e = 1e18, 428.4 ms.**`,
  points:[
    `**Idea:** **a^e = (a^(e/2))^2, e vishham to ek a aur.** Har baar e aadha, isliye ~log2(e) kadam (e = 1e18 par ~60).`,
    `**Loop:** **res = 1; jab e > 0: agar e ka akhri bit 1 to res *= a; a *= a; e >>= 1.**`,
    `**Modular:** **har guna ke baad % m.** Guna long long (ya __int128 jab m bahut bada) me.`,
    `**Sahi (asli):** **3000 random cases par (kisi bhi m ke liye) fast power naive loop se barabar: 0 mismatch; mod 1e9+7 par bhi 3000 me 0.**`,
    `**Speed (asli, e = 1e8):** **naive loop 567.1 ms; fast power ka jawab wahi 280212335, par kadam sirf ~27.**`,
    `**Asli e = 1e18:** **10 lakh calls 428.4 ms (har call ~60 squarings).**`,
    `**Naive e = 1e18 par (andaza):** **e = 1e8 ke 567.1 ms ko 1e10 se guna karne par ~5.67e12 ms, yaani sadiyon ka kaam; ye scale hai, napa nahi.**`,
    `**Fermat se exponent chhota:** **m prime, a ka m se koi sambandh nahi ho to a^e = a^(e mod (m - 1)).** Asli: 2^(1e12) me e % (MOD - 1) se 959366170 mila (seedha bhi 959366170); e % MOD se 777516603 (galat).`,
    `**Fermat check (asli):** **2^(MOD - 1) mod MOD = 1.**`,
    `**Exponent aur 0:** **a^0 = 1; 0^0 ko 1 maana (CSES yahi kehta); negative e ke liye modular inverse chahiye.**`,
    `**Galtiyan:** (1) **Exponent ko MOD se mod karna (MOD - 1 se karo, aur sharten dekho).** (2) **a ko pehle mod na lena.** (3) **Guna int me.** (4) **res ko 1 ki jagah 0 se shuru karna.** (5) **Recursive version me e < 0.** (6) **Naive ko bade e par chalana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: pow vs naive 3000 : 0 mismatch (also mod 1e9+7) ; e=1e8 naive 567.1 ms, fast = 280212335 instantly
// 1e6 calls with e=1e18 : 428.4 ms ; 2^(1e12) mod p = 959366170 via e % (p-1), 777516603 via e % p (wrong)
long long power(long long a, long long e, long long m) {
    long long r = 1 % m; a %= m;
    while (e > 0) { if (e & 1) r = (__int128)r * a % m; a = (__int128)a * a % m; e >>= 1; }
    return r;
}`, note:NOTE},
  mistakes:[
    `**Exponent ko MOD se mod karna.** Asli me 2^(1e12) par e % MOD se 777516603 mila, sahi 959366170 (e % (MOD - 1) se).`,
    `**Naive loop ko bade e par chalana.** Asli e = 1e8 par bhi 567.1 ms.`],
  quiz:[
    {q:`Binary power me kitne kadam?`, a:`**Lagbhag log2(e).**`},
    {q:`Bade exponent ko mod prime par kaise chhota karein?`, a:`**e % (m - 1), Fermat ke tahat, sharten dekhkar.**`}],
  recap:`Idea, loop, modular, sahi, speed, e=1e18, naive est, Fermat se chhota, Fermat check, 0^0, galtiyan.`,
  can:[`Binary power likh sakte ho.`, `Bade exponent ko mod me chhota kar sakte ho.`]},

{ i:6, icon:'repeat', title:"Modular inverse — Fermat's little theorem, extended Euclid",
  hook:`Mod me bhaag ke liye **inverse** chahiye: a ka inverse x aisa ki a * x mod m = 1. **Fermat:** m prime ho to a^(m-2) mod m. **Extended Euclid:** kisi bhi m ke liye, jab gcd(a, m) = 1. Asli run: **Fermat vs brute (prime modulus) 3000 par 0 mismatch; extended Euclid vs brute (kisi bhi modulus) 3000 par 0 mismatch**; **1 se 10 lakh ke inverse: linear formula 6.6 ms, Fermat pow 186.3 ms, extended Euclid 67.1 ms (teeno ka jod barabar).**`,
  points:[
    `**Kyun chahiye:** **a / b mod m = a * inverse(b) mod m.** Seedha bhaag nahi chalta.`,
    `**Fermat (m prime):** **inverse(a) = a^(m-2) mod m.** Binary power se log kadam.`,
    `**Sahi (asli):** **10 chhote primes par 3000 cases me Fermat inverse brute se barabar: 0 mismatch.**`,
    `**Fermat ki shart:** **m prime ho aur a, m ka multiple na ho.** Composite m par kaam nahi: asli m = 12, a = 5 par a^(m-2) se 5 * 1 mod 12 = 5, jabki 1 chahiye (5 ka sahi inverse 5, par us formula se wo nahi aaya).`,
    `**Extended Euclid:** **a * x + m * y = gcd; gcd = 1 ho to x (mod m) inverse.** Kisi bhi m par chalta.`,
    `**Sahi (asli):** **3000 random cases (m 2 se 98) par extended Euclid brute se barabar: 0 mismatch; gcd != 1 par "inverse nahi" sahi pakda.**`,
    `**Inverse hai hi nahi:** **gcd(a, m) != 1 ho to nahi; asli a = 2, m = 12 par gcd 2.**`,
    `**0 ka inverse:** **nahi hota; pow(0, p - 2) = 0 aata (asli), jo inverse nahi.**`,
    `**1 se n ke saare inverse (asli, n = 10 lakh):** **linear formula inv[i] = (p - (p / i) * inv[p % i] % p) % p; 6.6 ms.**`,
    `**Teeno ki tulna (asli):** **linear 6.6 ms, Fermat pow 186.3 ms, extended Euclid 67.1 ms; teeno ke inverse ka jod barabar.**`,
    `**Galtiyan:** (1) **Composite m par Fermat.** (2) **Extended Euclid ka x negative aana (+ m, % m).** (3) **0 ka inverse nikalna.** (4) **gcd 1 ki jaanch bhoolna.** (5) **Har number ke liye alag pow jab linear mil sakta.** (6) **a ko pehle m se mod na lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Fermat vs brute 3000 : 0 ; extended Euclid vs brute 3000 : 0
// inverses 1..1e6: linear 6.6 ms | Fermat pow 186.3 ms | ext. Euclid 67.1 ms ; sums equal
long long egcd(long long a, long long b, long long &x, long long &y) {
    if (!b) { x = 1; y = 0; return a; }
    long long x1, y1; long long g = egcd(b, a % b, x1, y1);
    x = y1; y = x1 - (a / b) * y1; return g;
}
// inv[i] = (MOD - (MOD / i) * inv[MOD % i] % MOD) % MOD ; inv[1] = 1`, note:NOTE},
  mistakes:[
    `**Composite modulus par Fermat chalana.** Wo sirf prime m par.`,
    `**gcd(a, m) = 1 ki jaanch na karna.** Asli a = 2, m = 12 par gcd 2, inverse hai hi nahi.`],
  quiz:[
    {q:`Fermat se inverse?`, a:`**m prime ho to a^(m-2) mod m.**`},
    {q:`Inverse kab nahi hota?`, a:`**Jab gcd(a, m) != 1.**`}],
  recap:`Kyun, Fermat, sahi, shart, extended Euclid, sahi, nahi hota, 0, linear, tulna, galtiyan.`,
  can:[`Teeno tareeke se inverse nikal sakte ho.`, `Kab inverse nahi hota ye bata sakte ho.`]},

{ i:7, icon:'calc', title:'Factorials, nCr, nPr — precomputation with modular inverse',
  hook:`**nCr = n! / (r! (n - r)!)**, **nPr = n! / (n - r)!**. Mod me bhaag inverse se. Idea: **factorial array aur inverse-factorial array ek baar banao, phir har query O(1).** Asli run: **n <= 1000 ke saare 5,01,501 (n, r) pairs par nCr Pascal DP se barabar, 0 mismatch**; **n = 10 lakh tak precompute 7.2 ms, 10 lakh queries 17.8 ms**; **har query par guna-loop wala tareeka 1000 queries me 439.0 ms, to 10 lakh par ~4,38,991 ms (andaza).**`,
  points:[
    `**Formula:** **nCr = n! * inv(r!) * inv((n - r)!) mod p.**`,
    `**Precompute:** **f[i] = f[i - 1] * i; phir sirf f[N] ka inverse (ek pow); baaki ulte kram me: invf[i - 1] = invf[i] * i.**`,
    `**Sahi (asli):** **n <= 1000 ke saare 5,01,501 pairs par ye nCr Pascal DP se barabar: 0 mismatch.**`,
    `**Asli precompute (N = 10 lakh):** **7.2 ms (ek pow + do loop).**`,
    `**Asli queries:** **10 lakh random (n, r) par 17.8 ms, har query O(1).**`,
    `**Har query alag loop (asli):** **1000 queries par 439.0 ms (har baar r kadam ka guna aur ek pow).**`,
    `**Scale (andaza):** **ye 10 lakh par ~4,38,991 ms; napa nahi, 1000 se scale kiya.**`,
    `**Bina inverse ke bhaag galat (asli):** **C(40, 20) me num % MOD / den ka natija 1 aaya, sahi 846527861.** Mod ke baad integer division ka matlab nahi.`,
    `**nPr:** **n! * inv((n - r)!).** Asli nPr(10, 3) = 720.`,
    `**Overflow bina mod:** **n! long long me sirf 20! (2432902008176640000) tak fit; uske baad mod ya bada integer.**`,
    `**Seema (verify karo):** **n >= p ho to p ke guna factorial me aa jaate aur ye tareeka toot jaata (Lucas ka theorem alag).** Maine ye alag nahi chalaya.`,
    `**Galtiyan:** (1) **num % MOD / den.** (2) **r > n par 0 lautana bhoolna.** (3) **Array size N se chhota.** (4) **Har query par pow.** (5) **Factorial me mod chhodna.** (6) **Bina mod ke n! ko long long me rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: nCr vs Pascal DP all n<=1000 (501501 pairs) : 0 mismatch
// N=1e6 precompute 7.2 ms ; 1e6 queries 17.8 ms ; per-query loop 1000 queries 439.0 ms -> 1e6 ~ 438,991 ms (andaza)
f[0] = 1; for (int i = 1; i <= N; i++) f[i] = f[i - 1] * i % MOD;
invf[N] = power(f[N], MOD - 2, MOD);
for (int i = N; i > 0; i--) invf[i - 1] = invf[i] * i % MOD;
long long nCr(int n, int r) { if (r < 0 || r > n) return 0; return f[n] * invf[r] % MOD * invf[n - r] % MOD; }`, note:NOTE},
  mistakes:[
    `**Mod ke baad num / den likhna.** Asli C(40, 20) par 1 aaya, sahi 846527861.`,
    `**Har query par naya loop aur pow.** Asli 1000 queries par 439.0 ms vs 10 lakh par 17.8 ms.`],
  quiz:[
    {q:`nCr ka O(1) tareeka?`, a:`**f[n] * invf[r] * invf[n - r] mod p, precompute ke baad.**`},
    {q:`Inverse-factorial kaise banta?`, a:`**Sirf f[N] ka ek inverse, phir ulte kram me invf[i-1] = invf[i] * i.**`}],
  recap:`Formula, precompute, sahi, precompute time, queries, har query loop, scale, bina inverse, nPr, overflow, seema, galtiyan.`,
  can:[`nCr mod p precompute karke likh sakte ho.`, `nPr nikal sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
