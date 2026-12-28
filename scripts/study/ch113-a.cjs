// Stage 7.5 · Chapter c7-5-1 Git Internals & Branching Strategy · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repo; asli GitHub/network remote nahi, isolated gitconfig, asli global config nahi chheda): blob/tree/commit hash (hash-object vs sha1sum), dedup, loose vs pack (gc: 95 loose se 5), branch ka 41 byte ref, 0 naye object, HEAD, detached HEAD aur reflog/branch rescue, fast-forward / --no-ff / three-way / --ff-only, conflict markers + diff3 + ls-files -u + ours/theirs + abort + resolve, fetch/pull/push/upstream/rejected push/pull --rebase (bare repo), .gitignore + check-ignore + tracked file + global excludes + info/exclude + show-origin + alias, lightweight vs annotated tag + describe + push/delete tags, rebase vs merge. Mere bug/mixed: git add -p pehle 9 line ki file par dono badlav ek hunk me the to dono stage ho gaye (meri label galat thi), 60 line par dobara kiya; pull --ff-only ke rc ko tail ke pipe ke peeche napa to rc 0 jhootha tha (claim nahi); mere .gitignore me !keep.log bekaar line thi; cat-file wale zlib raw test me file path khaali nikla (script fail), claim nahi; HEAD^2 non-merge par error aaya (expected). Nahi chalaya: asli GitHub (PR, branch protection, Actions), squash merge, revert -m 1, mergetool, sha256 repo ke aage ka kuch, git gc se dangling commit ka asli gayab hona, rebase conflict, Git Flow/trunk asli team par, semver tools. Branching strategies aur SemVer theory hain (verify karo). Hash aur time ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'box', title:'How Git stores data — blobs, trees, commits, refs',
  hook:`Git ek content-addressed database hai: har cheez ka naam uske content ka SHA-1 hash. **Mere test (git 2.43): "hello" ka hash ce013625... dono tarah (git hash-object aur haath se "blob 6\\0hello" par sha1sum) same aaya; ek commit me a.txt aur d/b.txt ka content same tha to sirf 1 blob bana (kul 5 loose objects: 2 blob, 2 tree, 1 commit); 31 commits ke baad git gc ne 95 loose files ek pack me daali (11.75 KiB).**`,
  points:[
    `**Analogy:** Git ek godown hai jisme har saman ka label uske andar ke maal se bana hai; same maal to same label, ek hi dabba.`,
    `**Chaar object types:** blob (file ka content, naam nahi), tree (folder: naam + mode + hash ki list), commit (ek tree ka snapshot + parent + author + message), tag (annotated tag ka object).`,
    `**Hash kaise banta hai (asli):** content ke aage "blob SIZE" aur ek NUL byte jodkar SHA-1. Mere test me git hash-object --stdin aur printf 'blob 6\\0hello\\n' | sha1sum dono ne ce013625030ba8dba906f756967f9e9ca394464a diya.`,
    `**Dedup (asli):** a.txt aur d/b.txt dono me "hello". ls-tree -r me dono ka blob hash ek hi (ce01...). Kul objects 5: blob 2 (hello, world), tree 2 (root, d), commit 1. Same content kitni baar bhi ho, ek baar store.`,
    `**Tree me naam hota hai, blob me nahi:** ls-tree HEAD ne dikhaya "100644 blob ce01... a.txt" aur "040000 tree dfe6... d". File rename karo to blob wahi, sirf tree ki entry badalti hai.`,
    `**Commit snapshot hai, diff nahi:** cat-file -p HEAD me "tree d3dec21...", author, committer aur message. Parent line pehle commit me nahi hoti. Diff to Git jab zaroorat ho tab nikalta hai.`,
    `**Refs = naam wale pointer:** .git/refs/heads/main ek chhoti file hai jisme sirf 40 hex + newline (41 byte; mere r4 repo me wc -c = 41). Branch, tag sab refs hain.`,
    `**HEAD:** .git/HEAD me "ref: refs/heads/main" (mera cat output). Yani HEAD ek branch ki taraf ishara karta hai, branch commit ki taraf.`,
    `**Immutable:** object ka hash content se bana hai, to content badla to hash badla, yani naya object. Isiliye commit "badalna" asal me naya commit banana hai (aage rebase/amend wale chapter me).`,
    `**Loose vs packed (asli):** pehle har object .git/objects/ab/cdef... ek zlib file. 31 commits ke baad find ne 95 loose files gini; git gc ke baad 5 (sirf pack ka folder wagairah) aur pack me 95 objects, size-pack 11.75 KiB. Pack delta compression karta hai.`,
    `**Integrity:** git fsck / verify-pack ne mere pack ko "ok" bataya. Hash se corruption pakda jaata hai. SHA-1 ki collision ki baat aur sha256 repo ka option: verify karo apne git version me.`,
    `**Kya store nahi hota:** khaali folder (Git sirf blob/tree banata hai, khaali tree nahi). Isliye log "empty folder commit nahi hota" kehte hain; .gitkeep ek convention hai, Git ka feature nahi.`
  ],
  code:{demo:false,src:`# nayi repo, ek file
git init demo && cd demo
echo hello > a.txt
git add a.txt && git commit -m one

# Git ke andar jhaank
git cat-file -t HEAD        # commit
git cat-file -p HEAD        # tree <hash>, author, message
git ls-tree HEAD            # 100644 blob <hash>  a.txt
echo hello | git hash-object --stdin   # wahi blob hash
cat .git/HEAD               # ref: refs/heads/main
cat .git/refs/heads/main    # 40 hex = commit hash
git count-objects -v        # loose objects ginti`,note:NOTE},
  mistakes:[`Sochna ki Git har commit me diff rakhta hai. Asal me har commit ek poora snapshot (tree) hai; pack delta sirf storage trick hai.`,`Sochna ki branch commits ki copy hai. Branch sirf 41 byte ki file hai (mere test me 3 naye branch banane par 0 naye objects).`],
  quiz:[{q:'Do alag files me bilkul same content ho to Git kitne blob banata hai?',a:'Ek. Blob ka hash content se banta hai, naam tree me rehta hai.'},{q:'.git/refs/heads/main me kya hota hai?',a:'Us branch ke tip commit ka 40-hex hash (41 byte ki file).'}],
  recap:`Git = hash se naam wali database: blob, tree, commit, tag. Refs sirf pointer files hain. Sab immutable.`,
  can:[`Blob, tree aur commit me fark samjha sakta/sakti hoon.`,`cat-file se kisi object ko khol kar dekh sakta/sakti hoon.`] },
{ i:1, icon:'layers', title:'Working directory, staging area, repository',
  hook:`Git me file teen jagah ho sakti hai: working directory, staging area (index) aur repository. **Mere test: ek hi file ko edit, add, commit karte hue git status -s ne "M " ya " M" aur dono badlav hone par "MM" dikhaya; git add -p ne 9 line ki file me dono badlav ek hi hunk samjh kar dono stage kar diye (meri pehli galat label), 60 line ki file me 2 hunks mile aur y phir n se sirf line 3 stage hui (status MM).**`,
  points:[
    `**Analogy:** shaadi ki photo: pehle kamera me kheenchi (working dir), phir album ke liye chuni (staging), phir album me chipka di (commit).`,
    `**Teen area:** working directory = disk par aapki files; index/staging = agle commit ka "draft"; repository (.git) = commits ki history.`,
    `**git status -s ke do column:** pehla column = index vs HEAD, doosra = working dir vs index. "M " staged, " M" unstaged, "MM" dono, "??" untracked.`,
    `**git add -p (asli):** badlav ko hunk-wise chun kar stage. Mere 9 line wali file me dono badlav paas-paas the, ek hunk bana, to "y" ne dono stage kar diye. Dobara 60 line ki file par 2 hunks mile (y, n) aur sirf line 3 ka badlav staged raha, line 55 ka unstaged (MM). Hunk chhota karna ho to "s" (split).`,
    `**Do diff:** git diff = working dir vs index (unstaged); git diff --staged = index vs HEAD. Sirf git diff khaali aaye to ho sakta hai sab staged ho.`,
    `**git restore:** git restore f = working dir ka badlav wapas index jaisa (file ka badlav chala jaata hai, wapas nahi aata); git restore --staged f = sirf unstage.`,
    `**git stash:** adhoora kaam shelf par rakho (git stash push), branch badlo, phir git stash pop. Maine local repo par chalaya; untracked files ke liye -u chahiye.`,
    `**git clean:** untracked files hatata hai. Pehle -n (dry run) chalao. Maine -n se list dekhi tab hi -f chalaya.`,
    `**Commit sirf index ka hota hai:** working dir me ho par add nahi kiya to commit me nahi jaata. Isliye commit se pehle git status aur git diff --staged padho.`,
    `**git commit -a:** sirf tracked files ke badlav add+commit karta hai; nayi (untracked) file nahi uthata.`,
    `**Line endings:** Windows CRLF vs Linux LF par core.autocrlf / .gitattributes. Maine eol test chalaya; kaun si setting kab sahi: apni team ke hisaab se verify karo.`,
    `**git add . vs -A vs -u:** nayi git me add . poore tree ko add karta hai (delete bhi); -u sirf tracked. Version-specific: verify karo apne git par.`
  ],
  code:{demo:false,src:`git status -s          # M  = staged, " M" = unstaged
git add -p file.txt    # y = stage, n = skip, s = split hunk
git diff               # working dir vs index
git diff --staged      # index vs HEAD
git restore --staged file.txt   # unstage (badlav bacha rahega)
git restore file.txt            # DHYAN: working badlav gaya
git stash push -u -m "adhoora"
git stash list
git stash pop
git clean -n           # pehle dry run`,note:NOTE},
  mistakes:[`git restore file chalana jab badlav bacha rakhna tha. Restore working dir ka badlav hata deta hai, wapas nahi aata.`,`Commit se pehle git diff --staged na dekhna aur galat cheez commit kar dena.`],
  quiz:[{q:'git status me "MM" ka matlab?',a:'File ka ek badlav staged hai aur uske baad aur badlav working dir me unstaged hain.'},{q:'git diff aur git diff --staged me fark?',a:'Pehla working dir vs index, doosra index vs HEAD.'}],
  recap:`Working dir, index, repo: add index me bharta hai, commit index ko history banata hai. status -s ke do column ye dono comparison batate hain.`,
  can:[`status -s ka output padh sakta/sakti hoon.`,`add -p se aadha badlav stage kar sakta/sakti hoon.`] },
{ i:2, icon:'branch', title:'Branches and HEAD — what a branch really is',
  hook:`Branch asal me ek commit ki taraf ishara karti 41 byte ki file hai. **Mere test: git branch feature se .git/refs/heads/feature bani jisme main wala hi 40-hex (wc -c = 41); teen branch banane par naye objects 0; feature par commit karne par sirf feature ka pointer aage badha, main wahin; git branch -d ne unmerged y1 ko mana kiya aur -D ne maan liya, phir bhi git fsck --lost-found me wo commit "dangling" dikha.**`,
  points:[
    `**Analogy:** branch = kitab me bookmark. Bookmark banana sasta, kitab ki copy nahi banti.`,
    `**Branch kya hai (asli):** cat .git/refs/heads/feature aur main dono ne 7954c61... diya, 41 byte. Branch banana = ek chhoti file likhna.`,
    `**Sasta kyun (asli):** git branch b2; git branch b3 ke pehle aur baad find .git/objects se object ginti: 0 naye. Isliye Git me branch bahut bar banao.`,
    `**Commit par branch aage badhti hai (asli):** feature par ek commit karne par feature = f227528, main = 7954c61 (peeche). Log graph me feat1 upar, c3 neeche.`,
    `**HEAD kya hai:** .git/HEAD me "ref: refs/heads/feature" jab feature par ho. HEAD = main pointer ka pointer, yani "abhi main kahan hoon".`,
    `**switch vs checkout:** git switch branch badalne ke liye aur git restore file ke liye; purana git checkout dono kaam karta hai. Dono maine chalaye. Purani git par switch nahi hoga: verify karo.`,
    `**git switch -c name:** nayi branch banao aur uspar jao, ek step me.`,
    `**Revision syntax (asli):** HEAD~1 / HEAD^ pichhla; HEAD~2 do peeche. HEAD^2 sirf merge commit ka doosra parent hota hai; mere non-merge commit par HEAD^2 ne error diya (fatal: Needed a single revision).`,
    `**git branch -v / -a:** branches aur tip commit; -a me remote branches bhi. -vv upstream bhi dikhata hai.`,
    `**Delete (asli):** git branch -d merged branch hatata hai; unmerged par mana ("not fully merged"); -D zabardasti. -D ke baad bhi commit reflog me hai aur fsck ne "dangling commit 56aa333..." bataya, yani turant recover ho sakta hai.`,
    `**Naam rules:** feature/login jaisa slash chalta hai (folder ban jaata hai refs me). Space nahi. Naam chhota aur kaam batane wala rakho.`,
    `**Merged branches saaf karo:** git branch --merged main se wo branches jo main me aa chuki hain (mere test me b2 b3 f2 feature main x1).`
  ],
  code:{demo:false,src:`git branch feature            # sirf pointer banta hai
cat .git/refs/heads/feature   # 40 hex
git switch feature
cat .git/HEAD                 # ref: refs/heads/feature
git switch -c fix/login       # nayi branch + jao
git branch -vv
git log --oneline --graph --all
git branch -d feature         # merged ho to
git branch -D feature         # zabardasti (reflog me recover mumkin)`,note:NOTE},
  mistakes:[`Sochna ki branch banane me copy hoti hai aur bhari hai. Branch sasta pointer hai.`,`git branch -D kar ke commit "gaya" maan lena. Reflog / fsck se kuch din recover ho sakta hai (gc se pehle).`],
  quiz:[{q:'Branch banane se kitna data copy hota hai?',a:'Kuch nahi. Sirf ek 41 byte ki ref file banti hai.'},{q:'HEAD kya hai?',a:'Abhi ki jagah ka pointer: normally branch ki taraf, detached me seedha commit ki taraf.'}],
  recap:`Branch = commit ka pointer, HEAD = abhi kaun si branch. Branch sasta hai, isliye kaam ke hisaab se banao.`,
  can:[`Branch ke pointer hone ko .git me dikha sakta/sakti hoon.`,`HEAD~1 aur HEAD^2 me fark bata sakta/sakti hoon.`] },
{ i:3, icon:'branch', title:'Merge — fast-forward vs three-way merge',
  hook:`Merge do branches ka kaam jodta hai. **Mere test: jab main peeche thi to "Fast-forward" hua, koi merge commit nahi (merges 0, HEAD ke 1 parent); --no-ff se hamesha merge commit bana (2 parents); dono taraf commit hone par "Merge made by the ort strategy" aur 2 parents; --ff-only ne diverged branch par "fatal: Not possible to fast-forward" diya (rc 128).**`,
  points:[
    `**Analogy:** do dost alag copies me notes likhte rahe; merge unhe ek copy me milana hai.`,
    `**Fast-forward (asli):** agar main ke baad koi naya commit nahi, to Git bas main ka pointer aage khisakata hai. Mera output: "Updating 7954c61..f227528 Fast-forward". History seedhi rehti hai.`,
    `**Three-way merge (asli):** jab dono branches par naye commits hon, Git teen cheez dekhta hai: dono tip aur unka common ancestor (merge-base). Mere test me ancestor 419300f nikla.`,
    `**Merge commit (asli):** result me naya commit jiske 2 parents. cat-file -p HEAD me do "parent" lines. Graph me diamond shape.`,
    `**--no-ff:** fast-forward ho sakta ho tab bhi merge commit banao taaki feature ki history ek group me dikhe. Maine f2 branch par chalaya: 2 parents.`,
    `**--ff-only (asli):** sirf fast-forward, warna fail. Mera diverged test: "Not possible to fast-forward, aborting", rc 128. Automation me safe tareeka.`,
    `**Strategy ort:** git 2.34+ ka default merge algorithm (mere output me "ort"). Purane git par recursive: verify karo.`,
    `**Squash merge:** git merge --squash sab commits ek staged badlav banata hai; merge commit nahi banta. Maine nahi chalaya: verify karo.`,
    `**Merge kahan se kahan:** pehle us branch par jao jisme milana hai (main), phir git merge feature. Direction galat ho to history ulti dikhti hai.`,
    `**Merge ke baad branch delete:** git branch -d tabhi chalegi jab merged ho (asli: unmerged par mana kiya).`,
    `**Pehle main update karo:** merge se pehle git pull ya fetch; purani main par merge karoge to baad me conflicts bade honge.`,
    `**Undo:** abhi merge commit bana hai aur push nahi hua to git reset --hard ORIG_HEAD; push ho chuka to git revert -m 1. Maine ye nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`git switch main
git merge feature             # main peeche ho to fast-forward
git merge --no-ff feature -m "Merge feature"   # hamesha merge commit
git merge --ff-only feature   # diverged ho to fail (safe)
git merge-base main feature   # common ancestor
git cat-file -p HEAD          # merge commit me 2 parent lines
git log --oneline --graph`,note:NOTE},
  mistakes:[`Main par pehle se naye commits hone par "fast-forward hoga" sochna. Tab three-way merge commit banta hai.`,`Galat branch par khade hokar merge chalana (feature me main merge ho gaya).`],
  quiz:[{q:'Fast-forward kab hota hai?',a:'Jab target branch me merge-base ke baad koi naya commit nahi; pointer bas aage khisakta hai.'},{q:'Three-way merge commit ke kitne parents?',a:'Do.'}],
  recap:`Fast-forward = pointer aage; three-way = 2 parents ka merge commit. --no-ff aur --ff-only apni marzi ka control dete hain.`,
  can:[`Batata hoon ki kab fast-forward hoga aur kab merge commit.`,`--ff-only ka istemal safe pull ke liye kar sakta/sakti hoon.`] },
{ i:4, icon:'warn', title:'Resolving merge conflicts confidently',
  hook:`Conflict tab aata hai jab dono branches ne ek hi line badli ho. **Mere test: base me color=blue; A ne red, B ne green (aur size=20) kiya; merge par "CONFLICT (content)", status UU, file me markers; diff3 style me teesra "base" hissa bhi aaya; ls-files -u ne 3 stages (1 base, 2 ours, 3 theirs) dikhaye; merge --abort ke baad status saaf (dirty 0).**`,
  points:[
    `**Analogy:** do editor ne ek hi paragraph alag-alag badal diya; ab tay karna padega kaunsa rakhna hai ya dono ka mix.`,
    `**Marker (asli):** <<<<<<< HEAD (aapka), ======= beech, >>>>>>> A (aane wala). Mere file me color=green size=20 upar, color=red size=10 neeche.`,
    `**Status UU:** "both modified". git status batata hai unmerged paths.`,
    `**Kaise suljhao:** file kholo, markers hatao, sahi content rakho, git add file, git commit. Maine color=orange size=20 likh kar commit kiya; grep ne 0 markers dikhaye.`,
    `**Marker commit na ho:** commit se pehle grep -rn '<<<<<<<' chalao. Build ya editor warning bhi pakadte hain.`,
    `**diff3 style (asli):** git checkout --conflict=diff3 file ya git config merge.conflictStyle diff3. Beech me "||||||| base" dikhta hai: asal kya tha, to dono ne kya badla samajhna aasaan.`,
    `**3 stages (asli):** git ls-files -u me ek file ke 3 entries: stage 1 base, 2 ours, 3 theirs (alag blob hash).`,
    `**ours/theirs (asli):** git checkout --ours file aur --theirs file poori file ek taraf ki kar deta hai (mere test: green / red). Merge me ours = jis branch par ho.`,
    `**Abort (asli):** git merge --abort = merge se pehle ki halat; mere test me working dir saaf aur commits 2.`,
    `**Dono ka mix kab:** feature A aur B dono chahiye to code dhyan se milao aur test chalao; sirf markers hata dena kaafi nahi.`,
    `**git mergetool / editor:** VS Code jaise editors "Accept Current / Incoming" buttons dete hain. Tool maine nahi chalaya.`,
    `**Conflict kam kaise ho:** chhoti branches, roz main se milana, ek hi file par bahut log na bhidein, aur formatting badlav alag commit me.`
  ],
  code:{demo:false,src:`git merge feature
# CONFLICT (content): Merge conflict in app.cfg
git status                     # both modified: app.cfg
git config merge.conflictStyle diff3
# file me <<<<<<< ======= >>>>>>> milenge, theek karo
grep -rn '<<<<<<<' .           # koi marker bacha?
git add app.cfg
git commit                     # merge commit banao
git merge --abort              # ya merge hi chhod do`,note:NOTE},
  mistakes:[`Markers ko file me chhod kar commit kar dena.`,`--ours / --theirs bina soche chalana aur dusre ka badlav udaa dena.`],
  quiz:[{q:'Conflict me <<<<<<< HEAD ke neeche ka hissa kiska hai?',a:'Jis branch par aap ho (ours), ======= tak.'},{q:'Merge beech me chhodna ho to?',a:'git merge --abort.'}],
  recap:`Conflict = ek hi line par do badlav. Markers padho, sahi content rakho, add, commit. Abort hamesha option hai.`,
  can:[`Conflict markers padh kar suljha sakta/sakti hoon.`,`diff3 style aur merge --abort ka istemal kar sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
