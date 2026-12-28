// Extra depth for Stage 5.2 · Real-Time Systems · 7 topics
const T=[...require('./ch78-a.cjs'),...require('./ch78-b.cjs')].map(t=>t.slug);
const P=require('./ch77-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Upgrade','HTTP se shuru, 101.'],['Persistent','Do-taraf.']],{title:'Echo RTT localhost (asli)',head:['Tarika','p50'],rows:[['WebSocket','0.030 ms'],['HTTP keep-alive','0.048 ms'],['Naya connection','0.217 ms']]}],
 [[['text/event-stream','Saada text.'],['Last-Event-ID','Resume.']],{title:'300 events, connection cut (asli)',head:['Setup','Lost','Dup'],rows:[['With Last-Event-ID','0','0'],['Bina (mera server replay)','0','1163']]}],
 [[['Long poll','Data aane tak latka.'],['Short poll','Har interval.']],{title:'300 events (asli)',head:['Tarika','Requests','p50'],rows:[['Short 1000 ms','17','522 ms'],['Short 200 ms','79','99 ms'],['Long poll','300','0.5 ms']]}],
 [[['Signaling','Server chahiye.'],['STUN/TURN','Nahi chalaya.']],{title:'Chromium WebRTC (asli, no internet)',head:['Cheez','Natija'],rows:[['Connect','33 ms / 9.3 ms'],['Candidates','host:udp'],['Data channel RTT p50','0.3 ms']]}],
 [[['Heartbeat','Main yahin hoon.'],['TTL','Expire = offline.']],{title:'Detection (asli Redis) + toy sim',head:['Cheez','Natija'],rows:[['Crash detect, TTL 1.5 s','p50 1511 ms'],['Sim timeout 1.5 s','36.8 flips'],['Sim timeout 3 s','0.63 flips'],['Sim timeout 5 s','0.003 flips']]}],
 [[['Room model','Msg ek baar.'],['Keyset','id < cursor.']],{title:'Postgres, 20 lakh msgs (asli)',head:['Kaam','Time'],rows:[['Offset row 9 lakh','159.9 ms'],['Keyset same depth','0.18 ms'],['LIKE search','123 ms'],['GIN search','0.9 ms']]}],
 [[['Push','Followers me likho.'],['Pull','Padhte jodo.']],{title:'Redis (asli)',head:['Kaam','Time'],rows:[['Push 10,000 followers','101 ms'],['Push 2 lakh','2678 ms'],['Pull 200 followees','15.8 ms'],['Read pushed timeline','0.09 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Message Queues & Event Systems.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch79-a.cjs')[0].slug,'Agla chapter: Microservices Architecture.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
