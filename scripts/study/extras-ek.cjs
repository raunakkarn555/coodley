// Extra depth for Stage 8.1 · SOLID Principles & Clean Code · 15 topics
const T=[...require('./ch117-a.cjs'),...require('./ch117-b.cjs'),...require('./ch117-c.cjs')].map(t=>t.slug);
const P=require('./ch116-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['rigidity','Ek badlav kai jagah.'],['immobility','Hissa akela nahi nikalta.']],{title:'Mere god class tests (asli)',head:H,rows:[['God lines / zimmedari','42 / 8'],['Ek discount test','4 side effects'],['Split types','19'],['Output god vs split','Identical']]}],
 [[['SRP','Ek wajah.'],['orchestrator','Sirf jodta hai.']],{title:'Mera SRP split (asli)',head:H,rows:[['Zimmedari','8 se alag classes'],['Student().discount(100)','15.0'],['Premium','10.0'],['6 scenarios','Same output']]}],
 [[['OCP','Extension ke liye khula.'],['Strategy','DiscountPolicy.']],{title:'Mera SENIOR test (asli, mixed)',head:H,rows:[['God, changed lines','1'],['Split, changed lines','3'],['OrderService badli?','Nahi'],['Risk naapa?','Nahi']]}],
 [[['LSP','Child parent ki jagah.'],['contract','Pre/post wade.']],{title:'Mere LSP tests (asli)',head:H,rows:[['Rect / Square area','10 / 25'],['Penguin.fly','Exception'],['FixedAcct withdraw(80)','limit 50'],['Sub items()','null, NPE']]}],
 [[['ISP','Chhote interface.'],['Workable','Sirf work.']],{title:'Mere ISP test (asli)',head:H,rows:[['Fat Worker','Robot exception'],['ok / crashed','1 / 1'],['Split','Robot2 sirf Workable'],['Jhoote methods','Nahi']]}],
 [[['DI','Bahar se do.'],['DIP','Abstraction par nirbhar.']],{title:'Mere DI/DIP tests (asli)',head:H,rows:[['new Smtp() andar','Real SMTP tak'],['FakeMail','[hi Asha]'],['Clock.fixed Sat / Mon','true / false'],['LocalDate.now()','Din par nirbhar']]}],
 [[['DRY','Ek gyan ek jagah.'],['Demeter','Sirf dost se.']],{title:'Mere DRY/Demeter tests (asli)',head:H,rows:[['Duplicate validation','3 copies'],['Train wreck','NPE jab link null'],['Delegation o.pay(30)','true'],['DRY jaal','Mera udaharan']]}],
 [[['C901','Complexity.'],['PLR0913','Arguments.']],{title:'Mere ruff smell checks (asli)',head:H,rows:[['C901','16 > 10'],['PLR0913','7 > 5'],['PLR0912','20 > 12'],['God class / feature envy','Tool ne nahi pakda']]}],
 [[['extract method','Naam wala tukda.'],['golden test','Safety net.']],{title:'Mera refactor test (asli)',head:H,rows:[['Input cases','640'],['Mismatches','0'],['Lines','40 se 23'],['ruff after','All checks passed']]}],
 [[['guard clause','Pehle return.'],['intent naam','Kaam batao.']],{title:'Mere naming checks (asli)',head:H,rows:[['l, O, I','E741 ambiguous'],['user_account','N801'],['GetData','N802'],['Naam achha?','Tool nahi batata']]}],
 [[['safety net','Purana output.'],['orchestrator','Sirf jodta hai.']],{title:'Practice god split (asli)',head:H,rows:[['God lines','42 (200 nahi)'],['Scenarios','6, output same'],['SENIOR','1 vs 3 lines'],['Judge','Nahi chalaya']]}],
 [[['sanket','Pehchan.'],['fix','Chalakar dekho.']],{title:'Practice 5 snippets (asli)',head:H,rows:[['SRP / OCP','god / if-else'],['LSP','Square 25 vs 10'],['ISP / DIP','Worker / new Smtp'],['Judge','Nahi chalaya']]}],
 [[['S','Ek wajah.'],['D','Abstraction.']],{title:'Interview SOLID (mere udaharan)',head:H,rows:[['SRP','8 zimmedari split'],['OCP','SENIOR, 3 vs 1 lines'],['LSP','Square area 25'],['DIP','Clock Sat true / Mon false']]}],
 [[['Square-Rect','Classic.'],['precondition','Majboot nahi.']],{title:'Interview LSP (mere numbers)',head:H,rows:[['Rect / Square area','10 / 25'],['Penguin.fly','Exception'],['FixedAcct','limit 50'],['Fix','Immutable Shape sum 19']]}],
 [[['DI','Technique.'],['DIP','Rule.']],{title:'Interview DI vs DIP (mere numbers)',head:H,rows:[['Hard new Smtp','Real SMTP tak'],['Inject FakeMail','[hi Asha]'],['Clock fixed','Sat true, Mon false'],['Spring','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: OOP Pillars & Core Concepts.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch118-a.cjs')[0].slug,'Agla chapter: UML & Design Process for LLD Rounds.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
