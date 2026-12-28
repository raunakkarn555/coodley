// Extra depth for Stage 4.6 · Bit Manipulation · 13 topics
const T=[...require('./ch66-a.cjs'),...require('./ch66-b.cjs'),...require('./ch66-c.cjs')].map(t=>t.slug);
const P=require('./ch65-b.cjs').slice(-1)[0].slug;
const X=[
 [[['-x','~x + 1.'],['Asli','int8: -(-128) = -128.']],{title:'Signed (two\'s complement)',head:['Bits','Range'],rows:[['int8','-128 se 127'],['int16','-32768 se 32767'],['int32','-2^31 se 2^31 - 1']]}],
 [[['Jod','a + b == (a ^ b) + 2 * (a & b) (asli).'],['Shift','-7 >> 1 = -4, -7 / 2 = -3 (asli).']],{title:'Operators',head:['Operator','Kaam'],rows:[['&','Dono 1 to 1'],['|','Koi 1 to 1'],['^','Alag to 1'],['~','Ulta'],['<< / >>','2^k se guna / bhaag (floor)']]}],
 [[['Priority','x & 1 == 0 galat (asli 50/100).'],['Bade i','1LL << i.']],{title:'i-wa bit',head:['Kaam','Code'],rows:[['Get','(x >> i) & 1'],['Set','x | (1 << i)'],['Clear','x & ~(1 << i)'],['Toggle','x ^ (1 << i)']]}],
 [[['Kernighan','x &= x - 1.'],['Asli','Sparse par 20.3 vs 486.6 ms.']],{title:'Popcount 2e7 random 64-bit (asli)',head:['Tareeka','Time'],rows:[['builtin','107.7 ms'],['Kernighan','414.0 ms'],['Loop','902.2 ms']]}],
 [[['Asli','Saare 2^32 par 32 powers of two.'],['lowbit','x & (0u - x), 0 violations.']],{title:'Power of two',head:['Jaanch','Ginti (2^32 unsigned)'],rows:[['n > 0 && (n & (n - 1)) == 0','32'],['(n & (n - 1)) == 0 bina n > 0','33']]}],
 [[['Aliasing','Khud se XOR-swap: 7 se 0 (asli).'],['Formula','0 se n ka XOR, n % 4.']],{title:'XOR niyam',head:['Niyam','Matlab'],rows:[['a ^ a','0'],['a ^ 0','a'],['(a ^ b) ^ b','a'],['Commutative + associative','Kram/bracket se farq nahi']]}],
 [[['XOR','n=1e7: 4.0 ms.'],['Hash','3040.7 ms.']],{title:'Single Number I (asli, n=1e7)',head:['Tareeka','Time'],rows:[['XOR','4.0 ms'],['Sort','887.3 ms'],['Hash map','3040.7 ms']]}],
 [[['Reverse','Swap-steps 67.1 vs loop 584.9 ms (5e7).'],['Overflow','n(n+1)/2: long long ya XOR.']],{title:'Chaar sawal',head:['Sawal','Tareeka'],rows:[['Missing Number','XOR ya jod'],['1 Bits','Kernighan/popcount'],['Counting Bits','dp[i >> 1] + (i & 1)'],['Reverse Bits','Swap-steps']]}],
 [[['3^n','Saare submasks: n=16 par 43,046,721.'],['Asli','n=24: 20.6 vs 72.4 ms.']],{title:'n=24 subsets (asli)',head:['Tareeka','Time'],rows:[['Bitmask loop','20.6 ms'],['Recursion','72.4 ms']]}],
 [[['Trie','n=2e5: 149.7 ms.'],['Divide','INT_MIN / -1 clamp.']],{title:'Max XOR (asli)',head:['Tareeka','n','Time'],rows:[['Trie','2e5','149.7 ms'],['Prefix-set','2e5','606.8 ms'],['Brute','2e4','124.2 ms']]}],
 [[['Sieve','12.5 MB vs 100.0 MB.'],['Limit','n <= ~20-24 bitmask DP.']],{title:'Sieve N=1e8 (asli)',head:['Tareeka','Time','Memory'],rows:[['char array','705.4 ms','100.0 MB'],['bit array','416.8 ms','12.5 MB']]}],
 [[['Salah','Meri; asli interview alag.'],['Asli','5e7 swaps: noise jaisa farq.']],{title:'Swap tareeke (asli, 5e7)',head:['Tareeka','Time'],rows:[['XOR','33.9 ms'],['temp','42.1 ms'],['std::swap','39.5 ms']]}],
 [[['Edge','INT_MIN: unsigned se sahi.'],['Time','O(n) time, O(1) space.']],{title:'Do singles',head:['Kadam','Kaam'],rows:[['1','Sab ka XOR = a ^ b'],['2','Ek set bit chuno'],['3','Do group, alag XOR']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'LeetCode Study Plan: interview ki taiyaari.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch67-a.cjs')[0].slug,'Agla chapter: Union-Find (DSU).']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
