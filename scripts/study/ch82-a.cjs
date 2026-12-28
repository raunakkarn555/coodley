// Stage 6.1 · Chapter c6-1-1 Resume Crafting · topics 0-4
const NOTE = 'Resume PDFs maine Chromium (Playwright) se banaye aur 4 text-extractors (pdftotext, pdftotext -layout, pypdf, pdfminer.six) se parse kiye; keyword matcher mera apna chhota toy script hai. ASLI ATS (Workday, Greenhouse, Lever, Taleo...) aur asli recruiters ke saath koi test NAHI hua: koi ATS kaisa parse karta ya recruiter kitni der dekhta, wo "verify karo", maine nahi napa. "Asha Verma" aur uski companies/numbers sab KALPANIK udaharan hain (kisi asli vyakti ke nahi). Ye career-guidance page hai, koi code-judge nahi; neeche ke sujhav meri rai hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'clipboard', title:'1-page resume — ATS format, no tables/columns, standard sections',
  hook:`Resume ka pehla kaam: padhne wala (insaan ya software) bina uljhe samjhe. Maine ek hi kalpanik resume ko 5 layouts me PDF banakar 4 extractors se parse kiya: **single column: 4 me se har extractor me 7/7 headings sahi kram me, 6/6 bullets poore.** **Do-column aur table layout me teen me se kuch extractor ne bullets tod diye: pdftotext -layout me 1/6 bullets poore (dono layout me), table par default pdftotext me 4/6.** **Sirf image-wala PDF: charon extractors se 0 characters.** Asli ATS maine nahi chalaya.`,
  points:[
    `**Analogy:** resume ek **shaadi ka biodata** jaisa: saaf kram (naam, padhai, kaam), padhne me aasaan. Rangeen design se zyada zaroori ki pehli nazar me sab mile.`,
    `**1 page kyu (meri rai):** fresher ke liye ek page kaafi hota; recruiter ko kam samay me kaam ki baat dikhe. **Kitne samay me dekhte, iski koi pakki sankhya maine nahi napi; "6 second" jaisi baatein kahavat jaisi, verify karo.**`,
    `**Ek page me kitna aata (asli, Chromium, A4, Arial):** **10 pt, 12 mm margin: 8 roles x 3 bullets (24 bullets)**; **10.5 pt, 14 mm: 7 roles (21 bullets)**; **11 pt, 15 mm: 7 roles (21)**; **12 pt, 20 mm: 6 roles (18 bullets).** Har bullet ~2 line ka tha. Fresher ka 2-3 projects + ek internship aaram se ek page me.`,
    `**Mera test-resume:** 5 variant (single column, do column flex, table layout, icons wala, image wala) ek hi content (naam, contact, experience, 2 project, skills, education).`,
    `**Single column (asli):** **pdftotext, pdftotext -layout, pypdf, pdfminer: sab me 7/7 headings meri kram me, 6/6 bullets poore, email mila.** Sabse surakshit.`,
    `**Do-column (asli):** left me SKILLS/EDUCATION, right me EXPERIENCE/PROJECTS. **Headings kram badal gaye (left column pehle):** mera "expected" kram miss, par text nahi gaya. **pdftotext -layout me bullets 1/6 poore**, kyunki do column ki lines ek-ek karke mil gayi (ek excerpt me "Databases: PostgreSQL," ke saath wahi line ka bullet text mixed).`,
    `**Table layout (asli):** **default pdftotext me 4/6 bullets poore, -layout me 1/6; pypdf aur pdfminer me 6/6.** Extractor par nirbhar; kisi ATS ka kaunsa extractor, maine nahi jaana.`,
    `**Image-only PDF (asli):** resume ko screenshot bana kar PDF me daala: **charon extractors se 0 characters.** Text-select nahi to parser ko kuch nahi milta (OCR ho to alag, maine nahi napa).`,
    `**Icons wala (asli):** phone/email/star ke symbols (☎ ✉ ★ ➤) **PDF me text ke roop me nikle, kuch nahi tuta.** Isliye "icons se ATS toot jaata" ka dava mere test me **sach nahi nikla**; par star-rating jaise symbol ka koi matlab parser ko nahi, to kaam ka nahi.`,
    `**Standard sections (meri rai):** EXPERIENCE/PROJECTS/SKILLS/EDUCATION jaise seedhe naam; "My Journey" jaise rachnatmak naam nahi. **Asli ATS ke naam-pehchaan ka mera koi test nahi.**`,
    `**Mera sujhav:** ek column, saada font, text-select hone wala PDF (ya jo company maange), standard heading, icons/table/photo nahi.`,
    `**Galtiyan:** (1) **Do-column/table sirf dikhaave ke liye.** (2) **Resume ko image/screenshot bana kar bhejna.** (3) **Rachnatmak section naam.** (4) **Do page me fresher resume.** (5) **Mere 5-layout test ko asli ATS ka nateeja maan lena.**`
  ],
  code:{demo:false, src:`# Real: same fictional resume, 5 layouts -> PDF (Chromium) -> text extraction (4 tools). Real ATS NOT run.
# single column: 7/7 headings in order, 6/6 bullets intact (all 4 extractors)
# two-column: headings order changes; pdftotext -layout bullets intact 1/6 ; table: default pdftotext 4/6, -layout 1/6
# image-only PDF: 0 characters from all 4 extractors ; icons (phone/email/star symbols): text extracted fine
# 1 page, A4 Arial: 10pt/12mm = 24 bullets | 10.5pt/14mm = 21 | 11pt/15mm = 21 | 12pt/20mm = 18
ASHA VERMA
asha.verma@example.com | +91 98765 43210 | linkedin.com/in/ashaverma | github.com/ashaverma
EXPERIENCE   PROJECTS   SKILLS   EDUCATION`, note:NOTE},
  mistakes:[
    `**Do-column ya table sirf dikhaave ke liye.** Mere test me kuch extractor ne bullets tod diye.`,
    `**Resume ko image bana kar bhejna.** Charon extractors se 0 characters mile.`],
  quiz:[
    {q:`Safest layout kaun sa (mere test me)?`, a:`**Single column text PDF: sab extractors me headings aur bullets poore.**`},
    {q:`Image-only resume ka masla?`, a:`**Text nikalta hi nahi (mere test me 0 characters), parser ko kuch nahi milta.**`}],
  recap:`Biodata analogy, 1 page, kitna aata, test setup, single column, do-column, table, image, icons, section naam, sujhav, galtiyan.`,
  can:[`Saada single-column resume ka karan bata sakte ho.`, `Layout ke text-extraction par asar samjha sakte ho.`]},

{ i:1, icon:'mail', title:'Contact — name, phone, email, LinkedIn URL, GitHub URL, portfolio URL',
  hook:`Contact section chhota hai par yahin galti mehangi: agar recruiter ko aap tak pahunchne ka raasta hi na mile. Mere asli PDF test: **email aur phone sabhi text-wale layouts me extractors se mil gaye, image-only me 0.** **Hyperlink ka sach:** **"LinkedIn" shabd par link lagaya to PDF me 2 hyperlink annotation hain par extracted text me URL nahi dikha (False); jab link ka dikhne wala text hi URL tha to dono (annotation aur text) mile.** Yaani **chhape huye ya sirf-text parser me URL ka dikhna zaroori.**`,
  points:[
    `**Analogy:** visiting card: naam, number, email bade aur saaf. "Mera number cardboard ke peechhe likha" jaisi galti na ho.`,
    `**Kya rakhein (syllabus ke anusaar):** naam, phone, email, LinkedIn URL, GitHub URL, portfolio URL. Ghar ka poora pata zaroori nahi (meri rai).`,
    `**Email aur phone (asli):** mere text-PDFs me email **asha.verma@example.com** sab 4 extractors se mila; image-only resume me 0 characters, isliye kuch nahi.`,
    `**Hyperlink test (asli, Chromium PDF):** teen tarike: (a) sirf shabd "LinkedIn"/"GitHub" par link, (b) link ka text hi URL (linkedin.com/in/ashaverma), (c) plain text URL bina link.`,
    `**(a) shabd par link:** **2 hyperlink annotation hain, par extracted text me "linkedin.com/in/ashaverma" nahi mila.** Print karoge ya sirf text padhne wala tool ho to URL gayab.`,
    `**(b) URL hi text:** **2 annotation aur extracted text me URL dono mile.** Click bhi chalta, print me bhi dikhta, parser ko bhi.`,
    `**(c) plain URL bina link:** annotation 0 par text me URL mila. Click nahi chalega (kuch viewer khud link bana dete, maine nahi dekha).`,
    `**Meri rai:** URL ko **dikhne wale text me likho aur link bhi lagao (b).** Chhota "linkedin.com/in/naam" theek.`,
    `**Professional email:** naam par aadharit (jaise asha.verma@...), "cutie123" jaisa nahi. (meri rai)`,
    `**LinkedIn/GitHub/portfolio ka link chalta ho:** bhejne se pehle khud khol kar dekho; maine kisi ka link nahi parkha (mere example kalpanik).`,
    `**Nahi chalaya:** asli ATS ka contact-parsing, alag PDF generators (Word/LaTeX) ka link vyavhaar. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf "GitHub" shabd par link (URL chhapa nahi dikhta).** (2) **Purani/galat email ya number.** (3) **Unprofessional email.** (4) **Toota hua link.** (5) **Image me contact likhna.**`
  ],
  code:{demo:false, src:`# Real (Chromium PDF + pypdf + pdftotext), fictional contact
# anchor text only ("LinkedIn"): 2 hyperlink annotations, URL visible in extracted text: False
# anchor text = visible URL: 2 annotations, URL visible in text: True
# plain URL, no hyperlink: 0 annotations, URL visible in text: True
ASHA VERMA
asha.verma@example.com | +91 98765 43210 | linkedin.com/in/ashaverma | github.com/ashaverma`, note:NOTE},
  mistakes:[
    `**Sirf "GitHub" shabd par link.** Mere test me extracted text me URL nahi aaya.`,
    `**Toota link ya purana number.** Bhejne se pehle khud jaanch lo.`],
  quiz:[
    {q:`Link ka text kya ho?`, a:`**URL hi dikhne wale text me (aur link bhi), taaki print aur parser dono me dikhe.**`},
    {q:`Image me contact kyu na?`, a:`**Text nikalta nahi (0 characters), parser aur copy-paste dono nahi.**`}],
  recap:`Visiting card analogy, kya rakhein, email-phone, hyperlink test, (a), (b), (c), meri rai, email, link jaanch, nahi chalaya, galtiyan.`,
  can:[`Contact section sahi tarah likh sakte ho.`, `Hyperlink ke visible text ka karan samjha sakte ho.`]},

{ i:2, icon:'tag', title:'Skills section — languages, frameworks, tools, databases — only what you can discuss in interview',
  hook:`Skills me wahi likho jo interview me 5 minute bol sako. Ek aur masla naam ka: ek hi cheez ke kai naam (JS/JavaScript, Postgres/PostgreSQL). Mere toy keyword matcher (apna likha, asli ATS nahi): **abbreviation wala resume (JS, Reactjs, NodeJS, Postgres, Mongo, k8s) JD-C se exact-word match me sirf 2/9 keyword mila; alias table lagane par 7/9.** Pura naam (+ bracket me chhota) likhne par **9/9.** Par ye mera matcher hai: **asli ATS aise hi karte ya nahi, verify karo.**`,
  points:[
    `**Analogy:** shaadi ke biodata me "jaanta hoon: khana banana". Interview me **jaanch** hoti hai: bol sako to hi likho.`,
    `**Rule (syllabus ke hisaab se):** sirf wahi jo interview me discuss kar sako. Likha hua skill poochha jaata; na aaye to bharosa girta.`,
    `**Kaise baanto:** Languages, Frameworks, Databases, Tools jaise saaf group (mera sujhav).`,
    `**Naam ka masla (mera toy matcher):** JD ke keyword aur resume ke shabd **exact** milana. **JD-A (backend): abbreviation wale resume se 3/10, alias table ke saath 5/10.** **JD-B (frontend): 3/8 aur 4/8.** **JD-C (fullstack): 2/9 aur 7/9.**`,
    `**Seekh (sirf mere matcher par):** "JS" aur "JavaScript" ek jaise hum samajhte, **exact-word matcher nahi.** Isliye safe: **pura naam likho aur chhota naam bracket me (JavaScript (JS), Kubernetes (k8s)).**`,
    `**Tailored resume (mera):** pura naam + bracket me abbreviation + JD ke kuch aur skills (jo meri kalpanik Asha ko sach me aate maane): **JD-A 9/10, JD-B 7/8, JD-C 9/9** (exact match, ya alias dono me).`,
    `**Saavdhan:** upar ke tailored badhat me kuch skills "naye jode gaye" the, sirf naam badalne se nahi; naam ka asar alias wale numbers se dikhta (JD-C 2/9 se 7/9). **Jo nahi aata wo kabhi mat jodo.**`,
    `**Level likhna (stars/percent):** "Python 90%" ka koi paimana nahi; parser ke liye bhi bekaar (mera test me star-symbols text ban kar nikle). Meri rai: level ke bajay "kya banaya" project se dikhao.`,
    `**Kitne skills:** 10-15 kaam ke, 40 ki list nahi (meri rai). Kam par gehri pakad.`,
    `**Order:** JD se sabse zyada milne wale pehle (tailoring page).`,
    `**Nahi chalaya:** asli ATS ka keyword matching (stemming, synonyms, semantic), recruiter ki padhne ki aadat. Mera matcher sirf ek whitelist par chala. **Verify karo.**`,
    `**Galtiyan:** (1) **Aisi skill likhna jo nahi aati.** (2) **Sirf abbreviation (JS, k8s).** (3) **Stars/percent se level.** (4) **Bahut lambi list.** (5) **Mere toy matcher ko asli ATS maan lena.**`
  ],
  code:{demo:false, src:`# My own toy keyword matcher (NOT a real ATS), whitelist of 8-10 JD keywords per JD
# resume with abbreviations (JS, Reactjs, NodeJS, Postgres, Mongo, k8s): exact-word match JD-A 3/10 | JD-B 3/8 | JD-C 2/9
# same with my alias table: 5/10 | 4/8 | 7/9 ; tailored resume (full names + abbreviation in brackets + more skills): 9/10 | 7/8 | 9/9
Languages: JavaScript (JS), TypeScript, Python, SQL
Databases: PostgreSQL, MongoDB, Redis
Tools: Docker, Kubernetes (k8s), Git`, note:NOTE},
  mistakes:[
    `**Aisi skill jo interview me bol na sako.** Poochhe jaane par bharosa girta.`,
    `**Sirf abbreviation (JS, k8s).** Mere exact-match toy me 2/9; pura naam + bracket safe.`],
  quiz:[
    {q:`Skills me kya likhein?`, a:`**Sirf wahi jo interview me discuss kar sako.**`},
    {q:`Abbreviation ka masla?`, a:`**Exact-word matcher "JS" ko "JavaScript" nahi samajhta; pura naam aur bracket me chhota likho.**`}],
  recap:`Biodata analogy, rule, group, naam ka masla, seekh, tailored, saavdhan, level, kitne, order, nahi chalaya, galtiyan.`,
  can:[`Skills section sahi tarah likh sakte ho.`, `Naam ke variant ka keyword match par asar samjha sakte ho.`]},

{ i:3, icon:'code', title:'Projects section — 3 projects max, live link + GitHub, tech stack, impact metrics',
  hook:`Fresher ka sabse mazboot hissa aksar projects hote. **3 se zyada nahi**, har ek me live link, GitHub, tech stack aur ek-do **naapi hui** baat. Ek page me jagah (asli): **10.5 pt par ~21 bullets** aate, to 3 projects x 2-3 bullets aaram se. Mera kalpanik udaharan: **"Coodley Clone: REST API ne ek load test me 1,200 requests/min sambhale (2-core laptop par)"**, ye numbers sirf udaharan hain (Asha kalpanik hai).`,
  points:[
    `**Analogy:** doctor ka case-file: "kaun sa mareez, kya kiya, kya natija." Project = "kya banaya, kisse, kitna chala."`,
    `**3 max kyu (meri rai):** 3 gehre projects 8 chhote tutorial-clone se behtar; ek page ka bhi sawal. **Ek page me ~18-24 bullets (asli, mere test se); isme experience, skills, education bhi.**`,
    `**Har project me:** (1) naam + ek line "kya hai", (2) tech stack, (3) live link, (4) GitHub link, (5) 2-3 bullet jisme **tumne kya kiya** aur natija.`,
    `**Live link aur GitHub (pichhle page ki seekh):** URL ko dikhne wale text me likho aur link lagao; **mera test: sirf "GitHub" shabd par link karne se text me URL nahi aaya.**`,
    `**Tech stack:** project ke saath ek line (React, Node.js, MongoDB). Skills section se milna chahiye.`,
    `**Impact metrics:** sankhya jo tumne sach me naapi: "X requests/min", "Y% tez". **Mere kalpanik udaharan:** "REST API ne ek load test me 1,200 requests/min sambhale (2-core laptop)", "500 concurrent connection ek local test me".`,
    `**Metric ke saath context:** kaise napa (load test, kaunsi machine). Bina context ka bada number sawal khada karta; interviewer poochega.`,
    `**Jo nahi naapa wo mat likho:** "high performance" jaise shabd bina number ke khali. Naapne ke liye chhota test bhi chalega (meri saari design/load numbers isi tarah sandbox par napi).`,
    `**Kya bolenge:** har project par 2 minute: kya, kyu, sabse mushkil kya, kya alag karte. (meri rai)`,
    `**Team project me apna hissa saaf likho** ("main ne backend likha") taaki "kisne kya kiya" saaf.`,
    `**Nahi chalaya:** recruiters kaunsi project dekhte, GitHub ke stars ka asar, kaun si tech ki demand. Ye sab "verify karo".`,
    `**Galtiyan:** (1) **5-6 chhote tutorial projects.** (2) **Live link ya GitHub toota hua.** (3) **Bina number ya jhootha number.** (4) **Team ke kaam ko apna bataana.** (5) **Metric bina context.**`
  ],
  code:{demo:false, src:`# Project bullet pattern (fictional example; numbers are made up for illustration, not real measurements)
Coodley Clone  |  live: coodley-clone.example.com  |  github.com/ashaverma/coodley-clone
React, Node.js, MongoDB
- Designed a REST API that handled 1,200 requests per minute in a load test on a 2-core laptop.
- Added JWT authentication with role based access for 3 user types.
# 1 page of A4 holds ~18-24 such bullets (measured with Chromium PDF, see page 1)`, note:NOTE},
  mistakes:[
    `**5-6 chhote tutorial projects.** 3 gehre projects behtar (meri rai).`,
    `**Bina context ka bada number.** Kaise napa, kaunsi machine; nahi to sawal khada.`],
  quiz:[
    {q:`Projects me kya hona chahiye?`, a:`**Live link, GitHub, tech stack aur sach me naapi hui ek-do baat.**`},
    {q:`Metric kyu sach hona chahiye?`, a:`**Interviewer poochega kaise napa; jhootha number bharosa tod deta.**`}],
  recap:`Case-file analogy, 3 max, har project me, link, tech stack, metrics, context, jo nahi naapa, kya bolenge, team hissa, nahi chalaya, galtiyan.`,
  can:[`Project entry sahi tarah likh sakte ho.`, `Sahi metric aur uska context bata sakte ho.`]},

{ i:4, icon:'history', title:'Experience section — reverse chronological, action verbs, quantified impact',
  hook:`Experience me naya pehle (reverse chronological), har bullet **action verb se shuru** aur jahan ho **sankhya**. Mere apne likhe 6 "mazboot-style" aur 6 "kamzor-style" udaharan bullet gine: **mazboot: 6/6 me sankhya, 6/6 action verb se shuru, "I/my" 0, ~12.7 shabd; kamzor: 0/6 sankhya, 0/6 action verb, 1 me "I", ~8.2 shabd.** Ye **sirf mere banaye udaharan ki ginti** hai (koi data-study nahi), bas shailee dikhane ke liye.`,
  points:[
    `**Analogy:** kaam ka **register**: aaj se peeche ki taraf, har entry me "kya kiya aur kitna farak pada."`,
    `**Reverse chronological:** sabse naya pehle; padhne wale ko abhi kya karte ho, pehle dikhe. Gap ho to ek line me saaf likho (meri rai).`,
    `**Action verb:** "Built, Reduced, Led, Wrote, Deployed, Designed" se shuru. "Responsible for / Helped with" se kam asar (meri rai).`,
    `**Mera udaharan (kalpanik):** "Built a refund API in Node.js and PostgreSQL that cut manual refund handling time by 40 percent." (sankhya udaharan ke liye banai, asli nahi).`,
    `**Ginti (mere 6+6 udaharan):** mazboot: **6/6 sankhya, 6/6 action verb, 0 "I/my", avg 12.7 shabd**; kamzor: **0/6, 0/6, 1 me "I", avg 8.2 shabd.** Ye mera likha sample hai, isliye "sabit" nahi, sirf shailee.`,
    `**Quantify kaise:** pehle/baad (420 ms se 95 ms), ginti (60 tests), pratishat (55 se 82 percent coverage). **Sankhya sach honi chahiye aur kaise nikali, bata sako.**`,
    `**Internship/fresher:** experience kam ho to project aur internship dono ek "EXPERIENCE" ya alag "PROJECTS" me; jo behtar dikhe pehle.`,
    `**Bullet ki lambai:** 1-2 line (mere page-fit test me bullets ~2 line the, ek page me ~21 aaye).`,
    `**Past/present tense:** abhi ki naukri present, purani past (meri rai).`,
    `**Kya na likhein:** roz ka kaam ("emails dekhe"), jo asar nahi dikhata; "responsible for" ki list.`,
    `**Nahi chalaya:** recruiter ya ATS par verb ke asar ka koi study; "action verb se zyada call" jaise daave **verify karo**, maine nahi napa.`,
    `**Galtiyan:** (1) **Responsibilities ki list, natije nahi.** (2) **Number gadhna.** (3) **Purani/gair-zaroori naukri ko pehle.** (4) **I/my likhna.** (5) **Mere 12-bullet ginti ko research maan lena.**`
  ],
  code:{demo:false, src:`# Illustration only (fictional person). My own 6 strong-style vs 6 weak-style example bullets, counted by script - NOT a study
# strong: number in 6/6, starts with action verb 6/6, I/my 0, avg 12.7 words | weak: 0/6, 0/6, 1 uses "I", avg 8.2 words
Backend Intern, Nimbus Pay, Pune                      Jun 2025 - Aug 2025
- Built a refund API in Node.js and PostgreSQL that cut manual refund handling time by 40 percent.
- Added Redis caching for the merchant dashboard, reducing median response time from 420 ms to 95 ms.`, note:NOTE},
  mistakes:[
    `**Responsibilities ki list, natije nahi.** "Responsible for backend" se kuch pata nahi.`,
    `**Number gadhna.** Interview me kaise nikali poochhi jaayegi.`],
  quiz:[
    {q:`Bullet kaise shuru ho?`, a:`**Action verb se (Built, Reduced, Led) aur jahan ho sankhya.**`},
    {q:`Experience ka kram?`, a:`**Reverse chronological: sabse naya pehle.**`}],
  recap:`Register analogy, reverse chronological, action verb, udaharan, ginti, quantify, fresher, lambai, tense, kya na likhein, nahi chalaya, galtiyan.`,
  can:[`Experience bullet likh sakte ho.`, `Sankhya ke saath impact dikhana samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
