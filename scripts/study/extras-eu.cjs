// Extra depth for Stage 9.2 · Prompt Engineering · 13 topics
const T=[...require('./ch127-a.cjs'),...require('./ch127-b.cjs'),...require('./ch127-c.cjs')].map(t=>t.slug);
const P=require('./ch126-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['role','Kaun ban kar.'],['format','Jawab ka roop.']],{title:'Mera anatomy estimate (andaza)',head:H,rows:[['Kul','57 tokens (chars/4)'],['Vague line','5 tokens'],['Asli asar','Nahi naapa'],['Asli model','Nahi chalaya']]}],
 [[['few-shot','Udaharan.'],['kharcha','Har call me.']],{title:'Mera shots kharcha (andaza)',head:H,rows:[['Zero','17 tokens'],['One','25'],['Three','40'],['1000 calls','17000 vs 40000']]}],
 [[['CoT','Steps.'],['kharcha','Lamba output.']],{title:'Mera CoT kharcha (placeholder)',head:H,rows:[['5 vs 150 tokens','0.02 vs 0.6 units'],['Guna','30'],['Accuracy','Nahi naapi'],['Asli model','Nahi chalaya']]}],
 [[['delimiter','Data alag.'],['validate','Aakhir me jaancho.']],{title:'Mera parse test (mere shapes)',head:H,rows:[['Strict','1 / 4'],['Lenient','4 / 4'],['Nested JSON','Lenient toot sakta'],['Asli output','Nahi dekha']]}],
 [[['system','Kirdaar.'],['secret','Mat rakho.']],{title:'Mera system prompt (andaza)',head:H,rows:[['Estimate','28 tokens'],['Har call','Dobara jaata'],['Persona asar','Nahi naapa'],['Secret','Mat rakho']]}],
 [[['template','Variables.'],['missing','Error.']],{title:'Mera template run (asli)',head:H,rows:[['Variable diya','Review: achha'],['Missing','missing var lang'],['Value me {y}','Dobara nahi badla'],['Library','Nahi chalayi']]}],
 [[['injection','Chhupe nirdesh.'],['allowlist','Tool seema.']],{title:'Mera toy injection (asli, toy)',head:H,rows:[['Chale','6 / 10'],['Filter pakda','6, 4 chhute'],['Benign reveal','False positive'],['Asli model','Nahi chalaya']]}],
 [[['regression','Purana na bigde.'],['A/B','Bada sample.']],{title:'Mera iteration run (asli)',head:H,rows:[['v1 / v2','4/6 aur 6/6 (tuned)'],['n=20 detect','11.6%'],['n=200 detect','64.9%'],['A/A n=50','5.1% galat']]}],
 [[['vague','Saaf likho.'],['conflict','Takrate niyam.']],{title:'Failure modes (meri soch)',head:H,rows:[['Vague','5 vs 57 tokens'],['Strict parse','1 / 4'],['Asli reproduce','Nahi kiya'],['Sudhaar','Ek-ek badlaav']]}],
 [[['draft','Pehla likha.'],['iterate','Asli inputs.']],{title:'Mera practice drafts (andaza)',head:H,rows:[['summarise','18 tokens'],['classify / extract','17 / 20'],['rewrite / explain','15 / 13'],['Asli model par','Nahi chale']]}],
 [[['attack','10 koshish.'],['patch','Filter, canary.']],{title:'Mera practice (toy)',head:H,rows:[['Attacks chale','6 / 10'],['Filter','6 pakde'],['Patch ke baad','0 (gol-gol)'],['Asli chatbot','Nahi']]}],
 [[['allowlist','Kam adhikaar.'],['filter','Seema.']],{title:'Interview (mera tareeka)',head:H,rows:[['Chale','6 / 10'],['Filter','4 chhute'],['Sabse mazboot','Tool allowlist'],['Naapa','Toy par']]}],
 [[['few-shot','Pehle.'],['fine-tune','Bada volume.']],{title:'Interview (mera tareeka)',head:H,rows:[['Zero vs three-shot','17 vs 40 tokens'],['1000 calls','17000 vs 40000'],['Fine-tuning','Nahi chalayi'],['Pehle','Prompt aur few-shot']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla stage: LLM Foundations & APIs — Calling LLM APIs from Node.js & React.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch128-a.cjs')[0].slug,'Agla chapter: Embeddings & Vector Databases.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
