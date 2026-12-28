// Extra depth for Stage 4.6 · Intervals & Monotonic Stack/Queue · 14 topics
const T=[...require('./ch73-a.cjs'),...require('./ch73-b.cjs'),...require('./ch73-c.cjs'),...require('./ch73-d.cjs')].map(t=>t.slug);
const P=require('./ch72-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Closed','a.start <= b.end.'],['Half-open','a.start < b.end.']],{title:'Sire chhoote (touching)',head:['Intervals','Closed','Half-open'],rows:[['(1,2) aur (2,3)','Overlap','Nahi'],['(1,3) aur (2,4)','Overlap','Overlap']]}],
 [[['Max','Ant max se.'],['Sort','Start se.']],{title:'Merge n=1e6 (asli)',head:['Hissa','Time'],rows:[['Sort','68.4 ms'],['Pass','9.9 ms'],['Sorted input kul','23.5 ms']]}],
 [[['Teen hisse','Pehle, overlap, baad.'],['Do pointer','Chhota ant aage.']],{title:'Intersections n=m=1e6 (asli)',head:['Cheez','Natija'],rows:[['Time','9.6 ms'],['Natije','10 lakh']]}],
 [[['Tie','Pehle end.'],['Heap','Chal rahi ke ant.']],{title:'Tie ka asar (asli)',head:['Tie kram','Galat (3000 me)'],rows:[['End pehle','0'],['Start pehle','1068']]}],
 [[['Greedy','End se sort.'],['Keep','n - keep.']],{title:'Non-overlapping (asli)',head:['Greedy','Galat (3000 me)'],rows:[['End se sort','0'],['Start se sort','711']]}],
 [[['Arrows','End par teer.'],['Overflow','a - b mat likho.']],{title:'Comparator (asli)',head:['Tareeka','Natija'],rows:[['long long compare','Sahi'],['int a - b','9/25 jodi galat']]}],
 [[['Pop','Naya bada to.'],['Index','Value nahi.']],{title:'Stack n=1e7 (asli)',head:['Input','Time'],rows:[['Random','86.2 ms'],['Increasing','23.4 ms'],['Decreasing','31.7 ms']]}],
 [[['Sentinel','Ant me 0.'],['Chaudai','i - top - 1.']],{title:'Histogram (asli)',head:['Cheez','Time'],rows:[['Stack n=1e6','8.6 ms'],['Brute n=1e5','2447.0 ms'],['Maximal 1000x1000','10.8 ms']]}],
 [[['Do round','2n tak.'],['Span','Barabar par pop.']],{title:'Chaar sawal (asli)',head:['Sawal','Brute se mismatch'],rows:[['Daily Temperatures','0/3000'],['NGE II','0/3000'],['Stock Span','0/3000']]}],
 [[['Deque','Indexes ghatte.'],['Window','Aage se hatao.']],{title:'n=1e6 (asli)',head:['k','Deque','Multiset'],rows:[['10','9.5 ms','63.8 ms'],['1000','8.9 ms','102.8 ms'],['1 lakh','8.7 ms','443.2 ms']]}],
 [[['L x R','Subarrays ginti.'],['Tie','Ek strict, ek non-strict.']],{title:'Tie ka asar (asli)',head:['Niyam','Galat (3000 me)'],rows:[['Ek strict, ek non-strict','0'],['Dono same','2251']]}],
 [[['Trapping','min(L max, R max) - h.'],['Pop','Sirf > par.']],{title:'Asli numbers',head:['Cheez','Natija'],rows:[['Trapping do pointer/stack','0/3000'],['Remove K Digits','0/3000'],['>= pop galti','258/3000']]}],
 [[['Saboot','Push aur pop ek-ek.'],['Edge','Barabar, circular.']],{title:'Asli numbers',head:['Cheez','Natija'],rows:[['n=1e7 random','86.2 ms'],['Push/pop','1e7 / 9,999,991'],['Brute n=1e5 decreasing','1330.8 ms (stack 0.26 ms)']]}],
 [[['Time','O(n log n).'],['Max','Ant ke liye.']],{title:'Asli numbers',head:['Cheez','Natija'],rows:[['Sort n=1e6','68.4 ms'],['Pass','9.9 ms'],['Bina max bug','1388/3000 galat']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: String Algorithms.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch74-a.cjs')[0].slug,'Agla chapter: Core System Design Concepts.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
