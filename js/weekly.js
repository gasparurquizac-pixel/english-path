(()=>{
'use strict';
const skills=['Gramática','Vocabulario','Lectura','Escucha'];
const names=['Grammar','Vocabulary','Reading','Listening'];
const en=window.klevyMode.english;
const tr=(es,eng)=>en?eng:es;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function week(date=new Date(),offset=0){
 const d=new Date(date.getFullYear(),date.getMonth(),date.getDate());
 d.setDate(d.getDate()-(d.getDay()+6)%7+offset*7);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
const id=q=>q.type+':'+q.index;
const correct=(l,q)=>data[l][q.type][q.index][2]===q.choice;
const score=(l,items)=>items.filter(q=>correct(l,q)).length;
function selection(l,date,done){
 const exclude=new Set((state.daily?.plans?.[window.klevyDaily.today()+':'+l]?.items||[]).map(id));
 const rows=[];
 const recent=window.klevyVariety.recent?.(l)||[];
 const pending=Object.entries(data[l]).flatMap(([type,questions])=>questions.flatMap((q,index)=>exclude.has(id({type,index}))?[{type,index,q}]:[]));
 for(const type of skills)data[l][type].forEach((q,index)=>{
  if(!state.practice[l+':'+type+':'+index]&&!done.some(x=>x.type===type&&x.index===index))rows.push({type,index,q});
 });
 function order(r){
  let h=5381;
  for(const c of date+l+id(r))h=(h*33^c.charCodeAt(0))>>>0;
  return h;
 }
 rows.sort((a,b)=>Number(exclude.has(id(a)))-Number(exclude.has(id(b)))||order(a)-order(b));
 const picks=done.slice(),used=new Set(done.map(id));
 for(let round=0;round<8&&picks.length<8;round++){
  for(const type of skills){
   if(picks.length===8)break;
   if(picks.filter(x=>x.type===type).length>round)continue;
   const possible=rows.filter(x=>x.type===type&&!used.has(id(x)));
   const taken=picks.map(y=>({...y,q:data[l][y.type][y.index]}));
   const fresh=possible.filter(x=>!taken.some(y=>window.klevyVariety.alike(x,y)));
   const pick=fresh.find(x=>![...recent,...pending,...taken].some(y=>
     window.klevyVariety.alike(x,y)||x.type===y.type&&x.q[5]?.topic&&x.q[5].topic===y.q[5]?.topic))||
     fresh.find(x=>!pending.some(y=>window.klevyVariety.alike(x,y))&&!recent.some(y=>window.klevyVariety.alike(x,y)))||
     fresh.find(x=>!exclude.has(id(x)))||fresh[0];
   if(pick){used.add(id(pick));picks.push({type,index:pick.index})}
  }
 }
 return picks;
}
function mount(host){
 const l=state.level,date=week(),key=l+':'+date;
 state.weekly??={};
 const run=state.weekly[key],done=run?.items?.filter(i=>Number.isInteger(i.choice))||[];
 const title=tr('Desafío semanal','Weekly challenge');
 const text=run?.completedAt?tr('Resultado','Score')+' · '+score(l,done)+' / '+done.length:done.length?tr('Continuar','Continue')+' · '+done.length+' / '+run.items.length:tr('Hasta 8 preguntas nuevas','Up to 8 new questions');
 host.innerHTML=`<button type="button" id="weekly-open"><span><b>${title}</b><small>${text}</small></span><span class="wk-level">${l}</span></button>`;
 host.firstElementChild.onclick=()=>start(l,date);
}
function start(l,date){
 if(date!==week())return window.klevySimple.today();
 const key=l+':'+date;
 let run=state.weekly[key];
 if(!run?.completedAt){
  const done=run?.items.filter(q=>Number.isInteger(q.choice))||[];
  const items=selection(l,date,done);
  run={items,startedAt:run?.startedAt||Date.now()};
  if(items.length){
   if(done.length===items.length)run.completedAt=Date.now();
   state.weekly[key]=run;save();
  }
 }
 const root=document.querySelector('#app'),back=document.querySelector('#simple-back');
 const leave=()=>{stopVoice();window.klevySimple.today()};
 back.hidden=false;back.textContent=tr('Volver a Hoy','Back to Today');back.onclick=leave;
 const title=tr('Desafío semanal','Weekly challenge');
 function show(body){
  stopVoice();
  root.innerHTML=`<section class="panel simple-page" data-simple-screen="weekly"><p class="study-kicker">${l} · ${title}</p>${body}</section>`;
  window.scrollTo(0,0);
 }
 function summary(){
  const items=run.items,n=score(l,items),prior=state.weekly[l+':'+week(new Date(date+'T12:00:00'),-1)];
  const comparison=prior?.completedAt?`<p>${tr('Semana anterior','Last week')} · ${score(l,prior.items)} / ${prior.items.length}</p>`:'';
  show(`<h2>${n} / ${items.length} · ${tr('Desafío completado','Challenge complete')}</h2>${comparison}
   ${skills.map((t,i)=>{const set=items.filter(r=>r.type===t);return set.length?`<p>${en?names[i]:t} · <b>${score(l,set)} / ${set.length}</b></p>`:''}).join('')}
   ${items.filter(r=>!correct(l,r)).map(r=>{const q=data[l][r.type][r.index];return `<details class="simple-details"><summary>${E(q[0])}</summary><p>${tr('Tu respuesta','Your answer')} · ${E(q[1][r.choice])}</p><p><b>${E(q[1][q[2]])}</b></p><p lang="es">${E(q[3])}</p></details>`}).join('')}
   <p>${tr('El próximo desafío llega el lunes.','Your next challenge opens on Monday.')}</p><button id="wk-exit" class="primary simple-main">${tr('Volver a Hoy','Back to Today')}</button>`);
  root.querySelector('#wk-exit').onclick=leave;
 }
 function render(){
  if(run.completedAt)return summary();
  const pos=run.items.findIndex(r=>r.choice===undefined);
  if(pos<0){show(`<h2>${tr('Completaste el banco de preguntas','You finished the question bank')}</h2><p>${tr('Podés repasar tus errores desde Mi aprendizaje.','Review your mistakes in My Learning.')}</p>`);return}
  const row=run.items[pos],q=data[l][row.type][row.index],audio=q[5]?.audio||(row.type==='Escucha'?q[4]:'');
  show(`<p>${en?names[skills.indexOf(row.type)]:row.type} · ${pos+1} / ${run.items.length}</p>
   <div class="progress"><div style="width:${100*pos/run.items.length}%"></div></div>
   ${row.type==='Lectura'?`<p class="reading" lang="en">${E(q[4])}</p>`:''}
   ${audio?`<button id="wk-play">${tr('Escuchar','Listen')}</button><details><summary>${tr('Transcripción','Transcript')}</summary><p lang="en">${E(audio)}</p></details>`:''}
   <h2>${E(q[0])}</h2><div class="options">${q[1].map((x,i)=>`<button type="button" data-wk="${i}">${'ABC'[i]}. ${E(x)}</button>`).join('')}</div><div id="wk-feedback" role="status"></div>`);
  if(audio)root.querySelector('#wk-play').onclick=()=>speak(audio);
  const buttons=root.querySelectorAll('[data-wk]');
  buttons.forEach((b,i)=>b.onclick=()=>{
   if(row.choice!==undefined)return;
   if(date!==week())return leave();
   stopVoice();row.choice=i;row.lastAt=Date.now();
   const ok=correct(l,row),last=pos+1===run.items.length;
   state.practice[l+':'+id(row)]={correct:ok,lastAt:row.lastAt,attempts:1,srs:window.klevyDaily.nextSchedule(null,ok)};
   state.answers++;if(ok)state.correct++;
   if(last)run.completedAt=row.lastAt;
   save();window.klevyPracticeDays.record();
   buttons.forEach((el,j)=>{el.disabled=true;if(j===q[2])el.classList.add('correct');else if(j===i)el.classList.add('wrong')});
   root.querySelector('#wk-feedback').innerHTML=`<div class="feedback"><b>${ok?tr('¡Correcto!','Correct!'):tr('Respuesta correcta','Correct answer')+' · '+E(q[1][q[2]])}</b><p lang="es">${E(q[3])}</p></div><button id="wk-next" class="primary simple-main">${last?tr('Ver resultado','View score'):tr('Siguiente pregunta','Next question')}</button>`;
   root.querySelector('#wk-next').onclick=render;
  });
 }
 render();
}
function validItem(level,row){
  const q=data[level]?.[row.type]?.[row.index];
  return !!q&&(row.choice===undefined||row.choice<q[1].length);
}
window.klevyWeekly={mount,validItem};
})();
