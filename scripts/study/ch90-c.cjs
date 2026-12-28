// Stage 6.4 · Chapter c6-4-2 Open Source Contribution Guide · topics 10-12
const NOTE = 'Ye teeno pages "practice/build/interview" hain: jo kaam yahan bataya hai (asli PR, 3 merged contributions, unke baare me interview jawab) wo AAPKO karna hai; maine koi asli PR, issue ya comment kisi project par NAHI kiya aur "merged" ka koi dava nahi hai. Asli maine: local git flow (patch 457 bytes git am), flask par codespell 0 findings, GitHub API 403 (stars/labels nahi nikaal paaya). Resume/interview ke jawab meri rai ("mera tareeka, naapi hui cheez nahi"). Ye guide hai, koi code-judge nahi; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'check', title:'Practice: fix a typo or improve docs in a real repository and get the PR merged',
  hook:`Ye practice aapko karni hai: ek asli repo me typo ya docs sudhaar aur PR merge karwana. **Maine koi asli PR nahi kiya, isliye "merged" ka koi dava nahi.** Asli madad jo maine jaanchi: **local git flow (pichhle chapter me: branch, ek chhota commit, patch 457 bytes, git am se apply); flask par codespell 0 typos (popular repo me typo dhundhna mushkil); GitHub API se issues/labels 403.** Plan: kam-popular, active project chuno aur docs me sachcha sudhar dhundho.`,
  points:[
    `**Analogy:** pehli baar cycle: pehle chhote pahiye (typo/docs), phir bade raaste.`,
    `**Maine kya nahi kiya:** koi PR, issue, comment, fork, push kisi asli repo par. Isliye is practice ka koi natija mere paas nahi.`,
    `**Meri asli madad 1:** local flow: branch, commit "docs: fix typos in install instructions", patch (457 bytes), git am: kaam kiya (local).`,
    `**Meri asli madad 2:** flask docs/src/README par codespell: 0 findings: popular repo me typo mushkil.`,
    `**Meri asli madad 3:** GitHub API ne 403 diya (linked account nahi): maine issues/labels/stars nahi nikaale.`,
    `**Tumhare kadam (meri rai):** (1) ek active, chhota ya madhyam project jo tum use karte ho. (2) README/docs padho, atka hua kadam ya galti dhundho. (3) CONTRIBUTING padho. (4) fork, clone, branch. (5) chhota sudhar. (6) PR template bharo.`,
    `**PR me:** saaf title, kya badla, kyu (ek-do line).`,
    `**Intezaar:** kuch din; ek follow-up.`,
    `**Review aaye to:** pichhla page ki tarah shaanti se badlo.`,
    `**Merge hone tak:** ek hi PR par dhyan; phir doosra.`,
    `**Nahi chalaya:** sab. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf popular repo me typo ki ummeed.** (2) **Bina CONTRIBUTING padhe PR.** (3) **Spam PR.** (4) **Merge na hone par chhod dena.** (5) **Mere local flow ko asli merge maan lena.**`
  ],
  code:{demo:false, src:`# What I really ran: only local flow (no real project touched)
git switch -c fix-readme-typo ; git commit -am "docs: fix typos in install instructions" ; git format-patch -1   # 457 bytes
git am fix.patch      # applied in a local upstream
# What YOU do on GitHub (my opinion): fork -> clone -> branch -> small docs fix -> PR with the template -> respond to review
# Facts I could not get: GitHub API 403 (labels/stars); codespell on pallets/flask: 0 findings`, note:NOTE},
  mistakes:[
    `**Sirf popular repo me typo ki ummeed.** Mere flask test me 0 typos.`,
    `**Bina CONTRIBUTING padhe PR.** Pehle niyam.`],
  quiz:[
    {q:`Maine asli PR kiya?`, a:`**Nahi; kisi asli repo par kuch nahi kiya.**`},
    {q:`Flask par typo-hunt ka nateeja?`, a:`**0 typos (codespell), popular repo me mushkil.**`}],
  recap:`Pehli cycle analogy, maine kya nahi kiya, madad 1, madad 2, madad 3, tumhare kadam, PR, intezaar, review, merge tak, nahi chalaya, galtiyan.`,
  can:[`Pehle PR ki yojana bana sakte ho.`, `Typo-hunt ki seema samjha sakte ho.`]},

{ i:11, icon:'trend', title:'Build: make 3 merged contributions to projects with 1k+ stars and list them on your resume',
  hook:`Target: 1k+ stars wale projects me 3 merged contributions. **Ye aapko karna hai; maine koi contribution nahi kiya aur "merged" ka koi dava nahi.** GitHub API se stars nikaalne ki koshish 403 par rukh gayi, isliye kisi project ka star-count maine nahi napa. Resume me kaise likhein: resume chapter ki seekh yahan kaam aati: **URL ko dikhne wale text me likho (mere PDF test: sirf anchor text se URL text me nahi aaya)**, aur kaam ki sachchi, napi hui baat likho.`,
  points:[
    `**Analogy:** teen alag mohalle me madad: har jagah naam, par jhooth nahi.`,
    `**Maine kya nahi kiya:** koi contribution, koi merge. **Mere paas kisi project ka star-count nahi** (API 403).`,
    `**1k+ stars (syllabus):** stars popularity ka ek sanket hai, guarantee nahi; **stars badhne ka kaaran/asli kaam se rishta maine nahi napa.**`,
    `**3 merged (syllabus):** meri rai: kam-se-kam ek docs, ek bug fix, ek chhota feature/test.`,
    `**Resume me (meri rai, pichhle resume chapter se):** project naam, tumhara kaam, PR link (dikhne wale URL text me), natija ("merged", "fixes #123").`,
    `**Resume ka asli test (mera):** link sirf anchor shabd par ho to extracted text me URL nahi; URL dikhne wale text me likho.`,
    `**Sankhya sach:** sirf wahi jo merge hui; open PR "open" likho.`,
    `**Impact (sach):** "bug fix jisse X ka crash band hua" tab jab tumne jaancha; bina napi sankhya na likho.`,
    `**GitHub profile:** pinned repos/PRs (Portfolio chapter ke profile README, pinned repos).`,
    `**Samay:** kai mahine lag sakte; maine koi samay nahi napa.`,
    `**Nahi chalaya:** koi PR, merge, star-count. **Verify karo.**`,
    `**Galtiyan:** (1) **Merge ke bina "contributed" likhna.** (2) **Stars ke peeche bhaagna.** (3) **Link sirf anchor par.** (4) **Jhooti sankhya.** (5) **Is page ko merge ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# No contribution made by me. Stars lookup attempt: GitHub API -> HTTP 403 (no linked account)
# Resume line shape (my opinion; fill with YOUR real merged PRs):
#   Open source: <project> - merged PR "<title>" (<link shown as visible text>), fixed <bug> / improved <docs>
# Earlier real test (resume chapter): link on anchor text only -> URL absent from extracted text; write the URL itself as visible text`, note:NOTE},
  mistakes:[
    `**Merge ke bina "contributed" likhna.** "Open" ya "merged" saaf likho.`,
    `**Link sirf anchor shabd par.** URL dikhne wale text me.`],
  quiz:[
    {q:`Maine kitni contributions ki?`, a:`**Koi nahi; ye aapko karna hai.**`},
    {q:`Resume me PR link kaise?`, a:`**URL dikhne wale text me likho (aur link bhi lagao).**`}],
  recap:`Mohalle analogy, maine kya nahi kiya, 1k+ stars, 3 merged, resume me, resume ka test, sankhya sach, impact, profile, samay, nahi chalaya, galtiyan.`,
  can:[`3 contributions ki yojana bana sakte ho.`, `Resume me sachche tareeke se likh sakte ho.`]},

{ i:12, icon:'help', title:'Interview: Tell me about an open source contribution you made and what you learned',
  hook:`Ye sawal aapki apni contribution par hoga. **Maine koi open source contribution nahi ki, isliye mere paas kahani nahi;** neeche ka dhaancha meri rai hai ("mera tareeka, naapi hui cheez nahi"). STAR (Behavioral chapter): Situation, Task, Action, Result + seekh. Apni sachchi kahani me asli PR link, kya badla, review me kya seekha aur kya agli baar alag karte. Jhooth ya "main bhi shamil tha" jaisa dhundhla nahi.`,
  points:[
    `**Analogy:** apni banayi cheez dikhana: kisne, kaise, kya seekha.`,
    `**Maine kya nahi kiya:** koi contribution; isliye mere paas koi sachchi kahani nahi.`,
    `**Dhaancha (STAR):** S: kaun sa project aur kya masla; T: tumhari zimmedari; A: tumne kya kiya (fork, fix, test, PR); R: kya hua (merged/feedback) aur seekh.`,
    `**Specific bano:** PR/issue ka number, kitni lines, kya test.`,
    `**Seekh:** review se kya seekha (jaise "chhota PR", "test pehle") aur agli baar kya alag.`,
    `**Mera local demo (asli, contribution nahi):** squash ke baad commit message ka pehla naam galat reh gaya: ye ek seekh hai, par isse contribution ka dava nahi.`,
    `**Zimmedari lo:** review me galti ho to maano (Failure page jaisa).`,
    `**Sirf sach:** interviewer link khol sakta; jo likha wahi ho.`,
    `**Chhota rakho:** 60-90 s (meri rai).`,
    `**Agar abhi koi contribution nahi:** saaf bolo, aur apni yojana batao (kaun sa project, kyu); jhooth nahi.`,
    `**Nahi chalaya:** koi asli interview, kisi ki kahani. **Verify karo.**`,
    `**Galtiyan:** (1) **Contribution ke bina jhoothi kahani.** (2) **Group ke kaam ko apna batana.** (3) **Seekh na batana.** (4) **Bahut lamba.** (5) **Is page ke dhaanche ko apni kahani maan lena.**`
  ],
  code:{demo:false, src:`# I have no real contribution, so no real story. Answer shape (my opinion): replace every <...> with YOUR real facts
# S: <project> had <problem> (issue #<n>)
# T: I picked it up after commenting and agreeing the approach with a maintainer
# A: I <fixed / documented> it, added <tests>, opened PR #<n> with a clear description
# R: <merged / changes requested>; I learned <one concrete lesson> and would <do this differently> next time`, note:NOTE},
  mistakes:[
    `**Contribution ke bina jhoothi kahani.** Interviewer PR link khol sakta.`,
    `**Seekh na batana.** Review se kya seekha, wahi zaroori.`],
  quiz:[
    {q:`Is sawal ka dhaancha?`, a:`**STAR + seekh: kaun sa project, tumhara kaam, nateeja, kya seekha.**`},
    {q:`Contribution na ho to?`, a:`**Saaf bolo aur apni yojana batao; jhooth nahi.**`}],
  recap:`Apni cheez analogy, maine kya nahi kiya, STAR, specific, seekh, mera local demo, zimmedari, sirf sach, chhota, agar contribution nahi, nahi chalaya, galtiyan.`,
  can:[`Apni contribution ki kahani STAR me bana sakte ho.`, `Contribution na hone par imaandaari se jawab de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
