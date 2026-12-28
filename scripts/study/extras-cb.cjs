// Extra depth for Stage 4.3 · Heaps & Priority Queues · 8 topics
const T=[...require('./ch56-a.cjs'),...require('./ch56-b.cjs'),...require('./ch56-c.cjs')].map(t=>t.slug);
const P=require('./ch55-d.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
module.exports = {
[T[0]]: { deep:[['Formula','Parent (i-1)/2, bachche 2i+1, 2i+2.'],['Sorted nahi','Sirf parent <= bachche.']],
  compare:{title:'Heap vs BST',head:['Baat','Heap','BST'],rows:[['Min/max','O(1)','O(h)'],['Search','O(n)','O(h)'],['Order','Sirf parent-bachche','Left < node < right']]},
  before:[[P,'Trees & BST practice.']], after:nx(0) },
[T[1]]: { deep:[['Heapify','Neeche se upar sift-down, O(n).'],['Asli','cmp/n lagbhag 1.88.']],
  compare:{title:'Build tareeke',head:['Tareeka','Time'],rows:[['n inserts','O(n log n)'],['Heapify','O(n)']]},
  before:pv(1), after:nx(1) },
[T[2]]: { deep:[['Default','C++ max-heap, Java min-heap.'],['Limit','Decrease-key nahi.']],
  compare:{title:'C++ vs Java',head:['Baat','C++ priority_queue','Java PriorityQueue'],rows:[['Default','Max-heap','Min-heap'],['Top dekhna','top()','peek()'],['Nikalna','pop() (void)','poll()']]},
  before:pv(2), after:nx(2) },
[T[3]]: { deep:[['Min-heap','K bade ke liye size-K min-heap.'],['Bade k','nth_element tez (asli).']],
  compare:{title:'Top K tareeke',head:['Tareeka','Time','Space'],rows:[['Full sort','O(n log n)','O(n)'],['Size-K heap','O(n log k)','O(k)'],['nth_element','O(n) avg','O(n)']]},
  before:pv(3), after:nx(3) },
[T[4]]: { deep:[['Tuple','(value, list, pos).'],['Asli','K=1024 par ek-ek merge 510 ms.']],
  compare:{title:'Merge tareeke',head:['Tareeka','Time','Space'],rows:[['Heap','O(n log K)','O(K)'],['Concat + sort','O(n log n)','O(n)'],['Ek-ek merge','O(nK)','O(n)']]},
  before:pv(4), after:nx(4) },
[T[5]]: { deep:[['Balance','Sizes ka fark <= 1.'],['Median','Barabar size par dono top ka mean.']],
  compare:{title:'Median tareeke',head:['Tareeka','Insert'],rows:[['Do heaps','O(log n)'],['Sorted vector','O(n)']]},
  before:pv(5), after:nx(5) },
[T[6]]: { deep:[['Lazy','Purana entry pop par skip.'],['Negative','Edge negative to Bellman-Ford.']],
  compare:{title:'Shortest path',head:['Algo','Negative edge','Time'],rows:[['Dijkstra (heap)','Nahi','O((n+m) log n)'],['Bellman-Ford','Haan','O(nm)'],['BFS','Unweighted','O(n+m)']]},
  before:pv(6), after:nx(6) },
[T[7]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Overflow','K Closest me long long.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Top K Frequent','Map + size-K min-heap'],['K Closest','Size-K max-heap, squared'],['Median stream','Do heaps'],['Task Scheduler','Formula / max-heap']]},
  before:pv(7), after:[[require('./ch57-a.cjs')[0].slug,'Agla chapter: Tries & Advanced Structures.']] },
};
