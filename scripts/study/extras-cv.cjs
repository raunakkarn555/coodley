// Extra depth for Stage 5.1 · Databases in System Design · 8 topics
const T=[...require('./ch76-a.cjs'),...require('./ch76-b.cjs')].map(t=>t.slug);
const P=require('./ch75-c.cjs').slice(-1)[0].slug;
const X=[
 [[['FK','Database rok deta.'],['JSONB','Koi FK nahi.']],{title:'Asli (Postgres)',head:['Cheez','Natija'],rows:[['Orphan order, FK table','Reject'],['Orphan order, JSONB','Accept'],['2M rows: volatile default column','2191 ms'],['Rename user: relational / embedded','3.0 ms / 47 ms (200 docs)']]}],
 [[['Shard key','Sabse bada faisla.'],['Scatter','Non-key query sab par.']],{title:'Max shard / avg (simulation)',head:['Traffic','Hash','Range'],rows:[['Uniform','1.01','1.00'],['Append-heavy','1.01','7.30'],['Zipf','1.99','6.30']]}],
 [[['Ring','Gol hash space.'],['Vnodes','Barabar baant.']],{title:'Vnodes (simulation, 10 nodes)',head:['Vnodes','Max/avg'],rows:[['1','2.26'],['10','1.44'],['100','1.20'],['500','1.07']]}],
 [[['Async','Lag.'],['Read-your-writes','Turant padhna toota.']],{title:'Replica (asli, Postgres)',head:['Cheez','Natija'],rows:[['Idle lag p50 / p99','0.40 / 3.79 ms'],['Turant read stale','492/500'],['tps: primary / both','81,819 / 59,683']]}],
 [[['Index','Fayda aur tax.'],['Bloat','REINDEX.']],{title:'Insert 10 lakh rows (asli)',head:['Indexes','Time'],rows:[['0','1810 ms'],['1','3566 ms'],['3','9086 ms'],['5','14629 ms']]}],
 [[['BRIN','24 kB index.'],['Partition','Drop se retention.']],{title:'1-hour range (asli, 50 lakh rows)',head:['Index','Time'],rows:[['Koi nahi','192.6 ms'],['btree','12.8 ms'],['BRIN','13.3 ms']]}],
 [[['Column','Kam columns, bahut rows.'],['Row','Ek poora record.']],{title:'DuckDB vs Postgres (asli)',head:['Kaam','DuckDB','Postgres'],rows:[['sum 1 column','1.7 ms','124 ms'],['Point lookup','632 us','75 us'],['Single insert','1418 us','63 us']]}],
 [[['Inverted index','Shabd se docs.'],['LIKE','Bhool sakta.']],{title:'AND query (asli, 2 lakh docs)',head:['Tareeka','Time','Rows'],rows:[['LIKE scan','80 ms','136'],['FTS5','0.9 ms','140'],['Postgres GIN','1.0 ms','140']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Caching Deep Dive.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch77-a.cjs')[0].slug,'Agla chapter: Message Queues & Event Systems.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
