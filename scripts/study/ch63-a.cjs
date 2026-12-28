// Stage 4.4 · Chapter c4-4-6 Greedy Algorithms · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'zap', title:'Greedy property — locally optimal choice leads to globally optimal solution',
  hook:`Greedy = **har kadam par abhi ka sabse achha dikhne wala choice lo, peeche mudkar mat dekho.** Ye tabhi sahi jab **greedy-choice property** (local best se global best banta) aur **optimal substructure** dono ho. Asli me **US coins {1,5,10,25} par greedy DP se 0 galat (amount 0 se 3000)**, par **coins {1,3,4} par amount 1 se 100 me 24 baar galat**; aur **activity selection me "end time se sort" brute se 3000 par 0 mismatch, "start se sort" 559 baar aur "sabse chhota pehle" 1930 baar galat.**`,
  points:[
    `**Greedy ka matlab:** **har step par aise choice jo us waqt sabse achha, aur wo choice kabhi wapas nahi badalna.** **Jaise ATM sabse bada note pehle deta.**`,
    `**Do shart:** **(1) greedy-choice property: local best choice ke saath ek global optimal solution maujood. (2) optimal substructure: choice ke baad bacha sawal bhi wahi type ka.**`,
    `**Greedy vs DP:** **DP saare choices dekhta (aur yaad rakhta); greedy ek choice par pakka. Isliye greedy tez par sirf tab sahi jab saboot ho.**`,
    `**Asli (sahi case):** **coins {1,5,10,25}, amount 0 se 3000: greedy aur DP ka jawab har jagah barabar, 0 galat.**`,
    `**Asli (galat case):** **coins {1,3,4}, amount 1 se 100: 24 amounts par greedy DP se alag.** **Udaharan 6: greedy 4+1+1 = 3 coin, DP 3+3 = 2.**`,
    `**Seekh:** **same sawal, alag input (coin set) par greedy sahi ya galat. Isliye "mujhe laga sahi" kaafi nahi.**`,
    `**Asli (activity selection):** **3000 random cases par "end time se sort" brute (saare subsets) se 0 mismatch; "start time se sort" 559 baar galat; "sabse chhoti duration pehle" 1930 baar galat.**`,
    `**Saboot ka tareeka (exchange argument):** **maan lo koi optimal solution greedy se alag; uska pehla alag choice greedy wale se badlo, solution kharab nahi hota.**`,
    `**Galat greedy ke sanket:** **ek counter-example mil jaaye to khatam; chhote random tests brute se chalao.**`,
    `**Pehchan:** **sort karke ek pass, ya heap se bar-bar sabse achha nikalna: aksar greedy.**`,
    `**Kab greedy chhodo:** **jab choices ek-doosre par asar daalein (coin {1,3,4}); tab DP.**`,
    `**Galtiyan:** (1) **Bina saboot/test ke greedy maan lena.** (2) **Sort ki chabi (key) galat chunna (asli 559/3000 aur 1930/3000 galat).** (3) **Greedy ko DP ka shortcut maanna jabki wo alag sawal me chalta.** (4) **Tie-breaking bhoolna.** (5) **Ek hi example se sahi maan lena.** (6) **Coin jaise sawal me greedy lagana bina coin-set dekhe.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// coins {1,5,10,25} A=0..3000 : greedy != dp in 0 ; coins {1,3,4} A=1..100 : greedy != dp in 24
// activity selection vs brute 3000 : by END 0 mismatch ; by START 559 wrong ; by SHORTEST 1930 wrong

int greedyCoins(vector<int> c, int A) {
    sort(c.rbegin(), c.rend());            // bada coin pehle
    int k = 0;
    for (int x : c) { k += A / x; A %= x; }
    return A ? -1 : k;                     // {1,3,4}, 6 par galat (3 vs 2)
}`, note:NOTE},
  mistakes:[
    `**Bina jaanche greedy maan lena.** Asli me coins {1,3,4} par 24 amounts (1..100) me greedy galat nikla.`,
    `**Sort ki galat chabi chunna.** Activity selection me start se sort 559/3000 aur sabse chhoti duration se 1930/3000 par galat; end time sahi.`],
  quiz:[
    {q:`Greedy kab sahi?`, a:`**Jab greedy-choice property aur optimal substructure dono ho.**`},
    {q:`Greedy galat kaise pakdein?`, a:`**Ek counter-example ya chhote random tests brute se milakar.**`}],
  recap:`Greedy matlab, do shart, greedy vs DP, sahi (asli), galat (asli), seekh, activity (asli), exchange argument, sanket, pehchan, kab chhodo, galtiyan.`,
  can:[`Greedy aur DP ka fark bata sakte ho.`, `Greedy ko counter-example ya brute se jaanch sakte ho.`]},

{ i:1, icon:'calendar', title:'Activity selection / interval scheduling — sort by end time, greedy pick non-overlapping',
  hook:`Sawal: **kai activities (start, end); ek ke baad ek, bina takraye, zyada se zyada kitni kar sakte ho.** Greedy: **end time se sort karo, jo pehle khatam hoti use lo, jo usse takrati use chhodo.** Asli me **end-time greedy saare subsets ke brute se 3000 par 0 mismatch**; galat chaabiyan: **start se sort 559 baar, sabse chhoti duration 1930 baar galat.**`,
  points:[
    `**Idea:** **jo activity sabse pehle khatam hoti use lo, kyunki wo baaki ke liye sabse zyada samay chhodti.**`,
    `**Algorithm:** **end se sort; last = -infinity; har (s, e) par agar s >= last to lo aur last = e.**`,
    `**Asli sahi hai:** **3000 random cases (n <= 10, start 0-20, lambai 1-8) par greedy ki ginti saare subsets wale brute se barabar: 0 mismatch.**`,
    `**Galat chaabi 1 (start se sort, asli):** **3000 me 559 baar galat.** **Ek lambi activity shuru me aakar saari chhoti ko rok sakti.**`,
    `**Galat chaabi 2 (sabse chhoti duration, asli):** **3000 me 1930 baar galat.** **Chhoti activity beech me aakar do achhi ko rok sakti.**`,
    `**Touching (s == last):** **yahan s >= last allow (ek khatam, doosri usi waqt shuru).** **Sawal ke hisaab se > ya >= chuno.**`,
    `**Time:** **O(n log n) sort ke karan; baad me ek pass O(n).**`,
    `**Tie-break:** **same end time par koi bhi chalega.**`,
    `**Weighted version:** **har activity ka value ho to greedy nahi, DP (weighted interval scheduling).**`,
    `**Related:** **meeting rooms, non-overlapping intervals (min hataye), min arrows.**`,
    `**Galtiyan:** (1) **Start se sort karna.** (2) **Sabse chhoti duration pehle lena.** (3) **s > last ya s >= last ulta chunna.** (4) **Weighted sawal me greedy.** (5) **Sort ke bina pass.** (6) **Input ko badalne ki jagah copy sort na karna (jab original chahiye).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs brute (all subsets) 3000 : by END 0 mismatch ; by START 559 wrong ; by SHORTEST 1930 wrong

int maxActivities(vector<pair<int,int>> a) {          // (start, end)
    sort(a.begin(), a.end(), [](auto& x, auto& y) { return x.second < y.second; });
    int cnt = 0, last = INT_MIN;
    for (auto& [s, e] : a) if (s >= last) { cnt++; last = e; }
    return cnt;
}`, note:NOTE},
  mistakes:[
    `**Start time se sort karna.** Asli me 3000 me 559 baar galat; ek lambi activity baaki sab rok deti.`,
    `**Weighted activities par yahi greedy lagana.** Value ho to ye galat ho sakta; weighted interval scheduling DP se hota.`],
  quiz:[
    {q:`Kis chaabi se sort?`, a:`**End time se.**`},
    {q:`Time?`, a:`**O(n log n).**`}],
  recap:`Idea, algorithm, sahi (asli), start galat (asli), shortest galat (asli), touching, time, tie-break, weighted, related, galtiyan.`,
  can:[`Activity selection greedy likh sakte ho.`, `Galat chaabiyon ke counter-example bata sakte ho.`]},

{ i:2, icon:'merge', title:'Interval merge — sort by start, merge overlapping',
  hook:`Sawal: **kai intervals me jo overlap karte unhe jodkar ek karo.** Greedy: **start se sort, phir ek-ek karke dekho: naya interval pichhle se takraye (start <= pichhla end) to end ko bada karo, nahi to naya shuru.** Asli me **3000 random cases par har coordinate cover karne wale brute se 0 mismatch**; **n = 20 lakh intervals par sort 194.0 ms, merge pass sirf 19.0 ms (7,35,531 intervals bache).**`,
  points:[
    `**Idea:** **start se sort ke baad overlap sirf agle se hi ho sakta; ek hi pass kaafi.**`,
    `**Algorithm:** **sort; result me pehla; har agle par agar s <= result.last.end to end = max(end, e), warna push.**`,
    `**max kyon:** **naya interval pichhle ke andar poora ho sakta ([1,10] aur [2,3]); to end chhota nahi karna.**`,
    `**Asli sahi hai:** **3000 random cases (n <= 8, start 0-15, lambai 0-5, closed intervals) par har coordinate (aadhe points bhi) bharne wale brute se 0 mismatch.**`,
    `**Asli time (n = 20,00,000):** **sort 194.0 ms; merge pass 19.0 ms; 7,35,531 intervals bache.** **Poora time sort me.**`,
    `**Touching:** **[1,2] aur [2,3]: s <= end maanein to judte ([1,3]); strictly overlap chahiye to s < end.** **Sawal padho.**`,
    `**Time/space:** **O(n log n) time; O(n) result space.**`,
    `**Related:** **insert interval, meeting rooms (kya takrate?), employee free time.**`,
    `**Sort ki chaabi:** **start; end se sort karna yahan galat.**`,
    `**Edge:** **khali input, ek interval, saare ek jaise.**`,
    `**Galtiyan:** (1) **Sort bhoolna.** (2) **End ko max ki jagah naya e se badalna.** (3) **Touching ka galat niyam.** (4) **Start nahi, end se sort karna.** (5) **Result ko original array me badalna jab copy chahiye.** (6) **Khali input par result.back() (crash).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// vs coverage brute 3000 : mismatch 0 ; n=2e6: sort 194.0 ms + merge pass 19.0 ms -> 735,531 intervals

vector<pair<int,int>> mergeIntervals(vector<pair<int,int>> a) {
    sort(a.begin(), a.end());                    // start se
    vector<pair<int,int>> m;
    for (auto& [s, e] : a) {
        if (!m.empty() && s <= m.back().second) m.back().second = max(m.back().second, e);
        else m.push_back({s, e});
    }
    return m;
}`, note:NOTE},
  mistakes:[
    `**End ko max ke bina set karna.** [1,10] aur [2,3] me end 3 ho jaata aur galat jawab milta.`,
    `**Khali input par m.back() chalana.** Pehle m.empty() jaanchna zaroori.`],
  quiz:[
    {q:`Kis chaabi se sort?`, a:`**Start se.**`},
    {q:`Merge me end kaise?`, a:`**max(purana end, naya end).**`}],
  recap:`Idea, algorithm, max kyon, sahi (asli), asli time, touching, time/space, related, chaabi, edge, galtiyan.`,
  can:[`Interval merge likh sakte ho.`, `Touching ka niyam sawal se padh sakte ho.`]},

{ i:3, icon:'footprints', title:'Jump Game I & II — greedy reach forward',
  hook:`Jump Game I: **kya aakhri index tak pahunch sakte ho** (har index par max jump a[i]). Greedy: **sabse door tak pahunch (far) yaad rakho.** Jump Game II: **kam se kam kitne jump** — greedy "level by level" (BFS jaisa). Asli me **I aur II dono DP se 3000 par 0 mismatch**; **n = 1 crore par Jump II greedy 26.6 ms (29,03,140 jumps)**; chhote jump (a 1-5) par DP bhi tez (1 lakh par 1.3 ms) par uska kaam jump ki lambai ke saath badhta (O(n * jump)), greedy hamesha O(n).`,
  points:[
    `**Jump Game I idea:** **far = ab tak ka sabse door index jahan pahunch sakte. Agar i > far to atak gaye.**`,
    `**Algorithm I:** @@far = max(far, i + a[i])@@ **har i par, i > far dikhe to false.**`,
    `**Asli sahi (I):** **3000 random arrays (n <= 12, a 0-4) par greedy ka haan/na DP (reachability) se barabar: 0 mismatch.**`,
    `**Jump Game II idea:** **abhi ke "level" ke andar jahan tak pahunch sakte, wo agla level; level badalne par jump +1.**`,
    `**Algorithm II:** **cur = abhi ke jump ki seema, far = agle jump me sabse door. i == cur par jumps++, cur = far.**`,
    `**Asli sahi (II):** **3000 random reachable cases par greedy jumps DP (har index ke min jumps) se barabar: 0 mismatch.**`,
    `**Asli time:** **n = 1 crore (a 1-5 random): Jump II greedy 26.6 ms, 29,03,140 jumps.** **n = 1 lakh par DP 1.3 ms aur greedy ka jawab barabar (28,991); a chhota (1-5) tha isliye DP bhi tez.**`,
    `**Seekh:** **greedy O(n) (ek pass); DP me har index se aage ki sab jagah dekhni, a bada ho to O(n * max jump) (ye ginti ka andaza, bade a par yahan nahi chalaya).**`,
    `**Zero ka dhyan:** **a[i] = 0 par jump nahi; far se i > far par atak jaana.**`,
    `**Aakhri index:** **loop n-1 tak (aakhri par jump ginti nahi).**`,
    `**Galtiyan:** (1) **I me far update se pehle i > far na jaanchna.** (2) **II me aakhri index tak jump ginna.** (3) **Unreachable par bhi jumps nikalna.** (4) **n = 1 edge (0 jumps).** (5) **a[i] = 0 se atakne ko na pakadna.** (6) **DP se bade n par try karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// jump I greedy vs DP 3000 : mismatch 0 ; jump II greedy vs DP : mismatch 0
// jump II n=1e7: 26.6 ms, 2,903,140 jumps ; n=1e5: DP 28991 jumps (1.3 ms) == greedy 28991

bool canJump(vector<int>& a) {
    int far = 0;
    for (int i = 0; i < (int)a.size(); i++) { if (i > far) return false; far = max(far, i + a[i]); }
    return true;
}
int jumps(vector<int>& a) {                      // maan lo reachable
    int j = 0, cur = 0, far = 0;
    for (int i = 0; i + 1 < (int)a.size(); i++) {
        far = max(far, i + a[i]);
        if (i == cur) { j++; cur = far; }
    }
    return j;
}`, note:NOTE},
  mistakes:[
    `**Jump Game II me aakhri index par bhi jump gin dena.** Loop i < n - 1 tak chalta; warna ek jump zyada.`,
    `**Jump Game I me i > far jaanchna bhoolna.** Tab 0 par atke hue ko bhi aage maan lete.`],
  quiz:[
    {q:`Jump Game I ka greedy?`, a:`**Sabse door tak pahunch (far) yaad rakho; i > far to false.**`},
    {q:`Jump Game II ka idea?`, a:`**Level by level: cur seema par pahunchte hi jump +1, cur = far.**`}],
  recap:`I idea, algorithm I, sahi (asli), II idea, algorithm II, sahi (asli), asli time, seekh, zero, aakhri index, galtiyan.`,
  can:[`Jump Game I aur II greedy se likh sakte ho.`, `Greedy aur DP ka time-farak bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
