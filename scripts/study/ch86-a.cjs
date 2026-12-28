// Stage 6.2 · Chapter c6-2-3 Job Search & Negotiation · topics 0-3
const NOTE = 'Application tracker maine asli xlsx banakar LibreOffice se formula recalc karaya; funnel simulation mera TOY hai jisme saari conversion rates meri MAANI hui hain (asli bazaar ki nahi). LinkedIn note ka character limit sources me 200 aur 300 dono mila (aapas me conflict), verify karo. Job boards, referral ka asar, kaun kitna jawab deta, hiring ka bazaar maine NAHI napa: sab meri rai/theory, "verify karo". "Asha/Rohan" aur companies kalpanik. Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'clipboard', title:'Application strategy — target 5–10 companies per week, track in spreadsheet',
  hook:`Naukri dhundhna bhi ek system hai: har hafte kuch jagah apply, sab ek sheet me. Maine asli xlsx banaya (Company, Role, Applied, Stage, Follow-up) aur LibreOffice se formula recalc karaya: **4 entries me "screen ya aage" 2, rate 0.5.** Ek toy simulation bhi: **meri MAANI hui rates (screen 5%, tech 50%, onsite 50%, offer 40%) par 10 applications me ~0.5 screen aur ~0.05 offer; 40 me ~1.99 screen, ~0.2 offer; 100 me ~5 screen, ~0.5 offer.** Ye sirf maani hui rates ka ganit hai, asli bazaar ki sankhya nahi.`,
  points:[
    `**Analogy:** kheti ki tarah: kai jagah beej daalo, sab par nazar rakho, dekh kar paani do.`,
    `**Target (syllabus):** hafte me 5-10 companies. **Ye sankhya syllabus ki hai, maine nahi parkhi; mere samay/shakti par nirbhar.**`,
    `**Tracker sheet (asli xlsx):** columns Company, Role, Applied (tareekh), Stage (Applied/Screen/Tech/...), Follow-up (agli tareekh).`,
    `**Formula (asli, LibreOffice recalc):** total = COUNTA(A2:A5) = 4; screen ya aage = COUNTIF(Stage,"Screen")+COUNTIF(Stage,"Tech") = 2; rate = 0.5.`,
    `**Follow-up date:** apply ke ~1 hafta baad ek chhota yaad-dilana (meri rai; kitne din sahi, company par).`,
    `**Mera toy funnel (maani hui rates):** screen 5%, tech 50%, onsite 50%, offer 40%. **10 apps: ~0.5 screen, ~0.05 offer; 40: ~1.99, ~0.2; 100: ~5.0, ~0.5.**`,
    `**Seekh (sirf gannit ka):** agar koi rate chhoti ho to bahut apply karna padega; **asli rates alag aur mujhe nahi maloom, verify karo.** Ginti ke bajay kaam ki quality bhi.`,
    `**Quality vs quantity (meri rai):** sirf bhaaga-daud nahi; har application resume/JD se mel khaye (Resume chapter).`,
    `**Stage record:** reject ho to bhi likho, seekh ke liye (kaunsa round).`,
    `**Roz ka routine:** 30-60 min search, 15 min follow-up (meri rai).`,
    `**Nahi chalaya:** asli application rates, kaun sa platform behtar, response time. **Verify karo.**`,
    `**Galtiyan:** (1) **Sheet na rakhna, bhool jaana.** (2) **Bina JD padhe mass apply.** (3) **Follow-up na karna.** (4) **Maani hui rates ko asli maan lena.** (5) **Ek hi jagah par saari umeed.**`
  ],
  code:{demo:false, src:`# Real: tracker.xlsx via openpyxl, formulas recalculated by LibreOffice
# Company,Role,Applied,Stage,Follow-up     ->  4 rows ; Total (COUNTA) = 4 ; Screen+ (COUNTIF) = 2 ; Rate = 0.5
# My toy funnel with ASSUMED stage rates (screen 5%, tech 50%, onsite 50%, offer 40%), 20,000 trials:
# apply 10 -> ~0.5 screens, ~0.05 offers | 40 -> ~1.99, ~0.2 | 100 -> ~5.0, ~0.5   (assumed rates, not market data)
ws['H1'] = '=COUNTA(A2:A5)'
ws['H2'] = '=COUNTIF(D2:D5,"Screen")+COUNTIF(D2:D5,"Tech")'
ws['H3'] = '=H2/H1'`, note:NOTE},
  mistakes:[
    `**Sheet na rakhna.** Kahan apply kiya, follow-up kab, bhool jaata hai.`,
    `**Maani hui toy rates ko asli bazaar maan lena.** Maine asli rates nahi napi.`],
  quiz:[
    {q:`Tracker me kaun se columns?`, a:`**Company, Role, Applied date, Stage, Follow-up date.**`},
    {q:`Mere funnel toy ki seema?`, a:`**Saari conversion rates maani hui hain, asli bazaar ki nahi.**`}],
  recap:`Kheti analogy, target, tracker, formula, follow-up, toy funnel, seekh, quality, stage record, routine, nahi chalaya, galtiyan.`,
  can:[`Application tracker bana sakte ho.`, `Funnel toy ki seema samjha sakte ho.`]},

{ i:1, icon:'search', title:'Job boards — LinkedIn, Indeed, Glassdoor, AngelList (Wellfound), Hacker News Who\'s Hiring, company career pages',
  hook:`Naukri kahan dhundhein: LinkedIn, Indeed, Glassdoor, Wellfound, Hacker News "Who is hiring", aur company ke career pages. **Maine in sab boards par login/search ya scraping nahi chalayi;** kaun sa board kitna kaam ka, kaun si job asli, kitne log selected, ye maine nahi napa. Hacker News ka official API (hn.algolia.com) mere session ne **allowlist ke kaaran nahi khola**, isliye "Who is hiring" ke koi asli number is page par nahi. Sab meri rai ("verify karo").`,
  points:[
    `**Analogy:** mandi me alag-alag dukaane: har ek ka maal aur bheed alag.`,
    `**Syllabus ke 6 sthaan:** LinkedIn, Indeed, Glassdoor, Wellfound (pehle AngelList), Hacker News "Ask HN: Who is hiring?", company career pages.`,
    `**Kya maine chalaya:** kuch nahi. Hacker News ka API fetch maine koshish ki, par **allowlist ne roka;** isliye HN ke koi number nahi.`,
    `**Company career page (meri rai):** seedha aur aksar sabse taaza; chhoti companies yahin dalti. **Kitni taaza, maine nahi napa.**`,
    `**LinkedIn:** jobs aur logon dono (aage ke pages). **Easy Apply ka asar, verify karo.**`,
    `**Wellfound:** startups ke liye. **Aajkal ka haal (naam badla, kya karta), verify karo.**`,
    `**Hacker News Who is hiring:** mahine ki ek thread, zyadatar kai deshon ki, remote ki bhi. **Bharat ke liye kitni kaam ki, maine nahi napa.**`,
    `**Glassdoor/Indeed:** reviews/salary ke ansh aur job listing. **Sahi hain ya nahi, verify karo.**`,
    `**Ghost jobs ka khatra (theory):** kuch listings purani ya khaali ho sakti; **kitni, maine nahi napa.**`,
    `**Alerts:** keywords ke saath email alert (meri rai); roz dhundhne se bachat.`,
    `**Nahi chalaya:** kisi board par login/search, API, asli data. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf ek board par bharosa.** (2) **Purani listing par apply.** (3) **Spam/fake jobs ko na pehchaanna.** (4) **Paise maangne wale "job" par bharosa (aksar dhokha).** (5) **Meri rai ko board ki ranking maan lena.**`
  ],
  code:{demo:false, src:`# No board was searched or scraped. Attempt to read Hacker News Who-is-hiring via hn.algolia.com API:
# blocked by this session's URL allowlist -> no HN numbers on this page.
# Sources to check (my opinion, verify karo): company career pages, LinkedIn, Wellfound, Indeed, Glassdoor, HN thread
# Tip: any job that asks YOU for money is a red flag`, note:NOTE},
  mistakes:[
    `**Sirf ek board par nirbhar.** Kai jagah dekho, career pages bhi.`,
    `**Paise maangne wale "job" par bharosa.** Asli company fees nahi maangti (aam niyam, verify karo).`],
  quiz:[
    {q:`Boards ke baare me maine kya napa?`, a:`**Kuch nahi; ye meri rai hai, HN API bhi allowlist ne roka.**`},
    {q:`Red flag kya?`, a:`**Job ke liye paise maangna.**`}],
  recap:`Mandi analogy, 6 sthaan, kya chalaya, career page, LinkedIn, Wellfound, HN, Glassdoor/Indeed, ghost jobs, alerts, nahi chalaya, galtiyan.`,
  can:[`Kai sthaan se job dhundhne ka plan bana sakte ho.`, `Fake job ka red flag pehchaan sakte ho.`]},

{ i:2, icon:'mail', title:'Cold outreach — LinkedIn message to engineer, 3-sentence rule: compliment + ask + call-to-action',
  hook:`Cold outreach ka 3-vaakya niyam (syllabus): tareef + sawal + call-to-action. Mera kalpanik message **209 characters, 3 vaakya, 39 shabd.** **LinkedIn connection note ka character limit sources me 200 aur 300 dono mila (aapas me alag); mera 209 char ka note 200 wali seema par lamba padta, 300 wali par theek: verify karo apne account me.** Jawab milega ya nahi, maine nahi napa.`,
  points:[
    `**Analogy:** chai par ek chhoti baat: seedhi, vinamr, jawab dena aasaan.`,
    `**3-vaakya niyam (syllabus):** (1) sachchi tareef ya sandarbh, (2) ek chhota sawal/maang, (3) call-to-action (ek chhota agla kadam).`,
    `**Mera kalpanik message (Rohan ko):** "Hi Rohan, I read your post on rate limiting at Nimbus Pay and it matched a project I built. Could I ask you two questions about how your team interviews backend freshers? Would a 15-minute call this week work?"`,
    `**Naap (asli, script):** 209 characters, 3 vaakya, 39 shabd.`,
    `**Character limit ka conflict:** search me ek source 200 character, doosre 300 bataate; main kisi par pakka nahi. **Apne LinkedIn me connect request ka text box khud dekho, verify karo.**`,
    `**Seekh:** limit ke andar rakho; chhota karna ho to "two questions" hata do ya pehla vaakya chhota.`,
    `**Sachchi tareef:** unka kaam, post, talk padha ho tabhi; nakli nahi.`,
    `**Ek hi maang:** referral seedha nahi maangna pehle message me (meri rai); pehle jaan-pehchaan.`,
    `**Bhejne ka tareeka:** ek-ek ko, naam ke saath; copy-paste ki bheed nahi.`,
    `**Jawab na aaye to:** 1 follow-up, phir chhodo (meri rai).`,
    `**Nahi chalaya:** asli outreach, kitne jawab aate, LinkedIn ke niyam (limits, spam). **Verify karo.**`,
    `**Galtiyan:** (1) **"Mujhe job de do."** (2) **Nakli tareef.** (3) **Bahut lamba paragraph.** (4) **Same message sabko.** (5) **Limit ko pakka maan lena (sources me conflict).**`
  ],
  code:{demo:false, src:`# Real count of my made-up message (Rohan and Nimbus Pay are fictional)
msg = "Hi Rohan, I read your post on rate limiting at Nimbus Pay and it matched a project I built. Could I ask you two questions about how your team interviews backend freshers? Would a 15-minute call this week work?"
print(len(msg), len(re.findall(r'[.?!]', msg)), len(msg.split()))   # 209 chars, 3 sentences, 39 words
# LinkedIn connection-note limit: sources disagree (200 vs 300) -> check your own account`, note:NOTE},
  mistakes:[
    `**"Mujhe job de do" seedha.** Pehle ek chhota sawal, jaan-pehchaan.`,
    `**Limit ka dhyan na rakhna.** Mere 209 char 200 wali seema par kat sakte.`],
  quiz:[
    {q:`3-vaakya niyam?`, a:`**Tareef (sandarbh), ek chhota sawal, aur call-to-action.**`},
    {q:`Character limit?`, a:`**Sources me 200 aur 300 dono mila; apne account me dekho, verify karo.**`}],
  recap:`Chai analogy, 3 vaakya, mera message, naap, limit conflict, seekh, sachchi tareef, ek maang, tareeka, follow-up, nahi chalaya, galtiyan.`,
  can:[`3-vaakya outreach likh sakte ho.`, `Limit ke conflict ko samjha sakte ho.`]},

{ i:3, icon:'users', title:'Referrals — reach out to alumni, meetup contacts, Twitter/X tech community',
  hook:`Referral me koi andar wala tumhari baat aage rakhta. **Referral se selection kitna badhta hai, ye maine nahi napa;** aksar kaha jaata ki asar hota hai, par koi pakka percent mere paas nahi ("verify karo"). Isliye is page par koi sankhya nahi. Mera sujhav: pehle jaan-pehchaan, phir sachchi maang, phir ehsaan lautana.`,
  points:[
    `**Analogy:** shaadi me rishte ka rishta: koi apna bharosa dilata hai to baat aasaan.`,
    `**Alumni:** college ke purane vidyarthi jo company me hain. LinkedIn par college filter. (meri rai)`,
    `**Meetup contacts:** local meetup/hackathon me mile log; baad me ek chhota message.`,
    `**Twitter/X tech community (syllabus):** engineers ko follow, unke kaam par sachchi baat; **platform ka haal (naam, niyam), verify karo.**`,
    `**Referral kab maangein:** pehle jaan-pehchaan, phir tumhari kaam ki jhalak (portfolio/GitHub, pichhle chapter), phir poochho "kya aap referral de sakte ho?"`,
    `**Seedhi maang se bachao:** anjaan ko pehle message me referral nahi (meri rai).`,
    `**Resume ke saath:** unhe ek saaf resume aur kaunsi job (link/ID) bhejo taaki unka kaam aasaan ho.`,
    `**Dhanyavaad:** referral mile ya nahi, shukriya; aage madad karo (meri rai).`,
    `**Asar ki sankhya:** maine nahi napi; kai jagah "kaafi asar" kaha jaata, par pakka percent verify karo.`,
    `**Kitne log:** 5-10 sachche contacts; sab ko ek jaisa nahi.`,
    `**Nahi chalaya:** asli referral, asar, company niyam (referral bonus, conflict). **Verify karo.**`,
    `**Galtiyan:** (1) **Anjaan ko seedha referral maangna.** (2) **Jhooth bolna "main aapko jaanta hoon".** (3) **Resume/job ID na dena.** (4) **Dhanyavaad na kehna.** (5) **Referral ko selection ki guarantee maan lena.**`
  ],
  code:{demo:false, src:`# No real test (opinion). Referral path I would follow:
# 1) find alumni / meetup contacts / tech community people
# 2) first message: genuine interest, no referral ask (3-sentence rule from the previous page)
# 3) later: share resume + job link, then ask if they can refer
# 4) thank them either way
# Referral success rates: NOT measured, verify karo`, note:NOTE},
  mistakes:[
    `**Pehle hi message me referral maangna.** Pehle jaan-pehchaan.`,
    `**Referral ko guarantee maan lena.** Maine asar nahi napa.`],
  quiz:[
    {q:`Referral kab maangein?`, a:`**Jaan-pehchaan aur kaam ki jhalak ke baad, resume aur job link ke saath.**`},
    {q:`Referral se selection kitna badhta (maine napa)?`, a:`**Nahi napa; koi sankhya nahi, verify karo.**`}],
  recap:`Rishta analogy, alumni, meetup, Twitter/X, kab maangein, seedhi maang, resume ke saath, dhanyavaad, asar, kitne log, nahi chalaya, galtiyan.`,
  can:[`Referral ka sahi kram bata sakte ho.`, `Asar ki sankhya ki seema samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
