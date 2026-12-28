// Extra depth for Stage 5.1 · Caching Deep Dive · 11 topics
const T=[...require('./ch75-a.cjs'),...require('./ch75-b.cjs'),...require('./ch75-c.cjs')].map(t=>t.slug);
const P=require('./ch74-c.cjs').slice(-1)[0].slug;
const X=[
 [[['Hit ratio','Cache ka asli faayda.'],['Napo','Bina napey mat lagao.']],{title:'Latency (asli, localhost)',head:['Cheez','p50 / p99'],rows:[['SQLite point read','2.5 / 7.4 us'],['Redis GET (TCP)','66.8 / 108.8 us']]}],
 [[['Delete','Likhne par hatao.'],['TTL','Surakshit jaal.']],{title:'Stale reads (asli)',head:['Tareeka','Stale'],rows:[['Invalidate nahi','89.3%'],['Delete-on-write','0%']]}],
 [[['Pehle DB','Phir cache.'],['Atomic nahi','Fail par delete.']],{title:'3000 writes (asli)',head:['Tareeka','Per write'],rows:[['Sirf DB','80 us'],['Write-through','305 us']]}],
 [[['Async','Peeche se DB.'],['Durability','Pending kho sakta.']],{title:'Write-behind (asli)',head:['Cheez','Natija'],rows:[['3000 writes','307 ms (DB 241 ms)'],['Crash test','1250 acked, 250 lost']]}],
 [[['Loader','Cache layer me.'],['Stale','Wahi khatra.']],{title:'Wrapper (asli)',head:['Cheez','Natija'],rows:[['5000 mixed ops vs DB','0 mismatch']]}],
 [[['LRU','Sabse purana use.'],['LFU','Sabse kam use.']],{title:'Redis 3 MB (asli)',head:['Policy','Hit'],rows:[['allkeys-lru','76.4%'],['allkeys-lfu','77.7%'],['allkeys-random','74.0%'],['noeviction','9685 write errors']]}],
 [[['Event','Badalte hi hatao.'],['Tags','Ek tag, kai keys.']],{title:'TTL staleness (simulation)',head:['TTL','Stale'],rows:[['1 s','0.8%'],['5 s','6.8%'],['30 s','34.7%'],['300 s','90.7%']]}],
 [[['ETag','Revalidate.'],['Versioned naam','Safe purge.']],{title:'Local origin (asli)',head:['Request','Natija'],rows:[['GET','200, 50,000 byte, 8.8 ms'],['If-None-Match','304, 0 byte, 0.7 ms']]}],
 [[['INCR','Atomic.'],['Lua','Check + update ek saath.']],{title:'Redis asli',head:['Test','Natija'],rows:[['8x5000 INCR / GET-SET','40000 / 8239'],['Lua / naive stock 100','100 sold / 400 sold'],['SIGKILL: none / RDB / AOF','0 / 1000 / 1000']]}],
 [[['Mutex','Ek hi load.'],['Early expiry','Pehle hi naya.']],{title:'200 threads (asli)',head:['Bachav','DB loads'],rows:[['Koi nahi','94'],['Mutex (SET NX)','2']]}],
 [[['Cold','Hit kam.'],['Throttle','DB bojh.']],{title:'Hit% (simulation)',head:['Start','Pehle 2000 req'],rows:[['Khaali cache','47.8%'],['Warmed top-5000','79.2%'],['Steady state','72.6%']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Core System Design Concepts.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch76-a.cjs')[0].slug,'Agla chapter: Databases in System Design.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
