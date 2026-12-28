// Stage 6.2 · Chapter c6-2-2 Behavioral Interviews · topics 4-7
const NOTE = 'Amazon ke 16 principles ki soochi maine aaj amazon.jobs/en/principles se tool se padhi (naam wahi jaise page par); unki wording/ginti badal sakti, verify karo. Google ke "Googleyness" par official page maine nahi padha, sirf third-party lekh dikhe, isliye wo meri samajh hai aur "verify karo". Behavioral jawab kaise parakhe jaate, kisi company ke asli round, maine NAHI napa. Ye career-guidance page hai, koi code-judge nahi; kahaniyan kalpanik.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'users', title:'Conflict question — show empathy, data-driven resolution, positive outcome',
  hook:`"Team me jhagda hua to kya kiya?" Yahan teen cheezein: samne wale ki baat samajhna (empathy), data ya tathya se hal, aur achha nateeja. **Is page par koi asli test nahi; meri rai/theory ("verify karo").** Ek sachcha chhota udaharan mere is project ke build se: maine do tarike me sawal ko data se saaf kiya (jaise do-sum bug 6 cases par chalakar), na ki sirf rai se.`,
  points:[
    `**Analogy:** do bhai ek hi roti par: lado mat, tarazu par taulo.`,
    `**Sachchi kahani chuno:** team me tareeke par asahmati (kaunsi library, kaun sa design). Vyaktigat ladai nahi.`,
    `**Empathy:** doosre ki baat dhyan se suni, uske kaaran samjhe. "Maine unki chinta poochhi."`,
    `**Data-driven:** rai ki jagah chhota test ya number. Jaise do tarike alag lag rahe ho to dono chalakar naap lo. (mera udaharan: O(n^2) vs O(n) timing, pichhle chapter me, ek run.)`,
    `**Positive outcome:** team ne ek raay ki ya samjhauta; rishta bhi bacha.`,
    `**STAR me:** S: do tareeke par asahmati; T: faisla lena; A: baat suni, chhota test kiya; R: ek chuna, team saath.`,
    `**Apni galti bhi manao:** agar tum galat the to bolo (mere do-sum bug ki tarah, apni galti).`,
    `**Kya na karein:** doosre ko bura bolna, "main sahi tha, wo galat". Interviewer ko tumhare saath kaam karna hai.`,
    `**Escalate kab:** jab baat se na bane to senior se poochhna; **kab, kya sahi, company par nirbhar, verify karo.**`,
    `**Fresher:** project team, hackathon, group assignment.`,
    `**Nahi chalaya:** asli interview me kaisa parakha jaata. **Verify karo.**`,
    `**Galtiyan:** (1) **Doosre par dosh.** (2) **Sirf "maine unhe samjhaya".** (3) **Result na batana.** (4) **Vyaktigat jhagda chunna.** (5) **Kalpanik kahani ko sachcha batana.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Conflict answer shape
# S: two teammates disagree on which approach to use
# T: I had to help the team decide
# A: I listened to each concern, we ran a small benchmark on the same input (data, not opinion)
# R: the team picked one approach and shipped on time; the relationship stayed good
# Use YOUR true story`, note:NOTE},
  mistakes:[
    `**Doosre ko bura bolna.** Interviewer tumhare saath kaam karna soch raha.`,
    `**Result na batana.** Nateeja aur rishta dono.`],
  quiz:[
    {q:`Conflict answer ke 3 ang?`, a:`**Empathy, data/tathya se hal, aur achha nateeja.**`},
    {q:`Data-driven ka matlab?`, a:`**Rai ki jagah chhota test ya number se faisla.**`}],
  recap:`Tarazu analogy, sachchi kahani, empathy, data-driven, positive outcome, STAR me, apni galti, kya na karein, escalate, fresher, nahi chalaya, galtiyan.`,
  can:[`Conflict ka jawab STAR me bana sakte ho.`, `Data se faisla dikha sakte ho.`]},

{ i:5, icon:'cap', title:'Amazon Leadership Principles — 16 principles, 2 stories per principle for Amazon',
  hook:`Amazon ke interview in principles par chalte (aam jaankari; kaise, verify karo). **Maine aaj amazon.jobs/en/principles se soochi padhi: 16 principles: Customer Obsession, Ownership, Invent and Simplify, Are Right A Lot, Learn and Be Curious, Hire and Develop the Best, Insist on the Highest Standards, Think Big, Bias for Action, Frugality, Earn Trust, Dive Deep, Have Backbone; Disagree and Commit, Deliver Results, Strive to be Earth's Best Employer, Success and Scale Bring Broad Responsibility.** Soochi badal sakti hai, official page dekho. Interview kaise chalta, maine nahi napa.`,
  points:[
    `**Analogy:** kisi parivar ke sanskaar: wahan ke log un par parakhe jaate.`,
    `**Asli soochi (amazon.jobs, aaj padhi):** 1 Customer Obsession, 2 Ownership, 3 Invent and Simplify, 4 Are Right A Lot, 5 Learn and Be Curious, 6 Hire and Develop the Best, 7 Insist on the Highest Standards, 8 Think Big, 9 Bias for Action, 10 Frugality, 11 Earn Trust, 12 Dive Deep, 13 Have Backbone; Disagree and Commit, 14 Deliver Results, 15 Strive to be Earth's Best Employer, 16 Success and Scale Bring Broad Responsibility.`,
    `**Ginti:** page par 16 (syllabus ke "16" se mel); **Amazon ye soochi badalta raha, naye principles jude, verify karo.**`,
    `**2 kahaniyan har principle ke liye (syllabus):** 16 x 2 = 32 kahaniyan zyada; practical me 5-8 kahaniyan kai principles par bandhna (meri rai).`,
    `**Fresher ke liye:** sabhi 16 par kahani zaroori nahi; kuch mazboot 5-6 (Ownership, Customer Obsession, Dive Deep, Bias for Action, Deliver Results, Learn and Be Curious) pehle. (meri rai, Amazon ne aisa nahi kaha)`,
    `**Mera udaharan (Dive Deep, kalpanik):** "Do-sum bug ko 6 edge cases chalakar pakda" jaisa sachcha chhota kaam.`,
    `**Mera udaharan (Ownership):** "Galat naap ko khud pakadkar dobara chalaya" (Failure page ka udaharan).`,
    `**Principle ke shabd bolne ki zaroorat nahi:** kahani me wahi vyavhaar dikhe (meri rai).`,
    `**Sankhya aur sach:** result me sach number; Amazon me data par zor (aam samajh, verify karo).`,
    `**Official page:** amazon.jobs ka leadership-principles page khud padho; wahi bharosemand.`,
    `**Nahi chalaya:** asli Amazon interview, kis principle par kitna dhyan, kaun sa round. **Verify karo.**`,
    `**Galtiyan:** (1) **Principles ratna, kahani nahi.** (2) **Sab 16 par jhoothi kahani.** (3) **Purani soochi par bharosa.** (4) **"Hum" bolna, "main" nahi.** (5) **Meri 5-6 ki chhoti soochi ko Amazon ka niyam maan lena.**`
  ],
  code:{demo:false, src:`# Read today from amazon.jobs/en/principles (via tool). The list can change; check the official page.
 1 Customer Obsession          2 Ownership                  3 Invent and Simplify
 4 Are Right, A Lot           5 Learn and Be Curious       6 Hire and Develop the Best
 7 Insist on the Highest Standards  8 Think Big            9 Bias for Action
10 Frugality                 11 Earn Trust                12 Dive Deep
13 Have Backbone; Disagree and Commit   14 Deliver Results
15 Strive to be Earth's Best Employer   16 Success and Scale Bring Broad Responsibility
# How Amazon interviews actually run: NOT tested`, note:NOTE},
  mistakes:[
    `**Principles ratna, kahani nahi.** Vyavhaar kahani se dikhe.`,
    `**Purani soochi par bharosa.** Official page dekho; soochi badli hai.`],
  quiz:[
    {q:`Amazon ke kitne principles (aaj ki soochi)?`, a:`**16, amazon.jobs ke page ke anusaar; official page dobara dekho.**`},
    {q:`Fresher kahaniyan kitni?`, a:`**5-8 sachchi kahaniyan kai principles par; 32 alag zaroori nahi (meri rai).**`}],
  recap:`Sanskaar analogy, asli soochi, ginti, 2 kahaniyan, fresher, udaharan Dive Deep, Ownership, shabd, sankhya, official page, nahi chalaya, galtiyan.`,
  can:[`Amazon ke 16 principles bata sakte ho (official page se mila kar).`, `Apni kahaniyan principles se jod sakte ho.`]},

{ i:6, icon:'search', title:'Google Googliness — comfort with ambiguity, intellectual curiosity, collaboration',
  hook:`"Googleyness" ke baare me maine koi official Google page nahi padha: search me sirf third-party lekh aur blog mile (jaise Exponent, Educative aadi), isliye **yahan jo likha hai meri samajh hai, "verify karo".** Ek chhoti baat: ek paywalled khabar ka sheershak dikha (The Information) jo ishara karta ki Google ne "culture fit" ke bajay iska tareeka badla; maine us khabar ko padha nahi, isliye usse kuch nahi maanta. Syllabus ke teen ansh (ambiguity, curiosity, collaboration) ko apni kahaniyon se jodo.`,
  points:[
    `**Analogy:** nayi gali me akele nikalna: naksha nahi, par ruchi aur saathi ke saath.`,
    `**Source ki baat:** official Google page maine nahi padha; third-party lekh hi mile. **Jo kuch is naam ke baare me kaha jaata, wo bhi alag-alag, verify karo.**`,
    `**Comfort with ambiguity (syllabus):** saaf nirdesh na ho to chhota prototype banana, sawal poochhna, aage badhna.`,
    `**Intellectual curiosity (syllabus):** kuch naya seekha jo kaam ka nahi tha par ruchi se, project me laaya.`,
    `**Collaboration (syllabus):** doosron ko aage badhana, credit baantna, madad maangna.`,
    `**Mera udaharan (ambiguity):** is project me "asli ATS" nahi chala sakta tha, to maine chhote asli tests banaye aur saaf likha kya nahi napa. (build ki baat, jawab ka namuna.)`,
    `**Mera udaharan (curiosity):** ek galat dava ("icons ATS tod dete") ko khud test karke jaancha, wo sach nahi nikla.`,
    `**Mera udaharan (collaboration):** (kalpanik) teammate ko code review me madad, credit poori team ko.`,
    `**Culture fit ka dhyan:** "main sab jaisa hoon" nahi; apni sachchi shakhsiyat (meri rai). **Google ke asli niyam verify karo.**`,
    `**STAR use karo:** har ansh ke liye ek chhoti sachchi kahani.`,
    `**Nahi chalaya:** asli Google interview, uska rubric. **Verify karo.**`,
    `**Galtiyan:** (1) **Third-party lekh ko Google ka niyam maan lena.** (2) **Naqli ruchi dikhana.** (3) **Credit khud lena.** (4) **Ambiguity par ghabrana dikhana.** (5) **Meri samajh ko pakka maan lena.**`
  ],
  code:{demo:false, src:`# No official Google source was read (only third-party articles appeared in search). My understanding, verify karo:
# ambiguity     -> unclear task: ask questions, build a small prototype, move forward
# curiosity     -> learned something extra and used it
# collaboration -> helped others, shared credit
# Tell each as a short true STAR story`, note:NOTE},
  mistakes:[
    `**Third-party lekh ko official niyam maanna.** Dhyan se, verify karo.`,
    `**Naqli ruchi.** Follow-up me pakda jaata.`],
  quiz:[
    {q:`Googleyness ka official source maine padha?`, a:`**Nahi; sirf third-party lekh mile, isliye meri samajh, verify karo.**`},
    {q:`3 ansh (syllabus)?`, a:`**Ambiguity me comfort, intellectual curiosity, collaboration.**`}],
  recap:`Nayi gali analogy, source ki baat, ambiguity, curiosity, collaboration, 3 udaharan, culture fit, STAR, nahi chalaya, galtiyan.`,
  can:[`Teeno ansh ke liye sachchi kahani soch sakte ho.`, `Source ki seema bata sakte ho.`]},

{ i:7, icon:'help', title:'Questions to ask the interviewer — team structure, tech stack, eng culture, growth',
  hook:`Interview ke ant me "Aapka koi sawal?" Yahan achhe sawal tumhari ruchi dikhate. **Koi asli test nahi, sab meri rai ("verify karo").** Meri ek sachchi seekh is chapter ke pichhle pages se: "pehle poochho, phir maano" (pair-programming page me do-sum udaharan). Syllabus ke chaar vishay: team structure, tech stack, eng culture, growth. Kaun sa sawal kab sahi, company par nirbhar.`,
  points:[
    `**Analogy:** naya ghar kiraye par lete samay mohalla aur padosi ke baare me poochhna.`,
    `**Team structure:** "Team me kitne log, fresher ko kaun guide karta?"`,
    `**Tech stack:** "Kaun si languages/tools, deployment kaise?" (meri earlier tests ki tarah, tech ke baare me asli jaankari)`,
    `**Eng culture:** "Code review kaise, testing, on-call?" Isse kaam ki aadat pata chalti.`,
    `**Growth:** "Pehle 3 mahine me kya sikhna hoga, fresher ke liye path?"`,
    `**Pehle research:** company ka blog/GitHub padho taaki sawal specific ho. (Portfolio chapter ki tarah, public kaam dekho.)`,
    `**Kya na poocho:** jo ek search se mil jaaye ("company kya karti?"), ya sirf salary/chutti (pehle round me, meri rai; salary ka alag page).`,
    `**2-3 sawal taiyar:** interview me jawab se alag naye sawal bhi ban sakte.`,
    `**Interviewer ke role se:** engineer se tech/culture, manager se growth, recruiter se process.`,
    `**Dhanyavaad aur follow-up:** ek chhota email (agle chapter me).`,
    `**Nahi chalaya:** kaun sa sawal achha impression deta, asli asar. **Verify karo.**`,
    `**Galtiyan:** (1) **"Koi sawal nahi."** (2) **Search se mil jane wale sawal.** (3) **Sirf salary/chutti.** (4) **Sab ek hi sawal sabse.** (5) **Meri rai ko asli niyam maan lena.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Questions I would prepare (match to the interviewer's role)
# Team:    How big is the team, who mentors a fresher?
# Stack:   Which languages and tools, how do you deploy?
# Culture: How does code review work, how do you test, is there on-call?
# Growth:  What would the first 3 months look like, what is the path for freshers?
# Skip: things a quick search answers`, note:NOTE},
  mistakes:[
    `**"Koi sawal nahi."** Ruchi nahi dikhti.`,
    `**Search se mil jane wala sawal.** Pehle research.`],
  quiz:[
    {q:`Interviewer se kaun se 4 vishay?`, a:`**Team structure, tech stack, eng culture, growth.**`},
    {q:`Kya na poochein?`, a:`**Jo search se mil jaaye, ya sirf salary/chutti (pehle round me).**`}],
  recap:`Naya ghar analogy, team, tech stack, culture, growth, pehle research, kya na poocho, 2-3 sawal, interviewer ka role, follow-up, nahi chalaya, galtiyan.`,
  can:[`Achhe sawal taiyar kar sakte ho.`, `Sawal ko interviewer ke role se mila sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
