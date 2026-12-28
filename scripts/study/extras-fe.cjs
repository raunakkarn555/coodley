// Extra depth for the new JavaScript topics (keyed by slug)
const x = (h1,p1,h2,p2,title,head,rows,before,after) => ({ deep:[[h1,p1],[h2,p2]], compare:{title,head,rows}, before, after });
module.exports = {
'value-vs-reference': x(
 'JavaScript "pass by value" hai ya reference?', `Har argument **value se** jaata hai — object ke case me wo value ek reference hai. Isliye property badalna bahar dikhta hai, par naya object assign karna nahi.`,
 'React me kyun zaroori', `React purana aur naya state reference se compare karta hai. Isliye [[setUser({ ...user, name })]] likhte hain.`,
 'Primitive vs Object', ['Baat','Primitive','Object'], [['Assign','Value copy','Reference copy'],['=== compare','Value','Reference'],['Badal sakte?','Nahi (immutable)','Haan']],
 [['primitive-types','Primitive kaun-kaun se hain.'],['variables-var-let-const','const kya lock karta hai.']],
 [['shallow-vs-deep-copy','Sahi copy banane ke tareeke.'],['usestate-objects','React state me object update.']]),
'error-handling-try-catch-finally': x(
 'Async code me', `[[await]] wale call ko [[try]] me rakho. Promise chain me [[.catch()]] lagao. Jo kahin na pakde jayein unke liye [[unhandledrejection]] event hai.`,
 'fetch ka dhokha', `[[fetch]] 404 ya 500 par error **nahi** phenkta. [[if (!res.ok) throw new Error(...)]] khud likhna padta hai.`,
 'try/catch kya pakadta hai', ['Situation','Pakdega?'], [['Sync code','Haan'],['await wala promise','Haan'],['setTimeout callback','Nahi'],['Syntax error usi file me','Nahi']],
 [['functions','Function se error bahar kaise jaata hai.'],['json','JSON.parse aam error source hai.']],
 [['custom-error-classes','Apne error types banana.'],['async-await','Async error handling.'],['error-boundaries','React me render errors.']]),
'timers-settimeout-setinterval': x(
 'Timer kahan chalta hai?', `Timer browser sambhalta hai. Time poora hone par callback queue me jaata hai aur event loop use call stack khaali hone par uthata hai.`,
 'var wala jaal', `[[for (var i...)]] me saare callbacks ek hi [[i]] dekhte hain. [[let]] har chakkar ka apna [[i]] banata hai.`,
 'Kaunsa kab', ['Zaroorat','Use karo'], [['Ek baar der se','setTimeout'],['Niyamit repeat','setInterval'],['Screen animation','requestAnimationFrame']],
 [['functions','Callback function pass karna.'],['closures','Timer callback variables yaad rakhta hai.']],
 [['event-loop','Timer ka order kyun aisa hai.'],['debounce-and-throttle','Timers ka smart istemal.'],['request-animation-frame','Animation ke liye.']]),
'debounce-and-throttle': x(
 'Leading aur trailing', `Upar wala debounce aakhir me chalta hai (trailing). Upar wala throttle pehli call turant chalata hai (leading) aur beech ki calls chhod deta hai — aakhri value chahiye to trailing call bhi jodo.`,
 'React me', `Component ke andar har render par naya function ban jaata hai. [[useMemo]] ya custom hook se ek hi debounced function rakho, aur unmount par timer clear karo.`,
 'Debounce vs Throttle', ['Pehlu','Debounce','Throttle'], [['Kab chalta hai','Rukne ke baad','Har interval me'],['Lagataar events','Chalta hi nahi jab tak na rukein','Chalta rehta hai'],['Example','Search, auto-save','Scroll, resize']],
 [['closures-in-practice','t aur last closure me rehte hain.'],['timers-settimeout-setinterval','clearTimeout yahin ka hai.']],
 [['abortcontroller','Purani search request cancel karna.'],['build-custom-hooks','useDebounce hook.']]),
'date-time-and-intl': x(
 'Date-only string ka jaal', `[[new Date('2026-01-26')]] UTC aadhi raat maana jaata hai, par [[new Date('2026-01-26T00:00')]] local. America me pehla wala 25 tareekh dikha sakta hai.`,
 '"2 din pehle" kaise', `[[new Intl.RelativeTimeFormat('en', { numeric: 'auto' })]] se "yesterday", "in 3 days" jaise shabd milte hain.`,
 'Date vs Temporal', ['Pehlu','Date','Temporal'], [['Month','0 se','1 se'],['Badal sakta','Haan','Nahi'],['Timezone','Local ya UTC','Koi bhi, saaf'],['Support','Har jagah','Abhi har jagah nahi']],
 [['numbers','Number formatting ki neev.'],['strings','String parsing.']],
 [['json','Date JSON me string ban jaati hai.'],['modern-javascript-features','Temporal ki jhalak.']]),
'regular-expressions': x(
 'Greedy vs lazy', `[[.*]] jitna ho sake utna khata hai; [[.*?]] jitna kam ho sake. HTML jaise nested text ko regex se parse mat karo.`,
 'Dheema regex', `Nested repeat jaise [[(a+)+$]] lambe input par atak sakta hai (ReDoS). User input ki lambai seemit rakho.`,
 'Methods', ['Method','Deta hai'], [['regex.test(s)','true / false'],['s.match(re)','Match ya null'],['s.matchAll(re)','Saare matches (g zaroori)'],['s.replace(re, x)','Nayi string']],
 [['strings','includes, replace jaise methods.']],
 [['forms-handling-formdata-validation','Input validate karna.'],['zod-validation','Schema se validation.']]),
'higher-order-pure-functions-currying': x(
 'Generic curry', `[[const curry = fn => function c(...a) { return a.length >= fn.length ? fn(...a) : (...b) => c(...a, ...b); };]] — interview me aksar poocha jaata hai.`,
 'React se rishta', `Component ko pure maana jaata hai: same props par same UI. Side effects [[useEffect]] ya event handler me.`,
 'Pure vs Impure', ['Pure','Impure'], [['Input se output','Bahar ki cheez par nirbhar'],['Kuch nahi badalta','DOM, network, global badalta'],['Test aasaan','Mock chahiye']],
 [['closures','Curried function closure se yaad rakhta hai.'],['array-map','Sabse common higher-order function.']],
 [['array-reduce','pipe reduce se bana hai.'],['higher-order-components','React me yahi idea.']]),
'memory-management-garbage-collection': x(
 'Stack aur heap', `Seedhi bhasha me: function calls ka hisaab **stack** me, objects **heap** me. Asli engine andar se optimize karta hai, par samajhne ke liye ye model kaafi hai.`,
 'Map vs WeakMap', `[[Map]] key ko zinda rakhta hai. [[WeakMap]] nahi rokta — object ka aur koi reference na ho to wo hat sakta hai.`,
 'Leak aur ilaaj', ['Leak','Ilaaj'], [['Interval chalta raha','clearInterval'],['Listener laga raha','removeEventListener / AbortController'],['Cache badhta raha','Had / LRU'],['Hata hua DOM node','Variable khaali karo']],
 [['value-vs-reference','Reference hi cheez ko zinda rakhta hai.'],['closures','Closure variables ko pakde rehta hai.']],
 [['weakmap-weakset','Weak references detail me.'],['useeffect-cleanup','React me cleanup.'],['chrome-devtools','Memory tab.']]),
'modern-javascript-features': x(
 'Syntax vs API', `Naya **syntax** (jaise [[?.]]) Babel purane code me badal sakta hai. Naye **methods** (jaise [[toSorted]]) ke liye polyfill (core-js) chahiye.`,
 'Kaise pata chale kya safe hai', `MDN par **Baseline** label dekho, aur apne users ke browsers analytics se.`,
 'Purana vs Naya', ['Kaam','Purana','Naya'], [['Sorted copy','[...a].sort()','a.toSorted()'],['Aakhri item','a[a.length-1]','a.at(-1)'],['Group','reduce','Object.groupBy']],
 [['array-sorting','sort kaise kaam karta hai.'],['set-collection','Set ki basics.']],
 [['babel','Transpile aur polyfill.'],['date-time-and-intl','Date aur Intl.']]),
'forms-handling-formdata-validation': x(
 'Server par bhejna', `JSON ke liye [[body: JSON.stringify(data)]] aur [[Content-Type]] header. File ho to seedha [[body: new FormData(form)]] bhejo aur [[Content-Type]] **mat** lagao.`,
 'Accessible errors', `Error ko field ke paas likho, [[aria-describedby]] se jodo aur [[aria-invalid="true"]] lagao.`,
 'Validation kahan', ['Jagah','Kyun'], [['HTML attributes','Turant, bina JS'],['JavaScript','Custom niyam'],['Server','Suraksha — zaroori']],
 [['form-attributes-validation','required, pattern, minlength.'],['event-object','preventDefault aur target.']],
 [['fetch-post','Data server ko bhejna.'],['controlled-vs-uncontrolled-inputs','React me forms.']]),
};
