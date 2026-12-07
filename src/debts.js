/* ---------- Debts: what you owe, in the order to clear it. The overdraft goes first because it charges every day. ---------- */
const DKINDS=[['overdraft','Overdraft'],['card','Credit card'],['person','Owed to someone'],['paylater','Pay later'],['finance','Finance'],['student','Student finance'],['loan','Loan']];
const dkindL=k=>(DKINDS.find(x=>x[0]===k)||['','Debt'])[1];
function debts(){return list('dr:debts').filter(x=>x&&x.id);}
const dbal=x=>Math.max(0,Number(x.bal)||0);
const dstart=x=>Math.max(dbal(x),Number(x.start)||0);
function debtsOpen(){return debts().filter(x=>dbal(x)>0.004).sort((a,b)=>(a.o||0)-(b.o||0));}
function debtsPaid(){return debts().filter(x=>dbal(x)<=0.004);}
/* the list you can reorder: everything still owed except the overdraft, which always goes first */
function debtsRest(){const open=debtsOpen(),od=open.find(x=>x.k==='overdraft');return open.filter(x=>!od||x.id!==od.id);}
function debtTotal(){return debtsOpen().reduce((t,x)=>t+dbal(x),0);}
function debtPct(x){const s=dstart(x);return s>0?Math.min(100,Math.max(0,(s-dbal(x))/s*100)):100;}
/* how many months at the payment you make, with interest if you've given a rate */
function debtMonths(x){
  const b=dbal(x),p=Number(x.pay)||0,r=(Number(x.apr)||0)/1200;
  if(b<=0)return 0;if(p<=0)return null;
  if(r>0){if(r*b>=p)return Infinity;return Math.ceil(-Math.log(1-r*b/p)/Math.log(1+r));}
  return Math.ceil(b/p);
}
/* is the next payment still to go out this month? If the same amount is in your bills, its day says so. Otherwise it's next month. */
function payOff(x){
  const p=round2(Number(x.pay)||0);if(!p)return 1;
  const b=list('dr:bills').find(b=>Math.abs((Number(b.a)||0)-p)<0.005);
  return b&&Number(b.d)>todayD().getDate()?0:1;
}
const monthsOn=n=>{const t=todayD();return label(new Date(t.getFullYear(),t.getMonth()+n,1),{month:'short',year:'numeric'});};
function debtWhen(x){
  const n=debtMonths(x);if(n==null||n===0)return '';
  if(n===Infinity)return 'The payment doesn’t cover the interest';
  return 'Gone by '+monthsOn(n-1+payOff(x))+(Number(x.apr)>0?'':', roughly');
}
/* months from now until it's all gone, if you keep paying what you pay now (0 is this month).
   Once one clears, its payment moves to the next one in your order. */
function debtFreeIn(){
  const ds=debtsOpen().map(x=>({b:dbal(x),p:Number(x.pay)||0,r:(Number(x.apr)||0)/1200,off:payOff(x)}));
  if(!ds.length||ds.reduce((t,x)=>t+x.p,0)<=0)return null;
  for(let k=0;k<=600;k++){
    let spare=0;
    ds.forEach(x=>{if(k<x.off)return;spare+=x.p;if(x.b>0.004){x.b+=x.b*x.r;const p=Math.min(x.p,x.b);x.b-=p;spare-=p;}});
    for(const x of ds){if(spare<=0.004)break;if(x.b>0.004){const p=Math.min(spare,x.b);x.b-=p;spare-=p;}}
    if(ds.every(x=>x.b<=0.004))return k;
  }
  return Infinity;
}
/* what it was on a given day, from the balances you've saved */
function debtBalOn(x,dk){
  const h=(Array.isArray(x.hist)?x.hist:[]).filter(e=>e&&e.d<=dk).sort((a,b)=>a.d<b.d?-1:1);
  if(h.length)return Number(h[h.length-1].bal)||0;
  return x.since&&x.since<=dk?dstart(x):null;
}
function debtsRow(){
  const all=debts(),open=debtsOpen();
  if(!all.length)return '<a class="card row" href="#money/debts">'+icon('card','var(--red)')+'<span class="rt"><b>Track your debts</b><small>Add what you owe and clear it in the right order</small></span>'+IC.chev+'</a>';
  const first=open[0];
  return '<a class="card row debtrow" href="#money/debts">'+icon('card','var(--red)')+'<span class="rt"><b>'+(open.length?money(debtTotal(),0)+' to clear':'All paid off')+'</b><small>'+(first?'First: '+esc(first.n)+', '+money(dbal(first)):'Nothing left to pay')+'</small></span>'+IC.chev+'</a>';
}
function debtRowHTML(x,n){
  const when=debtWhen(x),kl=dkindL(x.k);
  const sm=[lc(kl)===lc(x.n)?'':kl,Number(x.pay)>0?money(x.pay)+' a month':''].filter(Boolean).join(', ');
  return '<button class="row debt" type="button" data-act="debt-open" data-id="'+esc(x.id)+'"><span class="dn">'+n+'</span><span class="rt"><b>'+esc(x.n)+'</b><small>'+esc(sm+(sm&&when?'. ':'')+when)+'</small></span><span class="rv strong num">'+money(dbal(x))+'</span><span class="bar thin"><i style="width:'+debtPct(x).toFixed(1)+'%"></i></span></button>';
}
PAGES.push({re:/^money\/debts$/,title:()=>'Debts',parent:'money',right:()=>'<button class="nbtn" type="button" data-act="debt-add" aria-label="Add a debt">'+IC.plus+'</button>',render:()=>{
  const all=debts(),open=debtsOpen(),paid=debtsPaid();
  if(!all.length)return '<div class="phead" style="--c:var(--red)"><span class="lbl">Debts</span><h1>Nothing added yet</h1><p>Add what you owe, starting with the overdraft. Then update the balance after each payment.</p><button class="btn fill" type="button" data-act="debt-add">'+IC.plus+'Add a debt</button></div>';
  const tot=debtTotal(),st=all.reduce((t,x)=>t+dstart(x),0),down=Math.max(0,st-tot),monthly=open.reduce((t,x)=>t+(Number(x.pay)||0),0);
  const od=open.find(x=>x.k==='overdraft'),rest=open.filter(x=>x!==od),free=debtFreeIn();
  return lt('Debts',open.length?esc(plural(open.length,'debt'))+' to clear':'All paid off')+
    '<div class="dhero"><span class="lbl">Still to clear</span><span class="big">'+cu('d-tot',tot,'big')+'</span>'+
      (free===Infinity?'<span class="pace neg">The payments don’t cover the interest</span>':(free!=null?'<span class="pace">Debt-free by '+esc(monthsOn(free))+'</span>':''))+
      '<div class="bar tall"><i style="width:'+(st>0?(down/st*100).toFixed(1):'0')+'%;background:var(--green)"></i></div>'+
      '<div class="inrow"><span class="rv">'+(down>0.004?money(down)+' cleared so far':'Nothing cleared yet')+'</span><span class="rv">'+(monthly>0?money(monthly)+' a month':'')+'</span></div></div>'+
    (od?sec('Overdraft first','<button class="card odcard" type="button" data-act="debt-open" data-id="'+esc(od.id)+'"><span class="inrow"><b class="odbig">'+money(dbal(od))+'</b><span class="rv">to get back to £0</span></span><span class="bar tall"><i style="width:'+debtPct(od).toFixed(1)+'%"></i></span><span class="note muted">'+(debtPct(od)>0?money(dstart(od)-dbal(od))+' paid back so far. ':'')+'It charges interest every day, so spare money goes here first.</span></button>'):'')+
    (rest.length?sec(od?'Then this order':'Clear them in this order','<div class="card list debts">'+rest.map((x,i)=>debtRowHTML(x,i+(od?2:1))).join('')+'</div>'):'')+
    (paid.length?sec('Paid off','<div class="card list">'+paid.map(x=>'<button class="row" type="button" data-act="debt-open" data-id="'+esc(x.id)+'">'+icon('check','var(--green)')+'<span class="rt"><b>'+esc(x.n)+'</b><small>'+money(dstart(x))+' cleared</small></span>'+IC.chev+'</button>').join('')+'</div>'):'')+
    '<p class="foot">Update a balance after each payment. When one’s paid off, its monthly payment moves to the next one. Tap a debt to change it or move it.</p>';
}});
let DB=null,DBK='loan';
/* only the moves that make sense: nothing to move the overdraft, the top one can't go up, the last can't go down */
function moveBtns(x){
  const r=debtsRest(),i=r.findIndex(d=>d.id===x.id);
  if(i<0||r.length<2)return '';
  const b=[i>0?'<button class="btn tinted" type="button" data-act="debt-move" data-dir="-1">Move up</button>':'',i<r.length-1?'<button class="btn tinted" type="button" data-act="debt-move" data-dir="1">Move down</button>':''].filter(Boolean);
  return b.length>1?'<div class="prow">'+b.join('')+'</div>':b.join('');
}
function debtSheet(x,src){
  DB=x?x.id:null;DBK=x?(x.k||'loan'):'loan';
  openSheet({title:x?x.n:'Add a Debt',action:x?['Save','debt-save']:['Add','debt-save'],focus:x?null:'#db-n',body:
    '<div class="amt"><span>£</span><input id="db-bal" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="'+(x?'What you owe now':'How much you owe')+'" value="'+(x?esc(dbal(x).toFixed(2)):'')+'"></div>'+
    '<p class="note muted dbhint">'+(x?'What you owe now':'How much you owe')+'</p>'+
    (x&&Number(x.pay)>0&&dbal(x)>0?'<button class="btn tinted" type="button" data-act="debt-paid">Take off this month’s '+money(x.pay)+'</button>':'')+
    '<div class="card list">'+
      '<div class="row inrow"><label for="db-n">Name</label><input id="db-n" class="in dbin" maxlength="40" placeholder="Overdraft, loan, a mate" autocomplete="off" value="'+(x?esc(x.n):'')+'"></div>'+
      '<div class="row inrow"><label for="db-pay">Monthly payment (£)</label><input id="db-pay" class="in dbnum" inputmode="decimal" placeholder="0" autocomplete="off" value="'+(x&&x.pay?esc(String(x.pay)):'')+'"></div>'+
      '<div class="row inrow"><label for="db-apr">Interest (% a year)</label><input id="db-apr" class="in dbnum" inputmode="decimal" placeholder="Optional" autocomplete="off" value="'+(x&&x.apr?esc(String(x.apr)):'')+'"></div>'+
    '</div>'+
    '<div class="chips wrap" role="group" aria-label="Type of debt">'+DKINDS.map(d=>'<button type="button" class="chip" data-act="db-kind" data-k="'+d[0]+'" aria-pressed="'+(d[0]===DBK)+'">'+d[1]+'</button>').join('')+'</div>'+
    (x?moveBtns(x)+'<button class="btn danger" type="button" data-act="debt-del">Delete</button>':'<p class="foot">The monthly payment and interest are optional. With them, it works out when the debt is gone.</p>')
  },src);
  fitAmt($('#db-bal'));
}
ACTS['debt-add']=el=>debtSheet(null,el);
ACTS['debt-open']=el=>{const x=debts().find(d=>d.id===el.dataset.id);if(x)debtSheet(x,el);};
ACTS['db-kind']=el=>{DBK=el.dataset.k;$$('[data-act="db-kind"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['debt-paid']=()=>{const x=debts().find(d=>d.id===DB),i=$('#db-bal');if(!x||!i)return;const v=num(i.value),cur=Number.isFinite(v)?v:dbal(x);i.value=Math.max(0,round2(cur-(Number(x.pay)||0))).toFixed(2);fitAmt(i);haptic();};
ACTS['debt-save']=()=>{
  const bal=num($('#db-bal').value),n=($('#db-n').value||'').trim().slice(0,40),pay=num($('#db-pay').value),apr=num($('#db-apr').value);
  if(!Number.isFinite(bal)||bal<0){toast('Type what you owe.');$('#db-bal').focus();return;}
  if(!n){toast('Give it a name.');$('#db-n').focus();return;}
  const a=debts(),before=JSON.stringify(a),dk=dkey();
  const setHist=(x,b)=>{const h=(Array.isArray(x.hist)?x.hist:[]).filter(e=>e&&e.d!==dk);h.push({d:dk,bal:round2(b)});x.hist=h.slice(-120);};
  let x=DB?a.find(d=>d.id===DB):null,cleared=false;
  if(x){
    const was=dbal(x);
    if(Math.abs(was-bal)>0.004)setHist(x,bal);
    if(bal>dstart(x))x.start=round2(bal);
    cleared=was>0.004&&bal<=0.004;
    Object.assign(x,{n:n,k:DBK,bal:round2(bal),pay:Number.isFinite(pay)&&pay>0?round2(pay):0,apr:Number.isFinite(apr)&&apr>0?Math.min(99,round2(apr)):0});
  }else{
    const os=a.map(d=>d.o||0),o=DBK==='overdraft'?(os.length?Math.min.apply(null,os)-1:0):(os.length?Math.max.apply(null,os)+1:0);
    x={id:uid(),n:n,k:DBK,bal:round2(bal),start:round2(bal),pay:Number.isFinite(pay)&&pay>0?round2(pay):0,apr:Number.isFinite(apr)&&apr>0?Math.min(99,round2(apr)):0,o:o,since:dk,hist:[{d:dk,bal:round2(bal)}]};
    a.push(x);
  }
  S.set('dr:debts',a);closeSheet();haptic();renderAll();
  toast(cleared?x.n+' paid off':(DB?'Saved':x.n+' added'),()=>S.set('dr:debts',JSON.parse(before)));
};
ACTS['debt-move']=el=>{
  const dir=Number(el.dataset.dir),a=debts(),od=debtsOpen().find(x=>x.k==='overdraft');
  const rest=debtsRest().map(r=>a.find(x=>x.id===r.id)),i=rest.findIndex(x=>x.id===DB),j=i+dir;
  if(i<0||j<0||j>=rest.length){toast(dir<0?'It’s already at the top.':'It’s already at the bottom.');return;}
  const t=rest[i];rest[i]=rest[j];rest[j]=t;
  if(od){const o=a.find(x=>x.id===od.id);if(o)o.o=0;}
  rest.forEach((x,k)=>{x.o=k+1;});
  S.set('dr:debts',a);closeSheet();haptic();renderAll();toast(dir<0?'Moved up':'Moved down');
};
ACTS['debt-del']=()=>{
  const a=debts(),x=a.find(d=>d.id===DB);if(!x)return;
  S.set('dr:debts',a.filter(d=>d.id!==DB));closeSheet();renderAll();
  toast('Deleted '+x.n,()=>{const b=debts();b.push(x);S.set('dr:debts',b);});
};
