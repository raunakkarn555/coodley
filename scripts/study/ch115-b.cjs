// Stage 7.5 · Chapter c7-5-3 GitHub Collaboration & Automation · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04 VM, git 2.43.0, node 22.23, eslint 9, gh 2.89 maujood par login nahi; sirf local repos aur local bare repos, asli GitHub par kuch post/PR/issue nahi): conventional-commit parse + version bump + changelog ka mera toy script, commit trailers, forking flow (upstream/fork/clone bare repos: fetch, ff-only sync, rebase, push), SSH commit signing (G/N/U, verify-commit, amend se signature gayab), mera pre-receive toy (main par direct aur force push rok), CODEOWNERS ka mera python fnmatch toy, secret scan ka mera grep toy, ci.yml/issue form/dependabot YAML ka yamllint aur PyYAML parse, aur CI jaise steps (npm ci, eslint, node --test) local me (pass, test tod kar rc 1, lint tod kar 2 errors rc 1, lockfile bina npm ci EUSAGE). Mere bug/mixed: PyYAML ne on ko True padha (YAML 1.1 quirk, GitHub ka parser nahi); mera CODEOWNERS aur pre-receive aur secret-scan toy GitHub ke asli behaviour ke barabar nahi; signed commit amend karne par signature gayab (maine -S nahi lagaya); doosri key par U aaya; actionlint, act, gitleaks, trufflehog VM me nahi the; matrix ka node 20 maine nahi chalaya, sirf 22. Nahi chalaya: asli PR (draft, review, merge), branch protection/rulesets, required checks, asli GitHub Actions runner aur secrets, issues/projects/labels, GitHub Releases, semantic-release, Dependabot PRs, secret scanning/push protection, GitHub Verified badge, fork button, Template repository. Ye sab padha hua hai: verify karo GitHub docs par. Hash aur time ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'clipboard', title:'Issues, projects, labels, templates',
  hook:`Issue = kaam ya bug ka record. **Maine asli GitHub issue/project/label nahi banaye. Local me sirf templates ki YAML file likhi aur python yaml se parse ki: bug.yml (issue form) ka body type "textarea", dependabot.yml ka dict. Ye sirf syntax check hai, GitHub ka render nahi dekha.**`,
  points:[
    `**Analogy:** issue = dukaan ki complaint register ki entry: kya, kaun dekh raha, kab tak.`,
    `**Issue me kya:** title, description, steps to reproduce, expected vs actual, environment, screenshot.`,
    `**Labels:** bug, enhancement, good first issue, help wanted, documentation. Chhoti, saaf list; zyada labels kisi kaam nahi.`,
    `**Assignee, milestone:** kaun karega aur kis release ke liye.`,
    `**Linking:** commit/PR me Fixes #12 likho to merge par issue band (GitHub feature, maine nahi chalaya: verify karo). Mere commit me --trailer "Fixes: #12" Git me ban gaya (pichhla page).`,
    `**Projects:** GitHub Projects me board/table (To do, In progress, Done) issues aur PR ke saath. Maine nahi chalaya.`,
    `**Issue templates:** .github/ISSUE_TEMPLATE/ me Markdown template ya YAML "issue form" (body: textarea, input, dropdown, checkboxes; validations required).`,
    `**Mera YAML (asli):** name, description, body ek textarea (id what, label "Kya hua?", required: true). python yaml.safe_load ne body[0].type = textarea diya. GitHub par kaise dikhta hai: nahi dekha.`,
    `**config.yml:** ISSUE_TEMPLATE/config.yml me blank issues band ya links (verify karo).`,
    `**PR template:** .github/pull_request_template.md; checklist (test kiya? docs?). Build page me banaya.`,
    `**Triage:** naye issue ko label, duplicate check, priority; ek insaan zimmedar.`,
    `**Discussions:** sawaal/idea ke liye alag; issue sirf kaam ke liye (meri rai).`
  ],
  code:{demo:false,src:`# .github/ISSUE_TEMPLATE/bug.yml
name: Bug
description: Bug report karein
body:
  - type: textarea
    id: what
    attributes:
      label: Kya hua?
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: Version`,note:NOTE},
  mistakes:[`Bina steps ke "kaam nahi kar raha" jaisa issue.`,`Bahut saare labels bana dena.`],
  quiz:[{q:'Issue form template kahan rakhte hain?',a:'.github/ISSUE_TEMPLATE/ me YAML file.'},{q:'Fixes #12 ka asar?',a:'PR merge par issue 12 band hota hai (GitHub feature).'}],
  recap:`Issue me reproduce steps, labels simple, templates se saaf report, projects se board.`,
  can:[`Issue form YAML likh sakta/sakti hoon.`,`Achhe issue ke hisse bata sakta/sakti hoon.`] },
{ i:5, icon:'zap', title:'GitHub Actions — workflows, triggers, jobs, secrets',
  hook:`Actions = repo ke andar CI/CD. **Mere test: ci.yml likha (pull_request + push, node matrix 20/22, checkout, setup-node, npm ci, lint, test); yamllint relaxed pass, PyYAML ne on: ko True padha (YAML 1.1 quirk), kharab indentation par line 6 ka error. Asli Actions runner par nahi chalaya; npm ci, lint, test steps VM ke node 22 par haath se chalaye: lint rc 0, test pass 1.**`,
  points:[
    `**Analogy:** Actions = ghar ka timer + chowkidar: koi event (push/PR) ho to apne aap ek list ke kaam chale.`,
    `**Files:** .github/workflows/*.yml. Har file ek workflow.`,
    `**Hisse:** name, on (trigger), jobs, har job me runs-on aur steps. Step = uses (ready action) ya run (shell command).`,
    `**Triggers:** push, pull_request, schedule (cron), workflow_dispatch (haath se), release. Mera ci.yml: pull_request branches main aur push main.`,
    `**Jobs alag machine par:** parallel; needs: se order. Mera sirf ek job "test" tha.`,
    `**Matrix (padha hua):** strategy.matrix.node: [20, 22] se do runs. Maine sirf node 22 par haath se chalaya; 20 nahi: verify karo.`,
    `**Steps CI jaise (asli):** npm ci (lockfile se exact install), npm run lint (eslint), npm test (node --test). Mera output: lint rc 0, "# pass 1", test rc 0.`,
    `**Fail kaise dikhta (asli):** sum.js me a-b kiya to test rc 1; unused variable aur == dalne par eslint "2 problems (2 errors)" rc 1. Non-zero rc = step fail = PR par laal.`,
    `**npm ci aur lockfile (asli):** package-lock.json hata kar npm ci "npm error code EUSAGE" diya. Isliye lockfile commit karo.`,
    `**Secrets:** Settings me save, workflow me \${{ secrets.NAME }}; log me masked. Secret ko run me echo mat karo. Maine asli secret nahi banaya.`,
    `**permissions aur concurrency:** permissions: contents: read (kam adhikar); concurrency cancel-in-progress purane run roke (meri YAML me; GitHub par behaviour nahi dekha).`,
    `**Mera YAML check (asli + mixed):** yamllint "relaxed" pass; PyYAML ne on ko True bana diya (YAML 1.1), isliye PyYAML par bharosa karke "on" galat samajhna nahi; actionlint/act VM me nahi the, chalaye nahi.`
  ],
  code:{demo:false,src:`# .github/workflows/ci.yml
name: CI
on:
  pull_request:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test`,note:NOTE},
  mistakes:[`Secret ko echo/print karna ya PR from fork me expose hone dena.`,`Lockfile commit na karna aur npm ci fail hona.`],
  quiz:[{q:'Workflow file kahan rehti hai?',a:'.github/workflows/*.yml.'},{q:'Step fail kab maana jata hai?',a:'Jab command non-zero exit code se nikle.'}],
  recap:`Workflow = on + jobs + steps. Secrets settings me, permissions kam. Fail = non-zero rc.`,
  can:[`Chhota CI workflow likh sakta/sakti hoon.`,`Steps ko local me chalakar check kar sakta/sakti hoon.`] },
{ i:6, icon:'copy', title:'Forking workflow and syncing with upstream',
  hook:`Dusre ki repo me yogdan: fork karo, apni copy me kaam karo, PR bhejo. **Mere test (sirf local bare repos: up.git = upstream, fork.git = fork, me = clone): origin=fork aur upstream remote add; upstream aage badhi to git log main..upstream/main = 1 behind; main ko --ff-only se upstream/main tak laaya aur fork par push; feature branch ko main par rebase karke fork par push; upstream me meri feature branch nahi gayi.**`,
  points:[
    `**Analogy:** kisi ki kitab ki photocopy lekar apne notes likho; sahi lage to lekhak ko suggestion bhejo.`,
    `**Fork (GitHub):** repo ki apni copy apne account me. Maine asli fork nahi kiya; local me bare clone se nakal ki (git clone --bare).`,
    `**Remotes (asli):** clone se origin = fork. git remote add upstream <original url>. Mera git remote: origin upstream.`,
    `**Naam convention:** origin = aapka fork, upstream = original.`,
    `**Behind dekho (asli):** git fetch upstream; git log --oneline main..upstream/main = 1 (upstream ne naya commit kiya tha).`,
    `**Sync (asli):** git switch main; git merge --ff-only upstream/main; git push origin main. u1 file aa gayi; fork ki main me 2 commits.`,
    `**Main par kaam mat karo:** feature branch me karo; main ko upstream ke mirror ki tarah rakho, ff-only sync saaf rehta hai.`,
    `**Feature taaza (asli):** git switch my-feature; git rebase main. History: my feature, upstream moves, init. Phir git push -u origin my-feature.`,
    `**Push kahan (asli):** fork.git me my-feature branch bani; up.git (upstream) me nahi: aap upstream me seedha push nahi karte (adhikar nahi hota).`,
    `**PR:** GitHub par fork ki branch se upstream ki main par PR. Maine nahi chalaya.`,
    `**Rebase push:** rebase ke baad pehli baar push naya branch hai to normal; baad me force-with-lease (apni hi branch par).`,
    `**GitHub Sync fork button:** web par ek click se main sync; maine nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`git clone <aapka-fork-url> && cd repo
git remote add upstream <original-url>
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main
git switch -c fix/typo
# ... kaam ...
git push -u origin fix/typo
# GitHub: fork/fix-typo -> upstream/main par PR`,note:NOTE},
  mistakes:[`Fork ki main par seedha kaam karke upstream se diverge ho jana.`,`Upstream remote jodna bhool jana.`],
  quiz:[{q:'origin aur upstream me fark?',a:'origin = aapka fork; upstream = original repo.'},{q:'Main ko upstream se safe kaise sync karte hain?',a:'git fetch upstream; git merge --ff-only upstream/main; push origin main.'}],
  recap:`Fork, upstream remote, ff-only sync, feature branch, PR. Main ko mirror rakho.`,
  can:[`Fork ko upstream se sync kar sakta/sakti hoon.`,`Open source PR ka local flow jaanta/jaanti hoon.`] },
{ i:7, icon:'package', title:'Releases, tags, changelogs, semantic-release',
  hook:`Release = tag + notes. **Mere test: mera toy script ne conventional commits se next version tay kiya (v1.0.0 se v2.0.0 kyunki ! breaking) aur type-wise ginti; tags pichhle chapter me chalaye. semantic-release maine install ya chalaya nahi (uske liye asli GitHub token aur repo chahiye); GitHub Releases ka page maine nahi banaya.**`,
  points:[
    `**Analogy:** kitab ka naya edition: edition number (tag), kya naya hai ki suchi (changelog), aur chhapi hui copy (release asset).`,
    `**Tag se shuru:** git tag -a v1.2.0 -m "release"; git push origin v1.2.0 (pichhle chapter me local chalaya).`,
    `**GitHub Release:** tag par notes aur files (zip/binary). GitHub web ya gh release create se; maine nahi chalaya.`,
    `**Changelog:** kya badla version-wise. Haath se likhna ya commits se banana. Keep a Changelog ek format hai (padha hua: verify karo).`,
    `**Git se list (asli):** git log v1.0.0..HEAD --format=%s ne saare subjects diye; mere toy ne type ke hisaab se baanta (fix 2, feat 2, docs 1) aur "wip stuff" skip kiya.`,
    `**Version tay (toy, asli):** feat(api)!: mila to major: v1.0.0 se v2.0.0. Ye mera chhota script, koi tool nahi.`,
    `**semantic-release (theory):** CI me chalta hai; conventional commits padhkar next version, tag, changelog, GitHub release apne aap banata hai. Maine nahi chalaya: verify karo docs par.`,
    `**Faida/kharcha:** haath ke kaam kam; par commit messages ka anushasan zaroori (galat message = galat version).`,
    `**Alternatives:** release-please, changesets: naam padhe hain, chalaye nahi.`,
    `**Release branch/tag se deploy:** CI me on: push: tags: v* pe build/publish. Maine YAML nahi likhi is tarah: verify karo.`,
    `**Pre-release:** v1.1.0-rc.1 tag; GitHub me "pre-release" mark.`,
    `**Rollback:** purane tag ko deploy; ya revert commit + naya patch release (revert pichhle page).`
  ],
  code:{demo:false,src:`git tag -a v1.2.0 -m "release 1.2.0"
git push origin v1.2.0
git log v1.1.0..v1.2.0 --format="- %s"   # changelog ka kaccha rup
# gh release create v1.2.0 --notes-file CHANGELOG.md   (maine nahi chalaya)
# CI trigger
# on:
#   push:
#     tags: ['v*']`,note:NOTE},
  mistakes:[`Galat commit message se galat version bump hona (semantic-release par).`,`Tag bina annotated/push kiye release maan lena.`],
  quiz:[{q:'Release ka core kya hai?',a:'Ek version tag (aur uske notes/assets).'},{q:'semantic-release version kaise tay karta hai?',a:'Conventional commits padhkar (feat minor, fix patch, ! major).'}],
  recap:`Tag + changelog + release. Conventional commits se version automation, par commit anushasan chahiye.`,
  can:[`Tag se release flow bata sakta/sakti hoon.`,`Commits se changelog ka kaccha rup nikal sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
