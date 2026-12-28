// Stage 4.4 · Chapter c4-4-3 Recursion & Backtracking · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O0/-O2, 2-core sandbox, 8 MB stack) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'recursion-anatomy-base-case-s-recursive-case-trust-the-recursive-definition', icon:'repeat', title:'Recursion anatomy — base case(s), recursive case, trust the recursive definition',
  hook:`Recursion = **function khud ko chhote sawal par bulaye.** Do hisse zaroori: **base case (kab rukna) aur recursive case (chhota sawal + jodna).** Jaise **do aaine ke beech khade hone par aksharon ka silsila; ek jagah rukna padta.** Asli me **bina base case ka function segfault (stack bhar gaya)**; aur **-O0 par simple sum(n) 2,56,000 gehrai tak chala, 5,12,000 par crash (8 MB stack).**`,
  points:[
    `**Base case:** **sabse chhota sawal jiska jawab seedha pata. (jaise n == 0 par sum = 0).** **Iske bina recursion kabhi nahi rukta.**`,
    `**Recursive case:** **bade sawal ko chhote sawal + ek kadam me todo.** **sum(n) = n + sum(n - 1).**`,
    `**Trust karo (leap of faith):** **maan lo sum(n - 1) sahi jawab dega; bas uske upar n jodo.** **Andar ka poora raasta socha nahi jaata; sirf base case + ek kadam sahi hona chahiye.**`,
    `**Teen sawal hamesha pucho:** **(1) base case kya? (2) har call par sawal chhota kaise hota? (3) chhote ka jawab milne par bade ka jawab kaise banega?**`,
    `**Asli: base case ke bina (noBase(n) = n + noBase(n + 1)):** **chalate hi segfault (crash code -11), stack bhar gaya.**`,
    `**Stack ki seema (asli, -O0, 8 MB stack):** **sumNon(n) = n + sumNon(n - 1): n = 2,56,000 par theek chala; n = 5,12,000 par crash.** **Yaani ~10^5 ke order ki gehrai par sankat.** **(Exact seema machine/frame size par nirbhar; verify karo.)**`,
    `**Har call ek frame leti:** **arguments, local variables, return address.** **Gehrai n to stack O(n) memory.**`,
    `**Do tarah ki recursion:** **ek call wali (linear: sum, factorial) aur kai call wali (tree: fib, subsets).** **Tree wali me kul kaam badhta (agla page).**`,
    `**Recursion vs loop:** **loop me stack nahi; recursion me kodh saaf jab sawal khud chhote sawal jaisa (tree, subsets, permutations).**`,
    `**Return value ka dhyan:** **recursive call ka jawab use karna bhoolna sabse aam bug (call kiya par return na kiya).**`,
    `**Do base case:** **kabhi ek se zyada: fib(0) aur fib(1).** **Ek hi hota to fib(1) par fib(-1) tak jaata.**`,
    `**Galtiyan:** (1) **Base case bhoolna (asli segfault).** (2) **Sawal chhota na hona (n ke bajaye n + 1).** (3) **Return bhoolna.** (4) **Bahut gehri recursion (asli 5,12,000 par crash).** (5) **Base case ki shart galat (n == 0 jab n negative aa sakta).** (6) **Andar ka poora raasta dimag me chalane ki koshish.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3, 8 MB stack
// noBase(n) = n + noBase(n+1) : segfault (rc -11)
// -O0 sumNon(n) = n + sumNon(n-1) : n=256,000 ok ; n=512,000 crash (rc -11)

long long sum(long long n) {
    if (n == 0) return 0;          // base case
    return n + sum(n - 1);         // recursive case: chhota sawal + ek kadam
}`, note:NOTE},
  mistakes:[
    `**Base case likhna bhool jaana.** Asli me bina base case ka function chalate hi segfault de gaya (rc -11).`,
    `**Bahut gehri recursion (lakhon level) bina soche.** Asli -O0 par 2,56,000 gehrai theek, 5,12,000 par crash; loop ya iterative stack lo.`],
  quiz:[
    {q:`Recursion ke do zaroori hisse?`, a:`**Base case (kab rukna) aur recursive case (chhota sawal).**`},
    {q:`"Trust the recursion" ka matlab?`, a:`**Maan lo chhote sawal ka jawab sahi milega; bas us par bade ka ek kadam sahi karo.**`}],
  recap:`Base case, recursive case, trust, teen sawal, bina base case (asli), stack seema (asli), frame, do tarah, loop se tulna, return, do base case, galtiyan.`,
  can:[`Kisi bhi recursion ke base case aur recursive case pehchan sakte ho.`, `Stack ki seema aur uske khatre bata sakte ho.`]},

{ i:1, slug:'recursion-tree-visualize-calls-identify-overlapping-subproblems', icon:'tree', title:'Recursion tree — visualize calls, identify overlapping subproblems',
  hook:`Har call ek node, har recursive call ek bachcha: **recursion tree.** Isse **kul kaam dikhta aur dohraye hue sawal (overlapping subproblems) pakde jaate.** Asli me **fib(30) me 26,92,537 calls, fib(35) me 2,98,60,703, fib(40) me 33,11,60,281 (197.6 ms)**; **memo lagane par sirf 79 calls (0.0015 ms).**`,
  points:[
    `**Tree banana:** **root = pehla call. Har recursive call us node ka bachcha.** **Patte = base case.**`,
    `**Kul kaam = nodes ki ginti (aur har node ka kaam).**`,
    `**fib ka tree:** **fib(n) ke bachche fib(n-1) aur fib(n-2).** **Har level lagbhag double: ~2^n nodes.**`,
    `**Asli naive calls:** **fib(10) = 177, fib(20) = 21,891, fib(30) = 26,92,537, fib(35) = 2,98,60,703.** **Formula: calls = 2 * fib(n + 1) - 1 (fib(30): 2 * 13,46,269 - 1 = 26,92,537 sahi).**`,
    `**Asli time (fib(40)):** **naive 197.6 ms, 33,11,60,281 calls.**`,
    `**Overlapping subproblems:** **fib(5) me fib(3) do baar, fib(2) teen baar...** **Tree me ek hi sawal kai jagah.**`,
    `**Memoization:** **jawab dictionary/array me rakho; dobara aaye to seedha lautao.** **Asli: fib(40) memo se sirf 79 calls (2n - 1 ke aas-paas), 0.0015 ms; jawab barabar.**`,
    `**Distinct subproblems:** **fib me sirf n + 1 (fib(0)..fib(n)).** **Naive 2^n, memo O(n).**`,
    `**Tree ki gehrai:** **max recursion stack = tree ki height (fib me n).** **Kul calls bahut par stack sirf n.**`,
    `**Kab overlap nahi:** **subsets/permutations ke tree me har node alag state; yahan memo bekar, tree poora ginna padta (backtracking).**`,
    `**Tree se complexity:** **branching factor b, gehrai d: ~b^d nodes (agar har node par constant kaam).**`,
    `**Galtiyan:** (1) **Overlap ko bina pakde naive recursion (asli fib(40) par 33 crore calls).** (2) **Memo jahan overlap nahi, wahan lagana.** (3) **Memo key me poora state na rakhna.** (4) **Memo array ka size galat.** (5) **Stack depth ko kul calls samajhna.** (6) **Calls ki ginti ka formula galat.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// naive fib calls : fib(10)=177 | fib(20)=21,891 | fib(30)=2,692,537 | fib(35)=29,860,703 ; calls = 2*fib(n+1)-1
// fib(40) : naive 197.6 ms (331,160,281 calls) | memo 0.0015 ms (79 calls) ; equal

long long memo[100];                     // -1 se bharo
long long fib(int n) {
    if (n < 2) return n;
    if (memo[n] >= 0) return memo[n];    // dohraya hua sawal: seedha lautao
    return memo[n] = fib(n - 1) + fib(n - 2);
}`, note:NOTE},
  mistakes:[
    `**Overlapping subproblems ko pakde bina naive recursion.** Asli fib(40) par 33,11,60,281 calls aur 197.6 ms; memo se 79 calls aur 0.0015 ms.`,
    `**Subsets/permutations jaise (overlap-rahit) tree par memo lagane ki koshish.** Wahan har node alag state; poora tree ginna hi padta, memo ka fayda nahi.`],
  quiz:[
    {q:`fib(30) me kitni calls (naive)?`, a:`**26,92,537 (= 2 * fib(31) - 1).**`},
    {q:`Memo se fib(40) kitni calls?`, a:`**79; kyunki distinct subproblems sirf n + 1.**`}],
  recap:`Tree, kul kaam, fib tree, asli calls, asli time, overlap, memo, distinct subproblems, gehrai, kab overlap nahi, complexity, galtiyan.`,
  can:[`Recursion tree banakar kul calls ka andaza laga sakte ho.`, `Overlapping subproblems pehchankar memo laga sakte ho.`]},

{ i:2, slug:'tail-recursion-last-call-is-the-recursive-call-can-be-optimized-by-compiler', icon:'zap', title:'Tail recursion — last call is the recursive call — can be optimized by compiler',
  hook:`Tail recursion = **recursive call function ka AAKHRI kaam ho (uske baad koi jod/guna nahi).** Tab compiler use **loop bana sakta (stack nahi)**. Asli me **-O0 par tail version bhi 5,12,000 par crash**; **-O2 par sumNon aur sumTail dono 1,04,85,76,000 (~1 arab) gehrai par bhi chale**, par ye compiler/flags par nirbhar, isliye bharosa mat karo.`,
  points:[
    `**Non-tail:** [[return n + sum(n - 1);]] **call ke baad jodna baaki: frame ruki rehti.**`,
    `**Tail:** [[return sumTail(n - 1, acc + n);]] **call ke baad kuch nahi; jawab accumulator (acc) me chal raha.**`,
    `**Accumulator trick:** **jodne wala kaam argument me daal do: acc + n.** **Base case par acc lautao.**`,
    `**Compiler optimization (TCO):** **tail call ko jump bana deta, frame reuse.** **Stack O(1).**`,
    `**Asli -O0:** **sumNon aur sumTail dono n = 2,56,000 par theek, 5,12,000 par crash (rc -11).** **Bina optimization ke tail form ka fayda nahi.**`,
    `**Asli -O2:** **dono n = 1,04,85,76,000 (~1 arab) par bhi chale, crash nahi.** **(Compiler ne non-tail sum ko bhi loop bana diya, kyunki jodna associative hai; ye aam guarantee nahi.)**`,
    `**Guarantee nahi:** **C++ standard TCO ki guarantee nahi deta.** **Java aur Python TCO nahi karte (standard behavior; verify karo, yahan nahi chalaya).** **Kuch language (Scheme, Haskell) karte.**`,
    `**Sikh:** **gehri recursion me tail form par bharosa mat karo; loop likho ya iterative stack.**`,
    `**Tail ko loop me badalna:** [[while (n > 0) { acc += n; n--; }]] **mechanical: argument = loop variable.**`,
    `**Kaun si recursions tail nahi ban sakti:** **fib(n - 1) + fib(n - 2) (do call, jodna baad me); tree traversal (do taraf).**`,
    `**Debug:** **tail call me stack trace chhoti dikhti (frame reuse)** **(optimization ka asar).**`,
    `**Galtiyan:** (1) **Maan lena ki tail form likhne se stack bachega (asli -O0 par crash).** (2) **Accumulator initial value galat.** (3) **Do call wali recursion ko tail samajhna.** (4) **Java/Python me TCO ki ummeed.** (5) **Optimization flags par nirbhar code.** (6) **Loop se saaf hone par bhi recursion thopna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 (8 MB stack)
// -O0 : sumNon and sumTail both ok at n=256,000, crash at n=512,000
// -O2 : both ok even at n=1,048,576,000 (compiler made them loops; not guaranteed)

long long sumNon(long long n)               { return n == 0 ? 0 : n + sumNon(n - 1); }          // non-tail
long long sumTail(long long n, long long acc) { return n == 0 ? acc : sumTail(n - 1, acc + n); } // tail
// loop version
long long sumLoop(long long n) { long long acc = 0; while (n > 0) { acc += n; n--; } return acc; }`, note:NOTE},
  mistakes:[
    `**Sochna ki tail recursion likhne se stack hamesha bach jaata.** Asli -O0 par tail version bhi 5,12,000 par crash hua; C++ standard TCO guarantee nahi karta.`,
    `**Do call wali recursion (fib) ko tail samajhna.** Wahan dusre call ka jawab milne ke baad jodna padta; tail nahi.`],
  quiz:[
    {q:`Tail call kya?`, a:`**Recursive call function ka aakhri kaam; uske baad koi operation nahi.**`},
    {q:`Kya tail recursion hamesha stack bachati?`, a:`**Nahi. Compiler TCO kare tab; asli -O0 par crash hua.**`}],
  recap:`Non-tail, tail, accumulator, TCO, asli -O0, asli -O2, guarantee nahi, sikh, loop me badalna, tail nahi banne wali, debug, galtiyan.`,
  can:[`Recursion ko tail form me likh sakte ho.`, `TCO par bharosa kyon na karein, asli numbers se bata sakte ho.`]},
];
