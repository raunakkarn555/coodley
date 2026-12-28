// Stage 6.4 · Chapter c6-4-5 Agile, Scrum & Working in a Team · topics 0-4
const NOTE = 'Asli maine: official Scrum Guide 2020 (scrumguides.org) padha: sprint "one month or less", accountabilities (Scrum Master, Product Owner, Developers), events, artifacts + commitments (Product Goal, Sprint Goal, Definition of Done), timeboxes (Daily 15 min; planning 8h, review 4h, retro 3h for 1-month sprint), team "typically 10 or fewer"; guide me story points, user stories, Jira ka zikr nahi. Plus: ek user story ke 4 asli node:test (4/4 pass, AC se likhe) aur Kanban/velocity toy sims (meri maani distributions, asli teams ka data nahi). Maine koi asli team, sprint, Jira ya standup nahi chalaya; "Agile vs Waterfall" ke kisi percentage ka data nahi. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'rotate', title:'Waterfall vs Agile — why teams iterate',
  hook:`Waterfall me kaam seedhi line me: requirements, design, code, test, release. Agile me chhote-chhote tukdon me baar-baar. **Maine koi percentage ya data nahi dekha ki kaun sa behtar chalta;** ye meri samajh hai. Kaaran jo log dete: requirements badalti, aur jaldi feedback sasta padta. Waterfall bura nahi: jahan requirements pakki aur badlaav mehnga (jaise kuch hardware/regulated kaam), wahan chalta hai (meri rai, verify karo).`,
  points:[
    `**Analogy:** waterfall = poori shaadi ka menu ek baar tay; agile = har din chakhkar badalna.`,
    `**Waterfall:** phase ek ke baad ek; galti late pakdi jaye to mehngi.`,
    `**Agile:** chhote cycle, har cycle me kuch chalne layak, feedback.`,
    `**Kyu iterate (meri rai):** pehle se sab pata nahi hota; chhota kadam, jaldi seekh.`,
    `**Agile Manifesto:** 2001 ka ek bayaan (maine padha nahi is page ke liye, verify karo); Scrum aur Kanban uske tareeke hain, wahi nahi.`,
    `**Scrum Guide 2020 (padha):** sprint "one month or less"; ye kisi "Agile vs Waterfall" ke data ki baat nahi karta.`,
    `**Waterfall kab theek:** requirements pakki, badlaav mehnga (meri rai).`,
    `**Agile ki seema:** bina anushasan ke "bas meetings"; documentation poori chhod dena sahi nahi.`,
    `**Mixed:** kai companies dono ka mel (meri rai, napa nahi).`,
    `**Naukri me:** "hum Agile/Scrum use karte" aam; asli tareeka team par.`,
    `**Nahi chalaya:** koi asli team/project. **Verify karo.**`,
    `**Galtiyan:** (1) **Waterfall ko hamesha bura kehna.** (2) **Agile = koi plan nahi.** (3) **Naam bina samajh ke.** (4) **Data bina "agile jeeta" kehna.** (5) **Meri rai ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# My opinion, no data
Waterfall: requirements -> design -> build -> test -> release   (feedback arrives late)
Agile:     [plan -> build -> test -> review] x many short cycles   (feedback each cycle)
# Scrum Guide 2020 (read): Sprint = fixed length, one month or less
# I have no measurements comparing the two.`, note:NOTE},
  mistakes:[
    `**Waterfall ko hamesha bura kehna.** Badlaav mehnga ho to kabhi theek.`,
    `**Agile ka matlab bina plan.** Chhote cycle me bhi planning hoti.`],
  quiz:[
    {q:`Agile me log kyu iterate karte?`, a:`**Jaldi feedback, kyunki pehle se sab pata nahi hota (meri rai).**`},
    {q:`Sprint ki max lambai (Scrum Guide 2020)?`, a:`**Ek mahina ya kam.**`}],
  recap:`Menu analogy, waterfall, agile, kyu iterate, manifesto, guide, kab waterfall, seema, mixed, naukri, nahi chalaya, galtiyan.`,
  can:[`Waterfall aur Agile ka fark bata sakte ho.`, `Dono ki seema samjha sakte ho.`]},

{ i:1, icon:'users', title:'Scrum framework — roles (Product Owner, Scrum Master, Developers)',
  hook:`Scrum ek chhota framework hai. **Official Scrum Guide 2020 (maine padha): ek Scrum Team = ek Scrum Master, ek Product Owner aur Developers; team "typically 10 or fewer people".** Guide inhe "accountabilities" kehta hai. Product Owner product ki value, Scrum Master Scrum ko sahi chalane me madad, Developers kaam banate. Asli team me ye kaise chalta, maine nahi dekha.`,
  points:[
    `**Analogy:** cricket team: captain (PO ki tarah dishaa), coach (SM), khiladi (Developers).`,
    `**Scrum Team (guide):** ek SM, ek PO, Developers; typically 10 ya kam.`,
    `**Product Owner:** Product Backlog ka dhyan, kya pehle banega tay karna (meri samajh; guide ke shabd verify karo).`,
    `**Scrum Master:** team ko Scrum samajhne aur chalane me madad; boss nahi (meri samajh).`,
    `**Developers:** jo kaam ka asli Increment banate (sirf coders nahi, design/test bhi, meri samajh).`,
    `**Guide ka shabd:** "accountabilities" (roles nahi); 2020 version me naam badla (verify karo).`,
    `**Ek team, ek PO:** guide ke hisaab se ek PO.`,
    `**Syllabus ke "Developers":** Scrum me alag "tester" role nahi (guide me Developers).`,
    `**Naukri me:** titles alag ho sakte; kaam wahi.`,
    `**Seema:** asli team me kaise chalta, maine nahi dekha.`,
    `**Nahi chalaya:** koi asli Scrum team. **Verify karo.**`,
    `**Galtiyan:** (1) **SM ko manager samajhna.** (2) **PO ko sirf "meeting wala".** (3) **Sirf coders ko Developers.** (4) **Purani (2020 se pehle) bhasha ko aaj ki maan lena.** (5) **Meri samajh ko guide maan lena.**`
  ],
  code:{demo:false, src:`# Scrum Guide 2020 (read at scrumguides.org): one Scrum Team = one Scrum Master, one Product Owner, Developers
#   typically 10 or fewer people. The guide calls these accountabilities.
# Role descriptions below are my own understanding - check the guide text
PO: orders the Product Backlog   SM: helps the team use Scrum   Developers: build the Increment`, note:NOTE},
  mistakes:[
    `**SM ko manager samajhna.** Guide me wo team ki madad karne wala hai.`,
    `**Sirf coders ko Developers.** Guide me jo Increment banate sab.`],
  quiz:[
    {q:`Scrum Team me kaun?`, a:`**Ek Scrum Master, ek Product Owner, Developers (typically 10 ya kam).**`},
    {q:`Guide "roles" bolta hai?`, a:`**Nahi, "accountabilities".**`}],
  recap:`Cricket analogy, scrum team, PO, SM, Developers, accountabilities, ek PO, tester nahi, naukri, seema, nahi chalaya, galtiyan.`,
  can:[`Teen roles samjha sakte ho.`, `Guide ke shabd yaad rakh sakte ho.`]},

{ i:2, icon:'clock', title:'Scrum events — sprint planning, daily standup, review, retrospective',
  hook:`Scrum me Sprint ek container hai, usme planning, daily scrum, review aur retrospective. **Official Scrum Guide 2020 se (padha): sprint "one month or less"; Daily Scrum 15 minute; ek mahine ke sprint me planning max 8 ghante, review max 4 ghante, retrospective max 3 ghante.** Chhote sprint me chhote. Guide "daily standup" nahi, "Daily Scrum" kehta hai.`,
  points:[
    `**Analogy:** hafte ka ghar ka plan: ravivaar ko tay, roz subah 15 min, antim me dekho, phir sudhaar.`,
    `**Sprint:** fixed length, ek mahine ya kam; ek khatam, doosra turant.`,
    `**Sprint Planning:** kya karenge aur kaise; 1-month sprint me max 8 ghante (guide).`,
    `**Daily Scrum:** 15 minute (guide); Developers ke liye plan.`,
    `**Sprint Review:** kaam dikhao, feedback; max 4 ghante (guide).`,
    `**Sprint Retrospective:** team ka kaam karne ka tareeka sudharna; max 3 ghante (guide).`,
    `**Chhota sprint:** timebox chhota (guide ke hisaab se aam niyam; exact ratios verify karo).`,
    `**Guide me inconsistency:** page ek jagah "five events" (Sprint + 4), ek jagah "four formal events within Sprint" jaisa likha hai; sirf shabdon ka fark.`,
    `**Backlog Refinement:** 2020 guide me alag event nahi, ek chalta kaam (meri samajh, verify karo).`,
    `**Standup ka naam:** log "standup" kehte; guide ka naam Daily Scrum.`,
    `**Nahi chalaya:** koi asli sprint. **Verify karo.**`,
    `**Galtiyan:** (1) **Daily Scrum ko status-report banana.** (2) **Retro chhod dena.** (3) **Timebox ignore.** (4) **Sprint beech me lamba karna.** (5) **Meri yaad ko guide maan lena.**`
  ],
  code:{demo:false, src:`# From the Scrum Guide 2020 (read), for a ONE-MONTH sprint:
Sprint            : <= 1 month, fixed length
Sprint Planning   : max 8 hours
Daily Scrum       : 15 minutes
Sprint Review     : max 4 hours
Retrospective     : max 3 hours
# Shorter sprints -> shorter events (check the guide for exact wording)`, note:NOTE},
  mistakes:[
    `**Daily Scrum ko status-report banana.** Ye Developers ka apna plan hai.`,
    `**Retro chhod dena.** Sudhaar ka mauka wahi.`],
  quiz:[
    {q:`Daily Scrum kitne minute?`, a:`**15 minute (Scrum Guide 2020).**`},
    {q:`1-month sprint me retro ki max?`, a:`**3 ghante.**`}],
  recap:`Ghar plan analogy, sprint, planning, daily, review, retro, chhota sprint, inconsistency, refinement, standup naam, nahi chalaya, galtiyan.`,
  can:[`Chaaron events ke naam aur timebox bata sakte ho.`, `Daily Scrum aur standup ka fark jaante ho.`]},

{ i:3, icon:'layers', title:'Artifacts — product backlog, sprint backlog, increment, definition of done',
  hook:`Scrum ke teen artifacts: Product Backlog, Sprint Backlog, Increment. **Scrum Guide 2020 (padha): har ek ka ek commitment: Product Backlog ka Product Goal, Sprint Backlog ka Sprint Goal, Increment ka Definition of Done.** Matlab "done" ka matlab pehle se likha hona chahiye.`,
  points:[
    `**Analogy:** shaadi ki to-do list (backlog), is hafte ki list (sprint backlog), jo kaam pura hua (increment).`,
    `**Product Backlog:** product ke liye baaki kaam ki order wali list; commitment: Product Goal (guide).`,
    `**Sprint Backlog:** is sprint ke liye chune kaam + plan; commitment: Sprint Goal (guide).`,
    `**Increment:** kaam ka chalne layak tukda; commitment: Definition of Done (guide).`,
    `**Definition of Done (meri example):** code review hua, tests pass, deploy-ready, docs update.`,
    `**Kyu likhna:** "done" ka matlab sab ka ek ho; warna "mera done" alag.`,
    `**Backlog ordering:** PO tay karta (meri samajh).`,
    `**Backlog badalta rahta:** zinda list, ek baar ki nahi.`,
    `**Burndown:** guide forecasting ke liye "burn-downs, burn-ups, cumulative flows" jaise tareeke ka zikr karta (padha).`,
    `**Seema:** mere example DoD asli team ka nahi.`,
    `**Nahi chalaya:** koi asli backlog. **Verify karo.**`,
    `**Galtiyan:** (1) **DoD na likhna.** (2) **Backlog ek baar likhkar chhod dena.** (3) **Sprint beech me goal badalna.** (4) **Adhoora kaam "done" ginna.** (5) **Mere DoD ko standard maan lena.**`
  ],
  code:{demo:false, src:`# Scrum Guide 2020 (read): artifact -> commitment
Product Backlog -> Product Goal
Sprint Backlog  -> Sprint Goal
Increment       -> Definition of Done
# My example DoD (not a standard): reviewed, tests green, deployable, docs updated`, note:NOTE},
  mistakes:[
    `**DoD na likhna.** "Done" ka matlab sab ke liye alag ho jata.`,
    `**Adhoora kaam "done" ginna.** DoD pura ho tabhi.`],
  quiz:[
    {q:`Increment ka commitment?`, a:`**Definition of Done.**`},
    {q:`Sprint Backlog ka commitment?`, a:`**Sprint Goal.**`}],
  recap:`To-do analogy, product backlog, sprint backlog, increment, DoD example, kyu likhna, ordering, zinda list, burndown, seema, nahi chalaya, galtiyan.`,
  can:[`Teen artifacts aur commitments bata sakte ho.`, `Apna DoD likh sakte ho.`]},

{ i:4, icon:'clipboard', title:'User stories, acceptance criteria and INVEST',
  hook:`User story: "As a <user> I want <cheez> so that <fayda>". Acceptance criteria batate ki kab kaam pura. **Asli test: maine ek story likhi (free-shipping banner, Rs 499 threshold) aur uske AC se 4 node:test: threshold par "Free shipping", 400 par "Add Rs 99 more", galat input par error, aur meri extra edge (498.5): 4/4 pass.** Scrum Guide 2020 user story ka zikr nahi karta; ye XP/Agile ka tareeka hai.`,
  points:[
    `**Analogy:** order slip: kisne, kya, kyu, aur kab "theek" maanenge.`,
    `**Story (meri example):** As a student I want a free-shipping banner so that I know when I qualify.`,
    `**AC1:** total >= 499 -> "Free shipping". **AC2:** neeche -> "Add Rs X more". **AC3:** negative/non-number -> error.`,
    `**Mera asli test:** node:test se 4 tests, sab pass (AC1, AC2, AC3, aur edge 498.5 -> "Add Rs 0.5 more").`,
    `**Edge mera hi socha:** AC me nahi tha; test likhte samay mila (decimal total).`,
    `**INVEST:** Independent, Negotiable, Valuable, Estimable, Small, Testable (aam parichay, verify karo).`,
    `**Small/Testable:** meri story ek din me, aur har AC ke test.`,
    `**Guide ka zikr:** Scrum Guide 2020 me user story nahi, "Product Backlog items" (padha).`,
    `**Story sirf shuruat:** baat-cheet ka tarika, poora spec nahi (meri samajh).`,
    `**Seema:** ek chhoti story; badi/ambiguous stories par maine nahi test kiya.`,
    `**Nahi chalaya:** asli team ki story. **Verify karo.**`,
    `**Galtiyan:** (1) **AC ke bina story.** (2) **Bahut badi story.** (3) **Technical task ko story bataana (jaise "DB banao").** (4) **Edge cases na sochna.** (5) **Is ek story ko poora INVEST saabit maan lena.**`
  ],
  code:{demo:false, src:`// My real test (node --test): 4 tests, 4 pass
function banner(total){ if (typeof total!=='number' || Number.isNaN(total) || total<0) throw new Error('invalid total');
  return total>=499 ? 'Free shipping' : 'Add Rs ' + (499-total) + ' more'; }
// AC1 banner(499) === 'Free shipping'; AC2 banner(400) === 'Add Rs 99 more'
// AC3 throws for -1, 'x', NaN; extra edge (mine): banner(498.5) === 'Add Rs 0.5 more'`, note:NOTE},
  mistakes:[
    `**AC ke bina story.** Pura kab hoga, pata nahi.`,
    `**Edge cases na sochna.** Test likhte hue mera 498.5 mila.`],
  quiz:[
    {q:`Mere story ke tests ka nateeja?`, a:`**4/4 pass (node:test).**`},
    {q:`Scrum Guide 2020 me user story?`, a:`**Nahi; wo "Product Backlog items" kehta hai.**`}],
  recap:`Order slip analogy, story, AC, mera test, edge, INVEST, small/testable, guide zikr, story shuruat, seema, nahi chalaya, galtiyan.`,
  can:[`User story aur AC likh sakte ho.`, `AC se test bana sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
