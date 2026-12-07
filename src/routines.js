/* ---------- routines: morning, night, the guided player ---------- */
const ROUTINES={
  A:{id:'A',name:'Back stretch',c:'var(--teal)',moves:[
    {n:'Light bounce',d:'60 sec',h:'Balls of your feet, soft knees, small quick bounces. Shake your arms out.',s:[{t:60}]},
    {n:'Cat-cow',d:'10 slow reps',h:'On all fours. Breathe in as you arch, out as you round.',s:[{r:10}]},
    {n:'Thread the needle',d:'10 each side, 3 extra on the left',h:'Slide one arm under, then reach it to the ceiling. Hold 3 seconds at each end. Stop where it bites.',s:[{r:10,l:'Right side'},{r:13,l:'Left side, your tight side'}]},
    {n:'Open book',d:'10 each side, 3 extra on the left',h:'Lie on your side, knees bent and together. Open the top arm across and breathe out.',s:[{r:10,l:'Right side'},{r:13,l:'Left side, your tight side'}]},
    {n:'Foam roller',d:'3 spots, 5 breaths each',h:'Roller across your mid-back, hands behind your head, ribs down. Bend back over the roller, not through your lower back.',s:[{t:30,l:'Spot 1: 5 slow breaths'},{t:30,l:'Spot 2: up an inch'},{t:30,l:'Spot 3: up another inch'}],g:5},
    {n:'90/90 hip switches',d:'60 sec',h:'Both legs bent at 90. Lean back on your hands so you don’t slump. Small, slow switches.',s:[{t:60}]},
    {n:'Deep squat hold',d:'3 × 15 sec',h:'Hold a door frame. Heels on a book if your shins burn. Elbows push your knees out gently.',s:[{t:15,l:'Hold 1 of 3'},{t:15,l:'Hold 2 of 3'},{t:15,l:'Hold 3 of 3'}],g:10},
    {n:'Standing rotation',d:'10 each side',h:'Hand behind your head, hips facing forward. Turn from your mid-back and breathe out as you turn.',s:[{r:10,l:'Right side'},{r:10,l:'Left side'}]}
  ]},
  B:{id:'B',name:'After training',c:'var(--indigo)',moves:[
    {n:'Doorway chest stretch',d:'3 × 30 sec',h:'Forearm on the door frame, elbow at shoulder height, step through.',s:[{t:30,l:'Elbow low'},{t:30,l:'Elbow middle'},{t:30,l:'Elbow high'}],g:5},
    {n:'Broomstick dislocates',d:'10 reps',h:'Wide grip on a broom or band. Take it over your head and behind, arms straight.',s:[{r:10}]},
    {n:'Neck nods and turns',d:'8 each way',h:'Slow and short. Don’t force your chin to your chest.',s:[{r:8,l:'Small yes-nods'},{r:8,l:'Turn side to side'},{r:8,l:'Ear to shoulder'}]},
    {n:'Upper trap release',d:'30 sec each side',h:'Sit on one hand, tilt your ear to the other shoulder and let it hang. Don’t pull hard.',s:[{t:30,l:'Sit on left hand, tilt right'},{t:30,l:'Sit on right hand, tilt left'}],g:5},
    {n:'Couch stretch',d:'45 sec each side',h:'Back foot up on the sofa, kneel on the other leg. Squeeze the back glute and keep your ribs down.',s:[{t:45,l:'Left leg back'},{t:45,l:'Right leg back'}],g:5},
    {n:'Figure-4 glute stretch',d:'45 sec each side',h:'Lie on your back, ankle across the other knee, pull the thigh in.',s:[{t:45,l:'Left ankle over'},{t:45,l:'Right ankle over'}],g:5},
    {n:'Calf stretch',d:'30 sec × 2 each side',h:'Hands on the wall, one foot back, heel down. Once with the back knee straight, once bent.',s:[{t:30,l:'Left, knee straight'},{t:30,l:'Left, knee bent'},{t:30,l:'Right, knee straight'},{t:30,l:'Right, knee bent'}],g:5}
  ]}
};
const RULES=[
  'Smooth and controlled. Nothing sharp.',
  'Don’t force your chin to your chest. No straight-leg stretches.',
  'Stop if pain or tingling runs down your leg.',
  'Get checked urgently if it goes numb around your bum or genitals, or you can’t control when you pee or poo.'
];
const M_STEPS=[
  {id:'water',b:'Water + electrolyte tab',s:'A pint, straight away.'},
  {id:'toilet',b:'Toilet',s:'Warm drink, then sit for 5 minutes.'},
  {id:'stretch',b:'Back stretch',s:'8 moves, about 12 minutes',open:'A'},
  {id:'shower',b:'Shower + teeth',s:'Brush for 2 minutes. Spit, don’t rinse.'},
  {id:'food',b:'Food',s:'Then out the door.'}
];
const N_STEPS=[
  {id:'teeth',b:'Teeth',s:'2 minutes, then floss.'},
  {id:'phone',b:'Phone on charge, across the room',s:'One alarm. You have to get up to turn it off.'},
  {id:'breathe',b:'2-minute breathing',s:'In for 4, out for 6.',breathe:true},
  {id:'lights',b:'Lights out',s:''}
];
const SLEEPS=[420,450,480];
const sleepShort=m=>m===450?'7½ h':(m/60)+' h';
const sleepLong=m=>(m===450?'7½':String(m/60))+' hours’ sleep';

function times(){
  const v=S.get('dr:leave','06:30')||'06:30';
  const p=String(v).split(':').map(Number);
  let leave=p[0]*60+(p[1]||0);
  if(!Number.isFinite(leave))leave=390;
  let sl=Number(S.get('dr:sleep',420));
  if(SLEEPS.indexOf(sl)<0)sl=420;
  const wake=leave-60;
  return {leave:hm(leave),wake:hm(wake),lights:hm(wake-sl-15),sleep:sl};
}
/* where you are in the day: morning, day, evening, or past lights out */
function dayPhase(t,m){
  t=t||times();m=m==null?nowMin():m;
  const L=toMin(t.lights);
  if(L>=720){
    if(m>=L||m<240)return 'late';
    if(m>=Math.min(1020,L-60))return 'evening';
  }else if(L<240){
    if(m>=L&&m<240)return 'late';
    if(m>=1020||m<L)return 'evening';
  }else if(m>=1020||m<240)return 'evening';
  return m<720?'morning':'day';
}
function checks(part,d){const c=S.get('dr:'+part+':'+(d||dayKey()),{});return (c&&typeof c==='object')?c:{};}
function getDays(){const d=S.get('dr:days',[]);return Array.isArray(d)?d:[];}
function updateDays(c){
  const all=M_STEPS.every(s=>c[s.id]);
  const k=dayKey();
  let days=getDays().filter(d=>d!==k);
  if(all)days.push(k);
  S.set('dr:days',days.slice(-400));
}
function setCheck(part,id,val){
  const c=checks(part);
  c[id]=val;
  S.set('dr:'+part+':'+dayKey(),c);
  if(part==='m')updateDays(c);
}
function morningStreak(){
  const days=new Set(getDays());
  let d=rDate();
  if(!days.has(dkey(d)))d=addDays(d,-1);
  let n=0;
  while(days.has(dkey(d))){n++;d=addDays(d,-1);}
  return n;
}
function weekDots(){
  const days=new Set(getDays());
  const t=rDate(),dow=(t.getDay()+6)%7;
  let n=0;
  const cells=['M','T','W','T','F','S','S'].map((l,i)=>{
    const on=days.has(dkey(addDays(t,i-dow)));
    if(on)n++;
    return '<span class="dot'+(on?' on':'')+(i===dow?' today':'')+'"><i></i>'+l+'</span>';
  }).join('');
  const s=morningStreak();
  return '<div class="card wk"><div class="inrow"><b>Full mornings</b><span class="rv">'+n+' of 7</span></div><div class="dots">'+cells+'</div><p class="foot" style="padding:0">'+(s>0?s+'-day streak. Keep it going.':'Tick all '+M_STEPS.length+' morning steps to start a streak.')+'</p></div>';
}
function stepRows(part,steps,c,t){
  return steps.map(st=>{
    const on=!!c[st.id],k=part+':'+st.id;
    const sub=st.id==='lights'?'By <span data-live="lights">'+t.lights+'</span>':(st.open&&ROUTINES[st.open]?ROUTINES[st.open].moves.length+' moves, about '+routineMins(ROUTINES[st.open])+' min':st.s);
    const btn=st.open?'<button class="pill" type="button" data-act="open-routine" data-r="'+st.open+'" style="--c:var(--teal)">'+IC.play+'Start</button>':'';
    return '<div class="row'+(on?' done':'')+(POP===k?' pop':'')+'"><button class="hit" type="button" data-act="check" data-key="'+k+'" aria-pressed="'+on+'"><span class="ck">'+IC.check+'</span><span class="rt"><b>'+st.b+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></button>'+btn+'</div>';
  }).join('');
}
function stepsList(part,steps,c,t){return '<div class="card list checks">'+stepRows(part,steps,c,t)+'</div>';}
function rulesFoot(){return '<p class="foot">'+RULES.join(' ')+'</p>';}
ACTS.check=el=>{const p=el.dataset.key.split(':');const c=checks(p[0]);setCheck(p[0],p[1],!c[p[1]]);if(!c[p[1]]){POP=el.dataset.key;haptic();}renderAll();};

/* sound + screen */
let ac=null,soundOn=S.get('dr:sound',true)!==false,wl=null;
function unlock(){
  try{
    if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}
    if(!ac)return;
    if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain();
    g.gain.value=0.0001;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+0.02);
  }catch(e){}
}
function beep(f,d,v,w){
  if(!soundOn||!ac)return;
  try{
    const t=ac.currentTime+(w||0);
    const o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(v,t+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+0.03);
  }catch(e){}
}
async function keepAwake(){try{if('wakeLock' in navigator&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');}}catch(e){wl=null;}}
function letSleep(){try{if(wl)wl.release();}catch(e){}wl=null;}

/* full-screen cover: slides up, or grows out of the button you tapped */
const cover=$('#cover');
let MODE=null,P=null,BR=null,tickId=null,brId=null,coverT=null;
function coverOpen(){return !cover.hidden;}
function showCover(html,mode,name,src){
  clearTimeout(coverT);
  cover.innerHTML=html;cover.setAttribute('aria-label',name||'Routine');
  document.body.classList.add('lock');MODE=mode;
  if(src&&src.isConnected&&canVT()&&!calm()){
    src.style.viewTransitionName='morph';
    const t=vt(()=>{src.style.viewTransitionName='';cover.style.viewTransitionName='morph';cover.hidden=false;cover.scrollTop=0;cover.classList.add('instant','open');},'morph');
    const end=()=>{cover.style.viewTransitionName='';cover.classList.remove('instant');};
    if(t)t.finished.then(end,end);else end();
  }else{
    cover.hidden=false;cover.scrollTop=0;
    requestAnimationFrame(()=>requestAnimationFrame(()=>cover.classList.add('open')));
  }
}
function closeCover(){
  stopTick();
  if(brId){clearInterval(brId);brId=null;}
  if(wsId){clearInterval(wsId);wsId=null;}
  P=null;BR=null;WS=null;MODE=null;
  cover.classList.remove('open');
  if(sheet.hidden)document.body.classList.remove('lock');
  letSleep();renderAll();
  coverT=setTimeout(()=>{cover.hidden=true;cover.innerHTML='';},500);
}
ACTS['p-close']=()=>closeCover();
function soundBtn(){const b=$('#pl-sound');if(b){b.innerHTML=soundOn?IC.snd:IC.mute;b.setAttribute('aria-label',soundOn?'Sound on':'Sound off');}}
ACTS['p-sound']=()=>{soundOn=!soundOn;S.set('dr:sound',soundOn);if(soundOn)unlock();soundBtn();};

/* the guided player: stretches and yoga flows. Flows marked auto move on by themselves. */
const DIAL_C=2*Math.PI*90;
const MOVE_GAP=6;
const cur=()=>P.r.moves[P.mi];
const seg=()=>cur().s[P.si];
function routineMins(r){let s=0;r.moves.forEach((m,i)=>{m.s.forEach((x,j)=>{s+=x.t?x.t:x.r*4;if(j>0&&x.t&&m.s[j-1].t)s+=(m.g||5);});if(i>0)s+=r.auto?MOVE_GAP:8;});return Math.max(1,Math.round(s/60));}
function prep(){const s=seg();P.phase=s.t?'ready':'reps';P.left=s.t||0;}
function stopTick(){if(tickId){clearInterval(tickId);tickId=null;}}
function startTick(){stopTick();tickId=setInterval(tick,200);}
function startRun(secs){P.phase='run';P.left=secs;P.endAt=Date.now()+secs*1000;startTick();}
function openPlayer(r,src){
  unlock();
  P={r:r,mi:0,si:0,phase:'ready',left:0,endAt:0,nextSi:0,moveGap:false,started:Date.now()};
  prep();
  showCover(
    '<div class="cv" style="--c:'+(r.c||'var(--r2)')+'">'+
      '<div class="cv-top"><button class="round-btn" type="button" data-act="p-close" aria-label="Close">'+IC.x+'</button><span class="t" id="pl-title"></span><button class="round-btn" type="button" data-act="p-sound" id="pl-sound"></button></div>'+
      '<div class="segbar" id="pl-bar" aria-hidden="true"></div>'+
      '<div class="count" id="pl-count"></div>'+
      '<h2 class="mv" id="pl-name"></h2>'+
      '<p class="dose" id="pl-dose"></p>'+
      '<p class="how" id="pl-how"></p>'+
      '<div class="stage">'+
        '<span class="seg" id="pl-seg"></span>'+
        '<div class="dial" id="pl-dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="trk" cx="100" cy="100" r="90"/><circle class="arc" id="pl-arc" cx="100" cy="100" r="90" stroke-dasharray="'+DIAL_C.toFixed(2)+'" stroke-dashoffset="0"/></svg><div class="dial-in"><div class="clock" id="pl-clock"></div><div class="unit" id="pl-unit"></div></div></div>'+
        '<div id="pl-week" style="width:100%"></div>'+
        '<button class="btn fill" type="button" data-act="p-main" id="pl-main"></button>'+
        '<div class="prow" id="pl-row"><button class="btn tinted" type="button" data-act="p-back">Back</button><button class="btn tinted" type="button" data-act="p-skip">Skip</button></div>'+
        '<p class="upnext" id="pl-next"></p>'+
        '<p class="hint">Beeps need your ringer on.</p>'+
      '</div>'+
    '</div>','player',r.name,src);
  keepAwake();renderP();
}
ACTS['open-routine']=el=>{const r=ROUTINES[el.dataset.r]||FLOW(el.dataset.r);if(!r)return;closeSheet();openPlayer(r,el);};
function renderClock(){
  if(!P||P.phase==='finished')return;
  const s=seg(),c=$('#pl-clock'),u=$('#pl-unit'),arc=$('#pl-arc');
  if(!c||!u)return;
  if(P.phase==='reps'){c.textContent=s.r;u.textContent='reps';}
  else{c.textContent=fmt(P.left);u.textContent=P.phase==='gap'?'get ready':(P.phase==='ready'?'seconds':(P.phase==='pause'?'paused':'to go'));}
  if(arc){
    let f=1;
    if(P.phase!=='reps'){const tot=P.phase==='gap'?(P.moveGap?MOVE_GAP:(cur().g||5)):(s.t||1);f=Math.max(0,Math.min(1,P.left/tot));}
    arc.style.strokeDashoffset=(DIAL_C*(1-f)).toFixed(2);
    arc.classList.toggle('gap',P.phase==='gap');
    arc.classList.toggle('reps',P.phase==='reps');
  }
}
function renderP(){
  if(!P)return;
  const r=P.r,fin=P.phase==='finished';
  $('#pl-title').textContent=r.name;
  $('#pl-bar').innerHTML=r.moves.map((_,i)=>'<i class="'+((fin||i<P.mi)?'on':(i===P.mi?'cur':''))+'"></i>').join('');
  soundBtn();
  const mb=$('#pl-main'),nx=$('#pl-next');
  if(fin){
    const mins=Math.max(1,Math.round((Date.now()-P.started)/60000));
    $('#pl-count').textContent='Finished';
    $('#pl-name').textContent='Done';
    $('#pl-dose').textContent=plural(mins,'minute')+' in the bank';
    $('#pl-how').textContent=r.id==='A'?'Back stretch ticked off for today.':'Nice work. Same again soon.';
    $('#pl-seg').hidden=true;$('#pl-dial').hidden=true;$('#pl-row').hidden=true;nx.hidden=true;
    $('#pl-week').innerHTML=r.id==='A'?weekDots():'';
    mb.textContent='Close';
    return;
  }
  const m=cur(),s=seg();
  $('#pl-week').innerHTML='';
  $('#pl-row').hidden=false;$('#pl-dial').hidden=false;nx.hidden=false;
  $('#pl-count').textContent=(r.auto?'Pose ':'Move ')+(P.mi+1)+' of '+r.moves.length;
  $('#pl-name').textContent=m.n;
  $('#pl-dose').textContent=m.d;
  $('#pl-how').textContent=m.h;
  nx.textContent=P.mi<r.moves.length-1?'Up next: '+r.moves[P.mi+1].n:'Last one';
  const sg=$('#pl-seg');
  if(P.phase==='gap'){sg.hidden=false;sg.className='seg gap';sg.textContent=P.moveGap?'Get into position'+(s.l?': '+s.l:''):'Next: '+(m.s[P.nextSi].l||'go');}
  else if(s.l){sg.hidden=false;sg.className='seg';sg.textContent=s.l;}
  else{sg.hidden=true;}
  renderClock();
  mb.textContent={ready:'Start',run:'Pause',pause:'Resume',gap:'Go now',reps:'Done'}[P.phase];
}
function tick(){
  if(!P||(P.phase!=='run'&&P.phase!=='gap'))return;
  const left=Math.max(0,Math.ceil((P.endAt-Date.now())/1000));
  if(left!==P.left){P.left=left;if(left>0&&left<=3)beep(660,.07,.14);renderClock();}
  if(left<=0){if(P.phase==='run')segDone();else gapDone();}
}
function segDone(){
  stopTick();
  const m=cur(),s=seg();
  if(P.si<m.s.length-1){
    const nx=m.s[P.si+1];
    if(s.t&&nx.t){
      beep(880,.16,.22);
      const g=m.g||5;
      P.phase='gap';P.moveGap=false;P.nextSi=P.si+1;P.left=g;P.endAt=Date.now()+g*1000;
      startTick();renderP();return;
    }
    P.si++;prep();beep(880,.12,.2);renderP();return;
  }
  nextMove(true);
}
function gapDone(){stopTick();P.si=P.nextSi;P.moveGap=false;beep(988,.18,.24);startRun(seg().t);renderP();}
function nextMove(sound){
  if(sound){beep(784,.12,.22);beep(1047,.2,.22,.15);}
  if(P.mi<P.r.moves.length-1){
    P.mi++;P.si=0;
    if(P.r.auto&&seg().t){P.phase='gap';P.moveGap=true;P.nextSi=0;P.left=MOVE_GAP;P.endAt=Date.now()+MOVE_GAP*1000;startTick();renderP();return;}
    prep();renderP();
  }
  else finish();
}
function finish(){
  stopTick();
  P.phase='finished';
  const mins=Math.max(1,(Date.now()-P.started)/60000);
  if(P.r.id==='A')setCheck('m','stretch',true);
  logMind('yoga',P.r.id,mins);
  haptic();
  renderP();
}
ACTS['p-main']=()=>{
  if(MODE==='breath'){if(BR&&!BR.done){finishBreath(true);return;}closeCover();return;}
  if(!P)return;
  unlock();
  switch(P.phase){
    case 'ready':startRun(seg().t);break;
    case 'run':P.left=Math.max(0,Math.ceil((P.endAt-Date.now())/1000));P.phase='pause';stopTick();break;
    case 'pause':startRun(P.left);break;
    case 'gap':gapDone();return;
    case 'reps':segDone();return;
    case 'finished':closeCover();return;
  }
  renderP();
};
ACTS['p-back']=()=>{if(!P)return;stopTick();if(P.si>0){P.si=0;}else if(P.mi>0){P.mi--;P.si=0;}P.moveGap=false;prep();renderP();};
ACTS['p-skip']=()=>{if(!P)return;stopTick();P.moveGap=false;nextMove(false);};
