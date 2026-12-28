/* share button under the page title */
(function(){
var h=document.querySelector('#main h1');
if(!h)return;
var b=document.createElement('button'),t=0;
b.type='button';b.className='sharebtn';b.textContent='Share link';b.setAttribute('aria-live','polite');
function done(){b.textContent='Link copied';clearTimeout(t);t=setTimeout(function(){b.textContent='Share link'},2000)}
function copy(u){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,function(){window.prompt('Copy this link',u)});else window.prompt('Copy this link',u)}
b.addEventListener('click',function(){
var u=location.origin+location.pathname;
if(navigator.share&&window.matchMedia('(pointer: coarse)').matches)navigator.share({title:h.textContent,url:u}).catch(function(e){if(!e||e.name!=='AbortError')copy(u)});
else copy(u)});
h.insertAdjacentElement('afterend',b);
})();
