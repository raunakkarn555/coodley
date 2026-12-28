// Extra depth for Stage 7.4 · Linux Basics & Filesystem · 12 topics
const T=[...require('./ch109-a.cjs'),...require('./ch109-b.cjs'),...require('./ch109-c.cjs')].map(t=>t.slug);
const P=require('./ch108-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Kernel','Linux sirf engine.'],['Distro','Kernel + tools + package manager.']],{title:'Mera VM (asli)',head:H,rows:[['OS','Ubuntu 24.04.5 LTS, kernel 6.18.44'],['glibc / packages','2.39 / 1087'],['Package tools','apt, dpkg (yum, dnf, snap nahi)'],['PID 1','process_api, systemd nahi']]}],
 [[['FHS','Har directory ka tay kaam.'],['/proc','Kernel ki live jaankari.']],{title:'Mera filesystem (asli)',head:H,rows:[['/bin /sbin /lib','Symlink /usr me (usr-merge)'],['/usr / /etc / /var','7946 / 8 / 13805 MB'],['/proc/cpuinfo size','0 par padhne par data'],['/dev/null','100,000,000 bytes nigle']]}],
 [[['find','Live khoj.'],['locate','Index se, mere VM par nahi.']],{title:'Mere navigation tests (asli)',head:H,rows:[['find | xargs "my docs"','3 errors'],['find -print0 | xargs -0','Sahi'],['tree','apt se install hua'],['find /usr -name ls','0.184 s']]}],
 [[['cp -a','Time aur mode bachata.'],['mv','Same fs par naam badalna.']],{title:'Mere file-ops tests (asli)',head:H,rows:[['cp vs cp -a mtime','Aaj vs 2020-01-01'],['mv inode','Same fs wahi, cross-fs badla'],['tail -f vs -F','before vs before after'],['rm + open fd 200 MB','Fd band hone par laut']]}],
 [[['rwx','4, 2, 1.'],['umask','777/666 minus mask.']],{title:'Mere permission tests (asli)',head:H,rows:[['umask 022 / 077 / 002','644,755 / 600,700 / 664,775'],['dir 711','ls nahi, cat naam se chala'],['setuid root program','ruid 30034, euid 0'],['Sticky 1777','Operation not permitted']]}],
 [[['UID','Pehchan number.'],['sudoers.d','Chhoti alag file.']],{title:'Mere users/sudo tests (asli)',head:H,rows:[['visudo -cf bad file','syntax error 1:14'],['sudo -n whoami (sirf id allowed)','a password is required'],['su vs su -','cwd /tmp/lxp vs /home/lxa'],['passwd -l','shadow me !']]}],
 [[['dpkg','Low level, ek package.'],['apt','Dependencies sambhale.']],{title:'Mere apt tests (asli)',head:H,rows:[['apt-get -s install htop','3 newly installed'],['dpkg -S /bin/ls','no path found (usr-merge)'],['Do apt ek saath','Could not get lock'],['yum / dnf / snap','Nahi chalaya']]}],
 [[['export','Child ko deta.'],['PATH','Pehla match jeetta.']],{title:'Mere environment tests (asli)',head:H,rows:[['Bina export child','Khali'],['PATH me .','Nakli ls chal gayi'],['bash -l / -i / -c','.bash_profile / .bashrc / kuch nahi'],['sudo env','env_reset ne FOO hataya']]}],
 [[['authorized_keys','Public keys ki list.'],['StrictModes','Galat mode par refuse.']],{title:'Mera ssh lab (asli)',head:H,rows:[['Pehli try (locked !)','Permission denied (publickey)'],['usermod -p * ke baad','deploy, root via sudo'],['~/.ssh 777','bad ownership or modes'],['Password / root login','Refuse']]}],
 [[['-size','1M ikai, round up.'],['-mtime','24 ghante ke tukde.']],{title:'Mere find tests (asli)',head:H,rows:[['Exact 100M vs 100M+1 byte','Chhoti nahi aayi / aayi'],['Sparse 700M: du vs ls','0 vs 700M'],['find / -xdev','31.4 s'],['Exact 7 din -mtime -7','Boundary race']]}],
 [[['Owner/group/other','Teen class.'],['Special bits','setuid setgid sticky.']],{title:'Interview (mere numbers)',head:H,rows:[['Mode 460','Owner r--, group rw-'],['Dir 744 / 711','ls ok cat no / ls no cat ok'],['setgid dir 2775','Group lxb inherit'],['Root','Mode 000 bhi padha']]}],
 [[['Hard link','Ek inode do naam.'],['Symlink','Path ki file.']],{title:'Interview (mere numbers)',head:H,rows:[['orig/hard inode','2287159 links=2'],['orig hata di','Hard data bacha, soft dangling'],['Cross-fs hard link','Invalid cross-device link'],['mv tmp h1','Link toot gaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage: SQL vs NoSQL, CAP & Scaling Theory.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch110-a.cjs')[0].slug,'Agla chapter: Text Processing, Pipes & Redirection.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
