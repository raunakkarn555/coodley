// Stage 6.4 · Chapter c6-4-3 Freelancing & Getting Your First Client · topics 0-4
const NOTE = 'Asli maine: income ka arithmetic (Python, hypothetical rates, bazaar ka data nahi), scope-creep toy simulation (meri maani hui distributions, asli freelancers ka data nahi), late-interest math, aur ek asli landing page + contact form Playwright se test kiya (360px, validation). GST, 44ADA, Upwork fee teeno third-party/community pages se padhe (sarkari portal nahi, fee 2023 ki ghoshna); tax/GST ke liye CA se "verify karo". Maine koi asli proposal, client, platform account ya kamai nahi ki; kisi rate ya salary ka bazaar data nahi hai.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'trend', title:'Is freelancing right for you — income, risk and time management',
  hook:`Freelancing me fixed salary nahi hoti, isliye pehle arithmetic samjho. **Asli arithmetic (hypothetical rate, bazaar data nahi): Rs 1000/ghanta par 40 ghante/hafte me sirf 30% billable ho to ~Rs 51,960/mahina, 50% par ~Rs 86,600, 70% par ~Rs 1,21,240.** Baaki samay proposals, calls, seekhne me jaata hai. Ye mere maane hue rate hain; asli rate aap khud dekho.`,
  points:[
    `**Analogy:** thele wale ki kamai: jis din bika, usi din paisa; baarish me zero.`,
    `**Billable utilization:** 40 ghante hafte me sab paise wale nahi hote (proposals, calls, invoice).`,
    `**Asli arithmetic (mera, rate maana hua):** Rs 500/h: 30% = ~25,980, 50% = ~43,300, 70% = ~60,620 mahina.`,
    `**Rs 1000/h:** 30% = ~51,960, 50% = ~86,600, 70% = ~1,21,240. **Rs 2000/h:** 30% = ~1,03,920.`,
    `**Seekh:** utilization 30% se 70% jaye to kamai ~2.3 guna; rate se zyada utilization bhi maayne rakhti.`,
    `**Ye bazaar data nahi:** koi asli rate ya kamai maine nahi dekhi; apna rate khud tay karo (agle pages).`,
    `**Risk:** kamai upar-neeche, koi PF/chhutti/bimaari bhatta nahi (meri rai).`,
    `**Time management:** kaam ke ghante tay, ek kaam ek samay, deadline se pehle buffer (meri rai).`,
    `**Naukri ke saath:** shuruaat me side-project; company ka niyam (moonlighting/IP) pehle padho, verify karo.`,
    `**Emergency fund:** kuch mahine ka kharcha alag (meri rai; kitne mahine, tumhari halat par).`,
    `**Nahi chalaya:** koi asli client ya kamai. **Verify karo.**`,
    `**Galtiyan:** (1) **Poore 40 ghante billable maan lena.** (2) **Bina bachat naukri chhodna.** (3) **Naukri ke niyam na padhna.** (4) **Mere rate ko bazaar ka rate maan lena.** (5) **Risk ko ignore karna.**`
  ],
  code:{demo:false, src:`# My hypothetical arithmetic (NOT market data)
for rate in (500, 1000, 2000):
    for util in (0.3, 0.5, 0.7):
        print(rate, util, round(rate*40*4.33*util))
# 1000/h: 51960 / 86600 / 121240 per month`, note:NOTE},
  mistakes:[
    `**Poore ghante billable maan lena.** Mere arithmetic me 30% se 70% ka fark ~2.3 guna.`,
    `**Bina bachat naukri chhodna.** Kamai upar-neeche hoti hai.`],
  quiz:[
    {q:`Rs 1000/h, 50% utilization par mahina?`, a:`**~Rs 86,600 (mera hypothetical arithmetic).**`},
    {q:`Ye rate bazaar ka rate hai?`, a:`**Nahi; maana hua, bazaar data nahi.**`}],
  recap:`Thele analogy, utilization, asli arithmetic, 1000/h, seekh, bazaar data nahi, risk, time, naukri saath, emergency fund, nahi chalaya, galtiyan.`,
  can:[`Billable utilization se income ka andaza laga sakte ho.`, `Risk aur bachat ki yojana bana sakte ho.`]},

{ i:1, icon:'target', title:'Choosing a niche — landing pages, React apps, Shopify/WordPress, automation, bug fixing',
  hook:`Niche matlab tay karna ki aap kis tarah ke kaam ke liye jaane jaayein. **Maine kisi niche ki maang ya kamai nahi napi;** ye choice meri rai hai. Syllabus ke paanch: landing pages, React apps, Shopify/WordPress, automation scripts, bug fixing. Chhota niche shuru me client ko samjhana aasaan banata hai ("main dukaan ki website banata hoon").`,
  points:[
    `**Analogy:** mohalle ka electrician ya plumber, "sab kaam" wala nahi: log yaad rakhte.`,
    `**Landing page:** ek page, saaf kaam, kam samay; chhote business ko chahiye (maine maang nahi napi).`,
    `**React app:** zyada kaam, zyada kimat; client ko roz-marra ka tool chahiye ho to.`,
    `**Shopify/WordPress:** dukaan ya blog ka setup; kaam ki maang platform par; **maine bazaar nahi dekha.**`,
    `**Automation scripts:** repetitive kaam (Excel, email, scraping); client ka samay bachta hai. Data par adhikar/ToS dhyan se.`,
    `**Bug fixing:** chhote, tezi se pura hone wale kaam; pehle client banane ka achha raasta (meri rai).`,
    `**Chunne ka tareeka (meri rai):** jo tum pehle se kar sakte ho x jo log paise dete dikhein (khud dekhna) x jo tumhe pasand.`,
    `**Ek wakya me:** "Main X ke liye Y banata hoon, Z samay me."`,
    `**Niche badal sakta:** pehla niche aakhri nahi; client se seekho.`,
    `**Seekhne ka khatra:** client ke paise par naya framework seekhna mehnga; jo aata hai wahi bechna shuru.`,
    `**Nahi chalaya:** koi maang-data, koi bikri. **Verify karo.**`,
    `**Galtiyan:** (1) **"Sab kuch karta hoon".** (2) **Maang dekhe bina niche.** (3) **Wo bechna jo aata nahi.** (4) **Scraping me ToS ignore.** (5) **Mere paanch niche ko "sabse kamaau" maan lena.**`
  ],
  code:{demo:false, src:`# My opinion: one-sentence positioning (fill with YOUR niche)
# "I build <landing pages> for <local clinics> in <5 working days>."
# Chosen from: what I can do now x where people pay (research it yourself) x what I enjoy
# No demand data collected by me.`, note:NOTE},
  mistakes:[
    `**"Sab kuch karta hoon".** Log yaad nahi rakhte.`,
    `**Jo aata nahi wo bechna.** Client ke paise par seekhna mehnga.`],
  quiz:[
    {q:`Niche ka faayda?`, a:`**Client ko samjhana aasaan, log yaad rakhte.**`},
    {q:`Maine kisi niche ki maang napi?`, a:`**Nahi; ye meri rai hai.**`}],
  recap:`Electrician analogy, landing page, React, Shopify/WordPress, automation, bug fixing, chunne ka tareeka, ek wakya, badalna, seekhne ka khatra, nahi chalaya, galtiyan.`,
  can:[`Apna ek wakya wala niche likh sakte ho.`, `Paanch niche ke fark bata sakte ho.`]},

{ i:2, icon:'globe', title:'Platforms — Upwork, Fiverr, Freelancer, Toptal, Contra, LinkedIn, local networks',
  hook:`Platform wo bazaar hai jahan client aur freelancer milte hain. **Maine kisi platform par account nahi banaya, koi proposal nahi bheja.** Sirf ek fee padhi: **Upwork ki 2023 ki ghoshna: freelancer fee 10% (3 May 2023 se) aur client par ek-baar ka contract fee up to $4.95 (26 April 2023).** Ye community page ki purani ghoshna hai; aaj ki fee Upwork par "verify karo". Baaki platforms ki fee/niyam maine nahi padhe.`,
  points:[
    `**Analogy:** mandi: bheed milti hai par dukaan ka kiraya/commission bhi.`,
    `**Upwork (padha):** 2023 ghoshna: freelancer 10% fee, client contract fee up to $4.95. **Aaj ki fee verify karo.**`,
    `**Rs 10,00,000 gross par 10% fee** = Rs 9,00,000 bachta (meri arithmetic, sirf platform fee, tax nahi).`,
    `**Fiverr, Freelancer, Toptal, Contra:** maine inki fee, niyam, selection nahi padhe.`,
    `**Toptal:** screening wala (aam jaankari; nahi padha), verify karo.`,
    `**LinkedIn:** profile aur posts se client mil sakte (agle chapter me LinkedIn).`,
    `**Local networks:** dost, dukaan, college, WhatsApp groups (agle pages).`,
    `**Seekh (meri rai):** ek ya do jagah se shuru; sab jagah profile adhoori se behtar ek jagah poori.`,
    `**Platform ke bahar paise lena:** platform ke niyam (ToS) padho; tod kar khate band ho sakte, verify karo.`,
    `**Shuruaat me kam rate ka jaal:** sabse sasta bankar jeetna mushkil nikalta (meri rai).`,
    `**Nahi chalaya:** koi account, proposal, bikri. **Verify karo.**`,
    `**Galtiyan:** (1) **Fee jodna bhool jana.** (2) **Purani fee ko aaj ki maan lena.** (3) **Sab platform par adhoori profile.** (4) **ToS ignore.** (5) **Mere ek fee-data ko poore platforms ka data maan lena.**`
  ],
  code:{demo:false, src:`# Only fact I read: Upwork 2023 announcement - freelancer fee 10% (from 3 May 2023); client contract fee up to $4.95 (26 Apr 2023)
# Community page, may be outdated -> verify current fees on Upwork
gross = 1_000_000
print(gross * 0.9)   # 900000.0 after a 10% fee (before tax)
# I did not read Fiverr / Freelancer / Toptal / Contra terms.`, note:NOTE},
  mistakes:[
    `**Fee jodna bhool jana.** 10% par Rs 10 lakh me Rs 1 lakh.`,
    `**Purani fee ko aaj ki maan lena.** Ghoshna 2023 ki hai.`],
  quiz:[
    {q:`Upwork ki padhi hui 2023 freelancer fee?`, a:`**10% (3 May 2023 se); aaj ki verify karo.**`},
    {q:`Maine kitne platforms par account banaya?`, a:`**Koi nahi.**`}],
  recap:`Mandi analogy, Upwork padha, 10 lakh par 10%, baaki platforms, Toptal, LinkedIn, local, seekh, bahar paise, sasta jaal, nahi chalaya, galtiyan.`,
  can:[`Platform fee ka asar nikaal sakte ho.`, `Platform ke niyam padhne ki aadat daal sakte ho.`]},

{ i:3, icon:'layers', title:'Building a freelance profile and portfolio with case studies',
  hook:`Client aapko jaanta nahi; profile aur case studies bharosa banate hain. **Maine ek asli sample page banakar test kiya (Build page me): 3 case-study sections, 1 h1, 360px par overflow nahi.** Par ye placeholder hai, asli kaam ka saboot nahi. Pichhle Portfolio chapter ki seekh yahan kaam aati.`,
  points:[
    `**Analogy:** dukaan ki board aur purane graahak ki tareef.`,
    `**Profile:** ek photo, ek wakya (niche), kaam ka saaf byora, rate/samay (meri rai).`,
    `**Case study ka dhaancha (meri rai):** problem, tumne kya kiya, natija (sach, napa hua), seekh.`,
    `**Sach:** koi natija na ho to na likho; "load time 3 s se 1.2 s" tabhi jab tumne napa (Portfolio chapter ke Lighthouse jaisa).`,
    `**Asli kaam na ho to:** apna project ya college project, saaf likha ki ye khud ka hai.`,
    `**Client ki ijaazat:** naam/screenshot dikhane se pehle poochho; NDA ho to mat dikhao.`,
    `**Mera sample (asli test):** 3 case sections, 1 h1, form, mobile par overflow nahi (placeholder text).`,
    `**Reviews:** jhoothe nahi; asli client se maango.`,
    `**Contact aasaan:** email ya form, jawab dene ka samay.`,
    `**Rate:** profile par ya nahi, platform par depend (meri rai).`,
    `**Nahi chalaya:** asli client ya review. **Verify karo.**`,
    `**Galtiyan:** (1) **Jhooti sankhya.** (2) **Bina ijaazat client dikhana.** (3) **Sirf screenshots, problem/natija nahi.** (4) **Jhoothe reviews.** (5) **Mere sample ko asli kaam maan lena.**`
  ],
  code:{demo:false, src:`<!-- My real test page (placeholder content) -->
<section id="cases"><h2>Case studies</h2>
 <article><h3>Case 1 (sample)</h3><p>Problem, what I did, result.</p></article>
 <article>...</article><article>...</article></section>
<!-- Playwright 360px: 1 h1, 3 articles, no horizontal overflow. Placeholders - not real client work. -->`, note:NOTE},
  mistakes:[
    `**Jhooti sankhya.** Sirf napa hua natija.`,
    `**Bina ijaazat client dikhana.** NDA ho to mat dikhao.`],
  quiz:[
    {q:`Case study ke bhaag?`, a:`**Problem, tumhara kaam, napa hua natija, seekh.**`},
    {q:`Mera sample asli kaam hai?`, a:`**Nahi; placeholder hai.**`}],
  recap:`Board analogy, profile, case dhaancha, sach, asli kaam na ho, ijaazat, mera sample, reviews, contact, rate, nahi chalaya, galtiyan.`,
  can:[`Ek case study likh sakte ho.`, `Client ki ijaazat ka dhyan rakh sakte ho.`]},

{ i:4, icon:'users', title:'Finding the first client — friends, local businesses, college societies, startups',
  hook:`Pehla client aksar jaan-pehchaan se milta hai. **Maine koi client nahi dhundha aur kisi ko message nahi bheja;** kitne percent log jawab dete, maine nahi napa. Raaste: dost-parivaar, local dukaan/clinic, college societies, chhote startups. **Seedha kaam ka sawaal poochho**, "koi kaam do" nahi.`,
  points:[
    `**Analogy:** pehla graahak aksar padosi hota.`,
    `**Dost/parivaar:** unke business ya jaan-pehchaan wale; chhota kaam, saaf shartein.`,
    `**Local businesses:** clinic, dukaan, coaching; unki website/Google profile dekho aur ek asli kamzori batao.`,
    `**College societies/fests:** website, registration form; kam budget par asli kaam.`,
    `**Startups:** founders ko jaldi aur sasta chahiye; paise ka jokhim (late payment) dhyan me.`,
    `**Seedha message (meri rai):** tumhara naam, tumne unki kya cheez dekhi, ek madad, ek sawaal.`,
    `**Jawab dar:** maine nahi napi; apna tracker rakho (Practice page).`,
    `**Muft kaam:** sochkar; shuruaat me ek chhota muft/sasta kaam testimonial ke badle (meri rai), par seema likho.`,
    `**Referral maango:** kaam ke baad pooch lo.`,
    `**Spam nahi:** ek hi message sabko copy-paste mat karo.`,
    `**Nahi chalaya:** koi outreach. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf online bhid me dhundhna.** (2) **Copy-paste spam.** (3) **Bina seema ke muft kaam.** (4) **Jawab trackna nahi.** (5) **Mere raaston ko "pakka kaam karne wala" maan lena.**`
  ],
  code:{demo:false, src:`# Outreach message shape (my opinion; no message sent by me)
Hi <name>, I saw your <clinic> page has no <mobile-friendly booking>.
I build <landing pages>; I can fix this in <5 days>. Can I send a 3-point plan?
# Reply rate: not measured by me.`, note:NOTE},
  mistakes:[
    `**Copy-paste spam.** Ek hi message sabko mat bhejo.`,
    `**Bina seema ke muft kaam.** Kya, kitna, kab: likho.`],
  quiz:[
    {q:`Pehla client aksar kahan se?`, a:`**Jaan-pehchaan se (meri rai).**`},
    {q:`Maine kitne log ko message bheje?`, a:`**Koi nahi.**`}],
  recap:`Padosi analogy, dost, local, college, startups, seedha message, jawab dar, muft kaam, referral, spam nahi, nahi chalaya, galtiyan.`,
  can:[`Ek tailored message likh sakte ho.`, `Pehle client ke raaste soch sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
