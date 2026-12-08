/* ---------- Money: what came in, what went out, what's left, and where it's heading ---------- */
const CATS=[
  {id:'food',l:'Food',c:'var(--orange)',k:1},
  {id:'takeaway',l:'Takeaway',c:'var(--pink)',k:1},
  {id:'fun',l:'Fun',c:'var(--purple)',k:1},
  {id:'bits',l:'Bits',c:'var(--teal)',k:1},
  {id:'other',l:'Other',c:'var(--gray)',k:1},
  {id:'fuel',l:'Car and fuel',c:'var(--yellow)',k:0}
];
const cat=id=>CATS.find(c=>c.id===id)||CATS[4];
const counts=id=>!!cat(id).k;
let spCat='food',statRange='month';

/* gen 7: the Green section is gone. Its log is deleted, and old Green spends become Other so the weekly totals stay right */
(function(){try{
  if(S.get('dr:gen7',false))return;
  S.del('dr:green');
  const sp=list('dr:spends');let ch=false;sp.forEach(x=>{if(x&&x.c==='green'){x.c='other';ch=true;}});if(ch)S.set('dr:spends',sp);
  S.set('dr:gen7',true);
}catch(e){}})();
function spends(){return list('dr:spends');}
function pays(){return list('dr:pays');}
function weekRange(){const a=weekStartD();return [dkey(a),dkey(addDays(a,6)),a,addDays(a,6)];}
function weekSpends(){const r=weekRange();return spends().filter(s=>s.d>=r[0]&&s.d<=r[1]);}
function weekSpent(){return weekSpends().filter(s=>counts(s.c)).reduce((t,s)=>t+(Number(s.a)||0),0);}
const bySort=(a,b)=>a.d===b.d?(b.t||0)-(a.t||0):(a.d<b.d?1:-1);
const cspent=arr=>arr.filter(x=>counts(x.c)).reduce((t,x)=>t+(Number(x.a)||0),0);
function catBars(arr){
  const rows=CATS.map(c=>{const r=arr.filter(x=>x.c===c.id);return {c:c,n:r.length,a:r.reduce((t,x)=>t+(Number(x.a)||0),0)};}).filter(r=>r.n).sort((a,b)=>b.a-a.a);
  if(!rows.length)return '<p class="empty">Nothing logged yet.</p>';
  const max=Math.max.apply(null,rows.map(r=>r.a).concat([1]));
  return '<ul class="cats">'+rows.map(r=>'<li>'+icon(r.c.id,r.c.c)+'<span>'+esc(r.c.l)+' <small>'+r.n+' time'+(r.n===1?'':'s')+(r.c.k?'':', not counted')+'</small></span><span class="rv strong num">'+money(r.a)+'</span><span class="cb"><i style="width:'+(r.a/max*100).toFixed(1)+'%;background:'+r.c.c+'"></i></span></li>').join('')+'</ul>';
}
function perDayLine(left){
  const n=dayDiff(todayD(),weekRange()[3])+1;
  if(left<-0.004)return 'Over by '+money(-left)+' this week';
  if(n<=1)return 'Last day of the week';
  return 'About '+money(left/n,0)+' a day for '+n+' days';
}

/* a month's money: everything in, every spend (fuel too) and every bill */
function monthTotals(y,m){
  const a=dkey(new Date(y,m,1)),b=dkey(new Date(y,m+1,0));
  const ins=pays().filter(p=>p.d>=a&&p.d<=b),sp=spends().filter(x=>x.d>=a&&x.d<=b);
  return {inn:ins.reduce((s,p)=>s+(Number(p.a)||0),0),n:ins.length,sp:sp.reduce((s,x)=>s+(Number(x.a)||0),0)};
}
/* every bill gets an id, so one can be changed on its own */
function billList(){const b=list('dr:bills');let ch=false;b.forEach(x=>{if(x&&!x.id){x.id=uid();ch=true;}});if(ch)S.set('dr:bills',b);return b.filter(x=>x&&x.id);}
function billsTotal(){return list('dr:bills').reduce((s,b)=>s+(Number(b.a)||0),0);}
function moneyMonth(){
  const t=todayD(),mt=monthTotals(t.getFullYear(),t.getMonth()),bt=billsTotal();
  return {name:label(t,{month:'long'}),inn:mt.inn,n:mt.n,sp:mt.sp,bills:bt,out:mt.sp+bt,left:mt.inn-mt.sp-bt};
}
/* the next 12 months: what you have now, plus what's left each month. Uses your own numbers if you set them,
   otherwise the average of your last 3 months, or this month so far */
function projNums(){
  const P=S.get('dr:proj',{})||{},t=todayD(),y=t.getFullYear(),m=t.getMonth(),bt=billsTotal();
  const past=[1,2,3].map(i=>monthTotals(y,m-i)),cur=monthTotals(y,m);
  const ins=past.filter(x=>x.inn>0),sps=past.filter(x=>x.sp>0);
  const dim=new Date(y,m+1,0).getDate(),day=t.getDate();
  const estIn=ins.length>=2?ins.reduce((a,x)=>a+x.inn,0)/ins.length:0;
  const estOut=(sps.length?sps.reduce((a,x)=>a+x.sp,0)/sps.length:cur.sp/Math.max(1,day)*dim)+bt;
  const setIn=Number(P.inn)>0,setOut=Number(P.out)>0;
  const inM=setIn?Number(P.inn):estIn,outM=setOut?Number(P.out):estOut,save=Number(P.save)||0,net=inM-outM;
  return {save:save,inM:inM,outM:outM,net:net,estIn:estIn,estOut:estOut,setIn:setIn,setOut:setOut,pts:Array.from({length:13},(_,i)=>save+net*i)};
}
function projChart(pn){
  const W=320,H=150,PL=10,PR=10,PT=16,PB=26,v=pn.pts,neg=pn.net<-0.004;
  let hi=Math.max.apply(null,v.concat([0])),lo=Math.min.apply(null,v.concat([0]));
  if(hi-lo<1){hi+=100;}
  const pad=(hi-lo)*.1;hi+=pad;if(lo<0)lo-=pad;
  const X=i=>PL+i*(W-PL-PR)/12,Y=x=>PT+(hi-x)*(H-PT-PB)/(hi-lo);
  const P=v.map((x,i)=>X(i).toFixed(1)+','+Y(x).toFixed(1)),base=Y(Math.max(lo,0)).toFixed(1);
  const t=todayD(),ml=i=>i===0?'Now':label(new Date(t.getFullYear(),t.getMonth()+i,1),{month:'short'});
  let g='';
  if(lo<0&&hi>0)g+='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(0).toFixed(1)+'" y2="'+Y(0).toFixed(1)+'" class="zero"/>';
  [0,3,6,9,12].forEach(i=>{g+='<line x1="'+X(i).toFixed(1)+'" x2="'+X(i).toFixed(1)+'" y1="'+PT+'" y2="'+(H-PB)+'" class="grid"/><text x="'+X(i).toFixed(1)+'" y="'+(H-7)+'" class="axis" text-anchor="'+(i===0?'start':i===12?'end':'middle')+'">'+esc(ml(i))+'</text>';});
  const last=P[12].split(',');
  return '<div class="pj-chart'+(neg?' neg':'')+'"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc('From '+money(pn.save,0)+' now to '+money(v[12],0)+' in 12 months')+'">'+g+
    '<path d="M'+X(0).toFixed(1)+','+base+' L'+P.join(' L')+' L'+X(12).toFixed(1)+','+base+' Z" class="area"/><polyline points="'+P.join(' ')+'" class="line"/>'+
    '<circle cx="'+P[0].split(',')[0]+'" cy="'+P[0].split(',')[1]+'" r="3.5" class="dot"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="5" class="dot end"/></svg></div>';
}
function projSec(){
  const pn=projNums(),end=pn.pts[12],t=todayD(),when=label(new Date(t.getFullYear()+1,t.getMonth(),1),{month:'long',year:'numeric'});
  const none=pn.inM<=0;
  const body=none?'<div class="pad"><p class="empty" style="padding:0">Tap Edit and put in what you usually get paid in a month. Your next 12 months show up here.</p></div>':
    '<div class="pj-top"><span class="big'+(end<-0.004?' neg':'')+'">'+cu('m-proj',end,'money0')+'</span><span class="rv">by '+esc(when)+'</span></div>'+projChart(pn)+
    '<p class="pj-note">'+(pn.net>=0?money(pn.net,0)+' a month left over':money(-pn.net,0)+' a month more going out than coming in')+'. '+money(pn.inM,0)+' in, '+money(pn.outM,0)+' out'+(pn.save>0?', from '+money(pn.save,0)+' saved.':'.')+'</p>';
  return sec('Next 12 months','<div class="card pj">'+body+'</div>'+(none?'':'<p class="foot">'+((pn.setIn||pn.setOut)?'Using the numbers you set.':'Worked out from what you log. Tap Edit to use your own.')+'</p>'),'<button class="act" type="button" data-act="proj-edit">Edit</button>');
}

/* everything in and out, newest first */
function moneyFeed(from,to){
  const a=pays().filter(p=>p.d>=from&&p.d<=to).map(p=>({io:'in',x:p,d:p.d,t:p.t||0}));
  const b=spends().filter(s=>s.d>=from&&s.d<=to).map(s=>({io:'out',x:s,d:s.d,t:s.t||0}));
  return a.concat(b).sort(bySort);
}
function feedRow(f,noDay){
  const when=d=>noDay?'':', '+label(parseD(d));
  if(f.io==='in'){const p=f.x;return '<button class="row" type="button" data-act="in-edit" data-id="'+esc(p.id)+'">'+icon('plus','var(--money)')+'<span class="rt"><b>'+esc(p.src||'Money in')+'</b><small>Money in'+esc(when(p.d))+'</small></span><span class="rv strong num pos">+'+money(p.a)+'</span>'+IC.chev+'</button>';}
  const x=f.x,c=cat(x.c);
  return '<button class="row" type="button" data-act="edit-spend" data-id="'+esc(x.id)+'">'+icon(c.id,c.c)+'<span class="rt"><b>'+esc(x.n||c.l)+'</b><small>'+esc(c.l)+esc(when(x.d))+(c.k?'':', not counted')+'</small></span><span class="rv strong num">'+money(x.a)+'</span>'+IC.chev+'</button>';
}

RENDER.push(function renderMoney(){
  const s=settings(),wr=weekRange(),t=todayD(),mm=moneyMonth();
  const wk=weekSpends(),counted=wk.filter(x=>counts(x.c)),spent=cspent(wk),left=s.limit-spent;
  const ms=dkey(new Date(t.getFullYear(),t.getMonth(),1)),me=dkey(new Date(t.getFullYear(),t.getMonth()+1,0));
  const mon=spends().filter(x=>x.d>=ms&&x.d<=me);
  const bills=billList().slice().sort((a,b)=>a.d-b.d),btotal=billsTotal(),dom=t.getDate();
  const thisM=bills.filter(b=>b.d>=dom),nextM=bills.filter(b=>b.d<dom),next=thisM[0]||nextM[0];
  const dueIn=b=>{const y=t.getFullYear(),m=t.getMonth()+(b.d>=dom?0:1);const last=new Date(y,m+1,0).getDate();return dayDiff(t,new Date(y,m,Math.min(b.d,last)));};
  const dueWord=n=>n===0?'today':n===1?'tomorrow':'in '+n+' days';
  const billRow=b=>'<button class="row'+(b===next?' next':'')+'" type="button" data-act="bill-edit" data-id="'+esc(b.id)+'"><span class="dayb"><b>'+b.d+'</b><small>'+ord(b.d).slice(String(b.d).length)+'</small></span><span class="rt"><b>'+esc(b.n)+'</b>'+(b===next?'<small>Next up, '+dueWord(dueIn(b))+'</small>':'')+'</span><span class="rv num">'+money(b.a)+'</span>'+IC.chev+'</button>';
  const monthName=off=>label(new Date(t.getFullYear(),t.getMonth()+off,1),{month:'long'});
  const denom=Math.max(s.limit,spent)||1;
  const segs=CATS.filter(c=>c.k).map(c=>({c:c,a:counted.filter(x=>x.c===c.id).reduce((a,x)=>a+(Number(x.a)||0),0)})).filter(x=>x.a>0).sort((a,b)=>b.a-a.a);
  const resets=label(addDays(wr[3],1),{weekday:'long'});
  const feed=moneyFeed(ms,me);
  const hasIn=mm.inn>0;

  $('#v-money').innerHTML=
    lt('Money',esc(mm.name))+
    '<div class="card mh">'+
      '<span class="lbl">'+(hasIn?'Left this month':'Out this month')+'</span>'+
      '<span class="big'+(hasIn&&mm.left<-0.004?' neg':'')+'">'+cu('m-left',hasIn?mm.left:mm.out,'big')+'</span>'+
      '<div class="mh-io"><div><small>In</small><b class="num pos">'+money(mm.inn)+'</b><span>'+(mm.n?plural(mm.n,'payment'):'Nothing yet')+'</span></div>'+
        '<div><small>Out</small><b class="num">'+money(mm.out)+'</b><span>'+money(mm.sp,0)+' spent, '+money(mm.bills,0)+' bills</span></div></div>'+
      '<div class="acts"><button class="btn go" type="button" data-act="in-add" style="--c:var(--money)">'+IC.plus+'Money in</button><button class="btn tinted" type="button" data-act="add-spend">'+IC.minus+'Money out</button></div>'+
      (hasIn?'':'<p class="note muted">Add what you get paid to see what’s left.</p>')+
    '</div>'+
    sec('This week',
      '<div class="card pad wkc"><div class="inrow"><span class="big'+(left<0?' neg':'')+'">'+moneyParts(left)+'</span><span class="rv">left of '+money(s.limit,0)+'</span></div>'+
        '<div class="meter" role="img" aria-label="'+esc(money(spent))+' of '+esc(money(s.limit,0))+' spent">'+segs.map(x=>'<i style="width:'+(x.a/denom*100).toFixed(2)+'%;background:'+x.c.c+'"></i>').join('')+'</div>'+
        '<div class="inrow"><span class="pace'+(left<-0.004?' neg':'')+'">'+esc(perDayLine(left))+'</span><span class="rv">Resets '+esc(resets)+'</span></div></div>'+
      '<div class="qas qadd" role="group" aria-label="Add a spend">'+['food','takeaway','fun','bits'].map(id=>{const c=cat(id);return '<button class="qa" type="button" data-act="add-spend" data-cat="'+id+'">'+icon(id,c.c)+esc(c.l)+'</button>';}).join('')+'</div>',
      meta(esc(label(wr[2],{weekday:'short',day:'numeric'}))+' to '+esc(label(wr[3],{weekday:'short',day:'numeric'}))))+
    projSec()+
    sec('Debts',debtsRow())+
    sec('Spending','<div class="segc" role="group" aria-label="Range"><button type="button" data-act="stat-range" data-r="week" aria-pressed="'+(statRange==='week')+'">This week</button><button type="button" data-act="stat-range" data-r="month" aria-pressed="'+(statRange==='month')+'">'+esc(mm.name)+'</button></div><div class="card">'+catBars(statRange==='week'?wk:mon)+'</div>')+
    sec('Recent',feed.length?'<div class="card list icons">'+feed.slice(0,5).map(f=>feedRow(f)).join('')+'</div>'+(feed.length>5?'<a class="btn plain seeall" href="#money/all">See all '+feed.length+'</a>':'<p class="foot">Tap one to change it.</p>'):'<div class="card"><p class="empty">Nothing logged this month yet.</p></div>')+
    sec('Bills',bills.length?'<div class="card list bills">'+
      (thisM.length?(nextM.length?'<div class="mhead">Rest of '+esc(monthName(0))+'</div>':'')+thisM.map(billRow).join(''):'')+
      (nextM.length?'<div class="mhead">'+esc(monthName(1))+'</div>'+nextM.map(billRow).join(''):'')+
      '</div><p class="foot">'+money(btotal)+' a month. Tap one to change it.</p>':'<div class="card"><p class="empty">No bills yet. Add them in Settings.</p></div>','<button class="act" type="button" data-act="settings">Edit</button>')+
    sec('Learn','<a class="card row learnrow" href="#money/learn">'+icon('cap','var(--money)')+'<span class="rt"><b>Money basics</b><small>Short reads, and ideas for investing</small></span>'+IC.chev+'</a>');
});

/* this month, every entry */
PAGES.push({re:/^money\/all$/,title:()=>label(todayD(),{month:'long'}),parent:'money',render:()=>{
  const t=todayD(),ms=dkey(new Date(t.getFullYear(),t.getMonth(),1)),me=dkey(new Date(t.getFullYear(),t.getMonth()+1,0)),feed=moneyFeed(ms,me);
  if(!feed.length)return '<div class="card"><p class="empty">Nothing logged this month yet.</p></div>';
  const days=[];feed.forEach(f=>{const l=days[days.length-1];if(l&&l.d===f.d)l.f.push(f);else days.push({d:f.d,f:[f]});});
  return days.map(g=>sec(esc(label(parseD(g.d),{weekday:'long',day:'numeric',month:'long'})),'<div class="card list icons">'+g.f.map(f=>feedRow(f,true)).join('')+'</div>')).join('')+'<p class="foot">Tap one to change or delete it.</p>';
}});

/* add / edit a spend (money out) */
function spendSheet(item,src){
  const c=item?item.c:spCat;
  openSheet({
    title:item?'Edit money out':'Money out',
    action:item?['Save','spend-save',item.id]:['Add','spend-save'],
    focus:item?null:'#sp-amt',
    body:
      '<div class="amt"><span>£</span><input id="sp-amt" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Amount in pounds" value="'+(item?esc(Number(item.a).toFixed(2)):'')+'"></div>'+
      '<div class="cat-grid" role="group" aria-label="Category">'+CATS.map(k=>'<button type="button" class="cat" data-act="sp-cat" data-cat="'+k.id+'" aria-pressed="'+(k.id===c)+'" style="--c:'+k.c+'">'+icon(k.id,k.c)+k.l+'</button>').join('')+'</div>'+
      '<div class="card list"><div class="row"><input class="in" id="sp-note" style="background:none;padding:0" maxlength="60" placeholder="Note, like the shop" autocomplete="off" value="'+(item?esc(item.n||''):'')+'"></div><div class="row inrow"><label for="sp-date">Day</label><input type="date" id="sp-date" class="in" style="width:auto;padding:7px 11px" value="'+(item?esc(item.d):dkey())+'"></div></div>'+
      '<p class="foot">Car and fuel don’t count towards your weekly limit.</p>'+
      (item?'<button class="btn danger" type="button" data-act="spend-del" data-id="'+esc(item.id)+'">Delete</button>':'')
  },src);
  spCat=c;
  fitAmt($('#sp-amt'));
}
ACTS['add-spend']=el=>{const c=el&&el.dataset?el.dataset.cat:null;if(c&&CATS.some(k=>k.id===c))spCat=c;spendSheet(null,el);};
ACTS['edit-spend']=el=>{const it=spends().find(x=>x.id===el.dataset.id);if(it)spendSheet(it,el);};
ACTS['sp-cat']=el=>{spCat=el.dataset.cat;$$('[data-act="sp-cat"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['spend-save']=el=>{
  const a=num($('#sp-amt').value);
  if(!Number.isFinite(a)||a<=0){toast('Type an amount first.');$('#sp-amt').focus();return;}
  const d=($('#sp-date').value||'').slice(0,10);
  const n=($('#sp-note').value||'').trim().slice(0,60);
  const arr=spends(),id=el.dataset.id;
  if(id){
    const i=arr.findIndex(x=>x.id===id);if(i<0)return;
    const before=Object.assign({},arr[i]);
    arr[i]=Object.assign({},arr[i],{a:round2(a),c:spCat,n:n,d:isoOK(d)?d:arr[i].d});
    S.set('dr:spends',arr);closeSheet();haptic();renderAll();
    toast('Updated',()=>{const a2=spends();const j=a2.findIndex(x=>x.id===id);if(j>-1){a2[j]=before;S.set('dr:spends',a2);}});
    return;
  }
  const item={id:uid(),d:isoOK(d)?d:dkey(),a:round2(a),c:spCat,n:n,t:Date.now()};
  arr.push(item);S.set('dr:spends',arr);closeSheet();haptic();renderAll();
  const left=settings().limit-weekSpent();
  toast(money(item.a)+' out'+(counts(item.c)?'. '+money(left)+' left this week':''),()=>{S.set('dr:spends',spends().filter(x=>x.id!==item.id));});
};
ACTS['spend-del']=el=>{
  const arr=spends(),item=arr.find(x=>x.id===el.dataset.id);
  S.set('dr:spends',arr.filter(x=>x.id!==el.dataset.id));closeSheet();renderAll();
  if(item)toast('Deleted '+money(item.a),()=>{const a2=spends();a2.push(item);S.set('dr:spends',a2);});
};
ACTS['stat-range']=el=>{statRange=el.dataset.r==='week'?'week':'month';renderAll();};

/* add / edit money in */
function inSources(){const o=[];pays().slice().sort(bySort).forEach(p=>{const s=String(p.src||'').trim();if(s&&o.indexOf(s)<0)o.push(s);});return o.slice(0,4);}
function inSheet(item,src){
  const srcs=inSources(),cur=item?String(item.src||''):(srcs[0]||'');
  openSheet({
    title:item?'Edit money in':'Money in',
    action:item?['Save','in-save',item.id]:['Add','in-save'],
    focus:item?null:'#in-amt',
    body:
      '<div class="amt amt-in"><span>£</span><input id="in-amt" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Amount in pounds" value="'+(item?esc(Number(item.a).toFixed(2)):'')+'"></div>'+
      (srcs.length?'<div class="chips wrap" role="group" aria-label="From">'+srcs.map(x=>'<button type="button" class="chip" data-act="in-src" data-s="'+esc(x)+'" aria-pressed="'+(x===cur)+'">'+esc(x)+'</button>').join('')+'</div>':'')+
      '<div class="card list"><div class="row"><input class="in" id="in-src" style="background:none;padding:0" maxlength="40" placeholder="From, like wages or a sale" autocomplete="off" value="'+esc(cur)+'"></div><div class="row inrow"><label for="in-date">Day</label><input type="date" id="in-date" class="in" style="width:auto;padding:7px 11px" value="'+(item?esc(item.d):dkey())+'"></div></div>'+
      (item?'<button class="btn danger" type="button" data-act="in-del" data-id="'+esc(item.id)+'">Delete</button>':'')
  },src);
  fitAmt($('#in-amt'));
}
ACTS['in-add']=el=>inSheet(null,el);
ACTS['in-edit']=el=>{const it=pays().find(x=>x.id===el.dataset.id);if(it)inSheet(it,el);};
ACTS['in-src']=el=>{$('#in-src').value=el.dataset.s;$$('[data-act="in-src"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['in-save']=el=>{
  const a=num($('#in-amt').value);
  if(!Number.isFinite(a)||a<=0){toast('Type an amount first.');$('#in-amt').focus();return;}
  const d=($('#in-date').value||'').slice(0,10),from=($('#in-src').value||'').trim().slice(0,40);
  const arr=pays(),id=el.dataset.id;
  if(id){
    const i=arr.findIndex(x=>x.id===id);if(i<0)return;
    const before=Object.assign({},arr[i]);
    arr[i]=Object.assign({},arr[i],{a:round2(a),src:from,d:isoOK(d)?d:arr[i].d});
    S.set('dr:pays',arr);closeSheet();haptic();renderAll();
    toast('Updated',()=>{const a2=pays();const j=a2.findIndex(x=>x.id===id);if(j>-1){a2[j]=before;S.set('dr:pays',a2);}});
    return;
  }
  const item={id:uid(),d:isoOK(d)?d:dkey(),a:round2(a),src:from,t:Date.now()};
  arr.push(item);S.set('dr:pays',arr);closeSheet();haptic();renderAll();
  toast(money(item.a)+' in. '+money(moneyMonth().left)+' left this month',()=>{S.set('dr:pays',pays().filter(x=>x.id!==item.id));});
};
ACTS['in-del']=el=>{
  const arr=pays(),item=arr.find(x=>x.id===el.dataset.id);
  S.set('dr:pays',arr.filter(x=>x.id!==el.dataset.id));closeSheet();renderAll();
  if(item)toast('Deleted '+money(item.a),()=>{const a2=pays();a2.push(item);S.set('dr:pays',a2);});
};
document.addEventListener('input',e=>{if(e.target.id==='in-amt'||e.target.id==='bl-amt')fitAmt(e.target);});

/* change a bill: a new price, name or day */
ACTS['bill-edit']=el=>{
  const b=billList().find(x=>x.id===el.dataset.id);if(!b)return;
  openSheet({title:'Edit bill',action:['Save','bill-save',b.id],body:
    '<div class="amt"><span>£</span><input id="bl-amt" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Amount in pounds" value="'+esc(Number(b.a).toFixed(2))+'"></div>'+
    '<div class="card list"><div class="row inrow"><label for="bl-n">Name</label><input class="in dbin" id="bl-n" maxlength="30" autocomplete="off" value="'+esc(b.n)+'"></div>'+
    '<div class="row inrow"><label for="bl-d">Day of the month</label><input class="in dbin" id="bl-d" inputmode="numeric" maxlength="2" autocomplete="off" value="'+esc(b.d)+'"></div></div>'+
    '<button class="btn danger" type="button" data-act="bill-remove" data-id="'+esc(b.id)+'">Delete bill</button>'},el);
  fitAmt($('#bl-amt'));
};
ACTS['bill-save']=el=>{
  const arr=billList(),i=arr.findIndex(x=>x.id===el.dataset.id);if(i<0)return;
  const a=num($('#bl-amt').value),d=Math.round(num($('#bl-d').value)),n=($('#bl-n').value||'').trim().slice(0,30);
  if(!Number.isFinite(a)||a<=0){toast('Type an amount first.');$('#bl-amt').focus();return;}
  if(!n){toast('Give the bill a name.');return;}
  if(!(d>=1&&d<=31)){toast('Pick a day from 1 to 31.');return;}
  const before=arr.map(x=>Object.assign({},x));
  arr[i]=Object.assign({},arr[i],{a:round2(a),n:n,d:d});S.set('dr:bills',arr);
  closeSheet();haptic();renderAll();
  toast(n+' is now '+money(a)+' a month',()=>S.set('dr:bills',before));
};
ACTS['bill-remove']=el=>{
  const before=billList(),item=before.find(x=>x.id===el.dataset.id);
  S.set('dr:bills',before.filter(x=>x.id!==el.dataset.id));closeSheet();renderAll();
  if(item)toast('Deleted '+item.n,()=>S.set('dr:bills',before));
};

/* your own numbers for the 12-month line */
ACTS['proj-edit']=el=>{
  const P=S.get('dr:proj',{})||{},pn=projNums();
  const v=x=>Number(x)>0?esc(round2(Number(x))):'';
  openSheet({title:'Your numbers',action:['Save','proj-save'],body:
    '<div class="card list"><div class="row inrow"><label for="pj-save">Saved now</label><input class="in dbin" id="pj-save" inputmode="decimal" placeholder="£0" value="'+v(P.save)+'" autocomplete="off"></div>'+
    '<div class="row inrow"><label for="pj-in">Money in a month</label><input class="in dbin" id="pj-in" inputmode="decimal" placeholder="'+(pn.estIn>0?esc(money(pn.estIn,0)):'£0')+'" value="'+v(P.inn)+'" autocomplete="off"></div>'+
    '<div class="row inrow"><label for="pj-out">Money out a month</label><input class="in dbin" id="pj-out" inputmode="decimal" placeholder="'+esc(money(pn.estOut,0))+'" value="'+v(P.out)+'" autocomplete="off"></div></div>'+
    '<p class="foot">Leave in or out empty to use what you log. Out includes your bills.</p>'},el);
};
ACTS['proj-save']=()=>{
  const g=id=>{const n=num($(id).value);return Number.isFinite(n)&&n>0?round2(n):0;};
  const before=S.get('dr:proj',null);
  S.set('dr:proj',{save:g('#pj-save'),inn:g('#pj-in'),out:g('#pj-out')});
  closeSheet();haptic();renderAll();
  toast('Saved',()=>{if(before)S.set('dr:proj',before);else S.del('dr:proj');});
};
