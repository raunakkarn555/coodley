// Extra depth for Stage 6.4 · Open Source Contribution Guide · 13 topics
const T=[...require('./ch90-a.cjs'),...require('./ch90-b.cjs'),...require('./ch90-c.cjs')].map(t=>t.slug);
const P=require('./ch89-c.cjs').slice(-1)[0].slug;
const R=(a,b,rows)=>({title:a,head:b,rows});
const X=[
 [[['Faayda','Seekhna, dikhna.'],['Seema','Guarantee nahi.']],R('Kya maine napa',['Cheez','Status'],[['Referral/hiring par asar','Nahi napa'],['4 asli repos ka activity','Clone karke dekha'],['Asli PR','Maine nahi kiya']])],
 [[['Maintainer','Faisla leta hai.'],['Licence','Shartein tay karta.']],R('Asli data',['Cheez','Natija'],[['Top-3 authors ka hissa','60-71% commits (4 repos)'],['Mailmap','Nahi lagaya'],['Licence scan','Pichhle chapter jaisa, verify karo']])],
 [[['README','Pehle padho.'],['CONTRIBUTING','Niyam.']],R('Community files (asli, 4 repos)',['Cheez','Status'],[['Clone kiye','flask, requests, express, fastapi'],['Files dekhi','README, CONTRIBUTING, CODE_OF_CONDUCT'],['Issue labels','API 403, nahi dekhe']])],
 [[['Good first issue','Label dhundho.'],['Tools','Jo use karte ho.']],R('Seema',['Cheez','Status'],[['GitHub API','403'],['Label search','Nahi chala'],['Stars','Nahi napa']])],
 [[['Fork','Apni copy.'],['Branch','Alag shaakha.']],R('Local flow (asli)',['Cheez','Natija'],[['Branch + commit','Local chala'],['Patch','457 bytes'],['Asli upstream','Nahi chhua']])],
 [[['Pehle poochho','Comment.'],['Dohra kaam','Bachao.']],R('Maine kya kiya',['Cheez','Status'],[['Asli issue par comment','Nahi'],['Claim ke niyam','Project ke hisaab se, verify karo']])],
 [[['Chhota PR','Aasaan review.'],['Linked issue','Fixes #n.']],R('Commit size (asli, flask)',['Cheez','Status'],[['Shortstat','Sirf flask poora hua'],['Baaki 3 repos','Timeout']])],
 [[['Shaanti','Sawaal poochho.'],['Squash','History saaf.']],R('Squash demo (asli, local)',['Cheez','Natija'],[['Squash','Chala'],['Galti','Pehla commit message naam galat reh gaya']])],
 [[['Docs','Aasaan shuruaat.'],['Triage','Issue saaf karna.']],R('Docs',['Cheez','Status'],[['Typo-hunt flask','codespell 0 findings'],['Translations','Nahi chalaya']])],
 [[['Programs','Dates badalti.'],['GSoC','Official page.']],R('Programs',['Cheez','Status'],[['GSoC 2026 dates','Official page padhi'],['MLH, Outreachy, LFX, SoB','Nahi padha, verify karo']])],
 [[['Typo PR','Chhota shuru.'],['Kam popular repo','Zyada mauka.']],R('Practice',['Cheez','Natija'],[['Local patch','457 bytes, git am chala'],['codespell flask','0'],['Asli merge','Nahi chalaya']])],
 [[['3 merged','Aapka kaam.'],['Resume','Visible URL.']],R('Build',['Cheez','Status'],[['Merged contributions','Mere paas 0'],['Star count','Nahi napa'],['Resume URL test','Anchor-only: URL gayab']])],
 [[['STAR','Dhaancha.'],['Sach','Link khulega.']],R('Interview',['Cheez','Status'],[['Meri kahani','Nahi hai'],['Dhaancha','Meri rai, naapi nahi']])],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Aptitude & Reasoning.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch91-a.cjs')[0].slug,'Agla chapter: Freelancing & Getting Your First Client.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
