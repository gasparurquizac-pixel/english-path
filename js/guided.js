(()=>{
'use strict';
const tr=(en,es)=>window.klevyMode.english?en:es;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels=()=>({review:tr('Review','Repaso'),personal:tr('My vocabulary','Mi vocabulario'),Gramática:tr('Grammar','Gramática'),Vocabulario:tr('Vocabulary','Vocabulario'),Escucha:tr('Listening','Escucha'),Lectura:tr('Reading','Lectura'),news:tr('News','Noticias')});
const vocab=()=>window.klevyVocabulary.guided;
const key=r=>r.type+':'+r.index;
function build(plan,now=Date.now()){
 const level=plan.level,rows=[],items=[],picked=[];
 const ids=new Set(plan.items.map(key));
 for(const type of ['Gramática','Escucha','Vocabulario','Lectura']){
  data[level][type].forEach((q,index)=>{
   const record=state.practice[level+':'+type+':'+index];
   rows.push({type,index,q,record});
  });
 }
 function add(source,count,review=false){
  for(const row of window.klevyVariety.selectRows(source,count,{level,already:picked})){
   picked.push(row);
   items.push({type:row.type,index:row.index,id:key(row),review});
  }
 }
 const due=rows.filter(x=>x.record?.correct===false&&window.klevyDaily.getSchedule(x.record).dueAt<=now);
 add(due.sort((a,b)=>a.record.lastAt-b.record.lastAt),2,true);
 const cards=vocab().due();
 for(const ref of cards)items.push({type:'personal',ref,id:'card:'+ref});
 const fresh=rows.filter(x=>!x.record);
 const planned=plan.items.map(i=>fresh.find(r=>key(r)===key(i))).filter(Boolean);
 const pool=[...planned,...fresh.filter(r=>!ids.has(key(r)))];
 const target=12;
 const take=(type,n)=>add(pool.filter(x=>x.type===type),n);
 take('Vocabulario',3-cards.length);
 take('Gramática',2);
 take('Escucha',3);
 take('Lectura',1);
 add(planned,target-items.length);
 add(pool,target-items.length);
 items.sort((a,b)=>rank(a)-rank(b));
 function rank(x){return x.review?0:({personal:1,Vocabulario:2,Gramática:3,Lectura:4,Escucha:5})[x.type]}
 return {items,results:{},startedAt:now};
}
function mount(host,plan,cleanup){
 const s=plan.guided,done=!!s?.completedAt;
 const count=s?s.items.filter(i=>s.results[i.id]).length:0;
 const name=done?tr('Session complete','Sesión completada'):s?tr('Continue your session','Retomá tu sesión'):tr("Today's session",'Sesión de hoy');
 const action=done?tr('View summary','Ver resumen'):s?tr('Continue session','Continuar sesión'):tr("Start today's session",'Empezar la sesión');
 const info=s?count+' / '+s.items.length+' · '+(done?tr('Finished','Finalizada'):tr('In progress','En curso')):tr('About 15 min · Personalised practice','Unos 15 min · Práctica personalizada');
 host.innerHTML=`<p class="study-kicker">${info}</p><h3>${name}</h3>
 ${s?'<div class="progress"><div style="width:'+ (done?100:Math.round(100*count/(s.items.length+1)))+'%"></div></div>':''}
 <p>${tr('Review, vocabulary, grammar, listening and a news quiz.','Repaso, vocabulario, gramática, escucha y una noticia con preguntas.')}</p>
 <button class="primary simple-main" id="today-start">${action}</button>`;
 host.querySelector('button').onclick=()=>{
  if(plan.date!==window.klevyDaily.today())return window.klevySimple.today();
  cleanup();
  plan.guided??=build(plan);
  save();run(plan);
 };
}
function run(plan){
 const s=plan.guided,l=plan.level,root=document.querySelector('#app'),names=labels();
 const home=()=>{stopVoice();window.klevySimple.today()};
 const back=document.querySelector('#simple-back');
 back.hidden=false;back.textContent=tr('Back to Today','Volver a Hoy');back.onclick=home;
 const button=(id,label)=>`<button class="primary simple-main" id="${id}">${esc(label)}</button>`;
 const el=id=>root.querySelector('#'+id);
 function show(kicker,body,progress){
  stopVoice();
  root.innerHTML=`<section class="panel simple-page" data-simple-screen="guided">
   <p class="study-kicker">${l} · ${esc(kicker)}</p>
   <div class="progress"><div style="width:${Math.round(progress*100)}%"></div></div>
   ${body}<p id="guided-status" role="status"></p></section>`;
  window.scrollTo(0,0);
 }
 function persist(){
  if(!save()&&el('guided-status'))el('guided-status').textContent=tr('Unable to save. Keep this tab open.','No se pudo guardar. Mantené abierta esta pestaña.');
 }
 function record(item,correct){
  s.results[item.id]={correct,at:Date.now()};
  persist();window.klevyPracticeDays.record();
 }
 function next(){
  if(s.completedAt)return summary();
  for(const [i,item] of s.items.entries()){
   if(s.results[item.id])continue;
   const label=(item.review?names.review+' · ':'')+names[item.type]+' · '+(i+1)+' / '+s.items.length;
   const progress=i/(s.items.length+1);
   if(item.type==='personal'){
    const card=vocab().card(item.ref);
    if(!card){s.results[item.id]={skipped:true};continue}
    show(label,`<h2 lang="${card.gap?'en':'es'}">${esc(card.gap||card.translation)}</h2>
     <p>${tr('Say the expression in English, then check it.','Decí la expresión en inglés y comprobala.')}</p>
     ${button('reveal',tr('Show answer','Ver respuesta'))}<div id="answer-area" aria-live="polite"></div>`,progress);
    el('reveal').onclick=()=>{
     el('reveal').hidden=true;
     el('answer-area').innerHTML=`<h3>${esc(card.term)} · ${esc(card.translation)}</h3><p lang="en">${esc(card.example)}</p>
      <button id="hard">${tr('That was hard','Me costó')}</button>${button('easy',tr('I remembered','La recordé'))}`;
     for(const ok of [false,true])el(ok?'easy':'hard').onclick=()=>{
      try{vocab().rate(item.ref,ok)}catch{el('guided-status').textContent=tr('Vocabulary changed. Reload to continue.','El vocabulario cambió. Recargá para continuar.');return}
      record(item,ok);next();
     };
    };
    persist();return;
   }
   const q=data[l][item.type]?.[item.index],id=l+':'+item.id,old=state.practice[id];
   if(!q||old&&(!item.review||old.lastAt>=s.startedAt||old.correct)){
    s.results[item.id]={skipped:true};continue;
   }
   const audio=q[5]?.audio||(item.type==='Escucha'?q[4]:'');
   show(label,`${item.type==='Lectura'?'<p class="reading" lang="en">'+esc(q[4])+'</p>':''}
    ${audio?'<button id="listen-guided">'+tr('Listen','Escuchar')+'</button><details class="simple-details"><summary>'+tr('Transcript','Transcripción')+'</summary><p lang="en">'+esc(audio)+'</p></details>':''}
    <h2>${esc(q[0])}</h2><div class="options">${q[1].map((x,j)=>'<button data-guided>'+String.fromCharCode(65+j)+'. '+esc(x)+'</button>').join('')}</div>
    <div role="status" id="guided-answer"></div>`,progress);
   if(audio)el('listen-guided').onclick=()=>speak(audio);
   const choices=root.querySelectorAll('[data-guided]');
   choices.forEach((b,j)=>b.onclick=()=>{
    if(s.results[item.id])return;
    stopVoice();
    const ok=j===q[2],now=Date.now();
    state.practice[id]={...old,correct:ok,lastAt:now,attempts:(old?.attempts||0)+1,srs:window.klevyDaily.nextSchedule(old,ok,now)};
    if(plan.items.some(x=>key(x)===item.id))plan.answers[item.id]={correct:ok,at:now};
    state.answers++;if(ok)state.correct++;
    record(item,ok);
    choices.forEach((c,k)=>{c.disabled=true;if(k===q[2])c.classList.add('correct');else if(j===k)c.classList.add('wrong')});
    el('guided-answer').innerHTML=`<div class="feedback"><strong>${ok?tr('Correct','Correcto'):tr('Correct answer','Respuesta correcta')} · ${esc(q[1][q[2]])}</strong><p lang="es">${esc(q[3])}</p></div>${button('guided-next',tr('Continue','Continuar'))}`;
    el('guided-next').onclick=next;
    el('guided-next').scrollIntoView({block:'nearest'});
   });
   persist();return;
  }
  news();
 }
 async function news(){
  show(names.news,'<h2>'+tr('Finding your story…','Buscando tu noticia…')+'</h2>'+button('skip',tr('Finish without news','Terminar sin noticia')),s.items.length/(s.items.length+1));
  const skip=el('skip');
  skip.onclick=()=>finish('skipped');
  persist();
  let p=s.article;
  try{if(!window.klevyNews.valid(p))p=await window.klevyNews.forSession()}catch{}
  if(!skip.isConnected)return;
  if(!window.klevyNews.valid(p)){
   root.querySelector('h2').textContent=tr('News unavailable','Noticia no disponible');
   skip.insertAdjacentHTML('beforebegin','<button id="retry-news">'+tr('Retry','Reintentar')+'</button>');
   el('retry-news').onclick=news;return;
  }
  s.article=p;
  const existing=state.news.records[l+':'+p.article.id];
  if(existing?.quizKey)return finish(existing.completedAt>=s.startedAt?'done':'previous');
  persist();
  window.klevyNews.open(p,()=>finish('done'));
 }
 function finish(status){
  if(status==='skipped'&&!s.items.some(i=>typeof s.results[i.id]?.correct==='boolean'))return home();
  s.news=status;
  if(status==='done'){
   const r=state.news.records[l+':'+s.article.article.id];
   s.score=r.score;s.total=r.total;
  }
  delete s.article;
  s.completedAt=Date.now();
  window.klevyNews.cancel();back.onclick=home;
  summary();persist();
 }
 function summary(){
  const rows=s.items.filter(r=>typeof s.results[r.id]?.correct==='boolean');
  const group=x=>x.review?'review':x.type;
  const right=xs=>xs.filter(x=>s.results[x.id].correct).length;
  const scored=rows.filter(x=>x.type!=='personal');
  const topics=[...new Set(scored.filter(x=>!s.results[x.id].correct).map(x=>data[l][x.type]?.[x.index]?.[5]?.topic).filter(Boolean))];
  const total=scored.length+(Number.isInteger(s.total)?s.total:0);
  show(tr('Session summary','Resumen de sesión'),`<h2>${total?(right(scored)+(Number.isInteger(s.score)?s.score:0))+' / '+total+' · '+tr('Correct','Aciertos'):tr('Session summary','Resumen de sesión')}</h2>
   ${[...new Set(rows.map(group))].map(k=>{const xs=rows.filter(x=>group(x)===k);return '<p>'+esc(names[k])+' · <strong>'+right(xs)+' / '+xs.length+'</strong> '+(k==='personal'?tr('remembered (self-rated)','recordadas (autoevaluación)'):'')+'</p>'}).join('')}
   <p>${names.news} · ${s.news==='done'?esc(s.score)+' / '+esc(s.total):s.news==='previous'?tr('Already completed','Ya completada'):tr('Skipped','Omitida')}</p>
   ${topics.length?'<h3>'+tr('Focus next','Para reforzar')+'</h3><p>'+esc(topics.join(' · '))+'</p>':''}
   ${button('guided-home-btn',tr('Back to Today','Volver a Hoy'))}`,1);
  el('guided-home-btn').onclick=home;
 }
 next();
}
window.klevyGuided={mount};
})();
