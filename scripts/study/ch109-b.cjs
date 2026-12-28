// Stage 7.4 · Chapter c7-4-1 Linux Basics & Filesystem · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04.5 LTS VM, kernel 6.18.44, GNU coreutils/findutils/bash 5.2, apna sshd 127.0.0.1:2222, throwaway users lxa/lxb/deploy jo baad me hata diye): /etc/os-release, FHS ke sizes, /proc /dev ke namune, find/ls/tree, cp -a vs cp, mv same vs cross filesystem inode, rm ke jaal, tail -f vs -F, deleted-but-open file se df, chmod/umask table, directory x bit, sticky/setgid/setuid (apna C program), root bypass, /etc/passwd /etc/shadow /etc/group, sudoers.d + visudo -c, su vs su -, nologin/lock, apt/dpkg ka real install-remove, PATH hijack, login vs non-login rc files, ssh key login with sshd, find -size/-mtime ke edge cases, hard vs symbolic link. Mere bug/mixed: umask test me pehle rm -f directory par chala (galat), phir dubara; sticky aur setgid test pehle galat bane (rm wrapper nahi chala aur lxa group me tha hi nahi), dubara kiye; touch -d 6 days 23 hours ago ka matlab maine galat likha (GNU date me ago sirf pichhle item par lagta hai, future ban gayi); exactly 7 din wali file par -mtime -7 kabhi 1 kabhi 0 aaya (boundary par race), isliye margin rakho; chmod X demo meri order ki galti se kuch na dikha paya; pehli ssh key login fail hui kyunki adduser --disabled-password wala account shadow me ! tha aur mere sshd me UsePAM no tha (usermod -p * se chala; asli Ubuntu me UsePAM yes hota hai, wahan alag ho sakta hai, verify karo); /dev/shm yahan nosuid nahi tha isliye setuid wahan bhi chala; new-group wala test galat bana (setpriv clear-groups se), isliye us par claim nahi. Mera VM systemd nahi chalata (PID 1 process_api), isliye service pages is chapter me nahi. yum, dnf, snap, rpm, locate, setfacl, Amazon Linux, Alpine, WSL, fresh cloud VM maine nahi chalaye (docker binary hai par daemon nahi chalta); wo theory hai, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'lock', title:'Permissions — rwx, chmod, chown, umask, setuid',
  hook:`Har file/directory ke 3 group (owner, group, other) aur 3 bit (r=4, w=2, x=1) hote hain. **Mere test: umask 022 se file 644 dir 755, umask 077 se 600/700, umask 002 se 664/775; directory par sirf x ho to naam pata hone par file padh sakte hain par ls nahi chalta; mera setuid-root C program lxa se chalne par ruid=30034 par euid=0 dikhaya; root ne mode 000 file bhi padh li.**`,
  points:[
    `**Analogy:** ghar ke 3 taale: malik, parivaar (group), bahar wale. Har taale par 3 chaabi: dekho (r), badlo (w), chalao/andar jao (x).`,
    `**Octal (asli, chmod):** 644 = rw-r--r--, 755 = rwxr-xr-x, 600 = rw-------. Symbolic: u+x se 100, o=rw se 006. Maine 000 se shuru karke har mode lagaya aur stat -c se dekha.`,
    `**Special bits (asli):** 4755 = rwsr-xr-x (setuid), 2755 = rwxr-sr-x (setgid), 1777 = rwxrwxrwt (sticky).`,
    `**Directory par matlab alag:** r = naam dekho (ls), w = andar file banao/hatao, x = andar ghuso/naam se pahuncho. Mere test me d ko 744 karne par ls d chala par cat d/s Permission denied; 711 par ls Permission denied par cat d/s (naam pata) chala.`,
    `**Raste ke har folder par x chahiye (asli):** mere /tmp/lxp/tr ko 700 karne par lxa ka cat /tmp/lxp/tr/inner/f Permission denied; 711 par chala. (Pehle relative path se test kiya to ye saza chhup gayi thi, kyunki cwd se chalne par upar ke folder nahi jaanche jaate.)`,
    `**umask (asli):** naye file ka mode = 666 minus umask, directory ka 777 minus umask. 022 par 644/755; 077 par 600/700; 002 par 664/775. (Meri pehli umask test me rm -f directory par chala, error aaya, dubara sahi kiya.)`,
    `**Owner/group par fark (asli):** mode 460 file, owner lxa (4=r--) pad sakta par likh nahi sakta; lxb group (6=rw-) likh paya. Linux sabse pehle match hone wali class dekhta hai: owner ho to group ki permission nahi lagti.`,
    `**root sab bypass karta (asli):** mode 000 par bhi root ne cat kiya. Isliye root se kaam seema me karo.`,
    `**Sticky bit (asli):** 1777 directory me lxb ne lxa ki file rm ki to "Operation not permitted"; 777 (bina sticky) par hata di. /tmp me drwxrwxrwt isi liye.`,
    `**setgid directory (asli):** 2775 root:lxb folder me lxa (jo lxb group me bhi tha) ne file banayi to file ka group lxb aaya; bina setgid (775) wale me group lxa. Team-shared folder ke liye kaam ki cheez.`,
    `**setuid (asli):** mera chhota C program getuid/geteuid print karta hai. Normal: ruid=euid=30034. chown root + chmod 4755 ke baad lxa se chalaya: ruid=30034 euid=0. Isi tarah passwd root ban kar /etc/shadow badal paata hai. Mere VM ke setuid binaries: fusermount3, sudo, chfn, chsh, gpasswd, mount, newgrp, passwd. Shebang script par setuid ignore hua (euid=ruid=30034). Mere VM me /dev/shm nosuid nahi tha isliye wahan bhi chala; asli server par nosuid ho sakta hai. Lab ke alawa setuid binary na banao: verify karo.`
  ],
  code:{demo:false, src:`# My run (Ubuntu 24.04, throwaway users lxa lxb)
umask 022 -> file 644 dir 755 | umask 077 -> 600 / 700 | umask 002 -> 664 / 775
chmod 4755 -> -rwsr-xr-x | 2755 -> -rwxr-sr-x | 1777 -> -rwxrwxrwt
dir 744: ls ok, cat d/s denied | dir 711: ls denied, cat d/s works
who.c (prints getuid, geteuid): plain -> ruid=30034 euid=30034 ; setuid root -> ruid=30034 euid=0
sticky 1777: rm other's file -> Operation not permitted ; 777: deleted
2775 root:lxb dir -> new file group lxb ; 775 dir -> group lxa
chattr +i file: even root rm -> Operation not permitted`, note:NOTE},
  mistakes:[
    `**chmod 777 se "sab theek" kar dena.** Har koi likh sakta hai; sahi group ya owner badlo.`,
    `**chmod -R 755 se saari files ko executable bana dena.** Files ko 644, directories ko 755 chahiye (chmod -R u=rwX,go=rX).`],
  quiz:[
    {q:`umask 022 par naye file aur directory ka mode?`, a:`**File 644, directory 755 (mere test me).**`},
    {q:`setuid root program lxa chalaye to euid kya aur kyun?`, a:`**euid=0 (root), kyunki file ke owner ki pehchan se chalta hai; ruid lxa hi rahta hai.**`}],
  recap:`Teen class x teen bit, octal/symbolic, directory ka x, raste par x, umask, root bypass, sticky, setgid, setuid ke asli tests.`,
  can:[`Kisi file ka mode padhkar bata sakte hain kaun kya kar sakta hai.`,`umask se naye file ka mode nikaal sakte hain.`] },
{ i:5, icon:'users', title:'Users and groups — sudo, su, /etc/passwd, /etc/group',
  hook:`Linux me har process kisi user (UID) aur group (GID) ke naam par chalti hai. **Mere VM par /etc/passwd 644 hai par password hash /etc/shadow me (640, root ke liye); ek sudoers.d file me galat syntax visudo -cf ne pakdi aur ^~~~ se dikhayi; NOPASSWD sirf /usr/bin/id ke liye diya to whoami par "a password is required" aaya; passwd -l ke baad shadow me ! lag gaya.**`,
  points:[
    `**Analogy:** society ke ID card: user = vyakti, group = committee. sudo = "manager ke sign se ek kaam", su = "kisi aur ka chola pehenna".`,
    `**/etc/passwd (asli):** 7 fields: naam:x:UID:GID:comment:home:shell. Mere VM: lxa:x:30034:30034::/home/lxa:/bin/bash; www-data uid 33 shell /usr/sbin/nologin. x ka matlab hash shadow me.`,
    `**/etc/shadow (asli):** root-only (640). Mere VM me root ka field * (password login nahi), lxa ka ! (locked). Hash page par nahi dikhaya (redacted). Passwd file sab padh sakte, shadow nahi.`,
    `**/etc/group (asli):** naam:x:GID:members. lxdev:x:30036:lxa. id -nG lxa ne lxa lxb lxdev dikhaya. Naya group member kaam me tab aata hai jab user naya login/session le (theory; mera is par test galat tha, isliye claim nahi).`,
    `**UID ranges (asli):** login.defs me UID_MIN 1000, UID_MAX 60000. Mere VM me UID<1000 wale 26 system accounts; 55 accounts ka shell nologin ya false (system + service accounts).`,
    `**Service account (asli):** useradd -r -s /usr/sbin/nologin lxsvc banaya; su lxsvc -c 'echo hi' ne "This account is currently not available." diya. su -s /bin/sh se shell override chala (root ke liye hi).`,
    `**useradd vs adduser:** useradd low-level (home ke liye -m, shell ke liye -s), adduser Debian ka friendly wrapper. Mere useradd -D me GROUP=100, HOME=/home; /etc/skel me .bash_logout .bashrc .profile naye home me copy hoti hain.`,
    `**sudo:** apni password se, ek command root ki tarah. Ubuntu me sudo group ke log: /etc/sudoers me %sudo ALL=(ALL:ALL) ALL. Mere VM me sudo group me user ubuntu. /etc/sudoers ka mode -r--r----- aur defaults me env_reset, secure_path, use_pty.`,
    `**sudoers.d + visudo (asli):** /etc/sudoers.d/lxa-test me "lxa ALL=(ALL) NOPASSWD: /usr/bin/id", mode 440. visudo -cf ne parsed OK. Galat line (ALL=(ALL NOPASSWD id) par syntax error 1:14 aur ^~~~~~~~ dikhaya. File seedha edit mat karo: galat sudoers se sudo hi toot jaata hai.`,
    `**Seemit sudo (asli):** lxa ne sudo -n /usr/bin/id chalaya: uid=0, rc=0; sudo -n /usr/bin/whoami: "a password is required", rc=1. sudo -l ne "User lxa may run ... (ALL) NOPASSWD: /usr/bin/id" dikhaya. Principle of least privilege.`,
    `**su vs su - (asli):** su lxa -c pwd ne cwd /tmp/lxp rakha (environment wahi); su - lxa -c pwd ne /home/lxa diya (login shell, naya environment). Lock: passwd -l lxb ke baad shadow ! aur passwd -S me L. userdel -r me group par sandesh aaya ("group not removed because it has other members"); mail spool na milne ka warning bhi. Maine sab test users baad me hata diye. **Seema:** LDAP/SSO users maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (hashes redacted)
lxa:x:30034:30034::/home/lxa:/bin/bash     www-data uid=33 shell /usr/sbin/nologin
-rw-r--r-- /etc/passwd     -rw-r----- /etc/shadow     root shadow field: *   lxa: !
sudoers.d: lxa ALL=(ALL) NOPASSWD: /usr/bin/id   -> visudo -cf: parsed OK
bad line 'lxa ALL=(ALL NOPASSWD id' -> syntax error 1:14
as lxa: sudo -n /usr/bin/id -> uid=0 rc=0 | sudo -n /usr/bin/whoami -> a password is required rc=1
su lxa -c pwd -> /tmp/lxp ; su - lxa -c pwd -> /home/lxa
useradd -r -s nologin lxsvc ; su lxsvc -c 'echo hi' -> This account is currently not available.
passwd -l lxb -> shadow field starts with !  (passwd -S: L)`, note:NOTE},
  mistakes:[
    `**sudoers ko seedhe nano/vi se edit karna.** Ek galti se sab sudo band; visudo ya sudoers.d + visudo -cf use karo.`,
    `**Har kaam ke liye root se login ya sudo su.** Galti ka nuksan bada; chhote user se sudo ek-ek command par.`],
  quiz:[
    {q:`Password hash kahan rehta hai aur /etc/passwd me x kyun?`, a:`**/etc/shadow me (root-only); passwd me x placeholder hai.**`},
    {q:`sudoers galat ho jaye to bachne ka tareeka?`, a:`**visudo -c / visudo -cf se pehle check; sudoers.d me alag file.**`}],
  recap:`passwd/shadow/group ke fields, UID range, nologin, useradd, sudo, sudoers.d + visudo, su vs su -, lock, mere asli outputs.`,
  can:[`/etc/passwd ki ek line padh kar fields bata sakte hain.`,`Ek command ke liye sudo access safely de sakte hain.`] },
{ i:6, icon:'package', title:'Package managers — apt, yum/dnf, snap',
  hook:`Package manager software ko install, update, hataane ka bharosemand tareeka hai (dependencies ke saath). **Mere VM par apt aur dpkg hain; yum, dnf, rpm, snap nahi hain, isliye unka sirf theory. apt-get -s install htop ne 3 naye packages ginaye (libnl-3-200, libnl-genl-3-200, htop); dpkg -S /usr/bin/tree = tree; dpkg -S /bin/ls fail par /usr/bin/ls = coreutils (usr-merge); do apt ek saath chalaye to lock error aaya.**`,
  points:[
    `**Analogy:** package manager = society ka kirana-app: ek click se saman, uske saath chahiye saari cheezein (dependencies) bhi, aur hatate waqt bhi hisaab.`,
    `**apt (Debian/Ubuntu):** apt update (list taaza), apt install, apt remove, apt purge (config bhi), apt autoremove. Scripts me apt-get, kyunki apt ke bare me khud chetavni: "does not have a stable CLI interface" (mere apt list --installed par aayi).`,
    `**Simulate pehle (asli):** apt-get -s install htop ne "3 newly installed" ginaya, asli install nahi kiya. htop ka Installed-Size 424 kB; Depends me libc6, libncursesw6, libnl-3-200, libnl-genl-3-200, libtinfo6.`,
    `**Real install-remove (asli):** apt-get install htop ke baad /usr/bin/htop bana, dpkg -S ne dikhaya ye htop package ka. remove ke baad binary gayi; purge aur autoremove chalaye. tree bhi isi tarah install hua (version 2.1.1-2ubuntu3.24.04.2).`,
    `**dpkg (asli):** dpkg -L tree se package ki files; dpkg -S /usr/bin/tree se file kis package ki; dpkg -s tree se Status install ok installed, Version, Depends. apt-cache policy tree: Installed aur Candidate same.`,
    `**usr-merge ka asar (asli):** dpkg -S /bin/ls "no path found" deta hai kyunki package me path /usr/bin/ls hai; dpkg -S /usr/bin/ls se coreutils.`,
    `**Kaun jagah par kya (asli):** repo ki list /etc/apt/sources.list.d/ubuntu.sources; /var/lib/apt/lists me 22 files; /var/cache/apt/archives me 0 cached debs; dpkg database /var/lib/dpkg ~43 MB; 1087 installed me 1050 manual (apt-mark showmanual).`,
    `**Lock (asli):** ek apt-get install chalu tha, doosra chalaya: "Could not get lock /var/lib/dpkg/lock-frontend. It is held by process 528 (apt-get)". Lock zabardasti mat hatao; ruko.`,
    `**yum/dnf (theory, maine nahi chalaya):** RHEL/Amazon Linux/Fedora/Rocky. dnf naya (yum ka successor). Commands: dnf install, dnf remove, dnf update, rpm -qa. Format .rpm. Amazon Linux par aksar dnf/yum; verify karo.`,
    `**snap (theory, maine nahi chalaya):** Canonical ka container-jaisa format, apne dependencies saath, auto-update, sandbox. Fayda: har distro par same; nuksan: size, start-time, alag mount. Mera VM par snap nahi.`,
    `**Suraksha:** third-party PPA/repo = us par bharosa; signature keys (gpg) check hoti hain. curl | sudo bash tab tak nahi jab tak script padhi na ho. **Seema:** Mera apt proxy ke peeche chala. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (Ubuntu 24.04)
apt-get -s install htop -> 0 upgraded, 3 newly installed (libnl-3-200, libnl-genl-3-200, htop)
htop Installed-Size: 424 ; Depends: libc6, libncursesw6, libnl-3-200, libnl-genl-3-200, libtinfo6
apt-get install htop -> /usr/bin/htop ; dpkg -S /usr/bin/htop -> htop ; apt-get remove -> binary gone
dpkg -S /bin/ls -> no path found ; dpkg -S /usr/bin/ls -> coreutils: /usr/bin/ls
installed 1087, manual 1050 ; cached debs 0 ; dpkg db 43M ; sources: ubuntu.sources
2nd apt-get while 1st runs -> E: Could not get lock /var/lib/dpkg/lock-frontend (process 528)
yum / dnf / rpm / snap: NOT installed here (not run)`, note:NOTE},
  mistakes:[
    `**Lock error par lock file ko rm kar dena.** Package database bigad sakti hai; process ke khatam hone ka intezaar karo.`,
    `**Naam alag distro ke socha.** Ubuntu me apache2, RHEL me httpd; pehle apt search/dnf search.`],
  quiz:[
    {q:`Install se pehle kya hoga dekhne ka tareeka?`, a:`**apt-get -s install <pkg> (simulate).**`},
    {q:`Ek file kis package ki hai aur package ki files kaun si?`, a:`**dpkg -S <path> aur dpkg -L <pkg>.**`}],
  recap:`apt, dpkg, simulate, real install-remove, lock, 1050 manual packages, yum/dnf, snap ka theory aur seema.`,
  can:[`apt se package install, remove aur purge kar sakte hain.`,`dpkg -S/-L se package aur file ka rishta dhundh sakte hain.`] },
{ i:7, icon:'variable', title:'Environment — variables, PATH, .bashrc, .profile, export',
  hook:`Environment variables process ko mile naam-value jode hain; PATH batata hai command kahan dhundna hai. **Mere test: bina export ke child shell ne FOO nahi dekha, export ke baad dekha; PATH me . pehle rakhne par mera nakli ls chal gaya; bash -l ne .bash_profile chalayi, .bash_profile hatne par .profile; bash -c ne kuch nahi; sudo ne env_reset se FOO hata diya.**`,
  points:[
    `**Analogy:** environment = aapke bag ka saman jo har naye kaam (child process) ko mil jaata hai. export = "ye cheez bag me daalo"; bina export ke sirf aapke haath me.`,
    `**export (asli):** FOO=local ke baad sh -c ne FOO= khali dikha; export FOO ke baad local. FOO=once cmd sirf us ek command ke liye. Child ne Q=2 kiya to parent me Q=1 hi raha: child parent ka environment nahi badal sakta.`,
    `**PATH ka order (asli):** colon se bani list, left se right. bin1 pehle to hello se from-bin1, bin2 pehle to from-bin2. Pehla milne wala jeetta.`,
    `**PATH hijack (asli):** PATH=.:$PATH par ek nakli ./ls chal gayi ("FAKE ls ran"); . ke bina asli ls. Isliye PATH me . ya likhne-yogya folder aage kabhi nahi.`,
    `**type, which, hash (asli):** type -a ls ne /usr/bin/ls aur /bin/ls dikhaye; type cd = shell builtin; alias ll bana ke type ll = aliased. bash command ka path yaad rakhta hai (hash): mere test me file hatane ke baad purana path chala aur "No such file or directory" aaya; hash -r se naya mila.`,
    `**Login vs non-login (asli, HOME badal kar):** bash -l ne .bash_profile chalayi; use hatane par .profile; bash -i (interactive non-login) ne .bashrc; bash -c ne kuch nahi; BASH_ENV set karne par non-interactive me wo file chali.`,
    `**Ubuntu ka rasta (asli):** /etc/skel/.profile me line 14 par .bashrc source hoti hai, aur .bashrc me case $- in guard hai jo non-interactive me ruk jaata hai. Isliye PATH .profile me, aliases .bashrc me.`,
    `**Permanent kaise (theory):** .bashrc ya .profile me export PATH="$HOME/bin:$PATH"; naya shell ya source ~/.bashrc. Mera test: subshell me PATH badla to bahar hello nahi mila.`,
    `**env -i (asli):** env -i se 0 variables; env -i PATH=... sh -c me HOME aur USER khali. Saaf environment par script ko test karne ka tareeka.`,
    `**Secrets khatra (asli):** /proc/PID/environ me dusra process (same user ya root) environment padh sakta hai: SECRET_DEMO=abc dikha. Secret ko env me rakhna aasan par chhupa nahi.`,
    `**sudo aur env (asli, root se chalaya, isliye sirf dikhne wali baatein):** FOO=bar sudo env me FOO nahi aaya (env_reset) aur PATH secure_path wala tha; sudo -E se FOO=bar aaya. Meri bash me 249 environment variables (mere harness ke), set me 372 lines (functions bhi). **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
FOO=local sh -c 'echo $FOO' -> empty ; export FOO -> local ; child Q=2 -> parent Q=1
PATH=bin1:bin2:$PATH hello -> from-bin1 ; PATH=bin2:bin1:$PATH hello -> from-bin2
PATH=".:$PATH": my ./ls -> "FAKE ls ran" ; without dot: real ls
hash: file removed after first run -> bash: .../tool: No such file or directory ; hash -r -> fixed
HOME=h bash -l -> .bash_profile ; (removed) -> .profile ; bash -i -> .bashrc ; bash -c -> nothing
/proc/PID/environ shows SECRET_DEMO=abc ; sudo env_reset drops FOO ; env -i -> 0 vars`, note:NOTE},
  mistakes:[
    `**PATH me . ya /tmp jaisi likhne-yogya jagah aage rakhna.** Koi nakli ls/sudo chala sakta hai.`,
    `**Alias ko .profile me aur PATH ko .bashrc me rakhna.** Login aur non-login alag files padhte hain; galat jagah par kabhi chalta kabhi nahi.`],
  quiz:[
    {q:`export ke bina variable child process ko kyun nahi milta?`, a:`**Wo sirf shell ka local variable hota; export se environment me jaata hai.**`},
    {q:`Login shell kaun si file padhta hai (Ubuntu)?`, a:`**.bash_profile, nahi to .bash_login, nahi to .profile (.profile Ubuntu me .bashrc ko source karti hai).**`}],
  recap:`Environment, export, PATH ka order aur hijack, type/hash, login vs non-login rc, env -i, /proc environ, sudo env_reset.`,
  can:[`Variable ko export karke child process me pahuncha sakte hain.`,`PATH aur rc files ke order se bug dhundh sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
