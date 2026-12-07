/* ---------- Yoga: guided flows that move on by themselves. Built around his back: no straight-leg folds, no forcing the neck. ---------- */
const FLOWS=[
  {id:'morning',name:'Morning flow',sub:'Wake up your spine and hips before work.',c:'var(--yoga)',auto:true,moves:[
    {n:'Easy breathing',d:'30 sec',h:'Kneel or sit tall. Slow breaths in through your nose, long breaths out.',s:[{t:30}]},
    {n:'Cat-cow',d:'60 sec',h:'On all fours. Breathe in and arch, breathe out and round. Slow.',s:[{t:60}]},
    {n:'Thread the needle',d:'30 sec each side',h:'Slide one arm under and rest that shoulder down. Breathe into your upper back.',s:[{t:30,l:'Right arm under'},{t:30,l:'Left arm under'}]},
    {n:'Low lunge',d:'40 sec each side',h:'Back knee down on something soft. Tuck your hips under and lift your chest. Feel the front of the back hip.',s:[{t:40,l:'Right foot forward'},{t:40,l:'Left foot forward'}]},
    {n:'Down dog, knees bent',d:'40 sec',h:'Hands wide, hips up and back. Keep your knees bent so the backs of your legs stay easy.',s:[{t:40}]},
    {n:'Sphinx',d:'45 sec',h:'Lie on your front, forearms down, elbows under your shoulders. Let your lower back gently arch.',s:[{t:45}]},
    {n:'Child’s pose',d:'45 sec',h:'Knees wide, sit back towards your heels, arms long. Breathe into your back.',s:[{t:45}]},
    {n:'Warrior II',d:'30 sec each side',h:'Feet wide, front knee bent over the ankle, arms out long. Look past your front hand.',s:[{t:30,l:'Right knee bent'},{t:30,l:'Left knee bent'}]},
    {n:'Tree pose',d:'30 sec each side',h:'Foot on your calf or inner thigh, never the knee. Hands at your chest. Hold a wall if you wobble.',s:[{t:30,l:'Stand on your left leg'},{t:30,l:'Stand on your right leg'}]},
    {n:'Stand tall',d:'30 sec',h:'Feet hip width, shoulders down, three slow breaths. You’re done.',s:[{t:30}]}
  ]},
  {id:'wind',name:'Wind-down',sub:'Slow everything down before bed.',c:'var(--indigo)',auto:true,moves:[
    {n:'Child’s pose',d:'60 sec',h:'Knees wide, arms long, forehead down. Long slow breaths out.',s:[{t:60}]},
    {n:'Cat-cow, slow',d:'60 sec',h:'Half speed. Breathe in to arch, out to round.',s:[{t:60}]},
    {n:'Sphinx',d:'60 sec',h:'Forearms down, chest gently lifted. Let your belly soften.',s:[{t:60}]},
    {n:'Figure-4 on your back',d:'45 sec each side',h:'On your back, ankle over the other knee, pull the thigh in gently.',s:[{t:45,l:'Right ankle over'},{t:45,l:'Left ankle over'}]},
    {n:'Knees to chest',d:'45 sec',h:'Hug both knees in and rock gently side to side. Stop if it pulls down your leg.',s:[{t:45}]},
    {n:'Lying twist, knees bent',d:'45 sec each side',h:'Arms out wide, let both knees fall to one side. Keep both shoulders down.',s:[{t:45,l:'Knees to the right'},{t:45,l:'Knees to the left'}]},
    {n:'Knees together rest',d:'90 sec',h:'Feet flat and wide, let your knees fall in to rest on each other. Breathe out longer than you breathe in.',s:[{t:90}]},
    {n:'Lie still',d:'2 min',h:'Legs long or knees bent, whichever feels best. Eyes closed. Let your body get heavy.',s:[{t:120}]}
  ]},
  {id:'hips',name:'Hips and lower back',sub:'Open your hips and build a stronger back.',c:'var(--pink)',auto:true,moves:[
    {n:'Cat-cow',d:'45 sec',h:'On all fours. Breathe in and arch, breathe out and round.',s:[{t:45}]},
    {n:'Bird dog hold',d:'30 sec each side',h:'On all fours, reach one arm forward and the opposite leg back. Keep your hips level.',s:[{t:30,l:'Right arm, left leg'},{t:30,l:'Left arm, right leg'}]},
    {n:'Low lunge',d:'45 sec each side',h:'Back knee down. Tuck your hips under and lift your chest.',s:[{t:45,l:'Right foot forward'},{t:45,l:'Left foot forward'}]},
    {n:'Lizard',d:'40 sec each side',h:'From low lunge, both hands inside your front foot. Back knee down. Stay up on your hands.',s:[{t:40,l:'Right foot forward'},{t:40,l:'Left foot forward'}]},
    {n:'90/90 hold',d:'45 sec each side',h:'Both knees bent at 90. Sit tall and lean over the front shin a little.',s:[{t:45,l:'Right leg in front'},{t:45,l:'Left leg in front'}]},
    {n:'Figure-4 on your back',d:'45 sec each side',h:'On your back, ankle over the other knee, pull the thigh in gently.',s:[{t:45,l:'Right ankle over'},{t:45,l:'Left ankle over'}]},
    {n:'Frog, shallow',d:'45 sec',h:'Knees wide on all fours, rock back a few inches. Stop well before it bites.',s:[{t:45}]},
    {n:'Bridge hold',d:'2 × 30 sec',h:'On your back, feet flat, lift your hips and squeeze your glutes. Ribs down.',s:[{t:30,l:'Hold 1 of 2'},{t:30,l:'Hold 2 of 2'}],g:10},
    {n:'Child’s pose',d:'60 sec',h:'Knees wide, arms long. Let your lower back relax.',s:[{t:60}]}
  ]},
  {id:'neck',name:'Neck and shoulders',sub:'Undo BJJ and a day of driving.',c:'var(--teal)',auto:true,moves:[
    {n:'Shoulder rolls',d:'30 sec',h:'Big slow circles backwards. Let your arms hang.',s:[{t:30}]},
    {n:'Ear to shoulder',d:'30 sec each side',h:'Sit tall and let your head tilt sideways. No pulling, and don’t drop your chin to your chest.',s:[{t:30,l:'Right ear down'},{t:30,l:'Left ear down'}]},
    {n:'Eagle arms',d:'30 sec each side',h:'Cross one arm under the other and wrap them. Lift your elbows a little.',s:[{t:30,l:'Right arm under'},{t:30,l:'Left arm under'}]},
    {n:'Thread the needle',d:'40 sec each side',h:'Slide one arm under and rest that shoulder down. Breathe into your upper back.',s:[{t:40,l:'Right arm under'},{t:40,l:'Left arm under'}]},
    {n:'Puppy pose',d:'45 sec',h:'From all fours, walk your hands forward and let your chest sink. Hips stay over your knees.',s:[{t:45}]},
    {n:'Sphinx',d:'45 sec',h:'Forearms down, chest gently lifted. Shoulders away from your ears.',s:[{t:45}]},
    {n:'Open book',d:'40 sec each side',h:'On your side, knees bent and together. Open your top arm across and breathe out.',s:[{t:40,l:'Lying on your left'},{t:40,l:'Lying on your right'}]},
    {n:'Hands behind your back',d:'30 sec',h:'Stand and clasp your hands behind you, or hold a towel. Squeeze your shoulder blades and lift your chest.',s:[{t:30}]},
    {n:'Child’s pose',d:'45 sec',h:'Knees wide, arms long, forehead down.',s:[{t:45}]}
  ]}
];
const FLOW=id=>FLOWS.find(f=>f.id===id)||null;
function pickFlow(){const ph=dayPhase();return FLOW(ph==='morning'?'morning':(ph==='evening'||ph==='late')?'wind':'hips');}
function flowCard(f){
  return '<button class="fcard" type="button" data-act="open-flow" data-id="'+f.id+'" data-zoom="f-'+f.id+'" style="--c:'+f.c+'">'+icon('yoga',f.c)+'<b>'+f.name+'</b><small>'+routineMins(f)+' min, '+f.moves.length+' poses</small></button>';
}
RENDER.push(function renderYoga(){
  const f=pickFlow(),st=mindStats('yoga');
  const ph=dayPhase();
  const why=ph==='morning'?'Good for this morning':(ph==='evening'||ph==='late')?'Good for tonight':'Good for today';
  $('#v-yoga').innerHTML=
    lt('Yoga',st.n?plural(st.mins,'minute')+' this week':'Pick a flow and press start. It talks you through it.')+
    '<div class="feat" data-zoom="f-'+f.id+'" data-act="open-flow" data-id="'+f.id+'" style="--c:'+f.c+';cursor:pointer"><span class="ficon">'+IC.yoga+'</span><span class="lbl">'+why+'</span><h2>'+f.name+'</h2><p>'+routineMins(f)+' min, '+f.moves.length+' poses. '+f.sub+'</p>'+
      '<div class="acts"><button class="btn go" type="button" data-act="open-routine" data-r="'+f.id+'" style="--c:'+f.c+'">'+IC.play+'Start</button><button class="btn tinted" type="button" data-act="open-flow" data-id="'+f.id+'">See poses</button></div></div>'+
    builderSec()+
    sec('Flows','<div class="fgrid">'+FLOWS.filter(x=>x!==f).map(flowCard).join('')+'</div>')+
    sec('Stretch routines','<div class="fgrid">'+['A','B'].map(k=>{const r=ROUTINES[k];return '<button class="fcard" type="button" data-act="open-routine" data-r="'+k+'" style="--c:'+r.c+'">'+icon('stretch',r.c)+'<b>'+r.name+'</b><small>'+r.moves.length+' moves, about '+routineMins(r)+' min</small><span class="pill">'+IC.play+'Start</span></button>';}).join('')+'</div>'+
      '<p class="foot">The back stretch is in your morning routine too.</p>')+
    sec('This week','<div class="stats3"><div><b>'+st.mins+'</b><span>minutes</span></div><div><b>'+st.n+'</b><span>'+(st.n===1?'session':'sessions')+'</span></div><div><b>'+st.streak+'</b><span>day streak</span></div></div>')+
    rulesFoot();
});
ACTS['open-flow']=el=>{const id=el.dataset.id;const z=document.querySelector('[data-zoom="f-'+id+'"]');go('yoga/f/'+id,z?'zoom':'push',z);};
PAGES.push({re:/^yoga\/f\/(\w+)$/,title:m=>(FLOW(m[1])||{name:'Flow'}).name,parent:'yoga',render:m=>{
  const f=FLOW(m[1]);if(!f)return '<p class="empty">That flow isn’t here any more.</p>';
  return '<div class="phead zoom-target" style="--c:'+f.c+'"><span class="lbl">Yoga flow</span><h1>'+f.name+'</h1><p>'+routineMins(f)+' min, '+f.moves.length+' poses. '+f.sub+'</p>'+
      '<button class="btn go" type="button" data-act="open-routine" data-r="'+f.id+'" style="--c:'+f.c+'">'+IC.play+'Start flow</button></div>'+
    sec('Poses','<div class="card list nums">'+f.moves.map((x,i)=>'<div class="row"><span class="idx">'+(i+1)+'</span><span class="rt"><b>'+x.n+'</b><small>'+x.d+'</small></span></div>').join('')+'</div>'+
      '<p class="foot">It moves on by itself, with 6 seconds to get into each pose. Tap Pause any time.</p>')+
    rulesFoot();
}});
