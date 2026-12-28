// Extra depth for Stage 7.3 · DBMS Fundamentals, ER Model & Normalization · 13 topics
const T=[...require('./ch104-a.cjs'),...require('./ch104-b.cjs'),...require('./ch104-c.cjs')].map(t=>t.slug);
const P=require('./ch103-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['DBMS','Data ka manager.'],['Schema','Data ka dhancha.']],{title:'Mere tests (asli)',head:H,rows:[['Flat file 4x500 +1','501/500/500 (workers crash bhi)'],['sqlite transactions','2000, 3.4-3.6 s'],['INDEX banaya','Plan SCAN se SEARCH, query same'],['ADD COLUMN','Query ok, SELECT * me 5 columns']]}],
 [[['Candidate key','Minimal super key.'],['FK','Parent ko refer.']],{title:'Mere constraint tests (asli)',head:H,rows:[['Dup PK / UNIQUE','IntegrityError'],['Bad FK / parent delete','FOREIGN KEY failed'],['Do NULL in UNIQUE','Dono chale'],['Composite PK me NULL','sqlite chala, Postgres roka']]}],
 [[['Entity','Pehchani cheez.'],['Weak','Owner par nirbhar.']],{title:'Mere ER tests (asli)',head:H,rows:[['Student+course dubara','UNIQUE failed'],['Dusra passport','UNIQUE failed'],['Room 101 dusri building','Chala'],['Building delete','Rooms cascade']]}],
 [[['1:N','FK N side.'],['N:M','Junction table.']],{title:'Mapping niyam (asli DDL)',head:H,rows:[['Strong entity','Table + PK'],['N:M','enrol(roll, cid) composite PK'],['Weak','PK = owner key + partial'],['Delete student','enrol rows 0']]}],
 [[['Select','Rows.'],['Project','Columns.']],{title:'Mere algebra results (asli)',head:H,rows:[['UNION / UNION ALL','4 / 5 rows'],['Division double NOT EXISTS','sid 1, 3'],['Division bina distinct','sid 1 (galat)'],['NOT IN with NULL','0 (NOT EXISTS: 1)']]}],
 [[['X+','Closure.'],['Armstrong','Reflexive, augment, transitive.']],{title:'Mere closure tool (asli)',head:H,rows:[['A->B,B->C,C->D','A+ = ABCD, key A'],['AB->C,C->D,D->E,E->A','Keys AB BC BD BE'],['AB->C,C->B','Keys AB AC'],['Tool seema','Brute force, chhote schemas']]}],
 [[['1NF','Atomic.'],['BCNF','Left side key.']],{title:'Mera normalization run (asli)',head:H,rows:[['0NF LIKE %P1%','4 (sahi 3)'],['1NF update anomaly','Asha ke 2 city'],['2NF rows','5 / 3 / 3'],['BCNF sct','Rao DBMS aur DB']]}],
 [[['Lossless','Join wapas wahi.'],['Preserving','FDs bachi.']],{title:'Mere decomposition tests (asli)',head:H,rows:[['AC + BC','Lossless True'],['AB + C','Lossless False'],['AB->C','Preserve nahi'],['4-table join','5 = 5 True']]}],
 [[['Denormalize','Jaanbujh copy.'],['Daam','Sync.']],{title:'Mera denormalization timing (andaza)',head:H,rows:[['Join + group','0.394 s'],['Copy column','0.106 s'],['Customer 7 city badla','13 copies mismatch'],['Mera label','total_changes galat tha']]}],
 [[['Step','1NF, 2NF, 3NF.'],['Check','Join wapas.']],{title:'Practice (mera run, judge nahi)',head:H,rows:[['0NF to 1NF','5 rows'],['2NF','order_item 5, product 3, ord2 3'],['3NF','customer + orders'],['Join wapas','5 = 5']]}],
 [[['Closure','X+.'],['Key','Minimal super key.']],{title:'5 problems (mera tool)',head:['Problem','Keys / NF'],rows:[['P1','A / 2NF'],['P2','AB BC BD BE / 3NF'],['P3','ABD BCD / 3NF'],['P4 / P5','A E BC CD / 3NF ; AB AC / 3NF not BCNF']]}],
 [[['Example','Asha ke 2 city.'],['Naapo','Pehle measure.']],{title:'Interview (mera tareeka)',head:H,rows:[['Anomaly example','Asha ke 2 city'],['3NF fix','Ek UPDATE sab thik'],['Denormalize','3.7 guna (andaza)'],['Daam','13 copies mismatch']]}],
 [[['PK','Unique + NOT NULL.'],['UNIQUE','NULL chal sakta.']],{title:'Interview (mere tests)',head:H,rows:[['Do NULL UNIQUE','Chale (sqlite, Postgres)'],['Bad FK','FOREIGN KEY failed'],['Composite PK NULL','sqlite chala, Postgres roka'],['CASCADE','enrol rows 0']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Network Security & Troubleshooting.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch105-a.cjs')[0].slug,'Agla chapter: Transactions & ACID.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;
