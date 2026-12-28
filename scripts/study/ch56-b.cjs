// Stage 4.3 · Chapter c4-3-6 Heaps & Priority Queues · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'top-k-elements-min-heap-of-size-k-o-n-log-k', icon:'trophy', title:'Top K elements — min-heap of size K — O(n log k)',
  hook:`K sabse bade chahiye to **size-K ka min-heap** rakho: **naya element top se bada ho to top hatao, naya daalo.** Asli me **n = 10 lakh, k = 10: heap 1.3 ms vs poori sort 84.6 ms vs nth_element 10.1 ms**; par **k = 1 lakh par heap 44.4 ms, nth_element 9.2 ms (heap haara).**`,
  points:[
    `**Idea:** **K sabse bade = heap me hamesha K sabse bade dekhe hue.** **Min-heap kyon: usका top K me sabse chhota; naya usse bada to purana nikalo.**`,
    `**Steps:** **har x: heap size < k to push; warna x > top to pop + push.** **Aakhir me heap me K bade.**`,
    `**Time:** **O(n log k), space O(k).** **Poori sort O(n log n), space O(n).**`,
    `**Asli time (n = 10 lakh random):** **k=10: heap 1.3 ms, full sort 84.6 ms, nth_element 10.1 ms.** **k=1000: 1.6 / 82.7 / 8.5.** **k=1 lakh: heap 44.4 ms, sort 83.3, nth_element 9.2.** **Teeno ka jawab barabar (equal=1).**`,
    `**Seekh (asli):** **chhote k par heap sabse tez.** **k bahut bada hone par heap, nth_element se kaafi dheema (44.4 vs 9.2 ms).** **nth_element average O(n) (quickselect).**`,
    `**Heap kyon tez chhote k par:** **zyaadatar x top se chhote hote; sirf ek tulna, push/pop nahi.**`,
    `**Asli replacement ginti (k=1000, n=10 lakh):** **random input par heap me sirf 6,859 baar badlav (formula k ln(n/k) = 6,908 ke kareeb).** **Par ascending input par har x badhta: 9,99,000 baar badlav (worst case).**`,
    `**Stream par:** **data bahut bada ya ek-ek aa raha ho (memory me na aa sake) to heap hi sahi; nth_element ko poora array chahiye.**`,
    `**K sabse chhote:** **max-heap of size k.**`,
    `**Order:** **heap se nikalne par ulte kram me; sorted chahiye to aakhir me reverse ya sort (sirf K ka).**`,
    `**Galtiyan:** (1) **Top-K bade ke liye max-heap me poora data daalna (O(n log n), O(n) space).** (2) **Min ki jagah max-heap size K.** (3) **Barabar elements par > ya >= ka dhyan.** (4) **k > n.** (5) **Bade k par heap ko hamesha tez maanna (asli: nth_element jeeta).** (6) **Sorted input me worst case ko bhoolna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n = 1e6 random ints
// k=10     : heap 1.3 ms | full sort 84.6 ms | nth_element 10.1 ms
// k=1000   : heap 1.6 ms | full sort 82.7 ms | nth_element 8.5 ms
// k=100000 : heap 44.4 ms | full sort 83.3 ms | nth_element 9.2 ms   (heap haara)
// k=1000 replacements: random 6,859 (k ln(n/k) = 6,908) | ascending 999,000

vector<int> topK(const vector<int>& v, int k) {
    priority_queue<int, vector<int>, greater<int>> q;      // min-heap size k
    for (int x : v) {
        if ((int)q.size() < k) q.push(x);
        else if (x > q.top()) { q.pop(); q.push(x); }
    }
    vector<int> r;
    while (!q.empty()) { r.push_back(q.top()); q.pop(); }
    return r;                                              // chhote se bade
}`, note:NOTE},
  mistakes:[
    `**Top-K bade ke liye max-heap me poora data daalna.** O(n log n) aur O(n) space; size-K min-heap O(n log k) aur O(k).`,
    `**Hamesha maan lena ki heap quickselect se tez hai.** Asli me k = 1 lakh par heap 44.4 ms aur nth_element 9.2 ms.`],
  quiz:[
    {q:`K sabse bade ke liye kaunsa heap?`, a:`**Size-K ka min-heap; naya x top se bada ho to top hatao, x daalo.**`},
    {q:`Heap kab nahi?`, a:`**k bahut bada ho aur poora array memory me ho: nth_element (average O(n)) tez; asli me 9.2 vs 44.4 ms.**`}],
  recap:`Idea, steps, time, asli time, seekh, kyon tez, replacement ginti, stream, K chhote, order, galtiyan.`,
  can:[`Size-K min-heap se top K likh sakte ho.`, `Heap, sort aur nth_element me se sahi chunav kar sakte ho.`]},

{ i:4, slug:'k-way-merge-merge-k-sorted-arrays-lists-min-heap-o-n-log-k', icon:'merge', title:'K-way merge — merge K sorted arrays/lists — min-heap O(n log k)',
  hook:`K sorted lists ko ek me jodna: **har list ka pehla element min-heap me; sabse chhota nikalo, usi list ka agla daalo.** Asli me **K = 1024 (kul 10 lakh): heap 98.1 ms, ek-ek karke merge 510.2 ms**; par **K = 64 par concat+sort (51.2 ms) aur ek-ek merge (42.1 ms) heap (61.5 ms) se tez nikle.**`,
  points:[
    `**Idea:** **heap me K entries (value, list index, position).** **Min nikalo, output me; usi list ka agla daalo.**`,
    `**Time:** **kul n elements, har ek heap me ek baar push/pop: O(n log K).** **Space O(K).**`,
    `**Asli sahi hai:** **teeno tareeke (heap, concat+sort, ek-ek merge) ka output barabar (equal=1 dono).**`,
    `**Asli time (kul ~10 lakh):** **K=4: heap 26.4 ms, concat+sort 50.7, ek-ek merge 13.6.** **K=64: heap 61.5, concat+sort 51.2, ek-ek merge 42.1.** **K=1024: heap 98.1, concat+sort 64.7, ek-ek merge 510.2.**`,
    `**Seekh (asli):** **heap ka fayda tab dikhta jab ek-ek merge bahut dheema ho (K bada: 510.2 ms).** **Par concat+sort K=1024 par bhi 64.7 ms me heap (98.1) se tez nikla; asli me yahan heap jeeta nahi.** **Heap ka asli fayda: space O(K) aur stream/lists ek-ek karke aana.**`,
    `**Ek-ek merge kyon dheema:** **accumulated list lagatar badi; i-th merge par O(i * size) kaam: kul O(nK).** **K=1024 par 510 ms.**`,
    `**Divide and conquer:** **pairwise merge jaise merge sort: O(n log K), space O(n).** **Linked lists par bhi.**`,
    `**Linked lists (Merge K Sorted Lists):** **heap me (val, node pointer).** **Dhyan: comparator me pointer ka val.**`,
    `**Empty lists:** **shuru me khaali list ko heap me na daalo.**`,
    `**Kab heap behtar:** **lists disk/network se ek-ek karke aati, ya sirf pehle kuch smallest chahiye (early stop).** **Sab memory me ho to concat+sort bhi saaf aur kai baar tez (asli).**`,
    `**Galtiyan:** (1) **Ek-ek merge karke O(nK) kar dena (asli 510 ms).** (2) **Heap me khaali list ka pehla element index karna.** (3) **Output me sirf value, list ka agla na daalna.** (4) **Tuple me list index ke bina daalna (kaun si list se?).** (5) **Comparator me pointer address tulna (node->val nahi).** (6) **Sochna ki heap hamesha concat+sort se tez.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; kul ~1e6 ints
// K=4    : heap 26.4 | concat+sort 50.7 | one-by-one merge 13.6 ms
// K=64   : heap 61.5 | concat+sort 51.2 | one-by-one merge 42.1 ms
// K=1024 : heap 98.1 | concat+sort 64.7 | one-by-one merge 510.2 ms ; outputs equal

vector<int> kMerge(const vector<vector<int>>& L) {
    typedef tuple<int,int,int> T;                    // value, list, pos
    priority_queue<T, vector<T>, greater<T>> q;
    for (int i = 0; i < (int)L.size(); i++)
        if (!L[i].empty()) q.push({L[i][0], i, 0});
    vector<int> out;
    while (!q.empty()) {
        auto [v, i, j] = q.top(); q.pop();
        out.push_back(v);
        if (j + 1 < (int)L[i].size()) q.push({L[i][j + 1], i, j + 1});
    }
    return out;
}`, note:NOTE},
  mistakes:[
    `**K lists ko ek-ek karke accumulated list se merge karna.** Kul O(nK); asli K=1024 par 510.2 ms vs heap 98.1 ms.`,
    `**Maan lena ki heap hamesha concat+sort se tez hai.** Asli me K=64 aur K=1024 par concat+sort (51.2, 64.7 ms) heap (61.5, 98.1 ms) se tez nikla; heap ka asli fayda O(K) space aur stream hai.`],
  quiz:[
    {q:`K-way merge ki complexity?`, a:`**O(n log K) time, O(K) space (kul n elements).**`},
    {q:`Heap me kya daalte?`, a:`**(value, list index, position); min nikalkar usi list ka agla element daalo.**`}],
  recap:`Idea, time, sahi (asli), asli time, seekh, ek-ek kyon dheema, divide and conquer, linked lists, empty, kab heap, galtiyan.`,
  can:[`Heap se K sorted lists ko merge kar sakte ho.`, `Heap, concat+sort aur ek-ek merge me asli numbers se chunav kar sakte ho.`]},

{ i:5, slug:'median-of-data-stream-two-heaps-max-heap-for-lower-half-min-heap-for-upper', icon:'sliders', title:'Median of data stream — two heaps (max-heap for lower half, min-heap for upper)',
  hook:`Data ek-ek aa raha, har baar median chahiye: **neeche ka aadha max-heap me, upar ka aadha min-heap me.** Median heaps ke top par. Asli me **n = 4 lakh: do heap 29.70 ms vs sorted-vector me insert 3,843.89 ms**; **2000 random streams par sorted-vector se 0 mismatch.**`,
  points:[
    `**Idea:** **lo = max-heap (chhote aadhe), hi = min-heap (bade aadhe).** **lo ka top <= hi ka top hamesha.** **Median in dono ke top par.**`,
    `**Insert x:** **lo khaali ya x <= lo.top: lo me; warna hi me.** **Phir sizes sambhaalo: lo.size <= hi.size + 1 aur hi.size <= lo.size.**`,
    `**Median:** **lo.size > hi.size: lo.top.** **Barabar: (lo.top + hi.top) / 2.** **Dhyan: /2.0 (float).**`,
    `**Time:** **insert O(log n), median O(1).** **Space O(n).**`,
    `**Asli sahi hai:** **2000 random streams (har me 60 values, negative bhi, duplicate bhi) par har kadam ka median sorted-vector wale se barabar: 0 mismatch.**`,
    `**Asli time (har kadam median):** **n=20,000: do heap 1.40 ms, sorted-vector insert 6.06 ms.** **n=1 lakh: 6.90 vs 222.19 ms.** **n=4 lakh: 29.70 vs 3,843.89 ms.**`,
    `**Sorted-vector kyon dheema:** **binary search se jagah mil jaati, par beech me insert O(n) shift.** **Kul O(n^2).** **Asli me n 4x hone par time ~17x.**`,
    `**Balance kyon zaroori:** **size ka fark 1 se zyada to top median nahi.**`,
    `**Order-statistic tree/multiset:** **std::multiset + iterator beech me rakhna bhi chalta; code zyada ajeeb.** **Do-heap saaf.**`,
    `**Sliding window median:** **heap me hatana nahi aata (lazy deletion ya multiset); mushkil, alag.**`,
    `**Overflow:** **do int ka (a + b) / 2 overflow kar sakta; (double) ya a + (b - a) / 2.**`,
    `**Galtiyan:** (1) **Sizes ka balance na rakhna.** (2) **Median me integer division.** (3) **Max aur min heap ulta rakhna.** (4) **Pehle element par khaali heap ka top().** (5) **(a+b)/2 overflow.** (6) **Sorted-vector se O(n^2) kar dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random 2000 streams x 60 : two-heaps vs sorted-vector median : 0 mismatch
// n=20000 : 1.40 vs 6.06 ms | n=100000 : 6.90 vs 222.19 | n=400000 : 29.70 vs 3843.89 ms

priority_queue<int> lo;                                    // max-heap, chhote aadhe
priority_queue<int, vector<int>, greater<int>> hi;         // min-heap, bade aadhe

void add(int x) {
    if (lo.empty() || x <= lo.top()) lo.push(x); else hi.push(x);
    if (lo.size() > hi.size() + 1) { hi.push(lo.top()); lo.pop(); }
    else if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
}
double median() {
    return lo.size() > hi.size() ? lo.top() : ((double)lo.top() + hi.top()) / 2.0;
}`, note:NOTE},
  mistakes:[
    `**Har naye element ko sorted vector me daalna.** O(n) shift se kul O(n^2); asli n=4 lakh par 3,843.89 ms vs do-heap 29.70 ms.`,
    `**Do heaps ka size balance na rakhna.** Size ka fark 1 se zyada hote hi top median nahi rehta; har insert ke baad rebalance.`],
  quiz:[
    {q:`Do heaps kaun se?`, a:`**Chhote aadhe ke liye max-heap, bade aadhe ke liye min-heap; median top par.**`},
    {q:`Median kab (a+b)/2?`, a:`**Jab dono heap ka size barabar (total even); warna bade size wale ka top.**`}],
  recap:`Idea, insert, median, time, sahi (asli), asli time, sorted-vector kyon dheema, balance, multiset, sliding, overflow, galtiyan.`,
  can:[`Do heaps se running median nikaal sakte ho.`, `Insert ke baad rebalance ke niyam bata sakte ho.`]},
];
