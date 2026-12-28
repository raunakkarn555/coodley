// Stage 7.4 · Chapter c7-4-4 Processes, Services, Networking & Servers on Linux · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04 VM, 2 CPU, 8 GB, bash 5.2, procps/psmisc/lsof/sysstat (iostat) apt se, nginx 1.24.0, node 22, tmux 3.4, OpenSSH sshd apni 127.0.0.1 par, rsync 3.2.8, logrotate, openssl self-signed cert): ps/top/nice (ek CPU par taskset se), zombie, signals (python handlers, bash trap, SIGKILL/SIGSTOP na pakad paana), free/df/du/vmstat/iostat/lsof, logrotate (create vs copytruncate), ip/ss/curl/wget/nc, ssh config/ProxyJump/ControlMaster/scp/rsync/agent forwarding/-L tunnel, nginx reverse proxy + TLS + reload + 502/504, tmux, 30 MB tmpfs par full disk (block aur inode), runaway CPU/stubborn/leak process, port 3000 kaun use kar raha hai. Mere bug/mixed: VM beech me reboot ho gaya (servers aur tmpfs gaye), kuch labs dobara chalane pade; pehla disk-fill test 100% tak nahi pahuncha (logger dheema tha) isliye dubara kiya, ENOSPC asli dd se aaya; do CPU par nice 19 ne koi farq nahi dikhaya (dono ~98%), farq sirf taskset se ek CPU par dikha (1.4% vs 97.5%); pkill -f ne mere hi parent shell ko maar diya (command line me pattern tha); pty band hone par background child jinda raha (non-interactive bash ne HUP aage nahi diya), isliye SIGHUP ka claim seemit; kill -- -pgid ke baad kuch Z (zombie) entries rahi kyunki unka parent reap nahi kar raha tha; scp pehle fail hua kyunki mere sshd config me Subsystem sftp nahi tha; apt install rsync pehle 404 (purani package list), apt-get update ke baad chala; curl https se local naam par sandbox proxy ke raste chala gaya (200 Connection Established) jab tak --noproxy lagaya nahi, aur ek baar $R me * ka shell glob ban gaya (meri galti), un dono ke natije fenke; ek unroutable-IP curl test ka rc 0 aaya (andaza nahi, claim nahi). systemd yahan PID 1 nahi hai (process_api): systemctl/journalctl/timer/restart maine chalaye nahi, sirf systemd-analyze verify/security (offline) chala; unit me /usr/bin/node likha to verify ne bataya file nahi hai kyunki mera node /opt/node22/bin/node par hai. certbot/Lets Encrypt, asli domain, ufw, htop, screen, dig/nslookup, cgroup v2 limits, OOM killer, asli VPS maine nahi chalaye; ufw ki jagah sirf iptables ka theory. Time numbers ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'scroll', title:'Logs — /var/log, journalctl, logrotate',
  hook:`Server jo bhi karta/bigadta, log me likhta. **Mere VM par /var/log me alternatives.log, apt, bootstrap.log, btmp, dpkg.log (727,150 bytes), nginx, postgresql, redis, wtmp jaisi cheezein; syslog/auth.log nahi (rsyslog nahi); journalctl "No journal files were found". logrotate lab: create mode me writer rotate ki hui file me likhta raha, copytruncate me nayi file me; rotate 3 ne max 3 purani rakhi.**`,
  points:[
    `**Analogy:** log = dukaan ka roznamcha. logrotate = mahine ke baad purana register almari me, naya register shuru.`,
    `**/var/log (asli):** mere VM par: alternatives.log, apt/, bootstrap.log, btmp, dpkg.log, faillog, journal/, lastlog, nginx/, postgresql/, private/, rabbitmq/, redis/, sysstat/, wtmp. Kaun si file kis cheez ka: apt/history.log (install history, 76,346 bytes), dpkg.log, wtmp (login history), btmp (failed logins, 0660).`,
    `**Syslog/auth.log nahi (asli):** mere VM me /var/log/syslog aur /var/log/auth.log nahi hain (rsyslog install nahi). Asli Ubuntu server par aksar hote; ssh ke failed logins wahan auth.log me. Mere ssh logs maine sshd -E se alag file me liye.`,
    `**journalctl (asli + theory):** mere VM par "No journal files were found" (systemd nahi chal raha). Asli server par: journalctl -u nginx -f, --since, -p err, -b. dmesg alag: kernel ring buffer, mere VM par dmesg -T ne boot ki EXT4 lines dikhayi.`,
    `**Log dhundhne ke tareeke (asli):** tail -f, grep -i error, less +F; mere v127 ke grep/awk yahin kaam aate. dpkg.log ke aakhri lines se pata chala kab sysstat install hua.`,
    `**logrotate ka config (asli):** pattern { size 50k; rotate 3; compress; delaycompress; missingok; notifempty; copytruncate }. Mere 145,893-byte app.log par logrotate -d (dry-run) ne "log needs rotating" kaha.`,
    `**Rotate ka natija (asli):** logrotate -s state conf ke baad app.log 0 byte aur app.log.1 145,893 bytes. Kai baar chalane par app.log.1 plain text, app.log.2.gz aur app.log.3.gz (gzip data); rotate 3 ki wajah se purani teen hi. delaycompress se sabse nayi purani file abhi compress nahi.`,
    `**create vs copytruncate (asli, mera python writer khula rakh kar):** create: file ka naam badal kar nayi file banti: writer purani (rotated) file me likhta raha ("AFTER-ROTATE" .1 me aaya, naye log me nahi) aur inode badla. copytruncate: wahi inode, copy karke truncate: "AFTER-ROTATE" naye log me. Isliye bina signal ke reload na karne wale app ke liye copytruncate (khatra: copy aur truncate ke beech ki lines kho sakti, theory).`,
    `**Sahi tareeka (theory):** app ko reopen ka signal (postrotate me kill -HUP / nginx -s reopen) ya app khud log reopen kare. Mere nginx page me HUP se reload.`,
    `**/etc/logrotate.d (asli):** mere VM me alternatives, apt, btmp, dpkg, nginx. apt ke liye: rotate 12, monthly, compress, missingok, notifempty. logrotate cron/timer se chalta (mere VM me wo daemon nahi).`,
    `**Seema:** rsyslog/journald ka asli output nahi dekha; cron se logrotate ka automatic chalna nahi dekha. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run
ls /var/log: alternatives.log apt bootstrap.log btmp dpkg.log faillog journal lastlog nginx postgresql private rabbitmq redis sysstat wtmp
/var/log/syslog, /var/log/auth.log -> No such file ; journalctl -> No journal files were found
logrotate conf: size 50k, rotate 3, compress, delaycompress, missingok, notifempty, copytruncate
app.log 145893 bytes: logrotate -d -> log needs rotating ; real run -> app.log 0 + app.log.1 145893
after more runs: app.log.1 (plain), app.log.2.gz, app.log.3.gz (max 3)
create mode: writer kept writing to rotated file (.1 has AFTER-ROTATE, new log no)
copytruncate mode: same inode, new log has AFTER-ROTATE`, note:NOTE},
  mistakes:[
    `**Log rotate karna par app ko batana nahi.** App purani file me likhta rahega aur disk bharta rahega.`,
    `**Logs ko bina size limit ke chhod dena.** Disk full ka sabse aam kaaran; logrotate ya journald limit.`],
  quiz:[
    {q:`create aur copytruncate me writer ka kya hua mere test me?`, a:`**create me writer rotated file me likhta raha; copytruncate me wahi file truncate hui aur naya data naye log me aaya.**`},
    {q:`Syslog/auth.log mere VM me kyun nahi?`, a:`**rsyslog install nahi (aur systemd journal bhi nahi chal raha).**`}],
  recap:`/var/log ki cheezein, syslog/journal ka mera haal, logrotate config, rotate ka natija, create vs copytruncate, sahi reopen tareeka.`,
  can:[`logrotate ka config likh kar rotate/compress samjha sakte hain.`,`create vs copytruncate ka farq asli natije ke saath bata sakte hain.`] },
{ i:5, icon:'globe', title:'Networking commands — ip, ss, curl, wget, nc, ufw',
  hook:`Network ki "pehli jaanch" ke commands. **Mere VM par eth0 192.0.2.2/24, default route 192.0.2.1; 127.0.0.1 par bind hui app 3000 us VM ke apne IP se bhi nahi mili (curl code 000) par 0.0.0.0 par bind 3001 mili (200); curl ne code=200, connect 0.000084, total 0.000881 s diya; band port par rc 7, 404 par -f se rc 22; ufw maine nahi chalaya.**`,
  points:[
    `**Analogy:** ip = ghar ka pata aur rasta, ss = kaun se darwaze khule aur kaun andar, curl/wget = darwaze par dastak, nc = seedha dhaaga (do taraf baat).`,
    `**ip (asli):** ip -br addr: lo 127.0.0.1/8, eth0 192.0.2.2/24 (UP). ip route: default via 192.0.2.1 dev eth0; 192.0.2.0/24 dev eth0. ip -s link se RX/TX bytes (lo par RX 3,626,629 bytes, 2,496 packets, 0 errors). ifconfig purana.`,
    `**ss (asli):** ss -ltnp: LISTEN sockets, port, kaun si process (users:...). Mere VM par kuch listeners 127.0.0.1 par (meri harness ki), ek 0.0.0.0:2024. ss -s summary: TCP 215, estab 12, timewait 200 (200 curl ke baad).`,
    `**Bind ka jaal (asli):** python http.server 127.0.0.1:3000 aur 0.0.0.0:3001. VM ke apne IP 192.0.2.2 se: 3000 -> http 000 (connect nahi hua), 3001 -> 200. 127.0.0.1 par bind = sirf isi machine se. Bahar se chahiye to 0.0.0.0 par (aur firewall theek).`,
    `**curl (asli):** curl -sI se headers (HTTP/1.0 200 OK, Server: SimpleHTTP/0.6 Python/3.13.18). -w se timing: code=200 dns=0.000015 connect=0.000084 ttfb=0.000847 total=0.000881 size=461. 404: code 404. -v me > GET / HTTP/1.1, > Host: 127.0.0.1:3000, < HTTP/1.0 200 OK.`,
    `**curl ke exit codes (asli):** band port par rc=7 (couldn't connect); -f ke saath 404 par rc=22. -m se timeout (28 theory; mera ek unroutable IP test ka rc 0 aaya, isliye us par claim nahi). POST ek simple http.server ko: 501 (wo POST nahi samajhta).`,
    `**Sandbox proxy ka jaal (asli):** mere session me curl ka https local naam (lab.example.test) par bhi sandbox proxy ke raste gaya ("HTTP/1.1 200 Connection Established" aur timeouts) jab tak --noproxy '*' nahi lagaya. Ye sirf mere sandbox ki baat hai par seekh: env ke HTTPS_PROXY/NO_PROXY dekho jab local request ajeeb fail ho.`,
    `**wget (asli):** wget -q -O - ne body; --spider 404 par rc=8. Download aur resume ke liye; script me curl zyada aam.`,
    `**nc (asli, OpenBSD netcat 1.226):** nc -l -p 4000 listener me "hello via nc" aaya. nc -zv 127.0.0.1 3000 = succeeded; 3998 = Connection refused. Bina nc ke bash: exec 3<>/dev/tcp/127.0.0.1/3000 se open/closed jaanch.`,
    `**DNS aur ufw (asli + theory):** /etc/resolv.conf me nameserver 8.8.8.8; getent hosts localhost = 127.0.0.1. dig/nslookup mere VM par nahi. ufw (simple firewall: ufw allow 22, ufw enable) maine nahi chalaya: ye host ke iptables badalta; mera iptables ka kaam pichhle chapters me netns me tha. Theory: default deny incoming; SSH allow karke hi enable.`,
    `**Seema:** ek VM; ufw/iptables ka asli run nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run
ip -br addr: lo 127.0.0.1/8 | eth0 192.0.2.2/24 ; ip route: default via 192.0.2.1 dev eth0
python http.server --bind 127.0.0.1 3000 ; --bind 0.0.0.0 3001
curl via 192.0.2.2: 3000 -> 000 (refused) ; 3001 -> 200 ; via 127.0.0.1: 3000 -> 200
curl -w: code=200 dns=0.000015 connect=0.000084 ttfb=0.000847 total=0.000881 size=461
closed port rc=7 ; curl -f 404 rc=22 ; wget --spider 404 rc=8 ; POST to http.server -> 501
nc -zv 127.0.0.1 3000 -> succeeded ; 3998 -> Connection refused
resolv.conf: nameserver 8.8.8.8 ; dig/nslookup/ufw: not run
curl https to local name went via sandbox proxy until --noproxy '*'`, note:NOTE},
  mistakes:[
    `**App ko 127.0.0.1 par bind karke bahar se na milne par firewall ko dosh dena.** Pehle ss -ltn se bind address dekho.`,
    `**curl ke HTTP code ko hi poori kahani maan lena.** Timing aur exit code (7, 22, 28) bhi dekho.`],
  quiz:[
    {q:`App 127.0.0.1 par sunti hai to bahar se kyun nahi milti?`, a:`**127.0.0.1 sirf isi machine ka loopback; 0.0.0.0 ya asli IP par bind karna padta (mera test).**`},
    {q:`curl band port par kaun sa exit code?`, a:`**7 (couldn't connect).**`}],
  recap:`ip, ss, bind ka jaal, curl timing aur exit codes, wget, nc, /dev/tcp, DNS, ufw (nahi chalaya), sandbox proxy ka jaal.`,
  can:[`ip/ss/curl se pehli network jaanch kar sakte hain.`,`Bind address ka asar samjha sakte hain.`] },
{ i:6, icon:'lock', title:'SSH deep dive — config file, agent forwarding, scp, rsync',
  hook:`ssh sirf login nahi: config, jump, tunnel, copy. **Mere test (apne sshd 127.0.0.1 par): ssh_config alias web1; ProxyJump se do hop (har hop par 1 login log); ControlMaster se 5 connections 1.128 s ke bajaay 0.046 s; rsync dobara chalaya to 0 files; 20 MB me 1 byte badli to rsync ne ~22 KB bheja; -A se agent socket aaya, bina -A ke nahi; ek 1-byte badli file rsync ne size+mtime same hone par skip kar di jab tak -c nahi.**`,
  points:[
    `**Analogy:** ssh config = contact book (naam se pukaro), ProxyJump = darbaan ke raste andar, agent forwarding = chaabi ka sampark-saadhan (chaabi nahi, sirf haath), rsync = sirf badla hua saman bhejna.`,
    `**Config alias (asli):** Host web1 / HostName 127.0.0.1 / Port 2231 / User / IdentityFile / IdentitiesOnly yes. ssh -F config web1 'id -un' = lxdeploy. ssh -G web1 se asli effective settings (user lxdeploy, hostname, port 2231, serveraliveinterval 30).`,
    `**ProxyJump (asli):** Host app1 par ProxyJump web1: ek command me do hop. Mere sshd logs me dono par "Accepted publickey" 1-1. Private key sirf laptop par rahi.`,
    `**ControlMaster (asli):** ControlMaster auto, ControlPath, ControlPersist 30s: 5 baar ssh true bina multiplex 1.128 s, multiplex ke saath 0.046 s (ek run, andaza). Baar-baar ssh/scp/rsync ke liye tez.`,
    `**scp (asli):** scp ne note.txt bheji ("hello"). Mixed: pehli koshish "scp: Connection closed" kyunki mere lab sshd config me Subsystem sftp nahi tha (naye scp SFTP protocol use karte); line jodne par chala. scp -r ne folder bana kar 50 files + note (51 entries).`,
    `**rsync (asli, 3.2.8):** pehli baar 51 files, 1,000,006 bytes; bina badlav dobara 0 files, 0 bytes; sirf badli file bheji. Trailing slash: rsync src host:dir/ folder src banata; src/ uski contents. -n --delete -v ne "deleting f1" dikhaya (dry-run: pehle yahi).`,
    `**Delta (asli):** 20,000,000-byte file me 1 byte badli: rsync ne Literal data 4,472 bytes, Matched data 19,995,528 bytes, total sent 22,464 bytes. scp poori file bhejta (theory; mera time 0.112 s local par).`,
    `**rsync ka jaal (asli, mixed):** file ka content badla par size aur mtime wahi (second ke andar) to rsync -a ne use skip kiya (mere local test me files differ rahi); rsync -c (checksum) ne bheji. Backup me mtime par bharosa karna sahi nahi hota hamesha.`,
    `**Agent forwarding (asli):** ssh-agent + ssh-add; ssh -A web1: SSH_AUTH_SOCK=/tmp/ssh-.../agent.N, ssh-add -l ne laptop key dikhayi. Bina -A: SSH_AUTH_SOCK unset. Socket ka owner lxdeploy (par us server ka root use dekh/istemal kar sakta: theory, risk). Sirf bharose ke server par; behtar ProxyJump.`,
    `**Tunnel (asli):** ssh -f -N -L 3056:127.0.0.1:3055 web1 ke baad curl 127.0.0.1:3056 = http 200.`,
    `**Host key badla (asli):** known_hosts me galat key ke saath "WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!" aur "Host key verification failed". Ise -o StrictHostKeyChecking=no se chup mat karo: sahi wajah ho to hi known_hosts se purani line hatao. **Seema:** sab 127.0.0.1 par apne sshd se; asli internet host nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: 2 own sshd on 127.0.0.1 (2231, 2232), throwaway user, keys ed25519
Host web1: HostName 127.0.0.1 Port 2231 User lxdeploy IdentityFile k_laptop IdentitiesOnly yes
Host app1: ProxyJump web1 -> one command, "Accepted publickey" 1 at each hop
5 x ssh true: no multiplex 1.128 s ; ControlMaster 0.046 s
scp without Subsystem sftp -> "scp: Connection closed" ; after adding it -> ok
rsync -a first: 51 files 1,000,006 bytes ; again: 0 files ; --delete -n: "deleting f1"
20 MB, 1 byte changed: Literal data 4,472 | Matched data 19,995,528 | Total bytes sent 22,464
same size+mtime but different content: rsync -a skipped ; rsync -a -c sent it
ssh -A: SSH_AUTH_SOCK set, ssh-add -l shows key ; no -A: unset
ssh -L 3056:127.0.0.1:3055 -> curl 3056 -> 200 ; changed host key -> REMOTE HOST IDENTIFICATION HAS CHANGED`, note:NOTE},
  mistakes:[
    `**Agent forwarding har server par on rakhna.** Us server ka root aapke agent se ghus sakta; ProxyJump behtar.`,
    `**rsync se mtime ke bharose backup lena.** Same size+mtime par badli file skip ho sakti; -c ya hash.`],
  quiz:[
    {q:`ProxyJump aur agent forwarding me kaun surakshit?`, a:`**ProxyJump (chaabi darbaan tak nahi jaati); agent forwarding me server ka root agent istemal kar sakta.**`},
    {q:`rsync dobara chalane par kam data kyun bhejta?`, a:`**Sirf badli files/blocks (size+mtime ya delta); mere test: 0 files, aur 20 MB me ~22 KB.**`}],
  recap:`Config alias, ProxyJump, ControlMaster, scp ka sftp subsystem, rsync trailing slash/delta/-c jaal, agent forwarding, tunnel, host key warning.`,
  can:[`~/.ssh/config se alias, jump aur multiplexing laga sakte hain.`,`rsync ke delta aur skip ke jaal samjha sakte hain.`] },
{ i:7, icon:'shield', title:'Nginx as reverse proxy with SSL via certbot',
  hook:`Nginx bahar ka darwaza: HTTPS le kar andar ke app ko bhejta. **Mera lab (nginx 1.24.0, node app 127.0.0.1:3000, self-signed cert, ports 8080/8443): 301 redirect, XFF "1.2.3.4, 127.0.0.1", HSTS header, TLS 1.2 aur 1.3, app band par 502 (error log "connect() failed (111: Connection refused)"), app 3 s lage aur proxy_read_timeout 2s par 504 in 2.006 s, HUP se reload par 40/40 requests 200. certbot/Let's Encrypt maine nahi chalaya.**`,
  points:[
    `**Analogy:** nginx = hotel ka reception: bahar se aaye mehmaan (HTTPS) ko le kar andar ke asli kamre (app) tak pahunchata, kamre band ho to "maaf kijiye" (502).`,
    `**Config (asli):** upstream node_app { server 127.0.0.1:3000; keepalive 8; }; server listen 8443 ssl; ssl_certificate/key; location / { proxy_pass http://node_app; proxy_http_version 1.1; proxy_set_header Host $host; X-Forwarded-For $proxy_add_x_forwarded_for; X-Forwarded-Proto $scheme; proxy_read_timeout 2s; }. nginx -t ne "syntax is ok".`,
    `**HTTP se HTTPS (asli):** listen 8080 par return 301 https://$host:8443$request_uri: curl ne 301 -> https://lab.example.test:8443/a?b=1 (query bachi).`,
    `**Self-signed cert (asli):** openssl req -x509 -newkey rsa:2048 -nodes -days 30 -addext subjectAltName=DNS:lab.example.test. --cacert ke bina curl rc=60 (cert bharose ka nahi); --cacert lab.crt se chala. IP se (127.0.0.1) pukarne par rc=60 naam mismatch. Key file mode 0600.`,
    `**Headers jo app dekhti (asli):** mere node app ne dekha: host lab.example.test, xfp https, remote 127.0.0.1 (nginx ka IP), xff "1.2.3.4, 127.0.0.1". Seedha app par xff null. Dhyan: client ka bheja X-Forwarded-For bhi rakh kar aage jodta: client use jhootha bhej sakta, isliye bharose wali sirf aakhri jodi gayi entry.`,
    `**HSTS (asli):** add_header Strict-Transport-Security "max-age=31536000" always: curl -I me dikha. Galat cert par browser ruk jaata, isliye pehle chhoti max-age.`,
    `**TLS (asli):** openssl s_client: TLSv1.3 TLS_AES_256_GCM_SHA384 aur -tls1_2 ne ECDHE-RSA-AES256-GCM-SHA384; Verification OK (apne CA se).`,
    `**502 aur 504 (asli):** app band: 502 Bad Gateway, error.log me connect() failed (111: Connection refused); app wapas aate hi 200 (nginx restart nahi). /slow (3 s) par proxy_read_timeout 2s se 504 in 2.006 s, log me "upstream timed out (110)".`,
    `**Reload bina rukawat (asli):** 40 requests chalte waqt config me text badla aur kill -HUP: sab 40 ka code 200, aur baad me naya text (v2). nginx -t ne bad config (proxy_pass bina ;) par [emerg] "invalid number of arguments in proxy_pass" diya; chalta nginx purani config par 200 deta raha. Pehle -t phir reload.`,
    `**certbot (theory, maine nahi chalaya):** asli public domain, DNS us server ko, port 80 internet se khula chahiye (HTTP-01). certbot --nginx cert leta aur config badalta; 90 din ka cert, auto-renew (timer/cron), certbot renew --dry-run se jaanch. Mere sandbox me ye mumkin nahi: certbot install nahi, domain nahi.`,
    `**Seema:** nginx ek worker, ports 8080/8443 (80/443 nahi: normal user ke liye <1024 band, root hone par bhi lab me ye ports), self-signed. Rate limit, gzip, caching, WebSocket proxy nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: nginx 1.24.0 (own config, ports 8080/8443), node app 127.0.0.1:3000, self-signed cert
http://lab.example.test:8080/a?b=1 -> 301 -> https://lab.example.test:8443/a?b=1
curl without --cacert -> rc=60 ; by IP -> rc=60 ; with --cacert lab.crt -> app JSON
app saw: host lab.example.test, x-forwarded-proto https, x-forwarded-for "1.2.3.4, 127.0.0.1", remote 127.0.0.1
Strict-Transport-Security: max-age=31536000 ; TLSv1.3 TLS_AES_256_GCM_SHA384 ; TLSv1.2 ECDHE-RSA-AES256-GCM-SHA384
app down -> 502, error.log: connect() failed (111: Connection refused) ; app back -> 200
/slow (3 s) with proxy_read_timeout 2s -> 504 in 2.006 s
kill -HUP nginx during 40 requests -> 40 x 200 ; new text served
bad config (proxy_pass without ;) -> nginx -t [emerg] invalid number of arguments
certbot: not installed, not run`, note:NOTE},
  mistakes:[
    `**nginx config badal kar bina nginx -t ke reload.** Galti par reload fail; pehle -t.`,
    `**X-Forwarded-For ko aankh band karke maanna.** Client bhi bhej sakta; sirf apne proxy ki jodi hui entry par bharosa.`],
  quiz:[
    {q:`502 aur 504 me farq?`, a:`**502: upstream jawab nahi de paya/connect nahi hua; 504: upstream ne der ki (timeout).**`},
    {q:`Config badalne ke baad safe reload ka kram?`, a:`**nginx -t phir nginx -s reload (ya kill -HUP); chalta nginx purani config par rehta agar naya kharab ho.**`}],
  recap:`Reverse proxy config, 301 redirect, self-signed cert, headers, HSTS, TLS versions, 502/504, HUP reload, nginx -t, certbot (nahi chalaya).`,
  can:[`Nginx ko app ke aage reverse proxy aur HTTPS ke saath configure kar sakte hain.`,`502/504 ke kaaran alag kar sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
