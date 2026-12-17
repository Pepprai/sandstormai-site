{
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cats=['All',...new Set(POSTS.map(p=>p.cat))];
const mins=p=>Math.max(2,Math.round((p.p.join(' ')+p.a.map(x=>x[1]).join(' ')+p.h+p.k).split(/\s+/).length/200)+1);
const chips=document.getElementById('chips'),grid=document.getElementById('posts'),list=document.getElementById('listView'),view=document.getElementById('postView');
let cur='All';
function card(p){return `<a class="post-card" href="#${p.s}"><div class="pc-top"><span class="pc-cat">${esc(p.cat)}</span><span class="pc-trade">${esc(p.trade)}</span></div><h3>${esc(p.t)}</h3><p>${esc(p.ex)}</p><div class="pc-foot"><span>${esc(p.biz)}</span><span>${mins(p)} min read</span></div></a>`}
function renderList(){
  chips.innerHTML=cats.map(c=>`<button role="tab" class="chip${c===cur?' on':''}" aria-selected="${c===cur}" data-c="${esc(c)}">${esc(c)}<b>${c==='All'?POSTS.length:POSTS.filter(p=>p.cat===c).length}</b></button>`).join('');
  grid.innerHTML=POSTS.filter(p=>cur==='All'||p.cat===cur).map(card).join('');
}
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cur=b.dataset.c;renderList();});
function renderPost(p){
  const i=POSTS.indexOf(p),next=POSTS[(i+1)%POSTS.length];
  const rel=POSTS.filter(x=>x!==p&&x.cat===p.cat).slice(0,2);
  while(rel.length<2){const r=POSTS[(i+rel.length+2)%POSTS.length];if(r!==p&&!rel.includes(r))rel.push(r);else break;}
  view.innerHTML=`<a class="back link-arrow" href="#">← All stories</a>
  <div class="art-head"><div class="pc-top"><span class="pc-cat">${esc(p.cat)}</span><span class="pc-trade">${esc(p.trade)}</span><span class="pc-trade">${mins(p)} min read</span></div>
  <h2>${esc(p.t)}</h2><p class="lead">${esc(p.ex)}</p>
  <p class="scenario-note">Example scenario: ${esc(p.biz)} is a fictional composite, not a real Sandstorm client.</p></div>
  <div class="art-body">
    <h3>The disconnect</h3>${p.p.map(x=>`<p>${esc(x)}</p>`).join('')}
    <h3>How Sandstorm answered</h3>
    <div class="art-steps">${p.a.map(([k,v])=>`<div class="art-step"><span class="as-k">${esc(k)}</span><p>${esc(v)}</p></div>`).join('')}</div>
    <div class="check art-human"><div class="t">◆ Where people stayed in charge</div>${esc(p.h)}</div>
    <blockquote>${esc(p.k)}</blockquote>
    <div class="art-cta"><div><b>Seeing your own shop in this story?</b><p>Start with a revenue audit and we'll show you where your systems lose the trail.</p></div><a class="btn btn-primary" href="get-started.html#contact">Book an audit</a></div>
  </div>
  <div class="art-more"><h3>More stories</h3><div class="posts">${[...rel,next].filter((x,j,a)=>a.indexOf(x)===j).slice(0,3).map(card).join('')}</div></div>`;
}
function route(){
  const p=POSTS.find(x=>x.s===location.hash.slice(1));
  list.hidden=!!p;view.hidden=!p;
  if(p){renderPost(p);document.getElementById('blog').scrollIntoView();}
}
renderList();route();addEventListener('hashchange',route);
}
