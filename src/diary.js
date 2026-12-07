/* ---------- Diary: a page a day. Pick how it felt, write what happened. Saves as you type and stays on this phone. ---------- */
const DYK='dr:diary:';
function diaryGet(dk){const e=S.get(DYK+dk,null);return e&&typeof e.t==='string'&&e.t.trim()?e:null;}
function diaryPut(dk,t){t=String(t||'').slice(0,20000);if(t.trim())S.set(DYK+dk,{t:t,at:Date.now()});else S.del(DYK+dk);}
/* every day with words or a mood, newest first */
function diaryDays(){
  const set=new Set();
  S.keys().forEach(k=>{const d=k.indexOf(DYK)===0?k.slice(DYK.length):(k.indexOf('dr:mood:')===0?k.slice(8):null);if(d&&isoOK(d)&&(diaryGet(d)||moodOf(d)))set.add(d);});
  return Array.from(set).sort().reverse();
}
const firstWords=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1).replace(/\s+\S*$/,'')+'…':t;};
const wordCount=t=>{const n=(String(t||'').trim().match(/\S+/g)||[]).length;return n?plural(n,'word'):'';};
function moodFor(dk){const md=moodOf(dk);return md?(MOODS.find(m=>m.v===md.v)||null):null;}

/* typing saves after a short pause, and straight away if the app is about to redraw or close */
let dyT=null,dyPend=null;
function flushDiary(){if(dyT){clearTimeout(dyT);dyT=null;}if(dyPend){diaryPut(dyPend.d,dyPend.t);dyPend=null;}}
function autoGrow(t){if(!t)return;t.style.height='auto';t.style.height=Math.max(200,t.scrollHeight+2)+'px';}
const isDy=t=>!!(t&&t.classList&&t.classList.contains('dy-text')&&isoOK(t.dataset.d));
const dyBit=(t,c)=>{const b=t.closest('.dy');return b?b.querySelector(c):null;};
document.addEventListener('input',e=>{
  const t=e.target;if(!isDy(t))return;
  dyPend={d:t.dataset.d,t:t.value};clearTimeout(dyT);
  dyT=setTimeout(()=>{flushDiary();const s=dyBit(t,'.dy-saved');if(s)s.textContent='Saved';},500);
  autoGrow(t);
  const s=dyBit(t,'.dy-saved');if(s)s.textContent='Saving…';
  const c=dyBit(t,'.dy-count');if(c)c.textContent=wordCount(t.value);
});
document.addEventListener('focusout',e=>{const t=e.target;if(isDy(t)){flushDiary();const s=dyBit(t,'.dy-saved');if(s&&diaryGet(t.dataset.d))s.textContent='Saved';}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushDiary();});
window.addEventListener('pagehide',flushDiary);

function diaryEditor(dk,id){
  const e=diaryGet(dk),md=moodOf(dk),txt=e?e.t:(md&&md.note||''),today=dk===dayKey();
  return '<div class="card dy">'+
    '<div class="mood" role="group" aria-label="How did the day feel">'+MOODS.map(m=>'<button type="button" data-act="dy-mood" data-d="'+dk+'" data-v="'+m.v+'" aria-pressed="'+(!!md&&md.v===m.v)+'" style="--c:'+m.c+'"><i></i><span>'+m.l+'</span></button>').join('')+'</div>'+
    '<textarea id="'+id+'" class="dy-text" data-d="'+dk+'" rows="7" autocapitalize="sentences" aria-label="'+(today?'Today’s diary':'Diary')+'" placeholder="'+(today?'How was today? Write anything.':'What happened this day?')+'">'+esc(txt)+'</textarea>'+
    '<div class="dy-foot"><span class="dy-saved">'+(e?'Saved':'Saves as you type')+'</span><span class="dy-count">'+wordCount(txt)+'</span></div>'+
  '</div>';
}
function diaryRows(days){
  let lastM='';
  return days.map(d=>{
    const D=parseD(d),mk=d.slice(0,7),e=diaryGet(d),mo=moodFor(d),md=moodOf(d);
    const head=mk!==lastM?'<div class="mhead">'+esc(label(D,{month:'long',year:'numeric'}))+'</div>':'';lastM=mk;
    return head+'<a class="row dyrow" href="#diary/'+d+'"><span class="dayb"><b>'+D.getDate()+'</b><small>'+DOW[D.getDay()]+'</small></span>'+
      '<span class="rt"><b>'+(mo?'<i class="md" style="--c:'+mo.c+'"></i>'+mo.l:'Diary')+'</b><small>'+esc(firstWords(e?e.t:(md&&md.note)||'Just a mood, no words',96))+'</small></span>'+IC.chev+'</a>';
  }).join('');
}
RENDER.push(function renderDiary(){
  const el=$('#v-diary');if(!el)return;
  flushDiary();
  const ae=document.activeElement,keep=ae&&ae.id==='dy-text'&&el.contains(ae)?{v:ae.value,s:ae.selectionStart,e:ae.selectionEnd}:null;
  const dk=dayKey(),days=diaryDays().filter(d=>d!==dk);
  el.innerHTML=lt('Diary',esc(label(rDate(),{weekday:'long',day:'numeric',month:'long'})))+
    diaryEditor(dk,'dy-text')+
    sec('Past days',days.length?'<div class="card list dylist">'+diaryRows(days)+'</div>':'<div class="card"><p class="empty">Days you write about will show here.</p></div>',days.length?meta(plural(days.length,'day')):'')+
    '<p class="foot">Your diary stays on this phone. Backups in Settings include it.</p>';
  const t=$('#dy-text');
  if(keep&&t){t.value=keep.v;try{t.focus({preventScroll:true});t.setSelectionRange(keep.s,keep.e);}catch(err){}}
  autoGrow(t);
});
PAGES.push({re:/^diary\/(\d{4}-\d{2}-\d{2})$/,title:m=>label(parseD(m[1]),{weekday:'short',day:'numeric',month:'short'}),parent:'diary',render:m=>{
  const d=m[1],D=parseD(d);
  return lt(esc(label(D,{weekday:'long'})),esc(label(D,{day:'numeric',month:'long',year:'numeric'})))+diaryEditor(d,'dy-text-p')+
    (diaryGet(d)||moodOf(d)?'<button class="btn danger" type="button" data-act="dy-del" data-d="'+d+'">Delete this day</button>':'');
}});
ACTS['dy-mood']=el=>{
  const d=el.dataset.d;if(!isoOK(d))return;
  flushDiary();
  const cur=moodOf(d)||{},v=Number(el.dataset.v);
  if(cur.v===v)S.del('dr:mood:'+d);else{S.set('dr:mood:'+d,{v:v,note:cur.note||''});haptic();}
  renderAll();
};
ACTS['dy-del']=el=>{
  const d=el.dataset.d;if(!isoOK(d))return;
  flushDiary();
  const e=S.get(DYK+d,null),m=S.get('dr:mood:'+d,null);
  S.del(DYK+d);S.del('dr:mood:'+d);
  back();renderAll();
  toast('Day deleted',()=>{if(e)S.set(DYK+d,e);if(m)S.set('dr:mood:'+d,m);renderAll();});
};
/* the Today page's evening nudge */
function diaryCard(){
  const dk=dayKey(),e=diaryGet(dk),mo=moodFor(dk);
  return sec('Diary','<a class="card row" href="#diary">'+icon('book','var(--purple)')+'<span class="rt"><b>'+(e?'Today’s diary':'Write today’s diary')+'</b><small>'+esc(e?firstWords(e.t,80):(mo?'Feeling '+mo.l.toLowerCase()+'. Add a few words?':'How was today?'))+'</small></span>'+IC.chev+'</a>');
}
