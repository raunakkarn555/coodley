// Stage 6.4 · Chapter c6-4-2 Open Source Contribution Guide · topics 0-5
const NOTE = 'Asli kaam: GitHub se 4 public repos (pallets/flask, psf/requests, expressjs/express, tiangolo/fastapi) git clone karke padhe (community files, contributors, recent commits; HEAD dates Oct-Nov 2026), flask par local setup + 134 tests, aur coodley ke node_modules ka licence scan. Maine KISI asli project par PR, issue ya comment NAHI kiya (spam se bachne ke liye). GitHub ka API (good first issue search) is session me linked account na hone se 403 diya, isliye label-search nahi chala. Contributor ginti author-name se hai (mailmap nahi), bots/duplicate naam shamil ho sakte. Ye guide hai, koi code-judge nahi; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'heart', title:'Why contribute — learning, visibility, referrals, GSoC and Hacktoberfest',
  hook:`Open source me contribute karne ke teen kaaran aksar kahe jaate: seekhna, dikhna, aur jaan-pehchaan. **Asli data (4 repos, git history): flask me ab tak 5,566 commits, 858 authors, par top-3 authors ne 60% commits kiye; requests 63%, express 71%, fastapi 66%.** Yaani kaam ka bada hissa kuch hi logon par, naye contributors ki jagah hai. **Referral ya naukri par asar maine nahi napa:** "verify karo".`,
  points:[
    `**Analogy:** mohalle ke mandir ki safai me haath: seekhte ho, log dekhte hain, jaan-pehchaan badhti hai.`,
    `**Seekhna:** asli code padhna, review jhelna, tools (git, CI) (meri rai, agle pages me asli demos).`,
    `**Visibility:** public profile par kaam dikhta; **kitna asar hiring par, maine nahi napa.**`,
    `**Referral/jaan-pehchaan:** maintainers se baat; **iska asar napa nahi, verify karo.**`,
    `**Asli data (git clone, 4 repos):** flask 5,566 commits / 858 authors, top-3 = 60%; requests 6,496 / 790, top-3 = 63%; express 6,186 / 399, top-3 = 71%; fastapi 8,134 / 912, top-3 = 66%.`,
    `**Seekh:** har project me thode log bahut kaam karte; naye contributor ke liye "chhoti-chhoti" jagah (docs, bug) hoti. Author-name se ginti: mailmap/bots alag, andaza.`,
    `**Pichhle 12 mahine (asli, 2025-11-27 se):** flask 91 commits, 6 alag authors; requests 117, 24; express 90, 45; fastapi 1,873, 69 (fastapi ke itne commits me bahut kuch automated/translation ho sakta, maine nahi alag kiya).`,
    `**GSoC (official page, maine padha):** 2026 cycle: contributor applications 16-31 March, coding 25 May se, final evaluation 17-24 August (page ke summary me 18 Mar - 2 Apr bhi likha tha, timeline ke saath conflict; timeline wali zyada bharosemand). **Agle saal ki tareekhein verify karo.**`,
    `**Hacktoberfest:** October ka event; **mere fetch me rules nahi aaye (page me sirf title), isliye rules/kitni PR, verify karo.**`,
    `**Sach rakho:** sirf resume ke liye spam PR nahi; maintainers ka samay (meri rai).`,
    `**Nahi chalaya:** asli PR, naukri par asar, kisi program ka application. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf Hacktoberfest ke liye faltu PR.** (2) **Bade project me turant bada badlav.** (3) **Referral ki ummeed se contribute.** (4) **Tareekhein purani maan lena.** (5) **Mere 4-repo ginti ko sab projects ka niyam maan lena.**`
  ],
  code:{demo:false, src:`# Real: git clone --filter=blob:none (history only) of 4 public repos
git shortlog -sn HEAD | awk '...'   # authors, commits, top-1 / top-3 share
# flask    5566 commits, 858 authors, top-3 60%   | requests 6496, 790, 63%
# express  6186 commits, 399 authors, top-3 71%   | fastapi  8134, 912, 66%
# commits since 2025-11-27 (distinct authors): flask 91 (6), requests 117 (24), express 90 (45), fastapi 1873 (69)
# GSoC 2026 (official timeline page): apply Mar 16-31, coding from May 25, final eval Aug 17-24
# Hacktoberfest rules: not retrieved -> verify karo`, note:NOTE},
  mistakes:[
    `**Sirf event ke liye faltu PR.** Maintainers ka samay jaata.`,
    `**Referral ki ummeed se contribute.** Asar napa nahi, seekhna pehle.`],
  quiz:[
    {q:`Contributor concentration (mere 4 repos)?`, a:`**Top-3 authors ne 60-71% commits kiye (flask 60%, requests 63%, express 71%, fastapi 66%).**`},
    {q:`GSoC ki 2026 apply window (official page)?`, a:`**16-31 March (next saal ki tareekhein verify karo).**`}],
  recap:`Mandir analogy, seekhna, visibility, referral, asli data, seekh, 12 mahine, GSoC, Hacktoberfest, sach rakho, nahi chalaya, galtiyan.`,
  can:[`Contribute karne ke kaaran aur seema bata sakte ho.`, `Project ki activity git history se naap sakte ho.`]},

{ i:1, icon:'users', title:'How open source projects are organised — maintainers, contributors, licences',
  hook:`Project ka dhaancha: maintainers (faisla), contributors (yogdaan) aur licence (kya kar sakte ho). Asli scan: **coodley ke node_modules me 626 packages: MIT 480 (76.7%), Apache-2.0 85 (13.6%), ISC 27 (4.3%), BSD-3-Clause 15, BSD-2-Clause 8, BlueOak-1.0.0 4, MPL-2.0 3, 0BSD 1; licence field ke bina 0.** Meri pehli scan me "None 165" aaya tha, wo galat tha (nested entry-point package.json bhi ginti me aaye); version wale asli packages tak seemit karke dobara ginna.`,
  points:[
    `**Analogy:** mohalle ki samiti: kuch pradhan (maintainers), baaki sahyogi, aur niyam-patra (licence).`,
    `**Maintainers:** merge ka haq; kam log (pichhle page ka data: top-3 authors 60-71%).`,
    `**Contributors:** koi bhi jo patch bheje; kuch baad me maintainer ban sakte.`,
    `**Pichhle 12 mahine (asli):** flask 6 alag authors, express 45, requests 24: project ke hisaab se alag.`,
    `**Licence kyu:** bina licence ke code ka upyog sthit nahi; MIT/Apache jaise licence. **Kanooni salaah nahi, kaam se pehle licence padho.**`,
    `**Asli scan (626 packages, coodley node_modules):** MIT 480 (76.7%), Apache-2.0 85 (13.6%), ISC 27 (4.3%), BSD-3 15, BSD-2 8, BlueOak 4, MPL-2.0 3, 0BSD 1.`,
    `**Meri galti (scan):** pehli ginti me "no license 165" dikha: wo package nahi, nested package.json files thi; sirf "version" wale packages ginkar 0 bina-licence mila.`,
    `**Seekh:** MIT sabse aam is project ke dependencies me; ye mera ek project hai, sab open source ka pratinidhi nahi.`,
    `**Foundation/org:** kuch projects kisi sanstha ke tahat; **maine nahi dekha.**`,
    `**Governance (theory):** GOVERNANCE.md jaisi file kab, **maine kisi repo me nahi payi (agla page).**`,
    `**Nahi chalaya:** licence compatibility ka kanooni vishleshan. **Verify karo / jaankar se poochho.**`,
    `**Galtiyan:** (1) **Licence na padhna.** (2) **Copyleft aur permissive ko ek samajhna.** (3) **Ek hi project ke scan ko sab par laagu karna.** (4) **Nested files ko package ginna (meri pehli scan).** (5) **Ye page kanooni salaah maan lena.**`
  ],
  code:{demo:false, src:`# Real: licence field scan of coodley node_modules (top-level + scoped packages that have a "version")
# packages 626: MIT 480 (76.7%) | Apache-2.0 85 (13.6%) | ISC 27 (4.3%) | BSD-3-Clause 15 | BSD-2-Clause 8
#               BlueOak-1.0.0 4 | MPL-2.0 3 | 0BSD 1 | no licence field: 0
# first attempt counted nested package.json entry points as packages -> bogus "None 165"; fixed
for p in scoped_and_top_level_packages: j = json.load(open(p + "/package.json")); lic = j.get("license")`, note:NOTE},
  mistakes:[
    `**Licence na padhna.** Kaam se pehle dekho (kanooni salaah nahi).`,
    `**Nested files ko package ginna.** Mere pehli scan me 165 "None" jhoote nikle.`],
  quiz:[
    {q:`Coodley ke dependencies me sabse aam licence?`, a:`**MIT: 480 of 626 (76.7%).**`},
    {q:`Meri scan ki pehli galti?`, a:`**Nested package.json ko package ginna; "None 165" jhootha tha.**`}],
  recap:`Samiti analogy, maintainers, contributors, 12 mahine, licence kyu, asli scan, meri galti, seekh, foundation, governance, nahi chalaya, galtiyan.`,
  can:[`Project ka dhaancha samjha sakte ho.`, `Dependencies ke licence scan kar sakte ho.`]},

{ i:2, icon:'book', title:'Reading a repo — README, CONTRIBUTING.md, CODE_OF_CONDUCT, issue labels',
  hook:`Repo padhne ka pehla kadam: README, CONTRIBUTING, CODE_OF_CONDUCT, issue templates. Maine 4 asli repos ke HEAD ki file-list dekhi: **flask: README, LICENSE, issue templates (bug-report, feature-request), pull_request_template; CONTRIBUTING repo me docs/contributing.rst. requests: README, LICENSE, .github/CODE_OF_CONDUCT.md, .github/CONTRIBUTING.md, issue templates, docs/dev/contributing.rst. express: sirf Readme.md aur LICENSE (CONTRIBUTING/code of conduct repo me nahi mile). fastapi: README, LICENSE, issue config, docs/en/docs/contributing.md.** Yaani naam alag-alag jagah; express me alag file na milna ka matlab ye nahi ki niyam nahi (organization-level ya docs me ho sakte).`,
  points:[
    `**Analogy:** naye mohalle me jaane se pehle notice-board padhna.`,
    `**Flask (asli, HEAD 2026-10-30):** README.md, LICENSE.txt, .github/ISSUE_TEMPLATE (bug-report, feature-request, config), .github/pull_request_template.md; contributing guide docs/contributing.rst.`,
    `**Requests (asli, HEAD 2026-10-26):** README.md, LICENSE, .github/CODE_OF_CONDUCT.md, .github/CONTRIBUTING.md, issue templates, FUNDING.yml; docs/dev/contributing.rst.`,
    `**Express (asli, HEAD 2026-11-03):** repo me Readme.md aur LICENSE; contributing/code-of-conduct file repo ke andar nahi dikhi.`,
    `**Fastapi (asli, HEAD 2026-11-18):** README.md, LICENSE, issue template config, privileged.yml; docs/en/docs/contributing.md.`,
    `**Seekh:** jagah alag (root, .github/, docs/); sirf root dekhkar "nahi hai" mat bolo.`,
    `**Express ka matlab:** repo me file nahi mili, par organization ke default (alag repo) ya website me ho sakta; **maine nahi dekha, verify karo.**`,
    `**README:** project kya, install kaise; CONTRIBUTING: kaise madad (tests chalana, style).`,
    `**CODE_OF_CONDUCT:** vyavhaar ke niyam.`,
    `**Issue labels:** "good first issue" jaise; **GitHub API 403 (linked account nahi) ki wajah se maine labels nahi query kiye.**`,
    `**Nahi chalaya:** kisi repo ke issue labels, discussions, org-level defaults. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf root me dekhkar "CONTRIBUTING nahi" maan lena.** (2) **README/CONTRIBUTING na padhna.** (3) **Code of conduct ignore.** (4) **Issue template ke bina issue.** (5) **Mere 4 repos ke naksh ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# Real: git ls-tree -r --name-only HEAD | grep -iE "readme|contribut|code.of.conduct|license|.github/..."  (4 public repos)
# flask    README, LICENSE.txt, .github/ISSUE_TEMPLATE/*, .github/pull_request_template.md ; docs/contributing.rst
# requests README, LICENSE, .github/CODE_OF_CONDUCT.md, .github/CONTRIBUTING.md ; docs/dev/contributing.rst
# express  Readme.md, LICENSE   (no contributing file inside the repo; org-level defaults not checked)
# fastapi  README, LICENSE, .github/ISSUE_TEMPLATE/* ; docs/en/docs/contributing.md
# GitHub labels via API: HTTP 403 (no linked account) -> not queried`, note:NOTE},
  mistakes:[
    `**Sirf root dekhkar "CONTRIBUTING nahi" maan lena.** .github/ aur docs/ bhi.`,
    `**README/CONTRIBUTING na padhna.** Maintainer ka pehla gussa isi par.`],
  quiz:[
    {q:`Flask ka contributing guide kahan (mere clone me)?`, a:`**docs/contributing.rst (root par CONTRIBUTING.md nahi).**`},
    {q:`Express me file na milne ka matlab?`, a:`**Repo me nahi mili; org-level ya docs me ho sakti, verify karo.**`}],
  recap:`Notice-board analogy, flask, requests, express, fastapi, seekh, express ka matlab, README, CODE_OF_CONDUCT, labels, nahi chalaya, galtiyan.`,
  can:[`Repo me contribution ke niyam dhundh sakte ho.`, `Alag-alag jagah ki files pehchaan sakte ho.`]},

{ i:3, icon:'search', title:'Finding projects — good first issue, up-for-grabs, GitHub Explore, tools you already use',
  hook:`Project kaise dhundhein: "good first issue", up-for-grabs, GitHub Explore, aur wo tools jo tum already use karte ho. **Maine GitHub se "good first issue" ka search chalane ki koshish ki: API ne HTTP 403 diya ("No linked GitHub account"), isliye kisi repo ke labels ya issues ka asli data mere paas nahi.** Isliye is page par issue ki sankhya nahi. Ek asli baat: **codespell (typo-checker) maine flask ke docs/src/README par chalaya: 0 typos mile.** Yaani ek popular, achhi tarah sambhaale repo me typo dhundhna aasaan nahi, aur wahi "pehla PR" sabko chahiye.`,
  points:[
    `**Analogy:** nayi dukaan dhundhna: jo tum roz use karte ho wahi sabse jaana-pehchana.`,
    `**Tools jo tum use karte ho (syllabus):** jis library ka roz upyog hai, uska code pehle se thoda jaanta ho (meri rai).`,
    `**good first issue / up-for-grabs / Explore:** ye jagahein; **maine in par search nahi chalaya (API 403, linked account nahi).**`,
    `**Mera koshish (asli):** GitHub search API par flask ke "good first issue" ka query: HTTP 403.`,
    `**Typo-hunt test (asli):** pallets/flask ka shallow clone, codespell docs/ src/ README.md par: findings 0.`,
    `**Seekh:** bade, popular repos me aasaan typos pehle hi ho chuke hote; wahan "typo PR" ki ummeed kam, **sirf ek repo ka data.**`,
    `**Kahan zyada mauka (meri rai):** chhote ya kam-chalte repos jisme docs adhoore ho; par unme maintainer kam active (verify karo).`,
    `**Activity dekhna (asli tareeka):** git log --since: express me pichhle 12 mahine me 90 commits (45 authors), flask 91 (6 authors).`,
    `**Active hai ya nahi:** last commit ki tareekh, open PR ka jawab (maine nahi dekha).`,
    `**Apne stack ke tools:** jahan tum already issue jhelte ho (library ka bug), wahi behtar.`,
    `**Nahi chalaya:** label search, Explore, up-for-grabs. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf sabse bade/famous repo me jaana.** (2) **Inactive project chunna.** (3) **Issue ko bina padhe maangna.** (4) **Typo ke liye hi 10 PR.** (5) **Meri codespell ke 0 ko sab par laagu karna.**`
  ],
  code:{demo:false, src:`# Tried: GitHub search API for label:"good first issue" on pallets/flask
curl "https://api.github.com/search/issues?q=repo:pallets/flask+label:%22good+first+issue%22"  -> HTTP 403 (no linked GitHub account) -> no data
# Real: typo scan of a shallow clone of pallets/flask
codespell docs src README.md      # findings: 0
# Activity check (real): git log --since=2025-11-27 -> express 90 commits / 45 authors ; flask 91 / 6`, note:NOTE},
  mistakes:[
    `**Sirf sabse bade/famous repo me jaana.** Wahan mauka kam aur competition zyada.`,
    `**Inactive project chunna.** PR ka jawab nahi aayega.`],
  quiz:[
    {q:`Flask par codespell ka nateeja?`, a:`**0 typos (docs, src, README).**`},
    {q:`Good first issue search ka kya hua?`, a:`**API 403 (linked account nahi), isliye koi data nahi.**`}],
  recap:`Dukaan analogy, tools jo use karte, label/explore, meri koshish, typo-hunt, seekh, kahan mauka, activity, active ya nahi, apne stack, nahi chalaya, galtiyan.`,
  can:[`Project dhundhne ke tareeke bata sakte ho.`, `Repo ki activity naap sakte ho.`]},

{ i:4, icon:'tool', title:'Setting up locally — fork, clone, install, run tests, create a branch',
  hook:`Local setup maine asli flask par chalaya: **git clone --depth 1; branch docs/my-fix; venv; pip install -e . pytest; pytest tests/test_basic.py -x: 134 passed in 0.54 s.** Total ~1.5 s tests ke liye, install alag. Fork GitHub par hota hai (maine nahi kiya); local clone se asli kaam hota. **Is session me kisi asli repo par push ya PR nahi kiya.**`,
  points:[
    `**Analogy:** karyashala: pehle apni workbench tayyar, phir kaam.`,
    `**Fork (theory):** GitHub par repo ki apni copy; **maine fork nahi banaya, kisi repo par push nahi kiya.**`,
    `**Clone (asli):** git clone --depth 1 https://github.com/pallets/flask.git (shallow, tez).`,
    `**Branch (asli):** git switch -c docs/my-fix: main par kaam nahi, alag branch.`,
    `**Install (asli):** python -m venv; pip install -e . pytest: editable install.`,
    `**Tests chalana (asli):** pytest -q -x tests/test_basic.py: 134 passed in 0.54 s (ek file; poori suite nahi chalayi).`,
    `**CONTRIBUTING padho:** flask ke docs me dev setup ke kadam; maine docs/contributing.rst ka naam dekha, poora nahi padha.`,
    `**Seekh:** pehle tests green dekho, phir badlav; warna pata nahi galti kiski.`,
    `**Naam:** branch ka saaf naam (docs/fix-typo, fix/issue-123).`,
    `**Upstream sync (theory):** apne fork ko upstream se update rakhna; maine nahi chalaya.`,
    `**Nahi chalaya:** fork, push, poori test suite, CI, pre-commit. **Verify karo.**`,
    `**Galtiyan:** (1) **Main branch par kaam.** (2) **Tests chalaye bina badlav.** (3) **CONTRIBUTING ke kadam chhodna.** (4) **Purana fork.** (5) **Mere ek-file test ko poori suite ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real (shallow clone of pallets/flask, nothing pushed)
git clone --depth 1 https://github.com/pallets/flask.git fl && cd fl
git switch -c docs/my-fix
python -m venv v && v/bin/pip install -e . pytest
v/bin/python -m pytest -q -x tests/test_basic.py    # 134 passed in 0.54s (one test file only)
# fork on GitHub, push, pull request, full suite, CI: NOT done`, note:NOTE},
  mistakes:[
    `**Main branch par kaam.** Alag branch.`,
    `**Tests chalaye bina badlav.** Pehle green dekho.`],
  quiz:[
    {q:`Mera local test ka nateeja?`, a:`**flask tests/test_basic.py: 134 passed in 0.54 s (ek file).**`},
    {q:`Branch kyu?`, a:`**main safe rahe, badlav alag, PR aasaan.**`}],
  recap:`Karyashala analogy, fork, clone, branch, install, tests, CONTRIBUTING, seekh, naam, upstream sync, nahi chalaya, galtiyan.`,
  can:[`Local dev setup bana sakte ho.`, `Pehle tests chalana samjha sakte ho.`]},

{ i:5, icon:'quote', title:'Picking and claiming an issue — communicate before coding',
  hook:`Issue chunna aur "main isko le raha hoon" bolna. **Maine asli issue par comment nahi kiya;** ye meri rai hai, kisi maintainer ne parkha nahi ("verify karo"). Asli baat se: **popular repos me typo ki jagah nahi (flask par codespell 0 findings).** Isliye pehle issue padho, dekho koi aur toh nahi kar raha, phir ek chhota comment: "kya main ye le sakta hoon, mera tareeka ye hai".`,
  points:[
    `**Analogy:** line me khade hone se pehle poochhna ki ye line kis cheez ki hai.`,
    `**Issue padho:** poora, comments ke saath; reproduce ke kadam.`,
    `**Dekho koi kar raha hai:** assigned, linked PR, haal ke comments.`,
    `**Claim karna (meri rai):** chhota comment: "Main isko dekhna chahta hoon; mera plan ye hai. Kya theek hai?" **Kisi project me kaise chalta, CONTRIBUTING dekho.**`,
    `**Intezaar:** jawab ke liye kuch din; jawab nahi to ek follow-up, phir koi aur issue.`,
    `**Coding se pehle baat (syllabus):** bade badlav par pehle sahmati.`,
    `**Asli data se seekh:** flask par codespell 0 typos; sirf typo ke bharose nahi, issue se dhundho.`,
    `**Chhota rakho:** pehla issue ek-do file ka.`,
    `**Chhod dena:** samay na mile to saaf bolo; issue ko dabaye mat baitho.`,
    `**Ek hi samay par ek:** pehla merge hone tak ek issue.`,
    `**Nahi chalaya:** asli claim, maintainer ka jawab, assignment. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina poochhe PR.** (2) **Bahut issues ek saath claim.** (3) **Claim karke gayab.** (4) **Purana, band hone wala issue.** (5) **Meri rai ko project ka niyam maan lena.**`
  ],
  code:{demo:false, src:`# No real comment was posted (opinion). Claim comment shape:
# "Hi, I would like to work on this. I can reproduce it on <version>. My plan: <one or two lines>.
#  Is this approach fine, and is anyone already working on it?"
# Wait a few days; if no reply, one polite follow-up, then pick another issue.
# Real related finding: codespell on pallets/flask docs/src/README -> 0 typos (do not rely on typo PRs)`, note:NOTE},
  mistakes:[
    `**Bina poochhe PR bhejna.** Maintainer ka samay barbaad.`,
    `**Claim karke gayab ho jaana.** Samay na ho to saaf bolo.`],
  quiz:[
    {q:`Coding se pehle kya karein?`, a:`**Issue padho, dekho koi kar raha hai, aur chhota comment karke poochho.**`},
    {q:`Maine asli claim kiya?`, a:`**Nahi; ye meri rai hai.**`}],
  recap:`Line analogy, issue padho, koi kar raha, claim, intezaar, coding se pehle baat, asli seekh, chhota, chhod dena, ek hi samay, nahi chalaya, galtiyan.`,
  can:[`Issue claim karne ka tareeka bata sakte ho.`, `Maintainer ka samay bachana samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
