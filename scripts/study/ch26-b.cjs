// Stage 2.1 · Chapter c2-1-1 (Node.js Core) · topics 4-7
module.exports = [
{ i:4, slug:'es-modules-in-node', icon:'box', title:'ES Modules in Node — import/export, package.json type:"module", .mjs',
  hook:`Socho ek **school ki library** hai. Purana tareeka (CommonJS) tha: "bhaiya, wo kitaab **abhi, jab zaroorat pade tab** nikaal do" — [[require()]] chalte program ke beech me file uthata hai. Naya tareeka (ES Modules) hai: **pehle se list bana lo** ki kaun si kitaab chahiye ([[import]] line sabse upar), librarian sab pehle hi taiyaar rakhta hai. Ye wahi **import/export** hai jo tumne browser me padha — ab **Node me bhi** wahi likhte ho. Bas Node ko batana padta hai ki "meri file ESM hai", aur kuch **chhote niyam** alag hain.`,
  points:[
    `**ESM kya hai:** JavaScript ka **official module system** (ES2015 se). [[export]] se bahar bhejo, [[import]] se andar lo. Browser aur Node **dono** same syntax samajhte hain, isliye ek hi tareeke se code share karna aasaan. Browser wala basic tum [[es-modules]] topic me dekh chuke ho; yahan **Node ki shartein** dekhte hain.`,
    `**Node ko kaise bataye "ye ESM hai":** teen raaste. (1) File ka naam [[.mjs]] rakho. (2) [[package.json]] me [[type]] ko [[module]] set karo, to us folder ki saari [[.js]] files ESM maani jaati hain. (3) [[.cjs]] naam ho to **hamesha CommonJS**, chahe [[type]] kuch bhi ho. Kuch na likho to [[.js]] file **CommonJS** maani jaati hai (default).`,
    `**Named export aur default export:** [[export const GST = 0.18]] ya [[export function f(){}]] **named** hain — import me **wahi naam, curly braces ke andar**: [[import { GST } from './math.mjs']]. [[export default ...]] file ka **ek mukhya** item hai — import me **apna naam** de sakte ho, bina braces: [[import hello from './math.mjs']]. Ek file me default **sirf ek**, named jitne chaho.`,
    `**Relative path me extension likhna zaroori:** [[import x from './math.mjs']] sahi; [[from './math']] **error** deta hai. Folder import ([[from './utils']]) bhi **nahi chalta** — [[./utils/index.js]] poora likho. Kyun: ESM me Node **file dhundhta nahi, jaisa likha waisa kholta hai.** CommonJS me ye chhoot thi, yahan nahi.`,
    `**[[__dirname]] aur [[__filename]] nahi milte:** ye CommonJS ke helper the. ESM me [[import.meta.url]] milta hai (file ka URL). Naye Node me seedha [[import.meta.dirname]] aur [[import.meta.filename]] bhi milte hain (Node 20.11+/21.2+ se, **verify karo** apna version). Purane Node me [[fileURLToPath(import.meta.url)]] ([[node:url]] se) use karo.`,
    `**Top-level await:** ESM file me function ke bahar seedha [[await]] likh sakte ho: [[const data = await readFile(...)]]. Chhote scripts aur setup code me bahut aasaan. Dhyan: ye file load hone tak **ruk jaati** hai, aur aise module ko [[require()]] **nahi** kar sakte (Node [[ERR_REQUIRE_ASYNC_MODULE]] deta hai).`,
    `**CommonJS ke saath mel (interop):** ESM se CommonJS file [[import]] kar sakte ho; uska [[module.exports]] **default import** ban jaata hai (named imports kabhi chalte, kabhi nahi — Node ek **andaza** lagata hai). Ulta, CommonJS se ESM [[require()]] karna **naye Node me chalne laga** (Node 22.12+ me bina flag, **verify karo** apna version), par top-level await wale module ke saath nahi. Safe raasta: **ek project me ek hi system** rakho.`,
    `**Dynamic [[import()]]:** ye ek **function jaisa** hai jo **promise** deta hai: [[const m = await import('./plugin.mjs')]]. Kab: file ka naam **chalte waqt** pata chale, ya bhaari module **sirf zaroorat par** load karna ho. Ye **CommonJS file ke andar bhi** chalta hai — purane code se naye module tak ka pul.`,
    `**[[node:]] prefix aur kuch aur farak:** built-in module ko [[import fs from 'node:fs']] likho — [[node:]] se saaf pata chalta ki ye **Node ka apna** hai, npm package nahi. ESM **hamesha strict mode** me chalta hai, imports **file ke sabse upar uth jaate** (hoist) hain, aur import **live link** hota hai (copy nahi). JSON import ke liye alag syntax ([[with { type: 'json' }]]) chahiye — **verify karo**.`
  ],
  code:{demo:false, src:`// ---- math.mjs ----
export const GST = 0.18;                                  // named export
export function withGst(price) { return price * (1 + GST); }
export default function hello(name) { return 'Namaste ' + name; }  // default export

// ---- app.mjs ----   (chalao: node app.mjs)
import hello, { withGst, GST } from './math.mjs';         // extension zaroori
import { readFile } from 'node:fs/promises';              // node: prefix
console.log(hello('Asha'));                               // Namaste Asha
console.log(withGst(1000), GST);                          // 1180 0.18
console.log(typeof __dirname);                            // undefined  (ESM me nahi hota)
console.log(import.meta.dirname);                         // is file ka folder (Node 20.11+)
const text = await readFile(import.meta.filename, 'utf8'); // top-level await
console.log(text.length > 0);                             // true`, note:`Do file me ek chhota ESM project. Named aur default export, node: prefix, top-level await aur __dirname ki jagah import.meta.dirname — sab ek jagah. Chalane ke liye dono file ek folder me rakho.`},
  mistakes:[
    `**Extension chhod dena** ([[from './math']]) ya **[[__dirname]] use karna** ESM file me. Dono **error** dete hain — poora path [[./math.mjs]] likho aur [[import.meta.dirname]] use karo.`,
    `**[[type]] set kiye bina [[import]] likhna.** [[.js]] file CommonJS maani jaati hai, to "Cannot use import statement outside a module" aata hai. [[.mjs]] naam do ya [[package.json]] me [[type]] ko [[module]] karo.`],
  quiz:[
    {q:`Node ko kaise pata chalta hai ki ek file ESM hai?`, a:`Teen tareeke: file ka naam **.mjs** ho, ya **package.json** me **"type": "module"** ho (to us folder ki .js files ESM), aur **.cjs** ho to hamesha CommonJS. Kuch na likho to .js file CommonJS maani jaati hai.`},
    {q:`ESM me __dirname kyun nahi milta aur uski jagah kya use karte hain?`, a:`__dirname CommonJS ka helper tha. ESM me **import.meta.url** milta hai (aur naye Node me import.meta.dirname / import.meta.filename, Node 20.11+). Purane Node me fileURLToPath(import.meta.url) use karte hain.`}],
  recap:`ESM me export se bahar bhejo aur import se andar lo. Node ko batane ke liye .mjs naam ya package.json me type module rakho. Relative import me extension likhna zaroori, __dirname ki jagah import.meta.dirname, aur top-level await chalta hai. CommonJS ke saath interop hai par ek project me ek hi system rakhna safe. Dynamic import() promise deta hai aur built-ins ke liye node: prefix likho.`,
  can:[`ESM aur CommonJS ka farak bata sakte ho aur type:module / .mjs sahi lagate ho.`, `Extension, __dirname aur top-level await wali ESM ki shartein jaante hue ek chhota ESM project chala sakte ho.`]},

{ i:5, slug:'node-built-in-modules', icon:'package', title:'Built-in modules — fs, path, os, http, url, events, crypto, buffer, child_process, stream, zlib',
  hook:`Naya ghar le kar jaate ho to usme **bijli, paani aur gas pehle se laga** hota hai — alag se laana nahi padta. Node ke saath bhi aisa hi hai: **kuch kaam ke tools pehle se andar** aate hain, bina [[npm install]] ke. File padhna, raste jodna, computer ki jaankari, server banana — sab **built-in modules** me hai. Bas ek line [[import ... from 'node:fs']] likho aur use karo. Pehle ye khazana jaano, tab **kab bahar se package laana hai** ye khud samajh aayega.`,
  points:[
    `**Built-in module kya hai:** Node ke **saath hi aane wale** tools. Alag install nahi, alag version nahi. Import me [[node:]] prefix likho: [[import fs from 'node:fs']] (CommonJS me [[require('node:fs')]]). Prefix se saaf ki ye **npm ka nahi, Node ka** hai.`,
    `**[[fs]] (file system):** file **padho, likho, banao, hatao**, folder list karo. **Kab:** config padhna, upload save karna, logs. Teen style hain: **sync** ([[readFileSync]] — rukta hai), **callback**, aur **promises** ([[node:fs/promises]] — aajkal sabse suthra, [[async/await]] ke saath).`,
    `**[[path]]:** file ke **raaste jodne aur todne** ke tools: [[path.join]], [[path.resolve]], [[path.basename]], [[path.extname]]. **Kyun:** Windows me [[\\]] aur Mac/Linux me [[/]] hota hai — [[path]] sab sambhaal leta. Kabhi string jodkar raasta mat banao.`,
    `**[[os]]:** computer ki jaankari — [[os.platform()]], [[os.cpus()]], [[os.totalmem()]], [[os.tmpdir()]], [[os.homedir()]]. **Kab:** kitne CPU hain dekh kar kaam baantna (cluster), temp file ka sahi folder dhundhna.`,
    `**[[http]] aur [[url]]:** [[http.createServer]] se **bina kisi library ke web server** bante hain (Express bhi andar isi par chalta hai). [[url]] me [[URL]] class hai jo link ko **hisson me todti** hai: [[hostname]], [[pathname]], [[searchParams]]. **Kab:** chhote servers, samajhne ke liye; asli projects me aage Express aayega.`,
    `**[[events]], [[buffer]], [[stream]]:** [[events]] ka [[EventEmitter]] "kuch hua to bata do" wala system hai. [[buffer]] **binary data** rakhta hai (raw bytes). [[stream]] **bada data tukdo me** behta hai — poori file memory me nahi laata. Teeno ke apne topic aage hain, yahan bas naam pehchano.`,
    `**[[crypto]], [[child_process]], [[zlib]]:** [[crypto]] **hash, random bytes, encryption** ([[createHash]], [[randomUUID]], [[randomBytes]]). [[child_process]] **doosra program chalata** hai (spawn, exec). [[zlib]] **compress/decompress** karta hai (gzip). Password ya token ke liye apna jugaad mat banao — [[crypto]] use karo.`,
    `**Sync API server me kyun nahi:** [[readFileSync]] jab tak file nahi padhi, **poora event loop ruka rehta** — tab tak koi dusra user ka request nahi chalta. **Script/startup** me sync theek (ek baar chalta), **server ke request ke andar** hamesha [[promises]] wala. Ye Node ka sabse bada rule hai.`,
    `**Path traversal ka khatra:** user se naam le kar [[path.join(base, userInput)]] kiya aur user ne [[../../secret]] bheja, to wo **folder se bahar** ki file padh sakta hai. Bachav: [[path.resolve]] se poora raasta banao aur check karo ki wo [[base]] se **shuru hota hai**. User ke input par kabhi bharosa mat karo.`
  ],
  code:{demo:false, src:`import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const file = path.join(os.tmpdir(), 'notes.txt');      // sahi raasta, har OS par
await fs.writeFile(file, 'Namaste Node');              // promises wala fs
const text = await fs.readFile(file, 'utf8');
console.log(text);                                     // Namaste Node
console.log(path.basename(file), path.extname(file));  // notes.txt .txt
console.log(path.join('/a', 'b', '../c', 'x.txt'));    // /a/c/x.txt  (Linux/Mac)
console.log(path.resolve('/a', 'b'));                  // /a/b
console.log(os.platform(), os.cpus().length > 0);      // linux (ya darwin/win32) true`, note:`fs/promises ke saath await, path se raasta jodna aur os se temp folder. Output ka platform naam tumhare computer par alag ho sakta hai.`},
  mistakes:[
    `**Server ke andar [[readFileSync]] / [[writeFileSync]]** chalana. Ek request poore server ko rok deta hai. [[node:fs/promises]] ke saath [[await]] use karo.`,
    `**Raasta string jodkar banana** ([[folder + '/' + name]]) aur user ka naam seedha jodna. OS ke hisaab se toot jaata hai aur [[../]] se bahar ki file khul sakti hai. [[path.join]] / [[path.resolve]] use karo aur check karo.`],
  quiz:[
    {q:`fs ke sync, callback aur promises wale versions me kaun sa kab use karna chahiye?`, a:`**Sync** (readFileSync) sirf chhote script ya startup me, kyunki wo event loop rokta hai. **Promises** (node:fs/promises + await) server aur zyadatar code me. **Callback** purane code me milta hai.`},
    {q:`path.join aur seedha string jodne me kya farak hai?`, a:`path.join OS ke hisaab se sahi separator ( / ya \\ ) lagata hai aur ../ jaise hisse suljha deta hai. String jodne se Windows/Linux par raasta toot sakta aur galti se bahar ki file bhi khul sakti hai.`}],
  recap:`Built-in modules Node ke saath aate hain, node: prefix ke saath import karo. fs files ke liye, path raaste ke liye, os computer jaankari ke liye, http aur url server aur links ke liye. events, buffer, stream, crypto, child_process aur zlib aage detail me aayenge. Server ke andar sync API mat chalao, promises use karo, aur user ke input se raasta banate waqt path traversal se bacho.`,
  can:[`Gyarah built-in modules me se har ek ka kaam ek line me bata sakte ho.`, `fs/promises, path aur os se ek chhota file read/write script likh sakte ho aur sync API ka khatra samjha sakte ho.`]},

{ i:6, slug:'process-object', icon:'cpu', title:'process object — env, argv, exit, cwd, pid, memoryUsage, stdout, stderr',
  hook:`Tumhara Node program ek **chalti hui dukaan** hai. **[[process]] us dukaan ka malik-ka-register** hai: dukaan **kab khuli** (pid), **kahan khadi hai** (cwd), **kaunsi chaabi se khuli** (argv), **kya setting mili** (env), **kitna maal rakha hai** (memoryUsage), aur **band kaise karni hai** (exit). Ye ek **global object** hai — import karna nahi padta — jo **chalte program ke baare me sab bata deta** hai.`,
  points:[
    `**[[process]] kya hai:** Node me **global object** (bina import ke milta) jo **abhi chal rahe program** ki jaankari aur control deta hai. Command line se input, secrets, band karna, memory dekhna — sab yahin se.`,
    `**[[process.env]] — settings aur secrets:** environment variables ka object, jaise [[process.env.PORT]]. **Hamesha string** milta, number nahi — [[Number(process.env.PORT)]] karo. Na mile to [[undefined]]. **Kab:** port, database ka link, API key — ye code me **likhte nahi**, bahar se dete hain (aage dotenv topic me).`,
    `**[[process.argv]] — command line ke arguments:** ek array. [[argv[0]]] node ka raasta, [[argv[1]]] script ka raasta, **asli arguments** [[process.argv.slice(2)]] se. [[node app.js a --b=1]] me [[slice(2)]] deta hai [[['a','--b=1']]]. Bade tools ke liye [[util.parseArgs]] ya library — **verify karo** version.`,
    `**[[process.cwd()]]:** wo folder **jahan se tumne command chalayi**. Ye [[__dirname]] se **alag** hai (wo **file ka folder** hai). Dusre folder se chalaoge to [[cwd]] badal jaayega. File ka raasta pakka chahiye to [[__dirname]]/[[import.meta.dirname]] se banao.`,
    `**[[process.pid]] aur kuch jaankari:** [[pid]] program ka **number** (OS ki nazar me) — logs aur kill karne me kaam aata. [[process.platform]], [[process.version]], [[process.uptime()]] (kitni der se chal raha), [[process.hrtime.bigint()]] (bahut barik samay naapna) bhi yahin hain.`,
    `**[[process.exit()]] aur exit code:** program band karta hai. **Code 0 = sab theek**, **koi aur number = kuch galat** (shell aur CI isse pehchante). Dhyan: [[process.exit()]] **turant** maar deta — bacha hua kaam (log likhna) **kat sakta**. Behtar: [[process.exitCode = 1]] set karo aur program **khud khatam hone do**.`,
    `**Graceful shutdown — [[SIGINT]] aur [[SIGTERM]]:** Ctrl+C se [[SIGINT]] aata hai; Docker/server band karte waqt [[SIGTERM]]. [[process.on('SIGTERM', ...)]] me naye request lena band karo, **chal rahe kaam khatam** karo, database band karo, phir nikalo. Bina iske server beech me kat jaata aur user ka kaam adhura reh jaata.`,
    `**[[process.memoryUsage()]]:** object deta hai — [[rss]] (process ki kul memory), [[heapTotal]] aur [[heapUsed]] (JavaScript ka heap), [[external]], [[arrayBuffers]] (Buffer jaisi cheezein). **Bytes** me. [[heapUsed]] **dheere dheere badhta hi jaye** to memory leak ka shak. Naapna aasaan, theek karna mushkil — pehle naapo.`,
    `**[[stdout]] aur [[stderr]]:** [[console.log]] [[stdout]] me likhta, [[console.error]] [[stderr]] me. **Do alag nalli** — normal output aur galti ke message. [[node app.js > out.txt 2> err.txt]] se alag file me. Seedha likhne ke liye [[process.stdout.write('text')]] (naya line khud nahi lagta). Abhi **kabhi bhi** [[uncaughtException]] pakad kar aage mat chalo — log karo aur band karo; [[unhandledRejection]] naye Node me default se **program crash** karta (**verify karo**).`
  ],
  code:{demo:false, src:`// chalao: node app.js --port=4000
const port = Number(process.env.PORT) || 3000;        // env hamesha string
console.log(process.argv.slice(2));                   // [ '--port=4000' ]
console.log(typeof process.pid, port);                // number 3000
console.log(process.cwd() === process.cwd());         // jahan se command chali wo folder

process.stdout.write('normal output' + String.fromCharCode(10)); // stdout
console.error('galti ka message');                    // stderr

const mb = Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
console.log(mb + ' MB heap');                         // kuch MB (jaise 4 MB)

process.on('SIGINT', () => {                          // Ctrl+C
  console.error('band ho raha hai...');
  process.exitCode = 0;                               // loop khali hote hi sahi se band
  process.exit();                                     // yahan chhota script hai, isliye theek
});`, note:`env, argv, cwd, memoryUsage, stdout/stderr aur Ctrl+C par saaf band hona. Asli server me exit() ki jagah server.close() chalao aur exitCode set karke program khud khatam hone do.`},
  mistakes:[
    `**[[process.env.PORT]] ko number maan lena.** Wo string hai: [[process.env.PORT + 1]] se [[30001]] ki jagah [[30001]] jaisa jod ban jaata ("3000" + 1 = "30001"). [[Number(...)]] se badlo aur default do.`,
    `**Har jagah [[process.exit()]] chala dena.** Bacha hua log/response kat jaata. [[process.exitCode]] set karo aur kaam khatam hone do, ya pehle server band karo phir nikalo.`],
  quiz:[
    {q:`process.argv ke pehle do items kya hote hain aur asli arguments kahan milte hain?`, a:`argv[0] node ka raasta, argv[1] chal rahi script ka raasta. Asli arguments process.argv.slice(2) se milte hain. node app.js a --b=1 me slice(2) deta hai ['a', '--b=1'].`},
    {q:`process.exit() aur process.exitCode me kya farak hai?`, a:`process.exit() program ko turant band kar deta hai, bacha hua kaam (jaise log likhna) kat sakta hai. process.exitCode sirf exit code tay karta hai aur program tab khud khatam hota jab kaam poora ho jaye. 0 matlab theek, nonzero matlab galti.`}],
  recap:`process ek global object hai jo chalte program ki jaankari deta hai. env me settings (hamesha string), argv me command line arguments (slice(2) se), cwd me wo folder jahan se chalaya. exit code 0 matlab theek. exit() turant maarta hai, exitCode se saaf band hota hai. SIGINT/SIGTERM par graceful shutdown karo. memoryUsage naapta hai aur stdout/stderr do alag nalliyan hain.`,
  can:[`env, argv, cwd, pid aur memoryUsage ko kab dekhna hai, bata sakte ho.`, `Ek script me exit code, stdout/stderr alag karna aur Ctrl+C par saaf band karna likh sakte ho.`]},

{ i:7, slug:'buffer-binary-data', icon:'hash', title:'Buffer — binary data, Buffer.from(), .toString("hex"/"base64"/"utf8")',
  hook:`Tumhari **photo, PDF ya gaana** kya hai? Sirf **0 aur 1 ke bytes** ka dher. **Text** bhi andar se bytes hi hota hai. Socho **ek dabba (tiffin) jisme gine-chune khaane ke khaane**: har khaane ki ek **fix jagah**, aur dabba **bada ya chhota nahi hota**. **Buffer wahi dabba** hai — **fix size ka bytes ka dabba** jisme tum **raw data** rakhte ho: file ka tukda, network ka packet, image. Text se alag, **seedha bytes** ki duniya.`,
  points:[
    `**Buffer kya hai:** Node ka **bytes rakhne ka fix-size** object, jo **raw binary data** sambhalta hai. **Kyun chahiye:** file, network, image, encryption — sab bytes hain, aur normal string in sab ke liye theek nahi. Buffer [[Uint8Array]] ka hi **ek roop** hai (har item 0 se 255 ke beech ek byte), isliye [[typed array]] ke saare tareeke bhi chalte.`,
    `**[[Buffer.from()]] se banao:** teen tarah. **String se:** [[Buffer.from('Namaste')]] (default [[utf8]] me), **array se:** [[Buffer.from([72, 105])]], **doosre buffer se:** copy. Hex ya base64 text se banana ho to dusra argument do: [[Buffer.from('4869', 'hex')]]. Ye hi sabse zyada use hone wala tareeka hai.`,
    `**[[Buffer.alloc()]] vs [[Buffer.allocUnsafe()]]:** [[alloc(4)]] chaar bytes ka buffer **zero se bhara** deta — safe. [[allocUnsafe]] **tez** hai par andar **purana kachra data** ho sakta (kisi aur ka bacha hua). Use karo to **poora khud bharo**, aur bina bhare kabhi bahar mat bhejo. Shak ho to [[alloc]].`,
    `**[[toString()]] aur encodings:** buffer ko text banao: [[toString('utf8')]] (default, normal text), [[toString('hex')]] (har byte 2 akshar — debug aur hash dikhane ke liye), [[toString('base64')]] (bytes ko **safe text** banata — email, JSON me bhejne ke liye; size **lagbhag 33% badhta**). [[base64url]] me [[+]] [[/]] ki jagah [[-]] [[_]] hota aur [[=]] nahi — link/JWT me kaam aata.`,
    `**Bytes aur characters alag hain:** [[Hi]] = **2 bytes**. Par Hindi **[[नमस्ते]]**: [[.length]] **6** hai par **bytes 18** — UTF-8 me har Devanagari akshar **3 bytes** leta. Isliye file/network ka size **[[Buffer.byteLength(text)]]** se naapo, [[text.length]] se nahi. Emoji aur anya scripts me bhi yehi baat.`,
    `**Jodna aur naapna:** [[Buffer.concat([a, b])]] kai buffers ko **ek** bana deta hai. [[buf.length]] bytes ki sankhya. [[buf.equals(other)]] aur [[Buffer.compare(a, b)]] se tulna ([[===]] **object** compare karta, content nahi). Network/stream me data **tukdo me** aata, [[concat]] se jodte hain.`,
    `**[[subarray]] data ki copy nahi, jhalak hai:** [[buf.subarray(0, 2)]] **wahi memory** share karta. Usme badlav karoge to **original bhi badlega**. Alag copy chahiye to [[Buffer.from(buf)]] ya [[copy]]. Purana [[buf.slice()]] bhi aisa hi tha aur ab **chhodne laayak** maana jaata — [[subarray]] use karo (**verify karo**).`,
    `**Integer padhna/likhna aur endianness:** [[writeUInt32BE(258)]] se number bytes me likhte hain. **BE (big-endian)** me bada byte pehle: [[00 00 01 02]]. **LE (little-endian)** me ulta. Network protocol aur file formats me tay hota ki kaun sa. Galat order me padhoge to **galat number** aayega — wahi buffer [[readUInt32LE]] se padhne par [[33619968]] aata.`,
    `**Kab use, kab nahi:** file, network, crypto, image, protocol ke saath **zaroor**. Par **text** ke liye seedha string rakho, har jagah Buffer mat banao. **Bada** buffer memory kha jaata ([[external]]/[[arrayBuffers]] me ginta), isliye badi file ke liye **stream** (agle topics). Aur binary data ko [[toString('utf8')]] karoge to **kharab** ho jaayega.`
  ],
  code:{demo:false, src:`const b = Buffer.from('Namaste');                 // utf8 me
console.log(b);                                   // <Buffer 4e 61 6d 61 73 74 65>
console.log(b.toString('hex'));                   // 4e616d61737465
console.log(b.toString('base64'));                // TmFtYXN0ZQ==

const hi = 'नमस्ते';
console.log(hi.length, Buffer.byteLength(hi));    // 6 18   (akshar 6, bytes 18)

const a = Buffer.from('abcd');
a.subarray(0, 2)[0] = 90;                         // 90 = 'Z', share hoti memory
console.log(a.toString());                        // Zbcd

const n = Buffer.alloc(4);                        // zero se bhara
n.writeUInt32BE(258);
console.log(n, n.readUInt32LE(0));                // <Buffer 00 00 01 02> 33619968
console.log(Buffer.concat([Buffer.from('Ja'), Buffer.from('i')]).toString()); // Jai`, note:`Buffer.from, hex/base64 me badalna, bytes vs characters ka farak, subarray ki shared memory aur endianness — sab ek example me. Output Node 22 par check kiya hua hai.`},
  mistakes:[
    `**[[text.length]] ko bytes maan lena.** Hindi ya emoji me [[length]] aur bytes alag hote hain ([[नमस्ते]] = 6 akshar, 18 bytes). Size ke liye [[Buffer.byteLength]] use karo.`,
    `**[[subarray]] ko copy samajhna** ya **[[allocUnsafe]] ko bina bhare bhejna.** Pehle me original badal jaata, dusre me purana kachra data leak ho sakta. Copy ke liye [[Buffer.from(buf)]], safe ke liye [[alloc]].`],
  quiz:[
    {q:`"नमस्ते".length 6 hai to Buffer.byteLength 18 kyun hai?`, a:`.length JavaScript ke characters (code units) gintu hai, jabki Buffer bytes ginta hai. UTF-8 me har Devanagari akshar 3 bytes leta, isliye 6 x 3 = 18 bytes. File ya network ka size hamesha bytes me naapo.`},
    {q:`Buffer.alloc aur Buffer.allocUnsafe me kya farak hai, aur kab kaun sa?`, a:`alloc zero se bhara safe buffer deta hai. allocUnsafe tez hai par andar purana data ho sakta hai, isliye use poora khud bharna padta. Shak ho to alloc; sirf performance-critical jagah par aur poora bharkar allocUnsafe.`}],
  recap:`Buffer bytes ka fix-size dabba hai jo raw binary data sambhalta hai aur Uint8Array ka roop hai. Buffer.from se string, array ya buffer se banao, alloc safe hai. toString me utf8, hex, base64, base64url encodings hain. Bytes aur characters alag hote hain, size ke liye byteLength. concat, equals, subarray (shared memory) aur endianness yaad rakho, aur badi file ke liye stream use karo.`,
  can:[`Buffer.from se banakar hex, base64 aur utf8 me badal sakte ho aur bytes vs characters ka farak samjha sakte ho.`, `alloc vs allocUnsafe, subarray ki shared memory aur endianness ka dhyan rakhte hue binary data sambhal sakte ho.`]},
];
