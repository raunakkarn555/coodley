// Extra depth for Stage 6.3 · Capstone Projects · 14 topics
const T=[...require('./ch88-a.cjs'),...require('./ch88-b.cjs'),...require('./ch88-c.cjs')].map(t=>t.slug);
const P=require('./ch87-a.cjs').slice(-1)[0].slug;
const X=[
 [[['Version','Registry se dekho.'],['Secrets','.env, git me nahi.']],{title:'npm registry (aaj, asli)',head:['Package','Latest'],rows:[['next','16.4.6 (next@14: 14.2.35)'],['prisma','8.0.0-rc.36'],['next-auth / @auth/core','4.24.15 / 0.41.3'],['resend / stripe','6.40.0 / 23.2.0']]}],
 [[['Signature','HMAC check.'],['Idempotency','Unique event id.']],{title:'Webhook tests (asli, Stripe-style)',head:['Test','Natija'],rows:[['Valid','ok'],['Body badla','bad-signature'],['10 min purana','stale'],['Event 3 baar','applied, skipped, skipped'],['Out-of-order naive','Galat status']]}],
 [[['Token hash','DB me sirf hash.'],['Single use','Ek baar.']],{title:'Reset token (asli)',head:['Cheez','Natija'],rows:[['Token / DB hash','43 chars / 64 hex'],['Pehli / doosri baar','ok / already used'],['16 min baad','expired']]}],
 [[['RBAC','Server par check.'],['IDOR','Object-level.']],{title:'Flask + PyJWT (asli)',head:['Test','Status'],rows:[['No token','401'],['User on admin','403'],['Admin','200'],['alg=none','401'],['Buggy route (IDOR)','200 (leak)']]}],
 [[['Trigger','Update/delete roke.'],['Hash chain','Chhed-chhad pakde.']],{title:'Audit log (asli, Postgres 16)',head:['Cheez','Natija'],rows:[['UPDATE/DELETE','audit is append-only'],['Owner disables trigger','Edit ho gaya'],['Chain check','Row 1 flag']]}],
 [[['JWT','Handshake par.'],['Fan-out','Ek machine.']],{title:'ws server (asli, Socket.io nahi)',head:['Cheez','Natija'],rows:[['Bad token','Close 4001'],['200 clients fan-out','p50 3.6 / max 4.3 ms']]}],
 [[['Presence','Join/leave.'],['History','Memory me, DB nahi.']],{title:'ws rooms (asli)',head:['Cheez','Natija'],rows:[['Events bob ko','history, presence, typing, msg'],['Presence','[asha,bob] to [bob]'],['Late joiner history','1 item (in-memory)']]}],
 [[['Magic bytes','Extension nahi.'],['Pointer','Receipts ka storage.']],{title:'Asli tests',head:['Cheez','Natija'],rows:[['Upload png/exe.png/2MB','200 / 415 / 413'],['Receipts rows','500,000 vs 50'],['Search 2 lakh rows','LIKE ~34 ms vs GIN 0.11 ms']]}],
 [[['Atomic update','Ek SQL.'],['Webhook','Order paid ka sach.']],{title:'Overselling (asli, Postgres, stock 100)',head:['Tarika','Orders confirmed','Stock left'],rows:[['Naive','200 (3 trials)','79 / 85 / 86'],['Atomic','100','0']]}],
 [[['Inventory','Atomic.'],['Order states','Record.']],{title:'Inventory race (asli)',head:['Cheez','Natija'],rows:[['200 attempts, naive','200 confirmed'],['200 attempts, atomic','100 safal']]}],
 [[['Typo tolerance','Edit distance.'],['Facets','Filter.']],{title:'Mera toy (Algolia nahi)',head:['Query','Natija'],rows:[['mouze','Wireless Mouse'],['keybord','Mechanical Keyboard'],['headfones / cabel','Khaali (distance 2)'],['speaker + cables','Khaali']]}],
 [[['REST','Fix endpoints.'],['GraphQL','Jo chahiye.']],{title:'GraphQL (asli, graphql-core)',head:['Cheez','Natija'],rows:[['100 posts naive','100 author calls'],['Per-request cache','50 lookups'],['Galat field','Schema error']]}],
 [[['Lighthouse','Mobile, simulate.'],['Caveat','Dev server, gzip nahi.']],{title:'Coodley par asli Lighthouse 12.8.2',head:['Page','Perf','A11y','BP','SEO'],rows:[['Home','56','92','93','100'],['Study hub stage-6-1','99','98','96','100']]}],
 [[['--no-ff','Branch ke commit rahe.'],['Squash','Ek commit.']],{title:'Local git (asli)',head:['Cheez','Natija'],rows:[['git log commits','8'],['first-parent','3'],['Conventional regex','4 of 8 pass']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Target Company Preparation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch89-a.cjs')[0].slug,'Agla stage: Placements, Career & Professional Skills.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
