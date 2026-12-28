// Extra depth for Stage 6.4 · Aptitude & Reasoning · 17 topics
const T=[...require('./ch89-a.cjs'),...require('./ch89-b.cjs'),...require('./ch89-c.cjs')].map(t=>t.slug);
const P=require('./ch88-c.cjs').slice(-1)[0].slug;
const X=[
 [[['Official source','Pehle yahan.'],['Sankhya','Verify karo.']],{title:'Kya maine padha',head:['Cheez','Status'],rows:[['Official test pattern','Nahi padha'],['Third-party pages','Search me dikhe'],['Formulas (agle pages)','Python se jaanche']]}],
 [[['HCF x LCM','Do sankhya.'],['Chakra','n mod 4.']],{title:'Brute-force (asli)',head:['Cheez','Natija'],rows:[['HCF x LCM, 300x300','0 apvaad'],['Divisibility rules, 2 lakh','0 mismatch'],['100! ke zero','24'],['Factors of 360','24'],['2^100 mod 7','2']]}],
 [[['Successive %','Net -x^2/100.'],['Discount','Jodna galat.']],{title:'Percentage ganit (asli)',head:['Sawal','Natija'],rows:[['+20% phir -20%','0.96 (-4%)'],['20% phir 10% discount','28%'],['Markup 40%, discount 25%','+5%'],['900 g as 1 kg','11.11% laabh']]}],
 [[['Alligation','Ulte cross.'],['Replacement','(1 - x/V)^n.']],{title:'Asli ganit',head:['Sawal','Natija'],rows:[['30% aur 70% se 45%','5:3'],['40 L, 8 L x 3 baar','20.48 L']]}],
 [[['LCM method','Units/din.'],['Pipes','Minus.']],{title:'Fraction se (asli)',head:['Sawal','Natija'],rows:[['A 12 d, B 18 d','36/5 = 7.2 d'],['Fill 6 h, empty 9 h','18 h'],['A leaves after 4 d','B 9 d']]}],
 [[['Average speed','Harmonic.'],['Relative speed','Jodo ya ghatao.']],{title:'Asli ganit',head:['Sawal','Natija'],rows:[['40 up, 60 down','48 km/h'],['72 km/h','20 m/s'],['Do trains ulti dishaa','8.64 s'],['Boat 15, stream 5, 30 km each way','4.5 h']]}],
 [[['CI','Byaaj par byaaj.'],['Rule of 72','Kareeb.']],{title:'Rule of 72 vs exact (asli)',head:['r%','72/r','Exact'],rows:[['2','36.0','35.0'],['8','9.0','9.01'],['12','6.0','6.12'],['36','2.0','2.25']]}],
 [[['Permutation','Order matter.'],['Complement','Kam se kam ek.']],{title:'Ginti aur formula (asli)',head:['Sawal','Natija'],rows:[['BANANA','60'],['A,B saath of 5','48'],['Do pasa jod 7','1/6'],['Birthday 23 log','0.5073 vs sim 0.5038']]}],
 [[['Leap saal','1900 nahi.'],['Ghadi','|30h - 5.5m|.']],{title:'Asli (Python)',head:['Sawal','Natija'],rows:[['15 Aug 1947','Friday'],['Leap years 1900..2000','25'],['3:15 kona','7.5 deg'],['Haath milna / 12 h','11 baar']]}],
 [[['Pie angle','Value/kul x 360.'],['CAGR','Saalaana.']],{title:'Nakli data, asli ganit',head:['Cheez','Natija'],rows:[['A=120/300','144 deg'],['80 se 100','+25%'],['100 se 80','-20%'],['100 se 144, 2 saal','20% CAGR']]}],
 [[['Series','Antar dekho.'],['Direction','Coordinates.']],{title:'Asli (Python)',head:['Sawal','Natija'],rows:[['2,6,12,20,30','42'],['CAT +2','ECV'],['N5,R3,R2,L4','(7,3), 7.62']]}],
 [[['Seating','Sharten chhaanto.'],['Syllogism','Counter-model.']],{title:'Brute force (asli)',head:['Cheez','Natija'],rows:[['Meri paheli (kam clue)','6 hal'],['+ A beech me','CEABD'],['All A B, Some B C => Some A C','Galat'],['Venn 60/45/20, 100','15 koi nahi']]}],
 [[['Practice','Roz.'],['Verbal','Maine nahi naapa.']],{title:'Kya maine chalaya',head:['Cheez','Status'],rows:[['Verbal test/code','Nahi'],['Routine','Meri rai'],['Mistake log','Meri rai']]}],
 [[['Negative marking','p > 0.2.'],['Skip and return','Samay bachao.']],{title:'Guess ganit (asli) + toy',head:['Cheez','Natija'],rows:[['+1/-0.25 threshold','p > 0.2'],['4-option andha teer','+0.0625'],['Toy kram se / tez pehle','~12.26 / ~14']]}],
 [[['Analysis','Har galat ka.'],['Shreni','Concept pehle.']],{title:'Nakli error log (40)',head:['Shreni','Ginti','%'],rows:[['Concept','14','35'],['Careless','12','30'],['Samay','10','25'],['Guess','4','10']]}],
 [[['Timer','Asli dabav.'],['Tracker','Sheet.']],{title:'Ganit',head:['Cheez','Natija'],rows:[['20 x 30','600 sawal'],['1.5 min (maani)','30 min/din, 15 ghante']]}],
 [[['Tareeka','Bolkar sochna.'],['Monty Hall','Switch.']],{title:'Puzzles (asli)',head:['Puzzle','Natija'],rows:[['100 doors','Perfect squares'],['Jug 3L/5L -> 4L','6 kadam'],['Monty Hall stay/switch','0.334 / 0.666'],['2 eggs, 100 floors','14 drops'],['25 horses','Not verified']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage: Full-Stack Capstone Projects.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch90-a.cjs')[0].slug,'Agla chapter: Open Source Contribution Guide.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
