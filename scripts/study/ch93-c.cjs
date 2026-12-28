// Stage 6.4 · Chapter c6-4-5 Agile, Scrum & Working in a Team · topics 10-14
const NOTE = 'Is hisse ke pages (deadlines, remote/async, practice, 2 interview) mostly yojana aur meri rai hain. Asli maine is chapter me: Scrum Guide 2020 padha (sprint <= 1 mahina; Daily 15 min; planning 8h/review 4h/retro 3h; teen artifacts + commitments); ek user story ke 4 node:test (4/4 pass); velocity Monte Carlo (maani hui velocities, 200 points: 9.6 naive, p50/p85/p95 = 10/10/11 sprints); Kanban toy sim (maani hui, WIP 2 par lead 302.7 din). Mock sprint, RFC, async update maine asli team ya project par nahi chalaye; capacity ka hisaab mera maana hua focus factor leta hai. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clock2', title:'Estimating, deadlines and saying no',
  hook:`Deadline par "haan" kehna aasaan, nibhana mushkil. **Mera toy sim (maani hui velocities [21,18,24,19,23,20], 200 points): seedha hisaab 9.6 sprints, par 10,000 simulated runs me 10 (50%), 10 (85%), 11 (95%) sprints.** Yaani "9.6" par waada karna jokhim bhara. Meri rai: range batao, maangein tolo, aur "nahi" ki jagah "ye karenge to wo nahi" ke vikalp do.`,
  points:[
    `**Analogy:** train ka time-table: "10 baje" nahi, "10 se 10:15 ke beech".`,
    `**Range me bolo:** "10 se 11 sprint" (mera sim).`,
    `**Naive hisaab chhota nikalta:** mere sim me 9.6 vs simulated 10-11.`,
    `**Buffer:** anjaan kaam ke liye jagah (meri rai).`,
    `**Maang badli?** kuch chhodo ya samay badhao: trade-off dikhao.`,
    `**"Nahi" kehna (meri rai):** "abhi X chal raha; Y lein to X der se. Kaun pehle?"`,
    `**Likhit:** tay hua trade-off email/ticket me.`,
    `**Freelancing page se mel:** wahan bhi fixed bid me ~66% runs 1000/h se kam (maane hue distributions).`,
    `**Seema:** dono sims maane hue; asli kaam me data khud napo.`,
    `**Seedhi baat:** jaldi bura khabar; deadline se pehle.`,
    `**Nahi chalaya:** koi asli deadline. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek sankhya ka waada.** (2) **Chup rehkar haan.** (3) **Bina trade-off ke "nahi".** (4) **Buffer na rakhna.** (5) **Mere sim ko asli sankhya maan lena.**`
  ],
  code:{demo:false, src:`# Same ASSUMED velocity sim as the estimation page
vel=[21,18,24,19,23,20]; backlog=200
# naive 200/20.83 = 9.6 sprints; simulated p50/p85/p95 = 10 / 10 / 11
# Say: "10 to 11 sprints" - and what we would drop to land earlier.
# Reply template (mine): "If we add <X>, <Y> moves to <date>. Which comes first?"`, note:NOTE},
  mistakes:[
    `**Ek sankhya ka waada.** Range aur jokhim batao.`,
    `**Bina trade-off ke "nahi".** Vikalp do.`],
  quiz:[
    {q:`Mere sim me naive aur simulated me fark?`, a:`**Naive 9.6 sprints; simulated p85/p95 10-11.**`},
    {q:`Nayi maang par?`, a:`**Trade-off dikhao: kya chhode ya samay badhe.**`}],
  recap:`Time-table analogy, range, naive chhota, buffer, maang badli, nahi kehna, likhit, freelancing mel, seema, bura khabar, nahi chalaya, galtiyan.`,
  can:[`Range me estimate bata sakte ho.`, `Trade-off ke saath na kehna jaante ho.`]},

{ i:11, icon:'scroll', title:'Remote and async collaboration — docs, RFCs, written updates',
  hook:`Remote team me sab ek saath online nahi hote, isliye likhit baat aur docs zaroori. **Maine kisi remote team me kaam nahi kiya aur kisi RFC ka asli review nahi dekha;** ye meri rai hai. Teen aadatein: likhit update (kya hua, agla kya, rukawat), chhota RFC (masla, vikalp, faisla) badi baat ke liye, aur jawab ka samay tay.`,
  points:[
    `**Analogy:** chitthi: padhne wala kabhi bhi padhe, samajh aa jaye.`,
    `**Likhit update:** Done / Next / Blocked (freelancing page jaisa).`,
    `**RFC:** masla, 2-3 vikalp, tumhari pasand, sawaal: pehle likho, phir baat.`,
    `**Docs:** README, runbook, faisle ka record: "kyu" bhi likho.`,
    `**Time zone:** jawab ka samay tay (jaise 24 ghante), turant nahi.`,
    `**Sawaal poochhna:** poora context ek message me (kya try kiya, kya error).`,
    `**Sync kab:** jab bahut ulajhan ya bhavna; phir likhit saar.`,
    `**Mera asli test:** nahi; maine koi remote workflow nahi chalaya.`,
    `**Seema:** meri rai ek chhoti sachchi team ka anubhav nahi.`,
    `**Over-documentation:** itna na likho ki koi padhe nahi.`,
    `**Nahi chalaya:** koi asli RFC/async team. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf call par faisla.** (2) **Adhoora sawaal.** (3) **Faisle ka "kyu" na likhna.** (4) **Jawab ka samay tay nahi.** (5) **Meri rai ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# Written update + tiny RFC shape (my opinion; not used in a real team)
Update: Done <...> | Next <...> | Blocked <...>
RFC: Problem -> Options (2-3, trade-offs) -> My recommendation -> Open questions -> Decision + date
# Reply-time expectation: agree it (e.g. within 24h) - not instant`, note:NOTE},
  mistakes:[
    `**Sirf call par faisla.** Likhit record na ho to bhool jaate.`,
    `**Adhoora sawaal.** Kya try kiya aur error saath do.`],
  quiz:[
    {q:`RFC ke hisse?`, a:`**Masla, vikalp, tumhari pasand, sawaal, faisla.**`},
    {q:`Maine remote team me kaam kiya?`, a:`**Nahi.**`}],
  recap:`Chitthi analogy, update, RFC, docs, time zone, sawaal, sync kab, mera test, seema, over-doc, nahi chalaya, galtiyan.`,
  can:[`Likhit update bana sakte ho.`, `Chhota RFC likh sakte ho.`]},

{ i:12, icon:'target', title:'Practice: run a mock 1-week sprint on a personal project — backlog, stories, board, retro',
  hook:`Ye practice aapko karni hai: apne project par 1 hafte ka sprint. **Maine asli sprint nahi chalaya;** neeche meri yojana aur capacity ka arithmetic (maana hua) hai. Guide ke hisaab se sprint "one month or less", to ek hafta valid hai. Retro me teen sawaal: kya achha, kya nahi, ek badlaav.`,
  points:[
    `**Analogy:** school ka hafta: somvar ko plan, roz check, shanivar ko sameeksha.`,
    `**1. Backlog:** 8-10 stories (user story + AC), jaise mere banner example.`,
    `**2. Planning:** capacity dekho; sirf utna lo jitna aa sake.`,
    `**Capacity ka maana hua hisaab:** 1 insaan x 5 din x 3 ghante focus = 15 ghante (3 ghante maane).`,
    `**3. Sprint goal:** ek wakya jo is hafte ka maqsad.`,
    `**4. Board:** To Do / Doing / Done; Doing me max 2 (WIP limit).`,
    `**5. Daily:** 15 min khud se: kal kya, aaj kya, rukawat.`,
    `**6. DoD:** tests pass, README update (mera example).`,
    `**7. Review:** kisi dost ko demo.`,
    `**8. Retro:** kya achha, kya nahi, ek badlaav; likh kar rakho.`,
    `**Nahi chalaya:** asli sprint, koi nateeja. **Verify karo.**`,
    `**Galtiyan:** (1) **Capacity se zyada kaam lena.** (2) **DoD na likhna.** (3) **Retro chhod dena.** (4) **Doing me 10 cards.** (5) **Is yojana ko chalaya hua sprint maan lena.**`
  ],
  code:{demo:false, src:`# 1-week mock sprint plan (my opinion; I have not run it)
Sprint goal: <one sentence>      Capacity: 1 person x 5 days x 3 focus hours = 15 h (3 h/day is ASSUMED)
Board: To Do | Doing (WIP max 2) | Done        DoD: tests green, README updated
Daily (15 min): yesterday / today / blocked     Review: demo to a friend
Retro: what went well / what didn't / one change for next sprint`, note:NOTE},
  mistakes:[
    `**Capacity se zyada kaam lena.** Pehle ghante gino.`,
    `**Retro chhod dena.** Sudhaar wahin se.`],
  quiz:[
    {q:`Retro ke teen sawaal?`, a:`**Kya achha, kya nahi, ek badlaav.**`},
    {q:`Maine sprint chalaya?`, a:`**Nahi; ye sirf yojana hai.**`}],
  recap:`School hafta analogy, backlog, planning, capacity, goal, board, daily, DoD, review, retro, nahi chalaya, galtiyan.`,
  can:[`1 hafte ka sprint plan bana sakte ho.`, `Retro likh sakte ho.`]},

{ i:13, icon:'help', title:'Interview: Explain Scrum and tell me about your experience working in a team',
  hook:`Ye sawal do hisse ka hai: Scrum samjhao aur apni team ka anubhav batao. **Mera tareeka, naapi hui cheez nahi.** Scrum ke facts maine official Scrum Guide 2020 se padhe: ek Scrum Master, ek Product Owner, Developers; sprint ek mahine ya kam; events planning, daily scrum, review, retro; artifacts aur unke commitments. **Team ka anubhav aapka apna hona chahiye; maine koi asli team me kaam nahi kiya.**`,
  points:[
    `**Analogy:** cricket match ka commentary: niyam aur apna khel dono.`,
    `**Scrum 30 second me:** "Ek framework: chhote sprints (max 1 mahina), team me Scrum Master, Product Owner, Developers; sprint me planning, daily scrum, review, retro."`,
    `**Artifacts (guide):** Product Backlog (goal), Sprint Backlog (goal), Increment (Definition of Done).`,
    `**Timeboxes (1-month sprint, guide):** daily 15 min; planning 8h, review 4h, retro 3h max.`,
    `**Team ka anubhav (STAR):** situation, tumhari zimmedari, kya kiya, natija, seekh.`,
    `**Agar team anubhav nahi:** college/personal project ka sachcha anubhav ya mera mock sprint (jab tum karo).`,
    `**Seekh dikhao:** ek asli galti (meri tarah: test baad me likhne ko TDD na kehna).`,
    `**Sach:** guide ke shabd galat na bolo; jo jaante ho wahi.`,
    `**Seedhe bolo:** "Maine Scrum team me kaam nahi kiya, par mock sprint chalaya".`,
    `**Chhota:** 1-2 minute (meri rai).`,
    `**Nahi chalaya:** koi asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Rate hue shabd bina matlab.** (2) **Jhoothi team ki kahani.** (3) **Guide se alag timebox bolna.** (4) **Tool ko Scrum bolna.** (5) **Mere jawab ko tumhari kahani maan lena.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured). Scrum facts are from Scrum Guide 2020 (read).
"Scrum is a framework with short Sprints (one month or less). The Scrum Team has one Scrum Master,
 one Product Owner and Developers. Events: Sprint Planning, Daily Scrum (15 min), Review, Retrospective.
 Artifacts: Product Backlog, Sprint Backlog, Increment - with commitments Product Goal, Sprint Goal, Definition of Done."
+ YOUR real team story (STAR) - or honestly: "I haven't worked in a Scrum team; I ran a mock sprint on <project>"`, note:NOTE},
  mistakes:[
    `**Jhoothi team ki kahani.** Interviewer follow-up poochh lega.`,
    `**Tool ko Scrum bolna.** Jira Scrum nahi hai.`],
  quiz:[
    {q:`Scrum ke teen artifacts?`, a:`**Product Backlog, Sprint Backlog, Increment.**`},
    {q:`Team anubhav na ho to?`, a:`**Saaf bolo, college/personal ya mock sprint ka sachcha anubhav batao.**`}],
  recap:`Commentary analogy, 30 second, artifacts, timeboxes, STAR, anubhav nahi, seekh, sach, seedhe bolo, chhota, nahi chalaya, galtiyan.`,
  can:[`Scrum 30 second me samjha sakte ho.`, `Team anubhav ki sachchi kahani bana sakte ho.`]},

{ i:14, icon:'swap', title:'Interview: What is the difference between Scrum and Kanban?',
  hook:`Ye sawal common hai. **Mera tareeka, naapi hui cheez nahi.** Scrum: tay lambai ke sprints (guide: max 1 mahina), tay roles aur events, sprint ka goal. Kanban: lagataar flow, WIP limit, koi tay sprint nahi. **Mere toy Kanban sim (maane hue distributions) me WIP 4 par cycle time 6.5 se 3.5 din hua par lead time 42.4 din ho gaya, aur WIP 2 par throughput 0.89 se 0.78 par gira:** WIP limit ke fayde aur seema dono dikhe. Ye interview ka saboot nahi, sirf meri soch.`,
  points:[
    `**Analogy:** Scrum = tay time-table wali class; Kanban = dhaba jahan order aate hi bante.`,
    `**Scrum:** sprint (<= 1 mahina), Scrum Master/PO/Developers, planning/daily/review/retro, Sprint Goal (guide).`,
    `**Kanban:** board, WIP limit, flow; badlaav kabhi bhi.`,
    `**Cadence:** Scrum me fixed; Kanban me nahi (aam parichay).`,
    `**Roles:** Scrum me tay; Kanban me zaroori nahi (aam parichay, verify karo).`,
    `**WIP limit:** Kanban ka kendra; Scrum me sprint ki seema se (meri samajh).`,
    `**Mera sim:** WIP 4: cycle 3.5, lead 42.4; WIP 2: throughput 0.778.`,
    `**Kab konsa (meri rai):** planned kaam par Scrum; aate-jaate (support) kaam par Kanban.`,
    `**Scrumban:** dono ka mel (naam suna, maine nahi padha).`,
    `**Sach:** "dono dekhe, ek hi chalaya" ho to wahi batao.`,
    `**Nahi chalaya:** koi asli team. **Verify karo.**`,
    `**Galtiyan:** (1) **Kanban me roles/events ko Scrum jaisa batana.** (2) **Ek ko "behtar" kehna bina sandarbh.** (3) **WIP limit ke nuksaan na batana.** (4) **Sim ko asli saabit maan lena.** (5) **Jhooth.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured)
Scrum : fixed-length sprints (<= 1 month, Scrum Guide 2020), defined roles + events, Sprint Goal
Kanban: continuous flow, visualise work, limit WIP, improve flow
# My toy Kanban sim (assumed numbers): no limit cycle 6.5 d | WIP 4 cycle 3.5 d, lead 42.4 d | WIP 2 throughput 0.778
# Tell the interviewer which one YOU have actually used.`, note:NOTE},
  mistakes:[
    `**Ek ko hamesha behtar kehna.** Kaam ke prakar par depend.`,
    `**WIP limit ke nuksaan na batana.** Mere sim me WIP 2 par lead time 302.7 din.`],
  quiz:[
    {q:`Scrum aur Kanban ka mukhya fark?`, a:`**Scrum: tay sprints/roles/events; Kanban: lagataar flow aur WIP limit.**`},
    {q:`Mere sim me WIP 4 par?`, a:`**Cycle 3.5 din par lead time 42.4 din (maane hue model par).**`}],
  recap:`Time-table analogy, Scrum, Kanban, cadence, roles, WIP limit, mera sim, kab konsa, Scrumban, sach, nahi chalaya, galtiyan.`,
  can:[`Scrum aur Kanban ka fark bata sakte ho.`, `WIP limit ke fayde aur seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
