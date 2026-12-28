// Extra depth for Stage 6.4 · LinkedIn & Personal Branding · 15 topics
const T=[...require('./ch92-a.cjs'),...require('./ch92-b.cjs'),...require('./ch92-c.cjs')].map(t=>t.slug);
const P=require('./ch91-c.cjs').slice(-1)[0].slug;
const R=(a,b,rows)=>({title:a,head:b,rows});
const H=['Cheez','Natija'];
const X=[
 [[['Saboot','Kaam dikhao.'],['Seema','Guarantee nahi.']],R('Maine kya napa',H,[['Hiring/referral par asar','Nahi napa'],['Asli profile','Nahi badla']])],
 [[['Headline','Pehle 60 chars.'],['Limits','Verify karo.']],R('Padha + mera sample',H,[['Headline limit','220 (authoredup, third-party)'],['About / experience limit','2,600 / 2,000'],['Mera sample headline','118 chars'],['Headline me dikhta','~60-70 chars']])],
 [[['Pehle 300','Lakshya shuru me.'],['Sach','Placeholder nahi.']],R('Mera sample About (asli check)',H,[['Lambai','360 chars'],['300 par kat','"Looking for SDE i" beech me'],['Sankhyayein','Placeholder']])],
 [[['Napi sankhya','Sirf jo napi.'],['Team','Apna hissa.']],R('Entry',H,[['Limit per role','2,000 chars (third-party)'],['Mere sample numbers','Placeholder, napi nahi']])],
 [[['JD keywords','Sirf jo aata ho.'],['Seema','Substring check.']],R('Mera toy match (sample JD)',H,[['JD keywords','8'],['Profile me mile','3 (react, node.js, postgresql)'],['Missing','rest, git, jest, docker, testing'],['Asli ranking','Nahi dekhi']])],
 [[['Tailored note','Asli baat.'],['Limit','300.']],R('Connection note',H,[['Limit (padha)','300 chars'],['Mera sample','184 chars'],['Jawab-dar','Nahi napi']])],
 [[['Pehle rishta','Phir request.'],['Na','Shaanti se.']],R('Maine kya kiya',H,[['Referral maanga','0'],['Dar','Nahi napi']])],
 [[['Post','3,000 limit.'],['Engagement','Likes != saboot.']],R('Padha (authoredup, Nov 2026)',H,[['Post limit','3,000'],['Comment limit','1,250 (badal sakta)'],['Meri posts','0']])],
 [[['Ek post ek cheez','Seekh.'],['Reading time','Maani speed.']],R('Ginti',H,[['1,200 shabd / 200 wpm','6 min (200 maani hui)'],['Blog published','0']])],
 [[['Alt text','Har image me.'],['Pinned','Achhe repos.']],R('README render (asli, markdown-it)',H,[['h1 / h2','1 / 1'],['Links / images','2 / 2'],['Khaali alt','1 (pakda)'],['GitHub ka renderer','Nahi dekha']])],
 [[['1-2 jagah','Dene wale bano.'],['Niyam','Padho.']],R('Maine kya napa',H,[['Platform niyam/reach','Nahi padhe'],['Accounts/posts','0']])],
 [[['5 slides','Practice.'],['Chhota topic','Ek.']],R('Maine kya kiya',H,[['Talks','0'],['Meetups','0']])],
 [[['Pehle record','Before/after.'],['2 seniors','Khaas sawaal.']],R('Mere sample checks',H,[['Headline','118 chars'],['About','360 chars'],['JD keywords','3/8'],['Asli feedback','Nahi liya']])],
 [[['8 hafte','8 posts.'],['Chhota sample','Niyam nahi.']],R('Practice',H,[['Meri posts','0'],['Engagement','Koi nahi']])],
 [[['Do projects','Link chalte hon.'],['Sach','Khulega.']],R('Meri seema',H,[['Asli recruiter baat','Nahi'],['Mera sample seekh','Khaali alt text pakda'],['Naapi hui cheez','Nahi; mera tareeka']])],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Freelancing & Getting Your First Client.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch93-a.cjs')[0].slug,'Agla chapter: Agile, Scrum & Working in a Team.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
