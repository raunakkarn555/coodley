// Stage 1.6 · Chapter c1-6-4 (UI/UX & Figma Basics) · topics 8-11
module.exports = [
{ i:8, slug:'common-ui-patterns-states', icon:'layout', title:'Common UI patterns — navigation, forms, tables, empty and error states',
  hook:`Har dukaan me **board, counter, rasid, aur "maal khatam" ka sign** hota hai — chaahe dukaan koi bhi ho. **UI patterns** bhi aise **parichit, baar-baar kaam aane wale hal** hain: **navigation, forms, tables, cards, modals.** Aur sabse zaroori: **har screen ke sirf "sab theek" wale roop nahi — loading, empty, error, partial sab design karo.** "**Design every state, not just the happy path.**"`,
  points:[
    `**Patterns kyun:** log **parichit cheezein** jaldi samajhte (Jakob ka niyam) — **hamburger menu, search icon, cart.** Naya pattern banane se **seekhne ka bojh.** **Pehle maujooda pattern**, naya sirf jab sach me zaroori.`,
    `**Navigation patterns:** **Top navbar** (desktop, 5-7 items se zyada nahi), **Sidebar** (dashboard, bahut sections), **Bottom tab bar** (mobile, 3-5 items, thumb-friendly), **Hamburger/drawer** (chhupa menu — **discoverability kam**, sirf jab jagah kam), **Breadcrumbs** (gehri hierarchy), **Tabs** (ek screen ke views), **Pagination/Infinite scroll.** **Current page highlight** karo (aria-current).`,
    `**Forms ke patterns:** **Label upar** (sabse padhne me aasaan), **placeholder label nahi**, **ek column** (do column me galti zyada), **sahi input type** (email, tel, number), **zaroori fields ka nishaan** (ya "optional" likho), **inline validation** (blur par, type karte waqt nahi), **error field ke paas + sahi upay**, **primary submit button ek**, **sensible defaults**, **fields kam**, **autofill support.** **Progress** (multi-step me). **Bharat:** phone number, PIN code, UPI ID, **OTP** (auto-read, resend timer) ke liye khaas patterns.`,
    `**Tables:** **kab:** tulna karne wala data. **Pattern:** **left-align text, right-align numbers**, **sticky header**, **sortable columns**, **pagination/filters/search**, **row actions** (hover/menu), **zebra/dividers** halka, **truncate + tooltip**, **mobile par card list me badlo** (ya horizontal scroll). **Empty state** aur **loading skeleton.** **A11y:** semantic [[<table>]], [[<th scope>]].`,
    `**Cards/lists:** **card** ek item ka saar (image, title, meta, action) — **pura card clickable** ya sirf title. **Grid vs list.** Consistent card size, **truncation** rules.`,
    `**Modals, drawers, toasts:** **Modal** (zaroori faisla/chhota kaam — **focus trap, Esc, close button**), **Drawer** (side panel, detail/filter), **Toast** (chhoti, auto-dismiss feedback — **zaroori info akele toast me nahi**), **Popover/Tooltip** (chhoti madad). **Modal ka zyada istemaal** thakata; **destructive action ke liye confirm.**`,
    `**Buttons ka hierarchy:** **Primary** (ek), **Secondary**, **Tertiary/ghost**, **Destructive** (laal, confirm ke saath). **Label kriya** ("Save changes", "Pay Rs 500") — "Submit/OK" nahi. **Loading state** (spinner + disabled).`,
    `**States (sabse zaroori):** **1) Default**, **2) Hover/Focus/Active/Disabled** (interactive), **3) Loading** (skeleton > spinner lambe wait par), **4) Empty** (pehli baar/khaali — **kya karna, ek action**: "Koi order nahi. **Pehla order do**"), **5) Error** (kya hua + **kaise theek karein**, technical nahi), **6) Partial/offline** (net nahi — cached dikhao, retry), **7) Success** (confirm), **8) Skeleton/optimistic.** **Har component/screen ke liye ye list banao.**`,
    `**Empty state design:** **khaali screen nahi** — **illustration/icon (chhota) + saaf message + ek action (CTA).** **Prakaar:** **first-use** (sikhao), **no results** (filter hata/spelling), **cleared** (sab ho gaya — khushi), **error-empty** (load fail). **Bharat:** vernacular message, saral bhasha.`,
    `**Error state design:** **kaun si galti** (user ki ya system ki), **saaf bhasha** ("Aapka net band lag raha hai" — "Error 500" nahi), **kaise theek karein** (Retry, field sudhaaro), **user ka kaam bacha rahe** (form data na ud-de), **blame mat karo** ("Aapne galat daala" nahi). **Inline** (field), **banner** (page), **full-page** (404/500). **A11y:** [[role="alert"]], icon + text.`,
    `**Loading patterns:** **Skeleton screens** (asli layout jaisa, **perceived performance** behtar — CLS bhi kam), **spinner** (chhote, <1s), **progress bar** (maaloom waqt), **optimistic UI** (turant dikhao, fail par wapas). **Lambi wait** ho to batao kitna.`,
    `**Galtiyan:** (1) **Sirf happy path** design. (2) **Empty state khaali.** (3) **"Error occurred" jaisa** message. (4) **Hamburger me sab kuch** (discoverability). (5) **Placeholder ko label.** (6) **Bahut saare modals.** (7) **"Submit/OK"** labels. (8) **Do primary buttons.** (9) **Table mobile par toot-ta.** (10) **Toast me zaroori info.** (11) **Error me user ko dosh.** (12) **Loading state nahi** (blank screen).`
  ],
  code:{demo:false, src:`<!-- Empty state: icon + saaf message + ek action -->
<section class="empty" aria-labelledby="empty-title">
  <svg aria-hidden="true" width="48" height="48"><!-- chhota icon --></svg>
  <h2 id="empty-title">Abhi koi order nahi</h2>
  <p>Jab aap kuch mangwayenge, wo yahan dikhega.</p>
  <a class="btn btn-primary" href="/menu">Pehla order do</a>
</section>

<!-- Error state: kya hua + kaise theek karein (blame nahi) -->
<div role="alert" class="error-banner">
  <strong>Order load nahi ho paya.</strong>
  Shayad internet band hai. <button type="button">Dobara koshish karein</button>
</div>

<!-- Loading: skeleton (asli layout jaisa, CLS kam) -->
<ul class="list" aria-busy="true" aria-label="Orders load ho rahe hain">
  <li class="skeleton skeleton-row"></li>
  <li class="skeleton skeleton-row"></li>
  <li class="skeleton skeleton-row"></li>
</ul>

<!-- Form: label upar, sahi type, inline error -->
<form>
  <label for="phone">Mobile number</label>
  <input id="phone" type="tel" inputmode="numeric" autocomplete="tel" aria-describedby="phone-err">
  <p id="phone-err" class="field-error" role="alert">10 ankon ka mobile number daaliye</p>
  <button class="btn btn-primary" type="submit">OTP bhejo</button>   <!-- kriya label -->
</form>

/* States ki checklist (har component/screen ke liye):
   Default | Hover | Focus | Active | Disabled | Loading | Empty | Error | Offline | Success */`, note:`Parichit patterns use karo aur har screen ke saare states design karo: loading, empty, error, offline, success. Error message saaf bhasha me aur theek karne ka raasta ke saath. Empty state me ek action. Skeleton loading CLS bhi kam karta hai.`},
  mistakes:[
    `**Sirf happy path design** karna aur **empty/error/loading states** chhod dena. Har screen ke liye states ki list banao aur sab design karo.`,
    `**"Error occurred" jaisa message** aur **user ko dosh dena.** Saaf bhasha me batao kya hua aur kaise theek karein; user ka data bacha rahe.`],
  quiz:[
    {q:`Ek screen ke kaun se states design karne chahiye?`, a:`Default, hover/focus/active/disabled, **loading** (skeleton), **empty** (CTA ke saath), **error** (kya hua + upay), offline/partial, aur success. Sirf happy path nahi.`},
    {q:`Achha error aur empty state kaisa hota?`, a:`**Error:** saaf bhasha, kya hua, kaise theek karein (Retry), user ka kaam bacha, blame nahi, [[role="alert"]]. **Empty:** chhota icon + saaf message + ek action (CTA); khaali screen nahi.`}],
  recap:`Patterns parichit use karo. Navigation (navbar, sidebar, bottom tabs, hamburger caveat), forms (label upar, inline validation, OTP), tables (align, sticky, mobile card), modals/drawers/toasts, button hierarchy. States: default, interactive, loading (skeleton), empty (CTA), error (kya+upay), offline, success. Har state design karo.`,
  can:[`Ek screen ke loading, empty, error aur success states design/likh sakte ho.`, `Form, table aur navigation ke sahi patterns chun sakte ho.`]},

{ i:9, slug:'mobile-first-responsive-design', icon:'phone', title:'Mobile-first and responsive design thinking',
  hook:`**Chhote kamre me furniture lagana** seekh liya to bade kamre me lagana aasaan; ulta mushkil. **Mobile-first** yahi hai: **pehle chhoti screen** (jagah kam, ungli se kaam, net dheema) ke liye design karo — **sirf zaroori cheezein**, phir bade screens par **badhao.** Bharat me **zyadatar users mobile par** — isliye ye "extra" nahi, **default** hai. **"Design small screens first."**`,
  points:[
    `**Kyun mobile-first:** (1) **Zyadatar traffic mobile** (Bharat me bahut zyada). (2) **Constraint se focus** — kam jagah me **sirf zaroori** rakhna padta. (3) **Code halka:** pehle simple CSS, bade screen par **jodo** ([[min-width]] media query). (4) **Performance** (mobile pehle optimise). (5) **Progressive enhancement.**`,
    `**Mobile ki khaas baatein:** **ungli/thumb** (mouse nahi) — **touch target 44px+**, **thumb zone** (neeche ka hissa aasaan, upar kone mushkil), **chhoti screen**, **dheema/uchhal-kood network**, **sasti CPU**, **battery**, **portrait/landscape**, **hover nahi** (hover par nirbhar UI toot-ta), **on-screen keyboard** (layout dhakta), **notch/safe-area.**`,
    `**Design kaise (mobile pehle):** **content priority** (kya sabse zaroori?), **ek column**, **bade tap targets**, **kam navigation** (bottom tabs/hamburger), **primary action aasani se** (thumb zone me), **forms chhote** (kam fields, sahi keyboard type), **text padhne layak** (16px+), **images halki.** Phir **tablet/desktop** par **kya jodein** (sidebar, 2-3 columns, zyada detail).`,
    `**Breakpoints (content se, device se nahi):** aam: **~480** (bada phone), **~768** (tablet), **~1024** (chhota laptop), **~1280+** (desktop). **Par:** jahan **content toot-ta wahan** breakpoint — "iPhone ka width" nahi. **3-4 se zyada breakpoints** kam ratein. CSS: [[@media (min-width: 768px) { ... }]] (**mobile-first = min-width**).`,
    `**Fluid > fixed:** **[[%]], [[fr]], [[rem]], [[clamp()]], [[max-width]]** — fixed px width nahi. **Flexbox wrap, Grid auto-fit/minmax** se media query ke bina bhi kaafi kuch. **Images [[max-width: 100%]]**, **[[srcset/sizes]]**; **video aspect-ratio.** **Container queries** (component apne container ke hisaab se) — support/syntax **verify karo.**`,
    `**Navigation mobile par:** **bottom tab bar** (3-5 primary), **hamburger/drawer** (baaki), **sticky header chhota**, **back button**; desktop par **top nav/sidebar.** **Search** ko jagah. **Hamburger** me sab kuch na chhupao.`,
    `**Responsive patterns:** **Stack** (columns upar-neeche), **Reflow**, **Priority+ nav** (zyada items "More"), **Off-canvas drawer**, **Table → cards**, **Sidebar → bottom/drawer**, **Hide secondary content** (par **kabhi zaroori chhupao nahi**), **Responsive images/typography.** **Mobile par desktop ka chhota roop nahi — alag soch.**`,
    `**Bharat ke sandarbh:** **kam bandwidth/data** (bhaari images/fonts nahi — performance chapter), **sasti Android** (JS kam), **vernacular** (Hindi + regional, lambe text — layout toote nahi), **dual-SIM/OTP flows**, **UPI**, **offline/flaky net** (retry, cache), **chhoti screens (360px)**, **low-light/outdoor** (contrast!). **360-390px** par pehle test.`,
    `**Test kaise:** **DevTools device mode** (par asli nahi), **asli phone** (sasta Android bhi), **throttle (Slow 4G)**, **360, 390, 768, 1024, 1440**, **landscape**, **text size badha** (200% zoom), **hover ke bina**, **on-screen keyboard khula**. **Horizontal scroll nahi** (360 par). **Viewport meta** ([[width=device-width, initial-scale=1]]).`,
    `**Figma me mobile-first:** pehle **mobile frame (390 x 844)** banao, phir tablet/desktop. **Auto layout + constraints** se responsive behavior dikhao. **Developer ko** beech ke sizes aur **kya badlega** likh kar do.`,
    `**Galtiyan:** (1) **Desktop pehle**, phir mobile "chhota karo." (2) **Fixed px widths.** (3) **Hover par nirbhar** UI. (4) **Chhote touch targets.** (5) **Breakpoint device ke naam par** (iPhone) — content par nahi. (6) **Mobile par content chhupa dena** (zaroori bhi). (7) **Bhaari images/fonts mobile par.** (8) **Viewport meta bhoolna.** (9) **Sirf DevTools par test**, asli phone nahi. (10) **Horizontal scroll** mobile par.`
  ],
  code:{demo:false, src:`<!-- viewport meta: bina iske mobile par sab kuch chhota -->
<meta name="viewport" content="width=device-width, initial-scale=1">

/* Mobile-first CSS: pehle chhoti screen, phir min-width se badhao */
.layout {
  display: grid;
  grid-template-columns: 1fr;            /* mobile: ek column (stack) */
  gap: var(--space-4);
  padding: var(--space-4);
}
.sidebar { display: none; }               /* mobile par chhupa (ya drawer) */

@media (min-width: 768px) {               /* tablet */
  .layout { grid-template-columns: 1fr 1fr; gap: var(--space-6); }
}
@media (min-width: 1024px) {              /* desktop: sidebar + content */
  .layout { grid-template-columns: 240px 1fr; padding: var(--space-8); }
  .sidebar { display: block; }
}

/* Fluid: media query ke bina cards */
.cards { display: grid; gap: var(--space-4);
         grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }

/* Images/typography fluid */
img { max-width: 100%; height: auto; }
h1  { font-size: clamp(1.75rem, 1.2rem + 3vw, 3rem); }

/* Touch target aur thumb-friendly bottom bar */
.bottom-nav { position: fixed; inset-inline: 0; bottom: 0;
              padding-bottom: env(safe-area-inset-bottom);   /* notch/home bar */ }
.bottom-nav a { min-height: 48px; min-width: 48px; }

/* Hover par nirbhar nahi: touch devices par hover alag */
@media (hover: hover) { .card:hover { box-shadow: var(--shadow-md); } }

/* Test: Chrome DevTools -> device mode (360x800), Slow 4G, 200% zoom, asli sasta phone */`, note:`Mobile-first matlab pehle chhoti screen ka design aur CSS, phir min-width se badhao. Breakpoint content ke hisaab se, fluid units use karo, touch target 44px+, hover par nirbhar mat raho, viewport meta lagao. Asli sasta Android phone aur Slow 4G par test karo. Container queries ka support verify karo.`},
  mistakes:[
    `**Desktop pehle design** karke mobile par "chhota" karna aur **fixed px widths.** Mobile-first, [[min-width]] media queries, fluid units.`,
    `**Hover par nirbhar UI**, **chhote touch targets** aur sirf DevTools par test. Hover ke bina bhi kaam kare, 44px+ targets, asli phone par jaancho.`],
  quiz:[
    {q:`Mobile-first kyun aur CSS me kaise?`, a:`Zyadatar users mobile par, constraint se sirf zaroori cheezein, halka code aur performance. CSS me base styles chhoti screen ke, phir [[@media (min-width: ...)]] se bade screens ke liye jodte.`},
    {q:`Breakpoint kaise chunte hain?`, a:`**Content** ke hisaab se — jahan layout toot-ta wahan — device ke naam se nahi. Aam ~480/768/1024/1280, par 3-4 se zyada nahi; fluid units aur grid auto-fit se kam breakpoints chahiye.`}],
  recap:`Mobile-first: users, focus, halka CSS (min-width), performance. Mobile baatein: thumb zone, 44px targets, no hover, dheema net, keyboard, safe-area. Breakpoints content se. Fluid units, grid auto-fit, clamp, container queries (verify). Patterns: stack, drawer, table→cards. Bharat: low data, sasti Android, vernacular, OTP. Test asli phone + Slow 4G. Viewport meta.`,
  can:[`Mobile-first CSS likh sakte ho (base chhota, min-width se badhao).`, `Asli phone, throttle aur zoom ke saath responsive test chala sakte ho.`]},

{ i:10, slug:'usability-heuristics-testing', icon:'check', title:'Usability heuristics — Nielsen\'s 10 and quick usability testing',
  hook:`Gaadi kharidne se pehle **checklist** — brakes, tyres, mileage, seats. **Nielsen ke 10 heuristics** UI ke liye wahi checklist hain: **kisi bhi screen ko 10 sawalon se jaancho** aur **usability ki zyadatar galtiyan** pakad lo — bina bade research ke. Aur **"5 users"** ka niyam: **sirf 5 asli logon** par test karke **zyadatar badi dikkatein** dikh jaati hain. **Chhota, sasta, bahut kaam ka.**`,
  points:[
    `**Heuristic kya:** **thumb ke niyam** (rules of thumb) — **Jakob Nielsen** (1994) ke **10 usability heuristics.** Ye **sakht niyam nahi**, par **achhe design ki jaanch-suchi.** **Heuristic evaluation:** ek-do designer/developer in 10 par screen ko jaanchte aur **problems list** karte.`,
    `**1) System status dikhao (Visibility of system status):** user ko **hamesha pata ho kya ho raha** — loading spinner, progress, "Saved", order status. **Kharaab:** button dabaya, kuch hua ya nahi pata nahi.`,
    `**2) Asli duniya se mel (Match with the real world):** **user ki bhasha**, technical nahi — "Paisa bhejo" (not "Initiate transfer"), parichit icons, **Bharat ke sandarbh** (₹, tareekh DD/MM, "Pin code"). **Error code nahi, insaani bhasha.**`,
    `**3) User ka control aur azadi (User control & freedom):** **galti se nikalne ka raasta** — **Undo/Redo, Cancel, Back, Close.** "Emergency exit." **Kharaab:** confirm ke bina delete, band na hone wala popup.`,
    `**4) Consistency aur standards:** **ek jaisi cheez ek jaisi**, aur **platform ke niyam** (Jakob ka law). **Kharaab:** ek jagah "Save", doosri jagah "Submit", teesri jagah "Done" — same kaam ke liye.`,
    `**5) Galti rokna (Error prevention):** **galti hone se pehle** roko — **confirm** (destructive), **sahi input type/mask**, **disabled until valid**, **sensible defaults**, **autocomplete.** Behtar error message se **behtar galti hi na hone dena.**`,
    `**6) Yaad nahi, pehchano (Recognition rather than recall):** user ko **yaad rakhna na pade** — options **dikhao** (dropdown, recent items, suggestions), **context me madad**. **Kharaab:** "Pehle screen ka code yaad rakho."`,
    `**7) Lachilapan aur kaarykshamta (Flexibility & efficiency):** **naye** ke liye saral, **expert** ke liye shortcut (keyboard shortcuts, saved filters, quick actions, UPI "recent"). **Personalisation.**`,
    `**8) Saaf, kam design (Aesthetic & minimalist design):** **sirf zaroori jaankari** — har extra cheez **zaroori ko dabaati.** Hierarchy, whitespace (topic 1). **"Kam, par saaf."**`,
    `**9) Error pehchano, samjho, sudhaaro (Help users recover from errors):** **saaf bhasha** (code nahi), **kya galat hua**, **kaise theek karein.** "Password galat — 'Bhool gaye?' par click karo." Constructive, blame nahi.`,
    `**10) Madad aur dastavez (Help & documentation):** behtar ho ki **madad ki zaroorat hi na pade**, par jab ho — **dhoondhne layak, chhoti, kaam-kendrit** (tooltips, FAQ, onboarding hints, contextual help).`,
    `**Quick usability testing (guerrilla / 5 users):** **5-8 asli users** (apne target jaise — dost nahi agar target alag), **prototype ya live app**, **3-5 kaam** do ("500 rupaye bhejo"), **think aloud**, **tum chup chaap dekho/note.** **Nielsen ka dava:** 5 users **~85% usability problems** dikha dete (andaza; **sandarbh/nature par depend — verify karo**) — **zyada users se behtar: chhote-chhote kai round** (test → sudhaar → phir test).`,
    `**Test kaise chalayein:** (1) **Maksad/kaam** tay. (2) **Participants** (5). (3) **Script:** intro ("aapka test nahi, app ka hai"), kaam, follow-up. (4) **Madad mat karo**, **leading sawal nahi** ("Ye button saaf hai na?" nahi). (5) **Dekho:** kahan ruke, galat click, bhram, **bolne ke baad bhi.** (6) **Note** (screen recording, kuch **permission** ke saath). (7) **Patterns dhundo** (2-3 logon ko wahi dikkat = asli). (8) **Prioritise** (severity: kitna aam, kitna gambhir). (9) **Sudhaaro aur dobara.**`,
    `**Moderated vs unmoderated, remote:** **Moderated** (tum saath, gehri samajh), **unmoderated** (tools — Maze, UserTesting; **scale**, par gehrai kam), **remote** (Zoom/Meet + screen share). **Chhote project/student:** dost/parivaar se bhi shuru (par **target jaisa**).`,
    `**Severity rating (chhota):** **0-4:** 0 samasya nahi, 1 kosmetik, 2 chhoti, 3 badi (jald theek), 4 **catastrophe** (turant). **Pehle 3-4.** **Developer ke liye:** bug ticket ki tarah likho (**kahan, kya hua, kitne logon ko, kaise theek**).`,
    `**Galtiyan:** (1) **Khud par test** ("mujhe samajh aaya"). (2) **Leading sawal.** (3) **Test ke dauran madad** dena. (4) **Galat users** (target se alag). (5) **Sirf ek baar test**, sudhaar ke baad dobara nahi. (6) **Heuristics ko sakht niyam** maanna. (7) **Sab problems barabar.** (8) **Findings likhna nahi.** (9) **5 users ko "statistically proof"** maanna (ye pattern dhundne ka tareeka).`
  ],
  code:{demo:false, src:`# Nielsen ke 10 heuristics — screen jaanchne ki checklist (haan/nahi)

1  System status      Loading/progress/"Saved" dikhta hai?
2  Real world match   Bhasha user ki hai (jargon/code nahi)?
3  User control       Undo / Cancel / Back / Close milta hai?
4  Consistency        Ek kaam = ek naam / ek jaisa dikhna?
5  Error prevention   Confirm, sahi input type, disabled-until-valid?
6  Recognition>Recall Options dikhte hain (yaad nahi rakhna)?
7  Flexibility        Naye ke liye saral, expert ke liye shortcut?
8  Minimalist         Sirf zaroori dikhta hai?
9  Error recovery     Saaf message + kaise theek karein?
10 Help/docs          Madad dhoondhna aasaan (tooltips, FAQ)?

# 5-user usability test: script
Intro:   "Hum app ko jaanch rahe hain, aapko nahi. Galat jawab nahi hota. Bolte jaiye jo soch rahe hain."
Kaam 1:  "Raj ko 500 rupaye bhejiye."
Kaam 2:  "Pichhle mahine ka sabse bada kharch dhoondhiye."
Follow:  "Sabse mushkil kya laga?"   (leading nahi: "kya ye aasaan tha?" mat poochho)
Niyam:   madad nahi, beech me nahi tokna, chup chaap note.

# Findings table
| # | Samasya                        | Kitne log (5 me) | Severity (0-4) | Fix                         |
|---|--------------------------------|------------------|----------------|-----------------------------|
| 1 | PIN screen par ghabraye        | 4                | 3              | "PIN safe hai" line + icon  |
| 2 | Amount field me keyboard galat | 3                | 2              | inputmode="decimal"         |`, note:`Nielsen ke 10 heuristics jaanch-suchi hain, sakht niyam nahi. 5 users se bade pattern dikh jaate hain; chhote rounds me test, sudhaar, phir test. Leading sawal aur beech me madad mat do. 85% wala dava ek andaza hai, sandarbh par depend; verify karo.`},
  mistakes:[
    `**Khud par test** karna aur **leading sawal** poochhna ("ye aasaan hai na?"). Asli target users, kaam do, chup raho, "kya laga" poochho.`,
    `**Sab problems barabar maanna** aur **sudhaar ke baad dobara test na karna.** Severity (0-4) se prioritise; chhote rounds me test-sudhaar-test.`],
  quiz:[
    {q:`Nielsen ke kam se kam 5 heuristics batao.`, a:`System status dikhao; asli duniya se mel; user control/undo; consistency; error prevention; recognition > recall; flexibility; minimalist; error recovery; help/docs — koi bhi 5 samjhakar.`},
    {q:`5-user usability test kaise chalate hain?`, a:`5-8 target users, 3-5 kaam, think aloud, tum madad/leading sawal ke bina chup dekho, patterns (2-3 logon ko wahi dikkat) dhundo, severity se prioritise, sudhaaro aur dobara test.`}],
  recap:`Heuristics = jaanch-suchi (Nielsen 10): status, real world, control, consistency, prevention, recognition, flexibility, minimalist, recovery, help. Heuristic evaluation. 5-user test: kaam, think aloud, chup, no leading, patterns, severity, chhote rounds. Moderated/unmoderated. Findings table. 85% dava verify.`,
  can:[`Kisi screen ko Nielsen ke 10 heuristics se jaanch kar problems list kar sakte ho.`, `Prototype par 5-user usability test chala kar findings likh sakte ho.`]},

{ i:11, slug:'practice-redesign-indian-app-screen', icon:'tool', title:'Practice: redesign one screen of a popular Indian app (UPI, food delivery, edtech) and note what you improved',
  hook:`Cricket me **kisi bade khiladi ki shot** dekhkar **apni technique** sudharte ho. Design me bhi: **ek jaani-maani app ka ek screen** lo, **dekho kya achha, kya sudhar sakta**, aur **apna behtar version** banao — **har badlav ka "kyun" likhkar.** Ye **design-sense** aur **soch** dikhata, aur **interview me** "mujhe UX ki samajh hai" ka **saboot** hai. **Zaroori:** badlav ka **kaaran** — "mujhe pasand aaya" nahi.`,
  points:[
    `**Maksad:** **screen sudharna nahi sirf — sochna sikhna.** Output: **before/after + har badlav ka kaaran** (principle/heuristic/data ke saath). **Ye case study ka mini roop.** **Asli app ka copy nahi** — apna idea.`,
    `**App aur screen chuno:** **ek screen**, poori app nahi. Udaharan: **UPI** (payment screen, transaction history, PIN entry), **food delivery** (restaurant list, cart/checkout, order tracking), **edtech** (course page, lesson player, progress dashboard), **train/bus booking** (search results), **quick commerce** (cart). **Aisi screen jo tumne khud use ki aur jisme dikkat mahsoos hui.**`,
    `**Zaroori sawdhani (nakal/brand):** **kisi company ka logo/brand asset copy karke** "official" jaisa mat dikhao. Apne design ko **"concept redesign — unofficial, learning project"** likho; **apna naam/placeholder brand**, **asli logo/screenshots ka seedha istemaal nahi** (copyright/trademark). Kisi **asli app ki tarah** dikhane wali page **publish mat karo** — ye **seekhne ka concept** hai. **Safe raasta:** layout aur **flow apna**, branding **generic/placeholder.**`,
    `**Step 1 — Audit (sirf dekho):** screen ke **screenshot khud kheencho** (apne personal notes ke liye) aur **annotate** — kya **achha** (jo rakhoge), kya **dikkat**. **10 heuristics + principles** (topics 1-3, 10) se jaancho. **Asli users se poochho** (2-3 log): "yahan kya mushkil?" **Dikkat ki suchi.**`,
    `**Step 2 — Problem chuno (1-3):** **sabse badi dikkatein**, sab nahi. **Problem statement:** "[user] ko [kaam] karna hai par [rukawat], kyunki [kaaran]." **Sab kuch sudharne ki koshish nahi** — **focus.**`,
    `**Step 3 — Sketch/wireframe:** **3 alag idea** (haath se/Figma boxes) — **pehla achha nahi, sabse achha chuno.** **Low-fi pehle.** User flow badle to **flow** bhi.`,
    `**Step 4 — High-fi design (Figma):** **mobile frame (390)**, **8-pt grid**, **type scale**, **kam rang (60-30-10)**, **AA contrast**, **auto layout + components**, **sab states** (loading, error, empty). **Bharat ke sandarbh:** **Hindi/vernacular text lamba** aane par layout?, **chhoti screen (360)**, **dheema net** (skeleton), **sasta phone.**`,
    `**Step 5 — Prototype (chhota):** **ek flow** clickable. **2-3 logon** par test (**topic 10**). **Nateeja note:** kya sudhra, kya nahi.`,
    `**Step 6 — Document (asli kaam):** ek **page/slide-deck/Figma page** me: **(1) App + screen + kyun chuna.** **(2) Pehle (annotated screenshot — personal/learning use; ya apna sketch recreation).** **(3) Dikkatein (heuristic/principle ke naam ke saath).** **(4) Mere badlav — har badlav ke saath "kyun" aur "kaun sa principle".** **(5) Trade-offs** ("zyada info chhupayi, par discoverability gir sakti"). **(6) Test findings.** **(7) Seekh.**`,
    `**"Kyun" ka udaharan:** "**Pay button ko neeche (thumb zone) le gaya** — kyunki mobile par ungli neeche rehti (Fitts + thumb zone). **Amount field ko bada kiya, ₹ prefix** — kyunki ye **sabse zaroori** (hierarchy). **Error me 'Balance kam, ₹120 aur chahiye'** — kyunki **recovery** (heuristic 9)." **Har badlav ek soch.**`,
    `**Jaanch-suchi:** (1) **Ek screen**, 1-3 problems? (2) **Har badlav ka kaaran** (principle/heuristic)? (3) **States** design kiye? (4) **A11y** (contrast AA, touch 44, label)? (5) **8-pt grid/type scale/tokens?** (6) **Mobile + vernacular** ka dhyan? (7) **Test (2-3 log)?** (8) **Trade-offs** likhe? (9) **Brand/logo copy nahi, "unofficial concept" likha?** (10) **Before/after** saaf?`,
    `**Galtiyan:** (1) **Sirf "sundar banaya"** (kaaran nahi). (2) **Poori app** badalna. (3) **Asli logo/brand** ka copy aur "official jaisa" dikhana. (4) **States bhoolna.** (5) **Test na karna.** (6) **Trade-off na likhna.** (7) **Desktop par** design. (8) **Trend (neumorphism) ke peeche**, maksad nahi. (9) **Nayi flow banana** jo asli kaam ke liye nahi. (10) **Bharat ka sandarbh** andekha (sirf Western patterns).`
  ],
  code:{demo:false, src:`# Redesign case study ka dhaancha (1 page ya 5-6 slides)

Title:   "Concept redesign: [kaam ka naam] screen — unofficial learning project"
Note:    Ye kisi company se jura nahi. Branding generic/placeholder hai.

1) Kyun ye screen?
   "Main har hafte iska use karta hoon. Payment confirm karte waqt ghabrahat hoti hai."

2) Audit (heuristic / principle ke saath)
   - Amount field chhota, ₹ symbol nahi          -> Hierarchy (kya sabse zaroori?)
   - Pay button upar, ungli ke zone ke bahar       -> Fitts / thumb zone
   - Error: "Transaction failed (Code 5003)"       -> Heuristic 9 (error recovery)
   - 3 teen buttons barabar bhaar ke               -> Contrast / ek primary

3) Problem statement
   "Naye users ko paise bhejte waqt confirm karna mushkil lagta hai kyunki amount aur
    receiver ek nazar me clear nahi hote."

4) Mere badlav (har ek ka KYUN)
   | # | Badlav                              | Kyun / Principle                  |
   |---|-------------------------------------|-----------------------------------|
   | 1 | Amount bada + ₹ prefix, upar        | Hierarchy: sabse zaroori pehle     |
   | 2 | Pay button neeche (thumb zone)      | Fitts, mobile ergonomics           |
   | 3 | Receiver naam + avatar card         | Recognition > recall               |
   | 4 | Error: "Balance kam hai, Rs 120 aur chahiye. [Add money]" | Recovery (H9) |
   | 5 | Ek primary, baaki ghost             | Contrast, Hick's law               |

5) Test (3 log): 3/3 ne naye flow me jaldi confirm kiya; 1 ne pooch "PIN kab aayega?" -> hint add.
6) Trade-offs: Kam info dikhayi (saaf), par "details" ek tap door.
7) Seekh: Maine ... seekha.

# Figma file ke pages: Cover | Audit | Sketches | Design (390) | Prototype | Notes`, note:`Ek screen chuno, 1-3 problems par kaam karo, aur har badlav ka kaaran principle ya heuristic ke saath likho. Kisi company ka logo ya brand asset copy mat karo; apne concept ko unofficial learning project likho aur generic branding rakho. Test findings aur trade-offs jodo. Upar ke numbers udaharan hain.`},
  mistakes:[
    `**Sirf "sundar banaya"** likhna (kaaran nahi) aur **poori app badalna.** Ek screen, 1-3 problems, har badlav ka kaaran principle/heuristic ke saath.`,
    `**Asli company ka logo/brand copy** karke official jaisa dikhana aur **states/test/trade-offs** chhodna. "Unofficial concept" likho, generic branding rakho; states, test aur trade-offs shamil karo.`],
  quiz:[
    {q:`Redesign case study me kya-kya hona chahiye?`, a:`App+screen aur kyun, audit (heuristic/principle ke saath), problem statement, **har badlav ka "kyun"**, trade-offs, 2-3 users ka test, seekh, aur before/after. Brand/logo copy nahi, "unofficial concept" likha.`},
    {q:`Ek badlav ka achha "kyun" kaisa hota?`, a:`Principle/heuristic se jodkar: "Pay button thumb zone me — Fitts aur mobile ergonomics"; "Error me kitna chahiye aur Add money — recovery (heuristic 9)". "Mujhe pasand aaya" nahi.`}],
  recap:`Practice: ek jaani-maani app ka ek screen. Audit (10 heuristics + principles + 2-3 users) → 1-3 problems → 3 sketches → high-fi Figma (8pt, type scale, AA, states, vernacular) → chhota prototype + test → document (kyun, trade-offs). Unofficial concept, generic branding, logo copy nahi. Kaaran sabse zaroori.`,
  can:[`Ek screen ka audit karke 1-3 problems chun sakte ho aur apna redesign bana sakte ho.`, `Har design badlav ko principle ya heuristic ke saath justify kar sakte ho.`]},
];
