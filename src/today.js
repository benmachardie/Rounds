/* ---------- Today: a live clock, then only what matters at this time of day ---------- */
const MOODS=[{v:1,l:'Rough',c:'var(--indigo)'},{v:2,l:'Low',c:'var(--teal)'},{v:3,l:'Okay',c:'var(--gray)'},{v:4,l:'Good',c:'var(--green)'},{v:5,l:'Great',c:'var(--orange)'}];
function moodOf(d){const m=S.get('dr:mood:'+d,null);return (m&&m.v)?m:null;}
/* the live clock */
function elapsed(a,m){let d=m-a;while(d<-720)d+=1440;while(d>720)d-=1440;return d;}
function heroInner(){
  const t=times(),m=nowMin(),ph=dayPhase(t,m);
  const W=toMin(t.wake),Lv=toMin(t.leave),L=toMin(t.lights);
  let st,sub,a,b,al,bl,late=false;
  if(ph==='late'){late=true;st='Past lights out';sub='Lights out was '+t.lights+'. Sleep now and you get '+dur((W-m+1440)%1440)+' before your '+t.wake+' alarm.';a=L;b=W;al=t.lights;bl=t.wake;}
  else if(ph==='evening'){const left=(L-m+1440)%1440;st='Lights out in '+dur(left);sub=left<=60?'Wind down now: phone on charge, then 2 minutes of breathing.':'Up at '+t.wake+', out the door at '+t.leave+'.';a=Math.min(1020,L-60);b=L;al=hm(a);bl=t.lights;}
  else if(ph==='morning'&&m<Lv){st='Leave in '+dur(Lv-m);sub='Morning routine first. Out the door at '+t.leave+'.';a=W;b=Lv;al=t.wake;bl=t.leave;}
  else{st='Lights out at '+t.lights;sub=dur((L-m+1440)%1440)+' from now.';a=Lv;b=L;al=t.leave;bl=t.lights;}
  const tot=((b-a+1440)%1440)||1440;
  const pct=Math.max(0,Math.min(100,elapsed(a,m)/tot*100));
  return '<div class="clockbig">'+hm(m)+'</div><div class="hstat'+(late?' late':'')+'">'+st+'</div><div class="hsub">'+sub+'</div>'+
    '<div class="tline" aria-hidden="true"><i style="width:'+pct.toFixed(1)+'%"></i><b style="left:'+pct.toFixed(1)+'%"></b></div><div class="tlbl" aria-hidden="true"><span>'+al+'</span><span>'+bl+'</span></div>';
}
let lastMin=-1,lastPhase=null,lastDay=null;
function tickClock(){
  const m=nowMin();if(m===lastMin)return;lastMin=m;
  const ph=dayPhase(times(),m),dk=dayKey();
  const changed=(lastPhase&&ph!==lastPhase)||(lastDay&&dk!==lastDay);
  lastPhase=ph;lastDay=dk;
  if(changed&&sheet.hidden&&!coverOpen()){renderAll();return;}
  const h=$('#hero');if(h)h.innerHTML=heroInner();
  renderSky();
}
function paydayCard(){
  const dk=dayKey(),pd=nextPays().filter(p=>dayDiff(todayD(),p.d)===0);
  if(!pd.length||S.get('dr:payday:'+dk,false))return '';
  const se=pd.filter(p=>{const j=jobs().find(x=>x.id===p.id);return j&&j.se;});
  return '<div class="feat payday" style="--c:var(--work)"><span class="ficon">'+IC.pound+'</span><span class="lbl">Payday</span><h2>'+esc(pd.map(p=>p.job).join(' and '))+(pd.length>1?' pay':' pays')+' today</h2><p>'+(se.length?'Move 30% of '+esc(se.map(p=>p.job).join(' and '))+(se.length>1?' pay':'’s pay')+' to your tax saver.':'Tax is already taken off this one.')+'</p><div class="acts"><button class="btn go" type="button" data-act="payday-done" style="--c:var(--work)">'+IC.check+'Done</button></div></div>';
}
ACTS['payday-done']=()=>{S.set('dr:payday:'+dayKey(),true);haptic();renderAll();};

RENDER.push(function renderToday(){
  const t=times(),s=settings(),dk=dayKey(),mc=checks('m',dk),nc=checks('n',dk);
  const m=nowMin(),ph=dayPhase(t,m);
  lastPhase=ph;lastDay=dk;lastMin=m;
  const h=new Date().getHours();
  const greet=(h>=4&&h<12)?'Good morning':(h>=12&&h<17)?'Good afternoon':'Good evening';
  const mdone=M_STEPS.filter(x=>mc[x.id]).length,ndone=N_STEPS.filter(x=>nc[x.id]).length;
  const showMorning=ph==='morning'&&!(mdone===M_STEPS.length&&m>toMin(t.leave));
  const showNight=ph==='evening'||ph==='late';
  const night=sec('Tonight',
    '<div class="card list checks"><div class="row inrow"><label for="leave">Tomorrow I leave at</label><input type="time" id="leave" value="'+t.leave+'"></div>'+stepRows('n',N_STEPS,nc,t)+'</div>'+
    '<p class="foot">Lights out by <span data-live="lights">'+t.lights+'</span> for '+sleepLong(t.sleep)+'. Wake at <span data-live="wake">'+t.wake+'</span>.</p>',meta(ndone+' of '+N_STEPS.length));
  const ms=morningStreak();
  const morning=sec('Morning',stepsList('m',M_STEPS,mc,t)+'<p class="foot">'+(ms>0?ms+'-day streak of full mornings. Keep it going.':'Tick all '+M_STEPS.length+' for a full morning.')+'</p>',meta(mdone+' of '+M_STEPS.length));
  /* typing a to-do when the screen refreshes? keep what you typed and the keyboard up */
  const ae=document.activeElement,typing=ae&&ae.id==='todo-in'?ae.value:null;
  $('#v-today').innerHTML=
    '<div class="lt"><span class="date">'+esc(label(new Date(),{weekday:'long',day:'numeric',month:'long'}))+'</span><h1 class="greet">'+greet+(s.name?', '+esc(s.name):'')+'</h1></div>'+
    '<div class="hero" id="hero">'+heroInner()+'</div>'+paydayCard()+
    '<div class="qas two">'+
      '<button class="qa" type="button" data-act="add-spend">'+icon('pound','var(--money)')+'Add spend</button>'+
      '<a class="qa" href="#diary">'+icon('book','var(--purple)')+'Diary</a>'+
    '</div>'+
    (showNight?night+todoSec()+diaryCard():'')+
    (showMorning?morning+todoSec():'')+
    (!showNight&&!showMorning?todoSec():'')+
    recapCard();
  if(typing!=null){const ti=$('#todo-in');if(ti){ti.value=typing;try{ti.focus({preventScroll:true});}catch(e){}}}
});
ACTS['go-wk']=el=>{scrollPos['gym/w/'+el.dataset.dow]=0;go('gym/w/'+el.dataset.dow,'tab');};
