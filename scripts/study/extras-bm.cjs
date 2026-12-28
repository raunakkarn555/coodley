// Extra depth for Stage 3.1 · PostgreSQL Deep Dive · 14 topics
module.exports = {
'postgresql-specific-types-uuid-array-jsonb-enum-range-tsvector': {
  deep:[
    ['Half-open range', `Range me [) rakho: pehla din shaamil, aakhri nahi. Asli me '2026-10-05' ka [2026-10-01,2026-10-05) me hona false aaya, isliye agli booking bina overlap judti.`],
    ['json vs jsonb', `jsonb duplicate key me aakhri value rakhta aur key ka order badal deta (asli me {"a": 2, "b": 3}); json waise ka waisa. Chhote data me jsonb 28 byte, json 11 byte aaya.`]],
  compare:{title:'Kaun sa type', head:['Zarurat','Type'], rows:[
    ['Bahar dikhne wala unique id','uuid'],
    ['Chhoti fixed list','array'],
    ['Fixed vikalp, kam badalte','enum'],
    ['Shuruaat-ant ka hissa, overlap','range'],
    ['Lacheela data, filter + index','jsonb']]},
  before:[['sql-data-types-integer-numeric-text-timestamptz-uuid-jsonb','Buniyadi types.']],
  after:[['jsonb-operations-arrow-contains-path-build-object-agg','JSONB ke operators.']] },
'jsonb-operations-arrow-contains-path-build-object-agg': {
  deep:[
    ['GIN vs expression index', `300k documents: data @> '{"uid":42}' bina index ~38.8 ms, GIN ke baad ~2.3 ms. data->>'uid' = '42' par GIN kaam nahi karta (Seq Scan); uske liye expression index ~0.7 ms.`],
    ['Missing vs JSON null', `Key hai hi nahi to SQL NULL; key hai par null to jsonb null. data ? 'meta' se pata chalta.`]],
  compare:{title:'Operators', head:['Operator','Kya'], rows:[
    ['->','jsonb me key/index'],
    ['->>','text me key'],
    ['#> / #>>','path se (jsonb / text)'],
    ['@>','contains (GIN se tez)'],
    ['?','key hai ya nahi']]},
  before:[['postgresql-specific-types-uuid-array-jsonb-enum-range-tsvector','jsonb ka type.']],
  after:[['full-text-search-tsvector-tsquery-to-tsvector-gin-index','Text me search.']] },
'full-text-search-tsvector-tsquery-to-tsvector-gin-index': {
  deep:[
    ['Generated tsvector + GIN', `Stored generated column har insert par khud bharta; us par GIN. 200k rows: ~22 ms se ~0.5 ms, index 26 MB. coalesce se NULL se bachao.`],
    ['Hinglish ki seema', `english config Hindi shabd ko token banati par stemming nahi karti (asli me 'सीखना':1). Bahu-bhasha ke liye simple config + trigram ya alag search engine.`]],
  compare:{title:'Search ke tareeke', head:['Tareeka','Kab'], rows:[
    ['ILIKE %x%','Chhota table, bas kaam chalau (200k rows ~80 ms)'],
    ['tsvector + GIN','Shabd/stem search, ranking'],
    ['pg_trgm + GIN','Beech ka tukda, typo (limit 0.3, kam)'],
    ['Alag engine','Bahut bada, bahu-bhasha, faceting']]},
  before:[['jsonb-operations-arrow-contains-path-build-object-agg','JSONB.']],
  after:[['indexes-btree-gin-gist-hash-brin','Ab saare index types.']] },
'indexes-btree-gin-gist-hash-brin': {
  deep:[
    ['Index ki keemat', `5 index se 5 lakh rows ka insert ~9.07 sec, bina index ~1.95 sec. Index 134 MB, table 60 MB. Sirf zaroori index, bina use wale hatao.`],
    ['LIKE prefix aur lower()', `C.UTF-8 database me plain B-tree LIKE 'u4242%' par kaam nahi aaya; text_pattern_ops chahiye. lower(email) ke liye expression index.`]],
  compare:{title:'Index types', head:['Type','Kaam','Dhyan'], rows:[
    ['B-tree','=, range, order, prefix','Default'],
    ['GIN','jsonb, array, tsvector','Write bhaari'],
    ['GiST','range, geo, overlap','btree_gist se = ke saath'],
    ['Hash','Sirf =','Aaj kam fayda'],
    ['BRIN','Kram me bhara bada data','24 kB vs 21 MB, lossy']]},
  before:[['full-text-search-tsvector-tsquery-to-tsvector-gin-index','GIN ka ek kaam.'],['inner-join-rows-matching-in-both-tables','FK par index.']],
  after:[['composite-partial-covering-indexes-include','Kai column ke samajhdaar index.']] },
'composite-partial-covering-indexes-include': {
  deep:[
    ['Order ka niyam', `(city, status) index par city akela aur city+status chalte; status akela Seq Scan. Barabari wale column pehle, range baad me.`],
    ['Partial index', `1% failed rows par partial index 240 kB, poora index 30 MB. Query me wahi WHERE chahiye. Unique-partial bhi banta.`]],
  compare:{title:'Teen roop', head:['Roop','Fayda'], rows:[
    ['Composite','Kai column ki shart ek index se'],
    ['Partial','Sirf kuch rows, bahut chhota'],
    ['Covering (INCLUDE)','Index Only Scan, table nahi chhoota']]},
  before:[['indexes-btree-gin-gist-hash-brin','Index types.']],
  after:[['explain-analyze-read-query-plans-seq-index-bitmap-scan','Plan padhna.']] },
'explain-analyze-read-query-plans-seq-index-bitmap-scan': {
  deep:[
    ['Estimate vs actual', `Stale stats par andaza rows=1, actual 100000. ANALYZE ke baad theek. Bada farak dikhe to stats dekho.`],
    ['DML par rollback', `EXPLAIN ANALYZE query sach me chalata. begin; explain analyze update ...; rollback; (asli me 9 rows badli, rollback ke baad 0).`]],
  compare:{title:'Scan types', head:['Scan','Kab'], rows:[
    ['Seq Scan','Chhoti table ya bada hissa chahiye'],
    ['Index Scan','Kam rows, ek ek row heap se'],
    ['Index Only Scan','Sab kuch index me (VACUUM ke baad)'],
    ['Bitmap Scan','Beech ki matra, ya kai index jodna']]},
  before:[['composite-partial-covering-indexes-include','Index ke roop.']],
  after:[['transactions-begin-commit-rollback-savepoint-isolation-levels','Ab transactions.']] },
'transactions-begin-commit-rollback-savepoint-isolation-levels': {
  deep:[
    ['Write skew', `Do doctors ek saath apna naam hatate: REPEATABLE READ me on-call 0 ho gaya; SERIALIZABLE me ek ko error aaya, 1 bacha. Retry zaroori.`],
    ['Atomic update', `set bal = bal - x likho, app me padh ke ghataana nahi. READ COMMITTED me do updates 1000-50-100 = 850 sahi jude.`]],
  compare:{title:'Isolation levels', head:['Level','Asli me dikha'], rows:[
    ['READ COMMITTED (default)','A ne 1000 phir 900 dekha'],
    ['REPEATABLE READ','1000, 1000; conflict par serialization error'],
    ['SERIALIZABLE','Write skew bhi roka, retry']]},
  before:[['explain-analyze-read-query-plans-seq-index-bitmap-scan','Plan.'],['idempotency-keys-duplicate-payment-protection','Retry ke saath idempotency.']],
  after:[['locking-row-table-advisory-deadlocks-for-update-skip-locked','Taale aur deadlock.']] },
'locking-row-table-advisory-deadlocks-for-update-skip-locked': {
  deep:[
    ['SKIP LOCKED queue', `Teen workers ko 2,3 / 4,5 / 6 alag jobs mili, koi intezaar nahi. Transaction me claim, kaam, state done, commit; worker mara to job wapas free.`],
    ['ALTER ka jaal', `Lambi transaction ke peeche ALTER intezaar me, aur uske baad ki SELECT bhi atak gayi (lock timeout). Migration me lock_timeout + retry.`]],
  compare:{title:'Intezaar na karne ke tareeke', head:['Tareeka','Natija'], rows:[
    ['for update nowait','Turant error'],
    ['lock_timeout','Itni der baad error'],
    ['skip locked','Locked row chhod ke aage'],
    ['pg_try_advisory_lock','Turant true/false']]},
  before:[['transactions-begin-commit-rollback-savepoint-isolation-levels','Transactions.'],['background-jobs-bullmq','Redis wali queue.']],
  after:[['constraints-and-triggers-check-exclude-plpgsql-trigger-functions','Niyam aur triggers.']] },
'constraints-and-triggers-check-exclude-plpgsql-trigger-functions': {
  deep:[
    ['EXCLUDE', `UNIQUE barabar roke, EXCLUDE overlap bhi. Room 1 ka 10:30-11:30 booking error (23P01), 11:00-12:00 chal gayi.`],
    ['Trigger ki keemat', `1 lakh rows ka bulk update 4 triggers ke saath ~1.49 s, trigger band ~0.51 s (ek run). CHECK > generated column > app > trigger.`]],
  compare:{title:'Kaun sa tareeka', head:['Zarurat','Tareeka'], rows:[
    ['Ek row ki shart','CHECK / DOMAIN'],
    ['Overlap roknaa','EXCLUDE'],
    ['Apni row se bana column','Generated column'],
    ['updated_at / audit','Trigger']]},
  before:[['constraints-not-null-unique-check-default-primary-foreign-key','Pehle wale constraints.']],
  after:[['schema-design-normalization-1nf-2nf-3nf-when-to-denormalize','Schema ka design.']] },
'schema-design-normalization-1nf-2nf-3nf-when-to-denormalize': {
  deep:[
    ['Anomaly asli me', `Asha ke 3 orders me sheher copy: ek badla to Mumbai 1, Pune 2. Customers table me ek baar rakho.`],
    ['Materialized view', `Naya order daalne par view purana (3994), refresh ke baad 4094. Unique index ke saath refresh concurrently.`]],
  compare:{title:'ON DELETE', head:['Niyam','Parent delete par'], rows:[
    ['RESTRICT (default)','Error, bachche rokte'],
    ['CASCADE','Bachche bhi hat gaye'],
    ['SET NULL','Bachche ka FK NULL']]},
  before:[['constraints-and-triggers-check-exclude-plpgsql-trigger-functions','Constraints.'],['relational-model-tables-rows-columns-primary-foreign-keys','Primary/foreign key.']],
  after:[['connection-pooling-pgbouncer-pg-pool-prisma-connection-pool','Connections sambhalna.']] },
'connection-pooling-pgbouncer-pg-pool-prisma-connection-pool': {
  deep:[
    ['Connection ki keemat', `pgbench: persistent ~45,000 tps, har transaction par naya connection ~515 tps (~90 guna dheema). 110 clients seedha: 14 ko too many clients.`],
    ['Transaction mode ke jaal', `SET statement_timeout doosre clients ko leak hua (7s). Prepared statements bina max_prepared_statements error; 100 lagane par chale (PgBouncer 1.22).`]],
  compare:{title:'Pool modes', head:['Mode','Server connection kab tak'], rows:[
    ['session','Client ke connection tak'],
    ['transaction','Sirf transaction ke dauran (aam)'],
    ['statement','Har statement par']]},
  before:[['locking-row-table-advisory-deadlocks-for-update-skip-locked','Advisory lock aur transaction mode.'],['caching-with-redis','Cache se connection bojh kam.']],
  after:[['replication-logical-vs-physical-read-replicas-streaming','Padhne ka bojh baantna.']] },
'replication-logical-vs-physical-read-replicas-streaming': {
  deep:[
    ['Async lag', `20 lakh row ke bulk write me replica ~3.9 sec peeche. Turant ka padhna primary se. Replica backup nahi.`],
    ['Logical ke niyam', `Table par PK ya replica identity chahiye; DDL replicate nahi hota (subscriber worker "missing replicated column" par ruka); subscriber par likhna ho sakta.`]],
  compare:{title:'Physical vs logical', head:['','Physical','Logical'], rows:[
    ['Kya jaata','Poora cluster ka WAL','Chuni tables ke badlav'],
    ['Version','Same major','Alag major bhi'],
    ['Replica likh sakta','Nahi (read-only)','Haan'],
    ['Kab','HA, read replica','Upgrade, CDC, pipeline']]},
  before:[['connection-pooling-pgbouncer-pg-pool-prisma-connection-pool','Pooling.']],
  after:[['partitioning-range-list-hash-for-large-tables','Bade table ko baantna.']] },
'partitioning-range-list-hash-for-large-tables': {
  deep:[
    ['Retention', `1.34 million rows ka DELETE ~1.0 s; detach ~1.2 ms aur drop ~14 ms. Peshgi naye partition banao.`],
    ['Pruning ke jaal', `Filter partition key par seedhe likho. level = 'error' ya date_trunc('day', ts) par sab partitions padhe gaye.`]],
  compare:{title:'Partition type', head:['Type','Kab'], rows:[
    ['Range','Time-series, logs'],
    ['List','Region, tenant'],
    ['Hash','Barabar baantna, natural key nahi']]},
  before:[['indexes-btree-gin-gist-hash-brin','Index aur BRIN.'],['replication-logical-vs-physical-read-replicas-streaming','Replication.']],
  after:[['pg-stat-statements-identify-slow-queries-in-production','Dheemi query dhoondhna.']] },
'pg-stat-statements-identify-slow-queries-in-production': {
  deep:[
    ['Kul time se sort', `3 bhaari calls (85.2 ms) 30 chhoti calls (2.1 ms) se upar. total_exec_time = calls x mean.`],
    ['Normalize', `30 alag email wali query ek hi $1 wali query me jud gayi (calls 30). Parameters stats me nahi dikhte.`]],
  compare:{title:'Dheemi query dhoondhne ke tareeke', head:['Tareeka','Kya deta'], rows:[
    ['pg_stat_statements','Jama aankde, normalized'],
    ['log_min_duration_statement','Ek-ek lambi call, asli parameter'],
    ['pg_stat_activity','Abhi chalti query'],
    ['EXPLAIN ANALYZE','Ek query ka plan']]},
  before:[['explain-analyze-read-query-plans-seq-index-bitmap-scan','EXPLAIN.'],['dashboards-with-grafana','Monitoring dashboards.']],
  after:[['prisma-schema-prisma-data-model-relations-1-to-1-1-to-many-many-to-many','Agla: ORMs.']] },
};
