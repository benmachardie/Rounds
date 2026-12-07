/* ---------- core helpers ---------- */
const $=s=>document.querySelector(s);
const $$=s=>Array.prototype.slice.call(document.querySelectorAll(s));
const S={
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
  del(k){try{localStorage.removeItem(k);}catch(e){}},
  keys(){try{return Object.keys(localStorage).filter(k=>k.indexOf('dr:')===0);}catch(e){return [];}}
};
const pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseD=k=>{const p=String(k).split('-').map(Number);return new Date(p[0],(p[1]||1)-1,p[2]||1);};
const todayD=()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate());};
/* your day runs until 4am, so a late night still counts as tonight */
const dayKey=()=>dkey(new Date(Date.now()-4*3600000));
const rDate=()=>parseD(dayKey());
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const dayDiff=(a,b)=>Math.round((b-a)/86400000);
const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60);};
const toMin=s=>{const p=String(s).split(':').map(Number);return (p[0]||0)*60+(p[1]||0);};
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes();};
const dur=m=>{m=Math.max(0,Math.round(m));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':'');};
const fmt=s=>s>=60?Math.floor(s/60)+':'+pad(s%60):String(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(String(v==null?'':v).replace(/[£,\s]/g,''));return Number.isFinite(n)?n:NaN;};
const round2=n=>Math.round(n*100)/100;
const money=(n,dp)=>{dp=dp==null?2:dp;const v=Number(n)||0;const s=Math.abs(v).toLocaleString('en-GB',{minimumFractionDigits:dp,maximumFractionDigits:dp});return (v<-0.004?'−£':'£')+s;};
function fitAmt(el){if(!el)return;const v=String(el.value||el.placeholder||'0');el.style.width=(Math.max(1,v.length)+0.35)+'ch';}
function moneyParts(v){const s=money(v);const i=s.lastIndexOf('.');return i<0?esc(s):esc(s.slice(0,i))+'<small>'+esc(s.slice(i))+'</small>';}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const label=(d,o)=>{try{return d.toLocaleDateString('en-GB',o||{weekday:'short',day:'numeric',month:'short'});}catch(e){return dkey(d);}};
const list=k=>{const v=S.get(k,[]);return Array.isArray(v)?v:[];};
const ord=n=>n+((n%100>=11&&n%100<=13)?'th':(n%10===1?'st':n%10===2?'nd':n%10===3?'rd':'th'));
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DOWL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const isoOK=s=>/^\d{4}-\d{2}-\d{2}$/.test(s);
const plural=(n,w)=>n+' '+w+(n===1?'':'s');

const DEF_SPLIT={0:'Skill + mobility',1:'Back',2:'Chest',3:'Shoulders',4:'Core, lower back, neck',5:'Arms',6:'Legs'};
const DEF_SETTINGS={limit:150,weekStart:5,taxPot:0,taxTarget:0,taxDue:'',name:'',motion:'full',split:DEF_SPLIT};
function settings(){const s=S.get('dr:settings',{});const o=Object.assign({},DEF_SETTINGS,(s&&typeof s==='object')?s:{});o.split=Object.assign({},DEF_SPLIT,o.split||{});o.limit=Number(o.limit)||150;o.taxPot=Number(o.taxPot)||0;o.taxTarget=Number(o.taxTarget)||0;o.name=String(o.name||'').trim().slice(0,20);o.motion=o.motion==='calm'?'calm':'full';return o;}
function saveSettings(p){S.set('dr:settings',Object.assign(settings(),p));}
/* motion: full iOS-style animation unless Reduced is picked in Settings */
const calm=()=>settings().motion==='calm';
const reduceMotion=calm;
function applyMotion(){document.documentElement.classList.toggle('calm',calm());}

const ACTS={};
const RENDER=[];
const PAGES=[]; /* pushed pages: {re, title(m), parent, render(m), right()} */
let POP=null; /* the item just ticked, so only it plays the pop */
let renderPage=()=>{};
function renderAll(){flushDiary();
  RENDER.forEach(f=>{try{f();}catch(e){console.error(e);}});
  try{renderPage();}catch(e){console.error(e);}
  POP=null;
  runCounters();
}

/* view transitions: one helper so every change animates the same way */
const canVT=()=>!!document.startViewTransition&&document.visibilityState==='visible';
function vt(update,type){
  if(!canVT()){update();return null;}
  const kind=calm()?'fade':(type||'fade');
  const root=document.documentElement;
  root.dataset.vt=kind;
  let t=null;
  try{t=document.startViewTransition(()=>{update();});}
  catch(e){delete root.dataset.vt;update();return null;}
  const done=()=>{if(root.dataset.vt===kind)delete root.dataset.vt;};
  /* a transition can be cut short (the keyboard opening, say). That's fine: the change still happens. */
  if(t.ready)t.ready.catch(()=>{});
  if(t.updateCallbackDone)t.updateCallbackDone.catch(()=>{});
  t.finished.then(done,done);
  return t;
}

/* numbers that roll to their new value when they change, like Apple's own */
const CU={};
const CUF={money:v=>esc(money(v)),money0:v=>esc(money(v,0)),big:v=>moneyParts(v),int:v=>String(Math.round(v))};
function cu(key,val,f){const from=CU[key]==null?val:CU[key];CU[key]=val;return '<span class="cu" data-from="'+from+'" data-to="'+val+'" data-f="'+f+'">'+CUF[f](val)+'</span>';}
function runCounters(){
  $$('.cu').forEach(el=>{
    const a=Number(el.dataset.from),b=Number(el.dataset.to),f=CUF[el.dataset.f]||CUF.money;
    el.classList.remove('cu');
    if(!(Math.abs(a-b)>0.004)||calm())return;
    const t0=performance.now(),D=700;
    el.innerHTML=f(a);
    const step=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);el.innerHTML=f(p<1?a+(b-a)*e:b);if(p<1&&el.isConnected)requestAnimationFrame(step);};
    requestAnimationFrame(step);
  });
}

/* a light tap you can feel. iPhone gives one when a switch flips, so flip a hidden one. */
let hapL=null;
function haptic(){
  try{
    if(navigator.vibrate){navigator.vibrate(8);return;}
    if(!hapL){
      hapL=document.createElement('label');hapL.setAttribute('aria-hidden','true');hapL.style.display='none';
      const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;
      hapL.appendChild(i);document.body.appendChild(hapL);
    }
    hapL.click();
  }catch(e){}
}

const IC={
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg>',
  chev:'<svg class="chev" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l5 5-5 5"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.9v14.2a1.1 1.1 0 0 0 1.7.9l11-7.1a1.1 1.1 0 0 0 0-1.8l-11-7.1A1.1 1.1 0 0 0 7 4.9z"/></svg>',
  snd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>',
  food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1.2-3.5 3.6-3.5 7v3H17"/></svg>',
  takeaway:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>',
  fun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 8h9a4.5 4.5 0 0 1 4.3 5.8l-.9 3a2.3 2.3 0 0 1-3.9.8L14 15.5h-4l-2 2.1a2.3 2.3 0 0 1-3.9-.8l-.9-3A4.5 4.5 0 0 1 7.5 8z"/><path d="M8 11v3M6.5 12.5h3"/></svg>',
  bits:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H6.6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  other:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18" cy="12" r="1.9"/></svg>',
  fuel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M4 21h12M7.5 7h5M15 9h1.5a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8.5L18.5 5.5"/></svg>',
  dumbbell:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="9" width="2.4" height="6" rx="1"/><rect x="5.6" y="7" width="3" height="10" rx="1.1"/><rect x="8.6" y="11" width="6.8" height="2" rx="1"/><rect x="15.4" y="7" width="3" height="10" rx="1.1"/><rect x="18.6" y="9" width="2.4" height="6" rx="1"/></svg>',
  van:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.5 7A1.5 1.5 0 0 1 4 5.5h8.5A1.5 1.5 0 0 1 14 7v1.3h3.1a1.5 1.5 0 0 1 1.2.6l2.4 3.2c.2.3.3.6.3.9v2.7a1.5 1.5 0 0 1-1.5 1.5h-.5a2.4 2.4 0 0 0-4.7 0H9.2a2.4 2.4 0 0 0-4.7 0H4a1.5 1.5 0 0 1-1.5-1.5z"/><circle cx="6.8" cy="17.4" r="1.7"/><circle cx="16.6" cy="17.4" r="1.7"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  pound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 7.5a3.2 3.2 0 0 0-6 1.6c0 2.6 1.3 3.5 1.3 5.8 0 1.4-.7 2.5-2.1 3.1h7.8M7.8 13h5.6"/></svg>',
  stretch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 9.5l7 1.5 7-1.5M12 11v4l-3.5 5.5M12 15l3.5 5.5"/></svg>',
  yoga:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4.3" r="2.3"/><path d="M12 7.6c-1.3 0-2.3.8-2.5 2l-.5 3.1-3.3-2.2a1.15 1.15 0 0 0-1.3 1.9l4.6 3.1c.6.4 1.4.1 1.6-.6L12 12.6l1.4 2.3c.2.7 1 1 1.6.6l4.6-3.1a1.15 1.15 0 0 0-1.3-1.9l-3.3 2.2-.5-3.1c-.2-1.2-1.2-2-2.5-2z"/><path d="M3.6 18.4c0-1 .9-1.8 1.9-1.6l6.5 1 6.5-1c1-.2 1.9.6 1.9 1.6 0 .8-.6 1.5-1.4 1.6l-7 .9-7-.9c-.8-.1-1.4-.8-1.4-1.6z"/></svg>',
  wind:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 8.5h10.5a3 3 0 1 0-3-3"/><path d="M3 15.5h14.5a3 3 0 1 1-3 3"/><path d="M3 12h16"/></svg>',
  square:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11A1.5 1.5 0 0 1 19 5v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M9 3.5v17M12.5 8h3.5M12.5 11.5h3.5"/></svg>',card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.8" y="5.4" width="18.4" height="13.2" rx="2.6"/><path d="M2.8 9.9h18.4M6.6 15h3.2"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 20v-6M10 20V9M15 20v-4M20 20V5"/></svg>',swap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5h14.5L15 5M20 15.5H5.5L9 19"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.2 3.3a1.2 1.2 0 0 1 1.6 0l8 7.1c.8.7.3 2.1-.8 2.1H19v6.8a1.7 1.7 0 0 1-1.7 1.7h-3v-5.3h-4.6V21h-3A1.7 1.7 0 0 1 5 19.3v-6.8H4c-1.1 0-1.6-1.4-.8-2.1z"/></svg>',
  tree:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8 5.2 10.6h3.2L4 16.6h6.9v4.6a1.1 1.1 0 0 0 2.2 0v-4.6H20l-4.4-6h3.2z"/></svg>',
  refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" stroke="none"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5C4.5 10.5 10 4.8 20 4c-.6 10.2-6.3 15.5-15.5 15.5z" fill="currentColor"/><path d="M4.5 19.5L14 10" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/></svg>',
  belt:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="1.5" y="8" width="21" height="5" rx="1.2"/><rect x="9" y="6.3" width="6" height="8.4" rx="1.4"/><path d="M10 14.3l-2.6 6.4h2.9l1.7-4.6zM14 14.3l2.6 6.4h-2.9l-1.7-4.6z"/></svg>',
  egg:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c3.6 0 7 5.8 7 10.6a7 7 0 0 1-14 0C5 8.3 8.4 2.5 12 2.5z"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19.2 8.8a2.3 2.3 0 0 0-3.2-3.2L4.8 16.8 4 20z"/><path d="M14.5 7.1l3.2 3.2"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.6c0 1.2 2.5 2.8 5.5 2.8s5.5-1.6 5.5-2.8v-4.6M21.5 9.5v5"/></svg>',
  trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 17l5.5-5.5 4 4 7.5-8"/><path d="M15 7.5h5.5V13"/></svg>',
  face:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/></svg>'
};

/* toast with optional undo */
let toastT=null,toastUndo=null;
function toast(msg,undo){
  const t=$('#toast');
  toastUndo=undo||null;
  t.innerHTML='<span>'+esc(msg)+'</span>'+(undo?'<button type="button" data-act="undo">Undo</button>':'');
  t.classList.add('show');
  clearTimeout(toastT);
  toastT=setTimeout(()=>{t.classList.remove('show');toastUndo=null;},4500);
}
ACTS.undo=()=>{const u=toastUndo;toastUndo=null;$('#toast').classList.remove('show');if(u){u();renderAll();}};

function weekStartD(d){d=d||todayD();const ws=settings().weekStart;return addDays(d,-((d.getDay()-ws+7)%7));}
function taxYearStart(d){d=d||todayD();const y=(d.getMonth()>3||(d.getMonth()===3&&d.getDate()>=6))?d.getFullYear():d.getFullYear()-1;return new Date(y,3,6);}

/* jobs and pay days */
function jobs(){return list('dr:jobs');}
function payDate(j,from){
  const p=j.pay||{},t=from||todayD();
  if(p.type==='weekly'){const dow=p.dow==null?5:Number(p.dow);return addDays(t,(dow-t.getDay()+7)%7);}
  if(p.type==='every28'&&p.anchor){const a=parseD(p.anchor);const k=Math.max(0,Math.ceil(dayDiff(a,t)/28));return addDays(a,k*28);}
  return null;
}
function whenLabel(d){const n=dayDiff(todayD(),d);if(n===0)return 'Today';if(n===1)return 'Tomorrow';if(n<7)return label(d,{weekday:'long'});return label(d,{weekday:'short',day:'numeric',month:'short'});}
function shortWhen(d){const n=dayDiff(todayD(),d);if(n===0)return 'Today';if(n===1)return 'Tmrw';if(n<7)return DOW[d.getDay()];return d.getDate()+' '+label(d,{month:'short'});}
function nextPays(){return jobs().map(j=>{const d=payDate(j);return d?{job:j.n,id:j.id,d:d,when:whenLabel(d)}:null;}).filter(Boolean).sort((a,b)=>a.d-b.d);}

/* yoga, stretch and breathing sessions */
function mindLogs(){return list('dr:mind');}
function logMind(k,ref,mins){const a=mindLogs();a.push({id:uid(),d:dayKey(),k:k,ref:ref,m:Math.max(1,Math.round(mins)),t:Date.now()});S.set('dr:mind',a.slice(-1500));}
function mindStats(k){
  const t=rDate(),from=dkey(addDays(t,-6)),logs=mindLogs().filter(x=>x.k===k);
  const wk=logs.filter(x=>x.d>=from);
  const days=new Set(logs.map(x=>x.d));
  let d=t;if(!days.has(dkey(d)))d=addDays(d,-1);let streak=0;while(days.has(dkey(d))&&streak<999){streak++;d=addDays(d,-1);}
  return {mins:wk.reduce((a,x)=>a+(Number(x.m)||0),0),n:wk.length,streak:streak,today:logs.some(x=>x.d===dayKey())};
}

/* view builders: title, sub and inner are trusted markup from this file; escape user data before passing it in */
function lt(title,sub,date){return '<div class="lt">'+(date?'<span class="date">'+esc(label(new Date(),{weekday:'long',day:'numeric',month:'long'}))+'</span>':'')+'<h1>'+title+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>';}
function sec(title,inner,act){return '<div class="sec">'+(title?'<div class="sec-h"><h2>'+title+'</h2>'+(act||'')+'</div>':'')+inner+'</div>';}
function meta(txt,hot){return '<span class="meta'+(hot?' hot':'')+'">'+txt+'</span>';}
function icon(name,color){return '<span class="ic" style="--c:'+color+'">'+(IC[name]||'')+'</span>';}
function delBtn(act,id){return '<button class="round-btn" type="button" data-act="'+act+'" data-id="'+esc(id)+'" aria-label="Delete">'+IC.x+'</button>';}

/* bottom sheet: grows out of the button you tapped when it can */
const sheet=$('#sheet');
let sheetT=null,sheetSrc=null;
function openSheet(o,src){
  clearTimeout(sheetT);
  $('#sheet-t').textContent=o.title||'';
  $('#sheet-l').innerHTML=o.done?'':'<button class="tbtn" type="button" data-act="sheet-close">'+(o.cancel||'Cancel')+'</button>';
  $('#sheet-r').innerHTML=o.done?'<button class="tbtn strong" type="button" data-act="sheet-close">Done</button>':(o.action?'<button class="tbtn strong" type="button" data-act="'+o.action[1]+'"'+(o.action[2]?' data-id="'+esc(o.action[2])+'"':'')+'>'+esc(o.action[0])+'</button>':'');
  $('#sheet-b').innerHTML=o.body||'';
  $('#sheet-b').scrollTop=0;
  document.body.classList.add('lock');
  const sh=$('.sheet');
  sheetSrc=(src&&src.isConnected)?src:null;
  if(sheetSrc&&canVT()&&!calm()){
    sheetSrc.style.viewTransitionName='morph';
    const t=vt(()=>{sheetSrc.style.viewTransitionName='';sh.style.viewTransitionName='morph';sheet.hidden=false;sheet.classList.add('instant','open');},'morph');
    const end=()=>{sh.style.viewTransitionName='';sheet.classList.remove('instant');};
    if(t)t.finished.then(end,end);else end();
  }else{
    sheet.hidden=false;
    requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('open')));
  }
  if(o.focus)setTimeout(()=>{const f=$(o.focus);if(f)f.focus();},420);
}
function closeSheet(){
  if(sheet.hidden)return;
  const sh=$('.sheet');
  if(!coverOpen())document.body.classList.remove('lock');
  if(sheetSrc&&sheetSrc.isConnected&&canVT()&&!calm()){
    const src=sheetSrc;sheetSrc=null;
    sh.style.viewTransitionName='morph';
    const t=vt(()=>{sh.style.viewTransitionName='';sheet.classList.add('instant');sheet.classList.remove('open');sheet.hidden=true;src.style.viewTransitionName='morph';$('#sheet-b').innerHTML='';},'morph');
    const end=()=>{src.style.viewTransitionName='';sheet.classList.remove('instant');};
    if(t)t.finished.then(end,end);else end();
    return;
  }
  sheetSrc=null;
  sheet.classList.remove('open');
  sheetT=setTimeout(()=>{sheet.hidden=true;$('#sheet-b').innerHTML='';},430);
}
function sheetOpen(){return !sheet.hidden&&sheet.classList.contains('open');}
ACTS['sheet-close']=()=>closeSheet();
