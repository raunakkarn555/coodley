// Stage 6.1 · Chapter c6-1-2 Portfolio Website & GitHub · topics 4-6
const NOTE = 'Open-source patch flow maine local git (bare repo + clone + format-patch + am) par chalaya; asli GitHub PR, asli projects ke maintainers, fork/CI NAHI. LinkedIn (connections, photo, algorithm) aur blog platforms (dev.to, Hashnode) ka asar maine NAHI napa: sab theory/"verify karo". Blog-post test sirf markdown front-matter aur reading-time ka mera chhota script (200 wpm ek andaza). Ye career-guidance page hai, koi code-judge nahi; sujhav meri rai.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'users', title:'Open source contributions — fix docs, report bugs, submit small PRs',
  hook:`Open source me shuruat chhoti hoti hai: docs ka typo, ek bug report, ek chhota PR. Maine asli local git par poora flow chalaya (GitHub nahi): **upstream bare repo me README me "Instal with pip instal proj"; fork-jaise clone me branch fix-readme-typo, ek commit "docs: fix typos in install instructions" (1 file, 1 insertion, 1 deletion), patch 457 bytes; upstream par git am se lag gaya aur README "Install with pip install proj" ho gaya.** Ye asli GitHub PR nahi, sirf git ka flow.`,
  points:[
    `**Analogy:** mohalle ke mandir ki safai me haath bantana: chhota kaam, bada sammaan.`,
    `**Kyu:** asli code padhna, review jhelna, naam. Resume/portfolio me dikhta (meri rai).`,
    `**Shuruat ke 3 raste (syllabus):** docs ka typo/spashtikaran, bug report, chhota PR.`,
    `**Mera local flow (asli):** upstream (bare) -> clone -> branch -> ek chhota commit -> patch -> upstream par apply. GitHub ke fork/PR me wahi vichaar: branch, commit, review.`,
    `**Commit/PR ka chhota hona:** mera patch 457 bytes aur 1 file, review karne wale ke liye aasaan.`,
    `**Commit message:** "docs: fix typos in install instructions": kya badla saaf.`,
    `**Bug report me kya:** kya kiya, kya hona chahiye tha, kya hua, version, reproduce ke kadam (meri rai).`,
    `**Pehle padho:** CONTRIBUTING.md aur issue labels jaise "good first issue" (GitHub me aise label aam hain; **kisi project me kaise chalta, verify karo**).`,
    `**Pehle poochho:** bade badlav se pehle issue me baat karo.`,
    `**Sabr:** maintainers volunteer hote; jawab me der ho sakti hai. Jawab ki guarantee nahi (verify karo).`,
    `**Nahi chalaya:** asli GitHub PR, fork, CI, kisi asli maintainer ka review. **Verify karo.**`,
    `**Galtiyan:** (1) **Bade bina baat ke badlav.** (2) **CONTRIBUTING na padhna.** (3) **Bug report bina reproduce kadam ke.** (4) **Ek PR me kai kaam.** (5) **Mere local flow ko asli PR ka anubhav maan lena.**`
  ],
  code:{demo:false, src:`# Real local flow (git 2.43), not a GitHub PR
git init --bare -b main up.git ; git clone up.git fork ; cd fork
git switch -c fix-readme-typo
sed -i 's/Instal with pip instal/Install with pip install/' README.md
git commit -am "docs: fix typos in install instructions"   # 1 file changed, 1 insertion(+), 1 deletion(-)
git format-patch -1 --stdout > fix.patch                    # 457 bytes
# in upstream:
git am fix.patch    # README now: Install with pip install proj`, note:NOTE},
  mistakes:[
    `**Bina baat kiye bada badlav.** Pehle issue me poochho.`,
    `**Ek PR me kai kaam.** Chhota, ek kaam, review aasaan.`],
  quiz:[
    {q:`Shuruat kahan se?`, a:`**Docs ka typo, bug report, ya chhota PR.**`},
    {q:`Mera local flow kya tha?`, a:`**Branch, chhota commit, format-patch, upstream par git am; ye asli GitHub PR nahi.**`}],
  recap:`Mandir analogy, kyu, 3 raste, local flow, chhota PR, commit message, bug report, CONTRIBUTING, pehle poochho, sabr, nahi chalaya, galtiyan.`,
  can:[`Chhota contribution ka flow samjha sakte ho.`, `Achha bug report likh sakte ho.`]},

{ i:5, icon:'link', title:'LinkedIn — 500+ connections, professional photo, about section, projects as posts',
  hook:`LinkedIn professional jagah ki profile hai. **Is page par maine koi asli test nahi chalaya:** LinkedIn par login ya scraping nahi kiya, algorithm ya connections ka asar nahi napa. Jo likha hai meri rai/theory hai ("verify karo"). Ek kaam ki baat pichhle resume chapter se: **hyperlink ko dikhne wale URL text me likho; sirf anchor par link karne se plain-text parser ko URL nahi dikha (asli test).** LinkedIn URL ka chhota rakho (linkedin.com/in/naam).`,
  points:[
    `**Analogy:** shaadi/mela ka visiting stall: jaan-pehchaan, bharosa, aur kaun kya karta pata chale.`,
    `**500+ connections (syllabus ka sujhav):** **iska hiring par asar maine nahi napa, verify karo.** Meri rai: sankhya se zyada sahi log (classmates, seniors, recruiters).`,
    `**Professional photo:** saaf roshni, seedha dekhta chehra, saada background (meri rai).`,
    `**Headline:** "Backend developer | Python, Node.js" jaisa saaf, jo kaam bataye.`,
    `**About:** 3-4 line: kaun ho, kya banate ho, kya dhundh rahe ho, contact. Pehli line mazboot.`,
    `**Projects as posts:** ek project par chhota post: kya banaya, kya seekha, link. **Reach ya algorithm ka asar nahi napa, verify karo.**`,
    `**Link:** profile URL chhota custom; resume me poora URL dikhne wale text me (mera PDF test).`,
    `**Resume se mel:** dates, titles, skills resume jaise hi (meri rai); mismatch shak paida karta.`,
    `**Skills aur endorsements:** jo bol sako wahi (resume wale niyam jaisa).`,
    `**Messages:** connect request me ek line kyu connect karna chahte ho; copy-paste spam nahi.`,
    `**Nahi chalaya:** LinkedIn ki search/ranking, "open to work" ka asar, recruiter messages. **Verify karo.**`,
    `**Galtiyan:** (1) **Selfie/party photo.** (2) **Khaali About.** (3) **Resume se alag jaankari.** (4) **Sirf sankhya ke liye anjaan log.** (5) **Mere theory ko asli LinkedIn data maan lena.**`
  ],
  code:{demo:false, src:`# No real LinkedIn test was run (theory / my opinion). One related real test from the resume chapter:
# anchor text only ("LinkedIn"): URL not in extracted plain text ; text = URL: URL present
Headline: Backend developer | Python, Node.js
About: I build REST APIs and learn by shipping projects. Looking for a backend internship. Contact: asha.verma@example.com
linkedin.com/in/ashaverma`, note:NOTE},
  mistakes:[
    `**Selfie ya party photo.** Saaf professional photo.`,
    `**Resume aur LinkedIn me alag jaankari.** Shak paida hota hai.`],
  quiz:[
    {q:`LinkedIn par kya sach maine napa?`, a:`**Kuch nahi; ye page meri rai/theory hai, verify karo.**`},
    {q:`About me kya?`, a:`**Kaun ho, kya banate ho, kya dhundh rahe ho, contact.**`}],
  recap:`Stall analogy, 500+ connections, photo, headline, about, projects as posts, link, resume se mel, skills, messages, nahi chalaya, galtiyan.`,
  can:[`LinkedIn profile ke hisse bata sakte ho.`, `Meri theory aur asli test me fark samjha sakte ho.`]},

{ i:6, icon:'quote', title:'Technical writing — blog posts, dev.to, Hashnode — show expertise publicly',
  hook:`Likhna seekhne ka sabse achha tareeka hai. Mera chhota asli script-test (mera toy): **post ka front matter (title, tags) alag nikala, 1000 shabdon ki body (code block hata kar) ka reading time 200 shabd/minute maan kar 5.0 minute nikla.** 200 wpm ek **andaza** hai, asli padhne ki gati alag hoti. dev.to/Hashnode par asar maine nahi napa, verify karo.`,
  points:[
    `**Analogy:** apni diary se seekhi cheez ko mohalle ko sunana: khud bhi pakki, doosre ko bhi fayda.`,
    `**Kyu likhein:** jo seekha use samjha kar likhne se gehra hota; dikhta bhi (meri rai).`,
    `**Kahan:** dev.to, Hashnode, ya apna blog. **Kis platform par reach zyada, maine nahi napa, verify karo.**`,
    `**Topic:** jo abhi seekha ya jis bug me atke. Jaise "maine rate limiter kaise banaya".`,
    `**Dhaancha:** samasya, kyu aisa hua, hal (code ke saath), seekh. (meri rai)`,
    `**Front matter (asli script):** post ke upar title aur tags ki chhoti list; mere script ne title, tags dono nikale.`,
    `**Reading time (mera toy):** 1000 shabd (code hata kar) / 200 wpm = 5.0 min. **200 wpm andaza hai.**`,
    `**Code blocks:** sahi fenced code; chhota aur chalne layak. Output ya error dikhao jo tumne asli me dekha.`,
    `**Sach likho:** jo nahi chalaya wo mat bolo; "verify karo" ka bhaav apnao, jaise in pages me.`,
    `**Edit:** chhote vaakya, ek idea ek paragraph; bhejne se pehle spellcheck + kisi se padhwao (resume wali seekh).`,
    `**Nahi chalaya:** platform ki reach/SEO, hiring par blog ka asar. **Verify karo.**`,
    `**Galtiyan:** (1) **Doosre ka copy karna.** (2) **Bina chalaye code.** (3) **Bahut lamba, bina dhaanche.** (4) **Jaalsaaji (kuch seekha nahi, poora janna dikhana).** (5) **200 wpm ko sach maan lena.**`
  ],
  code:{demo:false, src:`# My own small script check (not a platform test). 1000-word body, code blocks removed
# front matter keys: title, tags ; reading time = 1000 / 200 wpm = 5.0 min (200 wpm is an assumption)
---
title: How I made a rate limiter
tags: python, redis
---`, note:NOTE},
  mistakes:[
    `**Bina chalaye code ya jaalsaaji.** Sirf wahi likho jo tumne kiya.`,
    `**Bina dhaanche ka lamba post.** Samasya, hal, seekh.`],
  quiz:[
    {q:`Blog kyu?`, a:`**Seekha hua samjha kar likhne se gehra hota aur dikhta bhi.**`},
    {q:`Reading time ka caveat?`, a:`**200 words/minute ek andaza hai, asli gati alag.**`}],
  recap:`Diary analogy, kyu, kahan, topic, dhaancha, front matter, reading time, code blocks, sach, edit, nahi chalaya, galtiyan.`,
  can:[`Ek chhota technical post likh sakte ho.`, `Meri seema (reach napi nahi) samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
