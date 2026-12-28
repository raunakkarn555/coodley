// Stage 9.3 · Chapter c9-3-2 AI-Assisted Coding Workflow · topics 5-9
const NOTE = 'Asli maine (Node 22, node:test, eslint, git 2.43, ek run): ek chhota JS file jisme maine khud 5 samasyaayein daali thi (hardcoded nakli key, page ka off-by-one, string jod kar SQL, == aur var, eval); ye AI ka asli output NAHI hai, meri banayi hui misaal hai. Uspar do test files (mazboot: 2 tests, kamzor: 2 tests), ek chhota eslint config (5 niyam), ek regex secret-scan, 5 haath se banaye mutants par mutation check, 16-commit ka local git repo par git bisect run, ek nakli prompt me nakli secrets ka redaction regex, is repo ke 29 direct dependencies ke licence ka ginti, aur ek chhoti AGENTS.md style file ka size. Mere bug/mixed: koi asli AI coding tool, chat assistant ya IDE copilot nahi chala, isliye "AI kab madad karta ya bigaadta hai" par koi naap nahi hai, sirf review aur test ke tareeke dikhaye; mazboot test ne off-by-one pakda par kamzor ne nahi; eslint ne 3 pakde (no-var, eqeqeq, no-eval) par off-by-one, SQL jodna aur secret chhoote; SQL jodna kisi bhi tool ne nahi pakda (security plugin install nahi tha); mutation me sirf 5 haath ke mutants (good 5/5, weak 0/5), chhota sample; bisect ka bug ek sidha-saada bad baad ke commits me; secret regex ke email rule ne DB URL ke andar ka hissa bhi galat pakda (2 email hit, ek false), aur naam, internal hostname jaise secrets nahi pakde; licence ginti sirf direct deps, package.json ke licence field se (asli licence ka kanooni arth nahi, verify karo); LEARNING_PAGE_PROMPT.md ka size sirf is repo ki file ka udaharan hai. Practice pages me maine koi AI ke saath feature nahi banaya aur koi prompt log nahi, na kisi purane project ka AI review kiya. Nahi chalaya: koi asli AI coding tool ya LLM, asli AI-generated code, asli prompt log, security linter (jaise eslint-plugin-security), asli SAST, company policy ya licence ka kanooni salah, real judge. Tools ke naam aur features verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'book', title:'Project context files and rules (README, conventions, AGENTS.md style files)',
  hook:`Dhyaan: maine koi AI tool in files ko padhta hua nahi dekha; naam aur jagah tool par nirbhar, verify karo. **Maine ek chhoti AGENTS.md jaisi file likhi: 271 bytes, andaza 67 tokens (chars/4). Is repo ki apni LEARNING_PAGE_PROMPT.md 141130 bytes, andaza 35282 tokens: agar har call me bheji jaye to bahut bhaari. Chhoti rakho.**`,
  points:[
    `**Context file:** project ke niyam ek file me (README, CONTRIBUTING, AGENTS.md jaisi), jise tool shuru me padhe. Naam aur jagah tool par (verify karo).`,
    `**Kya likho:** stack aur version, kaise chalate aur test karte hain, style, kya mana (secrets, nayi dependency).`,
    `**Mera udaharan (asli):** 5 line ki file: stack, "npm test chalao", secrets nahi, style, chhote PR; 271 bytes, ~67 tokens.`,
    `**Seekha:** chhoti file har call me sasti; bahut lambi file ka kharcha aur dhyan bikhar jaata (theory, verify karo).`,
    `**Bhaari example (asli):** is repo ki LEARNING_PAGE_PROMPT.md 141130 bytes, ~35282 tokens; sirf ek filhal ke kaam ka udaharan, isko seedha har call me bhejna mehnga hoga.`,
    `**Hamesha sach rakho:** file purani ho to galat niyam; code badle to file bhi.`,
    `**Niyam jaanche ja sakein:** "npm test chalao" jaise; vague "achha code likho" nahi.`,
    `**Secrets nahi:** file git me jaati hai; key kabhi nahi.`,
    `**Nested files (theory):** alag folder ke alag niyam; tool par nirbhar.`,
    `**Review:** niyam badle to team dekhe.`,
    `**Maine nahi dekha:** koi tool is file ko kaise istemal karta hai.`,
    `**Judge:** mere bytes ki ginti.`
  ],
  code:{demo:false,src:`# Project rules
- Stack: Node 22, Express, Vitest. No new dependencies without asking.
- Run npm test before saying a task is done.
- Never commit .env or keys. Use process.env.
- Style: 2 spaces, single quotes, no default exports.
- Small PRs: one feature per branch.`,note:NOTE},
  mistakes:[`Bahut lambi context file jo har call me jaye.`,`File me secret rakhna.`],
  quiz:[{q:'Mere udaharan file ka size?',a:'271 bytes, lagbhag 67 tokens.'},{q:'File purani ho to?',a:'Galat niyam, isliye sach rakho.'}],
  recap:`Chhoti, jaanchne yogya niyam wali context file; purani na ho, secret na ho.`,
  can:[`Context file likh sakta/sakti hoon.`,`Uska kharcha estimate kar sakta/sakti hoon.`] },
{ i:6, icon:'eye', title:'Reviewing AI-generated code — correctness, security, performance, style',
  hook:`Dhyaan: ye mere likhe 5 seeded samasyaon wale code par hai, asli AI output par nahi. **Pakda: mazboot test (off-by-one), eslint 5 niyam (3 problems: var, ==, eval), regex (hardcoded key). Chhoota: SQL string concat; bina security plugin ke kisi ne nahi pakda.**`,
  points:[
    `**Review ke chaar kone:** sahi hai? surakshit? tez hai? style?`,
    `**Correctness (asli):** mazboot test ne paginate ka off-by-one pakda; kamzor test ne nahi (2 pass, 0 fail).`,
    `**Security:** secrets, SQL injection, eval, input ki jaanch. Mere seeded: hardcoded key (regex ne pakda), SQL concat (kisi ne nahi), eval (eslint ne).`,
    `**Performance:** loop ke andar query, N+1, bekaar kaam; mera seeded file me nahi tha; maine naapa nahi.`,
    `**Style:** lint ne == aur var pakde.`,
    `**Tool aur insaan:** test, lint, scan pehle; phir insaan diff padhta hai jo tools chhodte (mera SQL).`,
    `**Padho har line:** jo samajh nahi aaya use merge mat karo.`,
    `**Poochho "kyun":** model se ya khud: ye line kyun hai.`,
    `**Checklist:** secrets? input jaanch? error handling? tests?`,
    `**Chhota diff:** bade diff ka sahi review nahi hota.`,
    `**Mera sach:** ye 5 chunni hui samasyaayein; asli code me alag hongi.`,
    `**Judge:** mere local tool runs.`
  ],
  code:{demo:false,src:`function findUser(db, name) {                          // review me pakdo: injection
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}
// theek: parametrised query
db.query('SELECT * FROM users WHERE name = ?', [name]);`,note:NOTE},
  mistakes:[`Sirf tests pass dekh kar merge.`,`Security ke liye sirf lint par bharosa.`],
  quiz:[{q:'Mere seeded SQL concat ko kisne pakda?',a:'Kisi tool ne nahi.'},{q:'Review ke chaar kone?',a:'Correctness, security, performance, style.'}],
  recap:`Review: sahi, surakshit, tez, style; tools pehle, phir insaan ki aankh.`,
  can:[`Review checklist bana sakta/sakti hoon.`,`SQL injection pehchan sakta/sakti hoon.`] },
{ i:7, icon:'check', title:'Using AI to write tests, then reading the tests',
  hook:`**Mere 5 haath ke mutants (galti daal kar test chalana) par mazboot test file ne 5/5 maare (killed); kamzor file (sirf "array lautata", "number lautata") ne 0/5, jabki dono sahi code par pass thi. Yaani pass hona kuch nahi batata; test kya jaancha, ye padhna zaroori. Mere likhe tests, 5 mutants hi.**`,
  points:[
    `**AI ke likhe tests:** jaldi ban jaate hain, par kai baar kamzor: sirf "kuch lautata hai" jaanchte.`,
    `**Mera kamzor test (asli):** "paginate array lautata hai", "total number lautata hai". Sahi code par pass.`,
    `**Mera mazboot test (asli):** page 1 par pehle 2 items; total null chhodta hai.`,
    `**Mutation check (asli):** 5 mutants haath se (page * size, +1, break, -=, let t = 1). Mazboot: 5/5 killed. Kamzor: 0/5.`,
    `**Seekha:** pass hone se zyada zaroori ki galat code par fail ho.`,
    `**Mera seema:** sirf 5 mutants, 2 chhote functions; mutation tool nahi chalaya.`,
    `**Tests padho:** har assertion kya jaanchta; edge cases (khali list, null, bada) hain?`,
    `**Tests ko galat par chalao:** jaan-bujh kar code todo aur dekho test fail hota hai.`,
    `**Implementation ki nakal nahi:** test jo code ki hi nakal ho, galti bhi nakal karega.`,
    `**Pehle test, phir code:** jab sambhav ho, TDD jaisa.`,
    `**Coverage ko lakshya mat banao:** line chali par jaanchi nahi.`,
    `**Judge:** mere haath ke mutants.`
  ],
  code:{demo:false,src:`// kamzor: sirf type
test('paginate returns array', () => assert.ok(Array.isArray(paginate([1,2,3,4,5], 0, 2))));
// mazboot: asli nateeja
test('page1 gives first 2', () => assert.deepStrictEqual(paginate([1,2,3,4,5], 1, 2), [1, 2]));`,note:NOTE},
  mistakes:[`Tests pass hone ko kaafi maan lena.`,`AI ke likhe tests padhe bina merge.`],
  quiz:[{q:'Kamzor tests ne 5 me se kitne mutants maare?',a:'0.'},{q:'Test ki jaanch ka tareeka?',a:'Code me galti daal kar dekho test fail hota hai.'}],
  recap:`Tests padho aur mutation se jaancho: pass hona kaafi nahi.`,
  can:[`Kamzor test pehchan sakta/sakti hoon.`,`Haath se mutation check kar sakta/sakti hoon.`] },
{ i:8, icon:'search', title:'Debugging with AI — reproduce, isolate, hypothesise',
  hook:`Dhyaan: maine AI se debug nahi karwaya. **Mera sirf git bisect run: 16 commits me 4 test runs me kharab commit c11 mila. Pehle reproduce (t.sh chalane layak), phir isolate (bisect). AI ko ye poora context dene ke liye bhi yahi chahiye.**`,
  points:[
    `**Reproduce:** pehle bug dobara hone layak banao: chhota, roz ek jaisa.`,
    `**Isolate:** kahan se shuru hua: commit, function, input.`,
    `**Mera bisect (asli):** t.sh se kharabi pehchanne layak; 16 commits, 4 runs, c11.`,
    `**Hypothesise:** 2-3 sambhav karan likho; ek-ek jaancho.`,
    `**AI ko kya do:** poora error, chhota reproduction, kya try kiya, kaun sa version.`,
    `**AI ke jawab:** sujhav, sach nahi; jaancho (log, test, print).`,
    `**Ek-ek badlaav:** ek fix, ek test.`,
    `**Galat fix se savdhaan:** AI "chup" karne wala fix de sakta hai (try-catch laga do); jad nahi.`,
    `**Mera sach:** maine AI ka debug naapa nahi; sirf bisect.`,
    `**Regression test:** fix ke baad wahi bug ka test jodo.`,
    `**Sab likho:** kya dekha, kya nahi tha.`,
    `**Judge:** mera bisect.`
  ],
  code:{demo:false,src:`git bisect start HEAD HEAD~15
git bisect run ./t.sh      # t.sh pass => good, fail => bad
git bisect reset`,note:NOTE},
  mistakes:[`Reproduce kiye bina AI se fix maangna.`,`try-catch se bug ko chhupa dena.`],
  quiz:[{q:'Mere bisect me kitne runs?',a:'4 (16 commits).'},{q:'AI ko debug ke liye kya do?',a:'Poora error, chhota reproduction, kya try kiya.'}],
  recap:`Reproduce, isolate, hypothesise; AI ke sujhav jaancho.`,
  can:[`Debug ka kram bata sakta/sakti hoon.`,`git bisect chala sakta/sakti hoon.`] },
{ i:9, icon:'cap', title:'Learning with AI without losing skills — explain it back, no-copy rule',
  hook:`Dhyaan: maine seekhne par AI ka asar naapa nahi; ye meri rai hai. **Meri apni kasauti: kamzor test (2 pass, 0 fail) vs mazboot (1 fail pakda) dono tab hi samajh aaye jab maine bataya ki test kya jaanchta; "explain it back" isi tarah ka tareeka.**`,
  points:[
    `**Khatra:** AI se jawab le kar chalna aur khud na seekhna.`,
    `**Explain it back:** AI ne jo diya use apne shabdon me samjhao (bina dekhe). Na samjha to nahi seekha.`,
    `**No-copy rule:** pehle khud koshish, phir AI se; jab AI ka code ho to sirf padhna, khud dobara likhna.`,
    `**Mera udaharan (asli):** kamzor aur mazboot test me farq tab samajh aaya jab maine har test ka matlab bataya.`,
    `**Pehle sochkar poochho:** apna anuman likho, phir AI se milao.`,
    `**Sawal poochho:** "kyun?", "doosra tareeka?", "kab fail hoga?".`,
    `**Hint maango:** poora jawab nahi, ek hint.`,
    `**Roj thoda bina AI:** kuch kaam ya practice bina madad ke.`,
    `**Apna test:** kuch din baad wahi bina dekhe likho.`,
    `**Interview:** whiteboard par AI nahi hota.`,
    `**Mera sach:** ye kaargar hai ya nahi, maine naapa nahi.`,
    `**Judge:** meri rai.`
  ],
  code:{demo:false,src:`Seekhne ka niyam (meri rai):
1. pehle khud koshish aur anuman likho
2. AI se hint ya samjhao (poora code nahi)
3. bina dekhe khud dobara likho aur samjhao`,note:NOTE},
  mistakes:[`AI ka code copy kar ke aage badh jaana.`,`Bina koshish ke sidha poora jawab maangna.`],
  quiz:[{q:'Explain it back kya hai?',a:'AI ka jawab bina dekhe apne shabdon me samjhana.'},{q:'No-copy rule?',a:'AI ka code dekh kar khud dobara likhna, copy nahi.'}],
  recap:`Pehle khud koshish, explain it back, khud dobara likhna: skill bachti hai.`,
  can:[`Seekhne ka niyam bana sakta/sakti hoon.`,`Explain it back kar sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
