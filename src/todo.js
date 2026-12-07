/* ---------- To do: today's list, next thing at the top. Anything not done rolls over to the next day. ---------- */
function todos(){return list('dr:todo');}
function saveTodos(a){const cut=dkey(addDays(rDate(),-14));S.set('dr:todo',a.filter(x=>x&&(!x.done||x.done>=cut)).slice(-300));}
/* in the evening, new ones are for tomorrow, so you can plan the day before */
const tmrwKey=()=>dkey(addDays(rDate(),1));
function todoEve(){const ph=dayPhase();return ph==='evening'||ph==='late';}
function todoToday(){
  const dk=dayKey(),tk=tmrwKey(),eve=todoEve(),a=todos(),byO=(x,y)=>(x.o||0)-(y.o||0);
  return {
    open:a.filter(x=>!x.done&&x.d<=dk).sort(byO),
    done:a.filter(x=>x.done===dk).sort((x,y)=>(x.at||0)-(y.at||0)),
    tmrw:eve?a.filter(x=>!x.done&&x.d===tk).sort(byO):[],
    later:a.filter(x=>!x.done&&x.d>dk&&!(eve&&x.d===tk))
  };
}
function todoFrom(x){
  const dk=dayKey();if(!x.d||x.d>=dk)return '';
  const n=dayDiff(parseD(x.d),rDate());
  return n===1?'From yesterday':'From '+(n<7?DOWL[parseD(x.d).getDay()]:label(parseD(x.d),{day:'numeric',month:'short'}));
}
let tdVT=false;
function todoRows(){
  const t=todoToday();
  const row=(x,i,dn)=>{
    const from=dn?'':todoFrom(x),next=!dn&&i===0&&t.open.length>1;
    return '<div class="row todo'+(dn?' done':'')+(next?' next':'')+(POP==='t:'+x.id?' pop':'')+'" data-id="'+esc(x.id)+'"'+(tdVT?' style="view-transition-name:td-'+esc(x.id)+'"':'')+'>'+
      '<button class="ck" type="button" data-act="td-tick" data-id="'+esc(x.id)+'" aria-pressed="'+dn+'" aria-label="'+(dn?'Not done: ':'Done: ')+esc(x.t)+'">'+IC.check+'</button>'+
      '<button class="rt td-t" type="button" data-act="td-open" data-id="'+esc(x.id)+'"><b>'+esc(x.t)+'</b>'+(next||from?'<small>'+(next?'<span class="nx">Next up</span>':'')+(next&&from?'. ':'')+esc(from)+'</small>':'')+'</button></div>';
  };
  return t.open.map((x,i)=>row(x,i,false)).join('')+t.done.map((x,i)=>row(x,i,true)).join('')+
    (t.tmrw.length?'<div class="row td-h"><span>Tomorrow</span></div>'+t.tmrw.map(x=>row(x,1,false)).join(''):'');
}
function todoMeta(){const t=todoToday(),n=t.open.length+t.done.length;return n?t.done.length+' of '+n:'';}
function todoSec(){
  const t=todoToday(),n=t.open.length+t.done.length;
  return sec('To do','<div class="card list todos"><div id="todo-list">'+todoRows()+'</div>'+
      '<div class="row td-add"><span class="ck add">'+IC.plus+'</span><input class="in" id="todo-in" maxlength="80" placeholder="'+todoPh(n)+'" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" aria-label="Add a to-do"></div></div>'+
      (t.later.length?'<p class="foot">'+plural(t.later.length,'thing')+' saved for later.</p>':(n?'':'<p class="foot">Anything you don’t finish moves to tomorrow.</p>')),
    '<span class="meta" id="todo-meta">'+todoMeta()+'</span>');
}
function refreshTodo(){
  const l=$('#todo-list');if(!l){renderAll();return;}
  l.innerHTML=todoRows();
  const m=$('#todo-meta');if(m)m.textContent=todoMeta();
  const i=$('#todo-in');if(i){const t=todoToday();i.placeholder=todoPh(t.open.length+t.done.length);}
  POP=null;
}
/* ticking one off slides it down to the done ones instead of jumping */
function todoMove(fn){
  if(!canVT()||calm()||!$('#todo-list')){fn();refreshTodo();return;}
  $$('#todo-list .row.todo').forEach(r=>{r.style.viewTransitionName='td-'+r.dataset.id;});
  tdVT=true;
  const t=vt(()=>{fn();refreshTodo();},'list');
  const end=()=>{tdVT=false;$$('#todo-list .row.todo').forEach(r=>{r.style.viewTransitionName='';});};
  if(t)t.finished.then(end,end);else end();
}
function addTodo(){
  const i=$('#todo-in');if(!i)return;
  const v=(i.value||'').trim().slice(0,80);i.value='';if(!v)return;
  const a=todos(),o=a.reduce((m,x)=>Math.max(m,x.o||0),0)+1,item={id:uid(),t:v,d:todoEve()?tmrwKey():dayKey(),o:o};
  a.push(item);saveTodos(a);haptic();
  todoMove(()=>{});
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='todo-in'){e.preventDefault();addTodo();}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='todo-in')addTodo();});
ACTS['td-tick']=el=>{
  const a=todos(),x=a.find(y=>y.id===el.dataset.id);if(!x)return;
  const was=!!x.done,last=!was&&todoToday().open.length===1;
  todoMove(()=>{
    if(was){delete x.done;delete x.at;}else{x.done=dayKey();x.at=Date.now();POP='t:'+x.id;}
    saveTodos(a);
  });
  if(!was)haptic();
  if(last)toast('All done for today');
};
let TD=null;
ACTS['td-open']=el=>{
  const x=todos().find(y=>y.id===el.dataset.id);if(!x)return;TD=x.id;
  openSheet({title:'To-do',action:['Save','td-save'],body:
    '<input class="in" id="td-edit" maxlength="80" value="'+esc(x.t)+'" autocomplete="off" autocapitalize="sentences" aria-label="To-do">'+
    '<div class="stack">'+
      (x.done?'':(x.d>dayKey()?'<button class="btn tinted" type="button" data-act="td-today">Move to today</button>':'<button class="btn tinted" type="button" data-act="td-first">Do this next</button><button class="btn tinted" type="button" data-act="td-tmrw">Move to tomorrow</button>'))+
      '<button class="btn danger" type="button" data-act="td-del">Delete</button>'+
    '</div>'},el);
};
function tdChange(f,msg){
  const a=todos(),before=a.map(x=>Object.assign({},x)),x=a.find(y=>y.id===TD);if(!x)return;
  const keep=f(a,x);saveTodos(keep||a);closeSheet();haptic();renderAll();
  if(msg)toast(msg,()=>S.set('dr:todo',before));
}
ACTS['td-save']=()=>{const v=($('#td-edit').value||'').trim().slice(0,80);if(!v){ACTS['td-del']();return;}tdChange((a,x)=>{x.t=v;});};
ACTS['td-first']=()=>tdChange((a,x)=>{x.o=a.reduce((m,y)=>Math.min(m,y.o||0),0)-1;},'Moved to the top');
ACTS['td-tmrw']=()=>tdChange((a,x)=>{x.d=tmrwKey();},'Moved to tomorrow');
ACTS['td-today']=()=>tdChange((a,x)=>{x.d=dayKey();},'Moved to today');
function todoPh(n){return todoEve()?'Add something for tomorrow':(n?'Add another':'Add something to do today');}
ACTS['td-del']=()=>tdChange(a=>a.filter(y=>y.id!==TD),'Deleted');
