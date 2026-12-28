// Extra depth for Stage 4.6 · String Algorithms · 13 topics
const T=[...require('./ch72-a.cjs'),...require('./ch72-b.cjs'),...require('./ch72-c.cjs'),...require('./ch72-d.cjs')].map(t=>t.slug);
const P=require('./ch71-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Worst','Dohrav wala input.'],['Random','Tez.']],{title:'Naive n=1e6 (asli)',head:['Input','Compare','Time'],rows:[['Random m=1000','39,789','1.0 ms'],['Worst m=1000','998,001,999','360.5 ms'],['Worst par KMP','-','2.5 ms']]}],
 [[['LPS','Proper prefix = suffix.'],['Fail','k = lps[k-1].']],{title:'LPS example (asli)',head:['String','LPS'],rows:[['abcabcabd','0 0 0 1 2 3 4 5 0'],['aabaaab','0 1 0 1 2 2 3']]}],
 [[['Match','k++.'],['Poora','k = lps[k-1].']],{title:'KMP vs find (asli)',head:['Input','KMP','find'],rows:[['n=1e7 binary m=20','53.3 ms','-'],['Worst n=1e7 m=5001','25.2 ms','741.0 ms']]}],
 [[['Period','n - lps[n-1].'],['Separator','# zaroori.']],{title:'Teen sawal',head:['Sawal','Tareeka'],rows:[['First Occurrence','KMP pehla match'],['Repeated Substring','lps[n-1] > 0 aur n % (n-p) == 0'],['Shortest Palindrome','lps(s + # + rev)']]}],
 [[['Z-box','(l, r) yaad rakho.'],['z[0]','n.']],{title:'Z vs LPS n=1e7 (asli)',head:['Array','Time'],rows:[['Z','79.5 ms'],['LPS','81.1 ms']]}],
 [[['Verify','Hash barabar par compare.'],['Base','Random.']],{title:'Hash collisions (asli)',head:['Mod','Collisions (1e6 strings)'],rows:[['1e9+7','516 (andaza ~500)'],['2^61-1','0'],['2^64 random','0'],['2^64 Thue-Morse','Hash barabar, strings alag']]}],
 [[['Bug','Mul overflow.'],['Monotone','Binary search.']],{title:'LDS n=1e5 (asli)',head:['Alphabet','Lambai','Time'],rows:[['2','31','213.3 ms'],['26','7','147.8 ms']]}],
 [[['d1/d2','Odd aur even.'],['long long','Ginti.']],{title:'All-a (asli)',head:['Tareeka','Time'],rows:[['Manacher n=1e6','8.6 ms'],['Expand n=2e4','128.9 ms']]}],
 [[['SA','Sorted suffixes.'],['LCP','Kasai.']],{title:'n=2e5 (asli)',head:['Cheez','Time'],rows:[['SA random','39.1 ms'],['SA all-a','114.8 ms'],['Kasai','2.6 ms'],['SAM','20.8 ms']]}],
 [[['Trie','Saajhe prefix.'],['Fail','Suffix link.']],{title:'AC vs KMP (asli)',head:['Tareeka','Time'],rows:[['AC K=2000','7.4 ms'],['KMP 200 patterns','271.0 ms'],['KMP 2000 (andaza)','~2710 ms']]}],
 [[['Happy','lps[n-1].'],['i != j','Khud me match nahi.']],{title:'Teen sawal (asli)',head:['Sawal','Natija'],rows:[['Happy prefix vs brute','0/3000'],['Matching vs find','0/3000'],['Manacher n=1e6','8.6 ms']]}],
 [[['Dhaancha','Naive, LPS, KMP, time.'],['Saboot','k <= 2n.']],{title:'Asli numbers',head:['Cheez','Natija'],rows:[['LPS vs brute','0/3000'],['KMP worst','25.2 ms'],['find worst','741.0 ms']]}],
 [[['Do raaste','SA+LCP, hash+BS.'],['Overlap','Pehle poochho.']],{title:'Asli numbers',head:['Tareeka','Time'],rows:[['SA+LCP n=2e5 binary','55.6 ms'],['Hash+BS n=1e5 binary','213.3 ms'],['Brute n=3000','1519.1 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Advanced DP.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch73-a.cjs')[0].slug,'Agla chapter: Intervals & Monotonic Stack/Queue.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
