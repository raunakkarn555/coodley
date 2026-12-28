// Extra depth for Stage 2.3 · Backend Testing · topics 0-5
module.exports = {
'backend-testing-pyramid-unit-integration-e2e': {
  deep:[
    ['Frontend aur backend ka pyramid alag', `Frontend me **user ka vyavhar** (click, dikhna) zyada, to **component tests** bhaari. Backend me **business logic + DB + HTTP** ka jod zyada, to **integration tests** ka vazan zyada. **Nakal mat karo**: apne app ki **kamzor jagah** ginkar tests baanto.`],
    ['Flaky test ka asli kharcha', `Jo test **kabhi pass kabhi fail** ho wo **sabse bura**: log **laal ko ignore** karne lagte, phir **asli bug** bhi chhoot jaata. **Flaky ko turant theek karo ya hatao**; ise **"baad me dekhenge"** mat rakho.`]],
  compare:{title:'Teen tarah ke test', head:['Baat','Unit','Integration','E2E'], rows:[
    ['Kitne','Bahut','Kuch','Kam'],
    ['Raftar','Millisecond','Second','Second-minute'],
    ['Kya jaanche','Ek hissa','Hisson ka jod','Poora flow'],
    ['Tootna','Kam','Beech','Zyada (flaky)']]},
  before:[['build-blog-rest-api','Jis API ko ab test karenge.'],['testing-pyramid-frontend','Frontend ka pyramid.']],
  after:[['jest-describe-it-expect-hooks','Test likhne ka aujaar.'],['supertest-express-integration-tests','Routes ke integration tests.']] },

'jest-describe-it-expect-hooks': {
  deep:[
    ['Arrange-Act-Assert', `Har test **teen hisse**: **Arrange** (tayyari: data, mocks), **Act** (kaam: function bulao), **Assert** (jaanch: expect). **Khaali line** se alag dikhao. Isse **padhna aasaan** aur **ek test ek hi baat** jaanche.`],
    ['Test ka naam kaise', `Naam me **kya hona chahiye + kab**: **"signup bina email ke 400 deta"**, **"test1"** nahi. Fail hone par **naam hi bata de** ki kya toota. **Report ko padhne laayak** banao.`]],
  compare:{title:'Hooks kab chalte', head:['Hook','Kab','Eg'], rows:[
    ['beforeAll','Ek baar, sabse pehle','DB connect'],
    ['beforeEach','Har test se pehle','Naya data'],
    ['afterEach','Har test ke baad','Mocks saaf'],
    ['afterAll','Ek baar, aakhir me','Connection band']]},
  before:[['backend-testing-pyramid-unit-integration-e2e','Kaun sa test kitna.'],['npm-package-json','scripts me test command.']],
  after:[['jest-matchers-tobe-toequal-tothrow','expect ke matchers.'],['jest-mocking-fn-mock-spyon','Nakli cheezein.']] },

'jest-matchers-tobe-toequal-tothrow': {
  deep:[
    ['Object.is aur ===', `[[toBe]] **Object.is** se milata, jo [[===]] jaisa hai par **[[NaN]] ko [[NaN]] ke barabar** aur **[[+0]] ko [[-0]] se alag** maanta. Roz ke kaam me **farak nahi dikhta**; bas yaad rakho ki **objects ke liye [[toBe]] nahi.**`],
    ['Snapshot tests', `[[toMatchSnapshot()]] **output ki tasveer** file me rakhta; agli baar **badla to fail.** Kaam ka jab output **bada aur badalta nahi**, par **bina soche update** karne se **bekaar.** Backend me **kam**, jyada **chhote explicit expect** behtar. (Frontend me pehle dekha.)`]],
  compare:{title:'Barabari ke matchers', head:['Matcher','Kab','Dhyan'], rows:[
    ['toBe','Number, string, boolean','Objects par nahi'],
    ['toEqual','Objects, arrays','undefined ignore'],
    ['toStrictEqual','Exact shape','Sakht (type, undefined)'],
    ['toMatchObject','API response ka hissa','Extra field chalega']]},
  before:[['jest-describe-it-expect-hooks','Test ka dhaancha.'],['custom-error-classes','Errors ki jaanch.']],
  after:[['jest-mocking-fn-mock-spyon','Mock ke matchers.'],['supertest-express-integration-tests','API response par matchers.']] },

'jest-mocking-fn-mock-spyon': {
  deep:[
    ['Test double ke naam', `Nakli cheezon ke **kai naam**: **Stub** (tay jawab deta), **Mock** (jawab + dekhta ki kaise bulaya), **Spy** (asli par nazar), **Fake** (halki asli: jaise memory DB). Jest me sab **[[jest.fn]]/[[spyOn]]** se. Naam se zyada **kaam samjho.**`],
    ['Dependency injection se aasaan', `Function ko **mailer argument me** do ([[signup(email, mailer)]]) to test me **seedha nakli** de sakte, [[jest.mock]] **ki jaroorat nahi.** **Code aasaan test hone laayak** banta, aur **magic kam.** Bade app me **DI** pasand.`]],
  compare:{title:'Mock safai ke teen tareeke', head:['Call','Kya mitata','Kab'], rows:[
    ['clearAllMocks','Calls ka record','Har test ke baad'],
    ['resetAllMocks','Record + tay jawab','Naya jawab tay karna ho'],
    ['restoreAllMocks','spyOn ke asli wapas','spyOn ke baad']]},
  before:[['jest-matchers-tobe-toequal-tothrow','toHaveBeenCalledWith.'],['promises','Promise aur mockResolvedValue.']],
  after:[['supertest-express-integration-tests','Asli app par request.'],['msw-mock-service-worker-network-level','Network par nakli.']] },

'supertest-express-integration-tests': {
  deep:[
    ['Supertest andar se kaise', `Supertest tumhari [[app]] ko **ek chhote server me lapet** kar **khali port (0)** par chalaata, request bhejta, **band** kar deta. Isliye **port ka takraav nahi** aur **tez.** Asli network ki jagah **sidhe loopback.**`],
    ['Auth wale tests', `Test me **token banana** ya **login route** se lena, phir **header** me. **Admin vs normal user** teeno **raste** ([[200, 401, 403]]) jaanchna. **Suraksha bug aksar yahin** pakde jaate, isliye **har protected route par** ye teeno.`]],
  compare:{title:'Kya jaancho', head:['Haalat','Status','Dhyan'], rows:[
    ['Sahi input','200/201','Body ka shape'],
    ['Galat input','400/422','Error message saaf'],
    ['Nahi mila','404','Message'],
    ['Bina login/haq','401/403','Secret leak nahi']]},
  before:[['express-error-handling-middleware','Error handler jo test hoga.'],['jest-mocking-fn-mock-spyon','Bahari seva nakli.']],
  after:[['test-database-sqlite-testcontainers','Asli DB ke saath test.'],['react-testing-library-render-screen-userevent','Ab frontend ka test.']] },

'react-testing-library-render-screen-userevent': {
  deep:[
    ['Backend developer ko RTL kyun', `Full-stack kaam me **frontend ka bhi test** aata. Aur **RTL ka falsafa (user-jaisa test)** backend ke **API test (bahar ka vyavhar)** se **milta.** **Dono me andar nahi, bahar se jaancho.**`],
    ['act() ki chetawani', `Kabhi **"not wrapped in act(...)"** warning aati jab **state update test ke baad** hota. RTL ke **findBy/waitFor/userEvent** ye **sambhalte.** Warning aaye to **await** bhoolna ya **async kaam ka intezaar** na karna dhoondho, **chhupao mat.**`]],
  compare:{title:'Query ke teen parivaar', head:['Query','Nahi mila to','Kab'], rows:[
    ['getBy','Error','Abhi dikhna chahiye'],
    ['queryBy','null','Nahi dikhna chahiye'],
    ['findBy','Intezaar, phir error','Async (data aayega)']]},
  before:[['rtl-philosophy-test-like-user','Falsafa detail me.'],['setup-vitest-jsdom','jsdom environment.']],
  after:[['msw-mock-service-worker-network-level','Network ko nakli karna.'],['vitest-jest-compatible-vite-native','Vitest me chalana.']] },
};
