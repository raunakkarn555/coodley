// Extra depth for Stage 5.3 · Microservices Architecture · 8 topics
const T=[...require('./ch79-a.cjs'),...require('./ch79-b.cjs')].map(t=>t.slug);
const P=require('./ch78-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Monolith','Ek bada ghar.'],['Strangler','Ek-ek hissa naya.']],{title:'Localhost napa (asli)',head:['Cheez','Natija'],rows:[['Function call','0.10 us'],['HTTP 1 hop p50','0.71 ms'],['5-service chain p50','3.23 ms'],['5 x 99.9% milkar','99.50%']]}],
 [[['Registry','Zinda instances ki list.'],['TTL','Purani list ka khatra.']],{title:'Toy simulation (Consul/K8s nahi chale)',head:['Setting','Fail'],rows:[['10 s check, cache 30 s','6.67%'],['2 s check, cache 5 s','1.68%'],['1 s check, no cache','0.33%']]}],
 [[['Gateway','Ek darwaza.'],['Rate limit','429.']],{title:'nginx (asli)',head:['Cheez','Natija'],rows:[['1000 fast, 100 r/s burst 20','79 ok, 921 x 429'],['TLS new conn / plain new','1.98 / 0.23 ms'],['Direct / via gateway','0.56 / 0.88 ms']]}],
 [[['Closed','Normal.'],['Half-open','Test call.']],{title:'Breaker test (asli, mera breaker)',head:['Cheez','No breaker','Breaker'],rows:[['Timeouts','20','7'],['Fast-fail','0','60'],['Backend calls','118','99']]}],
 [[['Sidecar','Har service ka proxy.'],['mTLS','Dono taraf certificate.']],{title:'Hand-made nginx sidecars (asli)',head:['Setup','p50'],rows:[['Direct','0.63 ms'],['2 plain sidecars','1.17 ms'],['2 sidecars mTLS','1.30 ms'],['New mTLS conn','4.34 ms']]}],
 [[['Trace','Poori yatra.'],['Span','Ek kaam.']],{title:'OpenTelemetry (asli)',head:['Setup','Trace ids'],rows:[['Propagation ON','1'],['Propagation OFF','4'],['p50 no tracing / 100% / 10%','4.12 / 4.55 / 4.81 ms']]}],
 [[['Sync','Jawab tak ruko.'],['Async','Queue me daalo.']],{title:'Email service 3 s down (asli)',head:['Tarika','Orders'],rows:[['Sync HTTP','85 ok, 15 fail'],['Async RabbitMQ','100 ok, lag max 3041 ms']]}],
 [[['Own data','Alag DB.'],['API','Sirf API se.']],{title:'Postgres (asli, ek machine)',head:['Kaam','Time'],rows:[['Shared join 100 orders','16.33 ms'],['N+1 (100 queries)','22.47 ms'],['1 batched query','11.84 ms']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Real-Time Systems.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch80-a.cjs')[0].slug,'Agla chapter: Kubernetes & Cloud Basics.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
