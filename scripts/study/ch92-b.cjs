// Stage 6.4 · Chapter c6-4-4 LinkedIn & Personal Branding · topics 5-9
const NOTE = 'Asli maine: connection-note limit 300, post limit 3,000, comment 1,250 authoredup.com (third-party, updated Nov 2026; comment limit page ke hisaab se badal sakta) se padhe, aur mere sample note ki lambai 184 chars gini; ek sample GitHub profile README markdown-it se render kiya (2 links, 2 images, 1 image ka alt khaali, jise maine pakda); blog reading time 200 wpm maani hui speed se. Maine kisi asli insaan ko message/referral request nahi bheja, koi post/blog publish nahi kiya, koi engagement-data nahi hai. Message templates meri rai; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'users', title:'Networking — connecting with alumni, engineers and recruiters, personalised messages',
  hook:`Networking matlab asli logon se rishta, spam connect nahi. **Padha (authoredup, third-party): connection request note 300 characters tak.** Mera sample note 184 characters ka tha, yaani limit ke andar. **Maine kisi ko asli message nahi bheja aur jawab-dar nahi napi.** Message me teen cheezein: unki ek asli baat, tumhara chhota parichay, ek chhota sawaal.`,
  points:[
    `**Analogy:** shaadi me kisi se baat shuru karna: seedha "mujhe naukri do" nahi.`,
    `**Kaun:** alumni, aapke tech ke engineers, recruiters.`,
    `**Note ki limit (padha):** 300 characters; mera sample 184.`,
    `**Dhaancha (meri rai):** (1) unka koi asli kaam/post, (2) tum kaun, (3) ek chhota, aasaan sawaal.`,
    `**Mera sample:** "Hi Priya, I saw you work on payments at Acme... would value 10 minutes of advice... Thanks either way!" (Priya/Acme kalpanik).`,
    `**Jawab-dar:** maine nahi napi; kam bhi ho sakti, ghabrao nahi.`,
    `**Ek-ek karke:** kam, par tailored; copy-paste ek hi note sabko nahi.`,
    `**Alumni:** college ka hi mutual connection ho to aasaan (meri rai).`,
    `**Shukriya:** jawab ya na-jawab, shaalinta.`,
    `**Rishta badhao:** ek baar ke baad, sirf maangna nahi; unki post par samajhdaar comment.`,
    `**Nahi chalaya:** koi asli message. **Verify karo.**`,
    `**Galtiyan:** (1) **Seedha "referral do".** (2) **Ek hi message sabko.** (3) **Limit ke upar lamba note.** (4) **Jawab na aane par bura maanna.** (5) **Mere sample ko asli person ko bhejna.**`
  ],
  code:{demo:false, src:`# Sample connection note (mine; Priya/Acme are made up) - 184 chars, limit 300 (authoredup, Nov 2026)
Hi Priya, I saw you work on payments at Acme. I am a final-year student building a
Node/Postgres project and would value 10 minutes of advice on how you got started.
Thanks either way!
# Reply rate: not measured by me`, note:NOTE},
  mistakes:[
    `**Seedha "referral do".** Pehle rishta, phir madad.`,
    `**Ek hi message sabko.** Har note me unki asli baat.`],
  quiz:[
    {q:`Padhi hui connection note limit?`, a:`**300 characters (third-party); verify karo.**`},
    {q:`Note ka dhaancha?`, a:`**Unki ek asli baat, tumhara parichay, ek chhota sawaal.**`}],
  recap:`Shaadi analogy, kaun, limit, dhaancha, mera sample, jawab-dar, ek-ek karke, alumni, shukriya, rishta, nahi chalaya, galtiyan.`,
  can:[`Personalised note likh sakte ho.`, `Limit ke andar rakh sakte ho.`]},

{ i:6, icon:'heart', title:'Asking for referrals politely',
  hook:`Referral maangna sabse nazuk kadam hai. **Maine kabhi referral nahi maanga/paaya aur koi dar nahi napi; ye meri rai ka tareeka hai.** Niyam: pehle rishta, phir maango; unka kaam aasaan karo (JD link, resume, 2-line fit); "na" ko shaanti se lo. Company ka referral process alag, verify karo.`,
  points:[
    `**Analogy:** kisi ke ghar jaake "rishta karwa do" nahi, pehle chai pe baat.`,
    `**Pehle rishta:** ek-do baar baat, sawaal; phir request (meri rai).`,
    `**Unka kaam aasaan:** ek hi message me: JD ka link, tumhara resume, 2 line ki fit (kyu tum us role ke liye).`,
    `**Seedha poocho:** "Kya aap is role ke liye mera referral de sakte hain? Na ho to koi baat nahi."`,
    `**"Na" ko maano:** referral dene ki unki apni seema (company ka niyam, unhe tumhara kaam nahi pata).`,
    `**Tumhari fit:** 2-3 specific skills jo JD se milti (pichhle Keywords page jaisa).`,
    `**Jhooth nahi:** jo aata hai wahi.`,
    `**Shukriya:** chahe referral mile ya na mile.`,
    `**Follow-up:** ek, ek hafte baad; zyada nahi.`,
    `**Company process:** kuch companies ka referral portal hota; maine koi nahi dekha. Verify karo.`,
    `**Nahi chalaya:** koi referral request. **Verify karo.**`,
    `**Galtiyan:** (1) **Anjaan ko seedha referral.** (2) **Bina resume/JD ke.** (3) **Dabav.** (4) **Na sunkar rishta todna.** (5) **Mere tareeke ko guarantee maan lena.**`
  ],
  code:{demo:false, src:`# Referral request shape (my opinion; none sent by me)
Hi <name>, thanks for the chat last week. I am applying for <role> at <company> (<JD link>).
My fit: <skill 1> + <skill 2> from <project link>. Resume attached.
Would you be comfortable referring me? Completely fine if not - thanks for your time either way.`, note:NOTE},
  mistakes:[
    `**Anjaan ko seedha referral.** Pehle rishta.`,
    `**Bina JD/resume ke.** Unka kaam aasaan karo.`],
  quiz:[
    {q:`Referral message me kya sath rakhein?`, a:`**JD link, resume, 2 line ki fit, aur "na" ke liye jagah.**`},
    {q:`Meri referral-dar?`, a:`**Koi nahi; maine kabhi nahi maanga.**`}],
  recap:`Chai analogy, rishta, unka kaam aasaan, seedha poocho, na maano, fit, jhooth nahi, shukriya, follow-up, company process, nahi chalaya, galtiyan.`,
  can:[`Shaalinta se referral maang sakte ho.`, `Na ko shaanti se le sakte ho.`]},

{ i:7, icon:'sparkles', title:'Content strategy — build in public, learning posts, project demos, carousels',
  hook:`Content ka matlab hai apna seekhna aur banana dikhana. **Padha (authoredup, third-party): post limit 3,000 characters (page ke hisaab se June 2023 me 1,300 se badhi), comment 1,250 (March 2026 test; badal sakta).** **Maine koi post publish nahi ki aur koi engagement-data nahi hai.** Types: build in public (progress), learning posts (kya seekha), project demos, carousels (slides).`,
  points:[
    `**Analogy:** kitchen ka khula daur: kya bana raha, kahan atka, kya seekha.`,
    `**Build in public:** chhote progress updates, galtiyaan bhi.`,
    `**Learning post:** ek cheez jo seekhi, 1 example, 1 galti.`,
    `**Project demo:** GIF/short video + 3 line kya, kyu, kaise.`,
    `**Carousel:** slides me step-by-step; maine koi nahi banayi.`,
    `**Limit (padha):** post 3,000 characters; shuru ki 2-3 line sabse zaroori.`,
    `**Tarteeb (meri rai):** hafte me 1 achhi post, 5 kharab nahi.`,
    `**Engagement:** maine nahi napa; likes ko kaam ka saboot mat maano.`,
    `**Sach:** kaam jo kiya wahi; jhooth ya copy nahi.`,
    `**Privacy:** company ya college ka confidential nahi.`,
    `**Nahi chalaya:** koi post, koi analytics. **Verify karo.**`,
    `**Galtiyan:** (1) **Roz post par kaam ruk jana.** (2) **Copy kiya hua content.** (3) **Likes ke peeche.** (4) **Confidential share.** (5) **Mere types ko "chalne wala formula" maan lena.**`
  ],
  code:{demo:false, src:`# Post shape (my opinion; none published by me)
Line 1-2 (hook): "I cut my page load from <a> to <b> - here is the one thing that did it."
Body: what I tried, what failed, what worked, 1 code/screenshot
End: one question to readers
# Limit (authoredup, Nov 2026): 3000 chars. Engagement: not measured by me.`, note:NOTE},
  mistakes:[
    `**Roz post par kaam ruk jana.** Kaam pehle, post uska saboot.`,
    `**Likes ko kaam ka saboot maan lena.** Maine koi data nahi napa.`],
  quiz:[
    {q:`Padhi hui post limit?`, a:`**3,000 characters (third-party); verify karo.**`},
    {q:`Meri engagement-sankhya?`, a:`**Koi nahi; maine post nahi ki.**`}],
  recap:`Kitchen analogy, build in public, learning post, demo, carousel, limit, tarteeb, engagement, sach, privacy, nahi chalaya, galtiyan.`,
  can:[`Ek learning post ka dhaancha bana sakte ho.`, `Limit ka dhyan rakh sakte ho.`]},

{ i:8, icon:'book', title:'Writing technical blog posts (Dev.to, Hashnode, personal blog)',
  hook:`Technical blog me aap ek cheez gehraai se samjhate ho. **Maine koi blog publish nahi kiya aur Dev.to/Hashnode ke niyam nahi padhe.** Meri ek asli ginti: 1,200 shabdon ka post 200 words/minute (MAANI hui speed) par ~6 minute ka. Dhaancha: masla, tarika, code, galtiyan, nateeja.`,
  points:[
    `**Analogy:** apne notes ko doosre ke liye saaf karke likhna.`,
    `**Dhaancha (meri rai):** masla, tumne kya try kiya, kya chala, kya nahi, seekh.`,
    `**Ek hi sawaal:** ek post ek cheez; "React kaise kaam karta" jaisa bada nahi.`,
    `**Code:** chhota, chalane layak; maine jo kiya wo hi (jaise is course ke pages ki tarah).`,
    `**Padhne ka samay:** 1,200 shabd / 200 wpm = 6 min (maani hui speed).`,
    `**Platforms:** Dev.to, Hashnode, personal blog; **maine inke niyam/fayde nahi padhe.** Verify karo.`,
    `**Personal blog:** apna domain/control (meri rai); setup ka kaam.`,
    `**Title:** kaam ki baat ("How I cut load time with lazy loading"), clickbait nahi.`,
    `**Galtiyan khud batao:** meri tarah, jo galat hua wo bhi.`,
    `**Copy nahi:** doosre ka lekh paraphrase kiya hua nahi; sach me kiya hua.`,
    `**Nahi chalaya:** koi blog, platform. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek post me sab kuch.** (2) **Bina chalaye code.** (3) **Clickbait title.** (4) **Doosre ka copy.** (5) **Maani hui reading speed ko napi hui maan lena.**`
  ],
  code:{demo:false, src:`# Outline (my opinion; no post published by me)
Title: How I <result> by <one change>
1. The problem (with a real number you measured)
2. What I tried first and why it failed
3. What worked (small runnable code)
4. What I would do differently
# Reading time: 1200 words / 200 wpm = 6 min (200 wpm is an ASSUMED speed)`, note:NOTE},
  mistakes:[
    `**Bina chalaye code.** Jo chalaya wahi likho.`,
    `**Ek post me sab kuch.** Ek post, ek cheez.`],
  quiz:[
    {q:`Post ka dhaancha?`, a:`**Masla, kya try kiya, kya chala, seekh.**`},
    {q:`Reading time ki speed asli napi thi?`, a:`**Nahi; 200 wpm maani hui.**`}],
  recap:`Notes analogy, dhaancha, ek sawaal, code, padhne ka samay, platforms, personal blog, title, galtiyan khud, copy nahi, nahi chalaya, galtiyan.`,
  can:[`Ek post ka outline bana sakte ho.`, `Reading time ka andaza laga sakte ho.`]},

{ i:9, icon:'code', title:'GitHub profile README and pinned repositories',
  hook:`GitHub profile ka README aur pinned repos recruiter ko 10 second me dikhte hain. **Asli test: maine ek sample profile README markdown-it se render kiya: 1 h1, 1 h2, 2 links, 2 images, aur ek image ka alt khaali (ye accessibility ki kami, maine pakdi).** Ye sirf rendering hai; GitHub par asli dikhna maine nahi dekha. Pichhle Portfolio chapter ke profile README se milta-julta.`,
  points:[
    `**Analogy:** dukaan ka shop-front: andar jaane se pehle jo dikhe.`,
    `**Profile README:** repo ka naam apna username; usme README.md profile par dikhta (GitHub ka feature; verify karo).`,
    `**Kya rakhein (meri rai):** ek line parichay, 2-3 pinned project ke link, contact.`,
    `**Mera sample render (asli, markdown-it):** h1 (naam), h2 (Pinned), 2 links, 2 images.`,
    `**Mera pakda hua masla:** ek image me alt khaali tha (screen reader ke liye bekaar); har image me alt likho.`,
    `**Pinned repos:** 6 tak (GitHub ki seema; verify karo); sabse achhe, README wale.`,
    `**Har pinned repo me:** README, kya karta, kaise chalayein, screenshot.`,
    `**Stats widgets:** chamak par asli kaam kam; meri rai: kam rakho.`,
    `**Sirf markdown-it me test:** GitHub ka apna renderer alag, isliye wahan dekho.`,
    `**Privacy:** email/phone public karna sochkar.`,
    `**Nahi chalaya:** GitHub par asli profile README. **Verify karo.**`,
    `**Galtiyan:** (1) **Khaali alt text.** (2) **Pinned me adhoora kaam.** (3) **README bina chalane ke tareeke ke.** (4) **Zyada widgets.** (5) **Meri markdown-it rendering ko GitHub ki rendering maan lena.**`
  ],
  code:{demo:false, src:`<!-- README.md (my sample) rendered by markdown-it in my real test -->
# Hi, I'm Asha
Final-year CSE student. I build web apps.
## Pinned
- [Placement tracker](https://example.com/p) - React + PostgreSQL
![Stats](https://example.com/s.png)
![](https://example.com/x.png)   <!-- my test found this: alt="" -> add real alt text -->
<!-- Result: h1 1, h2 1, links 2, imgs 2, empty alt 1 (markdown-it only; not GitHub's renderer) -->`, note:NOTE},
  mistakes:[
    `**Khaali alt text.** Mere hi sample me pakda gaya.`,
    `**Pinned me adhoora kaam.** README wale achhe repos hi.`],
  quiz:[
    {q:`Mere README test me kya pakda?`, a:`**Ek image me alt text khaali tha.**`},
    {q:`Kya ye GitHub ki asli rendering thi?`, a:`**Nahi; markdown-it se, GitHub par alag ho sakta.**`}],
  recap:`Shop-front analogy, profile README, kya rakhein, mera render, pakda hua masla, pinned, har repo, widgets, sirf markdown-it, privacy, nahi chalaya, galtiyan.`,
  can:[`Profile README bana sakte ho.`, `Alt text ka dhyan rakh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
