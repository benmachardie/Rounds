/* ---------- Settings, backup, restore ---------- */
function payRuleLabel(p){p=p||{};if(p.type==='weekly')return 'Paid every '+DOWL[p.dow==null?5:p.dow];if(p.type==='every28')return 'Paid every 4 weeks';return 'No set pay day';}
function grp(title,inner,foot){return '<div class="sec"><p class="gh">'+title+'</p>'+inner+(foot?'<p class="foot">'+foot+'</p>':'')+'</div>';}
function inRow(lbl,id,val,attrs){return '<div class="row inrow"><label for="'+id+'">'+lbl+'</label><input id="'+id+'" class="in" style="width:130px;text-align:right" value="'+esc(val)+'" '+(attrs||'')+'></div>';}
function settingsBody(){
  const s=settings(),js=jobs(),bills=list('dr:bills').slice().sort((a,b)=>a.d-b.d),t=times();
  const lastB=S.get('dr:lastBackup','');
  return grp('Basics','<div class="card list">'+
      inRow('Your name','st-name',s.name,'maxlength="20" autocomplete="given-name" placeholder="Optional"')+
      inRow('Weekly limit (£)','st-limit',s.limit,'inputmode="decimal" autocomplete="off"')+
    '</div><button class="btn tinted" type="button" data-act="st-money">Save</button>','Your name is only used to say hello on the Today tab.')+
    grp('Sleep','<div class="card pad stack"><div class="inrow"><span>Sleep goal</span><span class="rv">Lights out '+t.lights+'</span></div><div class="segc" role="group" aria-label="Sleep goal">'+SLEEPS.map(m=>'<button type="button" data-act="sleep" data-m="'+m+'" aria-pressed="'+(m===t.sleep)+'">'+sleepShort(m)+'</button>').join('')+'</div></div>','Lights out is worked out from when you leave, which you set each night on the Today tab.')+
    grp('Motion','<div class="card pad"><div class="segc" role="group" aria-label="Motion"><button type="button" data-act="motion" data-v="full" aria-pressed="'+(s.motion==='full')+'">Full</button><button type="button" data-act="motion" data-v="calm" aria-pressed="'+(s.motion==='calm')+'">Reduced</button></div></div>','Full gives you the iOS-style slides and zooms, even if Reduce Motion is on for the rest of your phone. Reduced keeps it to gentle fades.')+
    grp('Jobs',(js.length?'<div class="card list">'+js.map(j=>'<div class="row"><span class="rt"><b>'+esc(j.n)+'</b><small>'+(j.se?'Self-employed, 30% to your tax saver':'Payroll, tax already taken')+'. '+esc(payRuleLabel(j.pay))+'.</small></span>'+delBtn('job-del',j.id)+'</div>').join('')+'</div>':'')+
      '<div class="card list">'+
        '<div class="row"><input id="j-name" class="in" style="background:none;padding:0" maxlength="24" placeholder="New job name" autocomplete="off" aria-label="Job name"></div>'+
        '<div class="row inrow"><span>Self-employed</span><label class="switch"><input type="checkbox" id="j-se" checked aria-label="Self-employed"><i></i></label></div>'+
        '<div class="row inrow"><label for="j-pay">Pay day</label><select id="j-pay" class="in" style="width:auto;padding:7px 11px"><option value="none">No set day</option><option value="weekly">Every Friday</option><option value="every28">Every 4 weeks</option></select></div>'+
        '<div class="row inrow"><label for="j-anchor">A past pay date</label><input type="date" id="j-anchor" class="in" style="width:auto;padding:7px 11px"></div>'+
      '</div><button class="btn tinted" type="button" data-act="job-add">Add Job</button>','Self-employed pay puts 30% aside for tax. For every 4 weeks, add any date you got paid.')+
    grp('Bills',(bills.length?'<div class="card list">'+bills.map(b=>'<div class="row"><span class="day">'+ord(b.d)+'</span><span class="rt"><b>'+esc(b.n)+'</b></span><span class="rv num">'+money(b.a)+'</span>'+delBtn('bill-del',b.id)+'</div>').join('')+'</div>':'')+
      '<div class="card list">'+
        '<div class="row"><input id="b-name" class="in" style="background:none;padding:0" maxlength="30" placeholder="New bill name" autocomplete="off" aria-label="Bill name"></div>'+
        inRow('Day of month','b-day','','inputmode="numeric" placeholder="1 to 31" autocomplete="off"')+
        inRow('Amount (£)','b-amt','','inputmode="decimal" placeholder="0.00" autocomplete="off"')+
      '</div><button class="btn tinted" type="button" data-act="bill-add">Add Bill</button>')+
    grp('Gym split','<div class="card list">'+[1,2,3,4,5,6,0].map(d=>'<div class="row"><span class="day">'+DOW[d]+'</span><input id="split-'+d+'" class="in" style="background:none;padding:0" maxlength="30" value="'+esc(s.split[d]||'')+'" autocomplete="off" aria-label="'+DOWL[d]+' session"></div>').join('')+'</div><button class="btn tinted" type="button" data-act="split-save">Save Split</button>','The workout for each day comes from the name: back, chest, shoulders, core, arms, legs or skill. Type Rest for a day off.')+
    grp('Sound','<div class="card list"><div class="row inrow"><span>Beeps during timers</span><label class="switch"><input type="checkbox" id="st-sound" '+(soundOn?'checked':'')+' aria-label="Beeps"><i></i></label></div></div>','Beeps need your ringer on.')+
    grp('Backup','<div class="card list">'+
        '<button class="row" type="button" data-act="backup" style="color:var(--tint)">Back Up Now</button>'+
        '<label class="row filebtn" style="color:var(--tint);cursor:pointer">Restore from a File<input type="file" id="restore-file" accept=".json,application/json,text/plain"></label>'+
      '</div>'+
      '<details class="card pad"><summary style="cursor:pointer;color:var(--tint)">Paste a backup instead</summary><div class="stack" style="margin-top:12px"><textarea id="restore-text" class="in" rows="4" placeholder="Paste your backup here"></textarea><button class="btn tinted" type="button" data-act="restore-paste">Restore</button></div></details>'+
      '<p class="foot" id="bk-msg" role="status">Everything is saved on this phone only.'+(lastB?' Last backup: '+esc(label(parseD(lastB),{day:'numeric',month:'long'}))+'.':' Back up now and then.')+'</p>')+
    '<div class="sec" id="reset-zone"><div class="card list"><button class="row" type="button" data-act="reset-ask" style="color:var(--red);justify-content:center">Delete All Data</button></div></div>';
}
function openSettings(src){openSheet({title:'Settings',done:true,body:settingsBody()},src);}
function refreshSettings(){const b=$('#sheet-b');if(!b||sheet.hidden)return;const y=b.scrollTop;b.innerHTML=settingsBody();b.scrollTop=y;}
ACTS.settings=el=>openSettings(el);
ACTS.sleep=el=>{S.set('dr:sleep',Number(el.dataset.m));renderAll();refreshSettings();};
ACTS.motion=el=>{saveSettings({motion:el.dataset.v==='calm'?'calm':'full'});applyMotion();renderSky(true);refreshSettings();toast(el.dataset.v==='calm'?'Reduced motion on':'Full motion on');};
ACTS['st-money']=()=>{
  const lim=num($('#st-limit').value);
  const nm=(($('#st-name')||{}).value||'').trim().slice(0,20);
  if(!Number.isFinite(lim)||lim<=0){toast('Set a weekly limit above £0.');return;}
  saveSettings({name:nm,limit:round2(lim)});
  haptic();renderAll();refreshSettings();toast('Saved');
};
ACTS['job-add']=()=>{
  const n=($('#j-name').value||'').trim().slice(0,24);
  if(!n){toast('Give the job a name.');return;}
  const type=$('#j-pay').value,anchor=($('#j-anchor').value||'').slice(0,10);
  let pay={type:'none'};
  if(type==='weekly')pay={type:'weekly',dow:5};
  if(type==='every28'){if(!isoOK(anchor)){toast('Add a date you got paid.');return;}pay={type:'every28',anchor:anchor};}
  const arr=jobs();arr.push({id:uid(),n:n,se:$('#j-se').checked,pay:pay});S.set('dr:jobs',arr);
  renderAll();refreshSettings();toast('Added '+n);
};
ACTS['job-del']=el=>{
  const before=jobs(),item=before.find(j=>j.id===el.dataset.id);
  S.set('dr:jobs',before.filter(j=>j.id!==el.dataset.id));renderAll();refreshSettings();
  if(item)toast('Removed '+item.n,()=>{S.set('dr:jobs',before);refreshSettings();});
};
ACTS['bill-add']=()=>{
  const n=($('#b-name').value||'').trim().slice(0,30),d=Math.round(num($('#b-day').value)),a=num($('#b-amt').value);
  if(!n){toast('Give the bill a name.');return;}
  if(!(d>=1&&d<=31)){toast('Day of month must be 1 to 31.');return;}
  if(!Number.isFinite(a)||a<0){toast('Type the amount.');return;}
  const arr=list('dr:bills');arr.push({id:uid(),n:n,d:d,a:round2(a)});S.set('dr:bills',arr);
  renderAll();refreshSettings();toast('Added '+n);
};
ACTS['bill-del']=el=>{
  const before=list('dr:bills'),item=before.find(b=>b.id===el.dataset.id);
  S.set('dr:bills',before.filter(b=>b.id!==el.dataset.id));renderAll();refreshSettings();
  if(item)toast('Removed '+item.n,()=>{S.set('dr:bills',before);refreshSettings();});
};
ACTS['split-save']=()=>{
  const sp={};[0,1,2,3,4,5,6].forEach(d=>{sp[d]=(($('#split-'+d)||{}).value||'').trim().slice(0,30)||'Rest';});
  saveSettings({split:sp});renderAll();refreshSettings();toast('Split saved');
};

/* backup */
function exportData(){const data={};S.keys().forEach(k=>{data[k]=S.get(k,null);});return JSON.stringify({app:'rounds',v:4,at:new Date().toISOString(),data:data});}
async function shareOrCopy(text,filename,mime){
  if(window.ROUNDS_PWA&&navigator.canShare&&typeof File==='function'){
    try{const f=new File([text],filename,{type:mime});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:filename});return 'shared';}}
    catch(e){if(e&&e.name==='AbortError')return 'cancelled';}
  }
  try{await navigator.clipboard.writeText(text);return 'copied';}catch(e){}
  return 'manual';
}
ACTS.backup=async()=>{
  const txt=exportData();
  const r=await shareOrCopy(txt,'rounds-backup-'+dkey()+'.json','application/json');
  if(r==='shared'||r==='copied')S.set('dr:lastBackup',dkey());
  const m=$('#bk-msg');if(!m)return;
  if(r==='copied')m.textContent='Backup copied. Paste it into Notes or send it to yourself.';
  else if(r==='shared')m.textContent='Backup saved.';
  else if(r==='cancelled')m.textContent='Backup cancelled.';
  else{const ta=$('#restore-text');if(ta){ta.closest('details').open=true;ta.value=txt;ta.focus();ta.select();}m.textContent='Copy the text in the box and keep it somewhere safe.';}
};
function importText(txt){
  let o;try{o=JSON.parse(String(txt).trim());}catch(e){return 'That doesn’t look like a backup. Copy the whole thing and try again.';}
  const data=o&&o.data&&typeof o.data==='object'?o.data:null;
  if(!data)return 'That doesn’t look like a backup.';
  let n=0;Object.keys(data).forEach(k=>{if(k.indexOf('dr:')===0){S.set(k,data[k]);n++;}});
  return n?'':'There was nothing to restore in that.';
}
function afterRestore(err){
  const m=$('#bk-msg');if(err){if(m)m.textContent=err;return;}
  soundOn=S.get('dr:sound',true)!==false;
  migrate(true);applyMotion();renderSky(true);
  sheetSrc=null;closeSheet();haptic();renderAll();toast('Restored');
}
ACTS['restore-paste']=()=>afterRestore(importText((($('#restore-text')||{}).value)||''));
ACTS['reset-ask']=()=>{const z=$('#reset-zone');if(z)z.innerHTML='<div class="card list"><div class="row"><span class="rt"><b>Delete everything?</b><small>This removes all your data from this phone and can’t be undone.</small></span></div><button class="row" type="button" data-act="reset-do" style="color:var(--red);justify-content:center;font-weight:600">Delete Everything</button><button class="row" type="button" data-act="reset-cancel" style="color:var(--tint);justify-content:center">Keep My Data</button></div>';};
ACTS['reset-cancel']=()=>refreshSettings();
ACTS['reset-do']=()=>{S.keys().forEach(k=>S.del(k));S.set('dr:seeded',true);applyMotion();sheetSrc=null;closeSheet();renderAll();toast('Everything deleted');};
