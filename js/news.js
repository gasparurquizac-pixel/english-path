
(()=>{
const root=document.querySelector('#app'),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let current=null,payload=null,loading=null,epoch=0,curatedPromise;
const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const date=s=>new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',dateStyle:'medium',timeStyle:'short'}).format(new Date(s));
function ensure(){state.news={selections:{},drafts:{},records:{},...state.news};for(const k of ['selections','drafts','records'])state.news[k]=state.news[k]||{}}
function saveNews(){if(save())return true;const el=document.querySelector('#news-status');if(el)el.textContent='No se pudo guardar en este navegador. Tu progreso sigue disponible durante esta sesión.';return false}
function valid(p){if(!p||p.version!==1||!p.article)return false;const a=p.article;try{const u=new URL(a.url);return u.protocol==='https:'&&!u.username&&!u.password&&(u.hostname==='nasa.gov'||u.hostname.endsWith('.nasa.gov')||u.hostname==='www.theguardian.com')&&a.id===a.url&&typeof a.title==='string'&&typeof a.excerpt==='string'&&a.excerpt.length>=40&&a.excerpt.length<=3000&&a.title.length<400&&Number.isFinite(Date.parse(a.publishedAt))&&Date.parse(a.publishedAt)<=Date.now()+60000&&Number.isFinite(Date.parse(p.checkedAt))}catch{return false}}
async function getJSON(url){const r=await fetch(url,{cache:'no-cache',signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('fetch');return r.json()}
const publishedSnapshot='https://raw.githubusercontent.com/gasparurquizac-pixel/english-path/main/news/latest.json';
const onGitHubPages=location.hostname==='gasparurquizac-pixel.github.io';
const isRecent=p=>valid(p)&&Date.now()-Date.parse(p.article.publishedAt)<=30*864e5;
async function load(){
 ensure();
 const d=day(),cached=state.news.selections[d];
 if(isRecent(cached)&&!cached.fallback)return cached;
 if(loading)return loading;
 loading=(async()=>{
  const source=onGitHubPages?publishedSnapshot+'?day='+encodeURIComponent(d):'api/news';
  let p;
  try{p=await getJSON(source)}catch{}
  if(isRecent(p)&&p.selectionDay===d){
   p={...p,fallback:false};
  }else{
   let bundled;
   try{bundled=await getJSON('news/latest.json')}catch{}
   p=[p,bundled,...Object.values(state.news.selections)].filter(x=>isRecent(x)&&x.article.publisher==='NASA')
     .sort((a,b)=>Date.parse(b.article.publishedAt)-Date.parse(a.article.publishedAt)
       ||Date.parse(b.checkedAt)-Date.parse(a.checkedAt))[0];
   if(!p)throw Error('unavailable');
   p={...p,fallback:true};
  }
try{curatedPromise=curatedPromise||getJSON('news/curated.json').catch(()=>{curatedPromise=null;return {}});const all=await curatedPromise;p.adaptation=all[p.article.id]||p.adaptation||null}catch{}state.news.selections[d]=p;trimSelections();saveNews();return p})().finally(()=>{loading=null});return loading}
function media(){window.klevyProductive.cleanup();window.klevyWordHelp?.close();root.querySelectorAll('audio').forEach(a=>a.pause());stopVoice()}
let onSummary=null;
function cancel(){onSummary=null;epoch++;media();current=null;payload=null}
function back(){const b=document.querySelector('#simple-back');b.hidden=false;b.textContent='← Hoy';b.onclick=()=>window.klevySimple.today()}
function page(title,body){root.innerHTML=`<section class="panel news" data-simple-screen="news"><p class="study-kicker">EL INGLÉS DE HOY · ${state.level}</p><h2>${E(title)}</h2>${body}<p id="news-status" class="simple-note" role="status"></p></section>`;back();window.scrollTo({top:0,behavior:'instant'})}
function newsLabel(a){
 const key=state.level+':'+a.id;
 if(state.news.records[key]?.quizKey)return 'Ver resultado';
 return state.news.drafts[key]?.stage===1?'Continuar preguntas':'Leer y practicar';
}
const topics={ai:['IA','AI'],tech:['Tecnología','Tech'],economy:['Economía','Economy'],sports:['Deportes','Sports'],travel:['Viajes','Travel'],world:['Actualidad','World'],space:['Espacio','Space']};
const offline={"ai":{"id":"https://www.theguardian.com/australia-news/2026/dec/14/artificial-intelligence-david-shoebridge-albanese-cyber-attacks-hacks","url":"https://www.theguardian.com/australia-news/2026/dec/14/artificial-intelligence-david-shoebridge-albanese-cyber-attacks-hacks","title":"‘Gambling with our survival’: Greens call for urgent AI controls as Albanese meets OpenAI and Anthropic bosses","excerpt":"Exclusive: David Shoebridge rejects Labor’s mooted copyright reforms, potentially dooming its artificial intelligence plans","publisher":"The Guardian","publishedAt":"2026-12-14T05:10:05.000Z","feed":"https://www.theguardian.com/technology/artificialintelligenceai/rss","textKind":"publisher-excerpt"},"tech":{"id":"https://www.theguardian.com/technology/2026/dec/14/meta-down-instagram-facebook-whatsapp-outage-reported-us-australia","url":"https://www.theguardian.com/technology/2026/dec/14/meta-down-instagram-facebook-whatsapp-outage-reported-us-australia","title":"Meta users around world report problems accessing Instagram, Facebook and WhatsApp","excerpt":"Tens of thousands have reported issues accessing social media platforms, according to outage tracker Downdetector","publisher":"The Guardian","publishedAt":"2026-12-14T09:35:13.000Z","feed":"https://www.theguardian.com/technology/rss","textKind":"publisher-excerpt"},"economy":{"id":"https://www.theguardian.com/business/2026/dec/13/bank-of-england-expected-to-raise-interest-rates-for-second-month-in-row","url":"https://www.theguardian.com/business/2026/dec/13/bank-of-england-expected-to-raise-interest-rates-for-second-month-in-row","title":"Bank of England expected to raise interest rates for second month in row","excerpt":"Decision amid concerns about entrenched inflation comes as households also face steep rise in energy bills","publisher":"The Guardian","publishedAt":"2026-12-13T15:00:07.000Z","feed":"https://www.theguardian.com/business/economics/rss","textKind":"publisher-excerpt"},"world":{"id":"https://www.theguardian.com/world/2026/dec/14/violent-political-gangs-in-kenya-use-tiktok-to-advertise-their-services","url":"https://www.theguardian.com/world/2026/dec/14/violent-political-gangs-in-kenya-use-tiktok-to-advertise-their-services","title":"Goons for hire: gangs using TikTok to advertise services to Kenyan politicians","excerpt":"Organised groups known as ‘goons’ – recruited by politicians to intimidate rivals – are moving online, research finds","publisher":"The Guardian","publishedAt":"2026-12-14T06:00:27.000Z","feed":"https://www.theguardian.com/world/rss","textKind":"publisher-excerpt"},"sports":{"id":"https://www.theguardian.com/sport/2026/dec/13/anthony-joshua-tyson-fury-lennox-lewis-retirement","url":"https://www.theguardian.com/sport/2026/dec/13/anthony-joshua-tyson-fury-lennox-lewis-retirement","title":"Anthony Joshua finally beat Tyson Fury. What more does he have to prove?","excerpt":"Anthony Joshua waited years to fight Tyson Fury. After a dreary win in Cardiff, he has a chance to leave boxing on his own…","publisher":"The Guardian","publishedAt":"2026-12-13T09:00:03.000Z","feed":"https://www.theguardian.com/sport/rss","textKind":"publisher-excerpt"},"travel":{"id":"https://www.theguardian.com/travel/2026/dec/14/aufguss-sauna-spa-break-south-tirol-italy","url":"https://www.theguardian.com/travel/2026/dec/14/aufguss-sauna-spa-break-south-tirol-italy","title":"Towel waving, trancey drum beats and naked bodies: my initiation into the world of Aufguss sauna in the mountains of Italy","excerpt":"Forget steamy serenity, an Aufguss session is ‘like going to a very hot theatre’ with music, comedy and choreography. A spa hotel in South…","publisher":"The Guardian","publishedAt":"2026-12-14T07:00:26.000Z","feed":"https://www.theguardian.com/travel/rss","textKind":"publisher-excerpt"}};
let serial=0;
const selected=()=>Object.hasOwn(topics,state.preferences?.newsTopic)?state.preferences.newsTopic:'space';
async function topicLoad(topic){
 if(topic==='space')return load();
 ensure();
 const d=day(),key=d+':'+topic,cached=state.news.selections[key];
 if(isRecent(cached)&&!cached.fallback)return cached;
 let chosen;
 try{
  const response=await getJSON('https://klevy.pages.dev/api/topics?topic='+topic);
  if(response.topic!==topic)throw Error('topic');
  const choices=response.articles.map(article=>({version:1,selectionDay:d,checkedAt:response.checkedAt,article})).filter(isRecent);
  const used=new Set(Object.entries(state.news.selections).filter(([k])=>!k.startsWith(d+':')).map(([,x])=>x.article.id));
  chosen=choices.find(p=>!used.has(p.article.id)&&!state.news.records[state.level+':'+p.article.id])||choices[0];
 }catch{}
 if(!chosen){
  const old=Object.entries(state.news.selections).filter(([k,v])=>k.endsWith(':'+topic)&&valid(v)).sort(([a],[b])=>b.localeCompare(a))[0]?.[1];
  chosen={...(old||{version:1,selectionDay:d,checkedAt:'2026-12-14T10:43:00Z',article:offline[topic]}),fallback:true};
 }
 if(!valid(chosen))throw Error('unavailable');
 state.news.selections[key]=chosen;
 trimSelections();saveNews();return chosen;
}
function trimSelections(){
 for(const k of Object.keys(state.news.selections).sort().slice(0,-42))delete state.news.selections[k];
}
function attach(){
 const host=root.querySelector('[data-simple-screen="today"]');
 if(!host||document.querySelector('#news-daily'))return;
 const detail=document.createElement('details');detail.id='news-daily';detail.className='simple-details';
 detail.innerHTML='<summary><span id="news-title"></span><span class="news-preview" lang="en"></span></summary><div class="topic-list" role="group"></div><div id="news-teaser"></div>';
 host.insertBefore(detail,host.querySelector('.simple-details'));
 const list=detail.querySelector('.topic-list'),box=detail.querySelector('#news-teaser');
 const en=window.klevyMode?.english;
 list.setAttribute('aria-label',en?'Choose a topic':'Elegí un tema');
 for(const [key,names] of Object.entries(topics)){
  const b=document.createElement('button');
  b.type='button';b.dataset.topic=key;b.textContent=names[en?1:0];list.append(b);
  b.onclick=()=>{if(selected()===key&&box.querySelector('#news-open'))return;state.preferences.newsTopic=key;saveNews();refresh()};
 }
 async function refresh(){
  const ticket=++serial,topic=selected(),name=topics[topic][en?1:0];
  for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
  detail.querySelector('#news-title').textContent=(en?'Daily news':'Noticia del día')+' · '+name;
  const preview=detail.querySelector('.news-preview');
  preview.textContent='';box.innerHTML='<p role="status">Buscando una lectura reciente…</p>';
  try{
   const p=await topicLoad(topic);
   if(ticket!==serial||!detail.isConnected)return;
   const label=newsLabel(p.article);
   preview.textContent=(label==='Ver resultado'?(en?'✓ Completed · ':'✓ Completada · '):'')+p.article.title;
   box.innerHTML=`<p class="simple-note">${E(p.article.publisher)} · ${E(date(p.article.publishedAt))}</p>${p.fallback?'<p class="simple-note">Lectura guardada. No se pudo actualizar la fuente.</p>':''}<button class="primary" id="news-open">${label}</button>`;
   box.querySelector('button').onclick=()=>open(p);
  }catch{
   if(ticket!==serial||!detail.isConnected)return;
   box.innerHTML='<p>No pudimos cargar esta lectura. Elegí otro tema o reintentá.</p><button>Volver a intentar</button>';
   box.querySelector('button').onclick=refresh;
  }
 }
 refresh();
}
async function open(p,finish=null){onSummary=finish;media();const ticket=++epoch;if(!valid(p)){page('Preparando la lectura','<p role="status">Buscando la selección…</p>');try{p=await topicLoad(selected())}catch{if(ticket!==epoch)return;page('No pudimos actualizar','<p>Podés volver a Hoy y continuar tu práctica. Tu progreso se conserva.</p>');return}}if(ticket!==epoch)return;payload=p;ensure();const k=state.level+':'+p.article.id;current=state.news.drafts[k]||state.news.records[k];if(!current){current={level:state.level,id:p.article.id,stage:0,comprehension:'',opinion:'',checks:[],startedAt:Date.now()};state.news.drafts[k]=current;saveNews()}render()}
function adaptation(){return payload.adaptation?.[current.level]||null}
function metadata(){const a=payload.article;return `<p class="simple-note">${E(a.publisher)} · Publicado: ${E(date(a.publishedAt))}</p>${payload.fallback?`<p class="news-stale" role="status">Selección guardada. No pudimos actualizarla; última consulta: ${E(date(payload.checkedAt))}.</p>`:Date.now()-Date.parse(a.publishedAt)>7*864e5?'<p class="news-stale">Esta publicación tiene más de una semana. Se muestra la última lectura disponible.</p>':''}`}
function source(){const a=payload.article;return `<details class="simple-details"><summary>Fuente y actualización</summary><p><a href="${E(a.url)}" target="_blank" rel="noopener noreferrer">Abrir publicación original de ${E(a.publisher)} ↗</a></p><p class="simple-note">Consulta de la fuente: ${E(date(payload.checkedAt))}. La selección se consulta al abrir esta sección y queda guardada durante el día en este navegador. Puede repetirse si no hay nuevas publicaciones adecuadas.</p><p class="simple-note">Las nuevas selecciones usan el resumen RSS original. Las adaptaciones, preguntas y ejemplos de Klevy se identifican aparte. Klevy no está afiliado a la fuente.</p></details>`}
function reading(text){return text.split(/\n+/).filter(Boolean).map(p=>`<p lang="en" data-context-sentence data-context-material="news:${E(payload.article.id)}">${E(p)}</p>`).join('')}
function makeQuiz(article,level,adapted){
 const b2=level==='B2',text=adapted?.text||article.excerpt;
 const questions=[];
 function add(prompt,answer,others,why){
  let hash=0;
  for(const c of article.id+level)hash=(hash*31+c.charCodeAt(0))>>>0;
  const index=(hash+questions.length*2)%3,options=others.slice();
  options.splice(index,0,answer);
  questions.push([prompt,options,index,why]);
 }
 if(adapted?.question)questions.push(adapted.question);
 if(article.id.endsWith('/record-heat-in-californias-coastal-waters/')&&text.includes('El Niño')){
  add(b2?'Which statement best summarises the report?':'What reached record highs?',
   b2?'El Niño contributed to record ocean temperatures after a long marine heat wave.':'Sea surface temperatures',
   b2?['A marine heat wave ended as soon as El Niño arrived.','El Niño brought coastal temperatures back to normal.']:['Wind speeds along the coast','Air temperatures in the mountains'],
   '“Sea surface temperatures” se refiere a la temperatura del agua en la superficie del mar. El texto dice que alcanzó valores récord.');
  add('What happened before El Niño arrived?','A long marine heat wave',['A sudden drop in sea levels','A short period of unusually cold water'],
   '“In the wake of” significa “después de”. La ola de calor marino ya venía ocurriendo cuando llegó El Niño.');
  add(b2?'What does “helped drive” imply here?':'What role did El Niño play?',
   b2?'It was a contributing factor.':'It helped raise the temperature.',
   b2?['It was the only possible cause.','It had no effect on the warming.']:['It cooled the water.','It stopped the warming.'],
   '“Helped drive” indica que contribuyó al aumento. La noticia no dice que haya sido la única causa.');
  return questions;
 }
 if(article.id.includes('/kazakhstan-joins-artemis-accords-')&&text.includes('79th')){
  add('What did Kazakhstan do?','It signed the Artemis Accords.',['It launched a new satellite.','It left the space coalition.'],'“Became the 79th signatory” significa que fue el país número 79 en firmar el acuerdo.');
  add('What is one goal of the coalition?','Safe and transparent space exploration',['A new international airport','Commercial flights to the Moon'],'El objetivo aparece después de “to advance”, que acá significa “promover”.');
  add(b2?'What distinction does the article make between 79 and 20?':'How many countries joined in 2026?',b2?'79 signed in total and 20 joined in 2026.':'20 countries',b2?['79 joined in 2026 and 20 left.','20 signed in total and 79 applied.']:['79 countries','59 countries'],'El 79 indica el total de firmantes. El récord anual de 2026 fue de 20 incorporaciones.');
  return questions;
 }
 // Only use details present in the reading. Exclude distractors found elsewhere in it.
 const full=(article.title+' '+text).toLowerCase();
 const seen=new Set();
 function detail(prompt,value,alternatives,source){
  const others=alternatives.filter(v=>!full.includes(v.toLowerCase())).slice(0,2);
  if(!value||others.length<2||seen.has(value.toLowerCase())||questions.length>=3)return;
  seen.add(value.toLowerCase());
  add(prompt,value,others,source);
 }
 const groups=[
 ['Which issue is mentioned in the report?',['inflation','interest rates','energy bills','unemployment','tax cuts','trade tariffs','housing costs','income tax','wages','rent','debt','exports','mortgages','pensions']],
 ['Which technology does the text refer to?',['artificial intelligence','social media','chatbots','cloud computing','virtual reality','facial recognition','robotics','smartphones','data centres','video games','electric vehicles','search engines']],
 ['Which activity is mentioned?',['boxing','hiking','football','cricket','tennis','cycling','swimming','skiing','running','golf','racing','rugby','basketball','surfing','sailing']],
 ['Which detail appears in the description?',['music','mountains','beaches','hotels','trains','flights','museums','festivals','restaurants','gardens','castles','islands','tourists','a spa','a campsite','snow']],
 ['Which group of people does the text refer to?',['politicians','voters','workers','teachers','officials','ministers','residents','lawyers','journalists','families','visitors','households','fans','players','travellers']],
 ['Which organisation appears in the text?',['OpenAI','Google','Meta','Apple','Microsoft','Amazon','Anthropic','Nvidia','Netflix','Downdetector','TikTok','the Bank of England','the United Nations']],
 ['Which subject is mentioned in the excerpt?',['copyright','privacy','climate change','healthcare','education','immigration','safety','transport','elections','data protection','online advertising']],

 ['Which place does the article mention?', ['California','Florida','Texas','Alaska','Australia','Canada','Japan','Europe','India','China','Brazil','Africa','Antarctica','Greenland','Hawaii','Argentina','Houston','Washington']],
 ['Which destination or object in space is mentioned?', ['Mars','the Moon','Venus','Jupiter','Saturn','the Sun','Mercury','Europa','Pluto','the Milky Way']],
 ['Which mission, programme or instrument is named?', ['Artemis','Voyager','Hubble','Apollo','Landsat','Webb','Perseverance','Curiosity','Orion','Parker Solar Probe','Juno','Cassini','Europa Clipper']],
 ['Which environmental feature or event is mentioned?', ['wildfires','glaciers','sea ice','hurricanes','flooding','drought','clouds','rainfall','snow','storms','a heat wave','coral reefs','earthquakes','volcanoes','forests']],
 ['What equipment or vehicle is mentioned?', ['a satellite','a telescope','a rocket','a spacecraft','a rover','a helicopter','a camera','a drone','an aircraft','a balloon','a spacesuit']],
 ['Who is mentioned in the report?', ['astronauts','scientists','engineers','researchers','pilots','students','teachers','farmers','divers','doctors']]
 ];
 const sentences=text.split(/(?<=[.!?])\s+(?=[A-Z])/);
 for(const [prompt,words] of groups){
  const found=words.find(w=>new RegExp('\\b'+w+'\\b','i').test(text));
  if(found)detail(prompt,found,words,'El fragmento menciona ese dato en esta frase: “'+sentences.find(s=>s.toLowerCase().includes(found.toLowerCase()))+'”');
 }
 const n=text.match(/\b([1-9]\d{0,3}) (days?|hours?|minutes?|months?|years?|people|countries|miles|kilometers|astronauts?|missions?)\b/i);
 if(n&&+n[1]>1){
  const unit=n[2],v=+n[1];
  detail('Which figure does the report give in '+unit+'?',n[0],[v+2,v+5,v+10,v+20].map(i=>i+' '+unit),'El dato que aparece en la lectura es “'+n[0]+'”.');
 }
 // For short or unfamiliar feeds, test the headline and a specific passage.
 const subject=Object.keys(offline).find(k=>offline[k].feed===article.feed);
 const headlines={
  ai:['Schools review their rules for using AI tutors','Chip makers compete to power new data centres','Report compares the accuracy of translation tools'],
  tech:['Phone makers agree on a charging standard','New privacy settings arrive for mobile users','Computer sales grow as prices fall'],
  sports:['A late goal decides the league title','National team prepares for a new season','Rain delays the tennis final'],
  economy:['Exports increase as international demand grows','Retailers hire extra staff for the summer','New housing projects attract overseas investors'],
  travel:['A rail journey through the Swiss Alps','Local guides share their favourite city walks','A weekend exploring the coast by bike'],
  world:['Local elections draw a record turnout','Neighbouring countries agree on a trade deal','Cities expand public transport networks']
 };
 const alternatives=headlines[subject]||['A new weather satellite enters orbit','Scientists study changes in polar ice','Astronauts train for a lunar mission','Engineers test a reusable aircraft','A telescope captures distant galaxies'];
 if(questions.length<2){
  const title=article.title.trim();
  if(title)add('Which headline belongs to this report?',title,alternatives.filter(x=>x.toLowerCase()!==title.toLowerCase()).slice(0,2),'El título original de la noticia es “'+title+'”.');
 }
 if(questions.length<3){
  const words=text.trim().split(/\s+/);
  if(words.length>=7){
   const count=b2&&words.length>=15?5:Math.min(3,Math.floor(words.length/3)),at=Math.max(2,Math.floor((words.length-count)/2));
   const answer=words.slice(at,at+count).join(' ');
   const snippet=[...words.slice(Math.max(0,at-6),at),'___',...words.slice(at+count,at+count+6)].join(' ');
   const other=[];
   for(let i=0;i+count<=words.length;i+=count){
    const phrase=words.slice(i,i+count).join(' ');
    if(!phrase.includes('…')&&phrase!==answer&&!other.includes(phrase)&&!text.includes(snippet.replace('___',phrase)))other.push(phrase);
   }
   if(other.length>=2)add('Which phrase completes this part of the report? “'+snippet+'”',answer,other.slice(0,2),'La secuencia del texto es “'+snippet.replace('___',answer)+'”.');
  }
 }
 if(!questions.length)add('Which phrase appears in this report?',text.slice(0,75),alternatives.filter(x=>!text.includes(x)).slice(0,2),'El fragmento comienza con esas palabras.');
 return questions;
}
function render(){
 media();
 const a=payload.article,t=adaptation(),k=current.level+':'+current.id;
 const quiz=makeQuiz(a,current.level,t),signature=JSON.stringify(quiz.map(q=>q.slice(0,3)));
 const previous=state.news.records[k];
 const completed=previous?.quizKey===signature&&previous.choices?.length===quiz.length;
 if(completed)current=previous;
 if(current.quizKey!==signature){
  current={...current,quizKey:signature,choices:[],stage:0,position:0};
  state.news.drafts[k]=current;
  if(t&&Number.isInteger(current.answer)&&current.answer>=0&&current.answer<3){
   current.choices=[current.answer];current.stage=1;
  }
 }
 const answers=current.choices;
 const total=quiz.length,score=answers.filter((v,i)=>quiz[i]?.[2]===v).length;
 const passage=reading(t?.text||a.excerpt);
 const savedText=[current.comprehension,current.opinion].filter(Boolean).map(v=>'<p>'+E(v)+'</p>').join('');
 const notes=savedText?'<details class="simple-details"><summary>Mis notas anteriores</summary>'+savedText+'</details>':'';
 const reread='<details class="simple-details"><summary>Volver a leer la noticia</summary>'+passage+'</details>';
 const label=total===1?'1 pregunta':total+' preguntas';
 function result(i){
  const [prompt,options,right,why]=quiz[i],ok=answers[i]===right;
  return `<div class="feedback"><strong>${ok?'¡Correcto!':'Respuesta incorrecta'}</strong>
   ${ok?'':'<p>Elegiste <span lang="en">'+E(options[answers[i]])+'</span></p>'}
   <p>Respuesta correcta · <b lang="en">${E(options[right])}</b></p><p>${E(why)}</p></div>`;
 }
 if(completed||current.stage===2){
  page('Lectura completada',`<p lang="en">${E(a.title)}</p><h3>${score} de ${total} aciertos</h3>
   ${reread}${quiz.map((q,i)=>`<details class="simple-details"><summary>${answers[i]===q[2]?'✓':'Revisar'} · <span lang="en">${E(q[0])}</span></summary>${result(i)}</details>`).join('')}
   ${notes}<button id="news-done" class="primary simple-main">Volver a Hoy</button>${source()}`);
  const done=document.querySelector('#news-done');
  if(onSummary)done.textContent=window.klevyMode.english?'View session summary':'Ver resumen de sesión';
  done.onclick=onSummary||(()=>window.klevySimple.today());
  return;
 }
 if(current.stage===0){
  page(a.title,`${metadata()}<p class="simple-note">${t?'Adaptación de Klevy':'Fragmento original'} · ${label} con corrección inmediata</p>
   <div class="news-reading">${passage}</div>${t?'<details class="simple-details"><summary>Leer el original</summary>'+reading(a.excerpt)+'</details>':''}
   <button id="news-understand" class="primary simple-main">Comprobar lo que entendí</button>${notes}${source()}`);
  document.querySelector('#news-understand').onclick=()=>{current.stage=1;render();saveNews()};
  return;
 }
 const i=current.position??Math.max(0,answers.length-1);
 const [prompt,options,right]=quiz[i],answered=answers[i]!==undefined;
 page('Comprensión de lectura',`<p class="simple-step-label">Pregunta ${i+1} de ${total}</p>
  ${reread}<h3 lang="en">${E(prompt)}</h3><div class="options">
  ${options.map((v,j)=>`<button data-news-choice="${j}" lang="en">${'ABC'[j]}. ${E(v)}</button>`).join('')}</div>
  <div id="news-feedback" role="status"></div>${source()}`);
 const buttons=root.querySelectorAll('[data-news-choice]');
 function feedback(){
  buttons.forEach((b,j)=>{b.disabled=true;if(j===right)b.classList.add('correct');else if(j===answers[i])b.classList.add('wrong')});
  const last=i+1===total;
  document.querySelector('#news-feedback').innerHTML=result(i)+`<button class="primary simple-main" id="news-next">${last?'Ver resultado':'Siguiente pregunta'}</button>`;
  document.querySelector('#news-next').onclick=()=>{
   if(last)current.stage=2;else current.position=i+1;
   render();saveNews();
  };
 }
 buttons.forEach((b,j)=>b.onclick=()=>{
  if(answers[i]!==undefined)return;
  answers[i]=j;
  if(answers.length===total){
   state.news.records[k]={...current,completedAt:Date.now(),score:answers.filter((v,i)=>quiz[i][2]===v).length,total,correct:answers.every((v,i)=>quiz[i][2]===v)};
   delete state.news.drafts[k];
   window.klevyPracticeDays?.record();
  }
  feedback();saveNews();
 });
 if(answered)feedback();
}
window.addEventListener('klevy:save-expression',e=>{const id=e.detail.materialId;if(!id?.startsWith('news:'))return;const a=Object.values(state.news.selections).map(p=>p.article).find(a=>a.id===id.slice(5));const n=state.notebook[window.klevyLexicon.normalize(e.detail.term)];if(a&&n){n.source={source:a.publisher+' · '+a.title,url:a.url};saveNews()}});
const observer=new MutationObserver(attach);observer.observe(root,{childList:true});const originalLevel=level.onchange;level.onchange=e=>{const active=!!current;originalLevel?.(e);if(active)open()};
const style=document.createElement('style');style.textContent=`.topic-list{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}.topic-list button{min-height:42px;padding:8px 13px;font-size:.94rem;border-radius:22px}.topic-list button[aria-pressed=true]{background:var(--progress-fill)!important;color:var(--lifted)!important}#news-open{width:100%;margin-top:6px}.news p{line-height:1.85}.news h2{font-size:25px}.news-reading{border-left:3px solid #8ca174;padding-left:16px;margin:22px 0}.news textarea{display:block;width:100%;font:inherit;padding:12px;border:1px solid #c9d4c6;border-radius:10px;margin:10px 0 16px}.news-check{display:block;padding:10px 0;line-height:1.75}.news-check input{margin-right:8px}.news audio{width:100%;margin:14px 0}.news-record-actions{display:flex;gap:10px;flex-wrap:wrap}.news-stale{padding:12px;border-radius:10px;background:#fff3df;font-size:13px}.news-headline{font-weight:600}#news-daily .news-headline{margin-top:18px}.news .options button{width:100%;white-space:normal;text-align:left;line-height:1.45;padding:14px;overflow-wrap:anywhere}.news .options button:disabled{opacity:1}.news .options button.correct{background:#d8f6de!important;color:#134b30!important;border:2px solid #348555!important}.news .options button.wrong{background:#ffe5df!important;color:#84251d!important;border:2px solid #c55042!important}.news .feedback{overflow-wrap:anywhere}.news .feedback p{line-height:1.55;margin:8px 0}.news h3{line-height:1.45}@media(max-width:560px){.news h2{font-size:23px}.news-record-actions button{flex:1}}`;document.head.append(style);ensure();window.klevyNews={forSession:()=>topicLoad(selected()),attach,open,cancel,load,day,valid,get current(){return current}};attach();
})();

