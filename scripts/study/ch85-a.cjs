// Stage 6.2 · Chapter c6-2-2 Behavioral Interviews · topics 0-3
const NOTE = 'Behavioral interview kaisi chalti hai aur kaunsa jawab kaam karta, ye maine NAHI napa: ye meri rai/theory hai, "verify karo". Sirf chhote asli kaam: mere apne 2 sample jawab aur ek pitch par word-count toy script (STAR keywords ginne wala, interviewer nahi), aur bolne ki gati ka ANDAZA (130-160 words/minute, maine kisi insaan ko nahi napa). "Asha" aur uski kahaniyan KALPANIK. Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'target', title:'STAR method — Situation, Task, Action, Result — structure every answer',
  hook:`STAR ek dhaancha hai: Situation, Task, Action, Result. Maine apne do kalpanik jawab par ek toy script (sirf shabd ginta, interviewer nahi) chalayi: **achha jawab: 75 shabd, 2 number, "Result" shabd haan, action verb haan, ~35 second bolne me (130 words/minute ke andaze par); kamzor jawab: 27 shabd, 0 number, result nahi, action verb nahi, ~12 second.** Ye mere likhe udaharan hain, koi study nahi. Bolne ki gati insaan par nirbhar, maine nahi napi.`,
  points:[
    `**Analogy:** chitthi ka format: kisko, kya baat, kya kiya, kya nateeja. Bina dhaanche ki chitthi bhatak jaati.`,
    `**S (Situation):** sandarbh ek-do vaakya: kahan, kab, kaun.`,
    `**T (Task):** tumhari zimmedari kya thi (team ki nahi, apni).`,
    `**A (Action):** tumne kya kiya, kaise. Sabse lamba hissa. "Main" se bolo, "hum" me chhupo mat (meri rai).`,
    `**R (Result):** nateeja, sankhya ho to behtar; aur kya seekha.`,
    `**Mera toy check (asli script):** achha jawab (Situation/Task/Action/Result/Seekh): 75 shabd, 2 numbers, "I" 4 baar, "result" shabd haan, action verb haan. Kamzor: 27 shabd, 0 numbers, "we" 2 baar, result nahi.`,
    `**Samay (andaza):** 130 words/minute par 75 shabd ~35 s; 160 par ~28 s. **Insaan ki gati alag; maine nahi napa.** Zyadatar jawab 1-2 minute ke ho (meri rai, verify karo).`,
    `**Seekh:** toy sirf shabd ginta, jawab ki quality nahi; achha dikhne wala jawab bhi jhootha ho sakta. Sach kahaniyan hi.`,
    `**Kahani pehle taiyar:** 4-5 kahaniyan (project, team, galti, mushkil) jo kai sawalon me bandh jaayein.`,
    `**Fresher ke liye:** college project, internship, club, hackathon se bhi kahaniyan chalti (meri rai).`,
    `**Nahi chalaya:** asli interviewer, scoring rubrics, kaunsa dhaancha kitna pasand. **Verify karo.**`,
    `**Galtiyan:** (1) **Situation me 2 minute.** (2) **Result chhodna.** (3) **"Hum" ke peeche chhupna.** (4) **Jhooth ya badhaa-chadha kar.** (5) **Mere toy ginti ko jawab ki quality ka naap maan lena.**`
  ],
  code:{demo:false, src:`# My own word-count toy over two made-up answers (not an interviewer, not a study)
# good: words 75, numbers 2, "I" 4, has "result" yes, action verb yes, ~35 s at an ASSUMED 130 words/min
# weak: words 27, numbers 0, "we" 2, result no, action verb no, ~12 s
# S: final-year project, login bug two days before demo
# T: I owned the backend
# A: reproduced with a failing test, fixed timezone bug, added 4 tests
# R: demo ran without errors; learned: write the failing test first`, note:NOTE},
  mistakes:[
    `**Situation me hi 2 minute.** Action aur Result ke liye jagah chhodo.`,
    `**Result na batana.** Kahani adhuri lagti hai.`],
  quiz:[
    {q:`STAR ka sabse bada hissa?`, a:`**Action: tumne kya aur kaise kiya.**`},
    {q:`Mera toy script kya naapta?`, a:`**Sirf shabd, numbers aur kuch keywords; jawab ki asli quality nahi.**`}],
  recap:`Chitthi analogy, S, T, A, R, toy check, samay andaza, seekh, kahani pehle taiyar, fresher, nahi chalaya, galtiyan.`,
  can:[`Kisi bhi sawal ka jawab STAR me bana sakte ho.`, `Toy check ki seema bata sakte ho.`]},

{ i:1, icon:'smile', title:'Tell me about yourself — 60-second pitch: background → skills → what you want',
  hook:`"Apne baare me batao" aksar pehla sawal hota. 60 second ka pitch: background, skills, aap kya chahte ho. Mera kalpanik pitch (Asha) **78 shabd; 130 words/minute (ek andaza) par ~36 s, 160 par ~29 s.** Yaani 60 second me ~130-160 shabd aate (meri anuman gati, kisi insaan par nahi napa). **Zyada lamba hone ka asli nuksaan maine nahi napa, verify karo.**`,
  points:[
    `**Analogy:** apna visiting card bolkar: kaun, kya aata, kya chahiye.`,
    `**Dhaancha (syllabus):** background -> skills -> what you want.`,
    `**Background:** "final-year B.Tech CSE student". Ek line.`,
    `**Skills:** 2-3 kaam ki cheezein, ek project ya internship ke saath (resume chapter ke sach, naapi hui baat).`,
    `**What you want:** is role ke liye kya sikhna/karna chahte ho; company se mel.`,
    `**Mera pitch (kalpanik, 78 shabd):** "Hi, I am Asha, a final-year B.Tech CSE student... three backend projects... REST API 1,200 requests per minute in a load test on my laptop... refund API... looking for a backend developer role..." (numbers udaharan ke liye).`,
    `**Samay (andaza):** 78 shabd = ~36 s (130 wpm), ~29 s (160 wpm). 60 s me ~130-160 shabd. **Ye gati meri maani hui, asli insaan alag.**`,
    `**Zyada lamba nahi:** 60-90 s tak (meri rai, verify karo); interviewer ko sawal ki jagah chahiye.`,
    `**Rataa mat lagao:** yaad rakho par apne shabdon me; 2-3 baar bolkar dekho (phone me record).`,
    `**Company ke hisaab se:** ek line badalo jo us role se mile (resume tailoring jaisa).`,
    `**Nahi chalaya:** asli interview, kisi ke 60 s ka asar, recruiters ki pasand. **Verify karo.**`,
    `**Galtiyan:** (1) **Poora resume padhna.** (2) **Bahut lamba (3-4 min).** (3) **Role se na milna.** (4) **Rata hua robot jaisa.** (5) **Mere andaze ko asli bolne ki gati maan lena.**`
  ],
  code:{demo:false, src:`# My made-up pitch (Asha is fictional), 78 words; speaking speed is an ASSUMPTION
# 78 words -> ~36 s at 130 wpm, ~29 s at 160 wpm (not measured on a person)
Hi, I am Asha, a final-year B.Tech CSE student. I have built three backend projects in Python and Node.js,
including a REST API that handled 1,200 requests per minute in a load test on my laptop, and I interned at a
payments startup where I built a refund API. I enjoy debugging and writing tests. I am looking for a backend
developer role where I can learn from a strong team and own a feature end to end.`, note:NOTE},
  mistakes:[
    `**Poora resume padh dena.** Chuninda 2-3 baatein.`,
    `**Role se na milna.** Ek line us role ke liye ho.`],
  quiz:[
    {q:`Pitch ka dhaancha?`, a:`**Background, skills, aur kya chahte ho.**`},
    {q:`60 s me kitne shabd (mera andaza)?`, a:`**~130-160 shabd; ye maani hui gati hai, insaan par nahi napi.**`}],
  recap:`Card analogy, dhaancha, background, skills, what you want, mera pitch, samay andaza, lambai, rata nahi, role se mel, nahi chalaya, galtiyan.`,
  can:[`60-second pitch bana sakte ho.`, `Samay ka andaza aur seema bata sakte ho.`]},

{ i:2, icon:'help', title:'Top behavioral questions — conflict, failure, leadership, impact, prioritization, ambiguity',
  hook:`Behavioral sawal ek jaise dhaanche ke hote: "ek baar jab... bataao." **Kaunse sawal sabse zyada aate, ye maine nahi napa;** syllabus ke 6 vishay (conflict, failure, leadership, impact, prioritization, ambiguity) meri soochi me liye. Ek hi kahani kai sawalon me kaam aaye, isliye 4-5 kahaniyan banao. **Is page par koi asli test nahi, sab rai/theory, verify karo.**`,
  points:[
    `**Analogy:** parivar ki purani kahaniyan: ek hi kahani alag sawal par alag hisse se sunayi jaa sakti.`,
    `**Conflict:** team me asahmati kaise sambhali. (agle pages me alag)`,
    `**Failure:** galti ya asafalta. (alag page)`,
    `**Leadership:** bina pad ke bhi pehal li ho: club, hackathon, project. Fresher ke liye bhi mauka (meri rai).`,
    `**Impact:** tumhare kaam se kya badla, sankhya ya log. Sach number ya "andaza" likho.`,
    `**Prioritization:** kai kaam ek saath, kaise chuna: exam + project + hackathon.`,
    `**Ambiguity:** saaf nirdesh na ho to kya kiya: sawal poochhe, chhota prototype banaya.`,
    `**Kahani bank:** 4-5 kahaniyan likho (project, team, galti, mushkil, seekha) aur har ek ko 2-3 sawalon se jodo. **Ye tareeka meri rai hai, maine nahi parkha.**`,
    `**Fresher ke liye:** internship na ho to college project, open source (Portfolio chapter), hackathon, tutoring.`,
    `**Sach rakho:** interviewer follow-up poochhega ("phir kya hua?"); jhooth pakda jaata.`,
    `**Nahi chalaya:** kis company me kya poochha jaata, sawalon ki frequency. **Verify karo.**`,
    `**Galtiyan:** (1) **Har sawal ke liye nayi kahani sochna.** (2) **Hamesha "hum" bolna.** (3) **Jhooth.** (4) **Kahani bina result.** (5) **Meri soochi ko poora list maan lena.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Story bank idea: 4-5 true stories, each mapped to several question themes
# project bug under deadline -> failure, prioritization, impact
# team disagreement          -> conflict, leadership
# unclear task               -> ambiguity
# club/hackathon             -> leadership, impact
# Each story told in STAR form (see STAR page)`, note:NOTE},
  mistakes:[
    `**Har sawal ke liye nayi kahani.** 4-5 kahaniyan kai sawal sambhaal leti.`,
    `**Jhooth ya bada-chadha kar.** Follow-up me pakda jaata.`],
  quiz:[
    {q:`Kahani bank kyu?`, a:`**Ek kahani kai sawalon par kaam aati, taiyari asaan.**`},
    {q:`Fresher ke paas experience nahi to?`, a:`**College project, hackathon, club, open source ki sachchi kahaniyan.**`}],
  recap:`Kahaniyon ki analogy, conflict, failure, leadership, impact, prioritization, ambiguity, kahani bank, fresher, sach, nahi chalaya, galtiyan.`,
  can:[`Kahani bank bana sakte ho.`, `Ek kahani ko kai sawalon se jod sakte ho.`]},

{ i:3, icon:'warn', title:'Failure question — be specific, show accountability, focus on lessons',
  hook:`"Apni sabse badi asafalta batao." Isme sachchi, specific galti chunna, zimmedari lena aur seekh dikhana hai. **Maine koi asli test nahi chalaya;** is chapter ke pichhle pages ka ek sachcha udaharan meri apni galti thi: **is project me maine ek memory-test (Node streams) galat naapa (apne hi Buffer.alloc se), dobara chalaya aur page par saaf likha.** Ye asafalta-aur-seekh ka dhaancha hai (meri apni build-process ki baat).`,
  points:[
    `**Analogy:** bachpan me cycle se girna: kaise gire, kya seekha, ab kaise chalate.`,
    `**Specific chuno:** ek asli galti, jisme tum zimmedar the. "Main bahut perfectionist hoon" jaisa naqli jawab nahi.`,
    `**Zimmedari:** "maine galat kiya", "team ne" nahi. Ilzaam doosre par nahi.`,
    `**Seekh:** kya badla (aadat, process). Ek bhavishya ka kadam.`,
    `**Mera apna udaharan:** is project me maine ek Node streams memory test me apne hi Buffer.alloc se baseline badha diya tha (337 MB start). Maine pakda, naye saaf file se dobara napa aur page par galti likhi. (ye build ke dauran ki baat, jawab ka namuna.)`,
    `**STAR me:** S: test ka nateeja ajeeb; T: sahi naap dena; A: dobara, alag file; R: sahi 34 se 67 MB vs 67 se 368 MB.`,
    `**Chhoti galti hi sahi:** badi, nuksaan wali galti chunna zaroori nahi; par asli aur seekh wali ho.`,
    `**Kya na karein:** dikhawati kamzori ("kaam me bahut doob jaata hoon"), doosre ko dosh, ya "koi galti nahi".`,
    `**Seekh ka saboot:** agli baar kya alag kiya (jaise ab naapne se pehle baseline saaf karta).`,
    `**Ant me dhyan:** seekh par rukna, galti par nahi (meri rai).`,
    `**Nahi chalaya:** interviewer isko kaise parakhta. **Verify karo.**`,
    `**Galtiyan:** (1) **Naqli kamzori.** (2) **Doosre par dosh.** (3) **Seekh na batana.** (4) **Bahut lambi kahani.** (5) **Mere udaharan ko tumhari kahani maan lena; apni sachchi chuno.**`
  ],
  code:{demo:false, src:`# Failure answer shape (my own real build-time mistake used as the example; yours must be your own true story)
# S: my Node stream memory test showed a 337 MB starting RSS
# T: measure stream vs readFileSync memory correctly
# A: noticed my own Buffer.alloc inflated the baseline; created the file with dd and measured again
# R: clean numbers: stream 34 -> 67 MB, readFileSync 67 -> 368 MB; I wrote the mistake on the page
# Lesson: check the baseline before trusting a measurement`, note:NOTE},
  mistakes:[
    `**Naqli kamzori ("main perfectionist hoon").** Asli, specific galti chuno.`,
    `**Doosre par dosh.** Zimmedari khud lo.`],
  quiz:[
    {q:`Failure answer me 3 cheezein?`, a:`**Specific asli galti, apni zimmedari, aur kya seekha.**`},
    {q:`Naqli kamzori kyu na?`, a:`**Dikhawati lagti aur kuch sikha nahi dikhta.**`}],
  recap:`Cycle analogy, specific, zimmedari, seekh, mera udaharan, STAR me, chhoti galti, kya na karein, seekh ka saboot, ant, nahi chalaya, galtiyan.`,
  can:[`Failure ka sachcha jawab STAR me bana sakte ho.`, `Zimmedari aur seekh dikha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
