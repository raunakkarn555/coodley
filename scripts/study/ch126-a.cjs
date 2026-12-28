// Stage 9.1 · Chapter c9-1-2 Calling LLM APIs from Node.js & React · topics 0-4
const NOTE = 'Asli maine (Node 22, fetch, zod, react/react-dom renderToString, sab 127.0.0.1 par): mera apna MOCK LLM server (node http; ek hi tarah ka JSON aur SSE jawab, koi vendor ki API nahi), usse plain fetch call, galat key par 401, SSE parse (7-byte chunks par), AbortController se rok, 429 par exponential backoff, timeout, zod validation aur ek retry, ek chhota backend proxy (per-user limit aur key chhupi), history truncate aur summary ka token estimate (chars/4 andaza, asli tokenizer nahi), max_tokens, exact-match cache, React reducer se streaming state aur escape. Mere bug/mixed: naive line-split SSE parser 7-byte chunks par poora khali (naive "") nikla, kyunki mera mock chhote chunk bhejta hai, asli server alag chunk bhej sakta hai; mock me 429 sirf pehle 3 calls par (mera banaya pattern); 20% invalid JSON dar meri nakli hai (retry par 20.24% se 4.21%, ye mera random generator hai, asli model ki dar nahi); proxy ka limiter ek process ki memory me hai (restart par khatam, multi-server par nahi chalega); summary nakli string hai (koi model nahi); tokens ka estimate chars/4; Express install nahi tha isliye plain node http. Nahi chalaya: koi asli LLM API ya vendor SDK, asli API key, asli rate-limit/pricing/prompt caching/batch API, Express, asli browser me React UI, real judge, asli auth (JWT ya session), production Redis/DB. Prompt caching aur batch APIs ke vendor-specific facts verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'code', title:'API basics — API keys, SDKs, request and response structure',
  hook:`Dhyaan: maine koi asli vendor API ya SDK nahi chalaya. **Mera apna mock server (127.0.0.1, node http) banaya jo chat jaisa JSON deta hai. POST ke saath Authorization: Bearer key bheja to 200, jawab me choices, message aur usage (prompt_tokens 8, completion_tokens 8); galat key par 401. Asli vendor ke field naam alag ho sakte hain, verify karo.**`,
  points:[
    `**LLM API kya hai:** ek HTTP endpoint. Tum JSON bhejte ho (messages, model, settings), jawab me JSON aata hai (model ka text aur usage).`,
    `**API key:** ek secret string jo batati hai ki request kis account ki hai aur bill kiska. Jaise bijli ka meter number.`,
    `**Key kahan jaati hai:** header me, aam taur par Authorization: Bearer key. Vendor ka sahi tareeka docs me dekho (verify karo).`,
    `**Request ka dhancha (aam):** model ka naam, messages ki list, max_tokens, temperature, kabhi stream. Naam vendor par nirbhar.`,
    `**Response ka dhancha (mera mock):** id, choices (message role aur content, finish_reason) aur usage.`,
    `**Mera run (asli):** status 200, jawab "Namaste doston yeh mock model ka jawab hai", usage prompt 8 aur completion 8 (mere mock me tokens shabd hain, asli nahi).`,
    `**Galat key (asli):** mock ne 401 diya. Asli APIs me bhi auth fail par 401 aam hai (verify karo).`,
    `**SDK kya hai:** vendor ka library jo HTTP ka kaam chhota kar deta hai: retry, types, streaming helpers. Plain fetch bhi chalta hai (page 3).`,
    `**SDK ya fetch:** SDK aaram deta hai par ek dependency badhti hai; fetch ek baar khud samajh lene ke liye accha.`,
    `**Key ki suraksha:** key ko code ya git me mat daalo; environment variable. Page 7 aur 14 me.`,
    `**usage dhyaan se:** har response ka usage kharcha tay karta hai (page 9).`,
    `**Judge:** mere mock par Node 22 ke fetch; asli API nahi.`
  ],
  code:{demo:false,src:`const r = await fetch(BASE + '/v1', {
  method: 'POST',
  headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.LLM_KEY },
  body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }], max_tokens: 100 })
});
const j = await r.json();
console.log(r.status, j.choices[0].message.content, j.usage);`,note:NOTE},
  mistakes:[`API key ko code me likh dena.`,`Status code dekhe bina seedha json ka field padhna.`],
  quiz:[{q:'Mere mock par galat key ka status?',a:'401.'},{q:'Key aam taur par kis header me?',a:'Authorization: Bearer key (vendor docs dekho).'}],
  recap:`LLM API ek HTTP call hai: key ke saath messages bhejo, text aur usage lo.`,
  can:[`Request aur response ka dhancha bata sakta/sakti hoon.`,`SDK aur fetch ka farq bata sakta/sakti hoon.`] },
{ i:1, icon:'users', title:'Chat message roles — system, user, assistant',
  hook:`Dhyaan: maine koi asli model nahi chalaya; mera mock roles ko samajhta nahi. **Isliye ye page structure aur mere estimate par hai. Mere 30-sawal history (1 system + 60 messages) ka estimate 4987 tokens (chars/4 andaza). Role sirf message ka label hai; model ka behaviour nahi naapa.**`,
  points:[
    `**Roles:** har message ka ek label: system, user ya assistant. Vendor kuch aur roles bhi jodte hain (tool, developer); verify karo.`,
    `**system:** model ko kaam ka tareeka batata hai: "tum ek vinamr Hindi tutor ho". Jaise naukri ka briefing.`,
    `**user:** aadmi ka sawal ya input.`,
    `**assistant:** model ka pichhla jawab. Tum purane jawab bhi history me daalte ho.`,
    `**Messages ki list:** system pehle, phir user aur assistant baari-baari. Model sab dekhta hai (yaaddasht page 8 me).`,
    `**Mera estimate (asli):** 1 system + 30 user + 30 assistant messages ka estimate 4987 tokens (chars/4, andaza).`,
    `**Seekha:** history lambi to har call ka input bada (hook ke saath page 6 ka context hisaab).`,
    `**System prompt ki seema:** ye guarantee nahi hai; user ka text use badalne ki koshish kar sakta hai (prompt injection, theory, verify karo).`,
    `**Security:** user ka text kabhi system role me mat jodo.`,
    `**Few-shot (theory):** kuch user/assistant udaharan de kar format sikhana.`,
    `**Naam alag-alag:** vendor ke field aur extra roles docs se dekho; maine nahi chalaya.`,
    `**Judge:** mera list banane ka code; asli model ka role-behaviour nahi naapa.`
  ],
  code:{demo:false,src:`const messages = [
  { role: 'system', content: 'Tum ek vinamr Hindi tutor ho.' },
  { role: 'user', content: 'Token kya hai?' },
  { role: 'assistant', content: 'Token text ka chhota tukda hai.' },
  { role: 'user', content: 'Ek udaharan do.' }
];`,note:NOTE},
  mistakes:[`User ka input system message me jod dena.`,`Pichhla assistant jawab history se hata dena aur ummeed karna ki yaad rahe.`],
  quiz:[{q:'System message ka kaam?',a:'Model ko kaam ka tareeka aur role batana.'},{q:'Assistant role me kya hota hai?',a:'Model ke pichhle jawab.'}],
  recap:`System, user, assistant: kaun bol raha hai ka label; history me sab jaate hain.`,
  can:[`Messages list likh sakta/sakti hoon.`,`System aur user ka farq bata sakta/sakti hoon.`] },
{ i:2, icon:'keyboard', title:'First call with the official SDK or plain fetch from Node.js',
  hook:`Dhyaan: official SDK maine nahi chalaya (na install, na network); plain fetch mere mock par chalaya. **Ek 200 jawab, 401 galat key par, aur body JSON. Asli SDK ke naam aur methods vendor docs se dekho (verify karo).**`,
  points:[
    `**Setup:** Node 22 me fetch built-in hai; alag library nahi chahiye.`,
    `**Step 1:** key environment variable me, jaise LLM_KEY, code me nahi.`,
    `**Step 2:** POST body me messages JSON.stringify karke bhejo, content-type header ke saath.`,
    `**Step 3:** r.ok ya r.status dekho, phir await r.json().`,
    `**Mera run (asli):** 200 aur choices pehle me message content; galat key par 401 (mock).`,
    `**Error body:** non-200 par bhi json me error ka text ho sakta hai; log karo par key mat likho.`,
    `**Official SDK (theory, verify karo):** vendor ka npm package; client banao, ek method call. Retry aur types sath aate hain.`,
    `**Kab SDK:** production me aaram; seekhne ke liye fetch jisse saaf dikhe ki andar kya ja raha hai.`,
    `**Kab fetch:** chhota script, ya SDK ka feature nahi chahiye.`,
    `**Timeout:** fetch me default timeout nahi hota jo tum control karo; AbortController lagao (page 6).`,
    `**Version:** SDK ka version pin karo, kyunki methods badalte hain.`,
    `**Judge:** mere mock par fetch; asli vendor SDK nahi chalaya.`
  ],
  code:{demo:false,src:`async function ask(prompt) {
  const r = await fetch(process.env.LLM_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.LLM_KEY },
    body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] })
  });
  if (!r.ok) throw new Error('LLM error ' + r.status);
  return (await r.json()).choices[0].message.content;
}`,note:NOTE},
  mistakes:[`r.ok dekhe bina json padhna.`,`Key ko console.log me chhaap dena.`],
  quiz:[{q:'Node 22 me HTTP call ke liye extra library chahiye?',a:'Nahi, fetch built-in hai.'},{q:'Fetch me timeout kaise?',a:'AbortController se.'}],
  recap:`Pehli call: env me key, POST JSON, status check, jawab padho.`,
  can:[`Plain fetch se call likh sakta/sakti hoon.`,`SDK vs fetch ka chunav bata sakta/sakti hoon.`] },
{ i:3, icon:'ffwd', title:'Streaming responses — SSE and ReadableStream to React',
  hook:`**Mera mock SSE bhejta hai: har event "data: json" aur khali line. 7-byte ke chhote chunks me 76 chunks aaye. Naive tareeka (har chunk ko line se todna) ne poora khali "" diya; buffer karke "\\n\\n" par todne wale ne poora "Namaste doston yeh mock model ka jawab hai" diya. AbortController ne stream beech me rok diya (AbortError). Mera mock chunk size chhota rakhta hai, asli server alag chunk bhej sakta hai.**`,
  points:[
    `**Streaming kyun:** pura jawab banne tak intezaar nahi; tokens aate hi dikhao. User ko jaldi lagta hai.`,
    `**SSE (server-sent events):** HTTP response khula rehta hai; server "data: ..." ke blocks bhejta hai, har block ke baad khali line.`,
    `**Ant:** aam taur par aakhir me data: (DONE) (vendor docs dekho, verify karo).`,
    `**Mera run (asli):** 76 chunks, jawab ek ek shabd ke events me.`,
    `**Mera bug dikhane wala test (asli):** naive parser jo har chunk ko alag line me todta hai, 7-byte chunks par "" nikla. Chunks event ke beech me kat sakte hain.`,
    `**Sahi tareeka:** buffer rakho, "\\n\\n" tak pura event ho to hi parse karo, baaki buffer me.`,
    `**Mera sahi parser (asli):** poora text mila: "Namaste doston yeh mock model ka jawab hai".`,
    `**ReadableStream:** response.body.getReader() se read(); TextDecoder me stream:true taaki adhoora UTF-8 character na toote (Hindi ke liye zaroori).`,
    `**Abort (asli):** AbortController.abort() ke baad read() par AbortError. User "Stop" dabaye to yahi.`,
    `**React me:** state me delta jodo. Mera reducer (asli): "Nama" phir "ste" se "Namaste", sirf aakhri message badla.`,
    `**Escape (asli):** renderToString ne <img onerror> ko &lt;img ...&gt; kar diya; React text ko escape karta hai, par dangerouslySetInnerHTML mat istemal karo.`,
    `**Judge:** mere mock par node fetch aur renderToString; asli browser ya vendor stream nahi.`
  ],
  code:{demo:false,src:`const rd = r.body.getReader(), dec = new TextDecoder();
let buf = '';
for (;;) {
  const { done, value } = await rd.read();
  if (done) break;
  buf += dec.decode(value, { stream: true });
  let k;
  while ((k = buf.indexOf('\\n\\n')) >= 0) {
    const ev = buf.slice(0, k); buf = buf.slice(k + 2);
    if (ev.startsWith('data: ') && ev !== 'data: [DONE]') onDelta(JSON.parse(ev.slice(6)));
  }
}`,note:NOTE},
  mistakes:[`Har chunk ko ek poora event maan lena.`,`TextDecoder me stream:true na lagana.`],
  quiz:[{q:'Naive parser 7-byte chunks par kya nikla?',a:'Poora khali string.'},{q:'Stop button kis cheez se?',a:'AbortController.'}],
  recap:`Stream me event chunk ke beech kat sakta hai: buffer karke poore event par parse karo.`,
  can:[`SSE parser likh sakta/sakti hoon.`,`React me delta jodna samjha sakta/sakti hoon.`] },
{ i:4, icon:'braces', title:'Structured output — JSON mode, schemas and validation with Zod',
  hook:`Dhyaan: JSON mode ya schema-wala asli vendor feature maine nahi chalaya. **Mera mock pehli baar "Sure! Here is JSON: json fence..." jaisa jawab deta hai aur age "x" (string) rakhta hai; Zod ne valid=false kaha (issue: age invalid_type). Doosre call par valid JSON mila, Zod pass.**`,
  points:[
    `**Problem:** model text deta hai; tumhara code object chahta hai. Text me extra baat ya markdown ho sakta hai.`,
    `**JSON mode / structured outputs (theory, verify karo):** kuch vendors valid JSON ya schema ka paalan karwate hain. Naam aur guarantee vendor par nirbhar.`,
    `**Phir bhi validate karo:** guarantee ho ya na ho, apne taraf par jaancho.`,
    `**Zod:** ek schema likho, safeParse chalao, galat par issues milte hain.`,
    `**Mera schema (asli):** name string, age integer.`,
    `**Mera run (asli):** pehla jawab "Sure! Here is JSON:" se shuru hokar aaya (code fence ke saath); JSON.parse hi fail; valid false.`,
    `**Zod issue (asli):** {name:'A', age:'x'} par path age, code invalid_type.`,
    `**Retry ek baar (asli):** doosre call par valid JSON aur Zod pass.`,
    `**Mera nakli dar (andaza):** agar 20% jawab invalid ho (mera random generator), to retry ke bina 20.24% fail, ek retry ke baad 4.21%. Asli model ki dar alag hogi.`,
    `**Retry me kya bhejo:** galat output aur zod ka error, taaki model sudhaar sake (theory; maine nahi naapa).`,
    `**Seema:** retry se kharcha aur delay badhta hai; do se zyada retry par dhyaan do.`,
    `**Judge:** mera mock aur zod; asli model ki JSON reliability nahi naapi.`
  ],
  code:{demo:false,src:`const S = z.object({ name: z.string(), age: z.number().int() });
function parseOut(txt) {
  try { return S.parse(JSON.parse(txt)); } catch (e) { return null; }
}
let out = parseOut(await callModel());
if (!out) out = parseOut(await callModel());   // sirf ek retry
if (!out) throw new Error('invalid output');`,note:NOTE},
  mistakes:[`Model ke text par seedha JSON.parse karke maan lena ki sahi hai.`,`Bina limit ke retry loop.`],
  quiz:[{q:'Mere nakli 20% invalid par ek retry se fail dar?',a:'Lagbhag 4.21%.'},{q:'Zod ka kaam?',a:'Output ko schema se jaanchna.'}],
  recap:`Structured output ke liye schema, validation aur seemit retry.`,
  can:[`Zod schema likh sakta/sakti hoon.`,`Retry ka trade-off bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
