// Stage 6.4 · Chapter c6-4-3 Freelancing & Getting Your First Client · topics 5-9
const NOTE = 'Asli maine: pricing/scope-creep ka toy simulation (10,000 run; overrun lognormal aur extra-revision gaussian MERE maane hue hain, asli freelancers ka data nahi), late-interest arithmetic (1.5%/mahina meri maani dar, kanooni dar nahi), milestone exposure math. GST (20 lakh limit, LUT), 44ADA (50% presumptive, 50/75 lakh limit) incorpx.io aur cleartax.in jaise third-party pages se padhe, sarkari portal ya CA se nahi; ek page ne 75 lakh ki shart do tarah likhi. Maine koi contract, invoice ya tax file nahi kiya; ye legal/tax salah nahi, CA/vakeel se "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'clipboard', title:'Writing proposals that win — understand, plan, price, timeline',
  hook:`Proposal ka kaam client ko dikhana hai ki aapne uska masla samjha. **Maine koi asli proposal nahi bheja aur jeet-dar nahi napi.** Dhaancha meri rai: samjha (unka masla), plan (kya karoge), kimat, samay, agla kadam. Chhota rakho, template copy-paste nahi.`,
  points:[
    `**Analogy:** mistri ka andaza: pehle dekhta, phir bataata kya, kitna, kab.`,
    `**1. Samjha:** client ke shabdon me masla, 2-3 line (isse pata chalta tumne padha).`,
    `**2. Plan:** 3-5 kadam, kya milega (deliverables).`,
    `**3. Kimat:** saaf sankhya aur kya shamil/nahi.`,
    `**4. Samay:** hafte/tarikh, aur tumhe kya chahiye (content, access).`,
    `**5. Agla kadam:** ek chhota call ya ek sawaal.`,
    `**Ek sawaal:** ek tez sawaal jo dikhaye tumne sochaa (jaise "booking SMS par bhi chahiye?").`,
    `**Chhota:** kuch lines; lamba CV nahi (meri rai).`,
    `**Jeet-dar maine nahi napi;** apni dar Practice page ke tracker se nikaalo.`,
    `**Dhyan se padho:** client ne koi shart rakhi (jaise "start your reply with X") to maano.`,
    `**Nahi chalaya:** koi proposal bheja. **Verify karo.**`,
    `**Galtiyan:** (1) **Copy-paste template.** (2) **Apni baat zyada, unka masla kam.** (3) **Kimat chhupana.** (4) **Samay bina buffer.** (5) **Is dhaancha ko jeet ki guarantee maan lena.**`
  ],
  code:{demo:false, src:`# Proposal shape (my opinion; none sent by me)
1. What I understood: <client's problem in their words>
2. Plan: <3-5 steps / deliverables>
3. Price: <fixed amount, what is included / excluded>
4. Timeline: <dates; what I need from you>
5. Next step: <15-min call> + one sharp question`, note:NOTE},
  mistakes:[
    `**Copy-paste template.** Client ko turant pata chalta.`,
    `**Kimat chhupana.** Saaf sankhya aur kya shamil hai.`],
  quiz:[
    {q:`Proposal ke paanch bhaag?`, a:`**Samjha, plan, kimat, samay, agla kadam.**`},
    {q:`Meri jeet-dar kya thi?`, a:`**Maine koi proposal nahi bheja; dar nahi napi.**`}],
  recap:`Mistri analogy, samjha, plan, kimat, samay, agla kadam, ek sawaal, chhota, jeet-dar, shart padho, nahi chalaya, galtiyan.`,
  can:[`Paanch bhaag ka proposal likh sakte ho.`, `Template aur tailored me fark bata sakte ho.`]},

{ i:6, icon:'calc', title:'Pricing — hourly vs fixed vs retainer, value-based pricing',
  hook:`Teen tareeke: ghante ke hisaab se, fixed, aur mahine ka retainer. **Mera toy simulation (10,000 run, MERE maane hue overrun aur extra-revision distributions, asli data nahi): Rs 1000/h ke barabar fixed bid (40 ghante, Rs 40,000) me effective hourly median ~Rs 857, 10th-90th percentile ~Rs 530 se ~Rs 1385, aur ~66% runs me 1000 se kam.** Yaani andaza chook jaye to fixed me aksar nuksaan. Ye sirf mera model hai; asli freelancers par saabit nahi.`,
  points:[
    `**Analogy:** auto: meter (ghanta) ya fixed fare (tay kimat).`,
    `**Hourly:** jitna samay utna paisa; jokhim client par; par ghante ginne padte.`,
    `**Fixed:** kaam ka tay daam; jokhim tum par agar kaam badh jaye.`,
    `**Retainer:** mahine ka tay paisa, kuch ghante/kaam ke badle; lagataar kaam wale client ke liye.`,
    `**Value-based:** kaam se client ko kitna faayda hoga uske hisaab se; client ko faayda napna padta (maine nahi napa).`,
    `**Mera toy sim:** Rs 40,000 fixed (40 ghante x Rs 1000): effective hourly p10/p50/p90 = ~530 / ~857 / ~1385; ~66% runs me 1000 se kam.`,
    `**Sim ki seema:** overrun lognormal(0, 0.35) aur extra revision ~N(0.15, 0.2) maine maane; asli nahi.`,
    `**Change-order shart ke saath (mera sim):** extra kaam Rs 1000/h par bill ho to median ~Rs 997 (p10 ~670, p90 ~1452): median sudhra, par fark mere maane hue models se.`,
    `**Seekh (meri rai):** fixed bid me buffer aur "kya shamil nahi" likho.`,
    `**Shuruaat me:** chhote fixed, ya ghante + cap (meri rai).`,
    `**Nahi chalaya:** asli bid ya kamai. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina buffer fixed.** (2) **Sasti kimat se jeetna.** (3) **Value-based bina napa.** (4) **Mere sim ko asli freelancers ka data maan lena.** (5) **Retainer me kaam ki seema na likhna.**`
  ],
  code:{demo:false, src:`# My toy model - ASSUMED distributions, not real data
import random; random.seed(1)
def sim(n=10000, bid_hours=40, price=40000):
    eff = []
    for _ in range(n):
        over  = random.lognormvariate(0, 0.35)   # my assumption
        creep = max(0, random.gauss(0.15, 0.2))  # my assumption
        eff.append(price / (bid_hours * over * (1 + creep)))
    eff.sort(); return eff[n//10], eff[n//2], eff[9*n//10]
# result in my run: ~530 / ~857 / ~1385 per hour; 66% of runs below 1000`, note:NOTE},
  mistakes:[
    `**Bina buffer fixed bid.** Mere toy sim me ~66% runs 1000/h se kam.`,
    `**Mere sim ko asli data maan lena.** Distributions mere maane hue.`],
  quiz:[
    {q:`Mere sim me fixed bid ka median effective hourly?`, a:`**~Rs 857 (maane hue distributions par).**`},
    {q:`Teen pricing tareeke?`, a:`**Hourly, fixed, retainer (plus value-based).**`}],
  recap:`Auto analogy, hourly, fixed, retainer, value-based, toy sim, sim ki seema, change-order, seekh, shuruaat, nahi chalaya, galtiyan.`,
  can:[`Teen tareekon ke fayde-nuksaan bata sakte ho.`, `Fixed bid me buffer rakh sakte ho.`]},

{ i:7, icon:'lock', title:'Scoping and contracts — deliverables, revisions, payment milestones, IP',
  hook:`Scope likhna scope creep se bachaata hai. **Maine koi asli contract nahi likha aur koi vakeel nahi dikhaya; ye legal salah nahi hai.** Mera milestone arithmetic: Rs 60,000 ka 6-hafte ka kaam, bina advance ke maximum bina-paid kaam Rs 60,000, 50/50 milestone me ~Rs 30,000 (arithmetic, asli contract nahi). Contract ke tatva: deliverables, revisions ki ginti, payment milestones, IP kiska, aur kya shamil nahi.`,
  points:[
    `**Analogy:** shaadi ka menu tay karna: kya milega, kitni baar badlaav.`,
    `**Deliverables:** saaf list (5 pages, 1 form, hosting nahi).`,
    `**Revisions:** kitne round shamil (jaise 2); uske baad naya paisa.`,
    `**Payment milestones (meri rai):** advance, beech, antim; maximum bina-paid kaam kam.`,
    `**Mera arithmetic:** Rs 60,000: bina advance max Rs 60,000 bina-paid; 50/50 me ~Rs 30,000.`,
    `**IP:** kaam ka adhikar kab milega (aksar poora payment ke baad) aur apna portfolio dikhane ka haq.`,
    `**Kya shamil nahi:** hosting, content, doosre tools; likho.`,
    `**Change request:** likhit; naya samay/paisa.`,
    `**Likhit me:** email ya contract; sirf WhatsApp se jhagde me mushkil (meri rai).`,
    `**Vakeel:** badi ya jokhim wali deal ke liye; mera jawab legal nahi. Verify karo.`,
    `**Nahi chalaya:** koi asli contract. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina likhe shuru.** (2) **Revision "unlimited".** (3) **IP ka zikr nahi.** (4) **Poora payment antim me.** (5) **Is page ko legal salah maan lena.**`
  ],
  code:{demo:false, src:`# Scope checklist (my opinion; not legal advice)
Deliverables: <list> | Not included: <hosting, content>
Revisions: 2 rounds; extra = change order (in writing)
Payments: 40% advance / 30% midpoint / 30% on delivery   (my example split)
IP: transfers to client after final payment; I may show it in my portfolio
# Max unpaid work on Rs 60,000: 60,000 with no advance vs 30,000 with 50/50 (my arithmetic)`, note:NOTE},
  mistakes:[
    `**Bina likhe shuru.** Jhagde me saboot nahi.`,
    `**Revision unlimited.** Round ginti me likho.`],
  quiz:[
    {q:`Scope likhne ka faayda?`, a:`**Scope creep se bachaata hai: kya shamil, kya nahi, kitne revisions.**`},
    {q:`Ye legal salah hai?`, a:`**Nahi; vakeel se verify karo.**`}],
  recap:`Menu analogy, deliverables, revisions, milestones, mera arithmetic, IP, kya shamil nahi, change request, likhit, vakeel, nahi chalaya, galtiyan.`,
  can:[`Scope aur revisions likh sakte ho.`, `Milestone se jokhim ghata sakte ho.`]},

{ i:8, icon:'package', title:'Invoicing and payments in India — UPI, bank, PayPal, Wise, GST and tax basics for freelancers',
  hook:`**Maine koi invoice nahi bheja, koi tax file nahi kiya; ye CA ki salah nahi.** Padha (third-party pages, sarkari nahi): **GST registration tab zaroori jab turnover Rs 20 lakh se upar (special category states me Rs 10 lakh); export of services me Rs 20 lakh se neeche registration zaroori nahi, par LUT (Form GST RFD-11, har saal) ke liye registration chahiye. Section 44ADA: professionals ke liye 50% presumptive income, limit Rs 50 lakh (ek page ke hisaab se FY 2025-26 me Rs 75 lakh agar nakad kam, par us page ne shart do tarah likhi).** Sab "verify karo".`,
  points:[
    `**Analogy:** dukaan ka bill: kisne diya, kitna, kab, kis khate me.`,
    `**Invoice me (meri rai):** tumhara naam/pata, client, invoice number, tarikh, kaam ka byora, rakam, bank/UPI, due date.`,
    `**UPI/bank (India):** Rs me aam taur par; seedha. Limits/fees apni bank se verify karo.`,
    `**PayPal/Wise:** videshi client ke liye; fees aur conversion alag; maine inki fee nahi padhi.`,
    `**GST (padha, third-party):** Rs 20 lakh ki limit (special states Rs 10 lakh); sarkari portal par verify karo.`,
    `**Export of services (padha):** limit se neeche registration zaroori nahi; LUT ke liye registration; LUT har saal (1 April se pehle). **Verify karo.**`,
    `**44ADA (padha, cleartax):** 50% presumptive income; limit Rs 50 lakh; 75 lakh ki shart ek page par do tarah likhi.`,
    `**Mera arithmetic:** Rs 10 lakh gross par 44ADA ka 50% = Rs 5 lakh presumptive income (tax slab alag; maine tax nahi nikaala).`,
    `**Naye regime me 44ADA?** us page ne nahi bataya; verify karo.`,
    `**Records:** invoices aur payments ek sheet me.`,
    `**Nahi chalaya:** koi invoice, GST/tax file. **CA se verify karo.**`,
    `**Galtiyan:** (1) **Bina invoice paise lena.** (2) **Limit se pehle GST na dekhna.** (3) **Videshi paise ka record na rakhna.** (4) **Third-party page ko sarkari maan lena.** (5) **Is page ko tax salah maan lena.**`
  ],
  code:{demo:false, src:`# Read from third-party pages (incorpx.io, cleartax.in) - NOT official; verify with a CA / gov portal
# GST: registration when turnover > 20 lakh (10 lakh special-category states)
# Export of services below threshold: registration not required; LUT (RFD-11, yearly) needs registration
# 44ADA: presumed income 50% of gross receipts; limit 50 lakh (one page: 75 lakh for FY 2025-26 with <=5% cash)
gross = 1_000_000
print(gross * 0.5)   # 500000.0 presumptive income (my arithmetic; tax not computed)`, note:NOTE},
  mistakes:[
    `**Bina invoice paise lena.** Record aur bharosa dono.`,
    `**Third-party page ko sarkari maan lena.** CA/portal se verify karo.`],
  quiz:[
    {q:`GST registration ki padhi hui limit?`, a:`**Rs 20 lakh (special states Rs 10 lakh), third-party page; verify karo.**`},
    {q:`44ADA me presumptive income?`, a:`**50% of gross receipts (cleartax); verify karo.**`}],
  recap:`Bill analogy, invoice me, UPI/bank, PayPal/Wise, GST, export, 44ADA, mera arithmetic, naya regime, records, nahi chalaya, galtiyan.`,
  can:[`Invoice me kya aata hai bata sakte ho.`, `GST/44ADA ke sawaal CA se poochh sakte ho.`]},

{ i:9, icon:'quote', title:'Communication and client management — updates, expectation setting, saying no',
  hook:`Aksar jhagda kaam se nahi, baat na karne se hota. **Maine kisi client se baat nahi ki; ye meri rai hai.** Teen aadatein: niyamit chhote update, shuru me expectations tay, aur zaroorat par "nahi" kehna (shaanti se, vikalp ke saath). Mera late-interest arithmetic (meri maani 1.5%/mahina, kanooni dar nahi): Rs 50,000 par 30 din me Rs 750, 60 me Rs 1,500, 90 me Rs 2,250.`,
  points:[
    `**Analogy:** train ka announcement: deri ho to bata do, log shaant rehte.`,
    `**Update:** hafte me ek chhota (kya hua, agla kya, kuch chahiye?).`,
    `**Expectations:** reply ka samay, kaam ke ghante, kis channel par baat.`,
    `**Nahi kehna:** "ye scope me nahi, par ye vikalp/naya quote hai."`,
    `**Bura khabar jaldi:** deri ya galti turant batao, hal ke saath.`,
    `**Likhit saar:** call ke baad email me 3 line.`,
    `**Late payment:** payment due date contract me; reminder ki seedhi bhasha.`,
    `**Mera arithmetic (maani dar 1.5%/mahina):** Rs 50,000: 30 din Rs 750, 60 din Rs 1,500, 90 din Rs 2,250. Kanooni dar nahi.`,
    `**Mushkil client:** seema tay karo; kabhi chhodna bhi vikalp (meri rai).`,
    `**Nahi chalaya:** koi asli client. **Verify karo.**`,
    `**Galtiyan:** (1) **Chup rehkar deri.** (2) **Har maang par haan.** (3) **Phone par tay, likhit nahi.** (4) **Reminder me gussa.** (5) **Meri maani byaaj dar ko kanoon maan lena.**`
  ],
  code:{demo:false, src:`# Weekly update shape (my opinion)
Done: <x>  |  Next: <y>  |  Need from you: <z by date>
# Late-interest arithmetic (ASSUMED 1.5%/month, not a legal rate): on 50,000
for d in (30, 60, 90): print(d, round(50000*0.015*d/30))   # 750 / 1500 / 2250`, note:NOTE},
  mistakes:[
    `**Chup rehkar deri.** Bura khabar jaldi batao.`,
    `**Har maang par haan.** Scope se bahar ho to naya quote.`],
  quiz:[
    {q:`Update ka tareeka?`, a:`**Hafte me chhota: kya hua, agla kya, tumse kya chahiye.**`},
    {q:`1.5%/mahina kanooni dar hai?`, a:`**Nahi; meri maani hui dar.**`}],
  recap:`Train analogy, update, expectations, nahi kehna, bura khabar, likhit saar, late payment, mera arithmetic, mushkil client, nahi chalaya, galtiyan.`,
  can:[`Weekly update likh sakte ho.`, `Shaanti se nahi keh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
