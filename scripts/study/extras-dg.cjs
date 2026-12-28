// Extra depth for Stage 6.2 · Target Company Preparation · 6 topics
const T=require('./ch87-a.cjs').map(t=>t.slug);
const P=require('./ch86-c.cjs').slice(-1)[0].slug;
const X=[
 [[['Official page','Sunii baat nahi.'],['Naam','Badalta rehta.']],{title:'Kya maine padha',head:['Cheez','Status'],rows:[['Amazon 16 principles','Padhe (amazon.jobs)'],['Google Googleyness','Sirf third-party'],['Meta/Apple/Netflix process','Nahi padha']]}],
 [[['Tier','Chalan hai.'],['Soochi','Purani ho sakti.']],{title:'Kya maine padha',head:['Cheez','Status'],rows:[['7 companies ke hiring pages','Nahi padhe'],['Tier ka matlab','Aadhikarik nahi'],['Twitter','Ab X']]}],
 [[['Equity','Anishchit.'],['Runway','Poochho.']],{title:'Startup offer (kalpanik, asli ganit)',head:['Cheez','Natija'],rows:[['Vesting month 11 / 12','0 / 1,200 of 4,800'],['Year-1 income equity 0/50%/100%','10 / 11.5 / 13.0 lakh']]}],
 [[['Product use','Khud chalao.'],['Official source','Pehle yahan.']],{title:'Research checklist (meri rai)',head:['Kadam','Kya'],rows:[['Product','2 achhi, 1 sudhar'],['Blog/GitHub','Link khud dhundho'],['Official numbers','Company ka results page']]}],
 [[['Sales','Bikri.'],['Operating income','Munaafa.']],{title:'Amazon FY2025 (official release, USD millions)',head:['Segment','Net sales','Op income','Margin'],rows:[['North America','426,305','29,619','6.9%'],['International','161,894','4,750','2.9%'],['AWS','128,725','45,606','35.4%'],['Total','716,924','79,975','-']]}],
 [[['Frequency','Kitni baar.'],['Recency','Kab.']],{title:'Mera toy (12 nakli problems)',head:['Sort','Top-5'],rows:[['Frequency','P1, P8, P6, P3, P10'],['Recency','P2, P7, P12, P4, P3'],['Freq x recency (half-life 6 mo, maani)','P2, P7, P8, P6, P3']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Job Search & Negotiation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch88-a.cjs')[0].slug,'Agla chapter: Capstone Projects.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
