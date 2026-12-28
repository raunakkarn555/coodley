// Extra depth for Stage 4.3 · Tries & Advanced Structures · 9 topics
const T=[...require('./ch57-a.cjs'),...require('./ch57-b.cjs'),...require('./ch57-c.cjs')].map(t=>t.slug);
const P=require('./ch56-c.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
module.exports = {
[T[0]]: { deep:[['Flag','search me end flag zaroori.'],['Memory','26-array trie ~116 MB (2 lakh shabd, asli).']],
  compare:{title:'Trie vs hash set',head:['Baat','Trie','Hash set'],rows:[['Prefix query','Haan','Nahi'],['Exact search','O(L)','O(L) avg'],['Memory','Zyada','Kam']]},
  before:[[P,'Heaps practice.']], after:nx(0) },
[T[1]]: { deep:[['Prefix','Autocomplete, spell check, routing.'],['Asli','Word Search II me trie chhote board par dheema.']],
  compare:{title:'Use case',head:['Kaam','Trie ka role'],rows:[['Autocomplete','Prefix tak chalo, neeche DFS'],['Word Search II','Shabdon ka trie, ek DFS'],['IP routing','Longest prefix match']]},
  before:pv(1), after:nx(1) },
[T[2]]: { deep:[['Merge','Ek-bachcha non-word nodes jodo.'],['Asli','Dense trie (alphabet 2) me fayda 0.']],
  compare:{title:'Plain vs radix',head:['Baat','Plain trie','Radix tree'],rows:[['Edge','1 akshar','Substring'],['Nodes (26 akshar, 1 lakh)','5,57,174','~1,27,256'],['Code','Saral','Split wala mushkil']]},
  before:pv(2), after:nx(2) },
[T[3]]: { deep:[['Layout','Bottom-up 2n, leaf t[n+i].'],['Half-open','Query [l, r).']],
  compare:{title:'Range query tareeke',head:['Tareeka','Query','Update'],rows:[['Seedha loop','O(n)','O(1)'],['Prefix sum','O(1)','O(n)'],['Segment tree','O(log n)','O(log n)']]},
  before:pv(3), after:nx(3) },
[T[4]]: { deep:[['Tag','Baad me bachchon par karna.'],['Push','Query me bhi push down.']],
  compare:{title:'Range add + sum',head:['Tareeka','Time'],rows:[['Element-wise update','O(n log n)'],['Lazy segment tree','O(log n)']]},
  before:pv(4), after:nx(4) },
[T[5]]: { deep:[['Bit','i & -i sabse neeche ka set bit.'],['Delta','Update me delta jodo.']],
  compare:{title:'Fenwick vs segment tree',head:['Baat','Fenwick','Segment tree'],rows:[['Memory','n','2n / 4n'],['Min/max range','Nahi','Haan'],['Code','Chhota','Lamba']]},
  before:pv(5), after:nx(5) },
[T[6]]: { deep:[['Tricks','Path compression + rank.'],['Asli','Bina dono n=1 lakh par 11 second.']],
  compare:{title:'DSU variants',head:['Variant','Asli (random 2e6 unions)'],rows:[['Sirf compression','123.0 ms'],['Sirf rank','106.3 ms'],['Dono','63.6 ms']]},
  before:pv(6), after:nx(6) },
[T[7]]: { deep:[['Kruskal','Sort + DSU cycle check.'],['Islands','Successful unite par count--.']],
  compare:{title:'MST tareeke',head:['Tareeka','Kaam'],rows:[['Kruskal','Edges sort + DSU'],['Prim','Heap + adjacency']]},
  before:pv(7), after:nx(7) },
[T[8]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Pattern','Prefix = trie; group = DSU.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Implement Trie','26-array + end flag'],['Word Search II','Trie + DFS'],['Number of Islands','DSU ya DFS'],['Range Sum Mutable','Fenwick / segment tree']]},
  before:pv(8), after:[[require('./ch58-a.cjs')[0].slug,'Agla stage: Algorithms, Sorting.']] },
};
