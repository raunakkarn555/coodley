// Extra depth for Stage 7.1 · Deadlocks · 10 topics
const T=[...require('./ch96-a.cjs'),...require('./ch96-b.cjs')].map(t=>t.slug);
const P=require('./ch95-c.cjs').slice(-1)[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Coffman','Chaaron ek saath.'],['Asli','CPU ticks 0.']],{title:'Mera C deadlock (asli)',head:H,rows:[['1 s baad threads','3, sab S / futex_do_wait'],['CPU ticks','0'],['3 s baad','Zinda (kill -9 se roka)']]}],
 [[['RAG','R->P mila, P->R maang.'],['Single instance','Cycle = deadlock.']],{title:'Mera DFS (Python)',head:H,rows:[['4 edges, cycle bana','True'],['Ek edge kam','False'],['Multi-instance','Nahi test kiya']]}],
 [[['Lock ordering','Circular wait toote.'],['Trylock','Retries ka kharcha.']],{title:'Mere fix (asli)',head:H,rows:[['Dono a phir b','400000 sections, 0.045 s'],['Trylock back-off, 3 s','T0 1878 ok / 3655 retry; T1 3637 / 1889']]}],
 [[['Safe state','Ek sequence kaafi.'],['Need','Max - Alloc.']],{title:'Banker (asli, Python)',head:H,rows:[['Available','(3,3,2)'],['Meri sequence','P1,P3,P0,P2,P4'],['Safe sequences','16 of 120'],['P1,P3,P4,P0,P2','Bhi safe']]}],
 [[['Detection','DB ne pakda.'],['Rollback','Victim.']],{title:'Postgres 16 (asli)',head:H,rows:[['deadlock_timeout','1 s'],['T1','ERROR: deadlock detected'],['T2','Commit'],['Balances','105 / 95']]}],
 [[['Livelock','Chalte par bekaar.'],['Starvation','Ek peeche.']],{title:'Maine kya dekha',head:H,rows:[['Livelock koshish (5 run)','Nahi bana; dono aage badhe'],['Dining ordered run 2','1,1366,2000,2000,10'],['Toy priority job','200 unit tak nahi chala']]}],
 [[['Buggy','Hang.'],['Fixed','Normal.']],{title:'Practice (asli)',head:H,rows:[['Buggy','Hang, CPU 0'],['Fixed','400000, 0.045 s'],['gdb, judge','Nahi chalaya']]}],
 [[['Method','Need, work.'],['Requests','Alag-alag.']],{title:'3 Banker problems (asli)',head:H,rows:[['Problem 1','Safe: P1,P3,P0,P2,P4'],['Problem 2 (avail 0,0)','Unsafe'],['Problem 3 (12 units)','Safe: P1,P0,P2; +1 to P2 -> unsafe'],['Requests (independent)','P1 grant, P4 deny, P0 grant']]}],
 [[['Chaar shartein','Ek saath.'],['Fix','Ek tod do.']],{title:'Mera udaharan',head:H,rows:[['T1 a->b, T2 b->a','Chaaron mile'],['Fix','Circular wait toota']]}],
 [[['DB','Detect + abort.'],['App','Order, chhote txn, retry.']],{title:'Postgres (asli)',head:H,rows:[['Ulta order','1 abort, 1 commit'],['Consistent order','0 errors, dono commit (95/105)'],['Retry loop, MySQL','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: CPU Scheduling & Synchronization.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch97-a.cjs')[0].slug,'Agla chapter: Memory Management & Virtual Memory.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
