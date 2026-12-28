// Stage 7.1 · Chapter c7-1-1 Processes & Threads · topics 5-8
const NOTE = 'Asli maine (gcc, Linux VM, kernel 6.18.44-fc, 2 CPU, pthreads): strace se pthread_create ka clone3 flags (CLONE_VM, CLONE_THREAD, CLONE_FILES...) dekha; teen thread ka pid same (4295) par tid alag (4296-4298); thread ne global g aur heap badla to main ko dikha, par child PROCESS ka likha parent ko nahi dikha. Mera test-flaw: threads ek-ek karke join hue isliye teeno ka local address same aaya (stack reuse), isse "stack private" saabit nahi hota. Timings: fork+exit+wait 66.7 us, pthread_create+join 12.3 us (~5.4x). 4-thread race (4 x 10 lakh): plain counter 36.4-38.6 lakh (3.4-9% kho gaye), atomic aur mutex dono 40,00,000; pipe 1.79 GB/s; shared memory (mmap) aur socketpair ping-pong aur signal kaam kiye. Nahi chalaya: user-level threads/many-to-one model, POSIX message queue, TCP sockets, Windows, C++ std::thread. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'branch', title:'Threads — user-level vs kernel-level, many-to-one / one-to-one models',
  hook:`Thread ek process ke andar ka chhota kaam-dhaga hai. **Asli strace: Linux par pthread_create ne clone3 call kiya flags CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND | CLONE_THREAD ke saath; yaani har thread ko kernel ne alag schedulable cheez banaya (one-to-one model).** Teen thread ka pid same (4295), par tid alag (4296, 4297, 4298). Many-to-one (kai user threads, ek kernel thread) ko maine nahi chalaya.`,
  points:[
    `**Analogy:** ek rasoi (process) me kai cook (threads): rasoi ek, haath kai.`,
    `**Kernel-level thread:** kernel ko dikhta aur schedule karta.`,
    `**User-level thread:** user library sambhalti, kernel ko ek hi dikhta (aam parichay; maine nahi chalaya).`,
    `**One-to-one (asli dekha):** Linux me pthread ek kernel thread: clone3 har thread ke liye.`,
    `**clone flags (asli):** CLONE_VM (memory share), CLONE_FILES (files share), CLONE_THREAD (same thread group), CLONE_SIGHAND.`,
    `**pid vs tid (asli):** teen thread: getpid() 4295 same; gettid() 4296, 4297, 4298.`,
    `**Many-to-one:** ek blocking call poore process ko rok sakti (aam parichay, verify karo).`,
    `**Many-to-many:** kai user threads kai kernel threads par; maine nahi dekha.`,
    `**Seekh:** thread banana process se sasta; mera napa: 12.3 us vs fork 66.7 us.`,
    `**Seema:** sirf Linux/glibc pthread; Windows/macOS ke thread model nahi dekhe.`,
    `**Nahi chalaya:** user-level library, green threads. **Verify karo.**`,
    `**Galtiyan:** (1) **Thread aur process ko ek samajhna.** (2) **Sab OS me one-to-one maanna.** (3) **pid se thread pehchaanna.** (4) **User thread ko kernel ko dikhne wala maanna.** (5) **Mere ek Linux test ko sab OS ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real strace (Linux, gcc, pthread_create x3) - one kernel thread per pthread
clone3({flags=CLONE_VM|CLONE_FS|CLONE_FILES|CLONE_SIGHAND|CLONE_THREAD|CLONE_SYSVSEM|CLONE_SETTLS|...})
// threads: pid=4295 (same) tid=4296, 4297, 4298 (different)
// Not run: user-level (many-to-one) threads, other OSes`, note:NOTE},
  mistakes:[
    `**Thread aur process ek samajhna.** Thread ek process ke andar, memory share.`,
    `**Sab OS me one-to-one maanna.** Maine sirf Linux dekha.`],
  quiz:[
    {q:`Mere strace me pthread ne kya banaya?`, a:`**Kernel thread (clone3, CLONE_THREAD): one-to-one model.**`},
    {q:`Thread ka pid aur tid?`, a:`**pid same, tid har thread ka alag.**`}],
  recap:`Rasoi analogy, kernel-level, user-level, one-to-one, flags, pid vs tid, many-to-one, many-to-many, seekh, seema, nahi chalaya, galtiyan.`,
  can:[`Thread models bata sakte ho.`, `strace se thread creation pehchaan sakte ho.`]},

{ i:6, icon:'swap', title:'Process vs thread — what is shared (heap, code, files) and what is private (stack, registers)',
  hook:`Thread apne process ka heap, code, global variables aur files share karte; process alag-alag. **Asli test: teen threads ne global g badhaya (g=1, 2, 3) aur heap[0]=99 kiya, main ne wahi dekha. Par ek child PROCESS ne g=500, heap[0]=7 likha to parent me g=3, heap[0]=99 hi raha (alag copy).** **Meri galti: stack "private" saabit karne ke liye maine local ka address print kiya, par threads ek-ek karke join hue isliye teeno ka address same aaya (stack reuse); isse private stack saabit nahi hota.**`,
  points:[
    `**Analogy:** thread = ek ghar ke kai log (kitchen, fridge share); process = alag-alag ghar.`,
    `**Shared (threads me, asli):** global g aur heap: g 1 se 3 hua, main ne dekha; heap[0]=99 sabko dikha.`,
    `**Process me (asli):** child ne g=500, heap[0]=7 kiya; parent me g=3, heap[0]=99 hi: fork ke baad memory alag copy.`,
    `**Private (threads):** har thread ka apna stack aur registers (aam parichay).`,
    `**Mera test-flaw:** local ka address teeno threads me same (0x7f1feb1fee94) kyunki threads ek ke baad ek join hue aur stack reuse hua; isse "stack private" saabit nahi hua. Sahi test: threads ek saath chalao.`,
    `**Files:** threads open file descriptors share karte (CLONE_FILES, strace); process me alag table (fork ke baad copy).`,
    `**Code:** dono me same program ka code; threads ek hi address space me.`,
    `**pid:** thread me same pid, alag tid (asli).`,
    `**Cost:** thread sasta (12.3 us) vs fork (66.7 us), mere napa.`,
    `**Seekh:** share karna tez par khatarnak (agla page: race).`,
    `**Nahi chalaya:** sahi stack-private test, copy-on-write ka napa. **Verify karo.**`,
    `**Galtiyan:** (1) **Stack ko bhi shared maanna.** (2) **fork ke baad memory share samajhna.** (3) **Ek hi address print karke "private" saabit karna (meri galti).** (4) **Heap ko thread-safe maanna.** (5) **Mere test ko poora saabit maan lena.**`
  ],
  code:{demo:false, src:`// Real output (threads run one after another, joined each time)
thread 0: pid=4295 tid=4296 g=1 heap[0]=1       // then sets heap[0]=99
thread 1: pid=4295 tid=4297 g=2 heap[0]=99
thread 2: pid=4295 tid=4298 g=3 heap[0]=99
main: g=3 heap[0]=99                             // threads share globals + heap
// child PROCESS wrote g=500, h[0]=7 -> parent still g=3, heap[0]=99 (separate copy)
// FLAW: local addresses printed were identical (stack reused after join) - does NOT prove stacks are private`, note:NOTE},
  mistakes:[
    `**Ek hi address print karke "private" saabit karna.** Mere test me stack reuse hua.`,
    `**fork ke baad memory share samajhna.** Mere test me parent ko child ka likha nahi dikha.`],
  quiz:[
    {q:`Thread ne global badla, main ko dikha?`, a:`**Haan (g=3, heap[0]=99), kyunki memory share.**`},
    {q:`Child process ka likha parent ko dikha?`, a:`**Nahi; fork ke baad alag copy.**`}],
  recap:`Ghar analogy, shared asli, process asli, private, mera flaw, files, code, pid, cost, seekh, nahi chalaya, galtiyan.`,
  can:[`Thread aur process me kya share hota bata sakte ho.`, `Apne test ki kami pehchaan sakte ho.`]},

{ i:7, icon:'zap', title:'Multithreading benefits and risks — responsiveness, shared state bugs',
  hook:`Threads se kaam ek saath ho sakta (jaise UI na ruke), par shared state se bug aate. **Asli race test: 4 threads x 10,00,000 increments. Plain counter: 3,641,150, 3,806,340, 3,815,594 aur 3,863,936 (-O2) mile (expected 4,000,000, yaani 3.4% se 9% tak updates kho gaye); atomic aur mutex dono ne har baar poore 4,000,000 diye.** Har run me plain ka nateeja alag. Ye C pthreads par hai; C++ std::thread maine nahi chalaya.`,
  points:[
    `**Analogy:** ek hi register par 4 clerk bina line ke likhte: kuch entries ek-doosre ko mita deti.`,
    `**Faayda:** responsiveness, kai CPU par kaam, I/O ke intezaar me kaam.`,
    `**Mera race (asli):** expected 4,000,000; plain 3,641,150 / 3,806,340 / 3,815,594 / 3,863,936 (-O2).`,
    `**Kitne kho gaye:** 3.4% se 9% (mere 4 runs me); alag run me alag.`,
    `**Kyu:** counter++ teen kaam (padho, badhao, likho): do thread beech me aa jaate (aam parichay).`,
    `**atomic (asli):** 4,000,000 har baar.`,
    `**mutex (asli):** 4,000,000 har baar.`,
    `**Seema:** meri 2 CPU wali VM; zyada core par plain ke nateeje alag ho sakte.`,
    `**Dusre risk:** deadlock (agle chapters), race ki dikkat ye ki kabhi-kabhi hi dikhti.`,
    `**Seekh:** shared state ko lock/atomic se bachao ya share hi kam karo (meri rai).`,
    `**Nahi chalaya:** timing (atomic vs mutex), C++ std::thread, TSan. **Verify karo.**`,
    `**Galtiyan:** (1) **Race ko "kabhi nahi hota" maanna.** (2) **counter++ ko ek kadam samajhna.** (3) **Bina lock ke shared variable.** (4) **Ek run se nateeja nikalna.** (5) **Mere ek VM ke nateeje ko hamesha maan lena.**`
  ],
  code:{demo:false, src:`// Real test (gcc, pthreads): 4 threads x 1,000,000 increments each
plain++ , atomic_fetch_add, mutex-protected++
// results (4 runs): expected 4000000 | plain 3641150, 3806340, 3815594, 3863936(-O2) | atomic 4000000 | mutex 4000000
// plain differs every run: updates lost to the race. Not run: C++ std::thread, ThreadSanitizer, timing`, note:NOTE},
  mistakes:[
    `**counter++ ko ek kadam samajhna.** Mere test me 3-9% updates kho gaye.`,
    `**Ek run se nateeja nikalna.** Plain ka nateeja har baar alag.`],
  quiz:[
    {q:`Mere race me plain counter?`, a:`**~36-38.6 lakh (expected 40 lakh), har run alag.**`},
    {q:`atomic aur mutex ka nateeja?`, a:`**Dono 4,000,000 (har baar).**`}],
  recap:`Clerk analogy, faayda, mera race, kitne kho gaye, kyu, atomic, mutex, seema, dusre risk, seekh, nahi chalaya, galtiyan.`,
  can:[`Race ko reproduce kar sakte ho.`, `Atomic/mutex se theek kar sakte ho.`]},

{ i:8, icon:'swap', title:'Inter-process communication — pipes, message queues, shared memory, sockets, signals',
  hook:`Alag processes ki memory alag hoti, isliye baat karne ke liye IPC. **Asli test (C, Linux VM): pipe se 512 MB (64 KB chunks) 1.79 GB/s; shared memory (mmap MAP_SHARED) me child ne har page par 1 byte likha, parent ne 131,072 pages dekhe (0.31 s) aur child ke likhe dikhe; socketpair se "ping"/"pong" gaya; signal SIGUSR1 parent ko mila (got=1).** POSIX message queue aur TCP sockets maine nahi chalaye.`,
  points:[
    `**Analogy:** do ghar: chitthi (pipe), notice board (shared memory), phone (socket), ghanti (signal).`,
    `**Pipe (asli):** ek taraf likho, doosri taraf padho; 512 MB 1.79 GB/s (mere VM par).`,
    `**Shared memory (asli):** mmap MAP_SHARED|MAP_ANONYMOUS, fork ke baad child ka likha parent ko dikha (131,072 pages, 0.31 s).`,
    `**Socket (asli):** socketpair(AF_UNIX): child ne "ping" padha, "pong" bheja.`,
    `**Signal (asli):** child ne kill(parent, SIGUSR1); parent ka handler chala (got=1).`,
    `**Message queue:** maine POSIX/SysV queue nahi chalayi; aam parichay: tay sandesh queue me.`,
    `**Chunk size:** pipe test 64 KB chunks me; chhote chunk me alag speed (maine nahi napi).`,
    `**Shared memory me dikkat:** wahi race; sync chahiye (pichhla page).`,
    `**Kab konsa (meri rai):** chhota sandesh = pipe/socket; bada data = shared memory; ghatna = signal.`,
    `**Seema:** do process, ek machine; network sockets alag.`,
    `**Nahi chalaya:** message queue, TCP, named pipes (FIFO), semaphores. **Verify karo.**`,
    `**Galtiyan:** (1) **Shared memory me sync na karna.** (2) **Signal me bada data bhejna.** (3) **Pipe ko do-tarfa maanna.** (4) **Bina read kiye pipe bhar dena.** (5) **Mere GB/s ko hamesha maan lena.**`
  ],
  code:{demo:false, src:`// Real results (Linux VM, gcc)
pipe, 512 MB in 64 KB chunks (parent -> child) : 1.79 GB/s
mmap(MAP_SHARED|MAP_ANONYMOUS), child writes 1 byte per 4 KB page : parent read 131072 pages, saw the writes (0.31 s)
socketpair(AF_UNIX): child read "ping", wrote "pong"; parent printed "parent got: pong"
signal(SIGUSR1) from child -> parent handler ran (got=1)
// Not run: message queues, TCP sockets, FIFOs, semaphores`, note:NOTE},
  mistakes:[
    `**Shared memory me sync na karna.** Race wahi.`,
    `**Mere GB/s ko hamesha maan lena.** Chunk, machine aur load par depend.`],
  quiz:[
    {q:`Mere pipe test ki speed?`, a:`**512 MB, 64 KB chunks par 1.79 GB/s (mere VM par).**`},
    {q:`Shared memory me child ka likha parent ko dikha?`, a:`**Haan (MAP_SHARED).**`}],
  recap:`Do ghar analogy, pipe, shared memory, socket, signal, message queue, chunk size, shared memory ki dikkat, kab konsa, seema, nahi chalaya, galtiyan.`,
  can:[`Paanch IPC tareeke bata sakte ho.`, `Pipe ya socketpair ka program likh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
