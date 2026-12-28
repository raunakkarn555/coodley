// Extra depth for Stage 8.1 · OOP Pillars & Core Concepts · 18 topics
const T=[...require('./ch116-a.cjs'),...require('./ch116-b.cjs'),...require('./ch116-c.cjs')].map(t=>t.slug);
const P=require('./ch115-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['object','State + behaviour.'],['class','Naksha.']],{title:'Mera Library lab (asli)',head:H,rows:[['Student / Faculty limit','2 / 5'],['Due dates','12-08 / 12-31'],['3rd book','limit reached'],['Java / g++','21.0.12 / 13.3']]}],
 [[['ctor','Object ko sahi haalat me.'],['~dtor','C++ saaf-safai.']],{title:'Mere init tests (asli)',head:H,rows:[['Java order','static, field, block, ctor'],['Ctor me virtual call','Child name=null'],['try-with-resources','close b phir close a'],['Non-virtual ~X','~Y chala hi nahi']]}],
 [[['private','Sirf class.'],['invariant','Hamesha sach shart.']],{title:'Mere encapsulation tests (asli)',head:H,rows:[['ac.paise = -1','private access error'],['withdraw(900)','insufficient: 500 < 900'],['Reflection','-999, guard toota'],['loans().add','UnsupportedOperation']]}],
 [[['abstract','Adhoora class.'],['default','Interface body.']],{title:'Mere abstract/interface tests (asli)',head:H,rows:[['new Shape','is abstract error'],['Do default move()','types incompatible'],['Walker.super','walk+swim'],['Bina public','cannot implement']]}],
 [[['override','Runtime type.'],['hiding','Static type.']],{title:'Mere inheritance tests (asli)',head:H,rows:[['a.who()','B.who'],['a.f','A.f'],['a.st()','A.st'],['@Override typo','Compile error']]}],
 [[['overload','Compile-time.'],['override','Run-time.']],{title:'Mere polymorphism tests (asli)',head:H,rows:[['f(Object o)','Object'],['g(5)','long'],['javap','invokevirtual / static'],['sizeof N / V','4 / 16']]}],
 [[['static','Class ka.'],['final','Reference lock.']],{title:'Mere static/final tests (asli)',head:H,rows:[['count after 3 new','3'],['final List add','Chala'],['static -> instance','Error'],['C++ const + set','Error']]}],
 [[['equals','Maan barabar.'],['hashCode','Equal ka equal hash.']],{title:'Mere equality tests (asli)',head:H,rows:[['equals bina hashCode','HashSet size 2'],['equals + hashCode','1'],['Integer 127 / 128','true / false'],['String == new','false']]}],
 [[['has-a','Composition.'],['is-a','Inheritance.']],{title:'Mere composition tests (asli)',head:H,rows:[['Inherit HashSet','counter 6'],['Composition','counter 3'],['Bird classes','4 vs 5 combos 0 nayi'],['Runtime swap','walk / beep']]}],
 [[['final','Badla nahi jata.'],['copy','Defensive.']],{title:'Mere immutability tests (asli)',head:H,rows:[['Date leak','Bad true, Good safe'],['List.of add','UnsupportedOperation'],['unmodifiable view','[1,2,3] badla'],['copyOf','Snapshot']]}],
 [[['checked','Handle karo.'],['suppressed','close ki galti.']],{title:'Mere exception tests (asli)',head:H,rows:[['Bina handle','unreported exception'],['finally','return se pehle'],['Cause chain','config bad <- NFE'],['try-with-res','body primary, close suppressed']]}],
 [[['erasure','Runtime par type nahi.'],['PECS','extends/super.']],{title:'Mere generics tests (asli)',head:H,rows:[['Raw add 42','ClassCastException at get'],['List<Object> = ArrayList<String>','Compile error'],['C++ mx instantiations','3'],['Concept error lines','5 se 29']]}],
 [[['encapsulate','Private + invariant.'],['polymorphism','maxLoans().']],{title:'Practice Library (asli)',head:H,rows:[['Limit','Asha limit 2 reached'],['Stock','no copies of C++'],['loans()','Read-only'],['Judge','Nahi chalaya']]}],
 [[['Mover','Behaviour part.'],['Animal','Record.']],{title:'Practice refactor (asli)',head:H,rows:[['Pehle','4 classes'],['Baad','5 combos, 0 nayi class'],['Grounded robot','walk / beep'],['Judge','Nahi chalaya']]}],
 [[['encapsulation','Chhupao.'],['abstraction','Kya dikhao.']],{title:'Interview 4 pillars (mere udaharan)',head:H,rows:[['Encapsulation','Account private paise'],['Abstraction','abstract Shape'],['Inheritance','B extends A'],['Polymorphism','x.m() B.m']]}],
 [[['abstract class','State + code.'],['interface','Role.']],{title:'Interview abstract vs interface (asli errors)',head:H,rows:[['new abstract','Error'],['Do defaults','Conflict'],['Interface state','Sirf constants'],['Class extend','Ek']]}],
 [[['invokevirtual','Runtime dispatch.'],['vptr','C++ hidden pointer.']],{title:'Interview dispatch (mere numbers)',head:H,rows:[['f(o)/f("hi")','Object / String'],['javap','virtual/static/special'],['p->f / p->g','A::f / B::g'],['sizeof N / V','4 / 16']]}],
 [[['fragile base','Parent badla, child toota.'],['Strategy','Parts.']],{title:'Interview composition (mere numbers)',head:H,rows:[['Inherit HashSet','counter 6'],['Composition','counter 3'],['Subclass vs parts','4 vs 5 combos'],['Runtime','Part badal sakte']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage: Git & GitHub Advanced — GitHub Collaboration & Automation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch117-a.cjs')[0].slug,'Agla chapter: SOLID Principles & Clean Code.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
