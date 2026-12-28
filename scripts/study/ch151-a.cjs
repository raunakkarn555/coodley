// Stage 3.1 · Chapter c3-1-5 (SQL Bilkul Shuru Se) · topics 0-6
module.exports = [
{ i:0, slug:'database-kya-hai-sql-intro', icon:'columns', title:'Database kya hai — SQL, table aur Excel se fark',
  hook:`Kirana dukaan ka bahi-khata: har panne par tay khaane (naam, tareekh, rakam). Database wahi bahi hai jo lakhon entry me bhi turant jawab deta hai.`,
  points:[
    `**Database** = jankari ka vyavasthit, surakshit bhandaar.`,
    `**DBMS** wo software jo ise chalata hai: PostgreSQL, MySQL, SQLite.`,
    `**Table** = rows aur columns.`,
    `**Row** ek cheez (ek student); **column** uski ek baat (umar).`,
    `**SQL** database se baat karne ki bhasha.`,
    `**Excel se fark:** kai log ek saath, niyam (constraints), bahut bada data, permissions.`,
    `**Relational:** tables aapas me key se judti hain.`,
    `**NoSQL** (jaise MongoDB) alag tarah ka dhancha rakhta hai.`,
    `**App se rishta:** browser seedha database se baat nahi karta; beech me backend hota hai.`],
  code:{demo:false, src:`-- students table (soch ke dekho)
--  id | naam  | shehar
--   1 | Asha  | Pune
--   2 | Ravi  | Jaipur

SELECT naam FROM students WHERE shehar = 'Pune';
-- Jawab: Asha`, note:`[[--]] se SQL me comment. Keywords (SELECT, FROM) bade akshar me likhna sirf aadat hai.`},
  mistakes:[
    `SQL aur PostgreSQL ko ek samajhna: ek **bhasha**, doosra **software**.`,
    `Database ko sirf badi Excel sheet samajhna.`],
  quiz:[
    {q:`Ek student ki poori jankari table me kya kehlati hai?`, a:`**Row**.`},
    {q:`PostgreSQL kya hai?`, a:`Ek **DBMS** jo SQL samajhta hai.`}],
  recap:`Table = rows + columns. SQL bhasha, PostgreSQL software.`,
  can:[`Database ki zaroorat samjha sakte ho.`, `Table, row, column pehchan sakte ho.`]},

{ i:1, slug:'postgres-setup-psql-first-time', icon:'monitor', title:'PostgreSQL setup — install, psql aur online playground',
  hook:`Cricket seekhne ko pehle maidan chahiye. SQL ka maidan ek chalta hua database hai.`,
  points:[
    `**Bina install:** online SQL playground se shuru kar sakte ho.`,
    `**Computer par:** postgresql.org se installer, ya [[apt]] / [[brew]].`,
    `**Docker** ho to ek command me.`,
    `**[[psql]]** terminal wala client; **pgAdmin / DBeaver** GUI.`,
    `**Server** peeche chalta hai, aam port [[5432]].`,
    `**[[\\\\l]]** databases, **[[\\\\c naam]]** judo, **[[\\\\dt]]** tables, **[[\\\\d table]]** dhancha, **[[\\\\q]]** bahar.`,
    `**SQL ke aakhir me [[;]]**.`,
    `**Password** yaad rakho; code me mat likho.`],
  code:{demo:false, src:`# Ubuntu
sudo apt install postgresql
sudo -u postgres psql

# ya Docker
docker run --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres
docker exec -it pg psql -U postgres

-- psql ke andar
CREATE DATABASE school;
\\c school
SELECT version();
\\dt
\\q`, note:`Backslash wale commands sirf [[psql]] ke hain, SQL nahi.`},
  mistakes:[
    `[[;]] bhoolkar sochna ki psql atak gaya.`,
    `Asli password GitHub par daal dena.`],
  quiz:[
    {q:`Tables ki list psql me?`, a:`[[\\\\dt]].`},
    {q:`Prompt [[school-#]] ban gaya, kyun?`, a:`Statement **adhoora** hai; [[;]] baaki.`}],
  recap:`Install ya playground, psql, \\\\c, \\\\dt, semicolon.`,
  can:[`Database bana kar jud sakte ho.`, `psql ke basic commands chala sakte ho.`]},

{ i:2, slug:'sql-first-table-insert-select', icon:'check', title:'Pehli table — CREATE, INSERT, SELECT, UPDATE, DELETE',
  hook:`Register banaya (CREATE), naam likhe (INSERT), padha (SELECT), sudhara (UPDATE), kaata (DELETE). Paanch kaam, poori zindagi kaam aate hain.`,
  points:[
    `**[[CREATE TABLE]]** me column aur type.`,
    `**Types:** [[TEXT]], [[INTEGER]], [[BOOLEAN]], [[DATE]].`,
    `**[[PRIMARY KEY]]** har row ki pehchaan.`,
    `**[[GENERATED ALWAYS AS IDENTITY]]** se id apne aap.`,
    `**Text single quotes** me: [['Pune']].`,
    `**[[SELECT *]]** sab columns; seekhne me theek.`,
    `**[[UPDATE]] aur [[DELETE]] me [[WHERE]]** lagana mat bhoolo.`,
    `**Pehle SELECT** se dekho kaunsi rows badlengi.`],
  code:{demo:false, src:`CREATE TABLE students (
  id     INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  naam   TEXT NOT NULL,
  umar   INTEGER,
  shehar TEXT
);

INSERT INTO students (naam, umar, shehar) VALUES
  ('Asha', 20, 'Pune'),
  ('Ravi', 22, 'Jaipur'),
  ('Meena', NULL, 'Pune');

SELECT * FROM students;
SELECT naam, umar FROM students WHERE shehar = 'Pune' ORDER BY naam;

UPDATE students SET umar = 21 WHERE id = 1;
DELETE FROM students WHERE id = 2;

SELECT COUNT(*) FROM students;`, note:`Aakhri count 2 aayega. [[WHERE]] hata kar DELETE karte to poori table khaali ho jaati.`},
  mistakes:[
    `[[WHERE]] ke bina [[UPDATE]] / [[DELETE]].`,
    `Text ke liye double quotes: SQL me wo column naam maana jaata hai.`],
  quiz:[
    {q:`Nayi row kis se?`, a:`[[INSERT]].`},
    {q:`[["Pune"]] se error kyun?`, a:`Double quotes **column/table naam** ke liye hain.`}],
  recap:`CREATE, INSERT, SELECT, UPDATE, DELETE; WHERE zaroori.`,
  can:[`Table bana kar data daal sakte ho.`, `Surakshit update/delete kar sakte ho.`]},

{ i:3, slug:'sql-null-and-case-basics', icon:'help', title:'NULL aur CASE — "pata nahi" wali value aur SQL ka if-else',
  hook:`Form me khaali chhoda khana "zero" nahi hota; matlab "pata nahi". SQL me wahi **NULL** hai.`,
  points:[
    `**NULL** = value nahi / agyaat.`,
    `**0 aur khaali string** se alag.`,
    `**[[= NULL]] kaam nahi karta**; [[IS NULL]] / [[IS NOT NULL]].`,
    `**NULL ke saath hisaab** ka jawab NULL.`,
    `**[[COALESCE(x, 0)]]** NULL ki jagah doosri value.`,
    `**[[COUNT(col)]]** NULL nahi ginta, [[COUNT(*)]] sab.`,
    `**[[CASE WHEN ... THEN ... ELSE ... END]]** shart ke hisaab se value.`,
    `**[[NOT IN]] me NULL** ho to jawab khaali aa sakta hai.`],
  code:{demo:false, src:`CREATE TABLE marks (naam TEXT, score INTEGER);
INSERT INTO marks VALUES ('Asha', 82), ('Ravi', 35), ('Meena', NULL);

SELECT * FROM marks WHERE score = NULL;      -- kuch nahi
SELECT * FROM marks WHERE score IS NULL;     -- Meena

SELECT naam,
       COALESCE(score, 0) AS score,
       CASE
         WHEN score IS NULL THEN 'absent'
         WHEN score >= 40 THEN 'pass'
         ELSE 'fail'
       END AS nateeja
FROM marks;

SELECT COUNT(*), COUNT(score), AVG(score) FROM marks;`, note:`Jawab: 3, 2, 58.5. AVG bhi NULL ko chhod deta hai.`},
  mistakes:[
    `[[!= 'x']] se soch lena ki NULL wali rows bhi aayengi.`,
    `NULL ko 0 samajhna.`],
  quiz:[
    {q:`NULL ko kaise dhoondhte hain?`, a:`[[IS NULL]].`},
    {q:`[[5 + NULL]]?`, a:`**NULL**.`}],
  recap:`IS NULL, COALESCE, CASE, COUNT ka fark.`,
  can:[`NULL wali galtiyan pakad sakte ho.`, `CASE se category bana sakte ho.`]},

{ i:4, slug:'sql-string-number-date-functions', icon:'calc', title:'Built-in functions — text, number aur date',
  hook:`Rasoi me chaaku, chhanni, mixer pehle se hain; khud nahi banate. SQL ke functions wahi auzaar hain.`,
  points:[
    `**Text:** [[UPPER]], [[LOWER]], [[LENGTH]], [[TRIM]], [[||]] jodna.`,
    `**Number:** [[ROUND]], [[CEIL]], [[FLOOR]], [[ABS]].`,
    `**Integer / integer** = integer ([[7/2]] = 3).`,
    `**Date:** [[CURRENT_DATE]], [[now()]].`,
    `**[[EXTRACT(YEAR FROM d)]]**, **[[date_trunc]]**.`,
    `**Interval:** [[now() - INTERVAL '7 days']].`,
    `**Time ke liye [[TIMESTAMPTZ]]** rakho.`,
    `**WHERE me column par function** index ko bekaar kar sakta hai.`],
  code:{demo:false, src:`SELECT UPPER('asha'), LENGTH('asha'), TRIM('  hi  '), 'Sharma' || ', ' || 'Asha';
SELECT 7 / 2 AS poora, 7 / 2.0 AS dashamlav, ROUND(10 / 3.0, 2);

CREATE TABLE orders (id INT, amount NUMERIC(10,2), created_at TIMESTAMPTZ DEFAULT now());
INSERT INTO orders (id, amount) VALUES (1, 250), (2, 99.50);

SELECT id, EXTRACT(YEAR FROM created_at) AS saal,
       to_char(created_at, 'DD Mon YYYY') AS tareekh
FROM orders
WHERE created_at >= now() - INTERVAL '7 days';

SELECT date_trunc('month', created_at) AS mahina, SUM(amount)
FROM orders GROUP BY 1;`, note:`Paise ke liye [[NUMERIC]], float nahi.`},
  mistakes:[
    `Paise [[REAL]] / float me rakhna.`,
    `Integer division bhoolna.`],
  quiz:[
    {q:`[[7/2]] SQL me?`, a:`**3**.`},
    {q:`Pichhle 7 din?`, a:`[[>= now() - INTERVAL '7 days']].`}],
  recap:`Text, number, date functions; NUMERIC aur TIMESTAMPTZ.`,
  can:[`Data ko saaf format me nikaal sakte ho.`, `Date ke hisaab se report bana sakte ho.`]},

{ i:5, slug:'sql-relationships-first-join', icon:'link', title:'Do tables ko jodna — foreign key aur pehla JOIN',
  hook:`School register me har bachche ke saamne class ka **number** likha hai, poori class ki kahani nahi. Zaroorat par class register se mila lete ho.`,
  points:[
    `**Data dohraao mat**; alag table banao.`,
    `**Foreign key** doosri table ki primary key ki taraf ishara.`,
    `**Database rokta hai** aisi id jo maujood nahi.`,
    `**One-to-many:** ek class, kai students.`,
    `**[[JOIN ... ON]]** se jodo.`,
    `**[[JOIN]]** sirf jinka match hai.`,
    `**[[LEFT JOIN]]** baayin table ki sab rows.`,
    `**Alias** ([[s]], [[c]]) se chhota likho.`],
  code:{demo:false, src:`CREATE TABLE classes (id INT PRIMARY KEY, naam TEXT NOT NULL);
CREATE TABLE pupils (
  id INT PRIMARY KEY,
  naam TEXT NOT NULL,
  class_id INT REFERENCES classes(id)
);
INSERT INTO classes VALUES (1, 'BCA'), (2, 'BBA');
INSERT INTO pupils VALUES (1, 'Asha', 1), (2, 'Ravi', 1), (3, 'Meena', NULL);

SELECT p.naam, c.naam AS class
FROM pupils p JOIN classes c ON c.id = p.class_id;          -- Meena nahi

SELECT p.naam, c.naam AS class
FROM pupils p LEFT JOIN classes c ON c.id = p.class_id;     -- Meena bhi

SELECT c.naam, COUNT(p.id) AS students
FROM classes c LEFT JOIN pupils p ON p.class_id = c.id
GROUP BY c.id, c.naam
ORDER BY c.id;

-- INSERT INTO pupils VALUES (4, 'Kabir', 99);   -- error: class 99 hai hi nahi`, note:`BBA ka count 0 aata hai kyunki [[COUNT(p.id)]] NULL nahi ginta.`},
  mistakes:[
    `[[ON]] shart bhoolkar har row ko har row se jod dena.`,
    `Class ka naam har student row me likhna.`],
  quiz:[
    {q:`Foreign key kya rokta hai?`, a:`**Gair-maujood** row ka hawala.`},
    {q:`Meena kis JOIN me dikhi?`, a:`**LEFT JOIN**.`}],
  recap:`Alag tables, foreign key, JOIN / LEFT JOIN.`,
  can:[`Do related tables bana sakte ho.`, `Jodkar report nikaal sakte ho.`]},

{ i:6, slug:'sql-project-library-database', icon:'target', title:'Project: Library database — design se report tak',
  hook:`Ab poora ghar banao: kamre (tables), darwaze (keys) aur niyam (constraints).`,
  points:[
    `**Tables:** books, members, loans.`,
    `**Loans** beech ki table: kaun, kaunsi kitaab, kab.`,
    `**Constraints** se galat data roko.`,
    `**[[returned_on]] NULL** = abhi wapas nahi.`,
    `**Report:** kiske paas kaunsi kitaab.`,
    `**Sabse zyada li gayi** kitaab.`,
    `**Partial unique index:** ek kitaab ek waqt ek hi ke paas.`,
    `**Script file** me rakho taaki dobara bana sako.`],
  code:{demo:false, src:`CREATE TABLE books (id INT PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE members (id INT PRIMARY KEY, naam TEXT NOT NULL);
CREATE TABLE loans (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  book_id INT NOT NULL REFERENCES books(id),
  member_id INT NOT NULL REFERENCES members(id),
  taken_on DATE NOT NULL DEFAULT CURRENT_DATE,
  returned_on DATE CHECK (returned_on >= taken_on)
);
CREATE UNIQUE INDEX one_open_loan ON loans(book_id) WHERE returned_on IS NULL;

INSERT INTO books VALUES (1, 'Godaan'), (2, 'Gitanjali');
INSERT INTO members VALUES (1, 'Asha'), (2, 'Ravi');
INSERT INTO loans (book_id, member_id) VALUES (1, 1);

SELECT m.naam, b.title, l.taken_on
FROM loans l
JOIN members m ON m.id = l.member_id
JOIN books b ON b.id = l.book_id
WHERE l.returned_on IS NULL;

SELECT b.title, COUNT(l.id) AS baar
FROM books b LEFT JOIN loans l ON l.book_id = b.id
GROUP BY b.id, b.title ORDER BY baar DESC, b.title;

-- INSERT INTO loans (book_id, member_id) VALUES (1, 2);  -- error: kitaab bahar hai`, note:`Niyam database me ho to app ki galti bhi data kharab nahi kar paati.`},
  mistakes:[
    `Sab kuch ek badi table me.`,
    `Niyam sirf app code me rakhna.`],
  quiz:[
    {q:`Loans table kyun?`, a:`Member aur book ka **many-to-many** rishta aur itihaas.`},
    {q:`Partial unique index ne kya roka?`, a:`Ek kitaab ke **do khule loan**.`}],
  recap:`Tables, keys, constraints, reports.`,
  can:[`Chhota database design kar sakte ho.`, `Kaam ki reports likh sakte ho.`]},
];
