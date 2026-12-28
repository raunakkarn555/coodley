// Extra depth for Stage 7.2 · Application Layer — DNS, HTTP, HTTPS & TLS · 16 topics
const T=[...require('./ch102-a.cjs'),...require('./ch102-b.cjs'),...require('./ch102-c.cjs')].map(t=>t.slug);
const P=require('./ch101-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Root','Referral deta.'],['Auth','Asli jawab.']],{title:'Mera toy DNS (asli code)',head:H,rows:[['coodley.test. A','203.0.113.10, 3 queries'],['MX / TXT / NS','10 mail..., "v=spf1 -all", ns1...'],['Missing name','NXDOMAIN'],['Wire size','Query 30 B, response 46 B']]}],
 [[['TTL','Cache ki umar.'],['Propagation','Caches ka expire.']],{title:'Mera cache test (toy)',head:H,rows:[['Cold / again','3 queries / 0 (HIT)'],['Record badla (TTL 2 s)','Turant purana IP'],['TTL ke baad','Naya IP, 3 queries'],['Delegation cache','Mere toy me nahi']]}],
 [[['Keep-alive','Ek connection, kai requests.'],['Host','Zaroori.']],{title:'Mera raw HTTP (asli)',head:H,rows:[['2nd request same TCP','200 OK'],['Host ke bina','400 Bad Request'],['curl 3 URLs','1 connection'],['Codes dekhe','101,200,201,204,301,304,400,403,404']]}],
 [[['ETag','Version.'],['304','Body nahi.']],{title:'Caching (asli)',head:H,rows:[['npm Cache-Control','public, max-age=300'],['If-None-Match','304 (npm aur mera nginx)'],['Mera proxy_cache','MISS, HIT, EXPIRED'],['Mera bug','/state stale (0 vs 4)']]}],
 [[['Multiplex','1 connection, kai streams.'],['HPACK','Header compression.']],{title:'Mera h2 test (asli)',head:H,rows:[['20 parallel, h2','1 connection'],['20 parallel, h1.1','20 connections'],['1 chhoti request','4.99 ms vs 4.60 ms'],['HPACK, push','Nahi naapa']]}],
 [[['QUIC','UDP par.'],['HTTP/3','Alag streams.']],{title:'HTTP/3 (kuch naapa nahi)',head:H,rows:[['curl --http3','Support nahi'],['Sandarbh','TCP p99 195.20 vs UDP 0.28 ms'],['QUIC capture','Nahi chalaya']]}],
 [[['Cert','Pehchan.'],['AES','Data.']],{title:'Mera TLS (asli)',head:H,rows:[['Handshake','TLS1.3, AES-256-GCM, X25519'],['Cert 1 bit badla','InvalidSignature'],['AES-256-GCM / RSA2048 sign','~11.1 GB/s / 2648 per s'],['pypi cert issuer','Sandbox proxy ka']]}],
 [[['HSTS','Hamesha HTTPS.'],['LE','Free CA (theory).']],{title:'HTTPS practical (asli + theory)',head:H,rows:[['Mera nginx','301 + HSTS 1 saal'],['pypi.org','HSTS preload header'],['Let\'s Encrypt, mixed content','Nahi chalaya']]}],
 [[['SOP','Browser ka niyam.'],['CORS','Server ki ijazat.']],{title:'CORS (curl, browser nahi)',head:H,rows:[['Origin evil.test','200 + ACAO app.example'],['Preflight','204, GET/PUT, Max-Age 600'],['npm','ACAO *'],['Browser block','Nahi chalaya']]}],
 [[['Long poll','1.001 s.'],['WS','101 Upgrade.']],{title:'Real-time (asli)',head:H,rows:[['Long poll','1.001 s'],['SSE','text/event-stream, tick 0-2 (timing galat)'],['WebSocket accept','s3pPLMBiTxaQ9kYGzzhZRbK+xOo= (match)']]}],
 [[['Reverse proxy','Client ki taraf se.'],['CDN','Cache layers.']],{title:'Proxy aur CDN (asli)',head:H,rows:[['Backend ne dekha','X-Forwarded-For=127.0.0.1'],['pypi.org','x-cache MISS, HIT, HIT'],['npm','cloudflare, HIT, age 237'],['Timing pypi','total 52 ms (proxy ke raste)']]}],
 [[['curl -v','Headers aur TLS.'],['Sites','3 asli + local.']],{title:'Practice (asli, proxy ke raste)',head:H,rows:[['pypi / npm / pythonhosted','200 / 200 / 404'],['example.com, google.com','Proxy 403'],['TLS issuer','Sandbox proxy'],['Judge','Nahi chalaya']]}],
 [[['Toy','Apna hierarchy.'],['dig','Nahi hai.']],{title:'Practice (mera toy trace)',head:H,rows:[['Steps','root, TLD, auth'],['Result','203.0.113.10, 3 queries'],['Real dig/nslookup','Nahi chalaya']]}],
 [[['Flow','DNS, TCP, TLS, HTTP.'],['Cache','Beech me.']],{title:'Interview: URL flow',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli tukde','Toy DNS, TLS 3.3-3.9 ms, 301, 304, h2'],['Browser','Nahi chalaya']]}],
 [[['Auth','Cert chain.'],['Enc','AES-GCM.']],{title:'Interview: HTTPS',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli tukde','Tamper fail, hostname fail, no-CA fail'],['Speed','AES ~11.1 GB/s, RSA sign 2648/s']]}],
 [[['Idempotent','Baar-baar same halat.'],['POST','Duplicate ban sakta.']],{title:'Interview: methods (asli)',head:H,rows:[['POST x2','2 created'],['PUT x2','Ek value'],['PATCH x2','Counter +2 (mera)'],['Final state','counter 4, posts 2, value null']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Transport Layer — TCP & UDP.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch103-a.cjs')[0].slug,'Agla chapter: Network Security & Troubleshooting.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
