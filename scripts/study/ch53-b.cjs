// Stage 4.3 · Chapter c4-3-3 Stacks & Queues · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'deque-double-ended-queue-push-pop-from-both-ends', icon:'repeat', title:'Deque (double-ended queue) — push/pop from both ends',
  hook:`Deque = **dono siron se daalna aur nikaalna (O(1))**: **stack aur queue dono ek me.** Asli me **40 lakh dono taraf push + dono taraf pop: 10.2 ms**; **random access deque 36.0 ms vs vector 28.9 ms (5 million)**; aur **monotonic deque sliding window max (pichhle chapter) 12.5 ms vs multiset 150.8 ms.**`,
  points:[
    `**Operations:** **push_front, push_back, pop_front, pop_back, front, back.** **Sab O(1) (amortized).** **Deque me index se access bhi O(1) (vector jaisa).**`,
    `**Andar kaise (C++ std::deque):** **chhote-chhote blocks ki array (block map).** **Dono siron par naya block jud sakta, isliye aage-peeche O(1).** **Beech me insert O(n).**`,
    `**Java: ArrayDeque (circular array)** **dono sire O(1); Stack/Queue dono ke liye behtar (LinkedList se tez).** **LinkedList bhi deque hai par dheema (pointer chase).**`,
    `**Asli deque ops:** **n=20 lakh: aage-peeche (alternate) push + aage-peeche pop 5.0 ms; n=40 lakh: 10.2 ms.** **Sum sahi (1,999,999,000,000 aur 7,999,998,000,000).**`,
    `**Random access (asli, 50 lakh elements, random index):** **deque 36.0 ms; vector 28.9 ms.** **Deque thoda dheema (do-star index: block, phir offset).** **Natija barabar.**`,
    `**Size (asli):** **sizeof(deque<int>) = 80 byte, vector<int> = 24 byte** **(object ka size; data alag).** **Chhoti deque par bhi khaali block ka kharcha.**`,
    `**Vector ke aage insert se tulna (pichhle chapter ka asli):** **80,000 aage-inserts: vector 302 ms vs deque 0.14 ms.** **Isliye "aage bhi daalna hai" to deque.**`,
    `**Sliding window maximum:** **deque me indices, values ghatte kram me.** **Naya a[i]: peeche se chhote-barabar hatao; i push; aage ka index window se bahar to hatao; aage wala max.** **O(n): har index ek baar push, ek baar pop.**`,
    `**Asli sliding window max:** **sample 1,3,-1,-3,5,3,6,7 (k=3): 3 3 5 5 6 7.** **3000 random jaanch me deque brute (har window ka max) se 0 mismatch.** **n=10 lakh, k=1000: deque 12.5 ms vs multiset 150.8 ms (pichhla chapter), jod barabar.**`,
    `**Palindrome check / 0-1 BFS / Josephus-type / undo-redo with limit:** **dono sire kaam aate.** **0-1 BFS: 0-weight edge par push_front, 1-weight par push_back.**`,
    `**Deque kab nahi:** **beech me insert/delete baar-baar (list ya order-statistic).** **Sirf ek sire par kaam ho to vector (stack) ya queue kaafi.**`,
    `**Iterator invalidation:** **deque me beech me insert se sab iterator bekaar; aage-peeche push se iterator bekaar par references theek (C++ niyam, docs verify karo).**`,
    `**Galtiyan:** (1) **Khali deque par front/back/pop.** (2) **Sliding window me window se bahar index na hatana.** (3) **Max ke liye "<=" ki jagah "<" (barabar wale ko na hatana; ab bhi sahi, par deque lamba).** (4) **Index ki jagah value rakhna (window ka bahar-jaana pata nahi chalta).** (5) **Deque ko vector se hamesha tez maanna.** (6) **LinkedList ko ArrayDeque jaisa maanna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// deque alternate push_front/push_back then pop both ends : n=2e6 5.0 ms ; n=4e6 10.2 ms
// random access n=5e6 : deque 36.0 ms ; vector 28.9 ms (sum barabar)
// sizeof(deque<int>)=80 ; sizeof(vector<int>)=24
// sliding window max {1,3,-1,-3,5,3,6,7} k=3 -> 3 3 5 5 6 7 ; random 3000: 0 mismatches
// n=1e6, k=1000 (pichhla chapter): deque 12.5 ms ; multiset 150.8 ms

deque<int> dq;
for (int i = 0; i < n; i++) {
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (dq.front() <= i - k) dq.pop_front();
    if (i >= k - 1) { /* max = a[dq.front()] */ }
}`, note:NOTE},
  mistakes:[
    `**Sliding window max me deque me value rakhna, index nahi.** Window se bahar jaane wala element pehchaan nahi paate; index rakho aur dq.front() <= i - k par pop_front karo.`,
    `**Deque ko vector se hamesha tez ya hamesha dheema maanna.** Asli me 50 lakh random access par deque 36.0 ms aur vector 28.9 ms; par aage-inserts par deque 0.14 ms vs vector 302 ms (pichhla chapter).`],
  quiz:[
    {q:`Deque me kaun se operations O(1)?`, a:`**push/pop dono siron par, aur index access.** Beech me insert O(n).`},
    {q:`Sliding window max deque se O(n) kyon?`, a:`**Har index ek baar push, ek baar pop (peeche se chhote hatana, aage se window-bahar hatana).** Asli n=10 lakh, k=1000 par 12.5 ms vs multiset 150.8 ms.`}],
  recap:`Operations, andar kaise, Java, asli ops, random access, size, vector se tulna, sliding window max, asli, aur upyog, kab nahi, iterator, galtiyan.`,
  can:[`Deque ke dono siron ke kaam aur kab chunna bata sakte ho.`, `Monotonic deque se sliding window max likh sakte ho.`]},

{ i:4, slug:'circular-queue-ring-buffer-fixed-size-queue-with-head-and-tail-pointers', icon:'cpu', title:'Circular queue / ring buffer — fixed-size queue with head and tail pointers',
  hook:`Ring buffer = **fixed size ki queue jo gol ghoomti hai:** **tail array ke ant par pahunchkar wapas 0 par.** Jaise **ghadi ki suiyan: 12 ke baad phir 1.** Asli me **2000x60 random ops par std::queue se 0 mismatch**; **mask (&) wala 4 crore ops 27.9 ms vs % wala 232.1 ms**; aur **"sirf head/tail" wale naive version me full aur empty dono "h == t" dikhe.**`,
  points:[
    `**Kyon:** **queue ko array me banane par head aage badhta, peeche ki jagah barbaad.** **Gol karke wahi jagah dobara use.** **Memory fixed, koi allocation nahi: audio buffer, network packet, logging, producer-consumer.**`,
    `**Do pointer: head (padhne ki jagah), tail (likhne ki jagah).** **push: a[tail] = x; tail = (tail + 1) % cap.** **pop: x = a[head]; head = (head + 1) % cap.**`,
    `**Sabse badi dikkat: full aur empty dono me head == tail.** **Asli demo: size 4 ke naive (sirf head/tail) buffer me 4 push ke baad empty() = true aaya (galat).**`,
    `**Hal 1: count alag rakho.** **empty: cnt == 0; full: cnt == cap.** **Poori capacity use hoti.** **Asli: 2000 jodi random sequences (cap 1..6, 60 ops) std::queue (cap tak) se 0 mismatch.**`,
    `**Hal 2: ek slot khaali chhodo.** **full: (tail + 1) % cap == head; empty: head == tail.** **Capacity-1 hi use hoti.** **Asli: size 4 ka buffer sirf 3 items rakh paaya.**`,
    `**Hal 3: head aur tail ko badhne do (modulo sirf index banate waqt).** **cnt = tail - head (unsigned wrap).** **Power-of-two cap par mask.**`,
    `**Mod vs mask (asli, cap = 1024):** **2 crore ops: % wala 113.1 ms, & (cap-1) wala 14.3 ms.** **4 crore: 232.1 vs 27.9 ms (~8 guna).** **Runtime wali cap (1000): 4 crore ops 242.2 ms.** **(Yeh signed int % ka kaam hai; unsigned par compiler khud mask bana sakta; verify karo.)** **Isliye cap ko 2 ki ghaat rakhna ek aam chaal.**`,
    `**Overwrite mode (logging):** **full hone par naya purane ko overwrite (head aage).** **"Last N items" yaad rakhne ke liye.**`,
    `**Leetcode "Design Circular Queue":** **enQueue, deQueue, Front, Rear, isEmpty, isFull.** **Rear = a[(head + cnt - 1) % cap].**`,
    `**Thread-safe (SPSC) ring:** **ek producer, ek consumer: head aur tail alag atomic, bina lock.** **(Yeh docs: memory ordering ke liye verify karo; yahan chalaya nahi.)**`,
    `**Time/space:** **sab O(1), space O(cap) fixed.**`,
    `**Galtiyan:** (1) **Full aur empty ko alag na karna.** (2) **Full par push par overwrite/error ka niyam tay na karna.** (3) **Rear nikalne me (tail - 1) negative mod.** (4) **cap = 0.** (5) **Mod ke bajay mask par non-power-of-two cap.** (6) **Thread-safety bina soche.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// ring (count variable) vs std::queue(capped): random 2000 x 60 ops : 0 mismatches
// one-slot-empty ring size 4 holds 3 items ; naive head/tail: 4 pushes into size 4 -> empty()=true (galat)
// cap=1024 : n=2e7 ops  % 113.1 ms | & mask 14.3 ms ; n=4e7  % 232.1 ms | & mask 27.9 ms ; runtime cap 1000: 242.2 ms

struct Ring {
    vector<int> a; int head = 0, cnt = 0;
    Ring(int c) : a(c) {}
    bool push(int x) { if (cnt == (int)a.size()) return false; a[(head + cnt) % a.size()] = x; cnt++; return true; }
    bool pop(int& x) { if (!cnt) return false; x = a[head]; head = (head + 1) % a.size(); cnt--; return true; }
};
// power-of-two cap: index = (head + cnt) & (cap - 1)`, note:NOTE},
  mistakes:[
    `**Sirf head aur tail se full/empty batana.** Dono halat me head == tail hota hai; asli me size 4 me 4 push ke baad bhi empty() true aaya. Count rakho ya ek slot khaali.`,
    `**Rear nikalte waqt (tail - 1) % cap likhna.** tail = 0 par negative aata; (head + cnt - 1) % cap ya (tail + cap - 1) % cap lo.`],
  quiz:[
    {q:`Ring buffer me full vs empty kaise alag karte?`, a:`**Count rakho (cnt == 0 / cnt == cap), ya ek slot khaali chhodo (capacity-1 use).** Dono me head == tail hota hai.`},
    {q:`Power-of-two capacity ka fayda?`, a:`**% ki jagah & (cap-1) mask.** Asli 4 crore ops par 27.9 ms vs 232.1 ms (signed % par).`}],
  recap:`Kyon, do pointer, full vs empty, count hal, ek slot hal, badhta pointer, mod vs mask (asli), overwrite, circular queue sawal, SPSC, complexity, galtiyan.`,
  can:[`Ring buffer ko full/empty ke sahi tareeke se bana sakte ho.`, `Mask vs mod ka fark asli ginti se samjha sakte ho.`]},

{ i:5, slug:'lru-cache-doubly-linked-list-hashmap-o-1-get-and-put', icon:'history', title:'LRU Cache — doubly linked list + HashMap — O(1) get and put',
  hook:`LRU = **Least Recently Used: jagah bhar jaaye to sabse purana (jise sabse der se chhua) nikaalo.** Jaise **chhoti almari: naya kapda rakhne ke liye wo nikalo jo sabse der se nahi pehna.** Asli me **cap=4000, 2 lakh requests: list+hash 9.4 ms vs naive vector 518.4 ms (80 crore scan-steps)**; **3000 random sequences par naive se 0 mismatch.**`,
  points:[
    `**Problem:** **get(key) aur put(key, value), dono O(1).** **Capacity bharne par sabse kam haal me use hua nikaalo.** **get/put dono "haal me use" maane jaate.**`,
    `**Do cheez milakar:** **(1) hash map: key -> list ka node (dhoondna O(1)).** **(2) doubly linked list: use ka kram (aage = sabse naya, peeche = sabse purana).** **List me kisi bhi node ko nikaal kar aage lana O(1) (do taraf ke pointer).**`,
    `**Operations:** **get: map me dhoondo; hai to node ko aage le jao, value do; nahi to -1.** **put: hai to value badlo aur aage; nahi to agar bhara hai to peeche wala hatao (map se bhi); naya aage.**`,
    `**C++ me:** [[list<pair<int,int>> l; unordered_map<int, list<pair<int,int>>::iterator> m;]] **splice(l.begin(), l, it) node ko O(1) me aage leta (pointer badalkar, copy nahi).** **Java: LinkedHashMap (accessOrder = true, removeEldestEntry).**`,
    `**Asli sample (cap 2):** **put(1), put(2); get(1) = 1; put(3) (2 hata); get(2) = -1; put(4) (1 hata); get(1) = -1; get(3) = 3; get(4) = 4.**`,
    `**Jaanch (asli):** **3000 random sequences (cap 1..5, 80 ops) par list+hash aur ek simple vector wale naive LRU ke jawab barabar: 0 mismatch.**`,
    `**Asli time (2 lakh requests, skewed keys, miss par put):** **cap=1000: list+hash 6.3 ms vs naive 141.0 ms (20,32,26,226 scan-steps).** **cap=2000: 8.1 vs 273.1 ms (40,72,48,864).** **cap=4000: 9.4 vs 518.4 ms (80,56,96,169).** **Hits teeno me barabar (1,24,393; 1,23,499; 1,23,323).** **Naive O(cap) per op, list+hash O(1).**`,
    `**Kyon dono (sirf ek kaafi nahi):** **sirf hash: "sabse purana" kaun, nahi pata.** **sirf list: dhoondna O(n).** **Dono mil kar O(1).**`,
    `**Singly vs doubly:** **kisi node ko beech se nikaalne ke liye uska pichhla node chahiye: doubly (prev) me O(1).** **Dummy head/tail nodes se edge cases kam.**`,
    `**LRU vs FIFO (asli, cap 100, 10100 requests):** **101 keys ke loop par LRU 0 hit, FIFO 0 hit (loop cap se thoda bada: LRU ka bura case).** **Skewed keys par LRU 6,024 hit, FIFO 5,628.** **Yaani LRU achha jab kuch keys baar-baar aayein.**`,
    `**LFU/TTL:** **LFU (kam baar use hua nikaalo) alag, zyada mushkil; TTL (samay seema) alag.** **Redis jaise me approximate LRU.** **(Docs; yahan nahi chalaya.)**`,
    `**Thread-safe cache:** **mutex ya sharding.** **(Docs.)**`,
    `**Galtiyan:** (1) **get par node ko aage na lana.** (2) **Eviction par map se key hatana bhool jaana (leak/galat hit).** (3) **put me existing key par naya node jod dena (duplicate).** (4) **Singly list se O(1) delete ka daawa.** (5) **Dummy nodes ke bina null checks.** (6) **Naive vector ko chhote cap par sahi maan lena (asli me cap 4000 par 518 ms).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// cap 2 sample: put1 put2 get1=1 put3 get2=-1 put4 get1=-1 get3=3 get4=4
// random 3000 x 80 ops : list+hash vs naive vector : 0 mismatches
// 200000 requests (skewed keys)   cap    list+hash ms | naive ms   scan-steps       | hits
//                                1000       6.3      |  141.0     203,226,226      | 124,393
//                                2000       8.1      |  273.1     407,248,864      | 123,499
//                                4000       9.4      |  518.4     805,696,169      | 123,323
// cap 100, 10100 reqs: loop(101 keys) LRU 0 FIFO 0 ; skewed LRU 6024 FIFO 5628

struct LRU {
    int cap; list<pair<int,int>> l; unordered_map<int, list<pair<int,int>>::iterator> m;
    LRU(int c) : cap(c) {}
    int get(int k) {
        auto it = m.find(k); if (it == m.end()) return -1;
        l.splice(l.begin(), l, it->second); return it->second->second;
    }
    void put(int k, int v) {
        auto it = m.find(k);
        if (it != m.end()) { it->second->second = v; l.splice(l.begin(), l, it->second); return; }
        if ((int)l.size() == cap) { m.erase(l.back().first); l.pop_back(); }
        l.emplace_front(k, v); m[k] = l.begin();
    }
};`, note:NOTE},
  mistakes:[
    `**Eviction par list se hatana par map se key na hatana.** Baad me get purani key par "hit" de deta jo ab list me hai hi nahi; dono se hatao.`,
    `**get par node ko aage na lana.** Tab recently-used ka kram bigad jaata; get bhi use maana jaata hai.`],
  quiz:[
    {q:`LRU me O(1) kaise?`, a:`**Hash map (key -> node) + doubly linked list (use ka kram); node ko nikaal kar aage lana O(1).** Asli cap=4000 par 9.4 ms vs naive 518.4 ms.`},
    {q:`Doubly linked list kyon?`, a:`**Beech ka node nikaalne ke liye uska prev chahiye;** singly me dhoondna padta (O(n)).`}],
  recap:`Problem, do cheez, operations, C++/Java, sample, jaanch, asli time, kyon dono, doubly, LRU vs FIFO, LFU/TTL, thread-safe, galtiyan.`,
  can:[`LRU cache O(1) get/put me bana sakte ho.`, `Hash + doubly list ka tark samjha sakte ho.`]},
];
