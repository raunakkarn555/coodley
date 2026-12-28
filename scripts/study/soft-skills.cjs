// English additions (u10) and Communication & Confidence (u15). One lesson per line:
// title~idea~rule;rule~examples; examples~common mistake~question=answer|question=answer
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const make = (text) => text.trim().split('\n').map((line, i) => {
  const [title, idea, rules, ex, bad, qa] = line.split('~');
  return { i, slug: `ss-${slug(title)}`, icon: 'bulb', title, hook: idea, points: rules.split(';').map((x) => x.trim()),
    code: { h: 'Zor se bolo aur practice karo', lbl: 'Examples', src: ex.split('; ').join('\n') },
    mistakes: [bad, 'Sirf padhna aur bolkar practice na karna.'],
    quiz: qa.split('|').map((p) => { const [q, a] = p.split('='); return { q, a }; }),
    recap: rules.split(';')[0].trim(), can: [`${title} ko apne sentences aur situation me use karna`] };
});
module.exports = {
  zero: make(`
Sentence kya hota hai~English me order fix hai: kaun, kya karta hai, kisko.~Subject + verb + object;Har sentence me verb zaroori;Capital se shuru, full stop par khatam~I drink tea.; She reads books.; We play cricket.~Hindi order me bolna: I tea drink.~"Main aam khata hoon" kaise bolenge?=I eat mangoes.|"He English speaks" sahi karo=He speaks English.
Pronouns aur to be~Naam baar baar na lena pade, aur "hai, hoon, ho" kaise bolein.~I am, he/she/it is, you/we/they are;My, your, his, her, our, their;Past me was aur were~I am a student.; She is happy.; They are at home.~"I am agree" bolna. Sahi: I agree.~We ___ ready.=are|He ___ tired yesterday.=was
Articles a an the~Chhote shabd, par sabse zyada galti inhi me.~a consonant sound se pehle, an vowel sound se pehle;the jab pata ho kaunsi cheez;Naam ke pehle aam taur par article nahi~a book; an hour; the sun~Spelling dekh kar a/an lagana, sound dekho.~___ university=a|___ honest man=an
Questions banana~Baat shuru karne ke liye sawaal aana chahiye.~Do/Does/Did + subject + verb;Is/Are pehle lao;What, where, why, how sabse aage~Do you like tea?; Where does she live?; Why are you late?~Does ke baad verb me s lagana.~"You are from Delhi" ka question=Are you from Delhi?|Does he ___ here? (work)=work
Negative sentences~"Nahi" kehna bhi sahi tareeke se.~do not, does not, did not + base verb;is not, are not;cannot, will not~I do not know.; He did not come.; We are not busy.~He did not went. Sahi: did not go.~She does not ___ (like)=like|"I no understand" sahi karo=I do not understand.
Apna introduction~Pehla impression 30 second me banta hai.~Naam, jagah, kaam ya padhai;Ek interest;Aakhir me ek friendly line~Hi, I am Aman from Patna.; I study computer science.; I enjoy building websites.~Rata hua lamba speech bina ruke bolna.~"Myself Aman" sahi karo=I am Aman.|"I am from?" jawab do=I am from (apna sheher).
`),
  drills: make(`
Tense mixed practice~Time pehchano, tense apne aap chunega.~Roz ki aadat: simple present;Abhi: present continuous;Khatam past: simple past;Ab tak ka asar: present perfect~I work daily.; I am working now.; I worked yesterday.; I have finished it.~Yesterday ke saath have lagana.~She ___ to office every day. (go)=goes|I ___ him last week. (meet)=met|We ___ lunch right now. (have)=are having
Prepositions practice~In, on, at ka confusion khatam karo.~at exact time aur point;on din aur surface;in mahina, saal, andar~at 5 pm; on Monday; in July~"Discuss about" bolna. Sirf discuss.~___ Sunday=on|___ 2026=in|good ___ maths=at
Common Indian English errors~Kuch phrases roz sunte hain par standard English me ajeeb lagte hain.~Reply back ki jagah reply;Revert ki jagah reply;Passed out ki jagah graduated~I graduated in 2025.; Could you reply by Friday?~Formal email me "do the needful" likhna.~"I am having two brothers"=I have two brothers.|"Return back"=Return.
Sentences jodna~Chhote sentences ko jodo, bhasha natural lagegi.~and, but, so, because;although, however;who, which, that~I was tired, but I finished.; I stayed because it rained.~Although ke saath but bhi lagana.~It rained ___ we stayed in.=so|The man ___ called is my uncle.=who
Polite requests~Same baat, izzat ke saath.~Could you, would you mind;May I;Please aur thanks~Could you repeat that, please?; Would you mind waiting?~Office me "Give me the file".~"Tell me your name" polite banao=May I know your name?|Would you mind ___ the door? (close)=closing
`),
  advanced: make(`
Storytelling~Log facts bhoolte hain, kahani yaad rakhte hain.~Situation, problem, action, result;Past tense;Ek hi main point~Last month our site crashed.; I checked the logs and fixed the query.; Load time halved.~Bahut saari side details.~Kahani ke chaar hisse?=Situation, problem, action, result
Opinion aur disagreement~Bina ladai ke apni baat rakhna.~I think, in my view;Pehle samjho, phir asehmati;Reason do~I see your point, but I would do it differently.~"You are wrong" seedha bolna.~"No, bad idea" behtar banao=I am not sure about that, because...
Idioms aur phrasal verbs~Native bolchaal samajhne ki chaabi.~Poora phrase ek saath yaad karo;Context me use karo;Kam use karo~call off = cancel; figure out = samajhna; on the same page = sehmat~Har sentence me idiom thoosna.~"put off" ka matlab?=postpone|"look into" ka matlab?=investigate
Bina ratte bolna~Fluency matlab rukawat kam, perfection nahi.~Topic lo aur 1 minute bolo;Record karke suno;Atko to shabd badal do~Well, let me think.; What I mean is...~Har galti par ruk kar dobara shuru karna.~Shabd yaad na aaye to?=Aasaan shabdon me samjhao
`),
  comm: make(`
Active listening~Achha bolne se pehle achha sunna.~Beech me mat kaato;Apne shabdon me dohrao;Sawaal poocho~So you need it by Monday, right?~Jawab sochte rehna aur sunna band.~Samajh check kaise karein?=Apne shabdon me dohrakar
Clear aur short bolna~Pehle main baat, phir detail.~Point, reason, example;Jargon kam;Ek message me ek kaam~The demo is delayed by a day because testing is pending.~Lambi bhumika banana.~PRE ka E kya?=Example
Email aur chat~Likhi hui baat bhi aapki chhavi hai.~Subject saaf;Kya chahiye aur kab tak;Bhejne se pehle padho~Subject: Leave request for 5 January~Sirf "Hi" bhej kar intezaar.~Achha chat message?=Greeting ke saath poora sawaal
Feedback dena aur lena~Insaan nahi, kaam par baat karo.~Situation, behaviour, impact;Akele me sudhaar;Lete waqt pehle suno~In yesterday's review, the tests were missing, so a bug slipped.~"Tum hamesha..." bolna.~SBI kya hai?=Situation, Behaviour, Impact
Group discussion~Zyada nahi, kaam ka bolo.~Point jodo, dohrao mat;Doosron ko mauka do;Aakhir me summary~Adding to what Riya said...~Sabki aawaz daba kar bolna.~GD me summary kyun?=Saari baat ko saaf nateeje me laati hai
`),
  body: make(`
Posture aur khade hona~Shareer bhi kuch kehta hai.~Seedha par dheela;Dono pair zameen par;Kandhe relax~30 second aaine ke saamne seedha khade ho.~Akad kar khada hona.~Haath kahan rakhein?=Aaram se side me ya gestures me
Eye contact aur expression~Nazar se bharosa banta hai.~Kuch second dekho, phir natural hato;Group me sabko dekho;Situation ke hisaab se muskaan;Culture ke hisaab se badlo~Camera call me bolte waqt camera dekho.~Ghoorna ya sirf neeche dekhna.~Video call me kahan dekhein?=Camera me
Gestures aur aawaz~Haath aur aawaz baat ko saaf karte hain.~Khule haath;Thoda dheere bolo;Zaruri shabd se pehle pause~We have, pause, three options.~Pen ghumana aur "umm" bhar dena.~Pause ka faayda?=Sunne wale ko samajhne ka waqt
Interview body language~Pehle kuch minute shaant aur tayyar dikhna.~Darwaze par greeting;Thoda aage jhuk kar suno;Ek myth: 93 percent baat body language hoti hai, ye har situation par lagu nahi~Good morning, thank you for having me.~Ratta hui muskaan aur acting.~Jawab se pehle 2 second sochna theek hai?=Haan
`),
  confidence: make(`
Confidence kaise banta hai~Confidence pehle nahi aata, practice ke baad aata hai.~Chhota kadam roz;Jeet likho;Comparison khud ke kal se~Aaj ek sawaal class me poocho.~Poori tayyari hone tak chup rehna.~Pehla kadam kya ho?=Chhota aur roz hone wala
Stage fear aur nervousness~Ghabrahat normal hai.~Pehli 2 line achhe se yaad;Dheemi saans;Dhyan khud se hata kar message par~4 second saans lo, 6 second chhodo.; Ghabrahat bahut zyada ho aur roz ka kaam ruke to counsellor se baat karo.~"Ghabrana nahi hai" se ladte rehna.~Presentation se pehle kya karein?=Zor se rehearsal aur dheemi saans
Galti aur criticism sambhalna~Galti seekhne ka hissa hai.~Sudharo aur aage badho;Kaam ki alochana aur apni keemat alag;Ek seekh likho~Sorry, let me say that again.~Baar baar maafi maangna.~Galat word nikal jaye to?=Shaanti se sudharo
30 din ka practice plan~Roz 20 minute, chaar hisse.~5 min sunna;5 min shadowing;5 min record;5 min review~Week 1 intro; Week 2 stories; Week 3 mock talk; Week 4 mock interview~Ek din 3 ghante aur phir hafte bhar kuch nahi.~Progress kaise naapein?=Pehle aur aaj ki recording compare karo
`),
};
