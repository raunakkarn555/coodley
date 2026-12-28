// Extra depth for Stage 8.2 · Structural Patterns · 14 topics
const T=[...require('./ch121-a.cjs'),...require('./ch121-b.cjs'),...require('./ch121-c.cjs')].map(t=>t.slug);
const P=require('./ch120-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['wrap','Lapeto.'],['same interface','Wahi Coffee.']],{title:'Mera Coffee run (asli)',head:H,rows:[['Mocha(Milk(Sugar(Base)))','165'],['Double(Milk) vs Milk(Double)','180 vs 170'],['java.io GZIP','93 bytes, 1000 lines'],['Inheritance','8 combos = 8 classes']]}],
 [[['adaptee','Purani cheez.'],['target','Jo client chahta hai.']],{title:'Mera Adapter run (asli)',head:H,rows:[['Legacy aur new SDK','Dono Pay se 2/2 ok'],['(int)(19.99*100)','1998'],['Math.round','1999'],['SDK','Nakli (mere banaye)']]}],
 [[['facade','Ek saaf darwaza.'],['subsystem','Andar ka jaal.']],{title:'Mera Facade run (asli)',head:H,rows:[['place()','4 calls'],['Order','reserve, charge, ship, mail'],['Rollback','Nahi tha (meri kami)'],['Client','Sirf facade jaanta']]}],
 [[['virtual','Der se banao.'],['protection','Access check.']],{title:'Mere Proxy run (asli)',head:H,rows:[['Cache 10 get','1 real call'],['USER role','denied'],['Lazy','made 0 se 1'],['Remote proxy','Chalaya nahi']]}],
 [[['leaf','Patta.'],['composite','Dal.']],{title:'Mera Composite run (asli)',head:H,rows:[['root','2900'],['src','2500'],['empty','0'],['20000 deep','StackOverflowError']]}],
 [[['bridge','Do hierarchy.'],['flyweight','Share karo.']],{title:'Mera Bridge/Flyweight (asli)',head:H,rows:[['Bridge','red circle, blue square'],['Glyph 1.1M chars','1,100,000 vs 27'],['Integer 127/128','true/false'],['Memory MB','Maapi nahi']]}],
 [[['maqsad','Bartav, rukawat, anuvaad.'],['interface','Wahi ya alag.']],{title:'Teen ka farq (meri rai)',head:H,rows:[['Decorator','Bartav jodta'],['Proxy','Access control'],['Adapter','Interface badalta'],['Sawal','Interface wahi hai?']]}],
 [[['Express','CoR.'],['streams','Pipe.']],{title:'Frameworks (asli + theory)',head:H,rows:[['Node pipeline','60 bytes, HELLO WORLD'],['Stream error','mid-stream failure'],['java.io','Decorator'],['Spring, React','Chalaya nahi']]}],
 [[['God object','Sab kuch ek class.'],['Golden hammer','Ek tool sab par.']],{title:'Anti-patterns (meri runs se)',head:H,rows:[['God OrderService','42 lines, 8 zimmedariyan'],['Singleton test','Leaked state'],['History','100000 objects'],['Asli codebase','Audit nahi']]}],
 [[['order','Matter karta hai.'],['combo','Add-ons ka mel.']],{title:'Mera CoffeeShop (asli)',head:H,rows:[['Combo','165'],['Double order','180 vs 170'],['Same add-on do baar','Chalaya nahi'],['Asli judge','Nahi chala']]}],
 [[['adapter','Anuvadak.'],['swap','Provider badlo.']],{title:'Mera payment Adapter (asli)',head:H,rows:[['List<Pay>','2/2 ok'],['Rounding','1998 vs 1999'],['Idempotency','Chalaya nahi'],['Asli gateway','Nahi']]}],
 [[['find','Khojo.'],['size','Jod.']],{title:'Mera file explorer (asli)',head:H,rows:[['Total','2900'],['find U.java','Mila'],['Khaali dir','0'],['Cycle','Test nahi']]}],
 [[['runtime','Chalte waqt.'],['combos','Mel.']],{title:'Decorator interview (meri rai)',head:H,rows:[['3 add-on','8 combos'],['Decorator','3 classes'],['Nuksaan','Order, debug'],['java.io','Asli udaharan']]}],
 [[['Adapter','Badalta.'],['Facade','Saral.']],{title:'Teeno wrapper interview (meri rai)',head:H,rows:[['Adapter','Interface badalta'],['Facade','4 calls ek me'],['Proxy','1 real call / 10 get'],['Judge','Maap nahi']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Behavioural Patterns.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch122-a.cjs')[0].slug,'Agla stage 8.3: LLD Problems — Classic LLD Problems, Part 1.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
