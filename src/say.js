/* ---------- Describe a workout: type it like a text, and the app works out the exercises, sets and muscles ---------- */
let SAY={text:String(S.get('dr:say','')||''),day:0},sayT=null;
/* words that are never part of an exercise's name */
const SAY_FILL=new Set('i did do done then and also some a an the my few after followed next finally first last went got hit finished today yesterday this morning evening tonight in on to of for with set sets rep reps kg kgs kilo kilos lb lbs heavy light top working total about around roughly approx more again round rounds time times quick session steps down slow slowly each per easy hard felt good strong'.split(' '));
const SAY_KW={superset:'ss',supersets:'ss',super:'ss',ss:'ss',x:'x',by:'x',at:'at',with:'at',for:'for',of:'for',drop:'drop',dropped:'drop',dropping:'drop',dropset:'drop',drops:'drop',then:'sep',and:'sep',plus:'plus',bw:'bw',bodyweight:'bw',warmup:'warm',hold:'hold',holds:'hold',held:'hold',holding:'hold'};
const SAY_SYN={db:'dumbbell',dbs:'dumbbell',dumbell:'dumbbell',dumbells:'dumbbell',dumbbells:'dumbbell',bb:'barbell',kb:'kettlebell',kettlebells:'kettlebell',ezbar:'ez bar',
  pullup:'pull up',pullups:'pull up',pushup:'push up',pushups:'push up',pressup:'push up',pressups:'push up',chinup:'chin up',chinups:'chin up',situp:'sit up',situps:'sit up',stepup:'step up',stepups:'step up',ups:'up',
  pulldowns:'pulldown',pushdowns:'pushdown',hyper:'hyperextension',hypers:'hyperextension',hyperextensions:'hyperextension',hyperextention:'hyperextension',hyperextentions:'hyperextension',
  ohp:'overhead press',rdl:'romanian deadlift',rdls:'romanian deadlift',bss:'bulgarian split squat',dl:'deadlift',dls:'deadlift',deads:'deadlift',deadlifts:'deadlift',
  tris:'tricep',triceps:'tricep',bis:'bicep',biceps:'bicep',calves:'calf',flyes:'fly',flies:'fly',crunches:'crunch',presses:'press',laterals:'lateral raise',lats:'lat',hammies:'hamstring',hammers:'hammer',
  ext:'extension',extention:'extension',extentions:'extension',facepull:'face pull',facepulls:'face pull',tbar:'t bar',
  running:'run',ran:'run',runs:'run',jogging:'jog',jogged:'jog',cycling:'bike',cycled:'bike',cycle:'bike',biking:'bike',spinning:'spin',walking:'walk',walked:'walk',swimming:'swim',swam:'swim',
  stairmaster:'stair',stairs:'stair',skip:'skipping',skipped:'skipping',stretch:'stretching',stretched:'stretching',stretches:'stretching',mobility:'stretching'};
/* common names that aren't in his plan, so they still get the right muscles */
const SAY_EXTRA=['Squat','Front squat','Romanian deadlift','Sumo deadlift','Overhead press','Push press','Arnold press','Pull-ups','Chin-ups','Row','Barbell row','T-bar row','Upright row',
  'Bicep curl','Preacher curl','Tricep pushdown','Skull crusher','Tricep kickback','Front raise','Rear delt fly','Chest press','Incline bench press','Decline bench press','Cable crossover','Chest fly',
  'Hip thrust','Glute bridge','Good morning','Kettlebell swing','Box jump','Wall sit','Plank','Crunches','Sit-ups','Hanging leg raise','Ab wheel','Russian twist','Cable crunch',
  'Burpees','Run','Treadmill','Incline walk','Bike','Rowing machine','Stair climber','Skipping','Swim','Walk','Stretching'];
/* short names people actually type, pointed at the right exercise */
const SAY_ALIAS={'curl':'Bicep curl','arm curl':'Bicep curl','pulldown':'Lat pulldown, wide grip','lat pulldown':'Lat pulldown, wide grip','lat':'Lat pulldown, wide grip','wide grip pulldown':'Lat pulldown, wide grip',
  'bench':'Bench press','flat bench':'Bench press','incline':'Incline dumbbell press','incline press':'Incline dumbbell press','incline bench':'Incline bench press',
  'back extension':'Hyperextensions','leg curl':'Lying hamstring curl','hamstring curl':'Lying hamstring curl','ham curl':'Lying hamstring curl','lat raise':'Lateral raise','side raise':'Lateral raise',
  'shoulder press':'Plate-loaded shoulder press','back squat':'Squat','squat':'Squat','pull up':'Pull-ups','chin up':'Chin-ups','push up':'Push-ups','dip':'Dips','hammer':'Hammer curl','preacher':'Preacher curl','skull':'Skull crusher',
  'run':'Run','jog':'Run','bike':'Bike','spin':'Bike','rowing':'Rowing machine','rower':'Rowing machine','erg':'Rowing machine','walk':'Walk','stair':'Stair climber','skipping':'Skipping','jump rope':'Skipping','swim':'Swim','stretching':'Stretching'};
const SAY_CARDIO=/^(run|treadmill|incline walk|bike|rowing machine|stair climber|skipping|swim|walk)$/i;
const SAY_TIMED=/plank|hold|hang|carry|handstand|lever|wall sit|l.?sit/;
const SAY_BJJ=/\b(bjj|jiu|jitsu|grappling|rolling|rolled|sparring|sparred|nogi|no gi|open mat|wrestling)\b/,SAY_NOTBJJ=/foam roll|ab roll|roll ?out/;

function sayWords(str,lib){
  const out=[];
  String(str||'').toLowerCase().replace(/[’']/g,'').replace(/pull ?downs?/g,'pulldown').replace(/push ?downs?/g,'pushdown').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).forEach(w=>{
    if(!w)return;
    let v=SAY_SYN[w]!=null?SAY_SYN[w]:w;
    v.split(' ').forEach(x=>{
      if(!x||SAY_FILL.has(x)||x==='x')return;
      if(SAY_KW[x]&&!(lib&&x==='hold'))return;
      if(x.length>3&&x.endsWith('s')&&!x.endsWith('ss')&&x!=='abs')x=x.slice(0,-1);
      out.push(x);
    });
  });
  return out;
}
function lev1(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  let i=0,j=0,d=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else if(a[i+1]===b[j]&&a[i]===b[j+1]){i+=2;j+=2;}else{i++;j++;}}
  return d+(a.length-i)+(b.length-j)<=1;
}
const wordEq=(a,b)=>a===b||(a.length>=5&&b.length>=5&&lev1(a,b));
/* everything it knows by name: his plan first so his names win, then what he's logged, the swaps, then common names */
function sayLib(){
  const out=[],seen=new Set();
  const add=(n,o)=>{const k=lc(n);if(!k||seen.has(k))return;seen.add(k);out.push(Object.assign({n:String(n),w:sayWords(n,true)},o||{}));};
  WKORDER.forEach(key=>progEx(key).forEach(e=>add(e.n,{e:e,wk:key})));
  gymLogs().slice().sort((a,b)=>(b.t||0)-(a.t||0)).forEach(g=>add(g.ex,{k:g.k}));
  Object.keys(ALTS).forEach(k=>ALTS[k].forEach(a=>add(a.n,{e:a})));
  SAY_EXTRA.forEach(n=>add(n));
  return out;
}
function sayFind(lib,name){const k=lc(name);return lib.find(L=>lc(L.n)===k)||null;}
function sayMatch(lib,ws){
  if(!ws.length)return null;
  const key=ws.join(' ');
  if(SAY_ALIAS[key])return sayFind(lib,SAY_ALIAS[key])||{n:SAY_ALIAS[key],w:sayWords(SAY_ALIAS[key],true)};
  let best=null,bs=0,all=false;
  lib.forEach(L=>{
    let inter=0;ws.forEach(x=>{if(L.w.some(y=>wordEq(x,y)))inter++;});
    if(!inter)return;
    let sc=inter/(ws.length+L.w.length-inter);if(inter===ws.length)sc+=.05;
    if(sc>bs+1e-9){bs=sc;best=L;all=inter===ws.length;}
  });
  return best&&(bs>=.5||all)?best:null;
}

/* split the text into exercises: one per line, comma or "then"; a bit with no name belongs to the one before */
const SAY_RX=/(\d+):(\d\d)|(\d+(?:\.\d+)?)\s*(kilos?|kgs?|pounds?|lbs?|seconds?|secs?|minutes?|mins?|hours?|hrs?|miles?|km|reps?|sets?|rounds?|s(?![a-z])|m(?![a-z])|h(?![a-z])|k(?![a-z])|mi(?![a-z]))?|([a-z][a-z\-]*)|([x×*@+])/g;
const SAY_UNIT={kilo:'kg',kilos:'kg',kg:'kg',kgs:'kg',pound:'lb',pounds:'lb',lb:'lb',lbs:'lb',second:'s',seconds:'s',sec:'s',secs:'s',s:'s',minute:'min',minutes:'min',min:'min',mins:'min',m:'m',hour:'h',hours:'h',hr:'h',hrs:'h',h:'h',mile:'mi',miles:'mi',mi:'mi',km:'km',k:'km',rep:'reps',reps:'reps',set:'sets',sets:'sets',round:'rounds',rounds:'rounds'};
function sayToks(part){
  const T=[],words=[];let m;SAY_RX.lastIndex=0;
  while((m=SAY_RX.exec(part))){
    if(m[1]!=null)T.push({t:'n',v:Number(m[1])*60+Number(m[2]),u:'s'});
    else if(m[3]!=null)T.push({t:'n',v:Number(m[3]),u:m[4]?SAY_UNIT[m[4]]:''});
    else if(m[6]!=null)T.push({t:'k',k:m[6]==='@'?'at':m[6]==='+'?'plus':'x'});
    else if(m[5]){const w=m[5].replace(/^-+|-+$/g,'');if(!w)continue;const k=SAY_KW[w];if(k)T.push({t:'k',k:k,w:w});else{T.push({t:'w',w:w});words.push(w);}}
  }
  return {T:T,words:words};
}
function sayParts(text){
  const out=[];
  String(text||'').toLowerCase().replace(/[’']/g,'').replace(/[×*]/g,' x ').replace(/\bwarm[ -]?ups?\b/g,' warmup ').replace(/\bbody ?weight\b/g,' bodyweight ')
    .replace(/\b(each|per|a) (side|leg|arm|hand|way)\b/g,' ').split(/\n|;|•|\.(?=\s|$)/).forEach(line=>{
    line.split(/,|\bthen\b|\bfollowed by\b|\bafter that\b|\band\b/).forEach((p,i)=>{p=p.trim();if(p)out.push({p:p,first:i===0});});
  });
  return out;
}
function sayGroups(text){
  const G=[],miss=[];
  sayParts(text).forEach(x=>{
    const tk=sayToks(x.p),name=tk.words.filter(w=>!SAY_FILL.has(w)&&/[a-z]{2}/.test(w));
    if(name.length){G.push({name:name.join(' '),raw:x.p,T:tk.T.filter(t=>t.t!=='w')});return;}
    const nums=tk.T.filter(t=>t.t!=='w');
    if(!nums.length)return;
    if(G.length){const g=G[G.length-1];g.T.push({t:'k',k:'sep'});g.T=g.T.concat(nums);g.raw+=', '+x.p;}
    else miss.push(x.p);
  });
  return {G:G,miss:miss};
}

/* the numbers: sets × reps, weight, time. Handles 3x10 at 60, 60kg x 8, 140 for 5, 5x5 100, 3 sets of 10, drop 45 x 10, 60s, 1:30, 5k */
function sayNums(T,ctx){
  const sp=[];let w=null,wFresh=false,drop=false,warm=false,plus=false,ss=false,pend=null,dist=0,hold=false,rounds=0;
  const kgOf=t=>t.u==='lb'?Math.round(t.v*0.4536*2)/2:t.v;
  const isW=t=>!!t&&t.t==='n'&&(t.u==='kg'||t.u==='lb');
  const isT=t=>!!t&&t.t==='n'&&(t.u==='s'||t.u==='min'||t.u==='h'||(t.u==='m'&&!(ctx.cardio&&t.v>120)));
  const secs=t=>t.u==='min'||t.u==='m'?t.v*60:t.u==='h'?t.v*3600:t.v;
  const ahead=j=>{for(;j<T.length;j++){const t=T[j];if(t.t==='k'&&t.k==='sep')return false;if(t.t==='k'&&t.k==='at')return true;if(isW(t))return true;}return false;};
  const last=()=>sp[sp.length-1];
  const add=s=>{s.drop=drop;s.warm=warm;drop=false;warm=false;wFresh=false;if(pend&&s.sets==null){s.sets=pend;pend=null;}if(s.w==null&&w!=null&&s.secs==null)s.w=w;sp.push(s);};
  for(let i=0;i<T.length;i++){
    const a=T[i],b=T[i+1],c=T[i+2],d=T[i+3],e=T[i+4];
    if(a.t==='k'){
      if(a.k==='drop')drop=true;
      else if(a.k==='warm')warm=true;
      else if(a.k==='hold')hold=true;
      else if(a.k==='plus')plus=true;
      else if(a.k==='ss')ss=true;
      else if(a.k==='bw'){w=0;wFresh=true;const L=last();if(L&&L.w==null&&L.secs==null)L.w=0;}
      else if(a.k==='at'&&b&&b.t==='n'&&!isT(b)){w=kgOf(b);wFresh=true;const L=last();if(L&&L.w==null)L.w=w;i++;}
      else if(a.k==='sep'){drop=false;warm=false;plus=false;}
      continue;
    }
    if(a.t!=='n')continue;
    if(b&&b.t==='k'&&b.k==='x'&&c&&c.t==='n'){
      let s;
      if(d&&d.t==='k'&&d.k==='x'&&e&&e.t==='n'){
        s=(isW(a)||(a.v>12&&e.v<=12&&!isW(e)))?{w:kgOf(a),reps:c.v,sets:e.v}:{sets:a.v,reps:c.v,w:kgOf(e)};
        i+=4;
      }else{
        if(plus||(a.u==='s'&&!ctx.timed&&!c.u))s={w:a.v,reps:c.v};
        else if(isT(a))s={secs:secs(a),sets:c.v};
        else if(isT(c))s=isW(a)?{w:kgOf(a),secs:secs(c)}:{sets:a.v,secs:secs(c)};
        else if(isW(a))s={w:kgOf(a),reps:c.v};
        else if(isW(c))s={reps:a.v,w:kgOf(c)};
        else if(a.u==='sets'||a.u==='rounds')s={sets:a.v,reps:c.v};
        else if(a.u==='reps')s={reps:a.v,sets:c.v};
        else if(c.u==='sets')s={reps:a.v,sets:c.v};
        else if(ahead(i+3)||w!=null||a.v<=6)s={sets:a.v,reps:c.v};
        else s={w:a.v,reps:c.v};
        i+=2;
      }
      plus=false;add(s);continue;
    }
    if(a.u==='sets'||a.u==='rounds'){
      if(a.u==='rounds')rounds+=a.v;
      if(b&&b.t==='k'&&b.k==='for'&&c&&c.t==='n'){
        if(isT(c))add({sets:a.v,secs:secs(c)});else if(isW(c))add({sets:a.v,w:kgOf(c)});else add({sets:a.v,reps:c.v});
        i+=2;continue;
      }
      if(b&&b.t==='n'&&(b.u===''||b.u==='reps')){add({sets:a.v,reps:b.v});i++;continue;}
      if(b&&isT(b)){add({sets:a.v,secs:secs(b)});i++;continue;}
      const L=last();
      if(L&&L.sets==null)L.sets=a.v;else if(a.u==='sets')pend=a.v;
      continue;
    }
    if(isW(a)){
      if(b&&b.t==='k'&&b.k==='for'&&c&&c.t==='n'&&!isT(c)){add({w:kgOf(a),reps:c.v,sets:c.u==='sets'?c.v:null});if(c.u==='sets')sp[sp.length-1].reps=null;i+=2;continue;}
      if(b&&b.t==='n'&&b.u==='reps'){add({w:kgOf(a),reps:b.v});i++;continue;}
      if(b&&isT(b)){add({w:kgOf(a),secs:secs(b)});i++;continue;}
      w=kgOf(a);wFresh=true;const L=last();if(L&&L.w==null&&L.secs==null)L.w=w;
      continue;
    }
    if(a.u==='reps'){add({reps:a.v});continue;}
    if(a.u==='s'&&!ctx.timed&&b&&b.t==='k'&&b.k==='for'&&c&&c.t==='n'&&!c.u){add({w:a.v,reps:c.v});i+=2;continue;}
    if(isT(a)){add({secs:secs(a)});continue;}
    if(a.u==='km'||a.u==='mi'||a.u==='m'){dist+=a.u==='km'?a.v:a.u==='mi'?a.v*1.609:a.v/1000;continue;}
    /* a bare number */
    if(b&&b.t==='k'&&b.k==='for'&&c&&c.t==='n'&&!isT(c)&&c.u!=='sets'){add({w:a.v,reps:c.v});i+=2;continue;}
    if(ctx.cardio){if(a.v<=300)add({secs:a.v*60});continue;}
    if(ctx.timed&&a.v<=600&&!(b&&b.t==='k'&&b.k==='x')){add({secs:a.v});continue;}
    const L=last();
    if(L&&L.reps!=null&&a.v<=30){add({w:wFresh?w:L.w,reps:a.v});continue;}
    if(L&&L.w==null&&L.secs==null&&a.v>12){L.w=a.v;w=a.v;continue;}
    if(!L&&b&&b.t==='n'&&!b.u&&a.v>b.v&&a.v>12){add({w:a.v,reps:b.v});i++;continue;}
    if(!L&&a.v<=30){add({reps:a.v});continue;}
    if(!L&&a.v>30){w=a.v;continue;}
  }
  /* his superset: a heavy set, then drop the weight and go again, so every set after the first is a drop */
  if(ss){let first=true;sp.forEach(s=>{if(s.warm)return;if(first){first=false;return;}s.drop=true;});}
  return {sp:sp,dist:Math.round(dist*100)/100,hold:hold,rounds:rounds};
}

/* one exercise from one group of words and numbers */
function sayItem(lib,g){
  const typed=g.name.charAt(0).toUpperCase()+g.name.slice(1);
  if(SAY_BJJ.test(g.raw)&&!SAY_NOTBJJ.test(g.raw)){
    const r=sayNums(g.T,{timed:true,cardio:true}),mins=r.sp.reduce((a,s)=>a+(s.secs||0),0)/60;
    const t=/no ?gi|nogi/.test(g.raw)?'nogi':/open mat/.test(g.raw)?'open':/\bcomp/.test(g.raw)?'comp':'gi';
    return {ok:true,bjj:{t:t,min:Math.round(mins)||60,rounds:r.rounds},n:'BJJ',typed:typed,mus:{p:[],s:[]}};
  }
  const ws=sayWords(g.name);
  let L=sayMatch(lib,ws);
  const nm=L?L.n:typed;
  const cardio=SAY_CARDIO.test(nm),hold=g.T.some(t=>t.t==='k'&&t.k==='hold');
  const kind0=L&&L.e?L.e.k:(L&&L.k)||'';
  const timed=hold||cardio||kind0==='t'||kind0==='wt'||SAY_TIMED.test(lc(nm));
  const r=sayNums(g.T,{timed:timed,cardio:cardio});
  const real=r.sp.filter(s=>!s.warm);
  const isTime=real.length>0&&real.every(s=>s.secs!=null&&s.reps==null);
  /* "hyperextensions" with a time is the daily hold */
  if(L&&(hold||isTime)&&!/hold/.test(lc(L.n))){const H=sayFind(lib,L.n.replace(/s$/,'')+' hold');if(H)L=H;}
  const name=L?L.n:typed,e=L&&L.e?L.e:null;
  let k;
  if(isTime||(cardio&&!real.some(s=>s.reps!=null)))k=real.some(s=>s.w>0)?'wt':'t';
  else if(real.some(s=>s.w!=null))k='w';
  else k='b';
  const sets=[];
  real.forEach(s=>{
    const n=Math.max(1,Math.min(20,Math.round(s.sets||1)));
    for(let j=0;j<n&&sets.length<30;j++){
      if(k==='t'){const o={s:Math.round(s.secs||0)};if(r.dist&&!j&&!sets.length)o.km=r.dist;sets.push(o);}
      else if(k==='wt')sets.push({w:s.w||0,s:Math.round(s.secs||0)});
      else if(k==='w'){const o={w:Math.max(0,Number(s.w)||0),r:Math.round(s.reps||0)};if(s.drop)o.dr=true;sets.push(o);}
      else sets.push({r:Math.round(s.reps||0)});
    }
  });
  if(k==='t'&&!sets.length&&r.dist)sets.push({s:0,km:r.dist});
  const bad=sets.find(s=>(s.r!=null&&(s.r<1||s.r>100))||(s.w!=null&&s.w>500)||(s.s!=null&&s.s>36000&&!s.km));
  const mus=musclesFor(name,L&&L.wk);
  return {ok:sets.length>0&&!bad,n:name,typed:typed,known:!!L,e:e,wk:L&&L.wk,k:k,sets:sets,mus:mus,warm:r.sp.length>real.length,nosets:!sets.length,bad:!!bad,
    noW:k==='b'&&e&&e.k==='w'};
}
function sayRead(text){
  const lib=sayLib(),gr=sayGroups(text);
  return {items:gr.G.map(g=>sayItem(lib,g)),miss:gr.miss};
}

/* no ego: big jumps get flagged, reps before weight gets praised */
function sayChecks(it,dk){
  const out=[];
  if(it.bjj||!it.ok||it.k!=='w')return out;
  const hv=it.sets.filter(s=>!s.dr);if(!hv.length)return out;
  const top=hv.reduce((a,s)=>(s.w>a.w||(s.w===a.w&&s.r>a.r))?s:a,hv[0]);
  const lst=lastFor(it.n,dk);
  if(!lst)out.push(['new','First time logged.']);
  else if((lst.k||'w')==='w'){
    const lh=(lst.sets||[]).filter(s=>!s.dr),lw=lh.length?Math.max.apply(null,lh.map(s=>Number(s.w)||0)):0;
    const lr=lh.filter(s=>(Number(s.w)||0)===lw).reduce((a,s)=>Math.max(a,Number(s.r)||0),0);
    if(lw>0&&top.w>lw*1.1&&top.w-lw>=5)out.push(['warn','Up '+wfmt(top.w-lw)+' kg on last time. Keep it only if every rep was clean.']);
    else if(top.w>lw)out.push(['good','Up '+wfmt(top.w-lw)+' kg on last time.']);
    else if(top.w===lw&&top.r>lr)out.push(['good',plural(top.r-lr,'more rep')+' than last time.']);
    else if(top.w<lw)out.push(['info','Lighter than last time, '+wfmt(lw)+' kg.']);
  }
  const e=it.e,plan=e&&!isDrop(e)&&e.k==='w';
  const hi=plan?repTop(e):8,lo=plan?lowReps(e):5,inc=(e&&e.inc)||2.5;
  const every=hv.every(s=>s.r>=hi);
  if(hi&&every&&top.w>0&&!out.some(x=>x[0]==='warn'))out.push(['good',(hv.length>1?'Every set hit '+hi:top.r+' reps')+'. Add '+wfmt(inc)+' kg next time.']);
  else if(top.r>0&&top.r<Math.min(lo,5)&&!plan)out.push(['warn','Only '+top.r+' reps. Next time go a little lighter and get 6 clean ones.']);
  return out;
}

function sayDay(){return dkey(addDays(rDate(),SAY.day));}
function sayOut(){
  const r=sayRead(SAY.text),dk=sayDay(),ok=r.items.filter(x=>x.ok);
  if(!r.items.length&&!r.miss.length)return '<p class="foot say-empty">Put each exercise on its own line. The muscles it worked show up here.</p>';
  const mark={};
  ok.forEach(it=>it.mus.s.forEach(m=>{if(!mark[m])mark[m]='sec';}));
  ok.forEach(it=>it.mus.p.forEach(m=>{mark[m]='pri';}));
  const pri=Object.keys(MUS).filter(m=>mark[m]==='pri'),sec2=Object.keys(MUS).filter(m=>mark[m]==='sec');
  const names=a=>a.map(m=>MUS[m].n).join(', ');
  const bj=ok.some(x=>x.bjj);
  const map=(pri.length||sec2.length)?'<div class="card"><div class="mapwrap">'+
      '<div>'+bodySVG('front',{},{mark:mark})+'<div class="cap">Front</div></div><div>'+bodySVG('back',{},{mark:mark})+'<div class="cap">Back</div></div></div>'+
      '<div class="say-mus"><p><i class="k-pri"></i><span><b>Main</b> '+esc(names(pri))+'</span></p>'+(sec2.length?'<p><i class="k-sec"></i><span><b>Helping</b> '+esc(names(sec2))+'</span></p>':'')+'</div></div>'
    :(bj?'<p class="foot">BJJ works everything, so it lights up the whole map on the Gym page.</p>':'');
  const rows=r.items.map(it=>{
    const notes=sayChecks(it,dk);
    let sub;
    if(it.bjj)sub=(BJJT.find(x=>x[0]===it.bjj.t)||['','BJJ'])[1]+', '+dur(it.bjj.min)+(it.bjj.rounds?', '+plural(it.bjj.rounds,'round'):'')+'. Goes in your BJJ log.';
    else if(it.nosets)sub='Add the sets, like 3 x 10 at 60.';
    else if(it.bad)sub='Those numbers look off. Check the reps and weight.';
    else sub=lastSummary({k:it.k,sets:it.sets})+'.';
    const mus=it.bjj?'':(it.mus.p.length?names(it.mus.p):'Not sure which muscles');
    const extra=[];
    if(it.noW)extra.push(['info','No weight, so it’s saved as reps. Add one like “at 60”.']);
    if(it.warm)extra.push(['info','Warm-up left out.']);
    return '<div class="row say-row'+(it.ok?'':' off')+'">'+icon(it.bjj?'belt':(it.ok?'check':'x'),it.bjj?'var(--blue)':(it.ok?'var(--gym)':'var(--label3)'))+
      '<span class="rt"><b>'+esc(it.n)+'</b><small>'+esc(sub)+'</small>'+(mus?'<small class="say-m">'+esc(mus)+'</small>':'')+
      notes.concat(extra).map(x=>'<small class="say-n '+x[0]+'">'+esc(x[1])+'</small>').join('')+'</span></div>';
  }).join('');
  return (map?sec('Muscles worked',map):'')+
    sec('Exercises','<div class="card list say-list">'+rows+'</div>'+(r.miss.length?'<p class="foot">Couldn’t tell which exercise this was for: '+esc(r.miss.join(', '))+'. Put the name first.</p>':''),meta(plural(ok.length,'exercise')))+
    '<button class="btn go" type="button" data-act="say-save" style="--c:var(--gym)"'+(ok.length?'':' disabled')+'>'+IC.check+'Save workout</button>';
}
function sayGrow(t){if(!t)return;t.style.height='auto';t.style.height=Math.max(132,t.scrollHeight+2)+'px';}
const SAY_HELP=[['Weight × reps','Bench 80 x 6'],['Sets × reps at a weight','Rows 3 x 10 at 50'],['A drop set','Pulldown 60 x 8, drop 45 x 10'],['Bodyweight','Pull-ups 12, 10, 8'],['A hold','Hyperextension hold 75 sec'],['Cardio or BJJ','Run 5k in 28 min. BJJ 90 min']];
PAGES.push({re:/^gym\/say$/,title:()=>'Describe a workout',parent:'gym',render:()=>
  lt('Describe a workout','Type it like a text, one exercise per line.')+
  '<div class="card say-in"><textarea id="say-in" class="say-t" rows="'+Math.max(5,String(SAY.text).split('\n').length+1)+'" placeholder="Deadlift 140 x 5, 3 sets&#10;Lat pulldown 60 x 8, drop 45 x 10&#10;Pull-ups 12, 10, 8&#10;Hyperextension hold 75 sec" aria-label="What you did" autocomplete="off" autocapitalize="sentences">'+esc(SAY.text)+'</textarea>'+
    '<div class="segc" role="group" aria-label="Day"><button type="button" data-act="say-day" data-d="0" aria-pressed="'+(SAY.day===0)+'">Today</button><button type="button" data-act="say-day" data-d="-1" aria-pressed="'+(SAY.day===-1)+'">Yesterday</button></div></div>'+
  '<div id="say-out" class="stack" style="gap:30px">'+sayOut()+'</div>'+
  sec('How to write it','<div class="card list say-help">'+SAY_HELP.map(h=>'<div class="row"><span class="rt"><b>'+esc(h[1])+'</b><small>'+esc(h[0])+'</small></span></div>').join('')+'</div><p class="foot">Kilos unless you type lbs. One exercise per line, or split them with commas.</p>')
});
function sayRefresh(){const o=$('#say-out');if(o)o.innerHTML=sayOut();}
document.addEventListener('input',e=>{
  if(e.target.id!=='say-in')return;
  SAY.text=e.target.value;S.set('dr:say',SAY.text);sayGrow(e.target);
  clearTimeout(sayT);sayT=setTimeout(sayRefresh,220);
});
ACTS['say-day']=el=>{SAY.day=Number(el.dataset.d)===-1?-1:0;$$('[data-act="say-day"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));sayRefresh();};
ACTS['say-save']=()=>{
  clearTimeout(sayT);
  const r=sayRead(SAY.text),dk=sayDay(),items=r.items.filter(x=>x.ok);
  if(!items.length){toast('Type what you did first.');return;}
  const logs=gymLogs(),bj=bjjLogs(),ids=[],bids=[];let t=Date.now();
  items.forEach(it=>{
    if(it.bjj){const b={id:uid(),d:dk,t:it.bjj.t,min:it.bjj.min,rounds:it.bjj.rounds||0,note:''};bj.push(b);bids.push(b.id);return;}
    const g={id:uid(),d:dk,ex:it.n,k:it.k,sets:it.sets,t:t++,src:'say'};if(it.wk)g.wk=it.wk;
    logs.push(g);ids.push(g.id);
  });
  S.set('dr:gym',logs);if(bids.length)S.set('dr:bjj',bj);
  const was=SAY.text;SAY.text='';S.del('dr:say');
  haptic();renderAll();back();
  toast('Saved '+plural(items.length,'exercise'),()=>{S.set('dr:gym',gymLogs().filter(x=>ids.indexOf(x.id)<0));S.set('dr:bjj',bjjLogs().filter(x=>bids.indexOf(x.id)<0));SAY.text=was;S.set('dr:say',was);});
};
/* the way he lifts, on the Gym page */
const LIFT_RULES=[['One heavy set','Warm up, then one heavy set of about 6. Drop the weight and go again.'],['Reps before weight','Get 8 clean reps, then add 2.5 kg next time.'],['Leave one in the tank','Stop a rep or two before you fail. No grinding, no swinging.'],['Slow on the way down','Two or three seconds down, full range, every rep.'],['Form decides','If your form changes, the weight is too heavy.']];
function liftRulesSec(){return sec('How you lift','<div class="card list rules">'+LIFT_RULES.map(r=>'<div class="row">'+icon('check','var(--gym)')+'<span class="rt"><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small></span></div>').join('')+'</div><p class="foot">No ego lifting. The log flags big jumps from last time.</p>');}
function sayCard(){
  const has=String(SAY.text||'').trim();
  return '<a class="card row saycard" href="#gym/say">'+icon('pen','var(--gym)')+'<span class="rt"><b>'+(has?'Finish your workout note':'Describe a workout')+'</b><small>'+(has?'You started typing one. Tap to save it.':'Type what you did, like a text. See the muscles it worked.')+'</small></span>'+IC.chev+'</a>';
}
