// Stage 6.4 · Chapter c6-4-4 LinkedIn & Personal Branding · topics 0-4
const NOTE = 'Asli maine: LinkedIn character limits authoredup.com (third-party, "updated Nov 5th 2026") se padhe, sarkari/LinkedIn help page se nahi; sample headline (118 chars), About (360 chars), connection note (184 chars) ki lambai Node se gini; mere likhe sample JD ke saath keyword overlap toy (JD ke 8 keywords me profile me sirf 3: react, node.js, postgresql). Sample profile, sankhyayein (40 classmates, 3.1 s se 1.4 s) placeholder hain, asli nahi. Maine koi asli LinkedIn profile, post, message ya recruiter response nahi dekha; recruiters kaise search karte, maine nahi napa. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'users', title:'Why personal branding helps developers — recruiters, referrals, inbound offers',
  hook:`Personal branding ka matlab hai ki log aapko aapke kaam se pehchaanein, sirf CV se nahi. **Maine koi napa hua saboot nahi dekha ki branding se kitni naukri/referral milti hain;** ye meri rai hai. Teen fayde jo log kehte: recruiters aapko dhundh paate, referral aasaan hota, aur kabhi inbound offer aa sakta. **Ye guaranteed nahi.**`,
  points:[
    `**Analogy:** mohalle me jo dukaan sabko pata ho, wahi pehle yaad aati.`,
    `**Recruiters:** profile search me dikhe to baat shuru ho sakti (kitni baar, maine nahi napa).`,
    `**Referrals:** jaan-pehchaan wale ko aapka kaam pata ho to referral aasaan (meri rai).`,
    `**Inbound offers:** kabhi kabhi; **dar maine nahi napi,** na hi koi guarantee.`,
    `**Branding ka kaam kya:** saboot dikhana: project, likhna, seekhna.`,
    `**Branding nahi kya:** follower ginna, ya jhooth.`,
    `**Time ki keemat:** posts/profile me samay jaata; coding aur practice ki jagah mat lo (meri rai).`,
    `**Kahan:** LinkedIn (recruiters), GitHub (code), blog (soch), community (log) agle pages me.`,
    `**Ek sach:** kam kaam par achhi branding thodi der chalti; kaam pehle.`,
    `**Privacy:** apna pata/phone/college ID public mat daalo.`,
    `**Nahi chalaya:** koi asli profile par asar. **Verify karo.**`,
    `**Galtiyan:** (1) **Branding ko naukri ki guarantee maan lena.** (2) **Kaam kiye bina profile.** (3) **Follower ginti ke peeche.** (4) **Privacy ignore.** (5) **Meri rai ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# My opinion, not measured
# Brand = proof of work, visible where recruiters and peers look
#   LinkedIn: profile + featured | GitHub: README + pinned | Blog: write-ups | Community: help others
# Effect on hiring/referrals: NOT measured by me`, note:NOTE},
  mistakes:[
    `**Branding ko guarantee maan lena.** Maine koi asar nahi napa.`,
    `**Kaam kiye bina profile.** Pehle kaam, phir dikhana.`],
  quiz:[
    {q:`Personal branding ka matlab?`, a:`**Kaam ka saboot dikhana taaki log pehchaanein.**`},
    {q:`Maine hiring par asar napa?`, a:`**Nahi; ye meri rai hai.**`}],
  recap:`Dukaan analogy, recruiters, referrals, inbound, kya hai, kya nahi, time, kahan, ek sach, privacy, nahi chalaya, galtiyan.`,
  can:[`Branding ke fayde aur seema bata sakte ho.`, `Kahan kya dikhana hai soch sakte ho.`]},

{ i:1, icon:'smile', title:'Optimising your LinkedIn profile — photo, headline, about, featured, skills',
  hook:`LinkedIn profile me photo, headline, about, featured aur skills sabse pehle dikhte hain. **Padha (authoredup.com, third-party, "updated Nov 5th 2026"): headline 220 characters, About 2,600, experience description 2,000 per role; search/connection me headline ke kareeb 60-70 characters hi dikhte.** Meri sample headline 118 characters ki thi. Ye limits badal sakti hain: LinkedIn par "verify karo". Maine koi asli profile nahi badla.`,
  points:[
    `**Analogy:** dukaan ki board: naam, kya bikta hai, pata.`,
    `**Photo:** saaf chehra, simple background; professional dikhe (meri rai).`,
    `**Headline (padha):** 220 limit; shuru ke ~60-70 characters sabse zyada dikhte, isliye kaam pehle.`,
    `**Mera sample headline (118 chars):** "Final-year CSE student | React, Node.js, PostgreSQL | ... | Open to SDE intern roles".`,
    `**About (padha):** 2,600 limit; ~300 characters "See more" se pehle dikhte (ek page ne 370 bhi likha).`,
    `**Featured:** 2-3 sabse achhe project/post/link.`,
    `**Skills:** asli skills; kitne rakh sakte, maine nahi padha, verify karo.`,
    `**Custom URL:** simple naam (meri rai).`,
    `**Open to work setting:** recruiters ko dikhane ka vikalp; kya dikhta, verify karo.`,
    `**Sach:** jo likha wahi aata ho.`,
    `**Nahi chalaya:** asli profile badalna. **Verify karo.**`,
    `**Galtiyan:** (1) **Headline me sirf "Student".** (2) **Skills me jo aata nahi.** (3) **Featured khaali.** (4) **Purani limits par bharosa.** (5) **Mere sample ko apna profile maan lena.**`
  ],
  code:{demo:false, src:`// My real check (Node): lengths of my SAMPLE text
headline.length  // 118   (limit 220 per authoredup.com, updated Nov 2026 - verify on LinkedIn)
about.length     // 360   (limit 2600)
// Only the first ~60-70 headline chars show in search/connection requests (same source)`, note:NOTE},
  mistakes:[
    `**Headline me sirf "Student".** Pehle ~60 characters me skills aur lakshya.`,
    `**Skills me jo aata nahi.** Interview me pakda jaata.`],
  quiz:[
    {q:`Padhi hui headline limit?`, a:`**220 characters (authoredup, third-party); verify karo.**`},
    {q:`Headline ka kaam pehle kitne characters me?`, a:`**~60-70 jo search me dikhte; unme sabse zaroori baat.**`}],
  recap:`Board analogy, photo, headline, mera sample, About, featured, skills, custom URL, open to work, sach, nahi chalaya, galtiyan.`,
  can:[`Headline likh sakte ho.`, `Featured me kya rakhna hai tay kar sakte ho.`]},

{ i:2, icon:'quote', title:'Writing a strong About section',
  hook:`About aapki 2-3 paragraph ki kahani hai: aap kaun, kya banate, kya dhundh rahe. **Mera sample About 360 characters ka tha (limit 2,600, third-party); pehle ~300 "See more" se pehle dikhte, mere sample me lakshya wali line (looking for roles) beech me kat gayi.** Seekh: sabse zaroori line shuru me. Sample ke numbers (40 classmates, 3.1 s se 1.4 s) placeholder hain.`,
  points:[
    `**Analogy:** lift me 30 second ka parichay.`,
    `**Dhaancha (meri rai):** (1) tum kya banate, (2) ek natija (sach), (3) kya dhundh rahe, (4) contact.`,
    `**Pehli line:** "See more" se pehle ~300 characters (padha) me sabse zaroori.`,
    `**Mera test:** 360-char sample me 300 par "...Looking for SDE i" beech me kat raha tha: lakshya wali line ka hissa "See more" ke baad gaya.`,
    `**Sachchi sankhya:** jo tumne napa ho; mere sample ki sankhyayein placeholder.`,
    `**Seedhi bhasha:** buzzwords ("passionate", "hard-working") kam, kaam ka saboot zyada (meri rai).`,
    `**Lakshya saaf:** kaun si role/shehar/type.`,
    `**Contact:** email ya link.`,
    `**Lambai:** 2,600 limit; poori bharna zaroori nahi.`,
    `**Hinglish ya English:** recruiter ki bhasha me (meri rai, English zyada).`,
    `**Nahi chalaya:** asli About par feedback. **Verify karo.**`,
    `**Galtiyan:** (1) **Lakshya line neeche.** (2) **Buzzword.** (3) **Jhooti sankhya.** (4) **Contact nahi.** (5) **Mere sample ko template maan lena.**`
  ],
  code:{demo:false, src:`// My SAMPLE About (numbers are placeholders, not real)
I build web apps with React and Node.js. Last semester I built a placement tracker
(React + PostgreSQL) used by 40 classmates.
I cut a page's load time from 3.1 s to 1.4 s by compressing images and lazy loading.
Looking for SDE intern roles in backend or full-stack. Email: you@example.com
// Length 360; char 300 landed inside "Looking for SDE intern roles" (it was cut mid-line)`, note:NOTE},
  mistakes:[
    `**Lakshya line neeche chhodna.** "See more" se pehle dikhe.`,
    `**Buzzword.** Kaam aur sankhya dikhao.`],
  quiz:[
    {q:`About me sabse zaroori baat kahan?`, a:`**Shuru ke ~300 characters me, "See more" se pehle.**`},
    {q:`Mere sample ki sankhyayein asli thi?`, a:`**Nahi; placeholder.**`}],
  recap:`Lift analogy, dhaancha, pehli line, mera test, sachchi sankhya, seedhi bhasha, lakshya, contact, lambai, bhasha, nahi chalaya, galtiyan.`,
  can:[`4 hisse wala About likh sakte ho.`, `Pehle 300 characters ka dhyan rakh sakte ho.`]},

{ i:3, icon:'trend', title:'Experience and project entries with measurable impact',
  hook:`Experience/project entry me "kya kiya" ke saath "kya asar hua" likho, par sirf wahi jo tumne napa. **Meri likhi sample sankhyayein placeholder hain.** Padha: experience description 2,000 characters per role tak (third-party). Pichhle Resume chapter ki seekh yahan lagti: kriya se shuru, napi hui sankhya, aur "kya aur kaise" ka sach.`,
  points:[
    `**Analogy:** mistri ka kaam: "diwar rangi" nahi, "2 kamre 1 din me rangi".`,
    `**Dhaancha (meri rai):** kya banaya + kis tech se + natija (napa hua).`,
    `**Napi hui sankhya:** load time, users, bugs, tests; jo tumne khud napa.`,
    `**Sankhya na ho:** jhooth na likho; "built X using Y" saaf, sach.`,
    `**Mera sample:** "load time 3.1 s se 1.4 s" placeholder, jise maine napa nahi.`,
    `**Project entry:** link (GitHub/live), tech stack, ek line asar.`,
    `**Team ka kaam:** "maine" aur "hum" me fark; tumhara hissa saaf.`,
    `**Internship:** company/NDA ka khayal; jo public ho wahi.`,
    `**Resume se mel:** LinkedIn aur resume ki baatein ek jaisi.`,
    `**Lambai:** 2,000 limit; 3-5 bullet kaafi (meri rai).`,
    `**Nahi chalaya:** asli entries. **Verify karo.**`,
    `**Galtiyan:** (1) **Sankhya jhooth.** (2) **"Responsible for" jaise bekaar shabd.** (3) **Team ka kaam apna batana.** (4) **Resume se alag baatein.** (5) **Mere placeholder number copy karna.**`
  ],
  code:{demo:false, src:`// Entry shape (my opinion). Numbers below are PLACEHOLDERS, measure your own
Placement Tracker - React, Node.js, PostgreSQL (github.com/<you>/<repo>)
- Built <feature> used by <N> classmates (measured how: <...>)
- Reduced page load from <a> s to <b> s (measured with <Lighthouse run>)`, note:NOTE},
  mistakes:[
    `**Sankhya jhooth ya andaza bina batae.** Napo ya na likho.`,
    `**Team ka kaam apna.** "Maine X kiya" me sach hi.`],
  quiz:[
    {q:`Entry ka dhaancha?`, a:`**Kya banaya + kis tech se + napa hua natija.**`},
    {q:`Sankhya na ho to?`, a:`**Jhooth nahi; saaf aur sach likho.**`}],
  recap:`Mistri analogy, dhaancha, napi sankhya, sankhya na ho, mera sample, project entry, team ka kaam, NDA, resume se mel, lambai, nahi chalaya, galtiyan.`,
  can:[`Ek entry measurable tareeke se likh sakte ho.`, `Team me apna hissa saaf bata sakte ho.`]},

{ i:4, icon:'search', title:'Keywords for recruiter search',
  hook:`Recruiters LinkedIn me skills/titles ki search karte, isliye sahi keywords zaroori. **Maine recruiters ki asli search ya LinkedIn ka algorithm nahi dekha.** Mera asli toy test: mere likhe sample JD (React, Node.js, PostgreSQL, REST, Git, Jest, Docker, testing) ke 8 keywords me se mere sample profile me sirf 3 (react, node.js, postgresql) mile. JD aur profile dono mere sample hain.`,
  points:[
    `**Analogy:** library me kitab sahi shelf par ho to milti.`,
    `**Keywords kahan:** headline, About, experience, skills (meri rai).`,
    `**JD se seekho:** apni target roles ke 5-10 JD padho, bar-bar aane wale shabd note karo.`,
    `**Mera toy test (sample JD, sample profile):** 8 JD keywords me 3 mile: react, node.js, postgresql. Missing: rest, git, jest, docker, testing.`,
    `**Seekh:** jo tumhe aata hai par likha nahi, wo jodo (asli skills hi); jo aata nahi wo nahi.`,
    `**Seema:** meri check sirf text-match hai; asli search ranking maine nahi dekhi.`,
    `**Naam standard:** "React.js" ya "React"? JD jaisa likho (meri rai).`,
    `**Stuffing nahi:** keyword ki list se behtar sentence me.`,
    `**Resume/ATS se mel:** pichhle Resume chapter ke keyword tareeke jaisa.`,
    `**Hindi/English:** skills English naam me.`,
    `**Nahi chalaya:** asli recruiter search. **Verify karo.**`,
    `**Galtiyan:** (1) **Keywords ka dher.** (2) **Jo aata nahi wo likhna.** (3) **JD padhe bina.** (4) **Spelling alag.** (5) **Mere text-match ko asli ranking maan lena.**`
  ],
  code:{demo:false, src:`// My toy text-match (sample JD + sample profile, both mine)
const kws = ['react','node.js','postgresql','rest','git','jest','docker','testing'];
// profile matched: react, node.js, postgresql  -> 3 of 8
// missing: rest, git, jest, docker, testing (add ONLY if you really know them)
// This is plain substring matching, NOT LinkedIn's ranking.`, note:NOTE},
  mistakes:[
    `**Keywords ka dher.** Sentence me natural, aur sirf jo aata ho.`,
    `**Mere text-match ko ranking maan lena.** Ye sirf substring check hai.`],
  quiz:[
    {q:`Mere toy test me kitne keywords mile?`, a:`**8 me se 3 (react, node.js, postgresql).**`},
    {q:`Keywords kahan se chunein?`, a:`**Target roles ke JD se; sirf wahi jo aata ho.**`}],
  recap:`Library analogy, kahan, JD se, mera toy test, seekh, seema, naam, stuffing nahi, ATS mel, English, nahi chalaya, galtiyan.`,
  can:[`JD se keywords nikaal sakte ho.`, `Apne profile ka gap dekh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
