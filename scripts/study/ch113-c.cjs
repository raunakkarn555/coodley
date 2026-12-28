// Stage 7.5 · Chapter c7-5-1 Git Internals & Branching Strategy · topics 10-13
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repo; asli GitHub/network remote nahi, isolated gitconfig, asli global config nahi chheda): blob/tree/commit hash (hash-object vs sha1sum), dedup, loose vs pack (gc: 95 loose se 5), branch ka 41 byte ref, 0 naye object, HEAD, detached HEAD aur reflog/branch rescue, fast-forward / --no-ff / three-way / --ff-only, conflict markers + diff3 + ls-files -u + ours/theirs + abort + resolve, fetch/pull/push/upstream/rejected push/pull --rebase (bare repo), .gitignore + check-ignore + tracked file + global excludes + info/exclude + show-origin + alias, lightweight vs annotated tag + describe + push/delete tags, rebase vs merge. Mere bug/mixed: git add -p pehle 9 line ki file par dono badlav ek hunk me the to dono stage ho gaye (meri label galat thi), 60 line par dobara kiya; pull --ff-only ke rc ko tail ke pipe ke peeche napa to rc 0 jhootha tha (claim nahi); mere .gitignore me !keep.log bekaar line thi; cat-file wale zlib raw test me file path khaali nikla (script fail), claim nahi; HEAD^2 non-merge par error aaya (expected). Nahi chalaya: asli GitHub (PR, branch protection, Actions), squash merge, revert -m 1, mergetool, sha256 repo ke aage ka kuch, git gc se dangling commit ka asli gayab hona, rebase conflict, Git Flow/trunk asli team par, semver tools. Branching strategies aur SemVer theory hain (verify karo). Hash aur time ek run ke (andaza). Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'search', title:'Practice: explore .git folder with git cat-file and git ls-tree',
  hook:`Practice page; asli judge nahi chalaya. **Maine ek chhoti repo me ye khud chalaya: commit ko cat-file -t se "commit" paya, cat-file -p se tree hash, ls-tree se "100644 blob ce01... a.txt" aur "040000 tree ... d", cat-file -p blob se file ka content, aur cat-file -s se size 6 (hello + newline).**`,
  points:[
    `**Goal:** .git ke andar jaakar commit se file ke content tak ka rasta haath se chalna.`,
    `**Setup:** git init x; a.txt me hello, d/b.txt me hello, d/c.txt me world; git add .; git commit -m one.`,
    `**ls .git (asli):** COMMIT_EDITMSG HEAD branches config description hooks index info logs objects refs.`,
    `**HEAD aur ref:** cat .git/HEAD = ref: refs/heads/main; cat .git/refs/heads/main = commit hash.`,
    `**Commit kholo:** git cat-file -t HEAD = commit; git cat-file -p HEAD me tree, author, committer, message.`,
    `**Tree kholo:** git ls-tree HEAD me a.txt (blob) aur d (tree). ls-tree -r saari files, a.txt aur d/b.txt ka blob hash ek jaisa.`,
    `**Blob kholo:** git cat-file -p HEAD:d/c.txt = world; git cat-file -s HEAD:a.txt = 6.`,
    `**Hash khud nikalo:** echo hello | git hash-object --stdin aur printf 'blob 6\\0hello\\n' | sha1sum; dono ka output barabar tha.`,
    `**Object file:** .git/objects/ce/013625... (hash ke pehle 2 akshar folder). Ye zlib se compress hai, seedha cat nahi padhi jaati; git cat-file se padho.`,
    `**Ginti:** git count-objects -v; naye commit ke baad badhte hain. git gc ke baad pack me chale jaate hain (mere test: 95 loose se 5).`,
    `**Index dekho:** git ls-files -s staging area ki entries mode, hash, stage dikhata hai.`,
    `**Judge:** asli judge nahi chala; check karo ki aap kisi bhi commit se kisi file ka content cat-file se nikal paate ho.`
  ],
  code:{demo:false,src:`git cat-file -t HEAD
git cat-file -p HEAD          # tree <hash>
git ls-tree HEAD
git ls-tree -r HEAD           # saari files
git cat-file -p HEAD:d/c.txt  # blob ka content
git cat-file -s HEAD:a.txt    # size
git ls-files -s               # staging area
git count-objects -v`,note:NOTE},
  mistakes:[`.git ke andar ki files haath se edit kar dena.`,`Object file ko cat karke padhne ki koshish; wo compressed hai.`],
  quiz:[{q:'Commit se file ka content nikalne ka rasta?',a:'commit, tree, (sub)tree, blob: cat-file / ls-tree se.'},{q:'git ls-files -s kya dikhata hai?',a:'Staging area ki entries (mode, blob hash, stage, path).'}],
  recap:`commit se tree, tree se blob. cat-file aur ls-tree se poora rasta dikhta hai.`,
  can:[`Commit se blob tak rasta khud dikha sakta/sakti hoon.`,`Blob hash haath se nikal sakta/sakti hoon.`] },
{ i:11, icon:'help', title:'Interview: Merge vs rebase — when do you use which?',
  hook:`Interview me jawab: merge history jodta hai, rebase history ko seedha dobara likhta hai. **Mera tareeka, naapi hui cheez nahi: mere local demo me topic branch ke 2 commits rebase ke baad naye hash ke ho gaye (a3482bf se c5cbf72, kyunki parent badla), history seedhi line ban gayi, aur ORIG_HEAD ne purana tip yaad rakha; merge ne 2 parents ka commit banaya tha.**`,
  points:[
    `**Analogy:** merge = do nadiyon ka sangam (dono dhaare dikhti hain); rebase = ek nadi ka rasta mod kar doosri ke ant se shuru karna.`,
    `**Merge:** git merge feature. History jyon ki tyon, merge commit (2 parents). Safe, purani history nahi badalta.`,
    `**Rebase (asli):** git switch topic; git rebase main. Topic ke commits main ke upar dobara lage; mere log me seedhi line (t2, t1, m1, base) aur "Successfully rebased".`,
    `**Naye hash (asli):** rebase ne commits ko copy karke naye hash diye: topic tip a3482bf se c5cbf72. Commit ka parent badla to hash badla (immutable).`,
    `**ORIG_HEAD aur reflog (asli):** git rev-parse ORIG_HEAD me purana tip a3482bf; reflog me "rebase (finish)". Galti ho to wapas ja sakte ho.`,
    `**Golden rule:** jo commits push ho chuke aur dusre use kar rahe hain unhe rebase mat karo; unka hash badalta hai, force push se team ki history tootti hai.`,
    `**Mera tareeka:** apni local feature branch ko main ke upar rebase (saaf history), phir main me --ff-only ya squash merge. Shared branch par merge.`,
    `**Rebase ke baad merge (asli):** git switch main; git merge --ff-only topic chala aur main seedhi aage badhi, merge commit nahi.`,
    `**Merge kab:** shared/long-lived branch, history ka sach rakhna ho, ya conflict ek baar suljhana ho. Rebase me har commit par conflict aa sakta hai.`,
    `**Rebase kab:** local branch ko main ke saath taaza karna, review se pehle commits saaf karna.`,
    `**pull.rebase:** git pull --rebase ya config pull.rebase true. Maine pull --rebase local bare repo par chalaya aur chal gaya.`,
    `**Interview line:** "Shared history me merge, apni local branch ko taaza rakhne me rebase, aur push ho chuke commits par rebase nahi." Ye meri rai hai, benchmark nahi.`
  ],
  code:{demo:false,src:`# merge
git switch main && git merge feature

# rebase
git switch feature
git rebase main          # commits main ke upar dobara
git switch main
git merge --ff-only feature

git rev-parse ORIG_HEAD  # rebase se pehle ka tip
git reflog`,note:NOTE},
  mistakes:[`Push ho chuki shared branch ko rebase karke force push karna.`,`Rebase ko "history delete" samajhna; wo naye commits banata hai, purane reflog me rehte hain.`],
  quiz:[{q:'Rebase ke baad commit hash kyun badalte hain?',a:'Parent badla, isliye commit naya object banta hai.'},{q:'Kab rebase nahi karna chahiye?',a:'Jab commits push ho chuke aur dusre unpar kaam kar rahe ho.'}],
  recap:`Merge history jodta hai, rebase dobara likhta hai. Local me rebase, shared me merge.`,
  can:[`Merge aur rebase ka fark samjha sakta/sakti hoon.`,`Golden rule ko kaaran ke saath bol sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: git fetch vs git pull',
  hook:`Seedha jawab: fetch sirf remote se data laata hai, pull = fetch + merge. **Mera tareeka, naapi hui cheez nahi: mere local bare repo test me fetch ne origin/main badhaya par meri main aur working dir nahi badle (1 vs 2 commits, nayi file nahi aayi); pull ne wahi Fast-forward karke file la di; diverged par pull --ff-only fail hua.**`,
  points:[
    `**Analogy:** fetch = akhbaar ghar laana aur padhna; pull = akhbaar laakar apni diary me jod dena.`,
    `**One-liner:** git pull = git fetch + git merge (ya --rebase).`,
    `**fetch (asli):** origin/main update hui; main wahin; working dir me nayi file nahi. Kuch tootta nahi, isliye safe.`,
    `**pull (asli):** "Updating 33a58e5..11c1ae0 Fast-forward" aur file b aayi. Working dir badli.`,
    `**Kab fetch:** pehle dekhna ho ki remote par kya aaya (git log main..origin/main) phir faisla.`,
    `**Kab pull:** jab aap sure ho ki merge chahiye, aur local me adhoora kaam nahi.`,
    `**Conflict:** pull me conflict aa sakta hai kyunki wo merge karta hai; fetch me nahi.`,
    `**Safe pull (asli):** git pull --ff-only: diverged par "Not possible to fast-forward" aur kuch nahi badla. Phir socho merge ya rebase.`,
    `**pull --rebase:** merge commit nahi, apne commits upar. Maine chalaya: "Successfully rebased".`,
    `**FETCH_HEAD:** fetch ka record file.`,
    `**Stale status:** fetch na ho to git status purani remote info par chalta hai (mera test).`,
    `**Interview line:** "Main pehle fetch karke dekhta hoon, phir merge ya rebase tay karta hoon; seedha pull tabhi jab kaam saaf ho." Meri aadat ka bayan hai.`
  ],
  code:{demo:false,src:`git fetch origin
git log --oneline main..origin/main   # kya aaya
git diff main origin/main
git merge origin/main                 # ya git rebase origin/main
# ek step me
git pull
git pull --ff-only`,note:NOTE},
  mistakes:[`fetch ke baad sochna ki working files update ho gayi.`,`Bina dekhe pull karke conflict mein phans jana.`],
  quiz:[{q:'fetch working directory badalta hai?',a:'Nahi; sirf remote-tracking refs (origin/main) update karta hai.'},{q:'pull kin do commands ka mel hai?',a:'fetch aur merge (ya rebase).'}],
  recap:`fetch laata hai, pull laata aur milata hai. Pehle fetch se dekhna safe.`,
  can:[`Ek line me fetch vs pull bata sakta/sakti hoon.`,`--ff-only ka karan de sakta/sakti hoon.`] },
{ i:13, icon:'help', title:'Interview: What is HEAD and what is a detached HEAD?',
  hook:`HEAD = abhi aap kahan ho. **Mera tareeka, naapi hui cheez nahi, par maine ye chalaya: normal me .git/HEAD me "ref: refs/heads/main"; git checkout HEAD~2 ke baad HEAD me seedha hash aur "HEAD detached at e8d8402"; wahan commit kiya aur main par wapas jaate hi Git ne "you are leaving 1 commit behind" chetavani di; git branch rescue ed52300 se wo commit bach gaya.**`,
  points:[
    `**Analogy:** HEAD = map par "aap yahan hain" ka tara; normally ek sadak (branch) par, detached me sadak ke bina seedha ek makaan (commit) par.`,
    `**HEAD:** ek special ref jo current checkout dikhata hai. Aksar branch ki taraf (symbolic ref).`,
    `**Normal (asli):** cat .git/HEAD = ref: refs/heads/feature. Commit karne par branch aage badhti hai.`,
    `**Detached HEAD (asli):** git checkout HEAD~2 (ya hash/tag) par HEAD me seedha hash; git status: "HEAD detached at e8d8402".`,
    `**Kab hota hai:** purana commit/tag dekhne ke liye checkout, git bisect, rebase ke beech, CI ka tag checkout.`,
    `**Khatra (asli):** detached me commit kiya (ed52300) aur main par gaya to Git ne "leaving 1 commit behind" bola. Koi branch nahi to commit kho sakta hai (gc ke baad).`,
    `**Bachao (asli):** git branch rescue ed52300 ya git switch -c rescue pehle (detached rehte hue). Mere test me rescue branch par commit mil gaya.`,
    `**Reflog (asli):** git reflog me "checkout: moving from main to HEAD~2" aur "commit: detached work". Hash bhool gaye to yahin se.`,
    `**Wapas aana:** git switch main (ya git switch -). Bina commit ke aaram se.`,
    `**Seedha dekhne ke liye:** git switch --detach <hash> clean tareeka; sirf dekhna ho to safe.`,
    `**Interview line:** "HEAD current commit ka pointer hai; detached me branch par nahi, to naye commit ko koi naam nahi; branch bana lo warna kho sakte hain."`,
    `**Nahi chalaya:** git gc ke baad dangling commit ka asli gayab hona maine nahi dekha (gc prune ki umr par nirbhar); verify karo.`
  ],
  code:{demo:false,src:`cat .git/HEAD                 # ref: refs/heads/main
git checkout HEAD~2           # detached HEAD
git status                    # HEAD detached at <hash>
# yahan commit kiya to
git branch rescue             # ya: git switch -c rescue
git switch main
git reflog                    # kho gaya hash yahan milega`,note:NOTE},
  mistakes:[`Detached HEAD me commit karke bina branch banaye wapas chale jaana.`,`Detached HEAD ko "git kharab ho gaya" samajhna.`],
  quiz:[{q:'Detached HEAD me HEAD kya dikhata hai?',a:'Seedha ek commit ka hash, kisi branch ka naam nahi.'},{q:'Detached me kiye commit ko bachane ka tareeka?',a:'git branch/switch -c se naam do; ya reflog se hash dhundo.'}],
  recap:`HEAD = abhi ka pointer. Detached = branch ke bina. Commit bachana ho to branch banao.`,
  can:[`HEAD aur detached HEAD ka fark bata sakta/sakti hoon.`,`Detached me kiya kaam bacha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
