// Stage 6.3 · Chapter c6-3-1 Capstone Projects · topics 0-4
const NOTE = 'Next.js, Prisma, Auth.js, Stripe, Resend, Recharts/Tremor maine NAHI chalaye (asli accounts/keys/network nahi). Unki jagah asli chhote tests: Python se Stripe-STYLE webhook signature (scheme meri yaad se, Stripe docs se milao: verify karo), Postgres 16 (idempotency, audit trigger, hash chain), Flask+PyJWT RBAC, secrets-token reset flow, email MIME. Versions npm registry se aaj padhe. Ye "capstone ka blueprint" hai: poora SaaS maine banakar deploy nahi kiya. Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'Capstone 1: SaaS Dashboard — Next.js 14 + Prisma + PostgreSQL + Auth.js + Stripe + Resend',
  hook:`Capstone 1 ek SaaS dashboard hai: login, payment, email, admin/user views. **Maine ye poora project nahi banaya;** neeche ke pages me iske hisse asli chhote tests se dikhaye (webhook signature, audit log, RBAC, reset token). Ek asli khoj: **npm registry se aaj padhe versions: next latest 16.4.6 (syllabus "14" likhta, next@14 ka latest 14.2.35), prisma latest tag 8.0.0-rc.36 (rc), next-auth 4.24.15, @auth/core 0.41.3, resend 6.40.0, stripe 23.2.0, recharts 3.11.1, @tremor/react 3.18.7.** Syllabus ka "Next.js 14" purana ho sakta hai: verify karo kaunsa version lena hai.`,
  points:[
    `**Analogy:** capstone = apni dukaan ka poora model: counter (UI), tijori (DB), hisaab (payment), chitthi (email), chowkidar (auth).`,
    `**Stack (syllabus):** Next.js 14, Prisma, PostgreSQL, Auth.js, Stripe, Resend.`,
    `**Versions (npm registry, aaj padhe, asli):** next latest 16.4.6, next@14 ka latest 14.2.35, prisma latest 8.0.0-rc.36, next-auth 4.24.15, @auth/core 0.41.3, resend 6.40.0, stripe 23.2.0.`,
    `**Seekh:** "latest" tag me prisma ka rc (release candidate) dikha; syllabus ke "14" aur aaj ke latest me bada fark. **Kaunsa version chunein, docs se verify karo; maine in libraries ko chalaya nahi.**`,
    `**Maine kya chalaya (chhote asli tests):** Postgres par idempotency aur audit log, Flask+JWT par RBAC, secure reset token, Stripe-style signature, email MIME (agle pages).`,
    `**Maine kya nahi chalaya:** Next.js app, Prisma, Auth.js, asli Stripe/Resend, Recharts/Tremor, deploy.`,
    `**Scope (meri rai):** pehle ek chhota MVP: login, ek paid plan, ek dashboard; baaki baad me.`,
    `**Folder/layer sochna:** UI, API routes, DB layer, jobs/webhooks, tests (meri rai).`,
    `**Secrets:** API keys .env me, git me kabhi nahi (Stripe/Resend keys). Mere test me maine nakli keys use kiye.`,
    `**Test mode:** Stripe ka test mode (asli paisa nahi) use karna; **Stripe ke test-mode ki sharten verify karo, maine nahi chalaya.**`,
    `**Nahi chalaya:** poora stack, deploy, load. **Verify karo.**`,
    `**Galtiyan:** (1) **Syllabus ke purane version par andha bharosa.** (2) **Secrets git me.** (3) **Ek saath sab features.** (4) **Tests bina.** (5) **Mere chhote tests ko poore SaaS ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Versions read from the npm registry today (npm view <pkg> version), real:
# next 16.4.6 (next@14 -> 14.2.35) | prisma 8.0.0-rc.36 (rc!) | next-auth 4.24.15 | @auth/core 0.41.3
# resend 6.40.0 | stripe 23.2.0 | recharts 3.11.1 | @tremor/react 3.18.7
# The syllabus says Next.js 14: verify karo which version you really want.
# NOT run here: Next.js app, Prisma, Auth.js, real Stripe/Resend, deploy`, note:NOTE},
  mistakes:[
    `**Syllabus ke purane version par andha bharosa.** Aaj ka version registry/docs se dekho.`,
    `**Secrets (API keys) git me.** .env aur .gitignore.`],
  quiz:[
    {q:`Next.js ka latest aur syllabus ka version (npm, aaj)?`, a:`**Latest 16.4.6; syllabus 14 (14.2.35 latest of 14).**`},
    {q:`Is page par maine kya nahi chalaya?`, a:`**Poora Next.js/Prisma/Auth.js/Stripe/Resend stack aur deploy.**`}],
  recap:`Dukaan analogy, stack, versions, seekh, maine kya chalaya, nahi chalaya, scope, layers, secrets, test mode, nahi chalaya, galtiyan.`,
  can:[`Capstone 1 ka scope aur stack samjha sakte ho.`, `Version ko registry se jaanch sakte ho.`]},

{ i:1, icon:'package', title:'Feature: Stripe checkout — products, checkout session, webhook handler, subscription status',
  hook:`Payment ka sabse zaroori hissa webhook handler hai. **Maine asli Stripe nahi chalaya;** Python me Stripe-STYLE signature scheme banaya (signed payload = timestamp + "." + body, HMAC-SHA256; scheme meri yaad se, Stripe docs se milao: verify karo). Asli tests: **valid ok; body badla to bad-signature; 10 minute purana timestamp stale; galat secret bad-signature. Ek event 3 baar aaya to Postgres unique id se applied, duplicate-skipped, duplicate-skipped. Out-of-order (late event) par last-write-wins ne galat status "active" chhoda.**`,
  points:[
    `**Analogy:** courier ki delivery receipt: sahi mohar ho, purani na ho, ek baar hi gine.`,
    `**Flow (aam):** products -> checkout session -> user payment -> Stripe webhook -> subscription status update. **Maine Stripe ka koi step nahi chalaya.**`,
    `**Signature check (asli, Stripe-style):** header "t=<time>,v1=<hex>"; HMAC-SHA256(secret, t.body); hmac.compare_digest. **Stripe ka asli format docs se verify karo.**`,
    `**Test 1:** valid signature -> ok.`,
    `**Test 2:** body me "paid" ko "failed" kiya, signature purana -> bad-signature (tampering pakda).`,
    `**Test 3 (replay):** 10 minute purana timestamp, 5 minute tolerance -> stale. Tolerance ki value mera chunav (300 s).`,
    `**Test 4:** galat secret -> bad-signature.`,
    `**Idempotency (Postgres, asli):** events table me id primary key; "insert ... on conflict do nothing returning id". Ek event 3 baar: **applied, duplicate-skipped, duplicate-skipped.**`,
    `**Out-of-order (asli, meri galti ka namuna):** canceled (evt_b) pehle aaya, phir purana active (evt_a) baad me, naive last-write-wins ne status "active" chhoda. **Event ka samay/sequence store karna padega.**`,
    `**Subscription status:** webhook se hi sach maano, sirf redirect page se nahi (meri rai).`,
    `**Raw body:** signature raw bytes par; JSON parse karke dobara banane se badal sakta (theory, verify karo).`,
    `**Nahi chalaya:** asli Stripe, test-mode, Checkout session, Stripe CLI. **Verify karo.**`
  ],
  code:{demo:false, src:`# Real Python + Postgres 16 (Stripe-STYLE scheme from memory, not the Stripe library)
def sign(body, t): return f"t={t},v1=" + hmac.new(SECRET, f"{t}.{body}".encode(), hashlib.sha256).hexdigest()
# valid: ok | tampered body: bad-signature | 10 min old (tolerance 300 s): stale | wrong secret: bad-signature
# insert into events(id) values(%s) on conflict do nothing returning id   -- delivered 3 times:
#   ['applied', 'duplicate-skipped', 'duplicate-skipped']
# naive out-of-order: canceled(evt_b) then older active(evt_a) delivered late -> status 'active' (wrong)`, note:NOTE},
  mistakes:[
    `**Signature check na karna.** Koi bhi POST karke "paid" bana sakta.`,
    `**Duplicate event ko do baar apply karna.** Event id par unique key.`],
  quiz:[
    {q:`Ek event 3 baar aaye to (mere test)?`, a:`**Pehli baar applied, baaki duplicate-skipped (unique event id).**`},
    {q:`Out-of-order ka masla?`, a:`**Naive last-write-wins se purana event naye ko ulta kar deta; sequence/time store karo.**`}],
  recap:`Receipt analogy, flow, signature, 4 tests, idempotency, out-of-order, subscription status, raw body, nahi chalaya.`,
  can:[`Webhook signature aur idempotency samjha sakte ho.`, `Out-of-order events ka khatra bata sakte ho.`]},

{ i:2, icon:'mail', title:'Feature: Email system — welcome email, password reset, subscription notifications with Resend',
  hook:`Email system ka sabse nazuk hissa password reset hai. **Resend maine nahi chalaya, koi email bheji nahi.** Asli chhote tests (Python): **secrets.token_urlsafe(32) ka token 43 characters; DB me sirf SHA-256 hash (64 hex); pehli baar ok, doosri baar "already used", bogus "invalid", 16 minute baad (15 minute ki umr) "expired".** Aur email ka MIME dhaancha bana: multipart/alternative me text/plain aur text/html.`,
  points:[
    `**Analogy:** ghar ki chaabi ka duplicate: ek baar chale, kuch der me khatam, aur original DB me nahi rakhte (sirf uska nishaan).`,
    `**Reset token (asli):** secrets.token_urlsafe(32) -> 43 characters. Randomness secure source se.`,
    `**Hash store (asli):** DB me SHA-256 hash (64 hex chars), raw token nahi; DB leak ho to token se reset nahi.`,
    `**Single use (asli):** pehli baar redeem ok; doosri baar "already used".`,
    `**Expiry (asli):** 15 minute ki umr; 16 minute (960 s) baad "expired". 15 min meri maani hui seema, koi pakka standard nahi.`,
    `**Invalid:** bina bana token "invalid" (koi jaankari leak nahi).`,
    `**Email ka dhaancha (asli):** EmailMessage me text + html alternative: parts multipart/alternative, text/plain, text/html. **Bheji nahi gayi.**`,
    `**Welcome/subscription emails:** event ke baad queue se (Unit 5 ka Message Queues chapter); sync me nahi (meri rai).`,
    `**Resend:** API key .env me; **Resend ke domain-verification, limits maine nahi chalaye, docs dekho.**`,
    `**Email enumeration se bachao:** "agar email hai to link bheja" jaisa same message (meri rai, verify karo).`,
    `**Nahi chalaya:** asli email delivery, spam score, bounce handling, Resend. **Verify karo.**`,
    `**Galtiyan:** (1) **Raw token DB me.** (2) **Token ki umr nahi.** (3) **Ek token baar-baar chale.** (4) **Email sync me, request atka kar.** (5) **Mere 15 min ko standard maan lena.**`
  ],
  code:{demo:false, src:`# Real Python (secrets/hashlib/email); no email was sent, Resend not used
raw = secrets.token_urlsafe(32)                       # 43 chars
store[hashlib.sha256(raw.encode()).hexdigest()] = dict(uid=1, exp=time.time()+900, used=False)  # 64 hex in DB
# redeem(raw) -> 'ok' ; again -> 'already used' ; bogus -> 'invalid' ; 16 min later -> 'expired'
m = EmailMessage(); m.set_content("Link: https://example.com/reset?token=..."); m.add_alternative("<p>...</p>", subtype="html")
# parts: multipart/alternative, text/plain, text/html`, note:NOTE},
  mistakes:[
    `**Raw reset token DB me.** Sirf hash.`,
    `**Token ki umr ya single-use nahi.** Purana link khatarnak.`],
  quiz:[
    {q:`DB me kya store?`, a:`**Token ka SHA-256 hash (64 hex), raw token nahi.**`},
    {q:`Doosri baar same token?`, a:`**"already used" (mere test me).**`}],
  recap:`Chaabi analogy, token, hash, single use, expiry, invalid, MIME, welcome/subscription, Resend, enumeration, nahi chalaya, galtiyan.`,
  can:[`Surakshit reset-token flow likh sakte ho.`, `Email ka MIME dhaancha samjha sakte ho.`]},

{ i:3, icon:'users', title:'Feature: Role-based dashboard — admin and user views, data visualization (Recharts/Tremor)',
  hook:`Role-based access ka asli test Flask + PyJWT par (Recharts/Tremor nahi chalaye): **token nahi: 401; user token admin route par: 403; admin: 200; expired token: 401; tampered token: 401; alg=none token: 401. Aur object-level galti (IDOR): asha ne bob ka item padha: checked route 403, par meri "buggy" route (owner check nahi) 200 (data leak).** Library ne mere 10-byte dev secret par InsecureKeyLengthWarning bhi diya.`,
  points:[
    `**Analogy:** daftar ke gate: ID card dikhao (login), phir dekho tum kaun se floor ke ho (role), aur apni hi almari kholo (object-level).`,
    `**Roles:** admin aur user alag views; **dono jagah server par check, sirf UI chhupana kaafi nahi.**`,
    `**Test 1-3 (asli):** bina token 401; user token ke saath admin route 403; admin token 200.`,
    `**Test 4-5 (asli):** expired token 401; token ka antim kuch akshar badla (tampered) 401.`,
    `**Test 6 (asli):** alg=none token (bina signature) 401 (PyJWT ne algorithms=['HS256'] par roka).`,
    `**IDOR (asli, meri banai galti):** /items-buggy/2 me ownership check nahi: asha ne bob ka item pa liya (200). Checked route (/items/2) 403.`,
    `**Seekh:** role check kaafi nahi; har object par "ye tumhara hai?" check.`,
    `**Warning (asli):** PyJWT ne 10-byte secret par InsecureKeyLengthWarning diya; secret >= 32 bytes rakho.`,
    `**Data visualization:** Recharts/Tremor ka maine koi chart nahi banaya; sirf versions padhe (recharts 3.11.1, @tremor/react 3.18.7).`,
    `**Admin stats:** server par aggregate query, chart me sirf summary (meri rai).`,
    `**Nahi chalaya:** Next.js middleware, Auth.js roles, charts. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf UI se role chhupana.** (2) **Object-level check na karna (IDOR).** (3) **Kamzor secret.** (4) **alg ko na bandhna.** (5) **Mere Flask tests ko Next.js/Auth.js ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real Flask test client + PyJWT (not Next.js/Auth.js)
# no token: 401 | user token on /admin/stats: 403 | admin: 200 | expired: 401 | tampered: 401 | alg=none: 401
# asha reads bob's item: checked route /items/2 -> 403 ; buggy route (no owner check) -> 200   # IDOR
jwt.decode(token, KEY, algorithms=["HS256"])          # always pin the algorithm
if item["owner"] != g.u["sub"] and g.u["role"] != "admin": return jsonify(error="forbidden"), 403
# PyJWT warned: HMAC key 10 bytes < 32 recommended`, note:NOTE},
  mistakes:[
    `**Sirf UI chhupana, server par check nahi.** Koi bhi API seedhi bula sakta.`,
    `**Object-level check bhoolna (IDOR).** Mere buggy route me bob ka data leak.`],
  quiz:[
    {q:`IDOR ka mera test?`, a:`**Buggy route par asha ne bob ka item padha (200); checked route par 403.**`},
    {q:`alg=none token?`, a:`**401: algorithm bandhne se roka gaya.**`}],
  recap:`Gate analogy, roles, test 1-3, test 4-5, alg none, IDOR, seekh, warning, visualization, admin stats, nahi chalaya, galtiyan.`,
  can:[`Role aur object-level access ko test kar sakte ho.`, `JWT ki aam galtiyan bata sakte ho.`]},

{ i:4, icon:'history', title:'Feature: Audit log — record who did what and when — append-only log table',
  hook:`Audit log: kisne, kya, kab kiya, jo badla na jaa sake. Asli Postgres 16 test: **trigger se UPDATE aur DELETE par "audit is append-only" error; par table-owner/superuser trigger disable karke row badal sakta tha: maine row 1 badli aur hash-chain check ne row 1 pakdi.** Yaani **trigger akela nahi rokta; hash chain se chhed-chhad ka pata chalta (rokta nahi).** Production-grade (WORM storage, alag permissions) maine nahi chalaya.`,
  points:[
    `**Analogy:** bahi-khata: pen se likho, pannon par number, mita nahi sakte; badla to dikh jaaye.`,
    `**Schema (asli):** audit(id, at, actor, action, detail, prev_hash, hash).`,
    `**Append-only trigger (asli):** BEFORE UPDATE OR DELETE trigger error: "audit is append-only". Mere UPDATE aur DELETE dono bandh.`,
    `**Bypass (asli):** superuser ne trigger disable kiya, row 1 badli, trigger wapas enable. Trigger bina permissions ke kaafi nahi.`,
    `**Hash chain (asli):** har row hash = SHA-256(pichhla hash + actor + action). Row 1 badli to chain check ne [1] flag kiya.`,
    `**Seekh:** hash chain rokta nahi, sirf pata deta; isliye audit-user ko sirf INSERT ki permission do (meri rai) aur chain ka check kabhi-kabhi chalao.`,
    `**Kya log karein:** login, role badlav, delete jaisi sanvedansheel kriyayein; password ya secrets kabhi nahi.`,
    `**Samay:** at timestamptz default now(); server ka samay (meri rai).`,
    `**Last row ki hash alag rakho (theory):** sabse nayi row ka hash bahar surakshit rakhne se purani poori chain ka badlav pakda jaaye; maine ye nahi chalaya.`,
    `**Ginti/size:** log badhta jaata; partitioning/archival, maine nahi chalaya.`,
    `**Nahi chalaya:** WORM storage, row-level permissions, bade volume par. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf trigger par bharosa.** (2) **Audit table par UPDATE ki permission.** (3) **Secrets log karna.** (4) **Chain check kabhi na chalana.** (5) **Mere chhote test ko production audit ka standard maan lena.**`
  ],
  code:{demo:false, src:`-- Real Postgres 16 (my small test)
create function no_mut() returns trigger as $$ begin raise exception 'audit is append-only'; end $$ language plpgsql;
create trigger a_upd before update or delete on audit for each row execute function no_mut();
-- update/delete -> ERROR: audit is append-only
-- table owner: alter table audit disable trigger a_upd; update ...; (trigger bypassed)
-- hash = sha256(prev_hash + actor + action); chain check after the edit flags row 1
-- Production controls (WORM storage, insert-only role): NOT tested`, note:NOTE},
  mistakes:[
    `**Sirf trigger par bharosa.** Owner use bypass kar sakta (mera test).`,
    `**Audit table par UPDATE permission.** Sirf INSERT.`],
  quiz:[
    {q:`Hash chain kya karta?`, a:`**Chhed-chhad ka pata deta (mere test me row 1 flag hui), rokta nahi.**`},
    {q:`Trigger ki seema?`, a:`**Table owner trigger disable karke badal sakta tha.**`}],
  recap:`Bahi-khata analogy, schema, trigger, bypass, hash chain, seekh, kya log karein, samay, last hash, size, nahi chalaya, galtiyan.`,
  can:[`Append-only audit log bana sakte ho.`, `Trigger aur hash chain ki seema bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
