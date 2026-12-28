// Stage 2.1 · Chapter c2-1-3 (Node.js Production Skills) · topics 0-6
module.exports = [
{ i:0, slug:'node-errors-unhandled-rejection', icon:'warn', title:'Error handling — operational vs bug, uncaughtException, unhandledRejection',
  hook:`Gaadi me punchar aur engine fail alag cheezein hain: punchar badal kar chal sakte ho, engine toote to rukna hi padta hai.`,
  points:[
    `**Operational error:** expected (galat input, DB down). Sambhalo aur saaf jawab do.`,
    `**Programmer error:** code ka bug. Chhupao mat, theek karo.`,
    `**Custom error class** me [[status]] jaisi jankari rakho.`,
    `**[[Error]] ka [[cause]]** se asli wajah saath bhejo.`,
    `**[[unhandledRejection]]:** jis Promise ko kisi ne catch nahi kiya; default me process gir jaata hai.`,
    `**[[uncaughtException]]** ke baad state bharose ki nahi: **log karo aur exit**.`,
    `**Dobara chalu** process manager ya container karega.`,
    `**EventEmitter/stream ka [[error]] event** zaroor suno.`],
  code:{demo:false, src:`// errors.mjs
class AppError extends Error {
  constructor(message, status, options) {
    super(message, options);
    this.name = 'AppError';
    this.status = status;
  }
}

process.on('uncaughtException', (err) => {
  console.error('FATAL:', err.message);
  process.exit(1);
});

function parseAge(text) {
  try {
    const data = JSON.parse(text);
    return data.age;
  } catch (err) {
    throw new AppError('Galat input', 400, { cause: err });
  }
}

try {
  parseAge('{bad');
} catch (err) {
  if (err instanceof AppError) console.log(err.status, err.message, '| wajah:', err.cause.name);
  else throw err;
}

Promise.reject(new Error('kisi ne catch nahi kiya'));`, note:`Aakhri line jaan-boojh kar hai: Node ise uncaughtException handler tak pahunchata hai aur process exit 1 se band hota hai.`},
  mistakes:[
    `Khaali [[catch {}]] se error nigal jaana.`,
    `uncaughtException ke baad process ko chalta rehne dena.`],
  quiz:[
    {q:`DB ka connection timeout kaunsi error?`, a:`**Operational**.`},
    {q:`[[cause]] kyun?`, a:`Naya message dete hue **asli error** bachaane ke liye.`}],
  recap:`Expected errors sambhalo, bug theek karo, fatal par log karke exit.`,
  can:[`Custom error bana sakte ho.`, `Process level errors ka sahi ilaaj kar sakte ho.`]},

{ i:1, slug:'node-debugging-inspect', icon:'search', title:'Debugging — --inspect, breakpoints aur VS Code',
  hook:`Jasoos har jagah "yahan kya hua" chillata nahi; wo ghadi rok kar ek-ek cheez dekhta hai. Debugger wahi ghadi rokta hai.`,
  points:[
    `**[[console.log]]** theek hai, par bade bug ke liye debugger tez hai.`,
    `**[[node --inspect-brk app.js]]:** pehli line par rukta hai.`,
    `**Chrome me [[chrome://inspect]]** se jud jao.`,
    `**VS Code:** JavaScript Debug Terminal me script chalao, breakpoint lagao.`,
    `**[[debugger;]]** likhne se wahin rukta hai.`,
    `**Step over / into / out** se chalo; **watch** me variables dekho.`,
    `**Stack trace** ko upar se padho: apni pehli file wali line dhoondo.`,
    `**Inspector port** ko public network par kabhi mat kholo.`],
  code:{demo:false, src:`// bug.js
function total(items) {
  let sum = 0;
  for (let i = 0; i <= items.length; i++) {   // bug: <= hona nahi chahiye
    debugger;
    sum += items[i]?.price;
  }
  return sum;
}
console.log(total([{ price: 10 }, { price: 20 }]));

// Terminal:  node --inspect-brk bug.js
// Output NaN kyun? i = 2 par items[i] dekho.`, note:`[[debugger]] line bina debugger jude kuch nahi karti, par commit se pehle hata do.`},
  mistakes:[
    `Production server par [[--inspect]] khula chhodna.`,
    `Stack trace bina padhe andaza lagana.`],
  quiz:[
    {q:`[[--inspect-brk]] aur [[--inspect]] me fark?`, a:`[[brk]] **pehli line par rukta** hai.`},
    {q:`NaN kahan se aaya?`, a:`[[items[2]]] undefined tha, [[sum + undefined]] = NaN.`}],
  recap:`Inspector, breakpoint, step, watch, stack trace.`,
  can:[`Breakpoint laga kar bug dhoondh sakte ho.`, `Stack trace se file aur line nikaal sakte ho.`]},

{ i:2, slug:'node-test-runner', icon:'check', title:'Node ka built-in test runner — node:test aur assert',
  hook:`Khaana parosne se pehle chakh lete ho. Test wahi chakhna hai, har badlav ke baad apne aap.`,
  points:[
    `**[[node:test]]** aur [[node:assert/strict]]: bina install.`,
    `**Chalana:** [[node --test]].`,
    `**File naam** [[*.test.js]] / [[.mjs]].`,
    `**[[test]], [[describe]], [[beforeEach]]** milte hain.`,
    `**[[assert.equal]], [[deepEqual]], [[rejects]], [[throws]].**`,
    `**[[--watch]]** ke saath bhi chalta hai.`,
    `**Jest / Vitest** me zyada suvidha hai; bade project me wo bhi theek.`,
    `**Error wale case** bhi test karo, sirf khushi wala raasta nahi.`],
  code:{demo:false, src:`// price.test.mjs
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

const discount = (price, percent) => {
  if (percent < 0 || percent > 100) throw new RangeError('galat percent');
  return price - (price * percent) / 100;
};

describe('discount', () => {
  test('10% ghatata hai', () => {
    assert.equal(discount(200, 10), 180);
  });
  test('galat percent par error', () => {
    assert.throws(() => discount(200, 150), RangeError);
  });
});

// Terminal:  node --test`, note:`Fail hone par runner non-zero exit code deta hai, isliye CI khud ruk jaata hai.`},
  mistakes:[
    `Async test me [[await]] bhoolna.`,
    `Tests ka ek doosre par nirbhar hona.`],
  quiz:[
    {q:`[[strict]] assert me [[equal]] kaise compare karta hai?`, a:`**Strict** (Object.is jaisa), type badle bina.`},
    {q:`Objects compare karne ko?`, a:`[[deepEqual]].`}],
  recap:`node --test, assert/strict, error cases bhi.`,
  can:[`Bina library ke unit test likh sakte ho.`, `CI me test chala sakte ho.`]},

{ i:3, slug:'node-graceful-shutdown', icon:'ban', title:'Graceful shutdown — SIGTERM, server.close aur cleanup',
  hook:`Dukaan band karte waqt andar baithe grahak ko dhakka nahi dete: naya entry band, purana kaam poora, phir shutter.`,
  points:[
    `**Deploy/restart** par process ko [[SIGTERM]] milta hai; [[Ctrl+C]] se [[SIGINT]].`,
    `**[[server.close()]]:** naye connection band, chalu requests poori.`,
    `**Phir DB, queue** band karo.`,
    `**Time limit** rakho; atak jaye to zabardasti exit.`,
    `**[[timer.unref()]]** taaki timer process ko zinda na rakhe.`,
    `**Health check** ko pehle "not ready" bolo (load balancer ke liye).`,
    `**[[SIGKILL]]** ko pakda nahi ja sakta.`,
    `**Docker** me [[CMD]] ko exec form me likho taaki signal node tak pahunche.`],
  code:{demo:false, src:`// shutdown.mjs
import http from 'node:http';

const server = http.createServer((req, res) => {
  setTimeout(() => res.end('ho gaya'), 2000);   // dheema kaam
});
server.listen(3000, () => console.log('PID', process.pid));

function band(signal) {
  console.log(signal + ': naye request band');
  server.close(async () => {
    // yahan db.end(), queue.close() aadi
    console.log('sab band');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}

process.once('SIGTERM', () => band('SIGTERM'));
process.once('SIGINT', () => band('SIGINT'));

// Try: request bhejo, phir turant Ctrl+C`, note:`Chalu request ko jawab milta hai, uske baad hi process band hota hai.`},
  mistakes:[
    `Signal pakad kar turant [[process.exit()]].`,
    `Time limit na rakhna.`],
  quiz:[
    {q:`[[server.close()]] chalu request ka kya karta hai?`, a:`Unhe **poora hone deta** hai.`},
    {q:`Kaunsa signal pakda nahi ja sakta?`, a:`[[SIGKILL]].`}],
  recap:`SIGTERM suno, close, cleanup, time limit.`,
  can:[`Bina request giraaye server band kar sakte ho.`, `Cleanup ka kram tay kar sakte ho.`]},

{ i:4, slug:'node-performance-memory-profiling', icon:'trend', title:'Performance aur memory leak — event loop block, profiling',
  hook:`Ek hi billing counter par koi 500 sikke ginne baith jaye to poori line ruk jaati hai. Node ka main thread wahi counter hai.`,
  points:[
    `**CPU wala lamba kaam** event loop rokta hai; worker thread ya queue me bhejo.`,
    `**Sync functions** (bada [[JSON.parse]], [[readFileSync]]) bhi rokte hain.`,
    `**Maapo, andaza mat lagao:** [[performance.now()]], load test ([[autocannon]]).`,
    `**CPU profile:** [[node --cpu-prof app.js]], file DevTools me kholo.`,
    `**Memory leak:** memory badhti jaye aur neeche na aaye.`,
    `**Aam wajah:** bina limit wala cache, na hataye listeners, global array.`,
    `**Heap snapshot** do baar lekar tulna karo.`,
    `**Bade data** ko streams se chalao.`],
  code:{demo:false, src:`// block.mjs
let pichhla = performance.now();
const t = setInterval(() => {
  const ab = performance.now();
  console.log('tick, der:', Math.round(ab - pichhla - 100), 'ms');
  pichhla = ab;
}, 100);

setTimeout(() => {
  const shuru = performance.now();
  while (performance.now() - shuru < 1000) {}   // main thread jaam
}, 250);

setTimeout(() => {
  clearInterval(t);
  console.log('heap MB:', Math.round(process.memoryUsage().heapUsed / 1e6));
}, 1700);`, note:`Ek tick lagbhag 900ms late aata hai: yahi event loop block hai.`},
  mistakes:[
    `Request handler me bhaari loop chalana.`,
    `Bina naape optimisation karna.`],
  quiz:[
    {q:`Ek request me 2 second ka loop ho to baaki users?`, a:`Sab **ruk** jaate hain.`},
    {q:`Cache se leak kab?`, a:`Jab uski **size ya umar ki seema** na ho.`}],
  recap:`Loop block mat karo, naapo, profile lo, cache ko seema do.`,
  can:[`Event loop block pehchan sakte ho.`, `Memory leak ki jaanch shuru kar sakte ho.`]},

{ i:5, slug:'node-async-local-storage', icon:'layers', title:'AsyncLocalStorage — har request ka apna context',
  hook:`Hospital me har mareez ki file uske saath chalti hai; har doctor ko naam dobara nahi poochhna padta. Request ID bhi aise hi saath chal sakta hai.`,
  points:[
    `**Samasya:** request ID har function me pass karna padta hai.`,
    `**[[AsyncLocalStorage]]** ([[node:async_hooks]]) async chain me data saath rakhta hai.`,
    `**[[als.run(store, fn)]]** se shuru.`,
    `**[[als.getStore()]]** kahin bhi.`,
    `**Do requests ka data mix nahi hota.**`,
    `**Kaam:** request ID, logging, tenant, user.`,
    `**Sab kuch isme mat bharo**; chhupi dependency ban jaati hai.`,
    `Express me ek middleware [[als.run(..., next)]] kar deta hai.`],
  code:{demo:false, src:`// context.mjs
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import { setTimeout as ruko } from 'node:timers/promises';

const als = new AsyncLocalStorage();
const log = (msg) => console.log('[' + als.getStore().id + ']', msg);

async function saveOrder(item) {
  await ruko(Math.random() * 20);
  log('saved ' + item);          // id pass nahi kiya
}

const handle = (item) =>
  als.run({ id: randomUUID().slice(0, 8) }, async () => {
    log('aaya ' + item);
    await saveOrder(item);
  });

await Promise.all([handle('chai'), handle('samosa')]);`, note:`Lines aage-peeche aa sakti hain, par har item ke saath uska apna ID rehta hai.`},
  mistakes:[
    `Global variable me current request rakhna; requests aapas me takraati hain.`,
    `[[run]] ke bahar [[getStore()]] ko hamesha maujood maan lena.`],
  quiz:[
    {q:`Global variable se request context kyun galat?`, a:`Ek saath kai requests use **overwrite** karti hain.`},
    {q:`Data kaise padhte ho?`, a:`[[als.getStore()]].`}],
  recap:`run se context, getStore se padho, request ID ke liye behtareen.`,
  can:[`Request-wise logging bana sakte ho.`, `Kab iski zaroorat hai, bata sakte ho.`]},

{ i:6, slug:'node-security-supply-chain', icon:'lock', title:'Node security — packages, secrets aur permission model',
  hook:`Ghar me har anjaan ko chaabi nahi dete. Har npm package tumhare program ke andar aakar lagbhag wahi kar sakta hai jo tum.`,
  points:[
    `**Kam dependencies**, maintained aur jaani-pehchani.`,
    `**Naam dhyan se:** milte-julte naam wale fake packages hote hain.`,
    `**Lockfile + [[npm ci]]**, [[npm audit]] niyam se.`,
    `**Install scripts** code chala sakti hain; shaq ho to [[--ignore-scripts]].`,
    `**Secrets** env me, git aur logs me kabhi nahi.`,
    `**Root user** se server mat chalao.`,
    `**Permission model:** [[--permission]] se file aur child process par rok (naye versions; docs dekho).`,
    `**Node ko update** rakho; security releases aati hain.`],
  code:{demo:false, src:`npm audit
npm outdated
npm ci --ignore-scripts

# sirf is folder ko padhne ki ijazat
echo "console.log(require('node:fs').readFileSync('/etc/hostname','utf8'))" > peek.js
node --permission --allow-fs-read="$PWD" peek.js   # ERR_ACCESS_DENIED

node --env-file=.env server.js`, note:`Permission model extra suraksha hai, poora sandbox nahi.`},
  mistakes:[
    `[[.env]] ko git me commit karna.`,
    `[[npm audit fix --force]] bina padhe chalana; major version badal sakta hai.`],
  quiz:[
    {q:`Lockfile suraksha me kaise madad karta hai?`, a:`**Wahi versions** install hote hain jo jaanche the.`},
    {q:`Secret galti se push ho jaye to?`, a:`Turant **rotate** karo; sirf delete kaafi nahi.`}],
  recap:`Kam aur bharose ke packages, lockfile, audit, secrets bahar, kam permission.`,
  can:[`Project ki dependency hygiene rakh sakte ho.`, `Permission flag aazma sakte ho.`]},
];
