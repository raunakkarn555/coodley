// Extra depth for Stage 6.2 · Behavioral Interviews · 8 topics
const T=[...require('./ch85-a.cjs'),...require('./ch85-b.cjs')].map(t=>t.slug);
const P=require('./ch84-b.cjs').slice(-1)[0].slug;
const X=[
 [[['STAR','Dhaancha.'],['Action','Sabse bada hissa.']],{title:'Mera toy word-count (2 sample jawab)',head:['Jawab','Words','Numbers','Result','~Seconds (130 wpm andaza)'],rows:[['Achha','75','2','Haan','35'],['Kamzor','27','0','Nahi','12']]}],
 [[['Background','Ek line.'],['Skills','2-3, sach.']],{title:'Mera pitch (kalpanik)',head:['Cheez','Andaza'],rows:[['Words','78'],['130 wpm','~36 s'],['160 wpm','~29 s']]}],
 [[['Kahani bank','4-5 sachchi.'],['Fresher','College project bhi.']],{title:'Ek kahani, kai sawal',head:['Kahani','Sawal'],rows:[['Deadline bug','Failure, prioritization, impact'],['Team asahmati','Conflict, leadership'],['Unclear task','Ambiguity']]}],
 [[['Zimmedari','Doosre par dosh nahi.'],['Seekh','Agla kadam.']],{title:'Mera build-time udaharan',head:['Cheez','Natija'],rows:[['Galat baseline','337 MB (apni Buffer.alloc se)'],['Dobara naapa','Stream 34 to 67 MB'],['readFileSync','67 to 368 MB']]}],
 [[['Empathy','Pehle suno.'],['Data','Rai nahi, test.']],{title:'Conflict ka dhaancha (meri rai)',head:['Kadam','Kya'],rows:[['Suno','Doosre ki chinta'],['Naapo','Chhota test'],['Nateeja','Team saath']]}],
 [[['16 principles','Official page se.'],['Kahani','Vyavhaar dikhao.']],{title:'amazon.jobs soochi (aaj padhi)',head:['#','Principle'],rows:[['1-4','Customer Obsession, Ownership, Invent and Simplify, Are Right A Lot'],['5-8','Learn and Be Curious, Hire and Develop the Best, Insist on the Highest Standards, Think Big'],['9-12','Bias for Action, Frugality, Earn Trust, Dive Deep'],['13-16','Have Backbone; Disagree and Commit, Deliver Results, Earth\'s Best Employer, Success and Scale']]}],
 [[['Ambiguity','Prototype.'],['Curiosity','Seekha, laaya.']],{title:'Source ki sthiti',head:['Cheez','Status'],rows:[['Official Google page','Nahi padha'],['Third-party lekh','Search me dikhe'],['Meri samajh','Verify karo']]}],
 [[['Research','Specific sawal.'],['Role','Sahi insaan se.']],{title:'Sawal kis se (meri rai)',head:['Interviewer','Sawal'],rows:[['Engineer','Tech, culture'],['Manager','Growth, team'],['Recruiter','Process']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Technical Interview Preparation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch86-a.cjs')[0].slug,'Agla chapter: Job Search & Negotiation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
