// Stage 7.5 · Chapter c7-5-2 Rewriting History & Power Tools · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, sirf local repos aur local bare repos; asli GitHub nahi, secret nakli FAKE; isolated gitconfig): amend (hash badla, reflog), fixup + autosquash --root, reset soft/mixed/hard (status aur content), hard reset se unstaged edit gayi, revert (plain, merge bina -m error, -m 1), interactive rebase 8 se 3 (script se todo), stash (push -m, list, -u), cherry-pick (-x, same-parent, dobara, conflict+abort), reflog recovery (9 se 4 se 9), bisect run (17 commits, planted bug), blame/-S/-G/-L, worktree add/list/remove, hooks (pre-commit, commit-msg, --no-verify, fresh clone me nahi), secret removal (rm kaafi nahi, git-filter-repo pip se, force push, gc --prune=now, filter-branch). Mere bug/mixed: git revert -q invalid tha (usage), dobara chalaya; pehle cherry-pick --no-commit adhoora chhoda aur switch ne mana kiya; cherry-pick jab parent HEAD tha to same hash aaya (mera naya-hash anuman tootaa); bisect reset -q invalid, bisect khula reh gaya aur worktree test me warning aayi; stash apply/pop/branch ka natija mere test me saaf nahi aaya, claim nahi; pehla pre-commit hook removed lines par bhi ruka; filter-repo ne remotes hata di; force-with-lease pehle stale info se rejected. Nahi chalaya: submodule, subtree, rebase conflict, --onto, Husky aur lint-staged (npm install nahi), revert ka revert, cherry-pick range, GitHub secret scanning/push protection/support se cache hatana, asli GitHub par kuch. Reflog expiry defaults aur bisect step counts andaze/verify karo. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'tool', title:'Amend the last commit, git commit --fixup',
  hook:`Aakhri commit me kuch bhool gaye: naya commit mat banao, usi ko sudharo. **Mere test (git 2.43): git commit --amend --no-edit se hash d14fd41 se 704dbf5 ho gaya (naya commit, purana reflog me "commit (amend)" ke peeche); git commit --fixup ne "fixup! c1" commit banaya aur GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash --root ne use c1 me ghusa diya (f1 ka content n aaya).**`,
  points:[
    `**Analogy:** chitthi post karne se pehle ek line badalni ho to purani chitthi pheko, nayi likho; amend yahi hai.`,
    `**amend (asli):** git commit --amend --no-edit staged badlav ko pichhle commit me jodta hai, message wahi. Mere test me hash d14fd41 se 704dbf5 hua: commit "badla" nahi, replace hua.`,
    `**Sirf message badlo:** git commit --amend -m "c3 better". Mere log me "c3 better" dikha, hash phir naya.`,
    `**Reflog me purana (asli):** reflog me "704dbf5 HEAD@{0}: commit (amend): c3" aur neeche purana d14fd41. Galti ho to wahin se wapas.`,
    `**Push ke baad amend nahi:** hash badalta hai, push ho chuke commit par amend karoge to force push chahiye aur team ki history tootegi.`,
    `**fixup (asli):** git commit --fixup HEAD~2 ek "fixup! c1" naam ka commit banata hai jo bataye ki ye c1 ka sudhar hai.`,
    `**autosquash (asli):** git rebase -i --autosquash target; fixup commit apne aap c1 ke neeche jaakar squash hota hai. Mere test me editor ko non-interactive (GIT_SEQUENCE_EDITOR=true) karke chalaya, 3 commits rahe aur f1 = n.`,
    `**Sab hash badle (asli):** autosquash --root ke baad c3 ka hash b767c4a se a685a46 hua; rebase c1 ke baad ke sab commits naye banata hai.`,
    `**Kab amend, kab fixup:** pichhla commit ho to amend; purana commit ho to fixup + autosquash. Dono sirf local/unpushed commit ke liye.`,
    `**git config rebase.autoSquash true:** har interactive rebase me autosquash default. Maine isse nahi chalaya, flag se chalaya: verify karo.`,
    `**--fixup=amend / reword:** naye git me message badalne wale fixup variants hain. Maine nahi chalaye: verify karo apne version me.`,
    `**Amend me kya aata hai:** sirf staged cheez. Unstaged badlav commit me nahi jata; pehle git add.`
  ],
  code:{demo:false,src:`git add file.txt
git commit --amend --no-edit      # pichhle commit me jodo
git commit --amend -m "naya message"
git reflog                        # purana commit yahan bacha

# purane commit ke liye
git commit --fixup <hash>
git rebase -i --autosquash <hash>~1`,note:NOTE},
  mistakes:[`Push ho chuke commit ko amend karke force push kar dena.`,`Sochna ki amend purana commit "edit" karta hai; wo naya commit banata hai, hash badalta hai.`],
  quiz:[{q:'amend ke baad commit hash kyun badalta hai?',a:'Commit ka content badla, isliye naya commit object banta hai; purana reflog me rehta hai.'},{q:'--fixup aur --autosquash kya karte hain?',a:'fixup! commit banata hai; autosquash rebase me use sahi commit me ghusa deta hai.'}],
  recap:`amend pichhla commit badalta hai, fixup + autosquash purana. Dono me hash badalta hai, push ke baad mat karo.`,
  can:[`Pichhla commit amend kar sakta/sakti hoon.`,`fixup + autosquash se purane commit ko sudhar sakta/sakti hoon.`] },
{ i:1, icon:'rotate', title:'git reset — soft, mixed, hard',
  hook:`reset branch ko peeche khinchta hai; kitna saaf karna hai ye mode batata hai. **Mere test: dono staged badlav ke saath HEAD~1 par reset: --soft me HEAD peeche, badlav "M " (staged) aur file content bacha; --mixed me " M" (unstaged) content bacha; --hard me status khaali aur file wapas a1 (badlav gaya). Hard reset ne unstaged edit bhi uda diya (file wapas l2).**`,
  points:[
    `**Analogy:** reset = film ki reel peeche karna. Soft: sirf reel; mixed: reel + draft; hard: reel + draft + set bhi saaf.`,
    `**Teen area yaad karo:** HEAD (commit), index (staging), working dir. reset in teeno me se kitne ko peeche laata hai ye mode tay karta hai.`,
    `**--soft (asli):** sirf HEAD/branch pointer peeche. Mere output: HEAD=A1, status "M  a" (badlav staged), file me m-soft. "Commit hata do par kaam ruka rahe."`,
    `**--mixed (asli, default):** HEAD + index peeche. Status " M a" (unstaged), file me m-mixed. "Commit aur staging hata do, file na chhedo."`,
    `**--hard (asli):** HEAD + index + working dir. Status khaali, a = a1. Badlav gaya.`,
    `**Hard khatarnak (asli):** git reset --hard ne meri unstaged edit (f2 me dirty) bhi hata di; cat f2 = l2. Jo kabhi commit/add nahi hua uska reflog nahi hota.`,
    `**Commit wapas kaise (asli):** hard reset ke baad bhi commit reflog me hota hai (agle reflog page me 9 se 4 aur wapas 9).`,
    `**Ek file par:** git reset file = sirf unstage (git restore --staged jaisa). Commit nahi chhoota.`,
    `**ORIG_HEAD:** reset/merge/rebase se pehle ka tip yahan yaad rehta hai; git reset ORIG_HEAD se undo (maine rebase me ORIG_HEAD dekha; reset par alag nahi dekha).`,
    `**Use cases:** galat commit hatao (soft/mixed), commits ek me jodo (soft), local saaf karo (hard).`,
    `**Shared branch par nahi:** push ho chuke commits par reset + force push se team ki history badalti hai. Wahan revert (agla page).`,
    `**git reset --keep:** safe hard jaisa; local badlav ho to rok deta hai. Maine nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`git reset --soft HEAD~1   # commit hata, badlav staged
git reset HEAD~1          # mixed: badlav unstaged
git reset --hard HEAD~1   # SAB gaya (working dir bhi)
git reset file.txt        # sirf unstage
git reset --hard ORIG_HEAD
git reflog`,note:NOTE},
  mistakes:[`--hard chalane se pehle git status / stash na karna aur kaam kho dena.`,`Push ho chuki branch par reset + force push karna.`],
  quiz:[{q:'--soft aur --mixed me fark?',a:'Soft index/working dir chhodta hai (badlav staged), mixed index bhi peeche karta hai (badlav unstaged).'},{q:'Kaun sa reset working dir ka badlav hata deta hai?',a:'--hard.'}],
  recap:`soft: sirf commit hatao; mixed: commit + staging; hard: sab. Hard par sambhal ke.`,
  can:[`Teeno modes ka asar bata sakta/sakti hoon.`,`Hard reset se pehle bachao ka tareeka jaanta/jaanti hoon.`] },
{ i:2, icon:'swap', title:'git revert vs reset on shared branches',
  hook:`Shared branch par history mat mitao, ulta commit banao: revert. **Mere test: git revert HEAD ne "Revert A2" naya commit banaya (3 commits, file wapas A1 jaisi); merge commit par revert bina -m ke "is a merge but no -m option" error, -m 1 se chala aur merge ki file hat gayi. Meri galti: pehli revert command me invalid -q flag lagaya, usage chhapa, dobara chalaya.**`,
  points:[
    `**Analogy:** reset = register ka panna phaad dena; revert = nayi entry "pichhli entry galat thi, ulti kar di".`,
    `**revert (asli):** git revert --no-edit HEAD naya commit "Revert A2" banata hai jo A2 ka ulta badlav lagata hai. History aage badhti hai, kuch mitti nahi (3 commits).`,
    `**Shared me kyun revert:** jo commits push ho chuke, unhe reset se mitane par dusron ki history se mel nahi khata. Revert safe, normal push chalta hai.`,
    `**reset local ke liye:** apni unpushed commits ka safai ke liye reset theek.`,
    `**Revert merge commit (asli):** git revert HEAD (merge par) ne error diya "is a merge but no -m option was given". git revert -m 1 HEAD ne "Revert Merge side" banaya aur side branch ki file s hat gayi. -m 1 = mainline parent rakho.`,
    `**Revert ka revert:** revert commit ko bhi revert kar sakte ho (wapas lana). Merge revert ke baad wahi branch dobara merge karna ho to pehle revert ko revert karna padta hai: ye maine chalaya nahi, padha hua: verify karo.`,
    `**Kai commits:** git revert A..B ya -n (no-commit) se ek saath ek commit. Maine ek hi commit wale revert chalaye.`,
    `**Conflict:** revert me bhi conflict aa sakta hai; git revert --abort / --continue.`,
    `**Dono me history:** reset history ko peeche kar deta hai (commit reflog me), revert history jodta hai. Audit trail ke liye revert.`,
    `**Interview line:** "Pushed commit par revert, local par reset." Ye mera rule hai.`,
    `**Flag galti (asli):** git revert -q valid nahi; usage chhapta hai aur kuch revert nahi hota. Maine pehle bina dekhe aage badh diya tha, dobara chalaya.`,
    `**Commit message:** revert apne aap message likhta hai ("Revert ..."). Kaaran jodna ho to editor me.`
  ],
  code:{demo:false,src:`git revert <hash>            # ulta commit banao
git revert --no-edit HEAD
git revert -m 1 <merge-hash> # merge commit ke liye
git revert --abort
git push                     # normal push chalta hai`,note:NOTE},
  mistakes:[`Shared main par reset --hard + force push karna.`,`Merge commit par -m ke bina revert chalana.`],
  quiz:[{q:'Push ho chuke commit ko hatane ka safe tareeka?',a:'git revert: ulta commit banta hai, history nahi badalti.'},{q:'Merge commit revert me -m 1 kya hai?',a:'Mainline parent chunna: parent 1 (jis branch me merge hua) rakho.'}],
  recap:`Shared branch: revert. Local safai: reset. Merge revert me -m 1.`,
  can:[`Pushed commit safely undo kar sakta/sakti hoon.`,`Revert vs reset ka kaaran bata sakta/sakti hoon.`] },
{ i:3, icon:'repeat', title:'git rebase and interactive rebase — squash, reword, drop, reorder',
  hook:`Interactive rebase se commits ko saaf karo. **Mere test: 8 "wip" commits ko todo list se reword, squash, drop aur reorder karke 3 commits banaye (feat: add login form, wip 4, wip 7); dropped wip 5 ki file w5 gayab; purana tip e94d97c commit abhi bhi maujood tha (backup); reflog me 10 rebase lines.**`,
  points:[
    `**Analogy:** shooting ke 8 raw clips ko edit karke 3 achhe scene banana.`,
    `**Command:** git rebase -i main (ya HEAD~8). Editor me todo list: har line "pick hash message".`,
    `**Verbs:** pick (rakho), reword (message badlo), squash (upar wale me jodo, message mila ke), fixup (jodo, message chhodo), drop (hata do), edit (ruk kar badlo). Todo ki line ka order badla to commit order badla.`,
    `**Mera test (asli):** todo ko script se: wip1 reword, wip2 aur wip3 squash, wip4 pick, wip6 squash, wip5 drop, wip7 pick, wip8 squash. Natija: 3 commits.`,
    `**Drop (asli):** wip 5 ki file w5 final tree me nahi mili; wip 6 w6 ke saath wip 4 me gaya (ls me w1 w2 w3 w4 w6 w7 w8).`,
    `**Hash badle (asli):** rebase ke baad sab commits naye hash ke; purana tip e94d97c ab bhi git cat-file -t se "commit".`,
    `**reflog rebase lines (asli):** 10 lines; har step record. Galti ho to ORIG_HEAD ya reflog se wapas.`,
    `**Conflict:** rebase me conflict aaye to suljha ke git add, git rebase --continue; chhodna ho to --abort. Maine is lab me conflict nahi banaya: verify karo.`,
    `**Test editors:** GIT_SEQUENCE_EDITOR aur GIT_EDITOR se script chalaya (maine apna todo.py aur msg editor script banaya). Ye automation trick hai.`,
    `**Sirf apni unpushed branch:** pushed commits rebase karne par force push aur confusion.`,
    `**--onto:** git rebase --onto new old branch branch ko doosre base par rakhta hai. Maine nahi chalaya: verify karo.`,
    `**rebase vs merge:** pichhle chapter me; rebase history seedhi, merge sach.`
  ],
  code:{demo:false,src:`git rebase -i main       # ya HEAD~8
# todo list me:
# pick   a1 wip 1  ->  reword
# pick   b2 wip 2  ->  squash
# pick   c3 wip 5  ->  drop
git rebase --continue
git rebase --abort
git reflog               # purana tip yahan`,note:NOTE},
  mistakes:[`Pushed branch par interactive rebase karke force push.`,`Todo me galat line drop kar dena; reflog se wapas aa sakta hai.`],
  quiz:[{q:'squash aur fixup me fark?',a:'Dono commit jodte hain; squash message bhi mila deta hai, fixup message chhod deta hai.'},{q:'Rebase me kuch bigad jaye to?',a:'git rebase --abort, ya reflog/ORIG_HEAD se wapas.'}],
  recap:`Interactive rebase se pick, reword, squash, drop, reorder. Naye hash banate hain, sirf unpushed par.`,
  can:[`8 commits ko 3 me saaf kar sakta/sakti hoon.`,`Rebase abort ya reflog se wapas aa sakta/sakti hoon.`] },
{ i:4, icon:'box', title:'git stash — save, list, apply, pop, branch',
  hook:`Adhoora kaam shelf par rakho. **Mere test: git stash push -m "wip a" se tracked badlav gaya aur git stash list me stash@{0}; untracked file bina -u ke stash me nahi gayi (wahi rahi), -u ke saath file bhi hat gayi; apply/pop/branch ke natije mere test me saaf nahi aaye ("Already up to date" jaisa ajeeb output), isliye unka claim nahi.**`,
  points:[
    `**Analogy:** kaam ki mez par kuch adhoora hai aur boss ne doosra kaam diya; adhoora saman ek tokri me rakho, baad me wapas.`,
    `**push (asli):** git stash push -m "wip a" tracked badlav hata kar stash me rakhta hai; status khaali (sirf untracked bacha).`,
    `**list (asli):** git stash list me "stash@{0}: On main: wip a". Naya stash aage aata hai, purana stash@{1}.`,
    `**Untracked (asli):** bina -u ke untracked.txt stash me nahi gayi aur wahin rahi; git stash push -u ke baad file hat gayi. Ignored files ke liye -a.`,
    `**apply vs pop:** apply stash ko lagata hai par stash list me rakhta hai; pop lagakar hata deta hai. Mere test me apply/pop ka output saaf nahi tha (Already up to date), isliye natija verify karo.`,
    `**stash branch:** git stash branch naya-naam stash par bani nayi branch me kaam khol deta hai; conflict se bachne ka tareeka. Mera test saaf natija nahi diya: verify karo.`,
    `**Conflict:** pop par conflict aaye to stash list me bacha rehta hai (padha hua, maine nahi chalaya: verify karo).`,
    `**Message do:** -m se naam, warna sab "WIP on main" jaisa dikhega aur confusion.`,
    `**Kab use:** branch badalni ho aur kaam adhoora ho; ya git pull ke pehle. Lambe samay ke liye branch + WIP commit behtar (meri rai).`,
    `**show:** git stash show -p stash@{0} andar ka diff.`,
    `**drop/clear:** git stash drop stash@{0}; git stash clear sab hata deta hai.`,
    `**Aap stash bhool jaate ho:** list time-to-time dekho; stash ek local cheez hai, push nahi hota.`
  ],
  code:{demo:false,src:`git stash push -m "login adhoora"
git stash push -u -m "untracked ke saath"
git stash list
git stash show -p stash@{0}
git stash apply stash@{0}    # stash bacha rehta hai
git stash pop                # lagao aur hata do
git stash branch new-br      # stash se nayi branch
git stash drop stash@{0}`,note:NOTE},
  mistakes:[`Untracked files stash me gayi sochna (-u chahiye).`,`Stash ko lambe samay tak bhool jaana.`],
  quiz:[{q:'apply aur pop me fark?',a:'apply stash rakhta hai, pop lagakar hata deta hai.'},{q:'Untracked files stash karne ka flag?',a:'-u (--include-untracked).'}],
  recap:`stash adhoora kaam shelf par rakhta hai. -u untracked ke liye, pop lagakar hata deta hai.`,
  can:[`Stash banakar branch badal sakta/sakti hoon.`,`apply aur pop ka fark bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
