// Stage 9.3 · Chapter c9-3-1 Tool Calling & Agent Basics · topics 10-13
const NOTE = 'Asli maine (Node 22, zod, ajv, ek run, sab 127.0.0.1 par): mera apna RULE-BASED mock model (koi LLM nahi; wo keywords dekh kar tool_calls ya text deta hai), mere tools (weather ka chhota nakli dictionary, calculator, order status ka nakli data, refund), JSON-schema (ajv) se arguments ki jaanch, tool-calling loop aur max-steps ki seema, runaway loop (mock jaan-bujh kar tool bulata rehta hai), human approval (refund: denied, approved, bina approver), parallel vs sequential (3 tools x 100 ms: 302 ms vs 101 ms), ek chhota router, trace entries, memory ka token estimate (chars/4: 1393 vs 227), ek khilauna JSON-RPC stdio server (MCP jaisa, asli MCP SDK ya protocol nahi), aur ek support-routing script (FAQ shabd-overlap, local order API, escalate; 6 sawal). Mere bug/mixed: model rule-based hai, isliye loop "chalta hai" meri banawat se, asli model ke tool chunav, galat arguments ya hallucinated tool ka behaviour nahi dikha; calculator ek regex whitelist + Function hai, poora safe parser nahi (bade ghaatank jaise 9**9**9 ya 1/0 par kuch nahi jaancha); naive Function ka process dekh pana sirf typeof se dikhaya, koi harmful kaam nahi chalaya; max-steps 5 meri chuni hui; parallel timing ek run; MCP wala hissa sirf JSON-RPC jaisa ek chhota toy, asli MCP spec ya SDK nahi (verify karo); support agent ke 6 sawal mere aasaan likhe, aur routing mere niyam ka nateeja hai (model ka faisla nahi). Nahi chalaya: asli LLM ya uska tool-calling API, asli web search, database, calendar, email tools, ReAct ya plan-and-execute asli model par, LangChain/agent frameworks, asli MCP server, sandboxing (container ya VM), asli observability tool, real judge. Vendor ke tool-calling field naam aur MCP ki details verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clipboard', title:'Practice: build a weather + calculator tool-calling assistant in Node.js',
  hook:`Dhyaan: asli judge aur asli LLM nahi; mera rule-based mock model. **Mere chhote assistant ne chalaya: weather delhi (31), calculate 2+3*4 (14), unknown city par error, galat argument {city: 5} par rejected, aur runaway loop 5 steps par roka. Asli model par ye kaam alag ho sakte hain; tumhara kaam asli model ke saath.**`,
  points:[
    `**Kaam:** Node.js me assistant jo weather aur calculator tools model ke maangne par chalaye.`,
    `**Mera chalaya hua (asli, mock model):** weather delhi: 31; calculate 2+3*4: 14; "hello": koi tool nahi.`,
    `**Error (asli):** unknown city par "Tool error: unknown city" lauta.`,
    `**Galat args (asli):** {city: 5} ajv se rejected.`,
    `**Runaway (asli):** jaan-bujh kar har baar tool maangne wala mock 5 steps par roka.`,
    `**Mera bug/seema:** model rule-based, isliye "chalta hai" meri banawat se; asli model ke galat tool ya galat arguments nahi dekhe.`,
    `**Steps:** tools define (schema), loop likho, ajv jaanch, error lautao, max steps, asli model se jodo.`,
    `**Calculator:** whitelist + Function chala; proper parser behtar (maine bada ganit nahi jaancha).`,
    `**Asli weather:** nakli dictionary ki jagah weather API (maine nahi chalayi).`,
    `**Test:** 10 sawal (tool chahiye ya nahi) likho; sahi tool chuna?`,
    `**Log:** har step ka trace (page 10).`,
    `**Judge:** asli judge nahi chala; mera mock.`
  ],
  code:{demo:false,src:`const tools = {
  get_weather: { schema: weatherSchema, run: a => lookupWeather(a.city) },
  calculator:  { schema: calcSchema,    run: a => ({ result: safeCalc(a.expr) }) }
};
// loop: model -> tool_calls -> ajv jaanch -> run -> result -> model (max 5 steps)`,note:NOTE},
  mistakes:[`Asli model ke bina "kaam karta hai" maan lena.`,`Max steps na lagana.`],
  quiz:[{q:'Mere mock me "weather delhi?" ka nateeja?',a:'31 degree (nakli data).'},{q:'Runaway par kya roka?',a:'Max steps (5).'}],
  recap:`Weather aur calculator tools ka loop; mera mock par chalaya, asli model par tumhara kaam.`,
  can:[`Tool-calling assistant ka dhancha bana sakta/sakti hoon.`,`Seemaayein lagana jaanta/jaanti hoon.`] },
{ i:11, icon:'users', title:'Build: a support agent that searches FAQs (RAG), checks order status via an API tool and escalates when unsure',
  hook:`Dhyaan: LLM wala agent maine nahi banaya; mera routing mere niyam ka hai. **6 sawalon par: "refund kitne din me aata hai" faq, "order A1 kahan hai" api, "order ZZ9 kahan hai" escalate (order nahi mila), "mera account hack ho gaya" escalate, "delivery kitne din lagenge" faq, "password reset kaise karein" faq. Ye model ka faisla nahi, mere shabd-overlap aur niyam.**`,
  points:[
    `**Kaam:** support bot: FAQ se jawab, order ka status API se, aur na pata ho to insaan ko saunpna.`,
    `**Mera chalaya (asli, niyam-wala):** faq, api, escalate, escalate, faq, faq (6 sawal).`,
    `**FAQ search:** shabd-overlap (kam se kam 2 shabd mile to jawab); nahi to escalate (pichhle chapter ka no-answer).`,
    `**Order API (asli, local):** 127.0.0.1 par chhota server; A1 mila, ZZ9 par 404 se escalate.`,
    `**Escalate:** "pakka nahi, insaan ko bheja"; sensitive sawal (hack, paisa) hamesha insaan ko.`,
    `**Mera bug/seema:** sawal aasaan aur mere likhe; threshold 2 shabd meri chuni hui; LLM nahi.`,
    `**LLM jodna (nahi kiya):** model tools (faq_search, order_status, escalate) chune; mera niyam fallback.`,
    `**Order ka user:** sirf apne order dikhao (ACL, pichhle chapter ka page).`,
    `**Escalate me kya bhejo:** sawal, chunks, tools ke result, taaki insaan ko dobara na poochna pade.`,
    `**Naapo:** kitne sahi, kitne galat escalate, kitne bina zaroorat escalate.`,
    `**Safety:** refund jaisi write kaarwai par manzoori (page 9).`,
    `**Judge:** mera niyam; asli judge nahi.`
  ],
  code:{demo:false,src:`async function support(q) {
  const o = q.match(/order (\\w+)/i);
  if (o) { const r = await fetch(BASE + '/orders/' + o[1].toUpperCase()); return r.ok ? await r.json() : escalate(q); }
  const [score, answer] = faqSearch(q);
  return score >= 2 ? answer : escalate(q);
}`,note:NOTE},
  mistakes:[`Sensitive sawalon par bot ka akele jawab.`,`Escalate ke saath context na bhejna.`],
  quiz:[{q:'"order ZZ9" par mera bot kya karta hai?',a:'Escalate (API 404).'},{q:'Escalate kab?',a:'Jab pakka na ho ya sawal sensitive ho.'}],
  recap:`Support agent: FAQ, order tool, escalate; mera sirf niyam-wala tukda.`,
  can:[`Support agent ka design bata sakta/sakti hoon.`,`Escalation niyam bana sakta/sakti hoon.`] },
{ i:12, icon:'mic', title:'Interview: What is the difference between an agent and a simple LLM call?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere mock ke runs se: simple call 1 step ("hello" par), tool wala 2 steps; runaway par 5 steps par roka; 3 tools sequential 302 ms vs parallel 101 ms.**`,
  points:[
    `**Simple LLM call:** ek sawal, ek jawab, koi loop nahi. Jaise ek sawal puchha, ek jawab.`,
    `**Agent:** model tools ke saath loop me khud tay karta hai agla kadam jab tak kaam na ho.`,
    `**Mera data (asli, mock):** "hello": 1 step; "weather delhi": 2 steps.`,
    `**Zyada khula:** agent kai steps, tools; behtar par kharcha, delay, aur galti ka jokhim badhta.`,
    `**Seema:** runaway par 5 steps par roka (max steps).`,
    `**Workflow bich me:** raasta tay to workflow, model tay kare to agent.`,
    `**Kab simple:** ek hi kaam, tool ki zaroorat nahi.`,
    `**Kab agent:** kaam ke kadam pehle se tay nahi.`,
    `**Kharcha:** har step par poori history dobara (pichhle chapters).`,
    `**Safety:** agent ko adhikaar kam aur write par manzoori.`,
    `**Pitfall:** har chatbot ko "agent" kehna.`,
    `**Judge:** mera tareeka; mock ke chhote runs.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. simple call: ek sawal, ek jawab
2. agent: model + tools + loop, khud kadam tay
3. agent ke trade-off: kharcha, delay, jokhim; isliye seemaayein
4. pehle simple ya workflow, agent tab jab zaroori`,note:NOTE},
  mistakes:[`Simple call ko agent kehna.`,`Agent ki seemaayein bhool jaana.`],
  quiz:[{q:'Agent me simple call se zyada kya?',a:'Tools ke saath loop aur khud tay kiye kadam.'},{q:'Agent ka ek jokhim?',a:'Kharcha, delay aur galat kaarwai.'}],
  recap:`Simple call ek jawab; agent tools ke saath loop me khud tay karta hai.`,
  can:[`Saaf farq bata sakta/sakti hoon.`,`Trade-off maan sakta/sakti hoon.`] },
{ i:13, icon:'ban', title:'Interview: How do you stop an agent from taking harmful or runaway actions?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi; sandbox maine nahi chalaya. **Mere chhote tests: runaway loop 5 steps par roka; refund bina approver ke denied; galat argument {city: 5} ajv se rejected; naive Function process tak pahunchta tha.**`,
  points:[
    `**Runaway:** max steps (mera 5), paise ya token ki seema, timeout.`,
    `**Mera data (asli):** runaway loop 5 steps par roka.`,
    `**Harmful:** kam adhikaar: sirf zaroori tools (allowlist); padhne aur likhne alag.`,
    `**Write par manzoori (asli):** refund: approver ke bina denied; mana kiya to denied; haan par chala.`,
    `**Input jaanch (asli):** schema se arguments: {city: 5} rejected.`,
    `**Tool ki suraksha (asli):** naive Function ne process tak pahunch dikhayi; whitelist ya proper parser.`,
    `**Sandbox (theory):** risky code alag container ya VM me.`,
    `**Server par permission:** user ki pehchaan par.`,
    `**Audit log aur alerts:** achanak zyada steps ya kharcha.`,
    `**Prompt injection:** tool ya retrieved text ko nirdesh na maano.`,
    `**Reversible:** draft, undo.`,
    `**Judge:** mera tareeka; mock ke runs.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. seemaayein: max steps, budget, timeout
2. kam adhikaar: allowlist, read vs write
3. write par insaan ki manzoori; server par permission
4. schema jaanch, sandbox, audit log, alerts`,note:NOTE},
  mistakes:[`Sirf prompt me "mat karna" likhna.`,`Write tools ko bina manzoori ke dena.`],
  quiz:[{q:'Runaway rokne ka pehla upay?',a:'Max steps (aur budget, timeout).'},{q:'Write action par kya?',a:'Insaan ki manzoori.'}],
  recap:`Seemaayein, kam adhikaar, write par manzoori, schema jaanch, sandbox, audit log.`,
  can:[`Saaf jawab de sakta/sakti hoon.`,`Layered safety bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
