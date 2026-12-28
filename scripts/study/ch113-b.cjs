// Stage 7.5 · Chapter c7-5-1 Git Internals & Branching Strategy · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repo; asli GitHub/network remote nahi, isolated gitconfig, asli global config nahi chheda): blob/tree/commit hash (hash-object vs sha1sum), dedup, loose vs pack (gc: 95 loose se 5), branch ka 41 byte ref, 0 naye object, HEAD, detached HEAD aur reflog/branch rescue, fast-forward / --no-ff / three-way / --ff-only, conflict markers + diff3 + ls-files -u + ours/theirs + abort + resolve, fetch/pull/push/upstream/rejected push/pull --rebase (bare repo), .gitignore + check-ignore + tracked file + global excludes + info/exclude + show-origin + alias, lightweight vs annotated tag + describe + push/delete tags, rebase vs merge. Mere bug/mixed: git add -p pehle 9 line ki file par dono badlav ek hunk me the to dono stage ho gaye (meri label galat thi), 60 line par dobara kiya; pull --ff-only ke rc ko tail ke pipe ke peeche napa to rc 0 jhootha tha (claim nahi); mere .gitignore me !keep.log bekaar line thi; cat-file wale zlib raw test me file path khaali nikla (script fail), claim nahi; HEAD^2 non-merge par error aaya (expected). Nahi chalaya: asli GitHub (PR, branch protection, Actions), squash merge, revert -m 1, mergetool, sha256 repo ke aage ka kuch, git gc se dangling commit ka asli gayab hona, rebase conflict, Git Flow/trunk asli team par, semver tools. Branching strategies aur SemVer theory hain (verify karo). Hash aur time ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'swap', title:'Remote basics — fetch vs pull vs push, upstream tracking',
  hook:`Remote = doosri jagah rakhi aapki repo (GitHub, ya ek bare repo). **Mere test (sirf local bare repo, asli GitHub nahi): c2 ne push kiya to c1 me git status pehle purani halat dikhata raha; git fetch ke baad "behind 1"; fetch ne origin/main aage badhaya par meri main wahin (1 commit vs 2) aur working dir me nayi file nahi aayi; git pull ne Fast-forward karke file la di; diverged par push "rejected (fetch first)" aur pull --ff-only fail hua.**`,
  points:[
    `**Analogy:** remote = office ka shared register; fetch = register ki photocopy laana (apni copy abhi nahi badli), pull = photocopy laakar apni copy me milana, push = apni entry register me likhna.`,
    `**Remote kya hai:** ek naam (origin) + URL. git remote -v dikhata hai. Maine bare repo (/tmp me) ko origin banaya, GitHub nahi.`,
    `**Remote-tracking branch:** origin/main ek local ref hai jo yaad rakhti hai ki remote ki main pichhli baar kahan thi. Ye sirf fetch/pull/push par badalti hai.`,
    `**fetch (asli):** git fetch ne "33a58e5..11c1ae0 main -> origin/main" bataya. Mere main me 1 commit, origin/main me 2; nayi file b working dir me nahi thi (ls: No such file).`,
    `**FETCH_HEAD (asli):** .git/FETCH_HEAD me fetch ka latest hash likha. Ye fetch ka record hai.`,
    `**Stale status (asli):** fetch se pehle git status ne "up to date" jaisa dikhaya jabki remote aage tha; Git network par poochta nahi. fetch ke baad "behind 1".`,
    `**pull = fetch + merge (asli):** git pull ne "Updating ... Fast-forward" kiya aur b aa gayi. pull --rebase me merge ki jagah rebase.`,
    `**push (asli):** git push -u origin main upstream bana deta hai. Upstream ke baad sirf git push / git pull chalta hai.`,
    `**Upstream tracking (asli):** git branch -vv me "main 33a58e5 [origin/main] one". Config me branch.newb.remote = origin aur branch.newb.merge = refs/heads/newb.`,
    `**Naya branch bina upstream (asli):** git push ne "The current branch newb has no upstream branch" bola; git push -u origin newb ne tracking set kar di.`,
    `**Push rejected (asli):** c1 aur c2 dono ne commit kiya, c2 pehle push kar gaya; c1 ka push "! rejected main -> main (fetch first)". Ilaaj: fetch/pull, phir push. Force push se bachho jab tak zaroori na ho.`,
    `**pull --ff-only (asli):** diverged halat me "fatal: Not possible to fast-forward, aborting". pull --rebase ne mere 1 commit ko upar rebase kiya ("Successfully rebased"), phir push chala. Meri galti: us step me rc ko tail ke pipe ke peeche napa, isliye wo "rc=0" jhootha tha, claim nahi.`
  ],
  code:{demo:false,src:`git remote -v
git fetch                  # origin/main update, working dir nahi
git status -sb             # behind/ahead
git log --oneline main..origin/main   # kya aane wala hai
git pull                   # fetch + merge
git pull --ff-only         # safe: diverge par fail
git pull --rebase
git push -u origin feature # pehli baar upstream set
git branch -vv`,note:NOTE},
  mistakes:[`fetch ko pull samajhna aur sochna ki working dir badal gayi.`,`Push reject hone par seedha --force chalana (dusre ka kaam udd sakta hai).`],
  quiz:[{q:'git pull kin do cheezon ka mel hai?',a:'git fetch aur phir merge (ya --rebase par rebase).'},{q:'origin/main kab badalti hai?',a:'Fetch, pull ya push par; apne aap nahi.'}],
  recap:`fetch sirf lata hai, pull lata aur milata hai, push bhejta hai. Upstream tracking se bina naam ke push/pull chalta hai.`,
  can:[`fetch aur pull ka fark ek line me bata sakta/sakti hoon.`,`Push rejected ka sahi ilaaj jaanta/jaanti hoon.`] },
{ i:6, icon:'tool', title:'.gitignore, global ignore, git config, aliases',
  hook:`Kaun si files Git ko dikhani nahi aur Git ko apne baare me kya batana hai. **Mere test: .gitignore likhte hi .env, logs/, node_modules/ status se gayab (git check-ignore -v ne rule line tak dikhayi); par pehle se tracked cfg.local ignore hone ke baad bhi " M" dikhti rahi jab tak git rm --cached na kiya; global excludesFile (*.swp) aur .git/info/exclude dono ne kaam kiya; git config --show-origin ne dikhaya kaun si value kis file se aayi.**`,
  points:[
    `**Analogy:** .gitignore = "ye saman godown me mat rakhna" ki list.`,
    `**Pattern (asli):** .env, logs/, node_modules/, *.log. Mere test me teeno files/folders status se hat gaye, sirf keep.txt aur .gitignore ??.`,
    `**check-ignore -v (asli):** ".gitignore:1:.env .env" yani kaunsi file ki kaunsi line ne rok rakha. Debug ke liye best.`,
    `**Tracked file ignore nahi hoti (asli):** cfg.local commit ho chuki thi; .gitignore me daalne ke baad bhi " M cfg.local" dikha. Ilaaj: git rm --cached cfg.local (file disk par rahti hai), phir commit.`,
    `**Secret leak:** .env commit ho gaya to ignore lagana kaafi nahi, history me reh jaata hai. Key badlo; history saaf karna aage ke chapter me (verify karo).`,
    `**Negate !:** !keep.log wapas shamil karta hai. Meri .gitignore me ye line bekaar thi (keep.log naam ki file thi hi nahi); parent folder ignore ho to andar ka ! kaam nahi karta.`,
    `**Global ignore (asli):** git config --global core.excludesFile path me *.swp daala; z.swp status me nahi aayi aur check-ignore ne global file bataya. Editor/OS files (.DS_Store) ke liye.`,
    `**Repo-private ignore (asli):** .git/info/exclude me mine.txt: status me nahi, par ye commit nahi hota, sirf aapke liye.`,
    `**Config levels:** system, global (~/.gitconfig), local (.git/config); local sabse upar. Mere test me user.email local me proj@example.com aur global me lab@example.com; --show-origin ne dono file ke saath dikhaye. Maine isolated config file par kaam kiya, asli global nahi chheda.`,
    `**Zaroori config:** user.name, user.email, init.defaultBranch, core.editor, pull.rebase. Commit ke author me yahi jaata hai (mere tag me tagger local email dikha).`,
    `**Alias (asli):** git config --global alias.lg "log --oneline --graph --all"; git lg chala. alias.st "status -sb" bhi. Config file me [alias] section bana.`,
    `**Khaali folder:** Git khaali folder track nahi karta; mere "empty" folder status me aaya hi nahi. .gitkeep convention hai.`
  ],
  code:{demo:false,src:`# .gitignore
.env
node_modules/
logs/
*.log

git check-ignore -v .env           # kaunsi rule ne roka
git rm --cached cfg.local          # tracked ko untrack (file rehti hai)
git config --global core.excludesFile ~/.gitignore_global
git config --show-origin user.email
git config --global alias.lg "log --oneline --graph --all"
git lg`,note:NOTE},
  mistakes:[`Pehle se tracked file ko .gitignore me daal kar sochna ki ignore ho gayi.`,`Secret file commit karke baad me ignore lagana aur socha ki leak nahi hui.`],
  quiz:[{q:'Tracked file ko ignore karwane ka tareeka?',a:'git rm --cached file, phir .gitignore me naam aur commit.'},{q:'Kaun si ignore rule laagu hui, ye kaise dekhein?',a:'git check-ignore -v path.'}],
  recap:`.gitignore sirf untracked files ke liye hai. Config teen level par, local sabse upar. Alias se lambi commands chhoti.`,
  can:[`Sahi .gitignore likh sakta/sakti hoon.`,`config kaun si file se aa raha hai, show-origin se bata sakta/sakti hoon.`] },
{ i:7, icon:'map', title:'Branching strategies — GitHub Flow, Git Flow, trunk-based',
  hook:`Team kaise branches banaye aur kab merge kare, ye ek strategy hai. **Ye page poora theory aur mera samajh hai: maine ye strategies kisi asli team par nahi chalayi; sirf branch/merge ke chhote local demos (alag pages) chalaye. Koi percent, benchmark ya "industry me X% use" jaisa number nahi diya.**`,
  points:[
    `**Analogy:** road ke traffic rules: sab apni marzi se chalein to jam; rules se flow.`,
    `**GitHub Flow:** main hamesha deploy-yogya. Chhoti feature branch banao, push, Pull Request, review, CI, merge, deploy. Aasaan aur web apps ke liye mashhoor.`,
    `**Git Flow:** main (release), develop, feature/*, release/*, hotfix/* branches. Versioned software (mobile/desktop releases) me kaam aata hai; branches zyada, overhead zyada.`,
    `**Trunk-based:** sab chhote commits roz main (trunk) me; branches bahut chhoti (ghanto) ya nahi. Feature flags se adhoora kaam chhupate hain. Strong CI chahiye.`,
    `**Kab kaunsa:** continuous deploy web app: GitHub Flow ya trunk. Kai versions ko saath support karna ho: Git Flow jaisa. Ye meri rai hai, koi niyam nahi.`,
    `**Branch naming:** feature/login, fix/cart-bug, hotfix/payment, release/1.4. Team me ek convention.`,
    `**Short-lived branches:** branch jitni lambi, conflict utna bada. Maine local conflict demo me dekha ki ek hi line par do badlav ruk jaate hain.`,
    `**Protected main:** GitHub par branch protection (review, CI pass chahiye) lagti hai. Aage ke chapter me; maine asli GitHub par nahi chalaya.`,
    `**Hotfix flow:** production bug ho to main se branch, fix, merge, tag. Git Flow me main aur develop dono me merge.`,
    `**Release branch:** release/1.4 par sirf bug fix; baad me main aur develop me merge, tag v1.4.0.`,
    `**Feature flags:** adhoora code main me par band; trunk-based ki zaroorat. Tool ya simple config.`,
    `**Interview me:** apni team ya project ka example do aur tradeoff bolo (speed vs control). Rattu jawab nahi.`
  ],
  code:{demo:false,src:`# GitHub Flow ka chhota rasta
git switch main && git pull
git switch -c feature/login
# ... kaam, commits ...
git push -u origin feature/login
# GitHub par Pull Request -> review -> CI -> merge
git switch main && git pull
git branch -d feature/login`,note:NOTE},
  mistakes:[`Chhoti team me Git Flow ke saare branches laga dena aur overhead bharna.`,`Feature branch hafton tak na milana, phir bada conflict.`],
  quiz:[{q:'GitHub Flow me main ka rule?',a:'Hamesha deploy-yogya rehti hai; kaam chhoti branch aur PR se aata hai.'},{q:'Trunk-based me adhoora feature kaise chhupta hai?',a:'Feature flag se.'}],
  recap:`GitHub Flow simple, Git Flow release-heavy, trunk-based sabse tez par CI chahiye. Strategy team ke hisaab se chuno.`,
  can:[`Teeno strategies me fark bata sakta/sakti hoon.`,`Apni team ke liye ek chun kar karan de sakta/sakti hoon.`] },
{ i:8, icon:'tag', title:'Tags and semantic versioning',
  hook:`Tag kisi commit par permanent label hai (jaise v1.0.0). **Mere test: lightweight tag ka object type "commit" (sirf ref), annotated tag ka type "tag" (alag object jisme tagger aur message); git describe ne v0.2.1 diya, ek commit baad "v0.2.1-1-g6587c90"; git push bina tags ke 0 tags bheje, push --tags se dono gaye (annotated ke saath ^{} entry), aur remote tag --delete se hata.**`,
  points:[
    `**Analogy:** tag = kitab ke edition par lagi muhar: "2nd edition". Bookmark (branch) aage badhta hai, muhar wahin rehti.`,
    `**Lightweight (asli):** git tag v0.1.0; git cat-file -t v0.1.0 = commit. .git/refs/tags/v0.1.0 ek file.`,
    `**Annotated (asli):** git tag -a v0.2.0 -m "release 0.2.0"; cat-file -t = tag; cat-file -p me object, type commit, tag, tagger, message.`,
    `**Kaunsa use karein:** release ke liye annotated (kaun, kab, kyun). Lightweight chhoti si nishani.`,
    `**Branch se fark:** tag aage nahi badhta. Mera test: tag v0.2.1 par ek aur commit karne par tag wahin, branch aage.`,
    `**git describe (asli):** latest annotated tag se door kitne commits: "v0.2.1" fir "v0.2.1-1-g6587c90" (1 commit aage, hash ke saath). Lightweight ko default me nahi uthata; --tags se.`,
    `**Tag dobara banana (asli):** git tag v0.1.0 HEAD ne "fatal: tag already exists" diya; badalna ho to -f (aur shared tag badalna burii aadat).`,
    `**Push (asli):** git push akela tags nahi bhejta (mere ls-remote me 0). git push origin v1.0.0 ek tag; git push --tags sab. Annotated tag remote par "refs/tags/v1.1.0" aur "^{}" (peel hua commit) dono dikhe.`,
    `**Delete (asli):** local git tag -d; remote git push origin --delete v1.0.0. Mere test me remote tag ginti 3 se 2.`,
    `**Semantic Versioning (theory):** MAJOR.MINOR.PATCH. PATCH = bug fix (1.0.1), MINOR = purane ko na todne wali nayi feature (1.1.0), MAJOR = toot-ne wala badlav (2.0.0). Ye convention hai (semver.org), Git ka nahi.`,
    `**Pre-release:** 1.0.0-beta.1 jaise suffix. 0.y.z me API abhi sthir nahi maani jaati. Ye maine chalaya nahi, padha hua: verify karo semver.org.`,
    `**Release se jodna:** GitHub Releases tag par bante hain (aage ke chapter). Tag ko CI se bhi jod sakte hain; maine asli GitHub nahi chalaya.`
  ],
  code:{demo:false,src:`git tag v0.1.0                       # lightweight
git tag -a v0.2.0 -m "release 0.2.0" # annotated
git cat-file -t v0.2.0               # tag
git describe                         # v0.2.0-3-gabc1234
git push origin v0.2.0               # ek tag
git push --tags                      # sab tags
git tag -d v0.1.0
git push origin --delete v0.1.0
# semver: MAJOR.MINOR.PATCH`,note:NOTE},
  mistakes:[`Sochna ki git push tags bhi bhej deta hai. Alag se bhejna padta hai.`,`Shared tag ko force se hata kar dobara bana dena aur dusron ke liye confusion.`],
  quiz:[{q:'Annotated aur lightweight tag me fark?',a:'Annotated me alag tag object (tagger, message); lightweight sirf commit ki ref.'},{q:'SemVer me breaking change par kaunsa number badhta hai?',a:'MAJOR.'}],
  recap:`Tag ek sthir label hai, annotated release ke liye. Tags alag se push hote hain. SemVer ek convention hai.`,
  can:[`Annotated tag bana kar push kar sakta/sakti hoon.`,`Version number sahi badha sakta/sakti hoon.`] },
{ i:9, icon:'target', title:'Practice: create a repo, branch, make conflicting edits on two branches and resolve the conflict',
  hook:`Ye practice page hai; asli judge maine nahi chalaya. **Maine yahi lab apne VM par local repo me chalaya: base commit, branch A (color=red), branch B (color=green aur size=20), merge par CONFLICT, markers hataye, color=orange rakha, commit; graph me merge commit "Merge A resolved". Aap bhi ye karke dekho.**`,
  points:[
    `**Goal:** ek file par do branches se conflict banana aur khud suljhana, bina darre.`,
    `**Step 1:** mkdir lab; cd lab; git init; app.cfg me teen line (title, color=blue, size=10); add aur commit "base".`,
    `**Step 2:** git switch -c A; color=red; commit -am "A red".`,
    `**Step 3:** git switch main; git switch -c B; color=green aur size=20; commit.`,
    `**Step 4 (asli):** git merge A. Mera output: "CONFLICT (content): Merge conflict in app.cfg", status UU.`,
    `**Step 5:** file kholo, markers dekho. Mere me HEAD wala hissa green/20, A wala red/10.`,
    `**Step 6:** tay karo: mera answer color=orange, size=20. Markers poore hatao.`,
    `**Step 7 (asli):** git add app.cfg; git commit -m "Merge A resolved". Graph me dono branch ek commit me mili.`,
    `**Check:** git log --oneline --graph; grep '<<<<<<<' app.cfg khaali; git show HEAD me do parents.`,
    `**Extra try:** git merge --abort se phir shuru karo; git config merge.conflictStyle diff3 se base bhi dekho.`,
    `**Extra try 2:** git checkout --theirs app.cfg se poori file A ki karo aur samjho ki isme size=10 aa gaya (B ka size=20 gaya).`,
    `**Judge:** koi auto-checker mera nahi chala; apne aap check karo ki markers nahi bache aur dono zaroori badlav hain.`
  ],
  code:{demo:false,src:`mkdir lab && cd lab && git init
printf 'title=Coodley\\ncolor=blue\\nsize=10\\n' > app.cfg
git add . && git commit -m base
git switch -c A && sed -i 's/blue/red/' app.cfg && git commit -am "A red"
git switch main && git switch -c B
sed -i 's/blue/green/; s/size=10/size=20/' app.cfg && git commit -am "B"
git merge A            # CONFLICT
# file theek karo, phir
git add app.cfg && git commit -m "Merge A resolved"
git log --oneline --graph`,note:NOTE},
  mistakes:[`Markers hataye bina git add kar dena.`,`Sirf ek branch ki file le lena aur dusre ka zaroori badlav kho dena.`],
  quiz:[{q:'Conflict suljhane ke baad pehla command?',a:'git add file, phir git commit.'},{q:'Markers bache hain ya nahi kaise check?',a:'grep -rn "<<<<<<<" .'}],
  recap:`Conflict banao, markers padho, content chuno, add, commit. Apne aap karoge to darr jayega.`,
  can:[`Khud conflict bana kar suljha sakta/sakti hoon.`,`Graph me merge commit pehchan sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
