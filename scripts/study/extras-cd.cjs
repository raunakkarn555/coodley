// Extra depth for Stage 4.4 · Sorting Algorithms · 10 topics
const T=[...require('./ch58-a.cjs'),...require('./ch58-b.cjs'),...require('./ch58-c.cjs'),...require('./ch58-d.cjs')].map(t=>t.slug);
const P=require('./ch57-c.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
module.exports = {
[T[0]]: { deep:[['Insertion','Lagbhag-sorted par ~n tulna (asli 0.6 ms).'],['Selection','Hamesha n(n-1)/2 tulna, unstable.']],
  compare:{title:'O(n²) sorts',head:['Sort','Sorted par','Stable','Swaps'],rows:[['Bubble (early exit)','O(n)','Haan','Zyada'],['Selection','O(n²)','Nahi','Kam (n)'],['Insertion','O(n)','Haan','Zyada']]},
  before:[[P,'Tries & Advanced Structures practice.']], after:nx(0) },
[T[1]]: { deep:[['Stable','Barabar par left pehle.'],['Inversions','Right chhota to c += m - i.']],
  compare:{title:'Merge vs std::sort (asli, n=1e6)',head:['Sort','Time'],rows:[['Apna merge','104.7 ms'],['std::stable_sort','88.8 ms'],['std::sort','72.0 ms']]},
  before:pv(1), after:nx(1) },
[T[2]]: { deep:[['Pivot','Random pivot se worst bachta.'],['Duplicate','3-way partition.']],
  compare:{title:'Partition tareeke',head:['Tareeka','Note'],rows:[['Lomuto','Saral, zyada swap'],['Hoare','Kam swap, boundary dhyan'],['3-way','Duplicate ke liye']]},
  before:pv(2), after:nx(2) },
[T[3]]: { deep:[['Prefix sum','Stable output ke liye.'],['Range','k n se bahut bada to nahi.']],
  compare:{title:'Counting vs std::sort (asli, n=1e6)',head:['k','Counting','std::sort'],rows:[['1000','5.1 ms','41.8 ms'],['1 crore','49.2 ms','71.6 ms']]},
  before:pv(3), after:nx(3) },
[T[4]]: { deep:[['LSD','Chhote digit pehle, har round stable.'],['Negative','Sign bit flip.']],
  compare:{title:'Radix vs std::sort (asli)',head:['Data','Radix','std::sort'],rows:[['u32 n=1e6','20.2 ms','68.3 ms'],['8-letter strings n=1e5','10.3 ms','20.7 ms']]},
  before:pv(4), after:nx(4) },
[T[5]]: { deep:[['Uniform','Tab O(n) average.'],['Skew','Ek bucket me ghus gaya to O(n²).']],
  compare:{title:'Non-comparison sorts',head:['Sort','Chahiye'],rows:[['Counting','Chhoti integer range'],['Radix','Fixed-length keys'],['Bucket','Uniform distribution']]},
  before:pv(5), after:nx(5) },
[T[6]]: { deep:[['In-place','O(1) extra memory.'],['Unstable','Asli: 9 ulti jodi.']],
  compare:{title:'O(n log n) sorts',head:['Sort','Worst','Memory','Stable'],rows:[['Merge','O(n log n)','O(n)','Haan'],['Quick','O(n²)','O(log n)','Nahi'],['Heap','O(n log n)','O(1)','Nahi']]},
  before:pv(6), after:nx(6) },
[T[7]]: { deep:[['Runs','Pehle se sorted hisse dhoondta.'],['Asli','Sorted 1 lakh par 99,999 tulna.']],
  compare:{title:'Timsort tulna (Python, n=1e5)',head:['Input','Compares'],rows:[['Random','1,531,969'],['Sorted','99,999'],['100 runs','771,873'],['Sorted + 100 swaps','112,323']]},
  before:pv(7), after:nx(7) },
[T[8]]: { deep:[['Ek taraf','Partition ke baad sirf ek taraf.'],['Pivot','Random pivot.']],
  compare:{title:'Kth chhota (asli, n=1e6 median)',head:['Tareeka','Time'],rows:[['Poora sort','70.7 ms'],['Quickselect','9.8 ms'],['nth_element','8.1 ms']]},
  before:pv(8), after:nx(8) },
[T[9]]: { deep:[['Stability','Asli: std::sort 551 ulti jodi.'],['Memory','Merge O(n), quick in-place.']],
  compare:{title:'Merge vs quick',head:['Baat','Merge','Quick'],rows:[['Stable','Haan','Nahi'],['Worst','O(n log n)','O(n²)'],['Memory','O(n)','O(log n)'],['Linked list','Natural','Mushkil']]},
  before:pv(9), after:[[require('./ch59-a.cjs')[0].slug,'Agla chapter: Binary Search.']] },
};
