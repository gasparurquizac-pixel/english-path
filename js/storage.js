// Keep learner data intact when reading fails or a stale tab tries to save.
window.klevyStorage=(()=>{
const key='english-path-offline',recoveryKey='klevy-before-restore',vocabularyKey='klevy-personal-vocabulary-v1';
let lastRaw=null,originalRaw=null,readable=false,issue='',getState=()=>null,exporter=value=>value,applyingRestore=false;
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function valid(value){
 if(!object(value))return false;
 for(const name of ['answers','correct'])if(name in value&&(!Number.isFinite(value[name])||value[name]<0))return false;
 if('completed'in value&&(!Array.isArray(value.completed)||!value.completed.every(x=>typeof x==='string')))return false;
 const maps={practice:[],practiceArchive:[],contentRevisions:[],preferences:[],study:['lastUnit','read','checks'],skills:['speaking','writing'],daily:['plans','archivedPlans'],notebook:[],context:['lessons'],variety:['records'],conversations:['records','drafts'],listening:['records','drafts'],news:['selections','drafts','records']};
 for(const [name,children]of Object.entries(maps)){
  if(!(name in value))continue;
  if(!object(value[name]))return false;
  for(const child of children)if(child in value[name]&&!object(value[name][child]))return false;
 }
 if(value.variety&&'seen'in value.variety&&!Array.isArray(value.variety.seen))return false;
 const records=[value.practice,value.practiceArchive,value.notebook,value.skills?.speaking,value.skills?.writing,value.context?.lessons,value.variety?.records,value.conversations?.records,value.conversations?.drafts,value.listening?.records,value.listening?.drafts,value.news?.records,value.news?.drafts];
 for(const map of records)if(map)for(const record of Object.values(map)){
  if(!object(record))return false;
  for(const name of ['checks','help','plays','reviewedTranscript'])if(name in record&&!Array.isArray(record[name]))return false;
  if('answers'in record&&!Array.isArray(record.answers)&&!object(record.answers))return false;
  for(const name of ['text','note','reflection','term','meaning','sentence','example','opinion','comprehension'])if(name in record&&typeof record[name]!=='string')return false;
 }
 return true;
}
const banner=document.createElement('aside');banner.id='storage-warning';banner.className='panel';banner.hidden=true;banner.setAttribute('aria-label','Estado del guardado');
banner.innerHTML='<p id="storage-message" role="status" aria-live="polite"></p><div class="storage-actions"><button id="storage-retry" type="button">Reintentar guardado</button><button id="storage-copy" type="button">Descargar esta sesión</button><button id="storage-original" type="button">Descargar datos anteriores</button><button id="storage-reload" type="button">Recargar progreso</button></div><p id="storage-copy-status" role="status"></p>';
document.querySelector('#app').before(banner);
const style=document.createElement('style');style.textContent='#storage-warning[hidden]{display:none}#storage-warning{border:2px solid var(--ux-focus,#a35f17);padding:16px;margin:18px 0}#storage-warning p{font-size:14px;margin:0 0 12px;line-height:1.7}#storage-warning .storage-actions{display:flex;gap:8px;flex-wrap:wrap}#storage-warning button{font-size:13px;min-height:44px}#storage-copy-status:empty{display:none}';document.head.append(style);
function report(kind){
 issue=kind;banner.hidden=!kind;
 const text={blocked:'No se pudo guardar el progreso en este navegador. Podés seguir practicando, pero descargá una copia de esta sesión antes de cerrar. Si liberaste espacio o habilitaste el guardado, volvé a intentar.',corrupt:'No pudimos leer el progreso guardado. Los datos anteriores se conservan sin cambios. Podés descargarlos y practicar durante esta sesión; lo nuevo no se guardará sobre ellos.',conflict:'El progreso cambió en otra pestaña. Esta pestaña detuvo el guardado para no sobrescribirlo. Si practicaste acá, descargá esta sesión antes de recargar el progreso actualizado.'};
 document.querySelector('#storage-message').textContent=text[kind]||'';
 document.querySelector('#storage-retry').hidden=kind!=='blocked';
 document.querySelector('#storage-original').hidden=kind!=='corrupt';
 document.querySelector('#storage-reload').hidden=kind==='blocked';
}
function load(){
 try{lastRaw=localStorage.getItem(key);originalRaw=lastRaw;readable=true}catch{report('blocked');return null}
 if(lastRaw===null)return null;
 try{const saved=JSON.parse(lastRaw);if(!valid(saved))throw Error('invalid-state');return saved}catch{report('corrupt');return null}
}
function write(value,replace=false){
 if(applyingRestore)return false;
 if(!replace&&(issue==='corrupt'||issue==='conflict'))return false;
 try{
  const actual=localStorage.getItem(key);
  if(!replace&&((readable&&actual!==lastRaw)||(!readable&&actual!==null))){report('conflict');return false}
  const raw=JSON.stringify(value);
  if(raw!==actual){localStorage.setItem(key,raw);window.klevySync?.changed();}
  lastRaw=raw;originalRaw=raw;readable=true;report('');return true;
 }catch{report('blocked');return false}
}
function downloadRaw(raw,filename){
 if(typeof raw!=='string')return;
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),link=document.createElement('a');
 link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function download(original=false){
 if(!original)window.klevyProductive?.flush?.();
 let raw;try{raw=original?originalRaw:JSON.stringify(exporter(getState()),null,2)}catch{
  document.querySelector('#storage-copy-status').textContent='No se pudo preparar una copia completa. No se modificaron tus datos.';return;
 }
 downloadRaw(raw,original?'klevy-datos-anteriores.json':'klevy-progreso-'+new Date().toISOString().slice(0,10)+'.json');
 document.querySelector('#storage-copy-status').textContent='Se solicitó la descarga. Conservá el archivo como copia de tus datos; no contiene grabaciones de audio.';
}
function capture(flush=true){
 if(flush)window.klevyProductive?.flush?.();
 let actual;try{actual=localStorage.getItem(key)}catch{report('blocked');throw Error('No se puede acceder al guardado. Habilitá el almacenamiento y volvé a intentar.')}
 if(applyingRestore||issue==='conflict'||(readable?actual!==lastRaw:actual!==null)){
  report('conflict');throw Error('El progreso cambió. Recargá Klevy y volvé a seleccionar la copia.');
 }
 return {raw:actual,live:JSON.stringify(getState()),vocabularyRaw:vocabularyRaw()};
}
function recovery(){return localStorage.getItem(recoveryKey)}
function clearRecovery(){try{localStorage.removeItem(recoveryKey);return true}catch{return false}}
function vocabularyRaw(){return localStorage.getItem(vocabularyKey)}
function restore(value,token,wrap,vocabulary){
 const current=capture();
 if(current.raw!==token.raw||current.live!==token.live||current.vocabularyRaw!==token.vocabularyRaw)throw Error('El progreso cambió desde el resumen. Volvé a seleccionar la copia antes de restaurar.');
 const previous=wrap(JSON.parse(token.live),token.vocabularyRaw);
 if(issue==='corrupt'&&token.raw!==null)previous.storedBeforeRestore=token.raw;
 const backup=JSON.stringify(previous),next=JSON.stringify(value);
 const replaceVocab=vocabulary!==undefined,nextVocab=vocabulary==null?null:JSON.stringify(vocabulary);
 let vocabularyWritten=false;
 const writeVocabulary=raw=>raw===null?localStorage.removeItem(vocabularyKey):localStorage.setItem(vocabularyKey,raw);
 let oldRecovery;try{oldRecovery=recovery()}catch{throw Error('No se pudo leer la copia anterior. El progreso actual se conserva.')}
 try{localStorage.setItem(recoveryKey,backup)}catch{throw Error('No se pudo guardar la copia anterior. Liberá espacio o habilitá el guardado. El progreso actual se conserva.')}
 try{
  if(localStorage.getItem(key)!==token.raw||vocabularyRaw()!==token.vocabularyRaw)throw Error('changed');
  if(replaceVocab&&nextVocab!==token.vocabularyRaw){writeVocabulary(nextVocab);vocabularyWritten=true;}
  localStorage.setItem(key,next);
 }catch(error){
  // Keep the recovery file if a second storage failure prevents rollback.
  if(vocabularyWritten)try{if(vocabularyRaw()===nextVocab)writeVocabulary(token.vocabularyRaw)}catch{
   throw Error('No se pudo completar la restauración. Usá la copia automática para recuperar el estado anterior.');
  }
  try{if(recovery()===backup){if(oldRecovery===null)localStorage.removeItem(recoveryKey);else localStorage.setItem(recoveryKey,oldRecovery)}}catch{}
  if(error.message==='changed'){report('conflict');throw Error('El progreso cambió en otra pestaña. Recargá Klevy antes de restaurar.')}
  throw Error('No se pudo guardar la restauración. El progreso actual se conserva. Revisá el espacio disponible y volvé a intentar.');
 }
 // Until reload, old callbacks/pagehide handlers must not write their previous session.
 applyingRestore=true;lastRaw=next;originalRaw=next;readable=true;report('');
}
document.querySelector('#storage-retry').onclick=()=>{window.klevyProductive?.flush?.();write(getState())};
document.querySelector('#storage-copy').onclick=()=>download();
document.querySelector('#storage-original').onclick=()=>download(true);
document.querySelector('#storage-reload').onclick=()=>location.reload();
window.addEventListener('storage',event=>{
 if(event.key!==key&&event.key!==null)return;
 try{if(event.storageArea===localStorage&&localStorage.getItem(key)!==lastRaw&&issue!=='corrupt')report('conflict')}catch{if(!issue)report('blocked')}
});
function resumeSync(){
 if(!applyingRestore||localStorage.getItem(key)!==lastRaw)throw Error('Recargá Klevy para ver los cambios.');
 Object.assign(getState(),JSON.parse(lastRaw));
 applyingRestore=false;
}
return {resumeSync,load,write,download,downloadRaw,capture,recovery,restore,vocabularyRaw,vocabularyKey,clearRecovery,exportWith:fn=>{exporter=fn},bind:getter=>{getState=getter},valid,get status(){return applyingRestore?'restoring':issue||'saved'}};
})();