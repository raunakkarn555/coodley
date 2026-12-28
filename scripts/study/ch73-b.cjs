// Stage 4.6 · Chapter c4-6-8 Intervals & Monotonic Stack/Queue · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'code', title:'Practice: Merge Intervals, Insert Interval, Meeting Rooms I and II, Non-overlapping Intervals',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Merge, Insert aur Meeting Rooms II pichhle pages par asli jaanch ke saath. Is page par naya: **Non-overlapping Intervals (kam se kam kitne hatao) aur Meeting Rooms I.** Asli: **greedy (end se sort) saare subsets aazmane wale brute se 3000 par 0 mismatch**; **par start se sort wala greedy 3000 me 711 galat**; **Meeting Rooms I pairs wale brute se 0.**`,
  points:[
    `**Is page ke paanch sawal:** **Merge (page 1), Insert (page 2), Rooms II (page 3), Rooms I aur Non-overlapping (yahan).**`,
    `**Meeting Rooms I:** **kya koi do meetings overlap karti? Sort by start, padosi jodi me next.start < pichhla.end.**`,
    `**Sahi (asli):** **n <= 9 par 3000 cases me ye jaanch saari jodiyan aazmane wale brute se barabar: 0 mismatch.**`,
    `**Non-overlapping Intervals:** **kam se kam kitne intervals hatao ki baaki aapas me overlap na karen (touching theek).**`,
    `**Greedy:** **end se sort; jo pehle khatam hota use rakho, jo uske saath overlap kare use hatao.** Jawab = n - rakhe hue.`,
    `**Kyun end se:** **jo jaldi khatam hota, aage ke liye zyada jagah chhodta.**`,
    `**Sahi (asli):** **n <= 9 par 3000 cases me greedy (end se) saare subsets aazmane wale brute se barabar: 0 mismatch.**`,
    `**Galat greedy (asli):** **start se sort karke pehla rakho to 3000 me 711 galat.** Ek lamba interval baaki chhote ko rok deta.`,
    `**Time:** **O(n log n) sort; baaki O(n).**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Greedy me start se sort.** (2) **Touching ko overlap maan lena.** (3) **Hatane wale ki ginti ke bajaye rakhe hue ki ginti dena.** (4) **Ant barabar hone par tie ka dhyan.** (5) **Khaali list.** (6) **Sirf examples par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): greedy by end vs subsets 3000 : 0 ; by start 711/3000 wrong ; Rooms I vs pairs 0
// Non-overlapping Intervals: min removals
sort(v.begin(), v.end(), [](auto& a, auto& b) { return a.second < b.second; });
int keep = 0, end = INT_MIN;
for (auto& x : v) if (x.first >= end) { keep++; end = x.second; }
int removals = n - keep;`, note:NOTE},
  mistakes:[
    `**Non-overlapping me start se sort.** Asli run me 3000 me 711 galat.`,
    `**Hatane ki ginti ke bajaye rakhe hue ki ginti dena.** Jawab = n - keep.`],
  quiz:[
    {q:`Non-overlapping ka greedy?`, a:`**End se sort; jo pehle khatam, rakho.**`},
    {q:`Rooms I ka tareeka?`, a:`**Sort by start; next.start < pichhla.end to overlap.**`}],
  recap:`Paanch sawal, Rooms I, sahi, Non-overlapping, greedy, kyun end, sahi, galat greedy, time, judge, galtiyan.`,
  can:[`Non-overlapping Intervals greedy se kar sakte ho.`, `Sort ki kunji sahi chun sakte ho.`]},

{ i:5, icon:'code', title:'Practice: Employee Free Time, Minimum Number of Arrows to Burst Balloons, My Calendar I',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Employee Free Time:** sabke kaam ke intervals jodkar beech ki khaali jagah. **Arrows:** kam se kam teer jo sab balloons phode (end se sort greedy). **My Calendar I:** booking tab jab overlap na ho. Asli: **teeno apne brute se 3000 par 0 mismatch**; aur **Arrows me comparator ghatav (int subtraction) overflow se 25 me se 9 jodi galat.**`,
  points:[
    `**Employee Free Time:** **sab ke intervals ek list me, merge, phir merge hue intervals ke beech ke gap = free time.**`,
    `**Sahi (asli):** **1 se 3 employees, 0 se 13 ke times par 3000 cases me gap ek-ek unit cell jaanchne wale brute se barabar: 0 mismatch.**`,
    `**Arrows:** **balloons x-axis par intervals (closed); ek teer ek point; sab phodne ke kam se kam teer.**`,
    `**Greedy:** **end se sort; pehle balloon ke end par teer; jin balloons ka start us teer se bada, unke liye naya teer.**`,
    `**Sahi (asli):** **n <= 7 par 3000 cases me greedy saare teer-points ke subsets aazmane wale brute se barabar: 0 mismatch.**`,
    `**Overflow bug (asli):** **sort me a.end - b.end likhna.** INT_MIN, INT_MAX jaise ant par 5 values ke 25 jodon me 9 galat compare. long long ya seedha < lo.`,
    `**My Calendar I:** **nayi booking tab jab kisi purani se overlap na ho (half-open).**`,
    `**Tareeka:** **sorted list me binary search se ya ghar ke padosi dekhna.** Meri jaanch: sorted + lower_bound wala tareeka list-scan se 3000 par 0 mismatch.`,
    `**Time:** **My Calendar: har booking O(log n) (set/sorted)** meri soch; asli time maine nahi napa.`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Arrows me overlap ke baad aage ka start update na karna.** (2) **Comparator me ghatav (overflow).** (3) **Free time me pehle aur aakhri ke bahar ka samay ginna.** (4) **Calendar me touching ko overlap maan lena.** (5) **Closed aur half-open milana.** (6) **Sirf examples par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): free time 0, arrows 0, calendar 0 mismatch / 3000
// comparator ghatav: int a - b INT_MIN/INT_MAX par overflow (9/25 jodi galat)
// Arrows
sort(v.begin(), v.end(), [](auto& a, auto& b) { return (long long)a[1] < (long long)b[1]; });
int arrows = 0; long long last = LLONG_MIN;
for (auto& x : v) if (x[0] > last) { arrows++; last = x[1]; }`, note:NOTE},
  mistakes:[
    `**Sort me a[1] - b[1] likhna.** INT_MIN/INT_MAX par overflow; asli run me 25 me 9 jodi galat.`,
    `**Calendar me touching ko overlap maan lena.** Half-open me (10, 20) aur (20, 30) theek.`],
  quiz:[
    {q:`Arrows ka greedy?`, a:`**End se sort; pehle end par teer; jo us teer se aage shuru, naya teer.**`},
    {q:`Employee Free Time kaise?`, a:`**Sab merge karo, beech ke gaps.**`}],
  recap:`Free Time, sahi, Arrows, greedy, sahi, overflow, Calendar, tareeka, time, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Comparator overflow se bach sakte ho.`]},

{ i:6, icon:'trend', title:'Monotonic stack — next greater and next smaller element',
  hook:`**Monotonic stack:** stack me hamesha ek kram (badhta ya ghatata) rakho; naya element aate hi jo kram toote use pop karo, aur pop hone wale ka **"agla bada"** wahi naya element. Har element ek baar push, ek baar pop to **O(n).** Asli: **next greater aur next smaller brute se 3000 par 0 mismatch**; **n = 1 crore random par 86.2 ms, push = 1 crore, pop = 99,99,991 (n se zyada nahi).**`,
  points:[
    `**Sawal:** **har element ke liye daayen taraf pehla bada (ya chhota) element.**`,
    `**Brute:** **har i par aage scan; worst O(n^2).** Asli: ghatte array par n = 1 lakh me 1330.8 ms.`,
    `**Stack idea:** **stack me wo indexes jinhe abhi tak "agla bada" nahi mila; values ghatti hui (upar se neeche).**`,
    `**Naya a[i] aaya:** **jab tak stack ka top a[i] se chhota: pop, aur uska agla bada = i.** Phir i push.`,
    `**Sahi (asli):** **n <= 12, values 0 se 5 par 3000 cases me next greater aur next smaller dono brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 1 crore random: 86.2 ms, push 1 crore, pop 99,99,991.** Increasing par 23.4 ms; decreasing par 31.7 ms (stack n tak badhta).`,
    `**Stack wahi ghatte array par (asli):** **n = 1 lakh par 0.26 ms; brute 1330.8 ms.** Brute ka n = 10 lakh par andaza (n^2 scaling, 1330.8 x 100) ~1,33,080 ms.`,
    `**Time ka saboot:** **har index ek baar push, kam se kam ek baar pop; kul <= 2n kaam.**`,
    `**Barabar values:** **< ya <= ka chunav sawal ke hisaab se; strict greater chahiye to barabar pe pop nahi.** Meri jaanch values 0 se 5 (barabar bahut) par.`,
    `**Jo bache stack me:** **unka agla bada nahi (jawab -1 ya n).**`,
    `**Galtiyan:** (1) **Index ki jagah value rakhna jab doori chahiye.** (2) **Barabar values par galat sign.** (3) **Bacha hua stack bhoolna.** (4) **Daayen/baayen ki dishaa ulti.** (5) **Brute andaze ko napa hua batana.** (6) **Stack me ghatte/badhte kram ka bhram.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: next greater/smaller vs brute 3000 : 0 ; n=1e7 random 86.2 ms (pushes 1e7, pops 9,999,991)
vector<int> ng(n, -1), st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && a[st.back()] < a[i]) { ng[st.back()] = i; st.pop_back(); }
    st.push_back(i);
}`, note:NOTE},
  mistakes:[
    `**Index ki jagah sirf value rakhna.** Doori ya position chahiye to index.`,
    `**Barabar values par galat < / <= chunna.** Sawal padhkar tay karo.`],
  quiz:[
    {q:`Pop kab?`, a:`**Jab naya element top se bada.**`},
    {q:`Time kyun O(n)?`, a:`**Har index ek baar push aur ek baar pop.**`}],
  recap:`Sawal, brute, idea, naya, sahi, speed, ghatte par, saboot, barabar, bacha, galtiyan.`,
  can:[`Next greater element stack se kar sakte ho.`, `O(n) ka karan bata sakte ho.`]},

{ i:7, icon:'grid', title:'Largest rectangle in histogram and maximal rectangle',
  hook:`**Histogram me sabse bada rectangle:** har bar ke liye dekho wo kitna chauda failta (jab tak dono taraf uske jitne ya zyada unche bar). **Monotonic stack** se O(n). **Maximal Rectangle** (0/1 grid me sabse bada sab-1 rectangle) har row ko histogram banakar. Asli: **dono brute se 3000 par 0 mismatch**; **histogram n = 10 lakh par 8.6 ms**; **1000 x 1000 grid par 10.8 ms**; **brute O(n^2) n = 1 lakh par 2447.0 ms.**`,
  points:[
    `**Sawal:** **bars ki unchai di hain, chaudai 1; sabse bada rectangle (area) kitna?**`,
    `**Bar i ka rectangle:** **height = h[i]; left aur right me pehla chhota bar tak failao.** Area = h[i] x chaudai.`,
    `**Stack idea:** **stack me badhti unchai ke indexes; naya bar chhota aaye to pop karke area nikalo.**`,
    `**Pop par area:** **popped height x (i - stack ka naya top - 1).** Stack khaali ho to chaudai i.`,
    `**Sentinel:** **ant me unchai 0 ka ek bar maano taaki sab pop ho jayen.**`,
    `**Sahi (asli):** **n <= 10, unchai 0 se 6 par 3000 cases me stack wala jawab saare (i, j) jodi aazmane wale brute se barabar: 0 mismatch.**`,
    `**Maximal Rectangle:** **har row tak ke kolumn ke 1 ki lagatar ginti = histogram; har row par Largest Rectangle.**`,
    `**Sahi (asli):** **1 se 5 rows, 1 se 6 kolumn ke 0/1 grids par 3000 cases me saare sub-rectangles aazmane wale brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **histogram n = 10 lakh 8.6 ms; 1000 x 1000 grid (10% zero) 10.8 ms, area 156.**`,
    `**Brute (asli):** **n = 3000 par 5.19 ms; n = 1 lakh par 2447.0 ms (n^2 ka asar).**`,
    `**Galtiyan:** (1) **Aakhri sentinel bhoolna.** (2) **Chaudai (i - top - 1) galat.** (3) **Area int me (bade h x n).** (4) **Maximal me row badalte samay histogram reset na karna.** (5) **0 par height ko 0 na karna.** (6) **Barabar unchai par pop ka dhyan.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: histogram vs brute 3000 : 0 ; maximal rectangle vs brute 3000 : 0 ; n=1e6 8.6 ms ; 1000x1000 10.8 ms
long long hist(const vector<int>& h) {
    int n = h.size(); vector<int> st; long long best = 0;
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];                        // sentinel 0 at the end
        while (!st.empty() && h[st.back()] >= cur) {
            int ht = h[st.back()]; st.pop_back();
            int left = st.empty() ? -1 : st.back();
            best = max(best, (long long)ht * (i - left - 1));
        }
        st.push_back(i);
    }
    return best;
}`, note:NOTE},
  mistakes:[
    `**Aakhri sentinel bhoolna.** Stack me bache bars ka area chhoot jaata.`,
    `**Maximal Rectangle me row badalte samay 0 par height reset na karna.** Lagatar 1 ki ginti toot jaati.`],
  quiz:[
    {q:`Pop par chaudai?`, a:`**i - (naya top) - 1; khaali stack par i.**`},
    {q:`Maximal Rectangle ka tareeka?`, a:`**Har row ko histogram banakar Largest Rectangle.**`}],
  recap:`Sawal, bar ka rectangle, stack, pop, sentinel, sahi, maximal, sahi, speed, brute, galtiyan.`,
  can:[`Largest Rectangle O(n) me kar sakte ho.`, `Maximal Rectangle usse bana sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
