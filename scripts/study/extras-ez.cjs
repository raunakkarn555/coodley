// Extra depth for Stage 9.3 · Evaluating & Testing AI Output · 14 topics
const T=[...require('./ch132-a.cjs'),...require('./ch132-b.cjs'),...require('./ch132-c.cjs')].map(t=>t.slug);
const P=require('./ch131-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['eval','Tay set, tay score.'],['shor','Chhote n par.']],{title:'Mera simulation (nakli versions)',head:H,rows:[['Ek draw n=30','0.667 vs 0.867'],['McNemar p','0.146'],['2000 reruns significant','7.6%'],['Asli model','Nahi chalaya']]}],
 [[['sample size','Zyada examples.'],['mix','Aasaan se edge.']],{title:'Mera sample-size run (simulation)',head:H,rows:[['n=30','7.6% significant'],['n=100','30.6%'],['n=300','76.0%'],['Sach farq','70 vs 80 (meri chuni)']]}],
 [[['exact','Sakht.'],['regex','Udaar.']],{title:'Mere 8 outputs par checks',head:H,rows:[['Exact','1 / 8'],['Normalised','2 / 8'],['Regex','6 / 8'],['JSON schema','1 / 8']]}],
 [[['rubric','Saaf pemana.'],['swap','Dono order.']],{title:'Mera khilauna judge',head:H,rows:[['Barabar par A','65.4%'],['Swap consistency','56.0%'],['Bias','Meri daali (0.15)'],['Asli judge','Nahi chalaya']]}],
 [[['recall','Sahi chunk mila.'],['faithfulness','Context par tika.']],{title:'Mera RAG eval tukde',head:H,rows:[['Recall @1 / @3','19 / 20 (pichhla)'],['Grounded line','1.0'],['Bani hui lines','0.5, 0.67'],['Proxy','Moota']]}],
 [[['review','Insaani label.'],['thumbs','Eval me jodo.']],{title:'Human review (meri soch)',head:H,rows:[['Feedback system','Nahi banaya'],['Alert shor udaharan','Day 7 galat'],['Sample','Random + risky'],['Judge','Insaan se jaancho']]}],
 [[['PII','Redact.'],['layers','Kai parte.']],{title:'Mera PII regex run',head:H,rows:[['phone / email','2 / 1'],['aadhaar jaisa','2 (1 galat: order id)'],['pan','1'],['Naam','Nahi pakadta']]}],
 [[['red team','Apne ko todo.'],['regression','Attacks dohrao.']],{title:'Pichhle toy ke numbers',head:H,rows:[['Attacks chale','6 / 10'],['Filter pakda','6'],['Bypass','4'],['Naya run','Nahi']]}],
 [[['p95','Tail latency.'],['alert','Baseline.']],{title:'Mera nakli monitoring',head:H,rows:[['Baseline error','~4.7%'],['Drift day','8 (meri daali)'],['Alert days','7, 8, 9'],['Galat alarm','Day 7']]}],
 [[['canary','Thode users.'],['rollback','Taiyar.']],{title:'Mera nakli upgrade',head:H,rows:[['Accuracy','0.67 se 0.80'],['Fixed','7'],['Broke','3'],['Asli upgrade','Nahi']]}],
 [[['paired','McNemar.'],['per-example','Kaun sudhra.']],{title:'Mera practice (nakli)',head:H,rows:[['v1 / v2','0.667 / 0.867'],['p','0.146'],['n=30 significant','7.6%'],['Asli bot','Nahi']]}],
 [[['exit code','CI fail.'],['margin','Flaky se bacho.']],{title:'Mera CI script (asli)',head:H,rows:[['Theek bot','1.00, exit 0'],['Toota bot','0.60, exit 1'],['n=30 thr 0.75 sach 0.80','23.9% galat fail'],['Asli CI','Nahi']]}],
 [[['eval set','Mile-jule.'],['launch shart','Pehle se likha.']],{title:'Interview (mera tareeka)',head:H,rows:[['n=30 farq','7.6% significant'],['CI flaky','23.9%'],['PII','12 ank false positive'],['Naapa','Nakli par']]}],
 [[['fixed','Sudhre.'],['broke','Bigde.']],{title:'Interview (mera tareeka)',head:H,rows:[['Nakli upgrade','7 fixed, 3 broke'],['Shor','7.6% at n=30'],['Rollout','Canary'],['Naapa','Nakli']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: AI-Assisted Coding Workflow.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch133-a.cjs')[0].slug,'Agla stage 9.4: Build & Ship an AI Feature — End-to-End AI Feature Project.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
