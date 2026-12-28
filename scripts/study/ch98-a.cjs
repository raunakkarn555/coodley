// Stage 7.1 · Chapter c7-1-5 File Systems, I/O & Disk Scheduling · topics 0-3
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, ext4 root, 8 GB RAM, 2 CPU, gcc 13.3/Python 3.13/Node 22): C program jisme open() do baar, dup() aur fork() ke baad file offsets dekhe; ln aur ln -s se hard/soft link, stat se inode aur link count, original rm karke dekha; 1 GB sparse file (truncate + 1 byte likha); 50 MB file par filefrag; Python disk scheduling simulator (FCFS, SSTF, SCAN, C-SCAN, LOOK); write vs write+fsync timing; Python epoll echo server (1000 clients) aur Node server (2000 connections) ke threads; strace aur lsof/proc fd. Maine journal ka asli crash test, bitmap/free-list ka asli FS, DMA/interrupt counters, HDD ka seek, dumpe2fs (kuch nahi mila) nahi chalaye; practice ka asli judge nahi chalaya. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'clipboard', title:'File concepts — metadata, file descriptors, open file table',
  hook:`File sirf naam aur data nahi: uska **metadata** (size, owner, permissions, inode, link count) hota. Process file ko number (**file descriptor, fd**) se chalata. **Asli test: ek hi file do baar open ki to dono fd ke offset alag (a=4, b=0 jab a se 4 byte padhe); dup() wale fd ka offset a ke saath chala (4); fork ke baad child ke padhne se parent ka offset bhi badh gaya (4 se 6).**`,
  points:[
    `**Analogy:** library me kitaab (file) ek hai, par har padhne wale ke paas apna bookmark (offset) hota.`,
    `**Metadata:** inode me size, owner, permission, timestamps, link count, data ke blocks ka pata; naam inode me nahi, directory me hota.`,
    `**File descriptor:** chhota non-negative number (0 stdin, 1 stdout, 2 stderr; agla open 3 se).`,
    `**Teen table:** process ki fd table, system-wide open file table (offset + flags), aur inode table.`,
    `**Meri test (asli):** open() do baar: fds 3 aur 4. 4 byte padhe fd 3 se: offset fd3=4, fd4=0 (alag open file entries).`,
    `**dup (asli):** dup(3) = fd 5; offset 4: dono fd ek hi open file entry share karte.`,
    `**fork (asli):** child ne shared fd se 2 byte padhe, parent ka offset 4 se 6 ho gaya: offset child aur parent me shared.`,
    `**Seekh:** offset fd me nahi, open file entry me rehta; isliye dup/fork share karte, alag open() nahi.`,
    `**/proc/PID/fd (asli):** mere sleep process me 0 -> f.txt, 1 aur 2 -> out.log (redirect ki wajah se); fdinfo me pos aur flags dikhe.`,
    `**Limit (asli):** is VM me ulimit -n = 20000; har process ke fd ginti ki limit hoti.`,
    `**Nahi chalaya:** Windows handles, file locking (flock), mandatory locks. **Verify karo.**`,
    `**Galtiyan:** (1) **Samajhna ki fd aur file ek hi cheez.** (2) **Do open() ko ek offset share karne wala maanna.** (3) **fd close na karna (leak).** (4) **File ka naam inode me maanna.**`],
  code:{demo:false, src:`// My C (fd.c): two open(), dup(), fork() on f.txt
fds a=3 b=4 dup(a)=5
after read 4 on a: offset a=4 b=0 c(dup)=4
after child read 2 on shared a: offset a=6
// ls -l /proc/PID/fd -> 0 -> f.txt, 1 -> out.log, 2 -> out.log
// ulimit -n = 20000`, note:NOTE},
  mistakes:[
    `**dup aur do open() ko ek jaisa samajhna.** dup offset share karta, alag open() nahi.`,
    `**fd leak par dhyan na dena.** Long-running server me fd khatam ho sakte (limit).`],
  quiz:[
    {q:`Do alag open() par offset share hota?`, a:`**Nahi: mere test me a=4, b=0.**`},
    {q:`fork ke baad child ke padhne se parent ka offset?`, a:`**Badha (4 se 6): open file entry shared hai.**`}],
  recap:`Bookmark analogy, metadata, fd, teen table, do open, dup, fork, seekh, /proc fd, limit, nahi chalaya, galtiyan.`,
  can:[`fd aur open file table ka fark bata sakte ho.`, `dup aur fork par offset ka behaviour samjha sakte ho.`]},

{ i:1, icon:'branch', title:'Directory structures — single, tree, acyclic graph, hard vs soft links',
  hook:`Directory ek table hai: **naam -> inode number**. Single-level (sab ek jagah), tree (folders ke andar folders, aaj ka standard), acyclic graph (ek file ke kai naam: links). **Asli test: orig.txt ka hard link banaya: dono ka inode 2089879, link count 2; soft link ka alag inode 2089895, size 8 (path text "orig.txt"). Original rm karne par hard link se data mila, soft link se "No such file or directory".**`,
  points:[
    `**Analogy:** school ki register: naam likha, saamne almirah number (inode).`,
    `**Single-level:** sab files ek directory me: naam ka takraav, bada hone par bekaar.`,
    `**Tree:** root se shuru, folders andar folders; path se file milti. Aaj ka common model.`,
    `**Acyclic graph:** ek file/folder ke kai naam (links) lekin cycle nahi, warna traversal atak jaye.`,
    `**Hard link (asli):** ln orig.txt hard.txt: dono ka inode 2089879, links=2, size 5.`,
    `**Soft (symbolic) link (asli):** ln -s: naya inode 2089895, type symbolic link, size 8 = path ka text.`,
    `**Original delete (asli):** hard.txt se "data" mila; soft.txt par "No such file or directory" (dangling).`,
    `**Seekh:** inode tab tak zinda jab tak link count 0 na ho; hard link naam hai, soft link path ki parchi.`,
    `**Hard link limit:** aam taur par directories ke hard link nahi (cycle ka darr) aur doosre filesystem me nahi.`,
    `**Soft link ki khoobi:** doosre filesystem aur directories tak ja sakta, par toot sakta.`,
    `**Nahi chalaya:** cross-filesystem link ka error, link count limit, bind mounts. **Verify karo.**`,
    `**Galtiyan:** (1) **Soft link ko copy maanna.** (2) **Hard link ko alag data wali file maanna.** (3) **Dangling soft link ko file maanna.** (4) **Directory me cycle ban jaye to koi dikkat nahi maanna.**`],
  code:{demo:false, src:`# My shell run
orig.txt inode=2089879 links=2 size=5 type=regular file
hard.txt inode=2089879 links=2 size=5 type=regular file
soft.txt inode=2089895 links=1 size=8 type=symbolic link
# rm orig.txt
cat hard.txt  -> data
cat soft.txt  -> No such file or directory`, note:NOTE},
  mistakes:[
    `**Hard link ko alag copy samajhna.** Do naam, ek hi inode aur data.`,
    `**Soft link ko data ka pakka maalik maanna.** Original hatne par toot jata.`],
  quiz:[
    {q:`Original rm ke baad hard link se data milta?`, a:`**Haan (mere test me mila): link count 2 se 1.**`},
    {q:`Soft link ka size 8 kyun tha?`, a:`**Wo path text "orig.txt" ke 8 byte rakhta.**`}],
  recap:`Register analogy, single, tree, graph, hard link, soft link, delete test, seekh, limit, khoobi, nahi chalaya, galtiyan.`,
  can:[`Teen directory structures bata sakte ho.`, `Hard aur soft link ka fark dikha sakte ho.`]},

{ i:2, icon:'layers', title:'File allocation — contiguous, linked, indexed, inode structure',
  hook:`File ke blocks disk par kaise rakhein? **Contiguous** (ek ke baad ek: tez par fragmentation), **linked** (har block agle ka pata rakhe: random access dheema), **indexed** (ek index block sab pointers rakhe; Unix ka inode isi ka roop). **Asli: meri 50 MB file par filefrag: 12,800 blocks (4 KB), sirf 2 extents: 12,288 blocks ek tukde me + 512 block doosre me. 1 GB sparse file ka disk use sirf 4 KB.**`,
  points:[
    `**Analogy:** kitaab ke chapter: ek saath (contiguous), har page par agla page number (linked), ya shuru me index (indexed).`,
    `**Contiguous:** tez sequential aur random access; par badhne par jagah nahi aur external fragmentation.`,
    `**Linked:** koi external fragmentation nahi; par n-th block ke liye n hops, aur ek pointer toota to aage ka data gaya.`,
    `**Indexed:** index block me sab block numbers: random access seedha; chhoti file ke liye bhi ek index block ka kharcha.`,
    `**Inode structure:** kuch direct pointers, phir single, double, triple indirect: chhoti file tez, badi file bhi sambhal jaye.`,
    `**Hisaab (andaza, 4 KB block, 4 byte pointer):** ek indirect block 1024 pointers rakhta = 4 MB; double indirect 1024x1024 blocks = 4 GB. Ye theory hai, mera inode nahi khola.`,
    `**ext4 extents (asli):** filefrag: 12,800 blocks sirf 2 extents me: ek (start, length) jodi bahut blocks ko darshati.`,
    `**Mera 50 MB test (asli):** extent 0: 12,288 blocks (logical 0..12287), extent 1: 512 blocks. Sab kuch fragmented nahi hota.`,
    `**Sparse file (asli):** 1 GB size ki file par 500000000 offset par 1 byte likha: stat blocks512 = 8 (4 KB), du -h = 4.0K, apparent size 1.0G.`,
    `**Seekh:** file ka size aur disk par jagah alag cheezein; holes ke blocks allocate nahi hote.`,
    `**Nahi chalaya:** FAT, NTFS, inode ke asli bytes (debugfs), triple-indirect ki file. **Verify karo.**`,
    `**Galtiyan:** (1) **Linked allocation me random access tez maanna.** (2) **File size = disk use maanna (sparse).** (3) **Contiguous ko hamesha achha maanna.** (4) **ext4 ko seedha indirect-block FS maanna (wo extents use karta).**`],
  code:{demo:false, src:`# My filefrag -v big.dat (50 MB, ext4)
File size of big.dat is 52428800 (12800 blocks of 4096 bytes)
 0: logical 0..12287  physical 9277440..9289727  length 12288
 1: logical 12288..12799 physical 9275904..9276415 length 512 last,eof
big.dat: 2 extents found
# sparse: size=1073741824 blocks512=8  du=4.0K  apparent=1.0G`, note:NOTE},
  mistakes:[
    `**File size aur disk use ko barabar maanna.** Sparse file me bahut fark.`,
    `**Indexed me index block ka kharcha bhoolna.** Chhoti file ke liye bhi ek block.`],
  quiz:[
    {q:`Meri 50 MB file kitne extents me thi?`, a:`**2 extents (12,288 + 512 blocks).**`},
    {q:`Linked allocation ki sabse badi kamzori?`, a:`**Random access dheema (n hops) aur pointer toote to aage ka data gaya.**`}],
  recap:`Kitaab analogy, contiguous, linked, indexed, inode, hisaab, ext4 extents, mera test, sparse, seekh, nahi chalaya, galtiyan.`,
  can:[`Teen allocation methods compare kar sakte ho.`, `Inode ke direct aur indirect pointers samjha sakte ho.`]},

{ i:3, icon:'grid', title:'Free space management — bitmap, linked list',
  hook:`Disk par kaun se blocks khaali hain ye bhi yaad rakhna padta. **Bitmap**: har block ka ek bit (0 khaali, 1 bhara). **Linked list**: khaali blocks ek-dusre se juday. **Mera hisaab: 1 TB disk, 4 KB block = 268,435,456 blocks, bitmap = 32 MB (hisaab, FS par nahi chalaya).** Is VM ka ext4 root: 16,777,216 inodes me se 433,695 use (3%) (df -i).`,
  points:[
    `**Analogy:** hotel ke room: chart par har room ka hara/laal dabba (bitmap) ya khaali kamron ki chain (list).`,
    `**Bitmap:** n blocks ke liye n bit; ek khaali block ya lagataar khaali blocks dhundhna aasan.`,
    `**Bitmap hisaab:** 1 TB / 4 KB = 2^28 = 268,435,456 blocks = 2^28 bit = 32 MB (mera hisaab).`,
    `**Linked list:** khaali blocks ek chain me; jagah bachti par lagataar blocks dhundhna mushkil, aur list padhne me disk access.`,
    `**Grouping/counting:** variants: ek block me n khaali block ke pate, ya (start, count) jodi.`,
    `**Nahi to bhi kaam chalta:** FS ke har block par bit na ho to bhi ext4 groups me bitmaps rakhta (theory, mera nahi dekha).`,
    `**Inodes ka bhi hisaab (asli df -i):** 16,777,216 inodes, 433,695 use, 16,343,521 free, 3% use. Inode khatam to space bacha ho tab bhi nayi file nahi banti.`,
    `**Seekh:** bitmap ki jagah fixed, locality me achhi; linked list kam memory par lagataar jagah dhundhna dheema.`,
    `**Mera bitmap toy:** maine koi alag bitmap FS nahi banaya; upar sirf arithmetic aur df -i ka asli output hai.`,
    `**Fragmentation se rishta:** free-space structure se hi pata chalta kitni lagataar jagah bachi (pichhla chapter ka external fragmentation).`,
    `**Nahi chalaya:** bitmap ka asli FS, ZFS space maps, SSD TRIM. **Verify karo.**`,
    `**Galtiyan:** (1) **Bitmap ko bahut mehnga maanna (1 TB par 32 MB).** (2) **Linked list ko lagataar jagah ke liye achha maanna.** (3) **Sirf space dekhna, inodes bhool jana.** (4) **Free blocks ko zero kiye hue maanna.**`],
  code:{demo:false, src:`# My arithmetic (not a run on a real bitmap FS)
1 TB / 4 KB = 268,435,456 blocks -> 268,435,456 bits = 32 MB bitmap
# My df -i on this VM (ext4 /)
Inodes 16777216  IUsed 433695  IFree 16343521  IUse% 3%`, note:NOTE},
  mistakes:[
    `**Sirf blocks ki jagah dekhna, inodes bhool jana.** Inodes bhi khatam ho sakte.`,
    `**Linked free list me lagataar blocks aasani se milne ki ummeed.** Wo bikhri hoti.`],
  quiz:[
    {q:`1 TB disk, 4 KB block par bitmap ka size?`, a:`**32 MB (2^28 bit).**`},
    {q:`df -i kya batata?`, a:`**Inodes ki ginti: mere VM me 16,777,216 me 433,695 use.**`}],
  recap:`Hotel analogy, bitmap, hisaab, linked list, variants, df -i, seekh, toy, fragmentation, nahi chalaya, galtiyan.`,
  can:[`Bitmap aur linked list free space compare kar sakte ho.`, `Bitmap size ka hisaab laga sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
