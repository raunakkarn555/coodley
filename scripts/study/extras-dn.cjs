// Extra depth for Stage 7.1 · Processes & Threads · 14 topics
const T=[...require('./ch94-a.cjs'),...require('./ch94-b.cjs'),...require('./ch94-c.cjs')].map(t=>t.slug);
const P=require('./ch93-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Syscall','Kernel se maangna.'],['Mode','User vs kernel.']],{title:'Asli napa (VM, gcc)',head:H,rows:[['getppid syscall','~83 ns'],['PID 1 is VM me','process_api'],['Kernel source','Nahi padha']]}],
 [[['PCB','Process ka record.'],['Zombie','Z state.']],{title:'Asli ps',head:H,rows:[['wait se pehle','STAT Z'],['wait ke baad','gone'],['Baaki states ka trace','Nahi']]}],
 [[['Regions','Text, data, heap, stack.'],['ASLR','Base har run badla.']],{title:'Asli /proc/self/maps',head:H,rows:[['Text','r-xp'],['Data','rw-p'],['Run 1 vs 2 text base','0x56434a89... vs 0x5601dbca...'],['1MB malloc','brk (anokha, kaaran nahi nikaala)']]}],
 [[['fork/exec/wait','Teen kadam.'],['Orphan','ppid 1.']],{title:'Asli 3-child test',head:H,rows:[['Children ke print','1, 0, 2 (nondeterministic)'],['waitpid order','180, 181, 182'],['Exit codes','10, 11, 12'],['Orphan ppid','201 -> 1']]}],
 [[['Context switch','State save/load.'],['Upper bound','Syscalls shamil.']],{title:'Pipe ping-pong (1 CPU pinned)',head:H,rows:[['Round trip','2005 / 2059 / 2053 ns'],['Isme','2 switches + 4 syscalls'],['Alag switch cost','Nahi nikaala']]}],
 [[['One-to-one','Linux pthread.'],['pid/tid','pid same.']],{title:'Asli strace',head:H,rows:[['Flags','CLONE_VM, CLONE_THREAD, CLONE_FILES...'],['Threads','pid 4295; tid 4296, 4297, 4298'],['User-level threads','Nahi chalaye']]}],
 [[['Shared','Heap, globals, files.'],['Private','Stack, registers.']],{title:'Thread vs process (asli)',head:H,rows:[['Thread ne g/heap badla','Main ko dikha (g=3, heap[0]=99)'],['Child process ne badla','Parent ko nahi dikha'],['Mera flaw','Stack address same (reuse), private saabit nahi'],['pthread vs fork','12.3 us vs 66.7 us']]}],
 [[['Race','Updates kho gaye.'],['Fix','Atomic ya mutex.']],{title:'4 threads x 1,000,000 (asli)',head:H,rows:[['Plain','3,641,150 .. 3,863,936'],['Atomic','4,000,000'],['Mutex','4,000,000'],['Kho gaye','3.4% se 9.0%']]}],
 [[['Pipe','Byte stream.'],['Shared memory','Sync chahiye.']],{title:'Asli IPC (VM)',head:H,rows:[['Pipe 512 MB','1.79 GB/s'],['mmap shared','131,072 pages, 0.31 s, writes dikhe'],['socketpair','ping/pong chala'],['Signal SIGUSR1','Mila'],['Message queue, TCP','Nahi chalaya']]}],
 [[['waitpid','Order tay karo.'],['Print','Parent me.']],{title:'Mera practice run',head:H,rows:[['Reaped','180/181/182'],['Child print order','1, 0, 2'],['Asli judge','Nahi chalaya']]}],
 [[['Race','Dekho.'],['Fix','Atomic/mutex.']],{title:'Mera practice run',head:H,rows:[['Plain','36.4-38.6 lakh'],['Atomic/mutex','40 lakh'],['std::thread','Nahi chalaya']]}],
 [[['Process vs thread','Share kya.'],['Switch','State save/load.']],{title:'Mere numbers (VM)',head:H,rows:[['pthread vs fork','12.3 vs 66.7 us (~5.4x)'],['Ping-pong','~2.0 us (upper bound)'],['Interview saboot','Nahi; mera tareeka']]}],
 [[['Zombie','Wait nahi hua.'],['Bachao','waitpid.']],{title:'Asli ps (VM)',head:H,rows:[['PID 190 PPID 189','STAT Z'],['wait ke baad','gone'],['SIGCHLD/double fork','Nahi chalaya']]}],
 [[['fork-exec-wait','Shell ka chakkar.'],['strace','Asli trace.']],{title:'Asli strace: bash -c "ls /tmp"',head:H,rows:[['Pehla','execve bash'],['Phir','clone (fork)'],['Child','execve /usr/bin/ls'],['Parent','wait4 -> exit status 0'],['Pipeline, &, builtin','Nahi trace kiye']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage: Agile, Scrum & Working in a Team.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch95-a.cjs')[0].slug,'Agla chapter: CPU Scheduling & Synchronization.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
