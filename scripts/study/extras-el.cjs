// Extra depth for Stage 8.1 · UML & Design Process for LLD Rounds · 12 topics
const T=[...require('./ch118-a.cjs'),...require('./ch118-b.cjs'),...require('./ch118-c.cjs')].map(t=>t.slug);
const P=require('./ch117-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['HLD','Badi tasveer.'],['LLD','Andar ki classes.']],{title:'Mera LLD udaharan (asli)',head:H,rows:[['ATM happy trace','6 calls'],['Balance','2000 se 1500'],['Classes','ATM Bank Account Card Dispenser'],['Interview format','Verify nahi kiya']]}],
 [[['composition','Filled diamond.'],['dependency','Dotted tir.']],{title:'Mere class diagram (asli)',head:H,rows:[['mmdc PNG','66 KB, 2.7 s'],['ATM *-- Dispenser','Composition dikha'],['Members','Ek line me chipke (meri galti)'],['enum stereotype','Galat dikha']]}],
 [[['participant','Lifeline.'],['alt','Vikalp.']],{title:'Mera sequence diagram (asli)',head:H,rows:[['PNG','97 KB, 1.1 s'],['Trace order','Diagram se same'],['alt block','Pehle galat jagah'],['Insufficient par','Dispense nahi chala']]}],
 [[['actor','Bahari insaan/system.'],['include','Hamesha chalta.']],{title:'Mera use-case diagram (asli)',head:H,rows:[['Tool','graphviz dot'],['PNG','37 KB, dekhi'],['Withdraw include','Verify PIN'],['mermaid','Use-case nahi']]}],
 [[['enum','Fixed set.'],['state machine','Legal transitions.']],{title:'Mera cab test (asli)',head:H,rows:[['Match','D1 (D2 se tie)'],['Fare','138.3 (andaza)'],['Illegal start','cannot start in COMPLETED'],['Double cancel','cannot cancel in CANCELLED']]}],
 [[['clarify','Pehle sawal.'],['extend','Naya type.']],{title:'Mera framework (meri rai)',head:H,rows:[['Kram','8 kadam'],['Pattern','Zaroorat par'],['Mere projects','ATM, cab, parking'],['Asli interview','Nahi aazmaya']]}],
 [[['race','Check-then-act.'],['atomic','Ek kadam.']],{title:'Mere concurrency tests (asli)',head:H,rows:[['Bina lock, 2000 trials','205 double booking'],['sync / lock / CAS','0 / 0 / 0'],['Counter 2x1M plain','1997886'],['CHM containsKey+put / putIfAbsent','146 / 0 of 500']]}],
 [[['V2','Interface + nayi class.'],['exhaustive','Switch expression.']],{title:'Mera TRUCK test (asli)',head:H,rows:[['V1 added lines','3 (existing edit)'],['V2 added lines','1 (nayi record)'],['Switch case bhoola','Chupchap false'],['Switch expression','Compile error']]}],
 [[['class diagram','Rishte.'],['sequence','Kram.']],{title:'Practice ATM (asli)',head:H,rows:[['Galat PIN','IDLE, bad pin'],['700 / 5000','cannot dispense'],['Insufficient','debit tak, dispense nahi'],['Judge','Nahi chalaya']]}],
 [[['noun','Entity.'],['verb','Method.']],{title:'Practice requirement to classes (asli)',head:H,rows:[['Matcher','D1 chuna'],['Fare','138.3'],['Out of scope','Payment, rating, surge'],['Judge','Nahi chalaya']]}],
 [[['clarify','Scope.'],['pattern','Zaroorat par.']],{title:'Interview approach (mera tareeka)',head:H,rows:[['Kram','Clarify se concurrency'],['TRUCK jodna','1 nayi record'],['Bina lock','205/2000'],['Asli interview','Nahi aazmaya']]}],
 [[['aggregation','Alag zindagi.'],['composition','Saath khatam.']],{title:'Mere lifetime tests (asli)',head:H,rows:[['Team dropped, Player','collected false'],['House dropped, Room','collected true'],['Room leak','collected false'],['GC','Ek run, guarantee nahi']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: SOLID Principles & Clean Code.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch119-a.cjs')[0].slug,'Agla stage 8.2: Design Patterns — Creational Patterns.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
