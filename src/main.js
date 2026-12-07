/* ---------- navigation: tabs, pushed pages, the liquid tab selector, gestures, start-up ---------- */
const nav=$('#nav');
const TABS=['today','money','gym','yoga','diary'];
const TITLES={today:'Today',money:'Money',gym:'Gym',yoga:'Yoga',diary:'Diary'};
let route=null;
const tabRoute={},scrollPos={},zoomSel={};
function parseRoute(r){
  r=String(r||'').replace(/^#/,'');
  const p=r.split('/');
  const ok=TABS.indexOf(p[0])>-1;
  const tab=ok?p[0]:'today';
  const page=(ok&&p.length>1&&pageFor(r))?r:'';
  return {tab:tab,page:page,full:page||tab};
}
function pageFor(full){for(let i=0;i<PAGES.length;i++){const m=String(full).match(PAGES[i].re);if(m)return {pg:PAGES[i],m:m};}return null;}
function curTab(){return parseRoute(route).tab;}
renderPage=function(){
  const r=parseRoute(route),el=$('#v-page');
  if(!r.page)return;
  const f=pageFor(r.page);
  const z=el.querySelector('.zoom-target'),zn=z?z.style.viewTransitionName:'';
  /* typing on a page when it redraws? keep the words, the cursor and the keyboard */
  const ae=document.activeElement,keep=ae&&ae.id&&el.contains(ae)&&/^(TEXTAREA|INPUT)$/.test(ae.tagName)&&!/^(checkbox|radio|file)$/.test(ae.type||'')?{id:ae.id,v:ae.value,s:ae.selectionStart,e:ae.selectionEnd}:null;
  el.innerHTML=f?f.pg.render(f.m):'';
  if(keep){const n=document.getElementById(keep.id);if(n){n.value=keep.v;try{n.focus({preventScroll:true});n.setSelectionRange(keep.s,keep.e);}catch(err){}}}
  $$('#v-page .dy-text').forEach(autoGrow);
  if(zn){const nz=el.querySelector('.zoom-target');if(nz)nz.style.viewTransitionName=zn;}
};

let lastY=0;
function onScroll(){
  const y=window.scrollY||0;
  nav.classList.toggle('scrolled',y>4);nav.classList.toggle('titled',y>46);
  /* like iOS 26, the tab bar tucks in while you scroll down and comes back when you scroll up */
  const tb=$('#tabbar');
  if(calm()||y<120)tb.classList.remove('mini');
  else if(y>lastY+6)tb.classList.add('mini');
  else if(y<lastY-6)tb.classList.remove('mini');
  if(Math.abs(y-lastY)>6||y<120)lastY=y;
}
window.addEventListener('scroll',onScroll,{passive:true});
function navButtons(r){
  const L=$('#nav-l'),R=$('#nav-r'),T=$('#nav-t');
  if(r.page){
    const f=pageFor(r.page),parent=f?f.pg.parent:r.tab;
    L.innerHTML='<button class="back" type="button" data-act="back" aria-label="Back to '+TITLES[parent]+'">'+IC.back+'<span>'+TITLES[parent]+'</span></button>';
    R.innerHTML=f&&f.pg.right?f.pg.right(f.m):'';
    T.textContent=f?String(f.pg.title(f.m)):'';
    return;
  }
  L.innerHTML='';
  T.textContent=TITLES[r.tab];
  if(r.tab==='today')R.innerHTML='<button class="nbtn" type="button" data-act="settings" aria-label="Settings">'+IC.gear+'</button>';
  else if(r.tab==='money')R.innerHTML='<button class="nbtn" type="button" data-act="add-spend" aria-label="Add spend">'+IC.plus+'</button>';
  else R.innerHTML='';
}
function applyRoute(){
  const r=parseRoute(route);
  TABS.forEach(t=>{$('#v-'+t).hidden=!(t===r.tab&&!r.page);});
  const pg=$('#v-page');
  if(r.page){pg.hidden=false;renderPage();}else{pg.hidden=true;pg.innerHTML='';}
  $$('.tabbar a').forEach(a=>a.setAttribute('aria-current',a.dataset.tab===r.tab?'page':'false'));
  navButtons(r);
  window.scrollTo(0,scrollPos[r.full]||0);
  lastY=window.scrollY||0;$('#tabbar').classList.remove('mini');
  onScroll();
}
function setRoute(full){
  const n=parseRoute(full);
  route=n.full;tabRoute[n.tab]=n.full;
  try{history.replaceState(null,'','#'+route);}catch(e){}
  return n;
}
function go(full,how,src){
  const next=parseRoute(full),prev=route?parseRoute(route):null;
  if(prev&&prev.full===next.full){applyRoute();return;}
  if(prev)scrollPos[prev.full]=window.scrollY||0;
  if(next.page&&how!=='tab')scrollPos[next.full]=0;
  setRoute(next.full);
  moveBlob(TABS.indexOf(next.tab),how!=='none');
  if(how==='none'||!prev){applyRoute();return;}
  if(how==='zoom'&&src&&src.isConnected&&canVT()&&!calm()){
    if(src.dataset.zoom)zoomSel[next.full]='[data-zoom="'+src.dataset.zoom+'"]';
    src.style.viewTransitionName='zoom';
    const t=vt(()=>{src.style.viewTransitionName='';applyRoute();const h=$('#v-page .zoom-target');if(h)h.style.viewTransitionName='zoom';},'zoom');
    const end=()=>{const h=$('#v-page .zoom-target');if(h)h.style.viewTransitionName='';};
    if(t)t.finished.then(end,end);else end();
    return;
  }
  if(how==='zoom'){delete zoomSel[next.full];how='push';}
  vt(applyRoute,how);
}
function back(){
  const r=parseRoute(route);if(!r.page)return;
  const f=pageFor(r.page),parent=f?f.pg.parent:r.tab;
  const zs=zoomSel[r.full];
  scrollPos[r.full]=0;
  if(zs&&canVT()&&!calm()){
    const h=$('#v-page .zoom-target');
    if(h)h.style.viewTransitionName='zoom';
    setRoute(parent);
    const t=vt(()=>{if(h)h.style.viewTransitionName='';applyRoute();const c=document.querySelector(zs);if(c)c.style.viewTransitionName='zoom';},'zoom');
    const end=()=>{const c=document.querySelector(zs);if(c)c.style.viewTransitionName='';};
    if(t)t.finished.then(end,end);else end();
    return;
  }
  go(parent,'pop');
}
ACTS.back=()=>back();
function tabTap(tab){
  const r=parseRoute(route);
  if(tab===r.tab){
    if(r.page){go(tab,'pop');return;}
    window.scrollTo({top:0,behavior:calm()?'auto':'smooth'});
    return;
  }
  go(tabRoute[tab]||tab,'tab');
}

/* the liquid selector: slides between tabs and stretches as it goes, and follows your finger */
let blobI=null,blobP=null,suppressTab=false;
function moveBlob(i,animate){
  const b=$('#blob');if(!b)return;
  const to=i*100,from=blobP;
  blobI=i;blobP=to;
  if(b.getAnimations)b.getAnimations().forEach(a=>a.cancel());
  b.style.transform='translateX('+to+'%)';
  if(!animate||from==null||Math.abs(from-to)<1||calm()||!b.animate)return;
  const mid=(from+to)/2;
  b.animate([{transform:'translateX('+from+'%) scale(1,1)'},{transform:'translateX('+mid+'%) scale(1.3,.88)',offset:.42},{transform:'translateX('+to+'%) scale(.95,1.04)',offset:.78},{transform:'translateX('+to+'%) scale(1,1)'}],{duration:540,easing:'cubic-bezier(.3,.7,.2,1)'});
}
(function(){
  const bar=$('#tabbar-in');let drag=null;
  bar.addEventListener('touchstart',e=>{const t=e.touches[0];drag={x0:t.clientX,moved:false,i:null};},{passive:true});
  bar.addEventListener('touchmove',e=>{
    if(!drag)return;
    const t=e.touches[0];
    if(!drag.moved&&Math.abs(t.clientX-drag.x0)<10)return;
    drag.moved=true;
    const links=$$('.tabbar a'),rect=bar.getBoundingClientRect(),w=links[0].offsetWidth,b=$('#blob');
    let x=t.clientX-rect.left-5-w/2;x=Math.max(0,Math.min(x,(links.length-1)*w));
    if(b.getAnimations)b.getAnimations().forEach(a=>a.cancel());
    b.style.transform='translateX('+x+'px) scale(1.12,1.08)';blobP=w?x/w*100:blobP;
    const i=Math.round(x/w);drag.i=i;
    links.forEach((a,j)=>a.classList.toggle('hover',j===i));
  },{passive:true});
  const end=()=>{
    if(!drag)return;
    const d=drag;drag=null;
    $$('.tabbar a').forEach(a=>a.classList.remove('hover'));
    if(!d.moved||d.i==null)return;
    suppressTab=true;setTimeout(()=>{suppressTab=false;},450);
    const tab=TABS[d.i];
    if(tab===curTab())moveBlob(d.i,true);else tabTap(tab);
  };
  bar.addEventListener('touchend',end);bar.addEventListener('touchcancel',end);
})();

/* swipe in from the left edge to go back, like iOS: the page follows your thumb, and lets go with a flick */
function swipeBack(pg){
  const r=parseRoute(route);
  const done=()=>{pg.style.transition='';pg.style.transform='';document.body.classList.remove('swiping');};
  if(!r.page){done();return;}
  const f=pageFor(r.page),parent=f?f.pg.parent:r.tab,next=parseRoute(parent);
  scrollPos[r.full]=0;delete zoomSel[r.full];
  setRoute(next.full);moveBlob(TABS.indexOf(next.tab),true);
  vt(()=>{done();applyRoute();},'swipe');
}
(function(){
  let sx=null,sy=0,dx=0,on=false,lx=0,lt=0,v=0,pg=null;
  document.addEventListener('touchstart',e=>{
    sx=null;on=false;
    if(!parseRoute(route).page||coverOpen()||!sheet.hidden)return;
    const t=e.touches[0];if(t.clientX>28)return;
    sx=t.clientX;sy=t.clientY;dx=0;v=0;lx=sx;lt=performance.now();pg=$('#v-page');
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    if(sx==null)return;
    const t=e.touches[0],ddx=t.clientX-sx,ddy=t.clientY-sy;
    if(!on){
      if(Math.abs(ddy)>10&&Math.abs(ddy)>Math.abs(ddx)){sx=null;return;}
      if(ddx<8)return;
      on=true;pg.style.transition='none';document.body.classList.add('swiping');
    }
    dx=Math.max(0,ddx);
    const now=performance.now();if(now-lt>0){v=(t.clientX-lx)/(now-lt);lx=t.clientX;lt=now;}
    pg.style.transform='translate3d('+dx+'px,0,0)';
  },{passive:true});
  const end=()=>{
    if(sx==null)return;
    sx=null;if(!on)return;on=false;
    const w=window.innerWidth,out=dx>w*.4||(v>.45&&dx>36);
    if(calm()){if(out)swipeBack(pg);else{pg.style.transform='';document.body.classList.remove('swiping');}return;}
    pg.style.transition='transform .26s cubic-bezier(.25,.8,.25,1)';
    pg.style.transform=out?'translate3d('+w+'px,0,0)':'translate3d(0,0,0)';
    const p=pg;
    setTimeout(()=>{if(out)swipeBack(p);else{p.style.transition='';p.style.transform='';document.body.classList.remove('swiping');}},260);
  };
  document.addEventListener('touchend',end,{passive:true});
  document.addEventListener('touchcancel',end,{passive:true});
})();

window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(parseRoute(h).full===route)return;if(coverOpen())closeCover();if(!sheet.hidden)closeSheet();renderAll();go(h,'tab');});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a){
    e.preventDefault();
    if(a.dataset.tab){if(!suppressTab)tabTap(a.dataset.tab);return;}
    const target=a.getAttribute('href').slice(1),t=parseRoute(target),r=parseRoute(route);
    if(!sheet.hidden){sheetSrc=null;closeSheet();}
    if(t.tab===r.tab){
      if(t.page){go(t.full,a.dataset.zoom?'zoom':'push',a.dataset.zoom?a:null);return;}
      if(r.page){back();return;}
      window.scrollTo({top:0,behavior:calm()?'auto':'smooth'});return;
    }
    go(t.full,'tab');
    return;
  }
  const el=e.target.closest('[data-act]');
  if(!el)return;
  if(el.disabled)return;
  const f=ACTS[el.dataset.act];
  if(f){e.preventDefault();f(el,e);}
});
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='leave'){
    S.set('dr:leave',e.target.value||'06:30');
    const t=times();
    $$('[data-live="lights"]').forEach(n=>{n.textContent=t.lights;});
    $$('[data-live="wake"]').forEach(n=>{n.textContent=t.wake;});
  }
  else if(id==='pay-amt'){fitAmt(e.target);renderPayOut();}
  else if(id==='sp-amt')fitAmt(e.target);
});
document.addEventListener('change',e=>{
  const id=e.target.id;
  if(id==='leave'){renderAll();return;}
  if(id==='st-sound'){soundOn=e.target.checked;S.set('dr:sound',soundOn);if(soundOn)unlock();return;}
  if(id==='restore-file'){
    const f=e.target.files&&e.target.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=()=>afterRestore(importText(String(r.result||'')));
    r.onerror=()=>afterRestore('Couldn’t read that file.');
    r.readAsText(f);
  }
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(coverOpen()){if(MODE==='workout')ACTS['ws-close']();else closeCover();}
  else if(!sheet.hidden)closeSheet();
  else if(parseRoute(route).page)back();
});
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible')return;
  if(MODE==='player'||MODE==='breath'||MODE==='workout')keepAwake();
  else if(sheet.hidden&&!coverOpen()){renderAll();lastMin=-1;tickClock();}
});

/* drag a sheet down to close it: by its top, or from anywhere once it's scrolled to the top. A flick closes it too. */
(function(){
  const sh=$('.sheet'),sb=$('#sheet-b'),bg=$('.sheet-bg');let y0=null,dy=0,mode=0,ly=0,lt=0,v=0;
  sh.addEventListener('touchstart',e=>{
    y0=null;mode=0;dy=0;
    if(e.target.closest('button,input,textarea,select,label,.chips,a'))return;
    const head=!!e.target.closest('.grabber,.sheet-h');
    if(!head&&!(e.target.closest('#sheet-b')&&sb.scrollTop<=0))return;
    y0=e.touches[0].clientY;v=0;ly=y0;lt=performance.now();mode=head?1:2;
  },{passive:true});
  sh.addEventListener('touchmove',e=>{
    if(y0==null)return;
    const y=e.touches[0].clientY,d=y-y0;
    if(mode===2&&dy===0&&(d<=0||sb.scrollTop>0)){if(d<0)y0=null;return;}
    if(e.cancelable)e.preventDefault();
    if(dy===0){sh.style.transition='none';bg.style.transition='none';}
    dy=d>0?d:-Math.sqrt(-d)*1.6;
    const now=performance.now();if(now>lt){v=(y-ly)/(now-lt);ly=y;lt=now;}
    sh.style.transform='translateY('+dy.toFixed(1)+'px)';
    bg.style.opacity=String(Math.max(0,1-Math.max(0,dy)/(sh.offsetHeight||600)));
  },{passive:false});
  const end=()=>{
    if(y0==null)return;y0=null;
    const close=dy>110||(v>.5&&dy>24);
    sh.style.transition='';bg.style.transition='';bg.style.opacity='';sh.style.transform='';
    if(close){sheetSrc=null;closeSheet();}
    dy=0;
  };
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end);
})();

/* one-off tidy-ups when the app updates */
function nameHash(s){let h=5381;s=lc(s);for(let i=0;i<s.length;i++)h=(Math.imul(h,33)+s.charCodeAt(i))>>>0;return h;}
function migrate(force){
  if(!force&&Number(S.get('dr:mig',0))>=4)return;
  const js=jobs(),keep=js.filter(j=>nameHash(String(j.n||'').trim().split(/\s+/)[0])!==1761107774);
  if(keep.length!==js.length)S.set('dr:jobs',keep);
  S.set('dr:mig',4);
}

/* first run: load any setup this copy shipped with, without overwriting saved data */
(function seed(){
  const s=window.ROUNDS_SETUP;
  if(!s||S.get('dr:seeded',false))return;
  Object.keys(s).forEach(k=>{if(k.indexOf('dr:')===0&&S.get(k,null)==null)S.set(k,s[k]);});
  S.set('dr:seeded',true);
})();
migrate(false);
applyMotion();
renderSky(true);
renderAll();
go(location.hash.slice(1)||'today','none');
setInterval(tickClock,1000);
if(window.ROUNDS_PWA&&'serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});}
