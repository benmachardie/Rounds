/* ---------- the sky: follows the real sun over London. Stars and a moon at night, a striped sun at dawn and dusk, palms on the skyline ---------- */
function sunTimes(d){
  d=d||new Date();
  const lat=51.5,lon=-0.12,rad=Math.PI/180;
  const N=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(d.getFullYear(),0,0))/86400000);
  const g=2*Math.PI/365*(N-1);
  const eqt=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const c=Math.cos(90.833*rad)/(Math.cos(lat*rad)*Math.cos(dec))-Math.tan(lat*rad)*Math.tan(dec);
  const ha=Math.acos(Math.max(-1,Math.min(1,c)))/rad;
  const tz=-d.getTimezoneOffset();
  return {rise:720-4*(lon+ha)-eqt+tz,set:720-4*(lon-ha)-eqt+tz};
}
function skyPhase(m){
  const s=sunTimes();m=m==null?nowMin():m;
  if(m<s.rise-45||m>s.set+50)return 'night';
  if(m<s.rise+50)return 'dawn';
  if(m>s.set-55)return 'dusk';
  return 'day';
}
const SKIES={
  night:{stops:[['0','#03041A'],['.5','#0B0930'],['.85','#24104A'],['1','#3A1250']],clk:'linear-gradient(180deg,#FFFFFF 0%,#D9CCFF 100%)',glow:'rgba(160,120,255,.45)',palm:'#07040F'},
  dawn:{stops:[['0','#141547'],['.45','#5E2A7E'],['.74','#FF5E7E'],['1','#FFC27A']],clk:'linear-gradient(180deg,#FFF3E6 0%,#FFB0C8 100%)',glow:'rgba(255,120,150,.45)',palm:'#120818'},
  day:{stops:[['0','#061F3F'],['.55','#0D5A86'],['1','#2FB8C9']],clk:'linear-gradient(180deg,#FFFFFF 0%,#BDF6FF 100%)',glow:'rgba(45,226,230,.35)',palm:'#04121C'},
  dusk:{stops:[['0','#1A0838'],['.4','#6E1A78'],['.66','#FF2E88'],['.84','#FF7A45'],['1','#FFC94D']],clk:'linear-gradient(180deg,#FFE7A3 0%,#FF7AB8 100%)',glow:'rgba(255,46,136,.5)',palm:'#12061C'}
};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function palmSVG(x,base,h,lean,sc,fill){
  const tx=x+lean,ty=base-h,w0=7*sc,w1=3*sc,cx=x+lean*0.25,f=n=>n.toFixed(1);
  let d='M'+f(x-w0)+' '+base+'Q'+f(cx-w0*.5)+' '+f(base-h*.55)+' '+f(tx-w1)+' '+f(ty)+'L'+f(tx+w1)+' '+f(ty)+'Q'+f(cx+w0*.5)+' '+f(base-h*.55)+' '+f(x+w0)+' '+base+'Z';
  [-178,-150,-122,-95,-68,-38,-10,14].forEach((a,i)=>{
    const L=(i===3||i===4?50:64)*sc,r=a*Math.PI/180;
    const ex=tx+L*Math.cos(r),ey=ty+L*Math.sin(r)*.7+L*.42;
    const mx=(tx+ex)/2,my=(ty+ey)/2-L*.2;
    const nx=-(ey-ty),ny=(ex-tx),nl=Math.hypot(nx,ny)||1,w=L*.17;
    d+='M'+f(tx)+' '+f(ty)+'Q'+f(mx+nx/nl*w)+' '+f(my+ny/nl*w)+' '+f(ex)+' '+f(ey)+'Q'+f(mx-nx/nl*w*.35)+' '+f(my-ny/nl*w*.35)+' '+f(tx)+' '+f(ty)+'Z';
  });
  return '<path d="'+d+'" fill="'+fill+'"/>';
}
let skyKey=null;
function renderSky(force){
  const ph=skyPhase(),k=ph+(calm()?'c':'');
  if(!force&&k===skyKey)return;
  skyKey=k;
  const sk=SKIES[ph],R=rng(20261130);
  let s='<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1">'+sk.stops.map(x=>'<stop offset="'+x[0]+'" stop-color="'+x[1]+'"/>').join('')+'</linearGradient>'+
    '<linearGradient id="sunl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE38A"/><stop offset=".55" stop-color="#FF8A3D"/><stop offset="1" stop-color="#FF2E88"/></linearGradient>'+
    '<radialGradient id="sunglow"><stop offset="0" stop-color="#FF7A45" stop-opacity=".55"/><stop offset="1" stop-color="#FF2E88" stop-opacity="0"/></radialGradient>'+
    '<radialGradient id="moonglow"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".32"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient>'+
    '<linearGradient id="shootg" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>'+
    '<mask id="moonm"><circle cx="318" cy="84" r="19" fill="#fff"/><circle cx="327" cy="77" r="16.5" fill="#000"/></mask>'+
    '<mask id="sunm"><rect width="400" height="430" fill="#fff"/>'+[0,1,2,3,4,5,6].map(i=>'<rect x="0" y="'+(318+i*13)+'" width="400" height="'+(2+i*1.6).toFixed(1)+'" fill="#000"/>').join('')+'</mask></defs>'+
    '<rect width="400" height="430" fill="url(#skyg)"/>';
  if(ph==='night'||ph==='dawn'){
    const n=ph==='night'?95:28,maxY=ph==='night'?320:130;
    for(let i=0;i<n;i++){
      const x=R()*400,y=R()*maxY,big=R()<.12,r=big?1.2+R()*.7:.35+R()*.7,o=(ph==='night'?.35:.18)+R()*.55,twk=R()<.2,dd=3+R()*4,dl=R()*6;
      if(ph==='night'&&Math.hypot(x-318,y-84)<34)continue;
      s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(2)+'" fill="#fff" opacity="'+o.toFixed(2)+'"'+(twk&&!calm()?' class="tw" style="--d:'+dd.toFixed(1)+'s;--dl:-'+dl.toFixed(1)+'s"':'')+'/>';
    }
  }
  if(ph==='night'){
    s+='<circle cx="318" cy="84" r="64" fill="url(#moonglow)"/><circle cx="318" cy="84" r="19" fill="#FFF3D1" mask="url(#moonm)"/>';
    if(!calm())s+='<g class="shoot"><line x1="356" y1="36" x2="398" y2="18" stroke="url(#shootg)" stroke-width="1.6" stroke-linecap="round"/></g>';
  }
  if(ph==='dusk'||ph==='dawn'){
    const cy=ph==='dusk'?350:372,r=ph==='dusk'?86:70;
    s+='<circle cx="292" cy="'+cy+'" r="'+(r*2)+'" fill="url(#sunglow)"/><circle class="sunpulse" cx="292" cy="'+cy+'" r="'+r+'" fill="url(#sunl)" mask="url(#sunm)"/>';
  }
  if(ph==='day')s+='<circle cx="330" cy="60" r="120" fill="url(#moonglow)" opacity=".7"/>';
  s+=palmSVG(352,440,196,-28,1.05,sk.palm)+palmSVG(396,440,150,-10,.82,sk.palm);
  const el=$('#sky');
  if(el)el.innerHTML='<svg viewBox="0 0 400 430" preserveAspectRatio="xMidYMax slice">'+s+'</svg>';
  document.documentElement.style.setProperty('--clk',sk.clk);
  document.documentElement.style.setProperty('--clkglow',sk.glow);
  document.documentElement.dataset.sky=ph;
}
