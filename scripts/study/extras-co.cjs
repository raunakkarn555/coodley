// Extra depth for Stage 4.6 · Segment Tree & Fenwick Tree · 14 topics
const T=[...require('./ch69-a.cjs'),...require('./ch69-b.cjs'),...require('./ch69-c.cjs'),...require('./ch69-d.cjs')].map(t=>t.slug);
const P=require('./ch68-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Shart','Operation associative.'],['Static','Sirf query ho to prefix sum.']],{title:'n=1e5, 20000 ops (asli)',head:['Tareeka','Time'],rows:[['Naive loop','103.5 ms'],['Prefix rebuild','362.2 ms'],['BIT','1.2 ms'],['Segment tree','1.3 ms']]}],
 [[['lowbit','i & -i.'],['Index','1-indexed, 0 par loop nahi rukta.']],{title:'BIT ke kaam',head:['Kaam','Loop'],rows:[['Update','i += i & -i'],['Prefix query','i -= i & -i'],['Range','prefix(r) - prefix(l-1)']]}],
 [[['Parent','j = i + lowbit(i).'],['Kram','i = 1 se n.']],{title:'Build n=5e6 (asli)',head:['Tareeka','Time'],rows:[['n updates','84.1 ms'],['O(n) build','34.6 ms']]}],
 [[['Difference','d[l] += v, d[r+1] -= v.'],['Do BIT','Range add + range sum.']],{title:'Range add (asli)',head:['Tareeka','Time'],rows:[['Naive n=1e5, 2000 adds','17.0 ms'],['BIT same','0.101 ms'],['BIT n=1e6, 1e6 ops','95.2 ms']]}],
 [[['Rank','Compress ke baad prefix(r - 1).'],['Kram','Peeche se aage.']],{title:'Smaller After Self (asli)',head:['n','BIT','Brute'],rows:[['20,000','2.8 ms','81.1 ms'],['5,00,000','113.6 ms','~50,688 ms (andaza)']]}],
 [[['Size','Recursive 4n, iterative 2n.'],['Query','r exclusive (r + 1).']],{title:'n=1e6 (asli)',head:['Rup','Build','1e6 queries'],rows:[['Recursive','15.1 ms','308.7 ms'],['Iterative','8.8 ms','152.2 ms']]}],
 [[['Identity','Min ke liye bada number.'],['gcd','Combine me Euclid, dheema.']],{title:'n=1e6 (asli)',head:['Operation','Time'],rows:[['gcd build','34.4 ms'],['gcd 1e6 queries','299.2 ms'],['min 1e6 queries','163.7 ms']]}],
 [[['Push-down','Bachchon me jaane se pehle.'],['Tag','x * lambai.']],{title:'Lazy (asli)',head:['Tareeka','Time'],rows:[['Lazy n=2e5, 2e5 ops','81.0 ms'],['Naive 2000 ops','16.9 ms'],['Naive 2e5 (andaza)','~1689 ms']]}],
 [[['Dynamic','Zaroorat par node.'],['Compress','Offline ho to.']],{title:'1e5 inserts (asli)',head:['Tareeka','Time'],rows:[['Dynamic (values<1e9)','45.4 ms, 14,42,989 nodes'],['Compress + BIT','16.8 ms']]}],
 [[['Overflow','Prefix sums long long.'],['p0','p[0] = 0 pehle BIT me.']],{title:'Count of Range Sum (asli, n=2e5)',head:['Tareeka','Time'],rows:[['BIT','46.6 ms'],['Brute n^2 (andaza)','~7602 ms']]}],
 [[['Merge','Adjacent bhi (closed).'],['Format','Half-open vs closed.']],{title:'Teen sawal (asli)',head:['Sawal','Tareeka'],rows:[['Falling Squares','Compress + range chmax'],['Calendar III','Sweep ya dynamic lazy 234.4 ms'],['Range Module','Ordered map']]}],
 [[['Idempotent','min, max, gcd.'],['Sum','Overlap galat (24 vs 15).']],{title:'n=1e6 (asli)',head:['Cheez','Sparse','Segtree'],rows:[['Build','21.2 ms','2.6 ms'],['Memory','80.0 MB','8.0 MB'],['1e7 queries','232.6 ms','1209.4 ms']]}],
 [[['Dhaancha','Operation, update, chunav, number.'],['Mera tareeka','Pehle operation poochho.']],{title:'BIT vs Segment tree (asli)',head:['Cheez','BIT','Segtree'],rows:[['1e6 ops, n=1e6','72.0 ms','77.2 ms'],['Memory','~8 MB','16.0 MB (iter)']]}],
 [[['Static','Updates nahi.'],['Keemat','O(n log n) memory/build.']],{title:'Sparse vs Segtree (asli)',head:['Cheez','Sparse','Segtree'],rows:[['1e7 queries','232.6 ms','1209.4 ms'],['Short range 1e7','120.1 ms','269.0 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Number Theory & Combinatorics.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch70-a.cjs')[0].slug,'Agla chapter: Advanced Graphs.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
