// Stage 4.4 · Chapter c4-4-5 Dynamic Programming · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox, 8 MB stack) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'DP prerequisites — overlapping subproblems + optimal substructure',
  hook:`Dynamic Programming (DP) ka matlab: **ek bada sawal chhote sawalon me todo, chhote sawalon ke jawab yaad rakho, dobara mat nikalo.** Iske liye do shart: **overlapping subproblems** (wahi chhota sawal baar-baar aata) aur **optimal substructure** (bade ka sabse achha jawab chhoton ke sabse achhe jawab se banta). Asli me **fib(35) naive me 2,98,60,703 calls, memo ke saath sirf 69 calls**; **coin {1,3,4}, amount 6 par greedy 3 coin deta, DP 2**; aur **3000 random coin-sets par greedy 794 baar DP se galat.**`,
  points:[
    `**DP = yaad rakhkar dohrane se bachna.** **Jaise exam me ek formula ek baar likh liya, har sawal me dobara derive nahi karte.**`,
    `**Shart 1: overlapping subproblems.** **Recursion tree me wahi chhota sawal kai baar aaye. Agar har chhota sawal ek hi baar aata (jaise merge sort) to DP ka fayda nahi, wo divide and conquer hai.**`,
    `**Asli (fib):** **fib(35) naive recursion me 2,98,60,703 calls (22.3 ms); memo ke saath sirf 69 calls.** **Wahi fib(33), fib(32) baar-baar nikal rahe the.**`,
    `**Shart 2: optimal substructure.** **Bade sawal ka sabse achha jawab, chhote sawalon ke sabse achhe jawab se banta ho.** **Coin change: amount 11 ka sabse kam coin = 1 + amount (11 - koi coin) ka sabse kam.**`,
    `**Jahan optimal substructure nahi:** **weighted graph me "sabse lamba simple raasta" jaise sawal me chhote tukde ka best jodne par simple raasta toot jaata (node dohrate).** **Isliye wahan seedha DP nahi lagta.**`,
    `**Greedy kyon fail (asli):** **coin {1,3,4}, amount 6: greedy 4 + 1 + 1 = 3 coin; DP 3 + 3 = 2 coin.** **3000 random coin-sets (1-5 coins, amount 0-60) par greedy 794 baar DP se alag (galat) nikla.**`,
    `**DP ka jawab sahi hai (asli):** **coin change DP aur BFS (har amount ek node) 3000 random cases par 0 mismatch.**`,
    `**Do tareeke:** **top-down (recursion + cache) aur bottom-up (table bharte jao).** **Dono ke baare me agle pages.**`,
    `**DP pehchanne ke sanket:** **"sabse kam/zyada", "kitne tareeke", "kya ho sakta hai (yes/no)", aur har step par kuch choices.**`,
    `**Brute force se shuru karo:** **pehle recursion likho (har choice try), phir dekho kaun sa chhota sawal dohra raha: wahi cache karo.**`,
    `**Yaad rakhne ki cheez:** **DP koi naya algorithm nahi, ek soch hai: state banao, transition likho, base case do.**`,
    `**Galtiyan:** (1) **Bina overlap ke DP lagana.** (2) **Greedy ko DP ki jagah maan lena (asli 794/3000 galat).** (3) **Optimal substructure jaanche bina transition likhna.** (4) **State me zaroori cheez chhod dena.** (5) **Base case bhoolna.** (6) **Cache ke bina recursion ko DP kehna (fib naive 2.98 crore calls).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// fib(35): naive calls = 29,860,703 (22.3 ms) | memo calls = 69
// coin {1,3,4}, amount 6 : dp = 2, greedy = 3 ; 3000 random sets: greedy != dp in 794
// coin dp vs BFS 3000 : mismatch 0

long long memo[100];
long long fib(int n) {
    if (n < 2) return n;
    if (memo[n] >= 0) return memo[n];     // pehle se nikala hua jawab
    return memo[n] = fib(n - 1) + fib(n - 2);
}`, note:NOTE},
  mistakes:[
    `**Coin change me greedy lagana.** Asli me {1,3,4}, amount 6 par greedy 3 coin deta aur sahi jawab 2 hai; 3000 random sets me 794 baar galat.`,
    `**Naive recursion ko DP samajhna.** Cache ke bina fib(35) par 2,98,60,703 calls lagi, memo ke saath 69.`],
  quiz:[
    {q:`DP ki do shart?`, a:`**Overlapping subproblems aur optimal substructure.**`},
    {q:`Greedy kab galat?`, a:`**Jab local sabse achha choice global sabse achha na bane, jaise coin {1,3,4}, amount 6.**`}],
  recap:`DP ki soch, overlap, asli fib, optimal substructure, jahan nahi, greedy fail (asli), sahi (asli), do tareeke, sanket, brute se shuru, galtiyan.`,
  can:[`Pehchan sakte ho ki sawal DP hai ya nahi.`, `Bata sakte ho greedy kab fail hoti hai.`]},

{ i:1, icon:'memory', title:'Top-down (memoization) — recursive + cache, Map or array',
  hook:`Top-down = **recursion likho jaise brute force me, bas har jawab cache me rakh lo.** Cache **array** ya **hash map** ho sakta hai. Asli me **top-down aur bottom-up 2000 random coin cases par 0 mismatch**; **cache array vs unordered_map (A = 1 lakh): array 3.7 ms, map 15.0 ms**; par **recursion ki gehrai ki seema: A = 1 lakh theek, 3 lakh aur 10 lakh par segfault.**`,
  points:[
    `**Idea:** **function ke shuru me dekho "ye jawab pehle nikala?"; haan to wahi do. Nahi to nikalo, cache me rakho, phir do.**`,
    `**Seedhi soch:** **jo recursion brute force me likhte, usme sirf do line jodni: cache check aur cache save.**`,
    `**Cache kya:** **array (index chhota aur seemit ho) ya hash map (state bikhri hui / bada ho).**`,
    `**Asli sahi hai:** **top-down aur bottom-up coin change 2000 random cases par barabar: 0 mismatch.**`,
    `**Array vs map (asli):** **coin change, A = 1,00,000, coins {1,5,10,25,50}: array cache 3.7 ms, unordered_map cache 15.0 ms; dono ka jawab 2000.**`,
    `**Sirf zaroori states banti:** **top-down sirf wahi state nikalta jo asli me chahiye; bottom-up saari states bharta.** **Kabhi-kabhi top-down kam kaam karta.**`,
    `**Recursion ki seema (asli):** **coin {1,5,10,25,50}: A = 1,00,000 par theek (2000), A = 3,00,000 par segfault, A = 10,00,000 par segfault (8 MB stack).**`,
    `**Cache me "abhi nahi nikala" ka alag nishan:** **0 ya -1 jawab bhi ho sakta; isliye -2 jaisa alag sentinel ya visited array.**`,
    `**Cache global ya argument:** **har test case ke baad cache saaf karo, warna purane jawab ghus jaate.**`,
    `**Kab top-down:** **state space ajeeb ho, transition natural recursion jaisa ho, ya sab states ki zaroorat na ho.**`,
    `**Galtiyan:** (1) **Cache save karna bhoolna (phir exponential).** (2) **Sentinel jawab se takra jaana.** (3) **Bade n par recursion (asli 3 lakh par segfault).** (4) **Test cases ke beech cache na saaf karna.** (5) **Cache index negative ho jaana.** (6) **Map use jab array chal jaata (asli 15.0 vs 3.7 ms).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// top-down vs bottom-up coin change 2000 : mismatch 0
// A=1e5: array memo 3.7 ms | unordered_map memo 15.0 ms
// recursion depth (coin 1 present): A=1e5 ok ; A=3e5 segfault ; A=1e6 segfault

const int INF = 1e9;
vector<int> memo; vector<int> coins;
int solve(int a) {
    if (a == 0) return 0;
    if (a < 0) return INF;
    int& r = memo[a];
    if (r != -2) return r;                 // -2 = abhi nahi nikala
    int best = INF;
    for (int c : coins) { int t = solve(a - c); if (t < INF) best = min(best, t + 1); }
    return r = best;
}`, note:NOTE},
  mistakes:[
    `**Bade amount par recursion.** Asli me A = 3,00,000 aur 10,00,000 par segfault aaya (8 MB stack); A = 1,00,000 par theek.`,
    `**Hash map ko bina soche cache banana.** Asli me array 3.7 ms, unordered_map 15.0 ms (A = 1,00,000).`],
  quiz:[
    {q:`Top-down kya hai?`, a:`**Recursion + cache: har jawab ek baar nikalo, yaad rakho.**`},
    {q:`Iski seema?`, a:`**Recursion gehrai badi ho to stack khatam (asli A = 3 lakh par segfault).**`}],
  recap:`Idea, seedhi soch, cache kya, sahi (asli), array vs map (asli), sirf zaroori states, gehrai seema (asli), sentinel, cache saaf, kab, galtiyan.`,
  can:[`Brute recursion ko memoization me badal sakte ho.`, `Cache ke liye array ya map chun sakte ho.`]},

{ i:2, icon:'table', title:'Bottom-up (tabulation) — fill dp table iteratively, usually more efficient',
  hook:`Bottom-up = **chhote sawalon se shuru karke table bharte jao, bade tak pahucho.** Koi recursion nahi, isliye **stack ka darr nahi.** Asli me **coin change A = 10 lakh bottom-up 16.5 ms me (top-down wahan segfault tha)**; **fib ke liye dp array ya sirf do variable.** Sabse zaroori: **bharne ka kram sahi ho** — jis cell par kaam kar rahe, uske sab dependency cells pehle bhar chuke hon.`,
  points:[
    `**Steps:** **(1) dp table ka matlab likho, (2) base case bharo, (3) sahi kram me loop chalao, (4) transition lagao, (5) jawab nikalo.**`,
    `**Asli time:** **coin change, A = 10,00,000, coins {1,5,10,25,50}: bottom-up 16.5 ms, jawab 20,000.** **Wahi A par top-down segfault tha.**`,
    `**Kram kyon zaroori:** **dp[a] ko dp[a - coin] chahiye, isliye a chhote se bade ki taraf bharo.**`,
    `**Sahi hai (asli):** **bottom-up coin change BFS se 3000 random cases par 0 mismatch.**`,
    `**Kab bottom-up behtar:** **saari states chahiye hon, recursion ki gehrai badi ho, ya space-optimization karni ho.**`,
    `**Kab top-down aasaan:** **kaunsi states chahiye ye pehle se pata na ho.**`,
    `**Dono ka jawab same:** **asli me top-down aur bottom-up 2000 cases par barabar.**`,
    `**Table ka size:** **dimensions = state ke parameters ke range.** **Ek parameter = 1D, do parameter = 2D.**`,
    `**Initial values:** **min nikalna ho to INF se, max nikalna ho to 0 / -INF se, ginti ho to 0 aur base 1.**`,
    `**INF ka dhyan:** **INF + 1 overflow na ho; jaanchkar hi jodo.**`,
    `**Galtiyan:** (1) **Galat kram me table bharna.** (2) **Base case galat rakhna.** (3) **INF + 1 se overflow.** (4) **Table size ek kam (off-by-one).** (5) **Jawab galat cell se padhna.** (6) **Dimensions ka matlab pehle likhe bina code.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// A=1e6, coins {1,5,10,25,50}: bottom-up 16.5 ms -> 20000 ; top-down at this A segfaults
// bottom-up vs BFS 3000 : mismatch 0

int coinChange(vector<int>& c, int A) {
    const int INF = 1e9;
    vector<int> dp(A + 1, INF);
    dp[0] = 0;                                   // base
    for (int a = 1; a <= A; a++)                 // chhote se bade
        for (int x : c)
            if (x <= a && dp[a - x] < INF) dp[a] = min(dp[a], dp[a - x] + 1);
    return dp[A] >= INF ? -1 : dp[A];
}`, note:NOTE},
  mistakes:[
    `**Table galat kram me bharna.** Jis cell par kaam kar rahe uski dependency pehle bharni chahiye; coin change me a chhote se bade.`,
    `**INF + 1 jodna.** int overflow se chhota galat jawab ban sakta; jaanch ke baad hi jodo.`],
  quiz:[
    {q:`Bottom-up ka faida?`, a:`**Recursion nahi, stack ka darr nahi; asli A = 10 lakh par 16.5 ms.**`},
    {q:`Table kis kram me bharte?`, a:`**Jo cell jin par depend, wo pehle; coin change me a chhote se bade.**`}],
  recap:`Steps, asli time, kram, sahi (asli), kab bottom-up, kab top-down, dono same, table size, initial values, INF, galtiyan.`,
  can:[`Bottom-up table sahi kram me bhar sakte ho.`, `Dono tareeke me chunav kar sakte ho.`]},

{ i:3, icon:'target', title:'State design — what defines a unique subproblem?',
  hook:`DP ka sabse mushkil hissa: **"state" kya ho** — wo minimal jaankari jo ek chhote sawal ko poori tarah pehchaan de. Agar **state me zaroori cheez chhoot gayi to jawab galat**, aur agar **zyada cheez daal di to table bhaari.** Asli me coin ke tareeke ginte waqt **sirf amount ko state banane par 9 aaya (orders ginte)**, jabki **(coin index, amount) state se 4 (combinations)** — dono sahi hain par **alag sawal ka jawab**; aur **(index, amount) wala DP 2000 random cases par brute se 0 mismatch.**`,
  points:[
    `**State = sawal ki pehchaan:** **do alag jagah par agar state barabar ho to unka jawab barabar hona chahiye.**`,
    `**Poochho:** **"agla kadam sochne ke liye mujhe ab tak ka kya jaanna zaroori?"** **Wahi state.**`,
    `**Asli (coin ke tareeke, A = 5, coins {1,2,5}):** **state = sirf amount: 9 tareeke (1+2+2, 2+1+2, 2+2+1 alag ginte).** **state = (kaun sa coin tak, amount): 4 tareeke (order nahi).**`,
    `**Dono sahi:** **pehla "kitne alag-alag order wale sequence", doosra "kitne alag combinations".** **Sawal padhkar chuno.**`,
    `**Sahi hai (asli):** **(index, amount) wala ways-DP brute recursion se 2000 random cases par barabar: 0 mismatch.**`,
    `**Loop kram bhi arth badalta (asli):** **A = 11, coins {1,2,5}: coin bahar wale loop se 11 (combinations); amount bahar, coin andar se 218 (orders).**`,
    `**Kam state achhi:** **state jitni chhoti, table utna chhota, time kam.**`,
    `**Zyada state ka nuksaan:** **bekaar parameter jodne se table phool jaata, par jawab galat nahi hota.**`,
    `**Kam state ka nuksaan:** **zaroori parameter chhodne se alag sawal ek ho jaate, jawab galat.**`,
    `**Transition likhna:** **state se agli states tak ka raasta; har choice ek transition.**`,
    `**Pehchan ka tareeka:** **brute recursion ke arguments dekho jo badalte hain: wahi state ke ummeedwaar.**`,
    `**Galtiyan:** (1) **Zaroori parameter chhodna (asli 9 vs 4).** (2) **Bekaar parameter jodna.** (3) **Loop kram se sawal badal dena (asli 218 vs 11).** (4) **State ke range ka andaza galat.** (5) **Do alag sawalon ko ek maan lena.** (6) **State likhe bina table banana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// ways to make A=5 with {1,2,5}: state=amount only -> 9 (orders) ; state=(coin idx, amount) -> 4 (combinations)
// A=11 {1,2,5}: coin-outer loop = 11 combinations ; amount-outer, coin-inner = 218 orders
// (idx, amount) ways-DP vs brute 2000 : mismatch 0

vector<long long> ways(A + 1, 0); ways[0] = 1;
for (int c : coins)                       // coin bahar: combinations
    for (int a = c; a <= A; a++)
        ways[a] += ways[a - c];`, note:NOTE},
  mistakes:[
    `**State me coin index na rakhna jab combinations chahiye.** Asli me A = 5 par 4 ki jagah 9 aaya (orders ginte).`,
    `**Loop ka kram dhyan se na chunna.** Asli A = 11 par coin bahar wale loop se 11, amount bahar wale se 218.`],
  quiz:[
    {q:`State kya hoti hai?`, a:`**Wo minimal jaankari jo ek subproblem ko poori tarah pehchaan de.**`},
    {q:`Combinations aur orders ka fark DP me?`, a:`**Combinations me coin index state/loop bahar; orders me sirf amount.**`}],
  recap:`State = pehchaan, poochho, asli 9 vs 4, dono sahi, sahi (asli), loop kram (asli), kam state, zyada, kam ka nuksaan, transition, pehchan, galtiyan.`,
  can:[`Kisi sawal ki state likh sakte ho.`, `Zaroori aur bekaar parameter me fark kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
