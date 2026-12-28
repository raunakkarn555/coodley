// Stage 7.1 · Chapter c7-1-5 File Systems, I/O & Disk Scheduling · topics 8-11
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, ext4 root, 8 GB RAM, 2 CPU, gcc 13.3/Python 3.13/Node 22): Python disk scheduling simulator (head 53, queue 98,183,37,122,14,124,65,67, 0-199: SSTF 236, SCAN upar 331, C-SCAN 382); strace -f cat f.txt (openat/read/write/close dikhe) aur strace -c cat 50 MB file (402 read, 400 write calls, 128 KB chunks); lsof -p aur ls -l /proc/PID/fd ek sleep process par; ln/ln -s/stat ka hard vs soft link test; Node server 2000 connections me 7 threads. Maine strace -p attach, lsof ke network filters, inode ke asli bytes (debugfs), asli judge nahi chalaye. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'check', title:'Practice: solve disk scheduling numericals for SSTF, SCAN and C-SCAN',
  hook:`Ye practice maine Python simulator se chalayi (asli judge nahi). **Head 53, queue 98,183,37,122,14,124,65,67, cylinders 0-199: SSTF 236 (order 65,67,37,14,98,122,124,183), SCAN upar 331 (199 tak jakar 37,14), C-SCAN 382 (199 tak, 0 par jump, 14,37).** Convention: end tak jana aur C-SCAN ka return jump count kiya. Apne haath se milao.`,
  points:[
    `**Analogy:** lift ke floors par kitna chala, utna kilometer.`,
    `**Setup:** head 53, requests 98,183,37,122,14,124,65,67; disk 0 se 199.`,
    `**SSTF step:** 53 se sabse paas 65 (12), 67 (2), 37 (30), 14 (23), 98 (84), 122 (24), 124 (2), 183 (59).`,
    `**SSTF total:** 12+2+30+23+84+24+2+59 = 236 (mera simulator bhi 236).`,
    `**SCAN (upar):** 53 se 65, 67, 98, 122, 124, 183, phir 199 tak: 146; wapas 37 tak: 162; phir 14: 23. Total 331.`,
    `**C-SCAN:** 53 se 199 tak: 146; 199 se 0: 199; 0 se 14: 14; 14 se 37: 23. Total 382 (jump ke saath).`,
    `**Agar jump na ginein:** 146+14+23 = 183 (kuch kitaabein aisa karti): isliye convention likho.`,
    `**LOOK:** 183 par ruk gaye (199 nahi): 299.`,
    `**Jaanch:** har step ka abs difference jodo; total do tareeke se milao.`,
    `**Mera tareeka:** ye mere simulator ka hisaab hai; judge ya pariksha ki convention alag ho sakti.`,
    `**Nahi chalaya:** asli judge, bina-end SCAN ka alag variant, multiple head. **Verify karo.**`,
    `**Galtiyan:** (1) **SCAN me end tak na jana (ya jana, convention bina likhe).** (2) **C-SCAN ka return jump chhodna ya ginna bina bataye.** (3) **SSTF me tie sambhalna bhoolna.** (4) **Head ki disha na dekhna.**`],
  code:{demo:false, src:`# My Python (head 53, 0-199)
SSTF   order 65,67,37,14,98,122,124,183           total 236
SCAN   up to 199 then 37,14                         total 331
C-SCAN up to 199, jump to 0, then 14,37             total 382 (jump counted; 183 if not)
LOOK   up to 183 only                               total 299
# Real judge NOT run.`, note:NOTE},
  mistakes:[
    `**Convention na likhna.** Jump ginein ya nahi, jawab badal jata.`,
    `**Direction galat lena.** SCAN upar aur neeche alag jawab deta.`],
  quiz:[
    {q:`Mere queue par SSTF ka total?`, a:`**236 cylinders.**`},
    {q:`C-SCAN ka total jump ke saath aur bina?`, a:`**382 aur 183.**`}],
  recap:`Lift analogy, setup, SSTF steps, SSTF total, SCAN, C-SCAN, bina jump, LOOK, jaanch, tareeka, nahi chalaya, galtiyan.`,
  can:[`SSTF, SCAN aur C-SCAN ke totals haath se nikaal sakte ho.`, `Convention ka asar bata sakte ho.`]},

{ i:9, icon:'search', title:'Practice: use strace or lsof on a running process and list its open file descriptors',
  hook:`Ye practice maine asli chalayi (judge nahi). **ek sleep process par: ls -l /proc/PID/fd me 0 -> f.txt, 1 -> out.log, 2 -> out.log; lsof -p me wahi fds aur cwd, rtd, txt, mem (libc) rows; fdinfo me pos 0 aur flags. strace -f cat f.txt me openat(f.txt) = fd 3, read 17 bytes, write 17 bytes, close dikhe.**`,
  points:[
    `**Analogy:** X-ray: chalte process ke andar jhaank lo.`,
    `**Tareeka 1:** ls -l /proc/PID/fd: har fd kis file ko dikhata, symlink ki tarah.`,
    `**Meri chal (asli):** sleep ko stdin f.txt aur stdout/stderr out.log par chalaya: fd 0, 1, 2 wahi dikhe.`,
    `**Tareeka 2:** lsof -p PID: fd ke alawa cwd, root dir, txt (program), mem (libc, ld.so) rows bhi.`,
    `**lsof columns (asli):** FD 0r (read), 1w (write); TYPE REG; DEVICE 254,0; NODE inode number; NAME path.`,
    `**fdinfo (asli):** /proc/PID/fdinfo/0: pos 0, flags 0100000, ino 2089848 (f.txt ka inode).`,
    `**strace (asli):** strace -f cat f.txt: openat("f.txt") = 3, read(3, ...) = 17, write(1, ...) = 17, read = 0 (EOF), close(3).`,
    `**strace -c (asli):** 50 MB file par cat: 402 read aur 400 write calls: 128 KB ke tukde (50 MB/128 KB = 400).`,
    `**Seekh:** read() ka 0 lautna = file khatam; syscall ginti se pata chalta program kaise I/O kar raha.`,
    `**Seekh 2:** lsof aur /proc ek hi source se; process ke fd leak ya atke file dhundhne me kaam aate.`,
    `**Nahi chalaya:** strace -p attach par chalte server, lsof -i network, deleted-file recovery. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf fd 3 se shuru dekhkar 0,1,2 bhool jana.** (2) **strace ko production par bina soche lagana (dheema karta).** (3) **lsof ka FD 0r/1w ka matlab na padhna.** (4) **Permission ke bina dusre user ka process dekhne ki koshish.**`],
  code:{demo:false, src:`# My run (sleep 300 < f.txt > out.log)
ls -l /proc/729/fd   0 -> f.txt   1 -> out.log   2 -> out.log
lsof -p 729          cwd DIR ... | txt REG sleep | mem libc.so.6 | 0r REG f.txt | 1w REG out.log
strace -f cat f.txt: openat(f.txt)=3  read(3)=17  write(1)=17  read(3)=0  close(3)
strace -c cat big.dat (50 MB): 402 read, 400 write calls`, note:NOTE},
  mistakes:[
    `**Production process par bhari strace lagana.** Wo use kaafi dheema kar sakta.`,
    `**Sirf fds ginna, unka matlab na dekhna.** FD column 0r/1w padho.`],
  quiz:[
    {q:`Process ke open fds kahan dikhte?`, a:`**ls -l /proc/PID/fd ya lsof -p PID.**`},
    {q:`50 MB file par cat ne kitne read calls kiye?`, a:`**402 (128 KB chunks + EOF).**`}],
  recap:`X-ray analogy, /proc fd, meri chal, lsof, columns, fdinfo, strace, strace -c, seekh, nahi chalaya, galtiyan.`,
  can:[`Chalte process ke fds dekh sakte ho.`, `strace ka output padh sakte ho.`]},

{ i:10, icon:'help', title:'Interview: Hard link vs soft link? What is an inode?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Inode = file ka metadata record (size, owner, permissions, timestamps, link count, data blocks ke pate); naam inode me nahi, directory me. Hard link = ek hi inode ka doosra naam. Soft link = alag file jisme path likha. Mera test: hard link ka inode same (2089879, links=2); soft ka alag (2089895, size 8). Original hatne par hard se data mila, soft toot gaya.**`,
  points:[
    `**Analogy:** ek ghar (inode) ke do darwaze-naam (hard links) vs ghar ka pata likhi parchi (soft link).`,
    `**Mera tareeka, naapi hui cheez nahi:** ye jawab ka dhancha hai; numbers meri VM ke.`,
    `**Inode kya hai:** metadata record: size, owner, permissions, timestamps, link count, data block pointers.`,
    `**Naam kahan:** directory me naam -> inode number; isliye ek inode ke kai naam ho sakte.`,
    `**Hard link:** same inode ka naya naam; link count badhta; data ek hi.`,
    `**Soft link:** alag inode, type symlink, data = path text; resolve karte waqt path follow.`,
    `**Mera test (asli):** hard.txt aur orig.txt dono inode 2089879, links=2; soft.txt inode 2089895, size 8.`,
    `**Delete ke baad (asli):** orig.txt rm: hard.txt se data mila; soft.txt dangling (No such file).`,
    `**Limits:** hard link doosre filesystem aur aam taur par directories ke nahi; soft link dono ja sakta.`,
    `**Follow-up:** link count 0 aur koi open fd nahi hone par hi inode ke blocks khali hote.`,
    `**Nahi chalaya:** inode ke raw bytes, cross-filesystem link error, rm ke baad open file ka behaviour. **Verify karo.**`,
    `**Galtiyan:** (1) **Hard link ko copy bolna.** (2) **Soft link ke toot jane ka zikr na karna.** (3) **Naam ko inode ka hissa bolna.** (4) **Directory hard link ko aam bolna.**`],
  code:{demo:false, src:`# Interview answer skeleton (mera tareeka)
inode = metadata + block pointers (no name)    directory = name -> inode number
hard link = same inode, link count +1           soft link = new inode, stores a path
# My test: hard inode same 2089879 (links=2); soft inode 2089895 (size 8); rm orig -> hard works, soft dangles`, note:NOTE},
  mistakes:[
    `**Hard link ko alag copy bolna.** Wo ek hi inode ka naam hai.`,
    `**Soft link ka dangling hona na batana.** Interviewer yahi poochhta.`],
  quiz:[
    {q:`Inode me file ka naam hota?`, a:`**Nahi: naam directory me, inode me metadata.**`},
    {q:`Original delete par kaun bachta?`, a:`**Hard link (mere test me data mila); soft link dangling.**`}],
  recap:`Ghar analogy, mera tareeka, inode, naam, hard, soft, mera test, delete, limits, follow-up, nahi chalaya, galtiyan.`,
  can:[`Hard aur soft link ka fark bata sakte ho.`, `Inode kya rakhta samjha sakte ho.`]},

{ i:11, icon:'help', title:'Interview: How does Node.js handle thousands of connections with one thread?',
  hook:`Ye mera tareeka hai, naapi hui cheez nahi. **Jawab: Node ka JS code ek thread par chalta; I/O ke liye kernel ka epoll (libuv ke zariye) use hota: ek loop ready sockets ko sambhalta, blocking nahi. Mera test: Node server par 2000 connections, har ek ko sahi reply (0.059 s); process me 7 threads mile, yani "ek thread" sirf JS ka hissa hai.**`,
  points:[
    `**Analogy:** ek waiter jo order leta, kitchen ko deta, aur jis table ka khana tayyar ho wahi serve karta; kisi ek table par khada nahi rehta.`,
    `**Mera tareeka, naapi hui cheez nahi:** ye jawab ka dhancha hai.`,
    `**Core idea:** non-blocking I/O + event loop: ek thread bahut connections ke events sambhalta.`,
    `**Kaun madad karta:** libuv; Linux par epoll se pata chalta kaun se sockets ready.`,
    `**Mera Node test (asli):** 2000 connections, 2000 replies, 0.059 s.`,
    `**Threads (asli):** process me 7 threads (6 node + DelayedTaskScheduler): V8 aur libuv ke helpers; JS code ek hi thread par.`,
    `**Mera Python epoll (asli):** ek thread, 1000 clients, 3000 requests 0.180 s: wahi idea dusre language me.`,
    `**Kab dikkat:** heavy CPU kaam loop ko rok deta; sab connections dheeme. Uska hal: worker threads ya alag process.`,
    `**Files ka I/O:** epoll files par waisa kaam nahi karta; libuv us ke liye thread pool use karta (theory, mera test nahi).`,
    `**Follow-up:** multi-core use ke liye cluster/worker threads; ek loop ek core tak.`,
    `**Nahi chalaya:** 10k+ connections, CPU-heavy handler ka asar, thread pool ka size badalna. **Verify karo.**`,
    `**Galtiyan:** (1) **"Node me sirf ek thread" bolna (process me kai).** (2) **Event loop me heavy kaam daalna.** (3) **Non-blocking aur multi-core ko ek bolna.** (4) **epoll ka naam bhoolna.**`],
  code:{demo:false, src:`// Interview skeleton (mera tareeka)
one JS thread + libuv event loop (epoll on Linux) ; ready sockets handled in small callbacks
// My test: node server 2000 connections -> 2000 replies in 0.059 s ; threads in process: 7
// Not run: 10k+ connections, CPU-heavy handler, thread pool size.`, note:NOTE},
  mistakes:[
    `**Bolna ki Node process me sirf ek thread.** JS ek thread par, process me kai.`,
    `**CPU-heavy kaam event loop par rakhna.** Sab connections ruk jaate.`],
  quiz:[
    {q:`Ek thread hazaaron connections kaise?`, a:`**Non-blocking I/O + event loop (epoll): sirf ready sockets par kaam.**`},
    {q:`Mere Node process me kitne threads mile?`, a:`**7 (JS ek thread, baaki helpers).**`}],
  recap:`Waiter analogy, mera tareeka, core idea, libuv, mera Node, threads, Python epoll, dikkat, files, follow-up, nahi chalaya, galtiyan.`,
  can:[`Event loop aur epoll ka idea samjha sakte ho.`, `Ek thread ki seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
