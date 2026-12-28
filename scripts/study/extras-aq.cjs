// Extra depth for Stage 2.2 · Chapter 3 · topics 7-13
module.exports = {
'file-storage-s3-cloudinary-presigned-urls': {
  deep:[
    ['CDN aur private files', `**CDN** (CloudFront, Cloudflare) files ko **user ke paas ke server** se deta: **tez.** **Private files** ke liye **signed URL/cookie** (kuch samay chalne wala). **Public images** (blog) CDN se, **private (invoice)** presigned GET se.`],
    ['Upload ke baad kya', `Presigned PUT ke baad **server ko pata nahi** file aayi ya nahi. Isliye client **"ho gaya"** bataye aur server **HEAD request** se **file ki maujoodgi aur size** jaanche, ya **S3 event** (webhook jaisa) sune, phir **key DB me** likhe.`]],
  compare:{title:'S3 vs Cloudinary', head:['Baat','S3','Cloudinary'], rows:[
    ['Kiske liye','Har tarah ki file','Image/video'],
    ['Resize/format','Khud (ya Lambda)','URL se, built-in'],
    ['Kharcha','Sasta, scale par','Aasaan, scale par mehnga'],
    ['Nirbharta','Kam (S3-jaise kai)','Zyada']]},
  before:[['file-uploads-multer','Server se upload.'],['crypto-module','Signature ka vichaar.']],
  after:[['email-nodemailer-resend-sendgrid','Ab mail ki baat.'],['background-jobs-bullmq','Upload ke baad kaam.']] },

'email-nodemailer-resend-sendgrid': {
  deep:[
    ['SPF, DKIM, DMARC saral shabdon me', `**SPF:** DNS me list ki **kaun se server** tumhare domain se mail bhej sakte. **DKIM:** mail par **digital mohar** jo **badla nahi** saabit karti. **DMARC:** **in dono fail** hon to **kya karna** (reject/quarantine). Teeno **seva ke dashboard** me DNS records ke roop me milte.`],
    ['Bounce, complaint, unsubscribe', `**Bounce** (address galat) aur **complaint** (user ne spam dabaya) **bahut ho gayi** to seva **tumhe rok** sakti. **Bounce wale address hatao.** Marketing me **unsubscribe link** kanooni zaroorat (**apne desh ke niyam verify karo**).`]],
  compare:{title:'SMTP library vs seva', head:['Baat','nodemailer + SMTP','Resend/SendGrid'], rows:[
    ['Kaun karta','Tum sambhalo','Seva sambhalti'],
    ['Inbox me pahunchna','Mushkil','Behtar'],
    ['Tracking','Nahi','Haan'],
    ['Kharcha','Server ka','Free tier phir daam']]},
  before:[['file-storage-s3-cloudinary-presigned-urls','Files ke baad.'],['dotenv-env-files','API key env me.']],
  after:[['background-jobs-bullmq','Mail ko queue me bhejna.'],['rate-limiting-express-rate-limit','Mail form par seema.']] },

'background-jobs-bullmq': {
  deep:[
    ['Queue ke bina kya hota', `Signup par mail seedha bheji aur seva **10 sec** atki to **user 10 sec** intezaar. Seva **down** to **signup bhi fail.** Queue me daalne se **signup turant**, mail **baad me, retry ke saath.** **User ka anubhav** aur **bharosa** dono behtar.`],
    ['Scheduler vs cron', `Server par **cron** kai servers me **har ek par chal** jaata (double). BullMQ scheduler **Redis me ek jagah** rehta, to **ek hi baar** chalta. Aur **fail/retry** ka haal **dikhta.** Isliye bade app me **BullMQ scheduler** pasand.`]],
  compare:{title:'Seedha vs queue', head:['Baat','Request me kaam','Queue me kaam'], rows:[
    ['Jawab ki raftar','Dhimi','Turant'],
    ['Fail par','User ko error','Retry'],
    ['Restart par','Kaam gaya','Bacha (Redis)'],
    ['Jatilta','Kam','Redis + worker']]},
  before:[['email-nodemailer-resend-sendgrid','Queue me kya daalte.'],['worker-threads','Process aur threads ka farak.']],
  after:[['caching-with-redis','Wahi Redis cache ke liye.'],['websockets-ws-socket-io','Live updates job ke haal ke.']] },

'caching-with-redis': {
  deep:[
    ['Cache kahan-kahan', `Cache **kai jagah**: **browser** (Cache-Control), **CDN**, **app ke andar (memory)**, **Redis**, **DB ka apna**. **Jitna user ke paas, utna tez.** Redis **kai servers ka saajha** cache hai (app memory sirf ek server ka).`],
    ['Cache me galat kya jaaye', `**Personal data** saajhe key me, **bahut purana data**, ya **galat user ko** jawab: ye **bade bug.** **Test** karo ki **do user alag data** dekhte hain aur **update ke baad** naya data dikhta.`]],
  compare:{title:'Cache ke tareeke', head:['Pattern','Kaise','Kab'], rows:[
    ['Cache-aside','App khud: miss par DB, phir cache','Sabse aam'],
    ['Write-through','Likhte waqt cache bhi','Kam badalne wala data'],
    ['TTL only','Samay par khud mite','Thoda purana chalega']]},
  before:[['background-jobs-bullmq','Redis ka doosra use.'],['pagination-offset-cursor-keyset','Page ke jawab.']],
  after:[['websockets-ws-socket-io','Redis pub/sub aur adapter.'],['graphql-basics-apollo-server','GraphQL me caching ka sawal.']] },

'websockets-ws-socket-io': {
  deep:[
    ['WebSocket vs SSE vs polling', `**Polling:** har baar poocho (aasaan, bekaar calls). **SSE:** server se client **ek taraf** stream (pehle dekha, aasaan). **WebSocket:** **dono taraf**, **chat/game** jaise. **Zaroorat se zyada bhaari** tool mat lo.`],
    ['Heartbeat aur reconnect', `Connection **chupchaap toot** sakta (wifi). **Ping/pong (heartbeat)** se **mara hua connection** pakdo. Client **dobara judne** ki koshish kare (**backoff** ke saath). Socket.io ye **khud** karta, **ws me khud** likhna padta.`]],
  compare:{title:'ws vs Socket.io', head:['Baat','ws','Socket.io'], rows:[
    ['Halka','Haan','Zyada bhaari'],
    ['Rooms/namespaces','Khud','Built-in'],
    ['Auto-reconnect','Khud','Built-in'],
    ['Client','Koi bhi WebSocket','Socket.io client']]},
  before:[['server-sent-events','Ek taraf ka stream.'],['cors','Origin ki jaanch.']],
  after:[['graphql-basics-apollo-server','Ek aur API tareeka.'],['backend-testing-pyramid-unit-integration-e2e','Real-time code ke tests.']] },

'graphql-basics-apollo-server': {
  deep:[
    ['Schema-first vs code-first', `**Schema-first:** pehle **SDL** likho, phir resolvers. **Code-first:** code (classes/functions) se **schema ban** jaata (Nexus, TypeGraphQL). **Schema-first seedha** aur seekhne me **saaf**; code-first me **type safety** achhi. **Team ke hisab se.**`],
    ['Caching ka sawal', `REST me **HTTP cache** (GET + URL) aasaan. GraphQL me **ek POST endpoint** to wo **seedha nahi** chalta. Phir **persisted queries**, **DataLoader**, **Redis**. Ye **GraphQL ka asli kharcha** hai.`]],
  compare:{title:'REST vs GraphQL', head:['Baat','REST','GraphQL'], rows:[
    ['Endpoint','Kai','Ek'],
    ['Data ki shape','Server tay','Client tay'],
    ['HTTP cache','Aasaan','Mushkil'],
    ['Seekhna','Aasaan','Zyada']]},
  before:[['express-router','Express me routes.'],['caching-with-redis','Caching ke tareeke.']],
  after:[['grpc-basics-protobuf','Services ke beech aur tareeka.'],['relational-model-tables-rows-columns-primary-foreign-keys','DataLoader aur N+1 ka asli ilaj.']] },

'grpc-basics-protobuf': {
  deep:[
    ['Protobuf ka size aur raftar', `Protobuf me **field ka naam nahi, sirf number + value** jaata. **JSON me [[\"name\":\"Asha\"]]** me naam bhi dohrata. Isliye **chhota (aksar kai guna)**, aur **parse tez.** Fayda **bahut requests** par dikhta.`],
    ['Schema badalte hue surakshit', `**Naya field** naye number ke saath jodo (purane client **ignore** karenge). **Field hatana** ho to **number reserve** karo ([[reserved 3;]]) taaki **kabhi dobara use na ho.** **Number/type badalna** tod deta.`]],
  compare:{title:'gRPC vs REST', head:['Baat','gRPC','REST'], rows:[
    ['Data','Binary protobuf','JSON'],
    ['Contract','.proto (typed)','OpenAPI (alag)'],
    ['Browser','Seedha nahi','Haan'],
    ['Streaming','Built-in','Mushkil/SSE']]},
  before:[['graphql-basics-apollo-server','Ek aur API tareeka.'],['streams-pipe-pipeline','Streaming ka vichaar.']],
  after:[['jest-describe-it-expect-hooks','API/service ke tests.'],['~Stage 2.5 — Production Backend Engineering','Microservices ke baare me aur.']] },
};
