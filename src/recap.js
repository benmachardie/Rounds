/* ---------- Your week: a Sunday look back at money, training and how the days went, Monday to Sunday ---------- */
let rcOff=null; /* null picks for you: last week on a Monday morning, otherwise this week */
function rcAuto(){return rDate().getDay()===1&&new Date().getHours()<12?-1:0;}
/* Sunday from midday (and the small hours after), or Monday morning */
function recapTime(){const dw=rDate().getDay(),h=new Date().getHours();return (dw===0&&(h>=12||h<4))||(dw===1&&h>=4&&h<12);}
function rcRange(off){const t=rDate(),a=addDays(t,-((t.getDay()+6)%7)+7*off),b=addDays(a,6);return {a:a,b:b,ak:dkey(a),bk:dkey(b)};}
const rcLabel=r=>label(r.a,{weekday:'short',day:'numeric',month:'short'})+' to '+label(r.b,{weekday:'short',day:'numeric',month:'short'});
function bestText(x,k){
  if(k==='b')return x.v+' reps';
  if(k==='t')return x.v+' sec';
  const top=(x.g.sets||[]).filter(s=>!s.dr).reduce((b,s)=>{const e=e1rm(Number(s.w)||0,Number(s.r)||0);return !b||e>b.e?{s:s,e:e}:b;},null);
  return top?setText(top.s,'w'):wfmt(x.v)+' kg';
}
/* lifts where this week beat everything before it */
function weekBests(r){
  const names={};gymLogs().forEach(g=>{if(g.d>=r.ak&&g.d<=r.bk&&g.ex)names[lc(g.ex)]=g.ex;});
  const out=[];
  Object.keys(names).forEach(n=>{
    const h=exHistory(n),pre=h.filter(x=>x.d<r.ak),inw=h.filter(x=>x.d>=r.ak&&x.d<=r.bk);
    if(!pre.length||!inw.length)return;
    const k=inw[inw.length-1].k,m=x=>k==='w'?x.e1:x.v;
    const pb=Math.max.apply(null,pre.map(m)),top=inw.reduce((b,x)=>m(x)>m(b)?x:b,inw[0]);
    if(pb>0&&m(top)>pb+0.01)out.push({n:names[n],txt:bestText(top,k),gain:(m(top)-pb)/pb});
  });
  return out.sort((a,b)=>b.gain-a.gain);
}
function recapData(off){
  const r=rcRange(off),tk=dayKey(),inR=x=>x&&x.d>=r.ak&&x.d<=r.bk;
  const sp=spends().filter(inR),full=new Set(getDays());
  const days=Array.from({length:7},(_,i)=>{
    const d=addDays(r.a,i),k=dkey(d),fut=k>tk,m=fut?null:moodOf(k);
    return {d:d,k:k,fut:fut,now:k===tk,a:cspent(sp.filter(x=>x.d===k)),wk:!fut&&(gymDone(k)||bjjDone(k)),mood:m?(MOODS.find(o=>o.v===m.v)||null):null,full:full.has(k)};
  });
  const el=days.filter(x=>!x.fut),gl=gymLogs().filter(inR);
  const prev=rcRange(off-1),ps=pays().filter(inR),ml=mindLogs().filter(inR);
  const yo=ml.filter(x=>x.k==='yoga'),mv=el.map(x=>x.mood).filter(Boolean);
  let paid=0;const eve=dkey(addDays(r.a,-1));
  /* from the balance before the week, or the first one saved this week if you added the debt this week */
  debts().forEach(x=>{
    let b0=debtBalOn(x,eve);
    if(b0==null){const h=(Array.isArray(x.hist)?x.hist:[]).filter(e=>e&&e.d>=r.ak&&e.d<=r.bk).sort((a,b)=>a.d<b.d?-1:1);if(h.length)b0=Number(h[0].bal)||0;}
    const b1=debtBalOn(x,r.bk);if(b0!=null&&b1!=null&&b0>b1)paid+=b0-b1;
  });
  return {r:r,days:days,elapsed:el.length,sp:sp,spent:cspent(sp),prevSpent:cspent(spends().filter(x=>x.d>=prev.ak&&x.d<=prev.bk)),
    wdays:days.filter(x=>x.wk).length,sets:gl.reduce((a,g)=>a+(g.sets||[]).length,0),
    vol:Math.round(gl.reduce((a,g)=>a+((g.k||'w')==='w'?(g.sets||[]).reduce((b,s)=>b+(Number(s.w)||0)*(Number(s.r)||0),0):0),0)),
    bests:weekBests(r),todos:todos().filter(x=>x.done&&x.done>=r.ak&&x.done<=r.bk).length,mornings:el.filter(x=>x.full).length,
    pay:ps.reduce((a,p)=>a+(Number(p.a)||0),0),payN:ps.length,tax:ps.reduce((a,p)=>a+(Number(p.tax)||0),0),paid:round2(paid),
    yoga:{n:yo.length,m:yo.reduce((a,x)=>a+(Number(x.m)||0),0)},diary:days.filter(x=>!x.fut&&diaryGet(x.k)).length,
    mood:mv.length?{n:mv.length,l:MOODS[Math.min(4,Math.max(0,Math.round(mv.reduce((a,x)=>a+x.v,0)/mv.length)-1))].l}:null,
    };
}
/* bills and pay days coming up: on a Sunday that's next Monday to Sunday, otherwise the next seven days from today */
const upSun=()=>todayD().getDay()===0;
function comingUp(){
  const t=todayD(),s0=upSun()?addDays(t,1):t,end=addDays(s0,6),out=[];
  for(let i=0;i<7;i++){
    const d=addDays(s0,i),last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
    list('dr:bills').forEach(b=>{const bd=Math.min(Number(b.d)||0,last);if(bd===d.getDate())out.push({d:d,n:b.n||'Bill',a:Number(b.a)||0,bill:true});});
  }
  jobs().forEach(j=>{const d=payDate(j,s0);if(d&&d<=end)out.push({d:d,n:(j.n||'Pay')+' pays',pay:true});});
  return out.sort((a,b)=>a.d-b.d||(a.pay?-1:1));
}
function recapCard(){
  if(!recapTime())return '';
  const off=rcAuto(),R=recapData(off);
  return '<a class="feat rcard" href="#today/week" style="--c:var(--today)"><span class="ficon">'+IC.chart+'</span><span class="lbl">'+(off?'Last week':'Your week')+'</span>'+
    '<h2>'+esc(money(R.spent,0))+' spent, '+plural(R.wdays,'workout')+'</h2><p>'+esc(plural(R.todos,'to-do')+' done, '+plural(R.mornings,'full morning'))+'</p></a>';
}
PAGES.push({re:/^today\/week$/,title:()=>'Your Week',parent:'today',render:()=>{
  const off=rcOff==null?rcAuto():Math.max(-1,Math.min(0,rcOff)),R=recapData(off),s=settings(),lim=s.limit,per=lim/7;
  const over=R.spent-lim,cmp=R.spent-R.prevSpent;
  const day=(x,inner)=>'<span'+(x.now?' class="now"':'')+'>'+(x.fut?'':inner)+'</span>';
  const up=comingUp(),bills=up.filter(x=>x.bill).reduce((a,x)=>a+x.a,0);
  const extra=[
    R.payN?['Money in',plural(R.payN,'payment'),money(R.pay)]:null,
    R.tax>0.004?['Set aside for tax','30% of self-employed pay',money(R.tax)]:null,
    R.paid>0.004?['Debts paid down','From the balances you saved',money(R.paid)]:null
  ].filter(Boolean);
  const od=debtsOpen().find(x=>x.k==='overdraft');
  if(od)extra.push(['Overdraft now','Clear it first',money(dbal(od))]);
  return lt('Your week',esc(rcLabel(R.r)))+
    '<div class="segc" role="group" aria-label="Which week"><button type="button" data-act="rc-wk" data-o="-1" aria-pressed="'+(off===-1)+'">Last week</button><button type="button" data-act="rc-wk" data-o="0" aria-pressed="'+(off===0)+'">This week</button></div>'+
    '<div class="tiles">'+
      '<a class="tile" href="#money" style="--c:var(--money)"><small>Spent</small><b class="'+(over>0.004?'down':'')+'">'+cu('rc-sp',R.spent,'money0')+'</b><span>'+(over>0.004?money(over,0)+' over ':money(-over,0)+' under ')+money(lim,0)+'</span></a>'+
      '<a class="tile" href="#gym" style="--c:var(--gym)"><small>Workouts</small><b>'+R.wdays+'</b><span>'+(R.sets?plural(R.sets,'set'):'Gym or BJJ')+'</span></a>'+
      '<div class="tile" style="--c:var(--today)"><small>To-dos done</small><b>'+R.todos+'</b><span>ticked off</span></div>'+
      '<div class="tile" style="--c:var(--r1b)"><small>Full mornings</small><b>'+R.mornings+'<em class="of">/'+R.elapsed+'</em></b><span>every step ticked</span></div>'+
    '</div>'+
    sec('Day by day','<div class="card rgrid">'+
        '<div class="rg-r rg-h"><b></b>'+R.days.map(x=>'<span'+(x.now?' class="now"':'')+'>'+DOW[x.d.getDay()].slice(0,1)+'<small>'+x.d.getDate()+'</small></span>').join('')+'</div>'+
        '<div class="rg-r"><b>Mood</b>'+R.days.map(x=>day(x,x.mood?'<i class="md" style="--c:'+x.mood.c+'" title="'+esc(x.mood.l)+'"></i>':'<i class="md none"></i>')).join('')+'</div>'+
        '<div class="rg-r"><b>Gym</b>'+R.days.map(x=>day(x,x.wk?'<i class="tk">'+IC.check+'</i>':'<i class="tk none"></i>')).join('')+'</div>'+
        '<div class="rg-r rg-sp"><b>Spent</b>'+R.days.map(x=>day(x,'<em class="'+(x.a>per+0.004?'over':(x.a>0?'':'zero'))+'">'+money(x.a,0)+'</em>')).join('')+'</div>'+
      '</div>'+
      '<div class="keys rkeys">'+MOODS.map(m=>'<span style="--c:'+m.c+'"><i></i>'+m.l+'</span>').join('')+'</div>')+
    sec('Money','<div class="card">'+catBars(R.sp)+'</div>'+
      (extra.length?'<div class="card list">'+extra.map(x=>'<div class="row"><span class="rt"><b>'+x[0]+'</b><small>'+x[1]+'</small></span><span class="rv strong num">'+x[2]+'</span></div>').join('')+'</div>':'')+
      (R.prevSpent>0.004?'<p class="foot">'+(Math.abs(cmp)<0.5?'The same as the week before.':money(Math.abs(cmp),0)+(cmp<0?' less':' more')+' than the week before.')+' Fuel isn’t counted.</p>':''),
      R.sp.length?meta(plural(R.sp.length,'spend')):'')+
    sec('Training','<div class="stats3"><div><b>'+R.wdays+'</b><span>days trained</span></div><div><b>'+R.sets+'</b><span>sets</span></div><div><b>'+R.vol.toLocaleString('en-GB')+'</b><span>kg lifted in total</span></div></div>'+
      (R.bests.length?'<div class="card list icons prog">'+R.bests.slice(0,5).map(b=>'<a class="row" href="#gym/x/'+exKey(b.n)+'">'+icon('dumbbell','var(--gym)')+'<span class="rt"><b>'+esc(b.n)+'</b><small>New best: '+esc(b.txt)+'</small></span>'+IC.chev+'</a>').join('')+'</div>':''),
      R.bests.length?meta(plural(R.bests.length,'new best'),true):'')+
    sec('Yoga and diary','<div class="card list icons">'+
      '<div class="row">'+icon('yoga','var(--yoga)')+'<span class="rt"><b>Yoga and stretching</b><small>'+(R.yoga.n?R.yoga.m+' min in total':'None this week')+'</small></span><span class="rv strong num">'+R.yoga.n+'</span></div>'+
      '<div class="row">'+icon('book','var(--diary)')+'<span class="rt"><b>Diary</b><small>'+(R.diary?'Days you wrote something':'Nothing written this week')+'</small></span><span class="rv strong num">'+R.diary+'</span></div>'+
      '<div class="row">'+icon('face','var(--r3)')+'<span class="rt"><b>Check-ins</b><small>'+(R.mood?'Mostly '+esc(R.mood.l):'None this week')+'</small></span><span class="rv strong num">'+(R.mood?R.mood.n:0)+'</span></div>'+
    '</div>')+
    sec('Coming up',up.length?'<div class="card list bills up">'+up.map(x=>'<div class="row"><span class="dayb"><b>'+x.d.getDate()+'</b><small>'+esc(DOW[x.d.getDay()])+'</small></span><span class="rt"><b>'+esc(x.n)+'</b><small>'+(x.pay?'Pay day':'Bill')+({Today:', today',Tomorrow:', tomorrow'}[whenLabel(x.d)]||'')+'</small></span>'+(x.bill?'<span class="rv num">'+money(x.a)+'</span>':'')+'</div>').join('')+'</div>'+
      (bills>0?'<p class="foot">'+money(bills)+' of bills '+(upSun()?'next week':'in the next 7 days')+'.</p>':''):'<div class="card"><p class="empty">No bills or pay days '+(upSun()?'next week':'in the next 7 days')+'.</p></div>',meta(upSun()?'Next week':'Next 7 days'));
}});
ACTS['rc-wk']=el=>{rcOff=Number(el.dataset.o)===-1?-1:0;haptic();vt(()=>renderAll(),'fade');};
