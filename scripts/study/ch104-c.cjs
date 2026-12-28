// Stage 7.3 · Chapter c7-3-1 DBMS Fundamentals, ER Model & Normalization · topics 9-12
const NOTE = 'Asli maine (Linux VM, Python 3.13 sqlite3 3.53.1, apna Python closure/key/NF/BCNF tool): messy orders table ko 0NF se 3NF tak sqlite me badla (anomalies pehle aur baad), BCNF udaharan alag table me, 5 FD problems par closure aur keys aur NF, PK/UNIQUE/FK ke violation tests (sqlite aur Postgres 16). Ye practice/interview pages hain: asli judge ya interviewer maine nahi chalaya; interview jawab mera tareeka hai, naapi hui cheez nahi. Mere bug/mixed: pehle lossless check meri NULL-key junk row se galat False aaya (NOT NULL lagakar True); sqlite composite PK me NULL chhod deta hai, Postgres nahi; mera NF checker brute force toy hai. MySQL/Oracle/SQL Server nahi chalaye. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'clipboard', title:'Practice: normalize a messy orders table from 1NF to BCNF step by step',
  hook:`Practice: ek messy orders table ko kadam-kadam normalize karo. **Maine ye sqlite me chalaya: 0NF (items ek cell me, 4 orders) -> 1NF (5 rows) -> 2NF (order_item 5, product 3, ord2 3 rows) -> 3NF (customer + orders). Join wapas lagaya to original se 5 = 5 rows, same set. BCNF ke liye alag udaharan (student, course, teacher). Asli judge nahi chalaya.**`,
  points:[
    `**Table:** orders0(order_id, order_date, cust_id, cust_name, cust_city, items) jahan items = "P1:Pen:5:2;P2:Book:120:1" jaisi ek cell.`,
    `**Step 1: 1NF.** Items ko alag rows me todo. Key = (order_id, product_id). Columns: product_name, price, qty. 4 orders se 5 rows (order 4 baad me hataya).`,
    `**Step 2: FDs likho.** order_id -> date, cust_id; cust_id -> cust_name, cust_city; product_id -> product_name, price; (order_id, product_id) -> qty.`,
    `**Step 3: 2NF.** Partial dependencies hatao: order_item(order_id, product_id, qty), product(product_id, name, price), ord2(order_id, date, cust_id, name, city).`,
    `**Step 4: 3NF.** ord2 me order_id -> cust_id -> city transitive: customer(cust_id, name, city), orders(order_id, date, cust_id FK).`,
    `**Step 5: BCNF check.** Ab har table me har FD ka left side key hai: orders, customer, product, order_item sab BCNF me (mere FDs ke hisaab se).`,
    `**BCNF alag udaharan (asli):** sct(student, course, teacher) key (student, course), teacher->course. Ek row badli to Rao DBMS aur DB dono padhata dikha. Todo: (teacher, course) aur (student, teacher).`,
    `**Check 1 (asli):** 4 table join = original 1NF table: True, 5 = 5.`,
    `**Check 2 (asli):** ek UPDATE customer set city: Asha ke dono orders me badla (anomaly gayi). FK ne orphan order roka.`,
    `**Check 3: FD preserve?** sct todne par student, course -> teacher wala niyam kisi ek table me nahi: BCNF me kabhi kabhi preservation jaata.`,
    `**Galtiyan jo mujhse hui:** pehla lossless check meri junk NULL row se False aaya: pehle apna test data check karo. **Verify karo:** meri FDs meri maani hui (ek customer ek hi city) hain, asli business niyam alag ho sakte.`
  ],
  code:{demo:false, src:`# My sqlite3 run (steps)
0NF  orders0 (items in one cell)      1NF  o1(order_id, ..., product_id) 5 rows
2NF  order_item 5 | product 3 | ord2 3
3NF  customer + orders (FK customer)
join of 4 tables == o1 -> True (5 vs 5)
BCNF example sct(student, course, teacher) teacher->course : split (teacher, course) + (student, teacher)`, note:NOTE},
  mistakes:[
    `**Bina FD likhe table todna.** Pehle FDs, phir normal form.`,
    `**Todne ke baad join wapas na check karna.** Lossless pakka karo.`],
  quiz:[
    {q:`Mere 1NF table (order_id, product_id) me product_name kis dependency se aya?`, a:`**Partial: product_name sirf product_id par nirbhar, 2NF toota.**`},
    {q:`order_id -> cust_id -> city kaunsi dependency?`, a:`**Transitive, 3NF ke liye todni padi.**`}],
  recap:`Table, 1NF, FDs, 2NF, 3NF, BCNF check, BCNF udaharan, join check, update check, preserve, meri galti.`,
  can:[`Messy table ko step by step normalize kar sakte ho.`, `Har step ke baad lossless check kar sakte ho.`]},

{ i:10, icon:'calc', title:'Practice: solve 5 candidate key and closure problems',
  hook:`Practice: 5 problems, apne haath se pehle karo, phir mere tool ke jawab se milao. **Mere Python tool ne: P1 key A (2NF), P2 keys AB, BC, BD, BE (3NF), P3 keys ABD, BCD (3NF), P4 keys A, E, BC, CD (3NF), P5 keys AB, AC (3NF, BCNF nahi). Asli judge nahi chalaya.**`,
  points:[
    `**P1:** R(A,B,C,D) A->B, B->C, C->D. Closures A=ABCD B=BCD C=CD D=D. **Key: A.** C->D transitive, to **2NF** (3NF nahi).`,
    `**P2:** R(A,B,C,D,E) AB->C, C->D, D->E, E->A. C+ = ACDE. **Keys: AB, BC, BD, BE.** Saare prime to **3NF**, BCNF nahi (C->D, C key nahi).`,
    `**P3:** R(A,B,C,D) AB->C, C->A. **Keys: ABD, BCD** (D kisi FD me nahi, har key me chahiye). **3NF** (A, C prime), BCNF nahi.`,
    `**P4:** R(A,B,C,D,E) A->BC, CD->E, B->D, E->A. A+ = E+ = ABCDE. **Keys: A, E, BC, CD.** 3NF; BCNF nahi (B->D, B key nahi).`,
    `**P5:** R(A,B,C) AB->C, C->B. **Keys: AB, AC.** Saare attributes prime to **3NF**, par C->B me C super key nahi: **BCNF nahi**. Ye classic udaharan.`,
    `**Tareeka:** pehle jo attribute kisi FD ke right me nahi, wo har key me (P3 ka D, P5 ka A). Fir closure se test.`,
    `**BCNF split P5 (mera tool):** (B,C) aur (A,C): lossless True, AB->C preserved nahi.`,
    `**Aam galti 1:** key me extra attribute (P2 me ABC key nahi, AB hi minimal).`,
    `**Aam galti 2:** sirf ek key dhundhna. P2 me 4 keys, P4 me 4.`,
    `**Mera tool seema:** subsets brute force, chhoti problems; mera naam 3NF/BCNF test meri samajh se, kitab ke solved example se milao. **Verify karo.**`,
    `**Abhyas:** apni 2 problems banao, haath se hal karo, tool se jaancho. Mere 5 ke jawab pakke nahi jab tak tum khud kar na lo.`
  ],
  code:{demo:false, src:`# My closure/key/NF tool output
1 R(A,B,C,D) A->B,B->C,C->D            keys: A         NF: 2NF
2 R(A,B,C,D,E) AB->C,C->D,D->E,E->A     keys: AB BC BD BE  NF: 3NF
3 R(A,B,C,D) AB->C,C->A                 keys: ABD BCD   NF: 3NF
4 R(A,B,C,D,E) A->BC,CD->E,B->D,E->A    keys: A E BC CD NF: 3NF
5 R(A,B,C) AB->C,C->B                   keys: AB AC     NF: 3NF (not BCNF)`, note:NOTE},
  mistakes:[
    `**Key me extra attribute rakhna.** Minimal hi candidate key.`,
    `**Sirf ek candidate key dhundhna.** Kai ho sakti.`],
  quiz:[
    {q:`P5 BCNF me kyun nahi?`, a:`**C->B me C super key nahi (3NF me hai kyunki B prime).**`},
    {q:`P3 ki keys me D kyun?`, a:`**D kisi FD ke right me nahi, to har key me aana padega.**`}],
  recap:`P1 se P5, tareeka, BCNF split, galtiyan, tool seema, abhyas.`,
  can:[`Closure se candidate keys nikal sakte ho.`, `Highest normal form bata sakte ho.`]},

{ i:11, icon:'help', title:'Interview: Explain normalization with an example. When would you denormalize?',
  hook:`Interview jawab: normalization = redundancy hatana, FDs ke hisaab se table todna. **Ye mera tareeka hai, naapi hui cheez nahi. Mere example ke numbers: 1NF table me Asha ke ek order ka city badla to do city dikhe; 3NF me ek UPDATE se sab thik. Denormalization test: join 0.394 s vs copy 0.106 s (sqlite memory, andaza), par 13 copies purani reh gayi.**`,
  points:[
    `**Ek line:** normalization data ko aise todna ki har fact ek hi jagah ho, taaki update, insert, delete anomalies na hon.`,
    `**Example sunao:** orders table me customer ka city har row me. Asha ka city badalna ho to har order me badlo, ek chhoot gaya to do city (maine ye asli me dekha).`,
    `**Steps:** 1NF (ek cell ek value) -> 2NF (partial dependency hatao: product_name ko product table) -> 3NF (transitive: city ko customer table) -> BCNF (har FD ka left key).`,
    `**FD ki baat:** normalization FDs par chalta hai, isliye pehle business niyam poochho.`,
    `**Lossless:** todne ke baad join wapas wahi data de (maine 5 = 5 jaancha).`,
    `**Denormalize kab:** padhna bahut zyada, join mehenge, naapa gaya bottleneck, data kam badalta.`,
    `**Kaise:** duplicate column, pre-computed count, materialized view, summary table.`,
    `**Daam bolna:** copies ki sync (mere test me 13 mismatch), likhna mehenga, galti ka khatra.`,
    `**Naapna:** mere sqlite test me 3.7 guna tez, par ye ek machine, memory, ek query: jawab me "andaza" bolna.`,
    `**Follow-up:** 3NF vs BCNF? (BCNF sakht, kabhi dependency preserve nahi) OLTP vs OLAP? (OLTP normalized, OLAP star schema).`,
    `**Mat bolo:** "denormalization hamesha tez". Naapo.`
  ],
  code:{demo:false, src:`# My interview script (my way, not measured gospel)
1 define: every fact stored once, avoid update/insert/delete anomalies
2 example: orders -> 1NF -> 2NF (product) -> 3NF (customer) ; show 'Asha has two cities' anomaly
3 denormalize when: read-heavy, measured join cost, data rarely changes
4 cost: copy sync (13 mismatching copies in my test), write cost
numbers from my sqlite test: 0.394 s join vs 0.106 s copy column (estimate, one machine)`, note:NOTE},
  mistakes:[
    `**Sirf definition bolna, example nahi.** Example se jawab pakka lagta.`,
    `**Denormalization ko galat bolna.** Ye sahi jagah par ek tool hai.`],
  quiz:[
    {q:`Update anomaly ka mera example?`, a:`**Asha ke ek order ka city badla to do city dikhe.**`},
    {q:`Denormalize karne se pehle kya?`, a:`**Naapo (index/query tune), phir copy ke sync ka plan.**`}],
  recap:`Ek line, example, steps, FD, lossless, denormalize kab, kaise, daam, naapna, follow-up.`,
  can:[`Normalization example ke saath samjha sakte ho.`, `Denormalization ka tark de sakte ho.`]},

{ i:12, icon:'lock', title:'Interview: Primary key vs unique key vs foreign key',
  hook:`Interview: teen keys ka fark. **Mera jawab, mere tests ke saath (mera tareeka, naapi hui cheez nahi): PK unique + NOT NULL, ek table me ek; UNIQUE me NULL chal sakta (mere sqlite aur Postgres 16 dono me do NULL chale); FK doosre table ki key ko refer karti, galat value par FOREIGN KEY failed. Sqlite ne composite PK me NULL chalne diya, Postgres ne roka.**`,
  points:[
    `**Primary key:** row ki pehchaan: unique + NOT NULL, ek table me ek (composite ho sakti).`,
    `**Unique key:** duplicate roke, par NULL ki ijazat ho sakti (mere test me do NULL email chale). Ek table me kai.`,
    `**Foreign key:** doosre table ki PK/UNIQUE ko refer, referential integrity. Duplicate ya NULL ho sakta (jab tak NOT NULL na lage).`,
    `**Index:** PK aur UNIQUE par index apne aap banta (usually), FK par aksar nahi: join ke liye khud banao. **Verify karo:** database ke hisaab se.`,
    `**Mere tests (asli):** dup PK: UNIQUE failed emp.emp_id; dup email: UNIQUE failed emp.email; bad FK: FOREIGN KEY failed; parent delete: FK failed.`,
    `**ON DELETE:** CASCADE (child bhi gaye: mere enrol rows 0), RESTRICT/NO ACTION (rokta), SET NULL.`,
    `**Surprise (asli):** sqlite composite PK me NULL chalne diya, Postgres: not-null violation. Isliye NOT NULL khud likho.`,
    `**Follow-up: UNIQUE me NULL?** Postgres me kai NULL chalte (mera test); SQL Server me ek hi: maine nahi chalaya, verify karo.`,
    `**Follow-up: PK aur candidate key?** PK chuni hui candidate key; baaki alternate keys.`,
    `**Follow-up: surrogate vs natural?** auto id badalti nahi; email/PAN badal sakti: tradeoff.`,
    `**Mat bolo:** "UNIQUE aur PK ek hi hain." NULL aur ginti ka fark batao.`
  ],
  code:{demo:false, src:`# My answer + my sqlite3 / Postgres 16 tests
PK     : unique + NOT NULL, one per table
UNIQUE : may allow NULL (two NULL emails inserted: sqlite and Postgres)
FK     : references parent key; bad value -> FOREIGN KEY constraint failed; parent delete blocked
sqlite: composite PK accepted NULL | Postgres: null value violates not-null constraint
ON DELETE CASCADE: delete student -> enrol rows 0`, note:NOTE},
  mistakes:[
    `**PK aur UNIQUE ko ek bolna.** NULL aur ek-table-me-ek ka fark.`,
    `**FK par index na banana.** Join aur delete dheemi ho sakti.`],
  quiz:[
    {q:`UNIQUE column me do NULL mere test me chale?`, a:`**Haan, sqlite aur Postgres 16 dono me.**`},
    {q:`FK ka kaam?`, a:`**Child ki value parent me ho: referential integrity (galat par FOREIGN KEY failed).**`}],
  recap:`PK, unique, FK, index, mere tests, ON DELETE, surprise, follow-ups, surrogate, galti.`,
  can:[`Teeno keys ka fark udaharan se bata sakte ho.`, `Constraint violations aur ON DELETE samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
