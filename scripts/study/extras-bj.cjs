// Extra depth for Stage 3.1 · SQL Foundations · topics 0-7
module.exports = {
'relational-model-tables-rows-columns-primary-foreign-keys': {
  deep:[
    ['Natural vs surrogate key', `Email ya Aadhaar jaisi asli cheez **natural key**, bina matlab ka id **surrogate key**. Natural key badal sakti (email badla), isliye aam taur par **surrogate PK + email par UNIQUE**. Foreign key hamesha **PK ya UNIQUE** wali column ko point karti.`],
    ['Normalization ek line me', `Ek baat ek hi jagah: user ka sheher **har order me copy** nahi, **users table me ek baar**, orders me sirf user_id. Faida: ek jagah badlo, sab jagah sahi. Kabhi kabhi speed ke liye jaan-boojh kar copy (denormalize), par soch kar.`]],
  compare:{title:'Primary key vs Foreign key', head:['Cheez','Primary key','Foreign key'], rows:[
    ['Kaam','Apni table ki row ko pehchaanna','Doosri table ki row se jodna'],
    ['Duplicate / NULL','Na duplicate, na NULL','Duplicate chalta, NULL chal sakta'],
    ['Ek table me','Sirf ek (kai column mil kar ho sakti)','Kitni bhi']]},
  before:[['sql-injection-parameterized-queries','Pehle SQL ka safety wala hissa.'],['http-status-codes','API ke status ke saath database error ka rishta.']],
  after:[['sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb','Ab har column ka type.']] },
'sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb': {
  deep:[
    ['Paisa kabhi float me nahi', `Rupaye ke liye **numeric(12,2)** ya **paise ko integer (bigint)** me rakho. **float/real** me 0.1 + 0.2 jaisa gadbad aata. Asli me numeric exact aaya.`],
    ['timestamptz hi lo', `Samay ke liye **timestamptz** (UTC me store, dikhte waqt timezone). **timestamp (bina tz)** me "kaunsa timezone" ka pata nahi, bug ki jad. Asli me dono ka fark dekha.`]],
  compare:{title:'Type chunav', head:['Data','Achha type','Bachein'], rows:[
    ['Paisa','numeric ya bigint (paise)','float'],
    ['Samay','timestamptz','timestamp bina tz'],
    ['ID','bigint identity ya uuid','serial (purana) bina soche'],
    ['Lacheela data','jsonb','text me JSON']]},
  before:[['relational-model-tables-rows-columns-primary-foreign-keys','Table, row, key.']],
  after:[['ddl-create-alter-drop-truncate','Ab table banana aur badalna.']] },
'ddl-create-alter-drop-truncate': {
  deep:[
    ['DDL bhi transaction me', `PostgreSQL me **DDL transaction ke andar** chal sakta aur **rollback** bhi. Asli me begin; alter; rollback se badlav wapas. Migration pehle staging par.`],
    ['Bade table par ALTER', `Kuch ALTER table ko **lock** karte. **ADD COLUMN ... DEFAULT** naye PostgreSQL (11+) me tez, par lock ka behaviour version aur operation par nirbhar: production par pehle **verify karo.**`]],
  compare:{title:'DELETE vs TRUNCATE vs DROP', head:['Command','Kya hota','Wapas'], rows:[
    ['DELETE (WHERE ke saath)','Chuni rows hatati','Transaction me rollback ho sakta'],
    ['TRUNCATE','Saari rows turant, table bachti','PG me transaction me rollback ho sakta'],
    ['DROP TABLE','Table hi gayi','Rollback bhi transaction me, par backup rakho']]},
  before:[['sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb','Column ke type.']],
  after:[['constraints-not-null-unique-check-default-primary-foreign-key','Ab niyam (constraints).']] },
'constraints-not-null-unique-check-default-primary-foreign-key': {
  deep:[
    ['Database ka niyam sabse pakka', `App ki validation bypass ho sakti (doosra script, purana code). **Constraint har raste par** lagta. App me Zod, database me constraint: **dono.**`],
    ['Error code se pehchaano', `Duplicate par SQLSTATE **23505**, FK par **23503**, NOT NULL **23502**, CHECK **23514**. App me inhe pakad kar saaf message do (verify karo apne driver me).`]],
  compare:{title:'Constraint kya rokta', head:['Constraint','Rokta'], rows:[
    ['NOT NULL','Khaali value'],
    ['UNIQUE','Duplicate value'],
    ['CHECK','Galat range/shart (age > 0)'],
    ['FOREIGN KEY','Aisi id jo doosri table me nahi']]},
  before:[['ddl-create-alter-drop-truncate','Table banana.'],['input-validation-zod-joi-express-validator','App ki validation.']],
  after:[['dml-insert-update-delete-with-where','Ab data daalna aur badalna.']] },
'dml-insert-update-delete-with-where': {
  deep:[
    ['RETURNING se ek round-trip', `INSERT/UPDATE/DELETE ke saath [[returning]] se naya id turant. Alag SELECT nahi, race nahi.`],
    ['Transaction ki aadat', `Bade UPDATE/DELETE pehle begin; ginti dekho; sahi to commit. Asli me bina WHERE UPDATE ne 3 rows badli, rollback ne bachaya.`]],
  compare:{title:'Hard vs soft delete', head:['','Hard delete','Soft delete'], rows:[
    ['Row','Hamesha ke liye gayi','deleted_at set, row rehti'],
    ['Query me','Kuch nahi','Har jagah deleted_at is null'],
    ['Wapsi','Backup se','Aasan']]},
  before:[['constraints-not-null-unique-check-default-primary-foreign-key','Niyam.']],
  after:[['upsert-insert-on-conflict-do-update-merge','Hai to badlo nahi to banao.']] },
'upsert-insert-on-conflict-do-update-merge': {
  deep:[
    ['Idempotency ka dost', `Webhook ya job do baar aaye to **INSERT ... ON CONFLICT DO NOTHING** se dusri baar chup-chaap. Idempotent pattern ka database wala hissa.`],
    ['MERGE ki savdhani', `**MERGE PostgreSQL 15+.** Concurrency me ON CONFLICT ke jitna seedha bharose ka nahi maana jaata: **verify karo** apne use case me.`]],
  compare:{title:'ON CONFLICT vs MERGE', head:['','ON CONFLICT','MERGE'], rows:[
    ['Kahan','PostgreSQL','SQL standard (PG15+)'],
    ['Kaam','Ek unique key ka upsert','Kai case, bulk sync'],
    ['Zyadatar','Naya code','Jatil sync']]},
  before:[['dml-insert-update-delete-with-where','INSERT/UPDATE/DELETE.'],['idempotent-jobs-duplicate-handling','Duplicate se bachna.']],
  after:[['select-from-where-order-by-limit-offset-distinct','Ab data padhna.']] },
'select-from-where-order-by-limit-offset-distinct': {
  deep:[
    ['Offset ka dheemapan', `Bade table par OFFSET 400000 ~71.5 ms, keyset (id > aakhri id) ~0.456 ms (500k rows, ek local run, verify karo). Bade pages par keyset pagination.`],
    ['Order na do to order nahi', `ORDER BY ke bina rows ka koi tay order nahi. LIMIT ke saath hamesha ORDER BY, tie-breaker id ke saath.`]],
  compare:{title:'Pagination', head:['','OFFSET','Keyset'], rows:[
    ['Kaise','Pehle N rows chhodo','Aakhri id se aage'],
    ['Bade page par','Dheema','Tez'],
    ['Seedha page 50 par kudna','Ho jaata','Nahi']]},
  before:[['upsert-insert-on-conflict-do-update-merge','Data likhna.']],
  after:[['filtering-and-or-in-between-like-ilike-is-null','Shartein lagana.']] },
'filtering-and-or-in-between-like-ilike-is-null': {
  deep:[
    ['NULL teen-taraf ka logic', `NULL ke saath comparison **true/false nahi, unknown.** Isliye [[age <> 22]] me NULL wali row gayab, [[is distinct from]] me aati. Asli me 6 vs 7 rows.`],
    ['LIKH ka index', `[[ilike '%a%']] normal index nahi use karta; bade text search ke liye pg_trgm ya full-text (agle chapter), verify karo.`]],
  compare:{title:'Comparison', head:['Likha','NULL wali row'], rows:[
    ['age <> 22','Nahi aati'],
    ['age is distinct from 22','Aati'],
    ['age not in (subquery me NULL)','Koi row nahi']]},
  before:[['select-from-where-order-by-limit-offset-distinct','SELECT ka dhancha.']],
  after:[['aggregate-functions-count-sum-avg-min-max-string-agg-array-agg','Ab ginti aur jod.']] },
};
