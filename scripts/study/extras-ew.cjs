// Extra depth for Stage 9.2 · RAG · 16 topics
const T=[...require('./ch129-a.cjs'),...require('./ch129-b.cjs'),...require('./ch129-c.cjs')].map(t=>t.slug);
const P=require('./ch128-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['RAG','Pehle dhoondho.'],['cutoff','Taaza jaankari.']],{title:'Mera syllabus search (asli)',head:H,rows:[['Corpus','1743 topics'],['BM25 @1 / @3','19 / 20 of 20'],['Sawal','Aasaan (mere)'],['Asli LLM','Nahi chalaya']]}],
 [[['ingest','Ek baar.'],['query','Har sawal.']],{title:'Mera pipeline tukde (asli)',head:H,rows:[['Prompt (5 results)','780 chars, ~195 tokens'],['Retrieval','BM25, TF-IDF'],['Embed aur answer','Nahi chala'],['Poora pipeline','Nahi']]}],
 [[['pdftotext','PDF text.'],['loader','Saaf karo.']],{title:'Mera loader run (asli)',head:H,rows:[['pdftotext','2 pages, 107 chars'],['pypdf','2 pages, 106 chars'],['HTML','nav, script hata'],['Notion / Drive','Nahi chalaye']]}],
 [[['citation','[n].'],['checker','Maujoodgi.']],{title:'Mera citation checker (nakli jawab)',head:H,rows:[['[1][2]','Pass'],['[7]','Fail'],['Bina cite','Fail'],['Sach jaanch','Nahi karta']]}],
 [[['threshold','Score seema.'],['no-answer','Pata nahi.']],{title:'Mera threshold run (asli)',head:H,rows:[['In-scope top score','6.5 se 23.7'],['Out-of-scope','0 se 8.4'],['Threshold 10','17/20 bache, 0/10 galat'],['Chuna','Apne sawalon par']]}],
 [[['RRF','Kram milao.'],['multi-query','Kai roop.']],{title:'Mera hybrid run (asli)',head:H,rows:[['BM25 @1/@3/@5','19, 20, 20'],['Hybrid RRF','19, 20, 20'],['Multi-query demo','Dono True'],['Sudhaar','Nahi dikha']]}],
 [[['follow-up','Poora sawal.'],['history','Pichhli baat.']],{title:'Mera follow-up run (asli)',head:H,rows:[['Akela','HTML5 (galat)'],['Pichhle ke saath','Docker (sahi)'],['Docker@5','False, True'],['Sawal','Ek']]}],
 [[['stale','Purana chunk.'],['version','Model aur doc.']],{title:'Mera update run (asli)',head:H,rows:[['Re-ingest','4 se 2 chunks, stale 0'],['Naive append','4 / 6 stale'],['"5 din"','Ab bhi mil raha'],['Asli DB','Nahi']]}],
 [[['framework','Ready tukde.'],['plain','Apna code.']],{title:'Mera script (ginti)',head:H,rows:[['Lines','108'],['LangChain','Nahi chalaya'],['LlamaIndex','Nahi chalaya'],['Asli app','Nahi']]}],
 [[['ACL','Per-user.'],['pre-filter','Pehle filter.']],{title:'Mera ACL run (nakli)',head:H,rows:[['Bina filter','3 / 5 doosre ke'],['Pre-filter','5 / 5 apne'],['Asli auth','Nahi'],['Split','Even / odd']]}],
 [[['page','Citation.'],['PDF','Page-wise.']],{title:'Mera PDF practice (asli)',head:H,rows:[['3 sawal','Teeno sahi page'],['PDF','Mera 2-page'],['LLM jawab','Nahi'],['Judge','Nahi chala']]}],
 [[['upload','Seema.'],['filter','Server par.']],{title:'Chat with docs (tukde)',head:H,rows:[['Follow-up','Galat se sahi'],['Citation','1 / 3 pass'],['Update','4 stale (naive)'],['Poora system','Nahi banaya']]}],
 [[['extractive','Topic aur link.'],['threshold','10.']],{title:'Ask my Syllabus (extractive)',head:H,rows:[['Topics / link','1743 / 1338'],['BM25 @1 / @3','19 / 20'],['OOS galat','0 / 10 (th 10)'],['LLM bot','Nahi banaya']]}],
 [[['ingest','Chunk, embed.'],['cite','[n].']],{title:'Interview (mera tareeka)',head:H,rows:[['Recall@1','19 / 20'],['Prompt','~195 tokens'],['Threshold 10','17/20, 0/10'],['LLM','Nahi chala']]}],
 [[['RAG','Jaankari.'],['fine-tune','Style.']],{title:'Interview (mera tareeka)',head:H,rows:[['Update','stale 0 / naive 4 of 6'],['Recall@1','19 / 20'],['Fine-tune','Nahi chalayi'],['Pehle','Prompt, RAG']]}],
 [[['debug','Chunks dekho.'],['regression','Sawal jodo.']],{title:'Interview (mera tareeka)',head:H,rows:[['Follow-up','Akela galat, joda sahi'],['Stale','"5 din" purana'],['ACL','3 doosre ke docs'],['Naapa','Chhote runs']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Embeddings & Vector Databases.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch130-a.cjs')[0].slug,'Agla stage 9.3: Agents, Tools & AI Workflow — Tool Calling & Agent Basics.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
