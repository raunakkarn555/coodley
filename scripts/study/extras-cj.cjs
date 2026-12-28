// Extra depth for Stage 4.5 · Problem-Solving Framework · 8 topics
const T=[...require('./ch64-a.cjs'),...require('./ch64-b.cjs')].map(t=>t.slug);
const P=require('./ch63-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Kadam','U, M, P, I, R, E.'],['Asli','Two Sum n=1e5: brute 4273.0 ms, hash 18.8, sort+2ptr 8.2.']],{title:'UMPIRE',head:['Kadam','Kaam'],rows:[['Understand','Sawal + example'],['Match','Pattern'],['Plan','Shabdon me tareeka'],['Implement','Code'],['Review','Trace + edge cases'],['Evaluate','Time/space']]}],
 [[['Kadane','Example par sahi, 312/3000 random par galat.'],['Overflow','2e9 + 2e9 = 4e9 (long long).']],{title:'Edge cases',head:['Case','Kya dekho'],rows:[['Khali / ek element','Index crash'],['Sab negative','Init 0 galat'],['Bade values','int overflow'],['INT_MIN','abs undefined']]}],
 [[['Sanket','Sorted + target: do pointers.'],['Asli','Negatives par sliding window 1193/3000 galat.']],{title:'Pattern sanket (mera tareeka)',head:['Sanket','Pattern'],rows:[['Contiguous + non-negative','Sliding window'],['Contiguous + negatives','Prefix sum + hashmap'],['Unweighted shortest path','BFS'],['Choices + min/max/count','DP']]}],
 [[['Brute','Pehle bolo.'],['Asli','n=1e6: hash-set 301.3 ms vs sort 101.7 ms.']],{title:'Trade-offs',head:['Tareeka','Time','Space'],rows:[['Brute','O(n^2)','O(1)'],['Hash','O(n) avg','O(n)'],['Sort','O(n log n)','kam extra']]}],
 [[['Salah','Naapi nahi; aankda nahi.'],['Namuna','Two Sum narration.']],{title:'Kya bolein',head:['Moment','Bolo'],rows:[['Shuru','Sawal doharao'],['Brute','Idea + dikkat'],['Behtar','Idea + trade-off'],['Atak','Kahan atke']]}],
 [[['Trace','Variables ki table.'],['Edge','[-3, -1] par galat Kadane 0 deta.']],{title:'Test karna',head:['Kadam','Kaam'],rows:[['1','Diya example trace'],['2','Edge cases'],['3','Overflow/bade input'],['4','Brute se milan (practice me)']]}],
 [[['Doubling','O(n^2) ~4x, sort ~2x.'],['Space','Recursion stack bhi.']],{title:'Doubling (asli)',head:['Tareeka','n','Time'],rows:[['O(n^2)','2000 / 4000 / 8000','3.36 / 13.35 / 54.66 ms'],['Sort','1e6 / 2e6 / 4e6','104.2 / 218.9 / 410.2 ms'],['Linear','1e6 / 2e6 / 4e6','0.80 / 1.93 / 3.03 ms']]}],
 [[['Dhancha','Samjho, brute, pattern, behtar, test, complexity.'],['Guarantee','Asli interview alag ho sakta.']],{title:'Longest Consecutive (asli, n=1e6)',head:['Tareeka','Time'],rows:[['Hash-set','301.3 ms'],['Sort','101.7 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Greedy Algorithms practice.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch65-a.cjs')[0].slug,'Agla chapter: LeetCode Study Plan.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
