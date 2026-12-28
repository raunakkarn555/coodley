// Stage 6.2 · Chapter c6-2-4 Target Company Preparation · topics 0-5
const NOTE = 'Company ke interview ka focus, process aur sawalon ki list maine NAHI padhe: koi official hiring page (Amazon ke principles chhodkar, pichhle chapter me) nahi dekha, isliye company-wise baatein meri aam samajh hain aur purani ho sakti hain, "verify karo". Asli maine ek cheez padhi: Amazon ki official Q4-2025 results release (ir.aboutamazon.com) se saal 2025 ke segment-wise net sales aur operating income, aur unka ganit (neeche). LeetCode company lists premium/login hain, maine nahi dekhe; "frequency x recency" ka scoring mera TOY hai (half-life 6 mahine meri maani hui). Syllabus ki company-soochi purani ho sakti hai (jaise Twitter/X). Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'FAANG/MAANG — Meta, Amazon, Apple, Netflix, Google — each has different focus',
  hook:`FAANG/MAANG naam ke company-wise interview focus ke baare me **maine koi official source nahi padha, na koi asli interview diya;** isliye jo "Amazon leadership par, Google algorithms par" jaisi baatein sunte, wo aam charcha hai, **purani ho sakti, verify karo.** Ek cheez maine sach me padhi: **Amazon ke 16 leadership principles (amazon.jobs, pichhle chapter me).** Aur ek chhoti baat: syllabus ka "FAANG/MAANG" naam khud badalta rehta (Facebook ab Meta), isliye soochi dobara dekho.`,
  points:[
    `**Analogy:** alag-alag college ka entrance: sabka paper style alag. Ek ke notes se sab nahi nikalte.`,
    `**Syllabus ki 5 companies:** Meta, Amazon, Apple, Netflix, Google, "har ek ka alag focus."`,
    `**Maine kya padha:** sirf Amazon ke 16 principles (amazon.jobs, pichhle chapter). Baaki companies ke official hiring pages nahi padhe.`,
    `**Amazon (padha hua):** principles par behavioral ka zor (aam charcha, verify karo); soochi: Customer Obsession, Ownership, ... Success and Scale Bring Broad Responsibility.`,
    `**Google:** "Googleyness" ka official page maine nahi padha (pichhla chapter), sirf third-party lekh.`,
    `**Meta, Apple, Netflix:** **in teeno ke interview ke baare me maine kuch nahi padha;** jo suna wo sunii baat. Verify karo.`,
    `**Naam badalna:** FAANG (Facebook, Amazon, Apple, Netflix, Google) se MAANG (Meta) naam badla; soochi kisi ke liye pakki nahi.`,
    `**Hiring ki sthiti:** company kab hire karti, fresher ko lekar, location; **maine nahi napa, verify karo.**`,
    `**Taiyari ka mool (meri rai):** DSA, system design basics, behavioral kahaniyan (pichhle chapters); phir company ki official jaankari se kuch badlav.`,
    `**Bharat ke vidyarthi ke liye:** in companies ke alawa bharatiya product companies/startups bhi (agla pages); sirf FAANG par sab kuch nahi (meri rai).`,
    `**Nahi chalaya:** koi company ka asli process, uske rounds, selection dar. **Verify karo.**`,
    `**Galtiyan:** (1) **Sunii baat ko company ka niyam maan lena.** (2) **Purani soochi par taiyari.** (3) **Ek hi company par saari taiyari.** (4) **Official page na padhna.** (5) **Meri aam samajh ko pakka maan lena.**`
  ],
  code:{demo:false, src:`# What I actually read: Amazon's 16 leadership principles (amazon.jobs, previous chapter).
# What I did NOT read: any official interview-process page for Meta, Apple, Netflix, Google, or Amazon's loop itself.
# So: company-wise "focus" claims are hearsay -> verify karo on each company's careers page / recruiter
# Preparation base (my opinion): DSA + system design basics + behavioral stories, then tune per company`, note:NOTE},
  mistakes:[
    `**Sunii baat ko company ka niyam maan lena.** Official page aur recruiter se poochho.`,
    `**Ek hi company par saari taiyari.** Kai jagah mauka rakho.`],
  quiz:[
    {q:`Company-wise focus ke baare me maine kya padha?`, a:`**Sirf Amazon ke 16 principles; baaki kuch nahi, isliye verify karo.**`},
    {q:`FAANG naam kyu pakka nahi?`, a:`**Naam badalta rehta (Facebook ab Meta); soochi dobara dekho.**`}],
  recap:`Entrance analogy, 5 companies, maine kya padha, Amazon, Google, Meta/Apple/Netflix, naam badalna, hiring sthiti, taiyari ka mool, Bharat, nahi chalaya, galtiyan.`,
  can:[`FAANG ki sunii baat aur padhi hui jaankari me fark bata sakte ho.`, `Company ke official source se taiyari kar sakte ho.`]},

{ i:1, icon:'layers', title:'Tier 2 companies — Stripe, Airbnb, Uber, Lyft, Snap, Twitter/X, Dropbox',
  hook:`Syllabus me Stripe, Airbnb, Uber, Lyft, Snap, Twitter/X, Dropbox "tier 2" ke roop me. **Maine inme se kisi ka official interview/hiring page nahi padha,** isliye unke process ke baare me kuch pakka nahi. **"Tier 1/tier 2" koi aadhikarik shreni nahi, ek chalan hai (meri rai).** Aur soochi purani ho sakti hai: jaise Twitter ka naam X ho gaya, aur companies ki sthiti badalti. Taiyari ka mool vahi: DSA, design, behavioral.`,
  points:[
    `**Analogy:** doosre darje ke achhe college: padhai ka star kam nahi, bas "naam" ka fark.`,
    `**Syllabus ki soochi:** Stripe, Airbnb, Uber, Lyft, Snap, Twitter/X, Dropbox.`,
    `**Maine kya padha:** inme se kuch nahi; koi hiring page ya process nahi dekha.`,
    `**"Tier" kya:** log kehte, aadhikarik nahi. Pay/difficulty ka koi pakka fark maine nahi dekha, verify karo.`,
    `**Soochi purani ho sakti:** Twitter ab X; kai companies ki size, hiring badli (aam samajh, verify karo).`,
    `**Product ka zor (aam samajh, verify karo):** kai product companies apne product aur engineering culture par bhi dhyan dete; **maine isse jaanch nahi.**`,
    `**Taiyari:** pichhle chapters (coding, concepts, system design basics, behavioral) hi mool; phir company ka blog padho (company research page).`,
    `**Remote/location:** company kahan hire karti, Bharat me office ya nahi, verify karo.`,
    `**Kai jagah apply:** tier-1 aur tier-2 dono, plus bharatiya companies (meri rai).`,
    `**Nahi chalaya:** kisi bhi company ka process, selection dar. **Verify karo.**`,
    `**Nahi chalaya (2):** salary ya level ke data (pichhle chapter ki tarah koi number nahi).`,
    `**Galtiyan:** (1) **"Tier" ko aadhikarik maan lena.** (2) **Purani soochi par bharosa.** (3) **Sirf naam ke peeche bhaagna.** (4) **Company ke bina padhe apply.** (5) **Meri aam samajh ko pakka maan lena.**`
  ],
  code:{demo:false, src:`# No official hiring page for Stripe, Airbnb, Uber, Lyft, Snap, X (Twitter) or Dropbox was read.
# "Tier 2" is a community label, not an official category (my opinion).
# The syllabus list may be dated (Twitter is now X; company situations change) -> verify karo
# Preparation: same base (DSA, system design basics, behavioral), then read each company's own engineering blog`, note:NOTE},
  mistakes:[
    `**"Tier" ko aadhikarik shreni maan lena.** Ye chalan hai.`,
    `**Bina company padhe apply.** Product aur blog padho.`],
  quiz:[
    {q:`Tier 2 ke baare me maine kya napa?`, a:`**Kuch nahi; koi official page nahi padha, verify karo.**`},
    {q:`Soochi ke baare me saavdhani?`, a:`**Purani ho sakti (jaise Twitter ab X); dobara dekho.**`}],
  recap:`Doosre darje analogy, soochi, maine kya padha, tier kya, purani, product zor, taiyari, remote, kai jagah, nahi chalaya x2, galtiyan.`,
  can:[`Tier ka label aur asli jaankari me fark bata sakte ho.`, `Company-wise taiyari ke liye official source dhundh sakte ho.`]},

{ i:2, icon:'zap', title:'Startups — less structured, emphasize product thinking, full-stack, ownership',
  hook:`Startups me aksar kam dhaancha, zyada zimmedari (aam samajh). **Maine kisi startup ka asli interview ya process nahi dekha;** isliye "less structured" syllabus ka daava hai, meri jaanch nahi ("verify karo"). Pichhle chapter ka ek asli sabak yahan kaam aata: **vesting me cliff se pehle chhodo to equity 0 (mera ganit: mahina 11 par 0, 12 par 1,200 of 4,800), aur kalpanik offer A (startup) me equity keemat 0 se 100% maani to saal-1 income 10 se 13 lakh.** Startup me equity anishchit hoti hai.`,
  points:[
    `**Analogy:** chhota dhaba vs bada restaurant: dhabe me ek aadmi kai kaam karta, jald seekhta, par jimmedari bhi zyada.`,
    `**Syllabus ke ansh:** kam structured, product thinking, full-stack, ownership.`,
    `**Maine kya parkha:** koi startup ya uska interview nahi. Ye syllabus aur aam samajh hai.`,
    `**Full-stack (meri rai):** frontend + backend + DB ka saath; tumhara portfolio/projects (pichhle chapter) isse mel khaate.`,
    `**Product thinking:** sirf code nahi, "ye feature kyu, kiske liye?" ke sawal. Apne project par ye kaha ja sakta.`,
    `**Ownership:** feature shuru se ant tak; Amazon ka Ownership principle yaad aaye (pichhle chapter ki soochi, par ye alag company).`,
    `**Equity ka sach (asli ganit):** cliff pehle 0; mahina 12 par 25%. Kalpanik offer A: equity 12 lakh total, 4 saal me 3 lakh/saal agar utni keemat ho; **keemat 0 se 100% tak maani:** saal-1 income 10/11.5/13.0 lakh.`,
    `**Jokhim:** startup band ya badle ho sakte; **kitne, maine nahi napa, verify karo.**`,
    `**Kya poochho:** funding stage, runway, team ka size, salary kab (meri rai, verify karo kitna batate).`,
    `**Interview ka dhaancha:** project par baat, chhota coding ya take-home (pichhle chapter), culture baat. **Aaisa hi hota ya nahi, verify karo.**`,
    `**Nahi chalaya:** kisi startup ka process, unki sthiti, equity ka asli mol. **Verify karo.**`,
    `**Galtiyan:** (1) **Equity ko pakka paise maan lena.** (2) **Bina funding/runway jaane join.** (3) **"Zyada seekhne" ke naam par bahut kam salary bina soche.** (4) **Offer likhit me na lena.** (5) **Syllabus ke "less structured" ko pakka niyam maan lena.**`
  ],
  code:{demo:false, src:`# No startup interview was run. Real arithmetic from the previous chapter (made-up INR lakh):
# vesting 4 yrs, 1 yr cliff, grant 4800: month 11 -> 0, month 12 -> 1200
# Offer A (startup): base 10, equity 12 over 4 yrs (3.0/yr): year-1 income with equity worth 0 / 50% / 100% = 10 / 11.5 / 13.0
# Questions to ask a startup (my opinion): funding stage, runway, team size, when is salary paid`, note:NOTE},
  mistakes:[
    `**Equity ko pakka paise maan lena.** Keemat anishchit (0 bhi ho sakti).`,
    `**Funding/runway jaane bina join.** Pehle poochho.`],
  quiz:[
    {q:`Startup equity me jokhim (mere ganit se)?`, a:`**Cliff se pehle chhodo to 0; keemat 0 se 100% tak anishchit (saal-1 10 se 13 lakh, kalpanik).**`},
    {q:`Startup process ke baare me maine kya napa?`, a:`**Kuch nahi; ye syllabus aur aam samajh hai.**`}],
  recap:`Dhaba analogy, syllabus ansh, maine kya parkha, full-stack, product thinking, ownership, equity ka sach, jokhim, kya poochho, dhaancha, nahi chalaya, galtiyan.`,
  can:[`Startup offer me equity ke jokhim samjha sakte ho.`, `Funding aur runway ke sawal taiyar kar sakte ho.`]},

{ i:3, icon:'search', title:'Company research — use their product, read engineering blog, know tech stack',
  hook:`Company research = interview se pehle unke baare me jaanna. **Maine kisi asli company ka engineering blog ya tech stack nahi padha** (maine koi blog khola hi nahi); isliye ye meri rai ka dhaancha hai ("verify karo"). Ek asli udaharan neeche (Amazon ka official Q4-2025 release padhna) agle page me aata, aur wahi research ka namuna hai: ek official document se sach nikaalna.`,
  points:[
    `**Analogy:** shaadi se pehle ghar-parivar ke baare me jaanna.`,
    `**Product use karo (syllabus):** unka app/website khud chalao; 2-3 cheez jo achhi lagi aur 1 jo sudhar sakti. (meri rai)`,
    `**Engineering blog padho:** unke engineers kya banate, kaunsi problems. **Maine kisi blog ko nahi padha;** blog ka link company ke website par khud dhundho.`,
    `**Tech stack jano:** job description me tools; company ka GitHub, blog. Tumhari skills se mel (resume chapter ki tailoring).`,
    `**Official source ko chuno:** company ki website, investor/annual results, careers page. Mere is chapter ka ek asli udaharan: Amazon ki official results release se segment-wise sales aur operating income padhi (agle page).`,
    `**Third-party par saavdhani:** blog/forum ki baatein purani ho sakti; official se milao. (isi chapter me Googleyness ka udaharan: sirf third-party mila, isliye maine "verify karo" likha)`,
    `**Notes banao:** product, users, tech stack, team, 3 sawal (Behavioral chapter ke "questions to ask").`,
    `**Interview me upyog:** "maine aapka X use kiya, Y dekha" jaisi baat sachchi ho tabhi.`,
    `**Samay:** ek company ke liye 1-2 ghante (meri andaza, verify karo); sab par nahi, jahan interview pakka ho.`,
    `**Jhooth nahi:** jo use nahi kiya wo mat bolo.`,
    `**Nahi chalaya:** kisi company ka blog/stack padhna. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina padhe interview.** (2) **Forum ki purani baat ko sach maan lena.** (3) **Product bina chalaye "maine use kiya" bolna.** (4) **Sabhi company par bahut samay.** (5) **Meri andaza ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# Company research checklist (my opinion). I did not read any engineering blog in this session.
# 1 use the product: 2 things you liked, 1 thing to improve
# 2 read the engineering blog / GitHub (find the link on their site)
# 3 note the tech stack from the job description and blog
# 4 find an OFFICIAL source for the business (see next page: Amazon's own results release)
# 5 prepare 3 questions
# Real example of step 4 is on the next page: segment sales and operating income from ir.aboutamazon.com`, note:NOTE},
  mistakes:[
    `**Bina padhe interview me jaana.** Product aur blog dekho.`,
    `**Forum ki purani baat ko sach maan lena.** Official source dhundho.`],
  quiz:[
    {q:`Company research ke 3 kaam (syllabus)?`, a:`**Product use karo, engineering blog padho, tech stack jano.**`},
    {q:`Third-party baat par kya?`, a:`**Official source se milao; purani ho sakti.**`}],
  recap:`Ghar-parivar analogy, product use, blog, tech stack, official source, third-party, notes, interview me upyog, samay, jhooth nahi, nahi chalaya, galtiyan.`,
  can:[`Company research ka checklist bana sakte ho.`, `Official aur third-party source me fark kar sakte ho.`]},

{ i:4, icon:'trend', title:'Know the product — what are their main revenue drivers? Who are their users?',
  hook:`Company ke paise kahan se aate, ye jaanna zaroori. Maine **Amazon ki official Q4-2025 results release (ir.aboutamazon.com) padhi aur saal 2025 ke segment figures nikaale (USD millions): net sales North America 426,305, International 161,894, AWS 128,725 (kul 716,924); operating income North America 29,619, International 4,750, AWS 45,606 (kul 79,975). Mera ganit: AWS ki sales 18.0% par operating income ka 57.0% (margin 35.4%); North America 59.5% sales, 37.0% operating income (margin 6.9%); International 22.6%, 5.9% (margin 2.9%).** Seekh: sales aur munaafa alag batein. Ye sirf Amazon ka, sirf ek saal, company-reported; baaki companies ke figures nahi padhe.`,
  points:[
    `**Analogy:** dukaan ki bikri aur munaafa alag: kaun sa counter zyada bikta, kaun sa zyada kamata.`,
    `**Source:** Amazon ki official Q4-2025 results release (ir.aboutamazon.com), tool se padhi. **Company-reported figures, maine audit nahi kiya.**`,
    `**Net sales 2025 (USD millions):** North America 426,305; International 161,894; AWS 128,725; kul 716,924 (teeno ka jod = kul, maine jaancha).`,
    `**Operating income 2025:** North America 29,619; International 4,750; AWS 45,606; kul 79,975 (jod kul se mel).`,
    `**Mera ganit (sales share):** North America 59.5%, International 22.6%, AWS 18.0%.`,
    `**Mera ganit (operating income share):** North America 37.0%, International 5.9%, AWS 57.0%.`,
    `**Margin (income/sales):** AWS 35.4%, North America 6.9%, International 2.9%.`,
    `**Seekh:** AWS sales ka sirf ~18% par munaafe ka ~57%: "revenue driver" aur "profit driver" alag ho sakte. Interview me dono poochho.`,
    `**Users kaun:** Amazon ke consumer aur businesses (AWS ke grahak); **kitne users, maine nahi padha.**`,
    `**Seema:** ek company, ek saal, segment-level; kaunsi product line kitna, ye nahi dikha. Doosri companies ke figures nahi padhe.`,
    `**Interview me:** "AWS bada munaafa deta hai, maine dekha" jaisi baat sach figure ke saath; **figure dobara official page se milao, badal sakta.**`,
    `**Nahi chalaya:** doosri companies ke revenue, user numbers. **Verify karo.**`,
    `**Galtiyan:** (1) **Sales ko munaafa samajhna.** (2) **Purane/third-party figure par bharosa.** (3) **Ek saal ke figure ko hamesha sach maanna.** (4) **Jodna galat (segments ka jod kul se mil raha ho jaanchna).** (5) **Amazon ke baare me jaana to sab companies par laagu karna.**`
  ],
  code:{demo:false, src:`# Source: Amazon.com Q4 2025 results release (ir.aboutamazon.com), read via tool. Company-reported, USD millions, FY2025
# net sales : North America 426,305 | International 161,894 | AWS 128,725 | total 716,924
# op income : North America  29,619 | International   4,750 | AWS  45,606 | total  79,975
s = {"NA":426305, "Intl":161894, "AWS":128725};  o = {"NA":29619, "Intl":4750, "AWS":45606}
# sums check: 716,924 and 79,975
# sales share   NA 59.5% | Intl 22.6% | AWS 18.0%
# op-inc share  NA 37.0% | Intl  5.9% | AWS 57.0%
# margin        NA  6.9% | Intl  2.9% | AWS 35.4%`, note:NOTE},
  mistakes:[
    `**Sales aur munaafa ek samajhna.** Mere ganit me AWS 18% sales, 57% operating income.`,
    `**Ek company ke figure ko sab par laagu karna.** Har company ka alag.`],
  quiz:[
    {q:`AWS ka sales aur operating income share (mera ganit)?`, a:`**Sales ~18.0%, operating income ~57.0% (margin 35.4%).**`},
    {q:`Ye figure kahan se?`, a:`**Amazon ki official Q4-2025 results release (ir.aboutamazon.com); company-reported, dobara milao.**`}],
  recap:`Dukaan analogy, source, net sales, operating income, sales share, income share, margin, seekh, users, seema, interview me, nahi chalaya, galtiyan.`,
  can:[`Official results se revenue aur profit driver nikaal sakte ho.`, `Sales aur munaafe ka fark samjha sakte ho.`]},

{ i:5, icon:'filter', title:'Leetcode company-specific lists — filter by company, sort by frequency and recency',
  hook:`LeetCode ki company-wise lists (frequency aur recency ke saath) aksar premium/login ke peeche hoti; **maine koi asli list nahi dekhi** aur unki sahi-pan/taazgi nahi napi (verify karo). Maine ek **toy** banaya (12 nakli problems, random counts aur "kitne mahine pehle dikhi"): **frequency se top-5 P1, P8, P6, P3, P10; recency se P2, P7, P12, P4, P3; frequency x recency (half-life 6 mahine, meri maani hui) se P2, P7, P8, P6, P3.** Teen alag top-5, yaani sort ka tareeka asar karta; asli list par ye nahi chalaya.`,
  points:[
    `**Analogy:** pichhle saalon ke question paper: kaun sa sawal kitni baar aaya, aur kab aaya.`,
    `**Syllabus:** company ke hisaab se filter, frequency aur recency se sort.`,
    `**Maine kya dekha:** koi asli list nahi (premium/login). Kaun si problem kis company me aati, mujhe nahi maloom.`,
    `**Mera toy (12 nakli problems):** har ek ko random frequency (1-40) aur "last seen" (1 se 36 mahine). Asli data nahi.`,
    `**Sirf frequency:** top-5 P1, P8, P6, P3, P10. **Sirf recency:** P2, P7, P12, P4, P3.`,
    `**Frequency x recency (half-life 6 mahine, meri maani):** score = count x 0.5^(mahine/6): top-5 P2, P7, P8, P6, P3. Score: P2 20.49, P7 19.84, P8 18.5, P6 15.5, P3 15.0.`,
    `**Seekh:** kaun sa tareeka lo, top-5 badal jaata. Half-life ki koi sahi value mujhe nahi pata, 6 mahine mera andaza.`,
    `**Seema (asli list ke liye):** "sab company ki list" sahi/poori hogi iski guarantee nahi; **kaun sa data kitna purana, verify karo.**`,
    `**Taiyari plan (andaza):** 5 hafte, roz 1 ghanta = 35 ghante; 30 minute ek problem maane to ~70 problems tak (meri maani speed). Sirf list ke bharose nahi: patterns seekho.`,
    `**Patterns pehle:** arrays, hashing, trees, graphs, DP; company list sirf adhik riyaaz (meri rai).`,
    `**Nahi chalaya:** LeetCode ki asli lists, unki taazgi, kisi company ke sawal. **Verify karo.**`,
    `**Galtiyan:** (1) **List ko pakka maan lena (kya aayega).** (2) **Sirf company list, patterns nahi.** (3) **Purani list par bharosa.** (4) **Sirf frequency dekhna, recency nahi.** (5) **Mere toy ko asli data maan lena.**`
  ],
  code:{demo:false, src:`# My toy ranking on 12 FAKE problems (counts and months random, half-life ASSUMED = 6 months). Not LeetCode data.
score = lambda count, months: count * 0.5 ** (months / 6)
# top-5 by frequency:           P1, P8, P6, P3, P10
# top-5 by recency:             P2, P7, P12, P4, P3
# top-5 by frequency x recency: P2 (20.49), P7 (19.84), P8 (18.5), P6 (15.5), P3 (15.0)
# Real LeetCode company lists were NOT read (premium/login); their accuracy is unknown -> verify karo`, note:NOTE},
  mistakes:[
    `**Company list ko pakka maan lena.** Kya aayega, koi guarantee nahi.`,
    `**Sirf list, patterns nahi.** Patterns pehle seekho.`],
  quiz:[
    {q:`Mere toy me teen sort ka nateeja?`, a:`**Teen alag top-5 (frequency, recency, dono milakar); sort ka tareeka asar karta.**`},
    {q:`Half-life 6 mahine kya?`, a:`**Meri maani hui value, asli sahi value nahi pata.**`}],
  recap:`Question paper analogy, syllabus, maine kya dekha, toy, frequency vs recency, dono milakar, seekh, seema, plan, patterns pehle, nahi chalaya, galtiyan.`,
  can:[`Frequency aur recency ka antar samjha sakte ho.`, `Company list ke bharose ki seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
