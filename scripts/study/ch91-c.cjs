// Stage 6.4 · Chapter c6-4-3 Freelancing & Getting Your First Client · topics 10-14
const NOTE = 'Asli maine: ek landing page (services, 3 case-study sections, contact form) banakar Playwright se 360px par test kiya: khaali submit "Fix: name, email, message", galat email/chhota message "Fix: email, message", sahi data "Ready to send (no backend)", horizontal overflow nahi, 1 h1; plus scope-creep toy sim (meri maani distributions) aur late-interest arithmetic (maani 1.5%/mahina). Case studies placeholder hain, asli kaam nahi; form ka koi backend nahi. Maine koi asli proposal/cold message nahi bheja aur koi client nahi mila. Interview jawab "mera tareeka, naapi hui cheez nahi". Legal/tax ke liye "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'check', title:'Delivery — hand-off checklist, documentation, support period',
  hook:`Kaam pura hona aur client ko saunpna do alag cheezein hain. **Maine koi asli delivery nahi ki;** ye checklist meri rai hai. Hand-off me: code/files, access, documentation, ek chhota support period, aur antim payment. Maine apne test page me ek cheez asli jaanchi: mobile (360px) par horizontal overflow nahi, aur form ki validation 3 haalaton me kaam ki (neeche).`,
  points:[
    `**Analogy:** ghar ki chaabi saunpna: saath me bijli-paani ke switch kahan hain bhi batao.`,
    `**Hand-off checklist (meri rai):** final files/repo, hosting/domain access client ke naam, passwords alag surakshit tareeke se.`,
    `**Documentation:** README/ek page: kaise chalayein, kaise badlein, kahan kya hai.`,
    `**Final test:** mobile par dekho. Mera test page: 360px par overflow nahi, 1 h1, 3 case sections.`,
    `**Form test (mera asli):** khaali submit "Fix: name, email, message"; galat email + chhota message "Fix: email, message"; sahi data "Ready to send (no backend)".`,
    `**Meri seema:** form ka koi backend nahi, isliye asli message kahin nahi gaya.`,
    `**Support period:** kuch din ka bug-fix muft (meri rai); naye feature alag.`,
    `**Access:** client ka account/domain client ke naam par; tumhare naam par nahi.`,
    `**Antim payment:** hand-off aur final approval ke baad (contract me likha ho).`,
    `**Testimonial maango:** hand-off ke samay, sachche shabd.`,
    `**Nahi chalaya:** koi asli client delivery. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina documentation chhod dena.** (2) **Domain apne naam par.** (3) **Support period tay nahi.** (4) **Mobile par na dekhna.** (5) **Mere test page ko asli delivery maan lena.**`
  ],
  code:{demo:false, src:`# Hand-off checklist (my opinion)
[ ] final files / repo   [ ] client owns domain + hosting   [ ] README (how to run / edit)
[ ] mobile check (my test: 360px, no overflow)   [ ] support window: 14 days bug fixes (example)
[ ] final invoice after approval   [ ] ask for a testimonial
# My real form test (Playwright): empty -> "Fix: name, email, message"; ok -> "Ready to send (no backend)"`, note:NOTE},
  mistakes:[
    `**Domain/hosting apne naam par rakhna.** Client ke naam par do.`,
    `**Support period tay na karna.** Anant muft kaam ban jata.`],
  quiz:[
    {q:`Hand-off me kya?`, a:`**Files, access, documentation, support period, antim invoice.**`},
    {q:`Mere form me backend tha?`, a:`**Nahi; sirf validation test.**`}],
  recap:`Chaabi analogy, checklist, documentation, final test, form test, meri seema, support period, access, antim payment, testimonial, nahi chalaya, galtiyan.`,
  can:[`Hand-off checklist bana sakte ho.`, `Support period ki seema tay kar sakte ho.`]},

{ i:11, icon:'rotate', title:'Scaling — repeat clients, referrals, productised services',
  hook:`Naye client dhundhna mehnga; repeat aur referral sasta. **Maine koi client nahi paaya, isliye repeat ya referral dar nahi napi.** Productised service matlab tay package, tay kimat ("5-page website, Rs X, 7 din"): proposals kam likhne padte. Ye meri rai hai; koi kamai-data mere paas nahi.`,
  points:[
    `**Analogy:** thali: tay menu, tay daam, har baar naya menu nahi sochna.`,
    `**Repeat clients:** kaam ke baad maintenance/chhote kaam ka vikalp.`,
    `**Referral:** khush client se seedha poochho: "koi aur jise ye chahiye?"`,
    `**Productised service:** ek tay package: kya milega, kimat, samay; kam scoping.`,
    `**Retainer:** mahine ka tay (pichhle pricing page me).`,
    `**Template/tools:** apne proposals, contract, invoice ke templates; samay bachta.`,
    `**Kitna bacha?** maine nahi napa; apne tracker se napo.`,
    `**Seema:** bahut cheezein bechne se dhyan bikhra; ek package pakka karo (meri rai).`,
    `**Naukri ya company:** scaling ke liye agla kadam (team) tab, jab maang saabit ho.`,
    `**Jokhim:** ek bade client par nirbhar hona; kai chhote behtar (meri rai).`,
    `**Nahi chalaya:** koi repeat/referral. **Verify karo.**`,
    `**Galtiyan:** (1) **Har baar naya quote.** (2) **Referral na maangna.** (3) **Ek hi client par poora bhar.** (4) **Bahut packages.** (5) **Mere sujhaav ko sabit maan lena.**`
  ],
  code:{demo:false, src:`# Productised service shape (my opinion; no sales data)
Package: "Starter site" - 5 pages, contact form, 1 revision round, 7 working days, Rs <X> fixed
Not included: hosting, copywriting, SEO
# Repeat / referral rates: not measured by me`, note:NOTE},
  mistakes:[
    `**Har baar naya quote.** Tay package se samay bachta.`,
    `**Referral na maangna.** Khush client se poochho.`],
  quiz:[
    {q:`Productised service kya?`, a:`**Tay package: tay kaam, kimat, samay.**`},
    {q:`Mera repeat-client data?`, a:`**Koi nahi; client hi nahi paaya.**`}],
  recap:`Thali analogy, repeat, referral, productised, retainer, templates, kitna bacha, seema, aage kadam, jokhim, nahi chalaya, galtiyan.`,
  can:[`Ek tay package likh sakte ho.`, `Referral maangne ka tareeka jaante ho.`]},

{ i:12, icon:'layers', title:'Build: a freelance landing page with services, 3 case studies and a contact form',
  hook:`Ye build maine kiya aur asli test bhi: **ek HTML page (services, 3 case-study sections, validation wala form), Playwright Chromium 360px par: khaali submit se "Fix: name, email, message", galat email aur chhota message se "Fix: email, message", sahi data se "Ready to send (no backend)", horizontal overflow nahi, h1 ek, case articles 3.** Case studies placeholder hain; form ka backend nahi (asli message kahin nahi jata). Judge nahi; apna asli kaam aur backend (jaise form service) aapko jodna hai.`,
  points:[
    `**Analogy:** dukaan ki board aur counter: board se log aate, counter se baat shuru.`,
    `**Mera page:** h1 (niche), services list (3), cases section (3 article), contact form.`,
    `**Form (asli):** name, email (type=email), message (minlength 10), novalidate aur apna JS check.`,
    `**Test 1:** khaali submit: "Fix: name, email, message". **Test 2:** name "A", email "bad", message "hello": "Fix: email, message". **Test 3:** sahi: "Ready to send (no backend)".`,
    `**Mobile:** 360px viewport par overflow nahi.`,
    `**Mera koi bug nahi mila,** par maine sirf ye 3 haalaten test ki; kai browsers, screen readers, spam-bot nahi.`,
    `**Backend:** form kuch bhejta nahi; asli use ke liye mail service ya form endpoint jodo.`,
    `**Case studies:** placeholder; asli kaam ya apna project daalo (Portfolio page ki tarah sach).`,
    `**Accessibility:** label, role=status wala message; poora audit nahi chalaya.`,
    `**Deploy:** pichhle Capstone/Portfolio chapters ki tarah static hosting (maine yahan deploy nahi kiya).`,
    `**Nahi chalaya:** Lighthouse, kai browsers, deploy, asli form submit. **Verify karo.**`,
    `**Galtiyan:** (1) **Form ka backend bhool jana.** (2) **Placeholder case study ko asli batana.** (3) **Sirf desktop par dekhna.** (4) **Spam rokne ka tareeka na rakhna.** (5) **Mere page ko poora production maan lena.**`
  ],
  code:{demo:false, src:`<!-- simplified from my tested file (the tested one used getElementById) -->
<form id="f" novalidate>
  <label>Name <input id="n" required></label>
  <label>Email <input id="e" type="email" required></label>
  <label>Message <textarea id="m" required minlength="10"></textarea></label>
  <button>Send</button><p id="out" role="status"></p>
</form>
<script>
 f.addEventListener('submit', e => { e.preventDefault(); const err = [];
  if (!n.value.trim()) err.push('name');
  if (!e_.validity.valid || !e_.value) err.push('email');   // e_ = the email input
  if (m.value.trim().length < 10) err.push('message');
  out.textContent = err.length ? 'Fix: ' + err.join(', ') : 'Ready to send (no backend)'; });
</script>
<!-- Real run (Playwright, 360px): the three outputs above; no horizontal overflow. -->`, note:NOTE},
  mistakes:[
    `**Form ka backend bhool jana.** Mere page me message kahin nahi jata.`,
    `**Placeholder case study ko asli batana.** Sach hi likho.`],
  quiz:[
    {q:`Mere form test ke teen nateeje?`, a:`**"Fix: name, email, message"; "Fix: email, message"; "Ready to send (no backend)".**`},
    {q:`Case studies asli the?`, a:`**Nahi; placeholder.**`}],
  recap:`Board analogy, mera page, form, test 1-3, mobile, koi bug nahi mila, backend, case studies, accessibility, deploy, nahi chalaya, galtiyan.`,
  can:[`Validation wala contact form bana sakte ho.`, `Mobile par overflow jaanch sakte ho.`]},

{ i:13, icon:'target', title:'Practice: send 10 tailored proposals or cold messages this week and track responses',
  hook:`Ye practice aapko karni hai: 10 tailored message is hafte, aur har ek ka hisaab. **Maine koi message nahi bheja, isliye meri koi jawab-dar nahi;** ye sirf yojana hai. Kisi asli insaan ko bhejne se pehle unka kaam dekho aur ek asli, sachchi baat likho; copy-paste spam nahi.`,
  points:[
    `**Analogy:** gym ka chart: roz ke set likho, tabhi pata chalta kya badla.`,
    `**Lakshya:** 10 tailored (har ek me us business ki ek asli cheez).`,
    `**Tracker (sheet):** naam, channel, tarikh bheja, jawab (haan/nahi/koi nahi), agla kadam, tarikh.`,
    `**Maine kya nahi kiya:** koi message ya jawab-dar. **Meri koi dar nahi.**`,
    `**Follow-up:** ek, 3-5 din baad; zyada nahi.`,
    `**Seekh:** kaun sa message jawab laya, kaun sa nahi; ek cheez badlo, phir dekho (ek-ek change).`,
    `**10 ka nateeja kam hoga:** isse ghabrao mat; kitni dar normal hai, maine nahi napa.`,
    `**Seema:** ek hafte ka 10 ka sample chhota; pakka nateeja nahi.`,
    `**Spam nahi:** asli, sachchi, kam sankhya.`,
    `**Record:** jawab me "nahi" ko bhi likho.`,
    `**Nahi chalaya:** koi outreach. **Verify karo.**`,
    `**Galtiyan:** (1) **Ek hi message 10 ko.** (2) **Tracker na rakhna.** (3) **Ek baar me kai badlaav.** (4) **10 ke nateeje se pakka niyam banana.** (5) **Mere "koi dar nahi" ko kisi dar ka sanket maan lena.**`
  ],
  code:{demo:false, src:`# Tracker columns (my opinion; I sent nothing)
name | channel | sent_on | reply (yes/no/none) | next_step | next_date
# Rule of thumb (mine): one follow-up after 3-5 days; change one thing at a time
# Response rate: not measured by me`, note:NOTE},
  mistakes:[
    `**Ek hi message 10 ko.** Tailored matlab har ek me asli baat.`,
    `**10 ke nateeje se pakka niyam.** Sample chhota hai.`],
  quiz:[
    {q:`Tracker me kya?`, a:`**Naam, channel, tarikh, jawab, agla kadam.**`},
    {q:`Meri jawab-dar?`, a:`**Koi nahi; maine kuch nahi bheja.**`}],
  recap:`Gym chart analogy, lakshya, tracker, maine kya nahi kiya, follow-up, seekh, kam nateeja, seema, spam nahi, record, nahi chalaya, galtiyan.`,
  can:[`10 message ka tracker bana sakte ho.`, `Ek-ek badlaav se seekh sakte ho.`]},

{ i:14, icon:'help', title:'Interview: How do you handle scope creep and a late-paying client?',
  hook:`Ye sawal freelancing ya client-facing role me aata hai. **Mera tareeka, naapi hui cheez nahi; maine koi asli client nahi sambhala.** Mere asli numbers sirf toy model ke: fixed Rs 40,000 bid me effective hourly median ~Rs 857 (66% runs Rs 1000/h se kam), aur change-order shart ke saath median ~Rs 997 (maane hue distributions). Jawab me apni sachchi kahani lagao.`,
  points:[
    `**Analogy:** restaurant: menu se bahar ka order alag bill.`,
    `**Scope creep (mera tareeka):** pehle likhit scope; nayi maang aaye to maano, asar batao (samay/paisa), change order me likhit approval, phir karo.`,
    `**Kyu:** bina bataye karna dheere-dheere muft kaam banata; mera toy sim me ~66% runs me 1000/h se kam (maane hue distributions).`,
    `**Mera sim:** change-order ke saath median ~997 vs bina ke ~857. Asli freelancers ka data nahi.`,
    `**Late payment (mera tareeka):** milestone/advance, invoice par due date, reminder, phone call, fir kaam rokna, aakhir me likhit notice.`,
    `**Rokna:** contract me likha ho ki payment tak aage ka kaam ya IP nahi; legal kadam ke liye vakeel se verify karo.`,
    `**Rishta:** shaanti se, saaf tarikhon ke saath; gussa nahi.`,
    `**Rokthaam pehle:** advance aur milestones se jokhim kam (Rs 60,000 par 60,000 vs 30,000 bina-paid kaam: mera arithmetic).`,
    `**STAR:** apni asli kahani: situation, kya kiya, natija, seekh. Na ho to saaf bolo aur tareeka batao.`,
    `**Sach:** jhooti kahani nahi; interviewer sawal kar sakta.`,
    `**Nahi chalaya:** koi asli client ya interview. **Verify karo.**`,
    `**Galtiyan:** (1) **"Main sab karta hoon, muft".** (2) **Late payment par seedha jhagda.** (3) **Bina likhit sab.** (4) **Jhooti kahani.** (5) **Mere sim ko asli sabit maan lena.**`
  ],
  code:{demo:false, src:`# Answer shape (my method, not measured on real clients) - fill with YOUR real story
# Scope creep: written scope -> acknowledge request -> state impact (time/cost) -> change order approved in writing -> then do it
# Late payment: due date on invoice -> friendly reminder -> call -> pause work (if contract allows) -> written notice
# My toy sim (assumed distributions): fixed 40000/40h bid -> effective median ~857/h; with change-order clause ~997/h`, note:NOTE},
  mistakes:[
    `**"Sab muft karta hoon".** Scope creep ka seedha hal nahi, nuksaan hai.`,
    `**Late payment par seedha jhagda.** Pehle reminder aur likhit.`],
  quiz:[
    {q:`Scope creep sambhalne ka tareeka?`, a:`**Likhit scope, asar batao, change order me approval, phir kaam.**`},
    {q:`Ye jawab naapa hua hai?`, a:`**Nahi; mera tareeka, naapi hui cheez nahi.**`}],
  recap:`Restaurant analogy, scope creep, kyu, mera sim, late payment, rokna, rishta, pehle se jokhim kam, STAR, sach, nahi chalaya, galtiyan.`,
  can:[`Scope creep ka tareeka samjha sakte ho.`, `Late payment ka tareeka bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
