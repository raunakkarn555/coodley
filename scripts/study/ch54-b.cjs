// Stage 4.3 · Chapter c4-3-4 Linked Lists · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; hops/steps ki ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'reverse-linked-list-iterative-3-pointers-prev-curr-next-recursive', icon:'repeat', title:'Reverse linked list — iterative (3 pointers: prev, curr, next), recursive',
  hook:`List ko ulta karna = **har node ka next ulta kar do.** Jaise **rail ke dibbe: har dibba ab pichhle dibbe se jude.** Asli me **iterative n=40 lakh par 20.42 ms**; aur **recursive version 8 MB stack me: -O0 par 1,70,000 chala, 1,90,000 par segfault; -O2 par 5,00,000 chala, 10,00,000 par segfault.**`,
  points:[
    `**Idea:** **1 -> 2 -> 3 -> null ko null <- 1 <- 2 <- 3 banana.** **Har node ka next uske pichhle node ko dikhaye.** **Naya head = purana aakhri node.**`,
    `**Iterative (3 pointers):** [[Node* prev = nullptr; while (curr) { Node* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; } return prev;]] **Pehle nxt me agla bachao (warna kho jaata), phir link ulta, phir prev aur curr aage.**`,
    `**Asli iterative:** **n=10 lakh: 4.35 ms; 20 lakh: 8.75; 40 lakh: 20.42 ms.** **Natija sahi (naya head = n-1).** **O(n) time, O(1) space.**`,
    `**Recursive:** [[if (!h || !h->next) return h; Node* r = rev(h->next); h->next->next = h; h->next = nullptr; return r;]] **Pehle baaki ulta, phir "h ke agle ka next = h".** **Asli: 1..5 -> 5 4 3 2 1.**`,
    `**Recursive ka kharcha:** **O(n) call stack.** **Asli (8 MB stack): -O0 par n=1,70,000 chala, n=1,90,000 par segfault.** **-O2 par n=5,00,000 chala, n=10,00,000 par segfault.** **Frame ka size compiler par nirbhar, isliye seema badalti.** **Lambi list par iterative hi lo.**`,
    `**Khali aur ek node:** **khali par null; ek node par wahi.** **Asli: khali list ka ulta null.**`,
    `**Reverse between m..n:** **m-1 tak chalo, phir (n - m) baar "agla node nikaal kar aage lagao" (front insertion).** **Asli: 1..5 me 2..4 ulta -> 1 4 3 2 5.**`,
    `**Reverse in k-group:** **k node mile to unhe ulta karke aage ki list se jodo; k se kam bache to jaisa hai.** **Asli: 1..5, k=2 -> 2 1 4 3 5.**`,
    `**Palindrome list:** **beech dhoondo (slow/fast), doosra aadha ulta, dono aadhe milao.** **O(n), O(1).** **Asli: 1,2,2,1 haan; 1,2 nahi; 1,2,3,2,1 haan; 3000 random me "vector ulta barabar?" se 0 mismatch.**`,
    `**Kab kaam:** **Add Two Numbers II, Palindrome List, Reorder List, Rotate List, Swap Nodes in Pairs, K-group.** **"Ulta chahiye" ya "peeche se kaam" ho to.**`,
    `**Pointer ka dhyan:** **curr->next badalne se pehle agla bachana zaroori.** **Ant me original head ka next null ho jaata (recursive me h->next = nullptr).**`,
    `**Doubly list me:** **prev aur next swap karte jao.**`,
    `**Galtiyan:** (1) **Agla node bachaye bina next badalna (list kho gayi).** (2) **Recursive me h->next = nullptr bhoolna (cycle ban jaata).** (3) **Lambi list par recursion (segfault).** (4) **Khali/ek node ka base case.** (5) **Naya head ki jagah purana head return.** (6) **k-group me aakhri chhote group ko ulta kar dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// reverse iterative : n=1e6 4.35 ms ; 2e6 8.75 ms ; 4e6 20.42 ms
// recursive 1..5 -> 5 4 3 2 1 ; between 2..4 of 1..5 -> 1 4 3 2 5 ; k=2 groups -> 2 1 4 3 5
// recursive depth (8 MB stack): -O0 : 170000 ok, 190000 segfault ; -O2 : 500000 ok, 1000000 segfault
// palindrome list 1,2,2,1=1 1,2=0 1,2,3,2,1=1 ; random 3000: 0 mismatch

Node* reverseIter(Node* curr) {
    Node* prev = nullptr;
    while (curr) { Node* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }
    return prev;
}
Node* reverseRec(Node* h) {
    if (!h || !h->next) return h;
    Node* r = reverseRec(h->next);
    h->next->next = h; h->next = nullptr;
    return r;
}`, note:NOTE},
  mistakes:[
    `**Agla node bachaye bina curr->next badalna.** Phir aage ki list ka pata kho jaata; pehle Node* nxt = curr->next.`,
    `**Lambi list par recursive reverse.** Asli me 8 MB stack par -O2 me bhi 10 lakh nodes par segfault aaya; iterative O(1) space hai.`],
  quiz:[
    {q:`Iterative reverse ke teen pointer aur complexity?`, a:`**prev, curr, nxt; O(n) time, O(1) space.** Asli 40 lakh par 20.42 ms.`},
    {q:`Recursive reverse ka kharcha?`, a:`**O(n) call stack;** asli 8 MB par -O0 me ~1.9 lakh par aur -O2 me 10 lakh par segfault.`}],
  recap:`Idea, iterative, asli iterative, recursive, recursive ka kharcha (asli), khali/ek node, between m..n, k-group, palindrome, kab kaam, pointer dhyan, doubly, galtiyan.`,
  can:[`List ko iterative aur recursive dono tareeke se ulta kar sakte ho.`, `Recursive ki stack seema asli ginti ke saath bata sakte ho.`]},

{ i:4, slug:'detect-cycle-floyd-s-slow-fast-pointers-find-cycle-start', icon:'ffwd', title:"Detect cycle — Floyd's (slow/fast pointers), find cycle start",
  hook:`Cycle = **list ka aakhri node wapas kisi pehle node par ja jude.** Floyd ka tareeka: **slow ek kadam, fast do kadam; cycle ho to dono kahin mil jaate.** Jaise **gol track par do daudne wale: tez wala dheeme ko pichhe se pakad leta.** Asli me **10 lakh nodes, cycle 5 lakh par: 5,00,000 kadam me mile, shuru sahi (500000), cycle ki lambai 5,00,000**; **5000 random list me 0 galat.**`,
  points:[
    `**Problem:** **list me cycle hai? aur hai to kahan shuru?** **Seedhi chalne se infinite loop.**`,
    `**Hash set tareeka:** **dekhe hue node ka pata set me; dobara dikha to cycle (aur wahi shuru).** **O(n) time, O(n) space.**`,
    `**Floyd (O(1) space):** [[s = f = head; while (f && f->next) { s = s->next; f = f->next->next; if (s == f) return true; } return false;]]`,
    `**Kyon milenge:** **cycle ke andar fast, slow se har step 1 jagah paas aata (relative speed 1).** **Isliye gap 0 par pahunchta, kood nahi sakta.**`,
    `**Asli (n = 10 lakh):** **cycle 5,00,000 par: mile 5,00,000 kadam me; cycle 0 par (poori list gol): 10,00,000 kadam; cycle 9,99,999 par (aakhri node apne aap par): 9,99,999 kadam; cycle nahi: fast 5,00,000 kadam me null.**`,
    `**Cycle ka shuru kaise:** **mulakat ke baad ek pointer ko head par bhejo; dono ek-ek kadam chalo; jahan milein wahi shuru.** **Asli: teeno cycle ke case me shuru 500000 / 0 / 999999 sahi mila.**`,
    `**Tark (soch):** **head se shuru tak fasla = a; shuru se mulakat tak b; cycle ki lambai c.** **slow ne a + b chala; fast ne 2(a + b) = a + b + kc.** **Isse a = kc - b: yaani mulakat se (c - b) aage chalne par shuru, jo head se a chalne ke barabar.**`,
    `**Cycle ki lambai:** **mulakat ke baad ek pointer ko ghumao jab tak wapas na aaye.** **Asli: 5,00,000 / 10,00,000 / 1.**`,
    `**Jaanch (asli):** **5000 random (n 1..12, cycle-pos -1..n-1 se banayi) list: Floyd ka "hai/nahi" aur "shuru kahan" banawat se 0 galat.**`,
    `**Slow=fast se shuru karne ka dhyan:** **dono head se; while me pehle check, phir move, phir tulna.** **Mulakat tulna move ke BAAD (shuru me dono barabar).**`,
    `**Aur isi trick ke sawal:** **Happy Number (pichhle chapter), Find the Duplicate Number (array ko list maano), Linked List Cycle II.**`,
    `**Galtiyan:** (1) **f->next null check bhoolna (crash).** (2) **Tulna loop se pehle karna (shuru me hi barabar).** (3) **Shuru dhoondte waqt fast ko bhi dono kadam chalana.** (4) **Hash set me value rakhna, node ka pata nahi (duplicate values par galat).** (5) **Cycle ke bina list par infinite loop.** (6) **Tark ke bina yaad rakhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n = 1,000,000 nodes
// cycle-at 500000 : detected, steps 500000, start 500000, len 500000
// cycle-at 0      : detected, steps 1000000, start 0, len 1000000
// cycle-at 999999 : detected, steps 999999, start 999999, len 1
// no cycle        : not detected, steps 500000
// random 5000 (known construction) : detect + start mismatches = 0

Node *s = head, *f = head;
bool cyc = false;
while (f && f->next) { s = s->next; f = f->next->next; if (s == f) { cyc = true; break; } }
if (cyc) {
    Node* p = head;
    while (p != s) { p = p->next; s = s->next; }   // p = cycle ka shuru
}`, note:NOTE},
  mistakes:[
    `**while me f->next ka null check bhoolna.** Cycle-rahit list me f->next->next par null dereference crash dega; f aur f->next dono check karo.`,
    `**Cycle ka shuru dhoondte waqt bhi fast ko do kadam chalana.** Doosre phase me dono ek-ek kadam chalte hain (head se aur mulakat se).`],
  quiz:[
    {q:`Floyd cycle detection ki space aur time?`, a:`**O(1) space, O(n) time.** Asli 10 lakh nodes par 5,00,000 se 10,00,000 kadam.`},
    {q:`Cycle ka shuru kaise milta?`, a:`**Mulakat ke baad ek pointer head par; dono ek-ek kadam; milne ki jagah shuru.** Asli teeno case me sahi.`}],
  recap:`Problem, hash set, Floyd, kyon milenge, asli kadam, shuru kaise, tark, cycle ki lambai, jaanch, tulna ka kram, aur sawal, galtiyan.`,
  can:[`Floyd se cycle aur uska shuru dhoondh sakte ho.`, `Shuru wale step ka tark samjha sakte ho.`]},

{ i:5, slug:'find-middle-slow-fast-pointers-fast-moves-2-slow-moves-1', icon:'target', title:'Find middle — slow/fast pointers (fast moves 2, slow moves 1)',
  hook:`Beech ka node = **jab tez wala aakhir par, dheema beech par.** Jaise **do bachche: ek double speed se bhaage, jab wo daud ke ant par to dheema aadhe raaste par.** Asli me **10,00,001 nodes: slow/fast 5,00,000 hops me beech (500000); do-pass (ginti + aadhe tak) 15,00,001 hops.**`,
  points:[
    `**Do-pass tareeka:** **(1) lambai L ginti; (2) L/2 kadam chalo.** **Hops ~1.5 L.**`,
    `**Slow/fast ek pass:** [[Node *s = head, *f = head; while (f && f->next) { s = s->next; f = f->next->next; } return s;]] **Fast ke aakhir par pahunchte hi slow beech.** **Hops ~L/2.**`,
    `**Asli (n=10,00,001):** **slow/fast: 5,00,000 hops, beech = 500000.** **do-pass: 15,00,001 hops, beech = 500000 (barabar).**`,
    `**Do beech (even length):** **n=4 (1,2,3,4): yeh code doosra beech (3) deta.** **Asli n=1..6 par doosra beech: 1, 2, 2, 3, 3, 4.** **Pehla beech chahiye (n=4 par 2) to while me f->next->next check:** [[while (f->next && f->next->next)]]. **Asli pehla beech: 1, 1, 2, 2, 3, 3.**`,
    `**Kyon (soch):** **fast ki chaal slow se dugni, isliye jab fast L par, slow L/2 par.**`,
    `**Sawal me kaun sa beech maanga:** **LeetCode "Middle of the Linked List" me doosra (even par).** **Merge sort me list todne ke liye pehla beech (aage ka hissa null se kaatne ke liye).**`,
    `**Upyog:** **Palindrome list (beech se ulta), Merge Sort on list, Reorder List, Convert Sorted List to BST.**`,
    `**Merge sort on list (asli):** **n=10 lakh random list: 287.2 ms (sahi sorted); vector par std::sort 61.2 ms.** **List merge sort O(n log n), O(log n) recursion stack, par cache ki wajah se dheema.**`,
    `**Aakhir se k-wala (gap technique):** **fast ko k aage; saath chalo.** **Pichhle page me.**`,
    `**Edge:** **khali (null), ek node (wahi), do node.**`,
    `**Galtiyan:** (1) **Pehla/doosra beech ka galat chunaav (even par).** (2) **f null check me f->next bhoolna.** (3) **Do-pass me L/2 ki off-by-one.** (4) **Khali list par head->next.** (5) **Merge sort me beech par list kaatna bhoolna (infinite recursion).** (6) **List merge sort ko vector sort jitna tez maanna (asli 287 vs 61 ms).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1,000,001 : slow/fast hops 500,000 mid=500000 | two-pass hops 1,500,001 mid=500000
// second middle (yeh code) n=1..6 : 1 2 2 3 3 4 ; first middle : 1 1 2 2 3 3
// merge sort on list n=1e6 : 287.2 ms ; std::sort (vector) 61.2 ms

Node *s = head, *f = head;
while (f && f->next) { s = s->next; f = f->next->next; }      // doosra beech
// pehla beech: while (f->next && f->next->next) { ... }

// merge sort (list)
Node* sortList(Node* h) {
    if (!h || !h->next) return h;
    Node *s = h, *f = h->next;
    while (f && f->next) { s = s->next; f = f->next->next; }
    Node* m = s->next; s->next = nullptr;                      // list kaato
    return mergeTwo(sortList(h), sortList(m));
}`, note:NOTE},
  mistakes:[
    `**Even length par pehla ya doosra beech galat chunna.** Asli me 1..4 par normal code 3 (doosra) deta hai, pehla (2) chahiye to while me f->next->next check lagao.`,
    `**List ko merge sort me beech par kaatna bhool jaana.** s->next = nullptr na karne se dono aadhe jude rehte aur recursion kabhi nahi rukti.`],
  quiz:[
    {q:`Slow/fast se beech kyon milta?`, a:`**Fast ki chaal dugni: fast aakhir par to slow beech par.** Asli 10,00,001 nodes par 5,00,000 hops, do-pass 15,00,001.`},
    {q:`Even length par kaun sa beech milta?`, a:`**Normal while (f && f->next) doosra beech deta (n=4 par 3);** pehla chahiye to f->next && f->next->next.`}],
  recap:`Do-pass, slow/fast, asli, do beech, kyon, kaun sa beech, upyog, merge sort (asli), gap technique, edge, galtiyan.`,
  can:[`Slow/fast se beech (pehla ya doosra) nikaal sakte ho.`, `List merge sort ka dhaancha bata sakte ho.`]},
];
