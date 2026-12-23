/* Sign in, sign up, forgot password and set password. All four talk to the Sandstorm sign-in service.
   A sign-in gets a one-time address on that person's own app, which finishes the login there. */
{
const API='https://login.sandstormai.app/api/auth/';
const OK_HOST=/^https:\/\/[a-z0-9-]+\.sandstormai\.app\//;
const $=s=>document.querySelector(s);
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function ask(what,body){
  let r;
  try{r=await fetch(API+what,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(body)})}
  catch(e){throw new Error("We couldn't reach Sandstorm. Check your connection and try again.")}
  const j=await r.json().catch(()=>({}));
  if(!j.ok)throw new Error(j.error||'Something went wrong. Please try again in a minute.');
  return j;
}
const enter=j=>{if(!OK_HOST.test(j.url))throw new Error('Something went wrong. Please try again.');location.href=j.url};
const need=(ok,msg,field)=>{if(!ok){if(field)field.focus();throw new Error(msg)}};
function done(title,lead){$('#siTitle').textContent=title;$('.si-lead').textContent=lead;const f=$('.si-form');if(f)f.remove()}

document.querySelectorAll('.si-show').forEach(b=>b.addEventListener('click',()=>{
  const i=b.previousElementSibling,on=i.type==='password';i.type=on?'text':'password';b.textContent=on?'Hide':'Show';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Hide password':'Show password')}));

function wire(id,busy,fn){
  const f=$(id);if(!f)return;
  const btn=f.querySelector('.si-submit'),err=f.querySelector('.si-error'),label=btn.textContent;
  f.addEventListener('submit',async e=>{
    e.preventDefault();if(btn.disabled)return;err.textContent='';
    btn.disabled=true;btn.textContent=busy;
    try{await fn(f)}catch(x){err.textContent=x.message;btn.disabled=false;btn.textContent=label}
  });
  addEventListener('pageshow',e=>{if(e.persisted){btn.disabled=false;btn.textContent=label}});
}

wire('#signinForm','Signing in…',async f=>{
  const email=f.email.value.trim();
  need(EMAIL.test(email),'Enter a valid email address.',f.email);
  need(f.password.value,'Enter your password.',f.password);
  enter(await ask('signin',{email,password:f.password.value,remember:f.remember.checked}));
});

wire('#signupForm','Sending…',async f=>{
  need(f.elements.name.value.trim(),'Enter your name.',f.elements.name);
  need(f.company.value.trim(),'Enter your company.',f.company);
  need(EMAIL.test(f.email.value.trim()),'Enter a valid email address.',f.email);
  await ask('signup',{name:f.elements.name.value,company:f.company.value,email:f.email.value.trim(),website:f.website.value});
  done('Request received','Thanks. Once your account is approved, we email you a link to set your password.');
});

wire('#forgotForm','Sending…',async f=>{
  const email=f.email.value.trim();
  need(EMAIL.test(email),'Enter a valid email address.',f.email);
  await ask('forgot',{email});
  done('Check your email','If '+email+' has an account, a link is on its way. It works for 1 hour. Check your spam folder if you don\'t see it.');
});

if($('#setForm')){
  const token=new URLSearchParams(location.search).get('t')||'';
  history.replaceState(null,'',location.pathname); // keep the one-time link out of the address bar and history
  ask('link',{token}).then(j=>{
    $('#spLead').textContent='For '+j.email+'.';$('#setForm').username.value=j.email;$('#setForm').hidden=false;$('#spPass').focus();
  }).catch(e=>done("That link didn't work",e.message));
  wire('#setForm','Saving…',async f=>{
    need(f.password.value.length>=10,'Use at least 10 characters.',f.password);
    need(f.password.value===f.again.value,"The two passwords don't match.",f.again);
    enter(await ask('password',{token,password:f.password.value}));
  });
}
}
