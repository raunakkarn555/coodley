// Stage 7.1 · Chapter c7-1-3 Deadlocks · topics 0-4
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, 2 CPU, gcc): C me two-mutex deadlock banaya: T1 lock a phir b, T2 lock b phir a (pehle 100 ms rukkar taaki dono pehla lock le lein). 1 s baad teeno thread (main + 2) state S, wchan futex_do_wait, process ke CPU ticks 0, 3 s baad bhi zinda; kill -9 se roka. Fix: dono a phir b: 4,00,000 critical sections 0.045 s me, koi hang nahi. Banker algorithm + RAG cycle-DFS Python me (Silberschatz textbook-jaisa example: 5 process, A=10 B=5 C=7). Postgres 16 (temp cluster, deadlock_timeout=1s, postgres OS-user se kyunki root se nahi chalta) me do transactions ulte order se update: ek ko "ERROR: deadlock detected" aaya, doosra commit hua. Trylock-and-back-off se livelock banane ki koshish ki: nahi bana (dono threads aage badhe). Maine MySQL/InnoDB, multi-instance detection algorithm, rollback-vs-kill ke alag demo, ya asli OS ka deadlock detector nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'lock', title:'Deadlock definition and the four Coffman conditions',
  hook:`Deadlock tab jab kuch processes/threads ek-doosre ke resource ka intezaar karte rahein aur koi aage na badhe. **Asli test (C): T1 pehle lock a phir b maangta, T2 pehle b phir a. Dono pehla lock le lete, doosre par atak jaate. 1 s baad teeno threads (main + 2) sleeping (futex_do_wait), process ke CPU ticks 0, aur 3 s baad bhi zinda: hang.** Isme chaaron Coffman shartein dikhti hain: mutual exclusion, hold and wait, no preemption, circular wait.`,
  points:[
    `**Analogy:** gali ke dono taraf se gaadi aayi, dono ruki hain, koi peeche nahi hat raha.`,
    `**Mutual exclusion:** mutex ek samay ek hi thread ke paas (mere code me pthread_mutex).`,
    `**Hold and wait:** T1 lock a pakde hue b ka intezaar karta; T2 lock b pakde hue a ka.`,
    `**No preemption:** mutex ko OS zabardasti chheen nahi sakta.`,
    `**Circular wait:** T1 -> b (T2 ke paas), T2 -> a (T1 ke paas): chakra.`,
    `**Asli dekha:** 1 s baad teeno thread state S (sleeping), wchan futex_do_wait, CPU ticks 0: koi kaam nahi, sirf intezaar.`,
    `**3 s baad:** process abhi bhi zinda; maine kill -9 se roka.`,
    `**Mera 100 ms ka usleep:** jaan-boojh kar pehla lock lene ke baad ruka taaki dono ek-doosre ka lock le lein (bina deri ke kabhi-kabhi nahi atakta).`,
    `**Chaaron zaroori:** ek bhi tod do to deadlock nahi (agle pages: prevention).`,
    `**Seekh:** deadlock me CPU nahi jalta; livelock me jalta (alag page).`,
    `**Nahi chalaya:** zyada resources wale deadlock. **Verify karo.**`,
    `**Galtiyan:** (1) **Chaaron shartein na pehchaanna.** (2) **Deadlock ko "slow program" samajhna.** (3) **Sirf ek condition par dhyaan.** (4) **Ek run ke na-atakne se bharosa.** (5) **Mere do-mutex ko har deadlock ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real test (gcc, pthreads): T1: lock a, lock b   T2: lock b, lock a   (100 ms pause after the first lock)
// after 1 s: tid 185 state=S wchan=futex_do_wait | tid 187 state=S futex_do_wait | tid 188 state=S futex_do_wait
// process CPU ticks (utime+stime) = 0 ; still alive after 3 s -> deadlock (killed by me with kill -9)
// Coffman: mutual exclusion (mutex), hold and wait (holds a wants b), no preemption, circular wait (a->b / b->a)`, note:NOTE},
  mistakes:[
    `**Deadlock ko "slow program" samajhna.** Mere test me CPU ticks 0 the: kuch chal hi nahi raha.`,
    `**Ek run ke na-atakne se bharosa.** Bina deri ke mera code bhi kabhi nahi atakta.`],
  quiz:[
    {q:`Coffman ki chaar shartein?`, a:`**Mutual exclusion, hold and wait, no preemption, circular wait.**`},
    {q:`Mere deadlock me CPU ticks?`, a:`**0: threads futex par soye the.**`}],
  recap:`Gali analogy, mutual exclusion, hold and wait, no preemption, circular wait, asli dekha, 3 s baad, mera usleep, chaaron zaroori, seekh, nahi chalaya, galtiyan.`,
  can:[`Chaaron conditions pehchaan sakte ho.`, `Deadlock ko code me reproduce kar sakte ho.`]},

{ i:1, icon:'branch', title:'Resource allocation graph — reading cycles',
  hook:`Resource allocation graph (RAG) me process aur resource nodes hote, "resource -> process" matlab mila hua, "process -> resource" matlab maang raha. **Mera Python DFS: R1->P1 (mila), P2->R1 (maang), R2->P2 (mila), P1->R2 (maang): cycle = True (deadlock jaisa). Ek edge hata do (P1->R2 nahi): cycle = False.** Dhyan: har resource ka ek hi instance ho tabhi cycle = deadlock; multi-instance me cycle ka matlab sirf "ho sakta hai" (aam parichay, maine multi-instance test nahi kiya).`,
  points:[
    `**Analogy:** naksha jisme kaun kiska intezaar kar raha, teer se dikhaya.`,
    `**Nodes:** circle = process (P1, P2), box = resource (R1, R2).`,
    `**Assignment edge:** R -> P (mila hua). **Request edge:** P -> R (maang raha).`,
    `**Mera cycle test (asli, Python DFS):** R1->P1, P2->R1, R2->P2, P1->R2: has_cycle = True.`,
    `**Bina cycle:** R1->P1, P2->R1, R2->P2 (P1 kuch nahi maangta): has_cycle = False.`,
    `**Single instance:** cycle = deadlock (aam parichay).`,
    `**Multiple instance:** cycle ho sakta par deadlock zaroori nahi; maine nahi test kiya.`,
    `**Mere C deadlock se mel:** a, b dono single-instance mutex; T1 holds a wants b; T2 holds b wants a: wahi cycle.`,
    `**Cycle dhundhna:** DFS, back-edge (stack me wahi node) milne par cycle.`,
    `**Seema:** mera graph 4 edges ka; badi graphs par performance nahi napi.`,
    `**Nahi chalaya:** multi-instance RAG, wait-for graph se compare. **Verify karo.**`,
    `**Galtiyan:** (1) **Teer ki disha ulti padhna.** (2) **Multi-instance me cycle ko hamesha deadlock maanna.** (3) **Request aur assignment edge milana.** (4) **Bina cycle ke bhi deadlock sochna (single instance me nahi hota).** (5) **Mere 4-edge graph ko poora saabit maan lena.**`
  ],
  code:{demo:false, src:`# My Python DFS cycle check (single-instance resources)
edges = [('R1','P1'), ('P2','R1'), ('R2','P2'), ('P1','R2')]   # R->P assigned, P->R requested
has_cycle(edges)                                  # True   (deadlock for single-instance resources)
has_cycle([('R1','P1'), ('P2','R1'), ('R2','P2')])  # False  (P1 not waiting for anything)
# Multi-instance resources: a cycle is NOT enough to say deadlock (not tested by me)`, note:NOTE},
  mistakes:[
    `**Multi-instance me cycle ko hamesha deadlock maanna.** Maine ye test nahi kiya.`,
    `**Teer ki disha ulti padhna.** R->P mila hua, P->R maang.`],
  quiz:[
    {q:`Mere pehle graph me cycle?`, a:`**Haan (True): R1->P1->R2->P2->R1.**`},
    {q:`Single-instance me cycle ka matlab?`, a:`**Deadlock.**`}],
  recap:`Naksha analogy, nodes, assignment/request edge, mera cycle test, bina cycle, single instance, multi instance, C se mel, DFS, seema, nahi chalaya, galtiyan.`,
  can:[`RAG padh sakte ho.`, `Cycle DFS se dhundh sakte ho.`]},

{ i:2, icon:'shield', title:'Deadlock prevention — attacking each condition',
  hook:`Prevention ka tareeka: chaaron Coffman conditions me se ek tod do. **Mera asli fix: lock ordering (circular wait todna): T1 aur T2 dono pehle a phir b: 4,00,000 critical sections 0.045 s me, koi hang nahi (buggy version ke muqable, jo atak gaya).** **Maine hold-and-wait todne ka tareeka (trylock, na mile to chhodkar back-off) bhi chalaya: koi deadlock nahi, par ~half tries fail (T0: 1878 safal vs 3655 retries ek run me), yaani kaam ka kaafi hissa barbaad.**`,
  points:[
    `**Analogy:** gali me "pehle chhota number ki gaadi guzregi" ka niyam.`,
    `**Circular wait todna (asli):** sab locks ko number do, hamesha chhota pehle.`,
    `**Mera nateeja:** dono threads a phir b: 4,00,000 sections 0.045 s: hang nahi.`,
    `**Hold and wait todna:** saare locks ek saath lo ya na lo (trylock + chhodna). Mera test: koi deadlock nahi.`,
    `**Trylock ka kharcha (asli):** 3 s me ek run: T0 successes 1878, retries 3655; T1 successes 3637, retries 1889: bahut retries.`,
    `**No preemption todna:** resource zabardasti wapas (jaise DB transaction abort); mutex me aam taur par nahi.`,
    `**Mutual exclusion todna:** resource share-able banao (jaise read-only); sab jagah mumkin nahi.`,
    `**Sabse practical (meri rai):** lock ordering; ek jagah likh do kaun pehle.`,
    `**Seema:** do locks ka chhota example; badi code me order ka palan mushkil.`,
    `**Seekh:** prevention niyam lagakar rokta, par kuch concurrency ghatata.`,
    `**Nahi chalaya:** global lock-order checker, lockdep. **Verify karo.**`,
    `**Galtiyan:** (1) **Order ka niyam kuch jagah todna.** (2) **Trylock me bina back-off ke busy loop.** (3) **Saare locks ek bada lock bana dena (concurrency khatam).** (4) **Order ko comment me bhi na likhna.** (5) **Mere do-lock fix ko badi system ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// My real fix: both threads take a then b (breaks circular wait)
void *t2(void*x){ pthread_mutex_lock(&a); pthread_mutex_lock(&b); done++; pthread_mutex_unlock(&b); pthread_mutex_unlock(&a); }
// result: 400000 critical sections in 0.045 s, finished normally
// trylock + back-off variant (breaks hold-and-wait): no deadlock, but one 3 s run: T0 1878 ok / 3655 retries, T1 3637 ok / 1889 retries`, note:NOTE},
  mistakes:[
    `**Order ka niyam kuch jagah todna.** Ek jagah ulta lock to deadlock wapas.`,
    `**Saare locks ka ek bada lock.** Concurrency ghat jati.`],
  quiz:[
    {q:`Meri fix kaunsi condition todti?`, a:`**Circular wait (sab pehle a phir b).**`},
    {q:`Trylock back-off ka nuksaan?`, a:`**Bahut retries (mere run me ~2 retries per success).**`}],
  recap:`Gali niyam analogy, circular wait, mera nateeja, hold and wait, trylock kharcha, no preemption, mutual exclusion, practical, seema, seekh, nahi chalaya, galtiyan.`,
  can:[`Lock ordering lagakar deadlock hata sakte ho.`, `Prevention ki keemat bata sakte ho.`]},

{ i:3, icon:'calc', title:'Deadlock avoidance — safe state and Banker\'s algorithm',
  hook:`Avoidance me OS har request par dekhta ki dene ke baad "safe state" rahegi ya nahi. Banker's algorithm iska classic tareeka. **Mera Python implementation, textbook-jaisa example (5 process, A=10 B=5 C=7): available (3,3,2); need matrix nikla; safe sequence mili (mera code ki pehli mili): P1, P3, P0, P2, P4. Brute force se maine saare 120 permutations jaanche: 16 safe sequences, aur meri sequence unme thi.** Seekh: safe sequence ek se zyada ho sakti.`,
  points:[
    `**Analogy:** banker udhaar tabhi deta jab uske baad bhi sab graahakon ko poora de sake.`,
    `**Safe state:** koi aisa order jisme sab process pura ho sakein.`,
    `**Need = Max - Allocation:** mere example me need: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1).`,
    `**Available:** (10,5,7) - allocated = (3,3,2).`,
    `**Mera safe sequence (code):** P1, P3, P0, P2, P4 (pehla jo mila; lowest index pehle).`,
    `**Brute force (asli):** 120 me se 16 permutations safe; mera sequence unme se ek.`,
    `**Doosri sequence:** P1, P3, P4, P0, P2 bhi un 16 me hai (maine check kiya); isliye ek se zyada safe sequences.`,
    `**Request check:** maana ki do, naya state banao, safe hai to do, nahi to ruko.`,
    `**Kharcha:** Banker ke liye har process ka maximum pehle se pata chahiye (asli OS me kam hota; aam parichay).`,
    `**Seema:** textbook ka chhota example; asli OS Banker nahi chalata (aam parichay, verify karo).`,
    `**Nahi chalaya:** badi sankhya ke process par speed. **Verify karo.**`,
    `**Galtiyan:** (1) **Unsafe ko deadlock maanna (unsafe me deadlock ho sakta, zaroori nahi).** (2) **Sirf ek sequence ko "ek hi" maanna.** (3) **Need = Max + Alloc likhna.** (4) **Available me allocated na ghatana.** (5) **Mere example ko asli OS ka behavior maan lena.**`
  ],
  code:{demo:false, src:`# My Banker implementation (textbook-style example: A=10, B=5, C=7)
alloc = [[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]]; max = [[7,5,3],[3,2,2],[9,0,2],[2,2,2],[4,3,3]]
need  = max - alloc = [[7,4,3],[1,2,2],[6,0,0],[0,1,1],[4,3,1]]   available = [3,3,2]
safe(...) -> (True, [1, 3, 0, 2, 4])           # P1, P3, P0, P2, P4
# brute force over 120 permutations: 16 safe sequences, mine is one of them`, note:NOTE},
  mistakes:[
    `**Unsafe ko deadlock maanna.** Unsafe state me deadlock ho sakta, hota hi ho aisa nahi.`,
    `**Available me allocated na ghatana.** (3,3,2) isi se aaya.`],
  quiz:[
    {q:`Mere example me safe sequences kitni?`, a:`**16 (120 permutations me), aur meri code ki sequence unme thi.**`},
    {q:`Need ka formula?`, a:`**Max - Allocation.**`}],
  recap:`Banker analogy, safe state, need, available, mera sequence, brute force, textbook sequence, request check, kharcha, seema, nahi chalaya, galtiyan.`,
  can:[`Safe sequence nikaal sakte ho.`, `Banker se request jaanch sakte ho.`]},

{ i:4, icon:'search', title:'Deadlock detection and recovery — kill process, rollback, preempt',
  hook:`Detection me deadlock hone dete, phir dhundhte aur todte. **Asli test (Postgres 16, deadlock_timeout=1s): do transactions ulte order se rows update karte: T1 (row 1 phir 2) aur T2 (row 2 phir 1). Database ne ek ko "ERROR: deadlock detected" (DETAIL: Process 310 waits for ShareLock on transaction 732; blocked by process 311) se abort kar diya, doosra commit hua; balance 105 aur 95 (sirf T2 ka asar).** Yaani recovery = ek victim ko rollback. Process kill aur resource preempt ka alag demo maine nahi chalaya.`,
  points:[
    `**Analogy:** gali me jam: ek gaadi ko pichhe karwa do (victim), baaki nikal jaayein.`,
    `**Detection (DB, asli):** deadlock_timeout 1 s ke baad Postgres wait-for check karta; chakra mila to ek transaction abort.`,
    `**Mera nateeja:** s1 ko ERROR: deadlock detected; s2 commit hua.`,
    `**Balances:** ids 1 aur 2: 105 aur 95 (T2 ne 5 transfer kiya, T1 rollback).`,
    `**Recovery 1 (asli):** rollback/abort victim: ek transaction ka kaam waapas.`,
    `**Recovery 2:** process kill (aam parichay, maine alag demo nahi chalaya).`,
    `**Recovery 3:** resource preempt (aam parichay, nahi chalaya).`,
    `**Victim kaise chuna:** server ki apni niti (mere test me jo pehle detect hua); maine niti nahi dekhi.`,
    `**Application ko kya karna:** deadlock error par transaction dobara try (retry); maine retry code nahi chalaya.`,
    `**Server log:** "deadlock detected" ek hi baar mila (grep count 1).`,
    `**Nahi chalaya:** MySQL, OS-level detection, multi-instance algorithm. **Verify karo.**`,
    `**Galtiyan:** (1) **Detection ko hamesha rok-thaam samajhna.** (2) **Victim ko retry na karna.** (3) **Lamba transaction (jaldi atakta).** (4) **Error ko ignore karna.** (5) **Mere ek Postgres run ko sab DB ka saboot maan lena.**`
  ],
  code:{demo:false, src:`-- Real Postgres 16 test (temp cluster, deadlock_timeout = 1s). Two sessions, opposite order:
-- T1: begin; update acct set bal=bal-10 where id=1; select pg_sleep(0.5); update acct set bal=bal+10 where id=2; commit;
-- T2: begin; update acct set bal=bal-5  where id=2; select pg_sleep(0.5); update acct set bal=bal+5  where id=1; commit;
-- result: T1 -> ERROR: deadlock detected  (DETAIL: Process 310 waits for ShareLock on transaction 732; blocked by process 311)
--         T2 committed;  balances after: id1=105, id2=95 ; server log had 1 "deadlock detected"`, note:NOTE},
  mistakes:[
    `**Victim ko retry na karna.** Error aane par transaction dobara chalao.`,
    `**Lamba transaction.** Zyada der lock pakadne se deadlock ka mauka badhta.`],
  quiz:[
    {q:`Mere Postgres test me kya hua?`, a:`**Ek transaction ko "deadlock detected" se abort kiya, doosra commit hua.**`},
    {q:`Recovery ka asli dekha hua tareeka?`, a:`**Victim transaction ka rollback.**`}],
  recap:`Gali jam analogy, DB detection, mera nateeja, balances, rollback, process kill, preempt, victim, retry, log, nahi chalaya, galtiyan.`,
  can:[`Deadlock detection ka matlab samjha sakte ho.`, `DB me deadlock error par retry kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
