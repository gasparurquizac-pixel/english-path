
(()=>{
if(typeof data==="undefined"||typeof home!=="function")return;

if(Object.values(data).every(group=>
 Object.values(group).every(questions=>questions.length>=75)
)){
 home();
 return;
}

const add=(level,type,questions)=>{
 data[level][type].push(
  ...questions.slice(0,Math.max(0,75-data[level][type].length))
 );
};

const make=(text,correct,wrong1,wrong2,why,passage)=>{
 const choices=[correct,wrong1,wrong2];
 const position=[...text].reduce(
  (n,c)=>n+c.charCodeAt(0),0
 )%3;

 for(let n=0;n<position;n++){
  choices.unshift(choices.pop());
 }

 return [
  text,choices,position,why,
  ...(passage?[passage]:[])
 ];
};

const people=[
["Laura","Rome","2019","cooking","cook","bicycle","water","café","Paris","the report","Monday"],
["Daniel","Lisbon","2020","swimming","swim","printer","rice","station","London","the project","Tuesday"],
["Sofia","Bristol","2021","painting","paint","phone","flour","library","Madrid","the homework","Wednesday"],
["David","York","2022","dancing","dance","car","milk","restaurant","Berlin","the presentation","Thursday"],
["Emma","Leeds","2023","reading","read","washing machine","sugar","bookshop","Dublin","the assignment","Friday"]
];

const grammar={
B1:[
p=>make(
 `${p[0]} ___ in ${p[1]} since ${p[2]}.`,
 "has lived","lived","is living",
 "Con since y una situación que continúa, usamos present perfect: has lived."
),
p=>make(
 `When I called, ${p[0]} ___ .`,
 "was "+p[3],"has "+p[4],"will "+p[4],
 "Past continuous: was + verbo con -ing. La actividad estaba en curso cuando llamé."
),
p=>make(
 `If ${p[0]} finishes ${p[9]} early, we ___ for a walk.`,
 "will go","would go","had gone",
 "Primer condicional: if + presente, will + verbo."
),
p=>make(
 `If I had more free time, I ___ with ${p[0]} more often.`,
 "would "+p[4],"will "+p[4],"had "+p[4],
 "Segundo condicional: if + pasado, would + verbo. Imaginamos una situación presente diferente."
),
p=>make(
 `The ${p[5]} ___ last ${p[10]}.`,
 "was repaired","has repaired","repairing",
 "Pasiva en pasado: was + participio. El objeto recibió la reparación."
),
p=>make(
 `This ${p[5]} is ___ than that one.`,
 "more expensive","most expensive","expensively",
 "Con than comparamos: more expensive than."
),
p=>make(
 `How ___ ${p[6]} do we need?`,
 "much","many","a few",
 "El sustantivo es incontable. Preguntamos How much; How many se usa con plurales contables."
),
p=>make(
 `${p[0]} enjoys ___ after work.`,
 p[3],"to "+p[4],p[4],
 "Enjoy va seguido del verbo en -ing."
),
p=>make(
 `When I was a child, I ___ with ${p[0]} every weekend.`,
 "used to "+p[4],"use to "+p[4],"was used to "+p[4],
 "Used to + verbo expresa un hábito pasado que ya no necesariamente continúa."
),
p=>make(
 `This is the ${p[7]} ___ I met ${p[0]}.`,
 "where","who","whose",
 "Where introduce información sobre el lugar donde ocurrió una acción."
),
p=>make(
 `You ___ park outside the ${p[7]}; it is forbidden.`,
 "must not","must","do not have to",
 "Must not indica prohibición. Do not have to significa que no es obligatorio."
),
p=>make(
 `Have you finished ${p[9]} ___?`,
 "yet","since","ever",
 "Yet suele ir al final de preguntas con present perfect: ¿ya lo terminaste?"
),
p=>make(
 `We ___ ${p[8]} tomorrow. The tickets are booked.`,
 "are visiting","visited","have visited",
 "El presente continuo también expresa planes futuros organizados."
)
],
B2:[
p=>make(
 `If ${p[0]} had told me about ${p[9]}, I ___ .`,
 "would have helped","would help","had helped",
 "Tercer condicional: if + past perfect, would have + participio. Imagina un pasado diferente."
),
p=>make(
 `If I had accepted the job in ${p[1]}, I ___ there now.`,
 "would be living","had lived","will live",
 "Condicional mixto: una decisión hipotética pasada tendría una consecuencia presente."
),
p=>make(
 `Not only ___ ${p[9]} on time, but we also improved its quality.`,
 "did we finish","we finished","we did finish",
 "Not only al inicio provoca inversión del auxiliar y el sujeto: did we finish."
),
p=>make(
 `I wish I ___ ${p[9]} yesterday; now it is too late.`,
 "had finished","have finished","would finish",
 "Wish + past perfect expresa arrepentimiento por algo del pasado."
),
p=>make(
 `I wish I ___ in ${p[1]} now, rather than at home.`,
 "were","will be","have been",
 "Wish + pasado expresa un deseo contrario a la situación presente. Were es habitual en un contexto hipotético."
),
p=>make(
 `The ${p[5]} is believed ___ during the night.`,
 "to have been stolen","that was stolen","being stolen",
 "Pasiva de información: is believed + to have been + participio, para un hecho anterior."
),
p=>make(
 `${p[0]} had the ${p[5]} ___ by a technician.`,
 "repaired","repair","repairing",
 "Have something done: encargar o recibir un servicio realizado por otra persona."
),
p=>make(
 `Despite ___ exhausted, ${p[0]} finished ${p[9]}.`,
 "being","was","to be",
 "Despite va seguido de sustantivo o -ing. Although puede introducir una oración completa."
),
p=>make(
 `It is essential that ${p[0]} ___ present at the meeting in ${p[1]}.`,
 "be","being","to be",
 "En el subjuntivo formal, essential that puede ir seguido de la forma base: be."
),
p=>make(
 `No sooner had ${p[0]} arrived in ${p[1]} ___ it began to rain.`,
 "than","when","that",
 "La estructura fija es no sooner ... than. Hardly suele combinarse con when."
),
p=>make(
 `The ${p[5]}, ___ was bought last year, has stopped working.`,
 "which","that","what",
 "La relativa explicativa entre comas utiliza which para una cosa; no admite that."
),
p=>make(
 `By next ${p[10]}, we ___ ${p[9]}.`,
 "will have finished","will finishing","have finish",
 "Futuro perfecto: will have + participio. Algo estará terminado antes de un momento futuro."
),
p=>make(
 `You ___ a ticket to ${p[1]}; I had already bought you one.`,
 "need not have bought","must not buy","did not need buying",
 "Need not have + participio: una acción se hizo, pero era innecesaria."
)
]
};

for(const level of ["B1","B2"]){
 add(
  level,
  "Gramática",
  grammar[level].flatMap(builder=>people.map(builder))
 );
}

const vocab={
B1:[
["afford","poder pagar","We cannot ___ a new car this year."],
["avoid","evitar","Try to ___ travelling during rush hour."],
["improve","mejorar","Daily practice can ___ your English."],
["notice","notar","Did you ___ the new sign on the door?"],
["remind","recordar algo a alguien","Please ___ me to call the dentist."],
["suggest","sugerir","What would you ___ doing this weekend?"],
["refuse","negarse","You can ___ to answer a personal question."],
["allow","permitir","They do not ___ dogs inside the restaurant."],
["repair","reparar","Can someone ___ this broken chair?"],
["replace","reemplazar","We must ___ the old batteries with new ones."],
["deliver","entregar","They will ___ the parcel to your home."],
["complain","quejarse","Customers can ___ about poor service."],
["apologise","pedir disculpas","I want to ___ for being late."],
["agree","estar de acuerdo","I ___ with your opinion about the film."],
["depend","depender","Our plans ___ on the weather."],
["belong","pertenecer","Does this bag ___ to you?"],
["deserve","merecer","You ___ a rest after all that work."],
["encourage","animar a alguien","Good teachers ___ students to ask questions."],
["borrow","pedir prestado","Could I ___ your umbrella until tomorrow?"],
["lend","prestar","Could you ___ me your umbrella until tomorrow?"],
["receipt","comprobante de compra","Keep your ___ if you want to return the item."],
["journey","trayecto o viaje","The train ___ from home to work takes an hour."],
["advice","consejo","Could you give me some ___ about studying?"],
["luggage","equipaje","All my clothes are packed in my ___."],
["appointment","cita concertada","I have a dental ___ at three oclock."],
["opportunity","oportunidad","This course is a good ___ to learn new skills."],
["neighbour","vecino","The person living next door is my ___."],
["crowded","lleno de gente","The bus was so ___ that there were no empty seats."],
["reliable","fiable","This clock always shows the correct time; it is ___."],
["exhausted","agotado","After running the marathon, I felt completely ___."],
["disappointed","decepcionado","She felt ___ when the concert was cancelled."],
["available","disponible","Is a double room ___ for tonight?"],
["convenient","práctico o que viene bien","Would ten oclock be a ___ time to meet?"]
],
B2:[
["acknowledge","reconocer o admitir","The manager should ___ that mistakes were made."],
["address","abordar un problema","We need to ___ the causes of staff dissatisfaction."],
["allocate","asignar recursos","The council will ___ more money to public transport."],
["anticipate","prever","We did not ___ such a large increase in demand."],
["assess","evaluar","Experts will ___ the damage before repairs begin."],
["clarify","aclarar","Could you ___ what you mean by flexible hours?"],
["comply","cumplir una norma","All suppliers must ___ with safety regulations."],
["convey","transmitir una idea o sentimiento","Her expression seemed to ___ genuine concern."],
["decline","rechazar una oferta","He decided to ___ the invitation politely."],
["enhance","mejorar o potenciar","Better lighting can ___ the quality of a photograph."],
["establish","establecer","First, we need to ___ clear rules for the team."],
["implement","poner en práctica","The company plans to ___ the new policy next month."],
["justify","justificar","Can you ___ the additional expense with evidence?"],
["maintain","mantener","Regular exercise helps you ___ your fitness."],
["overcome","superar una dificultad","She worked hard to ___ her fear of public speaking."],
["pursue","perseguir un objetivo","He left his job to ___ a career in music."],
["reluctant","reacio o poco dispuesto","She was ___ to share her password, so she refused."],
["feasible","viable","With our limited budget, is this plan financially ___?"],
["compelling","convincente o cautivador","The lawyer presented ___ evidence supporting the claim."],
["misleading","engañoso","The advert was ___ because it hid the extra charges."],
["substantial","considerable","The repairs required a ___ investment of time and money."],
["temporary","temporal","This is a ___ solution until the permanent system is ready."],
["vulnerable","vulnerable","Without protection, young plants are ___ to frost."],
["widespread","generalizado","The storm caused ___ damage across the region."],
["drawback","desventaja","The main ___ of the flat is its lack of natural light."],
["outcome","resultado","The final ___ of the negotiations was a new agreement."],
["insight","comprensión profunda","The interview gave us valuable ___ into her approach."],
["assumption","suposición","The plan rests on the ___ that prices will remain stable."],
["evidence","pruebas o evidencia","There is no reliable ___ to support that claim."],
["awareness","conciencia o conocimiento de un tema","The campaign aims to raise ___ of food waste."],
["constraint","limitación","A strict time ___ prevented further research."],
["incentive","incentivo","The bonus gives employees an ___ to meet their targets."],
["implication","consecuencia o implicación","One ___ of the rule is that fewer people will qualify."]
]
};

for(const level of ["B1","B2"]){
 const list=vocab[level];

 add(level,"Vocabulario",list.flatMap((row,i)=>[
  make(
   `¿Qué significa «${row[0]}»?`,
   row[1],
   list[(i+7)%list.length][1],
   list[(i+17)%list.length][1],
   `${row[0]} significa ${row[1]}. Ejemplo: ${
    row[2].replace("___",row[0])
   }`
  ),
  make(
   `Elegí la palabra inglesa que significa «${row[1]}»: ${row[2]}`,
   row[0],
   list[(i+7)%list.length][0],
   list[(i+17)%list.length][0],
   `La palabra es ${row[0]}. ${
    row[2].replace("___",row[0])
   }`
  )
 ]));
}

const contexts=[
{
 n:"Olivia",city:"Bath",day:"Monday",
 time:"9:30",later:"11:00",number:"three",
 place:"the town hall",other:"the library",
 reason:"repairs to the heating system",
 item:"a camera",subject:"photography",
 topic:"a four-day working week"
},
{
 n:"Lucas",city:"Oxford",day:"Tuesday",
 time:"10:00",later:"12:30",number:"four",
 place:"the community centre",other:"the museum",
 reason:"essential electrical work",
 item:"a laptop",subject:"design",
 topic:"remote working"
},
{
 n:"Mia",city:"Exeter",day:"Wednesday",
 time:"11:15",later:"14:00",number:"five",
 place:"the sports centre",other:"the school hall",
 reason:"repairs to a broken water pipe",
 item:"a notebook",subject:"creative writing",
 topic:"flexible start times"
},
{
 n:"Ethan",city:"Durham",day:"Thursday",
 time:"13:00",later:"15:30",number:"six",
 place:"the arts centre",other:"the college",
 reason:"replacement of damaged windows",
 item:"a calculator",subject:"business skills",
 topic:"online training"
},
{
 n:"Ava",city:"Chester",day:"Friday",
 time:"14:30",later:"16:00",number:"seven",
 place:"the theatre",other:"the station café",
 reason:"a safety inspection",
 item:"a sketchbook",subject:"drawing",
 topic:"a staff wellbeing programme"
}
];

const passages={
B1:[
c=>[
"Why will the building be closed?",
c.reason,
"A lack of visitors",
"A public holiday",
`The centre in ${c.city} will be closed on ${c.day} because of ${c.reason}. It will open as usual the next day. You can still contact staff by email.`,
`La razón del cierre es ${c.reason}. No se anuncia un feriado.`
],
c=>[
"When is the new appointment?",
c.later,
c.time,
"The following morning",
`${c.n}, your appointment on ${c.day} has moved from ${c.time} to ${c.later}. The date and location remain the same. Please contact us if the new time is unsuitable.`,
`Moved from ... to ... indica que ${c.time} es el horario anterior y ${c.later} el nuevo.`
],
c=>[
"Where will the event take place?",
c.other,
c.place,
"At a private home",
`The event on ${c.day} was originally planned for ${c.place}. However, that building is unavailable. We will meet at ${c.other} instead. The starting time remains ${c.time}.`,
`Instead señala la nueva sede: ${c.other}.`
],
c=>[
"What must participants bring?",
c.item,
"Their own lunch",
"A printed textbook",
`Our ${c.subject} course in ${c.city} starts on ${c.day}. Please bring ${c.item}. Lunch and printed materials are included in the fee. No previous experience is necessary.`,
`Bring introduce lo que tenés que llevar: ${c.item}. El almuerzo y los materiales están incluidos.`
],
c=>[
"Which platform should passengers use?",
`Platform ${c.number}`,
"Platform two",
"Platform one",
`The ${c.time} train to ${c.city} will now leave from platform ${c.number}. It was previously expected at platform two. Please check the displays before boarding.`,
`Will now leave indica el andén actualizado: ${c.number}.`
],
c=>[
"What does the applicant need?",
"Availability in the afternoon",
"Five years of experience",
"Their own car",
`A shop in ${c.city} needs an assistant from one to five every ${c.day}. Training is provided, so previous experience is not required. The shop is opposite the bus station.`,
"El horario de una a cinco exige disponibilidad por la tarde. No se pide experiencia ni auto."
],
c=>[
"What happens if a guest arrives after reception closes?",
"They should call the number on the door",
"They must wait until the next day",
"They should leave without calling",
`Reception at our ${c.city} hotel closes at ${c.later} on ${c.day}. If you arrive later, please call the number on the main door. A member of staff will let you in.`,
"El aviso da una alternativa para llegar tarde: llamar al número que figura en la puerta."
],
c=>[
"Why did the group change its plan?",
"Rain was expected",
"The café had closed",
"Their guide was ill",
`${c.n} and some friends planned a picnic in ${c.city} on ${c.day}. The forecast predicted heavy rain, so they booked a table indoors at ${c.other}. They still plan to meet at ${c.time}.`,
"El pronóstico de lluvia explica el cambio a un lugar cubierto."
],
c=>[
"What should volunteers bring?",
"Drinking water",
"Cleaning gloves",
"Rubbish bags",
`Help clean the park in ${c.city} on ${c.day}. Meet at ${c.time}. We will supply gloves and bags, but please bring your own drinking water. Comfortable shoes are recommended.`,
"Los organizadores proporcionan guantes y bolsas. Cada persona debe llevar agua."
],
c=>[
"Where will the parcel be left?",
"With a neighbour",
"Outside in the street",
"At the station",
`${c.n}, your parcel will arrive on ${c.day}. As requested, if nobody answers at your home, the driver will leave it with your next-door neighbour. We will put a delivery note through your door.`,
"Next-door neighbour significa vecino de al lado. La nota de entrega va por debajo de la puerta."
],
c=>[
"What is the purpose of the message?",
"To ask for a borrowed item back",
"To sell a new item",
"To cancel a class",
`Hi ${c.n}, do you still have the ${c.item.replace("a ","")} I lent you? I need it for my ${c.subject} class on ${c.day}. Could you return it before then? Thanks!`,
"I lent you y return it indican que la persona quiere recuperar un objeto que prestó."
],
c=>[
"When can customers collect their orders?",
`After ${c.later}`,
`Before ${c.time}`,
"Only the following week",
`Orders placed before ${c.time} on ${c.day} will be ready for collection after ${c.later} the same day. Please bring your order number. The collection desk is inside ${c.place}.`,
"Before marca el límite para pedir; after marca desde cuándo se puede retirar."
],
c=>[
"Why does the speaker prefer the new location?",
"It is easier to reach without a car",
"It has free meals",
"It is much bigger",
`${c.n} moved the class from ${c.place} to ${c.other}. Both rooms are the same size, but the new one is beside a bus stop. This helps learners who do not drive.`,
"La ventaja es el acceso en transporte público, no el tamaño ni la comida."
]
],
B2:[
c=>[
"Why should the results be treated cautiously?",
"Participation was voluntary, which may have affected the sample",
"Every employee was selected randomly",
"There were no positive results",
`A company in ${c.city} trialled ${c.topic}. Staff who volunteered reported higher satisfaction, but employees who disliked the idea were less likely to participate. The findings may therefore say more about the participants than about the policy itself.`,
"La autoselección puede sesgar la muestra: quienes aceptaron quizá ya tenían una actitud favorable."
],
c=>[
"What is the main concern about the proposal?",
"Its benefits may not be shared equally",
"It has no possible benefits",
"It will affect every worker in exactly the same way",
`${c.n} supports ${c.topic} in principle. However, office staff could benefit more easily than colleagues whose roles require a physical presence. Without additional arrangements, the change could widen differences between groups of employees.`,
"La preocupación es distributiva: el beneficio puede ser desigual según el tipo de trabajo."
],
c=>[
"Why do the reviews reach different conclusions?",
"The reviewers have different priorities",
"Only one reviewer tested the service",
"The service changed ownership",
`Two reviews of a course in ${c.subject} seem inconsistent. One praises the detailed theory; the other criticises the lack of practical tasks. The first reviewer wanted academic depth, while the second needed skills that could be applied immediately.`,
"Las opiniones responden a expectativas distintas: profundidad teórica frente a aplicación inmediata."
],
c=>[
"What is implied by the response?",
"The speaker wants more information before committing",
"The speaker has already accepted",
"The speaker rejects any future discussion",
`${c.n}, the proposal for ${c.topic} is certainly worth exploring. Before we make a commitment, though, I would appreciate clearer estimates of the ongoing costs and the staff time it would require.`,
"Worth exploring expresa interés; before we make a commitment introduce una condición previa a decidir."
],
c=>[
"Under what condition will funding continue?",
"The pilot must meet agreed targets",
"The project only needs positive publicity",
"The team must spend the entire budget",
`Funding for the ${c.subject} programme in ${c.city} will initially cover a short pilot. Further support will depend on whether the team meets the participation and learning targets agreed in advance, rather than on how widely the project is advertised.`,
"La financiación futura depende de objetivos previamente acordados, no de publicidad ni gasto."
],
c=>[
"What does the writer suggest about the data?",
"Removing names may not fully protect privacy",
"Anonymous data can never identify anyone",
"Names are the only identifying information",
`The ${c.city} project removed names from its published records. Yet each record still included a precise location and a detailed schedule. Combined with other sources, those details might allow individuals to be recognised.`,
"Varios datos combinados pueden reidentificar a alguien aunque no figure su nombre."
],
c=>[
"What did the organisers try to balance?",
"Accessibility and depth",
"Profit and advertising",
"Speed and physical size",
`Visitors to the ${c.city} exhibition struggled with specialist terminology. The team rewrote the introductory labels in plain language while retaining detailed explanations for those who wanted them. The aim was to welcome newcomers without reducing the substance.`,
"Se simplifica la entrada al tema sin eliminar información de fondo: accesibilidad y profundidad."
],
c=>[
"What distinction does the speaker make?",
"Flexibility is different from constant availability",
"Flexible hours always reduce workload",
"Every employee prefers identical hours",
`During discussions about ${c.topic}, ${c.n} warned that choosing when to work should not mean being reachable at all times. The policy would need explicit limits on messages outside agreed hours if it was to improve wellbeing.`,
"La flexibilidad requiere límites: poder elegir horarios no implica estar disponible permanentemente."
],
c=>[
"What made the training effective?",
"Practice followed by feedback and another attempt",
"The number of hours spent watching videos",
"The absence of challenging tasks",
`Participants in the ${c.subject} course in ${c.city} valued the explanations, but said that improvement came mainly from applying the ideas, receiving specific comments, and revising their work. Simply adding more recorded lectures would not reproduce that process.`,
"El mecanismo de aprendizaje fue aplicar, recibir comentarios y revisar, no solo consumir explicaciones."
],
c=>[
"Why is the environmental claim uncertain?",
"The whole product lifecycle has not been considered",
"Transport never affects environmental impact",
"All reusable items are automatically better",
`A supplier in ${c.city} advertised reusable containers as the greener choice. However, the comparison covered manufacturing only. Cleaning, transport and the number of times each container would actually be reused had not been included.`,
"La evaluación está incompleta: faltan limpieza, transporte y cantidad real de reutilizaciones."
],
c=>[
"What is a limitation of the survey?",
"It may exclude people with different experiences",
"Its answers were all identical",
"It included every local resident",
`An online survey in ${c.city} found strong support for digital-only bookings. Yet it was promoted through the booking website itself. People unable or unwilling to use that site were unlikely to encounter the survey.`,
"El canal de reclutamiento excluye justamente a quienes podrían tener dificultades con la web."
],
c=>[
"What can be concluded from the evidence?",
"The association alone does not establish causation",
"The policy certainly caused the improvement",
"Other explanations have been ruled out",
`After ${c.topic} was introduced in ${c.city}, staff absence fell. The organisation credited the policy, although the same period also brought a new manager and changes to workload. No comparison with an unchanged team was made.`,
"Que dos cambios coincidan no prueba causalidad. Hay otras explicaciones y falta comparación."
],
c=>[
"What is the speaker recommending?",
"Planning for a range of plausible outcomes",
"Treating one forecast as a guarantee",
"Ignoring all numerical estimates",
`The forecast for the ${c.city} project gives a useful central estimate. However, ${c.n} argues that decisions should also be tested against lower demand and higher costs. A plan that works only if every assumption is correct is too fragile.`,
"Sugiere analizar escenarios alternativos y la solidez del plan ante cambios en sus supuestos."
]
]
};

for(const level of ["B1","B2"]){
 for(const type of ["Lectura","Escucha"]){
  const offset=type==="Escucha"?2:0;

  const questions=passages[level].flatMap(builder=>
   contexts.map((_,j)=>{
    const original=contexts[(j+offset)%contexts.length];

    const context=type==="Escucha"?{
     ...original,
     n:["Noah","Isla","Leo","Grace","Jack"][j],
     city:["Reading","Norwich","Lincoln","Lancaster","Winchester"][j],
     day:["Saturday","Sunday","Friday","Tuesday","Monday"][j],
     time:["8:15","9:45","12:00","14:15","15:00"][j],
     later:["10:30","12:00","14:30","16:00","17:30"][j]
    }:original;

    const row=builder(context);

    const prefix=type==="Escucha"?
     `You hear the following message about ${context.city}. `:"";

    return make(
     `${row[0]} [${context.city} · ${type}]`,
     row[1],row[2],row[3],row[5],
     prefix+row[4]
    );
   })
  );

  add(level,type,questions);
 }
}

const previousHome=home;

home=function(){
 previousHome();

 const paragraph=app.querySelector?
  app.querySelector(".panel > p"):null;

 if(paragraph){
  paragraph.textContent=
   "600 actividades disponibles: las 80 preguntas anteriores y "+
   "520 variantes generadas a partir de estructuras, vocabulario "+
   "y situaciones. Algunas practican el mismo patrón con otros "+
   "datos. Las sesiones priorizan lo que todavía no hiciste.";
 }
};

document.querySelector("#home").onclick=home;

level.onchange=()=>{
 state.level=level.value;
 save();
 home();
};

save();
})();
