// Stage 4.4 · Chapter c4-4-6 Greedy Algorithms · topics 4-7
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'fuel', title:'Gas station — total gas >= total cost means solution exists, find start',
  hook:`Gas Station: **gol raste par n pump; pump i par gas[i] milti, agle pump tak cost[i] lagta; kahan se shuru karke poora chakkar lag sakta.** Greedy: **agar kul gas >= kul cost to hal maujood; tank negative hote hi shuruaat agle pump se maano.** Asli me **ek-pass greedy har shuruaat try karne wale brute se 3000 par 0 mismatch (1555 me hal mila)**; **n = 1 crore par 11.6 ms**, jabki **brute (har shuruaat) n = 20,000 par bhi 272.8 ms.**`,
  points:[
    `**Pehla niyam:** **sum(gas) >= sum(cost) ho to chakkar lagane ka koi na koi shuru-bindu zaroor hai; kam ho to koi nahi.**`,
    `**Doosra niyam:** **shuru i se chalte hue tank pehli baar negative j par ho jaaye to i se j tak ka koi bhi pump shuruaat nahi ho sakta.** **Isliye shuruaat j + 1.**`,
    `**Algorithm:** **tot, tank = 0, start = 0.** **Har i par diff = gas[i] - cost[i]; tot += diff; tank += diff; tank < 0 to start = i + 1 aur tank = 0.** **Aakhir me tot < 0 to -1 warna start.**`,
    `**Asli sahi hai:** **3000 random cases (n <= 10, gas/cost 0-9) par ek-pass ka haan/na har shuruaat try karne wale brute se barabar; 1555 me hal mila; jahan start alag aaya wo bhi jaanch me valid: 0 mismatch.**`,
    `**Asli time (ek-pass):** **n = 1 crore random: 11.6 ms.**`,
    `**Asli time (brute):** **har shuruaat try, n = 20,000 (aakhri pump par ghata): 272.8 ms; ek-pass wahi sawal ~0.004 ms.** **Brute O(n^2).**`,
    `**Kyon sahi (saboot ka idea):** **agar kul >= 0 aur hamara start s aakhri "reset" ke baad ka to s se aage ka sum kabhi negative nahi hota, aur peeche ka hissa kul >= 0 se bharpai karta.**`,
    `**Unique answer:** **LeetCode me unique guarantee hoti; general me kai shuruaat ho sakti (hamara code ek valid deta).**`,
    `**Time/space:** **O(n) time, O(1) space.**`,
    `**Long long:** **bade n aur bade values par sum ke liye long long.**`,
    `**Galtiyan:** (1) **Kul jod jaanchna bhoolna.** (2) **Tank negative hone par start reset na karna.** (3) **start = i (i + 1 ki jagah).** (4) **Har shuruaat try (asli 272.8 ms n = 20,000 par).** (5) **int overflow.** (6) **Gol raste ko modulo se na dekhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// one-pass vs try-every-start 3000 : mismatch 0 (solvable 1555)
// n=1e7 one-pass 11.6 ms ; brute n=2e4 (total<0) 272.8 ms vs one-pass ~0.004 ms

int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    long long tot = 0, tank = 0; int start = 0;
    for (int i = 0; i < (int)gas.size(); i++) {
        int d = gas[i] - cost[i];
        tot += d; tank += d;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return tot < 0 ? -1 : start;
}`, note:NOTE},
  mistakes:[
    `**Kul gas aur kul cost ka jod na jaanchna.** Tab hal na hone par bhi koi start de dete; asli ek-pass me tot < 0 par -1.`,
    `**Har shuruaat try karna.** Asli n = 20,000 par 272.8 ms, ek-pass lagbhag 0.004 ms.`],
  quiz:[
    {q:`Hal kab maujood?`, a:`**Kul gas >= kul cost.**`},
    {q:`Tank negative ho to?`, a:`**Shuruaat agle pump (i + 1) par, tank 0.**`}],
  recap:`Pehla niyam, doosra niyam, algorithm, sahi (asli), asli time, brute (asli), saboot, unique, time/space, long long, galtiyan.`,
  can:[`Gas Station ek pass me likh sakte ho.`, `Start reset ka kaaran samjha sakte ho.`]},

{ i:5, icon:'candy', title:'Candy distribution — two passes: left-right, right-left',
  hook:`Candy: **bacche line me, har ke rating; har bache ko kam se kam 1 candy, aur jiski rating padosi se zyada use us padosi se zyada candy; kul kam se kam candy kitni.** Greedy: **do pass.** **Left se right: agar rating pichhle se zyada to pichhle + 1.** **Right se left: agar agle se zyada to max(abhi, agle + 1).** Asli me **do-pass brute (saare assignments) se 3000 par 0 mismatch**; **sirf ek pass ke baad 1440 cases me koi niyam toot raha tha**; aur **n = 1 crore par 113.8 ms.**`,
  points:[
    `**Niyam:** **har bache ko >= 1 candy; rating(i) > rating(padosi) to candy(i) > candy(padosi) (dono taraf ke padosi se).**`,
    `**Left pass:** **sabko 1 se shuru; i = 1 se n-1: agar r[i] > r[i-1] to c[i] = c[i-1] + 1.** **Isse sirf baayen padosi ka niyam sahi hota.**`,
    `**Right pass:** **i = n-2 se 0: agar r[i] > r[i+1] to c[i] = max(c[i], c[i+1] + 1).** **max isliye ki left wala niyam bhi bana rahe.**`,
    `**Asli sahi hai:** **3000 random cases (n <= 6, rating 1-4) par kul candy saare assignments (har bache 1..n) wale brute ke minimum se barabar: 0 mismatch.**`,
    `**Ek pass kaafi nahi (asli):** **sirf left pass ke baad 3000 me se 1440 cases me koi niyam toota (padosi se zyada rating par candy zyada nahi).**`,
    `**Asli time:** **n = 1 crore random ratings (0-999): 113.8 ms, kul candy 2,04,72,624.**`,
    `**Barabar rating:** **barabar rating par candy zyada hone ki shart nahi; ek bacha 1 le sakta jabki padosi bhi 1.**`,
    `**Time/space:** **O(n) time, O(n) candy array.** **O(1) space wala tareeka bhi hai (slope ginkar), yahan nahi chalaya.**`,
    `**Kyon do pass:** **har bache ki zaroorat baayen aur daayen dono padosi se; ek pass ek hi taraf dekhta.**`,
    `**max zaroori:** **right pass me c[i] = c[i+1] + 1 se overwrite karne par left ki zaroorat tut sakti.**`,
    `**Galtiyan:** (1) **Sirf ek pass (asli 1440/3000 galat).** (2) **Right pass me max na lena.** (3) **Barabar rating par candy badhana.** (4) **Candy 0 se shuru karna.** (5) **Kul candy ke liye int overflow bade n par.** (6) **Right pass galat disha me.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// two-pass vs brute (all assignments) 3000 : mismatch 0 ; left pass only breaks a rule in 1440 of 3000
// n=1e7: 113.8 ms, total candies 20,472,624

int candy(vector<int>& r) {
    int n = r.size(); vector<int> c(n, 1);
    for (int i = 1; i < n; i++) if (r[i] > r[i-1]) c[i] = c[i-1] + 1;
    for (int i = n - 2; i >= 0; i--) if (r[i] > r[i+1]) c[i] = max(c[i], c[i+1] + 1);
    long long t = 0; for (int x : c) t += x;
    return t;
}`, note:NOTE},
  mistakes:[
    `**Sirf ek pass lagana.** Asli me left pass ke baad 3000 me 1440 cases me daayen padosi ka niyam toot raha tha.`,
    `**Right pass me max na lena.** Seedha c[i+1] + 1 likhne par left pass ka kiya hua bada candy ghat sakta.`],
  quiz:[
    {q:`Do pass kyon?`, a:`**Baayen aur daayen dono padosi ka niyam chahiye; ek pass ek taraf dekhta.**`},
    {q:`Right pass me max kyon?`, a:`**Left wala niyam bana rahe.**`}],
  recap:`Niyam, left pass, right pass, sahi (asli), ek pass kaafi nahi (asli), asli time, barabar rating, time/space, kyon do pass, max, galtiyan.`,
  can:[`Candy do pass me likh sakte ho.`, `Max ka kaaran bata sakte ho.`]},

{ i:6, icon:'file-archive', title:'Huffman coding — frequency-based optimal prefix codes',
  hook:`Huffman coding = **jo akshar zyada aata use chhota code, jo kam aata use bada code; koi bhi code doosre ka shuruaati hissa (prefix) na ho.** Greedy: **min-heap se sabse kam frequency wale do nikalo, jodkar ek naya node, bar-bar.** Asli me **Huffman ka kharch saare merge-orders ke brute se 3000 par 0 mismatch; koi prefix-violation 0; avg length hamesha [H, H+1) me**; **26 akshar wale 10 lakh akshar ke text par fixed 5 bit = 50,00,000 bit, Huffman 30,55,111 bit (3.06 bit/char)**; aur **10 lakh weights par 267.0 ms.**`,
  points:[
    `**Prefix code:** **kisi akshar ka code kisi doosre ke code ka shuruaati hissa nahi, isliye bit-stream bina rukawat ke decode ho jaati.**`,
    `**Huffman ka idea:** **heap me saari frequencies; do sabse chhoti nikalo, jodkar wapas; har jod par kul kharch me inka jod add.** **Aakhir me ek root.**`,
    `**Code banana:** **root se chalo, left = 0, right = 1; patte par raasta us akshar ka code.**`,
    `**Asli sahi (optimal):** **3000 random cases (n 2-7, weights 1-30) par Huffman ka kul kharch saare merge-orders (koi bhi do ko jodna) wale brute ke minimum se barabar: 0 mismatch.**`,
    `**Asli sahi (prefix-free):** **banaye hue codes me koi code doosre ka prefix nahi: 0 violations (3000 me).**`,
    `**Asli sahi (seema):** **average code length L hamesha entropy H aur H + 1 ke beech: L >= H aur L < H + 1, 3000 me 0 bahar.**`,
    `**Asli bachat:** **26 alag akshar, 10 lakh akshar ka skewed text: fixed-length 5 bit = 50,00,000 bit; Huffman 30,55,111 bit (3.06 bit/akshar).** **Ye mere banaye text par hai, asli files par bachat alag hogi.**`,
    `**Asli time:** **10 lakh weights (1-1000) par heap Huffman kul-kharch 267.0 ms.**`,
    `**Time:** **O(n log n).**`,
    `**Tie-break:** **barabar frequency par alag tree ban sakte, par kul kharch wahi.**`,
    `**Galtiyan:** (1) **Max-heap lena.** (2) **Prefix property ko na samajhna.** (3) **Ek hi akshar wale input (single node) ka code khali string.** (4) **Frequency 0 wale ko heap me daalna.** (5) **Decode ke liye tree/table na bhejna.** (6) **Sochna ki Huffman hamesha 50% bachaye (data par depend).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// huffman cost vs brute (all merge orders) 3000 : mismatch 0 ; prefix violations 0 ; avg length in [H, H+1) in all
// skewed text 1e6 chars, 26 symbols: fixed 5 bits = 5,000,000 | huffman 3,055,111 bits (3.06 bits/char)

long long huffmanCost(vector<long long> w) {
    priority_queue<long long, vector<long long>, greater<>> q(w.begin(), w.end());
    long long cost = 0;
    while (q.size() > 1) {
        long long a = q.top(); q.pop();
        long long b = q.top(); q.pop();
        cost += a + b; q.push(a + b);       // do sabse chhote jodo
    }
    return cost;
}`, note:NOTE},
  mistakes:[
    `**Max-heap se do sabse bade jodna.** Huffman me do sabse chhoti frequencies jodte hain.`,
    `**Ek hi akshar wale input ka khayal na rakhna.** Tab tree me ek hi node, code khali string; alag handle (jaise 1 bit).`],
  quiz:[
    {q:`Huffman me kise jodte?`, a:`**Do sabse chhoti frequencies (min-heap).**`},
    {q:`Prefix code ka fayda?`, a:`**Bit-stream bina rukawat ke ek hi tarah decode hoti.**`}],
  recap:`Prefix code, idea, code banana, optimal (asli), prefix-free (asli), seema (asli), bachat (asli), asli time, time, tie-break, galtiyan.`,
  can:[`Huffman tree heap se bana sakte ho.`, `Prefix code ka arth bata sakte ho.`]},

{ i:7, icon:'code', title:'Practice: Jump Game, Gas Station, Candy, Non-overlapping Intervals, Minimum Number of Arrows',
  hook:`Ye page **practice** ka reading-page hai. **LeetCode ka asli judge yahan NAHI chalaya;** apne tareeke se brute se milakar jaanch ki. Asli me **Non-overlapping Intervals (min hatao) saare subsets brute se 3000 par 0 mismatch**; **Minimum Arrows brute (hitting set) se 0 mismatch (jahan candidate points <= 16 the)**; aur **touching intervals par arrows ka niyam aur non-overlapping ka niyam 3000 me 1117 baar alag nateeja dete.** Jump Game, Gas Station, Candy pichhle pages ke asli nateeje.`,
  points:[
    `**Jump Game:** **far tak pahunch; i > far to false.** **Asli: DP se 3000 par 0 mismatch (I aur II dono).**`,
    `**Gas Station:** **kul jod + tank reset.** **Asli: har shuruaat brute se 3000 par 0 mismatch.**`,
    `**Candy:** **do pass.** **Asli: saare assignments brute se 3000 par 0 mismatch.**`,
    `**Non-overlapping Intervals:** **kam se kam kitne hatao.** **= n - (zyada se zyada non-overlapping ki ginti), yaani activity selection (end se sort).**`,
    `**Asli sahi (Non-overlapping):** **3000 random cases (n <= 9) par jawab saare subsets brute se 0 mismatch.**`,
    `**Minimum Arrows:** **balloons (intervals) ko kam se kam teeron se foro; ek teer ek point par, us point wale sab foote.** **End se sort; teer pichhle end par; agla start > teer to naya teer.**`,
    `**Asli sahi (Arrows):** **3000 random cases par brute hitting set (candidate points = saare endpoints, subsets jahan <= 16 points) se 0 mismatch.**`,
    `**Touching ka fark (asli):** **Non-overlapping me [1,2] aur [2,3] overlap nahi (s >= last allow); Arrows me ek hi point 2 dono ko fodta (touching = overlap, s > teer).** **Dono rule lagakar 3000 me 1117 baar ginti alag.** **Sawal ka rule dhyan se.**`,
    `**Pehchan:** **"sort + ek pass + ek variable (last/far/end)" = greedy interval pattern.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept hone ka daawa nahi.**`,
    `**Overflow:** **intervals me bade/negative values par x - y se compare mat karo; seedha < ya >.**`,
    `**Galtiyan:** (1) **Touching ka galat niyam (asli 1117/3000 me alag).** (2) **Start se sort karke min arrows nikalna.** (3) **Jump II me aakhri index par jump ginna.** (4) **Gas me total jaanch bhoolna.** (5) **Candy me ek pass.** (6) **Sirf example pass dekhkar sahi maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya)
// non-overlapping intervals vs brute subsets 3000 : 0 ; min arrows vs brute hitting set 3000 : 0
// touching rule: arrows (s > arrow) vs non-overlap (s >= last) give different counts in 1117 of 3000

int minArrows(vector<pair<int,int>> a) {
    sort(a.begin(), a.end(), [](auto& x, auto& y) { return x.second < y.second; });
    int cnt = 0; long long arrow = LLONG_MIN; bool has = false;
    for (auto& [s, e] : a) if (!has || s > arrow) { cnt++; arrow = e; has = true; }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Touching intervals ka niyam galat chunna.** Asli me arrows (touching = overlap) aur non-overlapping (touching theek) ki ginti 3000 me 1117 baar alag aayi.`,
    `**Sirf LeetCode example pass hone par solution sahi maan lena.** Yahan apne random tests brute se milaye, par asli judge nahi chala.`],
  quiz:[
    {q:`Non-overlapping Intervals kis sawal se judta?`, a:`**Activity selection: n - max non-overlapping ki ginti.**`},
    {q:`Arrows me sort kis se?`, a:`**End se; teer pichhle end par, agla start > teer to naya.**`}],
  recap:`Jump Game, Gas Station, Candy, Non-overlapping, sahi (asli), Arrows, sahi (asli), touching fark (asli), pehchan, judge, overflow, galtiyan.`,
  can:[`In paanchon greedy sawalon ka pattern pehchan sakte ho.`, `Touching ka niyam sawal se padh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
