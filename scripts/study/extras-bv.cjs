// Extra depth for Stage 4.2 · Prefix Sum & Difference Array · 5 topics
const T=[...require('./ch50-a.cjs'),...require('./ch50-b.cjs')].map(t=>t.slug);
const C=require('./ch49-b.cjs').slice(-1)[0].slug;
module.exports = {
[T[0]]: { deep:[['Sentinel','P[0] = 0 se l = 0 ke liye alag if nahi lagta.'],['Ulta','Sum ka ghatav hota hai, isliye range sum nikalta; max ka nahi.']],
  compare:{title:'Range query',head:['Tareeka','Query','Update'],rows:[['Brute','O(n)','O(1)'],['Prefix','O(1)','O(n)'],['Fenwick/segment tree','O(log n)','O(log n)']]},
  before:[[C,'Pichhla chapter practice.']], after:[[T[1],'2D prefix.']] },
[T[1]]: { deep:[['Inclusion-exclusion','Overlap ek baar ghatao.'],['Padding','(n+1) x (m+1) se kinaare saaf.']],
  compare:{title:'Brute vs 2D prefix',head:['Baat','Brute','Prefix'],rows:[['Query','O(area)','O(1)'],['Build','Nahi','O(nm)'],['Space','O(1)','O(nm)']]},
  before:[[T[0],'1D prefix.']], after:[[T[2],'Difference array.']] },
[T[2]]: { deep:[['Do jagah','d[l] += v, d[r+1] -= v.'],['Ek pass','Overlap ginti sort ke bina.']],
  compare:{title:'Prefix vs difference',head:['Baat','Prefix','Difference'],rows:[['Kaam','Range query','Range update'],['Banana','Jodte hue','Ghatte hue'],['Ulta','Difference ka','Prefix ka']]},
  before:[[T[1],'2D prefix.']], after:[[T[3],'Running sum aur subarray sum k.']] },
[T[3]]: { deep:[['m[0]','Khali prefix ke liye 1.'],['Negative','Window fail, prefix + hash chalta.']],
  compare:{title:'Subarray sum k',head:['Tareeka','Time','Negative'],rows:[['Brute','O(n²)','Haan'],['Window','O(n)','Nahi'],['Prefix + hash','O(n)','Haan']]},
  before:[[T[2],'Difference array.']], after:[[T[4],'Practice.']] },
[T[4]]: { deep:[['Jaanch','Sample + random brute; LeetCode judge nahi chala.'],['Mod','Negative mod ko ((s % k) + k) % k.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['RSQ','Prefix'],['Product except self','Left x right'],['Subarray sum K','Prefix + hash'],['Continuous subarray sum','Prefix mod + hash']]},
  before:[[T[3],'Running sum.']], after:[[require('./ch51-a.cjs')[0].slug,'Agla stage: Arrays & Strings.']] },
};
