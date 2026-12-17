{
const HOOK='https://services.leadconnectorhq.com/hooks/UANpPsfW18GNBhzpsAMJ/webhook-trigger/d77e5689-c7b6-4b12-be15-1e698f72082e';
const f=document.getElementById('auditForm');
if(f){
  const note=f.querySelector('.form-note'),btn=f.querySelector('button');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(f));
    if(d.website){note.textContent='Thanks. We will be in touch shortly.';return;}
    const parts=(d.name||'').trim().split(/\s+/);
    const body={first_name:parts[0]||'',last_name:parts.slice(1).join(' '),full_name:(d.name||'').trim(),email:d.email,phone:d.phone||'',company:d.company||'',platform:d.platform||'',notes:d.notes||'',source:'sandstormai.app',page:location.pathname};
    btn.disabled=true;btn.textContent='Sending…';
    try{
      const r=await fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      if(!r.ok)throw new Error(r.status);
      f.reset();note.textContent="Thanks. Your request is in, and we'll reply within one business day.";btn.textContent='Request sent';
    }catch(err){
      btn.disabled=false;btn.textContent='Request my audit';
      note.textContent='Something went wrong sending that. Please try again in a moment.';
    }
  });
}
}
