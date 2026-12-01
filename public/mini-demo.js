(()=>{"use strict";const root=document.querySelector('.parry-stage');if(!root)return;const get=n=>root.querySelector('[data-'+n+']'),arena=root.querySelector('.parry-arena'),symbol=arena.querySelector('.parry-symbol');let round=0,score=0,state='idle',timer=null,deadline=0,openedAt=0,reactionTimes=[],outcomes=[];const windows={relaxed:1400,standard:900,expert:550};const opponent=get('opponent-image'),opponents=[['cyber-ninja.png','Cyber ninja'],['drone.png','Drone'],['blossom-samurai.png','Blossom samurai'],['drone.png','Drone'],['cyber-ninja.png','Cyber ninja']];function setOpponent(){const [file,label]=opponents[Math.min(round,4)];opponent.src=opponent.dataset.artBase+file;get('opponent-name').textContent=label;}
const recap=document.createElement('p');get('result-time').after(recap);
function cancel(){if(timer!==null)clearTimeout(timer);timer=null;}
function show(s,cue,message){state=s;arena.dataset.state=s;get('parry-cue').textContent=cue;symbol.textContent={idle:'◇',wait:'◆',open:'✦',hit:'✓',miss:'×',done:'★'}[s];get('parry-round').textContent=round===5?'Training complete':'Round '+(round+1)+' / 5';get('parry-score').textContent=score+' / 5 parries';get('parry-status').textContent=message;get('start').disabled=!['idle','hit','miss'].includes(s)||round===5;get('beat').disabled=!(s==='wait'&&get('practice').checked);get('parry').disabled=!['wait','open'].includes(s);get('practice').disabled=!(s==='idle'&&round===0);get('difficulty').disabled=get('practice').checked||!(s==='idle'&&round===0);get('result').hidden=s!=='done';if(s==='done'){get('result-score').textContent=score+' of 5 successful parries';recap.textContent='Round results: '+outcomes.map((hit,i)=>(i+1)+': '+(hit?'Parry':'Miss')).join(' · ');get('result-time').textContent=reactionTimes.length?'Average successful response: '+Math.round(reactionTimes.reduce((a,b)=>a+b,0)/reactionTimes.length)+' ms · fastest: '+Math.round(Math.min(...reactionTimes))+' ms (browser estimates).':get('practice').checked?'Untimed practice — no reaction time measured.':'No timed parries completed.';}}
function finish(hit,message,at=performance.now()){const restoreFocus=[get('start'),get('beat'),get('parry')].includes(document.activeElement);cancel();outcomes.push(hit);if(hit){score++;if(state==='open'&&!get('practice').checked)reactionTimes.push(Math.max(0,at-openedAt));}round++;if(round===5){const mode=get('practice').checked?'practice':get('difficulty').value;personalRecords.record(Object.hasOwn(windows,mode)?mode:'practice',score,reactionTimes.length?Math.round(Math.min(...reactionTimes)):0);show('done','Training complete',message+' Final score: '+score+' / 5.');if(restoreFocus)resultHeading.focus();}else{show(hit?'hit':'miss',hit?'Parry!':'Try again',message+' Start the next round.');if(restoreFocus)get('start').focus();}}
function open(){if(state!=='wait')return;show('open','PARRY NOW','Strike cue! Press Parry.');if(!get('practice').checked){const duration=windows[get('difficulty').value]||windows.standard;openedAt=performance.now();deadline=openedAt+duration;timer=setTimeout(()=>{if(state==='open')finish(false,'The opening passed.');},duration);}}
get('start').addEventListener('click',()=>{if(round>=5||!['idle','hit','miss'].includes(state))return;cancel();setOpponent();show('wait','WAIT','Watch for the strike cue.');if(get('practice').checked)get('beat').focus();else{get('parry').focus();timer=setTimeout(open,700+Math.floor(Math.random()*601));}});
get('beat').addEventListener('click',()=>{if(get('practice').checked&&state==='wait'){open();get('parry').focus();}});
get('parry').addEventListener('click',()=>{if(state==='wait'){finish(false,'Too early!');return}if(state==='open'){const at=performance.now(),hit=get('practice').checked||at<=deadline;finish(hit,hit?'Perfect parry!':'Too late!',at);}});
get('reset').addEventListener('click',()=>{cancel();round=0;score=0;reactionTimes=[];outcomes=[];setOpponent();show('idle','Ready?','Choose a mode and start.');get('start').focus();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!get('practice').checked&&['wait','open'].includes(state)){cancel();show('idle','Ready?','Round paused while the page was hidden. Start again.');}});
get('practice').addEventListener('change',()=>show('idle','Ready?','Choose a mode and start.'));show('idle','Ready?','Choose a mode and start.');

/* Keep the result and retry action in a natural keyboard reading order. */
const resultHeading=get('result').querySelector('h3');
resultHeading.tabIndex=-1;
const replayButton=document.createElement('button');replayButton.type='button';replayButton.className='demo-replay-button';replayButton.textContent='Play again';
replayButton.addEventListener('click',()=>get('reset').click());
get('result').append(replayButton);

/* Personal demo records. Fixed, anonymous numeric summaries only. */
function makeDemoRecords(mount){
 const rules={"practice":{"label":"Untimed practice","single":"run","plural":"runs","min":0,"max":5,"direction":"max","metric":"/5 parries","detail":"","detailMax":1400},"relaxed":{"label":"Relaxed timed","single":"run","plural":"runs","min":0,"max":5,"direction":"max","metric":"/5 parries","detail":" ms fastest successful parry","detailMax":1400},"standard":{"label":"Standard timed","single":"run","plural":"runs","min":0,"max":5,"direction":"max","metric":"/5 parries","detail":" ms fastest successful parry","detailMax":1400},"expert":{"label":"Expert timed","single":"run","plural":"runs","min":0,"max":5,"direction":"max","metric":"/5 parries","detail":" ms fastest successful parry","detailMax":1400}};
 const storageKey="kira.web-demo.records.v1";
 const persistent=true;
 let records=Object.create(null), saving=false;
 const panel=document.createElement('section'), heading=document.createElement('h3'), note=document.createElement('p'), summary=document.createElement('div'), feedback=document.createElement('p'), clear=document.createElement('button');
 panel.className='demo-personal-records';summary.className='demo-record-grid';
 heading.textContent="Training insignia";
 note.textContent=persistent?'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.':'Records are only kept in this open page. No browser storage or native rewards.';
 summary.setAttribute('aria-live','polite');feedback.setAttribute('role','status');
 clear.type='button';clear.textContent=persistent?'Clear records and turn off saving':'Clear page records';
 const save=document.createElement('button');save.type='button';save.textContent='Save records on this device';
 panel.append(heading,note,summary);
 if(persistent)panel.append(save);
 panel.append(clear,feedback);mount.append(panel);
 const bounded=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 function clean(value){
  const next=Object.create(null);
  if(!value||typeof value!=='object'||Array.isArray(value))return next;
  for(const name of Object.keys(rules)){
   const v=value[name], rule=rules[name];
   if(Array.isArray(v)&&v.length===3&&bounded(v[0],1,1000000)&&bounded(v[1],rule.min,rule.max)&&bounded(v[2],0,rule.detailMax))next[name]=v.slice();
  }
  return next;
 }
 function load(){
  try{
   const raw=window.localStorage.getItem(storageKey);
   if(!raw)return null;
   const data=JSON.parse(raw);
   return data?.version===1&&data.optIn===true?clean(data.records):null;
  }catch{return null;}
 }
 function write(){
  try{window.localStorage.setItem(storageKey,JSON.stringify({version:1,optIn:true,records}));return true;}catch{return false;}
 }
 function render(){
  const entries=Object.keys(rules).filter(name=>records[name]);
  summary.replaceChildren();
  const milestones=["First mission","Steady reflexes","Training veteran"];
  for(const name of Object.keys(rules)){
   const rule=rules[name], record=records[name], count=record?.[0]||0;
   const card=document.createElement('div'), title=document.createElement('strong'), detail=document.createElement('span'), track=document.createElement('div');
   card.className='demo-record-card';title.className='demo-record-title';title.textContent=rule.label;detail.className='demo-record-detail';
   let text=count?count+' '+(count===1?rule.single:rule.plural):'Not completed yet';
   if(record&&rule.metric){const best=record[1], extra=record[2];text+=' · best '+best+rule.metric+(rule.detail&&best>0?' ('+extra+rule.detail+')':'');}
   detail.textContent=text;track.className='demo-milestone-track';
   [1,3,10].forEach((target,i)=>{
    const stamp=document.createElement('span');stamp.className='demo-milestone';stamp.dataset.earned=String(count>=target);
    stamp.textContent=(count>=target?'✓ ':'○ ')+milestones[i]+' · '+Math.min(count,target)+'/'+target;
    stamp.setAttribute('aria-label',milestones[i]+': '+(count>=target?'earned':count+' of '+target+' completions'));
    track.append(stamp);
   });
   card.append(title,detail,track);summary.append(card);
  }
  save.hidden=saving;clear.disabled=!entries.length&&!saving&&!persistent;
  note.textContent=persistent?(saving?'Saving enabled: these anonymous records are stored in this browser until you clear them.':'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.'):'Records are only kept in this open page. No browser storage or native rewards.';
 }
 function record(name,best=0,detail=0){
  if(!Object.hasOwn(rules,name))return;
  const rule=rules[name];
  if(!bounded(best,rule.min,rule.max)||!bounded(detail,0,rule.detailMax))return;
  if(saving&&load()===null){saving=false;feedback.textContent='Saved records are no longer available. Continuing in this page only.';}
  const old=records[name], improved=!old||(rule.direction==='min'?best<old[1]:best>old[1])||(best===old[1]&&detail<old[2]);
  records[name]=[Math.min(1000000,(old?.[0]||0)+1),improved?best:old[1],improved?detail:old[2]];
  if(saving&&!write()){saving=false;feedback.textContent='Could not save this result. It remains in this page; a previous saved copy may still exist.';}
  else if(improved&&rule.metric)feedback.textContent=old?'New personal best for '+rule.label+'!':'First personal best for '+rule.label+'!';
  else feedback.textContent='';
  render();
 }
 if(persistent){
  const loaded=load();if(loaded!==null){records=loaded;saving=true;}
  save.addEventListener('click',()=>{saving=write();feedback.textContent=saving?'Saving enabled on this device.':'Browser storage is unavailable. Records stay in this page.';render();});
  window.addEventListener('storage',event=>{
   if(event.key!==storageKey&&event.key!==null)return;
   if(!saving)return;
   const loaded=load();
   if(loaded===null){saving=false;records=Object.create(null);feedback.textContent='Saved records were cleared in another tab.';}
   else records=loaded;
   render();
  });
 }
 clear.addEventListener('click',()=>{
  let removed=true;
  if(persistent){try{window.localStorage.removeItem(storageKey);}catch{removed=false;}}
  saving=false;records=Object.create(null);feedback.textContent=removed?'Records cleared.':'Page records cleared; browser storage could not be cleared. Use your browser site-data settings.';render();
 });
 render();return {record};
}

const personalRecords=makeDemoRecords(root);

/* Optional guided-play knowledge check: independent of the actual demo. */
function makePlayGuide(mount){
 const lessons=[["The arena says WAIT. What should you do?","The parry opening has not started yet.",["Parry immediately","Wait for the strike cue","Restart every time"],1,"A parry before the opening counts as a miss."],["The arena says PARRY NOW. Which action fits?","Use the Parry button during the opening.",["Change difficulty","Start a new round","Parry"],2,"Timed modes have a limited opening. Untimed practice lets you learn the sequence without a timer."],["How can you learn the controls without a countdown?","Untimed practice lets you advance the cue yourself.",["Choose untimed practice","Choose expert mode","Wait for the page to reload"],0,"Select practice before starting the first round. Timed records and practice records stay separate."]];
 const guide=document.createElement('details'), title=document.createElement('summary'), body=document.createElement('div'), label=document.createElement('p'), question=document.createElement('h3'), context=document.createElement('p'), choices=document.createElement('div'), feedback=document.createElement('p'), next=document.createElement('button'), restart=document.createElement('button');
 guide.className='demo-play-guide';title.textContent="Combat academy · 3 quick lessons";body.className='demo-guide-body';label.className='demo-guide-label';question.tabIndex=-1;choices.className='demo-guide-choices';feedback.className='demo-guide-feedback';feedback.setAttribute('role','status');next.type=restart.type='button';restart.textContent='Restart lessons';
 guide.append(title,body);body.append(label,question,context,choices,feedback,next,restart);mount.prepend(guide);
 let index=0,answered=false;
 function render(){
  answered=false;feedback.textContent='';choices.replaceChildren();restart.hidden=index===0;next.hidden=true;
  if(index===lessons.length){label.textContent='3 / 3 complete';question.textContent='Ready to play';context.textContent='Try the browser demo below. These lessons do not change your current game or records.';restart.hidden=false;return;}
  const [prompt,description,options,correct,explanation]=lessons[index];
  label.textContent='Lesson '+(index+1)+' of '+lessons.length;question.textContent=prompt;context.textContent=description;
  options.forEach((option,i)=>{
   const button=document.createElement('button');button.type='button';button.textContent=option;
   button.addEventListener('click',()=>{
    if(answered||button.disabled)return;
    if(i!==correct){feedback.textContent='Not quite. '+description+' Try another choice.';return;}
    answered=true;choices.querySelectorAll('button').forEach(b=>{b.disabled=true;});
    button.dataset.correct='true';feedback.textContent='Correct! '+explanation;next.hidden=false;next.textContent=index===lessons.length-1?'Finish lessons':'Next lesson';next.focus();
   });choices.append(button);
  });
 }
 next.addEventListener('click',()=>{if(!answered||index>=lessons.length)return;index++;render();question.focus();});
 restart.addEventListener('click',()=>{index=0;render();question.focus();});
 render();
}
makePlayGuide(root);

/* Explicit, local challenge sharing. Never publish automatically. */
{
 const button=document.createElement('button'), feedback=document.createElement('p'), fallback=document.createElement('textarea');
 button.type='button';button.textContent="Share parry result";button.className="";
 feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 fallback.readOnly=true;fallback.rows=4;fallback.hidden=true;fallback.setAttribute('aria-label',"Parry challenge text");
 fallback.style.width='100%';fallback.style.boxSizing='border-box';
 get('result').append(button,feedback,fallback);
 let busy=false;
 button.addEventListener('click',async()=>{
   if(busy)return;busy=true;fallback.hidden=true;feedback.textContent='';
   try{
     let text=(()=>'I scored '+score+'/5 parries in the KIRA: Golden Shadow browser challenge ('+(get('practice').checked?'untimed practice':get('difficulty').value+' timed mode')+'). Can you match it? Browser exercise, not a native game score.')();
     const canonical=document.querySelector('link[rel="canonical"]')?.href||window.location.href;const url=new URL(canonical);url.search='';url.hash="#mini-demo";text+='\n'+url.href;
     if(typeof navigator.share==='function'){try{await navigator.share({text});feedback.textContent='Share completed.';return;}catch(error){if(error?.name==='AbortError'){feedback.textContent='Share canceled.';return;}}}
     try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(text);feedback.textContent='Copied. You can paste it into a message.';}
     catch{fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select();feedback.textContent='Copy the selected text manually.';}
   }catch{feedback.textContent='Sharing is unavailable. Please try again.';}
   finally{busy=false;}
 });
}
})();
/* Accessible screenshot viewer; original links remain the fallback. */
(() => {
  'use strict';
  const dialog=document.getElementById("kira-shot-viewer"),links=[...document.querySelectorAll(".chapter-capture, .combat-capture")],defaultDescription="Gameplay capture";
  if(!dialog||typeof dialog.showModal!=='function'||!links.length)return;
  const get=n=>dialog.querySelector('[data-shot-'+n+']');
  const image=get('image'),caption=get('caption'),count=get('count'),previous=get('prev'),next=get('next'),close=get('close'),original=get('original');
  if(![image,caption,count,previous,next,close,original].every(Boolean))return;
  const frames=[],byHref=new Map();
  for(const link of links){
    if(!byHref.has(link.href)){byHref.set(link.href,frames.length);frames.push(link);}
  }
  let index=-1,opener=null,description='';
  const stage=image.parentElement;
  if(!stage)return;
  const toolbar=document.createElement('div'), label=document.createElement('label'), picker=document.createElement('select'), zoom=document.createElement('button'), help=document.createElement('p');
  toolbar.className='shot-detail-tools';
  label.textContent='Choose screenshot';picker.setAttribute('aria-label','Choose screenshot');
  zoom.type='button';zoom.className='shot-zoom-button';zoom.textContent='Enlarge details';zoom.setAttribute('aria-pressed','false');zoom.setAttribute('aria-disabled','true');
  help.id=dialog.id+'-detail-help';help.className='shot-detail-help';help.hidden=true;
  help.textContent='Scroll the enlarged image to read its details. Keyboard: Tab to the image area and use the arrow keys to scroll.';
  zoom.setAttribute('aria-describedby',help.id);
  for(const [i,link] of frames.entries()){
    const option=document.createElement('option');
    option.value=String(i);
    option.textContent=(i+1)+'. '+(link.querySelector('img')?.alt||link.getAttribute('aria-label')||defaultDescription);
    picker.append(option);
  }
  label.append(picker);toolbar.append(label,zoom,help);stage.before(toolbar);
  let enlarged=false;
  function setEnlarged(value){
    enlarged=!!value;
    stage.dataset.shotEnlarged=String(enlarged);
    zoom.setAttribute('aria-pressed',String(enlarged));
    zoom.textContent=enlarged?'Fit screenshot':'Enlarge details';
    help.hidden=!enlarged;
    if(enlarged){
      stage.setAttribute('tabindex','0');stage.setAttribute('role','region');
      stage.setAttribute('aria-label','Enlarged screenshot');stage.setAttribute('aria-describedby',help.id);
    }else{
      stage.removeAttribute('tabindex');stage.removeAttribute('role');
      stage.removeAttribute('aria-label');stage.removeAttribute('aria-describedby');
    }
    stage.scrollLeft=0;stage.scrollTop=0;
  }
  function refreshZoom(){
    zoom.setAttribute('aria-disabled',String(!(dialog.open&&index>=0&&image.complete&&image.naturalWidth>0)));
  }
  picker.addEventListener('change',()=>{
    const chosen=Number(picker.value);
    if(dialog.open&&Number.isInteger(chosen)&&chosen>=0&&chosen<frames.length)show(chosen);
  });
  zoom.addEventListener('click',()=>{
    if(zoom.getAttribute('aria-disabled')==='true'||!dialog.open)return;
    setEnlarged(!enlarged);
  });

  previous.disabled=next.disabled=false;
  count.setAttribute('aria-atomic','true');
  caption.setAttribute('aria-live','polite');
  image.loading='eager';
  image.removeAttribute('src');
  image.removeAttribute('width');
  image.removeAttribute('height');
  function show(i){
    const target=Math.max(0,Math.min(frames.length-1,i));
    if(index===target)return;
    index=target;
    setEnlarged(false);picker.value=String(index);zoom.setAttribute('aria-disabled','true');
    const link=frames[index],thumb=link.querySelector('img');
    description=thumb?.alt||link.getAttribute('aria-label')||defaultDescription;
    image.alt=description;
    caption.textContent=description;
    count.textContent=(index+1)+' / '+frames.length;
    previous.setAttribute('aria-disabled',String(index===0));
    next.setAttribute('aria-disabled',String(index===frames.length-1));
    original.href=link.href;
    image.src=link.href;refreshZoom();
  }
  image.addEventListener('error',()=>{
    if(dialog.open&&index>=0&&image.complete&&image.naturalWidth===0){
      setEnlarged(false);refreshZoom();
      caption.textContent=description+' — Preview unavailable. Try the original image link.';
    }
  });
  image.addEventListener('load',()=>{
    if(dialog.open&&index>=0&&image.naturalWidth>0){caption.textContent=description;refreshZoom();}
  });
  for(const link of links){
    link.addEventListener('click',event=>{
      if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      if(link.hasAttribute('download'))return;
      try{if(!dialog.open)dialog.showModal();}catch{return;}
      event.preventDefault();
      opener=link;
      show(byHref.get(link.href));
      close.focus();
    });
  }
  previous.addEventListener('click',()=>{if(dialog.open&&index>0)show(index-1);});
  next.addEventListener('click',()=>{if(dialog.open&&index<frames.length-1)show(index+1);});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',event=>{
    if(!dialog.open||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    if(event.target===picker||picker.contains(event.target)||(enlarged&&stage.contains(event.target)))return;
    const destinations={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:frames.length-1};
    if(!Object.hasOwn(destinations,event.key))return;
    event.preventDefault();
    show(destinations[event.key]);
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    setEnlarged(false);image.removeAttribute('src');
    index=-1;refreshZoom();
    const target=opener;opener=null;
    if(target?.isConnected)target.focus();
  });
})();

/* Do not play multiple combat previews at the same time. */
(() => {
  const videos = Array.from(document.querySelectorAll(".kira-clip-grid video"));
  for (const video of videos) video.addEventListener("play", () => {
    for (const other of videos) if (other !== video && !other.paused) other.pause();
  });
})();
