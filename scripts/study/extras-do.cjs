// Extra depth for Stage 7.1 · CPU Scheduling & Synchronization · 16 topics
const T=[...require('./ch95-a.cjs'),...require('./ch95-b.cjs'),...require('./ch95-c.cjs')].map(t=>t.slug);
const P=require('./ch94-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const SW=['Algorithm','Avg wait / TAT'];
const X=[
 [[['Waiting','Completion - arrival - burst.'],['Order','Waiting badal deta.']],{title:'Mera sim: P1=24, P2=3, P3=3',head:H,rows:[['Order P1,P2,P3','avg wait 17.00, TAT 27.00'],['Order P2,P3,P1','avg wait 3.00, TAT 13.00']]}],
 [[['Preemptive','OS hata sakta.'],['Non-preemptive','Khud chhode.']],{title:'Mera set S',head:SW,rows:[['SJF non-preemptive','7.75 / 14.25'],['SRTF (preemptive)','6.50 / 13.00'],['Linux nice0 vs nice0','1.98 s vs 1.99 s CPU (4 s)']]}],
 [[['Gantt','Time-wise patti.'],['Convoy','Lamba pehle.']],{title:'Mera set S',head:SW,rows:[['FCFS','8.75 / 15.25'],['SJF','7.75 / 14.25'],['SRTF','6.50 / 13.00'],['Convoy (24,3,3)','17.00 vs 3.00']]}],
 [[['Quantum','Chhota = zyada switch.'],['Bada','FCFS jaisa.']],{title:'RR (set S)',head:['q','Avg wait (switches)'],rows:[['1','12.50 (23)'],['2','12.75 (12)'],['4','11.75 (7)'],['8','9.75 (4)'],['100','8.75 (3)']]}],
 [[['Starvation','Bhookha.'],['Aging','Priority badhao.']],{title:'Mera toy + Linux nice',head:H,rows:[['Bina aging','Low job 200 unit me kabhi nahi'],['Aging (mera niyam)','t=162'],['nice 0 vs 10','3.60 s vs 0.39 s'],['nice 0 vs 19','3.92 s vs 0.06 s']]}],
 [[['MLFQ','Queues ke beech.'],['Linux policies','chrt -m.']],{title:'Maine kya dekha',head:H,rows:[['SCHED_FIFO / RR','priority 1-99, allowed'],['Default shell','SCHED_OTHER'],['MLFQ simulator','Nahi banaya'],['Kernel scheduler verify','Nahi']]}],
 [[['5 numericals','Haath se, phir sim.'],['Check','Burst jod = last completion.']],{title:'Mera set, avg waiting',head:H,rows:[['FCFS','8.75'],['SJF','7.75'],['SRTF','6.50'],['RR q=4','11.75'],['Priority','7.75'],['Asli judge','Nahi chalaya']]}],
 [[['Race','Updates kho gaye.'],['Critical section','Shared data.']],{title:'Asli (gcc, 4 threads)',head:H,rows:[['Plain counter','~3.64-3.86M of 4M'],['Mutex/atomic','4M'],['Is chapter: 4 x 5 lakh','2,000,000 sahi (mutex, spin, sem)']]}],
 [[['Mutex','Malik.'],['Spinlock','Loop.']],{title:'Timing (2 CPU VM, 5 lakh per thread)',head:['Threads','Mutex / Spin / Sem (s)'],rows:[['1','0.008 / 0.005 / 0.010'],['2','0.087 / 0.015 / 0.147'],['4','0.163 / 0.255 / 0.373'],['4 (run 2)','0.124 / 0.161 / 0.374']]}],
 [[['wait/signal','Counter.'],['Binary','0/1.']],{title:'Maine kya chalaya',head:H,rows:[['Binary semaphore, 4 x 5 lakh','Counter sahi, 0.373 s'],['Counting semaphore','Nahi chalaya']]}],
 [[['Producer-consumer','Buffer.'],['Dining','Deadlock.']],{title:'Asli runs',head:H,rows:[['Bounded buffer cap 8, 3x3','300000 in/out, dup 0, missing 0'],['Dining naive','3-4 atke (timeout 2 s)'],['Dining ordered','Deadlock nahi; run 2 unfair (1,1366,2000,2000,10)'],['Readers-writers','Nahi chalaya']]}],
 [[['Condvar','while me wait.'],['Monitor','Lock + condvar.']],{title:'Maine kya chalaya',head:H,rows:[['C pthread cond','3 run sahi'],['C++ condition_variable','3 run sahi'],['Java, spurious wakeup','Nahi chalaya']]}],
 [[['Predicate wait','Safe.'],['Jaancha','dup/missing.']],{title:'Mera C++ bounded buffer',head:H,rows:[['Consumed','300000'],['Duplicates / missing','0 / 0'],['Max fill','8 (cap 8)'],['TSan, judge','Nahi chalaya']]}],
 [[['Mutex','Ownership.'],['Semaphore','Counter.']],{title:'Mere timing (4 threads)',head:H,rows:[['Mutex','0.163 s'],['Spinlock','0.255 s'],['Binary semaphore','0.373 s'],['Interview saboot','Nahi; mera tareeka']]}],
 [[['Chaar shartein','Circular wait toote.'],['Ordered','Deadlock-free.']],{title:'Dining (asli)',head:H,rows:[['Naive','Deadlock dikha'],['Ordered run 1','5 x 2000'],['Ordered run 2','1,1366,2000,2000,10 (unfair)']]}],
 [[['Inversion','H ruka, M chala.'],['Inheritance','L ko H ki priority.']],{title:'Asli (SCHED_FIFO, 1 CPU)',head:H,rows:[['Bina PI: H ka wait','~1.15 s (2 run)'],['PRIO_INHERIT: H ka wait','~0.155-0.172 s'],['Mera pehla test','Main RT nahi tha: inversion nahi dikha'],['RT throttling','Check nahi ki']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Processes & Threads.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch96-a.cjs')[0].slug,'Agla chapter: Deadlocks.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
