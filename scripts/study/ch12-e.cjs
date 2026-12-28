// Stage 1.4 · Chapter c1-4-1 · topic 19
module.exports = [
{ i:19, slug:'forms-handling-formdata-validation', icon:'clipboard', title:'Forms handling — submit, FormData, validation API',
  hook:`Bank me form jama karte ho to clerk pehle **check** karta hai, kami ho to wahin batata hai, sab sahi ho tabhi andar bhejta hai. JavaScript me yahi kaam [[submit]] event karta hai.`,
  points:[
    `Button ke [[click]] ki jagah form ka [[submit]] event suno — Enter key bhi chalegi.`,
    `[[e.preventDefault()]] se page reload roko.`,
    `[[new FormData(form)]] saari fields **name** attribute se uthata hai; [[Object.fromEntries]] se object. Checkbox group ke liye [[getAll]].`,
    `[[form.reportValidity()]], [[input.validity]] aur [[setCustomValidity()]] se browser wali validation use karo.`,
    `Bhejte waqt button [[disabled]] karo taaki double submit na ho.`,
    `Client validation sirf suvidha hai — **server par dobara check** zaroori.`],
  code:{demo:false, src:`<form id="signup">
  <input name="email" type="email" required aria-label="Email">
  <input name="pass" type="password" minlength="8" required aria-label="Password">
  <input name="again" type="password" required aria-label="Password dobara">
  <button>Sign up</button>
</form>

<script>
  const form = document.querySelector('#signup');
  const { pass, again } = form.elements;

  form.addEventListener('input', () => {
    again.setCustomValidity(again.value === pass.value ? '' : 'Password match nahi');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log(data.email);
  });
</script>`, note:`(Galat data par browser khud rokta hai aur submit event chalta hi nahi.)`},
  mistakes:[`Input par [[name]] na dena — FormData me wo field aati hi nahi.`, `[[setCustomValidity('')]] se error saaf karna bhoolna — form hamesha atka rahega.`, `[[form.submit()]] call karna — ye validation aur submit event dono chhod deta hai; [[requestSubmit()]] use karo.`],
  quiz:[{q:`Page reload kaise rokte hain?`, a:`[[e.preventDefault()]].`}, {q:`FormData field ko kis attribute se pehchanta hai?`, a:`[[name]].`}],
  recap:`submit suno, roko, FormData lo, server par phir check karo.`,
  can:[`Form padh, validate aur bhej sakte ho`] },
];
