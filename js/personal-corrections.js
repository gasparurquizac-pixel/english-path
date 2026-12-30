(()=>{
 const key='klevy-corrections-v1';
 function read(){
  try{return JSON.parse(localStorage.getItem(key))||[]}catch{return []}
 }
 function node(tag,text,parent){
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
 }
 function button(parent,label,action){
  const el=node('button',label,parent);
  el.type='button';
  el.onclick=action;
  return el;
 }
 function mountForm(parent,onSaved){
  const details=node('details','',parent);
  node('summary','Guardar para repasar',details);
  const form=node('form','',details);
  const fields=[
   ['original','Lo que dije o escribí',true,'en'],
   ['corrected','Frase corregida',true,'en'],
   ['prompt','Frase en español para el repaso',true,'es'],
   ['note','Por qué se corrige (opcional)',false,'es']
  ];
  for(const [name,label,required,lang] of fields){
   const row=node('label',label,form);
   row.style.display='block';
   const input=node('textarea','',row);
   input.name=name;
   input.lang=lang;
   input.required=required;
   input.maxLength=600;
   input.rows=2;
   input.style.cssText='display:block;width:100%;font:inherit;margin:4px 0 12px';
  }
  node('button','Guardar corrección',form).type='submit';
  const status=node('p','',form);
  status.setAttribute('role','status');
  form.onsubmit=event=>{
   event.preventDefault();
   const item=Object.fromEntries([...new FormData(form)].map(([name,value])=>[name,value.trim()]));
   if(!item.original||!item.corrected||!item.prompt){
    status.textContent='Completá las tres frases.';
    return;
   }
   const entries=read();
   if(entries.some(entry=>entry.original===item.original&&entry.corrected===item.corrected&&entry.prompt===item.prompt)){
    status.textContent='Ya guardaste esta corrección.';
    return;
   }
   try{
    localStorage.setItem(key,JSON.stringify([...entries,item]));window.klevySync?.changed();
   }catch{
    status.textContent='No se pudo guardar la corrección en este navegador.';
    return;
   }
   form.reset();
   status.textContent='Corrección guardada. Podés repasarla desde Hoy.';
   onSaved?.();
  };
 }
 function mountReview(parent){
  const english=window.klevyMode?.english;
  const level=state.level;
  const list=node('section','',parent);
  node('h3',english?'Exercises to retry':'Ejercicios para volver a intentar',list);
  const actions=node('div','',list);
  actions.className='simple-menu';
  for(const [type,name] of Object.entries({'Gramática':'Grammar','Vocabulario':'Vocabulary','Lectura':'Reading','Escucha':'Listening'})){
   const count=data[level][type].filter((q,i)=>state.practice[level+':'+type+':'+i]?.correct===false).length;
   if(count)button(actions,(english?name:type)+' · '+count,()=>{
    window.englishPathApp.choose(type,'all','errors');
    window.scrollTo(0,0);
   });
  }
  if(!actions.childElementCount)node('p',english?'No pending mistakes in '+level+'.':'No hay errores pendientes en '+level+'.',list);
  node('h3',english?'Saved corrections':'Correcciones guardadas',parent);
  const formArea=node('div','',parent);
  const review=node('section','',parent);
  function show(){
   review.replaceChildren();
   const entries=read();
   if(!entries.length){
    node('p','Guardá una corrección para practicarla acá.',review);
    return;
   }
   function card(index){
    review.replaceChildren();
    const item=entries[index];
    node('p','Corrección '+(index+1)+' de '+entries.length,review);
    const label=node('label',item.prompt,review);
    const input=node('textarea','',label);
    input.lang='en';
    input.rows=2;
    input.placeholder='Escribí tu respuesta en inglés';
    input.style.cssText='display:block;width:100%;font:inherit;margin:8px 0';
    button(review,'Ver corrección',()=>{
     if(!input.value.trim()){input.focus();return}window.klevyPracticeDays?.record();
     const answer=node('p','Corrección: '+item.corrected,review);
     answer.tabIndex=-1;
     answer.focus();
     node('p','Frase original: '+item.original,review);
     if(item.note)node('p',item.note,review);
     review.querySelector('button').disabled=true;
     button(review,index+1<entries.length?'Siguiente corrección':'Terminar repaso',()=>{
      if(index+1<entries.length)card(index+1);
      else show();
     });
    });
   }
   button(review,'Empezar repaso · '+entries.length,()=>card(0));
  }
  mountForm(formArea,show);
  show();
 }
 window.klevyCorrections={mountForm,mountReview};
})();
