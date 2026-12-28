// Stage 4.6 · Chapter c4-6-8 Intervals & Monotonic Stack/Queue · topics 8-11
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'code', title:'Practice: Daily Temperatures, Next Greater Element II, Stock Span, Largest Rectangle in Histogram',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Char sawal, sab monotonic stack se. **Daily Temperatures:** kitne din baad garmi badhi. **Next Greater Element II:** circular array. **Stock Span:** pichhle kitne din tak kam ya barabar keemat. **Largest Rectangle:** pichhle page par. Asli: **Daily Temperatures, NGE II aur Stock Span apne brute se 3000 par 0 mismatch.**`,
  points:[
    `**Daily Temperatures:** **har din ke liye agle garam din tak kitne din; na mile to 0.**`,
    `**Idea:** **next greater element, par jawab value nahi, index ka antar (i - popped index).**`,
    `**Sahi (asli):** **n <= 12, tapman 30 se 40 par 3000 cases me stack wala jawab brute se barabar: 0 mismatch.**`,
    `**Next Greater Element II:** **array circular hai; har element ke liye aage ghumkar pehla bada.**`,
    `**Trick:** **array par do round (2n tak) chalo, index i % n; push sirf pehle round me.**`,
    `**Sahi (asli):** **3000 cases me do-round stack brute (har element par n kadam ghumna) se barabar: 0 mismatch.**`,
    `**Stock Span:** **aaj ki keemat se pichhle kitne lagatar din (aaj samet) kam ya barabar.**`,
    `**Idea:** **stack se pichhle bade (strictly bada) element tak ki doori; barabar par pop.**`,
    `**Sahi (asli):** **3000 cases me span brute se barabar: 0 mismatch.**`,
    `**Largest Rectangle in Histogram:** **pichhle page par: 3000 par 0 mismatch, n = 10 lakh par 8.6 ms.**`,
    `**Galtiyan:** (1) **Daily Temperatures me value ki jagah index ka antar na lena.** (2) **NGE II me do round par push bhi dobara karna.** (3) **Stock Span me barabar par pop na karna.** (4) **Aakhri bache indexes ka jawab 0/-1 na rakhna.** (5) **Judge ka dava.** (6) **Sirf examples par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): Daily Temperatures 0, NGE II 0, Stock Span 0 mismatch / 3000
// Daily Temperatures
vector<int> ans(n, 0); vector<int> st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && t[st.back()] < t[i]) { ans[st.back()] = i - st.back(); st.pop_back(); }
    st.push_back(i);
}
// Next Greater Element II: for (i = 0; i < 2 * n; i++) { x = a[i % n]; ... if (i < n) push(i); }`, note:NOTE},
  mistakes:[
    `**NGE II me do round par push bhi karna.** Sirf pehle round me push.`,
    `**Stock Span me barabar par pop na karna.** Barabar bhi shamil hote, to pop karo.`],
  quiz:[
    {q:`Daily Temperatures ka jawab?`, a:`**i - popped index.**`},
    {q:`Circular array ka trick?`, a:`**2n tak chalo, i % n.**`}],
  recap:`Daily Temperatures, idea, sahi, NGE II, trick, sahi, Span, idea, sahi, Largest, galtiyan.`,
  can:[`Char stack sawal kar sakte ho.`, `Circular ka trick jante ho.`]},

{ i:9, icon:'sliders', title:'Monotonic deque — sliding window maximum',
  hook:`**Sliding Window Maximum:** har window (lambai k) ka max. **Monotonic deque:** deque me indexes ghatti values ke kram me; peeche se chhote pop, aage se window ke bahar wale pop; **aage ka element hi max.** O(n). Asli: **deque brute se 3000 par 0 mismatch**; **n = 10 lakh par deque ~9 ms chahe k = 10, 1000 ya 1 lakh; multiset 63.8, 102.8, 443.2 ms**; **naive n = 2 lakh, k = 20,000 par 7808.7 ms.**`,
  points:[
    `**Sawal:** **array a, window k; har window ka max.**`,
    `**Naive:** **har window me k elements ka max; O(n x k).** Asli: n = 2 lakh, k = 20,000 par 7808.7 ms.`,
    `**Multiset tareeka:** **window ke elements set me; max = aakhri.** O(n log k).`,
    `**Deque idea:** **deque me indexes jinki values aage se peeche ghatti; aage ka index = window ka max.**`,
    `**Naya a[i]:** **peeche se jo a[i] se chhote ya barabar, pop; phir i peeche daalo; aage ka index i - k par ya usse bahar ho to pop.**`,
    `**Jawab:** **i >= k - 1 par a[deque aage ka index].**`,
    `**Sahi (asli):** **n <= 15 par 3000 cases me deque brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 10 lakh: k = 10 deque 9.5 ms vs multiset 63.8 ms; k = 1000 deque 8.9 vs 102.8; k = 1 lakh deque 8.7 vs 443.2 ms.** Dono ka jod barabar.`,
    `**Seekh:** **deque ka time k par nirbhar nahi (8.7 se 9.5 ms); multiset k badhne par dheema.**`,
    `**Time:** **O(n), har index ek baar daalo, ek baar nikalo.**`,
    `**Galtiyan:** (1) **Value ki jagah index na rakhna (window ke bahar pehchan nahi hoti).** (2) **Barabar value par pop na karna (ya karna, dono chalte, par kaam saaf rakho).** (3) **Window ke bahar wale ko aage se na hatana.** (4) **Pehli k - 1 positions par jawab likhna.** (5) **Multiset me erase(value) (saare barabar hat jate).** (6) **Naive ko bade input par chalana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: deque vs brute 3000 : 0 ; n=1e6: k=10 9.5 ms (multiset 63.8), k=1e5 8.7 ms (multiset 443.2) ; naive n=2e5 k=2e4 7808.7 ms
deque<int> d; vector<int> res;
for (int i = 0; i < n; i++) {
    while (!d.empty() && a[d.back()] <= a[i]) d.pop_back();
    d.push_back(i);
    if (d.front() <= i - k) d.pop_front();
    if (i >= k - 1) res.push_back(a[d.front()]);
}`, note:NOTE},
  mistakes:[
    `**Deque me value rakhna, index nahi.** Window ke bahar kaun gaya, pata nahi chalta.`,
    `**Multiset se erase(value) karna.** Saare barabar elements hat jaate; find se ek erase karo.`],
  quiz:[
    {q:`Deque me kya rakhte?`, a:`**Indexes, values ghatti hui.**`},
    {q:`Deque ka time?`, a:`**O(n), k par nirbhar nahi.**`}],
  recap:`Sawal, naive, multiset, idea, naya, jawab, sahi, speed, seekh, time, galtiyan.`,
  can:[`Sliding Window Maximum deque se kar sakte ho.`, `Multiset se tulna kar sakte ho.`]},

{ i:10, icon:'calc', title:'Contribution technique — sum of subarray minimums',
  hook:`**Contribution technique:** har element ka yoga me kitna hissa, wo nikalo; **kitne subarrays me ye element minimum hai.** Sum of Subarray Minimums me element i minimum hai (left me L[i] choices) x (right me R[i] choices) subarrays me. Asli: **sahi tie-niyam (ek taraf strict, dusri non-strict) brute se 3000 par 0 mismatch**; **dono taraf same strictness 3000 me 2251 galat**; **n = 10 lakh mod 1e9+7 par 27.5 ms.**`,
  points:[
    `**Idea:** **kul yoga = sum over i of a[i] x (wo subarrays jahan a[i] minimum).**`,
    `**Ginti:** **L[i] = baayen kitne choices (i tak), R[i] = daayen kitne.** Subarrays = L[i] x R[i].`,
    `**L aur R kaise:** **monotonic stack se: baayen pehla chhota, daayen pehla chhota (ya barabar).**`,
    `**Tie ka niyam:** **barabar values me ek ko hi "minimum" maano: baayen strict chhota, daayen chhota-ya-barabar (ya ulta).**`,
    `**Sahi (asli):** **n <= 12, values 1 se 5 par 3000 cases me contribution wala yoga brute se barabar: 0 mismatch.**`,
    `**Galat tie (asli):** **dono taraf same strictness lagane par 3000 me 2251 galat (barabar values par double ginti).**`,
    `**Speed (asli):** **n = 10 lakh, mod 1e9+7: 27.5 ms (jawab is seed par 378405127).**`,
    `**Overflow:** **bina mod ka yoga n = 10 lakh, values <= 30000 par 777,378,410,566, long long me aata; int me nahi.**`,
    `**Brute (asli):** **n = 3000 par 4.72 ms.** Bade n par O(n^2).`,
    `**Wahi idea aage:** **sum of subarray maximums, ranges: har baar contribution + monotonic stack.** Ye meri soch.`,
    `**Galtiyan:** (1) **Dono taraf same strictness.** (2) **Mod ko guna ke beech me na lagana.** (3) **L aur R ki ginti me off-by-one.** (4) **Int overflow.** (5) **Contribution aur seedhe subarray ko mila dena.** (6) **Bacha hua stack bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: contribution vs brute 3000 : 0 ; both-sides-same-strictness 2251/3000 wrong ; n=1e6 mod 1e9+7: 27.5 ms
// left strict (>), right non-strict (>=)
for (int i = 0; i < n; i++) {
    while (!st.empty() && a[st.back()] > a[i]) st.pop_back();
    L[i] = st.empty() ? i + 1 : i - st.back(); st.push_back(i);
}
st.clear();
for (int i = n - 1; i >= 0; i--) {
    while (!st.empty() && a[st.back()] >= a[i]) st.pop_back();
    R[i] = st.empty() ? n - i : st.back() - i; st.push_back(i);
}
long long s = 0; for (int i = 0; i < n; i++) s = (s + (long long)a[i] * L[i] % MOD * R[i]) % MOD;`, note:NOTE},
  mistakes:[
    `**Dono taraf same strictness.** Barabar values par double ginti; asli run me 3000 me 2251 galat.`,
    `**Mod guna ke beech me na lagana.** a x L x R long long me bhi bada ho sakta.`],
  quiz:[
    {q:`Contribution ka idea?`, a:`**Har element kitne subarrays me minimum hai, wahi ginti.**`},
    {q:`Tie me kya?`, a:`**Ek taraf strict, dusri non-strict.**`}],
  recap:`Idea, ginti, L aur R, tie, sahi, galat tie, speed, overflow, brute, aage, galtiyan.`,
  can:[`Sum of Subarray Minimums kar sakte ho.`, `Tie ka niyam samjha sakte ho.`]},

{ i:11, icon:'code', title:'Practice: Sliding Window Maximum, Sum of Subarray Minimums, Trapping Rain Water, Remove K Digits',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Pichhle pages par Sliding Window Maximum aur Sum of Subarray Minimums asli jaanch ke saath. Is page par naya: **Trapping Rain Water (do pointer aur stack)** aur **Remove K Digits (monotonic stack).** Asli: **Trapping Rain Water dono tareeke brute se 3000 par 0 mismatch**; **Remove K Digits saare removal-subsets aazmane wale brute se 0**; **par pop me > ki jagah >= likha to 3000 me 258 galat.**`,
  points:[
    `**Is page ke chaar sawal:** **Sliding Window Max (page 9), Sum of Subarray Minimums (page 10), Trapping Rain Water, Remove K Digits (yahan).**`,
    `**Trapping Rain Water:** **bars ki unchai; baarish ke baad kitna paani rukta?**`,
    `**Har bar par paani:** **min(baayen ka max, daayen ka max) - uski apni unchai.**`,
    `**Do pointer tareeka:** **chhote taraf wale ko aage badhao, uska ab tak ka max ghata-badha; paani jodo.** O(n), extra memory O(1).`,
    `**Sahi (asli):** **n <= 12, unchai 0 se 6 par 3000 cases me do pointer aur stack dono har-bar-par-max wale brute se barabar: 0 mismatch.**`,
    `**Remove K Digits:** **number string se k digits hatao ki baaki sabse chhota number ho.**`,
    `**Stack idea:** **left se: top naye digit se bada ho to pop (k > 0 tak); phir push. Bache k par aakhri se hatao; leading zeros hatao.**`,
    `**Sahi (asli):** **len <= 8, digits 0 se 4 par 3000 cases me stack saare removal-subsets aazmane wale brute se barabar: 0 mismatch.**`,
    `**Meri galti (asli):** **pop me > ki jagah >= lagane par 3000 me 258 galat.** Barabar digit hatane se k bekaar jaata.`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Remove K Digits me bacha k na hatana.** (2) **Leading zeros na hatana.** (3) **Khaali natije par "0" na dena.** (4) **Trapping me paani negative.** (5) **Do pointer me galat taraf badhana.** (6) **Pop me >= .**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): Trapping Rain Water (two-pointer & stack) 0, Remove K Digits 0 mismatch / 3000 ; (>= pop) 258/3000 wrong
// Trapping Rain Water (two pointers)
int l = 0, r = n - 1, lm = 0, rm = 0; long long water = 0;
while (l < r) {
    if (h[l] < h[r]) { lm = max(lm, h[l]); water += lm - h[l]; l++; }
    else             { rm = max(rm, h[r]); water += rm - h[r]; r--; }
}
// Remove K Digits: while (k && !st.empty() && st.back() > c) { st.pop_back(); k--; }`, note:NOTE},
  mistakes:[
    `**Remove K Digits me pop me >= lagana.** Asli run me 3000 me 258 galat.`,
    `**Bacha hua k aur leading zeros na hatana.** Natija bada ya galat.`],
  quiz:[
    {q:`Trapping Rain Water ka formula?`, a:`**min(baayen max, daayen max) - apni unchai.**`},
    {q:`Remove K Digits me pop kab?`, a:`**Top naye digit se bada ho aur k > 0.**`}],
  recap:`Chaar sawal, Trapping, har bar, do pointer, sahi, Remove K, stack, sahi, galti, judge, galtiyan.`,
  can:[`Trapping Rain Water do tareeke se kar sakte ho.`, `Remove K Digits stack se kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
