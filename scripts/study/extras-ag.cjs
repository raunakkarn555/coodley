// Extra depth for Stage 1.6 · Chapter 5 (React Native Overview) · topics 0-12 (keyed by slug)
module.exports = {
'what-is-react-native': {
  deep:[
    ['"Learn once, write anywhere" ka sach', `RN ka vaada **"ek baar seekho, kahin bhi likho"** hai — **"ek baar likho, kahin bhi chalao"** nahi. Matlab **React ka soch-vichar** wahi, par **platform ki baatein** (permissions, gestures, store) alag seekhni padti. **Kuch code share** hota (logic, hooks), par **UI aur native feature** thoda alag. Ye ummeed sahi rakho to nirash nahi hoge.`],
    ['Native views kaise banti hain', `Tum [[View]] likhte ho, RN **native side par asli view** banata. Isliye **scroll physics, keyboard, accessibility** asli platform ke jaise. **Web ka DOM** yahan **nahi**, isliye DOM par tiki libraries (jaise jQuery, kai chart libs) **seedhe nahi chalti** — RN-compatible dhundhni padti.`]],
  compare:{title:'Webview app vs React Native', head:['Pehlu','Webview (Cordova/Ionic)','React Native'], rows:[
    ['UI kaise banti','Browser dabba (HTML/CSS)','Asli native views'],
    ['Look/feel','Web jaisa, native nakal','Platform jaisa'],
    ['Performance','Browser par nirbhar','Aam taur par behtar'],
    ['Web code reuse','Zyada','Logic hi, UI nahi']]},
  before:[['why-react','React ki neev wahi, RN me chalti hai.'],['usestate','State ka wahi mool vichaar.']],
  after:[['rn-vs-flutter-pwa-native','RN kab chuno, kab nahi.'],['rn-core-components','View/Text jaise building blocks.']] },

'rn-vs-flutter-pwa-native': {
  deep:[
    ['"Sabse achha" ki jagah "sabse fit"', `Hype ke peeche mat bhaago. **Team ka skill, performance zaroorat, device features, time aur budget** — ye chaar cheez faisla karti. **Ek tool sab jagah jeetta nahi.** Interview me bhi **"kyun"** zyada maayne rakhta, "kaun sa" kam.`],
    ['Badalna mehnga padta hai', `Galat tool chun liya to baad me **rewrite** pada. Isliye shuru me **thoda soch kar** chuno, par **sochte-sochte atko mat.** Aksar **chhota prototype** dono tarah se banakar dekhna sasta sauda hota.`]],
  compare:{title:'Chaar raaste ek nazar me', head:['Pehlu','Pure native','React Native','Flutter','PWA'], rows:[
    ['Codebase','2','1','1','1'],
    ['Bhasha','Kotlin/Swift','JS/TS','Dart','JS (web)'],
    ['Performance','Sabse achha','Bahut achha','Bahut achha','Theek'],
    ['Device features','Poore','Zyadatar','Zyadatar','Seema'],
    ['Store presence','Haan','Haan','Haan','Seema']]},
  before:[['what-is-react-native','Pehle RN kya hai, wo samjho.'],['mobile-first-responsive-design','Responsive web (PWA) ki neev.']],
  after:[['expo-vs-bare-react-native','RN chuna to Expo ya bare?'],['interview-when-not-react-native','Interview: RN kab nahi.']] },

'expo-vs-bare-react-native': {
  deep:[
    ['Expo ek khilauna nahi hai', `Kuch log Expo ko **"sirf seekhne wala"** maante. Aaj **production apps** Expo se bante. **Prebuild aur config plugins** se **native control** bhi milta. Isliye **"managed vs bare"** wali purani line **dhundhli** ho gayi; asli sawal hai ki **tumhe Expo ke tools aur services chahiye ya nahi.**`],
    ['Expo Go ki seema pehle jaano', `**Expo Go** me sirf **Expo ki chuni libraries** hoti. Tumne koi **custom native library** jodi aur app **crash** hui to ghabrao mat — **development build** banao. Ye **pehle se pata ho** to ghanton ka time bachta.`]],
  compare:{title:'Expo vs bare React Native', head:['Pehlu','Expo','Bare RN'], rows:[
    ['Setup','Aasaan, tez','Android Studio/Xcode khud'],
    ['Native control','Prebuild/config plugins se','Seedha poora'],
    ['Build','EAS cloud (Mac ke bina iOS)','Local ya apni CI'],
    ['Kab','Zyadatar naye projects','Khaas native / brownfield']]},
  before:[['rn-vs-flutter-pwa-native','Pehle faisla: RN chunna bhi hai ya nahi.'],['vite','Build tool ka vichaar, web me Vite ki tarah.']],
  after:[['rn-core-components','Project chalu, ab building blocks.'],['rn-build-run-eas','Build aur EAS ki detail.']] },

'rn-core-components': {
  deep:[
    ['FlatList kaam kaise karta hai', `FlatList **sirf screen par dikhne wale items** (aur thode aas-paas ke) banata, baaki **recycle** karta. Isse **memory aur render** dono bachte. **ScrollView** sab ek saath banata, isliye **lambi list me atakta.** Ye RN ki **#1 performance seekh** hai.`],
    ['Pressable aur accessibility', `**Pressable** kuch bhi dabaane layak bana deta. Sath me **accessibilityRole aur accessibilityLabel** do taaki **screen reader** (TalkBack/VoiceOver) wala user bhi samjhe. Web ke **aria** wale seekh yahan bhi kaam aate.`]],
  compare:{title:'Web element vs RN component', head:['Web','React Native','Dhyan rahe'], rows:[
    ['div','View','Container, flex default'],
    ['p / span','Text','Likhai sirf Text me'],
    ['img','Image','Net image ko size do'],
    ['button / onClick','Pressable / onPress','Accessibility label do'],
    ['overflow scroll list','FlatList','Lambi list ke liye']]},
  before:[['expo-vs-bare-react-native','Project taiyaar, ab screen banao.'],['list-rendering-keys','Web me list aur keys ka wahi idea.']],
  after:[['rn-stylesheet-flexbox','In components ko style kaise karein.'],['rn-navigation','Screens ke beech jaana.']] },

'rn-stylesheet-flexbox': {
  deep:[
    ['Flexbox wahi, bas direction ulta', `Web me **default row**, RN me **default column.** Baaki **justifyContent, alignItems, flex, gap** sab wahi. Agar tum **flexbox-mental-model** achhe se samajh chuke ho to RN layout **aadha seekha hua** hai — bas **main axis** ka khayal rakho.`],
    ['Cascade nahi hai', `RN me **CSS jaisa cascade aur selectors nahi.** Style **har component par seedha** lagti. Isliye **theme/rang tokens** ek jagah rakho aur **style arrays** se jodo. Ye **simple** hai par **dohrav** ho sakta — chhote **reusable components** banao.`]],
  compare:{title:'Web CSS vs RN StyleSheet', head:['Pehlu','Web CSS','RN StyleSheet'], rows:[
    ['Likhne ka tareeka','CSS file / class','JS object, camelCase'],
    ['Default flex direction','row','column'],
    ['Units','px, rem, %','Number (dp), %'],
    ['Cascade/selectors','Haan','Nahi'],
    ['Hover/media query','Haan','Nahi (JS/Pressable)']]},
  before:[['flexbox-mental-model','Flexbox ka mool wahi, yahan bhi.'],['rn-core-components','Pehle building blocks, phir style.']],
  after:[['rn-navigation','Screens ko jodna.'],['tailwind-css','Utility styling ka vichaar (NativeWind se bhi).']] },

'rn-navigation': {
  deep:[
    ['Navigation stack ek thaali ki dher', `Har nayi screen **upar rakhi jaati**, back par **hata di jaati.** Neeche wali screen **zinda** rehti (unmount nahi). Isliye **data ko screens ke beech** soch kar rakho aur **focus par refresh** zaroorat ho to [[useFocusEffect]] jaisa hook.`],
    ['Param me poora data mat bhejo', `Detail screen ko sirf **id** do aur wahan **fetch/cache** se data lo. **Poora object bhejne** par wo **stale** ho jaata aur URL/deep link me **fit nahi** hota. Web ke **URL param** wala hi usool.`]],
  compare:{title:'Navigator ke prakaar', head:['Navigator','Kab','Udaaharan'], rows:[
    ['Stack','List se detail, aage-peeche','Habit list se Habit detail'],
    ['Bottom tabs','Top-level sections','Home, Stats, Profile'],
    ['Drawer','Bahut sections, side menu','Settings, Help, About']]},
  before:[['rn-stylesheet-flexbox','Layout ke baad screens jodo.'],['react-router-basics','Web routing ka mool idea.']],
  after:[['rn-platform-apis','Screens ho gayi, ab device features.'],['nextjs-file-routing','File-based routing, Expo Router jaisa.']] },

'rn-platform-apis': {
  deep:[
    ['Permission: pehle wajah, phir dialog', `System ka **dialog ek hi baar** aata; **mana** kar diya to dobara poochna mushkil (kai baar sirf Settings se). Isliye **pehle apni screen par wajah** batao ("QR scan ke liye camera"), phir **jab user tap kare** tab maango. Isse **"haan" ka dar** badhta.`],
    ['Secret ka ghar alag', `**Token/password** ke liye **secure store** (Keychain/Keystore). **AsyncStorage** me rakhna web me **localStorage me token** rakhne jaisi galti. **Chhota, kam sensitive** data (theme) AsyncStorage me theek.`]],
  compare:{title:'Local notification vs Push notification', head:['Pehlu','Local','Push'], rows:[
    ['Kaun bhejta','App khud schedule karta','Server'],
    ['Zaroorat','Sirf permission','Device token + server'],
    ['Udaaharan','Daily habit reminder','Naya offer / chat message'],
    ['Aasaani','Aasaan','Zyada setup']]},
  before:[['rn-navigation','Screens taiyaar, ab device features.'],['localstorage','Web storage aur uski seema ka idea.']],
  after:[['rn-state-data-offline','Data aur offline storage.'],['cookies','Web me session/token ki baat.']] },

'rn-state-data-offline': {
  deep:[
    ['Server state aur UI state alag rakho', `**Server ka data** (list, profile) **React Query** me; **screen ka chhota state** useState me. Server data ko **useState me copy** karoge to **sync bigdega.** Ye **web jaisa hi** usool hai — dekho **server-vs-client-state.**`],
    ['Offline-first chhote me bhi kaam aata', `Pura sync engine zaroori nahi. Bas **pichhla data cache** se turant dikhao, **peeche refetch** karo, aur **net na ho** to saaf message. Ye **chhota badlav** app ko **bharosemand** banata, khaas kar **kamzor network** me.`]],
  compare:{title:'AsyncStorage vs SQLite vs Secure store', head:['Pehlu','AsyncStorage','SQLite','Secure store'], rows:[
    ['Kis liye','Chhote key-value','Bada/relational data','Token/secrets'],
    ['Query','Nahi','Haan (SQL)','Nahi'],
    ['Encrypted','Nahi','Nahi (alag se)','Haan'],
    ['Web jaisa','localStorage','IndexedDB','—']]},
  before:[['rn-platform-apis','Secure store ka idea yahin se.'],['tanstack-query','React Query ka mool.']],
  after:[['rn-build-run-eas','Data wala app build aur test karo.'],['server-vs-client-state','Server aur UI state ka farak gehra.']] },

'rn-build-run-eas': {
  deep:[
    ['Debug me performance mat naapo', `**Debug build dheema** hota (dev tools, unoptimized). **Release/preview build** me **Hermes bytecode** aur optimization se **asli speed** dikhti. Web me **production build** par Lighthouse chalane jaisa hi.`],
    ['Low-end phone ek sachcha aaina', `India me **bahut users 2-3GB RAM wale purane Android** par hain. Wahan **jank, bada startup, memory crash** pakde jaate. **Ek sasta phone** rakho test ke liye — **flagship** par sab achha lagta hai, jo **dhokha** hai.`]],
  compare:{title:'EAS build profiles', head:['Profile','Kiske liye','Output'], rows:[
    ['development','Developers (dev client)','Debuggable build'],
    ['preview','Testers/dost','Shareable APK / internal link'],
    ['production','Store release','AAB / IPA']]},
  before:[['rn-state-data-offline','App ban gaya, ab chalao.'],['performance-api','Performance naapne ka web wala idea.']],
  after:[['rn-publish-play-app-store','Build ke baad store me.'],['build-lighthouse-50-to-90','Performance sudhaar ka web version.']] },

'rn-publish-play-app-store': {
  deep:[
    ['Review se pehle taiyaari', `**Privacy policy URL, honest permission text, asli screenshots, data disclosure** — ye pehle se rakho. **Apple** manual review me inhe dekhta. **Aakhri din** submit karoge to ek reject hone par **sab atak** jaata. Ek hafta pehle bhejna samajhdaari.`],
    ['Staged rollout ek suraksha-jaal', `**Seedha 100%** karna jokhim hai. **10% → 50% → 100%**, har step par **crash reports** dekho. **Bug mila to roko.** Isse **bade nuksaan** se bachav hota.`]],
  compare:{title:'Google Play vs Apple App Store', head:['Pehlu','Google Play','Apple App Store'], rows:[
    ['Account fee','Ek baar (lagbhag $25) — verify karo','Saalana (lagbhag $99) — verify karo'],
    ['Build file','AAB','IPA'],
    ['Beta','Internal/closed/open testing','TestFlight'],
    ['Review','Zyadatar automated, kabhi manual','Manual, aam taur par 1-2 din — verify karo']]},
  before:[['rn-build-run-eas','Release build yahin se.'],['semantic-versioning','Version numbering ka mool.']],
  after:[['build-expo-habit-expense-tracker','Ab poora app banao.'],['tests-in-ci','Release se pehle tests aur CI.']] },

'build-expo-habit-expense-tracker': {
  deep:[
    ['Logic ko UI se alag rakho', `Streak ya total ka hisaab **pure functions** me rakho — UI se bahar. Isse **unit test aasaan** aur **bug kam.** Component sirf **dikhaye**, **sochne ka kaam** helper karein. Ye **web wale React** me bhi **sabse achhi aadat** hai.`],
    ['Resume ke liye kya dikhao', `**README me screenshots/GIF**, **kaise chalayein**, **kya seekha**, aur **preview APK ka link.** Recruiter **bhaari code** nahi padhta; **chalta hua app aur saaf README** pehle dekhta.`]],
  compare:{title:'Habit tracker vs Expense tracker', head:['Pehlu','Habit tracker','Expense tracker'], rows:[
    ['Mukhya data','Habit + roz ke tick','Amount, category, date'],
    ['Khaas logic','Streak (date logic)','Total, category summary'],
    ['Bonus','Daily reminder (local notification)','Mahine ka filter'],
    ['Risk','Timezone/din badalna','Paise ka formatting']]},
  before:[['rn-publish-play-app-store','Seekha hua sab jodo.'],['build-notes-crud-app','Web me CRUD app ka anubhav.']],
  after:[['interview-rn-how-it-works-bridge-new-architecture','Interview: RN under the hood.'],['interview-when-not-react-native','Interview: RN kab nahi.']] },

'interview-rn-how-it-works-bridge-new-architecture': {
  deep:[
    ['Naam nahi, kaam batao', `**JSI, Fabric, TurboModules, Codegen** ratne se kuch nahi — **har ek ka kaam** ek line me batao. **JSI = seedha jod, Fabric = naya renderer, TurboModules = lazy native modules, Codegen = type-safety.** Interviewer ko **samajh** dikhni chahiye.`],
    ['Unsure ho to imaandaar raho', `Default status aur versions **badalte rehte.** "**Mere jaankari ke hisaab se default hai, exact version main docs se verify karta**" bolna **kamzori nahi**, **parakh** ki nishani hai. **Confident jhooth** sabse bura asar daalta.`]],
  compare:{title:'Purana bridge vs Naya architecture', head:['Pehlu','Purana bridge','Naya architecture'], rows:[
    ['JS-native jod','Async JSON messages','JSI (seedha)'],
    ['Rendering','Purana renderer','Fabric'],
    ['Native modules','Startup par load','TurboModules (lazy)'],
    ['Types','Kam','Codegen']]},
  before:[['build-expo-habit-expense-tracker','Project banane ke baad under the hood.'],['reconciliation','React ka render model, RN ke neeche wahi.']],
  after:[['interview-when-not-react-native','Agla sawal: RN kab nahi.'],['react-performance','Performance ka mool.']] },

'interview-when-not-react-native': {
  deep:[
    ['"Kab nahi" bolna kamzori nahi', `Jo sirf **"RN sabse achha"** bole wo **hype** me. Jo **red flags** (heavy graphics, gehra OS integration, native polish) **aur vikalp** bhi bataye wo **soch-samajh** wala lagta. **Balanced** jawab interview me **bharosa** banata.`],
    ['Saboot se bolo, shikayat se nahi', `**"RN slow hai"** akela jawab **kamzor** hai. **Kaun sa kaam** (heavy animation, 3D) **kyun** mushkil — ye batao. Aur **purani shikayatein** (bridge-era) **naye architecture** ke baad badli ho sakti, ye **verify karo.**`]],
  compare:{title:'Kab RN, kab kuch aur', head:['Halat','Behtar chunav','Wajah'], rows:[
    ['Standard UI business app, JS team','React Native','Ek codebase, skill reuse'],
    ['Game / AR / 3D','Native ya game engine','Custom rendering, FPS'],
    ['Gehra OS/hardware kaam','Native','Bahut native modules'],
    ['Sirf content/utility','PWA / web','Store zaroori nahi, sasta']]},
  before:[['interview-rn-how-it-works-bridge-new-architecture','Pehle under the hood.'],['rn-vs-flutter-pwa-native','Chaaron raaston ka tulna.']],
  after:[['what-is-nodejs-v8-libuv','Frontend poora; ab Backend shuru, Node.js se.']] },
};
