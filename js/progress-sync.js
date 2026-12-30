(()=>{
'use strict';
const store=window.klevyStorage,backup=window.klevyBackup;
const drive='https://www.googleapis.com/drive/v3/',upload='https://www.googleapis.com/upload/drive/v3/files';
const daysKey='klevy-practice-days-v1',correctionsKey='klevy-corrections-v1',metaKey='klevy-drive-sync-v1';
const maps=['weekly','practice','study.read','study.checks','skills.speaking','skills.writing','notebook','variety.records','context.lessons','conversations.records','listening.records','news.records','news.drafts','daily.plans'];
const count=x=>Object.keys(x||{}).length;
const stamp=r=>Math.max(0,...['lastAt','savedAt','completedAt','updatedAt','createdAt','startedAt'].map(k=>Number(r?.[k])||0));
const newer=(a,b)=>stamp(b)>stamp(a)?b:a;
function readMeta(){try{return JSON.parse(localStorage.getItem(metaKey))||{}}catch{return {}}}
function section(obj,path){
 const [name,key]=path.split('.');
 obj[name]??={};
 return key?(obj[name][key]??={}):obj[name];
}
function guard(ok,message='Una copia de progreso está dañada o es incompatible. No se aplicaron cambios.'){
 if(!ok)throw Error(message);
}
function makePacket(snapshot){
 const live=JSON.parse(snapshot.live),v=JSON.parse(snapshot.vocabularyRaw);
 const data={level:live.level,answers:live.answers,correct:live.correct,completed:live.completed};
 for(const path of maps)Object.assign(section(data,path),section(live,path));
 return {format:'klevy-sync-1',data,days:JSON.parse(snapshot.days||'[]'),corrections:JSON.parse(snapshot.corrections||'[]'),
  vocabulary:{file:'',cards:(v?.cards||[]).filter(c=>c.local),board:v?.board||{}}};
}
function check(p){
 guard(p?.format==='klevy-sync-1'&&p.vocabulary?.file===''&&Array.isArray(p.vocabulary.cards)&&p.vocabulary.cards.every(c=>c.local===true&&!c.pending&&!c.row));
 guard(Array.isArray(p.days)&&p.days.every(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)));
 guard(Array.isArray(p.corrections)&&p.corrections.every(c=>['original','corrected','prompt','note'].every(k=>typeof c?.[k]==='string')));
 backup.prepare(JSON.stringify({format:'klevy-backup',version:2,createdAt:new Date().toISOString(),data:p.data,vocabulary:p.vocabulary}));
 for(const [k,r] of Object.entries(p.data.practice||{}))guard(/^(B1|B2):(Gramática|Vocabulario|Lectura|Escucha):\d+$/.test(k)&&typeof r.correct==='boolean');
 for(const v of Object.values(p.data.daily?.plans||{}))guard(Array.isArray(v.items)&&v.answers&&typeof v.answers==='object');
 for(const r of [...Object.values(p.data.news?.records||{}),...Object.values(p.data.news?.drafts||{})]){
  if(r.quizKey)guard(Array.isArray(r.choices)&&r.choices.length<=3&&r.choices.every(x=>Number.isInteger(x)&&x>=0&&x<3)&&Number.isInteger(r.position)&&r.position>=0&&r.position<3);
 }
 return p;
}
function best(path,a,b){
 if(a===undefined)return b;
 if(path==='study.read')return a||b;
 if(path==='study.checks')return a;
 if(path==='weekly'){
  // Merge by exercise, even when the two devices drew different questions.
  const id=q=>q.type+':'+q.index;
  const cmp=(x,y)=>x===y?0:x<y?-1:1;
  const runs=[a,b].sort((x,y)=>Number(!!y.completedAt)-Number(!!x.completedAt)||
    (x.startedAt||0)-(y.startedAt||0)||cmp(JSON.stringify(x.items),JSON.stringify(y.items)));
  const rows=new Map();
  for(const run of runs)for(const row of run.items){
   const old=rows.get(id(row));
   if(!old||Number.isInteger(row.choice)&&(!Number.isInteger(old.choice)||
     stamp(row)>stamp(old)||stamp(row)===stamp(old)&&row.choice<old.choice))rows.set(id(row),row);
  }
  const ordered=[...rows.values()];
  const done=ordered.filter(q=>Number.isInteger(q.choice));
  // A challenge has eight slots. Extra answers remain in the practice history.
  const size=runs[0].completedAt?Math.max(done.length,runs[0].items.length):Math.max(done.length,a.items.length,b.items.length);
  const items=[...done,...ordered.filter(q=>!Number.isInteger(q.choice))].slice(0,Math.min(8,size));
  const result={...runs[0],items};
  if(done.length>=items.length)result.completedAt=Math.max(1,stamp(a),stamp(b),...done.map(stamp));
  return result;
 }
 if(path==='daily.plans'){
  const progress=p=>count(p.answers)+Number(!!p.speakingDone)+Number(!!p.writingDone);
  const win=progress(b)>progress(a)?b:progress(a)>progress(b)?a:stamp(a)<=stamp(b)?a:b;
  const answers={};
  for(const row of win.items){
   const k=row.type+':'+row.index;
   if(a.answers[k]||b.answers[k])answers[k]=newer(a.answers[k],b.answers[k])||b.answers[k];
  }
  const sessions=[a.guided,b.guided].filter(x=>Array.isArray(x?.items)&&x.results);
  const progressOf=x=>Number(!!x.completedAt)*100+Object.keys(x.results).length;
  const guided=sessions.sort((x,y)=>progressOf(y)-progressOf(x)||x.startedAt-y.startedAt)[0];
  if(guided){
   for(const other of sessions.slice(1))for(const item of guided.items){
    const r=other.results[item.id];
    if(r&&(!guided.results[item.id]||r.at>guided.results[item.id].at))guided.results[item.id]=r;
   }
  }
  return {...win,guided,answers,speakingDone:!!(a.speakingDone||b.speakingDone),writingDone:!!(a.writingDone||b.writingDone)};
 }
 if(path==='news.drafts'&&a.quizKey===b.quizKey){
  const position=x=>(x.choices?.length||0)*10+(x.position||0)+(x.stage||0);
  return position(b)>position(a)?b:a;
 }
 if(path==='practice'||path==='variety.records')return {...newer(a,b),attempts:Math.max(a.attempts||0,b.attempts||0)};
 if(path==='notebook'){
  const win=(b.reviews||0)===(a.reviews||0)?newer(a,b):(b.reviews||0)>(a.reviews||0)?b:a;
  return {...win,example:newer(a,b).example||a.example||b.example||'',consultations:Math.max(a.consultations||0,b.consultations||0)};
 }
 if(path.startsWith('skills.')||path==='context.lessons'){
  if(!!a.done!==!!b.done)return a.done?a:b;
 }
 return newer(a,b);
}
function merge(a,b){
 for(const path of maps){
  const dest=section(a.data,path);
  for(const [key,item] of Object.entries(section(b.data,path))){
   guard(!['__proto__','constructor','prototype'].includes(key));
   dest[key]=best(path,Object.hasOwn(dest,key)?dest[key]:undefined,item);
  }
 }
 for(const k of Object.keys(a.data.news.records))if(a.data.news.records[k].quizKey)delete a.data.news.drafts[k];
 a.data.completed=[...new Set([...a.data.completed,...b.data.completed])];
 const results=Object.values(a.data.practice);
 a.data.answers=Math.max(a.data.answers,b.data.answers,results.reduce((n,r)=>n+Math.max(1,r.attempts||0),0));
 a.data.correct=Math.max(a.data.correct,b.data.correct,results.filter(r=>r.correct).length);
 a.days=[...new Set([...a.days,...b.days])].sort();
 const unique=new Map();
 for(const c of [...a.corrections,...b.corrections])unique.set(JSON.stringify([c.original,c.corrected,c.prompt]),c);
 a.corrections=[...unique.values()];
 const cards=new Map(a.vocabulary.cards.map(c=>[c.id,c]));
 for(const c of b.vocabulary.cards){
  const old=cards.get(c.id);
  if(!old||stamp(c)>stamp(old)||stamp(c)===stamp(old)&&c.due>old.due)cards.set(c.id,c);
 }
 a.vocabulary.cards=[...cards.values()];
 a.vocabulary.board={...b.vocabulary.board,...a.vocabulary.board};
 return a;
}
function snapshot(flush=true){
 guard(store.status==='saved','Primero resolvé el aviso de guardado de Klevy.');
 return {...store.capture(flush),days:localStorage.getItem(daysKey),corrections:localStorage.getItem(correctionsKey)};
}
function apply(packet,token){
 const data=JSON.parse(token.live);
 for(const path of maps){
  const dest=section(data,path);
  if(path==='news.drafts')for(const k of Object.keys(dest))delete dest[k];
  Object.assign(dest,section(packet.data,path));
 }
 for(const k of ['completed','answers','correct'])data[k]=packet.data[k];
 for(const name of ['listening','conversations'])for(const [k,r] of Object.entries(data[name]?.records||{})){
  if(data[name].drafts?.[k]&&stamp(data[name].drafts[k])<stamp(r))delete data[name].drafts[k];
 }
 const vocab=JSON.parse(token.vocabularyRaw)||{file:'',cards:[]};
 vocab.cards=[...vocab.cards.filter(c=>!c.local),...packet.vocabulary.cards];
 vocab.board=packet.vocabulary.board;
 backup.prepare(JSON.stringify(backup.envelope(data,JSON.stringify(vocab))));
 const old=[[daysKey,token.days],[correctionsKey,token.corrections]];
 guard(old.every(([k,v])=>localStorage.getItem(k)===v),'Tu progreso cambió. Volvé a sincronizar.');
 try{
  localStorage.setItem(daysKey,JSON.stringify(packet.days));
  localStorage.setItem(correctionsKey,JSON.stringify(packet.corrections));
  store.restore(data,token,backup.envelope,vocab);
 }catch(error){
  for(const [key,value] of old)value===null?localStorage.removeItem(key):localStorage.setItem(key,value);
  throw error;
 }
}
async function request(auth,url,options={}){
 const res=await fetch(url,{...options,cache:'no-store',signal:AbortSignal.timeout(30000),headers:{...options.headers,Authorization:'Bearer '+auth}});
 if(!res.ok){
  if(res.status===401)throw Object.assign(Error('La sesión de Google venció. Volvé a conectar.'),{expired:true});
  if(res.status===403)throw Error('Google Drive no autorizó la operación. Revisá el permiso para los archivos de Klevy y que Drive API esté habilitada.');
  throw Error('Google Drive no pudo completar la operación. Volvé a sincronizar.');
 }
 return res.json();
}
async function list(auth){
 const params=new URLSearchParams({q:"trashed = false and 'me' in owners and appProperties has { key='klevySync' and value='1' }",spaces:'drive',fields:'nextPageToken,incompleteSearch,files(id,appProperties,shared,size,version,modifiedTime)',pageSize:'100'});
 const list=[];
 do{
  const page=await request(auth,drive+'files?'+params);
  guard(!page.incompleteSearch,'Google Drive devolvió resultados incompletos. Reintentá en un momento.');
  list.push(...(page.files||[]));
  if(!page.nextPageToken)break;
  params.set('pageToken',page.nextPageToken);
 }while(true);
 guard(list.every(f=>!f.shared&&Number(f.size)>0&&Number(f.size)<4500000&&/^[\w-]+$/.test(f.id)),'Hay una copia compartida, vacía o demasiado grande. Revisá los archivos de Klevy en Drive.');
 return list.sort((a,b)=>a.id.localeCompare(b.id));
}
async function uploadPacket(auth,device,files,p){
 const body=JSON.stringify(p);
 guard(new Blob([body]).size<4500000,'El progreso excede el tamaño permitido. Descargá una copia desde Mi progreso.');
 const own=files.find(f=>f.appProperties.device===device);
 if(own)return request(auth,upload+'/'+own.id+'?uploadType=media&fields=id,version',{method:'PATCH',headers:{'Content-Type':'application/json'},body});
 const boundary='klevy_'+crypto.randomUUID();
 const metadata={name:'Klevy - Progreso '+device.slice(0,8)+'.json',mimeType:'application/json',appProperties:{klevySync:'1',device}};
 return request(auth,upload+'?uploadType=multipart&fields=id,version',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},
  body:['--'+boundary,'Content-Type: application/json; charset=UTF-8','',JSON.stringify(metadata),'--'+boundary,'Content-Type: application/json; charset=UTF-8','',body,'--'+boundary+'--',''].join('\r\n')});
}
const dialog=document.createElement('dialog');
dialog.id='sync-dialog';
dialog.setAttribute('aria-labelledby','sync-title');
dialog.innerHTML=`<header><h2 id="sync-title">Sincronizar progreso</h2><button type="button" aria-label="Cerrar" id="sync-close">×</button></header>
<p>Usá la misma cuenta de Google en ambos dispositivos. </p>
<label style="display:flex;align-items:center;gap:10px"><input type="checkbox" id="sync-auto" style="width:20px;height:20px">Sincronizar automáticamente con Drive</label>
<p>Mientras esta pestaña tenga acceso, Klevy guarda tus cambios y busca avances del otro dispositivo. Al volver a abrir la app o si vence el permiso, reconectá Google.</p>
<p id="sync-last"></p>
<details><summary>Qué se guarda en Drive</summary><p>Un archivo privado por dispositivo con respuestas, textos, racha, cuaderno, correcciones, frases propias y pizarrón. Mantené esos archivos sin compartir. La planilla, las grabaciones y los permisos de Google quedan fuera.</p>
<p>Las actividades se combinan. Para un mismo ejercicio se toma la última respuesta. Un borrado local no elimina la copia de Drive y los datos pueden volver a aparecer. La copia anterior se puede recuperar en Mi progreso.</p></details>
<p id="sync-status" role="status"></p><p id="sync-summary"></p>
<button type="button" class="primary" id="sync-action">Conectar con Google</button>`;
document.body.append(dialog);
const css=document.createElement('style');
css.textContent=`#sync-dialog{width:min(480px,94vw);max-height:86dvh;border:0;border-radius:24px;background:var(--ux-panel,#fff);color:var(--ux-text,#193f33);padding:22px;overflow-wrap:anywhere}#sync-dialog::backdrop{background:#0a271f85}#sync-dialog header{display:flex;align-items:center;justify-content:space-between;gap:12px}#sync-dialog h2{margin:0;font-size:1.35rem}#sync-dialog p{line-height:1.5}#sync-dialog summary{cursor:pointer;font-weight:700}#sync-close{min-width:44px;font-size:1.35rem}#sync-action{width:100%;min-height:48px}#sync-status{font-weight:700}#sync-last,.sync-note{font-size:.9rem}#sync-launch{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;background:var(--lifted);border-radius:20px;padding:16px;flex-wrap:wrap}#sync-launch small{display:block;margin-top:4px;font-size:.88rem}#sync-open{min-height:44px}.skill-line{margin:15px 0}.skill-line>div:first-child{display:flex;justify-content:space-between;gap:8px}.skill-line small{font-size:.9rem}.skill-line .progress{margin:6px 0;height:8px}.profile-block{margin:18px 0;padding:16px;background:var(--lifted);border-radius:20px}.profile-block h3{margin:0 0 8px}.profile-block button{width:100%;white-space:normal}`;
document.head.append(css);
const el=id=>dialog.querySelector('#sync-'+id),button=el('action'),status=el('status');
let pending=null,busy=false,epoch=0;
// Keep the Google grant in memory only. The preference survives a new tab, the grant does not.
let grant=null,working=false,dirty=false,waiting=false,timer,warning='',lastVersions='';
const versions=files=>JSON.stringify(files.map(f=>[f.id,f.version]));
const tr=(en,es)=>window.klevyMode?.english?en:es;
function landing(){
 return document.querySelector('#app > [data-simple-screen="today"],#app > [data-simple-screen="learning"],#app > [data-simple-screen="explore"]')?.dataset?.simpleScreen;
}
function paint(){
 const info=readMeta();
 const label=warning||(working?tr('Syncing…','Sincronizando…'):
 !info.auto?'':!grant?tr('Reconnect Google','Reconectá Google'):
 navigator.onLine===false?tr('Offline · saved here','Sin conexión · guardado local'):
 dirty?tr('Changes pending','Cambios pendientes'):waiting?tr('Updates on return to menu','Cambios al volver al menú'):tr('Auto-sync on','Sincronización activa'));
 const host=document.querySelector('#sync-launch');
 if(host){
  host.querySelector('small').textContent=[label,last()].filter(Boolean).join(' · ');
  host.querySelector('#sync-open').textContent=info.auto&&!grant?tr('Reconnect','Reconectar'):tr('Sync','Sincronizar');
  host.querySelector('#sync-open').disabled=working;
  const pause=host.querySelector('#auto-pause');
  if(pause){pause.hidden=!info.auto;pause.disabled=working}
 }
 const home=document.querySelector('#app > [data-simple-screen="today"]');
 if(!home?.dataset)return;
 let line=home.querySelector('#auto-status');
 if(!info.auto){line?.remove();return}
 if(!line){
  line=document.createElement('button');line.type='button';line.id='auto-status';
  line.style.cssText='display:block;margin:12px auto;padding:8px 14px;font-size:.83rem;max-width:100%';
  line.onclick=()=>{window.klevySimple.learning();if(!grant)open()};
  home.append(line);
 }
 const text='Google Drive · '+label;
 if(line.textContent!==text)line.textContent=text;
}
function schedule(delay){
 clearTimeout(timer);
 if(grant)timer=setTimeout(runAuto,delay);
}
function changed(){
 if(!grant)return;
 if(!dirty)queueMicrotask(paint);
 dirty=true;
 if(!working)schedule(1800);
}
function screenChanged(){
 queueMicrotask(()=>{
  if(!landing())return;
  paint();
  if(grant&&!working&&(waiting||dirty))schedule(350);
 });
}
function validGrant(g){
 const meta=readMeta();
 return g===grant&&meta.auto&&meta.owner===g.owner&&meta.device===g.device&&g.until>Date.now();
}
function stopAuto(){
 grant=null;clearTimeout(timer);warning='';waiting=false;
 localStorage.setItem(metaKey,JSON.stringify({...readMeta(),auto:false}));
 paint();
}
function activate(g){
 grant=g;dirty=false;waiting=false;lastVersions='';warning='';
 paint();schedule(10000);
}
async function runAuto(){
 if(!grant||working)return;
 if(document.hidden&&!dirty){schedule(60000);return}
 if(dialog.open||busy||navigator.onLine===false){paint();schedule(15000);return}
 const g=grant;
 working=true;warning='';paint();
 let delay=60000;
 try{
  if(!validGrant(g)){grant=null;return}
  const files=await list(g.auth);
  if(!dirty&&!waiting&&versions(files)===lastVersions)return;
  // Do not flush a live writing draft or replace an exercise mid-answer.
  const token=snapshot(false),packet=check(makePacket(token)),before=JSON.stringify(packet);
  let own='';
  for(const file of files){
   const other=check(await request(g.auth,drive+'files/'+file.id+'?alt=media'));
   if(file.appProperties.device===g.device)own=JSON.stringify(other);
   merge(packet,other);
  }
  check(packet);
  const merged=JSON.stringify(packet);
  if(versions(await list(g.auth))!==versions(files)||JSON.stringify(token)!==JSON.stringify(snapshot(false))){
   dirty=true;delay=2200;return;
  }
  if(!validGrant(g)){grant=null;return}
  if(merged!==own){
   const uploaded=await uploadPacket(g.auth,g.device,files,packet);
   guard(uploaded.id);
  }
  if(!validGrant(g)){grant=null;return}
  if(JSON.stringify(token)!==JSON.stringify(snapshot(false))){dirty=true;delay=2000;return}
  dirty=false;waiting=merged!==before;
  lastVersions=versions(files);
  const screen=landing();
  if(waiting&&['today','explore','learning'].includes(screen)&&!document.hidden&&!document.querySelector('dialog[open],#app details[open],#app input:focus,#app textarea:focus,#app select:focus')){
   install(packet,token,screen);
   waiting=false;
  }
  localStorage.setItem(metaKey,JSON.stringify({...readMeta(),at:Date.now()}));
 }catch(error){
  if(error.expired)grant=null;
  else warning=tr('Sync pending · retrying','Sincronización pendiente · reintentando');
  delay=30000;
 }finally{
  working=false;paint();schedule(dirty&&!warning?Math.min(delay,2200):delay);
 }
}
function install(packet,token,screen){
 apply(packet,token);
 try{
  store.resumeSync();
  window.klevyVocabulary.reloadAfterSync();
  window.klevyPracticeDays.grow();
  window.klevySimple[screen]();
 }catch(error){location.reload();throw error}
}
function wake(){
 if(grant&&!working)schedule(150);
}
window.addEventListener('online',wake);
window.addEventListener('offline',paint);
window.addEventListener('pageshow',wake);
window.addEventListener('storage',event=>{
 if(event.key===metaKey&&grant&&!validGrant(grant)){grant=null;clearTimeout(timer);paint()}
});
document.addEventListener?.('visibilitychange',()=>{
 if(!document.hidden)wake();
 else if(dirty&&grant&&!working)runAuto();
});

function last(){
 const info=readMeta();
 return info.at?'Última sincronización · '+new Date(info.at).toLocaleString('es-AR',{dateStyle:'short',timeStyle:'short'}):'Solo en este dispositivo';
}
function release(){epoch++;pending=null;busy=false;if(grant&&dirty)schedule(500)}
function reset(){
 pending=null;
 button.textContent='Conectar con Google';
 el('summary').textContent='';
}
el('close').onclick=()=>dialog.close();
dialog.onclose=release;
dialog.oncancel=e=>{if(busy)e.preventDefault()};
function lock(value){busy=value;button.disabled=value;el('close').disabled=value;dialog.setAttribute('aria-busy',String(value))}
async function open(){
 if(working)return;
 el('auto').checked=readMeta().auto!==false;
 const id=++epoch;
 reset();el('last').textContent=last();dialog.showModal();lock(true);el('close').disabled=false;
 status.textContent='Preparando la conexión…';
 try{
  await window.klevyVocabulary.prepareGoogle();
  if(epoch!==id)return;
  status.textContent='Elegí tu cuenta para revisar los datos antes de combinarlos.';
  lock(false);
 }catch{if(epoch===id){status.textContent='Google no se pudo cargar. Revisá tu conexión y volvé a abrir esta ventana.';lock(false);button.disabled=true}}
}
async function preview(){
 status.textContent='Esperando la autorización de Google…';
 let timeout,auth,until;
 try{
  const response=await Promise.race([window.klevyVocabulary.authorizeDrive(),new Promise((_,reject)=>{
   timeout=setTimeout(()=>reject(Error('La autorización tardó demasiado. Volvé a conectar con Google.')),90000);
  })]);
   auth=response.auth||response;
  until=response.until;
 }finally{clearTimeout(timeout)}
 status.textContent='Revisando tus archivos de Klevy…';
 const account=(await request(auth,drive+'about?fields=user(permissionId,emailAddress,displayName)')).user;
 const meta=readMeta();
 guard(account?.permissionId&&account.emailAddress,'No pudimos verificar la cuenta de Drive.');
 guard(!meta.owner||meta.owner===account.permissionId,'Este dispositivo ya está vinculado con otra cuenta. Elegí la cuenta original.');
 const files=await list(auth);
 const token=snapshot(),packet=check(makePacket(token));
 const before=count(packet.data.practice),phrases=packet.vocabulary.cards.length;
 for(const file of files)merge(packet,check(await request(auth,drive+'files/'+file.id+'?alt=media')));
 check(packet);
 pending={auth,until,files,token,packet,owner:account.permissionId,device:meta.device||crypto.randomUUID()};
 status.textContent=account.emailAddress;
 el('summary').textContent=(files.length?'Al combinar':'Primera copia en Google Drive')+' · '+count(packet.data.practice)+' ejercicios (+'+(count(packet.data.practice)-before)+'), '+packet.vocabulary.cards.length+' frases propias (+'+(packet.vocabulary.cards.length-phrases)+') y '+packet.days.length+' días de práctica.';
 button.textContent='Combinar y guardar';
}
async function commit(){
 const {auth,until,files,token,packet,device,owner}=pending;
 status.textContent='Guardando el progreso…';
 const latest=await list(auth);
 guard(JSON.stringify(latest.map(f=>[f.id,f.version]))===JSON.stringify(files.map(f=>[f.id,f.version])),'El progreso cambió en Drive. Volvé a sincronizar.');
 guard(JSON.stringify(token)===JSON.stringify(snapshot()),'El progreso local cambió. Volvé a sincronizar.');
 const meta=readMeta();
 guard(!meta.owner||meta.owner===owner,'Cambió la cuenta. Volvé a sincronizar.');
 localStorage.setItem(metaKey,JSON.stringify({...meta,owner,device}));
 const uploaded=await uploadPacket(auth,device,files,packet);
 guard(uploaded.id,'No se pudo confirmar la copia de Drive.');
 const auto=!!el('auto').checked&&until>Date.now();
 if(auto){
  install(packet,token,'learning');
  localStorage.setItem(metaKey,JSON.stringify({owner,device,at:Date.now(),auto:true}));
  pending=null;
  dialog.close();
  activate({auth,until,owner,device});
  return;
 }
 apply(packet,token);
 try{localStorage.setItem(metaKey,JSON.stringify({owner,device,at:Date.now(),auto:false}));sessionStorage.setItem('klevy-sync-success','1')}catch{}
 pending=null;location.reload();
}
button.onclick=async()=>{
 if(busy)return;
 lock(true);
 try{if(pending)await commit();else await preview()}
 catch(error){
  reset();status.textContent=error instanceof TypeError||error.name==='TimeoutError'?'No se pudo confirmar la conexión. Revisá internet y reintentá.':error.message;
 }finally{if(store.status!=='restoring')lock(false)}
};
function mount(){
 const host=document.querySelector('#sync-launch');
 host.innerHTML='<div><strong>Progreso en Google Drive</strong><small></small></div><button id="sync-open" type="button" class="primary">Sincronizar</button>';
 const pause=document.createElement('button');
 pause.id='auto-pause';pause.type='button';pause.textContent=tr('Pause','Pausar');
 pause.onclick=stopAuto;
 host.firstElementChild.append(pause);
 paint();
 host.querySelector('#sync-open').onclick=open;
}
window.klevySync={mount,open,changed,screenChanged};
if(readMeta().auto)paint();
try{
 if(sessionStorage.getItem('klevy-sync-success')){
  sessionStorage.removeItem('klevy-sync-success');
  window.klevySimple.learning();
  const msg=document.querySelector('#sync-launch small');
  msg.setAttribute('role','status');msg.textContent='Progreso sincronizado · '+last().split(' · ').pop();
 }
}catch{}
})();
