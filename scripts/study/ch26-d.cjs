// Stage 2.1 · Chapter c2-1-1 (Node.js Core) · topics 12-15
module.exports = [
{ i:12, slug:'worker-threads', icon:'cpu', title:'Worker threads — CPU-intensive work without blocking event loop',
  hook:`Kirana dukaan par **ek hi dukaandaar** hai. Customer aaya, usne **hisaab ka bahut lamba sawal** diya, aur dukaandaar **kaagaz le kar baith gaya**. Baaki customers **line me khade ruk gaye**, chahe unhe sirf ek biscuit chahiye tha. Node me yahi hota hai jab **bhari calculation** main thread par chalti hai. **Worker thread** ek **dusra helper** hai jo **peeche baith kar hisaab karta**, aur dukaandaar **grahak sambhalta rehta**.`,
  points:[
    `**Problem kya hai:** Node ka JavaScript code **ek hi main thread** par chalta. Agar koi function **lamba CPU kaam** kare (bada loop, image resize, bada JSON parse, password hash), to **event loop ruk jata** aur **saari requests atak** jaati. Server "zinda" dikhta par **jawab nahi deta.**`,
    `**Worker thread kya hai:** [[worker_threads]] module se tum **ek naya thread** chalate ho jisme **apna alag JS code** chalta. Us thread ki **apni event loop aur apna V8 instance** hota. Main thread **free** rehta aur **dusre kaam** karta.`,
    `**Worker banana:** [[const { Worker } = require('node:worker_threads')]]. [[new Worker('./job.js', { workerData: { n: 40 } })]] se file chalti aur [[workerData]] me **shuruaati input** milta. Worker ke andar [[parentPort.postMessage(result)]] se **jawab wapas** bhejte.`,
    `**Message se baat-cheet:** worker aur main thread **memory share nahi** karte (default me). Wo **messages** bhejte: [[worker.postMessage(x)]] aur [[worker.on('message', fn)]]. Data **copy** hota hai (**structured clone**), isliye **bahut bada data baar-baar** bhejna mehnga.`,
    `**Ek hi file me dono (isMainThread):** [[isMainThread]] batata ki code **main** me chal raha ya **worker** me. Isse **ek hi file** me dono hisse likh sakte ho: [[if (isMainThread) { ...worker banao... } else { ...kaam karo... }]].`,
    `**SharedArrayBuffer aur Atomics (halka sa):** agar **sach me memory share** karni ho to [[SharedArrayBuffer]] hota hai, aur [[Atomics]] se **safe tarike se** padhte-likhte. Ye **gehra** topic hai; shuru me **messages** kaafi hain.`,
    `**Worker pool:** har request par **naya worker mat banao.** Worker **start hone me time aur memory** leta hai. Pehle se **kuch workers** banake rakho aur kaam **bari-bari** do. Production me aksar [[piscina]] jaisi library use hoti (**verify karo** aaj ki sthiti).`,
    `**Kab nahi:** **I/O kaam** (database, file, network) ke liye worker **nahi chahiye**, wo pehle se non-blocking hai. Worker sirf **CPU-bound** kaam ke liye. Aur **bahut chhote kaam** ke liye worker ka start cost **faayda khatam** kar deta.`,
    `**Galtiyan:** (1) **I/O ke liye worker** banana. (2) **Har request par naya worker.** (3) Worker ke **error ko sunna bhoolna** ([[worker.on('error')]]). (4) **Bada data** baar-baar message se bhejna.`
  ],
  code:{demo:false, src:`// job.js — ek hi file me main aur worker, dono
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

function slowSum(n) {            // bhari CPU kaam
  let total = 0;
  for (let i = 0; i < n; i++) total += i;
  return total;
}

if (isMainThread) {
  const worker = new Worker(__filename, { workerData: 100000000 });
  worker.on('message', (sum) => console.log('Worker ka jawab:', sum));
  worker.on('error', (err) => console.error('Worker fail:', err.message));
  console.log('Main thread free hai, dusre kaam kar sakta');   // pehle yahi chhapega
} else {
  parentPort.postMessage(slowSum(workerData));
}
// Output: pehle "Main thread free hai...", kuch der baad "Worker ka jawab: 4999999950000000"`, note:`Main thread ne worker shuru karke turant aage ka kaam kiya. Bhari sum worker me hua. Sahi sankhya chhapne ka samay machine par nirbhar hai.`},
  mistakes:[
    `**I/O kaam ke liye worker** banana. Database/file/network pehle se non-blocking hain; worker sirf CPU-bound kaam ke liye.`,
    `**Har request par naya worker** shuru karna. Start ka kharcha bahut; pool banake kaam baanto.`],
  quiz:[
    {q:`Worker thread ki zaroorat kab padti hai?`, a:`Jab **CPU-bound** kaam (bhari calculation, image processing, bada parse) main thread ko **rok** raha ho. I/O kaam ke liye nahi, wo pehle se non-blocking hai.`},
    {q:`Worker aur main thread data kaise bhejte hain?`, a:`**Messages** se: [[postMessage]] aur [[on('message')]]. Data **copy (structured clone)** hota hai. Sach me share karna ho to [[SharedArrayBuffer]] aur [[Atomics]].`}],
  recap:`Worker threads CPU-bound kaam ko alag thread me chalate hain taaki event loop na ruke. workerData se input, postMessage se jawab. Memory default me share nahi hoti. Har request par naya worker nahi, pool banao. I/O kaam ke liye worker nahi chahiye.`,
  can:[`Pehchan sakte ho ki kaun sa kaam worker thread me jana chahiye.`, `Ek simple worker likh kar message se jawab le sakte ho.`]},

{ i:13, slug:'cluster-module', icon:'layers', title:'Cluster module — multiple Node processes on multi-core CPU',
  hook:`Ek **bade restaurant** me **sirf ek counter** khula hai aur **chaar khaali counter** band hain. Line lambi, par **chaar mehnat karne wale staff** baithe hain. Cluster wahi **baaki counters khol deta** hai. Tumhara computer ke **kai CPU cores** hote, par Node ek process **ek hi core** use karta. **Cluster har core par ek process** chalata, aur **sab ek hi darwaze (port)** se grahak lete.`,
  points:[
    `**Problem kya hai:** ek Node process me tumhara JavaScript **ek hi core** par chalta. Machine me **8 cores** hon to **7 khaali** pade. Agar traffic zyada ho, to **ek process hi bottleneck** ban jata.`,
    `**Cluster kya karta hai:** [[cluster]] module **ek primary process** banata jo **kai worker processes** shuru karta. Har worker **tumhara hi server code** chalata. **Sab ek hi port** par sunte, aur **Node ya OS aane wali connections baant deta.**`,
    `**Primary aur worker:** [[cluster.isPrimary]] **true** ho to ye **primary** hai (purane Node me [[isMaster]] tha, ab **deprecated**; **verify karo** apna version). Primary [[cluster.fork()]] se workers banata; worker wahi file dobara chalate par [[isPrimary]] false ke saath.`,
    `**Kitne workers:** aam taur par **CPU cores ke barabar.** [[os.availableParallelism()]] (naye Node me) ya [[os.cpus().length]] se pata karo (**verify karo** version). Cores se **bahut zyada** workers banane se **faayda nahi**, bas memory jaati.`,
    `**Connections kaise baante:** **Linux/macOS par** default **round-robin** hota (primary connections ek-ek karke workers ko deta). **Windows par** alag tareeka (**verify karo**). Tumhe iska **code nahi likhna** padta.`,
    `**Sabse badi baat: memory share nahi hoti.** Har worker **alag process** hai, uski **apni memory**. Agar tumne **login session ya cache variable me** rakha, to ek worker ko pata hoga dusre ko nahi. Isliye shared cheezein **Redis ya database** me rakhte.`,
    `**Worker mar jaye to:** primary [[cluster.on('exit')]] sunke **naya worker** bana sakta. Isse ek crash **poori service nahi girata.** Par **crash ka karan** bhi dhoondo, sirf restart se kaam mat chalao.`,
    `**Aaj ke zamane me:** zyadatar teams **cluster haath se nahi likhte.** **PM2** ka cluster mode, ya **Docker/Kubernetes me kai replicas** (ek container ek process) wahi kaam karte (**verify karo** apni team ka tareeka). Cluster samajhna isliye zaroori ki **ye sab isi par bane** hain.`,
    `**Worker threads se fark:** cluster = **kai process** (HTTP traffic baantna). Worker threads = **ek process me kai thread** (CPU kaam baantna). Dono alag samasya ke hal hain.`,
    `**Galtiyan:** (1) **Memory me session/cache** rakhna aur sab workers me sync samajhna. (2) **Cores se zyada workers.** (3) **Worker restart ka loop** bina limit ke. (4) **Cluster ko CPU-bound ka ilaaj** maanna (wo throughput badhata, ek kaam tez nahi).`
  ],
  code:{demo:false, src:`// server.js
const cluster = require('node:cluster');
const http = require('node:http');
const os = require('node:os');

if (cluster.isPrimary) {
  const n = os.availableParallelism();                 // cores ki ginti
  for (let i = 0; i < n; i++) cluster.fork();          // har core ke liye ek worker
  cluster.on('exit', (worker) => {
    console.log('Worker ' + worker.process.pid + ' gaya, naya bana raha');
    cluster.fork();                                    // mar gaya to dobara
  });
} else {
  http.createServer((req, res) => {
    res.end('Jawab pid ' + process.pid + ' se\\n');     // har baar alag pid dikh sakta
  }).listen(3000);
}
// Chalao: node server.js, phir browser/curl se baar-baar localhost:3000 kholo`, note:`Primary sirf workers sambhalta. Asli server har worker me chalta. Alag-alag requests alag pid se aa sakti hain. Memory share nahi hoti.`},
  mistakes:[
    `**Session ya cache ko variable me** rakhna aur sab workers me wahi dikhne ki ummeed. Har worker alag process hai; shared data Redis/database me rakho.`,
    `**Cluster se ek kaam tez** hone ki ummeed. Cluster **zyada requests** sambhalta hai; ek bhari CPU kaam tez karne ke liye worker threads chahiye.`],
  quiz:[
    {q:`Cluster module kyun use karte hain?`, a:`Node process **ek core** use karta. Cluster **har core par ek process** chalata aur sab **ek hi port** par sunte, isse **zyada requests** sambhalte hain.`},
    {q:`Cluster me memory share kyun nahi hoti, aur iska kya asar hai?`, a:`Har worker **alag process** hai. Isliye variable me rakha session ya cache sirf usi worker ko dikhta. Shared state **Redis ya database** me rakho.`}],
  recap:`Cluster primary process se kai worker processes banata hai, har ek apne core par aur sab ek hi port par. Isse multi-core machine ka poora faayda milta. Memory share nahi hoti, to shared data Redis ya database me. Aaj kal PM2 ya container replicas yahi kaam karte hain.`,
  can:[`Samjha sakte ho ki Node ek core hi kyun use karta aur cluster iska hal kaise hai.`, `Cluster ka basic server likh kar workers ka restart handle kar sakte ho.`]},

{ i:14, slug:'dotenv-env-files', icon:'lock', title:'dotenv — loading .env files, never commit .env to git',
  hook:`Tum **ghar ki chaabi** ko **darwaze par latka kar** nahi jaate, na **dost ko photo** bhejte ho. Ye **tumhare paas, tumhari jeb me** rehti. App ke **secrets** (database password, API key) bhi aise hi hain. Wo **code me likhe** aur **GitHub par chale gaye** to **sab ko chaabi mil gayi.** **.env file** wo **jeb** hai: secrets **code se alag**, aur **git se bahar.**`,
  points:[
    `**Problem kya hai:** app ko **settings** chahiye: database ka address, secret key, port. Agar tum inhe **code me hi likh do**, to (1) **GitHub par leak** ho jaayenge, aur (2) **dev, staging, production** ke liye **alag code** banana padega. Isliye **settings code se bahar** rakhte.`,
    `**.env file kya hai:** ek **saada text file** jisme [[KEY=value]] ki line hoti. Jaise [[PORT=3000]] aur [[DATABASE_URL=...]]. **Spaces aur quotes** ke chhote niyam hain, aur [[#]] se **comment**.`,
    `**dotenv package:** [[npm install dotenv]]. File ke **sabse upar** [[require('dotenv').config()]] (CommonJS) ya [[import 'dotenv/config']] (ESM) likho. Ye .env padh kar sab values [[process.env]] me **daal deta**. Ye line **baaki imports se pehle** aani chahiye, warna config tak values nahi pahunchti.`,
    `**Node ka apna tareeka:** naye Node me [[node --env-file=.env app.js]] se **bina package** ke .env load hoti (**verify karo** Node 20.6+). Ye choti apps ke liye achha. Package use karna ho to **dono** chalte.`,
    `**process.env me sab string hai:** [[PORT=3000]] ka value **string [[3000]]** hai, number nahi. Aur [[DEBUG=false]] ka value **string [['false']]** hai jo **truthy** hai! Isliye [[Number(process.env.PORT)]] aur [[=== 'true']] jaise **convert** karo.`,
    `**.env ko git me kabhi nahi:** [[.gitignore]] me [[.env]] likho. Uski jagah **.env.example** commit karo jisme **sirf naam**, asli values nahi (jaise [[DATABASE_URL=]]). Naya developer example copy karke apni values bharta.`,
    `**Galti se commit ho gaya to:** file **delete** karna **kaafi nahi**, git ki **history me wo rehti.** **Pehle chaabi badlo (rotate)**, phir history saaf karne ka sochna. Chaabi **badalna hi asli ilaaj** hai.`,
    `**Start par jaanch (fail fast):** app **shuru hote hi** check kare ki **zaroori variables** maujood hain. Nahi hain to **saaf error aur band.** Isse **aadhe raste crash** nahi hota. Ye jaanch **zod** jaise library se bhi hoti (aage ke topics).`,
    `**Frontend ka dhyan:** [[VITE_]] ya [[NEXT_PUBLIC_]] se shuru hone wale variables **browser me chale jaate** hain, yaani **public** hain. **Secret unme kabhi nahi.** Production me **secret manager** (cloud platform ka) bhi use hota (**verify karo** apna platform).`,
    `**Galtiyan:** (1) **.env ko git me** daalna. (2) **Value ko number/boolean** samajhna. (3) **dotenv ko late load** karna. (4) **Secret ko VITE_/NEXT_PUBLIC_** naam dena.`
  ],
  code:{demo:false, src:`// .env  (git me NAHI jaayegi)
// PORT=3000
// DATABASE_URL=postgres://user:pass@localhost:5432/mydb
// DEBUG=false

// config.js
require('dotenv').config();                 // sabse upar, baaki cheezon se pehle

const required = ['DATABASE_URL'];
for (const key of required) {
  if (!process.env[key]) {                  // fail fast
    console.error('Zaroori variable missing: ' + key);
    process.exit(1);
  }
}

module.exports = {
  port: Number(process.env.PORT) || 3000,   // string se number
  debug: process.env.DEBUG === 'true',      // 'false' string truthy hota, isliye compare
  dbUrl: process.env.DATABASE_URL,
};
// .gitignore me .env likho, aur .env.example commit karo (sirf naam, values nahi)`, note:`Settings code se bahar. Zaroori variable na ho to app turant saaf message ke saath band. Sab values string aati hain, isliye convert kiya.`},
  mistakes:[
    `**.env ko git me commit** karna. Secret leak ho jata; .gitignore me daalo aur .env.example commit karo.`,
    `**Env value ko number ya boolean** maanna. Sab string hai; [['false']] truthy hota. Convert karke use karo.`],
  quiz:[
    {q:`.env file git me kyun nahi jaani chahiye?`, a:`Usme **secrets** (password, API key) hote hain. Git me gayi to **history me rehti**, aur repo public ya leak hua to sab ko chaabi mil jaati. Iski jagah **.env.example** (sirf naam) commit karo.`},
    {q:`Galti se .env commit ho gayi. Pehla kadam kya?`, a:`**Chaabi badlo (rotate).** File delete karna kaafi nahi kyunki git history me wo rehti. Phir history saaf karne ka sochna.`}],
  recap:`.env file me settings aur secrets code se alag rakhte hain. dotenv ya node --env-file se values process.env me aati hain, sab string. .env ko git me nahi daalte, .env.example commit karte hain. Galti se leak ho to chaabi badlo. Start par zaroori variables jaanch lo.`,
  can:[`.env file banake dotenv se values load kar sakte ho.`, `Env values ko sahi type me badal kar missing variable par app rok sakte ho.`]},

{ i:15, slug:'npm-workspaces-publish-audit', icon:'package', title:'npm — workspaces, publish, audit, outdated, scripts, npx',
  hook:`Tumhare **mohalle ki kirana dukaan** me **ek hi register** hai jisme **sab saaman ka hisaab** hai, kya aaya, kya gaya, kaun si cheez purani. npm wahi register hai tumhare project ke packages ka. Aur ek **bade bazaar** me kai dukaane hon, to **ek hi union** sab ka kaam sambhale. **Workspaces** wahi union hai: **kai chhote projects, ek jagah.**`,
  points:[
    `**npm kya hai:** Node ka **package manager**. Dusron ke likhe packages **install** karta, tumhare khud ke **publish** karne deta, aur [[package.json]] aur **lockfile** se **versions yaad** rakhta. Pehle package.json aur versioning wale topics dekh chuke ho; yahan **aage ke kaam** hain.`,
    `**scripts:** [[package.json]] ke [["scripts"]] me **chhote commands ke naam** rakhte: [["start": "node app.js"]]. [[npm run build]] se chalate. [[start]] aur [[test]] ke liye [[npm start]] / [[npm test]] bhi chalta. [[pre]] aur [[post]] lagao to **pehle/baad me** apne aap chalta (jaise [[prebuild]]). Extra arguments ke liye [[npm run dev -- --port 4000]].`,
    `**npx:** package ko **install kiye bina ek baar chalana**, jaise [[npx create-vite@latest]]. Ye pehle **download** karta, chalata. **Naye project banane** ya **ek-baar ke tools** ke liye achha. Kisi package ko **bharosa** ho tabhi chalao, kyunki wo **tumhare computer par code chalata** hai.`,
    `**workspaces:** ek **root [[package.json]]** me [["workspaces": ["packages/*"]]] likho, to **kai packages ek repo** me rehte. [[npm install]] sabko **link** kar deta (**dubara install nahi**). Ek workspace par command ke liye [[npm run test -w pkg-name]] ya [[npm install lodash -w pkg-name]]. **Monorepo** ka asan tareeka.`,
    `**npm outdated:** batata kaun se packages ke **naye version** aa gaye, tumhara **current**, **wanted** (range ke andar) aur **latest**. Isse **dhyan se update** karte, ek-ek karke aur **test chalakar**. **Sab ek saath major** update mat karo.`,
    `**npm audit:** tumhare packages me **jaane-pahchane security issues** ki list deta. [[npm audit fix]] **surakshit** update karta. [[--force]] **major version** badal sakta jo **kuch tod sakta**, isliye **sochke**. Har warning **asli khatra nahi**, dekho ki wo hisse tum use karte ho ya nahi.`,
    `**npm ci vs npm install:** [[npm ci]] **lockfile se bilkul wahi versions** install karta, saaf se. **CI/production build** me ye use karo. [[npm install]] lockfile **badal bhi** sakta. **Lockfile (package-lock.json) hamesha commit** karo.`,
    `**npm publish:** pehle **account aur 2FA** (do-step login). [[npm version patch]] se version badhao, [[npm pack --dry-run]] se dekho **kaun se files** jaayengi, phir [[npm publish]]. **Scoped package** (@naam/pkg) **free me public** karne ke liye [[--access public]]. [[files]] ya [[.npmignore]] se **kya na jaaye** tay karo. **Secrets aur .env kabhi mat bhejo.** Provenance jaisi nayi suvidhayein bhi hain (**verify karo**).`,
    `**Galtiyan:** (1) **Lockfile commit na karna.** (2) **[[npm audit fix --force]] andhadhund.** (3) **Publish me .env ya extra files** chale jaana. (4) **Anjaan package ko npx se** chalana.`
  ],
  code:{demo:false, src:`// package.json (root) — monorepo
{
  "name": "my-monorepo",
  "private": true,
  "workspaces": ["packages/*"],
  "scripts": {
    "build": "npm run build --workspaces --if-present",
    "test": "npm test -w api"
  }
}

// Roz ke commands
// npm install                  -> sab workspaces link
// npm install zod -w api       -> sirf api me zod
// npm outdated                 -> kaun se packages purane
// npm audit                    -> security issues ki list
// npm ci                       -> CI me lockfile se saaf install
// npx create-vite@latest app   -> bina install ke ek baar chalao

// Publish se pehle
// npm version patch
// npm pack --dry-run           -> dekho kaun si files jaayengi
// npm publish --access public  -> scoped package public karne ke liye`, note:`Ek root package.json se kai packages sambhalte hain. Publish se pehle pack --dry-run se dekh lo ki secrets ya extra files to nahi ja rahi.`},
  mistakes:[
    `**Lockfile commit na karna.** Tab alag machines par alag versions install hote aur "mere pe chalta hai" wali dikkat aati hai.`,
    `**npm audit fix --force** bina soche chalana. Ye major version badal sakta aur app tod sakta; pehle dekho aur test chalao.`],
  quiz:[
    {q:`npm ci aur npm install me kya fark hai?`, a:`[[npm ci]] **lockfile se bilkul wahi versions** saaf install karta (CI/production ke liye). [[npm install]] lockfile **badal** bhi sakta. Isliye build me [[npm ci]].`},
    {q:`Workspaces se kya faayda hai?`, a:`**Kai packages ek repo** me, ek hi [[npm install]] sabko link karta. Shared code aasaan, aur ek workspace par [[-w]] se command chalti.`}],
  recap:`npm scripts se commands ke naam, npx se ek-baar tools, workspaces se ek repo me kai packages. npm outdated aur audit se purane aur khatre wale packages dikhte. CI me npm ci, lockfile commit. Publish se pehle pack --dry-run, secrets kabhi nahi.`,
  can:[`Ek monorepo workspace set karke ek package me dependency jod sakte ho.`, `Publish se pehle dry-run karke aur audit dekh kar surakshit tareeke se package bhej sakte ho.`]},
];
