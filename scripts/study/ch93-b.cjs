// Stage 6.4 · Chapter c6-4-5 Agile, Scrum & Working in a Team · topics 5-9
const NOTE = 'Asli maine: (1) velocity forecast Monte Carlo (10,000 run) 6 MAANE hue sprint-velocities [21,18,24,19,23,20] se: mean 20.83, sd 2.11, 200-point backlog par naive 9.6 sprints, simulated p50/p85/p95 = 10/10/11 (sprints ko independent maana). (2) Kanban toy sim (4000 din, arrival 0.9/din, 2 worker-din/din, exponential kaam, processor-sharing; sab MERE maane hue): WIP limit lagane par cycle time gira par lead time (backlog ki wait milakar) badha aur WIP 2 par throughput gira. Asli teams ka data nahi. Maine Jira, Linear, Trello ya GitHub Projects par koi board nahi banaya, koi planning poker nahi khela, koi asli code review/CI/TDD team me nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'calc', title:'Estimation — story points, planning poker, velocity',
  hook:`Estimation ka kaam sahi sankhya nahi, andaza lagana hai. **Asli toy simulation: 6 maane hue sprint-velocities [21,18,24,19,23,20] (mean 20.83, sd 2.11). 200-point backlog par seedha hisaab 9.6 sprints; 10,000 Monte Carlo runs me 10, 10, 11 sprints (50%, 85%, 95% ke andaza).** Ye maani hui sankhyayein hain aur maine sprints ko independent maana; asli teams me velocity aise nahi chalti. Planning poker maine khela nahi.`,
  points:[
    `**Analogy:** mausam ka andaza: "70% baarish" ek range hai, pakka waada nahi.`,
    `**Story points:** kaam ka relative size, ghante nahi (aam parichay, verify karo).`,
    `**Planning poker:** team ke log ek saath apna andaza kholte, fark par baat (maine khela nahi).`,
    `**Velocity:** ek sprint me kitne points pure hue; sirf team ke andar ka andaza (meri samajh).`,
    `**Mera sim:** velocities [21,18,24,19,23,20]: mean 20.83, sd 2.11.`,
    `**Seedha hisaab:** 200 / 20.83 = 9.6 sprints.`,
    `**Monte Carlo:** random velocity chun-chun kar jodte rahe jab tak 200 na ho: p50/p85/p95 = 10/10/11 sprints.`,
    `**Seekh:** ek sankhya ke bajaay range ("10-11 sprints") batana behtar (meri rai).`,
    `**Sim ki seema:** 6 maani hui sankhyayein, independent sprints, backlog fixed (asli me badalta).`,
    `**Scrum Guide:** story points ka zikr nahi; Developers sizing karte (padha).`,
    `**Nahi chalaya:** asli estimation, planning poker. **Verify karo.**`,
    `**Galtiyan:** (1) **Points ko ghanton me badalna.** (2) **Teams ki velocity ki tulna.** (3) **Ek sankhya ka waada.** (4) **Velocity ko performance maan lena.** (5) **Mere sim ko asli teams par saabit maan lena.**`
  ],
  code:{demo:false, src:`# My Monte Carlo (ASSUMED sample velocities; sprints assumed independent)
import random; random.seed(3)
vel=[21,18,24,19,23,20]; backlog=200
res=[]
for _ in range(10000):
    s=n=0
    while s<backlog: s+=random.choice(vel); n+=1
    res.append(n)
res.sort(); print(res[5000],res[8500],res[9500])   # 10 10 11 ; naive 200/20.83 = 9.6`, note:NOTE},
  mistakes:[
    `**Ek sankhya ka waada.** Mere sim me bhi 10 se 11 sprints ka range.`,
    `**Points ko ghanton me badalna.** Points relative size hain.`],
  quiz:[
    {q:`Mere sim me 200 points ke liye sprints?`, a:`**Naive 9.6; simulated p50/p85/p95 = 10/10/11 (maane hue data par).**`},
    {q:`Velocity kiska andaza?`, a:`**Ek team ke ek sprint ke pure points; teams me tulna nahi.**`}],
  recap:`Mausam analogy, story points, planning poker, velocity, mera sim, seedha hisaab, Monte Carlo, range, seema, guide, nahi chalaya, galtiyan.`,
  can:[`Velocity se andaza laga sakte ho.`, `Range me forecast bata sakte ho.`]},

{ i:6, icon:'columns', title:'Kanban — boards, WIP limits, flow',
  hook:`Kanban me kaam columns (To Do, Doing, Done) me dikhta, aur "Doing" par WIP limit lagta hai. **Mera toy sim (4000 din, meri maani distributions): bina limit cycle time 6.5 din; WIP 4 par cycle time 3.5, lekin lead time (backlog ki wait milakar) 42.4 din; WIP 2 par cycle 1.6, lead time 302.7 din aur throughput 0.89 se 0.78 par gira.** Yaani WIP limit cycle time ghatata par zyada kasne par line backlog me lag jaati. Ek anokhi baat: WIP 10 par cycle 7.1 aaya (bina limit se 6.5 zyada), jiska kaaran maine nahi nikaala.`,
  points:[
    `**Analogy:** dhaba ki seva: ek saath 20 order chaalu karoge to sab der se; 4 karoge to jaldi nikalte, par naye order bahar intezaar me.`,
    `**Board:** columns me kaam ke cards.`,
    `**WIP limit:** "Doing" me ek saath kitne kaam.`,
    `**Mera sim setup:** 0.9 naye kaam/din, 2 worker-din/din, har kaam ~2 din (exponential), capacity barabar baanti.`,
    `**Bina limit:** cycle 6.5, lead 6.5, throughput 0.898.`,
    `**WIP 10:** cycle 7.1, lead 9.6, throughput 0.901 (cycle bina limit se zyada: anokha, kaaran nahi nikaala).`,
    `**WIP 4:** cycle 3.5, lead 42.4, throughput 0.882, 62 kaam queue me.`,
    `**WIP 2:** cycle 1.6, lead 302.7, throughput 0.778, 502 kaam queue me.`,
    `**Seekh:** limit kaam ko jaldi nikaalta par bahut kasa to nayi maang ki line lambi (meri sim).`,
    `**Flow:** cycle time (shuru se khatam) aur lead time (maang se khatam) alag.`,
    `**Seema:** maane hue distributions, ek hi seed; asli teams me kaam ka aakar alag.`,
    `**Galtiyan:** (1) **WIP limit na lagana.** (2) **Bahut kasa limit.** (3) **Cycle aur lead time ek samajhna.** (4) **Mere sim ko asli saabit maan lena.** (5) **Anokhe WIP-10 nateeje ko ignore karna.**`
  ],
  code:{demo:false, src:`# My toy Kanban sim (assumed: arrival 0.9/day, 2 worker-days/day, exp(2) work, processor sharing)
WIP None : cycle 6.5  lead 6.5   throughput 0.898
WIP 10   : cycle 7.1  lead 9.6   throughput 0.901   # cycle > unlimited: unexplained
WIP 4    : cycle 3.5  lead 42.4  throughput 0.882   # 62 items waiting
WIP 2    : cycle 1.6  lead 302.7 throughput 0.778   # 502 items waiting
# Not real team data. cycle = start->done, lead = arrival->done`, note:NOTE},
  mistakes:[
    `**Bahut kasa WIP limit.** Mere sim me WIP 2 par lead time 302.7 din.`,
    `**Cycle aur lead time ek samajhna.** Mere WIP 4 me 3.5 vs 42.4.`],
  quiz:[
    {q:`Mere sim me WIP 2 par kya hua?`, a:`**Cycle 1.6 din par lead time 302.7 din aur throughput gira (maane hue model par).**`},
    {q:`Cycle aur lead time me fark?`, a:`**Cycle: kaam shuru se khatam; lead: maang aane se khatam.**`}],
  recap:`Dhaba analogy, board, WIP limit, sim setup, bina limit, WIP 10, WIP 4, WIP 2, seekh, flow, seema, galtiyan.`,
  can:[`WIP limit ka asar samjha sakte ho.`, `Cycle aur lead time alag kar sakte ho.`]},

{ i:7, icon:'tool', title:'Tools — Jira, Linear, Trello, GitHub Projects',
  hook:`Ye tools board, backlog aur sprint dikhane ke liye hain. **Maine inme se kisi par account/board nahi banaya, koi feature, kimat ya limit nahi padhi.** Isliye ye page jaankari kam, soch zyada hai. Meri rai: tool se pehle tareeka; chhoti team ke liye GitHub Projects/Trello jaise halke tool aaram se kaafi ho sakte (maine napa nahi).`,
  points:[
    `**Analogy:** register ya Excel: kaam ka hisaab rakhne ka zariya, kaam khud nahi.`,
    `**Jira:** badi companies me aam suna; maine use nahi kiya, features nahi padhe.`,
    `**Linear:** naya, tez issue-tracker ke roop me jaana jaata; maine nahi padha.`,
    `**Trello:** simple Kanban boards; maine nahi banaya.`,
    `**GitHub Projects:** repo ke issues/PRs se juda board (maine is page ke liye nahi chalaya; verify karo).`,
    `**Chunne ka tareeka (meri rai):** team ka size, code kahan, kya tool pehle se hai.`,
    `**Tool par nirbharta:** board se zyada zaroori roz ki baat-cheet.`,
    `**Cards ka sach:** board asli haalat dikhaye (purane cards saaf).`,
    `**Naukri me:** jo tool wahan ho seekh lo; ek seekha to baaki aasaan (meri rai).`,
    `**Mock sprint:** Practice page me muft tool (GitHub Projects ya Trello) par.`,
    `**Nahi chalaya:** koi tool. **Verify karo.**`,
    `**Galtiyan:** (1) **Tool ko Scrum samajhna.** (2) **Purane cards.** (3) **Zyada complex setup shuruat me.** (4) **Bina padhe tool ki kimat/limit maan lena.** (5) **Mere "aaram se kaafi" ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# I used none of these tools while writing this page (no features/prices/limits read)
# My opinion: pick by team size + where the code lives; keep the board honest (clean stale cards)
# For the practice sprint: GitHub Projects or Trello are free-to-start options to try (verify current plans)`, note:NOTE},
  mistakes:[
    `**Tool ko Scrum samajhna.** Tool sirf register hai.`,
    `**Purane cards.** Board asli haalat dikhaye.`],
  quiz:[
    {q:`Maine in tools me se kaun use kiya?`, a:`**Koi nahi.**`},
    {q:`Tool chunne ka tareeka?`, a:`**Team size, code kahan hai, pehle se kya tool hai (meri rai).**`}],
  recap:`Register analogy, Jira, Linear, Trello, GitHub Projects, chunne ka tareeka, nirbharta, cards ka sach, naukri, mock sprint, nahi chalaya, galtiyan.`,
  can:[`Tool chunne ke sawaal pooch sakte ho.`, `Board ko saaf rakh sakte ho.`]},

{ i:8, icon:'wrench', title:'Engineering practices — code review, CI/CD, TDD, pair programming, tech debt',
  hook:`Agile sirf meetings nahi, code ke achhe tareeke bhi hain. **Maine kisi team me inhe chalaya nahi;** asli sirf itna: pichhle page ki user story ke liye test pehle AC se likhe aur 4/4 pass hue (TDD jaisa, par maine test code ke baad likhe, isliye ise asli TDD na kahein). Open Source chapter me code review aur PR ki seekh (squash demo, commit size) yahan jodi ja sakti.`,
  points:[
    `**Analogy:** imaarat ka naksha, nirikshan aur marammat: sirf deewar uthana kaafi nahi.`,
    `**Code review:** doosra insaan dekhe; chhota PR aasaan (Open Source chapter ki seekh).`,
    `**CI/CD:** har push par tests/build apne aap; maine is page ke liye nahi chalaya.`,
    `**TDD:** pehle test, phir code. **Meri ek asli baat:** maine AC se tests likhe par code ke baad; isliye asli TDD nahi.`,
    `**Mera test result:** 4/4 pass (banner function).`,
    `**Pair programming:** do log ek saath; maine nahi kiya, faayda napa nahi.`,
    `**Tech debt:** jaldi ke liye chhoda hua kaam jo baad me mehnga padta; likh kar rakho.`,
    `**Definition of Done se jodo:** DoD me review aur tests.`,
    `**Chhoti shuruat:** pehle tests, phir review, phir CI (meri rai).`,
    `**Seema:** meri ek chhoti function ka test, asli team ka pipeline nahi.`,
    `**Nahi chalaya:** CI/CD, pair programming, asli review. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina tests ke "done".** (2) **Bade PR.** (3) **Tech debt ko chhupana.** (4) **Test baad me likhkar TDD kehna.** (5) **Mere ek test ko poori practice maan lena.**`
  ],
  code:{demo:false, src:`# Honest note: my 4 node:test tests were written AFTER the function (from the AC) -> not true TDD
node --test   # tests 4, pass 4, fail 0   (banner function from the user-story page)
# True TDD loop: write a failing test -> make it pass -> refactor
# CI/CD, pair programming, real code review: not run by me`, note:NOTE},
  mistakes:[
    `**Test baad me likhkar TDD kehna.** Maine bhi aisa kiya, isliye saaf likha.`,
    `**Tech debt ko chhupana.** Likh kar dikhao.`],
  quiz:[
    {q:`Mere tests TDD the?`, a:`**Nahi; code ke baad likhe the.**`},
    {q:`Tech debt kya?`, a:`**Jaldi ke liye chhoda hua kaam jo baad me mehnga padta.**`}],
  recap:`Naksha analogy, code review, CI/CD, TDD, mera test result, pair, tech debt, DoD, chhoti shuruat, seema, nahi chalaya, galtiyan.`,
  can:[`Chaar practices samjha sakte ho.`, `TDD aur test-baad me fark bata sakte ho.`]},

{ i:9, icon:'users', title:'Working with product, design and QA — communication and handoffs',
  hook:`Developer akela nahi kaam karta; product, design aur QA se baat-cheet roz ki hai. **Maine kisi asli team me ye nahi kiya; ye meri rai hai.** Teen cheezein: kaam ke saath saaf acceptance criteria (pichhle page ka mera 4-test example), design ke saath chhoti baat-cheet pehle, aur QA ko jaldi involve karna.`,
  points:[
    `**Analogy:** relay race: baton sahi haath me pahunche, gira na.`,
    `**Product:** kya aur kyu; sawaal poochho jab AC adhure.`,
    `**Design:** design aane se pehle kya mumkin hai bata do; bad me bada badlaav mehnga (meri rai).`,
    `**QA:** AC aur edge cases saath sochna; mera 498.5 edge test likhte waqt mila.`,
    `**Handoff:** link, screenshot, kya badla, kaise test karein (PR description jaisa, Open Source chapter).`,
    `**Seedhi baat:** chhota sawaal chat me, bada masla call par, phir likhit saar.`,
    `**Galti par:** blame nahi, kaise rokein.`,
    `**Sab ek team:** "meri zimmedari ye nahi" nahi, saajha lakshya.`,
    `**Asli team ka samay-data:** maine nahi napa.`,
    `**Nahi chalaya:** koi asli handoff. **Verify karo.**`,
    `**Galtiyan:** (1) **Chup rehkar ghalat samajh par kaam.** (2) **Design ko bina baat ke badalna.** (3) **QA ko aakhri me bulana.** (4) **Bina likhit saar ke.** (5) **Mere sujhaav ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# Handoff note shape (my opinion; no real team used it)
What changed: <...>   How to test: <steps>   Acceptance criteria covered: <AC1, AC2, AC3>
Known gaps / questions: <...>   Links: <PR, design, ticket>`, note:NOTE},
  mistakes:[
    `**Chup rehkar ghalat samajh par kaam.** Sawaal pehle poochho.`,
    `**QA ko aakhri me bulana.** Edge cases pehle sochne se bachat.`],
  quiz:[
    {q:`Handoff me kya?`, a:`**Kya badla, kaise test karein, AC, gaps, links.**`},
    {q:`QA ko kab?`, a:`**Jaldi, AC aur edge cases ke saath (meri rai).**`}],
  recap:`Relay analogy, product, design, QA, handoff, seedhi baat, galti par, ek team, asli data, nahi chalaya, galtiyan.`,
  can:[`Handoff note likh sakte ho.`, `Product/design/QA se sahi samay par baat kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
