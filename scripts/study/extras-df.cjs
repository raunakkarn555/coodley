// Extra depth for Stage 6.2 · Job Search & Negotiation · 12 topics
const T=[...require('./ch86-a.cjs'),...require('./ch86-b.cjs'),...require('./ch86-c.cjs')].map(t=>t.slug);
const P=require('./ch85-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Tracker','Sheet me sab.'],['Toy funnel','Maani hui rates.']],{title:'Mera toy funnel (maani hui rates, asli nahi)',head:['Applications','Expected screens','Expected offers'],rows:[['10','~0.5','~0.05'],['40','~1.99','~0.2'],['100','~5.0','~0.5']]}],
 [[['Career page','Seedha.'],['Red flag','Paise maangna.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['Boards par search','Nahi'],['HN API','Allowlist ne roka'],['Real data','Koi nahi']]}],
 [[['3 vaakya','Tareef, sawal, CTA.'],['Limit','Verify karo.']],{title:'Mera message (kalpanik)',head:['Cheez','Natija'],rows:[['Characters','209'],['Sentences','3'],['Words','39'],['LinkedIn limit','Sources me 200 ya 300']]}],
 [[['Alumni','Pehle jaan-pehchaan.'],['Resume','Job link ke saath.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['Referral ka asar','Nahi napa'],['Meri rai','Pehle baat, phir maang']]}],
 [[['Range','Ek number nahi.'],['Likhit','Email me.']],{title:'Negotiation (meri rai, koi data nahi)',head:['Kadam','Kya'],rows:[['Research','Kai sources'],['Counter','Range + vinamrata'],['Likhit','Offer detail']]}],
 [[['Cliff','1 saal pehle 0.'],['Equity','Keemat anishchit.']],{title:'Vesting (asli ganit, grant 4,800)',head:['Mahina','Vested'],rows:[['11','0'],['12','1,200'],['24','2,400'],['36','3,600'],['48/60','4,800']]}],
 [[['Levels.fyi','Data nahi padha.'],['Level','Naam alag matlab.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['Levels.fyi/Glassdoor/Blind','Nahi padha'],['Figures','Koi nahi'],['Accuracy','Verify karo']]}],
 [[['Sach','Jhootha offer nahi.'],['Likhit','Sharten email me.']],{title:'Do kalpanik offers (INR lakh)',head:['Offer','Year-1 cash','With equity 0/50%/100%'],rows:[['A startup','10','10 / 11.5 / 13.0'],['B big co','16.4','16.4']]}],
 [[['Timeline','Namuna.'],['Parallel','Kai jagah.']],{title:'Syllabus timeline (ginti)',head:['Stage','Hafte'],rows:[['Recruiter screen','1'],['Tech screen','1'],['Onsites','2'],['Offer','1'],['Total','5']]}],
 [[['Peers','Muft net.'],['Feedback','3 sudhar.']],{title:'Platforms (maine use nahi kiye)',head:['Cheez','Status'],rows:[['Pramp','Verify karo'],['interviewing.io','Verify karo'],['Exponent','Verify karo'],['Peers','Meri rai']]}],
 [[['Sach','Positive.'],['Aage','Seekhna.']],{title:'Jawab ka dhaancha (meri rai)',head:['Kya','Kya na'],rows:[['Seekhna, aage ki baat','Boss ki shikayat'],['Sach','Jhooth'],['30-45 s','Lamba bhaashan']]}],
 [[['Dishaa','Skill + zimmedari.'],['Role','Team se mel.']],{title:'5-saal jawab (meri rai)',head:['Kya','Kya na'],rows:[['Skill dishaa','Boss ki kursi'],['Zimmedari','Khaali pata nahi'],['Team se mel','Company chhodne ki yojana']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Behavioral Interviews.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch87-a.cjs')[0].slug,'Agla chapter: Target Company Preparation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
