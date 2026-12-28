// Extra depth for Stage 4.4 · Recursion & Backtracking · 10 topics
const T=[...require('./ch60-a.cjs'),...require('./ch60-b.cjs'),...require('./ch60-c.cjs'),...require('./ch60-d.cjs')].map(t=>t.slug);
const P=require('./ch59-b.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
module.exports = {
[T[0]]: { deep:[['Base case','Iske bina segfault (asli).'],['Stack','-O0 par ~2.56 lakh ok, 5.12 lakh crash.']],
  compare:{title:'Recursion vs loop',head:['Baat','Recursion','Loop'],rows:[['Stack','O(depth)','O(1)'],['Tree-jaisa sawal','Saaf','Mushkil'],['Gehrai seema','Haan','Nahi']]},
  before:[[P,'Binary Search practice.']], after:nx(0) },
[T[1]]: { deep:[['Calls','fib(n): 2*fib(n+1)-1.'],['Memo','fib(40) 79 calls (asli).']],
  compare:{title:'fib(40) (asli)',head:['Tareeka','Calls','Time'],rows:[['Naive','33,11,60,281','197.6 ms'],['Memo','79','0.0015 ms']]},
  before:pv(1), after:nx(1) },
[T[2]]: { deep:[['TCO','Guarantee nahi.'],['Asli','-O0 par tail bhi crash.']],
  compare:{title:'Non-tail vs tail',head:['Form','Jawab banana'],rows:[['Non-tail','Call ke baad jodna'],['Tail','Accumulator me jod chalta']]},
  before:pv(2), after:nx(2) },
[T[3]]: { deep:[['Unchoose','Bhoolne par outputs bigadte (asli).'],['Copy','Save karte waqt copy.']],
  compare:{title:'Backtracking vs brute',head:['Baat','Brute','Backtracking'],rows:[['Check','Baad me','Beech raaste me'],['Pruning','Nahi','Haan']]},
  before:pv(3), after:nx(3) },
[T[4]]: { deep:[['2^n','Har element lo ya chhodo.'],['Skip','i > start aur barabar to skip.']],
  compare:{title:'Subsets tareeke (asli n=24)',head:['Tareeka','Time'],rows:[['Bitmask','30.7 ms'],['Recursion','116.5 ms']]},
  before:pv(4), after:nx(4) },
[T[5]]: { deep:[['n!','n=10 par 36,28,800.'],['Duplicate','Formula n!/prod(c!).']],
  compare:{title:'Permutations tareeke (asli n=10)',head:['Tareeka','Time'],rows:[['Swap recursion','28.5 ms'],['next_permutation','11.0 ms']]},
  before:pv(5), after:nx(5) },
[T[6]]: { deep:[['Pruning','C(30,25) par 1,458x kam nodes (asli).'],['Start','Repeat rokta.']],
  compare:{title:'Nodes C(30,25) (asli)',head:['Tareeka','Nodes'],rows:[['Bina pruning','1,07,37,09,893'],['Pruning','7,36,281']]},
  before:pv(6), after:nx(6) },
[T[7]]: { deep:[['N-Queens','n=8: 92, n=12: 14,200.'],['Heuristic','Naapo, MRV mere code me dheema.']],
  compare:{title:'N-Queens n=10 (asli)',head:['Tareeka','Time'],rows:[['All permutations + check','25.9 ms'],['Array pruning','1.79 ms'],['Bitmask','0.24 ms']]},
  before:pv(7), after:nx(7) },
[T[8]]: { deep:[['IP','Leading zero nahi.'],['Output','All-a n=20: 2^19 partitions.']],
  compare:{title:'Teen sawal',head:['Sawal','Choose kya'],rows:[['Letter combos','Digit ka akshar'],['Palindrome partition','Cut ki jagah'],['Restore IP','Hisse ki lambai 1-3']]},
  before:pv(8), after:nx(8) },
[T[9]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Dhancha','Choose, explore, unchoose.']],
  compare:{title:'Pattern',head:['Sawal','Trick'],rows:[['Subsets II','Sort + skip'],['Permutations II','used[i-1] skip'],['Combination Sum','Start index'],['N-Queens / Sudoku','Pruning']]},
  before:pv(9), after:[[require('./ch61-a.cjs')[0].slug,'Agla chapter: Graph Algorithms.']] },
};
