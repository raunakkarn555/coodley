// Stage 7.4 · Chapter c7-4-2 Text Processing, Pipes & Redirection · topics 8-10
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, GNU grep 3.11, GNU sed 4.9, mawk 1.3.4 (awk yahi hai), jq 1.7, GNU coreutils/findutils): stdout/stderr redirection ke order, > se pehle truncate hone ka bug, here-doc/here-string, noclobber, tee, pipe ka exit code (pipefail, PIPESTATUS), SIGPIPE, pipe ki capacity (65,536 bytes), grep ke flags aur BRE/ERE/PCRE, sed ke substitutions aur -i ka inode/symlink/hardlink asar, awk reports, cut/sort/uniq/wc/tr/xargs ke jaal, regex backtracking (python re vs grep), jq ke queries, aur 300,000-line nakli nginx log (meri python script se banai, asli server ka nahi) par top IP, top URL, 5xx count, aur 3,000,010 lines (280 MB) par top-k ke timing. Mere bug/mixed: grep with bad regex ka rc maine pipe ke peeche napa to head ka 0 aaya (asli rc nahi dikha); python pipe-buffering test ne buffering dikhai hi nahi (bash echo har line flush karta hai) isliye us par claim nahi; sudo > file trap ka test nobody user se hua par /tmp/claude-0 ke permission se atka, isliye wo test kuch saabit nahi karta; sed -i symlink par link ko asli file bana gaya, uske baad ka --follow-symlinks wala step bekaar tha (ab link nahi tha); mera latency awk test me p95 nahi nikala, sirf avg aur max; LANG khali hai (C/POSIX locale), isliye locale wale kuch asar (grep -i accent, wc -m) yahan C locale ke hain aur LC_ALL=C sort me koi farq nahi dikha. GitHub API ka asli response maine nahi liya: sandbox me api.github.com is session me band tha (403) aur maine use bypass nahi kiya; jq practice ke liye maine GitHub jaisa dikhne wala namuna khud banaya (nakli, asli repo ka nahi), schema asli API se milta-julta hai, verify karo. gawk, ripgrep, column, Mac/BSD sed, zsh maine nahi chalaye. Nginx log nakli hai: asli traffic ke numbers nahi. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'activity', title:"Practice: from an Nginx access log find top 10 IPs, top 10 URLs and count of 5xx errors",
  hook:`Asli kaam: server ka access log, teen sawal: kaun se IP sabse zyada, kaun se URL, aur kitne 5xx. **Mera log NAKLI hai (meri python script ne 300,000 lines banayi, asli traffic nahi). Natija: top IP 10.0.0.1 36,483 hits; top URL / 82,002; 5xx = 11,303 (teen tareekon se same); ' 500 ' grep ne 5,672 diya jabki asli 500 status 5,666 (6 galat). Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** nginx combined log. Ek line: IP - - [time] "METHOD URL HTTP/1.1" status bytes "referer" "agent". Field 1 = IP, 7 = URL, 9 = status (space se bante fields).`,
    `**Mera data (nakli, flagged):** python script se 300,000 lines + ek jaanbujh kar kharab line "bad line without fields"; IP zipf jaisa (kuch IP bahut), URL weighted, status 70% 200. 29.4 MB. Asli production log ka behaviour (bots, long URLs, quoted spaces) isse zyada gandla hota.`,
    `**Top 10 IP (asli):** awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10 ne 0.185 s me 10.0.0.1 36,483; 10.1.0.2 18,548; 10.2.0.3 12,299; 10.3.0.4 9,323; 10.4.0.5 7,377... (meri generator ki zipf ka asar).`,
    `**Top 10 URL (asli):** wahi pattern $7 par: / 82,002; /static/app.js 40,866; /api/items 32,238; /login 27,077; /health 24,730; /static/app.css 21,758; /api/cart 16,162; /api/items/42 13,756; /checkout 11,085; /favicon.ico 11,015. Query-string wale URL (?q=) alag ginti ban jaate; chahiye to sed 's/?.*//' se hatao.`,
    `**5xx ginti, teen tareeke (asli):** awk '$9 ~ /^5/' | wc -l, grep -c '" 5[0-9][0-9] ', awk '$9>=500 && $9<600{n++} END{print n}': teeno 11,303.`,
    `**Naive grep ka jaal (asli):** grep -c ' 500 ' ne 5,672, par $9==500 wale 5,666: 6 extra isliye ki bytes field bhi 500 ho sakti (" 500 "). grep -c 500 ne 6,247 (kahin bhi 500). Field-aware awk behtar.`,
    `**Status table (asli):** 200 262,967; 301 8,548; 304 8,590; 401 2,881; 404 5,711; 500 5,666; 502 2,718; 503 2,919. 5xx ka hissa 11,303/300,000 ≈ 3.8% (apna hisaab).`,
    `**Kharab line (asli):** awk 'NF<10' ne "bad line without fields" pakdi. Aise lines $9 ko khali bana kar ginti bigad sakti; pehle filter. Mere $9 !~ /^[0-9]+$/ ne bhi wahi line dikhayi.`,
    `**Aage ke sawal (asli):** 5xx kis URL par zyada: / 3,109; /static/app.js 1,558; /api/items 1,161. Per-minute traffic: 01/Dec 21:32 par 181 lines (peak minute, nakli data). Bytes status-wise: awk '{b[$9]+=$10}' se.`,
    `**Tez kaise (asli):** awk array (awk '{c[$1]++} END{...}') 0.134 s vs awk | sort | uniq -c 0.198 s: array tez kyunki sort sirf unique keys par. Asli sawal "top 10" me dono theek.`,
    `**Seema:** nakli log; asli nginx ke format me custom log_format, IPv6, upstream time fields ho sakte. Maine nginx ka asli log nahi chalaya; nginx binary hai par ye pipeline text par hai. GoAccess/ELK/Loki maine nahi chalaye. Asli judge nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run on a SYNTHETIC log (300,000 lines + 1 bad line, made by my python script)
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10   (0.185 s)
 -> 36483 10.0.0.1 | 18548 10.1.0.2 | 12299 10.2.0.3 | 9323 10.3.0.4 | 7377 10.4.0.5 ...
awk '{print $7}' access.log | sort | uniq -c | sort -rn | head -10
 -> 82002 / | 40866 /static/app.js | 32238 /api/items | 27077 /login | 24730 /health ...
5xx: awk '$9 ~ /^5/' | wc -l = grep -c '" 5[0-9][0-9] ' = awk '$9>=500 && $9<600' = 11303
grep -c ' 500 ' -> 5672 vs awk '$9==500' -> 5666 (bytes field matched 6 times)
awk 'NF<10' -> bad line without fields`, note:NOTE},
  mistakes:[
    `**grep ' 500 ' se status ginna.** Bytes ya URL me bhi 500 aa sakta; $9 field dekho.`,
    `**Kharab ya asli se alag format wali lines ko dhyan na dena.** Pehle NF aur $9 numeric check.`],
  quiz:[
    {q:`Top 10 IP ka pipeline?`, a:`**awk '{print $1}' log | sort | uniq -c | sort -rn | head -10.**`},
    {q:`Mere test me grep ' 500 ' aur awk $9==500 alag kyun?`, a:`**Bytes field me bhi 500 tha (5,672 vs 5,666); awk ne sirf status dekha.**`}],
  recap:`Log ke fields, nakli data ka flag, top IP/URL, 5xx teen tareeke, grep jaal, kharab line, awk array vs sort|uniq aur seema.`,
  can:[`Access log se top IP, URL aur 5xx ginti nikaal sakte hain.`,`Field-aware ginti aur text-search ka farq samjha sakte hain.`] },
{ i:9, icon:'code', title:"Practice: use jq to extract fields from a GitHub API response",
  hook:`GitHub API JSON deta hai; jq se kaam ki cheez nikalo. **Honest baat: asli GitHub API response maine nahi liya: is session me api.github.com 403 aaya (GitHub access band) aur maine bypass nahi kiya. Isliye jq practice ek khud-banaya, GitHub jaisa dikhne wala namuna par hai (nakli, asli repo ka nahi). Natija: repo summary, 4 issues me se open 3 (31, 30, 28), bug label wale 31 aur 28, max comments issue 28 (7). Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** GitHub API ka JSON: ek repo ka object aur issues ki list. jq se naam, stars, language, license, open issues, labels, assignee nikalo.`,
    `**Mera data (nakli, flagged):** do chhoti files, gh_sample.json (repo object) aur gh_issues.json (4 issues), jo GitHub ke schema jaisa dikhti hain par maine khud likhi (example-org/demo-repo). Asli API me bahut zyada fields hote; verify karo.`,
    `**Repo summary (asli, mere namune par):** jq -c '{repo:.full_name, stars:.stargazers_count, lang:.language, license:.license.name, desc:.description}' = {"repo":"example-org/demo-repo","stars":128,"lang":"Python","license":"MIT License","desc":null}.`,
    `**TSV line (asli):** jq -r '[.full_name,.stargazers_count,.language] | @tsv' = example-org/demo-repo 128 Python (tab se). null description par jq -r '.description // "(no description)"' ne default dikhaya. topics | join(",") = "cli,linux".`,
    `**Issues ki list (asli):** jq length = 4; jq -r '.[] | "#\\(.number) \\(.state) \\(.title)"' ne #31 open Crash on empty input, #30 open Add --json flag, #29 closed Docs: typo, #28 open Slow on Windows. Sirf open: select(.state=="open") = 31, 30, 28.`,
    `**Labels (asli):** labels array of objects: select(any(.labels[]; .name=="bug")) se 31 aur 28. Saare labels: unique ne bug, enhancement, p1. Khali labels array wali issue 29: crash nahi, length 0.`,
    `**Assignee null (asli):** map(select(.assignee==null)) | length = 2. @csv me (.assignee.login // "-") se 31,"-",4; 30,"carol",0; 29,"-",1; 28,"bob",7. Nested null par // zaroori.`,
    `**Group aur max (asli):** group_by(.user.login) | map({u:.[0].user.login, n:length}) = alice 2, bob 1, dave 1. max_by(.comments) = {"number":28,"comments":7}. comments ka add = 12.`,
    `**Date (asli):** created_at ko fromdate | strftime("%d %b") se 20 Nov, 18 Nov, 10 Nov, 02 Nov. Z wali ISO string par chala.`,
    `**Asli API ke saath (theory, maine nahi chalaya):** curl -s https://api.github.com/repos/OWNER/REPO | jq ... Header me pagination (Link), rate-limit (bina token ke kam), issues list me pull requests bhi aati hain (pull_request field se alag). Token ko command line me nahi, env se do. Mere session me ye request band thi.`,
    `**Seema:** namuna nakli; asli response bada aur alag ho sakta. Asli judge nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run on a MADE-UP GitHub-shaped sample (real api.github.com was blocked: 403, not bypassed)
jq -c '{repo:.full_name,stars:.stargazers_count,lang:.language,license:.license.name,desc:.description}' gh_sample.json
 -> {"repo":"example-org/demo-repo","stars":128,"lang":"Python","license":"MIT License","desc":null}
jq -r '.[] | "#\\(.number) \\(.state) \\(.title)"' gh_issues.json -> #31 open ... #28 open Slow on Windows
jq -c '[.[]|select(.state=="open")|.number]' -> [31,30,28]
jq -r '.[]|select(any(.labels[]; .name=="bug"))|.number' -> 31 28
jq -r '.[]|[.number,(.assignee.login // "-"),.comments]|@csv' -> 31,"-",4 / 30,"carol",0 / 29,"-",1 / 28,"bob",7
jq -c 'max_by(.comments)|{number,comments}' -> {"number":28,"comments":7}`, note:NOTE},
  mistakes:[
    `**Nakli ya purane sample ko asli API response maan lena.** Asli me aur fields, null, aur pagination hoti; apne response par test karo.`,
    `**Token ko command line ya script me likh dena.** Env variable use karo, repo me commit nahi.`],
  quiz:[
    {q:`Null assignee par crash se bachne ka jq tareeka?`, a:`**(.assignee.login // "-") jaisa default.**`},
    {q:`Issues list me sirf bug label wali kaise?`, a:`**select(any(.labels[]; .name=="bug")).**`}],
  recap:`Repo summary, @tsv/@csv, select, labels, null assignee, group_by, max_by, date, asli API ki baatein (theory) aur mera nakli-namuna flag.`,
  can:[`GitHub jaise nested JSON se fields, filters aur reports nikaal sakte hain.`,`Null aur khali array wale fields ko safely handle kar sakte hain.`] },
{ i:10, icon:'trend', title:"Interview: How do you find the top 10 most frequent lines in a huge log file?",
  hook:`Jawab ka dhancha: pipeline pehle, phir "kitna bada" par sochna (memory, disk, locale). Ye "mera tareeka, naapi hui cheez nahi" wala page hai; numbers mere 3,000,010-line (280 MB, nakli) log ke. **Whole-line: sort | uniq -c | sort -rn | head ne 2.73 s, maxRSS 467 MB; awk array 5.12 s, 58 MB; sort -S 10M se 2.74 s, 18 MB.**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** sawaal ka mera jawab-dhancha; sab numbers mere VM ke, nakli log par.`,
    `**30 second jawab:** sort file | uniq -c | sort -rn | head -10. "uniq sirf padosi duplicates hatata, isliye pehle sort; -c ginti; phir ginti se ulta sort; head 10."`,
    `**Mera data (nakli, flagged):** 280 MB, 3,000,010 lines (mera 300,000-line log 10 baar). Unique lines 300,001; unique IP 1,751. (Asli log me unique lines bahut zyada hote.)`,
    `**Tareeke ka naapa (asli):** poori line: sort|uniq|sort 2.73 s, biggest child 467 MB; awk array 5.12 s, 58 MB. Sirf IP: awk|sort|uniq|sort 2.09 s; awk array 0.96 s; python Counter 1.22 s; teeno ~13 MB. Pehle 3 IP dono tareeke se same (364,830; 185,480; 122,990).`,
    `**Memory badhne par (asli):** sort -S 10M se sort ne sirf 10 MB buffer ki, baaki disk par temp files (mere test me ek waqt 31 sort temp files): 2.74 s, 18 MB. Yani RAM kam to bhi chalta, sirf dheema. -T se temp directory chuno.`,
    `**Kab kaun (andaza, mere numbers se):** unique keys kam ho to awk array/Counter tez aur halka. Unique keys bahut (poori line) ho to awk array ki memory badhti; sort disk par spill karke sambhal leta. Mere data me awk array whole-line par memory me chhota raha (58 MB) kyunki unique lines 300k hi the.`,
    `**sort ka aakhri head:** sort poora input maangta: sort big.log | head -1 me bhi 1.1 s (streaming nahi). Isliye top-N ke liye heap/Counter (python most_common) bhi ek option.`,
    `**Tie order (asli):** barabar counts me sort -rn ka order tay nahi (x:2 y:2 z:1 ko y x z diya). Interviewer pooche to batao.`,
    `**Locale (asli):** mere VM me LANG khali (C locale), isliye LC_ALL=C se sort me farq nahi dikha (1.53 s dono). Aksar UTF-8 locale me sort dheema hota, LC_ALL=C se tez (theory, mere VM par nahi dikha, verify karo). Parallel: sort --parallel=2 1.31 s vs --parallel=1 1.79 s (2 CPU).`,
    `**Follow-ups:** "ek line nahi, ek field?" awk/cut se field. "Distributed?" MapReduce/Spark ki soch (theory, maine nahi chalaya). "Approx chalega?" Count-min sketch jaisi cheez (theory). "Live stream?" tail -F | awk jaisa chalu counter.`,
    `**Seema:** nakli log, ek VM, 2 CPU, GNU sort/awk(mawk). Asli judge ya interviewer nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My run on SYNTHETIC 3,000,010 lines (280 MB), 2 CPU
whole-line sort|uniq -c|sort -rn|head : 2.73 s, biggest-child maxRSS 467 MB
whole-line awk array                  : 5.12 s, 58 MB
IP: awk|sort|uniq|sort 2.09 s | awk array 0.96 s | python Counter 1.22 s | each ~13 MB
sort -S 10M whole-line                : 2.74 s, 18 MB (31 temp files seen at one moment)
sort big.log | head -1 : 1.101 s ; LC_ALL=C sort 1.531 s vs default 1.537 s (my LANG is empty)
sort --parallel=2 1.309 s ; --parallel=1 1.794 s ; top 3 IPs same in both methods
(my way of answering, not a measured interview result)`, note:NOTE},
  mistakes:[
    `**uniq -c bina sort ke chalana.** Padosi duplicates hi gine jaate.`,
    `**Bade file ko poora cat/less kar ke Excel me kholna.** Streaming tools (awk, sort -S) use karo.`],
  quiz:[
    {q:`Top 10 frequent lines ka standard pipeline?`, a:`**sort | uniq -c | sort -rn | head -10.**`},
    {q:`Memory kam ho to sort ko kaise chalayein?`, a:`**sort -S <size> -T <tempdir>; baaki disk par spill (mere test: 10 MB buffer, 18 MB RSS).**`}],
  recap:`Pipeline, uniq ka rule, sort vs awk array vs Counter ka naapa, sort -S, sort ki roak, tie order, locale, parallel, follow-ups.`,
  can:[`Top-N frequent lines ka pipeline likh kar uska reason bata sakte hain.`,`Memory aur speed ke tradeoff par baat kar sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
