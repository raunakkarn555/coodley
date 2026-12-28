// Extra depth for Stage 7.3 · Indexing, Storage & Query Processing · 16 topics
const T=[...require('./ch107-a.cjs'),...require('./ch107-b.cjs'),...require('./ch107-c.cjs')].map(t=>t.slug);
const P=require('./ch106-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Page','Padhne ki ikai.'],['Heap','Pages ki file.']],{title:'Mera Postgres storage (asli)',head:H,rows:[['1M rows','117 MB, 14,976 pages, ~66.8 rows/page'],['Page 0','lp offsets 8080, 7968, 7856, len 105'],['sum(age) wide / narrow','50.4 ms / 32.0 ms'],['numpy int16 column','0.474 ms (asli column store nahi)']]}],
 [[['Seq scan','Sab pages.'],['Index scan','Seedha pata.']],{title:'Mera index test (asli)',head:H,rows:[['Seq Scan email','83.129 ms'],['Index Scan email','0.091 ms'],['Insert 200k: 0/1/3 index','0.17 / 0.47 / 0.93 s'],['idx_email size','39 MB']]}],
 [[['Fan-out','Kai keys har node.'],['Split','Bhara to aadha karo.']],{title:'Mera B-tree (asli)',head:H,rows:[['1M-row pkey index','2745 pages: 1 root, 10 internal, 2733 leaf'],['Height','1k:1, 100k:1, 1M:2'],['Insert 200k seq / random','0.30 s, 4408 kB / 0.44 s, 5456 kB'],['Mera C++ tree','200k inserts, 0 mismatches']]}],
 [[['Clustered','Rows index ke order me.'],['Non-clustered','Alag index.']],{title:'Mera CLUSTER test (asli)',head:H,rows:[['Correlation','0.009 se 1.000'],['Range query','16.8 ms se 3.2 ms'],['2000 naye rows ke baad','0.993'],['InnoDB / SQL Server','Nahi chalaya']]}],
 [[['Prefix','(a), (a,b), (a,b,c).'],['Order','Equality pehle.']],{title:'Mera composite (asli)',head:H,rows:[['a=5 and b=5','Index Scan 0.11 ms'],['c,b,a order','0.10 ms'],['b=5 akela','Poora index scan 2.00 ms (seq 56.5 ms)'],['Alag b index','1.36 ms']]}],
 [[['INCLUDE','Payload column.'],['Heap Fetches','Heap jana.']],{title:'Mera covering test (asli)',head:H,rows:[['email, city bina INCLUDE','Index Scan 0.135 ms'],['INCLUDE (city)','Index Only Scan 0.070 ms'],['1001 rows UPDATE ke baad','Heap Fetches: 2'],['VACUUM ke baad','0']]}],
 [[['Hash','Sirf equality.'],['GIN','Inverted index.']],{title:'Mere index prakaar (asli)',head:H,rows:[['Hash vs btree','0.143 vs 0.116 ms; 32 vs 56 MB'],['BRIN vs btree','24 kB vs 21 MB'],['tsvector GIN','28.6 ms se 3.67 ms'],['LIKE %x% pg_trgm','20.0 ms se 7.1 ms']]}],
 [[['Low cardinality','Zyada rows chahiye.'],['Function','Index tootta.']],{title:'Jab index kaam nahi karta (asli)',head:H,rows:[['status=active 98%','Seq 69.5 ms'],['lower(email)','199.5 ms se 0.135 ms (expr index)'],['id+1= vs id=','43.2 ms vs 0.082 ms'],['LIKE prefix','Seq; text_pattern_ops 0.13 ms']]}],
 [[['Parser','Syntax.'],['Optimizer','Sasta plan.']],{title:'Mera planner (asli)',head:H,rows:[['Planning / execution','0.150 ms / 0.091 ms'],['Stale stats estimate','4426 vs asal 499,010'],['ANALYZE ke baad','499,000, Seq Scan'],['Correlated columns','~1672 vs asal 0']]}],
 [[['EXPLAIN','Plan.'],['ANALYZE','Asli chalao.']],{title:'Mere plans (asli)',head:H,rows:[['Seq Scan','cost 27476, 64-83 ms, 999,999 removed'],['Index Scan','0.026 ms, 4 buffers'],['Top-N bina index','Sort, 87.067 ms'],['Composite ke baad','Index Scan 0.078 ms']]}],
 [[['Nested loop','Index ho to tez.'],['Hash','Badi equality join.']],{title:'Mere joins (asli)',head:H,rows:[['Poori join default','Hash Join 173.4 ms'],['Forced NL / hash / merge','367.8 / 290.7 / 304.5 ms'],['50 customers','NL 0.8 ms; hash/merge 46 ms'],['5000x5000 no index','NL 609 ms; Merge 1.2 ms']]}],
 [[['Composite','(city, status, created DESC).'],['AFTER','Index Scan.']],{title:'Mera practice (asli)',head:H,rows:[['Sirf PK','87.067 ms'],['city index','72.979 ms'],['Composite','0.078 ms'],['Index sizes','6800 kB / 7184 kB']]}],
 [[['Order 3','Max 2 keys.'],['Leaf link','Range scan.']],{title:'Mera C++ B+ tree (asli)',head:H,rows:[['Insert 10 20 5 6 12 30 7 17','Root I[12], 5 leaves'],['Range 6..20','6 7 10 12 17 20'],['200k random inserts','Height 15, 0 mismatches'],['Nahi banaya','Delete, disk, Java']]}],
 [[['B+ tree','Linked leaves.'],['Binary tree','Bahut gehra.']],{title:'Interview (mere numbers)',head:H,rows:[['Postgres 1M-row index','2745 pages, level 2'],['Leaf items','367'],['Mera C++ order 3','Height 15 (200k)'],['Hash range','Seq scan']]}],
 [[['EXPLAIN','Plan dekho.'],['Fix','Index/rewrite.']],{title:'Interview (mere udaharan)',head:H,rows:[['Composite index','87.067 ms se 0.078 ms'],['Expression index','199.5 ms se 0.135 ms'],['Stale stats','4426 vs 499,010'],['Index ka kharcha','Insert 0.17 s se 0.93 s']]}],
 [[['Clustered','Ek per table.'],['Covering','Hop bachti.']],{title:'Interview (mera Postgres test)',head:H,rows:[['CLUSTER','16.8 ms se 3.2 ms'],['Naye rows ke baad','Correlation 0.993'],['INCLUDE','Index Only Scan 0.070 ms'],['InnoDB / SQL Server','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Concurrency Control & Recovery.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch108-a.cjs')[0].slug,'Agla chapter: SQL vs NoSQL, CAP & Scaling Theory.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
