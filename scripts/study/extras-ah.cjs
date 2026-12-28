// Extra depth for Stage 2.1 · Chapter 1 (Node.js Core) · topics 0-3 (keyed by slug)
module.exports = {
'what-is-nodejs-v8-libuv': {
  deep:[
    ['Runtime ka matlab', `Browser me JavaScript **browser ke andar** chalti hai aur use **DOM, window, fetch** jaise tools milte. Node me wahi V8 engine **tumhare computer par** chalta hai aur use **fs, http, process** jaise tools milte. **Bhasha wahi, mahaul alag.** Isliye ek hi JS seekh kar **frontend aur backend dono** likh sakte ho.`],
    ['Blocking vs non-blocking, asli farak', `Blocking code me **line 5 ke bina line 6 nahi chalti**, aur wo line 5 file ka intezaar kar rahi ho to **poora server ruka.** Non-blocking me tum **kaam shuru karke callback/promise de dete ho.** Server **tab tak dusre log sambhalta** hai. Isi wajah se **[[fs.readFileSync]] server ke request-handler me** nahi, sirf startup par thik hai.`]],
  compare:{title:'Browser JS vs Node.js', head:['Pehlu','Browser JS','Node.js'], rows:[
    ['Engine','V8, SpiderMonkey, JavaScriptCore','V8'],
    ['DOM / window','Hai','Nahi'],
    ['File system / process','Nahi (security)','Hai (fs, process)'],
    ['Kaam','Page ko interactive banana','Server, tools, scripts']]},
  before:[['callbacks','Callback ka vichaar Node ke non-blocking I/O ki neev hai.'],['promises','Async jawab ko sambhalne ka tareeka.']],
  after:[['node-event-loop-phases','Event loop ke chhe phases ki detail.'],['express-app-setup-listen-port','Node par asli web server aur API.']] },

'node-event-loop-phases': {
  deep:[
    ['Poll phase ka intezaar', `Poll phase me agar **koi I/O event ready nahi** hai, to loop **sochta** hai: "check ya timers me kaam pending hai?" Hai to **aage badh jaata**. Nahi hai to **thodi der ruk kar naye I/O ka intezaar** karta hai. Ye wait **CPU nahi khaata**, OS se sone jaisa hai.`],
    ['Thread pool bhar jaaye to', `Maan lo tumne **ek saath 8 [[crypto.pbkdf2]]** chalaye aur pool me **4 threads** hain. **Pehle 4 chalenge, baaki 4 line me.** Isliye bhaari crypto/fs load me **response time kabhi-kabhi badh jaata**. Pool badhane se pehle **naapo** ki asli dikkat yahi hai ya nahi.`]],
  compare:{title:'Event loop ke phases ek nazar me', head:['Phase','Kya chalta hai','Kaun lagata'], rows:[
    ['timers','setTimeout, setInterval','Tum'],
    ['poll','Naye I/O callbacks','Tum (fs, network)'],
    ['check','setImmediate','Tum'],
    ['close callbacks','close events','Tum / Node']]},
  before:[['event-loop','JS ka event loop browser me pehle samjha tha.'],['macrotasks-vs-microtasks','Macro aur micro ki base.']],
  after:[['nexttick-setimmediate-settimeout-promise-order','Order ka exact khel.'],['worker-threads','CPU-bound kaam ka ilaaj.']] },

'nexttick-setimmediate-settimeout-promise-order': {
  deep:[
    ['Interview me jawab ka dhaancha', `Pehle bolo: "**sync code pehle**." Phir: "**nextTick queue, phir promise microtasks.**" Phir: "**event loop me timers aur check phase.** Main module me **setTimeout(0) aur setImmediate ka order pakka nahi**, par I/O callback ke andar **setImmediate pehle.**" Ye 4 line sunkar interviewer ko pata chal jaata ki tumne **sirf rata nahi**.`],
    ['Kab kaun sa chuno', `**Turant, isi operation ke baad** chalana ho (aur promise kaam na kare) to nextTick, par **kam**. **Loop ko saans lene do** aur baad me chalao to **setImmediate**. **Promise-style** kaam ke liye [[queueMicrotask]]. Zyadatar apps me **async/await** hi kaafi hai; ye teeno **sirf khaas jagah** kaam aate.`]],
  compare:{title:'Kaun kab chalta hai', head:['Kya','Kab chalta','Pakka order?'], rows:[
    ['Sync code','Sabse pehle','Haan'],
    ['process.nextTick','Sync ke turant baad','Haan'],
    ['Promise.then','nextTick ke baad','Haan'],
    ['setTimeout(0) / setImmediate','Event loop phases me','Main module me nahi, I/O ke andar immediate pehle']]},
  before:[['node-event-loop-phases','Phases pata hon to order samajhna aasaan.'],['macrotasks-vs-microtasks','Browser ka macro/micro order.']],
  after:[['commonjs-require-module-exports','Ab modules ka system.'],['express-error-handling-middleware','Async middleware aur error handling me ye kaam aata.']] },

'commonjs-require-module-exports': {
  deep:[
    ['Wrapper function ka raaz', `Node tumhari file ko **ek function me lapet kar** chalata hai, jiske parameters hain [[exports, require, module, __filename, __dirname]]. Isi liye **[[var]] se bana naam bhi file ke bahar leak nahi** hota, aur **top-level [[return]] bhi** kaam kar jaata hai. Ye global nahi, **har file ko apna copy** milta.`],
    ['Cache ka asar', `[[require('./counter')]] **do jagah se** karoge to **ek hi object** milega. Isse **singleton jaisa** kaam (jaise ek hi database connection) free me mil jaata. Par agar tumhe **taaza copy** chahiye to **function export karo aur har baar call karo**, ya [[delete require.cache[...]]] (testing ke alawa kam use).`]],
  compare:{title:'CommonJS vs ES Modules', head:['Pehlu','CommonJS','ES Modules'], rows:[
    ['Syntax','require / module.exports','import / export'],
    ['Loading','Synchronous','Asynchronous'],
    ['__dirname','Hai','Nahi (alag tareeka)'],
    ['Extension/config','.js / .cjs','.mjs ya package.json type module']]},
  before:[['npm-package-json','package.json me main field aur type ki neev.'],['closures','Module ke private variables closure jaise kaam karte.']],
  after:[['es-modules-in-node','Node me import/export ka naya tareeka.'],['node-built-in-modules','Built-in modules ko require karna.']] },
};
