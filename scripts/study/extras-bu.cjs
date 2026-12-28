// Extra depth for Stage 4.2 · Two Pointers & Sliding Window · 6 topics
const T=[...require('./ch49-a.cjs'),...require('./ch49-b.cjs')].map(t=>t.slug);
const C=require('./ch48-b.cjs').slice(-1)[0].slug;
module.exports = {
[T[0]]: { deep:[['Sorted','Sorted na ho to ek kadam me pata nahi chalta kaunsa pointer hilana; unsorted par 948/5000 galat.'],['Saboot','Jis pointer ko hilate, uska index kabhi jawab nahi ban sakta tha.']],
  compare:{title:'Pair-sum tareeke',head:['Tareeka','Time','Space'],rows:[['Brute','O(n²)','O(1)'],['Hash','O(n)','O(n)'],['Sorted two pointers','O(n)','O(1)']]},
  before:[[C,'Complexity interview.']], after:[[T[1],'Same direction.']] },
[T[1]]: { deep:[['Read/write','Fast padhta, slow likhta; ek pass.'],['Floyd','Mulakat ke baad head se aur mulakat se ek-ek kadam: shuru par milte.']],
  compare:{title:'Duplicate hatana',head:['Tareeka','Kaam'],rows:[['Loop me erase','~n²/2 moves'],['Slow/fast','~n kadam'],['std::unique','~n kadam']]},
  before:[[T[0],'Opposite ends.']], after:[[T[2],'Fixed window.']] },
[T[2]]: { deep:[['Update','sum += naya - purana.'],['Deque','Max ke liye ghatte kram ke candidate index.']],
  compare:{title:'Window max',head:['DS','Time'],rows:[['Brute','O(nk)'],['multiset','O(n log k)'],['Monotonic deque','O(n)']]},
  before:[[T[1],'Slow/fast.']], after:[[T[3],'Variable window.']] },
[T[3]]: { deep:[['Amortized','l aur r dono sirf aage: kul <= 2n.'],['Seema','Negatives par sum-window toot jaata.']],
  compare:{title:'Window prakaar',head:['Prakaar','Kya chahiye'],rows:[['Longest','Valid rakho, bada karo'],['Shortest','Valid hote hi chhota karo'],['Fixed','Size k']]},
  before:[[T[2],'Fixed window.']], after:[[T[4],'kSum.']] },
[T[4]]: { deep:[['Duplicate','i aur l/r par barabar values chhodo.'],['kSum','k-2 tay, baaki two pointers: O(n^(k-1)).']],
  compare:{title:'kSum',head:['Sawal','Time'],rows:[['Two Sum (sorted)','O(n)'],['3Sum','O(n²)'],['4Sum','O(n³)']]},
  before:[[T[3],'Variable window.']], after:[[T[5],'Practice.']] },
[T[5]]: { deep:[['Jaanch','Sample + random brute; LeetCode judge nahi chala.'],['Dhaancha','Brute, dikkat, pattern, code, dry run, complexity, edge.']],
  compare:{title:'Pattern',head:['Sawal','Pattern'],rows:[['Container','Opposite ends'],['3Sum','Sort + two pointers'],['No-repeat','Variable window'],['Min window','Variable window + count']]},
  before:[[T[4],'kSum.']], after:[[require('./ch50-a.cjs')[0].slug,'Agla chapter: Prefix Sum.']] },
};
