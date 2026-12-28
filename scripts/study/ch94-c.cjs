// Stage 7.1 · Chapter c7-1-1 Processes & Threads · topics 9-13
const NOTE = 'Asli maine (gcc 13.3, Linux VM, kernel 6.18.44-fc, 2 CPU): fork 3 children + waitpid order me (reaped 180/181/182, exit 10/11/12; children ke apne print ka order 1,0,2 aaya), 4-thread counter race (plain 3,641,150-3,863,936 of 4,000,000; atomic aur mutex 4,000,000), zombie (ps STAT Z, wait ke baad gone), orphan (ppid 201 -> 1), strace -f se bash -c "ls /tmp": execve bash, clone, wait4, execve ls, exit_group, aur context-switch ping-pong ~2.0 us/round trip (upper bound). Practice pages ka asli judge maine nahi chalaya; C++ std::thread nahi chalaya (sirf C pthreads). Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'check', title:'Practice: write a C/C++ program that forks 3 children and prints PIDs in order using wait()',
  hook:`Ye practice maine C me khud chalayi (asli judge nahi). **Result: 3 children fork kiye; unka apna print order is run me child 1, child 0, child 2 aaya, par parent me waitpid(k[0]), waitpid(k[1]), waitpid(k[2]) bulane se reaped 180, 181, 182 order me print hue (exit codes 10, 11, 12).** Seekh: "order me" chahiye to print parent me waitpid ke baad karo, bacchon me nahi. C++ version maine nahi chalaya.`,
  points:[
    `**Analogy:** teen bacche dauda ke bhejna, par result register me order se likhna: pehle wale ka, phir doosre ka.`,
    `**Kadam 1:** pid_t k[3] me har fork ka PID save karo.`,
    `**Kadam 2:** child me _exit(10 + i) (exit code alag, taaki pehchaan ho).`,
    `**Kadam 3:** parent me for i in 0..2: waitpid(k[i], &st, 0), phir print.`,
    `**Mera asli output:** parent pid 179; children ne apne print 1, 0, 2 order me kiye (ppid 179).`,
    `**Reaped (asli):** 180 (child 0) exit=10, 181 (child 1) exit=11, 182 (child 2) exit=12.`,
    `**Kyu order me:** hum k[i] ko order me wait karte, bhale child kisi bhi order me khatam ho.`,
    `**wait(NULL) se:** jo bhi pehle khatam ho wahi mile; order ki guarantee nahi.`,
    `**Zombie nahi:** teeno ko wait kiya; koi zombie nahi bacha.`,
    `**fflush:** child me printf ke baad fflush, nahi to buffer fork se do baar print ho sakta (aam parichay, maine alag se test nahi kiya).`,
    `**Nahi chalaya:** C++ version, asli judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Child ke print se order sochna.** (2) **wait(NULL) se order ki ummeed.** (3) **waitpid ka return check na karna.** (4) **Bacchon me loop jaari rakhna (fork bomb jaisa).** (5) **Mere ek run ko judge ka pass maan lena.**`
  ],
  code:{demo:false, src:`// My real program (compiled with gcc, run on Linux VM)
pid_t k[3];
for (int i = 0; i < 3; i++) { pid_t p = fork(); if (p == 0) { printf("child %d pid %d\\n", i, getpid()); _exit(10 + i); } k[i] = p; }
for (int i = 0; i < 3; i++) { int st; pid_t w = waitpid(k[i], &st, 0); printf("reaped %d (child %d) exit=%d\\n", w, i, WEXITSTATUS(st)); }
// my run: reaped 180/181/182 exit 10/11/12 in order; child prints came 1,0,2. Real judge NOT run.`, note:NOTE},
  mistakes:[
    `**Child ke print se order sochna.** Mere run me 1, 0, 2 aaya.`,
    `**wait(NULL) se order ki ummeed.** Jo pehle khatam, wahi pehle.`],
  quiz:[
    {q:`PIDs ko order me print karne ka tareeka?`, a:`**k[i] ko order me waitpid karo aur parent me print karo.**`},
    {q:`Mere run me children ke print ka order?`, a:`**1, 0, 2 (har run me badal sakta).**`}],
  recap:`Bacche analogy, PID save, exit code, waitpid loop, mera output, reaped, kyu order me, wait(NULL), zombie nahi, fflush, nahi chalaya, galtiyan.`,
  can:[`3 children ka program likh sakte ho.`, `Order ki guarantee ka tareeka jaante ho.`]},

{ i:10, icon:'zap', title:'Practice: create 4 threads (std::thread or pthreads) that increment a shared counter and observe the race',
  hook:`Ye practice maine C pthreads me chalayi; std::thread nahi. **4 threads x 10,00,000 increments; expected 4,000,000. Plain counter: 3,641,150, 3,806,340, 3,815,594 aur 3,863,936 (-O2); atomic aur mutex dono ne 4,000,000.** Race dikhne ke liye -O0 aur -O2 dono me plain kam aaya. Judge nahi chalaya; mere 2-CPU VM ke numbers.`,
  points:[
    `**Analogy:** 4 clerk ek hi ledger me bina line ke jodte: kuch jodan mit jaate.`,
    `**Kadam 1:** global long plain = 0; 4 pthread_create.`,
    `**Kadam 2:** har thread 10 lakh baar plain++ (aur atomic, mutex wale counters bhi).`,
    `**Kadam 3:** pthread_join sab par; phir teeno counter print.`,
    `**Mera asli nateeja:** plain 3,641,150 / 3,806,340 / 3,815,594 (-O0, 3 run), 3,863,936 (-O2).`,
    `**Atomic:** 4,000,000 (sab run); **mutex:** 4,000,000 (sab run).`,
    `**Kitna kho gaya:** 3.4% (3,863,936) se 9.0% (3,641,150) tak.`,
    `**Har run alag:** plain ka nateeja kabhi same nahi aaya.`,
    `**Seekh:** race ko dekhne ke liye bahut baar loop chalao; kam iterations par shayad dikhe hi nahi (maine kam iterations nahi try kiye).`,
    `**Fix:** atomic_fetch_add ya mutex; ya thread-local counter jodna (maine nahi chalaya).`,
    `**Nahi chalaya:** std::thread, TSan, timing, judge. **Verify karo.**`,
    `**Galtiyan:** (1) **Race na dikhe to bug nahi maanna.** (2) **Bina join ke print.** (3) **volatile se race theek maanna.** (4) **Bahut kam iterations par nishkarsh.** (5) **Mere VM ke nateeje ko sab machine par maan lena.**`
  ],
  code:{demo:false, src:`// My real program: 4 threads, N = 1,000,000 each
long plain = 0; atomic_long at = 0; long locked = 0; pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
void *w(void *a){ for (int i = 0; i < N; i++){ plain++; atomic_fetch_add(&at,1); pthread_mutex_lock(&m); locked++; pthread_mutex_unlock(&m);} return 0; }
// runs: expected 4000000 | plain 3641150, 3806340, 3815594 (-O0), 3863936 (-O2) | atomic 4000000 | mutex 4000000`, note:NOTE},
  mistakes:[
    `**Race na dikhe to bug nahi maanna.** Mere plain ne har run me alag galat nateeja diya.`,
    `**Bahut kam iterations par nishkarsh.** Maine kam iterations nahi try kiye.`],
  quiz:[
    {q:`Mere plain counter ka range?`, a:`**3,641,150 se 3,863,936 (expected 4,000,000).**`},
    {q:`Atomic/mutex ne kitna diya?`, a:`**4,000,000, har run me.**`}],
  recap:`Clerk analogy, kadam 1-3, mera nateeja, atomic/mutex, kitna kho gaya, har run alag, seekh, fix, nahi chalaya, galtiyan.`,
  can:[`Race ko reproduce kar sakte ho.`, `Atomic ya mutex se theek kar sakte ho.`]},

{ i:11, icon:'help', title:'Interview: Process vs thread? What happens on a context switch?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Process = alag address space, apna PCB, resource; thread = process ke andar, heap/code/files share, apna stack aur registers. **Mere asli tests (Linux VM): thread ne global/heap badla to main ko dikha, child process ka likha parent ko nahi dikha; pthread create+join 12.3 us vs fork+exit+wait 66.7 us; context switch ping-pong ~2.0 us/round trip (upper bound, 2 switch + 4 syscalls).** Context switch me kernel state save/load karta. Interview ke liye ye ek dhaancha hai, kisi ek company ka jawab nahi.`,
  points:[
    `**Analogy:** process = alag ghar; thread = ek ghar ke kai log.`,
    `**Process:** alag virtual address space; ek ka crash doosre ko nahi girata (aam parichay).`,
    `**Thread:** ek address space; heap, code, global, open files share; apna stack aur registers.`,
    `**Mera test (asli):** thread ne g aur heap[0] badla -> main ko dikha; child process ne badla -> parent ko nahi dikha.`,
    `**Banana:** pthread create+join 12.3 us vs fork+exit+wait 66.7 us (~5.4x; mere VM, chhota process).`,
    `**Thread ka risk:** shared state race (mera counter test: 4 thread me ~3-9% updates kho gaye).`,
    `**Context switch:** current ka state (registers, PC, stack pointer) PCB me save, naye ka load, phir chalu (aam parichay).`,
    `**Kharcha:** mera ping-pong ~2.0 us/round trip, jisme 2 switch + 4 syscalls hain; sirf upar ki seema.`,
    `**Thread switch:** aam taur par process switch se sasta (ek hi address space), maine alag se nahi napa; verify karo.`,
    `**Mera flaw jo bolna:** stack-private test galat tha (stack reuse); isse zimmedari se bata sakte ho.`,
    `**Nahi chalaya:** asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Thread ko "halka process" bolkar chhodna.** (2) **Stack bhi share bolna.** (3) **Switch ko muft bolna.** (4) **Mere 2 us ko ek switch ka cost bolna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured on a real interview)
Process: own address space + PCB.  Thread: shares heap/code/globals/files, own stack + registers.
Context switch: save registers/PC/SP into the PCB of the outgoing task, load the incoming one's; costs time + cache effects.
My Linux VM numbers: pthread create+join 12.3 us vs fork+exit+wait 66.7 us; ping-pong ~2.0 us/round trip (upper bound for a switch).`, note:NOTE},
  mistakes:[
    `**Thread ko halka process bolkar chhodna.** Share kya hota, wo bhi bolo.`,
    `**Mere 2 us ko ek switch ka cost bolna.** Usme syscalls bhi hain.`],
  quiz:[
    {q:`Thread aur process me mukhya fark?`, a:`**Thread ek address space (heap/code/files) share karte; process alag.**`},
    {q:`Context switch me kya hota?`, a:`**Purane ka state (registers, PC, SP) save, naye ka load.**`}],
  recap:`Ghar analogy, process, thread, mera test, banana, risk, context switch, kharcha, thread switch, mera flaw, nahi chalaya, galtiyan.`,
  can:[`Process aur thread ka fark samjha sakte ho.`, `Context switch ka matlab bata sakte ho.`]},

{ i:12, icon:'help', title:'Interview: What is a zombie process and how do you avoid it?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Zombie wo process hai jo khatam ho chuka par parent ne wait() nahi kiya, isliye kernel me uska record (exit status) baaki. **Asli test: child turant exit hua, parent ne wait se pehle ps dekha: STAT Z; wait() ke baad ps me nahi mila.** Orphan alag cheez: parent pehle khatam, child ka ppid 201 se 1 ho gaya.`,
  points:[
    `**Analogy:** result aa gaya par kisi ne result-sheet uthayi nahi: record rakha hua.`,
    `**Zombie (asli):** ps -o pid,ppid,stat,comm: PID 190, PPID 189, STAT Z, COMMAND zombie.`,
    `**Wait ke baad (asli):** ps -p ne kuch nahi dikhaya ("gone").`,
    `**Kyu hota:** parent exit status nahi leta, kernel ko record rakhna padta.`,
    `**Bachao 1:** parent wait()/waitpid() kare (mera 3-child test me teeno reap, koi zombie nahi).`,
    `**Bachao 2:** SIGCHLD handler me wait karna (aam tareeka, maine nahi chalaya).`,
    `**Bachao 3:** double fork (aam tareeka, maine nahi chalaya; verify karo).`,
    `**Orphan vs zombie:** orphan = parent mar gaya (asli: ppid 1 ho gaya); zombie = child mara par parent ne wait nahi kiya.`,
    `**Zombie CPU nahi khata:** par PID table me jagah leta (aam parichay).`,
    `**Zombie ko kill nahi kar sakte:** wo pehle se khatam hai; parent ko wait karwana ya parent ko khatam karna (aam parichay, verify karo).`,
    `**Nahi chalaya:** SIGCHLD, double fork, bahut zombies. **Verify karo.**`,
    `**Galtiyan:** (1) **Zombie ko orphan bolna.** (2) **Zombie ko CPU khane wala maanna.** (3) **kill -9 se zombie hatana.** (4) **wait ka return na dekhna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Real ps output (Linux VM) while parent had not yet called wait():
  PID  PPID STAT COMMAND
  190   189 Z    zombie
# after wait(NULL): ps -p 190 -> nothing ("gone")
# Orphan (separate test): child ppid before=201 -> after parent exit=1
# Not run: SIGCHLD handler, double fork`, note:NOTE},
  mistakes:[
    `**Zombie ko orphan bolna.** Orphan: parent mara; zombie: child mara par wait nahi hua.`,
    `**kill -9 se zombie hatana.** Wo pehle se khatam hai.`],
  quiz:[
    {q:`Zombie process kya?`, a:`**Khatam ho chuka child jiska parent ne wait() nahi kiya; record baaki.**`},
    {q:`Bachne ka mukhya tareeka?`, a:`**Parent me wait()/waitpid() karo (ya SIGCHLD me).**`}],
  recap:`Result-sheet analogy, zombie asli, wait ke baad, kyu hota, bachao 1-3, orphan vs zombie, CPU, kill nahi, nahi chalaya, galtiyan.`,
  can:[`Zombie aur orphan alag kar sakte ho.`, `Zombie rokne ke tareeke bata sakte ho.`]},

{ i:13, icon:'braces', title:'Interview: What happens when you type a command in a shell and press Enter?',
  hook:`**Mera tareeka, naapi hui cheez nahi.** Meri asli strace (bash -c "ls /tmp >/dev/null"): bash ne execve se shuru kiya, clone() se child banaya (flags me SIGCHLD), parent ne wait4() par intezaar kiya, child ne execve("/usr/bin/ls", ["ls","/tmp"]) kiya, ls ne exit_group(0) kiya, parent ko wait4 se 0 exit status mila. **Yaani fork-exec-wait ka asli chakkar.**`,
  points:[
    `**Analogy:** manager (shell) kisi aur (ls) ko kaam saunpta aur uske khatam hone ka intezaar karta.`,
    `**1. Shell input padhta:** line parse karta (command, arguments, redirection).`,
    `**2. Command dhundhta:** builtin ya PATH me (maine alag se trace nahi kiya; ls ka path /usr/bin/ls dikha).`,
    `**3. clone/fork (asli):** clone(child_stack=NULL, flags=CLONE_CHILD_CLEARTID|CLONE_CHILD_SETTID|SIGCHLD): fork jaisa.`,
    `**4. Child execve (asli):** execve("/usr/bin/ls", ["ls","/tmp"], ...).`,
    `**5. Redirection:** ">/dev/null" child me exec se pehle lagta (aam parichay; maine dup2 trace nahi chhaanta).`,
    `**6. Parent wait4 (asli):** wait4(-1, ...) ruka, child ke exit_group(0) par wait4 ne child ka PID lauta, status 0.`,
    `**7. Prompt wapas:** exit status shell ke $? me (aam parichay).`,
    `**Trace ka seema:** strace ko sirf execve, clone, wait4, exit_group filter kiye; baaki syscalls (open, mmap...) chhode.`,
    `**Seekh:** is course ke pichhle pages (fork, exec, wait) ek hi chakkar me.`,
    `**Nahi chalaya:** pipeline (a | b), background (&), builtin ka trace. **Verify karo.**`,
    `**Galtiyan:** (1) **Shell ko khud ls chalane wala batana (wo exec child karta).** (2) **wait bhoolna.** (3) **Builtin (cd) aur external command ek jaise.** (4) **Redirection ka zikr na karna.** (5) **Is jawab ko ratna.**`
  ],
  code:{demo:false, src:`# Real strace -f -e trace=execve,clone,clone3,fork,vfork,wait4,exit_group  bash -c 'ls /tmp >/dev/null'
execve("/usr/bin/bash", ["bash","-c","ls /tmp >/dev/null"], ...) = 0
clone(child_stack=NULL, flags=CLONE_CHILD_CLEARTID|CLONE_CHILD_SETTID|SIGCHLD, ...)   # fork
wait4(-1, <unfinished ...>                                                              # parent waits
execve("/usr/bin/ls", ["ls","/tmp"], ...) = 0                                           # child execs ls
exit_group(0)                                                                           # ls exits
wait4(-1, ...) = <child pid>                                                            # parent reaps`, note:NOTE},
  mistakes:[
    `**Shell ko khud ls chalane wala batana.** Child exec karta, parent wait.`,
    `**Builtin aur external command ek jaise.** cd jaise builtin fork nahi hote (aam parichay, verify karo).`],
  quiz:[
    {q:`Shell command chalane ke teen mukhya syscalls?`, a:`**fork/clone, execve (child me), wait4 (parent me).**`},
    {q:`Mere trace me child ne kaunsa program exec kiya?`, a:`**/usr/bin/ls (arguments "ls", "/tmp").**`}],
  recap:`Manager analogy, input parse, command dhundhna, clone, execve, redirection, wait4, prompt, trace seema, seekh, nahi chalaya, galtiyan.`,
  can:[`Shell ke fork-exec-wait ka chakkar samjha sakte ho.`, `strace se asli syscalls dekh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
