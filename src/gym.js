/* ---------- Gym: his seven-day split, logged the right way for each exercise ---------- */
/* k: 'w' weight × reps, 'b' reps only, 't' timed hold, 'wt' weight + time. sides: holds done per side. */
/* the daily back-saver: one hyperextension hold, as long as you can */
const HOLD={n:'Hyperextension hold',k:'t',sets:1,secs:60,max:1,rest:0,cue:'Hold at the top in a straight line for as long as you can. Squeeze your glutes.'};
/* everything after the main lift: a warm-up set, one heavy set for about 6, then drop the weight and go again */
const D=(n,cue,o)=>Object.assign({n:n,k:'w',mode:'drop',sets:1,reps:'6–8',rest:90,cue:cue},o||{});
const WORKOUTS={
  back:{n:'Back',ex:[
    {n:'Deadlift',k:'w',sets:3,reps:'5',rest:180,cue:'Bent knees, bar close, brace hard. Stop the set if anything runs down your leg.'},
    D('Lat pulldown, wide grip','Wide MAG grip. Chest up, pull to your upper chest, slow on the way up.'),
    D('Straight-arm pulldown','Arms long, soft elbows. Sweep the bar down to your thighs.'),
    D('Chest-supported row','Chest on the pad so your lower back stays out of it. Squeeze your shoulder blades.'),
    D('Seated cable row','Sit tall and don’t rock. Pull to your belly button.'),
    HOLD
  ]},
  chest:{n:'Chest',ex:[
    {n:'Incline dumbbell press',k:'w',sets:3,reps:'6–8',rest:150,cue:'Bench at 30 degrees. Lower to your upper chest, press up and slightly in. Log one dumbbell.'},
    D('Bench press','Shoulder blades back and down, feet planted. For the drop, take a plate off each side.'),
    D('Cable fly, low to high','Soft elbows. Sweep up to chin height and squeeze.'),
    D('Dips','Lean forward a little for chest. Heavy with a belt, then drop to bodyweight. 0 kg is bodyweight.'),
    {n:'Push-ups',k:'b',sets:1,reps:'as many as you can',rest:60,cue:'One set, as many as you can. Body in one line, chest to the floor.'},
    HOLD
  ]},
  shoulders:{n:'Shoulders',ex:[
    {n:'Plate-loaded shoulder press',k:'w',sets:3,reps:'6–8',rest:150,inc:5,cue:'Handles start at shoulder height, back flat on the pad. Log the plates on both sides added up.'},
    D('Lateral raise','Lead with your elbows and stop at shoulder height. Strict, no swinging.'),
    D('Reverse pec deck','Arms long, squeeze your rear delts back.'),
    D('Face pull','Rope to your forehead, thumbs back. Good for your posture.'),
    D('Dumbbell shrug','Straight up and down, pause at the top. No rolling.'),
    HOLD
  ]},
  core:{n:'Core, lower back and neck',ex:[
    {n:'Hyperextensions',k:'w',sets:4,reps:'12–15',rest:75,cue:'Your main lift today. Slow and controlled. Hold a plate when 15 is easy.'},
    {n:'Bird dog',k:'b',sets:3,reps:'10 each side',rest:45,cue:'Opposite arm and leg, pause for 2 seconds. Hips stay level.'},
    {n:'Dead bug',k:'b',sets:3,reps:'10 each side',rest:45,cue:'Lower back pressed into the floor the whole time.'},
    {n:'Side plank',k:'t',sets:3,secs:30,sides:2,rest:45,cue:'Elbow under your shoulder, hips high. Both sides.'},
    {n:'Pallof press',k:'w',sets:3,reps:'12 each side',rest:45,cue:'Stand side-on to the cable. Press out and don’t let it twist you.'},
    {n:'Suitcase carry',k:'wt',sets:3,secs:30,sides:2,rest:60,cue:'Heavy dumbbell in one hand. Walk tall without leaning. Both sides.'},
    {n:'Neck isometrics',k:'t',sets:2,secs:10,sides:4,rest:30,cue:'Hand on your head, push gently and don’t let it move. Front, back, left, right. No chin to chest.'}
  ]},
  arms:{n:'Arms',ex:[
    {n:'EZ-bar curl',k:'w',sets:4,reps:'8–12',rest:90,cue:'Elbows pinned to your sides. Slow on the way down.'},
    D('Rope pushdown','Elbows still. Split the rope at the bottom.'),
    D('Incline dumbbell curl','Lie back on an incline bench and let your arms hang. Full stretch.'),
    D('Overhead cable extension','Face away from the cable, elbows up, stretch behind your head.'),
    D('Hammer curl','Thumbs up. Works your forearms too.'),
    {n:'Wrist curl',k:'w',sets:2,reps:'15',rest:45,cue:'Forearms on your thighs, palms up. Light weight, full range.'},
    {n:'Reverse wrist curl',k:'w',sets:2,reps:'15',rest:45,cue:'Palms down this time. For stronger wrists.'},
    HOLD
  ]},
  legs:{n:'Legs',ex:[
    {n:'Zercher squat',k:'w',sets:3,reps:'6–8',rest:180,cue:'Bar in the crook of your elbows, elbows up, sit straight down. Stop if your right hamstring goes cold.'},
    D('Leg press','Lower until just before your lower back lifts off the pad.'),
    D('Walking lunges','A dumbbell in each hand, about 6 each leg on the heavy set. Log the weight of one.'),
    D('Lying hamstring curl','Hips down on the pad. Slow on the way down.'),
    D('Leg extension','Pause at the top and squeeze.'),
    D('Standing calf raise','Pause at the bottom and the top.'),
    HOLD
  ]},
  skill:{n:'Skill and mobility',then:'hips',ex:[
    {n:'Wall handstand hold',k:'t',sets:5,secs:20,rest:60,cue:'Back to the wall. Push the floor away and squeeze your legs.'},
    {n:'Tuck front lever hold',k:'t',sets:5,secs:10,rest:60,cue:'Hang from the bar, knees to your chest, lean back until you’re level. Skip it if hanging bothers your back.'},
    {n:'Box pistol squat',k:'b',sets:3,reps:'5 each leg',rest:60,cue:'Sit back to a bench on one leg and stand up. Lower the bench as you get stronger.'},
    HOLD
  ]}
};
/* the main lift of each day gets a full guide: warm-up, how to do it, what to watch, when to go up */
const GUIDES={
  'deadlift':{ramp:'dead',steps:[['Set up','Feet hip-width, bar over the middle of your feet.'],['Grip','Bend your knees and grab it just outside your legs. Shins touch the bar.'],['Brace','Big breath into your belly, brace hard and pull the slack out of the bar.'],['Pull','Push the floor away. Keep the bar against your legs all the way up.'],['Finish','Stand tall and squeeze your glutes. Don’t lean back.'],['Lower','Hips back first, then bend your knees once the bar passes them. Reset on the floor every rep.']],watch:['Knees stay bent at the start. Never a straight-leg pull.','Anything runs down your leg or your hamstring goes cold? Stop the set.','Lower back rounding off the floor means it’s too heavy.'],up:'All 3 sets of 5 with clean form? Add 2.5 kg next week. Miss reps two weeks running? Drop 10% and build back up.'},
  'incline dumbbell press':{ramp:'db',steps:[['Set up','Bench at 30 degrees, usually the second notch. Sit with the dumbbells on your knees.'],['Get in position','Lie back and kick them up one at a time. Shoulder blades back and down, feet flat.'],['Lower','Elbows tucked in a little. Lower until the dumbbells are level with your upper chest.'],['Press','Press up and slightly in until your arms are straight. Don’t clank them together.'],['Finish','Bring them back to your chest, then sit up with them on your knees.']],watch:['Bum stays on the bench.','Shoulder pinches at the bottom? Don’t go as deep and tuck your elbows more.'],up:'8 reps on all 3 sets? Go up to the next dumbbells and build back up from 6.'},
  'plate-loaded shoulder press':{ramp:'machine',steps:[['Seat','Set it so the handles start at shoulder height.'],['Sit back','Back flat on the pad, feet planted.'],['Press','Press up until your arms are nearly straight. No hard lockout.'],['Lower','Slowly, back to shoulder height. Don’t let the plates rest between reps.'],['Log it','Add up the plates on both sides and log that.']],watch:['Lower back lifting off the pad means it’s too heavy.','Pinch in your shoulder at the bottom? Drop the seat a notch so you don’t go as deep.'],up:'8 reps on all 3 sets? Add 5 kg, 2.5 a side, and build back up from 6.'},
  'hyperextensions':{warm:['Cat-cow, 30 sec','Bird dog, 5 each side','1 easy set of 10, no weight'],steps:[['Set up','Pad just below your hip bones so you can fold at the hips. Heels locked in.'],['Down','Arms crossed on your chest. Fold forward slowly with a flat back.'],['Up','Squeeze your glutes and come up until your body is straight.'],['Pause','Hold a second at the top, then lower slowly.']],watch:['Stop at a straight line. Never swing up or lean back past it.','Feel it down your leg? Make the movement smaller.'],up:'15 on every set with the pause? Hold a 5 kg plate on your chest, then 10 kg.'},
  'ez-bar curl':{ramp:'ez',steps:[['Grip','Hands on the angled part of the bar, shoulder-width.'],['Stand','Tall, soft knees, elbows pinned to your sides.'],['Curl','Up until your forearms are upright. Squeeze for a second.'],['Lower','Take 2 to 3 seconds, all the way down.']],watch:['No swinging. If you have to swing it, it’s too heavy.','Elbows stay by your sides, not drifting forward.'],up:'12 reps on all 4 sets? Add 2.5 kg and build back up from 8.'},
  'zercher squat':{ramp:'bar',steps:[['Set up','Bar in the rack at about belly-button height. Wrap a towel or pad round it if it hurts your arms.'],['Hold','Hook the bar in the crook of your elbows, hands together, bar tight to your body.'],['Stance','Walk it out. Feet shoulder-width, toes out a little.'],['Brace','Big breath, brace hard, elbows up, chest up.'],['Down','Sit straight down between your heels and stay upright. Go as deep as feels good.'],['Up','Drive through your whole foot and stand tall. Keep your elbows up so the bar doesn’t roll.']],watch:['Set the safety bars just below your lowest point.','Left knee pops or hurts? Go lighter and not as deep.','Right hamstring goes cold? Stop the set and drop the weight.'],up:'8 reps on all 3 sets? Add 2.5 kg and build back up from 6.'},
  'wall handstand hold':{warm:['Wrist circles, 30 sec each way','Rock over your palms, 30 sec','2 easy kick-ups to the wall'],steps:[['Hands','Shoulder-width, about a hand’s length from the wall. Fingers spread wide.'],['Kick up','Back to the wall. One leg kicks, the other follows.'],['Push','Push the floor away so your shoulders reach your ears.'],['Squeeze','Legs together, glutes tight, ribs in.'],['Come down','One leg at a time, the same way you went up.']],watch:['Don’t let your back sag into a banana.','Sore wrists? Stop and warm them up more.'],up:'30 seconds on every set? Try chest to the wall: face it and walk your feet up.',upT:'Next step'},
  /* swaps for the main lifts, for when the gym's busy */
  'trap bar deadlift':{ramp:'dead',steps:[['Set up','Stand in the middle of the hex bar, feet hip-width.'],['Grip','Bend your knees and grab the middle of the handles. Chest up.'],['Brace','Big breath into your belly and brace hard.'],['Stand up','Push the floor away until you’re standing tall.'],['Lower','Sit back down the same way, knees bent all the way.']],watch:['Knees stay bent. Never a straight-leg pull.','Anything runs down your leg? Stop the set.']},
  'rack pull':{ramp:'bar',steps:[['Set up','Safety bars just below your knees, bar resting on them.'],['Grip','Hands just outside your legs, bar close to your shins.'],['Brace','Big breath, brace and pull the slack out.'],['Pull','Drive your hips forward and stand tall.'],['Lower','Back down to the safeties under control.']],watch:['Knees bent at the start.','Don’t lean back at the top.']},
  'dumbbell deadlift':{ramp:'db',steps:[['Set up','A dumbbell either side of your feet.'],['Grip','Bend your knees and sit down to them. Flat back, chest up.'],['Stand','Push the floor away and stand tall.'],['Lower','Sit back down with your knees bent the whole way.']],watch:['Knees stay bent the whole time.','Log one dumbbell.']},
  'incline barbell press':{ramp:'bar',steps:[['Set up','Bench at 30 degrees, eyes under the bar.'],['Grip','A bit wider than your shoulders. Shoulder blades back and down.'],['Lower','To your upper chest, elbows tucked in a little.'],['Press','Straight up until your arms are straight.']],watch:['Set the safeties or get a spot.','Bum stays on the bench.']},
  'incline smith press':{ramp:'bar',steps:[['Set up','Bench at 30 degrees, so the bar lands on your upper chest.'],['Unrack','Twist the bar to unhook it. Shoulder blades back.'],['Lower','Slowly, to your upper chest.'],['Press','Up until your arms are straight, then twist to rack it.']],watch:['Set the stoppers just above your chest.','Smith bars weigh different amounts. Log what you put on.']},
  'incline machine press':{ramp:'machine',steps:[['Seat','Set it so the handles line up with your upper chest.'],['Sit back','Back flat, shoulder blades pinned.'],['Press','Out until your arms are nearly straight.'],['Back','Slowly, until you feel the stretch.']],watch:['Shoulder pinches at the back? Don’t go as deep.']},
  'seated dumbbell press':{ramp:'db',steps:[['Set up','Bench upright, dumbbells on your knees.'],['Get in position','Kick them up to your shoulders, palms facing forward.'],['Press','Up and slightly in. Don’t clank them together.'],['Lower','Slowly, back to ear height.']],watch:['Back stays on the pad.','Log one dumbbell.']},
  'smith shoulder press':{ramp:'bar',steps:[['Set up','Bench upright under the bar, so it comes down in front of your face.'],['Unrack','Twist to unhook it. Back flat on the pad.'],['Lower','To your chin.'],['Press','Up until your arms are nearly straight.']],watch:['Set the stoppers at chin height.']},
  'shoulder press machine':{ramp:'machine',steps:[['Seat','Handles start at shoulder height.'],['Sit back','Back flat on the pad, feet planted.'],['Press','Up until your arms are nearly straight.'],['Lower','Slowly, back to shoulder height.']],watch:['Lower back lifting off the pad means it’s too heavy.']},
  'barbell curl':{ramp:'ez',steps:[['Grip','Straight bar, palms up, shoulder-width.'],['Stand','Tall, elbows pinned to your sides.'],['Curl','Up until your forearms are upright. Squeeze.'],['Lower','Take 2 to 3 seconds on the way down.']],watch:['No swinging.','Wrists ache? Go back to the EZ-bar.']},
  'cable curl':{ramp:'machine',steps:[['Set up','Straight bar on the low cable.'],['Stand','A step back, elbows pinned to your sides.'],['Curl','Up to your chest and squeeze.'],['Lower','Slowly, all the way down.']],watch:['Elbows stay by your sides.']},
  'dumbbell curl':{ramp:'db',steps:[['Stand','Dumbbells at your sides, palms forward.'],['Curl','Both together, elbows pinned.'],['Squeeze','Hold the top for a second.'],['Lower','Slowly, all the way down.']],watch:['No swinging.','Log one dumbbell.']},
  'hack squat':{ramp:'machine',steps:[['Set up','Back and shoulders flat on the pads. Feet shoulder-width, middle of the platform.'],['Unlock','Stand up and flip the handles off.'],['Down','Sit down as deep as feels good.'],['Up','Drive through your whole foot.']],watch:['Lower back stays on the pad.','Left knee pops or hurts? Go lighter and not as deep.']},
  'goblet squat':{ramp:'db',steps:[['Hold','One heavy dumbbell at your chest, elbows down.'],['Stance','Feet shoulder-width, toes out a little.'],['Down','Sit between your heels, chest up.'],['Up','Drive through your whole foot.']],watch:['Heels stay down.','Right hamstring goes cold? Stop the set.']},
  'smith machine squat':{ramp:'bar',steps:[['Set up','Bar on your upper back, feet a little in front of you.'],['Unrack','Twist to unhook it.'],['Down','Sit straight down, as deep as feels good.'],['Up','Drive through your whole foot and stand tall.']],watch:['Set the stoppers just below your lowest point.','Left knee pops or hurts? Go lighter.']},
  'back extension machine':{ramp:'machine',steps:[['Seat','Pad across your upper back, feet planted.'],['Push back','Slowly, with a flat back.'],['Return','Slowly, all the way forward.']],watch:['Smooth reps, no jerking.','Feel it down your leg? Make the movement smaller.']},
  'weighted glute bridge':{steps:[['Set up','Shoulders on a bench, a plate or bar on your hips.'],['Feet','Flat, knees bent at about 90 degrees.'],['Up','Push your hips up and squeeze your glutes.'],['Down','Slowly, then go again.']],watch:['Stop at a straight line. Don’t arch your lower back.']},
  'pike hold on a box':{warm:['Wrist circles, 30 sec each way','Rock over your palms, 30 sec'],steps:[['Set up','Hands on the floor, feet on a box.'],['Walk in','Hips high, as upright as you can get.'],['Push','Push the floor away, shoulders to your ears.']],watch:['Sore wrists? Stop and warm them up more.']},
  'dumbbell overhead hold':{warm:['Arm circles, 30 sec','Light press, 10 reps'],steps:[['Press','Two dumbbells straight up.'],['Lock out','Arms straight, biceps by your ears.'],['Brace','Ribs in, glutes tight, and hold.']],watch:['Don’t lean back.']}
};
const lc=s=>String(s||'').trim().toLowerCase();
function wkKey(lbl){
  const l=lc(lbl);if(!l||l==='rest')return null;
  const order=[['skill','skill'],['mobility','skill'],['core','core'],['neck','core'],['leg','legs'],['arm','arms'],['shoulder','shoulders'],['chest','chest'],['back','back']];
  for(let i=0;i<order.length;i++)if(l.indexOf(order[i][0])>-1)return order[i][1];
  return null;
}
function progAll(){const p=S.get('dr:prog',{});return (p&&typeof p==='object')?p:{};}
function progEx(key){
  const p=progAll(),def=WORKOUTS[key].ex;
  if(!(Array.isArray(p[key])&&p[key].length))return def;
  const by={};def.forEach(e=>{by[lc(e.n)]=e;});
  const a=p[key].filter(e=>e&&lc(e.n)!=='wrist warm-up').map(e=>{const n=lc(e.n);if(by[n])return by[n];if(n==='hyperextensions'||n==='hyperextension hold')return HOLD;const c=Object.assign({},e);delete c.ss;return c;});
  const m=a.indexOf(def[0]);if(m>0){a.splice(m,1);a.unshift(def[0]);}
  return a.filter((e,i)=>a.indexOf(e)===i);
}
function progCustom(key){const p=progAll();return Array.isArray(p[key])&&p[key].length>0;}

/* ---------- swaps, for when the gym's busy: a different workout today, or one exercise for another ---------- */
function wkSwap(){const s=S.get('dr:wkswap',null);return s&&s.d===dayKey()&&WORKOUTS[s.key]?s.key:null;}
function dayWk(dow){
  dow=Number(dow);
  const lbl=settings().split[dow]||'Rest',key=wkKey(lbl);
  if(dow===rDate().getDay()){const sk=wkSwap();if(sk&&sk!==key)return {lbl:WORKOUTS[sk].n,key:sk,from:lbl,swapped:true};}
  return {lbl:lbl,key:key,from:null,swapped:false};
}
function exSwaps(){const s=S.get('dr:exswap',null);return s&&s.d===dayKey()&&s.w&&typeof s.w==='object'?s.w:{};}
/* the exercises for a day, with today's swaps in place */
function exFor(key,dow){
  const ex=progEx(key);
  if(Number(dow)!==rDate().getDay())return ex;
  const sw=exSwaps()[key]||{};
  return ex.map(e=>{const r=sw[lc(e.n)];return r&&r.n?Object.assign({},r,{from:e.n}):e;});
}
const A=(n,cue,o)=>Object.assign({n:n,cue:cue},o||{});
/* the machine's taken? these hit the same muscles. Nothing straight-legged. */
const ALTS={
  'deadlift':[A('Trap bar deadlift','Stand in the hex bar, knees bent, chest up. Push the floor away.'),A('Rack pull','Bar on the safeties just below your knees. Knees bent, brace, stand tall.'),A('Dumbbell deadlift','Dumbbells by your feet. Bend your knees and sit down to them, flat back.',{inc:2.5})],
  'lat pulldown, wide grip':[A('Assisted pull-up','Wide grip. Chest up, pull until your chin clears the bar.'),A('Machine pulldown','Plate-loaded or pin pulldown. Pull to your upper chest.'),A('Single-arm cable pulldown','One handle, pull your elbow down to your hip. Both arms.')],
  'straight-arm pulldown':[A('Rope straight-arm pulldown','Rope on the high cable. Arms long, pull to your thighs and split the rope.'),A('Dumbbell pullover','Lie across a bench, lower one dumbbell behind your head with soft elbows.',{inc:2.5}),A('Machine pullover','Elbows on the pads, sweep down to your stomach.')],
  'chest-supported row':[A('Chest-supported T-bar row','Chest on the pad, pull the handles to your stomach.'),A('Seated machine row','Chest on the pad, squeeze your shoulder blades together.'),A('Single-arm dumbbell row','One hand and knee on a bench, flat back, pull to your hip.',{inc:2.5})],
  'seated cable row':[A('Machine row','Sit tall, chest on the pad, pull to your stomach.'),A('Single-arm cable row','One handle, pull to your hip without twisting.'),A('Wide-grip cable row','Wide bar on the low cable, pull to your lower chest.')],
  'incline dumbbell press':[A('Incline barbell press','Bench at 30 degrees. Lower to your upper chest, press straight up.'),A('Incline Smith press','Bench at 30 degrees under the Smith bar. Lower to your upper chest.'),A('Incline machine press','Handles in line with your upper chest. Press, then slow on the way back.',{inc:5})],
  'bench press':[A('Dumbbell bench press','Flat bench. Lower to your chest, press up and slightly in.',{inc:2.5}),A('Machine chest press','Handles at mid-chest. Press, then slow on the way back.',{inc:5}),A('Smith bench press','Bar to your lower chest, shoulder blades pinned.')],
  'cable fly, low to high':[A('Pec deck','Soft elbows. Squeeze the handles together and hold a second.',{inc:5}),A('Incline dumbbell fly','Bench at 30 degrees. Wide arc, soft elbows, stop at the stretch.',{inc:2}),A('Single-arm cable fly','One arm at a time, sweep across your body.')],
  'dips':[A('Assisted dip machine','Lean forward a little. Less help means more of you.'),A('Seated dip machine','Elbows back, press down until your arms are straight.',{inc:5}),A('Decline machine press','Press down and out, squeeze your lower chest.',{inc:5})],
  'push-ups':[A('Feet-up push-ups','Feet on a bench. One set, as many as you can.'),A('Close-grip push-ups','Hands under your shoulders, elbows in. As many as you can.')],
  'plate-loaded shoulder press':[A('Seated dumbbell press','Bench upright. Dumbbells at your ears, press up and slightly in.',{inc:2.5}),A('Smith shoulder press','Bench upright under the Smith bar. Lower to your chin.'),A('Shoulder press machine','Pin-loaded machine. Handles start at shoulder height.',{inc:5})],
  'lateral raise':[A('Cable lateral raise','Low cable across your body. Lead with your elbow to shoulder height.'),A('Machine lateral raise','Pads on your upper arms, raise to shoulder height.',{inc:5}),A('Lean-away lateral raise','Hold a post and lean away. One arm at a time.')],
  'reverse pec deck':[A('Cable rear delt fly','Cables crossed at shoulder height, pull out wide.'),A('Incline rear delt raise','Chest on an incline bench, raise the dumbbells out wide.'),A('Rope rear delt row','Rope at face height, pull wide with your elbows high.')],
  'face pull':[A('Rope rear delt row','Rope at chest height, elbows high and wide.'),A('Reverse cable fly','Pull the cables out wide at shoulder height.'),A('High cable row','Bar at head height, pull to your forehead.')],
  'dumbbell shrug':[A('Barbell shrug','Straight up, hold a second. No rolling.'),A('Smith machine shrug','Stand tall and shrug straight up.'),A('Cable shrug','Straight bar on the low cable, shrug straight up.')],
  'hyperextensions':[A('Back extension machine','Seated machine. Push back slowly with a flat back.',{inc:5}),A('Weighted glute bridge','Shoulders on a bench, plate on your hips. Push up and squeeze.')],
  'dead bug':[A('Tuck hollow hold','Lower back pressed down, knees bent, arms long.',{k:'t',secs:20})],
  'side plank':[A('Cable woodchop','High to low, turn from your hips. Both sides.',{k:'w',reps:'10 each side'})],
  'pallof press':[A('Cable woodchop','High to low, turn from your hips.'),A('Band Pallof press','Same thing with a band round a post.')],
  'suitcase carry':[A('Farmer’s carry','A heavy dumbbell in each hand. Walk tall.',{sides:1}),A('Single kettlebell carry','Kettlebell in one hand, don’t lean. Both sides.')],
  'ez-bar curl':[A('Barbell curl','Straight bar, shoulder-width, elbows pinned.'),A('Cable curl','Straight bar on the low cable, elbows pinned.',{inc:5}),A('Dumbbell curl','Both arms together, palms up, no swinging.')],
  'rope pushdown':[A('Bar pushdown','Straight or V-bar, elbows pinned to your sides.'),A('Single-arm pushdown','One handle, one arm at a time.'),A('Seated dip machine','Elbows back, press down until straight.',{inc:5})],
  'incline dumbbell curl':[A('Preacher curl','Arms on the pad, all the way down, squeeze at the top.'),A('Cable curl','Straight bar on the low cable.'),A('Bayesian cable curl','Face away from a low cable, arm behind you, curl.')],
  'overhead cable extension':[A('Overhead dumbbell extension','One dumbbell in both hands behind your head, elbows up.'),A('EZ-bar skull crusher','Lower the bar to your forehead, elbows still.'),A('Single-arm overhead extension','One handle, cable behind you, elbow up.')],
  'hammer curl':[A('Rope hammer curl','Rope on the low cable, thumbs up.'),A('Cross-body hammer curl','Curl across your body to your chest.'),A('Reverse curl','EZ-bar, palms down. Good for your forearms.')],
  'wrist curl':[A('Cable wrist curl','Low cable, forearms on your thighs, palms up.'),A('Barbell wrist curl','Light bar, palms up, full range.')],
  'reverse wrist curl':[A('Cable reverse wrist curl','Low cable, palms down.'),A('Reverse curl','EZ-bar, palms down, curl up slowly.')],
  'zercher squat':[A('Hack squat','Back flat on the pad, feet shoulder-width, sit down deep.',{inc:5}),A('Goblet squat','One heavy dumbbell at your chest, sit down between your heels.',{inc:2.5}),A('Smith machine squat','Feet a little forward, sit straight down.')],
  'leg press':[A('Hack squat','Back flat on the pad, as deep as feels good.',{inc:5}),A('Belt squat','Belt round your hips, sit down and stand up.',{inc:5}),A('Smith machine squat','Feet a little forward, sit straight down.')],
  'walking lunges':[A('Bulgarian split squat','Back foot on a bench, drop your back knee straight down. Log one dumbbell.'),A('Reverse lunge','Step back, knee to the floor, push up through your front foot.'),A('Step-ups','Box at knee height. Drive up through your front heel.')],
  'lying hamstring curl':[A('Seated hamstring curl','Pad on your lower calves, curl all the way under.',{inc:5}),A('Standing leg curl','One leg at a time. Hips square, slow on the way down.')],
  'leg extension':[A('Single-leg extension','One leg at a time, pause at the top.'),A('Heels-up goblet squat','Heels on a plate, knees forward, stay upright.')],
  'standing calf raise':[A('Seated calf raise','Pause at the bottom and the top.',{inc:5}),A('Leg press calf raise','Balls of your feet on the bottom of the plate.',{inc:5}),A('Smith machine calf raise','Toes on a plate, all the way up and down.')],
  'wall handstand hold':[A('Pike hold on a box','Feet on a box, hips high, push the floor away.'),A('Dumbbell overhead hold','Press two dumbbells up and hold, ribs in.')],
  'tuck front lever hold':[A('Tuck hollow hold','Lower back pressed down, knees bent, arms long.')],
  'box pistol squat':[A('Bulgarian split squat','Back foot on a bench, bodyweight or light dumbbells.',{k:'b'}),A('Step-ups','Box at knee height, slow on the way down.',{k:'b'})],
  'hyperextension hold':[A('Glute bridge hold','Feet flat, hips up, squeeze. Hold as long as you can.'),A('Back extension machine hold','Hold at the end position with a flat back.')]
};
/* the new exercise takes over the slot: a drop set stays a drop set, a main lift keeps its sets and reps */
function slotLike(orig,a){
  const k=a.k||(isDrop(orig)?'w':orig.k)||'w';
  const o={n:String(a.n||'').trim().slice(0,40),k:k,cue:a.cue||'',rest:orig.rest==null?60:orig.rest};
  const inc=a.inc||orig.inc;if(inc)o.inc=inc;
  if(k===orig.k||(isDrop(orig)&&k==='w'))['sets','reps','secs','sides','max','mode'].forEach(f=>{if(orig[f]!=null)o[f]=orig[f];});
  else{o.sets=orig.sets||3;if(k==='t'||k==='wt')o.secs=a.secs||orig.secs||30;else o.reps=a.reps||orig.reps||'10';}
  if(a.sides!=null){if(a.sides>1)o.sides=a.sides;else delete o.sides;}
  return o;
}
/* save a swap: just today, or into the plan for good. Hands back an undo. */
function saveSwap(key,orig,ne,keep){
  const bp=JSON.stringify(progAll()),bs=JSON.stringify(S.get('dr:exswap',null));
  const s=S.get('dr:exswap',null),w=(s&&s.d===dayKey()&&s.w&&typeof s.w==='object')?s.w:{};
  const m=w[key]=(w[key]&&typeof w[key]==='object')?w[key]:{};
  delete m[lc(orig.n)];
  if(keep&&lc(ne.n)!==lc(orig.n)){const p=progAll();p[key]=progEx(key).map(e=>lc(e.n)===lc(orig.n)?ne:e);S.set('dr:prog',p);}
  else if(lc(ne.n)!==lc(orig.n))m[lc(orig.n)]=ne;
  S.set('dr:exswap',{d:dayKey(),w:w});
  return ()=>{S.set('dr:prog',JSON.parse(bp));const v=JSON.parse(bs);if(v)S.set('dr:exswap',v);else S.del('dr:exswap');};
}
function altsFor(key,orig,cur,list){
  const have=new Set(list.map(e=>lc(e.n)));
  let a=(ALTS[lc(orig.n)]||[]).slice();
  if(!a.length){const seen=new Set();WORKOUTS[key].ex.forEach(e=>(ALTS[lc(e.n)]||[]).forEach(x=>{const k=x.k||'w';if(!seen.has(lc(x.n))&&(k===(isDrop(orig)?'w':orig.k))){seen.add(lc(x.n));a.push(x);}}));a=a.slice(0,6);}
  return a.filter(x=>!have.has(lc(x.n))&&lc(x.n)!==lc(cur.n));
}
function swapBody(P,orig,cur,alts){
  const dk=dayKey();
  return '<p class="lastline">'+(cur.from?'Swapped in for '+esc(orig.n)+' today.':'Busy? Pick one that works the same muscles.')+'</p>'+
    '<div class="card list swl">'+
      (cur.from?'<button class="row" type="button" data-act="'+P+'-back">'+icon('refresh','var(--gym)')+'<span class="rt"><b>Go back to '+esc(orig.n)+'</b><small>The one in your plan</small></span></button>':'')+
      alts.map((a,j)=>{const l=lastFor(a.n,dk);return '<button class="row" type="button" data-act="'+P+'-pick" data-j="'+j+'">'+icon('swap','var(--gym)')+'<span class="rt"><b>'+esc(a.n)+'</b><small>'+esc(l?'Last time: '+lastSummary(l):a.cue)+'</small></span>'+IC.chev+'</button>';}).join('')+
    '</div>'+
    '<div class="swmine"><input class="in" id="'+P+'-n" placeholder="Or type your own" maxlength="40" autocomplete="off" aria-label="Your own exercise"><button class="btn fill" type="button" data-act="'+P+'-save">Use it</button></div>'+
    '<div class="card list"><div class="row inrow"><span>Keep it in my plan</span><label class="switch"><input type="checkbox" id="'+P+'-keep" aria-label="Keep it in my plan"><i></i></label></div></div>'+
    '<p class="foot">Leave that off and it’s just for today.</p>';
}
const isDrop=e=>!!e&&e.k==='w'&&e.mode==='drop';
const needSets=e=>isDrop(e)?2:(e.sets||1);
function heavyOf(g){return g&&g.sets&&g.sets.length?(g.sets.find(s=>!s.dr)||g.sets[0]):null;}
function dropW(e,w){const st=e.inc||2.5;return Math.max(0,Math.round(w*.75/st)*st);}
function bestHold(name){const n=lc(name);let b=0;gymLogs().forEach(g=>{if(lc(g.ex)===n)(g.sets||[]).forEach(s=>{const v=Number(s.s)||0;if(v>b)b=v;});});return b;}
function workSecs(e){const sides=e.sides||1;if(e.max)return 60;return (e.k==='t'||e.k==='wt')?(e.secs||30)*sides+5*(sides-1):45;}
function wkMins(key){
  const ex=progEx(key);let t=0;
  ex.forEach((e,i)=>{const r=e.rest==null?60:e.rest;if(isDrop(e))t+=45+60+45+45+r;else t+=(e.sets||1)*(workSecs(e)+r)+(i===0?240:0);});
  return Math.max(10,Math.round(t/300)*5);
}
function wkSummary(key,dow){const ex=dow==null?progEx(key):exFor(key,dow);return ex.length>1?esc(ex[0].n)+', then '+(ex.length-1)+' more':esc(ex[0].n);}
function restTxt(s){s=Number(s)||0;if(s<=90)return s+' sec';if(s%60===0)return (s/60)+' min';if(s%60===30)return Math.floor(s/60)+'½ min';return s+' sec';}
function guideFor(e){
  const up=e.k==='w'?'Top of the rep range on every set? Add '+wfmt(e.inc||2.5)+' kg next time.':'';
  const g=GUIDES[lc(e.n)];
  if(g)return g.up?g:Object.assign({},g,{up:up});
  return {ramp:e.k==='w'?'gen':'',steps:e.cue?[['How',e.cue]]:[],watch:[],up:up};
}
/* warm-up sets that build to today's working weight */
function rampFor(e,W){
  const g=guideFor(e);
  if(g.warm)return g.warm.slice();
  if(e.k!=='w'||!g.ramp)return [];
  const light=g.ramp==='db'||g.ramp==='ez'||g.ramp==='machine',st=(g.ramp==='db'||g.ramp==='ez')?2.5:5,rd=x=>Math.round(x/st)*st;
  if(!(W>0))return light?['About half your working weight × 10','About 75% × 5']:[g.ramp==='dead'?'60 kg × 5':'Empty bar × 10','About half your working weight × 5','About 70% × 3','About 85% × 1'];
  const out=[];let prev=0;
  if(g.ramp==='bar'&&W>=40){out.push('Empty bar × 10');prev=20;}
  if(g.ramp==='dead'&&W>=90){out.push('60 kg × 5');prev=60;}
  (light?[[.5,10],[.75,5]]:[[.5,5],[.7,3],[.85,1]]).forEach(s=>{const w=rd(W*s[0]);if(w>=prev+st&&w<=W-st){out.push(wfmt(w)+' kg × '+s[1]);prev=w;}});
  return out;
}
function mainPlan(e){const lst=lastFor(e.n,dayKey()),up=suggestUp(e,lst);let w=0;if(e.k==='w'||e.k==='wt'){if(up!=null)w=up;else if(lst&&lst.sets&&lst.sets.length)w=Math.max.apply(null,lst.sets.map(s=>Number(s.w)||0));}return {lst:lst,up:up,w:w};}
function exRow(dow,ex,i,dk,todays){
  const e=ex[i],lst=lastFor(e.n,dk),done=todays.some(g=>lc(g.ex)===lc(e.n));
  let sub=targetLabel(e);
  if(e.max){const b=bestHold(e.n);if(b)sub+='. Best '+b+' sec';}
  else if(lst)sub+='. Last time '+lastSummary(lst);
  if(e.from)sub='Instead of '+e.from+'. '+sub;
  return '<button class="row" type="button" data-act="log-ex" data-dow="'+dow+'" data-i="'+i+'"><span class="idx'+(done?' on':'')+'" style="--c:var(--gym)">'+(done?IC.check:(i+1))+'</span><span class="rt"><b>'+esc(e.n)+'</b><small>'+esc(sub)+'</small></span>'+IC.chev+'</button>';
}
function mainCard(dow,ex,dk,todays){
  const e=ex[0],g=guideFor(e),pl=mainPlan(e),done=todays.some(x=>lc(x.ex)===lc(e.n)),ramp=rampFor(e,pl.w);
  let big='',note;
  if(e.k==='w'){if(pl.lst){big=pl.w>0?wfmt(pl.w)+' kg':'Bodyweight';note=pl.up!=null?'You got every rep last time, so it’s up '+wfmt(e.inc||2.5)+' kg.':'Same as last time. Get every rep and it goes up next week.';}else note='First time. Pick a weight you could do 2 more reps with.';}
  else note=pl.lst?'Last time: '+lastSummary(pl.lst)+'.':'First time. Hold what you can and build up.';
  return '<div class="card mlc" style="--c:var(--gym)">'+
    '<button class="row" type="button" data-act="log-ex" data-dow="'+dow+'" data-i="0">'+icon(done?'check':'dumbbell','var(--gym)')+'<span class="rt"><b>'+esc(e.n)+'</b><small>'+(done?'Logged today. ':'')+(e.from?'Instead of '+esc(e.from)+'. ':'')+'Rest '+restTxt(e.rest==null?60:e.rest)+' between sets.</small></span>'+IC.chev+'</button>'+
    '<div class="ml-today"><span class="ml-k">Today</span><div class="ml-v">'+(big?'<b>'+esc(big)+'</b>':'')+'<span>'+esc(targetLabel(e))+'</span></div><small>'+esc(note)+'</small></div>'+
    (ramp.length?'<div class="ml-sec"><h3>Warm up first</h3><div class="wchips">'+ramp.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div></div>':'')+
    (g.steps.length?'<div class="ml-sec"><h3>How to do it</h3><ol class="steps">'+g.steps.map(s=>'<li><span><b>'+esc(s[0])+'.</b> '+esc(s[1])+'</span></li>').join('')+'</ol></div>':'')+
    (g.watch.length?'<div class="ml-sec"><h3>Watch out</h3><ul class="watch">'+g.watch.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'')+
    (g.up?'<div class="ml-sec"><h3>'+esc(g.upT||'When to go up')+'</h3><p>'+esc(g.up)+'</p></div>':'')+
  '</div>';
}
function targetLabel(e){
  if(e.max)return 'One hold, as long as you can';
  if(isDrop(e))return 'Heavy for about 6, then drop';
  if(e.k==='t'||e.k==='wt')return ((e.sets||1)>1?e.sets+' × ':'')+e.secs+' sec'+(e.sides===2?' each side':e.sides===4?' each way':'');
  if((e.sets||1)===1){const r=String(e.reps||'');return r.charAt(0).toUpperCase()+r.slice(1);}
  return e.sets+' × '+e.reps;
}
const wfmt=w=>{const n=Number(w)||0;return String(Math.round(n*100)/100);};
function setText(s,k){
  if(k==='t'||(k==null&&s.s!=null&&s.r==null))return (s.s||0)+' sec';
  if(k==='wt')return wfmt(s.w)+' kg, '+(s.s||0)+' sec';
  if(k==='b')return (s.r||0)+' reps';
  const w=Number(s.w)||0;
  return (s.dr?'drop ':'')+(w?wfmt(w)+' kg':'BW')+' × '+(s.r||0);
}
function gymLogs(){return list('dr:gym');}
function gymDaySet(){const s=new Set();gymLogs().forEach(g=>s.add(g.d));return s;}
function lastFor(name,before){const n=lc(name);const l=gymLogs().filter(g=>lc(g.ex)===n&&g.d<before).sort((a,b)=>a.d<b.d?1:(a.d>b.d?-1:(b.t||0)-(a.t||0)));return l[0]||null;}
function lastSummary(g){
  const t=(g.sets||[]).map(s=>setText(s,g.k));
  if(t.length>1&&t.every(x=>x===t[0]))return t.length+' sets of '+t[0];
  return t.join(', ');
}
function gymDone(d){return gymLogs().some(g=>g.d===d)||!!((S.get('dr:h:'+d,{})||{}).gym);}
function gymWeek(){
  const t=rDate(),from=dkey(addDays(t,-6));
  const l=gymLogs().filter(g=>g.d>=from);
  const days=new Set(l.map(g=>g.d));
  const sets=l.reduce((a,g)=>a+(g.sets||[]).length,0);
  const vol=l.reduce((a,g)=>a+((g.k||'w')==='w'?(g.sets||[]).reduce((b,s)=>b+(Number(s.w)||0)*(Number(s.r)||0),0):0),0);
  return {days:days.size,sets:sets,vol:Math.round(vol)};
}
function chartHTML(w){
  if(w.length<2)return '';
  const W=320,H=140,PL=40,PR=12,PT=14,PB=14;
  const ks=w.map(x=>Number(x.kg));
  const mx=Math.max.apply(null,ks),mn=Math.min.apply(null,ks);
  let hi=mx,lo=mn;if(hi-lo<1){hi+=0.5;lo-=0.5;}
  const X=i=>PL+i*(W-PL-PR)/(w.length-1),Y=v=>PT+(hi-v)*(H-PT-PB)/(hi-lo);
  const pts=w.map((x,i)=>X(i).toFixed(1)+','+Y(Number(x.kg)).toFixed(1));
  const area='M'+X(0).toFixed(1)+','+(H-PB)+' L'+pts.join(' L')+' L'+X(w.length-1).toFixed(1)+','+(H-PB)+' Z';
  let ax='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(mx).toFixed(1)+'" y2="'+Y(mx).toFixed(1)+'" class="grid"/><text x="0" y="'+(Y(mx)+4).toFixed(1)+'" class="axis">'+mx.toFixed(1)+'</text>';
  if(mx!==mn)ax+='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(mn).toFixed(1)+'" y2="'+Y(mn).toFixed(1)+'" class="grid"/><text x="0" y="'+(Y(mn)+4).toFixed(1)+'" class="axis">'+mn.toFixed(1)+'</text>';
  return '<div class="chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Weight over your last '+w.length+' weigh-ins"><defs><linearGradient id="wfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--gym);stop-opacity:.3"/><stop offset="1" style="stop-color:var(--gym);stop-opacity:0"/></linearGradient></defs>'+ax+'<path d="'+area+'" style="fill:url(#wfill)"/><polyline points="'+pts.join(' ')+'" class="line"/>'+pts.map((p,i)=>'<circle cx="'+p.split(',')[0]+'" cy="'+p.split(',')[1]+'" r="'+(i===pts.length-1?5:2.5)+'" class="dot'+(i===pts.length-1?' last':'')+'"/>').join('')+'</svg></div>';
}

RENDER.push(function renderGym(){
  const s=settings(),t=rDate(),dow=t.getDay(),dw=dayWk(dow),lbl=dw.lbl,key=dw.key;
  const dk=dayKey(),todays=gymLogs().filter(g=>g.d===dk);
  const st=gymWeek();
  const mon=addDays(t,-((dow+6)%7)),gd=gymDaySet();
  const word=x=>String(x).split(/[\s,(+]/)[0]||String(x);
  const w=list('dr:weights').slice().sort((a,b)=>a.d<b.d?-1:1);
  const last=w[w.length-1],first=w[0];
  const ch=(w.length>1)?Number(last.kg)-Number(first.kg):null;
  const tsets=todays.reduce((a,g)=>a+(g.sets||[]).length,0);
  const hero=key?
    '<div class="feat" data-zoom="wk-t" data-act="open-wk" data-dow="'+dow+'" data-zoomsel="wk-t" style="--c:var(--gym);cursor:pointer"><button class="ficon" type="button" data-act="wk-swap" aria-label="Do a different workout today">'+IC.swap+'</button><span class="lbl">'+(dw.swapped?'Today, instead of '+esc(dw.from):DOWL[dow]+'’s workout')+'</span><h2>'+esc(lbl)+'</h2><p>'+(todays.length?'Logged today: '+plural(todays.length,'exercise')+', '+plural(tsets,'set')+'.':wkSummary(key,dow)+'. About '+wkMins(key)+' min.')+'</p>'+
      '<div class="acts"><button class="btn go" type="button" data-act="start-wk" data-dow="'+dow+'" style="--c:var(--gym)">'+IC.play+(todays.length?'Carry on':'Start workout')+'</button><button class="btn tinted" type="button" data-act="open-wk" data-dow="'+dow+'" data-zoomsel="wk-t">See it</button></div></div>'
    :'<div class="feat" style="--c:var(--gym)"><span class="lbl">'+DOWL[dow]+'</span><h2>Rest day</h2><p>Nothing in the gym today. A yoga flow keeps you moving.</p><div class="acts"><a class="btn tinted" href="#yoga">Open Yoga</a><button class="btn tinted" type="button" data-act="wk-swap">Train anyway</button></div></div>';
  $('#v-gym').innerHTML=
    lt('Gym',st.days?plural(st.days,'workout')+' in the last 7 days':'Your seven-day split, ready to go.')+
    hero+
    muscleSec()+
    progressSec()+
    sec('This week','<div class="card week">'+[0,1,2,3,4,5,6].map(i=>{const d=addDays(mon,i),k=dkey(d),sp=k===dk?lbl:(s.split[d.getDay()]||'Rest');return '<button type="button" class="d'+(k===dk?' today':'')+(gd.has(k)?' done':'')+'" data-act="open-wk" data-dow="'+d.getDay()+'" data-zoom="wk-s'+d.getDay()+'" aria-label="'+DOWL[d.getDay()]+', '+esc(sp)+'"><small>'+DOW[d.getDay()].charAt(0)+'</small><b>'+d.getDate()+'</b><span>'+esc(word(sp))+'</span><i></i></button>';}).join('')+'</div>',
      '<button class="act" type="button" data-act="settings">Edit</button>')+
    sec('Your split','<div class="card list days">'+[1,2,3,4,5,6,0].map(d=>{const l=s.split[d]||'Rest',k=wkKey(l);return '<button class="row" type="button" data-act="open-wk" data-dow="'+d+'" data-zoom="wk-l'+d+'"><span class="day" style="'+(d===dow?'color:var(--gym)':'')+'">'+DOW[d]+'</span><span class="rt"><b>'+esc(l)+'</b><small>'+(k?wkSummary(k)+'. About '+wkMins(k)+' min':'Rest')+'</small></span>'+IC.chev+'</button>';}).join('')+'</div>')+
    bjjSec()+
    sec('Last 7 days','<div class="stats3"><div><b>'+st.days+'</b><span>'+(st.days===1?'workout':'workouts')+'</span></div><div><b>'+st.sets+'</b><span>'+(st.sets===1?'set':'sets')+'</span></div><div><b>'+st.vol.toLocaleString('en-GB')+'</b><span>kg lifted</span></div></div>')+
    sec('Weigh-in','<div class="card">'+
      (w.length?'<div class="wtop"><span class="big">'+esc(last.kg)+'<small> kg</small></span>'+(ch!==null?'<span class="chg'+(ch<=0?' up':'')+'">'+(ch>0?'+':'')+ch.toFixed(1)+' kg since '+esc(label(parseD(first.d),{day:'numeric',month:'short'}))+'</span>':'')+'</div>'+chartHTML(w.slice(-12)):'<p class="empty">No weigh-ins yet. Weigh yourself on Sunday morning, before food.</p>')+
      '<div class="pad stack" style="padding-top:8px"><div class="grid2"><span class="unitin"><input id="w-kg" class="in" inputmode="decimal" placeholder="'+(last?esc(last.kg):'80.0')+'" aria-label="Weight in kg" autocomplete="off"><span>kg</span></span><button class="btn fill" style="height:48px" type="button" data-act="w-save">Save</button></div></div>'+
      '</div><p class="foot">Same two photos every Sunday: same spot, same light.</p>');
});

ACTS['open-wk']=el=>{
  const z=el.dataset.zoomsel?document.querySelector('[data-zoom="'+el.dataset.zoomsel+'"]'):(el.dataset.zoom?el:null);
  const r='gym/w/'+el.dataset.dow;
  if(curTab()!=='gym'){go(r,'tab');return;}
  go(r,z?'zoom':'push',z);
};
PAGES.push({re:/^gym\/w\/(\d)$/,title:m=>dayWk(m[1]).lbl||'Workout',parent:'gym',render:m=>{
  const dow=Number(m[1]),dw=dayWk(dow),lbl=dw.lbl,key=dw.key,isToday=dow===rDate().getDay();
  if(!key)return '<div class="phead zoom-target" style="--c:var(--gym)"><span class="lbl">'+DOWL[dow]+'</span><h1>Rest day</h1><p>Nothing planned. Change your split in Settings.</p>'+(isToday?'<button class="btn tinted" type="button" data-act="wk-swap">Train anyway</button>':'')+'</div>';
  const ex=exFor(key,dow),dk=dayKey();
  const todays=isToday?gymLogs().filter(g=>g.d===dk):[];
  const then=WORKOUTS[key].then?FLOW(WORKOUTS[key].then):null;
  const rest=ex.map((e,i)=>i).slice(1);
  const fin=rest.length&&ex[rest[rest.length-1]].max?rest.pop():null;
  const anyDrop=rest.some(i=>isDrop(ex[i]));
  return '<div class="phead zoom-target" style="--c:var(--gym)"><span class="lbl">'+(dw.swapped?'Today, instead of '+esc(dw.from):DOWL[dow])+'</span><h1>'+esc(lbl)+'</h1><p>'+wkSummary(key,dow)+'. About '+wkMins(key)+' min.'+(then?' Then a yoga flow.':'')+'</p>'+
      '<button class="btn go" type="button" data-act="start-wk" data-dow="'+dow+'" style="--c:var(--gym)">'+IC.play+'Start workout</button>'+
      (isToday?'<button class="btn plain swapday" type="button" data-act="wk-swap">'+IC.swap+(dw.swapped?'Change today’s workout':'Different workout today')+'</button>':'')+'</div>'+
    sec('Main lift',mainCard(dow,ex,dk,todays))+
    (rest.length?sec('The rest','<div class="card list nums">'+rest.map(i=>exRow(dow,ex,i,dk,todays)).join('')+'</div>'+(anyDrop?'<p class="foot">Each one: a warm-up set, then one heavy set for about 6. Straight away, take about a quarter off and go until you can’t. Log the heavy set, and the drop if you want.'+(isToday?' Machine taken? Tap the exercise and swap it.':'')+'</p>':'')):'')+
    (fin!=null?sec('Finish with','<div class="card list nums">'+exRow(dow,ex,fin,dk,todays)+'</div>'):'')+
    (then?sec('Then','<button class="fcard" type="button" data-act="open-routine" data-r="'+then.id+'" style="--c:'+then.c+';width:100%">'+icon('yoga',then.c)+'<b>'+then.name+'</b><small>'+routineMins(then)+' min. '+then.sub+'</small><span class="pill">'+IC.play+'Start</span></button>'):'')+
    '<div class="stack"><button class="btn tinted" type="button" data-act="add-ex" data-dow="'+dow+'">Add an exercise</button>'+
    (progCustom(key)?'<button class="btn plain" type="button" data-act="ex-reset" data-dow="'+dow+'">Go back to the original workout</button>':'')+'</div>';
}});
ACTS['start-wk']=el=>startWorkout(Number(el.dataset.dow),el);

/* log one exercise by hand */
let LS=null;
function blankSet(e,lst,j){
  const ls=lst&&lst.sets&&lst.sets[Math.min(j,lst.sets.length-1)];
  const low=lowReps(e);
  if(e.k==='t')return {s:e.max?(bestHold(e.n)||e.secs||60):(e.secs||30)};
  if(e.k==='wt')return {w:ls&&ls.w!=null?Number(ls.w):0,s:e.secs||30};
  if(e.k==='b')return {r:ls&&ls.r!=null?Number(ls.r):low};
  if(isDrop(e)&&j>0&&!(ls&&ls.dr)){const h=heavyOf(lst);return {w:h?dropW(e,Number(h.w)||0):0,r:10};}
  return {w:ls&&ls.w!=null?Number(ls.w):0,r:ls&&ls.r!=null?Number(ls.r):low};
}
function lowReps(e){const m=String(e.reps||'').match(/\d+/);return m?Number(m[0]):10;}
function repTop(e){const r=String(e.reps||''),m=r.match(/(\d+)\D+(\d+)/);if(m)return Number(m[2]);const n=r.match(/\d+/);return n?Number(n[0]):null;}
/* hit the top of the rep range on every set last time? then it's time to go up 2.5 kg */
function suggestUp(e,lst){
  if(!lst||e.k!=='w'||!lst.sets||lst.sets.length<(e.sets||1))return null;
  const top=repTop(e);if(!top)return null;
  const hs=lst.sets.filter(s=>!s.dr);if(!hs.length)return null;
  const maxW=Math.max.apply(null,hs.map(s=>Number(s.w)||0));if(!(maxW>0))return null;
  const atMax=hs.filter(s=>(Number(s.w)||0)===maxW);
  return atMax.every(s=>Number(s.r)>=top)?Math.round((maxW+(e.inc||2.5))*100)/100:null;
}
function bestW(name){const n=lc(name),dk=dayKey();let b=0;gymLogs().forEach(g=>{if(lc(g.ex)===n&&(g.k||'w')==='w'&&g.d<dk)(g.sets||[]).forEach(s=>{const w=Number(s.w)||0;if(w>b&&Number(s.r)>0)b=w;});});return b;}
function lsInp(j,f,v,u,mode){return '<span class="unitin"><input class="in" data-ls="'+j+'" data-f="'+f+'" inputmode="'+mode+'" value="'+esc(v==null?'':v)+'" aria-label="Set '+(j+1)+' '+u+'" autocomplete="off"><span>'+u+'</span></span>';}
function lsRows(){
  const k=LS.e.k,dp=isDrop(LS.e);
  return LS.sets.map((s,j)=>{
    const sn='<span class="sn">'+(dp?(j?'D':'H'):(j+1))+'</span>';
    const del='<button class="round-btn" type="button" data-act="ls-del" data-j="'+j+'" aria-label="Remove set '+(j+1)+'">'+IC.x+'</button>';
    if(k==='w')return '<div class="setrow">'+sn+lsInp(j,'w',s.w,'kg','decimal')+'<span class="xx">×</span>'+lsInp(j,'r',s.r,'reps','numeric')+del+'</div>';
    if(k==='wt')return '<div class="setrow">'+sn+lsInp(j,'w',s.w,'kg','decimal')+'<span class="xx"></span>'+lsInp(j,'s',s.s,'sec','numeric')+del+'</div>';
    if(k==='t')return '<div class="setrow one">'+sn+lsInp(j,'s',s.s,'sec','numeric')+del+'</div>';
    return '<div class="setrow one">'+sn+lsInp(j,'r',s.r,'reps','numeric')+del+'</div>';
  }).join('');
}
function lsRead(){$$('[data-ls]').forEach(inp=>{const j=Number(inp.dataset.ls);if(LS.sets[j])LS.sets[j][inp.dataset.f]=inp.value;});}
ACTS['log-ex']=el=>{
  const dow=Number(el.dataset.dow),i=Number(el.dataset.i),key=dayWk(dow).key;if(!key)return;
  const e=exFor(key,dow)[i];if(!e)return;
  const dk=dayKey(),today=gymLogs().find(g=>g.d===dk&&lc(g.ex)===lc(e.n)),lst=lastFor(e.n,dk);
  LS={e:e,key:key,dow:dow,i:i,sets:today?today.sets.map(x=>Object.assign({},x)):Array.from({length:needSets(e)},(_,j)=>blankSet(e,lst,j)),id:today?today.id:null};
  openSheet({title:e.n,action:['Save','ls-save'],body:
    '<p class="lastline">'+esc(targetLabel(e))+'. '+(lst?'Last time: '+esc(lastSummary(lst))+'.':'First time logging this one.')+'</p>'+
    (isDrop(e)?'<p class="foot">H is your heavy set. D is the drop, leave it out if you like.</p>':'')+
    '<div class="sets" id="ls-sets">'+lsRows()+'</div>'+
    '<button class="btn tinted" type="button" data-act="ls-add">'+(isDrop(e)?'Add another drop':'Add set')+'</button>'+
    '<button class="btn tinted" type="button" data-act="ex-swap">'+IC.swap+'Swap exercise</button>'+
    (lst?'<a class="btn plain" href="#gym/x/'+exKey(e.n)+'">See your progress</a>':'')+
    (e.from?'<button class="btn plain" type="button" data-act="ls-unswap">Go back to '+esc(e.from)+'</button>':'<button class="btn danger" type="button" data-act="ex-remove">Remove from this workout</button>')},el);
};
/* swap from the workout page */
let SW=null;
ACTS['ex-swap']=()=>{
  if(!LS)return;
  const key=LS.key,dow=LS.dow,i=LS.i,list=exFor(key,dow),orig=progEx(key)[i],cur=list[i];if(!orig||!cur)return;
  const today=dow===rDate().getDay();
  SW={key:key,dow:dow,i:i,orig:orig,cur:cur,today:today,alts:altsFor(key,orig,cur,list)};
  let body=swapBody('sw',orig,cur,SW.alts);
  if(!today)body=body.replace(/<div class="card list"><div class="row inrow"><span>Keep it in my plan[\s\S]*$/,'<p class="foot">This swaps it in your plan. For just one day, swap it on the day.</p>');
  vt(()=>openSheet({title:'Swap Exercise',body:body}),'fade');
};
function swPick(a){
  if(!SW||!a)return;
  const keep=!SW.today||!!($('#sw-keep')&&$('#sw-keep').checked);
  const ne=slotLike(SW.orig,a),undo=saveSwap(SW.key,SW.orig,ne,keep);
  SW=null;closeSheet();haptic();renderAll();
  toast('Swapped to '+ne.n+(keep?'':' for today'),undo);
}
ACTS['sw-pick']=el=>{if(SW)swPick(SW.alts[Number(el.dataset.j)]);};
ACTS['sw-save']=()=>{const n=($('#sw-n').value||'').trim().slice(0,40);if(!n){toast('Type the name of the exercise.');$('#sw-n').focus();return;}swPick({n:n});};
ACTS['sw-back']=()=>{if(!SW)return;const o=SW.orig,undo=saveSwap(SW.key,o,o,false);SW=null;closeSheet();haptic();renderAll();toast('Back to '+o.n,undo);};
ACTS['ls-unswap']=()=>{if(!LS)return;const o=progEx(LS.key)[LS.i];if(!o)return;const undo=saveSwap(LS.key,o,o,false);closeSheet();haptic();renderAll();toast('Back to '+o.n,undo);};
/* a whole different workout today */
const WKORDER=['back','chest','shoulders','core','arms','legs','skill'];
ACTS['wk-swap']=el=>{
  const dow=rDate().getDay(),plan=wkKey(settings().split[dow]),cur=dayWk(dow).key;
  openSheet({title:'Today’s Workout',body:
    '<p class="lastline">Gym busy, or fancy something else? Pick today’s workout. Tomorrow goes back to your plan.</p>'+
    '<div class="card list">'+WKORDER.map(k=>'<button class="row" type="button" data-act="wk-pick" data-k="'+k+'"><span class="rt"><b>'+esc(WORKOUTS[k].n)+'</b><small>'+wkSummary(k)+'. About '+wkMins(k)+' min</small></span>'+(k===cur?'<span class="tag" style="--c:var(--gym)">Today</span>':(k===plan?'<span class="tag" style="--c:var(--label2)">Planned</span>':IC.chev))+'</button>').join('')+'</div>'},el);
};
ACTS['wk-pick']=el=>{
  const k=el.dataset.k,dow=rDate().getDay(),plan=wkKey(settings().split[dow]),before=S.get('dr:wkswap',null);
  if(!WORKOUTS[k])return;
  if(k===dayWk(dow).key){closeSheet();return;}
  if(k===plan)S.del('dr:wkswap');else S.set('dr:wkswap',{d:dayKey(),key:k});
  closeSheet();haptic();renderAll();
  toast(k===plan?'Back to your plan':'Today’s now '+WORKOUTS[k].n,()=>{if(before)S.set('dr:wkswap',before);else S.del('dr:wkswap');});
};
ACTS['ls-add']=()=>{lsRead();const l=LS.sets[LS.sets.length-1]||blankSet(LS.e,null,0);LS.sets.push(Object.assign({},l));$('#ls-sets').innerHTML=lsRows();};
ACTS['ls-del']=el=>{lsRead();LS.sets.splice(Number(el.dataset.j),1);$('#ls-sets').innerHTML=lsRows();};
ACTS['ls-save']=()=>{
  lsRead();
  const k=LS.e.k;
  const sets=LS.sets.map(s=>{
    const o={};
    if(k==='w'||k==='wt'){const w=num(s.w);o.w=Number.isFinite(w)?Math.max(0,Math.round(w*100)/100):0;}
    if(k==='w'||k==='b'){const r=num(s.r);if(!Number.isFinite(r)||r<=0)return null;o.r=Math.round(r);}
    if(k==='t'||k==='wt'){const v=num(s.s);if(!Number.isFinite(v)||v<=0)return null;o.s=Math.round(v);}
    return o;
  }).filter(Boolean);
  if(isDrop(LS.e))sets.forEach((x,j)=>{if(j>0)x.dr=1;});
  const arr=gymLogs();
  const before=arr.slice();
  const idx=LS.id?arr.findIndex(x=>x.id===LS.id):-1;
  if(!sets.length){if(idx>-1)arr.splice(idx,1);S.set('dr:gym',arr);closeSheet();renderAll();toast('Cleared '+LS.e.n,()=>S.set('dr:gym',before));return;}
  const item={id:LS.id||uid(),d:dayKey(),ex:LS.e.n,k:k,sets:sets,wk:LS.key,t:Date.now()};
  if(idx>-1)arr[idx]=item;else arr.push(item);
  const best=k==='w'?bestW(LS.e.n):0,top=k==='w'?Math.max.apply(null,sets.map(x=>x.w||0)):0;
  S.set('dr:gym',arr);closeSheet();haptic();renderAll();
  toast((best>0&&top>best?'New best: '+wfmt(top)+' kg on ':'Saved ')+LS.e.n,()=>S.set('dr:gym',before));
};
ACTS['ex-remove']=()=>{
  if(!LS)return;
  const key=LS.key,name=LS.e.n,p=progAll(),before=JSON.parse(JSON.stringify(p));
  p[key]=progEx(key).filter(x=>lc(x.n)!==lc(name));
  S.set('dr:prog',p);closeSheet();renderAll();
  toast('Removed '+name,()=>S.set('dr:prog',before));
};
let AX={k:'w',dow:1};
ACTS['add-ex']=el=>{
  AX={k:'w',dow:Number(el.dataset.dow)};
  openSheet({title:'Add Exercise',action:['Add','ax-save'],focus:'#ax-n',body:
    '<input class="in" id="ax-n" placeholder="Exercise name" maxlength="40" autocomplete="off" aria-label="Exercise name">'+
    '<div class="stack"><p class="gh">How you log it</p><div class="chips wrap" role="group" aria-label="How you log it">'+[['w','Weight and reps'],['b','Reps only'],['t','Timed hold'],['wt','Weight and time']].map((x,i)=>'<button type="button" class="chip" data-act="ax-k" data-k="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join('')+'</div></div>'+
    '<div class="grid2"><span class="unitin"><input class="in" id="ax-sets" inputmode="numeric" value="3" aria-label="Sets"><span>sets</span></span><span class="unitin"><input class="in" id="ax-t" value="10" aria-label="Target" autocomplete="off"><span id="ax-u">reps</span></span></div>'+
    '<p class="foot">For reps you can type a range, like 8–12.</p>'},el);
};
ACTS['ax-k']=el=>{AX.k=el.dataset.k;$$('[data-act="ax-k"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));const timed=AX.k==='t'||AX.k==='wt';$('#ax-u').textContent=timed?'sec':'reps';const t=$('#ax-t');t.value=timed?'30':'10';t.setAttribute('inputmode',timed?'numeric':'text');};
ACTS['ax-save']=()=>{
  const n=($('#ax-n').value||'').trim().slice(0,40);
  if(!n){toast('Give it a name.');$('#ax-n').focus();return;}
  const key=dayWk(AX.dow).key;if(!key)return;
  const sets=Math.max(1,Math.min(10,Math.round(num($('#ax-sets').value))||3));
  const tv=($('#ax-t').value||'').trim();
  const e={n:n,k:AX.k,sets:sets,rest:60,cue:''};
  if(AX.k==='t'||AX.k==='wt')e.secs=Math.max(5,Math.round(num(tv))||30);else e.reps=tv.slice(0,12)||'10';
  const p=progAll(),before=JSON.parse(JSON.stringify(p));
  p[key]=progEx(key).concat([e]);
  S.set('dr:prog',p);closeSheet();haptic();renderAll();
  toast('Added '+n,()=>S.set('dr:prog',before));
};
ACTS['ex-reset']=el=>{
  const key=dayWk(Number(el.dataset.dow)).key;if(!key)return;
  const p=progAll(),before=JSON.parse(JSON.stringify(p)),bs=S.get('dr:exswap',null);delete p[key];
  const sw=exSwaps();if(sw[key]){delete sw[key];S.set('dr:exswap',{d:dayKey(),w:sw});}
  S.set('dr:prog',p);renderAll();toast('Back to the original',()=>{S.set('dr:prog',before);if(bs)S.set('dr:exswap',bs);});
};
ACTS['w-save']=()=>{
  const kg=num($('#w-kg').value);
  if(!Number.isFinite(kg)||kg<30||kg>250){toast('Type your weight in kg.');$('#w-kg').focus();return;}
  const before=list('dr:weights');
  const v=Math.round(kg*10)/10;
  const arr=before.filter(x=>x.d!==dayKey());arr.push({d:dayKey(),kg:v});
  S.set('dr:weights',arr);haptic();renderAll();
  toast('Saved '+v+' kg',()=>{S.set('dr:weights',before);});
};

/* the guided workout: one exercise at a time, steppers for the numbers, a rest timer between sets */
let WS=null,wsId=null;
function wsDone(j){return !!(WS.skip&&WS.skip[j])||WS.logs[j].length>=needSets(WS.ex[j]);}
/* what comes after a set on exercise i: the drop straight away, the next set, or the next exercise */
function wsNextFrom(i){
  const ex=WS.ex,e=ex[i],rest=e.rest==null?60:e.rest;
  if(!wsDone(i))return isDrop(e)?{i:i,set:WS.logs[i].length,rest:0,flow:true}:{i:i,set:WS.logs[i].length,rest:rest};
  let j=i+1;while(j<ex.length&&wsDone(j))j++;
  return j<ex.length?{i:j,set:WS.logs[j].length,rest:Math.min(rest,90)}:{done:true,rest:0};
}
function wsEnter(){
  const e=WS.ex[WS.i];WS.side=0;WS.phase='set';WS.up=false;
  if(WS.i===0&&!WS.logs[0].length&&!WS.wu0){const r=rampFor(e,mainPlan(e).w);if(r.length){WS.wu={items:r,done:[]};WS.phase='warm';}}
  else if(isDrop(e)&&!WS.logs[WS.i].length&&!WS.wd[WS.i])WS.phase='dwarm';
  wsPrefill();
}
function startWorkout(dow,src){
  const dw=dayWk(dow),lbl=dw.lbl,key=dw.key;if(!key)return;
  const ex=exFor(key,dow).map(e=>Object.assign({},e));
  WS={dow:dow,key:key,lbl:lbl,ex:ex,i:0,set:0,side:0,phase:'set',logs:ex.map(()=>[]),ids:ex.map(()=>null),skip:ex.map(()=>false),wd:ex.map(()=>false),started:Date.now(),endAt:0,left:0,tot:0,val:{w:0,r:10},next:null,best:{},wu:null,wu0:false,flow:false,up:false,t0:0};
  const dk=dayKey();
  ex.forEach((e,i)=>{const g=gymLogs().find(x=>x.d===dk&&lc(x.ex)===lc(e.n));if(g){WS.logs[i]=(g.sets||[]).slice();WS.ids[i]=g.id;}});
  let i=0;while(i<ex.length&&wsDone(i))i++;
  if(i>=ex.length){i=0;WS.logs=ex.map(()=>[]);WS.ids=ex.map(()=>null);}
  WS.i=i;WS.set=WS.logs[i].length;
  wsEnter();
  closeSheet();
  showCover(
    '<div class="cv" style="--c:var(--gym)">'+
      '<div class="cv-top"><button class="round-btn" type="button" data-act="ws-close" aria-label="Close">'+IC.x+'</button><span class="t" id="ws-title"></span><button class="round-btn" type="button" data-act="p-sound" id="pl-sound"></button></div>'+
      '<div class="segbar" id="ws-bar" aria-hidden="true"></div>'+
      '<div class="count" id="ws-count"></div>'+
      '<h2 class="mv" id="ws-name"></h2>'+
      '<p class="dose" id="ws-target"></p>'+
      '<p class="how" id="ws-cue"></p>'+
      '<p class="lastline" id="ws-last"></p>'+
      '<div class="setchips" id="ws-sets"></div>'+
      '<div class="stage" id="ws-stage"></div>'+
    '</div>','workout',DOWL[dow]+'’s workout',src);
  keepAwake();unlock();renderWS();
  wsId=setInterval(wsTick,200);
}
function wsPrefill(){
  const e=WS.ex[WS.i],logs=WS.logs[WS.i],lst=lastFor(e.n,dayKey());
  if(isDrop(e)){
    if(logs.length){const ld=lst&&lst.sets?lst.sets.find(s=>s.dr):null;WS.val={w:dropW(e,Number(logs[0].w)||0),r:ld&&ld.r?Number(ld.r):10};return;}
    const h=heavyOf(lst),up=suggestUp(e,lst);WS.val={w:up!=null?up:(h?Number(h.w)||0:0),r:up==null&&h&&h.r?Number(h.r):6};return;
  }
  const prev=logs[WS.set-1]||logs[logs.length-1];
  const ls=lst&&lst.sets&&lst.sets[Math.min(WS.set,lst.sets.length-1)];
  const low=lowReps(e);
  const up=prev?null:suggestUp(e,lst);
  let w=prev&&prev.w!=null?Number(prev.w):(up!=null?up:(ls&&ls.w!=null?Number(ls.w):0));
  let r=prev&&prev.r!=null?Number(prev.r):(ls&&ls.r!=null?Number(ls.r):low);
  WS.val={w:Number.isFinite(w)?w:0,r:Number.isFinite(r)&&r>0?r:low};
}
function wsDial(){return '<div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="trk" cx="100" cy="100" r="90"/><circle class="arc" id="ws-arc" cx="100" cy="100" r="90" stroke-dasharray="'+DIAL_C.toFixed(2)+'" stroke-dashoffset="0"/></svg><div class="dial-in"><div class="clock" id="ws-clock"></div><div class="unit" id="ws-unit"></div></div></div>';}
function stepper(f,lbl,val,step,mode){return '<div class="stp"><span class="stp-l">'+lbl+'</span><div class="stp-row"><button class="stp-b" type="button" data-act="ws-step" data-f="'+f+'" data-d="-'+step+'" aria-label="Less">−</button><input class="stp-v" id="ws-'+f+'" inputmode="'+mode+'" value="'+esc(f==='w'?wfmt(val):val)+'" aria-label="'+lbl+'" autocomplete="off"><button class="stp-b" type="button" data-act="ws-step" data-f="'+f+'" data-d="'+step+'" aria-label="More">+</button></div></div>';}
function wsNextText(){
  const n=WS.next;if(!n)return '';
  if(n.done)return 'Last set done';
  const e=WS.ex[n.i];
  if(n.heavy)return 'Next: your heavy set';
  if(n.i!==WS.i)return 'Next: '+e.n+(isDrop(e)?', warm-up set first':'');
  return 'Next: set '+(n.set+1)+' of '+(e.sets||1);
}
function wsCount(){
  const e=WS.ex[WS.i],n=WS.logs[WS.i].length,S=e.sets||1,rest=WS.phase==='rest';
  if(WS.i===0){if(WS.phase==='warm')return 'Main lift, warm-up';return rest?'Main lift, '+Math.min(n,S)+' of '+S+' sets done':'Main lift, set '+Math.min(n+1,S)+' of '+S;}
  const base='Exercise '+(WS.i+1)+' of '+WS.ex.length;
  if(isDrop(e)&&!rest)return base+', '+(WS.phase==='dwarm'?'warm-up set':(n?'drop set':'heavy set'));
  return base;
}
function renderWS(){
  if(!WS)return;
  const e=WS.ex[WS.i],logs=WS.logs[WS.i],dp=isDrop(e);
  $('#ws-title').textContent=DOWL[WS.dow]+'’s workout';
  $('#ws-bar').innerHTML=WS.ex.map((x,j)=>'<i class="'+((WS.phase==='done'||wsDone(j))?'on':(j===WS.i?'cur':''))+'"></i>').join('');
  soundBtn();
  const stg=$('#ws-stage');
  if(WS.phase==='done'){
    const sets=WS.logs.reduce((a,l)=>a+l.length,0);
    const vol=WS.logs.reduce((a,l,i)=>a+(WS.ex[i].k==='w'?l.reduce((b,s)=>b+(Number(s.w)||0)*(Number(s.r)||0),0):0),0);
    const exd=WS.logs.filter(l=>l.length).length;
    const mins=Math.max(1,Math.round((Date.now()-WS.started)/60000));
    const then=WORKOUTS[WS.key].then?FLOW(WORKOUTS[WS.key].then):null;
    $('#ws-count').textContent='Finished';$('#ws-name').textContent='Workout done';
    $('#ws-target').textContent=WS.lbl;$('#ws-cue').textContent='Everything’s saved. Same again next week, a little heavier.';
    $('#ws-last').textContent='';$('#ws-sets').innerHTML='';
    stg.innerHTML='<div class="wsum"><div><b>'+mins+'</b><span>minutes</span></div><div><b>'+exd+'</b><span>'+(exd===1?'exercise':'exercises')+'</span></div><div><b>'+sets+'</b><span>'+(sets===1?'set':'sets')+'</span></div><div><b>'+Math.round(vol).toLocaleString('en-GB')+'</b><span>kg lifted</span></div></div>'+
      (then?'<button class="btn go" type="button" data-act="ws-then" style="--c:'+then.c+'">'+IC.play+'Now: '+then.name+'</button>':'')+
      '<button class="btn '+(then?'tinted':'fill')+'" type="button" data-act="ws-close">Close</button>';
    return;
  }
  $('#ws-count').textContent=wsCount();
  $('#ws-name').textContent=e.n;
  const lst=lastFor(e.n,dayKey()),more=WS.ex.some((x,j)=>j!==WS.i&&!wsDone(j));
  const prevB='<button class="btn tinted" type="button" data-act="ws-prev"'+(WS.i===0?' disabled':'')+'>Previous</button>';
  const nav='<div class="prow">'+prevB+'<button class="btn tinted" type="button" data-act="ws-skip">'+(more?'Skip exercise':'Finish')+'</button></div>';
  const navS='<div class="prow three">'+prevB+'<button class="btn tinted" type="button" data-act="ws-swap">Swap</button><button class="btn tinted" type="button" data-act="ws-skip">'+(more?'Skip':'Finish')+'</button></div>';
  if(WS.phase==='swap'){
    const orig=progEx(WS.key)[WS.i]||e;
    WS.alts=altsFor(WS.key,orig,e,WS.ex);
    $('#ws-target').textContent='';$('#ws-cue').textContent='';$('#ws-last').textContent='';$('#ws-sets').innerHTML='';
    stg.innerHTML='<div class="wsswap">'+swapBody('wsw',orig,e,WS.alts)+'</div><button class="btn tinted" type="button" data-act="wsw-cancel">Cancel</button>';
    return;
  }
  if(WS.phase==='warm'){
    const pl=mainPlan(e);
    $('#ws-target').textContent='Today: '+targetLabel(e)+(e.k==='w'&&pl.w>0?' at '+wfmt(pl.w)+' kg':'');
    $('#ws-cue').textContent='Build up to it. Tick each one off as you go.';
    $('#ws-last').textContent=pl.lst?'Last time: '+lastSummary(pl.lst)+'.':'First time logging this one.';
    $('#ws-sets').innerHTML='';
    stg.innerHTML='<span class="seg">Warm-up</span><div class="wlist">'+WS.wu.items.map((x,j)=>{const on=WS.wu.done.indexOf(j)>-1;return '<button type="button" class="wrow'+(on?' on':'')+'" data-act="ws-wu" data-j="'+j+'" aria-pressed="'+on+'"><i>'+(on?IC.check:'')+'</i><span>'+esc(x)+'</span></button>';}).join('')+'</div><button class="btn go" type="button" data-act="ws-wu-done">'+IC.play+'Start working sets</button><button class="btn tinted" type="button" data-act="ws-swap">'+IC.swap+'Taken? Swap it</button>';
    return;
  }
  $('#ws-target').textContent=targetLabel(e);
  $('#ws-cue').textContent=e.cue||'';
  const up=suggestUp(e,lst);
  if(e.max){const b=bestHold(e.n);$('#ws-last').textContent=b?'Your best: '+b+' sec.':'First time logging this one.';}
  else $('#ws-last').textContent=lst?'Last time: '+lastSummary(lst)+(up!=null&&!(dp&&logs.length)?'. You hit the top of the range, so try '+wfmt(up)+' kg.':''):'First time logging this one.';
  if(dp)$('#ws-sets').innerHTML=['Heavy','Drop'].map((l,j)=>{const s=logs[j];return '<span class="'+(s?'on':(j===logs.length&&WS.phase==='set'?'cur':''))+'">'+(s?l+' '+esc(setText(Object.assign({},s,{dr:0}),e.k)):l)+'</span>';}).join('');
  else{const n=Math.max(e.sets||1,logs.length);$('#ws-sets').innerHTML=(e.sets||1)===1&&!logs.length?'':Array.from({length:n},(_,j)=>{const s=logs[j];return '<span class="'+(s?'on':(j===WS.set&&WS.phase!=='rest'?'cur':''))+'">'+(s?esc(setText(s,e.k)):'Set '+(j+1))+'</span>';}).join('');}
  if(WS.phase==='dwarm'){
    const st=e.inc||2.5,ww=WS.val.w>0?Math.round(WS.val.w*.6/st)*st:0;
    stg.innerHTML='<span class="seg">Warm-up set</span><div class="wbig">'+(ww>0?wfmt(ww)+' kg × 10':'Light, about 10')+'</div><p class="upnext">Easy. Just get the movement going.</p><button class="btn go" type="button" data-act="ws-dw-done">Done, rest a minute</button>'+navS;
    return;
  }
  if(WS.phase==='rest'){
    stg.innerHTML='<span class="seg">Rest</span>'+wsDial()+'<div class="prow"><button class="btn tinted" type="button" data-act="ws-rest-add">+15 sec</button><button class="btn fill" type="button" data-act="ws-rest-skip">Skip rest</button></div><p class="upnext">'+esc(wsNextText())+'</p>';
    wsClock();return;
  }
  if(WS.phase==='hold'||WS.phase==='switch'){
    const sides=e.sides||1;
    const lbl=WS.phase==='switch'?'Switch'+(sides===4?' to the next way':' sides'):(sides>1?(sides===4?['Front','Back','Left','Right'][WS.side]||'Hold':(WS.side===0?'First side':'Second side')):'Hold');
    stg.innerHTML='<span class="seg'+(WS.phase==='switch'?' gap':'')+'">'+lbl+'</span>'+wsDial()+'<button class="btn fill" type="button" data-act="'+(WS.phase==='switch'?'ws-go':'ws-stop')+'">'+(WS.phase==='switch'?'Go now':'Stop and log')+'</button>'+nav;
    wsClock();return;
  }
  /* entering a set */
  const k=e.k,dstep=dp&&logs.length>0;
  const navD=dstep?'<div class="prow"><button class="btn tinted" type="button" data-act="ws-prev">Previous</button><button class="btn tinted" type="button" data-act="ws-nodrop">Skip the drop</button></div>':(logs.length?nav:navS);
  const lb=dp?(dstep?'Log drop set':'Log heavy set'):'Log set '+(WS.set+1);
  const tn=dp?'<p class="upnext">'+(dstep?'Take about a quarter off and go until you can’t.':'Then drop the weight straight away.')+'</p>':'';
  let body='';
  if(k==='w')body=(dstep?'<span class="seg">Drop it down, no rest</span>':'')+'<div class="steppers">'+stepper('w','kg',WS.val.w,e.inc||2.5,'decimal')+stepper('r','reps',WS.val.r,1,'numeric')+'</div><button class="btn go" type="button" data-act="ws-log">'+lb+'</button>'+tn;
  else if(k==='b')body='<div class="steppers one">'+stepper('r','reps',WS.val.r,1,'numeric')+'</div><button class="btn go" type="button" data-act="ws-log">'+lb+'</button>';
  else body=(k==='wt'?'<div class="steppers one">'+stepper('w','kg',WS.val.w,2.5,'decimal')+'</div>':'')+wsDial()+'<button class="btn go" type="button" data-act="ws-hold">'+IC.play+(e.max?'Start the hold':'Start hold')+'</button>';
  stg.innerHTML=body+navD;
  if(k==='t'||k==='wt'){
    const u=$('#ws-unit');
    if(e.max){const b=bestHold(e.n);WS.left=0;WS.tot=b||e.secs||60;wsClock();if(u)u.textContent=b?'best '+b+' sec':'as long as you can';}
    else{WS.left=e.secs||30;WS.tot=WS.left;wsClock();if(u)u.textContent=(e.sides||1)>1?'seconds each':'seconds';}
  }
}
/* phase changes cross-fade instead of jumping */
function wsFlip(){vt(()=>renderWS(),'fade');}
function wsClock(){
  const c=$('#ws-clock'),arc=$('#ws-arc'),u=$('#ws-unit');
  if(c)c.textContent=fmt(WS.left);
  if(u&&WS.phase!=='set')u.textContent=WS.phase==='rest'?'rest':(WS.phase==='switch'?'get ready':(WS.up?(WS.passed&&WS.hasBest?'past your best':'held'):'to go'));
  if(arc){const f=WS.tot?WS.left/WS.tot:1;arc.style.strokeDashoffset=(DIAL_C*(1-Math.max(0,Math.min(1,f)))).toFixed(2);arc.classList.toggle('gap',WS.phase==='switch');}
}
function wsTick(){
  if(!WS)return;
  const ph=WS.phase;if(ph!=='rest'&&ph!=='hold'&&ph!=='switch')return;
  if(ph==='hold'&&WS.up){
    const el=Math.floor((Date.now()-WS.t0)/1000);
    if(el!==WS.left){WS.left=el;if(!WS.passed&&WS.hasBest&&el>=WS.tot){WS.passed=true;beep(1175,.2,.26);haptic();}wsClock();}
    if(el>=600)holdDone(true);
    return;
  }
  const left=Math.max(0,Math.ceil((WS.endAt-Date.now())/1000));
  if(left!==WS.left){WS.left=left;if(left>0&&left<=3)beep(660,.07,.14);wsClock();}
  if(left<=0){if(ph==='rest')restDone();else if(ph==='hold')holdDone(false);else switchDone();}
}
function wsSave(i){
  const e=WS.ex[i],sets=WS.logs[i],arr=gymLogs(),id=WS.ids[i];
  if(!sets.length){if(id){S.set('dr:gym',arr.filter(x=>x.id!==id));WS.ids[i]=null;}return;}
  const item={id:id||uid(),d:dayKey(),ex:e.n,k:e.k,sets:sets.map(x=>Object.assign({},x)),wk:WS.key,t:Date.now()};
  const j=id?arr.findIndex(x=>x.id===id):-1;
  if(j>-1)arr[j]=item;else{arr.push(item);WS.ids[i]=item.id;}
  S.set('dr:gym',arr);
}
function wsRead(){const w=$('#ws-w'),r=$('#ws-r');if(w){const v=num(w.value);WS.val.w=Number.isFinite(v)?Math.max(0,v):0;}if(r){const v=num(r.value);WS.val.r=Number.isFinite(v)?Math.max(0,Math.round(v)):0;}}
function wsRest(n){WS.next=n;if(!n.done&&n.rest>0){WS.phase='rest';WS.tot=n.rest;WS.left=n.rest;WS.endAt=Date.now()+n.rest*1000;wsFlip();}else restDone(true);}
function afterSet(){haptic();beep(880,.12,.2);wsRest(wsNextFrom(WS.i));}
function restDone(quiet){
  const n=WS.next||{done:true};WS.next=null;
  if(!quiet)beep(988,.18,.24);
  if(n.done){WS.phase='done';haptic();wsFlip();return;}
  WS.i=n.i;WS.set=n.set;WS.flow=!!n.flow;wsEnter();wsFlip();
}
function holdDone(early){
  const e=WS.ex[WS.i],sides=e.sides||1;
  if(e.max){const done=Math.max(1,Math.floor((Date.now()-WS.t0)/1000)),pb=bestHold(e.n);WS.up=false;WS.logs[WS.i].push({s:done});wsSave(WS.i);if(pb>0&&done>pb)setTimeout(()=>toast('New best hold: '+done+' sec'),350);afterSet();return;}
  const done=early?Math.max(1,Math.round((Date.now()-(WS.endAt-WS.tot*1000))/1000)):WS.tot;
  WS.holdBest=Math.max(WS.holdBest||0,done);
  if(!early&&WS.side<sides-1){WS.phase='switch';WS.tot=5;WS.left=5;WS.endAt=Date.now()+5000;beep(880,.16,.22);renderWS();return;}
  const s={s:early?done:(e.secs||30)};
  if(e.k==='wt')s.w=Math.round((WS.val.w||0)*100)/100;
  WS.logs[WS.i].push(s);wsSave(WS.i);WS.holdBest=0;WS.side=0;
  afterSet();
}
function switchDone(){WS.side++;WS.phase='hold';const e=WS.ex[WS.i];WS.tot=e.secs||30;WS.left=WS.tot;WS.endAt=Date.now()+WS.tot*1000;beep(988,.18,.24);renderWS();}
ACTS['ws-step']=el=>{
  wsRead();const f=el.dataset.f,d=Number(el.dataset.d);
  WS.val[f]=Math.max(0,Math.round(((Number(WS.val[f])||0)+d)*100)/100);
  const i=$('#ws-'+f);if(i)i.value=f==='w'?wfmt(WS.val[f]):String(WS.val[f]);
};
ACTS['ws-log']=()=>{
  if(!WS)return;wsRead();
  const e=WS.ex[WS.i];
  if(!(WS.val.r>0)){toast('Put in how many reps.');return;}
  const s=e.k==='b'?{r:WS.val.r}:{w:Math.round((WS.val.w||0)*100)/100,r:WS.val.r};
  const dstep=isDrop(e)&&WS.logs[WS.i].length>0;if(dstep)s.dr=1;
  WS.logs[WS.i].push(s);wsSave(WS.i);
  if(e.k==='w'&&!dstep){
    const before=bestW(e.n),sess=WS.best[e.n]||0;
    if(before>0&&s.w>before&&s.w>sess){WS.best[e.n]=s.w;setTimeout(()=>toast('New best on '+e.n+': '+wfmt(s.w)+' kg'),350);}
  }
  afterSet();
};
ACTS['ws-hold']=()=>{
  if(!WS)return;wsRead();unlock();const e=WS.ex[WS.i];WS.side=0;WS.phase='hold';beep(988,.18,.24);
  if(e.max){const b=bestHold(e.n);WS.up=true;WS.t0=Date.now();WS.hasBest=b>0;WS.passed=false;WS.tot=b||e.secs||60;WS.left=0;}
  else{WS.up=false;WS.tot=e.secs||30;WS.left=WS.tot;WS.endAt=Date.now()+WS.tot*1000;}
  renderWS();
};
ACTS['ws-stop']=()=>{if(WS&&WS.phase==='hold')holdDone(true);};
ACTS['ws-go']=()=>{if(WS&&WS.phase==='switch')switchDone();};
ACTS['ws-rest-add']=()=>{if(!WS||WS.phase!=='rest')return;WS.endAt+=15000;WS.tot+=15;WS.left=Math.max(0,Math.ceil((WS.endAt-Date.now())/1000));wsClock();};
ACTS['ws-rest-skip']=()=>{if(WS&&WS.phase==='rest')restDone();};
ACTS['ws-skip']=()=>{
  if(!WS)return;
  if(WS.phase==='warm'){ACTS['ws-wu-done']();return;}
  WS.skip[WS.i]=true;WS.up=false;
  const n=wsNextFrom(WS.i);
  if(n.done){WS.phase='done';haptic();wsFlip();return;}
  WS.i=n.i;WS.set=n.set;WS.flow=false;wsEnter();wsFlip();
};
/* swap mid-workout: the machine's taken, so pick something else and carry on */
ACTS['ws-swap']=()=>{if(!WS||WS.phase==='swap'||WS.phase==='done')return;WS.swapPrev=WS.phase;WS.phase='swap';wsFlip();const c=$('#cover');if(c)c.scrollTop=0;};
ACTS['wsw-cancel']=()=>{if(!WS||WS.phase!=='swap')return;WS.phase=WS.swapPrev||'set';wsFlip();};
function wsSwapTo(a,keep){
  if(!WS||!a)return;
  const i=WS.i,orig=progEx(WS.key)[i]||WS.ex[i],back=lc(a.n)===lc(orig.n);
  const ne=back?orig:slotLike(orig,a);
  saveSwap(WS.key,orig,ne,keep);
  WS.ex[i]=(keep||back)?Object.assign({},ne):Object.assign({},ne,{from:orig.n});
  const g=gymLogs().find(x=>x.d===dayKey()&&lc(x.ex)===lc(WS.ex[i].n));
  WS.logs[i]=g?(g.sets||[]).slice():[];WS.ids[i]=g?g.id:null;
  WS.skip[i]=false;WS.wd[i]=false;if(i===0){WS.wu0=false;WS.wu=null;}
  WS.set=WS.logs[i].length;WS.flow=false;WS.up=false;
  wsEnter();wsFlip();haptic();
  toast(back?'Back to '+orig.n:'Swapped to '+ne.n+(keep?'':' for today'));
}
ACTS['wsw-pick']=el=>{if(!WS||!WS.alts)return;const k=$('#wsw-keep');wsSwapTo(WS.alts[Number(el.dataset.j)],!!(k&&k.checked));};
ACTS['wsw-save']=()=>{const n=($('#wsw-n').value||'').trim().slice(0,40);if(!n){toast('Type the name of the exercise.');$('#wsw-n').focus();return;}const k=$('#wsw-keep');wsSwapTo({n:n},!!(k&&k.checked));};
ACTS['wsw-back']=()=>{if(!WS)return;const o=progEx(WS.key)[WS.i];if(o)wsSwapTo(o,false);};
ACTS['ws-nodrop']=()=>{if(!WS)return;WS.skip[WS.i]=true;haptic();wsRest(wsNextFrom(WS.i));};
ACTS['ws-prev']=()=>{if(!WS||WS.i===0)return;WS.up=false;WS.i--;WS.skip[WS.i]=false;WS.wd[WS.i]=true;WS.set=Math.min(WS.logs[WS.i].length,Math.max(0,needSets(WS.ex[WS.i])-1));WS.flow=false;wsEnter();wsFlip();};
ACTS['ws-wu']=el=>{if(!WS||!WS.wu)return;const j=Number(el.dataset.j),d=WS.wu.done,k=d.indexOf(j);if(k>-1)d.splice(k,1);else{d.push(j);haptic();}renderWS();};
ACTS['ws-wu-done']=()=>{if(!WS)return;unlock();WS.wu=null;WS.wu0=true;WS.phase='set';WS.flow=false;wsPrefill();beep(988,.18,.24);wsFlip();};
ACTS['ws-dw-done']=()=>{if(!WS)return;unlock();WS.wd[WS.i]=true;haptic();wsRest({i:WS.i,set:0,heavy:true,rest:60});};
ACTS['ws-close']=()=>{
  if(!WS){closeCover();return;}
  const sets=WS.logs.reduce((a,l)=>a+l.length,0),done=WS.phase==='done';
  closeCover();
  if(sets&&!done)toast('Saved '+plural(sets,'set')+'. Carry on any time.');
};
ACTS['ws-then']=()=>{
  if(!WS)return;const f=FLOW(WORKOUTS[WS.key].then);
  if(wsId){clearInterval(wsId);wsId=null;}
  WS=null;if(f)openPlayer(f);
};

/* ---------- progress: every exercise you've logged, your top set over time ---------- */
const e1rm=(w,r)=>w>0&&r>0?w*(1+Math.min(r,12)/30):0;
function exHistory(name){
  const n=lc(name),by={};
  gymLogs().forEach(g=>{if(g.d&&lc(g.ex)===n)(by[g.d]=by[g.d]||[]).push(g);});
  return Object.keys(by).sort().map(d=>{
    const gs=by[d],k=gs[0].k||'w',all=[].concat.apply([],gs.map(g=>g.sets||[])),hv=all.filter(s=>!s.dr),use=hv.length?hv:all;
    const mx=f=>use.length?Math.max.apply(null,use.map(f)):0;
    const v=k==='t'?mx(s=>Number(s.s)||0):(k==='b'?mx(s=>Number(s.r)||0):mx(s=>Number(s.w)||0));
    return {d:d,k:k,v:v,e1:k==='w'?mx(s=>e1rm(Number(s.w)||0,Number(s.r)||0)):0,g:{k:k,sets:all}};
  });
}
const exUnit=k=>k==='t'?'sec':(k==='b'?'reps':'kg');
const exKey=name=>encodeURIComponent(lc(name));
function exTitle(enc){let k;try{k=decodeURIComponent(enc);}catch(e){k=enc;}const g=gymLogs().filter(x=>lc(x.ex)===lc(k)).sort((a,b)=>a.d<b.d?1:-1)[0];return g?g.ex:k;}
const shortD=d=>{const x=parseD(d);return x.getDate()+' '+label(x,{month:'short'});};
function sparkSVG(vals){
  if(vals.length<2)return '';
  const w=64,h=26,mx=Math.max.apply(null,vals),mn=Math.min.apply(null,vals),rg=(mx-mn)||1;
  const X=i=>(3+i*(w-6)/(vals.length-1)).toFixed(1),Y=v=>(h-4-(v-mn)/rg*(h-8)).toFixed(1);
  return '<svg class="spark" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><polyline points="'+vals.map((v,i)=>X(i)+','+Y(v)).join(' ')+'"/><circle cx="'+X(vals.length-1)+'" cy="'+Y(vals[vals.length-1])+'" r="2.6"/></svg>';
}
let lcId=0;
function lineChart(pts,unit){
  if(pts.length<2)return '';
  const W=320,H=164,PL=40,PR=12,PT=16,PB=26,id='lc'+(++lcId);
  const vs=pts.map(p=>p.v),mx=Math.max.apply(null,vs),mn=Math.min.apply(null,vs);
  let hi=mx,lo=mn;if(hi-lo<1){hi+=1;lo=Math.max(0,lo-1);}
  const X=i=>PL+i*(W-PL-PR)/(pts.length-1),Y=v=>PT+(hi-v)*(H-PT-PB)/(hi-lo);
  const P=pts.map((p,i)=>[X(i).toFixed(1),Y(p.v).toFixed(1)]);
  const area='M'+P[0][0]+','+(H-PB)+' L'+P.map(p=>p.join(',')).join(' L')+' L'+P[P.length-1][0]+','+(H-PB)+' Z';
  let ax='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(mx).toFixed(1)+'" y2="'+Y(mx).toFixed(1)+'" class="grid"/><text x="0" y="'+(Y(mx)+4).toFixed(1)+'" class="axis">'+wfmt(mx)+'</text>';
  if(mx!==mn)ax+='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(mn).toFixed(1)+'" y2="'+Y(mn).toFixed(1)+'" class="grid"/><text x="0" y="'+(Y(mn)+4).toFixed(1)+'" class="axis">'+wfmt(mn)+'</text>';
  ax+='<text x="'+PL+'" y="'+(H-6)+'" class="axis">'+esc(shortD(pts[0].d))+'</text><text x="'+(W-PR)+'" y="'+(H-6)+'" class="axis" text-anchor="end">'+esc(shortD(pts[pts.length-1].d))+'</text>';
  return '<div class="chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Top set over '+pts.length+' sessions, in '+unit+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--gym);stop-opacity:.32"/><stop offset="1" style="stop-color:var(--gym);stop-opacity:0"/></linearGradient></defs>'+ax+'<path d="'+area+'" style="fill:url(#'+id+')"/><polyline points="'+P.map(p=>p.join(',')).join(' ')+'" class="line"/>'+P.map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i===P.length-1?5:2.5)+'" class="dot'+(i===P.length-1?' last':'')+'"/>').join('')+'</svg></div>';
}
function progressSec(){
  const last={},from=dkey(addDays(rDate(),-56));
  gymLogs().forEach(g=>{if(!g.ex||!g.d)return;const n=lc(g.ex);if(!last[n]||g.d>last[n].d)last[n]={n:g.ex,d:g.d};});
  const rows=Object.keys(last).filter(n=>last[n].d>=from).map(n=>({n:last[n].n,d:last[n].d,h:exHistory(n).filter(x=>x.d>=from)})).filter(x=>x.h.length>=2&&x.h[0].k!=='wt').sort((a,b)=>a.d<b.d?1:(a.d>b.d?-1:0)).slice(0,6);
  if(!rows.length)return gymLogs().length?sec('Progress','<p class="foot">Log an exercise twice and how it’s going shows up here.</p>'):'';
  return sec('Progress','<div class="card list prog">'+rows.map(x=>{
    const f=x.h[0],l=x.h[x.h.length-1],u=exUnit(l.k),d=Math.round((l.v-f.v)*100)/100;
    return '<a class="row" href="#gym/x/'+exKey(x.n)+'"><span class="rt"><b>'+esc(x.n)+'</b><small>'+wfmt(l.v)+' '+u+(d?'. '+(d>0?'+':'−')+wfmt(Math.abs(d))+' since '+esc(shortD(f.d)):'. Same as '+esc(shortD(f.d)))+'</small></span>'+sparkSVG(x.h.map(y=>y.v))+IC.chev+'</a>';
  }).join('')+'</div>','<span class="meta">8 weeks</span>');
}
PAGES.push({re:/^gym\/x\/(.+)$/,title:m=>exTitle(m[1]),parent:'gym',render:m=>{
  let key;try{key=decodeURIComponent(m[1]);}catch(e){key=m[1];}
  const h=exHistory(key),name=exTitle(m[1]);
  if(!h.length)return '<div class="phead" style="--c:var(--gym)"><span class="lbl">Progress</span><h1>'+esc(name)+'</h1><p>Nothing logged yet.</p></div>';
  const k=h[h.length-1].k,u=exUnit(k),best=h.reduce((b,x)=>x.v>b.v?x:b,h[0]),lst=h[h.length-1];
  const e1=k==='w'?Math.max.apply(null,h.map(x=>x.e1)):0;
  return '<div class="phead" style="--c:var(--gym)"><span class="lbl">Progress</span><h1>'+esc(name)+'</h1><p>'+(k==='w'&&e1>0?'Your estimated one-rep max is about '+wfmt(Math.round(e1*2)/2)+' kg, from your best set.':plural(h.length,'session')+' logged.')+'</p></div>'+
    '<div class="stats3"><div><b>'+wfmt(best.v)+'</b><span>best, '+u+'</span></div><div><b>'+wfmt(lst.v)+'</b><span>last time</span></div><div><b>'+h.length+'</b><span>'+(h.length===1?'session':'sessions')+'</span></div></div>'+
    (h.length>1?sec('Top set','<div class="card">'+lineChart(h.slice(-16).map(x=>({d:x.d,v:x.v})),u)+'</div><p class="foot">Your heaviest set each session'+(k==='t'?', in seconds':(k==='b'?', in reps':''))+'.</p>'):'')+
    sec('Every session','<div class="card list">'+h.slice().reverse().slice(0,24).map(x=>'<div class="row"><span class="rt"><b>'+esc(label(parseD(x.d)))+'</b><small>'+esc(lastSummary(x.g))+'</small></span>'+(x===best&&h.length>1?'<span class="tag" style="--c:var(--gym)">Best</span>':'')+'</div>').join('')+'</div>');
}});
