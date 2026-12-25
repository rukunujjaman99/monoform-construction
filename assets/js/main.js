(() => {
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const PHONE='6590976921';
// scroll: progress bar, navbar, back to top
const onScroll=()=>{const h=document.documentElement;
  $('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1))*100+'%';
  $('.navbar').classList.toggle('shrink',h.scrollTop>40);$('#top').classList.toggle('show',h.scrollTop>600);};
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// reveal + counters
const count=el=>{const to=+el.dataset.count,t0=performance.now();
  const f=t=>{const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*p)+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
  if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}),{threshold:.1});
$$('.reveal,[data-count]').forEach(e=>io.observe(e));
// desktop mega menu: hover, click and keyboard
const li=$('.has-mega');
if(li){const btn=$('#svcBtn');let timer;
  const open=v=>{li.classList.toggle('open',v);btn.setAttribute('aria-expanded',v)};
  const pick=i=>{$$('.m-tab').forEach(t=>{const on=t.dataset.i===i;t.classList.toggle('on',on);t.setAttribute('aria-expanded',on)});
    $$('.m-pane').forEach(p=>p.classList.toggle('on',p.dataset.i===i))};
  li.onpointerenter=e=>{if(e.pointerType!=='mouse')return;clearTimeout(timer);open(true)};
  li.onpointerleave=e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>open(false),200)};
  btn.onclick=e=>open(e.pointerType==='mouse'?true:!li.classList.contains('open'));
  $$('.m-tab').forEach(t=>t.onpointerenter=t.onfocus=t.onclick=()=>pick(t.dataset.i));
  $$('a',li).forEach(a=>a.addEventListener('click',()=>open(false)));
  document.addEventListener('click',e=>{if(!li.contains(e.target))open(false)});
  li.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);btn.focus()}});
  li.addEventListener('focusout',e=>{if(e.relatedTarget&&!li.contains(e.relatedTarget))open(false)});}
// sliding underline
const ink=$('.ink');
if(ink){const to=el=>{ink.style.width=el?el.offsetWidth-24+'px':0;if(el)ink.style.left=el.getBoundingClientRect().left-ink.parentElement.getBoundingClientRect().left+12+'px'};
  const home=()=>to($('.n-list .active'));
  $$('.n-list .n-link').forEach(a=>a.addEventListener('mouseenter',()=>to(a)));
  $('.n-list').addEventListener('mouseleave',home);addEventListener('resize',home);document.fonts.ready.then(home);home();}
// mobile drawer: close first, then jump to the link
$$('#drawer a[href*="#"]').forEach(a=>a.addEventListener('click',()=>bootstrap.Offcanvas.getOrCreateInstance('#drawer').hide()));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// sliders with arrows, dots and autoplay
$$('.slider').forEach(s=>{const rail=$('.rail',s),dots=$('.dots',s);
  const step=()=>[...rail.children].find(c=>!c.hidden).offsetWidth+parseFloat(getComputedStyle(rail).columnGap);
  const max=()=>Math.max(0,Math.round((rail.scrollWidth-rail.clientWidth)/step()));
  const go=i=>rail.scrollTo({left:i>max()?0:(i<0?max():i)*step(),behavior:'smooth'});
  const cur=()=>Math.round(rail.scrollLeft/step());
  const mark=()=>[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur()));
  const make=()=>{dots.innerHTML='';if(!max())return;for(let i=0;i<=max();i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>go(i);dots.append(b)}mark()};
  make();addEventListener('resize',make);rail.addEventListener('scroll',mark,{passive:true});
  $$('.arw',s).forEach(b=>b.onclick=()=>go(cur()+(b.classList.contains('next')?1:-1)));
  let hold=false;['pointerenter','focusin','touchstart'].forEach(ev=>s.addEventListener(ev,()=>hold=true,{passive:true}));
  ['pointerleave','focusout','touchend'].forEach(ev=>s.addEventListener(ev,()=>hold=false,{passive:true}));
  if(!still)setInterval(()=>!hold&&!document.hidden&&!s.classList.contains('grid-view')&&go(cur()+1),+s.dataset.auto);});
// lightbox
$$('.ph-card').forEach(c=>c.onclick=()=>{$('#lbImg').src=$('img',c).src;$('#lbImg').alt=$('img',c).alt;
  $('#lbCap').textContent=$('b',c).textContent;bootstrap.Modal.getOrCreateInstance('#lightbox').show()});
// service filter and See More
$$('[data-svc]').forEach(b=>b.onclick=()=>{$$('[data-svc]').forEach(x=>x.classList.toggle('active',x===b));
  $$('.s-item').forEach(c=>c.hidden=b.dataset.svc!=='all'&&c.dataset.cat!==b.dataset.svc)});
$$('.s-card .see').forEach(b=>b.onclick=()=>{const on=b.closest('.s-card').classList.toggle('more');b.textContent=on?'See Less':'See More';b.setAttribute('aria-expanded',on)});
const rm=$('#readMore');
if(rm)rm.onclick=()=>{const on=$('#moreBox').classList.toggle('open');rm.textContent=on?'Read Less':'Read More';rm.setAttribute('aria-expanded',on)};
// emergency circle shows the hovered service
$$('.fx').forEach(a=>{a.onmouseenter=a.onfocus=()=>$('#orbName').textContent=a.dataset.name;a.onmouseleave=a.onblur=()=>$('#orbName').textContent='Island-wide response'});
// hero photo tilt (mouse only)
const tilt=$('.tilt');
if(tilt&&!still){tilt.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=tilt.getBoundingClientRect();
  tilt.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg)`};
  tilt.onpointerleave=()=>tilt.style.transform='';}
// video grid-slider: player, filter and view switch
$$('.video').forEach(v=>v.onclick=()=>{const id=v.dataset.video;
  if(!id){$('small',v).textContent='Video coming soon';return}
  $('#vBody').innerHTML=`<div class="ratio" style="--bs-aspect-ratio:150%"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="Project video" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>`;
  bootstrap.Modal.getOrCreateInstance('#vModal').show()});
$('#vModal')?.addEventListener('hidden.bs.modal',()=>$('#vBody').innerHTML='');
const relay=()=>{$('.v-slider .rail').scrollTo({left:0});dispatchEvent(new Event('resize'))};
$$('[data-vf]').forEach(b=>b.onclick=()=>{$$('[data-vf]').forEach(x=>x.classList.toggle('active',x===b));
  $$('.video').forEach(v=>v.hidden=b.dataset.vf!=='all'&&v.dataset.cat!==b.dataset.vf);relay()});
$$('[data-view]').forEach(b=>b.onclick=()=>{$$('[data-view]').forEach(x=>x.classList.toggle('active',x===b));
  $('.v-slider').classList.toggle('grid-view',b.dataset.view==='grid');relay()});
// button ripple
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||still)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),x=document.createElement('span');
  x.className='ripple';x.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  b.append(x);setTimeout(()=>x.remove(),600)});
// service cards: light follows the mouse, quick view
$$('.s-card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
$$('.qv').forEach(q=>q.onclick=()=>{const c=q.closest('.s-card'),t=$('h3',c).textContent;
  $('#qImg').src=$('img',c).src;$('#qImg').alt=t;$('#qTitle').textContent=t;
  $('#qList').innerHTML=$$('li',c).map(l=>'<li>'+l.innerHTML+'</li>').join('');
  const [more,w]=$$('.s-btns a',c);$('#qMore').href=more.href;$('#qWa').href=w.href;
  bootstrap.Modal.getOrCreateInstance('#quick').show()});
// pick services, then add them to the form
const picks=new Set();
$$('[data-pick]').forEach(b=>b.onclick=()=>{const v=b.dataset.pick,on=!picks.has(v);on?picks.add(v):picks.delete(v);
  b.setAttribute('aria-pressed',on);b.classList.toggle(b.classList.contains('pill')?'active':'on',on);
  const i=$('i',b);if(b.classList.contains('pick'))i.className='bi bi-'+(on?'check-circle-fill':'plus-circle');
  $('.pickbar').hidden=!picks.size;$('#pickCount').textContent=picks.size+' selected';
  const m=$('textarea[name=Details]');m.value=picks.size?'I need a quote for: '+[...picks].join(', ')+'\n':''});
const ps=$('#pickSearch');
if(ps)ps.oninput=()=>$$('.s-find').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(ps.value.toLowerCase()));
// flip cards, checklist meter, share and copy
$$('.flip').forEach(f=>f.onclick=()=>f.setAttribute('aria-pressed',f.classList.toggle('on')));
$$('.tick input').forEach(i=>i.onchange=()=>$('.meter i').style.width=$$('.tick input:checked').length/$$('.tick input').length*100+'%');
const copy=(t,el)=>navigator.clipboard?.writeText(t).then(()=>el.textContent='Copied ✓').catch(()=>el.textContent='Copy failed');
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy,b));
$$('[data-share]').forEach(b=>b.onclick=()=>b.dataset.share==='wa'?window.open('https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href),'_blank','noopener'):copy(location.href,$('span',b)));
// service detail page: tabs and quote builder
const tabs=$$('.st-tab');
if(tabs.length){
  const openHash=()=>{const t=tabs.find(b=>b.dataset.bsTarget===location.hash);if(!t)return;
    bootstrap.Tab.getOrCreateInstance(t).show();setTimeout(()=>$('#services').scrollIntoView(),60)};
  addEventListener('hashchange',openHash);openHash();
  // a menu link to the hash already in the address bar fires no hashchange
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&a.pathname===location.pathname)setTimeout(openHash,50)});
  $$('[data-step]').forEach(b=>b.onclick=()=>{const i=tabs.findIndex(t=>t.classList.contains('active'));
    bootstrap.Tab.getOrCreateInstance(tabs[(i+ +b.dataset.step+tabs.length)%tabs.length]).show()});
  const opts=$$('.q-opt'),money=n=>'$'+n.toLocaleString('en-SG');
  const sum=()=>{const on=opts.filter(o=>o.checked);let lo=0,hi=0;on.forEach(o=>{lo+=+o.dataset.lo;hi+=+o.dataset.hi});
    const extra=[...added].filter(n=>!opts.some(o=>o.value===n)),all=[...on.map(o=>o.value),...extra];
    $('#qCount').textContent=all.length+' selected';
    $('#qTotal').textContent=!all.length?'Choose a service':lo?money(lo)+' – '+money(hi)+(extra.length?' + quotation':''):'Price on quotation';
    $('textarea[name=Details]').value=all.length?'I need a quote for: '+all.join(', ')+'\n':'';
    $$('.add').forEach(b=>{const v=b.dataset.name,y=all.includes(v);b.textContent=y?'✓ Added to quote':'+ Add to quote';b.setAttribute('aria-pressed',y)})};
  const added=new Set();
  opts.forEach(o=>o.onchange=()=>{if(!o.checked)added.delete(o.value);sum()});
  $$('.add').forEach(b=>b.onclick=()=>{const v=b.dataset.name,o=opts.find(x=>x.value===v);
    if(o){o.checked=!o.checked}else{added.has(v)?added.delete(v):added.add(v)}sum()});
}
// section links highlight
const sub=$$('.subnav a');
if(sub.length){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)sub.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'});
  sub.forEach(a=>{const t=$(a.hash);if(t)o.observe(t)})}
// open now (Singapore time)
const on=$('#openNow');
if(on){const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',hourCycle:'h23'}).format(new Date());
  on.textContent=h>=7&&h<22?'🟢 Open now (7 AM – 10 PM Singapore time)':'🌙 Office closed, emergency line open 24/7';}
// FAQ search
const fs=$('#faqSearch');
if(fs)fs.oninput=()=>{const q=fs.value.toLowerCase();let n=0;$$('#hf .accordion-item').forEach(i=>{i.hidden=!i.textContent.toLowerCase().includes(q);if(!i.hidden)n++});$('#faqNone').hidden=n>0};
// prefill the form from a menu link
const svc=new URLSearchParams(location.search).get('service');
if(svc){const m=$('textarea[name=Details]');if(m)m.value='I need a quote for: '+svc.slice(0,80)+'\n'}
// forms -> WhatsApp message
$$('form.quote').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  $$('input,textarea',f).forEach(i=>{i.value=i.value.trim()});
  if(!f.checkValidity()){f.classList.add('was-validated');f.querySelector(':invalid').focus();return}
  const text=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');
  const url='https://wa.me/'+PHONE+'?text='+encodeURIComponent('Quote request\n'+text);
  const out=$('.status',f);out.innerHTML='Your message is ready. <a target="_blank" rel="noopener">Open WhatsApp to send it</a>.';
  $('a',out).href=url;window.open(url,'_blank','noopener');}));
// blog filter / search / load more
const posts=$$('.post');
if(posts.length){let cat='all',limit=9;
  const draw=()=>{const q=$('#search').value.toLowerCase().trim();
    const hit=posts.filter(p=>(cat==='all'||p.dataset.cat===cat)&&p.textContent.toLowerCase().includes(q));
    posts.forEach(p=>p.hidden=true);hit.slice(0,limit).forEach(p=>p.hidden=false);
    $('#more').hidden=hit.length<=limit;$('#count').textContent=hit.length?`Showing ${Math.min(limit,hit.length)} of ${hit.length} articles`:'No articles match. Try another word.'};
  $('#search').oninput=()=>{limit=9;draw()};
  $$('[data-filter]').forEach(b=>b.onclick=()=>{cat=b.dataset.filter;limit=9;$$('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));draw()});
  $('#more').onclick=()=>{limit+=9;draw()};draw();}
// cost table search
const cf=$('#costFilter');
if(cf)cf.oninput=()=>$$('#costs tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(cf.value.toLowerCase()));
// renovation estimator
const est=$('#estimator');
if(est){const fmt=n=>'$'+n.toLocaleString('en-SG');
  const run=()=>{let lo=0,hi=0,n=0;$$('input:checked',est).forEach(i=>{lo+=+i.dataset.lo;hi+=+i.dataset.hi;n++});
    $('#estOut').textContent=n?fmt(lo)+' – '+fmt(hi):'Select at least one room'};
  est.addEventListener('change',run);run();}
// table of contents highlight
const links=$$('.toc a');
if(links.length){const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -65% 0px'});
  links.forEach(a=>spy.observe($(a.hash)));}
})();
// social links without a URL yet: do not jump to the top
document.querySelectorAll('[data-soon]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.title='Link coming soon'}));
// service list page: search, filter, grid/list, open sub-services
(()=>{const g=document.getElementById('slGrid');if(!g)return;
const all=s=>[...document.querySelectorAll(s)],q=document.getElementById('slSearch');let cat='all';
const draw=()=>{const v=q.value.toLowerCase().trim();let n=0;
  all('.sl-item').forEach(c=>{const hit=(cat==='all'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(v);c.hidden=!hit;if(hit)n++});
  document.getElementById('slCount').textContent=n?n+(n>1?' services':' service'):'No service matches. Try another word.'};
q.oninput=draw;
all('[data-slf]').forEach(b=>b.onclick=()=>{cat=b.dataset.slf;all('[data-slf]').forEach(x=>x.classList.toggle('active',x===b));draw()});
all('[data-sl]').forEach(b=>b.onclick=()=>{g.classList.toggle('list',b.dataset.sl==='list');all('[data-sl]').forEach(x=>x.classList.toggle('active',x===b))});
all('.sl-toggle').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.closest('.sl').classList.toggle('open')));
})();
// service list page: search, filter, grid/list, open sub-services
(()=>{const g=document.getElementById('slGrid');if(!g)return;
const all=s=>[...document.querySelectorAll(s)],q=document.getElementById('slSearch');let cat='all';
const draw=()=>{const v=q.value.toLowerCase().trim();let n=0;
  all('.sl-item').forEach(c=>{const hit=(cat==='all'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(v);c.hidden=!hit;if(hit)n++});
  document.getElementById('slCount').textContent=n?n+(n>1?' services':' service'):'No service matches. Try another word.'};
q.oninput=draw;
all('[data-slf]').forEach(b=>b.onclick=()=>{cat=b.dataset.slf;all('[data-slf]').forEach(x=>x.classList.toggle('active',x===b));draw()});
all('[data-sl]').forEach(b=>b.onclick=()=>{g.classList.toggle('list',b.dataset.sl==='list');all('[data-sl]').forEach(x=>x.classList.toggle('active',x===b))});
all('.sl-toggle').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.closest('.sl').classList.toggle('open')));
})();
// service cards: tap items to build a WhatsApp message, image opens details, 3D tilt
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.s-card').forEach(card=>{if(!card.querySelector('.s-btns'))return;
  const title=card.querySelector('h3').textContent,wa=card.querySelector('.s-btns .btn-wa'),base=wa.href.split('?')[0];
  const items=[...card.querySelectorAll('li')];
  const hint=document.createElement('p');hint.className='pick-hint';hint.setAttribute('aria-live','polite');hint.textContent='Tap items to add them to your message';
  card.querySelector('ul').after(hint);
  const update=()=>{const on=items.filter(l=>l.getAttribute('aria-pressed')==='true').map(l=>l.textContent);
    wa.href=base+'?text='+encodeURIComponent('Hi, I am interested in '+title+(on.length?': '+on.join(', '):''));
    wa.lastChild.textContent=on.length?' Send ('+on.length+')':' WhatsApp Us';
    hint.textContent=on.length?on.length+' selected':'Tap items to add them to your message'};
  items.forEach(l=>{l.tabIndex=0;l.setAttribute('role','button');l.setAttribute('aria-pressed','false');
    const flip=()=>{l.setAttribute('aria-pressed',l.getAttribute('aria-pressed')!=='true');update()};
    l.onclick=flip;l.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}}});
  card.querySelector('.s-img').addEventListener('click',e=>{if(!e.target.closest('.qv'))location.href=card.querySelector('.s-btns a').href});
});
const cards=document.querySelectorAll('.s-card,.sl');
if(!calm)cards.forEach(c=>{
  c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||c.closest('.list'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(900px) translateY(-8px) rotateX(${-y*4}deg) rotateY(${x*5}deg)`});
  c.addEventListener('pointerleave',()=>c.style.transform='')});
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)),{rootMargin:'-30% 0px -30% 0px'});
cards.forEach(c=>io.observe(c));
})();
