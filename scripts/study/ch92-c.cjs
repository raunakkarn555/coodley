// Stage 6.4 · Chapter c6-4-4 LinkedIn & Personal Branding · topics 10-14
const NOTE = 'Is hisse ke pages (communities, speaking, do practice, interview) mostly yojana aur meri rai hain. Asli maine is chapter me: LinkedIn limits authoredup.com (third-party, updated Nov 2026) se padhe; sample headline/About/note ki lambai Node se gini; mere sample JD ke saath 3/8 keyword match; markdown-it se sample README render (1 image ka alt khaali pakda). Maine Twitter/X, YouTube, Discord, Reddit, meetups ke niyam nahi padhe, koi talk/post/video nahi di, kisi senior se feedback nahi liya, koi engagement-data nahi hai. Interview jawab "mera tareeka, naapi hui cheez nahi". "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'globe', title:'Twitter/X, YouTube and communities — Discord, Reddit, local meetups',
  hook:`Alag-alag jagah alag kaam: Twitter/X par chhoti baatein, YouTube par samjhaana, Discord/Reddit me sawaal-jawab, meetups me asli mulaqaat. **Maine in platforms ke niyam, user-sankhya ya fayde nahi padhe aur koi account/post nahi banayi.** Seekh sirf meri rai: ek-do jagah chuno, aur sirf lene nahi, dene wale bano (jawab do).`,
  points:[
    `**Analogy:** mohalle ka chaupal, bazaar, aur mandir: har jagah ka alag tareeka.`,
    `**Twitter/X:** chhote updates, build in public; **maine iska aaj ka reach/niyam nahi padha.**`,
    `**YouTube:** screen-recorded explanations; mehnat zyada; maine koi video nahi banayi.`,
    `**Discord/Reddit:** developer communities; pehle niyam padho, sawaal se pehle search karo.`,
    `**Local meetups:** asli log, kam bheed me baat aasaan; kahan hote, apne shehar me khud dekho.`,
    `**Dene wale bano (meri rai):** doosre ke sawaal ka jawab, resource share karna.`,
    `**Ek-do jagah:** sab jagah adhoora, behtar ek jagah niyamit.`,
    `**Spam nahi:** apni link har jagah dalna nahi; community ke niyam.`,
    `**Safety:** anjaan ko personal jaankari nahi.`,
    `**Time:** coding se zyada nahi (meri rai).`,
    `**Nahi chalaya:** koi account/post/video/meetup. **Verify karo.**`,
    `**Galtiyan:** (1) **Sab platform par ek saath.** (2) **Sirf apna promotion.** (3) **Niyam na padhna.** (4) **Personal jaankari dena.** (5) **Meri rai ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# My opinion only - I read no platform rules and posted nothing
Pick 1-2 places. Read the rules first. Answer questions before asking. Share what you built only where allowed.
# Reach / benefit of any platform: NOT measured by me`, note:NOTE},
  mistakes:[
    `**Sab platform par ek saath.** Ek-do chuno.`,
    `**Sirf apna promotion.** Pehle madad karo, niyam padho.`],
  quiz:[
    {q:`Community me pehle kya?`, a:`**Niyam padho, jawab do, phir apni baat.**`},
    {q:`Maine in platforms ka data napa?`, a:`**Nahi.**`}],
  recap:`Chaupal analogy, Twitter/X, YouTube, Discord/Reddit, meetups, dene wale, ek-do jagah, spam nahi, safety, time, nahi chalaya, galtiyan.`,
  can:[`Ek-do platform chun sakte ho.`, `Community ke niyam ka dhyan rakh sakte ho.`]},

{ i:11, icon:'mic', title:'Speaking and meetups — lightning talks, college tech events',
  hook:`Lightning talk 5-10 minute ki chhoti baat hai, college tech event me shuru karna aasaan. **Maine koi talk nahi di, koi meetup attend nahi kiya, isliye mere paas koi napa hua natija nahi.** Meri rai: ek chhoti baat chuno jo tumne asli me ki ho (jaise ek project ki ek galti), 5 slides, aur do baar dost ke saamne practice.`,
  points:[
    `**Analogy:** shaadi me do shabd bolna: chhota, sachcha.`,
    `**Lightning talk:** 5-10 minute (aam parichay; event ka niyam alag, verify karo).`,
    `**Topic:** jo tumne kiya: "meri ek bug aur kaise mili" (meri rai).`,
    `**Dhaancha:** masla, kya kiya, demo/screenshot, seekh. 5 slides.`,
    `**Practice:** 2-3 baar, samay napo (apni ghadi se, meri rai).`,
    `**College events:** coding club, fests; pehle chhote group me.`,
    `**Meetup:** organisers se poochho; kai jagah ek-do speaker slots khaali.`,
    `**Ghabrahat:** normal; maine apna koi anubhav nahi.`,
    `**Record:** apni talk ki recording/slide ko profile me jodo (sach).`,
    `**Sawal:** "pata nahi, dekh kar batata hoon" bhi theek.`,
    `**Nahi chalaya:** koi talk. **Verify karo.**`,
    `**Galtiyan:** (1) **Bahut bada topic.** (2) **Bina practice.** (3) **Slides me poora text.** (4) **Samay se zyada.** (5) **Mere sujhaav ko napa hua maan lena.**`
  ],
  code:{demo:false, src:`# 5-slide lightning talk shape (my opinion; I have given none)
1 Title + who I am   2 The problem   3 What I tried   4 Demo / screenshot   5 What I learned
# Practice 2-3 times with a timer. Results of real talks: not measured by me.`, note:NOTE},
  mistakes:[
    `**Bahut bada topic.** Ek chhoti baat.`,
    `**Bina practice.** Samay napkar do-teen baar.`],
  quiz:[
    {q:`Lightning talk ka dhaancha?`, a:`**Masla, kya kiya, demo, seekh; 5 slides.**`},
    {q:`Maine kitni talks di?`, a:`**Koi nahi.**`}],
  recap:`Do shabd analogy, lightning talk, topic, dhaancha, practice, college events, meetup, ghabrahat, record, sawal, nahi chalaya, galtiyan.`,
  can:[`5-slide talk ka plan bana sakte ho.`, `Chhote event se shuru kar sakte ho.`]},

{ i:12, icon:'check', title:'Practice: rewrite your LinkedIn profile and get feedback from 2 seniors',
  hook:`Ye practice aapko karni hai: profile ko dobara likho, 2 seniors se feedback lo. **Maine koi asli profile nahi badla aur kisi senior se feedback nahi liya.** Mere asli sample-checks aap dohra sakte ho: headline/About ki lambai, JD ke keywords ka text-match (mera: 3/8), pehle 300 characters me lakshya.`,
  points:[
    `**Analogy:** nibandh ka draft kisi ko dikhana.`,
    `**Pehle:** apni profile ka screenshot/copy rakho (pehle ka record).`,
    `**Likho:** headline, About (pehle 300 me lakshya), 2 entries (napi hui sankhya), skills (asli).`,
    `**Mere checks dohrao:** lambai limit ke andar (220/2,600/2,000), keywords JD se, links chalte hain.`,
    `**Mera sample:** headline 118, About 360 chars; keywords 3/8 mile.`,
    `**Feedback:** 2 seniors se ek-do khaas sawaal: "pehle 10 second me kya samjha?", "kya kam laga?".`,
    `**Sirf maango:** unka samay kam; ek chhota message (Networking page ke tareeke se).`,
    `**Badlaav:** ek-ek karke; kaunsa feedback liya aur kyu.`,
    `**Sach:** feedback me bhi jhooth/badhaa-chadha ke nahi.`,
    `**Baad me:** kuch hafte ke baad dekho kya badla (maine nahi napa).`,
    `**Nahi chalaya:** asli feedback, asli profile. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina "pehle" record ke.** (2) **Ek hi senior ki baat par poora badlaav.** (3) **Ek saath sab badalna.** (4) **Limits na jaanchna.** (5) **Mere sample ko apni profile maan lena.**`
  ],
  code:{demo:false, src:`# Checklist (my opinion; I changed no real profile)
[ ] before-copy saved  [ ] headline <= 220 (first ~60 chars carry the key info)  [ ] About: goal inside first ~300
[ ] 2 entries with MEASURED numbers  [ ] skills = things you really know  [ ] ask 2 seniors: "what did you understand in 10 seconds?"
# My sample checks: headline 118 chars, About 360 chars, JD keywords 3/8`, note:NOTE},
  mistakes:[
    `**Bina "pehle" record ke.** Kya badla, pata nahi chalta.`,
    `**Ek senior ki baat par poora badlaav.** Do se milakar dekho.`],
  quiz:[
    {q:`Feedback me kya poochhein?`, a:`**"Pehle 10 second me kya samjha?" aur "kya kam laga?".**`},
    {q:`Maine kisi senior se feedback liya?`, a:`**Nahi.**`}],
  recap:`Draft analogy, pehle, likho, mere checks, mera sample, feedback, maango, badlaav, sach, baad me, nahi chalaya, galtiyan.`,
  can:[`Profile ka before/after bana sakte ho.`, `Feedback maang sakte ho.`]},

{ i:13, icon:'target', title:'Practice: publish one post per week for 8 weeks and track engagement',
  hook:`Ye practice aapko 8 hafte karni hai: hafte me ek post, aur hisaab. **Maine koi post publish nahi ki aur koi engagement-data nahi hai.** Padha: post limit 3,000, comment 1,250 (authoredup, third-party). 8 posts ka sample chhota hai: kisi ek post ki "viral" ya "flop" se mat nikalo, ek-ek badlaav karke seekho.`,
  points:[
    `**Analogy:** daily-diary: hafte ka ek panna, 8 hafte baad kitaab.`,
    `**Yojana:** 8 hafte x 1 post = 8 posts; har hafte ka topic pehle likh lo.`,
    `**Mix (meri rai):** 3 learning, 2 project update, 2 demo, 1 galti/seekh.`,
    `**Tracker (sheet):** hafta, topic, tarikh, impressions, likes, comments, ek seekh.`,
    `**Maine kya nahi kiya:** koi post, koi sankhya. **Meri koi engagement nahi.**`,
    `**Kya napen:** sankhya + kaun comment kar raha (recruiter/engineer?), jo zyada kaam ki baat hai.`,
    `**8 ka sample chhota:** sankhya upar-neeche hongi; ek post se niyam nahi.`,
    `**Ek badlaav ek baar:** jaise hook ya format, phir dekho (meri rai).`,
    `**Time:** hafte me 2-3 ghante tak, coding par asar na ho.`,
    `**Sach aur privacy:** confidential nahi.`,
    `**Nahi chalaya:** koi post/tracking. **Verify karo.**`,
    `**Galtiyan:** (1) **Hafte 2 par chhod dena.** (2) **Sankhya ko hi saboot maan lena.** (3) **Ek saath kai badlaav.** (4) **Bina tracker ke.** (5) **"Meri engagement nahi" ko kisi sankhya ka sanket maan lena.**`
  ],
  code:{demo:false, src:`# Tracker (my opinion; I published nothing)
week | topic | date | impressions | likes | comments | one lesson
# Plan: 8 posts in 8 weeks. 8 data points = tiny sample: do not draw firm conclusions
# Limits (authoredup, Nov 2026): post 3000, comment 1250 chars`, note:NOTE},
  mistakes:[
    `**Hafte 2 par chhod dena.** 8 hafte ka asli faayda niyamit hone me.`,
    `**Ek saath kai badlaav.** Kya kaam kiya pata nahi chalta.`],
  quiz:[
    {q:`Tracker me kya?`, a:`**Hafta, topic, tarikh, impressions, likes, comments, ek seekh.**`},
    {q:`Meri engagement kitni thi?`, a:`**Koi nahi; maine post nahi ki.**`}],
  recap:`Diary analogy, yojana, mix, tracker, maine kya nahi kiya, kya napen, chhota sample, ek badlaav, time, privacy, nahi chalaya, galtiyan.`,
  can:[`8 hafte ka content-plan bana sakte ho.`, `Tracker se seekh sakte ho.`]},

{ i:14, icon:'help', title:'Interview: How do you present your online presence and projects to a recruiter?',
  hook:`Ye sawal aapke profile/GitHub/blog ko 1-2 minute me samjhane ka hai. **Mera tareeka, naapi hui cheez nahi; maine koi asli recruiter conversation nahi ki.** Ek dhaancha: (1) ek wakya parichay, (2) do sabse achhe project (link ke saath), (3) ek cheez jo seekhi, (4) tum kya dhundh rahe. Sab kuch sachcha, jo recruiter khol kar dekh sake.`,
  points:[
    `**Analogy:** dukaan ka guided tour: sabse achhi 2 cheezein dikhao.`,
    `**1. Parichay:** ek wakya (jaise headline): "final-year CSE, React/Node/Postgres, backend/full-stack intern dhundh raha."`,
    `**2. Do projects:** naam, kya, tech, ek napa hua natija (sirf jo napa ho), link.`,
    `**3. Seekh:** ek asli galti ya seekh (meri tarah apni galtiyan batana).`,
    `**4. Lakshya:** role aur kyu is company.`,
    `**Recruiter khol kar dekhega:** link chalte hain, README me chalane ka tareeka, profile aur resume me mel.`,
    `**Mera sample ka seekh:** mere README sample me ek image ka alt khaali tha: aise chhote gaps recruiter ko dikh sakte.`,
    `**Chhota:** 1-2 minute (meri rai); recruiter sawal puchhe to gehra jao.`,
    `**Jhooth nahi:** jo likha wahi jaano.`,
    `**Followers par nahi:** kaam par zor, follower ginti par nahi.`,
    `**Nahi chalaya:** koi asli interview. **Verify karo.**`,
    `**Galtiyan:** (1) **Sab projects ginwana.** (2) **Link na chalna.** (3) **Profile aur resume me alag baat.** (4) **Followers par zor.** (5) **Is dhaanche ko apni kahani maan lena.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured) - fill with YOUR real facts
1. I'm <role/year> focused on <stack>; looking for <role>.
2. Two projects: <name> (<what>, <tech>, <measured result>, <link>); <name> (...)
3. One thing I learned: <specific mistake and fix>
4. Why this role/company: <one honest reason>
# Before the interview: open every link yourself; make sure profile, resume and GitHub agree`, note:NOTE},
  mistakes:[
    `**Sab projects ginwana.** Do sabse achhe, gehraai se.`,
    `**Profile aur resume me alag baat.** Recruiter mila kar dekhta.`],
  quiz:[
    {q:`Jawab ka dhaancha?`, a:`**Parichay, do projects (link, natija), ek seekh, lakshya.**`},
    {q:`Ye jawab naapa hua hai?`, a:`**Nahi; mera tareeka, naapi hui cheez nahi.**`}],
  recap:`Tour analogy, parichay, do projects, seekh, lakshya, recruiter dekhega, mera sample seekh, chhota, jhooth nahi, followers nahi, nahi chalaya, galtiyan.`,
  can:[`1-2 minute me online presence samjha sakte ho.`, `Sabhi links aur baatein jaanch sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
