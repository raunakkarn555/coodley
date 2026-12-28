// Stage 4.3 · Chapter c4-3-4 Linked Lists · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; hops/steps ki ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'singly-linked-list-node-val-next-head-pointer-traversal-length', icon:'pointer', title:'Singly linked list — Node (val, next), head pointer, traversal, length',
  hook:`Linked list = **motiyon ki mala jisme har moti ko agle moti ka pata (address) pata hai.** Array jaisa ek jagah nahi, **har node alag jagah, next pointer se jude.** Asli me **40 lakh nodes ka traversal: memory me kram se 27.85 ms, bikhre hue 599.5 ms, vector sirf 2.31 ms.** Node ka size **16 byte** (int 4 + pointer 8 + padding).`,
  points:[
    `**Node:** [[struct Node { int val; Node* next; };]] **val data; next agle node ka pata (aakhir me nullptr).** **List = sirf head (pehle node ka pata).** **Head khoya to poori list kho gayi.**`,
    `**Asli size:** **sizeof(Node) = 16 byte (int 4 + pointer 8 + 4 padding).** **Array me int 4 byte.** **Yaani list me har element par ~4 guna memory (alag se allocator ka bhi kharcha).**`,
    `**Traversal:** [[for (Node* p = head; p; p = p->next) ...]] **O(n).** **Kisi index tak jaane ke liye bhi shuru se chalna: random access O(n).**`,
    `**Length:** **koi stored size nahi (agar nahi rakha), to poori list ghoom kar ginti: O(n).** **Asli n=1,00,000: ginti 1,00,000.** **Size field rakho to O(1) (par har insert/delete par update).**`,
    `**Array se tulna:** **array: index O(1), beech me insert O(n) (khisakna), memory contiguous.** **List: head par insert/delete O(1), kisi node tak pahunchna O(n), memory bikhri.**`,
    `**Cache ka asar (asli, n=40 lakh):** **list nodes memory me kram se bane (pool): 27.85 ms.** **Wahi list par nodes shuffled memory me: 599.51 ms (~21 guna dheema).** **vector: 2.31 ms.** **n=10 lakh: 6.73 / 78.17 / 0.48 ms; n=20 lakh: 14.36 / 290.56 / 1.45 ms.** **Sab ka sum barabar.**`,
    `**Kaaran:** **vector me agla element agli cache line me pehle se aa chuka; list me har pointer kahin aur ja sakta, har step cache miss.** **Isliye Big O barabar (O(n)) hone par bhi list bahut dheema.**`,
    `**Phir list kyon padhein:** **mulakat ka classic (pointer sochna), aur jahan beech me bahut insert/delete aur node ka pata pehle se (LRU, kernel lists, undo) wahan kaam aati.** **Aam kaam me vector hi behtar (Stroustrup ki mashhoor salaah, docs).**`,
    `**Memory management (C++):** **new se node, delete se hataana.** **List ko chhodne se pehle ek-ek node free (asli code me freeL).** **Java/Python me GC.** **Smart pointer (unique_ptr<Node>) se lambi list par destructor recursion se stack overflow ho sakta (docs verify karo).**`,
    `**Dummy (sentinel) head:** **ek jhootha pehla node: isse "head badalne" ke special case kam.** **Aage ke pages me baar-baar.**`,
    `**Null check:** **p->next tabhi jab p null nahi.** **Khali list (head == nullptr) har function me sambhalo.**`,
    `**Galtiyan:** (1) **Head ko traversal me badal dena (list kho gayi): copy pointer p lo.** (2) **nullptr par p->next.** (3) **Memory free na karna (leak).** (4) **List ko array jaisa tez maanna (asli me shuffled par 21 guna dheema).** (5) **Length har baar ginna jab size rakh sakte.** (6) **Node size par dhyan na dena (16 vs 4 byte).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sizeof(Node) = 16
// traverse n : list in-order memory | list shuffled memory | vector   (ms)
// 1000000    :      6.73            |      78.17            |  0.48
// 2000000    :     14.36            |     290.56            |  1.45
// 4000000    :     27.85            |     599.51            |  2.31
// length by traversal n=100000 -> 100000

struct Node { int val; Node* next; Node(int v = 0, Node* n = nullptr) : val(v), next(n) {} };

int length(Node* head) { int c = 0; for (Node* p = head; p; p = p->next) c++; return c; }
void freeList(Node* h) { while (h) { Node* n = h->next; delete h; h = n; } }`, note:NOTE},
  mistakes:[
    `**Head pointer ko hi traversal me aage badhana.** Head khoya to list kho gayi; Node* p = head copy se chalo.`,
    `**Linked list ko array jitna tez maanna.** Asli me 40 lakh nodes ka traversal bikhre memory par 599.51 ms aur vector par 2.31 ms laga.`],
  quiz:[
    {q:`Linked list me index i tak pahunchne ki laagat?`, a:`**O(n): head se i baar next.** Random access nahi.`},
    {q:`Same O(n) hone par list vector se dheema kyon?`, a:`**Nodes bikhre memory me, har next par cache miss.** Asli 40 lakh par 599.5 ms vs vector 2.31 ms.`}],
  recap:`Node, asli size, traversal, length, array se tulna, cache ka asar (asli), kaaran, kab list, memory management, dummy head, null check, galtiyan.`,
  can:[`Singly linked list ka node, head aur traversal likh sakte ho.`, `List vs vector ki laagat (cache ke saath) samjha sakte ho.`]},

{ i:1, slug:'insertion-at-head-o-1-at-tail-o-n-without-tail-ptr-at-position-o-n', icon:'layers', title:'Insertion — at head (O(1)), at tail (O(n) without tail ptr), at position (O(n))',
  hook:`List me jodne ke teen jagah: **head (turant), tail (tail pointer ho to turant, nahi to poori list ghoom kar), beech (wahan tak chalkar).** Asli me **n=80,000 elements tail par bina tail pointer ke: 3,19,98,80,001 kadam, 11,240 ms; tail pointer ke saath 0.68 ms; head par 0.66 ms.**`,
  points:[
    `**Head par insert O(1):** [[Node* x = new Node(v, head); head = x;]] **Naya node banao, uska next purana head, head = naya.** **Khali list par bhi chalta.**`,
    `**Tail par insert (bina tail pointer) O(n):** **last node tak chalo (while p->next), phir p->next = naya.** **Khali list ka alag case (head null).**`,
    `**Tail pointer rakho to O(1):** **tail->next = naya; tail = naya.** **Khali list me head = tail = naya.**`,
    `**Asli ginti (n insert tail par):** **n=20,000: bina tail-ptr 19,99,70,001 kadam, 471.7 ms; tail-ptr 0.18 ms; head 0.18 ms.** **n=40,000: 79,99,40,001 kadam, 2,086.8 ms; 0.24; 0.25.** **n=80,000: 3,19,98,80,001 kadam, 11,240.6 ms (11 second); 0.68; 0.66 ms.** **n dugna par ~4 guna: O(n²) kul.**`,
    `**Position par insert (0-indexed pos):** **pos - 1 tak chalo, phir jodo: O(pos).** **Dummy head se pos = 0 bhi same code.**`,
    `**Code (dummy se):** [[Node d(0, head); Node* p = &d; for (i = 0; i < pos; i++) p = p->next; p->next = new Node(v, p->next); head = d.next;]]`,
    `**Jodne ka sahi kram (pointer ka khel):** **pehle naya->next = p->next (purana agla pakdo), phir p->next = naya.** **Ulta kiya to aage ki list kho jaati.** **Asli: 1,2,4 me pos 2 par 3 jodne se 1 2 3 4.**`,
    `**Position bahar:** **pos > length par p null ho sakta: pehle check/stop.** **Negative pos.**`,
    `**Insert before/after given node:** **node mila ho to after O(1) (naya->next = node->next; node->next = naya).** **before ke liye predecessor chahiye (singly me O(n)) ya naya ko after jod kar value swap (trick).**`,
    `**Sorted list me insert:** **sahi jagah tak chalo O(n) (insertion sort jaisa).**`,
    `**Array se tulna:** **array me aage insert O(n) (khisakna, par memmove tez, pichhla chapter), list me head par O(1).** **Par pahunchna O(n) hone se "beech me insert" list me bhi O(n).**`,
    `**Galtiyan:** (1) **Tail par bar-bar poori list ghoom kar jodna (asli: 80,000 par 11 second).** (2) **Pointer ka kram ulta.** (3) **Khali list ka case.** (4) **pos bahar.** (5) **Naya node ke liye new bhoolna (stack ka local object ka pata de dena).** (6) **tail pointer ko delete ke baad update na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n insert, tail par
// n       tail (no tail-ptr)  steps            ms      | tail-ptr ms | head ms
// 20000          199,970,001                  471.7    |   0.18      |  0.18
// 40000          799,940,001                2,086.8    |   0.24      |  0.25
// 80000        3,199,880,001               11,240.6    |   0.68      |  0.66
// insert pos 2 value 3 into 1,2,4 -> 1 2 3 4

head = new Node(v, head);                         // head par

tail->next = new Node(v); tail = tail->next;      // tail pointer ke saath

Node d(0, head); Node* p = &d;                    // position par
for (int i = 0; i < pos; i++) p = p->next;
p->next = new Node(v, p->next);                   // pehle naya->next, phir p->next
head = d.next;`, note:NOTE},
  mistakes:[
    `**Tail par har baar head se ghoomkar jodna.** Asli me n=80,000 par 3,19,98,80,001 kadam (11,240 ms) lage; tail pointer rakhne par 0.68 ms.`,
    `**Pointer jodne ka kram ulta karna (p->next = naya pehle).** Aage ki list ka pata kho jaata; pehle naya->next = p->next, phir p->next = naya.`],
  quiz:[
    {q:`Tail par insert O(1) kab?`, a:`**Tail pointer rakhne par:** tail->next = naya; tail = naya. Bina uske O(n); asli n=80,000 par 11,240 ms vs 0.68 ms.`},
    {q:`Beech me insert me pointer ka sahi kram?`, a:`**Pehle naya->next = p->next, phir p->next = naya.**`}],
  recap:`Head insert, tail insert, tail pointer, asli ginti, position, code, pointer kram, position bahar, before/after, sorted, array se tulna, galtiyan.`,
  can:[`Head, tail aur position par insert sahi pointer kram se likh sakte ho.`, `Tail pointer ka fayda asli ginti se samjha sakte ho.`]},

{ i:2, slug:'deletion-by-value-by-position-remove-nth-from-end-two-pass-one-pass-with-gap', icon:'filter', title:'Deletion — by value, by position, remove nth from end (two pass, one pass with gap)',
  hook:`Delete = **pichhle node ka next ko uske aage wale se jod do, aur beech wale ko free karo.** Teen roop: **value se, position se, aur "aakhir se n-wala" (Remove Nth From End).** Asli me **500,000-wala aakhir se, n=10 lakh: do-pass 15 lakh hops (6.42 ms) vs gap wala ek-pass 10 lakh hops (4.38 ms)**; **5000 random jaanch me dono vector-erase se 0 mismatch.**`,
  points:[
    `**Delete ka kaam:** **p = delete hone wale ka PICHHLA node. p->next = p->next->next. Phir hata hua node free (delete).** **Pichhla node chahiye, isliye singly me delete = pichhle tak chalna.**`,
    `**Dummy head ka fayda:** **head hi delete karna ho to alag if nahi.** [[Node d(0, head); Node* p = &d; ... head = d.next;]] **Asli: 7,7,7,7 se sab 7 hataye -> khali list (head bhi hata).**`,
    `**Delete by value (sab occurrence):** [[while (p->next) { if (p->next->val == v) { x = p->next; p->next = x->next; delete x; } else p = p->next; }]] **Dhyan: hatane ke baad p aage na badhao (naya p->next phir jaancho).** **Asli: 1,2,6,3,4,5,6 se 6 hata -> 1 2 3 4 5.**`,
    `**Delete by position (i):** **i-1 tak chalo, hatao.** **O(i).**`,
    `**Remove Nth From End — do pass:** **(1) length L ginti; (2) L - n kadam chalkar hatao.** **Hops: L + (L - n).** **Asli n=10 lakh, hatana 5,00,000-wala: 15,00,000 hops, 6.42 ms.**`,
    `**Remove Nth From End — ek pass (gap):** **dummy se do pointer f, s.** **f ko n kadam aage bhejo (gap = n).** **Phir dono saath chalao jab tak f->next null.** **s ke aage wala hatao.** **Hops: L (kul).** **Asli: 10,00,000 hops, 4.38 ms.**`,
    `**Gap kyon sahi:** **f aakhir tak pahunche to s aakhir se n door.** **Dummy se shuru isliye s hatane wale ka PICHHLA node par rukta.**`,
    `**Jaanch (asli):** **5000 random list (len 1..10, n sab sambhav) par do-pass aur gap dono vector.erase(end - n) se barabar: 0 mismatch.** **Edge: 1,2,3 se 3rd from end (head) -> 2 3.**`,
    `**Do-pass vs ek-pass:** **dono O(n); ek-pass thoda tez/ek chalta.** **Mulakat me "ek pass me?" ka jawab gap.**`,
    `**Node diya ho (pichhla nahi) delete:** **trick: agle node ki value is node me copy karo, agle ko hatao.** **Asli: 1,2,3,4 me node 2 par -> 1 3 4.** **Aakhri node par kaam nahi; aur node ka pata rakhne wale doosron ko galat dikh sakta.**`,
    `**Memory:** **delete na kiya to leak (C++).** **Java/Python me GC.**`,
    `**Galtiyan:** (1) **Delete ke baad bhi p ko aage badhana (value-delete me agla chhoot jaata).** (2) **Head delete par special case (dummy se bacho).** (3) **delete x ke baad x->next padhna (use-after-free).** (4) **Gap me n > length ka check.** (5) **Do-pass me L - n ki off-by-one.** (6) **Node-copy trick ko aakhri node par.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// remove all 6 from 1,2,6,3,4,5,6 -> 1 2 3 4 5 ; all 7 from 7,7,7,7 -> khali
// remove nth from end (n=1e6, hatao 500000-wala): two-pass hops 1,500,000 (6.42 ms) | gap one-pass hops 1,000,000 (4.38 ms)
// random 5000 vs vector erase: 0 mismatch ; 3rd from end of 1,2,3 -> 2 3
// copy-next trick: node 2 of 1,2,3,4 -> 1 3 4

Node d(0, head); Node* p = &d;
while (p->next) {
    if (p->next->val == v) { Node* x = p->next; p->next = x->next; delete x; }
    else p = p->next;
}
head = d.next;

// nth from end, one pass
Node d2(0, head); Node *f = &d2, *s = &d2;
for (int i = 0; i < n; i++) f = f->next;
while (f->next) { f = f->next; s = s->next; }
Node* x = s->next; s->next = x->next; delete x;
head = d2.next;`, note:NOTE},
  mistakes:[
    `**Value-delete me hatane ke baad bhi p ko aage badhana.** Aise 7,7,7,7 jaise lagataar barabar nodes me agla chhoot jaata; hatane par p wahin rakho.`,
    `**Head hi delete ho to alag se na sambhalna.** Dummy head lagao; asli me 7,7,7,7 sab hat kar khali list sahi bani.`],
  quiz:[
    {q:`Remove Nth From End ek pass me kaise?`, a:`**Do pointer, gap n: f ko n aage, phir saath chalao jab f->next null; s ke aage wala hatao (dummy se shuru).** Asli 10 lakh par 10,00,000 hops.`},
    {q:`Node diya ho par pichhla nahi, delete kaise?`, a:`**Agle ki value copy karke agla hatao.** Aakhri node par nahi chalta.`}],
  recap:`Delete ka kaam, dummy head, by value, by position, nth do-pass, nth gap, gap kyon, jaanch, do-pass vs ek-pass, node-copy trick, memory, galtiyan.`,
  can:[`Value/position/nth-from-end delete dummy head ke saath likh sakte ho.`, `Gap technique ka tark samjha sakte ho.`]},
];
