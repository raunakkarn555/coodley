// Extra depth for Stage 4.4 · Graph Algorithms · 16 topics
const T=[...require('./ch61-a.cjs'),...require('./ch61-b.cjs'),...require('./ch61-c.cjs'),...require('./ch61-d.cjs')].map(t=>t.slug);
const P=require('./ch60-d.cjs').slice(-1)[0].slug;
const nx=i=>[[T[i+1],'Agla page.']];
const pv=i=>[[T[i-1],'Pichhla page.']];
const X=[
 [[['Dhancha','Adjacency list sparse ke liye.'],['Asli','n=1e4 matrix 100 MB.']],{title:'Representation',head:['Baat','List','Matrix'],rows:[['Space','O(V+E)','O(V^2)'],['Edge query','O(deg)','O(1)']]}],
 [[['Level','Queue se level-by-level.'],['Asli','n=1e6, m=5e6: 150.2 ms.']],{title:'BFS',head:['Baat','Value'],rows:[['Kaam','Unweighted shortest path'],['Time','O(V+E)']]}],
 [[['Stack','Recursion 1e6 par segfault (asli).'],['Iterative','11.5 ms.']],{title:'DFS',head:['Tareeka','Seema'],rows:[['Recursive','Gehrai'],['Iterative','Nahi']]}],
 [[['Components','Har component me shuru karo.'],['Asli','Sirf vertex 0 se: 94/3000 galat.']],{title:'Bipartite',head:['Baat','Value'],rows:[['Rang','2'],['Odd cycle','Nahi bipartite']]}],
 [[['Kahn','In-degree 0 queue.'],['Asli','n=1e6: 106.7 ms.']],{title:'Topo sort',head:['Tareeka','Idea'],rows:[['Kahn','BFS in-degree'],['DFS','Post-order ulta']]}],
 [[['3 colors','White, gray, black.'],['Asli','2-color 546/5000 galat.']],{title:'Cycle detect',head:['Graph','Tareeka'],rows:[['Directed','3-color DFS'],['Undirected','DSU/DFS parent']]}],
 [[['SCC','Tarjan/Kosaraju.'],['Asli','Recursive Tarjan n=2e5 segfault.']],{title:'Components',head:['Type','Tareeka'],rows:[['Undirected','DFS/BFS/DSU'],['Directed SCC','Tarjan/Kosaraju']]}],
 [[['Heap','Lazy deletion.'],['Asli','Early exit 13.4 vs 115.1 ms.']],{title:'Dijkstra (asli)',head:['Graph','Behtar'],rows:[['Sparse','Heap'],['Dense N=3000','Array 15.7 vs 19.6 ms']]}],
 [[['Rounds','V-1 aur V-th check.'],['Asli','Reverse path: 1999 round.']],{title:'Bellman-Ford',head:['Baat','Value'],rows:[['Time','O(VE)'],['Negative edge','Haan']]}],
 [[['DP','k sabse bahar.'],['Asli','k andar: 688/3000 galat.']],{title:'Floyd-Warshall (asli)',head:['n','Time'],rows:[['200','6.8 ms'],['400','42.6 ms'],['800','302.6 ms']]}],
 [[['Cut property','Sabse sasti cut edge.'],['Asli','N=4000: Prim 73.1, Kruskal 1204.6 ms.']],{title:'MST',head:['Graph','Behtar'],rows:[['Dense','Prim array'],['Sparse','Kruskal']]}],
 [[['Multi-source','Sab sources ek saath.'],['Asli','186.3 ms 2000x2000.']],{title:'Grid BFS',head:['Tareeka','Time'],rows:[['Multi-source','186.3 ms'],['Alag BFS','20 par 1411.9 ms']]}],
 [[['Recursion','1000x1000 segfault (asli).'],['4 vs 8','1379/3000 alag.']],{title:'Islands',head:['Tareeka','Note'],rows:[['BFS','Safe'],['DSU','55.0 ms'],['Recursive DFS','Bade par crash']]}],
 [[['Pattern','h*t jaise keys.'],['Asli','N=10,000: 138.0 vs 10.9 ms.']],{title:'Graph build (asli)',head:['Tareeka','Time'],rows:[['Pairwise','138.0 ms'],['Pattern','10.9 ms']]}],
 [[['Admissible','h <= asli.'],['Asli','Weighted: 2278 vs 1998.']],{title:'A* (asli)',head:['Tareeka','Nodes'],rows:[['Dijkstra','7,45,086'],['A*','2,74,789'],['Weighted','3,819']]}],
 [[['Jaanch','Apne random tests; LeetCode judge nahi.'],['Pehchan','Pattern dekho.']],{title:'Pattern',head:['Sawal','Trick'],rows:[['Islands','Flood fill'],['Course Schedule','Topo sort'],['Pacific Atlantic','Ulta multi-source BFS'],['Word Ladder','Pattern map + BFS']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Recursion & Backtracking practice.']]:pv(i),
    after:i===T.length-1?[[require('./ch62-a.cjs')[0].slug,'Agla chapter: Dynamic Programming.']]:nx(i)};
});
module.exports=out;
