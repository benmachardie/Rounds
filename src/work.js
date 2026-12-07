/* ---------- Work: a page under Money for shifts, mileage, pay days and the tax return ---------- */
let wJob=null;
function shifts(){return list('dr:shifts');}
function claimFor(mi){return mi<=10000?mi*0.45:4500+(mi-10000)*0.25;}
function shiftForm(){
  const js=jobs();
  if(!wJob||!js.find(j=>j.id===wJob))wJob=js[0]?js[0].id:null;
  if(!js.length)return '<div class="card pad stack"><p class="note muted">Add your jobs in Settings first.</p><button class="btn tinted" type="button" data-act="settings">Open Settings</button></div>';
  return '<div class="chips wrap" role="group" aria-label="Job">'+js.map(j=>'<button type="button" class="chip" data-act="w-job" data-id="'+esc(j.id)+'" aria-pressed="'+(j.id===wJob)+'">'+esc(j.n)+'</button>').join('')+'</div>'+
    '<div class="card list">'+
      '<div class="row inrow"><label for="s-date">Date</label><input type="date" id="s-date" class="in" style="width:auto;padding:7px 11px" value="'+dkey()+'"></div>'+
      '<div class="row"><input id="s-det" class="in" style="background:none;padding:0" placeholder="Shift, like AM, PM or 8h" maxlength="20" autocomplete="off" aria-label="Shift"></div>'+
      '<div class="row"><input id="s-mi" class="in" style="background:none;padding:0" inputmode="decimal" placeholder="Business miles" autocomplete="off" aria-label="Business miles"></div>'+
      '<div class="row"><input id="s-pl" class="in" style="background:none;padding:0" placeholder="Where, like Romford depot" maxlength="40" autocomplete="off" aria-label="Where"></div>'+
    '</div>'+
    '<p class="foot">Business miles are trips to different sites. Your usual drive to your regular workplace doesn’t count.</p>';
}
PAGES.push({re:/^money\/work$/,title:()=>'Work',parent:'money',right:()=>'<button class="nbtn" type="button" data-act="add-shift" aria-label="Log shift">'+IC.plus+'</button>',render:()=>{
  const t=todayD(),ty=taxYearStart(t),tyk=dkey(ty);
  const sh=shifts(),tySh=sh.filter(x=>x.d>=tyk);
  const miles=tySh.reduce((a,x)=>a+(Number(x.mi)||0),0),claim=claimFor(miles);
  const ms=dkey(new Date(t.getFullYear(),t.getMonth(),1));
  const monSh=sh.filter(x=>x.d>=ms).sort((a,b)=>a.d<b.d?1:-1);
  const ps=pays(),tyP=ps.filter(p=>p.d>=tyk);
  const bySrc={};tyP.forEach(p=>{bySrc[p.src]=(bySrc[p.src]||0)+(Number(p.a)||0);});
  const np=nextPays(),f=np[0];
  const days=f?dayDiff(t,f.d):0;
  const tyLabel=ty.getFullYear()+'/'+String(ty.getFullYear()+1).slice(2);
  return lt('Work','Tax year '+tyLabel+', 6 April to 5 April')+
    (f?'<div class="phead" style="--c:var(--work)"><span class="lbl">Next pay</span><h1 class="big" style="font-size:40px;line-height:46px">'+esc(f.when)+'</h1><p>'+esc(f.job)+(days>1?', in '+days+' days':'')+'.</p>'+
      (np.length>1?'<div class="stack" style="margin-top:14px;gap:8px">'+np.slice(1).map(x=>'<div class="inrow"><span>'+esc(x.job)+'</span><span class="rv">'+esc(x.when)+'</span></div>').join('')+'</div>':'')+'</div>':'')+
    '<button class="btn fill" type="button" data-act="add-shift">'+IC.plus+'Log a shift</button>'+
    sec('Mileage','<div class="stats3"><div><b>'+Math.round(miles).toLocaleString('en-GB')+'</b><span>business miles</span></div><div><b>'+money(claim,0)+'</b><span>you can claim</span></div><div><b>'+money(claim*0.26,0)+'</b><span>tax saved, roughly</span></div></div><p class="foot">45p a mile for the first 10,000, then 25p. Roughly 26p of tax saved for every £1 you claim.</p>')+
    sec(esc(label(t,{month:'long'})),monSh.length?'<div class="card list">'+monSh.map(x=>'<div class="row"><span class="rt"><b>'+esc(x.job)+(x.det?', '+esc(x.det):'')+'</b><small>'+esc(label(parseD(x.d)))+(x.pl?', '+esc(x.pl):'')+(Number(x.mi)?', '+esc(x.mi)+' miles':'')+'</small></span>'+delBtn('s-del',x.id)+'</div>').join('')+'</div>':'<div class="card"><p class="empty">No shifts logged this month. Tap Log a shift after each one.</p></div>',monSh.length?meta(plural(monSh.length,'shift')):'')+
    sec('Pay this tax year',(tyP.length?'<div class="card list">'+Object.keys(bySrc).map(k=>'<div class="row"><span class="rt"><b>'+esc(k)+'</b></span><span class="rv strong num">'+money(bySrc[k])+'</span></div>').join('')+'</div><p class="foot">'+money(tyP.reduce((a,p)=>a+(Number(p.a)||0),0))+' in total from pay you’ve saved on the Money tab.</p>':'<div class="card"><p class="empty">Pay you save on the Money tab shows up here.</p></div>')+
      (ps.length?'<div class="card list">'+ps.slice().sort((a,b)=>a.d<b.d?1:-1).slice(0,30).map(p=>'<div class="row"><span class="rt"><b>'+esc(p.src)+'</b><small>'+esc(label(parseD(p.d)))+(p.tax?', '+money(p.tax)+' for tax':'')+'</small></span><span class="rv num">'+money(p.a)+'</span>'+delBtn('p-del',p.id)+'</div>').join('')+'</div>':''))+
    sec('For your tax return','<button class="btn tinted" type="button" data-act="export-csv">Export shifts and pay</button><p class="foot">Makes a spreadsheet file you can send to an accountant or to Claude.</p>');
}});
ACTS['add-shift']=el=>{
  if(!jobs().length){openSettings();return;}
  openSheet({title:'Log Shift',action:['Save','s-save'],body:'<div class="stack">'+shiftForm()+'</div>'},el);
};
ACTS['w-job']=el=>{wJob=el.dataset.id;$$('[data-act="w-job"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));};
ACTS['s-save']=()=>{
  const j=jobs().find(x=>x.id===wJob);
  if(!j){toast('Pick a job first.');return;}
  const root=$('#sheet-b');
  const q=id=>root.querySelector(id)||{value:''};
  const d=(q('#s-date').value||'').slice(0,10),mi=num(q('#s-mi').value);
  const item={id:uid(),d:isoOK(d)?d:dkey(),job:j.n,det:(q('#s-det').value||'').trim().slice(0,20),mi:Number.isFinite(mi)&&mi>0?Math.round(mi*10)/10:0,pl:(q('#s-pl').value||'').trim().slice(0,40)};
  const arr=shifts();arr.push(item);S.set('dr:shifts',arr);
  closeSheet();haptic();renderAll();
  toast('Saved '+j.n+' shift',()=>{S.set('dr:shifts',shifts().filter(x=>x.id!==item.id));});
};
ACTS['s-del']=el=>{
  const arr=shifts(),item=arr.find(x=>x.id===el.dataset.id);
  S.set('dr:shifts',arr.filter(x=>x.id!==el.dataset.id));renderAll();
  if(item)toast('Deleted shift',()=>{const a2=shifts();a2.push(item);S.set('dr:shifts',a2);});
};
ACTS['p-del']=el=>{
  const arr=pays(),item=arr.find(x=>x.id===el.dataset.id);
  S.set('dr:pays',arr.filter(x=>x.id!==el.dataset.id));renderAll();
  if(item)toast('Deleted '+money(item.a)+' pay',()=>{const a2=pays();a2.push(item);S.set('dr:pays',a2);});
};
function csvCell(c){c=String(c==null?'':c);if(/^[=+\-@]/.test(c))c="'"+c;return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}
ACTS['export-csv']=async()=>{
  const rows=[['type','date','job_or_source','shift','business_miles','place','amount','tax_set_aside']];
  shifts().slice().sort((a,b)=>a.d<b.d?-1:1).forEach(x=>rows.push(['shift',x.d,x.job,x.det||'',x.mi||'',x.pl||'','','']));
  pays().slice().sort((a,b)=>a.d<b.d?-1:1).forEach(p=>rows.push(['pay',p.d,p.src,'','','',p.a,p.tax||0]));
  const csv=rows.map(r=>r.map(csvCell).join(',')).join('\n');
  const r=await shareOrCopy(csv,'rounds-work-'+dkey()+'.csv','text/csv');
  toast(r==='copied'?'Copied. Paste it into a message or Notes.':r==='shared'?'Exported.':r==='cancelled'?'Cancelled.':'This phone won’t let me export. Try Settings, then Back up.');
};
