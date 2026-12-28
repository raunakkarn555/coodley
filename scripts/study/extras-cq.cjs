// Extra depth for Stage 4.6 · Advanced DP · 14 topics
const T=[...require('./ch71-a.cjs'),...require('./ch71-b.cjs'),...require('./ch71-c.cjs'),...require('./ch71-d.cjs')].map(t=>t.slug);
const P=require('./ch70-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Framework','State, transition, base, order.'],['Order','Chhote se bade.']],{title:'DP ke chaar hisse',head:['Hissa','Sawal'],rows:[['State','Kya yaad rakhna?'],['Transition','Agla kaise?'],['Base','Shuruaat?'],['Order','Kis kram me?']]}],
 [[['Mask','Bit i = cheez i li.'],['2^n','n <= ~20.']],{title:'Bitmask ki basic ops',head:['Kaam','Code'],rows:[['Bit check','mask >> i & 1'],['Bit set','mask | (1 << i)'],['Bit hatao','mask & ~(1 << i)']]}],
 [[['Held-Karp','dp[mask][last].'],['Memory','n=24 ~1611 MB.']],{title:'Held-Karp (asli)',head:['n','Time'],rows:[['16','21.6 ms'],['18','77.2 ms (18.9 MB)']]}],
 [[['Subset','Bitmask partition.'],['Judge','Nahi chalaya.']],{title:'Teen sawal',head:['Sawal','State'],rows:[['Shortest Path Visiting All Nodes','(mask, node)'],['Partition to K Equal Sum Subsets','mask'],['Ways to Wear Different Hats','(hat, mask of people)']]}],
 [[['Assignment','dp[mask] = pehli i cheezein.'],['Submask','3^n.']],{title:'Asli numbers',head:['Cheez','Natija'],rows:[['Assignment n=22','292.7 ms (16.8 MB)'],['Submask n=18','387,158,345 iterations, 243.2 ms'],['SOS n=22','119.0 ms']]}],
 [[['tight','N ke prefix par.'],['Memo','Sirf !tight par.']],{title:'Digit DP (asli)',head:['Cheez','Natija'],rows:[['N=1e18, sum 81','0.121 ms, 3116 states'],['Brute','0 mismatch / 3000']]}],
 [[['started','Leading zero flag.'],['Judge','Nahi chalaya.']],{title:'Teen sawal (asli)',head:['Sawal','Natija'],rows:[['Unique digits 1..9,876,543,210','8,877,690 (2.63 ms)'],['Digit Count formula 1..N','0 mismatch / 3000']]}],
 [[['Rerooting','Do pass.'],['Iterative','Order se.']],{title:'Tree DP states',head:['State','Matlab'],rows:[['in / out','Li / nahi li'],['down','Subtree ke andar'],['up','Subtree ke bahar']]}],
 [[['Negative','max(0, down).'],['Frame','General trees par jaancha.']],{title:'n=1e6 (asli)',head:['Tareeka','Time'],rows:[['Independent set DP','88.8 ms'],['Iterative chain','17.9 ms'],['Recursive chain','Crash']]}],
 [[['sz','n - sz[v].'],['Brute est','Andaza.']],{title:'Rerooting (asli)',head:['n','Time'],rows:[['20,000','0.7 ms (brute 7850.3 ms)'],['1e5','9.7 ms'],['1e6','150.2 ms']]}],
 [[['Rolling','Do rows.'],['CHT','Monotone deque.']],{title:'Optimisations (asli)',head:['Cheez','Natija'],rows:[['LCS 5000x5000 full','102.3 ms, 100.0 MB'],['LCS do rows','45.0 ms, 0.04 MB'],['CHT n=1e6','18.2 ms']]}],
 [[['E','1 + weighted jod.'],['Float','Tolerance.']],{title:'Probability DP (asli)',head:['Cheez','Natija'],rows:[['Rolls to 100 (DP)','29.0476'],['Simulation (seed 31)','29.0464'],['Coupon n=50','224.960267']]}],
 [[['n','Pehle constraint.'],['Memory','2^n x gunak.']],{title:'Pehchan (asli)',head:['Cheez','Natija'],rows:[['Held-Karp n=18','77.2 ms'],['Assignment n=22','292.7 ms'],['2^24 ints','67.1 MB']]}],
 [[['Example','Chhota N se dikhao.'],['tight','Prefix barabar.']],{title:'Digit DP (asli)',head:['Cheez','Natija'],rows:[['N=1e8 sum 40 DP','0.029 ms'],['N=1e8 sum 40 brute','856.2 ms'],['Count','4,303,545']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Advanced Graphs.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch72-a.cjs')[0].slug,'Agla chapter: String Algorithms.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
