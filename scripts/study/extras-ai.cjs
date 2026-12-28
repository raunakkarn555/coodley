// Extra depth for Stage 2.1 · Chapter 1 (Node.js Core) · topics 4-7 (keyed by slug)
module.exports = {
'es-modules-in-node': {
  deep:[
    ['Do module system kyun hain', `**CommonJS** Node ke shuru se tha, jab JavaScript me module ka koi **official** tareeka tha hi nahi. **ES Modules** baad me bhasha ka **standard** bane aur browser bhi wahi chalata hai. Isliye naya code aam taur par **ESM** me likha jata hai, par **purane packages CommonJS** me hain. Dono ka **mel** samajhna isi liye zaroori hai.`],
    ['Static vs dynamic', `[[import]] statement **file chalne se pehle** padha jata hai, isliye tools (bundler, editor) pehle hi dekh lete ki kaun kya mangta hai. [[require()]] ek **function** hai, kahin bhi bula sakte ho. ESM me wahi kaam ka tareeka **dynamic [[import()]]** hai, jo **promise** deta hai. Jab **shart ke hisaab se** load karna ho, tab wahi use karo.`]],
  compare:{title:'CommonJS vs ES Modules', head:['Pehlu','CommonJS','ES Modules'], rows:[
    ['Syntax','require / module.exports','import / export'],
    ['Load hota hai','Chalte waqt, sync','Pehle parse, async'],
    ['Top-level await','Nahi','Haan'],
    ['__dirname','Milta hai','Nahi, import.meta use karo']]},
  before:[['commonjs-require-module-exports','Pehle CommonJS samjho, tabhi farak dikhega.'],['es-modules','Browser me ESM ka mool vichaar.']],
  after:[['node-built-in-modules','Built-in modules ko node: prefix ke saath import karna.'],['dotenv-env-files','ESM me .env aur import ka kram.']] },

'node-built-in-modules': {
  deep:[
    ['Node ke saath "batteries included"', `Bahut kaam ke liye tumhe **npm se kuch install** nahi karna padta. File, path, OS jaankari, HTTP server, hashing, compression, sab **Node me hi** hai. Isse **dependencies kam** rehti, aur **security risk bhi kam**. Pehle dekho ki built-in kaam kar raha hai ya nahi, phir package lo.`],
    ['Teen tarah ke API', `Kai modules me **teen versions** milte: **callback** (purana), **promise** ([[fs/promises]]), aur **sync**. Server me **promise wala** use karo, kyunki **sync wala event loop rok deta** hai. Sync sirf **startup script ya chhote CLI** me thik hai.`]],
  compare:{title:'fs ke teen tarike', head:['Pehlu','Callback','Promise','Sync'], rows:[
    ['Naam','fs.readFile','fs.promises.readFile','fs.readFileSync'],
    ['Event loop','Nahi rokta','Nahi rokta','Rok deta hai'],
    ['Error','Callback ka pehla argument','try/catch + await','try/catch'],
    ['Kab','Purana code','Naya server code','Startup, chhote scripts']]},
  before:[['commonjs-require-module-exports','require se module kaise aate, wo pehle.'],['es-modules-in-node','import se bhi wahi built-ins aate.']],
  after:[['process-object','process global object, bina import ke.'],['streams-pipe-pipeline','fs aur zlib ko streams se jodna.']] },

'process-object': {
  deep:[
    ['process = tumhara chalta hua program', `Node me jab tum [[node app.js]] chalate ho, ek **OS process** banta hai. [[process]] us **chalte hue program ka aaina** hai: kaun se arguments mile, kaun si settings (env) mili, kitni memory li. Isliye wo **global** hai aur import nahi karna padta.`],
    ['Exit code ka matlab', `**Exit code 0** = sab theek. **Koi bhi aur number** = gadbad. CI tools aur Docker isi code se jaante ki **kaam fail hua ya nahi**. Isliye error par [[process.exit(1)]] (ya [[process.exitCode = 1]]) karna **sirf print karne** se zyada zaroori hai.`]],
  compare:{title:'process.exit() vs process.exitCode', head:['Pehlu','process.exit(code)','process.exitCode = code'], rows:[
    ['Kab band hota','Turant','Baaki kaam khatam hone par'],
    ['Pending kaam','Beech me kat sakta (log, response)','Pura hone deta hai'],
    ['Kab use','Fatal error, turant rukna','Zyadatar sahi tareeka'],
    ['Graceful shutdown','Thik nahi','Jodi me behtar']]},
  before:[['node-built-in-modules','Built-ins me process ka sathi: os module.'],['commonjs-require-module-exports','Module wrapper aur argv ka sambandh.']],
  after:[['dotenv-env-files','process.env me .env file ki values kaise aati.'],['cluster-module','Kai processes, har ka apna pid aur signals.']] },

'buffer-binary-data': {
  deep:[
    ['Computer sirf bytes jaanta hai', `File, network, image, sab ke andar **bytes** hote. **Text bhi bytes** hi hai, bas ek **encoding** ke saath (jaise UTF-8). JavaScript ke string type me ye bytes seedhe nahi aate, isliye Node ne **Buffer** diya: **bytes ka dabba**. Jab bhi **binary data** chhuna ho, Buffer aata hai.`],
    ['Copy aur view ka farak', `[[Buffer.from(buf)]] **nayi copy** banata hai. [[buf.subarray()]] **wahi memory ka hissa** dikhata hai, copy nahi. Ek me badlav dusre me dikhta hai. Ye **tez** hai par **dhyan se** use karo, warna **anjaane me data badal jata**.`]],
  compare:{title:'Buffer.alloc vs allocUnsafe vs from', head:['Pehlu','alloc(n)','allocUnsafe(n)','from(data)'], rows:[
    ['Memory saaf?','Haan, zero se bhari','Nahi, purana kachra ho sakta','Data se bhari'],
    ['Tez?','Thoda dhima','Sabse tez','Data par nirbhar'],
    ['Surakshit?','Haan','Sirf turant poora bharo','Haan'],
    ['Kab','Aam taur par','Performance wale khaas case','Existing data se']]},
  before:[['json','Text data ka format, jo bytes ki tarah bhi bheja jata.'],['node-built-in-modules','buffer ek built-in module hai.']],
  after:[['streams-pipe-pipeline','Streams me chunks Buffer hi hote.'],['crypto-module','Hash aur random bytes Buffer me aate.']] },
};
