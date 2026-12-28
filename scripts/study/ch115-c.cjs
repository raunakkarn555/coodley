// Stage 7.5 · Chapter c7-5-3 GitHub Collaboration & Automation · topics 8-11
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, node 22.23, eslint 9, gh 2.89 maujood par login nahi; sirf local repos aur local bare repos, asli GitHub par kuch post/PR/issue nahi): conventional-commit parse + version bump + changelog ka mera toy script, commit trailers, forking flow (upstream/fork/clone bare repos: fetch, ff-only sync, rebase, push), SSH commit signing (G/N/U, verify-commit, amend se signature gayab), mera pre-receive toy (main par direct aur force push rok), CODEOWNERS ka mera python fnmatch toy, secret scan ka mera grep toy, ci.yml/issue form/dependabot YAML ka yamllint aur PyYAML parse, aur CI jaise steps (npm ci, eslint, node --test) local me (pass, test tod kar rc 1, lint tod kar 2 errors rc 1, lockfile bina npm ci EUSAGE). Mere bug/mixed: PyYAML ne on ko True padha (YAML 1.1 quirk, GitHub ka parser nahi); mera CODEOWNERS aur pre-receive aur secret-scan toy GitHub ke asli behaviour ke barabar nahi; signed commit amend karne par signature gayab (maine -S nahi lagaya); doosri key par U aaya; actionlint, act, gitleaks, trufflehog VM me nahi the; matrix ka node 20 maine nahi chalaya, sirf 22. Nahi chalaya: asli PR (draft, review, merge), branch protection/rulesets, required checks, asli GitHub Actions runner aur secrets, issues/projects/labels, GitHub Releases, semantic-release, Dependabot PRs, secret scanning/push protection, GitHub Verified badge, fork button, Template repository. Ye sab padha hua hai: verify karo GitHub docs par. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'lock', title:'Security — signed commits, Dependabot, secret scanning',
  hook:`Commit par naam kuch bhi likh sakte hain; signature se pata chalta hai asli kisne kiya. **Mere test (ssh signing, local, nakli key): signed commit ka %G? = G, unsigned N; git verify-commit ne "Good git signature for lab@example.com with ED25519 key"; signed commit ko amend karne par signature gayab (N); allowed-signers me na hone wali doosri key par U. dependabot.yml sirf YAML parse ki. Secret scanning ka mera toy: AKIA regex se nakli key pakdi. GitHub ke asli Verified badge, Dependabot, secret scanning maine nahi chalaye.**`,
  points:[
    `**Analogy:** commit signature = chitthi par aapke dastkhat ki muhar; naam to koi bhi likh sakta hai.`,
    `**Git me author spoof aasaan:** user.name/user.email kuch bhi set ho sakta hai (Git kuch jaanch nahi karta); isliye signature.`,
    `**SSH signing (asli):** ssh-keygen -t ed25519; git config gpg.format ssh; user.signingkey key.pub; gpg.ssh.allowedSignersFile; git commit -S. GPG bhi chalta hai (maine nahi chalaya).`,
    `**Dekho (asli):** git log --format='%h %G? %s': G = good, N = no signature, U = signature hai par trust nahi/unknown. Mera output: signed G, unsigned N, doosri key U.`,
    `**verify-commit (asli):** "Good git signature for lab@example.com with ED25519 key SHA256:...". Object me gpgsig header (count 1).`,
    `**Amend se signature gayi (asli):** signed commit ko -S ke bina amend kiya to naye commit par N; message badla to hash badla aur purani signature us par laagu nahi hoti. Config me commit.gpgsign true karo to bhoolenge nahi.`,
    `**GitHub Verified badge:** apni public signing key GitHub me jodni padti hai; tab commit par Verified. Maine nahi chalaya: verify karo.`,
    `**Dependabot:** dependencies purani ya vulnerable ho to PR banata hai. .github/dependabot.yml: version 2, updates: package-ecosystem npm, directory /, schedule weekly. Maine sirf YAML parse ki (dict mila). Asli PRs nahi aaye.`,
    `**Secret scanning (GitHub):** push par known token patterns pakadta hai; push protection push hi rok sakta hai. Maine nahi chalaya: verify karo.`,
    `**Mera toy (asli, mixed):** grep -rnE 'AKIA[A-Z0-9]{16}' ne nakli key pakdi (c.txt:1). Ye gitleaks jaisa tool nahi, bahut mota; gitleaks/trufflehog VM me nahi the.`,
    `**Secret leak ho to:** pichhle chapter ka interview page: rotate pehle, phir history saaf.`,
    `**Aur:** 2FA, least-privilege tokens, Actions me permissions kam. Padha hua; maine nahi chalaya.`
  ],
  code:{demo:false,src:`ssh-keygen -t ed25519 -f ~/.ssh/sign_key
git config gpg.format ssh
git config user.signingkey ~/.ssh/sign_key.pub
git config gpg.ssh.allowedSignersFile ~/.ssh/allowed
git config commit.gpgsign true
git commit -m "feat: x"
git log --format='%h %G? %s'
git verify-commit HEAD

# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly`,note:NOTE},
  mistakes:[`Sochna ki author naam dikha to wahi insaan hai; Git jaanch nahi karta.`,`Signing key allowed-signers me daale bina "Good" ki ummeed.`],
  quiz:[{q:'%G? me G aur N ka matlab?',a:'G = achhi signature, N = signature nahi.'},{q:'Dependabot kya karta hai?',a:'Purani/vulnerable dependencies par update PR banata hai.'}],
  recap:`Signature se asli author ka pramaan, Dependabot dependencies, scanning secrets. Asli GitHub par setup chahiye.`,
  can:[`SSH se commit sign aur verify kar sakta/sakti hoon.`,`dependabot.yml likh sakta/sakti hoon.`] },
{ i:9, icon:'target', title:'Practice: set up a GitHub Actions workflow that runs lint and tests on every pull request',
  hook:`Practice page; asli judge nahi chalaya aur asli GitHub Actions bhi nahi. **Maine ye khud chalaya: chhota node project (eslint 9 + node --test), ci.yml likhi, aur uske teen steps (npm ci, lint, test) local me chalaye: sab rc 0; test tod kar rc 1; lint tod kar 2 errors rc 1.**`,
  points:[
    `**Goal:** har PR par lint aur test apne aap chalein.`,
    `**Project:** package.json me scripts lint (eslint .) aur test (node --test); eslint.config.js me no-unused-vars, eqeqeq; sum.js aur sum.test.js.`,
    `**Local pehle (asli):** npm ci, npm run lint (rc 0), npm test ("# pass 1", rc 0). Pehle local chalao, tab workflow likho.`,
    `**Workflow:** .github/workflows/ci.yml: on pull_request branches [main]; job test, runs-on ubuntu-latest; steps checkout, setup-node (node 22, cache npm), npm ci, lint, test.`,
    `**permissions:** contents: read.`,
    `**Tod kar dekho (asli):** sum.js me a+b ko a-b: npm test rc 1. bad.js me var unused aur ==: eslint "2 problems", rc 1.`,
    `**Lockfile:** package-lock.json commit; hata kar npm ci "EUSAGE" (asli).`,
    `**Push aur PR:** branch push, PR kholo, Checks tab me job dikhega (ye mere paas nahi chala).`,
    `**Required check:** protection me "test" job ko required karo (pichhle page).`,
    `**Cache:** setup-node cache: npm se install tez (maine naapa nahi: andaza).`,
    `**YAML check:** yamllint ya editor; mere test me yamllint relaxed pass; PyYAML ne on ko True kiya (YAML 1.1 quirk).`,
    `**Judge:** asli judge/Actions nahi chala; GitHub par run hone par hi pakka hoga ki workflow chala.`
  ],
  code:{demo:false,src:`npm ci
npm run lint
npm test
# phir .github/workflows/ci.yml
# on: pull_request: branches: [main]
# steps: checkout, setup-node, npm ci, npm run lint, npm test`,note:NOTE},
  mistakes:[`Workflow likhne se pehle local me steps na chalana.`,`Lockfile commit na karna.`],
  quiz:[{q:'PR par chalane ka trigger?',a:'on: pull_request.'},{q:'Pehle local me kyun chalate hain?',a:'Taaki workflow ki jagah code ki galti pehle pakad aaye.'}],
  recap:`Local me steps chalao, phir ci.yml, tod kar dekho, required check lagao.`,
  can:[`PR par lint+test workflow likh sakta/sakti hoon.`,`Steps ko local me chalakar verify kar sakta/sakti hoon.`] },
{ i:10, icon:'package', title:'Build: a repo template with PR template, issue templates, CODEOWNERS and CI',
  hook:`Build page; asli judge nahi chalaya. **Maine template ke hisse local me banaye: ci.yml (yamllint pass), ISSUE_TEMPLATE/bug.yml (YAML parse ok), dependabot.yml, CODEOWNERS (mera toy matcher), aur CI ke steps local me chalaye. GitHub par "Template repository" setting, asli PR template ka render aur CODEOWNERS enforcement maine nahi dekhe.**`,
  points:[
    `**Goal:** ek repo jisse naye projects ek click me ek jaise shuru ho.`,
    `**Folder:** .github/workflows/ci.yml, .github/ISSUE_TEMPLATE/bug.yml, .github/pull_request_template.md, .github/CODEOWNERS, .github/dependabot.yml, .gitignore, README, LICENSE.`,
    `**ci.yml (asli):** pull_request par npm ci, lint, test; yamllint pass; steps local rc 0.`,
    `**bug.yml (asli):** textarea "Kya hua?" required; python yaml se parse ok.`,
    `**PR template:** pull_request_template.md me: Kya badla, Kyun, Test kaise kiya, Checklist (test, docs), Fixes #. Maine file likhne ka dhancha diya; GitHub par render nahi dekha.`,
    `**CODEOWNERS (asli, toy):** * -> @team/core, /docs/ -> @doc-writer, *.js -> @frontend; mera matcher ne sahi owner diye. Asli enforcement nahi dekha.`,
    `**dependabot.yml (asli):** version 2 npm weekly; sirf parse.`,
    `**Template repo:** GitHub Settings me "Template repository" check; naya repo "Use this template". Maine nahi chalaya: verify karo.`,
    `**README me:** kaise chalaye, test kaise, contribute kaise.`,
    `**Placeholders:** @team/core jaise naam badalna hoga; nakli owners par rules bekaar.`,
    `**Check:** git ls-files .github se saari files; yamllint se YAMLs; local npm steps.`,
    `**Judge:** asli judge nahi chala; naye repo me template se banakar PR kholo tab pakka.`
  ],
  code:{demo:false,src:`.github/
  workflows/ci.yml
  ISSUE_TEMPLATE/bug.yml
  pull_request_template.md
  CODEOWNERS
  dependabot.yml
.gitignore  README.md  LICENSE

# pull_request_template.md
## Kya badla
## Kyun
## Test kaise kiya
- [ ] tests pass  - [ ] docs updated
Fixes #`,note:NOTE},
  mistakes:[`Nakli owner naam (@team/core) badle bina chhod dena.`,`Template me secret ya personal data chhod dena.`],
  quiz:[{q:'Template repo ka faida?',a:'Naye project ek jaise structure, CI aur templates ke saath shuru.'},{q:'PR template kahan rakhte hain?',a:'.github/pull_request_template.md.'}],
  recap:`Workflow, issue/PR templates, CODEOWNERS, Dependabot ek template repo me, naye project jaldi aur ek jaise.`,
  can:[`Repo template ka dhancha bana sakta/sakti hoon.`,`Har file ka kaam bata sakta/sakti hoon.`] },
{ i:11, icon:'help', title:'Interview: Describe your Git workflow in a team of five developers',
  hook:`Seedha jawab: GitHub Flow + chhoti branches + PR + CI + protected main. **Ye mera tareeka hai, kisi asli team par naapa nahi; maine asli GitHub par kuch nahi chalaya. Jo local me chalaya: branch/rebase/ff-only sync, conventional commits toy, hooks, signing, CI ke steps, main par direct push ka mera toy rok.**`,
  points:[
    `**Analogy:** paanch log ek rasoi me: sab ek chulha na chhedein, apni-apni kadhai, ek jagah serve karne se pehle chakhna.`,
    `**Branching:** main hamesha deploy-yogya; har kaam ke liye chhoti branch (feature/..., fix/...), ek-do din se zyada nahi.`,
    `**Commit:** conventional commits, chhote aur ek kaam ka. Maine toy se dikhaya ki isse version/changelog nikal sakte hain.`,
    `**PR:** chhota, description, linked issue; ek-do reviewer, CODEOWNERS se sahi log.`,
    `**CI:** har PR par lint + test; required check; maine local steps chalaye (rc 0, tod kar rc 1).`,
    `**Main protection:** seedha push band; PR + checks zaroori. Mera local toy hook ne direct push rok diya.`,
    `**Merge tareeka:** squash merge (history saaf) ya merge commit; team tay kare. Meri rai.`,
    `**Branch taaza:** feature branch ko main par rebase (apni local), ya main merge; push ho chuki par rebase nahi (pichhle page).`,
    `**Conflict kam:** roz main se milana, chhoti branches; ek hi file par bahut log na bhidein.`,
    `**Release:** tag + changelog; conventional commits se automation. Maine toy chalaya; semantic-release nahi.`,
    `**Suraksha:** secrets kabhi commit nahi, .gitignore, Dependabot, signed commits (maine ssh signing local chalayi).`,
    `**Interview me:** apni team ka asli udaharan bolo aur tradeoff batao (speed vs control). Ye rattu jawab nahi; mera tareeka hai.`
  ],
  code:{demo:false,src:`# roz ka chakra
git switch main && git pull --ff-only
git switch -c feature/cart-badge
# ... chhote commits (feat:, fix:) ...
git fetch && git rebase origin/main
git push -u origin feature/cart-badge
# PR -> review -> CI pass -> squash merge
git switch main && git pull --ff-only
git branch -d feature/cart-badge`,note:NOTE},
  mistakes:[`Hafton lambi branch rakhna.`,`Main me seedha push ya CI ke bina merge.`],
  quiz:[{q:'Paanch log ki team ke liye simple workflow?',a:'GitHub Flow: chhoti branch, PR, CI, review, protected main.'},{q:'Conflict kam karne ke upay?',a:'Chhoti branches, roz main se milana, chhote PR.'}],
  recap:`Chhoti branch, conventional commits, chhota PR, CI, protected main, tag release. Apna udaharan batao.`,
  can:[`Apna team Git workflow saaf bata sakta/sakti hoon.`,`Har niyam ka karan de sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
