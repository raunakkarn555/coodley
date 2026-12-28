// Stage 7.4 · Chapter c7-4-2 Text Processing, Pipes & Redirection · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, GNU grep 3.11, GNU sed 4.9, mawk 1.3.4 (awk yahi hai), jq 1.7, GNU coreutils/findutils): stdout/stderr redirection ke order, > se pehle truncate hone ka bug, here-doc/here-string, noclobber, tee, pipe ka exit code (pipefail, PIPESTATUS), SIGPIPE, pipe ki capacity (65,536 bytes), grep ke flags aur BRE/ERE/PCRE, sed ke substitutions aur -i ka inode/symlink/hardlink asar, awk reports, cut/sort/uniq/wc/tr/xargs ke jaal, regex backtracking (python re vs grep), jq ke queries, aur 300,000-line nakli nginx log (meri python script se banai, asli server ka nahi) par top IP, top URL, 5xx count, aur 3,000,010 lines (280 MB) par top-k ke timing. Mere bug/mixed: grep with bad regex ka rc maine pipe ke peeche napa to head ka 0 aaya (asli rc nahi dikha); python pipe-buffering test ne buffering dikhai hi nahi (bash echo har line flush karta hai) isliye us par claim nahi; sudo > file trap ka test nobody user se hua par /tmp/claude-0 ke permission se atka, isliye wo test kuch saabit nahi karta; sed -i symlink par link ko asli file bana gaya, uske baad ka --follow-symlinks wala step bekaar tha (ab link nahi tha); mera latency awk test me p95 nahi nikala, sirf avg aur max; LANG khali hai (C/POSIX locale), isliye locale wale kuch asar (grep -i accent, wc -m) yahan C locale ke hain aur LC_ALL=C sort me koi farq nahi dikha. GitHub API ka asli response maine nahi liya: sandbox me api.github.com is session me band tha (403) aur maine use bypass nahi kiya; jq practice ke liye maine GitHub jaisa dikhne wala namuna khud banaya (nakli, asli repo ka nahi), schema asli API se milta-julta hai, verify karo. gawk, ripgrep, column, Mac/BSD sed, zsh maine nahi chalaye. Nginx log nakli hai: asli traffic ke numbers nahi. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'table', title:'awk — fields, conditions, simple reports',
  hook:`awk har line ko fields me todta hai ($1, $2...), condition lagata hai aur chhoti report banata hai. **Mere test (mawk 1.3.4, awk yahi hai): 3 logon ki file par sum 96 avg 32; city-wise count Delhi 2 Pune 1; 300,000-line log me awk '$9>=500' ne 11,303 5xx diye (0.151 s); CSV me "b,c" ke quoted comma par awk -F, ne NF=4 diya, sahi 3 nahi.**`,
  points:[
    `**Analogy:** register ke column: har line ek row, $1 pehla column, $NF aakhri. Condition lagao, jodo, ginti karo.`,
    `**Basic (asli):** awk '{print $1, $2}' p.txt = naam aur umar; awk '$2>28' = jinki umar 28 se zyada; awk 'NR==2' = doosri line; NR = line number, NF = fields ki ginti. awk -F: '{print $1}' /etc/passwd ne root, daemon.`,
    `**Structure:** BEGIN{...} (shuru me ek baar), pattern{action} (har line par), END{...} (aakhir me). Mere report: awk '{s+=$2} END{print "sum",s,"avg",s/NR}' = sum 96 avg 32.`,
    `**Associative array (asli):** awk '{c[$3]++} END{for(k in c) print k, c[k]}' ne Delhi 2, Pune 1. Mere nakli log par status-wise: 200: 262,967, 301: 8,548, 304: 8,590, 401: 2,881, 404: 5,711, 500: 5,666, 502: 2,718, 503: 2,919.`,
    `**Conditions (asli):** $3 ~ /^D/ && $2<35 se regex aur sankhya saath. -v min=28 se shell se value daalna (shell variable ko awk string me seedha mat ghusao).`,
    `**printf (asli):** awk 'BEGIN{printf "%5.2f|%-6s|%03d\\n",3.14159,"ab",7}' ne " 3.14|ab    |007".`,
    `**String vs number (asli):** uninitialised x ka x+0 = 0, string "" . ("10"<"9") string compare = 1, (10<9) = 0; echo '10 9' | awk '{print ($1<$2)}' = 0 (fields ko numeric-looking maana), par echo 'a 10' | awk '{print ($2<"9")}' = 1 (string se compare hua). Type ka jaal.`,
    `**Quoting ka bug (asli):** awk "{print $1}" me shell $1 ko khali kar deta hai aur awk poori line chhapta ("a b"). Awk program hamesha single quote me.`,
    `**CSV ka jaal (asli):** a,"b,c",d par awk -F, 4 fields (sahi 3). Quoted CSV ke liye python csv ya awk nahi. Default separator (space) lagatar spaces ko ek maanta: cut -d' ' aur awk ka farq aage.`,
    `**Do kaam ek line me (asli):** awk '!seen[$0]++' ne a b a c b se a b c (order bachaya dedupe). Do file jodna: awk 'NR==FNR{m[$1]=$2;next} $1 in m{print $1,$2,m[$1]}' l2 l1 = 1 x P.`,
    `**Mere report aur seema (asli):** 20,000 nakli latency lines par per-url n, avg, max nikale (p95 nahi nikala: awk me percentile ke liye sort chahiye). awk yahan mawk hai; gawk (mere VM par nahi, maine nahi chalaya) me extra functions hain; mawk me length("é") 2 bytes aaya (C locale). **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (mawk 1.3.4)
awk '{s+=$2} END{print "sum",s,"avg",s/NR}' p.txt -> sum 96 avg 32
awk '{c[$3]++} END{for(k in c)print k,c[k]}' p.txt -> Delhi 2 / Pune 1
awk '$9>=500' access.log | wc -l -> 11303  (0.151 s, 300,000 lines)
status table: 200 262967 | 301 8548 | 304 8590 | 401 2881 | 404 5711 | 500 5666 | 502 2718 | 503 2919
echo 'a 10' | awk '{print ($2<"9")}' -> 1 (string compare)
echo 'a b' | awk "{print $1}" -> a b (shell ate $1)
printf 'a,"b,c",d\\n' | awk -F, '{print NF}' -> 4
awk '!seen[$0]++' on a b a c b -> a b c`, note:NOTE},
  mistakes:[
    `**awk program ko double quote me likhna.** Shell $1 ko pehle hi badal deta hai.`,
    `**Quoted CSV par awk -F, chalana.** Quote ke andar ke comma ko alag field maan leta.`],
  quiz:[
    {q:`awk me per-category ginti ka tareeka?`, a:`**Associative array: awk '{c[$3]++} END{for(k in c) print k, c[k]}'.**`},
    {q:`awk "{print $1}" galat kyun?`, a:`**Shell $1 ko pehle khali kar deta; awk ko single quote me do.**`}],
  recap:`Fields, NR/NF, BEGIN/END, arrays, printf, string vs number, quoting, CSV jaal, dedupe, join, mere reports aur seema.`,
  can:[`awk se column nikaal kar ginti aur sum ki report bana sakte hain.`,`awk ke quoting aur CSV jaal pehchan sakte hain.`] },
{ i:5, icon:'filter', title:'cut, sort, uniq, wc, tr, tee, xargs',
  hook:`Saat chhote tools jo pipeline ke patthar hain. **Mere test: uniq bina sort ke 68,740 alag run dikhata, sort | uniq 9 hi; sort bina -n ke 10 100 9, -n se 9 10 100; cut -d' ' double space par khali field deta par awk theek; xargs bina -r ke khali input par bhi ek baar chalta; wc -l bina newline wali line ko ginta nahi.**`,
  points:[
    `**Analogy:** workshop ke chhote auzaar: cut (tukda), sort (sajao), uniq (duplicates ek karo), wc (gino), tr (akshar badlo), tee (do jagah), xargs (list ko arguments banao).`,
    `**cut (asli):** echo x:y:z | cut -d: -f2 = y; -f2- = y:z; echo abcdef | cut -c2-4 = bcd. Par printf 'a  b' | cut -d' ' -f2 = khali (har space ek separator), awk '{print $2}' = b (spaces collapse).`,
    `**sort (asli):** printf '10\\n9\\n100' | sort = 10 100 9 (text order); sort -n = 9 10 100. Column par: sort -k2 -n; bina -n ke c 1;a 10;b 2. -u duplicates hatata, -r ulta, -f case ignore.`,
    `**uniq ka jaal (asli):** uniq sirf padosi duplicates hatata. Mere 300,000 status values par uniq -c ne 68,740 run; sort | uniq -c ne sirf 9. -c ginti, -d sirf duplicates, -i case ignore (Hu aur hu ek, 2 Hu).`,
    `**Top-N pattern (asli):** sort | uniq -c | sort -rn | head -10. Barabar counts me order tay nahi: x:2 y:2 z:1 ko mere sort -rn ne y x z diya.`,
    `**wc (asli):** wc -l 6 lines (app.log), -w 41 words, -c 350 bytes. printf 'no newline' | wc -l = 0 (wc newline ginta). printf é | wc -c = 2 aur wc -m = 2 (mera locale C hai; UTF-8 locale me -m 1 hota, andaza).`,
    `**tr (asli):** a-z se A-Z; tr ',;' '  ' badle; tr -s 'a-c' repeat ek; tr -d '0-9' hataye. tr sirf stdin se, file argument nahi leta.`,
    `**tee (asli):** echo line | tee tee1.txt ne screen aur file dono; tee -a append. Pipeline ke beech ka snapshot rakhne ke liye.`,
    `**xargs (asli):** printf 'a\\nb\\nc\\nd' | xargs -n2 echo = a b / c d; -I{} har item alag (spaces wale item "a b" ek rahe: [a b]). seq 1 5 | xargs -P2 ne 2 saath chalaye, sorted 1 2 3 4 5.`,
    `**xargs khali input (asli):** printf '' | xargs echo ran ne ran chhapa (GNU me bina -r ke ek baar chalta); xargs -r ne nahi chalaya. rm ke saath khatarnak. Spaces ke liye -0 aur find -print0.`,
    `**xargs aur limit (asli):** mera ARG_MAX 2,097,152; seq 1 200000 | xargs echo ne 10 baar echo chalaya (ek me nahi ghus paya); seedha echo $(seq...) ek hi bada argument (1,288,895 bytes) bana. **Seema:** GNU tools; macOS/BSD ke flags alag. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (GNU coreutils)
printf 'a  b\\n' | cut -d' ' -f2 -> (empty) ; awk '{print $2}' -> b
printf '10\\n9\\n100\\n' | sort -> 10 100 9 ; sort -n -> 9 10 100
awk '{print $9}' access.log | uniq -c | wc -l -> 68740 ; ... | sort | uniq -c | wc -l -> 9
printf 'x\\ny\\nx\\ny\\nz\\n' | sort | uniq -c | sort -rn -> 2 y ; 2 x ; 1 z
printf 'no newline' | wc -l -> 0 ; printf é | wc -c -> 2 ; wc -m -> 2 (C locale)
printf '' | xargs echo ran -> ran ; xargs -r -> nothing
seq 1 200000 | xargs echo | wc -l -> 10 ; ARG_MAX 2097152`, note:NOTE},
  mistakes:[
    `**uniq bina sort ke.** Sirf padosi duplicates hatate; dur ke nahi.`,
    `**sort ko number par bina -n ke.** 100 ko 9 se pehle rakhega (text order).`],
  quiz:[
    {q:`Top 10 frequent values ka pipeline?`, a:`**sort | uniq -c | sort -rn | head -10.**`},
    {q:`xargs -r kab zaroori?`, a:`**Khali input par command ko chalne se rokne ke liye (khaaskar rm jaise).**`}],
  recap:`cut, sort, uniq, wc, tr, tee, xargs ke asli outputs, uniq ka jaal, -n, tie order, xargs -r, ARG_MAX.`,
  can:[`In saat tools se top-N aur count pipelines bana sakte hain.`,`uniq, cut aur xargs ke aam jaal bata sakte hain.`] },
{ i:6, icon:'braces', title:'Regular expressions in the shell',
  hook:`Regex patterns ki bhasha hai; shell me teen alag cheezein milti-julti: glob (ls *.py), regex (grep/sed/awk) aur bash ka [[ =~ ]]. **Mere test: glob *.py ne tree/a/x.py aur tree/b/z.py diye; [[ order=A-1001 =~ ^order=([A-Z])-([0-9]+)$ ]] se BASH_REMATCH me A aur 1001; greedy vs non-greedy; BRE vs ERE vs PCRE; aur backtracking: python (a+)+b 26 a par 3.6 s, grep 0.002 s.**`,
  points:[
    `**Analogy:** glob = "*.jpg wali sab photos" jaisi sada khoj; regex = "ek 5-akshar ka code, pehla akshar bada letter" jaisi detail wali khoj.`,
    `**Glob vs regex (asli):** glob me * matlab "kuch bhi", shell expand karta hai (ls tree/*/*.py). Regex me * matlab "pichhle ka 0 ya zyada", aur .* "kuch bhi". Dono ka * alag cheez.`,
    `**Building blocks:** . koi ek akshar; ^ line shuru; $ line ant; [a-z] set; [^0-9] ulta set; * 0+; + 1+; ? 0 ya 1; {2,4} kitni baar; | ya; ( ) group.`,
    `**BRE vs ERE vs PCRE (asli):** BRE (grep default) me + ? | ( ) sada akshar (GNU me \\+ \\? \\| se). ERE (grep -E, sed -E, awk) me seedhe. PCRE (grep -P) me \\d, \\w, lookbehind, lazy .*?. Mere test: BRE grep 'a+b' ne a+b, ERE ne aab.`,
    `**Escape (asli):** a.b ne axb bhi mila; a\\.b ne sirf a.b. Regex ke special akshar (. * [ ] ^ $ \\ ) text ho to \\ lagao ya grep -F.`,
    `**Greedy vs lazy (asli):** <b>.*</b> poori line ek; <b>.*?</b> (PCRE) do alag. HTML/JSON jaisi nested cheez regex se mat parse karo.`,
    `**Capture aur replace (asli):** sed -E 's/order=([A-Z])-([0-9]+)/\\2-\\1/' = 1001-A. Bash me [[ $s =~ ^order=([A-Z])-([0-9]+)$ ]] ke baad BASH_REMATCH ne A aur 1001.`,
    `**Locale ka asar (asli):** mera LANG khali (C locale): echo ÉCOLE | grep -ci 'école' = 0 (accent wale ka case-folding nahi). UTF-8 locale me alag ho sakta; mere VM me C.utf8 hai par maine us se nahi chalaya, isliye claim nahi.`,
    `**Backtracking khatra (asli):** (a+)+b par python re: a ke 18, 22, 24, 26 ke saath 0.017, 0.26, 0.863, 3.612 s (har 2 a par ~4 guna). grep -E 5000 a par 0.002 s. Ye ReDoS ki jad hai: user se aaya regex ya jisme nested + ho, dhyan se.`,
    `**Kab regex nahi:** structured data (JSON ke liye jq, CSV ke liye csv parser, HTML ke liye parser). Regex sirf line-pattern ke liye.`,
    `**Seema:** bash 5.2, GNU tools; zsh me glob/regex ke niyam alag. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run
ls tree/*/*.py -> tree/a/x.py tree/b/z.py   (glob, expanded by the shell)
s="order=A-1001"; [[ $s =~ ^order=([A-Z])-([0-9]+)$ ]] -> BASH_REMATCH: A 1001
printf 'a.b\\naxb\\n' | grep 'a.b' | wc -l -> 2 ; grep 'a\\.b' -> 1
echo 'a+b aab' | grep -o 'a+b' -> a+b ; grep -oE 'a+b' -> aab ; grep -oP '\\d+' -> 45 1200
python re  (a+)+b : N=18 0.017s 22 0.26s 24 0.863s 26 3.612s
grep -cE '(a+)+b' (5000 a + c) -> 0.002 s
LANG empty (C locale): echo ECOLE-accent | grep -ci -> 0`, note:NOTE},
  mistakes:[
    `**Glob aur regex ko ek maan lena.** *.txt glob hai; grep '*.txt' regex hai aur alag matlab.`,
    `**Regex se HTML/JSON parse karna.** Nested cheez par toot jaata; parser use karo.`],
  quiz:[
    {q:`ERE me + aur PCRE me kya extra?`, a:`**PCRE me \\d, lookbehind aur lazy .*? jaisi cheezein bhi (grep -P).**`},
    {q:`Backtracking ka asar kyun khatarnak?`, a:`**Nested quantifier par samay badhta jaata (mere test: a=26 par 3.6 s); ReDoS.**`}],
  recap:`Glob vs regex, building blocks, BRE/ERE/PCRE, escape, greedy vs lazy, capture, locale, backtracking, kab regex nahi.`,
  can:[`Glob aur regex ka farq bata sakte hain.`,`Sahi regex flavour chun kar simple pattern likh sakte hain.`] },
{ i:7, icon:'braces', title:'jq for JSON on the command line',
  hook:`jq JSON ke liye awk jaisa hai: query likho, field nikalo, filter karo. **Mere test (jq 1.7): .user.login se "alice", -r se bina quote ke alice; select(.price>200) se book aur bag; jahaan field hi nahi wahan null; --arg se shell variable surakshit; bade integer 12345678901234567890 par .n sahi, par .n+0 ne 12345678901234567000 diya.**`,
  points:[
    `**Analogy:** JSON ek bada dabba hai jisme dabbe; jq batata hai "dabba .user, usme .login nikalo".`,
    `**Basics (asli):** jq . pretty print; jq .user.login = "alice"; jq -r .user.login = alice (quote nahi); jq '.items | length' = 3; .items[0].name = "pen"; .items[].name sab naam. -c ek line me compact (mera 202 bytes).`,
    `**select aur map (asli):** [.items[] | select(.price>200) | .name] = ["book","bag"]; .items | map(.price) | add = 1160.5; sort_by(-.price) | .[0].name = "bag". group_by(.price>100) ne [1,2] (do group).`,
    `**null ka kaam (asli):** jo field nahi hai wahan jq null deta (error nahi): .missing aur .missing.deeper dono null; .note jo null hi hai null. // se default: (.qty // 0) * .price se null qty ko 0 maan kar total 271 (2*10.5 + 1*250 + 0*900). has("note") = true, has("zzz") = false.`,
    `**Output formats (asli):** @csv ne "pen",10.5 aur "book",250; "\\(.name)\\t\\(.price)" string interpolation; @tsv bhi. Report ke liye shell me seedha.`,
    `**-r ka farq shell me (asli):** U=$(jq .user.login) me "alice" (quotes ke saath), jq -r me alice. Comparison fail hone ka aam sabab.`,
    `**Shell variable --arg se (asli):** jq --arg n "$N" '.items[] | select(.name==$n) | .price' = 250 (N=book). --argjson k 100 se number. Quote me bhi shell variable seedha jq program me mat chipkao (injection aur toot-phoot).`,
    `**Errors aur exit code (asli):** jq '.id.x' (id number hai) -> "Cannot index number with string x". Kharab JSON par parse error, rc=5. jq -e null/false par rc=1, sahi value par 0: scripts me if jq -e ke liye.`,
    `**NDJSON aur slurp (asli):** line-wali JSON ko alag-alag pada ya -s se ek array: {"a":1} {"a":2} {"a":3} par jq -s 'map(.a)|add' = 6. Logs me aam.`,
    `**Precision ka jaal (asli):** jq 1.7 me bade integer ka literal bachta hai (.n = 12345678901234567890) par arithmetic (.n+0) float me gir kar 12345678901234567000 ban gaya. ID jaise bade number par arithmetic mat karo; 1.10 literal 1.10 hi bacha.`,
    `**Seema:** jq 1.7 par; purane 1.5/1.6 me kuch functions alag. yq/gojq maine nahi chalaye. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (jq 1.7) on a small made-up o.json
jq -r '.user.login' -> alice ; jq '.items|length' -> 3
jq -c '[.items[]|select(.price>200)|.name]' -> ["book","bag"]
jq '.items|map((.qty // 0)*.price)|add' -> 271
jq '.missing.deeper' -> null ; jq '.id.x' -> error: Cannot index number with string "x"
echo '{bad' | jq . ; echo rc=$? -> parse error, rc=5 ; jq -e '.note' -> rc 1 (null)
N=book; jq --arg n "$N" '.items[]|select(.name==$n)|.price' -> 250
U=$(jq .user.login o.json) -> "alice" (with quotes) ; with -r -> alice
{"n":12345678901234567890}: jq .n -> 12345678901234567890 ; jq '.n+0' -> 12345678901234567000`, note:NOTE},
  mistakes:[
    `**-r bhoole bina shell me compare karna.** "alice" aur alice alag; -r lagao.`,
    `**Shell variable ko jq program ke andar seedha daalna.** --arg use karo.`],
  quiz:[
    {q:`jq me missing field par kya milta aur default kaise?`, a:`**null milta; // se default (.qty // 0).**`},
    {q:`Shell me quotes ke bina string kaise?`, a:`**jq -r.**`}],
  recap:`Path, -r, select/map, null aur //, @csv, --arg, exit code, NDJSON, precision jaal, mere tests.`,
  can:[`jq se JSON me se field nikaal aur filter kar sakte hain.`,`jq ke -r, null aur --arg ke jaal bata sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
