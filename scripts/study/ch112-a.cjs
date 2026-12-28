// Stage 7.4 · Chapter c7-4-4 Processes, Services, Networking & Servers on Linux · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04 VM, 2 CPU, 8 GB, bash 5.2, procps/psmisc/lsof/sysstat (iostat) apt se, nginx 1.24.0, node 22, tmux 3.4, OpenSSH sshd apni 127.0.0.1 par, rsync 3.2.8, logrotate, openssl self-signed cert): ps/top/nice (ek CPU par taskset se), zombie, signals (python handlers, bash trap, SIGKILL/SIGSTOP na pakad paana), free/df/du/vmstat/iostat/lsof, logrotate (create vs copytruncate), ip/ss/curl/wget/nc, ssh config/ProxyJump/ControlMaster/scp/rsync/agent forwarding/-L tunnel, nginx reverse proxy + TLS + reload + 502/504, tmux, 30 MB tmpfs par full disk (block aur inode), runaway CPU/stubborn/leak process, port 3000 kaun use kar raha hai. Mere bug/mixed: VM beech me reboot ho gaya (servers aur tmpfs gaye), kuch labs dobara chalane pade; pehla disk-fill test 100% tak nahi pahuncha (logger dheema tha) isliye dubara kiya, ENOSPC asli dd se aaya; do CPU par nice 19 ne koi farq nahi dikhaya (dono ~98%), farq sirf taskset se ek CPU par dikha (1.4% vs 97.5%); pkill -f ne mere hi parent shell ko maar diya (command line me pattern tha); pty band hone par background child jinda raha (non-interactive bash ne HUP aage nahi diya), isliye SIGHUP ka claim seemit; kill -- -pgid ke baad kuch Z (zombie) entries rahi kyunki unka parent reap nahi kar raha tha; scp pehle fail hua kyunki mere sshd config me Subsystem sftp nahi tha; apt install rsync pehle 404 (purani package list), apt-get update ke baad chala; curl https se local naam par sandbox proxy ke raste chala gaya (200 Connection Established) jab tak --noproxy lagaya nahi, aur ek baar $R me * ka shell glob ban gaya (meri galti), un dono ke natije fenke; ek unroutable-IP curl test ka rc 0 aaya (andaza nahi, claim nahi). systemd yahan PID 1 nahi hai (process_api): systemctl/journalctl/timer/restart maine chalaye nahi, sirf systemd-analyze verify/security (offline) chala; unit me /usr/bin/node likha to verify ne bataya file nahi hai kyunki mera node /opt/node22/bin/node par hai. certbot/Lets Encrypt, asli domain, ufw, htop, screen, dig/nslookup, cgroup v2 limits, OOM killer, asli VPS maine nahi chalaye; ufw ki jagah sirf iptables ka theory. Time numbers ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'activity', title:'Process inspection — ps, top, htop, kill, pkill, nice, jobs, bg, fg',
  hook:`Process = chalta hua program (PID wala). **Mere VM par PID 1 process_api hai, 73 processes; ek busy loop ps me state R, kill -STOP se T, kill -CONT se wapas R; zombie (Z) tab tak rehta jab tak parent wait() na kare; do CPU par nice 19 ne koi farq nahi dikhaya (dono ~98%), ek CPU par taskset ke saath 1.4% vs 97.5%; pkill -f ne mere hi parent shell ko maar diya.**`,
  points:[
    `**Analogy:** process = dukaan me chalta kaam jiska token number (PID) hai. ps = abhi ke tokens ki list, top = live board, kill = token ko sandesh bhejna.`,
    `**ps (asli):** ps -o pid,ppid,stat,ni,comm -p $$ ne apna shell; ps -e se mere VM par 73 processes; PID 1 = process_a+ (process_api, systemd nahi). ps aux (BSD style) aur ps -ef (System V) dono; ps -eo pid,pcpu,etimes,args --sort=-pcpu se sabse zyada CPU wale upar.`,
    `**State letters (asli):** R running, S sleeping, T stopped, Z zombie, D disk-wait. Mera busy loop R; kill -STOP ke baad T; kill -CONT ke baad R. kill ke baad wait ne rc 143 (128+15) diya.`,
    `**Zombie (asli, mera Python fork):** child ne exit kiya par parent ne wait() nahi kiya to ps me Z (defunct); koi memory nahi, bas PID slot. os.waitpid ke baad ps me 0 rows. Z ko kill nahi kar sakte; parent ko theek karo ya parent maaro. Mere VM me bhi kuch Z entries dikhi jab unka parent reap nahi kar raha tha.`,
    `**top (asli):** top -b -n1 -o %CPU ne 73 tasks, 0 zombie dikhaye; do busy loops 100.0% aur 90.9%, "%Cpu(s): 100.0 us". Load average dheere badhta: busy loops shuru karne ke 3 s baad bhi 0.16 (1-minute average der se).`,
    `**htop (theory, maine nahi chalaya):** top ka rangeen/interactive bhai (F9 se kill, tree view). Mere VM par install nahi kiya. top me k se kill, M memory se sort, P CPU se sort.`,
    `**kill, pkill, pgrep (asli):** kill PID default SIGTERM. pgrep -f 'sleep 4' ne 2 mile (sleep 41, 42); pkill -f 'sleep 41' ne sirf 41 maara. -f poori command line se match karta: bash -c 'pkill -f zzzmarker' ne apne hi bash ko maar diya (mere test me uske baad ki echo line chhapi hi nahi). Pehle pgrep -fa se dekho.`,
    `**nice (asli):** nice -n 10 se shuru karne par NI 10; sirf priority ka sujhav. Mere 2 CPU par nice 19 aur normal loop dono ~98% (CPU khali the). taskset -c 0 se dono ek CPU par: nice 19 wala 1.4%, normal 97.5%. Yani nice tab asar karta jab CPU ke liye ladai ho. Normal user niceness kam (priority badhana) nahi kar sakta (theory; renice -n -5 root hi).`,
    `**jobs, bg, fg (theory + asli):** interactive shell me cmd & se background, jobs list, fg %1 wapas aage, bg %1 roke hue ko peeche chalao, Ctrl-Z se stop. Non-interactive script me job control by default band (set -m se chalu). Terminal band hone par background jobs ka kya hota hai: aage ke signals page me.`,
    `**Orphan (asli):** parent maarne par child ka PPID 1 ho gaya (init ne goad le liya). Isliye bash -c wale ko maarne se uska background child nahi marta jab tak group ko signal na do.`,
    `**Seema:** procps, 2 CPU VM; htop nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (Ubuntu 24.04, 2 CPU, procps)
ps -e | wc -l -> 73-ish ; PID 1 = process_api
busy loop: STAT R ; kill -STOP -> T ; kill -CONT -> R ; kill + wait -> rc 143
python fork without wait(): ps -> Z (defunct) ; after waitpid: gone
top -b -n1 -o %CPU : two loops 100.0% and 90.9% ; %Cpu(s) 100.0 us
nice 19 vs normal, 2 CPU idle   : both ~98%
taskset -c 0 (both on 1 CPU)    : nice 19 = 1.4% , normal = 97.5%
pgrep -f 'sleep 4' -> 2 ; pkill -f 'sleep 41' -> only 41
bash -c 'pkill -f zzzmarker ; echo after' zzzmarker -> echo never printed (shell killed itself)`, note:NOTE},
  mistakes:[
    `**pkill -f ko bina pgrep -fa se dekhe chalana.** Pattern kisi aur ya apni hi command line se mil sakta.`,
    `**Zombie ko kill -9 se hataane ki koshish.** Wo pehle hi mara hua; parent reap karega.`],
  quiz:[
    {q:`nice 19 ka asar kab dikhta hai?`, a:`**Jab CPU ke liye ladai ho (mere test: ek CPU par 1.4% vs 97.5%; khali CPU par farq nahi).**`},
    {q:`Zombie process kya hai?`, a:`**Mara hua process jiska parent wait() nahi kar raha (state Z); sirf PID slot rakhta.**`}],
  recap:`ps flags, states R/S/T/Z, zombie, top, kill/pkill ka -f jaal, nice ka asli asar, jobs, orphan.`,
  can:[`ps/top se bhari process dhundh kar uski state samajh sakte hain.`,`nice aur zombie ke baare me sahi bata sakte hain.`] },
{ i:1, icon:'zap', title:'Signals — SIGINT, SIGTERM, SIGKILL, SIGHUP',
  hook:`Signal process ko bheja gaya chhota sandesh hai. **Mere test: SIGINT=2, SIGTERM=15, SIGKILL=9, SIGHUP=1; python handlers ne TERM, INT, HUP, USR1 pakde par SIGKILL aur SIGSTOP "Invalid argument" se pakde nahi ja sake; default par sleep ko TERM = rc 143, INT = 130, HUP = 129; bash trap TERM ne lock hata kar rc 0 se band kiya.**`,
  points:[
    `**Analogy:** chaar tarah ki ghanti: INT = "ruko" (Ctrl-C), TERM = "kripya band ho jao", KILL = "bijli hi kaat di", HUP = "line katt gayi / config dobara padho".`,
    `**Numbers (asli, kill -l):** HUP 1, INT 2, KILL 9, USR1 10, TERM 15, CHLD 17, CONT 18, STOP 19, PIPE 13.`,
    `**SIGTERM:** sabse shishtachar band karne ka sandesh; process pakad kar safai kar sakta. **SIGINT:** Ctrl-C se. **SIGHUP:** purane zamane me modem band; ab terminal band hone par, aur kai daemon ise "config reload" maante (nginx).`,
    `**SIGKILL aur SIGSTOP pakde nahi ja sakte (asli):** python signal.signal(SIGKILL, h) ne OSError Invalid argument; wahi SIGSTOP par. Kernel seedha maarta/rokta; safai ka mauka nahi.`,
    `**Handlers ne khaye (asli):** mere python script ne TERM, INT, HUP, USR1 sab pakde aur jinda rahi; kill -KILL ke baad wait rc 137 (128+9).`,
    `**Default action (asli):** sleep ko TERM par rc 143, INT par 130, HUP par 129 (128 + signal number).`,
    `**Graceful shutdown (asli, bash trap):** trap 'cleanup' TERM wali script: lock file bani; kill -TERM ke baad "got TERM: finishing job, removing lock", lock gayi, rc=0. Isliye pehle TERM, kuch der ruk kar, na mane to KILL.`,
    `**Trap ki der (asli):** script agar seedha sleep 3 chala rahi ho to TERM aane par handler sleep ke khatam hone ke baad chalta; loop me sleep & wait $! se turant. Lambi command ke beech trap der se.`,
    `**Stubborn process (asli):** TERM ko ignore karne wali python: kill -TERM ke baad bhi jinda ("ignoring TERM"); kill -KILL se gayi ("Killed").`,
    `**SIGHUP aur terminal (asli, mixed):** pty band karne par mere non-interactive bash ka background child jinda raha (bash ne HUP aage nahi diya). Interactive shell aam taur par jobs ko HUP deta aur nohup/disown/tmux isi ke liye (theory, mera test nahi). Group ko signal: kill -TERM -- -PGID.`,
    `**Seema:** Linux x86_64; signal numbers architecture se badal sakte. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run
kill -l: HUP=1 INT=2 KILL=9 USR1=10 PIPE=13 TERM=15 CHLD=17 CONT=18 STOP=19
python: signal.signal(SIGKILL,h) -> OSError Invalid argument ; same for SIGSTOP
handlers caught: TERM INT HUP USR1 (process stayed alive) ; kill -KILL -> wait rc 137
sleep default: TERM -> 143 ; INT -> 130 ; HUP -> 129
bash trap cleanup TERM: lock created -> kill -TERM -> "removing lock", rc=0
python hog ignoring TERM: alive after TERM ; KILL -> Killed
pty closed with a background child of non-interactive bash: child still alive (mixed)`, note:NOTE},
  mistakes:[
    `**Seedha kill -9 maarna.** Safai (lock, temp, DB connection) nahi hoti; pehle TERM.`,
    `**Handler me lambi cheez karna aur sochna turant ruk jayega.** Foreground lambi command trap ko rok sakti.`],
  quiz:[
    {q:`SIGKILL aur SIGTERM me farq?`, a:`**TERM pakda ja sakta (safai kar sakta); KILL nahi pakda jaata.**`},
    {q:`Exit code 143 ka matlab?`, a:`**128 + 15: SIGTERM se mara.**`}],
  recap:`Signal numbers, TERM/INT/HUP/KILL/STOP, handlers, exit codes 128+n, trap graceful shutdown, stubborn process, pty ka mixed natija.`,
  can:[`Sahi signal chun kar process ko graceful band kar sakte hain.`,`Exit code 128+n se signal pehchan sakte hain.`] },
{ i:2, icon:'toggle', title:'systemd — units, systemctl, journalctl',
  hook:`systemd modern Linux ka PID 1 hai: services, timers aur logs sambhalta. **Seedhi baat: mere VM me PID 1 process_api hai, systemd nahi, isliye systemctl ne "System has not been booted with systemd as init system (PID 1). Can't operate." diya aur journalctl ne "No journal files were found". Maine units chalaye nahi; sirf systemd-analyze verify/security (offline) chalaya. Baaki sab theory, verify karo.**`,
  points:[
    `**Analogy:** systemd = building ka manager: kaun si dukaan (service) kab khulegi, band hui to dobara kholna, kiski baad kiski (dependency), sabka log-book (journal).`,
    `**Mera VM (asli):** systemctl status nginx aur systemctl is-active ne wahi "Can't operate" error; /lib/systemd/system me 155 .service files hain (unit files maujood, par manager nahi chal raha). Asli server par aksar chalta hai.`,
    `**Unit ke prakar (theory):** .service (program), .timer (schedule, pichhla chapter), .socket, .target (groups, multi-user.target), .mount. Unit files /lib/systemd/system (package ki) aur /etc/systemd/system (aapki, upar chalti).`,
    `**systemctl ke commands (theory):** start, stop, restart, reload, status, enable (boot par), disable, is-active, daemon-reload (unit file badli to), list-units --failed. Maine inme se koi nahi chalaya.`,
    `**Mera unit (asli, offline verify):** nodeapp.service me Type=simple, User=nodeapp, WorkingDirectory, EnvironmentFile, ExecStart=/usr/bin/node /opt/nodeapp/app.js, Restart=on-failure, RestartSec=3, NoNewPrivileges, ProtectSystem=strict, LimitNOFILE. systemd-analyze verify ne bataya: "Command /usr/bin/node is not executable: No such file or directory" kyunki mera node /opt/node22/bin/node par hai. ExecStart me poora sahi path.`,
    `**Hardening ka score (asli):** systemd-analyze security --offline=true ne mere unit ko "Overall exposure level 8.7 EXPOSED". Kuch options lagane ke baad bhi score ooncha: hardening ek list hai, ek switch nahi.`,
    `**Restart policy (theory):** Restart=on-failure (non-zero exit, signal par), always, no. RestartSec rukne ka gap; bahut jaldi crash-loop par StartLimitBurst rok deta.`,
    `**nginx ka stop dance (asli, unit file ke comment se):** ExecStop SIGQUIT (graceful); 5 s baad bhi chalu to SIGTERM; aur 5 s baad SIGKILL (KillMode=mixed). Mera signals page ka seedha upyog.`,
    `**journalctl (theory):** journalctl -u nodeapp -f (live), --since "1 hour ago", -p err, -b (is boot ka). Mere VM par "No journal files were found". Persistent journal /var/log/journal me hota (mere VM me folder hai).`,
    `**systemd vs cron (theory):** service ka restart, dependency, resource limit, logs ek jagah. Mere v128 backup/deploy scripts yahan service ya timer ban sakte.`,
    `**Seema:** systemd chala hi nahi; sab commands ke outputs ke liye verify karo. **Verify karo.**`
  ],
  code:{demo:false, src:`# My VM (PID 1 = process_api): systemd NOT running
systemctl status nginx -> System has not been booted with systemd as init system (PID 1). Can't operate.
journalctl -n 2 -> No journal files were found.
ls /lib/systemd/system | grep -c service -> 155
nodeapp.service (my file): Type=simple User=nodeapp Restart=on-failure RestartSec=3 NoNewPrivileges=true
 ProtectSystem=strict LimitNOFILE=65535 ExecStart=/usr/bin/node /opt/nodeapp/app.js
systemd-analyze verify -> nodeapp.service: Command /usr/bin/node is not executable: No such file (my node is /opt/node22/bin/node)
systemd-analyze security --offline=true -> Overall exposure level 8.7 EXPOSED
NOT run: systemctl start/enable/restart, journalctl -u, timers`, note:NOTE},
  mistakes:[
    `**ExecStart me path bina check ke likhna.** which node se asli path; verify ne yahi pakda.`,
    `**Unit file badal kar daemon-reload bhoolna.** Purana version chalta rehta (theory).`],
  quiz:[
    {q:`Unit file kahan rakhein aur badalne ke baad kya chalayein?`, a:`**/etc/systemd/system me; phir systemctl daemon-reload (theory, mera VM me systemd nahi).**`},
    {q:`Service crash ho to khud dobara kaise chale?`, a:`**Restart=on-failure (aur RestartSec) unit me.**`}],
  recap:`systemd kya, units, systemctl/journalctl (theory), mera unit aur offline verify, nginx stop dance, mera VM me systemd nahi.`,
  can:[`Ek simple service unit likh kar uska path/restart policy samjha sakte hain.`,`Bata sakte hain ki maine kya chalaya aur kya nahi.`] },
{ i:3, icon:'monitor', title:'Resource monitoring — free, df, du, vmstat, iostat, lsof',
  hook:`Server ki sehat 4 cheezon se: CPU, memory, disk, network. **Mere VM par: free -m total 8023, used 624, buff/cache 1002, available 7398, swap 0; load average 0.31 0.24 0.11 par 2 CPU; vmstat idle 92-100; iostat vda r_await 2.63 ms; df / 252G 30G 70% (inodes 3%); lsof +L1 ne 50 MB ki deleted-par-khuli file pakdi.**`,
  points:[
    `**Analogy:** gaadi ka dashboard: speedometer (CPU), fuel (disk), engine temperature (load), tyre pressure (memory).`,
    `**free (asli):** free -m: total 8023, used 624, free 6656, buff/cache 1002, available 7398, Swap 0. "free" kam dikhna kharab nahi: cache bhi use hota; asli sawal "available". /proc/meminfo me MemTotal 8216348 kB.`,
    `**Load average (asli):** uptime/ /proc/loadavg: 0.31 0.24 0.11 (1, 5, 15 min). 2 CPU par load 2 = poora bhara. Load me CPU ke intezaar wale aur D-state wale dono ginte jaate.`,
    `**vmstat (asli):** vmstat 1 3: r (chalne wale), b (blocked), si/so (swap), wa (IO wait), id (idle). Mere VM par id 92-100, wa 0-4, swap 0. Pehla row boot se ka average.`,
    `**iostat -x (asli, sysstat apt se):** vda r/s 36.49, w/s 12.36, r_await 2.63 ms, w_await 2.16 ms. %util aur await se disk dheema pakadte. (Mere VM ke boot ka average, live load nahi.)`,
    `**df aur du (asli):** df -h /: 252G size, 30G used, 13G free, 70%. df -i /: inodes 3% (439,112 of 16,777,216). du -sh: /var/log 1.5M, /etc 9.2M, /usr/bin 694M; /var 14G (ek bada folder). du -h --max-depth=1 | sort -rh se kaun bhari.`,
    `**df vs du gap (asli):** 50 MB file open rakhkar rm: lsof +L1 ne "bash 50 MB (deleted) NLINK 0" dikhaya, df me jagah nahi lauti. Gap = deleted par khuli file (mera disk-full lab me bada dikha).`,
    `**lsof (asli):** lsof -p PID se file/dir/socket; lsof +L1 deleted files; lsof -i :3000 port. /proc/PID/status me VmRSS 4112 kB, Threads 1; fds 3; ulimit -n 20000; /proc/sys/fs/file-nr: 167 0 819124.`,
    `**top (asli):** top -b -n1: Tasks 73 total, 1 running; %Cpu(s) 95.5 id; MiB Mem 8023.8 total, 6673.7 free, 1024.1 buff/cache; Swap 0. top me 'avail Mem' hi asli.`,
    `**Memory ka asli asar (asli):** python me 300 MB bytearray touch kiya: VmRSS 318,732 kB. Bina touch kiye nahi badhta (lazy allocation). PSI (/proc/pressure/cpu) me "some avg10=0.49": kernel khud batata contention.`,
    `**Seema:** OOM killer, swap thrashing, network monitoring (iftop, nload), htop maine nahi chalaye; ek VM par ek-do sample. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (2 CPU, 8 GB)
free -m : total 8023 used 624 free 6656 buff/cache 1002 available 7398 ; Swap 0
uptime  : load average 0.31 0.24 0.11 ; nproc 2
vmstat 1 3 : r 0 b 0 si 0 so 0 wa 0-4 id 92-100
iostat -x  : vda r/s 36.49 w/s 12.36 r_await 2.63 w_await 2.16 (since boot)
df -h / -> 252G 30G 13G 70% ; df -i / -> 439112 of 16777216 (3%)
du -sh /var/log 1.5M /etc 9.2M /usr/bin 694M ; /var 14G
50 MB file removed while a shell holds it: lsof +L1 -> (deleted) NLINK 0 ; df unchanged
python bytearray(300MB) touched -> VmRSS 318732 kB ; /proc/pressure/cpu some avg10=0.49
top -b -n1: 73 tasks, 95.5 id`, note:NOTE},
  mistakes:[
    `**"free" kam dikhe to ghabrana.** Linux cache use karta; available dekho.`,
    `**df aur du me gap ko bug samajhna.** Aksar deleted-par-khuli file; lsof +L1.`],
  quiz:[
    {q:`Memory me asli bachi kitni dekhne ka column?`, a:`**available (free me), jo cache bhi gin kar batata.**`},
    {q:`df me bhara par du me kam, kyun?`, a:`**Deleted file kisi process ne khuli rakhi hai (lsof +L1).**`}],
  recap:`free ka available, load average, vmstat ke columns, iostat, df/du ka gap, lsof, top, lazy allocation, PSI.`,
  can:[`free/vmstat/iostat ke columns padh sakte hain.`,`df aur du ke gap ka kaaran dhundh sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
