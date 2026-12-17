(()=>{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* reveal on scroll */
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');}}),{threshold:.18});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* hero sand canvas */
const cv=document.getElementById('sand');if(cv){const cx=cv.getContext('2d');let W,H,P=[];
const cols=['217,195,160','217,195,160','217,195,160','15,181,214','224,102,27'];
function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const n=Math.min(900,Math.floor(W*H/500));P=Array.from({length:n},()=>mk(true));}
function mk(any){return{x:any?Math.random()*W:-10,y:Math.random()*H,v:.4+Math.random()*1.6,s:Math.random()*1.6+.3,a:Math.random()*.6+.15,c:cols[Math.random()*cols.length|0],ph:Math.random()*6.28}}
let t=0;function frame(){t+=.006;cx.clearRect(0,0,W,H);
  for(const p of P){const sw=Math.sin(p.y*.012+t*3+p.ph)*.8+Math.cos(p.x*.006-t*2)*.6;
    p.x+=p.v*(1+.6*Math.sin(t+p.ph));p.y+=sw*.6;
    if(p.x>W+10||p.y<-10||p.y>H+10)Object.assign(p,mk(false));
    cx.fillStyle=`rgba(${p.c},${p.a})`;cx.fillRect(p.x,p.y,p.s*2.2,p.s);}
  if(!reduce)requestAnimationFrame(frame);}
size();frame();addEventListener('resize',size);}

/* console feed */
const feed=[
 ['RESEARCH','c','Google LSA lead matched to paid invoice · $4,820'],
 ['REVIEW','o','Analyst confirmed 3 unmatched callers'],
 ['WRITE','c','Estimate follow-up drafted · water heater'],
 ['REVIEW','o','Owner approved follow-up wording'],
 ['SCHEDULE','c','Reschedule task created · job canceled 2:14pm'],
 ['REVIEW','o','CSR booked new time with customer'],
 ['RESEARCH','c','Meta spend synced · 6 campaigns'],
 ['WRITE','c','Review request queued · job completed'],
 ['SCHEDULE','c','12 unbooked leads ranked for today'],
];
const rows=document.getElementById('consoleRows');if(rows){let fi=0;
function addRow(){const [k,col,m]=feed[fi++%feed.length];const human=k==='REVIEW';
  const d=document.createElement('div');d.className='crow';d.style.opacity=0;
  d.innerHTML=`<span class="k ${col}">${human?'◆ HUMAN':k}</span><span class="msg">${m}</span><span class="badge ${human?'ok':'wait'}">${human?'Approved':'Needs review'}</span>`;
  rows.prepend(d);requestAnimationFrame(()=>d.style.opacity=1);
  if(!human){setTimeout(()=>{const b=d.querySelector('.badge');b.className='badge ok';b.textContent='Approved';},1700);}
  while(rows.children.length>4)rows.lastChild.remove();}
for(let i=0;i<4;i++)addRow();setInterval(addRow,2400);}

/* sand strip: letters blow away */
const st=document.getElementById('sandtext'),after=document.getElementById('stripAfter'),strip=document.getElementById('strip');if(st){
st.innerHTML=st.textContent.split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<span class="ch">'+c+'</span>').join('')+'</span>').join(' ');
const chs=[...st.querySelectorAll('.ch')];let meta=[];
function measure(){const r=st.getBoundingClientRect();meta=chs.map(c=>{const b=c.getBoundingClientRect();
  const nx=(b.left-r.left)/r.width,ny=(b.top-r.top)/r.height;
  return{t0:nx*.45+ny*.18+Math.random()*.12,dx:260+Math.random()*700,dy:-140+Math.random()*120,rot:(Math.random()-.5)*160};});}
measure();addEventListener('resize',measure);
function sandScroll(){const r=strip.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
  chs.forEach((c,i)=>{const m=meta[i];const l=Math.min(1,Math.max(0,(p*1.25-m.t0)/.3));
    if(l<=0){c.style.transform='';c.style.opacity=1;c.style.color='';return;}
    const e=l*l;c.style.transform=`translate(${m.dx*e}px,${m.dy*e}px) rotate(${m.rot*e}deg) scale(${1-.6*e})`;
    c.style.opacity=1-l;c.style.color=l>.15?'#D9C3A0':'';});
  after.classList.toggle('show',p>.72);}
if(!reduce){addEventListener('scroll',()=>requestAnimationFrame(sandScroll),{passive:true});sandScroll();}else after.classList.add('show');}

/* principle blank */
const words=['thinking','deciding','approving','judging'];let wi=0;const bl=document.getElementById('blank');if(bl){
if(!reduce)setInterval(()=>{wi=(wi+1)%words.length;bl.style.opacity=0;setTimeout(()=>{bl.textContent=words[wi];bl.style.opacity=1;},250);},2200);
bl.style.transition='opacity .25s';}

/* loop diagram */
const NS='http://www.w3.org/2000/svg',C=260,R=190;
const pt=a=>[C+R*Math.cos(a*Math.PI/180),C+R*Math.sin(a*Math.PI/180)];
const nodes=[['Research',-90],['Write',30],['Schedule',150]],gates=[-30,90,210];
const gN=document.getElementById('nodes'),gG=document.getElementById('gates');if(gN){
nodes.forEach(([n,a])=>{const [x,y]=pt(a);const g=document.createElementNS(NS,'g');
  g.innerHTML=`<circle cx="${x}" cy="${y}" r="44" fill="#13181F" stroke="#0FB5D6" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="52" fill="none" stroke="#0FB5D6" stroke-opacity=".25"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14">${n}</text>`;gN.appendChild(g);});
const gateEls=gates.map(a=>{const [x,y]=pt(a);const g=document.createElementNS(NS,'g');g.setAttribute('class','gate');
  const ox=C+(R+44)*Math.cos(a*Math.PI/180),oy=C+(R+44)*Math.sin(a*Math.PI/180);
  g.innerHTML=`<circle class="ring" cx="${x}" cy="${y}" r="17" fill="#0E1116" stroke="#E0661B" stroke-width="1.5"/>
   <path d="M${x-5} ${y+6} q5 -9 10 0 M${x} ${y-1} m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0" fill="none" stroke="#E0661B" stroke-width="1.6"/>
   <text class="gl" x="${ox}" y="${oy+4}" text-anchor="middle">REVIEW</text>`;gG.appendChild(g);return{g,a};});
const run=document.getElementById('runner');let ang=-90,hold=0;
function loop(){ if(hold>0){hold--;}else{ang+=.55;}
  if(ang>=270)ang-=360;
  gateEls.forEach(o=>{let d=((ang-o.a)%360+360)%360;const near=d<.6;if(near&&hold===0){hold=55;}
    o.g.classList.toggle('lit',d<40||hold>0&&d<1);});
  const [x,y]=pt(ang);run.setAttribute('cx',x);run.setAttribute('cy',y);
  if(!reduce)requestAnimationFrame(loop);}
loop();}
})();

/* mobile menu */
{const t=document.querySelector('.nav-toggle'),m=document.getElementById('mobileMenu');
if(t&&m){
  const links=[...document.querySelectorAll('.nav-links a')].map(a=>`<a class="mm-link${a.classList.contains('on')?' on':''}" href="${a.getAttribute('href')}">${a.textContent}</a>`).join('');
  m.innerHTML=`<a class="mm-link" href="index.html">Home</a>${links}<div class="mm-cta"><a class="nav-signin" href="signin.html">Sign in</a><a class="btn btn-primary" href="get-started.html#contact">Book an audit</a></div>`;
  const set=o=>{t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu');m.hidden=!o;document.body.classList.toggle('menu-open',o);};
  t.addEventListener('click',()=>set(m.hidden));
  m.addEventListener('click',e=>{if(e.target.closest('a'))set(false);});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);t.focus();}});
  matchMedia('(min-width:981px)').addEventListener('change',e=>{if(e.matches)set(false);});
}}
