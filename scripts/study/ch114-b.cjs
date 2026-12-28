// Stage 7.5 · Chapter c7-5-2 Rewriting History & Power Tools · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repos; asli GitHub nahi, secret nakli FAKE; isolated gitconfig): amend (hash badla, reflog), fixup + autosquash --root, reset soft/mixed/hard (status aur content), hard reset se unstaged edit gayi, revert (plain, merge bina -m error, -m 1), interactive rebase 8 se 3 (script se todo), stash (push -m, list, -u), cherry-pick (-x, same-parent, dobara, conflict+abort), reflog recovery (9 se 4 se 9), bisect run (17 commits, planted bug), blame/-S/-G/-L, worktree add/list/remove, hooks (pre-commit, commit-msg, --no-verify, fresh clone me nahi), secret removal (rm kaafi nahi, git-filter-repo pip se, force push, gc --prune=now, filter-branch). Mere bug/mixed: git revert -q invalid tha (usage), dobara chalaya; pehle cherry-pick --no-commit adhoora chhoda aur switch ne mana kiya; cherry-pick jab parent HEAD tha to same hash aaya (mera naya-hash anuman tootaa); bisect reset -q invalid, bisect khula reh gaya aur worktree test me warning aayi; stash apply/pop/branch ka natija mere test me saaf nahi aaya, claim nahi; pehla pre-commit hook removed lines par bhi ruka; filter-repo ne remotes hata di; force-with-lease pehle stale info se rejected. Nahi chalaya: submodule, subtree, rebase conflict, --onto, Husky aur lint-staged (npm install nahi), revert ka revert, cherry-pick range, GitHub secret scanning/push protection/support se cache hatana, asli GitHub par kuch. Reflog expiry defaults aur bisect step counts andaze/verify karo. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'copy', title:'git cherry-pick',
  hook:`Doosri branch ka ek commit chun kar yahan lagao. **Mere test: diverged main par git cherry-pick -x ne d71a42d ko naye hash 3b3b96f ke saath lagaya aur message me "(cherry picked from commit d71a42db...)" jodi; jab commit ka parent hi HEAD tha to cherry-pick ne wahi hash diya (fast-forward jaisa); wahi commit dobara pick karne par "previous cherry-pick is now empty"; conflict par UU aur --abort ne saaf kiya.**`,
  points:[
    `**Analogy:** kisi aur ki notebook se ek achha paragraph apni notebook me copy.`,
    `**Command:** git cherry-pick hash. Commit ka badlav (diff) lagta hai, naya commit banta hai.`,
    `**Naya hash (asli):** diverged hone par d71a42d se 3b3b96f; kyunki parent alag.`,
    `**Jab parent hi HEAD ho (asli):** pehle test me hot branch main se hi nikli thi aur main pe koi naya commit nahi; cherry-pick ne wahi hash (a9eae6b) diya. Yani Git ne naya commit nahi banaya. Ye mera pehle "naya hash" sochne ko tod gaya.`,
    `**-x (asli):** message ke neeche "(cherry picked from commit ...)" jodta hai; baad me pata chalta hai kahan se aaya. Shared branches par accha.`,
    `**Kab use:** hotfix ko release branch par bhi lagana, ya galat branch par kiye commit ko sahi branch par laana.`,
    `**Dobara pick (asli):** same commit dobara pick karne par "The previous cherry-pick is now empty" aur git cherry-pick --skip. Git duplicate nahi banata.`,
    `**Conflict (asli):** dono ne a ko badla to "CONFLICT (content)", status UU; git cherry-pick --abort se dirty 0.`,
    `**--no-commit (-n):** badlav lagao par commit mat banao; kai commits ek me jodne ke liye.`,
    `**Mera bug (asli):** pehle --no-commit cherry-pick chhod diya aur git switch ne "cannot switch branch while cherry-picking" bola. --abort/--quit se nikalna padta hai.`,
    `**Duplicate ka khatra:** cherry-pick ke baad branch merge karoge to wahi change do commit hash me; merge usually samajh leta hai, par history confusing.`,
    `**Range:** git cherry-pick A..B (A ko chhodkar B tak). Maine range nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`git switch main
git cherry-pick -x a1b2c3d    # message me source hash
git cherry-pick -n a1b2c3d    # commit mat banao
git cherry-pick --continue
git cherry-pick --abort
git cherry-pick --skip`,note:NOTE},
  mistakes:[`Cherry-pick ke baad wahi branch merge karke duplicate commits se bhram.`,`Cherry-pick adhoora chhod kar branch badalne ki koshish.`],
  quiz:[{q:'Cherry-pick ka commit hash alag kyun hota hai?',a:'Parent alag hone se naya commit object banta hai (jab parent HEAD hi ho to wahi hash aa sakta hai).'},{q:'-x flag kya karta hai?',a:'Message me original commit ka hash jod deta hai.'}],
  recap:`Cherry-pick ek commit ka badlav yahan lagata hai. -x se source yaad rahe.`,
  can:[`Hotfix doosri branch par laga sakta/sakti hoon.`,`Cherry-pick conflict me abort kar sakta/sakti hoon.`] },
{ i:6, icon:'history', title:'git reflog — recover lost commits',
  hook:`Reflog Git ki apni diary hai: HEAD jahan jahan gaya. **Mere test: 9 commits ki branch par git reset --hard HEAD~4 se log 4 commits ka reh gaya; git reflog ne "HEAD@{1}: revert: Revert Merge side" dikhaya aur git reset --hard HEAD@{1} se phir 9 commits. Delete ki hui branch ka commit bhi reflog/fsck se mila ("dangling commit").**`,
  points:[
    `**Analogy:** reflog = lift ka CCTV log: kaun si manzil par kab gaye, har jagah.`,
    `**Kya hai:** local record ki HEAD aur branch tips kahan kahan the. .git/logs me rehta hai. Sirf aapke clone ka, push nahi hota.`,
    `**Dekho (asli):** git reflog me "70ffeee HEAD@{0}: reset: moving to HEAD~4", "478cf2c HEAD@{1}: revert: ...".`,
    `**Recover (asli):** git reset --hard HEAD@{1}: 9 commits wapas (reset se pehle 9, baad me 4, wapas 9).`,
    `**Hash se:** reflog se hash lo, git branch rescue <hash> ya git switch -c rescue <hash>.`,
    `**Delete ki branch (asli):** branch -D ke baad reflog me HEAD movement mila aur git fsck --lost-found ne "dangling commit 56aa333..." dikhaya.`,
    `**Amend/rebase ke baad:** purana commit reflog me (pichhle pages: "commit (amend)", "rebase (finish)").`,
    `**Kab tak:** reflog entries default me kuch din/hafton ke baad expire; unreachable objects gc se udte hain (defaults 90/30 din jaisa: verify karo apne git par).`,
    `**Kya nahi bachta (asli):** jo kabhi add/commit nahi hua, uska reflog nahi. Hard reset ne meri dirty unstaged edit nahi bachayi.`,
    `**Syntax:** HEAD@{1}, main@{2}, HEAD@{yesterday} (time based, verify karo).`,
    `**Doosre clone me nahi:** server par reflog nahi dikhta; sirf aapki local machine.`,
    `**Rule:** kuch bigad jaye to ghabrao mat; pehle git reflog.`
  ],
  code:{demo:false,src:`git reflog
git reset --hard HEAD@{1}      # pichhli jagah par
git branch rescue <hash>       # ya sirf naam de do
git fsck --lost-found          # dangling commits
git reflog show main`,note:NOTE},
  mistakes:[`Hard reset ke baad ghabra kar git gc chala dena.`,`Sochna ki reflog uncommitted kaam bhi bacha leta hai.`],
  quiz:[{q:'Hard reset ke baad commits kaise wapas?',a:'git reflog se hash dhundo, phir git reset --hard HEAD@{n} ya branch banao.'},{q:'Reflog kya nahi bacha sakta?',a:'Jo kabhi add/commit nahi hua (uncommitted/unstaged kaam).'}],
  recap:`Reflog local diary hai. Hard reset, delete, amend, rebase ke baad commit yahin se wapas aata hai.`,
  can:[`Hard reset ke baad commits wapas la sakta/sakti hoon.`,`Reflog ki seema bata sakta/sakti hoon.`] },
{ i:7, icon:'search', title:'git bisect — find the commit that broke things',
  hook:`Bug kis commit se aaya, binary search se dhundho. **Mere test: 17 commits ki repo me commit "refactor calc (bug)" ne 1+1 ko 1+2 kiya; git bisect run sh test.sh ne apne aap chalakar "7c45682... is the first bad commit" bataya, "roughly 3 steps" ke saath (log2(17) = 4.09, andaza). Meri galti: git bisect reset -q invalid tha ("-q is not a valid commit"), bisect khula reh gaya aur aage worktree test me warning aayi.**`,
  points:[
    `**Analogy:** 100 panne ki kitab me kab se chai ka daag hai: beech ka panna kholo, daag hai to aadha peeche, nahi to aage.`,
    `**Start:** git bisect start; git bisect bad HEAD; git bisect good <purana ok commit>. Git beech ka commit checkout karta hai.`,
    `**Manual:** har step test karke git bisect good / bad.`,
    `**Auto (asli):** git bisect run sh test.sh (exit 0 = good, 1-127 non-125 = bad). Mere test me test.sh python calc.py ka output check karta tha; bisect ne khud 3-4 baar chalaya.`,
    `**Result (asli):** "7c456824... is the first bad commit" aur wahi commit "refactor calc (bug)" tha jo maine plant kiya tha.`,
    `**Kitne step:** log2(N) ke aas-paas. 17 commits ke liye Git ne "roughly 3 steps" kaha; mere hisab se 4.09 hota, farak andaze ka. 1000 commits par ~10 step: andaza.`,
    `**Bisect log (asli):** git bisect log me 7 "git bisect" lines (start, good, bad, run...). Isse replay bhi kar sakte ho.`,
    `**Reset zaroori (asli):** khatam par git bisect reset (bina flag). Mera git bisect reset -q galat tha, "-q is not a valid commit", bisect khula reh gaya.`,
    `**Skip:** git bisect skip jab commit test hi nahi ho sakta (exit 125 ek commit ko skip karta hai: verify karo).`,
    `**Achhi test chahiye:** bisect ka bharosa test par; flaky test se galat commit aayega.`,
    `**Chhote commits:** bisect tabhi kaam ka jab commits chhote aur har ek build hota ho.`,
    `**Terms:** naye git me old/new bhi chalte hain (good/bad ki jagah); maine good/bad chalaya.`
  ],
  code:{demo:false,src:`git bisect start
git bisect bad HEAD
git bisect good v1.0.0
git bisect run sh test.sh     # test.sh exit 0 = good, 1 = bad
git bisect log
git bisect reset              # branch par wapas`,note:NOTE},
  mistakes:[`git bisect reset bhool jaana aur detached state me kaam karte rehna.`,`Flaky test par bisect chalana.`],
  quiz:[{q:'bisect kis algorithm par chalta hai?',a:'Binary search commits ki range par.'},{q:'bisect run me test exit code ka matlab?',a:'0 = good, nonzero (125 chhodkar) = bad.'}],
  recap:`good aur bad batao, Git binary search se pehla bad commit dhundta hai. run se automatic, khatam par reset.`,
  can:[`bisect run se bug ka commit dhundh sakta/sakti hoon.`,`Bisect reset karna yaad rakhta/rakhti hoon.`] },
{ i:8, icon:'search', title:'git blame, git log -S, git log --graph --oneline',
  hook:`Ye line kisne aur kab likhi, aur kab aayi. **Mere test: git blame b.txt ne har line ke saath commit hash dikhaya; git log -S gamma ne sirf "add gamma" diya (jis commit me gamma ki ginti badli); -G BETA ne "uppercase beta"; git log -L1,2:b.txt ne line ki history; git blame -w ne spaces ignore kiye.**`,
  points:[
    `**Analogy:** blame = dastkhat: har line ke saamne kisne likhi. Maksad dosh dena nahi, context samajhna.`,
    `**blame (asli):** git blame b.txt: "66022c89 alpha", "7367e77d BETA", "1e891f42 gamma": har line ka aakhri badalne wala commit.`,
    `**Range:** git blame -L 10,20 file sirf kuch lines.`,
    `**-w aur -M/-C:** whitespace ignore (-w), moved/copied lines (-M, -C). Maine -w chalaya; M/C nahi: verify karo.`,
    `**log -S "text" (asli):** pickaxe: jin commits me "text" ki ginti badli. -S gamma ne "add gamma" diya.`,
    `**log -G regex (asli):** jin commits ke diff me regex milta hai. -G BETA ne "uppercase beta" diya. -S aur -G ka fark: -S ginti, -G diff line.`,
    `**log -L (asli):** git log -L1,2:b.txt line range ki history (add b, uppercase beta).`,
    `**graph (asli):** git log --graph --oneline --all branches ka naksha; mere merge tests me diamond dikha.`,
    `**Useful flags:** --author, --since, --oneline, -p, --stat, --follow file (rename ke aar-paar).`,
    `**Blame par bharosa:** formatting commit se "blame" sab line us commit ko dikha deta hai; git blame --ignore-revs-file se hata sakte ho (verify karo).`,
    `**GitHub blame:** web par bhi hai; maine asli GitHub nahi chalaya.`,
    `**Alias:** git config alias.lg "log --oneline --graph --all" (config page me chalaya).`
  ],
  code:{demo:false,src:`git blame -L 10,20 src/app.js
git blame -w file.txt
git log -S "API_URL" --oneline        # ginti badli
git log -G "retry\\\\(" --oneline      # diff me regex
git log -L 10,20:src/app.js
git log --graph --oneline --all
git log --follow -- file.txt`,note:NOTE},
  mistakes:[`Blame ko "kiski galti" ki tarah padhna; wo sirf aakhri badlav batata hai.`,`-S aur -G ko ek samajhna.`],
  quiz:[{q:'git log -S "x" kya dhundta hai?',a:'Wo commits jinme "x" ki ginti badli (aaya ya gaya).'},{q:'Blame me whitespace badlav ignore karne ka flag?',a:'-w.'}],
  recap:`blame har line ka aakhri commit, log -S/-G text ki history, graph branches ka naksha.`,
  can:[`Line ki history dhundh sakta/sakti hoon.`,`-S aur -G ka fark bata sakta/sakti hoon.`] },
{ i:9, icon:'layers', title:'git worktree and submodules overview',
  hook:`Ek repo ki do jagah par checkout, aur repo ke andar doosri repo. **Mere test: git worktree add ../h3-wt -b fix-x ne doosra folder banaya jisme sirf ek .git file thi ("gitdir: .../.git/worktrees/h3-wt"); worktree list me do entries; git worktree remove ke baad 1. Meri galti: bisect khula tha, isliye warning aayi. Submodule maine nahi chalaya.**`,
  points:[
    `**Analogy:** worktree = ek hi kitab ki do jagah khuli copies bina kitab dobara chhapey; submodule = kitab me doosri kitab ka hawala.`,
    `**worktree add (asli):** git worktree add ../wt -b fix-x. Naya folder fix-x branch par; ek hi .git database share.`,
    `**Folder me (asli):** wt me .git ek file hai: "gitdir: /tmp/.../.git/worktrees/h3-wt", poori .git nahi. Isliye clone se sasta.`,
    `**list (asli):** git worktree list me "main-folder [wt-base]" aur "wt [fix-x]" do lines.`,
    `**Kab:** hotfix karna hai par feature adhoora; stash ki jagah ek alag folder. Do branches ek saath chalana (tests).`,
    `**Rule:** ek branch ek hi worktree me checkout ho sakti hai. Maine ye mana karne wala message nahi dekha (bisect ki warning aayi), isliye claim nahi.`,
    `**remove (asli):** git worktree remove ../wt; list me 1 entry. Folder hata to git worktree prune.`,
    `**Submodule kya:** repo me doosri repo ka ek khaas commit pin. .gitmodules file + gitlink entry. Mera maine nahi chalaya; ye padha hua hai: verify karo.`,
    `**Submodule clone:** git clone --recurse-submodules ya baad me git submodule update --init (verify karo).`,
    `**Submodule dikkat:** commit pin hota hai, update bhoolna aasaan; nayi team ko confuse karta hai. Mera dhyan: bahut zaroori na ho to package manager.`,
    `**Subtree alag tareeka:** doosri repo ka code history ke saath apne tree me. Maine nahi chalaya.`,
    `**Interview:** worktree = ek repo, kai working folders; submodule = nested repo pinned commit par.`
  ],
  code:{demo:false,src:`git worktree add ../hotfix -b hotfix/x
git worktree list
git worktree remove ../hotfix
git worktree prune

# submodule (theory)
git submodule add <url> libs/foo
git clone --recurse-submodules <url>
git submodule update --init --recursive`,note:NOTE},
  mistakes:[`Worktree folder ko seedha rm -rf karke prune na karna.`,`Submodule ko normal folder samajhna aur update/commit pin bhool jaana.`],
  quiz:[{q:'Worktree ka fayda?',a:'Ek repo ki kai branches alag folders me ek saath, bina dobara clone ke.'},{q:'Submodule kya pin karta hai?',a:'Doosri repo ka ek khaas commit.'}],
  recap:`worktree: ek repo kai folders. Submodule: nested repo pinned commit par.`,
  can:[`Hotfix ke liye worktree bana sakta/sakti hoon.`,`Submodule ka kaam aur jokhim bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
