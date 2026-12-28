// Stage 1.6 · Chapter c1-6-5 (React Native Overview) · topics 7-9
module.exports = [
{ i:7, slug:'rn-state-data-offline', icon:'activity', title:'State, data fetching and offline storage',
  hook:`Delhi Metro ke tunnel me **network kabhi bhi chala jaata** hai — tunnel aaya, signal gaya. Achha app **bina net bhi chalta**: pichhla data dikhata, jo likha wo **baad me bhej deta.** Web ki tarah yahan bhi **do tarah ka state**: **server ka data** (React Query/TanStack Query) aur **phone ka apna data** (AsyncStorage ya SQLite). **Kaun kahan** — ye samajh liya to app **tez, bharosemand aur offline-friendly** banti.`,
  points:[
    `**UI state:** screen ka **chhota state** — input text, modal khula/band. **[[useState]]/[[useReducer]]**. Jo **kai screens me** chahiye ([[theme]], logged-in user) → **Context ya Zustand.** **Web wala hi sab** — kuch naya nahi.`,
    `**Server state (API ka data):** **list, profile, orders** — **server ka sach.** **TanStack Query (React Query)** use karo: **cache, loading/error, refetch, retry.** **RN me bhi bilkul wahi library**, web jaisa hi API. Dekho **server-vs-client-state** page.`,
    `**Mobile ke liye extra:** (1) **App background → foreground** par **refetch** ([[focusManager]] RN ke [[AppState]] se joda jaata). (2) **Net aaya/gaya** ([[onlineManager]], **NetInfo** library) — **verify karo setup.** (3) **Pull-to-refresh:** FlatList ka [[refreshing]]/[[onRefresh]].`,
    `**Loading/error/empty:** **teeno UI sochna** — spinner/skeleton, retry button, "kuch nahi mila" message. **Mobile par error aam** (kharab net) — **graceful** raho. Dekho **common-ui-patterns-states.**`,
    `**Local storage ke 3 level:** (1) **AsyncStorage** — **key-value, chhota, asynchronous**, **unencrypted** (preferences, chhota cache). (2) **SQLite** ([[expo-sqlite]]) — **asli database**, **bahut data/queries/relations.** (3) **Secure store** — **sirf secrets** (pichhla topic). Web ke **localStorage/IndexedDB** ka mobile roop.`,
    `**AsyncStorage kab:** **theme, onboarding_done, chhota cache.** **Kab nahi:** **bada ya relational data** (hazaaron rows) — slow aur query nahi. **String hi store** hota → [[JSON.stringify]]/[[JSON.parse]]. **Sensitive data nahi.** (Naya **MMKV** bhi tez option — **verify karo.**)`,
    `**SQLite kab:** **offline-first app** — habits/expenses ki **poori history**, **filter/sort/search**, **relationships.** **Migrations** (schema badle to) zaroori. **ORM/query library** (Drizzle jaise) madad karti — **verify karo.**`,
    `**Offline-first soch:** (1) **Pehle local se dikhao** (turant). (2) **Peeche server se sync.** (3) **Net na ho** to **change local save + queue**, net aaye to **bhejo.** **Conflict** (do jagah badla) kaise sulajhna — **last-write-wins** ya merge. **Bada topic**; chhote app me **cache + retry** hi kaafi.`,
    `**Query cache ko persist karna:** React Query ka cache **AsyncStorage me save** (persist plugin) → app **band-khuli par bhi** pichhla data turant. **Verify karo** exact package.`,
    `**Galtiyan:** (1) **Server data ko useState** me copy karke sync bigaadna. (2) **Sab kuch AsyncStorage** me thoosna (bada data). (3) **Token AsyncStorage** me. (4) **Loading/error UI** na banana. (5) **Net hamesha** maan lena. (6) **JSON.parse ko try/catch** ke bina (kharab data crash).`
  ],
  code:{demo:false, src:`import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';   // package naam verify karo
import { FlatList, Text, ActivityIndicator, RefreshControl } from 'react-native';

// 1) Server state — React Query (web jaisa hi)
function useHabits() {
  return useQuery({
    queryKey: ['habits'],
    queryFn: async () => {
      const res = await fetch('https://api.example.com/habits');
      if (!res.ok) throw new Error('Habits nahi aaye');
      return res.json();
    },
    staleTime: 60 * 1000,
  });
}

export function HabitScreen() {
  const { data, isPending, isError, refetch, isRefetching } = useHabits();

  if (isPending) return <ActivityIndicator />;
  if (isError) return <Text onPress={() => refetch()}>Dikkat aayi. Dobara try karo.</Text>;

  return (
    <FlatList
      data={data}
      keyExtractor={(h) => String(h.id)}
      renderItem={({ item }) => <Text>{item.name}</Text>}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}  // pull-to-refresh
    />
  );
}

// 2) Local storage — AsyncStorage (sirf string; JSON.stringify/parse)
export async function saveTheme(theme) {
  await AsyncStorage.setItem('theme', JSON.stringify(theme));
}
export async function loadTheme() {
  try {
    const raw = await AsyncStorage.getItem('theme');
    return raw ? JSON.parse(raw) : 'light';
  } catch {
    return 'light';                  // kharab data par crash nahi
  }
}`, note:`Server data ke liye React Query, chhote local data ke liye AsyncStorage, bade ya relational ke liye SQLite. Loading, error aur pull-to-refresh sambhaalo. API URL udaharan hai; package naam verify karo.`},
  mistakes:[
    `**Server ke data ko useState** me copy karke sync bigaadna. React Query jaisi library se cache, refetch aur error sambhaalo.`,
    `**Bada ya sensitive data AsyncStorage** me rakhna. Bade data ke liye SQLite, secrets ke liye secure store.`],
  quiz:[
    {q:`AsyncStorage, SQLite aur secure store me kaun kab?`, a:`**AsyncStorage** — chhote key-value (theme, flags), unencrypted. **SQLite** — bada/relational, query, offline-first. **Secure store** — token/password jaise secrets. Web ke localStorage/IndexedDB ka mobile roop.`},
    {q:`Offline-first ka basic idea?`, a:`**Pehle local se turant dikhao**, peeche server se sync. Net na ho to changes **local save + queue**, net aaye to bhejo. Conflict ke liye last-write-wins ya merge. Chhote app me cache + retry kaafi.`}],
  recap:`UI state useState/Context/Zustand; server state React Query. Mobile me foreground refetch, net status, pull-to-refresh. Local: AsyncStorage (chhota), SQLite (bada/offline), secure store (secrets). Loading/error/empty UI banao. Offline-first = local pehle, peeche sync.`,
  can:[`React Query se list fetch karke loading/error ke saath dikha sakte ho.`, `Data ke size/sensitivity ke hisaab se sahi local storage chun sakte ho.`]},

{ i:8, slug:'rn-build-run-eas', icon:'cpu', title:'Building, running on device and emulator, EAS Build',
  hook:`Dukaan kholne se pehle **kuch din "trial"** chalate ho — pehle **ghar ke log** (emulator), phir **aas-paas ke dukandaar** (asli phone), phir **sabke liye** (release). RN me bhi: **emulator** me jaldi, **asli phone par** sachchai, aur **EAS Build** se **cloud me release file** (APK/AAB/IPA). Aur ek zaroori seekh: **sirf mehnge phone par nahi — ek sasta, purana, low-end phone par bhi test karo**, kyunki **India me bahut users wahi** use karte.`,
  points:[
    `**Dev loop:** [[npx expo start]] → **Metro bundler** (JS bundle banata) chalta; **app phone/emulator** isse code leti. **Fast Refresh:** code save → **turant app me badlav** (state bachi rehti). Web ke HMR jaisa.`,
    `**Emulator/Simulator:** **Android Emulator** (Android Studio) — Windows/Mac/Linux par. **iOS Simulator** — **sirf Mac + Xcode.** **Fayda:** tez, alag screen sizes. **Nuksaan:** **camera, push, sensors, asli performance** sahi nahi dikhte.`,
    `**Asli phone par:** **Expo Go** (QR) — **sabse aasaan.** **USB debugging** (Android) / dev build. **Wahi sachchai** — performance, touch, keyboard, network. **Phone aur laptop ek hi Wi-Fi** par (ya tunnel mode).`,
    `**Debugging:** **console.log** (terminal me), **React Native DevTools** / dev menu (phone hilao ya [[m]]/[[j]] terminal me — **verify karo**), **error overlay (red screen)**, **LogBox warnings.** **React DevTools** se components/props. Network dekhna alag tool se.`,
    `**Debug vs release build:** **debug** — dev tools, **dheema.** **Release** — **optimized, minified (Hermes bytecode)**, **asli speed.** **Performance hamesha release build me naapo**, debug me nahi (web me prod build jaisa).`,
    `**EAS Build (Expo Application Services):** **cloud me tumhara app build karta** — **apne Mac/Android Studio ke bina** (iOS bhi Windows se!). [[eas build --platform android]] → **APK/AAB**, iOS → **IPA.** **Profiles** ([[development]], [[preview]], [[production]]) [[eas.json]] me. **Free tier me limits** — **verify karo** aaj ka plan.`,
    `**Profiles:** **development** (dev client wala), **preview** (testers ko **APK/internal link** bhejne), **production** (store ke liye). **Preview build dosto ko** bhejna — **store ke bina testing.**`,
    `**EAS Update (OTA):** **sirf JS/asset badlav** ho to **store review ke bina** users tak update. **Native code badla to naya build.** **Verify karo** policies/limits.`,
    `**Low-end device testing:** **2-3GB RAM, purana Android** par chalao — **scroll jank, bada startup, memory.** **Hermes ON**, **images chhoti**, **FlatList** sahi, **bade JS bundle se bacho.** Dekho **web performance** ke seekh — wahi soch.`,
    `**Galtiyan:** (1) **Sirf emulator** par test. (2) **Debug build me performance** naapna. (3) **Sirf flagship phone** par dekhna. (4) **Native badla par OTA** ki ummeed. (5) **Wi-Fi alag** hone se QR connect na hona. (6) **Build errors ka log** na padhna (cloud build log me wajah likhi hoti).`
  ],
  code:{demo:false, src:`# Dev loop
npx expo start                 # Metro chalu; QR scan karo (Expo Go) ya 'a' (Android emulator) / 'i' (iOS sim)
# Fast Refresh: file save -> turant badlav

# Dev build (custom native libraries ke liye)
npx expo run:android           # local build + emulator/phone par install
# ya cloud se:
eas build --profile development --platform android

# eas.json — build profiles (keys ke naam verify karo)
{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview":     { "distribution": "internal", "android": { "buildType": "apk" } },
    "production":  { }
  }
}

# Dosto/testers ke liye shareable APK (store ke bina)
eas build --profile preview --platform android

# Store ke liye release build
eas build --profile production --platform all

# OTA update (sirf JS/asset badla ho tab) — verify karo policy
eas update --branch production --message "Fix typo"

# Hamesha ek low-end Android par release/preview build chala kar dekho:
#   - scroll smooth? - startup kitna? - memory/crash?`, note:`Debug build dheema hota hai; performance release/preview build me naapo. EAS Build cloud me build karta, iOS bhi bina Mac ke. Commands aur eas.json ke keys version ke saath badalte hain, verify karo.`},
  mistakes:[
    `**Sirf emulator ya flagship phone** par test karna. Camera/push/performance asli aur low-end device par hi sach dikhte.`,
    `**Debug build me performance** naapna. Release ya preview build me naapo, tabhi asli speed dikhti.`],
  quiz:[
    {q:`Emulator aur asli device par test ka farak?`, a:`Emulator **tez aur alag screen sizes** ke liye, par **camera, push, sensors aur asli performance** sahi nahi. Asli (khaas kar low-end) phone par **touch, keyboard, network, jank** ki sachchai dikhti. Dono chahiye.`},
    {q:`EAS Build kya hai aur profiles kyun?`, a:`**Cloud me app build** karta (iOS bhi bina Mac ke). **Profiles:** development (dev client), preview (testers ko APK), production (store). Isse alag-alag zarurat ke build bina jhanjhat.`}],
  recap:`Dev loop: Expo start, Metro, Fast Refresh. Emulator tez par nakli; asli phone par sachchai; low-end phone zaroor. Debug build dheema, performance release me naapo. EAS Build cloud me APK/AAB/IPA banata; profiles development/preview/production. EAS Update se sirf JS badlav OTA.`,
  can:[`App ko emulator aur asli phone par chala sakte ho.`, `EAS profiles se testers ke liye preview APK bana sakte ho.`]},

{ i:9, slug:'rn-publish-play-app-store', icon:'globe', title:'Publishing to Play Store and App Store — accounts, review, versioning',
  hook:`App banana **aadha kaam** hai; **dukaan me rakhna** baaki aadha. Store (Play Store, App Store) ek **mall** jaisa hai — **pehle jagah ka kiraya** (developer account), phir **security check** (review), phir **dukaan khule**. Aur har **naye maal par naya label** (version number). **Sabse zyada atakne ki wajah:** **privacy policy, screenshots, permissions ka kaaran, aur versioning ki galti.** Pehle se taiyaari rakho to review jaldi nikalta.`,
  points:[
    `**Developer accounts (fees badalti — verify karo):** **Google Play Console** — aam taur par **ek baar ki chhoti fee** (lagbhag $25). **Apple Developer Program** — **saalana fee** (lagbhag $99/year). **Personal vs organisation** account; **Apple me identity verification.** Naye personal Play accounts par **testing ki sharten** ho sakti (**verify karo**).`,
    `**Release build:** Android — **AAB** (Android App Bundle; store ke liye), **APK** (direct install/testing). iOS — **IPA** (App Store Connect me jaata). **EAS Build** dono bana deta; **EAS Submit** store me bhej bhi deta (**verify karo**).`,
    `**Signing (dastkhat):** app **digital key se sign** hota — **keystore** (Android), **certificates/provisioning** (iOS). **EAS ye sab sambhaal leta** (credentials). **Keystore kho diya to update nahi** (Play App Signing se bachav) — **backup/manage** sahi se.`,
    `**Store listing:** **naam, description, screenshots (alag device sizes), icon, category**, **privacy policy URL**, **age rating**, contact. **Screenshots asli app ke** (jhoothe nahi). **Pehla impression** yahi — achha banao.`,
    `**Privacy aur data disclosure:** Play ka **Data safety form**, Apple ka **App Privacy labels** — **tum kaun sa data lete, kyun** saaf batao. **Privacy policy page** zaroori. **Permissions ka kaaran** (camera kyun) likho. **Galat batana = reject/hata.**`,
    `**Review process:** **Apple** — manual review, aam taur par **1-2 din** (kabhi zyada); **reject** ho sakta (crash, incomplete, misleading, privacy issue). **Google** — **automated + kabhi manual**, naye accounts par **zyada waqt.** **Reject par** wajah padho, sudhaaro, dobara bhejo. (Timeline **verify karo.**)`,
    `**Versioning:** **version (user ko dikhta)** — jaise [[1.2.0]] (semver soch); **build number / versionCode** — **har upload par badhna zaroori** (Android [[versionCode]], iOS [[buildNumber]]). **Same code number dobara nahi chalta.** EAS **auto-increment** de sakta (**verify karo**). Dekho **semantic-versioning.**`,
    `**Release tracks:** Play me **internal testing → closed → open → production**; Apple me **TestFlight** (beta testers). **Pehle chhote group**, phir **staged rollout** (10% → 50% → 100%). **Bug mila to rollout roko.**`,
    `**Release ke baad:** **crash reports** (Sentry/Crashlytics — **verify karo**), **reviews ka jawab**, **analytics**, **chhote updates** (OTA JS fix vs naya build). **Store policy** badalti rehti — **time-to-time padho.**`,
    `**Galtiyan:** (1) **Aakhri din** par submit (review atke to tension). (2) **Privacy policy/data form** ko halke me lena. (3) **versionCode na badhana.** (4) **Keystore/credentials** kho dena. (5) **Jhoothe screenshots/description.** (6) **Seedha 100% rollout.** (7) **Fees/policies purani jaankari** par — hamesha dobara check.`
  ],
  code:{demo:false, src:`# Release ka checklist (sankshep) — fees/policies badalti hain, verify karo

[ ] Developer account: Play Console (ek baar fee) + Apple Developer Program (saalana)
[ ] app.json: name, slug, version (1.0.0), icon, splash, package / bundleIdentifier
[ ] Permissions ke usage-descriptions honest likhe
[ ] Privacy policy URL taiyaar; Data safety form / App Privacy labels bhare
[ ] Store listing: description, screenshots (alag sizes), category, age rating
[ ] Production build:   eas build --profile production --platform all
[ ] Internal / TestFlight testing — 3-5 log, low-end phone par bhi
[ ] Submit:             eas submit --platform android   (ya console se upload)
[ ] Staged rollout 10% -> 50% -> 100%, crash reports dekhte hue
[ ] Agle release par build number / versionCode BADHAO

# app.json me version aur build number (udaharan)
{
  "expo": {
    "version": "1.2.0",                  // user ko dikhne wala
    "android": { "package": "com.example.habitapp", "versionCode": 7 },   // har upload par badhao
    "ios":     { "bundleIdentifier": "com.example.habitapp", "buildNumber": "7" }
  }
}`, note:`Fees, review timelines aur store policies badalti rehti hain, verify karo. Mool baat: pehle se privacy aur listing taiyaar, build number har upload par badhao, staged rollout karo.`},
  mistakes:[
    `**Privacy policy aur data disclosure** ko halke me lena ya galat batana. Reject ya app hatne ki badi wajah; saaf aur sach likho.`,
    `**Build number/versionCode na badhana** ya seedha **100% rollout** karna. Har upload par badhao aur staged rollout se bug jaldi pakdo.`],
  quiz:[
    {q:`Version aur build number (versionCode) me farak?`, a:`**Version** (jaise 1.2.0) user ko dikhta. **Build number/versionCode** store ke liye internal counter jo **har upload par badhna zaroori**; same number dobara accept nahi hota.`},
    {q:`Staged rollout kyun?`, a:`**Pehle chhote %** (10%) users ko do, crash reports dekho, phir badhao. Bug mila to rollout **roko**, sab users par asar nahi. Seedha 100% jokhim bhara.`}],
  recap:`Play (ek baar fee) aur Apple (saalana fee) accounts, fees verify karo. AAB/IPA release build, EAS se build aur submit. Signing credentials sambhaalo. Listing, privacy policy, data disclosure taiyaar rakho. Review reject ho sakta; wajah padho. Build number har upload par badhao; TestFlight/internal testing aur staged rollout.`,
  can:[`Store release ka checklist bana sakte ho.`, `Version aur build number ka farak aur staged rollout ka kaaran bata sakte ho.`]},
];
