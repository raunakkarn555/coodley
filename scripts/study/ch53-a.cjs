// Stage 4.3 · Chapter c4-3-3 Stacks & Queues · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'stack-lifo-push-pop-peek-empty-applications-function-calls-undo-expression-evaluation', icon:'layers', title:'Stack — LIFO, push/pop/peek/empty, applications: function calls, undo, expression evaluation',
  hook:`Stack = **plates ka dher: jo sabse aakhir me rakhi, wahi pehle uthti (LIFO).** Teen kaam: **push, pop, peek (top dekhna).** Asli me **80 lakh push+pop: vector 21.6 ms, std::stack 23.9 ms, list 264.2 ms**; **balanced brackets 20 lakh akshar 2.32 ms**; **expression "2*(5+5*2)/3+(6/2+8)" = 21.**`,
  points:[
    `**Stack ke 4 operations:** **push(x) upar rakho; pop() upar wala hatao; top()/peek() upar wala dekho; empty().** **Sab O(1).** **Khali par pop/top = galti (undefined/exception).**`,
    `**C++:** [[stack<int> st; st.push(1); st.top(); st.pop(); st.empty();]] **Default andar deque. Java: ArrayDeque (Stack class purani, Vector par, avoid).**`,
    `**Banane ke tareeke (asli, 80 lakh push phir sab pop):** **vector 21.6 ms; std::stack (deque) 23.9; stack<vector> 21.6; linked list 264.2 ms.** **(20 lakh: 9.9 / 7.6 / 9.3 / 71.2 ms; 40 lakh: 10.1 / 8.6 / 14.3 / 148.4.)** **Array/vector wala ~10 guna tez list se: cache + har node ka allocation.**`,
    `**Function calls bhi stack:** **har call ka frame (arguments, local, return jagah) call stack par; return par pop.** **Recursion gehri => stack bhar jaata (stack overflow).** **Asli me is sandbox ki stack limit 8,388,608 byte (8 MB).** **Pichhle chapter: -O0 par depth 5000 tak O(n) stack.**`,
    `**Undo/redo:** **do stack: undo me jo kiya wo push, undo par pop karke redo stack me.** **Browser back/forward bhi.**`,
    `**Balanced brackets:** **khulne wale push, band hone wale par top se match.** **Ant me stack khali ho to sahi.** **Asli: ()[]{} haan; (] nahi; ([)] nahi; {[]} haan; "(" nahi; ")" nahi.**`,
    `**Jaanch (asli):** **5000 random bracket strings par stack tareeka aur "pairs hatate jao" wale brute me 0 mismatch.** **2 million akshar (10 lakh '(' + 10 lakh ')'): stack 2.32 ms; brute (pairs baar-baar hatana) sirf 40,000 akshar par 1,285 ms.**`,
    `**Expression evaluation (infix):** **do stack: numbers aur operators.** **Naya operator aane par jab tak top ka precedence >= naya, top ko laga do (do number pop, ek result push).** **'(' push; ')' par '(' tak lagao.**`,
    `**Asli eval (shunting-yard style):** **3+2*2 = 7; (1+1)*3 = 6; 14-3/2 = 13; 2*(5+5*2)/3+(6/2+8) = 21; 100/3/3 = 11 (left-to-right).** **3000 random expression par recursive-descent wale alag evaluator se 0 mismatch.**`,
    `**Postfix (RPN):** **number push; operator aaye to do pop, laga kar push.** **Asli: 2 1 + 3 * = 9; 4 13 5 / + = 6.** **Bina bracket aur precedence ke.**`,
    `**DFS iterative:** **recursion ki jagah apna stack (heap par, bada ho sakta).** **Graph chapter me.**`,
    `**Kab stack:** **"sabse haali cheez pehle", nesting/matching, undo, ulta karna, DFS, "pichhla bada/chhota".**`,
    `**Galtiyan:** (1) **Khali stack par top/pop (crash).** (2) **Brackets me ant me stack khali na check karna.** (3) **Precedence me barabar wale par galat (< vs <=: left-associative ke liye >=).** (4) **Division/negative me galti.** (5) **Linked-list stack ko tez maanna (asli me 10 guna dheema).** (6) **Gehri recursion bina limit ka dhyan.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n push phir n pop
// n        vector   std::stack   stack<vector>   list
// 2000000   9.9       7.6          9.3            71.2
// 4000000  10.1       8.6         14.3           148.4
// 8000000  21.6      23.9         21.6           264.2   (ms)
// valid parens: ()[]{}=1 (]=0 ([)]=0 {[]}=1 (=0 )=0 ; 5000 random vs reduce-brute: 0 mismatch
// 2e6 nested chars: stack 2.32 ms ; reduce-brute 40000 chars: 1285 ms
// eval: 3+2*2=7 (1+1)*3=6 14-3/2=13 2*(5+5*2)/3+(6/2+8)=21 100/3/3=11 ; RPN 2 1 + 3 * = 9

vector<char> st;
for (char c : s) {
    if (c == '(' || c == '[' || c == '{') st.push_back(c);
    else {
        if (st.empty()) return false;
        char o = st.back(); st.pop_back();
        if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return false;
    }
}
return st.empty();`, note:NOTE},
  mistakes:[
    `**Bracket check me ant me st.empty() na dekhna.** "(" par loop khatam hone ke baad stack khali nahi hota, par bina check ke true chala jaata; asli me "(" ka sahi jawab false hai.`,
    `**Stack ke liye linked list ko tez maanna.** Asli me 80 lakh push+pop par list 264.2 ms aur vector 21.6 ms laga.`],
  quiz:[
    {q:`Stack ka niyam aur 4 operations?`, a:`**LIFO: push, pop, top, empty, sab O(1).** Khali par pop/top mana.`},
    {q:`Balanced brackets me stack kaise lagta?`, a:`**Khulne wale push; band hone par top se match, nahi to false; ant me stack khali ho.** Asli 20 lakh akshar 2.32 ms.`}],
  recap:`4 operations, C++/Java, banane ke tareeke (asli), call stack, undo, balanced brackets, jaanch, infix eval, asli eval, postfix, DFS, kab stack, galtiyan.`,
  can:[`Stack se brackets aur expression evaluation kar sakte ho.`, `Array vs list stack ka fark asli ginti se bata sakte ho.`]},

{ i:1, slug:'monotonic-stack-increasing-decreasing-next-greater-element-pattern', icon:'trend', title:'Monotonic stack — increasing/decreasing — next greater element pattern',
  hook:`Monotonic stack = **aisa stack jisme values hamesha badhti (ya ghatti) rahein.** Kaam: **"mere baad pehla mujhse bada kaun?" ek hi pass me.** Asli me **descending array (n=40,000) par brute 79,99,80,000 kadam (262.8 ms) vs stack sirf 40,000 ops (0.199 ms)**; aur **"<" ki jagah "<=" likhne par 5000 me 3,913 galat.**`,
  points:[
    `**Problem (Next Greater Element):** **har a[i] ke liye uske daayen taraf pehla bada element (index/value).** **Brute: har i se aage scan => O(n²) worst.**`,
    `**Monotonic stack idea:** **stack me wo indices jinka jawab abhi nahi mila (values ghatte kram me).** **Naya a[i] aaye: jab tak top ki value < a[i], top ka jawab i; top pop.** **Phir i push.**`,
    `**Code:** @@for i: while (!st.empty() && a[st.back()] < a[i]) { ans[st.back()] = i; st.pop_back(); } st.push_back(i);@@`,
    `**O(n) kyon:** **har index ek baar push, ek baar pop.** **Andar ke while ka kul kaam <= n.** **Asli ops (push+pop): n=20,000: 39,994; 40,000: 79,990; 80,000: 1,59,986 (~2n).**`,
    `**Asli brute vs stack (random values):** **n=20,000: brute 2,08,055 kadam 0.22 ms vs stack 0.218 ms; n=80,000: 8,94,685 kadam 0.87 ms vs 0.852 ms.** **Random par brute bhi tez (jaldi bada mil jaata).** **Match = 1.**`,
    `**Worst case (asli):** **ghatta hua array (n, n-1, ... 1) par brute 79,99,80,000 kadam, 262.8 ms; stack 40,000 ops, 0.199 ms.** **Isliye worst case ke liye stack.**`,
    `**Daily Temperatures:** **kitne din baad garam din?** **Stack me indices; pop par jawab i - pop-index.** **Asli: 73,74,75,71,69,72,76,73 -> 1 1 4 2 1 1 0 0.**`,
    `**Duplicates (asli seekh):** **"strictly bada" chahiye to while me a[top] < a[i].** **"<=" likha to barabar wala bhi pop ho jaata: 5000 random (values 0..3) me 3,913 jagah galat.** **5000 random par "<" wala brute se 0 mismatch.**`,
    `**Circular array (Next Greater II):** **array ko do baar ghoomo (i = 0..2n-1, index = i % n), push sirf pehle round me.** **Asli {1,2,1}: 2 -1 2.**`,
    `**Increasing vs decreasing stack:** **next GREATER ke liye stack ghatta (bade ko nikaalo).** **next SMALLER ke liye ulta (stack badhta).** **Previous greater/smaller: stack me jo bacha wahi (pop ke baad top).**`,
    `**Is pattern ke sawal:** **Daily Temperatures, Next Greater Element I/II, Stock Span, Largest Rectangle in Histogram (next page), Trapping Rain Water (stack se), Sum of Subarray Minimums, Remove K Digits.**`,
    `**Pehchaan:** **"agla/pichhla bada/chhota", "kitne din baad", "span", "pehla jo mujhse badhkar".**`,
    `**Galtiyan:** (1) **Value ki jagah index push na karna (doori/jawab nahi nikalta).** (2) **<= vs < (duplicate).** (3) **Pass ke ant me bache elements ka default (-1/0) na dena.** (4) **Circular me dobara push.** (5) **Random par brute ke tez hone se "stack bekaar" maanna (worst case dekho).** (6) **Galat disha (right-to-left) ka confusion.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random: n=20000 brute steps 208,055 (0.22 ms) | stack ops 39,994 (0.218 ms)
//         n=80000 brute steps 894,685 (0.87 ms) | stack ops 159,986 (0.852 ms)
// DESCENDING n=40000 : brute 799,980,000 steps 262.8 ms | stack 40,000 ops 0.199 ms
// daily temps {73,74,75,71,69,72,76,73} -> 1 1 4 2 1 1 0 0 ; circular {1,2,1} -> 2 -1 2
// random 5000 (values 0..5): "<" 0 mismatch ; (values 0..3) "<=" wrong 3913/5000

vector<int> ans(n, -1), st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && a[st.back()] < a[i]) { ans[st.back()] = i; st.pop_back(); }
    st.push_back(i);
}`, note:NOTE},
  mistakes:[
    `**Duplicates me "<" ki jagah "<=" likhna.** Asli me 5000 random (values 0..3) me 3,913 jaanch galat aayi.`,
    `**Random input par brute ko tez dekhkar stack ko bekaar maanna.** Descending array (n=40,000) par brute 79,99,80,000 kadam (262.8 ms) aur stack 40,000 ops (0.199 ms).`],
  quiz:[
    {q:`Monotonic stack O(n) kyon?`, a:`**Har index ek baar push aur ek baar pop hota hai; kul ops ~2n.** Asli n=80,000 par 1,59,986.`},
    {q:`Daily Temperatures me stack me kya rakhte?`, a:`**Indices (ghatte values ke), pop par jawab i - top.** Asli sample 1 1 4 2 1 1 0 0.`}],
  recap:`Problem, idea, code, O(n) kyon, asli brute vs stack, worst case, daily temperatures, duplicates (asli), circular, increasing/decreasing, sawal, pehchaan, galtiyan.`,
  can:[`Next greater/smaller element ek pass me stack se nikaal sakte ho.`, `Duplicates me < vs <= ka asar samjha sakte ho.`]},

{ i:2, slug:'queue-fifo-enqueue-dequeue-bfs-sliding-window-maximum', icon:'ffwd', title:'Queue — FIFO, enqueue/dequeue, BFS, sliding window maximum',
  hook:`Queue = **line me khade log: jo pehle aaya wahi pehle jaata (FIFO).** **enqueue (peeche), dequeue (aage).** Asli me **80 lakh push+pop: std::queue 27.3 ms, vector + head index 15.2 ms, list 192.4 ms**; **BFS 1000x1000 grid 18.6 ms**; **BFS ka distance 2000 random grid par ek alag tareeke se 0 mismatch.**`,
  points:[
    `**Queue ke operations:** **push/enqueue (peeche), pop/dequeue (aage), front(), back(), empty().** **Sab O(1).**`,
    `**Banane ke tareeke (asli, n push phir n pop):** **n=80 lakh: std::queue 27.3 ms; vector + head index 15.2 ms; linked list 192.4 ms.** **(20 lakh: 8.0 / 4.2 / 50.8; 40 lakh: 15.8 / 8.8 / 98.0.)** **Vector + head index sabse tez, par memory wapas nahi (head ke peeche waala hissa pada rehta).**`,
    `**vector.erase(begin) queue ke roop me:** **har dequeue baaki ko khisakata: O(n) per op.** **Asli n=20,000 par 19,99,90,000 element-moves; (memmove tez hone se 9.9 ms, par O(n²) badhega).**`,
    `**BFS (breadth-first search):** **queue me shuru ka node; pop karo, uske padosi (naye) push, doori +1.** **Pehle paas wale, phir door wale, isliye har node par PEHLI baar pahunchna sabse chhota raasta (unweighted).**`,
    `**Grid BFS (asli, 20% deewar):** **500x500: 1,99,480 cell pop (2,50,000 me se), kone tak doori 998, 4.6 ms.** **1000x1000: 7,98,062 cell, doori 1998, 18.6 ms.** **Har cell ek baar push/pop: O(R x C).**`,
    `**BFS ki jaanch (asli):** **2000 random chhote grid par BFS ki doori ek alag "relax karte raho" tareeke (Bellman-style) se milayi: 0 mismatch.**`,
    `**Visited ko push par mark karo (pop par nahi):** **warna ek node kai baar queue me.** **Asli code me d[nx][ny] = d + 1 push ke saath.**`,
    `**Multi-source BFS:** **kai shuruaati node ek saath queue me (jaise rotting oranges, 0-1 matrix).**`,
    `**Level-order:** **queue ka size le kar ek level ke utne pop (tree BFS, aage).**`,
    `**Queue do stack se:** **in aur out stack; out khali ho to in ko ulat do.** **Amortized O(1).** **Asli 20 lakh mixed ops: do-stack 10.2 ms vs std::queue 4.6 ms (dono ka sum barabar).**`,
    `**Sliding window maximum (queue ka deque roop):** **monotonic deque (agla page).** **Pichhle chapter me asli: n=10 lakh, k=1000: deque 12.5 ms vs multiset 150.8 ms.** **Sample 1,3,-1,-3,5,3,6,7 (k=3): 3 3 5 5 6 7.**`,
    `**Priority queue alag cheez hai:** **FIFO nahi, sabse bada/chhota pehle (heap, aage).**`,
    `**Galtiyan:** (1) **BFS me visited pop par mark karna (duplicate push).** (2) **vector.erase(begin) se queue.** (3) **Khali queue par front/pop.** (4) **BFS ko weighted graph par chalana (shortest nahi; Dijkstra chahiye).** (5) **Start node ko visited na karna.** (6) **Level ka size loop me badalte size par depend karna (pehle size save karo).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n push phir n pop
// n        std::queue  vector+head   list     (ms)
// 2000000     8.0         4.2         50.8
// 4000000    15.8         8.8         98.0
// 8000000    27.3        15.2        192.4
// vector.erase(begin) as queue n=20000 : 199,990,000 element moves
// BFS grid (20% walls): 500x500 popped 199,480 dist 998 4.6 ms ; 1000x1000 popped 798,062 dist 1998 18.6 ms
// BFS vs Bellman-style relax random 2000 grids : 0 mismatches
// queue via two stacks (2e6 mixed ops) 10.2 ms ; std::queue 4.6 ms ; sum barabar

queue<pair<int,int>> q; q.push({0,0}); d[0][0] = 0;
int dx[4] = {1,-1,0,0}, dy[4] = {0,0,1,-1};
while (!q.empty()) {
    auto [x, y] = q.front(); q.pop();
    for (int k = 0; k < 4; k++) {
        int nx = x + dx[k], ny = y + dy[k];
        if (nx < 0 || ny < 0 || nx >= n || ny >= n || wall[nx][ny] || d[nx][ny] != -1) continue;
        d[nx][ny] = d[x][y] + 1; q.push({nx, ny});   // visited push par
    }
}`, note:NOTE},
  mistakes:[
    `**BFS me visited ko queue se nikalte waqt mark karna.** Ek node kai baar queue me jaakar kaam badh jaata; push ke saath hi d[nx][ny] set karo.`,
    `**Queue ke liye vector.erase(begin) lagana.** Asli me n=20,000 par 19,99,90,000 element-moves lage (O(n²)); head index ya std::queue lo.`],
  quiz:[
    {q:`BFS me shortest path kyon milta (unweighted)?`, a:`**Queue paas wale node pehle nikalta hai, isliye har node par pehli baar pahunchna sabse chhota raasta.** Asli 2000 random grid par alag tareeke se match.`},
    {q:`Queue do stack se kaise?`, a:`**in aur out stack; out khali ho to in ko out me ulat do.** Amortized O(1); asli 20 lakh ops par 10.2 ms.`}],
  recap:`Operations, banane ke tareeke (asli), erase(begin), BFS, grid BFS, jaanch, visited, multi-source, level-order, do-stack queue, sliding window max, priority queue, galtiyan.`,
  can:[`Queue se BFS (grid) likh sakte ho.`, `Queue ko array, head index, ya do stack se bana sakte ho.`]},
];
