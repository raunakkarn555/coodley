// Extra depth for Stage 9.2 · Embeddings & Vector Databases · 13 topics
const T=[...require('./ch128-a.cjs'),...require('./ch128-b.cjs'),...require('./ch128-c.cjs')].map(t=>t.slug);
const P=require('./ch127-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['vector','Numbers ki list.'],['LSA','Neural nahi.']],{title:'Mera LSA run (asli)',head:H,rows:[['dim 5','6 / 12'],['dim 10','9 / 12'],['dim 20','10 / 12'],['Asli embedding','Nahi chalaya']]}],
 [[['cosine','Disha.'],['normalise','Lambai 1.']],{title:'Mera metric run (asli)',head:H,rows:[['a, b','cos 1.0, dot 50, euclid 5.0'],['a, c','cos 0.96, dot 24, euclid 1.414'],['Unnormalised top10','cos vs dot: 2 common'],['Normalised','Teeno same']]}],
 [[['batch','Ek call me kai.'],['cache','Hash key.']],{title:'Mera embedding hisaab (andaza)',head:H,rows:[['100 FAQ','1888 tokens'],['Calls','100 vs 4 (batch 32)'],['100k x 384','154 MB'],['Asli API','Nahi chalayi']]}],
 [[['BM25','Keyword score.'],['hybrid','Dono jodo.']],{title:'Mera search run (asli)',head:H,rows:[['BM25 @1 / @3','9 / 10 (of 12)'],['TF-IDF @1 / @3','10 / 11'],['LSA(20) @1 / @3','10 / 11'],['Zero overlap queries','0']]}],
 [[['pgvector','Postgres extension.'],['flat','Brute force.']],{title:'Mera flat timing (ek run)',head:H,rows:[['10k x 384','1.4 ms'],['100k x 384','13.4 ms'],['1M x 64','27.0 ms'],['Vector DB','Koi nahi chalayi']]}],
 [[['IVF','Samooh.'],['nprobe','Kitne samooh.']],{title:'Mera IVF run (nakli data)',head:H,rows:[['Flat','3.3 ms'],['nprobe 1','99.0%, 0.2 ms'],['nprobe 5','100%, 0.7 ms'],['HNSW','Nahi banaya']]}],
 [[['pre-filter','Pehle filter.'],['namespace','Alag ilaka.']],{title:'Mera filter run (nakli)',head:H,rows:[['Post-filter','0 results'],['Pre-filter','10'],['Over-fetch 1000','10'],['Auth','Nahi banaya']]}],
 [[['overlap','Kata fact bachao.'],['heading','Sarchna.']],{title:'Mera chunking run (README)',head:H,rows:[['200 / 500 / 1000+200','154 / 62 / 39 chunks'],['Overlap 40 par 200','1.25x chars'],['Heading','28 chunks'],['Kata fact','overlap 0 par kata']]}],
 [[['re-rank','Dobara kram.'],['cross-encoder','Dheema.']],{title:'Mera re-rank demo',head:H,rows:[['First stage top5','refund/cancel x5'],['BM25 re-rank','Same'],['Asar','Kuch nahi dikha'],['Asli re-ranker','Nahi chalaya']]}],
 [[['recall','Sahi mila.'],['script','Dhancha.']],{title:'Mera practice (tukda)',head:H,rows:[['FAQ','100 (mere templates)'],['LSA @1 / @3','10 / 11 of 12'],['pgvector / Chroma','Nahi chalaya'],['Asli judge','Nahi chala']]}],
 [[['chunk','Tukde.'],['snippet','Source dikhao.']],{title:'Mera search page tukde',head:H,rows:[['README 500 chunks','62'],['Heading','28'],['Flat 100k','13.4 ms'],['Page','Nahi banaya']]}],
 [[['embedding','Matlab ko numbers.'],['ANN','Tez, approximate.']],{title:'Interview (mera tareeka)',head:H,rows:[['Same disha','cos 1.0, dot 50'],['Normalise','Top10 same'],['IVF nprobe 1','99.0% (nakli)'],['Naapa','Chhote runs']]}],
 [[['chunk size','Naap kar chuno.'],['overlap','1.25x.']],{title:'Interview (mera tareeka)',head:H,rows:[['200 / 500','154 / 62 chunks'],['1000 + 200','39 chunks'],['Quality','Nahi naapi'],['Tay kaise','Recall par']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Prompt Engineering.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch129-a.cjs')[0].slug,'Agla chapter: RAG — Retrieval Augmented Generation.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
