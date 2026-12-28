// Stage 2.4 · Chapter c2-4-2 · topics 4-8
module.exports = [
{ i:4, slug:'railway-render-deploy-nodejs-backend', icon:'zap', title:'Railway / Render — deploy Node.js backend with zero config',
  hook:`Hostel me **mess** hai: tum **khana banane ki jhanjhat** nahi uthate, bas **plate lete ho.** **Railway aur Render** deployment ka **mess** hain: tum **GitHub repo jodte ho**, wo **server, HTTPS, restart** sab sambhalte. **"Zero config"** matlab **bahut kam setup**: code push kiya, **URL mil gaya.** Shuruaati backend ke liye **sabse aasaan raasta.**`,
  points:[
    `**PaaS kya hai:** **Platform as a Service.** Tum **code (ya Docker image)** dete ho, platform **server, OS, HTTPS, restart, logs** sambhalta. **Railway, Render, Fly.io, Heroku** isi tarah ke. **Fayda:** **tez shuruaat**, **DevOps kam.** **Nuksan:** **scale par mehnga**, **kam niyantran** (VPS/AWS ke mukable).`,
    `**Railway:** GitHub repo jodo -> **project banta**, **service**; **builder khud pehchanta** ([[package.json]] dekh kar Node ya tumhara **Dockerfile**). **Database (Postgres, Redis) ek click**, aur **[[DATABASE_URL]] khud jud** jaata. **Variables** dashboard me. **Public URL** generate. (Pricing/free credits **badalte, verify karo**.)`,
    `**Render:** **Web Service** banao, repo jodo, **Build Command** ([[npm ci]]), **Start Command** ([[node server.js]]). **Health Check Path** ([[/health]]). **Managed Postgres/Redis.** **[[render.yaml]]** (Blueprint) se **poora setup code me.** **Free tier** par app **soti** (idle par band, pehli request dheemi; **verify karo**).`,
    `**Tumhare code ki zaroorat (zaroori):** (1) **[[process.env.PORT]] par suno** (platform port deta; **3000 hardcode mat karo**). (2) **[[0.0.0.0]] par bind** karo ([[localhost]] par nahi, nahi to bahar se nahi pahunch). (3) **[[/health]]** route. (4) **SIGTERM par graceful shutdown.** (5) **Config env se.** Neeche ka sample asli me chalaya.`,
    `**Deploy ka flow:** (1) repo jodo. (2) **Build/start command** (ya Dockerfile). (3) **Env variables** daalo (**secrets yahin**). (4) **Deploy.** (5) Har **main push par auto-deploy** (CD apne aap). (6) **Logs aur metrics** dashboard me. **PR preview** (kuch platforms) alag URL deta.`,
    `**Database aur migrations:** platform ka **managed DB** lo (**backup, update** wo sambhale). App ko **[[DATABASE_URL]]** env se. **Migrations** ko **deploy ke baad/pehle command** me ([[npm run migrate]]) chalao (Render me **pre-deploy command**, **verify karo**). **Production DB ko staging se alag** (alag service).`,
    `**Custom domain aur HTTPS:** domain jodo, platform **DNS record** batata ([[CNAME]]), **HTTPS (certificate) khud** lagta. **Tumhe certbot/nginx nahi chahiye.** (Wahi **neeche ke topics** jab **apna server** chalate ho.) **HSTS/redirect** platform sambhal leta (**verify karo**).`,
    `**Seemayein:** **Persistent disk** nahi (default me): **file container me likhi to deploy par gayab**; **S3/volume** use karo. **Sleep/cold start** (free). **Scale** ke liye instances badhao (**kharcha**). **Vendor lock-in** thoda; **Dockerfile** rakho to **kahin bhi** chal sake (portable). **Region** apne users ke paas.`,
    `**Galtiyan:** (1) **Port 3000 hardcode.** (2) **localhost par bind.** (3) **Secrets repo me.** (4) **File ko disk par rakhna** (gayab). (5) **Free tier ko production** maanna (sota hai). (6) **Health check nahi.** (7) **Migration bhoolna** (naya code purane schema par). (8) **Region door.**`
  ],
  code:{demo:false, src:`// server.js  (Railway/Render ke liye tayyar; asli me chalaya)
const express = require('express');
const app = express();

app.get('/health', (req, res) => res.json({ status: 'ok', uptime: Math.round(process.uptime()) }));
app.get('/', (req, res) => res.send('Namaste'));

const port = process.env.PORT || 3000;                       // platform PORT deta
const server = app.listen(port, '0.0.0.0', () => console.log('sun raha hoon:', port));   // 0.0.0.0, localhost nahi

// Graceful shutdown: naye deploy par purane ko dheere band karo
function shutdown(sig) {
  console.log(sig, 'mila, band kar raha hoon');
  server.close(() => { console.log('connections khatam, exit'); process.exit(0); });
  setTimeout(() => process.exit(1), 10000).unref();          // atke to 10 sec baad zabardasti
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// package.json:  "scripts": { "start": "node server.js" }
// Render: Build Command = npm ci,  Start Command = npm start,  Health Check Path = /health
// Railway: repo jodo, builder khud pehchanta; Variables me DATABASE_URL aadi
// Natija (asli me): PORT=3300 par /health -> {"status":"ok"}; SIGTERM par "connections khatam, exit"`, note:`Platform ki teen zaroorat: PORT env, 0.0.0.0 bind aur health route, saath me graceful shutdown. Platform ke dashboard ke steps aur pricing badalte, verify karo.`},
  mistakes:[
    `**Port 3000 hardcode karna aur localhost par bind karna.** Platform ka diya PORT use karo aur 0.0.0.0 par suno, nahi to deploy chalu hokar bhi bahar se nahi dikhta.`,
    `**File ko container ki disk par rakhna.** Deploy/restart par gayab ho jaati; S3 ya platform volume use karo.`],
  quiz:[
    {q:`PaaS (Railway/Render) par Node app ke liye teen zaroori baatein kya hain?`, a:`**process.env.PORT** par sunna, **0.0.0.0** par bind karna, aur ek **/health** route (saath me SIGTERM par graceful shutdown). Config env variables se.`},
    {q:`PaaS ka fayda aur nuksan kya hai?`, a:`**Fayda:** server/HTTPS/restart platform sambhalta, tez shuruaat. **Nuksan:** scale par mehnga, kam niyantran, thoda vendor lock-in (Dockerfile rakhne se kam).`}],
  recap:`PaaS (Railway, Render) code se URL tak sab sambhalta. Repo jodo, build/start command (ya Dockerfile), env variables, auto-deploy. App me PORT env, 0.0.0.0, /health, graceful shutdown. Managed DB aur migrations, HTTPS khud. Disk persistent nahi, free tier soti hai. Pricing aur steps verify karo.`,
  can:[`Node backend ko Railway/Render ke liye tayyar karke (PORT, health, shutdown) deploy kar sakte ho.`, `PaaS aur apne server ka farak aur seemayein samjha sakte ho.`]},

{ i:5, slug:'vercel-frontend-serverless-edge', icon:'globe', title:'Vercel — frontend deployment, serverless functions, Edge Runtime',
  hook:`Restaurant ke bajaye **cloud kitchen**: **ghar par bhi order**, aur **jab order aaye tab hi chulha jale**, bina order **kuch nahi chalta (aur kharcha nahi).** **Vercel** me tumhara **frontend (React/Next.js)** duniya bhar ke servers (CDN) se **tez dikhta**, aur **backend ke chhote kaam** **serverless functions** (jab zaroorat tabhi chalte) me. **Edge** ka matlab **user ke aur bhi kareeb.**`,
  points:[
    `**Vercel kya hai:** **frontend aur full-stack (khaas kar Next.js)** ke liye hosting platform. **GitHub repo jodo** -> **har push par auto-deploy**, **HTTPS**, **CDN**. **Next.js unhi ka** banaya (**Vercel Next.js ka mool company**), isliye **sabse smooth.** React/Vite/Astro bhi chalte. (Pricing aur limits **verify karo**.)`,
    `**Static + CDN:** **build ke baad ki HTML/JS/CSS files** duniya ke **CDN nodes** par; user ko **sabse paas wale node** se. **Tez, sasta, bharosemand.** Frontend ke liye **ideal.** (CDN pehle dekha.)`,
    `**Preview deployments:** **har PR ko apna alag URL.** Tester/designer **bina merge** dekh sake. **Branch = URL.** PR band hone par **hat jaata.** **Production = main branch.** Ye **bahut pasand** kiya jaane wala fayda.`,
    `**Serverless functions:** [[api/hello.js]] jaisa **chhota function**, jo **request aane par hi chalta**, kaam ke baad **band.** **Fayda:** server sambhalna nahi, **auto-scale**, **use jitna hi kharcha.** **Nuksan:** **cold start** (pehli baar dheema), **chhota time-limit**, **lagataar chalne wala (WebSocket, long job) nahi.** Neeche namuna asli me chalaya.`,
    `**Function ka dhaancha:** [[module.exports = function handler(req, res) {...}]] (Node style, [[res.status(200).json(...)]]), ya Next.js me **route handlers** ([[app/api/hello/route.js]], Web [[Request/Response]]). **Style version se badalta** (**verify karo docs**). **State yaad nahi** rehta: **database** me rakho.`,
    `**Edge Runtime:** function **user ke sabse paas ke node** par, **bahut tez shuruaat**, par **limited**: **Web APIs** (fetch, Request, Response), **kai Node APIs nahi** (fs, kai packages). **Kab:** **auth check, redirects, A/B test, chhote/tez kaam.** **Kab nahi:** bhaari DB/Node-library wala kaam. [[export const config = { runtime: 'edge' }]] (**verify karo**).`,
    `**Vercel par backend kab:** **API routes/chhote backend** theek. **Bada Express server, WebSocket, background jobs, lamba kaam** me **mushkil** (serverless). Aise me **Railway/Render/VPS** par chalao aur **frontend Vercel** par; **dono milkar** aam. **Database** serverless-friendly (connection pooling) chahiye.`,
    `**Env variables aur domains:** **Production/Preview/Development** ke **alag variables** (pichhla topic). **Public variables** ([[NEXT_PUBLIC_]]) **browser me dikhte** (secret mat rakho!). **Custom domain**, HTTPS khud. **Build-time vs runtime** variable ka farak yaad rakho.`,
    `**Galtiyan:** (1) **Serverless me state/file** rakhna. (2) **Har request par naya DB connection** (limit bhar jaati, pooling lo). (3) **Edge me Node-only library.** (4) **NEXT_PUBLIC me secret.** (5) **Lambe kaam serverless me** (timeout). (6) **Bina cache** har baar function. (7) **Vercel par WebSocket** chahna.`
  ],
  code:{demo:false, src:`// api/hello.js   (Vercel serverless function, Node style; handler asli me chalaya)
module.exports = function handler(req, res) {
  const name = req.query.name || 'duniya';
  res.status(200).json({ message: 'Namaste, ' + name, region: process.env.VERCEL_REGION || 'local' });
};
// Deploy ke baad:  https://meri-app.vercel.app/api/hello?name=Asha
// Natija: 200 {"message":"Namaste, Asha","region":"local"}   (local jaanch me)

// Edge Runtime (alag tareeka): Web API wala, Node API sab nahi (syntax verify karo):
//   export const config = { runtime: 'edge' };
//   export default function handler(request) {
//     return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
//   }

// Env variables (Vercel dashboard): DATABASE_URL (secret, sirf server)
//                                  NEXT_PUBLIC_API_URL (browser me dikhega, secret nahi)`, note:`Serverless function ek chhota handler. Natija local mock se jaancha. Edge ka syntax aur Next.js route handlers version ke hisaab se badalte, docs verify karo.`},
  mistakes:[
    `**Serverless function me state ya file rakhna.** Har request naya instance ho sakta; data database ya storage me rakho.`,
    `**NEXT_PUBLIC_ wale variable me secret rakhna.** Wo browser ke bundle me jaata aur sab dekh sakte; secrets sirf server variables me.`],
  quiz:[
    {q:`Serverless function aur lagataar chalne wale server me kya fark hai?`, a:`Function **sirf request par chalta**, baad me band: auto-scale, use jitna kharcha, par **cold start**, **time-limit**, WebSocket/long job nahi. Server **hamesha chalta**, state aur lamba kaam rakh sakta.`},
    {q:`Edge Runtime kab achha aur kab nahi?`, a:`**Achha:** user ke paas, bahut tez: auth check, redirect, A/B test. **Nahi:** jahan **Node-only libraries** ya bhaari DB kaam chahiye, kyunki Edge me sirf Web APIs aur seemit Node.`}],
  recap:`Vercel frontend/Next.js ka hosting: GitHub se auto-deploy, CDN, HTTPS, har PR ka preview URL. Serverless functions request par chalte (auto-scale, cold start, time-limit, state nahi). Edge Runtime user ke paas par seemit (Web APIs). Bada/lamba backend Railway/Render par, frontend Vercel par. NEXT_PUBLIC me secret nahi, DB pooling.`,
  can:[`Frontend ko Vercel par deploy karne ka flow (preview aur production) bata sakte ho.`, `Serverless aur Edge ki seema aur sahi upyog samjha sakte ho.`]},

{ i:6, slug:'aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc', icon:'cpu', title:'AWS basics — EC2, S3, RDS, Lambda, CloudFront, IAM, VPC (conceptual)',
  hook:`AWS ek **bahut bada bazaar** hai jisme **hazaaron dukaanein**: koi **kiraye ka kamra (server)**, koi **godown**, koi **tayyar khana (DB)**. Pehli baar jaao to **bhatak** jaaoge. Isliye **saat dukaanein** pehchan lo: **EC2, S3, RDS, Lambda, CloudFront, IAM, VPC.** Aur ek **sabse zaroori sabak**: **bill alarm lagao**, nahi to **mahine ke ant me jhatka.**`,
  points:[
    `**AWS kya hai:** Amazon ka **cloud**: **kiraye par** computing, storage, database **jitna use utna bill.** **Regions** (duniya ke shehar jaise [[ap-south-1]] Mumbai) aur har region me **Availability Zones (AZ)** (alag data centers). **Users ke paas wala region** chuno. **Console, CLI, SDK** teeno se chalta.`,
    `**EC2 (virtual server):** **Linux/Windows machine** kiraye par. **Poora niyantran**: Node, nginx, Docker khud install. **Fayda:** lachila. **Nuksan:** **patching, security, scaling khud.** **Instance type** (t3.micro...) se power/daam. **Security group** = **firewall** (kaun sa port khula). **Chhote startup ke liye PaaS se mushkil** par seekhne laayak.`,
    `**S3 (object storage):** **files ka godown** (images, backups, static site). **Bucket + key**, **bahut sasta, bharosemand.** **Presigned URL** (pichhle chapter me) yahin. **Default private**; **public mat karo** (bahut data-leak yahin se). **Versioning, lifecycle rules** (purani files sasti jagah) hote.`,
    `**RDS (managed database):** **PostgreSQL/MySQL** jise **AWS sambhale**: **backup, update, failover.** Tum **server nahi**, sirf **connection.** **Aurora** (AWS ka tez version). **Private subnet** me rakho (**seedha internet par nahi**). **EC2 par DB khud chalana** mushkil (backup/safety) isliye RDS pasand.`,
    `**Lambda (serverless):** **chhota function, event par chalta** (API Gateway request, S3 upload, schedule). **Server nahi**, **auto-scale**, **jitna chale utna bill.** Vercel ke functions jaisa (peeche wahi). **Seema:** time-limit, cold start. **Chhote/event-wale kaam** ke liye shandar.`,
    `**CloudFront (CDN):** **S3/server ke aage** cache layer duniya me. **Tez + sasta + suraksha (HTTPS, DDoS ki dhaal).** **Static site = S3 + CloudFront** ek aam combo. Cloudflare jaisa vikalp bhi. **Cache invalidation** ka khayal.`,
    `**IAM (adhikaar):** **Kaun kya kar sakta.** **User** (insaan), **Role** (machine/service ko adhikaar, **chaabi nahi**), **Policy** (JSON: Allow/Deny **kaun sa Action, kaun se Resource par**). **Least privilege**: **sirf zaroori** adhikaar. **Root account** se roz kaam **mat karo**, **MFA** lagao. Neeche ek policy ka namuna.`,
    `**VPC (apna private network):** AWS ke andar **tumhara alag network.** **Subnets** (public: internet se, **private**: andar ka), **security groups/NACL** (firewall), **internet gateway**. **Pattern:** **API public subnet** me (ya load balancer), **DB private subnet** me. **Seedha DB ko internet par mat kholo.**`,
    `**Bill aur suraksha ki aadatein:** (1) **Billing alarm/Budget** pehle din. (2) **Root MFA.** (3) **Access keys code me nahi**, **roles**. (4) **S3 public nahi.** (5) **Bekaar resources band** (chalte instance, NAT gateway, unattached disk **bill badhate**). (6) **Free tier ki seema/avadhi** (**verify karo**). **Galtiyan:** access key GitHub par, S3 public, DB public, bill alarm nahi, region door, IAM me [[*]] (sab adhikaar).`
  ],
  code:{demo:false, src:`// IAM policy (JSON): least privilege. Sirf avatars/ folder me upload ki ijazat
// (JSON ka format asli me jaancha; AWS me lagane ke liye apna bucket naam)
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "UploadAvatarsOnly",
      "Effect": "Allow",
      "Action": ["s3:PutObject"],
      "Resource": "arn:aws:s3:::my-bucket/avatars/*"
    }
  ]
}

// Kaun sa kab (ek nazar):
//   Frontend static     -> S3 + CloudFront
//   Backend (Express)   -> EC2 / ECS (container) / ya PaaS
//   Database            -> RDS (private subnet)
//   Chhota event kaam   -> Lambda
//   Adhikaar            -> IAM roles (chaabi code me nahi)
//   Network             -> VPC: API public, DB private
// Pehla kaam: Billing alarm + root par MFA`, note:`IAM policy ka least-privilege namuna. Baaki sab conceptual hai; asli AWS account ke bina chalaya nahi. Free tier, pricing aur service naam verify karo.`},
  mistakes:[
    `**Access keys code ya GitHub me daalna.** Bots minutes me utha lete aur bill/leak; IAM roles use karo, keys env/secret manager me.`,
    `**Billing alarm na lagana.** Bhoola hua chalta resource bill bada deta; pehle din Budget aur alarm lagao.`],
  quiz:[
    {q:`EC2, Lambda aur RDS me kya fark hai?`, a:`**EC2:** poora virtual server (niyantran + khud sambhalna). **Lambda:** event par chalne wala chhota function (serverless). **RDS:** managed database (backup/update AWS sambhale).`},
    {q:`IAM me least privilege ka kya matlab hai?`, a:`Har user/role ko **sirf utne adhikaar jitne zaroori** (jaise ek bucket ke ek folder me upload). **Roles** machine ko adhikaar dete, chaabi code me nahi; root se roz kaam nahi.`}],
  recap:`AWS cloud: regions aur AZs, jitna use utna bill. EC2 (virtual server), S3 (files, private default), RDS (managed DB), Lambda (event function), CloudFront (CDN), IAM (users/roles/policies, least privilege), VPC (private network, DB private subnet). Pehle billing alarm aur root MFA, keys code me nahi, S3/DB public nahi.`,
  can:[`AWS ki saat mukhya services ka kaam aur kab kaun bata sakte ho.`, `Least-privilege IAM policy aur surakshit aadatein (MFA, billing alarm) samjha sakte ho.`]},

{ i:7, slug:'nginx-reverse-proxy-static-ssl-rate-limit', icon:'swap', title:'Nginx — reverse proxy, serving static files, SSL termination, rate limiting',
  hook:`Bade hotel ke **reception** par ek aadmi baitha hai: **mehmaan seedha kamre me nahi jaata**; reception **pehchanta**, **dikhata kaun sa kamra**, **bheed ho to rokta**, aur **zaroori ho to saman uthata.** **Nginx** tumhare Node app ka **reception** hai: bahar se **HTTPS** leta, **static files** khud deta, **seedhi bheed rokta**, aur **baaki** Node ko **peeche bhejta.**`,
  points:[
    `**Nginx kya hai:** bahut tez **web server aur reverse proxy.** **Reverse proxy:** client **nginx se baat** karta, nginx **peeche tumhare Node app** se. **Client ko Node dikhta hi nahi.** **Kyun:** Node ko **seedha internet par** kholna (80/443) **nahi** chahiye; nginx **sakht, tez aur taiyaar.**`,
    `**Kyun chahiye:** (1) **SSL/HTTPS** nginx sambhale (**termination**), Node bas HTTP. (2) **Static files** nginx **bahut tez** deta (Node ko kaam nahi). (3) **Rate limit, gzip, caching.** (4) **Ek server par kai app** (domain/path se alag). (5) **Load balancing** kai Node instances me. (6) **Node ko 80/443 par root se nahi** chalana pade.`,
    `**Config ka dhaancha:** [[nginx.conf]] me [[http { server { location /path { ... } } }]]. **[[server]]**: ek site ([[listen]], [[server_name]]). **[[location]]**: URL ke hisaab se kaam. [[nginx -t]] **config jaanch**, [[nginx -s reload]] (**bina band kiye** lagao). Ubuntu me aam jagah [[/etc/nginx/sites-available]].`,
    `**Reverse proxy:** [[location /api/ { proxy_pass http://node_app; }]]. **[[upstream node_app { server 127.0.0.1:3000; }]]** (peeche kaun; **kai server** do to load balance). **Zaroori headers:** [[proxy_set_header Host $host]], [[X-Real-IP]], [[X-Forwarded-For]], **[[X-Forwarded-Proto $scheme]]** (Node ko batao ki **bahar se HTTPS tha**).`,
    `**Express me trust proxy:** nginx ke peeche Node ko **client ka asli IP** aur **https** nahi dikhta jab tak [[app.set('trust proxy', 1)]] na ho. **Rate limiting (pehle dekha)** aur **secure cookies** ke liye **zaroori.** Asli test me [[req.protocol]] **https** aur [[req.ip]] sahi aaya. **Bina iske** rate limit **sab ko ek IP** (nginx) samjhega!`,
    `**Static files:** [[location /static/ { root /var/www; expires 7d; }]]. Nginx **seedha disk se** deta, **cache headers** ([[expires]]) ke saath. Frontend ki **build files** yahin (ya CDN par). Node ka **[[express.static]]** chhote kaam ke liye theek, par **nginx/CDN behtar.**`,
    `**SSL termination aur redirect:** [[listen 443 ssl]], [[ssl_certificate]]/[[ssl_certificate_key]] (agle topic), [[ssl_protocols TLSv1.2 TLSv1.3]]. **HTTP ko HTTPS par bhejo**: [[server { listen 80; return 301 https://$host$request_uri; }]]. **HSTS** header ([[add_header Strict-Transport-Security ... always]]). Asli test: 301 redirect, HSTS, **HTTPS par proxy** sab chale.`,
    `**Rate limiting:** [[limit_req_zone $binary_remote_addr zone=api:10m rate=2r/s]]; location me [[limit_req zone=api burst=3 nodelay]], [[limit_req_status 429]]. **Asli naap:** 8 tezi se request me **pehli 4 (1 + burst 3) 200**, **baaki 429.** App ke rate limit **se pehle** hi **sasti rok.** **Nginx band/Node gira** to **502 Bad Gateway.**`,
    `**Galtiyan:** (1) **proxy headers nahi** (Node ko galat IP/proto). (2) **trust proxy nahi** (rate limit sab par ek). (3) **nginx -t bina** reload (toot jaata). (4) **Node ko bhi seedha internet par** khula chhodna. (5) **HTTP redirect nahi.** (6) **upload size limit** ([[client_max_body_size]] default **1MB**, 413). (7) **Timeout** (lambe request par 504). (8) **Config ke secrets/permissions** (file padhne ka haq).`
  ],
  code:{demo:false, src:`# nginx.conf  (ek zaroori hissa; asli nginx 1.24 par nginx -t aur curl se jaancha gaya)
limit_req_zone $binary_remote_addr zone=api:10m rate=2r/s;
upstream node_app { server 127.0.0.1:3100; }

server {                                   # HTTP -> HTTPS
  listen 80;
  server_name example.com;
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl;
  server_name example.com;
  ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

  location /static/ { root /var/www; expires 7d; }          # static nginx se

  location /api/ {
    limit_req zone=api burst=3 nodelay;                     # tezi par rok
    limit_req_status 429;
    proxy_pass http://node_app;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}

// Node: app.set('trust proxy', 1);   // nginx ke peeche zaroori
// Asli natije (local ports par): http -> 301; https static 200 + HSTS + Expires;
// /api/me -> {"ip":"127.0.0.1","proto":"https",...}; 8 request: 200 200 200 200 429 429 429 429; app band -> 502`, note:`Asli nginx par test kiya: redirect, HSTS, static, proxy, rate limit aur 502. Certificate ke raaste Let's Encrypt wale hain, jo agle topic me.`},
  mistakes:[
    `**app.set('trust proxy') na lagana.** Node ko client ka asli IP aur https nahi dikhta; rate limit sab ko ek IP samajhta aur secure cookies atakte.`,
    `**nginx -t chalaye bina reload karna.** Galat config se nginx gir sakta; pehle nginx -t, phir reload.`],
  quiz:[
    {q:`Reverse proxy kya hota hai aur Node ke aage nginx kyun?`, a:`Client **nginx se baat** karta, nginx **peeche Node** se. **HTTPS, static files, rate limit, load balance** nginx sambhale aur Node internet par seedha khula nahi rehta.`},
    {q:`Nginx ke peeche Express me trust proxy kyun zaroori?`, a:`Warna Node ko **client ka asli IP aur https** nahi dikhta (sirf nginx ka). [[app.set('trust proxy', 1)]] se [[req.ip]] aur [[req.protocol]] sahi milte; rate limit aur secure cookies ke liye zaroori.`}],
  recap:`Nginx reverse proxy aur web server: proxy_pass se Node, static files seedha, SSL termination aur HTTP->HTTPS redirect, HSTS, limit_req se rate limit (429). Proxy headers (Host, X-Forwarded-*) aur Express me trust proxy zaroori. nginx -t phir reload. App band to 502, upload size aur timeouts ka dhyan.`,
  can:[`Nginx config likh sakte ho jo static, API proxy, HTTPS redirect aur rate limit sambhale.`, `Trust proxy aur proxy headers ka mahatva samjha sakte ho.`]},

{ i:8, slug:'ssl-tls-lets-encrypt-certbot-https-hsts', icon:'lock', title:"SSL/TLS — Let's Encrypt, Certbot, HTTPS redirect, HSTS",
  hook:`Chitthi **khuli postcard** ki tarah bhejo to **raste me kisi ko bhi padhne** ko mile. **HTTPS** me wahi chitthi **taale wale dibbe** me jaati: **sirf tumhare aur server ke paas chaabi.** **TLS** wo **taala-chaabi ka tareeka** hai, aur **certificate** wo **pehchaan-patra** ki ye server **asli hai.** **Let's Encrypt** ye pehchaan-patra **free** deta.`,
  points:[
    `**TLS/HTTPS kya hai:** **TLS** (purana naam SSL) connection ko **encrypt** karta. **HTTPS = HTTP + TLS.** **Teen kaam:** (1) **Encryption** (beech me koi padh na sake), (2) **Pehchaan** (certificate: tum **asli server** se baat kar rahe), (3) **Chhedchhaad na ho** (data badla nahi). **Aaj HTTPS zaroori**: browser **"Not secure"** dikhaata, login/cookies HTTP par **khatarnaak.**`,
    `**Certificate:** server ka **digital pehchaan-patra**, jise **bharosemand Certificate Authority (CA)** ne **domain par haq jaanch kar** diya. Browser **CA ki list par bharosa**; certificate **valid, domain se mel, expire nahi** to **tala hara.** **Self-signed** (khud ka) par browser **chetavni**, sirf **local/test.**`,
    `**Let's Encrypt:** **free, automatic CA.** **90 din** ka certificate (chhota isliye **auto-renew zaroori**). **Domain tumhara** saabit hota **challenge** se. Lagbhag **sab bade sites** me. **Paid certificate** (EV/OV) ki zaroorat **aksar nahi**; bade organisation me **kuch kaaran** se.`,
    `**Certbot:** Let's Encrypt ka **aam client.** [[sudo certbot --nginx -d example.com -d www.example.com]]: certificate **leta**, **nginx config khud badalta**, aur **auto-renew** lagata. Certificate [[/etc/letsencrypt/live/example.com/]] me ([[fullchain.pem]], [[privkey.pem]]). **Private key kisi ko mat do.** (Asli me chalaya nahi: domain/internet chahiye, **steps verify karo**.)`,
    `**Challenge kaise (HTTP-01):** Let's Encrypt **tumhare domain ke [[/.well-known/acme-challenge/]] par** ek file maangta. **Isliye:** (1) **domain ka DNS** tumhare server IP par, (2) **port 80 bahar se khula**, (3) nginx **us path ko roke nahi.** **Wildcard** ([[*.example.com]]) ke liye **DNS-01** (DNS me record daalo).`,
    `**Auto-renew:** certificate **90 din** me gayab. Certbot **systemd timer/cron** lagata. **Jaanch:** [[sudo certbot renew --dry-run]]. **Renew na hua** to **ek din site "expired" dikhegi** (ek aam outage!). **Expiry monitoring** (agle topics me uptime/alert) lagao.`,
    `**HTTPS redirect aur HSTS:** HTTP aaye to [[301]] se HTTPS par. **HSTS header** ([[Strict-Transport-Security: max-age=31536000; includeSubDomains]]) browser ko **yaad** karata ki **hamesha HTTPS.** **Dhyan:** HSTS **sakht** hai: HTTPS toota to **site khulegi hi nahi** (max-age tak). **Pehle chhota max-age** (jaise 5 min) se **jaanch**, phir badhao. **Preload list** bahut sochkar (waapsi mushkil).`,
    `**TLS ki settings:** [[TLSv1.2]] aur [[TLSv1.3]] hi (purane versions band). Asli test me **TLS 1.3, TLS_AES_256_GCM_SHA384** mila aur **TLS 1.1 par handshake fail.** **Mozilla SSL Config Generator** se **achhi settings** (**verify karo**), SSL Labs se jaanch. **Platform (Vercel/Railway)** par **ye sab khud.**`,
    `**Galtiyan:** (1) **Auto-renew nahi/jaanch nahi** (expire). (2) **Port 80 band** (challenge fail). (3) **HSTS bade max-age se pehle test nahi.** (4) **Private key leak/commit.** (5) **Self-signed production me.** (6) **Mixed content** (HTTPS page par HTTP script). (7) **Purane TLS versions chalu.** (8) **www aur bina-www** dono ka certificate bhoolna.`
  ],
  code:{demo:false, src:`# Let's Encrypt + Certbot (asli server par; yahan chalaya nahi, steps verify karo)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com     # certificate + nginx config + auto-renew
sudo certbot renew --dry-run                                # renew jaanch (zaroor chalao)

# Certificate kahan:
#   /etc/letsencrypt/live/example.com/fullchain.pem   (certificate chain)
#   /etc/letsencrypt/live/example.com/privkey.pem     (private key: kisi ko nahi)

# Local par TLS jaanch (self-signed certificate se, nginx ke saath asli me chalaya):
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=localhost" -keyout key.pem -out cert.pem
echo | openssl s_client -connect localhost:8443 -servername localhost 2>/dev/null | grep -E "Protocol|Cipher is"
# New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384
echo | openssl s_client -connect localhost:8443 -tls1_1
# error: no protocols available / handshake fail   (purana TLS band)
openssl x509 -in cert.pem -noout -subject -enddate          # kiska aur kab tak

# HSTS (pehle chhota max-age): Strict-Transport-Security: max-age=300`, note:`Self-signed certificate se local par TLS version aur cipher dekha. Let's Encrypt/Certbot ke steps asli domain maangte, isliye comment me. HSTS pehle chhote max-age se.`},
  mistakes:[
    `**Certificate auto-renew ki jaanch na karna.** 90 din baad site expired dikhti; certbot renew --dry-run chalao aur expiry monitoring lagao.`,
    `**HSTS bade max-age se seedha lagana.** HTTPS toota to site khulegi hi nahi; pehle chhota max-age se jaancho, phir badhao.`],
  quiz:[
    {q:`HTTPS ke teen kaam kya hain?`, a:`**Encryption** (beech me koi padh na sake), **pehchaan** (certificate se asli server saabit), aur **chhedchhaad rokna** (data badla nahi).`},
    {q:`Let's Encrypt certificate 90 din ka kyun aur kya karna padta?`, a:`Chhota certificate **surakshit** (leak ka nuksan kam) aur **automation** ko badhawa. Isliye **auto-renew** (certbot timer) zaroori; [[certbot renew --dry-run]] se jaanch aur expiry monitor.`}],
  recap:`TLS/HTTPS encryption, pehchaan aur chhedchhaad se bachaav deta. Certificate CA se; Let's Encrypt free, 90 din, auto-renew zaroori. Certbot --nginx certificate leta aur config karta; HTTP-01 ke liye domain DNS aur port 80 chahiye. HTTP se HTTPS 301, HSTS chhote max-age se shuru. Sirf TLS 1.2/1.3, private key surakshit.`,
  can:[`Let's Encrypt/Certbot ka flow aur auto-renew ka mahatva bata sakte ho.`, `HTTPS redirect aur HSTS ka surakshit tareeka samjha sakte ho.`]},
];
