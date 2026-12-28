// Extra depth for Stage 8.3 · Classic LLD Problems Part 3 (Practice Set) · 14 topics
const T=[...require('./ch124-a.cjs'),...require('./ch124-b.cjs'),...require('./ch124-c.cjs')].map(t=>t.slug);
const P=require('./ch123-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['loan','Udhaar par kitab.'],['fine','Late jurmana.']],{title:'Mera Library run (asli)',head:H,rows:[['Limit','3, 4th par error'],['Day 20, due 14','Fine 12'],['Reservation','B pehle, C baad me'],['Unpaid fine','Borrow band']]}],
 [[['state machine','Allowed moves.'],['dispatch','Partner chuno.']],{title:'Mera Food delivery run (asli)',head:H,rows:[['Skip step','Not allowed'],['o3 waiting','P1 free par mila'],['4 orders 1 partner, 2000','0 galat'],['Doori','Manhattan']]}],
 [[['surge','Mang/supply.'],['cap','3.0.']],{title:'Mera surge run (asli)',head:H,rows:[['20/10','2.0, fare 200'],['50/10','3.0 (cap)'],['Supply 0','3.0'],['Poora matching','Pichhle chapter me']]}],
 [[['template','{var}.'],['backoff','Exponential.']],{title:'Mera Notification run (asli)',head:H,rows:[['Missing var','Exception'],['2 fail then ok','waits 100, 200'],['Always fail, 4','false, waits 100/200/400'],['Dead-letter','Nahi banaya']]}],
 [[['bucket','Tokens.'],['window','Waqt ki khidki.']],{title:'Mera Rate limiter run (asli)',head:H,rows:[['Fixed window boundary','10 allowed'],['Sliding log','5'],['Sliding counter','6'],['Token bucket','5']]}],
 [[['chain','Note ki kadi.'],['greedy','Seema.']],{title:'Mera ATM dispenser run (asli)',head:H,rows:[['2700','500 x5, 200 x1'],['Notes 4,3 amount 6','Greedy fail, DP 3+3'],['Standard notes','Greedy ok'],['Mera bug','Stock nahi ghata']]}],
 [[['clamp','0 se neeche nahi.'],['order','Discount ka kram.']],{title:'Mera Cart run (asli)',head:H,rows:[['Subtotal','28000'],['pct phir flat','24700'],['flat phir pct','24750'],['Last item 2 buyers','0 galat / 2000']]}],
 [[['level','Filter.'],['appender','Kahan likhna.']],{title:'Mera Logger run (asli)',head:H,rows:[['Broken appender','3 failures, baaki chale'],['8 x 5000 file','40000 lines, 0 kharab'],['Async, rotation','Nahi banaya'],['Level filter','DEBUG chhupa']]}],
 [[['base62','62 akshar.'],['collision','Do url ek code.']],{title:'Mera Tiny URL run (asli)',head:H,rows:[['62^7','3521614606208'],['20 bit hash, 20000','170 (andaza 191)'],['28 bit','2 (andaza 1)'],['KV TTL 100','t=99 mila, t=100 null']]}],
 [[['seq','Order.'],['status','Per recipient.']],{title:'Mera Chat run (asli)',head:H,rows:[['Offline C','SENT, connect par DELIVERED'],['8 x 2000','16000 unique seq'],['Bina lock','15999 unique'],['WebSocket','Chalaya nahi']]}],
 [[['scope','Pehle poochho.'],['edge','Kinare ke cases.']],{title:'45 minute ka plan (meri rai)',head:H,rows:[['Requirements','5 min'],['Classes','10 min'],['Concurrency, edge','10 min'],['Timed run','Maine nahi kiya']]}],
 [[['README','Parichay.'],['UML','Chitra.']],{title:'Mera repo build (asli)',head:H,rows:[['Commit','21 files'],['Local bare push','main = HEAD'],['Clone, run_all','pass=8 fail=0'],['GitHub','Push nahi kiya']]}],
 [[['portfolio','8 problems.'],['write-up','Kya, kyun, kya nahi.']],{title:'Mera portfolio repo (asli)',head:H,rows:[['Problems','8'],['UML','Sirf Parking'],['Tests','Asserted nahi'],['run_all','~16 s']]}],
 [[['dard','Pehle problem.'],['trade-off','Nuksaan bhi.']],{title:'Redesign interview (meri rai)',head:H,rows:[['God OrderService','42 lines, 8 zimmedariyan'],['Split','19 types, output same'],['Asli production system','Nahi banaya'],['Naap','Lines, testability']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Classic LLD Problems, Part 2.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch125-a.cjs')[0].slug,'Agla unit 9: AI for Developers — How LLMs Work (Developer View).']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
