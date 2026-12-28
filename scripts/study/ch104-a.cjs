// Stage 7.3 · Chapter c7-3-1 DBMS Fundamentals, ER Model & Normalization · topics 0-3
const NOTE = 'Asli maine (Linux VM, Python 3.13 sqlite3 3.53.1, PostgreSQL 16 apni temp cluster me postgres user se): flat file vs sqlite counter (4 processes x 500 increments), three-schema demo (index, view, ADD COLUMN), PRIMARY KEY/UNIQUE/FOREIGN KEY violations, NULL in UNIQUE, ER se relational DDL (M:N, weak entity, 1:1, ON DELETE CASCADE). Mere bug/mixed: flat-file test me workers khali file padhkar ValueError se crash hue, isliye 500/501 ka number lost update aur crash dono ka mix hai; sqlite ne composite PRIMARY KEY me NULL chhod diya (Postgres ne roka) - pehle meri test table me ek junk row ghus gayi aur mera lossless check galat fail hua, fir NOT NULL laga kar theek kiya. Maine MySQL/Oracle/SQL Server nahi chalaya; Postgres aur sqlite ke vyavahar alag ho sakte, version-specific baaton ko verify karo. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'DBMS vs file system, three-schema architecture, data independence',
  hook:`DBMS woh software hai jo data ko store, dhoondhna, badalna aur surakshit rakhna sambhalta hai. **Mera test: 4 processes ne ek hi counter file me 500-500 baar +1 kiya (expected 2000). 3 baar chalaya: file me 501, 500, 500 aaya (aur workers khali file padhkar ValueError se crash bhi hue). Wahi kaam sqlite transactions se: har baar 2000 (par 3.4-3.6 s, file se kaafi dheema).** Matlab file system safe sharing nahi deta, DBMS deta hai.`,
  points:[
    `**Analogy:** school ka register copy: har teacher apni copy me likhe to ek hi bachche ke do alag marks ho jaate. DBMS ek hi master register + niyam hai.`,
    `**File system ki dikkatein:** data redundancy (ek jaankari kai files me), inconsistency, concurrent access ki suraksha nahi, atomicity nahi, har query ke liye naya program, security granular nahi.`,
    `**Mera lost-update test (asli):** flat file: 4 x 500 = 2000 chahiye tha, mila 501 / 500 / 500. **Honest:** kuch workers crash hue (khali file padhi, jab doosre ne usse truncate kiya tha), isliye ye pure lost update nahi, crash + race dono hai.`,
    `**Same kaam DBMS me (asli):** sqlite me BEGIN IMMEDIATE / UPDATE / COMMIT: 2000 har baar, par 3.42 / 3.47 / 3.62 s: safety ka daam speed me chuka (lock aur disk sync).`,
    `**DBMS ke fayde:** kam redundancy, integrity constraints, concurrency control, recovery, security, declarative query (SQL: kya chahiye, kaise nahi).`,
    `**DBMS ka nuksan:** zyada memory/cost, chhote kaam ke liye overkill, performance overhead, complexity.`,
    `**Three-schema architecture:** (1) **Physical/internal** level: file/page/index kaise rakhe. (2) **Conceptual/logical**: tables, columns, constraints. (3) **External/view**: har user ko apna nazariya.`,
    `**Mera demo (asli, sqlite):** physical: page_size 4096, 2 pages, file 8192 bytes. Conceptual: table student. External: view topper_view (marks 80 se zyada).`,
    `**Physical data independence (asli):** maine sirf INDEX banaya. Wahi query wahi jawab (Meena) deti rahi; plan SCAN student se SEARCH USING INDEX idx_marks ho gaya: program nahi badla.`,
    `**Logical data independence (asli):** ADD COLUMN email ke baad purani query aur view dono chale. **Par** jis app ne SELECT * kiya tha use ab 5 columns mile (roll, name, dob, marks, email): isliye SELECT * se bacho.`,
    `**Kaun kya:** DBA schema/security sambhalta, developer queries likhta, end user view/app se dekhta. **Verify karo:** logical independence poori kabhi nahi hoti, naam badalne se app tootega.`
  ],
  code:{demo:false, src:`# My Python sqlite3 + file test
flat file, 4 procs x 500 increments, expected 2000 -> got 501 / 500 / 500 (workers also crashed on empty read)
sqlite transactions, same work -> got 2000 (3.42 s, 3.47 s, 3.62 s)
page_size 4096 | pages 2 | file bytes 8192
before index: plan SCAN student        after index: SEARCH student USING INDEX idx_marks
after ADD COLUMN email: old query ok, view ok, SELECT * returns 5 columns`, note:NOTE},
  mistakes:[
    `**DBMS aur database ko ek samajhna.** Database data hai, DBMS usse chalane wala software.`,
    `**SELECT * ko schema badalne par bhi safe samajhna.** Mere demo me wo naya column utha laya.`],
  quiz:[
    {q:`Index banane se query ka program nahi badalna kaunsi independence hai?`, a:`**Physical data independence (mere demo me plan badla, query nahi).**`},
    {q:`Mere flat-file test me 2000 ki jagah 500 kyun aaya?`, a:`**Race (lost update) aur kuch workers ka crash: file system concurrency ki suraksha nahi deta.**`}],
  recap:`School register analogy, file system dikkat, lost-update test, sqlite, fayde, nuksan, three schema, physical, logical independence, roles, seema.`,
  can:[`DBMS aur file system ka fark samjha sakte ho.`, `Three-schema aur data independence udaharan se bata sakte ho.`]},

{ i:1, icon:'hash', title:'Keys — super, candidate, primary, alternate, foreign, composite',
  hook:`Key woh column(s) hain jo ek row ko pehchanti hain. **Mere tests: duplicate PRIMARY KEY, duplicate UNIQUE email aur galat FOREIGN KEY sab IntegrityError se roke gaye; parent dept ko child ke rehte delete karna bhi roka gaya. UNIQUE column me do NULL chale gaye (sqlite aur Postgres dono me). Aur ek surprise: sqlite ne composite PRIMARY KEY me NULL chalne diya, Postgres ne nahi.**`,
  points:[
    `**Analogy:** Aadhaar number har insaan ko ek hi pehchaan; naam, pata milkar bhi pehchaan ban sakte par kamzor.`,
    `**Super key:** koi bhi attributes ka set jo row ko unique pehchane (extra attributes ho sakte). **Candidate key:** minimal super key (koi attribute hatao to unique nahi rahe).`,
    `**Primary key:** chuni hui candidate key: unique + NOT NULL, ek table me ek. **Alternate key:** bachi hui candidate keys (mere emp me email UNIQUE).`,
    `**Foreign key:** ek table ka column jo doosre ki key ko refer kare; referential integrity banata.`,
    `**Composite key:** do ya zyada columns milkar key (mera enrol(roll, cid)).`,
    `**Duplicate PK (asli):** insert emp id 1 dubara: UNIQUE constraint failed: emp.emp_id.`,
    `**Duplicate UNIQUE (asli):** email a@x.in dubara: UNIQUE constraint failed: emp.email.`,
    `**Galat FK (asli):** dept 99 jo hai hi nahi: FOREIGN KEY constraint failed. **Parent delete (asli):** dept 1 par emp hain: wo bhi FOREIGN KEY failed.`,
    `**NULL aur UNIQUE (asli):** do rows me email NULL dala: dono chale (sqlite me; Postgres 16 me bhi 2 rows). NULL ko NULL se barabar nahi maanta. **Verify karo:** SQL Server alag vyavahar karta (ek hi NULL), maine nahi chalaya.`,
    `**Composite PK me NULL (asli, surprise):** sqlite me INSERT ke saath order_id khali chhoda to row chali gayi. Postgres 16 ne null value violates not-null constraint diya. Isliye NOT NULL khud likhna surakshit.`,
    `**Candidate key nikalna (mera tool):** closure se: R(A,B,C,D,E) AB->C, C->D, D->E, E->A ki keys AB, BC, BD, BE (4). R(A,B,C,D,E) A->BC, CD->E, B->D, E->A ki keys A, E, BC, CD.`,
    `**Natural vs surrogate:** natural (email, PAN) badal sakti; surrogate (auto id) badalti nahi par business meaning nahi. Kaun behtar: design par nirbhar, **verify karo.**`
  ],
  code:{demo:false, src:`# My sqlite3 (and Postgres 16) tests
dup PK            -> IntegrityError UNIQUE constraint failed: emp.emp_id
dup UNIQUE email  -> IntegrityError UNIQUE constraint failed: emp.email
two NULL emails   -> both inserted (sqlite and Postgres)
bad FK            -> FOREIGN KEY constraint failed
delete parent     -> FOREIGN KEY constraint failed
composite PK with NULL: sqlite accepted it, Postgres: null value violates not-null constraint
keys found by my closure tool: ABCDE (AB->C,C->D,D->E,E->A) -> AB, BC, BD, BE`, note:NOTE},
  mistakes:[
    `**Primary key me kuch bhi daalna jaise naam.** Naam repeat ho sakte.`,
    `**Yeh maanna ki UNIQUE me NULL nahi chalta.** Mere test me do NULL chale.`],
  quiz:[
    {q:`Candidate key aur super key me fark?`, a:`**Candidate key minimal super key hoti hai.**`},
    {q:`Mere test me composite PK me NULL kis database me chal gaya?`, a:`**sqlite me chala; Postgres ne roka. Isliye NOT NULL likho.**`}],
  recap:`Aadhaar analogy, super, candidate, primary, alternate, foreign, composite, duplicate tests, NULL, sqlite surprise, closure se keys, surrogate.`,
  can:[`Sabhi key types ke udaharan de sakte ho.`, `Constraint violations ko pehchan sakte ho.`]},

{ i:2, icon:'branch', title:'ER model — entities, attributes, relationships, cardinality, weak entities',
  hook:`ER (entity-relationship) model database ki pehli drawing hai: kaun si cheezein, unke gun aur unke aapsi rishte. **Maine ER ke hisse seedhe tables me likhe aur constraints se test kiye: ek student ek course me do baar enrol nahi ho sakta (composite PK ne roka), ek insaan ke do passport nahi (UNIQUE ne roka), room 101 do alag buildings me ban sakta (weak entity).**`,
  points:[
    `**Analogy:** college ka naksha: students, courses, rooms; aur kaun kisse judta hai.`,
    `**Entity:** pehchaani jaane wali cheez (Student, Course). **Entity set:** unka sangrah. Rectangle se dikhate.`,
    `**Attribute:** gun (naam, roll). Types: simple, composite (naam = pehla + aakhri), multivalued (phone numbers), derived (age dob se).`,
    `**Relationship:** do entities ka rishta (Student ENROLS Course). Diamond se dikhate. Rishte ka bhi attribute ho sakta (grade).`,
    `**Cardinality:** 1:1, 1:N, N:M. **Participation:** total (har entity ko rishte me hona) ya partial.`,
    `**1:1 (asli):** Person-Passport. Maine passport.pid UNIQUE NOT NULL rakha: dusra passport usi pid par UNIQUE constraint failed.`,
    `**N:M (asli):** Student-Course. Maine alag table enrol(roll, cid) banayi, PK dono: wahi pair dubara dala to UNIQUE failed.`,
    `**Weak entity:** jiski apni key nahi, owner par nirbhar. Mera Room: key (bid, room_no) = owner ki key + partial key.`,
    `**Weak entity ka test (asli):** room 101 building 1 me aur building 2 me, dono chale. Building 1 delete karte hi uske rooms CASCADE se gaye, sirf (2, 101) bacha.`,
    `**Specialization/generalization:** Person me Student, Teacher. Isko tables me kai tarah se likhte (agle page me).`,
    `**Design dhyan:** pehle nouns (entities) aur verbs (relationships) dhundho, phir cardinality poochho. ER ek drawing hai; DBMS me chalane ke liye relational schema chahiye. **Verify karo:** notation (Chen vs crow's foot) alag, asli kitab ka lo.`
  ],
  code:{demo:false, src:`-- My ER pieces as tables (sqlite, foreign_keys=ON)
CREATE TABLE room(bid INT REFERENCES building ON DELETE CASCADE, room_no INT, cap INT, PRIMARY KEY(bid, room_no));  -- weak entity
CREATE TABLE enrol(roll INT REFERENCES student ON DELETE CASCADE, cid TEXT REFERENCES course, grade TEXT, PRIMARY KEY(roll, cid));  -- N:M
CREATE TABLE passport(pno TEXT PRIMARY KEY, pid INT UNIQUE NOT NULL REFERENCES person);  -- 1:1
same student+course twice -> UNIQUE failed | second passport for pid 1 -> UNIQUE failed
room 101 in building 2 -> ok | delete building 1 -> rooms left: (2, 101, 20)`, note:NOTE},
  mistakes:[
    `**N:M rishte ko ek column me bharna.** Alag junction table chahiye.`,
    `**Weak entity ko apni akeli key dena.** Wo owner ki key ke bina pehchani nahi jaati.`],
  quiz:[
    {q:`Student aur Course ka N:M rishta table me kaise?`, a:`**Alag table enrol(roll, cid) jisme composite PK (mere test me duplicate pair ruka).**`},
    {q:`Weak entity ki key kya hoti?`, a:`**Owner ki key + partial key (mera room: bid + room_no).**`}],
  recap:`College naksha analogy, entity, attribute types, relationship, cardinality, 1:1, N:M, weak entity, test, specialization, design, notation seema.`,
  can:[`ER diagram ke hisse pehchan sakte ho.`, `Cardinality ko constraints se jod sakte ho.`]},

{ i:3, icon:'swap', title:'ER to relational mapping',
  hook:`ER ko tables me badalne ke fixed niyam hain. **Maine har niyam ka DDL sqlite me chalakar dekha: entity -> table, 1:N -> FK child me, N:M -> junction table, 1:1 -> UNIQUE FK, weak -> owner PK + partial key. Delete cascade ne student delete par enrol ke rows bhi hata diye (enrol left: 0).**`,
  points:[
    `**Analogy:** naksha dekhkar mistri ne asli kamre bana diye; har cheez ka tay tarika.`,
    `**Strong entity:** ek table, simple attributes columns bante, key = primary key. (Mere student(roll, name), course(cid, title).)`,
    `**Composite attribute:** uske simple hisse columns (naam -> first, last). **Derived:** store mat karo, query me nikalo.`,
    `**Multivalued attribute:** alag table (entity ki key + value). Ek cell me comma wali list daalne se 1NF toot'ta; agle pages me dikhaunga.`,
    `**1:N:** N side ke table me 1 side ki key FK. Mera emp.dept_id REFERENCES dept.`,
    `**N:M:** junction table: dono keys FK + composite PK + rishte ke attributes (grade). Mera enrol.`,
    `**1:1:** kisi ek side me FK, UNIQUE lagao. Total participation wali side me rakho (NOT NULL). Mera passport.pid UNIQUE NOT NULL.`,
    `**Weak entity:** table me owner ki key + partial key milkar PK, owner par FK. Mera room(bid, room_no).`,
    `**Cascade (asli):** student delete -> enrol rows 0 ho gaye. Building delete -> rooms gaye. Bina cascade ke FK error aata (dept delete wala test).`,
    `**Specialization:** teen tareeke: (a) har class ek table, (b) sirf sub-classes ke table, (c) ek badi table type column ke saath. Har me trade-off, maine teeno build nahi kiye. **Verify karo.**`,
    `**Tables ginti:** entities + N:M rishte + multivalued attributes lagbhag tables ki sankhya. Ye thumb rule hai, andaza.`
  ],
  code:{demo:false, src:`-- Mapping rules I ran (sqlite, foreign_keys=ON)
strong entity   : student(roll PK, name)
1:N             : emp(dept_id REFERENCES dept)
N:M             : enrol(roll, cid, grade, PRIMARY KEY(roll, cid))
1:1             : passport(pid UNIQUE NOT NULL REFERENCES person)
weak entity     : room(bid, room_no, PRIMARY KEY(bid, room_no))
delete student  -> enrol count 0 | delete building 1 -> rooms left 1 (building 2)`, note:NOTE},
  mistakes:[
    `**Multivalued attribute ko comma wali ek cell me rakhna.** Search aur update dono bigadte.`,
    `**1:1 me UNIQUE bhoolna.** Tab wo asli me 1:N ban jata.`],
  quiz:[
    {q:`1:N rishte me FK kis table me jaati?`, a:`**N side wale table me (mera emp.dept_id).**`},
    {q:`N:M ke liye kya banate?`, a:`**Junction table, dono keys ka composite PK (mera enrol).**`}],
  recap:`Mistri analogy, strong entity, composite, multivalued, 1:N, N:M, 1:1, weak, cascade, specialization, ginti.`,
  can:[`ER diagram ko tables me badal sakte ho.`, `Har rishte par FK sahi jagah laga sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
