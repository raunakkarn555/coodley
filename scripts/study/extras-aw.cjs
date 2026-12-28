// Extra depth for Stage 2.4 · CI/CD & Cloud Deployment · topics 7-12
module.exports = {
'nginx-reverse-proxy-static-ssl-rate-limit': {
  deep:[
    ['Load balancing', `[[upstream node_app { server 10.0.0.1:3000; server 10.0.0.2:3000; }]] se nginx **kai Node instances** me **requests baantta** (default **round-robin**). Ek **mar** gaya to use **chhod deta** (passive check). **Sticky session** ([[ip_hash]]) jab **session server-memory** me ho (par **behtar: session Redis me**).`],
    ['WebSocket aur lambe connections', `WebSocket ko **Upgrade headers** chahiye: [[proxy_http_version 1.1; proxy_set_header Upgrade $http_upgrade; proxy_set_header Connection "upgrade";]]. **[[proxy_read_timeout]]** badhao (**60 sec default**), warna **connection kat** jaata. Socket.io ke saath **sticky session** ka khayal.`]],
  compare:{title:'Nginx ke kaam', head:['Kaam','Directive','Kyun'], rows:[
    ['Proxy','proxy_pass, upstream','Node ko peeche'],
    ['Static','location + root, expires','Tez, Node ko aaram'],
    ['HTTPS','listen 443 ssl','Termination'],
    ['Rate limit','limit_req_zone','Sasti rok']]},
  before:[['rate-limiting-express-rate-limit','App-level rate limit.'],['cluster-module','Kai Node processes.']],
  after:[['ssl-tls-lets-encrypt-certbot-https-hsts','Certificate aur HTTPS.'],['pm2-process-management-cluster-restart-logs','Nginx ke peeche PM2.']] },

'ssl-tls-lets-encrypt-certbot-https-hsts': {
  deep:[
    ['Certificate chain', `Browser **tumhara certificate** dekhta; use **intermediate CA** ne sign kiya, use **root CA** ne. Browser ke paas **root ki list.** Server ko **poori chain (fullchain.pem)** bhejni; sirf apna certificate bheja to **kuch clients me "unable to verify".** Isliye [[fullchain.pem]].`],
    ['mTLS ki jhalak', `Normal TLS me **sirf server** saabit karta. **mTLS (mutual)** me **client bhi certificate** dikhata. **Microservices** ke beech (**tum kaun, main kaun**) aur **bade partner APIs** me. (gRPC me pehle **TLS/mTLS** ka zikr aaya.)`]],
  compare:{title:'Certificate ke prakaar', head:['Prakaar','Kaun deta','Kab'], rows:[
    ['Let\'s Encrypt','Free CA','Aam sites'],
    ['Paid (OV/EV)','Company CA','Organisation ki zaroorat'],
    ['Self-signed','Khud','Sirf local/test'],
    ['Platform-managed','Vercel/Cloudflare/ALB','Zero setup']]},
  before:[['nginx-reverse-proxy-static-ssl-rate-limit','Nginx jahan SSL lagta.'],['helmet-security-headers','HSTS aur suraksha headers.']],
  after:[['pm2-process-management-cluster-restart-logs','App ko chalu rakhna.'],['monitoring-sentry-datadog-uptime','Certificate expiry par alert.']] },

'pm2-process-management-cluster-restart-logs': {
  deep:[
    ['Cluster module aur PM2', `PM2 ka cluster mode **Node ke [[cluster]] module** par bana: **master process** workers banata jo **port saajha** karte. **Pehle dekha** [[cluster-module]] ka kaam PM2 **aasaan** bana deta (restart, logs, config). **Dhyan:** **workers me memory alag**, **in-memory state saajha nahi** (session Redis me).`],
    ['Container me PM2', `Docker me **ek container, ek process** pasand; **restart** container runtime/orchestrator karta. PM2 **andar chalane** se **layers aur jatilta**; par **ek container me kai core** use karna ho to **[[pm2-runtime]]** (Docker ke liye) use hota. **Aam salaah: kai container replicas.**`]],
  compare:{title:'Process manager vikalp', head:['Tool','Kab','Dhyan'], rows:[
    ['PM2','Apna VPS, bina Docker','Cluster, logs, startup'],
    ['systemd','Linux service','Seedha, kam features'],
    ['Docker restart policy','Container me','Ek container ek process'],
    ['Platform/K8s','Managed','Khud restart']]},
  before:[['cluster-module','Node ka cluster.'],['nginx-reverse-proxy-static-ssl-rate-limit','PM2 ke aage nginx.']],
  after:[['logging-structured-json-levels-centralized','Logs ki gunvatta.'],['monitoring-sentry-datadog-uptime','Gira to khabar.']] },

'logging-structured-json-levels-centralized': {
  deep:[
    ['Log, metric aur trace', `**Logs:** **kya hua** (ghatna ka vivaran). **Metrics:** **kitna** (sankhya: request/sec, error %). **Traces:** **ek request ka safar** (kis kadam me kitna). **Teeno milkar observability**; **alag sawal ke jawab.** Logs me **sab kuch** daalne ki jagah **metrics** bhi use karo.`],
    ['12-factor aur stdout', `App ko **log file ka intezaam khud nahi** karna: **stdout par** likho (**JSON**), **platform/agent** utha kar bhejta (**Docker logs**, **CloudWatch**, **Loki**). **Rotation, bhejna** platform ka kaam. **Seedhi file** container me **hataane par gayab.**`]],
  compare:{title:'Log level', head:['Level','Kab','Production me'], rows:[
    ['debug','Vistaar','Band'],
    ['info','Aam ghatna','Chalu'],
    ['warn','Ajeeb par chal raha','Chalu'],
    ['error','Kaam fail','Chalu + alert'],
    ['fatal','App girne wali','Chalu + page']]},
  before:[['pm2-process-management-cluster-restart-logs','Logs ke jama hone ki jagah.'],['custom-error-classes','Errors jo log honge.']],
  after:[['environment-variables-env-secrets-never-hardcode','Log level env se.'],['monitoring-sentry-datadog-uptime','Logs se aage: alerts.']] },

'environment-variables-env-secrets-never-hardcode': {
  deep:[
    ['dotenv vs --env-file', `Node 20+/22 me **[[--env-file]]** built-in, **alag package nahi.** **dotenv** ab bhi **purane Node ya zyada control** (override, multiple files) ke liye. **Dono** wahi kaam: file se **process.env** bharna. **Production me dono nahi**, platform khud variables deta.`],
    ['Secret scanning', `**GitHub push protection** aur **gitleaks/trufflehog** **commit/push me secrets** pakadte (pattern se). **Pehle se** history scan bhi. Lekin **tool bhi chook** sakta; **asli ilaaj** secret **kabhi code me hi nahi.** Leak par **rotate** pehle, **tool baad me.**`]],
  compare:{title:'Secrets kahan', head:['Jagah','Kab','Dhyan'], rows:[
    ['.env (local)','Apna laptop','.gitignore'],
    ['Platform secrets','Railway/Render/Vercel/GitHub','Chhote-bade app'],
    ['Secret manager','AWS/GCP/Vault','Rotation, audit'],
    ['Code/image','Kabhi nahi','Leak']]},
  before:[['dotenv-env-files','dotenv ka tareeka.'],['environment-management-dev-staging-production-secrets','Environments aur secrets.']],
  after:[['logging-structured-json-levels-centralized','Secrets log me na jaayein.'],['~Stage 2.5 — Production Backend Engineering','Production me config ka poora jod.']] },

'monitoring-sentry-datadog-uptime': {
  deep:[
    ['SLO aur error budget', `**SLO** (Service Level Objective): **"99.9% requests 500ms se kam"**, **"99.9% uptime".** **Error budget** = **kitni gadbad ki chhoot** (99.9% => mahine me ~43 minute). Budget **bacha** to **naye feature**, **khatam** to **bharosa pehle.** **Bade teams ka tareeka**; chhote me bhi **ek-do SLO** tay karna **achha.**`],
    ['Synthetic monitoring', `Uptime se aage: **bahar ka bot poora user flow** ( **login -> order** ) **har kuch minute** chalata (Checkly, Playwright). **/health** 200 de par **login toota** ho sakta. **Mukhya flow ko synthetic** se jaancho. Pichhle chapter ka **Playwright** yahin kaam aaya.`]],
  compare:{title:'Teen sawal, teen aujaar', head:['Sawal','Aujaar','Eg'], rows:[
    ['Chal rahi hai?','Uptime monitor','UptimeRobot, Better Stack'],
    ['Theek chal rahi?','Error tracking','Sentry'],
    ['Kitni tez?','APM/metrics','Datadog, New Relic, OpenTelemetry']]},
  before:[['logging-structured-json-levels-centralized','Logs se shuruaat.'],['playwright-cypress-e2e-page-object-model','Synthetic checks.']],
  after:[['~Stage 2.5 — Production Backend Engineering','Reliability ka poora vichaar.'],['pm2-process-management-cluster-restart-logs','Girne par uthna.']] },
};
