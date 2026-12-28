// Stage 4.5 · Chapter c4-5-2 LeetCode Study Plan · topics 0-3
const NOTE = 'Ye ek SUJHAYA hua plan hai (syllabus ke mahine/ginti par); asar ya selection ka koi aankda mere paas nahi. Hisaab (per week/day) asli ginti hai; samay-ke andaze mere hain, naape nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'calendar', title:'Month 3–4 — Easy problems: Arrays, Strings, HashMaps (50 problems)',
  hook:`Syllabus ka plan: **Month 3-4 me Easy problems, topics Arrays, Strings, HashMaps, kul 50 problems.** **Dhyan do:** ye ek **sujhaya hua plan** hai; isse "pakka selection" jaisa koi dava nahi, aur kisi aankde par tika nahi. Jo asli hai wo **hisaab**: 50 problems / 2 mahine = **25 per month, ~5.77 per week** (mahina = 52/12 hafte maanakar). Ye pace **safe aur sambhav** ya nahi, wo aapke samay par depend karta; ye **mera andaza** hai.`,
  points:[
    `**Plan:** **Month 3-4, Easy, Arrays + Strings + HashMaps, 50 problems.** **(Pehle 2 mahine concepts seekhne ke maane gaye.)**`,
    `**Hisaab (asli ginti):** **50 / 2 = 25 per month; 25 / (52/12) = 5.77 per week, ya lagbhag 0.8 problem per din.**`,
    `**Easy se shuru kyon:** **chhote jawab, jaldi confidence, patterns (hash map, two pointers) ki aadat.** **Ye mera tark hai.**`,
    `**Kaunse topics is plan me:** **Arrays, Strings, HashMaps.** **Is course me iske pages: arrays/strings (Stage 4.3), hash maps (Stage 4.3), Two Sum jaise sawal (is stage ke Ch1).**`,
    `**Ek problem kaise karein:** **Ch1 ke UMPIRE kadam: sawal samjho, brute, behtar, edge cases, test, complexity.** **Sirf solution dekhkar aage mat badho.**`,
    `**Atak jaao to:** **kuch der (apna samay tay karo) khud socho, phir hint, phir solution; solution padhne ke baad khud dobara likho.** **Ye salah hai, naapi nahi.**`,
    `**Dohrana:** **jo problem atki use 1-2 hafte baad dobara karo.** **(Isse yaad rehta, ye aam salah hai; maine iska asar nahi naapa.)**`,
    `**Edge case aadat (asli, Ch1 se):** **Kadane ka galat version diye example par sahi tha par 3000 random me 312 par galat; isliye har problem par edge cases likho.**`,
    `**Ginti ka dhyan:** **50 problems ek nishchit lakshya nahi; samajhna ginti se zyada zaroori.** **Kam par gehra, zyada par uthla dono kharab.**`,
    `**Sach me hota kya:** **kuch hafte chhoot sakte; isliye pace thoda dheema socho (jaise 4-5 per week) aur hisaab badlo.**`,
    `**Track karna:** **sheet me problem, tareeka, kya galat hua, date.** **Excel/Notion/kuch bhi.**`,
    `**Galtiyan:** (1) **Sirf ginti ke peeche bhagna.** (2) **Solution padhkar "samajh aa gaya" maan lena, khud na likhna.** (3) **Easy ko chhodkar seedha Hard.** (4) **Problems ko bina note kiye.** (5) **Pace itna tez ki thakkar chhod do.** (6) **Hisaab bina apne samay ke copy karna.**`
  ],
  code:{demo:false, src:`# Asli hisaab (Python), mahina = 52/12 hafte
weeks = 52 / 12
print(50 / 2)                 # 25.0 per month
print(round(50 / (2*weeks), 2))   # 5.77 per week
# Month 3-4: Easy 50 problems  ->  ~5.77 per week (suggested pace, andaza)`, note:NOTE},
  mistakes:[
    `**Plan ko pakka guarantee maan lena.** Ye syllabus ka sujhaya hua plan hai; asar ka koi aankda yahan nahi.`,
    `**Solution padhkar bina khud likhe aage badhna.** Samajhne ke liye khud likhkar chalana zaroori.`],
  quiz:[
    {q:`Month 3-4 ka plan?`, a:`**Easy, Arrays + Strings + HashMaps, 50 problems.**`},
    {q:`Per week kitne (hisaab)?`, a:`**Lagbhag 5.77.**`}],
  recap:`Plan, hisaab (asli), Easy kyon, topics, tareeka, atak jaao, dohrana, edge case, ginti ka dhyan, sach me hota kya, track, galtiyan.`,
  can:[`Apna weekly pace nikal sakte ho.`, `Plan ko apne samay ke hisaab se badal sakte ho.`]},

{ i:1, icon:'calendar', title:'Month 5–6 — Medium: Trees, LinkedLists, BFS/DFS, Basic DP (75 problems)',
  hook:`Syllabus ka plan: **Month 5-6 me Medium problems: Trees, Linked Lists, BFS/DFS, Basic DP, kul 75 problems.** **Hisaab (asli):** 75 / 2 = **37.5 per month, ~8.65 per week.** Ye **Month 3-4 (5.77/week) se zyada** pace hai; kya aapke liye sambhav hai ye aap ke samay par depend karta. Plan **sujhaya hua** hai, asar ka aankda mere paas nahi. Is course me in topics ke pages pehle aa chuke: **Trees (Stage 4.3), Linked Lists, BFS/DFS (Graph Algorithms), Basic DP (Dynamic Programming).**`,
  points:[
    `**Plan:** **Month 5-6, Medium, Trees + Linked Lists + BFS/DFS + Basic DP, 75 problems.**`,
    `**Hisaab (asli ginti):** **75 / 2 = 37.5 per month; 37.5 / (52/12) = 8.65 per week.**`,
    `**Pichhle plan se tulna:** **Month 3-4: 5.77 per week; Month 5-6: 8.65 per week; yaani ~1.5 guna.** **Medium har problem zyada samay leti (mera andaza), isliye pace ka bojh aur bada.**`,
    `**Zaroori pehle:** **Trees ke liye recursion, Linked List ke liye pointers, BFS/DFS ke liye queue/stack, DP ke liye state.** **Pichhle chapters ke pages dekho.**`,
    `**Asli dhyan (is course ke experiments se):** **bade input par recursion segfault kar sakti (jaise flood fill 1000x1000 par, ya coin change A = 3 lakh par recursion).** **BFS/iterative ka tareeka yaad rakho.**`,
    `**Basic DP:** **1D aur 2D DP (Climbing Stairs, House Robber, Coin Change, Unique Paths).** **Greedy ko DP ki jagah mat lagao: coin change me greedy 3000 me 794 baar galat tha (asli).**`,
    `**Tareeka:** **topic-wise: pehle 8-10 Tree, phir Linked List, phir BFS/DFS, phir DP; ek hi topic ke 4-5 problems ek saath.**`,
    `**Test aadat:** **har problem ke baad brute se random comparison ek-do baar karke dekho (chhote inputs); isse galtiyan pakadne ki aadat banti (maine is course me yahi kiya).**`,
    `**Time limit sochna:** **n bada ho to O(n^2) dheema (asli: Two Sum n = 1 lakh par O(n^2) 4273.0 ms).**`,
    `**Lakshya ko lacheela rakho:** **8.65 per week na ho paye to 6-7 par bhi gehra seekhna behtar (meri salah).**`,
    `**Galtiyan:** (1) **Trees ke bina recursion samjhe seedha problems.** (2) **Medium par bhi Easy wali pace.** (3) **DP ko ratna.** (4) **Ek hi topic chhodkar sab me thodi-thodi.** (5) **Bade n par recursion (stack).** (6) **Ginti ko pakka lakshya banakar thakna.**`
  ],
  code:{demo:false, src:`# Asli hisaab (Python)
weeks = 52 / 12
print(75 / 2)                       # 37.5 per month
print(round(75 / (2*weeks), 2))     # 8.65 per week
print(round(8.65 / 5.77, 2))        # ~1.5x Month 3-4 pace
# Month 5-6: Medium 75 problems (suggested pace, andaza)`, note:NOTE},
  mistakes:[
    `**Medium par bhi Easy wali pace rakhna.** Hisaab me pace 5.77 se 8.65 per week ho jaata; Medium zyada samay leti (mera andaza).`,
    `**Recursion ki seema bhool jaana.** Bade input par recursion segfault kar sakti (is course ke asli experiments me aaya); BFS ya iterative tareeka yaad rakho.`],
  quiz:[
    {q:`Month 5-6 ka plan?`, a:`**Medium, Trees + Linked Lists + BFS/DFS + Basic DP, 75 problems.**`},
    {q:`Per week kitne (hisaab)?`, a:`**Lagbhag 8.65.**`}],
  recap:`Plan, hisaab (asli), pichhle se tulna, zaroori pehle, dhyan (asli), Basic DP, tareeka, test aadat, time limit, lacheela lakshya, galtiyan.`,
  can:[`Apne weekly pace ko sambhav banakar tay kar sakte ho.`, `Topic-wise practice ka kram bana sakte ho.`]},

{ i:2, icon:'calendar', title:'Month 7–8 — Medium/Hard: Advanced DP, Graphs, Heaps, Trie (75 problems)',
  hook:`Syllabus ka plan: **Month 7-8 me Medium/Hard: Advanced DP, Graphs, Heaps, Trie, kul 75 problems.** **Hisaab (asli):** 75 / 2 = **37.5 per month, ~8.65 per week** (Month 5-6 jitna), par ab problems **kathin**, to **asli samay zyada** lagega (mera andaza). Months 3-8 ka kul: **50 + 75 + 75 = 200 problems, 6 mahine me ~7.69 per week, ~1.11 per din.** Plan **sujhaya hua** hai, asar ka aankda nahi.`,
  points:[
    `**Plan:** **Month 7-8, Medium/Hard, Advanced DP + Graphs + Heaps + Trie, 75 problems.**`,
    `**Hisaab (asli ginti):** **75 / 2 = 37.5 per month; 8.65 per week.** **Months 3-8 kul 200 problems: 200 / 6 = 33.3 per month, 7.69 per week, 1.11 per din.**`,
    `**Hard ka sach:** **Hard par problem ki ginti kam, samay zyada; isliye mera suggestion ginti se zyada samajhne par.**`,
    `**Advanced DP (is course me):** **knapsack, subsequence (LCS, LIS), string DP, interval DP, tree DP, bitmask.** **Har ka asli check brute se 0 mismatch (pichhle chapter).**`,
    `**Graphs (is course me):** **Dijkstra, Bellman-Ford, Floyd-Warshall, MST, topological sort.** **Dense graph par heap Dijkstra array version se dheema tha (N = 3000 par 19.6 vs 15.7 ms, asli).**`,
    `**Heaps/Trie:** **heaps chapter (top-k, merge k lists), tries chapter (prefix search).** **(Heaps aur Tries pichhle chapters me.)**`,
    `**Time/space ka dhyan:** **Hard me aksar constraints bade (n = 1e5-2e5); O(n^2) mat socho (asli: n = 1 lakh par 4273.0 ms).**`,
    `**Floyd aur bitmask ke limits (asli):** **Floyd n = 800 par 302.6 ms; bitmask TSP n = 20 par 352.6 ms (table 83.9 MB).** **n isse bada ho to ye tareeke nahi.**`,
    `**Editorial padhna:** **Hard par editorial ki zaroorat padegi; padhkar khud dobara likho aur 1 hafte baad dobara try.**`,
    `**Sach me hota kya:** **kai Hard shayad pehli baar me na ho; isse log nirash hote. Pace dheema rakhna theek.**`,
    `**Galtiyan:** (1) **Hard ko bina Medium ki neev ke.** (2) **Editorial padhkar aage badhna.** (3) **Ginti ke peeche bhagna.** (4) **O(n^2) bade n par.** (5) **Pichhle topics ko bhool jaana (dohrana nahi).** (6) **Chhodne ka darr: ek Hard par din nikal gaye.**`
  ],
  code:{demo:false, src:`# Asli hisaab (Python)
weeks = 52 / 12
print(75 / 2, round(75 / (2*weeks), 2))     # 37.5 per month, 8.65 per week
print(50 + 75 + 75)                         # 200 problems, months 3-8
print(round(200 / 6, 1), round(200 / (6*weeks), 2), round(200 / (6*30), 2))   # 33.3/month, 7.69/week, 1.11/day
# Month 7-8: Medium/Hard 75 problems (suggested pace, andaza)`, note:NOTE},
  mistakes:[
    `**Hard problems ko Medium ki neev ke bina shuru karna.** Pehle Medium me patterns pakke karo.`,
    `**Editorial padhkar bina khud likhe aage badhna.** Khud dobara likho aur kuch din baad dobara try karo.`],
  quiz:[
    {q:`Month 7-8 ka plan?`, a:`**Medium/Hard, Advanced DP + Graphs + Heaps + Trie, 75 problems.**`},
    {q:`Months 3-8 ka kul?`, a:`**200 problems, lagbhag 7.69 per week.**`}],
  recap:`Plan, hisaab (asli), Hard ka sach, Advanced DP, Graphs, Heaps/Trie, time/space, limits (asli), editorial, sach me hota kya, galtiyan.`,
  can:[`Hard problems ke liye apna pace tay kar sakte ho.`, `Graph/DP topics ko is course ke pages se jod sakte ho.`]},

{ i:3, icon:'clock', title:'Month 9 — Mock interviews, timed practice, company-specific lists',
  hook:`Syllabus ka plan: **Month 9 me mock interviews, timed practice aur company-specific lists.** Ab **speed aur dabaav** par kaam: **time lagakar** problems, kisi doosre ke saamne bolkar hal karna. **Koi aankda nahi** ki isse kitna fayda; ye salah hai. Is page me ek **asli cheez**: **stress test** (apna solution brute se random inputs par milana): ek galat Kadane solution **200 me se seed 2 par hi pakda gaya** (input [-4], solution 0, sahi -4); aur samay ka ek **mera banaya hua budget** (naapa nahi).`,
  points:[
    `**Mock interview:** **kisi dost/online platform ke saath, sach ke interview jaisa: time, bolkar, bina Google.** **Isse nervousness ki aadat padti (meri salah).**`,
    `**Timed practice:** **ek problem par samay seema (jaise Easy 15-20 min, Medium 30-40, Hard 45+ ke baad hint).** **Ye mera andaza hai; naapa nahi.**`,
    `**45 min ke round ka budget (mera sujhaya):** **~5 min samjho + edge cases, ~5-10 min brute aur behtar idea, ~15-20 min code, ~5-10 min test aur complexity.** **Poora andaza.**`,
    `**Company-specific lists:** **jis company me interview hai uski puchhi hui problems (platform/premium se, agle pages).** **Ye list badalti rehti; verify karo.**`,
    `**Stress test (asli):** **solution aur brute ko random chhote inputs par chalao, output milao.** **Galat Kadane (best = 0 init) 200 inputs me seed 2 par hi pakda gaya: input -4, solution 0, brute -4.**`,
    `**Kyon zaroori:** **diya example pass hona kaafi nahi (Ch1 me asli: 312/3000 galat).** **Stress test se galti dhoondhne ka sabse tez raasta (is course me maine har chapter me yahi kiya).**`,
    `**Galti ka record:** **mock ke baad likho: kahan atka, kaunsa pattern chhoota, kaunsa edge case.** **Wahi agle hafte ka kaam.**`,
    `**Bolkar practice:** **Ch1 ka think-aloud; mock me hi nahi, akele bhi.**`,
    `**Thakaan se bacho:** **din me 1-2 mock se zyada nahi (meri salah).** **Neend aur aaram bhi taiyaari ka hissa.**`,
    `**Company-wise taiyaari:** **pehle patterns pakke, phir company-list se calibration; list ko ratne se bacho.**`,
    `**Galtiyan:** (1) **Mock me bina bole chup hal karna.** (2) **Samay seema na lagana.** (3) **Galtiyon ka record na rakhna.** (4) **Sirf company-list ratna.** (5) **Example par hi bharosa.** (6) **Aakhri din tak naye topics.**`
  ],
  code:{demo:false, src:`# Asli stress test (bash), g++ 13.3 -O2
# sol = Kadane with best=0 init (galat), brute = O(n^2)
for i in $(seq 1 200); do
  python3 gen.py $i > t.in; ./sol < t.in > a.out; ./brute < t.in > b.out
  cmp -s a.out b.out || { echo "first mismatch at seed $i"; cat t.in; break; }
done
# nateeja: first mismatch at seed 2 ; input: n=1, [-4] ; sol=0 brute=-4`, note:NOTE},
  mistakes:[
    `**Mock interview me bina bole chup hal karna.** Asli interview me soch bolni padti; mock me bhi wahi aadat banao.`,
    `**Sirf diye example par sahi maan lena.** Stress test se pakda: galat Kadane seed 2 par hi ([-4], 0 vs -4) toota.`],
  quiz:[
    {q:`Stress test kya hai?`, a:`**Apne solution ko brute se random chhote inputs par milana.**`},
    {q:`Company-specific list ke baare me kya yaad rakhein?`, a:`**List badalti rehti, verify karo; sirf ratna nahi.**`}],
  recap:`Mock, timed practice, 45 min budget, company lists, stress test (asli), kyon zaroori, galti record, bolkar, thakaan, company-wise, galtiyan.`,
  can:[`Stress test script bana sakte ho.`, `Mock interview ke baad galtiyan record kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
