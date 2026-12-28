// Extra depth for Stage 4.4 · Binary Search · 7 topics
const T=[...require('./ch59-a.cjs'),...require('./ch59-b.cjs')].map(t=>t.slug);
const P=require('./ch58-d.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
module.exports = {
[T[0]]: { deep:[['Overflow','lo + (hi - lo) / 2, (lo+hi)/2 nahi.'],['Kadam','Max floor(log2 n) + 1.']],
  compare:{title:'Search tareeke (asli, n=1e7, 1e6 queries)',head:['Tareeka','Time'],rows:[['Apna binary search','374.4 ms'],['std::lower_bound','399.5 ms'],['Seedha loop','~22 minute (andaza)']]},
  before:[[P,'Sorting interview.']], after:nx(0) },
[T[1]]: { deep:[['Monotonic','check(x) ek point ke baad hamesha true.'],['Asli','Non-monotonic par 2597/3000 galat.']],
  compare:{title:'Template',head:['Chahiye','Update'],rows:[['Min jo chale','if ok hi = mid else lo = mid + 1'],['Max jo chale','if ok lo = mid else hi = mid - 1 (upper mid)']]},
  before:pv(1), after:nx(1) },
[T[2]]: { deep:[['lb vs ub','< vs <= ka fark.'],['Count','ub - lb.']],
  compare:{title:'lower_bound vs upper_bound',head:['Naam','Pehla index jahan'],rows:[['lower_bound','a[i] >= v'],['upper_bound','a[i] > v']]},
  before:pv(2), after:nx(2) },
[T[3]]: { deep:[['Sorted taraf','a[lo] <= a[mid] to left sorted.'],['Duplicates','Worst O(n) (asli 5,00,001 kadam).']],
  compare:{title:'Rotated',head:['Version','Time'],rows:[['Distinct','O(log n)'],['Duplicates','O(n) worst']]},
  before:pv(3), after:nx(3) },
[T[4]]: { deep:[['Type 1','Flatten, 1D binary search.'],['Type 2','Top-right staircase.']],
  compare:{title:'Matrix search',head:['Type','Tareeka','Time'],rows:[['Row-start > prev row end','1D binary search','O(log RC)'],['Row + column sorted','Staircase','O(R + C)']]},
  before:pv(4), after:nx(4) },
[T[5]]: { deep:[['Plateau','Flat hisse par ternary galat (asli 21/3000).'],['Slope','a[m] < a[m+1] par binary search.']],
  compare:{title:'Peak dhoondna',head:['Tareeka','Shart'],rows:[['Ternary','Strictly unimodal'],['Binary on slope','Strictly unimodal array']]},
  before:pv(5), after:nx(5) },
[T[6]]: { deep:[['Jaanch','Apne experiments; LeetCode judge nahi chala.'],['Median','Partition se 0.003 ms vs merge 13.18 ms.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Binary Search','Classic'],['Rotated Search / Min','Sorted taraf'],['Median of Two','Partition'],['Koko','Answer space']]},
  before:pv(6), after:[[require('./ch60-a.cjs')[0].slug,'Agla chapter: Recursion & Backtracking.']] },
};
