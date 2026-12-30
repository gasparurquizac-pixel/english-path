(() => {
 const root = document.querySelector('#app');
 const key = 'klevy-personal-vocabulary-v1';
 const pickerKey = 'klevy-google-picker-browser-key';
 const scope = 'https://www.googleapis.com/auth/drive.file';
 let saved = { file: '', cards: [] }, lastRaw;
 try {
  lastRaw=localStorage.getItem(key);
  const raw = JSON.parse(lastRaw);
  if (raw && Array.isArray(raw.cards)) saved = raw;
 } catch {}
 let screen, practice, revealed, busy=false, sdk,pickerSdk;
 const clean = value => String(value ?? '').trim();
 const identity = value => clean(value).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
 function sheetDue(value){
  if(typeof value==='number'&&Number.isFinite(value)&&value>=25569&&value<100000){
   const utc=new Date((Math.floor(value)-25569)*86400000);
   return new Date(utc.getUTCFullYear(),utc.getUTCMonth(),utc.getUTCDate()).getTime();
  }
  const match=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(clean(value));
  if(!match)return 0;
  const [,day,month,year]=match.map(Number);
  const date=new Date(year,month-1,day);
  return year>=1970&&date.getFullYear()===year&&date.getMonth()===month-1&&date.getDate()===day
   ? date.getTime():0;
 }
 practice=restorePractice(saved);
 revealed=!!practice?.revealed;
 function rowsToCards(values, oldCards = []){
  const fields = values[0]?.map(identity) || [];
  const word = fields.indexOf('palabra / frase');
  const meaning = fields.indexOf('significado en español');
  const example = fields.indexOf('mi ejemplo');
  const source = fields.indexOf('frase donde apareció');
  if(word<0 || meaning<0) throw Error('La pestaña Vocabulario no tiene las columnas esperadas.');
  const review = fields.indexOf('revisión');
  const nextReview = fields.indexOf('próxima revisión');
  if(review!==7 || nextReview!==8) throw Error('Se esperaban Revisión y Próxima revisión en las columnas H e I.');
  const previous = new Map(oldCards.map(card => [card.id, card]));
  const cards = new Map();
  for(const [index,row] of values.slice(1).entries()){
   const term=clean(row[word]), translation=clean(row[meaning]);
   if(!term || !translation) continue;
   const id=JSON.stringify([identity(term),identity(translation)]);
   if(cards.has(id)){cards.get(id).row=null;continue;}
   const old=previous.get(id);
   const sheetValue=row[nextReview]??'';
   const due=old?.pending||old?.review?.[1]===sheetValue
    ? old?.due||sheetDue(sheetValue):sheetDue(sheetValue);
   cards.set(id,{id,term,translation,example:clean(row[example])||clean(row[source]),
    due,row:index+2,review:[row[review]??'',sheetValue],
    pending:previous.get(id)?.pending});
  }
  for(const card of previous.values()){
   if(card.pending&&!cards.has(card.id))cards.set(card.id,{...card,row:null,inactive:true});
  }
  return [...cards.values()];
 }
 function reviewUpdates(cards, formulas){
  const updates=[];
  for(const card of cards){
   if(!card.pending || !card.row)continue;
   const {before,after}=card.pending;
   if(card.review.every((value,i)=>value===after[i])){delete card.pending;continue;}
   if(!before || !card.review.every((value,i)=>value===before[i]))continue;
   if(formulas[card.row-1]?.some(value=>typeof value==='string'&&value.startsWith('=')))continue;
   updates.push({card,range:'Vocabulario!H'+card.row+':I'+card.row,values:[after]});
  }
  return updates;
 }
 function sheetDate(time){
  const date=new Date(time);
  return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000+25569;
 }
 function gapExample(card){
  const term=clean(card.term),example=clean(card.example);
  if(!term||!example)return null;
  const literal=term.split(/\s+/).map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+');
  const pattern=new RegExp('(?<![\\p{L}\\p{N}])'+literal+'(?![\\p{L}\\p{N}])','giu');
  const masked=example.replace(pattern,'___');
  return masked!==example&&/[\p{L}\p{N}]/u.test(masked)?masked:null;
 }
 function sessionCards(cards,now,mode,limit=10){
  return cards.filter(card=>!card.inactive&&card.due<=now&&(mode!=='gap'||gapExample(card)))
   .sort((a,b)=>Number(!a.due)-Number(!b.due)||a.due-b.due)
   .slice(0,limit);
 }
 function restorePractice(data){
  const session=data.session;
  if(!session||!['es-en','en-es','gap'].includes(session.mode)||
   !Array.isArray(session.ids)||!session.ids.length||session.ids.length>10||
   !Array.isArray(session.results)||session.results.length>session.ids.length)return null;
  const cards=session.ids.map(id=>data.cards.find(card=>card.id===id&&!card.inactive));
  if(cards.some(card=>!card)||(session.mode==='gap'&&cards.some(card=>!gapExample(card))))return null;
  return {cards,mode:session.mode,results:session.results,
   attempt:typeof session.attempt==='string'?session.attempt:'',finished:!!session.finished||session.results.length===cards.length,revealed:!!session.revealed};
 }
 function saveSession(session,isRevealed,cards=saved.cards,board=saved.board){
  const serial=session?{ids:session.cards.map(card=>card.id),mode:session.mode,
   results:session.results,attempt:session.attempt,finished:session.finished,revealed:isRevealed}:null;
  write({...saved,cards,board,session:serial});
  practice=session;
  revealed=isRevealed;
 }
 function write(next){
  if(window.klevyStorage?.status==='restoring'||localStorage.getItem(key)!==lastRaw)throw Error('El vocabulario cambió. Recargá Klevy para no sobrescribirlo.');
  const raw=JSON.stringify(next);
  localStorage.setItem(key,raw);
  lastRaw=raw;saved=next;window.klevySync?.changed();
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
  if(!sdk)sdk=loadScript('https://accounts.google.com/gsi/client').catch(error=>{sdk=null;throw error});
  return sdk;
 }
 function preparePicker(){
  if(!pickerSdk)pickerSdk=loadScript('https://apis.google.com/js/api.js').then(()=>new Promise((resolve,reject)=>{
   gapi.load('picker',{callback:resolve,onerror:reject,timeout:10000,ontimeout:reject});
  })).catch(error=>{pickerSdk=null;throw error});
  return pickerSdk;
 }
 function spreadsheetId(input){
  return /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([A-Za-z0-9_-]+)(?:[/?#]|$)/.exec(input.trim())?.[1]||'';
 }
  const googleConfig=()=>window.klevyVocabularyGoogle ?? {
   clientId:'51263963917-4iqm0b6panjfmsbsl0qstub8npm6gtse.apps.googleusercontent.com',
   projectNumber:'51263963917',
   apiKey:''
  };
 function accessToken(config,prompt='',withExpiry=false){
  return new Promise((resolve,reject)=>{
   const client=google.accounts.oauth2.initTokenClient({
    client_id:config.clientId,scope,
    callback:response=>response.access_token?resolve(withExpiry?{auth:response.access_token,until:Date.now()+1000*Math.max(0,Number(response.expires_in||3600)-60)}:response.access_token):reject(Error('Google no autorizó el acceso.')),
    error_callback:()=>reject(Error('La autorización de Google se cerró o no pudo abrirse.'))
   });
   client.requestAccessToken({prompt});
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
 async function sync(config,button,status,choose,directFile=''){
  if(busy)return;
  busy=true;
  button.disabled=true;
  status.classList.add('pv-skeleton');
  status.setAttribute('aria-busy','true');
  try{
   if((choose||(directFile&&directFile!==saved.file))&&saved.cards.some(card=>card.pending))throw Error('Actualizá primero la planilla actual para enviar los repasos pendientes.');
   const token=await accessToken(config);
   const needsPicker=!directFile&&(choose||!saved.file);
   if(needsPicker)await preparePicker();
   const file=directFile||(needsPicker?await pick(config,token):saved.file);
   if(!file)return;
   const endpoint='https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(file)+'/values';
   const headers={Authorization:'Bearer '+token};
   async function read(range,option){
    const response=await fetch(endpoint+'/'+encodeURIComponent(range)+'?valueRenderOption='+option,{headers});
    if(directFile&&(response.status===403||response.status===404))throw Error('Google no autorizó esta planilla para Klevy. Usá la misma cuenta y el mismo archivo que vinculaste en la PC.');
    if(!response.ok)throw Error('No se pudo leer Vocabulario. Revisá el acceso o elegí la planilla de nuevo.');
    return (await response.json()).values||[];
   }
   const formulas=await read('Vocabulario!H1:I','FORMULA');
   const values=await read('Vocabulario!A1:J','UNFORMATTED_VALUE');
   const cards=[...rowsToCards(values,file===saved.file?saved.cards.filter(card=>!card.local):[]),...saved.cards.filter(card=>card.local)];
   const updates=reviewUpdates(cards,formulas);
   if(updates.length){
    const response=await fetch(endpoint+':batchUpdate',{
     method:'POST',headers:{...headers,'Content-Type':'application/json'},
     body:JSON.stringify({valueInputOption:'RAW',data:updates.map(({range,values})=>({range,values}))})
    });
    if(!response.ok)throw Error('Google no pudo guardar los repasos. Siguen pendientes en Klevy.');
    for(const {card} of updates){card.review=card.pending.after;delete card.pending;}
   }
   write({file,cards,board:saved.board,syncedAt:Date.now(),session:file===saved.file?saved.session:null});
   practice=restorePractice(saved);
   revealed=!!practice?.revealed;
   const pending=cards.filter(card=>card.pending).length;
   if(screen?.isConnected)draw(pending
    ? 'Vocabulario actualizado. Quedaron '+pending+' repasos pendientes por cambios, duplicados o fórmulas en la planilla.'
    : 'Vocabulario y repasos actualizados.');
  }catch(error){status.textContent=error.message||'No se pudo actualizar el vocabulario.'}
  finally{busy=false;status.classList.remove('pv-skeleton');status.removeAttribute('aria-busy');button.disabled=false;}
 }
 function mountSearch(section){
  const input=section.querySelector('input');
  const results=section.querySelector('ul');
  const status=section.querySelector('[role="status"]');
  const normalize=value=>identity(value).normalize('NFD').replace(/\p{M}/gu,'');
  input.addEventListener('input',()=>{
   const query=normalize(input.value);
   results.replaceChildren();
   status.textContent='';
   if(!query)return;
   const matches=saved.cards.filter(card=>!card.inactive&&
    [card.term,card.translation,card.example].some(value=>normalize(value).includes(query)));
   status.textContent=matches.length>20
    ? 'Mostrando 20 de '+matches.length+' resultados. Afiná la búsqueda.'
    : matches.length ? matches.length+' '+(matches.length===1?'resultado':'resultados')
    : 'No encontramos coincidencias.';
   for(const card of matches.slice(0,20)){
    const item=document.createElement('li');
    const term=document.createElement('strong');
    term.lang='en';
    term.textContent=card.term;
    item.append(term,' · '+card.translation);
    if(card.example){
     const example=document.createElement('div');
     example.lang='en';
     example.textContent=card.example;
     item.append(example);
    }
    results.append(item);
   }
  });
 }
 function chalkboard(container,scene=false){
  const drawn=/^(shared|challenging|grandson|sink\s*\/\s*sank|measured|umbrella|draft|glow|thought)$/;
  const entries=Object.values(saved.board||{}).filter(entry=>!scene||drawn.test(identity(entry.term)));
  if(scene&&!entries.length){container.hidden=true;return;}
  const groups=new Map();
  for(const entry of entries){
   const term=identity(entry.term);
   if(!groups.has(term))groups.set(term,[]);
   groups.get(term).push(entry);
  }
  const summary=document.createElement('summary');
  summary.textContent='Mi pizarrón · '+groups.size;
  if(!scene)container.append(summary);
  const wall=document.createElement('div');
  wall.className='pv-chalk-wall';
  container.append(wall);
  if(!entries.length){wall.textContent='Las expresiones que marques como «La recordé» se quedan acá.';return;}
  const illustrations=new Map([
   ['umbrella','☂'],['puddle','💧'],['sun','☀'],['moon','☾'],['star','☆'],
   ['cloud','☁'],['tree','🌳'],['book','📖'],['coffee','☕'],['bicycle','🚲'],
   ['key','🔑'],['house','⌂'],['apple','🍎'],['cat','🐈'],['dog','🐕']
  ]);
  if(!scene)wall.style.cssText='display:flex;flex-wrap:wrap;align-items:end;gap:22px;background:radial-gradient(ellipse at top,#305046,#182c26);border:5px solid #836b50;padding:24px;color:#fff4d5';
  const caption=document.createElement('div');
  caption.className='pv-chalk-caption';
  caption.setAttribute('role','status');
  if(scene)container.classList.add('vocab-scene');
  const visible=scene?[...groups.values()].slice(-3).reverse():groups.values();
  for(const meanings of visible){
   const [entry]=meanings;
   const tile=document.createElement('button');
   tile.type='button';
   tile.lang='en';
   tile.style.cssText='display:grid;justify-items:center;gap:6px;background:transparent;color:inherit;border:0;min-height:48px;max-width:100%;overflow-wrap:anywhere;font-style:italic';
   const drawing=document.createElement('span');
   drawing.setAttribute('aria-hidden','true');
   drawing.style.cssText='font:46px Georgia,serif;line-height:1;color:#bde5cb;filter:grayscale(1)';
   drawing.textContent=illustrations.get(identity(entry.term))||'';
   const term=identity(entry.term);
   const sketches={
    challenging:'M8 65L36 31 50 48 76 16 111 65Z M65 30L76 35 87 30 M76 16V6H94L89 12H76',
    grandson:'M25 57Q25 32 42 31Q57 34 58 57 M70 59Q70 43 82 43Q95 43 97 59 M32 19a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M75 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M54 47L70 52 M23 42V69',
    'sink / sank':'M15 39Q23 34 31 39T47 39T63 39T79 39T95 39T111 39 M35 43L88 54 75 68 51 62Z M58 47L65 22 83 52 M96 58h.1 M102 50h.1',
    measured:'M17 31L101 13 109 42 24 60Z M31 28l3 13 M44 25l2 8 M57 22l3 13 M70 19l2 8 M83 16l3 13 M96 14l2 8',
    draft:'M28 12H76L90 26V68H28Z M76 12V26H90 M39 32H66 M39 43H60 M39 54H54 M60 61L64 49 97 17 104 24 71 57Z',
    glow:'M50 57V48Q30 29 45 17Q60 3 75 17Q90 29 70 48V57Z M52 64H68 M57 70H63 M60 1v7 M25 25h9 M86 25h9 M32 8l6 6 M88 8l-6 6 M59 49V32L53 27 M59 32L66 27',
    thought:'M29 48Q14 44 18 32Q17 23 30 22Q31 9 48 13Q59 4 70 14Q89 9 91 23Q106 26 101 39Q98 50 82 48Q69 59 56 52Q40 58 29 48Z M37 62a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M29 72h1',
    umbrella:'M13 42Q17 12 60 12Q103 12 107 42Q95 32 83 42Q70 32 60 42Q48 32 36 42Q24 32 13 42 M60 8V61Q60 74 73 68'
   };
   if(term==='shared'||Object.hasOwn(sketches,term)){
    const sketch=document.createElement('canvas');
    sketch.width=240;
    sketch.height=160;
    sketch.style.cssText='width:120px;height:80px';
    sketch.setAttribute('aria-hidden','true');
    const pen=sketch.getContext('2d');
    if(pen){
     pen.scale(2,2);
     pen.strokeStyle='#e7efd9';
     pen.lineWidth=2.2;
     pen.lineCap='round';
     pen.lineJoin='round';
     if(term!=='shared')pen.stroke(new Path2D(sketches[term]));
     else{
     for(const x of [23,97]){
      pen.save();
      pen.translate(x,0);
      pen.scale(x===23?1:-1,1);
      pen.beginPath();
      pen.arc(0,19,10,0,Math.PI*2);
      pen.moveTo(-14,66);
      pen.quadraticCurveTo(-14,34,0,34);
      pen.quadraticCurveTo(8,34,13,49);
      pen.lineTo(24,54);
      pen.moveTo(11,66);
      pen.lineTo(8,53);
      pen.stroke();
      pen.restore();
     }
     pen.beginPath();
     pen.moveTo(60,50);
     pen.quadraticCurveTo(51,44,43,46);
     pen.lineTo(46,62);
     pen.quadraticCurveTo(53,61,60,66);
     pen.quadraticCurveTo(67,61,74,62);
     pen.lineTo(77,46);
     pen.quadraticCurveTo(69,44,60,50);
     pen.lineTo(60,66);
     pen.stroke();
    }
    }
    tile.append(sketch);
   }else if(drawing.textContent)tile.append(drawing);
   tile.append(entry.term);
   tile.onclick=()=>{
    caption.replaceChildren();
    const heading=document.createElement('strong');
    heading.lang='en';
    heading.textContent=entry.term;
    caption.append(heading);
    const uses=document.createElement('ul');
    for(const {translation,example} of meanings){
     const row=document.createElement('li');
     row.textContent=translation;
     if(example){
      const phrase=document.createElement('span');
      phrase.lang='en';
      phrase.textContent=' · '+example;
      row.append(phrase);
     }
     uses.append(row);
    }
    caption.append(uses);
   };
   wall.append(tile);
  }
  container.append(caption);
 }
 function draw(message='',quick=false){
  screen=root.querySelector('#personal-vocabulary');
  if(!screen)return;
  const config=googleConfig();
  let localKey='';
  try{localKey=localStorage.getItem(pickerKey)||''}catch{}
  const connection={...config,apiKey:config.apiKey||localKey};
  const enabled=!!(connection.clientId&&connection.apiKey&&connection.projectNumber);
  const due=saved.cards.filter(card=>!card.inactive&&card.due<=Date.now());
  const pending=saved.cards.filter(card=>card.pending).length;
  screen.innerHTML='<p id="pv-status" role="status"></p><p id="pv-count"></p><p id="pv-cloud" class="simple-note"></p><section id="pv-search" class="panel" hidden><label for="pv-search-input"><strong>Buscar en mi vocabulario</strong></label><input id="pv-search-input" type="search" placeholder="Palabra o frase en inglés o español" style="display:block;width:100%;margin-top:8px;font-size:1rem"><div role="status"></div><ul></ul></section><section id="pv-practice" class="panel"></section><details id="pv-chalkboard" class="panel"></details><div class="pv-sheet-tools"><button id="pv-sync" disabled></button><details id="pv-sheet-config"><summary>Configurar planilla</summary><details id="pv-settings"><summary>Configurar clave de Google Picker</summary><form id="pv-key-form"><label for="pv-key">Clave de navegador restringida</label> <input id="pv-key" type="password" autocomplete="off" spellcheck="false" required> <button type="submit">Guardar clave</button></form></details><button id="pv-change" hidden disabled>Elegir otra planilla</button><details id="pv-link"><summary>Conectar con el enlace de mi planilla</summary><form id="pv-link-form"><label for="pv-link-url">Enlace de Google Sheets</label> <input id="pv-link-url" type="url" required> <button id="pv-link-submit" type="submit" disabled>Conectar planilla</button></form></details></details></div>';
  const find=id=>screen.querySelector('#'+id);
  const status=find('pv-status'), syncButton=find('pv-sync'), change=find('pv-change');
  status.textContent=message||('Cargando conexión con Google…');
  find('pv-settings').open=false;
  find('pv-link').open=!saved.file;
  find('pv-sheet-config').open=!saved.file;
  find('pv-key-form').onsubmit=event=>{
   event.preventDefault();
   const value=find('pv-key').value.trim();
   if(!/^AIza[A-Za-z0-9_-]{35}$/.test(value)){status.textContent='Pegá la clave de API completa de Google Picker.';return;}
   try{localStorage.setItem(pickerKey,value);draw('Clave guardada en este navegador.')}
   catch{status.textContent='No se pudo guardar la clave en este navegador.'}
  };
  find('pv-count').textContent=saved.cards.filter(card=>!card.inactive).length+' expresiones guardadas · '+due.length+' para practicar · '+pending+' repasos sin enviar';
  syncButton.textContent=saved.file?'Actualizar desde Google Sheets':'Elegir planilla de Google Sheets';
  change.hidden=!saved.file;
  const linkSubmit=find('pv-link-submit');
  if(connection.clientId)prepare().then(()=>{
   if(!message)status.textContent=enabled||saved.file?'':'Podés conectar una planilla ya autorizada pegando su enlace.';
   const practicing=practice&&!practice.finished;
   syncButton.disabled=!!practicing||(!saved.file&&!enabled);change.disabled=!!practicing||!enabled;linkSubmit.disabled=!!practicing;
  }).catch(()=>{status.textContent='No se pudo cargar Google. Volvé a abrir esta sección para reintentar.'});
  find('pv-link-form').onsubmit=event=>{
   event.preventDefault();
   if(linkSubmit.disabled)return;
   const id=spreadsheetId(find('pv-link-url').value);
   if(!id){status.textContent='Pegá el enlace completo de tu planilla de Google Sheets.';return;}
   sync(connection,linkSubmit,status,false,id);
  };
  syncButton.onclick=()=>sync(connection,syncButton,status,false);
  change.onclick=()=>sync(connection,change,status,true);
  const search=find('pv-search');
  search.hidden=!!(practice&&!practice.finished)||!saved.cards.some(card=>!card.inactive);
  if(!search.hidden)mountSearch(search);
  const ownCards=saved.cards.filter(card=>card.local&&!card.inactive);
  if(ownCards.length&&(!practice||practice.finished)){
   const library=document.createElement('details');
   library.className='panel';
   library.open=true;
   const summary=document.createElement('summary');
   summary.textContent='Mis frases guardadas · '+ownCards.length;
   const list=document.createElement('ul');
   for(const card of ownCards.slice().reverse()){
    const row=document.createElement('li');
    const phrase=document.createElement('strong');
    phrase.lang='en';
    phrase.textContent=card.example;
    row.append(phrase,' — '+card.translation);
    list.append(row);
   }
   library.append(summary,list);
   search.after(library);
  }
  const cloud=find('pv-cloud');
  const minutes=Math.max(0,Math.floor((Date.now()-saved.syncedAt)/60000));
  cloud.textContent=!navigator.onLine?'Sin conexión · Podés practicar con lo guardado':saved.syncedAt?'● Sincronizado '+(minutes<1?'recién':'hace '+minutes+' min'):'';
  const panel=find('pv-practice');
  if(!practice||practice.finished){
   const form=document.createElement('form');
   form.className='panel pv-own-phrase';
   form.innerHTML='<h3>Practicá con una frase tuya</h3><label>Frase en inglés<input name="example" required maxlength="400" placeholder="We shared a flat in Australia."></label><label>Expresión para completar<input name="term" required maxlength="100" placeholder="shared"></label><label>Traducción al español<input name="translation" required maxlength="400" placeholder="Compartimos un departamento en Australia."></label><p role="status"></p><button class="primary" type="submit">Guardar y practicar</button>';
   panel.before(form);
   form.onsubmit=event=>{
    event.preventDefault();
    if(busy)return;
    const fields=new FormData(form);
    const term=clean(fields.get('term')),translation=clean(fields.get('translation')),example=clean(fields.get('example'));
    const feedback=form.querySelector('[role="status"]');
    if(!term||!translation||!gapExample({term,example})){
     feedback.textContent='Ingresá la traducción y una frase que incluya la expresión exacta.';
     return;
    }
    const id=JSON.stringify(['local',identity(term),identity(example)]);
    const previous=saved.cards.find(item=>item.id===id);
    const card={...previous,id,term,translation,example,local:true,updatedAt:Date.now(),due:previous?.due||0};
    const cards=previous?saved.cards.map(item=>item.id===id?card:item):[...saved.cards,card];
    try{saveSession({cards:[card],mode:'gap',results:[],finished:false},false,cards)}
    catch{feedback.textContent='No se pudo guardar la frase en este navegador.';return}
    draw();
    root.querySelector('#pv-practice input')?.focus();
   };
  }
  chalkboard(find('pv-chalkboard'));
  function element(tag,value,lang){
   const el=document.createElement(tag);
   el.textContent=value;
   if(lang)el.lang=lang;
   panel.append(el);
   return el;
  }
  function action(label,handler,primary=false){
   const button=element('button',label);
   button.type='button';
   if(primary)button.className='primary';
   button.onclick=handler;
   return button;
  }
  function start(mode,limit=10,source=saved.cards){
   if(busy)return;
   const cards=sessionCards(source,Date.now(),mode,limit);
   if(!cards.length)return;
   try{saveSession({cards,mode,results:[],finished:false},false)}
   catch{status.textContent='No se pudo guardar la sesión en este navegador.';return;}
   draw();
   root.querySelector('#pv-prompt')?.focus();
  }
  if(quick&&(!practice||practice.finished)&&sessionCards(saved.cards,Date.now(),'es-en',5).length){
   const own=due.filter(card=>card.local&&gapExample(card));
   if(own.length)start('gap',5,own);
   else start('es-en',5);
   return;
  }
  if(!practice){
   if(!due.length){
    element('p',saved.cards.some(card=>!card.inactive)
     ? 'Terminaste los repasos disponibles por ahora.'
     : 'Conectá tu planilla para empezar a practicar.');
    return;
   }
   const size=Math.min(10,due.length);
   element('p','Primero las expresiones con repaso pendiente, después las nuevas.');
   action(size===1?'Practicar 1 expresión':'Practicar '+size+' expresiones',()=>start('es-en'),true);
   action('Inglés a español',()=>start('en-es'));
   if(due.some(card=>gapExample(card)))action('Completar mis frases',()=>start('gap'));
   else element('p','Para completar una frase, agregá a tu planilla un ejemplo que incluya la expresión.');
   return;
  }
  if(practice.finished){
   const recalled=practice.results.filter(result=>result.recalled).length;
   element('h3','Resultado de la sesión');
   element('p','Recordaste '+recalled+' de '+practice.results.length+' expresiones.');
   const difficult=practice.results.filter(result=>!result.recalled);
   if(difficult.length){
    element('p','Para volver a repasar');
    const list=element('ul','');
    for(const {term} of difficult){
     const item=document.createElement('li');item.lang='en';item.textContent=term;list.append(item);
    }
   }
   action('Ver mi pizarrón',()=>{
    const board=find('pv-chalkboard');
    board.open=true;
    board.querySelector('summary').focus();
   });
   if(pending)element('p','Usá Actualizar desde Google Sheets para enviar los repasos guardados.');
   action('Volver a mis tarjetas',()=>{
    try{saveSession(null,false);draw()}
    catch{status.textContent='No se pudo cerrar la sesión en este navegador.'}
   });
   return;
  }
  panel.dataset.sessionPosition=practice.results.length;
  panel.dataset.sessionTotal=practice.cards.length;
  const current=practice.cards[practice.results.length];
  if(current.local)element('p','Frase guardada en este navegador.');
  const mastery=current.pending?.after?.[0]||current.review?.[0];
  element('p',mastery?.includes?.('La sé')?'● ● ● · Dominada':mastery||current.due?'● ● ○ · En práctica':'● ○ ○ · Nueva');
  const reverse=practice.mode==='es-en',gap=practice.mode==='gap';
  element('p',(gap?'Completar mis frases':reverse?'Español a inglés':'Inglés a español')+' · '+(practice.results.length+1)+' de '+practice.cards.length);
  const prompt=element('h3',gap?gapExample(current):reverse?current.translation:current.term,reverse?'es':'en');
  prompt.id='pv-prompt';
  prompt.tabIndex=-1;
  if(!revealed){
   if(reverse||gap){
    const input=element('input','','en');
    input.type='text';
    input.placeholder='Escribí la respuesta en inglés';
    input.setAttribute('aria-label',input.placeholder);
    input.autocapitalize='none';
    input.spellcheck=false;
   }
   if(gap)element('p','Completá el espacio en inglés antes de ver la respuesta.');
   const reveal=action(gap?'Ver respuesta':reverse?'Ver expresión en inglés':'Ver significado',()=>{
    try{
     const attempt=panel.querySelector('input')?.value.trim();
     saveSession({...practice,attempt},true);
     draw(message);
     root.querySelector('#pv-answer')?.focus();
    }
    catch{status.textContent='No se pudo guardar la sesión en este navegador.'}
   },true);
   panel.querySelector('input')?.addEventListener('keydown',event=>{
    if(event.key!=='Enter'||event.isComposing||event.repeat)return;
    event.preventDefault();
    reveal.click();
   });
  }else{
   if(practice.attempt)element('p','Tu respuesta: '+practice.attempt,'en');
   const answer=element('div','');
   answer.className='pv-expected pv-flip';
   let startTouch;
   answer.addEventListener('touchstart',event=>{startTouch=event.touches[0]},{passive:true});
   answer.addEventListener('touchend',event=>{
    if(!startTouch)return;
    const end=event.changedTouches[0],dx=end.clientX-startTouch.clientX;
    const dy=end.clientY-startTouch.clientY;
    startTouch=null;
    if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)panel.querySelector(dx>0?'[data-recall="yes"]':'[data-recall="no"]')?.click();
   },{passive:true});
   const label=document.createElement('span');
   label.textContent='Respuesta esperada';
   const solution=document.createElement('strong');
   solution.lang=gap||reverse?'en':'es';
   solution.textContent=gap||reverse?current.term:current.translation;
   answer.append(label,solution);
   if(gap||reverse){
    const ipa=window.klevyPronunciation?.ipa(current.term);
    if(ipa){
     const phonetics=document.createElement('span');
     phonetics.className='word-ipa';
     phonetics.textContent=ipa;
     answer.append(phonetics);
    }
   }
   const audioText=gap||reverse?current.term:current.example||current.term;
   if('speechSynthesis' in window){
    action('Escuchar',()=>window.klevyPronunciation?.speak(audioText));
    action('Escuchar lento',()=>window.klevyPronunciation?.speak(audioText,.72));
   }
   answer.id='pv-answer';answer.tabIndex=-1;
   if(current.example){
    const example=element('blockquote','', 'en');
    example.className='language-example';
    const phrase=document.createElement('span');
    phrase.lang='en';
    const match=current.example.toLowerCase().indexOf(current.term.toLowerCase());
    if(match<0)phrase.textContent=current.example;
    else{
     const highlight=document.createElement('mark');
     highlight.textContent=current.example.slice(match,match+current.term.length);
     phrase.append(current.example.slice(0,match),highlight,current.example.slice(match+current.term.length));
    }
    example.append(phrase);
   }
   for(const [label,delay,recalled] of [['Me costó',3600000,false],['La recordé',86400000*3,true]]){
    const rating=action(window.klevyMode?.english?(recalled?'I remembered':'That was hard'):label,()=>{
     if(busy)return;
     try{
      const cards=rated(current,recalled,delay);
      const results=[...practice.results,{term:current.term,recalled}];
      saveSession({...practice,attempt:'',results,finished:results.length>=practice.cards.length},false,cards,recalled?{
       ...saved.board,[current.id]:{term:current.term,translation:current.translation,example:current.example}
      }:saved.board);
      window.klevyPracticeDays?.record();
      draw(practice.finished?'Sesión guardada en Klevy.':'');
      root.querySelector('#pv-prompt')?.focus();
     }catch{status.textContent='No se pudo guardar el repaso en este navegador.'}
    });
    rating.dataset.recall=recalled?'yes':'no';
   }
  }
  action('Terminar sesión',()=>{
   try{
    saveSession(practice.results.length?{...practice,finished:true}:null,false);
    draw();
   }catch{status.textContent='No se pudo cerrar la sesión en este navegador.'}
  });
 }
 function lookup(surface){
  const term=identity(surface);
  if(!term)return null;
  const matches=saved.cards.filter(card=>!card.inactive&&identity(card.term)===term);
  if(!matches.length)return null;
  return {meanings:[...new Set(matches.map(card=>card.translation))],phrase:term.includes(' '),
   example:matches.find(card=>card.example)?.example||''};
 }
 function rated(current,recalled,delay){
      const now=Date.now();
      const srs=current.local?window.klevyDaily.nextSchedule(saved.cards.find(c=>c.id===current.id),recalled,now):null;
      const due=srs?srs.dueAt:now+delay;
      const cards=saved.cards.map(item=>item.id===current.id?{
       ...item,...(srs?{srs}:{}),due,updatedAt:now,review:item.local?[recalled?'✅ La sé':'🔁 Repasar',sheetDate(due)]:item.review,pending:item.local?undefined:{before:item.pending?.before??item.review,
        after:[recalled?'✅ La sé':'🔁 Repasar',sheetDate(due)]}
      }:item);
      return cards;
 }
 // Only opaque references are copied to a daily plan, never sheet contents.
 function ref(card){
  let h=2166136261;
  for(const ch of card.id)h=Math.imul(h^ch.codePointAt(0),16777619);
  return (h>>>0).toString(36);
 }
 function available(){
  const reserved=new Set(practice&&!practice.finished?practice.cards.map(c=>c.id):[]);
  return saved.cards.filter(c=>!c.inactive&&c.due<=Date.now()&&!reserved.has(c.id))
    .sort((a,b)=>Number(!!b.local)-Number(!!a.local)||a.due-b.due);
 }
 const guided={
  due:()=>available().slice(0,3).map(ref),
  card:id=>{const c=available().find(x=>ref(x)===id);return c&&{...c,gap:gapExample(c)}},
  rate(id,ok){
   const c=available().find(x=>ref(x)===id);
   if(!c||busy)throw Error('Unavailable');
   write({...saved,cards:rated(c,ok,ok?259200000:3600000),board:ok?{...saved.board,[c.id]:{term:c.term,translation:c.translation,example:c.example}}:saved.board});
  }
 };
 window.klevyVocabulary={guided,prepareGoogle:prepare,reloadAfterSync(){
  lastRaw=localStorage.getItem(key);
  saved=JSON.parse(lastRaw)||{file:'',cards:[]};
  practice=null;
 },authorizeDrive:()=>accessToken(googleConfig(),'select_account',true),lookup,scene:container=>chalkboard(container,true),open:quick=>draw('',quick),resume(){
  return practice&&!practice.finished?{position:practice.results.length+1,total:practice.cards.length}:null;
 }};
})();
