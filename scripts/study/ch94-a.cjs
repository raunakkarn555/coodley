// Stage 7.1 · Chapter c7-1-1 Processes & Threads · topics 0-4
const NOTE = 'Asli maine: gcc 13.3 se C programs ek Linux VM (kernel 6.18.44-fc, 2 CPU, sandbox; PID 1 "process_api", systemd nahi) par chalaye. /proc/self/maps se layout (text r-xp, data rw-p, [heap], [stack]; ASLR: do run me base address alag), syscall getppid 83 ns, strace se bash -c "ls" ka clone, execve, wait4 trace, fork+exit+wait 66.7 us, pthread create+join 12.3 us, pipe ping-pong ~2.0 us/round trip (2 process, 1 CPU pinned). Ek anokhi baat: 1MB malloc brk heap me gaya (mmap ki umeed thi), kaaran maine nahi nikaala. Timings ek machine ki, VM ke andar; doosre machine par alag. Maine kernel source nahi padha, Windows/macOS nahi dekha, user-level threads nahi chalaye. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cpu', title:'What an OS does — kernel, user space, system calls, kernel vs user mode',
  hook:`OS (Operating System) aapke program aur hardware ke beech ka manager hai. Program seedha disk ya network nahi chhoota; wo kernel se **system call** ke zariye maangta hai. **Asli napa (Linux VM, C program): ek chhota syscall (getppid) ~83 ns ka aaya (10 lakh baar ka average).** Ye saste hain par muft nahi: har syscall me user mode se kernel mode me jaana padta hai. Ye number mere VM ka hai; aapke machine par alag hoga.`,
  points:[
    `**Analogy:** bank ka counter: aap seedha tijori me nahi jaate; clerk (kernel) se maangte ho.`,
    `**Kernel:** OS ka core jo hardware, memory aur processes sambhalta.`,
    `**User space:** aapke programs; seedhe hardware nahi chhoote.`,
    `**Kernel mode vs user mode:** CPU ke do star; kernel mode me poori chhoot, user mode me seemit (aam parichay).`,
    `**System call:** program ka kernel se maangna: file kholna, process banana, memory maangna.`,
    `**Asli napa:** getppid() 10 lakh baar: ~83 ns per call (mere VM par).`,
    `**Seekh:** ek syscall nanoseconds me, par lakhon baar karo to jodta; isliye bade chunk me read/write behtar (meri rai; mera pipe test 64 KB chunk par 1.79 GB/s).`,
    `**strace:** asli syscalls dikhata; maine ek bash command par chalaya (topic 13).`,
    `**PID 1 mere VM par:** "process_api", aam Linux ki tarah systemd nahi.`,
    `**Seema:** ye ek sandbox VM hai; asli server/phone par numbers alag.`,
    `**Nahi chalaya:** kernel source padhna, Windows/macOS. **Verify karo.**`,
    `**Galtiyan:** (1) **Syscall ko muft maanna.** (2) **Kernel aur OS ko bilkul ek samajhna.** (3) **Mere 83 ns ko sabke liye maan lena.** (4) **Chhote-chhote read/write.** (5) **User mode me hardware ki seedhi chhoot sochna.**`
  ],
  code:{demo:false, src:`// Real test (gcc, Linux VM): cost of one cheap system call
double a = now();
for (int i = 0; i < 1000000; i++) getppid();   // a real syscall each time
printf("getppid syscall: %.0f ns\\n", (now()-a)/1e6);   // measured: 83 ns on my VM`, note:NOTE},
  mistakes:[
    `**Syscall ko muft maanna.** Mere VM par har call ~83 ns, lakhon baar jodta.`,
    `**Mere number ko sabke liye maan lena.** Machine ke hisaab se badalta.`],
  quiz:[
    {q:`System call kya hai?`, a:`**Program ka kernel se kaam maangna (file, process, memory).**`},
    {q:`Mere VM par getppid ka cost?`, a:`**~83 ns per call.**`}],
  recap:`Bank counter analogy, kernel, user space, modes, syscall, asli napa, seekh, strace, PID 1, seema, nahi chalaya, galtiyan.`,
  can:[`Kernel aur user space ka fark bata sakte ho.`, `Syscall ka kharcha napna jaante ho.`]},

{ i:1, icon:'clipboard', title:'Process vs program — PCB, process states (new, ready, running, waiting, terminated)',
  hook:`Program disk par pada code hai; process uska chalta roop. Kernel har process ke liye ek record (PCB, Process Control Block) rakhta. **Asli test: maine ek child process banaya jo turant khatam hua aur parent ne wait nahi kiya; ps ne usse "Z" (zombie/terminated, par record baaki) state me dikhaya, wait() ke baad wo gayab.** Textbook ki 5 states (new, ready, running, waiting, terminated) ek model hain; Linux ke andar ke naam alag hain (verify karo).`,
  points:[
    `**Analogy:** recipe (program) vs khana banane ka kaam jo chal raha (process).`,
    `**Program:** disk par file; **process:** memory me chalta hua, apna PID aur resources.`,
    `**PCB:** kernel ka record: PID, state, registers, memory, open files (aam parichay).`,
    `**Textbook states:** new, ready, running, waiting, terminated.`,
    `**Asli dekha (ps):** child ke exit ke baad, parent wait kare usse pehle: STAT = Z (zombie), command "zombie".`,
    `**wait() ke baad:** ps me wo process nahi mila ("gone").`,
    `**Linux ke naam:** ps ke STAT letters (R, S, D, Z...) textbook ke 5 se seedhe nahi milte (verify karo).`,
    `**Ready vs running:** CPU kam, processes zyada to ready line me intezaar.`,
    `**Waiting:** I/O (jaise disk/network) ke intezaar me, CPU nahi chahiye.`,
    `**Seema:** maine sirf Z state asli dekhi; baaki states ka ps output nahi diya.`,
    `**Nahi chalaya:** new/ready/waiting ka asli trace. **Verify karo.**`,
    `**Galtiyan:** (1) **Program aur process ko ek samajhna.** (2) **PCB ko ek variable samajhna.** (3) **Textbook states ko Linux ke exact states maan lena.** (4) **Zombie ko chalta process samajhna.** (5) **Meri ek asli state ko saari states ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real test: child exits immediately; parent sleeps 1s, THEN checks ps, THEN wait()s
pid_t p = fork(); if (p == 0) _exit(0);
sleep(1); system("ps -o pid,ppid,stat,comm -p <p>");   // PID 190 PPID 189 STAT Z  COMMAND zombie
wait(NULL);                                            // reaped -> ps no longer lists it ("gone")`, note:NOTE},
  mistakes:[
    `**Program aur process ek samajhna.** Ek program ke kai process chal sakte.`,
    `**Zombie ko chalta samajhna.** Wo khatam ho chuka, sirf record baaki.`],
  quiz:[
    {q:`PCB kya hai?`, a:`**Kernel ka har process ke liye record: PID, state, registers, memory, files.**`},
    {q:`Meri asli ps me child ki state?`, a:`**Z (zombie), parent ke wait() se pehle.**`}],
  recap:`Recipe analogy, program/process, PCB, textbook states, asli ps, wait ke baad, Linux ke naam, ready/running, waiting, seema, nahi chalaya, galtiyan.`,
  can:[`Process aur program ka fark bata sakte ho.`, `ps se zombie pehchaan sakte ho.`]},

{ i:2, icon:'layers', title:'Process memory layout — text, data, heap, stack',
  hook:`Har process ki memory ke hisse hote: text (code), data/bss (global), heap (malloc), stack (function calls). **Asli /proc/self/maps se: code "r-xp" (padh-chala sakte, likh nahi), data "rw-p", [heap] aur [stack] alag regions. Ek run me text(main)=0x56434a891209, heap(malloc 100B)=0x5643618862a0, stack(local)=0x7ffe95001d84; doosre run me text ka base alag (0x5601dbcac209): ASLR (address randomization).** Ek anokhi baat: 1MB malloc se mujhe mmap ki umeed thi, par strace me brk(+1MB) dikha; kaaran maine nahi nikaala.`,
  points:[
    `**Analogy:** ghar: ek kamre me kitaabein (text, sirf padho), ek me samaan jo badalta (data), ek jo badhta jaata (heap), ek ke upar chadhte-utarte tarazu (stack).`,
    `**Text:** code; maps me r-xp (read + execute, write nahi).`,
    `**Data/bss:** global variables; initialised data aur zero-initialised bss; maps me rw-p.`,
    `**Heap:** malloc se; maps me [heap]; upar ki taraf badhta.`,
    `**Stack:** function ke local variables; maps me [stack]; neeche ki taraf badhta (x86-64 par aam, verify karo).`,
    `**Mera run 1:** main 0x56434a891209, g_init 0x56434a894010, g_bss 0x56434a89402c, heap 0x5643618862a0, stack 0x7ffe95001d84.`,
    `**ASLR:** run 2 me text base 0x5601dbcac209: har baar alag, security ke liye (padha/dekha).`,
    `**Stack bahut upar:** 0x7ffe... heap/text 0x56... se bahut door (virtual addresses).`,
    `**Anokha:** 1MB malloc brk se aaya (strace: brk +1MB), mmap nahi; glibc setting ka kaaran maine nahi dekha.`,
    `**Virtual addresses:** ye asli RAM ke pate nahi, virtual (aage Virtual Memory chapter me).`,
    `**Nahi chalaya:** 32-bit, doosre OS. **Verify karo.**`,
    `**Galtiyan:** (1) **Heap aur stack ko ek samajhna.** (2) **Addresses ko hamesha ek jaisa maanna (ASLR).** (3) **Virtual address ko RAM address samajhna.** (4) **Har bade malloc ko mmap maanna (mera apna andaza galat nikla).** (5) **Mere ek run ke addresses ko fixed maan lena.**`
  ],
  code:{demo:false, src:`// Real run (gcc -O0, Linux VM): addresses of each region  (ASLR: different every run)
text(main)=0x56434a891209  rodata=0x56434a892008  data(g_init)=0x56434a894010  bss(g_bss)=0x56434a89402c
heap(100B)=0x5643618862a0  heap(1MB)=0x564361886310  stack(local)=0x7ffe95001d84
// /proc/self/maps:  ...891000-892000 r-xp  (text) | ...894000-895000 rw-p (data) | [heap] | [stack]
// 2nd run: text(main)=0x5601dbcac209  -> base changed (ASLR)
// Surprise: 1MB malloc extended brk (strace) instead of mmap - cause not investigated`, note:NOTE},
  mistakes:[
    `**Har bade malloc ko mmap maanna.** Mere test me 1MB brk se aaya.`,
    `**Addresses ko fixed maanna.** ASLR se har run me badle.`],
  quiz:[
    {q:`Code (text) ka maps me permission?`, a:`**r-xp: padh aur chala sakte, likh nahi sakte.**`},
    {q:`Do runs me text address alag kyu?`, a:`**ASLR (address randomization).**`}],
  recap:`Ghar analogy, text, data/bss, heap, stack, mera run 1, ASLR, stack door, anokha, virtual, nahi chalaya, galtiyan.`,
  can:[`Chaar regions bata sakte ho.`, `/proc/self/maps padh sakte ho.`]},

{ i:3, icon:'branch', title:'Process creation — fork(), exec(), wait(), zombie and orphan processes',
  hook:`Unix me naya process fork() se banta (parent ki copy), phir child aksar exec() se doosra program chalata, aur parent wait() se uska nateeja leta. **Asli test (C): 3 children fork kiye; unka print order is run me child 1, child 0, child 2 aaya (nondeterministic), par parent ne waitpid ko order me bulaya to reaped 180, 181, 182 theek order me (exit codes 10, 11, 12).** **Zombie: wait se pehle ps me Z. Orphan: parent khatam hone par child ka ppid 201 se 1 ho gaya.**`,
  points:[
    `**Analogy:** photocopy (fork) phir us kaagaz par naya likhna (exec); wait = result ka intezaar.`,
    `**fork():** child ban jata; parent ko child ka PID, child ko 0 milta.`,
    `**exec():** process ka program badal deta (PID wahi).`,
    `**wait()/waitpid():** child ke khatam hone ka nateeja leta aur uska record saaf karta.`,
    `**Mera 3-child test:** print order child 1, 0, 2 (run ke hisaab se badalta), par waitpid(k[i]) ne order me reap kiya: 180, 181, 182 (exit 10, 11, 12).`,
    `**Seekh:** "children ke PIDs order me print karne" ke liye prints bacchon me nahi, parent me waitpid ke baad karo.`,
    `**Zombie (asli):** child exit, parent ne wait nahi kiya: ps STAT Z; wait ke baad gone.`,
    `**Orphan (asli):** parent pehle khatam; child ka getppid() 201 se 1 ho gaya (PID 1 ne gode liya).`,
    `**Zombie se bachao:** wait() karo (ya SIGCHLD handle karo; verify karo).`,
    `**Seema:** C me Linux; Windows ka CreateProcess maine nahi dekha.`,
    `**Nahi chalaya:** exec ka khud ka demo (shell trace me dikha, topic 13). **Verify karo.**`,
    `**Galtiyan:** (1) **Child ke print ko order me samajhna.** (2) **wait na karna.** (3) **Zombie ko maara hua maanna.** (4) **fork ke baad dono me ek jaisa code.** (5) **Mere ek run ke order ko fixed maan lena.**`
  ],
  code:{demo:false, src:`// Real run: 3 children, reaped in order
printf("parent pid %d\\n", getpid());
for (int i = 0; i < 3; i++) { pid_t p = fork(); if (p == 0) { /* child */ _exit(10 + i); } k[i] = p; }
for (int i = 0; i < 3; i++) { int st; pid_t w = waitpid(k[i], &st, 0); printf("reaped %d exit=%d\\n", w, WEXITSTATUS(st)); }
// my run: children printed in order 1,0,2 (not fixed); reaped 180,181,182 with exit 10,11,12
// orphan test: child ppid before=201 -> after parent exit=1`, note:NOTE},
  mistakes:[
    `**Child ke print ko order me samajhna.** Mere run me 1, 0, 2 aaya.`,
    `**wait na karna.** Zombie bana rehta.`],
  quiz:[
    {q:`Order me PIDs print karne ke liye?`, a:`**Parent me waitpid ko order me bulao aur uske baad print karo.**`},
    {q:`Orphan ka ppid parent ke baad?`, a:`**1 (mere test me 201 se 1).**`}],
  recap:`Photocopy analogy, fork, exec, wait, mera 3-child, seekh, zombie, orphan, bachao, seema, nahi chalaya, galtiyan.`,
  can:[`fork-wait ka program likh sakte ho.`, `Zombie aur orphan alag kar sakte ho.`]},

{ i:4, icon:'repeat', title:'Context switch — what is saved, why it is expensive',
  hook:`Jab CPU ek process se doosre par jaata, kernel pehle ka state (registers, program counter) save karke naye ka state load karta: context switch. **Asli napa: 2 processes (ek CPU par pin kiye) ke beech pipe ping-pong: har round trip ~2005, 2059, 2053 ns. Isme 2 switch + 4 syscalls (read/write) hain, isliye ek switch ka alag cost main nahi nikaal paaya; ye upar ki seema hai.** Ye VM par hai.`,
  points:[
    `**Analogy:** padhai ke beech me phone aaya: kitaab me nishaan lagao, phone, wapas aakar nishaan se shuru.`,
    `**Kya save hota (aam parichay):** registers, program counter, stack pointer; PCB me (verify karo).`,
    `**Kyu mehnga:** save/load ka kaam, aur CPU cache/TLB ka faayda kam hona (aam parichay; maine alag se nahi napa).`,
    `**Mera test:** 100,000 round trips, 3 baar: ~2005, ~2059, ~2053 ns/round trip.`,
    `**Isme kya-kya:** 2 context switch + 4 syscalls (har direction me write aur read).`,
    `**Syscall alag:** getppid ~83 ns (pichhle test), par pipe read/write bhaari hain; isliye switch ka sahi hissa nahi nikala.`,
    `**Seekh:** ek switch ka sahi cost nikaalna mushkil; main upar ki seema hi bata raha hoon.`,
    `**Ek CPU par pin:** sched_setaffinity se dono ko CPU 0 par rakha taaki sach me switch ho.`,
    `**Zyada process = zyada switch:** par maine iska graph nahi banaya.`,
    `**Seema:** VM ke andar, 2 CPU, shor wali machine; asli server par alag.`,
    `**Nahi chalaya:** perf se switch count, cache effect. **Verify karo.**`,
    `**Galtiyan:** (1) **Switch ko muft maanna.** (2) **Mere 2 us ko "ek switch ka cost" bolna.** (3) **Bina pin kiye napna (doosri CPU par chal sakte).** (4) **Ek run ka number.** (5) **VM ke number ko asli server par maan lena.**`
  ],
  code:{demo:false, src:`// Real test: 2 processes pinned to CPU 0, ping-pong 1 byte through two pipes, N=100000
// parent: write(p1) ; read(p2)      child: read(p1) ; write(p2)
// results: 2005 / 2059 / 2053 ns per round trip  (= 2 context switches + 4 syscalls)
// So this is an UPPER bound on a switch (syscalls included), not the switch cost itself.`, note:NOTE},
  mistakes:[
    `**Mere 2 us ko ek switch ka cost bolna.** Usme 4 syscalls bhi hain.`,
    `**Bina pin kiye napna.** Alag CPU par chal sakte to switch nahi hota.`],
  quiz:[
    {q:`Mere ping-pong me ek round trip?`, a:`**~2.0 us (2 switch + 4 syscalls), upper bound.**`},
    {q:`Context switch me kya save hota?`, a:`**Registers, program counter, stack pointer (state) PCB me.**`}],
  recap:`Phone analogy, kya save, kyu mehnga, mera test, kya-kya, syscall alag, seekh, pin, zyada process, seema, nahi chalaya, galtiyan.`,
  can:[`Context switch ka matlab samjha sakte ho.`, `Kisi napne ki seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
