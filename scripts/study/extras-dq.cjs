// Extra depth for Stage 7.1 · Memory Management & Virtual Memory · 16 topics
const T=[...require('./ch97-a.cjs'),...require('./ch97-b.cjs'),...require('./ch97-c.cjs')].map(t=>t.slug);
const P=require('./ch96-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['MMU','Virtual se physical.'],['Base-limit','Nahi chalaya.']],{title:'Mera pagemap (asli)',head:H,rows:[['Touch se pehle','present=0, 4 pages'],['Touch ke baad','present=1, alag frames'],['Offset 0x123','PA = pfn*4096 + 0x123'],['cpuinfo','52-bit physical, 57-bit virtual']]}],
 [[['First fit','Pehla hole.'],['Best fit','Sabse chhota hole.']],{title:'Mera toy (Python)',head:H,rows:[['First fit','426 unplaced'],['Best fit','Sab placed'],['Worst fit','426 unplaced'],['Holes (first fit)','100,176,200,300,183']]}],
 [[['Internal','Page ke andar waste.'],['External','Chhote hole.']],{title:'Fragmentation',head:H,rows:[['Toy: 1000 units','140 free, 19 holes, largest 23'],['10001 B, 4 KB pages','2287 B waste (arithmetic)']]}],
 [[['Page table','VPN se frame.'],['Offset','Same rehta hai.']],{title:'Paging ka hisaab',head:H,rows:[['Flat table, 48-bit','2^36 entries x 8 B = 512 GiB'],['Mera PA example','0x11b045123 (asli pagemap)']]}],
 [[['EAT','h*hit + (1-h)*miss.'],['Miss','Extra memory access.']],{title:'EAT numericals (hisaab)',head:H,rows:[['tlb 20, mem 100, h=0.8','140'],['h=0.98','122'],['Bina TLB','200'],['4-level h=0.99 / 0.9 / 0.5','105 / 141 / 301']]}],
 [[['Multi-level','Khali hisse skip.'],['Inverted','Frame ke hisaab se.']],{title:'Multi-level',head:H,rows:[['Flat 48-bit','512 GiB'],['Inverted table','Nahi chalaya'],['TLB latency test','Noisy, cache se confounded']]}],
 [[['Segment','Logical hissa.'],['Page','Fixed size.']],{title:'Segmentation',head:H,rows:[['Segmentation test','Nahi chalaya'],['Linux','Paging; segments flat']]}],
 [[['Demand paging','Touch par frame.'],['Fault','Kernel ka kaam.']],{title:'Mera mmap (asli)',head:H,rows:[['256 MB anonymous','65539 minor faults, ~2435 ns/page'],['Doosra pass','0 faults, 16 ns/page'],['File mmap, cache mein','271 faults (fault-around)'],['DONTNEED ke baad','2052 minor + 1 major, 0.088 s'],['Fault service 8 ms','Meri maani hui value']]}],
 [[['FIFO','Sabse purana.'],['LRU','Sabse purana use.']],{title:'Replacement, 3 frames (mera simulator)',head:['Algo','Faults'],rows:[['FIFO','15'],['LRU','12'],['Optimal','9'],['Clock','14'],['Belady string FIFO','9 se 10 (frames badhe)']]}],
 [[['Working set','Abhi ke pages.'],['Thrash','Fault hi fault.']],{title:'Thrashing toy (mera model)',head:['Frames','Fault rate'],rows:[['4','0.801'],['12','0.412'],['19','0.080'],['20','0.039'],['32','0.038'],['Asli thrashing','Nahi chalaya']]}],
 [[['COW','Likhne par copy.'],['mmap','File ko memory banao.']],{title:'COW aur fork (asli)',head:H,rows:[['Child read','2 faults, 0.03 s'],['Child write','65536 faults, 0.19 s'],['Parent p[0]','Wahi 2'],['fork 1 MB / 256 MB / 1 GB','143 / 4301 / 16443 us']]}],
 [[['FIFO','Belady dikhta hai.'],['LRU','Stack property.']],{title:'Practice (asli)',head:['Frames','FIFO/LRU/OPT'],rows:[['1','20/20/20'],['3','15/12/9'],['4','10/8/8'],['7','6/6/6'],['Judge','Nahi chalaya']]}],
 [[['Simulator','list + hash map.'],['Cross-check','Python se.']],{title:'Mera C++ LRU (asli)',head:H,rows:[['Textbook string','12 faults, 8 hits'],['300 random cases vs Python','0 mismatch'],['20M refs, cap 100','82 ns/ref'],['Java version','Nahi likha']]}],
 [[['VM','Illusion + isolation.'],['Fayda','Chhoti RAM, badi process.']],{title:'Interview: VM',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','pagemap aur mmap runs']]}],
 [[['Fault steps','Trap se resume tak.'],['Minor/major','Disk ka fark.']],{title:'Interview: fault',head:H,rows:[['Minor (anon)','~2435 ns/page, meri machine'],['Major','1 dekha, DONTNEED ke baad'],['Mera tareeka','Naapi hui cheez nahi']]}],
 [[['Thrashing','Working set > frames.'],['Fix','Frames ya load kam.']],{title:'Interview: thrashing',head:H,rows:[['Toy: 19 se 20 frames','0.080 se 0.039'],['Asli swap test','Nahi chalaya'],['Mera tareeka','Naapi hui cheez nahi']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Deadlocks.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch98-a.cjs')[0].slug,'Agla chapter: File Systems, I/O & Disk Scheduling.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
