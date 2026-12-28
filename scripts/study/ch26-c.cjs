// Stage 2.1 · Chapter c2-1-1 (Node.js Core) · topics 8-11
module.exports = [
{ i:8, slug:'streams-pipe-pipeline', icon:'activity', title:'Streams — readable, writable, transform, duplex, pipe, pipeline',
  hook:`Socho **paani ki tanki** se **chhat tak** paani chadhana hai. Ek tarika: **poori tanki ka paani ek baar me** bucket me bhar ke le jao (bahut bhaari, bucket toot jaaye). Dusra tarika: **paipe lagao** — paani **dheere-dheere beh kar** pahunchta rahe, kabhi poora ek jagah jama nahi. **Streams** wahi paipe hain. Maan lo tumhare paas **2 GB ki file** hai: [[fs.readFile]] usse **poori memory me** laayega (server **crash**). Stream usse **chhote tukdon (chunks)** me padhta aur **aage bhejta** jaata hai. Ye **memory bachata** hai aur **jaldi shuru** hota hai.`,
  points:[
    `**Stream kyun:** **bade data** (file, video, upload, network) ko **poora memory me laaye bina** tukdon me sambhalna. **Kaun sa kaam:** memory fixed rehti, chahe file 10 MB ho ya 10 GB. **Kab nahi:** chhoti file/JSON jo **poori ek saath** chahiye (jaise config) — wahan [[readFile]] simple hai.`,
    `**Chaar type:** (1) **Readable** — data **nikalta** hai (file padhna, [[req]] body). (2) **Writable** — data **leta** hai (file likhna, [[res]]). (3) **Duplex** — **dono** (network socket, TCP). (4) **Transform** — Duplex jo **beech me data badalta** hai (compress, encrypt, uppercase). Seedha yaad: **padho, likho, dono, badlo.**`,
    `**Chunk aur highWaterMark:** data **chunk** (aam taur par **Buffer**) me aata hai. Stream ka **andar ka bucket** ek **limit** tak bharta — usse **highWaterMark** kehte (file streams ka default aam taur par **64 KiB**, baaki ka **16 KiB** — **verify karo** apne Node version me). Bucket bhar gaya to **rukne ka signal** milta.`,
    `**File streams:** [[fs.createReadStream(path)]] padhne ke liye, [[fs.createWriteStream(path)]] likhne ke liye. **HTTP bhi stream:** server me **request** Readable hai aur **response** Writable. Isliye badi file ko seedha [[readStream.pipe(res)]] se bhej sakte ho bina memory bhare.`,
    `**Backpressure (dabaav):** agar **padhne wala tez** aur **likhne wala dheema** (jaise slow disk/network) to beech me data **jama** hone lagta. [[writable.write(chunk)]] jab **false** lautaye to matlab **"ruko, bucket full"**; phir **drain** event aane par dobara bhejo. Ye **safe speed** ka system hai. **Ignore** karoge to **memory phoolti** jayegi.`,
    `**pipe:** [[readable.pipe(writable)]] — **backpressure khud sambhalta**. Par **badi kamzori:** agar **beech me koi stream error** de de, to baaki streams **apne aap band nahi hote** (file handle **leak**). Isliye production me **sirf pipe** par bharosa mat karo.`,
    `**pipeline (sahi tarika):** [[const { pipeline } = require('stream/promises')]] — streams ko **jodta**, **error par sab ko destroy** karta (cleanup), aur **promise** deta ([[await]] kar sakte ho). Naya code **pipeline** se likho. Purana callback version [[require('stream').pipeline]] bhi hai.`,
    `**Transform banana:** [[new Transform({ transform(chunk, enc, cb) { cb(null, naya) } })]] — [[cb]] me **pehla argument error**, dusra **badla hua data**. Jaise gzip ke liye [[zlib.createGzip()]] ek ready Transform hai; **object mode** me chunk **JS object** ho sakta (Buffer nahi).`,
    `**Async iteration:** Readable par [[for await (const chunk of readable)]] chala sakte ho — **simple loop**, backpressure apne aap. **Web Streams** (browser jaisa [[ReadableStream]]) bhi Node me hain; interop ke liye [[Readable.fromWeb]] jaise helpers hain (**verify karo** version).`,
    `**Galtiyan:** (1) badi file par [[readFile]]. (2) **pipe** me error handler na lagana. (3) [[write()]] ka **return value ignore** karna. (4) **Transform me callback bhulna** (stream **atak** jaati). (5) Error ke baad **cleanup na karna.**`
  ],
  code:{demo:false, src:`const fs = require('fs');
const zlib = require('zlib');
const { Transform } = require('stream');
const { pipeline } = require('stream/promises');

const upper = new Transform({
  transform(chunk, enc, cb) { cb(null, chunk.toString().toUpperCase()); },
});

async function main() {
  // padho -> BADE AKSHAR -> gzip -> likho. Koi bhi step fail to sab saaf.
  await pipeline(fs.createReadStream('in.txt'), upper, zlib.createGzip(), fs.createWriteStream('out.txt.gz'));
  console.log(zlib.gunzipSync(fs.readFileSync('out.txt.gz')).toString().trim()); // NAMASTE COODLEY
  await pipeline(fs.createReadStream('missing.txt'), fs.createWriteStream('x.txt')).catch((e) => console.log(e.code)); // ENOENT
}
main();`, note:`in.txt me "namaste coodley" likha ho to pehla output NAMASTE COODLEY aata hai. Doosre pipeline me file hai hi nahi, to error ENOENT aata hai aur dono streams khud band ho jaate hain.`},
  mistakes:[
    `**Badi file ko [[readFile]] se** padhna. Poori file memory me aati hai aur server crash ho sakta hai. [[createReadStream]] aur [[pipeline]] use karo.`,
    `**Sirf [[pipe]]** lagana aur error handler bhool jana. Beech me error aaye to baaki streams khule rehte hain (leak). Naye code me [[stream/promises]] ka [[pipeline]] use karo.`],
  quiz:[
    {q:`Backpressure kya hota hai aur [[write()]] ka false return kya batata hai?`, a:`Jab **likhne wala** padhne wale se **dheema** ho to data jama hone lagta. [[write()]] **false** lautaye to matlab **bucket full, ruko**; **drain** event par dobara bhejo. [[pipe]] aur [[pipeline]] ye **khud sambhalte** hain.`},
    {q:`[[pipe]] ke bajay [[pipeline]] kyun behtar hai?`, a:`[[pipeline]] **error par saari streams ko destroy** karke cleanup karta hai aur **promise** deta hai. [[pipe]] akela error par baaki streams ko band nahi karta, to **file handle leak** ho sakta hai.`}],
  recap:`Stream bade data ko chhote chunks me sambhalta hai, isliye memory fixed rehti. Chaar type hain: Readable, Writable, Duplex, Transform. Backpressure se tez padhne wala dheeme likhne wale ko dabata nahi. Pipe backpressure sambhalta hai par error cleanup nahi karta; pipeline dono karta hai. Naya Transform banana, gzip jodna aur for await se padhna aata hai. Web Streams aur exact highWaterMark default apne Node version me verify karo.`,
  can:[`Badi file ko memory bhare bina padh, badal aur likh sakte ho (pipeline ke saath).`, `Readable, Writable, Duplex, Transform me fark aur backpressure ka matlab bata sakte ho.`]},

{ i:9, slug:'eventemitter', icon:'zap', title:'EventEmitter — .on(), .emit(), .once(), .removeListener(), .removeAllListeners()',
  hook:`Society ki **ghanti** socho. Jo bhi **sunna chahta** wo ghanti ke paas apna **naam likha parcha** chhod jaata ("bajne par mujhe bulana"). Ghanti bajti to **list ke sab log** ek-ek karke bulaye jaate. Ghanti ko **pata nahi** kaun-kaun sun raha, aur sunne walon ko **ghanti bajane wale se matlab nahi.** **EventEmitter** yahi hai: ek **event ka naam**, kuch **sunne wale (listeners)**, aur ek **emit** jo sab ko bulata. Node ke andar **bahut kuch isi par bana** hai (streams, http server, process).`,
  points:[
    `**EventEmitter kya hai:** [[require('events')]] ka class. **Ek object** jo **event ka naam** (string/symbol) ke saath **functions (listeners)** jama rakhta aur **emit** par chalata. **Kab:** jab **ek hissa doosre ko bina seedhe jode** khabar de (decoupling).`,
    `**[[.on(event, fn)]]:** listener **jodta** hai ([[addListener]] iska dusra naam). Ek event par **kai listeners** ho sakte; wo **jode gaye order** me chalte. **Kab:** jitni baar event aaye, utni baar chalana ho.`,
    `**[[.emit(event, ...args)]]:** event **bajata** hai. **Teen zaroori baatein:** (1) **synchronous** — saare listeners **turant, ek ke baad ek** chalte, tabhi [[emit]] wapas aata. (2) **Extra arguments** listeners ko milte. (3) **true** lautata agar kam se kam **ek listener** tha, warna **false**.`,
    `**[[.once(event, fn)]]:** **sirf ek baar** chalta, phir **khud hat jaata.** **Kab:** ek-baar ki baat (jaise "connection ready"). Naya Node ka [[events.once(emitter, name)]] **promise** deta jo event par resolve hota (**verify karo** version) — [[await]] ke saath achha.`,
    `**[[.removeListener]] / [[.off]]:** listener **hatata** hai. **Dhyan:** **wahi function reference** dena padta jo [[on]] me diya tha. **Naya arrow** likhoge to **hatega nahi.** Isliye hatane wale listener ko **naam wale function/variable** me rakho.`,
    `**[[.removeAllListeners([event])]]:** ek event ke (ya naam na do to **sab events** ke) listeners hata deta. **Savdhan:** **doosre ke jode listeners** bhi ud jaate — sirf **apne banaye emitter** par use karo, core objects par nahi.`,
    `**'error' event ka khaas niyam:** agar [[emit('error', err)]] hua aur **koi 'error' listener nahi**, to Node **err ko throw** kar deta — **process crash** ho sakta. Isliye **har emitter par 'error' listener** lagao.`,
    `**Memory leak warning:** ek event par **10 se zyada listeners** jude (default) to Node **warning** deta (**verify karo** — [[setMaxListeners]] se badal sakte). **Aam wajah:** loop/request ke andar [[on]] lagana aur **hatana bhool jaana.** Warning ko chhupao mat, **leak dhundho.**`,
    `**Apna emitter:** [[class Order extends EventEmitter]] — class ke andar [[this.emit('paid')]]. Extra tools: [[prependListener]] (listener **sabse aage**), [[listenerCount]], [[eventNames]]. **Kab nahi:** jahan **seedha function call** kaafi ho — har cheez ko event banana code **padhna mushkil** karta.`,
    `**Galtiyan:** (1) [[emit]] ko **async** samajhna. (2) **'error' listener bhulna.** (3) **Naya arrow function** [[off]] me dena. (4) Loop me [[on]] lagana bina hataye. (5) Listener ke andar **exception** — wo [[emit]] ke caller tak jaata (sync hai).`
  ],
  code:{demo:false, src:`const EventEmitter = require('events');

const bell = new EventEmitter();
const onRing = (who) => console.log('ring:', who);

bell.on('ring', onRing);
bell.once('ring', () => console.log('pehli baar hi'));

console.log(bell.emit('ring', 'Ravi'));  // ring: Ravi / pehli baar hi / true
console.log(bell.emit('ring', 'Sita'));  // ring: Sita / true
bell.off('ring', onRing);                // wahi function reference
console.log(bell.emit('ring', 'Amit'));  // false (koi listener nahi)

try { bell.emit('error', new Error('toot gaya')); }  // 'error' listener nahi
catch (e) { console.log('throw:', e.message); }      // throw: toot gaya`, note:`once wala listener pehli emit ke baad khud hat gaya, off ke baad koi listener bacha nahi to emit ne false diya. Bina listener ke 'error' emit karne par error throw hota hai.`},
  mistakes:[
    `**[[emit]] ko async** samajhna. Wo sab listeners ko turant aur ek ke baad ek chalata hai; ek listener dheema ho to poora [[emit]] ruka rehta hai.`,
    `**'error' listener na lagana.** Bina listener ke error throw hota hai aur process gir sakta hai. Har emitter par [[on('error', ...)]] lagao.`],
  quiz:[
    {q:`[[emit]] sync hai ya async, aur wo kya lautata hai?`, a:`**Synchronous** — saare listeners turant chalte. Wo **true** lautata agar kam se kam ek listener tha, warna **false**.`},
    {q:`[[removeListener]] ya [[off]] kabhi kabhi kaam kyun nahi karta?`, a:`Kyunki **wahi function reference** dena padta jo [[on]] me diya tha. Naya arrow function alag object hai, isliye wo nahi hatta.`}],
  recap:`EventEmitter event ka naam aur listeners ki list rakhta hai. on se jodte, once se ek baar, off ya removeListener se hatate (wahi function reference chahiye), removeAllListeners se sab hatate. emit synchronous hai aur true ya false lautata hai. Error event par listener na ho to throw hota hai. Das se zyada listeners par leak warning aati hai. Core ke streams, http aur process isi par bane hain.`,
  can:[`Apna EventEmitter class bana kar events emit aur sun sakte ho.`, `Error event, sync emit aur listener leak jaise jaal pehchan sakte ho.`]},

{ i:10, slug:'crypto-module', icon:'lock', title:'Crypto module — randomBytes, createHash, createHmac, createCipheriv',
  hook:`Teen alag cheez socho. **Muhar (seal)**: sandesh me ek pehchan, jo badla to pata chal jaaye. **Taala-chaabi**: sandesh **band** karo aur sirf chaabi wala **khole**. **Lottery ka parcha**: **kisi ko andaza na ho** aisa number. Crypto module me teeno ke **tayaar, jaanche hue** tools hain: **hash** (fingerprint), **HMAC** (chaabi wali muhar), **cipher** (taala), **randomBytes** (lottery). Sabse bada niyam: **khud ka crypto kabhi mat banao** — Node ke tools use karo.`,
  points:[
    `**randomBytes:** [[crypto.randomBytes(n)]] **n bytes** ka **surakshit random** deta (Buffer). **Kab:** token, salt, key, session id. **Math.random kabhi nahi:** wo **andaza lagane layak** hai, security ke liye **galat**. Ek UUID chahiye to [[crypto.randomUUID()]].`,
    `**createHash:** [[crypto.createHash('sha256').update(data).digest('hex')]] — data ka **fingerprint**. **Ek tarfa** hai (wapas data nahi milta) aur **same data = same hash**. **Kab:** file/data badla ya nahi jaanchna. **Hash encryption nahi hai.** **md5/sha1 security ke liye mat** use karo (kamzor); **sha256** aam pasand.`,
    `**Password ke liye sirf sha256 kaafi nahi:** tez hash se **hacker crore guess/second** laga sakta. Password ke liye **dheema aur salt wala** tarika: [[crypto.scrypt]] (Node me built-in), ya **bcrypt/argon2** (library). **Salt** = har user ka **alag random** hissa, taaki same password ka hash alag aaye.`,
    `**Hash compare karna:** [[crypto.timingSafeEqual(a, b)]] use karo (dono **Buffer, same length**). Normal [[===]] **kitni jaldi galat nikla** us se andaza dene deta (timing attack). Isliye secret/hash ka **compare** hamesha constant-time se.`,
    `**createHmac:** [[crypto.createHmac('sha256', secret).update(data).digest('hex')]] — **hash + gupt chaabi**. Chaabi ke bina **kisi aur** ka **same muhar banana mushkil**. **Kab:** **webhook signature** jaanchna (Razorpay/GitHub jaisi services sandesh ke saath muhar bhejti), API request ki pramaanikta.`,
    `**createCipheriv (encryption):** data ko **chaabi se band** karta jo **chaabi se hi khulta.** Aaj ka achha chunav **aes-256-gcm**: **key 32 bytes**, **IV 12 bytes** (har baar **naya random**, **kabhi repeat nahi**), aur **auth tag** (sandesh **chhede** to decrypt fail). Decrypt me [[createDecipheriv]] + [[setAuthTag]].`,
    `**Teen alag cheez:** **Encoding** (base64/hex) = sirf **roop badalna**, koi raaz nahi. **Hashing** = **ek tarfa fingerprint.** **Encryption** = **chaabi se band/khol.** Interview ka pasandida sawal. Hash ko "encrypt" kehna **galat** hai.`,
    `**Chaabi kahan rakhein:** code ya git me **kabhi nahi**. **Environment variable** ya **secret manager** (aage "dotenv" aur DevOps me). Chaabi **kho gayi** to **encrypted data wapas nahi** milega — **backup plan** socho.`,
    `**Galtiyan:** (1) password ko **sirf sha256/md5**. (2) **IV repeat** karna ya **fixed IV**. (3) Token ke liye **Math.random**. (4) **Khud ka encryption** banana. (5) Hash ko encryption maanna. (6) Secret ko [[===]] se compare karna.`
  ],
  code:{demo:false, src:`const crypto = require('crypto');

console.log(crypto.randomBytes(16).toString('hex').length);          // 32 (hex ke 2 akshar = 1 byte)
console.log(crypto.createHash('sha256').update('coodley').digest('hex').length); // 64
const sig = crypto.createHmac('sha256', 'secret').update('{"id":1}').digest('hex');
console.log(sig.length);                                             // 64

const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);     // aes-256-gcm
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const enc = Buffer.concat([c.update('gupt sandesh', 'utf8'), c.final()]);
const tag = c.getAuthTag();
const d = crypto.createDecipheriv('aes-256-gcm', key, iv);
d.setAuthTag(tag);
console.log(Buffer.concat([d.update(enc), d.final()]).toString());   // gupt sandesh

const salt = crypto.randomBytes(16), h = crypto.scryptSync('mypass', salt, 64);
console.log(crypto.timingSafeEqual(h, crypto.scryptSync('mypass', salt, 64))); // true`, note:`Har baar naya key aur iv random banta hai, isliye encrypted bytes alag aate hain, par decrypt sahi sandesh deta hai. Production me key env/secret manager se aati hai, scryptSync ki jagah async scrypt use karo.`},
  mistakes:[
    `**Password sirf [[sha256]] ya md5** se store karna. Tez hash par crore guess/second chalte hain. [[scrypt]], bcrypt ya argon2 use karo, salt ke saath.`,
    `**GCM me IV repeat** karna ya fixed IV rakhna. Same key ke saath IV dobara aaya to encryption toot jaati hai. Har encryption par naya random 12-byte IV banao aur ciphertext ke saath rakho.`],
  quiz:[
    {q:`Encoding, hashing aur encryption me fark?`, a:`**Encoding** (base64/hex) sirf roop badalta, koi raaz nahi. **Hashing** ek tarfa fingerprint (wapas nahi milta). **Encryption** chaabi se band karta aur chaabi se hi kholta.`},
    {q:`Webhook ki signature jaanchne ke liye kaun sa tool aur compare kaise?`, a:`[[createHmac]] se body ka HMAC banao (shared secret ke saath) aur bheje gaye signature se [[timingSafeEqual]] se compare karo.`}],
  recap:`randomBytes aur randomUUID surakshit random dete, Math.random security ke liye nahi. createHash ek tarfa fingerprint banata; password ke liye scrypt, bcrypt ya argon2 salt ke saath. createHmac chaabi wali muhar hai, webhook jaanchne me kaam aati. aes-256-gcm me 32-byte key, har baar naya 12-byte IV aur auth tag. Khud ka crypto mat banao, chaabi env ya secret manager me rakho.`,
  can:[`Secure token, hash, HMAC aur aes-256-gcm encryption Node me bana sakte ho.`, `Encoding, hashing aur encryption ka fark aur password sahi tarah store karna bata sakte ho.`]},

{ i:11, slug:'child-process', icon:'branch', title:'child_process — exec, execFile, spawn, fork — run other processes',
  hook:`Maan lo tum **dukaan ke malik** ho aur **ek kaam** (jaise photo ka size chhota karna) tumhe **nahi aata.** Tum **kaarigar ko bulate** ho: "ye le, kar ke de." Kaarigar **alag insaan**, uska **apna dimaag**; tum **intezaar ya apna kaam** kar sakte. Node me bhi **doosre program** (git, ffmpeg, python script, ya doosri Node file) ko **alag process** me chalane ke liye **child_process** hai. Chaar tarike hain: **exec, execFile, spawn, fork** — chaaron **kaarigar bulane ke alag andaaz.**`,
  points:[
    `**child_process kyun:** (1) **system ka koi command/tool** chalana (git, ffmpeg, python). (2) **Heavy kaam alag process me** taaki **main Node atke nahi.** **Kab nahi:** jo kaam **Node ke andar** ho sakta (library) — **bina zaroorat process mat** banao, mehnga hai.`,
    `**exec:** [[exec('ls -la', cb)]] — **shell** me **poora command string** chalata, **sara output ek saath buffer** me deta. **Kab:** **chhota command**, **chhota output**. **Khatra:** (1) **maxBuffer** (output badi to error), (2) **shell injection** — neeche dekho.`,
    `**execFile:** [[execFile('git', ['status'], cb)]] — **shell ke bina** seedha program chalata, **arguments array** me. **Kab:** **user se aaya data** argument me ho. **Kyun surakshit:** array ka har item **ek alag argument** — shell **koi extra command nahi** samajhta.`,
    `**spawn:** [[spawn('ffmpeg', ['-i', 'a.mp4'])]] — **stream** deta ([[stdout]], [[stderr]] **data** events). **Kab:** **bada ya lamba output**, live log, jo program **der tak chale.** Buffer nahi bharta, isliye **memory safe.**`,
    `**fork:** [[fork('worker.js')]] — **sirf Node file** ko **naye Node process** me chalata aur **parent-child ka IPC channel** banata. **[[child.send(msg)]]** aur **[[process.send(msg)]]** se **message** aate-jaate, dono taraf [[on('message')]]. **Kab:** **Node ka alag kaam**, process-level alag memory chahiye.`,
    `**Shell injection (sabse bada khatra):** [[exec('ls ' + userInput)]] me user ne [[; rm -rf /]] jaisa kuch daal diya to **wo bhi chalega.** **Sahi:** [[execFile('ls', [userInput])]] — **user data kabhi shell command me jod kar mat** chalao.`,
    `**Exit code aur signal:** process khatam hone par **[[close]]/[[exit]]** event me **code** milta. **0 = sab theek**, **non-zero = gadbad**. Mara gaya to **signal** (jaise [[SIGTERM]]) milta. **Code check** karna zaroori — chup chaap fail ho sakta.`,
    `**Sync variants:** [[execSync]], [[spawnSync]], [[execFileSync]] — **result tak Node ruka rehta** (event loop block). **Kab:** **chhoti script/build tools** me theek. **Server me kabhi nahi** — sab users atak jaate.`,
    `**Worker threads se fark:** child_process = **alag process** (alag memory, **mehnga**, kisi bhi bhasha ka program chala sakta). Worker threads (aage) = **same process me thread**, **halka**, sirf JS ka CPU kaam. **Galtiyan:** (1) user input [[exec]] me. (2) **error/exit code ignore.** (3) badi output [[exec]] me. (4) server me **sync** version. (5) **zombie process** — child ko band karna bhool jaana.`
  ],
  code:{demo:false, src:`const { execFile, spawn, fork } = require('child_process');

if (process.argv[2] === 'child') {                    // yahi file child bhi hai
  process.on('message', (m) => { process.send({ sum: m.a + m.b }); process.exit(0); });
  return;
}

execFile('node', ['-v'], (err, out) => console.log('execFile:', out.trim().startsWith('v'))); // true

const p = spawn('node', ['-e', 'console.log("line1");console.error("oops");process.exit(3)']);
p.stdout.on('data', (d) => console.log('out:', d.toString().trim()));  // out: line1
p.stderr.on('data', (d) => console.log('err:', d.toString().trim()));  // err: oops
p.on('close', (code, sig) => console.log('exit', code, sig));          // exit 3 null

const ch = fork(__filename, ['child']);
ch.on('message', (m) => console.log('parent got', m));                 // parent got { sum: 5 }
ch.send({ a: 2, b: 3 });`, note:`execFile arguments array leta hai (shell nahi). spawn stdout/stderr ko stream karta hai aur exit code 3 close event me milta hai. fork ke saath parent aur child message se baat karte hain. Output ki lines ka order alag chal sakta hai.`},
  mistakes:[
    `**User input ko [[exec]] me jod dena.** Shell command string ko jaisa hai waisa chalata hai, to attacker extra command chala sakta hai. [[execFile]] ya [[spawn]] me arguments array do.`,
    `**Badi output ke liye [[exec]]** ya server me [[execSync]] use karna. Output maxBuffer paar kare to error aata hai aur sync version poore Node ko rok deta hai. [[spawn]] aur async version use karo.`],
  quiz:[
    {q:`[[exec]] aur [[execFile]] me security ke hisaab se kya fark?`, a:`[[exec]] **shell** me poori string chalata, isliye **injection** ka khatra. [[execFile]] **shell ke bina** program chalata aur arguments **array** me leta, isliye user input safe rehta.`},
    {q:`[[fork]] baaki teeno se kaise alag hai?`, a:`[[fork]] **sirf Node file** naye Node process me chalata aur parent-child ke beech **IPC channel** banata, jisse [[send]] aur [[message]] event se **messages** jaate-aate hain.`}],
  recap:`child_process se doosre programs alag process me chalte hain. exec shell me chhota command chalata aur output buffer karta, injection ka khatra. execFile shell ke bina arguments array ke saath safe hai. spawn stream deta, bade ya lambe output ke liye. fork Node file chalata aur message se baat karne deta. Sync versions Node ko rok dete, server me nahi. Exit code check karo; JS ka CPU kaam worker threads me.`,
  can:[`exec, execFile, spawn aur fork me sahi tarika chun sakte ho.`, `Shell injection pehchan kar execFile se safe version likh sakte ho.`]},
];
