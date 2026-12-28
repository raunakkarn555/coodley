// Stage 7.4 · Chapter c7-4-1 Linux Basics & Filesystem · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04.5 LTS VM, kernel 6.18.44, GNU coreutils/findutils/bash 5.2, apna sshd 127.0.0.1:2222, throwaway users lxa/lxb/deploy jo baad me hata diye): /etc/os-release, FHS ke sizes, /proc /dev ke namune, find/ls/tree, cp -a vs cp, mv same vs cross filesystem inode, rm ke jaal, tail -f vs -F, deleted-but-open file se df, chmod/umask table, directory x bit, sticky/setgid/setuid (apna C program), root bypass, /etc/passwd /etc/shadow /etc/group, sudoers.d + visudo -c, su vs su -, nologin/lock, apt/dpkg ka real install-remove, PATH hijack, login vs non-login rc files, ssh key login with sshd, find -size/-mtime ke edge cases, hard vs symbolic link. Mere bug/mixed: umask test me pehle rm -f directory par chala (galat), phir dubara; sticky aur setgid test pehle galat bane (rm wrapper nahi chala aur lxa group me tha hi nahi), dubara kiye; touch -d 6 days 23 hours ago ka matlab maine galat likha (GNU date me ago sirf pichhle item par lagta hai, future ban gayi); exactly 7 din wali file par -mtime -7 kabhi 1 kabhi 0 aaya (boundary par race), isliye margin rakho; chmod X demo meri order ki galti se kuch na dikha paya; pehli ssh key login fail hui kyunki adduser --disabled-password wala account shadow me ! tha aur mere sshd me UsePAM no tha (usermod -p * se chala; asli Ubuntu me UsePAM yes hota hai, wahan alag ho sakta hai, verify karo); /dev/shm yahan nosuid nahi tha isliye setuid wahan bhi chala; new-group wala test galat bana (setpriv clear-groups se), isliye us par claim nahi. Mera VM systemd nahi chalata (PID 1 process_api), isliye service pages is chapter me nahi. yum, dnf, snap, rpm, locate, setfacl, Amazon Linux, Alpine, WSL, fresh cloud VM maine nahi chalaye (docker binary hai par daemon nahi chalta); wo theory hai, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cpu', title:'Linux vs Unix vs distributions (Ubuntu, Debian, Amazon Linux)',
  hook:`Linux asal me sirf **kernel** hai; Ubuntu, Debian, Amazon Linux us kernel ke upar bani poori "distribution" hain (kernel + tools + package manager). **Mere VM par: Ubuntu 24.04.5 LTS, kernel 6.18.44, glibc 2.39, 1087 dpkg packages, sirf apt/dpkg; yum, dnf, rpm, apk, snap yahan hain hi nahi.**`,
  points:[
    `**Analogy:** kernel = gaadi ka engine. Distribution = poori gaadi (engine + seat + dashboard + service-centre). Maruti, Tata, Mahindra engine alag-alag nahi, par gaadi alag.`,
    `**Unix** purana operating system (AT&T, 1970s) aur uski design-soch: sab kuch file, chhote tools, pipes. **Linux** (1991, Linus Torvalds) Unix jaisa kernel, naya code; Unix ka asli code nahi. Isliye "Unix-like".`,
    `**Distribution** = Linux kernel + GNU tools (ls, cp, bash) + package manager + defaults. Aksar log kehte hain "Linux" jab matlab hota hai "ek distro".`,
    `**Mera VM (asli):** cat /etc/os-release se Ubuntu 24.04.5 LTS (Noble Numbat); uname -srm se Linux 6.18.44 x86_64; dpkg -l me 1087 installed packages.`,
    `**Debian family:** Debian, Ubuntu, Mint. Package format .deb, tools dpkg aur apt. **Red Hat family:** RHEL, Rocky, AlmaLinux, Fedora, Amazon Linux. Format .rpm, tools yum/dnf. (Amazon Linux aur RHEL family: theory, maine nahi chalaya, verify karo.)`,
    `**Ubuntu vs Debian:** Ubuntu Debian par bana, 6-mahine release, LTS har 2 saal (5 saal support). Debian zyada conservative. Dono me apt same. (Support-saal ki baat verify karo, badal sakti hai.)`,
    `**Amazon Linux:** AWS ki apni distro, AWS par tuned; EC2 par default option. Default user aksar ec2-user, package manager dnf/yum. (Theory.)`,
    `**Alpine:** bahut chhoti (musl libc, apk), Docker images me popular. Mera VM glibc use karta hai (2.39); musl vs glibc ka farq kabhi binary chalne me dikhta hai. (Alpine maine nahi chalayi.)`,
    `**Kaun si lein:** seekhne aur server ke liye Ubuntu LTS ya Debian; AWS par Amazon Linux ya Ubuntu; container ke liye Alpine ya Debian-slim. Naukri me Ubuntu aur Amazon Linux zyada milte hain (andaza, naapa nahi).`,
    `**Mera VM ka ek ajeeb tathya (asli):** yahan PID 1 systemd nahi, process_api hai, kyunki ye sandbox VM hai. Asli server par PID 1 aam taur par systemd hota hai.`,
    `**Seema:** maine sirf Ubuntu chalaya. docker command yahan hai par daemon nahi chalta, isliye doosri distro ka userland test nahi hua. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Ubuntu 24.04.5 VM
PRETTY_NAME="Ubuntu 24.04.5 LTS"   VERSION_CODENAME=noble
Linux 6.18.44-fc x86_64   glibc 2.39
dpkg -l | grep -c '^ii'  -> 1087
apt=yes dpkg=yes yum=no dnf=no rpm=no apk=no snap=no
PID 1 = process_api (not systemd): sandbox VM, not a normal server
docker CLI present, daemon NOT running -> other distros not tested`, note:NOTE},
  mistakes:[
    `**"Linux ek OS hai, sab Linux same hain" maan lena.** Kernel same, par package manager, defaults, libc alag; ek distro ke commands doosri me chalte nahi (apt vs dnf).`,
    `**Tutorial ka distro dekhe bina copy-paste.** Ubuntu ka apt-get Amazon Linux par nahi chalega; pehle cat /etc/os-release.`],
  quiz:[
    {q:`Linux asal me kya hai aur Ubuntu kya?`, a:`**Linux = kernel; Ubuntu = kernel + tools + package manager ki poori distribution.**`},
    {q:`Debian family aur Red Hat family ke package tools?`, a:`**Debian: dpkg/apt (.deb). Red Hat: rpm/dnf/yum (.rpm).**`}],
  recap:`Engine vs gaadi analogy, Unix vs Linux, distribution, Debian vs Red Hat family, Ubuntu, Amazon Linux, Alpine, mera VM ke facts aur seema. Pehle os-release dekho.`,
  can:[`Kernel aur distribution ka farq samjha sakte hain.`,`Distro pehchan kar sahi package manager chun sakte hain.`] },
{ i:1, icon:'layers', title:'Filesystem hierarchy — /, /etc, /var, /usr, /home, /tmp, /proc',
  hook:`Linux me ek hi ulta ped hai: sab / se shuru. Har directory ka kaam tay hai (FHS). **Mere VM par: /bin, /sbin, /lib ab symlink hain /usr ke andar (usr-merge); /proc, /sys, /dev disk par jagah nahi lete (0 MB); /proc/cpuinfo ki size 0 hai par padhne par asli CPU info deti hai; /dev/null ne 100,000,000 bytes bina rok-tok nigal liye.**`,
  points:[
    `**Analogy:** shehar ka naksha: har mohalle ka kaam tay: /etc = daftar ke niyam-kagaz, /home = log ke ghar, /var = badalta saman (godown/dak), /usr = installed software ka bada godown, /tmp = kachra-peti.`,
    `**/ (root):** sab kuch yahin se. Ye /root (root user ka ghar) se alag hai, naam milte hain par kaam nahi.`,
    `**/etc:** configuration files (passwd, group, hosts, fstab, ssh/). Mere VM par /etc sirf 8 MB. Text files, to edit aur git me rakhna aasan.`,
    `**/var:** badalne wala data: logs (/var/log), cache, databases (/var/lib), mail, spool. Mere VM par ye 13,805 MB, kyunki yahin meri purani labs/packages/db ka data hai (is VM ka andaza, har server par alag).`,
    `**/usr:** installed programs, libraries, docs. Mere VM par 7,946 MB. /usr/bin me ls jaise commands; /usr/local aapke khud ke installs ke liye.`,
    `**usr-merge (asli):** readlink se: /bin -> usr/bin, /sbin -> usr/sbin, /lib -> usr/lib; readlink -f /bin/ls = /usr/bin/ls. Purani kitabon me /bin aur /usr/bin alag likha hota hai; Ubuntu 24.04 par ek hi jagah.`,
    `**/home aur /root:** user ke apne files; /home/<user>. Mere VM par /home 1,181 MB, /root 1,244 MB (harness ka data).`,
    `**/tmp aur /var/tmp:** temporary. /tmp aksar reboot par saaf; /var/tmp reboot ke baad bhi rah sakta hai. /tmp ke permissions drwxrwxrwt (sticky, aage dekhenge).`,
    `**/proc (asli):** asli file nahi, kernel ki jaankari file jaisi dikhti hai. /proc/meminfo me MemTotal 8216348 kB; /proc/loadavg; /proc/uptime; /proc/self sada aapki apni process ka folder; mere VM par /proc me 72 process-number folders. stat se /proc/cpuinfo size=0.`,
    `**/dev aur /sys (asli):** /dev me device files: /dev/null (kuch bhi nigal le; 100,000,000 bytes likhe, koi jagah nahi gayi), /dev/zero (sirf zeros), /dev/urandom (random bytes), /dev/vda (disk, mere VM me block device 254,0). /sys hardware ka kernel-view.`,
    `**Dusre:** /opt (bade third-party software, mere VM par 3,543 MB), /boot (kernel, bootloader), /run (chalte-waqt ka state), /mnt aur /media (mount points). **Seema:** mera VM sandbox hai, kuch size is VM ke hain. **Verify karo.**`
  ],
  code:{demo:false, src:`# My Ubuntu 24.04 VM
/bin -> usr/bin   /sbin -> usr/sbin   /lib -> usr/lib   (usr-merge)
du -sx: /usr 7946 MB | /etc 8 MB | /var 13805 MB | /home 1181 MB | /proc,/sys,/dev 0 MB
stat /proc/cpuinfo size=0 but file has CPU info; ls /proc | grep -c '^[0-9]' -> 72
head -c 100000000 /dev/zero | wc -c -> 100000000 ; /dev/null swallowed 100,000,000 bytes
/dev/vda brw------- 254,0 ; /dev/urandom crw-rw-rw- 1,9`, note:NOTE},
  mistakes:[
    `**/ aur /root ko ek samajhna.** / sabse upar ki directory hai; /root sirf root user ka home hai.`,
    `**/proc ya /dev me files ko "normal file" samajh kar copy/backup karna.** Wo kernel ki live jaankari hai, disk ka data nahi.`],
  quiz:[
    {q:`Config files kahan, aur badalta data (logs) kahan?`, a:`**Config: /etc. Logs aur badalta data: /var (/var/log).**`},
    {q:`usr-merge ka matlab?`, a:`**/bin, /sbin, /lib asal me /usr ke andar ke symlink hain.**`}],
  recap:`Shehar ke naksha ki analogy, /, /etc, /var, /usr, /home, /tmp, /proc, /dev, usr-merge, mere VM ke sizes aur seema.`,
  can:[`Bata sakte hain ki config, logs, programs kaunsi directory me milte hain.`,`/proc aur /dev ko normal files se alag pehchan sakte hain.`] },
{ i:2, icon:'search', title:'Navigation — pwd, ls, cd, tree, find, locate',
  hook:`Terminal me rasta batane wale 6 command: pwd (kahan hoon), ls (kya hai), cd (jao), tree (ped), find (dhundo), locate (tez index se dhundo). **Mere test: tree yahan nahi tha, apt se install kiya; locate nahi hai (maine nahi chalaya); find /usr me ls dhundna 0.184 s; xargs ka seedha pipe "my docs" jaise space wale naam par 3 errors deta hai, find -print0 | xargs -0 theek.**`,
  points:[
    `**Analogy:** pwd = "main kis gali me hoon?", ls = "gali ke ghar", cd = chalna, find = police se poochh kar poore shehar me khojna, locate = pehle se bani directory (index) dekhna.`,
    `**pwd, cd:** cd /path, cd .. (upar), cd ~ (home), cd - (pichhli jagah). Mere test: cd - ne pichhli directory par wapas laya aur path print kiya.`,
    `**Logical vs physical (asli):** symlink ke andar jaane par pwd lnk dikhata hai, pwd -P asli folder (my docs) dikhata hai.`,
    `**ls ke flags:** ls -l (lambi list), -a (chhupi files bhi, jaise .env, .hidden), -A (sirf . .. chhod kar), -h (human sizes), -t (naya pehle), -R (andar tak). Dot se shuru hone wali files "hidden" hain; sirf naam ki baat, security nahi.`,
    `**Glob (asli):** *.txt shell expand karta hai, ls nahi. Mere test me echo *.txt ne sirf a.txt aur old.txt diye, chhupi files nahi. Mere bash 5.2 me echo .* ne . aur .. nahi diye (naye bash ka behaviour, verify karo).`,
    `**tree (asli):** yahan nahi mili; apt-get install tree se aayi. tree -a -L 2 ne ped dikhaya (5 directories, 6 files); space wale naam me backslash dikha (my\\ docs).`,
    `**find ki ladi (asli):** find . -name '*.txt'; find . -type d; find . -size +1M (3 MB file mili); find . -mtime +7 -type f (10 din purani old.txt). find sab kuch live dhundta hai, isliye sahi par bade tree par dheema.`,
    `**Spaces ka jaal (asli):** find . -name '*.txt' | xargs ls ne my, docs/b, file.txt alag ginkar 3 errors diye. find ... -print0 | xargs -0 ls se sahi. Ya find ... -exec cmd {} +.`,
    `**-printf (asli):** find . -type f -printf '%s %TY-%Tm-%Td %p\\n' | sort -n se size, tarikh, path ki list. -exec wc -c {} + ne c.log ki size di.`,
    `**locate (theory + seema):** ek database (updatedb) me naam rakhta hai, isliye turant jawab, par naya file tab tak nahi dikhta jab tak updatedb na chale. Mere VM par locate hai hi nahi, maine nahi chalaya; verify karo.`,
    `**Mera timing (asli):** find /usr -name ls 0.184 s, ek bar. Garam cache ka andaza; thanda disk par zyada.`
  ],
  code:{demo:false, src:`# My run (GNU findutils, bash 5.2)
find . -name '*.txt' | xargs ls        -> 3 errors: cannot access './my', 'docs/b', 'file.txt'
find . -name '*.txt' -print0 | xargs -0 ls -> a.txt, my docs/b file.txt, old.txt
find . -type f -printf '%s %TY-%Tm-%Td %p\\n' | sort -n   -> 0 old.txt ... 3000000 big.bin
pwd (inside symlink) -> .../lnk ; pwd -P -> .../my docs
apt-get install tree -> tree -a -L 2 works ; locate NOT installed (not run)
time find /usr -name ls -> 0.184 s`, note:NOTE},
  mistakes:[
    `**find ko xargs se bina -print0 jodna.** Space wale naam toot jaate hain; galat file par rm tak chal sakta hai.`,
    `**ls ke hidden files ko "chhupa hua / surakshit" samajhna.** Sirf naam dot se shuru hai; ls -a se dikhta hai.`],
  quiz:[
    {q:`Space wale file names ke saath find aur xargs kaise jodein?`, a:`**find ... -print0 | xargs -0 ..., ya find ... -exec cmd {} +.**`},
    {q:`pwd aur pwd -P me kab farq aata hai?`, a:`**Symlink ke andar hone par: pwd symlink wala path, pwd -P asli path.**`}],
  recap:`pwd, ls flags, cd -, glob, tree (apt se), find ke filters, -print0, -printf, locate ka tareeka aur seema, mere timing aur errors.`,
  can:[`find se naam, type, size, mtime se files dhundh sakte hain.`,`Space wale naamon ko safely handle kar sakte hain.`] },
{ i:3, icon:'copy', title:'File operations — cp, mv, rm, mkdir, touch, ln, cat, less, head, tail',
  hook:`Roz ke 10 command. Yahan chhoti galti badi hoti hai kyunki rm ka koi recycle bin nahi. **Mere test: cp ne mtime naya kar di (2020 se aaj), cp -a ne 2020-01-01 bachaya; mv same filesystem par inode 2090516 wahi, par /tmp se /dev/shm par inode badal gaya (2090518 se 3691); tail -f ne log rotation ke baad naya file chhoda, tail -F ne pakda; 200 MB ki file rm hone par bhi jagah tab tak nahi lauti jab tak open fd band nahi hua.**`,
  points:[
    `**Analogy:** cp = photocopy, mv = almari badalna, rm = kachre me phenkna (wapsi nahi), mkdir = nayi almari, touch = file par taarikh ki mohar, cat/less/head/tail = padhna.`,
    `**cp vs cp -a (asli):** f ko 2020-01-01 par touch karke: cp f f1 se f1 ka mtime aaj ka (2026-12-04 12:06), cp -a f f2 se 2020-01-01 aur permissions 640 bache. Backup ke liye -a (archive).`,
    `**Symlink copy (asli):** meri GNU cp -r sl sl_r aur cp -a sl sl_a dono me symlink hi copy hui (sl -> f). Dusre cp/flags me alag ho sakta hai, verify karo.`,
    `**mv (asli):** same filesystem par sirf naam badalta hai, inode 2090516 dono baar wahi (tez). Alag filesystem (/tmp ext4 se /dev/shm) par copy + delete: inode 2090518 se 3691, dev 65024 se 27. Bade folder par isliye dheema.`,
    `**rm ke jaal (asli):** rm kuch bhi wapas nahi lata. File ka naam -rf ho to rm -rf use flag samajhta hai; rm -- -rf ya rm ./-rf se hata. Mere test me rm -rf bina argument ke chupchap kuch nahi kiya.`,
    `**rmdir vs rm -r (asli):** rmdir khali directory hi hatata: bhari par "Directory not empty". rmdir -p a/b/c upar tak khali directories hata deta. mkdir -p a/b/c ek saath banata.`,
    `**touch:** nayi khali file ya mtime badalna. touch -d '2021-05-05 10:00' t ne mtime 2021-05-05 10:00 kar diya; bina -d ke aaj ka samay.`,
    `**cat, head, tail (asli):** seq 1 20 par head -n 3 = 1 2 3, tail -n 2 = 19 20, head -c 5 pehle 5 bytes. cat -A tab ko ^I aur Windows line-end ko ^M$ dikhata hai: chhupe characters pakadne ka tareeka.`,
    `**tail -f vs -F (asli):** log chalu, fir mv r.log r.log.1 aur naya r.log. tail -f ne sirf "before" diya (purani file pakde rakhi); tail -F ne "before after" dono diye aur chetavni di. Log rotation par -F.`,
    `**less:** bade file ko page-page padho (q se bahar, /word se khoj). less -FRX chhoti file par seedha print karke nikal jaata hai (mere pipe test me x y).`,
    `**Deleted par khuli file (asli):** 200 MB ki file open fd ke saath rm ki: df ka used 29,918 MB ka 29,918 MB hi raha; fd band karne par 29,718 MB (200 MB wapas). Disk bhar jaye aur rm ke baad bhi jagah na mile to lsof se dekho. (Mera /proc/PID/fd check galat pid se hua, wo nahi dikha.) **Seema:** ln aur hard/soft ka poora test interview page me. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (GNU coreutils)
f mtime 2020-01-01: cp f f1 -> 2026-12-04 12:06 | cp -a f f2 -> 2020-01-01, mode 640 kept
mv same fs: inode 2090516 -> 2090516 | to /dev/shm: inode 2090518 dev 65024 -> inode 3691 dev 27
rm -- -rf removes a file literally named -rf
tail -n0 -f r.log (after mv+recreate): got 'before' | tail -F: got 'before after'
200 MB file, fd open, rm: df used 29918 MB -> 29918 MB ; after fd closed: 29718 MB`, note:NOTE},
  mistakes:[
    `**rm -rf par bina soche variable ya glob (rm -rf $DIR/*).** Khali variable ho to / ke paas ka path bhi ban sakta hai. Pehle ls se dekho.`,
    `**Log rotate hone wali file par tail -f.** Naya file chhoot jaata hai; tail -F use karo.`],
  quiz:[
    {q:`mv alag filesystem par dheema kyun?`, a:`**Wo copy + delete hota hai (mere test me inode badal gaya).**`},
    {q:`rm ke baad bhi disk space kab nahi lautta?`, a:`**Jab koi process file khuli rakhe (open fd); fd band hone par lautta hai.**`}],
  recap:`cp vs cp -a, mv same vs cross-fs, rm ke jaal, rmdir, touch, head/tail/cat, tail -F, less, deleted-but-open file.`,
  can:[`cp -a aur mv ka sahi use kar sakte hain.`,`rm ke jaal aur log-tail ke fark samjha sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
