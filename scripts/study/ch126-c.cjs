// Stage 9.1 · Chapter c9-1-2 Calling LLM APIs from Node.js & React · topics 10-14
const NOTE = 'Asli maine (Node 22, fetch, zod, react/react-dom renderToString, sab 127.0.0.1 par): mera apna MOCK LLM server (node http; ek hi tarah ka JSON aur SSE jawab, koi vendor ki API nahi), usse plain fetch call, galat key par 401, SSE parse (7-byte chunks par), AbortController se rok, 429 par exponential backoff, timeout, zod validation aur ek retry, ek chhota backend proxy (per-user limit aur key chhupi), history truncate aur summary ka token estimate (chars/4 andaza, asli tokenizer nahi), max_tokens, exact-match cache, React reducer se streaming state aur escape. Mere bug/mixed: naive line-split SSE parser 7-byte chunks par poora khali (naive "") nikla, kyunki mera mock chhote chunk bhejta hai, asli server alag chunk bhej sakta hai; mock me 429 sirf pehle 3 calls par (mera banaya pattern); 20% invalid JSON dar meri nakli hai (retry par 20.24% se 4.21%, ye mera random generator hai, asli model ki dar nahi); proxy ka limiter ek process ki memory me hai (restart par khatam, multi-server par nahi chalega); summary nakli string hai (koi model nahi); tokens ka estimate chars/4; Express install nahi tha isliye plain node http. Nahi chalaya: koi asli LLM API ya vendor SDK, asli API key, asli rate-limit/pricing/prompt caching/batch API, Express, asli browser me React UI, real judge, asli auth (JWT ya session), production Redis/DB. Prompt caching aur batch APIs ke vendor-specific facts verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clipboard', title:'Practice: build a Node + Express endpoint /api/chat that streams model output to a React UI',
  hook:`Dhyaan: asli judge nahi chala, Express install nahi tha, aur asli browser me React UI nahi chalaya. **Maine tukde alag-alag chalaye: mock se SSE padhna (76 chunks par poora text), React reducer se streaming state ("Nama" phir "ste" se "Namaste"), aur ek proxy jo non-stream request aage bhejta hai. Proxy ka streaming (pipe) maine nahi banaya; wo tumhara kaam hai.**`,
  points:[
    `**Kaam:** POST /api/chat jo model ke tokens SSE se bheje, aur React UI jo unhe jaise-jaise aate hain dikhaye.`,
    `**Express:** mere repo me install nahi tha, maine plain node http se proxy ka chhota version chalaya. Express ka code theory hai.`,
    `**Server ka dhancha:** auth, limit (page 7), phir vendor ko stream:true bhejo, aur uska body client tak pipe karo.`,
    `**Headers:** content-type text/event-stream, aur flush; proxies buffer na karein (theory, verify karo).`,
    `**Mera asli chalaya hua (tukde):** mock se SSE buffered parse: "Namaste doston yeh mock model ka jawab hai".`,
    `**Client:** getReader, TextDecoder stream:true, buffer, delta dispatch (page 4 ka code).`,
    `**React state (asli):** reducer me user message ke baad khali assistant; delta aate hi aakhri message ka text badhta hai.`,
    `**Stop button:** AbortController; server ko bhi connection band hone par vendor stream roknii chahiye (maine nahi naapa).`,
    `**Error beech me:** stream shuru hone ke baad status 200 ho chuka, isliye error ko event ke roop me bhejna padta hai (theory).`,
    `**Checklist:** key server par, limit, max_tokens, abort, error event, escape (React text escape karta hai, asli test: img tag text bana).`,
    `**Judge:** mera koi test suite nahi; asli judge nahi chalaya.`,
    `**Agla kadam:** apna Express code likho aur mock server par chalao.`
  ],
  code:{demo:false,src:`// Express sketch (maine chalaya nahi)
app.post('/api/chat', async (req, res) => {
  res.setHeader('content-type', 'text/event-stream');
  const up = await fetch(LLM_URL, { method: 'POST', headers: H, body: JSON.stringify({ ...req.body, stream: true }) });
  const rd = up.body.getReader();
  req.on('close', () => rd.cancel());
  for (;;) { const { done, value } = await rd.read(); if (done) break; res.write(value); }
  res.end();
});`,note:NOTE},
  mistakes:[`Stream me pura jawab jama karke ek saath bhejna.`,`Client ke band hone par upstream na rokna.`],
  quiz:[{q:'Stream me beech ka error kaise?',a:'Event ke roop me, kyunki status 200 ja chuka.'},{q:'Is page ka code maine chalaya?',a:'Nahi, sketch hai; tukde chalaye the.'}],
  recap:`SSE endpoint aur React reducer: tukde mere run ke, poora endpoint tumhara kaam.`,
  can:[`Streaming endpoint ka dhancha bata sakta/sakti hoon.`,`Client ka parser likh sakta/sakti hoon.`] },
{ i:11, icon:'check', title:'Practice: add Zod validation to a JSON-returning endpoint and retry once on invalid output',
  hook:`Dhyaan: asli judge nahi chala; mera mock aur nakli dar. **Mera chalaya hua: pehle call par invalid (fence ke saath, age "x"), Zod ne reject kiya (age invalid_type); doosre call par valid, Zod pass. Mera nakli 20% invalid dar par ek retry se fail 20.24% se 4.21%. Asli model ki dar maine nahi naapi.**`,
  points:[
    `**Kaam:** endpoint jo model se JSON mangta hai, Zod se jaanchta hai, galat ho to ek baar dobara call karta hai.`,
    `**Schema:** name string, age integer (mera udaharan).`,
    `**Pehla call (asli):** fence ke saath text; JSON.parse ne error; valid false.`,
    `**Zod issue (asli):** age par invalid_type.`,
    `**Retry (asli):** valid JSON aur pass.`,
    `**Fence hatana (theory):** kai log pehle fence hata ke parse karte hain; ye ek chhota upay hai par schema validation ke badle nahi.`,
    `**Nakli dar (andaza):** 20% invalid par retry ke bina 20.24% fail, ek retry par 4.21%; do retry par lagbhag 0.8% (theory: 0.2 ka cube, mera run nahi).`,
    `**Retry me kya bhejo:** galat output ke saath Zod ke issues (theory, maine nahi naapa ki isse sudhaar hota hai).`,
    `**Aakhir me fail:** seedhi 502 ya saaf error; user ko adhoora data mat bhejo.`,
    `**Log karo:** kitni baar invalid aaya, asli dar tab pata chalegi.`,
    `**Kharcha:** retry doosri call hai; usage jodo.`,
    `**Judge:** mera mock; asli judge nahi.`
  ],
  code:{demo:false,src:`async function getPerson(prompt) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const txt = await callModel(prompt);
    const r = S.safeParse(tryJson(txt));
    if (r.success) return r.data;
    prompt = prompt + '\\nPichhla jawab galat tha: ' + JSON.stringify(r.error.issues);
  }
  throw new Error('invalid output after retry');
}`,note:NOTE},
  mistakes:[`Validation chhod kar model par poora bharosa.`,`Fail par adhoora data bhej dena.`],
  quiz:[{q:'Mere nakli par ek retry ke baad fail dar?',a:'4.21%.'},{q:'Retry ke baad bhi fail ho to?',a:'Saaf error, adhoora data nahi.'}],
  recap:`Zod se jaancho, ek retry, phir saaf fail.`,
  can:[`Validate-and-retry likh sakta/sakti hoon.`,`Dar ko log karne ki wajah bata sakta/sakti hoon.`] },
{ i:12, icon:'target', title:'Build: a CLI or web chatbot with history, streaming and a token counter',
  hook:`Dhyaan: maine poora chatbot nahi banaya, sirf uske tukde chalaye aur ye page unhe jodta hai. **Chalaye hue tukde: history list, truncate (60 se 16 messages, budget 1500), SSE streaming padhna, usage se tokens (prompt 8, completion 8 mock me), aur React reducer. Token counter yahan chars/4 andaza hai ya mock ka usage; asli tokenizer nahi.**`,
  points:[
    `**Kaam:** CLI ya web chatbot: history rakhe, jawab stream kare, aur tokens ginta rahe.`,
    `**Tukda 1 (asli):** history list (system, user, assistant).`,
    `**Tukda 2 (asli):** budget par truncate: 60 messages se 16 (1367 tokens).`,
    `**Tukda 3 (asli):** stream parse, delta aate hi chhapo.`,
    `**Tukda 4 (asli):** usage se tokens: mock me prompt 8, completion 8; asli vendor ka usage field verify karo.`,
    `**Token counter ke do tareeke:** server ka usage field (sahi, call ke baad) ya andaza (chars/4, call se pehle).`,
    `**CLI loop (theory, maine nahi chalaya):** readline se sawal, history me jodo, stream, jawab history me jodo.`,
    `**Web version:** React state me messages, reducer (page 4), aur token counter ka chhota text.`,
    `**Kharcha dikhao:** har turn par input aur kul tokens, taaki lambi chat ka kharcha dikhe.`,
    `**Stop aur retry:** abort aur 429 par backoff (page 6).`,
    `**Seema:** poora jud kar nahi chalaya; jodte waqt naye bug aa sakte hain.`,
    `**Judge:** koi judge nahi, koi poora test nahi.`
  ],
  code:{demo:false,src:`// CLI sketch (maine chalaya nahi)
const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout });
let history = [{ role: 'system', content: 'Tum madadgaar ho.' }];
rl.on('line', async q => {
  history.push({ role: 'user', content: q });
  history = truncate(history, 1500, est);
  const reply = await streamAnswer(history, tok => process.stdout.write(tok));
  history.push({ role: 'assistant', content: reply });
});`,note:NOTE},
  mistakes:[`History me assistant ka jawab jodna bhool jaana.`,`Token counter ko hi sachchai maan lena jab wo andaza ho.`],
  quiz:[{q:'Token counter ke do tareeke?',a:'Server ka usage field ya chars/4 andaza.'},{q:'Is page ka chatbot maine poora chalaya?',a:'Nahi, sirf tukde.'}],
  recap:`Chatbot = history, truncate, stream, usage; tukde mere chalaye, jodna tumhara kaam.`,
  can:[`Chatbot ke tukde jod sakta/sakti hoon.`,`Token counting ke tareeke bata sakta/sakti hoon.`] },
{ i:13, icon:'lock', title:'Interview: How do you keep an LLM API key secure in a web app?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mera chhota test: proxy ke response aur headers me key ka text nahi mila, upstream ne key dekhi; ek user ke 5 requests par 200,200,200,429,429; bina user 401. Mera x-user header asli auth nahi hai.**`,
  points:[
    `**Jawab ka shuru:** "key kabhi browser me nahi jaati."`,
    `**Backend proxy:** browser mere server ko call karta hai, server key lagakar vendor ko.`,
    `**Mera test (asli):** response me key nahi, upstream me key.`,
    `**Key kahan:** environment variable ya secrets manager; git me nahi, frontend bundle me nahi (NEXT_PUBLIC jaisa prefix mat lagao).`,
    `**Auth:** user ki pehchaan, warna proxy khula daaka hai.`,
    `**Limits aur quota:** per-user rate limit (mera test: 3 per second par 429) aur kul quota.`,
    `**Input seemaayein:** messages ki lambai, max_tokens server tay kare.`,
    `**Rotation:** key leak ho jaye to naya banao, purani band; alag key alag environment ke liye.`,
    `**Monitoring:** usage me achanak badhna dekhne ka alarm.`,
    `**Logs:** headers ya key mat likho.`,
    `**Pitfall:** "obfuscate kar denge" mat bolo; browser me jo hai wo nikal jaata hai.`,
    `**Judge:** mera tareeka; kisi interviewer par naapa nahi.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. key browser me nahi, sirf server par (env)
2. proxy + auth + per-user limit + quota
3. input seema (max_tokens, length)
4. rotation, logs me key nahi, usage alarm`,note:NOTE},
  mistakes:[`Key ko frontend bundle me dena.`,`Proxy khula chhod dena bina auth ke.`],
  quiz:[{q:'Key kahan nahi jaani chahiye?',a:'Browser ya frontend bundle me.'},{q:'Proxy ke saath aur kya?',a:'Auth, per-user limit aur quota.'}],
  recap:`Key sirf server par; proxy ke saath auth, limit, quota aur monitoring.`,
  can:[`Saaf jawab de sakta/sakti hoon.`,`Leak ke baad ka kadam bata sakta/sakti hoon.`] },
{ i:14, icon:'braces', title:'Interview: How do you get reliable JSON out of an LLM?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mera chhota test: pehla jawab fence ke saath aur age string, Zod ne reject kiya; ek retry par valid. Mere nakli 20% invalid par retry se fail 20.24% se 4.21%; asli model ki dar maine nahi naapi.**`,
  points:[
    `**Jawab ka shuru:** "bharosa mat karo, jaancho."`,
    `**Paas ke upay:** vendor ka JSON mode ya schema-wala structured output (verify karo), prompt me saaf schema aur udaharan.`,
    `**Phir bhi validate:** Zod se; mera test me pehla jawab reject hua.`,
    `**Retry ek baar:** galat output aur issues ke saath; mera nakli par 20.24% se 4.21%.`,
    `**Seema:** retry kharcha aur delay badhata hai; limit rakho.`,
    `**Adhoora JSON:** finish_reason length ho to max_tokens badhao ya chhota schema; mera run me length dikha.`,
    `**Kam T:** kam temperature se format zyada pakka (theory, maine nahi naapa).`,
    `**Fallback:** fail par saaf error ya default, adhoora data nahi.`,
    `**Monitoring:** invalid dar log karo.`,
    `**Pitfall:** regex se JSON nikalna aur man lena ki sahi hai.`,
    `**Ek line:** schema + validate + ek retry + saaf fail.`,
    `**Judge:** mera tareeka; mock par chhota test.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. schema + vendor ka structured output (agar ho)
2. Zod se validate
3. ek retry galti ke saath
4. finish_reason length ho to dhyaan
5. fail par saaf error, invalid dar ka log`,note:NOTE},
  mistakes:[`Bina validate kiye model ka JSON seedha istemal karna.`,`Retry ki koi seema na rakhna.`],
  quiz:[{q:'Reliable JSON ke liye pehla kadam?',a:'Schema aur validate (Zod).'},{q:'finish_reason length ka JSON par asar?',a:'JSON adhoora ho sakta hai.'}],
  recap:`JSON ke liye schema, validation, seemit retry aur saaf fail.`,
  can:[`Saaf jawab de sakta/sakti hoon.`,`Trade-off bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
