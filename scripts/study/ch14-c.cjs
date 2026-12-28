// Stage 1.4 · Chapter c1-4-3 (Build Tools, Bundlers & Dev Tooling) · topics 7-10
module.exports = [
{ i:7, slug:'git-basics', icon:'branch', title:'Git — init, clone, add, commit, push, pull, fetch, merge, rebase',
  hook:`Tumne kabhi **school project ka file** \"final.doc\", \"final2.doc\", \"final-pakka.doc\", \"final-pakka-ab-last.doc\" naam se save kiya hai? Aur phir pata nahi chala ki **kaunsa sahi hai**, kaun sa **kisne badla**, aur purana wala kahan gaya! **Git** isi dikkat ka hal hai. Ye ek **time machine + diary** hai tumhare code ki: tum jab chaho code ki **ek photo (snapshot) khinch** lete ho, us par ek **line likhte ho** (\"login page banaya\"), aur Git **har photo yaad rakhta hai**. Kuch bigad gaya? **Kal wali photo par wapas** chale jao. Dost ke saath kaam? Dono ke badlav **jod** do. Git ko **sabhi companies** use karti hain — ye **optional nahi**, ye programmer ki **bunyadi aadat** hai.`,
  points:[
    `**Version control kya hai:** code me **kab, kisne, kya, kyun** badla — uska poora itihaas. Git **distributed** hai: har developer ke computer par **poori history ki copy** hoti hai (internet ke bina bhi kaam chalta hai). Linus Torvalds ne 2005 me Linux ke liye banaya. **Git** (tool, tumhare computer par) aur **GitHub** (website jahan code online rakhte hain) **alag cheezein** hain — GitHub agle-agle topic me.`,
    `**Shuruaat (ek baar):** [[git config --global user.name \"Tumhara Naam\"]] aur [[git config --global user.email \"tum@example.com\"]] — har commit par ye naam dikhta hai. **Naya project:** folder me [[git init]] (ek chhupa hua [[.git]] folder banta hai — poori history yahin). **Kisi ka project utarna:** [[git clone https://github.com/user/repo.git]] (poora code + history). Dhyan: [[.git]] folder ko kabhi haath se mat chhedo ya delete karo.`,
    `**Teen jagah (sabse zaroori vichaar):** (1) **Working directory** — jahan tum file badalte ho. (2) **Staging area (index)** — \"photo me kya-kya aayega\" ki **taiyari ki mez**. (3) **Repository ([[.git]])** — photo (commit) **pakki** hone par. Jaise **shaadi ka album**: pehle photographer photo khinchta (working), phir tum **chuntey** ho kaun si album me jaayegi (staging), phir album me **chipka dete** ho (commit). [[git status]] batata hai kaun si file kahan hai.`,
    `**Roz ka chakkar:** [[git status]] (haal dekho) → [[git add file.js]] ya [[git add .]] (badlav ko staging me) → [[git commit -m \"login form joda\"]] (photo pakki, message ke saath). **[[git add -p]]** — file ke andar se **tukde chun-kar** add karna. **Achha commit:** ek kaam, saaf message ([[Conventional commits]] topic dekho). **[[git log --oneline --graph]]** — history. **[[git diff]]** (kya badla, abhi tak staged nahi) aur **[[git diff --staged]]** (jo commit hone wala hai).`,
    `**Remote (online copy) ke saath:** [[git remote add origin URL]] (\"origin\" = online repo ka naam), [[git push -u origin main]] (apne commits **upar bhejo**; [[-u]] ek baar — yaad rakhne ke liye), [[git pull]] (online se naya **lao aur jodo**), [[git fetch]] (sirf **laao, jodo mat** — pehle dekhne ke liye safe), [[git remote -v]] (kaun se remote). **[[pull]] = [[fetch]] + [[merge]]** (ya [[fetch]] + [[rebase]] agar [[git pull --rebase]]).`,
    `**Merge aur rebase (do tareeke jodne ke):** **[[git merge branch]]** — dusri branch ka kaam **apni me jod dena** (kabhi ek nayi \"merge commit\" banta hai). **[[git rebase main]]** — apne commits ko **uthakar main ke upar nayi tarah rakh dena** (history seedhi line me dikhti hai). Dono ka maksad ek hi, **history ka rup alag**. **Sunehri niyam: jo commits doosron ke paas pahunch chuke ([[push]] ho chuke, shared), unhe rebase mat karo.** Detail agle topic (branching) me.`,
    `**Galti sudharna (bina ghabraye):** **[[git restore file]]** — file ke **abhi ke badlav hatao** (pichle commit jaisi). **[[git restore --staged file]]** — staging se wapas nikalo. **[[git commit --amend]]** — **pichhla commit** theek karo (message/file) — **sirf tab jab push nahi hua**. **[[git revert abc123]]** — us commit ka **ulta commit** banata hai (history surakshit, shared branch me **yahi** karo). **[[git reset]]** — [[--soft]] (commit hataya, badlav staged), [[--mixed]] (default: staged bhi hataya), [[--hard]] (**badlav hamesha ke liye ud jaate hain**). **[[git stash]]** — adhoora kaam **thodi der ke liye tijori me**, [[git stash pop]] se wapas.`,
    `**[[.gitignore]], suraksha, aadatein:** [[.gitignore]] me jo **git me nahi jaana**: [[node_modules/]], [[dist/]], [[.env]], [[.DS_Store]]. **Secrets (password, API key, [[.env]]) kabhi commit mat karo** — ek baar push ho gaya to history me **hamesha** reh jaata hai (hatane ke baad bhi); key turant **badal do**. **[[git push --force]]** khatarnak — dusron ka kaam mita sakta hai; zaroorat ho to [[--force-with-lease]] (kam khatarnak). **Bachav ka jugaad:** [[git reflog]] — jo bhi tumne kiya uska record; \"galti se delete kiya commit\" yahan se **wapas** mil sakta hai.`],
  code:{demo:false, src:`# ---- ek baar ----
git config --global user.name  "Asha Verma"
git config --global user.email "asha@example.com"

# ---- naya project ----
mkdir meri-app && cd meri-app
git init                          # .git folder bana
echo "node_modules/" > .gitignore
echo "# Meri App" > README.md

git status                        # README.md "untracked" dikhega
git add .                         # staging me
git commit -m "docs: README joda" # photo pakki

# ---- online bhejna ----
git branch -M main                # branch ka naam main
git remote add origin https://github.com/asha/meri-app.git
git push -u origin main           # pehli baar -u

# ---- roz ----
git pull                          # pehle naya lao
# ...code badlo...
git diff                          # kya badla
git add -p                        # tukde chun-kar add
git commit -m "feat: login form"
git push

# ---- galti? ----
git restore app.js                # abhi ke badlav hatao
git restore --staged app.js       # staging se wapas
git revert HEAD                   # pichhle commit ka ulta (surakshit)
git reflog                        # sab ka record, kuch bhi wapas mil sakta hai`, note:`Teen jagah: working → staging ([[add]]) → commit. Online ke liye [[push]]/[[pull]]. Secrets commit mat karo; shared history par rebase/force mat karo.`},
  mistakes:[
    `[[.env]], password ya API key ko commit/push kar dena aur sochna ki \"baad me delete kar dunga.\" Git ki history me wo **hamesha** rehta hai. [[.env]] ko pehle hi [[.gitignore]] me daalo; leak ho jaye to key **turant badlo/revoke** karo.`,
    `Bina padhe [[git add .]] → [[git commit -m \"changes\"]] → [[git push --force]]. Pehle [[git status]]/[[git diff --staged]] dekho, **kaam wale** message likho, aur shared branch par [[--force]] mat chalao. [[--hard]] reset se badlav ud jaate hain — pehle soch lo.`],
  quiz:[
    {q:`Git ki teen jagahein (working directory, staging, repository) aur [[git add]] / [[git commit]] ka kaam samjhao.`, a:`Working = jahan file badalte ho; staging = \"is photo me kya jayega\" ki mez ([[git add]] yahan daalta hai); repository = pakki history ([[git commit]] staged badlav ko snapshot banata hai).`},
    {q:`[[git fetch]], [[git pull]] aur [[git push]] me kya farak hai?`, a:`[[fetch]]: online ka naya **sirf laata hai**, jodta nahi. [[pull]] = [[fetch]] + [[merge]] (laata aur jodta). [[push]]: tumhare commits **online bhejta** hai.`}],
  recap:`Git = code ki time machine. Teen jagah: working → staging (add) → repository (commit). init/clone se shuru, push/pull/fetch online ke liye, merge/rebase jodne ke liye. Galti: restore, amend, revert, reset, stash, reflog. Secrets commit mat karo; shared history par rebase/force mat karo.`,
  can:[`Naya repo bana kar [[add]], [[commit]], [[push]] ka poora chakkar kar sakte ho`, `[[pull]] vs [[fetch]] aur [[merge]] vs [[rebase]] ka farak bata sakte ho`, `Galti sudharne ke surakshit tareeke ([[restore]], [[revert]], [[reflog]]) jaante ho`] },

{ i:8, slug:'git-branching', icon:'branch', title:'Git branching — branch, checkout -b, switch, merge, rebase, cherry-pick',
  hook:`Sochiye ek **Hindi ki kitaab** hai jo chhap chuki hai aur sabke paas hai. Ab tum use **behtar banana** chahte ho — par agar tum seedhe chhapi hui kitaab me pencil se badlav karoge aur galti hui to sab kharab! Isliye tum **ek photocopy** nikalte ho, us par **apne naye adhyay** likhte ho, aur jab **teacher dekhkar haan kar de** to wo adhyay asli kitaab me jod dete ho. **Branch** wahi **photocopy** hai. **[[main]]** asli, safe kitaab hai; har naya kaam **apni branch** me hota hai — kuch bigad bhi gaya to **main safe**. Ek dost login bana raha hai, doosra payment — **dono saath-saath, ek-doosre ko tode bina**, aur baad me **jod** dete hain. Isi se badi teams ek hi project par kaam karti hain.`,
  points:[
    `**Branch kya hai (andar ki baat):** branch **ek commit ki taraf ishara karne wali chhoti, hilti hui parchi** (pointer) hai — **code ki nakal nahi**. Isliye Git me branch banana **turant aur sasta** hai. **[[main]]** (purane me [[master]]) default branch. **HEAD** = \"abhi tum kis branch par ho\" ka ishara. Branch badalne par working folder ki files us branch ke hisaab se **badal jaati hain**.`,
    `**Banana aur badalna:** [[git branch]] (list; [[*]] abhi wali), [[git branch feature/login]] (sirf banao), **[[git switch feature/login]]** (us par jao), **[[git switch -c feature/login]]** (banao **aur** jao — sabse aam). Purana tareeka: [[git checkout feature/login]] aur [[git checkout -b feature/login]] — kaam wahi, par [[checkout]] **bahut cheezein ek saath** karta tha (branch badalna + file wapas), isliye Git 2.23 se **[[switch]]** (branch ke liye) aur **[[restore]]** (file ke liye) aaye. Dono chalte hain. **Naam ke niyam:** [[feature/login-form]], [[fix/navbar-overlap]], [[docs/readme]] — chhote, saaf, dash se.`,
    `**Merge:** [[git switch main]] → [[git merge feature/login]]. Do rup: (1) **Fast-forward** — main me koi naya kaam hua hi nahi, to bas **pointer aage khisak** jata hai (koi merge commit nahi). (2) **3-way merge** — dono taraf naya kaam hua, to Git ek **merge commit** banata hai (do parents). [[--no-ff]] se fast-forward hone par bhi merge commit bana sakte ho (history me \"yahan feature joda\" dikhe). **Merge ke baad branch hatao:** [[git branch -d feature/login]] ([[-D]] = zabardasti, bina merge).`,
    `**Conflict (jab Git khud nahi jod paaya):** dono ne **ek hi line** alag tarah badli. Git file me nishaan daal deta hai: [[<<<<<<< HEAD]] (tumhara), [[=======]] (beech), [[>>>>>>> feature]] (dusra). Tumhe: (1) file kholo, **sahi hissa rakho** (ya dono jodkar), **nishaan hata do**, (2) [[git add file]], (3) [[git commit]] (ya rebase me [[git rebase --continue]]). **Ghabrao mat — ye normal hai.** Beech me phans gaye to [[git merge --abort]] (ya [[git rebase --abort]]) se wapas shuruaat par. VS Code me \"Accept Current / Incoming / Both\" ke button milte hain.`,
    `**Rebase (history ko seedha karna):** feature branch par: [[git switch feature/login]] → [[git rebase main]] — tumhare commits **main ke naye head ke upar dobara chalaye** jaate hain (nayi commit-IDs ban jaati hain), history **ek seedhi line**. **Sunehri niyam: jo branch doosre bhi use kar rahe hain ya jo push ho chuki, uspar rebase mat karo** (commit-IDs badal jaate hain, dusron ki history bigad jaati hai). Apni **local, ya akeli** feature branch par theek hai. **Interactive rebase:** [[git rebase -i HEAD~3]] — pichhle 3 commits ko **squash** (ek karo), **fixup**, **reword** (message badlo), **drop** — PR se pehle commits saaf karne ke liye.`,
    `**Merge vs Rebase vs Squash-merge:** **Merge** — sabse surakshit, pooree history rehti (kabhi uljhi). **Rebase** — history saaf seedhi, par commit-IDs badalte. **Squash merge** (GitHub me PR ka option) — feature ke **saare commits ko ek commit** bana kar main me daalta; main ki history chhoti. Team jo tay kare wahi chalao. Ek aam team niyam: **feature branch par rebase/pull --rebase, main me merge ya squash**.`,
    `**Cherry-pick:** [[git cherry-pick abc123]] — **sirf ek khaas commit** doosri branch se uthakar apni branch par laga do (poori branch nahi). Kaam ka: \"galti se galat branch par commit hua\", ya \"ek fix ko release branch me bhi chahiye\". Naya commit-ID banta hai. Zyada mat karo — duplicate commits ban jaate hain.`,
    `**Feature-branch workflow aur extras:** **[[main]] se naya lo → branch banao → chhote commits → push → PR → review → merge → branch delete.** Roz shuru me [[git pull]] (ya [[git fetch]] + [[git rebase origin/main]]). **Branch push:** [[git push -u origin feature/login]]. **[[git stash]]** — beech me dusri branch par jaana ho to adhoora kaam rakho. **Detached HEAD** (kisi purane commit par seedha chale gaye) — dar nahi: [[git switch -c naya-naam]] karo to kaam surakshit. **[[git reflog]]** se kho gaye commits wapas. Badi teams me **trunk-based** (chhoti branches, jaldi merge) bhi chalta hai.`],
  code:{demo:false, src:`# ---- naya feature, alag branch me ----
git switch main
git pull                              # pehle main taza karo
git switch -c feature/login-form      # banao + jao

# ...kaam...
git add .
git commit -m "feat: login form joda"
git push -u origin feature/login-form # online bhejo (PR ke liye)

# ---- feature par main ka naya kaam lana (rebase, sirf apni branch par) ----
git fetch origin
git rebase origin/main                # conflict aaye to theek karo
# (conflict me)  git add file  ->  git rebase --continue

# ---- commits saaf karna (PR se pehle) ----
git rebase -i HEAD~3                  # squash/fixup/reword

# ---- main me jodna ----
git switch main
git merge --no-ff feature/login-form # ya GitHub par PR merge
git branch -d feature/login-form      # branch hatao
git push origin --delete feature/login-form   # online wali bhi

# ---- sirf ek commit doosri branch se ----
git switch release/1.2
git cherry-pick 3f9a1c2

# ---- conflict ke nishaan (file ke andar) ----
# <<<<<<< HEAD
# const title = "Login";
# =======
# const title = "Sign in";
# >>>>>>> feature/login-form
# -> ek rakho, nishaan hata do, git add, commit`, note:`Branch ek halka pointer hai. Naya kaam hamesha branch me; merge ya squash se main me; shared branch par rebase nahi.`},
  mistakes:[
    `Seedhe [[main]] par kaam karna aur kachcha code push kar dena. Har kaam ke liye **alag branch** banao, chhote commits karo aur PR se [[main]] me aao. Aur **bahut lambi chalne wali branch** mat rakho — conflict bhaari hote jaate hain; [[main]] se bar-bar jodte raho.`,
    `Shared/push ki hui branch par [[git rebase]] (ya [[push --force]]) chalana, aur conflict ke nishaan ([[<<<<<<<]], [[=======]], [[>>>>>>>]]) file me chhod kar commit kar dena. Rebase sirf apni local branch par; conflict me **nishaan hatao**, code chalakar dekho, phir [[add]]/[[commit]].`],
  quiz:[
    {q:`Branch kya hai aur banana sasta kyun hai? [[switch -c]] kya karta hai?`, a:`Branch ek commit ki taraf ishara karne wala **halka pointer** hai (code ki nakal nahi), isliye turant banta hai. [[git switch -c naam]] nayi branch **banata bhi hai aur us par jata bhi**.`},
    {q:`Merge aur rebase me kya farak hai? Rebase ka sunehri niyam kya hai? Cherry-pick kab?`, a:`Merge dono history jodta (merge commit kabhi); rebase commits ko naye base ke upar dobara rakhta (seedhi history, nayi IDs). Niyam: **shared/push ki hui branch par rebase nahi**. Cherry-pick: sirf ek khaas commit doosri branch par lagana ho.`}],
  recap:`Branch = halka pointer; switch -c se banao-jao. Merge (fast-forward ya 3-way), conflict me nishaan hatao; rebase history seedhi karta (shared par nahi); squash merge ek commit; cherry-pick ek commit. Feature-branch workflow: branch → commit → push → PR → merge → delete.`,
  can:[`Feature branch bana kar kaam, push aur merge kar sakte ho`, `Merge conflict ko dar bina suljha sakte ho ([[abort]] bhi jaante ho)`, `Merge, rebase, squash aur cherry-pick me sahi chunav kar sakte ho`] },

{ i:9, slug:'github', icon:'users', title:'GitHub — PRs, code reviews, Issues, GitHub Actions basics, GitHub Pages',
  hook:`Git tumhare **apne computer par** chalne wali diary hai. Par agar **laptop kharab ho gaya** to? Aur **dost ko kaise dikhao**? **GitHub** ek **online almari/locker** hai jahan tum apne Git projects **rakhte** ho. Par ye sirf locker nahi — ye ek **mohalla** hai: yahan log tumhara code **dekhte**, **sujhav dete**, **galtiyan batate**, aur tumhare saath **milkar** kaam karte hain. Jaise **society ka notice board + complaint register + sabha**: kaam ka hisaab (Issues), badlav ki arzi (Pull Request), jaanch-padtaal (Code Review) aur apne aap hone wale kaam (Actions). **Recruiters aksar GitHub profile dekhte hain** — wo tumhari **online resume** hai.`,
  points:[
    `**Git vs GitHub:** Git = **tool** (version control, local). GitHub = **website/service** jahan Git repositories **host** hote hain, saath me collaboration ke tools. Alternatives: **GitLab**, **Bitbucket** (Git wahi, website alag). **Account banao**, profile me achha photo aur [[README]] rakho, aur apne projects **pin** karo. **Repository (repo)** = ek project ka ghar (code + history + issues + PRs).`,
    `**Repo ka dhaancha:** achhe repo me hota hai: [[README.md]] (project kya hai, kaise chalaye, screenshot — **pehla impression**), [[LICENSE]] (doosre tumhare code ka kya kar sakte hain), [[.gitignore]], aur zaroorat par [[CONTRIBUTING.md]]. **Authentication:** GitHub par password se [[git push]] ab nahi chalta — **SSH key** ya **Personal Access Token** (ya [[gh auth login]] / credential manager). Token ko **password ki tarah chhupakar** rakho (kabhi code me nahi). Public repo koi bhi dekh sakta hai; private sirf tum jisko do.`,
    `**Pull Request (PR) — sabse bada kaam:** feature branch push karne ke baad GitHub par **\"Open Pull Request\"** — arzi: \"mere ye badlav [[main]] me jod do.\" PR me: **title + description** (kya, kyun, kaise test kiya, screenshot), **Files changed** (line-by-line diff), **commits**, **checks** (Actions ke test/lint — hare/laal). **Draft PR** = \"abhi kaam chal raha hai\". **Chhoti PR** (kam files) jaldi review hoti hain. Description me [[Fixes #12]] likho to PR merge par **issue 12 apne aap band** ho jata hai.`,
    `**Code review:** doosre developer tumhari PR **padhkar** line par comment dete hain, **\"suggestion\"** (ek-click me apply hone wala badlav) bhi dete hain, aur end me: **Approve**, **Request changes**, ya **Comment**. **Reviewer ke liye:** pehle samjho kya kar raha hai, **bug, naam, test, suraksha, accessibility** dekho, **vyakti par nahi code par** bolo, tareef bhi karo. **Author ke liye:** feedback ko **seekhne ka mauka** samjho; badlav push karo (PR apne aap update hoti hai), bahas ho to shaant raho. **Merge ke tareeke:** Merge commit / **Squash and merge** / Rebase and merge. Merge ke baad branch delete karo.`,
    `**Issues aur Projects:** **Issue** = \"yeh bug hai / yeh feature chahiye\" ka sarvajanik parcha — **title, description, labels** ([[bug]], [[good first issue]], [[enhancement]]), **assignee** (kaun karega), **milestone** (kaunse release me). Bug likhte waqt: **kya kiya, kya hona chahiye tha, kya hua, browser/version, screenshot**. **Projects** = kanban board (To do / Doing / Done). **Discussions** = sawaal-jawab. Open-source me contribute karna: **Fork** (apni copy) → clone → branch → commit → push → **PR upstream ko** → review. \"good first issue\" label se shuru karo.`,
    `**GitHub Actions (apne aap chalne wale kaam, basics):** [[.github/workflows/ci.yml]] jaisi **YAML** file me likhte ho. **[[on:]]** (kab chale: [[push]], [[pull_request]], [[schedule]]), **[[jobs:]]** (kaam ke dabbe), har job me **[[runs-on: ubuntu-latest]]** (kis machine par), **[[steps:]]** — [[uses:]] (taiyar action, jaise [[actions/checkout]], [[actions/setup-node]]) ya [[run:]] (apna command). Aam **CI (Continuous Integration)**: har PR par [[npm ci]] → [[npm run lint]] → [[npm test]] → [[npm run build]]. Fail hua to PR par **laal nishaan**. **Secrets:** repo Settings → Secrets me daalo, workflow me [[secrets.NAAM]] se padho — **logs me chhapne se bacho**. Third-party action ko **version/commit se pin** karo (suraksha).`,
    `**GitHub Pages (free static hosting):** repo Settings → Pages → source chuno (branch ya **GitHub Actions se deploy**). URL: [[https://username.github.io/repo-name/]]. Sirf **static** files (HTML/CSS/JS) — backend nahi. **Vite app ke saath dhyan:** project site sub-folder ([[/repo-name/]]) par hoti hai, isliye [[vite.config.js]] me **[[base: \"/repo-name/\"]]** do (warna CSS/JS 404). Single-page app me page-refresh par 404 — [[404.html]] ka jugaad ya hash-routing. Custom domain bhi jod sakte ho. (Production me aksar Netlify/Vercel bhi chalte hain.)`,
    `**Suraksha aur achhi aadatein:** **Branch protection** ([[main]] par seedha push band, PR + review + passing checks zaroori). **Dependabot** (purane/unsafe packages ki PR apne aap). **Secret scanning** (galti se leak hui key pakadna). **2FA** (do-step login) zaroor lagao. **[[gh]] CLI** — terminal se PR/issue ([[gh pr create]]). README me **badges**. Aur: **public repo me kabhi password/keys nahi.** Roz **chhote commits + chhoti PR** — ye aadat tumhe team-ready banati hai.`],
  code:{demo:false, src:`# .github/workflows/ci.yml  — har push / PR par apne aap chalega
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4          # code utaro
      - uses: actions/setup-node@v4        # Node lagao
        with:
          node-version: 22
          cache: npm
      - run: npm ci                        # lock se exact install
      - run: npm run lint                  # ESLint
      - run: npm run build                 # Vite build

# ---- terminal: PR tak ka safar ----
# git switch -c fix/navbar-overlap
# git add . && git commit -m "fix: navbar overlap theek kiya"
# git push -u origin fix/navbar-overlap
# gh pr create --fill                      # ya GitHub par "Compare & pull request"
# (description me: Fixes #12)

# ---- Vite + GitHub Pages (project site) ----
# vite.config.js  ->  export default defineConfig({ base: '/meri-app/' })`, note:`Actions = YAML me on / jobs / steps. PR par checks hare ho tabhi merge. Pages par Vite ka [[base]] mat bhoolo.`},
  mistakes:[
    `Bahut badi PR bhejna (sab kuch ek saath), description khaali rakhna, aur review ke feedback par bahas karna. Chhoti, ek-maksad wali PR; description me **kya-kyun-kaise test kiya**; feedback ko seekhne ka mauka maano.`,
    `Secrets (token, API key) ko repo ya public workflow me likh dena, aur [[main]] par bina protection ke seedha push karna. Secrets **Settings → Secrets** me, [[.env]] [[.gitignore]] me, aur [[main]] par **branch protection + required checks** lagao. Leak ho jaye to key turant **badlo**.`],
  quiz:[
    {q:`Git aur GitHub me kya farak hai? Pull Request ka poora safar batao.`, a:`Git = local version control tool; GitHub = Git repos ki hosting + collaboration (PR, Issues, Actions). Safar: branch banao → commit → push → **PR kholo** → checks + **code review** → badlav → **merge** → branch delete.`},
    {q:`GitHub Actions workflow ke mukhya hisse kya hain? Pages par Vite ke saath kaunsi cheez zaroori?`, a:`[[on]] (trigger), [[jobs]], [[runs-on]], [[steps]] ([[uses]] taiyar action / [[run]] command); CI me [[npm ci]], lint, build. Pages par project site ke liye Vite me **[[base: \"/repo-name/\"]]** (warna assets 404).`}],
  recap:`GitHub = Git repos ka online ghar + collaboration. PR (arzi) + code review + Issues (kaam ka hisaab), Actions (YAML me CI: checkout, npm ci, lint, build), Pages (free static hosting, Vite me base). Secrets repo me nahi, branch protection + 2FA lagao.`,
  can:[`Repo banakar [[push]] kar sakte ho aur achhi PR (title, description, [[Fixes #n]]) khol sakte ho`, `Code review dena-lena aur Issues ka sahi use kar sakte ho`, `Ek simple CI workflow likh sakte ho aur GitHub Pages par site deploy kar sakte ho`] },

{ i:10, slug:'conventional-commits', icon:'list', title:'Conventional commits — feat, fix, docs, refactor, chore, test, BREAKING CHANGE',
  hook:`Tumhari **ration ki dukaan** ki bahi me agar har entry \"kuch saman diya\" likhi ho to mahine ke ant me kuch samajh nahi aayega. Par agar likha ho **\"aata 5 kg — udhaar\", \"tel 1 L — nagad\", \"purana bill — theek kiya\"** — to **ek nazar me** pata chal jata hai. Commit messages bhi bahi ki entries hain. \"fix\", \"changes\", \"final\", \"asdf\" jaise message **kisi kaam ke nahi**. **Conventional Commits** ek **chhota, sab ke maane hue niyam** hai ki commit message **kis dhang se likhna hai**: pehle **type** (feat, fix, docs...), phir ek line me **kya kiya**. Faayda sirf padhne me nahi — **tools** in messages ko padhkar **apne aap changelog banate aur version number badhate** hain (SemVer wale topic se seedha jod!).`,
  points:[
    `**Dhancha:** [[type(scope): description]], phir khaali line, **body** (kyun/kaise — zaroorat par), khaali line, **footer** (issue links, BREAKING CHANGE). Udaharan: [[feat(auth): google login joda]]. **[[scope]]** ( bracket me ) optional — kaunsa hissa ([[auth]], [[navbar]], [[api]]). Description: **chhoti (lagbhag 50-72 akshar), chhote akshar se shuru, aakhir me full stop nahi, \"command\" ke andaaz me** — \"joda\" / \"add\" / \"fix\", \"jod diya tha\" nahi.`,
    `**Mukhya types:** **[[feat]]** — **nayi suvidha** (user ko dikhne wali). **[[fix]]** — **bug theek kiya**. **[[docs]]** — sirf documentation. **[[style]]** — formatting (spaces, semicolon) — **logic nahi badla**. **[[refactor]]** — code ko behtar banaya, **na feature na bug-fix**. **[[perf]]** — tezi badhayi. **[[test]]** — test jode/badle. **[[build]]** — build system / dependencies. **[[ci]]** — CI config (GitHub Actions). **[[chore]]** — chhote rakh-rakhav ke kaam (jo upar me nahi). **[[revert]]** — kisi commit ko ulta kiya.`,
    `**BREAKING CHANGE (bada badlav):** jo badlav **purane code ko tod de**. Do tareeke: (1) type ke baad **[[!]]**: [[feat(api)!: login ka response badla]], ya (2) **footer** me: @@BREAKING CHANGE: token ab access_token naam se aata hai@@ (footer ka text ek line me likhna theek rehta hai). Ye SemVer ke **MAJOR** se judta hai.`,
    `**SemVer se rishta (bahut zaroori):** **[[fix]] → PATCH** ([[1.2.3]] → [[1.2.4]]), **[[feat]] → MINOR** ([[1.2.3]] → [[1.3.0]]), **BREAKING CHANGE → MAJOR** ([[1.2.3]] → [[2.0.0]]). Baaki types ([[docs]], [[chore]], [[test]]...) aam taur par **naya version nahi** banate. Tools: **[[semantic-release]]**, **[[release-please]]** (GitHub Action) — commits padhkar **version badhate, tag lagate aur [[CHANGELOG.md]] likhte hain**. Isse **release ka kaam automatic**.`,
    `**Achha vs bura message:** **Bura:** [[fixed stuff]], [[changes]], [[final final]], [[wip]]. **Achha:** [[fix(cart): total me GST do baar jud raha tha]], [[feat(search): course ke naam se search joda]], [[docs: README me setup ke steps joda]], [[refactor(auth): login logic ko hook me nikala]], [[chore(deps): vite 8.3 par update]]. Body me **\"kyun\"** likho (code to \"kya\" bata hi deta hai). Footer: [[Fixes #45]], [[Refs #12]], [[Co-authored-by: Naam <email>]].`,
    `**Ek commit = ek maksad (atomic commits):** ek commit me **ek hi tarah ka kaam** — bug fix aur formatting aur naya feature **mat mila do**. Agar message me \"aur\" likhna pade to **do commits** karo. Faayda: [[git revert]] aasaan, [[git bisect]] (bug kis commit se aaya) aasaan, review aasaan. [[git add -p]] se tukde chun-kar alag commits banao.`,
    `**Niyam lagwana (tools):** **[[commitlint]]** — message ka format **jaanchta** hai (galat ho to commit rok deta). **[[husky]]** — Git hooks (jaise [[commit-msg]]) lagane ka tool jo commitlint ko commit par chalata hai. **[[commitizen]]** ([[cz]]) — sawal puchkar sahi message banata hai (shuruaat ke liye madadgaar). **PR title** par bhi yahi niyam laga sakte ho (squash merge me wahi commit message ban jata hai).`,
    `**Kab/kyun, aur sach:** team me **sab ek hi dhang** se likhein to history **padhne layak** aur release **automatic** banti hai. Akele chhote project me bhi aadat achhi hai (interview me [[git log]] dikhe to impression!). **Par** ye niyam **zabardasti ka bojh** na bane — pehle simple rakho ([[feat]], [[fix]], [[docs]], [[chore]]), scope zaroorat par. Types ki list team ke hisaab se thodi badal sakti hai — **team ka doc dekho**; official spec: conventionalcommits.org (verify).`],
  code:{demo:false, src:`# ---------- achhe commit messages ----------
git commit -m "feat(auth): google login joda"
git commit -m "fix(cart): total me GST do baar jud raha tha"
git commit -m "docs: README me setup ke steps joda"
git commit -m "refactor(auth): login logic ko useLogin hook me nikala"
git commit -m "perf(home): hero image lazy-load kiya"
git commit -m "test(cart): coupon ke 3 case jode"
git commit -m "chore(deps): vite update kiya"

# ---------- breaking change ----------
git commit -m "feat(api)!: login ka response badla"

# body + footer ke saath (editor me likho: git commit)
# fix(auth): refresh token expire hone par logout
#
# Pehle expired token par blank page aata tha. Ab user ko
# login page par bheja jata hai.
#
# Fixes #45
# BREAKING CHANGE: /login ab token ki jagah access_token deta hai

# ---------- tools se ----------
# npm i -D @commitlint/cli @commitlint/config-conventional husky
# -> galat message par commit ruk jayega

# ---------- message se version ----------
# fix  -> 1.2.3 -> 1.2.4   (PATCH)
# feat -> 1.2.3 -> 1.3.0   (MINOR)
# BREAKING CHANGE / ! -> 1.2.3 -> 2.0.0   (MAJOR)`, note:`[[type(scope): description]] — [[fix]] = PATCH, [[feat]] = MINOR, BREAKING = MAJOR. Ek commit me ek hi maksad.`},
  mistakes:[
    `\"fix\", \"changes\", \"update\", \"final\" jaise message likhna, ya ek commit me bug-fix + naya feature + formatting sab mila dena. Type + saaf description likho aur **ek commit ek maksad** rakho ([[git add -p]] se tukde alag karo).`,
    `Breaking badlav ko [[feat]]/[[fix]] bana kar bina [[!]] ya BREAKING CHANGE ke likh dena, ya type galat chunna ([[feat]] ki jagah [[chore]]). Isse changelog/version galat ban jaate hain. Jo purane code ko tode uspar **[[!]]** ya **footer** zaroor.`],
  quiz:[
    {q:`Conventional commit ka dhancha likho aur [[feat]], [[fix]], [[refactor]], [[chore]] ka matlab batao.`, a:`[[type(scope): description]] (+ body, footer). [[feat]] nayi suvidha, [[fix]] bug theek, [[refactor]] na feature na bug (code behtar), [[chore]] chhote rakh-rakhav ke kaam.`},
    {q:`Commit type SemVer se kaise judte hain? BREAKING CHANGE kaise likhte hain?`, a:`[[fix]] → PATCH, [[feat]] → MINOR, BREAKING CHANGE → MAJOR. Likhna: type ke baad [[!]] ([[feat!: ...]]) ya footer me [[BREAKING CHANGE: ...]]. Tools (semantic-release / release-please) isi se version aur changelog banate hain.`}],
  recap:`Conventional commits: type(scope): description (+body, footer). feat/fix/docs/style/refactor/perf/test/build/ci/chore/revert. BREAKING CHANGE ya ! se MAJOR; fix PATCH, feat MINOR. Ek commit ek maksad; commitlint + husky se niyam; tools changelog aur version khud banate hain.`,
  can:[`Sahi type aur saaf description ke saath commit message likh sakte ho`, `Breaking change aur SemVer ka rishta samjha sakte ho`, `[[commitlint]] + [[husky]] ya release tools ka kaam bata sakte ho`] },
];
