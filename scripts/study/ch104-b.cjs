// Stage 7.3 · Chapter c7-3-1 DBMS Fundamentals, ER Model & Normalization · topics 4-8
const NOTE = 'Asli maine (Linux VM, Python 3.13 sqlite3 3.53.1): relational algebra ke operators SQL me (select, project, join, union, difference, intersect, cross, division do tarah se), NULL ke jaal; apna Python attribute-closure aur candidate-key tool, 5 FD problems par; apna NF checker aur BCNF decomposition; 4-table lossless join check; denormalization timing (50,000 customers, 500,000 orders, sqlite memory me). Mere bug/mixed: pehle lossless check False aaya kyunki meri test table me NULL-key wali junk row thi (sqlite ne chhod di), NOT NULL lagakar True mila; timing me maine total_changes print kiya jo poore connection ka cumulative tha (550014), asli update 13 rows ka tha, label galat; denormalization timing ek hi machine, ek hi query, best of 3, sqlite memory (disk, cache, concurrency nahi), andaza hai. Mera NF checker chhote schemas ke liye brute force hai, bade par nahi. Mere tools toy hain, kitab ke algorithm ki jagah nahi. Postgres/MySQL par join timing maine nahi li. Asli judge nahi chalaya. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'filter', title:'Relational algebra — select, project, join, union, division',
  hook:`Relational algebra woh operators hain jinse tables par sawal poochhe jaate, aur SQL inhi par bana hai. **Maine har operator SQL me chalaya. Division (jin students ne SAARE courses liye) do tarah se: double NOT EXISTS ne students 1 aur 3 diye; count(distinct) ne bhi 1 aur 3, par distinct hata diya to sirf student 1 aaya (student 3 ke takes me ek duplicate row thi). Aur NOT IN ne NULL ki wajah se 0 diya jabki sahi jawab 1 tha.**`,
  points:[
    `**Analogy:** Excel me filter (rows), column chunna, do sheets jodna: har ek ek operator hai.`,
    `**Select (sigma):** rows chunna shart se. SQL WHERE. Mera: sal >= 700 -> Asha, Ravi, Meena.`,
    `**Project (pi):** columns chunna. **Set vs bag:** algebra me duplicate nahi, SQL me hote. Mera dept_id: (1,1,2,None,2) vs DISTINCT (1,2,None).`,
    `**Join:** do tables jodna. Natural/inner: sirf match. Mera emp-dept: 4 rows. **LEFT JOIN** ne Kiran bhi rakha (dname None). Cross product 3x2 = 6 rows.`,
    `**Union:** dono ki rows (duplicate hataye): 4 rows. UNION ALL: 5 (C do baar). **Union-compatible** tables chahiye (same columns).`,
    `**Difference:** student - alumni = (1,A), (2,B). **Intersection:** (3,C).`,
    `**Rename (rho):** table ya column ka naya naam, self-join me kaam aata.`,
    `**Division:** R / S: R ki wo entities jo S ke SAARE rows se jude. Mera: takes / course.`,
    `**Division SQL (asli):** double NOT EXISTS: (1), (3). count(distinct cid) = total courses: (1), (3). **Bina distinct (galat):** sirf (1), kyunki student 3 ki duplicate row ne count 4 kar diya.`,
    `**NULL ka jaal (asli):** dept_id = NULL gives 0 rows; IS NULL gives 1. NOT IN (subquery with NULL) 0 deta (galat), NOT EXISTS 1 deta (sahi, Ops dept).`,
    `**Seekh:** pehle algebra me sochna, phir SQL. Optimizer bhi query ko algebra tree banakar badalta. **Verify karo:** bag vs set semantics kitab ke hisaab se dekho.`
  ],
  code:{demo:false, src:`# My sqlite3 relational algebra run
project dept_id (bag)      -> 1,1,2,None,2     DISTINCT -> 1,2,None
union 4 rows | union all 5 rows | difference (1,A),(2,B) | intersect (3,C) | cross 3x2 = 6
division (double NOT EXISTS)        -> sid 1, 3
division (count distinct = 3)      -> sid 1, 3
division (count WITHOUT distinct)  -> sid 1     <- wrong (dup row for sid 3)
dept_id = NULL -> 0 rows | IS NULL -> 1 | NOT IN with NULL -> 0 | NOT EXISTS -> 1`, note:NOTE},
  mistakes:[
    `**NOT IN ko NULL wali subquery ke saath chalana.** Mere test me 0 aaya, sahi 1 tha.`,
    `**Division ko count se bina distinct likhna.** Duplicate rows ne student 3 ko hata diya.`],
  quiz:[
    {q:`UNION aur UNION ALL me fark mere test me?`, a:`**UNION 4 rows (duplicate hataye), UNION ALL 5 rows.**`},
    {q:`Division kya dhundhta hai?`, a:`**Wo entities jo doosri table ke saare rows se jude hon (mera sid 1 aur 3).**`}],
  recap:`Excel analogy, select, project, join, union, difference, rename, division, division SQL, NULL jaal, seekh.`,
  can:[`Algebra operator SQL me likh sakte ho.`, `Division aur NULL ke jaal pehchan sakte ho.`]},

{ i:5, icon:'fx', title:'Functional dependencies and attribute closure',
  hook:`Functional dependency X->Y ka matlab: X ki value pata ho to Y ki value tay hai. **Maine closure nikalne ka Python tool banaya aur 5 problems par chalaya. Udaharan: R(A,B,C,D) A->B, B->C, C->D me A+ = ABCD (A akeli key), B+ = BCD, D+ = D. R(A,B,C) AB->C, C->B ki keys AB aur AC nikli.**`,
  points:[
    `**Analogy:** Aadhaar number pata ho to naam, janam tithi sab tay: Aadhaar -> naam. Naam se Aadhaar tay nahi.`,
    `**FD:** X->Y: do rows me X barabar to Y bhi barabar. Data se nahi, **asli duniya ke niyam se** tay hota (data me kuch aur FD sirf sanyog se dikh sakti).`,
    `**Trivial FD:** Y, X ka hissa ho (AB->A). **Non-trivial:** Y, X me nahi.`,
    `**Armstrong axioms:** reflexivity (Y subset X to X->Y), augmentation (X->Y to XZ->YZ), transitivity (X->Y, Y->Z to X->Z). Inse union, decomposition, pseudotransitivity bante.`,
    `**Attribute closure X+:** X se jo bhi attributes tay hote unka set. Algorithm: result = X; jab tak badhe: koi FD L->R jisme L result me ho to R jodo.`,
    `**Mera closure (asli):** A->B, B->C, C->D: A+ = ABCD, B+ = BCD, C+ = CD, D+ = D.`,
    `**Super key test:** X+ = saare attributes ho to X super key. Candidate key: minimal aisa X.`,
    `**Mera key-finder (asli):** chhote se bade subsets try karta aur pehle mili key ka superset chhodta. Problem 2 (AB->C, C->D, D->E, E->A): keys AB, BC, BD, BE.`,
    `**Prime attribute:** kisi bhi candidate key ka hissa. Problem 2 me saare attributes prime. Normal forms me ye zaroori.`,
    `**Canonical/minimal cover (theory):** extra attributes aur extra FDs hatakar chhota equivalent set: decomposition ke liye. Maine iska tool nahi banaya. **Verify karo.**`,
    `**Seema:** mera tool subsets try karta hai (exponential), isliye chhoti tables ke liye; asli kitab ke algorithm ya bade schema ke liye nahi. Andaza hai ki ~20 attributes ke upar dheema hoga.`
  ],
  code:{demo:false, src:`# My Python closure tool
R(A,B,C,D) A->B, B->C, C->D : closures A=ABCD B=BCD C=CD D=D ; keys: A
R(A,B,C,D,E) AB->C, C->D, D->E, E->A : C+=ACDE D+=ADE E+=AE ; keys: AB BC BD BE
R(A,B,C) AB->C, C->B : C+=BC ; keys: AB AC`, note:NOTE},
  mistakes:[
    `**Data me ek baar dikhi pattern ko FD maan lena.** FD asli niyam se tay hoti.`,
    `**Closure nikalte waqt ek hi baar FD lagakar ruk jana.** Jab tak badhta rahe dohrao.`],
  quiz:[
    {q:`X+ saare attributes de to X kya?`, a:`**Super key (minimal ho to candidate key).**`},
    {q:`Mere R(A,B,C) AB->C, C->B ki candidate keys?`, a:`**AB aur AC.**`}],
  recap:`Aadhaar analogy, FD, trivial, Armstrong, closure algorithm, mera closure, super key, key-finder, prime, minimal cover, seema.`,
  can:[`Attribute closure nikal sakte ho.`, `Closure se candidate keys dhundh sakte ho.`]},

{ i:6, icon:'table', title:'Normal forms — 1NF, 2NF, 3NF, BCNF',
  hook:`Normal forms niyam hain jo redundancy aur anomalies kam karte. **Maine ek messy orders table ko 0NF se 3NF tak badla aur har chaal par anomaly dikhai. 0NF: items ek cell me "P1:Pen:5:2;P2:..." thi aur LIKE %P1% ne 4 orders ginaye jabki sahi 3 the (P10 bhi ghus gaya). 1NF par Asha ke ek order ka city badla to uske do city ban gaye (update anomaly).**`,
  points:[
    `**Analogy:** almari: har cheez ek jagah, har shelf ek hi vishay: tab dhundhna aur badalna aasaan.`,
    `**1NF:** har cell me ek hi value (atomic), repeating group nahi. Mera 0NF items cell tod kar 6 rows bani.`,
    `**0NF ki dikkat (asli):** LIKE %P1% ne 4 orders ginaye (P10 wala bhi), sahi 3.`,
    `**2NF:** 1NF + koi non-prime attribute key ke **hisse** par nirbhar na ho (partial dependency nahi). Sirf composite key me sawal. Mere 1NF table (order_id, product_id): product_name product_id par hi nirbhar: partial.`,
    `**Anomalies (asli, 1NF table):** update: Asha ke ek order ka city badla to do city (Mumbai, Pune). Insert: naya product P9 bina order dala to NOT NULL failed. Delete: order 4 hata to product P10 ki jaankari bhi gayi.`,
    `**2NF todna (asli):** order_item (order_id, product_id, qty), product (product_id, name, price), ord2 (order_id, date, cust_id, name, city). Rows: 5, 3, 3.`,
    `**3NF:** 2NF + koi non-prime attribute kisi non-key par nirbhar na ho (transitive dependency nahi). Mera order_id -> cust_id -> cust_city.`,
    `**3NF todna (asli):** customer (cust_id, name, city) aur orders (order_id, date, cust_id FK). Ek UPDATE se Asha ka city sabhi orders me badla.`,
    `**BCNF:** har non-trivial FD X->Y me X super key. 3NF se sakht. Mera udaharan: (student, course, teacher) me teacher->course, teacher key nahi.`,
    `**BCNF problem (asli):** ek row me course DB se DBMS kiya: Rao ab DBMS aur DB dono padha raha: anomaly.`,
    `**Mera NF checker (asli):** 5 problems me se 1 -> 2NF, aur 4 -> 3NF (BCNF nahi). Ye brute force hai, chhoti tables par. **Verify karo:** kitab ki NF ki parichaya alag shabdon me ho sakti.`
  ],
  code:{demo:false, src:`# My sqlite3 normalization run
0NF   : LIKE %P1% counts 4 orders (should be 3)
1NF   : 5 rows (order 4 deleted); update anomaly -> Asha cities (Mumbai, Pune)
        insert P9 w/o order -> NOT NULL constraint failed ; delete order 4 -> P10 lost
2NF   : order_item 5, product 3, ord2 3
3NF   : customer + orders ; one UPDATE changes Asha city for orders 1 and 2
BCNF  : (student, course, teacher) teacher->course : after one update Rao teaches DBMS and DB
my NF checker: R(A,B,C,D) A->B,B->C,C->D = 2NF ; problems 2,3,4,5 = 3NF`, note:NOTE},
  mistakes:[
    `**Sirf 1NF par ruk jana.** Mere test me wahan teeno anomalies theen.`,
    `**3NF ko BCNF samajhna.** 3NF me prime attribute ki dependency chhoot milti.`],
  quiz:[
    {q:`2NF kis dikkat ko hataata hai?`, a:`**Partial dependency (key ke hisse par non-prime ki nirbhartaa).**`},
    {q:`BCNF ka niyam?`, a:`**Har non-trivial FD X->Y me X super key.**`}],
  recap:`Almari analogy, 1NF, 0NF dikkat, 2NF, anomalies, 2NF todna, 3NF, 3NF todna, BCNF, BCNF problem, mera checker.`,
  can:[`Table ka normal form pehchan sakte ho.`, `Anomaly dikhakar normalization ka karan bata sakte ho.`]},

{ i:7, icon:'copy', title:'Decomposition — lossless join and dependency preservation',
  hook:`Table todna do cheezein surakshit rakhna chahiye: join karne par wahi data wapas (lossless) aur FDs jaanchi ja sakein (dependency preserving). **Mera 4-table split (orders, customer, order_item, product) wapas join karke maine original se mila kar dekha: 5 rows = 5 rows, same set: lossless. Aur R(A,B,C) AB->C, C->B ka BCNF split (B,C) aur (A,C) lossless hai par AB->C kho gayi.**`,
  points:[
    `**Analogy:** photo ko jigsaw tukdon me katna: jodo to wahi photo (lossless); par kuch kataav ke tukde baithe hi nahi (galat tarah kata) to photo bigad jati.`,
    `**Lossless join:** R ko R1, R2 me todne par R1 join R2 = R, extra ya kam rows nahi.`,
    `**Do-table test:** R1 ka R2 ke saath common attributes, R1 ya R2 ki key ban jaye (closure poori R1 ya R2 de) to lossless.`,
    `**Mera test (asli):** (A,C) aur (B,C), common C, C+ = BC jo (B,C) ko cover karta: lossless True. Wahi R ko (A,B) aur (C) me todne par False.`,
    `**4-table join (asli):** orders + customer + order_item + product ka join = original 1NF table: 5 = 5, same set. (Pehli baar False aaya, wo meri junk NULL row ka bug tha.)`,
    `**Dependency preservation:** har original FD ya to kisi ek tukde me ya tukdon ki FDs se nikal sake. Tab bina join kiye constraint check ho jata.`,
    `**Mera test (asli):** R(A,B,C) AB->C, C->B: tukde (A,C), (B,C). (A,C) par koi FD nahi, (B,C) par C->B. Unse AB->C nahi nikla: **preserved nahi**.`,
    `**Sach:** BCNF me lossless hamesha mil jata par dependency preservation guarantee nahi. 3NF me dono mil sakte (3NF synthesis algorithm, theory).`,
    `**BCNF algorithm (mera toy):** koi violating X->Y dhundho, R ko X+ aur (R - X+) + X me todo, dohrao. Mere tool ne ABC -> (B,C), (A,C) diya.`,
    `**Lossy udaharan sochna:** agar common attribute kisi ki key nahi, join me nakli rows aati (spurious tuples). Maine isko chalakar nahi dikhaya, sirf closure test se False. **Verify karo.**`,
    `**Practical:** pehle lossless pakka, phir preservation ka tradeoff. Kabhi kabhi 3NF chuna jata kyunki constraints saste jaanchne.`
  ],
  code:{demo:false, src:`# My Python tools
R(A,B,C) AB->C, C->B
BCNF decomposition      -> (B,C), (A,C)
lossless AC + BC        -> True        lossless AB + C -> False
FDs on AC: none | FDs on BC: C->B | AB->C derivable from them? False (not preserved)
sqlite: join of orders+customer+order_item+product == original 1NF table -> True (5 vs 5)`, note:NOTE},
  mistakes:[
    `**Sirf columns baant dena aur join check na karna.** Nakli rows aa sakti.`,
    `**BCNF karke maan lena ki sab FD bachi.** Mere udaharan me AB->C gayi.`],
  quiz:[
    {q:`Mere R(A,B,C) ka BCNF split dependency preserving tha?`, a:`**Nahi: AB->C tukdon se nahi nikli, par split lossless tha.**`},
    {q:`Do-table lossless test?`, a:`**Common attributes ki closure R1 ya R2 ko cover kare.**`}],
  recap:`Jigsaw analogy, lossless, do-table test, mera test, 4-table join, preservation, mera test, sach, BCNF algorithm, lossy, practical.`,
  can:[`Lossless test chala sakte ho.`, `Dependency preservation jaanch sakte ho.`]},

{ i:8, icon:'zap', title:'Denormalization — when and why in real systems',
  hook:`Denormalization jaanbujhkar redundancy daalna hai taaki padhna tez ho. **Mera test (sqlite memory me, 50,000 customers, 500,000 orders): city ke hisaab se amount ka sum: join waali normalized query 0.394 s, orders me city ki copy wali denormalized query 0.106 s (best of 3), lagbhag 3.7 guna tez. Par customer ka city sirf customer table me badla to uske 13 orders ki copy purani reh gayi.**`,
  points:[
    `**Analogy:** ghar me mandir ka naksha har kamre ki diwar par chipka dena: dekhna tez, par mandir badla to har jagah badalna.`,
    `**Normalized:** data ek jagah, join se jodo. Sahi par kai joins par padhna mehenga.`,
    `**Denormalized (asli):** orders me city ki copy: group by seedha, join nahi. 0.106 s vs 0.394 s.`,
    `**Daam (asli):** customer 7 ka city badla: 13 orders me copy galat (mismatch 13). Application ko copies bhi badalni ya trigger lagana.`,
    `**Fix ki laagat (asli):** 13 rows ka update chhota tha; **mera print galat tha** (total_changes cumulative 550014 dikha). Customer ke lakho orders hon to update bhaari.`,
    `**Kab karein:** padhna bahut zyada, likhna kam; reporting/analytics; join mehenge aur measured bottleneck ho.`,
    `**Tareeke:** duplicate column (city), pre-computed summary (order_total, like_count), summary table/materialized view, pre-joined wide table.`,
    `**Kab na karein:** data baar baar badalta ho, consistency zaroori (paise), pehle index/query tune nahi kiya ho.`,
    `**Asli systems (theory):** data warehouse star schema, NoSQL me embedded documents, cache ya read-model. Maine inka koi system nahi chalaya. **Verify karo.**`,
    `**Mera timing seema:** sqlite memory, ek query, best of 3, 5 cities (group chhota). Disk, concurrency, Postgres/MySQL optimizer alag. Andaza, benchmark nahi.`,
    `**Thumb rule:** pehle normalize, naapo, phir sirf wahin denormalize jahan data ne bola. Aur jo copy rakhi uski sync ki zimmedari tay karo.`
  ],
  code:{demo:false, src:`# My sqlite3 (memory), 50,000 customers, 500,000 orders (indexes on ord.cid, ord.city), best of 3
normalized  : select c.city, sum(o.amt) from ord o join cust c using(cid) group by c.city   0.394 s
denormalized: select city, sum(amt) from ord group by city                                   0.106 s
update customer 7 city only in cust : orders of customer 7 = 13, mismatching copies = 13
(my printed 'rows updated' label was wrong: it was connection total_changes, not this update)`, note:NOTE},
  mistakes:[
    `**Bina naape denormalize karna.** Pehle index aur query dekho.`,
    `**Copy ka update path bhool jana.** Mere test me 13 copies purani reh gayi.`],
  quiz:[
    {q:`Mere test me denormalized query kitni tez thi?`, a:`**0.106 s vs 0.394 s, lagbhag 3.7 guna (sqlite memory, andaza).**`},
    {q:`Denormalization ka sabse bada daam?`, a:`**Copies ka sync na rehna (mere test me 13 mismatch).**`}],
  recap:`Mandir naksha analogy, normalized, denormalized, daam, fix laagat, kab karein, tareeke, kab na, asli systems, seema, thumb rule.`,
  can:[`Denormalization ke fayde aur nuksan bata sakte ho.`, `Kab karein aur kab nahi, tark de sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
