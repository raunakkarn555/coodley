// Stage 3.1 · Chapter c3-1-6 (SQL Advanced & Production) · topics 0-5
module.exports = [
{ i:0, slug:'sql-views-materialized-views', icon:'search', title:'Views aur materialized views',
  hook:`Baar-baar wahi lamba raasta batane ke bajay uska naam rakh do: "school wala raasta". View ek query ka naam hai.`,
  points:[
    `**View** saved query; data alag se store nahi.`,
    `**Faayda:** lambi JOIN chhupti hai.`,
    `**Permission:** sirf view dikhao, poori table nahi.`,
    `**Materialized view** nateeja store karta hai.`,
    `**Tez padhai**, par data purana ho sakta hai.`,
    `**[[REFRESH MATERIALIZED VIEW]]** se taaza.`,
    `**[[CONCURRENTLY]]** ke liye unique index.`,
    `**View par view par view** mat banao.`],
  code:{demo:false, src:`CREATE TABLE sales (city TEXT, amount NUMERIC);
INSERT INTO sales VALUES ('Pune', 100), ('Pune', 50), ('Jaipur', 70);

CREATE VIEW city_total AS
  SELECT city, SUM(amount) AS total FROM sales GROUP BY city;

CREATE MATERIALIZED VIEW city_total_mv AS
  SELECT city, SUM(amount) AS total FROM sales GROUP BY city;
CREATE UNIQUE INDEX ON city_total_mv (city);

INSERT INTO sales VALUES ('Pune', 25);
SELECT * FROM city_total ORDER BY city;      -- Pune 175 (taaza)
SELECT * FROM city_total_mv ORDER BY city;   -- Pune 150 (purana)

REFRESH MATERIALIZED VIEW CONCURRENTLY city_total_mv;
SELECT * FROM city_total_mv ORDER BY city;   -- ab 175`, note:`Refresh kab hoga, ye tumhe tay karna hai (cron ya app).`},
  mistakes:[
    `Materialized view ko apne aap taaza maanna.`,
    `View se performance apne aap behtar hone ki ummeed.`],
  quiz:[
    {q:`Naya data kisme turant?`, a:`Normal **view** me.`},
    {q:`Materialized view kab?`, a:`Bhaari report jo **thodi purani** chale.`}],
  recap:`View = naam wali query; materialized = saved nateeja.`,
  can:[`Report ke liye view bana sakte ho.`, `Dono me chunav kar sakte ho.`]},

{ i:1, slug:'sql-functions-procedures-plpgsql', icon:'fx', title:'Stored functions aur procedures — database ke andar logic',
  hook:`Bank counter par "paise transfer" ek hi parchi hai; andar ke saare kadam clerk jaanta hai.`,
  points:[
    `**Function** value lautata hai, query me chalta hai.`,
    `**Procedure** [[CALL]] se chalta hai.`,
    `**SQL ya PL/pgSQL** bhasha.`,
    `**PL/pgSQL:** variables, IF, loop.`,
    `**[[RAISE EXCEPTION]]** se rokna; badlav wapas.`,
    `**Faayda:** logic data ke paas, kam round trips.`,
    `**Nuksaan:** test, version aur debug mushkil.`,
    `**Zyada business logic** app me hi rakho.`],
  code:{demo:false, src:`CREATE TABLE accounts (id INT PRIMARY KEY, balance NUMERIC NOT NULL CHECK (balance >= 0));
INSERT INTO accounts VALUES (1, 500), (2, 100);

CREATE FUNCTION with_gst(amount NUMERIC) RETURNS NUMERIC
LANGUAGE sql IMMUTABLE AS $$ SELECT ROUND(amount * 1.18, 2) $$;

CREATE PROCEDURE transfer(src INT, dst INT, amt NUMERIC)
LANGUAGE plpgsql AS $$
BEGIN
  IF amt <= 0 THEN RAISE EXCEPTION 'rakam galat'; END IF;
  UPDATE accounts SET balance = balance - amt WHERE id = src;
  IF NOT FOUND THEN RAISE EXCEPTION 'khata nahi mila'; END IF;
  UPDATE accounts SET balance = balance + amt WHERE id = dst;
  IF NOT FOUND THEN RAISE EXCEPTION 'khata nahi mila'; END IF;
END $$;

SELECT with_gst(100);                 -- 118.00
CALL transfer(1, 2, 200);
SELECT * FROM accounts ORDER BY id;   -- 300, 300`, note:`Balance kam ho to [[CHECK]] fail hoga aur dono update wapas ho jaayenge.`},
  mistakes:[
    `Migration ke bina database me haath se function badalna.`,
    `Har chhoti cheez procedure me.`],
  quiz:[
    {q:`Procedure kaise chalate hain?`, a:`[[CALL]].`},
    {q:`Beech me error ho to pehla update?`, a:`**Wapas** ho jaata hai.`}],
  recap:`Function value deta, procedure kaam karta; kam aur soch kar.`,
  can:[`Chhota function likh sakte ho.`, `Kab database me logic rakhein, bata sakte ho.`]},

{ i:2, slug:'sql-users-roles-permissions', icon:'lock', title:'Users, roles aur permissions — GRANT aur REVOKE',
  hook:`Office me sabko tijori ki chaabi nahi milti. Database me bhi har kisi ko utna hi adhikar jitna kaam.`,
  points:[
    `**Role** user bhi ho sakta hai, group bhi.`,
    `**[[LOGIN]]** wala role judta hai.`,
    `**[[GRANT SELECT ON table]]** adhikar dena.`,
    `**[[REVOKE]]** wapas lena.`,
    `**Schema par [[USAGE]]** bhi chahiye.`,
    `**Least privilege:** app ko superuser mat banao.`,
    `**Alag role:** app, report, migration.`,
    `**Naye tables** ke liye [[ALTER DEFAULT PRIVILEGES]].`],
  code:{demo:false, src:`CREATE TABLE salaries (naam TEXT, amount INT);
CREATE ROLE reader;
CREATE ROLE app_user LOGIN PASSWORD 'badlo-isko';

GRANT USAGE ON SCHEMA public TO reader;
GRANT SELECT ON salaries TO reader;
GRANT reader TO app_user;

SET ROLE reader;
SELECT * FROM salaries;                 -- chalta hai
-- DELETE FROM salaries;                -- error: permission denied
RESET ROLE;

REVOKE SELECT ON salaries FROM reader;`, note:`Asli password SQL file me commit mat karo.`},
  mistakes:[
    `App ko [[postgres]] superuser se jodna.`,
    `Sabko [[GRANT ALL]].`],
  quiz:[
    {q:`Sirf padhne ka adhikar?`, a:`[[GRANT SELECT]].`},
    {q:`Superuser se app chalane ka khatra?`, a:`SQL injection ya bug se **poora database** ja sakta hai.`}],
  recap:`Roles, GRANT, REVOKE, kam se kam adhikar.`,
  can:[`Read-only user bana sakte ho.`, `Permission error samajh sakte ho.`]},

{ i:3, slug:'sql-backup-restore-import-export', icon:'history', title:'Backup, restore aur CSV import/export',
  hook:`Phone kho jaaye aur photo ka backup na ho to afsos hi bachta hai. Database ka backup bhi pehle se.`,
  points:[
    `**[[pg_dump]]** ek database ka backup.`,
    `**Custom format** [[-Fc]] aur [[pg_restore]].`,
    `**Plain SQL** dump [[psql]] se chalta hai.`,
    `**[[\\\\copy]]** client se CSV; [[COPY]] server par.`,
    `**Restore karke jaancho**; bina jaanche backup bharosa nahi.`,
    `**Backup alag jagah** rakho.`,
    `**Automatic** banao (cron, managed service).`,
    `**Point-in-time recovery** WAL se (advanced).`],
  code:{demo:false, src:`# backup
pg_dump -Fc school > school.dump

# naye database me wapas
createdb school_test
pg_restore -d school_test school.dump

# CSV (psql ke andar)
\\copy students TO 'students.csv' WITH (FORMAT csv, HEADER)
\\copy students(naam, umar, shehar) FROM 'naye.csv' WITH (FORMAT csv, HEADER)`, note:`Backup file me asli users ka data hota hai; use bhi surakshit rakho.`},
  mistakes:[
    `Restore kabhi test na karna.`,
    `Backup usi server ki disk par rakhna.`],
  quiz:[
    {q:`[[-Fc]] dump kis se restore?`, a:`[[pg_restore]].`},
    {q:`[[COPY]] aur [[\\\\copy]]?`, a:`Pehla **server** ki file, doosra **tumhare computer** ki.`}],
  recap:`pg_dump, pg_restore, \\\\copy, restore test.`,
  can:[`Backup le kar wapas la sakte ho.`, `CSV data andar-bahar kar sakte ho.`]},

{ i:4, slug:'sql-mvcc-vacuum-bloat', icon:'layers', title:'MVCC, VACUUM aur bloat — Postgres andar se',
  hook:`Register me purani entry mitate nahi, kaat kar nayi likhte ho. Kabhi to kaate hue panne saaf karne padte hain.`,
  points:[
    `**MVCC:** padhne wale aur likhne wale aam taur par ek doosre ko nahi rokte.`,
    `**UPDATE** row ka naya version banata hai.`,
    `**Purane version** dead tuples.`,
    `**VACUUM** jagah dobara use layak banata hai.`,
    `**Autovacuum** apne aap chalta hai; band mat karo.`,
    `**Lambi khuli transaction** safai rokti hai.`,
    `**Bloat:** table/index zaroorat se bade.`,
    `**[[ANALYZE]]** planner ke aankde taaza karta hai.`],
  code:{demo:false, src:`CREATE TABLE counter (id INT PRIMARY KEY, n INT);
INSERT INTO counter VALUES (1, 0);

SELECT ctid, xmin, n FROM counter;
UPDATE counter SET n = n + 1 WHERE id = 1;
SELECT ctid, xmin, n FROM counter;   -- ctid/xmin badal gaye: naya version

VACUUM (ANALYZE) counter;

SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables WHERE relname = 'counter';`, note:`[[ctid]] row ki physical jagah hai; isse app me kabhi mat tikao.`},
  mistakes:[
    `Autovacuum band kar dena.`,
    `[[VACUUM FULL]] production me bina soche; wo table lock karta hai.`],
  quiz:[
    {q:`UPDATE purani row ko turant mitata hai?`, a:`**Nahi**, naya version banata hai.`},
    {q:`Safai kaun rokta hai?`, a:`**Lambi khuli transaction**.`}],
  recap:`Versions, dead tuples, autovacuum.`,
  can:[`Bloat ka matlab samjha sakte ho.`, `Dead tuples dekh sakte ho.`]},

{ i:5, slug:'sql-interview-query-patterns', icon:'help', title:'Interview: aam query patterns — nth highest, duplicates, running total',
  hook:`Chess me kuch chaalein baar-baar aati hain; SQL interview me bhi.`,
  points:[
    `**Doosri sabse badi salary:** [[DENSE_RANK]].`,
    `**Duplicate:** [[GROUP BY ... HAVING COUNT(*) > 1]].`,
    `**Har group ka top:** [[ROW_NUMBER]] + [[PARTITION BY]].`,
    `**Running total:** [[SUM() OVER (ORDER BY ...)]].`,
    `**Jinka koi order nahi:** [[NOT EXISTS]].`,
    `**Ties** ka kya karna hai, poochho.`,
    `**NULL** ka socho.`,
    `**Apna tareeka bolkar** samjhao.`],
  code:{demo:false, src:`CREATE TABLE emp (naam TEXT, dept TEXT, salary INT);
INSERT INTO emp VALUES ('A','IT',90),('B','IT',80),('C','HR',70),('D','IT',90),('E','HR',60);

-- doosri sabse badi salary
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM emp
) t WHERE r = 2;                              -- 80

-- duplicate salary
SELECT salary, COUNT(*) FROM emp GROUP BY salary HAVING COUNT(*) > 1;

-- har dept ka ek top
SELECT dept, naam, salary FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC, naam) AS rn FROM emp
) t WHERE rn = 1;

-- running total
SELECT naam, salary, SUM(salary) OVER (ORDER BY naam) AS chalta_jod FROM emp;`, note:`[[LIMIT 1 OFFSET 1]] ties me galat jawab de sakta hai.`},
  mistakes:[
    `Ties bhool jaana.`,
    `Window function ko seedha [[WHERE]] me likhna.`],
  quiz:[
    {q:`Do log top par hon to [[RANK]] aur [[DENSE_RANK]] agla kya?`, a:`[[RANK]] 3, [[DENSE_RANK]] 2.`},
    {q:`Duplicate dhoondhne ko?`, a:`[[GROUP BY]] + [[HAVING]].`}],
  recap:`Rank, group-having, partition, running sum.`,
  can:[`Aam interview queries likh sakte ho.`, `Ties ko sahi sambhal sakte ho.`]},
];
