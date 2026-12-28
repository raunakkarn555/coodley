// Extra depth for Stage 4.3 · Hash Maps & Sets · 6 topics
const T=[...require('./ch52-a.cjs'),...require('./ch52-b.cjs')].map(t=>t.slug);
const C=require('./ch51-c.cjs').slice(-1)[0].slug;
module.exports = {
[T[0]]: { deep:[['Load factor','Chaining 1.0 tak theek; open addressing 0.5-0.7 ke baad probes tezi se badhte.'],['Hash','Kharab hash sab ek bucket me: O(n²) kul.']],
  compare:{title:'Collision tareeke',head:['Baat','Chaining','Open addressing'],rows:[['Store','Bucket me list','Seedha array me'],['Cache','Kamzor','Achha'],['Load seema','~1.0','~0.5-0.7']]},
  before:[[C,'Arrays & Strings practice.']], after:[[T[1],'Frequency counting.']] },
[T[1]]: { deep:[['Array','Chhoti range par array sabse tez.'],['Heap','Top K ke liye min-heap size k.']],
  compare:{title:'Frequency store',head:['Store','Time/op','Order'],rows:[['array','O(1)','Index'],['unordered_map','O(1) avg','Nahi'],['map','O(log n)','Sorted']]},
  before:[[T[0],'Hash internals.']], after:[[T[2],'O(1) lookup sawal.']] },
[T[2]]: { deep:[['Pehle dhoondo','Two Sum me map[x] baad me.'],['Do taraf','Isomorphic me dono mapping.']],
  compare:{title:'Group anagrams key',head:['Key','Time per word'],rows:[['Sorted string','O(L log L)'],['26-ginti','O(L)']]},
  before:[[T[1],'Frequency counting.']], after:[[T[3],'Sets.']] },
[T[3]]: { deep:[['Shuruaat','Sirf x-1 na ho to ginti shuru.'],['Floyd','Happy number me O(1) space cycle.']],
  compare:{title:'LCS tareeke',head:['Tareeka','Time','Space'],rows:[['Set + shuruaat','O(n)','O(n)'],['Sort','O(n log n)','O(1)-O(n)']]},
  before:[[T[2],'O(1) lookup.']], after:[[T[4],'Cyclic sort.']] },
[T[4]]: { deep:[['Guard','a[i] != a[c], a[i] != i+1 nahi.'],['Space','O(1) par cache ki wajah se seen[] se dheema.']],
  compare:{title:'Missing/duplicate tareeke',head:['Tareeka','Space','Array badalta?'],rows:[['seen[]','O(n)','Nahi'],['Cyclic sort','O(1)','Haan'],['Negative marking','O(1)','Haan']]},
  before:[[T[3],'Sets.']], after:[[T[5],'Practice.']] },
[T[5]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Worst case','Hash O(n) bolo.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Two Sum','Map complement'],['Group Anagrams','Canonical key'],['Top K','Map + min-heap'],['Longest Consecutive','Set + shuruaat']]},
  before:[[T[4],'Cyclic sort.']], after:[[require('./ch53-a.cjs')[0].slug,'Agla chapter: Stacks & Queues.']] },
};
