// Extra depth for Stage 8.2 · Behavioural Patterns · 16 topics
const T=[...require('./ch120-a.cjs'),...require('./ch120-b.cjs'),...require('./ch120-c.cjs')].map(t=>t.slug);
const P=require('./ch119-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Strategy','Tareeka badlo.'],['Context','Strategy rakhta hai.']],{title:'Mera discount run (asli)',head:H,rows:[['1000 par FLAT/PCT/FEST/COUPON','900/900/800/950'],['Flat 100 ko 50 par','0 (clamp)'],['Runtime swap 2000','1800 se 1600'],['Switch + COUPON','Edit chahiye']]}],
 [[['subject','Badalne wala.'],['observer','Sunne wala.']],{title:'Mera Observer run (asli)',head:H,rows:[['Ek observer throw','Baaki ruke'],['3 observers, notify me unsub','ConcurrentModificationException'],['2 observers','Exception nahi (bhram)'],['COW list','Theek']]}],
 [[['exec','Karo.'],['undo','Ulta karo.']],{title:'Mera editor run (asli)',head:H,rows:[['Teen commands','Hello, wo'],['Naya command','Redo saaf'],['Macro undo','Ek kadam me poora'],['100000 commands','100000 objects history']]}],
 [[['state','Halat.'],['transition','Agli halat.']],{title:'Mera vending run (asli)',head:H,rows:[['Bina coin select','insert coin first'],['COLA 30, coin 10','need 20 more'],['Stock 0','sold out'],['Refund','75']]}],
 [[['skeleton','Kadmon ka order.'],['hook','Optional badlav.']],{title:'Mera Report run (asli)',head:H,rows:[['run()','final'],['Csv','a,b'],['Pdf','HDR|A B'],['Hook','wantsHeader']]}],
 [[['next','Aage bhejo.'],['short-circuit','Yahin rok do.']],{title:'Mera Express run (asli)',head:H,rows:[['Chain','logger>auth>rate>handler'],['Bina token','401'],['next() bhoola','Timeout'],['Handler order','Rate counter 3 vs 0']]}],
 [[['Iterator','Ek-ek kar ke do.'],['Visitor','Naya operation.']],{title:'Mere Iterator/Visitor (asli)',head:H,rows:[['Tree in-order','1 3 4 5 7 8 9'],['For-each remove','ConcurrentModificationException'],['Visitor 2 + 3 * 4','Show, 14, depth 3'],['Sealed switch','9 (alag udaharan)']]}],
 [[['Mediator','Beech wala.'],['Memento','Snapshot.']],{title:'Mera Mediator/Memento (asli)',head:H,rows:[['A hi, B yo','A: B yo; B: A hi; C: dono'],['Restore s1','abc'],['Restore s2','abcdef'],['1000 snapshots','~1.5M chars']]}],
 [[['Strategy','Bahar se chuni.'],['State','Andar se badli.']],{title:'Teen ka farq (meri rai)',head:H,rows:[['Strategy','Client chunta hai'],['State','Object khud badalta'],['Command','Request ko object'],['Sawal','Kaun badalta hai?']]}],
 [[['clamp','Negative nahi.'],['registry','Naam se chuno.']],{title:'Mera discount abhyaas (asli)',head:H,rows:[['COUPON 1000','950'],['Flat 50 par','0'],['Money type','double (verify karo)'],['Asli judge','Nahi chala']]}],
 [[['publish','Sabko batao.'],['unsubscribe','Hatao.']],{title:'Mera StockTicker (asli)',head:H,rows:[['D1/D2 run','D1 1500, D2 1500, D1 1510'],['Kharab display','try/catch zaroori'],['Notify me unsub','COW se theek'],['Leak','List saaf par collect']]}],
 [[['undo stack','Kiya hua.'],['redo stack','Ulta kiya hua.']],{title:'Mera editor abhyaas (asli)',head:H,rows:[['Undo/redo','Hello, world'],['Macro','Ek undo'],['Khaali undo','false'],['Cap','Maine lagaya nahi']]}],
 [[['Idle','Shuruaat.'],['HasMoney','Paisa dala.']],{title:'Mera vending abhyaas (asli)',head:H,rows:[['States','2 (Idle, HasMoney)'],['Sold out','Balance bana raha'],['Refund','75'],['Unused enum','Mera bug']]}],
 [[['bahar','Client.'],['andar','Object khud.']],{title:'Strategy/State interview (meri rai)',head:H,rows:[['Ek line','Kaun badalta hai'],['Udaharan','Cart aur vending'],['Follow-up','if-else kyun nahi'],['Judge','Maap nahi']]}],
 [[['on','Sunna.'],['emit','Bhejna.']],{title:'Observer frameworks (asli + theory)',head:H,rows:[['EventEmitter','once, throw, 11 par warning'],['PropertyChangeSupport','Barabar value par nahi'],['DOM/Spring/RxJS','Chalaya nahi'],['Queue','Alag cheez']]}],
 [[['middleware','Kadi ka ek hissa.'],['error handler','4 arguments.']],{title:'Express interview (asli)',head:H,rows:[['Version','4.22.3 (127.0.0.1)'],['Throw','errorHandler 500'],['404','Default'],['Timeout','next() bhoolne par']]}],
];
const out={};
T.forEach((s,i)=>{ out[s]={deep:X[i][0],compare:X[i][1],before:i===0?[[P,'Pichhla chapter: Creational Patterns.']]:[[T[i-1],'Pichhla page.']],after:i===T.length-1?[[require('./ch121-a.cjs')[0].slug,'Agla chapter: Structural Patterns.']]:[[T[i+1],'Agla page.']]}; });
module.exports=out;
