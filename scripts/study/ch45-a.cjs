// Stage 3.3 · Chapter c3-3-1 Schema Design & Performance · topics 0-2
const NOTE = 'Sab output asli PostgreSQL 16.15 par chale (2-core, 8 GB sandbox). Timing aapki machine par alag aayegi, par anupaat aur seekh wahi rahegi.';
module.exports = [
{ i:0, slug:'er-diagrams-entities-attributes-relationships-cardinality-1-1-1-n-m-n', icon:'layers', title:'ER diagrams — entities, attributes, relationships, cardinality (1:1, 1:N, M:N)',
  hook:`Ghar banane se pehle **naksha** chahiye; database banane se pehle **ER diagram (Entity-Relationship)**. **Entity = cheez (student, course), attribute = uski jaankari (naam), relationship = unka rishta (student course leta hai), cardinality = kitne-kitne ka rishta (1:1, 1:N, M:N).** Naksha pehle kaagaz par, phir [[CREATE TABLE]]. Asli me **student, passport, course** banaye aur **har cardinality ko database ne kaise roka** dekha.`,
  points:[
    `**Entity (cheez):** wo jiske baare me data rakhna hai: **student, course, order, product.** **Table banega.** **Naam ekvachan, saaf** ([[student]], [[course]]). **Pehchaan: kya ye "ek alag cheez" hai jiski kai details hain?** Agar sirf ek chhoti detail hai (jaise "phone number" ek hi) to wo kisi entity ka attribute.`,
    `**Attribute (jaankari):** entity ki details = **column.** Student: **id, name, email, dob.** **Prakaar:** (1) **Key attribute** (unique pehchaan: id; PRIMARY KEY). (2) **Simple** (naam). (3) **Composite** (address = shehar + pin: alag columns me todo). (4) **Multi-valued** (kai phone number): **alag table**, kabhi comma-list nahi (agla topic: 1NF). (5) **Derived** (age, dob se nikal sakte): **column na banao, nikaal lo.**`,
    `**Relationship (rishta):** do entities ko jodta hai, **kriya se**: student **enrolls in** course, customer **places** order. **Database me = foreign key** (ya M:N me beech ki table). **Naam kriya se likho taaki padhne par vaakya bane.**`,
    `**Cardinality 1:1 (ek-ek):** ek student ka ek passport, ek passport ek hi student ka. **Banana:** [[passport.student_id INT NOT NULL UNIQUE REFERENCES student]]. **UNIQUE hi use "ek" banata.** **Asli me:** same student ka dusra passport daala to **"duplicate key value violates unique constraint passport_student_id_key"**. **Kab alag table:** **bahut kam use hone wali ya bhaari/private detail** (passport, profile), ya **optional hissa**; warna **ek hi table me columns** aksar sahi.`,
    `**Cardinality 1:N (ek-kai):** ek customer ke kai orders, ek order ek hi customer ka. **Banana:** **"kai" wale table me foreign key:** [[orders.customer_id REFERENCES customers]]. **Sabse aam rishta.** **FK column par index lagao** (Postgres khud nahi lagata; pichhla index chapter).`,
    `**Cardinality M:N (kai-kai):** ek student kai courses, ek course me kai students. **Seedha nahi ban sakta**: **beech ki "junction/bridge" table:** [[enrollment(student_id, course_id, PRIMARY KEY(student_id, course_id))]]. **Asli me:** wahi (1, 1) jodi dobara daali to **"duplicate key ... enrollment_pkey"**. **Junction table ki apni jaankari bhi** ([[enrolled_on]], [[grade]]): **ye rishte ka attribute** (student-course ka grade na student ka, na course ka). **Asli me:** Asha 2 courses, Ravi 1; SQL course me Asha aur Ravi, Node me sirf Asha (join se).`,
    `**Participation (zaroori ya optional):** **kya har order ka customer hona zaroori?** Haan to **[[customer_id INT NOT NULL]]** (mandatory), nahi to NULL ok (optional). **Asli me passport.student_id me NULL daala to NOT NULL constraint ne roka.** **ER me ye "minimum cardinality" (0..1, 1..1, 0..N, 1..N).**`,
    `**Notation (kaise dikhte):** **Chen (aayat = entity, ovals = attribute, heere = relationship)** ya **Crow's foot (aaj sabse aam)**: **table ke dibbe, rishte par "kauve ka panja" = kai.** **Crow's foot me 1 = seedhi lakeer, kai = teen ungli, optional = chhota gola.** **Tools: dbdiagram.io, draw.io, Mermaid** (docs me text se diagram; verify karo).`,
    `**ER se tables (seedhi vidhi):** (1) **Har entity -> table, key -> PRIMARY KEY.** (2) **Attribute -> column (multi-valued -> alag table).** (3) **1:N -> "kai" side me FK.** (4) **1:1 -> FK + UNIQUE.** (5) **M:N -> junction table (do FK milkar composite PK).** (6) **Participation -> NOT NULL.** (7) **ON DELETE tay karo** (nahi ke baad). **Ye vidhi dimaag me rakho, SQL apne aap likhi jaati.**`,
    `**ON DELETE (rishte ka dhyan):** **Asli me:** student 1 hataane gaya to **passport ne roka: "violates foreign key constraint passport_student_id_fkey... still referenced"** aur **poora DELETE fail**: enrollments **3 ke 3 bache** (ek FK ne roka to kuch nahi hata). **enrollment par [[ON DELETE CASCADE]] tha, wo tab chalta jab passport na rokta** (tab uske enrollments saath hatte). **Choices:** [[RESTRICT/NO ACTION]] (roko, default), [[CASCADE]] (saath hatao: junction ke liye aam), [[SET NULL]] (rishta tod do), [[SET DEFAULT]]. **CASCADE soch-samajh kar** (galti se bahut kuch ud sakta).`,
    `**Design sawal (shuruat kaise):** (1) **Kaun si cheezein (naam/sangya)?** (2) **Har ki kaun si details?** (3) **Unke beech kaun se rishte (kriya)?** (4) **Har rishte me kitne-kitne?** (5) **Kaun si cheezein zaroori?** **Business ke logo se baat (domain).** **Example (e-commerce):** customer, order, order_item, product, address, payment.`,
    `**Galtiyan:** (1) **M:N ko seedhe FK se (ya comma-list) banana.** (2) **1:1 me UNIQUE bhoolna (ban gaya 1:N).** (3) **FK par index na lagana.** (4) **Derived attribute (age) store karna.** (5) **Multi-valued ko ek column me (phones = "a,b").** (6) **Rishte ka attribute (grade) kisi ek entity me daalna.** (7) **Bina soche CASCADE.** (8) **Diagram ke bina seedhe tables.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15 par chala
create table student(id serial primary key, name text not null);
create table passport(                                   -- 1:1  (UNIQUE se "ek")
  id serial primary key,
  student_id int not null unique references student,
  no text not null);
create table course(id serial primary key, title text not null);
create table enrollment(                                 -- M:N  (junction)
  student_id int references student on delete cascade,
  course_id  int references course,
  enrolled_on date default current_date,                 -- rishte ki apni jaankari
  grade text,
  primary key (student_id, course_id));

insert into passport(student_id,no) values (1,'P1');
insert into passport(student_id,no) values (1,'P2');
-- ERROR: duplicate key value violates unique constraint "passport_student_id_key"
insert into enrollment(student_id,course_id) values (1,1),(1,2),(2,1);
insert into enrollment(student_id,course_id) values (1,1);
-- ERROR: duplicate key value violates unique constraint "enrollment_pkey"
insert into passport(student_id,no) values (null,'P3');
-- ERROR: null value in column "student_id" violates not-null constraint
delete from student where id = 1;
-- ERROR: ... violates foreign key constraint "passport_student_id_fkey" ... still referenced`, note:NOTE},
  mistakes:[
    `**Many-to-many ko seedhe ek FK ya comma-list se banana.** Beech ki junction table chahiye (composite primary key); rishte ki jaankari (grade, date) bhi usi me jaati hai.`,
    `**1:1 rishte me UNIQUE lagana bhool jana.** Bina UNIQUE ke FK 1:N ban jaata hai; asli me UNIQUE ne dusra passport roka.`],
  quiz:[
    {q:`1:1, 1:N, M:N database me kaise?`, a:`**1:1:** FK + UNIQUE. **1:N:** "kai" side me FK. **M:N:** junction table (do FK, composite PK).`},
    {q:`Rishte ka attribute (jaise grade) kahan?`, a:`**Junction table me** (student-course ka grade). Na student me, na course me.`}],
  recap:`Entity/attribute/relationship. Attribute prakaar (key, composite, multi-valued, derived). Cardinality 1:1 (UNIQUE), 1:N (FK), M:N (junction). Participation (NOT NULL). Crow's foot. ER se tables ki vidhi. ON DELETE. Design sawal.`,
  can:[`Ek chhote business ka ER diagram bana kar tables me badal sakte ho.`, `1:1, 1:N, M:N ko sahi constraints se lagu kar sakte ho.`]},

{ i:1, slug:'normalization-1nf-atomic-values-2nf-no-partial-dependency-3nf-no-transitive-dependency', icon:'filter', title:'Normalization — 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency)',
  hook:`Normalization = **ek hi jaankari ek hi jagah rakhna.** **Dukaan ki bahi:** har sauda me grahak ka poora pata likhoge to pata badalne par **har panna badalna padega**, ek chhoot gaya to bahi me do pate. Asli me ek **"sab kuch ek table me" (flat)** banakar **teen anomalies (update, delete, insert)** khud hote dekhe, phir **3NF** me todkar theek kiye. (Pehle ka normalization chapter bhi dekho; yahan **haath se anomaly dekhna** par zor.)`,
  points:[
    `**Flat table (kharab design):** [[orders_flat(order_id, order_date, cust_id, cust_name, cust_city, product_id, product_name, unit_price, qty)]]. **Asha ke 3 order-lines me uska naam/shehar baar-baar** (data dohra). **Yahi dohrav teeno dikkaton ki jad.**`,
    `**Update anomaly (asli me):** Asha ka shehar **sirf ek row me** Mumbai kiya; **group by** karne par **Asha do shehar ke saath dikhi: Mumbai (1 row) aur Pune (2 rows)**: **database me ab do sach.** **Hal:** shehar sirf [[customers]] me ek baar.`,
    `**Delete anomaly (asli me):** Ravi ka **ek hi order** hataya to **Ravi ki saari jaankari (naam, shehar) gayab** (asli me Ravi ki rows 0). **Order hataana tha, grahak nahi.** **Insert anomaly:** **naya product bina kisi order ke daalna mushkil** (flat me order_id chahiye). **Alag [[products]] table me asli me daal diya (count 4).**`,
    `**1NF (atomic values):** **har cell me ek hi value, kam se kam: koi comma-list, koi array-jaisa nahi, har row alag.** **Kharab:** [[phones = '9811,9822']]. **Asli me** search [[LIKE '%9822%']] ne **dono rows** di (ek ka sahi, par ye "9822 se milta-julta" bhi pakadta; **match par bharosa nahi, index nahi chalta, ek number badalna mushkil**). **Hal:** [[customer_phone(cust_id, phone)]] alag table. **(PostgreSQL ka array/JSONB column "atomic" ke niyam ko jaan-bujhkar tod'te; zaroorat par theek, par khoj/join mushkil: pichhla JSONB chapter).**`,
    `**2NF (partial dependency nahi):** **composite key ho to har non-key column PURI key par nirbhar ho, uske ek hisse par nahi.** **Namuna:** [[order_items(order_id, product_id, qty, product_name)]], key = (order_id, product_id), par **product_name sirf product_id par nirbhar** (order_id se kuch lena-dena nahi) = **partial dependency.** **Hal:** product_name [[products]] me. **Sirf single-column key wali table par 2NF apne aap.**`,
    `**3NF (transitive dependency nahi):** **non-key column sirf key par nirbhar ho, kisi aur non-key column ke raaste se nahi.** **Namuna:** [[emp(id, name, zip, city)]]: **id -> zip -> city (city asal me zip par nirbhar).** **Asli me:** same zip 411001 par **city do roop me (Pune aur "Punee")**: **galti ghus gayi, kyunki city dohri.** **Hal:** [[zip_codes(zip, city)]] alag, emp me sirf zip.`,
    `**Yaad rakhne ka sutra:** **"Har non-key column ko sirf key ke baare me batana chahiye: poori key, sirf key, aur kuch nahi."** (the key, the whole key, nothing but the key). **1NF = key hai, 2NF = poori key, 3NF = sirf key.**`,
    `**3NF me todne ke baad (asli me):** [[customers]], [[products]], [[orders]], [[order_items]]. **Asha ka shehar ek baar badla:** join se **teeno orders me Mumbai** (asli me order 1 aur 3 dono Mumbai). **Order hataane par grahak bacha.** **Naya product (Bag) bina order ke ban gaya.** **Teeno anomalies gayab.**`,
    `**Price ka sawal (normalized hone ke bawajood copy theek):** [[order_items.unit_price_at_sale]]: **us waqt ka daam alag rakha** (product ka daam kal badle to purane order ka bill na badle). **Ye "dohrav" nahi, alag jaankari (us pal ka sach).** **Itihaas wali cheezein (price, address at order time) copy karna sahi.**`,
    `**Constraints se rakshak (asli me):** FK ne **na-maujood grahak (999) wala order roka**, **jis grahak ke orders hain use hatana roka**, **CHECK (qty > 0) ne qty 0 roki.** **Normalization + constraints saath: design database me hi surakshit** (pichhle constraints chapter).`,
    `**Kab tak normalize:** **aam app ke liye 3NF kaafi.** **BCNF/4NF/5NF** aur bhi baariki (theory/interview; verify karo). **Zyada normalize = zyada tables = zyada JOIN**: **padhne me dheema ho sakta**: **tab soch-samajh kar denormalize (agla topic), pehle nahi.** **Pehle sahi, phir tez.**`,
    `**Galtiyan:** (1) **Sab kuch ek table me.** (2) **Comma-list/array ko "kai values" ka hal samajhna.** (3) **Ek hi jaankari kai jagah (naam, shehar).** (4) **Derived data (total) bina soche store.** (5) **Itihaas ke daam ko normalize kar dena (bill badal jaaye).** (6) **Bina FK/constraints ke normalize.** (7) **Zarurat se zyada tukde (har chhoti cheez ek table).** (8) **Normalization ko denormalization ki jagah "dharm" maan lena.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15 par chala
-- Flat table: sab kuch ek jagah (4 rows)
update orders_flat set cust_city='Mumbai' where order_id=1 and product_id=100;   -- sirf ek row badli
select cust_name, cust_city, count(*) from orders_flat group by 1,2 order by 1,2;
--  Asha | Mumbai | 1
--  Asha | Pune   | 2     <- update anomaly: Asha ke do shehar
--  Ravi | Delhi  | 1
delete from orders_flat where order_id = 2;
select count(*) filter (where cust_name='Ravi') from orders_flat;                 -- 0   <- delete anomaly: Ravi hi gayab

-- 3NF
create table customers(cust_id int primary key, name text not null, city text not null);
create table products(product_id int primary key, name text not null, unit_price numeric not null);
create table orders(order_id int primary key, order_date date not null, cust_id int not null references customers);
create table order_items(order_id int references orders, product_id int references products,
  qty int not null check (qty > 0), unit_price_at_sale numeric not null, primary key (order_id, product_id));
update customers set city='Mumbai' where cust_id=10;                              -- ek hi jagah
select o.order_id, c.name, c.city from orders o join customers c using (cust_id);  -- order 1 aur 3 dono Mumbai
insert into products values (103,'Bag',500);                                       -- bina order ke product: theek

-- 3NF ki jad: zip -> city
select zip, count(distinct city) from emp group by zip;     -- 411001 | 2   (Pune aur Punee)
insert into orders values (9,'2026-10-09',999);             -- ERROR: violates foreign key constraint "orders_cust_id_fkey"
insert into order_items values (1,100,0,1000);              -- ERROR: violates check constraint "order_items_qty_check"`, note:NOTE},
  mistakes:[
    `**Ek hi jaankari (grahak ka shehar) kai rows me dohrana.** Asli me ek row badli to Asha ke do shehar ho gaye; use ek hi table me rakho aur FK se jodo.`,
    `**Comma-list wali value (phones = "9811,9822") rakhna.** Search, index aur ek number badalna sab mushkil; alag table ya (soch-samajh kar) array/JSONB.`],
  quiz:[
    {q:`1NF, 2NF, 3NF ek line me?`, a:`**1NF:** har cell atomic. **2NF:** composite key me har column poori key par nirbhar. **3NF:** column sirf key par, kisi doosre non-key ke raaste se nahi ("the key, the whole key, nothing but the key").`},
    {q:`Itihaas ka daam (unit_price_at_sale) copy karna galat?`, a:`**Nahi.** Wo us pal ka sach hai (bill badalna nahi chahiye); ye dohrav nahi, alag jaankari.`}],
  recap:`Flat table ki anomalies (update/delete/insert) asli me. 1NF (atomic), 2NF (partial dependency), 3NF (transitive: zip->city). Sutra. 3NF me todkar anomalies gayab. Itihaas ka daam. Constraints. Kab tak normalize.`,
  can:[`Kharab table me teeno anomalies pehchaan kar 3NF me tod sakte ho.`, `1NF/2NF/3NF ko ek-ek udaharan se samjha sakte ho.`]},

{ i:2, slug:'denormalization-patterns-materialized-views-precomputed-aggregates-duplicated-fields', icon:'copy', title:'Denormalization patterns — materialized views, precomputed aggregates, duplicated fields',
  hook:`Normalized design **sahi** hai par **padhne me dheema** ho sakta (kai JOIN). Tab **jaan-bujhkar dohrav**: **padhna tez, likhna thoda mushkil.** **Dukaan ke "aaj ki bikri" ki slip**: har baar poori bahi jodne ki jagah **din ke ant me ek baar jod kar slip bana lo.** Teen tareeke asli me chalaye: **materialized view (248 ms se 0.4 ms), trigger se counter (par hot row par 6 guna dheema likhna), duplicated field (drift ka khatra).**`,
  points:[
    `**Pehle napo, phir dohrao:** **denormalization "keemat" wala sauda hai**: **padhna tez, par data do jagah (galat ho sakta), likhna dheema, code zyada.** **Pehle index/query theek (EXPLAIN ANALYZE, pichhle chapter).** **Jab sach me dheema aur "thoda purana chalega"/"likhna kam hota" tab.** **Hamesha pehle 3NF, phir sochkar tod.**`,
    `**Setup (asli me):** **shop_users 2 lakh, shop_orders 10 lakh (178 MB).** **Report: shehar-wise (cancelled chhodkar) orders ki ginti aur yog.** **Live join + group by: ~248 ms** (10 lakh rows padhi).`,
    `**1) Materialized view (sahi result save):** [[CREATE MATERIALIZED VIEW mv_city_sales AS select ...]] -> **query ka natija table ki tarah store (sirf 40 kB).** **Padhna: [[select * from mv_city_sales]] ~0.4 ms** (live ke 248 ms ke mukable **~600 guna tez**, asli me). **Fayda:** bhaari report ek baar, padhna turant. **Keemat:** **purana ho jaata.**`,
    `**Staleness (asli me):** mv bani, phir **ek naya order (Pune, 99999) daala**: **mv me Pune ab bhi 200000 / 49970000**, **live query me 200001 / 50069999.** **Refresh tak purana.** [[REFRESH MATERIALIZED VIEW mv_city_sales]] **~273 ms** (poori query dobara). **Refresh chalte waqt table lock (padhna ruk'ta);** [[REFRESH MATERIALIZED VIEW CONCURRENTLY]] **(padhna chalta rahe; ~301 ms asli me), par uske liye mv par UNIQUE index zaroori** (asli me banaya). **Refresh kab:** schedule (cron/pg_cron, verify karo), ya data badalte hi (mehnga). **"Kitna purana chalega" ka jawab pehle.**`,
    `**2) Precomputed aggregate (counter column):** **orders ki ginti har baar count(*) se nahi, user par column [[orders_count]]** rakho. **Asli me (user 77):** [[count(*)]] **~64 ms** (user_id par index tab nahi tha), **column padhna ~0.26 ms.** **Rakhna kaise:** **trigger (INSERT par +1, DELETE par -1)** ya **app me atomic UPDATE ... SET n = n + 1** (Redis jaisa soch). **Pichhle chapter ke trigger functions.**`,
    `**Counter ka hot-row jaal (asli me):** **ek hi user ke 20000 orders daale: trigger ke saath ~6.05 s, bina trigger ~1.0 s** (**~6 guna**). **Kyun: har insert ek hi users row ko update karta (lock + naya row-version + dead tuples).** **Ek "garam" row par sab likhne waale line me.** **Hal:** counter alag chhoti table, **batch me update**, ya **approximate/periodic recompute**, ya **count ki zarurat hi kam jagah.**`,
    `**Counter ka drift (asli me):** **trigger band karke 20000 orders daale to counter 20005 raha par asli ginti 40005**: **dohrav sync se bahar.** **Trigger bhoolna/band hona/bulk load/seedha SQL = galat counter.** **Hal: samay-samay par recompute-ya-check query** ([[select user_id, count(*) ... having count(*) <> orders_count]]), ya counter ko "andaza" maano.`,
    `**3) Duplicated field (copy kiya hua column):** **orders me [[user_city]] copy** taaki **report bina JOIN ke**: asli me shehar-wise report **~125 ms** (join wale ~248 ms se aadha, same 10 lakh rows). **Keemat (asli me): user 77 ka shehar Bengaluru kiya, par uske 40005 orders me purana shehar** (stale_orders = 40005). **Phir se copy update** (7 sec) **ya "jab order bana us waqt ka shehar" maan lo** (itihaas ke roop me sahi!).`,
    `**Kab copy sahi:** **"us waqt ka sach" (order ke waqt ka pata, price, naam)**: **ye dohrav nahi, snapshot.** **Kab galat:** **jo asli me "abhi ka sach" ho** par copy purani rahe (user ka current shehar).`,
    `**Aur patterns (docs, maine nahi chalaye):** **summary table (daily_sales roz ek row)**, **rollup tables (ghanta/din/mahina)**, **JSONB me poora snapshot** (order ke saath address), **search index (alag Elasticsearch/Atlas)** (ek tarah ka denormalization), **cache (Redis; pichhla chapter)**. **Wohi saval: kaun sync rakhega, kitna purana chalega.**`,
    `**Kaun sa kab:** **bhaari read-only report, thoda purana chalega -> materialized view.** **Baar-baar ginti/yog (likes, orders_count) -> counter (par hot row dhyan).** **JOIN hatana, snapshot jaankari -> duplicated field.** **Taza chahiye aur likhna bahut -> mat karo; index/cache dekho.**`,
    `**Galtiyan:** (1) **Bina napay denormalize.** (2) **Materialized view ko "hamesha taza" maan lena.** (3) **REFRESH (non-concurrent) peak time par (padhna ruka).** (4) **Hot-row counter (sab ek row par).** (5) **Sync ka koi jaanch nahi (drift).** (6) **Current-sach wali cheez ko copy karna.** (7) **Pehle hi se sab denormalized design.** (8) **CONCURRENTLY ke liye unique index bhoolna.**`
  ],
  code:{demo:false, src:`-- Asli PostgreSQL 16.15: shop_orders 10 lakh rows, shop_users 2 lakh
-- live
select u.city, count(*), sum(o.amount) from shop_orders o join shop_users u on u.id=o.user_id
 where o.status<>'cancelled' group by 1 order by 1;                          -- ~248 ms
-- materialized view
create materialized view mv_city_sales as
  select u.city, count(*) n, sum(o.amount) total from shop_orders o join shop_users u on u.id=o.user_id
  where o.status<>'cancelled' group by 1;
create unique index on mv_city_sales(city);                                  -- CONCURRENTLY ke liye
select * from mv_city_sales order by 1;                                      -- ~0.4 ms
insert into shop_orders(user_id,amount,status,note,created_at) values (5,99999,'paid','x',now());
-- mv: Pune 200000 / 49970000     live: Pune 200001 / 50069999   (purana!)
refresh materialized view mv_city_sales;                                     -- ~273 ms
refresh materialized view concurrently mv_city_sales;                        -- ~301 ms (padhna chalta rahe)

-- counter column + trigger
alter table shop_users add column orders_count int not null default 0;
-- trigger: INSERT par +1, DELETE par -1
select count(*) from shop_orders where user_id=77;                           -- ~64 ms (tab index nahi tha)
select orders_count from shop_users where id=77;                             -- ~0.26 ms
-- 20000 inserts (ek hi user): trigger ke saath ~6.05 s, bina trigger ~1.0 s     (hot row)
-- trigger band karke 20000 insert: orders_count 20005 vs asli 40005          (drift)

-- duplicated field
alter table shop_orders add column user_city text;                           -- copy
update shop_users set city='Bengaluru' where id=77;
-- user 77 ke 40005 orders me user_city purana (stale)                      ; report bina join ~125 ms`, note:NOTE+' Timing ek hi run ki; data-sanyog se ek city (Mumbai) ke saare orders cancelled the, isliye report me 4 shehar dikhe.'},
  mistakes:[
    `**Materialized view ko hamesha taza maan lena.** Asli me naya order aane ke baad bhi view me purani ginti (200000 vs 200001) rahi; refresh kab aur kitna purana chalega pehle tay karo.`,
    `**Ek hi row par sab likhne wala counter (hot row).** Asli me 20000 inserts trigger ke saath ~6 s aur bina trigger ~1 s lage; batch ya alag counter table sochkar banao aur drift ki jaanch rakho.`],
  quiz:[
    {q:`Materialized view aur normal view me fark?`, a:`**Normal view** har baar query chalata. **Materialized view** natija store karta (padhna tez), par **REFRESH tak purana**. Asli me 248 ms se 0.4 ms.`},
    {q:`Duplicated field kab sahi?`, a:`Jab wo **us waqt ka snapshot** ho (order ke waqt ka pata/daam). Jo "abhi ka sach" ho (user ka current shehar) uski copy purani ho jaati (asli me 40005 orders stale).`}],
  recap:`Pehle napo. Materialized view (248 ms -> 0.4 ms, stale, REFRESH/CONCURRENTLY + unique index). Counter column (64 ms -> 0.26 ms; hot row 6 s vs 1 s; drift 20005 vs 40005). Duplicated field (125 ms; stale 40005) vs snapshot. Kab kaun sa.`,
  can:[`Materialized view, counter ya duplicated field me se sahi denormalization chun sakte ho.`, `Denormalization ki keemat (stale, hot row, drift) ginwa sakte ho.`]},
];
