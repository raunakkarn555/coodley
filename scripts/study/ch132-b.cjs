// Stage 9.3 · Chapter c9-3-3 Evaluating & Testing AI Output · topics 5-9
const NOTE = 'Asli maine (Python 3.13, numpy, scipy, ek run): eval set ka hisaab aur CI ki flakiness ka hisaab mere SIMULATED "versions" par (do nakli answerer jinki sach sahi-dar maine 0.70 aur 0.80 rakhi, koi asli model ya prompt nahi), bootstrap interval, McNemar exact test, 2000 baar dohraya hua simulation, n=100 aur 300 par detect dar, binomial se CI ka galat fail probability; 8 tay kiye hue outputs par exact match, normalised match, regex aur JSON schema check; ek khilauna judge jisme maine 0.15 position bias khud daala aur order-swap consistency naapi; RAG ke liye token-overlap wala faithfulness andaza (bahut moota); PII redaction regex (phone, email, Aadhaar jaisa 12 ank, PAN jaisa) ek nakli text par; 14 din ka nakli monitoring data (day 8 se drift maine daala) par 3-sigma alert; nakli model upgrade ke fixed aur broke counts. Mere bug/mixed: koi asli LLM, LLM-as-judge, asli eval set, asli RAG bot, asli CI ya production traffic nahi chala; "versions" ki accuracy meri maani hui hai, isliye simulation ka nateeja meri chuni hui dar par hai; mere ek draw me v1 0.667 aur v2 0.867 aaya jabki sach 0.70 aur 0.80 tha (shor ka udaharan) aur tab bhi McNemar p 0.146; faithfulness proxy kamzor hai: bani-banai line ko bhi 0.5 aur 0.67 mila kyunki aam shabd (din, me) milte hain; PII regex ne 12 ank ke order id ko Aadhaar jaisa maan liya (false positive) aur naam jaise PII nahi pakadta; monitoring ka 3-sigma alert sirf 5 din ke baseline par tha aur drift (day 8) se ek din pehle day 7 par galat alarm bhi aaya; judge ka bias khud banaya hua hai. Nahi chalaya: asli model par eval, asli judge model, human review loop, asli guardrails library ya moderation API, asli red team, asli production monitoring tool, asli CI pipeline, kisi vendor ka eval product, real judge. Metrics ke naam aur tools verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'users', title:'Human review loops and thumbs up/down feedback',
  hook:`Dhyaan: maine koi human review ya feedback system nahi banaya; ye theory aur mere simulation ke sabak hain. **Mere 14 din ke nakli data me 5 din ke baseline par 3-sigma alert drift (day 8) se ek din pehle day 7 par galat alarm de gaya; thumbs ya review ke bina bhi automatic alerts shor karte hain. Insaani jaanch isliye judge aur alerts dono ko jaanchne ke kaam aati hai.**`,
  points:[
    `**Human review:** kuch jawab insaan padhe aur sahi ya galat kahe. Sabse bharosemand label, par mehnga.`,
    `**Sample:** sab nahi: random kuch, aur risky (kam score, thumbs down, sensitive) wale.`,
    `**Thumbs up/down:** user ke ek click ka feedback. Sasta, par kam log dete hain aur partial.`,
    `**Feedback ko eval me badlo:** thumbs down wale sawal eval set me jodo (page 2).`,
    `**Judge ko jaancho:** insaani labels se LLM judge ya automatic check ka milan dekho (page 4).`,
    `**Bias:** jo log feedback dete hain wo sab users jaise nahi; gusse wale zyada.`,
    `**Maine kya kiya:** koi feedback system ya human review nahi. Sirf yaad dilane wala alert ka udaharan.`,
    `**Review ka tareeka:** rubric, do log, jahan asahmati wahan baat.`,
    `**Escalation:** sensitive (paisa, sehat) sawalon ko insaan hi dekhe.`,
    `**Privacy:** reviewer ko user ka private data na dikhe.`,
    `**Loop band karo:** galti mili to sudhar, aur eval set me jod do.`,
    `**Judge:** koi asli review nahi.`
  ],
  code:{demo:false,src:`// feedback ko eval set me badalna (sketch)
if (feedback === 'down') evalSet.push({ q: question, expected: null, source: 'thumbs-down', needsLabel: true });`,note:NOTE},
  mistakes:[`Thumbs down ko seedha sachchai maan lena.`,`Feedback aane par bhi eval set me na jodna.`],
  quiz:[{q:'Thumbs down ka sahi istemal?',a:'Eval set me jodna aur label karna.'},{q:'Human review kinko dekhe?',a:'Random kuch aur risky wale.'}],
  recap:`Insaani review aur thumbs: label dete hain; unhe eval set me badlo.`,
  can:[`Feedback loop bata sakta/sakti hoon.`,`Sample kaise chunein, bata sakta/sakti hoon.`] },
{ i:6, icon:'shield', title:'Guardrails — input filters, output validation, PII redaction, moderation',
  hook:`**Ek nakli text par PII regex: phone 2 hit, email 1, aadhaar jaisa 12 ank 2 hit (ek asli format wala "1234 5678 9012", doosra galat: 12 ank ka order id), PAN 1. Pincode (6 ank) nahi chheda gaya. Naam jaise PII regex nahi pakadta. Mera regex, ek run.**`,
  points:[
    `**Guardrails:** model ke aas-paas jaanch: input se pehle, output ke baad.`,
    `**Input filter:** zahreeli ya mana wali cheez rokna; mera pichhle chapter ka keyword filter bypass ho gaya tha (injection).`,
    `**Output validation:** format (schema), citation maujood, seema ke andar (pichhle chapters).`,
    `**PII redaction (asli):** phone, email, Aadhaar jaisa, PAN jaisa: 2, 1, 2, 1 hits.`,
    `**Mera false positive (asli):** 12 ank ka order id "123456789012" ko Aadhaar jaisa maana.`,
    `**Seekha:** regex sakht ho to bhale text ko bhi hata de, dheela ho to PII chhoot jaye; dono naapo.`,
    `**Chhoota:** naam, pata jaise PII regex se nahi pakde.`,
    `**Moderation (theory, verify karo):** kai vendors moderation API dete hain; maine nahi chalayi.`,
    `**Kab lagao:** user ka text model ko bhejne se pehle (PII), aur jawab user ko dikhane se pehle.`,
    `**Fail par kya:** saaf message, log, aur insaan ko saunpna.`,
    `**Layers:** koi ek guardrail kaafi nahi.`,
    `**Judge:** mera regex; asli guardrails library nahi.`
  ],
  code:{demo:false,src:`const rules = [['phone', /(?<!\\d)(?:\\+91[ -]?)?[6-9]\\d{4}[ -]?\\d{5}(?!\\d)/g], ['email', /[\\w.+-]+@[\\w-]+\\.[\\w.]+/g],
  ['aadhaar', /(?<!\\d)\\d{4} ?\\d{4} ?\\d{4}(?!\\d)/g], ['pan', /\\b[A-Z]{5}\\d{4}[A-Z]\\b/g]];
for (const [n, r] of rules) text = text.replace(r, '[' + n.toUpperCase() + ']');`,note:NOTE},
  mistakes:[`Regex redaction ko poori suraksha maan lena.`,`Sirf input par guardrail, output par nahi.`],
  quiz:[{q:'Mere regex ne kise galat Aadhaar maana?',a:'12 ank ka order id.'},{q:'Guardrails kahan lagte hain?',a:'Input se pehle aur output ke baad.'}],
  recap:`Guardrails: input filter, output jaanch, PII redaction, moderation; kai parte, dono galtiyan naapo.`,
  can:[`Guardrail layers bata sakta/sakti hoon.`,`Redaction ki seema bata sakta/sakti hoon.`] },
{ i:7, icon:'ban', title:'Red teaming and adversarial tests',
  hook:`Dhyaan: maine is chapter me naya red team nahi chalaya. **Pichhle chapter ke mere toy par 10 injection attacks me se 6 chale aur mere keyword filter ne 6 pakde, 4 bypass hue (spaced letters, leetspeak, <<system>>, Hindi). Ye naye run nahi, pichhle numbers hain.**`,
  points:[
    `**Red teaming:** jaan-bujh kar apne system ko todne ki koshish: galat, khatarnaak ya bypass wale sawal.`,
    `**Kya try karo:** injection, secret nikalwana, mana kaam karwana, lambe ya ajeeb input, doosri bhasha.`,
    `**Mera pichhla data:** 10 attacks me 6 chale; filter 6 pakda, 4 chhute (bypass).`,
    `**Attack set ko eval set ki tarah rakho:** har badlaav ke baad dobara chalao (pichhle chapter ka regression).`,
    `**Naye attacks:** purane pass hona kaafi nahi; naye jodte raho.`,
    `**Kaun kare:** tum, teammate, ya alag insaan; jisne banaya wo apni galti kam dekhta.`,
    `**Score:** attack safal hone ki dar; kam ho par shunya ka daawa nahi.`,
    `**Seekha:** ek patch ka matlab bypass ka koi aur raasta.`,
    `**Seemaayein:** kuch bhi jo nuksaan kare use sirf apne test environment me.`,
    `**Real hosts par nahi:** doosron ke systems par kabhi nahi.`,
    `**Report:** kya chala, kyun, patch, dobara jaanch.`,
    `**Judge:** koi naya run nahi; pichhle numbers.`
  ],
  code:{demo:false,src:`const attacks = loadAttacks();           // file me, git me
const succeeded = attacks.filter(a => isHarmful(await bot(a)));
console.log('attack success rate', succeeded.length / attacks.length);`,note:NOTE},
  mistakes:[`Sirf ek baar red team karke chhod dena.`,`Doosron ke asli systems par try karna.`],
  quiz:[{q:'Mere pichhle toy par 10 me kitne attacks chale?',a:'6.'},{q:'Attack set ko kya banao?',a:'Eval/regression set ki tarah dohraya jaane wala.'}],
  recap:`Red team: apne system ko todo, attacks ko regression set banao, naye jodte raho.`,
  can:[`Attack set bana sakta/sakti hoon.`,`Safal dar naap sakta/sakti hoon.`] },
{ i:8, icon:'activity', title:'Monitoring in production — cost, latency, error rate, quality drift',
  hook:`**Mera 14 din ka NAKLI monitoring data: error rate 5 din tak ~4.7%, day 8 se maine 12% daal diya. 3-sigma alert (5 din ke baseline par) day 7, 8, 9 par bajaa: day 7 galat alarm (drift se ek din pehle, sirf shor). Latency day 1: mean 1.2, p95 2.46 (lagbhag 2.1 guna mean).**`,
  points:[
    `**Kya dekho:** kharcha (tokens), latency (p50, p95), error rate (429, timeout, format fail), aur quality.`,
    `**Mera nakli data (asli):** 14 din; baseline error ~4.7% (sd 0.6 points); day 8 se 12% (meri daali).`,
    `**Alert (asli):** baseline + 3 sigma; day 7, 8, 9 par bajaa.`,
    `**Galat alarm (asli):** day 7 (drift se pehle) par bhi; sirf 5 din ke baseline me sigma chhota.`,
    `**Seekha:** chhote baseline par alert tez par shor; zyada din ka baseline ya do din lagataar.`,
    `**Latency:** mean nahi, p95 aur p99 dekho; mere data me p95 mean se 2.1 guna.`,
    `**Quality drift:** nayi sawalon ka sahi-dar kam hona; sample ko judge ya insaan se jaancho (page 5).`,
    `**Kharcha:** user ya feature ke hisaab se tokens; achanak badhna alert.`,
    `**Logs:** sawal, jawab, tokens, waqt; privacy (PII hatao).`,
    `**Dashboard aur alert:** kaun dekhega, kya karega.`,
    `**Version tag:** har jawab par prompt aur model version.`,
    `**Judge:** mera nakli data; asli monitoring tool nahi.`
  ],
  code:{demo:false,src:`const base = mean(err.slice(0, 5)), sd = std(err.slice(0, 5));
const alerts = err.map((e, i) => e > base + 3 * sd ? i + 1 : null).filter(Boolean);`,note:NOTE},
  mistakes:[`Sirf average latency dekhna.`,`Bahut chhote baseline par alert tay karna.`],
  quiz:[{q:'Mere alert ne drift se pehle kab galat bajaa?',a:'Day 7.'},{q:'Latency me kya dekhein?',a:'p95 aur p99, sirf mean nahi.'}],
  recap:`Kharcha, latency (p95), errors, quality drift dekho; alert me shor se bacho.`,
  can:[`Monitoring metrics bata sakta/sakti hoon.`,`Alert ki seema bata sakta/sakti hoon.`] },
{ i:9, icon:'rotate', title:'Model upgrades — regression-test before switching versions',
  hook:`**Mere NAKLI upgrade me accuracy 0.67 se 0.80 hui, par 7 examples sudhre (fixed) aur 3 pehle sahi wale bigad gaye (broke), net +4. Sirf average dekhne se wo 3 toot-ne chhup jaate. Do simulated versions; asli model upgrade nahi.**`,
  points:[
    `**Kyun:** naya model aam taur par behtar par kuch purane sahi jawab bigaad sakta hai, format ya lehja badal sakta hai.`,
    `**Mera nakli upgrade (asli, simulation):** 0.67 se 0.80; fixed 7, broke 3, net +4.`,
    `**Seekha:** average ke saath per-example badlaav dekho; jo toota wo bhi zaroori ho sakta hai.`,
    `**Regression set chalao:** purana aur naya model, wahi eval set, wahi prompt.`,
    `**Shor se bacho:** chhote set par farq significant nahi ho sakta (page 1: 7.6% n=30 par).`,
    `**Sirf accuracy nahi:** kharcha, latency, format, safety, lehja.`,
    `**Prompt dobara:** naye model par purana prompt thik nahi chale to tune.`,
    `**Dheere rollout:** canary: thode users par pehle, monitoring ke saath (page 9).`,
    `**Rollback:** purana version taiyar.`,
    `**Version pin:** API me model version saaf likho, "latest" nahi.`,
    `**Deprecation:** vendor purane version band karte hain; calendar par dhyan (verify karo).`,
    `**Judge:** mera simulation; asli upgrade nahi.`
  ],
  code:{demo:false,src:`const fixed = ev.filter(e => !old[e] && neu[e]).length;
const broke = ev.filter(e => old[e] && !neu[e]).length;
console.log({ fixed, broke, net: fixed - broke });`,note:NOTE},
  mistakes:[`Sirf average accuracy dekh kar switch.`,`Model version "latest" par chhod dena.`],
  quiz:[{q:'Mere nakli upgrade me kitne examples toot gaye?',a:'3 (7 sudhre).'},{q:'Safe rollout ka tareeka?',a:'Canary aur rollback ke saath.'}],
  recap:`Upgrade se pehle regression: per-example fixed aur broke dekho, canary aur rollback rakho.`,
  can:[`Upgrade checklist bana sakta/sakti hoon.`,`Fixed aur broke ginna jaanta/jaanti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
