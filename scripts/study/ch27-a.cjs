// Stage 2.2 · Chapter c2-2-1 (Express.js Fundamentals) · topics 0-3
module.exports = [
{ i:0, slug:'express-app-setup-listen-port', icon:'zap', title:'Express app setup — express(), app.listen(), environment-based PORT',
  hook:`Socho ek **naya dhaba** khola. Pehle **dukaan ka dhaancha** chahiye (counter, chulha), phir **darwaza khol kar** bolna padta: "hum khule hain, is gali ke is number par". Express me wahi hota hai. [[express()]] se **dukaan ka dhaancha** banta hai, aur [[app.listen(port)]] se **darwaza khulta** hai taaki log (browser, mobile app) aa sakein. Gali ka number hi **port** hai.`,
  points:[
    `**Express kya hai:** Node ke upar bana ek **chhota, mashhoor web framework**. Node ka [[http]] module bhi server bana deta hai, par usme **routing, body padhna, error handling** sab haath se likhna padta. Express ye sab **aasaan aur saaf** kar deta hai. Isliye Node backend me sabse pehle yahi seekhte.`,
    `**Install:** naya folder me [[npm init -y]], phir [[npm install express]]. Express **5.x** ab npm par default version hai (**verify karo** aaj ka version). Is page ke samples Express 5 ke hisaab se hain; jahan 4 se farak hai wahan bataya hai.`,
    `**App banana:** [[const express = require('express')]] (ESM me [[import express from 'express']]). Phir [[const app = express()]]. Ye [[app]] ek **object** hai jisme **sab kuch** jodte hain: routes, middleware, settings.`,
    `**Pehla route:** [[app.get('/', (req, res) => { res.send('Namaste') })]]. Matlab: **koi GET maange "/" ko** to ye function chalao aur **jawab me "Namaste" bhejo.** [[req]] me **sawal** hai, [[res]] se **jawab** bhejte hain. Aage ke topics me dono detail me aayenge.`,
    `**app.listen(port):** server ko **shuru** karta aur **us port par sunna** shuru karta. [[app.listen(3000, () => console.log('Chal raha hai'))]]. Callback tab chalta jab server **taiyar** ho. Port ek **number** hai (0 se 65535) jo batata ki **computer ke kaun se darwaze** par sunna hai.`,
    `**PORT ko environment se lo:** [[const PORT = process.env.PORT || 3000]]. Hosting platforms (Render, Railway, cloud) **khud ek port dete** hain aur use [[PORT]] env variable me rakhte. Agar tumne **3000 hard-code** kiya to deploy par **app nahi chalegi.** Env wali value hai to chalegi; na ho to local ke liye 3000.`,
    `**Port number string aata hai:** [[process.env.PORT]] hamesha **string** hota hai. [[app.listen]] use sambhal leta, par agar tum **number ki tarah** jodna ghatana chaho to [[Number(process.env.PORT)]] karo. Aur [[.env]] file ka tareeka pichhle chapter ke dotenv topic me hai.`,
    `**Port pehle se use me ho to:** error aata [[EADDRINUSE]]: "ye darwaza pehle se kisi aur ne le rakha." Matlab **dusra server** wahi port par chal raha ya tumne **do baar** chalaya. Purana band karo ya **alag port** do.`,
    `**Server band karna aur app ko alag file me rakhna:** bade projects me [[app.js]] me sirf **app banate** aur export karte, aur [[server.js]] me [[listen]] karte. Isse **testing** aasaan hoti (aage ke chapters me). Abhi ek hi file me likhna bilkul thik hai.`,
    `**Galtiyan:** (1) **Port hard-code** karna. (2) [[listen]] bhoolna (server shuru hi nahi hota). (3) **Do baar listen** ya purana process band na karna. (4) [[res]] se jawab **bhejna bhool** jana, tab browser **ghoomta rehta** hai.`
  ],
  code:{demo:false, src:`// server.js — sabse chhota Express server
const express = require('express');
const app = express();                       // dukaan ka dhaancha

app.get('/', (req, res) => {
  res.send('Namaste, Express chal raha hai');   // GET / ka jawab
});

const PORT = process.env.PORT || 3000;       // hosting ka port, warna 3000
app.listen(PORT, () => {
  console.log('Server http://localhost:' + PORT + ' par chal raha');
});

// Chalao: node server.js
// Browser me kholo: http://localhost:3000   -> Namaste, Express chal raha hai
// Alag port: PORT=4000 node server.js`, note:`Teen cheezein: express() se app, app.get se route, app.listen se server shuru. PORT env se aata hai taaki deploy par chale.`},
  mistakes:[
    `**Port 3000 hard-code** karna. Hosting platform apna port deta hai (env me); [[process.env.PORT || 3000]] likho.`,
    `**Route me jawab na bhejna.** [[res.send]]/[[res.json]] ya koi response method na chala to request **atki** rehti aur browser loading me ghoomta hai.`],
  quiz:[
    {q:`app.listen(port) kya karta hai, aur port env se kyun lete hain?`, a:`Server ko **shuru** karta aur us port par **sunna** shuru karta. Hosting platform khud port deta (env me [[PORT]]), isliye hard-code karne par deploy par app nahi chalti.`},
    {q:`EADDRINUSE error ka matlab kya hai?`, a:`Wo **port pehle se kisi aur process ne** le rakha hai (aksar purana server). Purana band karo ya alag port do.`}],
  recap:`express() se app banta hai, route par req aur res milte hain, app.listen(port) server shuru karta hai. Port process.env.PORT se lo taaki deploy par chale. EADDRINUSE matlab port pehle se kisi aur ka hai.`,
  can:[`Ek chhota Express server bana kar browser me jawab dekh sakte ho.`, `Port ko env variable se lekar local aur deploy dono par chalne layak bana sakte ho.`]},

{ i:1, slug:'http-methods-crud', icon:'swap', title:'HTTP methods — GET (read), POST (create), PUT (full replace), PATCH (partial update), DELETE',
  hook:`**Library** ki kitaab-register socho. **Dekhna** hai kaun si kitaab hai (GET). **Nayi kitaab** register me chadhani hai (POST). Kitaab ki **poori entry badal** deni hai (PUT). Sirf **ek line sudhaarni** hai (PATCH). Kitaab **register se hatani** hai (DELETE). HTTP methods bhi **kaam ka naam** batate: server ko **kya karna hai.** Isi se **CRUD** (Create, Read, Update, Delete) banta hai.`,
  points:[
    `**HTTP method kya hai:** request ka ek **shabd** jo batata ki tum server se **kya chahte ho.** Same address [[/api/users]] par alag method alag kaam karta. Method **sirf naam** hai, asli kaam **tumhara code** karta, isliye naam ka matlab nibhana tumhari zimmedari hai.`,
    `**GET — padhna:** data **maangta** hai, kuch **badalta nahi.** Browser me address daalna GET hai. **Body nahi** bhejte. GET **safe** aur **idempotent** hona chahiye: kitni bhi baar chalao, server ka data **badle nahi.**`,
    `**POST — naya banana:** **naya resource** banata, jaise naya user ya post. Data **body me** jaata. Har baar chalane par **nayi cheez** ban sakti, isliye POST **idempotent nahi.** Safal hone par aam taur par **201 Created** lautate.`,
    `**PUT — poora badalna:** ek maujooda resource ko **poora naye data se replace** karta. Agar tumne sirf naam bheja, to **baaki fields gayab** ho sakti. PUT **idempotent** hai: wahi request dobara chalao to **result wahi** rehta.`,
    `**PATCH — thoda badalna:** sirf **bheje hue fields** badalta, baaki **jaise ke taise.** Jaise sirf [[email]] badalna. Aajkal **zyadatar updates PATCH** hote, kyunki sasta aur surakshit hai.`,
    `**DELETE — hatana:** resource **mita deta.** Safal par **204 No Content** (body nahi) ya 200 aam hai. DELETE bhi **idempotent**: dusri baar chalao to wo pehle se nahi hai; **result wahi** (nahi hai).`,
    `**CRUD ka naksha:** Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE. Ek resource ke liye aam raaste: [[GET /posts]] (list), [[GET /posts/5]] (ek), [[POST /posts]], [[PATCH /posts/5]], [[DELETE /posts/5]].`,
    `**Express me:** [[app.get]], [[app.post]], [[app.put]], [[app.patch]], [[app.delete]]. Har ek **us method** ki request par hi chalta. Aur [[app.all]] **har method** par. Browser address bar se sirf **GET** jaata, baaki ke liye **Postman/curl/fetch** chahiye.`,
    `**Idempotent aur safe kya hai:** **safe** = data nahi badalta (GET). **Idempotent** = **ek baar ya das baar** chalao, **asar ek jaisa.** Isse retry (network fail par dobara bhejna) **surakshit** hota. POST aam taur par idempotent nahi, isliye double click par **do order** ban sakte.`,
    `**Galtiyan:** (1) **GET se data badalna** (jaise [[GET /delete?id=5]]). Crawler/prefetch ye chala sakta! (2) **PUT aur PATCH ko ek hi** samajhna. (3) **POST se sab kuch** karna. (4) **DELETE par body** par bharosa.`
  ],
  code:{demo:false, src:`// In-memory CRUD (database abhi nahi, array se samjho)
const express = require('express');
const app = express();
app.use(express.json());                      // body padhne ke liye (aage topic me)

let posts = [{ id: 1, title: 'Pehla post' }];

app.get('/posts', (req, res) => res.json(posts));                    // Read (list)
app.post('/posts', (req, res) => {                                   // Create
  const post = { id: Date.now(), title: req.body.title };
  posts.push(post);
  res.status(201).json(post);
});
app.patch('/posts/:id', (req, res) => {                              // Update (thoda)
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Nahi mila' });
  Object.assign(post, req.body);
  res.json(post);
});
app.delete('/posts/:id', (req, res) => {                             // Delete
  posts = posts.filter((p) => p.id !== Number(req.params.id));
  res.status(204).end();                                             // 204: body nahi
});
app.listen(3000);`, note:`Ek resource par paanch kaam: GET list, POST naya, PATCH thoda badlo, DELETE hatao. Status code bhi method ke hisaab se alag.`},
  mistakes:[
    `**GET se data badalna** ([[GET /delete?id=5]]). GET safe hona chahiye; crawler ya prefetch use bina jaane chala sakta. Badalne ke liye POST/PATCH/DELETE.`,
    `**PUT aur PATCH ko ek samajhna.** PUT poora replace karta (na bheje hue fields ud sakte), PATCH sirf bheje hue fields badalta.`],
  quiz:[
    {q:`PUT aur PATCH me kya fark hai?`, a:`**PUT** resource ko **poora replace** karta, **PATCH** sirf **bheje hue fields** badalta. Aajkal zyadatar partial updates PATCH se hote.`},
    {q:`Idempotent ka matlab kya hai? Ek udaharan do.`, a:`Request **ek baar ya kai baar** chalane par **asar ek jaisa.** Jaise **DELETE /posts/5** ya **PUT**. POST aam taur par idempotent nahi (double click par do order).`}],
  recap:`GET padhta, POST banata, PUT poora badalta, PATCH thoda badalta, DELETE hatata. Ye CRUD banate. GET safe aur idempotent hona chahiye. Express me app.get/post/put/patch/delete. Browser address bar se sirf GET chalta.`,
  can:[`Ek resource ke liye CRUD routes ke sahi methods chun sakte ho.`, `PUT, PATCH aur idempotent ka farak samjha sakte ho.`]},

{ i:2, slug:'express-routes-params-query', icon:'map', title:'Route definition — path params (:id), query strings (?page=1), wildcards',
  hook:`**Railway station** par board hota: **"Platform 3"**, ya **"Platform 3, Coach B"**. Address me hi kuch **badalne wali jaankari** chhipi hoti. Web address me bhi: [[/users/42]] me **42** user ka number hai (**path param**), aur [[/users?page=2&limit=10]] me **page=2** ek **chhota sa filter** hai (**query string**). Route wo **board** hai jo batata ki **kaun sa raasta kaun sa function** chalaye.`,
  points:[
    `**Route kya hai:** **method + path + function.** [[app.get('/hello', fn)]] matlab: **GET** aaye **/hello** par to **fn** chalao. Path **exact** match hota (chhote/bade akshar aur extra [[/]] ka dhyan rakho, Express default me thoda dheela hota).`,
    `**Path params ([[:id]]):** raaste ka **badalta hissa.** [[app.get('/users/:id', ...)]] me [[/users/42]] aur [[/users/abc]] dono match. Value [[req.params.id]] me **string** me milti: [['42']]. **Number** chahiye to [[Number(req.params.id)]].`,
    `**Kai params:** [[/users/:userId/posts/:postId]] me dono [[req.params.userId]] aur [[req.params.postId]] milte. Naam kuch bhi rakh sakte (jaise [[:slug]]), bas **code me wahi naam** use karo.`,
    `**Query string ([[?a=1&b=2]]):** [[?]] ke baad **key=value** jode [[&]] se. [[req.query]] me object milta: [[{ page: '2', limit: '10' }]]. **Route banana nahi padta**; wo path ka hissa nahi. Kab: **filter, sort, page, search** ke liye.`,
    `**Params vs query kab:** **kaun sa resource** hai ye batana ho (user 42) to **path param.** **Us resource ya list ko chhaantna/badalna** ho (page, sort) to **query.** Aam niyam: [[/users/42]] (kaun), [[/users?role=admin]] (kaisa).`,
    `**Query ki value hamesha string:** [[?page=2]] me [[req.query.page]] ek **string [['2']]** hai. Default dena aur number banana: [[const page = Number(req.query.page) || 1]]. Aur **baar-baar** wahi key ho ([[?tag=a&tag=b]]) to **array** bhi mil sakta.`,
    `**Wildcard (Express 5):** pehle [[*]] seedha chalta tha. **Express 5 me wildcard ko naam dena** padta: [[/files/*splat]], aur value [[req.params.splat]] me **array** ban kar aati. Sirf [[/files/*]] likhne par **error** ata (**verify karo**). Express 4 me purana tareeka chalta tha.`,
    `**Optional hissa (Express 5):** [[/users{/:id}]] me [[/users]] aur [[/users/5]] dono match. Purane [[:id?]] tareeke ko Express 5 me alag syntax se badla gaya hai (**verify karo**). Sochke use karo, **do alag routes** aksar saaf rehte.`,
    `**Order matters:** Express routes ko **upar se neeche** check karta, **pehla match** jeet jaata. [[/users/me]] ko [[/users/:id]] se **pehle** likho, warna **"me"** ko bhi id samajh liya jayega. Jo **khaas** hai wo pehle, jo **aam** hai wo baad me.`,
    `**Galtiyan:** (1) **Params ko number** samajhna (sab string). (2) **Query ka default** na dena aur [[undefined]] se crash. (3) **Routes ka galat order.** (4) **Query me secret** (password) rakhna; URL history aur logs me chala jata.`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

// Khaas route pehle, aam baad me
app.get('/users/me', (req, res) => res.json({ who: 'tum' }));

// Path param: /users/42  ->  { id: '42' }
app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id, asNumber: Number(req.params.id) });
});

// Query string: /search?q=node&page=2
app.get('/search', (req, res) => {
  const page = Number(req.query.page) || 1;     // string -> number, default 1
  res.json({ q: req.query.q, page });
});

// Wildcard (Express 5): /files/a/b/c.txt  ->  splat: ['a','b','c.txt']
app.get('/files/*splat', (req, res) => res.json({ splat: req.params.splat }));
app.listen(3000);`, note:`Param string aata hai, query bhi string. Khaas route (/users/me) aam route (/users/:id) se pehle. Express 5 me wildcard ko naam do (*splat).`},
  mistakes:[
    `**Params aur query ko number** samajhna. Dono string aate; [[Number(...)]] se badlo aur default do.`,
    `**Galat order.** [[/users/:id]] pehle likha to [[/users/me]] bhi us se match ho jata; khaas routes pehle likho.`],
  quiz:[
    {q:`Path param aur query string me kab kya use karein?`, a:`**Kaun sa resource** batana ho to **path param** ([[/users/42]]). **List ko chhaantna/sort/page** karna ho to **query** ([[?page=2]]). Dono ki value **string** aati.`},
    {q:`Express 5 me wildcard route kaise likhte hain?`, a:`Wildcard ko **naam** dete: [[/files/*splat]], value [[req.params.splat]] me **array**. Sirf [[*]] likhne par error aata (**verify karo** apna version).`}],
  recap:`Route = method + path + function. Path param (:id) resource batata, query string (?page=2) chhaantta. Dono string aate. Express 5 me wildcard ko naam do (*splat). Routes upar se neeche check hote, khaas pehle likho.`,
  can:[`Path param aur query string dono se data padh kar sahi type me badal sakte ho.`, `Routes ka sahi order rakh kar conflict se bach sakte ho.`]},

{ i:3, slug:'express-request-object', icon:'clipboard', title:'Request object — req.body, req.params, req.query, req.headers, req.ip, req.method, req.path',
  hook:`Kirana dukaan par grahak **parchi** deta: **kaun** hai (naam), **kya** chahiye (saaman ki list), aur **kis tareeke** se (udhaar ya naqad). **Request object** wahi **parchi** hai jo **client ne bheji.** Express use [[req]] naam ke object me **saaf-saaf kharon me baant** deta: body, params, query, headers. Tum bas **sahi khaane** se padhte ho.`,
  points:[
    `**req kya hai:** har route function ka **pehla argument.** Isme **client ki poori request** hai. Tum use **padhte** ho, aur **kabhi-kabhi** apni cheezein bhi jodte (jaise [[req.user]], auth me aayega).`,
    `**req.params:** path ke [[:id]] wale hisse ([[req.params.id]]). Pichhle topic me dekha. **Hamesha string.**`,
    `**req.query:** [[?a=1&b=2]] ka object. **Hamesha string** (ya array). **Express 5 me [[req.query]] sirf padhne ke liye** hai, usme **seedha badlav** nahi karte (**verify karo**), naya variable banao.`,
    `**req.body:** client ne **body** me jo bheja (aam taur par **JSON** ya form). **Default me Express body nahi padhta.** Pehle [[app.use(express.json())]] lagao. **Express 5 me parser ke bina [[req.body]] undefined** hota (Express 4 me khaali object); isliye [[req.body.title]] par crash ho sakta. Parser agle topics me.`,
    `**req.headers:** chhoti-chhoti **label wali jaankari**: kaun sa browser, kaun si bhasha, token. Naam **chhote akshar** me: [[req.headers['content-type']]], [[req.headers.authorization]]. Ya [[req.get('Content-Type')]] (naam ke case ki chinta nahi).`,
    `**req.method aur req.path:** [[req.method]] = [['GET']]/[['POST']]... Aur [[req.path]] = **query ke bina** raasta ([[/users/42]]). [[req.originalUrl]] **query samet** poora address deta. Logger banate waqt dono kaam aate.`,
    `**req.ip:** client ka **IP address.** Dhyan: **proxy ya load balancer** (Render, Nginx, Cloudflare) ke peeche **ye proxy ka IP** dikhata. Asli IP ke liye [[app.set('trust proxy', ...)]] sahi tarah se set karna padta; **galat set** karne par koi bhi **IP jhooth** bol sakta. (**Verify karo**, aage rate limiting me ye zaroori hai.)`,
    `**Hamesha client ka bheja data par shak karo:** [[req.body]], [[req.params]], [[req.query]], [[req.headers]] **sab user ke haath me** hain. Koi bhi **kuch bhi** bhej sakta. Isliye **jaanch (validation)** zaroori; wo aage Authentication & Security chapter me.`,
    `**Galtiyan:** (1) **Parser lagaye bina** [[req.body]] padhna (undefined). (2) **Params/query ko seedha number** ya **seedha database query** me daalna. (3) **req.ip par andha bharosa.** (4) **Header naam bade akshar** me padhna ([[req.headers.Authorization]] undefined hoga).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());                       // iske bina req.body undefined

app.post('/users/:id/notes', (req, res) => {
  res.json({
    method: req.method,                        // 'POST'
    path: req.path,                            // '/users/7/notes'
    id: req.params.id,                         // '7'
    page: req.query.page,                      // '2'  (?page=2)
    type: req.headers['content-type'],         // 'application/json'
    body: req.body,                            // { text: 'dudh lana hai' }
    ip: req.ip,                                // client ka IP
  });
});
app.listen(3000);
// Test:
// curl -X POST "localhost:3000/users/7/notes?page=2" \\
//   -H "content-type: application/json" -d '{"text":"dudh lana hai"}'`, note:`Ek hi request ke alag-alag hisse alag khaanon me. Body ke liye express.json() zaroori. Header naam chhote akshar me.`},
  mistakes:[
    `**express.json() lagaye bina** [[req.body]] padhna. Express 5 me ye undefined hota aur [[req.body.x]] par crash.`,
    `**Client ke data par bharosa** (seedha database query ya number me). [[req.body]], [[params]], [[query]] user ke haath me hain; validate karo.`],
  quiz:[
    {q:`req.params, req.query aur req.body me kya fark hai?`, a:`**params** = path ke [[:id]] hisse, **query** = [[?key=value]], **body** = request ke **andar** bheja gaya data (JSON/form). Body ke liye parser middleware zaroori.`},
    {q:`Proxy ke peeche req.ip galat kyun dikha sakta hai?`, a:`Request pehle **proxy/load balancer** se aati, to server ko **proxy ka IP** dikhta. Asli IP ke liye [[trust proxy]] sahi set karna padta; galat set karne par IP jhootha bhi ho sakta.`}],
  recap:`req me client ki poori request hai: params (:id), query (?k=v), body (parser ke baad), headers (chhote akshar), method, path, ip. Sab user ka diya data hai, par bharosa nahi. Express 5 me parser ke bina req.body undefined. Proxy ke peeche req.ip ka dhyan rakho.`,
  can:[`req ke alag hisse (params, query, body, headers) sahi jagah se padh sakte ho.`, `Samajh sakte ho ki req.body ke liye parser kyun zaroori aur req.ip par bharosa kab nahi.`]},
];
