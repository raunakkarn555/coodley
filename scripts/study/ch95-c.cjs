// Stage 7.1 · Chapter c7-1-2 CPU Scheduling & Synchronization · topics 12-15
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, 2 CPU, gcc/g++ 13.3): bounded buffer C++17 std::mutex + std::condition_variable (wait with predicate) me banaya: 3 producers x 3 consumers, capacity 8, 1 lakh items har, 3 run: consumed 300000, duplicates 0, missing 0, max fill 8; C pthread version bhi 3 run sahi. Priority inversion SCHED_FIFO threads se reproduce kiya (sab ek CPU par pinned): L(10) lock leta, H(30) lock chahta, M(20) 1 s CPU burn: bina PTHREAD_PRIO_INHERIT H ne ~1.15 s wait kiya (do run: 1.152, 1.151), PRIO_INHERIT ke saath ~0.155-0.172 s. Mera mapa hua "waited" H ke want-time se 0.05 s ghata kar tha jabki asli want-time 0.06 s tha, isliye ~0.01 s upar. Meri pehli try me main thread RT nahi tha, isliye inversion nahi dikha (L 0.2 s me khatam, H baad me aaya); main ko SCHED_FIFO 50 karke theek kiya. RT throttling (sched_rt_runtime_us) maine check nahi kiya. Dining philosophers: naive (left then right, 2 s timedlock) me 3-4 philosophers atke; ordered me deadlock nahi par fairness nahi. Mutex vs semaphore timing: 4 threads par mutex 0.163 s, spin 0.255 s, sem 0.373 s. Interview jawab "mera tareeka, naapi hui cheez nahi". Real judge nahi chalaya; Mars Pathfinder wali kahani maine verify nahi ki. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'check', title:'Practice: implement a bounded buffer producer-consumer using mutex + condition_variable',
  hook:`Ye practice maine C++17 me chalayi (asli judge nahi). **Bounded buffer capacity 8, 3 producers x 3 consumers, har producer 1 lakh items: 3 run me har baar consumed 300000, duplicates 0, missing 0, max fill 8.** Wahi kaam C pthread (mutex + pthread_cond_t) me bhi 3 run sahi. **Nahi chalaya:** stress ke liye aur zyada threads, TSan, timing comparison.`,
  points:[
    `**Analogy:** rasoi aur table ke beech 8 thaali ka rack: bhara ho to cook ruke, khaali ho to waiter ruke.`,
    `**Kadam 1:** struct me queue, cap, mutex, do condition_variable (not_full, not_empty).`,
    `**Kadam 2 (push):** unique_lock; not_full.wait(lock, size < cap); push; not_empty.notify_one().`,
    `**Kadam 3 (pop):** unique_lock; not_empty.wait(lock, !empty); pop; not_full.notify_one().`,
    `**Predicate wala wait:** wait(lock, pred) andar while loop jaisa chalta (aam parichay).`,
    `**Jaancha kaise:** har item ek unique number; consumer seen[v]++; end me duplicates aur missing ginti.`,
    `**Asli C++ nateeja (3 run):** consumed 300000, duplicates 0, missing 0, max fill 8.`,
    `**Asli C nateeja (3 run):** same: 300000, 0, 0, max fill 8.`,
    `**Max fill 8:** buffer kabhi cap se zyada nahi bhara.`,
    `**Seema:** 3x3 threads, ek VM; sirf correctness jaancha, throughput nahi.`,
    `**Nahi chalaya:** TSan, zyada threads, timing, asli judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Cap check if me karna.** (2) **Bina mutex ke condvar.** (3) **notify bhool jana.** (4) **Sirf ek run se pass maan lena.** (5) **Mere 3 run ko judge ka pass maan lena.**`
  ],
  code:{demo:false, src:`// My real C++17 code (g++ 13.3, -O2 -pthread)
void push(int v){ std::unique_lock<std::mutex> l(m); nf.wait(l, [&]{ return q.size() < cap; }); q.push(v); ne.notify_one(); }
int  pop(){ std::unique_lock<std::mutex> l(m); ne.wait(l, [&]{ return !q.empty(); }); int v = q.front(); q.pop(); nf.notify_one(); return v; }
// 3 producers x 3 consumers x 100000 items, cap 8: consumed 300000, duplicates 0, missing 0, max fill 8 (3 runs). Judge NOT run.`, note:NOTE},
  mistakes:[
    `**Cap check if me karna.** Predicate ya while me.`,
    `**notify bhool jana.** Doosra thread hamesha so sakta.`],
  quiz:[
    {q:`Mere C++ bounded buffer ka nateeja?`, a:`**300000 consumed, duplicates 0, missing 0, max fill 8 (3 run).**`},
    {q:`Do condition variables kyu?`, a:`**Ek "bhara nahi" (producer), ek "khaali nahi" (consumer) ke liye.**`}],
  recap:`Thaali rack analogy, kadam 1-3, predicate wait, jaancha kaise, C++ nateeja, C nateeja, max fill, seema, nahi chalaya, galtiyan.`,
  can:[`Bounded buffer likh sakte ho.`, `Correctness duplicates/missing se jaanch sakte ho.`]},

{ i:13, icon:'help', title:'Interview: Mutex vs semaphore — when do you use which?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Mutex: ek resource ka ek malik, wahi unlock kare. Semaphore: ek counter, ginti ke hisaab se ruk-ya-chal, koi bhi signal kar sakta. **Mere asli timing (4 threads x 5 lakh increments, 2 CPU VM): mutex 0.163 s, spinlock 0.255 s, binary semaphore 0.373 s; counter teeno me sahi.** Mera tareeka: lock ke liye mutex; signalling aur n-resources ke liye semaphore. Counting semaphore ka asli test maine nahi chalaya.`,
  points:[
    `**Analogy:** mutex = washroom ki ek chaabi; semaphore = parking me 5 slot ka board.`,
    `**Mutex:** ownership; jo lock kare wahi unlock; mutual exclusion ke liye.`,
    `**Semaphore:** counter; wait/signal; koi bhi thread signal kar sakta; signalling ya n resources ke liye (aam parichay).`,
    `**Mera timing (asli):** 4 thread: mutex 0.163 s, sem 0.373 s (binary sem as lock ~2.3x dheema mere VM par).`,
    `**Kab mutex:** ek shared structure ki rakha (jaise counter).`,
    `**Kab semaphore:** limit (3 printers), ya ek thread ka doosre ko "kaam taiyar" batana.`,
    `**Binary semaphore vs mutex:** dono 0/1 par ownership alag; binary me priority inheritance nahi hoti (aam parichay, verify karo).`,
    `**Mera asli bounded buffer:** mutex + condition variables se; semaphore wala maine nahi banaya.`,
    `**Spinlock bhi mention:** chhote critical section me; mere 4-thread test me 0.255 s.`,
    `**Seema:** mere numbers ek VM par.`,
    `**Nahi chalaya:** counting semaphore test, asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Dono ko ek bolna.** (2) **Mutex ko doosra thread unlock kare.** (3) **Semaphore ko hamesha mutex ki tarah.** (4) **Timing ko universal bolna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured on a real interview)
Mutex     : ownership; lock/unlock by the same thread; protects a critical section.
Semaphore : counter; wait()/signal() can come from different threads; limits N resources or signals events.
My timing (4 threads x 500,000, 2 CPU VM): mutex 0.163 s | spinlock 0.255 s | binary semaphore 0.373 s (counter correct in all)`, note:NOTE},
  mistakes:[
    `**Dono ko ek bolna.** Mutex me ownership hai.`,
    `**Timing ko universal bolna.** Mere numbers ek VM ke.`],
  quiz:[
    {q:`Mutex aur semaphore ka mukhya fark?`, a:`**Mutex me malik (wahi unlock); semaphore counter hai, koi bhi signal kar sakta.**`},
    {q:`Mere test me binary semaphore mutex se?`, a:`**Dheema (0.373 s vs 0.163 s).**`}],
  recap:`Chaabi analogy, mutex, semaphore, mera timing, kab mutex, kab semaphore, binary vs mutex, bounded buffer, spinlock, seema, nahi chalaya, galtiyan.`,
  can:[`Mutex aur semaphore ka fark samjha sakte ho.`, `Kab konsa use karna hai bata sakte ho.`]},

{ i:14, icon:'help', title:'Interview: Explain dining philosophers and one deadlock-free solution',
  hook:`**Mera tareeka, naapi hui cheez nahi.** 5 philosophers, 5 chamach (forks), har ko khane ke liye 2 chahiye. Naive: sab pehle left phir right: sab ek saath left utha lein to koi right nahi pa sakta: deadlock. **Mera asli test: 5 threads, barrier se saath shuru, naive me 3-4 philosophers ne apna pehla fork pakda aur 2 s timedlock par atke (deadlock dikha); ordered solution (chhota-numbered fork pehle) me ek run me 5 x 2000 meals bina atke.** **Par doosre run (6 s cutoff) me philosopher 0 aur 4 ko sirf 1 aur 10 meals mile: deadlock-free, fair nahi.**`,
  points:[
    `**Analogy:** gol mez par 5 log aur 5 chamach; sabne baayen haath ka chamach utha liya to koi khaa nahi sakta.`,
    `**Deadlock ki chaar shartein:** mutual exclusion, hold and wait, no preemption, circular wait (aam parichay).`,
    `**Naive me kaun si:** circular wait: har ek apne padosi ka intezaar.`,
    `**Mera naive test (asli):** 3-4 philosophers apna pehla fork liye 2 s timedlock par atke.`,
    `**Solution (ordered):** forks ko numbering do, hamesha chhota number pehle utha: circular wait toot jata.`,
    `**Mera ordered test (asli):** ek run: 5 x 2000 = 10,000 meals pure.`,
    `**Mera ordered fairness (asli):** doosre run (6 s cutoff) me meals 1, 1366, 2000, 2000, 10: unfair.`,
    `**Doosre hal:** sirf 4 ko ek saath baithne do (semaphore n-1), ya waiter/monitor (aam parichay, maine nahi chalaya).`,
    `**Mera timeout:** sirf pakadta hai (detection), hal nahi; naive me asli program hang ho jata.`,
    `**Seema:** ek VM, 1 ms jaan-boojh kar deri se deadlock jaldi dikhaya.`,
    `**Nahi chalaya:** semaphore (n-1) hal, monitor hal, asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Deadlock-free ko fair bolna.** (2) **Chaar shartein na batana.** (3) **Timeout ko hal bolna.** (4) **Mere ek run ko niyam maan lena.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method). Real runs by me (pthreads, 5 threads, barrier start, 1 ms hold):
naive   (left then right, 2 s timedlock): 3-4 philosophers timed out holding their first fork -> deadlock visible
ordered (lower-numbered fork first)     : run 1: 2000 meals each; run 2 (6 s cutoff): meals 1,1366,2000,2000,10 -> no deadlock, not fair
Solution to state: break circular wait by ordering resources (or allow only 4 at the table / use a waiter)`, note:NOTE},
  mistakes:[
    `**Deadlock-free ko fair bolna.** Mere ordered run me 1 aur 10 meals bhi aaye.`,
    `**Timeout ko hal bolna.** Wo deadlock pakadta hai, rokta nahi.`],
  quiz:[
    {q:`Ordered solution deadlock kyu rokta?`, a:`**Circular wait toot jata (sab chhota number pehle uthate).**`},
    {q:`Mere ordered test ne kya dikhaya?`, a:`**Deadlock nahi, par ek run me fairness nahi (1 aur 10 meals).**`}],
  recap:`Gol mez analogy, chaar shartein, naive me, mera naive, ordered, mera ordered, fairness, doosre hal, timeout, seema, nahi chalaya, galtiyan.`,
  can:[`Dining philosophers samjha sakte ho.`, `Ek deadlock-free hal bata sakte ho.`]},

{ i:15, icon:'help', title:'Interview: What is priority inversion and how is it fixed?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Priority inversion: ucch-priority H ek lock ke liye ruka hai jo kam-priority L ke paas hai, aur beech-priority M CPU le leta, L chalta nahi, isliye H bhi atka. **Maine ise asli me reproduce kiya (Linux, SCHED_FIFO threads, ek CPU par pinned): L(10) lock leta, H(30) lock chahta, M(20) 1 s CPU burn karta. Bina inheritance H ne ~1.15 s wait kiya (do run: 1.152 s, 1.151 s); PTHREAD_PRIO_INHERIT ke saath ~0.155 s aur 0.172 s.** (Mera "waited" thoda ~0.01 s upar, kyunki maine 0.05 s ghataya, asli want-time 0.06 s tha.)`,
  points:[
    `**Analogy:** VIP (H) ko ek kamre ki chaabi chahiye jo chhote karmchari (L) ke paas; beech ka manager (M) karmchari ko kaam se rok leta.`,
    `**Teen threads:** H priority 30, M 20, L 10; L lock pakde hai; H lock maangta; M CPU maangta.`,
    `**Bina inheritance (asli):** M (1 s burn) ne L ko chalne nahi diya; H ne lock ~1.15 s baad paya (do run).`,
    `**Priority inheritance (asli):** PTHREAD_PRIO_INHERIT par L ko H ki priority mili, L jaldi khatam, H ~0.155 s me (do run: 0.155 s, 0.172 s).`,
    `**Hal 1:** priority inheritance (maine chalaya).`,
    `**Hal 2:** priority ceiling (aam parichay, maine nahi chalaya).`,
    `**Hal 3:** lock chhota/avoid karna; ya H ke liye lock-free (aam parichay).`,
    `**Mera pehla galat test:** main thread RT nahi tha: L 0.2 s me khatam, inversion nahi dikha; main ko SCHED_FIFO 50 karke theek kiya.`,
    `**Mars Pathfinder ki kahani:** aksar is ke saath sunayi jaati; maine verify nahi ki, isliye yahan fact nahi ke taur par nahi.`,
    `**Seema:** ek CPU pinned, RT throttling (sched_rt_runtime_us) check nahi ki, 2 run.`,
    `**Nahi chalaya:** priority ceiling, asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Isse sirf "priority kam" kehna.** (2) **Hal me sirf priority badhana.** (3) **Bina test inheritance par bharosa.** (4) **Mere 2 run ko pakka maan lena.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# My real test (Linux, SCHED_FIFO, all threads pinned to CPU0; main thread also SCHED_FIFO 50)
L(prio10) takes lock @0.000s | H(prio30) wants lock @~0.06s | M(prio20) burns CPU 1.0 s from @0.11s
WITHOUT inheritance: H got the lock after ~1.15 s wait (runs: 1.152, 1.151)
WITH PTHREAD_PRIO_INHERIT: H got the lock after ~0.155-0.172 s
# Not run: priority ceiling; RT throttling not checked`, note:NOTE},
  mistakes:[
    `**Hal me sirf priority badhana.** Inheritance lock-holder ki priority badhata hai.`,
    `**Bina test inheritance par bharosa.** Mere test me fark 1.15 s vs ~0.16 s.`],
  quiz:[
    {q:`Mere test me bina inheritance H ka wait?`, a:`**~1.15 s (M ke 1 s burn ke baad).**`},
    {q:`Priority inheritance kya karta?`, a:`**Lock-holder L ko waiting H ki priority de deta, jaldi khatam kare.**`}],
  recap:`VIP analogy, teen threads, bina inheritance, inheritance, hal 1-3, mera galat test, Pathfinder, seema, nahi chalaya, galtiyan.`,
  can:[`Priority inversion samjha sakte ho.`, `Priority inheritance ka asar bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
