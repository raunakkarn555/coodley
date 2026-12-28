// Extra depth for Stage 7.3 · Concurrency Control & Recovery · 12 topics
const T=[...require('./ch106-a.cjs'),...require('./ch106-b.cjs'),...require('./ch106-c.cjs')].map(t=>t.slug);
const P=require('./ch105-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['S lock','Padhne ke liye.'],['X lock','Likhne ke liye.']],{title:'Mera lock matrix (asli, Postgres)',head:H,rows:[['FOR SHARE + FOR SHARE','ok'],['FOR SHARE + FOR UPDATE','WAIT'],['FOR UPDATE + sab','WAIT'],['Plain SELECT vs writer','0.0027 s, block nahi']]}],
 [[['2PL','Growing phir shrinking.'],['Strict','X lock commit tak.']],{title:'Mera 2PL (honest)',head:H,rows:[['Postgres writer vs writer','500 ms par LockNotAvailable'],['Mera 2PL simulator','Nahi banaya'],['Toy file ke 2PL udaharan','Sirf likhe hue print'],['Postgres serializable','SSI se, pure 2PL nahi']]}],
 [[['Wait-for graph','Cycle = deadlock.'],['Victim','Ek abort.']],{title:'Mera deadlock (asli)',head:H,rows:[['pg_blocking_pids','1271 <-> 1273 cycle'],['deadlock_timeout 300 ms','T2 victim 0.30 s'],['Toy graph','Cycle T1,T2,T3,T1'],['Pichhle chapter','87 deadlock, 50.30 s']]}],
 [[['R-TS','Sabse bada padhne wala.'],['W-TS','Sabse bada likhne wala.']],{title:'Mera toy TO (asli)',head:H,rows:[['r1 w1 r2 w2','Sab ok'],['r2 w1 w2','w1 ABORT (R=2)'],['r1 r2 w2 w1','w1 ABORT (R=2 W=2)'],['Seema','Thomas rule nahi']]}],
 [[['xmin','Banane wala.'],['xmax','Hatane wala.']],{title:'Mera MVCC (asli, Postgres)',head:H,rows:[['UPDATE ke baad ctid','(0,1) se (0,2)'],['100k rows, 3 UPDATE','3544 kB se 14 MB'],['VACUUM / VACUUM FULL','14 MB / 3544 kB'],['Purani tx khuli','17 MB, dead 300000']]}],
 [[['Optimistic','Version check.'],['Pessimistic','FOR UPDATE.']],{title:'Mera seat booking (asli)',head:H,rows:[['Bina protection','13 double-book'],['FOR UPDATE','0 double, 0.11 s'],['Version column','0 double, 14 conflict'],['Retry','Maine nahi lagaya']]}],
 [[['WAL','Pehle log.'],['Checkpoint','Dirty pages disk par.']],{title:'Mera WAL (asli)',head:H,rows:[['10,000 rows ~1 MB','WAL 2,299,112 B'],['1000 commit on/off','353 us / 77 us'],['1000 insert ek tx','0.069 s'],['Ek UPDATE','~15,864 B WAL (FPW)']]}],
 [[['Redo','Dobara lagao.'],['Undo','Wapas karo.']],{title:'Mera crash test (asli)',head:H,rows:[['50k committed + 50k uncommitted','Immediate stop'],['Redo','9,982,904 B, restart 0.32 s'],['Baad me','50,000 committed'],['Toy ARIES-jaisa','{A:20,B:5,C:1}']]}],
 [[['Base backup','Album.'],['WAL archive','Diary.']],{title:'Mera PITR (asli)',head:H,rows:[['pg_basebackup','1.33 s, verified'],['Galat DELETE','1500 se 201 rows'],['Restore to before_oops','1500 rows, 9999 nahi'],['Meri typo','%%f se FATAL, fix %f']]}],
 [[['FOR UPDATE','Row lock.'],['ver','Version column.']],{title:'Mera practice (asli)',head:H,rows:[['Plain','120'],['FOR UPDATE','130'],['Version column','110, B ko retry'],['Interleaving','Script, psql nahi']]}],
 [[['Snapshot','Apna samay.'],['VACUUM','Dead versions.']],{title:'Interview (mere Postgres numbers)',head:H,rows:[['Reader','11 jab writer 12 commit kar chuka'],['Bloat','3544 kB se 14 MB'],['VACUUM','Space reuse, file wahi'],['Write skew','RR par hua']]}],
 [[['Hold','Seat rok kar payment.'],['UNIQUE','Aakhri suraksha.']],{title:'Interview (mere test)',head:H,rows:[['Bina protection','13 double'],['FOR UPDATE','0 double'],['Version column','14 conflict retry'],['Time','0.11 s vs 0.09 s (andaza)']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Transactions & ACID.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch107-a.cjs')[0].slug,'Agla chapter: Indexing, Storage & Query Processing.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
