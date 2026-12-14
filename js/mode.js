(()=>{
 const key='klevy-language';
 let english=true;
 try{english=localStorage.getItem(key)!=='es'}catch{}
 function mount(host){
  host.innerHTML=`<label for="interface-lang">${english?'Interface language':'Idioma de la interfaz'}</label><select id="interface-lang"><option value="bi">English + español</option><option value="es">Español</option></select><small>En modo bilingüe, los menús principales están en inglés y las explicaciones en español.</small>`;
  const select=host.querySelector('select');
  select.value=english?'bi':'es';
  select.onchange=()=>{
   try{localStorage.setItem(key,select.value);sessionStorage.setItem('klevy-language-return','1');location.reload()}
   catch{host.querySelector('small').textContent='No se pudo guardar la preferencia en este navegador.'}
  };
 }
 window.klevyMode={english,mount};
 window.addEventListener('DOMContentLoaded',()=>{
  try{if(sessionStorage.getItem('klevy-language-return')){sessionStorage.removeItem('klevy-language-return');window.klevySimple.learning()}}catch{}
 });
 if(!english)return;
 const labels=new Map(`Hoy|Today
Explorar|Explore
Mi aprendizaje|My Learning
Tu práctica de hoy|Today's practice
Practicar|Practice
Hablar|Speak
Escribir|Write
· Pendiente|· Pending
· Completo|· Done
Preguntas nuevas|New questions
Repasar vocabulario|Review vocabulary
Continuar vocabulario|Continue vocabulary
Hasta 5 expresiones de tu planilla|Up to 5 expressions from your spreadsheet
Practicá con una frase tuya|Use your own sentence
Guardala y completá la palabra que falta|Save it and fill in the gap
Mis errores frecuentes|My mistakes
Practicá las frases que corregiste|Practise your corrected sentences
Ver mi plan de hoy|Today's plan
Practicar una respuesta oral|Practise speaking
Escribir y revisar|Write and review
Días de práctica|Practice days
Una respuesta en voz alta|Speak out loud
Empezar práctica oral|Start speaking
Dale forma a una idea|Write about an idea
Ir a mi texto|Open my draft
Por hoy, objetivo cumplido|Daily goal reached
Explorar actividades|Explore activities
¿Qué querés practicar?|What would you like to practise?
Elegí una forma de usar tu inglés.|Choose how to use your English.
Situaciones reales|Real-life situations
Leer, escuchar y responder en contexto.|Read, listen and respond in context.
Práctica variada|Mixed practice
Completar, corregir, escuchar, escribir y hablar.|Fill gaps, correct, listen, write and speak.
Conversaciones guiadas|Guided conversations
Escuchar, responder y practicar una repregunta.|Listen, respond and try a follow-up question.
Más formas de practicar|More ways to practise
Ruta de estudio|Study path
Entender un tema y llevarlo a la práctica.|Learn a topic and put it into practice.
Por habilidad|By skill
Gramática, vocabulario, lectura o escucha.|Grammar, vocabulary, reading or listening.
Hablar y escribir|Speaking and writing
Elegir una actividad de expresión.|Choose a speaking or writing task.
Tu espacio de aprendizaje|My Learning
Volvé a lo que guardaste y elegí qué reforzar.|Review your work and choose what to improve.
Mi vocabulario|My vocabulary
Practicá las expresiones de tu planilla.|Practise expressions from your spreadsheet.
Mi cuaderno|My notebook
Tus palabras y expresiones, en un solo lugar.|Your words and expressions in one place.
Mi progreso|My progress
Ver mis aciertos y qué practicar ahora.|See your results and what to practise next.
Puntos a reforzar|Areas to improve
Retomar los temas con errores pendientes.|Review topics you found difficult.
Nivel principal|Current level
Este nivel guía tu práctica de Hoy.|Your daily practice follows this level.
Progreso en Google Drive|Google Drive progress
Solo en este dispositivo|Only on this device
Sincronizar|Sync
Tu progreso|Your progress
Ver por habilidad|View by skill
Datos y reinicio|Data and reset
Sin datos|No data yet
Todavía no practicaste esta habilidad.|You haven't practised this skill yet.
Gramática|Grammar
Vocabulario|Vocabulary
Lectura|Reading
Escucha|Listening
Elegí una habilidad|Choose a skill
Después podés elegir un tema y comenzar.|Then choose a topic to get started.
¿Qué querés practicar?|What would you like to practise?
Tema|Topic
Preguntas por sesión|Questions per session
Modo|Mode
Solo preguntas nuevas|New questions only
Repasar las ya hechas|Review completed questions
Repasar mis errores|Review my mistakes
Ajustar duración y modo|Session length and mode
Empezar con preguntas nuevas|Start new questions
Empezar repaso|Start review
Ver los temas disponibles|View available topics
Elegir tema|Choose a topic
Siguiente pregunta|Next question
Ver resultado|View results
Respuesta correcta:|Correct answer:
¡Muy bien!|Well done!
¡Correcto!|Correct!
Respuesta incorrecta|Incorrect answer
Vamos a aprender de este error.|Let's learn from this mistake.
Otra sesión|Another session
Todas las habilidades|All skills
♫ Escuchar palabra|Play word
♫ Escuchar oración|Play sentence
♫ Reproducir audio|Play audio
Escuchá y elegí la respuesta.|Listen and choose an answer.
Voz sintética.|Synthetic voice.
Ver transcripción|Show transcript
Leer y practicar|Read and practise
Continuar preguntas|Continue quiz
Comprobar lo que entendí|Check my understanding
Comprensión de lectura|Reading comprehension
Volver a leer la noticia|Read the article again
Fuente y actualización|Source and updates
Lectura completada|Reading complete
Volver a Hoy|Back to Today
Volver a intentar|Try again
Guardar|Save
Cancelar|Cancel
Continuar|Continue
Siguiente|Next
Paso anterior|Previous step
Mi ruta|My study path
Elegir otra unidad|Choose another unit
Ver ejemplos en contexto|Examples in context
Errores frecuentes|Common mistakes
Sobre tu progreso y esta app|About your progress and this app`.split('\n').map(x=>x.split('|')));
 function translate(node){
  const parent=node.parentElement;
  if(!parent||parent.closest('script,style,input,textarea,[lang=en],[data-answer],[data-news-choice],[data-wk],#interface-lang,#ep-topic,.reading,.ep-q,.news-reading,[contenteditable]'))return;
  const raw=node.data,src=raw.trim().replace(/^← | →$/g,'');
  if(!src)return;
  let dest=labels.get(src);
  if(!dest){
   dest=src.replace(/^(B[12] · )HOY$/,'$1TODAY').replace(/^(B[12] · )MI APRENDIZAJE$/,'$1MY LEARNING').replace(/^(B[12] · )EXPLORAR$/,'$1EXPLORE')
    .replace(/^Empezar \(/,'Start (').replace(/^Continuar \(/,'Continue (').replace(/^(\d+) preguntas pendientes/,'$1 questions left')
    .replace(/^Pregunta (\d+) de (\d+)$/,'Question $1 of $2').replace(/^Mi perfil · /,'My profile · ').replace(/^Racha · (\d+) días?$/,'Streak · $1 days')
    .replace(/^(\d+) de los últimos 7 días$/,'$1 of the last 7 days').replace(/^Aciertos · (\d+) de (\d+)$/,'Correct · $1 of $2')
    .replace(/^(\d+) de (\d+) aciertos$/,'$1 of $2 correct').replace(/^Respuesta correcta ·/,'Correct answer ·')
    .replace(/^(✓ )?Responder preguntas ·/,'$1Answer questions ·').replace(/^(\d+) expresiones guardadas para usar y repasar\.$/,'$1 saved expressions')
    .replace(/^Fragmento original · (\d+) preguntas con corrección inmediata$/,'Original excerpt · $1 questions with instant feedback');
   dest=dest.replace(/^(B[12] · )([A-Za-záíó]+) · (\d+) DE (\d+)$/,(_,pre,t,n,total)=>pre+(labels.get(t)||t)+' · '+n+' OF '+total)
    .replace(/^1 questions left/,'1 question left').replace(/^Streak · 1 days$/,'Streak · 1 day')
    .replace(/^✓ Practicar una respuesta oral$/,'✓ Practise speaking').replace(/^✓ Escribir y revisar$/,'✓ Write and review');
   if(src===dest)return;
  }
  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=parent.textContent;
  node.data=raw.replace(raw.trim(),dest);
 }
 function scan(n){
  if(n.nodeType===3)return translate(n);
  if(n.nodeType!==1)return;
  const walk=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);
  while(walk.nextNode())translate(walk.currentNode);
 }
 const main=document.querySelector('main');
 function tools(){
  for(const [id,label] of [['kv-launch','Dictionary'],['appearance-open','Appearance'],['simple-nav','Main navigation']]){
   const el=document.getElementById(id);if(el)el.setAttribute('aria-label',label);
  }
 }
 window.addEventListener('DOMContentLoaded',tools);
 scan(main);
 new MutationObserver(entries=>{for(const e of entries)for(const n of e.addedNodes)if(n.isConnected)scan(n)}).observe(main,{subtree:true,childList:true});
})();
