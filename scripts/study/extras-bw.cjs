// Extra depth for Stage 4.3 · Arrays & Strings · 7 topics
const T=[...require('./ch51-a.cjs'),...require('./ch51-b.cjs'),...require('./ch51-c.cjs')].map(t=>t.slug);
const C=require('./ch50-b.cjs').slice(-1)[0].slug;
module.exports = {
[T[0]]: { deep:[['Rotate','Teen reverse: poora, pehle k, baaki n-k.'],['Merge','Peeche se bharo, warna overwrite.']],
  compare:{title:'Rotate tareeke',head:['Tareeka','Time','Space'],rows:[['Naive','O(nk)','O(1)'],['Extra array','O(n)','O(n)'],['3-reverse','O(n)','O(1)']]},
  before:[[C,'Prefix sum practice.']], after:[[T[1],'Matrix.']] },
[T[1]]: { deep:[['Transpose','j > i par hi swap.'],['Zeroes','Pehli row/column ko flag banao.']],
  compare:{title:'Matrix kaam',head:['Kaam','Time','Space'],rows:[['Rotate 90','O(n²)','O(1)'],['Spiral','O(mn)','O(1)'],['Set zeroes','O(mn)','O(1)']]},
  before:[[T[0],'Array manipulation.']], after:[[T[2],'Kadane.']] },
[T[2]]: { deep:[['Sab negative','best ko 0 se shuru mat karo.'],['Circular','max(normal, total - min).']],
  compare:{title:'Max subarray',head:['Tareeka','Time'],rows:[['O(n³) brute','n³'],['Prefix / brute','n²'],['Kadane','n']]},
  before:[[T[1],'Matrix.']], after:[[T[3],'Majority vote.']] },
[T[3]]: { deep:[['Verify','Candidate ko ginti se pakka karo.'],['n/3','Do candidates.']],
  compare:{title:'Majority tareeke',head:['Tareeka','Time','Space'],rows:[['Hash','O(n)','O(n)'],['Sort','O(n log n)','O(1)'],['Boyer-Moore','O(n)','O(1)']]},
  before:[[T[2],'Kadane.']], after:[[T[4],'Strings.']] },
[T[4]]: { deep:[['KMP','Mismatch par T me peeche nahi, P ka pointer lps par.'],['Rabin-Karp','Hit par asli tulna.']],
  compare:{title:'Matching',head:['Tareeka','Worst','Space'],rows:[['Naive','O(nm)','O(1)'],['KMP','O(n+m)','O(m)'],['Rabin-Karp','O(nm) (average O(n+m))','O(1)']]},
  before:[[T[3],'Majority vote.']], after:[[T[5],'Two pointers on strings.']] },
[T[5]]: { deep:[['In-place','Poori ulta, phir har shabd ulta.'],['Dono option','Palindrome II me l ya r dono hatao.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Reverse words','Reverse + read/write pointer'],['Valid palindrome II','Opposite ends + ek skip']]},
  before:[[T[4],'String problems.']], after:[[T[6],'Practice.']] },
[T[6]]: { deep:[['Jaanch','Sample + random brute; LeetCode judge nahi chala.'],['Word search','Backtracking exponential; pruning bolo.']],
  compare:{title:'Sawal',head:['Sawal','Pattern'],rows:[['Rotate Image','Transpose + reverse'],['Spiral','Seemayein'],['Word Search','DFS backtracking'],['Jump Game','Greedy far'],['Rain Water','Do pointers']]},
  before:[[T[5],'String two pointers.']], after:[[require('./ch52-a.cjs')[0].slug,'Agla chapter: Hash Maps & Sets.']] },
};
