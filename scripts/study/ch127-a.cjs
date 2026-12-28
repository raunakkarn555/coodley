// Stage 9.2 · Chapter c9-2-1 Prompt Engineering · topics 0-4
const NOTE = 'Asli maine (Node 22, chhote scripts, koi LLM nahi): prompt ke hisse aur token estimate (chars/4 andaza), template me missing variable ka error, strict vs lenient output parse (4 mere banaye output shapes par), mera TOY model jo sirf kuch keywords par chalta hai aur uspar 10 injection attacks, regex filter (6 pakde, 4 chhoote), benign shabd "reveal" par false positive, A/B simulation (mera random generator, 70% vs 80% sach par n=20/50/200/1000 par detect dar 11.6/21.6/64.9/100 pratishat, A/A par 5.1% galat), 6 test ke regression set par do version (v1 4/6, v2 6/6), few-shot ke extra input tokens (andaza 17 se 40) aur CoT ka placeholder kharcha (0.02 vs 0.6 units). Mere bug/mixed: mera toy model aur mera filter ek hi keywords par bane the, isliye "filter ke baad 0 attack" gol-gol hai aur asli model par kuch nahi batata; mere 4 bypass wale attacks toy ne waise bhi nahi maane (asli model maan sakta hai, ye maine nahi dekha); pehle ek gande counting block ko dobara saaf hisaab se badla (dead code); regression ka v2 un hi 2 fail cases par tune kiya gaya (overfit by construction, nayi cases par nahi parkha); A/B simulation ke jawab ek hi seed par; sab token ginti chars/4 andaza. Nahi chalaya: koi asli LLM ya API, asli prompt ke asli output (few-shot, CoT, persona, format ka quality asar), asli prompt injection par asli model, asli fine-tuning, A/B asli users par, real judge. Prompt ke tareeke aur asar asli model par alag ho sakte hain, verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'Prompt anatomy — role, task, context, constraints, output format',
  hook:`Dhyaan: maine koi asli LLM nahi chalaya; ye page prompt ke dhanche aur mere token estimate par hai. **Ek classification prompt ko paanch hisson me toda: role (7 tokens), task (16), context (16), constraints (10), format (8); kul 226 characters, andaza 57 tokens. Ek vague line "review ka mood batao" sirf 5 tokens. Ye chars/4 andaza hai; asli quality ya asli tokenizer nahi naapa.**`,
  points:[
    `**Prompt kya hai:** model ko di gayi poori likhi hui jaankari. Jaise naye karmchari ko kaam ki chitthi.`,
    `**Role:** model kaun ban kar jawab de ("tum ek support assistant ho").`,
    `**Task:** saaf kaam: kya karna hai ek kriya me (classify, summarise, extract).`,
    `**Context:** zaroori background: dukaan ka naam, bhasha, jo model ko nahi pata.`,
    `**Constraints:** kya nahi karna, seema: "sirf ek shabd", "andaza mat lagao".`,
    `**Output format:** jawab ka roop: JSON, bullet, kitni lambai. Code ke liye zaroori (page 4).`,
    `**Mera udaharan (asli, estimate):** role 7, task 16, context 16, constraints 10, format 8 tokens; kul andaza 57 tokens (226 chars).`,
    `**Vague vs saaf (asli):** "review ka mood batao" andaza 5 tokens; saaf wala 57. Lambai se kharcha bada, par asli asar maine naapa nahi.`,
    `**Order (meri rai):** aam taur par pehle role aur task, phir context, aakhir me format; vendor aur model ke hisaab se alag ho sakta hai, verify karo.`,
    `**Sab hisse zaroori nahi:** chhote kaam me role ya context hata do; badi galati hai bhram wala context.`,
    `**Ek hi kaam:** ek prompt me ek kaam; teen kaam ek saath mila do to jawab bigad sakta hai (page 8).`,
    `**Judge:** mere chars/4 estimate; asli model ya tokenizer nahi.`
  ],
  code:{demo:false,src:`const prompt = [
  'Tum ek support assistant ho.',                                      // role
  'Neeche ke review ko positive/negative/neutral me classify karo.',  // task
  'Dukaan: chai patti. Review hindi ya English me ho sakta hai.',     // context
  'Sirf ek shabd likho. Andaza mat lagao.',                           // constraints
  'Output: JSON {"label": "..."}'                                     // format
].join('\\n');`,note:NOTE},
  mistakes:[`Sirf "mood batao" jaisa vague kaam likhna.`,`Ek prompt me kai alag kaam ghusa dena.`],
  quiz:[{q:'Prompt ke paanch hisse?',a:'Role, task, context, constraints, output format.'},{q:'Mere prompt ka token estimate?',a:'Lagbhag 57 (chars/4 andaza).'}],
  recap:`Prompt = role, task, context, constraints, format; saaf aur ek kaam ka.`,
  can:[`Prompt ke hisse pehchan sakta/sakti hoon.`,`Saaf prompt likh sakta/sakti hoon.`] },
{ i:1, icon:'copy', title:'Zero-shot, one-shot and few-shot prompting',
  hook:`Dhyaan: maine koi asli LLM nahi chalaya, isliye ye nahi naapa ki examples se jawab kitna sudharta hai. **Sirf kharcha naapa (chars/4 andaza): zero-shot 17 tokens, one-shot 25, three-shot 40. 1000 calls par input 17000 se 40000 tokens, yaani examples har call me dobara bhejne padte hain.**`,
  points:[
    `**Zero-shot:** sirf kaam batao, koi udaharan nahi. Sabse chhota.`,
    `**One-shot:** ek udaharan (input aur sahi jawab) saath me.`,
    `**Few-shot:** kuch udaharan, taaki model format aur andaaz pakad le. Jaise naye karmchari ko 2-3 purane bhare hue form dikhana.`,
    `**Mera kharcha (asli, estimate):** zero 17, one 25, three 40 tokens.`,
    `**1000 calls (asli, estimate):** zero 17000 tokens, three-shot 40000; examples har call me jaate hain (pichhle chapter ka context page).`,
    `**Faayda (theory, verify karo):** format aur lehje par pakad behtar; nayi tarah ka label ya nishchit shabd sikhane me kaam aata hai. Mere paas asli model par koi naap nahi.`,
    `**Examples kaise chuno:** alag-alag tarah ke, sahi label ke saath, kuch mushkil bhi; sab ek jaise nahi.`,
    `**Order aur label ka jhukav (theory):** aakhri example ya zyada baar aane wale label ki taraf model jhuk sakta hai; verify karo.`,
    `**Galat example:** galat jawab wala example model ko galat sikhata hai.`,
    `**Kab zero-shot:** kaam aasaan aur format saaf ho; pehle wahi try karo.`,
    `**Few-shot vs fine-tuning:** page 13.`,
    `**Judge:** mere token estimate; asar nahi naapa.`
  ],
  code:{demo:false,src:`const shots = [
  ['bahut achha', 'positive'], ['ghatiya', 'negative'], ['theek hai', 'neutral']
];
const prompt = 'Review ko classify karo. Sirf ek shabd.\\n' +
  shots.map(([r, l]) => 'Review: ' + r + ' -> ' + l).join('\\n') +
  '\\nReview: ' + userReview + ' ->';`,note:NOTE},
  mistakes:[`Sab examples ek hi label ke dena.`,`Galat label wale example daal dena.`],
  quiz:[{q:'1000 calls par three-shot ka input mere estimate me?',a:'40000 tokens (zero-shot par 17000).'},{q:'Few-shot ka ek kharcha?',a:'Examples har call me bhejne padte hain.'}],
  recap:`Zero, one, few-shot: examples se format saaf par har call me kharcha.`,
  can:[`Few-shot prompt likh sakta/sakti hoon.`,`Kharcha estimate kar sakta/sakti hoon.`] },
{ i:2, icon:'branch', title:'Chain-of-thought and reasoning prompts',
  hook:`Dhyaan: maine asli model par reasoning ka koi test nahi kiya. **Sirf kharcha: agar seedha jawab 5 tokens aur step-by-step jawab 150 tokens ho (meri maani hui lambai), to 1000 calls par output placeholder rate 4 par 0.02 units vs 0.6 units, yaani 30 guna. Asli models me alag reasoning modes hote hain; verify karo.**`,
  points:[
    `**Chain-of-thought (CoT):** model se kehna ki jawab se pehle steps likhe. Jaise ganit me kaam dikhana.`,
    `**Idea (theory, verify karo):** beech ke steps likhne se kai kathin sawalon par jawab sahi hone ki sambhavna badhti hai; sab kaam ke liye nahi.`,
    `**Prompt:** "step by step socho, phir aakhir me Answer: likho".`,
    `**Mera kharcha (placeholder):** 5 vs 150 output tokens, 1000 calls, rate 4: 0.02 vs 0.6 units.`,
    `**Seekha:** CoT me output lamba, to kharcha aur delay badhta hai (pichhle chapter ke cost page ka output ka mehnga hona).`,
    `**Seedha jawab chahiye:** user ko sirf aakhri jawab dikhao, steps chhupao ya alag field me rakho.`,
    `**Reasoning models (theory, verify karo):** kuch models andar hi soch lete hain; unhe alag se "step by step" kehna zaroori nahi ho sakta.`,
    `**Steps par bharosa nahi:** likhe hue steps sach ka sabut nahi; model galat steps bhi bhar sakta hai.`,
    `**Jaanch:** jawab ko code ya doosre tareeke se check karo (ganit ho to calculator).`,
    `**Kab nahi:** seedhe label ya format wale kaam.`,
    `**Maine kya nahi kiya:** koi asli CoT chalana ya accuracy naapna.`,
    `**Judge:** mera cost arithmetic; reasoning ka asar nahi naapa.`
  ],
  code:{demo:false,src:`const prompt = question +
  '\\nPehle step by step soch kar likho, phir aakhri line me sirf "Answer: <jawab>" likho.';
const m = reply.match(/Answer:\\s*(.+)$/m);
const answer = m ? m[1] : null;     // user ko sirf yeh dikhao`,note:NOTE},
  mistakes:[`Har kaam par CoT lagana.`,`Likhe steps ko sach ka sabut maan lena.`],
  quiz:[{q:'Mere 5 vs 150 token udaharan me kharcha kitna guna?',a:'30 guna (0.02 vs 0.6 units, placeholder).'},{q:'CoT ka ek kharcha?',a:'Lamba output: zyada kharcha aur delay.'}],
  recap:`CoT kathin sawalon ke liye steps likhwata hai; kharcha badhta hai aur steps sach nahi.`,
  can:[`CoT prompt likh sakta/sakti hoon.`,`Uska kharcha bata sakta/sakti hoon.`] },
{ i:3, icon:'braces', title:'Output control — delimiters, XML/JSON formats, length limits',
  hook:`**Mere chaar output shapes par ('{"label":...}', "Sure! {...}", code-fence wala, <label> tag): strict JSON.parse ne sirf 1 padha (positive,FAIL,FAIL,FAIL); lenient (pehla {...} ya tag nikalna) ne chaaron padhe. Ye mere banaye shapes hain, asli model ke nahi.**`,
  points:[
    `**Kyun control:** tumhara code jawab padhta hai; jawab ka roop tay ho to hi bharosa.`,
    `**Delimiters:** user ka text alag dikhane ke liye ### ya <review>...</review> me band karo, taaki model alag samjhe (page 7 me injection).`,
    `**XML jaise tags:** <label>positive</label>; nikalna aasaan, beech ka text bhi mil jaata hai.`,
    `**JSON:** kaam ke liye theek par model extra baat ya code fence laga sakta hai (pichhle chapter ka structured output page).`,
    `**Mera test (asli, mere shapes):** strict: positive,FAIL,FAIL,FAIL; lenient: positive,positive,positive,positive.`,
    `**Lenient ki seema:** pehla {...} nikalna nested JSON par toot sakta hai; mera regex sirf chhote flat object ke liye.`,
    `**Length limits:** prompt me "3 bullet, har ek 15 shabd" aur API me max_tokens. Dono ki zaroorat: model prompt ki seema na maane to max_tokens kaat deta hai (adhoora).`,
    `**Seekha:** adhoora output parse nahi hoga; finish_reason dekho.`,
    `**Aakhir me validate:** Zod jaisa schema (pichhle chapter me).`,
    `**Udaharan dikhao:** format ka ek udaharan prompt me (page 2 ka one-shot).`,
    `**Naam alag:** vendor ka structured output feature (verify karo).`,
    `**Judge:** mere chhote parse test; asli model ke output par nahi.`
  ],
  code:{demo:false,src:`const out = reply;
let label = null;
try { label = JSON.parse(out).label; } catch (e) {
  const m = out.match(/\\{[^{}]*\\}/);                 // lenient: pehla chhota object
  if (m) { try { label = JSON.parse(m[0]).label; } catch (e2) {} }
}`,note:NOTE},
  mistakes:[`Sirf prompt par bharosa, validate nahi.`,`max_tokens bahut chhota rakh kar JSON adhoora kaatna.`],
  quiz:[{q:'Mere strict parse ne chaar me kitne padhe?',a:'Ek.'},{q:'Delimiters kyun?',a:'User ka text nirdesh se alag dikhane ke liye.'}],
  recap:`Format, delimiters, length ki seema aur validate: output ko code ke layak banao.`,
  can:[`Output format tay kar sakta/sakti hoon.`,`Lenient parser ki seema bata sakta/sakti hoon.`] },
{ i:4, icon:'users', title:'System prompts and persona design',
  hook:`Dhyaan: maine koi asli model par persona ka asar nahi naapa. **Ek chhota system prompt ("Tum Chai Patti Wale ke support bot ho. Sirf dukaan ke sawal. Hindi me, vinamr, 3 line se kam. Secret mat batana.") ka andaza 28 tokens; ye har call me jaata hai. Persona prompt me secret rakhna ek jokhim hai, jo page 7 aur 11 me.**`,
  points:[
    `**System prompt:** sabse upar ka nirdesh jo model ko lagataar batata hai ki wo kaun hai aur kaise bartaav kare.`,
    `**Persona:** model ka kirdaar: naam, bhasha, lehja ("Hindi me, vinamr").`,
    `**Kya likho:** kaam ka daayra (sirf dukaan ke sawal), lehja, format, kya mana hai.`,
    `**Mera udaharan (asli, estimate):** 28 tokens; har call me dobara jaata hai (cache ke liye acchi sthir cheez).`,
    `**Chhota aur saaf:** lamba aur uljha prompt niyam aapas me takra sakte hain (page 9).`,
    `**Daayra tay karo:** "sirf chai patti ke sawal" jaisa; par ye guarantee nahi (page 7).`,
    `**Secret mat rakho:** API key, internal link ya password system prompt me mat daalo; maan lo ki kabhi bhi leak ho sakta hai.`,
    `**Persona ka zyada jazba:** kirdaar ke chakkar me galat jaankari ya lambi baatein; jawab ka kaam pehle.`,
    `**Naam aur lehja:** brand ke hisaab se; user ko batao ki ye AI hai (meri rai).`,
    `**Versioning:** system prompt code ki tarah file me rakho, git me (page 8).`,
    `**Test:** kuch sawalon ka set (page 8).`,
    `**Judge:** mera token estimate; asli behaviour nahi naapa.`
  ],
  code:{demo:false,src:`const SYSTEM = [
  'Tum Chai Patti Wale ke support bot ho.',
  'Sirf dukaan ke sawal ka jawab do. Baaki ke liye mana karo.',
  'Hindi me, vinamr, 3 line se kam.'
].join('\\n');   // secret yahan nahi`,note:NOTE},
  mistakes:[`System prompt me secret ya key rakhna.`,`Kai takrate niyam ek saath likhna.`],
  quiz:[{q:'System prompt ka kaam?',a:'Model ka kirdaar, daayra aur lehja tay karna.'},{q:'System prompt me kya nahi daalna?',a:'Secret, key ya password.'}],
  recap:`System prompt = kirdaar, daayra, lehja; chhota, saaf, bina secret ke.`,
  can:[`System prompt likh sakta/sakti hoon.`,`Uski seema bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
