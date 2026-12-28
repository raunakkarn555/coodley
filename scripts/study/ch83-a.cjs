// Stage 6.1 · Chapter c6-1-2 Portfolio Website & GitHub · topics 0-3
const NOTE = 'Portfolio-page ka load test maine Chromium (Playwright) me network throttle (1.6 Mbps, 150 ms) lagakar kiya; git, README lint aur patch-flow asli local chale. Test images random-noise wali hain (asli photo se zyada bhaari, andaza: asli photo chhoti hogi), lazy-loading ka asar mixed hai. Recruiters kya dekhte, GitHub graph ka hiring par asar, LinkedIn/dev.to/Hashnode ke algorithm, badges ka shields.io (network) maine NAHI chalaya: wo "verify karo". "Asha" kalpanik hai. Ye career-guidance page hai, koi code-judge nahi; sujhav meri rai.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'monitor', title:'Portfolio website — clean, fast, mobile-responsive, shows 3 best projects',
  hook:`Portfolio ek online dukaan hai: tez khule, phone par bhi theek dikhe. Mera asli test (Chromium, 375 px mobile, network throttle 1.6 Mbps/150 ms): **"heavy" page (3 badi JPEG, kul ~8.5 MB, viewport meta nahi, 1200 px images) 41.8 s me load hua aur mobile par scrollWidth 3616 px (side-scroll). "light" page (3 webp, ~229 KB, viewport meta, lazy, 100% width) 0.2 s aur scrollWidth 375 (koi side-scroll nahi).** Dhyan: meri images random-noise thi (asli photo se bhaari) aur light page me lazy-loading thi.`,
  points:[
    `**Analogy:** chai ki tapri ka board: door se padha jaaye, jaldi dikhe. Do minute lage to grahak chala jaata.`,
    `**Purpose:** 3 sabse achhe projects ek jagah, link ke saath. Naya recruiter ek click me dekh le. (meri rai)`,
    `**Heavy test (asli):** 3 JPEG 1600x2400, kul 8,489 KB, width fixed 1200 px, viewport meta nahi. Throttled network par **load 41.8 s**, aur 375 px phone par **scrollWidth 3616** matlab side me gair-zaroori scroll.`,
    `**Light test (asli):** 3 webp 800 px, kul 229 KB, viewport meta, width 100 percent, loading=lazy. **Load 0.2 s, scrollWidth 375.**`,
    `**Seekh aur caveat:** light page ka 0.2 s kuch hissa lazy-loading ki wajah se (images ka load shuru ho kar baad me); isliye "load" event mixed number hai. Sahi tulna ke liye alag tool (Lighthouse) chahiye, maine nahi chalaya.`,
    `**Noise images:** random-noise JPEG asli photo se bhaari hoti; asli screenshots chhoti hongi (andaza). Dishaa sahi: badi image chhoti karo, webp/compressed.`,
    `**Mobile-responsive ke 3 niyam:** viewport meta tag, width 100 percent/max-width, grid ya flex jo chhoti screen par ek column ho.`,
    `**Clean:** ek hi hero (naam, ek line, links), phir 3 projects, phir contact. Animation ka dher nahi.`,
    `**3 projects kyu:** pichhle chapter ki tarah; gehre 3 chhote 8 se behtar (meri rai).`,
    `**Hosting:** static site GitHub Pages ya Netlify jaisi jagah muft chalti; **free-plan ki sharte badal sakti, verify karo, maine nahi chalaya.**`,
    `**Nahi chalaya:** Lighthouse score, asli phones, SEO, recruiters ka portfolio kholna ya nahi. **Verify karo.**`,
    `**Galtiyan:** (1) **MB ki images seedhi dalna.** (2) **Viewport meta bhoolna.** (3) **10 projects ki bheed.** (4) **Tootta live link.** (5) **Mere noise-image test ko asli photo ka number maan lena.**`
  ],
  code:{demo:false, src:`<!-- Real test (Chromium 375px, throttle 1.6 Mbps / 150 ms) -->
<!-- heavy: 3 JPEG ~8.5 MB total, img width:1200px, no viewport meta -> load 41.8 s, scrollWidth 3616 -->
<!-- light: 3 webp ~229 KB, img width:100%, loading=lazy, viewport meta -> load 0.2 s, scrollWidth 375 (lazy affects "load") -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<img src="light/p0.webp" loading="lazy" width="800" height="533" alt="Project screenshot">`, note:NOTE},
  mistakes:[
    `**Badi images seedhi lagana.** Mere heavy test me 8.5 MB se 41.8 s.`,
    `**Viewport meta na lagana.** Phone par side-scroll (scrollWidth 3616).`],
  quiz:[
    {q:`Mobile par side-scroll kyu aaya (mere test me)?`, a:`**Viewport meta nahi tha aur images 1200 px fixed thi.**`},
    {q:`Light page ka 0.2 s ka caveat?`, a:`**Lazy-loading ki wajah se load event jaldi; sahi tulna ke liye Lighthouse jaisa tool.**`}],
  recap:`Tapri analogy, purpose, heavy test, light test, caveat, noise images, responsive niyam, clean, 3 projects, hosting, nahi chalaya, galtiyan.`,
  can:[`Portfolio ko tez aur mobile-friendly rakhne ke niyam bata sakte ho.`, `Meri test ki seema samjha sakte ho.`]},

{ i:1, icon:'cube', title:'Portfolio projects — each with: live demo, GitHub link, screenshot, tech stack, what you learned',
  hook:`Har project card me paanch cheezein: live demo, GitHub link, screenshot, tech stack, aur "kya seekha". Mera asli test: pichhle page ka **light page (webp screenshot, width/height diye) mobile par 375 px me fit; heavy me screenshot ne page ko 3616 px chauda kar diya.** Aur resume wala sabak: **link ko dikhne wale text me likho; sirf anchor par link karne se plain-text parser ko URL nahi dikha (asli test, pichhla chapter).**`,
  points:[
    `**Analogy:** property ka brochure: tasveer, jagah, suvidhayein, aur kharidne ka tareeka (link).`,
    `**Card ka dhaancha (meri rai):** naam, ek line, screenshot, tech stack, live demo link, GitHub link, 2-3 line "kya seekha".`,
    `**Live demo:** chalta hua link; bhejne se pehle khud kholo. Free hosting par app so jaye to pehli baar dheere (andaza, verify karo).`,
    `**GitHub link:** seedha repo ka, profile ka nahi. README achha ho (agle pages).`,
    `**Screenshot (asli seekh):** width/height attribute do aur chhoti webp use karo; mere test me heavy images se page 41.8 s aur side-scroll.`,
    `**Tech stack:** 3-5 tags; resume ke skills se milna chahiye.`,
    `**Kya seekha:** ek sachchi mushkil aur uska hal ("race condition mili, lock se hal"). Yahin tum doosron se alag dikhte (meri rai).`,
    `**Link ka text:** URL dikhne wale text me bhi likho; mere resume-PDF test me sirf anchor text se URL plain text me nahi aaya. Web page par bhi accessible, jaise "GitHub: github.com/..".`,
    `**Metrics:** sach me naapi hui hi likho; kalpanik numbers nahi. Bina context ka bada number mat.`,
    `**Order:** sabse mazboot pehle.`,
    `**Nahi chalaya:** analytics, kaun sa project click hota, recruiters ka behavior. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf screenshot, link nahi.** (2) **Tootta demo.** (3) **"Seekha" ki jagah feature ki list.** (4) **Badi image.** (5) **Jhootha metric.**`
  ],
  code:{demo:false, src:`<!-- Project card pattern (fictional) -->
<article>
  <h3>Coodley Clone</h3>
  <p>React, Node.js, MongoDB</p>
  <img src="light/p0.webp" width="800" height="533" alt="Screenshot of the dashboard" loading="lazy">
  <p>Live: <a href="https://example.com">example.com</a> | Code: <a href="https://github.com/ashaverma/coodley-clone">github.com/ashaverma/coodley-clone</a></p>
  <p>Learned: fixed a race condition in token refresh using a lock.</p>
</article>`, note:NOTE},
  mistakes:[
    `**Sirf screenshot, koi demo ya repo link nahi.** Dekhne wala kuch parakh nahi pata.`,
    `**"Kya seekha" ki jagah features ki list.** Seekh dikhna chahiye.`],
  quiz:[
    {q:`Project card me kitni cheezein?`, a:`**Live demo, GitHub link, screenshot, tech stack, kya seekha.**`},
    {q:`Screenshot kaisa?`, a:`**Chhoti compressed (webp) aur width/height ke saath; mere test me badi image se 41.8 s.**`}],
  recap:`Brochure analogy, dhaancha, live demo, GitHub, screenshot, tech stack, kya seekha, link text, metrics, order, nahi chalaya, galtiyan.`,
  can:[`Project card likh sakte ho.`, `Link aur screenshot ki sahi aadat bata sakte ho.`]},

{ i:2, icon:'branch', title:'GitHub profile — profile README, pinned repos, green commit graph, good commit messages',
  hook:`GitHub profile aapka doosra resume hai. Mera asli git test: **commit ka author date aur committer date ko GIT_AUTHOR_DATE se khud 2024-03-01 par set kar diya; git log me wahi dikha.** Yaani **commit graph ke dates banaye ja sakte hain, isliye "green graph" koi pakka saboot nahi hai** (graph ka GitHub par asli hisaab alag, maine nahi chalaya). Isliye asli kaam, achhe commit message aur pinned repos zyada maayne rakhte (meri rai).`,
  points:[
    `**Analogy:** dukaan ka shutter: andar jaane se pehle bahar se dikhta hai. Profile bhi pehli jhalak.`,
    `**Profile README:** ek chhota repo (username/username) ka README: naam, ek line, 3 projects, contact (meri rai). GitHub ye profile par dikhata, verify karo.`,
    `**Pinned repos:** 3-6 sabse achhe; har ek me achha README.`,
    `**Green graph (asli test):** maine ek commit ko GIT_AUTHOR_DATE aur GIT_COMMITTER_DATE se 2024-03-01 par commit kiya; git log me "2024-03-01" dikha. Matlab dates badle ja sakte.`,
    `**Seekh:** graph ko bharne ke liye jhoothe commits na karo; dekhne wala itna bhi jaanta ho sakta. Asli roz ka chhota kaam behtar. **GitHub graph ke niyam (kaun se commit gine jaate) maine nahi chalaye, verify karo.**`,
    `**Commit message (mera udaharan):** ek commit message "fix" tha, doosra "Add login validation for empty email". Doosra bataata hai kya hua.`,
    `**Achha message:** pehli line chhoti, imperative ("Add", "Fix"), kya aur kyu. (meri rai)`,
    `**Ek commit = ek kaam:** 40 files ek saath "update" nahi.`,
    `**Repo naam:** coodley-clone jaisa saaf, "test2" nahi.`,
    `**Bio aur link:** ek line aur portfolio URL.`,
    `**Nahi chalaya:** GitHub ka asli contribution graph, recruiters profile kaise dekhte, stars ka asar. **Verify karo.**`,
    `**Galtiyan:** (1) **Graph bharne ke liye faltu commits.** (2) **"fix", "update" messages.** (3) **Adhure projects pin karna.** (4) **Keys ya password commit karna.** (5) **Mere backdate test ko GitHub ka graph maan lena.**`
  ],
  code:{demo:false, src:`# Real local test (git 2.43): author/committer date can be set by the committer
GIT_AUTHOR_DATE="2024-03-01T10:00:00" GIT_COMMITTER_DATE="2024-03-01T10:00:00" git commit -m "fix"
git commit -m "Add login validation for empty email"
git log --format='%ad | %cd | %s' --date=short
# 2026-11-25 | 2026-11-25 | Add login validation for empty email
# 2024-03-01 | 2024-03-01 | fix
# (how GitHub counts the contribution graph: NOT tested)`, note:NOTE},
  mistakes:[
    `**Graph bharne ke liye faltu commits.** Dates banaye ja sakte (mera test), saboot nahi.`,
    `**Password/API key commit karna.** Hamesha secrets alag rakho.`],
  quiz:[
    {q:`Mera git test kya dikhata?`, a:`**Commit dates GIT_AUTHOR_DATE se badle ja sakte; green graph pakka saboot nahi.**`},
    {q:`Achha commit message?`, a:`**Chhoti pehli line, "Add/Fix" se, kya aur kyu (jaise "Add login validation for empty email").**`}],
  recap:`Shutter analogy, profile README, pinned, graph test, seekh, commit message, achha message, ek commit, repo naam, bio, nahi chalaya, galtiyan.`,
  can:[`Profile README aur pinned repos set kar sakte ho.`, `Achha commit message likh sakte ho.`]},

{ i:3, icon:'book', title:'GitHub README best practices — header image, badges, demo GIF, installation, usage, tech stack',
  hook:`README repo ka darwaza hai. Maine ek chhota README linter likha (mera toy, GitHub ka nahi): **achhe README me tech stack/installation/usage teeno sections mile, 2 code blocks, 1 image; kharab README (sirf "project / my project for college") me teeno sections missing, 0 code block.** Aur ek asli jaal: **demo GIF ka relative path (docs/demo.gif) file na ho to "broken"; file daalne par theek.** Aur **plain python-markdown fenced code (triple backtick) ko tab tak <pre> nahi banata jab tak fenced_code extension na ho (0 vs 2).**`,
  points:[
    `**Analogy:** dukaan ka menu: pehle pata chale kya milta hai, kaise ordering hoti hai.`,
    `**Kya ho (syllabus):** header image, badges, demo GIF, installation, usage, tech stack.`,
    `**Mera linter (toy):** README me "tech stack", "installation", "usage" headings dhundta, images ginta, relative image paths ka file-check, code blocks ginta.`,
    `**Achha README (mera udaharan):** missing 0, images 1, code blocks 2, live link haan.`,
    `**Kharab README (mera):** missing 3 (tech stack, installation, usage), images 0, code blocks 0, link nahi.`,
    `**Broken image (asli):** README me ![demo](docs/demo.gif) tha par file nahi thi, linter ne "broken" bola; GIF file daalne par broken khaali.`,
    `**Fenced code (asli):** python-markdown ne bina fenced_code extension ke triple-backtick blocks ko <pre> nahi banaya (0); extension ke saath 2. GitHub ka renderer alag hai, usko maine nahi chalaya, verify karo.`,
    `**Installation:** kadam-kadam, copy-paste command. Naye insaan ke liye ek saaf shuruat.`,
    `**Usage:** ek chhota udaharan aur ek screenshot ya GIF.`,
    `**Badges:** build/licence jaise; **shields.io par depend, network chahiye, maine nahi chalaya, verify karo.** Zyada badges bhi shor ban sakte.`,
    `**Nahi chalaya:** GitHub ka asli render, badges, GIF ka size/load. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf ek line ka README.** (2) **Image ka path galat/file commit na karna.** (3) **Installation me kadam chhodna.** (4) **Badges ka dher.** (5) **Mere linter ko GitHub ka standard maan lena.**`
  ],
  code:{demo:false, src:`# Real run of my toy README lint (not a GitHub rule)
# good: missing=[], images=1, code_blocks=2, has_link=True
# bad ("# project / my project for college"): missing=['tech stack','installation','usage'], images=0, code_blocks=0
# relative image docs/demo.gif missing -> broken=['docs/demo.gif']; after adding file -> []
# python-markdown: fenced blocks -> <pre> count 0 without fenced_code, 2 with it
# Coodley Clone
![demo](docs/demo.gif)
## Tech stack
## Installation
## Usage`, note:NOTE},
  mistakes:[
    `**Image ka relative path galat ya file commit nahi ki.** Mere linter ne broken pakda.`,
    `**Installation ke kadam chhodna.** Naya insaan atak jaata.`],
  quiz:[
    {q:`README me kaun se sections?`, a:`**Tech stack, installation, usage (aur header image, demo GIF, badges).**`},
    {q:`Relative image kab tootti?`, a:`**Jab file repo me nahi hai; mere linter ne broken bataya.**`}],
  recap:`Menu analogy, kya ho, linter, achha, kharab, broken image, fenced code, installation, usage, badges, nahi chalaya, galtiyan.`,
  can:[`Achha README likh sakte ho.`, `README ki aam galtiyan pakad sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
