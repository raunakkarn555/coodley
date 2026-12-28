// Stage 2.1 · Chapter c2-1-2 (Node.js ki Shuruaat) · topics 0-5
module.exports = [
{ i:0, slug:'node-install-first-script', icon:'monitor', title:'Node.js install, pehli script, REPL aur --watch',
  hook:`Ab tak JavaScript sirf browser ke andar rehta tha. Node.js usko ghar se bahar nikalta hai: ab wahi JavaScript tumhare **computer aur server** par chalta hai.`,
  points:[
    `**LTS version lo** (lambe samay tak support wala). Production me Current nahi, LTS.`,
    `**Install:** nodejs.org se, ya [[nvm]] / [[fnm]] jaise version manager se (kai versions ke liye behtar).`,
    `**Jaanch:** [[node -v]] aur [[npm -v]].`,
    `**Script chalana:** [[node app.js]].`,
    `**REPL:** sirf [[node]] likho, ek-ek line try karo; [[.exit]] se bahar.`,
    `**[[node --watch app.js]]:** file save hote hi dobara chalata hai.`,
    `**Node me [[window]] aur [[document]] nahi hote**; [[process]] aur file system milte hain.`,
    `**[[.nvmrc]]** me project ka Node version likh do.`],
  code:{demo:false, src:`// hello.js
const naam = process.argv[2] || 'dost';
console.log('Namaste, ' + naam + '!');
console.log('Node version:', process.version);
console.log('window hai?', typeof window !== 'undefined');

// Terminal me:
//   node hello.js Asha
//   node --watch hello.js`, note:`[[process.argv]] me pehle do items Node aur file ka raasta hote hain; tumhare diye shabd index 2 se shuru.`},
  mistakes:[
    `Purana ya unsupported Node version use karna.`,
    `Node code me [[document]] ya [[alert]] likhna.`],
  quiz:[
    {q:`Node.js kya hai: language, framework ya runtime?`, a:`**Runtime**: JavaScript ko browser ke bahar chalata hai.`},
    {q:`[[--watch]] kya karta hai?`, a:`File badalne par script **dobara chalata** hai.`}],
  recap:`LTS install karo, [[node file.js]], REPL, [[--watch]]. Browser wali cheezein yahan nahi.`,
  can:[`Node install karke script chala sakte ho.`, `Browser aur Node ka fark bata sakte ho.`]},

{ i:1, slug:'node-npm-package-json-basics', icon:'package', title:'npm aur package.json — install, scripts, lockfile, semver',
  hook:`Khaana banane ke liye har masala khud nahi ugate, dukaan se laate ho. **npm** wo dukaan hai, aur **package.json** tumhari kharidari ki list.`,
  points:[
    `**[[npm init -y]]** se [[package.json]] banta hai.`,
    `**[[npm install express]]:** [[dependencies]] me jodta hai.`,
    `**[[npm install -D]]:** sirf development ke tools ([[devDependencies]]).`,
    `**Lockfile** ([[package-lock.json]]) exact versions yaad rakhta hai; **commit karo**.`,
    `**CI me [[npm ci]]:** lockfile ke hisaab se saaf install.`,
    `**Scripts:** [["dev": "node --watch server.js"]], chalane ko [[npm run dev]].`,
    `**Semver** [[5.3.1]]: major.minor.patch. [[^5.3.1]] naye minor/patch leta hai, major nahi.`,
    `**[[node_modules]]** git me mat daalo.`],
  code:{demo:false, src:`mkdir meri-api && cd meri-api
npm init -y
npm install express
npm pkg set type=module
npm pkg set scripts.dev="node --watch server.js"
npm pkg set scripts.start="node server.js"
cat package.json
echo "node_modules/" >> .gitignore`, note:`[[npm pkg set]] se package.json bina haath se edit kiye badal sakte ho.`},
  mistakes:[
    `Lockfile ko delete karna ya commit na karna.`,
    `Bina jaanche koi bhi package install karna; naam ki spelling dekho.`],
  quiz:[
    {q:`[[dependencies]] aur [[devDependencies]] me fark?`, a:`Pehla **chalane** ke liye zaroori; doosra sirf **banate/test** karte waqt.`},
    {q:`[[npm ci]] kab?`, a:`CI/deploy me, lockfile ke **exact** versions ke liye.`}],
  recap:`package.json list, lockfile exact versions, scripts shortcut, semver me major badlav toot sakta hai.`,
  can:[`Naya Node project set up kar sakte ho.`, `Version range padh sakte ho.`]},

{ i:2, slug:'node-fs-path-practical', icon:'columns', title:'Files ke saath kaam — fs/promises aur path',
  hook:`Office ki almari: file nikaalna, padhna, nayi file rakhna. Node me almari **fs** hai aur almari ka pata likhne ka tareeka **path**.`,
  points:[
    `**[[fs/promises]]** use karo: [[await]] ke saath saaf code.`,
    `**Padhna/likhna:** [[readFile]], [[writeFile]], [[appendFile]].`,
    `**Folder:** [[mkdir]] ([[recursive: true]]), [[readdir]].`,
    `**Encoding do** ([[utf8]]), warna Buffer milta hai.`,
    `**[[path.join]]** se raasta jodo; Windows/Linux ka fark sambhal leta hai.`,
    `**[[import.meta.dirname]]:** is file ka folder (ES modules me). Relative path current working folder se chalta hai, file se nahi.`,
    `**File na ho** to error [[code]] [[ENOENT]].`,
    `**Server me sync functions** ([[readFileSync]]) request ke andar mat chalao; sab ruk jaata hai.`],
  code:{demo:false, src:`// notes.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const dir = path.join(import.meta.dirname, 'data');
const file = path.join(dir, 'notes.json');

async function padho() {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];   // pehli baar file nahi hogi
    throw err;
  }
}

const notes = await padho();
notes.push({ text: 'Doodh lana', at: new Date().toISOString() });
await mkdir(dir, { recursive: true });
await writeFile(file, JSON.stringify(notes, null, 2));
console.log('Total notes:', notes.length);`, note:`Har error ko chupana galat: sirf [[ENOENT]] sambhalo, baaki aage phenko.`},
  mistakes:[
    `Path ko string jodkar banana ([[dir + "/" + name]]).`,
    `User ke diye file naam ko bina jaanche path me daalna (**path traversal**).`],
  quiz:[
    {q:`[[readFile]] bina encoding ke kya deta hai?`, a:`**Buffer**.`},
    {q:`[[ENOENT]] ka matlab?`, a:`File ya folder **nahi mila**.`}],
  recap:`fs/promises + path.join + import.meta.dirname. ENOENT sambhalo, server me sync se bacho.`,
  can:[`JSON file padh aur likh sakte ho.`, `Surakshit path bana sakte ho.`]},

{ i:3, slug:'node-first-http-server', icon:'globe', title:'Bina framework ka HTTP server — request, response, JSON body',
  hook:`Dhaba khud chalao: order sunna, pehchanna, khaana dena. Express baad me waiter rakhne jaisa hai; pehle ek baar khud karke dekho.`,
  points:[
    `**[[node:http]]** ka [[createServer]] har request par tumhara function chalata hai.`,
    `**[[req]]:** method, url, headers. **[[res]]:** status, headers, body.`,
    `**Jawab khatam karo:** [[res.end()]]; warna browser ghoomta rehta hai.`,
    `**[[Content-Type]]** sahi do ([[application/json]]).`,
    `**URL todne ke liye [[new URL()]]**.`,
    `**Body tukdon me aati hai** (stream); jodni padti hai.`,
    `**Size limit rakho**, warna koi bhaari body bhej kar memory bhar dega.`,
    `Ye sab Express tumhare liye karta hai; isliye wo aasaan lagta hai.`],
  code:{demo:false, src:`// server.mjs
import http from 'node:http';

const todos = [{ id: 1, title: 'Node seekhna' }];

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/todos') return json(res, 200, todos);

  if (req.method === 'POST' && url.pathname === '/todos') {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 10000) return json(res, 413, { error: 'Body bahut badi' });
    }
    try {
      const { title } = JSON.parse(body);
      if (typeof title !== 'string' || !title) return json(res, 400, { error: 'title chahiye' });
      const todo = { id: todos.length + 1, title };
      todos.push(todo);
      return json(res, 201, todo);
    } catch {
      return json(res, 400, { error: 'Galat JSON' });
    }
  }

  json(res, 404, { error: 'Nahi mila' });
});

server.listen(3000, () => console.log('http://localhost:3000/todos'));`, note:`Test: [[curl -X POST localhost:3000/todos -H "Content-Type: application/json" -d '{"title":"Doodh"}']].`},
  mistakes:[
    `[[res.end()]] bhool jaana.`,
    `[[JSON.parse]] ko try/catch ke bina chalana; galat body server gira sakti hai.`],
  quiz:[
    {q:`POST ki body seedhe [[req.body]] me kyun nahi milti?`, a:`Core http me body **stream** hai, khud jodni aur parse karni padti hai.`},
    {q:`Status 201 kab?`, a:`Jab kuch **naya bana**.`}],
  recap:`createServer, req/res, URL, body stream, status aur Content-Type.`,
  can:[`Chhota JSON API bina library ke bana sakte ho.`, `Express kya bachata hai, bata sakte ho.`]},

{ i:4, slug:'node-async-patterns-promises', icon:'clock', title:'Node me async — callback se Promise aur async/await',
  hook:`Chai ka order dekar tum wahin khade nahi rehte; baaki kaam karte ho, chai aane par le lete ho. Node ka poora tareeka yahi hai.`,
  points:[
    `**Purana style:** error-first callback: [[(err, data) => { }]].`,
    `**Naya style:** Promise aur [[async/await]].`,
    `**[[util.promisify]]** purane callback function ko Promise banata hai.`,
    `**Core modules** ke promise versions: [[fs/promises]], [[timers/promises]].`,
    `**Saath chalao:** [[Promise.all]] jab kaam ek doosre par tike nahi.`,
    `**Kuch fail ho sakte hain** to [[Promise.allSettled]].`,
    `**[[await]] bhoolna** = Promise haath me, value nahi.`,
    `**Time limit:** [[AbortSignal.timeout(ms)]] ([[fetch]] Node me built-in hai).`],
  code:{demo:false, src:`// async.mjs
import { promisify } from 'node:util';
import { scrypt, randomBytes } from 'node:crypto';
import { setTimeout as ruko } from 'node:timers/promises';

const scryptAsync = promisify(scrypt);

const key = await scryptAsync('secret', randomBytes(16), 32);
console.log('key bytes:', key.length);

async function lao(naam, ms) {
  await ruko(ms);
  return naam;
}

console.time('ek-ek');
await lao('chai', 100);
await lao('samosa', 100);
console.timeEnd('ek-ek');

console.time('saath');
console.log(await Promise.all([lao('chai', 100), lao('samosa', 100)]));
console.timeEnd('saath');`, note:`Ek-ek wala lagbhag 200ms, saath wala lagbhag 100ms.`},
  mistakes:[
    `Loop me bewajah ek-ek [[await]].`,
    `Promise ka error na pakadna.`],
  quiz:[
    {q:`Error-first callback ka pehla argument?`, a:`**Error** (ya null).`},
    {q:`[[Promise.all]] me ek fail ho to?`, a:`Poora **reject** ho jaata hai.`}],
  recap:`Callback samjho, Promise/await likho, independent kaam saath chalao, timeout rakho.`,
  can:[`Callback API ko Promise me badal sakte ho.`, `Parallel aur sequential chun sakte ho.`]},

{ i:5, slug:'node-practice-notes-cli', icon:'monitor', title:'Practice: Notes CLI banao — args, files aur exit code',
  hook:`Pehli cycle chalane jaisa: chhota project, par saare pedal ek saath chalte hain.`,
  points:[
    `**Commands:** [[add]], [[list]], [[remove]].`,
    `**[[util.parseArgs]]** se options padho.`,
    `**Data** JSON file me rakho.`,
    `**Galat input** par saaf message aur [[process.exitCode = 1]].`,
    `**Result** [[console.log]] (stdout), **error** [[console.error]] (stderr).`,
    `**Functions alag rakho:** padhna, likhna, command.`,
    `**Aage badhao:** search, done mark, rang.`,
    `**Git me commit** karte chalo.`],
  code:{demo:false, src:`// notes-cli.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const FILE = 'notes.json';
const { positionals } = parseArgs({ allowPositionals: true });
const [cmd, ...rest] = positionals;

const load = async () => {
  try { return JSON.parse(await readFile(FILE, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return []; throw e; }
};
const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const notes = await load();

if (cmd === 'add' && rest.length) {
  notes.push(rest.join(' '));
  await save(notes);
  console.log('Jud gaya.');
} else if (cmd === 'list') {
  notes.forEach((n, i) => console.log(i + 1 + '. ' + n));
} else if (cmd === 'remove' && notes[rest[0] - 1] !== undefined) {
  notes.splice(rest[0] - 1, 1);
  await save(notes);
  console.log('Hata diya.');
} else {
  console.error('Use: add <text> | list | remove <number>');
  process.exitCode = 1;
}`, note:`[[process.exitCode]] se program apna kaam poora karke band hota hai; [[process.exit()]] beech me kaat sakta hai.`},
  mistakes:[
    `Galti par bhi exit code 0 dena.`,
    `Sab kuch ek lambe if-else me thoons dena jab commands badhein.`],
  quiz:[
    {q:`Exit code 0 aur 1 ka matlab?`, a:`0 **safal**, baaki **fail**.`},
    {q:`Error kis stream me?`, a:`**stderr**.`}],
  recap:`parseArgs, JSON file, saaf errors, exit code.`,
  can:[`Kaam ka CLI tool bana sakte ho.`, `Input jaanch kar sahi exit code de sakte ho.`]},
];
