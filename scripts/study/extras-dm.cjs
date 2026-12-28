// Extra depth for Stage 6.4 · Agile, Scrum & Working in a Team · 15 topics
const T=[...require('./ch93-a.cjs'),...require('./ch93-b.cjs'),...require('./ch93-c.cjs')].map(t=>t.slug);
const P=require('./ch92-c.cjs').slice(-1)[0].slug;
const R=(a,b,rows)=>({title:a,head:b,rows});
const H=['Cheez','Natija'];
const X=[
 [[['Iterate','Jaldi feedback.'],['Waterfall','Kabhi theek.']],R('Maine kya napa',H,[['Agile vs Waterfall data','Nahi'],['Scrum Guide 2020','Sprint <= 1 mahina (padha)'],['Asli team','Nahi']])],
 [[['Accountabilities','SM, PO, Developers.'],['Size','10 ya kam.']],R('Scrum Guide 2020 (padha)',H,[['Scrum Team','Ek SM, ek PO, Developers'],['Typical size','10 ya kam'],['Shabd','accountabilities']])],
 [[['Timeboxes','Guide se.'],['Daily','15 min.']],R('1-month sprint (guide)',H,[['Daily Scrum','15 min'],['Planning','max 8 h'],['Review','max 4 h'],['Retro','max 3 h']])],
 [[['Commitments','Goal, DoD.'],['DoD','Likho.']],R('Artifact -> commitment (guide)',H,[['Product Backlog','Product Goal'],['Sprint Backlog','Sprint Goal'],['Increment','Definition of Done']])],
 [[['AC','Kab pura.'],['Edge','Test me mila.']],R('Meri story ka test (asli)',H,[['node:test','4 tests'],['Pass / fail','4 / 0'],['Mera edge','498.5 -> Add Rs 0.5 more'],['Guide me user story','Nahi']])],
 [[['Range','Ek sankhya nahi.'],['Velocity','Team ke andar.']],R('Velocity Monte Carlo (maani hui)',H,[['Velocities','21,18,24,19,23,20 (mean 20.83, sd 2.11)'],['200 points naive','9.6 sprints'],['p50/p85/p95','10 / 10 / 11']])],
 [[['WIP','Cycle vs lead.'],['Seema','Kasa limit.']],R('Kanban toy sim (maani hui)',['Setting','Cycle / Lead / Throughput'],[['No limit','6.5 / 6.5 / 0.898'],['WIP 10','7.1 / 9.6 / 0.901'],['WIP 4','3.5 / 42.4 / 0.882'],['WIP 2','1.6 / 302.7 / 0.778']])],
 [[['Tool','Register hai.'],['Board','Saaf.']],R('Maine kya kiya',H,[['Jira/Linear/Trello/GitHub Projects','Koi use nahi'],['Features/kimat padhi','Nahi']])],
 [[['Review','Chhota PR.'],['TDD','Pehle test.']],R('Meri ek asli baat',H,[['Mere tests','4/4 pass'],['Kab likhe','Code ke baad, isliye asli TDD nahi'],['CI/CD, pair','Nahi chalaya']])],
 [[['Handoff','Link, steps, AC.'],['QA','Jaldi.']],R('Maine kya kiya',H,[['Asli handoff','Nahi'],['Edge example','498.5 (test likhte mila)']])],
 [[['Range','10-11 sprint.'],['Trade-off','Kya chhode.']],R('Mera sim',H,[['Naive','9.6'],['Simulated p85/p95','10 / 11'],['Asli deadline','Nahi']])],
 [[['Update','Done-Next-Blocked.'],['RFC','Likhit faisla.']],R('Maine kya kiya',H,[['Remote/async team','Nahi'],['Asli RFC','Nahi dekha']])],
 [[['Capacity','Pehle ghante.'],['Retro','Likho.']],R('Mock sprint yojana (maani hui)',H,[['Capacity','1 x 5 din x 3 h = 15 h (3 h maana)'],['WIP','Max 2'],['Asli sprint','Nahi chalaya']])],
 [[['Scrum 30s','Guide ke facts.'],['STAR','Apna anubhav.']],R('Guide se (padha)',H,[['Sprint','<= 1 mahina'],['Events','Planning, Daily, Review, Retro'],['Mera team anubhav','Nahi']])],
 [[['Scrum vs Kanban','Sprint vs flow.'],['WIP','Fayde aur seema.']],R('Mera sim (maana hua)',H,[['WIP 4','cycle 3.5, lead 42.4'],['WIP 2','throughput 0.778'],['Interview saboot','Nahi; mera tareeka']])],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: LinkedIn & Personal Branding.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch94-a.cjs')[0].slug,'Agla chapter: Processes & Threads (Operating Systems).']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
