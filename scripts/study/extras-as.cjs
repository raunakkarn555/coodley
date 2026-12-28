// Extra depth for Stage 2.3 · Backend Testing · topics 6-11
module.exports = {
'msw-mock-service-worker-network-level': {
  deep:[
    ['Mock kahan lagana', `**Jitna bahar ki taraf mock, utna asli code test.** [[fetch]] ko mock karna **andar**; **MSW network par** (aur bahar); **asli test server** sabse bahar. MSW **beech ka achha sauda**: **tez** aur **asli HTTP code** chalta.`],
    ['Browser me bhi MSW', `Wahi **handlers** development me **browser ke Service Worker** se chalte: **backend taiyar nahi** to **frontend** bhi chalta. **Ek hi nakli API** test, dev aur demo me. (Setup alag, **MSW docs verify karo**.)`]],
  compare:{title:'Nakli kaise karein', head:['Tareeka','Asli code chalta?','Dikkat'], rows:[
    ['fetch ko jest.fn','Nahi (fetch hi nakli)','Header/error test nahi'],
    ['MSW (network)','Haan','Handlers likhna'],
    ['Asli test server','Sab','Dheema, anishchit']]},
  before:[['react-testing-library-render-screen-userevent','Component ke test.'],['mocking-vitest-msw','Frontend me MSW ka parichay.']],
  after:[['test-database-sqlite-testcontainers','Backend ka asli DB.'],['fetch-api','fetch ka dhyan.']] },

'test-database-sqlite-testcontainers': {
  deep:[
    ['Transaction rollback ka tareeka', `Har test **ek transaction me** chalao aur **ant me [[ROLLBACK]]**: **kuch DB me bacha hi nahi**, aur **bahut tez** (truncate se bhi). **Dikkat:** app ka code khud transaction khole to **nested** ka khayal. Postgres me aam, **ORM ke test helpers** bhi dete.`],
    ['Migrations test me', `Test DB me **wahi migrations** chalao jo production me. Isse **migration ki galti** bhi pakdi jaati (jaise **column ka naam**). **Schema ki alag copy** likhna **sabse aam jaal**: test hara, production laal.`]],
  compare:{title:'Test DB ke teen raaste', head:['Raasta','Raftar','Production jaisa','Dikkat'], rows:[
    ['In-memory SQLite','Bahut tez','Nahi (engine alag)','Postgres features nahi'],
    ['Testcontainers','Thoda dheema','Haan','Docker chahiye'],
    ['Alag test DB','Tez','Haan','Safai khud, takraav']]},
  before:[['supertest-express-integration-tests','Routes jinhe DB chahiye.'],['sql-injection-parameterized-queries','Parameterized queries.']],
  after:[['code-coverage-istanbul-thresholds','Coverage ki ginti.'],['relational-model-tables-rows-columns-primary-foreign-keys','Asli DB aur migrations.']] },

'code-coverage-istanbul-thresholds': {
  deep:[
    ['Mutation testing ka vichaar', `Coverage batata **chala**; **mutation testing** batata **sahi jaancha ya nahi**: tool code me **chhota galat badlav** (jaise [[>]] ko [[>=]]) karta aur dekhta **koi test fail hua?** Nahi hua to **test kamzor.** **Dheema**, isliye **mukhya logic** par (Stryker, **verify karo**).`],
    ['Coverage CI me kaise', `**Naye code par coverage** (diff coverage) dekhna **purane ke % se zyada kaam ka**: purane code ko ek baar me sudhaarna mushkil, par **naye PR me na ghate** ye sambhav. **Badge** ke liye mat jodo, **sanket** ke liye.`]],
  compare:{title:'Coverage ke naap', head:['Naap','Kya ginta','Kab kaam ka'], rows:[
    ['Statements','Statements ki ginti','Aam'],
    ['Branches','if/else ke dono raste','Sabse kaam ka'],
    ['Functions','Bulaye gaye functions','Dead code dhoondhna'],
    ['Lines','Chali lines','Report padhna']]},
  before:[['test-database-sqlite-testcontainers','Tests jinhe naapna hai.'],['test-coverage-meaning','Frontend me coverage ka matlab.']],
  after:[['tdd-red-green-refactor','Test-pehle ka tareeka.'],['vitest-jest-compatible-vite-native','Vitest ka coverage.']] },

'tdd-red-green-refactor': {
  deep:[
    ['Outside-in aur inside-out', `**Inside-out:** chhote functions se shuru, upar jodo. **Outside-in:** pehle **bahar ka test** (API route), phir **andar ke hisse** (mock se). **Backend me outside-in** (route test se) aam, **utilities me inside-out.** Dono **red-green-refactor** hi.`],
    ['Spike aur TDD', `Naya aujaar ya **kuch samajh nahi aa raha** to pehle **spike**: **fenk dene wala code** jo **seekhne** ke liye. Phir **usse phenk kar** TDD se **saaf** likho. **Seekhna aur banana alag**; dono ek me na milao.`]],
  compare:{title:'TDD ke teen kadam', head:['Kadam','Kya karo','Dhyan'], rows:[
    ['RED','Fail hota test','Sahi wajah se fail'],
    ['GREEN','Sabse chhota pass code','Sundar nahi, bas pass'],
    ['REFACTOR','Code saaf','Tests hare rahein']]},
  before:[['code-coverage-istanbul-thresholds','Coverage ka sanket.'],['jest-describe-it-expect-hooks','Test likhna.']],
  after:[['vitest-jest-compatible-vite-native','Tez test chakra.'],['playwright-cypress-e2e-page-object-model','Sabse upar ka test.']] },

'vitest-jest-compatible-vite-native': {
  deep:[
    ['Vitest tez kyun', `Vitest **Vite ka transform** (esbuild) use karta, **Babel ka bhaari setup nahi.** Watch me **sirf badli files** aur unke dependants dobara chalte. Badi codebase me **farak dikhta**; chhote me **kam.** (Asli raftar **apne project par naapo**, **verify karo**.)`],
    ['Jest ya Vitest chunna', `**Naya Vite/TypeScript/ESM** project: **Vitest.** **Bada purana CommonJS** code-base: **Jest** (badalne ka kharcha vs fayda). **Dono API milta** to **seekha hua kaam aata.** **Tooling ke peeche mat bhaago**, **tests likhna** zyada zaroori.`]],
  compare:{title:'Jest vs Vitest', head:['Baat','Jest','Vitest'], rows:[
    ['Mock','jest.fn','vi.fn'],
    ['Config','jest.config','Vite config'],
    ['ESM/TS','Babel/ts-jest chahiye','Seedha'],
    ['Kab','Purana/Node/Next','Vite project']]},
  before:[['setup-vitest-jsdom','Frontend me Vitest setup.'],['jest-mocking-fn-mock-spyon','Jest ke mocks.']],
  after:[['playwright-cypress-e2e-page-object-model','Browser e2e.'],['tests-in-ci','CI me tests.']] },

'playwright-cypress-e2e-page-object-model': {
  deep:[
    ['Login ek baar, kai tests', `Har test me **login karna dheema.** Playwright me **ek baar login** karke **[[storageState]]** (cookies) file me rakho, **baaki tests wahi** se shuru. **Test akele** rahe par **tez.** Login ka **apna test** alag rakho.`],
    ['Visual aur accessibility checks', `E2E me **screenshot comparison** (visual) aur **axe** (accessibility) jodna ek **bonus** hai (**verify karo** tooling). **Zyada** mat jodo: **sirf mukhya pages**, warna **dheema aur noisy.**`]],
  compare:{title:'Playwright vs Cypress', head:['Baat','Playwright','Cypress'], rows:[
    ['Browsers','Chromium, Firefox, WebKit','Kam (verify karo)'],
    ['Auto-wait','Haan','Haan'],
    ['Debug UI','Trace viewer','Time-travel runner'],
    ['Seekhna','Thoda','Aasaan']]},
  before:[['playwright-e2e-testing','Frontend me e2e ka parichay.'],['vitest-jest-compatible-vite-native','Chhote tests ka aujaar.']],
  after:[['tests-in-ci','CI me e2e.'],['ci-pipeline-lint-test-build-image','Deploy se pehle tests ka pipeline.']] },
};
