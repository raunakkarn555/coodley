// Stage 7.5 · Chapter c7-5-3 GitHub Collaboration & Automation · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, node 22.23, eslint 9, gh 2.89 maujood par login nahi; sirf local repos aur local bare repos, asli GitHub par kuch post/PR/issue nahi): conventional-commit parse + version bump + changelog ka mera toy script, commit trailers, forking flow (upstream/fork/clone bare repos: fetch, ff-only sync, rebase, push), SSH commit signing (G/N/U, verify-commit, amend se signature gayab), mera pre-receive toy (main par direct aur force push rok), CODEOWNERS ka mera python fnmatch toy, secret scan ka mera grep toy, ci.yml/issue form/dependabot YAML ka yamllint aur PyYAML parse, aur CI jaise steps (npm ci, eslint, node --test) local me (pass, test tod kar rc 1, lint tod kar 2 errors rc 1, lockfile bina npm ci EUSAGE). Mere bug/mixed: PyYAML ne on ko True padha (YAML 1.1 quirk, GitHub ka parser nahi); mera CODEOWNERS aur pre-receive aur secret-scan toy GitHub ke asli behaviour ke barabar nahi; signed commit amend karne par signature gayab (maine -S nahi lagaya); doosri key par U aaya; actionlint, act, gitleaks, trufflehog VM me nahi the; matrix ka node 20 maine nahi chalaya, sirf 22. Nahi chalaya: asli PR (draft, review, merge), branch protection/rulesets, required checks, asli GitHub Actions runner aur secrets, issues/projects/labels, GitHub Releases, semantic-release, Dependabot PRs, secret scanning/push protection, GitHub Verified badge, fork button, Template repository. Ye sab padha hua hai: verify karo GitHub docs par. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'branch', title:'Pull request workflow — draft PRs, reviews, requested changes',
  hook:`Pull Request (PR) = "meri branch main me milane layak hai, dekh lo". **Ye page mostly theory hai: maine asli GitHub par koi PR nahi banaya (gh CLI VM me hai par login nahi aur maine kuch post nahi kiya). Local me sirf wo hissa chalaya jo PR ke peeche hota hai: feature branch push, main par direct push ka rok (mera pre-receive toy), aur CI jaise lint/test steps.**`,
  points:[
    `**Analogy:** PR = jama karne se pehle copy teacher ko dikhana: teacher comment kare, aap sudhaar kar dobara dikhao, phir copy file me lage.`,
    `**Flow:** branch banao, commits, git push -u origin feature, GitHub par PR kholo (base main, compare feature), reviewers, CI, approve, merge. Ye GitHub Flow ka dil hai (pichhle chapter ke theory page se).`,
    `**Local hissa (asli):** git switch -c feat; git push -u origin feat chala (mere local bare repo par). PR khud GitHub ka feature hai, Git ka nahi; maine nahi chalaya.`,
    `**Chhota PR:** 200-400 line se zyada nahi (meri rai, naapa nahi). Chhote PR jaldi review hote hain, conflict kam.`,
    `**PR description:** kya badla, kyun, kaise test kiya, screenshot, linked issue (Fixes #12). Achhi description reviewer ka time bachati hai.`,
    `**Draft PR:** kaam adhoora ho par feedback chahiye to Draft; "Ready for review" par normal. Draft se merge nahi hota (GitHub ka behaviour, maine nahi chalaya: verify karo).`,
    `**Review ke teen natije:** Comment, Approve, Request changes. Request changes ka matlab: ye sudhar do, phir dobara dekhunga.`,
    `**Changes ke baad:** usi branch par naye commits push karo, PR apne aap update hota hai. Review ke dauran rebase/force push se reviewer ka context tootta hai; mera niyam: review shuru hone ke baad naye commits, merge se pehle squash.`,
    `**Merge ke tareeke:** Merge commit, Squash and merge, Rebase and merge. Squash: PR ek commit; history saaf, par chhote commits ka detail gaya. Merge ke baad branch delete.`,
    `**CI pehle:** PR par checks (lint, test) pass hone chahiye. Maine local me wahi steps chalaye (CI page par).`,
    `**Self-review:** PR kholne ke baad pehle khud Files changed padho; debug print, TODO, secret pakad me aate hain.`,
    `**Nahi chalaya:** asli PR, draft, review, merge buttons, auto-merge, gh pr create/merge. Ye sab padha hua hai: verify karo GitHub docs par.`
  ],
  code:{demo:false,src:`git switch -c feature/login
# ... commits ...
git push -u origin feature/login
# GitHub par: Compare & pull request
#   base: main   compare: feature/login
#   Draft ya Ready, Reviewers, Linked issue (Fixes #12)
# review ke baad naye commits usi branch par
git push
# merge ke baad
git switch main && git pull && git branch -d feature/login`,note:NOTE},
  mistakes:[`Bahut bada PR kholna jo koi theek se review nahi kar sake.`,`Review chalte waqt force push karke reviewer ka context bigaadna.`],
  quiz:[{q:'Draft PR kab kholte hain?',a:'Jab kaam adhoora ho par feedback chahiye; ready hone par "Ready for review".'},{q:'Request changes ke baad kya karte hain?',a:'Usi branch par sudhar commit push; PR apne aap update hota hai.'}],
  recap:`PR = branch ko main me milane ki request. Chhota, description ke saath, CI pass, review ke baad merge.`,
  can:[`Branch se PR tak ka flow bata sakta/sakti hoon.`,`Draft aur ready PR ka fark jaanta/jaanti hoon.`] },
{ i:1, icon:'quote', title:'Writing good commit messages and Conventional Commits',
  hook:`Achha message baad me history padhne walon ka waqt bachata hai. **Mere test (mera toy script, GitHub ka nahi): v1.0.0 ke baad 6 commits me se regex ne 5 conventional pakde ("wip stuff" skipped); "feat(api)!:" ke kaaran bump major, agla v2.0.0; git commit --trailer se Co-authored-by aur Fixes: #12 jode aur %(trailers) se Fixes ki value nikali.**`,
  points:[
    `**Analogy:** commit message = dabbe par label. "stuff" likha to saal baad kholna padega.`,
    `**Structure:** pehli line (subject) chhoti, 50-72 akshar ke aas-paas; khaali line; phir body: kya aur kyun (kaise nahi, wo diff batata hai). Meri rai; mere test me sabse lamba subject 28 akshar tha.`,
    `**Imperative mood:** "Add login", "Fix crash"; Git khud "Merge ...", "Revert ..." aise likhta hai.`,
    `**Conventional Commits:** type(scope)!: description. Types: feat, fix, docs, chore, refactor, test. "!" ya footer BREAKING CHANGE: toot-ne wala badlav.`,
    `**Mera toy parse (asli):** regex ^(feat|fix|docs|chore|refactor|test)(scope)?(!)?: ne feat, fix 2, feat 2, docs 1 ginaye aur "wip stuff" skip kiya. Ye mera likha script hai, koi standard tool nahi.`,
    `**SemVer se jod (asli, toy):** koi ! ho to major; feat to minor; fix to patch. Mere test: v1.0.0, feat(api)! dikha to next v2.0.0. Standard nahi, mera hisab; semantic-release jaise tool yahi idea use karte hain (maine nahi chalaya: verify karo).`,
    `**Trailers (asli):** git commit -m "feat: x" -m "body" --trailer "Co-authored-by: Dost <dost@example.com>" --trailer "Fixes: #12". git log --format='%(trailers:key=Fixes,valueonly)' ne "#12" nikala.`,
    `**Co-authored-by:** GitHub par dono ka credit dikhta hai (GitHub ka behaviour, maine nahi chalaya: verify karo).`,
    `**Issue link:** Fixes #12 PR merge par issue band karta hai (GitHub feature, maine nahi chalaya).`,
    `**commit-msg hook se:** pichhle chapter me bataya hook se format zabardasti (maine chalaya, bypass ho sakta hai); asli rok CI me.`,
    `**Ek commit = ek kaam:** unrelated badlav alag commit; git add -p se baant sakte ho.`,
    `**Burey udaharan:** "fix", "changes", "wip", "asdf". Aise commits squash me hata do.`
  ],
  code:{demo:false,src:`# achha
git commit -m "fix(cart): empty cart par crash theek" \\
  -m "items undefined tha jab cart khaali; guard lagaya." \\
  --trailer "Fixes: #12"

# conventional prefixes
feat: nayi cheez      -> minor
fix:  bug             -> patch
feat!: toot-ne wala   -> major
docs: / chore: / refactor: / test:`,note:NOTE},
  mistakes:[`"fix", "wip", "changes" jaise bekaar message.`,`Ek commit me kai alag kaam mila dena.`],
  quiz:[{q:'Conventional commit me breaking change kaise likhte hain?',a:'type ke baad ! (feat!:) ya footer BREAKING CHANGE:.'},{q:'Body me kya likhein?',a:'Kya aur kyun badla; kaise wo diff dikhata hai.'}],
  recap:`Chhota subject, kyun body me, conventional prefix se tools versioning kar sakte hain.`,
  can:[`Conventional Commit message likh sakta/sakti hoon.`,`Trailer (Fixes, Co-authored-by) laga sakta/sakti hoon.`] },
{ i:2, icon:'users', title:'Code review etiquette — giving and receiving feedback',
  hook:`Review insaan se insaan ki baat hai, code se code ki nahi. **Ye page meri rai aur padhi hui seekh hai: maine koi asli review nahi kiya aur kisi se naapa nahi. Koi "X% bugs review se pakde jaate hain" jaisa number nahi diya.**`,
  points:[
    `**Analogy:** doston ka ek dusre ki copy check karna: maksad dost ko neecha dikhana nahi, copy behtar karna.`,
    `**Code par baat, insaan par nahi:** "Tum galat ho" ki jagah "yaha null aa sakta hai, check laga sakte hain?". Sawal ke roop me suggestion.`,
    `**Kya dekhein:** sahi kaam karta hai? edge cases? test? naming? suraksha (input, secret)? duplicate code? Style ke liye linter chhodo, insaan ko design par lagao.`,
    `**Praise bhi:** achha kaam dikhe to likho. Sirf galtiyan likhne se review darawna lagta hai.`,
    `**Blocking vs nit:** "nit:" chhoti pasand (block nahi), "blocking:" zaroori. Reviewer batae kya merge rokta hai.`,
    `**Context maango:** "Isse kya hota hai?" pooch lo, seedha galat mat maano.`,
    `**Chhota PR, jaldi review:** bada PR "LGTM" jaisa jaldi approve ho jata hai (meri rai); jaldi jawab dene ka niyam rakho.`,
    `**Author ka rawaiya:** comment ko vyaktigat mat lo; har comment par jawab ya sudhar, resolved mark.`,
    `**Asahmati:** teen baar ping-pong ho to call par baat karo; phir faisla likh do.`,
    `**Automated cheezein:** format, lint, test CI par chhod do (CI page); insaan ko logic par.`,
    `**Review security:** secret, permissions, naye dependencies par dhyan; ek reviewer ki zimmedari poori suraksha nahi.`,
    `**Nahi chalaya:** asli review/comment/suggestion buttons; ye sab padha hua: verify karo.`
  ],
  code:{demo:false,src:`# achhe comment ke udaharan
nit: variable ka naam total behtar rahega.
blocking: yaha user null ho to crash hoga; guard lagayen?
question: ye retry kitni baar hota hai?
praise: yaha helper nikalna accha laga.`,note:NOTE},
  mistakes:[`Insaan par comment ("tumhe nahi aata").`,`Har chhoti pasand par PR rok dena.`],
  quiz:[{q:'nit: ka matlab?',a:'Chhoti pasand, merge nahi rokti.'},{q:'Style ki jaanch kisse karein?',a:'Linter/formatter CI me, insaan logic par.'}],
  recap:`Code par baat, sawal se suggestion, blocking aur nit alag, praise bhi.`,
  can:[`Respectful review comment likh sakta/sakti hoon.`,`Blocking aur nit me fark bata sakta/sakti hoon.`] },
{ i:3, icon:'shield', title:'Branch protection, CODEOWNERS, required checks',
  hook:`Main ko galti se bachane ke niyam. **Mere test (mera pre-receive hook, GitHub ka branch protection nahi): local bare repo par main me seedha push "pre-receive hook declined" se reject, feature branch push theek, force push bhi block; CODEOWNERS ka last-match-wins mera python toy (fnmatch) ne dikhaya: payments ke liye 2 owners. GitHub ki asli parser alag ho sakti hai.**`,
  points:[
    `**Analogy:** bank ki tijori: ek chaabi se nahi, do logon ki sahmati aur camera check.`,
    `**Branch protection (GitHub feature):** main par seedha push band, PR zaroori, kitne approvals, required status checks pass, force push/delete band. Maine asli rule nahi lagaya.`,
    `**Mera toy (asli):** bare repo me pre-receive hook: main par push par exit 1. Mera output: "! remote rejected main -> main (pre-receive hook declined)"; feat branch push chala; --force bhi blocked. Ye sirf idea dikhata hai; GitHub PR/review nahi jaanta.`,
    `**Required checks:** CI job ke naam jo pass hone par hi merge button khulta hai. Naam badle to rule toot sakta hai (padha hua: verify karo).`,
    `**Require review:** kam se kam 1 approval; naye push par purani approval hata sakte ho (setting: verify karo).`,
    `**Admin bypass:** admins ko chhoot dena ya nahi, setting hai; bina chhoot ke niyam sab par.`,
    `**CODEOWNERS file:** .github/CODEOWNERS, docs/ ya root me. Format: pattern @owner. Patterns par us file ka review owner se hota hai.`,
    `**Last match wins (mera toy):** *, /docs/, *.js, /src/payments/ rules me README.md -> @team/core, docs/a.md -> @doc-writer, src/ui/b.js -> @frontend, src/payments/pay.js -> @payments-team aur @team/core. Ye mera fnmatch toy hai, GitHub ka parser nahi; "last matching pattern wins" GitHub docs ka niyam hai (verify karo).`,
    `**Require code owner review:** protection me ye option on ho to owner ka approval zaroori.`,
    `**Rulesets:** naya GitHub tareeka (branch protection se zyada flexible): verify karo.`,
    `**Chhoti team:** zyada niyam dhimi speed; do approvals chhoti team ke liye bhaari ho sakte hain (meri rai).`,
    `**Nahi chalaya:** asli protection rule, CODEOWNERS enforcement, required checks, rulesets.`
  ],
  code:{demo:false,src:`# .github/CODEOWNERS
*                 @team/core
/docs/            @doc-writer
*.js              @frontend
/src/payments/    @payments-team @team/core

# GitHub: Settings > Branches > Add rule (main)
#   Require a pull request before merging
#   Require status checks to pass: test
#   Require review from Code Owners`,note:NOTE},
  mistakes:[`Protection lagana par CI ka naam badal dena (rule ruk jata hai).`,`CODEOWNERS likh kar "Require code owner review" on na karna.`],
  quiz:[{q:'CODEOWNERS me jab kai pattern milte hain to?',a:'Aakhri milta hua pattern jeetta hai (GitHub docs).'},{q:'Branch protection seedha push se kya rokti hai?',a:'Bina PR/review/checks ke main me badlav.'}],
  recap:`Branch protection + required checks + CODEOWNERS = main surakshit. Asli rule GitHub par lagta hai.`,
  can:[`CODEOWNERS file likh sakta/sakti hoon.`,`Protection ke rules ginwa sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
