(() => {
 const root = document.querySelector('#app');
 const key = 'klevy-personal-vocabulary-v1';
 const scope = 'https://www.googleapis.com/auth/drive.file';
 let saved = { file: '', cards: [] };
 try {
  const raw = JSON.parse(localStorage.getItem(key));
  if (raw && Array.isArray(raw.cards)) saved = raw;
 } catch {}
 let screen, current, revealed = false, busy = false, sdk;
 const clean = value => String(value ?? '').trim();
 const identity = value => clean(value).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
 function rowsToCards(values, oldCards = []){
  const fields = values[0]?.map(identity) || [];
  const word = fields.indexOf('palabra / frase');
  const meaning = fields.indexOf('significado en español');
  const example = fields.indexOf('mi ejemplo');
  const source = fields.indexOf('frase donde apareció');
  if(word<0 || meaning<0) throw Error('La pestaña Vocabulario no tiene las columnas esperadas.');
  const previous = new Map(oldCards.map(card => [card.id, card]));
  const cards = new Map();
  for(const row of values.slice(1)){
   const term=clean(row[word]), translation=clean(row[meaning]);
   if(!term || !translation) continue;
   const id=JSON.stringify([identity(term),identity(translation)]);
   if(cards.has(id)) continue;
   cards.set(id,{id,term,translation,example:clean(row[example])||clean(row[source]),due:previous.get(id)?.due||0});
  }
  return [...cards.values()];
 }
 function write(next){
  localStorage.setItem(key,JSON.stringify(next));
  saved=next;
 }
 function loadScript(url){
  return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=url;
   script.onload=resolve;
   script.onerror=()=>{script.remove();reject(Error('No se pudieron cargar los servicios de Google.'))};
   document.head.append(script);
  });
 }
 function prepare(){
  if(!sdk) sdk=Promise.all([
   loadScript('https://accounts.google.com/gsi/client'),
   loadScript('https://apis.google.com/js/api.js').then(()=>new Promise((resolve,reject)=>{
    gapi.load('picker',{callback:resolve,onerror:reject,timeout:10000,ontimeout:reject});
   }))
  ]).catch(error=>{sdk=null;throw error});
  return sdk;
 }
 function accessToken(config){
  return new Promise((resolve,reject)=>{
   const client=google.accounts.oauth2.initTokenClient({
    client_id:config.clientId,scope,
    callback:response=>response.access_token?resolve(response.access_token):reject(Error('Google no autorizó el acceso.')),
    error_callback:()=>reject(Error('La autorización de Google se cerró o no pudo abrirse.'))
   });
   client.requestAccessToken({prompt:''});
  });
 }
 function pick(config,token){
  return new Promise((resolve,reject)=>{
   new google.picker.PickerBuilder()
    .addView(new google.picker.DocsView().setMimeTypes('application/vnd.google-apps.spreadsheet'))
    .setDeveloperKey(config.apiKey).setAppId(config.projectNumber).setOAuthToken(token)
    .setOrigin(location.origin).setCallback(result=>{
     if(result.action===google.picker.Action.PICKED)resolve(result.docs?.[0]?.id||'');
     if(result.action===google.picker.Action.CANCEL)resolve('');
     if(result.action===google.picker.Action.ERROR)reject(Error('No se pudo seleccionar la planilla.'));
    }).build().setVisible(true);
  });
 }
 async function sync(config,button,status,choose){
  if(busy)return;
  busy=true;
  button.disabled=true;
  try{
   const token=await accessToken(config);
   const file=choose||!saved.file?await pick(config,token):saved.file;
   if(!file)return;
   const range=encodeURIComponent('Vocabulario!A1:J');
   const url='https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(file)+'/values/'+range;
   const response=await fetch(url,{headers:{Authorization:'Bearer '+token}});
   if(!response.ok)throw Error('No se pudo leer la pestaña Vocabulario. Revisá el acceso o elegí la planilla de nuevo.');
   const data=await response.json();
   const cards=rowsToCards(data.values||[],file===saved.file?saved.cards:[]);
   write({file,cards});
   current=null;
   if(screen?.isConnected)draw('Vocabulario actualizado.');
  }catch(error){status.textContent=error.message||'No se pudo actualizar el vocabulario.'}
  finally{busy=false;button.disabled=false;}
 }
 function draw(message=''){
  screen=root.querySelector('#personal-vocabulary');
  if(!screen)return;
  const config=window.klevyVocabularyGoogle;
  const enabled=!!(config?.clientId&&config?.apiKey&&config?.projectNumber);
  const due=saved.cards.filter(card=>card.due<=Date.now());
  if(!current) {current=due[0];revealed=false;}
  screen.innerHTML='<h2>Mi vocabulario</h2><p id="pv-status" role="status"></p><p id="pv-count"></p><button id="pv-sync" disabled></button><button id="pv-change" hidden disabled>Elegir otra planilla</button><article id="pv-card"></article>';
  const find=id=>screen.querySelector('#'+id);
  const status=find('pv-status'), syncButton=find('pv-sync'), change=find('pv-change');
  status.textContent=message||(!enabled?'La conexión con Google todavía necesita configuración.':'Cargando conexión con Google…');
  find('pv-count').textContent=saved.cards.length+' expresiones guardadas · '+due.length+' para practicar';
  syncButton.textContent=saved.file?'Actualizar desde Google Sheets':'Elegir planilla de Google Sheets';
  change.hidden=!saved.file;
  if(enabled)prepare().then(()=>{
   if(!message)status.textContent='';
   syncButton.disabled=false;change.disabled=false;
  }).catch(()=>{status.textContent='No se pudo cargar Google. Volvé a abrir esta sección para reintentar.'});
  syncButton.onclick=()=>sync(config,syncButton,status,false);
  change.onclick=()=>sync(config,change,status,true);
  if(!current)return;
  const card=find('pv-card');
  const heading=document.createElement('h3');
  heading.lang='en';heading.textContent=current.term;card.append(heading);
  if(!revealed){
   const reveal=document.createElement('button');
   reveal.textContent='Ver significado';reveal.onclick=()=>{revealed=true;draw(message)};
   card.append(reveal);return;
  }
  for(const [value,lang] of [[current.translation,'es'],[current.example,'en']]){
   if(value){const p=document.createElement('p');p.lang=lang;p.textContent=value;card.append(p)}
  }
  for(const [label,delay] of [['Me costó',3600000],['La recordé',86400000*3]]){
   const rate=document.createElement('button');rate.textContent=label;card.append(rate);
   rate.onclick=()=>{
    try{
     write({...saved,cards:saved.cards.map(item=>item.id===current.id?{...item,due:Date.now()+delay}:item)});
     current=null;draw(message);
    }catch{status.textContent='No se pudo guardar el repaso en este navegador.'}
   };
  }
 }
 window.klevyVocabulary={open(){current=null;draw()}};
})();
