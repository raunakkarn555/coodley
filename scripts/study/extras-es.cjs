// Extra depth for Stage 9.1 · How LLMs Work (Developer View) · 12 topics
const T=[...require('./ch125-a.cjs'),...require('./ch125-b.cjs'),...require('./ch125-c.cjs')].map(t=>t.slug);
const P=require('./ch124-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['loss','Galti ka naap.'],['inference','Seekhe weights se chunna.']],{title:'Mera toy LM run (asli)',head:H,rows:[['Loss shuru','3.396'],['Loss 300 epoch','1.115'],['Count-based','0.971'],['Asli LLM','Nahi chalaya']]}],
 [[['BPE','Aam jode jodo.'],['bytes','Hindi 3 byte/akshar.']],{title:'Mera BPE run (asli)',head:H,rows:[['README','15961 tokens'],['Code file','8929'],['Hindi (English merges)','283'],['Asli tokenizer','Nahi chalaya']]}],
 [[['context','Seema.'],['n x n','Attention matrix.']],{title:'Mera context hisaab (asli)',head:H,rows:[['30 turn input','102150'],['Output','4500'],['n=8192 matrix','268.4 MB'],['Lost in the middle','Nahi naapa']]}],
 [[['temperature','Dial.'],['top-p','Nucleus.']],{title:'Mera sampling run (asli)',head:H,rows:[['T=0.2 top','0.981'],['T=2 top','0.404'],['Rare tail T=2','4.69%'],['top-p 0.9 tail','0.00%']]}],
 [[['trade-off','Size, speed, kharcha.'],['overfit','Train vs naya data.']],{title:'Mera n-gram run (asli)',head:H,rows:[['Unigram held-out','25.4'],['Bigram kam smoothing','54.79'],['Trigram smoothing 0.1','8.00'],['Asli model compare','Nahi kiya']]}],
 [[['grounding','Asli data se.'],['confidence','Sach nahi.']],{title:'Mera hallucination run (asli)',head:H,rows:[['Poore capital sentences','551'],['Galat','467 (84.8%)'],['Seema 0.1','Capital 0 bache'],['Lookup','0 galat, LM nahi']]}],
 [[['seed','Same seed same output.'],['cutoff','Taaza jaankari do.']],{title:'Mera limits run (asli)',head:H,rows:[['Seed 7 do baar','Same'],['float32 3 order','Teen alag jod'],['Asli GPU farq','Nahi naapa'],['Cutoff','Theory']]}],
 [[['patch','Image ke tukde.'],['frame','Audio ke tukde.']],{title:'Mera multimodal hisaab (asli)',head:H,rows:[['224 / 16','196 patches'],['Patchify shape','(196, 768)'],['10 s 16 kHz','998 frames'],['Asli model','Nahi chalaya']]}],
 [[['cache','Prefix sasta.'],['concurrency','Ek saath calls.']],{title:'Mera cost run (placeholder)',head:H,rows:[['Bina cache','0.1202 units'],['Cache ke saath','0.0301 (74.9%)'],['100 fake calls conc 50','0.10 s'],['Asli keemat','Nahi liya']]}],
 [[['tokenizer','Tool se ginna.'],['tokens/char','Tulna.']],{title:'Mera practice run (asli)',head:H,rows:[['README','15961'],['Code','8929'],['Hindi','283 ya 122 (overfit)'],['Asli tool','Nahi chalaya']]}],
 [[['analogy','Meez aur dial.'],['jargon','Mat bolo.']],{title:'Interview (mera tareeka)',head:H,rows:[['Token','Tukda'],['Context','Meez'],['Temperature','Dial'],['Naapa','Nahi']]}],
 [[['grounding','RAG.'],['validation','Jaanch.']],{title:'Interview (mera tareeka)',head:H,rows:[['Karan','Sambhav token'],['Upay','Grounding, sources'],['Toy data','84.8% galat'],['Naapa','Toy par sirf']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla stage: LLD Problems — Classic LLD Problems, Part 3 (Practice Set).']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch126-a.cjs')[0].slug,'Agla chapter: Calling LLM APIs from Node.js & React.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
