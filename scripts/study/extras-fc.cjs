// Extra depth for Stage 1.1 · Chapter c1-1-3 (topics keyed by slug)
module.exports = {
'block-vs-inline-elements': {
  deep:[
   ['Margin collapse — block ka ek chhupa niyam', `Do block elements upar-neeche hon aur ek ka [[margin-bottom:20px]], doosre ka [[margin-top:30px]] ho, to beech ki doori 50px nahi, **30px** hoti hai. Ise margin collapsing kehte hain. Flex ya Grid container ke andar ye nahi hota.`],
   ['Inline ke beech ka faltu gap', `HTML me do inline-block ke beech ki **nayi line ya space** bhi screen par ek khali jagah banti hai. Isi tarah [[<img>]] ke neeche chhota gap aata hai kyunki wo text ki baseline par baithta hai — [[display:block]] se theek ho jaata hai.`]],
  compare:{title:'Block vs Inline vs Inline-block', head:['Baat','Block','Inline','Inline-block'], rows:[
   ['Nayi line','Haan','Nahi','Nahi'],
   ['Default chaudai','Poori parent jitni','Content jitni','Content jitni'],
   ['width / height','Lagti hai','Nahi lagti','Lagti hai'],
   ['Upar-neeche margin','Lagta hai','Nahi lagta','Lagta hai'],
   ['Example','div, p, h1','span, a, strong','button, input']]},
  before:[['semantic-elements','Wahan ke [[header]], [[section]], [[article]] sab block hain.'],['text-hierarchy','[[strong]], [[em]], [[span]] inline hain, [[p]] aur headings block.']],
  after:[['display','CSS ke [[display]] se ye behaviour poora control karoge.'],['box-model','Width, padding aur margin ka hisaab yahan detail me hai.'],['flexbox-mental-model','Flex container ke andar block/inline ke niyam badal jaate hain.']] },

'dialog-details-summary': {
  deep:[
   ['Custom modal se behtar kyun?', `[[div]] se banaya modal ho to focus andar lana, peeche ka page band karna, Esc sunna, [[z-index]] ki ladai aur band hone par focus wapas karna — sab khud likhna padta hai. [[showModal()]] dialog ko **top layer** me rakhta hai, jahan [[z-index]] ki zaroorat hi nahi, aur ye zyada-tar kaam browser karta hai. Phir bhi keyboard aur screen reader se test zaroor karo.`],
   ['Bahar click karne par band karna', `Modal dialog bahar click se apne aap band nahi hota. Naya attribute [[closedby="any"]] ye deta hai, par abhi har browser me nahi hai. Sab jagah chahiye to [[click]] event me check karo ki [[event.target]] khud dialog hai (yani backdrop dabaya), phir [[close()]] — dialog ka content ek andar wale [[div]] me rakho.`]],
  compare:{title:'details vs dialog', head:['Pehlu','details / summary','dialog'], rows:[
   ['Kaam','Content chhupana-dikhana','Dhyan maangne wala box'],
   ['JavaScript','Bilkul nahi','showModal() (ya command attribute)'],
   ['Peeche ka page','Chalta rehta hai','Modal me band'],
   ['Example','FAQ, filters','Delete confirm, login popup']]},
  before:[['keyboard-navigation','Focus trap jo haath se banana padta tha, modal dialog kaafi had tak khud karta hai.'],['aria-roles','[[role="dialog"]] ki jagah asli [[<dialog>]] tag.']],
  after:[['interview-accessible-dropdown','Native tag vs custom widget — yahi soch wahan kaam aati hai.'],['events-addeventlistener','[[close]] aur [[toggle]] events JavaScript se sunoge.']] },

'svg-vs-canvas': {
  deep:[
   ['React / real project me', `Icon libraries aam taur par SVG deti hain (isi site ke icons bhi SVG hain). Chart libraries dono tarah ki hain: kam data par SVG, bahut zyada data par Canvas wali chuni jaati hai.`],
   ['Canvas ko sharp rakhna', `CSS size 300×150 rakho, par andar [[canvas.width = 300 * devicePixelRatio]] aur [[canvas.height]] bhi waise hi, phir [[ctx.scale(devicePixelRatio, devicePixelRatio)]]. Warna phone par drawing dhundhli dikhegi.`]],
  compare:{title:'SVG vs Canvas', head:['Pehlu','SVG','Canvas'], rows:[
   ['Type','Vector (shapes)','Bitmap (pixels)'],
   ['Kaise banta hai','Tags','JavaScript'],
   ['Zoom karne par','Saaf','Dhundhla ho sakta hai'],
   ['Event','Har shape par','Sirf poore canvas par'],
   ['Bahut zyada objects','Slow','Tez'],
   ['Accessibility','title/desc se aasaan','Fallback khud dena']]},
  before:[['html5-apis-overview','Canvas API ki pehli jhalak wahan mili thi.'],['images-alt-srcset','Photo (bitmap) aur unka alt text.']],
  after:[['request-animation-frame','Canvas animation isi se smooth chalti hai.'],['image-optimisation-performance','Kaunsa image format kab — performance ke nazariye se.']] },

'script-loading-preload': {
  deep:[
   ['Timeline me samjho', `**Normal:** HTML padho → ruko → download → run → aage padho. **defer:** download HTML ke saath, run aakhir me. **async:** download HTML ke saath, aate hi HTML rok kar run. Purana tareeka — script ko [[</body>]] se pehle rakhna — bhi chalta hai, par [[head]] me [[defer]] behtar hai kyunki download pehle shuru hota hai.`],
   ['Kaise check karein?', `Chrome DevTools → **Network** tab me "Priority" aur waterfall dekho, aur **Lighthouse** chalao — wo "render-blocking resources" alag se batata hai. Preload lagane se pehle aur baad me naap kar dekho ki fayda hua ya nahi.`]],
  compare:{title:'Script ke tareeke', head:['Tareeka','HTML rukta hai?','Kab run','Order pakka?'], rows:[
   ['Normal','Haan','Turant','Haan'],
   ['async','Sirf run ke waqt','Download hote hi','Nahi'],
   ['defer','Nahi','HTML padhne ke baad','Haan'],
   ['module','Nahi','HTML padhne ke baad','Haan']]},
  before:[['html-document-structure','[[head]] aur [[body]] ka order yahan asar dikhata hai.'],['meta-tags','[[head]] me aur kya-kya jaata hai.']],
  after:[['es-modules','[[import]] / [[export]] detail me.'],['critical-rendering-path','Browser page kaise banata hai aur kya use rokta hai.'],['core-web-vitals','Ye sab LCP jaise metrics par asar karta hai.']] },

'structured-data-json-ld': {
  deep:[
   ['Real project me kaise lagate hain?', `Server ya build ke time page ke data se object banao aur [[JSON.stringify]] karke script tag me daalo. Text user se aaya ho to [[<]] ko [[\\u003c]] se badlo, taaki koi [[</script>]] likh kar tag tod na sake.`],
   ['Breadcrumb ka example', `Google result me [[Home > Courses > HTML]] jaisa raasta [[BreadcrumbList]] se aa sakta hai. Har [[ListItem]] me [[position]], [[name]] aur [[item]] (URL) dete hain.`]],
  compare:{title:'Meta tags vs Open Graph vs JSON-LD', head:['Cheez','Kiske liye','Kya milta hai'], rows:[
   ['Meta description','Search engine','Result ka snippet (Google badal bhi sakta hai)'],
   ['Open Graph','WhatsApp, LinkedIn','Link preview card'],
   ['JSON-LD','Search engine','Page ka matlab, rich result ka mauka']]},
  before:[['meta-tags','Description aur Open Graph ke baad ye agla SEO kadam hai.'],['semantic-elements','Saaf HTML structure pehli zaroorat hai.']],
  after:[['nextjs-metadata-api','Next.js me SEO data isi soch se lagate hain.'],['json','JSON ke niyam aur parse/stringify.']] },
};
