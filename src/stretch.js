/* ---------- build your own stretch: pick body parts, get a guided routine. Nothing straight-leg, nothing forcing the neck. ---------- */
const PARTS=[['neck','Neck'],['shoulders','Shoulders'],['chest','Chest'],['upper','Upper back'],['lower','Lower back'],['hips','Hips'],['glutes','Glutes'],['quads','Quads'],['calves','Calves'],['wrists','Wrists'],['feet','Feet and ankles']];
const POS_ORDER=['stand','seat','kneel','prone','side','supine','rest'];
const POSES=[
  {id:'ear',n:'Ear to shoulder',h:'Sit tall and let your head tilt sideways. No pulling, chin stays level.',t:30,sd:1,p:['neck'],pos:'seat'},
  {id:'chin',n:'Chin tucks',h:'Sit tall and slide your chin straight back, like making a double chin. Hold 3 seconds, repeat slowly.',t:40,p:['neck'],pos:'seat'},
  {id:'look',n:'Look over your shoulder',h:'Turn your head slowly to look behind you. Shoulders stay still.',t:25,sd:1,p:['neck'],pos:'seat'},
  {id:'trap',n:'Upper trap release',h:'Sit on one hand, tilt your ear the other way and let it hang. Don’t pull.',t:30,sd:1,p:['neck','shoulders'],pos:'seat'},
  {id:'cross',n:'Cross-body arm',h:'Pull one arm across your chest with the other hand. Keep the shoulder down.',t:30,sd:1,p:['shoulders'],pos:'stand'},
  {id:'towel',n:'Towel behind your back',h:'Hold a towel behind you, one hand high, one low. Top hand gently pulls the bottom arm up your back.',t:30,sd:1,p:['shoulders'],pos:'stand'},
  {id:'door',n:'Doorway chest stretch',h:'Forearm on a door frame at shoulder height. Step through gently.',t:30,sd:1,p:['chest','shoulders'],pos:'stand'},
  {id:'clasp',n:'Hands behind your back',h:'Clasp your hands behind you, or hold a towel. Squeeze your shoulder blades and lift your chest.',t:30,p:['chest','shoulders'],pos:'stand'},
  {id:'calf',n:'Wall calf stretch',h:'Hands on a wall, one foot back, heel down, back knee straight.',t:30,sd:1,p:['calves'],pos:'stand'},
  {id:'calfb',n:'Bent-knee calf stretch',h:'Same as the wall stretch, but bend the back knee. You’ll feel it lower down.',t:30,sd:1,p:['calves','feet'],pos:'stand'},
  {id:'squat',n:'Deep squat hold',h:'Hold a door frame, heels down or on a book, chest up.',t:30,p:['hips','calves'],pos:'stand'},
  {id:'fore',n:'Forearm stretch',h:'Arm out straight, palm up. Gently pull your fingers back, then palm down and pull the back of your hand.',t:25,sd:1,p:['wrists'],pos:'stand'},
  {id:'eagle',n:'Eagle arms',h:'Cross one arm under the other and wrap them. Lift your elbows a little.',t:30,sd:1,p:['shoulders','upper'],pos:'seat'},
  {id:'ninety',n:'90/90 hold',h:'Both knees bent at 90. Sit tall and lean over the front shin a little.',t:40,sd:1,p:['hips','glutes'],pos:'seat'},
  {id:'fly',n:'Butterfly',h:'Soles of your feet together. Sit tall on a cushion and let your knees drop.',t:45,p:['hips'],pos:'seat'},
  {id:'wcirc',n:'Wrist circles',h:'Slow circles both ways, then open and close your hands.',t:30,p:['wrists'],pos:'seat'},
  {id:'pray',n:'Prayer stretch',h:'Palms together at your chest. Lower your hands until you feel your forearms.',t:30,p:['wrists'],pos:'seat'},
  {id:'rpray',n:'Reverse prayer',h:'Backs of your hands together, fingers pointing down. Gentle.',t:25,p:['wrists'],pos:'seat'},
  {id:'ankle',n:'Ankle circles',h:'Slow circles each way. Stay in a pain-free range.',t:30,sd:1,p:['feet'],pos:'seat'},
  {id:'arch',n:'Arch roll',h:'Roll a ball under your foot with gentle pressure. Keep off the sore toe.',t:40,sd:1,p:['feet'],pos:'seat'},
  {id:'catcow',n:'Cat-cow',h:'On all fours. Breathe in and arch, breathe out and round. Slow.',t:45,p:['upper','lower'],pos:'kneel'},
  {id:'thread',n:'Thread the needle',h:'Slide one arm under and rest that shoulder down. Breathe into your upper back.',t:35,sd:1,p:['upper','shoulders'],pos:'kneel'},
  {id:'puppy',n:'Puppy pose',h:'From all fours, walk your hands forward and let your chest sink. Hips stay over your knees.',t:45,p:['shoulders','chest','upper'],pos:'kneel'},
  {id:'child',n:'Child’s pose',h:'Knees wide, sit back towards your heels, arms long.',t:45,p:['lower','upper','hips'],pos:'kneel'},
  {id:'childs',n:'Child’s pose, side reach',h:'From child’s pose, walk both hands over to one side. Feel it down your side.',t:30,sd:1,p:['upper','lower'],pos:'kneel'},
  {id:'bird',n:'Bird dog hold',h:'Reach one arm forward and the opposite leg back. Hips stay level.',t:25,sd:1,p:['lower','glutes'],pos:'kneel'},
  {id:'lunge',n:'Low lunge',h:'Back knee down on something soft. Tuck your hips under and lift your chest.',t:40,sd:1,p:['hips','quads'],pos:'kneel'},
  {id:'lizard',n:'Lizard',h:'From low lunge, both hands inside your front foot. Back knee down. Stay up on your hands.',t:35,sd:1,p:['hips','glutes'],pos:'kneel'},
  {id:'frog',n:'Frog, shallow',h:'Knees wide on all fours, rock back a few inches. Stop well before it bites.',t:40,p:['hips'],pos:'kneel'},
  {id:'couch',n:'Couch stretch',h:'Back foot up on the sofa, kneel on the other leg. Squeeze the back glute, ribs down.',t:40,sd:1,p:['quads','hips'],pos:'kneel'},
  {id:'ddog',n:'Down dog, knees bent',h:'Hands wide, hips up and back. Pedal your heels down one at a time, knees bent.',t:40,p:['calves','shoulders'],pos:'kneel'},
  {id:'sphinx',n:'Sphinx',h:'Lie on your front, forearms down, elbows under your shoulders. Let your lower back gently arch.',t:45,p:['lower','chest'],pos:'prone'},
  {id:'book',n:'Open book',h:'On your side, knees bent and together. Open your top arm across and breathe out.',t:35,sd:1,p:['upper','chest'],pos:'side'},
  {id:'squad',n:'Side-lying quad stretch',h:'Lie on your side, hold your top ankle and draw the heel towards your bum.',t:35,sd:1,p:['quads'],pos:'side'},
  {id:'tilt',n:'Pelvic tilts',h:'On your back, knees bent. Slowly flatten then gently arch your lower back.',t:40,p:['lower'],pos:'supine'},
  {id:'fig4',n:'Figure-4 on your back',h:'On your back, ankle over the other knee, pull the thigh in gently.',t:40,sd:1,p:['glutes','hips','lower'],pos:'supine'},
  {id:'twist',n:'Lying twist, knees bent',h:'Arms out wide, let both knees fall to one side. Keep both shoulders down.',t:40,sd:1,p:['lower','glutes','chest'],pos:'supine'},
  {id:'k2c',n:'Knees to chest',h:'Hug both knees in and rock gently. Stop if it pulls down your leg.',t:40,p:['lower','glutes'],pos:'supine'},
  {id:'bridge',n:'Bridge hold',h:'On your back, feet flat, lift your hips and squeeze your glutes. Ribs down.',t:30,p:['glutes','lower'],pos:'supine'}
];
const REST_POSE={n:'Lie still',d:'60 sec',h:'Knees bent or legs long, whichever feels best. Slow breaths out.',s:[{t:60}]};
function poseSecs(p){return (p.sd?2:1)*p.t+(p.sd?5:0)+MOVE_GAP;}
function buildStretch(parts,mins){
  const target=mins*60-(mins>=10?66:0),pool=POSES.filter(p=>p.p.some(x=>parts.indexOf(x)>-1));
  const byPart=parts.map(pt=>pool.filter(p=>p.p.indexOf(pt)>-1));
  const used=new Set(),chosen=[];let total=0,guard=0;
  while(total<target&&used.size<pool.length&&guard<30){
    guard++;
    for(let i=0;i<byPart.length&&total<target;i++){const p=byPart[i].find(x=>!used.has(x.id));if(!p)continue;used.add(p.id);chosen.push(p);total+=poseSecs(p);}
  }
  chosen.sort((a,b)=>POS_ORDER.indexOf(a.pos)-POS_ORDER.indexOf(b.pos));
  const moves=chosen.map(p=>({n:p.n,d:p.sd?p.t+' sec each side':p.t+' sec',h:p.h,s:p.sd?[{t:p.t,l:'Right side'},{t:p.t,l:'Left side'}]:[{t:p.t}]}));
  if(mins>=10&&moves.length)moves.push(REST_POSE);
  const names=parts.map(x=>(PARTS.find(y=>y[0]===x)||['',''])[1]);
  return {id:'custom',name:'Your stretch',sub:names.join(', '),c:'var(--yoga)',auto:true,moves:moves};
}
function bsel(){const v=S.get('dr:bsel',null);const o=(v&&typeof v==='object')?v:{};const parts=Array.isArray(o.parts)?o.parts.filter(x=>PARTS.some(y=>y[0]===x)):['lower','hips'];return {parts:parts,mins:[5,10,15].indexOf(o.mins)>-1?o.mins:10};}
function builderInner(){
  const b=bsel(),r=b.parts.length?buildStretch(b.parts,b.mins):null;
  return '<div class="chips wrap" role="group" aria-label="Body parts">'+PARTS.map(x=>'<button type="button" class="chip" data-act="bp" data-p="'+x[0]+'" aria-pressed="'+(b.parts.indexOf(x[0])>-1)+'">'+x[1]+'</button>').join('')+'</div>'+
    '<div class="segc" role="group" aria-label="How long">'+[5,10,15].map(m=>'<button type="button" data-act="bmins" data-m="'+m+'" aria-pressed="'+(m===b.mins)+'">'+m+' min</button>').join('')+'</div>'+
    '<button class="btn go" type="button" data-act="build-start" style="--c:var(--yoga)"'+(r&&r.moves.length?'':' disabled')+'>'+IC.play+(r&&r.moves.length?'Start: '+r.moves.length+' poses, about '+routineMins(r)+' min':'Pick at least one body part')+'</button>';
}
function builderSec(){return sec('Build your own','<div class="card pad stack" id="builder">'+builderInner()+'</div><p class="foot">Pick what feels tight. It mixes the right poses and talks you through them.</p>');}
function refreshBuilder(){const el=$('#builder');if(el)el.innerHTML=builderInner();}
ACTS.bp=el=>{const b=bsel(),p=el.dataset.p,i=b.parts.indexOf(p);if(i>-1)b.parts.splice(i,1);else b.parts.push(p);S.set('dr:bsel',b);refreshBuilder();};
ACTS.bmins=el=>{const b=bsel();b.mins=Number(el.dataset.m);S.set('dr:bsel',b);refreshBuilder();};
ACTS['build-start']=el=>{const b=bsel();if(!b.parts.length)return;const r=buildStretch(b.parts,b.mins);if(!r.moves.length)return;openPlayer(r,el);};
