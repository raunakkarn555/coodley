// Stage 7.4 · Chapter c7-4-4 Processes, Services, Networking & Servers on Linux · topics 8-12
const NOTE = 'Asli maine (Ubuntu 24.04 VM, 2 CPU, 8 GB, bash 5.2, procps/psmisc/lsof/sysstat (iostat) apt se, nginx 1.24.0, node 22, tmux 3.4, OpenSSH sshd apni 127.0.0.1 par, rsync 3.2.8, logrotate, openssl self-signed cert): ps/top/nice (ek CPU par taskset se), zombie, signals (python handlers, bash trap, SIGKILL/SIGSTOP na pakad paana), free/df/du/vmstat/iostat/lsof, logrotate (create vs copytruncate), ip/ss/curl/wget/nc, ssh config/ProxyJump/ControlMaster/scp/rsync/agent forwarding/-L tunnel, nginx reverse proxy + TLS + reload + 502/504, tmux, 30 MB tmpfs par full disk (block aur inode), runaway CPU/stubborn/leak process, port 3000 kaun use kar raha hai. Mere bug/mixed: VM beech me reboot ho gaya (servers aur tmpfs gaye), kuch labs dobara chalane pade; pehla disk-fill test 100% tak nahi pahuncha (logger dheema tha) isliye dubara kiya, ENOSPC asli dd se aaya; do CPU par nice 19 ne koi farq nahi dikhaya (dono ~98%), farq sirf taskset se ek CPU par dikha (1.4% vs 97.5%); pkill -f ne mere hi parent shell ko maar diya (command line me pattern tha); pty band hone par background child jinda raha (non-interactive bash ne HUP aage nahi diya), isliye SIGHUP ka claim seemit; kill -- -pgid ke baad kuch Z (zombie) entries rahi kyunki unka parent reap nahi kar raha tha; scp pehle fail hua kyunki mere sshd config me Subsystem sftp nahi tha; apt install rsync pehle 404 (purani package list), apt-get update ke baad chala; curl https se local naam par sandbox proxy ke raste chala gaya (200 Connection Established) jab tak --noproxy lagaya nahi, aur ek baar $R me * ka shell glob ban gaya (meri galti), un dono ke natije fenke; ek unroutable-IP curl test ka rc 0 aaya (andaza nahi, claim nahi). systemd yahan PID 1 nahi hai (process_api): systemctl/journalctl/timer/restart maine chalaye nahi, sirf systemd-analyze verify/security (offline) chala; unit me /usr/bin/node likha to verify ne bataya file nahi hai kyunki mera node /opt/node22/bin/node par hai. certbot/Lets Encrypt, asli domain, ufw, htop, screen, dig/nslookup, cgroup v2 limits, OOM killer, asli VPS maine nahi chalaye; ufw ki jagah sirf iptables ka theory. Time numbers ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'columns', title:'tmux and screen for persistent sessions',
  hook:`Server par kaam karte waqt ssh toot jaye to chalti cheez na mare: tmux. **Mere test (tmux 3.4): detached session me for-loop chalaya aur capture-pane se tick1 tick2 tick3 DONE padha; ek window me 2 panes; attached client ko HUP se maara to session aur uska background job (sleep 300) jinda; screen mere VM par install nahi, nahi chalaya.**`,
  points:[
    `**Analogy:** tmux = ek kaam-ki-mez jo aap ke jaane ke baad bhi wahin rakhi rehti; wapas aakar mez par jahan chhoda wahin se.`,
    `**Basic (asli):** tmux new-session -d -s work 'bash' (detached), tmux ls = "work: 1 windows", tmux attach -t work wapas. Mere test me session bina kisi terminal ke chala.`,
    `**send-keys aur capture-pane (asli):** tmux send-keys -t work 'for i in 1 2 3; do echo tick$i; sleep 0.3; done; echo DONE' Enter; thodi der baad tmux capture-pane -t work -p me tick1 tick2 tick3 DONE. Script se tmux chalane aur dekhne ke kaam ka.`,
    `**Windows aur panes (asli):** tmux new-window -t work -n logs; tmux split-window -h; list-windows: 0:bash panes=1 aur 1:logs panes=2. Ek jagah logs, doosri jagah command.`,
    `**Connection toot jaye to (asli):** python pty se tmux attach kiya, phir us client process ko SIGHUP: list-clients "none" par has-session sahi (session jinda). Session ke andar chalaya background sleep 300 jinda mila. Server (tmux server) alag process hai, isliye client marne se kuch nahi bigadta.`,
    `**Prefix (asli):** default prefix Ctrl-b (tmux show-options -g prefix = C-b). Keys (theory): prefix d detach, prefix c new window, prefix % / " split, prefix [ scroll/copy mode.`,
    `**nohup, disown se tulna (theory):** nohup sirf HUP se bachata, wapas dekh nahi sakte; tmux me wapas attach karke live output dekh sakte, input de sakte. Mere pichhle signals page ka HUP wala mixed natija yaad rakho.`,
    `**screen (asli seema):** screen mere VM par install nahi: nahi chalaya. Theory: purana, same idea (screen -S name, Ctrl-a d, screen -r). tmux zyada aam aaj.`,
    `**Shared session (theory, maine nahi chalaya):** do log ek hi session me attach ho kar saath dekh sakte (pair debugging). Dhyan: sab same user ke haq me.`,
    `**Kab nahi (theory):** lambe chalte production service tmux me chalana galat; wo systemd jaisi service ho (restart, log). tmux interactive kaam ke liye.`,
    `**Seema:** tmux 3.4, ek VM; screen, config file (.tmux.conf), plugins nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (tmux 3.4)
tmux new-session -d -s work 'bash' ; send-keys 'for i in 1 2 3; do echo tick$i ...; echo DONE' Enter
tmux capture-pane -t work -p -> tick1 tick2 tick3 DONE
tmux new-window -t work -n logs ; split-window -h -> list-windows: 0:bash panes=1  1:logs panes=2
attached client (python pty) killed with SIGHUP:
  list-clients -> none ; has-session -> true ; background 'sleep 300' still alive
tmux show-options -g prefix -> C-b
screen: not installed (not run)`, note:NOTE},
  mistakes:[
    `**Lambi job ko bina tmux/nohup ke ssh me chalana.** Connection tootne par (aksar) mar jaati; tmux ya service.`,
    `**tmux ko production service ka replacement samajhna.** Restart/log ke liye systemd.`],
  quiz:[
    {q:`ssh toot jaye to tmux session ka kya hota hai?`, a:`**Session aur uske jobs jinde rehte (tmux server alag process); wapas attach karo (mere test).**`},
    {q:`Script se tmux session ka output kaise padhein?`, a:`**tmux capture-pane -t <session> -p.**`}],
  recap:`tmux basics, send-keys/capture-pane, windows/panes, client marne par session jinda, prefix, nohup se tulna, screen (nahi chalaya).`,
  can:[`tmux me kaam chala kar ssh tootne se bacha sakte hain.`,`tmux aur nohup ka farq bata sakte hain.`] },
{ i:9, icon:'package', title:"Practice: deploy a Node app on a VPS behind Nginx with systemd and HTTPS",
  hook:`Practice: Node app + systemd + nginx + HTTPS. **Honest: mera lab asli VPS nahi: ek Ubuntu VM jahan systemd chal nahi raha, certbot/asli domain nahi. Maine kiya: node app 127.0.0.1:3000, nginx reverse proxy 8443 par self-signed HTTPS, systemd unit file likhi aur sirf offline verify kiya (node ka path galat tha), app band par 502 phir wapas 200, SIGTERM par graceful stop, port 80 normal user ko EACCES. Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** ek naye VPS par Node app: normal user ke andar app, systemd se chalu/restart, nginx se 80/443, HTTPS cert, firewall.`,
    `**Mera lab kya tha (asli):** node 22 ka chhota app.js (/health, /slow aur JSON jo headers dikhaye), nginx 1.24 (apna config), openssl self-signed cert (lab.example.test), curl se jaanch. Systemd, certbot, asli domain, asli firewall nahi.`,
    `**Step 1 user aur folder (theory + pichhla chapter):** adduser nodeapp (nologin), /opt/nodeapp me code, /var/lib/nodeapp likhne ki jagah, secrets /etc/nodeapp.env (mode 600). Mere v126 ka non-root user wala flow.`,
    `**Step 2 app (asli):** app 127.0.0.1:3000 par bind (bahar se seedha nahi); SIGTERM par server.close karke exit ("SIGTERM: closing"). 200 curl ke baad 200 TIME_WAIT sockets, par naya bind ho gaya.`,
    `**Step 3 systemd unit (offline):** User=nodeapp, WorkingDirectory, EnvironmentFile, Restart=on-failure, RestartSec=3, NoNewPrivileges, ProtectSystem=strict, LimitNOFILE. systemd-analyze verify ne pakda: ExecStart=/usr/bin/node par file nahi (mera node /opt/node22/bin/node). Asli server par: systemctl daemon-reload, enable --now, status, journalctl -u (maine nahi chalaye).`,
    `**Step 4 nginx (asli):** upstream, proxy_pass, Host/X-Forwarded-* headers, 301 redirect, HSTS; nginx -t, HUP reload: 40/40 requests 200. Asli me 80/443 par; mere lab ports 8080/8443 hain.`,
    `**Step 5 HTTPS (self-signed asli, certbot theory):** self-signed par curl rc=60 jab tak --cacert na ho. Asli server par certbot --nginx (public domain, port 80 khula), certbot renew --dry-run. Maine certbot nahi chalaya.`,
    `**Step 6 jaanch (asli):** curl -s --cacert lab.crt https://lab.example.test:8443/x = app JSON (xfp https, xff). App band karke 502, wapas aate hi 200 bina nginx restart. /slow par 504 in 2.006 s (proxy_read_timeout 2s).`,
    `**Step 7 firewall (theory, maine nahi chalaya):** ufw allow OpenSSH, ufw allow 'Nginx Full', ufw enable (pehle SSH allow!). App port 3000 bahar mat kholo: loopback par hi rakho (mera bind test: 127.0.0.1 par bind ko VM ke IP se 000).`,
    `**Step 8 deploy flow (mera v128):** deploy.sh ka nohup wala start_app yahan systemctl restart nodeapp + health check ho jata; rollback logic wahi. Maine ye jod nahi chalaya.`,
    `**Seema:** asli VPS, systemd, certbot, domain, ufw nahi; sab ek VM me. Ye pratice-checklist hai, poore production setup ka saboot nahi. Asli judge nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab (NOT a real VPS; no systemd, no certbot, no real domain)
app.js on 127.0.0.1:3000 (SIGTERM -> server.close -> exit) ; nginx 1.24 own config :8080 -> 301, :8443 ssl -> proxy_pass
openssl self-signed lab.example.test ; curl --noproxy '*' --cacert lab.crt https://lab.example.test:8443/x -> app JSON
app down -> 502 ; app back -> 200 (no nginx restart) ; /slow -> 504 in 2.006 s
nodeapp.service verified offline: ExecStart=/usr/bin/node ... not executable (my node: /opt/node22/bin/node)
not run: systemctl enable --now, journalctl -u, certbot, ufw, real domain/VPS`, note:NOTE},
  mistakes:[
    `**App ko 0.0.0.0:3000 par khula chhodna aur nginx ke saath bhi seedha port bahar dena.** App loopback par; bahar sirf nginx.`,
    `**ufw enable karne se pehle SSH allow na karna.** Khud ko server se bahar kar dete.`],
  quiz:[
    {q:`Node app 127.0.0.1 par kyun bind karein?`, a:`**Bahar se sirf nginx ke raste; seedha 3000 par koi na pahunche.**`},
    {q:`Mere lab me kya asli nahi tha?`, a:`**Asli VPS, systemd chalna, certbot/domain, ufw: sab nahi chalaye.**`}],
  recap:`User/folder, loopback app, systemd unit (offline verify), nginx proxy + HTTPS, 502 aur recovery, firewall (nahi chalaya), deploy flow, seema.`,
  can:[`Node app ke liye systemd + nginx + HTTPS ka checklist bana sakte hain.`,`Bata sakte hain kaun sa hissa maine asli chalaya aur kaun sa nahi.`] },
{ i:10, icon:'warn', title:"Practice: simulate a full disk and a runaway process, then diagnose and fix both",
  hook:`Do aam raat ke 3 baje ki aag: disk full aur CPU/memory bhukhi process. **Mera lab: 30 MB tmpfs par logger ne ~27 MB bhara; galat fix (rm chalte writer ke saath) se df 99% par du sirf 1.1 MB; sahi fix (writer ke /proc fd se truncate) se 11%; dd se 100% par "No space left on device"; inodes khatam (nr_inodes=2000) par bhi 17% space par ENOSPC; do busy loops top me 100%/90.9%; TERM ignore karne wali process KILL se gayi; leak ulimit -v par MemoryError. Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** disk full aur runaway process banao, dono ka diagnosis aur fix karo.`,
    `**Lab (asli):** 30 MB tmpfs (nr_inodes=2000) /tmp/lxp/small par mount, ek python logger bina rukawat log likhta. 12 s me 27 MB (88%).`,
    `**Disk full ka symptom (asli):** dd ne 28 MB zero se tmpfs ko 100% (Avail 0) kiya; phir echo y > file ne "No space left on device" (rc 1). Bahut apps tab ajeeb tarah fail (db, login, editors).`,
    `**Diagnose (asli):** df -h (kaun sa mount), df -i (inode), du -sh * | sort -rh (kaun bhari), find -size +1M. Mere lab me logs/app.log sabse bhari. Pehle df -i bhi: ENOSPC inode se bhi aata.`,
    `**Galat fix (asli, mera sabse zaroori tajurba):** logger ke chalte rm app.log: df 99% used 30M par du kehta sirf 1.1M (lsof +L1: python3 172 "app.log (deleted)" 30,059,354 bytes). Jagah tab lautti jab file khuli rehna band ho.`,
    `**Sahi fix (asli):** ls -l /proc/PID/fd me deleted fd 3; : > /proc/PID/fd/3 se truncate: used 3.2M (11%); writer band hone par 1.1M (4%). Permanent: logrotate (copytruncate), app me log limit. Pehle rm nahi: truncate (: > file) ya writer ko restart.`,
    `**Inode khatam (asli):** nr_inodes=2000 par ek loop me touch: 1994 vi file par "No space left on device"; space use 17%, inode use 100%. dd ne bhi failed. find data -name 's*' -delete se inode 1%. Kaaran: lakhon chhoti files (session, mail queue, cache).`,
    `**Runaway CPU (asli):** do python busy loops: top -b -n1 -o %CPU ne 100.0% aur 90.9%, "%Cpu(s): 100.0 us"; ps -eo pid,pcpu,etimes,args --sort=-pcpu ne unhi ko upar; load average dheere badhta (3 s me 0.16). renice sirf priority; kill -TERM se python gayi.`,
    `**Stubborn process (asli):** TERM ignore karne wali python ne kill -TERM ke baad bhi "ignoring TERM" kaha; kill -KILL ("Killed") se gayi. Pehle TERM, phir KILL. Pehle dekho kya hai (pid, user, args) phir maaro.`,
    `**Memory leak ka rok (asli):** (ulimit -v 400000; python3 leak) ne MemoryError (exit rc=1); timeout 2 python3 loop ne rc=124. Production me asli rok systemd MemoryMax / cgroup (theory, mere VM me cgroup v2 nahi: nahi chalaya). OOM killer nahi chalaya.`,
    `**Roknay ke upay (theory):** logrotate + disk alert (df > 80%), du/ncdu job, process ke liye systemd limits, monitoring. **Seema:** tmpfs lab, ext4 ka reserved-block aur real disk-full ka asar nahi dekha; ek VM me ek-ek run. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: 30 MB tmpfs (nr_inodes=2000)
logger.py (no sleep to speak of) -> 27 MB in ~12 s (88%) ; dd to the rest -> 100%, Avail 0
echo y > file -> No space left on device
rm app.log while logger runs: df 99% used 30M ; du -sh = 1.1M ; lsof +L1: python3 172 app.log (deleted)
: > /proc/172/fd/3 -> used 3.2M (11%) ; writer stopped -> 1.1M (4%)
nr_inodes=2000: touch failed at file 1994 -> space 17%, inode 100% ; find -delete -> inode 1%
two busy loops: top 100.0% / 90.9% ; kill -TERM -> gone ; stubborn (ignores TERM) -> kill -KILL
ulimit -v 400000 leak -> MemoryError rc=1 ; timeout 2 -> rc=124
cgroup v2 / OOM killer: not run`, note:NOTE},
  mistakes:[
    `**Bhare log ko chalte process ke saath rm kar dena.** Jagah nahi lautti; truncate ya process restart.`,
    `**Disk full me sirf df -h dekhna.** df -i bhi (inode), aur df/du gap me lsof +L1.`],
  quiz:[
    {q:`rm ke baad bhi disk 99% kyun?`, a:`**Writer ne file khuli rakhi (deleted); truncate via /proc/PID/fd ya process restart.**`},
    {q:`Space 17% par bhi "No space left" kyun aa sakta hai?`, a:`**Inodes khatam (df -i 100%); mere tmpfs lab me 1994 files ke baad.**`}],
  recap:`Full disk ka symptom, df/df -i/du, rm-while-open ka jaal aur sahi fix, inode exhaustion, runaway CPU, stubborn process, ulimit/timeout, cgroup (nahi chalaya).`,
  can:[`Disk full ko df/df -i/du/lsof se diagnose karke theek kar sakte hain.`,`Runaway process ko pehchan kar safely band kar sakte hain.`] },
{ i:11, icon:'help', title:"Interview: A server is running slow — which commands do you run first?",
  hook:`Jawab ka dhancha: pehle load samjho, phir CPU, memory, disk, network me se kaun. Ye "mera tareeka, naapi hui cheez nahi" wala page hai; outputs mere VM ke. **Mere VM par: load 0.31/0.24/0.11 (2 CPU), free available 7398 MB, vmstat wa 0-4, iostat await ~2.6 ms, df 70%, ss timewait 200 (curl ke baad).**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** ye interview-jawab ka dhancha mera; outputs mere Ubuntu VM ke (alag server par alag).`,
    `**Step 0 sawal:** "Kab se? kya badla? sab users ya ek? ek jagah ya sab?" Kuch badla (deploy, traffic) to wahi pehle.`,
    `**Step 1 uptime:** uptime = load average 0.31 0.24 0.11 (1/5/15). Load ko CPU ginti se tulo: mere 2 CPU par 2.0 poora bhar. 15 min se zyada 1 min = abhi badh raha.`,
    `**Step 2 top/ps:** top -b -n1 ya ps -eo pid,pcpu,pmem,etimes,args --sort=-pcpu. Mere lab me busy loop 100% sabse upar. Dekho: kaun, kab se.`,
    `**Step 3 memory:** free -m (available dekho, free nahi): mera available 7398 of 8023; swap 0. vmstat 1: si/so (swap) aur r column. OOM ke liye dmesg ya journal (mere VM par dmesg me EXT4 lines hi).`,
    `**Step 4 disk:** df -h aur df -i (mera 70%, inode 3%); iostat -x 1 (await, %util: mera r_await 2.63 ms); vmstat me wa (IO wait: mera 0-4). du --max-depth se bhari folder; lsof +L1 agar df/du mel nahi khata.`,
    `**Step 5 network:** ss -s (mera TCP 215, timewait 200), ss -ltnp (kaun sun raha), curl -w timing (connect/ttfb: mera ttfb 0.000847 s local), ping/traceroute (theory). DNS dheema? getent/dig (dig mere VM par nahi).`,
    `**Step 6 logs:** tail -f/ journalctl -u app -f (systemd par), nginx error.log ("upstream timed out" mera 504). Error ki laher dhundhne ke liye grep/awk (v127).`,
    `**Step 7 kaaran se fix:** runaway process: TERM phir KILL; disk full: truncate/logrotate; connections: pooler (v125); traffic spike: scale. Fix ke baad dobara same commands se saabit.`,
    `**USE method (theory):** har resource par Utilization, Saturation, Errors dekho. Mere commands isi mapping me: load/vmstat r (saturation), iostat %util, ss/dmesg errors.`,
    `**Seema:** shant VM ke outputs; slow server ka asli sankat (OOM, swap thrash, disk fail) maine nahi chalaya. Asli interviewer nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My answer skeleton + outputs from my idle VM
uptime -> load average 0.31 0.24 0.11 (2 CPU)
top -b -n1 -o %CPU ; ps -eo pid,pcpu,pmem,etimes,args --sort=-pcpu
free -m -> available 7398 of 8023, Swap 0 ; vmstat 1 3 -> wa 0-4, si/so 0
df -h / -> 70% ; df -i / -> 3% ; iostat -x -> vda r_await 2.63 ms w_await 2.16 ms
ss -s -> TCP 215 (timewait 200) ; curl -w ttfb=0.000847 total=0.000881
lsof +L1 for df/du gap ; nginx error.log "upstream timed out" (my 504)
(my way of answering, not a measured interview result; idle VM, no real slowdown)`, note:NOTE},
  mistakes:[
    `**Seedha restart kar dena bina dekhe.** Saboot aur kaaran chhut jaate; pehle uptime/top/free/df.`,
    `**Sirf CPU dekhna.** Disk wait, memory, network, inode bhi; USE method.`],
  quiz:[
    {q:`Pehla command kaun sa aur kya batata?`, a:`**uptime: load average (1/5/15 min); CPU ginti se tulna.**`},
    {q:`free me kaunsa column dekhein?`, a:`**available (cache ko bhi gin kar asli bachi memory).**`}],
  recap:`Sawal, uptime, top/ps, free/vmstat, df/iostat, ss/curl, logs, kaaran se fix, USE method, mera tareeka.`,
  can:[`Slow server par 6-7 commands ka kram aur uska reason bata sakte hain.`,`Load average ko CPU ginti se jod kar padh sakte hain.`] },
{ i:12, icon:'search', title:"Interview: How do you find which process is using port 3000 and stop it?",
  hook:`Seedha: ss ya lsof se PID, dekho kya hai, TERM se roko. Ye "mera tareeka, naapi hui cheez nahi" wala page hai. **Mere test: ss -ltnp 'sport = :3000' ne node pid=351, lsof -i :3000 -sTCP:LISTEN aur fuser -v 3000/tcp ne wahi; EADDRINUSE; kill -TERM par app ne "SIGTERM: closing" ke saath band kiya; 200 curl ke baad 200 TIME_WAIT par naya bind ho gaya; normal user ko port 80 par EACCES.**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha mera; outputs mere VM ke.`,
    `**30 second jawab:** "ss -ltnp | grep :3000 ya lsof -i :3000 se PID; ps se dekhta kya hai; kill PID (TERM); na maane to kill -9; phir ss se khali confirm."`,
    `**ss (asli):** ss -ltnp 'sport = :3000' = LISTEN 0 511 127.0.0.1:3000 users:(("node",pid=351,fd=21)). -l listening, -t tcp, -n numeric, -p process (root chahiye).`,
    `**lsof aur fuser (asli):** lsof -i :3000 -sTCP:LISTEN = node 351 root 21u IPv4 TCP localhost:3000 (LISTEN). fuser -v 3000/tcp = root 351 F.... node. lsof -t -i :3000 -sTCP:LISTEN sirf PID deta (script ke liye).`,
    `**Dekhna ki wo kya hai (asli):** ps -o pid,user,etime,args -p 351 = "node app.js" (00:01 chalu); ls -l /proc/351/cwd = /tmp/lxp/ng. Galat process na maaro: user, command, kab se chalu.`,
    `**Error ka saboot (asli):** doosra node server 3000 par: "EADDRINUSE listen EADDRINUSE: address already in use 127.0.0.1:3000".`,
    `**Roknay ka tareeka (asli):** kill -TERM 351: app ne "SIGTERM: closing" likha aur band (ss me ab koi listener nahi). Pehle TERM (graceful), phir -KILL (mera signals page). Ek-line: kill $(lsof -t -i :3000 -sTCP:LISTEN); fuser -k 3000/tcp (theory, sirf pehla tested).`,
    `**TIME_WAIT (asli):** 200 curl ke baad ss ne 200 TIME_WAIT :3000 par dikhaye; app band karke naya node bind hua (rebind ok). Port "busy" dikhe aur sirf TIME_WAIT ho to aam taur par bind chal jaata (SO_REUSEADDR; node ka default; theory baaki).`,
    `**Privileged port (asli):** nobody se port 80 par "EACCES permission denied"; ip_unprivileged_port_start = 1024. Isliye app 3000 par, nginx 80/443 par.`,
    `**Follow-ups (theory, maine nahi chalaya):** process docker container ka ho to docker ps (port map), docker-proxy; 0.0.0.0 vs 127.0.0.1 (mera ss me 127.0.0.1); systemd service ho to kill nahi, systemctl stop (warna restart ho jayegi).`,
    `**Seema:** ek VM, node app; docker/IPv6 nahi (IPv6 kernel me band). Asli interviewer nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My answer skeleton + my VM outputs
ss -ltnp 'sport = :3000' -> LISTEN 0 511 127.0.0.1:3000 users:(("node",pid=351,fd=21))
lsof -i :3000 -sTCP:LISTEN -> node 351 root 21u IPv4 TCP localhost:3000 (LISTEN)
fuser -v 3000/tcp -> root 351 F.... node ; lsof -t -i :3000 -sTCP:LISTEN -> 351
ps -o pid,user,etime,args -p 351 -> node app.js ; /proc/351/cwd -> /tmp/lxp/ng
second node on 3000 -> EADDRINUSE ; kill -TERM 351 -> "SIGTERM: closing", port free
200 curl -> 200 TIME_WAIT on :3000 ; rebind ok ; nobody on port 80 -> EACCES
(my way of answering, not a measured interview result)`, note:NOTE},
  mistakes:[
    `**PID dekhe bina kill -9.** Galat process ya service jo restart ho jaye; pehle ps se dekho, TERM se roko.`,
    `**Systemd service ko seedha kill karna.** Restart=on-failure se wapas aa jaati; systemctl stop (theory).`],
  quiz:[
    {q:`Port 3000 par kaun hai, ek command?`, a:`**ss -ltnp 'sport = :3000' ya lsof -i :3000 -sTCP:LISTEN.**`},
    {q:`Process ko kaise roko?`, a:`**Pehle kill -TERM PID (graceful), na maane to kill -KILL; phir ss se confirm.**`}],
  recap:`ss/lsof/fuser se PID, ps aur /proc se pehchan, EADDRINUSE, TERM phir KILL, TIME_WAIT, privileged port, follow-ups, mera tareeka.`,
  can:[`Port se process dhundh kar safely band kar sakte hain.`,`TIME_WAIT aur EADDRINUSE ka farq samjha sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
