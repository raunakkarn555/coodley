// Stage 4.3 · Chapter c4-3-4 Linked Lists · topics 6-8
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; hops/compares ki ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'merge-two-sorted-linked-lists-iterative-with-dummy-head', icon:'layers', title:'Merge two sorted linked lists — iterative with dummy head',
  hook:`Do sorted list ko ek sorted list banana = **do line ke aage-wale me se chhota chuno, line aage badhao.** **Dummy head** se shuru ka special case khatam. Asli me **40 lakh + 40 lakh nodes: 45.9 ms, 79,99,997 tulna, std::merge ke natija se barabar**; **5000 random (khali list ke saath) me 0 mismatch.**`,
  points:[
    `**Problem:** **a aur b dono sorted (badhte), unhe jodkar ek sorted list.** **Naye node nahi banane, purane nodes ke next badlo.**`,
    `**Dummy head:** [[Node d; Node* t = &d; ...; return d.next;]] **t = ab tak ki merged list ka aakhri node.** **Dummy se "pehla node kaun" ka alag if nahi.**`,
    `**Loop:** [[while (a && b) { if (b->val < a->val) { t->next = b; b = b->next; } else { t->next = a; a = a->next; } t = t->next; } t->next = a ? a : b;]] **Bacha hua hissa seedha jod do (pehle se sorted).**`,
    `**Stable:** **barabar values me a wala pehle (b->val < a->val strict).** **Merge sort ke liye zaroori.**`,
    `**Asli ginti (random 0..10 crore, dono sorted):** **n = 10 lakh + 10 lakh: 11.7 ms, 19,99,999 tulna.** **20 lakh + 20 lakh: 22.4 ms, 39,99,996.** **40 lakh + 40 lakh: 45.9 ms, 79,99,997 (~n+m).** **std::merge (vector) ke natija se barabar (match).**`,
    `**Complexity:** **O(n + m) time, O(1) extra space (links badlte hain).** **Array merge me O(n + m) space lagta.**`,
    `**Jaanch (asli):** **5000 random jodi (lambai 0..7, duplicate ke saath, khali list bhi) par merge ka natija std::merge se barabar: 0 mismatch.**`,
    `**Recursive roop:** [[if (!a) return b; if (!b) return a; if (b->val < a->val) { b->next = merge(a, b->next); return b; } a->next = merge(a->next, b); return a;]] **Chhota, par O(n + m) stack.**`,
    `**Merge Sort on list me upyog:** **beech se kaato (pichhla page), dono aadhe sort, merge.** **Asli n=10 lakh: 287.2 ms.**`,
    `**Merge K lists:** **isi ka vistaar (practice page).**`,
    `**Sorted list me duplicate hatana / union / intersection:** **isi do-pointer dhaanche.**`,
    `**Galtiyan:** (1) **Dummy head na lena (shuru ka case).** (2) **Bacha hua hissa jodna bhoolna.** (3) **Naye node banana (O(n) extra).** (4) **< vs <= se stability.** (5) **Dono null (khali) ka case.** (6) **Merge ke baad purane head (a/b) ko use karna (ab beech me).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; dono list n nodes, random values
// n (har list)   ms     compares        | std::merge se match
// 1,000,000     11.7    1,999,999       | haan
// 2,000,000     22.4    3,999,996       | haan
// 4,000,000     45.9    7,999,997       | haan
// random 5000 (khali bhi) : 0 mismatch

Node* mergeTwo(Node* a, Node* b) {
    Node d; Node* t = &d;
    while (a && b) {
        if (b->val < a->val) { t->next = b; b = b->next; }
        else                 { t->next = a; a = a->next; }
        t = t->next;
    }
    t->next = a ? a : b;
    return d.next;
}`, note:NOTE},
  mistakes:[
    `**Dummy head ke bina merge likhna.** Pehle node ke liye alag if lagta aur galti hoti; Node d; Node* t = &d; se saaf ho jaata.`,
    `**Loop ke baad bache hue hisse ko na jodna.** Ek list pehle khatam hone par doosri ka bacha hissa kho jaata; t->next = a ? a : b.`],
  quiz:[
    {q:`Merge two sorted lists ki complexity?`, a:`**O(n + m) time, O(1) extra space.** Asli 40 lakh + 40 lakh par 45.9 ms, 79,99,997 tulna.`},
    {q:`Dummy head kyon?`, a:`**Pehla node kaun, ka special case nahi; return d.next.**`}],
  recap:`Problem, dummy head, loop, stable, asli ginti, complexity, jaanch, recursive, merge sort, merge K, aur dhaanche, galtiyan.`,
  can:[`Dummy head se do sorted list ko merge kar sakte ho.`, `Merge sort on list me iska upyog bata sakte ho.`]},

{ i:7, slug:'doubly-linked-list-prev-pointer-easier-deletion-used-in-lru-cache', icon:'history', title:'Doubly linked list — prev pointer, easier deletion, used in LRU Cache',
  hook:`Doubly list = **har node me next ke saath prev bhi: aage bhi, peeche bhi.** Jaise **do-tarfa sadak.** Fayda: **node ka pata ho to usko O(1) me hata sakte.** Asli me **10 lakh ki list me 20,000 node ke delete: 0.289 ms (O(1) har)**; singly me predecessor dhoondne me **20,000 ki list me 2,000 delete par 1,91,36,632 hops (25.1 ms).**`,
  points:[
    `**Node:** [[struct DNode { int v; DNode* prev; DNode* next; };]] **Asli sizeof(DNode) = 24 byte, singly Node 16 byte.** **~1.5 guna memory.**`,
    `**Delete given node O(1):** [[if (x->prev) x->prev->next = x->next; if (x->next) x->next->prev = x->prev;]] **Dono padosi ko ek-doosre se jod do.** **Head/tail ke special case (prev ya next null).**`,
    `**Asli delete (doubly):** **10 lakh nodes ki list me random 20,000 nodes ko seedha hataya: kul 0.289 ms.**`,
    `**Singly me wahi kaam:** **node ka pata ho par pichhla nahi: head se chalkar pichhla dhoondna O(n).** **Asli: 20,000 ki list me 2,000 random delete: 1,91,36,632 hops, 25.1 ms** **(n x delete ke hisaab se).**`,
    `**Insert before/after given node:** **dono O(1) (prev bhi pata).** **Singly me before O(n).**`,
    `**Dono taraf traversal:** **peeche se bhi ghoom sakte (tail se).** **Ulta print, palindrome check (dono sire se), browser history.**`,
    `**Dummy head AUR dummy tail (sentinel):** **list hamesha kam se kam do node: head<->tail.** **Insert/delete me null check khatam.** **LRU me yehi.**`,
    `**LRU Cache me:** **hash map (key -> node) + doubly list (use ka kram).** **Kisi node ko beech se nikaal kar aage lana O(1) isliye ki prev pata.** **Pichhle chapter ka asli: cap=4000, 2 lakh requests: 9.4 ms vs naive 518.4 ms.**`,
    `**Doosre upyog:** **Deque (list roop me), text editor ka cursor, undo/redo, OS ki process list (kernel lists, docs).**`,
    `**Kharcha:** **extra pointer (memory), aur har insert/delete me do-do link badalne (galti ka mauka).** **Java LinkedList doubly hai (par aksar ArrayList/ArrayDeque behtar).**`,
    `**Singly ka trick vs doubly:** **singly me "agle ki value copy" trick sirf kuch case me (aakhri par nahi).** **Doubly me seedha saaf.**`,
    `**Galtiyan:** (1) **Delete me ek hi taraf ka link badalna (prev ya next chhoot jaana).** (2) **Head/tail par null prev/next ka case.** (3) **Insert me chaar link me se kuch chhodna.** (4) **Memory free bhoolna.** (5) **Singly kaafi ho to bhi doubly.** (6) **Sentinel ke bina null checks ka jangal.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sizeof(DNode)=24 ; sizeof(singly Node)=16
// doubly : 10 lakh list, 20000 random deletes (given node) 0.289 ms
// singly : 20000 list, 2000 random deletes (predecessor scan) hops 19,136,632, 25.1 ms

struct DNode { int v; DNode *prev, *next; };

void removeNode(DNode* x) {                 // O(1)
    if (x->prev) x->prev->next = x->next;
    if (x->next) x->next->prev = x->prev;
    delete x;
}
void insertAfter(DNode* p, DNode* x) {      // O(1)
    x->prev = p; x->next = p->next;
    if (p->next) p->next->prev = x;
    p->next = x;
}`, note:NOTE},
  mistakes:[
    `**Delete me sirf next ya sirf prev ka link badalna.** Dono padosi ke link badlo (x->prev->next aur x->next->prev), warna list ek taraf se toot jaati hai.`,
    `**Head/tail par prev ya next null hone ka check na karna.** Isliye sentinel (dummy head aur tail) lo; null check khatam.`],
  quiz:[
    {q:`Doubly list ka sabse bada fayda?`, a:`**Node ka pata ho to usse O(1) me hata sakte (prev pata).** Asli 10 lakh list me 20,000 delete 0.289 ms.`},
    {q:`LRU me doubly list kyon?`, a:`**Beech ka node nikaal kar aage lana O(1) (prev chahiye),** hash se node tak seedha pahunch.`}],
  recap:`DNode, delete O(1), asli delete, singly me wahi, insert before/after, dono taraf traversal, sentinel, LRU, upyog, kharcha, singly ka trick, galtiyan.`,
  can:[`Doubly list me O(1) insert/delete likh sakte ho.`, `Kab doubly aur kab singly kaafi, bata sakte ho.`]},

{ i:8, slug:'intersection-of-two-lists-length-difference-approach', icon:'cube', title:'Intersection of two lists — length difference approach',
  hook:`Do list kisi node par **milkar ek ho jaati hain (Y shape).** Hume wahi pehla common node dhoondna hai. Jaise **do nadiyan jo ek jagah milkar ek ho jaati.** Asli me **common 10 lakh, A-only 6.67 lakh, B-only 4 lakh: length-difference 37,33,332 hops (13.34 ms), "head swap" trick 20,66,667 hops (6.05 ms), hash set 67.2 ms.**`,
  points:[
    `**Problem:** **A aur B list; common hisse ke nodes DONO me wahi (address same, sirf value nahi).** **Pehla common node do (ya null).**`,
    `**Brute:** **A ke har node ke liye B me dhoondo: O(n x m).**`,
    `**Hash set:** **A ke saare node ke address set me; B me pehla jo set me ho.** **O(n + m) time, O(n) space.** **Asli (common 10 lakh): 67.2 ms, set size 16,66,666.**`,
    `**Length-difference (O(1) space):** **dono ki lambai nikaalo; lambi list ko (lambai-fark) kadam aage badhao; ab dono ko saath chalao jab tak pointers barabar.** **Kyon: common hissa dono me aakhir se barabar door; fark hatane par pehle common tak ka fasla barabar.**`,
    `**Asli (common 10 lakh, A-only 6,66,666, B-only 4,00,000):** **length-difference 37,33,332 hops, 13.34 ms; sahi common mila (ok).** **(common 5 lakh: 18,66,666 hops, 6.63 ms; common 20 lakh: 74,66,666, 32.11 ms.)**`,
    `**"Head swap" trick (do pointer):** [[while (x != y) { x = x ? x->next : B; y = y ? y->next : A; }]] **Ek list khatam hone par doosri ke head par jao.** **Dono ka kul chala fasla (a + c) + (b + c) barabar, isliye common par ya dono null par milte.**`,
    `**Asli swap trick:** **wahi list: 20,66,667 hops, 6.05 ms (ok).** **(5 lakh: 10,33,334 hops, 2.93 ms; 20 lakh: 41,33,334, 20.03 ms.)** **Length-difference se kam hops (lambai ginna nahi padta).**`,
    `**Swap trick ka tark:** **A = a + c, B = b + c (c common).** **x: a + c + b chalkar common ke shuru par; y: b + c + a chalkar wahi.** **Common nahi ho to dono saath null par mil (c = 0).**`,
    `**Asli sample (LeetCode jaisa):** **A: 4,1,8,4,5; B: 5,6,1,8,4,5; common 8 se shuru: jawab 8.** **Common nahi (2,6,4 aur 1,5): null (dono null par mile).**`,
    `**Nodes ka address barabar, value nahi:** **intersection ka matlab same node (pointer ==), value-equal nodes nahi.** **Value se tulna galat.**`,
    `**Cycle na ho:** **dono list cycle-rahit maani jaati; cycle ho to alag sawal.**`,
    `**Galtiyan:** (1) **Value se tulna (pointer ki jagah).** (2) **Lambai fark kaatne me off-by-one.** (3) **Swap trick me x == y ka null par milna na samajhna (infinite loop jab common nahi).** (4) **Hash set me value rakhna.** (5) **List ko badal dena (visited mark) jab mana ho.** (6) **Common aakhir se hi hota (Y), beech me nahi (Y hi, X nahi).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; common = 1,000,000 nodes (A-only 666,666 ; B-only 400,000)
// length-difference : 3,733,332 hops  13.34 ms  ok
// head-swap trick   : 2,066,667 hops   6.05 ms  ok
// hash set (address): 67.2 ms (set size 1,666,666) ok
// sample A=4,1,8,4,5 ; B=5,6,1,8,4,5 -> 8 ; no common (2,6,4 / 1,5) -> null

Node *x = A, *y = B;
while (x != y) {
    x = x ? x->next : B;
    y = y ? y->next : A;
}
return x;   // common node ya nullptr`, note:NOTE},
  mistakes:[
    `**Common node ko value barabar hone se pehchanna.** Intersection ka matlab same node (pointer barabar); alag nodes me value same ho sakti hai.`,
    `**Swap trick me "x ya y null par lautne" ka dhyan na rakhna.** Asli code me x ? x->next : B se null ke baad doosri head par jaate hain, aur common na ho to dono null par barabar hokar ruk jaate hain.`],
  quiz:[
    {q:`Intersection O(1) space me kaise?`, a:`**Lambai fark kaatkar saath chalo, ya head-swap trick (x = x ? x->next : B).** Asli common 10 lakh par 6.05 ms (swap) vs 67.2 ms (hash).`},
    {q:`Swap trick kyon milata hai?`, a:`**Dono pointer (a + c + b) aur (b + c + a) chalte hain, barabar;** isliye common ke shuru par ya common na ho to null par milte hain.`}],
  recap:`Problem, brute, hash set, length-difference, asli, swap trick, asli swap, tark, sample, address vs value, cycle, galtiyan.`,
  can:[`Intersection ko length-difference ya head-swap trick se O(1) space me nikaal sakte ho.`, `Swap trick ka tark samjha sakte ho.`]},
];
