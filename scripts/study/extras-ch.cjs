// Extra depth for Stage 4.4 · Dynamic Programming · 16 topics
const T=[...require('./ch62-a.cjs'),...require('./ch62-b.cjs'),...require('./ch62-c.cjs'),...require('./ch62-d.cjs')].map(t=>t.slug);
const P=require('./ch61-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Overlap','fib(35): 2,98,60,703 calls vs memo 69 (asli).'],['Greedy','{1,3,4}, 6: greedy 3, DP 2.']],{title:'DP ki do shart',head:['Shart','Matlab'],rows:[['Overlapping subproblems','Wahi chhota sawal baar-baar'],['Optimal substructure','Bade ka best = chhoton ke best se']]}],
 [[['Cache','Array 3.7 ms vs map 15.0 ms (A=1e5).'],['Seema','A=3e5 par segfault (asli).']],{title:'Top-down',head:['Cache','Time (A=1e5)'],rows:[['Array','3.7 ms'],['unordered_map','15.0 ms']]}],
 [[['Kram','Dependency pehle bhare.'],['Asli','A=1e6: 16.5 ms.']],{title:'Top-down vs bottom-up',head:['Baat','Top-down','Bottom-up'],rows:[['Recursion','Haan','Nahi'],['Gehrai seema','Haan','Nahi'],['Sirf zaroori states','Haan','Nahi']]}],
 [[['State','Zaroori parameter na chhoden.'],['Asli','Ways: 9 (orders) vs 4 (combinations).']],{title:'Coin ways A=11 (asli)',head:['Loop','Ginti'],rows:[['Coin bahar','11 combinations'],['Amount bahar','218 orders']]}],
 [[['Robber','dp[i] = max(dp[i-1], dp[i-2] + a[i]).'],['Greedy','Coin change me 794/3000 galat.']],{title:'1D DP',head:['Sawal','Transition'],rows:[['Stairs','dp[n-1] + dp[n-2]'],['Robber','max(skip, take)'],['Coin change','min(dp[a-c] + 1)']]}],
 [[['LCS','Do rows se 100 MB se 40 KB.'],['Edit','Base row/column zaroori.']],{title:'LCS 5000x5000 (asli)',head:['Table','Time','Space'],rows:[['Poori','147.8 ms','100 MB'],['Do rows','57.7 ms','40 KB']]}],
 [[['Disha','1D me j ulta.'],['Asli','Seedha loop 2347/3000 galat.']],{title:'Knapsack n=1000 W=1e5 (asli)',head:['Table','Time','Space'],rows:[['2D','324.1 ms','400 MB'],['1D','111.2 ms','400 KB']]}],
 [[['Disha','Unbounded me j seedha.'],['Kram','Coin bahar = combinations.']],{title:'0/1 vs unbounded',head:['Baat','0/1','Unbounded'],rows:[['Item','Ek baar','Kitni bhi baar'],['1D loop j','Ulta','Seedha']]}],
 [[['LIS','n=1e6: 70.3 ms.'],['Strict','lower vs upper: 1981/3000 alag.']],{title:'LIS tareeke (asli)',head:['Tareeka','n=20,000'],rows:[['O(n^2)','669.8 ms'],['O(n log n)','tez, jawab 269 same']]}],
 [[['Base','Khali string/pattern.'],['Asli','Regex std::regex se 0 mismatch.']],{title:'Wildcard vs Regex',head:['Baat','Wildcard','Regex'],rows:[['*','Kuch bhi','Pichhle akshar ke zero/zyada'],['.','Nahi','Ek akshar']]}],
 [[['Kram','Lambai chhoti se badi.'],['Asli','Matrix chain n=800: 373.3 ms.']],{title:'Matrix chain (asli)',head:['n','Time'],rows:[['200','5.0 ms'],['400','43.2 ms'],['800','373.3 ms']]}],
 [[['Iterative','Lambi tree par recursion crash.'],['Asli','n=2e5: rerooting 9.8 ms.']],{title:'Rerooting (asli)',head:['Tareeka','Time'],rows:[['Rerooting n=2e5','9.8 ms'],['20 sources BFS','62.2 ms (sab ~622 s andaza)']]}],
 [[['Bits','popcount, shift.'],['Asli','n=11: 43.6 ms vs 0.26 ms.']],{title:'TSP bitmask (asli)',head:['n','Time'],rows:[['16','15.5 ms'],['18','72.8 ms'],['20','352.6 ms']]}],
 [[['Robber','n=1e7: 75.4 ms vs 9.7 ms.'],['Seema','Path chahiye to table rakho.']],{title:'Space optimization (asli)',head:['Sawal','Pehle','Baad me'],rows:[['LCS','100 MB','40 KB'],['Knapsack','400 MB','400 KB'],['Robber n=1e7','80 MB','O(1)']]}],
 [[['Judge','LeetCode/NeetCode nahi chala.'],['Jaanch','Brute se 0 mismatch.']],{title:'Pattern',head:['Sawal','Trick'],rows:[['Decode Ways','dp[i-1], dp[i-2]'],['Word Break','Dictionary ke har word par'],['Target Sum','Subset-sum me badlo'],['Palindromic Substring','Centre se failao']]}],
 [[['Dhancha','Brute, overlap, state, transition.'],['Greedy','Counter-example dikhao.']],{title:'Coin change walk-through',head:['Step','Kya'],rows:[['State','amount a'],['Transition','min(dp[a-c] + 1)'],['Base','dp[0] = 0'],['Time','O(amount * coins)']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Graph Algorithms practice.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch63-a.cjs')[0].slug,'Agla chapter: Greedy Algorithms.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
