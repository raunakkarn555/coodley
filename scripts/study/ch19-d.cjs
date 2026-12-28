// Stage 1.5 · Chapter c1-5-5 (Next.js — Production React) · topics 12-15
module.exports = [
{ i:12, slug:'nextjs-env-variables', icon:'lock', title:'Environment variables — .env.local, NEXT_PUBLIC_ prefix for client',
  hook:`Ghar ki **tijori ki chaabi** socho. Chaabi **tumhare paas** rehti hai, **mohalle ki notice board par nahi** lagti. Code me bhi **secrets** hote hain: database ka password, API key, Stripe ki secret key. Inhe **code me seedha likhna** = chaabi notice board par chipkana (GitHub par chala gaya to **sab ko dikhega**). Isliye secrets **alag file** me rakhte hain — **environment variables.** Aur Next.js ka ek khaas niyam hai: **kaun si chaabi browser tak ja sakti hai, kaun si nahi** — [[NEXT_PUBLIC_]] naam ka prefix yahi tay karta hai.`,
  points:[
    `**Kya hai:** [[KEY=value]] jaisi settings jo **code se bahar** rehti hain aur **jagah ke hisaab se badalti** hain (laptop par alag, production par alag). Code me [[process.env.DATABASE_URL]] se padhte hain. Fayda: (1) **secrets code me nahi**, (2) har jagah ki alag setting bina code badle.`,
    `**Files ka kram:** [[.env.local]] — **tumhari apni machine** ke secrets (**git me kabhi nahi**; [[.gitignore]] me by default). [[.env]] — sabke liye default (secret nahi). [[.env.development]] / [[.env.production]] — mode ke hisaab se. [[.env.test]] — tests. Priority: **[[.env.local]] sabse upar** (jo jeeta wo chala). **Production par** file nahi — hosting dashboard (Vercel/Netlify) me variables dalte hain.`,
    `**Server-only (default):** [[DATABASE_URL]], [[STRIPE_SECRET_KEY]] — **sirf server** par milte hain ([[process.env.X]]). Client Component me padhoge to **[[undefined]]** milega. **Ye suraksha hai** — secret browser ke bundle me jaata hi nahi.`,
    `**[[NEXT_PUBLIC_]] prefix:** jis naam ke aage [[NEXT_PUBLIC_]] ho (jaise [[NEXT_PUBLIC_SITE_URL]]) wo **browser ke bundle me daal diya jaata** hai — **sab dekh sakte hain** (View source/DevTools). Isliye **kabhi secret [[NEXT_PUBLIC_]] me nahi**. Kaam ki cheezein: site ka URL, **public** analytics id, Stripe ki **publishable** key (secret nahi).`,
    `**Build-time bake:** [[NEXT_PUBLIC_*]] ki value **build ke waqt code me chhaap di jaati** hai. Baad me production par env badla to **dobara build** chahiye. Server ke variables **run-time** par padhe jaate hain (dynamic route par), par static page me wo bhi **build par** fix ho sakte — dhyaan.`,
    `**Restart:** [[.env.local]] badalne par **dev server dobara chalao** (Ctrl+C, [[npm run dev]]). Aur **naam ke spelling** ([[NEXT_PUBLIC_]]) — ek akshar galat to [[undefined]].`,
    `**Validate karo:** galat/gayab variable se app **bahut der baad** tootta hai. **Shuru me hi jaancho:** ek chhoti file [[env.ts]] me Zod: [[z.object({ DATABASE_URL: z.string().url(), ... }).parse(process.env)]] — gayab ho to **turant** saaf error. (T3 ka [[@t3-oss/env-nextjs]] bhi — verify.)`,
    `**Secrets ke niyam:** (1) **git me kabhi nahi** (galti se chala gaya to **chaabi badal do** — history se hataane se kaafi nahi). (2) Ek [[.env.example]] commit karo (**naam, bina value**) taaki naye developer ko pata ho kya chahiye. (3) Alag jagah (dev/prod) **alag keys**. (4) Log me secret mat chhapo. (5) Client ko kuch bhi chahiye to **server (Route Handler/Action) se do**, key nahi.`,
    `**Server file me galti se client import:** [[import "server-only"]] us file ke upar — client se import hua to **build fail.** Isse [[DATABASE_URL]] wali file galti se browser tak nahi jaayegi.`,
    `**Mushkil:** [[process.env]] se **dynamic access** ([[process.env[name]]]) client side par kaam nahi karta ([[NEXT_PUBLIC_]] ko seedha naam se likhna padta, kyunki build par text-replace hota). Aur **Edge runtime** me bhi kuch variables ke niyam alag — verify.`
  ],
  code:{demo:false, src:`# .env.local   (git me NAHI — .gitignore me hai)
DATABASE_URL="postgresql://user:pass@localhost:5432/shop"   # server-only
STRIPE_SECRET_KEY="sk_test_xxx"                              # server-only
AUTH_SECRET="lambi-random-string"                            # server-only
NEXT_PUBLIC_SITE_URL="http://localhost:3000"                 # browser me bhi jaayega

# .env.example   (ISE commit karo — naam hai, value nahi)
# DATABASE_URL=
# STRIPE_SECRET_KEY=
# AUTH_SECRET=
# NEXT_PUBLIC_SITE_URL=

// env.ts — shuru me hi jaancho (Zod)
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().min(1),
  AUTH_SECRET: z.string().min(16),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});

export const env = schema.parse(process.env);   // gayab/galat ho to turant error

// lib/stripe.ts — sirf server par
import "server-only";                            // client se import hua to build fail
import { env } from "../env";
export const stripeKey = env.STRIPE_SECRET_KEY;

// Client Component me:
//   process.env.NEXT_PUBLIC_SITE_URL   -> milega
//   process.env.STRIPE_SECRET_KEY      -> undefined  (aur ye achha hai)`, note:`Secret server par hi rehta hai; sirf [[NEXT_PUBLIC_]] wala browser me jaata hai. [[.env.example]] commit hota hai (naam, bina value), [[.env.local]] nahi. Zod se shuru me hi gayab variable pakad lo.`},
  mistakes:[
    `**Secret ko [[NEXT_PUBLIC_]] ke saath rakhna** (jaise [[NEXT_PUBLIC_STRIPE_SECRET_KEY]]) — wo browser me chala jaata hai, sab dekh lete hain. **Secret hamesha bina prefix**, aur sirf server par; publishable/public cheezein hi [[NEXT_PUBLIC_]].`,
    `[[.env.local]] **git me commit** ho jaana, ya [[.env]] badal kar **dev server restart na karna** (puraani value). [[.gitignore]] jaanch lo, [[.env.example]] commit karo; galti se secret gaya to **turant chaabi badlo.**`],
  quiz:[
    {q:`[[.env.local]] aur [[NEXT_PUBLIC_]] prefix ka kya matlab?`, a:`**[[.env.local]]** = tumhari machine ke secrets, git me nahi, sabse upar priority. **[[NEXT_PUBLIC_]]** wale variables **browser bundle me** daale jaate (sab dekh sakte) — isliye secret kabhi nahi; baaki sirf server par.`},
    {q:`Production par env variables kahan rakhte hain aur [[.env.example]] kyun?`, a:`Hosting dashboard (Vercel/Netlify) me, file nahi. **[[.env.example]]** (naam, bina value) commit hota hai taaki naye developer ko pata ho kaun se variables chahiye; [[.env.local]] kabhi nahi.`}],
  recap:`Env variables = code se bahar ki settings/secrets. [[.env.local]] (git me nahi), [[.env.example]] (commit). Default server-only; [[NEXT_PUBLIC_]] browser me chala jaata (secret nahi). Build-time bake ([[NEXT_PUBLIC_]]), restart. Zod se jaanch, [[server-only]]. Production me hosting dashboard.`,
  can:[`Secrets ko [[.env.local]] me rakh kar server-only aur [[NEXT_PUBLIC_]] ka sahi chunav kar sakte ho.`, `[[.env.example]], Zod validation aur [[server-only]] se secrets ko surakshit rakh sakte ho.`]},

{ i:13, slug:'authjs-nextauth', icon:'users', title:'Auth.js (NextAuth) — providers, session, JWT, database adapter',
  hook:`Train me **TTE** aata hai aur poochta hai: \"Ticket dikhao.\" Tumhare paas **tay jagah** se jaari hui ticket hoti hai (IRCTC se). Wo **ticket par bharosa** karta hai kyunki wo **asli source** ne di hai. **Auth.js** me bhi wahi hai: **login ke liye tum khud password sambhalne ki jagah** Google/GitHub jaise **provider** par bharosa karte ho. Wo bolta hai \"ye banda sachchha hai\", Auth.js use **session (ticket)** de deta hai, aur har page par tum pooch sakte ho \"**kaun login hai?**\" Auth ka kaam **mushkil aur khatarnak** hai — isliye **library** use karna samajhdaari hai.`,
  points:[
    `**Version ka dhyan:** **Auth.js (v5)** — purana naam NextAuth. Package aksar **[[next-auth@beta]]** ya v5 ([[auth.ts]], [[auth()]]) — sab version me **verify karo** ([[authjs.dev]]). Neeche ka dhaancha v5 App Router jaisa hai; **purane v4 tutorials alag** dikhte hain ([[getServerSession]], [[pages/api/auth]]).`,
    `**Auth ke teen sawal:** (1) **Authentication** — tum kaun ho? (login). (2) **Session** — login ke baad **yaad** kaise rakhein? (3) **Authorization** — tumhe **ye karne ki ijazat** hai? Auth.js pehle do sambhalta hai; **teesra (ijazat)** tumhe code me likhna hai.`,
    `**Providers (login ke tareeke):** **OAuth** — Google, GitHub (user wahan login karta, wo tumhe bata deta kaun hai; **password tumhe nahi milta** = surakshit). **Credentials** — email + password (tum khud sambhalte; **bahut dhyan** chahiye: hash, rate limit — Auth.js ise **dheema/kam salaah** deta hai). **Email (magic link)** — mail me link. Shuruaat me **OAuth (GitHub)** lo.`,
    `**Setup ka dhaancha:** (1) [[npm i next-auth@beta]]. (2) [[auth.ts]] me [[NextAuth({ providers: [GitHub] })]] → [[handlers, auth, signIn, signOut]] nikalo. (3) [[app/api/auth/[...nextauth]/route.ts]] me [[export const { GET, POST } = handlers]]. (4) [[.env.local]]: [[AUTH_SECRET]], [[AUTH_GITHUB_ID]], [[AUTH_GITHUB_SECRET]]. (5) GitHub par OAuth app banao, **callback URL** [[/api/auth/callback/github]] do.`,
    `**Login/logout button:** Server Action se: [[<form action={async () => { "use server"; await signIn("github"); }}><button>Login</button></form>]]; logout [[signOut()]]. Client me [[next-auth/react]] ka [[signIn]]/[[SessionProvider]] bhi hai. **Server se karna saaf** (App Router me).`,
    `**Session padhna:** Server Component/Action/Route Handler me **[[const session = await auth()]]** — [[session?.user]] ya [[null]]. Client Component me [[useSession()]] ([[SessionProvider]] chahiye). **Server par padhna behtar** (surakshit, tez).`,
    `**Session ke do roop: JWT vs Database:** **JWT (default, bina database)** — session ek **sign kiya hua token cookie** me; server ko database nahi chahiye (tez, sasta) par **turant logout/revoke mushkil**, token me jaankari ka size seemit. **Database session** — session database me; **turant hata sakte ho**, par har request par database. **Adapter** ([[@auth/prisma-adapter]]) hone par users/accounts database me jaate (database session ya OAuth user save). Chhote app: JWT; **user ka data database me** to adapter.`,
    `**Callbacks — session me extra data:** default session me naam/email/image. **User ki [[id]]/[[role]]** chahiye to [[callbacks: { jwt({ token, user }) {...}, session({ session, token }) {...} }]] me jodo. (Type-safe banane ke liye TypeScript module augmentation — Chapter 6.)`,
    `**Raaste ko guard karna:** (1) **Server Component me** [[auth()]] dekh kar [[redirect("/login")]] (asli jaanch). (2) **Proxy** me [[auth]] se pehla darwaaza (pichhla topic). (3) **Server Action/Route Handler me bhi** [[auth()]] aur **ijazat** (kya ye data isi user ka hai?). **Teeno jagah** sochna padta hai.`,
    `**Suraksha ki baatein:** [[AUTH_SECRET]] lambi random string (signing ke liye; **kabhi share nahi**). Cookies [[httpOnly]], [[Secure]], [[SameSite]] — Auth.js khud lagata. **CSRF** se bachav built-in. **Credentials** me password **hash** (bcrypt/argon2), kabhi plain nahi. **Apna auth khud likhna mat** — galti mehngi padti hai.`
  ],
  code:{demo:false, src:`// auth.ts  (project root) — Auth.js v5 ka dhaancha (apne version me verify karo)
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],                 // AUTH_GITHUB_ID / AUTH_GITHUB_SECRET env se
  session: { strategy: "jwt" },        // bina database; adapter ho to "database"
  callbacks: {
    // token me user ki id rakho, phir session me do
    jwt({ token, user }) {
      if (user?.id) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id as string;
      return session;
    },
  },
});

// app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;

// app/page.tsx  (Server Component) — login/logout aur session
import { auth, signIn, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();
  if (!session?.user) {
    return (
      <form action={async () => { "use server"; await signIn("github"); }}>
        <button>GitHub se login</button>
      </form>
    );
  }
  return (
    <form action={async () => { "use server"; await signOut(); }}>
      <p>Namaste, {session.user.name}</p>
      <button>Logout</button>
    </form>
  );
}

// app/dashboard/page.tsx — guard (Server Component me asli jaanch)
// const session = await auth(); if (!session) redirect("/login");
// .env.local:  AUTH_SECRET=...  AUTH_GITHUB_ID=...  AUTH_GITHUB_SECRET=...`, note:`Session [[auth()]] se server par padhte hain. Guard sirf proxy par nahi — [[auth()]] page/action me bhi. Ye v5 ka dhaancha hai; purane v4 me [[getServerSession]] tha, to apne version ke [[authjs.dev]] se milao. Cache Components on ho to [[auth()]] wale hisse ko [[<Suspense>]] ya [[loading.tsx]] ke andar rakho.`},
  mistakes:[
    `**Sirf proxy par bharosa** karke Server Action/Route Handler me [[auth()]] aur ijazat na jaanchna, ya **\"[[role]] ya [[id]] client ne bheji\"** par yakeen karna. Har server jagah par session aur ijazat dobara jaancho.`,
    `**Apna password-login khud likhna** (plain/kamzor hash, rate limit nahi) ya [[AUTH_SECRET]]/provider secrets ko git me daalna. Pehle OAuth/Auth.js use karo; Credentials me hash + rate limit; secrets [[.env.local]] me.`],
  quiz:[
    {q:`Authentication, session aur authorization me kya farak? Auth.js kya sambhalta hai?`, a:`**Authentication** = tum kaun ho (login); **session** = login ke baad yaad rakhna; **authorization** = tumhe ye karne ki ijazat hai ya nahi. Auth.js pehle do sambhalta; **authorization tum likhte ho** (har server jagah).`},
    {q:`JWT session aur database session me kya farak? Adapter kab?`, a:`**JWT**: signed token cookie me, database nahi (tez, sasta) par turant revoke mushkil. **Database**: session DB me, turant hata sakte par har request par DB. **Adapter** jab users/accounts DB me chahiye (Prisma adapter).`}],
  recap:`Auth.js = login + session. Providers: OAuth (pehle), Credentials (dhyan), Email. [[auth.ts]] + [[[...nextauth]]] route + env. [[auth()]] se server par session; [[signIn]]/[[signOut]] Server Action. JWT vs database + adapter. Callbacks se extra data. Guard teen jagah: proxy, page, action. [[AUTH_SECRET]], hash, apna auth mat likho. v5 vs v4 verify.`,
  can:[`GitHub provider ke saath Auth.js lagakar login/logout aur [[auth()]] se session padh sakte ho.`, `JWT vs database session aur teen-jagah guard (proxy, page, action) samjha sakte ho.`]},

{ i:14, slug:'prisma-nextjs', icon:'box', title:'Prisma with Next.js — schema, migrate, type-safe queries, connection pooling',
  hook:`Kirana dukaan ke **bahi-khaata** (register) socho. Pehle log **haath se** likhte the — galti, mitaaya, ginti galat. Phir **printed register** aaya jisme **column tay** hain: naam, tareekh, rakam. **Database** wo register hai, aur **Prisma** uska **sabse samajhdaar munshi**: tum use **schema** me bolte ho register kaisa hoga, wo **table banata**, aur tumhe code me **seedha JavaScript/TypeScript** me poochhne deta hai ([[prisma.note.findMany()]]) — **galat naam likha to editor turant bata deta**. SQL ki jhanjhat kam, **type-safety** zyada.`,
  points:[
    `**ORM kya hai:** **Object-Relational Mapper** — database ke tables ko **code ke objects** ki tarah chalane ka auzaar. SQL: [[SELECT * FROM "Note" WHERE ...]]; Prisma: [[prisma.note.findMany({ where: ... })]]. Fayda: **type-safe**, kam galti, aasaan migration. Nuksaan: bahut **jatil query** me SQL chahiye (Prisma [[$queryRaw]] deta hai).`,
    `**Version ka dhyan:** Prisma tezi se badal raha hai (v6, v7). **Naye version me generator/client ka setup, driver adapters aur config file alag** ho sakta hai — **verify karo** ([[prisma.io/docs]]). Neeche ka dhaancha mool-bhoot hai: schema, migrate, client, singleton.`,
    `**Setup:** [[npm i prisma -D]] aur [[npm i @prisma/client]]; [[npx prisma init]] — [[prisma/schema.prisma]] aur [[.env]] ka [[DATABASE_URL]] banta hai. **Database:** PostgreSQL (SaaS ke liye aam), ya shuruaat me **SQLite** (file, bina install). Cloud: Neon, Supabase, Railway ([[DATABASE_URL]] unka milta hai).`,
    `**Schema (bahi-khaata ka dhaancha):** [[model Note { id Int @id @default(autoincrement()) title String body String? createdAt DateTime @default(now()) user User @relation(fields: [userId], references: [id]) userId String }]]. **Field = column**, **@id** = primary key, **@default**, **@unique**, **?** = optional, **@relation** = doosre table se jod. **Ye file hi tumhara naksha hai.**`,
    `**Migrate:** schema badla to **database ko bhi badlo**: **[[npx prisma migrate dev --name add-notes]]** — SQL migration file banata (git me rakho — **database ka itihaas**), database par lagata, aur client dobara banata. **Production par** [[prisma migrate deploy]] (naya kuch nahi banata, sirf lagata). Tez prototype ke liye [[prisma db push]] (migration file nahi — sirf dev).`,
    `**Client aur queries:** [[import { PrismaClient } from "@prisma/client"]]. **Padho:** [[findMany]], [[findUnique({ where: { id } })]], [[findFirst]]. **Likho:** [[create({ data })]], [[update({ where, data })]], [[delete({ where })]]. **Filter/sort/page:** [[where]], [[orderBy]], [[take]], [[skip]]. **Select/include:** sirf chahiye wale fields ([[select]]) ya relation ([[include: { user: true }]]). **Type-safe:** galat field likha to **compile par error**.`,
    `**PrismaClient singleton (zaroori):** dev me Next.js **file badalne par module dobara load** karta — har baar naya [[PrismaClient]] = **naya database connection** — kuch der me **\"too many connections\"**. Hal: ek [[lib/prisma.ts]] me client ko [[globalThis]] par rakho aur dobara use karo (neeche code).`,
    `**Connection pooling:** **Serverless** (Vercel) me har request ek **nayi chhoti instance** — sab database se **apna connection** kholte hain — database **thak** jaata (limit). Hal: **pooler** ( [[PgBouncer]], Neon/Supabase ka pooled URL, ya Prisma Accelerate) — connections **baant kar** use hote. Aksar do URLs: **pooled** (app ke liye) aur **direct** (migrate ke liye). Provider ka dastavez dekho (verify).`,
    `**Server par hi:** Prisma sirf **server** (Server Component, Action, Route Handler) me. Client me **kabhi nahi** (database ka password browser tak ja sakta). [[import "server-only"]] lagao. **Data seedha component me:** [[const notes = await prisma.note.findMany()]].`,
    `**Suraksha aur sahi kaam:** (1) **user ka hi data**: [[where: { id, userId: session.user.id }]] — sirf [[id]] se query kiya to koi doosre ka note khol sakta (**IDOR** bug). (2) **Input validate** (Zod). (3) Prisma query parameterize karta, **SQL injection se bachav** ([[$queryRaw]] me template tag use karo, string jodna nahi). (4) **[[select]]** se sirf zaroori fields (password hash jaise kabhi nahi).`,
    `**Prisma Studio:** [[npx prisma studio]] — browser me table dekho/badlo (debug ka behtareen). **Seed:** [[prisma/seed.ts]] se shuruaati data. **Transaction:** [[prisma.$transaction([...])]] — saath ya bilkul nahi (paisa/inventory me).`
  ],
  code:{demo:false, src:`// prisma/schema.prisma   (setup version ke hisaab se badal sakta hai — verify)
// generator client { provider = "prisma-client-js" }
// datasource db { provider = "postgresql"  url = env("DATABASE_URL") }
//
// model User {
//   id    String @id @default(cuid())
//   email String @unique
//   notes Note[]
// }
// model Note {
//   id        Int      @id @default(autoincrement())
//   title     String
//   body      String?
//   createdAt DateTime @default(now())
//   user      User     @relation(fields: [userId], references: [id])
//   userId    String
//   @@index([userId])
// }

// Terminal:
//   npx prisma migrate dev --name init      (table banao + client)
//   npx prisma studio                       (browser me dekho)

// lib/prisma.ts — SINGLETON (dev me bahut connections se bachav)
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// app/notes/page.tsx — Server Component me seedha query
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function Notes() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const notes = await prisma.note.findMany({
    where: { userId: session.user.id },          // SIRF isi user ke
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true },           // sirf zaroori fields
    take: 20,
  });
  return <ul>{notes.map((n) => <li key={n.id}>{n.title}</li>)}</ul>;
}

// Action me:  await prisma.note.create({ data: { title, userId: session.user.id } });`, note:`Singleton ke bina dev me har file-change par naya connection khulta hai. Aur query me [[userId]] ka filter hamesha lagao — sirf [[id]] se kisi doosre ka data khul sakta hai. Cache Components on ho to is page ke saath [[loading.tsx]] rakho (ya query ko [[<Suspense>]] ke andar).`},
  mistakes:[
    `**Har baar [[new PrismaClient()]]** (singleton nahi) — dev me \"too many connections\". [[lib/prisma.ts]] me [[globalThis]] par ek client rakho aur wahi import karo; serverless me **pooled** URL.`,
    `**[[where: { id }]] se hi query karna** (user ka filter nahi) — koi bhi doosre ka data dekh/badal sakta (IDOR), aur Client Component me Prisma import karna. [[userId]] ka filter, Prisma sirf server par, [[select]] se zaroori fields.`],
  quiz:[
    {q:`Prisma me schema, migrate aur client ka kaam kya hai?`, a:`**Schema** = database ka naksha (models, fields, relations). **Migrate** ([[migrate dev]]) = schema ko database par lagana aur migration history rakhna. **Client** = type-safe JS/TS queries ([[findMany]], [[create]]).`},
    {q:`PrismaClient singleton aur connection pooling kyun zaroori?`, a:`Dev me module reload par har baar naya client = naye connections ("too many connections") — [[globalThis]] par ek client. **Serverless** me har instance apna connection kholti — **pooler** connections baant kar database ko thakne se bachaata.`}],
  recap:`Prisma = type-safe ORM. [[schema.prisma]] (model, @id, @relation) → [[migrate dev]] (prod me [[migrate deploy]]) → [[PrismaClient]]. [[findMany/findUnique/create/update/delete]], [[where/orderBy/take/select/include]]. Singleton ([[globalThis]]), pooling (serverless). Sirf server par. Hamesha [[userId]] filter (IDOR), Zod, [[$transaction]]. Setup version ke hisaab se verify.`,
  can:[`Schema likh kar migrate chala sakte ho aur [[prisma.note.findMany]] jaise type-safe queries bana sakte ho.`, `Singleton client, pooling aur user-wise filter se Prisma ko Next.js me surakshit tarah laga sakte ho.`]},

{ i:15, slug:'build-saas-dashboard-nextjs', icon:'tool', title:'Project: SaaS Dashboard — Next.js + Prisma + PostgreSQL + Auth.js + Stripe',
  hook:`Ab tak tumne **ek-ek auzaar** seekha: Router, Server Components, caching, Actions, Auth, Prisma. Aaj **sab ko jodkar ek asli product** ka dhaancha banate hain: **\"ChaiBooks\" — chhote dukaandaaron ka khaata (SaaS).** User **login** kare, apne **customers aur udhaar** ka dashboard dekhe, **naya entry** jode, aur **Pro plan** kharide (Stripe). Isme tum **seekhoge ki ye sab ek saath kaise baithta hai** — wahi asli kaam hai. **Pehle chhota version (MVP) banao, phir plan/paise ka hissa.**`,
  points:[
    `**Kya banana hai (MVP):** (1) **Login** (GitHub, Auth.js). (2) **Dashboard** ([[/dashboard]]): kul udhaar, customers ki ginti, haal ke entries. (3) **Customers** ka list + naya jodna (Server Action + Zod). (4) **Entry** (udhaar diya/wapas mila) customer par. (5) **Pro plan** (Stripe Checkout) — free me 10 customers, Pro me unlimited. (6) **Deploy.** **Pehle 1-3**, baaki baad me.`,
    `**Stack ka kaam (kaun kya):** **Next.js** (UI + server), **Prisma + PostgreSQL** (data), **Auth.js** (login), **Stripe** (paise), **Zod** (validation), **Tailwind** (design — optional). Har auzaar ka kaam alag; **jo seekha wahi lagao**, naya kuch nahi.`,
    `**Folder structure (feature-wise):** [[app/(marketing)/page.tsx]] (landing), [[app/(app)/dashboard/...]] (login ke baad ka dhaancha, [[layout.tsx]] me sidebar), [[app/api/auth/[...nextauth]]], [[app/api/stripe/webhook/route.ts]], [[lib/prisma.ts]], [[lib/stripe.ts]], [[env.ts]], [[auth.ts]], [[proxy.ts]]. Features ke kaam ke code [[features/customers/actions.ts]] jaisi jagah.`,
    `**Data ka naksha (Prisma):** [[User]] (id, email, plan, stripeCustomerId) → [[Customer]] (id, name, phone, userId) → [[Entry]] (id, amount, type [[GAVE/RECEIVED]], note, customerId, createdAt). **Rakam ko paise (integer) me rakho** ([[amountPaise Int]]) — decimal/float ki galti se bacho. **Balance** = entries ka jod (derive karo, store nahi).`,
    `**Auth + guard:** [[proxy.ts]] se [[/dashboard]] ko pehla darwaaza; **har page/action me [[auth()]]** aur **har query me [[userId]]** (IDOR bachav). **Dhyan:** user A kabhi user B ke customer ko na dekhe — **isi ka test zaroor karo** (do account se).`,
    `**Data parhna (Server Components):** dashboard par [[await Promise.all([...])]] se kul udhaar ([[prisma.entry.aggregate]]/[[groupBy]]), customers ki ginti, haal ke 5 entries — **parallel**. Dheema hissa [[Suspense]] me, [[loading.tsx]]. **Dynamic** (user-wise) page hai, cache nahi.`,
    `**Mutations (Server Actions):** [[createCustomer]], [[addEntry]], [[deleteCustomer]]. Har ek me: **auth → Zod validate → plan ki seema** (free me 10 se zyada customer **nahi**) **→ Prisma → [[revalidatePath]]**. Form me [[useActionState]], pending ke liye [[useFormStatus]]. Hatane se pehle **confirm** (accessible dialog).`,
    `**Stripe (paisa) — surakshit tareeke se:** (1) **Stripe Checkout** (hosted page): server par [[stripe.checkout.sessions.create({ mode: "subscription", line_items: [{ price: PRICE_ID, quantity: 1 }], customer_email, success_url, cancel_url, metadata: { userId } })]] → [[redirect(session.url)]]. **Card ka data tumhare server/JS tak kabhi nahi aata.** (2) **Webhook** ([[/api/stripe/webhook]]): Stripe batata ki payment hua → **signature jaanch** ([[stripe.webhooks.constructEvent]], raw body [[request.text()]]) → [[checkout.session.completed]] par user ka [[plan = PRO]]. **Plan sirf webhook se badlo, success page se nahi** (user URL khud khol sakta).`,
    `**Idempotent webhook:** Stripe **ek hi event kai baar** bhej sakta hai. Handler aisa ho ki **dobara chalne par nuksaan na ho** (event id save karo ya [[upsert]]/seedha [[plan = PRO]] set). **Test:** Stripe CLI ([[stripe listen --forward-to localhost:3000/api/stripe/webhook]]) aur **test cards** (4242...). **Live keys** alag, dev me kabhi nahi.`,
    `**Error/loading/404:** [[error.tsx]] (dashboard ke andar), [[loading.tsx]], [[not-found.tsx]] (galat customer id par [[notFound()]]). **Empty state** ("abhi koi customer nahi — pehla jodo"). **Metadata** har page ka. **Accessibility:** form labels, [[role="alert"]] errors, keyboard se poora chalna.`,
    `**Deploy checklist:** (1) **Vercel** par repo jodo. (2) **Neon/Supabase** PostgreSQL ([[DATABASE_URL]] pooled), [[prisma migrate deploy]] build/release step me. (3) **Env variables** hosting dashboard me ([[AUTH_SECRET]], GitHub OAuth ke **production callback URL** ke saath, Stripe **live** keys, [[STRIPE_WEBHOOK_SECRET]] — webhook ka alag secret). (4) Stripe dashboard me production webhook URL. (5) **[[npm run build]]** local me pehle chalao. (6) Sentry/logging, aur ek baar **do account se** poora test.`,
    `**Aage kaise badhaaen:** teams/multiple users, invoices/PDF, email reminders (Resend), role-based access, rate limiting, tests (Vitest/Playwright — Stage 1.6), analytics, CSV export, **audit log** (kisne kya badla). Aur sabse zaroori: **chhota launch, asli users se seekho.**`
  ],
  code:{demo:false, src:`// MVP ka core: ek customer jodna — Server Action me sab kuch
// features/customers/actions.ts
"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Naam zaroori hai").max(60),
  phone: z.string().trim().regex(/^[0-9]{10}$/, "10 ank ka number").optional().or(z.literal("")),
});

export type State = { error?: string; ok?: boolean };
const FREE_LIMIT = 10;

export async function createCustomer(_prev: State, formData: FormData): Promise<State> {
  // 1) KAUN HAI
  const session = await auth();
  if (!session?.user?.id) return { error: "Pehle login karo" };
  const userId = session.user.id;

  // 2) INPUT JAANCHO
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") ?? "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // 3) PLAN KI SEEMA (free me 10)
  const [user, count] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { plan: true } }),
    prisma.customer.count({ where: { userId } }),
  ]);
  if (user?.plan !== "PRO" && count >= FREE_LIMIT) {
    return { error: "Free plan me 10 customer. Pro lo." };
  }

  // 4) KAAM — userId ke saath
  await prisma.customer.create({
    data: { name: parsed.data.name, phone: parsed.data.phone || null, userId },
  });

  revalidatePath("/dashboard/customers");
  return { ok: true };
}

// app/api/stripe/webhook/route.ts — PLAN SIRF YAHAN SE BADLO
// import Stripe from "stripe";  import { headers } from "next/headers";
// export async function POST(req: Request) {
//   const body = await req.text();                      // RAW body (JSON.parse nahi)
//   const sig = (await headers()).get("stripe-signature")!;
//   let event;
//   try { event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!); }
//   catch { return new Response("Signature galat", { status: 400 }); }
//   if (event.type === "checkout.session.completed") {
//     const s = event.data.object as Stripe.Checkout.Session;
//     await prisma.user.update({ where: { id: s.metadata!.userId }, data: { plan: "PRO" } });
//   }
//   return new Response("ok");                          // idempotent: dobara chale to bhi theek
// }`, note:`Action me wahi chaar kadam jo Server Actions topic me the: kaun hai, input theek hai, plan ki seema, kaam. Stripe se plan [[PRO]] sirf signature-jaanche hue webhook se badlo, success page se nahi. Ye ek maarg-darshak dhaancha hai — Stripe aur Auth.js ke naye version ke hisaab se verify karo.`},
  mistakes:[
    `**Plan ko success page se [[PRO]] kar dena** ya webhook me **signature na jaanchna** — koi bhi URL khol kar ya fake request bhej kar free me Pro le sakta. Plan sirf **signature-verified webhook** se badlo, aur webhook ko **idempotent** rakho.`,
    `**Query me [[userId]] filter na lagana** (IDOR), rakam **float** me rakhna, aur **live Stripe keys dev me** use karna. Har query me [[userId]], paisa integer me, test keys dev me, live keys sirf production env me.`],
  quiz:[
    {q:`SaaS dashboard me data ka suraksha-niyam kya hai aur Stripe se plan kaise badalna chahiye?`, a:`**Har query me [[userId]]** (user A ko B ka data na dikhe) + [[auth()]] har page/action me. Plan sirf **signature-verified webhook** ([[checkout.session.completed]]) se badlo, **idempotent** handler; success page par bharosa nahi.`},
    {q:`Ye project Next.js ke kaun-kaun se topics ko jodta hai?`, a:`Server Components (parallel data, Suspense), Server Actions (auth → Zod → plan seema → Prisma → revalidate), Route Handler (webhook), proxy (pehla guard), Auth.js, Prisma, env variables, metadata, aur deploy.`}],
  recap:`SaaS = login + data + paisa. Prisma schema (User/Customer/Entry, paise integer), Auth.js + proxy + har query [[userId]], Server Components se dashboard, Server Actions (auth, Zod, plan seema, revalidate), Stripe Checkout + signature-verified idempotent webhook, error/loading/empty states, deploy checklist (pooled DB, [[migrate deploy]], prod env/webhook). MVP pehle.`,
  can:[`Next.js + Prisma + Auth.js se user-wise data wala dashboard ka dhaancha bana sakte ho.`, `Stripe Checkout + webhook ka surakshit flow (signature, idempotent) aur deploy checklist samjha sakte ho.`]},
];
