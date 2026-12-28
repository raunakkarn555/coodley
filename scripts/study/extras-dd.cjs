// Extra depth for Stage 6.2 · Technical Interview Preparation · 10 topics
const T=[...require('./ch84-a.cjs'),...require('./ch84-b.cjs')].map(t=>t.slug);
const P=require('./ch83-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Phone screen','Recruiter baat.'],['On-site loop','Kai round.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['Round ki sankhya','Nahi napa'],['Company ka process','Nahi napa'],['Format poochhna','Meri rai']]}],
 [[['Closure','let har iteration naya.'],['Event loop','nextTick pehle.']],{title:'Node 22 (asli)',head:['Cheez','Natija'],rows:[['var closures','3,3,3'],['let closures','0,1,2'],['Promise.all / sequential 3x100ms','~100 / ~301 ms'],['Order','sync>nextTick>promise>timeout>immediate']]}],
 [[['Keys','Stable id.'],['memo','Reference equality.']],{title:'React 18.3.1 + jsdom (asli)',head:['Cheez','Natija'],rows:[['index key, list ulta','State galat item ke saath'],['Hooks order badla','Rendered fewer hooks'],['memo primitive / naya object','1 / 3 renders'],['StrictMode dev effect','mount,cleanup,mount']]}],
 [[['Streams','Chunk me padho.'],['nextTick','Current kaam ke baad.']],{title:'300 MB file (asli, Node 22)',head:['Tarika','RSS MB'],rows:[['Stream copy','34 to 67 peak'],['readFileSync','67 to 368']]}],
 [[['Index','SCAN se SEARCH.'],['LEFT JOIN','Bina match bhi row.']],{title:'sqlite in-memory (asli)',head:['Cheez','Natija'],rows:[['200 lookups, no index','658 ms'],['With index','0.3 ms'],['N+1 501 queries / 1 JOIN','2.7 / 4.5 ms (ulta)'],['Failed transfer','Rollback']]}],
 [[['Load balancer','Traffic baantna.'],['Cache','Tez jagah.']],{title:'Mera toy LB sim (asli LB nahi)',head:['Tarika','Max/avg load'],rows:[['Round-robin','1.006'],['Random','1.024'],['Least-loaded','1.0']]}],
 [[['README','Run kadam.'],['Scope','Pehle poochho.']],{title:'Take-home (meri rai)',head:['Kadam','Kyu'],rows:[['Scope poochho','Galat kaam se bachao'],['README + tests','Reviewer chala sake'],['Tradeoff likho','Soch dikhe']]}],
 [[['Edge cases','Khaali, duplicate.'],['Approach pehle','Phir code.']],{title:'Do-sum 6 cases (asli Python)',head:['Version','Sahi / 6'],rows:[['Galat (store pehle)','3 galat ([3,3],[3],[3,2,4]); 2 None'],['Sahi (check pehle)','6/6']]}],
 [[['Poochho','Maan mat lo.'],['Tradeoff','Bolo.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['Asli pair interview','Nahi'],['Do-sum bug','Asli run'],['Rubric','Nahi napa']]}],
 [[['Big-O','Badhne ki raftaar.'],['Pseudocode','Language se pehle.']],{title:'Pair-sum timing (asli, ek run)',head:['n','O(n^2)','O(n)'],rows:[['1000','24 ms','0.07 ms'],['2000','119 ms','0.33 ms'],['4000','399 ms','0.19 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Portfolio Website & GitHub.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch85-a.cjs')[0].slug,'Agla chapter: Behavioral Interviews.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
