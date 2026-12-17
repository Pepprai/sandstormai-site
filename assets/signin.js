{
const f=document.getElementById('signinForm');
if(f){
  const err=f.querySelector('.si-error'),pass=f.querySelector('#siPass'),show=f.querySelector('.si-show'),btn=f.querySelector('.si-submit');
  show.addEventListener('click',()=>{const on=pass.type==='password';pass.type=on?'text':'password';show.textContent=on?'Hide':'Show';show.setAttribute('aria-pressed',on);show.setAttribute('aria-label',on?'Hide password':'Show password');});
  f.addEventListener('submit',e=>{
    e.preventDefault();err.textContent='';
    const email=f.email.value.trim(),pw=pass.value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Enter a valid email address.';f.email.focus();return;}
    if(pw.length<6){err.textContent='Enter your password (at least 6 characters).';pass.focus();return;}
    // Preview sign-in: no real accounts yet. Swap this block for a real auth call (e.g. Supabase) later.
    const store=f.remember.checked?localStorage:sessionStorage;
    store.setItem('sandstorm_session',JSON.stringify({email,at:Date.now()}));
    btn.disabled=true;btn.textContent='Signing in…';
    setTimeout(()=>{location.href='app/';},450);
  });
}}
