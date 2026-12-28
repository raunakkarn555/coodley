// Stage 4.6 · Chapter c4-6-3 Number Theory & Combinatorics · topics 8-11
const NOTE = 'Sab ginti asli g++ 13.3 -O2 run se; simulation wale numbers seed par nirbhar (random), isliye thoda alag aa sakte. Ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'grid', title:"Pascal's triangle and combinatorial identities",
  hook:`**Pascal ka triangle:** C(n, r) = C(n-1, r-1) + C(n-1, r). Isse kuch pehchane hue niyam nikalte hain: **row ka jod 2^n, symmetry, hockey stick, Vandermonde.** Asli run, har ek ko exact ginti (64-bit unsigned) me jaancha: **row sum n <= 60 par 61 me se 0 galat; symmetry 1891 me 0 galat; hockey stick 861 me 0 galat; Vandermonde 4096 me 0 galat.** Mod 1e9+7 me Pascal recurrence 3000 random (n, r) par 0 mismatch.`,
  points:[
    `**Recurrence:** **C(n, r) = C(n-1, r-1) + C(n-1, r); C(n, 0) = C(n, n) = 1.** Ek cheez chunne ya na chunne ka tarka.`,
    `**Row ka jod:** **C(n, 0) + ... + C(n, n) = 2^n.** Asli: n <= 60 par 61 me 0 galat.`,
    `**Symmetry:** **C(n, k) = C(n, n - k).** Asli: n <= 60 ke 1891 (n, k) par 0 galat. Kaam: r ko chhota (min) karke loop chhota.`,
    `**Hockey stick:** **C(r, r) + C(r+1, r) + ... + C(n, r) = C(n+1, r+1).** Asli: 861 cases par 0 galat.`,
    `**Vandermonde:** **C(m+n, r) = jod over k of C(m, k) * C(n, r-k).** Asli: m, n <= 15 ke 4096 cases par 0 galat.`,
    `**Mod me recurrence (asli):** **3000 random (n <= 1000, r) par C(n, r) (factorial wale) = C(n-1, r-1) + C(n-1, r) mod p: 0 mismatch.**`,
    `**Rolling 1D (asli):** **n = 5000 tak Pascal ek array me 8.2 ms; C(5000, 2500) = 248346497, factorial formula se bhi wahi.**`,
    `**Kab Pascal, kab factorial:** **n chhota (<= ~5000) aur saari row/table chahiye to Pascal; bahut bade n, kuch queries to factorial-inverse.**`,
    `**Seema:** **exact (bina mod) C(60, 30) = 118264581564861424 u64 me aaya; aur bade n par exact ko 64-bit me rakhna overflow ka jokhim.**`,
    `**Kaam me:** **Unique Paths, subsets ginna, 2^n jod, coefficient nikalna.**`,
    `**Galtiyan:** (1) **Recurrence me r > n-1 ka case (C(n-1, r) = 0) na sambhalna.** (2) **Hockey stick ki seema galat lena.** (3) **Exact value ko mod ke bina bade n par.** (4) **Pascal ko n = 1e6 par chalana (n^2 memory/time).** (5) **Symmetry ka fayda na lena.** (6) **Row ka jod 2^n me n ko galat lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (exact unsigned 64-bit, n<=60): row sum 61 cases 0 bad ; symmetry 1891 : 0 ; hockey stick 861 : 0 ; Vandermonde 4096 : 0
// mod p recurrence 3000 : 0 mismatch ; rolling 1D Pascal n=5000 : 8.2 ms ; C(5000,2500) mod p = 248346497
vector<long long> row(n + 1, 0); row[0] = 1;
for (int i = 1; i <= n; i++)
    for (int j = i; j > 0; j--) row[j] = (row[j] + row[j - 1]) % MOD;   // peeche se, ek hi array`, note:NOTE},
  mistakes:[
    `**Rolling Pascal me j ko aage se chalana.** Peeche se chalao, warna purani row ka value kharab.`,
    `**Pascal ko n = 1e6 par chalana.** n^2 kaam; factorial-inverse use karo.`],
  quiz:[
    {q:`Pascal recurrence?`, a:`**C(n, r) = C(n-1, r-1) + C(n-1, r).**`},
    {q:`Row n ka jod?`, a:`**2^n.**`}],
  recap:`Recurrence, row jod, symmetry, hockey stick, Vandermonde, mod, rolling, kab, seema, kaam, galtiyan.`,
  can:[`Pascal ke niyam bata sakte ho.`, `Rolling array se row bana sakte ho.`]},

{ i:9, icon:'layers', title:'Catalan numbers, derangements, stars and bars',
  hook:`Teen mashhoor ginti ke saanche. **Catalan:** C(2n, n) / (n+1) (sahi brackets, trees). **Derangement:** wo permutation jisme koi cheez apni jagah par nahi: D(n) = (n-1)(D(n-1) + D(n-2)). **Stars and bars:** n cheezein k dibbon me baantna. Asli run: **Catalan formula vs DP n <= 15 par 0 mismatch (C15 = 9694845); vs brute sahi-brackets n <= 10 par 0 mismatch (C10 = 16796)**; **derangements recurrence vs saari permutations n <= 9 par 0 mismatch (D9 = 133496)**; **stars and bars 3000 + 3000 cases enumeration se 0 mismatch.**`,
  points:[
    `**Catalan:** **Cn = C(2n, n) / (n+1) = jod over i of Ci * C(n-1-i).** Sahi brackets ki jodi, BST ki ginti, aadi.`,
    `**Sahi (asli):** **formula (nCr * inverse(n+1)) DP se n <= 15 par 0 mismatch; C15 = 9694845.**`,
    `**Brute (asli):** **n jodi brackets ki saari 2^(2n) strings jaanch kar n <= 10 par ginti Catalan se barabar: 0 mismatch (C10 = 16796).**`,
    `**Derangement:** **D(0) = 1, D(1) = 0, D(n) = (n-1) * (D(n-1) + D(n-2)).**`,
    `**Sahi (asli):** **n <= 9 par saari permutations jaanch kar ginti barabar: 0 mismatch; D9 = 133496.**`,
    `**IE se bhi (asli):** **D(n) = jod over k of (-1)^k * C(n, k) * (n-k)!; n <= 20 par recurrence se barabar: 0 mismatch.**`,
    `**Stars and bars (koi bhi 0 ya zyada):** **x1 + ... + xk = n ke non-negative hal = C(n + k - 1, k - 1).** Asli: 3000 cases enumeration se 0 mismatch.`,
    `**Har dibbe me kam se kam 1:** **C(n - 1, k - 1).** Asli: 3000 cases 0 mismatch.`,
    `**Catalan mod p (asli):** **C(1e6) = 70646122 mod 1e9+7 (nCr aur inverse(n+1) se).**`,
    `**Pehchan:** **"brackets ki jodi" ya "pahaadi raste jo seema se neeche na jaaye" to Catalan; "koi apni jagah par nahi" to derangement; "cheezein identical, dibbe alag" to stars and bars.**`,
    `**Galtiyan:** (1) **Catalan me n+1 ka inverse bhoolna.** (2) **Derangement me D(1) = 1 likhna.** (3) **Stars and bars me shart (>= 0 ya >= 1) galat.** (4) **Identical aur distinct cheezein milana.** (5) **n aur 2n ke factorial ka size array me.** (6) **Pehchan ke bina formula lagana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Catalan formula vs DP n<=15 : 0 ; vs brute parentheses n<=10 : 0 (C10 = 16796)
// derangements vs all permutations n<=9 : 0 (D9 = 133496) ; stars & bars vs enumeration 3000+3000 : 0
long long catalan(int n) { return nCr(2 * n, n) * power(n + 1, MOD - 2, MOD) % MOD; }
D[0] = 1; D[1] = 0; for (int i = 2; i <= n; i++) D[i] = (i - 1) * (D[i - 1] + D[i - 2]) % MOD;
long long starsBars(int n, int k) { return nCr(n + k - 1, k - 1); }   // x_i >= 0`, note:NOTE},
  mistakes:[
    `**Derangement me D(1) = 1 likhna.** D(1) = 0, D(0) = 1.`,
    `**Stars and bars me shart galat lena.** x >= 0 par C(n+k-1, k-1), x >= 1 par C(n-1, k-1).`],
  quiz:[
    {q:`Catalan ka formula?`, a:`**C(2n, n) / (n + 1).**`},
    {q:`Derangement ki recurrence?`, a:`**D(n) = (n-1)(D(n-1) + D(n-2)), D(0) = 1, D(1) = 0.**`}],
  recap:`Catalan, sahi, brute, derangement, sahi, IE, stars and bars, >=1, Catalan mod, pehchan, galtiyan.`,
  can:[`Teeno ginti-saanche pehchan sakte ho.`, `Formula likh sakte ho.`]},

{ i:10, icon:'copy', title:'Inclusion-exclusion principle',
  hook:`**Inclusion-exclusion:** do ya zyada sets ka union ginna ho to sets ka jod karo, jodon ka intersection ghatao, teen ka jodo, aur isi tarah ulat-palat. Idea: jo cheez do jagah ginti gayi usko ek baar hi ginna. Asli run: **1 se N tak "kisi bhi diye hue numbers se bhaag hone wale" ki ginti vs brute 3000 par 0 mismatch**; **Euler phi (n ke saath coprime ki ginti) IE se vs gcd brute, n <= 3000, 0 mismatch**; **onto-functions IE vs brute 3000 par 0**; **N = 1e12 tak pehle 10 primes se coprime: 157947223101 (1024 subsets).**`,
  points:[
    `**Formula:** **|A1 ∪ ... ∪ Ak| = jod |Ai| - jod |Ai ∩ Aj| + jod |Ai ∩ Aj ∩ Al| - ...** Chhote sets ke chinh (+, -) badalte.`,
    `**Divisibility me:** **N me d1 se bhaag hone wale N / d1; do ke liye N / lcm.** Chinh subset ke size ke hisaab se.`,
    `**Subsets par loop:** **bitmask 1 se 2^k - 1; har mask par lcm aur ginti.** k bade to 2^k bhari.`,
    `**Sahi (asli):** **k <= 4 numbers, N <= 5000 par IE brute se 3000 cases me barabar: 0 mismatch.**`,
    `**Euler phi (asli):** **n ke prime factors par IE se phi(n); gcd brute se n <= 3000 par 0 mismatch.**`,
    `**Onto functions (asli):** **n cheezein ko k dibbe me, har dibba khaali na ho: jod over j of (-1)^j * C(k, j) * (k-j)^n; n <= 7 par brute se 3000 me 0 mismatch.**`,
    `**Derangement bhi IE se:** **pichhle page me n <= 20 par recurrence se barabar.**`,
    `**Bada example (asli):** **1 se 1e12 me pehle 10 primes (2 se 29) se coprime ginna: 1024 subsets, jawab 157947223101.**`,
    `**Lcm overflow:** **subset ka lcm bahut bada ho sakta; N se bada lcm par ginti 0 maan sakte (ya rok sakte).** Maine ye chhote cases par rakha.`,
    `**Mod me:** **jawab bada ho to har jod/ghate par mod, ghate me + MOD.**`,
    `**Galtiyan:** (1) **Chinh ulta.** (2) **Khaali subset (mask 0) ko jodna ya na jodna sawal ke hisaab se.** (3) **Lcm ki jagah guna (gcd ke bina).** (4) **Overlap wale sets ko alag samajhna.** (5) **k bada hone par 2^k bhoolna.** (6) **Ginti ko mod me ghate se negative chhodna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: IE (divisible by any) vs brute 3000 : 0 ; phi via IE n<=3000 : 0 ; onto functions 3000 : 0
// numbers <= 1e12 coprime to first 10 primes : 157947223101 (1024 subsets)
long long ie = 0;
for (int m = 1; m < (1 << k); m++) {
    long long l = 1;
    for (int i = 0; i < k; i++) if (m >> i & 1) l = l / gcd(l, a[i]) * a[i];
    long long cnt = N / l;
    ie += (__builtin_popcount(m) % 2 ? cnt : -cnt);
}`, note:NOTE},
  mistakes:[
    `**LCM ki jagah guna lena.** Common factor ho to ginti galat; lcm = l / gcd * a.`,
    `**Chinh galat lagana.** Subset ka size vishham to +, sam to -.`],
  quiz:[
    {q:`Do sets ke union ka IE?`, a:`**|A| + |B| - |A ∩ B|.**`},
    {q:`Divisibility me subset ka chinh?`, a:`**Size vishham to +, sam to -; ginti N / lcm.**`}],
  recap:`Formula, divisibility, subsets, sahi, phi, onto, derangement, bada example, lcm, mod, galtiyan.`,
  can:[`IE se union ginti nikal sakte ho.`, `Subsets par bitmask loop likh sakte ho.`]},

{ i:11, icon:'sparkles', title:'Probability and expected value basics for coding problems',
  hook:`**Probability:** anukool natije / kul natije. **Expected value:** har natije ka (maan x sambhavna) jod. Sabse kaam ka niyam **linearity of expectation**: E[X + Y] = E[X] + E[Y], bina X aur Y ke juday hone ki chinta ke. Asli simulation (seed 2024, ye random hai, thoda alag aa sakta): **6 aane tak ke rolls ka mean 6.0029 (theory 6), do dice ke jod ka mean 6.9992 (theory 7)**; **coupon collector n = 50: simulation 224.869, formula n * H_n = 224.960**; **random permutation (n = 10) me fixed points ka mean 0.9994 (theory 1).**`,
  points:[
    `**Probability:** **P(A) = anukool natije / sab barabar-sambhav natije.** Barabar-sambhav hone ki shart zaroori.`,
    `**Expected value:** **E[X] = jod of (x * P(X = x)).** Ek dice: 3.5.`,
    `**Linearity:** **E[X1 + ... + Xn] = jod E[Xi], X ek doosre par nirbhar ho ya na ho.** Sabse bada hathiyar.`,
    `**Asli (6 aane tak ke rolls):** **mean 6.0029 (20 lakh trials); theory 6.**`,
    `**Asli (do dice ka jod):** **mean 6.9992; theory 7.**`,
    `**Exact (do dice ka max):** **161/36 = 4.4722, saare 36 jodon se jodkar nikala.**`,
    `**Fixed points (asli):** **random permutation n = 10 me mean 0.9994; theory 1 (har jagah par 1/n sambhavna, n jagah).** Linearity ka classic.`,
    `**Coupon collector:** **n alag cheezein sabhi paane ka expected n * H_n (H_n = 1 + 1/2 + ... + 1/n).** n = 50: simulation 224.869, formula 224.960 (1 lakh trials).`,
    `**Birthday (asli ginti):** **23 logon par sab alag janmdin ki sambhavna 0.4927 (< 0.5); 365 din maanke.**`,
    `**Mod me expected:** **jawab a / b hota to a * inverse(b) mod p.** Asli: 7/2 mod 1e9+7 = 500000007.`,
    `**Galtiyan:** (1) **Simulation ko saboot maan lena.** (2) **Barabar-sambhav bina jaanche P = anukool/kul.** (3) **Linearity me independent ki shart ghusana.** (4) **E[XY] ko E[X] * E[Y] bina independence.** (5) **Mod me bhaag seedha.** (6) **Seed badalne par aane wale chhote farq ko bug samajhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2, simulation seed 2024 (random; thoda alag aa sakta)
// rolls to first 6: mean 6.0029 (theory 6) ; 2 dice sum 6.9992 (7) ; coupon n=50 224.869 (n*H_n = 224.960)
// fixed points of random perm n=10: 0.9994 (1) ; birthday: 23 people -> P(all distinct) = 0.4927
double H = 0; for (int i = 1; i <= n; i++) H += 1.0 / i;
double expected = n * H;                         // coupon collector
long long half = 7 * power(2, MOD - 2, MOD) % MOD;   // 7/2 mod p = 500000007`, note:NOTE},
  mistakes:[
    `**Simulation ko saboot maan lena.** Wo sirf nazdeeki dikhata (jaise 224.869 vs 224.960).`,
    `**E[XY] = E[X] * E[Y] bina independence.** Sirf jod par linearity bina shart chalti.`],
  quiz:[
    {q:`Linearity of expectation kya kehti?`, a:`**E[X + Y] = E[X] + E[Y], X aur Y juday hon ya nahi.**`},
    {q:`Mod me expected value a/b kaise?`, a:`**a * inverse(b) mod p.**`}],
  recap:`Probability, expected, linearity, rolls, do dice, max, fixed points, coupon, birthday, mod, galtiyan.`,
  can:[`Linearity se expected nikal sakte ho.`, `Expected ko mod me de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
