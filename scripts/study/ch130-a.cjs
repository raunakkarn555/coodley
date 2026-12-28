// Stage 9.3 · Chapter c9-3-1 Tool Calling & Agent Basics · topics 0-4
const NOTE = 'Asli maine (Node 22, zod, ajv, ek run, sab 127.0.0.1 par): mera apna RULE-BASED mock model (koi LLM nahi; wo keywords dekh kar tool_calls ya text deta hai), mere tools (weather ka chhota nakli dictionary, calculator, order status ka nakli data, refund), JSON-schema (ajv) se arguments ki jaanch, tool-calling loop aur max-steps ki seema, runaway loop (mock jaan-bujh kar tool bulata rehta hai), human approval (refund: denied, approved, bina approver), parallel vs sequential (3 tools x 100 ms: 302 ms vs 101 ms), ek chhota router, trace entries, memory ka token estimate (chars/4: 1393 vs 227), ek khilauna JSON-RPC stdio server (MCP jaisa, asli MCP SDK ya protocol nahi), aur ek support-routing script (FAQ shabd-overlap, local order API, escalate; 6 sawal). Mere bug/mixed: model rule-based hai, isliye loop "chalta hai" meri banawat se, asli model ke tool chunav, galat arguments ya hallucinated tool ka behaviour nahi dikha; calculator ek regex whitelist + Function hai, poora safe parser nahi (bade ghaatank jaise 9**9**9 ya 1/0 par kuch nahi jaancha); naive Function ka process dekh pana sirf typeof se dikhaya, koi harmful kaam nahi chalaya; max-steps 5 meri chuni hui; parallel timing ek run; MCP wala hissa sirf JSON-RPC jaisa ek chhota toy, asli MCP spec ya SDK nahi (verify karo); support agent ke 6 sawal mere aasaan likhe, aur routing mere niyam ka nateeja hai (model ka faisla nahi). Nahi chalaya: asli LLM ya uska tool-calling API, asli web search, database, calendar, email tools, ReAct ya plan-and-execute asli model par, LangChain/agent frameworks, asli MCP server, sandboxing (container ya VM), asli observability tool, real judge. Vendor ke tool-calling field naam aur MCP ki details verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'wrench', title:'Tool/function calling — how the model asks your code to run something',
  hook:`Dhyaan: maine koi asli LLM ya uska tool-calling API nahi chalaya; mera apna rule-based mock model tha jo keywords dekh kar tool_calls deta hai. **"weather delhi?" par mock ne get_weather(city=delhi) maanga, mere code ne chalaya (temp 31), aur jawab bana; 2 steps. "hello kaise ho" par koi tool nahi, 1 step. Asli model ka tool chunav isse alag hoga.**`,
  points:[
    `**Tool calling (function calling):** model khud kuch chalata nahi; wo sirf kehta hai "ye tool is argument se chalao". Chalana tumhara code karta hai.`,
    `**Analogy:** manager (model) chitthi likhta hai "godown se maal nikalo"; kaam karmchari (tumhara code) karta hai aur result wapas deta hai.`,
    `**Kyun:** model ko taaza ya sahi data chahiye (mausam, order status, ganit); wo sab apne andar se nahi jaanta.`,
    `**Mera run (asli, mock):** "weather delhi?" par tool_call get_weather(delhi); result temp_c 31; phir jawab. 2 steps.`,
    `**Bina tool (asli):** "hello kaise ho" par seedha text, 1 step.`,
    `**Model ka faisla:** kab tool chahiye, kaun sa, kaun se arguments: ye asli model karta hai; mere mock me ye keywords ka niyam tha (isliye "chalta hai" meri banawat se).`,
    `**Message dhancha (theory, verify karo):** assistant message me tool_calls, phir tool role ka message result ke saath. Field naam vendor par nirbhar.`,
    `**Tool ka result bhi text:** model ko JSON text milta hai; wahi padh kar jawab likhta hai.`,
    `**Bharosa:** model ke bheje arguments par bharosa mat karo; jaancho (page 2).`,
    `**Kharcha:** har tool round me model ko poori baatcheet dobara bhejni padti hai (context chapter ka sabak).`,
    `**Judge:** mera mock aur Node 22; asli tool-calling API nahi.`
  ],
  code:{demo:false,src:`// model ka jawab (mera mock): tool_calls
{ tool_calls: [{ name: 'get_weather', args: { city: 'delhi' } }] }
// mera code chalata hai aur result wapas deta hai
const res = tools[call.name].run(call.args);      // { city: 'delhi', temp_c: 31 }
messages.push({ role: 'tool', name: call.name, content: JSON.stringify(res) });`,note:NOTE},
  mistakes:[`Maan lena ki model khud tool chala deta hai.`,`Model ke arguments seedha chala dena.`],
  quiz:[{q:'Tool kaun chalata hai?',a:'Tumhara code; model sirf maangta hai.'},{q:'Mere mock me "hello kaise ho" par kitne steps?',a:'1 (koi tool nahi).'}],
  recap:`Model tool maangta hai, tumhara code chalata aur result lautata hai.`,
  can:[`Tool calling samjha sakta/sakti hoon.`,`Model aur code ki zimmedari bata sakta/sakti hoon.`] },
{ i:1, icon:'braces', title:'Defining tools with JSON schema',
  hook:`**Har tool ka JSON schema (type object, properties, required, additionalProperties false) maine ajv se compile kiya. Model ke argument {city: 5} par ajv ne reject kiya ("rejected"), jabki {city: "delhi"} chala. Ye mere mock ka galat argument tha, asli model ka nahi. Schema ka format vendor ke hisaab se thoda alag ho sakta hai (verify karo).**`,
  points:[
    `**Tool ki definition:** naam, kaam ka saaf vivaran, aur arguments ka JSON schema.`,
    `**Schema kyun:** model ko batata hai ki kaunse arguments chahiye; aur tumhe jaanchne ka aadhaar.`,
    `**Mera schema (asli):** get_weather: city string (required, aur koi extra field nahi).`,
    `**Naam aur description:** saaf likho: "shahar ka abhi ka taapmaan Celsius me". Model description padh kar tool chunta hai (theory, verify karo).`,
    `**required aur additionalProperties:** zaroori fields aur extra field mana.`,
    `**Jaanch (asli):** ajv se compile; {city: 5} rejected, {city: 'delhi'} ok.`,
    `**Zod bhi:** TypeScript me Zod se schema; JSON schema me badal sakte hain (libraries, verify karo).`,
    `**Rejected hone par:** error message model ko wapas bhejo; wo sudhar kar dobara bhej sakta hai (asli model par maine nahi dekha).`,
    `**Chhote, saaf tools:** ek tool ek kaam; bahut zyada tools par model uljhta hai (theory, verify karo).`,
    `**Enum:** limited vikalp ho to enum likho.`,
    `**Version:** schema badle to purane tests dobara.`,
    `**Judge:** ajv ke mere chhote runs.`
  ],
  code:{demo:false,src:`const schema = {
  type: 'object',
  properties: { city: { type: 'string' } },
  required: ['city'],
  additionalProperties: false
};
const check = new Ajv().compile(schema);
check({ city: 'delhi' });   // true
check({ city: 5 });         // false`,note:NOTE},
  mistakes:[`Schema likhna par model ke arguments ki jaanch na karna.`,`Tool ka vivaran vague rakhna.`],
  quiz:[{q:'Mere ajv ne {city: 5} ka kya kiya?',a:'Reject kiya.'},{q:'additionalProperties false ka matlab?',a:'Schema me na likhe extra fields mana.'}],
  recap:`Tool = naam, vivaran, JSON schema; arguments ko hamesha jaancho.`,
  can:[`Tool schema likh sakta/sakti hoon.`,`ajv ya Zod se jaanch sakta/sakti hoon.`] },
{ i:2, icon:'repeat', title:'The tool-calling loop — call, run, return result, continue',
  hook:`**Mera loop: model chalao; tool_calls aaye to chalao aur result messages me jodo, phir dobara model; text aaye to ruko. Max-steps 5 ki seema. Runaway test: mock ne jaan-bujh kar har baar tool maanga to loop 5 steps (5 tool calls) par "STOPPED: max steps" ke saath ruka. Unknown city par tool error model ko lauta aur jawab me aaya. Mera mock rule-based hai.**`,
  points:[
    `**Loop:** model ko messages do; agar wo tool maange, chalao, result jodo, dobara model ko do; jab text jawab de, ruko.`,
    `**Mera run (asli, mock):** weather: 2 steps; calculator "2+3*4" ka 14: 2 steps; bina tool: 1 step.`,
    `**Error lautana:** unknown city par tool ne error diya; maine use result ki tarah model ko diya ("Tool error: unknown city").`,
    `**Galat argument (asli):** {city: 5} rejected, error model ko; loop nahi toota.`,
    `**Runaway (asli):** mock har baar tool maangta raha; max-steps 5 par ruka (5 tool calls).`,
    `**Seekha:** bina seema ke loop kabhi na ruke aur kharcha badhta jaye; seema zaroori.`,
    `**Seema kitni:** meri 5 chuni hui; apne kaam ke hisaab se, aur token ya paise ki seema bhi.`,
    `**Ek step me kai tools:** model ek saath kai tool_calls bhej sakta hai; tumhe sab chalane hain (page 6 ki parallel baat).`,
    `**Tool fail:** timeout ya exception ko pakdo aur error ki tarah lautao.`,
    `**Kharcha:** har step par poori history dobara model ko (mera A11: 2 steps ka input estimate 104 tokens).`,
    `**Roko kab:** text jawab, max steps, ya insaan ko saunpna (page 9).`,
    `**Judge:** mera mock; asli model ke loop ka behaviour alag ho sakta hai.`
  ],
  code:{demo:false,src:`for (let step = 1; step <= MAX_STEPS; step++) {
  const r = await model(messages);
  if (r.text) return r.text;                              // khatam
  messages.push({ role: 'assistant', tool_calls: r.tool_calls });
  for (const c of r.tool_calls) messages.push({ role: 'tool', name: c.name, content: JSON.stringify(await runSafely(c)) });
}
return 'STOPPED: max steps';`,note:NOTE},
  mistakes:[`Bina max-steps ke loop.`,`Tool error ko chhupa dena, model ko na dena.`],
  quiz:[{q:'Mere runaway test me kitne steps par roka?',a:'5 (max steps).'},{q:'Loop kab rukta hai?',a:'Model text jawab de ya max steps ho jaye.'}],
  recap:`Loop: model, tool, result, dobara; text par ya max steps par ruko.`,
  can:[`Tool loop likh sakta/sakti hoon.`,`Seema lagana jaanta/jaanti hoon.`] },
{ i:3, icon:'package', title:'Common tools — web search, database query, calculator, calendar, email',
  hook:`Dhyaan: web search, calendar aur email tools maine nahi banaye; unki baatein theory hain. **Maine banaya: calculator (regex whitelist + Function), weather (nakli dictionary), order status (nakli data, ek local API), refund. "2+3*4" se 14 mila. Ek naive Function ne typeof process par "object" diya, yaani wo process tak pahunch sakta hai; whitelist ne "process.exit()" par "bad chars" kaha.**`,
  points:[
    `**Web search (theory, verify karo):** model ko taaza jaankari; kisi search API se. Maine nahi chalaya; network bhi seemit.`,
    `**Database query:** model SQL ya structured query maange; khatra (page 9 aur 14). Padhne ka alag, likhne ka alag.`,
    `**Calculator (asli):** "2+3*4" se 14. Model ganit me galat ho sakta hai, isliye code se.`,
    `**Calculator ka khatra (asli):** naive Function('return ' + expr) process tak pahunchta (typeof process "object"). Mera whitelist (sirf ank aur + - * / ( ) .) "process.exit()" rokta hai.`,
    `**Mera seema:** whitelist ke baad bhi Function chala raha; 9**9**9 jaisa bada ganit ya 1/0 maine nahi jaancha. Asli me proper expression parser.`,
    `**Weather (asli, nakli):** chhota dictionary; asli me weather API.`,
    `**Order status (asli, local API):** nakli data; asli me tumhara backend, user ki pehchaan ke saath.`,
    `**Calendar aur email (theory):** likhne wale tools; permission aur insaan ki manzoori zaroori (page 9).`,
    `**Padhna vs likhna:** read tools kam jokhim; write tools par rok.`,
    `**Tool ka jawab chhota:** model ko poora table mat do; sirf kaam ka.`,
    `**Auth:** tool user ke naam par chale, model ke akele par nahi.`,
    `**Judge:** mere nakli tools; asli services nahi.`
  ],
  code:{demo:false,src:`const safeCalc = e => {
  if (!/^[0-9+\\-*/(). ]+$/.test(e)) throw new Error('bad chars');     // whitelist
  return Function('"use strict";return (' + e + ')')();               // proper parser behtar
};
safeCalc('2+3*4');   // 14`,note:NOTE},
  mistakes:[`Calculator tool me eval ya Function bina jaanch ke.`,`Tool ko model ke naam par bina user ke chalana.`],
  quiz:[{q:'Mere naive Function ne typeof process par kya diya?',a:'"object": process tak pahunch hai.'},{q:'Write tools par kya zaroori?',a:'Permission aur insaan ki manzoori.'}],
  recap:`Aam tools: search, DB, calculator, calendar, email; padhne aur likhne ka farq aur suraksha.`,
  can:[`Tool chunna jaanta/jaanti hoon.`,`Calculator ka khatra bata sakta/sakti hoon.`] },
{ i:4, icon:'branch', title:'Agent patterns — ReAct, plan-and-execute, router',
  hook:`Dhyaan: ReAct aur plan-and-execute maine asli model par nahi chalaye; ye theory hai. **Sirf router mera chalaya: 4 sawal ("order A1 kahan", "weather pune", "calculate 1+1", "namaste") ko keyword niyam se orders, weather, calc, chat me baanta. Ye model ka faisla nahi, mere niyam hain.**`,
  points:[
    `**Agent:** LLM jo loop me tools chala kar khud tay karta hai ki agla kadam kya ho (page 13 me farq).`,
    `**ReAct (theory, verify karo):** soch, kaam, nateeja dekho, phir soch: baar-baar. Har kadam par model nateeja dekh kar badalta.`,
    `**Plan-and-execute (theory):** pehle poori yojana likho, phir ek-ek step chalao (aur zaroorat par yojana badlo). Mehnga par lamba kaam saaf.`,
    `**Router (asli, mere niyam):** sawal ko sahi tool ya sub-bot ki taraf bhejna. Mera: orders, weather, calc, chat.`,
    `**Router kab:** kaam alag-alag tarah ke aur har ke liye alag prompt ya tools.`,
    `**Seekha:** router sabse aasaan aur sasta; seedha kuch tay nahi karna padta.`,
    `**ReAct ka risk:** loop lamba, kharcha, bhatak sakta hai; max steps zaroori.`,
    `**Plan ka risk:** yojana galat to saare step galat; jaanch ke saath.`,
    `**Naam alag-alag:** kai tareeke mil-jul kar bhi.`,
    `**Shuru kahan se:** sabse sadha jo kaam kare; agent tabhi jab sach me lage (page 6).`,
    `**Naapo:** steps, kharcha, safalta dar apne test-set par.`,
    `**Judge:** mera router; ReAct aur plan-and-execute nahi chalaye.`
  ],
  code:{demo:false,src:`const route = q => /order|refund/.test(q) ? 'orders'
  : /weather/.test(q) ? 'weather'
  : /calculate/.test(q) ? 'calc' : 'chat';   // mere niyam; asli me model bhi route kar sakta hai`,note:NOTE},
  mistakes:[`Har kaam ke liye poora agent.`,`Bina seema ke ReAct loop.`],
  quiz:[{q:'Router kya karta hai?',a:'Sawal ko sahi tool ya sub-bot ki taraf bhejta hai.'},{q:'Mera router model tha?',a:'Nahi, keyword niyam.'}],
  recap:`ReAct, plan-and-execute, router: sadha jo kaam kare wahi pehle.`,
  can:[`Teen patterns bata sakta/sakti hoon.`,`Router banana jaanta/jaanti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
