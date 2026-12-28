// Stage 4.6 · Chapter c4-6-6 Advanced DP · topics 12-13 (interview)
const NOTE = 'Ye interview-advice "mera tareeka" hai, naapi hui cheez nahi; interviewer ki pasand alag ho sakti. Numbers asli g++ 13.3 -O2 run ke hain, ms aapki machine par alag aayenge. "andaza" wale numbers scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'mic', title:'Interview: How do you identify that a problem needs bitmask DP?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **constraint me n ~ 15 se 20 (bahut chhota) ho, aur sawal "kaun-kaun si cheezein le chuke" ya "kaun sa kram" par nirbhar ho to bitmask DP.** Asli numbers: **Held-Karp n = 18 par 77.2 ms; assignment n = 22 par 292.7 ms; submask wali DP n = 18 par 38.7 crore iterations (243.2 ms)**; **memory: 2^24 states int me 67.1 MB, par n gunak (TSP) ke saath n = 24 par ~1611 MB.**`,
  points:[
    `**Pehla sanket:** **n bahut chhota (<= 20) jabki baaki sawal "badhiya" jaise lagte hain.** Seedha batata ki 2^n ya n! chalega.`,
    `**Doosra sanket:** **"har cheez ek hi baar", "subset", "assign", "visit all", "partition".**`,
    `**Teesra sanket:** **greedy ya seedha DP ka state ek chhote number me nahi aata (kaun-kaun li, ye yaad rakhna padta).**`,
    `**State chunna:** **dp[mask] ya dp[mask][last]; mask me bit i = cheez i li gayi.**`,
    `**Time ka hisaab:** **2^n * n (assignment), 2^n * n^2 (TSP), 3^n (submask).** Asli: n = 22 assignment 292.7 ms; TSP n = 18 77.2 ms; 3^18 = 38.7 crore iterations 243.2 ms.`,
    `**Memory ka hisaab:** **2^n * (state ka gunak) * bytes.** Asli: 2^24 ints 67.1 MB; TSP n = 24 par ~1611 MB, isliye n ~ 20 tak.`,
    `**Kab nahi:** **n 25 se upar; ya cheezein repeat ho sakti; ya kram ka asar nahi (to kuch aur, jaise knapsack).**`,
    `**Interview me bolna:** **"n <= 20 dekhkar 2^n states sochta hoon; state = mask, transition = ek aur cheez jodna."**`,
    `**Verify kaise:** **chhote n par brute se milaya (asli: TSP aur assignment 3000 par 0 mismatch).**`,
    `**Mera tareeka:** **pehle constraint dekho, phir state likho, phir time/memory ka hisaab, phir code.**`,
    `**Galtiyan:** (1) **n dekhe bina bitmask.** (2) **Memory ka hisaab na karna.** (3) **Submask 3^n ko 2^n bolna.** (4) **Cheezein repeat ho sakti to bhi bitmask.** (5) **Brute se na milana.** (6) **Asli number ke bina daava.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// Held-Karp n=18 77.2 ms (18.9 MB) ; assignment n=22 292.7 ms ; submask enumeration n=18 387,158,345 iterations 243.2 ms
// memory: 2^24 ints 67.1 MB ; TSP n=24 ~1611 MB (int)
// sanket: n <= ~20, "har cheez ek hi baar", subset / assign / visit all / partition
// state: dp[mask] or dp[mask][last] ; transition: ek aur cheez jodo`, note:NOTE},
  mistakes:[
    `**n dekhe bina bitmask sochna.** n 25+ par 2^n bhari ho jaata.`,
    `**Submask wale DP ko 2^n bolna.** Asli me wo 3^n hai (n = 18 par 38.7 crore).`],
  quiz:[
    {q:`Bitmask ka sabse bada sanket?`, a:`**n bahut chhota (~20) aur "kaun-kaun si li" yaad rakhna.**`},
    {q:`Submask wali DP ki complexity?`, a:`**3^n.**`}],
  recap:`Pehla, doosra, teesra sanket, state, time hisaab, memory hisaab, kab nahi, bolna, verify, mera tareeka, galtiyan.`,
  can:[`Bitmask ki pehchan bata sakte ho.`, `Time aur memory ka hisaab laga sakte ho.`]},

{ i:13, icon:'mic', title:'Interview: Explain digit DP with an example',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Example: **"0 se N tak kitne numbers ka digit sum S hai?" N = 1e18.** Brute har number dekhe to bahut zyada; **digit DP me state (position, bacha hua sum, tight)**. Asli: **N = 1e18, sum 81: 32,458,256,583,753,952, sirf 0.121 ms me (3116 states)**; **N = 1e8, sum 40: DP 0.029 ms, brute 856.2 ms, dono 4,303,545**; **brute N = 1e18 par ~8.56e12 ms (andaza).**`,
  points:[
    `**Jawab ka dhaancha:** **(1) problem, (2) number ko digits ki string, (3) state, (4) tight, (5) ek asli number.**`,
    `**Number ko string:** **N = 3452 to digits 3, 4, 5, 2; har position par koi digit chunna.**`,
    `**tight kya:** **abhi tak ke digits N ke prefix ke barabar hain to agla digit N ke digit se bada nahi ho sakta; warna 0 se 9 koi bhi.**`,
    `**State:** **(pos, remaining sum, tight).** Memo sirf tight = false par, kyunki tight wala raasta ek hi hota.`,
    `**Transition:** **har digit d (0 se lim) par go(pos + 1, rem - d, tight && d == lim).**`,
    `**Base case:** **pos == L: rem == 0 to 1, warna 0; rem < 0 par turant 0.**`,
    `**Asli sahi:** **N < 1e5 par 3000 random (N, S) brute loop se barabar: 0 mismatch.**`,
    `**Asli speed:** **N = 1e18, sum 81 par 0.121 ms; N = 1e8, sum 40 par DP 0.029 ms vs brute 856.2 ms, dono 4,303,545.**`,
    `**Brute ka andaza:** **N = 1e18 par ~8.56e12 ms (856.2 ms x 1e10); scale hai, napa nahi.**`,
    `**Mera tareeka:** **pehle chhota N (jaise 3452) par haath se dikhana, phir state, phir tight ka matlab, phir code.**`,
    `**Galtiyan:** (1) **tight ko memo me mila dena.** (2) **Range [L, R] me L - 1.** (3) **Leading zeros (unique digits wale sawal me started flag).** (4) **Memo ko har N ke liye saaf na karna.** (5) **Brute ke est ko napa hua batana.** (6) **Bina chhote example ke seedha code.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// digit DP vs brute N<1e5 3000 : 0 ; N=1e18 sum 81 : 32,458,256,583,753,952 in 0.121 ms ; N=1e8 sum 40 : DP 0.029 ms vs brute 856.2 ms (4,303,545)
// state (pos, rem, tight): tight => next digit <= N's digit ; memo only when !tight
long long go(int pos, int rem, bool tight);                 // 0..N with digit sum == S
// range [L, R] : count(R) - count(L - 1)`, note:NOTE},
  mistakes:[
    `**tight ko memo key me na rakhna.** Galat reuse; tight par memo mat rakho ya key me do.`,
    `**Brute ke andaze (~8.56e12 ms) ko napa hua batana.** Wo 1e8 ke 856.2 ms se scale hai.`],
  quiz:[
    {q:`Digit DP ka state?`, a:`**(position, property ka hissa jaise bacha sum, tight).**`},
    {q:`tight kya batata?`, a:`**Ab tak N ke prefix ke barabar hain ya nahi.**`}],
  recap:`Dhaancha, string, tight, state, transition, base, sahi, speed, brute est, mera tareeka, galtiyan.`,
  can:[`Digit DP samjha sakte ho.`, `Chhote example se dikha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
