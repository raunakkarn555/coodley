// Stage 6.4 · Chapter c6-4-2 Open Source Contribution Guide · topics 6-9
const NOTE = 'Commit-size ginti sirf pallets/flask ke pichhle 300 non-merge commits par (baaki 3 repos ka blob-fetch time out ho gaya), aur PR nahi balki commit ginta hai (dependency/bot commits shamil ho sakte). Review-feedback demo local git me (fixup/squash), koi asli review nahi. GSoC dates official timeline page se (2026 cycle); baaki programs (MLH Fellowship, Outreachy, LFX, Summer of Bitcoin, Hacktoberfest rules) maine NAHI padhe: "verify karo". Maine kisi asli project par PR/issue/comment nahi kiya. Ye guide hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'branch', title:'Writing a good pull request — small scope, tests, description, linked issue',
  hook:`Achhe PR ka mool: chhota scope. Asli data (pallets/flask, pichhle 300 non-merge commits, git log --shortstat se): **median 9 lines badle; 68% commits <=20 lines; 10% >200 lines; p90 228.** Dhyan: ye commits hain, PRs nahi (ek PR me kai commit ho sakte), aur bot/dependency-update wale bhi shamil ho sakte. Flask me pull_request_template.md bhi hai (pichhle repo-reading page se).`,
  points:[
    `**Analogy:** ek chhota, saaf parcel: andar kya hai, kiske liye hai, aur khulne par kaam aaye.`,
    `**Small scope (asli data):** flask ke last 300 non-merge commits: median 9 lines, <=20 lines 68%, >200 lines 10%, p90 228.`,
    `**Seekh:** project ke zyadatar commits chhote; bada PR review me atakta (meri rai, data se hint, saboot nahi).`,
    `**Seema:** commits ginte hain, PRs nahi; dependency/lockfile commits bhi shamil; sirf ek repo (flask).`,
    `**Tests:** badlav ke saath test; maine flask par ek file ke 134 tests chalaye (pichhla page), PR ke saath test likhna meri rai.`,
    `**Description:** kya badla, kyu, kaise test kiya. Flask ka pull_request_template.md ye guide karta (maine uska poora text nahi padha).`,
    `**Linked issue:** "Fixes #123" jaisa; **GitHub ka auto-close behaviour, verify karo (maine nahi chalaya).**`,
    `**Ek PR ek kaam:** formatting aur logic alag.`,
    `**Commit message:** saaf; mere pichhle chapter ke git test: "docs: fix typos in install instructions" jaisa.`,
    `**Style/CI:** project ka linter/format chalao (CONTRIBUTING).`,
    `**Nahi chalaya:** asli PR, CI, review. **Verify karo.**`,
    `**Galtiyan:** (1) **Bada PR ek saath.** (2) **Bina test/description.** (3) **Issue link na karna.** (4) **Formatting aur logic mix.** (5) **Mere flask ke commit-size ko PR-size ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real: git log -n 300 --no-merges --shortstat on pallets/flask (blobless clone), lines = insertions + deletions per commit
# median 9 lines | <=20 lines: 68% of commits | >200 lines: 10% | p90 228
# caveats: commits not PRs; may include bot/dependency commits; one repo only (the other repos timed out fetching blobs)
# Good PR (my opinion): small, one purpose, tests, description, "Fixes #123"`, note:NOTE},
  mistakes:[
    `**Bada PR ek saath.** Chhote, ek kaam ke PR.`,
    `**Bina description ya test.** Reviewer ko samajhne me der.`],
  quiz:[
    {q:`Flask ke commits ka median size (mera data)?`, a:`**9 lines; 68% <=20 lines (ek repo, commits, PR nahi).**`},
    {q:`PR me kya hona chahiye?`, a:`**Chhota scope, test, description, linked issue.**`}],
  recap:`Parcel analogy, small scope, seekh, seema, tests, description, linked issue, ek kaam, commit message, style/CI, nahi chalaya, galtiyan.`,
  can:[`Chhota aur saaf PR bana sakte ho.`, `Meri data ki seema bata sakte ho.`]},

{ i:7, icon:'smile', title:'Handling review feedback gracefully',
  hook:`Review me comments aate hain; unhe shaanti se sambhalna ek hunar hai. **Koi asli review maine nahi jhela;** ek asli local demo: **3 commits ("feat: add add()", "style: spacing", "docs: docstring") ko interactive rebase se squash kiya (reviewer "ek commit me karo" ke tarah): history 2 commits rahi, aur squash ke baad message ka pehla naam "style: spacing" tha, yaani message dobara likhna padta (reword).** Ye local git hai, GitHub review nahi.`,
  points:[
    `**Analogy:** guru ki sudhaar: gussa nahi, seekhne ka mauka.`,
    `**Personal nahi:** comment code par hai, tum par nahi (meri rai).`,
    `**Padho, samjho, poochho:** samajh na aaye to vinamrata se spasht karwao.`,
    `**Sahmati/asahmati:** theek ho to badlo; asahmat ho to kaaran saath, vinamrata se.`,
    `**Asli local demo:** 3 commits: feat, style, docs. "Ek commit me karo" par interactive rebase (squash) chalaya: history me 2 commits bache (merging ke baad) aur commit message ka pehla naam "style: spacing" aa gaya.`,
    `**Seekh:** squash me message ko reword karna zaroori (git rebase -i me "reword"/edit); mera maine ek baar me nahi kiya.`,
    `**Push update:** badlav ke baad PR me "done" ka chhota comment.`,
    `**Force push (theory):** squash/rebase ke baad force-push; **kab theek, project ke niyam dekho, maine GitHub par nahi chalaya.**`,
    `**Dhairya:** jawab me der ho sakti; ek follow-up ke baad intezaar.`,
    `**Resolve karo comments:** har comment par jawab ya badlav.`,
    `**Nahi chalaya:** asli review, force-push, CI feedback. **Verify karo.**`,
    `**Galtiyan:** (1) **Comment ko personal lena.** (2) **Bina jawab diye badalna.** (3) **Bahut jaldi-jaldi "ping".** (4) **Squash ke baad message galat chhodna (mera demo).** (5) **Local demo ko asli review ka anubhav maan lena.**`
  ],
  code:{demo:false, src:`# Real local git demo (no GitHub): 3 commits -> reviewer asks to squash
git log --oneline   # feat: add add() / style: spacing / docs: docstring
GIT_SEQUENCE_EDITOR="sed -i '2s/pick/squash/;3s/pick/squash/'" GIT_EDITOR=true git rebase -i main
git log --oneline   # 2 commits left; the squashed commit kept the first line "style: spacing" -> needs a reword
# real code review, force-push, CI: NOT done`, note:NOTE},
  mistakes:[
    `**Comment ko personal lena.** Code par hai, tum par nahi.`,
    `**Squash ke baad message galat chhodna.** Mere demo me "style: spacing" reh gaya.`],
  quiz:[
    {q:`Mere squash demo me kya galti dikhi?`, a:`**Squash ke baad commit ka pehla message "style: spacing" reh gaya; reword chahiye.**`},
    {q:`Asahmat ho to?`, a:`**Kaaran ke saath vinamrata se batao.**`}],
  recap:`Guru analogy, personal nahi, padho-poochho, sahmati/asahmati, local demo, seekh, push update, force push, dhairya, resolve, nahi chalaya, galtiyan.`,
  can:[`Review feedback shaanti se sambhal sakte ho.`, `Squash/rebase ka local demo samjha sakte ho.`]},

{ i:8, icon:'clipboard', title:'Documentation and non-code contributions — docs, translations, triage',
  hook:`Contribution sirf code nahi: docs, translations, triage. **Asli data: flask docs/src/README par codespell 0 typos; par flask me contributing guide docs/contributing.rst me, fastapi me docs/en/docs/contributing.md (pichhle pages).** Maine kisi docs ya translation me yogdaan nahi kiya aur triage (issues ko label/reproduce) ka koi data nahi. **Ye page zyadatar meri rai hai, "verify karo".**`,
  points:[
    `**Analogy:** mandir ki safai aur sajaavat: bina mortar ke bhi seva.`,
    `**Docs (syllabus):** README/guide me galti, adhoore kadam, naye udaharan.`,
    `**Asli data:** flask ke docs/src/README par codespell: 0; yaani chhoti typo dhundhna mushkil; kadam adhoore ya purane udaharan zyada kaam ke (meri rai, data se hint).`,
    `**Translations:** fastapi jaise projects me docs/<lang> structure; **maine translation process nahi dekha, verify karo.**`,
    `**Fastapi ki activity (asli):** pichhle 12 mahine me 1,873 commits, 69 authors: bahut hissa automated/translation ho sakta, maine alag nahi kiya.`,
    `**Triage (theory):** issues ko reproduce karna, duplicate pehchaanna, missing info maangna. **Maine kisi repo me nahi kiya.**`,
    `**Docs PR ka dhaancha:** ek page, ek sudhar, "kyu" ek line me.`,
    `**Seekhne ka faayda:** docs padhte-padhte code samajh aata (meri rai).`,
    `**Credit:** docs contributor bhi contributor list me (project par nirbhar, verify karo).`,
    `**Kaun si docs:** jo tumhe khud padhte vakt atkaayein, wahi behtar.`,
    `**Nahi chalaya:** docs PR, translation, triage. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf comma/typo ke liye 10 PR.** (2) **Style guide na dekhna.** (3) **Auto-translate bina jaanch.** (4) **Triage me ruda behavior.** (5) **Mere 0-typo data ko docs ki poori sahi-pan maan lena.**`
  ],
  code:{demo:false, src:`# Real: codespell docs src README.md on a shallow clone of pallets/flask -> 0 findings
# Real: fastapi commits since 2025-11-27: 1873 by 69 authors (includes automated/translation work, not separated)
# Docs / translation / triage contributions: NOT made. Docs PR shape (my opinion): one page, one fix, one-line "why"`, note:NOTE},
  mistakes:[
    `**Sirf typo ke liye ek ke baad ek PR.** Maintainer ka samay.`,
    `**Auto-translate bina jaanch.** Galat anuvaad.`],
  quiz:[
    {q:`Flask par codespell ka nateeja?`, a:`**0 typos.**`},
    {q:`Docs me behtar kya?`, a:`**Wahan sudhar jahan tum khud atke (adhoore kadam, purane udaharan).**`}],
  recap:`Mandir analogy, docs, asli data, translations, fastapi activity, triage, docs PR, seekhne ka faayda, credit, kaun si docs, nahi chalaya, galtiyan.`,
  can:[`Docs/non-code contribution ke raaste bata sakte ho.`, `Typo-hunt ki seema bata sakte ho.`]},

{ i:9, icon:'cap', title:'Open source programs — GSoC, MLH Fellowship, Outreachy, LFX, Hacktoberfest, Summer of Bitcoin',
  hook:`Programs ki jaankari tareekh par nirbhar, isliye official page se padho. **Maine sirf GSoC ka official timeline page padha: 2026 cycle me contributor applications 16 se 31 March, community bonding 1-24 May, coding 25 May se, midterm deadline 10 July (standard projects), final week 17-24 August.** Page ke summary me alag tareekh (18 March - 2 April) bhi likhi thi; timeline wali ko maine zyada bharosemand maana. **MLH Fellowship, Outreachy, LFX, Summer of Bitcoin aur Hacktoberfest ke rules maine nahi padhe (Hacktoberfest ke page se sirf title aaya).** Agle saal ki tareekhein verify karo.`,
  points:[
    `**Analogy:** school ki scholarship: har ek ke apne form aur tareekhein.`,
    `**GSoC (official timeline page, padha):** 2026: apply 16-31 March; community bonding 1-24 May; coding 25 May se; midterm 10 July (standard); final 17-24 August (mentors 24-31 August).`,
    `**Page me conflict:** summary me 18 Mar - 2 Apr, timeline me 16-31 Mar; maine timeline ko zyada pakka maana. **Dobara dekho.**`,
    `**Extended projects:** page ke anusaar antim jama 2 November (mentor evaluation 9 November).`,
    `**Eligibility:** timeline page par nahi thi; alag Rules page; **maine nahi padha, verify karo.**`,
    `**MLH Fellowship, Outreachy, LFX, Summer of Bitcoin:** **maine inke official pages nahi padhe;** eligibility, stipend, tareekhein verify karo.`,
    `**Hacktoberfest:** October ka event; hacktoberfest.com ka page fetch me sirf title aaya, rules nahi; **rules (kitni PR, spam niyam) verify karo.**`,
    `**Taiyari (meri rai):** application se mahino pehle chhote contributions shuru; proposal likhna ek project par.`,
    `**Mentor se baat:** org ke chat/mailing list me, vinamrata se.`,
    `**Ek hi program par nirbhar nahi:** kai ke liye taiyari.`,
    `**Nahi chalaya:** kisi program me application, unki selection dar, stipend. **Verify karo.**`,
    `**Galtiyan:** (1) **Purani tareekh maan lena.** (2) **Application ke last din shuru.** (3) **Sirf program ke liye contribute.** (4) **Eligibility na dekhna.** (5) **Mere GSoC-2026 dates ko agle saal par laagu karna.**`
  ],
  code:{demo:false, src:`# Read (official GSoC timeline page, 2026 cycle; times 18:00 UTC):
# contributor applications Mar 16 - Mar 31 | community bonding May 1-24 | coding from May 25
# midterm (standard) Jul 10 | final work product Aug 17-24 | mentor evaluation Aug 24-31 | extended: Nov 2 / Nov 9
# page summary also said Mar 18 - Apr 2 (conflicts with the timeline) -> check again before relying on it
# NOT read: MLH Fellowship, Outreachy, LFX, Summer of Bitcoin, Hacktoberfest rules`, note:NOTE},
  mistakes:[
    `**Purani tareekh par bharosa.** Official page dobara dekho.`,
    `**Application ke aakhri din shuru.** Mahino pehle taiyari.`],
  quiz:[
    {q:`GSoC 2026 apply window (official timeline page)?`, a:`**16-31 March (summary me 18 Mar - 2 Apr bhi tha; timeline pakka maana).**`},
    {q:`Baaki programs ke baare me maine kya padha?`, a:`**Kuch nahi; MLH, Outreachy, LFX, Summer of Bitcoin, Hacktoberfest rules verify karo.**`}],
  recap:`Scholarship analogy, GSoC dates, page conflict, extended, eligibility, baaki programs, Hacktoberfest, taiyari, mentor, ek par nirbhar nahi, nahi chalaya, galtiyan.`,
  can:[`GSoC ki timeline official page se padh sakte ho.`, `Programs ki jaankari verify karne ka tareeka jaante ho.`]},
].map(t=>({...t,slug:S(t.title)}));
