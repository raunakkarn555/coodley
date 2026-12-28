// Stage 2.5 · Chapter c2-5-1 · topics 4-7
module.exports = [
{ i:4, slug:'trpc-input-validation-zod', icon:'shield', title:'Input validation with Zod',
  hook:`Hostel ke gate par **guard** har aane wale ka **ID dekhta**: **naam sahi? photo mel khaati? din ke time?** Phir hi andar. tRPC me **zod** wahi guard hai: har procedure ke **gate par input ki jaanch**, **galat to andar hi nahi.** Aur zod ka **jaadu**: jo **jaanch** likhi, **wahi TypeScript type** ban gaya, **do baar likhna nahi.**`,
  points:[
    `**Runtime jaanch kyun:** TypeScript ke types **sirf compile time** par. **Bahar se aane wala data** (browser, curl, hacker) **kuch bhi** ho sakta: string ki jagah number, khaali, bahut lamba. **Server ko khud jaanchna** padta. tRPC ka **[[.input(zodSchema)]]** ye **har request par** karta.`,
    `**Basic use:** [[t.procedure.input(z.object({ title: z.string().min(1).max(100) })).mutation(({ input }) => ...)]]. **[[input]] ka type apne aap** [[{ title: string }]]; **jaanch fail** to **handler chalta hi nahi**, client ko [[BAD_REQUEST]] (**400**). Asli test me khaali [[title]] par **BAD_REQUEST, 400** aaya.`,
    `**Ek schema, do kaam:** **runtime jaanch** aur **TypeScript type** ([[z.infer<typeof schema>]]). Client par bhi **same type** ([[inputs]]) mil sakta; **form validation (react-hook-form)** me **wahi schema** ([[zodResolver]]) re-use ho sakta: **ek jagah niyam.** (Pehle **zod-validation** me dekha; yahan **tRPC ke saath.**)`,
    `**Useful schemas (zod 4):** [[z.string().trim().min(1).max(80)]], [[z.email('email sahi do')]], [[z.number().int().min(18)]], [[z.enum(['user','admin'])]], [[z.array(...)]], [[.optional()]], [[.default('')]], [[z.coerce.number()]] (string ko number). **Message** saaf do (Hinglish bhi chalega). (**zod 3 aur 4** me naam thode alag: [[z.string().email()]] vs [[z.email()]]; **verify karo.**)`,
    `**Sanitize + validate:** [[.trim()]], [[.toLowerCase()]], [[.transform(fn)]] input ko **saaf** karte (asli test: [[' Zod padho ']]-> [[Zod padho]]). **[[.default()]]** gayab field ko bharta. **Dhyan:** transform ke baad **input type aur output type alag** ([[z.input]] vs [[z.output]]).`,
    `**Seema lagao (suraksha):** [[.max()]] har string/array par (**bahut bada payload** server bhare nahi). **Number ki range.** **Enum** ke bahar kuch nahi. **Object me anjaan keys** zod default me **hata deta (strip)**; chaho to [[.strict()]] (**galat key par error**). **Hamesha [[.max]]**.`,
    `**Output validation ([[.output]]):** [[.output(z.object({ id: z.number(), title: z.string() }))]] se **jawab ko bhi chhaano**: **internal/secret field** (password hash) **bahar na jaaye**, aur **type pakka.** Aam taur par **input zaroori**, **output kabhi-kabhi** (sensitive data wale par). (Asli test me chalaya nahi; **verify karo.**)`,
    `**Error ka roop:** default me [[BAD_REQUEST]] aur **message me zod issues ka JSON** (client par [[e.message]] ko parse karna padta). **Behtar:** [[errorFormatter]] me **zod error ko [[z.flattenError]]** se **[[fieldErrors]]** me do (agle topic ka kaam); form me **field ke neeche message.** (Asli test: [[{"email":["email sahi do"],"age":["18+ chahiye"]}]].)`,
    `**Galtiyan:** (1) **Input par bharosa bina zod.** (2) **.max() na lagana.** (3) **Kisi bhi z.any()/z.unknown() ko seedha** use (jaanch bekaar). (4) **Client ke types par bharosa** server ki jaanch ke bina. (5) **Zod error ka poora message user ko** (andar ka dhaancha). (6) **Id par bhi jaanch na karna** ([[z.number().int()]]). (7) **Naya zod version** ke naam na badalna.`
  ],
  code:{demo:false, src:`import { z } from 'zod';
import { router, protectedProcedure } from './trpc';

const noteInput = z.object({
  title: z.string().trim().min(1, 'title khaali nahi').max(80),   // saaf + jaanch + seema
  body: z.string().max(2000).default(''),                          // gayab ho to ''
});

export const notes = router({
  create: protectedProcedure.input(noteInput).mutation(({ input }) => {
    // input: { title: string; body: string }   <- type apne aap, jaanch ho chuki
    return { id: 1, ...input };
  }),
  remove: protectedProcedure
    .input(z.object({ id: z.number().int() }))                     // id bhi jaancho
    .mutation(({ input }) => ({ id: input.id })),
});

// Asli me chalaya (createCaller):
//   create({ title: '  Pehla note ' }) -> { id: 1, title: 'Pehla note', body: '' }   (trim + default)
//   create({ title: '' })              -> BAD_REQUEST (HTTP 400): "title khaali nahi"
//   zod 4 ke z.email aur z.flattenError se: {"email":["email sahi do"],"age":["18+ chahiye"]}`, note:`Schema se jaanch aur type dono. trim aur default se input saaf. Khaali title par handler chala hi nahi, BAD_REQUEST mila.`},
  mistakes:[
    `**String/array par .max() na lagana.** Koi bahut bada payload bhej kar server bhar sakta; hamesha seema lagao.`,
    `**Zod error ka poora kaccha message user ko dikhana.** Wo JSON array hota; errorFormatter se fieldErrors banao aur form me field ke neeche dikhao.`],
  quiz:[
    {q:`tRPC me runtime validation kyun zaroori hai jab TypeScript types hain?`, a:`Types **sirf compile time** par; **bahar se aane wala data** (curl, browser, hacker) kuch bhi ho sakta. [[.input(zod)]] **har request par** jaanchta, galat par **BAD_REQUEST** aur handler chalta hi nahi.`},
    {q:`Zod schema se ek saath kya-kya milta hai?`, a:`**Runtime jaanch** aur **TypeScript type** ([[z.infer]]) — ek jagah likho, dono milte. Wahi schema client ke form validation me bhi re-use ho sakta.`}],
  recap:`.input(zod) har request par jaanchta; fail par BAD_REQUEST (400), handler nahi chalta. Ek schema se runtime jaanch aur type. trim/default/transform se saaf, .max aur enum se seema, strict se anjaan keys. .output se jawab ki safai. Error ko errorFormatter se fieldErrors me do. Zod 3/4 ke naam verify karo.`,
  can:[`tRPC procedure par zod se input validate karke saaf type paa sakte ho.`, `Seema (max), trim aur default ka sahi upyog samjha sakte ho.`]},

{ i:5, slug:'trpc-context-authentication-middleware', icon:'lock', title:'Context and authentication middleware',
  hook:`Mall ke **gate par guard** har aane wale ko **pehchaan-patra (token) dekhta** aur **"ye Asha hai"** likh kar **parchi (context)** thama deta. Andar har dukaan **wahi parchi** dekhti: **kaun hai, kaunsa table.** tRPC me **context** wahi parchi hai: **har request ke liye ek baar banti**, aur **har procedure ko milti.** **Middleware** wo **dwar** jo **pehle jaanch** kare, phir aage jaane de.`,
  points:[
    `**Context kya hai:** **har request ke saath banne wala object**, jo **sab procedures ko** ([[ctx]]) milta: **logged-in user**, **db connection**, **request id**, **logger.** [[createContext]] function **har request par** chalta, Express me [[req]] se headers/cookies padhta.`,
    `**Context banana:** [[export function createContext({ req }) { const token = req.headers.authorization?.replace('Bearer ', ''); return { user: token ? verify(token) : null } }]]. **Dhyan:** context banate waqt **sirf pehchano** (kaun hai), **mana mat karo**; **mana karna** (401/403) **procedure/middleware** ka kaam. **Anonymous ko bhi context** milta ([[user: null]]).`,
    `**Type apne aap:** [[initTRPC.context<Context>().create()]] aur [[type Context = Awaited<ReturnType<typeof createContext>>]]. Phir **har procedure me [[ctx.user]]** ka type pata. **Context ka type ek jagah**, baaki sab ko mil jaata.`,
    `**Middleware:** [[t.procedure.use(({ ctx, next }) => { ...; return next(); })]]. **Procedure se pehle chalta**, **rok sakta** (error throw) ya **aage jaane de** ([[next()]]). **Kaam:** **auth, logging, rate limit, timing.** **Chain** ho sakta ([[.use(a).use(b)]]).`,
    `**Auth middleware (type narrowing):** [[if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' }); return next({ ctx: { user: ctx.user } });]]. **[[next({ ctx })]]** se **context badal** sakte; yahan **user ko non-null** kar diya, to **aage ke handler me [[ctx.user.id]]** **bina null-check** (TypeScript bhi manta). **Bahut kaam ka jaadu.**`,
    `**Token asli me:** **JWT** ya **session cookie** (pichhle chapter ka **auth middleware** wahi soch). **[[verify(token)]]** me **algorithms** batao, **expire** jaancho; **fail** par [[user: null]] (ya error). **Demo me [[TOKENS]] map** sirf **samjhane ko**; **asli me hard-coded token nahi.** **Cookie** me ho to **CSRF** ka dhyan (**tRPC mutations POST**).`,
    `**Context me kya mat daalo:** **bhaari kaam** (har request par DB se poora user lana) — **zaroorat par hi** (lazy). **Secrets** context me mat rakho jo **client tak chale jaayein.** Context **server-side**; **client ko nahi** jaata. **DB ka connection pool** context me **share** (har request naya connection nahi).`,
    `**Logging/tracing middleware:** [[const logged = t.middleware(async ({ path, type, next }) => { const t0 = Date.now(); const r = await next(); console.log(path, type, Date.now() - t0 + 'ms'); return r; })]]. **Har procedure ka samay** ek jagah. **Request id** context me daal kar **logs jodo** (observability chapter).`,
    `**Galtiyan:** (1) **createContext me hi mana karna** (anonymous procedures bhi band). (2) **Auth middleware lagana bhoolna** ([[publicProcedure]] par sab khula). (3) **ctx.user par bharosa** bina token verify. (4) **Hard-coded tokens** production me. (5) **Context me bhaari DB kaam.** (6) **Cookie auth me CSRF** ignore. (7) **Alag-alag jagah user jaanch dohrana** (ek [[protectedProcedure]] banao).`
  ],
  code:{demo:false, src:`// trpc.ts  (asli me chalaya)
import { initTRPC, TRPCError } from '@trpc/server';
import type { CreateExpressContextOptions } from '@trpc/server/adapters/express';

type User = { id: number; role: 'user' | 'admin' };
const TOKENS: Record<string, User> = { 'tok-asha': { id: 1, role: 'user' } };   // DEMO: asli me JWT verify

// Context: har request ke liye ek baar; sirf pehchano
export function createContext({ req }: CreateExpressContextOptions) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  return { user: token ? TOKENS[token] ?? null : null };
}
export type Context = Awaited<ReturnType<typeof createContext>>;

const t = initTRPC.context<Context>().create();
export const router = t.router;
export const publicProcedure = t.procedure;

// Middleware: login zaroori. next({ ctx }) se user non-null ho gaya
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED', message: 'login karo' });
  return next({ ctx: { user: ctx.user } });
});

// Istemaal: protectedProcedure.query(({ ctx }) => ctx.user.id)   // null-check nahi chahiye
// Anonymous list() -> UNAUTHORIZED (asli me chalaya)`, note:`Context sirf pehchanta, mana karna middleware ka kaam. next({ctx}) se user ka type non-null. Demo tokens sirf samjhane ke liye, asli me JWT verify.`},
  mistakes:[
    `**createContext me hi request mana kar dena.** Public procedures bhi band ho jaate; context me sirf pehchano, mana protected middleware me karo.`,
    `**Hard-coded tokens ya bina verify user maan lena.** Production me JWT/session ka asli verify karo (algorithms aur expiry ke saath).`],
  quiz:[
    {q:`Context aur middleware me kya fark hai?`, a:`**Context:** har request ke liye ek baar bana object (user, db). **Middleware:** procedure se pehle chalne wala dwar jo **rok sakta** ya [[next()]] se aage jaane de (auth, logging).`},
    {q:`next({ ctx: { user } }) ka fayda kya hai?`, a:`Context ko badal kar **user ko non-null** bana deta; aage handler me [[ctx.user.id]] **bina null-check** ke, aur TypeScript bhi use sahi maanta.`}],
  recap:`Context har request par ek baar bana object (user, db), createContext me sirf pehchano. Type initTRPC.context<Context>() se. Middleware (.use) procedure se pehle: auth, logging; next({ctx}) se type narrowing. protectedProcedure ek baar banao, dohrao mat. Asli me JWT verify, cookie me CSRF, context me bhaari kaam nahi.`,
  can:[`tRPC me context aur auth middleware bana kar ctx.user ko type-safe use kar sakte ho.`, `Pehchaan (context) aur mana karna (middleware) ka farak samjha sakte ho.`]},

{ i:6, slug:'trpc-protected-procedures-role-checks', icon:'users', title:'Protected procedures and role checks',
  hook:`Office me **teen darwaaze**: **sabke liye (reception)**, **sirf staff (kaam ka floor)**, **sirf manager (cabin).** Har darwaze par **alag guard.** tRPC me bhi **teen tarah ki procedures**: **public**, **protected (login)**, **admin (role)**. Aur sabse zaroori: **"kya ye cheez isi ki hai?"** (ownership), warna **ek login wala doosre ka data** dekh/hata sake.`,
  points:[
    `**Teen star:** **publicProcedure** (koi bhi), **protectedProcedure** (login chahiye: **authentication**), **adminProcedure** (khaas role: **authorization**). **Baat ye ki "kaun hai" aur "kya kar sakta" alag sawal** (pichhle chapter ka **authN vs authZ**).`,
    `**Chain se banao:** [[protectedProcedure = t.procedure.use(authMiddleware)]], phir [[adminProcedure = protectedProcedure.use(roleMiddleware)]]. **Dobara likhna nahi**; admin **pehle login** bhi jaanchta. Asli test: **bina login [[UNAUTHORIZED]] (401)**, **user admin route par [[FORBIDDEN]] (403)**, **admin ko [[stats]] mila.**`,
    `**Sahi codes:** **401 UNAUTHORIZED** = **pehchaan nahi/galat token** ("login karo"). **403 FORBIDDEN** = **pehchaan hai par ijazat nahi** ("tumhe haq nahi"). **404 NOT_FOUND** kabhi **chhupane** ke liye (taaki pata na chale ki cheez hai). **Galat code** se client **galat tarah** behave kare.`,
    `**Role middleware:** [[if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN', message: 'sirf admin' })]]. **Kai roles** ho to **helper**: [[roleProcedure(['admin','editor'])]] jo **middleware banaye.** (RBAC pichhle chapter me; **permissions** ki list **bade app** me.)`,
    `**Ownership check (sabse zaroori):** sirf role kaafi nahi: **"ye todo isi user ka hai?"** Warna **IDOR** (Insecure Direct Object Reference): user [[id: 5]] bheje to **doosre ka data**. **Tareeka:** query me **[[WHERE id = ? AND ownerId = ?]]** (asli test: ravi ne asha ka note hataya -> **NOT_FOUND**, **chhupa bhi**, **hata bhi nahi**).`,
    `**Ownership SQL me (race-safe):** pehle [[find]] phir [[delete]] me **gap** (beech me badal sakta). **Ek hi query me** [[DELETE ... WHERE id = ? AND ownerId = ?]] aur [[changes === 0]] to [[NOT_FOUND]]. **Behtar aur tez.** List me bhi [[WHERE ownerId = ?]] (**sirf apna**).`,
    `**Client ke bheje user id par bharosa mat:** [[input]] me [[userId]] mat lo ("kiske liye"). **[[ctx.user.id]]** se lo. **Role/ownerId client se kabhi nahi.** (**Mass assignment** se bacho: input schema me **sirf allowed fields.**)`,
    `**UI me chhupana kaafi nahi:** **admin button chhupa diya** to bhi **server par check zaroori** (koi seedha procedure bula sakta). **Asli suraksha server par.** **Tests** me teeno case (anon, user, admin) har sensitive procedure ke liye.`,
    `**Galtiyan:** (1) **Sirf login check**, ownership nahi (IDOR). (2) **401/403 ulta.** (3) **UI par bharosa.** (4) **Client se userId/role** lena. (5) **Naya procedure bina middleware** (publicProcedure par bhool se). (6) **Role string hardcode kai jagah.** (7) **Test me anon/user/admin teeno nahi.**`
  ],
  code:{demo:false, src:`// trpc.ts (pichhle topic ka protectedProcedure ke upar)
export const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN', message: 'sirf admin' });
  return next();
});

// router.ts
export const appRouter = router({
  todo: router({
    toggle: protectedProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(({ ctx, input }) => {
        // ownership: sirf apna todo (ctx.user.id se; client se nahi)
        const todo = todos.find((t) => t.id === input.id && t.ownerId === ctx.user.id);
        if (!todo) throw new TRPCError({ code: 'NOT_FOUND', message: 'todo nahi mila' });
        todo.done = !todo.done;
        return todo;
      }),
  }),
  admin: router({
    stats: adminProcedure.query(() => ({ total: todos.length })),
  }),
});

// Asli me chalaya:
//   anonymous  todo.list    -> UNAUTHORIZED (401)  "login karo"
//   user       admin.stats  -> FORBIDDEN (403)     "sirf admin"
//   admin      admin.stats  -> { total: 2 }
//   ravi ne asha ka note remove kiya -> NOT_FOUND   (DELETE ... WHERE id=? AND ownerId=?)`, note:`Teen star ki procedures chain se. Ownership ctx.user.id se aur query me. 401 aur 403 ka sahi farak. Asli me chalaya.`},
  mistakes:[
    `**Sirf login check karna, ownership nahi.** Koi bhi login wala doosre ka id bhej kar uska data dekh/hata sakta (IDOR); query me ownerId bhi lagao.`,
    `**Client se userId ya role lena.** Client kuch bhi bhej sakta; user ctx se aur role server ke data se lo.`],
  quiz:[
    {q:`401 UNAUTHORIZED aur 403 FORBIDDEN me kya fark hai?`, a:`**401:** pehchaan nahi/galat token ("login karo"). **403:** pehchaan hai par **ijazat nahi** ("tumhe haq nahi"). Galat code se client galat behave karta.`},
    {q:`Ownership check kaise karte hain aur kyun zaroori?`, a:`Query me [[WHERE id = ? AND ownerId = ctx.user.id]] lagao; na mile to [[NOT_FOUND]]. Warna **IDOR**: login wala koi bhi **doosre ka data** padh/hata sakta.`}],
  recap:`Teen star: public, protected (login), admin (role), chain se banao. 401 pehchaan nahi, 403 ijazat nahi. Role check ke saath ownership check zaroori (WHERE id AND ownerId, ctx.user.id se) warna IDOR. Client se userId/role nahi, UI chhupana kaafi nahi, har sensitive procedure ke anon/user/admin tests.`,
  can:[`Protected aur admin procedures bana kar role aur ownership dono check kar sakte ho.`, `401/403 aur IDOR ka farak aur bachav samjha sakte ho.`]},

{ i:7, slug:'trpc-react-query-integration', icon:'repeat', title:'React Query integration on the client',
  hook:`Bank ka **passbook**: tum har baar **bank jaakar** balance nahi poochhte; **passbook me likha** hai, aur **naya lenden hone par** hi **update.** **React Query** client par wahi **passbook (cache)** hai: data **ek baar laaya, yaad rakha**, **purana hone par** khud naya laata, aur **loading/error** sambhalta. **tRPC + React Query** = **type-safe passbook.**`,
  points:[
    `**Kyun React Query:** server ka data **sirf [[useEffect + fetch]]** se lana **jhanjhat**: loading, error, cache, refetch, duplicate calls **sab haath se.** **TanStack Query (React Query)** ye sab sambhalta. tRPC ke saath **types bhi** jude (pehle **tanstack-query** topic me dekha).`,
    `**Setup (naya tareeka):** [[createTRPCContext<AppRouter>()]] se [[TRPCProvider, useTRPC]]. **Provider** ke andar **[[QueryClientProvider]]** + [[TRPCProvider trpcClient queryClient]]. [[createTRPCClient]] ek baar ([[useState]] me, **har render par naya nahi**). (**Do package-style** hain: naya [[@trpc/tanstack-react-query]], purana [[@trpc/react-query]]; **verify karo**.)`,
    `**Query:** [[const list = useQuery(trpc.todo.list.queryOptions())]]. **[[list.data]]** ka type **server se apne aap** ([[Todo[]]]). **States:** [[isPending]] (pehli baar), [[error]], [[data]], [[isFetching]]. Input ke saath: [[trpc.hello.queryOptions({ name })]]. **Key apne aap** banti.`,
    `**Mutation:** [[const create = useMutation(trpc.todo.create.mutationOptions())]]; [[create.mutate({ title })]]. **[[create.isPending]]**, **[[create.error]]** (button disable/error dikhao). **Input ka type** wahi jo server ne tay kiya; galat field **editor me laal.**`,
    `**Cache invalidation (zaroori):** mutation ke baad **list purani** dikhegi. [[onSuccess: () => qc.invalidateQueries({ queryKey: trpc.todo.list.queryKey() })]] se **list dobara** aati. Asli test: **Jodo** dabaya -> **"Naya kaam" list me aaya.** **Bhoolne par** UI **purana** dikhta (sabse aam bug).`,
    `**Optimistic update (jhalak):** mutation **server se pehle hi UI badal** de (turant), **fail** par **wapas.** [[onMutate]] me cache badlo, [[onError]] me rollback, [[onSettled]] me invalidate. **Tez lagta**, par **thoda jatil**; **zaroori** jagah (like button).`,
    `**Loading/error UI:** [[isPending]] par spinner, [[error.message]] par message (**user-friendly**; server ka kaccha error nahi), **retry** React Query khud (default 3 baar **queries** par; **mutations** par nahi). **Auth error (401)** par **login par bhejo.** **Skeletons** achhe.`,
    `**Next.js aur SSR:** server par **prefetch** ([[queryClient.prefetchQuery]]) aur client ko **hydrate** karna ek tareeka (**verify karo** naye docs). **Server Components** me **seedha [[createCaller]]** (HTTP ke bina). **Client Components** me React Query. **Dono ka milan** sochke chalao.`,
    `**Galtiyan:** (1) **invalidate bhoolna.** (2) **Client har render par naya** ([[useState]] ke bina). (3) **Error ko kaccha dikhana.** (4) **Mutation par bina disable** (double click, double create). (5) **Query key haath se alag-alag** ([[queryKey()]] helper use karo). (6) **Optimistic bina rollback.** (7) **Types ko bypass** ([[as any]]).`
  ],
  code:{demo:false, src:`// utils.tsx : provider aur hook (asli me chalaya, vitest + jsdom)
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createTRPCClient, httpBatchLink } from '@trpc/client';
import { createTRPCContext } from '@trpc/tanstack-react-query';
import { useState, type ReactNode } from 'react';
import type { AppRouter } from './router';

export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();

export function Providers({ children, url }: { children: ReactNode; url: string }) {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() => createTRPCClient<AppRouter>({
    links: [httpBatchLink({ url, headers: { authorization: 'Bearer tok-asha' } })],
  }));
  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>{children}</TRPCProvider>
    </QueryClientProvider>
  );
}

// Todos.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTRPC } from './utils';

export function Todos() {
  const trpc = useTRPC();
  const qc = useQueryClient();
  const list = useQuery(trpc.todo.list.queryOptions());
  const create = useMutation(trpc.todo.create.mutationOptions({
    onSuccess: () => qc.invalidateQueries({ queryKey: trpc.todo.list.queryKey() }),   // list dobara lao
  }));

  if (list.isPending) return <p>Load ho raha...</p>;
  if (list.error) return <p role="alert">{list.error.message}</p>;
  return (
    <div>
      <ul>{list.data.map((t) => <li key={t.id}>{t.title}</li>)}</ul>
      <button onClick={() => create.mutate({ title: 'Naya kaam' })} disabled={create.isPending}>Jodo</button>
      {create.error && <p role="alert">{create.error.message}</p>}
    </div>
  );
}
// Test (RTL): list me "tRPC seekho" aaya; "Jodo" dabane par "Naya kaam" aaya  -> pass`, note:`Query se list, mutation se jodna, onSuccess me invalidate se list taaza. Asli server ke saath RTL test pass hua. Package ka naya/purana style verify karo.`},
  mistakes:[
    `**Mutation ke baad invalidate bhoolna.** Server me data badla par UI purani list dikhata; onSuccess me queryKey invalidate karo.`,
    `**TRPC client har render par naya banana.** Cache aur connections toot jaate; useState/useMemo me ek baar banao.`],
  quiz:[
    {q:`tRPC ke saath React Query kyun use karte hain?`, a:`Server data ke liye **cache, loading/error states, refetch, duplicate calls** React Query sambhalta, aur tRPC ke saath **types bhi** apne aap jude rehte ([[list.data]] ka type server se).`},
    {q:`Mutation ke baad list ko taaza kaise karein?`, a:`[[onSuccess]] me [[queryClient.invalidateQueries({ queryKey: trpc.todo.list.queryKey() })]]. Isse list **dobara** aati aur UI naya data dikhata.`}],
  recap:`React Query server data ka cache aur loading/error sambhalta; tRPC ke saath types jude. createTRPCContext se TRPCProvider/useTRPC, client ek baar. useQuery(trpc.x.queryOptions()), useMutation(mutationOptions()); mutation ke baad invalidateQueries. Optimistic update zaroori jagah, error user-friendly, double click rokna. Package style verify karo.`,
  can:[`React me tRPC + React Query se type-safe list aur create bana sakte ho.`, `Cache invalidation aur optimistic update ka farak samjha sakte ho.`]},
];
