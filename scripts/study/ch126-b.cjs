// Stage 9.1 · Chapter c9-1-2 Calling LLM APIs from Node.js & React · topics 5-9
const NOTE = 'Asli maine (Node 22, fetch, zod, react/react-dom renderToString, sab 127.0.0.1 par): mera apna MOCK LLM server (node http; ek hi tarah ka JSON aur SSE jawab, koi vendor ki API nahi), usse plain fetch call, galat key par 401, SSE parse (7-byte chunks par), AbortController se rok, 429 par exponential backoff, timeout, zod validation aur ek retry, ek chhota backend proxy (per-user limit aur key chhupi), history truncate aur summary ka token estimate (chars/4 andaza, asli tokenizer nahi), max_tokens, exact-match cache, React reducer se streaming state aur escape. Mere bug/mixed: naive line-split SSE parser 7-byte chunks par poora khali (naive "") nikla, kyunki mera mock chhote chunk bhejta hai, asli server alag chunk bhej sakta hai; mock me 429 sirf pehle 3 calls par (mera banaya pattern); 20% invalid JSON dar meri nakli hai (retry par 20.24% se 4.21%, ye mera random generator hai, asli model ki dar nahi); proxy ka limiter ek process ki memory me hai (restart par khatam, multi-server par nahi chalega); summary nakli string hai (koi model nahi); tokens ka estimate chars/4; Express install nahi tha isliye plain node http. Nahi chalaya: koi asli LLM API ya vendor SDK, asli API key, asli rate-limit/pricing/prompt caching/batch API, Express, asli browser me React UI, real judge, asli auth (JWT ya session), production Redis/DB. Prompt caching aur batch APIs ke vendor-specific facts verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'warn', title:'Error handling — rate limits (429), timeouts, retries with exponential backoff',
  hook:`Dhyaan: ye mere mock par hai, asli vendor ke rate limit nahi. **Mock ne pehli 3 calls par 429 diya. Mere backoff (50, 100, 200 ms, aadha-jitter ke saath) se 4th attempt par 200 mila; kul 278 ms, server ko 4 calls. Hamesha 429 par 4 calls ke baad maine haar maan li. Timeout 200 ms par AbortError aaya, magar server ne wo call phir bhi poori ki (1 call).**`,
  points:[
    `**429 kya hai:** "bahut zyada requests" ya seema paar. Thoda ruk kar dobara koshish karo.`,
    `**5xx:** server ki galti, aksar dobara chal jaata hai. 4xx (401, 400) retry se theek nahi hote.`,
    `**Exponential backoff:** har haar par ruknay ka waqt double: 50, 100, 200 ms... Jaise bheed me lift ka intezaar, har baar thoda zyada.`,
    `**Jitter:** thoda random jodo taaki sab clients ek saath dobara na takraayein. Maine 0.5 se 1 guna random lagaya.`,
    `**Mera run (asli):** pehli 3 calls 429; attempts 4; waits max 50,100,200; kul 278 ms; server calls 4.`,
    `**Mera mock ka pattern:** 429 sirf pehli 3 calls ke liye, jo meri banayi hui shart hai.`,
    `**Haar maan lena (asli):** hamesha 429 par 3 retries ke baad error uthaya; server ko 4 calls. Bina seema ke loop se server aur kharcha dono bigadte.`,
    `**Retry-After header:** server batata ho to wahi suno (mere mock me 0; asli vendor docs, verify karo).`,
    `**Timeout (asli):** AbortController se 200 ms par AbortError. Par server ne request poori kar li (1 call), yaani paisa lag sakta hai.`,
    `**Idempotency:** retry me wahi kaam do baar ho sakta hai; chat call me chalta hai, par bill par dhyaan do.`,
    `**User ko kya dikhao:** "thodi der baad try karo" aur retry ka status; chup mat raho.`,
    `**Judge:** mere mock par node; asli rate limit ya vendor errors nahi.`
  ],
  code:{demo:false,src:`async function withRetry(fn, max = 3) {
  for (let a = 0; ; a++) {
    const r = await fn();
    if (r.status !== 429 && r.status < 500) return r;
    if (a >= max) throw new Error('gave up after ' + (a + 1) + ' calls');
    const wait = Math.min(1000, 50 * 2 ** a) * (0.5 + Math.random() / 2);
    await new Promise(res => setTimeout(res, wait));
  }
}`,note:NOTE},
  mistakes:[`Bina seema aur bina wait ke retry loop.`,`401 ya 400 par bhi retry karna.`],
  quiz:[{q:'Mere run me kitni attempts me 200 mila?',a:'4 (pehli teen 429).'},{q:'Jitter kyun?',a:'Taaki sab clients ek saath dobara na takraayein.'}],
  recap:`429 aur 5xx par seemit retry, badhta wait, jitter aur timeout.`,
  can:[`Backoff loop likh sakta/sakti hoon.`,`Retry kab nahi karna, bata sakta/sakti hoon.`] },
{ i:6, icon:'shield', title:'Secure architecture — backend proxy, auth, per-user rate limits, quotas',
  hook:`Dhyaan: asli auth (JWT ya session) aur production limiter maine nahi banaya. **Ek chhota proxy banaya jo key sirf server par rakhta hai. Ek user ki 5 requests par statuses 200,200,200,429,429 (limit 3 per second, mera chunav); dusra user 200; bina user ke 401. Response aur headers me key kahin nahi mili; upstream ne key dekhi.**`,
  points:[
    `**Seedhi baat:** API key browser me gayi to har koi nikal kar tumhare paise se istemal kar sakta hai.`,
    `**Backend proxy:** browser tumhare server ko call karta hai; server key lagakar vendor ko call karta hai.`,
    `**Mera run (asli):** response aur headers me key ka text nahi mila; upstream (mock) ne key dekhi.`,
    `**Auth:** proxy pehle pehchaane ki kaun user hai. Mere test me sirf ek x-user header tha, jo asli auth nahi hai (koi bhi bhej sakta hai).`,
    `**Bina user (asli):** 401.`,
    `**Per-user rate limit (asli):** user u1 ke 5 requests par 200,200,200,429,429; limit 3 per second meri chuni hui.`,
    `**Doosra user (asli):** u2 ko apni alag limit, 200.`,
    `**Meri seema:** limiter ek process ki memory me hai; restart par khatam, kai servers par alag-alag. Asli me Redis jaisi saajha jagah (theory, maine nahi chalaya).`,
    `**Quota:** din ya mahine me kul tokens ya requests ki seema, usage se gino (page 9).`,
    `**Input check:** messages ki lambai, max_tokens ki upari seema server par tay karo; client par bharosa nahi.`,
    `**Logs me key nahi:** error log karte waqt headers mat chhapo.`,
    `**Judge:** mera 127.0.0.1 proxy; asli deployment, HTTPS, CORS ya auth nahi.`
  ],
  code:{demo:false,src:`app.post('/api/chat', async (req, res) => {
  const user = await authenticate(req);            // asli auth (maine nahi banaya)
  if (!user) return res.status(401).end();
  if (!limiter.allow(user.id)) return res.status(429).end();
  const body = { messages: clean(req.body.messages), max_tokens: Math.min(req.body.max_tokens || 300, 500) };
  const r = await fetch(LLM_URL, { method: 'POST', headers: { authorization: 'Bearer ' + process.env.LLM_KEY, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  res.status(r.status).send(await r.text());
});`,note:NOTE},
  mistakes:[`Key ko NEXT_PUBLIC jaisa client variable me rakhna.`,`Client ke bheje max_tokens par bharosa karna.`],
  quiz:[{q:'Proxy kyun?',a:'Taaki key browser me na jaye.'},{q:'Mera limiter kahan rehta hai?',a:'Ek process ki memory me (restart par khatam).'}],
  recap:`Key sirf server par, user ki pehchaan, limit aur quota.`,
  can:[`Proxy ka design bata sakta/sakti hoon.`,`Limiter ki kamiyan bata sakta/sakti hoon.`] },
{ i:7, icon:'history', title:'Conversation state — storing history, truncating, summarising',
  hook:`Dhyaan: summary nakli string hai (koi model nahi), tokens chars/4 andaza. **60 messages ki history ka estimate 4987 tokens; budget 1500 par purane jode kaat kar 16 messages bache (1367 tokens), aur pehla bacha message "sawal number 22". Summary + aakhri 6 messages ka estimate 558.**`,
  points:[
    `**Server bina yaaddasht ke:** model ko pichhli baat yaad nahi; history tumhe store karke bhejni hai (page 2 ka sabak).`,
    `**Kahan store:** abhi browser state ya session; asli me database. Maine sirf memory ki list istemal ki.`,
    `**Kaatna (truncate):** budget se upar jaaye to sabse purane user+assistant jode hatao, system rakho.`,
    `**Mera run (asli):** 60 messages ka estimate 4987; budget 1500 par 16 bache, 1367 tokens.`,
    `**Seekha:** pehla bacha message "sawal number 22"; 22 se pehle ki baatein chali gayi, model unhe nahi jaanega.`,
    `**Summary:** purane hisse ko chhoti jaankari me badlo. Mera nakli summary + aakhri 6 messages: 558.`,
    `**Summary ka sach:** maine koi model nahi chalaya, summary meri likhi nakli string hai; asli summary me jaankari chhoot sakti hai.`,
    `**Jode me hatao:** user aur assistant ko saath hatao, nahi to sawaal bina jawab ke rehta.`,
    `**Zaroori baatein pin karo:** jaise user ka naam ya niyam, jo kabhi na kate (system me).`,
    `**Budget:** context window mein output ki jagah bhi chhodo (page 2).`,
    `**Token estimate:** chars/4 sirf andaza; asli ginti vendor ke tool se (verify karo).`,
    `**Judge:** mere estimate ka code; asli model ka summary quality nahi naapa.`
  ],
  code:{demo:false,src:`function truncate(msgs, budget, est) {
  const sys = msgs[0]; let rest = msgs.slice(1);
  while (est([sys, ...rest]) > budget && rest.length > 2) rest = rest.slice(2);   // purana joda hatao
  return [sys, ...rest];
}`,note:NOTE},
  mistakes:[`Budget me output ki jagah na chhodna.`,`Sirf user message hatana, assistant ka nahi.`],
  quiz:[{q:'Mere run me 1500 budget par kitne messages bache?',a:'16 (60 me se).'},{q:'Summary ki kami?',a:'Jaankari chhoot sakti hai.'}],
  recap:`History app store karta hai; budget par kaatna ya summary, zaroori baatein pin.`,
  can:[`Truncate function likh sakta/sakti hoon.`,`Summary ke jokhim bata sakta/sakti hoon.`] },
{ i:8, icon:'calc', title:'Cost control — max_tokens, caching, cheaper models for easy tasks',
  hook:`Dhyaan: sab mere mock par; keematein placeholder. **max_tokens=3 par mock ne "Namaste doston yeh" diya aur finish_reason length (completion 3). Exact-match cache: 100 requests me 7 alag sawal, 93 hits, upstream ko 7 calls (ek hi jaise sawal). Chhote model ka asar maine naapa nahi.**`,
  points:[
    `**Kharcha kahan se:** input tokens aur output tokens (page 9 ka placeholder hisaab).`,
    `**max_tokens:** jawab ki upari seema. Mera run (asli): 3 par jawab beech me kat gaya aur finish_reason length aaya.`,
    `**finish_reason dekho:** length ka matlab jawab adhoora. Adhoora JSON na parse hoga.`,
    `**Kaisa chuno:** kaam ke hisaab se seema; chhota jawab chahiye to prompt me bhi batao.`,
    `**Exact-match cache (asli):** sawal ko key banakar jawab yaad rakho. 100 requests, 7 alag, 93 hits, 7 upstream calls.`,
    `**Seekha:** ye sirf bilkul same sawal par chalega; thoda alag likhne par miss. Meri 93 hit-dar mere banaye repeat pattern ki hai.`,
    `**Cache ki seema:** purana jawab galat ho sakta hai; user-specific data cache mat karo, kab expire ho ye tay karo.`,
    `**Sasta model aasaan kaam par (theory, verify karo):** classify, extract ke liye chhota; mushkil reasoning ke liye bada. Apne data par parkho; maine naapa nahi.`,
    `**Prompt chhota rakho:** lambi history aur duhrav hatao (page 8).`,
    `**Usage log:** har response ka usage store karo, user aur din ke hisaab se.`,
    `**Alarm:** din ki seema par rokna.`,
    `**Judge:** mera mock aur Map cache; asli model ki keemat nahi.`
  ],
  code:{demo:false,src:`const cache = new Map();
async function cachedAsk(q) {
  if (cache.has(q)) return cache.get(q);
  const r = await ask(q, { max_tokens: 200 });
  cache.set(q, r);
  return r;
}`,note:NOTE},
  mistakes:[`max_tokens na lagana.`,`Personal jawab ko sabke liye cache karna.`],
  quiz:[{q:'max_tokens=3 par finish_reason?',a:'length.'},{q:'Mere cache me upstream calls?',a:'7 (93 hits).'}],
  recap:`max_tokens, cache, sahi model aur usage log se kharcha kam.`,
  can:[`max_tokens ka asar bata sakta/sakti hoon.`,`Cache ki seema bata sakta/sakti hoon.`] },
{ i:9, icon:'package', title:'Prompt caching and batch APIs',
  hook:`Dhyaan: vendor ka prompt caching aur batch API maine nahi chalaya; ye page theory hai, verify karo. **Mere asli ginne wale numbers pichhle page ke hain: 30-turn chat me 100050 prefix tokens, placeholder rates par 74.9% bachat (har prefix hit maan kar), jo asli hit-dar par nirbhar.**`,
  points:[
    `**Prompt caching (theory, verify karo):** vendor tumhare prompt ka shuru ka hissa (prefix) yaad rakhta hai, wahi dobara aane par sasta ya tez.`,
    `**Kab kaam ka:** lamba system prompt ya lambi history har call me dohrao.`,
    `**Prefix zaroori:** wahi pichhla hissa, byte ke barabar; beech me kuch badla to cache chook. Vendor ke niyam docs me (verify karo).`,
    `**Design:** badalne wali cheez (user ka naya sawal) aakhir me, sthir cheez (system prompt, nirdesh) pehle.`,
    `**Mera hisaab (placeholder):** prefix 100050 tokens par rate 0.1 vs 1: kul 0.1202 se 0.0301 units, 74.9% bachat.`,
    `**Shart:** ye maanta hai ki har baar hit ho; asli hit-dar kam ho sakti hai.`,
    `**Cache ki umr (theory):** vendor kuch der baad cache hata dete hain; docs dekho.`,
    `**Batch API (theory, verify karo):** bahut saari requests ek saath file me, jawab baad me (kuch ghanton me), aksar sasta. Jaldi ka kaam nahi.`,
    `**Kab batch:** raat ko 10000 reviews classify karna. Kab nahi: user ka live sawal.`,
    `**Tulna:** caching = baar-baar wahi shuru; batch = bahut alag kaam, waqt ki chhoot.`,
    `**Maine kya nahi kiya:** asli cache ya batch call; sirf placeholder hisaab.`,
    `**Judge:** mera cost.py; asli vendor ke pricing nahi.`
  ],
  code:{demo:false,src:`# placeholder units per 1M tokens (vendor ki keemat nahi)
P_IN, P_CACHED = 1.0, 0.1
no_cache = 100050 * P_IN
cached = 100050 * P_CACHED
print(1 - cached / no_cache)   # 0.9 (sirf prefix ka hissa); poore bill par 74.9% (output ke saath)`,note:NOTE},
  mistakes:[`Naya sawal prompt ke shuru me rakh dena aur cache tod dena.`,`Live user ke liye batch API.`],
  quiz:[{q:'Cache ke liye prompt me sthir hissa kahan?',a:'Shuru me (prefix).'},{q:'Batch API kab?',a:'Jab jaldi jawab nahi chahiye aur bahut kaam ek saath hai.'}],
  recap:`Caching dohre prefix ko sasta karta hai; batch bina jaldi ke bahut kaam ko sasta.`,
  can:[`Prompt ko cache-friendly bana sakta/sakti hoon.`,`Batch aur live ka farq bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
