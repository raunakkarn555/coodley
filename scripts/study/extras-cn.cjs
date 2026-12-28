// Extra depth for Stage 4.6 · Number Theory & Combinatorics · 16 topics
const T=[...require('./ch68-a.cjs'),...require('./ch68-b.cjs'),...require('./ch68-c.cjs'),...require('./ch68-d.cjs')].map(t=>t.slug);
const P=require('./ch67-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Rule','(a - b) % m me + m, guna long long me.'],['Asli','int guna 1e6 me 1e6 galat (UB).']],{title:'Mod ke niyam',head:['Kaam','Tareeka'],rows:[['Jod','(a + b) % m'],['Ghata','((a - b) % m + m) % m'],['Guna','a % m * (b % m) % m'],['Bhaag','Inverse se (aage)']]}],
 [[['Euclid','gcd(a, b) = gcd(b, a % b).'],['LCM','a / g * b, guna overflow kar sakta.']],{title:'GCD (asli)',head:['Input','Kadam'],rows:[['F91, F90 (~4.6e18)','89'],['Random 1e18 (1e6 pairs) max','58']]}],
 [[['sqrt','d * d <= n, long long d.'],['Prime 999999999989','2.6 ms (asli).']],{title:'Trial division (asli)',head:['Input','Time'],rows:[['1e5 numbers near 1e9','513.6 ms'],['999999999989','2.6 ms']]}],
 [[['i*i','Inner loop i * i se.'],['Segmented','Bade L, chhota R-L.']],{title:'Sieve n=1e8 (asli)',head:['Tareeka','Time'],rows:[['simple','829.7 ms'],['odd-only','370.4 ms'],['start 2i','1133.8 ms']]}],
 [[['SPF','spf[x] sabse chhota prime factor.'],['Divisors','(e1 + 1)(e2 + 1)...']],{title:'1e6 factorisations (asli)',head:['Tareeka','Time'],rows:[['SPF (N=1e7)','82.4 ms'],['Trial','1507.5 ms']]}],
 [[['Fermat','e % (m - 1), e % m nahi.'],['Binary','~log2(e) kadam.']],{title:'e = 1e8 (asli)',head:['Tareeka','Time'],rows:[['Naive loop','567.1 ms'],['Fast power','kadam ~27']]}],
 [[['Fermat','m prime, a^(m-2).'],['Nahi hota','gcd(a, m) != 1.']],{title:'Inverses 1..1e6 (asli)',head:['Tareeka','Time'],rows:[['Linear','6.6 ms'],['Fermat pow','186.3 ms'],['Ext. Euclid','67.1 ms']]}],
 [[['Precompute','Ek pow, baaki ulte kram.'],['Seema','20! long long ki seema.']],{title:'nCr 1e6 queries (asli)',head:['Tareeka','Time'],rows:[['Precompute N=1e6','7.2 ms'],['Queries','17.8 ms'],['Per-query loop 1000','439.0 ms']]}],
 [[['Symmetry','C(n, k) = C(n, n-k).'],['Rolling','j peeche se chalao.']],{title:'Identities (asli, exact)',head:['Niyam','Jaanch'],rows:[['Row sum 2^n','61 me 0 galat'],['Hockey stick','861 me 0 galat'],['Vandermonde','4096 me 0 galat']]}],
 [[['Catalan','C(2n, n) / (n + 1).'],['Derangement','D(1) = 0.']],{title:'Teen saanche',head:['Saancha','Formula'],rows:[['Catalan','C(2n, n) / (n+1)'],['Derangement','(n-1)(D(n-1) + D(n-2))'],['Stars and bars (>=0)','C(n+k-1, k-1)']]}],
 [[['Chinh','Vishham +, sam -.'],['Lcm','l / gcd * a, guna nahi.']],{title:'IE ke use',head:['Sawal','Tareeka'],rows:[['Divisible by any','N / lcm, subsets'],['Euler phi','Prime factors par IE'],['Onto functions','Jod of (-1)^j C(k, j) (k-j)^n']]}],
 [[['Linearity','E[X + Y] = E[X] + E[Y].'],['Simulation','Saboot nahi.']],{title:'Simulation vs theory (asli)',head:['Cheez','Sim','Theory'],rows:[['Rolls to 6','6.0029','6'],['2 dice sum','6.9992','7'],['Coupon n=50','224.869','224.960'],['Fixed points n=10','0.9994','1']]}],
 [[['INT_MIN','long long me negate.'],['Unique Paths','C(m+n-2, m-1).']],{title:'Paanch sawal',head:['Sawal','Tareeka'],rows:[['Count Primes','Sieve'],['Pow(x, n)','Fast power'],['GCD of Strings','a+b == b+a'],['Unique Paths','nCr'],['Super Pow','Digit-wise, mod 1337']]}],
 [[['Table vs SPF','N chhota, queries bahut.'],['Judge','Limits verify karo.']],{title:'1e6 queries (asli)',head:['Sawal','Time'],rows:[['Exponentiation','212.8 ms'],['Divisors (SPF)','44.2 ms'],['Divisors (sieve)','30.7 ms'],['Binomial','17.8 ms']]}],
 [[['Dhaancha','Formula, inverse, precompute, number.'],['Lucas','n >= p par (alag, nahi chalaya).']],{title:'nCr tareeke (asli)',head:['Tareeka','Time'],rows:[['Precompute + O(1)','7.2 + 17.8 ms'],['Per-query (1000)','439.0 ms'],['Pascal rolling n=5000','8.2 ms']]}],
 [[['Idea','10 = 2 * 5, 5 bottleneck.'],['Loop','n /= 5; z += n.']],{title:'Trailing zeros (asli)',head:['n','Zeros'],rows:[['100','24'],['1000','249'],['1e9','249999998'],['1e18','249999999999999995']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Union-Find (DSU).']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch69-a.cjs')[0].slug,'Agla chapter: Segment Tree & Fenwick Tree.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
