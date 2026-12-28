// Extra depth for Stage 8.3 · Classic LLD Problems Part 1 · 13 topics
const T=[...require('./ch122-a.cjs'),...require('./ch122-b.cjs'),...require('./ch122-c.cjs')].map(t=>t.slug);
const P=require('./ch121-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['entity','Naam wali cheez.'],['scope','Kya bahar hai.']],{title:'Mera Parking model (asli)',head:H,rows:[['Slots (2 level x 3)','6'],['Nearest','bike L0-S0, car L0-M1, truck L0-L2'],['Teesra truck','null (full)'],['Gate, Payment','Nahi banaye']]}],
 [[['ceil','Upar round.'],['strategy','Tareeka badlo.']],{title:'Mera fee table (asli)',head:H,rows:[['Car 60 min','20'],['Car 61 min','40'],['Car 180 min','Hourly 60, Tiered 50'],['Car 600 min','Hourly 200, Tiered 120']]}],
 [[['CAS','Ek hi jeete.'],['check-then-act','Race ka ghar.']],{title:'Mera concurrency run (asli)',head:H,rows:[['Safe lot 2000 trials','0 galat'],['Bina lock toy (yield)','664/2000'],['16 threads, 45 slots','45 unique'],['Mera bug','CAS dohra tha']]}],
 [[['ticket','Entry ki parchi.'],['fee','Exit par.']],{title:'Mera Parking build (asli)',head:H,rows:[['Car 125 min','60'],['Duplicate plate','IllegalStateException'],['Reuse ticket','IllegalArgumentException'],['C++','Nahi chalaya']]}],
 [[['LRU','Sabse purana hatao.'],['capacity','Seema.']],{title:'Mera LRU API run (asli)',head:H,rows:[['cap2 put1 put2 get1 put3','2 nikla'],['cap 0','Exception'],['cap 1','Har put purana hataye'],['null value','Miss jaisa (meri kami)']]}],
 [[['sentinel','Dummy head/tail.'],['O(1)','Hamesha ek kadam.']],{title:'Mera LRU design run (asli)',head:H,rows:[['Differential test','50098 compare, 0 mismatch'],['1M ops DLL','76 ms (andaza)'],['Policy version','141 ms'],['LinkedHashMap','4 line me LRU']]}],
 [[['lock','Get bhi write.'],['policy','Evict interface.']],{title:'Mera LRU thread run (asli)',head:H,rows:[['Bina lock 5 runs','3 corrupt'],['synchronized','0 corrupt'],['LRU vs FIFO','1 bacha vs hata'],['Mera bug','Cycle se OOM']]}],
 [[['generics','Cache K,V.'],['policy','LRU/FIFO.']],{title:'Mera LRU build (asli)',head:H,rows:[['Teen implementations','0 mismatch'],['4 thread synchronized','0 corrupt'],['TTL, LFU','Nahi banaye'],['Hit rate','Maapa nahi']]}],
 [[['validation','Kram.'],['Piece','Mohra.']],{title:'Mera board game run (asli)',head:H,rows:[['Taken cell','cell taken, turn wahi'],['Out of board','Exception'],['Win ke baad move','game over'],['Chess','Sirf knight, rook']]}],
 [[['jump','Snake/ladder.'],['exact finish','Seedha 100.']],{title:'Mera Snake-Ladder run (asli)',head:H,rows:[['Exact, 2 players','27.6 rounds avg'],['Non-exact','20.3 rounds avg'],['Loop chain','Rokna'],['Board','Meri banayi']]}],
 [[['counter','Row, col, diag.'],['oracle','Scan se milaan.']],{title:'Mera Tic-Tac-Toe run (asli)',head:H,rows:[['20000 random games','Disagreement 0'],['Wins/draws','10493/9507'],['Speed claim','Nahi (timing galat)'],['K-in-a-row','Nahi banaya']]}],
 [[['requirements','Pehle poochho.'],['patterns','Dard par.']],{title:'Parking interview (meri rai)',head:H,rows:[['Kram','7 kadam'],['Patterns','Strategy, Factory'],['Concurrency','CAS/lock'],['Judge','Maap nahi']]}],
 [[['HashMap','Lookup.'],['DLL','Order.']],{title:'LRU interview (meri rai)',head:H,rows:[['Data structures','HashMap + doubly linked list'],['Lock','Get bhi write'],['Policy','Evict interface'],['Judge','Maap nahi']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla stage: Design Patterns — Structural Patterns.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch123-a.cjs')[0].slug,'Agla chapter: Classic LLD Problems, Part 2.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
