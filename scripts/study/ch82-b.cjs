// Stage 6.1 · Chapter c6-1-1 Resume Crafting · topics 5-9
const NOTE = 'Resume PDFs maine Chromium (Playwright) se banaye aur 4 text-extractors (pdftotext, pdftotext -layout, pypdf, pdfminer.six) se parse kiye; keyword matcher aur spellcheck-test mere apne chhote toy scripts hain. ASLI ATS (Workday, Greenhouse, Lever, Taleo...), asli recruiters, Word/LaTeX PDF, LinkedIn parsing aur asli job descriptions bade pemane par NAHI chalaye. "Asha Verma" aur uske numbers KALPANIK hain. Ye career-guidance page hai, koi code-judge nahi; sujhav meri rai hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'cap', title:'Education — degree, GPA (if >3.5), relevant courses, certifications',
  hook:`Education chhota section hai par yahan do sawal: CGPA likhein ya nahi, aur certificates kaise. Syllabus ka rule "GPA agar 3.5 se upar (4.0 scale par)". **Bharat me aksar /10 CGPA hota hai; wo conversion maine nahi kiya, apne college ka scale saaf likho (jaise 8.2/10).** Mere asli test me certificate text ("Certified ...") **extractors se normal nikla aur "fi" ligature toot kar nahi aaya (Chromium/Arial PDF me; Word/LaTeX fonts nahi parkhe).**`,
  points:[
    `**Analogy:** marksheet ki ek line: kahan, kya, kab. Zyada nahi.`,
    `**Kya likhein:** degree (B.Tech CSE), college, passing year (ya expected), CGPA agar achha ho, kuch relevant courses, certifications.`,
    `**GPA rule (syllabus):** 3.5 se upar ho tabhi. **India me /10 hota to "8.2/10" jaise apna scale likho; 4.0 me badalne ka koi pakka formula maine nahi diya, verify karo.** Kam ho to chhodna theek (meri rai).`,
    `**Relevant courses:** Data Structures, DBMS, Operating Systems, Computer Networks jaise 4-6 naam. Jo JD se milte, wo pehle.`,
    `**Certifications:** naam + jaari karne wala + saal. Sirf kaam ke (cloud, DB), jo sach me kiye.`,
    `**Mera test (asli):** "Certified ..." wali line 4 extractors se saaf nikli aur PDF text me "fi" ligature ka tuta-phuta roop nahi mila. **Ye sirf mere Chromium/Arial PDF par; Word ya LaTeX fonts par ligature alag ho sakte, verify karo.**`,
    `**Kram:** fresher ke liye Education upar (projects ke baad ya pehle, meri rai); experience ho to neeche.`,
    `**12th/10th:** campus form me maange to; resume me aksar zaroori nahi (kampani ke form dekho).`,
    `**Backlog ya gap:** jhooth nahi; poochhe jaane par saaf bolna. (meri rai)`,
    `**Online course ki list:** 10 certificates ki lambi list se achha 2-3 jo project se jude.`,
    `**Nahi chalaya:** asli ATS ka CGPA/degree parsing, alag college formats. **Verify karo.**`,
    `**Galtiyan:** (1) **Kam CGPA ko bada dikhaana ya scale chhupaana.** (2) **Certificate ki bheed.** (3) **Galat/adhoora degree naam.** (4) **Scale likhe bina "8.2".** (5) **Meri ligature jaanch ko sab fonts par laagu maan lena.**`
  ],
  code:{demo:false, src:`# Real: certificate line through Chromium PDF + 4 extractors: text extracted normally, no "fi" ligature breakage
# (my Chromium/Arial PDF only; Word/LaTeX fonts not tested). Fictional entry.
EDUCATION
B.Tech Computer Science, Example Institute of Technology     2022 - 2026
CGPA: 8.2/10   Courses: Data Structures, DBMS, Operating Systems, Computer Networks
CERTIFICATIONS
Certified Cloud Practitioner (example issuer), 2025`, note:NOTE},
  mistakes:[
    `**Scale likhe bina CGPA.** "8.2" /10 hai ya /4, pata nahi chalta.`,
    `**Certificates ki bheed.** 2-3 kaam ke kaafi.`],
  quiz:[
    {q:`CGPA kab likhein?`, a:`**Achha ho to, aur scale saaf (jaise 8.2/10) ke saath.**`},
    {q:`Certificates kitne aur kaise?`, a:`**Kaam ke 2-3, naam + issuer + saal.**`}],
  recap:`Marksheet analogy, kya likhein, GPA rule, courses, certifications, ligature test, kram, 12th, backlog, course list, nahi chalaya, galtiyan.`,
  can:[`Education section likh sakte ho.`, `CGPA scale ke saath likhna jaante ho.`]},

{ i:6, icon:'scan', title:'ATS optimization — keywords from job description, standard section names, no images',
  hook:`ATS (Applicant Tracking System) ek software jo resume text padhkar record banata. Mere asli tests (asli ATS nahi): **image-only PDF: 0 characters; python-docx ne table ke bheetar ka text "paragraphs" me nahi diya (EDUCATION aur B.Tech CSE hi mile; SKILLS/EXPERIENCE sirf doc.tables me); do-column me headings ka kram badal gaya.** Aur **mere toy matcher par pura naam wala resume JD-A 9/10, JD-B 7/8, JD-C 9/9, abbreviation wala 3/10, 3/8, 2/9.**`,
  points:[
    `**Analogy:** dak-ghar ka sorting-machine: pata saaf likha ho to sahi dabbe me; haath ki rangoli me gadbad.`,
    `**ATS kya karta (aam samajh, verify karo):** resume se text nikalna, sections pehchaanna, kuch keyword se chhaantna. **Har ATS alag; maine koi asli nahi chalaya.**`,
    `**No images (asli):** image-only PDF: **pdftotext, -layout, pypdf, pdfminer: charon se 0 characters, 0/7 headings, email nahi mila.**`,
    `**Docx table ka masla (asli, python-docx):** **doc.paragraphs me sirf "EDUCATION", "B.Tech CSE"; table ke bheetar "SKILLS / Python, SQL" aur "EXPERIENCE / Backend Intern, Nimbus Pay" sirf doc.tables se mile.** Yaani saadha docx parser table-text chhod sakta; naive code ki baat, asli ATS ki nahi.`,
    `**Do-column (asli):** headings ka kram badal gaya (SKILLS/EDUCATION EXPERIENCE se pehle); text nahi gaya par pdftotext -layout me bullets 1/6 poore.`,
    `**Standard section names:** EXPERIENCE, PROJECTS, SKILLS, EDUCATION (meri rai); rachnatmak naam parser ko ulajha sakte.`,
    `**Keywords JD se:** JD me jo skill likhi aur tumhe aati, resume me wahi shabd (full naam + bracket me chhota) likho.`,
    `**Mera toy matcher (asli ATS nahi):** pura naam wala resume **JD-A 9/10, JD-B 7/8, JD-C 9/9**; abbreviation wala exact-match **3/10, 3/8, 2/9**; alias table ke saath **5/10, 4/8, 7/9.**`,
    `**Keyword stuffing nahi:** JD ke shabd bina kaam ke bhar dena (white text me chhupana) bura, aur insaan ke saamne pakda jaata. Sach skills ka naam.`,
    `**Simple file:** text-select hone wala PDF/docx, jaisa company maange. Maine Word/LaTeX PDFs nahi parkhe.`,
    `**Nahi chalaya:** asli ATS, unka ranking/score, "X% resume ATS se reject" jaise daave (**verify karo, maine nahi napa**).`,
    `**Galtiyan:** (1) **Image/screenshot resume.** (2) **Table/column me asli content.** (3) **JD ke shabd na milana.** (4) **Keyword bharna.** (5) **Mere toy numbers ko asli ATS ka score maan lena.**`
  ],
  code:{demo:false, src:`# Real: image-only PDF -> pdftotext/pdftotext -layout/pypdf/pdfminer all return 0 characters
# Real: python-docx doc.paragraphs = ['EDUCATION', 'B.Tech CSE'] ; table cells only via doc.tables
#   ('SKILLS / Python, SQL', 'EXPERIENCE / Backend Intern, Nimbus Pay')
# My toy matcher (NOT a real ATS): full-name resume 9/10, 7/8, 9/9 vs abbreviations 3/10, 3/8, 2/9
for p in doc.paragraphs: print(p.text)        # misses table text
for t in doc.tables:                          # table content needs this
    for row in t.rows:
        print([c.text for c in row.cells])`, note:NOTE},
  mistakes:[
    `**Image ya screenshot resume.** Mere test me 0 characters.`,
    `**Keyword bharna.** JD ke shabd sirf jab skill sach ho.`],
  quiz:[
    {q:`ATS-friendly kyu saada?`, a:`**Text nikalna aasaan: image 0 characters, table/column me kram ya text bigad sakta.**`},
    {q:`Keywords kahan se?`, a:`**Job description se, sirf jo tumhe sach me aate, pura naam aur bracket me chhota.**`}],
  recap:`Sorting-machine analogy, ATS kya, no images, docx table, do-column, section names, keywords, toy matcher, stuffing, simple file, nahi chalaya, galtiyan.`,
  can:[`ATS-friendly resume ke niyam bata sakte ho.`, `JD se keyword nikaal kar sach me milaa sakte ho.`]},

{ i:7, icon:'sliders', title:'Tailoring — adjust skills and project descriptions per job description',
  hook:`Ek hi resume sab jagah bhejna kam asar karta. Tailoring: har JD ke hisaab se skills ka kram aur project description thoda badalna. Mere toy matcher par pehle-likha resume (abbreviations) vs tailored: **JD-A 3/10 se 9/10 (exact match), JD-B 3/8 se 7/8, JD-C 2/9 se 9/9.** Par **tailored me kuch skills naye bhi jode the (jo kalpanik Asha ko sach me aate maane), isliye pura farak sirf naam se nahi; alias-table wali row naam ka alag asar dikhati.** Sirf sach skills badlo.`,
  points:[
    `**Analogy:** darzi ka naap: wahi kapda, har insaan ke liye thoda alag silai.`,
    `**Kya badlein:** (1) skills ka kram, (2) project ke bullet ka zor, (3) summary ki ek line, (4) JD ke shabd (jo sach hon).`,
    `**Kya nahi badlein:** facts: companies, dates, degree. Jhooth kabhi nahi.`,
    `**Mera toy matcher (3 kalpanik JD):** JD-A backend (10 keyword), JD-B frontend (8), JD-C fullstack (9).`,
    `**Pehle likha (abbreviations), exact match:** **3/10, 3/8, 2/9.**`,
    `**Wahi, alias table ke saath:** **5/10, 4/8, 7/9** (JS=JavaScript, Postgres=PostgreSQL, k8s=Kubernetes jaise).`,
    `**Tailored (pura naam + bracket + jo skill sach me aati):** **9/10, 7/8, 9/9.** JD-A me "microservices" miss hua (resume me tha hi nahi).`,
    `**Honest baat:** tailored me kuch skills pehle wale me nahi the, isliye ye mix hai: naam ka asar (alias row) + zyada skills. **Sirf sach skills ka jodna theek.**`,
    `**Mera matcher crude hai:** whitelist, "apis" vs "rest" jaise cases ka mera apna handling; asli ATS semantic bhi kar sakte, verify karo.`,
    `**Kaise karein:** JD ke 8-10 baar baar aane wale skills underline karo, jo tumhe aate unko apne shabdon me likho, jo nahi aate unhe chhodo ya seekho.`,
    `**Naye version ko naam do:** resume_backend.pdf, resume_frontend.pdf; ek master copy.`,
    `**Nahi chalaya:** asli recruiter ya ATS par tailoring ka asar (interview call badhi?), is par "verify karo".`,
    `**Galtiyan:** (1) **Ek hi resume sab jagah.** (2) **Jo nahi aata wo JD dekhkar jod dena.** (3) **Facts badalna.** (4) **Master copy na rakhna.** (5) **Mere toy numbers ko guarantee maan lena.**`
  ],
  code:{demo:false, src:`# My own toy matcher (NOT a real ATS), 3 fictional JDs. exact-word coverage of the JD whitelist:
#                       JD-A backend   JD-B frontend   JD-C fullstack
# first-written, exact       3/10          3/8             2/9
# first-written + aliases    5/10          4/8             7/9
# tailored                   9/10          7/8             9/9   (tailored also added true skills: not only naming)
# JD-A miss: "microservices" was not on the resume at all`, note:NOTE},
  mistakes:[
    `**Ek hi resume sab jagah.** Skills ka kram aur zor JD ke hisaab se badlo.`,
    `**Jo nahi aata wo JD dekh kar jod dena.** Interview me pakda jaata.`],
  quiz:[
    {q:`Tailoring me kya badlein?`, a:`**Skills ka kram, project ka zor, JD ke sach shabd; facts nahi.**`},
    {q:`Mere 3/10 se 9/10 ka caveat?`, a:`**Naam ke saath naye skills bhi jode the, isliye farak mixed hai; alias row alag asar dikhati.**`}],
  recap:`Darzi analogy, kya badlein, kya nahi, 3 JD, pehle likha, alias, tailored, honest baat, crude matcher, kaise, naam, nahi chalaya, galtiyan.`,
  can:[`Resume ko JD ke hisaab se sach me tailor kar sakte ho.`, `Mere numbers ke caveat samjha sakte ho.`]},

{ i:8, icon:'palette', title:'Formatting — consistent font, adequate whitespace, strong action verbs',
  hook:`Formatting me teen cheezein: ek saada font, saaf khaali jagah, aur har bullet ka same dhaancha. Mera asli fit-test (Chromium, A4, Arial, har role ke 3 bullet ~2 line): **10 pt/12 mm margin me 8 roles, 10.5 pt/14 mm me 7, 11 pt/15 mm me 7, 12 pt/20 mm me 6; ek zyada role par doosre page par.** Yaani bada font + zyada margin = kam content.`,
  points:[
    `**Analogy:** ghar ki saaf almari: sab ek jagah, ek tarah ke dibbe.`,
    `**Font:** ek hi family (Arial/Calibri jaise saada); do se zyada nahi. Mera test sirf Arial par.`,
    `**Size (mera fit-test, asli):** 10 pt/12 mm: **8 roles (24 bullets)** fit, 9 spill; 10.5 pt/14 mm: **7 (21)** fit, 8 spill; 11 pt/15 mm: **7 (21)**; 12 pt/20 mm: **6 (18)** fit, 7 spill.`,
    `**Padhne layak:** bahut chhota (9 pt se kam) mat karo (meri rai); 10-11 pt theek.`,
    `**Whitespace:** sections ke beech gap, margin kam se kam ~12-15 mm (mera test 12-20 mm). Bhara-bhara dikhna bura.`,
    `**Ek jaisa dhaancha:** har job/project ka title, tareekh, bullets same jagah. Tareekh ka ek format (Jun 2025 - Aug 2025).`,
    `**Bold/italic kam:** sirf section heading aur job title; baaki saada.`,
    `**Action verb (pichhle page ki tarah):** har bullet ke shuru me; ek hi verb baar-baar nahi (Built, Built, Built).`,
    `**Colour/design:** ek halka accent theek; par printed aur ATS dono ke liye saada safe (meri rai).`,
    `**File ka naam:** AshaVerma_Resume.pdf (resume_final_v3_new.pdf nahi).`,
    `**Nahi chalaya:** Word ya LaTeX templates ke fit numbers, alag fonts (Calibri, Times) ka fit, printer par asar. **Verify karo.**`,
    `**Galtiyan:** (1) **Bahut chhota font ya margin se zabardasti ek page.** (2) **3-4 font/rang.** (3) **Tareekh alag-alag format me.** (4) **Har bullet ek hi verb se.** (5) **Mere Arial fit ko har font par maan lena.**`
  ],
  code:{demo:false, src:`# Real fit test (Chromium PDF page count, A4, Arial, each role = 3 bullets of ~2 lines):
# 10pt / 12mm margin : 8 roles fit (24 bullets), 9 spills to page 2
# 10.5pt / 14mm      : 7 roles fit (21),  8 spills
# 11pt / 15mm        : 7 roles fit (21),  8 spills
# 12pt / 20mm        : 6 roles fit (18),  7 spills
# Other fonts, Word/LaTeX not tested`, note:NOTE},
  mistakes:[
    `**Font chhota karke zabardasti ek page.** Padhna mushkil.`,
    `**3-4 font ya rang.** Ek saada family kaafi.`],
  quiz:[
    {q:`Bada font aur zyada margin ka asar?`, a:`**Kam content ek page me (mere test: 8 se 6 roles).**`},
    {q:`Tareekh ka format?`, a:`**Poore resume me ek hi format.**`}],
  recap:`Almari analogy, font, size test, padhne layak, whitespace, dhaancha, bold, verb, colour, file naam, nahi chalaya, galtiyan.`,
  can:[`Resume ko ek saaf format de sakte ho.`, `Font/margin ka page-fit par asar bata sakte ho.`]},

{ i:9, icon:'warn', title:'Common mistakes — spelling errors, personal pronouns, outdated technologies, irrelevant jobs',
  hook:`Chaar aam galtiyan: spelling, "I/my", purani technology, aur bekaar naukriyan. Mera asli spellcheck-test (pyspellchecker): **sahi tech-terms me se 12/18 ko "unknown" bola (Node.js, PostgreSQL, Redis, Kubernetes, WebSocket, GitHub, MongoDB, JWT, AWS, CI/CD, nginx, GraphQL), yaani jargon par false alarm; maine jo 9 typos daale (Develped, Impimented, Implimented, authentcation, databse, performence, delever, Responsable, PostgrSQL), saare 9 pakde gaye.** Par **"manger" (manager ki jagah) dictionary me hai, isliye spellcheck ne nahi pakda.**`,
  points:[
    `**Analogy:** shaadi ke card me naam ki galti: chhoti baat par poora asar.`,
    `**Spelling (asli test):** 9 daale gaye typos me se **9/9 pakde.** Matlab spellcheck typos ke liye kaam ka.`,
    `**False alarm (asli):** **18 sahi tech-terms me se 12 "unknown".** Isliye spellcheck ke flag ko khud dekho; har flag galti nahi.`,
    `**Real-word galti (asli):** **"manger" jaisa asli shabd dictionary me hai, spellcheck chhod deta.** Isliye khud ya kisi doosre se padhwao, zor se bolkar padho.`,
    `**Personal pronouns:** "I built...", "My role..." nahi; seedha "Built...". Mere 6 kamzor udaharan me 1 me "I" tha (mere likhe, study nahi).`,
    `**Kamzor shabd:** "Responsible for", "Helped with". Action verb behtar (pichhle pages).`,
    `**Outdated technologies (meri rai, theory):** bahut purani cheezein (jaise jo ab koi nahi chalata) jab tak JD na maange mat likho. **Kaun si purani hai, JD aur bazaar dekho, verify karo.**`,
    `**Irrelevant jobs:** kisi aur field ki part-time ek line me ya hata do jab tak seekh dikhe (jaise tutoring se communication). Jagah bachaao.`,
    `**Doosre se review:** dost ya senior se padhwao; fresh aankh galti pakadti.`,
    `**Final check:** PDF me text select/copy karke dekho, link click karke dekho (pichhle pages ki tarah).`,
    `**Nahi chalaya:** grammar checkers, asli recruiters ki pasand, kaun si technology purani. **Verify karo.**`,
    `**Galtiyan:** (1) **Spellcheck par pura bharosa (manger).** (2) **Har flag ko galti maan lena.** (3) **I/my likhna.** (4) **Purani tech ya bekaar jobs se jagah bharna.** (5) **Bina review ke bhejna.**`
  ],
  code:{demo:false, src:`# Real (pyspellchecker): 18 correct tech terms -> 12 flagged unknown (false positives):
#   Node.js PostgreSQL Redis Kubernetes WebSocket GitHub MongoDB JWT AWS CI/CD nginx GraphQL
# 9 injected typos -> 9/9 flagged: Develped Impimented Implimented authentcation databse performence delever Responsable PostgrSQL
# real-word error "manger" (for manager) is in the dictionary -> NOT caught
from spellchecker import SpellChecker
unknown = SpellChecker().unknown(words)`, note:NOTE},
  mistakes:[
    `**Spellcheck par pura bharosa.** "manger" jaise asli shabd nahi pakde jaate.`,
    `**Bina doosre ke review ke bhejna.** Fresh aankh galti pakadti hai.`],
  quiz:[
    {q:`Spellcheck kya nahi pakadta (mere test me)?`, a:`**Asli shabd ki galat jagah (manger for manager); aur jargon par false alarm deta.**`},
    {q:`I/my kyu na?`, a:`**Resume me seedha action verb behtar; pronoun ki zaroorat nahi.**`}],
  recap:`Card analogy, spelling test, false alarm, real-word galti, pronouns, kamzor shabd, outdated tech, irrelevant jobs, review, final check, nahi chalaya, galtiyan.`,
  can:[`Resume ki aam galtiyan pakad sakte ho.`, `Spellcheck ki seema samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
