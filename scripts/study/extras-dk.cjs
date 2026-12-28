// Extra depth for Stage 6.4 · Freelancing & Getting Your First Client · 15 topics
const T=[...require('./ch91-a.cjs'),...require('./ch91-b.cjs'),...require('./ch91-c.cjs')].map(t=>t.slug);
const P=require('./ch90-c.cjs').slice(-1)[0].slug;
const R=(a,b,rows)=>({title:a,head:b,rows});
const H=['Cheez','Natija'];
const X=[
 [[['Utilization','Billable ghante.'],['Risk','Kamai upar-neeche.']],R('Mera arithmetic (maana hua rate)',H,[['Rs 1000/h, 30%','~51,960/mahina'],['Rs 1000/h, 50%','~86,600'],['Rs 1000/h, 70%','~1,21,240'],['Bazaar data','Nahi']])],
 [[['Niche','Ek wakya.'],['Maang','Khud dekho.']],R('Maine kya napa',H,[['Maang-data','Nahi napa'],['Niche ki kamai','Nahi napi'],['Paanch niche','Meri rai']])],
 [[['Fee','Jodna mat bhoolo.'],['ToS','Padho.']],R('Padha (2023 ghoshna)',H,[['Upwork freelancer fee','10% (3 May 2023), verify karo'],['Client contract fee','up to $4.95'],['Fiverr/Toptal/etc','Nahi padhe'],['Rs 10 lakh par','Rs 9 lakh bachta']])],
 [[['Case study','Problem-kaam-natija.'],['Sach','Napa hua.']],R('Mera sample (asli test)',H,[['Case sections','3 (placeholder)'],['h1','1'],['360px overflow','Nahi']])],
 [[['Seedha message','Asli baat.'],['Spam','Nahi.']],R('Maine kya kiya',H,[['Message bheje','0'],['Jawab-dar','Nahi napi']])],
 [[['5 bhaag','Samjha-plan-kimat-samay-kadam.'],['Chhota','Lamba nahi.']],R('Maine kya napa',H,[['Proposals bheje','0'],['Jeet-dar','Nahi napi']])],
 [[['Hourly/fixed','Jokhim kis par.'],['Buffer','Fixed me zaroori.']],R('Toy sim (maane distributions)',H,[['Fixed 40k, p10/p50/p90','~530 / ~857 / ~1385 per h'],['Share below 1000/h','~66%'],['Change-order ke saath median','~997 per h']])],
 [[['Scope','Likhit.'],['Milestones','Jokhim kam.']],R('Milestone arithmetic',H,[['Rs 60,000, no advance','Max 60,000 bina-paid'],['50/50','~30,000 bina-paid'],['Legal salah','Nahi']])],
 [[['GST','20 lakh limit.'],['44ADA','50% presumptive.']],R('Padha (third-party)',H,[['GST threshold','20 lakh (special: 10), verify'],['Export of services','Limit neeche registration nahi; LUT ke liye zaroori'],['44ADA','50%; limit 50 lakh (75 lakh shart do tarah likhi)'],['10 lakh par 44ADA','5 lakh presumptive income']])],
 [[['Update','Hafte me.'],['Nahi kehna','Vikalp ke saath.']],R('Late-interest arithmetic (maani 1.5%/mahina)',H,[['Rs 50,000, 30 din','Rs 750'],['60 din','Rs 1,500'],['90 din','Rs 2,250'],['Kanooni dar','Nahi']])],
 [[['Hand-off','Access, docs.'],['Support','Seema tay.']],R('Mera form test (asli, Playwright)',H,[['Khaali submit','Fix: name, email, message'],['Galat email, chhota msg','Fix: email, message'],['Sahi data','Ready to send (no backend)']])],
 [[['Package','Tay kaam, daam.'],['Referral','Maango.']],R('Maine kya napa',H,[['Repeat/referral dar','Nahi napi'],['Client','0']])],
 [[['Form','Validation.'],['Mobile','360px.']],R('Build (asli)',H,[['Services/cases/form','Bana'],['Overflow 360px','Nahi'],['Backend, Lighthouse, deploy','Nahi chalaya']])],
 [[['Tracker','Har message ka hisaab.'],['Ek badlaav','Ek baar.']],R('Practice',H,[['Message bheje (mere)','0'],['Dar','Nahi napi']])],
 [[['Scope creep','Likhit change order.'],['Late payment','Reminder, phir rokna.']],R('Mera sim, mera tareeka',H,[['Fixed median','~857/h'],['Change-order median','~997/h'],['Asli client','Nahi']])],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Open Source Contribution Guide.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch92-a.cjs')[0].slug,'Agla chapter: LinkedIn & Personal Branding.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
