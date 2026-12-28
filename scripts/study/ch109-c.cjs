// Stage 7.4 · Chapter c7-4-1 Linux Basics & Filesystem · topics 8-11
const NOTE = 'Asli maine (Ubuntu 24.04.5 LTS VM, kernel 6.18.44, GNU coreutils/findutils/bash 5.2, apna sshd 127.0.0.1:2222, throwaway users lxa/lxb/deploy jo baad me hata diye): /etc/os-release, FHS ke sizes, /proc /dev ke namune, find/ls/tree, cp -a vs cp, mv same vs cross filesystem inode, rm ke jaal, tail -f vs -F, deleted-but-open file se df, chmod/umask table, directory x bit, sticky/setgid/setuid (apna C program), root bypass, /etc/passwd /etc/shadow /etc/group, sudoers.d + visudo -c, su vs su -, nologin/lock, apt/dpkg ka real install-remove, PATH hijack, login vs non-login rc files, ssh key login with sshd, find -size/-mtime ke edge cases, hard vs symbolic link. Mere bug/mixed: umask test me pehle rm -f directory par chala (galat), phir dubara; sticky aur setgid test pehle galat bane (rm wrapper nahi chala aur lxa group me tha hi nahi), dubara kiye; touch -d 6 days 23 hours ago ka matlab maine galat likha (GNU date me ago sirf pichhle item par lagta hai, future ban gayi); exactly 7 din wali file par -mtime -7 kabhi 1 kabhi 0 aaya (boundary par race), isliye margin rakho; chmod X demo meri order ki galti se kuch na dikha paya; pehli ssh key login fail hui kyunki adduser --disabled-password wala account shadow me ! tha aur mere sshd me UsePAM no tha (usermod -p * se chala; asli Ubuntu me UsePAM yes hota hai, wahan alag ho sakta hai, verify karo); /dev/shm yahan nosuid nahi tha isliye setuid wahan bhi chala; new-group wala test galat bana (setpriv clear-groups se), isliye us par claim nahi. Mera VM systemd nahi chalata (PID 1 process_api), isliye service pages is chapter me nahi. yum, dnf, snap, rpm, locate, setfacl, Amazon Linux, Alpine, WSL, fresh cloud VM maine nahi chalaye (docker binary hai par daemon nahi chalta); wo theory hai, verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'shield', title:"Practice: set up a fresh Ubuntu VM or WSL and create a non-root user with sudo and SSH key login",
  hook:`Naye server par pehla kaam: root se kaam chhodo, ek normal user banao, usko sudo do, SSH key se login karo, password login band karo. **Mera lab (apna sshd 127.0.0.1:2222, user deploy): pehle key login "Permission denied (publickey)" aaya kyunki account shadow me ! (locked) tha aur mere sshd me UsePAM no tha; usermod -p '*' ke baad chala: whoami=deploy, sudo -n id -un=root. password login, root login, galat key, .ssh 777 sab refuse hue. Asli fresh VM/WSL maine nahi banaya, asli judge nahi chalaya.**`,
  points:[
    `**Kyun:** root se login = ek galti poora server ud sakta, aur sab bots root par hi attack karte. Normal user + sudo + key login standard shuruaat hai.`,
    `**Step 1 (asli, mere lab me):** adduser --disabled-password --gecos "" deploy; usermod -aG sudo deploy. id: uid=1001(deploy) groups=deploy,sudo,users.`,
    `**Step 2 sudo (asli):** /etc/sudoers.d/90-deploy me "deploy ALL=(ALL) NOPASSWD:ALL" (maine lab ke liye); chmod 440; visudo -cf = parsed OK. Asli server par aksar NOPASSWD nahi do ya sirf chuninda commands; ye sirf test ke liye.`,
    `**Step 3 key (asli):** apne laptop par ssh-keygen -t ed25519 (private id_deploy mode 600, public .pub 644). Server par ~/.ssh 700 aur authorized_keys 600, dono deploy ke naam. Private key kabhi server par ya chat me mat bhejo.`,
    `**Step 4 sshd config (asli, mera lab):** Port 2222, ListenAddress 127.0.0.1, PermitRootLogin no, PasswordAuthentication no, PubkeyAuthentication yes, AllowUsers deploy; sshd -t se check; sab 127.0.0.1 par, kisi asli host par nahi.`,
    `**Mera bug/mixed (asli):** pehla login "Permission denied (publickey)" aaya. Wajah: adduser --disabled-password ne password field ! kar diya aur mere config me UsePAM no tha, to sshd locked samajh kar mana kar deta hai. usermod -p '*' (password nahi par locked nahi) se login chala. Asli Ubuntu me UsePAM yes hota hai aur ye aksar nahi hota; verify karo.`,
    `**Login ka natija (asli):** ssh -i id_deploy deploy@127.0.0.1 'id -un; pwd; sudo -n id -un' ne deploy, /home/deploy, root diya.`,
    `**Password login refuse (asli):** -o PreferredAuthentications=password par "Permission denied (publickey)". **Root refuse (asli):** root@127.0.0.1 par wahi. **Galat key (asli):** nayi key (other) se wahi.`,
    `**StrictModes (asli):** ~/.ssh ko 777 karne par key login fail; sshd.log me "Authentication refused: bad ownership or modes for directory /home/deploy/.ssh". 700 par theek ho gaya. Sabse aam sabab.`,
    `**Pehle doosra session khula rakho:** config badalte waqt apna session band mat karo; test naye terminal se; warna lock-out. (Mere lab me ye zaroori nahi tha; asli server par hota hai.)`,
    `**Aur kya (theory, maine nahi chalaya):** ufw firewall, fail2ban, ssh-copy-id, unattended-upgrades, port badalna. Cloud par provider ki key pair/security-group alag. WSL me bhi adduser/sudo wahi, par sshd alag set karna padta. Asli fresh VM/WSL maine nahi banaya.`,
    `**Safai (asli):** lab ke baad sshd band kiya, deploy user, lxa/lxb, sudoers.d files hata di (getent se 0 match, sudoers.d me sirf README).`
  ],
  code:{demo:false, src:`# My lab: own sshd on 127.0.0.1:2222, throwaway user deploy (removed afterwards)
adduser --disabled-password deploy ; usermod -aG sudo deploy ; sudoers.d 90-deploy (NOPASSWD, lab only)
ssh-keygen -t ed25519 -N "" -f id_deploy ; ~/.ssh 700, authorized_keys 600
sshd: PermitRootLogin no, PasswordAuthentication no, UsePAM no (my lab), AllowUsers deploy
1st try: Permission denied (publickey)  [shadow field was !]  -> usermod -p '*' deploy
ssh -i id_deploy deploy@127.0.0.1 'id -un; pwd; sudo -n id -un' -> deploy /home/deploy root
password login -> denied ; root login -> denied ; wrong key -> denied
~/.ssh mode 777 -> "Authentication refused: bad ownership or modes for directory"
NOT run: fresh VM, WSL, ufw, fail2ban, real judge`, note:NOTE},
  mistakes:[
    `**PasswordAuthentication band karne se pehle key login test na karna.** Dono kaam na kiye to server se bahar.`,
    `**authorized_keys ya ~/.ssh ke permissions 777/galat owner.** sshd chupchap key mana kar deta; sshd log me wajah milti.`],
  quiz:[
    {q:`Key login fail ho aur permissions suspect hon to kahan dekhein?`, a:`**sshd ka log (Authentication refused: bad ownership or modes) aur ~/.ssh 700, authorized_keys 600 aur owner.**`},
    {q:`Root se kaam kyun nahi?`, a:`**Ek galti poora system bigad sakti hai aur root login par bots attack karte hain; normal user + sudo.**`}],
  recap:`User banana, sudo, ed25519 key, authorized_keys permissions, sshd config, mera locked-account bug, StrictModes, safai aur seema.`,
  can:[`Non-root sudo user aur key login ka poora flow likh sakte hain.`,`Key login fail hone par sahi jagah se debug kar sakte hain.`] },
{ i:9, icon:'filter', title:"Practice: find all files larger than 100MB modified in the last 7 days and list them sorted by size",
  hook:`Asli kaam: disk bhar gaya, kaunsi bade, taaza files hain? **Mere lab me 100M ke aas-paas nakli (sparse) files: find -size +100M ne exact 100M file chhodi par 100M+1 byte wali pakdi (1M ki ikai upar round hoti hai); -mtime -7 exact-7-din par kabhi 1 kabhi 0 (boundary par race); space wale aur newline wale naam null-safe command se sahi; sparse 700M file par du 0 par ls 700M. find / -xdev me 31.4 s. Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** 100 MB se badi, pichhle 7 din me badli files, size ke hisaab se sorted. Sahi jawab me teen jaal: size ki ikai, din ka hisaab, naam me space.`,
    `**Mera test setup (asli):** truncate -s se nakli (sparse) files: 150M, 700M ("sub dir/my video.mp4"), 101M, 900M (10 din purani), 5M, exact 100M, 100M+1 byte, 120M (7 din purani), 130M (naam me newline).`,
    `**-size ki ikai (asli):** find -size +100M ikai (M = 1,048,576 bytes) me round-up karke ginta hai. Exact 100M wali file nahi aayi; 104,857,601 bytes (100M+1) aayi. Bytes me -size +104857600c ne bhi wahi diya. 100 MB (10^6) alag hota hai: 100,000,000 bytes se bada chahiye to +100000000c.`,
    `**-mtime ka hisaab (asli):** -mtime -7 ka matlab 24 ghante ke poore tukdon me 7 se kam. 8 din purani file -mtime +7 se aayi. Exact 7 din (edge7.bin) par meri pehli run me -mtime -7 ne le liya, dobara 0 aaya: boundary par race (har run ka "ab" alag). Margin rakho ya -mmin ya -newermt use karo.`,
    `**Mera bug (asli):** "7 days 1 hour ago" aur "6 days 23 hours ago" se touch -d kiya to GNU date me ago sirf pichhle item par lagta hai, isliye wo bhavishya ki taarikh ban gayi; meri boundary demo ke wo teen rows bekaar the, natija pe mat jao.`,
    `**Sahi command (asli):** find . -type f -size +100M -mtime -7 -printf '%s\\t%p\\0' | sort -z -rn. Ye 700M, 150M, 130M, (120M edge), 101M, 101M order me nikla. Ismein 900M wali purani file bahar rahi. (Edge file ka aana boundary race hai.)`,
    `**Human sizes (asli):** upar ke output ko while IFS=$'\\t' read -r -d '' loop me numfmt --to=iec se 700M, 150M, 130M, 101M ban gaya.`,
    `**Naive jaal (asli):** find ... | xargs ls -l ne my video par "cannot access ./sub" errors diye (space ka tootna). -print0 | xargs -0 ls -lS sahi, par ls -S sirf ek batch ko sort karta; bahut files par xargs kai ls chalata, isliye -printf + sort -z behtar.`,
    `**Sparse file ka jaal (asli):** du -h ne 700M wali file ko 0 dikhaya, ls -lh ne 700M. find -size apparent size (ls wali) dekhta hai, disk usage nahi. Asli disk-bharne wali file par -size ke bajaay find -printf %b ya du dekho (andaza).`,
    `**Poore system par (asli):** find / -xdev -type f -size +100M -mtime -7 2>/dev/null me 31.4 s lage, aur mere VM par pehle 3 hits meri apni scratch files thi. -xdev dusre filesystems (/proc, mounts) me nahi jaata; 2>/dev/null permission-denied ka shor chhupata. Chalate waqt ionice/nice ka dhyan rakho (theory).`,
    `**Dusra tareeka (theory, maine nahi chalaya):** du -ah / | sort -rh | head, ya ncdu. Wo sirf size dete, "pichhle 7 din" ka filter nahi.`
  ],
  code:{demo:false, src:`# My run (sparse files made with truncate -s)
find . -type f -size +100M        -> exact 100M NOT listed ; 104857601 bytes listed (rounds up in 1M units)
find . -type f -size +104857600c  -> same set
find . -type f -size +100M -mtime -7 -printf '%s\\t%p\\0' | sort -z -rn
 -> 700M ./sub dir/my video.mp4 | 150M ./a.iso | 130M new?line.bin | (120M edge7) | 101M ./sub dir/deep/dump.sql | 101M ./just.bin
(old.bin 900M, 10 days old: excluded)
find ... | xargs ls -l  -> cannot access './sub' (space problem)
du -h on 700M sparse file -> 0 ; ls -lh -> 700M
time find / -xdev -type f -size +100M -mtime -7 -> 31.4 s
my bug: touch -d '7 days 1 hour ago' = future date (ago binds to last item)`, note:NOTE},
  mistakes:[
    `**-size +100M ko "100 MB se bada" samajhna.** Ye mebibyte me round-up hai; exact bytes ke liye c suffix.`,
    `**-mtime ko "7 din" ki tarah gol maan lena.** 24 ghante ke tukde aur boundary race; ghante me chahiye to -mmin.`],
  quiz:[
    {q:`Space/newline wale naamon ke saath bade files ko size se sort karne ka safe tareeka?`, a:`**find ... -printf '%s\\t%p\\0' | sort -z -rn (null-separated).**`},
    {q:`find -size apparent size dekhta hai ya disk usage?`, a:`**Apparent size (sparse file 700M dikhi, du me 0).**`}],
  recap:`-size ki ikai, -mtime ka hisaab, -printf + sort -z, numfmt, xargs ka jaal, sparse, -xdev, mere bugs aur boundary race.`,
  can:[`Bade aur taaza files ko safely dhundh kar sort kar sakte hain.`,`-size aur -mtime ke edge cases samjha sakte hain.`] },
{ i:10, icon:'help', title:"Interview: Explain Linux file permissions with an example",
  hook:`Seedha sawal par jawab 4 hisse me: teen class, teen bit, octal, directory ka alag matlab. Ye "mera tareeka, naapi hui cheez nahi" wala page hai, jawab ka dhancha mera; numbers mere VM se. **Example: -rw-r----- root lxa file = owner padh+likh, group padh, baaki kuch nahi (640).**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** ye jawab dene ka mera dhancha hai; numbers aur outputs mere VM ke hain.`,
    `**30 second jawab:** "Har file ke 3 class hain: owner, group, others. Har class ke 3 bit: read 4, write 2, execute 1. ls -l me rwxr-xr-x. Octal me jod: rwx=7, r-x=5. To 755 = owner sab, baaki padho/chalao."`,
    `**Ek example, chhoti jaanch:** mode 640 file root:lxa. owner root rw, group lxa r, others kuch nahi. Mere test (460 file): owner ke paas sirf r, group ke paas rw: jo class pehle match ho wahi lagti.`,
    `**Directory ka alag matlab (zaroor bolo):** r=list, w=andar banao/hatao, x=andar jao. Mere test: dir 744 par ls chala par cat nahi; 711 par ls nahi par naam pata ho to cat chala.`,
    `**umask:** naye file ka default mode. 022 par file 644, dir 755 (mere test).`,
    `**Special bits ka naam lo:** setuid (4xxx, owner ki pehchan se chalo: mera program euid=0), setgid (2xxx, directory me group inherit: lxb group file par aaya), sticky (1xxx, sirf apni file hata sakte: /tmp 1777, mere test me rm "Operation not permitted").`,
    `**Follow-up: root?** root par ye niyam nahi lagte (mode 000 par bhi padha). **Follow-up: chmod 777?** Sab likh sakte, bura practice; sahi group ya owner do.`,
    `**Follow-up: ACL?** Normal permissions se zyada fine (kisi ek user ko alag haq): setfacl/getfacl. Mere VM par ye install nahi the, maine nahi chalaya; verify karo.`,
    `**Follow-up: chmod -R 755 galat kyun?** Files bhi executable ban jaati; chmod -R u=rwX,go=rX (X sirf directory ya pehle se x wali file par). Mera X wala demo meri order ki galti se kuch nahi dikha paya, isliye natija nahi.`,
    `**Follow-up: file nahi mil rahi par permission theek?** Raste ke har folder par x chahiye (mera tr 700 test: Permission denied; 711 par ok).`,
    `**Seema:** sirf Ubuntu 24.04 par; NFS/SELinux/AppArmor maine nahi chalaye. **Asli judge ya interviewer nahi.** **Verify karo.**`
  ],
  code:{demo:false, src:`# My answer skeleton + my VM numbers
-rw-r----- root lxa  = 640 : owner rw, group r, others none
r=4 w=2 x=1 ; rwx=7 r-x=5 ; 755 = rwxr-xr-x
dir 744: ls ok, cat denied ; dir 711: ls denied, cat known name ok
umask 022 -> file 644 dir 755
setuid root program: ruid=30034 euid=0 ; sticky: rm other's file -> Operation not permitted
root reads mode 000 file ; mode 460: owner read-only, group rw
(my way of answering, not a measured interview result; ACL not run)`, note:NOTE},
  mistakes:[
    `**Directory ke x ko "chalane" ka matlab batana.** Directory par x = andar ghusna/naam se pahunchna.`,
    `**Sirf octal ratna, class ka order na samjhana.** Owner, group, others ka order aur "pehle match" ka niyam batao.`],
  quiz:[
    {q:`750 ka matlab?`, a:`**Owner rwx, group r-x, others kuch nahi.**`},
    {q:`Directory par r, w, x ka matlab?`, a:`**r = list, w = andar banao/hatao, x = andar jao/naam se pahuncho.**`}],
  recap:`Teen class, teen bit, octal, directory ka alag matlab, umask, setuid/setgid/sticky, root, follow-ups. Mera tareeka, naapi hui cheez nahi.`,
  can:[`Permissions ko 30 second me example ke saath samjha sakte hain.`,`Directory aur file permissions ka farq bata sakte hain.`] },
{ i:11, icon:'branch', title:"Interview: What is the difference between a hard link and a symbolic link?",
  hook:`Hard link = ek hi inode ke do naam; symbolic link = ek chhoti file jisme dusre ka path likha hai. **Mere test: orig aur hard ka inode 2287159 dono, links=2; orig hata di to hard me data bacha (links=1) par soft dangling (cat: No such file); alag filesystem par hard link "Invalid cross-device link", symlink chala; directory par hard link "not allowed". Ye "mera tareeka, naapi hui cheez nahi" wala page hai.**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha mera; sab numbers mere Ubuntu VM ke.`,
    `**Analogy:** ek dukaan ke do board (hard link): dono ek hi dukaan; ek board utaro, dukaan chalu. Symlink = board par likha pata "dukaan wahan hai": dukaan hat gayi to pata bekaar.`,
    `**Hard link (asli):** ln orig hard. stat: orig aur hard ka inode 2287159, links=2, size 6. Ek naam se likho to dusre se dikhta (hello more). orig hatane par hard me data bacha, links=1.`,
    `**Symlink (asli):** ln -s orig soft. Alag inode 2287436, type symbolic link, size 4 (path "orig" ke 4 akshar); softabs (absolute path) size 16. orig hatane par soft ne "No such file", ls me soft -> orig dangling; orig phir banai to soft chal padi.`,
    `**Hard link ki seemayein (asli):** alag filesystem par: ln hard /dev/shm/hl = "Invalid cross-device link"; symlink across fs chala. Directory par hard link = "hard link not allowed for directory"; symlink to directory chala. (Seema isliye: inode sirf apne filesystem me.)`,
    `**Relative symlink ka jaal (asli):** a/f ke liye a/rel -> f banaya; use b/ me move kiya to cat b/rel fail, kyunki path "f" ab b ke andar dhundha ja raha. find -xtype l se dangling mile (b/rel, soft, softabs).`,
    `**Editor ka jaal (asli):** h1 aur h2 hard link the; temp file likh kar mv tmp h1 (jaise kai editors karte) se inode alag (2287440 vs 2287439) aur h1=v2, h2=v1: link toot gaya. In-place likhne se link rehta.`,
    `**Link count:** directory ka links=4 jab uske 2 subdirectories ho (2 + subdirs) (mere test: p). Hard link se file hatane par rm sirf naam hatata, data tab jaata jab links 0 aur koi process khuli na rakhe.`,
    `**rm -r symlink to dir (asli):** rm -r kl ne sirf link hataya, keep/f bacha. Par kuch tools (find -L, chmod -R kuch flags) link ke peeche chalte, dhyan se.`,
    `**Kab kaun:** version switch (current -> release-3), config shortcut, cross-fs: symlink. Backup ya dedupe jisme data ek rahe aur naam kai: hard link (ek hi filesystem). Mera tareeka batane ka: pehle inode ka ek vakya, phir dangling aur cross-fs ke do nuksan.`,
    `**Seema:** v115 me inode par alag test hai; yahan sirf ext4 /tmp aur /dev/shm. Windows/macOS/NFS par vyavahaar alag ho sakta hai. Asli interviewer nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (ext4 /tmp/lxp)
orig inode=2287159 links=2 | hard inode=2287159 links=2 | soft inode=2287436 links=1 size=4 (symlink)
softabs -> /tmp/lxp/ln/orig  size=16
rm orig: cat hard -> data ok (links=1) ; cat soft -> No such file or directory
echo new > orig: soft works again
mv tmp h1 (editor-style): h1 inode 2287440, h2 inode 2287439 (link broken: h1=v2, h2=v1)
ln hard /dev/shm/hl -> Invalid cross-device link ; ln -s across fs -> ok
ln d dh -> hard link not allowed for directory ; mv a/rel b/rel -> cat fails (relative path)
find . -xtype l -> b/rel softabs soft  (dangling)
(my way of answering, not a measured interview result)`, note:NOTE},
  mistakes:[
    `**"Symlink bhi copy hota hai" kehna.** Symlink sirf path ka text hai; target hatne par dangling.`,
    `**Hard link ko backup samajhna.** Dono naam ek hi data hain; galti se badla to dono me badla.`],
  quiz:[
    {q:`Original file hatane par hard link aur symlink ka kya hoga?`, a:`**Hard link me data bacha rahta (links=1); symlink dangling ho jaata.**`},
    {q:`Hard link alag filesystem par kyun nahi?`, a:`**Wo ek hi filesystem ke inode ka naam hai (mere test: Invalid cross-device link).**`}],
  recap:`Ek inode do naam vs path ki file, dangling, cross-fs, directory, relative symlink jaal, editor ka jaal, kab kaun, mera tareeka.`,
  can:[`Hard aur symbolic link ka farq inode ke saath samjha sakte hain.`,`Dangling aur cross-filesystem jaal bata sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
