// Extra depth for Stage 1.6 · Chapter 3 (Frontend Testing) · topics 0-18 (keyed by slug)
module.exports = {
'testing-pyramid-frontend': {
  deep:[
    ['Pyramid vs Trophy: dono ek hi baat', `Pyramid kehta **neeche zyada unit**; Trophy kehta **beech me zyada integration.** Frontend me aksar **component/integration tests** sabse zyada bharosa/kimat dete, kyunki UI ka asli bug **jod** me hota hai. Asli seekh dono me ek: **sasta aur tez neeche, mehnga aur asli upar, aur upar ke test kam.** Apne project ki **risk** dekh kar tay karo.`],
    ['Behavior vs implementation', `**Implementation test** state ka naam, kitni baar render — refactor par toot-te, bug nahi pakadte. **Behavior test** "button dabane par count 1 dikha" — jab tak **user ko dikhne wala** behavior wahi, pass. Isliye **refactor ka dar kam** hota. Ye idea poore chapter ki **buniyaad** hai.`]],
  compare:{title:'Testing ke star', head:['Star','Kya','Kitna tez','Bharosa'], rows:[
    ['Unit','Ek function/hook','ms','Logic par'],
    ['Component','Ek component, user-ki-tarah','Tez','UI behavior'],
    ['Integration','Feature/page, mock network','Medium','Jod par'],
    ['E2E','Asli browser, poori app','Dheema','Sab milkar']]},
  before:[['why-typescript','Static analysis bhi test ki neev.'],['react-devtools','Debug ke tools.']],
  after:[['setup-vitest-jsdom','Pehla kadam: setup.'],['interview-unit-integration-e2e-login','Interview me pyramid.']] },

'setup-vitest-jsdom': {
  deep:[
    ['jsdom kya karta, kya nahi', `jsdom Node me **DOM ka nakli** hai: events, queries, attributes chalte; par **layout, CSS ka asli asar, scroll, real rendering nahi.** Isliye [[getBoundingClientRect]] zero. Is seema ke liye **E2E (Playwright)** hai. Test likhte waqt yaad rakho: jsdom me "dikhta hai" ka matlab **CSS se chhupa nahi** tak seemit.`],
    ['Vitest vs Jest', `API lagbhag same. **Vitest** Vite ke saath **wahi config/transform** use karta — tez, kam setup. **Jest** purane/CRA/Next setups me aam, par ESM/TS me zyada config. Vite project me **Vitest**; purane project me Jest — **dono me testing ki soch same.** Naye features (browser mode) ke liye docs **verify karo.**`]],
  compare:{title:'Vitest vs Jest', head:['Pehlu','Vitest','Jest'], rows:[
    ['Config','Vite wala hi','Alag transform'],
    ['Speed','Tez','Theek'],
    ['API','Jest jaisa','Original'],
    ['Kab','Vite project','Purana/CRA setup']]},
  before:[['testing-pyramid-frontend','Pehle star.']],
  after:[['unit-testing-functions-hooks','Pehle unit tests.'],['rtl-philosophy-test-like-user','RTL ka darshan.']] },

'unit-testing-functions-hooks': {
  deep:[
    ['Logic ko bahar nikaalo', `Component ke andar bhaari logic ho to test mushkil. **Pure function/reducer/validator** me nikaalo — unka test **bahut aasaan aur tez.** Component phir **patla** rahe. Ye **design ki seekh** hai jo testing se aati: **jo test karna mushkil, wo design sudhaarne ka sanket.**`],
    ['act kya batata hai', `[[act]] React ko batata "ye update aane wala hai, settle hone do." RTL ke [[render]]/[[user-event]] khud lagate; **hook ke methods** ko tum lapetoge. "not wrapped in act" warning ka matlab **test update se pehle khatam** ho gaya — [[await]] ya [[act]] chahiye. React 18/19 me imports — **verify karo.**`]],
  compare:{title:'Matchers', head:['Matcher','Kab'], rows:[
    ['[[toBe]]','Primitive (===)'],
    ['[[toEqual]]','Object/array (deep)'],
    ['[[toBeCloseTo]]','Float'],
    ['[[toThrow]]','Error (function ko lapeto)']]},
  before:[['setup-vitest-jsdom','Setup.'],['useeffect','Hooks ki samajh.']],
  after:[['rtl-philosophy-test-like-user','Component tests ka darshan.'],['testing-router-context-custom-render','Hooks ke saath wrapper.']] },

'rtl-philosophy-test-like-user': {
  deep:[
    ['Enzyme se RTL kyun', `Enzyme ([[shallow]], [[.state()]]) **component ke andar** ghusta tha — refactor par toot-ta. RTL **DOM par** kaam karta, **user ki tarah.** Isliye React ke zyadatar naye projects RTL par. Soch me badlav: "**component kaise bana**" se "**user ko kya dikha**."`],
    ['Mock kam ka bharosa', `Zyada mock = test **asli app jaisa nahi** — jhootha bharosa. **Sirf border** (network, timers, third-party SDK) mock; **apne child components asli.** Isse integration jaisa bharosa milta, ek test kai hisse jaanchta.`]],
  compare:{title:'Implementation vs Behavior test', head:['Pehlu','Implementation','Behavior'], rows:[
    ['Jaanchta','State/handler/class','User ko dikhne wala'],
    ['Refactor par','Toot-ta','Pass'],
    ['Bug pakadta','Kam','Zyada'],
    ['Style','Enzyme','RTL']]},
  before:[['unit-testing-functions-hooks','Unit tests.'],['jsx','JSX aur DOM.']],
  after:[['rtl-queries-priority','Queries ka order.'],['user-event-interactions','User ki tarah kaam.']] },

'rtl-queries-priority': {
  deep:[
    ['getBy / queryBy / findBy ek yaad-sutra', `**get = abhi hona chahiye** (nahi to error). **query = ho bhi sakta, na bhi** ([[null]] — gayab ki jaanch). **find = baad me aayega** (await). Ye teen shabd yaad to aadhi query-ki-uljhan khatam. Aur **All** lagao to kai elements.`],
    ['getByRole ka a11y fayda', `[[getByRole("button",{name:"Save"})]] tabhi chalega jab element **sach me button** ho aur uska **accessible name** ho. [[<div onClick>]] par fail — yaani **a11y bug test ne pakda.** [[getByTestId]] div par bhi chal jaata. Isliye role-first sirf style nahi, **bug pakadne ka tareeka** hai.`]],
  compare:{title:'Query variants', head:['Variant','Nahi mila to','Async?','Kab'], rows:[
    ['getBy','Error','Nahi','Abhi dikhna chahiye'],
    ['queryBy','null','Nahi','Gayab ki jaanch'],
    ['findBy','Error (timeout)','Haan','Baad me aayega']]},
  before:[['rtl-philosophy-test-like-user','Darshan.'],['aria-roles','ARIA roles.']],
  after:[['user-event-interactions','Interactions.'],['interview-query-by-role-vs-testid','Interview: role vs testid.']] },

'user-event-interactions': {
  deep:[
    ['Kyun asli sequence zaroori', `Asli click = pointer move, mousedown, focus, mouseup, click. **fireEvent** sirf [[click]] bhejta — focus/hover wale bug **chhoot** jaate. user-event **disabled par click nahi** karta (asli jaisa). Isliye test **kam jhoothe pass** karte. Type me har akshar par keydown/input/keyup — **debounce, autocomplete** sahi test hote.`],
    ['Keyboard-only flow = a11y test', `[[await user.tab()]], [[user.keyboard("{Enter}")]] se **bina mouse** ka flow test karo: focus order logical? Enter/Escape chalte? [[toHaveFocus]] se jaancho. Ye **a11y ka sasta test** hai jo har interactive component ke saath likhna chahiye.`]],
  compare:{title:'fireEvent vs userEvent', head:['Pehlu','fireEvent','userEvent'], rows:[
    ['Kya bhejta','Ek DOM event','Poora sequence'],
    ['Disabled par','Chal jaata','Nahi (asli jaisa)'],
    ['Async','Nahi','Haan (await)'],
    ['Kab','Rare events','Default']]},
  before:[['rtl-queries-priority','Queries.'],['keyboard-navigation','Keyboard a11y.']],
  after:[['testing-async-ui','Async UI.'],['testing-forms-validation-a11y','Forms.']] },

'testing-async-ui': {
  deep:[
    ['Condition par ruko, time par nahi', `Sleep (2 second) ya to **zyada dheema** ya **kam** (CI par). [[findBy]]/[[waitFor]] **condition** hote hi aage badhte, max timeout tak. Test **tez + bharosemand.** Ye hi flaky tests ki sabse badi dawa hai.`],
    ['Chaar halat: loading, success, error, empty', `Production me **error aur empty** sabse zyada marte, par tests me aksar chhoot jaate. **MSW** se har halat banana aasaan: [[delay]] (loading), [[status 500]] (error), [[ [] ]] (empty). **Retry flow** (error, click, success) ek poora behavior test hai.`]],
  compare:{title:'Async tools', head:['Tool','Kab'], rows:[
    ['[[findBy]]','Element baad me aayega'],
    ['[[waitFor]]','Koi aur condition (ek expect)'],
    ['[[waitForElementToBeRemoved]]','Spinner gayab hone ka intezaar'],
    ['Sleep','Kabhi nahi']]},
  before:[['user-event-interactions','User actions.'],['fetch-api','Fetch kaise kaam karta.']],
  after:[['mocking-vitest-msw','Mocking.'],['interview-test-component-fetching-data','Interview.']] },

'mocking-vitest-msw': {
  deep:[
    ['Border par mock, apne code par nahi', `Network, timers, third-party SDK, browser APIs — ye **border** hain, mock karo. Apne components/hooks/utilities **asli** chalao. Zyada mock se test **nakli duniya** ka ho jaata aur **bug chhoot** jaate. Niyam: **jitna kam mock, utna bharosa.**`],
    ['MSW ka network-layer fayda', `MSW request ko **network par** pakadta; tumhara code **asli fetch/axios** bulata, isliye test aur **production code jaisa.** **Ek handlers**, tests/Storybook/dev me reuse. [[onUnhandledRequest: "error"]] **chhupi calls** pakadta. Mock aur asli API ka **contract alag** na ho — shared types/schema rakho. MSW v2 syntax — **verify karo.**`]],
  compare:{title:'Mocking ke tareeke', head:['Tareeka','Fayda','Dikkat'], rows:[
    ['[[vi.fn]]','Callback jaanchna','Sirf function'],
    ['[[vi.mock]] module','Poora module badalna','Network/serialization test nahi'],
    ['fetch mock','Seedha','Har test me detail'],
    ['MSW','Asli fetch, reuse','Thoda setup']]},
  before:[['testing-async-ui','Async.'],['fetch-api','Fetch.']],
  after:[['testing-forms-validation-a11y','Forms.'],['testing-router-context-custom-render','Custom render.']] },

'testing-forms-validation-a11y': {
  deep:[
    ['Error ka text kaafi nahi, announce bhi', `Error **dikhe** par screen reader ko **bataya na jaaye** to adhoora. [[role="alert"]]/[[aria-live]], field par [[aria-invalid]], [[aria-describedby]] — test me [[toBeInvalid]], [[toHaveAccessibleDescription]]. **Rang ke bharose nahi**, text bhi.`],
    ['Library ko nahi, apne form ko test karo', `React Hook Form/Formik/Zod **khud test** ho chuke. Tum **apne form ka behavior** test karo: sahi data jaata, galat par error, **[[onSubmit]] nahi bulana.** Zod schema ka **alag unit test** (pure, tez) aur form me ek integration. axe jaise tool **hissa** pakadte; keyboard/screen reader haath se.`]],
  compare:{title:'Form test ke hisse', head:['Hissa','Kya jaanchein'], rows:[
    ['Happy path','Bharo, submit, sahi data'],
    ['Validation','Error dikhe + announce, submit nahi'],
    ['State','Disabled during submit, server error'],
    ['A11y','Label, aria-*, keyboard, axe']]},
  before:[['mocking-vitest-msw','Mocking.'],['accessible-forms','Form a11y.'],['zod-validation','Zod validation.']],
  after:[['testing-router-context-custom-render','Providers.'],['practice-rtl-todo-app','Practice.']] },

'testing-router-context-custom-render': {
  deep:[
    ['Isolation: har test naya', `Shared [[QueryClient]]/Redux store = **cache/state tests ke beech leak**, aur retry se **dheema/flaky.** Custom render me **har test ke liye naya client/store** banao ([[retry: false]]). Tests ek-doosre se **azad** rahe — jis order me chalein, wahi nateeja.`],
    ['MemoryRouter ya data router', `**[[MemoryRouter initialEntries]]** kisi bhi URL se shuru. Par **loaders/actions** (React Router 6.4+) ke liye [[createMemoryRouter]] + [[RouterProvider]]. Dono ko milao mat — data router me [[MemoryRouter]] ke loaders nahi chalte. Version ke hisaab se docs **verify karo.**`]],
  compare:{title:'Provider test me', head:['Cheez','Test ke liye'], rows:[
    ['Router','MemoryRouter / createMemoryRouter'],
    ['TanStack Query','Naya QueryClient, retry false'],
    ['Redux','Naya store, preloadedState'],
    ['Auth context','Asli provider + initial user']]},
  before:[['react-router-basics','Router.'],['tanstack-query','TanStack Query.'],['testing-forms-validation-a11y','Forms.']],
  after:[['snapshot-testing','Snapshot.'],['practice-rtl-todo-app','Practice.']] },

'snapshot-testing': {
  deep:[
    ['Snapshot "kuch badla" batata, "sahi hai" nahi', `Snapshot fail = **kuch badla**; ye **bug hai ya intended** — wo tum tay karoge. Bade snapshot me log **bina padhe update** karte, aur bug snapshot me hi baith jaata. Isliye **chhota, inline, soch kar.** Behavior test ("button dabane par count 1") **zyada bharosa** deta.`],
    ['Kab sach me kaam ka', `**Chhota stable output:** error message ka text, JSON/config, generated markup chhota, emails ke template, refactor se pehle **characterization.** **Unstable data** (date, id) ke liye property matchers. Visual (pixel) snapshots alag cheez — Storybook/Playwright.`]],
  compare:{title:'Snapshot kab', head:['Pehlu','Achha','Kharab'], rows:[
    ['Size','< 30 line','500 line DOM'],
    ['Data','Stable','Date/random id'],
    ['Update','Diff padhkar','Bina padhe -u'],
    ['Jagah','Inline','Bada alag file']]},
  before:[['testing-router-context-custom-render','Providers.'],['storybook-interaction-visual-tests','Visual snapshots.']],
  after:[['test-coverage-meaning','Coverage.']] },

'test-coverage-meaning': {
  deep:[
    ['Coverage torch hai, saboot nahi', `Coverage batata **kaun si code kabhi chali hi nahi** (risk ka nakshaa). Ye **nahi** batata test ne **sahi jaancha ya nahi.** Bina [[expect]] ke test bhi coverage badhata. **100% coverage + bug** sambhav. Isliye coverage ko **sanket** maano.`],
    ['Goodhart aur sahi target', `"Jab measure target ban jaata, wo achha measure nahi rehta." **100% ka niyam** = bekaar tests. Behtar: **critical logic (payment, auth, calculations) par zyada (80-90%+)**, UI/glue par kam; **ratchet threshold** (neeche girne se roko). Aage ki soch: **mutation testing (Stryker)** — test ki asli quality — **verify karo.**`]],
  compare:{title:'Coverage ke prakaar', head:['Prakaar','Kya naapta'], rows:[
    ['Lines','Kitni lines chali'],
    ['Statements','Kitne statements'],
    ['Branches','if/else ke dono raaste'],
    ['Functions','Kitne functions bulaye gaye']]},
  before:[['snapshot-testing','Snapshot.'],['unit-testing-functions-hooks','Unit tests.']],
  after:[['playwright-e2e-testing','E2E.'],['tests-in-ci','CI me threshold.']] },

'playwright-e2e-testing': {
  deep:[
    ['Auto-wait aur web-first assertions', `Playwright actions khud **intezaar** karte (visible, stable, enabled). [[expect(locator)]] assertions **retry** karte. Isliye [[waitForTimeout]] ki zaroorat nahi — **flaky kam.** [[expect(await x.isVisible())]] ek hi baar check karta (retry nahi) — **galat tareeka.**`],
    ['Trace viewer: fail ka time-machine', `[[trace: "on-first-retry"]] se fail par **trace.zip**: har step ka screenshot, DOM, network, console — **peeche jaakar dekho kya hua.** CI fail samajhne ka **sabse acha** tareeka. Login ek baar [[storageState]] se; har test **independent** aur apna data.`]],
  compare:{title:'Playwright vs Cypress (ek nazar)', head:['Pehlu','Playwright','Cypress'], rows:[
    ['Browsers','Chromium, Firefox, WebKit','Mukhya Chromium-family (badal sakta)'],
    ['Auto-wait','Haan','Haan (alag design)'],
    ['Parallel','Built-in','Plan par depend'],
    ['Seekhna','TS/JS, locators','Apni style']]},
  before:[['test-coverage-meaning','Coverage.'],['keyboard-navigation','Keyboard flows.']],
  after:[['tests-in-ci','CI me E2E.'],['interview-unit-integration-e2e-login','Interview.']] },

'tests-in-ci': {
  deep:[
    ['CI salaah hai jab tak branch protection na ho', `CI fail ho aur **merge phir bhi ho sake** to wo sirf salaah. **Branch protection** me "Require status checks to pass" lagao, direct push band. Tab **fail = merge ruka.** Ye chhoti setting **poore testing ka asli dant** hai.`],
    ['Flaky tests bharosa todte hain', `Flaky = kabhi pass, kabhi fail. Log "dobara chala do" bolne lagte, aur **asli fail ko bhi andekha.** Pehchano (retry se pass), **quarantine**, **jad dhundo** (sleep, shared data, race), theek karo. CI **10 minute se zyada** ho to log bypass karte — **sasta pehle, mehnga baad me, parallel.**`]],
  compare:{title:'CI me kram', head:['Kadam','Kyun pehle'], rows:[
    ['lint + typecheck','Sabse sasta'],
    ['unit/component tests','Tez'],
    ['build','Deploy-yogya?'],
    ['E2E','Mehnga, aakhir me']]},
  before:[['playwright-e2e-testing','E2E.'],['test-coverage-meaning','Coverage threshold.']],
  after:[['practice-rtl-todo-app','Practice.'],['build-testing-setup-ci','Capstone.']] },

'practice-rtl-todo-app': {
  deep:[
    ['Refactor-proof ki asli parakh', `Tests likhne ke baad component ka **andar badlo** — [[useState]] ko [[useReducer]], naam badlo, chhote components me todo. **Tests pass** hone chahiye. Fail hue to **implementation test** the. Ye RTL ke darshan ki **sabse seedhi jaanch** hai.`],
    ['Behtar HTML = behtar test', `Agar checkbox ka **label** nahi to [[getByRole("checkbox",{name})]] fail — **test tumhe HTML sudhaarne ko majboor** karta. List item ka accessible naam, button ka sahi naam: testing aur a11y **ek hi sikke ke do pehlu.**`]],
  compare:{title:'Todo ke behavior', head:['Behavior','Test ka tareeka'], rows:[
    ['Add','type + Enter, input clear, POST body'],
    ['Toggle','checkbox click, toBeChecked'],
    ['Delete','within(item) Delete click'],
    ['Error','500 -> alert -> Retry -> success']]},
  before:[['testing-router-context-custom-render','Custom render.'],['build-five-standalone-components','Pichhle components.']],
  after:[['build-testing-setup-ci','Ab poora setup + CI.']] },

'build-testing-setup-ci': {
  deep:[
    ['Asli project me testing jodna', `Naya toy project me testing aasaan; **purane, bade project me jodna** asli kaam hai — aur recruiter ko wahi dikhta. **Pehle unit/utility** (sasta), phir **kuch features ke component tests**, phir **2-3 E2E.** Ek saath sab nahi.`],
    ['"Test ne bug pakda" kahani', `Testing likhte waqt **asli bug** mile to uska zikr README/interview me. "Error state me Submit hamesha disabled rehta tha — RTL test ne pakda." Ye **saboot** hai ki testing kaam karti — percent se zyada asardaar.`]],
  compare:{title:'Phase aur kaam', head:['Phase','Kaam'], rows:[
    ['Setup','Vitest+RTL+MSW'],
    ['Tests','Unit, component, E2E'],
    ['Coverage','Report + threshold'],
    ['CI','Actions + branch protection']]},
  before:[['practice-rtl-todo-app','Practice.'],['tests-in-ci','CI.'],['build-saas-dashboard-nextjs','Project jisme testing jodo.']],
  after:[['interview-test-component-fetching-data','Interview.'],['interview-unit-integration-e2e-login','Interview.']] },

'interview-test-component-fetching-data': {
  deep:[
    ['Junior vs senior jawab', `**Junior:** "fetch mock kar deta hoon, phir expect." **Senior:** "MSW se network mock, loading, findBy, error/empty/retry, user-visible assert, isolation, aur **trade-offs** (fetch mock vs MSW vs module mock)." Farak **poori soch** ka hai.`],
    ['Contract drift ka zikr', `Mock aur asli API **alag** ho gaye to test pass, production fail. Isliye **shared types/schema**, ya **contract tests**, aur **1-2 E2E** asli backend par. Ye ek line interview me **senior** dikhati hai.`]],
  compare:{title:'Mock ke raaste', head:['Raasta','Fayda','Kami'], rows:[
    ['fetch mock','Aasaan','Detail haath se'],
    ['vi.mock module','Component alag','Network test nahi'],
    ['MSW','Asli fetch, reuse','Thoda setup']]},
  before:[['testing-async-ui','Async UI.'],['mocking-vitest-msw','Mocking.'],['tanstack-query','TanStack Query.']],
  after:[['interview-query-by-role-vs-testid','Agla interview.']] },

'interview-query-by-role-vs-testid': {
  deep:[
    ['Div vs button ka udaharan', `[[<div onClick>]] par [[getByTestId]] pass; [[getByRole("button")]] **fail** → hum [[<button>]] banate → **a11y bug test se pakda.** Ye ek udaharan interview me sabse zyada **asar** karta. Saath me bolo: test id **aakhri sahara** (canvas, chart, third-party).`],
    ['Dogma se bacho', `"Test id galat hai" nahi — **kab theek** wo bhi batao. Counter-arguments ke jawab taiyar: role query thodi dheemi (aam tests me farak nahi), text badla (user-visible badla; i18n me regex/key), role dhundna mushkil ([[logTestingPlaygroundURL]]).`]],
  compare:{title:'Role vs Test id', head:['Pehlu','Role/label','Test id'], rows:[
    ['User jaisa','Haan','Nahi'],
    ['A11y bug pakadta','Haan','Nahi'],
    ['Refactor-proof','Zyada','Alag (id badle to)'],
    ['Kab','Default','Canvas/chart/third-party']]},
  before:[['rtl-queries-priority','Query priority.'],['aria-roles','ARIA roles.'],['interview-test-component-fetching-data','Pichhla interview.']],
  after:[['interview-unit-integration-e2e-login','Agla interview.']] },

'interview-unit-integration-e2e-login': {
  deep:[
    ['Risk list se shuru', `Pehle **login ke risks** ginao: validation, submit, 401/500, announced error, redirect, session, keyboard, a11y. Phir har risk ko **sabse sasta star** do. Ye **risk-based thinking** senior jawab ki pehchaan hai. Frontend validation **suvidha**, asli check **server par.**`],
    ['Ginti ka andaza, rule nahi', `"~10 unit, ~8 component, 1-2 E2E" sirf **andaza** hai, rule nahi. Asli bharosa **kimat-aur-bharosa ka trade-off** se: unit sasta, component zyada bharosa, E2E sabse asli par mehnga. Interview me **number se zyada soch** batao.`]],
  compare:{title:'Login ke liye star', head:['Star','Kya'], rows:[
    ['Unit','Validators, helpers, reducer'],
    ['Component/integration','RTL+MSW: errors, 401/500, disabled, keyboard'],
    ['E2E','1-2: login -> dashboard asli browser']]},
  before:[['testing-pyramid-frontend','Pyramid.'],['playwright-e2e-testing','E2E.'],['interview-query-by-role-vs-testid','Pichhla interview.']],
  after:[['ux-vs-ui-process','Agla chapter.']] },
};
