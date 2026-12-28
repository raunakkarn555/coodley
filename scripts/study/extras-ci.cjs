// Extra depth for Stage 4.4 · Greedy Algorithms · 8 topics
const T=[...require('./ch63-a.cjs'),...require('./ch63-b.cjs')].map(t=>t.slug);
const P=require('./ch62-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Shart','Greedy-choice property + optimal substructure.'],['Asli','{1,3,4}: 24/100 amounts par greedy galat.']],{title:'Greedy vs DP',head:['Baat','Greedy','DP'],rows:[['Choice','Ek, pakka','Saare dekhta'],['Speed','Tez','Dheema'],['Saboot','Zaroori','Zaroori nahi']]}],
 [[['Chabi','End time se sort.'],['Asli','Start se 559/3000, shortest se 1930/3000 galat.']],{title:'Sort ki chabi (asli, 3000 cases)',head:['Chabi','Galat'],rows:[['End time','0'],['Start time','559'],['Sabse chhoti duration','1930']]}],
 [[['End','max(purana end, naya end).'],['Asli','n=2e6: sort 194.0 ms, merge 19.0 ms.']],{title:'Merge n=2e6 (asli)',head:['Hissa','Time'],rows:[['Sort','194.0 ms'],['Merge pass','19.0 ms']]}],
 [[['Far','far = max(far, i + a[i]).'],['Level','Jump II: cur par jump +1.']],{title:'Jump Game',head:['Version','Idea'],rows:[['I','Sabse door pahunch (far)'],['II','Level by level (BFS jaisa)']]}],
 [[['Niyam','Kul gas >= kul cost.'],['Asli','n=2e4 brute 272.8 ms vs one-pass ~0.004 ms.']],{title:'Gas Station',head:['Tareeka','Time'],rows:[['Har shuruaat try','O(n^2)'],['Ek pass','O(n), n=1e7: 11.6 ms']]}],
 [[['Do pass','Left aur right dono padosi.'],['Asli','Ek pass se 1440/3000 galat.']],{title:'Candy passes',head:['Pass','Kaam'],rows:[['Left to right','r[i] > r[i-1] to c[i-1] + 1'],['Right to left','max(c[i], c[i+1] + 1)']]}],
 [[['Prefix','Koi code doosre ka prefix nahi.'],['Asli','Fixed 5 bit vs Huffman 3.06 bit/char (mera text).']],{title:'Huffman (asli)',head:['Tareeka','Bits (10 lakh akshar)'],rows:[['Fixed 5 bit','50,00,000'],['Huffman','30,55,111']]}],
 [[['Judge','LeetCode nahi chala.'],['Touching','1117/3000 me alag nateeja.']],{title:'Pattern',head:['Sawal','Trick'],rows:[['Non-overlapping','n - activity selection'],['Min Arrows','End se sort, s > teer'],['Jump Game','far / level'],['Gas Station','Total + reset'],['Candy','Do pass']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Dynamic Programming practice/interview.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch64-a.cjs')[0].slug,'Agla stage: Interview Practice, Problem-Solving Framework.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
