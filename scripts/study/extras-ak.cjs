// Extra depth for Stage 2.1 · Chapter 1 (Node.js Core) · topics 12-15 (keyed by slug)
module.exports = {
'worker-threads': {
  deep:[
    ['Thread kya alag hai process se', `**Process** ek poora alag ghar hai (apni memory). **Thread** ek ghar ke andar **kai log** hain jo **kuch cheezein share** kar sakte. Node ke worker thread ko **apna V8 aur event loop** milta, par default me **memory share nahi.** Isliye wo **process se halka** par **seedhe share karne se surakshit.**`],
    ['Blocking ko pakadne ka tareeka', `Agar tumhara server **kabhi kabhi atak jata** hai, to dekho ki koi **bhari sync code** to nahi. Ek simple jaanch: ek timer chalao aur dekho wo **der se** to nahi aa raha. Der se aa raha ho to event loop **ruk raha** hai, aur wo kaam **worker me** bhejne laayak ho sakta.`]],
  compare:{title:'worker_threads vs child_process vs cluster', head:['Pehlu','worker_threads','child_process','cluster'], rows:[
    ['Ikai','Thread','Process','Process'],
    ['Memory','Alag (messages)','Bilkul alag','Bilkul alag'],
    ['Kaam','CPU-bound kaam baantna','Dusra program / script chalana','HTTP traffic baantna'],
    ['Kharcha (start)','Kam','Zyada','Zyada']]},
  before:[['node-event-loop-phases','Event loop kyun ruk jata, wo samjho.'],['web-workers','Browser me web workers ka wahi vichaar.']],
  after:[['cluster-module','Kai process se traffic baantna.'],['~Stage 2.5 — Production Backend Engineering','Bhari kaam ko queue aur workers me daalna.']] },

'cluster-module': {
  deep:[
    ['Scaling ke do raaste', `**Vertical:** ek machine ko **bada** karo (zyada CPU). **Horizontal:** **zyada machines ya processes** chalao. Cluster **ek machine ke andar** horizontal scaling hai. Baad me **kai machines** par load balancer ke peeche bhi yahi soch lagti hai.`],
    ['Stateless server banane ka paath', `Cluster ya replicas me **request kisi bhi worker** ko ja sakti. Isliye server ko **stateless** rakho: session, cache, upload sab **bahar** (Redis/database/storage) rakho. Aisa server **kitne bhi copies** me chal sakta, aur ek girne se **farak nahi** padta.`]],
  compare:{title:'Cluster vs PM2 vs container replicas', head:['Pehlu','cluster module','PM2 cluster mode','Container replicas'], rows:[
    ['Kaun sambhalta','Tumhara code','PM2 tool','Docker/Kubernetes'],
    ['Restart','Haath se likho','Khud','Khud'],
    ['Alag machines','Nahi','Nahi','Haan'],
    ['Kab','Seekhne ke liye, chhota setup','Ek VM par','Aaj ka aam production']]},
  before:[['process-object','Har worker ek alag process, apna pid.'],['worker-threads','CPU kaam ke liye thread ka vikalp.']],
  after:[['pm2-process-management-cluster-restart-logs','Docker aur replicas me wahi soch.'],['~Stage 2.5 — Production Backend Engineering','Stateless design aur load balancing.']] },

'dotenv-env-files': {
  deep:[
    ['Config ko code se alag rakhne ka niyam', `Ek achha niyam: **code wahi, settings alag.** Wahi code **dev me**, **staging me**, aur **production me** chale, bas **env variables badle.** Isse "mere laptop par chalta hai" wali dikkatein kam hoti, aur **secret code me** nahi aate.`],
    ['Secret leak hone par kya hota hai', `Bots **GitHub par naye commits ko lagataar scan** karte, aur kuch hi der me **leak hui API key** ka galat use shuru ho sakta. Isliye **turant chaabi rotate** karna, sirf **commit hatana** nahi. Aur **kaam ki har chaabi** ke liye jitna kam adhikaar ho utna behtar.`]],
  compare:{title:'Secrets rakhne ke tareeke', head:['Pehlu','Code me likhna','.env file','Secret manager'], rows:[
    ['Git me jaata?','Haan (galat)','Nahi (gitignore)','Nahi'],
    ['Kab theek','Kabhi nahi','Local development','Production'],
    ['Rotate karna','Mushkil','Haath se','Aasaan, audit ke saath'],
    ['Team me baantna','Git se (galat)','Surakshit tareeke se','Access control se']]},
  before:[['process-object','process.env ka pura vichaar.'],['npm-package-json','dotenv ek package hai, package.json me.']],
  after:[['crypto-module','Chaabi kaise banti aur rakhi jaati.'],['environment-variables-env-secrets-never-hardcode','Production me env aur secrets.']] },

'npm-workspaces-publish-audit': {
  deep:[
    ['Dependency ek bharosa hai', `Har package jo tum jodte ho, uska **aur uske andar ke packages ka code** tumhare app me chalta. Isliye **kam, bharosemand** packages lo, **lockfile commit** karo, aur **audit** karte raho. Ye **supply chain** ki suraksha ka seedha tareeka hai.`],
    ['Monorepo kab, kab nahi', `**Monorepo** tab achha jab **kai packages saath badalte** (jaise api aur shared types). **Alag team aur alag release cycle** ho to **alag repos** aasaan reh sakte. Workspaces ek **seedha, bina bhari tool** ke shuru karne ka tareeka hai, **bade monorepo** me aur tools (verify karo) bhi aate.`]],
  compare:{title:'npm install vs npm ci vs npx', head:['Pehlu','npm install','npm ci','npx'], rows:[
    ['Kaam','Packages install','Lockfile se saaf install','Package chalana'],
    ['Lockfile badalta?','Haan sakta hai','Nahi','Nahi'],
    ['Kab','Naya package jodte waqt','CI/production build','Ek-baar tool ya generator'],
    ['Speed','Theek','Aksar tez','Download par nirbhar']]},
  before:[['npm-package-json','package.json aur scripts ki neev.'],['semantic-versioning','Versions aur ranges ka matlab.']],
  after:[['express-app-setup-listen-port','Pehla asli Node server, npm packages ke saath.'],['ci-pipeline-lint-test-build-image','CI me npm ci aur audit.']] },
};
