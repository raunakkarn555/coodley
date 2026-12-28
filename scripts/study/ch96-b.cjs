// Stage 7.1 · Chapter c7-1-3 Deadlocks · topics 5-9
const NOTE = 'Asli maine (Linux VM, gcc, Python, Postgres 16): trylock-and-back-off se livelock banane ki koshish ki: 3 s ke 5 runs (alag-alag sleep ke saath bhi, aur ek CPU par taskset se bhi): dono threads ne hamesha aage badhe (successes 1774-3687 per thread); livelock NAHI bana, sirf retries ka kharcha dikha. Pichhle chapter ke nateeje: dining philosophers ordered run 2 me ek philosopher ko 1 meal aur doosre ko 10 (unfair), aur mera toy priority sim jisme low job 200 unit tak nahi chala. Two-mutex deadlock C me (futex wait, CPU 0, 3 s baad bhi zinda) aur lock-ordering fix (4,00,000 sections 0.045 s). Banker (textbook-jaisa, 5 process): 16 safe sequences. Banker ke 3 problems Python me. Postgres 16 me ulte-order updates se "deadlock detected" aur consistent order se 0 errors. Mere Banker request tests ek hi starting state par ALAG-ALAG chalaye (sequential nahi), isliye textbook ke sequential jawab se alag ho sakte (P4 (3,3,0): mere me "unsafe deny", textbook me sequentially "not available"). Maine MySQL/InnoDB, retry loop code, SELECT FOR UPDATE ordering, advisory locks, lockdep, ya asli judge nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'repeat', title:'Livelock and starvation vs deadlock',
  hook:`Deadlock: sab ruke, kuch nahi chalta (CPU 0). Livelock: sab chal rahe par koi aage nahi badhta. Starvation: ek ko baar-baar mauka nahi milta. **Maine trylock-and-back-off se livelock banane ki koshish ki: 5 runs (alag sleep, aur ek CPU par bhi): dono threads ne har baar aage badhe (successes 1774 se 3687 per thread, 3 s me); livelock NAHI bana, sirf retries ka kharcha dikha.** Starvation ke asli udaharan pichhle chapter ke: ordered dining me ek philosopher ko 1 meal aur doosre ko 10, aur toy priority sim me low job 200 unit tak nahi chala.`,
  points:[
    `**Analogy:** deadlock = dono gaadi khadi; livelock = dono ek-doosre ko raasta dene ke chakkar me baar-baar ek hi taraf hat rahe; starvation = ek gaadi ko hamesha last me mauka.`,
    `**Deadlock (asli):** teeno thread soye (futex), CPU ticks 0.`,
    `**Livelock ki koshish (asli):** do threads, pehla lock le, doosra trylock, na mile to pehla chhodkar rukte aur dobara.`,
    `**Mera nateeja:** livelock nahi bana: 5 runs me dono ne successes kiye (1774 se 3687), retries bhi (1815 se 3703).`,
    `**Kyu nahi bana (meri vyakhya):** thread timing me chhota fark symmetry tod deta; ek CPU par pinned (taskset) bhi aage badhe (maine isse zyada nahi khoja).`,
    `**Livelock ka matlab:** CPU chalta par kaam nahi; mera test me kaam hua isliye ye livelock nahi tha.`,
    `**Seekh:** livelock banana asaan nahi; zaroori hai ki mera jaise tareeke me randomized back-off lagta (aam parichay, maine nahi test kiya).`,
    `**Starvation (asli, pichhle chapter):** ordered dining run 2: meals 1, 1366, 2000, 2000, 10.`,
    `**Starvation (toy):** low-priority job 200 unit tak kabhi nahi chala; aging se t=162.`,
    `**Fark:** deadlock me ruke, livelock me chalte par bekaar, starvation me koi ek peeche reh jaye.`,
    `**Nahi chalaya:** asli livelock ka demo (nahi bana), randomized back-off. **Verify karo.**`,
    `**Galtiyan:** (1) **Starvation ko deadlock bolna.** (2) **Livelock ko "busy kaam" samajhna.** (3) **Back-off me fixed time (symmetry).** (4) **Mere na-bane livelock ko "livelock hota hi nahi" maan lena.** (5) **Deadlock-free ko fair maanna.**`
  ],
  code:{demo:false, src:`// My attempt at livelock: lock first, trylock second, on failure release first + back off 200 us, repeat
// 5 runs (3 s each; different sleeps; one pinned to CPU0): BOTH threads made progress every time
//   e.g. T0 successes 1878 retries 3655 | T1 successes 3637 retries 1889  -> not a livelock, just wasted retries
// Starvation seen earlier: dining (ordered, run 2) meals 1,1366,2000,2000,10 ; toy priority job waited 200 units`, note:NOTE},
  mistakes:[
    `**Starvation ko deadlock bolna.** Starvation me baaki chalte rehte.`,
    `**Mere na-bane livelock ko "hota hi nahi" maan lena.** Maine bas ye ek tareeka try kiya.`],
  quiz:[
    {q:`Mere livelock test ka nateeja?`, a:`**Livelock nahi bana; dono threads aage badhe (retries ka kharcha dikha).**`},
    {q:`Deadlock aur livelock ka fark?`, a:`**Deadlock me ruke (CPU 0); livelock me chalte par aage nahi badhte.**`}],
  recap:`Gaadi analogy, deadlock, livelock koshish, mera nateeja, kyu nahi bana, livelock ka matlab, seekh, starvation asli, starvation toy, fark, nahi chalaya, galtiyan.`,
  can:[`Teeno ka fark bata sakte ho.`, `Back-off me randomness ki zaroorat samajh sakte ho.`]},

{ i:6, icon:'check', title:'Practice: write a two-mutex deadlock in code, then fix it with consistent lock ordering',
  hook:`Ye practice maine C me chalayi (asli judge nahi). **Buggy: T1 lock a phir b, T2 lock b phir a (100 ms deri ke saath): 1 s baad teeno threads futex par soye, CPU ticks 0, 3 s baad bhi zinda: kill -9 karna pada. Fixed (dono a phir b): 4,00,000 critical sections 0.045 s me, normal exit.** Python ya Java ya Go me maine nahi likha.`,
  points:[
    `**Analogy:** do log dono ek-doosre ka darwaza pakad kar khade; fix: pehle ye darwaza, phir wo.`,
    `**Kadam 1:** pthread_mutex a, b; T1: lock(a), lock(b); T2: lock(b), lock(a).`,
    `**Kadam 2:** pehle lock ke baad usleep(100000) (taaki dono pehla lock le lein).`,
    `**Kadam 3:** chalao, dekho hang: /proc/PID/task/*/status me state S, wchan futex_do_wait, CPU ticks 0.`,
    `**Asli (buggy):** 1 s baad tid 185, 187, 188 sab S/futex_do_wait; 3 s baad bhi zinda.`,
    `**Fix:** T2 ko bhi a phir b (consistent order).`,
    `**Asli (fixed):** "finished, critical sections done: 400000", real 0.045 s.`,
    `**Bina usleep ke:** ye bug kabhi-kabhi hi aata; isliye test me deri jaan-boojh kar.`,
    `**Detect kaise karte:** gdb/pstack se thread stacks dekhna; maine nahi chalaya (sirf /proc se state).`,
    `**Seekh:** order ek jagah likho (comment/doc).`,
    `**Nahi chalaya:** gdb, Python/Java/Go, judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina deri ke test karke "bug nahi hai" maanna.** (2) **Hang ko bina timeout ke chhodna.** (3) **Order ka niyam baaki code me na likhna.** (4) **Sirf ek jagah fix, doosri jagah ulta.** (5) **Mere ek run ko judge ka pass maan lena.**`
  ],
  code:{demo:false, src:`// Buggy: T1: lock(a) ... lock(b)   T2: lock(b) ... lock(a)   (usleep(100000) after the first lock)
// Real: after 1 s -> all 3 threads state S, wchan=futex_do_wait, CPU ticks 0 ; alive after 3 s ; killed with kill -9
// Fixed: both threads lock(a) then lock(b)  ->  "finished, critical sections done: 400000" in 0.045 s
// Not run: gdb thread backtraces, Python/Java/Go versions, a real judge`, note:NOTE},
  mistakes:[
    `**Bina deri ke test karke "bug nahi hai" maanna.** Race jaisa, ye bhi timing par.`,
    `**Hang ko bina timeout ke chhodna.** Mene timeout ya kill ke saath chalaya.`],
  quiz:[
    {q:`Meri fix kya thi?`, a:`**Dono threads pehle a phir b (consistent lock order).**`},
    {q:`Fixed version ka nateeja?`, a:`**400000 sections, 0.045 s, normal exit.**`}],
  recap:`Darwaza analogy, kadam 1-3, asli buggy, fix, asli fixed, bina usleep, detect, seekh, nahi chalaya, galtiyan.`,
  can:[`Do-mutex deadlock likh sakte ho.`, `Lock ordering se theek kar sakte ho.`]},

{ i:7, icon:'calc', title:'Practice: solve 3 Banker\'s algorithm safe-sequence problems',
  hook:`Ye practice maine Python se chalayi (asli judge nahi). **Problem 1 (5 process, A=10 B=5 C=7): available (3,3,2): safe, sequence P1, P3, P0, P2, P4 (16 safe sequences, 120 me se). Problem 2 (4 process, 2 resource, available (0,0)): unsafe. Problem 3 (ek resource, 12 units; P0 5/10, P1 2/4, P2 2/9): available 3: safe (P1, P0, P2); agar P2 ko 1 aur de dein (available 2): unsafe.** Request tests (P1 (1,0,2), P4 (3,3,0), P0 (0,2,0)) maine ek hi starting state par ALAG-ALAG chalaye: P1 grant, P4 deny (unsafe), P0 grant; textbook sequential chalata hai, isliye uske jawab alag ho sakte.`,
  points:[
    `**Analogy:** udhaar ki gadit: pehle dekho sab ko wapas karne layak bacha ya nahi.`,
    `**Method:** need = max - alloc; work = available; koi process jiska need <= work: use pura maano, work += alloc; dohrao.`,
    `**Problem 1 (asli):** safe: P1, P3, P0, P2, P4; 16 safe sequences.`,
    `**Problem 2 (asli):** alloc [[1,0],[0,1],[1,1],[0,0]], need [[1,1],[1,0],[0,1],[2,2]], available (0,0): koi process shuru nahi: unsafe.`,
    `**Problem 3 (asli):** 12 units; alloc 5, 2, 2, need 5, 2, 7, available 3: safe: P1, P0, P2.`,
    `**Problem 3 unsafe variant (asli):** P2 ko 1 aur (alloc 5, 2, 3; need 5, 2, 6; available 2): sirf P1 chal sakta (available 4); P0 ko 5, P2 ko 6 chahiye: unsafe.`,
    `**Request tests (mera, har ek original state par alag):** P1 (1,0,2) GRANT; P4 (3,3,0) DENY (unsafe); P0 (0,2,0) GRANT.`,
    `**Textbook alag kyu:** textbook P1 ki request manne ke BAAD P4, phir P0 par jaata (sequential); mera test nahi.`,
    `**Jaanch:** brute force se 16/120 safe sequences ginna.`,
    `**Seekh:** request jaanch me pehle available check, phir naya state banakar safe check.`,
    `**Nahi chalaya:** sequential request chain, asli judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Need = Max + Alloc.** (2) **Sirf available se request check, safe check nahi.** (3) **Sequential aur independent requests milana.** (4) **Sirf ek safe sequence ko poora jawab maanna.** (5) **Mere 3 problems ko judge ka pass maan lena.**`
  ],
  code:{demo:false, src:`# My Python results
P1 (A=10,B=5,C=7)           : available (3,3,2) -> safe, sequence P1,P3,P0,P2,P4 ; 16 safe sequences out of 120
P2 (4 proc, 2 res)          : available (0,0)   -> unsafe
P3 (1 resource, 12 units)   : available 3 -> safe (P1,P0,P2) ; if P2 holds 1 more (available 2) -> unsafe
Requests on the ORIGINAL state, each tested separately: P1 (1,0,2) GRANT | P4 (3,3,0) DENY unsafe | P0 (0,2,0) GRANT
# A textbook applies them one after another (state changes) -> its answers can differ. Real judge NOT run.`, note:NOTE},
  mistakes:[
    `**Sequential aur independent requests milana.** Mere P4 aur P0 ke jawab isi wajah se textbook se alag ho sakte.`,
    `**Need = Max + Alloc.** Sahi: Max - Alloc.`],
  quiz:[
    {q:`Problem 2 (available 0,0) safe?`, a:`**Nahi; unsafe.**`},
    {q:`Problem 3 me available 3 par safe sequence?`, a:`**P1, P0, P2.**`}],
  recap:`Gadit analogy, method, problem 1, problem 2, problem 3, unsafe variant, request tests, textbook alag, jaanch, seekh, nahi chalaya, galtiyan.`,
  can:[`Banker se safe sequence nikaal sakte ho.`, `Request grant karna ya nahi tay kar sakte ho.`]},

{ i:8, icon:'help', title:'Interview: What are the four conditions for deadlock?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Chaar shartein (Coffman): mutual exclusion, hold and wait, no preemption, circular wait; chaaron ek saath ho tabhi deadlock. **Mera asli example (C): T1 lock a phir b, T2 lock b phir a: mutex (mutual exclusion), pakde hue doosra maangna (hold and wait), mutex chheen nahi sakte (no preemption), a->b / b->a (circular wait). 1 s baad teeno thread futex par soye, CPU ticks 0.** Fix: sab pehle a phir b (circular wait toota): 4,00,000 sections 0.045 s me.`,
  points:[
    `**Analogy:** gali me do gaadi aamne-saamne: gali chhoti (mutual exclusion), koi peeche nahi hat rahi (no preemption/hold), dono ek-doosre ka intezaar (circular wait).`,
    `**1. Mutual exclusion:** resource ek samay ek hi ke paas.`,
    `**2. Hold and wait:** ek resource pakde hue doosra maangna.`,
    `**3. No preemption:** pakda hua resource zabardasti nahi chhina ja sakta.`,
    `**4. Circular wait:** processes ka chakra jisme har ek agle ka intezaar kare.`,
    `**Mera asli udaharan:** T1 a->b, T2 b->a: chaaron mile; hang (CPU ticks 0).`,
    `**Ek tod do to rukta:** mera fix circular wait todta: koi hang nahi.`,
    `**Banker/RAG ka jodna:** RAG me cycle dikhta (mera DFS True), Banker avoid karta.`,
    `**Practical:** lock ordering sabse aasaan.`,
    `**Seema:** mera example do-mutex; asli systems me aur resources.`,
    `**Nahi chalaya:** asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Chaaron me se kuch shartein hi batana.** (2) **"Koi ek condition kaafi hai" kehna.** (3) **Circular wait ko hold and wait samajhna.** (4) **Bina udaharan ke ratna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method). All four Coffman conditions must hold at once:
mutual exclusion | hold and wait | no preemption | circular wait
# My C example: T1: lock a -> lock b, T2: lock b -> lock a  => all four hold; threads sleep on futex, CPU ticks 0
# Fix: both lock a then b (break circular wait) -> 400000 sections in 0.045 s`, note:NOTE},
  mistakes:[
    `**"Koi ek condition kaafi hai" kehna.** Chaaron ek saath chahiye.`,
    `**Bina udaharan ke ratna.** Apna chhota code udaharan do.`],
  quiz:[
    {q:`Deadlock ke liye kitni shartein ek saath?`, a:`**Chaaron: mutual exclusion, hold and wait, no preemption, circular wait.**`},
    {q:`Meri fix kaunsi todti?`, a:`**Circular wait.**`}],
  recap:`Gali analogy, chaaron shartein, mera udaharan, ek tod do, RAG/Banker, practical, seema, nahi chalaya, galtiyan.`,
  can:[`Chaaron conditions udaharan ke saath bata sakte ho.`, `Ek tod kar deadlock rokna samjha sakte ho.`]},

{ i:9, icon:'shield', title:'Interview: How do databases and application code avoid deadlocks in practice?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Database: detect karke ek transaction abort. Application: lock/row ka consistent order, chhote transactions, aur deadlock error par retry. **Asli (Postgres 16, deadlock_timeout=1s): ulte order ke updates me ek ko "ERROR: deadlock detected" (DB ne victim chuna), doosra commit hua; wahi do transactions dono pehle row 1 phir row 2 lock karein to 0 errors aur dono commit (balances 95 aur 105).** Retry code, MySQL aur SELECT FOR UPDATE ordering maine nahi chalaya.`,
  points:[
    `**Analogy:** bank me do clerk: ya to order tay (pehle id chhota), ya jam hua to ek ko wapas bhejo.`,
    `**DB (asli):** deadlock_timeout 1 s ke baad detection: ek transaction "deadlock detected" se abort.`,
    `**Application 1 (asli):** consistent order: dono transactions id=1 phir id=2: errors 0, dono commit, balances 95 aur 105.`,
    `**Application 2:** transaction chhota rakho (kam der lock).`,
    `**Application 3:** deadlock error par retry (aam tareeka; maine retry loop nahi chalaya).`,
    `**Application 4:** ek saath saari rows pehle sorted order me lock (jaise SELECT ... ORDER BY id FOR UPDATE; maine nahi chalaya).`,
    `**Mera DB test ka result (asli):** s1 abort (victim), s2 commit; balances 105 aur 95.`,
    `**OS/threads me:** lock ordering (mera C fix), trylock/timedlock timeout (pichhle chapter) .`,
    `**Detection ka kharcha:** deadlock_timeout tak intezaar (mere test me 1 s).`,
    `**Seema:** sirf Postgres, chhota 2-row test; MySQL InnoDB ka behavior alag ho sakta.`,
    `**Nahi chalaya:** MySQL, retry loop, FOR UPDATE ordering, advisory locks. **Verify karo.**`,
    `**Galtiyan:** (1) **Deadlock error ko app crash banana.** (2) **Alag-alag jagah rows ka ulta order.** (3) **Lamba transaction.** (4) **Retry bina limit ke.** (5) **Mere Postgres test ko sab DB ka saboot maan lena.**`
  ],
  code:{demo:false, src:`-- Real Postgres 16 (deadlock_timeout = 1s)
-- opposite order (T1: id 1 then 2 ; T2: id 2 then 1)  -> T1: ERROR: deadlock detected ; T2 committed ; balances id1=105, id2=95
-- consistent order (both: id 1 then id 2)               -> 0 errors, both committed        ; balances id1=95,  id2=105
-- App-side ideas NOT run by me: retry loop on SQLSTATE 40P01, SELECT ... ORDER BY id FOR UPDATE, MySQL InnoDB`, note:NOTE},
  mistakes:[
    `**Deadlock error ko app crash banana.** Retry (limit ke saath) karo.`,
    `**Alag-alag jagah rows ka ulta order.** Mere test me wahi deadlock laya.`],
  quiz:[
    {q:`Mere consistent-order test me errors?`, a:`**0; dono commit (balances 95 aur 105).**`},
    {q:`DB deadlock ka kya karta?`, a:`**Detect karke ek transaction abort (victim).**`}],
  recap:`Clerk analogy, DB asli, application 1-4, mera DB nateeja, OS me, detection kharcha, seema, nahi chalaya, galtiyan.`,
  can:[`DB deadlock ka retry plan bana sakte ho.`, `Consistent order ka asar bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
