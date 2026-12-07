/* ---------- Money ---------- */
const CATS=[
  {id:'food',l:'Food',c:'var(--orange)',k:1},
  {id:'takeaway',l:'Takeaway',c:'var(--pink)',k:1},
  {id:'fun',l:'Fun',c:'var(--purple)',k:1},
  {id:'bits',l:'Bits',c:'var(--teal)',k:1},
  {id:'other',l:'Other',c:'var(--gray)',k:1},
  {id:'fuel',l:'Fuel',c:'var(--yellow)',k:0}
];
const cat=id=>CATS.find(c=>c.id===id)||CATS[4];
const counts=id=>!!cat(id).k;
const SPLIT_P=[['Bills',35],['Spending',30],['Buffer',20],['Fuel',10],['Kit',5]];
const SPLIT_C=['var(--tint)','var(--green)','var(--teal)','var(--yellow)','var(--orange)'];
let spCat='food',payJob=null,statRange='week';

/* gen 7: the Green section is gone. Its log is deleted, and old Green spends become Other so the weekly totals stay right */
(function(){try{
  if(S.get('dr:gen7',false))return;
  S.del('dr:green');
  const sp=list('dr:spends');let ch=false;sp.forEach(x=>{if(x&&x.c==='green'){x.c='other';ch=true;}});if(ch)S.set('dr:spends',sp);
  S.set('dr:gen7',true);
}catch(e){}})();
function spends(){return list('dr:spends');}
function weekRange(){const a=weekStartD();return [dkey(a),dkey(addDays(a,6)),a,addDays(a,6)];}
function weekSpends(){const r=weekRange();return spends().filter(s=>s.d>=r[0]&&s.d<=r[1]);}
function weekSpent(){return weekSpends().filter(s=>counts(s.c)).reduce((t,s)=>t+(Number(s.a)||0),0);}
function pays(){return list('dr:pays');}
function taxOwed(){return pays().filter(p=>!p.moved).reduce((t,p)=>t+(Number(p.tax)||0),0);}
function splitFor(amt,se){const tax=se?round2(amt*0.3):0;const rest=amt-tax;return {tax:tax,rows:SPLIT_P.map(p=>[p[0]+' ('+p[1]+'%)',round2(rest*p[1]/100)])};}
const bySort=(a,b)=>a.d===b.d?(b.t||0)-(a.t||0):(a.d<b.d?1:-1);
function catBars(arr){
  const rows=CATS.map(c=>{const r=arr.filter(x=>x.c===c.id);return {c:c,n:r.length,a:r.reduce((t,x)=>t+(Number(x.a)||0),0)};}).filter(r=>r.n).sort((a,b)=>b.a-a.a);
  if(!rows.length)return '<p class="empty">Nothing logged yet.</p>';
  const max=Math.max.apply(null,rows.map(r=>r.a).concat([1]));
  return '<ul class="cats">'+rows.map(r=>'<li>'+icon(r.c.id,r.c.c)+'<span>'+esc(r.c.l)+' <small>'+r.n+' time'+(r.n===1?'':'s')+(r.c.k?'':', not counted')+'</small></span><span class="rv strong num">'+money(r.a)+'</span><span class="cb"><i style="width:'+(r.a/max*100).toFixed(1)+'%;background:'+r.c.c+'"></i></span></li>').join('')+'</ul>';
}

/* the month tracker: what you can spend a day, each day against an even share of the limit, and the month's pace */
const cspent=arr=>arr.filter(x=>counts(x.c)).reduce((t,x)=>t+(Number(x.a)||0),0);
function weekDays(){
  const wr=weekRange(),tk=dkey(todayD()),sp=spends();
  return Array.from({length:7},(_,i)=>{const d=addDays(wr[2],i),k=dkey(d);return {d:d,k:k,a:cspent(sp.filter(x=>x.d===k)),now:k===tk,fut:k>tk};});
}
function perDayLine(left){
  const n=dayDiff(todayD(),weekRange()[3])+1;
  if(left<-0.004)return 'Over by '+money(-left)+' this week';
  if(n<=1)return 'Last day of the week';
  return 'About '+money(left/n,0)+' a day for '+n+' days';
}
function dayBars(days,limit){
  const per=limit/7,max=Math.max(per*1.5,Math.max.apply(null,days.map(x=>x.a))*1.22)||1;
  return '<div class="dbars" role="img" aria-label="'+esc(days.map(x=>DOWL[x.d.getDay()]+' '+money(x.a)).join(', '))+'">'+
    '<div class="dplot"><b class="dline" style="bottom:'+(per/max*100).toFixed(1)+'%"></b>'+
    days.map(x=>'<div class="'+[x.now?'now':'',x.fut?'fut':'',x.a>per+0.004?'over':''].join(' ').trim()+'">'+(x.a>0?'<i style="height:'+Math.max(4,x.a/max*100).toFixed(1)+'%"><em>'+money(x.a,0)+'</em></i>':'<i class="z"></i>')+'</div>').join('')+'</div>'+
    '<div class="dlbl">'+days.map(x=>'<span'+(x.now?' class="now"':'')+'>'+DOW[x.d.getDay()].slice(0,1)+'</span>').join('')+'</div></div>';
}
function monthPace(){
  const s=settings(),t=todayD(),y=t.getFullYear(),m=t.getMonth(),dim=new Date(y,m+1,0).getDate(),day=t.getDate();
  const mk=dkey(t).slice(0,7),arr=spends().filter(x=>String(x.d).slice(0,7)===mk);
  const byCat=id=>{const r=arr.filter(x=>x.c===id);return {n:r.length,a:r.reduce((a,x)=>a+(Number(x.a)||0),0)};};
  const busy=new Set(arr.filter(x=>counts(x.c)).map(x=>x.d));
  let free=0;for(let i=1;i<day;i++)if(!busy.has(dkey(new Date(y,m,i))))free++;
  return {name:label(t,{month:'long'}),dim:dim,day:day,spent:cspent(arr),budget:s.limit*dim/7,pace:s.limit*day/7,food:byCat('food'),take:byCat('takeaway'),free:free};
}
function monthSec(){
  const p=monthPace(),diff=p.spent-p.pace,pct=v=>Math.min(100,Math.max(0,v/(p.budget||1)*100)).toFixed(1);
  return sec(esc(p.name),
    '<div class="card pad mpace">'+
      '<div class="inrow"><span class="big'+(p.spent>p.budget+0.004?' neg':'')+'">'+cu('m-mon',p.spent,'big')+'</span><span class="rv">of '+money(p.budget,0)+'</span></div>'+
      '<div class="pbar'+(diff>0.5?' over':'')+'" role="img" aria-label="'+esc(money(p.spent))+' spent. By today you’d be at '+esc(money(p.pace,0))+'"><i style="width:'+pct(p.spent)+'%"></i><b style="left:'+pct(p.pace)+'%"></b></div>'+
      '<p class="note '+(diff>0.5?'warn':'good')+'">'+(Math.abs(diff)<=0.5?'Right on track':(diff>0?money(diff,0)+' over':money(-diff,0)+' under')+' where you’d be by today')+'</p>'+
    '</div>',
    meta('Day '+p.day+' of '+p.dim));
}

RENDER.push(function renderMoney(){
  const s=settings(),wr=weekRange();
  const wk=weekSpends().sort(bySort);
  const counted=wk.filter(x=>counts(x.c));
  const spent=counted.reduce((t,x)=>t+(Number(x.a)||0),0);
  const left=s.limit-spent;
  const t=todayD(),ms=dkey(new Date(t.getFullYear(),t.getMonth(),1));
  const mon=spends().filter(x=>x.d>=ms);
  const js=jobs();
  if(!payJob||!js.find(j=>j.id===payJob))payJob=js[0]?js[0].id:null;
  const owed=taxOwed();
  const bills=list('dr:bills').slice().sort((a,b)=>a.d-b.d);
  const btotal=bills.reduce((x,b)=>x+(Number(b.a)||0),0);
  const dom=t.getDate();
  const thisM=bills.filter(b=>b.d>=dom),nextM=bills.filter(b=>b.d<dom);
  const next=thisM[0]||nextM[0];
  const dueIn=b=>{const y=t.getFullYear(),m=t.getMonth()+(b.d>=dom?0:1);const last=new Date(y,m+1,0).getDate();return dayDiff(t,new Date(y,m,Math.min(b.d,last)));};
  const dueWord=n=>n===0?'today':n===1?'tomorrow':'in '+n+' days';
  const billRow=b=>'<div class="row'+(b===next?' next':'')+'"><span class="dayb"><b>'+b.d+'</b><small>'+ord(b.d).slice(String(b.d).length)+'</small></span><span class="rt"><b>'+esc(b.n)+'</b>'+(b===next?'<small>Next up, '+dueWord(dueIn(b))+'</small>':'')+'</span><span class="rv num">'+money(b.a)+'</span></div>';
  const monthName=off=>label(new Date(t.getFullYear(),t.getMonth()+off,1),{month:'long'});
  const tp=s.taxTarget>0?Math.min(100,s.taxPot/s.taxTarget*100):0;
  const wl=label(wr[2],{weekday:'short',day:'numeric',month:'short'})+' to '+label(wr[3],{weekday:'short',day:'numeric',month:'short'});
  const denom=Math.max(s.limit,spent)||1;
  const segs=CATS.filter(c=>c.k).map(c=>({c:c,a:counted.filter(x=>x.c===c.id).reduce((a,x)=>a+(Number(x.a)||0),0)})).filter(x=>x.a>0).sort((a,b)=>b.a-a.a);
  const resets=label(addDays(wr[3],1),{weekday:'long'});

  $('#v-money').innerHTML=
    lt('Money',esc(wl))+
    '<div class="mhero">'+
      '<span class="lbl">Left this week</span>'+
      '<span class="big'+(left<0?' neg':'')+'">'+cu('m-left',left,'big')+'</span>'+
      '<span class="pace'+(left<-0.004?' neg':'')+'">'+esc(perDayLine(left))+'</span>'+
      '<div class="meter" role="img" aria-label="'+esc(money(spent))+' of '+esc(money(s.limit,0))+' spent">'+segs.map(x=>'<i style="width:'+(x.a/denom*100).toFixed(2)+'%;background:'+x.c.c+'"></i>').join('')+'</div>'+
      '<div class="inrow"><span class="rv">'+money(spent)+' of '+money(s.limit,0)+' spent</span><span class="rv">Resets '+esc(resets)+'</span></div>'+
      (segs.length?'<div class="keys">'+segs.map(x=>'<span style="--c:'+x.c.c+'"><i></i>'+esc(x.c.l)+' '+esc(money(x.a))+'</span>').join('')+'</div>':'')+
    '</div>'+
    '<div class="qas qadd" role="group" aria-label="Add a spend">'+['food','takeaway','fun','bits'].map(id=>{const c=cat(id);return '<button class="qa" type="button" data-act="add-spend" data-cat="'+id+'">'+icon(id,c.c)+esc(c.l)+'</button>';}).join('')+'</div>'+
    monthSec()+
    sec('Debts',debtsRow())+
    sec('This week',wk.length?'<div class="card list icons">'+wk.map(x=>{const c=cat(x.c);return '<button class="row" type="button" data-act="edit-spend" data-id="'+esc(x.id)+'">'+icon(c.id,c.c)+'<span class="rt"><b>'+esc(x.n||c.l)+'</b><small>'+esc(c.l)+', '+esc(label(parseD(x.d)))+(c.k?'':', not counted')+'</small></span><span class="rv strong num">'+money(x.a)+'</span>'+IC.chev+'</button>';}).join('')+'</div><p class="foot">Fuel doesn’t count towards your weekly limit. Tap a spend to change it.</p>':'<div class="card"><p class="empty">Nothing logged this week yet. Tap Add spend after you buy something.</p></div>',wk.length?meta(wk.length+' logged'):'')+
    sec('Spending','<div class="segc" role="group" aria-label="Range"><button type="button" data-act="stat-range" data-r="week" aria-pressed="'+(statRange==='week')+'">This week</button><button type="button" data-act="stat-range" data-r="month" aria-pressed="'+(statRange==='month')+'">'+esc(label(t,{month:'long'}))+'</button></div><div class="card">'+catBars(statRange==='week'?wk:mon)+'</div>')+
    sec('Bills',bills.length?'<div class="card list bills">'+
      (thisM.length?(nextM.length?'<div class="mhead">Rest of '+esc(monthName(0))+'</div>':'')+thisM.map(billRow).join(''):'')+
      (nextM.length?'<div class="mhead">'+esc(monthName(1))+'</div>'+nextM.map(billRow).join(''):'')+
      '</div><p class="foot">'+money(btotal)+' a month.</p>':'<div class="card"><p class="empty">No bills yet. Add them in Settings.</p></div>','<button class="act" type="button" data-act="settings">Edit</button>');
});

function renderPayOut(){
  const el=$('#pay-out');if(!el)return;
  const a=num(($('#pay-amt')||{}).value);
  const j=jobs().find(x=>x.id===payJob);
  if(!Number.isFinite(a)||a<=0||!j){el.innerHTML='<p class="rv" style="margin:0;text-align:center;white-space:normal">Type the pay to see where it goes.</p>';return;}
  const sp=splitFor(a,j.se);
  const parts=(j.se?[[sp.tax,'var(--purple)']]:[]).concat(sp.rows.map((r,i)=>[r[1],SPLIT_C[i]]));
  el.innerHTML='<div class="stack" style="gap:10px"><div class="meter tall">'+parts.map(p=>'<i style="width:'+(p[0]/a*100).toFixed(2)+'%;background:'+p[1]+'"></i>').join('')+'</div>'+
    '<ul class="split">'+(j.se?'<li><span><i style="--c:var(--purple)"></i>Tax pot (30%)</span><b>'+money(sp.tax)+'</b></li>':'<li><span>Tax</span><b>Already taken</b></li>')+sp.rows.map((r,i)=>'<li><span><i style="--c:'+SPLIT_C[i]+'"></i>'+r[0]+'</span><b>'+money(r[1])+'</b></li>').join('')+'</ul></div>';
}

/* add / edit spend sheet */
function workRow(){
  const np=nextPays()[0],t=todayD(),ms=dkey(new Date(t.getFullYear(),t.getMonth(),1));
  const n=shifts().filter(x=>x.d>=ms).length;
  return '<a class="card row" href="#money/work">'+icon('van','var(--work)')+'<span class="rt"><b>Shifts, mileage and pay days</b><small>'+(np?esc(np.job)+' pays '+esc(np.when.toLowerCase()==='today'?'today':(np.when==='Tomorrow'?'tomorrow':np.when)):'No pay days set')+'. '+plural(n,'shift')+' this month.</small></span>'+IC.chev+'</a>';
}
function spendSheet(item,src){
  const c=item?item.c:spCat;
  openSheet({
    title:item?'Edit Spend':'Add Spend',
    action:item?['Save','spend-save',item.id]:['Add','spend-save'],
    focus:item?null:'#sp-amt',
    body:
      '<div class="amt"><span>£</span><input id="sp-amt" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Amount in pounds" value="'+(item?esc(Number(item.a).toFixed(2)):'')+'"></div>'+
      '<div class="cat-grid" role="group" aria-label="Category">'+CATS.map(k=>'<button type="button" class="cat" data-act="sp-cat" data-cat="'+k.id+'" aria-pressed="'+(k.id===c)+'" style="--c:'+k.c+'">'+icon(k.id,k.c)+k.l+'</button>').join('')+'</div>'+
      '<div class="card list"><div class="row"><input class="in" id="sp-note" style="background:none;padding:0" maxlength="60" placeholder="Note, like Lidl or Five Guys" autocomplete="off" value="'+(item?esc(item.n||''):'')+'"></div><div class="row inrow"><label for="sp-date">Day</label><input type="date" id="sp-date" class="in" style="width:auto;padding:7px 11px" value="'+(item?esc(item.d):dkey())+'"></div></div>'+
      '<p class="foot">Fuel doesn’t count towards your weekly limit.</p>'+
      (item?'<button class="btn danger" type="button" data-act="spend-del" data-id="'+esc(item.id)+'">Delete Spend</button>':'')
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
    toast('Spend updated',()=>{const a2=spends();const j=a2.findIndex(x=>x.id===id);if(j>-1){a2[j]=before;S.set('dr:spends',a2);}});
    return;
  }
  const item={id:uid(),d:isoOK(d)?d:dkey(),a:round2(a),c:spCat,n:n,t:Date.now()};
  arr.push(item);S.set('dr:spends',arr);closeSheet();haptic();renderAll();
  const left=settings().limit-weekSpent();
  toast(money(item.a)+' added'+(counts(item.c)?'. '+money(left)+' left':''),()=>{S.set('dr:spends',spends().filter(x=>x.id!==item.id));});
};
ACTS['spend-del']=el=>{
  const arr=spends(),item=arr.find(x=>x.id===el.dataset.id);
  S.set('dr:spends',arr.filter(x=>x.id!==el.dataset.id));closeSheet();renderAll();
  if(item)toast('Deleted '+money(item.a),()=>{const a2=spends();a2.push(item);S.set('dr:spends',a2);});
};
ACTS['stat-range']=el=>{statRange=el.dataset.r==='month'?'month':'week';renderAll();};
ACTS['pay-job']=el=>{payJob=el.dataset.id;$$('[data-act="pay-job"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));renderPayOut();};
ACTS['pay-save']=()=>{
  const a=num($('#pay-amt').value);
  const j=jobs().find(x=>x.id===payJob);
  if(!Number.isFinite(a)||a<=0){toast('Type the pay first.');$('#pay-amt').focus();return;}
  if(!j){toast('Pick who paid you.');return;}
  const sp=splitFor(a,j.se);
  const item={id:uid(),d:dkey(),src:j.n,se:!!j.se,a:round2(a),tax:sp.tax,moved:!j.se};
  const arr=pays();arr.push(item);S.set('dr:pays',arr);
  closeSheet();haptic();renderAll();
  toast('Saved '+money(item.a)+' from '+j.n,()=>{S.set('dr:pays',pays().filter(x=>x.id!==item.id));});
};
ACTS['tax-moved']=()=>{
  const owed=round2(taxOwed());if(owed<=0)return;
  const before=pays(),s=settings();
  S.set('dr:pays',before.map(p=>Object.assign({},p,{moved:true})));
  saveSettings({taxPot:round2(s.taxPot+owed)});
  haptic();renderAll();
  toast('Tax pot now '+money(s.taxPot+owed),()=>{S.set('dr:pays',before);saveSettings({taxPot:s.taxPot});});
};

ACTS['pay-sheet']=el=>{
  const js=jobs();if(!js.length){openSettings(el);return;}
  if(el&&el.dataset.job)payJob=el.dataset.job;
  if(!payJob||!js.find(j=>j.id===payJob))payJob=js[0].id;
  openSheet({title:'Log Pay',action:['Save','pay-save'],focus:'#pay-amt',body:
    '<div class="amt"><span>£</span><input id="pay-amt" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Pay amount"></div>'+
    '<div class="chips wrap" role="group" aria-label="Who paid">'+js.map(j=>'<button type="button" class="chip" data-act="pay-job" data-id="'+esc(j.id)+'" aria-pressed="'+(j.id===payJob)+'">'+esc(j.n)+'</button>').join('')+'</div>'+
    '<div id="pay-out"></div>'},el);
  fitAmt($('#pay-amt'));renderPayOut();
};
