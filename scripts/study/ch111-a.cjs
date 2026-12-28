// Stage 7.4 · Chapter c7-4-3 Bash Scripting & Automation · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, dash (/bin/sh), shellcheck 0.9.0, cron 3.0 apt se install karke mera apna cron daemon kuch minute chalaya aur band kiya, systemd-analyze calendar/verify (systemd chal nahi raha, sirf offline parser), PostgreSQL 16 apna temp cluster /tmp/pgl port 5460, git bare repo, python3 http.server): shebang aur chmod, source vs run, CRLF error, quoting aur word splitting, arithmetic, array, conditionals ([ ] vs [[ ]], A && B || C), loops (ls ka split, nullglob, read -r, last line bina newline, pipe ke subshell me variable ka kho jaana, loop me cat ka stdin kha jaana), functions/arguments/exit codes, set -e ke gaps, trap EXIT/ERR/INT, mktemp, shellcheck ke warnings, cron ka environment (PATH, pwd, % ka jaal), getopts/heredoc/process substitution, ek backup script (pg_dump, gzip, sha256, flock, retention, restore test) aur ek deploy script (pull, test, restart, health check, rollback). Mere bug/mixed: mere deploy.sh me restart hui app ne flock wala fd (9) inherit kar liya, isliye lock hamesha pakda raha aur agla deploy kai baar already running bola; fix 9>&- se kiya aur poore scenarios dobara chalaye; pehli run ke natije fenke; crash wali app ka log rollback ki restart ne overwrite kiya isliye crash line nahi dikhi; ek bar mera pehla pkill cron par ek second ke liye nahi laga (process ruk kar band hua, baad me confirm kiya); shellcheck ka output bahut lamba tha, maine sirf codes chhaanti; time-based numbers ek run ke hain (andaza). Upload step asli S3/scp/rclone nahi: ek local directory ko REMOTE maana, sha256 se verify kiya, to cloud upload ka natija nahi hai. Deploy asli server par nahi: ek tiny python http app, systemd/nginx/docker nahi, restart = kill + nohup. systemd timer sirf offline verify hua; systemctl start/enable, journald, Persistent=true ka asli behaviour maine nahi chalaya (verify karo). zsh/fish, gawk, Windows/WSL maine nahi chalaye. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'code', title:'Script basics — shebang, chmod +x, running scripts',
  hook:`Shell script = commands ki file. Chalane ke 3 tareeke: bash a.sh, ./a.sh (chmod +x ke baad), source a.sh. **Mere test: bina +x ke ./a.sh "Permission denied"; +x ke baad chala; source ne script ki cd /tmp aur X=set_in_script mere shell me chhod di, par ./d.sh ne nahi; CRLF wali script par "required file not found"; /bin/sh yahan dash hai aur [[ ]] wahan nahi chalta.**`,
  points:[
    `**Analogy:** script = recipe ki parchi. bash a.sh = kisi cook ko parchi dena; ./a.sh = parchi par likha "ye cook bulao" (shebang) aur seedha pukarna; source = parchi ko apne hi kitchen me padhna.`,
    `**Shebang (asli):** pehli line #!/bin/bash batati hai kaun interpreter. #!/usr/bin/env python3 se PATH me se dhundta: mere p.py ne 3.13.18 chhapa. #!/bin/sh chalane par ps ne b.sh dikhaya (interpreter ka naam sh).`,
    `**chmod +x (asli):** ./a.sh bina +x ke "Permission denied"; chmod +x ke baad hi chala. bash a.sh bina +x ke bhi chalta (file sirf padhi jaati).`,
    `**$0 aur BASH_SOURCE (asli):** ./c.sh ne $0=./c.sh; bash c.sh ne c.sh; source ./c.sh me $0 = /bin/bash (kyunki mere shell ka naam) par BASH_SOURCE ./c.sh. Script ko apni jagah pata karne ke liye BASH_SOURCE.`,
    `**Run vs source (asli):** ./d.sh (cd /tmp; X=set_in_script) ke baad mera X=orig aur pwd wahi; . ./d.sh ke baad X=set_in_script aur pwd=/tmp. Run = naya process (child), source = isi shell me.`,
    `**CRLF ka jaal (asli):** Windows line-end (\\r\\n) wali #!/bin/bash\\r script par ./e.sh ne "cannot execute: required file not found" (interpreter ka naam bash\\r maana). sed -i 's/\\r$//' ke baad chala. Windows editor se aayi script par aam.`,
    `**sh vs bash (asli):** mere VM me /bin/sh -> dash. dash -c 'echo \${BASH_VERSION:-none}' = none; dash me [[ ]] "not found"; a=(1 2) ne Syntax error. #!/bin/sh likho to sirf POSIX cheezein; bash ki cheez chahiye to #!/bin/bash.`,
    `**PATH me script (theory, mera pichhla page):** ./script ka ./ lagta kyunki . PATH me nahi (aur nahi hona chahiye). /usr/local/bin ya ~/bin me rakhkar naam se chalao.`,
    `**Argument:** bash a.sh x y me $1=x, $2=y. Script me bash -x a.sh se har command chhapta (debug).`,
    `**Exit status:** script ka exit code = aakhri command ka (ya exit N). Cron, CI sab isi se safal/asafal jaante hain (aage ke page).`,
    `**Seema:** bash 5.2, dash; zsh/fish ke niyam alag; Windows/WSL maine nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2.21, Ubuntu 24.04)
./a.sh (no +x)  -> Permission denied ; chmod +x ; ./a.sh -> hi
#!/usr/bin/env python3 p.py -> 3.13.18
./c.sh -> $0=./c.sh ; bash c.sh -> c.sh ; source ./c.sh -> $0=/bin/bash BASH_SOURCE=./c.sh
d.sh: cd /tmp; X=set_in_script
 ./d.sh -> X=orig pwd=/tmp/lxp/sc ; . ./d.sh -> X=set_in_script pwd=/tmp
#!/bin/bash<CR> script -> cannot execute: required file not found ; after sed 's/\\r$//' -> crlf
/bin/sh -> dash ; dash: [[ 1 == 1 ]] -> not found ; a=(1 2) -> Syntax error`, note:NOTE},
  mistakes:[
    `**#!/bin/sh likh kar bash ki cheezein ([[ ]], arrays) use karna.** Ubuntu me sh dash hai; toot jaata.`,
    `**Windows se aayi script (CRLF) ko seedha chalana.** "required file not found" jaisa ajeeb error; dos2unix ya sed.`],
  quiz:[
    {q:`./a.sh Permission denied kyun aaya?`, a:`**File par execute (+x) nahi; chmod +x ya bash a.sh.**`},
    {q:`source aur ./script me farq?`, a:`**source isi shell me chalti (cd/variables rehte); ./script naya process, uske badlav shell me nahi aate.**`}],
  recap:`Shebang, chmod +x, run vs source, $0 vs BASH_SOURCE, CRLF jaal, sh=dash, debug -x, exit status.`,
  can:[`Script ko sahi shebang aur permission ke saath chala sakte hain.`,`source aur run ka farq bata sakte hain.`] },
{ i:1, icon:'variable', title:'Variables, quoting, command substitution, arithmetic',
  hook:`Variables, quote aur $( ) bash ki sabse zyada galtiyon ki jagah hain. **Mere test: n="my file.txt" par ls $n ne 2 galat argument diye (my, file.txt), ls "$n" sahi; "$@" aur $* me farq; $((7/2)) = 3 (integer); $((08)) error (octal); s=$s+2 ne "1+2" string banayi; X = 5 ne "X: command not found"; unset DIR ke saath "$DIR/"* ban gaya /* jaisa.**`,
  points:[
    `**Analogy:** variable = dabbe par naam ki chit. Quote = dabbe ko band rakhna taaki andar ka saman bikhre nahi (space par tootna).`,
    `**Assign (asli):** name=value, spaces ke bina. X = 5 ne "X: command not found" (bash ne X ko command samjha). Variable padhna $name ya \${name}; 5x chahiye to \${V}x.`,
    `**Quote ka farq (asli):** 'single $HOME' jaisa likha; "double $HOME" me /root. Variable ko hamesha "$var" me rakho. n="my file.txt": ls $n ne "cannot access my" aur "file.txt" ke do errors; ls "$n" theek; printf '%s\\n' $n 2 lines, "$n" 1 line.`,
    `**Parameter expansion (asli):** \${V:-d} default; \${U:-default}; \${#n} lambai (11); \${n%.txt} = my file; \${n^^} = MY FILE.TXT; \${n// /_} = my_file.txt; \${U:?msg} unset par script ko error se rok deta.`,
    `**Command substitution (asli):** d=$(date +%Y) = 2026. Purana backtick style bhi chalta par nest nahi hota; $( ) behtar. Trailing newlines hat jaati: $(printf 'a\\n\\n\\n') ki lambai 1.`,
    `**Arithmetic (asli):** $((7/2)) = 3, $((7%3)) = 1, 2 ka 10 ghaat (dugna-tara wala operator) = 1024. Sirf integer: $((1/3)) = 0; decimal ke liye awk (0.333) ya bc (.3333).`,
    `**Octal jaal (asli):** $((08)) = "value too great for base" (08 octal maana); x=010; $((x)) = 8; $((10#08+1)) = 9 (base 10 zabardasti).`,
    `**String vs number (asli):** s=1; s=$s+2 ne "1+2" (string jod). Ginti ke liye s=$((s+2)). let c=a+b ya (( a<b )) bhi.`,
    `**Arrays (asli):** arr=(x "y z" w): \${#arr[@]} = 3. for i in "\${arr[@]}" ne [x][y z][w] (sahi); for i in \${arr[@]} (bina quote) ne [x][y][z][w] (toota). Associative: declare -A m=([k1]=v1 ...) aur \${m[k2]}.`,
    `**Subshell (asli):** (inner=1) ke baad bahar inner unset. Glob quote me: echo *.t = g1.t g2.t, echo "*.t" = *.t.`,
    `**Khatarnak khali variable (asli, sirf echo se):** DIR unset ho to "$DIR/"* ban gaya /* aur echo ne / ki saari directories (/bin /etc /home ...) ginayi. Asli rm me hota to sab ud jaata. Isliye set -u, \${DIR:?} aur rm se pehle echo. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
n="my file.txt"; ls $n -> cannot access 'my' / 'file.txt' ; ls "$n" -> my file.txt
"\${V}x" -> 5x ; \${#n} -> 11 ; \${n%.txt} -> my file ; \${n^^} -> MY FILE.TXT ; \${n// /_} -> my_file.txt
$((7/2)) 3 | $((7%3)) 1 | $((2**10)) 1024 | $((08)) -> value too great for base
s=1; s=$s+2 -> 1+2 ; X = 5 -> X: command not found
arr=(x "y z" w): "\${arr[@]}" -> [x][y z][w] ; unquoted -> [x][y][z][w]
unset DIR; echo rm -rf "$DIR/"* -> rm -rf /bin /boot /dev /etc /home ... (echo only)`, note:NOTE},
  mistakes:[
    `**Variable ko bina quote ke use karna.** Space aur glob par tootta; hamesha "$var".`,
    `**rm -rf "$DIR/"* bina check ke.** DIR khali ho to / par pahunch sakta; \${DIR:?} ya set -u.`],
  quiz:[
    {q:`X = 5 error kyun?`, a:`**Assign me = ke aas-paas space nahi; bash ne X ko command samjha.**`},
    {q:`$((1/3)) kya dega?`, a:`**0 (bash integer-only); decimal ke liye awk ya bc.**`}],
  recap:`Assign, quote, parameter expansion, command substitution, arithmetic, octal jaal, arrays, subshell, khali variable ka khatra.`,
  can:[`Variables ko safely quote karke use kar sakte hain.`,`Integer arithmetic aur uski seema bata sakte hain.`] },
{ i:2, icon:'help', title:'Conditionals and tests — if, [[ ]], file and string tests',
  hook:`if command ka exit code dekhta hai (0 = sach). [ ] aur [[ ]] test ke command hain. **Mere test: [ -f f1 ], -d, -e, -s, -x, -nt chale; [ $e = x ] (khali var) par "unary operator expected"; [ $v = x ] (v="a b") par "too many arguments"; [[ ]] dono par theek; 10 -lt 9 numeric false par "10" \\< "9" string me true; true && false || echo C me C chal gaya.**`,
  points:[
    `**Analogy:** if = darwaza-sipahi: "command ne 0 diya? andar jao." [ ] = sipahi ke haath ka chhota test.`,
    `**if rc dekhta hai (asli):** if grep -q root /etc/passwd; then ... fi chalta (rc 0). Koi bhi command if me; [ ] sirf ek command hai (/usr/bin/[ jaisa, builtin bhi). ! se ulta.`,
    `**File tests (asli):** -f file, -d dir, -e kuch bhi, -s khali nahi, -x executable, -L symlink, f1 -nt dd (f1 naya?). Mere test: -f, -d, -x sach; -e nope jhootha; -s khali f1 jhootha.`,
    `**String vs number (asli):** [ 10 -lt 9 ] numeric = jhootha; [ "10" \\< "9" ] string compare = sach (1 < 9 akshar-wise). = string, -eq number: [ "01" -eq 1 ] sach, [ "01" = "1" ] jhootha. [ 5 -eq 5.0 ] error "integer expression expected".`,
    `**[ ] ka quote jaal (asli):** e="" par [ $e = x ] ne "[: =: unary operator expected"; v="a b" par [ $v = x ] ne "too many arguments". [[ ]] me quote ke bina bhi theek: [[ $e = x ]] chala, [[ $v == "a b" ]] sach.`,
    `**[[ ]] ki khubiyan (asli):** pattern: [[ report.pdf == *.pdf ]] sach; quote me "*.pdf" literal ban jaata (jhootha); regex: [[ $f =~ ^report\\.(pdf|txt)$ ]] ke baad BASH_REMATCH[1]=pdf; && aur || andar. [[ ]] bash ki cheez, dash me nahi.`,
    `**&& aur || ka jaal (asli):** true && false || echo "C" me C chal gaya jabki A sach tha (B fail hua). A && B || C if-then-else nahi; ye shellcheck SC2015 (info) deta. Asli if/else use karo.`,
    `**case (asli):** case "\${x,,}" in start|run) ...;; stop) ...;; *) ...;; esac. start:go, STOP:halt, other:? . Kai options ke liye if-elif se saaf.`,
    `**(( )) arithmetic test (asli):** (( a<b )) && echo "a<b" chala; numbers ke liye (( )) saaf.`,
    `**Exit status ka mel:** 0 sach, non-zero jhootha (C se ulta). true/false commands. test aur [ ] ka rc 0/1; error par 2.`,
    `**Seema:** bash 5.2; POSIX sh me [[ ]] nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
[ 10 -lt 9 ] -> false ; [ "10" \\< "9" ] -> true (string) ; [ "01" -eq 1 ] true ; [ "01" = "1" ] false
[ 5 -eq 5.0 ] -> integer expression expected
e=""; [ $e = x ] -> [: =: unary operator expected ; [[ $e = x ]] -> fine
v="a b"; [ $v = x ] -> too many arguments ; [[ $v == "a b" ]] -> true
[[ report.pdf == *.pdf ]] true ; [[ report.pdf == "*.pdf" ]] false ; =~ BASH_REMATCH[1]=pdf
true && false || echo C -> C   (A true, B failed, C still ran)`, note:NOTE},
  mistakes:[
    `**[ $var = x ] bina quote.** Khali ya space wali value par error; [[ ]] ya "$var".`,
    `**A && B || C ko if-else samajhna.** B fail ho to C bhi chalta; if/else likho.`],
  quiz:[
    {q:`[ 10 -lt 9 ] aur [ "10" \\< "9" ] me farq?`, a:`**Pehla numeric (jhootha); dusra string compare (sach).**`},
    {q:`[[ ]] [ ] se behtar kab?`, a:`**Quote ki zaroorat kam, pattern/regex aur &&/|| andar (sirf bash me).**`}],
  recap:`if rc, file tests, string vs number, quote jaal, [[ ]], && || jaal, case, (( )), exit status.`,
  can:[`Sahi test (file, string, number) chun kar if likh sakte hain.`,`[ ] aur [[ ]] ke jaal bata sakte hain.`] },
{ i:3, icon:'repeat', title:'Loops — for, while, reading files line by line',
  hook:`for, while, until se kaam dohrao. **Mere test: for f in $(ls lp) ne "a b.txt" ko <a><b.txt> me tod diya, for f in lp/* sahi; {1..$n} brace variable ke saath expand nahi hui; while read l bina -r ke \\n ko "n" bana gaya; IFS= read -r ne bina newline wali aakhri line kho di, || [ -n "$l" ] ne bachayi; printf | while read me counter bahar 0 raha; loop ke andar cat ne baaki stdin kha liya.**`,
  points:[
    `**Analogy:** for = list ke har item par ek kaam; while = jab tak shart sach; until = jab tak sach na ho.`,
    `**Forms (asli):** for i in 1 2 3; for i in {1..3} = 123; {1..$n} (n=3) literal {1..3} chhapa (brace variable se pehle expand hoti); seq 1 $n sahi; C-style for ((i=0;i<3;i++)) = 012; while ((i<3)); until [ $i -eq 0 ].`,
    `**Files ka jaal (asli):** for f in $(ls lp) ne a b.txt ko <a><b.txt> (do items); for f in lp/* ne <lp/a b.txt><lp/c.txt> sahi. ls ka output parse mat karo (shellcheck SC2045).`,
    `**Khali glob (asli):** lp/*.zzz match na ho to literal "lp/*.zzz" loop me aaya; shopt -s nullglob se loop chala hi nahi.`,
    `**Line-by-line padhna (asli):** sahi: while IFS= read -r line; do ...; done < file. Bina -r ke backslash kha jaata (l3 \\n x ka \\n -> n); bina IFS= ke shuru ke spaces hat gaye ([l2 with  spaces]).`,
    `**Aakhri line jaal (asli):** file ki aakhri line "last-no-newline" ko IFS= read -r ne chhoda; while IFS= read -r l || [ -n "$l" ] se mili.`,
    `**Pipe + while jaal (asli):** printf 'a\\nb\\n' | while read x; do c=$((c+1)); done ke baad bahar c=0 (loop subshell me). while ...; done < <(printf ...) se c=2. Ya file se redirect.`,
    `**stdin kha jaana (asli):** loop ke andar jo command stdin padhe (cat, ssh) use pura bacha hua input de deta: nums par pehle n=1 ke baad cat ne 2 aur 3 kha liye (sirf n=1); cat </dev/null se n=1 n=2 n=3. ssh -n bhi.`,
    `**break/continue (asli):** 1..4 me 2 par continue, 4 par break = 13.`,
    `**Speed (asli, ek run, andaza):** bash me 200,000 baar ((i++)) 0.312 s; awk me 0.008 s; 2000 baar /bin/true alag process se 2.826 s. Bade loops me har command naya process: awk/sed ek baar.`,
    `**Seema:** bash 5.2. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
n=3; for i in {1..$n} -> [{1..3}] (not expanded) ; for i in $(seq 1 $n) -> 123
for f in $(ls lp) -> <a><b.txt><c.txt> ; for f in lp/* -> <lp/a b.txt><lp/c.txt>
while read l (plain)           -> [l3 n x]  (backslash eaten)
while IFS= read -r l           -> last line "last-no-newline" missing
while IFS= read -r l || [ -n "$l" ] -> all lines
printf 'a\\nb\\n' | while read x; do c=$((c+1)); done ; echo $c -> 0 ; with < <(...) -> 2
loop with cat inside: n=1 only ; with cat </dev/null: n=1 n=2 n=3
200000 x ((i++)) bash 0.312 s | awk 0.008 s | 2000 x /bin/true 2.826 s`, note:NOTE},
  mistakes:[
    `**for f in $(ls) se files par loop.** Space wale naam toot jaate; glob (for f in *) use karo.`,
    `**cmd | while read me variable badalna.** Loop subshell me chalta; < <(cmd) ya file redirect.`],
  quiz:[
    {q:`File ko line-by-line safely padhne ka tareeka?`, a:`**while IFS= read -r line; do ...; done < file (aakhri line ke liye || [ -n "$line" ]).**`},
    {q:`pipe ke baad while loop me counter bahar 0 kyun?`, a:`**Pipe ke baad loop subshell me chalta, variable bahar nahi aata.**`}],
  recap:`for/while/until, brace aur seq, ls ka jaal, nullglob, read -r, aakhri line, pipe subshell, stdin kha jaana, speed.`,
  can:[`Files par safely loop aur file ko line-by-line padh sakte hain.`,`Pipe+while ka subshell jaal bata sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
