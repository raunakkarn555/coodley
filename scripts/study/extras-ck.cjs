// Extra depth for Stage 4.5 · LeetCode Study Plan · 8 topics
const T=[...require('./ch65-a.cjs'),...require('./ch65-b.cjs')].map(t=>t.slug);
const P=require('./ch64-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Pace','50 problems / 2 mahine = 5.77 per week (asli ginti).'],['Dhyan','Sujhaya plan; aankda nahi.']],{title:'Month 3-4',head:['Baat','Value'],rows:[['Level','Easy'],['Topics','Arrays, Strings, HashMaps'],['Ginti','50'],['Per week','~5.77']]}],
 [[['Pace','75 / 2 = 8.65 per week (asli ginti).'],['Seema','Recursion bade input par segfault (is course ke asli test).']],{title:'Month 5-6',head:['Baat','Value'],rows:[['Level','Medium'],['Topics','Trees, LinkedLists, BFS/DFS, Basic DP'],['Ginti','75'],['Per week','~8.65']]}],
 [[['Kul','200 problems, ~7.69 per week, ~1.11 per din.'],['Limits','Floyd n=800: 302.6 ms; TSP n=20: 352.6 ms.']],{title:'Month 7-8',head:['Baat','Value'],rows:[['Level','Medium/Hard'],['Topics','Advanced DP, Graphs, Heaps, Trie'],['Ginti','75'],['Per week','~8.65']]}],
 [[['Stress test','Galat Kadane seed 2 par pakda (asli).'],['Budget','45 min ka budget mera andaza.']],{title:'Stress test (asli)',head:['Baat','Nateeja'],rows:[['Inputs','200 random'],['First mismatch','seed 2: input [-4]'],['sol / brute','0 / -4']]}],
 [[['Source','Blind 75 ka source verify karo.'],['Pace','150 / 6 mahine = 5.77 per week.']],{title:'Lists',head:['List','Ginti','Pace (hisaab)'],rows:[['Blind 75','75','3 mahine: 5.77/week'],['NeetCode 150','150','6 mahine: 5.77/week']]}],
 [[['I/O','cin default 290.8 ms vs sync off 43.8 ms (1e6 ints).'],['Output','endl 159.3 vs "\\n" 30.1 ms.']],{title:'C++ I/O (asli, 1e6)',head:['Tareeka','Time'],rows:[['cin default','290.8 ms'],['cin sync off','43.8 ms'],['scanf','57.3 ms'],['endl (1e6 lines)','159.3 ms'],['"\\n" (1e6 lines)','30.1 ms']]}],
 [[['Verify','Price/features maine check nahi kiye.'],['Use','Patterns ke baad calibration.']],{title:'Company-list',head:['Sahi','Galat'],rows:[['Calibration ke liye','Ratne ke liye'],['Recruiter se format poochna','List par poora bharosa']]}],
 [[['Format','2 coding + 1 design + behavioral (syllabus); verify karo.'],['Ginti','1e9/din = 11,574 per second (average).']],{title:'Requests per second (asli ginti)',head:['Per din','Per second (avg)'],rows:[['10 lakh','11.57'],['10 crore','1157.4'],['100 crore','11,574']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Problem-Solving Framework: naye sawal ka approach.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch66-a.cjs')[0].slug,'Agla stage: Advanced Algorithms & Patterns, Bit Manipulation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
