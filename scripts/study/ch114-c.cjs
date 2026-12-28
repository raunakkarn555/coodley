// Stage 7.5 · Chapter c7-5-2 Rewriting History & Power Tools · topics 10-15
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repos; asli GitHub nahi, secret nakli FAKE; isolated gitconfig): amend (hash badla, reflog), fixup + autosquash --root, reset soft/mixed/hard (status aur content), hard reset se unstaged edit gayi, revert (plain, merge bina -m error, -m 1), interactive rebase 8 se 3 (script se todo), stash (push -m, list, -u), cherry-pick (-x, same-parent, dobara, conflict+abort), reflog recovery (9 se 4 se 9), bisect run (17 commits, planted bug), blame/-S/-G/-L, worktree add/list/remove, hooks (pre-commit, commit-msg, --no-verify, fresh clone me nahi), secret removal (rm kaafi nahi, git-filter-repo pip se, force push, gc --prune=now, filter-branch). Mere bug/mixed: git revert -q invalid tha (usage), dobara chalaya; pehle cherry-pick --no-commit adhoora chhoda aur switch ne mana kiya; cherry-pick jab parent HEAD tha to same hash aaya (mera naya-hash anuman tootaa); bisect reset -q invalid, bisect khula reh gaya aur worktree test me warning aayi; stash apply/pop/branch ka natija mere test me saaf nahi aaya, claim nahi; pehla pre-commit hook removed lines par bhi ruka; filter-repo ne remotes hata di; force-with-lease pehle stale info se rejected. Nahi chalaya: submodule, subtree, rebase conflict, --onto, Husky aur lint-staged (npm install nahi), revert ka revert, cherry-pick range, GitHub secret scanning/push protection/support se cache hatana, asli GitHub par kuch. Reflog expiry defaults aur bisect step counts andaze/verify karo. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'shield', title:'Git hooks — pre-commit, commit-msg, Husky and lint-staged',
  hook:`Hooks wo scripts hain jo Git khud chalata hai. **Mere test: core.hooksPath .githooks ke saath pre-commit ne console.log wale commit ko roka (rc 1), commit-msg ne bina "feat:/fix:" ke message roka, sahi message par rc 0, --no-verify se dono bypass; fresh clone me hooksPath khaali tha aur console.log wala commit chal gaya. Meri galti: pehla pre-commit removed lines bhi dekhta tha. Husky/lint-staged maine install nahi kiye.**`,
  points:[
    `**Analogy:** gate par guard: bina check ke andar nahi (pre-commit), form ka format galat to wapas (commit-msg).`,
    `**Hooks kahan:** .git/hooks/ me sample files (applypatch-msg.sample, commit-msg.sample ...). .sample hata kar executable banao to chalta hai.`,
    `**pre-commit (asli):** commit se pehle; exit non-zero to commit ruk. Mera script git diff --cached me nayi console.log dhundta tha: rc 1 aur "commit roka".`,
    `**Meri galti (asli):** pehla version grep 'console.log' poore diff par tha, to removed line ("-console.log") par bhi ruk gaya; -U0 aur '^+' lagakar theek kiya.`,
    `**commit-msg (asli):** message file ($1) padhta hai; format "feat|fix|docs|chore: " na ho to rc 1. Mera test: "bad message" roka, "fix: ok" gaya.`,
    `**core.hooksPath (asli):** git config core.hooksPath .githooks; hooks repo me commit ho sakte hain (git ls-files .githooks).`,
    `**Clone me nahi aate (asli):** fresh clone me core.hooksPath khaali tha, console.log wala commit rc 0 se chal gaya. Setup step (git config ya Husky) har developer ko chalana padta hai.`,
    `**--no-verify (asli):** git commit -n pre-commit/commit-msg bypass; rc 0. Isliye hooks sirf suvidha hain, suraksha nahi; asli rok CI aur server par.`,
    `**Husky:** npm package jo hooksPath set karke hooks ko repo me rakhta hai (prepare script se). Maine install nahi kiya: verify karo.`,
    `**lint-staged:** sirf staged files par linter/formatter chalata hai (jaldi). Config package.json me; maine nahi chalaya: verify karo.`,
    `**Dhyan:** pre-commit tez rakho (sec me); dheere hook se log --no-verify karne lagte hain.`,
    `**Doosre hooks:** pre-push, post-merge, prepare-commit-msg; server side pre-receive (GitHub par nahi chalte).`
  ],
  code:{demo:false,src:`# .githooks/pre-commit (executable)
#!/bin/sh
if git diff --cached -U0 | grep -q '^+.*console\\\\.log'; then
  echo "console.log mila"; exit 1
fi
git config core.hooksPath .githooks
git commit -m "feat: x"
git commit -n -m "skip"       # hooks bypass`,note:NOTE},
  mistakes:[`Hooks ko suraksha maan lena; --no-verify aur fresh clone me nahi chalte.`,`Bahut dheera pre-commit hook rakhna.`],
  quiz:[{q:'pre-commit hook commit kab rokta hai?',a:'Jab script non-zero exit code se nikle.'},{q:'Hooks CI ki jagah kyun nahi?',a:'--no-verify aur bina setup wale clone me chalte nahi; CI hamesha chalti hai.'}],
  recap:`Hooks local guard hain. hooksPath se repo me rakho, par asli rok CI hai.`,
  can:[`Chhota pre-commit/commit-msg hook likh sakta/sakti hoon.`,`Hooks ki seema bata sakta/sakti hoon.`] },
{ i:11, icon:'target', title:'Practice: make a messy 8-commit branch and clean it into 3 meaningful commits with interactive rebase',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye lab khud chalaya: 8 "wip" commits, interactive rebase se 3 commits: "feat: add login form" (wip 1-3 mila ke), wip 4 (+wip 6), wip 7 (+wip 8); wip 5 drop. Aap bhi karke dekho.**`,
  points:[
    `**Goal:** 8 ganda commits ko 3 saaf commits me badalna.`,
    `**Setup:** git switch -c messy; for n in 1..8: echo w$n > w$n; git add .; git commit -m "wip $n".`,
    `**Backup:** git branch backup (ya hash note karo) taaki galti ho to wapas.`,
    `**Start:** git rebase -i main.`,
    `**Todo edit:** wip1 reword; wip2, wip3 squash; wip4 pick; wip6 squash; wip5 drop; wip7 pick; wip8 squash.`,
    `**Reword:** editor me message "feat: add login form".`,
    `**Natija (asli):** log --oneline main..messy me 3 commits: feat: add login form, wip 4, wip 7.`,
    `**Check:** ls me w5 nahi (dropped), baki files hain.`,
    `**Hash:** purana tip git cat-file -t se abhi bhi commit; rebase naye hash banata hai.`,
    `**Galti hui to:** git rebase --abort (beech me) ya git reset --hard backup.`,
    `**Achhe commit message:** "feat/fix: kya aur kyun" (commit-msg hook wale page jaisa).`,
    `**Judge:** koi auto-checker mera nahi chala; khud dekho ki 3 commits ka kaam alag-alag aur message saaf hai.`
  ],
  code:{demo:false,src:`git switch -c messy
for n in 1 2 3 4 5 6 7 8; do echo w$n > w$n; git add .; git commit -m "wip $n"; done
git branch backup
git rebase -i main
# todo: reword/squash/drop badlo, save
git log --oneline main..messy
git rebase --abort   # beech me chhodna ho to`,note:NOTE},
  mistakes:[`Backup branch ke bina rebase shuru karna.`,`Todo ki line ka order galat karke conflict banana.`],
  quiz:[{q:'Beech me rebase chhodne ka command?',a:'git rebase --abort.'},{q:'Commit ka sirf message badalne ka verb?',a:'reword.'}],
  recap:`Backup banao, rebase -i se squash/drop/reword, log se check.`,
  can:[`Messy branch saaf kar sakta/sakti hoon.`,`Rebase ko abort kar sakta/sakti hoon.`] },
{ i:12, icon:'target', title:'Practice: accidentally hard-reset a branch and recover it using reflog',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye khud chalaya: 9 commits ki branch par git reset --hard HEAD~4 (4 commits bache), git reflog me "HEAD@{1}" mila, git reset --hard HEAD@{1} se 9 commits wapas. Aur dikhaya ki unstaged edit hard reset ke baad nahi bachti.**`,
  points:[
    `**Goal:** hard reset ki galti se commits wapas laana.`,
    `**Setup:** kuch commits banao; git log --oneline | wc -l se ginti note.`,
    `**Galti:** git reset --hard HEAD~4.`,
    `**Dekho (asli):** log ab 4 commits ka, kaam gaya.`,
    `**Reflog (asli):** git reflog: "HEAD@{0}: reset: moving to HEAD~4"; neeche purani halat HEAD@{1}.`,
    `**Recover (asli):** git reset --hard HEAD@{1}; log phir 9 commits.`,
    `**Doosra tareeka:** git branch rescue <hash> aur dekhna.`,
    `**Hash na mile to:** git fsck --lost-found ("dangling commit").`,
    `**Seema (asli):** unstaged edit (dirty line f2 me) git reset --hard se gayi; cat f2 purana. Reflog commit ka hai, working dir ka nahi.`,
    `**Safe aadat:** hard reset se pehle git status, git stash, ya backup branch.`,
    `**Time:** reflog kuch hafton me expire; jaldi recover karo (verify karo defaults).`,
    `**Judge:** asli judge nahi chala; khud dekho ki ginti pehle jaisi 9 aa gayi.`
  ],
  code:{demo:false,src:`git log --oneline | wc -l          # 9
git reset --hard HEAD~4            # galti
git log --oneline | wc -l          # 4
git reflog                         # HEAD@{1} dhundo
git reset --hard HEAD@{1}
git log --oneline | wc -l          # 9`,note:NOTE},
  mistakes:[`Reflog dekhe bina "sab gaya" maan lena.`,`Sochna ki unstaged kaam bhi reflog se aa jayega.`],
  quiz:[{q:'Hard reset ke baad pehla kadam?',a:'git reflog se pichhla hash dhundo.'},{q:'Reflog se kya wapas nahi aata?',a:'Jo kabhi commit/stage nahi hua.'}],
  recap:`reset --hard ke baad reflog + reset --hard HEAD@{n}. Uncommitted kaam nahi bachta.`,
  can:[`Galat hard reset se commits wapas la sakta/sakti hoon.`,`Reflog ki seema jaanta/jaanti hoon.`] },
{ i:13, icon:'target', title:'Practice: use git bisect on a repo with a planted bug',
  hook:`Practice page; asli judge nahi chalaya. **Maine 17 commits ki repo me ek bug plant kiya (calc.py me 1+1 ki jagah 1+2) aur git bisect run sh test.sh ne "7c45682... is the first bad commit" diya. Meri galti: bisect reset -q invalid tha, bisect khula raha.**`,
  points:[
    `**Goal:** 15+ commits me se bug wala commit khud dhundhna.`,
    `**Setup:** calc.py me print(1+1); test.sh = python3 calc.py | grep -qx 2; commit.`,
    `**Commits:** loop se notes.txt me line jodte jao; beech me calc.py ko 1+2 karke "refactor calc (bug)" commit.`,
    `**Start (asli):** git bisect start; git bisect bad HEAD; git bisect good <pehla commit>.`,
    `**Auto (asli):** git bisect run sh test.sh; kuch steps ke baad "first bad commit".`,
    `**Verify:** git show <hash> me 1+1 se 1+2 ka badlav dikhega (mera "refactor calc (bug)").`,
    `**Log:** git bisect log se steps.`,
    `**Kitne step:** 17 commits par kareeb 3-4 (log2 17 = 4.09; Git ne roughly 3 kaha).`,
    `**Reset:** git bisect reset (bina flag); mera -q galat tha.`,
    `**Manual try:** run ki jagah good/bad haath se likho.`,
    `**Skip try:** koi commit build na ho to git bisect skip (verify karo).`,
    `**Judge:** asli judge nahi; check karo ki jo commit mila wahi bug wala hai.`
  ],
  code:{demo:false,src:`echo 'print(1+1)' > calc.py
echo 'python3 calc.py | grep -qx 2' > test.sh
git add . && git commit -m "good start"
# ... commits, ek me calc.py ko 1+2 kar do ...
git bisect start
git bisect bad HEAD
git bisect good <first-hash>
git bisect run sh test.sh
git bisect reset`,note:NOTE},
  mistakes:[`Bisect reset na karna.`,`Test script ko exit code theek se na dena.`],
  quiz:[{q:'Bisect ko good aur bad kaise batate hain?',a:'bad HEAD aur good <purana commit> se range deni padti hai.'},{q:'Kitne step lagte hain?',a:'Lagbhag log2(N).'}],
  recap:`Bug plant karo, good/bad do, run chalao, reset karo.`,
  can:[`Planted bug khud dhundh sakta/sakti hoon.`,`Bisect range sahi de sakta/sakti hoon.`] },
{ i:14, icon:'lock', title:'Interview: You pushed a secret to GitHub — what do you do?',
  hook:`Seedha jawab: pehle secret ko revoke/rotate karo, history saaf karna baad me. **Mera tareeka, naapi hui cheez nahi; maine asli GitHub par nahi, sirf local bare repo par chalaya (aur secret nakli FAKE tha): file delete karne par bhi secret history me 2 jagah; git filter-repo ne use hataya par remotes bhi hata di; force push ke baad branch saaf par purana commit object origin par tab tak padhne laayak tha jab tak gc --prune=now na chala.**`,
  points:[
    `**Analogy:** ghar ki chaabi gali me gir gayi: pehle taala badlo (rotate), phir dekho kisne dekhi.`,
    `**Step 1 revoke/rotate:** key/token turant band karo aur naya banao. History saaf karne se pehle, kyunki bot minute me scrape karte hain (andaza, maine naapa nahi).`,
    `**Step 2 dekho:** kya kuch use hua? Provider ke logs/alerts dekho. Maine asli provider nahi chalaya.`,
    `**Delete kaafi nahi (asli):** git rm .env + commit ke baad bhi git log -S ne secret 2 jagah dikhaya (history me).`,
    `**Step 3 history se hatao (asli):** git filter-repo --invert-paths --path .env --force (pip se git-filter-repo). Mere test me secret lines 0 aur commits 4 se 2 hue.`,
    `**Dhyan (asli):** filter-repo ne remotes hata di ("remotes left: 0"); git remote add se wapas jodni padi.`,
    `**Force push (asli):** pehle --force-with-lease "rejected (stale info)" kyunki remote tracking ref nahi tha; --force chala, origin branch par secret 0. Shared repo par team ko batao: sab ko re-clone/rebase.`,
    `**Purana object (asli):** force push ke baad bhi origin (bare) par purana commit object readable (rc 0) jab tak git gc --prune=now na chala; tab rc 1. GitHub par ye gc mere haath me nahi: Support se cache/views hatwane ka request (theory, verify karo).`,
    `**Purane clone/fork:** wahan secret bacha (mera purana clone: 2). Isliye rotate sabse zaroori.`,
    `**filter-branch (asli):** mere test me secret lines 2 reh gayi kyunki refs/original aur remote ref ne purani history pakad rakhi; filter-repo behtar. filter-branch ki baki kamiyan: verify karo.`,
    `**Roknaa:** .gitignore, secret scanning / push protection (GitHub feature, maine chalaya nahi: verify karo), pre-commit hook (bypass ho sakta hai).`,
    `**Interview line:** "Rotate pehle, phir history rewrite, phir team ko batao, aur future ke liye scanning." Meri rai.`
  ],
  code:{demo:false,src:`# 1. pehle key REVOKE / ROTATE karo (provider dashboard)
# 2. history se hatao
pip install git-filter-repo
git filter-repo --invert-paths --path .env --force
git remote add origin <url>      # filter-repo remotes hata deta hai
git push --force origin main
# 3. team ko batao: re-clone
git log -p --all -S "API_KEY"    # check`,note:NOTE},
  mistakes:[`Sirf file delete karke maan lena ki secret gaya.`,`Key rotate kiye bina sirf history saaf karna.`],
  quiz:[{q:'Secret push hone par pehla kadam?',a:'Secret ko revoke/rotate karna.'},{q:'File delete karne se secret kyun nahi jata?',a:'Pichhle commits me wo content abhi bhi history me hai.'}],
  recap:`Rotate pehle, phir filter-repo + force push, team ko batao, scanning lagao.`,
  can:[`Secret leak ka sahi order bata sakta/sakti hoon.`,`filter-repo ki seema samjha sakta/sakti hoon.`] },
{ i:15, icon:'help', title:'Interview: How do you undo a commit that is already pushed to main?',
  hook:`Seedha jawab: git revert, kyunki main shared hai. **Mera tareeka, naapi hui cheez nahi, par maine revert ke asli natije dekhe: git revert HEAD ne "Revert A2" naya commit banaya (3 commits, file wapas A1); merge commit par -m 1 chahiye (bina uske error); reset --hard + force push history badalta hai.**`,
  points:[
    `**Analogy:** register me galat entry par kaatna nahi, neeche "ye entry radd" ki nayi entry.`,
    `**Seedha jawab:** git revert <hash>; phir normal git push.`,
    `**Kyun (asli):** revert naya commit ("Revert A2") banata hai, history aage badhti hai, kisi ka local clone nahi tootta.`,
    `**Reset kyun nahi:** reset --hard + force push se main ki history badalti hai; dusron ke clone me mismatch.`,
    `**Merge commit (asli):** git revert -m 1 <merge-hash>; bina -m ke "is a merge but no -m option" error.`,
    `**Kai commits:** git revert A..B ya ek ek karke; maine ek commit wale revert chalaye.`,
    `**Revert ka revert:** badlav wapas lana ho to revert ko revert karo (padha hua, verify karo).`,
    `**Jab reset theek hota:** kisi ne abhi tak pull nahi kiya aur team ki sahmati ho (private branch). Phir force-with-lease.`,
    `**Hotfix ki jaldi:** revert + push + CI deploy; baad me sahi fix.`,
    `**Secret ho to:** revert kaafi nahi; pichhla page: rotate + filter-repo.`,
    `**Branch protection:** main protected ho to revert bhi PR se jata hai; maine asli GitHub nahi chalaya.`,
    `**Interview line:** "Shared branch par history rewrite nahi, ulta commit." Meri rai, naapi hui nahi.`
  ],
  code:{demo:false,src:`git revert <hash>
git push origin main

# merge commit ke liye
git revert -m 1 <merge-hash>

# kai commits
git revert -n A^..B
git commit`,note:NOTE},
  mistakes:[`Main par reset --hard + force push.`,`Merge revert me -m bhool jaana.`],
  quiz:[{q:'Pushed commit undo karne ka safe tareeka?',a:'git revert, phir push.'},{q:'Revert se history badalti hai?',a:'Nahi, ek naya commit jodta hai.'}],
  recap:`Shared main par revert, merge ke liye -m 1. Reset + force push sirf private branch par.`,
  can:[`Pushed commit safely undo kar sakta/sakti hoon.`,`Revert vs reset ka kaaran de sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
