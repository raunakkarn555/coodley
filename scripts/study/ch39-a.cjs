// Stage 3.1 · Chapter c3-1-1 · topics 0-3
module.exports = [
{ i:0, slug:'relational-model-tables-rows-columns-primary-foreign-keys', icon:'table', title:'Relational model — tables, rows, columns, primary keys, foreign keys',
  hook:`School ka **register** socho: har bachche ki **ek line (row)**, har cheez ka **ek khana (column)**, aur har bachche ka **roll number** jo **sirf usi ka**. Doosre register me bachche ka **sirf roll number** likhte, poora naam nahi. **Relational database yahi hai:** **tables**, unme **rows aur columns**, aur **keys** jo tables ko jodti. PostgreSQL 16.15 par **sab asli me chala** kar likha hai.`,
  points:[
    `**Table, row, column:** **table** = ek tarah ki cheez ka register ([[users]], [[orders]]). **Row (record)** = ek cheez (ek user). **Column (field)** = uski ek jaankari (email, age) jiska **ek tay type** hota. **Har column ka type tay**, isliye age me "paanch" likhna **nahi chalta** (pichhle JSON/NoSQL se alag; agle [[sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb]]). **Schema** = tables + columns + rules ka naksha.`,
    `**Primary key (PK):** **har row ki pehchaan**: **unique aur NULL nahi.** [[id bigint generated always as identity primary key]]. **Kyun:** (1) **ek row ko seedha pakadna** ([[where id = 7]]). (2) **doosre table se jodna.** **Natural key** (email) vs **surrogate key** (khud ka id): email **badal sakta**, isliye aksar **alag id** rakhte aur email par [[UNIQUE]]. PK par PostgreSQL **khud index** banata ([[users_pkey]], asli [[\\d users]] me dikha).`,
    `**Foreign key (FK):** ek table ka column jo **doosre table ke PK ko dikhata**: [[orders.user_id references users(id)]]. **Fayda:** **galat jod nahi**. **Asli me:** [[user_id = 99]] ke order par **error**: [[violates foreign key constraint ... Key (user_id)=(99) is not present in table "users"]]. **Aur ulta:** jis user ke orders hain use [[delete]] karo to **mana**: [[Key (id)=(1) is still referenced from table "orders"]]. **Data kabhi "anaath" nahi** (pichhla Backend ke orphan file jaisa dar, par yahan DB rokta).`,
    `**Rishte (relationships):** **One-to-many** (ek user ke **kai orders**): FK **"kai" wale table me** ([[orders.user_id]]). **One-to-one** (user aur uska profile): FK + [[UNIQUE]]. **Many-to-many** (students aur courses): **beech ka junction table** ([[enrollments(student_id, course_id)]], dono FK, **dono milkar PK**). **Pehle sochna:** "ek A ke kitne B?" aur "ek B ke kitne A?" — jawab se tay hota FK kahan.`,
    `**Ek hi baat do jagah nahi (normalization ki jhalak):** user ka **naam har order me** likhoge to **naam badla to sab jagah badlo** (galti ka dar). **Isliye** naam **sirf [[users]] me**, orders me **sirf [[user_id]]**; padhte waqt **JOIN** se jodo (agle chapter). **Thumb rule:** ek jaankari **ek hi jagah.** Kabhi speed ke liye jaanboojhkar copy (denormalize) karte hain, par **soch-samajh kar** (aage Stage me).`,
    `**Table kaise dikhta (asli me):** [[users(id, email, name, age, created_at)]]; [[orders(id, user_id, amount_paise, status)]]. Raw values: **paisa integer paise me** ([[49900]], pichhla [[indian-payment-options-upi-cards-netbanking-wallets-emi]]), time [[timestamptz]]. **Asli me 3 orders ek user ke, 1 doosre ka**; FK ne galat insert roke. **psql me [[\\d table]]** se structure, [[\\dt]] se tables ki list.`,
    `**SQL kya hai:** **Structured Query Language**, relational DB se **baat karne ki bhasha.** **Declarative:** tum **kya chahiye** likhte ("**paid orders ka total**"), **kaise nikaalna** DB tay karta (**query planner**). **Parts:** **DDL** (structure: CREATE/ALTER/DROP), **DML** (data: INSERT/UPDATE/DELETE), **DQL** (SELECT), **TCL** (transactions: BEGIN/COMMIT). Agle topics inhi par.`,
    `**Kyun relational (aur kab nahi):** **sahi data ki guarantee** (constraints, FK), **joins aur aggregates** aasaan, **transactions (ACID)** se paise-jaise kaam surakshit, **SQL standard** (skill alag DB me bhi kaam aati). **Kab dusra:** **bahut flexible/badalta schema** ya **bahut bada scale ka simple lookup** me document/key-value (aage MongoDB/Redis ke chapters). **Zyadatar apps ke liye** PostgreSQL pehla chunav.`,
    `**Galtiyan:** (1) **PK ke bina table.** (2) **Email ko hi PK banana** (badalta hai). (3) **FK nahi lagana** ("code sambhal lega") -> orphan rows. (4) **Ek hi jaankari kai jagah** (naam har order me). (5) **Kai values ek column me** ("Pune, Delhi" comma se) -> alag table. (6) **Many-to-many bina junction.** (7) **Paise ko float me.** (8) **Naam ki ghalat aadat** (CamelCase quotes, kabhi singular kabhi plural). (9) **Column type "sab text".** (10) **psql [[\\d]] se dekhna bhoolna** (structure ka sach).`
  ],
  code:{demo:false, src:`-- PostgreSQL 16.15 (asli me chalaya)
create table users (
  id         bigint generated always as identity primary key,       -- har row ki pehchaan
  email      text not null unique,                                   -- natural pehchaan, par PK nahi
  name       text not null,
  age        int check (age between 13 and 120),
  created_at timestamptz not null default now()
);
create table orders (
  id           bigint generated always as identity primary key,
  user_id      bigint not null references users(id),               -- foreign key: ek user ke kai orders
  amount_paise bigint not null check (amount_paise > 0),
  status       text not null default 'created' check (status in ('created','paid','refunded'))
);
insert into users (email,name,age) values ('asha@example.com','Asha',22),('ravi@example.com','Ravi',31);
insert into orders (user_id,amount_paise) values (1,49900),(1,99900),(2,49900);

-- Many-to-many: junction table (dono FK milkar PK)
-- create table enrollments (student_id bigint references students(id), course_id bigint references courses(id), primary key (student_id, course_id));

-- Asli errors:
insert into orders (user_id,amount_paise) values (99,100);
--  ERROR: ... violates foreign key constraint "orders_user_id_fkey"  DETAIL: Key (user_id)=(99) is not present in table "users".
delete from users where id=1;
--  ERROR: ... Key (id)=(1) is still referenced from table "orders".`, note:`Tables, PK, FK aur many-to-many ka naksha. Galat user_id aur referenced user ko delete karne ke errors asli PostgreSQL 16.15 se hain.`},
  mistakes:[
    `**Foreign key lagaye bina "code sambhal lega" maan lena.** Kabhi na kabhi bug se orders bina user ke ban jaate; FK database ke star par hi galat jod rok deta hai.`,
    `**Ek hi jaankari kai tables me copy karna.** Naam badalne par kuch jagah purana reh jaata; jaankari ek jagah rakho aur JOIN se jodo.`],
  quiz:[
    {q:`Primary key aur foreign key kya hain?`, a:`**PK** har row ki unique, NULL-rahit pehchaan (aur index). **FK** ek column jo doosre table ke PK ko dikhata; asli me galat user_id par insert aur referenced user ke delete dono error. Isse data anaath nahi hota.`},
    {q:`Many-to-many rishta kaise banate?`, a:`**Beech ka junction table** (enrollments: student_id, course_id) jisme dono FK ho aur **dono milkar PK** (jodi duplicate na bane). One-to-many me FK "kai" wale table me.`}],
  recap:`Table/row/column typed. PK = unique, NOT NULL, index; surrogate id behtar, email UNIQUE. FK galat jod aur orphan delete rokta (asli errors). Rishte: 1-N FK kai wale me, 1-1 FK+UNIQUE, N-N junction. Ek jaankari ek jagah. SQL declarative: DDL, DML, DQL, TCL.`,
  can:[`Ek app ke liye tables, PK aur FK ka sahi naksha bana sakte ho.`, `One-to-many aur many-to-many rishte pehchan kar sahi tarah model kar sakte ho.`]},

{ i:1, slug:'sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb', icon:'type', title:'Data types — INTEGER, BIGINT, SERIAL, NUMERIC, VARCHAR, TEXT, BOOLEAN, DATE, TIMESTAMP, TIMESTAMPTZ, UUID, JSONB',
  hook:`Dukaan me **cheeni kilo me**, **doodh litre me**, **kapda meter me** naapte hain: **naap ki ikai (type) saamaan ke hisaab se.** Database column ke liye bhi **sahi type** chuno: **galat type = galat hisaab, bekaar jagah, ya chhupa bug.** Neeche har type ka **asli natija PostgreSQL 16.15** se dekha hai, jaise **0.1 + 0.2** ka float me kya aata.`,
  points:[
    `**Poore number (integer):** [[smallint]] (2 byte, ~±32 hazaar), [[integer]]/[[int]] (4 byte, **~±2.1 arab**), [[bigint]] (8 byte, **bahut bada**). **Asli me:** [[2147483647::int + 1]] -> **ERROR: integer out of range**, par [[2147483647::bigint + 1]] = **2147483648.** **Thumb rule:** **id aur ginti ke liye [[bigint]]** (badhta hua table int se bhar jaata, baad me badalna mehnga).`,
    `**Auto id: [[serial]] vs identity:** purana [[serial]] (sequence + default). **Naya aur behtar:** [[bigint generated always as identity]] (SQL standard). **Asli me:** [[generated always]] me **khud ka id dena mana** ([[cannot insert a non-DEFAULT value into column "id"]]). **Sequence gap kaam ka hissa:** row delete hone ya **rolled back insert** par **id wapas nahi aata** (asli me serial table me id **1, 3** dikha, 2 gayab). **Gapless id ki ummeed mat rakho.**`,
    `**Dashamlav ka sach: float vs numeric:** [[double precision]]/[[real]] **approximate**: asli me [[0.1::float8 + 0.2::float8]] = **0.30000000000000004**, par [[0.1::numeric + 0.2::numeric]] = **0.3.** **Paise/hisaab ke liye [[numeric(12,2)]]** ya (mera pasand) **paise ko [[bigint]] integer me** (pichhla Payments chapter; [[49900]] paise). **Float kabhi paise ke liye nahi.** [[numeric(p,s)]]: [[p]] kul ank, [[s]] dashamlav ke baad; asli [[9999999999.99::numeric(12,2)]] theek.`,
    `**Text: [[text]], [[varchar(n)]], [[char(n)]]:** PostgreSQL me **[[text]] aur [[varchar]] ki raftar lagbhag same**; [[varchar(n)]] sirf **lambai ka niyam** lagata. **Asli me:** [[varchar(2)]] column me [[insert 'abc']] -> **ERROR: value too long for type character varying(2)**, par **explicit cast** [['abc'::varchar(2)]] **chupchaap kaat deta ('ab')** (dono alag cheez!). **Aksar [[text]] + zaroorat par CHECK.** **[[char(n)]] bachna** (space se bharta). **Encoding UTF8** zaroori: asli me [[length('नमस्ते')]] = **6 akshar** par [[octet_length]] = **18 byte**; **SQL_ASCII database me ye galat ginti** deta (maine pehle galti se dekha: isliye database [[ENCODING 'UTF8']] se banao).`,
    `**Boolean aur NULL:** [[boolean]] (**true/false/NULL**). **NULL = "pata nahi"**, na zero na khaali text. **Asli me:** [[null = null]] -> **NULL** (true nahi!), [[null is null]] -> **true**, [[true and null]] -> **NULL**, [[false and null]] -> **false.** Isliye **[[IS NULL]]** use karo, **[[= NULL]]** nahi (agle [[filtering-and-or-in-between-like-ilike-is-null]]).`,
    `**Date/time: [[date]], [[time]], [[timestamp]], [[timestamptz]]:** **[[timestamp]]** = **bina time zone ke** (kiski ghadi? pata nahi). **[[timestamptz]]** = **ek pakka palal (instant)**, andar **UTC me store**, dikhate waqt **session ke time zone me.** **Asli me:** [['2026-10-29 10:00:00+00'::timestamptz]] ko [[set timezone='Asia/Kolkata']] par dekha -> **15:30:00+05:30**; wahi [[timestamp]] (bina tz) **10:00:00** hi rahi. **[[2026-10-29 10:00:00+05:30]] ko UTC me -> 04:30:00+00.** **Niyam: ghatna ka samay [[timestamptz]]**, sirf tareekh ([[date]]) alag. (Sandbox me default timezone alag tha: [[show timezone]] se dekho, aur **app me tz kaise tay** soch lo.)`,
    `**UUID aur JSONB:** **[[uuid]]** = 128-bit pehchaan, **guess karna mushkil**, kai servers me **bina takraav** ke banta ([[gen_random_uuid()]] **built-in**, asli me chala; **purana [[uuid-ossp]] extension** ki zaroorat nahi). **Nuksan:** bigint se bada, **random** hone se **index me bikhra** (agle chapters). **[[jsonb]]** = **binary JSON**, **kai tarah ke semi-structured data**: [[->]] (JSON), [[->>]] (text), [[#>>]] (path), [[@>]] (contains). **Asli me:** [[{"name":"Asha"}::jsonb -> 'name']] = **"Asha"** (quotes ke saath JSON), [[->> 'name']] = **Asha** (text), [[#>> '{tags,1}']] = **b**, [[@> '{"a":1}']] = **t.** **JSONB index kar sakte** (GIN; aage). **Par:** jis par filter/join/constraint chahiye use **asli column** banao, **jsonb me sab kuch nahi.**`,
    `**Arithmetic ke chhote jaal:** [[10/3]] = **3** (**integer division!**), [[10/3.0]] = **3.3333333333333333**, [[10%3]] = **1.** [[round(2.675::numeric,2)]] = **2.68.** **Dono taraf integer ho to bhaag integer.** **Cast:** [[x::numeric]] ya [[cast(x as numeric)]]. **Dhyan:** types ka **galat mel** par error ya chupke cast. [[pg_typeof(expr)]] se **type dekh sakte.**`,
    `**Type chunne ki list:** **id** bigint identity (ya uuid), **paisa** bigint paise (ya numeric), **naam/email** text, **flag** boolean NOT NULL DEFAULT, **ghatna ka samay** timestamptz, **sirf tareekh** date, **flexible blob** jsonb, **enum jaisa** text + CHECK (ya ENUM type). **Galtiyan:** (1) **int id** (bhar jaata). (2) **float me paisa.** (3) **timestamp (bina tz)** me ghatna ka samay. (4) **varchar(255) har jagah** (bekaar seema). (5) **char(n)**. (6) **SQL_ASCII encoding.** (7) **sab kuch jsonb me.** (8) **NULL ko khaali/0 samajhna.** (9) **integer division bhool.** (10) **Cast se chupke truncation.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15, database UTF8)
select 0.1::float8 + 0.2::float8 as float_sum, 0.1::numeric + 0.2::numeric as numeric_sum;
--  float_sum = 0.30000000000000004 | numeric_sum = 0.3
select 2147483647::int + 1;                    -- ERROR: integer out of range
select 2147483647::bigint + 1;                 -- 2147483648

create table t (v varchar(2));
insert into t values ('abc');                  -- ERROR: value too long for type character varying(2)
select 'abc'::varchar(2);                      -- ab   (explicit cast chupke kaat deta!)

select length('नमस्ते') as chars, octet_length('नमस्ते') as bytes;      -- 6 | 18 (UTF8)

select '2026-10-29 10:00:00+00'::timestamptz;                        -- timezone 'Asia/Kolkata' par: 2026-10-29 15:30:00+05:30
select '{"name":"Asha","tags":["a","b"]}'::jsonb -> 'name';           -- "Asha"  (JSON)
select '{"name":"Asha","tags":["a","b"]}'::jsonb ->> 'name';          -- Asha    (text)
select '{"tags":["a","b"]}'::jsonb #>> '{tags,1}';                    -- b
select '{"a":1}'::jsonb @> '{"a":1}';                                 -- t

select 10/3 as int_div, 10/3.0 as num_div, 10%3 as mod;               -- 3 | 3.3333333333333333 | 1
select null = null, null is null, true and null, false and null;     -- NULL | t | NULL | f
select gen_random_uuid();                                              -- built-in, extension nahi chahiye`, note:`Har natija PostgreSQL 16.15 se. SQL_ASCII database me akshar ginti galat aati thi, isliye database UTF8 me banao.`},
  mistakes:[
    `**Paise ko float ya double me rakhna.** 0.1 + 0.2 = 0.30000000000000004 jaise hisaab ke jhoote natije aate; numeric ya paise ko bigint integer me rakho.`,
    `**Ghatna ka samay bina time zone wale timestamp me rakhna.** Pata nahi kiski ghadi ka samay hai; timestamptz rakho jo ek pakka palal store karta aur dikhate waqt session tz me badalta.`],
  quiz:[
    {q:`Float aur numeric me kya fark, paise ke liye kya?`, a:`**Float approximate:** 0.1+0.2 = 0.30000000000000004; **numeric exact:** 0.3. Paise ke liye **numeric(12,2)** ya **bigint me paise**. Float kabhi nahi.`},
    {q:`timestamp aur timestamptz me kya fark?`, a:`**timestamp** bina tz (kiski ghadi pata nahi); **timestamptz** ek pakka palal (UTC store, session tz me dikhta): asli me 10:00+00 Kolkata par 15:30+05:30. **Ghatna ke samay ke liye timestamptz.**`}],
  recap:`int (4 byte, out of range) vs bigint; identity > serial, gaps normal. float approximate vs numeric exact vs paise bigint. text vs varchar(n) (insert error, cast truncate). UTF8 zaroori. boolean/NULL (null=null NULL). timestamptz for events. uuid (gen_random_uuid), jsonb (-> ->> #>> @>). 10/3 = 3.`,
  can:[`Har column ke liye sahi data type chun sakte ho aur uski wajah bata sakte ho.`, `Float, integer division aur timestamp ke chhupe jaal pehchan sakte ho.`]},

{ i:2, slug:'ddl-create-alter-drop-truncate', icon:'wrench', title:'DDL — CREATE TABLE, ALTER TABLE (add/drop/alter column), DROP TABLE, TRUNCATE',
  hook:`Ghar ke **naksha (structure)** badalna **saaman rakhne** se alag kaam hai: **deewar todna** ho to **andar ka saaman** bhi asar hota. **DDL (Data Definition Language)** table ka **dhaancha** banata-badalta: [[CREATE]], [[ALTER]], [[DROP]], [[TRUNCATE]]. PostgreSQL ki ek khaas baat: **DDL bhi transaction me** ho sakta (rollback!). Asli me chala kar dekha.`,
  points:[
    `**CREATE TABLE:** [[create table users (id bigint generated always as identity primary key, email text not null unique, ...)]]. **[[if not exists]]** (dobara chalane par error nahi). **Naam ke niyam:** **lowercase snake_case** ([[created_at]]), **quotes ka jhanjhat nahi** (CamelCase quotes me banta to har baar [["quote"]] likhna padta). **Schema** ([[public]]) default. **Copy structure:** [[create table orders_archive (like orders including all)]] (indexes/defaults samet; **asli me** chala). **Temp table:** [[create temp table ...]] (session ke saath khatam).`,
    `**ALTER TABLE (zindagi bhar ka kaam):** **add column:** [[alter table users add column city text]]. **Constraint ke saath:** [[add column plan text not null default 'free']] (purani rows me default bhar jaata). **Type badlo:** [[alter column name type varchar(50)]] (**bade table par purani rows dobara likhta, lock**: aage ka production topic). **Naam:** [[rename column city to home_city]], [[rename to]] (table). **Hatao:** [[drop column home_city]]. **Constraint:** [[add constraint plan_chk check (plan in ('free','pro'))]], [[drop constraint ...]]. **Asli me ye sab chale**, [[\\d users]] ne naya structure dikhaya.`,
    `**NOT NULL column bade table par jodna (dhyan):** [[add column x int not null]] **bina default** ke **purani rows hone par error**: purani rows ko kuch deni padegi. **Safe tarika:** (1) nullable jodo, (2) **purani rows bharo** (batch me), (3) [[set not null]]. **PostgreSQL 11+ me [[add column ... default <constant>]] turant** (table dobara nahi likhta; **version/case verify**). **Production me bade table par DDL ka lock** hota: **kam traffic me ya expand-contract** (aage ka Stage).`,
    `**DROP TABLE:** [[drop table logs]] **table + uska saara data gaya.** **[[if exists]]** (na ho to error nahi, **asli me [[NOTICE: table does not exist, skipping]]**). **[[cascade]]** (jin objects ne is par nirbhar kiya wo bhi **gaye**: **khatarnak**). **Bina cascade** referenced table drop **error** (FK ki wajah se). **Undo nahi** (jab tak transaction ya backup). **Production me DROP se pehle backup aur dobara sochna.**`,
    `**TRUNCATE:** [[truncate logs]] **saari rows ek saath, bahut tez** (DELETE ki tarah row-by-row nahi). **Fark (asli me):** 5 rows ke baad [[delete from logs]] + naya insert -> id **6** (counter chalta raha); [[truncate logs restart identity]] + naya insert -> id **1.** **TRUNCATE ke aur fark:** **WHERE nahi**, FK se jude table par **[[cascade]]** chahiye (khatarnak), **triggers/locks alag**, PostgreSQL me **transaction me rollback ho sakta.** **Test/saaf-safai me, asli data par soch kar.**`,
    `**Transactional DDL (PostgreSQL ki taakat, asli me):** [[begin; alter table users add column temp int; rollback;]] -> **column nahi bana** (information_schema me **temp nahi**). **Matlab:** **migration ek transaction me**, **beech me fail to sab wapas** (kai doosre DB me DDL auto-commit ho jaata). **Fir bhi dhyan:** kuch commands transaction me nahi ([[create index concurrently]], [[create database]]; **verify**). **Isliye migration tools** ([[prisma migrate]]; agle chapters) isi par bante.`,
    `**Schema badalne ka tareeka (migrations):** **SQL ya tool ki migration files**, **version me** (git), **roz ek hi order me**, **dev -> staging -> prod.** **Kabhi production me haath se [[ALTER]]** (bina record, bina rollback yojna). **Backward-compatible** badlav (naya column jodo, purana baad me hatao: **expand/contract**) taaki **deploy ke dauran purana code bhi chale.** (Aage [[build-notes-app-trpc-prisma-zod]] jaise projects me Prisma migrations.)`,
    `**Dekhne ke commands (psql):** [[\\dt]] tables, [[\\d table]] structure, [[\\dn]] schemas, [[\\l]] databases, [[\\x]] lambi rows. **SQL se:** [[select column_name, data_type from information_schema.columns where table_name='users']]. **GUI:** pgAdmin/DBeaver/TablePlus. **Hamesha dekho** ki **sahi database aur schema** me ho ([[select current_database(), current_schema()]]).`,
    `**Galtiyan:** (1) **Production me haath se ALTER.** (2) **DROP/TRUNCATE galat database me** (prod!). (3) **CASCADE bina soche.** (4) **NOT NULL bina default bade table par.** (5) **Bade table par type badalna** (lock). (6) **Migration bina version control.** (7) **CamelCase ke quoted naam.** (8) **if not exists/if exists ke bina** scripts (dobara chalane par toot). (9) **DELETE aur TRUNCATE ko ek jaisa maanna** (id counter, speed, WHERE). (10) **Backup ke bina DROP.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
create table if not exists users (
  id bigint generated always as identity primary key,
  email text not null unique, name text not null,
  age int check (age between 13 and 120), created_at timestamptz not null default now());

alter table users add column city text;
alter table users add column plan text not null default 'free';       -- purani rows me 'free' bhar gaya
alter table users alter column name type varchar(50);
alter table users rename column city to home_city;
alter table users drop column home_city;
alter table users add constraint plan_chk check (plan in ('free','pro'));

-- Transactional DDL: rollback se column nahi bana
begin; alter table users add column temp int; rollback;
select column_name from information_schema.columns where table_name='users' order by ordinal_position;   -- temp nahi

-- DELETE vs TRUNCATE (5 rows ke baad)
delete from logs;            insert into logs (msg) values ('after delete');     -- id 6 (counter chalta raha)
truncate logs restart identity; insert into logs (msg) values ('after truncate'); -- id 1

drop table logs;             -- table + data gaya
drop table if exists logs;   -- NOTICE: table "logs" does not exist, skipping`, note:`ALTER, transactional DDL, DELETE vs TRUNCATE aur drop if exists asli PostgreSQL 16.15 par chale. Bade table par DDL ka lock aur version-wise farak docs se verify karo.`},
  mistakes:[
    `**Production me haath se ALTER ya DROP chalana.** Record aur rollback yojna nahi hoti aur galat database me chalne ka dar; version-controlled migration tool se badlav lagao.`,
    `**TRUNCATE ya DROP ko CASCADE ke saath bina soche chalana.** Jude hue tables ka data bhi ud jaata; pehle dekho kya jude hain aur backup lo.`],
  quiz:[
    {q:`DELETE aur TRUNCATE me fark?`, a:`**DELETE** WHERE ke saath, row-by-row, id counter chalta rehta (asli me 6). **TRUNCATE** saari rows ek saath tez, WHERE nahi, [[restart identity]] se counter 1, FK par cascade. Dono me data gaya, transaction ke andar rollback ho sakta.`},
    {q:`Transactional DDL ka matlab aur fayda?`, a:`PostgreSQL me **ALTER/CREATE bhi transaction me**: begin; alter ...; rollback; to column bana hi nahi (asli test). Migration ek transaction me, fail par sab wapas (kai DB me DDL auto-commit hota).`}],
  recap:`CREATE (if not exists, snake_case, like including all). ALTER add/type/rename/drop/constraint; NOT NULL bina default purani rows par error. DROP (if exists, cascade khatarnak). TRUNCATE (tez, restart identity). Transactional DDL (rollback). Migrations version me, expand/contract. psql: \\dt \\d.`,
  can:[`Table banana aur ALTER se surakshit tarah badalna jaante ho.`, `DELETE, TRUNCATE aur DROP ka fark aur khatra samjha sakte ho.`]},

{ i:3, slug:'constraints-not-null-unique-check-default-primary-foreign-key', icon:'shield', title:'Constraints — NOT NULL, UNIQUE, CHECK, DEFAULT, PRIMARY KEY, FOREIGN KEY, REFERENCES',
  hook:`Gate par **guard** hota jo **galat logon ko andar nahi aane deta.** **Constraints database ke guard** hain: **code me bug ho, koi seedha SQL chalaye, ya admin galti kare, tab bhi guard rokta.** Asli me **har constraint ko todne ki koshish** karke **PostgreSQL ke asli error** dekhe. **Code ki jaanch** (zod/validation) aur **DB constraints dono chahiye.**`,
  points:[
    `**NOT NULL:** column **khaali nahi ho sakta.** **Asli me:** [[insert into users (email) values ('y@example.com')]] (naam nahi) -> **ERROR: null value in column "name" ... violates not-null constraint**, saath me **poori failing row** dikhi. **Default sochna:** kya ye jaankari **hamesha hogi?** to NOT NULL. **Baad me lagana** bade table par mehnga, **shuru se sochna.**`,
    `**UNIQUE:** **duplicate nahi.** [[email text not null unique]] -> **asli me** doosri baar wahi email: **ERROR: duplicate key value violates unique constraint "users_email_key"**, **DETAIL: Key (email)=(asha@example.com) already exists.** **PostgreSQL me UNIQUE ke saath index bhi banta** (isi se check tez). **NULL aur UNIQUE:** NULL **"anjaan" maana jaata**, isliye **kai NULL allowed** (do users bina email ke chalte; **PG15+ me [[nulls not distinct]] option; verify**). **Kai column milkar unique:** [[unique (user_id, course_id)]]. **Ye "check-then-insert" race ka asli upay** (pichhla Backend idempotency).`,
    `**CHECK:** **apna niyam**: [[check (age between 13 and 120)]], [[check (amount_paise > 0)]], [[check (status in ('created','paid','refunded'))]]. **Asli me:** age **5** -> **ERROR: new row ... violates check constraint "users_age_check"**; amount **-5** -> check fail. **Fayda:** **enum jaisa** niyam bina alag type ke, **negative paise, galat status** DB hi rokta. **NULL par CHECK pass** ho jaata (NULL "anjaan"), isliye **NOT NULL saath me** lagao.`,
    `**DEFAULT:** value **na do to ye bhar jaata.** [[status text not null default 'created']], [[created_at timestamptz not null default now()]]. **Asli me** orders ka status khud [[created]] aaya. **[[now()]]** transaction ke shuru ka samay, **[[clock_timestamp()]]** abhi ka. **DEFAULT sirf INSERT par** (UPDATE par nahi); **explicit NULL** dene par NULL jaata (default nahi) — **do cheez alag.** [[default]] keyword se bhi: [[insert ... values (default, ...)]].`,
    `**PRIMARY KEY:** **NOT NULL + UNIQUE + pehchaan** (ek table me **ek hi PK**, par **kai column milkar** ho sakta: composite). **Auto id:** [[generated always as identity]] (pichhla [[sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb]]). **Composite PK** junction table me ([[primary key (student_id, course_id)]]). **PK ko kabhi badalna nahi** (FK toot-te).`,
    `**FOREIGN KEY / REFERENCES:** [[user_id bigint not null references users(id)]]. **Asli me:** galat id par insert **error**, referenced user ka delete **error.** **[[ON DELETE]] ke options:** [[NO ACTION/RESTRICT]] (default: mana), [[CASCADE]] (**bachche rows bhi hatao**: **khatarnak, soch ke**), [[SET NULL]] (FK ko NULL), [[SET DEFAULT]]. **Udaharan:** [[references users(id) on delete cascade]] (user gaya to uske sessions gaye theek; **orders/invoices par nahi**: paise ka record hatana nahi). **FK column par index khud banao** (PG khud nahi banata; join/delete tez ke liye; aage indexes).`,
    `**Constraint ko naam do aur dekho:** [[constraint users_age_ok check (...)]] taaki **error me saaf naam** aaye aur **hatana/badalna aasaan** ([[drop constraint users_age_ok]]). **Structure dekhna:** [[\\d users]] me **Indexes/Check constraints/Referenced by** (asli me dikha). **Deferrable** (transaction ke ant tak jaanch rukwana; circular FK; **verify**). **Existing data par naya constraint:** [[add constraint ... not valid]] phir [[validate constraint]] (**bade table par lock kam**; verify).`,
    `**Kyun DB me jaanch (sirf code me nahi):** (1) **Kai services/scripts** ek hi DB par. (2) **Bug ya race** ([[check-then-insert]] me do request ek saath). (3) **Direct SQL/migration/admin** galti. (4) **Aakhri deewar.** **App me zod/validation** **achha UX** (saaf error message) deta; **DB constraints sach ki guarantee.** **Dono:** app saaf error dikhaye, DB chup-chaap kabhi galat data na jaane de. **Error ko pakdo:** PG ka [[code]] ([[23505]] unique, [[23503]] FK, [[23502]] not null, [[23514]] check) app me **saaf message** me badlo (**SQLSTATE codes; verify**). Pichhla [[http-status-codes]]: **409 conflict** duplicate par.`,
    `**Galtiyan:** (1) **Sirf code me jaanch**, DB me constraint nahi. (2) **UNIQUE ke bajaye check-then-insert** (race). (3) **NOT NULL bhoolna** (CHECK/UNIQUE NULL ko paar kar dete). (4) **ON DELETE CASCADE financial records par.** (5) **FK column par index nahi.** (6) **Constraint ka naam nahi** (error samajhna mushkil). (7) **CHECK me badalte niyam** (list badalti ho to alag table/FK). (8) **PK badalna.** (9) **Bade table par validate bina not valid.** (10) **SQLSTATE ko 500 bana dena** (409/400 hona chahiye).`
  ],
  code:{demo:false, src:`-- Har constraint ko todo (asli PostgreSQL 16.15 ke errors)
create table users (
  id bigint generated always as identity primary key,
  email text not null unique, name text not null,
  age int constraint users_age_ok check (age between 13 and 120),
  created_at timestamptz not null default now());
create table orders (
  id bigint generated always as identity primary key,
  user_id bigint not null references users(id),
  amount_paise bigint not null check (amount_paise > 0),
  status text not null default 'created' check (status in ('created','paid','refunded')));

insert into users (email,name,age) values ('asha@example.com','Asha',22);
insert into users (email,name) values ('asha@example.com','Dup');
--  ERROR: duplicate key value violates unique constraint "users_email_key"   DETAIL: Key (email)=(asha@example.com) already exists.
insert into users (email,name,age) values ('x@example.com','X',5);
--  ERROR: new row for relation "users" violates check constraint "users_age_ok"
insert into users (email) values ('y@example.com');
--  ERROR: null value in column "name" of relation "users" violates not-null constraint
insert into orders (user_id,amount_paise) values (99,100);
--  ERROR: ... violates foreign key constraint "orders_user_id_fkey"   Key (user_id)=(99) is not present in table "users".
insert into orders (user_id,amount_paise) values (1,-5);
--  ERROR: new row for relation "orders" violates check constraint "orders_amount_paise_check"
delete from users where id = 1;    -- jab orders hain: ERROR ... is still referenced from table "orders"

-- App me: SQLSTATE ko saaf jawab me badlo (23505 unique -> 409, 23503 FK -> 400/409, 23502 not null -> 400, 23514 check -> 400)`, note:`Har constraint ko todne ke asli PostgreSQL 16.15 errors. SQLSTATE codes aur not valid/validate ka lock behavior docs se verify karo.`},
  mistakes:[
    `**Duplicate rokne ke liye pehle SELECT karke phir INSERT karna.** Do request ek saath dono SELECT paar kar jaati; UNIQUE constraint lagao jo aakhri guard hai.`,
    `**Sirf code ya zod me jaanch karke DB constraint na lagana.** Doosri service, script ya bug galat data daal deta; DB constraints sach ki guarantee hain, app ki jaanch achhe error ke liye.`],
  quiz:[
    {q:`UNIQUE, CHECK aur NOT NULL ka NULL ke saath kya sulook?`, a:`**NOT NULL** NULL rokta. **UNIQUE** me **kai NULL allowed** (NULL anjaan). **CHECK** NULL par **pass** ho jaata. Isliye jo column zaroori ho use NOT NULL bhi lagao.`},
    {q:`ON DELETE CASCADE kab theek, kab nahi?`, a:`**Theek:** user ke sessions/tokens jaise bachche data. **Nahi:** orders/invoices jaise paise ke record jinko hatana nahi; default (RESTRICT/NO ACTION) ya SET NULL. Asli me bina cascade delete par error aaya.`}],
  recap:`NOT NULL, UNIQUE (kai NULL ok; race ka upay), CHECK (NULL par pass), DEFAULT (insert par), PK (NOT NULL+UNIQUE, composite), FK/REFERENCES (ON DELETE options, index khud). Constraints ko naam. Asli errors. App me SQLSTATE -> 409/400. DB + app dono jaanch.`,
  can:[`Table par sahi constraints lagakar galat data DB star par rok sakte ho.`, `Constraint errors ko app me saaf message aur sahi status me badal sakte ho.`]},
];
