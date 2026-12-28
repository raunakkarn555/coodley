// Stage 7.1 · Chapter c7-1-2 CPU Scheduling & Synchronization · topics 6-11
const NOTE = 'Asli maine (gcc, pthreads, Linux VM 2 CPU): mutex/spinlock/binary semaphore ka contention timing (500,000 increments per thread; 1 thread: mutex 0.008 s, spin 0.005, sem 0.010; 2 threads: 0.087/0.015/0.147; 4 threads: 0.163/0.255/0.373 aur doosre run me 0.124/0.161/0.374; counter har baar sahi), 4-thread race (pichhle chapter), bounded buffer (3 producers x 3 consumers, 1 lakh items har, capacity 8, mutex + pthread condition variables: 3 run, consumed 300000, duplicates 0, missing 0), dining philosophers (naive = left-then-right with 2 s timedlock detection; ordered = lower-numbered fork first), aur Python scheduling simulator ke 5 numericals. Mera sim ki RR niyam/aging/overhead maane hue. Maine counting semaphore (n>1), readers-writers, monitors (Java synchronized), ya spurious wakeup ka test nahi chalaya (C++ std::condition_variable wala bounded buffer chalaya, topic 12); practice ka asli judge nahi chalaya. Timings ek VM ke. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'check', title:'Practice: solve 5 Gantt chart numericals (FCFS, SJF, SRTF, RR, priority) and compute avg waiting time',
  hook:`Ye practice maine Python simulator se chalayi (asli judge ya exam nahi). **Ek set: P1 (arrival 0, burst 8, priority 3), P2 (1, 4, 1), P3 (2, 9, 4), P4 (3, 5, 2). Avg waiting: FCFS 8.75, SJF 7.75, SRTF 6.50, RR (q=4) 11.75, Priority (non-preemptive, chhota number = zyada priority) 7.75.** Aap apne haath se Gantt chart banakar mere numbers se mila lo; RR ka queue-niyam (naya aaya pehle) alag hua to nateeja alag ho sakta.`,
  points:[
    `**Analogy:** gadit ke sawaal: pehle haath se hal, phir calculator se jaancho.`,
    `**Set:** P1 (0, 8, prio 3), P2 (1, 4, prio 1), P3 (2, 9, prio 4), P4 (3, 5, prio 2).`,
    `**1. FCFS:** avg waiting 8.75 (waits 0, 7, 10, 18).`,
    `**2. SJF non-preemptive:** 7.75 (waits 0, 7, 15, 9).`,
    `**3. SRTF:** 6.50 (waits 9, 0, 15, 2).`,
    `**4. RR q=4:** 11.75 (waits 12, 3, 15, 17), 7 switches.`,
    `**5. Priority non-preemptive:** 7.75 (waits 0, 7, 15, 9): SJF jaisa, mere diye priority/burst ke sanyog se; hamesha nahi.`,
    `**Method:** har time par ready list, niyam se chuno, Gantt patti, waiting = completion - arrival - burst.`,
    `**Check:** sab burst ka jod = 26 = last completion (idle nahi).`,
    `**RR ki seema:** queue niyam: naya aaya process pehle queue me, phir preempt hua; doosra niyam to alag.`,
    `**Nahi chalaya:** asli judge, exam ke diye numericals. **Verify karo.**`,
    `**Galtiyan:** (1) **Waiting me arrival na ghatana.** (2) **RR me niyam na likhna.** (3) **Priority ka matlab ulta lena.** (4) **Sirf calculator par bharosa, Gantt na banana.** (5) **Mere 5 nateeje ko tumhare set ka jawab maan lena.**`
  ],
  code:{demo:false, src:`# My simulator, set: P1(0,8,p3) P2(1,4,p1) P3(2,9,p4) P4(3,5,p2)   (lower priority number = higher priority)
FCFS 8.75 | SJF 7.75 | SRTF 6.50 | RR q=4 11.75 (7 switches) | Priority 7.75
# check: sum(bursts) = 26 = last completion. Real judge NOT run.`, note:NOTE},
  mistakes:[
    `**Waiting me arrival na ghatana.** Completion - arrival - burst.`,
    `**Priority ka matlab ulta lena.** Sawaal me likha dekho.`],
  quiz:[
    {q:`Mere set par SRTF ka avg waiting?`, a:`**6.50.**`},
    {q:`RR q=4 ka avg waiting?`, a:`**11.75 (mere queue-niyam se).**`}],
  recap:`Gadit analogy, set, FCFS, SJF, SRTF, RR, Priority, method, check, RR seema, nahi chalaya, galtiyan.`,
  can:[`5 algorithms ka avg waiting nikaal sakte ho.`, `Apna jawab simulator se jaanch sakte ho.`]},

{ i:7, icon:'warn', title:'Race condition and critical section problem',
  hook:`Race condition tab jab do threads shared data ko bina rok-tok badlein aur nateeja timing par depend kare. Critical section wo code jahan shared data chhua jata. **Asli test (pichhle chapter ka bhi): 4 threads x 10 lakh counter++: plain 36.4-38.6 lakh (expected 40 lakh); mutex aur atomic dono 40 lakh.** **Is chapter me: mutex/spinlock/semaphore se 4 threads x 5 lakh increments (20 lakh) ka counter har baar sahi aaya (koi "WRONG" nahi chhapa).** Critical section ki teen shartein (mutual exclusion, progress, bounded waiting) textbook ki hain, maine inhe alag se test nahi kiya.`,
  points:[
    `**Analogy:** ek hi ATM keypad par do log ek saath PIN: gadbad.`,
    `**Race (asli):** plain counter++ 4 threads: ~3.6-3.9 million of 4 million.`,
    `**Critical section:** wo hissa jahan shared data chhua jata (counter++).`,
    `**Teen shartein (textbook):** mutual exclusion, progress, bounded waiting (maine test nahi kiya).`,
    `**Mutual exclusion (asli):** mutex se 4 thread x 5 lakh: counter = 20 lakh, har baar sahi.`,
    `**Spinlock aur sem se bhi sahi:** teeno ne 20 lakh diye (ek bhi galat nahi).`,
    `**Kyu hota race:** counter++ = padho, badhao, likho: beech me doosra thread aa sakta.`,
    `**Race kabhi-kabhi dikhta:** mere plain test me har run alag; "ek baar sahi" ka matlab sahi nahi.`,
    `**Bachao:** lock, atomic, ya share hi na karo (thread-local).`,
    `**Seema:** meri 2 CPU VM; zyada core par race zyada dikh sakta.`,
    `**Nahi chalaya:** Peterson's algorithm, hardware test-and-set. **Verify karo.**`,
    `**Galtiyan:** (1) **Race ko "kabhi nahi hota" maanna.** (2) **Bahut bada critical section.** (3) **Lock bhool jana.** (4) **Ek run ke sahi nateeje se bharosa.** (5) **Textbook ki shartein mere test se saabit maan lena.**`
  ],
  code:{demo:false, src:`// Real results (gcc, 4 threads)
plain counter++ x 1,000,000 each : 3641150, 3806340, 3815594, 3863936 (expected 4000000)
mutex / atomic                    : 4000000 every run
// This chapter: mutex, spinlock, binary semaphore, 4 threads x 500,000 -> counter 2,000,000 every run (no WRONG printed)`, note:NOTE},
  mistakes:[
    `**Race ko "kabhi nahi hota" maanna.** Mere plain test me har run alag.`,
    `**Ek run ke sahi nateeje se bharosa.** Race kabhi-kabhi hi dikhta.`],
  quiz:[
    {q:`Critical section kya?`, a:`**Wo code jahan shared data chhua jata aur ek samay ek hi thread.**`},
    {q:`Mere plain counter ka nateeja?`, a:`**~36.4-38.6 lakh (40 lakh expected).**`}],
  recap:`ATM analogy, race asli, critical section, teen shartein, mutual exclusion, spin/sem, kyu hota, kabhi-kabhi, bachao, seema, nahi chalaya, galtiyan.`,
  can:[`Race ko samjha sakte ho.`, `Critical section pehchaan sakte ho.`]},

{ i:8, icon:'lock', title:'Mutex vs semaphore vs spinlock',
  hook:`Mutex: ek samay ek malik (sone wala intezaar). Spinlock: lock ke liye loop me ghoomte rehna. Semaphore: ek counter jo kitne log ghus sakte tay karta. **Mera asli timing (4 threads, 2 CPU VM, 5 lakh increments per thread): 1 thread: mutex 0.008 s, spin 0.005 s, sem 0.010 s. 2 threads: mutex 0.087 s, spin 0.015 s, sem 0.147 s. 4 threads: mutex 0.163 s, spin 0.255 s, sem 0.373 s (doosre run me 0.124/0.161/0.374).** Yaani 2 threads par spin sabse tez, 4 threads par (sirf 2 CPU) mutex se pichhad gaya.`,
  points:[
    `**Analogy:** mutex = washroom ki chaabi (jisne li wahi dega); spinlock = darwaze par khade hokar baar-baar dhakka; semaphore = parking ke kitne slot khaali.`,
    `**Mutex:** ek malik; jo lock le wahi unlock; wait karne wala so jata.`,
    `**Spinlock:** loop me ghoomta; thread nahi sota; chhote critical section ke liye.`,
    `**Semaphore:** counter; wait()/signal(); doosre thread bhi signal kar sakta.`,
    `**Mera timing 1 thread:** mutex 0.008, spin 0.005, sem 0.010 s.`,
    `**2 threads:** mutex 0.087, spin 0.015, sem 0.147 s: spin sabse tez.`,
    `**4 threads:** mutex 0.163, spin 0.255, sem 0.373 s; run 2: 0.124 / 0.161 / 0.374.`,
    `**Kyu spin pichhda (meri vyakhya):** CPU sirf 2 hain aur 4 thread; lock-holder ko CPU na mile aur doosre spin karte rahein (maine perf se nahi dekha).`,
    `**Binary semaphore as mutex:** sabse dheema mere test me (0.373 s).`,
    `**Seema:** ek VM, 2 CPU, ek chhota critical section; asli kaam me badlega.`,
    `**Nahi chalaya:** futex trace, zyada core, perf. **Verify karo.**`,
    `**Galtiyan:** (1) **Spinlock ko hamesha tez maanna.** (2) **Mutex aur semaphore ko ek samajhna.** (3) **Lamba kaam spinlock me.** (4) **Ek run se nateeja.** (5) **Mere VM ke timing ko sabke liye maan lena.**`
  ],
  code:{demo:false, src:`// Real timing (gcc -O2, 500,000 increments per thread, counter correct every time)
threads=1: mutex 0.008s  spinlock 0.005s  binary-sem 0.010s
threads=2: mutex 0.087s  spinlock 0.015s  binary-sem 0.147s
threads=4: mutex 0.163s  spinlock 0.255s  binary-sem 0.373s   (2nd run: 0.124 / 0.161 / 0.374)
// Only 2 CPUs: at 4 threads the spinlock lost its lead. Not run: futex trace, more cores`, note:NOTE},
  mistakes:[
    `**Spinlock ko hamesha tez maanna.** Mere 4-thread test me wo mutex se dheema tha.`,
    `**Ek run se nateeja.** Mere 4-thread mutex me 0.163 aur 0.124 aaya.`],
  quiz:[
    {q:`Mere 2-thread test me kaun sabse tez?`, a:`**Spinlock (0.015 s).**`},
    {q:`Mutex aur spinlock me fark?`, a:`**Mutex me wait karne wala sota hai; spinlock me loop me ghoomta.**`}],
  recap:`Chaabi analogy, mutex, spinlock, semaphore, timing 1, 2, 4 threads, spin pichhda, binary sem, seema, nahi chalaya, galtiyan.`,
  can:[`Teeno me fark bata sakte ho.`, `Contention me timing napa sakte ho.`]},

{ i:9, icon:'toggle', title:'Counting and binary semaphores — wait()/signal() semantics',
  hook:`Semaphore ek integer hai: wait() ghatata (0 par ruk jata), signal() badhata. Binary semaphore 0/1 (mutex jaisa), counting semaphore n tak. **Mera asli test sirf binary semaphore ka tha: 4 threads x 5 lakh increments par sem_t (value 1) ne counter sahi rakha (20 lakh) par mutex/spin se dheema (0.373 s vs 0.163/0.255).** **Counting semaphore (n>1) ka koi asli test maine nahi chalaya.**`,
  points:[
    `**Analogy:** parking: 5 slot ka counter; gaadi aayi (wait) to ghata, gayi (signal) to badha; 0 par intezaar.`,
    `**wait()/P():** value > 0 to ghatao, nahi to ruko.`,
    `**signal()/V():** value badhao, kisi sote ko jagao.`,
    `**Binary:** 0 ya 1; mutex jaisa par koi bhi thread signal kar sakta (mutex me wahi jisne lock liya).`,
    `**Counting:** n resources (jaise 3 printers); n tak ek saath.`,
    `**Mera asli (binary):** sem_init(&sm,0,1): 4 thread x 5 lakh: counter 20 lakh sahi; time 0.373 s.`,
    `**Sem ke saath dikkat:** wait/signal ka jodi bhool jana, ya galat order, deadlock.`,
    `**Counting ka asli test:** maine nahi chalaya.`,
    `**Producer-consumer me:** do counting semaphores (empty slots aur full slots) aam; maine alag se condvar wala banaya (agle pages).`,
    `**Seema:** POSIX sem_t, Linux VM; System V semaphore nahi.`,
    `**Nahi chalaya:** counting semaphore, SysV, named semaphore. **Verify karo.**`,
    `**Galtiyan:** (1) **Semaphore ko hamesha mutex ki tarah.** (2) **signal bhool jana.** (3) **Initial value galat.** (4) **Counting par bina test ke bharosa.** (5) **Mere binary test ko counting ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real (binary semaphore as a lock), POSIX
sem_t sm; sem_init(&sm, 0, 1);
void *f(void*a){ for (int i=0;i<500000;i++){ sem_wait(&sm); c++; sem_post(&sm);} return 0; }
// 4 threads -> c == 2,000,000 every run; took 0.373 s vs mutex 0.163 s / spin 0.255 s (2 CPU VM)
// NOT run: counting semaphore (init value > 1)`, note:NOTE},
  mistakes:[
    `**signal bhool jana.** Baaki threads hamesha ruke rahenge.`,
    `**Counting par bina test ke bharosa.** Maine koi counting test nahi chalaya.`],
  quiz:[
    {q:`Binary aur counting semaphore me fark?`, a:`**Binary 0/1; counting n tak.**`},
    {q:`Maine counting semaphore ka test chalaya?`, a:`**Nahi; sirf binary.**`}],
  recap:`Parking analogy, wait, signal, binary, counting, mera asli binary, dikkat, counting asli nahi, producer-consumer, seema, nahi chalaya, galtiyan.`,
  can:[`wait()/signal() ka matlab bata sakte ho.`, `Binary semaphore se counter bacha sakte ho.`]},

{ i:10, icon:'users', title:'Classic problems — producer-consumer, readers-writers, dining philosophers',
  hook:`Teen classic problems: producer-consumer (buffer), readers-writers, dining philosophers. **Asli: bounded buffer (capacity 8) me 3 producers aur 3 consumers, har producer 1 lakh items: 3 run me har baar 300000 produce, 300000 consume, sum barabar, duplicates 0, missing 0, buffer max 8 tak bhara.** **Dining philosophers (5): naive (left phir right fork) me 3-4 philosophers pehla fork pakde 2 s tak doosre ke liye atke: deadlock. Ordered (chhota-numbered fork pehle) me 5x2000 meals bina atke (ek run), par doosre run me (6 s cutoff) philosopher 0 ne 1 aur 4 ne 10 meals hi khaye, yaani deadlock-free par fair nahi.** Readers-writers maine nahi chalaya.`,
  points:[
    `**Analogy:** producer-consumer = cook aur waiter ke beech counter; dining = 5 log, 5 chamach, har ko 2 chahiye.`,
    `**Producer-consumer (asli):** buffer 8, 3x3 threads, 3 lakh items: sab sahi, 3 run.`,
    `**Readers-writers:** kai reader saath, writer akela; maine nahi chalaya.`,
    `**Dining naive (asli):** sab pehle left fork, 1 ms ruk kar right: 3-4 philosophers 2 s timeout me atke: deadlock dikha.`,
    `**Mera timeout tareeka:** 2 s timedlock detect karke chhodta, isliye program atka nahi, par asli naive hang ho jata.`,
    `**Naive ke baad meals:** sirf 1-2 philosopher khate rahe (3615 se 7187 meals 6 s me), baaki 0.`,
    `**Ordered (asli):** lower fork pehle: 1st run me 5 x 2000 = 10,000 meals pure, koi deadlock nahi.`,
    `**Ordered, 2nd run (6 s cutoff):** meals 1, 1366, 2000, 2000, 10: deadlock nahi, par fairness nahi (0 aur 4 ko kam mila).`,
    `**Seekh:** deadlock-free hona aur starvation-free hona alag baatein.`,
    `**Seema:** 2 CPU VM, 1 ms ki jaan-boojh kar deri; asli me kam hi atke.`,
    `**Nahi chalaya:** readers-writers, semaphore wala dining (n-1 log), monitor wala. **Verify karo.**`,
    `**Galtiyan:** (1) **Deadlock-free ko fair maanna.** (2) **Timeout ko deadlock ka hal samajhna.** (3) **Buffer me while ki jagah if.** (4) **Ek run se nishkarsh.** (5) **Mere kam-fair nateeje ko algorithm ka sada niyam maan lena.**`
  ],
  code:{demo:false, src:`# Real runs (gcc, pthreads)
bounded buffer cap 8, 3 producers x 3 consumers, 100000 each: consumed 300000, sums equal, duplicates 0, missing 0, max fill 8 (3 runs)
dining (5 threads, barrier start, 1 ms hold, 2 s timedlock):
  NAIVE   : 3-4 philosophers timed out holding their first fork (deadlock); meals 3615..7187 total in 6 s (1-2 eaters)
  ORDERED : 1st run 2000 each (10000 total); 2nd run (6 s cutoff) per philosopher 1,1366,2000,2000,10 -> no deadlock, not fair`, note:NOTE},
  mistakes:[
    `**Deadlock-free ko fair maanna.** Mere ordered run me ek philosopher ko 1 hi meal mila.`,
    `**Timeout ko deadlock ka hal samajhna.** Wo sirf pakadta hai, bachata nahi.`],
  quiz:[
    {q:`Mere bounded buffer test ka nateeja?`, a:`**300000 produce, 300000 consume, duplicates 0, missing 0 (3 run).**`},
    {q:`Ordered fork se kya mila aur kya nahi?`, a:`**Deadlock nahi, par fairness nahi (ek run me 1 aur 10 meals).**`}],
  recap:`Cook-waiter analogy, producer-consumer, readers-writers, dining naive, timeout tareeka, naive ke baad, ordered, ordered 2nd run, seekh, seema, nahi chalaya, galtiyan.`,
  can:[`Teen classic problems samjha sakte ho.`, `Deadlock aur starvation ka fark bata sakte ho.`]},

{ i:11, icon:'clock', title:'Monitors and condition variables',
  hook:`Monitor ek bandobast hai jisme lock aur condition variable saath hote: thread condition ke liye wait() karta (lock chhod kar so jata) aur doosra signal() karta. **Maine monitor ko pthread mutex + pthread_cond_t (C) se chalaya: bounded buffer (cap 8, 3 producers x 3 consumers, 3 lakh items): 3 run, sab sahi.** Maine wait ko hamesha while loop me rakha. **C++ std::condition_variable wala bounded buffer bhi chalaya (topic 12: 3 run sab sahi). Java synchronized/wait/notify aur spurious wakeup ka test maine nahi chalaya.**`,
  points:[
    `**Analogy:** shop ka counter: "saaman nahi to ruko" (wait), "saaman aaya" (signal).`,
    `**Condition variable:** mutex ke saath; wait(cv, mutex) lock chhodke sota, jagne par lock wapas.`,
    `**Mera code:** while (cnt == CAP) pthread_cond_wait(&notfull,&m); aur while (cnt == 0) pthread_cond_wait(&notempty,&m).`,
    `**Kyu while:** jagne ke baad shart dobara dekho (spurious wakeup aur dusre ka pehle ghusna; aam parichay, maine alag se test nahi kiya).`,
    `**signal:** doosri condition par: producer notempty, consumer notfull.`,
    `**Asli nateeja:** 3 run: 300000 in/out, sum same, duplicates 0, missing 0, max fill 8.`,
    `**Monitor:** lock + condvar + shared data ek jagah; Java me synchronized object aisa (aam parichay, maine nahi chalaya).`,
    `**C++ (asli, topic 12):** std::condition_variable.wait(lock, predicate) ke saath bounded buffer: 3 run, 300000 in/out, duplicates 0, missing 0.`,
    `**Dikkat:** signal bhool jana to sote rah jaate (lost wakeup).`,
    `**Seema:** pthread C, ek VM, chhota buffer.`,
    `**Nahi chalaya:** Java, spurious wakeup test, lost wakeup demo. **Verify karo.**`,
    `**Galtiyan:** (1) **wait ko if me rakhna.** (2) **Bina mutex ke wait.** (3) **signal bhoolna.** (4) **Shart badalkar signal na karna.** (5) **Mere C/C++ test ko Java ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real (C, pthreads): producer / consumer with a monitor-style mutex + two condition variables
pthread_mutex_lock(&m); while (cnt == CAP) pthread_cond_wait(&notfull, &m);   buf[tail]=v; ...; cnt++; pthread_cond_signal(&notempty); pthread_mutex_unlock(&m);
pthread_mutex_lock(&m); while (cnt == 0)   pthread_cond_wait(&notempty, &m);  v=buf[head]; ...; cnt--; pthread_cond_signal(&notfull);  pthread_mutex_unlock(&m);
// 3 runs: consumed 300000, duplicates 0, missing 0.  NOT run: Java wait/notify, spurious wakeup test (C++ version: see practice page)`, note:NOTE},
  mistakes:[
    `**wait ko if me rakhna.** Jagne ke baad shart dobara dekhne ke liye while.`,
    `**signal bhoolna.** Doosra thread hamesha so sakta.`],
  quiz:[
    {q:`Condition variable ke saath mutex kyu?`, a:`**Shart check aur wait ek saath safe ho; wait lock chhodkar sota hai.**`},
    {q:`wait while me kyu?`, a:`**Jagne par shart dobara dekhni padti (spurious wakeup/doosre thread ke karan).**`}],
  recap:`Counter analogy, condvar, mera code, kyu while, signal, asli nateeja, monitor, C++, dikkat, seema, nahi chalaya, galtiyan.`,
  can:[`Monitor-style bounded buffer likh sakte ho.`, `while me wait ka kaaran bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
