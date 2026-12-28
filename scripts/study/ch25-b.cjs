// Stage 1.6 · Chapter c1-6-5 (React Native Overview) · topics 4-6
module.exports = [
{ i:4, slug:'rn-stylesheet-flexbox', icon:'flex', title:'Styling with StyleSheet and Flexbox — differences from web CSS',
  hook:`Web par tum **CSS file** likhte ho aur browser use samajhta. RN me **CSS hai hi nahi** — style ek **JavaScript object** hai, jaise **"ghar ka naksha dictionary me likha."** Par khushkhabri: **Flexbox wahi** (jo tum seekh chuke), bas **do chhote farak** — **default direction column hai** (row nahi) aur **units pixel nahi, density-independent points** hain. Ye **farak** yaad kar liye to layout aasaan.`,
  points:[
    `**StyleSheet.create:** styles ka **JS object** — [[const styles = StyleSheet.create({ box: { padding: 16 } })]]. **camelCase** naam ([[backgroundColor]], na [[background-color]]). Value **number** (unit nahi) ya **string** ('#fff', '50%').`,
    `**CSS se farak (yaad rakhne layak):** (1) **Cascade nahi** — style **inherit nahi** hoti (sirf **Text ke andar Text** me kuch), **selectors nahi.** (2) **Class nahi**, **style prop** se. (3) **Shorthand kam** ([[margin: 10]] chalta par [[border: '1px solid red']] nahi — [[borderWidth]], [[borderColor]] alag). (4) **Units nahi** — number = **dp/pt.** (5) **Pseudo-classes/media queries nahi** (hover, :focus) — **Pressable pressed state** aur **JS** se.`,
    `**Flexbox default farak:** **[[flexDirection]] default = [[column]]** (web me row). Matlab children **upar se neeche** ek ke neeche ek. **Row chahiye to** [[flexDirection: 'row']] likho. **Har View by default flex container** hai (display flex likhna nahi).`,
    `**Wahi puraane dost:** [[justifyContent]] (**main axis**), [[alignItems]] (**cross axis**), [[flex]], [[flexWrap]], [[gap]] (naya RN me chalta — **verify karo** version), [[alignSelf]]. **Flexbox ka mental model** wahi: main axis aur cross axis.`,
    `**flex: 1 ka matlab:** **bachi hui poori jagah le lo.** **Screen ka root View** aksar [[flex: 1]] — nahi to **height zero** reh sakti. **Do bacche flex 1 aur flex 2** = **1:2 ka hissa.** **Sabse zyada kaam aane wali property.**`,
    `**Size aur jagah:** [[width]]/[[height]] number ya **percent**; [[position]] **default relative** (absolute available, [[top/left]] se); **[[Dimensions]]/[[useWindowDimensions]]** se screen size; **[[aspectRatio]]** images/cards ke liye. **Fixed pixel** ki jagah **flex + percent** — alag screen sizes ke liye.`,
    `**Platform farak:** [[Platform.select({ ios: {...}, android: {...} })]] se alag style. **Shadow:** iOS me [[shadowColor, shadowOpacity...]], Android me [[elevation]] — **dono alag.** **Font:** system font alag dikhta.`,
    `**Style ko jodna:** array — [[style]] me **array** do (jaise btn, active wala, props wala) — **baad wala jeet.** **Conditional style** aise. (Tailwind jaisa **NativeWind** bhi hai — **verify karo.**)`,
    `**Theme/dark mode:** [[useColorScheme()]] se pata karo; **rang tokens** ek jagah. **Web wali CSS variables nahi** — JS theme object ya context.`,
    `**Galtiyan:** (1) **Web jaisa row maan lena** (children neeche aa gaye). (2) **Root par flex: 1 bhoolna.** (3) **CSS string/shorthand** likhna ([[border: '1px solid']]). (4) **Fixed width** sab phone par (chhote screen par toot gaya). (5) **iOS shadow Android par** ki ummeed. (6) **Safe area** ignore.`
  ],
  code:{demo:false, src:`import { View, Text, StyleSheet, useWindowDimensions, Platform } from 'react-native';

export default function ProfileCard() {
  const { width } = useWindowDimensions();      // screen ki chaudai

  return (
    <View style={styles.screen}>                 {/* root: flex 1 zaroori */}
      <View style={styles.card}>
        {/* column default: avatar upar, naam neeche */}
        <View style={styles.avatar} />
        <Text style={styles.name}>Raunak</Text>

        {/* row chahiye to flexDirection: 'row' */}
        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.num}>12</Text><Text>Streak</Text></View>
          <View style={styles.stat}><Text style={styles.num}>48</Text><Text>Habits</Text></View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6' },
  card: {
    width: '90%', maxWidth: 360, padding: 20, borderRadius: 16, backgroundColor: '#fff',
    alignItems: 'center',
    // shadow: iOS aur Android alag
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
      android: { elevation: 4 },
    }),
  },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#c7d2fe' },
  name: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  statsRow: { flexDirection: 'row', gap: 24, marginTop: 16 },   // gap: version verify karo
  stat: { alignItems: 'center' },
  num: { fontSize: 18, fontWeight: '700' },
});`, note:`RN me CSS nahi, JS object styles hain. Flexbox wahi par default direction column hai. Root par flex: 1 do. Shadow iOS aur Android par alag hota hai. gap property version ke hisaab se verify karo.`},
  mistakes:[
    `**Web jaisa row** maan lena. RN me **flexDirection default column** hai; row ke liye saaf likho.`,
    `**Root View par [[flex: 1]] bhoolna** aur **CSS-style shorthand** ([[border: '1px solid red']]) likhna. [[borderWidth]] aur [[borderColor]] alag do.`],
  quiz:[
    {q:`RN styling web CSS se kin 3 baaton me alag hai?`, a:`(1) **JS object** (StyleSheet), camelCase, **cascade/selectors nahi.** (2) **Default flexDirection column**, units nahi (dp). (3) **Hover/media query nahi**; Pressable state aur JS se; shadow iOS/Android alag.`},
    {q:`flex: 1 kya karta hai aur root par kyun?`, a:`**Bachi hui poori jagah** le leta hai. Root View par na ho to uski **height zero** ho sakti aur screen khaali dikhe. Do bacche flex 1 aur 2 = 1:2 hissa.`}],
  recap:`RN me CSS nahi: StyleSheet ka JS object, camelCase, bina cascade. Flexbox wahi par default direction column. Root par flex: 1. Units dp/pt, percent chalta. Shadow iOS (shadow props) aur Android (elevation) alag. Platform.select, useWindowDimensions aur useColorScheme kaam ke.`,
  can:[`RN aur web CSS ke mukhya farak bata sakte ho.`, `Flexbox se ek simple responsive card layout bana sakte ho.`]},

{ i:5, slug:'rn-navigation', icon:'map', title:'Navigation with React Navigation or Expo Router',
  hook:`Mobile app me **screens ek ke upar ek** rakhi **thaali ki dher** jaisi hoti hain — nayi screen **upar rakhi**, back dabaya to **upar wali hata di.** Web me **URL** badalta tha; app me **navigation stack** hota hai. Do bade tareeke: **React Navigation** (code me screens jodo) aur **Expo Router** (**file-based**, Next.js jaisa — file banao, screen ban gayi). **Stack, tabs, drawer** — bas ye teen patterns zyadatar apps ke liye kaafi.`,
  points:[
    `**Web se farak:** web me **page = URL**, browser history. App me **screen = component**, **navigation state** (stack) app sambhaalta. **Back button/gesture** stack se pop karta.`,
    `**Stack navigator:** **screens ki dher** — [[navigate('Detail')]] se upar, back se hata. **Sabse aam pattern** (list → detail). Header aur back button **auto.**`,
    `**Tab navigator:** **neeche tabs** (Home, Search, Profile) — **top-level sections** ke beech palatna. **Har tab ka apna stack** ho sakta (nested).`,
    `**Drawer navigator:** **side se khulne wala menu.** Kam use (tabs zyada aam), **bahut sections** wale apps me.`,
    `**React Navigation:** **sabse puraana/sabse aam** library. **[[NavigationContainer]]** me **navigators** ([[createNativeStackNavigator]], [[createBottomTabNavigator]]) **code me** declare. **Screen ko data:** [[navigation.navigate('Detail', { id: 5 })]], aur wahan [[route.params.id]]. **TypeScript** ke saath **param types** zaroori.`,
    `**Expo Router:** **file-based routing** (Next.js jaisa) — [[app/index.tsx]] home, [[app/habit/[id].tsx]] dynamic screen, [[app/(tabs)/_layout.tsx]] tabs. **Link:** [[<Link href="/habit/5">]], code se [[router.push('/habit/5')]]. **Deep links aur typed routes** milte (**verify karo**). **Neeche React Navigation hi** chalta.`,
    `**Kaun sa chuno:** **naya Expo project → Expo Router** (kam boilerplate, deep link free). **Bare ya purane code, ya bahut custom navigation** → React Navigation seedha. Dono **same concepts** — ek seekha to doosra aasaan.`,
    `**Deep linking:** **URL se app ki khaas screen kholna** ([[myapp://habit/5]] ya https link). **Notifications se screen kholne**, sharing me kaam aata. Expo Router me **file path hi route** → aasaan.`,
    `**Auth flow:** **login/signed-in screens alag group** — user logged-in na ho to **login stack**, ho to **app tabs.** **Protected routes** ka mobile roop. (Web ke **protected-routes** jaisa idea.)`,
    `**Galtiyan:** (1) **Navigation state ko apna state** se mix. (2) **Poora data param me** bhejna (sirf **id** bhejo, data wahan fetch). (3) **Back behavior** na sochna (login ke baad back se login par aana). (4) **TypeScript param types** na likhna. (5) **Har screen unmount/mount** maan lena (stack me screen **zinda** rehti — [[useFocusEffect]] soch-samajh).`
  ],
  code:{demo:false, src:`// ---------- Expo Router (file-based) ----------
// app/
//   _layout.tsx          -> root layout (Stack)
//   (tabs)/
//     _layout.tsx        -> bottom tabs
//     index.tsx          -> Home tab
//     profile.tsx        -> Profile tab
//   habit/[id].tsx       -> dynamic screen: /habit/5

// app/(tabs)/index.tsx
import { Link, router } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

export default function Home() {
  return (
    <View>
      <Link href="/habit/5">Habit 5 kholo</Link>
      <Pressable onPress={() => router.push('/habit/7')}>
        <Text>Code se kholo</Text>
      </Pressable>
    </View>
  );
}

// app/habit/[id].tsx
import { useLocalSearchParams } from 'expo-router';
export default function HabitDetail() {
  const { id } = useLocalSearchParams();     // URL param
  return <Text>Habit id: {id}</Text>;         // data yahan fetch karo, param me poora data mat bhejo
}

// ---------- React Navigation (code me) — sankshep ----------
// const Stack = createNativeStackNavigator();
// <NavigationContainer>
//   <Stack.Navigator>
//     <Stack.Screen name="Home" component={Home} />
//     <Stack.Screen name="Detail" component={Detail} />
//   </Stack.Navigator>
// </NavigationContainer>
// navigation.navigate('Detail', { id: 5 });   route.params.id`, note:`Expo Router file-based hai; React Navigation code-based. Concepts same: stack, tabs, params. API naam versions ke saath badalte hain, verify karo.`},
  mistakes:[
    `**Poora object param me** bhejna. Sirf **id** bhejo aur detail screen par fetch/cache se lo; warna stale aur bhaari.`,
    `**Auth ke baad back behavior** na sochna. Login ke baad back dabane par login screen na aaye — auth group alag rakho aur replace karo.`],
  quiz:[
    {q:`Stack, tab aur drawer navigator kab?`, a:`**Stack** — list se detail jaisa aage-peeche. **Tabs** — neeche top-level sections. **Drawer** — side menu, bahut sections par. Aksar tabs ke andar har tab ka apna stack.`},
    {q:`Expo Router aur React Navigation me kaun, kab?`, a:`**Naya Expo project** → Expo Router (file-based, kam boilerplate, deep link aasaan). **Purana/bare ya bahut custom** → React Navigation. Neeche concepts same; Expo Router bhi React Navigation par bana hai.`}],
  recap:`App me screens ek stack me; web URL ki jagah navigation state. Stack (aage-peeche), tabs (sections), drawer (side menu). React Navigation code-based; Expo Router file-based, Next.js jaisa. Params me sirf id bhejo. Deep linking aur auth flow alag group me.`,
  can:[`Stack aur tabs ke saath multi-screen app ka dhaancha bana sakte ho.`, `Expo Router me dynamic route aur param padh sakte ho.`]},

{ i:6, slug:'rn-platform-apis', icon:'lock', title:'Platform APIs — camera, location, notifications, secure storage',
  hook:`Kisi ke ghar jaake **almaari kholne se pehle poochte ho**, "kya main khol sakta hoon?" Phone me bhi **camera, location, notification** jaise features ke liye **user se permission** maangni padti hai. **Galat waqt par maangi** ("app khulte hi 5 permission") to user **mana kar dega** aur wapas nahi aayega. Seekh: **sahi waqt, sahi wajah ke saath maango**, aur **password/token kabhi AsyncStorage me nahi — secure storage me.**`,
  points:[
    `**Platform APIs kya:** wo **phone ke hardware/OS features** jo web me nahi ya seemit — **camera, location (GPS), notifications, contacts, biometrics (fingerprint/face), secure storage, haptics, file system.** RN me ye **libraries** se milte (Expo me ready modules).`,
    `**Expo ke modules (udaharan):** **[[expo-camera]]**, **[[expo-location]]**, **[[expo-notifications]]**, **[[expo-secure-store]]**, **[[expo-local-authentication]]**, **[[expo-image-picker]]**, **[[expo-haptics]].** (Naam/API versions ke saath badalte — **verify karo.**) **Install:** [[npx expo install ...]].`,
    `**Permissions ka flow:** (1) **Check** (pehle se mili?). (2) **Request** (system dialog). (3) **Result handle** (mili / mana / "dobara na poochho"). **Mana kiya to** user ko **Settings** me jaane ka raasta batao. **Kabhi crash nahi, fallback UI.**`,
    `**Permission sahi waqt par:** **"just-in-time"** — jab user **us feature par tap kare** ("Scan karo" dabaya tab camera permission). **App khulte hi sab maangna galat.** **Pehle wajah batao** ("QR scan ke liye camera chahiye"), phir system dialog. Isse **haan** zyada milti.`,
    `**Android/iOS config:** **iOS me Info.plist usage-descriptions** (kyun camera chahiye ka text), **Android me manifest permissions.** Expo me **app.json/config plugin** se ye set hota — **text honestly likho** (App Store review dekhta). **Verify karo** exact keys.`,
    `**Location:** **foreground** (app khuli) vs **background** (band hone par bhi) — **background permission aur review dono kadak.** **Zaroorat ho tabhi.** **Accuracy** aur **battery** ka trade-off (zyada accurate = zyada battery).`,
    `**Notifications:** **local** (app khud schedule — reminder) vs **push** (server se). **Push ke liye** device **token** aur **server** chahiye (Expo Push service / FCM / APNs — **verify karo**). **iOS/Android 13+ par permission** zaroori. Habit app me **daily reminder = local notification**, aasaan.`,
    `**Secure storage:** **token, password, API key** jaisi cheez **[[expo-secure-store]]** (iOS Keychain / Android Keystore) me. **AsyncStorage plain/unencrypted** hota — **sensitive data wahan nahi.** (Web me **localStorage me token** wali galti jaisi.) **Size limit** hoti, chhota data hi.`,
    `**Biometrics:** fingerprint/face se **app/screen unlock**; **fallback** (PIN) do. **Privacy:** **kam se kam data**, **kam se kam permission** — user ka bharosa.`,
    `**Galtiyan:** (1) **App khulte hi sab permissions.** (2) **Mana hone par app tootna.** (3) **Token AsyncStorage me.** (4) **Usage description jhoota/khaali** (store reject). (5) **Background location bina zaroorat.** (6) **Emulator par hi test** (camera, push real device par).`
  ],
  code:{demo:false, src:`// Camera permission — "just-in-time" aur mana hone ka fallback
// (expo-camera ka API version ke saath badalta hai — verify karo)
import { useCameraPermissions, CameraView } from 'expo-camera';
import { View, Text, Button, Linking } from 'react-native';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return <Text>Check ho raha hai...</Text>;           // abhi pata nahi

  if (!permission.granted) {
    return (
      <View>
        <Text>QR scan karne ke liye camera chahiye.</Text>             {/* pehle wajah */}
        {permission.canAskAgain
          ? <Button title="Camera ki ijazat do" onPress={requestPermission} />
          : <Button title="Settings kholo" onPress={() => Linking.openSettings()} />}
      </View>
    );
  }
  return <CameraView style={{ flex: 1 }} />;
}

// Secure storage — token yahan, AsyncStorage me nahi
import * as SecureStore from 'expo-secure-store';

async function saveToken(token) {
  await SecureStore.setItemAsync('authToken', token);
}
async function readToken() {
  return await SecureStore.getItemAsync('authToken');
}
async function logout() {
  await SecureStore.deleteItemAsync('authToken');
}`, note:`Permission tab maango jab user feature par tap kare, aur mana hone par fallback do. Token jaisa sensitive data secure store me. Library ke API/naam versions ke saath badalte hain, verify karo.`},
  mistakes:[
    `**App khulte hi saari permissions** maangna. User mana kar dega; feature use hone par aur wajah batakar maango.`,
    `**Token ko AsyncStorage** me rakhna. Wo unencrypted hai; token/password ke liye secure store (Keychain/Keystore).`],
  quiz:[
    {q:`Permission maangne ka sahi tareeka aur waqt?`, a:`**Just-in-time:** jab user us feature par tap kare. Pehle **wajah batao**, phir system dialog. **Mana hone** par crash nahi, **fallback UI** aur Settings ka raasta. App khulte hi sab maangna galat.`},
    {q:`Token kahan store karoge, AsyncStorage ya secure store?`, a:`**Secure store** (iOS Keychain/Android Keystore, encrypted). AsyncStorage plain/unencrypted hota, to usme token/password nahi; wahan kam sensitive preferences jaisa data.`}],
  recap:`Platform APIs = camera, location, notifications, biometrics, secure storage. Permission flow: check, request, result handle. Just-in-time aur wajah ke saath maango; mana hone par fallback. Usage descriptions honestly likho. Local notification aasaan, push ke liye token+server. Token secure store me, AsyncStorage me nahi.`,
  can:[`Camera ya location jaisi permission sahi flow se maang sakte ho.`, `Sensitive data ke liye secure storage chun sakte ho.`]},
];
