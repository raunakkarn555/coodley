// Stage 6.2 · Chapter c6-2-3 Job Search & Negotiation · topics 8-11
const NOTE = 'Timeline ka hisaab maine ginti se jaanchaa (1+1+2+1 hafte), par syllabus ke ye samay meri jaanch ya asli data nahi: kisi company ka asli process alag. Mock-interview platforms (Pramp, interviewing.io, Exponent) ko maine use nahi kiya, sirf search me naam/third-party lekh dikhe. "Why leave" aur "5 years" ke jawab meri rai hain, kisi interviewer ne parkhe nahi. Ye career-guidance page hai, koi code-judge nahi; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'clock', title:'Technical screening timeline — apply → recruiter screen (1 week) → tech screen (1 week) → onsites (2 weeks) → offer (1 week)',
  hook:`Syllabus ka namuna: apply, recruiter screen (1 hafta), tech screen (1 hafta), onsites (2 hafte), offer (1 hafta). **Jod: 1 + 1 + 2 + 1 = 5 hafte (apply ke baad).** Ye ek aam namuna hai; **kisi asli company ka process maine nahi napa, kai jagah kam ya zyada samay lagta hai (verify karo)** aur kai jagah koi jawab hi nahi aata. Isliye kai jagah ek saath process chalao.`,
  points:[
    `**Analogy:** train ka timetable: aam samay likha hota par kabhi late bhi.`,
    `**Syllabus ka namuna:** apply -> recruiter screen (1 hafta) -> tech screen (1 hafta) -> onsites (2 hafte) -> offer (1 hafta).`,
    `**Mera jod (ginti):** 1+1+2+1 = 5 hafte. **Ye namuna hai, sach nahi;** kuch process 2 hafte me, kuch 2 mahine me ho sakte (andaza, verify karo).`,
    `**Parallel process (meri rai):** 5-6 jagah ek saath, taaki offers ek samay ke aas-paas aayein (pichhla multiple offers page).`,
    `**Tracker (pichhla chapter ka page):** har company ka stage aur follow-up tareekh sheet me.`,
    `**Recruiter screen:** baat-cheet, expectation (pitch: Behavioral chapter).`,
    `**Tech screen:** coding/concepts (Technical chapter).`,
    `**Onsite/loop:** kai round ek din ya kai din; **kitne, company par nirbhar, maine nahi napa.**`,
    `**Offer:** baad me negotiation (pichhle pages).`,
    `**Jawab na aaye to:** ek follow-up, phir aage badho (meri rai).`,
    `**Thakaan se bachao:** gap rakho, aage ke rounds ke liye taiyari ka samay.`,
    `**Nahi chalaya:** asli company timeline, ghosting ki dar. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek hi company par poori umeed.** (2) **Timeline ko guarantee maan lena.** (3) **Follow-up na karna.** (4) **Offer deadline bhoolna.** (5) **Syllabus ke samay ko asli data maan lena.**`
  ],
  code:{demo:false, src:`# Syllabus sample timeline (NOT measured; real companies vary - verify karo)
# apply -> recruiter screen: 1 week
#       -> technical screen: 1 week
#       -> onsites:          2 weeks
#       -> offer:            1 week
# total = 1 + 1 + 2 + 1 = 5 weeks (arithmetic only)
# Tip: run several processes in parallel so offers arrive around the same time`, note:NOTE},
  mistakes:[
    `**Ek hi company par poori umeed.** Kai jagah ek saath.`,
    `**Sample timeline ko guarantee maan lena.** Real alag ho sakta.`],
  quiz:[
    {q:`Syllabus ke timeline ka jod?`, a:`**1+1+2+1 = 5 hafte; ye namuna hai, asli alag.**`},
    {q:`Parallel process kyu?`, a:`**Offers ek samay ke aas-paas aayein, tulna aur negotiation aasaan.**`}],
  recap:`Timetable analogy, namuna, jod, parallel, tracker, recruiter screen, tech screen, onsite, offer, jawab na aaye, thakaan, nahi chalaya, galtiyan.`,
  can:[`Timeline ka ganit aur seema bata sakte ho.`, `Kai process parallel chala sakte ho.`]},

{ i:9, icon:'mic', title:'Mock interviews — Pramp (free), interviewing.io, Exponent, peers — minimum 5 before first real one',
  hook:`Mock interview = asli se pehle riyaaz. Syllabus: Pramp (free), interviewing.io, Exponent, doston ke saath, kam se kam 5. **Maine koi platform use nahi kiya.** Search me sirf third-party lekh dikhe, aur ek post ka sheershak "Introducing Exponent Practice: Elevating Peer Mock Interviews" dikha, jo ishara karta ki Pramp ka peer-mock Exponent ke saath juda; **us post ko mere session ne khola nahi (allowlist),** isliye "Pramp ab free hai ya nahi, kaise kaam karta" **verify karo.** "Minimum 5" syllabus ki sankhya hai, maine parkhi nahi.`,
  points:[
    `**Analogy:** cricket ka net practice: match jaisa mahaul, par galti ki keemat kam.`,
    `**Syllabus ke sthaan:** Pramp (free), interviewing.io, Exponent, peers.`,
    `**Maine kya kiya:** koi platform nahi chalaya. Search me third-party lekh dikhe; ek Exponent post ka sheershak dikha par khula nahi.`,
    `**Pramp ki sthiti:** **Pramp ab kya free hai, Exponent ke saath kaise juda, verify karo.** Is page par koi pakka dava nahi.`,
    `**interviewing.io:** mock aur asli interviews ka platform ke roop me jaana jaata; **uski sharten/kimat verify karo.**`,
    `**Peers (meri rai, seedha):** dost/classmate se baari-baari interviewer-candidate. Muft aur kaam ka. Pichhle chapters ke sawal lo.`,
    `**Kam se kam 5 (syllabus):** meri rai: sankhya se zyada zaroori feedback aur sudhar; **5 hi kyu, koi data maine nahi dekha.**`,
    `**Feedback likho:** har mock ke baad 3 cheezein jo sudharni (tracker jaise sheet).`,
    `**Alag-alag type:** ek coding, ek behavioral (STAR), ek system design basics.`,
    `**Record karo (khud ke liye):** phone me apna jawab record kar sunna (meri rai).`,
    `**Nahi chalaya:** kisi platform ka use, unki quality ya pricing. **Verify karo.**`,
    `**Galtiyan:** (1) **Mock chhodkar seedha asli interview.** (2) **Feedback na likhna.** (3) **Sirf coding ka mock.** (4) **Platform ki kimat/shart na padhna.** (5) **"5 mock" ko jaadu ki sankhya maan lena.**`
  ],
  code:{demo:false, src:`# No platform was used. Plan (opinion): at least ~5 mocks (syllabus number, not tested), mix the types
# mock 1-2: coding with a peer      mock 3: behavioral (STAR)      mock 4: concepts (JS/React/DB)
# mock 5+: whole loop, with a platform or a senior
# After each mock: write 3 fixes. Check each platform's current pricing / terms yourself (verify karo)`, note:NOTE},
  mistakes:[
    `**Mock chhodkar seedha asli interview.** Pehle riyaaz.`,
    `**Feedback na likhna.** Sudhar tabhi hota hai.`],
  quiz:[
    {q:`Pramp ke baare me maine kya napa?`, a:`**Kuch nahi; free hai ya nahi, verify karo.**`},
    {q:`Mock ke baad kya?`, a:`**3 sudhar likho aur agle mock me lagu karo.**`}],
  recap:`Net practice analogy, sthaan, maine kya kiya, Pramp, interviewing.io, peers, minimum 5, feedback, alag type, record, nahi chalaya, galtiyan.`,
  can:[`Mock interview ka plan bana sakte ho.`, `Platform ke baare me meri seema bata sakte ho.`]},

{ i:10, icon:'help', title:'Interview: Why do you want to leave your current job?',
  hook:`"Aap apni abhi ki naukri kyu chhodna chahte ho?" Fresher ho to ise "aap is role me kyu aana chahte ho?" ki tarah lo. **Koi asli test nahi; ye meri rai hai, kisi interviewer ne parkha nahi ("verify karo").** Niyam (meri rai): sach, positive, aage ki taraf; purane boss/company ko bura mat bolo.`,
  points:[
    `**Analogy:** purane ghar se naye ghar ki baat: "wahan se bhaage" nahi, "yahan zyada jagah/kaam chahiye".`,
    `**Sach bolo:** jhooth pakda jaata (reference check). Sach ko achhe roop me.`,
    `**Aage ki taraf:** "mujhe zyada sikhna/kaam ka bada daayra chahiye, aur ye role isse mel khata."`,
    `**Purane ko bura nahi:** boss/team ki shikayat nahi; interviewer sochega tum unke baare me bhi aisa kahoge.`,
    `**Fresher ke liye:** "abhi naukri nahi" to "mai pehli bar ... me aana chahta hoon kyunki ..." (project/ruchi).`,
    `**Layoff/nikaale jaane par:** sach, chhota, shaant; seekh aur aage ka raasta. **Kanooni/anubandh ki baatein bina jaankaar ke mat, verify karo.**`,
    `**Mera sample (kalpanik):** "Abhi ke role me maine backend API par kaam seekha. Ab main bade scale par kaam aur senior engineers se seekhna chahta hoon, aur aapki team ka ye kaam wahi mauka deta hai."`,
    `**Chhota rakho:** 30-45 s (meri rai); phir sawal wapas.`,
    `**Role se jodo:** company/role ka specific kaam (research).`,
    `**Paise ko akela kaaran mat:** zaroori ho sakta par pehla kaaran na (meri rai).`,
    `**Nahi chalaya:** kisi interviewer ki pratikriya. **Verify karo.**`,
    `**Galtiyan:** (1) **Purane boss ko bura kehna.** (2) **Sirf paisa.** (3) **Jhooth.** (4) **Lamba bhaashan.** (5) **Mere sample ko apna jawab bana lena; apni sachchi kahani.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Answer shape: forward-looking, truthful, short, positive
# "In my current role I learned <skill>. Now I want <bigger scale / senior mentors / area>,
#  and this team's work on <specific thing> is exactly that."
# Do not: badmouth the old boss, give only money as the reason, or lie (references can be checked)`, note:NOTE},
  mistakes:[
    `**Purane boss/company ko bura kehna.** Aage ki baat karo.`,
    `**Sirf paisa kaaran.** Seekhna/kaam ka daayra bhi.`],
  quiz:[
    {q:`Jawab ka sur?`, a:`**Sach, positive aur aage ki taraf; purane ko bura nahi.**`},
    {q:`Fresher ko ye sawal kaise?`, a:`**"Is role me kyu aana chahte ho" ki tarah, project aur ruchi ke saath.**`}],
  recap:`Ghar badalne ki analogy, sach, aage ki taraf, bura nahi, fresher, layoff, sample, chhota, role se jodo, paisa, nahi chalaya, galtiyan.`,
  can:[`Ye sawal sachchai se, positive sur me sambhal sakte ho.`, `Apna jawab banane ka dhaancha jaante ho.`]},

{ i:11, icon:'compass', title:'Interview: Where do you see yourself in 5 years?',
  hook:`"5 saal baad khud ko kahan dekhte ho?" Isme interviewer dekhna chahta ki tumhari dishaa is role se mel khaati hai ya nahi. **Koi asli test nahi; meri rai hai, kisi interviewer ne parkha nahi ("verify karo").** Seedha jawab: seekhna, zimmedari badhna, is company me yogdaan; aur sach. Bahut lamba ya "tumhari jagah le loonga" jaisa nahi.`,
  points:[
    `**Analogy:** safar ka naksha: manzil dhundhli ho sakti par dishaa saaf ho.`,
    `**Interviewer kya dekhta (meri andaza, verify karo):** kya tum seekhne wale ho, kya ye role tumhare liye sahi, kya tum tik sakte ho.`,
    `**Sach par tikna:** jo asli me chahte ho, achhe shabdon me.`,
    `**Skill dishaa:** "main backend me gehra jaana chahta hoon aur kuch system design me."`,
    `**Zimmedari:** "kisi feature ko shuru se ant tak sambhalna, naye logon ko seekhne me madad."`,
    `**Company se jodo:** team ke kaam/tech se mel (pichhle "questions to ask" page ki research).`,
    `**Mera sample (kalpanik):** "5 saal me main ek mazboot backend engineer banna chahta hoon jo bade features sambhale aur naye logon ko mentor kare. Is team ke kaam se wahi seekhne ko milega."`,
    `**Kya na kahein:** "aapke boss ki kursi", ya "pata nahi" bina kuch jode, ya company chhodne ki yojana.`,
    `**Pata nahi ho to:** seekhne ki dishaa batao, nishchit pad nahi (meri rai).`,
    `**Chhota rakho:** 30-45 s.`,
    `**Nahi chalaya:** kisi interviewer ki pratikriya. **Verify karo.**`,
    `**Galtiyan:** (1) **"Boss ki kursi."** (2) **Bilkul khaali "pata nahi".** (3) **Role se na milna.** (4) **Nakli bada sapna.** (5) **Mere sample ko apna sach maan lena.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Answer shape
# direction (skill) + responsibility + how this team helps
# "In 5 years I want to be a strong backend engineer who owns big features and mentors new people;
#  this team's work on <specific thing> is where I can learn that."
# Avoid: "your chair", only "I don't know", or unrelated dreams`, note:NOTE},
  mistakes:[
    `**"Aapke boss ki kursi."** Dikhawa aur ahankaar.`,
    `**Sirf "pata nahi".** Seekhne ki dishaa batao.`],
  quiz:[
    {q:`5-saal jawab me kya jodein?`, a:`**Seekhne ki dishaa, zimmedari, aur is team se mel.**`},
    {q:`Kya na kahein?`, a:`**Boss ki kursi, ya company chhodne ki yojana.**`}],
  recap:`Naksha analogy, interviewer kya dekhta, sach, skill, zimmedari, company se jodo, sample, kya na kahein, pata nahi, chhota, nahi chalaya, galtiyan.`,
  can:[`5-saal ka jawab sachchai se bana sakte ho.`, `Jawab ko role se mila sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
