// Extra depth for Stage 9.3 · AI-Assisted Coding Workflow · 15 topics
const T=[...require('./ch131-a.cjs'),...require('./ch131-b.cjs'),...require('./ch131-c.cjs')].map(t=>t.slug);
const P=require('./ch130-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['chat','Copy-paste.'],['agentic','Khud chalata.']],{title:'Is chapter ka mera local kaam',head:H,rows:[['Seeded issues','5 (mere daale)'],['AI tool','Nahi chalaya'],['AI ki quality','Nahi naapi'],['Tools ke naam','Verify karo']]}],
 [[['boilerplate','Jaanch aasaan.'],['sunehra niyam','Jaanch sako to.']],{title:'Mera test run (asli)',head:H,rows:[['Mazboot test','1 pass, 1 fail'],['Kamzor test','2 pass, 0 fail'],['AI se samay bacha','Nahi naapa'],['Rai','Meri']]}],
 [[['subtle','Sahi dikhne wala.'],['layers','Kai jaanch.']],{title:'Mera seeded file (asli)',head:H,rows:[['Test','1 pakda'],['eslint (5 niyam)','3 pakde'],['Regex','1 pakda (key)'],['SQL concat','Kisi ne nahi']]}],
 [[['criteria','Shart.'],['test','Criteria se.']],{title:'Mere criteria tests (asli)',head:H,rows:[['Tests','2'],['Seeded par','1 pass, 1 fail'],['Prompt asar','Nahi naapa'],['AI','Nahi chalaya']]}],
 [[['bisect','Kharab commit.'],['chhote commit','Aasaan.']],{title:'Mera bisect (asli)',head:H,rows:[['Commits','16'],['Test runs','4'],['First bad','c11'],['Bug','Ek line (saaf)']]}],
 [[['context file','Chhoti.'],['sach','Purani na ho.']],{title:'Mera context file size',head:H,rows:[['AGENTS style file','271 bytes, ~67 tokens'],['LEARNING_PAGE_PROMPT.md','141130 bytes, ~35282'],['Tool ne padha','Nahi dekha'],['Naam','Tool par']]}],
 [[['review','Char kone.'],['security','SQL, secrets.']],{title:'Mera review tally (asli)',head:H,rows:[['Correctness','Test'],['Style','eslint'],['Secret','Regex'],['Injection','Insaani review']]}],
 [[['mutation','Galti daalo.'],['pass','Kaafi nahi.']],{title:'Mera mutation (asli, 5 mutants)',head:H,rows:[['Mazboot tests','5 / 5 killed'],['Kamzor tests','0 / 5'],['Dono sahi par','Pass'],['Tool','Haath se']]}],
 [[['reproduce','Dobara karo.'],['isolate','Kahan se.']],{title:'Mera debug (bisect)',head:H,rows:[['Runs','4'],['Commit','c11'],['AI debug','Nahi kiya'],['Fix','Nahi']]}],
 [[['explain back','Samjhao.'],['no-copy','Dobara likho.']],{title:'Seekhne ka niyam (meri rai)',head:H,rows:[['Pehle','Khud koshish'],['Phir','Hint'],['Aakhir','Bina dekhe likho'],['Naapa','Nahi']]}],
 [[['redact','Secrets hatao.'],['licence','Dekho.']],{title:'Mera redactor aur licence (asli)',head:H,rows:[['Hits','key 1, aws 1, db 1, email 2'],['False','1 email'],['Direct deps','MIT 24, Apache 3'],['Salah','Kanooni nahi']]}],
 [[['log','Prompt aur galti.'],['commit','Chhote.']],{title:'Mera practice (kuch nahi banaya)',head:H,rows:[['Feature','Nahi banaya'],['Log','Template'],['Jaanch udaharan','Tests, bisect'],['Judge','Nahi chala']]}],
 [[['verify','Saboot.'],['tracker','Tally.']],{title:'Mera verify udaharan',head:H,rows:[['5 seeded','test 1, lint 3, regex 1'],['SQL','Sirf insaan'],['AI review','Nahi kiya'],['Suggestion','Koi nahi']]}],
 [[['workflow','Chhote kadam.'],['secrets','Bahar nahi.']],{title:'Interview (mera tareeka)',head:H,rows:[['Tests','Padhe hue'],['Kamzor tests','0 / 5'],['Bisect','4 runs'],['Asli AI','Nahi chalaya']]}],
 [[['merge','Checklist.'],['layers','Kai jaanch.']],{title:'Interview (mera tareeka)',head:H,rows:[['Test','1 pakda'],['Lint','3 pakde'],['Regex','1 key'],['SQL','Insaani review']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Tool Calling & Agent Basics.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch132-a.cjs')[0].slug,'Agla chapter: Evaluating & Testing AI Output.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
