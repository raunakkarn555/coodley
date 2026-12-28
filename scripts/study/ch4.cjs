// Stage 1.2 · Chapter c1-2-2 (Flexbox — Complete Reference) · topics 0-10
module.exports = [
{ i:0, slug:'flexbox-mental-model', icon:'flex', title:'Flexbox mental model — flex container vs flex items, main axis vs cross axis',
  hook:`Railway platform par khadi **train** socho. Poori train ek **container** hai aur har **dibba** ek item. Dibbe ek line me jude hain — train ki ye **disha** (engine se guard tak) hai **main axis**. Dibbe ke andar upar-neeche seat aur berth ki taraf jo disha hai wo hai **cross axis**. Flexbox sikhna matlab bas in do disha ko pehchanna — baaki sab property inhi do ke naam par bani hain.`,
  points:[
    `**Flex container** = wo parent jis par [[display:flex]] lagaya. **Flex items** = us parent ke **seedhe bachche** (direct children). Pote-pote (grandchildren) par kuch asar nahi padta — unke liye alag [[display:flex]] lagana padega.`,
    `**Main axis** = items jis disha me line banate hain. Default [[flex-direction:row]] me ye **left se right** hai. **Cross axis** = main ke **seedhe 90 degree** wali disha (default me upar se neeche).`,
    `Yaad rakhne ka niyam: **[[justify-*]] = main axis**, **[[align-*]] = cross axis**. [[justify-content]] items ko main axis par, [[align-items]] cross axis par rakhta hai.`,
    `Container ki properties: [[flex-direction]], [[flex-wrap]], [[justify-content]], [[align-items]], [[align-content]], [[gap]]. Item ki properties: [[flex-grow]], [[flex-shrink]], [[flex-basis]] (teeno ka shorthand [[flex]]), [[align-self]], [[order]].`,
    `[[display:flex]] container ko **block-level** banata hai (poori chaudai leta hai). [[display:inline-flex]] use **inline-level** banata hai (sirf content jitni jagah, text ke saath baith sakta hai).`,
    `Flex item par [[float]], [[clear]] aur [[vertical-align]] **kaam nahi karte**. Item ke margin aapas me **collapse nahi** hote. Container ke andar seedha likha text bhi ek anonymous item ban jata hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .box{display:flex;gap:8px;height:110px;padding:8px;border:2px dashed #888}
  .item{width:70px;display:grid;place-items:center;color:#fff;font-weight:700;border-radius:8px}
  .a{background:#0a7a5a}.b{background:#5b21b6}.c{background:#c2410c}
</style>
<p>Main axis: left se right. Cross axis: upar se neeche.</p>
<div class="box">
  <div class="item a">1</div><div class="item b">2</div><div class="item c">3</div>
</div>`, note:`Teeno dibbe ek line me aaye aur lambai poori box ki mili (cross axis par stretch) — bas [[display:flex]] ka kamaal.`},
  mistakes:[`[[display:flex]] **bachchon par** laga dena. Ye hamesha **parent** par lagta hai — bachche apne aap item ban jaate hain.`, `Soch lena ki grandchildren bhi flex item ban gaye. Sirf **seedhe bachche** items hote hain; beech me ek wrapper aaye to uska apna [[display:flex]] chahiye.`],
  quiz:[{q:`[[justify-content]] aur [[align-items]] me se kaun main axis par kaam karta hai?`, a:`[[justify-content]] main axis par; [[align-items]] cross axis par (default row me main = left-right, cross = upar-neeche).`},{q:`Container ke andar ek [[div]] hai aur us [[div]] ke andar 3 [[span]]. [[display:flex]] parent par lagaya. Items kitne hain?`, a:`Sirf wo ek [[div]]. [[span]] us div ke bachche hain, container ke nahi — unhe item banane ke liye div par bhi [[display:flex]] lagao.`}],
  recap:`Container par [[display:flex]]; bachche items; main axis = line ki disha, cross axis = uske seedhe. justify = main, align = cross.`,
  can:[`Kisi bhi flex layout me main aur cross axis pehchan sakte ho`, `Bata sakte ho ki kaun si property container ki hai aur kaun si item ki`] },

{ i:1, slug:'flex-direction', icon:'move', title:'flex-direction — row, row-reverse, column, column-reverse',
  hook:`School assembly me bachche kabhi **seedhi line** (left se right) me khade hote hain, kabhi **ulti line** me (jo pehle tha wo ab aakhir me), kabhi **ek ke peeche ek** (upar se neeche). [[flex-direction]] bas yahi batata hai — items kis disha me line banayenge, yaani **main axis kaun si hogi**.`,
  points:[
    `[[row]] (default) — items left se right (jis bhasha ki likhai left-to-right ho, jaise Hindi/English). Main axis = horizontal.`,
    `[[row-reverse]] — wahi line, par ulti: pehla item **right** par, aakhri **left** par. Start aur end dono side badal jaate hain.`,
    `[[column]] — items upar se neeche. Ab main axis **vertical** ho gayi aur cross axis horizontal.`,
    `[[column-reverse]] — neeche se upar. Chat-box jaisi cheezon me kaam aata hai (naya message neeche).`,
    `Direction badalte hi **justify aur align ka matlab badal jaata hai**: [[column]] me [[justify-content]] ab **upar-neeche** chalata hai aur [[align-items]] **left-right**. Isliye pehle axis socho, phir property.`,
    `Shorthand: [[flex-flow: column wrap]] = [[flex-direction]] + [[flex-wrap]] ek saath. [[column]] me [[justify-content]] ka asar tabhi dikhta hai jab container ki **height** items se zyada ho.`,
    `Accessibility: [[*-reverse]] sirf **dikhne ka order** badalta hai. Keyboard ka Tab order aur screen reader HTML ke order me hi chalte hain — isliye bahut ulat-palat mat karo.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .w{display:flex;flex-wrap:wrap;gap:10px}
  .f{display:flex;gap:4px;width:140px;height:100px;padding:4px;border:2px dashed #888}
  .f i{display:grid;place-items:center;min-width:28px;min-height:28px;background:#0a7a5a;color:#fff;font-style:normal;font-weight:700;border-radius:6px}
  .r{flex-direction:row}.rr{flex-direction:row-reverse}.c{flex-direction:column}.cr{flex-direction:column-reverse}
</style>
<div class="w">
  <div class="f r"><i>1</i><i>2</i><i>3</i></div><div class="f rr"><i>1</i><i>2</i><i>3</i></div>
  <div class="f c"><i>1</i><i>2</i><i>3</i></div><div class="f cr"><i>1</i><i>2</i><i>3</i></div>
</div>`, note:`Pehla = row, doosra = row-reverse, teesra = column, chautha = column-reverse. Number 1 kahan gaya, dekho.`},
  mistakes:[`[[column]] lagake [[justify-content:center]] se **beech me** laane ki koshish, jabki container ki height hi nahi di. Height ho tabhi upar-neeche ka free space banta hai.`, `[[row-reverse]] se poora order badal dena aur Tab dabane par focus ulta-seedha kudta dekh ke hairaan hona. Order ka kaam HTML me hi karo.`],
  quiz:[{q:`[[flex-direction:column]] lagane ke baad kaun si property upar-neeche chalegi — [[justify-content]] ya [[align-items]]?`, a:`[[justify-content]]. Column me main axis vertical ho jaati hai, aur justify hamesha main axis ka hota hai.`}],
  recap:`row/column se main axis tay hoti hai; reverse sirf dikhne ka order ulta karta hai; direction badli to justify aur align ka matlab bhi badla.`,
  can:[`Row aur column layout dono flex se bana sakte ho`, `Bata sakte ho ki [[*-reverse]] kab thik hai aur kab accessibility ke liye nuksan`] },

{ i:2, slug:'justify-content', icon:'sliders', title:'justify-content — flex-start, center, flex-end, space-between, space-around, space-evenly',
  hook:`Shaadi ke pandal me sau kursiyan nahi, bas dus kursiyan laga di aur baaki **khaali jagah** bachi hai. Ab tum tay karte ho: sab kursiyan **ek kone** me, **beech** me, **dono kinaaron** par, ya khaali jagah **barabar baant** do. [[justify-content]] ye hi khaali jagah ka baantwara hai — **main axis** par.`,
  points:[
    `[[flex-start]] (default) — sab items main axis ki shuruaat par chipak ke; khaali jagah aakhir me.`,
    `[[center]] — items beech me; khaali jagah dono taraf barabar. [[flex-end]] — items aakhir ki taraf; khaali jagah shuru me.`,
    `[[space-between]] — pehla item shuru par, aakhri item end par, baaki ke **beech ke gap barabar**. Edges par koi gap nahi. Navbar ke liye sabse popular.`,
    `[[space-around]] — har item ke **dono taraf** barabar jagah. Isliye beech ka gap, kinaare ke gap se **double** dikhta hai.`,
    `[[space-evenly]] — kinaaron aur beech ke **saare gap bilkul barabar**.`,
    `Ye sab tabhi dikhega jab items ke baad **khaali jagah bachi ho**. Agar items ne poori line bhar di hai (ya [[flex:1]] se jagah le li), to justify-content ko baantne ko kuch nahi bachta.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .r{display:flex;border:2px dashed #888;margin:2px 0 8px;padding:4px}
  .r i{width:44px;height:30px;display:grid;place-items:center;background:#5b21b6;color:#fff;font-style:normal;border-radius:6px}
  small{font:600 12px monospace;color:#555}
</style>
<small>flex-start</small><div class="r" style="justify-content:flex-start"><i>1</i><i>2</i><i>3</i></div>
<small>center</small><div class="r" style="justify-content:center"><i>1</i><i>2</i><i>3</i></div>
<small>space-between</small><div class="r" style="justify-content:space-between"><i>1</i><i>2</i><i>3</i></div>
<small>space-around</small><div class="r" style="justify-content:space-around"><i>1</i><i>2</i><i>3</i></div>
<small>space-evenly</small><div class="r" style="justify-content:space-evenly"><i>1</i><i>2</i><i>3</i></div>`, note:`space-around me kinaare ka gap chhota aur beech ka double hai; space-evenly me sab barabar — dhyan se dekho.`},
  mistakes:[`[[align-items]] ki jagah [[justify-content]] (ya ulta) likh dena. Yaad rakho: justify = **main axis**, align = **cross axis**.`, `[[space-between]] ke baad bhi gap na dikhna — container ki chaudai hi items jitni hai. Container ko jagah do ya [[width]] check karo.`],
  quiz:[{q:`[[space-around]] aur [[space-evenly]] me farak kya hai?`, a:`[[space-around]] me har item ke dono taraf barabar jagah hoti hai, to kinaare par aadha gap aur beech me poora; [[space-evenly]] me kinaare aur beech ke saare gap barabar.`}],
  recap:`justify-content = main axis par khaali jagah ka baantwara: start, center, end, between, around, evenly.`,
  can:[`Navbar me logo ko left aur links ko right [[space-between]] se bhej sakte ho`, `Items ko ek line me beech me laa sakte ho`] },

{ i:3, slug:'align-items', icon:'align', title:'align-items — flex-start, center, flex-end, stretch, baseline',
  hook:`Dukaan ki ek shelf par alag-alag unchai ke dabbe rakhe hain. Tum chaho to sab ko **shelf ke neeche** chipka do, **upar** se latka do, **beech** me rakh do, ya dabbe ko itna **kheench** do ki shelf tak aa jaye. Aur ek aakhri tareeka: sabke **naam ki line** (text ka neeche wala hissa) ek seedh me rakh do. [[align-items]] ye sab karta hai — **cross axis** par, **saare items ke liye ek saath**.`,
  points:[
    `[[stretch]] (default) — item cross axis par poora **kheench** jata hai, line ki unchai tak. Ye tabhi hota hai jab item ki height ([[height]]) khud na di ho ([[auto]] ho). Isliye bina kuch kiye flex me cards **barabar unchai** ke dikhte hain.`,
    `[[flex-start]] — items cross axis ki shuruaat par (row me **upar**). Unki apni unchai rehti hai.`,
    `[[center]] — cross axis ke beech me. **Vertical centering** ka sabse aasan tareeka: [[display:flex; align-items:center]].`,
    `[[flex-end]] — cross axis ke end par (row me **neeche**).`,
    `[[baseline]] — items ka **text ki baseline** (akshar jis imaginary line par baithte hain) ek seedh me. Alag font-size ke text wale items ko saath me jodte waqt kaam aata hai (jaise bada price aur chhota \"/month\").`,
    `Sirf **ek item** ko alag rakhna ho to container ka align-items nahi, item par [[align-self]] lagate hain (agle-agle topics me).`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .w{display:flex;flex-wrap:wrap;gap:8px}
  .r{display:flex;width:128px;height:100px;border:2px dashed #888;padding:3px}
  .r i{background:#0a7a5a;color:#fff;font-style:normal;padding:2px 8px;border-radius:6px}
  .r i:nth-child(2){font-size:22px;background:#c2410c}
  small{display:block;font:600 11px monospace;color:#555}
</style>
<div class="w">
  <div><small>stretch</small><div class="r" style="align-items:stretch"><i>A</i><i>B</i><i>C</i></div></div>
  <div><small>flex-start</small><div class="r" style="align-items:flex-start"><i>A</i><i>B</i><i>C</i></div></div>
  <div><small>center</small><div class="r" style="align-items:center"><i>A</i><i>B</i><i>C</i></div></div>
  <div><small>flex-end</small><div class="r" style="align-items:flex-end"><i>A</i><i>B</i><i>C</i></div></div>
  <div><small>baseline</small><div class="r" style="align-items:baseline"><i>A</i><i>B</i><i>C</i></div></div>
</div>`, note:`B ka font bada rakha hai — baseline wale dabbe me A, B, C ke akshar ek seedh me baithe dikhenge.`},
  mistakes:[`Item par fixed [[height]] de ke phir [[stretch]] ka intezaar karna. Height di hai to item kheench hi nahi sakta — [[height:auto]] rakho.`, `Container ki height na hone par [[align-items:center]] ka asar na dikhna — cross axis par free space tabhi banti hai jab container item se lamba ho.`],
  quiz:[{q:`Flex row me sab cards ki height barabar kyun dikhti hai, jabki humne height di hi nahi?`, a:`Kyunki [[align-items]] ka default [[stretch]] hai — har item cross axis par line ki unchai tak kheench jata hai.`}],
  recap:`align-items = cross axis par sab items ki jagah: stretch (default), start, center, end, baseline.`,
  can:[`Kisi bhi item ko container me vertically center kar sakte ho`, `Barabar unchai wale cards bina height diye bana sakte ho`] },

{ i:4, slug:'align-content', icon:'layers', title:'align-content — when flex-wrap is on, aligns multiple rows',
  hook:`Almari me kai **shelves** hain. [[align-items]] ek shelf ke **andar** ka saaman sajata hai. [[align-content]] **shelves ko almari ke andar** sajata hai — sab upar, beech me, ya barabar doori par. Isliye ye tabhi kaam karta hai jab **ek se zyada shelf (line)** ho.`,
  points:[
    `Teen shartein ek saath chahiye: (1) [[flex-wrap:wrap]] ho, (2) items itne hon ki **kam se kam do line** ban jaye, (3) container me cross axis par **extra jagah** ho (jaise fixed [[height]]).`,
    `Agar ek hi line hai (ya [[nowrap]]), to [[align-content]] **bekaar** hai. Us waqt [[align-items]] se kaam chalao.`,
    `Maan wahi hain jo [[justify-content]] ke hain, bas cross axis par: [[flex-start]], [[flex-end]], [[center]], [[space-between]], [[space-around]], [[space-evenly]], aur [[stretch]].`,
    `Default behaviour [[stretch]] jaisa hai: khaali jagah **lines me baant di jati hai** aur har line lambi ho jati hai. Isliye wrap wale container ko bada height do to lines ke beech bade gap dikh jaate hain — aksar ye surprise hota hai.`,
    `[[align-items]] **ek line ke andar** items ko cross axis par rakhta hai; [[align-content]] **poori lines** ko container me. Dono saath chal sakte hain.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .w{display:flex;gap:8px;flex-wrap:wrap}
  .c{display:flex;flex-wrap:wrap;width:140px;height:150px;border:2px dashed #888;padding:3px;gap:4px}
  .c i{width:60px;height:22px;background:#5b21b6;color:#fff;font-style:normal;text-align:center;border-radius:5px}
  small{display:block;font:600 11px monospace;color:#555}
</style>
<div class="w">
  <div><small>stretch (default)</small><div class="c"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
  <div><small>flex-start</small><div class="c" style="align-content:flex-start"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
  <div><small>center</small><div class="c" style="align-content:center"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
  <div><small>space-between</small><div class="c" style="align-content:space-between"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
</div>`, note:`Paanch items teen line me gire. Lines ko upar, beech me ya baant kar dekho.`},
  mistakes:[`[[flex-wrap]] ke bina [[align-content]] lagana aur sochna ki kuch hua nahi — ye sirf multi-line container me kaam karta hai.`, `[[align-content]] aur [[align-items]] ko ek hi samajhna. Ek line ke andar = items; lines ka baantwara = content.`],
  quiz:[{q:`[[align-content]] kab asar nahi karta?`, a:`Jab container me sirf ek line ho (jaise [[nowrap]]) ya cross axis par extra jagah hi na ho.`}],
  recap:`align-content = multi-line flex container me poori lines ko cross axis par baantna; ek line ho to bekaar.`,
  can:[`Wrap wale container me lines ke beech ka gap control kar sakte ho`] },

{ i:5, slug:'flex-wrap', icon:'wrap', title:'flex-wrap — nowrap, wrap, wrap-reverse',
  hook:`Railway platform par jab bheed zyada ho jaati hai to log ek line me khade rehne ki jagah **agli line** shuru kar dete hain. Flexbox me default ye hai ki sab ek hi line me khade rahenge chahe kitne bhi aa jayein. [[flex-wrap]] items ko izaazat deta hai ki jagah kam pade to **neeche wali nayi line** me chale jayein.`,
  points:[
    `[[nowrap]] (default) — sab items **ek hi line** me. Jagah kam padi to items **sikud** jaate hain ([[flex-shrink]]); aur sikudne ki had ho gayi to container se **bahar nikal** jaate hain.`,
    `[[wrap]] — jagah na bache to item agli line me jaata hai. Naye line **cross axis ki disha** me banti hai (row me neeche).`,
    `[[wrap-reverse]] — wahi, par nayi lines **ulti disha** me (row me upar ki taraf). Cross start aur cross end swap ho jaate hain.`,
    `Shorthand: [[flex-flow: row wrap]] — [[flex-direction]] aur [[flex-wrap]] ek hi line me.`,
    `Responsive card row ka mantra: container par [[flex-wrap:wrap]] aur har card par [[flex: 1 1 220px]] — card kam se kam ~220px rahega, jagah ho to badhega, nahi to neeche jayega. **Media query ke bina** layout badal jata hai.`,
    `Dhyan: har line **apni alag** hoti hai. Aakhri line ke items upar wali line ke columns se **seedh me nahi** aate — ye flex ki seema hai (grid me ye nahi hota).`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .c{display:flex;gap:6px;width:260px;padding:4px;border:2px dashed #888;margin:2px 0 8px}
  .c i{width:70px;height:28px;background:#0a7a5a;color:#fff;font-style:normal;display:grid;place-items:center;border-radius:5px}
  small{font:600 11px monospace;color:#555}
</style>
<small>nowrap — sab sikud gaye</small><div class="c"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div>
<small>wrap — agli line me gaye</small><div class="c" style="flex-wrap:wrap"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div>
<small>wrap-reverse — line upar ki taraf</small><div class="c" style="flex-wrap:wrap-reverse"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div>`, note:`Paanch item 70px ke the, par nowrap me ~44px tak sikud gaye. wrap me wo 70px hi rahe aur agli line me gaye.`},
  mistakes:[`Items ko [[width]] de ke [[flex-wrap]] lagana bhool jana aur phir sochna ki mobile par bahar kyun nikal rahe hain.`, `Soch lena ki [[wrap]] me aakhri line ke items upar ke items ke niche seedh me aayenge. Wo apni line me hi jagah lete hain — columns jaisa grid chahiye to Grid use karo.`],
  quiz:[{q:`Bina media query ke cards ko mobile par neeche aur desktop par saath-saath kaise laoge?`, a:`Container par [[display:flex; flex-wrap:wrap; gap]] aur cards par [[flex: 1 1 240px]] — jagah kam padi to card agli line me chale jayenge.`}],
  recap:`nowrap = ek line (sikudo/overflow), wrap = nayi line, wrap-reverse = ulti disha me nayi line; [[flex-flow]] shorthand hai.`,
  can:[`Mobile par apne aap neeche girne wali card row bana sakte ho`] },

{ i:6, slug:'gap-c2', icon:'maximize', title:'gap — row-gap, column-gap, the gap shorthand',
  hook:`Rangoli ke diye kabhi **ek dusre se chipak** ke nahi rakhte — beech me barabar doori chhodte hain. Pehle web developer har item par [[margin]] laga ke ye doori banate the aur phir pehle/aakhri item par alag haath se thik karte the. [[gap]] ne ye jhanjhat khatam kar diya: container par **ek line**, items ke **beech** me barabar doori.`,
  points:[
    `[[gap: 16px]] — dono taraf (row aur column) ke beech 16px. [[gap: 12px 24px]] — pehla maan **row-gap** (do line ke beech ki doori, vertical), doosra **column-gap** (do item ke beech ki doori, horizontal).`,
    `[[row-gap]] aur [[column-gap]] alag-alag bhi likh sakte ho. Ye naam **flex-direction se nahi badalte**: row-gap hamesha upar-neeche ki doori, column-gap hamesha left-right ki doori.`,
    `Gap sirf items ke **beech** me aata hai — **bahar ke kinaaron par nahi**. Margin ki tarah pehle ya aakhri item par extra jagah nahi banti.`,
    `[[flex-wrap:wrap]] ke saath [[row-gap]] **lines ke beech** ka gap deta hai aur [[column-gap]] ek line ke andar ka gap.`,
    `Maan kai tarah ke ho sakte hain: [[px]], [[rem]], [[%]], [[calc()]], [[clamp()]] ya [[var(--space)]]. Spacing ke liye [[rem]] ya variable best hai taaki poori site me ek jaisa rahe.`,
    `Aaj ke saare major browsers me flex ke [[gap]] chalta hai; purane naam [[grid-gap]] ki jagah seedha [[gap]] likho.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .c{display:flex;flex-wrap:wrap;gap:10px 28px;width:100%;padding:6px;border:2px dashed #888}
  .c i{width:80px;height:40px;background:#c2410c;color:#fff;font-style:normal;display:grid;place-items:center;border-radius:6px}
</style>
<p><code>gap: 10px 28px</code> = row-gap 10px, column-gap 28px</p>
<div class="c"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i></div>`, note:`Left-right ka gap bada (28px), upar-neeche ka chhota (10px). Kinaaron par koi gap nahi aaya.`},
  mistakes:[`Har item par [[margin-right]] lagana aur aakhri item par [[:last-child{margin:0}]] likhna. Ek [[gap]] sab kuch kar deta hai.`, `[[gap]] ko item par likh dena. Ye **container** ki property hai — [[display:flex]] wale parent par likho.`],
  quiz:[{q:`[[gap: 8px 20px]] me 8px aur 20px kis cheez ke beech ki doori hain?`, a:`8px = [[row-gap]] (lines ke beech, upar-neeche); 20px = [[column-gap]] (items ke beech, left-right).`}],
  recap:`Gap = container par ek line me items ke beech barabar doori; margin hack ki zaroorat nahi, kinaaron par nahi lagta.`,
  can:[`Margin hack chhodkar [[gap]] se spacing de sakte ho`, `Row-gap aur column-gap ka fark bata sakte ho`] },

{ i:7, slug:'flex', icon:'flex', title:'flex — grow, shrink, basis shorthand; flex:1; flex:0 0 auto',
  hook:`Shaadi ke pandal me poori jagah se kursiyan hata di to **khaali jagah** bachi. Ab ye tay hona hai: kis rishtedaar ko **kitna zyada hissa** milega (**grow**), jagah kam pade to kaun **kitna sikudega** (**shrink**), aur sabka **shuruaati size** kya hoga (**basis**). Teeno ka **ek shorthand** hai — [[flex]]. Ye flexbox ki sabse taqatwar property hai.`,
  points:[
    `**[[flex-basis]]** — item ka **shuruaati size** main axis par (row me chaudai). Default [[auto]] = jo [[width]] di hai wo, warna content jitna. [[flex-basis]] likhi ho to wo [[width]] ko main axis par override karta hai.`,
    `**[[flex-grow]]** — free space me **hissa** kitna milega. Default [[0]] = badhna nahi. Teen items me [[1]], [[2]], [[1]] ho to bachi jagah 1:2:1 me baanti jayegi.`,
    `**[[flex-shrink]]** — jagah kam pade to **sikudne ka hissa**. Default [[1]] = sikudega. [[0]] = nahi sikudega (bahar nikal sakta hai). Bade basis wala item zyada sikudta hai.`,
    `Shorthand [[flex: grow shrink basis]]. Asli default [[flex: 0 1 auto]] hai.`,
    `**[[flex:1]]** = [[1 1 0%]] — basis 0 se shuru karo aur poori jagah barabar baanto. Items **barabar chaudai** ke ban jaate hain, chahe content kitna bhi ho.`,
    `**[[flex:auto]]** = [[1 1 auto]] (content ke size se shuru, phir bachi jagah baanto). **[[flex:none]]** = [[flex:0 0 auto]] = na badhe, na sikude; apne size par **pakka**. Sidebar jisko 240px rehna hi hai: [[flex: 0 0 240px]].`,
    `Hamesha **shorthand** likho — wo bacche values sahi default ke saath bharta hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .c{display:flex;gap:6px;border:2px dashed #888;padding:6px;margin-bottom:8px}
  .c i{display:grid;place-items:center;height:40px;color:#fff;font-style:normal;font-weight:700;border-radius:6px}
  .a{flex:1;background:#0a7a5a}.b{flex:2;background:#5b21b6}.d{flex:0 0 90px;background:#c2410c}
</style>
<div class="c"><i class="a">flex:1</i><i class="b">flex:2</i><i class="d">0 0 90px</i></div>
<div class="c"><i class="a">1</i><i class="a">1</i><i class="a">1</i></div>`, note:`Upar: 90px wala pakka, baaki jagah 1:2 me. Neeche: teeno barabar — flex:1 ka asli kaam.`},
  mistakes:[`[[flex:1]] ko \"ek hi chaudai\" samajh lena. Ye \"jagah barabar baanto\" hai — par content bahut lamba/chaudaa ho to [[min-width:auto]] ki wajah se item sikud nahi paata. Fix: [[min-width:0]].`, `Sidebar par sirf [[width:240px]] likhna aur uska sikud jana. Pakka rakhna ho to [[flex: 0 0 240px]].`],
  quiz:[{q:`[[flex:1]] ka pura matlab kya hai?`, a:`[[flex-grow:1; flex-shrink:1; flex-basis:0%]] — har item 0 se shuru karke free space me barabar hissa leta hai.`},{q:`[[flex: 0 0 auto]] kab lagate hain?`, a:`Jab item ko apne natural size par pakka rakhna ho — na badhe, na sikude (jaise icon, logo, button).`}],
  recap:`flex = grow + shrink + basis. [[flex:1]] barabar baant, [[flex:none]] pakka size, [[flex: 0 0 240px]] pakka-chaudai sidebar.`,
  can:[`Sidebar pakka aur content flexible layout bana sakte ho`, `Teeno values ka matlab apne dost ko samjha sakte ho`] },

{ i:8, slug:'align-self-and-order', icon:'sliders', title:'align-self and order — override per item',
  hook:`Class me sab bachche ek hi tarah baithe hain, par **monitor** ko teacher ne alag jagah par baitha diya aur ek bachche ko aage ki bench par **bula** liya. Container ka niyam sab par lagta hai, par kabhi **ek item** ko alag rakhna hota hai. [[align-self]] us item ki **cross-axis jagah** badalta hai aur [[order]] uska **kram**.`,
  points:[
    `[[align-self]] ke maan [[align-items]] jaise hi: [[auto]] (default — container ka [[align-items]] maano), [[flex-start]], [[center]], [[flex-end]], [[baseline]], [[stretch]]. Ye **sirf us ek item** par chalta hai.`,
    `[[order]] ek **poora number** hai (default [[0]], negative bhi). Chhota number pehle dikhta hai. Barabar ho to HTML ka order chalta hai. Jaise [[order:-1]] item ko sabse aage bhej deta hai.`,
    `Dhyan: [[order]] sirf **dikhne ka kram** badalta hai. Keyboard Tab order, screen reader aur text select/copy **HTML ke order** me hi rehte hain — jo WCAG ke \"meaningful sequence\" aur \"focus order\" niyamon ke khilaaf ja sakta hai. Isliye mobile par ek-do chhote item ko hi hilao; badi ulat-palat HTML me karo.`,
    `Auto margin ki taqat: flex container me [[margin-left:auto]] us item ko **right dhakel** deta hai (saari free space margin le leta hai). [[margin:auto]] item ko dono axis par beech me laata hai. Navbar me logo left aur login right — isi se.`,
    `Kab kya: **ek item ko cross axis par alag** → [[align-self]]; **main axis par alag dhakelna** → auto margin; **sirf dikhne ka kram** → [[order]].`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .c{display:flex;gap:8px;height:130px;border:2px dashed #888;padding:6px;align-items:flex-start}
  .c i{width:56px;height:40px;display:grid;place-items:center;background:#0a7a5a;color:#fff;font-style:normal;border-radius:6px}
  .mid{align-self:center;background:#5b21b6}.end{align-self:flex-end;background:#c2410c}
  .first{order:-1;background:#b91c1c}.push{margin-left:auto;background:#1d4ed8}
</style>
<div class="c"><i>1</i><i class="mid">2</i><i class="end">3</i><i class="first">4</i><i class="push">5</i></div>`, note:`4 HTML me chautha hai par order:-1 se sabse pehle dikha. 5 ko margin-left:auto ne right kinaare par bheja.`},
  mistakes:[`[[order]] se poora page ulat dena aur keyboard user ko pareshaan kar dena. Focus ka kram dikhne ke kram se alag nahi hona chahiye.`, `[[align-self]] ko container par likh dena. Wo **item** ki property hai; container par [[align-items]] likhte hain.`],
  quiz:[{q:`Teen items me se aakhri ko sabse pehle dikhana hai. Kaun si property?`, a:`Us item par [[order:-1]] (default 0 hota hai, to -1 sabse chhota). Par HTML me bhi kram sochna behtar hai.`}],
  recap:`align-self = ek item ki cross-axis jagah; order = dikhne ka kram (accessibility ka dhyan rakho); auto margin = main axis par dhakelna.`,
  can:[`Ek item ko baaki se alag align kar sakte ho`, `Order ka asli nuksan samjha sakte ho`] },

{ i:9, slug:'flexbox-patterns', icon:'layout', title:'Flexbox patterns — navbar, card row, holy grail layout, centering, equal height cards',
  hook:`Ghar ka naksha banate waqt har kamre ka ek **taya hua pattern** hota hai — rasoi, baithak, bedroom. Web ke bhi kuch pattern sab jagah aate hain. Ek baar ye paanch pattern haath me aa gaye to **90% layouts** tum bina soche bana lo.`,
  points:[
    `**Navbar:** [[nav{display:flex; align-items:center; gap:16px}]], logo ke baad wale pehle link par [[margin-left:auto]] (ya container par [[justify-content:space-between]]). Mobile par [[flex-wrap:wrap]].`,
    `**Card row:** container [[display:flex; flex-wrap:wrap; gap:16px]], card par [[flex: 1 1 240px]]. Mobile par ek card ek line, bade screen par 3-4 saath.`,
    `**Perfect centering:** [[display:flex; justify-content:center; align-items:center; min-height:100dvh]]. Dono axis par beech — pehle yahi sabse bada sar-dard tha.`,
    `**Equal height cards:** [[align-items:stretch]] default me hi cards barabar unchai ke. Button ko hamesha neeche rakhna ho to card ko khud [[display:flex; flex-direction:column]] banao aur text par [[flex:1]] ya button par [[margin-top:auto]].`,
    `**Holy grail layout:** upar header, beech me **sidebar + main + sidebar**, neeche footer. Body [[display:flex; flex-direction:column; min-height:100dvh]]; beech wala hissa [[flex:1; display:flex]]; main par [[flex:1]], sidebars par [[flex: 0 0 200px]]. Isse footer chhote content par bhi neeche chipka rehta hai (**sticky footer**).`,
    `Har pattern me pehle **axis** socho, phir justify/align. Aur mobile pehle: base me column, bade screen par row.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box;margin:0}
  nav{display:flex;align-items:center;gap:12px;padding:10px;background:#0c1220;color:#fff}
  nav b{margin-right:auto}
  .row{display:flex;flex-wrap:wrap;gap:10px;padding:10px 0}
  .card{flex:1 1 130px;display:flex;flex-direction:column;border:1px solid #bbb;border-radius:10px;padding:10px}
  .card p{flex:1;margin-bottom:8px}
  .card a{margin-top:auto;background:#0a7a5a;color:#fff;padding:6px;text-align:center;border-radius:6px}
</style>
<nav><b>Coodley</b><span>Home</span><span>Learn</span></nav>
<div class="row">
  <div class="card"><h4>HTML</h4><p>Chhota text.</p><a>Padho</a></div>
  <div class="card"><h4>CSS</h4><p>Bahut zyada lamba text yahan aa gaya hai jo kai line le raha hai.</p><a>Padho</a></div>
  <div class="card"><h4>JS</h4><p>Medium text.</p><a>Padho</a></div>
</div>`, note:`Text ki lambai alag hai phir bhi teeno cards barabar unchai ke aur Padho button hamesha neeche.`},
  mistakes:[`Page ko beech me laane ke liye [[height:100vh]] aur padding ke pixel guess karna. [[min-height:100dvh]] aur flex centering use karo.`, `Equal-height cards ke liye card par fixed [[height]] dena. Text bada hua to bahar nikal jayega; [[stretch]] aur [[flex:1]] apne aap sambhal lete hain.`],
  quiz:[{q:`Card ke andar button ko hamesha neeche kaise rakhoge, chahe text kitna bhi ho?`, a:`Card ko [[display:flex; flex-direction:column]] banao aur button par [[margin-top:auto]] (ya text par [[flex:1]]).`}],
  recap:`Navbar = auto margin, card row = wrap + [[flex: 1 1 240px]], centering = justify + align center, equal height = stretch, holy grail = column body + [[flex:1]] beech.`,
  can:[`Paanchon pattern bina dekhe likh sakte ho`, `Footer ko sticky banakar rakh sakte ho`] },

{ i:10, slug:'build-responsive-navbar-and-card-layout-with-flexbox', icon:'wrench', title:'Build: Responsive navbar and card layout with flexbox',
  hook:`Ab tak tumne flex ke **purje** alag-alag seekhe. Aaj poori **gaadi** jodoge: ek responsive **navbar** aur uske neeche **cards ki row** — jo mobile par neeche-neeche aaye aur bade screen par saath-saath. Ye wahi layout hai jo har dusri website me hota hai, aur isse tumhara pehla flex project ban jayega.`,
  points:[
    `**Step 1 — HTML pehle:** [[header > nav]] me logo ([[a]]) aur [[ul]] me links; [[main > section.cards]] me 6 [[article.card]] — har card me [[h3]], [[p]], [[a]]. Semantic tags (Stage 1.1) hi use karo.`,
    `**Step 2 — Base:** [[*,*::before,*::after{box-sizing:border-box}]], [[body{margin:0; font-family:system-ui; line-height:1.6}]] aur rang [[:root]] ke variables me ([[--bg]], [[--fg]], [[--accent]]).`,
    `**Step 3 — Navbar:** [[nav{display:flex; align-items:center; gap:16px; flex-wrap:wrap}]]. Links wali [[ul]] ko bhi [[display:flex; gap:12px; list-style:none]] aur [[margin-left:auto]] — logo left, links right.`,
    `**Step 4 — Mobile:** bahut tang screen par links ko poori line do: [[ul{flex-basis:100%; margin-left:0}]] (wrap ki wajah se links niche aa jayenge). Bade screen par [[@media (min-width:700px)]] me wapas [[margin-left:auto; flex-basis:auto]].`,
    `**Step 5 — Cards container:** [[.cards{display:flex; flex-wrap:wrap; gap:16px; padding:16px; max-width:1100px; margin:0 auto}]] aur [[.card{flex: 1 1 240px}]].`,
    `**Step 6 — Equal height + button neeche:** [[.card{display:flex; flex-direction:column}]], [[.card p{flex:1}]], [[.card a{margin-top:auto}]].`,
    `**Step 7 — Polish:** [[a:hover]] aur [[a:focus-visible]] ka saaf ring, [[border-radius]], halka [[box-shadow]], 4.5:1 contrast.`,
    `**Final check:** (1) 360px par side-scroll nahi? (2) Sirf keyboard se har link tak pahunch sakte ho? (3) Card ki text lambi karne par bhi button neeche hi? (4) Aakhri line me bachi hui cards chaudai me bigad to nahi gayi? (Is flex ki seema Grid chapter me hal hogi.)`],
  code:{demo:true, src:`<style>
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#f6f8fb;color:#0c1220}
  nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;padding:10px 14px;background:#0c1220;color:#fff}
  nav ul{display:flex;gap:12px;list-style:none;margin:0 0 0 auto;padding:0}
  nav a{color:#3de8b0;text-decoration:none}
  .cards{display:flex;flex-wrap:wrap;gap:12px;padding:12px}
  .card{flex:1 1 200px;display:flex;flex-direction:column;background:#fff;border-radius:12px;padding:12px;box-shadow:0 1px 3px #0003}
  .card p{flex:1;margin:4px 0 10px}
  .card a{margin-top:auto;padding:6px;text-align:center;background:#0a7a5a;color:#fff;border-radius:8px;text-decoration:none}
</style>
<nav><a href="#"><b>Coodley</b></a><ul><li><a href="#">Home</a></li><li><a href="#">Courses</a></li><li><a href="#">Login</a></li></ul></nav>
<div class="cards">
  <article class="card"><h3>HTML</h3><p>Page ka dhancha.</p><a href="#">Padho</a></article>
  <article class="card"><h3>CSS</h3><p>Rang, size aur layout, teeno ki kahani yahan khulti hai.</p><a href="#">Padho</a></article>
  <article class="card"><h3>Flexbox</h3><p>Ek line ka layout.</p><a href="#">Padho</a></article>
</div>`, note:`Browser window chhoti-badi karke dekho (mobile par links agli line me aa sakte hain). Ye sirf shuruaat hai — upar ke 8 step apne project par lagao.`},
  mistakes:[`Navbar me har item par alag [[margin]] hack lagana. Container par [[gap]] aur ek [[margin-left:auto]] kaafi hai.`, `Cards par fixed [[width]] aur kai media queries likhna. [[flex: 1 1 240px]] + [[flex-wrap:wrap]] se media query ki zaroorat hi nahi padti.`],
  quiz:[{q:`Navbar me logo left aur links right kaise rakhoge?`, a:`Nav ko [[display:flex; align-items:center]] banao aur links wale hisse par [[margin-left:auto]] (ya nav par [[justify-content:space-between]]).`}],
  recap:`Ek project = flex container + wrap + [[flex: 1 1 basis]] + gap + auto margin. Navbar aur cards dono isi se bane.`,
  can:[`Shuru se akhir tak ek responsive navbar + card layout bana sakte ho`, `Apne dost ko batakar samjha sakte ho ki kis line ne kya kaam kiya`] },
];
