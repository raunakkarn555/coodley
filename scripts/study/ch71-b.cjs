// Stage 4.6 · Chapter c4-6-6 Advanced DP · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'users', title:'Assignment problems and subset-sum style bitmask DP',
  hook:`**Assignment problem:** n log aur n kaam, har ek ko ek kaam, kul kharcha kam. Bitmask: mask = kaun se kaam ho chuke; i-wa log ko agla kaam do (i = mask ke set bits ki ginti). O(2^n * n). Asli run: **saari permutations ke brute (n <= 7) se 3000 par 0 mismatch**; **n = 16: 4.2 ms, n = 20: 80.3 ms, n = 22: 292.7 ms (dp 16.8 MB)**; **subset-sum bitmask vs 1D DP 3000 par 0**; **sum-over-subsets (SOS) DP submask enumeration se 3000 par 0; n = 22 par 119.0 ms.**`,
  points:[
    `**State:** **dp[mask] = mask me jo kaam ho chuke, unhe pehle popcount(mask) logon ne kiya; sabse kam kharcha.**`,
    `**Transition:** **i = popcount(mask); agle kaam j (mask me nahi) ke liye dp[mask | 1 << j] = min(dp[mask] + cost[i][j]).**`,
    `**Sahi (asli):** **n <= 7 par 3000 random cost-matrices me bitmask DP saari permutations ke brute se barabar: 0 mismatch.**`,
    `**Asli time:** **n = 16: 4.2 ms; n = 20: 80.3 ms; n = 22: 292.7 ms; dp 16.8 MB (int).**`,
    `**Seekh:** **n = 22 tak aaram se chalta; n = 25+ par 2^n bhari.** Baad ke liye Hungarian algorithm (maine is page par nahi naapa).`,
    `**Subset-sum style:** **kya kuch items ka jod T hai?** Bitmask enumeration (2^n) ya 1D DP (T tak).`,
    `**Sahi (asli):** **n <= 10 par bitmask enumeration aur 1D DP ka haan/na 3000 par barabar: 0 mismatch.**`,
    `**Kab kaunsa:** **n chhota, T bada to bitmask; T chhota aur n bada to 1D DP.**`,
    `**SOS DP:** **f[mask] = mask ke saare submasks par a ka jod; har bit par ek pass: if (mask >> i & 1) f[mask] += f[mask ^ (1 << i)].** O(2^n * n).`,
    `**Sahi (asli):** **SOS DP submask enumeration se 3000 par barabar: 0 mismatch; n = 20: 19.6 ms, n = 22: 119.0 ms.**`,
    `**Galtiyan:** (1) **i ko popcount ki jagah alag counter se lena.** (2) **dp ko INF se bharna bhoolna.** (3) **SOS me bit ka loop bahar, mask andar (kram ulta).** (4) **int overflow SOS me.** (5) **Bade n par bitmask.** (6) **Subset-sum me T aur n ka trade-off na dekhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: assignment bitmask DP vs all permutations n<=7 3000 : 0 ; n=16 4.2 ms, n=20 80.3 ms, n=22 292.7 ms
// subset-sum bitmask vs 1D DP 3000 : 0 ; SOS DP vs submask enumeration 3000 : 0 ; SOS n=20 19.6 ms, n=22 119.0 ms
for (int m = 0; m < (1 << n); m++) {
    int i = __builtin_popcount(m); if (i >= n || dp[m] >= INF) continue;
    for (int j = 0; j < n; j++) if (!(m >> j & 1)) dp[m | 1 << j] = min(dp[m | 1 << j], dp[m] + cost[i][j]);
}
for (int b = 0; b < n; b++) for (int m = 0; m < (1 << n); m++) if (m >> b & 1) f[m] += f[m ^ (1 << b)];   // SOS`, note:NOTE},
  mistakes:[
    `**SOS DP me bit aur mask ke loop ka kram ulta karna.** Bit bahar, mask andar.`,
    `**n bada hone par bhi bitmask assignment.** Asli me n = 22 par 292.7 ms, usse upar 2^n bhari.`],
  quiz:[
    {q:`Assignment bitmask me i kaise?`, a:`**popcount(mask) = abhi kitne log nipte.**`},
    {q:`SOS DP ka kaam?`, a:`**Har mask par uske saare submasks ka jod, O(2^n * n).**`}],
  recap:`State, transition, sahi, time, seekh, subset-sum, sahi, kab, SOS, sahi, galtiyan.`,
  can:[`Assignment bitmask DP likh sakte ho.`, `SOS DP ka idea bata sakte ho.`]},

{ i:5, icon:'calc', title:'Digit DP — counting numbers in a range with a property',
  hook:`**Digit DP:** "0 se N tak kitne numbers me koi property (digit sum S, koi digit dohra nahi, ...)?" N bahut bada (1e18) ho to ek-ek number nahi. Number ko digits ki string maano, **state = (position, property ka hissa, tight)** jahan tight batata ki abhi tak N ke prefix ke barabar hain ya nahi. Asli run: **digit sum aur "koi digit dohra nahi" brute se 3000 par 0 mismatch**; **N = 1e18, digit sum 81: jawab 32,458,256,583,753,952 sirf 0.121 ms me**; **N = 1e8, digit sum 40: digit DP 0.029 ms, brute loop 856.2 ms.**`,
  points:[
    `**Idea:** **number ke digits ek-ek karke bhariye; har jagah 0 se (tight ho to N ka digit tak, warna 9 tak).**`,
    `**tight:** **abhi tak ke chune digits N ke prefix ke barabar hain to aage ki seema N ka digit; warna koi bhi 0 se 9.**`,
    `**State (digit sum):** **(pos, remaining sum, tight); memo sirf tight = false par (tight wale ek hi raaste hote).**`,
    `**Sahi (asli):** **N < 1e5 par 3000 random (N, S) me digit-sum DP brute loop se barabar: 0 mismatch.**`,
    `**State (koi digit dohra nahi):** **(pos, mask ke digits, tight, started)** jahan started batata ki leading zeros khatam hue ya nahi.`,
    `**Sahi (asli):** **N < 2e5 par 3000 random me unique-digits DP brute se barabar: 0 mismatch.**`,
    `**Asli speed (N = 1e18, sum 81):** **0.121 ms; 19 digits x 82 sums x 2 tight = 3116 states.**`,
    `**Brute se tulna (asli, N = 1e8, sum 40):** **digit DP 4,303,545 (0.029 ms) vs brute loop 4,303,545 (856.2 ms).**`,
    `**Brute N = 1e18 par (andaza):** **856.2 ms ko 1e10 se guna: ~8.56e12 ms; scale hai, napa nahi.**`,
    `**Range [L, R]:** **count(R) - count(L - 1).**`,
    `**Galtiyan:** (1) **tight ko memo key me mila dena (galat reuse).** (2) **Leading zeros ko digit maan lena (unique digits me).** (3) **L - 1 ka dhyan.** (4) **N = 0 ka edge case.** (5) **Digit sum ki seema (9 * digits) na lena.** (6) **Andaze ko napa hua batana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: digit sum DP vs brute 3000 : 0 ; unique digits DP vs brute 3000 : 0
// N=1e18, sum 81: 32,458,256,583,753,952 in 0.121 ms (3116 states) ; N=1e8, sum 40: DP 0.029 ms vs brute 856.2 ms
long long go(int pos, int rem, bool tight) {                       // numbers 0..N with digit sum == S
    if (rem < 0) return 0;
    if (pos == L) return rem == 0;
    if (!tight && memo[pos][rem] >= 0) return memo[pos][rem];
    int lim = tight ? s[pos] - '0' : 9; long long r = 0;
    for (int d = 0; d <= lim; d++) r += go(pos + 1, rem - d, tight && d == lim);
    if (!tight) memo[pos][rem] = r;
    return r;
}`, note:NOTE},
  mistakes:[
    `**Leading zeros ko digit maan lena (unique digits).** started flag chahiye.`,
    `**tight par bhi memo karna bina key me tight rakhe.** Galat reuse; tight ko alag rakho.`],
  quiz:[
    {q:`tight ka matlab?`, a:`**Ab tak ke digits N ke prefix ke barabar; to agla digit N ke digit se bada nahi ho sakta.**`},
    {q:`Range [L, R] kaise?`, a:`**count(R) - count(L - 1).**`}],
  recap:`Idea, tight, state digit sum, sahi, state unique, sahi, speed, brute tulna, brute est, range, galtiyan.`,
  can:[`Digit DP likh sakte ho.`, `tight aur started flag samajh sakte ho.`]},

{ i:6, icon:'code', title:'Practice: Numbers At Most N Given Digit Set, Digit Count in Range, Count Numbers with Unique Digits',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Numbers At Most N Given Digit Set** (diye digits se bane numbers jo N se bade nahi), **Digit Count in Range** (1 se N tak kisi digit d ki kul ginti), **Count Numbers with Unique Digits** (n digits tak, koi digit dohra nahi). Asli: **Digit Set (lambai + prefix ginti) brute se 3000 par 0**; **Digit Count position-formula brute se 3000 par 0 (par pehle version me 312 mismatch the, wajah neeche)**; **Unique Digits formula n <= 6 brute se 0; n = 0 se 10 ke jawab 1, 10, 91, 739, 5275, 32491, 168571, 712891, 2345851, 5611771, 8877691.**`,
  points:[
    `**Digit Set:** **digits ka set D (1-9 me se), N diya; D ke digits se bane (dohra sakte) positive numbers jo <= N, unki ginti.**`,
    `**Tareeka:** **chhoti lambai wale sab (|D|^len); N ki lambai par prefix ke saath digit-by-digit: D ke N[i] se chhote digits x (|D|^baaki).**`,
    `**Sahi (asli):** **N <= 2e5 par 3000 random sets me ye ginti brute loop se barabar: 0 mismatch.**`,
    `**Digit Count in Range:** **1 se N tak d kitni baar aata (jaise 1 se 13 me digit 1: 6 baar).**`,
    `**Position formula:** **har position p par high = N / (10p), cur = digit, low = N % p; d = 0 ke liye alag niyam (leading zero).**`,
    `**Asli galti:** **pehle version me 0 ko ek digit ginkar jaancha tha, formula 1..N ke liye; 3000 me 312 mismatch.** 1..N par brute chalane par 0 mismatch; "0" khud ek digit ginna ho to d = 0 par +1.`,
    `**Count Numbers with Unique Digits:** **0 <= x < 10^n me koi digit dohra nahi.**`,
    `**Formula:** **f(n) = f(n-1) + 9 * 9 * 8 * ... (n - 1 terms).** Asli: n <= 6 par brute se barabar, n = 0 se 10: 1, 10, 91, 739, 5275, 32491, 168571, 712891, 2345851, 5611771, 8877691.`,
    `**Digit DP se bhi:** **9876543210 tak ke 1 se ginti 8,877,690 (2.63 ms), yani f(10) - 1 (0 ko hatakar).**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Digit Count me 0 ka alag niyam bhoolna.** (2) **Convention (0 shamil ya nahi) na padhna.** (3) **Digit Set me N ki lambai par prefix ka break bhoolna.** (4) **Unique Digits me 9 * 9 * 8 ki jagah 9 * 10 * 10.** (5) **n > 10 par f(n) = f(10).** (6) **Sirf example par sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// digit set vs brute 3000 : 0 ; digit count (1..N) formula vs brute 3000 : 0 (first version counted 0 as a digit: 312 mismatches) ; unique digits formula vs brute n<=6 : 0
// f(0..10) = 1 10 91 739 5275 32491 168571 712891 2345851 5611771 8877691
f[0] = 1;
for (int n = 1; n <= 10; n++) { long long r = 9; for (int i = 1; i < n; i++) r *= (10 - i); f[n] = f[n - 1] + r; }`, note:NOTE},
  mistakes:[
    `**Digit Count me convention (0 shamil ya nahi) na padhna.** Asli me pehle 312 mismatch aaye.`,
    `**Unique Digits me har position par 10 option maanna.** Pehle 9 (leading), phir 9, 8, 7 ... ghatte.`],
  quiz:[
    {q:`Unique Digits ka formula?`, a:`**f(n) = f(n-1) + 9 * 9 * 8 * ... (n - 1 gunak).**`},
    {q:`Range ka digit-count kaise?`, a:`**Har position par high, cur, low se formula.**`}],
  recap:`Digit Set, tareeka, sahi, Digit Count, position formula, asli galti, Unique Digits, formula, digit DP se, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Convention ki galti pakad sakte ho.`]},

{ i:7, icon:'branch', title:'DP on trees — subtree states, rerooting basics',
  hook:`**Tree DP:** har node ka jawab uske bachchon ke jawab se (**subtree state**). Maximum weight independent set (House Robber III jaisa) me do state: node li (in) ya nahi (out). **Rerooting:** jab har node ko root maanke jawab chahiye to ek baar neeche se, ek baar ooper se. Asli run: **independent set DP saare subsets ke brute (n <= 13) se 3000 par 0 mismatch**; **n = 10 lakh random tree par 88.8 ms (iterative)**; **10 lakh chain par recursive DP crash, iterative 17.9 ms.**`,
  points:[
    `**Subtree state:** **dp[u] sirf u ke subtree ka jawab; bachchon se jodte.**`,
    `**Independent set:** **in[u] = w[u] + sum out[child]; out[u] = sum max(in[child], out[child]).**`,
    `**Sahi (asli):** **n <= 13 ke 3000 random trees par DP saare subsets (jinme koi do padosi nahi) ke brute se barabar: 0 mismatch.**`,
    `**Kram:** **bachche pehle, maa-baap baad me (post-order).**`,
    `**Iterative:** **DFS se order aur parent array banao; order ulta chalkar bachchon se maa-baap tak bharo.**`,
    `**Recursion ka jaal (asli):** **10 lakh nodes ki chain par recursive tree DP default stack par crash; iterative wahi 17.9 ms me, root ka size 10 lakh.**`,
    `**Asli speed (n = 10 lakh random tree):** **independent set DP 88.8 ms, jawab 332,069,861.**`,
    `**Rerooting ka idea:** **pehle root 0 se neeche wala jawab, phir har bachche par "ooper wala hissa" jodkar jawab.** Agla page me asli.`,
    `**Tree DP ke aur state:** **subtree size, height, top-2 bachche ki unchai; sawal ke hisaab se.**`,
    `**Rerooting ki seema:** **jawab ko "hata/jod" sakne wale tareeke se update karna.**`,
    `**Galtiyan:** (1) **Bade tree par recursion.** (2) **Maa-baap ko bachcha maan lena (par parent ko skip na karna).** (3) **in aur out ko ulta jodna.** (4) **Root ko -1 parent ke bina.** (5) **Forest par ek hi root.** (6) **Rerooting me size/jawab ka galat update.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: independent set DP vs all subsets (n<=13) 3000 : 0 ; n=1e6 random tree 88.8 ms ; 1e6 chain: recursive crashed, iterative 17.9 ms
// parent[] and order[] from an iterative DFS; process order from the end (children before parents)
for (int i = n - 1; i >= 0; i--) {
    int u = order[i]; in[u] = w[u]; out[u] = 0;
    for (int v : g[u]) if (v != parent[u]) { in[u] += out[v]; out[u] += max(in[v], out[v]); }
}
long long answer = max(in[root], out[root]);`, note:NOTE},
  mistakes:[
    `**Bade tree par recursive DP.** Asli me 10 lakh chain par crash hua.`,
    `**Parent ko bachcha maan lena.** v != parent[u] ki jaanch zaroori.`],
  quiz:[
    {q:`Independent set me do state?`, a:`**in[u] (u li) aur out[u] (u nahi li).**`},
    {q:`Tree DP ka kram?`, a:`**Bachche pehle, maa-baap baad me.**`}],
  recap:`Subtree state, independent set, sahi, kram, iterative, recursion, speed, rerooting, seema, galtiyan.`,
  can:[`Tree DP iterative likh sakte ho.`, `in/out state samajh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
