
(()=>{
const entries={};
const add=(term,meaning)=>{
const key=term.toLowerCase().replace(/[’‘]/g,"'").trim();if(!key||!meaning)return;
if(!entries[key])entries[key]=[];if(!entries[key].includes(meaning))entries[key].push(meaning);
};
const pairs=`
a=un, una; an=un, una; the=el, la, los, las; this=este, esta, esto; that=ese, esa, eso, que; these=estos, estas; those=esos, esas; some=algunos, algunas, algo de; any=algún, cualquier, ninguno (según la frase); all=todo, todos; each=cada; every=cada, todos los; both=ambos; either=cualquiera de dos; neither=ninguno de los dos; another=otro, otra; other=otro, diferente; others=otros, otras; such=tal, semejante; same=mismo, igual; own=propio, poseer; whose=de quién, cuyo; which=cuál, que; what=qué, lo que; who=quién, que (persona); whom=a quien, con quien (objeto formal)
i=yo; you=vos, tú, usted, ustedes; he=él; she=ella; it=eso, ello (cosa o animal); we=nosotros; they=ellos, ellas; me=me, a mí; him=lo, le, a él; her=ella, a ella, su (de ella); us=nos, a nosotros; them=los, las, les, a ellos; my=mi, mis; your=tu, tus, su; his=su, sus (de él); its=su, sus (de una cosa o animal); our=nuestro; their=su, sus (de ellos); mine=mío, mía; yours=tuyo, suyo; ours=nuestro; theirs=suyo, de ellos; myself=yo mismo, me; yourself=vos mismo, te; themselves=ellos mismos; itself=la cosa en sí; someone=alguien; anyone=alguien, cualquiera; everyone=todos, todo el mundo; nobody=nadie; somebody=alguien; anything=algo, cualquier cosa; something=algo; everything=todo; nothing=nada
and=y; or=o; but=pero; because=porque; although=aunque; though=aunque, sin embargo; however=sin embargo; therefore=por lo tanto; so=así que, tan; if=si (condición); unless=a menos que, si no; while=mientras; when=cuándo, cuando; whenever=siempre que, cuando sea; where=dónde, donde; wherever=dondequiera; why=por qué; how=cómo; whether=si (alternativas o pregunta indirecta); than=que (en una comparación); as=como, mientras, ya que; despite=a pesar de; unlike=a diferencia de; whereas=mientras que (contraste); otherwise=de lo contrario; yet=todavía, ya, sin embargo; since=desde, desde que, ya que; until=hasta; till=hasta; once=una vez, una vez que; instead=en cambio, en lugar de eso; rather=más bien, bastante; besides=además; moreover=además; nevertheless=sin embargo, no obstante; indeed=en efecto, de hecho; hence=por eso, por lo tanto; thus=así, de este modo
in=en, dentro de; on=en, sobre; at=en, a (punto o momento); to=a, hacia, para; from=de, desde; for=para, por, durante; of=de; with=con; without=sin; by=por, junto a, a más tardar; about=sobre, acerca de, aproximadamente; into=hacia el interior de; onto=hacia encima de; through=a través de; throughout=a lo largo de todo; across=al otro lado de, a través de; between=entre dos o grupos diferenciados; among=entre varios; around=alrededor de, aproximadamente; near=cerca de; beside=al lado de; behind=detrás de; opposite=enfrente de, opuesto; above=encima de; below=debajo de; under=debajo de; over=encima de, más de; along=a lo largo de; towards=hacia; beyond=más allá de; within=dentro de, en el plazo de; outside=afuera, fuera de; inside=adentro, dentro de; against=contra; during=durante; before=antes de; after=después de; up=arriba; down=abajo; out=afuera; off=apagado, fuera, separado (según la expresión); away=lejos, ausente; back=atrás, de vuelta, espalda; forward=hacia adelante; ahead=adelante, por delante
be=ser, estar; am=soy, estoy; is=es, está; are=son, están, sos, estás; was=era, estaba, fue; were=eran, estaban, fueron; been=sido, estado; being=siendo, estando, ser; have=tener, haber; has=tiene, ha; had=tenía, tuvo, había; do=hacer, auxiliar de pregunta o negación; does=hace, auxiliar con he/she/it; did=hizo, auxiliar de pasado; can=poder, saber hacer; could=podría, podía; may=puede que, poder (permiso); might=podría, puede que; must=deber, tener que, debe de; should=debería; would=auxiliar de condicional, haría; will=auxiliar de futuro, voluntad; shall=auxiliar de propuesta o futuro formal; ought=debería (con to); need=necesitar; dare=atreverse; not=no; no=no, ningún; yes=sí; please=por favor; thanks=gracias; thank=agradecer; welcome=bienvenido, dar la bienvenida; hello=hola; hi=hola; goodbye=adiós; sorry=lo siento, disculpá
one=uno; two=dos; three=tres; four=cuatro; five=cinco; six=seis; seven=siete; eight=ocho; nine=nueve; ten=diez; eleven=once; twelve=doce; fifteen=quince; twenty=veinte; thirty=treinta; forty=cuarenta; fifty=cincuenta; hundred=cien; thousand=mil; first=primero; second=segundo; third=tercero; last=último, pasado, durar; next=siguiente, próximo; most=la mayoría, el más; more=más; less=menos (cantidad); fewer=menos (contables); few=pocos; little=poco, pequeño; much=mucho (incontable); many=muchos (contables); several=varios; enough=suficiente; plenty=abundancia; half=mitad; whole=entero; total=total; amount=cantidad; number=número, cantidad; twice=dos veces; double=doble; extra=adicional
always=siempre; usually=generalmente; normally=normalmente; often=a menudo; sometimes=a veces; rarely=rara vez; never=nunca; ever=alguna vez; already=ya; still=todavía, aún; just=solo, justo, recién; only=solo, únicamente; also=también; too=también, demasiado; very=muy; quite=bastante; really=realmente, muy; almost=casi; nearly=casi; even=incluso; especially=especialmente; particularly=particularmente; mainly=principalmente; mostly=principalmente; simply=simplemente; perhaps=quizás; maybe=quizás; probably=probablemente; certainly=ciertamente; surely=seguramente; clearly=claramente; actually=en realidad (no actualmente); currently=actualmente; eventually=finalmente, con el tiempo; recently=recientemente; soon=pronto; later=más tarde; earlier=antes, más temprano; previously=anteriormente; originally=originalmente; immediately=inmediatamente; gradually=gradualmente; directly=directamente; together=juntos; apart=separados; again=otra vez; instead=en su lugar; still=quieto, todavía; exactly=exactamente; roughly=aproximadamente; approximately=aproximadamente; roughly=aproximadamente; well=bien; badly=mal; easily=fácilmente; carefully=con cuidado; quickly=rápidamente; slowly=lentamente; properly=correctamente; politely=con cortesía; regularly=regularmente; heavily=intensamente; widely=ampliamente; equally=por igual; fairly=justamente, bastante; generally=en general; potentially=potencialmente; entirely=por completo; completely=completamente; initially=al principio; finally=finalmente; afterwards=después; beforehand=de antemano; overnight=durante la noche, de un día para otro; elsewhere=en otra parte
get=obtener, llegar, ponerse (según la expresión); go=ir; come=venir; leave=salir, dejar; arrive=llegar; stay=quedarse, estadía; live=vivir; work=trabajar, trabajo, funcionar; study=estudiar, estudio; learn=aprender; teach=enseñar; practise=practicar; practice=práctica, practicar; speak=hablar; talk=hablar, charla; say=decir; tell=decir, contar; ask=preguntar, pedir; answer=responder, respuesta; reply=responder, respuesta; respond=responder; read=leer, leído (según el tiempo); write=escribir; listen=escuchar; hear=oír; see=ver; watch=mirar, reloj de pulsera; look=mirar, parecer; know=saber, conocer; think=pensar, creer; believe=creer; understand=entender; mean=significar, querer decir, mezquino; remember=recordar; forget=olvidar; explain=explicar; describe=describir; discuss=conversar sobre, debatir; mention=mencionar; include=incluir; involve=implicar, incluir; contain=contener; suggest=sugerir; recommend=recomendar; advise=aconsejar; advice=consejo (incontable); warn=advertir; deny=negar; admit=admitir; acknowledge=reconocer, admitir; claim=afirmar, reclamación; argue=argumentar, discutir; point=punto, señalar; prove=demostrar; establish=establecer; demonstrate=demostrar
make=hacer, fabricar; take=tomar, llevar, tardar; give=dar; put=poner; bring=traer; carry=llevar, transportar; send=enviar; receive=recibir; offer=ofrecer, oferta; provide=proporcionar; supply=suministrar, suministro; keep=mantener, guardar; hold=sostener, mantener; save=guardar, ahorrar, salvar; spend=gastar, pasar tiempo; pay=pagar; cost=costar, costo; charge=cobrar, cargo; buy=comprar; sell=vender; order=pedir, pedido, orden; book=reservar, libro; reserve=reservar, reserva; return=volver, devolver, devolución; exchange=cambiar, intercambio; replace=reemplazar; repair=reparar; fix=arreglar; use=usar, uso; try=intentar, probar; test=probar, prueba; check=revisar, comprobar; inspect=inspeccionar; review=revisar, reseña; compare=comparar; choose=elegir; decide=decidir; plan=planear, plan; prepare=preparar; organise=organizar; organize=organizar; arrange=organizar, acordar; agree=estar de acuerdo, acordar; accept=aceptar; refuse=negarse, rechazar; reject=rechazar; allow=permitir; let=permitir, dejar; permit=permitir, permiso; require=requerir, exigir; demand=exigir, demanda; expect=esperar, prever; wait=esperar (aguardar); hope=esperar (desear); wish=desear; want=querer; prefer=preferir; like=gustar, como; love=amar, encantar; enjoy=disfrutar; hate=odiar; dislike=no gustar; mind=importar, molestar, mente
help=ayudar, ayuda; assist=ayudar (no asistir a un evento); attend=asistir a un evento; join=unirse, participar; meet=encontrarse, conocer, cumplir (un plazo); visit=visitar; travel=viajar; walk=caminar; run=correr, dirigir, funcionar; drive=manejar, conducir; ride=andar en bicicleta o montar; cycle=ir en bicicleta, ciclo; fly=volar; swim=nadar; dance=bailar; cook=cocinar; eat=comer; drink=beber, bebida; feed=alimentar; water=regar, agua; sleep=dormir; wake=despertar; rest=descansar, resto; relax=relajarse; feel=sentir; become=convertirse, llegar a ser; seem=parecer; appear=parecer, aparecer; happen=ocurrir; change=cambiar, cambio; move=mover, mudarse; turn=girar, turno (según la expresión); start=empezar; begin=comenzar; finish=terminar; end=terminar, final; stop=parar, detener; continue=continuar; last=durar, último; open=abrir, abierto; close=cerrar, cerca; shut=cerrar; cancel=cancelar; delay=demorar, demora; postpone=posponer; hurry=apurarse; miss=perder (un transporte), extrañar; lose=perder; find=encontrar; search=buscar, búsqueda; seek=buscar; collect=retirar, recoger; deliver=entregar; receive=recibir; contact=contactar, contacto; call=llamar, llamada; phone=llamar por teléfono, teléfono; email=correo electrónico, enviar un correo; message=mensaje, enviar un mensaje
build=construir; create=crear; develop=desarrollar; improve=mejorar; increase=aumentar, aumento; reduce=reducir; decrease=disminuir, disminución; grow=crecer; fall=caer, otoño; rise=subir, aumento; raise=aumentar, recaudar, plantear; drop=bajar, caída, abandonar; remove=quitar; add=añadir; share=compartir, parte; divide=dividir; separate=separar, separado; connect=conectar; link=vincular, vínculo; attach=adjuntar; copy=copiar, copia; print=imprimir; display=mostrar, pantalla; show=mostrar; present=presentar, presente, regalo; publish=publicar; announce=anunciar; report=informar, informe; record=registrar, grabar, registro; measure=medir, medida; monitor=supervisar, monitor; track=seguir, registrar, vía; assess=evaluar; evaluate=evaluar; judge=juzgar, evaluar; examine=examinar; investigate=investigar; explore=explorar; discover=descubrir; identify=identificar; recognise=reconocer; recognize=reconocer; notice=notar, aviso; realise=darse cuenta; realize=darse cuenta; notice=notar, aviso; reflect=reflexionar, reflejar; consider=considerar; account=cuenta, relato, explicación
support=apoyar, soporte; encourage=animar, fomentar; discourage=desanimar, disuadir; prevent=prevenir, impedir; avoid=evitar; protect=proteger; respect=respetar, respeto; trust=confiar, confianza; doubt=dudar, duda; worry=preocuparse; concern=preocupar, preocupación; affect=afectar; influence=influir, influencia; depend=depender; rely=depender, confiar; rely on=depender de, confiar en; belong=pertenecer; deserve=merecer; achieve=lograr; reach=alcanzar, llegar; gain=obtener, ganancia; benefit=beneficiar, beneficio; suffer=sufrir; fail=fallar, no lograr; manage=gestionar, lograr; cope=arreglárselas, afrontar; commit=comprometerse, cometer; promise=prometer, promesa; guarantee=garantizar, garantía; justify=justificar; clarify=aclarar; confirm=confirmar; specify=especificar; assume=suponer; imply=dar a entender; infer=inferir; challenge=cuestionar, desafío; balance=equilibrar, equilibrio; address=abordar, dirección; maintain=mantener; retain=conservar; enable=permitir, hacer posible; ensure=asegurar; obtain=obtener; pursue=perseguir un objetivo; overcome=superar; allocate=asignar recursos; implement=implementar; adapt=adaptar; adopt=adoptar; replace=reemplazar; select=seleccionar; invite=invitar; register=registrar, inscribirse; apply=aplicar, solicitar; attend=asistir; volunteer=ofrecerse como voluntario, voluntario; contribute=contribuir; participate=participar; cooperate=cooperar; collaborate=colaborar; negotiate=negociar
person=persona; people=personas, gente; man=hombre; woman=mujer; child=niño, niña; adult=adulto; friend=amigo, amiga; family=familia; parent=padre o madre; mother=madre; father=padre; sister=hermana; brother=hermano; cousin=primo, prima; neighbour=vecino; neighbor=vecino; colleague=compañero de trabajo; employee=empleado; employer=empleador; manager=gerente, responsable; director=director; leader=líder; team=equipo; staff=personal; member=miembro; group=grupo; guest=huésped, invitado; host=anfitrión, organizar un evento; visitor=visitante; customer=cliente; client=cliente; passenger=pasajero; driver=conductor; resident=residente; learner=estudiante, persona que aprende; student=estudiante; teacher=docente; tutor=tutor, docente de apoyo; organiser=organizador; organizer=organizador; participant=participante; applicant=solicitante, candidato; candidate=candidato; receptionist=recepcionista; assistant=asistente; supplier=proveedor; adviser=asesor; advisor=asesor; expert=experto; researcher=investigador; scientist=científico; reviewer=crítico, evaluador; author=autor; writer=escritor; speaker=hablante, orador; listener=oyente; interviewer=entrevistador; interviewee=entrevistado; waiter=mozo, camarero; nurse=enfermero, enfermera; doctor=médico; patient=paciente (persona), paciente (adjetivo); technician=técnico; engineer=ingeniero; designer=diseñador; journalist=periodista; developer=desarrollador; counsellor=orientador, consejero; lawyer=abogado; beginner=principiante; newcomer=recién llegado
home=hogar, a casa; house=casa; flat=departamento, llano; apartment=departamento; room=habitación, espacio; office=oficina; workplace=lugar de trabajo; building=edificio; entrance=entrada; exit=salida; door=puerta; window=ventana; floor=piso, suelo; roof=techo; wall=pared; kitchen=cocina; garden=jardín; park=parque; street=calle; road=camino, carretera; town=pueblo, ciudad pequeña; city=ciudad; village=pueblo; country=país, campo; area=zona, área; region=región; place=lugar; location=ubicación; site=sitio, lugar; venue=sede, lugar de un evento; station=estación; stop=parada, detener; airport=aeropuerto; platform=andén, plataforma; reception=recepción; centre=centro; center=centro; library=biblioteca; bookshop=librería; museum=museo; theatre=teatro; theater=teatro; cinema=cine; café=café (local); cafe=café (local); restaurant=restaurante; shop=tienda, comprar; store=tienda, guardar; market=mercado; bank=banco; hotel=hotel; lodge=alojamiento, cabaña; harbour=puerto; harbor=puerto; square=plaza, cuadrado; river=río; lake=lago; island=isla; sea=mar; beach=playa; mountain=montaña; forest=bosque; path=sendero, camino; route=ruta, recorrido; route=ruta, recorrido; border=frontera, borde; reserve=reserva natural, reservar; landfill=vertedero, relleno sanitario; habitat=hábitat
train=tren, capacitar; bus=autobús, colectivo; car=auto; bicycle=bicicleta; bike=bicicleta; flight=vuelo; ticket=billete, entrada; seat=asiento; journey=viaje, trayecto; trip=viaje; holiday=vacaciones, feriado; vacation=vacaciones; transport=transporte; travel=viaje, viajar; departure=salida de un transporte; arrival=llegada; booking=reserva; accommodation=alojamiento; reservation=reserva; passport=pasaporte; luggage=equipaje; baggage=equipaje; bag=bolso; suitcase=valija, maleta; backpack=mochila; fare=tarifa de transporte; timetable=horario, cronograma; schedule=horario, programación; traffic=tránsito, tráfico; boarding=embarque; aisle=pasillo entre asientos; transit=tránsito; commute=trayecto habitual al trabajo; commuting=traslado habitual al trabajo; walking=caminar, caminata; driving=conducir; cycling=andar en bicicleta; passenger=pasajero; parking=estacionamiento; storage=almacenamiento, lugar para guardar; key=llave, clave; map=mapa
job=trabajo, empleo; role=función, papel; task=tarea; duty=obligación, tarea; responsibility=responsabilidad; workload=carga de trabajo; deadline=fecha límite; target=objetivo, meta; goal=objetivo; aim=objetivo, apuntar a; purpose=propósito; scope=alcance; project=proyecto; proposal=propuesta; plan=plan, planear; programme=programa; program=programa; scheme=plan, programa; pilot=prueba a pequeña escala, piloto; trial=prueba, ensayo; launch=lanzamiento, lanzar; service=servicio; process=proceso; procedure=procedimiento; method=método; approach=enfoque, acercarse; strategy=estrategia; policy=política, norma; rule=regla; regulation=normativa; law=ley; requirement=requisito; condition=condición, estado; term=término, plazo; terms=condiciones, términos; contract=contrato; agreement=acuerdo; commitment=compromiso; promise=promesa, prometer; permission=permiso; availability=disponibilidad; opportunity=oportunidad; application=solicitud, aplicación; qualification=titulación, acreditación; training=capacitación; experience=experiencia; skill=habilidad; ability=capacidad; knowledge=conocimiento; confidence=confianza; performance=desempeño, rendimiento; productivity=productividad; efficiency=eficiencia; attendance=asistencia, presencia; absence=ausencia; engagement=participación activa, compromiso; participation=participación; collaboration=colaboración; communication=comunicación; feedback=comentarios para mejorar; support=apoyo, soporte; assistance=ayuda; maintenance=mantenimiento; workload=carga de trabajo; paperwork=trámites, papeleo; administration=administración; shift=turno de trabajo; salary=sueldo; wage=salario; income=ingreso; budget=presupuesto; cost=costo; expense=gasto; fee=tarifa, cargo; price=precio; payment=pago; charge=cargo, cobro; money=dinero; saving=ahorro; funding=financiación; investment=inversión; resource=recurso; fund=fondo, financiar; turnover=rotación de personal, facturación (según contexto); business=negocio, empresa; company=empresa; organisation=organización; organization=organización; department=departamento, área; branch=sucursal; employee=empleado; staffing=dotación de personal; ownership=propiedad, responsabilidad sobre algo
time=tiempo, vez; day=día; week=semana; month=mes; year=año; hour=hora; minute=minuto; second=segundo; morning=mañana (parte del día); afternoon=tarde; evening=tarde/noche; night=noche; today=hoy; tomorrow=mañana (día siguiente); yesterday=ayer; weekend=fin de semana; weekday=día de semana; season=temporada, estación; spring=primavera; summer=verano; autumn=otoño; winter=invierno; monday=lunes; tuesday=martes; wednesday=miércoles; thursday=jueves; friday=viernes; saturday=sábado; sunday=domingo; january=enero; february=febrero; march=marzo; april=abril; june=junio; july=julio; august=agosto; september=septiembre; october=octubre; november=noviembre; december=diciembre; midday=mediodía; midnight=medianoche; lunchtime=hora del almuerzo; lifetime=toda la vida, vida útil; lifespan=vida útil, duración de la vida; period=período; stage=etapa; step=paso; beginning=comienzo; end=final, terminar; moment=momento; date=fecha, cita; appointment=cita concertada; meeting=reunión; interview=entrevista; event=evento, acontecimiento; session=sesión; lesson=lección, clase; course=curso; lecture=clase expositiva, conferencia; class=clase
food=comida, alimento; meal=comida (ocasión); breakfast=desayuno; lunch=almuerzo; dinner=cena; dessert=postre; bread=pan; rice=arroz; flour=harina; milk=leche; cream=crema; cheese=queso; egg=huevo; sugar=azúcar; salt=sal; water=agua, regar; coffee=café (bebida); tea=té; juice=jugo; wine=vino; fruit=fruta; vegetable=verdura; tomato=tomate; apple=manzana; peanut=maní, cacahuete; soup=sopa; salad=ensalada; sandwich=sándwich; pasta=pasta; cake=torta, pastel; dish=plato (comida), vajilla; recipe=receta de cocina; ingredient=ingrediente; portion=porción; leftover=sobra de comida; leftovers=sobras de comida; dairy=lácteos; vegetarian=vegetariano; barbecue=parrillada, asado; picnic=pícnic; packed lunch=almuerzo preparado para llevar; tap water=agua de la canilla, agua del grifo; sparkling=con gas, brillante; fresh=fresco; generous=generoso, abundante; comfortable=cómodo; ready=listo; suitable=adecuado; available=disponible; unavailable=no disponible; faulty=defectuoso; unused=sin usar; broken=roto; damaged=dañado; missing=faltante, desaparecido; receipt=comprobante de compra, recibo; refund=reembolso; replacement=reemplazo; warranty=garantía de producto; order=pedido, ordenar; parcel=paquete; package=paquete; packaging=embalaje; label=etiqueta; return label=etiqueta para devolución; confirmation=confirmación; identification=identificación; proof=prueba, comprobante; purchase=compra, comprar; delivery=entrega; collection=retiro, colección; discount=descuento; promotion=promoción; bargain=compra a muy buen precio; brand=marca; model=modelo
health=salud; wellbeing=bienestar; illness=enfermedad; disease=enfermedad; infection=infección; medicine=medicamento; medication=medicación; symptom=síntoma; headache=dolor de cabeza; allergy=alergia; temperature=temperatura; pain=dolor; treatment=tratamiento; prescription=receta médica; pharmacy=farmacia; clinic=clínica; hospital=hospital; interpreter=intérprete; form=formulario, forma; letter=carta, letra; list=lista; advice=consejo; appointment=cita concertada; rest=descanso, resto; exercise=ejercicio; fitness=estado físico; exhausted=agotado; tired=cansado; worried=preocupado; concerned=preocupado; disappointed=decepcionado; lonely=solo, con sensación de soledad; confident=seguro, con confianza; reluctant=reacio, poco dispuesto; annoyed=molesto; grateful=agradecido; pleased=contento, satisfecho; delighted=encantado; frustrated=frustrado; overwhelmed=desbordado; motivated=motivado; appealing=atractivo; encouraging=alentador; promising=prometedor; convincing=convincente; challenging=exigente, desafiante; thought-provoking=que invita a reflexionar
good=bueno; bad=malo; better=mejor; best=el mejor; worse=peor; worst=el peor; big=grande; small=pequeño; large=grande; little=pequeño, poco; tall=alto; short=corto, bajo; long=largo; high=alto; low=bajo; fast=rápido; slow=lento; quick=rápido; early=temprano; late=tarde, atrasado; new=nuevo; old=viejo, anterior; young=joven; modern=moderno; simple=simple; difficult=difícil; easy=fácil; hard=difícil, duro; clear=claro; unclear=poco claro; obvious=obvio; explicit=explícito; implicit=implícito; specific=específico; general=general; detailed=detallado; brief=breve; short-term=a corto plazo; long-term=a largo plazo; ongoing=continuo, en curso; initial=inicial; final=final; previous=anterior; current=actual; future=futuro; past=pasado; recent=reciente; former=anterior; later=posterior, más tarde; real=real; actual=real, efectivo (no actual en el tiempo); true=verdadero; false=falso; wrong=equivocado; right=correcto, derecha, derecho; correct=correcto, corregir; exact=exacto; precise=preciso; vague=impreciso, vago; accurate=exacto, preciso; inaccurate=inexacto; fair=justo, feria; unfair=injusto; equal=igual; unequal=desigual; different=diferente; similar=similar; identical=idéntico; common=común; usual=habitual; normal=normal; unusual=inusual; ordinary=habitual, común; particular=particular; special=especial; extra=adicional; optional=opcional; essential=esencial; necessary=necesario; unnecessary=innecesario; compulsory=obligatorio; mandatory=obligatorio; forbidden=prohibido; allowed=permitido; possible=posible; impossible=imposible; practical=práctico, viable; workable=viable, realizable; feasible=viable; realistic=realista; manageable=manejable; useful=útil; useless=inútil; helpful=útil, servicial; effective=eficaz; ineffective=ineficaz; efficient=eficiente; reliable=fiable; unreliable=poco fiable; dependable=confiable; stable=estable; fragile=frágil; sustainable=sostenible; financial=financiero; environmental=ambiental; technical=técnico; legal=legal; public=público; private=privado; personal=personal; confidential=confidencial; sensitive=sensible, delicado (datos); sensible=sensato (no sensible emocionalmente); available=disponible; convenient=práctico, que viene bien; comfortable=cómodo; spacious=espacioso; crowded=lleno de gente; quiet=tranquilo, silencioso; noisy=ruidoso; friendly=amable; kind=amable, tipo o clase; polite=cortés; rude=grosero; positive=positivo; negative=negativo; limited=limitado; unlimited=ilimitado; modest=modesto, limitado; substantial=considerable; minor=menor; major=importante, principal; significant=significativo; relevant=pertinente; irrelevant=irrelevante; genuine=genuino; honest=honesto; formal=formal; informal=informal; permanent=permanente; temporary=temporal; voluntary=voluntario; random=aleatorio; representative=representativo; independent=independiente; comparable=comparable; equivalent=equivalente; alternative=alternativo, alternativa; favourable=favorable; favourable=favorable; misleading=engañoso; conclusive=concluyente; incomplete=incompleto; complete=completo, completar; ready=listo; suitable=adecuado; satisfied=satisfecho; reluctant=reacio; dry=seco, poco interesante (tema); liveable=habitable; livable=habitable; attractive=atractivo; affordable=asequible; expensive=caro; cheap=barato; free=gratis, libre; full=lleno, completo; empty=vacío
idea=idea; point=punto, idea; reason=razón; example=ejemplo; detail=detalle; fact=hecho, dato; opinion=opinión; view=punto de vista, vista; position=postura, posición; attitude=actitud; perspective=perspectiva; evidence=evidencia, pruebas; finding=hallazgo; findings=hallazgos; result=resultado; outcome=resultado; effect=efecto; impact=impacto; cause=causa, causar; consequence=consecuencia; implication=implicación, consecuencia; conclusion=conclusión; assumption=suposición; inference=inferencia; explanation=explicación; interpretation=interpretación; information=información; data=datos; record=registro, grabar; figure=cifra, figura; statistic=estadística; number=número; percentage=porcentaje; rate=tasa, ritmo; estimate=estimación, estimar; forecast=pronóstico; measurement=medición; comparison=comparación; sample=muestra; survey=encuesta; questionnaire=cuestionario; experiment=experimento; study=estudio, estudiar; research=investigación; evaluation=evaluación; analysis=análisis; limitation=limitación; gap=brecha, vacío; issue=asunto, problema; problem=problema; concern=preocupación; reservation=reserva, objeción; objection=objeción; argument=argumento, discusión; discussion=discusión, intercambio; debate=debate; claim=afirmación, reclamo; criticism=crítica; critic=crítico; bias=sesgo; selection=selección; self-selection=autoselección; control=control; influence=influencia; factor=factor; variable=variable; chance=posibilidad, azar; potential=potencial; possibility=posibilidad; uncertainty=incertidumbre; confidence=confianza; certainty=certeza; doubt=duda; risk=riesgo; benefit=beneficio; advantage=ventaja; disadvantage=desventaja; drawback=desventaja; trade-off=compensación entre ventajas y desventajas; tradeoff=compensación entre ventajas y desventajas; compromise=acuerdo mediante concesiones; concession=concesión; balance=equilibrio; burden=carga; pressure=presión; demand=demanda, exigencia; need=necesidad, necesitar; constraint=restricción, limitación; boundary=límite; limit=límite; level=nivel; standard=estándar; quality=calidad; value=valor; worth=valor, que vale; priority=prioridad; choice=elección; decision=decisión; response=respuesta; solution=solución; approach=enfoque; improvement=mejora; access=acceso; barrier=barrera; restriction=restricción; safeguard=protección, medida de seguridad; protection=protección; privacy=privacidad; consent=consentimiento; disclosure=revelación de información; accountability=responsabilidad de rendir cuentas; compliance=cumplimiento normativo; liability=responsabilidad legal; stakeholder=parte interesada; benchmark=punto de referencia; credibility=credibilidad; coverage=cobertura; endorsement=respaldo público; headline=titular; wording=redacción, elección de palabras; ambiguity=ambigüedad; scepticism=escepticismo; skepticism=escepticismo; rationale=fundamento, justificación; extent=grado, alcance; distribution=distribución; commitment=compromiso; commitment=compromiso; feasibility=viabilidad
text=texto; sentence=oración; word=palabra; phrase=frase, expresión; expression=expresión; language=idioma, lenguaje; English=inglés; grammar=gramática; vocabulary=vocabulario; pronunciation=pronunciación; accent=acento; meaning=significado; context=contexto; tense=tiempo verbal; verb=verbo; noun=sustantivo; adjective=adjetivo; adverb=adverbio; preposition=preposición; subject=sujeto, tema; object=objeto; clause=cláusula, proposición; question=pregunta; answer=respuesta; summary=resumen; chapter=capítulo; material=material; note=nota, apunte; notes=apuntes; report=informe; presentation=presentación; instructions=instrucciones; instruction=instrucción; guideline=pauta; label=etiqueta, cartel explicativo; prior=previo; basic=básico; advanced=avanzado; unfamiliar=desconocido, poco familiar; familiar=familiar, conocido; confidence=confianza; mistake=error; error=error; attempt=intento; rehearsal=ensayo; revision=revisión; reflection=reflexión; habit=hábito; routine=rutina; streak=racha; progress=progreso; objective=objetivo; output=resultado, producción; input=entrada, aporte; transfer=transferir, transferencia; completion=finalización; understanding=comprensión; ability=capacidad; skill=habilidad; learning=aprendizaje; teaching=enseñanza; speaking=hablar, expresión oral; listening=escuchar, comprensión auditiva; reading=leer, lectura; writing=escribir, escritura; appointment=cita; assignment=tarea, trabajo asignado; homework=tarea para la casa; topic=tema; task=tarea; exercise=ejercicio
computer=computadora; laptop=computadora portátil; tablet=tableta; phone=teléfono; device=dispositivo; screen=pantalla; software=software, programa; system=sistema; app=aplicación; application=aplicación, solicitud; website=sitio web; web=web; online=en línea; offline=sin conexión; internet=internet; connection=conexión; file=archivo; folder=carpeta; document=documento; code=código; password=contraseña; account=cuenta; user=usuario; record=registro, grabar; database=base de datos; storage=almacenamiento; retention=conservación, retención; settings=configuración; display=pantalla, mostrar; equipment=equipo, equipamiento; printer=impresora; headphones=auriculares; camera=cámara; cable=cable; battery=batería; charging=carga de batería; encryption=cifrado; bandwidth=capacidad de transmisión; breach=vulneración de seguridad; compatibility=compatibilidad; glitch=fallo técnico menor; automation=automatización; personalisation=personalización; personalization=personalización; access=acceso; digital=digital; technical=técnico; permanent=permanente; temporary=temporal; installation=instalación; update=actualización, actualizar; version=versión; button=botón; tool=herramienta; feature=función, característica; optional=opcional; attachment=archivo adjunto; migration=migración; transfer=transferencia, transferir; copying=copiar; processing=procesamiento
weather=tiempo meteorológico; rain=lluvia, llover; cloud=nube; cloudy=nublado; sunny=soleado; sunshine=luz del sol; snow=nieve, nevar; wind=viento; storm=tormenta; thunderstorm=tormenta eléctrica; heat=calor, calentar; heating=calefacción; cold=frío; warm=cálido; cool=fresco; climate=clima; season=estación, temporada; nature=naturaleza; environment=ambiente; pollution=contaminación; waste=desperdicio, residuos, desperdiciar; rubbish=basura; garbage=basura; litter=basura tirada; clean=limpio, limpiar; cleaning=limpieza; clean-up=limpieza organizada; glove=guante; bag=bolsa, bolso; tree=árbol; plant=planta, plantar; species=especie, especies; animal=animal; wildlife=fauna silvestre; biodiversity=biodiversidad; conservation=conservación; renewable=renovable; emission=emisión; emissions=emisiones; depletion=agotamiento de recursos; drought=sequía; flood=inundación; water=agua, regar; electricity=electricidad; energy=energía; fuel=combustible; paper=papel; plastic=plástico; glass=vidrio, vaso; manufacturing=fabricación; production=producción; transport=transporte; lifecycle=ciclo de vida; reusable=reutilizable; recycling=reciclaje; recycle=reciclar; groundwater=agua subterránea; carbon=carbono; footprint=huella; lifespan=vida útil; sustainability=sostenibilidad; household=hogar (unidad familiar); savings=ahorros; community=comunidad; charity=organización benéfica; donation=donación; donate=donar; food bank=banco de alimentos; tourism=turismo; tourist=turista; housing=vivienda; rent=alquiler, alquilar; affordability=asequibilidad; seasonal=estacional; year-round=durante todo el año; long-term=a largo plazo; short-term=a corto plazo
look after=cuidar de; look for=buscar; look up=consultar información, buscar en un diccionario; look forward to=esperar con ilusión; look into=investigar; get on with=llevarse bien con; get along with=llevarse bien con; carry on=continuar; carry out=llevar a cabo; give up=dejar un hábito, abandonar; put off=posponer; run out of=quedarse sin; turn off=apagar; turn on=encender; turn up=subir el volumen, aparecer; turn down=bajar el volumen, rechazar; come up with=idear, proponer; get across=transmitir una idea con claridad; put up with=tolerar; rule out=descartar una posibilidad; take into account=tener en cuenta; take part=participar; take place=tener lugar; make a decision=tomar una decisión; make an appointment=concertar una cita; meet a deadline=cumplir una fecha límite; shed light on=aclarar, aportar información sobre; call into question=poner en duda; in advance=con anticipación; in the end=al final; at first=al principio; for example=por ejemplo; for instance=por ejemplo; in fact=de hecho; as well as=además de; rather than=en lugar de, más que; instead of=en lugar de; because of=debido a; owing to=debido a; due to=debido a; even though=aunque; in spite of=a pesar de; as long as=siempre que; provided that=siempre que, con la condición de que; no longer=ya no; no sooner=apenas (en la estructura no sooner…than); hardly=apenas; used to=solía, antes hacía; be used to=estar acostumbrado a; kind of=tipo de, algo así como; a little=un poco de; a few=algunos; a lot of=mucho, muchos; in person=en persona; out of=fuera de, sin (según la expresión); at least=por lo menos; at most=como máximo; no charge=sin cargo; free of charge=sin cargo; packed lunch=almuerzo para llevar; keep in mind=tener en cuenta; let down=decepcionar; bring up=mencionar, criar; take over=hacerse cargo de; find out=averiguar; look back=mirar atrás, reflexionar sobre el pasado; set up=organizar, instalar; follow up=dar seguimiento; drop out=abandonar un curso; go ahead=seguir adelante; scale up=ampliar; point out=señalar; take for granted=dar por sentado; make sense=tener sentido; deal with=ocuparse de, abordar; work out=resolver, hacer ejercicio; show up=presentarse; check in=registrarse al llegar; check out=dejar un alojamiento, consultar algo; get back=volver, recuperar; leave out=omitir; end up=terminar en una situación; turn into=convertirse en
`;
for(const pair of pairs.split(/[;\n]/)){const pos=pair.indexOf('=');if(pos>0)add(pair.slice(0,pos).trim(),pair.slice(pos+1).trim())}
for(const level of ['B1','B2'])for(const q of data[level]['Vocabulario']){
const m=q[0].match(/^¿Qué significa «([^»]+)»\?/);if(m)add(m[1],q[1][q[2]]);
}
for(const pair of 'news=noticias;clothes=ropa;means=medios, modo, significa;series=serie, series;story=historia, relato;broad=amplio;happy=feliz;great=genial, gran;fine=bien, fino, multa;success=éxito;box=caja;sing=cantar;hit=golpear;relate=relacionar;May=mayo (mes)'.split(';')){const [w,m]=pair.split('=');add(w,m)}

const extraWords=`follow=seguir;following=siguiente, lo siguiente, siguiendo;local=local;there=allí, ahí (también parte de there is/are);single=individual, único;here=aquí, acá;product=producto;name=nombre, nombrar;comment=comentario, comentar;photo=foto;dear=estimado, querido;exist=existir;existing=existente;matter=importar, asunto;per=por, cada;least=menor cantidad, mínimo (en at least: por lo menos);else=más, otro;propose=proponer;introduce=introducir, presentar;able=capaz;generate=generar;frustration=frustración;advertise=anunciar, publicitar;then=entonces, después;main=principal;remain=permanecer, quedar;additional=adicional;appreciate=apreciar, agradecer;request=solicitar, solicitud;size=tamaño;advance=avance, anticipar;in advance=con anticipación;lack=falta, carecer de;college=centro de estudios superiores, instituto;alone=solo;history=historia;activity=actividad;part=parte;revise=revisar;follow-up=seguimiento;reasonable=razonable;repeat=repetir;freedom=libertad;automatic=automático;automatically=automáticamente;article=artículo;side=lado;direct=directo;due=previsto para una fecha, debido (según contexto);sound=sonar, sonido;care=cuidado, cuidar;stress=estrés, enfatizar;stressed=estresado;flexible=flexible;flexibility=flexibilidad;attention=atención;score=puntuación, calificación;motivation=motivación;assign=asignar;usable=utilizable;partly=en parte;successful=exitoso;capacity=capacidad;confusion=confusión;perfect=perfecto;distinguish=distinguir;thing=cosa;check-in=registro de entrada;cancellation=cancelación;reschedule=reprogramar;lifelong=de toda la vida;loneliness=soledad;frost=helada;sign=señal, cartel, firmar;signing=firmar;deadline=fecha límite;eligible=que reúne los requisitos;recruit=contratar, reclutar;oblige=obligar;obliged=obligado;obligatory=obligatorio;conduct=realizar, conducta;entire=entero;commitment=compromiso;fortunate=afortunado;unfortunately=desafortunadamente;unfortunate=desafortunado;opposition=oposición;oppose=oponerse;reject=rechazar;reasonable=razonable;reasonably=razonablemente;option=opción;aspect=aspecto;situation=situación;solution=solución;transportation=transporte;stability=estabilidad;uncertain=incierto;willing=dispuesto;unwilling=no dispuesto;encounter=encontrar, encuentro;promote=promover;promotion=promoción;guaranteed=garantizado;draw=extraer, dibujar;drawn=extraído, dibujado;conclude=concluir;desirable=deseable;undesirable=no deseable;responsible=responsable;responsibly=responsablemente;responsibility=responsabilidad;legally=legalmente;compulsory=obligatorio;impolite=descortés;admission=entrada, admisión;accessible=accesible;accessibility=accesibilidad;exhibit=exposición, exhibir;exhibition=exposición;substance=contenido de fondo, sustancia;substantial=considerable;term=término, plazo;terminology=terminología;familiarity=familiaridad;uncertainty=incertidumbre;initiate=iniciar;insist=insistir;nearly=casi;approaching=que se aproxima;quality=calidad;quantity=cantidad;residents=residentes;housing=vivienda;rent=alquiler, alquilar;rental=alquiler, de alquiler;affordability=asequibilidad;employment=empleo;employ=emplear;fixed=fijo, arreglado;press=presionar, prensa;button=botón;notification=notificación;notify=notificar;confirm=confirmar;confirmation=confirmación;post=publicación, enviar por correo;postage=gastos de envío;politeness=cortesía;regardless=independientemente;regardless of=sin importar;encouragement=ánimo, estímulo;genuinely=genuinamente;intend=tener intención de;intention=intención;intentional=intencional;unintentional=no intencional;favour=preferir, favor;favor=preferir, favor;object=oponerse, objeto;objective=objetivo;subjective=subjetivo;expose=exponer;exposure=exposición;overlook=pasar por alto;underestimate=subestimar;overstate=exagerar;headline=titular;equity=equidad;equitable=equitativo;annoying=molesto, que molesta;thoughtful=reflexivo, considerado;thought=idea, pensamiento;subsequent=posterior;assistance=ayuda;substitute=sustituto, sustituir;thoroughly=minuciosamente;continuous=continuo;temporary=temporal;sensible=sensato;missing=faltante;attendance=asistencia;interpret=interpretar;interpretation=interpretación;represent=representar;representative=representativo;dependence=dependencia;inconsistent=incoherente;contradict=contradecir;contradiction=contradicción;depth=profundidad;academic=académico;impression=impresión;proportion=proporción;appliance=electrodoméstico;landmark=punto de referencia, monumento;pride=orgullo;proud=orgulloso;regard=considerar;regarding=con respecto a;arrangement=acuerdo, organización;arrange=organizar, acordar;shortage=escasez;convenience=comodidad, conveniencia;inconvenient=poco conveniente;confidence=confianza;glove=guante;belonging=pertenencia;recognition=reconocimiento;thought-provoking=que invita a reflexionar;challenged=cuestionado;assess=evaluar;beneficial=beneficioso;harm=daño, perjudicar;harmful=dañino;resort=complejo turístico, recurrir a;expense=gasto;expenses=gastos;monitoring=seguimiento;steady=estable;steadily=de manera constante;overall=en conjunto, general;overnight=durante la noche;straightforward=sencillo, directo;arranged=acordado, organizado;fully=completamente;annually=anualmente;annual=anual;quarter=cuarto, trimestre;quarterly=trimestral;recently=recientemente;permission=permiso;refund=reembolso;proceed=continuar, proceder;proceedings=actuaciones, procedimiento;comfortable=cómodo;uncomfortable=incómodo;awful=terrible;lovely=encantador;wonderful=maravilloso;worried=preocupado;worry=preocuparse;cheerful=alegre;able=capaz;ability=capacidad;possibility=posibilidad;income=ingreso;earn=ganar dinero;financial=financiero;financially=financieramente;financial buffer=colchón financiero;breathing space=margen, respiro;in retrospect=en retrospectiva;in principle=en principio;at capacity=al límite de capacidad;like with like=elementos equivalentes comparados bajo los mismos criterios;turned against=se volvió en contra de;take over=hacerse cargo de;involved=involucrado;impressive=impresionante;target=meta, objetivo;anywhere=en cualquier lugar;somewhere=en algún lugar;now=ahora;nowhere=en ningún lugar;both=ambos;either=cualquiera de dos;neither=ninguno de los dos;aboard=a bordo;board=abordar, junta, tabla;aboard=a bordo;envelope=sobre (para cartas);reliable=fiable;reliability=fiabilidad;unreliable=poco fiable;outline=esquema, esbozar;outline=esquema, esbozar;frame=encuadrar, marco;framing=encuadre;complaint=queja, reclamación;complaints=quejas;submitting=presentar, enviar;submit=presentar, enviar;deadline=fecha límite;commit=comprometerse;subsequently=posteriormente;consist=consistir;consistent=coherente, constante;consistency=coherencia, constancia;depend=depender;reasonable=razonable`;
for(const pair of extraWords.split(/[;\n]/)){const at=pair.indexOf('=');if(at>0)add(pair.slice(0,at),pair.slice(at+1))}

const irregular={got:'get',gotten:'get',lying:'lie',lent:'lend',went:'go',gone:'go',came:'come',made:'make',took:'take',taken:'take',gave:'give',given:'give',brought:'bring',bought:'buy',sold:'sell',sent:'send',kept:'keep',spent:'spend',paid:'pay',said:'say',told:'tell',thought:'think',knew:'know',known:'know',saw:'see',seen:'see',heard:'hear',wrote:'write',written:'write',read:'read',spoke:'speak',spoken:'speak',ran:'run',driven:'drive',drove:'drive',rode:'ride',ridden:'ride',flew:'fly',flown:'fly',ate:'eat',eaten:'eat',drank:'drink',drunk:'drink',slept:'sleep',woke:'wake',woken:'wake',felt:'feel',became:'become',began:'begin',begun:'begin',found:'find',lost:'lose',left:'leave',held:'hold',met:'meet',built:'build',chose:'choose',chosen:'choose',grew:'grow',grown:'grow',fell:'fall',fallen:'fall',rose:'rise',risen:'rise',forgot:'forget',forgotten:'forget',understood:'understand',meant:'mean',caught:'catch',taught:'teach',children:'child',men:'man',women:'woman',feet:'foot',teeth:'tooth',people:'people',better:'better',best:'best',worse:'worse',worst:'worst',fewer:'fewer',further:'far',furthest:'far',lay:'lie',lain:'lie',laid:'lay',led:'lead',shown:'show',wears:'wear',wore:'wear',worn:'wear',broken:'broken',stolen:'steal',stole:'steal',hurt:'hurt',cut:'cut',put:'put',let:'let',set:'set',stood:'stand',sat:'sit',swam:'swim',swum:'swim',won:'win',dealt:'deal',sought:'seek'};
const more='catch=atrapar, tomar (un transporte);foot=pie;tooth=diente;far=lejos, lejano;lie=estar acostado, mentir;lay=poner, colocar;lead=liderar, conducir;wear=usar ropa, llevar puesto;steal=robar;hurt=lastimar, doler;cut=cortar, corte;set=poner, establecer, conjunto;stand=estar de pie, soportar;sit=sentarse;win=ganar;deal=trato, ocuparse de (con with);afford=poder pagar;borrow=pedir prestado;lend=prestar;lent=prestó, prestado;owe=deber dinero;enable=hacer posible;deter=disuadir;thorough=minucioso, completo;hesitate=dudar, vacilar;replicate=replicar;unconditionally=sin condiciones;proportionate=proporcionado;readily=fácilmente;retrospect=mirada retrospectiva;retrospective=retrospectivo;recruit=contratar, reclutar;recruitment=contratación, reclutamiento;assumption=suposición;assumptions=suposiciones;imply=dar a entender;unintended=no intencional;deadline=fecha límite;onboarding=incorporación y orientación inicial;dependable=confiable;gaining=obtener, ganar;landfill=vertedero;replenish=reponer;replenished=repuesto;freelance=independiente, por cuenta propia;buffer=colchón, margen de reserva;straight=recto, directamente;properly=correctamente;bound=límite, vinculado;bounds=límites;boundaries=límites;turning=girar, convertirse (según expresión);dry=seco, aburrido (tema);data=datos;inconvenience=inconveniente, molestia;apologise=pedir disculpas;apologize=pedir disculpas;invitation=invitación;glad=contento;useful=útil;worthwhile=que vale la pena;regret=arrepentirse, lamentar;insight=comprensión profunda;awareness=conciencia, conocimiento de un tema;ambition=ambición;achievement=logro;resilient=capaz de recuperarse ante dificultades;resilience=capacidad de recuperación;purchase=compra, comprar;shortlisted=preseleccionado;deadline=fecha límite;excited=entusiasmado;exciting=emocionante;interested=interesado;interesting=interesante;boring=aburrido (que aburre);bored=aburrido (persona que se aburre);spare=de repuesto, disponible;spare key=llave de repuesto;item=artículo, elemento;unattended=sin supervisión;available=disponible;counter=mostrador;displayed=exhibido, mostrado;counterpart=equivalente;unless=a menos que;abroad=en el extranjero;individually=individualmente;gradually=gradualmente;hints=indirectas, pistas;hint=pista, indirecta;collocation=combinación habitual de palabras;hesitation=vacilación;constraint=limitación;reassure=tranquilizar;practical=práctico;fairness=equidad, justicia;predictable=previsible;predict=predecir;priority=prioridad;priorities=prioridades';
for(const pair of more.split(';')){const pos=pair.indexOf('=');if(pos>0)add(pair.slice(0,pos),pair.slice(pos+1))}
const contractions={"i'm":'yo soy, yo estoy',"you're":'vos sos, estás; ustedes son, están',"he's":'él es, está o ha (según el verbo)',"she's":'ella es, está o ha (según el verbo)',"it's":'es, está o ha (según la frase)',"we're":'somos, estamos',"they're":'son, están',"i've":'yo he',"you've":'vos has, ustedes han',"we've":'hemos',"they've":'han',"i'd":'yo había o haría (had / would)',"you'd":'habías o harías (had / would)',"he'd":'él había o haría (had / would)',"she'd":'ella había o haría (had / would)',"we'd":'habíamos o haríamos (had / would)',"they'd":'habían o harían (had / would)',"i'll":'yo voy a, yo haré',"you'll":'vas a, harán',"we'll":'vamos a, haremos',"they'll":'van a, harán',"don't":'no (do not)',"doesn't":'no (does not)',"didn't":'no, en pasado (did not)',"isn't":'no es, no está',"aren't":'no son, no están',"wasn't":'no era, no estaba',"weren't":'no eran, no estaban',"haven't":'no he, no hemos, no han',"hasn't":'no ha',"hadn't":'no había',"can't":'no poder',cannot:'no poder',"couldn't":'no podía, no podría',"won't":'no va a, no hará',"wouldn't":'no haría',"shouldn't":'no debería',"mustn't":'no debe, está prohibido',"needn't":'no hace falta',"let's":'hagamos, vamos a',"there's":'hay (there is), ha (there has)',"that's":'eso es, eso ha (según la frase)',"what's":'qué es, qué ha',"who's":'quién es, quién ha',"where's":'dónde está'};
for(const [term,meaning]of Object.entries(contractions))add(term,meaning);
function normalize(term){return String(term).toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'').replace(/\s+/g,' ').trim()}
add('glow','brillar o resplandecer con una luz suave');
add('glow','resplandor o brillo suave');
function lookup(surface){
const term=normalize(surface);if(!term)return null;
if(entries[term])return {term,base:term,meanings:entries[term],phrase:term.includes(' ')};
const candidates=[];
if(irregular[term])candidates.push(irregular[term]);
if(term.endsWith("'s"))candidates.push(term.slice(0,-2));
if(term.endsWith('ies'))candidates.push(term.slice(0,-3)+'y');
if(term.endsWith('ied'))candidates.push(term.slice(0,-3)+'y');
if(term.endsWith('ing')){const stem=term.slice(0,-3);candidates.push(stem+'e',stem);if(/([a-z])\1$/.test(stem))candidates.push(stem.slice(0,-1))}
if(term.endsWith('ed')){const stem=term.slice(0,-2);candidates.push(stem+'e',stem);if(/([a-z])\1$/.test(stem))candidates.push(stem.slice(0,-1))}
if(term.endsWith('s'))candidates.push(term.slice(0,-1));
if(term.endsWith('es'))candidates.push(term.slice(0,-2));
if(term.endsWith('ly')){candidates.push(term.slice(0,-2));if(term.endsWith('ily'))candidates.push(term.slice(0,-3)+'y')}
if(term.endsWith('ier'))candidates.push(term.slice(0,-3)+'y');
if(term.endsWith('iest'))candidates.push(term.slice(0,-4)+'y');
for(const suffix of ['er','est'])if(term.endsWith(suffix)){const stem=term.slice(0,-suffix.length);candidates.push(stem,stem+'e');if(/([a-z])\1$/.test(stem))candidates.push(stem.slice(0,-1))}
for(const base of candidates)if(entries[base])return {term,base,meanings:entries[base],phrase:base.includes(' '),related:true};
return null;
}
const verbsByForm=new Map();
for(const line of `be|was / were|been|ser / estar
become|became|become|convertirse
begin|began|begun|empezar
break|broke|broken|romper
bring|brought|brought|traer
build|built|built|construir
buy|bought|bought|comprar
catch|caught|caught|atrapar
choose|chose|chosen|elegir
come|came|come|venir
cost|cost|cost|costar
cut|cut|cut|cortar
do|did|done|hacer
draw|drew|drawn|dibujar
drink|drank|drunk|beber
drive|drove|driven|conducir
eat|ate|eaten|comer
fall|fell|fallen|caer
feel|felt|felt|sentir
find|found|found|encontrar
fly|flew|flown|volar
forget|forgot|forgotten|olvidar
get|got|got / gotten|obtener / conseguir
give|gave|given|dar
go|went|gone|ir
grow|grew|grown|crecer
have|had|had|tener / haber
hear|heard|heard|oír
hold|held|held|sostener
hurt|hurt|hurt|doler / lastimar
keep|kept|kept|guardar / mantener
know|knew|known|saber / conocer
leave|left|left|irse / dejar
lend|lent|lent|prestar
let|let|let|dejar / permitir
lie|lay|lain|acostarse / estar recostado
lay|laid|laid|poner / colocar
lose|lost|lost|perder
make|made|made|hacer / fabricar
mean|meant|meant|significar
meet|met|met|conocer / reunirse
pay|paid|paid|pagar
put|put|put|poner
read|read|read|leer
ride|rode|ridden|andar / montar
ring|rang|rung|sonar / llamar por teléfono
run|ran|run|correr
say|said|said|decir
see|saw|seen|ver
sell|sold|sold|vender
send|sent|sent|enviar
set|set|set|fijar / configurar
show|showed|shown|mostrar
shut|shut|shut|cerrar
sit|sat|sat|sentarse
sleep|slept|slept|dormir
speak|spoke|spoken|hablar
spend|spent|spent|gastar / pasar tiempo
stand|stood|stood|estar de pie
swim|swam|swum|nadar
take|took|taken|tomar / llevar
teach|taught|taught|enseñar
tell|told|told|decir / contar
think|thought|thought|pensar
throw|threw|thrown|tirar / lanzar
understand|understood|understood|entender
wake|woke|woken|despertarse
wear|wore|worn|llevar puesto
win|won|won|ganar
write|wrote|written|escribir
ask|asked|asked|preguntar / pedir
call|called|called|llamar
check|checked|checked|revisar / verificar
help|helped|helped|ayudar
need|needed|needed|necesitar
open|opened|opened|abrir
receive|received|received|recibir
start|started|started|empezar
use|used|used|usar
work|worked|worked|trabajar`.split('\n')){
 const [base,past,participle,meaning]=line.split('|');
 const verb={base,past,participle,meaning};
 for(const form of new Set([base,...past.split(' / '),...participle.split(' / ')])){
  const matches=verbsByForm.get(form)||[];
  matches.push(verb);
  verbsByForm.set(form,matches);
 }
}
const verbForms=surface=>verbsByForm.get(normalize(surface))||[];
window.klevyLexicon={entries,lookup,normalize,verbForms};
})();

(()=>{
if(window.klevyWordHelp)return;
const root=document.querySelector('#app'),lex=window.klevyLexicon;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
state.preferences.wordHelp=state.preferences.wordHelp!==false;
let pinned=false,anchor=null,hoverTimer=null,hideTimer=null,queued=false,lastFocus=null;
const panel=document.createElement('section');panel.id='kv-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-label','Ayuda de vocabulario');document.body.appendChild(panel);
const launcher=document.createElement('button');launcher.id='kv-launch';launcher.type='button';launcher.textContent='📖 Diccionario';launcher.setAttribute('aria-controls','kv-panel');launcher.setAttribute('aria-expanded','false');document.body.appendChild(launcher);
const style=document.createElement('style');style.textContent=`body{padding-bottom:75px}.kv-word{cursor:help;border-radius:3px;text-decoration:underline dotted transparent;text-underline-offset:3px;user-select:text}.kv-word:hover,.kv-word:focus-visible{background:#e2ecd8;text-decoration-color:#6e8d58;outline:2px solid #a9bf98;outline-offset:1px}#kv-launch{position:fixed;right:18px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:1000;background:#205b48;color:white;border:1px solid #174934;box-shadow:0 3px 16px #173e3224;min-height:44px;padding:11px 16px;font-size:14px}#kv-panel{position:fixed;right:18px;bottom:calc(76px + env(safe-area-inset-bottom));width:365px;max-width:calc(100vw - 24px);max-height:65vh;overflow:auto;z-index:1001;background:#fffef9;color:#203d34;border:1px solid #c7d7bf;border-radius:16px;padding:18px;box-shadow:0 8px 35px #183e3233;font-size:15px}#kv-panel[hidden]{display:none}.kv-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.kv-heading h2{font-size:20px;margin:0}.kv-close{font-size:22px;border:0;background:none;min-width:42px;min-height:42px;padding:3px}.kv-small{font-size:12px;color:#657761;line-height:1.65}.kv-meaning{line-height:1.7;padding:12px;background:#eef4e7;border-radius:10px}.kv-meaning strong{font-size:19px}.kv-meaning ul{padding-left:18px;margin-bottom:0}.kv-search{display:grid;grid-template-columns:1fr auto;gap:8px;margin:14px 0}.kv-search input{min-width:0;font:inherit;font-size:16px;padding:10px;border:1px solid #bbcbb2;border-radius:8px;background:white;color:#203d34}.kv-search button{padding:10px}.kv-actions{display:flex;gap:8px;flex-wrap:wrap;margin:13px 0}.kv-actions button{font-size:13px;padding:10px}.kv-actions a{font-size:13px;color:#205b48;align-self:center;line-height:1.6}.kv-toggle{display:flex;gap:9px;align-items:center;font-size:13px;line-height:1.5}.kv-toggle input{width:18px;height:18px}.kv-chip{padding:7px 10px;font-size:14px;margin:4px 3px;background:#f0f4e9}.kv-option-row{display:grid;grid-template-columns:minmax(0,1fr) 40px;gap:8px;align-items:stretch}.kv-option-row>[data-answer],.kv-option-row>[data-check]{width:100%}.kv-option-help{padding:6px;font-size:17px;background:#f0f4e9;min-height:44px;min-width:40px}.kv-hint{font-size:12px;color:#617959;line-height:1.6;margin:10px 0 14px}@media(max-width:600px){#kv-panel{left:12px;right:12px;width:auto;max-height:62vh}#kv-launch{right:12px}.kv-option-row{grid-template-columns:minmax(0,1fr) 38px;gap:6px}}`;
document.head.appendChild(style);
function clearTimers(){clearTimeout(hoverTimer);clearTimeout(hideTimer)}
function close(){clearTimers();panel.hidden=true;launcher.setAttribute('aria-expanded','false');if(anchor?.isConnected)anchor.setAttribute('aria-expanded','false');if(panel.contains(document.activeElement))lastFocus?.isConnected&&lastFocus.focus();anchor=null;pinned=false}
function shell(){
panel.innerHTML=`<div class="kv-heading"><h2>Diccionario</h2><button type="button" class="kv-close" id="kv-close" aria-label="Cerrar diccionario">×</button></div><form id="kv-search-form" class="kv-search"><input id="kv-search" aria-label="Palabra o expresión en inglés" maxlength="80" placeholder="Palabra o expresión en inglés" autocomplete="off" autocapitalize="none" spellcheck="false"><button type="submit">Buscar</button></form><div id="kv-group"></div><div id="kv-result" aria-live="polite"><p class="kv-small">Pasá el mouse o tocá una palabra en inglés de los enunciados, textos o ejemplos. En las opciones de respuesta, usá el botón ? para consultar sin responder.</p></div><label class="kv-toggle"><input type="checkbox" id="kv-enabled" ${state.preferences.wordHelp?'checked':''}>Activar palabras interactivas</label><p class="kv-small">Los significados son orientativos: elegí el que encaje en la frase. Las expresiones como “look after” pueden tener un sentido distinto de cada palabra por separado.</p>`;
document.querySelector('#kv-close').onclick=close;
document.querySelector('#kv-search-form').onsubmit=e=>{e.preventDefault();pinned=true;showResult(document.querySelector('#kv-search').value,false)};
document.querySelector('#kv-enabled').onchange=e=>{state.preferences.wordHelp=e.target.checked;save();scan()};
}
function open(source=null,pin=true){
clearTimers();if(panel.hidden){lastFocus=document.activeElement;shell()}
if(anchor&&anchor!==source&&anchor.isConnected)anchor.setAttribute('aria-expanded','false');
anchor=source;pinned=pin;panel.hidden=false;launcher.setAttribute('aria-expanded','true');source?.setAttribute('aria-expanded','true');
}
function say(term){
if(!('speechSynthesis'in window))return;
if(document.querySelector('#prod-stop-record')?.disabled===false){document.querySelector('#kv-pron-status').textContent='Terminá la grabación antes de reproducir la palabra.';return}
stopVoice();const u=new SpeechSynthesisUtterance(term);u.lang='en-GB';u.rate=.8;const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.voiceURI===state.preferences.practiceVoice)||voices.find(v=>/^en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang));if(voice){u.voice=voice;u.lang=voice.lang}u.onerror=()=>{const el=document.querySelector('#kv-pron-status');if(el)el.textContent='La voz no está disponible. Podés consultar el significado igualmente.'};window.speechSynthesis.speak(u);
}
const verbExamples=new Map(Object.entries({
 "write": [
  "I write a short report every Friday.",
  "Escribo un informe breve todos los viernes."
 ],
 "wrote": [
  "I wrote the report yesterday.",
  "Escribí el informe ayer."
 ],
 "written": [
  "I’ve already written the report.",
  "Ya escribí el informe."
 ],
 "go": [
  "I go to work by bus.",
  "Voy al trabajo en colectivo."
 ],
 "went": [
  "I went to the office yesterday.",
  "Fui a la oficina ayer."
 ],
 "gone": [
  "She’s gone home for the day.",
  "Ya se fue a casa por hoy."
 ],
 "take": [
  "I take notes during meetings.",
  "Tomo notas durante las reuniones."
 ],
 "took": [
  "I took notes during the meeting.",
  "Tomé notas durante la reunión."
 ],
 "taken": [
  "I’ve taken notes on the main points.",
  "Tomé notas sobre los puntos principales."
 ],
 "see": [
  "I see the same customers every week.",
  "Veo a los mismos clientes cada semana."
 ],
 "saw": [
  "I saw your message this morning.",
  "Vi tu mensaje esta mañana."
 ],
 "seen": [
  "Have you seen my message?",
  "¿Viste mi mensaje?"
 ],
 "do": [
  "I do the filing on Fridays.",
  "Archivo los documentos los viernes."
 ],
 "did": [
  "I did the filing yesterday.",
  "Archivé los documentos ayer."
 ],
 "done": [
  "I’ve done everything on the list.",
  "Ya hice todo lo de la lista."
 ],
 "send": [
  "I send the weekly update on Mondays.",
  "Envío la actualización semanal los lunes."
 ],
 "sent": [
  "I sent the document yesterday.",
  "Envié el documento ayer."
 ],
 "make": [
  "I make a list before each meeting.",
  "Hago una lista antes de cada reunión."
 ],
 "made": [
  "We’ve made a decision.",
  "Ya tomamos una decisión."
 ],
 "speak": [
  "I speak English at work.",
  "Hablo inglés en el trabajo."
 ],
 "spoke": [
  "I spoke to the team yesterday.",
  "Hablé con el equipo ayer."
 ],
 "spoken": [
  "I’ve already spoken to the team.",
  "Ya hablé con el equipo."
 ],
 "read": [
  "I’ve read the document.",
  "Ya leí el documento."
 ]
}));
const connectorExamples=new Map(Object.entries({
 "though": [
  [
   "Aunque",
   "Though I was tired, I finished the report.",
   "Aunque estaba cansado, terminé el informe."
  ],
  [
   "Al final de la oración",
   "It was a long meeting. It was useful, though.",
   "Fue una reunión larga. Eso sí, fue útil."
  ]
 ],
 "although": [
  [
   "Aunque",
   "Although we were busy, we replied the same day.",
   "Aunque estábamos ocupados, respondimos ese mismo día."
  ]
 ],
 "even though": [
  [
   "Aunque",
   "Even though it was late, she called me back.",
   "Aunque era tarde, me devolvió la llamada."
  ]
 ],
 "however": [
  [
   "Sin embargo",
   "I sent the form. However, I haven’t received a reply yet.",
   "Envié el formulario. Sin embargo, todavía no recibí respuesta."
  ]
 ],
 "therefore": [
  [
   "Por lo tanto",
   "The office is closed today. Therefore, we’ll send the documents tomorrow.",
   "La oficina está cerrada hoy. Por lo tanto, enviaremos los documentos mañana."
  ]
 ],
 "whereas": [
  [
   "Mientras que",
   "I work in the office, whereas my colleague works from home.",
   "Yo trabajo en la oficina, mientras que mi compañero trabaja desde casa."
  ]
 ],
 "despite": [
  [
   "A pesar de",
   "Despite the delay, we finished on time.",
   "A pesar de la demora, terminamos a tiempo."
  ]
 ],
 "in spite of": [
  [
   "A pesar de",
   "In spite of the rain, the event went ahead.",
   "A pesar de la lluvia, el evento se realizó."
  ]
 ],
 "unless": [
  [
   "A menos que",
   "I’ll send the report today unless you need to make changes.",
   "Enviaré el informe hoy, a menos que necesites hacer cambios."
  ]
 ]
}));
function showResult(surface,contextual=true){
const term=lex.normalize(String(surface).slice(0,80));const box=document.querySelector('#kv-result');if(!term){box.innerHTML='<p class="kv-small">Escribí una palabra o expresión en inglés.</p>';return}
const personal=window.klevyVocabulary?.lookup(surface);
const verbs=lex.verbForms(term);
const example=verbs.length?verbExamples.get(term):null;
const usageExamples=connectorExamples.get(term)||[];
const usageHTML=usageExamples.map(([label,en,es])=>`<p><b>${esc(label)}</b><br><span lang="en">${esc(en)}</span><br><span lang="es" class="kv-small">${esc(es)}</span></p>`).join('');
const exampleHTML=example?`<p><b>Ejemplo</b><br><span lang="en">${esc(example[0])}</span><br><span lang="es" class="kv-small">${esc(example[1])}</span></p>`:'';
const found=personal||lex.lookup(term)||(usageExamples.length?{meanings:[usageExamples[0][0].toLowerCase()]}:null)||(verbs.length?{meanings:[...new Set(verbs.map(verb=>verb.meaning))]}:null);
const forms=verbs.map(verb=>`<p class="kv-small"><strong lang="en">${esc(verb.base)}</strong> · ${esc(verb.meaning)}<br>Infinitivo: <span lang="en">${esc(verb.base)}</span><br>Pasado simple: <span lang="en">${esc(verb.past)}</span><br>Participio: <span lang="en">${esc(verb.participle)}</span>${verb.base==='read'?'<br>Pronunciación: /riːd/ en presente y /red/ en pasado y participio.':''}</p>`).join('');
const url='https://dictionary.cambridge.org/es/buscar/english-thesaurus/direct/?q='+encodeURIComponent(term);
box.innerHTML=`<div class="kv-meaning"><strong lang="en">${esc(surface.slice(0,80))}</strong>${found?`${found.related?`<p class="kv-small">Forma relacionada con <b lang="en">${esc(found.base)}</b>.</p>`:''}${found.phrase?'<p class="kv-small">Expresión completa</p>':''}${personal?'<p class="kv-small">De tu planilla de vocabulario</p>':''}<ul>${found.meanings.slice(0,3).map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${personal?.example?`<p lang="en">${esc(personal.example)}</p>`:''}`:'<p>Esta palabra todavía no tiene una entrada en el diccionario incluido. También podría ser un nombre propio.</p>'}${forms}${exampleHTML}${usageHTML}</div><div class="kv-actions">${'speechSynthesis'in window?'<button type="button" id="kv-pronounce">♫ Escuchar</button>':''}${!found?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Buscar en Cambridge Thesaurus ↗</a>`:''}</div><p id="kv-pron-status" class="kv-small" aria-live="polite"></p>${!found?'<p class="kv-small">La consulta externa abre otra pestaña y envía solo el término que elegiste. No es una consulta automática.</p>':''}`;
if(document.querySelector('#kv-pronounce'))document.querySelector('#kv-pronounce').onclick=()=>say(term);
if(window.klevyContext){
const contextEl=contextual&&anchor?.closest('[data-context-sentence]')||(contextual&&anchor?.closest('[lang="en"],.ep-q'));
const detail={term:surface.slice(0,80),meaning:found?found.meanings.slice(0,3).join('; '):'',sentence:contextEl?.textContent?.slice(0,800)||(contextual&&anchor?.closest('.kv-option-row')?.querySelector('[data-answer],[data-check]')?'Opción consultada (puede ser incorrecta): '+anchor.closest('.kv-option-row').querySelector('[data-answer],[data-check]').textContent:''),materialId:contextEl?.dataset?.contextMaterial||''};
window.dispatchEvent(new CustomEvent('klevy:word-consulted',{detail}));
const button=document.createElement('button');button.type='button';button.id='kv-save-expression';button.textContent='Guardar en mi cuaderno';box.querySelector('.kv-actions').append(button);
button.onclick=()=>{window.dispatchEvent(new CustomEvent('klevy:save-expression',{detail}));button.textContent='Guardada ✓';button.disabled=true};
}

}
function showTerm(el,pin=true){open(el,pin);document.querySelector('#kv-group').innerHTML='';document.querySelector('#kv-search').value=el.dataset.kvTerm;showResult(el.dataset.kvSurface||el.textContent)}
function tokenize(text){
const matches=[...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g)],result=[];
for(let i=0;i<matches.length;i++){
const m=matches[i];let last=i;
for(let n=Math.min(5,matches.length-i);n>=2;n--){const end=matches[i+n-1],phrase=text.slice(m.index,end.index+end[0].length);if(lex.entries[lex.normalize(phrase)]&&/^[-A-Za-z’'\s]+$/.test(phrase)){last=i+n-1;break}}
const end=matches[last];result.push({start:m.index,end:end.index+end[0].length,text:text.slice(m.index,end.index+end[0].length)});i=last;
}
return result;
}
function optionWords(button,source){
open(source,true);document.querySelector('#kv-search').value='';
const label=button.textContent.replace(/^[A-C]\.\s*/,'');
const tokens=tokenize(label),seen=new Set(),words=tokens.filter(x=>{const key=lex.normalize(x.text);if(seen.has(key))return false;seen.add(key);return true});
document.querySelector('#kv-group').innerHTML=`<p class="kv-small">Elegí una palabra de esta opción. Esto no marca ninguna respuesta.</p><div>${words.map((w,i)=>`<button type="button" class="kv-chip" data-kv-chip="${i}">${esc(w.text)}</button>`).join('')}</div>`;
document.querySelector('#kv-result').innerHTML='<p class="kv-small">Tocá una palabra para ver su significado.</p>';
panel.querySelectorAll('[data-kv-chip]').forEach(b=>b.onclick=()=>{const word=words[Number(b.dataset.kvChip)].text;document.querySelector('#kv-search').value=word;showResult(word)});
}
const skip='button,a,input,textarea,select,summary,script,style,.kv-word,[contenteditable="true"],.kv-hint';
function annotate(target){
target.dataset.kvBlock='1';
const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT,{acceptNode(node){
if(!node.textContent.trim()||node.parentElement.closest(skip))return NodeFilter.FILTER_REJECT;
if(/^[^:]{1,35}:\s*$/.test(node.textContent)&&node.parentElement.tagName==='B')return NodeFilter.FILTER_REJECT;
return NodeFilter.FILTER_ACCEPT;
}});
const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
for(const node of nodes){
let from=0,to=node.textContent.length;const text=node.textContent;
if(target.matches('.ep-q')){
const quoted=/^¿Qué significa «([^»]+)»\?/.exec(text);
if(quoted){from=text.indexOf('«')+1;to=text.indexOf('»')}
else if(/^(Elegí|Completá)/.test(text)&&text.includes(':'))from=text.lastIndexOf(':')+1;
else if(/^(Escuchá|¿|Elegí|Completá)/.test(text))continue;
}
const relevant=text.slice(from,to),tokens=tokenize(relevant);if(!tokens.length)continue;
const frag=document.createDocumentFragment();if(from)frag.appendChild(document.createTextNode(text.slice(0,from)));
let position=0;
for(const token of tokens){if(token.start>position)frag.appendChild(document.createTextNode(relevant.slice(position,token.start)));const span=document.createElement('span');span.className='kv-word';span.textContent=token.text;span.dataset.kvTerm=lex.normalize(token.text);span.dataset.kvSurface=token.text;span.setAttribute('role','button');span.setAttribute('aria-label',`Consultar significado de ${token.text}`);span.setAttribute('aria-controls','kv-panel');span.tabIndex=-1;frag.appendChild(span);position=token.end}
frag.appendChild(document.createTextNode(relevant.slice(position)));if(to<text.length)frag.appendChild(document.createTextNode(text.slice(to)));node.replaceWith(frag);
}
const spans=[...target.querySelectorAll('.kv-word')];if(spans.length&&!spans.some(x=>x.tabIndex===0))spans[0].tabIndex=0;
}
function scan(){
observer.disconnect();
try{
if(!state.preferences.wordHelp){
root.querySelectorAll('.kv-word').forEach(el=>el.replaceWith(document.createTextNode(el.textContent)));
root.querySelectorAll('.kv-option-row').forEach(row=>{const button=row.querySelector('[data-answer],[data-check]');if(button)row.replaceWith(button)});
root.querySelector('#kv-help-hint')?.remove();return;
}
const targets=[...root.querySelectorAll('[lang="en"],.ep-q'),...Array.from(root.querySelectorAll('.study-check'),el=>el.previousElementSibling)].filter(el=>el&&el.tagName!=='INPUT').filter(el=>!el.closest('button,a,input,textarea,select,summary,script,style,[contenteditable="true"]'));
for(const target of targets)annotate(target);
const question=typeof session!=='undefined'&&session?data[session.level]?.[session.type]?.[session.ids?.[session.index]]:null;
const spanishOptions=question&&(/¿Qué significa|significado en español/.test(question[0]));
if(!spanishOptions)root.querySelectorAll('.options [data-answer],.study-check [data-check]').forEach(button=>{
if(button.parentElement.classList.contains('kv-option-row'))return;
const row=document.createElement('div');row.className='kv-option-row';button.before(row);row.appendChild(button);
const help=document.createElement('button');help.type='button';help.className='kv-option-help';help.textContent='?';help.setAttribute('aria-label',`Consultar vocabulario de la opción ${String.fromCharCode(65+Number(button.dataset.answer??button.dataset.check))}`);help.onclick=e=>{e.preventDefault();e.stopPropagation();optionWords(button,help)};row.appendChild(help);
});
if(targets.length&&!root.querySelector('#kv-help-hint')){const hint=document.createElement('p');hint.id='kv-help-hint';hint.className='kv-hint';hint.textContent='Pasá el mouse o tocá una palabra en inglés para consultar su significado. En las opciones, usá ?.';root.prepend(hint)}
}finally{observer.observe(root,{childList:true,subtree:true})}
}
const observer=new MutationObserver(()=>{
if(anchor&&!anchor.isConnected)close();
if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;scan()})}
});
root.addEventListener('pointerover',e=>{const el=e.target.closest('.kv-word');if(!el||e.pointerType!=='mouse')return;clearTimers();hoverTimer=setTimeout(()=>showTerm(el,false),250)});
root.addEventListener('pointerout',e=>{if(!e.target.closest('.kv-word')||pinned)return;clearTimeout(hoverTimer);hideTimer=setTimeout(()=>{if(!panel.matches(':hover')&&!panel.contains(document.activeElement))close()},650)});
root.addEventListener('click',e=>{const el=e.target.closest('.kv-word');if(el){e.preventDefault();e.stopPropagation();showTerm(el,true)}});
root.addEventListener('keydown',e=>{
const el=e.target.closest('.kv-word');if(!el)return;
if(e.key==='Enter'||e.key===' '){e.preventDefault();showTerm(el,true)}
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
e.preventDefault();const block=el.closest('[data-kv-block]'),words=[...block.querySelectorAll('.kv-word')],i=words.indexOf(el),next=words[i+(e.key==='ArrowRight'?1:-1)];if(next){el.tabIndex=-1;next.tabIndex=0;next.focus();showTerm(next,true)}
}
});
panel.addEventListener('pointerenter',()=>clearTimeout(hideTimer));
panel.addEventListener('pointerleave',()=>{if(!pinned)hideTimer=setTimeout(close,650)});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&e.target!==launcher&&!e.target.closest('.kv-word,.kv-option-help'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close()}});
launcher.onclick=()=>{if(!panel.hidden){close();return}open(launcher,true);document.querySelector('#kv-search').focus()};
window.klevyWordHelp={lookup:lex.lookup,scan,close,tokenize};
scan();
})();

