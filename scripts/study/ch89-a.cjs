// Stage 6.4 · Chapter c6-4-1 Aptitude & Reasoning · topics 0-5
const NOTE = 'Is chapter ke saare formulas/shortcuts maine Python me brute-force ya simulation se jaanche (jahan "asli" likha hai wahan output jaisa mila waisa). Par numbers/examples meri chuni hui chhoti problems hain, asli campus-test ke sawal nahi. Campus tests (TCS NQT, Infosys, Wipro, Accenture, Cognizant, Capgemini) ka asli pattern, sections, marking aur cutoff maine NAHI padha: search me sirf third-party sites mili, official nahi, aur pattern har saal badalta hai: "verify karo" (company ka official portal). Ye taiyari-guide hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'clipboard', title:'How campus placement tests are structured — TCS NQT, Infosys, Wipro, Accenture, Cognizant, Capgemini',
  hook:`Campus test ka dhaancha (sections, samay, marking) **maine official source se nahi padha:** search me TCS NQT ke liye sirf third-party sites (faceprep, naukri, guvi, prepinsta jaisi) dikhi, official nahi. Pattern har saal aur har company me badalta hai, isliye **is page par koi sankhya (kitne sawal, kitne minute, cutoff) nahi likhunga; "verify karo": company ka official portal/placement cell.** Is chapter ke baaki pages me aptitude ke formulas hain, jo maine asli Python se jaanche.`,
  points:[
    `**Analogy:** shaadi ka muhurat: har saal tithi alag; panditji (official source) se hi pakki taareekh.`,
    `**Companies (syllabus):** TCS NQT, Infosys, Wipro, Accenture, Cognizant, Capgemini.`,
    `**Maine kya padha:** koi official pattern nahi. TCS NQT ke liye search me sirf third-party lekh mile.`,
    `**Kyu sankhya nahi:** sections/samay/marking badalte rehte; purani sankhya galat ho sakti, isliye likhi nahi.`,
    `**Aam dhaancha (aam samajh, verify karo):** aptitude (quantitative), reasoning, verbal; kai jagah coding bhi.`,
    `**Kahan se pakka:** company ka official portal, placement cell, recruiter ka email.`,
    `**Taiyari ka tareeka (meri rai):** topics (agle pages) -> timer ke saath practice -> mock test -> galtiyon ka analysis.`,
    `**Negative marking:** kuch me hoti, kuch me nahi; **kis me, verify karo.** Mere gannit ke liye page 13 dekho (maine formula chalaya).`,
    `**Calculator:** zyadatar online tests me allowed ya nahi, company par; **verify karo.**`,
    `**Sectional cutoff:** ho sakta; ek section kamzor ho to khatra (aam samajh, verify karo).`,
    `**Nahi chalaya:** kisi company ka asli test, uska pattern ya cutoff. **Verify karo.**`,
    `**Galtiyan:** (1) **Third-party/purani sankhya ko pakka maan lena.** (2) **Official pattern na dekhna.** (3) **Sirf ek company ke pattern par taiyari.** (4) **Sectional cutoff ignore.** (5) **Mere "koi sankhya nahi" ko lapravahi samajhna: yahi sahi tareeka hai.**`
  ],
  code:{demo:false, src:`# No official placement-test pattern was read (only third-party pages appeared in search).
# So this page gives NO numbers for questions / minutes / cutoffs: verify karo on the company's official portal.
# What I did verify (the next pages): the maths formulas, by brute force in Python.
# Preparation loop (my opinion): learn topic -> timed practice -> mock -> analyse every wrong answer`, note:NOTE},
  mistakes:[
    `**Third-party ya purani sankhya ko pakka maan lena.** Official portal dekho.`,
    `**Sirf ek company ke pattern par taiyari.** Kai pattern ke liye mool mazboot karo.`],
  quiz:[
    {q:`Pattern ke baare me maine kya padha?`, a:`**Koi official nahi; third-party hi mile, isliye sankhya nahi, verify karo.**`},
    {q:`Pakki jaankari kahan se?`, a:`**Company ka official portal ya placement cell.**`}],
  recap:`Muhurat analogy, companies, maine kya padha, kyu sankhya nahi, aam dhaancha, pakka source, taiyari ka tareeka, negative marking, calculator, sectional cutoff, nahi chalaya, galtiyan.`,
  can:[`Pattern ke liye sahi source dhundh sakte ho.`, `Sankhya ki seema samjha sakte ho.`]},

{ i:1, icon:'hash', title:'Number system, HCF/LCM, divisibility and remainders',
  hook:`Number system ke formulas maine Python se brute-force jaanche (asli): **HCF x LCM = a x b: 300 x 300 jodon me 0 apvaad. Divisibility rules (3, 9, 11, 4, 8) 1 se 2 lakh tak: 0 galat. 7 ke powers ka antim ank [7, 9, 3, 1] ka chakra; 100! ke aakhir me 24 zero; 360 ke 24 factor (formula 4x3x2 = 24); 2^100 mod 7 = 2.**`,
  points:[
    `**Analogy:** ginti ka tarazu: har ank ka apna "vazan" aur kuch jodon ka rishta (HCF/LCM).`,
    `**HCF x LCM = a x b (asli):** 1 se 300 ke har jode (a, b) ke liye gcd(a,b) x lcm(a,b) == a x b; **violations 0.** (do sankhyaon ke liye, teen ke liye nahi.)`,
    `**3 aur 9 ka niyam (asli):** ankon ka jod 3 (ya 9) se bhaag ho to sankhya bhi; 1..2,00,000 me mismatch 0.`,
    `**11 ka niyam (asli):** vikalp-sthano ke ankon ke jod ka antar 11 se bhaag; mismatch 0.`,
    `**4 aur 8 ka niyam (asli):** aakhri 2 (ya 3) ankon se; mismatch 0.`,
    `**Antim ank ka chakra (asli):** 7^n ka antim ank n=1..8: 7, 9, 3, 1, 7, 9, 3, 1; 2^n: 2, 4, 8, 6, 2, 4, 8, 6. Chakra 4 ka. Isliye 7^100 ka antim ank = 1 (100 bhaag 4 = 0 bacha).`,
    `**Trailing zeros of 100! (asli):** 100//5 + 100//25 = 24; seedhe 100! ginne par bhi 24.`,
    `**Factors ki ginti (asli):** 360 = 2^3 x 3^2 x 5: (3+1)(2+1)(1+1) = 24; seedhi ginti bhi 24.`,
    `**Remainder (asli):** 2^100 ko 7 se bhaag: 2 bacha (Python pow(2,100,7)). Chakra: 2^3 = 8 = 1 (mod 7), 100 = 3x33 + 1, to 2^1 = 2.`,
    `**Shortcut ka kaam:** pehle formula se, phir (practice me) Python se jaanch lo.`,
    `**Seema:** meri jaanch sirf chuni hui seema (jaise 1..2,00,000) me; "sab sankhyaon par sach" ka saboot nahi (par ye rules prasiddh hain).`,
    `**Galtiyan:** (1) **HCF x LCM = a x b ko 3 sankhyaon par lagana.** (2) **Antim ank ka chakra bina n mod 4 ke.** (3) **Factors me prime-power +1 bhoolna.** (4) **Zero ginne me sirf 5 ka ek hi power.** (5) **Mere brute-force ko pura saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real Python brute-force checks
# gcd(a,b)*lcm(a,b)==a*b for all 1..300 x 1..300: violations 0
# divisibility rules 3,9,11,4,8 for n in 1..200000: mismatches 0
# last digit of 7^n (n=1..8): 7 9 3 1 7 9 3 1 ; of 2^n: 2 4 8 6 2 4 8 6
# trailing zeros of 100! = 24 (formula 100//5 + 100//25 = 24 ; direct count 24)
# factors of 360 = 24 ; formula (3+1)(2+1)(1+1) = 24 ; pow(2,100,7) = 2`, note:NOTE},
  mistakes:[
    `**HCF x LCM = a x b ko teen sankhyaon par lagana.** Ye sirf do ke liye.`,
    `**Antim ank ke chakra me n mod 4 bhoolna.** 7^100 = 1.`],
  quiz:[
    {q:`HCF x LCM kab = a x b?`, a:`**Do sankhyaon ke liye (mere test me 300x300 me 0 apvaad).**`},
    {q:`100! ke aakhir me zero?`, a:`**24 (100//5 + 100//25), seedhi ginti se bhi 24.**`}],
  recap:`Tarazu analogy, HCF x LCM, 3/9 niyam, 11 ka niyam, 4/8, antim ank chakra, trailing zeros, factors, remainder, shortcut, seema, galtiyan.`,
  can:[`Number system ke shortcuts ko jaanch sakte ho.`, `Remainder aur chakra ke sawal hal kar sakte ho.`]},

{ i:2, icon:'calc', title:'Percentages, profit and loss, discount',
  hook:`Percentage ke sawalon me log "+20% phir -20%" par atakte. Maine seedha ganit chalaya (asli): **+20% phir -20% = 0.96 (net -4%); +10% phir -10% = 0.99; +50% phir -50% = 0.75. 20% aur 10% do successive discount = 28% (30% nahi). Same SP par ek 20% laabh aur ek 20% haani: haani 4% (x^2/100). Markup 40% aur discount 25% par laabh 5%. 900 g ko 1 kg bechne par laabh 11.11%.**`,
  points:[
    `**Analogy:** dukaan ka bhaav: pehle badhaya, phir ghataya, kimat wapas wahi nahi aati.`,
    `**Successive change (asli):** +20% phir -20%: 100 x 1.2 x 0.8 = 96, yaani -4%. Formula: -x^2/100 = -4 (x=20).`,
    `**Doosre udaharan (asli):** +10%, -10% = 0.99; +50%, -50% = 0.75.`,
    `**Do discount (asli):** 20% phir 10%: 100 x 0.8 x 0.9 = 72, kul discount 28% (jodna 30% galat).`,
    `**Same SP, ek laabh ek haani (asli):** 20% dono par haani hamesha x^2/100 = 4%.`,
    `**Markup aur discount (asli):** CP 100, markup 40% (140), discount 25% (105): laabh 5%.`,
    `**Laabh % ka aadhaar:** hamesha CP par (SP=120, CP=100 -> 20%). Discount % ka aadhaar marked price.`,
    `**Jhoota tarazu (asli):** 900 g ko 1 kg bechne par laabh = (1000-900)/900 = 11.11%.`,
    `**Growth asymmetric:** 80 se 100: +25%; 100 se 80: -20% (alag aadhaar).`,
    `**Shortcut:** fraction yaad: 12.5% = 1/8, 16.67% = 1/6, 33.33% = 1/3; tezi aati hai.`,
    `**Seema:** ye meri chuni hui chhoti problems hain, asli test ke sawal nahi.`,
    `**Galtiyan:** (1) **+x% aur -x% ko barabar maan lena (0.96, 0.99, 0.75 dekho).** (2) **Discount jodna.** (3) **Laabh % marked price par nikalna.** (4) **Aadhaar bhoolna.** (5) **Mere chuni hui examples ko poora syllabus maan lena.**`
  ],
  code:{demo:false, src:`# Real Python arithmetic
# 1.2*0.8 = 0.96 (net -4%) ; 1.1*0.9 = 0.99 ; 1.5*0.5 = 0.75
# discounts 20% then 10%: 100 - 100*0.8*0.9 = 28.0 % (not 30)
# same SP, one +20% and one -20% on CP: net loss = 20**2/100 = 4.0 %
# markup 40% then discount 25%: 1.4*0.75 - 1 = +5.0 %
# 900 g sold as 1 kg: (1000-900)/900 = 11.11 % gain`, note:NOTE},
  mistakes:[
    `**+x% aur -x% ko barabar maan lena.** Net -x^2/100.`,
    `**Discount seedha jodna.** 20% + 10% = 28%, 30% nahi.`],
  quiz:[
    {q:`+20% phir -20% ka nateeja (mera ganit)?`, a:`**0.96, yaani net -4%.**`},
    {q:`20% aur 10% successive discount?`, a:`**28% (30% nahi).**`}],
  recap:`Bhaav analogy, successive change, udaharan, do discount, same SP, markup+discount, laabh %, jhoota tarazu, asymmetric, fraction, seema, galtiyan.`,
  can:[`Successive percentage sahi nikal sakte ho.`, `Laabh-haani ke aadhaar ki galti pakad sakte ho.`]},

{ i:3, icon:'sliders', title:'Ratio, proportion, mixtures and alligation',
  hook:`Alligation ek shortcut hai: dono ke milan ke bhaav se darje (mean) se doori ulti-cross lekar ratio. Asli jaanch: **30% aur 70% ke milan se 45%: ratio 25:15 = 5:3, check karne par mishran 45.0%. 40 L doodh me se 8 L nikaal kar paani daalna, 3 baar: doodh bacha 20.48 L (formula 40 x (1 - 8/40)^3, aur kadam-dar simulation dono 20.48).**`,
  points:[
    `**Analogy:** do tarah ki chai patti ka mel: kitna kya milaye ki swaad beech ka aaye.`,
    `**Alligation (asli):** 30% aur 70% milakar 45%: ratio = (70-45):(45-30) = 25:15 = 5:3. Check: (5x30 + 3x70)/8 = 45.0.`,
    `**Seekh:** mean mishran ke aur dono ke beech ka antar, ulte cross se ratio.`,
    `**Repeated replacement (asli):** 40 L doodh; 8 L nikaalo, 8 L paani; 3 baar: doodh = 40 x (1 - 8/40)^3 = 20.48 L.`,
    `**Kadam-dar jaanch (asli):** simulation me har baar 20% doodh ghata: 32, 25.6, 20.48.`,
    `**Ratio ka sidha upyog:** a:b = 3:5 aur yog 40 to 15 aur 25.`,
    `**Proportion:** a/b = c/d to ad = bc.`,
    `**Mishran ke sawal ki pehchaan:** "milaya", "replace kiya", "cost price alag".`,
    `**Direct/inverse:** zyada kaam-kam din (inverse) vs zyada vastu-zyada daam (direct).`,
    `**Shortcut ki jaanch:** formula aur kadam-dar dono se milao.`,
    `**Seema:** meri chuni hui 2 problems; saare mishran ke prakar nahi.`,
    `**Galtiyan:** (1) **Cross ulta na karna (3:5 ya 5:3).** (2) **Replacement me "(1 - x/V)^n" ke bajay seedha ghatana.** (3) **Ratio ko yog se na jodna.** (4) **Alag units.** (5) **Mere 2 udaharan ko pura chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python
# alligation: 30% and 70% to get 45%: ratio (70-45):(45-30) = 25:15 = 5:3 ; check (5*30 + 3*70)/8 = 45.0
# 40 L milk, remove 8 L and refill with water, 3 times:
#   formula 40*(1-8/40)**3 = 20.48 L ; step by step 32 -> 25.6 -> 20.48 L`, note:NOTE},
  mistakes:[
    `**Alligation me cross ulta na karna.** Dono taraf ka antar sahi jagah.`,
    `**Repeated replacement me seedha ghatana.** (1 - x/V)^n lagao.`],
  quiz:[
    {q:`30% aur 70% se 45% ka ratio?`, a:`**5:3 (25:15).**`},
    {q:`40 L, 8 L replace, 3 baar: doodh?`, a:`**20.48 L.**`}],
  recap:`Chai patti analogy, alligation, seekh, replacement, kadam-dar jaanch, ratio, proportion, pehchaan, direct/inverse, shortcut jaanch, seema, galtiyan.`,
  can:[`Alligation se ratio nikal sakte ho.`, `Repeated replacement ka formula laga sakte ho.`]},

{ i:4, icon:'clock', title:'Time and work, pipes and cisterns',
  hook:`Time & work me LCM method sabse tez. Asli ganit (Fraction se): **A 12 din, B 18 din: saath me 36/5 = 7.2 din (LCM 36 units: A=3, B=2 per din, 36/5 = 7.2). Pipe: bharne me 6 ghante, khaali karne me 9 ghante, dono khule: 18 ghante. A 10 din, B 15 din, A 4 din kaam karke gaya: baaki kaam B 9 din me.**`,
  points:[
    `**Analogy:** do mazdoor ek deewar banate: har ek ka roz ka hissa jodo.`,
    `**Saath ka formula (asli):** 1/(1/12 + 1/18) = 36/5 = 7.2 din.`,
    `**LCM method (asli):** kul kaam = LCM(12,18) = 36 units; A: 36/12 = 3 /din, B: 36/18 = 2 /din; saath 5 /din; 36/5 = 7.2 din.`,
    `**Pipes (asli):** bharne wala 1/6, khaali karne wala 1/9: 1/6 - 1/9 = 1/18 => 18 ghante.`,
    `**Beech me chhodna (asli):** A 10 din, B 15 din; A 4 din kiya = 4/10; baaki 6/10; B ka rate 1/15: 9 din.`,
    `**Exact fractions:** Python ke Fraction se (decimal ki galti nahi); 36/5, 18, 9.`,
    `**Seekh:** "kaam = 1" maanke fractions ya LCM units; dono ek hi jawab.`,
    `**Efficiency:** kam din = zyada efficiency (1/din).`,
    `**Leak/khaali karne wale:** minus ka chinh.`,
    `**Alternate din kaam:** do-din ka chakra; pehle ek chakra ka kaam nikalo (meri rai, is page me nahi chalaya).`,
    `**Seema:** meri chuni 3 problems, sab prakar nahi.`,
    `**Galtiyan:** (1) **Din seedhe jodna (12+18).** (2) **Pipes me minus bhoolna.** (3) **Beech me chhodne par baaki kaam na nikalna.** (4) **Decimal rounding.** (5) **Mere 3 udaharan ko pura chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python (Fraction)
# A 12 d, B 18 d together: 1/(1/12 + 1/18) = 36/5 = 7.2 days ; LCM 36: A=3/d, B=2/d, 36/5 = 7.2
# fill pipe 6 h, empty pipe 9 h, both open: 1/(1/6 - 1/9) = 18 h
# A 10 d, B 15 d, A works 4 days then leaves: remaining (1 - 4/10) / (1/15) = 9 days`, note:NOTE},
  mistakes:[
    `**Din seedhe jodna.** Rate (1/din) jodo.`,
    `**Pipes me khaali karne wale ka minus bhoolna.**`],
  quiz:[
    {q:`A 12 din, B 18 din saath?`, a:`**36/5 = 7.2 din.**`},
    {q:`Bharne 6 h, khaali 9 h, dono khule?`, a:`**18 ghante.**`}],
  recap:`Mazdoor analogy, saath ka formula, LCM method, pipes, beech me chhodna, Fraction, seekh, efficiency, leak, alternate din, seema, galtiyan.`,
  can:[`LCM method se kaam ke sawal hal kar sakte ho.`, `Pipes ke rate ko sahi jod-ghata sakte ho.`]},

{ i:5, icon:'ffwd', title:'Time, speed and distance, trains, boats and streams',
  hook:`Speed ke sawalon me "average speed" par sabse zyada galti. Asli ganit: **40 km/h upar aur 60 km/h neeche ka average speed 48 (50 nahi; 2x40x60/(40+60)). 72 km/h = 20 m/s. 150 m ki train 10 s me khamba paar kare to 15 m/s = 54 km/h. Do trains ulti dishaa me 60 aur 40 km/h, lambaai 100+140 m: 8.64 s me paar. Naav 15 km/h, dhaara 5: neeche 20, upar 10; 30 km aana-jaana 4.5 ghante.**`,
  points:[
    `**Analogy:** nadi ka bahaav: bahaav ke saath tez, ulta dheema.`,
    `**Average speed (asli):** upar 40, neeche 60 (same doori): 2x40x60/(40+60) = 48 km/h. Seedha average (50) galat.`,
    `**km/h se m/s (asli):** 72 x 5/18 = 20 m/s; ulta x 18/5.`,
    `**Train khambe ko (asli):** lambaai/samay: 150/10 = 15 m/s = 54 km/h.`,
    `**Do trains ulti dishaa (asli):** relative speed jodo (60+40 = 100 km/h = 27.78 m/s); kul lambaai 240 m / 27.78 = 8.64 s.`,
    `**Same dishaa:** relative speed ghatao.`,
    `**Naav-dhaara (asli):** stationary 15, dhaara 5: down 20, up 10 km/h. 30 km har taraf: 30/20 + 30/10 = 4.5 ghante.`,
    `**Seekh:** down = u + v, up = u - v; u = (down + up)/2, v = (down - up)/2.`,
    `**Unit pehle ek karo:** km/h ya m/s.`,
    `**Shortcut ki jaanch:** upar ke saare numbers Python se nikale.`,
    `**Seema:** meri chuni problems; platform/bridge wale prakar nahi chalaye.`,
    `**Galtiyan:** (1) **Average speed ka seedha average.** (2) **Units mix.** (3) **Same dishaa me jodna.** (4) **Train ki lambaai bhoolna.** (5) **Mere udaharan ko pura chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python arithmetic
# average speed, up 40 / down 60 (same distance): 2*40*60/(40+60) = 48.0 km/h (not 50)
# 72 km/h = 72*5/18 = 20 m/s ; train 150 m passes a pole in 10 s: 15 m/s = 54 km/h
# trains in opposite directions 60 + 40 km/h, lengths 100 + 140 m: 240 / ((60+40)*5/18) = 8.64 s
# boat 15 km/h still water, stream 5: downstream 20, upstream 10 ; 30 km each way = 30/20 + 30/10 = 4.5 h`, note:NOTE},
  mistakes:[
    `**Average speed ka seedha average.** Harmonic: 48, 50 nahi.`,
    `**Units mix (km/h aur m/s).** Pehle ek karo.`],
  quiz:[
    {q:`40 aur 60 km/h ka average speed?`, a:`**48 km/h (same doori).**`},
    {q:`72 km/h kitne m/s?`, a:`**20 m/s.**`}],
  recap:`Nadi analogy, average speed, km/h m/s, train khambe, do trains, same dishaa, naav-dhaara, seekh, unit, jaanch, seema, galtiyan.`,
  can:[`Average speed aur relative speed sahi nikal sakte ho.`, `Naav-dhaara ke sawal hal kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
