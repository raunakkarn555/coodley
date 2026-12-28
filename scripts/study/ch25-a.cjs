// Stage 1.6 · Chapter c1-6-5 (React Native Overview) · topics 0-3
module.exports = [
{ i:0, slug:'what-is-react-native', icon:'phone', title:'What React Native is — native components driven by JavaScript',
  hook:`Socho ek **dubbing artist**: film ki asli shakal-surat (hero) wahi rehti, par **awaaz** kisi aur ki. React Native me bhi **asli native screen** (Android ka button, iPhone ka button) hota hai, aur use **chalaane wala dimaag JavaScript** hai. Ye **mobile website ka dabba (webview) nahi** — **asli native UI** hai. Tum **React hi likhte ho** (components, state, props), par screen par **real Android/iOS views** banti hain.`,
  points:[
    `**React Native (RN) kya hai:** ek **framework** jisse tum **JavaScript/TypeScript + React** me **Android aur iOS apps** banate ho. **Ek codebase, do platform.** Facebook (Meta) ne banaya, ab open source.`,
    `**"Native components" ka matlab:** tum [[<View>]] likhte ho to **Android par asli [[android.view.View]]** aur **iOS par asli [[UIView]]** ban jaata hai. Matlab **platform ka apna look, scroll physics, aur performance** — web jaisa nakli nahi.`,
    `**Webview ka farak:** **Cordova/Ionic jaise tools** app ke andar **ek chhota browser (webview)** chalate hain — **HTML/CSS** wahi, bas dabba mobile ka. **RN me browser/DOM hai hi nahi:** na [[div]], na [[span]], na CSS file. **Alag components** hain.`,
    `**Kaise chalta hai (seedhi tasveer):** (1) Tumhara **JS code** ek **JS engine** me chalta (**Hermes** — RN ka apna engine, **verify karo** version). (2) Wo bolta: "ek View banao, andar Text". (3) **Native side** ye **asli views** banata. (4) **Tap/scroll events** wapas JS ko jaate. **JS = dimaag, native = haath-pair.**`,
    `**Tumhare React skills kaam aate:** **components, props, state, hooks, context, useEffect** — sab **bilkul wahi.** Naya sirf **building blocks** (View/Text rather than div/p) aur **styling** (StyleSheet, na CSS).`,
    `**"Learn once, write anywhere":** RN ka naara — **nayi bhasha nahi, wahi React.** Web developer **kuch hafton me** pehla app bana leta. Par **mobile ki apni baatein** (permissions, app store, gestures, keyboard) **seekhni** padti.`,
    `**Kaun use karta hai:** bade apps jo RN use karte hain (jaise Meta ke apps, Shopify, Discord ke kuch hisse, Microsoft ke kuch apps — **verify karo** aaj ka list). Isse **bharosa** milta ki **production-grade** hai.`,
    `**Seema (limits):** (1) **Bahut heavy graphics/games**, (2) **bilkul naye platform feature** (jo RN me abhi nahi) — tab **native module** likhna pad sakta (Kotlin/Swift). (3) **App size** pure native se thoda bada. Aage "kab na chuno" topic me.`,
    `**Galtiyan:** (1) **RN ko "mobile website"** maanna. (2) **Web ke [[div]]/CSS** ki ummeed rakhna. (3) **Sirf JS jaanna kaafi** maanna — mobile concepts bhi seekho. (4) **Har library web wali chalegi** soch (DOM wali nahi chalti).`
  ],
  code:{demo:false, src:`// Sabse chhota React Native component (React jaisa hi!)
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);        // state — web wala hi useState

  return (
    <View style={styles.box}>                  {/* div ki jagah View */}
      <Text style={styles.text}>Tap count: {count}</Text>   {/* p/span ki jagah Text */}
      <Pressable style={styles.btn} onPress={() => setCount(count + 1)}>
        <Text style={styles.btnText}>Tap karo</Text>        {/* onClick ki jagah onPress */}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 20, marginBottom: 12 },
  btn: { backgroundColor: '#2563eb', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
});

// Web se farak: div -> View, p/span -> Text, onClick -> onPress, CSS file -> StyleSheet`, note:`Logic React jaisa hi hai (useState, JSX). Farak building blocks aur styling me hai. Ye ek snippet hai; chalane ke liye Expo project chahiye (aage ke topics).`},
  mistakes:[
    `**RN ko mobile website ya webview** samajhna. Ye **asli native views** banata hai; DOM aur [[div]] hain hi nahi — View/Text use karo.`,
    `**Web ki har library/CSS** chalegi maanna. DOM par tiki libraries RN me nahi chalti; RN-compatible alternative dhoondo.`],
  quiz:[
    {q:`React Native webview-based app se alag kaise hai?`, a:`Webview app me **ek browser dabba** chalta (HTML/CSS). RN me **asli native views** (Android View/iOS UIView) banti hain, JavaScript sirf unhe chalata. Isliye look, scroll aur performance native jaisi.`},
    {q:`Web React ke kaun se skills RN me seedhe kaam aate?`, a:`**Components, props, state, hooks (useState, useEffect), context** — sab wahi. Naya sirf building blocks (View/Text/Pressable) aur StyleSheet-based styling.`}],
  recap:`React Native = JavaScript + React se asli native Android/iOS apps. Webview nahi: View/Text se asli native views banti hain. JS engine (Hermes) logic chalata, native side screen. React skills seedhe kaam aate; building blocks aur styling naye. Heavy graphics aur naye platform features me limit.`,
  can:[`React Native kya hai aur webview app se kaise alag hai, bata sakte ho.`, `Ek simple RN component (View, Text, Pressable) padh aur samajh sakte ho.`]},

{ i:1, slug:'rn-vs-flutter-pwa-native', icon:'swap', title:'React Native vs Flutter vs PWA vs native — choosing for a product',
  hook:`Shaadi ke liye **ghar ka khaana** banwana ho to kya karoge? **Khud rasoi me jute** (pure native — sabse behtar par mehnga), **caterer bulao jo dono shehar sambhaale** (RN/Flutter — ek team, do jagah), ya **thela lagao jo bina dukaan ke bike** (PWA — website jaisa, install bhi ho jaaye). Koi **"sabse achha"** nahi; **product, budget, team** dekh kar chuno. Interview me bhi yehi sawal: **"kab kya, aur kyun?"**`,
  points:[
    `**4 raaste:** (1) **Pure native** — Android me **Kotlin**, iOS me **Swift**, **do alag codebase.** (2) **React Native** — **JS/TS + React**, ek codebase. (3) **Flutter** — **Dart** bhasha, Google ka, **apna rendering engine.** (4) **PWA** — **website jo app jaisi** install ho (service worker, manifest).`,
    `**Pure native:** **sabse achha performance, naye features turant, platform ka poora control.** Par **do team/do codebase**, **time aur paisa zyada.** Kab: **bahut heavy/graphics/AR, deep OS integration**, bade budget.`,
    `**React Native:** **ek codebase, JS/React team ka skill reuse**, **native jaisa look**, bada ecosystem (npm). Par **kabhi kabhi native module/bridge** ki zaroorat, **upgrade ki dikkat** kabhi. Kab: **zyadatar business apps** (e-commerce, social, fintech UI, delivery), **web team jo mobile jaana chahti.**`,
    `**Flutter:** **Dart** (naya seekhna), **sab kuch khud draw** karta (apna engine) — **pixel-consistent UI dono platform par**, achhi animation. Par **Dart ecosystem chhota**, **web developers ko naya**. Kab: **custom UI-heavy app**, team **Dart sikhne ko taiyaar.**`,
    `**PWA:** **sabse sasta/tez:** ek **website** jo **install** ho, **offline** (service worker), **push** (limits ke saath). **App Store ke bina** (link se). Par **device features me seema** (khaas kar **iOS par** — **verify karo** aaj ki sthiti), **store me dikhna** mushkil. Kab: **content/utility**, **chhota budget**, **web hi mukhya.**`,
    `**Faisle ke sawal:** (1) **Team ko kya aata?** (JS/React → RN; Kotlin+Swift → native; Dart → Flutter). (2) **Performance/graphics** kitna zaroori? (3) **Time-to-market** (jaldi → RN/Flutter/PWA). (4) **Budget/team size.** (5) **Device features** (camera, Bluetooth, background tasks)? (6) **Web + mobile code share** karna? (7) **App Store presence** chahiye?`,
    `**Hiring/ecosystem:** **JS/React developers bahut** (India me khaas) → **RN team banana aasaan.** Flutter/Dart pool chhota par badh raha (**verify karo**). **Native** developers (Kotlin/Swift) **achhe par mehnge.**`,
    `**Hybrid raasta:** kai companies **RN ya Flutter** se shuru, **jahan zaroori** wahan **native module.** Ya **PWA se shuru, baad me app.** **Ek hi galat faisla nahi** — par **badalna mehnga** (rewrite) — isliye **soch kar** chuno.`,
    `**Galtiyan:** (1) **"X sabse achha"** ka andha-vishwas (hype). (2) **Team ka skill** ignore. (3) **PWA se sab ho jaayega** soch (device features check na karna). (4) **Performance** bina naape faisla. (5) **Sirf abhi** dekhna, **2 saal baad** (scale, hiring) nahi.`
  ],
  code:{demo:false, src:`// Faisle ka ek simple dhaancha (andaza hai, rules nahi)

Team ko JS/React aata hai + business app (list, forms, payments UI)?
   -> React Native (ya Expo)

UI bahut custom/animated, team Dart seekhne ko taiyaar?
   -> Flutter

Heavy graphics / AR / deep OS features / bahut bada budget?
   -> Pure native (Kotlin + Swift)

Content ya utility, turant launch, store zaroori nahi, web mukhya?
   -> PWA

// Teen cheez hamesha poochho:
// 1) Team ka skill   2) Device features / performance   3) Time + budget

// Tulna (sankshep):
//            Codebase  Bhasha     Performance  Store  Device features
// Native      2        Kotlin/Swift  Sabse acha  Haan   Poore
// React Nat.  1        JS/TS        Bahut acha  Haan   Zyadatar (+native module)
// Flutter     1        Dart         Bahut acha  Haan   Zyadatar
// PWA         1        JS (web)     Theek       Seema  Seema`, note:`Ye sankshep guide hai, kadak niyam nahi. Har cheez product, team aur budget par nirbhar. Version aur platform support badalte rehte hain, verify karo.`},
  mistakes:[
    `**Hype ke peeche** ek tool "sabse achha" maan lena. **Team ka skill, device features aur budget** dekh kar chuno.`,
    `**PWA se sab ho jaayega** maanna. **Device features aur store presence** pehle check karo, khaas kar iOS par.`],
  quiz:[
    {q:`JS/React team ko business app mobile par laana hai. Kya chunoge aur kyun?`, a:`**React Native (Expo)** — **ek codebase**, **React skills reuse**, native jaisa look, bada ecosystem. Heavy graphics/deep OS integration na ho to ye achha fit hai.`},
    {q:`PWA kab theek hai aur uski seema kya hai?`, a:`**Content/utility app, chhota budget, turant launch, web mukhya** hone par. Seema: **device features** (khaas kar iOS), **app store presence** aur **background capabilities** kam.`}],
  recap:`Raaste: pure native, React Native, Flutter, PWA. Native = best performance par do codebase. RN = ek codebase, React skill reuse. Flutter = Dart, custom UI. PWA = sabse sasta par device/store seema. Team skill, device features, performance, time aur budget dekh kar chuno.`,
  can:[`Chaaron raaston ke fayde-nuksaan ek-ek line me bata sakte ho.`, `Kisi product ke liye reasoning ke saath tool chun sakte ho.`]},

{ i:2, slug:'expo-vs-bare-react-native', icon:'package', title:'Expo vs bare React Native workflow',
  hook:`Naya ghar banate waqt do raaste: **tayyar flat** (sab fitting, bijli, paani pehle se — bas rehna shuru) ya **khaali plot** (apni marzi se sab, par har cheez khud). **Expo** = tayyar flat: **tools, build service, ready libraries** — **jaldi shuru.** **Bare React Native** = khaali plot: **poora control, par setup khud.** Aaj ki salah aam taur par: **Expo se shuru karo** — jab zaroori ho tabhi bahar niklo.`,
  points:[
    `**Expo kya hai:** React Native ke upar bana **framework + toolchain + services.** **Setup aasaan**, **ready libraries** (camera, location, secure store...), **file-based routing (Expo Router)**, **EAS** (cloud build/submit service). **Official docs bhi Expo se shuru karne ko kehte** (**verify karo** aaj ki salah).`,
    `**Bare React Native (React Native CLI):** **sirf core RN**, tum **android/ios folders** (native projects) khud sambhaalte. **Poora control**, **kisi bhi native library** ka seedha use. Par **Android Studio/Xcode setup**, **native build errors** khud suljhaane.`,
    `**Expo Go app:** phone par **Expo Go** install karo, **QR scan** → **turant app dikhe** (bina build ke). **Bahut tez seekhna/test.** **Limit:** **custom native code** wali libraries Expo Go me nahi chalti.`,
    `**Development build (dev build):** apna **custom "Expo Go"** — jisme **tumhari chuni native libraries** shamil. **Jab Expo Go kam pade**, dev build use karo. **Expo ke andar hi rehkar** native flexibility.`,
    `**Config plugins aur prebuild:** Expo ka **prebuild** command **android/ios folders khud generate** karta tumhari **config (app.json)** se; **config plugins** native settings badalte **bina folder haath lagaye.** Isse **"managed"** me bhi **kaafi native control.** (Naam/flow badalte rehte — **verify karo.**)`,
    `**Purana "managed vs bare" ka matlab:** pehle Expo = **managed** (native folder nahi), jaane par **eject.** **Ab Expo me native folder bhi** (prebuild) — **line dhundhli.** Isliye **ab "Expo vs bare" ka asli sawal:** **kya mujhe Expo ke tools/services chahiye?** Aksar **haan.**`,
    `**Kab bare:** **bahut khaas native integration** jo **config plugin se na ho**, **purana existing native app** me RN jodna (brownfield), ya **tumhe poora build control** chahiye. Zyadatar naye projects **Expo se shuru** karke **kabhi bahar nahi nikalte.**`,
    `**Shuruaati salah:** (1) **[[npx create-expo-app]]** se shuru. (2) **Expo Go** se seekho. (3) **Native library chahiye** to **dev build.** (4) **Build/submit ke liye EAS.** Isse **setup ka dard sabse kam**, **seekhne ka phal sabse zyada.**`,
    `**Galtiyan:** (1) **"Expo = khilauna"** maanna (production apps bhi bante). (2) **Bina soche bare** se shuru (setup me hafte barbaad). (3) **Expo Go ki limit** na pata hona (native library crash). (4) **Purani jaankari** (eject wali) par bharosa.`
  ],
  code:{demo:false, src:`# Naya Expo project shuru karna (commands — version ke hisaab se badal sakte, verify karo)
npx create-expo-app@latest habit-app
cd habit-app
npx expo start          # QR code dikhega -> phone par Expo Go se scan karo

# Native library (jo Expo Go me nahi) chahiye? Dev build banao:
npx expo install expo-dev-client
npx expo run:android    # ya EAS se cloud build

# Expo ki ready libraries install karne ka tareeka (sahi version khud chunta)
npx expo install expo-secure-store expo-location

# app.json (config) — yahi se native settings banti
{
  "expo": {
    "name": "Habit App",
    "slug": "habit-app",
    "version": "1.0.0",
    "android": { "package": "com.example.habitapp" },
    "ios": { "bundleIdentifier": "com.example.habitapp" }
  }
}`, note:`Commands aur package ke naam versions ke saath badalte hain, verify karo. Mool baat: Expo se shuru karo, zarurat par dev build, build ke liye EAS.`},
  mistakes:[
    `**Bina soche bare RN** se shuru karna aur **hafte setup me** gawana. Naye projects ke liye aam taur par Expo behtar shuruaat hai.`,
    `**Expo Go ki limit** na jaanna: **custom native library** Expo Go me nahi chalti — dev build banao.`],
  quiz:[
    {q:`Expo Go aur development build me farak?`, a:`**Expo Go** ek tayyar app jisme sirf Expo ki chuni libraries; **QR scan karke turant test.** **Dev build** tumhara apna custom client jisme **apni native libraries** bhi shamil — jab Expo Go kam pade.`},
    {q:`Naye project ke liye Expo kyun?`, a:`**Setup aasaan**, ready libraries, Expo Router, **EAS se cloud build/submit**, aur prebuild/config plugins se **native control bhi** mil jaata. Bare tabhi jab bahut khaas native zaroorat ho.`}],
  recap:`Expo = RN ke upar framework, tools aur EAS services: jaldi shuru. Bare RN = poora native control par khud setup. Expo Go se turant test, limit par dev build. Prebuild aur config plugins se native control. Naye projects ke liye Expo se shuru; zarurat par hi bahar.`,
  can:[`Expo aur bare RN ka farak aur kab kaunsa, bata sakte ho.`, `Naya Expo project bana kar phone par chala sakte ho.`]},

{ i:3, slug:'rn-core-components', icon:'layers', title:'Core components — View, Text, Image, ScrollView, FlatList, Pressable',
  hook:`Mobile app **LEGO** jaisa hai — **chhote-chhote tukde** jodkar bada ghar. RN me ye tukde hain: **View** (dabba), **Text** (likhai), **Image** (tasveer), **ScrollView/FlatList** (sarakne wali list), **Pressable** (dabaane wala). **Web ke [[div]], [[p]], [[img]], [[button]]** ki jagah ye. Sabse zaroori seekh: **lambi list ke liye FlatList**, **ScrollView ke andar [[.map]] kabhi nahi** — warna app **atakti** hai.`,
  points:[
    `**View:** **dabba/container** — web ke [[div]] jaisa. Layout (flexbox) isi se. **Sab kuch View ke andar.** Khud text nahi dikhata.`,
    `**Text:** **likhai sirf Text ke andar.** **View ke andar seedha string** rakhoge to **error.** Text ke andar Text (nested) chalta — style inherit hoti.`,
    `**Image:** [[<Image source={{ uri: '...' }} />]] (net se) ya [[source={require('./a.png')}]] (local). **Net wali image ka width/height dena zaroori** (nahi to dikhegi nahi). Expo me behtar [[expo-image]] (caching) — **verify karo.**`,
    `**ScrollView:** **sab children ek saath render**, upar-neeche scroll. **Chhoti, fixed list** (settings page) ke liye theek. **Hazaaron items** par **sab ek saath banta** → **memory/slow.**`,
    `**FlatList:** **lambi list ka sahi tareeka.** **Sirf screen par dikhne wale items** render karta (**virtualization**), baaki **recycle.** Props: [[data]], [[renderItem]], [[keyExtractor]]. **List pe 100+ items → FlatList.** (Aur tez ke liye FlashList — **verify karo.**)`,
    `**ScrollView + .map ki galti:** **500 items map** karoge to **500 ke 500 ek saath** bante → **atakna, crash.** **FlatList** me sirf ~10-15 bante. **Yehi RN ki #1 performance galti.**`,
    `**Pressable:** **kuch bhi dabaane layak** banao — [[onPress]], [[onLongPress]], **pressed state** ([[({ pressed }) => ...]]) se style badlo. **Naya aur sahi choice** (purane [[TouchableOpacity]] ke upar). **Accessibility:** [[accessibilityRole]], [[accessibilityLabel]] do.`,
    `**Aur aam components:** [[TextInput]] (input), [[ActivityIndicator]] (spinner), [[Button]] (basic, kam customise), [[SafeAreaView]]/safe-area-context (notch/home bar se bachna), [[Modal]], [[Switch]]. **Platform-specific:** [[Platform.OS]].`,
    `**Keys aur render:** FlatList me **[[keyExtractor]]** **stable unique id** (index nahi agar list badalti ho) — web ke **list keys** jaisa hi.`,
    `**Galtiyan:** (1) **Text ke bahar string.** (2) **Net image me size na dena.** (3) **ScrollView me lambi list .map.** (4) **Safe area bhoolna** (notch ke neeche content). (5) **Pressable ko accessibility label na dena.** (6) **FlatList me heavy renderItem inline** (re-render) — [[React.memo]] + [[useCallback]] soch-samajh ke.`
  ],
  code:{demo:false, src:`import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';

const HABITS = [
  { id: '1', name: 'Subah 6 baje uthna', done: true },
  { id: '2', name: '30 min walk',        done: false },
  { id: '3', name: 'Paani 3 litre',      done: false },
];

function HabitRow({ habit, onToggle }) {
  return (
    <Pressable
      onPress={() => onToggle(habit.id)}
      accessibilityRole="button"
      accessibilityLabel={'Toggle ' + habit.name}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={habit.done ? styles.done : styles.name}>{habit.name}</Text>
    </Pressable>
  );
}

export default function HabitList({ onToggle }) {
  return (
    <View style={styles.screen}>
      <Image source={{ uri: 'https://example.com/logo.png' }} style={{ width: 64, height: 64 }} />
      {/* LAMBI list = FlatList (sirf dikhne wale items bante) */}
      <FlatList
        data={HABITS}
        keyExtractor={(h) => h.id}
        renderItem={({ item }) => <HabitRow habit={item} onToggle={onToggle} />}
      />
      {/* GALAT: <ScrollView>{HABITS.map(...)}</ScrollView> — hazaaron items par atakega */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  row: { paddingVertical: 14, borderBottomWidth: 1, borderColor: '#e5e7eb' },
  pressed: { opacity: 0.6 },
  name: { fontSize: 16 },
  done: { fontSize: 16, textDecorationLine: 'line-through', color: '#9ca3af' },
});`, note:`Lambi list ke liye FlatList, chhoti fixed list ke liye ScrollView. Net image ko size do. Pressable me accessibility label do. Image URL sirf udaharan hai.`},
  mistakes:[
    `**ScrollView ke andar lambi list ko [[.map]]** karna. Sab items ek saath bante aur app atakti hai; **FlatList** use karo.`,
    `**Text ke bahar seedha string** rakhna ya **net Image me width/height na dena**. String hamesha Text me; image ko size do.`],
  quiz:[
    {q:`FlatList aur ScrollView me farak, aur kab kaunsa?`, a:`**ScrollView** sab children ek saath render karta — **chhoti fixed list** ke liye. **FlatList** sirf dikhne wale items render karta (**virtualization**) — **lambi list** ke liye. Hazaaron items ScrollView me map karna atakne ki wajah.`},
    {q:`RN me text dikhane ke niyam?`, a:`Likhai **hamesha Text component ke andar** honi chahiye; View me seedha string error deta hai. Text ke andar nested Text chalta aur style inherit hoti.`}],
  recap:`View = dabba, Text = likhai, Image = tasveer (net image me size zaroori), Pressable = dabaane layak (accessibility label do). ScrollView chhoti list ke liye, lambi list ke liye FlatList (virtualization). ScrollView me map RN ki sabse aam performance galti. Safe area na bhoolo.`,
  can:[`Sahi core component chun kar ek simple screen bana sakte ho.`, `FlatList kyun aur ScrollView me map ki galti kyun, samjha sakte ho.`]},
];
