// Stage 7.5 · Chapter c7-5-4 (Git Basics) · topics 0-5
module.exports = [
{ i:0, slug:'git-what-install-config', icon:'branch', title:'Git kya hai, GitHub se fark, install aur pehli setting',
  hook:`Video game me **save point** hota hai: galti hui to wahin laut jao. Git tumhare code ke save points hain; **GitHub** un saves ko rakhne wali online almari.`,
  points:[
    `**Version control:** kab, kisne, kya badla, aur wapas jaane ka raasta.`,
    `**Git** tumhare computer par chalne wala tool; **GitHub** website jo Git repos host karti hai (GitLab, Bitbucket bhi).`,
    `**Internet ke bina** commit hota hai.`,
    `**Install:** Ubuntu [[sudo apt install git]]; macOS [[xcode-select --install]]; Windows me Git for Windows ya WSL.`,
    `**Pehchaan set karo:** [[user.name]] aur [[user.email]]; har commit par chhapta hai.`,
    `**Email chhupani ho** to GitHub ka noreply address.`,
    `**Default branch:** [[git config --global init.defaultBranch main]].`,
    `**Jaanch:** [[git config --list]].`],
  code:{demo:false, src:`git --version

git config --global user.name "Asha Sharma"
git config --global user.email "asha@example.com"
git config --global init.defaultBranch main
git config --global core.editor "nano"

git config --list | grep user
git help commit`, note:`[[--global]] matlab is computer ke saare repos. Kisi ek repo me alag chahiye to bina [[--global]] chalao.`},
  mistakes:[
    `Name/email set kiye bina commit karne ki koshish.`,
    `Git aur GitHub ko ek hi cheez samajhna.`],
  quiz:[
    {q:`Git aur GitHub me fark?`, a:`Git **tool**, GitHub **online hosting** aur teamwork ki jagah.`},
    {q:`[[--global]] ka matlab?`, a:`Setting **saare repos** par.`}],
  recap:`Git save points; GitHub online. Install, name, email, [[main]].`,
  can:[`Git install karke configure kar sakte ho.`, `Git aur GitHub samjha sakte ho.`]},

{ i:1, slug:'git-first-repo-add-commit', icon:'check', title:'Pehla repository — init, status, add, commit, log',
  hook:`Parcel bhejna: pehle saaman **dabbe me rakho** (add), phir **seal karke label** lagao (commit).`,
  points:[
    `**[[git init]]** folder ko repo banata hai ([[.git]]).`,
    `**Teen jagah:** working folder, **staging**, history.`,
    `**[[git status]]** har kadam par chalao; wahi batata hai aage kya.`,
    `**[[git add file]]** staging me; [[git add .]] sab (dhyan se).`,
    `**[[git commit -m "..."]]** save point.`,
    `**Achha message:** kya aur kyun, chhota: "Add login form".`,
    `**Chhote commit:** ek commit, ek kaam.`,
    `**[[git log --oneline]]** itihaas; bahar [[q]].`],
  code:{demo:false, src:`mkdir meri-site && cd meri-site
git init

echo "<h1>Namaste</h1>" > index.html
git status                      # untracked
git add index.html
git status                      # staged
git commit -m "Add home page"

echo "<p>Swagat hai</p>" >> index.html
git add index.html
git commit -m "Add welcome line"
git log --oneline`, note:`[[git log --oneline]] me do commits dikhenge, har ek ki chhoti hash ke saath.`},
  mistakes:[
    `[[git add .]] se [[node_modules]] ya [[.env]] commit kar dena. Pehle [[.gitignore]].`,
    `"update", "fix" jaise message jo kuch nahi batate.`],
  quiz:[
    {q:`Staging area kyun?`, a:`Tay karne ke liye ki **agle commit me kya** jaayega.`},
    {q:`[[git status]] kya batata?`, a:`Kya badla, kya staged, kya untracked.`}],
  recap:`[[init]] → badlo → [[add]] → [[commit]]; [[status]] aur [[log]] se dekho.`,
  can:[`Naya repo bana kar commits kar sakte ho.`, `Staging samjha sakte ho.`]},

{ i:2, slug:'git-diff-restore-basic-undo', icon:'history', title:'Kya badla aur chhoti galti wapas — diff, restore, rm, mv',
  hook:`Form jama karne se pehle **ek baar padh** lete ho (diff), aur galat likha ho to **mita** dete ho (restore).`,
  points:[
    `**[[git diff]]** staged nahi hue badlav; **[[git diff --staged]]** staged wale.`,
    `**[[-]]** hati line, **[[+]]** judi line.`,
    `**[[git restore file]]** working badlav **hata** deta hai; wapas nahi aata.`,
    `**[[git restore --staged file]]** staging se nikaalo, badlav rehta hai.`,
    `**[[git rm]]** file hatao aur record karo; [[git rm --cached]] sirf tracking se.`,
    `**[[git mv]]** naam badlo.`,
    `**Commit ho chuka?** [[amend]], [[revert]], [[reset]] aage ke chapter me.`,
    `**Commit se pehle diff** padhne ki aadat.`],
  code:{demo:false, src:`git init -q demo && cd demo
echo "chai 10" > menu.txt
git add menu.txt && git commit -qm "Add menu"

echo "chai 15" > menu.txt
git diff                        # -chai 10  +chai 15
git add menu.txt
git diff --staged
git restore --staged menu.txt   # staging se bahar
git restore menu.txt            # badlav gayab
cat menu.txt                    # chai 10

git mv menu.txt rate.txt
git status`, note:`[[git restore]] (bina [[--staged]]) se mite badlav Git wapas nahi la sakta, isliye pehle [[diff]] dekho.`},
  mistakes:[
    `[[git restore .]] bina dekhe chala kar ghanton ka kaam udaana.`,
    `Secret file [[git rm]] karke sochna ki purane commits se bhi gayab hai. Nahi hoti; secret **badlo**.`],
  quiz:[
    {q:`[[diff]] aur [[diff --staged]]?`, a:`Pehla: unstaged; doosra: **commit me jaane wala**.`},
    {q:`Staging se hatana, badlav rakhna?`, a:`[[git restore --staged file]].`}],
  recap:`Pehle [[diff]]; [[restore]] se wapas, [[--staged]] se unstage.`,
  can:[`Commit se pehle badlav review kar sakte ho.`, `Galat badlav surakshit hata sakte ho.`]},

{ i:3, slug:'git-github-account-auth-push', icon:'mail', title:'GitHub par pehla push — account, SSH key, remote',
  hook:`Courier ko ghar ka **pata** (remote) chahiye aur tumhari **pehchaan** (SSH key). Dono ho to parcel pahunchta hai.`,
  points:[
    `**GitHub account** banao aur 2FA on karo.`,
    `**Password se push nahi hota;** SSH key ya token (ya [[gh auth login]]).`,
    `**Key banao:** [[ssh-keygen -t ed25519]].`,
    `**Sirf [[.pub]] wali** key GitHub Settings me daalo; private key kabhi share nahi.`,
    `**Jaanch:** [[ssh -T git@github.com]].`,
    `**GitHub par khaali repo** banao (README ke bina, agar local me commits hain).`,
    `**[[git remote add origin <url>]]**, phir [[git push -u origin main]].`,
    `**[[-u]]** ke baad sirf [[git push]].`],
  code:{demo:false, src:`ssh-keygen -t ed25519 -C "asha@example.com"
cat ~/.ssh/id_ed25519.pub          # ISE GitHub > Settings > SSH keys me
ssh -T git@github.com              # "Hi asha!" jaisa jawab

cd meri-site
git remote add origin git@github.com:USERNAME/meri-site.git
git remote -v
git push -u origin main`, note:`[[USERNAME]] ki jagah apna naam. Pehli baar SSH host ka fingerprint GitHub ke docs se milao.`},
  mistakes:[
    `Private key ([[id_ed25519]], bina [[.pub]]) kahin paste karna.`,
    `GitHub par README ke saath repo banakar push reject hona. Khaali banao, ya pehle pull karo.`],
  quiz:[
    {q:`[[origin]] kya hai?`, a:`Remote repo ka **naam** (rivaaz).`},
    {q:`GitHub par kaunsi key dete hain?`, a:`**Public** ([[.pub]]).`}],
  recap:`SSH key, khaali repo, [[remote add]], [[push -u]].`,
  can:[`Apna project GitHub par daal sakte ho.`, `SSH auth set kar sakte ho.`]},

{ i:4, slug:'git-clone-pull-daily', icon:'repeat', title:'clone, pull aur roz ka workflow',
  hook:`Dost ki notebook ki **photocopy** (clone); baad me usne jo naye panne likhe wo **le aana** (pull).`,
  points:[
    `**[[git clone <url>]]** poora repo itihaas ke saath.`,
    `**[[git pull]]** remote ke naye commits lao aur jodo.`,
    `**Din ki shuruaat:** [[git pull]].`,
    `**Kaam:** badlo, [[status]], [[diff]], [[add]], [[commit]], [[push]].`,
    `**Push reject** ("fetch first") ho to pehle [[pull]].`,
    `**[[git config --global pull.rebase false]]** se merge wala pull tay karo.`,
    `**Conflict** aaye to ghabrao nahi; Internals chapter me hal hai.`,
    `**Anjaan repo** clone karke scripts bina padhe mat chalao.`],
  code:{demo:false, src:`git clone git@github.com:USERNAME/meri-site.git
cd meri-site

git pull                         # shuru me
echo "<footer>2026</footer>" >> index.html
git status
git diff
git add index.html
git commit -m "Add footer"
git push`, note:`Do alag folders me clone karke ek se push aur doosre se pull karo: teamwork ka abhyaas akele ho jaata hai.`},
  mistakes:[
    `Kai din tak pull na karna, phir bada conflict.`,
    `Push reject par [[--force]] laga dena: doosron ka kaam mit sakta hai.`],
  quiz:[
    {q:`[[clone]] aur [[pull]]?`, a:`[[clone]] pehli baar poori copy; [[pull]] baad me naya.`},
    {q:`Push reject ho to?`, a:`Pehle [[git pull]], phir push. Force nahi.`}],
  recap:`Pull, kaam, add, commit, push.`,
  can:[`Kisi repo ko clone karke kaam bhej sakte ho.`, `Roz ka Git chakkar chala sakte ho.`]},

{ i:5, slug:'git-first-branch-pull-request', icon:'branch', title:'Pehli branch aur pehla Pull Request',
  hook:`Nayi recipe **main menu** me daalne se pehle alag bartan me banate ho, dost chakhta hai, tab menu me.`,
  points:[
    `**Branch** alag raasta; [[main]] saaf rehta hai.`,
    `**Banao:** [[git switch -c feature/about-page]].`,
    `**Wapas:** [[git switch main]].`,
    `**Push:** [[git push -u origin feature/about-page]].`,
    `**Pull Request** GitHub par: "Compare & pull request".`,
    `**PR me** kya aur kyun likho; chhota rakho.`,
    `**Merge** ke baad [[git switch main]], [[git pull]], [[git branch -d]].`,
    `**Akele bhi PR** banane se aadat banti hai.`],
  code:{demo:false, src:`git switch -c feature/about-page
echo "<h1>About</h1>" > about.html
git add about.html
git commit -m "Add about page"
git push -u origin feature/about-page
#  GitHub par: Compare & pull request -> Review -> Merge

git switch main
git pull
git branch -d feature/about-page`, note:`[[git branch]] se dekho tum kis branch par ho (star wali).`},
  mistakes:[
    `Sab kuch seedha [[main]] par commit karna.`,
    `Ek PR me das alag kaam.`],
  quiz:[
    {q:`[[switch -c]] kya karta hai?`, a:`Nayi branch **banakar** us par le jaata hai.`},
    {q:`Pull Request kya hai?`, a:`Branch ko merge karne ki **darkhwast** aur review ki jagah.`}],
  recap:`Branch → commit → push → PR → merge → safai.`,
  can:[`Feature branch se PR bana sakte ho.`, `Merge ke baad safai kar sakte ho.`]},
];
