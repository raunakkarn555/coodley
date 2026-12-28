// Stage 7.4 · Chapter c7-4-2 Text Processing, Pipes & Redirection · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, GNU grep 3.11, GNU sed 4.9, mawk 1.3.4 (awk yahi hai), jq 1.7, GNU coreutils/findutils): stdout/stderr redirection ke order, > se pehle truncate hone ka bug, here-doc/here-string, noclobber, tee, pipe ka exit code (pipefail, PIPESTATUS), SIGPIPE, pipe ki capacity (65,536 bytes), grep ke flags aur BRE/ERE/PCRE, sed ke substitutions aur -i ka inode/symlink/hardlink asar, awk reports, cut/sort/uniq/wc/tr/xargs ke jaal, regex backtracking (python re vs grep), jq ke queries, aur 300,000-line nakli nginx log (meri python script se banai, asli server ka nahi) par top IP, top URL, 5xx count, aur 3,000,010 lines (280 MB) par top-k ke timing. Mere bug/mixed: grep with bad regex ka rc maine pipe ke peeche napa to head ka 0 aaya (asli rc nahi dikha); python pipe-buffering test ne buffering dikhai hi nahi (bash echo har line flush karta hai) isliye us par claim nahi; sudo > file trap ka test nobody user se hua par /tmp/claude-0 ke permission se atka, isliye wo test kuch saabit nahi karta; sed -i symlink par link ko asli file bana gaya, uske baad ka --follow-symlinks wala step bekaar tha (ab link nahi tha); mera latency awk test me p95 nahi nikala, sirf avg aur max; LANG khali hai (C/POSIX locale), isliye locale wale kuch asar (grep -i accent, wc -m) yahan C locale ke hain aur LC_ALL=C sort me koi farq nahi dikha. GitHub API ka asli response maine nahi liya: sandbox me api.github.com is session me band tha (403) aur maine use bypass nahi kiya; jq practice ke liye maine GitHub jaisa dikhne wala namuna khud banaya (nakli, asli repo ka nahi), schema asli API se milta-julta hai, verify karo. gawk, ripgrep, column, Mac/BSD sed, zsh maine nahi chalaye. Nginx log nakli hai: asli traffic ke numbers nahi. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'swap', title:'Standard streams — stdin, stdout, stderr, redirection (>, >>, 2>, &>)',
  hook:`Har command ke paas 3 default nali (stream) hoti hain: 0 stdin (input), 1 stdout (normal output), 2 stderr (error). Redirection inhe file ya doosre command se jodta hai. **Mere test: > ne file overwrite ki, >> ne append; sort d.txt > d.txt ne file ko 0 bytes kar diya; 2>&1 > f aur > f 2>&1 ka natija alag; noclobber ne dusra > rok diya.**`,
  points:[
    `**Analogy:** nal ke teen paaip: ek se andar paani (stdin), ek se saaf paani (stdout), ek se gandla paani (stderr). Alag alag nikalte hain taaki saaf paani ek bartan me, gandla doosre me.`,
    `**Numbers:** 0 = stdin, 1 = stdout, 2 = stderr. Mere /proc/self/fd me dikha: 0, 1, 2 alag jagah se jude (terminal, pipe, file).`,
    `**> aur >> (asli):** echo a > t; echo b > t ne sirf b chhoda (overwrite). echo c >> t ne b c (append). > file pehle hi file ko khali kar deta hai.`,
    `**2> aur &> (asli):** ek script jo out1 aur err1 dono likhti hai: > o.txt 2> e.txt se alag: o me out1 out2, e me err1 err2. &> both.txt me sab ek file me (out1 err1 out2 err2).`,
    `**Order ka jaal (asli):** > f 2>&1 (pehle stdout file par, fir stderr wahin) = dono f me. 2>&1 > f (pehle stderr abhi ke stdout par, fir stdout file) = stderr pipe/terminal par aaya, file me sirf out1 out2. Left se right padhte jao.`,
    `**Sabse mashhoor bug (asli):** sort d.txt > d.txt: shell pehle > se file khali karta hai, sort fir khali file padhta hai. Mere test me size 0 aayi. Sahi: sort d.txt -o d.txt ya temp file + mv.`,
    `**/dev/null:** 2>/dev/null se errors chhupao; > /dev/null se output. Mere test me bash s.sh > /dev/null ne sirf stderr dikhaya. Errors chhupane se asli galti bhi chhup jaati.`,
    `**Here-doc aur here-string (asli):** cat <<'EOT' me $HOME jaisa likha hai wahi chhapta; cat <<EOT me expand hokar /root. cat <<< "text" ek line stdin me. Script me multi-line text dene ka tareeka.`,
    `**exec aur fd (asli):** exec 3>f3.txt se naya fd 3; echo via3 >&3 likha; exec 3>&- band. Bade scripts me ek hi file me bahut baar likhne ke liye.`,
    `**noclobber, tee (asli):** set -C me echo 2 > nc.txt "cannot overwrite existing file"; >| se zabardasti. tee screen aur file dono: echo line | tee tee1.txt ne LINE chapi aur file me line likhi; tee -a append.`,
    `**sudo ka jaal (theory + mera test):** sudo echo x > /etc/f me > aapke shell ka hai, sudo ka nahi, isliye permission denied; sudo tee ya sudo sh -c use karo. Maine ye test nobody user se kiya par /tmp/claude-0 ke permission ne beech me roka, isliye wo test kuch saabit nahi karta; theory hai, verify karo.`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
bash s.sh > o.txt 2> e.txt   -> o: out1 out2 | e: err1 err2
bash s.sh &> both.txt        -> out1 err1 out2 err2
bash s.sh > x.txt 2>&1       -> both in x.txt
bash s.sh 2>&1 > y.txt | cat -> err1 err2 on pipe ; y.txt has out1 out2 only
echo a > t; echo b > t -> b ; echo c >> t -> b c
sort d.txt > d.txt  -> size 0 (file truncated before sort reads)
set -C ; echo 2 > nc.txt -> cannot overwrite existing file ; echo 3 >| nc.txt -> 3`, note:NOTE},
  mistakes:[
    `**sort f > f ya sed ... f > f.** Shell file pehle khali karta hai; data chala jaata. -o, -i ya temp file.`,
    `**2>&1 ko > file se pehle likhna.** Order left se right; sahi: > file 2>&1 ya &> file.`],
  quiz:[
    {q:`sort d.txt > d.txt ke baad file khali kyun?`, a:`**Shell > par file pehle truncate kar deta hai, sort tab khali padhta hai (mera test: 0 bytes).**`},
    {q:`> f 2>&1 aur 2>&1 > f me farq?`, a:`**Pehle me dono f me; dusre me stderr pipe/terminal par jaata, f me sirf stdout.**`}],
  recap:`Teen streams, >, >>, 2>, &>, 2>&1 ka order, truncate bug, here-doc, exec fd, noclobber, tee, mere tests aur seema.`,
  can:[`Stdout aur stderr ko alag ya ek saath file me bhej sakte hain.`,`> ke truncate bug se bach sakte hain.`] },
{ i:1, icon:'link', title:'Pipes — chaining small tools',
  hook:`Pipe | ek command ka stdout doosre ke stdin se jodta hai: chhote tools, ek kaam, mil kar bada kaam. **Mere test: false | true ka exit code 0 (pipe ka rc aakhri ka), pipefail se 1, PIPESTATUS se 1 0 1; yes | head turant ruk gaya (SIGPIPE, rc 141); pipe me 65,536 bytes bharne par full; grep bina --line-buffered ke teeno hit ek saath aaye (25.0), --line-buffered se 0.4 s ke gap par.**`,
  points:[
    `**Analogy:** assembly line: pehla kaarigar kaam karke turant agle ko pakda deta hai; poora saman ek saath godown me jama nahi hota.`,
    `**Philosophy:** har tool ek kaam acha karta (grep dhundhta, sort sajata, uniq gintiya); pipe se jodo. Mera top-IP pipeline: awk | sort | uniq -c | sort -rn | head.`,
    `**Exit code ka jaal (asli):** false | true ka rc=0. set -o pipefail ke baad rc=1. bash me PIPESTATUS array: false | true | false ke baad 1 0 1. Script me pipeline ki asli safalta ke liye pipefail.`,
    `**SIGPIPE (asli):** yes | head -n 3 turant khatam hua (0.002 s) kyunki head nikla to yes ko SIGPIPE mila; yes ka rc 141 (128 + 13). Bina iske yes hamesha chalta rehta.`,
    `**Pipe ki capacity (asli, mera Python):** non-blocking write se 65,536 bytes tak bhara, phir BlockingIOError: pipe full. Isliye likhne wala tab ruk jaata hai jab padhne wala dheema ho (backpressure).`,
    `**Streaming (asli):** pipe me data tukdon me bahta hai, poori file memory me nahi. Mere 3,000,010-line (280 MB) log par awk array (IP) ka maxRSS 13 MB.`,
    `**Buffering (asli):** grep jab pipe me output karta hai to block-buffered; teen hit sleep ke bavajood ek saath (25.0) dikhe; grep --line-buffered se 25.0, 25.4, 25.8. Live tail | grep | ... me --line-buffered zaroori. (Python ka pipe-buffering test maine kiya par wo buffering nahi dikha paya, isliye claim nahi.)`,
    `**Sort roke rakhta (asli):** sort ko saara input chahiye; sort big.log | head -1 me bhi 1.1 s lagi (3 million lines). Streaming tools (grep, awk, sed) turant output dete.`,
    `**Process substitution (asli):** diff <(printf 'a\nb\n') <(printf 'a\nc\n') ne 2c2 diff diya. echo <(true) = /dev/fd/63: ye file jaisa naam hai jo pipe ki taraf jaata. Named pipe: mkfifo ff; echo via-fifo > ff & cat ff = via-fifo.`,
    `**Kab pipe nahi:** jab ek hi tool kaam kare (cat file | grep x ki jagah grep x file); jab data dobara padhna ho (tee ya temp file); jab har command ka rc zaroori ho (pipefail).`,
    `**Seema:** bash 5.2; zsh/fish ka PIPESTATUS (pipestatus) alag naam. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (bash 5.2)
false | true ; echo $?               -> 0
set -o pipefail; false | true ; echo $? -> 1
false | true | false ; echo "\${PIPESTATUS[@]}" -> 1 0 1
yes | head -n 3  -> 0.002 s ; yes rc via PIPESTATUS = 141 (SIGPIPE)
pipe full after 65536 bytes (non-blocking write)
sh loop echo hit1..3 each 0.4 s | grep hit          -> all at 25.0
sh loop echo hit1..3 each 0.4 s | grep --line-buffered hit -> 25.0 25.4 25.8
diff <(printf 'a\\nb\\n') <(printf 'a\\nc\\n') -> 2c2 ; echo <(true) -> /dev/fd/63`, note:NOTE},
  mistakes:[
    `**Pipeline ke rc par bharosa jab pipefail na ho.** Beech ka command fail ho sakta aur rc 0 aata.`,
    `**Live log ko grep | awk me bhejna bina --line-buffered ke.** Output der se, ek saath aata.`],
  quiz:[
    {q:`yes | head ruk kyun jaata hai?`, a:`**head ke nikalne par yes ko SIGPIPE milta (rc 141).**`},
    {q:`Pipeline me kisi beech ke command ka fail pakadne ka tareeka?`, a:`**set -o pipefail ya PIPESTATUS.**`}],
  recap:`Pipe, philosophy, pipefail/PIPESTATUS, SIGPIPE, 65,536 bytes, streaming, buffering, sort ki roak, process substitution, fifo.`,
  can:[`Chhote tools ko pipe se jod kar report bana sakte hain.`,`Pipe ke rc aur buffering ke jaal bata sakte hain.`] },
{ i:2, icon:'search', title:'grep — patterns, -r, -i, -v, -E, -n, context flags',
  hook:`grep lines me pattern dhundta hai. **Mere test (GNU grep 3.11): 5-line log me ERROR 1, -i se error bhi (2 lines); -v INFO se 4; -E me | aur + sahi; BRE me a+b me + shabd-roop; \\d sirf -P me; greedy .* ne dono tag ek kar diye, -P ki .*? ne alag; (a+)+b par python re 26 a par 3.6 s aur grep 5000 a par 0.002 s.**`,
  points:[
    `**Analogy:** kitaab me highlighter: har line dekho, jisme shabd mile use nikaalo.`,
    `**Basic (asli):** grep -n ERROR app.log ne 2:... line number ke saath. -i case ignore (ERROR aur error dono, 2 lines). -v ulta (INFO ke bina 4). -c ginti. -o sirf match; -l sirf file naam; -L jisme nahi mila.`,
    `**Context (asli):** grep -A1 -B1 payment ne match ke upar-niche ek-ek line (-C2 dono taraf). Log me galti ke aas-paas dekhne ke liye.`,
    `**-r (asli):** grep -rn TODO tree ne a/x.py aur b/y.txt dono mile; --include='*.py' se sirf .py; --exclude-dir=b se b chhoda.`,
    `**BRE vs ERE vs PCRE (asli):** grep 'a+b' (BRE) me + sada akshar; a+b ko sirf "a+b" mila. grep -E 'a+b' me + matlab "ek ya zyada": aab mila. grep 'a\\+b' (GNU extension) bhi aab. \\d sirf grep -P me chala (45 1200); BRE me \\d ne kuch nahi diya.`,
    `**Lookbehind (asli, -P):** grep -oP '(?<=code=)\\d+' ne 502 nikala; -P PCRE hai, GNU grep me hai par har jagah nahi (macOS ka grep me nahi, theory).`,
    `**Greedy (asli):** '<b>x</b><b>y</b>' par -oE '<b>.*</b>' ne poori line ek match; -oP '<b>.*?</b>' ne do alag. Regex lalchi hota.`,
    `**Dot ka jaal (asli):** a.b ne a.b aur axb dono (2); a\\.b ne ek. ^abc sirf line ke shuru wale (1). -F fixed string: special akshar ko sada text (users:42 mila).`,
    `**Exit code (asli):** mila to 0, nahi mila to 1, galat regex par 2 (mera test ne "Invalid regular expression" dikhaya par rc maine head ke peeche napa, to 0 aaya: meri galti). -q chhupchap, script me if grep -q ke liye.`,
    `**Speed (asli):** 300,000-line log par grep -c '" 5[0-9][0-9] ' 0.041 s; awk '$9>=500' 0.151 s. grep seedha tez. (Mere VM par, ek run.)`,
    `**Catastrophic backtracking (asli, mera Python re):** (a+)+b par a ke 18, 22, 24, 26 ke saath 0.017, 0.26, 0.863, 3.612 s: har kadam par lagbhag double. GNU grep -E ne 5000 a par bhi 0.002 s (alag engine; -P me backtracking ka khatra, andaza). User ke diye regex ko seedhe mat chalao.`
  ],
  code:{demo:false, src:`# My run (GNU grep 3.11)
grep -n ERROR app.log -> 2:...ERROR... ; grep -ni error -> lines 2,4 ; grep -v INFO | wc -l -> 4
echo 'a+b aab' | grep -o 'a+b' -> a+b ; grep -oE 'a+b' -> aab ; grep -oP '\\d+' on 'price 45 and 1200' -> 45 1200
grep -oP '(?<=code=)\\d+' -> 502
echo '<b>x</b><b>y</b>' | grep -oE '<b>.*</b>' -> whole ; grep -oP '<b>.*?</b>' -> two
grep -q ERROR -> rc 0 ; grep -q NOPE -> rc 1
python re  (a+)+b on 'a'*N+'c': N=18 0.017s, 22 0.26s, 24 0.863s, 26 3.612s
grep -cE '(a+)+b' on 5000 a + c -> 0.002 s`, note:NOTE},
  mistakes:[
    `**Regex special akshar (. * [ $) ko text samajhna.** Text ho to grep -F.`,
    `**grep ke exit code ko error maanna.** 1 ka matlab sirf "nahi mila".`],
  quiz:[
    {q:`BRE me + aur ERE me + me farq?`, a:`**BRE me sada akshar (GNU me \\+ chahiye); ERE (-E) me "ek ya zyada".**`},
    {q:`Greedy match se bachne ka PCRE tareeka?`, a:`**Non-greedy .*? (grep -P).**`}],
  recap:`grep ke basic flags, context, -r, BRE/ERE/PCRE, lookbehind, greedy, dot ka jaal, exit codes, speed, backtracking.`,
  can:[`grep se log me line, context aur count nikaal sakte hain.`,`BRE/ERE/PCRE ka farq bata sakte hain.`] },
{ i:3, icon:'wrench', title:'sed — substitution and in-place edit',
  hook:`sed stream editor hai: line par line, s/purana/naya/. **Mere test (GNU sed 4.9): s/hello/hi/ pehla hi badalta, /g sab, /2 sirf doosra; -i ne file badli par inode badal diya (2293987 se 2294004) aur hard link toot gaya (h1=r, h2=q); sed -i ne symlink ko hi asli file se badal diya; s/.*// ne har line ka text mita diya.**`,
  points:[
    `**Analogy:** word-processor ka "find & replace" par seedha pipe me, line-line, bina file khole.`,
    `**Substitute (asli):** s/hello/hi/ -> "hi hello"; s/hello/hi/g -> "hi hi"; s/hello/hi/2 -> "hello hi". Pehla match by default.`,
    `**Delimiter aur &:** s#/usr#/opt# se slash escape nahi karna (mere test: /opt/bin). & poora match: abc par s/b/[&]/ = a[b]c. Groups: sed -E 's/order=([A-Z])-([0-9]+)/\\2-\\1/' ne order=A-1001 ko 1001-A.`,
    `**Print/delete (asli):** sed -n '2,3p' ne 2 lines; sed 1d pehli hatai (5 bachi); sed -n '/ERROR/p' ek; sed -n '$p' aakhri; sed -n '2~2p' har doosri (3). -n ke bina sed har line chhapta.`,
    `**In-place -i (asli):** sed -i.bak 's/INFO /info /' work.log ne work.log badli aur work.log.bak banai. Natija wahi jo bina -i ke sed ka output tha (diff khali).`,
    `**-i ka kaala paksh (asli):** file asal me badli nahi, nayi banakar badli jaati: inode 2293987 se 2294004. Hard link toot gaya (h1=r, h2=q). Symlink par sed -i ne link ko hata kar usi naam par regular file (-rw-r--r--) bana di aur asli real file x hi rahi. (Mera uske baad ka --follow-symlinks step bekaar tha: ab link tha hi nahi.)`,
    `**Galat regex se saaf (asli):** s/.*// -i se har line ka text mita; 6 lines ki file 6 bytes (sirf newline). Pehle bina -i chalao, ya -i.bak.`,
    `**Multiple commands (asli):** -e '1i top' -e '$a end' ne upar top aur neeche end jodi; s/a/A/;s/b/B/ ek saath.`,
    `**Variable ka jaal (asli):** V='a.b'; sed "s/$V/X/g" ne axb aur a.b dono badle (. har akshar). Escape karke: V ko sed 's/[.[\\*^$/]/\\\\&/g' se guzaro; tab sirf a.b badla. $ wali replacement: s/\\$5/$6/ ne price $6.`,
    `**CRLF (asli):** printf 'a\\r\\nb\\r\\n' | sed 's/\\r$//' ne Windows line-end hataye (od -c me sirf \\n).`,
    `**GNU vs BSD (theory, maine nahi chalaya):** macOS ke sed me sed -i '' 's/a/b/' chahiye. Script portable banani ho to sed -i.bak ya perl/python. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run (GNU sed 4.9)
echo hello hello | sed 's/hello/hi/' -> hi hello ; /g -> hi hi ; /2 -> hello hi
echo order=A-1001 | sed -E 's/order=([A-Z])-([0-9]+)/\\2-\\1/' -> 1001-A
sed -i.bak 's/INFO /info /' work.log -> work.log + work.log.bak
inode before 2293987, after sed -i 2294004 ; hard link h2 stays old: h1=r h2=q
ln -sf real lnk; sed -i 's/x/y/' lnk -> lnk becomes regular file, real still x
sed -i 's/.*//' w2.log -> 6 lines, 6 bytes (newlines only)
V='a.b'; sed "s/$V/X/g" on 'axb a.b' -> X X (dot matched x)`, note:NOTE},
  mistakes:[
    `**sed -i bina backup ya pehle dry-run ke.** Galat regex file mita sakta; pehle bina -i se output dekho.`,
    `**Shell variable ko seedha regex me daalna.** Variable ke special akshar (.) regex ban jaate; escape karo ya -F wale tool.`],
  quiz:[
    {q:`sed -i ke baad hard link ka kya hota hai?`, a:`**Nayi inode banti, hard link toot jaata (mera test: h1=r, h2=q).**`},
    {q:`s/a/b/ aur s/a/b/g me farq?`, a:`**Pehla sirf har line ka pehla match; g sab.**`}],
  recap:`s///, flags, delimiter, &, groups, -n p/d, -i aur uska inode/symlink/hard link asar, multiple commands, variable ka jaal, CRLF, GNU vs BSD.`,
  can:[`sed se substitution aur line filtering kar sakte hain.`,`-i ke khatre bata kar safely use kar sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
