// Stage 9.3 · Chapter c9-3-3 Evaluating & Testing AI Output · topics 0-4
const NOTE = 'Asli maine (Python 3.13, numpy, scipy, ek run): eval set ka hisaab aur CI ki flakiness ka hisaab mere SIMULATED "versions" par (do nakli answerer jinki sach sahi-dar maine 0.70 aur 0.80 rakhi, koi asli model ya prompt nahi), bootstrap interval, McNemar exact test, 2000 baar dohraya hua simulation, n=100 aur 300 par detect dar, binomial se CI ka galat fail probability; 8 tay kiye hue outputs par exact match, normalised match, regex aur JSON schema check; ek khilauna judge jisme maine 0.15 position bias khud daala aur order-swap consistency naapi; RAG ke liye token-overlap wala faithfulness andaza (bahut moota); PII redaction regex (phone, email, Aadhaar jaisa 12 ank, PAN jaisa) ek nakli text par; 14 din ka nakli monitoring data (day 8 se drift maine daala) par 3-sigma alert; nakli model upgrade ke fixed aur broke counts. Mere bug/mixed: koi asli LLM, LLM-as-judge, asli eval set, asli RAG bot, asli CI ya production traffic nahi chala; "versions" ki accuracy meri maani hui hai, isliye simulation ka nateeja meri chuni hui dar par hai; mere ek draw me v1 0.667 aur v2 0.867 aaya jabki sach 0.70 aur 0.80 tha (shor ka udaharan) aur tab bhi McNemar p 0.146; faithfulness proxy kamzor hai: bani-banai line ko bhi 0.5 aur 0.67 mila kyunki aam shabd (din, me) milte hain; PII regex ne 12 ank ke order id ko Aadhaar jaisa maan liya (false positive) aur naam jaise PII nahi pakadta; monitoring ka 3-sigma alert sirf 5 din ke baseline par tha aur drift (day 8) se ek din pehle day 7 par galat alarm bhi aaya; judge ka bias khud banaya hua hai. Nahi chalaya: asli model par eval, asli judge model, human review loop, asli guardrails library ya moderation API, asli red team, asli production monitoring tool, asli CI pipeline, kisi vendor ka eval product, real judge. Metrics ke naam aur tools verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'target', title:'Why evaluation matters — vibes do not scale',
  hook:`Dhyaan: ye sab mere SIMULATED versions par hai, asli model par nahi. **Maine do nakli answerer banaye (sach dar 0.70 aur 0.80) aur 30 examples par naapa: ek draw me v1 0.667 aur v2 0.867 aaya, par 2000 baar dohraane par n=30 par v2 sirf 78.3% baar upar aaya aur sirf 7.6% baar sach me significant. Chhote set par "mahsoos hua ki behtar hai" shor ho sakta hai.**`,
  points:[
    `**Vibes:** do-chaar sawal try kiye aur "theek lag raha hai". Chhote, chune hue udaharan dhokha dete hain.`,
    `**Eval:** ek tay sawal-jawab ka set aur ek tay score; har badlaav ke baad wahi chalao.`,
    `**Kyun zaroori:** prompt, model ya data badalne par pata chale ki sudhra ya bigda.`,
    `**Mera simulation (asli, nakli):** sach dar 0.70 vs 0.80, n=30: ek draw me 0.667 vs 0.867; 95% bootstrap CI v1 (0.50 se 0.83), v2 (0.73 se 0.97): dono ke interval milte hain.`,
    `**McNemar (asli):** v1 sahi par v2 galat 3, v2 sahi par v1 galat 9; p = 0.146: tab bhi pakka nahi.`,
    `**2000 reruns (asli):** v2 78.3% baar upar, par sirf 7.6% baar p<0.05.`,
    `**Seekha:** n=30 par 10 point ka farq aksar pakda hi nahi jaata; zyada examples ya bade farq chahiye (page 2).`,
    `**Mera seema:** "versions" mere banaye; asli prompts me shor ka size alag hoga.`,
    `**Kya naapein:** sahi hone ka pratishat, format sahi, kharcha, delay, safety.`,
    `**Eval ko code ki tarah:** file me, git me, CI me (page 12).`,
    `**Pehle eval, phir sudhaar:** warna kya sudhra pata nahi.`,
    `**Judge:** mere simulation; asli LLM ya eval nahi.`
  ],
  code:{demo:false,src:`# eval ka dhancha
results = [score(model(q), expected) for q, expected in eval_set]   # 1 ya 0
accuracy = sum(results) / len(results)`,note:NOTE},
  mistakes:[`Chhote set ke ek run par "behtar hai" ghoshit karna.`,`Eval set ko har baar badal dena.`],
  quiz:[{q:'Mere n=30 simulation me v2 kitni baar sach me significant?',a:'7.6% (2000 reruns).'},{q:'Eval kya hai?',a:'Tay sawal-jawab ka set aur tay score jo har badlaav ke baad chalta hai.'}],
  recap:`Vibes shor hain; tay eval set se naapo, aur shor ko samjho.`,
  can:[`Eval ki zaroorat bata sakta/sakti hoon.`,`Shor aur asli farq me antar bata sakta/sakti hoon.`] },
{ i:1, icon:'list', title:'Building an eval set — 20 to 100 real examples with expected answers',
  hook:`**Mere simulation me sample size ka asar: sach 70% vs 80% par n=30 me 7.6% baar significant, n=100 par 30.6%, n=300 par 76.0%. Matlab 20 se 100 examples chhote farq ke liye kam hain, bade farq ke liye theek. Ye mere nakli answerers par hai.**`,
  points:[
    `**Asli examples:** asli users ke sawal (logs se) ya sambhav sawal, nakli ya sirf aasaan nahi.`,
    `**Expected answer:** har sawal ka sahi jawab ya jaanchne ki shart.`,
    `**Kitne:** 20 se 100 se shuru; zyada behtar. Mera simulation: n=30 7.6%, n=100 30.6%, n=300 76.0% baar farq pakda (sach 70 vs 80).`,
    `**Seekha:** chhota farq pakadne ke liye bahut zyada examples; bade farq ke liye kam bhi chalta.`,
    `**Mix:** aasaan, mushkil, ajeeb (edge), galat sawal, jawab na hone wale (no-answer).`,
    `**Label saaf:** do log label karein to kitne milte? (theory).`,
    `**Alag rakho:** tuning aur final test alag (page 1 ka overfit).`,
    `**Versions:** eval set ko version karo; set badle to purane score tulna ke layak nahi.`,
    `**Nayi galtiyan jodo:** production me jo galat gaya use set me daalo.`,
    `**Privacy:** asli user data me secret ya PII hatao (pichhle chapter ka redaction).`,
    `**Hindi aur Hinglish:** apne users ki bhasha ke examples.`,
    `**Judge:** mera sample-size simulation.`
  ],
  code:{demo:false,src:`[
  { "q": "refund kitne din me aata hai", "expected": "7 din", "type": "easy" },
  { "q": "mera account hack ho gaya", "expected": "escalate", "type": "sensitive" },
  { "q": "iphone ka price kya hai", "expected": "no-answer", "type": "out-of-scope" }
]`,note:NOTE},
  mistakes:[`Sirf aasaan examples se set banana.`,`Final test set par prompt tune kar dena.`],
  quiz:[{q:'n=100 par 70 vs 80 ka farq mere simulation me kitni baar pakda?',a:'30.6%.'},{q:'Eval set me kaun si tarah ke examples?',a:'Aasaan, mushkil, edge, galat, no-answer.'}],
  recap:`Asli, mile-jule 20-100+ examples, saaf expected answer, version karke.`,
  can:[`Eval set bana sakta/sakti hoon.`,`Sample size ka asar bata sakta/sakti hoon.`] },
{ i:2, icon:'check', title:'Automatic checks — exact match, regex, JSON schema validity, unit tests',
  hook:`**8 tay kiye hue outputs par (expected "7 din"): exact match 1, normalised (chhote akshar, vishraam chinh hata kar) 2, regex (7 ya saat, din ya days) 6, JSON schema (days integer) 1. Regex ne "Refund 7 din me aata hai", "saat din", "7 days", "7  din" ko bhi sahi maana, exact ne nahi. Ye mere chune hue 8 outputs hain.**`,
  points:[
    `**Exact match:** jawab bilkul expected jaisa. Saaf par bahut sakht: "7 Din." galat ho gaya.`,
    `**Mera run (asli):** exact 1 of 8; normalised 2 of 8.`,
    `**Regex:** matlab ka dhancha pakda: "7 ya saat, din ya days". 6 of 8 sahi: kuch sahi jawab jo exact ne chhode.`,
    `**Regex ka khatra:** zyada udaar ho to galat bhi sahi ho jaye; mere 8 me galat wale ("nahi pata", JSON ka "days": 7 alag format) bahar the.`,
    `**JSON schema check:** format sahi hai? Mere run me 1 of 8 ({"days": 7}).`,
    `**Unit tests:** code jawab ho to tests chalao (pichhle chapter ke tests).`,
    `**Seekha:** automatic checks sasti, tez, dohraane layak; par matlab ki poori samajh nahi (page 4).`,
    `**Kaun si kab:** format ke liye schema; chhote tay jawab ke liye exact ya regex; code ke liye tests.`,
    `**Galat dono taraf:** false negative (sahi par reject) aur false positive (galat par accept); dono naapo.`,
    `**Kai checks milao:** format pehle, phir jawab ki jaanch.`,
    `**Score ek number nahi:** kaun si jaanch fail hui, ye bhi log karo.`,
    `**Judge:** mere 8 outputs.`
  ],
  code:{demo:false,src:`const exact = o => o === expected;
const norm  = o => o.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim() === expected;
const rx    = o => /\\b(7|saat)\\s*(din|days)\\b/i.test(o);`,note:NOTE},
  mistakes:[`Sirf exact match se LLM ka score nikalna.`,`Udaar regex se galat jawab bhi sahi maan lena.`],
  quiz:[{q:'Mere 8 outputs par exact match kitne sahi?',a:'1.'},{q:'Regex ne kitne sahi maane?',a:'6.'}],
  recap:`Exact, regex, schema aur tests: sasti automatic jaanch; sakht ya udaar dono ka nuksaan.`,
  can:[`Automatic check likh sakta/sakti hoon.`,`False negative aur positive samjha sakta/sakti hoon.`] },
{ i:3, icon:'sliders', title:'LLM-as-judge — rubrics, pairwise comparison, bias risks',
  hook:`Dhyaan: maine koi LLM judge nahi chalaya; ye ek khilauna judge hai jisme maine khud 0.15 position bias daala. **Barabar quality ke do jawab par wo A ko 65.4% baar chunta hai; order badalne (swap) par uski consistency 56.0% (1.0 matlab koi bias nahi). Isliye pairwise judge me dono order chalao.**`,
  points:[
    `**LLM-as-judge:** ek model se doosre model ke jawab ko score karwana (rubric ke saath).`,
    `**Rubric:** saaf pemana: "sahi jaankari 0-2, saaf bhasha 0-2". Vague "achha hai?" nahi.`,
    `**Pairwise:** do jawab A aur B dikha kar kaun behtar.`,
    `**Mera khilauna judge (asli, nakli):** barabar quality par A 65.4% baar (meri daali 0.15 position bias).`,
    `**Order swap (asli):** A-B aur B-A dono me judge ki consistency 56.0%.`,
    `**Seekha:** position bias ko pakadne ke liye dono order chalao, ya sirf wahi maano jahan dono me nateeja same.`,
    `**Mera seema:** bias meri banayi hui hai; asli judge models ka bias kitna hota hai maine nahi naapa.`,
    `**Doosre bias (theory, verify karo):** lamba jawab pasand, apne model ka jawab pasand.`,
    `**Judge ko jaanch:** kuch examples insaan se label karwa kar judge se milao.`,
    `**Judge ka kharcha:** har jawab par ek aur call.`,
    `**Kab:** jahan exact match nahi chalta (kahani, samjhana); phir bhi insaan ke saath.`,
    `**Judge (is page ka):** mera khilauna; asli LLM judge nahi chala.`
  ],
  code:{demo:false,src:`async function pairwise(q, a, b) {
  const r1 = await judge(q, a, b);                  // 'A' ya 'B'
  const r2 = await judge(q, b, a);                  // order badlo
  if ((r1 === 'A') === (r2 === 'B')) return r1 === 'A' ? 'a' : 'b';
  return 'tie';                                     // judge consistent nahi
}`,note:NOTE},
  mistakes:[`Judge ke nateeje ko bina insaani jaanch ke sach maan lena.`,`Sirf ek order me pairwise chalana.`],
  quiz:[{q:'Mere khilaune judge ne barabar quality par A kitni baar chuna?',a:'65.4%.'},{q:'Position bias kaise pakdein?',a:'Dono order me chalao (swap).'}],
  recap:`Judge ko rubric do, dono order chalao, aur insaan se jaanchte raho.`,
  can:[`Rubric likh sakta/sakti hoon.`,`Position bias ki jaanch bata sakta/sakti hoon.`] },
{ i:4, icon:'search', title:'RAG evaluation — retrieval recall, faithfulness, answer relevance',
  hook:`Dhyaan: mera faithfulness andaza bahut moota (shabd-overlap) hai. **Context me jo likha tha ("Refund 7 din me aata hai") usko 1.0 mila; bani-banai lines ("Refund turant 24 ghante me bank me aata hai." aur "Delivery free hai.") ko 0.5 aur 0.67; yaani aam shabd (din, me, aata hai) milne se galat line bhi theek-si dikhi. Retrieval recall (pichhle chapter me): 20 sawal par 19/20 @1, 20/20 @3, par aasaan sawal.**`,
  points:[
    `**RAG ke do hisse:** retrieval (sahi chunk mila?) aur generation (jawab context par tika, sawal ka tha?).`,
    `**Retrieval recall@k:** sahi chunk top k me aaya? Pichhle chapter ka run: 19/20 @1, 20/20 @3 (aasaan sawal).`,
    `**Faithfulness:** jawab sirf context par tika? (kuch naya na jude).`,
    `**Answer relevance:** jawab sawal ka tha?`,
    `**Mera faithfulness proxy (asli, moota):** line ke shabdon ka context se overlap. Grounded 1.0; bani hui lines 0.5 aur 0.67.`,
    `**Seekha:** overlap kamzor; galat par bhi aam shabd se oonchha score; ise akela mat maano.`,
    `**Behtar (theory, verify karo):** LLM judge ya claim-by-claim jaanch; insaani label.`,
    `**Alag naapo:** galat jawab ka karan retrieval ya generation? Dono ke score alag.`,
    `**No-answer examples:** set me wo sawal jinka jawab docs me nahi.`,
    `**Citation jaanch:** cited chunk me wo baat sach me hai? (pichhle chapter ka checker sirf maujoodgi).`,
    `**Naapo version-wise:** chunking ya prompt badla to dono score.`,
    `**Judge:** mere chhote proxy; asli RAG eval nahi.`
  ],
  code:{demo:false,src:`const tok = s => new Set(s.toLowerCase().match(/[a-z0-9]+/g) || []);
const faith = (sentence, ctx) => [...tok(sentence)].filter(w => tok(ctx).has(w)).length / tok(sentence).size;   // moota proxy`,note:NOTE},
  mistakes:[`Faithfulness ke liye sirf shabd-overlap par bharosa.`,`Retrieval aur generation ko ek score me milana.`],
  quiz:[{q:'Mere proxy ne bani hui line ko kya score diya?',a:'0.5 aur 0.67 (galat par bhi theek-sa).'},{q:'RAG eval ke teen naap?',a:'Retrieval recall, faithfulness, answer relevance.'}],
  recap:`RAG eval: retrieval aur generation alag naapo; moote proxy se dhokha na khaao.`,
  can:[`RAG eval ke metrics bata sakta/sakti hoon.`,`Proxy ki seema bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
