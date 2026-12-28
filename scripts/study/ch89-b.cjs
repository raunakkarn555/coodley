// Stage 6.4 · Chapter c6-4-1 Aptitude & Reasoning · topics 6-11
const NOTE = 'Formulas maine Python se brute-force/simulation se jaanche (asli output likha); examples meri chuni hui chhoti problems hain, asli test ke nahi. Campus tests ka asli pattern maine nahi padha: "verify karo". Seating-puzzle aur syllogism ke solver mere chhote scripts hain (chhoti universe tak). Ye taiyari-guide hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'trend', title:'Simple and compound interest',
  hook:`Interest ke sawal asli ganit se: **P=10,000, r=10%, 2 saal: SI = 2,000, CI = 2,100, antar 100 (formula P x r^2/10000 = 100). Half-yearly compounding par 10,000 ka 2 saal me 12,155.06, yearly par 12,100. Rule of 72 vs exact doubling saal: r=2: 36.0 vs 35.0; r=6: 12.0 vs 11.9; r=8: 9.0 vs 9.01; r=12: 6.0 vs 6.12; r=18: 4.0 vs 4.19; r=36: 2.0 vs 2.25.**`,
  points:[
    `**Analogy:** SI seedhi sadak (roz barabar), CI sadak jo har saal chaudi hoti (byaaj par byaaj).`,
    `**SI (asli):** P x r x n/100 = 10,000 x 10 x 2/100 = 2,000.`,
    `**CI (asli):** P(1+r/100)^n - P = 10,000 x 1.21 - 10,000 = 2,100.`,
    `**2 saal ka antar (asli):** CI - SI = 100 = P x r^2/10000 (formula check: 10,000 x 100/10000 = 100).`,
    `**Half-yearly (asli):** rate aadha (5%), periods double (4): 10,000 x 1.05^4 = 12,155.06 vs yearly 12,100.00.`,
    `**Rule of 72 (asli, mera table):** r=2: 36.0 vs asli 35.0; 6: 12.0 vs 11.9; 8: 9.0 vs 9.01; 12: 6.0 vs 6.12; 18: 4.0 vs 4.19; 36: 2.0 vs 2.25.`,
    `**Seekh:** rule of 72 8% ke aas-paas sabse sahi, bahut chhote/bade rate par door.`,
    `**Amount vs interest:** CI poochha to interest (A - P) dena.`,
    `**Installment/EMI (theory):** is page me nahi chalaya.`,
    `**Real-life:** bank ka asli compounding/tax alag; maine nahi dekha, verify karo.`,
    `**Seema:** ek P, ek r ke examples.`,
    `**Galtiyan:** (1) **SI aur CI ka mel.** (2) **Half-yearly me rate aur period dono na badalna.** (3) **Amount ko interest samajhna.** (4) **Rule of 72 ko exact maan lena (table dekho).** (5) **Mere examples ko poora chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python
# P=10000, r=10%, n=2: SI = 2000 ; CI = 10000*1.1**2 - 10000 = 2100 ; difference 100 = P*r*r/10000
# half-yearly 10%: 10000*(1.05)**4 = 12155.06 ; yearly: 12100.00
# rule of 72 vs exact doubling time ln2/ln(1+r):
#   r=2: 36.0 vs 35.0 | 6: 12.0 vs 11.9 | 8: 9.0 vs 9.01 | 12: 6.0 vs 6.12 | 18: 4.0 vs 4.19 | 36: 2.0 vs 2.25`, note:NOTE},
  mistakes:[
    `**Half-yearly me sirf period double karna.** Rate bhi aadha.`,
    `**Rule of 72 ko exact maan lena.** Mere table me 36% par 2.0 vs 2.25.`],
  quiz:[
    {q:`CI aur SI ka 2 saal ka antar?`, a:`**P x r^2/10000 (mere example me 100).**`},
    {q:`Rule of 72 kab sabse sahi?`, a:`**Lagbhag 8% par (9.0 vs 9.01).**`}],
  recap:`Sadak analogy, SI, CI, antar, half-yearly, rule of 72, seekh, amount vs interest, EMI, real-life, seema, galtiyan.`,
  can:[`SI aur CI ke sawal hal kar sakte ho.`, `Rule of 72 ki seema samjha sakte ho.`]},

{ i:7, icon:'repeat', title:'Permutations, combinations and probability',
  hook:`P&C me formula aur seedhi ginti dono se milaya (asli): **BANANA ke arrangements 60 (formula 6!/(3!2!) = 60, brute 60). 5 log, A-B saath: 48 (formula 4! x 2, brute 48). 3 chunna 8 me se: 56. Do pasa jod 7: 1/6; kam se kam ek 6: 11/36. 3 sikke me ek-hi 2 head: 3/8. Do kaardon me dono ikke: 1/221. Birthday paradox: 23 logon me kisi ek ka same janmdin: formula 0.5073, simulation (20,000 baar) 0.5038.**`,
  points:[
    `**Analogy:** ladoo ke dabbe: kitne tareeke se chuna/sajaya.`,
    `**Permutation (asli):** BANANA: 6!/(3! x 2!) = 60; sabhi arrangements ginkar bhi 60.`,
    `**Saath baithna (asli):** 5 me A-B saath: 4! x 2 = 48; brute 48.`,
    `**Combination (asli):** C(8,3) = 56; seedhi ginti 56. 5 ladke me 2 aur 4 ladki me 1: C(5,2) x C(4,1) = 40.`,
    `**Do pasa (asli):** jod 7: 6/36 = 1/6; kam se kam ek 6: 11/36.`,
    `**3 sikke (asli):** theek 2 head: 3/8.`,
    `**Do kaard (asli):** dono ikke: C(4,2)/C(52,2) = 1/221 = 0.00452.`,
    `**Birthday paradox (asli):** 23 log: formula 0.5073; simulation (20,000 baar, seed 1) 0.5038: andaza ke paas.`,
    `**Seekh:** ginti aur formula milao; probability = anukool/kul (barabar sambhav).`,
    `**Circular (asli, page 11):** 6 log round table: 5! = 120; do saath: 4! x 2 = 48.`,
    `**Seema:** chhoti ginti; simulation random, har baar thoda alag.`,
    `**Galtiyan:** (1) **Repeated akshar ko divide na karna.** (2) **Saath baithne me x2 bhoolna.** (3) **Order matter par C use.** (4) **"Kam se kam ek" me complement na lena.** (5) **Simulation ke ek run ko exact maan lena.**`
  ],
  code:{demo:false, src:`# Real Python (itertools / math / random)
# BANANA: 6!/(3!2!) = 60 ; brute set(permutations) = 60 | A,B together of 5: 4!*2 = 48 ; brute 48 | C(8,3)=56
# two dice sum 7: 1/6 ; at least one six: 11/36 ; 3 coins exactly 2 heads: 3/8 ; two aces from 52: 1/221
# birthday, 23 people: formula 0.5073 ; simulation 20000 trials 0.5038 (random, seed 1)`, note:NOTE},
  mistakes:[
    `**Repeated akshar wale arrangement me divide na karna.** BANANA 720 nahi, 60.`,
    `**"Kam se kam ek" me complement na lena.** 1 - P(koi nahi).`],
  quiz:[
    {q:`BANANA ke arrangements?`, a:`**60 (6!/(3!2!), brute se bhi 60).**`},
    {q:`Do pasa, jod 7?`, a:`**1/6.**`}],
  recap:`Ladoo analogy, permutation, saath baithna, combination, do pasa, 3 sikke, kaard, birthday, seekh, circular, seema, galtiyan.`,
  can:[`P&C ke sawal formula aur ginti dono se jaanch sakte ho.`, `Simple probability nikal sakte ho.`]},

{ i:8, icon:'clock2', title:'Averages, ages, partnerships, calendars, clocks',
  hook:`Is page ke saare nateeje Python se: **5 sankhyaon ka average 20, naya jodne par 22: nayi sankhya 32. Umar: pitaji beta ke 3 guna, 12 saal baad 2 guna: beta 12 (brute bhi 12). Partnership 2000 x 12 mahine aur 3000 x 8 mahine: munaafa 1:1. 15 Aug 1947: Friday; 26 Jan 1950: Thursday (datetime). 1900..2000 me 25 leap saal, 1900 leap nahi. 100 saal me 5 odd days, 400 saal me 0. Ghadi 3:00 par 90 degree, 3:15 par 7.5, 7:20 par 100; 12 ghante me haath 11 baar milte (pehli 65.455 min par).**`,
  points:[
    `**Analogy:** kaaleiyaa-ghadi ka hisaab: din, taareekh aur suiyon ka naach.`,
    `**Average (asli):** 5 ka avg 20 (yog 100); 6 ka avg 22 (yog 132): nayi sankhya 32.`,
    `**Umar (asli):** beta s: 3s + 12 = 2(s + 12): s = 12 (brute-force se bhi 12; pitaji 36, 12 saal baad 48 = 2 x 24).`,
    `**Partnership (asli):** nivesh x samay: 2000x12 = 24,000; 3000x8 = 24,000: ratio 1:1.`,
    `**Calendar (asli, Python datetime):** 15 August 1947: Friday; 26 January 1950: Thursday.`,
    `**Leap saal (asli):** 1900..2000 (inclusive) me 25; 1900 leap nahi (100 se bhaag, 400 se nahi).`,
    `**Odd days (asli):** 100 saal me 5; 400 saal me 0 (isliye 400-saal ka chakra).`,
    `**Ghadi ka kona (asli):** angle = |30h - 5.5m|: 3:00 -> 90; 3:15 -> 7.5; 7:20 -> 100 (chhota kona).`,
    `**Haath milna (asli):** 12 ghante me 11 baar, pehli 12:00 ke baad 720/11 = 65.455 min (1 h 5 5/11 min); 24 ghante me 22.`,
    `**Seekh:** ghadi: minute ka haath 6 degree/min, ghante ka 0.5 degree/min: antar 5.5 degree/min.`,
    `**Seema:** meri chuni problems; saare calendar-prakar nahi.`,
    `**Galtiyan:** (1) **1900 ko leap ginna.** (2) **Chhota/bada kona gadbad.** (3) **Average me yog ka fark na lena.** (4) **Partnership me samay bhoolna.** (5) **Mere udaharan ko poora chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python
# average: 5 numbers avg 20, six numbers avg 22 -> new number 22*6 - 20*5 = 32
# ages: 3s + 12 = 2(s + 12) -> s = 12 (brute force 1..99 gives [12])
# partnership: 2000*12 : 3000*8 = 1 : 1
# datetime: 1947-08-15 Friday, 1950-01-26 Thursday ; leap years 1900..2000 = 25 (1900 is not leap)
# odd days: 100 years -> 5, 400 years -> 0
# clock angle |30h - 5.5m|: 3:00 = 90, 3:15 = 7.5, 7:20 = 100 ; hands overlap 11 times per 12 h (first at 720/11 = 65.455 min)`, note:NOTE},
  mistakes:[
    `**1900 ko leap saal ginna.** 100 se bhaag, 400 se nahi.`,
    `**Ghadi me chhota kona bhoolna.** 360 se bada ho to 360 - angle.`],
  quiz:[
    {q:`3:15 par kona?`, a:`**7.5 degree.**`},
    {q:`400 saal me odd days?`, a:`**0.**`}],
  recap:`Kaaleiya analogy, average, umar, partnership, calendar, leap saal, odd days, ghadi ka kona, haath milna, seekh, seema, galtiyan.`,
  can:[`Calendar aur ghadi ke sawal hal kar sakte ho.`, `Umar ke sawal ko equation se kar sakte ho.`]},

{ i:9, icon:'activity', title:'Data interpretation — tables, bar graphs, pie charts, caselets',
  hook:`Data interpretation me ganit se zyada approximation ka khel. Asli ganit: **pie chart me A=120, B=80, C=50, D=50 (kul 300): kon 144, 96, 60, 60 degree (jod 360). 80 se 100 ka badhaav +25%, 100 se 80 ka ghatav -20% (asymmetric). 100 se 144 do saal me CAGR = 20%.** Yaani percentage ko fraction (1/3, 1/6, 1/8) me soch kar tez hisaab.`,
  points:[
    `**Analogy:** report-card padhna: kaun kitna, kisme badhaa, kisme ghata.`,
    `**Pie angle (asli):** value/kul x 360: A 144, B 96, C 60, D 60; jod 360.`,
    `**% se fraction:** 33.33 = 1/3, 16.67 = 1/6, 12.5 = 1/8: hisaab tez.`,
    `**Growth asymmetric (asli):** 80 -> 100 = +25%; 100 -> 80 = -20%.`,
    `**CAGR (asli):** 100 -> 144 do saal me: (144/100)^(1/2) - 1 = 0.2 (20% saalaana).`,
    `**Table:** pehle titles/units padho (lakh, crore, %).`,
    `**Bar graph:** do bars ka antar vs ratio; axis shuru kahan se (0 se?).`,
    `**Caselet:** shabdon me diye data ko pehle table me bharo.`,
    `**Approximation:** options door ho to ~10% rounding chalega; paas ho to nahi.`,
    `**Time:** DI ek set me 4-5 sawal; data samajhne me samay lagta (andaza, verify karo).`,
    `**Seema:** mere data nakli, asli test ke nahi; asli DI ke chart maine nahi diye.`,
    `**Galtiyan:** (1) **Units (lakh/crore) bhoolna.** (2) **% badhaav aur % points ko ek maan lena.** (3) **Galat base par %.** (4) **Axis shuru par dhyaan na dena.** (5) **Approximation bahut paas ke options par.**`
  ],
  code:{demo:false, src:`# Real Python (made-up data)
# pie values A=120, B=80, C=50, D=50 (total 300): angles 144.0, 96.0, 60.0, 60.0 (sum 360)
# 80 -> 100: +25.0% ; 100 -> 80: -20.0%   (not symmetric)
# CAGR 100 -> 144 in 2 years: (144/100)**0.5 - 1 = 0.2
# fraction habits: 33.33% = 1/3, 16.67% = 1/6, 12.5% = 1/8`, note:NOTE},
  mistakes:[
    `**Units (lakh/crore) bhoolna.** Table ke upar dekho.`,
    `**Galat base par percentage.** 80 se 100 +25%, 100 se 80 -20%.`],
  quiz:[
    {q:`Pie me A=120, kul 300: kona?`, a:`**144 degree.**`},
    {q:`100 se 144, 2 saal: CAGR?`, a:`**20%.**`}],
  recap:`Report-card analogy, pie angle, % se fraction, growth, CAGR, table, bar graph, caselet, approximation, time, seema, galtiyan.`,
  can:[`Pie aur growth ke sawal tez hal kar sakte ho.`, `% aur base ka fark samjha sakte ho.`]},

{ i:10, icon:'bulb', title:'Logical reasoning — series, coding-decoding, blood relations, direction sense',
  hook:`Reasoning ke prakar maine chhote code se jaanche (asli): **series 2, 6, 12, 20, 30 ka agla 42 (n x (n+1); antar 4, 6, 8, 10, 12). Coding: CAT +2 shift = ECV, wapas CAT. Ulte alphabet (A=26) me CAT ka yog 57, seedhe me 24. Direction sense: N 5, R, 3, R, 2, L, 4 ke baad (7, 3) par, shuru se doori 7.62 (Pythagoras).** Blood relations ka maine koi code nahi chalaya (page par theory).`,
  points:[
    `**Analogy:** paheli bujhna: pehle pattern pehchano, phir agla nikaalo.`,
    `**Series (asli):** 2, 6, 12, 20, 30: n(n+1): agla 6x7 = 42; antar (4, 6, 8, 10) har baar +2, agla antar 12.`,
    `**Coding (asli):** CAT me har akshar +2: ECV; -2 karke CAT.`,
    `**Ulta alphabet (asli):** A=26 ... Z=1: CAT = 24 + 26 + 7 = 57; seedhe A=1: 3+1+20 = 24.`,
    `**Direction sense (asli):** coordinates: uttar 5 (0,5), daaye (purab) 3 (3,5), daaye (dakshin) 2 (3,3), baaye (purab) 4 (7,3); doori sqrt(7^2+3^2) = 7.62.`,
    `**Seekh:** diagram/coordinates banao, dimaag se nahi.`,
    `**Blood relations (theory, chalaya nahi):** family-tree banao: "pita ka beta" = bhai/main, "behen ka pati" etc. Gender ka dhyan.`,
    `**Series ke prakar:** antar, guna, square/cube, do series milkar.`,
    `**Coding ke prakar:** shift, ulta, position ka jod, number-code.`,
    `**Time:** pehle 20-30 s me pattern na mile to chhodo (page 13).`,
    `**Seema:** chhote udaharan, sab prakar nahi.`,
    `**Galtiyan:** (1) **Sirf pehla antar dekhna.** (2) **Direction me baayen/daayen ulta.** (3) **Coding me alphabet wrap bhoolna (Z ke baad A).** (4) **Blood relation bina tree ke.** (5) **Mere script ke ek-do udaharan ko poora chapter maan lena.**`
  ],
  code:{demo:false, src:`# Real Python
# series 2, 6, 12, 20, 30 -> n*(n+1): next 42 ; differences 4, 6, 8, 10, (12)
# caesar +2: cat -> ecv ; back -2 -> cat
# alphabet positions: normal a=1: cat = 3+1+20 = 24 ; reversed a=26: sum = 57
# walk: N5, R, 3, R, 2, L, 4 -> end (7, 3), straight distance sqrt(58) = 7.62
shift = lambda s, k: ''.join(chr((ord(c) - 97 + k) % 26 + 97) for c in s)`, note:NOTE},
  mistakes:[
    `**Direction me left/right ulta.** Coordinates banao.`,
    `**Sirf pehla antar dekh kar series maan lena.** Doosra antar bhi dekho.`],
  quiz:[
    {q:`2, 6, 12, 20, 30 ke baad?`, a:`**42.**`},
    {q:`N5, R3, R2, L4 ke baad doori?`, a:`**Mere script me (7,3) par, shuru se 7.62.**`}],
  recap:`Paheli analogy, series, coding, ulta alphabet, direction sense, seekh, blood relations, series ke prakar, coding ke prakar, time, seema, galtiyan.`,
  can:[`Series aur coding ke sawal hal kar sakte ho.`, `Direction sense coordinates se kar sakte ho.`]},

{ i:11, icon:'grid', title:'Seating arrangements, puzzles, syllogisms, Venn diagrams',
  hook:`Seating aur syllogism ko maine brute-force se solve kiya (asli). **Meri pehli "5 log ek row" paheli (A bilkul B ke baaye, C D se pehle, E kisi chhor par nahi) ke 6 hal nikle: yaani paheli galat banayi thi (ek hi hal hona chahiye).** Ek aur clue "A beech me" jodne par ek hi hal: CEABD. Syllogism (model-check chhoti duniya me): "All A are B; All B are C => All A are C" sahi; "All A are B; Some B are C => Some A are C" galat (counter-model hai); "Some A are B; All B are C => Some A are C" sahi; "No A is B; All C are B => No A is C" sahi. Venn: 60 chai, 45 coffee, 20 dono, 100 log: koi nahi 15.`,
  points:[
    `**Analogy:** shatranj ki chaal: sharton ko ek-ek karke dekho, jo toote wo hata do.`,
    `**Seating brute force (asli):** 5 log ke 120 arrangements me sharton se chhaantna. Meri sharton ke 6 hal: ABCED, ABECD, CABED, CDEAB, CEABD, CEDAB.`,
    `**Meri galti (asli):** sawal me ek hi hal hona chahiye; mera paheli 6 hal wala nikla, yaani clue kam the.`,
    `**Ek aur clue (asli):** A beech me: ek hi hal CEABD.`,
    `**Circular (asli):** 6 log round table: 5! = 120; do saath: 4! x 2 = 48.`,
    `**Syllogism model-check (asli):** 3 elements ki duniya me A, B, C ke har subset ka combination jaanch (512 models).`,
    `**Valid (asli):** All A are B + All B are C => All A are C: sahi.`,
    `**Invalid (asli):** All A are B + Some B are C => Some A are C: galat, counter-model milta hai.`,
    `**Valid (asli):** Some A are B + All B are C => Some A are C; No A is B + All C are B => No A is C: dono sahi.`,
    `**Venn (asli):** 60 + 45 - 20 = 85 kam se kam ek; 100 me 15 koi nahi.`,
    `**Seema:** model-check sirf 3 elements tak; chhoti universe me jo galat, wo galat hi hota, par "sahi" sabit karne ke liye aur bade check chahiye (meri rai).`,
    `**Galtiyan:** (1) **Seating me sharten ek-ek karke na chhaantna.** (2) **Syllogism ko aam gyaan se hal karna.** (3) **Venn me dono ko do baar ginna.** (4) **Circular me (n-1)! bhoolna.** (5) **Mere chhote solver ko pura saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real Python brute force
# row of 5: A immediately left of B, C before D, E not at either end -> 6 solutions (my puzzle was under-constrained)
#   ABCED ABECD CABED CDEAB CEABD CEDAB ; adding "A in the middle" -> only CEABD
# syllogism model-check over subsets of a 3-element universe:
#   All A are B + All B are C => All A are C : True
#   All A are B + Some B are C => Some A are C : False (counter-model)
#   Some A are B + All B are C => Some A are C : True ; No A is B + All C are B => No A is C : True
# Venn: 100 - (60 + 45 - 20) = 15`, note:NOTE},
  mistakes:[
    `**Seating me sharten ek-ek karke na chhaantna.** Mere test me 6 hal se ek tak.`,
    `**Syllogism ko aam gyaan se hal karna.** Sirf diye gaye statement par.`],
  quiz:[
    {q:`"All A are B; Some B are C" se "Some A are C"?`, a:`**Galat: counter-model milta (mere model-check me False).**`},
    {q:`Venn: 60, 45, 20 dono, 100 log: koi nahi?`, a:`**15.**`}],
  recap:`Shatranj analogy, seating brute force, meri galti, ek aur clue, circular, model-check, valid, invalid, valid 2, Venn, seema, galtiyan.`,
  can:[`Seating ke sawal sharten chhaant kar hal kar sakte ho.`, `Syllogism ko counter-model se parakh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
