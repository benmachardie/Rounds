/* ---------- muscle map: 21 muscles, front and back. When each was last trained, what it does, and what in your plan works it ---------- */
const MUS={
  neck:{n:'Neck',a:'Sternocleidomastoid',does:'Turns and tucks your head. A strong neck makes rolling safer.'},
  traps:{n:'Traps',a:'Trapezius',does:'Shrugs your shoulders and pulls your shoulder blades together.',side:'back'},
  frontdelts:{n:'Front delts',a:'Anterior deltoid',does:'Lifts your arm forward. Helps with every press.'},
  sidedelts:{n:'Side delts',a:'Lateral deltoid',does:'Lifts your arm out to the side. Makes your shoulders look wider.'},
  reardelts:{n:'Rear delts',a:'Posterior deltoid',does:'Pulls your arm back. Good for your posture.',side:'back'},
  upperchest:{n:'Upper chest',a:'Pectoralis major, clavicular head',does:'Presses up and forward, like an incline press.'},
  chest:{n:'Chest',a:'Pectoralis major, sternal head',does:'Pushes your arms forward and brings them across your body.'},
  serratus:{n:'Serratus',a:'Serratus anterior',does:'Holds your shoulder blades flat to your ribs. Helps you reach and push.'},
  biceps:{n:'Biceps',a:'Biceps brachii',does:'Bends your elbow and turns your palm up.'},
  triceps:{n:'Triceps',a:'Triceps brachii',does:'Straightens your elbow. It’s about two thirds of your upper arm.',side:'back'},
  forearms:{n:'Forearms',a:'Wrist flexors and extensors',does:'Your grip, and bending your wrist both ways.'},
  abs:{n:'Abs',a:'Rectus abdominis',does:'Curls your ribs towards your hips and braces your spine.'},
  obliques:{n:'Obliques',a:'External and internal obliques',does:'Twist and bend you sideways, and stop you twisting.'},
  lats:{n:'Lats',a:'Latissimus dorsi',does:'Pull your arms down and back. They give you the V shape.',side:'back'},
  upperback:{n:'Upper back',a:'Rhomboids, teres and infraspinatus',does:'Pull your shoulder blades back and keep your shoulders healthy.',side:'back'},
  lowerback:{n:'Lower back',a:'Erector spinae',does:'Holds your spine straight when you lift.',side:'back'},
  glutes:{n:'Glutes',a:'Gluteus maximus and medius',does:'Drive your hips forward and keep your knees in line.',side:'back'},
  adductors:{n:'Inner thighs',a:'Adductors',does:'Pull your legs together and steady you in a squat.'},
  quads:{n:'Quads',a:'Quadriceps',does:'Straighten your knee. The engine of every squat.'},
  hamstrings:{n:'Hamstrings',a:'Biceps femoris and semitendinosus',does:'Bend your knee and help drive your hips forward.',side:'back'},
  calves:{n:'Calves',a:'Gastrocnemius and soleus',does:'Push you up onto your toes.',side:'back'}
};
/* what each exercise works: [pattern, main muscles, helpers]. First match wins, so the specific ones go first. */
const MUSC=[
  [/neck/,['neck'],[]],
  [/reverse pec|rear delt|face pull|reverse (cable |dumbbell )?fl(y|ies)|high cable row/,['reardelts','upperback'],['traps']],
  [/hyperext|back extension|good ?morning/,['lowerback','glutes'],['hamstrings']],
  [/glute bridge|hip thrust|glute kickback|cable kickback|donkey kick|abduct/,['glutes'],['hamstrings']],
  [/swing/,['glutes','hamstrings'],['lowerback','forearms']],
  [/deadlift|rack pull/,['glutes','hamstrings','lowerback'],['quads','traps','forearms','lats','upperback']],
  [/hamstring curl|leg curl|nordic/,['hamstrings'],['calves']],
  [/wrist/,['forearms'],[]],
  [/hammer curl|reverse curl/,['forearms','biceps'],[]],
  [/curl/,['biceps'],['forearms']],
  [/leg extension|single-leg extension|wall sit/,['quads'],[]],
  [/pushdown|push-down|skull|overhead.*extension|close.?grip|tricep|kickback|french press|jm press/,['triceps'],['chest']],
  [/calf/,['calves'],[]],
  [/skipping|jump rope/,['calves'],['quads']],
  [/adductor|inner thigh|copenhagen/,['adductors'],[]],
  [/lunge|split squat|step.?up/,['quads','glutes'],['adductors','hamstrings']],
  [/zercher/,['quads','glutes'],['adductors','upperback','abs','biceps']],
  [/box jump|jump squat/,['quads','glutes'],['calves']],
  [/squat|leg press|pistol|hack/,['quads','glutes'],['adductors','lowerback']],
  [/front lever|hollow/,['abs','lats'],['serratus']],
  [/\brun|\bjog|sprint|treadmill|incline walk/,['quads','calves'],['hamstrings','glutes']],
  [/pulldown|pull.?up|chin.?up|pullover/,['lats'],['biceps','upperback','serratus']],
  [/upright row/,['traps','sidedelts'],['biceps']],
  [/shrug/,['traps'],['forearms']],
  [/rower|rowing machine|\berg\b|^rowing$/,['lats','quads'],['upperback','glutes','hamstrings','biceps']],
  [/row/,['upperback','lats'],['reardelts','biceps']],
  [/pallof|woodchop|side plank|oblique|twist/,['obliques'],['abs']],
  [/leg raise|knee raise|toes.to.bar|crunch|sit.?up|ab wheel|rollout|\bv.?ups?\b/,['abs'],['obliques']],
  [/incline/,['upperchest'],['frontdelts','triceps']],
  [/dip/,['chest','triceps'],['frontdelts']],
  [/push.?up|press.?up|burpee/,['chest','triceps'],['frontdelts','serratus']],
  [/bench|chest press|decline|fly|flies|pec deck|crossover|flat/,['chest'],['frontdelts','triceps']],
  [/handstand|pike|overhead hold/,['frontdelts','sidedelts'],['triceps','traps','serratus']],
  [/shoulder press|overhead press|military|arnold|dumbbell press|push press/,['frontdelts','sidedelts'],['triceps','traps']],
  [/front raise/,['frontdelts'],['sidedelts']],
  [/raise/,['sidedelts'],['traps']],
  [/bird dog/,['lowerback','glutes'],['abs']],
  [/dead bug|plank/,['abs'],['obliques']],
  [/carry|farmer/,['forearms','obliques'],['traps']],
  [/bike|cycl|spin/,['quads'],['glutes','calves','hamstrings']],
  [/stair|step machine/,['quads','glutes'],['calves']],
  [/swim/,['lats','frontdelts'],['triceps','abs']],
  [/walk|hike/,['calves'],['quads','glutes']]
];
const KEYMUS={back:['lats','upperback'],chest:['chest'],shoulders:['frontdelts','sidedelts'],core:['abs','obliques','lowerback'],arms:['biceps','triceps'],legs:['quads','glutes','hamstrings'],skill:['abs','frontdelts']};
function musclesFor(name,wk){const n=lc(name);for(let i=0;i<MUSC.length;i++)if(MUSC[i][0].test(n))return {p:MUSC[i][1],s:MUSC[i][2]};return {p:KEYMUS[wk]||[],s:[]};}
function bjjLogs(){return list('dr:bjj');}
function bjjDone(d){return bjjLogs().some(b=>b.d===d);}
function muscleDays(){
  const out={},from=dkey(addDays(rDate(),-14));
  const add=(m,d,what)=>{if(!out[m]||d>out[m].d)out[m]={d:d,ex:[what]};else if(d===out[m].d&&out[m].ex.indexOf(what)<0)out[m].ex.push(what);};
  gymLogs().forEach(g=>{if(g.d&&g.d>=from){const f=musclesFor(g.ex,g.wk);f.p.concat(f.s).forEach(m=>add(m,g.d,g.ex));}});
  bjjLogs().forEach(b=>{if(b.d>=from)Object.keys(MUS).forEach(m=>add(m,b.d,'BJJ'));});
  return out;
}
/* sets where the muscle was the main one worked */
function muscleSets(days){
  const from=dkey(addDays(rDate(),-(days-1))),o={};
  gymLogs().forEach(g=>{if(g.d&&g.d>=from){const n=(g.sets||[]).length;musclesFor(g.ex,g.wk).p.forEach(m=>{o[m]=(o[m]||0)+n;});}});
  return o;
}
function heatOf(info){if(!info)return 'rest';const n=dayDiff(parseD(info.d),rDate());return n<=1?'hot':n<=3?'warm':n<=7?'cool':'rest';}

/* the body, drawn on a 200 × 400 grid. L shapes are the left side and get mirrored. 'e' is an ellipse, 'r' a rounded box. */
const BODY={
  base:[['e',100,27,14,17.5],[[90,38],[110,38],[112.5,58],[100,64],[87.5,58]],
    [[100,57],[114,58],[126,62],[138,66],[146,73],[148,86],[143,100],[136,105],[134,122],[132,144],[130,164],[132,180],[134,196],[128,208],[112,214],[100,216],[88,214],[72,208],[66,196],[68,180],[70,164],[68,144],[66,122],[64,105],[57,100],[52,86],[54,73],[62,66],[74,62],[86,58]]],
  baseL:[[[64,70],[54,72],[47,82],[45,96],[46,112],[47,128],[49,144],[52,152],[60,153],[66,146],[67,130],[68,112],[67,98]],
    [[49,148],[45,160],[42,178],[40,196],[41,212],[46,216],[51,214],[54,198],[59,180],[64,162],[64,150]],
    ['e',45.5,228,6.5,12],
    [[72,198],[68,214],[66,236],[68,262],[74,286],[80,296],[92,298],[97,282],[99,250],[100,216],[96,208],[84,204]],
    [[78,292],[74,308],[73,328],[76,350],[81,370],[84,378],[92,378],[94,362],[96,336],[97,312],[95,294]],
    [[82,374],[79.5,384],[83,392],[96,392],[97,384],[94,374]]],
  shinL:[[[80,301],[77,316],[77.5,336],[81.5,355],[85,359],[86,336],[85,312]]],
  front:[
    ['neck',[[91,42],[95,44],[99,60],[96,62],[92,52]]],
    ['traps',[[90,50],[92.5,56],[87,61.5],[77,64.5],[81,59.5]]],
    ['frontdelts',[[75,66.5],[65,68],[59.5,76],[57.5,88],[58.5,100],[63,102],[66.5,92],[71,78]]],
    ['sidedelts',[[62,67.5],[54.5,70.5],[49,79],[47.2,92],[49,104],[53.5,105],[55.5,94],[57,81]]],
    ['upperchest',[[98,68.5],[86,66.5],[79,69],[75,77],[76.5,85.5],[87,86.5],[98,85.5]]],
    ['chest',[[98,88.5],[87,89],[76,89],[70,96],[71,106],[78,113.5],[90,116],[98,113]]],
    ['serratus',[[72.5,116.5],[78,117],[78.5,121],[73,121.5]]],
    ['serratus',[[71.5,124],[78,124.5],[78.5,129],[72,129]]],
    ['serratus',[[71.5,131.5],[78,132.5],[78,136.5],[72.5,136]]],
    ['obliques',[[84,140],[74,138.5],[70.5,150],[71.5,166],[75.5,182],[84,192],[87,178],[86,156]]],
    ['abs',['r',88.5,117,9.5,12.5,3.2]],['abs',['r',88.5,131.5,9.5,12.5,3.2]],['abs',['r',88.5,146,9.5,12.5,3.2]],
    ['abs',[[88.5,161],[98,161],[98,197],[93,191],[89.5,178]]],
    ['biceps',[[64,105.5],[57.5,107],[53,117],[51.5,130],[53.5,142],[58,149],[63,146],[66,134],[66.8,118]]],
    ['forearms',[[60,152],[52,152],[47,162],[44,180],[43,198],[45,210],[49,210],[53,196],[58,178],[62,162]]],
    ['quads',[[75,204],[70.5,214],[68,236],[69,258],[74,276],[79.5,285],[80.5,266],[78.5,236],[78,214]]],
    ['quads',[[86,206],[81,214],[79,236],[80,258],[84,276],[89,282],[92,262],[92.5,236],[91,214]]],
    ['quads',[[96.5,252],[93.5,260],[92,273],[93.5,285],[96.5,287],[97.5,272],[98,258]]],
    ['adductors',[[99,212],[95,216],[94.5,232],[96.5,248],[99,246]]],
    ['calves',[[93,304],[89,312],[88,330],[90,350],[93,358],[95,342],[96,318]]]
  ],
  back:[
    ['traps',[[100,44],[106,48],[111,58],[124,64],[125,68],[116,78],[108,96],[100,124],[92,96],[84,78],[75,68],[76,64],[89,58],[94,48]],1],
    ['reardelts',[[71.5,71],[64.5,70],[59.5,77],[57.5,88],[58.5,99],[63.5,101],[67.5,91],[71,80]]],
    ['sidedelts',[[62,67.5],[54.5,70.5],[49,79],[47.2,92],[49,104],[53.5,105],[55.5,94],[57,81]]],
    ['upperback',[[83,81],[76.5,81.5],[71.5,88],[71.5,98],[76,104],[85,102],[88.5,94]]],
    ['lats',[[86,107],[76,107],[69.5,110],[68,122],[69.5,140],[75,157],[84,170],[88,162],[89,144],[91,126],[93.5,112]]],
    ['lowerback',[[98.5,128],[94.5,132],[92.5,148],[92,168],[93.5,184],[98.5,190]]],
    ['glutes',[[82,176],[73.5,180],[69,190],[71,197],[78.5,192],[86,186]]],
    ['glutes',[[98.5,193],[88,191],[77.5,196],[72,207],[74,220],[83,228],[94,227],[99,217]]],
    ['triceps',[[66,104],[58.5,105],[53,114],[51.5,128],[53.5,141],[58,149],[63,146],[66,134],[66.8,118]]],
    ['forearms',[[60,152],[52,152],[47,162],[44,180],[43,198],[45,210],[49,210],[53,196],[58,178],[62,162]]],
    ['hamstrings',[[80.5,231],[73.5,236],[70.5,256],[73,276],[79,288],[84,277],[84.5,252]]],
    ['hamstrings',[[94,231],[87.5,236],[87.5,256],[89,276],[93.5,288],[97,272],[98,250]]],
    ['calves',[[81,300],[76.5,310],[75.5,328],[79,342],[85,337],[87,316],[86,302]]],
    ['calves',[[92,300],[88.5,308],[88.5,328],[91,346],[95,338],[96.2,316],[95,302]]]
  ]
};
const r1=v=>Math.round(v*10)/10;
/* a smooth outline through the points (Catmull-Rom, closed) */
function smoothD(p,k){
  const n=p.length;let d='M'+r1(p[0][0])+' '+r1(p[0][1]);
  for(let i=0;i<n;i++){
    const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];
    d+='C'+r1(b[0]+(c[0]-a[0])*k/6)+' '+r1(b[1]+(c[1]-a[1])*k/6)+' '+r1(c[0]-(e[0]-b[0])*k/6)+' '+r1(c[1]-(e[1]-b[1])*k/6)+' '+r1(c[0])+' '+r1(c[1]);
  }
  return d+'Z';
}
function shapeD(s){
  if(s[0]==='e')return 'M'+r1(s[1]-s[3])+' '+s[2]+'a'+s[3]+' '+s[4]+' 0 1 0 '+r1(2*s[3])+' 0a'+s[3]+' '+s[4]+' 0 1 0 '+r1(-2*s[3])+' 0Z';
  if(s[0]==='r'){const x=s[1],y=s[2],w=s[3],h=s[4],r=s[5];return 'M'+r1(x+r)+' '+y+'h'+r1(w-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+r+'v'+r1(h-2*r)+'a'+r+' '+r+' 0 0 1 '+(-r)+' '+r+'h'+r1(-(w-2*r))+'a'+r+' '+r+' 0 0 1 '+(-r)+' '+(-r)+'v'+r1(-(h-2*r))+'a'+r+' '+r+' 0 0 1 '+r+' '+(-r)+'Z';}
  return smoothD(s,.92);
}
function mirrorS(s){
  if(s[0]==='e')return ['e',200-s[1],s[2],s[3],s[4]];
  if(s[0]==='r')return ['r',200-s[1]-s[3],s[2],s[3],s[4],s[5]];
  return s.map(p=>[200-p[0],p[1]]);
}
function centreOf(s){if(s[0]==='e')return [s[1],s[2]];if(s[0]==='r')return [s[1]+s[3]/2,s[2]+s[4]/2];let x=0,y=0;s.forEach(p=>{x+=p[0];y+=p[1];});return [x/s.length,y/s.length];}
let BODYP=null;
function bodyPaths(){
  if(BODYP)return BODYP;
  const both=a=>{const o=[];a.forEach(s=>{o.push(s);o.push(mirrorS(s));});return o;};
  const mus=a=>{const o=[];a.forEach(x=>{(x[2]?[x[1]]:[x[1],mirrorS(x[1])]).forEach(s=>{const c=centreOf(s);o.push({m:x[0],d:shapeD(s),cx:c[0],cy:c[1]});});});return o;};
  BODYP={base:BODY.base.concat(both(BODY.baseL)).map(shapeD),shin:both(BODY.shinL).map(shapeD),front:mus(BODY.front),back:mus(BODY.back)};
  return BODYP;
}
let mGid=0;
function bodySVG(side,md,opt){
  opt=opt||{};
  const B=bodyPaths();
  const tap=opt.mark?'':' data-act="mus-near" data-side="'+side+'"';
  let s='<svg class="body'+(opt.sel?' picked':'')+'" viewBox="0 0 200 400"'+tap+' role="img" aria-label="'+(side==='front'?'Front':'Back')+' muscles">';
  s+='<g class="mbase">'+B.base.map(d=>'<path d="'+d+'"/>').join('')+'</g>';
  if(side==='front')s+='<g class="mbase2">'+B.shin.map(d=>'<path d="'+d+'"/>').join('')+'</g>';
  B[side].forEach(x=>{
    const h=opt.mark?(opt.mark[x.m]||'off'):heatOf(md[x.m]),on=opt.sel?(x.m===opt.sel?' on':' dim'):'';
    s+='<path class="mus '+h+on+'"'+(opt.mark?'':' data-act="mus" data-m="'+x.m+'"')+' d="'+x.d+'"><title>'+MUS[x.m].n+'</title></path>';
  });
  return s+'</svg>';
}
function musSide(m){if(MUS[m]&&MUS[m].side)return MUS[m].side;return bodyPaths().front.some(x=>x.m===m)?'front':'back';}
const MKEY='<div class="mkey"><span><i class="k-hot"></i>Last 2 days</span><span><i class="k-warm"></i>3 days</span><span><i class="k-cool"></i>This week</span><span><i class="k-rest"></i>Rested</span></div>';
function muscleSec(){
  const md=muscleDays(),sets=muscleSets(7),keys=Object.keys(MUS);
  const fresh=keys.filter(m=>{const h=heatOf(md[m]);return h==='hot'||h==='warm';});
  const ready=['chest','upperchest','lats','upperback','frontdelts','sidedelts','quads','hamstrings','glutes','biceps','triceps'].filter(m=>{const h=heatOf(md[m]);return h==='rest'||h==='cool';});
  const nm=a=>a.slice(0,4).map(m=>MUS[m].n.toLowerCase()).join(', ');
  const top=keys.filter(m=>sets[m]>0).sort((a,b)=>sets[b]-sets[a]).slice(0,8),mx=top.length?sets[top[0]]:1;
  return sec('Muscle map','<div class="card"><div class="mapwrap"><div>'+bodySVG('front',md)+'<div class="cap">Front</div></div><div>'+bodySVG('back',md)+'<div class="cap">Back</div></div></div>'+MKEY+'</div>'+
      '<p class="foot">'+(fresh.length?'Freshly trained: '+nm(fresh)+'. ':'Nothing trained in the last 3 days. ')+(ready.length?'Ready to go: '+nm(ready)+'. ':'')+'Tap a muscle to see more.</p>')+
    (top.length?sec('Sets this week','<div class="card list msets">'+top.map(m=>'<button class="row" type="button" data-act="mus" data-m="'+m+'"><span class="mname">'+esc(MUS[m].n)+'</span><span class="mbar"><i class="'+heatOf(md[m])+'" style="width:'+Math.max(8,Math.round(sets[m]/mx*100))+'%"></i></span><b class="mn">'+sets[m]+'</b>'+IC.chev+'</button>').join('')+'</div><p class="foot">Sets where it was the main muscle, last 7 days.</p>'):'');
}
function musSheet(m,src){
  const M=MUS[m];if(!M)return;
  const md=muscleDays(),info=md[m],h=heatOf(info),t=rDate();
  const n=info?dayDiff(parseD(info.d),t):null;
  const st={hot:'Recovering',warm:'Nearly recovered',cool:'Ready to train',rest:'Fresh'}[h];
  const from=dkey(addDays(t,-13)),days={};let sets=0;
  gymLogs().forEach(g=>{if(!g.d||g.d<from)return;const f=musclesFor(g.ex,g.wk),pr=f.p.indexOf(m)>-1;if(!pr&&f.s.indexOf(m)<0)return;(days[g.d]=days[g.d]||[]).push(g.ex);if(pr)sets+=(g.sets||[]).length;});
  bjjLogs().forEach(b=>{if(b.d>=from)(days[b.d]=days[b.d]||[]).push('BJJ');});
  const dl=Object.keys(days).sort().reverse(),s=settings();
  const plan=[1,2,3,4,5,6,0].map(d=>{const k=wkKey(s.split[d]);if(!k)return null;const ex=progEx(k).filter(e=>musclesFor(e.n,k).p.indexOf(m)>-1).map(e=>e.n);return ex.length?{d:d,ex:ex}:null;}).filter(Boolean);
  const big=n==null?'14+':(n===0?'Today':String(n)),small=n==null||n>1?'days ago':(n===1?'day ago':'last trained');
  const body='<div class="mushead"><div class="musfig">'+bodySVG(musSide(m),md,{sel:m})+'</div><div class="musinfo"><span class="mstat '+h+'">'+st+'</span><h2>'+esc(M.n)+'</h2><p class="anat">'+esc(M.a)+'</p><p>'+esc(M.does)+'</p></div></div>'+
    '<div class="stats3"><div><b>'+big+'</b><span>'+small+'</span></div><div><b>'+sets+'</b><span>'+(sets===1?'set':'sets')+', 2 weeks</span></div><div><b>'+dl.length+'</b><span>'+(dl.length===1?'session':'sessions')+'</span></div></div>'+
    sec('Last 2 weeks',dl.length?'<div class="card list">'+dl.slice(0,6).map(d=>'<div class="row"><span class="rt"><b>'+esc(label(parseD(d)))+'</b><small>'+esc(Array.from(new Set(days[d])).join(', '))+'</small></span></div>').join('')+'</div>':'<p class="foot">Nothing in the last 2 weeks.</p>')+
    sec('In your plan',plan.length?'<div class="card list">'+plan.map(x=>'<div class="row mplan"><span class="day">'+DOW[x.d]+'</span><span class="wchips">'+x.ex.map(n=>'<span>'+esc(n)+'</span>').join('')+'</span></div>').join('')+'</div>':'<p class="foot">Nothing in your plan works this one as the main muscle.</p>');
  if(sheetOpen()&&src&&src.closest&&src.closest('#sheet')){vt(()=>{$('#sheet-t').textContent=M.n;$('#sheet-b').innerHTML=body;$('#sheet-b').scrollTop=0;},'fade');return;}
  openSheet({title:M.n,done:true,body:body},src);
}
ACTS.mus=el=>{haptic();musSheet(el.dataset.m,el);};
/* small muscles are hard to hit with a thumb, so a tap near one counts */
ACTS['mus-near']=(el,e)=>{
  if(!e||!el.getScreenCTM)return;
  const ctm=el.getScreenCTM();if(!ctm)return;
  const pt=el.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
  const q=pt.matrixTransform(ctm.inverse());
  let best=null,bd=1e9;
  (bodyPaths()[el.dataset.side]||[]).forEach(x=>{const d=Math.hypot(x.cx-q.x,x.cy-q.y);if(d<bd){bd=d;best=x;}});
  if(best&&bd<24){haptic();musSheet(best.m,el);}
};

/* ---------- BJJ: mat time ---------- */
const BJJT=[['gi','Gi'],['nogi','No-gi'],['open','Open mat'],['comp','Competition']];
let BJ={t:'gi',min:60};
function bjjSec(){
  const a=bjjLogs().slice().sort((x,y)=>x.d<y.d?1:-1),td=todayD(),ms=dkey(new Date(td.getFullYear(),td.getMonth(),1));
  const mon=a.filter(x=>x.d>=ms),mins=mon.reduce((s,x)=>s+(Number(x.min)||0),0),l=a[0];
  return sec('BJJ','<div class="card pad stack"><div class="inrow"><span class="rt"><b>'+plural(mon.length,'session')+' this month</b><small>'+(mins?(Math.round(mins/6)/10)+(Math.round(mins/6)===10?' hour':' hours')+' on the mat':'Time on the mat shows up here')+(l?'. Last: '+esc(label(parseD(l.d)))+', '+esc((BJJT.find(x=>x[0]===l.t)||['',''])[1]):'')+'</small></span>'+icon('belt','var(--blue)')+'</div>'+
    '<button class="btn fill" type="button" data-act="bjj-log">'+IC.plus+'Log a session</button></div>');
}
ACTS['bjj-log']=el=>{
  BJ={t:'gi',min:60};
  openSheet({title:'Log BJJ',action:['Save','bjj-save'],body:
    '<div class="stack"><p class="gh">Type</p><div class="chips wrap" role="group" aria-label="Type">'+BJJT.map((x,i)=>'<button type="button" class="chip" data-act="bjj-t" data-t="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join('')+'</div></div>'+
    '<div class="stack"><p class="gh">How long</p><div class="chips wrap" role="group" aria-label="How long">'+[45,60,75,90,120].map(m=>'<button type="button" class="chip" data-act="bjj-m" data-m="'+m+'" aria-pressed="'+(m===60)+'">'+(m<60?m+' min':(m/60)+' h')+'</button>').join('')+'</div></div>'+
    '<div class="grid2"><span class="unitin"><input class="in" id="bjj-r" inputmode="numeric" placeholder="0" aria-label="Rounds rolled" autocomplete="off"><span>rounds</span></span><input class="in" id="bjj-d" type="date" value="'+dkey()+'" aria-label="Date"></div>'+
    '<input class="in" id="bjj-n" maxlength="80" placeholder="What you worked on (optional)" autocomplete="off">'},el);
};
ACTS['bjj-t']=el=>{BJ.t=el.dataset.t;$$('[data-act="bjj-t"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['bjj-m']=el=>{BJ.min=Number(el.dataset.m);$$('[data-act="bjj-m"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['bjj-save']=()=>{
  const r=num($('#bjj-r').value),d=($('#bjj-d').value||'').slice(0,10);
  const item={id:uid(),d:isoOK(d)?d:dayKey(),t:BJ.t,min:BJ.min,rounds:Number.isFinite(r)&&r>0?Math.round(r):0,note:($('#bjj-n').value||'').trim().slice(0,80)};
  const a=bjjLogs();a.push(item);S.set('dr:bjj',a);
  closeSheet();haptic();renderAll();
  toast('Oss. Session logged.',()=>S.set('dr:bjj',bjjLogs().filter(x=>x.id!==item.id)));
};
