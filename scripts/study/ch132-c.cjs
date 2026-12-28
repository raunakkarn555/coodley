// Stage 9.3 · Chapter c9-3-3 Evaluating & Testing AI Output · topics 10-13
const NOTE = 'Asli maine (Python 3.13, numpy, scipy, ek run): eval set ka hisaab aur CI ki flakiness ka hisaab mere SIMULATED "versions" par (do nakli answerer jinki sach sahi-dar maine 0.70 aur 0.80 rakhi, koi asli model ya prompt nahi), bootstrap interval, McNemar exact test, 2000 baar dohraya hua simulation, n=100 aur 300 par detect dar, binomial se CI ka galat fail probability; 8 tay kiye hue outputs par exact match, normalised match, regex aur JSON schema check; ek khilauna judge jisme maine 0.15 position bias khud daala aur order-swap consistency naapi; RAG ke liye token-overlap wala faithfulness andaza (bahut moota); PII redaction regex (phone, email, Aadhaar jaisa 12 ank, PAN jaisa) ek nakli text par; 14 din ka nakli monitoring data (day 8 se drift maine daala) par 3-sigma alert; nakli model upgrade ke fixed aur broke counts. Mere bug/mixed: koi asli LLM, LLM-as-judge, asli eval set, asli RAG bot, asli CI ya production traffic nahi chala; "versions" ki accuracy meri maani hui hai, isliye simulation ka nateeja meri chuni hui dar par hai; mere ek draw me v1 0.667 aur v2 0.867 aaya jabki sach 0.70 aur 0.80 tha (shor ka udaharan) aur tab bhi McNemar p 0.146; faithfulness proxy kamzor hai: bani-banai line ko bhi 0.5 aur 0.67 mila kyunki aam shabd (din, me) milte hain; PII regex ne 12 ank ke order id ko Aadhaar jaisa maan liya (false positive) aur naam jaise PII nahi pakadta; monitoring ka 3-sigma alert sirf 5 din ke baseline par tha aur drift (day 8) se ek din pehle day 7 par galat alarm bhi aaya; judge ka bias khud banaya hua hai. Nahi chalaya: asli model par eval, asli judge model, human review loop, asli guardrails library ya moderation API, asli red team, asli production monitoring tool, asli CI pipeline, kisi vendor ka eval product, real judge. Metrics ke naam aur tools verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clipboard', title:'Practice: create a 30-example eval set for your RAG bot and score two prompt versions',
  hook:`Dhyaan: asli judge nahi chala aur mere paas koi asli RAG bot ya prompt versions nahi. **Maine do NAKLI answerer (sach dar 0.70 aur 0.80) par 30 examples score kiye: 0.667 aur 0.867, McNemar p 0.146 (significant nahi). 2000 baar dohraane par n=30 par sirf 7.6% baar significant. Tumhara kaam apne asli bot par.**`,
  points:[
    `**Kaam:** apne RAG bot ke liye 30 examples (sawal, expected jawab) likho aur do prompt versions score karo.`,
    `**Mera sach:** mere paas asli bot nahi; maine do nakli answerers par dhancha chalaya.`,
    `**Set me kya:** aasaan, mushkil, edge, no-answer, sensitive (page 2).`,
    `**Score:** exact ya regex ya judge (page 3, 4).`,
    `**Mera nakli nateeja (asli):** v1 0.667, v2 0.867; paired v1 sahi v2 galat 3, v2 sahi v1 galat 9; p 0.146.`,
    `**Seekha:** 30 par 20 point ka farq bhi pakka nahi; isliye "v2 behtar" likhne se pehle interval aur paired test.`,
    `**Per-example diff:** kaun se sawal sudhre, kaun se bigde.`,
    `**Retrieval alag:** recall@k aur jawab ka score alag (page 5).`,
    `**Prompt ek-ek badlo:** ek version me ek hi badlaav.`,
    `**Eval set final:** tuning ke baad naye examples par check.`,
    `**Report:** score, interval, kamzor jagah.`,
    `**Judge:** asli judge nahi chala; mera simulation.`
  ],
  code:{demo:false,src:`const acc = v => v.reduce((a, b) => a + b, 0) / v.length;
const b = v1.filter((x, i) => x === 1 && v2[i] === 0).length;     // sirf v1 sahi
const c = v1.filter((x, i) => x === 0 && v2[i] === 1).length;     // sirf v2 sahi
// b aur c par McNemar / binomial test`,note:NOTE},
  mistakes:[`30 par ek run se jeet ghoshit karna.`,`Eval set me sirf aasaan sawal.`],
  quiz:[{q:'Mere nakli v1/v2 ka McNemar p?',a:'0.146 (significant nahi).'},{q:'Per-example diff kyun?',a:'Dekhne ke liye kaun sudhre aur kaun bigde.'}],
  recap:`30 examples par do versions score karo, interval aur paired test ke saath; mera nakli.`,
  can:[`Eval set aur score ka dhancha bana sakta/sakti hoon.`,`Paired test samjha sakta/sakti hoon.`] },
{ i:11, icon:'repeat', title:'Practice: add an automated eval script to CI that fails when accuracy drops',
  hook:`**Maine ek chhoti eval script likhi (mera lookup "bot", koi LLM nahi, 5 examples) aur exit code dekha: theek bot par accuracy 1.00, exit 0; ek jaan-bujh kar toota (broken) bot par 0.60 (3/5), exit 1. Par n=30 par threshold 0.75 aur sach 0.80 ho to bhi CI 23.9% baar galat fail hota; n=100 par 8.7%.**`,
  points:[
    `**Kaam:** eval ko CI me daalo taaki accuracy girne par build fail ho.`,
    `**Mera script (asli):** python, threshold argument, accuracy chhapta, accuracy >= threshold to exit 0 warna exit 1.`,
    `**Mera run (asli):** theek: 1.00, exit 0; toota hua: 0.60, exit 1 (threshold 0.8).`,
    `**Mera seema:** "bot" ek lookup hai, 5 examples; koi LLM nahi, koi asli CI nahi.`,
    `**CI me kaise (theory):** workflow ka ek step jo script chalaye; non-zero exit par build fail.`,
    `**Flaky (asli hisaab):** sach acc 0.80, threshold 0.75, n=30: galat fail 23.9%; n=100: 8.7%. Sach 0.85 par 7.0% aur 0.3%.`,
    `**Seekha:** chhote n par threshold ke paas CI bina wajah girta; margin rakho, n badhao, ya retry (par shor chhupta hai).`,
    `**Threshold:** apne asli score se thoda neeche (margin) aur n ke hisaab se.`,
    `**LLM ka non-determinism:** temperature kam, seed (agar ho), aur kai baar chalakar average.`,
    `**Kharcha:** har PR par asli model call = paisa; chhota set PR par, bada raat ko.`,
    `**Artifact:** per-example result save karo (kaun fail hua).`,
    `**Judge:** asli CI nahi chala; sirf script aur exit codes.`
  ],
  code:{demo:false,src:`ok = sum(bot(q) == expected for q, expected in EVAL)
acc = ok / len(EVAL)
print(f"accuracy {acc:.2f} ({ok}/{len(EVAL)}) threshold {thr}")
sys.exit(0 if acc >= thr else 1)        # non-zero exit => CI fail`,note:NOTE},
  mistakes:[`Threshold sach accuracy ke bilkul paas rakhna.`,`Har PR par bada asli-model eval chalana bina kharche ka hisaab.`],
  quiz:[{q:'Mere toote bot par exit code?',a:'1 (accuracy 0.60).'},{q:'n=30, threshold 0.75, sach 0.80 par CI kitni baar galat fail?',a:'23.9%.'}],
  recap:`Eval script ka exit code CI me; threshold margin aur n ka dhyan, warna flaky.`,
  can:[`Eval script likh sakta/sakti hoon.`,`CI ki flakiness samjha sakta/sakti hoon.`] },
{ i:12, icon:'mic', title:'Interview: How would you evaluate a customer-support chatbot before launch?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere nakli numbers: n=30 par 70 vs 80 ka farq sirf 7.6% baar significant, CI threshold 0.75 sach 0.80 par 23.9% galat fail, PII regex ne 12 ank ke order id ko Aadhaar jaisa maana, 5 din ke baseline ka alert ek din pehle galat bajaa.**`,
  points:[
    `**Ek line:** launch se pehle tay eval set, automatic aur insaani jaanch, safety tests, aur monitoring plan.`,
    `**Eval set:** asli sawal, mile-jule (aasaan, mushkil, no-answer, sensitive), 50-100+ (mera: 30 par farq shor).`,
    `**Automatic:** exact ya regex, schema, citation, retrieval recall (page 3, 5).`,
    `**Judge aur insaan:** LLM judge dono order me (mera khilauna 56% consistent), aur insaani sample.`,
    `**Safety:** red team (injection), PII (mera 12 ank false positive), escalation sensitive par.`,
    `**Launch ka shart:** pehle se likha threshold, margin ke saath (23.9% flaky ka udaharan).`,
    `**Dheema launch:** thode users par, monitoring, rollback.`,
    `**Monitoring:** errors, latency p95, kharcha, thumbs; alert me shor ka dhyan.`,
    `**Escalation dar:** kitne sawal insaan ko gaye.`,
    `**Pitfall:** "demo me achha chala" ko eval kehna.`,
    `**Honest bolo:** kya naapa, kya nahi.`,
    `**Judge:** mera tareeka.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. eval set: asli, mile-jule, 50-100+, no-answer aur sensitive
2. checks: automatic + judge (dono order) + insaani sample
3. safety: red team, PII, escalation
4. launch shart + canary + monitoring + rollback`,note:NOTE},
  mistakes:[`Demo ko eval samajhna.`,`Launch ka threshold launch ke baad tay karna.`],
  quiz:[{q:'Launch se pehle teen cheezein?',a:'Eval set, safety tests aur monitoring plan.'},{q:'Judge ke liye kya zaroori?',a:'Dono order me chalana aur insaani jaanch.'}],
  recap:`Support bot launch: eval set, kai tarah ki jaanch, safety, dheema rollout.`,
  can:[`Saaf jawab de sakta/sakti hoon.`,`Seemaayein maan sakta/sakti hoon.`] },
{ i:13, icon:'swap', title:'Interview: Your team wants to upgrade the model version — how do you decide?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere nakli upgrade me accuracy 0.67 se 0.80, par 7 sudhre aur 3 bigde; chhote set par farq significant nahi bhi ho sakta (n=30: 7.6%).**`,
  points:[
    `**Ek line:** wahi eval set par purana aur naya, farq aur toota hua dono dekho, phir dheema rollout.`,
    `**Regression:** purana vs naya, wahi prompt aur set.`,
    `**Mera nakli udaharan:** 0.67 se 0.80, fixed 7, broke 3.`,
    `**Shor:** chhote set par farq pakka nahi (7.6% at n=30); set badao ya paired test.`,
    `**Sirf accuracy nahi:** kharcha, latency, format, safety, lehja.`,
    `**Prompt dobara tune:** naye model ko naye prompt ki zaroorat ho sakti hai.`,
    `**Canary:** thode users, monitoring, rollback.`,
    `**Version pin:** latest nahi.`,
    `**Faisla:** fayda (accuracy, sasta) vs jokhim (toote hue) vs mehnat; likhit.`,
    `**Deprecation:** purana version kab band hoga (verify karo).`,
    `**Pitfall:** vendor ke benchmark par seedha bharosa.`,
    `**Judge:** mera tareeka.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. wahi eval set par purana vs naya (aur paired test)
2. fixed vs broke, kharcha, latency, safety
3. prompt tune, canary rollout, rollback
4. version pin aur deprecation dekho`,note:NOTE},
  mistakes:[`Sirf vendor ke benchmark par upgrade.`,`Rollback ka raasta na rakhna.`],
  quiz:[{q:'Upgrade me average ke alawa kya dekhein?',a:'Kaun se examples toote (broke).'},{q:'Rollout kaise?',a:'Canary, monitoring aur rollback.'}],
  recap:`Upgrade: apne eval par regression, fixed aur broke, canary aur rollback.`,
  can:[`Upgrade ka faisla samjha sakta/sakti hoon.`,`Regression checklist bana sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
