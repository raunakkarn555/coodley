// Stage 4.3 · Chapter c4-3-3 Stacks & Queues · topics 6-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:6, slug:'stack-based-problems-largest-rectangle-in-histogram-maximal-rectangle', icon:'cube', title:'Stack-based problems — largest rectangle in histogram, maximal rectangle',
  hook:`Do mashhoor "hard" sawal jo **monotonic stack** se aasaan ho jaate hain. **Largest Rectangle in Histogram: n=16,000 par brute 12,80,08,000 jodi (234.0 ms) vs stack 0.180 ms**; **n=20 lakh par stack 22.0 ms.** **Maximal Rectangle 2000x2000 me 43.6 ms (O(R x C)).**`,
  points:[
    `**Histogram problem:** **ooncha-ooncha bars (chaudai 1), sabse bada rectangle (jo bars ke andar poora aaye) ka area.** **Asli sample {2,1,5,6,2,3}: 10 (5 aur 6 ke upar chaudai 2 x ooncha 5).**`,
    `**Soch:** **har bar h[i] ko "sabse chhota bar" maano: rectangle kitna door tak failega?** **Baayen aur daayen pehla chhota bar tak.** **Area = h[i] x (right - left - 1).**`,
    `**Brute:** **har (i, j) par min nikaalo: O(n²) (min saath-saath chalaakar).** **Asli n=16,000: 12,80,08,000 jodi, 234.0 ms.**`,
    `**Stack tareeka:** **stack me badhte heights ke indices.** **Naya h[i] top se chhota/barabar ho to top ko pop: uska right = i, left = naya top (pop ke baad) ya -1.** **Chaudai = i - left - 1.** **Ant me sentinel height 0 jodkar baaki sab nikaalo.**`,
    `**Code (sentinel ke saath):** @@for (i = 0..n) { cur = (i == n) ? 0 : h[i]; while (!st.empty() && h[st.back()] >= cur) { ht = h[st.back()]; st.pop_back(); w = st.empty() ? i : i - st.back() - 1; best = max(best, ht * w); } st.push_back(i); }@@`,
    `**Asli sample:** **{2,1,5,6,2,3} = 10; {2,4} = 4; {1} = 1; {2,2,2} = 6.**`,
    `**Jaanch (asli):** **5000 random histogram (n <= 12, ooncha 0..7) par stack aur brute ka jawab barabar: 0 mismatch.**`,
    `**Asli time:** **n=4000: brute 80,02,000 jodi 14.5 ms vs stack 0.043 ms.** **n=8000: 3,20,04,000, 58.7 ms vs 0.093 ms.** **n=16,000: 12,80,08,000, 234.0 ms vs 0.180 ms.** **n=20 lakh (random): stack 22.0 ms, best 15,387,966.** **Teeno chhote n par jawab match.**`,
    `**O(n) kyon:** **har bar ek baar push, ek baar pop.**`,
    `**Area ka type:** **ooncha x chaudai bahut bada: long long (n = 20 lakh, ooncha 10^6 => 2 x 10^12).** **Asli best 15,387,966 (int me aaya, par safe long long).**`,
    `**Maximal Rectangle (0/1 grid me sabse bada sirf-1 wala rectangle):** **har row tak "ooncha" banao: h[j] = row par 1 ho to h[j] + 1, warna 0.** **Har row ko ek histogram maan kar upar ka stack tareeka.** **O(R x C).**`,
    `**Asli maximal rectangle:** **sample 4x5 ({10100},{10111},{11111},{10010}) = 6.** **3000 random chhote grid par chaaron-kone wale brute se 0 mismatch.** **500x500: 2.7 ms; 1000x1000: 12.1 ms; 2000x2000: 43.6 ms (90% ones; best 160/160/162).**`,
    `**Doosre isi dhaanche ke:** **Maximal Square (DP), Trapping Rain Water (stack), Sum of Subarray Minimums, Stock Span, Remove K Digits.**`,
    `**Galtiyan:** (1) **Sentinel 0 na jodna (ant ke bars chhoot jaate).** (2) **Width me stack khali hone ka case (i, nahi i - 1 - ...).** (3) **>= ya > ka galat chunaav (dono sahi jawab, par tie ka dhyan).** (4) **int overflow area.** (5) **Maximal rectangle me row reset (0 par h = 0) bhoolna.** (6) **Value ki jagah index stack me na rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// {2,1,5,6,2,3}=10  {2,4}=4  {1}=1  {2,2,2}=6 ; random 5000: 0 mismatch vs brute
// n       brute pairs      brute ms | stack ms
// 4000       8,002,000       14.5   | 0.043
// 8000      32,004,000       58.7   | 0.093
// 16000    128,008,000      234.0   | 0.180
// n=2e6 random : stack 22.0 ms, best 15,387,966
// maximal rectangle sample = 6 ; random 3000 vs brute 0 mismatch ; 500/1000/2000 square : 2.7 / 12.1 / 43.6 ms

long long best = 0; vector<int> st;
for (int i = 0; i <= n; i++) {
    int cur = (i == n) ? 0 : h[i];                    // sentinel
    while (!st.empty() && h[st.back()] >= cur) {
        int ht = h[st.back()]; st.pop_back();
        int w = st.empty() ? i : i - st.back() - 1;
        best = max(best, (long long)ht * w);
    }
    st.push_back(i);
}
// maximal rectangle: har row par h[j] = (g[r][j]=='1') ? h[j]+1 : 0 ; phir upar wala histogram`, note:NOTE},
  mistakes:[
    `**Ant me sentinel 0 na jodna.** Stack me bache bars ka area nikalna reh jaata; i = n par cur = 0 maanke sab pop karo.`,
    `**Maximal Rectangle me row ke 0 par h[j] ko reset na karna.** h[j] = 0 hona chahiye warna upar ke 1 galat jud jaate.`],
  quiz:[
    {q:`Histogram me stack ka fayda aur complexity?`, a:`**Har bar ke liye baayen-daayen pehla chhota bar ek pass me; O(n).** Asli n=16,000 par 0.180 ms vs brute 234.0 ms.`},
    {q:`Maximal Rectangle histogram se kaise?`, a:`**Har row par ooncha h[j] banao (1 par +1, 0 par reset), phir har row par histogram; O(R x C).** Asli 2000x2000 par 43.6 ms.`}],
  recap:`Histogram problem, soch, brute, stack tareeka, code, sample, jaanch, asli time, O(n), area type, maximal rectangle, asli, aur sawal, galtiyan.`,
  can:[`Largest Rectangle in Histogram monotonic stack se hal kar sakte ho.`, `Maximal Rectangle ko histogram me badal sakte ho.`]},

{ i:7, slug:'practice-valid-parentheses-min-stack-daily-temperatures-sliding-window-maximum-lru-cache', icon:'target', title:'Practice: Valid Parentheses, Min Stack, Daily Temperatures, Sliding Window Maximum, LRU Cache',
  hook:`Paanch mashhoor sawal, **pehchaan, dhaancha, asli jaanch aur mulakat ka jawab.** **Maine paanchon ke dhaanche g++ 13.3 par chalaye:** **parens 5000 random me brute se 0 mismatch, MinStack 3000 random me 0, Daily Temperatures 1 1 4 2 1 1 0 0, Sliding Window Max 3 3 5 5 6 7, LRU 3000 random me naive se 0 mismatch.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Sab apne experiments (brute se milan) par; aap LeetCode par khud submit karo.**`,
    `**Sawal 1 — Valid Parentheses:** **stack: khulne wale push, band par top se match, ant me khali.** **O(n), O(n).** **Asli: ()[]{} haan; (] nahi; ([)] nahi; {[]} haan; 5000 random me "pairs hatao" brute se 0 mismatch.**`,
    `**Sawal 2 — Min Stack:** **push, pop, top, getMin sab O(1).** **Har element ke saath "ab tak ka min" saath me rakho (pair).** **Asli: push -2, 0, -3 -> getMin -3; pop -> top 0, getMin -2.** **3000 random (60 ops) me brute (har baar min_element) se 0 mismatch.**`,
    `**Min Stack ka hisaab (asli):** **size 1,00,000 par naive getMin har baar scan: 20,000 queries = 2,000,000,000 reads; MinStack me 20,000.** **Pair se memory dugni (pair<int,int> = 8 byte vs 4).** **Alternative: alag min-stack jisme sirf naya min.**`,
    `**Sawal 3 — Daily Temperatures:** **monotonic stack (indices).** **O(n).** **Asli: {73,74,75,71,69,72,76,73} -> 1 1 4 2 1 1 0 0; 5000 random (duplicate ke saath, strict <) brute se 0 mismatch; <= se 3,913/5000 galat.**`,
    `**Sawal 4 — Sliding Window Maximum:** **monotonic deque (indices).** **O(n).** **Asli: {1,3,-1,-3,5,3,6,7}, k=3 -> 3 3 5 5 6 7; 3000 random brute se 0 mismatch; n=10 lakh, k=1000: deque 12.5 ms vs multiset 150.8 ms.**`,
    `**Sawal 5 — LRU Cache:** **hash map + doubly linked list.** **O(1) get/put.** **Asli sample (cap 2) ke jawab 1, -1, -1, 3, 4; 3000 random naive se 0 mismatch; cap=4000, 2 lakh requests: 9.4 ms vs naive 518.4 ms.**`,
    `**Ek-ek line me pehchaan:** **brackets/nesting -> stack.** **O(1) min/max with stack -> saath me min.** **agla bada/chhota -> monotonic stack.** **window ka max -> monotonic deque.** **sabse purana nikaalo -> hash + doubly list.**`,
    `**Mulakat ka dhaancha:** (1) **Brute bolo.** (2) **Kaunsa DS kya O(1) banata.** (3) **Invariant (stack me kya hamesha sach).** (4) **Code.** (5) **Dry run chhote input par.** (6) **Edge (khali, duplicate, k = 1, cap = 1).** (7) **Time + space.**`,
    `**Zubani jawab (Sliding Window Max):** **"Brute har window ka max O(nk). Maine deque me indices rakhe, values ghatte kram me. Naya element aaye to peeche se chhote hatata, phir push; aage ka index window se bahar ho to hatata; aage wala hamesha max. Har index ek baar push-pop: O(n). n=10 lakh, k=1000 par 12.5 ms, multiset wala 150.8 ms, jod barabar."**`,
    `**Zubani jawab (LRU):** **"Sirf hash me sabse purana nahi pata, sirf list me dhoondna O(n). Isliye hash (key -> node) + doubly list. get par node aage; put par naya aage aur bhara ho to peeche wala hatao (map se bhi). Sab O(1). Asli me cap=4000 par 9.4 ms vs naive 518 ms."**`,
    `**Practice order:** **Valid Parentheses -> Min Stack -> Daily Temperatures -> Sliding Window Max -> LRU -> (agle) Largest Rectangle, Implement Queue using Stacks.**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya".** (2) **Brackets me ant me khali check.** (3) **Min Stack pop par min na badalna.** (4) **Daily Temps me <= .** (5) **Deque me value, index nahi.** (6) **LRU me eviction par map se na hatana.** (7) **Is page ke numbers ko LeetCode ka accept samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): apne experiments. LeetCode judge nahi chala.
// 1 Valid Parentheses ()[]{}=1 (]=0 ([)]=0 {[]}=1 ; 5000 random vs brute: 0 mismatch
// 2 MinStack push -2,0,-3: getMin=-3 ; pop: top=0 getMin=-2 ; 3000x60 random: 0 mismatch
// 3 Daily Temperatures -> 1 1 4 2 1 1 0 0 ; random 5000: 0 mismatch ("<=" galat 3913/5000)
// 4 Sliding Window Max (k=3) -> 3 3 5 5 6 7 ; random 3000: 0 mismatch ; n=1e6,k=1000 12.5 ms vs multiset 150.8
// 5 LRU cap 2 sample ; random 3000: 0 mismatch ; cap 4000, 2e5 reqs: 9.4 ms vs naive 518.4 ms

struct MinStack {
    vector<pair<int,int>> s;                     // (value, ab tak ka min)
    void push(int x) { int m = s.empty() ? x : min(x, s.back().second); s.push_back({x, m}); }
    void pop() { s.pop_back(); }
    int top() { return s.back().first; }
    int getMin() { return s.back().second; }
};`, note:NOTE},
  mistakes:[
    `**Sirf sample chalakar sawal "solved" maan lena.** Maine har dhaancha brute se milaya (jaise MinStack 3000 random me 0 mismatch); aap bhi chhote random test se apna code jaancho.`,
    `**Is page ke numbers ko LeetCode ka accept samajhna.** Asli judge nahi chala; sirf apne experiments hain, LeetCode par khud submit karo.`],
  quiz:[
    {q:`Min Stack me O(1) getMin kaise?`, a:`**Har element ke saath ab tak ka min (pair) rakho; pop par saath me hat jaata.** Asli naive scan 2 arab reads vs 20,000.`},
    {q:`LRU me hash aur list dono kyon?`, a:`**Hash dhoondna O(1), doubly list kram badalna O(1);** koi ek akela O(1) nahi deta.`}],
  recap:`Sach, Valid Parentheses, Min Stack, Daily Temperatures, Sliding Window Max, LRU, pehchaan, dhaancha, do zubani jawab, practice order, galtiyan.`,
  can:[`Paanchon sawal pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Har dhaanche ka invariant (stack/deque me kya sach rehta) bata sakte ho.`]},
];
