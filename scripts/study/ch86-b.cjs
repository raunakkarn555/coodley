// Stage 6.2 · Chapter c6-2-3 Job Search & Negotiation · topics 4-7
const NOTE = 'Vesting aur offer-comparison ka ganit maine asli Python se chalaya, par saare paise ke figures KALPANIK (INR lakh) aur equity ki keemat meri maani hui hai. Asli salary, bazaar rate, kisi company ka offer, negotiation ka natija, tax maine NAHI diya/napa: sab "verify karo", tax ke liye CA/official source. Levels.fyi, Glassdoor, Blind ka data maine nahi padha. Ye career-guidance page hai, koi code-judge nahi, na koi vitteeya/kanooni salaah.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'trend', title:'Salary negotiation — always negotiate, counteroffer with data',
  hook:`Syllabus ka niyam: hamesha negotiate karo, data ke saath counteroffer do. **Is page par koi asli salary ya bazaar-number nahi;** negotiation se kitna badhta hai maine nahi napa (verify karo). Meri rai: shaanti se, tathya ke saath, aur offer ke poore hisse dekhkar. Vitteeya/kanooni salaah nahi hai; bade faisle ke liye apna hisaab ya jaankaar se poochho.`,
  points:[
    `**Analogy:** sabzi mandi me bhaav-taav: seedha mana nahi, par tameez se aur kaaran ke saath.`,
    `**Hamesha negotiate (syllabus):** meri rai: poochhna bura nahi; **kitna aur kab milega, company par nirbhar, maine nahi napa.**`,
    `**Data ke saath counter:** apni research (agle pages: Levels.fyi, Glassdoor, Blind), apni skills aur doosre offers. **Un sites ka data maine nahi padha, verify karo.**`,
    `**Pehle offer ka poora dhaancha samjho:** sirf base nahi, bonus, equity, benefits (agla page).`,
    `**Range, ek number nahi (meri rai):** apni range batao jiska neeche ka hissa bhi tumhe manzoor ho.`,
    `**Pehle number kaun bole:** koi pakka niyam nahi; **kaun pehle bole to behtar, maine nahi parkha, verify karo.**`,
    `**Sur:** utsah aur vinamrata: "main ye role chahta hoon, kya hum is figure par baat kar sakte hain?"`,
    `**Likhit me:** final offer email me maango, mukhya sharte (joining date, base) likhit.`,
    `**Fresher/campus offers:** kai jagah fixed hote; **kitni negotiation sambhav hai, verify karo.**`,
    `**Na kehne ki taiyari:** company mana kare to bhi shaant; doosra faisla lo.`,
    `**Nahi chalaya:** asli negotiation, uska nateeja, company ki policy. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina research ke number.** (2) **Dhamki/jhooth ("mere paas 3 offers hain" jab nahi).** (3) **Sirf base par dhyan.** (4) **Likhit me na lena.** (5) **Meri rai ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# No real negotiation or salary data (opinion). A counter-offer email shape (all numbers are placeholders)
Subject: Re: Offer for Backend Engineer
Thank you for the offer; I am excited about the role and the team.
Based on my research for this role and my skills (<project/skill>), I was hoping for a base closer to <X>.
Is there flexibility on base or on <joining bonus / review timeline>?
Happy to discuss. Could you also send the full offer details in writing?`, note:NOTE},
  mistakes:[
    `**Bina research ke number bolna.** Pehle data, phir range.`,
    `**Jhooth ("mere paas 3 offers hain").** Pakda jaata hai, bharosa girta hai.`],
  quiz:[
    {q:`Counteroffer kaise?`, a:`**Vinamrata aur data ke saath, range me; likhit me.**`},
    {q:`Negotiation ke baare me maine kya napa?`, a:`**Kuch nahi; ye meri rai hai, asli salary data nahi.**`}],
  recap:`Mandi analogy, hamesha negotiate, data, poora offer, range, pehla number, sur, likhit, fresher, na ki taiyari, nahi chalaya, galtiyan.`,
  can:[`Counteroffer ka dhaancha bana sakte ho.`, `Meri seema (koi salary data nahi) bata sakte ho.`]},

{ i:5, icon:'calc', title:'Offer evaluation — base, equity (cliff, vesting), bonus, benefits, PTO, remote policy, growth path',
  hook:`Offer sirf base nahi hota. Maine **vesting ka ganit asli chalaya (4 saal, 1 saal ka cliff, uske baad mahine-mahine):** grant 4,800 units: **mahina 11 par vested 0; mahina 12 par 1,200; mahina 24 par 2,400; mahina 36 par 3,600; mahina 48 par 4,800; mahina 60 par 4,800 (rukta hai).** Aur do kalpanik offers (INR lakh, saari figures maani hui) ka tulna: **A (startup) saal-1 cash 10, equity/saal 3.0 (agar utni keemat ho); B (badi company) saal-1 cash 16.4 (14 base + 1.4 bonus + 1 joining).** Equity ki asli keemat anishchit hai, tax maine nahi joda.`,
  points:[
    `**Analogy:** kiraye ka ghar: sirf kiraya nahi, deposit, maintenance, sthaan sab dekho.`,
    `**Base:** nishchit salary. **Bharat me CTC (cost to company) aur in-hand alag hote; tax/PF ka hisaab maine nahi kiya, CA ya official source dekho.**`,
    `**Bonus/joining:** kitna nishchit, kitna sharto par; likhit me poochho.`,
    `**Equity: cliff aur vesting (asli ganit):** 4 saal, 1 saal cliff. **11 mahine par jaao to 0, 12 par 1,200 (25%), phir mahine-mahine 100 (4,800/48).** 24 par 2,400, 36 par 3,600, 48 par 4,800, uske baad aur nahi.`,
    `**Seekh:** cliff se pehle chhodne par equity 0; isliye "kab tak rukunga" sochkar.`,
    `**Do offers (kalpanik, INR lakh):** A startup: base 10, bonus 0, equity 12 total (4 saal -> 3.0/saal), joining 0. B badi company: base 14, bonus 1.4, joining 1, equity 0.`,
    `**Saal-1 ka tulna (asli ganit):** A cash 10 (equity 0 maane to 10; 50% keemat par 11.5; 100% par 13.0). B cash 16.4. **Equity ki keemat anishchit; startup equity kuch bhi na bane (0) ho sakti, ye maani hui hai.**`,
    `**Benefits/PTO/remote:** bima, chhuttiyan, WFH niyam. **Company par nirbhar; maine koi asli policy nahi padhi.**`,
    `**Growth path:** seekhne ka mauka, mentor, promotion ka raasta; sankhya me nahi par zaroori (meri rai).`,
    `**Sab likhit me:** offer letter ke saare hisse padho, shak ho to poochho.`,
    `**Nahi chalaya:** asli offers, tax, equity ki keemat, company policy. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf base dekhna.** (2) **Equity ko pakka paise maan lena.** (3) **Cliff na samajhna.** (4) **CTC aur in-hand ko ek samajhna.** (5) **Mere kalpanik figures ko asli samajhna.**`
  ],
  code:{demo:false, src:`# Real Python (all money figures are made up, INR lakh; equity value is an assumption)
def vested(grant, month, cliff=12, total=48):
    if month < cliff: return 0
    return grant * min(month, total) / total
# grant 4800: month 11 -> 0 | 12 -> 1200 | 24 -> 2400 | 36 -> 3600 | 48 -> 4800 | 60 -> 4800
# Offer A (startup): base 10, equity 12 over 4 yrs (3.0/yr)  -> year-1 cash 10 ; with equity worth 0/50%/100%: 10 / 11.5 / 13.0
# Offer B (big co):  base 14 + bonus 1.4 + joining 1          -> year-1 cash 16.4
# Taxes, CTC vs in-hand, real equity value: NOT computed`, note:NOTE},
  mistakes:[
    `**Equity ko pakka paise maan lena.** Keemat anishchit, cliff se pehle chhodne par 0.`,
    `**Sirf base dekhna.** Bonus, equity, benefits, growth sab.`],
  quiz:[
    {q:`Cliff ka asar (mere ganit me)?`, a:`**11 mahine par chhodo to 0 vested; 12 par 25 percent (1,200/4,800).**`},
    {q:`Do offers tulna me kya anishchit?`, a:`**Equity ki keemat (0 se 100 percent tak maani); tax aur in-hand bhi nahi joda.**`}],
  recap:`Kiraye ka ghar analogy, base, bonus, vesting ganit, seekh, do offers, saal-1 tulna, benefits, growth, likhit, nahi chalaya, galtiyan.`,
  can:[`Vesting ka ganit kar sakte ho.`, `Offers ko poore hisson me tul sakte ho.`]},

{ i:6, icon:'search', title:'Levels.fyi, Glassdoor, Blind — market rate data by company and level',
  hook:`Ye teen sites salary/level ke data ke liye jaani jaati (syllabus). **Maine in teeno par koi data nahi padha, na koi figure ya screenshot liya;** isliye is page par koi salary number nahi. Data kitna sahi, kitna naya, kitne log ne bheja, maine nahi napa. Ye data aksar khud-bataya (self-reported) hota hai (aam samajh, verify karo). Nateeja: ek source par mat tikna, range banao, aur apne desh/shahar ke hisaab se dekho.`,
  points:[
    `**Analogy:** mandi ke bhaav alag dukaanon se poochhna: ek dukaandaar ke bhaav par nahi tikte.`,
    `**Levels.fyi, Glassdoor, Blind (syllabus):** company aur level ke hisaab se salary jaankari.`,
    `**Maine kya kiya:** kuch nahi. Koi login, search, ya data padha nahi.`,
    `**Self-reported ka matlab (aam samajh, verify karo):** log khud likhte; galat ya purana bhi ho sakta, aur zyada data kuch companies/deshon ke liye.`,
    `**Level samjho:** same naam ka level alag companies me alag hota. "SDE-1" kahin fresher, kahin kuch aur (aam samajh, verify karo).`,
    `**Bharat ke liye:** currency, CTC ka dhaancha, shahar. **Kaun si site Bharat ke liye kitni kaam ki, maine nahi napa.**`,
    `**Kai sources:** 2-3 jagah se range, outlier hata kar (meri rai).`,
    `**Timestamp dekho:** data kab ka; purana ho to bharosa kam.`,
    `**Negotiation se jodo:** range apne counteroffer me (pichhla pages).`,
    `**Privacy:** apni salary jaankari saajha karna ya na karna tumhari marzi; sites ke niyam padho (meri rai).`,
    `**Nahi chalaya:** teeno sites, unki sahi-pan, kisi figure ka satyapan. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek hi site ko sach maan lena.** (2) **Purana data.** (3) **Level ke naam ko sab jagah same samajhna.** (4) **Alag desh ka figure seedha apne liye.** (5) **Mere "koi data nahi" ko saboot maan lena ki site galat hai (maine nahi parkha).**`
  ],
  code:{demo:false, src:`# I did not read any data from Levels.fyi, Glassdoor or Blind: no numbers here. How I would use them (opinion):
# 1) check 2-3 sources, look at the date
# 2) match the LEVEL definition, not just the title
# 3) account for country/city and CTC structure
# 4) build a range, then use it in the counteroffer
# Accuracy of these sites: NOT tested, verify karo`, note:NOTE},
  mistakes:[
    `**Ek site ka figure pakka maan lena.** Kai sources, tareekh dekho.`,
    `**Level ke naam par bharosa.** Alag companies me alag matlab.`],
  quiz:[
    {q:`In sites ka data maine padha?`, a:`**Nahi; koi number nahi, kaun kitna sahi, verify karo.**`},
    {q:`Data ka istemaal kaise?`, a:`**Kai sources, tareekh aur level ka matlab dekhkar range banao.**`}],
  recap:`Mandi ke bhaav analogy, teen sites, maine kya kiya, self-reported, level, Bharat, kai sources, timestamp, negotiation, privacy, nahi chalaya, galtiyan.`,
  can:[`Salary data ko samajhdari se parakh sakte ho.`, `Meri seema (data nahi padha) bata sakte ho.`]},

{ i:7, icon:'swap', title:'Multiple offers — use competing offers to negotiate, be transparent but not aggressive',
  hook:`Kai offers ho to negotiate aasaan, par tameez se. **Is page par maine koi asli negotiation nahi chalayi;** kisi offer ka asar nahi napa ("verify karo"). Ek hi gannit maine pichhle page par kiya (vesting aur do kalpanik offers); wahi dikhata ki offers ko saal-1 cash aur equity ke anishchit hisse me tod kar tulna. Meri rai: sach bolo, dhamki nahi.`,
  points:[
    `**Analogy:** do dukaandaron se bhaav: sach batao "doosre ne itna bola", par ladai nahi.`,
    `**Transparent but not aggressive (syllabus):** sach batao ki doosra offer hai; dabav ya dhamki nahi.`,
    `**Tulna pehle:** mera do-offer ganit: A cash 10 (equity 0/50%/100% par 10/11.5/13.0), B cash 16.4 (kalpanik, INR lakh). Isse pata chale kya doosre ko batana.`,
    `**Sach hi:** offer sach me ho tabhi bolo. Bina offer "hai" bolna pakda jaata (meri rai).`,
    `**Deadline:** offers ki tareekhein mila lo; ek se doosre ko samay maango (meri rai); **company kitna samay degi, maine nahi napa.**`,
    `**Kaise kahein:** "mere paas ek aur offer hai jo X par hai; main aapki company ko pasand karta hoon, kya hum fark kam kar sakte?"`,
    `**Dono ko aadar:** jo offer na lo, use bhi vinamrata se mana karo; duniya chhoti (meri rai).`,
    `**Sirf paise nahi:** growth, team, kaam (pichhle page).`,
    `**Likhit me:** nayi sharten email me.`,
    `**Nahi chalaya:** asli multiple-offer negotiation, uska asar, kisi company ki prakriya. **Verify karo.**`,
    `**Nahi chalaya (2):** tax, equity ki asli keemat.`,
    `**Galtiyan:** (1) **Jhootha offer bolna.** (2) **Dhamki dena.** (3) **Sirf paise dekhna.** (4) **Offer ko bina likhit liye accept.** (5) **Mere kalpanik figures ko asli maan lena.**`
  ],
  code:{demo:false, src:`# No real negotiation run (opinion). Comparison I computed on the previous page (made-up INR lakh):
# A (startup)  year-1 cash 10 ; with equity worth 0 / 50% / 100%: 10 / 11.5 / 13.0
# B (big co)   year-1 cash 16.4
# Be honest about competing offers, do not threaten; get terms in writing`, note:NOTE},
  mistakes:[
    `**Jhootha offer bolna.** Pakda jaata hai.`,
    `**Dhamki ya dabav.** Sach aur vinamrata.`],
  quiz:[
    {q:`Multiple offers me kya rawaiya?`, a:`**Sach batao, dhamki nahi, vinamrata se.**`},
    {q:`Maine asli negotiation chalayi?`, a:`**Nahi; sirf kalpanik offers ka ganit.**`}],
  recap:`Do dukaandaron analogy, transparent, tulna, sach hi, deadline, kaise kahein, aadar, sirf paise nahi, likhit, nahi chalaya x2, galtiyan.`,
  can:[`Kai offers tul sakte ho.`, `Vinamrata se negotiate ka dhaancha bana sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
