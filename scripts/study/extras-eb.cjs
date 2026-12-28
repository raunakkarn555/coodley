// Extra depth for Stage 7.3 · SQL vs NoSQL, CAP & Scaling Theory · 11 topics
const T=[...require('./ch108-a.cjs'),...require('./ch108-b.cjs'),...require('./ch108-c.cjs')].map(t=>t.slug);
const P=require('./ch107-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Relational','Tables, schema, joins.'],['Document','Nested JSON.']],{title:'Mere model tests (asli)',head:H,rows:[['Ek order padhna','Join 0.205 ms | jsonb 0.149 ms'],['Analytics sab orders','57 ms | 207 ms'],['jsonb typo field qtty','Chupchap accept'],['ALTER ADD COLUMN 200k','2.0 ms']]}],
 [[['C','Sabse naya write.'],['A','Har chalu node ko jawab.']],{title:'Mera asli partition lab (Redis)',head:H,rows:[['Default (A)','500 acked writes, crash par 500 lost'],['min-replicas-to-write 1 (C)','69 writes, phir NOREPLICAS (3.5 s)'],['Postgres sync, replica ack band','COMMIT 3 s atka'],['SIGSTOP partition','Asli nahi, fenka']]}],
 [[['PACELC','Else: latency ya consistency.'],['Eventual','Thodi der me barabar.']],{title:'Mere lag aur quorum numbers (asli)',head:H,rows:[['Async replica turant read','976/1000 stale'],['1M rows commit','Replica 0.22 s peeche'],['Quorum toy W=1,R=1','66.6% stale'],['Quorum toy W=2,R=2','0%']]}],
 [[['ACID','Poora ya kuch nahi.'],['BASE','Eventually consistent.']],{title:'Mera MULTI/EXEC test (asli)',head:H,rows:[['Redis MULTI + error','a = 1, b = 2 (rollback nahi)'],['Postgres transaction + error','Rollback, rows 0'],['BASE ka daam','500 acked writes lost'],['Kab ACID','Paise, booking']]}],
 [[['Leader','Sab writes.'],['Follower','Read-only copy.']],{title:'Mera replication (asli)',head:H,rows:[['Write on replica','ReadOnlySqlTransaction error'],['Async commit','0.00 s'],['Sync, ack band','3 s atka'],['Failover (async)','500 lost']]}],
 [[['Range','Hot last shard.'],['Hash','Barabar.']],{title:'Mera sharding (asli, Python)',head:H,rows:[['hash mod 4','49,945-50,078'],['Range, naye 20,000 ids','Sab last shard par'],['Mod N 4 se 5','80.0% keys hili'],['Hot key (zipf)','15.1% traffic, shards 176k-296k']]}],
 [[['Ring','Gol hash space.'],['Vnode','Load barabar.']],{title:'Mera consistent hashing (asli)',head:H,rows:[['1 vnode','Stddev 93.7%, 17.4% hili'],['100 vnodes','Stddev 2.2%, 19.4% hili'],['Mod N','80.0% hili'],['Hot key','Isse hal nahi']]}],
 [[['Replica','Reads ka bojh.'],['Pool','Connections reuse.']],{title:'Mera pgbouncer (asli)',head:H,rows:[['300 clients direct','99 ok, 201 fail'],['300 clients pgbouncer','300 ok, 15.05 s'],['Connect+select+close','3.09 ms | 0.69 ms'],['Read replica lag','976/1000 stale']]}],
 [[['Postgres','Config par.'],['Redis','Config par.']],{title:'Practice (do chalaye, do theory)',head:H,rows:[['Postgres','Async AP-jaisa, sync CP-jaisa'],['Redis','Default AP-jaisa, min-replicas CP-jaisa'],['MongoDB','Theory, nahi chalaya'],['Cassandra','Theory, nahi chalaya']]}],
 [[['Partition','C ya A.'],['PACELC','Normal me bhi sauda.']],{title:'Interview (mera lab)',head:H,rows:[['Availability chuni','500 lost'],['Consistency chuni','NOREPLICAS after 69 writes'],['Bank vs like count','C vs A'],['CA?','Distributed me nahi']]}],
 [[['Shard key','user_id hash.'],['Vnode','Kam resharding.']],{title:'Interview (mere numbers)',head:H,rows:[['Hash spread','1.003'],['Range naye ids','Sab last shard'],['Mod N / ring','80.0% / 19.4% hili'],['Hot key','15.1% traffic']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Indexing, Storage & Query Processing.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch109-a.cjs')[0].slug,'Agla stage 7.4: Linux & Bash CLI — Linux Basics & Filesystem.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
