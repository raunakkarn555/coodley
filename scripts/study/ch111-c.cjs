// Stage 7.4 · Chapter c7-4-3 Bash Scripting & Automation · topics 8-10
const NOTE = 'Asli maine (Ubuntu 24.04 VM, bash 5.2.21, dash (/bin/sh), shellcheck 0.9.0, cron 3.0 apt se install karke mera apna cron daemon kuch minute chalaya aur band kiya, systemd-analyze calendar/verify (systemd chal nahi raha, sirf offline parser), PostgreSQL 16 apna temp cluster /tmp/pgl port 5460, git bare repo, python3 http.server): shebang aur chmod, source vs run, CRLF error, quoting aur word splitting, arithmetic, array, conditionals ([ ] vs [[ ]], A && B || C), loops (ls ka split, nullglob, read -r, last line bina newline, pipe ke subshell me variable ka kho jaana, loop me cat ka stdin kha jaana), functions/arguments/exit codes, set -e ke gaps, trap EXIT/ERR/INT, mktemp, shellcheck ke warnings, cron ka environment (PATH, pwd, % ka jaal), getopts/heredoc/process substitution, ek backup script (pg_dump, gzip, sha256, flock, retention, restore test) aur ek deploy script (pull, test, restart, health check, rollback). Mere bug/mixed: mere deploy.sh me restart hui app ne flock wala fd (9) inherit kar liya, isliye lock hamesha pakda raha aur agla deploy kai baar already running bola; fix 9>&- se kiya aur poore scenarios dobara chalaye; pehli run ke natije fenke; crash wali app ka log rollback ki restart ne overwrite kiya isliye crash line nahi dikhi; ek bar mera pehla pkill cron par ek second ke liye nahi laga (process ruk kar band hua, baad me confirm kiya); shellcheck ka output bahut lamba tha, maine sirf codes chhaanti; time-based numbers ek run ke hain (andaza). Upload step asli S3/scp/rclone nahi: ek local directory ko REMOTE maana, sha256 se verify kiya, to cloud upload ka natija nahi hai. Deploy asli server par nahi: ek tiny python http app, systemd/nginx/docker nahi, restart = kill + nohup. systemd timer sirf offline verify hua; systemctl start/enable, journald, Persistent=true ka asli behaviour maine nahi chalaya (verify karo). zsh/fish, gawk, Windows/WSL maine nahi chalaye. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'package', title:"Practice: write a backup script that dumps a database, compresses it, uploads it and deletes backups older than 7 days",
  hook:`Practice: DB dump, gzip, upload, 7 din se purane delete. **Mera lab: PostgreSQL 16 apna temp cluster (50,000 rows), pg_dump | gzip se 1,092,488 bytes ki file, sha256 se verify, "upload" ek local directory me (asli S3/scp nahi), purane (touch -d se banaye) 8 files delete, restore test me 50,000 rows wapas. Bina pipefail ke ek galat dump 20 bytes ka "safal" backup ban gaya. Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** ek script jo (1) DB dump kare, (2) compress kare, (3) upload kare, (4) 7 din se purane backups hataye, aur fail par chupchap na rahe.`,
    `**Mera lab (asli):** Postgres 16 apna temp cluster (port 5460), shop database, orders table me 50,000 rows. Script: set -euo pipefail, flock, mktemp, trap, pg_dump | gzip, gzip -t, mv, sha256sum, cp, sha256sum -c, find -mtime +7 -delete. shellcheck ne clean bataya.`,
    `**Dump aur compress (asli):** pg_dump -h host -p port shop | gzip -c > tmp. Natija shop-20261206-121346.sql.gz = 1,092,488 bytes. gzip -t se file saabit-theek.`,
    `**Atomic file (asli):** pehle .part.XXXXXX temp me likho, gzip -t ke baad hi mv se final naam: aadhi bani file kabhi final naam par nahi. trap 'rm -f tmp' EXIT se fail par temp saaf.`,
    `**Checksum aur upload (asli):** sha256sum se .sha256 file; copy ke baad REMOTE me sha256sum -c. Mera "remote" ek local directory hai jo S3/scp ki jagah khadi hai: asli cloud upload, credentials, network failure maine nahi chalaye. Asli me aws s3 cp / rclone / scp yahin lagega (theory).`,
    `**Retention (asli):** touch -d "3/8/10 days ago" se nakli purane backups (local aur remote dono), phir script chali: "pruned 8 old files": 8 aur 10 din wale 2 files x 2 jagah x 2 backup = 8; 3 din wala bacha. find ... -mtime +7 -print -delete.`,
    `**find -delete ka order jaal (asli, alag scratch dir):** find . -delete -name '*.gz' ne sab kuch (old.gz, new.gz, keepme.txt) hata diya, 0 files bachi. Sahi: find . -type f -name '*.gz' -mtime +7 -print -delete (delete aakhir me). Pehle -print se dry-run.`,
    `**Fail par (asli):** DB=nosuchdb se pg_dump fail: script ne "database does not exist" dikhaya, rc=1, local me file count 6 se 6 (kuch nahi bana), .part nahi bacha. Mera bina-pipefail variant: 20 bytes ki "safal" backup (uncompressed size 0) bani aur upload bhi ho gayi: pipeline ka rc gzip ka tha. pipefail zaroori.`,
    `**Ek saath do run (asli):** flock -n 9 se dusri run "another backup is running, exit". Cron overlap se bachne ke liye.`,
    `**Corruption pakda (asli):** remote copy me 1 byte badli to sha256sum -c ne "1 computed checksum did NOT match". Restore test: gunzip | psql se shop_restore me 50,000 rows. Bina restore test ke backup par bharosa nahi (mera tareeka).`,
    `**Cron line aur seema:** 30 2 * * * /opt/backup/backup.sh >> /var/log/backup.log 2>&1 (likhi, is script ke liye dobara nahi chalayi). Time: ek run 0.275 s (chhota data; andaza). Nahi chalaya: asli S3/scp/rclone upload, encryption (gpg), bade DB (pg_dump ka time/lock), mysql, point-in-time backup, off-site retention. Asli judge nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: Postgres 16 temp cluster, 50,000 rows; REMOTE = a local directory (not real S3/scp)
set -euo pipefail ; exec 9>lock ; flock -n 9 || exit 0 ; tmp=$(mktemp ...) ; trap 'rm -f "$tmp"' EXIT
pg_dump ... shop | gzip -c > "$tmp" ; gzip -t "$tmp" ; mv "$tmp" shop-STAMP.sql.gz
sha256sum > .sha256 ; cp to remote ; sha256sum -c ; find ... -mtime +7 -print -delete
run 1: uploaded shop-20261206-121346.sql.gz 1092488 bytes ; run 2: pruned 8 old files
DB=nosuchdb: rc=1, files 6 -> 6 ; same without pipefail: kept 20-byte "backup" (uncompressed 0)
2 runs at once: second -> another backup is running, exit ; 1 byte flipped on remote -> checksum did NOT match
restore: gunzip | psql shop_restore -> 50000 rows
find . -delete -name '*.gz' (scratch) -> 0 files left (deleted everything)`, note:NOTE},
  mistakes:[
    `**pg_dump | gzip bina pipefail.** DB fail ho to bhi gzip ka rc 0: 20 bytes ka jhootha backup.`,
    `**Backup ka restore kabhi na jaanchna.** File bani = backup nahi; restore test karo.`],
  quiz:[
    {q:`Backup file adhoori na bane iska tareeka?`, a:`**Temp me likho, gzip -t se jaancho, phir mv se final naam (atomic).**`},
    {q:`Mere test me bina pipefail ke kya hua?`, a:`**pg_dump fail par bhi 20 bytes ki "safal" backup bani aur upload hui.**`}],
  recap:`Dump, gzip, atomic file, checksum, "upload" (local), retention, find -delete jaal, fail test, flock, restore test aur seema.`,
  can:[`Safe backup script (pipefail, flock, checksum, retention) likh sakte hain.`,`Restore test ki zaroorat samjha sakte hain.`] },
{ i:9, icon:'rotate', title:"Build: a deploy.sh script that pulls code, installs dependencies, runs tests, restarts the app and rolls back on failure",
  hook:`Build: deploy.sh jo code pull kare, dependencies lagaye, tests chalaye, app restart kare, aur fail par wapas jaye. **Mera lab: git bare repo + ek tiny python http app (127.0.0.1:8099), asli server/systemd/nginx nahi. Natija: v2 (test fail) par app nahi chhuyi, v1 chalta raha; v3 (test pass par app crash) par health check fail, rollback, v1 wapas; v4 fix ke baad v4. Mera asli bug: restart hui app ne flock fd inherit kar liya aur agla deploy "already running" kehta raha. Asli judge nahi chalaya.**`,
  points:[
    `**Sawal:** ek script: git se naya code, dependencies, tests, restart, health check, fail par rollback.`,
    `**Mera lab (asli):** bare repo origin.git, work (meri commits v1..v4), live (deploy ka folder), ek chhoti python http app jo VER string deti. Deps step = install_deps.sh (lab me kuch install nahi). Tests = python unittest. Restart = purani process kill + nohup se nayi. Health = curl -fsS 127.0.0.1:8099 (8 koshish, 0.3 s gap).`,
    `**Flow (asli):** prev=$(git rev-parse HEAD) yaad rakho; git fetch + reset --hard origin/main; deps; tests; stop; start; healthy? nahi to rollback (git reset --hard prev, restart, healthy). Ek flock se do deploy ek saath nahi.`,
    `**v1 (asli):** pehla deploy: "ok, serving v1".`,
    `**v2: test fail (asli):** VER="2" par test fail: "tests failed, NOT restarting; reverting checkout", rc=1, app v1 hi serve karta raha, live HEAD v1. Restart se pehle tests ka fayda.`,
    `**v3: test pass, app crash (asli):** code PORT_NEW env padhta jo prod me nahi: tests pass par app start par crash. Health check fail: "FAILED -> rolling back to 173aaca", "rollback ok, serving v1", rc=1. Yahi health check ki zaroorat.`,
    `**v4 fix (asli):** "ok, serving v4". Bina badlav ka dobara deploy: "already up to date and healthy".`,
    `**Mera BUG (asli, mera pichhla natija fenka):** pehli run me deploy.sh ne flock ka fd 9 khola; nohup se chalayi app ne wo fd inherit kar liya aur app chalti rahi, to lock chhuta hi nahi: agla har deploy "deploy already running". Fix: app ko 9>&- se chalao (fd band). Fix ke baad lock free: flock -n ... true safal, aur concurrent test me doosra deploy sahi "already running" bola.`,
    `**Do aur baatein (asli):** app ko bina naye commit ke maar diya to deploy ne health fail dekh kar poora rasta chala aur "ok, serving v4" kiya (rollback nahi). live me meri junk line app.py me daali: reset --hard ne use hata diya; baad me bhi 2 untracked files (.pid, pycache) rahi. Rollback ka log: crash wali app ka error maine nahi dekha kyunki rollback ki restart ne app.log overwrite kiya (logs append karo).`,
    `**Asli duniya ke liye (theory, maine nahi chalaya):** systemd restart, zero-downtime (blue-green), database migration ke saath rollback (data aage nahi jaata), dependencies ka cache (npm ci, pip), secrets, asli reverse proxy. Rollback sirf code ka; DB migration wapas lena alag kaam.`,
    `**Seema:** ek VM, local git, tiny app, restart = kill + nohup; systemd/nginx/docker/CI nahi. Asli judge nahi chalaya. **Verify karo.**`
  ],
  code:{demo:false, src:`# My lab: git bare repo + tiny python http app on 127.0.0.1:8099 (not a real server)
prev=$(git rev-parse HEAD); git fetch; git reset --hard origin/main
bash install_deps.sh ; python3 -m unittest -q || { git reset --hard $prev; exit 1; }
stop_app; start_app ; healthy || rollback
v1: ok, serving v1
v2 (test fails): tests failed, NOT restarting; reverting checkout ; still serving v1 (rc=1)
v3 (tests pass, app needs PORT_NEW): FAILED -> rolling back to 173aaca ; rollback ok, serving v1 (rc=1)
v4: ok, serving v4 ; redeploy: already up to date and healthy
MY BUG: app started by deploy.sh inherited flock fd 9 -> every later deploy: "deploy already running"
FIX: nohup python3 app.py ... 9>&- &   (then lock is free; concurrent run is blocked correctly)`, note:NOTE},
  mistakes:[
    `**Lambe chalne wale process ko script ke fd inherit hone dena.** flock ya pipe fd app ke saath jinda rehta; start karte waqt 9>&-.`,
    `**Sirf tests par bharosa, health check nahi.** Tests pass par app start par crash ho sakti (mera v3); restart ke baad health check.`],
  quiz:[
    {q:`Mere deploy me "already running" baar baar kyun aaya?`, a:`**Restart hui app ne flock ka fd inherit kar liya; 9>&- se band karna tha.**`},
    {q:`Rollback kab trigger hota?`, a:`**Restart ke baad health check fail hone par (git reset --hard prev, restart).**`}],
  recap:`Flow, v1..v4 scenarios, test-fail, health-check rollback, mera flock fd bug, dirty tree, asli duniya ki baatein aur seema.`,
  can:[`Pull, test, restart, health check aur rollback wala deploy script likh sakte hain.`,`flock fd inherit jaise subtle bug samjha sakte hain.`] },
{ i:10, icon:'ban', title:"Interview: What does set -euo pipefail do?",
  hook:`Teen alag option ek line me: -e (fail par ruko), -u (unset variable error), -o pipefail (pipeline ka koi hissa fail to fail). Ye "mera tareeka, naapi hui cheez nahi" wala page hai; jawab ka dhancha mera, outputs mere VM ke. **Mere test: false par ruka, $NOPE par "unbound variable", false | true pipefail ke saath rc=1; par set -e me if f, || true, local v=$(false), ! false aur (( i++ )) jaise gaps.**`,
  points:[
    `**Mera tareeka, naapi hui cheez nahi:** jawab ka dhancha mera; sab outputs mere bash 5.2 ke.`,
    `**30 second jawab:** "-e: koi command non-zero de to script turant ruk jaye. -u: unset variable padhna error. -o pipefail: pipeline ka rc aakhri command ka nahi, sabse pehle fail wale ka. Milkar chhoti galti ko chupchap chalne se rokte; par set -e me gaps hain, isliye ye poori suraksha nahi."`,
    `**-e ka example (asli):** cd /nonexistent_dir fail hui to bina -e ke script chalti rahi (galat directory me); -e ke saath wahin ruk gayi (rc=1).`,
    `**-u ka example (asli):** echo "$NOPE" -> "NOPE: unbound variable" aur ruka. rm -rf "$DIR/"* me DIR khali hota to bina -u ke /* banta (maine sirf echo se dekha).`,
    `**pipefail ka example (asli):** false | true bina pipefail ke rc 0; pipefail ke saath rc 1. pg_dump | gzip ka mera backup: bina pipefail ke 20 bytes ka "safal" backup.`,
    `**Follow-up: -e ke gaps (asli):** (1) if f, f || ... ke andar function ke beech ka fail nahi pakda. (2) cmd || true niglata. (3) local v=$(false) ka rc local ka hota. (4) ! cmd par nahi ruka. (5) && list ka fail ruka nahi. (6) ((i++)) jab i=0 to exit 1 aur script ruk gayi. (7) grep ka "na mila" (rc 1) pipeline me script maar sakta.`,
    `**Follow-up: -x aur trap:** bash -x se har command dikhta; trap ERR ne "ERR at line 5 rc=1" diya; trap EXIT safai, par SIGKILL par nahi.`,
    `**Follow-up: -e ke bajaay kya?** Zaroori command par khud check: cmd || { echo fail >&2; exit 1; }; ya shellcheck. Kuch log set -e ke bina explicit rc check pasand karte (rai alag-alag; mera tareeka: -euo pipefail + zaroori jagah explicit check).`,
    `**Follow-up: sh me?** pipefail dash me nahi hota; #!/bin/bash likho (mera dash test: [[ ]] aur arrays nahi).`,
    `**Gotcha one-liner:** set -euo pipefail ke baad bhi cmd1 | cmd2 me SIGPIPE (rc 141) ko fail maan sakta (yes | head jaise, mera pichhla page). Aksar sach me galat nahi par script ruk sakti.`,
    `**Seema:** bash 5.2; asli interviewer nahi, asli judge nahi. **Verify karo.**`
  ],
  code:{demo:false, src:`# My answer skeleton + my VM outputs (bash 5.2)
set -e : false -> stops (rc=1)           set -u : echo "$NOPE" -> unbound variable
false | true -> rc 0 ; set -o pipefail -> rc 1
set -e gaps (all printed "reached" or did not stop): f() inside if/|| ; false || true ; local v=$(false) ; ! false
((i++)) at i=0 -> script killed by set -e (exit status 1)
pg_dump | gzip without pipefail -> 20-byte fake backup kept
trap EXIT: ran on exit 0/4/INT, NOT on kill -9
(my way of answering, not a measured interview result)`, note:NOTE},
  mistakes:[
    `**"set -e se script poori tarah safe" bol dena.** If, ||, local, (( )) ke gaps batao.`,
    `**-o pipefail ko -e ka hissa maan lena.** Alag option; pipefail ke bina pipeline ka beech ka fail chhup jaata.`],
  quiz:[
    {q:`set -euo pipefail me -u kya karta?`, a:`**Unset variable padhne par error de kar ruk jaata (mera test: NOPE: unbound variable).**`},
    {q:`set -e ka ek gap?`, a:`**if f ya f || ... ke andar function ke beech ke fail nahi pakadta (ya ((i++)) at 0 jaisi cheez script maar deti).**`}],
  recap:`-e, -u, pipefail ke ek-ek example, set -e ke gaps, -x aur trap, sh me pipefail, mera tareeka.`,
  can:[`set -euo pipefail ko 30 second me examples ke saath samjha sakte hain.`,`set -e ke gaps bata kar sahi tareeka suggest kar sakte hain.`] }
].map(t=>({...t,slug:S(t.title)}));
