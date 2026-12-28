// Extra depth for Stage 7.1 · File Systems, I/O & Disk Scheduling · 12 topics
const T=[...require('./ch98-a.cjs'),...require('./ch98-b.cjs'),...require('./ch98-c.cjs')].map(t=>t.slug);
const P=require('./ch97-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['fd','Process ka number.'],['Offset','Open file entry me.']],{title:'Mera fd test (asli)',head:H,rows:[['Do open()','offset a=4, b=0'],['dup()','Offset share (4)'],['fork + child read 2','Parent ka offset 4 se 6'],['ulimit -n','20000']]}],
 [[['Hard link','Wahi inode.'],['Soft link','Path ki parchi.']],{title:'Mera link test (asli)',head:H,rows:[['hard.txt','inode 2089879, links=2'],['soft.txt','inode 2089895, size 8'],['rm orig, hard','Data mila'],['rm orig, soft','No such file']]}],
 [[['Extent','Start + length.'],['Sparse','Holes ka block nahi.']],{title:'Meri file (asli)',head:H,rows:[['50 MB file','12800 blocks, 2 extents'],['Extent sizes','12288 + 512 blocks'],['1 GB sparse','blocks512=8, du 4.0K'],['Indirect-block hisaab','Andaza, theory']]}],
 [[['Bitmap','Ek bit per block.'],['List','Khaali blocks ki chain.']],{title:'Free space (hisaab)',head:H,rows:[['1 TB / 4 KB','268,435,456 blocks'],['Bitmap size','32 MB'],['df -i, ext4 /','16777216 inodes, 433695 use'],['Bitmap FS','Nahi banaya']]}],
 [[['SSTF','Paas wala pehle.'],['SCAN','Lift jaisa.']],{title:'Disk scheduling (mera simulator)',head:['Algo','Total'],rows:[['FCFS','640'],['SSTF','236'],['SCAN up (199 tak)','331'],['C-SCAN (jump ke saath)','382'],['LOOK','299'],['Random avg FCFS/SSTF/SCAN/C-SCAN','1327/256/280/388']]}],
 [[['Polling','Baar-baar poochho.'],['DMA','Seedha RAM.']],{title:'Mera VM (asli)',head:H,rows:[['/proc/interrupts','virtio lines, stats par 52'],['Scheduler','mq-deadline'],['4 KB write','1.9 us (page cache)'],['DMA rate','Nahi naapa']]}],
 [[['EAGAIN','Data nahi, turant lauto.'],['epoll','Ready fds batao.']],{title:'Meri epoll/Node chal (asli)',head:H,rows:[['Non-blocking recv','BlockingIOError errno 11'],['Python epoll','1000 clients, 3000 req, 0.180 s'],['Node','2000 conns, 0.059 s'],['Node threads','7'],['Mera bug','Python thread-count label galat']]}],
 [[['Journal','Pehle bahi.'],['fsync','Device tak pahunchao.']],{title:'fsync ki keemat (asli)',head:H,rows:[['write only','1.9 us/write'],['write + fsync','293.8 us/write'],['Power-cut test','Nahi chalaya']]}],
 [[['Method','Step-wise abs diff.'],['Convention','Jump ginein ya nahi.']],{title:'Practice (mera simulator)',head:H,rows:[['SSTF','236'],['SCAN up','331'],['C-SCAN','382 (jump ke saath), 183 (bina)'],['Judge','Nahi chalaya']]}],
 [[['/proc/PID/fd','Symlinks.'],['strace','Syscalls.']],{title:'Practice (asli)',head:H,rows:[['sleep fds','0 f.txt, 1 out.log, 2 out.log'],['strace cat f.txt','openat=3, read 17, write 17'],['strace -c 50 MB','402 read, 400 write'],['strace -p, lsof -i','Nahi chalaya']]}],
 [[['Inode','Metadata, naam nahi.'],['Link','Hard ya soft.']],{title:'Interview: links',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','inode 2089879 same; soft 2089895']]}],
 [[['Event loop','Ready sockets.'],['libuv','epoll wrapper.']],{title:'Interview: Node',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli','2000 conns, 7 threads'],['10k+ conns','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Memory Management & Virtual Memory.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch99-a.cjs')[0].slug,'Agla stage 7.2: Network Fundamentals & Layered Models.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
