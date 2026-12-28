// Extra depth for Stage 9.1 · Calling LLM APIs from Node.js & React · 15 topics
const T=[...require('./ch126-a.cjs'),...require('./ch126-b.cjs'),...require('./ch126-c.cjs')].map(t=>t.slug);
const P=require('./ch125-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['header','Bearer key.'],['usage','Token ginti.']],{title:'Mera mock call (asli)',head:H,rows:[['Sahi key','200'],['Galat key','401'],['usage','prompt 8, completion 8'],['Asli vendor','Nahi chalaya']]}],
 [[['system','Briefing.'],['history','Poori list.']],{title:'Mera history estimate (asli)',head:H,rows:[['Messages','60 + system'],['Estimate','4987 (chars/4)'],['Role behaviour','Nahi naapa'],['Extra roles','Verify karo']]}],
 [[['fetch','Built-in.'],['ok','Status dekho.']],{title:'Mera fetch run (asli)',head:H,rows:[['Plain fetch','200'],['Galat key','401'],['Official SDK','Nahi chalaya'],['Timeout','AbortController']]}],
 [[['SSE','data: blocks.'],['buffer','Chunk beech me kat sakta.']],{title:'Mera SSE run (asli)',head:H,rows:[['Chunks','76'],['Naive parser','Khali'],['Buffered','Poora text'],['Abort','AbortError']]}],
 [[['Zod','Schema.'],['retry','Ek baar.']],{title:'Mera Zod run (asli)',head:H,rows:[['Pehla jawab','Invalid'],['Issue','age invalid_type'],['Retry','Valid'],['Nakli 20%','20.24% se 4.21%']]}],
 [[['backoff','Double wait.'],['jitter','Random.']],{title:'Mera retry run (asli)',head:H,rows:[['3 x 429 phir ok','4 attempts, 278 ms'],['Waits','50, 100, 200'],['Hamesha 429','4 calls, haar'],['Timeout','200 ms AbortError']]}],
 [[['proxy','Key server par.'],['limit','Per user.']],{title:'Mera proxy run (asli)',head:H,rows:[['5 requests','200,200,200,429,429'],['Bina user','401'],['Key leak','Nahi mila'],['Asli auth','Nahi banaya']]}],
 [[['truncate','Purane jode hatao.'],['summary','Nakli string.']],{title:'Mera history run (asli)',head:H,rows:[['Poora','4987'],['Budget 1500','1367, 16 msgs'],['Summary + 6','558'],['Asli summary','Nahi chalaya']]}],
 [[['max_tokens','Seema.'],['cache','Exact match.']],{title:'Mera cost run (asli)',head:H,rows:[['max_tokens 3','length'],['100 requests','93 hits'],['Upstream calls','7'],['Chhota model','Nahi naapa']]}],
 [[['prefix','Sthir hissa pehle.'],['batch','Jaldi nahi.']],{title:'Placeholder hisaab',head:H,rows:[['Bina cache','0.1202'],['Cache','0.0301'],['Bachat','74.9%'],['Asli vendor','Nahi chalaya']]}],
 [[['SSE','Endpoint.'],['reducer','React state.']],{title:'Mera practice (tukde)',head:H,rows:[['Parse','Poora text'],['Reducer','Nama + ste'],['Express','Install nahi'],['Poora endpoint','Nahi banaya']]}],
 [[['Zod','Validate.'],['retry','Ek baar.']],{title:'Mera practice (asli)',head:H,rows:[['Pehla','Reject'],['Retry','Pass'],['Nakli fail','4.21%'],['Asli judge','Nahi chalaya']]}],
 [[['history','Truncate.'],['counter','usage ya chars/4.']],{title:'Mera chatbot tukde',head:H,rows:[['Truncate','60 se 16'],['usage','8 + 8'],['Poora bot','Nahi banaya'],['Judge','Nahi']]}],
 [[['proxy','Key server par.'],['rotation','Naya key.']],{title:'Interview (mera tareeka)',head:H,rows:[['Key leak test','Nahi mila'],['Limit','3 per second'],['x-user','Asli auth nahi'],['Naapa','Nahi']]}],
 [[['validate','Zod.'],['retry','Ek baar.']],{title:'Interview (mera tareeka)',head:H,rows:[['Pehla jawab','Reject'],['Retry','Pass'],['Nakli dar','4.21%'],['Naapa','Mock par']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: How LLMs Work (Developer View).']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch127-a.cjs')[0].slug,'Agla stage 9.2: Prompting, Embeddings & RAG — Prompt Engineering.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
