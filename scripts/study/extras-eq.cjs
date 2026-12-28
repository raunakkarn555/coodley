// Extra depth for Stage 8.3 · Classic LLD Problems Part 2 · 14 topics
const T=[...require('./ch123-a.cjs'),...require('./ch123-b.cjs'),...require('./ch123-c.cjs')].map(t=>t.slug);
const P=require('./ch122-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['paise','long me hisaab.'],['rounding','Bacha paisa.']],{title:'Mera Splitwise requirements run (asli)',head:H,rows:[['10000 paise / 3','3334, 3333, 3333'],['1 paisa / 3','1, 0, 0'],['Exact galat sum','Exception'],['0.1+0.2 double','0.30000000000000004']]}],
 [[['net','Paane ya dene wala.'],['invariant','Jod 0.']],{title:'Mera Ledger run (asli)',head:H,rows:[['A, B, C net','+15000, -4500, -10500'],['Net ka jod','0'],['B ne A ko 5000','Dono 0'],['Group/User','Chhote, asli nahi']]}],
 [[['greedy','Bada creditor-debtor.'],['simplify','Kam transactions.']],{title:'Mera simplify run (asli)',head:H,rows:[['5000 random groups','0 non-zero'],['Pairwise vs simplified','16.82 vs 4.51'],['Transactions','<= n-1'],['Mera check bug','Galat sign pehle']]}],
 [[['Split','Strategy.'],['Ledger','Net rakhta.']],{title:'Mera Splitwise build (asli)',head:H,rows:[['Percent 33/33/34 par 10001','3301, 3300, 3400'],['Simplify udaharan','2 transactions'],['Exact/percent errors','Saaf exceptions'],['C++','Nahi chalaya']]}],
 [[['seat','FREE, HELD, BOOKED.'],['show','Seat map ka malik.']],{title:'Mera seat model (asli)',head:H,rows:[['Seats 3x4','12'],['Z9','no such seat'],['Multi-seat hold','All-or-nothing'],['Movie/theatre','Nahi banaya']]}],
 [[['lock','Atomic hold.'],['putIfAbsent','Ek seat par.']],{title:'Mera concurrency run (asli)',head:H,rows:[['Bina lock toy','1387/2000 (yield se)'],['synchronized','0/2000'],['putIfAbsent','0/2000'],['500 users x 3 seats','Consistent']]}],
 [[['hold','Rokna.'],['release','Wapas.']],{title:'Mera booking flow (asli)',head:H,rows:[['Confirm','BOOKED'],['t=4999 / t=5000','fail / safal'],['Late confirm','false'],['Payment, notification','Chalaya nahi']]}],
 [[['clock','Fake clock.'],['confirm','Sirf owner.']],{title:'Mera BookMyShow build (asli)',head:H,rows:[['Safe 8x2000','0 galat'],['500 x 3 seats','10 holds, 30 seats'],['Fail path','release se FREE'],['DB','Nahi']]}],
 [[['FCFS','Pehle aao.'],['SCAN','Disha me chalo.']],{title:'Mera elevator run (asli)',head:H,rows:[['3 requests FCFS','22 floors, wait 6.0'],['3 requests SCAN','15 floors, wait 3.3'],['Simulation','Saral'],['Capacity','Nahi']]}],
 [[['dispatch','Elevator chuno.'],['cost','Doori + load.']],{title:'Mera dispatch run (asli)',head:H,rows:[['1 elev SCAN, 60 req','wait 5.7'],['3 round-robin','4.9'],['3 cost-based','3.7'],['Adhuri requests','0']]}],
 [[['tick','Ek kadam.'],['liveness','Sab poori.']],{title:'Mera elevator build (asli)',head:H,rows:[['Elevators','3, floors 10'],['Sets','300 random'],['Liveness','Sab poori'],['Weight 3','Hath se, tune nahi']]}],
 [[['Strategy','Split types.'],['validation','Sum check.']],{title:'Splitwise interview (meri rai)',head:H,rows:[['Patterns','Strategy'],['Paisa','long'],['Greedy','Minimum nahi'],['Judge','Maap nahi']]}],
 [[['atomic','Check+set ek saath.'],['timeout','Hold ki seema.']],{title:'BookMyShow interview (meri rai)',head:H,rows:[['Tareeke','Lock, putIfAbsent, DB'],['Mera toy','1387/2000'],['Multi-server','Chalaya nahi'],['Judge','Maap nahi']]}],
 [[['SCAN','Disha me chalo.'],['State','Elevator state.']],{title:'Elevator interview (meri rai)',head:H,rows:[['SCAN vs FCFS','15 vs 22 floors'],['Dispatch','cost 3.7 vs rr 4.9'],['Seema','Capacity, door nahi'],['Judge','Maap nahi']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Classic LLD Problems, Part 1.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch124-a.cjs')[0].slug,'Agla chapter: Classic LLD Problems, Part 3 (Practice Set).']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
