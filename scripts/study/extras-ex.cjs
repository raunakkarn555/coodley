// Extra depth for Stage 9.3 · Tool Calling & Agent Basics · 14 topics
const T=[...require('./ch130-a.cjs'),...require('./ch130-b.cjs'),...require('./ch130-c.cjs')].map(t=>t.slug);
const P=require('./ch129-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['tool_calls','Model maangta.'],['result','Code deta.']],{title:'Mera mock run (asli)',head:H,rows:[['weather delhi','2 steps, 31'],['hello','1 step'],['Model','Rule-based mock'],['Asli LLM','Nahi chalaya']]}],
 [[['schema','Arguments ka dhancha.'],['ajv','Jaanch.']],{title:'Mera ajv run (asli)',head:H,rows:[['city delhi','ok'],['city 5','rejected'],['Extra field','Mana'],['Asli model','Nahi chalaya']]}],
 [[['loop','Tool, result, dobara.'],['max steps','Seema.']],{title:'Mera loop run (asli, mock)',head:H,rows:[['Calc 2+3*4','14, 2 steps'],['Unknown city','Error model ko'],['Runaway','5 steps par roka'],['Input estimate','104 tokens']]}],
 [[['whitelist','Sirf ank.'],['Function','Process tak.']],{title:'Mera calculator run (asli)',head:H,rows:[['2+3*4','14'],['naive Function','typeof process: object'],['process.exit()','bad chars'],['9**9**9','Nahi jaancha']]}],
 [[['router','Raasta chuno.'],['ReAct','Theory.']],{title:'Mera router (mere niyam)',head:H,rows:[['order A1 kahan','orders'],['weather pune','weather'],['calculate 1+1','calc'],['ReAct / plan','Nahi chalaye']]}],
 [[['parallel','Promise.all.'],['chain','Output se input.']],{title:'Mera timing (nakli sleep)',head:H,rows:[['3 x 100 ms sequential','302 ms'],['Parallel','101 ms'],['Run','Ek'],['LLM workflow','Nahi chalaya']]}],
 [[['summary','Nakli.'],['long-term','Nahi banayi.']],{title:'Mera memory estimate',head:H,rows:[['40 messages','1393 tokens'],['Summary + 6','227'],['Summary','Nakli string'],['Long-term','Nahi']]}],
 [[['MCP','Standard.'],['JSON-RPC','Toy.']],{title:'Mera toy JSON-RPC (MCP nahi)',head:H,rows:[['tools/list','echo'],['tools/call','echo:{x:1}'],['Asli MCP','Nahi chalaya'],['Spec','Verify karo']]}],
 [[['HITL','Insaan.'],['sandbox','Alag jagah.']],{title:'Mera approval run (asli)',head:H,rows:[['Denied','Tool error'],['Approved','Refund 500 chala'],['Approver nahi','Denied'],['Sandbox','Nahi chalayi']]}],
 [[['trace','Har step.'],['trace id','Ek sawal.']],{title:'Mera trace (asli)',head:H,rows:[['Entries','3 (2 tools + final)'],['Input estimate','104 tokens'],['Steps','2'],['Asli tool','Nahi']]}],
 [[['mock','Rule-based.'],['tools','Weather, calc.']],{title:'Mera practice (mock)',head:H,rows:[['weather delhi','31'],['calc','14'],['Bad arg','rejected'],['Asli judge','Nahi chala']]}],
 [[['escalate','Insaan ko.'],['FAQ','Overlap 2+.']],{title:'Mera support routes (niyam)',head:H,rows:[['6 sawal','faq, api, esc, esc, faq, faq'],['Order ZZ9','escalate'],['Model','Nahi'],['Asli agent','Nahi banaya']]}],
 [[['agent','Loop.'],['simple','Ek jawab.']],{title:'Interview (mera tareeka)',head:H,rows:[['hello','1 step'],['weather delhi','2 steps'],['Runaway','5 par roka'],['Naapa','Mock par']]}],
 [[['limits','Seemaayein.'],['approval','Write par.']],{title:'Interview (mera tareeka)',head:H,rows:[['Runaway','5 steps'],['Refund','Approver ke bina denied'],['{city:5}','rejected'],['Sandbox','Nahi chalayi']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla stage: Prompting, Embeddings & RAG — RAG.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch131-a.cjs')[0].slug,'Agla chapter: AI-Assisted Coding Workflow.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
