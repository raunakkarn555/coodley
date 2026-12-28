// Extra depth for Stage 5.2 · Message Queues & Event Systems · 9 topics
const T=[...require('./ch77-a.cjs'),...require('./ch77-b.cjs')].map(t=>t.slug);
const P=require('./ch76-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Queue','Spike ko samay me phailati.'],['Ack','Bina ack redelivery.']],{title:'RabbitMQ (asli, pika)',head:['Kaam','msg/s'],rows:[['Publish durable, no confirm','42,111'],['Publish + confirm har msg','2,432'],['Consume auto_ack','60,739'],['Consume ack multiple/100','39,703']]}],
 [[['Exchange','Binding se queue.'],['DLQ','Poison msg side me.']],{title:'DLQ test (asli)',head:['Step','Work','Dead'],rows:[['8 msg, max-length 5','5','3'],['1 reject','5','4'],['TTL 500 ms baad','0','8']]}],
 [[['Partition','Order andar pakka.'],['Offset','Consumer ka bookmark.']],{title:'Redis Streams analog (Kafka nahi chalaya)',head:['Cheez','Natija'],rows:[['Per-key order violations','0'],['Crash ke baad pending','100'],['Replay (naya group)','840 entries'],['MAXLEN ~5000 (20000 writes)','5000']]}],
 [[['RabbitMQ','Ack ke baad gaya.'],['Log','Replay ho sakta.']],{title:'Ordering (asli, 3000 msg)',head:['Setup','Violations'],rows:[['1 queue, 1 consumer','0'],['1 queue, 4 consumers','0 (guarantee nahi)'],['key%4, 4 queue','0']]}],
 [[['At-least-once','Duplicate sambhav.'],['Idempotent','Seen-table.']],{title:'Toy simulation (N=2000, 5% crash)',head:['Tarika','Lost','Duplicate'],rows:[['At-most-once','120','0'],['At-least-once','0','122'],['+ idempotent','0','0']]}],
 [[['Command','Reject ho sakta.'],['Event','Ho chuka.']],{title:'CQRS toy model',head:['Cheez','Natija'],rows:[['Replay vs direct (3000)','0 mismatch'],['Turant read stale','400/400'],['Catch-up','411 ms'],['10 lakh events rebuild','128 ms']]}],
 [[['Pub/Sub','Ek msg, kai copy.'],['Offline','History chahiye.']],{title:'Late/offline subscriber (asli)',head:['System','Mila'],rows:[['Redis PUBLISH, late','0'],['Redis Streams, late','1000/1000'],['RabbitMQ fanout durable','1000'],['Queue publish ke baad bani','0']]}],
 [[['Outbox','Ek transaction.'],['Poller','At-least-once.']],{title:'Postgres + RabbitMQ (N=2000)',head:['Tarika','Natija'],rows:[['DB phir publish','90 bina event'],['Publish phir DB','105 bhoot-event'],['Outbox + poller','0 lost, 100 dup']]}],
 [[['Orchestration','Ek conductor.'],['Choreography','Events se chain.']],{title:'Saga toy model (3000 run)',head:['Setup','Stuck'],rows:[['Orch, state memory, 5% crash','505'],['Orch, state persisted','0'],['Choreo, 2% event loss','118']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Databases in System Design.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch78-a.cjs')[0].slug,'Agla chapter: Real-Time Systems.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
