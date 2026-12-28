// Stage 7.1 · Chapter c7-1-2 CPU Scheduling & Synchronization · topics 0-5
const NOTE = 'Asli maine: Python me apna scheduler simulator (FCFS, SJF non-preemptive, SRTF, Round Robin, Priority non-preemptive) likha aur chalaya: textbook example P1=24, P2=3, P3=3 (FCFS avg wait 17.00 vs 3.00 reorder par), aur ek 4-process set (arrival/burst/priority mere maane hue). RR ke queue-niyam (naya aaya process pehle queue me, phir preempt hua) ka nateeja badal sakta hai. RR switch overhead 0.5 unit/switch MERI MAANI hui; aging rule (-0.1 priority per decision) mera. Linux par asli: do CPU-hog ek CPU par pinned: nice 0 vs nice 0 = 1.98 s vs 1.99 s CPU; nice 0 vs 10 = 3.60 vs 0.39; nice 0 vs 19 = 3.92 vs 0.06 (4 s wall); SCHED_FIFO/RR (priority 1-99) allowed, sched_rr_timeslice_ms = 100. Maine MLFQ simulate nahi kiya, kernel ka scheduler kaun sa (CFS/EEVDF) verify nahi kiya, Windows/macOS nahi. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'target', title:'Scheduling goals — CPU utilization, throughput, turnaround, waiting, response time',
  hook:`CPU scheduler tay karta ki agla kaun chalega. Paanch maap: CPU utilization, throughput, turnaround time (aane se khatam), waiting time (ready line me intezaar), response time (pehli baar chalne tak). **Asli simulator (mera): textbook set P1=24, P2=3, P3=3 sab t=0 par: order P1,P2,P3 me avg waiting 17.00, avg turnaround 27.00; order P2,P3,P1 me avg waiting 3.00, turnaround 13.00.** Yaani wahi kaam, order badla to waiting 5.7 guna kam. Formula: waiting = completion - arrival - burst.`,
  points:[
    `**Analogy:** bank ki line: ek hi counter, kaun pehle: sabke liye sab maap achhe nahi.`,
    `**Utilization:** CPU kitna samay busy (zyada achha).`,
    `**Throughput:** ikai samay me kitne process pure (zyada achha).`,
    `**Turnaround:** completion - arrival.`,
    `**Waiting:** turnaround - burst (ready line me kitna ruka).`,
    `**Response:** pehli baar CPU milne tak; interactive ke liye zaroori.`,
    `**Mera sim (A):** P1=24,P2=3,P3=3: order P1,P2,P3: waits 0, 24, 27: avg 17.00, TAT avg 27.00.`,
    `**Order P2,P3,P1 (mera sim):** waits 0, 3, 6: avg 3.00, TAT avg 13.00.`,
    `**Seekh:** sirf order se avg waiting ~5.7 guna kam; yahi "convoy effect" ka hisaab (agle pages).`,
    `**Tarah-tarah ke goal takrate:** response time aur throughput saath me bahut kam hote (meri samajh).`,
    `**Nahi chalaya:** asli OS ka scheduler trace. **Verify karo.**`,
    `**Galtiyan:** (1) **Waiting aur turnaround ko ek samajhna.** (2) **Burst ko waiting me jodna.** (3) **Ek hi maap par scheduler ko achha kehna.** (4) **Arrival time bhulna.** (5) **Mere chhote set ko saare workloads ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# My simulator (Python). P1=24, P2=3, P3=3, all arrive at 0
FCFS (P1,P2,P3): waits {P1:0, P2:24, P3:27}  avg wait 17.00  avg TAT 27.00
FCFS (P2,P3,P1): waits {P2:0, P3:3,  P1:6 }  avg wait  3.00  avg TAT 13.00
# waiting = completion - arrival - burst ; turnaround = completion - arrival`, note:NOTE},
  mistakes:[
    `**Waiting aur turnaround ko ek samajhna.** Turnaround me burst bhi shamil.`,
    `**Ek hi maap par scheduler ko achha kehna.** Goal alag-alag takrate.`],
  quiz:[
    {q:`Waiting time ka formula?`, a:`**Completion - arrival - burst.**`},
    {q:`Mere sim me order badalne se avg wait?`, a:`**17.00 se 3.00.**`}],
  recap:`Bank line analogy, utilization, throughput, turnaround, waiting, response, mera sim A, reorder, seekh, takrate, nahi chalaya, galtiyan.`,
  can:[`Paanch scheduling maap bata sakte ho.`, `Waiting/turnaround nikaal sakte ho.`]},

{ i:1, icon:'toggle', title:'Preemptive vs non-preemptive scheduling',
  hook:`Non-preemptive me process khud CPU chhodta (khatam ya wait par); preemptive me OS beech me hata sakta. **Mere sim me ek hi workload par: non-preemptive SJF avg waiting 7.75 aur preemptive SJF (SRTF) 6.50.** Process: P1 (0,8), P2 (1,4), P3 (2,9), P4 (3,5). **Linux par asli: nice 0 aur nice 10 ke do CPU-hog ek CPU par: preemption ki wajah se dono chale (3.60 s aur 0.39 s CPU, 4 s me).** Ye maane hue workload aur ek VM ke numbers hain.`,
  points:[
    `**Analogy:** non-preemptive = jab tak kaam khatam na ho tum bolte raho; preemptive = bich me speaker badal sakta.`,
    `**Non-preemptive:** CPU tabhi jab process khud chhode.`,
    `**Preemptive:** OS timer interrupt se hata sakta (aam parichay).`,
    `**Mera sim (S):** P1 (arr 0, burst 8), P2 (1,4), P3 (2,9), P4 (3,5).`,
    `**SJF non-preemptive:** avg waiting 7.75, TAT 14.25.`,
    `**SRTF (preemptive):** avg waiting 6.50, TAT 13.00.`,
    `**Seekh:** is set par preemption se waiting kam; par har set par nahi hota (maine ek set hi chalaya).`,
    `**Asli Linux (nice):** do hog ek CPU par pinned: nice 0 vs 0: 1.98 s vs 1.99 s CPU (4 s wall).`,
    `**Kharcha:** preemption me context switch kharcha (pichhle chapter ke ping-pong ~2.0 us/round trip, upper bound).`,
    `**Shared data khatra:** preemption beech me aa sakta isliye synchronization (aage ke pages).`,
    `**Nahi chalaya:** timer interrupt ka trace. **Verify karo.**`,
    `**Galtiyan:** (1) **Preemptive ko hamesha behtar maanna.** (2) **Context switch ka kharcha bhulna.** (3) **Ek set se niyam banana.** (4) **Non-preemptive ko "bekaar" kehna.** (5) **Mere sim ko Linux ka asli behavior maan lena.**`
  ],
  code:{demo:false, src:`# My simulator, set S: P1(arr0,burst8) P2(1,4) P3(2,9) P4(3,5)
SJF non-preemptive : avg wait 7.75   avg TAT 14.25
SRTF (preemptive)  : avg wait 6.50   avg TAT 13.00
# Linux: two CPU hogs pinned to one CPU, same nice -> CPU time 1.98 s vs 1.99 s in 4 s`, note:NOTE},
  mistakes:[
    `**Preemptive ko hamesha behtar maanna.** Context switch ka kharcha aur shared data ki dikkat.`,
    `**Ek set se niyam banana.** Maine ek hi workload chalaya.`],
  quiz:[
    {q:`Mere sim me SJF aur SRTF ka avg wait?`, a:`**7.75 aur 6.50.**`},
    {q:`Preemptive kya hai?`, a:`**OS beech me CPU wapas le sakta hai.**`}],
  recap:`Speaker analogy, non-preemptive, preemptive, mera set, SJF, SRTF, seekh, Linux asli, kharcha, shared data, nahi chalaya, galtiyan.`,
  can:[`Dono ka fark bata sakte ho.`, `Ek set par dono ka avg wait nikaal sakte ho.`]},

{ i:2, icon:'columns', title:'FCFS, SJF, SRTF — Gantt charts and the convoy effect',
  hook:`FCFS: jo pehle aaya wahi pehle. SJF: sabse chhota burst pehle. SRTF: SJF ka preemptive roop. **Mere sim (set S: P1(0,8) P2(1,4) P3(2,9) P4(3,5)): FCFS avg wait 8.75 (P4 ne 18 intezaar kiya), SJF 7.75, SRTF 6.50.** **Convoy effect: P1=24 pehle aaya to P2 aur P3 (3-3) ko 24 aur 27 intezaar: avg 17.00; chhote pehle to 3.00.** SJF ka lamba kaam bhookha reh sakta (maine nahi dikhaya).`,
  points:[
    `**Analogy:** ek ATM par ek aadmi bahut der lagaye to peeche ke sab ruke: convoy.`,
    `**Gantt chart:** time ke hisaab se kaun chala, ek patti me.`,
    `**FCFS (mera sim):** P1 0-8, P2 8-12, P3 12-21, P4 21-26: waits 0, 7, 10, 18: avg 8.75, TAT 15.25.`,
    `**SJF non-preemptive:** P1 0-8, P2 8-12, P4 12-17, P3 17-26: waits 0, 7, 15, 9: avg 7.75, TAT 14.25.`,
    `**SRTF:** waits P1=9, P2=0, P3=15, P4=2: avg 6.50, TAT 13.00.`,
    `**Convoy (asli sim):** P1=24 pehle: waits 0, 24, 27 (avg 17.00); P2, P3, P1: 0, 3, 6 (avg 3.00).`,
    `**SJF ki shart:** burst pehle se pata ho; asli me andaza lagana padta (aam parichay).`,
    `**SJF/SRTF ka khatra:** lambe kaam ko baar-baar peeche dhakel sakta (starvation, aam parichay; maine nahi dikhaya).`,
    `**Gantt kaise banayein:** har time par ready me se niyam ke hisaab se chuno, burst ghatao.`,
    `**Mera code:** SRTF 1 time-unit ke step me, SJF/FCFS seedhe.`,
    `**Nahi chalaya:** asli burst ka andaza, starvation ka demo. **Verify karo.**`,
    `**Galtiyan:** (1) **Arrival time bina dekhe order.** (2) **SRTF me preemption bhulna.** (3) **Waiting me arrival na ghatana.** (4) **SJF ko asli me chalne wala maanna (burst pata nahi).** (5) **Mere ek set ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# My simulator output, set S: P1(0,8) P2(1,4) P3(2,9) P4(3,5)
FCFS : avg wait 8.75  TAT 15.25   waits P1 0, P2 7, P3 10, P4 18
SJF  : avg wait 7.75  TAT 14.25   waits P1 0, P2 7, P3 15, P4 9
SRTF : avg wait 6.50  TAT 13.00   waits P1 9, P2 0, P3 15, P4 2
# Convoy: P1=24,P2=3,P3=3 at t=0 -> FCFS avg wait 17.00 ; shortest first 3.00`, note:NOTE},
  mistakes:[
    `**Arrival time bina dekhe order.** Process abhi aaya hi na ho.`,
    `**SJF ko asli me chalne wala maanna.** Burst pehle se nahi pata hota.`],
  quiz:[
    {q:`Mere sim me FCFS, SJF, SRTF ka avg wait?`, a:`**8.75, 7.75, 6.50.**`},
    {q:`Convoy effect?`, a:`**Lamba kaam pehle aane se chhote lambe samay tak ruke (17.00 vs 3.00).**`}],
  recap:`ATM analogy, Gantt, FCFS, SJF, SRTF, convoy, SJF shart, khatra, kaise banayein, mera code, nahi chalaya, galtiyan.`,
  can:[`Gantt chart bana sakte ho.`, `Convoy effect samjha sakte ho.`]},

{ i:3, icon:'repeat', title:'Round Robin — time quantum trade-offs',
  hook:`Round Robin me har process ko ek tay time-slice (quantum) milta, phir line ke peeche. **Mere sim (set S): quantum 1: avg wait 12.50 (23 switches); q=2: 12.75 (12); q=4: 11.75 (7); q=8: 9.75 (4); q=100: 8.75 (3, yaani FCFS jaisa).** **Agar har switch 0.5 unit lagta (meri MAANI hui): q=1 par efficiency 69.33%, q=2 81.25%, q=4 88.14%, q=8 92.86%.** Quantum bahut chhota to overhead, bahut bada to FCFS jaisa. **Linux ka sched_rr_timeslice_ms is VM par 100 (SCHED_RR ke liye).**`,
  points:[
    `**Analogy:** bacchon ko jhoola: sabko 2 minute, phir line me peeche.`,
    `**Quantum chhota (q=1):** zyada switch: mere sim me 23 switches, avg wait 12.50.`,
    `**Quantum bada (q=100):** sirf 3 switches, avg wait 8.75 (FCFS ke barabar).`,
    `**Beech me:** q=2: 12.75; q=4: 11.75; q=8: 9.75 (mere set par).`,
    `**Overhead ka maana hua hisaab (0.5/switch):** efficiency q=1 69.33%, q=2 81.25%, q=4 88.14%, q=8 92.86%.`,
    `**Seekh:** is set par waiting ke liye bada quantum behtar, par response time ke liye chhota (meri samajh; response maine nahi napa).`,
    `**Mera RR niyam:** naya aaya process pehle queue me, phir jise preempt kiya; doosra niyam to nateeja badal sakta.`,
    `**Linux asli:** sched_rr_timeslice_ms = 100 (SCHED_RR, VM par padha).`,
    `**Seema:** 4 processes ka set; overhead 0.5 maana hua.`,
    `**Rule of thumb (aam):** quantum aksar zyadatar CPU bursts se thoda bada rakha jaata (aam parichay; verify karo).`,
    `**Nahi chalaya:** asli CPU burst distribution. **Verify karo.**`,
    `**Galtiyan:** (1) **Chhote quantum ko hamesha behtar maanna.** (2) **Switch overhead bhulna.** (3) **Queue ka niyam na likhna.** (4) **Bade quantum ko RR kehna (wo FCFS ho gaya).** (5) **Mere 0.5 overhead ko asli maan lena.**`
  ],
  code:{demo:false, src:`# My RR results, set S (arrival/burst: 0/8, 1/4, 2/9, 3/5)   switches = context switches counted by my code
q=1  : avg wait 12.50  (23 switches)     q=2 : 12.75 (12)     q=4 : 11.75 (7)
q=8  :  9.75 (4)                         q=100: 8.75 (3)  = same as FCFS
# overhead model: ASSUMED 0.5 time units per switch -> efficiency 69.33% / 81.25% / 88.14% / 92.86% for q=1/2/4/8`, note:NOTE},
  mistakes:[
    `**Chhote quantum ko hamesha behtar maanna.** Mere sim me q=1 par 23 switches.`,
    `**Mere 0.5 overhead ko asli maan lena.** Wo maani hui sankhya hai.`],
  quiz:[
    {q:`Mere sim me q=100 par RR kis jaisa?`, a:`**FCFS (avg wait 8.75).**`},
    {q:`Quantum chhota karne ka nuksaan?`, a:`**Zyada context switch, zyada overhead.**`}],
  recap:`Jhoola analogy, q chhota, q bada, beech me, overhead hisaab, seekh, mera niyam, Linux asli, seema, rule of thumb, nahi chalaya, galtiyan.`,
  can:[`RR ka Gantt chart bana sakte ho.`, `Quantum ke trade-off bata sakte ho.`]},

{ i:4, icon:'trend', title:'Priority scheduling, starvation and aging',
  hook:`Priority scheduling me sabse zaroori kaam pehle. Khatra: kam-priority wala kabhi na chale (starvation); hal: aging (intezaar ke saath priority badhana). **Mere toy sim: ek low-priority job (3 unit) ke saamne har 2 unit par naya high-priority (2 unit) kaam: 200 unit tak low job kabhi nahi chala; mere aging niyam (har decision par priority number -0.1) ke saath wo t=162 par pehli baar chala.** Ye mera banaya model hai, asli scheduler nahi. **Linux par asli nice: nice 10 wale ko 3.60 vs 0.39 s mila (~9.8% share); nice 19 ko 3.92 vs 0.06 s (~1.5%).**`,
  points:[
    `**Analogy:** hospital emergency: gambhir pehle, par chhoti chot wala din bhar baitha reh sakta.`,
    `**Priority:** chhota number = zyada priority (meri sim ka niyam, OS ke hisaab se badalta).`,
    `**Mera set S (non-preemptive):** avg wait 7.75, TAT 14.25 (SJF ke barabar, mere diye priority aur burst ke sanyog se).`,
    `**Starvation (mera toy):** low job 200 unit me kabhi nahi chala.`,
    `**Aging (mera niyam):** low job t=162 par chala.`,
    `**Seekh:** aging bhookh rokta, par kitni jaldi, niyam par depend (162 ek hi niyam ka nateeja).`,
    `**Asli Linux nice:** nice 0 vs nice 10 ek CPU par 4 s: 3.60 s vs 0.39 s (nice 10 ko ~9.8%).`,
    `**nice 0 vs 19:** 3.92 s vs 0.06 s (~1.5%).`,
    `**Seekh:** nice badhane se bhi low wala chalta raha (bhookha nahi), yaani Linux ka tareeka pure priority nahi.`,
    `**Real-time policies (asli):** SCHED_FIFO/SCHED_RR priority 1-99 allowed mere VM par.`,
    `**Nahi chalaya:** kernel ke weights verify, nice ka theoretical share. **Verify karo.**`,
    `**Galtiyan:** (1) **Chhota number = kam priority samajhna (OS par depend).** (2) **Aging na lagana.** (3) **Mere toy ko kernel ka algorithm maanna.** (4) **nice ko pure priority maanna.** (5) **Mere 162 ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# My toy: low job (prio 9, burst 3) vs high-prio jobs (burst 2) arriving every 2 units
no aging : low job never ran in 200 units
aging (my rule: -0.1 priority number per decision) : low job first ran at t = 162
# Real Linux (two hogs pinned to CPU0, 4 s wall): nice0 vs nice10 -> 3.60 s vs 0.39 s ; nice0 vs nice19 -> 3.92 s vs 0.06 s`, note:NOTE},
  mistakes:[
    `**Aging na lagana.** Mere toy me low job 200 unit tak bhookha.`,
    `**nice ko pure priority maanna.** Mere test me nice 10 ko bhi ~9.8% CPU mila.`],
  quiz:[
    {q:`Mere toy me bina aging low job kab chala?`, a:`**200 unit tak kabhi nahi.**`},
    {q:`Mere nice 0 vs 10 test me nice 10 ka CPU?`, a:`**0.39 s (3.60 s ke saamne, 4 s me).**`}],
  recap:`Hospital analogy, priority, mera set, starvation, aging, seekh, nice 10, nice 19, nice ka seekh, RT, nahi chalaya, galtiyan.`,
  can:[`Starvation aur aging samjha sakte ho.`, `nice ka asar napa kar sakte ho.`]},

{ i:5, icon:'filter', title:'Multilevel queue and multilevel feedback queue',
  hook:`Multilevel queue me process alag-alag queues me (jaise interactive, batch), har queue ka apna niyam. Multilevel feedback queue (MLFQ) me process queues ke beech ghoom sakta (zyada CPU kha le to neeche). **Maine MLFQ ka simulator nahi banaya aur kernel ka asli scheduler (kaun sa algorithm, kaise queues) verify nahi kiya;** ye page ka sabse kam-dekha hissa hai. Maine sirf Linux par scheduling policies ki list dekhi: SCHED_OTHER, SCHED_FIFO, SCHED_RR, SCHED_BATCH, SCHED_IDLE, SCHED_DEADLINE (chrt -m).`,
  points:[
    `**Analogy:** airport: alag lines (business, economy); MLFQ me agar tum zyada der counter par ruke to doosri line me bhej diye jaao.`,
    `**Multilevel queue:** fixed queues, har ka niyam (jaise foreground RR, background FCFS) (aam parichay).`,
    `**MLFQ:** process queue badal sakta; naye/chhote kaam upar, CPU-bhukhe neeche (aam parichay).`,
    `**Aging MLFQ me:** neeche waale ko kabhi upar bhejna taaki bhookha na rahe (aam parichay).`,
    `**Mera asli dekha (chrt -m):** policies: SCHED_OTHER (prio 0/0), SCHED_FIFO 1/99, SCHED_RR 1/99, SCHED_BATCH, SCHED_IDLE, SCHED_DEADLINE.`,
    `**Mera asli dekha:** chrt -f 10 aur chrt -r 10 allowed (is VM me root).`,
    `**Default:** pid 150 (mera shell) SCHED_OTHER, priority 0.`,
    `**Maine nahi kiya:** MLFQ ka simulator, kernel ke queues ya algorithm (CFS/EEVDF) ka source ya trace.`,
    `**Isliye:** MLFQ ke parameters (kitni queues, kab neeche) maine nahi napa.`,
    `**Seekh:** textbook algorithm aur Linux ka asli scheduler alag ho sakte (meri samajh, verify karo).`,
    `**Nahi chalaya:** MLFQ, kernel source. **Verify karo.**`,
    `**Galtiyan:** (1) **Textbook MLFQ ko Linux ka scheduler maanna.** (2) **Aging na rakhna.** (3) **Queues ka niyam na likhna.** (4) **Is page ko MLFQ ka saboot maanna.** (5) **Policy list ko poora scheduler maanna.**`
  ],
  code:{demo:false, src:`$ chrt -m        # real output on my VM
SCHED_OTHER min/max priority 0/0 | SCHED_FIFO 1/99 | SCHED_RR 1/99 | SCHED_BATCH 0/0 | SCHED_IDLE 0/0 | SCHED_DEADLINE 0/0
$ chrt -f 10 true -> allowed ; chrt -r 10 true -> allowed ; shell policy: SCHED_OTHER, priority 0
# NOT done by me: MLFQ simulator, reading the kernel scheduler, EEVDF/CFS verification`, note:NOTE},
  mistakes:[
    `**Textbook MLFQ ko Linux ka scheduler maanna.** Maine kernel check nahi kiya.`,
    `**Aging na rakhna.** Neeche wala bhookha reh sakta.`],
  quiz:[
    {q:`MLFQ me process queue kyu badalta?`, a:`**CPU zyada khaye to neeche, interactive upar; aging se bhookha na rahe.**`},
    {q:`Maine MLFQ simulate kiya?`, a:`**Nahi.**`}],
  recap:`Airport analogy, multilevel queue, MLFQ, aging, chrt -m, chrt allowed, default, maine nahi kiya, parameters, seekh, nahi chalaya, galtiyan.`,
  can:[`MLFQ ka idea samjha sakte ho.`, `chrt se policies dekh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
