// Stage 4.3 · Chapter c4-3-6 Heaps & Priority Queues · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'min-heap-and-max-heap-complete-binary-tree-heap-property-array-representation', icon:'layers', title:'Min-heap and max-heap — complete binary tree, heap property, array representation',
  hook:`Heap = **complete binary tree jisme parent hamesha bachchon se chhota (min-heap) ya bada (max-heap).** Jaise **kaksha ka monitor: sabse upar sabse zaroori.** Aur isse **pointer ki jagah ek array** me rakh sakte hain: **parent (i-1)/2, bachche 2i+1 aur 2i+2.** Asli me **3000 random sequence (80 ops) par apna heap std::priority_queue se 0 mismatch, heap-property 0 baar tooti.**`,
  points:[
    `**Heap property (min-heap):** **har node <= apne dono bachche.** **Isliye root = sabse chhota.** **Max-heap me ulta: root = sabse bada.** **Dhyan: heap sorted nahi hota; sirf parent-bachche ka rishta.**`,
    `**Complete binary tree:** **har level poora bhara, sirf aakhri level baayen se bhara.** **Isse koi "ched" nahi, isliye array me seedha rakh sakte.**`,
    `**Array representation (0-indexed):** **parent(i) = (i-1)/2, left(i) = 2i+1, right(i) = 2i+2.** **Pointer nahi, extra memory nahi, cache-friendly.**`,
    `**Asli sample:** **5,3,8,1,9,2 ko min-heap me daalne par array 1 3 2 5 9 8.** **Check: 1 <= 3,2; 3 <= 5,9; 2 <= 8.** **Sorted nahi (3 baad 2 aaya), par heap property sahi.**`,
    `**Root kyon sabse chhota:** **koi bhi node apne parent se bada ya barabar; chadhte-chadhte root tak.** **Isliye min nikalna O(1): a[0].**`,
    `**Height log n:** **complete tree me n nodes ki height ~log2 n.** **n = 10 lakh par ~20.** **Isliye insert/remove O(log n).**`,
    `**1-indexed variant:** **parent i/2, bachche 2i, 2i+1.** **Dono chalte; index ki galti sabse aam bug.**`,
    `**Heap vs BST:** **BST me left < node < right (sorted kram).** **Heap me sirf parent <= bachche.** **Isliye heap me search O(n), par min/max O(1).** **Heap = "sirf sabse zaroori chahiye" ke liye.**`,
    `**Heap vs sorted array:** **sorted array me min O(1), insert O(n).** **Heap me min O(1), insert O(log n).** **Dynamic data par heap.**`,
    `**Jaanch (asli):** **apna MinHeap (push, top, pop) aur std::priority_queue (greater) ko 3000 random sequence (har me 80 ops: push ya pop) par barabar chalaya: har pop par top barabar, 0 mismatch; har kadam par heap-property jaanchi: 0 violation.**`,
    `**Max-heap kaise banayein:** **min-heap me values ka chinh ulta (-x) ya comparator ulta.** **C++ priority_queue default max-heap hai (agla page).**`,
    `**Galtiyan:** (1) **Heap ko sorted samajhna.** (2) **Parent/child formula me 0 vs 1 index ki gadbad.** (3) **Boundary (2i+2 >= n) check bhoolna.** (4) **Min-heap me max nikalne ki koshish (O(n)).** (5) **Complete-tree wali shart bhoolna.** (6) **Max-heap me -x se INT_MIN par overflow.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// own MinHeap vs std::priority_queue (greater) : 3000 sequences x 80 ops, mismatch 0, heap-property violations 0
// insert 5,3,8,1,9,2 -> array: 1 3 2 5 9 8

// 0-indexed
int parent(int i) { return (i - 1) / 2; }
int left(int i)   { return 2 * i + 1; }
int right(int i)  { return 2 * i + 2; }

bool isMinHeap(const vector<int>& a) {
    for (size_t i = 1; i < a.size(); i++)
        if (a[(i - 1) / 2] > a[i]) return false;
    return true;
}`, note:NOTE},
  mistakes:[
    `**Heap ko sorted array samajhna.** Asli sample 1 3 2 5 9 8 sorted nahi hai, par valid min-heap hai; sirf parent <= bachche.`,
    `**Index formula me 0-indexed aur 1-indexed milana.** 0-indexed me parent (i-1)/2; 1-indexed me i/2; ek jagah ek rakho.`],
  quiz:[
    {q:`Array me min-heap ka parent aur bachche?`, a:`**0-indexed: parent (i-1)/2, bachche 2i+1 aur 2i+2.**`},
    {q:`Heap aur BST me fark?`, a:`**BST me left < node < right (sorted); heap me sirf parent <= bachche. Heap me min O(1), search O(n).**`}],
  recap:`Heap property, complete tree, array formula, asli sample, root, height, 1-index, heap vs BST, heap vs sorted array, jaanch (asli), max-heap, galtiyan.`,
  can:[`Min/max-heap ka array formula likh sakte ho.`, `Heap aur BST ka fark bata sakte ho.`]},

{ i:1, slug:'heap-operations-insert-sift-up-remove-min-max-sift-down-heapify-o-n', icon:'sliders', title:'Heap operations — insert (sift up), remove min/max (sift down), heapify O(n)',
  hook:`**Insert = aakhir me daalo, upar chadhao (sift up). Remove = root hatao, aakhri ko root par rakho, neeche gira do (sift down).** Aur **array ko heap banana (heapify) sirf O(n)**, n inserts ke O(n log n) se behtar. Asli me **n = 10 lakh: heapify 18,81,772 tulna (1.88 n), 8.17 ms; n inserts 22,82,746 tulna, 20.53 ms.**`,
  points:[
    `**Insert:** **a.push_back(x); phir i = last par: jab tak parent bada hai, swap.** **O(log n) worst, par aam me kam.**`,
    `**Remove min:** **a[0] = a.back(); a.pop_back(); phir 0 se neeche: dono bachche me chhota dhoondo, bada ho to swap.** **O(log n).**`,
    `**Sift down me galti-prone:** **dono bachche me se chhote se swap (bade se nahi).** **Right bachcha hai ya nahi check.**`,
    `**Heapify (build-heap):** **aakhri parent n/2 - 1 se 0 tak har par sift-down.** **Patte (aadhe nodes) par kaam nahi.**`,
    `**Heapify O(n) kyon:** **neeche ke nodes bahut, par unka kaam kam (sirf 0-1 kadam); upar ke kam, par kaam zyada.** **Jod: n/4 * 1 + n/8 * 2 + ... = O(n).**`,
    `**Asli tulna ginti (random):** **n=1000: heapify 1,874 (1.87 n), n inserts 2,246.** **n=1 lakh: 1,88,063 vs 2,28,451.** **n=10 lakh: 18,81,772 (1.88 n) vs 22,82,746.** **Heapify ka cmp/n lagbhag sthir 1.88: yaani O(n).**`,
    `**Swap ginti (asli, n=10 lakh):** **heapify 7,44,542 vs n inserts 12,82,771.**`,
    `**Asli time (n=10 lakh):** **heapify 8.17 ms vs n inserts 20.53 ms.** **Heapify ~2.5x tez.**`,
    `**Insert ka worst/best (asli, n=10 lakh):** **ascending daalne par swap 0 (har naya sabse bada, upar nahi chadhta); descending par 1,79,51,445 swap (~18 per insert; log2 n = 19.9).**`,
    `**Sahi hai (asli):** **dono tareeke se bane array par heap-property check: dono OK.**`,
    `**Heapsort:** **heapify + baar baar max hatao.** **O(n log n), in-place.** **std::make_heap + sort_heap se asli sorted nikla; speed ke liye std::sort aam me tez (agle page me asli).**`,
    `**Galtiyan:** (1) **Heapify ko upar se (0 se n tak) chalana.** (2) **Sift down me bade bachche se swap.** (3) **Right bachcha ki boundary jaanchna bhoolna.** (4) **pop par khaali heap me a.back().** (5) **Sochna ki n inserts hi O(n) hain.** (6) **Remove ke baad pop_back se pehle swap bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (random ints)
// n=1e6 : heapify cmp 1,881,772 (1.88 n), swaps 744,542, 8.17 ms | n inserts cmp 2,282,746, swaps 1,282,771, 20.53 ms
// n=1e6 inserts ascending : 0 swaps | descending : 17,951,445 swaps (log2 n = 19.9)
// both heap-property OK

void siftUp(vector<int>& a, int i) {
    while (i > 0 && a[(i - 1) / 2] > a[i]) { swap(a[(i - 1) / 2], a[i]); i = (i - 1) / 2; }
}
void siftDown(vector<int>& a, int i) {
    int n = a.size();
    while (true) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < n && a[l] < a[m]) m = l;
        if (r < n && a[r] < a[m]) m = r;
        if (m == i) break;
        swap(a[i], a[m]); i = m;
    }
}
void heapify(vector<int>& a) { for (int i = (int)a.size() / 2 - 1; i >= 0; i--) siftDown(a, i); }`, note:NOTE},
  mistakes:[
    `**Heapify ko n baar insert se karna.** Asli n=10 lakh par 20.53 ms bamukabil 8.17 ms; aur tulna 22.8 lakh vs 18.8 lakh.`,
    `**Sift down me bade bachche se swap.** Dono me se chhote se swap karo, warna heap-property toot jaati.`],
  quiz:[
    {q:`Heapify O(n) kyon?`, a:`**Aadhe nodes patte (kaam 0), aur neeche ke nodes ka kaam kam; jod n/4*1 + n/8*2 + ... = O(n).** Asli cmp/n lagbhag 1.88.`},
    {q:`Remove min kaise?`, a:`**Root hatao, aakhri element root par, phir sift down (chhote bachche se swap).**`}],
  recap:`Insert, remove, sift down dhyan, heapify, O(n) kyon, asli ginti, swaps, time, best/worst insert, sahi jaanch, heapsort, galtiyan.`,
  can:[`Sift up, sift down aur heapify likh sakte ho.`, `Heapify ke O(n) hone ka karan bata sakte ho.`]},

{ i:2, slug:'priority-queue-in-c-and-priorityqueue-in-java-usage-patterns', icon:'list', title:'priority_queue in C++ and PriorityQueue in Java — usage patterns',
  hook:`Heap khud likhna zaroori nahi; **C++ me priority_queue, Java me PriorityQueue.** C++ me **default max-heap**; **min-heap ke liye greater<>** lagao. Asli me **n = 10 lakh: priority_queue build + saare pop 155.4 ms vs std::sort 81.5 ms** (heap sirf tab jeetta jab poora sorted nahi chahiye).`,
  points:[
    `**C++ default max-heap:** [[priority_queue<int> q;]] **top() sabse bada.**`,
    `**Min-heap:** [[priority_queue<int, vector<int>, greater<int>> q;]] **top() sabse chhota.**`,
    `**Methods:** **push O(log n), top O(1), pop O(log n), size, empty.** **pop value nahi lautata: pehle top() padho.**`,
    `**Pair/tuple:** [[priority_queue<pair<int,int>>]] **pehle first, phir second se tulna.** **Dijkstra me (dist, node): min ke liye greater<> lagao.**`,
    `**Custom comparator:** **struct jisme operator() (a, b) = "a ka priority kam".** **C++ me comparator ulta socha jaata: less matlab bada upar (max-heap).**`,
    `**Java:** [[PriorityQueue<Integer> pq = new PriorityQueue<>();]] **default MIN-heap.** **Max ke liye** [[new PriorityQueue<>(Collections.reverseOrder())]]. **offer/add, poll, peek.** **Dono me C++ aur Java ka default ulta, dhyan.** **(Java ka version-specific vyavhaar docs me verify karo; yahan Java nahi chala.)**`,
    `**Range se build:** [[priority_queue<int> q(v.begin(), v.end());]] **O(n) heapify (apne aap).** **Asli n = 10 lakh par build + saare pop = 155.4 ms.**`,
    `**std::sort se tulna (asli, n=10 lakh):** **pq build + pop-all 155.4 ms; std::sort 81.5 ms.** **Poori sorting ke liye sort behtar.** **Heap tab jab bas top ya kuch hi chahiye.**`,
    `**make_heap/push_heap/pop_heap:** **vector par seedha heap functions.** **std::make_heap + sort_heap asli me sorted nikla (heapsort).** **Fayda: andar ka vector khud dekh/badal sakte.**`,
    `**Limitation:** **priority_queue me koi element dhoondh/badal/hata nahi sakte (decrease-key nahi).** **Isliye Dijkstra me lazy deletion (purana entry aane par skip).**`,
    `**Iterate nahi:** **sirf top dikhta.** **Sabko dekhna ho to copy karke pop karo ya vector + make_heap.**`,
    `**Galtiyan:** (1) **min-heap samajh ke default priority_queue lena (C++ me max).** (2) **pop() se value mil jaana sochna.** (3) **Comparator ka ulta socha jaana.** (4) **Khaali par top()/pop().** (5) **Java aur C++ ka default ulta bhoolna.** (6) **Poori sorting ke liye pq.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (Java yahan nahi chala; verify karo)
// n=1e6 random : priority_queue build+pop all 155.4 ms | std::sort 81.5 ms ; make_heap+sort_heap -> sorted

priority_queue<int> mx;                                   // max-heap (default)
priority_queue<int, vector<int>, greater<int>> mn;        // min-heap
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> dij; // (dist,node) min

int best = mx.top(); mx.pop();      // top() pehle, phir pop()

struct Task { int pri; string name; };
struct Cmp { bool operator()(const Task& a, const Task& b) const { return a.pri < b.pri; } }; // bada pri upar
priority_queue<Task, vector<Task>, Cmp> tq;`, note:NOTE},
  mistakes:[
    `**C++ priority_queue ko min-heap maan lena.** Default max-heap hai; min ke liye greater<int> lagao. Java ka PriorityQueue ulta: default min.`,
    `**Poori sorting ke liye priority_queue.** Asli me 10 lakh par pq 155.4 ms aur std::sort 81.5 ms; heap tab jab sirf top ya kuch top chahiye.`],
  quiz:[
    {q:`C++ me min-heap kaise?`, a:`**priority_queue<int, vector<int>, greater<int>>; default max-heap hai.**`},
    {q:`pop() kya lautata?`, a:`**Kuch nahi (void). Pehle top() padho, phir pop().**`}],
  recap:`C++ default max, min-heap, methods, pair/tuple, comparator, Java, range build, sort se tulna (asli), make_heap, limitation, iterate, galtiyan.`,
  can:[`C++ me min-heap aur max-heap banakar usi ke methods chala sakte ho.`, `Sorting ke liye heap kab nahi, samjha sakte ho.`]},
];
