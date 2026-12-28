// Stage 7.1 · Chapter c7-1-5 File Systems, I/O & Disk Scheduling · topics 4-7
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, ext4 root, 8 GB RAM, 2 CPU, gcc 13.3/Python 3.13/Node 22): Python disk scheduling simulator textbook queue 98,183,37,122,14,124,65,67 head 53, 200 cylinders: FCFS 640, SSTF 236, SCAN (upar, 199 tak) 331, C-SCAN 382, LOOK 299, SCAN (neeche) 236; 2000 random cases (20 requests): FCFS 1327, SSTF 256, SCAN 280, C-SCAN 388 average (meri toy, starvation nahi naapi). /proc/interrupts me virtio lines, /sys/block/vda scheduler mq-deadline, rotational=1 (virtual disk, asli HDD nahi). 4 KB write: 20,000 baar 1.9 us/write (page cache), write+fsync 500 baar 293.8 us/write. Non-blocking recv par BlockingIOError errno 11. Python epoll echo (1 thread): 1000 clients, 3000 requests, 0.180 s. Node server: 2000 connections, 2000 replies 0.059 s, process me 7 threads (1 JS thread + helpers). Mera bug: Python test me threads ka print 1 aaya kyunki server thread tab tak khatam ho chuka tha; label galat tha. Maine HDD seek, DMA counters, asli crash/power-cut journal test, io_uring, kqueue nahi chalaye. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'target', title:'Disk structure and scheduling — FCFS, SSTF, SCAN, C-SCAN',
  hook:`HDD me head ko track tak ghumana (seek) sabse mehnga. Scheduler requests ka order badalkar seek kam karta. **Mera simulator: queue 98,183,37,122,14,124,65,67, head 53, 200 cylinders (0-199): FCFS 640, SSTF 236, SCAN (upar, 199 tak) 331, C-SCAN 382, LOOK 299.** 2000 random cases (20 requests) ka average: FCFS 1327, SSTF 256, SCAN 280, C-SCAN 388 (meri toy).`,
  points:[
    `**Analogy:** lift: har floor ke button par turant na jaye, ek direction me chalte hue sabko utaare (SCAN).`,
    `**Disk structure:** platters, tracks, sectors, cylinders; seek time + rotational latency + transfer time.`,
    `**FCFS (mera):** aane ke order me: 53,98,183,37,122,14,124,65,67 = 640 cylinders (sabse zyada).`,
    `**SSTF (mera):** sabse paas wala pehle: 53,65,67,37,14,98,122,124,183 = 236. Par door wali request bhookhi reh sakti (starvation), mera toy usse nahi naap paya.`,
    `**SCAN (mera, upar):** 53 se 199 tak jakar wapas: 331 (end tak jana count kiya).`,
    `**SCAN (neeche pehle):** 0 tak jakar upar: 236: head ki disha se jawab badal gaya.`,
    `**C-SCAN (mera):** upar 199 tak, seedha 0 par jump, phir upar: 382 (return jump 199 count kiya); har request ko barabar intezaar.`,
    `**LOOK (mera):** last request tak hi jata (199 tak nahi): 299.`,
    `**Convention warning:** kuch kitaabein return jump count nahi karti; to C-SCAN ka number alag aayega. Apni kitaab ki convention dekho.`,
    `**Random average (mera toy):** FCFS 1327, SSTF 256, SCAN 280, C-SCAN 388; SSTF sabse kam par fairness alag sawal.`,
    `**Mere VM me (asli):** /sys/block/vda scheduler mq-deadline, rotational=1: ye virtual disk hai, asli HDD seek nahi; isliye ye algorithms yahan naapne ka matlab nahi.`,
    `**Galtiyan:** (1) **SCAN me end tak jana bhoolna (ya convention na dekhna).** (2) **SSTF ko hamesha best maanna (starvation).** (3) **SSD par seek time sochna.** (4) **Head ki disha na padhna.**`],
  code:{demo:false, src:`# My Python (head 53, 200 cylinders, queue 98,183,37,122,14,124,65,67)
FCFS 640   SSTF 236   SCAN(up,to 199) 331   C-SCAN 382   LOOK 299   SCAN(down) 236
# 2000 random cases, 20 requests: FCFS 1327  SSTF 256  SCAN 280  C-SCAN 388 (average)
# Convention: end tak jana + C-SCAN ka return jump count kiya. Kitaab se alag ho sakta.`, note:NOTE},
  mistakes:[
    `**Convention (end tak jana, jump count) na dekhna.** Alag kitaab alag jawab deti.`,
    `**SSTF ko sabse behtar maanna.** Starvation ka khatra.`],
  quiz:[
    {q:`Mere queue par FCFS aur SSTF ka total movement?`, a:`**640 aur 236 cylinders.**`},
    {q:`C-SCAN SCAN se zyada kyun nikla mere count me?`, a:`**Return jump (199 se 0) bhi count kiya; baaki ka fayda barabar intezaar.**`}],
  recap:`Lift analogy, structure, FCFS, SSTF, SCAN, SCAN neeche, C-SCAN, LOOK, convention, random, VM disk, galtiyan.`,
  can:[`Chaaron algorithms ka total movement nikaal sakte ho.`, `SSTF ki starvation samjha sakte ho.`]},

{ i:5, icon:'zap', title:'I/O methods — polling, interrupts, DMA',
  hook:`CPU device se kaam kaise karwaye? **Polling**: baar-baar poochho "ho gaya?". **Interrupt**: device khud bell bajaye. **DMA**: device seedha memory me data likhe, CPU sirf shuru aur ant dekhe. **Asli: is VM me /proc/interrupts me virtio lines mili (virtio0-config, -inflate, -deflate, -stats); /sys/block/vda ka scheduler mq-deadline. 4 KB ke 20,000 write sirf 1.9 us/write (ye page cache me gaye, disk tak nahi).**`,
  points:[
    `**Analogy:** doodh wala: baar-baar darwaza dekho (polling), ya ghanti bajne ka intezaar (interrupt), ya wo seedha fridge me rakh jaye (DMA).`,
    `**Polling:** CPU busy-wait; device tez ho aur kaam kam ho to sasta, warna CPU barbaad.`,
    `**Interrupt:** CPU kaam karta rahe, device signal de; har interrupt ka context-switch jaisa kharcha.`,
    `**DMA:** controller RAM me block transfer karta, ant me ek interrupt: badi transfers ke liye CPU bachta.`,
    `**Kab kaun (andaza, theory):** bahut tez device ya chhoti kaam: polling bhi chal sakti; badi data: DMA.`,
    `**Mera VM (asli):** /proc/interrupts me PCI-MSIX virtio lines dikhin; kuch par counts 0 (config, inflate, deflate), stats par 52 (cpu1).`,
    `**Mera VM (asli):** scheduler mq-deadline; rotational=1 (virtual disk ki flag, asli HDD nahi).`,
    `**Page cache (asli):** 20,000 write (4 KB) 0.0382 s = 1.9 us/write: kernel RAM me rakh leta, disk baad me.`,
    `**Seekh:** application ka write() hone ka matlab disk par pahunchna nahi; interrupt/DMA kernel aur hardware ke beech.`,
    `**Mera test seema:** maine DMA ya interrupt rate naapa nahi; virtio ek virtual device hai.`,
    `**Nahi chalaya:** NVMe queues, MSI-X tuning, polling mode drivers. **Verify karo.**`,
    `**Galtiyan:** (1) **Interrupt ko hamesha polling se behtar maanna.** (2) **DMA me CPU ka koi kaam nahi maanna (setup aur completion interrupt).** (3) **write() return = disk par maanna.** (4) **Virtual disk ke numbers ko asli HDD jaisa maanna.**`],
  code:{demo:false, src:`# My VM (not a DMA/interrupt benchmark)
/proc/interrupts: PCI-MSIX virtio0-config / -inflate / -deflate (0,0), virtio0-stats (cpu1: 52)
/sys/block/vda/queue/scheduler: none [mq-deadline] kyber bfq    rotational: 1
write only: 20000 x 4KB = 0.0382 s = 1.9 us/write   (page cache, no fsync)`, note:NOTE},
  mistakes:[
    `**write() hote hi data disk par maanna.** Pehle page cache me jata.`,
    `**DMA ko CPU-free maanna.** Shuru aur ant interrupt me CPU lagta.`],
  quiz:[
    {q:`DMA me CPU kya karta?`, a:`**Transfer set karta aur ant ke interrupt par kaam sambhalta; beech me data seedha RAM me.**`},
    {q:`Mere 4 KB writes kitne tez the aur kyun?`, a:`**1.9 us/write: page cache me gaye, disk tak nahi.**`}],
  recap:`Doodh wala analogy, polling, interrupt, DMA, kab kaun, mera VM, page cache, seekh, seema, nahi chalaya, galtiyan.`,
  can:[`Polling, interrupt, DMA ka fark bata sakte ho.`, `Page cache ka asar samjha sakte ho.`]},

{ i:6, icon:'swap', title:'Blocking vs non-blocking vs async I/O, epoll basics',
  hook:`**Blocking**: read() par thread soya rehta jab tak data aaye. **Non-blocking**: data nahi to turant error (EAGAIN). **epoll**: ek thread kai fds ko dekhe, jo tayyar ho unhe sambhale. **Asli: non-blocking recv par khaali socket: BlockingIOError errno 11. Python epoll echo server (ek thread): 1000 clients, 3000 requests, sab serve, 0.180 s. Node server: 2000 connections, 2000 replies 0.059 s.**`,
  points:[
    `**Analogy:** blocking: chai wale ke saamne khade rahe; non-blocking: baar-baar poochhe; epoll: chai wala awaaz de jab ready.`,
    `**Blocking:** simple code; par har connection ko ek thread chahiye to thread bahut ho jate.`,
    `**Non-blocking (asli):** data nahi hone par recv ne BlockingIOError (errno 11, EAGAIN) diya, thread soya nahi.`,
    `**epoll:** kernel ko batao kaun se fds dekhne; epoll_wait wo list deta jo ready hain.`,
    `**Event loop:** ek loop: ready fds lo, har ek ka chhota kaam karo, wapas wait.`,
    `**Mera Python epoll (asli):** ek server thread, 1000 clients, 3 round = 3000 requests, served 3000, 0.180 s.`,
    `**Mera Node (asli):** 2000 connections, har par ek message: 2000 sahi replies, 0.059 s.`,
    `**Node ke threads (asli):** process me 7 threads mile (6 node + 1 DelayedTaskScheduler): JS ka code ek thread, par helper threads bhi.`,
    `**Mera bug:** Python test me threads ka print 1 aaya kyunki server thread tab tak khatam ho gaya tha; label galat tha, ise sabut na maanein.`,
    `**Async I/O:** kaam shuru karke baad me completion milti (io_uring, Windows IOCP); epoll "tayyar hai" batata, kaam khud nahi karta.`,
    `**Nahi chalaya:** io_uring, kqueue, thread-per-connection ka asli comparison, bahut zyada (10k+) connections. **Verify karo.**`,
    `**Galtiyan:** (1) **Non-blocking ko async maanna.** (2) **epoll ko multi-core tez maanna (ek loop ek core).** (3) **Event loop me bhari kaam daalna (sab ruk jata).** (4) **EAGAIN ko error samajhkar band kar dena.**`],
  code:{demo:false, src:`# My Python (ep.py) and Node (srv.js)
non-blocking recv, no data -> BlockingIOError errno 11
python epoll: clients 1000 requests 3000 served 3000 time 0.180 s
node: 2000 conns, replies 2000 in 0.059 s ; threads in node process: 7
# My bug: python thread count printed 1 because server thread had already ended.`, note:NOTE},
  mistakes:[
    `**Non-blocking aur async ko ek maanna.** Non-blocking me aap baar-baar poochhte.`,
    `**Event loop me heavy kaam karna.** Baaki sab connections ruk jaate.`],
  quiz:[
    {q:`Non-blocking read par data na ho to?`, a:`**Turant EAGAIN (errno 11); mere test me BlockingIOError.**`},
    {q:`Node me ek thread ka matlab?`, a:`**JS code ek thread par; mere process me 7 threads mile (helpers).**`}],
  recap:`Chai analogy, blocking, non-blocking, epoll, loop, mera Python, mera Node, threads, bug, async, nahi chalaya, galtiyan.`,
  can:[`Blocking, non-blocking aur epoll ka fark bata sakte ho.`, `Event loop ka idea samjha sakte ho.`]},

{ i:7, icon:'shield', title:'Journaling file systems and crash consistency',
  hook:`Ek file banane me kai chhote update (inode, bitmap, directory). Beech me bijli gayi to FS aadha-adhoora. **Journaling**: pehle kaam ka note (journal) likho, phir asli jagah par. **Asli: mere ext4 root par write ke baad fsync lagane se 4 KB write 293.8 us laga vs bina fsync 1.9 us: yani fsync ka matlab hai sach me device tak pahunchana.** Asli power-cut crash test maine nahi kiya.`,
  points:[
    `**Analogy:** dukaan ki rozmarra bahi: pehle bahi me likho, phir ledger me; bijli gayi to bahi se dobara.`,
    `**Problem:** ek operation = kai block updates; beech me crash to inconsistent FS (fsck lamba).`,
    `**Journal:** pehle intended changes log me, commit mark, phir asli jagah (checkpoint); crash ke baad log dobara chalao.`,
    `**Modes (theory):** metadata-only journal tez; data bhi journal kare to zyada surakshit par dheema.`,
    `**fsync (asli):** 500 baar 4 KB write + fsync: 293.8 us/write; bina fsync 20,000 baar: 1.9 us/write.`,
    `**Seekh:** fark ~150 guna (293.8/1.9); durable hone ka daam hota. Ye mere VM ka virtual disk hai, number alag machine par alag.`,
    `**Mera ext4 (asli):** mount options me rw, relatime, discard mile; journal ka dumpe2fs output nahi mila (command ne kuch nahi diya).`,
    `**Atomicity trick:** file replace ke liye temp file likho, fsync, phir rename (rename atomic) (theory, mera test nahi).`,
    `**Journal sab nahi bachata:** hardware cache ya jhoothe fsync se data kho sakta.`,
    `**Copy-on-write FS (ZFS, btrfs):** purani copy badle bina likhte: alag tareeka (theory).`,
    `**Nahi chalaya:** asli crash/power-cut, journal replay, fsck, data=journal mode. **Verify karo.**`,
    `**Galtiyan:** (1) **write() ke baad data safe maanna.** (2) **Journaling = koi data kabhi na khoye maanna.** (3) **Har write par fsync lagana (bahut dheema).** (4) **Rename ke bina file ko jagah par overwrite karna.**`],
  code:{demo:false, src:`// My C (fs.c): 4 KB writes on ext4
write only:  20000 writes: 0.0382 s = 1.9 us/write
write+fsync:   500 writes: 0.1469 s = 293.8 us/write
// Not run: real power-cut crash, journal replay, fsck, dumpe2fs (gave no output here).`, note:NOTE},
  mistakes:[
    `**write() ke baad data disk par maanna.** fsync tak durable nahi.`,
    `**Journal ko jaadu maanna.** Hardware cache aur jhoothe flush se data jaa sakta.`],
  quiz:[
    {q:`Journaling kyun?`, a:`**Beech me crash par FS inconsistent na ho: pehle log, phir asli update.**`},
    {q:`Mere fsync ka asar?`, a:`**293.8 us/write vs 1.9 us (~150 guna).**`}],
  recap:`Bahi analogy, problem, journal, modes, fsync, seekh, mera ext4, atomic rename, seema, CoW, nahi chalaya, galtiyan.`,
  can:[`Journaling ka idea samjha sakte ho.`, `fsync ki keemat bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
