// Extra depth for Stage 8.2 · Creational Patterns · 15 topics
const T=[...require('./ch119-a.cjs'),...require('./ch119-b.cjs'),...require('./ch119-c.cjs')].map(t=>t.slug);
const P=require('./ch118-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['pattern','Naam wala hal.'],['GoF','23 patterns.']],{title:'Patterns ek nazar me',head:H,rows:[['Families','Creational, Structural, Behavioural'],['Pattern','Dhaancha, code nahi'],['Kab','Asli problem par'],['GoF ginti','Verify karo']]}],
 [[['lazy','Zaroorat par.'],['volatile','Dikhne ki guarantee.']],{title:'Mere singleton run (asli)',head:H,rows:[['Unsync lazy','1962/2000 galat (sleep se inflated)'],['Synchronized, DCL+volatile','0'],['Holder, enum','1 instance'],['DCL bina volatile','Reproduce nahi hua']]}],
 [[['global state','Sab ko dikhti.'],['DI','Constructor se do.']],{title:'Mera singleton test (asli)',head:H,rows:[['Test2 akeli','null'],['Test1 ke baad','a@x.com (leak)'],['Singleton ctor params','khaali'],['Injected Mailer3','Cfg parameter']]}],
 [[['creator','Parent class.'],['product','Banne wala object.']],{title:'Mera Factory Method (asli)',head:H,rows:[['Naya channel','Naya subclass'],['Parent ka code','Nahi badla'],['Static factory','Alag cheez'],['Nuksaan','Zyada classes']]}],
 [[['registry','Map of Supplier.'],['family','Related objects.']],{title:'Mere teen factory (asli)',head:H,rows:[['Simple + SLACK','1 line pair edit'],['Registry + SLACK','Factory nahi badli'],['Abstract fake','x:y capture'],['Simple Factory','GoF nahi']]}],
 [[['telescoping','Kai constructors.'],['fluent','this lautana.']],{title:'Mera Pizza Builder (asli)',head:H,rows:[['Telescoping 7 param','Boolean ulat compile hua'],['build() validation','3 galat combo pakde'],['Toppings list','Immutable'],['Builder methods','8 (zyada code)']]}],
 [[['shallow','Reference share.'],['deep','Poori copy.']],{title:'Mera Prototype (asli)',head:H,rows:[['Shallow clone','Original badal gaya'],['Copy constructor','Original surakshit'],['Serialization copy','85 us vs 0.14 us (andaza)'],['2D array clone','Shallow']]}],
 [[['pool','Pehle se bane.'],['leak','Wapas nahi kiya.']],{title:'Mera object pool (asli)',head:H,rows:[['200 fresh','1034 ms'],['Pool(4) reuse','1 ms (setup alag)'],['Reset bina','Purani state dikhi'],['8 threads, pool 3','Max 3 ek saath']]}],
 [[['dard','Pehle problem.'],['DI','Singleton se behtar.']],{title:'Chunav talika (meri rai)',head:H,rows:[['Naya type','Factory'],['Family','Abstract Factory'],['Bahut parameters','Builder'],['Mehnga banana','Pool']]}],
 [[['DCL','Double check.'],['race','Galat count.']],{title:'Mera Logger run (asli)',head:H,rows:[['DCL logger','Instance 1, count 40000'],['Lines intact','Haan (3 run)'],['Bina lock count','37147/38909/38501'],['Kharab lines','1852/5008/1462']]}],
 [[['OCP','Naya type, purana code nahi.'],['Supplier','Object banane wala.']],{title:'Mera NotificationFactory (asli)',head:H,rows:[['Registry SLACK','Factory nahi badli'],['Switch SLACK','1 line pair'],['Unknown','Exception'],['Asli bhejna','Nahi']]}],
 [[['required','Builder ctor me.'],['immutable','Final fields.']],{title:'Mera Builder abhyaas (asli)',head:H,rows:[['Invalid combos','3 pakde'],['Copy','List.copyOf'],['Reused builder','Pehla surakshit'],['HttpRequest','Chalaya nahi']]}],
 [[['holder','Lazy, bina lock.'],['enum','Sabse chhota.']],{title:'Singleton interview (meri rai)',head:H,rows:[['Chhe tareeke','Unsafe se enum tak'],['Mera chunav','Enum ya holder'],['DCL volatile','Theory'],['Follow-up','DI, reflection']]}],
 [[['Simple','Switch.'],['Abstract','Family.']],{title:'Factory interview (meri rai)',head:H,rows:[['Factory','Ek product'],['Abstract','Related set'],['Naya type (mera test)','Registry me register'],['Simple Factory','GoF nahi']]}],
 [[['telescoping','Boolean ulat.'],['validation','build() me.']],{title:'Builder interview (meri rai)',head:H,rows:[['Kab','Bahut optional params'],['Nuksaan','Zyada code'],['Kab nahi','2-3 params'],['Java udaharan','Verify karo']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla stage: OOP Foundations & SOLID — UML & Design Process for LLD Rounds.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch120-a.cjs')[0].slug,'Agla chapter: Behavioural Patterns.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
