// Stage 7.4 · Chapter c7-4-3 Bash Scripting & Automation · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, dash (/bin/sh), shellcheck 0.9.0, cron 3.0 apt se install karke mera apna cron daemon kuch minute chalaya aur band kiya, systemd-analyze calendar/verify (systemd chal nahi raha, sirf offline parser), PostgreSQL 16 apna temp cluster /tmp/pgl port 5460, git bare repo, python3 http.server): shebang aur chmod, source vs run, CRLF error, quoting aur word splitting, arithmetic, array, conditionals ([ ] vs [[ ]], A && B || C), loops (ls ka split, nullglob, read -r, last line bina newline, pipe ke subshell me variable ka kho jaana, loop me cat ka stdin kha jaana), functions/arguments/exit codes, set -e ke gaps, trap EXIT/ERR/INT, mktemp, shellcheck ke warnings, cron ka environment (PATH, pwd, % ka jaal), getopts/heredoc/process substitution, ek backup script (pg_dump, gzip, sha256, flock, retention, restore test) aur ek deploy script (pull, test, restart, health check, rollback). Mere bug/mixed: mere deploy.sh me restart hui app ne flock wala fd (9) inherit kar liya, isliye lock hamesha pakda raha aur agla deploy kai baar already running bola; fix 9>&- se kiya aur poore scenarios dobara chalaye; pehli run ke natije fenke; crash wali app ka log rollback ki restart ne overwrite kiya isliye crash line nahi dikhi; ek bar mera pehla pkill cron par ek second ke liye nahi laga (process ruk kar band hua, baad me confirm kiya); shellcheck ka output bahut lamba tha, maine sirf codes chhaanti; time-based numbers ek run ke hain (andaza). Upload step asli S3/scp/rclone nahi: ek local directory ko REMOTE maana, sha256 se verify kiya, to cloud upload ka natija nahi hai. Deploy asli server par nahi: ek tiny python http app, systemd/nginx/docker nahi, restart = kill + nohup. systemd timer sirf offline verify hua; systemctl start/enable, journald, Persistent=true ka asli behaviour maine nahi chalaya (verify karo). zsh/fish, gawk, Windows/WSL maine nahi chalaye. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'fx', title:'Functions, arguments ($1, $@, $#), exit codes ($?)',
  hook:`Function = naam wala code ka tukda; arguments $1, $2, $#, "$@"; exit code se safalta batana. **Mere test: greet "A B" c ne $#=2; show "$@" ne [p q][r], show $* ne [p][q][r], show "$*" ne [p q r]; function ke andar local ne bahar ka gv nahi chhua; exit 256 = 0 aur exit -1 = 255; ls missing = 2, grep none = 1, command not found = 127, not executable = 126, SIGKILL = 137, timeout = 124.**`,
  points:[
    `**Analogy:** function = recipe-card jo baar baar use hoti; arguments = us din ka saman; exit code = "kaam hua ya nahi" ki parchi.`,
    `**Define aur call (asli):** greet(){ local who=\${1:-world}; echo "hi $who ($# args)"; return 3; }. greet = "hi world (0 args)", rc=3; greet "A B" c = "hi A B (2 args)". Function ko script se pehle define karo.`,
    `**$1.. $# $@ $* (asli):** set -- "p q" r ke baad: show "$@" = [p q][r] (sahi); show $* = [p][q][r] (toota); show "$*" = [p q r] (ek string). Almost hamesha "$@".`,
    `**shift (asli):** while [ $# -gt 0 ]; do printf "<$1>"; shift; done ne <a><b><c>. Arguments ek ek karke khaane ke liye.`,
    `**local (asli):** gv=outer; f1 me gv=changed; local gv=loc; function ke andar loc, bahar changed (pehli assignment global thi, local ke baad ki local). Bina local ke function ke variable global hote.`,
    `**Value lautana (asli):** return sirf 0-255 rc deta; text ke liye echo aur v=$(ret) ("got value"). $FUNCNAME function ka naam (nm), $0 script ka (fn.sh).`,
    `**Exit codes (asli):** 0 safal. ls /nonexistent = 2; grep jab na mile = 1; command nahi mila = 127; file hai par executable nahi = 126; kill -9 se 137 (128+9); timeout 1 sleep 5 = 124; exit 256 -> 0 aur exit -1 -> 255 (8 bit mod).`,
    `**$? ka jaal (asli):** $? har command ke baad badalta: false; echo "first: $?" = 1; echo ke baad $? = 0. Chahiye to x=$? turant save.`,
    `**Script ka exit (asli):** fn.sh ne exit 7 kiya to bahar $? = 7. Bina exit ke aakhri command ka rc.`,
    `**set -e aur function (asli):** set -e me bhi if f ya f || ... ke andar function ka beech ka false pakda nahi gaya: "f continued" chhapa. Agle page me.`,
    `**Seema:** bash 5.2; function naam style (function f vs f()) bash me dono, POSIX sh me f(). **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
greet "A B" c -> hi A B (2 args) ; show "$@" -> [p q][r] ; show $* -> [p][q][r] ; show "$*" -> [p q r]
gv=outer; f1(){ gv=changed; local gv=loc; echo "in: $gv"; }; f1; echo "out: $gv" -> in: loc / out: changed
ls /nonexistent 2 | grep none 1 | missing cmd 127 | /etc/passwd as cmd 126 | kill -9 137 | timeout 1 sleep 5 -> 124
exit 256 -> 0 ; exit -1 -> 255 ; script "exit 7" -> $? = 7
false; echo "first: $?" -> 1 ; then echo "[after echo: $?]" -> 0`, note:NOTE},
  mistakes:[
    `**$* ya $@ ko bina quote ke use karna.** Space wale arguments toot jaate; "$@".`,
    `**$? ko baad me padhna.** Beech ke command ne badal diya; turant save ya if me hi use.`],
  quiz:[
    {q:`"$@" aur "$*" me farq?`, a:`**"$@" har argument alag rakhta; "$*" sab ko ek string banata.**`},
    {q:`Exit code 127 aur 126 ka matlab?`, a:`**127 = command nahi mila; 126 = mila par execute nahi ho sakta.**`}],
  recap:`Function, arguments, "$@" vs $*, shift, local, echo se value, exit codes, $? ka jaal, set -e ka function me jaal.`,
  can:[`Function me arguments aur local variable sahi use kar sakte hain.`,`Aam exit codes ka matlab bata sakte hain.`] },
{ i:5, icon:'shield', title:'Safe scripting — set -euo pipefail, trap, shellcheck',
  hook:`Script ko "fail fast" banao. **Mere test: bina safety ke cd /nonexistent_dir fail hui par script chalti rahi aur "rm -rf /*" jaisi line banti (echo me); set -euo pipefail se pehli galti par ruk gayi (rc=1). set -e ke gaps: function if ke andar, (( i++ )) ka 0 par exit, local v=$(false). trap EXIT ne safai ki par kill -9 par nahi chala. shellcheck 0.9.0 ne mere bad.sh par SC2045, SC2035, SC2086, SC2164, SC2154, SC2094, SC2002 diye.**`,
  points:[
    `**Analogy:** sadak par seatbelt, airbag aur speed-limit: ek galti hui to gaadi ruke, nuksan na bade.`,
    `**Bina safety (asli):** cd /nonexistent_dir fail hui par script chali: "still running in: ." (galat directory) aur UNSET_DIR khali hone se rm -rf $UNSET_DIR/* ka path /* ban gaya (maine echo kiya). false ke baad "after false".`,
    `**set -e (asli):** false par script ruk gayi (rc=1). Safe version me pehli cd fail par hi ruk gayi.`,
    `**set -u (asli):** echo "$NOPE" ne "NOPE: unbound variable" aur ruka. Spelling ki galti aur khali variable pakadta.`,
    `**set -o pipefail (asli):** false | true bina pipefail ke "reached"; pipefail ke saath pipeline fail (rc=1). Mera grep zzz | wc -l set -eo pipefail me rc=1 par ruk gayi: grep ka "na mila" bhi fail maana jaata.`,
    `**set -e ke gaps (asli):** (1) function if f ya f || ... ke andar to set -e band: "f continued" chhapa. (2) false || true niglata. (3) local v=$(false) ka rc local ka hota: "reached" chhapa (declare aur assign alag karo). (4) set -e me ! false aur ! true (negation) par nahi ruka. (5) [ 1 -eq 2 ] && echo x jaisi && list ka fail na-ruka. (6) i=0; ((i++)) ne exit status 1 diya aur set -e ne script maar di. (7) (false) subshell me rc=1 ne ruka diya. Isliye set -e par poora bharosa mat karo.`,
    `**trap EXIT (asli):** trap 'rm -rf "$tmp"' EXIT: mere test me normal exit (rc=0), exit 4 aur INT (rc=130) teeno par "cleanup exists" aur tmp saaf. kill -9 par trap nahi chala (rc=137): SIGKILL pakda nahi jaata.`,
    `**trap ERR (asli):** trap 'echo "ERR at line $LINENO rc=$?"' ERR ne false par "ERR at line 5 rc=1" dikhaya (bina set -e ke bhi). Debug ke liye acha.`,
    `**mktemp (asli):** t=$(mktemp) ne mode -rw------- file banayi (sirf owner). /tmp/x.$$ jaise andaaze wale naam par symlink attack ka khatra (theory, maine nahi chalaya).`,
    `**shellcheck (asli, 0.9.0):** bad.sh (ls loop, rm $f, cd $DIR, [ $x = 1 ], cat file | grep > file) par: SC2045 (ls loop), SC2035 (glob ko ./), SC2086 (quote), SC2164 (cd ke baad || exit), SC2154 (x set nahi), SC2094 (ek hi file padhna-likhna), SC2002 (useless cat). Safe version me bhi kuch chetavni (rc=1): code wale ko dekho, andha-dhund mat maano.`,
    `**Seema:** bash 5.2 aur shellcheck 0.9.0; naye version me codes badal sakte hain. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2, shellcheck 0.9.0)
no safety : cd /nonexistent_dir -> error, script continues: "still running in: ." ; rm path becomes /*
set -euo pipefail version -> stops at the failed cd, rc=1
set -u: echo "$NOPE" -> NOPE: unbound variable
false | true -> reached ; with pipefail -> rc=1 ; set -eo pipefail: echo a | grep zzz | wc -l -> rc=1
set -e gaps: f() inside if/|| continues ; false || true ; local v=$(false) ; ! false ; ((i++)) at 0 kills script
trap EXIT: normal / exit 4 / INT -> cleanup ran (rc 0 / 4 / 130) ; kill -9 -> trap did not run (rc 137)
shellcheck bad.sh: SC2045 SC2035 SC2086 SC2164 SC2154 SC2094 SC2002`, note:NOTE},
  mistakes:[
    `**set -e ko poori suraksha maan lena.** if, ||, &&, local, (( )) me gaps; zaroori jagah par rc khud check.`,
    `**trap me sirf EXIT/INT par bharosa jabki kill -9 aaye.** SIGKILL par safai nahi chalti; temp files ka dusra plan.`],
  quiz:[
    {q:`set -euo pipefail ke teen hisse?`, a:`**-e fail par ruko, -u unset variable error, -o pipefail pipeline ka koi hissa fail to fail.**`},
    {q:`trap EXIT kis par nahi chalta?`, a:`**SIGKILL (kill -9) par (mere test: rc 137, cleanup nahi chala).**`}],
  recap:`Bina safety ka khatra, set -e, -u, pipefail, set -e ke gaps, trap EXIT/ERR, mktemp, shellcheck ke codes.`,
  can:[`Script ke shuru me safe options aur trap lagakar cleanup kar sakte hain.`,`set -e ke gaps aur shellcheck ke warnings samjha sakte hain.`] },
{ i:6, icon:'clock', title:'Cron jobs and systemd timers',
  hook:`Kaam ko samay par chalane ke do tareeke: cron aur systemd timer. **Mere test (apna cron daemon kuch minute chalaya): cron ne script ko PATH=/usr/bin:/bin, SHELL=/bin/sh, pwd=/root ke saath chalaya, crontab ke upar likha MYVAR=from_crontab mila; date +%Y-%m-%d (bina escape %) wali line ki file bani hi nahi; % ko \\% likhne par chala. systemd-analyze calendar ne "daily", "Mon..Fri 09:30" parse kiye. systemd yahan chal nahi raha, isliye timer chalaya nahi.**`,
  points:[
    `**Analogy:** cron = deewar ghadi ka alarm (har din 2 baje). systemd timer = zyada samajhdar alarm: chhoot gaya to baad me bhi chala sakta.`,
    `**cron ki 5 fields:** minute hour din-of-month month din-of-week. * * * * * har minute; 30 2 * * * roz 2:30. crontab -e (edit), crontab -l (list). Mere test: crontab mycron se lagayi aur crontab -l ne dikhai.`,
    `**Mera cron lab (asli):** cron apt se install, apna daemon /usr/sbin/cron chalaya (mere VM me systemd nahi), 4 lines har minute. Ek minute baad file me natija aaya. Baad me crontab -r aur cron band kiya.`,
    `**Environment bahut chhota (asli):** cron me PATH=/usr/bin:/bin, SHELL=/bin/sh, HOME=/root, pwd=/root. Isliye /usr/local/bin ki cheez na mile: poora path ya crontab ke upar PATH=... likho. Crontab ke upar likha MYVAR=from_crontab mila.`,
    `**% ka jaal (asli):** crontab me % newline hota. date +%Y-%m-%d wali line chali hi nahi (output file bani hi nahi); echo "pct-test $(date +\\%S)" ne pct-test 01 diya. % ko \\% likho ya script me daalo.`,
    `**Output kahan (theory + lab):** cron command ka output aam taur par mail se bhejta hai (mera VM me mail setup nahi, maine ye nahi dekha); isliye >> /var/log/x.log 2>&1 lagao. Mere lab me script ne apni file me likha.`,
    `**Tarika-e-achha:** cron me sirf ek script ka poora path; script me set -euo pipefail, flock (do run ek saath na ho), log. Mera backup page isi tarah.`,
    `**systemd timer (theory + offline check):** do unit: bk.service (Type=oneshot, ExecStart=) aur bk.timer (OnCalendar=*-*-* 02:00:00, Persistent=true, RandomizedDelaySec=300). Mere systemd-analyze calendar: daily = *-*-* 00:00:00; "Mon..Fri 09:30" = Mon..Fri *-*-* 09:30:00; hourly = *-*-* *:00:00; *:0/15 = *-*-* *:00/15:00. Cron ka */5 * * * * us format me Invalid argument (alag syntax).`,
    `**Verify (asli):** systemd-analyze verify ne bk.service par "Command /usr/local/bin/backup.sh is not executable: No such file or directory" pakda. systemctl is-system-running = offline, isliye start/enable aur journalctl maine nahi chalaye.`,
    `**@reboot aur special strings (theory, maine nahi chalaya):** cron me @reboot, @daily, @hourly jaise shortcuts; /etc/cron.d me alag user-field wali files. Mere VM me /etc/cron.d me e2scrub_all aur php files thi. Verify karo.`,
    `**Cron vs timer (theory):** Persistent=true se band hone ke dauran chhoota run baad me; journalctl me logs; dependency/limits. Cron sada, har jagah. Chunav ka mera andaza: server par systemd ho to timer, chhote kaam ke liye cron. **Seema:** asli timer ka behaviour nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (own cron daemon started for ~2 minutes, then crontab -r and stopped)
crontab (lab): MYVAR=from_crontab ; * * * * * /tmp/lxp/sc/cj.sh
cj.sh output: user=root pwd=/root PATH=/usr/bin:/bin HOME=/root SHELL=/bin/sh MYVAR=[from_crontab]
* * * * * date +%Y-%m-%d >> pct.txt         -> pct.txt never created (% = newline)
* * * * * echo "pct-test $(date +\\%S)" >> pct2.txt -> pct-test 01
systemd-analyze calendar daily -> *-*-* 00:00:00 ; "Mon..Fri 09:30" -> Mon..Fri *-*-* 09:30:00
systemd-analyze calendar "*/5 * * * *" -> Failed to parse (Invalid argument)
systemd-analyze verify bk.service -> ExecStart not executable (file missing) ; systemctl is-system-running -> offline`, note:NOTE},
  mistakes:[
    `**Script ko terminal ke PATH aur directory ke bharose cron me chalana.** Cron ka environment chhota; poora path aur cd.`,
    `**crontab me % ko escape na karna.** Line chupchap toot jaati.`],
  quiz:[
    {q:`Cron me script terminal me chalti par cron me command not found, kyun?`, a:`**Cron ka PATH chhota (/usr/bin:/bin); poora path ya PATH set karo (mera test).**`},
    {q:`systemd timer me chhoote run ke liye kaun si setting?`, a:`**Persistent=true (theory, maine asli chalaya nahi).**`}],
  recap:`Cron ki 5 fields, mera lab, chhota environment, % jaal, output redirect, systemd timer ki OnCalendar, offline verify, chunav.`,
  can:[`Crontab line likh kar environment aur % ke jaal se bach sakte hain.`,`OnCalendar ka matlab aur timer ki structure bata sakte hain.`] },
{ i:7, icon:'braces', title:'Here-docs, process substitution, getopts',
  hook:`Teen kaam ki cheezein: here-doc (multi-line text), process substitution (<( )), getopts (options padhna). **Mere test: getopts ne -v -n Asha -c 3 f1 f2 sahi padha; -n bina value par "option -n needs a value" rc=2; -x par "unknown option"; options positional ke baad ignore (file -v); --verbose getopts se nahi chalta par getopt(1) ne chalaya; <<'EOF' me $HOME literal, <<EOF me expand; <<- ne tabs hataye.**`,
  points:[
    `**Analogy:** here-doc = script ke andar chhoti chitthi chipka dena; process substitution = do chhote command ke output ko do "file" banakar kisi aur ko dena; getopts = darwaze par "kaun sa switch laye ho?" ki list.`,
    `**Here-doc (asli):** cat <<EOF me $HOME, $(...), $((2+3)) expand: home=/root date-subst=sub arith=5, \\$HOME escape = $HOME. cat <<'EOF' (quote me) literal: $HOME, $(echo sub) jaisa likha chhapa.`,
    `**<<- (asli):** <<-EOF ne shuru ke TAB hata diye (spaces nahi); script me indent ke saath heredoc ke liye. Editor me tab bachaye rakhna.`,
    `**Here-doc kaha kaam aata (asli):** multi-line config likhna, python3 - <<'EOF' se inline python (python via heredoc 42). Usage message: cat <<USAGE ... USAGE. Here-string: read -r a b <<< "x y" se x|y.`,
    `**Process substitution (asli):** comm -12 <(printf 'a\\nb\\nc\\n') <(printf 'b\\nc\\nd\\n') = b c (do output ko file ki tarah). diff <(sort ...) <(sort ...) = same after sort. wc -l < <(...) = 2. Bina temp file ke.`,
    `**sh me nahi (asli):** sh -c 'cat <(echo x)' ne dash me Syntax error: bash ki cheez.`,
    `**getopts (asli):** while getopts ":vn:c:h" opt; case $opt in v) ...;; n) name=$OPTARG;; ... esac; shift $((OPTIND-1)). ./go.sh -v -n Asha -c 3 f1 f2 = v=1 name=Asha count=3 rest=f1 f2. "-vn 'A B' 'file name'" bhi sahi (flags jud sakte).`,
    `**getopts ke errors (asli):** shuru ke : se "silent mode": -n bina value par mere : case me "option -n needs a value" rc=2; -x par \\? case "unknown option -x" rc=2; -h se usage.`,
    `**getopts ki seema (asli):** options positional ke baad ignore: ./go.sh file -v ne v=0 aur rest=file -v. -- ke baad sab positional: -v -- -n x se rest=-n x. --verbose jaisi long option nahi: mere test me "unknown option --".`,
    `**Long options (asli):** getopt (util-linux 2.39.3) -o vn: -l verbose,name: ne --verbose --name 'Z' -- 'file' normalise kiya; par iska format/portable hona alag (BSD me alag), verify karo.`,
    `**Seema:** bash 5.2; zsh me getopts alag. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2, util-linux getopt 2.39.3)
./go.sh -v -n Asha -c 3 f1 f2 -> v=1 name=Asha count=3 rest=[f1 f2] n=2
./go.sh -n -> option -n needs a value (rc=2) ; ./go.sh -x -> unknown option -x (rc=2)
./go.sh -vn "A B" "file name" -> v=1 name=A B rest=[file name]
./go.sh file -v -> v=0 rest=[file -v] ; ./go.sh -v -- -n x -> rest=[-n x] ; --verbose -> unknown option --
cat <<EOF -> home=/root arith=5 escaped=$HOME ; cat <<'EOF' -> $HOME and $(echo sub) literal
comm -12 <(printf 'a\\nb\\nc\\n') <(printf 'b\\nc\\nd\\n') -> b c ; sh -c 'cat <(echo x)' -> Syntax error
getopt -o vn: -l verbose,name: -- --verbose --name Z file -> --verbose --name 'Z' -- 'file'`, note:NOTE},
  mistakes:[
    `**<<-EOF me tab ki jagah spaces se indent karna.** Terminator nahi milta; tab hi.`,
    `**getopts se --long options ki ummeed.** Wo sirf chhote -x; long ke liye getopt ya manual parsing.`],
  quiz:[
    {q:`<<EOF aur <<'EOF' me farq?`, a:`**<<EOF me $ variables/substitution expand; <<'EOF' me sab literal.**`},
    {q:`getopts ke baad shift $((OPTIND-1)) kyun?`, a:`**Option hata kar bache hue positional arguments $1... me laane ke liye.**`}],
  recap:`Here-doc ke do roop, <<-, here-string, process substitution, getopts ka loop, errors, seema, getopt long options.`,
  can:[`Here-doc se multi-line text aur inline code de sakte hain.`,`getopts se options padhne wali script likh sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
