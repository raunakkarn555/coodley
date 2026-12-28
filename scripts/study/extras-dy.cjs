// Extra depth for Stage 7.3 · Transactions & ACID · 14 topics
const T=[...require('./ch105-a.cjs'),...require('./ch105-b.cjs'),...require('./ch105-c.cjs')].map(t=>t.slug);
const P=require('./ch104-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['COMMIT','Pakka karo.'],['ROLLBACK','Wapas.']],{title:'Mera transfer test (asli)',head:H,rows:[['Transaction me crash','(1,100), (2,50), total 150'],['Autocommit me crash','(1,170), (2,50), total 220'],['Error ke baad agla stmt','Transaction aborted'],['Seema','Sirf Postgres 16']]}],
 [[['Atomic','Sab ya kuch nahi.'],['Durable','Commit ke baad pakka.']],{title:'Mere ACID tests (asli)',head:H,rows:[['A','Failed transfer wapas'],['C','CHECK ne negative roka'],['I','Uncommitted 999 nahi dikha'],['D','Immediate stop ke baad committed bacha']]}],
 [[['Serial','Ek-ek karke.'],['Concurrent','Mile hue.']],{title:'Mere schedule tests (asli, toy)',head:H,rows:[['r1 w1 c1 r2 w2 c2','Serializable'],['r1 w1 r2 r1(B) w2 w1(B)','Serializable, T1 then T2'],['r1(A) r2(A) w1(A) w2(A)','Cycle, nahi'],['Checker','Toy']]}],
 [[['Dirty','Uncommitted padhna.'],['Lost update','Likha mit gaya.']],{title:'Mere concurrency tests (asli)',head:H,rows:[['sqlite read_uncommitted','999 dikha, rollback ke baad 1'],['Postgres dirty','Kabhi nahi'],['Lost update','120 vs sahi 130'],['FOR UPDATE 8x50','400 (plain 57)']]}],
 [[['RC','Har statement naya snapshot.'],['RR','Transaction ka snapshot.']],{title:'Mera Postgres table (asli)',head:['Level','Dirty / non-rep / phantom'],rows:[['READ UNCOMMITTED','no / yes / yes'],['READ COMMITTED','no / yes / yes'],['REPEATABLE READ','no / no / no'],['SERIALIZABLE','no / no / no, write skew roka']]}],
 [[['Conflict','R-W, W-R, W-W.'],['View','Reads-from + aakhri write.']],{title:'Mere checker (asli, toy)',head:H,rows:[['Edges (1,2),(2,1)','Conflict-serializable nahi'],['Edge (1,2)','Serializable'],['Blind writes','View haan, conflict nahi'],['Seema','Chhote schedules']]}],
 [[['Recoverable','Commit order sahi.'],['Cascadeless','Sirf committed padho.']],{title:'Mere checker (asli, toy)',head:H,rows:[['w1 r2 c2 c1','Not recoverable'],['w1 r2 c1 c2','Recoverable, not cascadeless'],['w1 c1 r2 c2','Cascadeless'],['Meri galti','Pehla sample galat tha']]}],
 [[['SAVEPOINT','Nishani.'],['ROLLBACK TO','Nishani tak wapas.']],{title:'Mera savepoint test (asli)',head:H,rows:[['Dup insert','Duplicate key error'],['Agla statement','Aborted, ignored'],['ROLLBACK TO sp1','Balance 101'],['COMMIT','101']]}],
 [[['2PC','Prepare, phir commit.'],['Saga','Compensation.']],{title:'Mera 2PC aur saga (asli)',head:H,rows:[['Prepared tx + crash','Restart ke baad pending'],['Orphan prepared tx','Row lock, LockNotAvailable 1 s'],['Toy saga fail shipping','release_stock, refund_card, cancel_order'],['Asli coordinator','Nahi banaya']]}],
 [[['Dirty','Postgres me nahi.'],['Phantom','RC me 3 se 4.']],{title:'Mera practice (script, psql nahi)',head:H,rows:[['Non-repeatable RC','10 to 11'],['Phantom RC','3 to 4'],['RR','10,10 aur 3,3'],['Write skew RR','0 on duty']]}],
 [[['FOR UPDATE','Row lock.'],['Order','Sorted locks.']],{title:'Mera transfer practice (asli)',head:H,rows:[['Crash with tx','5000'],['Crash autocommit','4900'],['Sorted locks','0 deadlock, 0.35 s'],['No order','87 deadlock, 50.30 s']]}],
 [[['Atomicity','Poora ya kuch nahi.'],['Durability','WAL.']],{title:'Interview (mere numbers)',head:H,rows:[['A','4900 vs 5000'],['C','CHECK overdraft roka'],['I','FOR UPDATE total 5000'],['D','Committed bacha']]}],
 [[['RC','Dirty nahi.'],['SER','Sab roke.']],{title:'Interview (mere Postgres 16 numbers)',head:H,rows:[['RC','10 to 11, 3 to 4'],['RR','10,10 aur 3,3'],['Write skew','RR par hua, SER ne roka'],['Standard','Postgres zyada majboot']]}],
 [[['Phantom','Naya row.'],['Non-repeatable','Wahi row badli.']],{title:'Interview (mera test)',head:H,rows:[['RC','3 phir 4'],['RR','3, 3'],['FOR UPDATE','Naye rows par nahi (theory)'],['InnoDB gap lock','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: DBMS Fundamentals, ER Model & Normalization.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch106-a.cjs')[0].slug,'Agla chapter: Concurrency Control & Recovery.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
