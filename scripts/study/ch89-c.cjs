// Stage 6.4 · Chapter c6-4-1 Aptitude & Reasoning · topics 12-16
const NOTE = 'Time-management ka hisaab aur puzzles maine Python se chalaye (asli output), par simulation ke assumptions (sawal ki mushkil, samay) MERE hain, asli test ke nahi. Verbal ability (reading comprehension, grammar, para jumble, vocabulary) par maine koi code/test nahi chalaya: wo meri rai/theory hai. Mock-test analysis ka udaharan nakli data par. Campus tests ka asli pattern/negative marking maine nahi padha: "verify karo". Ye taiyari-guide hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'book', title:'Verbal ability — reading comprehension, grammar, para jumbles, vocabulary',
  hook:`**Is page par maine koi asli test ya code nahi chalaya;** verbal ability ko main Python se naap nahi paaya aur jo likha hai wo meri rai/theory hai ("verify karo"). Yahan sirf taiyari ka tareeka hai: roz padhna, galtiyon ki list, aur samay ke saath practice. Dusre pages (math/reasoning) me maine formulas asli chalaye the, yahan aisa nahi.`,
  points:[
    `**Analogy:** zubaan ki kasrat: roz thoda padho, bolo, likho.`,
    `**Reading comprehension (theory):** pehle sawal padho, phir passage; main idea, tone, inference ke sawal. **Maine koi passage-test nahi chalaya.**`,
    `**Grammar (theory):** subject-verb agreement, tenses, prepositions, articles. Galat vaakya pehchaanna.`,
    `**Para jumbles (theory):** pehla vaakya aksar parichay, antim nishkarsh; "However", "Thus" jaise sanket.`,
    `**Vocabulary (theory):** roz 5-10 naye shabd vaakya ke saath; ek list banao.`,
    `**Padhne ki aadat:** akhbaar ka editorial, ek chhota article roz (meri rai).`,
    `**Time:** RC me ek passage par samay zyada jaata; kam-se-kam ek-do passage ke liye pehle sawal dekho.`,
    `**Galat jawab ki list:** kaun si grammar rule, kaun sa shabd; ek notebook (page 14 ka analysis).`,
    `**Ek-ek karke:** ek hafte grammar, ek hafte RC (meri rai).`,
    `**Hinglish se English:** soch kar bolna; maine kisi ka English naapa nahi.`,
    `**Nahi chalaya:** koi verbal test, readability tool, grammar checker, asli passage. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf rule ratna, padhna nahi.** (2) **Passage bina sawal dekhe poora padhna.** (3) **Vocabulary bina vaakya.** (4) **Galtiyon ki list na rakhna.** (5) **Is page ko asli test ka saboot maan lena (isme koi test nahi).**`
  ],
  code:{demo:false, src:`# No test or code was run on this page (opinion / theory only)
# Daily routine (my opinion): read 1 article, note 5 new words with sentences, do 5 grammar questions
# Keep a mistake log: which rule / which word / why
# Verbal ability is NOT measured by anything here -> verify karo with real practice papers`, note:NOTE},
  mistakes:[
    `**Sirf rule ratna, padhna nahi.** Roz padhna zaroori.`,
    `**Galat jawab ki list na rakhna.** Wahi galti baar-baar.`],
  quiz:[
    {q:`Is page par maine kya test kiya?`, a:`**Kuch nahi; ye meri rai/theory hai.**`},
    {q:`RC me pehle kya?`, a:`**Sawal padho, phir passage (meri rai).**`}],
  recap:`Kasrat analogy, RC, grammar, para jumbles, vocabulary, padhne ki aadat, time, galat jawab ki list, ek-ek karke, Hinglish se English, nahi chalaya, galtiyan.`,
  can:[`Verbal ki taiyari ka routine bana sakte ho.`, `Meri seema (koi test nahi) bata sakte ho.`]},

{ i:13, icon:'clock', title:'Time management in online tests — section strategy, skip and return',
  hook:`Negative marking ho to guess kab sahi? Mera gannit (asli Python): **sahi +1, galat -0.25 par jawab dene ka faayda tabhi jab sambhavna p > 0.25/1.25 = 0.2. Chaar options me andha teer (p = 0.25) ka ausat 0.0625 ank.** Aur ek **toy simulation** (assumptions meri): 30 sawal, 30 minute, har sawal ka ausat 1.2 min: **kram se hal: ausat ank ~12.26; aasaan/tez pehle (agar mushkil pehle dikhe): ~14.** Asli test me negative marking hai ya nahi, "verify karo".`,
  points:[
    `**Analogy:** bazaar me budget: har cheez par samay mat lagao, pehle zaroori kharido.`,
    `**Guess ka formula (asli):** sahi +1, galat -0.25: E = p - 0.25(1-p) > 0 => p > 0.2.`,
    `**Andha teer (asli):** 4 options, p = 0.25: E = 0.25 - 0.75 x 0.25 = 0.0625 ank/guess (thoda positive). Ek option hata sako to aur behtar.`,
    `**Seekh:** negative marking 0.25 ho to pakka 2 option kaat sako tabhi guess; **kya marking hai, verify karo.** Marking na ho to guess free hai.`,
    `**Toy simulation (meri assumptions):** 30 sawal, 30 min, har sawal ka samay exponential (mean 1.2 min), sambhavna {0.9, 0.7, 0.5, 0.3} me se random.`,
    `**Nateeja (toy):** kram se: ausat ank 12.26; samay ke hisaab se tez sawal pehle: ~14. **Ye assumptions par tikta hai, asli nahi.**`,
    `**Skip and return (meri rai):** 30-45 s me raasta na mile to nishan lagao aur aage badho.`,
    `**Section strategy:** agar sectional time hai to uske andar; **kya hai, verify karo.**`,
    `**Pehle aasaan:** apne majboot topic pehle (percentages), mushkil baad me.`,
    `**Gadi ghadi dekhna:** har 10 minute par checkpoint (meri rai).`,
    `**Nahi chalaya:** asli test, uska UI, marking, section time. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek sawal par bahut samay.** (2) **Bina soche andha guess (negative marking me).** (3) **Skip karke wapas na aana.** (4) **Section ka samay na dekhna.** (5) **Mere toy numbers ko asli test ka natija maan lena.**`
  ],
  code:{demo:false, src:`# Real Python arithmetic + my toy simulation (assumptions are mine)
# marking +1 / -0.25: attempt is worth it only if p*1 - (1-p)*0.25 > 0  ->  p > 0.25/1.25 = 0.2
# blind guess with 4 options: p = 0.25 -> 0.25 - 0.75*0.25 = +0.0625 marks per guess
# toy: 30 questions, 30 min, time ~ exponential(mean 1.2 min), p in {0.9,0.7,0.5,0.3}
#   in order: avg score ~12.26 | fast-first (if you could see difficulty): ~14   (toy, not a real test)`, note:NOTE},
  mistakes:[
    `**Ek sawal par bahut samay.** 30-45 s me chhodo, wapas aao.`,
    `**Marking jaane bina guess.** Pehle verify karo kya hai.`],
  quiz:[
    {q:`+1 / -0.25 par kab attempt?`, a:`**Jab sambhavna p > 0.2.**`},
    {q:`Toy simulation ki seema?`, a:`**Assumptions meri; asli test nahi (kram se ~12.26 vs tez pehle ~14).**`}],
  recap:`Budget analogy, guess formula, andha teer, seekh, toy, nateeja, skip and return, section strategy, pehle aasaan, checkpoint, nahi chalaya, galtiyan.`,
  can:[`Negative marking me attempt ki seema nikal sakte ho.`, `Skip-and-return ka plan bana sakte ho.`]},

{ i:14, icon:'target', title:'Practice: take one full-length mock test every weekend and analyse every wrong answer',
  hook:`Mock test + analysis ka asli faayda analysis me hai. **Maine koi mock test nahi diya;** ek nakli udaharan: maan lo 40 galat jawab ki list banayi: concept ki galti 14, lapravahi (careless) 12, samay ki kami 10, andha guess 4 (kul 40). Percent: 35%, 30%, 25%, 10%. Is nakli data se pata chalega pehle kya sudhare. **Ye mera banaya hua data hai, kisi asli student ka nahi.**`,
  points:[
    `**Analogy:** kasrat ke baad mirror me dekhna ki kahan galti hui.`,
    `**Weekly mock (syllabus):** har weekend ek poora mock, asli samay me. **Mock kahan se, kaun sa, maine nahi dekha.**`,
    `**Har galat sawal ka analysis (syllabus):** kyu galat hua?`,
    `**4 shreniyan (meri rai):** concept ki kami, lapravahi, samay ki kami, andha guess.`,
    `**Nakli udaharan:** 40 galat me concept 14 (35%), careless 12 (30%), samay 10 (25%), guess 4 (10%).`,
    `**Ginti ki jaanch:** 14 + 12 + 10 + 4 = 40.`,
    `**Kya sudharen:** pehle sabse badi shreni: concept (35%) -> us topic ko dobara padhna; careless -> units/signs dobara dekhna.`,
    `**Sahi jawab bhi dekho:** jo andaze se sahi hue, unko "uncertain" likho.`,
    `**Tracker (sheet):** date, score, section, galat ki shreni (Job Search chapter ke tracker jaisa).`,
    `**Trend dekho:** 4 mock ke baad score ka rujhaan.`,
    `**Nahi chalaya:** koi asli mock, uska score ya trend. **Verify karo.**`,
    `**Galtiyan:** (1) **Mock dekar score dekh kar chhod dena.** (2) **Galat jawab bina kaaran likhe.** (3) **Samay ki seema na rakhna.** (4) **Ek hi shreni ki galti baar-baar.** (5) **Mere nakli data ko asli maan lena.**`
  ],
  code:{demo:false, src:`# No real mock test was taken. Made-up error log, 40 wrong answers:
# concept 14 (35%) | careless 12 (30%) | time pressure 10 (25%) | blind guess 4 (10%)   -> 14+12+10+4 = 40
# fix the biggest bucket first (concept), then careless (re-check units/signs)
# columns for your sheet: date | mock | section | question | reason | fix`, note:NOTE},
  mistakes:[
    `**Mock dekar sirf score dekhna.** Har galat jawab ka kaaran likho.`,
    `**Samay ki seema na rakhna.** Asli samay me do.`],
  quiz:[
    {q:`Mock ke baad sabse zaroori kya?`, a:`**Har galat jawab ka analysis (kaaran aur sudhar).**`},
    {q:`Mere nakli log me sabse badi shreni?`, a:`**Concept 14/40 = 35%.**`}],
  recap:`Mirror analogy, weekly mock, analysis, 4 shreniyan, nakli udaharan, ginti, kya sudharen, sahi jawab bhi, tracker, trend, nahi chalaya, galtiyan.`,
  can:[`Mock ke baad galtiyon ko shreni me baant sakte ho.`, `Sabse badi kami pehle sudhar sakte ho.`]},

{ i:15, icon:'repeat', title:'Practice: solve 20 aptitude questions daily for 30 days using a timer',
  hook:`20 sawal roz, 30 din, timer ke saath: ganit saaf. **20 x 30 = 600 sawal. Agar har sawal 1.5 min (meri maani hui gati) to 30 min/din, kul 15 ghante.** **Maine ye 30 din khud nahi kiye aur koi sudhar ka dava nahi;** ye syllabus ka routine hai aur meri andaza hai ki 30 min/din kam hai. Gati badhti hai ya nahi, "verify karo" (apne tracker se).`,
  points:[
    `**Analogy:** roz ki dhoop: thodi-thodi, par har din.`,
    `**Ganit (asli):** 20 sawal x 30 din = 600 sawal.`,
    `**Samay (andaza):** 1.5 min/sawal maanke 30 min/din; 30 din me 15 ghante. **1.5 min meri maani hui gati hai; asli apni naapo.**`,
    `**Timer:** har sawal par ya poore 20 par; ghadi se, taaki asli test ka dabav.`,
    `**Topic ka mel:** hafte me 2-3 topic (percentages, TSD, series), baaki roz thoda (meri rai).`,
    `**Tracker (sheet):** date, sawal ki sankhya, sahi, samay, sabse mushkil topic.`,
    `**Galat jawab ki shreni:** page 14 ki tarah.`,
    `**Roz wahi samay:** aadat banti hai (meri rai).`,
    `**Chhutti ka din:** ek din chhootne par agle din dugna nahi; sirf wapas shuru (meri rai).`,
    `**Sudhar ka dava nahi:** maine 30 din ka asar nahi napa.`,
    `**Nahi chalaya:** 30 din ka abhyaas, koi vidyarthi ka nateeja. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina timer ke practice.** (2) **Galat ka analysis na karna.** (3) **Ek hi topic baar-baar.** (4) **Din chhootne par dugna.** (5) **600 sawal ko jaadu maan lena.**`
  ],
  code:{demo:false, src:`# Real arithmetic only (no 30-day trial was run)
# 20 questions/day x 30 days = 600 questions
# at an ASSUMED 1.5 min per question: 30 min/day, 15 hours in total
# Sheet columns: date | solved | correct | minutes | hardest topic | note`, note:NOTE},
  mistakes:[
    `**Bina timer practice.** Asli test ka dabav nahi aata.`,
    `**Din chhootne par agle din dugna.** Seedha wapas shuru.`],
  quiz:[
    {q:`20 sawal x 30 din?`, a:`**600 sawal.**`},
    {q:`30 min/din ka andaza kispar tika?`, a:`**1.5 min per sawal meri maani gati; apni naapo.**`}],
  recap:`Dhoop analogy, ganit, samay, timer, topic ka mel, tracker, shreni, roz wahi samay, chhutti ka din, sudhar ka dava nahi, nahi chalaya, galtiyan.`,
  can:[`30-din ka practice plan bana sakte ho.`, `Apni gati naap kar plan badal sakte ho.`]},

{ i:16, icon:'bulb', title:'Interview: Be ready for quick mental-math and puzzle questions in HR/technical rounds',
  hook:`Interview me tez mental math aur paheli poochhi ja sakti hain (kitni baar, maine nahi napa). Maine kai prasiddh paheliyan code se jaanchi (asli): **100 darwaaze: khule rahe 1, 4, 9, ..., 100 (perfect squares). 3L aur 5L ke jug se 4 L: BFS se 6 kadam. Monty Hall (1 lakh baar): stay 0.334, switch 0.666. 2 anda, 100 manzil: kam se kam worst-case 14 gire. 10 logon ke handshake: 45.** Mental-math ke tricks (squares ending in 5: a=1..49 sab sahi; 97x96 = 9312). "25 ghode, 5 track: 7 race" jaise answer maine chalaye nahi.`,
  points:[
    `**Analogy:** gali-nukkad ki paheli: soch kar bolna zaroori, andaza nahi.`,
    `**100 darwaaze (asli):** k-wa round par k ke guna wale badlo; antim me khule: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 (perfect squares; kisi ke factors ki sankhya vishm).`,
    `**Jug paheli (asli):** 3 L aur 5 L se 4 L: BFS ka sabse chhota raasta (0,0) -> (0,5) -> (3,2) -> (0,2) -> (2,0) -> (2,5) -> (3,4): 6 kadam.`,
    `**Monty Hall (asli, 1 lakh baar):** stay 0.334, switch 0.666 (2/3). Badalna behtar.`,
    `**2 anda, 100 manzil (asli, DP):** worst-case ke liye minimum 14 baar gira kar jaanchna.`,
    `**Handshake (asli):** 10 log: C(10,2) = 45.`,
    `**Mental math (asli):** (10a+5)^2 = a(a+1) ke baad 25: a=1..49 sab sahi. 97 x 96: 100 se doori 3 aur 4: 97-4 = 93 aur 3x4 = 12: 9312, seedhe 97x96 = 9312.`,
    `**x11 trick (asli, seema):** ab x 11 = a, (a+b), b: maine sirf bina-carry (a+b < 10) wale 10..99 par jaancha; carry wale case alag.`,
    `**Bolkar sochna:** jawab ke saath tareeka batao (technical round me wahi dekhte, meri rai).`,
    `**25 ghode paheli (not run):** mera yaad kiya hua jawab 7 race hai; **maine ise code se saabit nahi kiya, verify karo.**`,
    `**Rope paheli (not run):** 45 minute ka tareeka maine chalaya nahi.`,
    `**Galtiyan:** (1) **Bina tareeke ke sirf jawab.** (2) **Monty Hall ko 50-50 samajhna.** (3) **Mental math me carry bhoolna.** (4) **Rate hue jawab par ghabrana jab sawal badla ho.** (5) **Mere chalaye hue ko saare puzzles ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real Python
# 100 doors: open at the end = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100] (perfect squares)
# jugs 3L & 5L -> 4 L, BFS: (0,0)->(0,5)->(3,2)->(0,2)->(2,0)->(2,5)->(3,4)  (6 steps)
# Monty Hall, 100000 trials: stay 0.334, switch 0.666
# 2 eggs, 100 floors: minimum worst-case drops = 14 ; handshakes among 10 people: C(10,2) = 45
# (10a+5)^2 = a(a+1) then 25: true for a = 1..49 ; 97*96 = 9312 ; x11 trick checked only for no-carry two-digit numbers
# 25 horses / 5 tracks -> 7 races and the 2-rope 45-minute puzzle: NOT verified here`, note:NOTE},
  mistakes:[
    `**Bina tareeke ke sirf jawab.** Interviewer soch dekhna chahta.`,
    `**Monty Hall ko 50-50 maanna.** Mere 1 lakh trial me switch 0.666.`],
  quiz:[
    {q:`100 darwaaze: antim me kaun khule?`, a:`**1, 4, 9, ..., 100 (perfect squares).**`},
    {q:`Monty Hall me switch?`, a:`**~0.666 (mere simulation me 0.666 vs stay 0.334).**`}],
  recap:`Nukkad analogy, 100 darwaaze, jug, Monty Hall, 2 anda, handshake, mental math, x11 seema, bolkar sochna, 25 ghode (not run), rope (not run), galtiyan.`,
  can:[`Prasiddh puzzles ko tareeke ke saath bata sakte ho.`, `Mental-math tricks ko jaanch sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
