// Extra depth for Stage 4.6 · Advanced Graphs · 17 topics
const T=[...require('./ch70-a.cjs'),...require('./ch70-b.cjs'),...require('./ch70-c.cjs'),...require('./ch70-d.cjs')].map(t=>t.slug);
const P=require('./ch69-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Cut','Cut ki sabse halki edge MST me aa sakti.'],['Cycle','Cycle ki sabse bhaari edge MST me nahi.']],{title:'Barabar vs alag weights (asli)',head:['Weights','Edge-set'],rows:[['Alag-alag','Kruskal = Prim (0/3000 alag)'],['Sab barabar','Input kram se badla (2742/3000)']]}],
 [[['Juda','used == n - 1.'],['Weight','long long.']],{title:'n=2e5 m=1e6 (asli)',head:['Hissa','Time'],rows:[['Sort','77.2 ms'],['DSU pass','8.0 ms'],['Prim (PQ)','525.9 ms']]}],
 [[['Dense','O(V^2) Prim.'],['Sparse','Kruskal.']],{title:'Complete n=5000 (asli)',head:['Tareeka','Time'],rows:[['Prim O(V^2)','149.0 ms'],['Kruskal','1326.4 ms'],['Prim PQ','6777.9 ms']]}],
 [[['Manhattan','|x1-x2| + |y1-y2|.'],['-1','Juda na ho to.']],{title:'n=3000 points (asli)',head:['Tareeka','Time'],rows:[['Prim O(n^2)','34.0 ms'],['Kruskal','475.8 ms']]}],
 [[['Lazy','x > d[u] to chhodo.'],['Negative','Dijkstra nahi.']],{title:'n=2e5 m=1e6 (asli)',head:['Tareeka','Time'],rows:[['PQ lazy','120.8 ms'],['set decrease-key','282.5 ms']]}],
 [[['n-th round','Sudhar to cycle.'],['Early exit','Round ruk jao.']],{title:'Bellman-Ford rounds (asli)',head:['Graph','Rounds'],rows:[['Random n=5000','12'],['Path ulte kram','4999']]}],
 [[['Kram','k sabse bahar.'],['INF','1e18, LLONG_MAX nahi.']],{title:'Sparse (m=5n) (asli)',head:['n','Floyd','n x Dijkstra'],rows:[['200','7.9 ms','6.7 ms'],['500','98.8 ms','40.6 ms'],['800','386.2 ms','102.3 ms']]}],
 [[['0-1 BFS','push_front/back.'],['DAG','Topological pass.']],{title:'Grid 1500x1500 (asli)',head:['Tareeka','Time'],rows:[['0-1 BFS','76.3 ms'],['Dijkstra','486.6 ms']]}],
 [[['Copy','Flights me doori ki copy.'],['Minimax','Max, jod nahi.']],{title:'Min Effort 1000x1000 (asli)',head:['Tareeka','Time'],rows:[['Dijkstra','266.2 ms'],['Binary search + DFS','204.2 ms']]}],
 [[['Tarjan','low == idx par root.'],['Iterative','Recursion crash.']],{title:'n=1e6 m=2e6 (asli)',head:['Tareeka','Time'],rows:[['Tarjan','570.9 ms'],['Kosaraju','1050.4 ms']]}],
 [[['Edge id','Parent edge id se skip.'],['Root','2+ DFS bachche.']],{title:'Bridge vs AP',head:['Cheez','Shart'],rows:[['Bridge','low[v] > tin[u]'],['Articulation (non-root)','low[v] >= tin[u]']]}],
 [[['Cycle','order.size() < n.'],['Heap','Lexicographic chhota.']],{title:'Kahn n=1e6 m~3e6 (asli)',head:['Algorithm','Time'],rows:[['Kahn','176.2 ms']]}],
 [[['Prefix','abc ke baad ab galat.'],['Judge','Nahi chalaya.']],{title:'Teen sawal',head:['Sawal','Tareeka'],rows:[['Critical Connections','Bridges'],['Course Schedule II','Kahn'],['Alien Dictionary','Edges + Kahn']]}],
 [[['Odd cycle','Bipartite nahi.'],['Kuhn','Augmenting path.']],{title:'Kuhn 3000x3000 (asli)',head:['Cheez','Natija'],rows:[['Matching','2973'],['Time','14.6 ms']]}],
 [[['Dhaancha','Negative? Sources? Size?'],['Mera tareeka','Pehle poochho.']],{title:'Teeno (asli)',head:['Cheez','Natija'],rows:[['Dijkstra n=2e5 m=1e6','124.8 ms'],['Bellman-Ford early exit','64.5 ms (16 round)'],['Floyd n=500','98.8 ms']]}],
 [[['Virtual source','Sab doori 0.'],['Strict','< 0, zero nahi.']],{title:'Negative cycle jaanch (asli)',head:['Jaanch','Natija'],rows:[['vs Floyd diagonal','0/3000 mismatch'],['Nikali cycle (1603)','0 galat']]}],
 [[['Edge id','Parallel edges.'],['Est','Brute ~584,114 ms (andaza).']],{title:'n=2000 m=2500 (asli)',head:['Tareeka','Time'],rows:[['Tarjan','0.13 ms'],['Brute','233.6 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Segment Tree & Fenwick Tree.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch71-a.cjs')[0].slug,'Agla chapter: Advanced DP.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
