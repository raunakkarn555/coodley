// Extra depth for Stage 4.6 · Union-Find (DSU) · 13 topics
const T=[...require('./ch67-a.cjs'),...require('./ch67-b.cjs'),...require('./ch67-c.cjs'),...require('./ch67-d.cjs')].map(t=>t.slug);
const P=require('./ch66-c.cjs').slice(-1)[0].slug;
const X=[
 [[['Static vs dynamic','Edges aati rahein to DSU; sirf ek baar ginti ho to DFS bhi theek.'],['Asli','n=1e6 chain par recursive find segfault, iterative 1.89 ms (pichhla run).']],{title:'Connectivity ke tareeke',head:['Tareeka','Kab'],rows:[['DSU','Dynamic edges, baar-baar jude?'],['BFS/DFS','Raasta ya ek baar ka sawal']]}],
 [[['Teen operations','make-set, find, union.'],['Union','Pehle dono roots, phir jodo.']],{title:'DSU operations',head:['Operation','Kaam'],rows:[['make-set','Har node apna root'],['find','Root dhundho'],['union','Do roots jodo']]}],
 [[['Compression','Raaste ke nodes seedha root se.'],['Halving','p[x] = p[p[x]] iterative.']],{title:'Chain n=2e4 (asli)',head:['Tareeka','Steps'],rows:[['naive','389,990,000'],['compression','39,998']]}],
 [[['Size','Chhota bade ke neeche.'],['Unchai','<= floor(log2 n), 3000 run me max 7.']],{title:'Chain banana n=1e6 (asli)',head:['Tareeka','Unchai'],rows:[['naive','999,999'],['by size','1']]}],
 [[['alpha','Practically 4 se kam (theory, verify karo).'],['Asli','Steps per step 2.46 sthir.']],{title:'Steps per step (asli)',head:['Tareeka','n=1e4','n=1e5','n=1e6'],rows:[['naive','445.7','4421.9','-'],['compression','5.43','6.40','7.39'],['size','3.51','3.56','3.64'],['dono','2.46','2.46','2.46']]}],
 [[['Ginti','comps = n, safal union par ghatao.'],['Size','sz[find(x)].']],{title:'n=1e6 m=8e5 (asli)',head:['Tareeka','Time'],rows:[['DSU','35.9 ms'],['Iterative DFS','300.9 ms']]}],
 [[['Redundant','Cycle-closing edge.'],['Islands','Ek run me DFS tez, doosre me DSU.']],{title:'Islands 2000x2000 (asli)',head:['Tareeka','Time'],rows:[['DSU','70.6 ms'],['Iterative DFS','64.1 ms']]}],
 [[['Stones','stones - groups.'],['Equations','Pehle ==, phir !=.']],{title:'Teen sawal',head:['Sawal','Tareeka'],rows:[['Accounts Merge','Email se union'],['Most Stones','n - components'],['Equations','== union, != jaanch']]}],
 [[['64-bit','Weight total long long.'],['Sort','Bhari hissa sort.']],{title:'Kruskal n=2e5 m=1e6 (asli)',head:['Hissa','Time'],rows:[['Sort','119.3 ms'],['DSU pass','8.4 ms']]}],
 [[['Offline','Queries sort + sweep.'],['Est','1000 query BFS ~59,670 ms (andaza).']],{title:'Offline queries (asli)',head:['Tareeka','Time'],rows:[['DSU sweep','55.5 ms'],['BFS 20 queries','1193.4 ms']]}],
 [[['Swim','Unchai kram se kholo.'],['Est','Islands II recompute ~2.9M ms (andaza).']],{title:'1500x1500 (asli)',head:['Tareeka','Time'],rows:[['Swim DSU','125.5 ms'],['Swim Dijkstra','418.1 ms'],['Islands II DSU','19.3 ms']]}],
 [[['Dhaancha','Prakar, kab DSU, kab nahi, number.'],['Kamzori','Delete nahi, raasta nahi.']],{title:'DSU vs BFS (asli, n=2e5 m=4e5)',head:['Tareeka','Time'],rows:[['DSU 1000 queries','6.3 ms'],['BFS 100 queries','321.8 ms']]}],
 [[['30 sec','Compression raasta chhota, size tree patla.'],['Follow-up','Recursive find 1e6 chain par segfault.']],{title:'Per step n=1e5 (asli)',head:['Tareeka','Steps'],rows:[['naive','4421.9'],['compression','6.40'],['size','3.56'],['dono','2.46']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Bit Manipulation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch68-a.cjs')[0].slug,'Agla chapter: Number Theory & Combinatorics.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
