// Extra depth for Stage 4.3 · Stacks & Queues · 8 topics
const T=[...require('./ch53-a.cjs'),...require('./ch53-b.cjs'),...require('./ch53-c.cjs')].map(t=>t.slug);
const C=require('./ch52-b.cjs').slice(-1)[0].slug;
module.exports = {
[T[0]]: { deep:[['Call stack','Har call ka frame; recursion gehri to overflow (limit 8 MB asli).'],['Precedence','Left-to-right ke liye top >= naya par laga do.']],
  compare:{title:'Stack banane ke tareeke',head:['Tareeka','Speed (asli)','Memory'],rows:[['vector','Sabse tez','Contiguous'],['std::stack (deque)','Tez','Blocks'],['linked list','~10 guna dheema','Har node alag']]},
  before:[[C,'Hash maps practice.']], after:[[T[1],'Monotonic stack.']] },
[T[1]]: { deep:[['Invariant','Stack me ghatte values ke indices jinka jawab baaki.'],['Duplicate','Strict < ya <= ka asar.']],
  compare:{title:'Next greater tareeke',head:['Tareeka','Worst','Space'],rows:[['Brute','O(n²)','O(1)'],['Monotonic stack','O(n)','O(n)']]},
  before:[[T[0],'Stack.']], after:[[T[2],'Queue.']] },
[T[2]]: { deep:[['BFS','Visited push par mark karo.'],['Queue do stack se','Amortized O(1).']],
  compare:{title:'Queue banane ke tareeke',head:['Tareeka','Speed (asli)','Dhyan'],rows:[['std::queue','Tez','Standard'],['vector + head','Sabse tez','Memory wapas nahi'],['erase(begin)','O(n²)','Mat use karo']]},
  before:[[T[1],'Monotonic stack.']], after:[[T[3],'Deque.']] },
[T[3]]: { deep:[['Andar','Blocks ki array (C++); circular array (Java ArrayDeque).'],['0-1 BFS','0-weight par push_front.']],
  compare:{title:'Deque vs vector',head:['Baat','vector','deque'],rows:[['Aage insert','O(n)','O(1)'],['Random access','O(1) tez','O(1) thoda dheema'],['Memory','Contiguous','Blocks']]},
  before:[[T[2],'Queue.']], after:[[T[4],'Ring buffer.']] },
[T[4]]: { deep:[['Full vs empty','Count rakho ya ek slot khaali.'],['Mask','Power-of-two cap par & (cap-1).']],
  compare:{title:'Full/empty hal',head:['Hal','Capacity','Dhyan'],rows:[['count variable','Poori','Ek extra int'],['ek slot khaali','cap-1','Count nahi chahiye'],['badhta pointer','Poori','Unsigned wrap']]},
  before:[[T[3],'Deque.']], after:[[T[5],'LRU cache.']] },
[T[5]]: { deep:[['splice','List node ko O(1) me aage le jata.'],['LinkedHashMap','Java me accessOrder = true.']],
  compare:{title:'LRU parts',head:['Part','Kaam','Time'],rows:[['Hash map','Key se node','O(1)'],['Doubly list','Kram badalna','O(1)'],['Dono','get/put','O(1)']]},
  before:[[T[4],'Ring buffer.']], after:[[T[6],'Histogram.']] },
[T[6]]: { deep:[['Sentinel','Ant me 0 se sab pop.'],['Maximal rectangle','Har row ek histogram.']],
  compare:{title:'Histogram tareeke',head:['Tareeka','Time'],rows:[['Brute','O(n²)'],['Stack','O(n)']]},
  before:[[T[5],'LRU cache.']], after:[[T[7],'Practice.']] },
[T[7]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Invariant','Har dhaanche ka invariant bolo.']],
  compare:{title:'Pattern',head:['Sawal','DS'],rows:[['Valid Parentheses','Stack'],['Min Stack','Stack + min'],['Daily Temperatures','Monotonic stack'],['Sliding Window Max','Monotonic deque'],['LRU','Hash + doubly list']]},
  before:[[T[6],'Histogram.']], after:[[require('./ch54-a.cjs')[0].slug,'Agla chapter: Linked Lists.']] },
};
