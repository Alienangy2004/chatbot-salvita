// ============================================================================
// src/services/mlClassifier.js
// Motor TF-IDF + Similitud Coseno + Distancia Levenshtein + Árbol D1-D15 + 20 Q&A
// ============================================================================

export const ML_INTENTS_DATASET = [
  {
    "intent": "Saludo_Amigable",
    "opcionMenu": "Social",
    "descripcion": "Saludos cordiales como buenos días, buenas tardes, buenas noches, hola, qué onda",
    "samples": [
      "hola",
      "hola salvita",
      "buenos dias",
      "buenas tardes",
      "buenas noches",
      "que onda",
      "que tal",
      "hey hola",
      "saludos salvita",
      "hola buen dia"
    ],
    "response": "¡Hola, qué gusto saludarte! 🦅✨ Espero que estés teniendo un excelente día en el **ITGAM (Instituto Tecnológico de Gustavo A. Madero)**. Soy **Salvita**, tu compañero y asistente virtual. Conmigo puedes platicar, consultar qué eventos están **en vivo hoy**, cuáles se harán **esta semana (próximos 7 días)**, ubicar tu salón en el **croquis aéreo** o revisar cómo liberar tus créditos.",
    "followUpQ": "¿Te gustaría que te cuente qué eventos tenemos para esta semana (del 15 al 22 de octubre) o prefieres ver el menú general?",
    "followUpA": "¡Súper! Esta semana (límite de 7 días) tenemos la **Evaluación 2 Regional del ENECB el 21 de octubre (#126)**, el **Curso de Inducción de Servicio Social el 22 de octubre (#127)** y la **Ceremonia de Titulación el 22 de octubre (#128)**."
  },
  {
    "intent": "Identidad_Personalidad",
    "opcionMenu": "Social",
    "descripcion": "Preguntas sobre qué eres, quién eres, cómo te llamas, quién te creó o tu propósito",
    "samples": [
      "que eres",
      "quien eres",
      "como te llamas",
      "eres un robot o una persona",
      "quien te creo",
      "para que sirves",
      "cual es tu funcion",
      "hablame de ti salvita",
      "por que te llamas salvita"
    ],
    "response": "¡Me encanta que me preguntes! 🤖🦅 Soy **Salvita**, el asistente virtual inteligente con corazón tecnológico del **ITGAM (Instituto Tecnológico de Gustavo A. Madero)**. Fui entrenado con **Machine Learning (TF-IDF, Naive Bayes y corrección ortográfica Levenshtein)** para orientar a toda nuestra comunidad estudiantil sobre eventos académicos, deportivos, culturales, el calendario oficial `CAL_AGO-DIC26.pdf` y la ubicación aérea de nuestros edificios.",
    "followUpQ": "¿Quieres escuchar mi voz activando el botón '🔊 Voz' arriba o deseas conocer un dato curioso del ITGAM?",
    "followUpA": "¡Dato curioso! 🦅 El ITGAM celebró su **17° Aniversario el 2 de septiembre de 2026 (#112)** y del 28 de septiembre al 1 de octubre fue **Sede Oficial Regional de InnovaTecNM y HackaTecNM 2026 (Región 5)**."
  },
  {
    "intent": "Estado_Animo_Charla",
    "opcionMenu": "Social",
    "descripcion": "Preguntas de cortesía como cómo estás, cómo te sientes, qué haces, cuéntame un chiste",
    "samples": [
      "como estas",
      "como te va",
      "como te sientes hoy",
      "que haces",
      "que cuentas",
      "cuentame un chiste",
      "dato curioso del itgam",
      "estoy aburrido",
      "estoy estresado por la escuela"
    ],
    "response": "¡Estoy al 100% de batería y con toda la actitud tecnológica! ⚡🦉 Justo estaba revisando el calendario del ITGAM para que ningún estudiante se pierda sus créditos complementarios ni los festivales de este semestre (¡ya viene el Recital de Calaveritas el 29 de octubre y el Festival de Día de Muertos el 30 de octubre! 🎃💀).",
    "followUpQ": "¿Quieres que te recomiende algún taller cultural o deportivo para desestresarte después de clases?",
    "followUpA": "¡Te recomiendo muchísimo los talleres de **Pintura, Serigrafía, Teatro, Danza Urbana, Salsa, Ajedrez o Básquetbol**! Todos son gratuitos y además te liberan 1 crédito complementario."
  },
  {
    "intent": "Pagina_Web_Escuela",
    "opcionMenu": "6",
    "descripcion": "Página web oficial del ITGAM - Instituto Tecnológico de Gustavo A. Madero",
    "samples": [
      "cual es la pagina web de la escuela",
      "pagina oficial del itgam",
      "sitio web instituto tecnologico de gustavo a madero",
      "link de la pagina del itgam",
      "donde veo la web oficial de la escuela"
    ],
    "response": "La página web oficial de nuestra escuela (**ITGAM - Instituto Tecnológico de Gustavo A. Madero**) es **[https://www.gamadero.tecnm.mx/](https://www.gamadero.tecnm.mx/)** 🌐 y nuestro perfil oficial de Facebook es **[Facebook Oficial ITGAM](https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr)** 📘. También puedes abrir ambos con los botones de la esquina superior derecha.",
    "followUpQ": "¿Deseas consultar también el Calendario Escolar Oficial `CAL_AGO-DIC26.pdf`?",
    "followUpA": "¡Claro! He abierto la sección del Calendario Oficial para que puedas verlo o descargarlo."
  },
  {
    "intent": "Proximos_Una_Semana",
    "opcionMenu": "1",
    "descripcion": "Próximos eventos con límite de una semana (7 días: del 15 al 22 de octubre de 2026)",
    "samples": [
      "que eventos hay esta semana",
      "proximos eventos de la semana",
      "que eventos se van a hacer en los proximos 7 dias",
      "eventos cercanos de esta semana",
      "cual es el proximo evento"
    ],
    "response": "Tomando en cuenta el **límite de 1 semana (del 15 al 22 de octubre de 2026)**, estos son los **3 próximos eventos oficiales** en el ITGAM:\n• **21 de octubre de 2026 (En 6 días)**: Aplicación de la Evaluación 2 por regiones del ENECB 2026 (#126) en el Centro de Cómputo.\n• **22 de octubre de 2026 (En 7 días)**: Curso de Inducción de Servicio Social (#127) en el Auditorio Principal.\n• **22 de octubre de 2026 (En 7 días)**: Ceremonia Solemne de Titulación (#128) en el Auditorio Principal.",
    "followUpQ": "¿Deseas ir al apartado de '⏳ Próximos (1 Semana)' para ver sus tarjetas a detalle?",
    "followUpA": "¡Listo! Te he llevado al apartado de Próximos Eventos de esta semana."
  },
  {
    "intent": "Eventos_En_Vivo_Ahora",
    "opcionMenu": "1",
    "descripcion": "Eventos que están sucediendo en vivo hoy y transmisión en Facebook Live",
    "samples": [
      "que evento esta sucediendo en vivo",
      "hay algun evento en vivo hoy",
      "ver transmision en vivo del evento",
      "facebook live del itgam",
      "que actividades hay hoy 15 de octubre"
    ],
    "response": "🔴 **¡En vivo hoy (15 de octubre de 2026)!** Actualmente están en curso:\n• **Actividad #122**: Promoción, difusión de la oferta educativa y entrega de fichas para el periodo enero–junio 2027.\n• **Actividad #114**: Sesiones de hoy de los Talleres de Actividades Complementarias en Canchas, Explanada y Edificio 2.\nAdemás, en la pestaña **'📅 2. Eventos y En Vivo'** integré el **Reproductor de Transmisión en Vivo de Facebook Live del ITGAM**.",
    "followUpQ": "¿Quieres que abra ahora mismo la sección de Transmisión en Vivo?",
    "followUpA": "¡Abierto! Aquí puedes ver el reproductor de Facebook Live del ITGAM y los eventos en curso."
  },
  {
    "intent": "Eventos_Programados_Futuro",
    "opcionMenu": "1",
    "descripcion": "Eventos que solo están programados pero aún no se han hecho por su fecha",
    "samples": [
      "eventos programados que no se han hecho",
      "que eventos estan programados para noviembre y diciembre",
      "eventos futuros del calendario",
      "cuando es el festival de dia de muertos y el congreso internacional"
    ],
    "response": "Los **eventos programados que aún no se han realizado por su fecha** (posteriores a esta semana, del **24 de octubre de 2026 al 6 de enero de 2027**) incluyen **39 actividades oficiales**, entre ellas:\n• **24 oct**: Inicio de 2do. módulo de Contador Público (#129)\n• **29 y 30 oct**: Recital de Calaveritas Literarias (#131) y Festival de Día de Muertos (#132)\n• **04 al 06 nov**: Inducción (#136) y Taller de Reporte Preliminar de Residencias (#137)\n• **11 al 13 nov**: 2do. Congreso Internacional del ITGAM (#139)\n• **19 y 20 nov**: Día Nacional del Libro (#142) y Ceremonia de la Revolución Mexicana (#144)\n• **30 nov al 04 dic**: InnovaTecNM Etapa Nacional (#148/#151) y Festival Navideño (#153).",
    "followUpQ": "¿Deseas abrir el apartado de '🗓️ 3. Solo Programados' para explorarlos todos?",
    "followUpA": "¡Listo! Aquí tienes todos los eventos programados a futuro."
  },
  {
    "intent": "Eventos_Reales_Pasados",
    "opcionMenu": "1",
    "descripcion": "Eventos reales que ya sucedieron de julio/agosto hasta el 14 de octubre de 2026",
    "samples": [
      "que eventos ya pasaron en el itgam",
      "eventos que ya sucedieron",
      "hackatec regional sede itgam innovatecnm 2026",
      "cuando fue sede el itgam del hackatec regional",
      "17 aniversario del itgam encuentro de egresados alfabetizatec cultura de paz"
    ],
    "response": "En el apartado de **'✅ 4. Eventos que Ya Sucedieron'** (de julio y agosto hasta el 14 de octubre de 2026) tenemos registrados **44 eventos oficiales concluidos**, destacando:\n• **24 y 25 ago**: Inicio de cursos (#107) y Ceremonia de Inauguración (#110)\n• **02 sep**: Ceremonia del 17vo. Aniversario del ITGAM (#112)\n• **15 sep**: Ceremonia Cívica de la Independencia (#115)\n• **28 sep al 01 oct**: **Etapa Regional de InnovaTecNM 2026 y HackaTecNM (Región 5) con Sede en el ITGAM** (#119 y #123)\n• **08 oct**: Conferencia 'Cultura de Paz y No Violencia' (Facebook ITGAM)\n• **10 oct**: 10° Encuentro de Egresados (#125)\n• **12 al 14 oct**: Jornada 'AlfabetizaTec' y Prerregistro de Inglés C.L.E.",
    "followUpQ": "¿Deseas ver el listado completo de eventos que ya sucedieron?",
    "followUpA": "¡Claro! Te muestro el historial completo en la pestaña de Eventos."
  },
  {
    "intent": "Consultar_General",
    "opcionMenu": "1",
    "descripcion": "Información general del calendario escolar CAL_AGO-DIC26.pdf",
    "samples": [
      "que eventos hay en la escuela",
      "informacion general de eventos del itgam",
      "calendario general de eventos de este mes",
      "ver el calendario oficial en pdf cal ago dic26"
    ],
    "response": "En el ITGAM contamos con el **Calendario Escolar Oficial Agosto–Diciembre 2026 (`CAL_AGO-DIC26.pdf`)** dividido en 4 apartados claros: **1) Próximos (límite de 1 semana)**, **2) En Vivo Hoy**, **3) Programados a futuro** y **4) Eventos que ya sucedieron**.",
    "followUpQ": "¿Deseas abrir el Calendario Oficial en PDF (`CAL_AGO-DIC26.pdf`) para verlo o descargarlo?",
    "followUpA": "¡Listo! Te he llevado al apartado del Calendario Oficial en PDF."
  },
  {
    "intent": "Consultar_Hackatec",
    "opcionMenu": "1",
    "descripcion": "Información de HackaTec e InnovaTecNM 2026",
    "samples": [
      "de que trata el hackatec",
      "cuando se llevara a cabo el hackatec de este semestre",
      "cuando es el hackathon del itgam",
      "hasta que fecha tengo para registrar a mi equipo en el hackathon",
      "cuantos integrantes por equipo en el hackatec"
    ],
    "response": "El HackaTecNM / InnovaTecNM es nuestro desafío tecnológico institucional enfocado en resolver problemáticas reales mediante software, hardware e IA. 🤖 Del **28 de septiembre al 1 de octubre de 2026** el ITGAM fue **Sede Oficial de la Etapa Regional (Región 5)** (#119 y #123), y del **30 de noviembre al 4 de diciembre de 2026** se celebra la **Etapa Nacional de InnovaTecNM 2026** (#148 y #151). Los equipos se conforman de 3 a 5 estudiantes.",
    "followUpQ": "¿Te gustaría conocer los criterios de evaluación del jurado?",
    "followUpA": "El jurado evalúa Innovación (30%), Funcionalidad (40%) y Presentación del Pitch (30%)."
  },
  {
    "intent": "Cursos_Complementarias",
    "opcionMenu": "7",
    "descripcion": "Cursos de actividades complementarias, extraescolares e inglés CLE",
    "samples": [
      "que cursos de actividades complementarias hay en el itgam",
      "talleres extraescolares culturales y deportivos",
      "cursos de ingles cle coordinacion de lenguas extranjeras",
      "como libero mis 5 creditos complementarios"
    ],
    "response": "En el ITGAM se imparten 18 cursos y talleres oficiales (iniciados el **7 de septiembre** #114, con cierre el **4 de diciembre** #154 y entrega de liberación de créditos el **11 de diciembre** #160): Culturales (Pintura, Serigrafía, Cartonería, Lettering, Dibujo, Teatro, Danza, Salsa y Música), Deportivos (Fútbol, Básquetbol, Voleibol, Ajedrez), Cívicos (Banda de Guerra y Escolta), Inglés (C.L.E.) y Talleres TI.",
    "followUpQ": "¿Deseas abrir el catálogo completo de los 18 cursos y horarios?",
    "followUpA": "Puedes consultar los 18 talleres en la pestaña '🎓 4. Cursos y Complementarias'."
  },
  {
    "intent": "Requisitos_Oyente",
    "opcionMenu": "2",
    "descripcion": "Requisitos para entrar a pláticas, conferencias y talleres",
    "samples": [
      "que necesito para entrar a la platica",
      "que requisitos piden para inscribirse en los talleres de tecnologia",
      "puedo invitar a un amigo de otra universidad a las conferencias"
    ],
    "response": "Para asistir como oyente a conferencias únicamente requieres tu número de control activo y pre-registro en línea (para talleres de tecnología lleva tu laptop). Los invitados externos pueden ingresar con registro previo e identificación oficial (INE, pasaporte o credencial escolar).",
    "followUpQ": "¿Deseas saber cómo se registra la asistencia?",
    "followUpA": "La asistencia se registra escaneando el código QR proyectado al inicio y al final de cada conferencia."
  },
  {
    "intent": "Requisitos_Deportes",
    "opcionMenu": "2",
    "descripcion": "Requisitos e inscripción para torneos deportivos",
    "samples": [
      "que piden para jugar fut",
      "como me inscribo al torneo de voleibol mixto",
      "requisitos para torneos deportivos futbol basquetbol",
      "donde recojo mi kit deportivo y carrera atletica"
    ],
    "response": "Para inscribirte en torneos deportivos debes descargar la cédula en Actividades Extraescolares (Edificio 2) y presentar: **credencial vigente, seguro facultativo activo, Carta Responsiva y certificado médico del ITGAM**. ⚽🏐",
    "followUpQ": "¿Deseas ver en el croquis aéreo dónde están ubicadas las Canchas?",
    "followUpA": "¡Claro! He abierto el Croquis Aéreo del ITGAM señalando las Canchas."
  },
  {
    "intent": "Horario_Matutino",
    "opcionMenu": "3",
    "descripcion": "Horarios matutinos, vespertinos y de fin de semana",
    "samples": [
      "a que hora son los eventos en la mañana",
      "horarios de conferencias turno matutino y vespertino",
      "los alumnos del turno vespertino tambien pueden entrar a las actividades de la mañana",
      "tienen eventos programados durante los fines de semana",
      "a que hora inicia el registro para la carrera atletica"
    ],
    "response": "Las conferencias matutinas inician a las **10:00 hrs** y las vespertinas a las **16:00 hrs** (abiertas para ambos turnos). El registro de la carrera atlética abre a las **07:00 hrs** en la Explanada, y en sábado hay módulo de Contador Público (#129 el 24 de octubre), Banda de Guerra y Danza Urbana.",
    "followUpQ": "¿Te gustaría consultar todas las fechas en el calendario?",
    "followUpA": "Puedes revisar todas las fechas en la pestaña '📅 2. Eventos y En Vivo'."
  },
  {
    "intent": "Horario_Talleres",
    "opcionMenu": "3",
    "descripcion": "Horarios del taller de Python y talleres de residencias",
    "samples": [
      "a que hora es el taller de python",
      "horario del taller de vision artificial",
      "que pasa si me inscribo a un taller y falto el dia del evento"
    ],
    "response": "El Taller de Visión Artificial con Python se imparte los **miércoles de 12:00 a 15:00 hrs en el Laboratorio de Cómputo 2 (Edificio 1)**, y el Taller de Reporte Preliminar de Residencias el **05 y 06 de noviembre (#137)**. Si faltas o llegas 10 minutos tarde, tu lugar se cede a la lista de espera.",
    "followUpQ": "¿Deseas saber cómo cancelar tu asistencia si no podrás ir?",
    "followUpA": "Entra al portal con tu número de control, ve a 'Mis Eventos' y selecciona 'Cancelar asistencia'."
  },
  {
    "intent": "Consultar_Costos",
    "opcionMenu": "4",
    "descripcion": "Costos de conferencias, congresos y eventos",
    "samples": [
      "cuanto cobran la entrada al congreso",
      "que costo tiene asistir a las conferencias de la semana de ingenieria",
      "tienen costo los eventos o torneos del itgam",
      "es gratis entrar a las platicas"
    ],
    "response": "¡Buenas noticias! 🎉 Todas las conferencias magnas, el **2do. Congreso Internacional del ITGAM (11 al 13 de noviembre)**, los festivales culturales y los torneos internos son **100% gratuitos**.",
    "followUpQ": "¿Deseas confirmar si las constancias tienen algún costo?",
    "followUpA": "La constancia digital oficial emitida por el ITGAM también es 100% gratuita al cumplir el 80% de asistencia."
  },
  {
    "intent": "Costo_Certificacion",
    "opcionMenu": "4",
    "descripcion": "Costos de constancias y certificaciones externas",
    "samples": [
      "tiene costo la constancia del curso",
      "se entrega constancia con valor curricular al terminar las conferencias",
      "como descargo mi constancia en pdf"
    ],
    "response": "La constancia digital oficial con valor curricular emitida por el ITGAM es **completamente gratuita** y se descarga en PDF 5 días después del evento con tu número de control.",
    "followUpQ": "¿Quieres saber qué porcentaje de asistencia necesitas?",
    "followUpA": "Necesitas cubrir al menos el 80% de asistencia escaneando el código QR al inicio y al final."
  },
  {
    "intent": "Ubicacion_Auditorio",
    "opcionMenu": "5",
    "descripcion": "Ubicación de sedes en el croquis aéreo y Google Maps",
    "samples": [
      "donde queda el auditorio",
      "en que parte del campus queda el auditorio principal",
      "donde se realizan los torneos de futbol y basquetbol del itgam",
      "ubicacion de las canchas y centro de computo",
      "ver croquis aereo mapa de la escuela edificios"
    ],
    "response": "En nuestra **Vista Satelital Aérea del ITGAM** (Av. 608 y Av. 412 No. 300) los edificios están identificados así:\n• **EDIFICIO 1 (Arriba Izquierda)**: Aulas, Centro de Cómputo y Vinculación.\n• **EXPLANADA (Abajo Izquierda)**: Explanada Cívica Principal.\n• **CANCHAS (Al Centro)**: Cancha multideportiva.\n• **AUDITORIO (Derecha Superior)**: Planta baja junto a Biblioteca (aforo 250 personas).\n• **EDIFICIO 2 (Derecha Inferior)**: Biblioteca Central, Inglés C.L.E. y Extraescolares.",
    "followUpQ": "¿Deseas que abra el Croquis Aéreo interactivo y Google Maps Satélite?",
    "followUpA": "¡Claro! He abierto la vista aérea satelital con los edificios señalados."
  },
  {
    "intent": "Aforo_Sedes",
    "opcionMenu": "5",
    "descripcion": "Capacidad y aforo del Auditorio Principal",
    "samples": [
      "cuanta gente cabe en el auditorio",
      "cual es el aforo maximo del auditorio principal",
      "cuantas personas caben sentadas en el auditorio"
    ],
    "response": "El Auditorio Principal del ITGAM cuenta con un aforo máximo de **250 personas cómodamente sentadas** y abre puertas 30 minutos antes.",
    "followUpQ": "¿Deseas ver su ubicación en el Croquis Aéreo?",
    "followUpA": "¡Listo! Te muestro el Auditorio en la vista aérea satelital."
  },
  {
    "intent": "Contacto_Correo",
    "opcionMenu": "6",
    "descripcion": "Correos electrónicos y teléfonos oficiales",
    "samples": [
      "donde estan los organizadores",
      "a que correo mando mi registro",
      "cual es el correo de contacto de los organizadores de los eventos",
      "telefono y extension de eventos itgam"
    ],
    "response": "Puedes comunicarte a **eventos@itgam.tecnm.mx**, en Vinculación (Edificio 1, Ventanilla 4) a **vin_gamadero@tecnm.mx** (Tel. 55 3075 3703), en Extraescolares (Edificio 2) a **ext_gamadero@tecnm.mx** o al conmutador **(55) 2651-7864 Ext. 1104**. Página web: **[gamadero.tecnm.mx](https://www.gamadero.tecnm.mx/)**.",
    "followUpQ": "¿Deseas ir a la página web oficial del ITGAM o a su Facebook?",
    "followUpA": "Usa los botones '🌐 Web Oficial ITGAM' o '📘 Facebook ITGAM' en la parte superior derecha."
  },
  {
    "intent": "FAQ_Creditos",
    "opcionMenu": "7",
    "descripcion": "Liberación de créditos complementarios y justificantes",
    "samples": [
      "estos eventos dan creditos",
      "los eventos del instituto otorgan creditos complementarios",
      "dan justificante escolar si el evento coincide con mi horario de clases",
      "que porcentaje de asistencia necesito para acreditar el simposio"
    ],
    "response": "¡Sí! Participar en congresos, talleres extraescolares y torneos oficiales otorga entre **0.5 y 1 crédito complementario** cubriendo el **80% de asistencia**. La entrega de liberación de créditos de este semestre es el **11 de diciembre de 2026 (#160)**.",
    "followUpQ": "¿Quieres ver los 18 cursos disponibles para liberar créditos?",
    "followUpA": "Encuéntralos todos en la pestaña '🎓 4. Cursos y Complementarias'."
  },
  {
    "intent": "Soporte_Humano",
    "opcionMenu": "8",
    "descripcion": "Hablar con un asesor humano del comité",
    "samples": [
      "quiero hablar con una persona real",
      "comunicarme con un asesor humano",
      "pasame con alguien del comite organizador"
    ],
    "response": "Te estamos comunicando con un asesor del comité organizador de eventos del ITGAM; el tiempo promedio de espera es de **3 minutos**. 👨‍💼",
    "followUpQ": "¿Confirmas que deseas iniciar tu turno de atención?",
    "followUpA": "¡Excelente! Tu solicitud ha sido turnada a un asesor en línea."
  }
];

export const DECISION_TREE = {
  "D1": {
    id: "D1",
    titulo: "Información General",
    preguntaBot: "¡Con gusto! Elegiste Información General. ¿Qué apartado de eventos reales del ITGAM te gustaría consultar? 🎓",
    opciones: [
      { letra: "A", labelCorto: "A) Próximos (Límite 1 Semana)", texto: "A) Próximos eventos (Límite de 1 semana: 15 al 22 de oct)", respuestaDirecta: "Dentro del **límite de 1 semana (próximos 7 días: del 15 al 22 de octubre de 2026)** se realizarán estos **3 eventos oficiales**:\n• **21 oct (En 6 días)**: Evaluación 2 por regiones ENECB 2026 (#126).\n• **22 oct (En 7 días)**: Curso de Inducción de Servicio Social (#127).\n• **22 oct (En 7 días)**: Ceremonia Solemne de Titulación (#128).", seguimiento: "¿Deseas abrir el apartado de '⏳ Próximos (1 Semana)'?", respSeguimiento: "¡Listo! Te muestro los eventos de esta semana.", openEventsTab: "PROXIMO_SEMANA" },
      { letra: "B", labelCorto: "B) En Vivo Hoy + Transmisión", texto: "B) Eventos sucediendo en vivo hoy y Facebook Live", respuestaDirecta: "🔴 **En Vivo Hoy (15 de octubre de 2026)**:\n• **Actividad #122**: Promoción de oferta educativa y entrega de fichas ene–jun 2027.\n• **Actividad #114**: Sesiones de hoy de los Talleres de Actividades Complementarias.\nAdemás puedes ver la transmisión de Facebook Live directamente en la plataforma.", seguimiento: "¿Deseas abrir el reproductor de Transmisión en Vivo?", respSeguimiento: "¡Claro! He abierto la sección de Eventos en Vivo y Facebook Live.", openEventsTab: "EN_VIVO" },
      { letra: "C", labelCorto: "C) Programados a Futuro", texto: "C) Eventos programados (aún no realizados por fecha)", respuestaDirecta: "Tenemos **39 actividades programadas del 24 de octubre de 2026 al 6 de enero de 2027**, incluyendo el Recital de Calaveritas (29 oct, #131), Festival de Día de Muertos (30 oct, #132), 2do. Congreso Internacional del ITGAM (11-13 nov, #139) y Festival Navideño (04 dic, #153).", seguimiento: "¿Deseas explorar los eventos programados a futuro?", respSeguimiento: "¡Perfecto! Aquí tienes el apartado de eventos programados.", openEventsTab: "PROGRAMADO_FUTURO" },
      { letra: "D", labelCorto: "D) Eventos que Ya Sucedieron", texto: "D) Eventos que ya sucedieron (Jul/Ago – 14 Oct)", respuestaDirecta: "Contamos con el registro de **44 actividades reales concluidas**, como el 17vo. Aniversario (#112), la **Etapa Regional de InnovaTecNM y HackaTecNM 2026 Sede ITGAM (#119 y #123)**, el 10° Encuentro de Egresados (#125) y AlfabetizaTec.", seguimiento: "¿Deseas ver el apartado de eventos que ya sucedieron?", respSeguimiento: "¡Listo! Aquí tienes los eventos pasados.", openEventsTab: "YA_SUCEDIO" }
    ]
  },
  "D2": {
    id: "D2",
    titulo: "Eventos Académicos",
    preguntaBot: "¿A cuál de los eventos académicos oficiales del ITGAM te interesa integrarte? 💻",
    opciones: [
      { letra: "A", labelCorto: "A) HackaTec / InnovaTecNM", texto: "A) HackaTec e InnovaTecNM 2026", nextDecision: "D3" },
      { letra: "B", labelCorto: "B) 2do. Congreso Internacional (#139)", texto: "B) 2do. Congreso Internacional del ITGAM (11 al 13 de noviembre)", respuestaDirecta: "El **2do. Congreso Internacional del ITGAM** (Actividad #139 del calendario oficial `CAL_AGO-DIC26.pdf`) está programado del **11 al 13 de noviembre de 2026**.", seguimiento: "¿Quieres verlo en la lista de Eventos Programados?", respSeguimiento: "¡Listo! Aquí puedes consultar el calendario.", openEventsTab: "PROGRAMADO_FUTURO" },
      { letra: "C", labelCorto: "C) Residencias y Titulación", texto: "C) Inducción y Talleres de Residencias Profesionales", respuestaDirecta: "Esta semana (el **22 de octubre**) tenemos el **Curso de Inducción de Servicio Social (#127)** y la **Ceremonia de Titulación (#128)**. En noviembre tendremos la Inducción de Residencias (04 nov, #136) y el Taller de Reporte Preliminar (05-06 nov, #137).", seguimiento: "¿Deseas ver los eventos de esta semana?", respSeguimiento: "¡Por supuesto! Aquí los tienes.", openEventsTab: "PROXIMO_SEMANA" },
      { letra: "D", labelCorto: "D) Ciencias Básicas (ENECB 2026)", texto: "D) Evento Nacional Estudiantil de Ciencias Básicas (ENECB)", respuestaDirecta: "Este **miércoles 21 de octubre de 2026** (dentro de los próximos 7 días) se realiza la **Evaluación 2 por regiones del ENECB 2026 (#126)** en el Centro de Cómputo (Edificio 1).", seguimiento: "¿Deseas ubicar el Edificio 1 en el Croquis Aéreo?", respSeguimiento: "¡Claro! Te muestro el Edificio 1 en la vista aérea limpia.", openMap: true, mapSpot: "EDIFICIO_1" }
    ]
  },
  "D3": {
    id: "D3",
    titulo: "Bases HackaTec / InnovaTecNM",
    preguntaBot: "El ITGAM fue Sede Oficial de la Etapa Regional de InnovaTecNM y HackaTecNM 2026 (#119 y #123), y del 30 de noviembre al 4 de diciembre se celebra la Etapa Nacional (#148 y #151). ¿En qué modalidad participas? 🛠️",
    opciones: [
      { letra: "A", labelCorto: "A) Equipo (3 a 5 integrantes)", texto: "A) Equipo multidisciplinario (3 a 5 integrantes)", respuestaDirecta: "Los equipos deben conformarse por un mínimo de 3 y un máximo de 5 estudiantes con credencial vigente del ITGAM.", seguimiento: "¿Deseas conocer los criterios de evaluación?", respSeguimiento: "El jurado evalúa: Innovación (30%), Funcionalidad (40%) y Presentación del Pitch (30%)." },
      { letra: "B", labelCorto: "B) Individual buscando equipo", texto: "B) Participante individual buscando equipo", respuestaDirecta: "Si aún no tienes equipo, puedes vincularte con estudiantes de otras carreras en las sesiones de networking.", seguimiento: "¿Deseas conocer los criterios de evaluación?", respSeguimiento: "El jurado evalúa: Innovación (30%), Funcionalidad (40%) y Presentación del Pitch (30%)." },
      { letra: "C", labelCorto: "C) Asesor docente", texto: "C) Asesor docente", respuestaDirecta: "Cada equipo cuenta con acompañamiento de asesores docentes registrados en Gestión Tecnológica y Vinculación.", seguimiento: "¿Deseas ver los datos de Vinculación?", respSeguimiento: "Atiende en el Edificio 1, Ventanilla 4 (`vin_gamadero@tecnm.mx`, Tel. 55 3075 3703)." }
    ]
  },
  "D4": {
    id: "D4",
    titulo: "Requisitos de Participación",
    preguntaBot: "Elegiste Requisitos. ¿Para qué modalidad de participación necesitas validar los requisitos? 📋",
    opciones: [
      { letra: "A", labelCorto: "A) Espectador u Oyente", texto: "A) Asistir como espectador u oyente", respuestaDirecta: "Para asistir como oyente a conferencias únicamente requieres tu número de control activo y realizar el pre-registro en línea. 🎟️", seguimiento: "¿Deseas ubicar el Auditorio Principal en el croquis aéreo?", respSeguimiento: "¡Claro! Aquí tienes el Auditorio Principal señalado desde el aire.", openMap: true, mapSpot: "AUDITORIO" },
      { letra: "B", labelCorto: "B) Ponente o Expositor", texto: "B) Participar como ponente o expositor", respuestaDirecta: "Como expositor necesitas ser alumno regular, contar con un proyecto avalado por un docente asesor y registrarte en Vinculación.", seguimiento: "¿Deseas el correo oficial de contacto?", respSeguimiento: "Escribe a `eventos@itgam.tecnm.mx` o `vin_gamadero@tecnm.mx`." },
      { letra: "C", labelCorto: "C) Torneos Deportivos", texto: "C) Competir en torneos deportivos", nextDecision: "D5" },
      { letra: "D", labelCorto: "D) Staff de Logística", texto: "D) Integrarse al staff de logística", respuestaDirecta: "Puedes enviar tu solicitud en Actividades Extraescolares (Edificio 2); el voluntariado cuenta para liberar créditos cívicos. 🙌", seguimiento: "¿Te gustaría conocer en qué áreas apoya el staff?", respSeguimiento: "Apoyan en registro QR, acomodo en Auditorio y guía de ponentes invitados." }
    ]
  },
  "D5": {
    id: "D5",
    titulo: "Torneos Deportivos",
    preguntaBot: "¿En qué disciplina deportiva deseas inscribirte o participar? ⚽🏀",
    opciones: [
      { letra: "A", labelCorto: "A) Torneo de Fútbol", texto: "A) Torneo de Fútbol", respuestaDirecta: "Es obligatorio presentar credencial de estudiante, seguro facultativo activo, Carta Responsiva y certificado médico expedido por el servicio médico del ITGAM.", seguimiento: "¿Deseas ver dónde están las Canchas en el croquis aéreo?", respSeguimiento: "¡Claro! Te abro el croquis aéreo señalando las Canchas.", openMap: true, mapSpot: "CANCHAS" },
      { letra: "B", labelCorto: "B) Voleibol Mixto", texto: "B) Torneo de Voleibol mixto", respuestaDirecta: "Descarga la cédula de inscripción en Actividades Extraescolares (Edificio 2) y entrégala con credencial, seguro facultativo y certificado médico del ITGAM.", seguimiento: "¿Deseas saber cuándo es la junta previa de capitanes?", respSeguimiento: "La junta previa se realiza los jueves a las 14:00 hrs en el salón B-12." },
      { letra: "C", labelCorto: "C) Básquetbol", texto: "C) Torneo de Baloncesto", respuestaDirecta: "Se realiza en las Canchas centrales del campus. Requiere credencial vigente, seguro facultativo y certificado médico del ITGAM.", seguimiento: "¿Deseas ver las Canchas en la vista aérea satelital?", respSeguimiento: "¡Por supuesto! Aquí tienes las Canchas señaladas.", openMap: true, mapSpot: "CANCHAS" },
      { letra: "D", labelCorto: "D) Carrera Atlética", texto: "D) Carrera Atlética", respuestaDirecta: "El módulo de registro y entrega de números abre a las 07:00 hrs en la Explanada Principal del campus.", seguimiento: "¿Deseas ver la Explanada en el croquis aéreo?", respSeguimiento: "¡Listo! Aquí puedes ver la Explanada desde el aire.", openMap: true, mapSpot: "EXPLANADA" }
    ]
  },
  "D6": {
    id: "D6",
    titulo: "Horarios de Actividades",
    preguntaBot: "Elegiste Horarios. ¿En qué turno o modalidad necesitas revisar las actividades disponibles? ⏰",
    opciones: [
      { letra: "A", labelCorto: "A) Turno Matutino", texto: "A) Turno matutino (08:00 a 14:00 hrs)", respuestaDirecta: "Las conferencias matutinas dan inicio a las 10:00 hrs en el Auditorio Principal, y los talleres extraescolares se imparten entre las 09:00 y las 15:00 hrs.", seguimiento: "¿Deseas ver los próximos eventos de esta semana?", respSeguimiento: "¡Claro! Aquí tienes los eventos de los próximos 7 días.", openEventsTab: "PROXIMO_SEMANA" },
      { letra: "B", labelCorto: "B) Turno Vespertino", texto: "B) Turno vespertino (14:00 a 20:00 hrs)", respuestaDirecta: "Las ponencias y exhibiciones vespertinas se desarrollan a partir de las 16:00 hrs (abiertas para ambos turnos).", seguimiento: "¿Te interesa ver los horarios de los talleres prácticos?", respSeguimiento: "Los miércoles de 12:00 a 15:00 hrs se imparte el Taller de Visión Artificial con Python en el Laboratorio de Cómputo 2 (Edificio 1)." },
      { letra: "C", labelCorto: "C) Actividades Sabatinas", texto: "C) Actividades sabatinas e intensivas", respuestaDirecta: "En sábado se realizan el 2do. Módulo de Contador Público (24 de octubre, #129), Banda de Guerra (09:00-12:00 hrs), Danza Urbana (10:00-14:00 hrs), Salsa (08:00-10:00 hrs) e Inglés Intensivo CLE.", seguimiento: "¿Deseas ver la lista completa de cursos y talleres?", respSeguimiento: "Puedes ver todos los talleres en la pestaña '🎓 4. Cursos y Complementarias'." },
      { letra: "D", labelCorto: "D) Talleres Prácticos", texto: "D) Talleres Prácticos", nextDecision: "D7" }
    ]
  },
  "D7": {
    id: "D7",
    titulo: "Talleres Prácticos",
    preguntaBot: "¿Cuál de los talleres prácticos deseas consultar? 🧑‍💻",
    opciones: [
      { letra: "A", labelCorto: "A) Visión Artificial con Python", texto: "A) Taller de Visión Artificial con Python", respuestaDirecta: "El Taller de Visión Artificial con Python se imparte los miércoles de 12:00 a 15:00 hrs en el Laboratorio de Cómputo 2 (Edificio 1). 🐍", seguimiento: "¿Quieres ubicar el Edificio 1 en el croquis aéreo?", respSeguimiento: "¡Claro! Aquí tienes el Edificio 1 señalado desde el aire.", openMap: true, mapSpot: "EDIFICIO_1" },
      { letra: "B", labelCorto: "B) Reporte Preliminar Residencias (#137)", texto: "B) Taller para reporte preliminar de Residencias", respuestaDirecta: "Según la actividad **#137 del calendario oficial**, se imparte el **05 y 06 de noviembre de 2026**.", seguimiento: "¿Deseas verlo en los Eventos Programados?", respSeguimiento: "¡Listo! Te abro la sección de eventos programados.", openEventsTab: "PROGRAMADO_FUTURO" },
      { letra: "C", labelCorto: "C) Talleres Culturales y Deportivos", texto: "C) Talleres de Actividades Extraescolares", respuestaDirecta: "Iniciaron el 07 de septiembre (#114) y concluyen el 04 de diciembre (#154), con liberación de créditos el 11 de diciembre (#160).", seguimiento: "¿Deseas ver los horarios de los 18 talleres?", respSeguimiento: "Cambia a la pestaña '🎓 4. Cursos y Complementarias' arriba." }
    ]
  },
  "D8": {
    id: "D8",
    titulo: "Costos",
    preguntaBot: "Elegiste Costos. ¿Sobre qué concepto requieres confirmar?\n\nA) Conferencias y 2do. Congreso Internacional (Gratis)\nB) Talleres y Certificaciones\nC) Kits de carreras atléticas\nD) Torneos estudiantiles",
    opciones: [
      { letra: "A", labelCorto: "A) Conferencias", texto: "A) Acceso a conferencias y simposios", respuestaDirecta: "Todas las conferencias magnas, el 2do. Congreso Internacional del ITGAM (#139) y los foros organizados por el instituto son 100% gratuitos. 🎉", seguimiento: "¿Deseas revisar si el evento otorga constancia?", respSeguimiento: "¡Sí! Se emite una constancia digital oficial gratuita al cubrir el 80% de asistencia." },
      { letra: "B", labelCorto: "B) Talleres", texto: "B) Talleres y certificaciones", nextDecision: "D9" },
      { letra: "C", labelCorto: "C) Kits Deportivos", texto: "C) Kit conmemorativo de carreras atléticas", respuestaDirecta: "La entrega de kits es gratuita para alumnos del ITGAM y se realiza en las mesas instaladas en la Explanada Cívica dos días antes del evento.", seguimiento: "¿Deseas ubicar la Explanada en el croquis aéreo?", respSeguimiento: "¡Claro! Aquí tienes la Explanada señalada.", openMap: true, mapSpot: "EXPLANADA" },
      { letra: "D", labelCorto: "D) Torneos", texto: "D) Inscripción a torneos estudiantiles", respuestaDirecta: "Todos los torneos internos y talleres de Actividades Extraescolares son 100% gratuitos para estudiantes inscritos.", seguimiento: "¿Deseas revisar cuándo se entrega la liberación de créditos?", respSeguimiento: "Al cumplir el 80% de asistencia, tu constancia de liberación se entrega el 11 de diciembre (#160)." }
    ]
  },
  "D9": {
    id: "D9",
    titulo: "Certificaciones y Constancias",
    preguntaBot: "Específicamente sobre Talleres:\n\nLa constancia digital ITGAM es totalmente gratuita.\nÚnicamente las certificaciones externas o cursos de idiomas CLE tienen costo.\n\n¿Qué trámite deseas consultar?",
    opciones: [
      { letra: "A", labelCorto: "A) Constancia Curricular", texto: "A) Emisión de constancia con valor curricular ITGAM", respuestaDirecta: "La constancia digital emitida por el ITGAM es completamente gratuita; podrás descargarla en PDF ingresando tu número de control 5 días después del evento.", seguimiento: "¿Quieres ver cómo registrarte al Taller de Python?", respSeguimiento: "Regístrate con tu número de control en el portal del ITGAM; se imparte los miércoles de 12:00 a 15:00 hrs en el Lab 2 (Edificio 1)." },
      { letra: "B", labelCorto: "B) Certificación Externa / CLE", texto: "B) Voucher de certificación externa o Cursos CLE Inglés", respuestaDirecta: "Únicamente las evaluaciones ante entidades certificadoras externas o los cursos de la Coordinación de Lenguas Extranjeras (CLE Inglés) requieren pago referenciado.", seguimiento: "¿Deseas ubicar el Edificio 2 donde está la Coordinación de Lenguas Extranjeras?", respSeguimiento: "¡Listo! Te muestro el Edificio 2 en el croquis aéreo.", openMap: true, mapSpot: "EDIFICIO_2" },
      { letra: "C", labelCorto: "C) Material de Laboratorio", texto: "C) Compra de material de laboratorio", respuestaDirecta: "El uso de los Laboratorios de Cómputo (Edificio 1) es gratuito; en talleres culturales cada alumno lleva sus propios materiales básicos.", seguimiento: "¿Deseas consultar otro punto del menú?", respSeguimiento: "Selecciona cualquier opción del 1 al 8 cuando gustes." }
    ]
  },
  "D10": {
    id: "D10",
    titulo: "Ubicación de Sedes y Croquis Aéreo",
    preguntaBot: "¡Excelente! Elegiste Ubicación. Aquí tienes la vista aérea limpia del ITGAM. ¿Qué edificio o espacio deseas identificar en el Croquis y Google Maps? 🛰️📍",
    opciones: [
      { letra: "A", labelCorto: "A) Auditorio y Edificio 2", texto: "A) Auditorio Principal y Edificio 2", nextDecision: "D11" },
      { letra: "B", labelCorto: "B) Explanada Cívica", texto: "B) Explanada Cívica", respuestaDirecta: "La **EXPLANADA** se encuentra en la zona inferior izquierda del croquis aéreo (área de palmeras debajo del Edificio 1). Ahí se realizan las ceremonias cívicas, el Festival de Día de Muertos (#132) y el Festival Navideño (#153).", seguimiento: "¿Deseas abrir el Croquis Aéreo y Google Maps para ver la Explanada señalada?", respSeguimiento: "¡Claro! He abierto el apartado de Ubicación señalando la Explanada.", openMap: true, mapSpot: "EXPLANADA" },
      { letra: "C", labelCorto: "C) Edificio 1 (Labs y Aulas)", texto: "C) Edificio 1 (Centro de Cómputo, Aulas y Vinculación)", respuestaDirecta: "El **EDIFICIO 1** es el edificio de techo gris ubicado en la parte superior izquierda del croquis aéreo. Ahí están las aulas, los Laboratorios de Cómputo 1 y 2 y la ventanilla 4 de Vinculación.", seguimiento: "¿Deseas ver el Edificio 1 señalado en grande en el Croquis y Google Maps?", respSeguimiento: "¡Listo! Te he llevado al Croquis Aéreo con el Edificio 1 seleccionado.", openMap: true, mapSpot: "EDIFICIO_1" },
      { letra: "D", labelCorto: "D) Canchas Deportivas", texto: "D) Canchas Deportivas (Centro del Campus)", respuestaDirecta: "Las **CANCHAS** se ubican exactamente al centro del croquis aéreo, entre el Edificio 1 y el Edificio 2/Auditorio.", seguimiento: "¿Deseas abrir el Croquis Aéreo para ubicar las Canchas?", respSeguimiento: "¡Por supuesto! Aquí tienes el Croquis Aéreo y Google Maps señalando las Canchas.", openMap: true, mapSpot: "CANCHAS" }
    ]
  },
  "D11": {
    id: "D11",
    titulo: "Auditorio Principal y Edificio 2",
    preguntaBot: "El **AUDITORIO** y el **EDIFICIO 2** se ubican en el edificio derecho de techo color terracota junto a Av. 608 (planta baja al lado de Biblioteca Central). ¿Qué dato necesitas?",
    opciones: [
      { letra: "A", labelCorto: "A) Ver en Croquis Aéreo y Maps", texto: "A) Ver Auditorio y Edificio 2 desde el aire", respuestaDirecta: "El Auditorio Principal está en la sección superior derecha del croquis aéreo y el Edificio 2 en la sección inferior derecha hacia Av. 608. Aforo: 250 personas.", seguimiento: "¿Abrimos ahora mismo el mapa satelital en grande?", respSeguimiento: "¡Abierto! Aquí puedes ver el Auditorio y el Edificio 2 señalados desde el aire.", openMap: true, mapSpot: "AUDITORIO" },
      { letra: "B", labelCorto: "B) Capacidad y Aforo (250)", texto: "B) Capacidad de aforo y asientos", respuestaDirecta: "El Auditorio Principal tiene una capacidad máxima de 250 personas cómodamente sentadas; abre puertas 30 minutos antes de cada conferencia.", seguimiento: "¿Deseas ubicarlo en el Croquis Aéreo?", respSeguimiento: "¡Claro! Te muestro el Auditorio en el mapa aéreo.", openMap: true, mapSpot: "AUDITORIO" },
      { letra: "C", labelCorto: "C) Biblioteca e Inglés CLE (Edificio 2)", texto: "C) Biblioteca Central y Coordinación de Lenguas Extranjeras", respuestaDirecta: "En el **EDIFICIO 2** se encuentran la Biblioteca Central y la Coordinación de Lenguas Extranjeras (C.L.E.).", seguimiento: "¿Deseas ver el Edificio 2 en el Croquis Aéreo?", respSeguimiento: "¡Listo! Aquí tienes el Edificio 2 señalado desde el aire.", openMap: true, mapSpot: "EDIFICIO_2" }
    ]
  },
  "D12": {
    id: "D12",
    titulo: "Canales de Contacto, Web ITGAM y Facebook",
    preguntaBot: "Elegiste Contacto. ¿Con qué área o portal oficial del ITGAM deseas comunicarte? 📞🌐",
    opciones: [
      { letra: "A", labelCorto: "A) Página Web Oficial ITGAM", texto: "A) Página Web Oficial del ITGAM y Facebook", respuestaDirecta: "• **Página Web Oficial de la Escuela (ITGAM)**: [https://www.gamadero.tecnm.mx/](https://www.gamadero.tecnm.mx/) 🌐\n• **Perfil Oficial de Facebook**: [Facebook ITGAM](https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr) 📘\n• **Correo de Eventos**: `eventos@itgam.tecnm.mx`", seguimiento: "¿Deseas consultar también los teléfonos de oficina?", respSeguimiento: "Conmutador ITGAM: (55) 2651-7864 / (55) 2651-6275 Ext. 1104." },
      { letra: "B", labelCorto: "B) Difusión y Vinculación", texto: "B) Departamento de Gestión Tecnológica y Vinculación", respuestaDirecta: "Atiende en el Edificio 1, ventanilla 4 (Jefa: Rocío Espinal Díaz), correo `vin_gamadero@tecnm.mx` y teléfono directo 55 3075 3703.", seguimiento: "¿Deseas ubicar el Edificio 1 en el croquis aéreo?", respSeguimiento: "¡Claro! Aquí tienes el Edificio 1.", openMap: true, mapSpot: "EDIFICIO_1" },
      { letra: "C", labelCorto: "C) Actividades Extraescolares", texto: "C) Departamento de Actividades Extraescolares", respuestaDirecta: "A cargo de la Lic. Grizeth Guadalupe De La Cruz Roque en el Edificio 2. Correo: `ext_gamadero@tecnm.mx`, teléfono (55) 2651-6275.", seguimiento: "¿Deseas conocer el horario de atención?", respSeguimiento: "Atiende de lunes a viernes de 10:00 a 16:00 hrs." }
    ]
  },
  "D13": {
    id: "D13",
    titulo: "Preguntas Frecuentes",
    preguntaBot: "Elegiste Preguntas Frecuentes. ¿Cuál es la temática principal sobre la que tienes dudas? ❓",
    opciones: [
      { letra: "A", labelCorto: "A) Créditos Complementarios", texto: "A) Liberación de créditos complementarios", nextDecision: "D14" },
      { letra: "B", labelCorto: "B) Acceso a Externos", texto: "B) Acceso a personas externas al ITGAM", respuestaDirecta: "Sí, las conferencias magistrales son abiertas al público externo previo registro en la entrada con identificación oficial (INE, pasaporte o credencial escolar).", seguimiento: "¿Deseas ver los próximos eventos?", respSeguimiento: "Del 11 al 13 de noviembre se realizará el 2do. Congreso Internacional del ITGAM (#139)." },
      { letra: "C", labelCorto: "C) Justificantes Escolares", texto: "C) Justificantes por inasistencia a clases", respuestaDirecta: "Sí, el comité organizador expide un comprobante de participación sellado al salir del Auditorio para presentarlo con tus profesores.", seguimiento: "¿Deseas consultar otra pregunta frecuente?", respSeguimiento: "Puedes escribir tu duda directamente o elegir una opción del menú." }
    ]
  },
  "D14": {
    id: "D14",
    titulo: "Créditos Complementarios",
    preguntaBot: "Recuerda que necesitas 5 créditos complementarios para titularte (liberación el 11 de diciembre de 2026 según actividad #160). ¿Qué área deseas consultar? 📜",
    opciones: [
      { letra: "A", labelCorto: "A) Créditos Académicos", texto: "A) Créditos por congresos y talleres", respuestaDirecta: "Cada congreso o semana académica otorga entre 0.5 y 1 crédito complementario al reunir el 80% de asistencia mínima.", seguimiento: "¿Deseas ver los eventos programados?", respSeguimiento: "¡Claro! Te abro la sección de Eventos.", openEventsTab: "PROGRAMADO_FUTURO" },
      { letra: "B", labelCorto: "B) Créditos Deportivos", texto: "B) Créditos por actividades deportivas", respuestaDirecta: "Los talleres deportivos (Fútbol, Básquetbol, Voleibol, Ajedrez) otorgan 1 crédito con el 80% de asistencia.", seguimiento: "¿Deseas ver las Canchas en el croquis aéreo?", respSeguimiento: "¡Listo! Te muestro las Canchas.", openMap: true, mapSpot: "CANCHAS" },
      { letra: "C", labelCorto: "C) Créditos Culturales y Cívicos", texto: "C) Créditos por actividades culturales y cívicas", respuestaDirecta: "Los talleres culturales y la Banda de Guerra otorgan 1 crédito complementario con el 80% de asistencia.", seguimiento: "¿Deseas ver el catálogo completo de talleres?", respSeguimiento: "Encuéntralos todos en la pestaña '🎓 4. Cursos y Complementarias'." }
    ]
  },
  "D15": {
    id: "D15",
    titulo: "Hablar con un Asesor",
    preguntaBot: "Elegiste Hablar con un Asesor. ¿Qué medio de atención personalizada prefieres utilizar? 👨‍💼",
    opciones: [
      { letra: "A", labelCorto: "A) Chat con el Comité", texto: "A) Canalización a chat con un miembro del comité", respuestaDirecta: "Te estamos comunicando con un asesor del comité organizador de eventos; el tiempo promedio de espera es de 3 minutos. 💬", seguimiento: "¿Deseas que registremos tu turno de atención inmediata?", respSeguimiento: "¡Listo! Un asesor del comité organizador tomará tu conversación en breve." },
      { letra: "B", labelCorto: "B) Ticket por Correo", texto: "B) Generar ticket de atención por correo", respuestaDirecta: "Envía tu solicitud a `eventos@itgam.tecnm.mx` o `vin_gamadero@tecnm.mx`; respuesta en un máximo de 24 horas.", seguimiento: "¿Deseas generar un pre-folio ahora mismo?", respSeguimiento: "¡Hecho! Tu pre-folio #ITGAM-2026-884 quedó registrado." },
      { letra: "C", labelCorto: "C) Llamada Telefónica", texto: "C) Solicitud de llamada telefónica", respuestaDirecta: "Comunícate al conmutador del ITGAM al (55) 2651-7864 o (55) 2651-6275 (Extensión 1104) o al teléfono directo de Vinculación 55 3075 3703.", seguimiento: "¿Deseas ver dónde está el Edificio 1 en el croquis aéreo?", respSeguimiento: "¡Claro! Aquí tienes el croquis aéreo del campus.", openMap: true, mapSpot: "EDIFICIO_1" }
    ]
  }
};

export const TWENTY_QA = [
  { num: 1, intent: "Consultar_Hackatec", q: "¿Cuándo se llevará a cabo el HackaTec de este semestre?", a: "Del 28 de septiembre al 1 de octubre de 2026 el ITGAM fue Sede Oficial de la Etapa Regional de InnovaTecNM y HackaTecNM Región 5 (#119 y #123), y del 30 de noviembre al 4 de diciembre se celebra la Etapa Nacional de InnovaTecNM (#148 y #151). 💻", followUpQ: "¿Te gustaría ver los eventos programados en el calendario?", followUpA: "¡Genial! He abierto la sección de eventos.", openEventsTab: "PROGRAMADO_FUTURO" },
  { num: 2, intent: "Consultar_Costos", q: "¿Qué costo tiene asistir a las conferencias de la Semana de Ingeniería?", a: "El acceso a todas las conferencias y al 2do. Congreso Internacional del ITGAM (11 al 13 de noviembre, #139) es totalmente gratuito. 🎉", followUpQ: "¿Quieres revisar las fechas del Congreso?", followUpA: "El 2do. Congreso Internacional del ITGAM es del 11 al 13 de noviembre de 2026 (#139).", openEventsTab: "PROGRAMADO_FUTURO" },
  { num: 3, intent: "Ubicacion_Deportes", q: "¿Dónde se realizan los torneos de fútbol y básquetbol del ITGAM?", a: "Los torneos deportivos se llevan a cabo en las CANCHAS ubicadas al centro del campus (entre el Edificio 1 y el Edificio 2). ⚽🏀", followUpQ: "¿Necesitas que te muestre el Croquis Aéreo con las Canchas señaladas?", followUpA: "¡Claro! He abierto el Croquis Aéreo satelital señalando las Canchas.", openMap: true, mapSpot: "CANCHAS" },
  { num: 4, intent: "Acceso_Externos", q: "¿Puedo invitar a un amigo de otra universidad a las conferencias?", a: "Sí, las conferencias magistrales son abiertas al público externo previo registro en los módulos de entrada con identificación oficial. 🤝", followUpQ: "¿Deseas saber qué tipo de identificación oficial deben presentar tus invitados?", followUpA: "Pueden presentar su INE, pasaporte o la credencial vigente de su propia universidad." },
  { num: 5, intent: "Requisitos_Talleres", q: "¿Qué requisitos piden para inscribirse en los talleres de tecnología?", a: "Necesitas ser alumno activo con número de control vigente, llevar tu laptop y registrarte con anticipación debido al cupo limitado. 💻", followUpQ: "¿Te interesa ubicar el Edificio 1 (Laboratorios de Cómputo) en el croquis aéreo?", followUpA: "¡Listo! El Edificio 1 está en la esquina superior izquierda del croquis aéreo.", openMap: true, mapSpot: "EDIFICIO_1" },
  { num: 6, intent: "FAQ_Creditos", q: "¿Los eventos del instituto otorgan créditos complementarios?", a: "Sí, la participación en congresos, talleres extraescolares y torneos oficiales otorga créditos complementarios; la liberación se entrega el 11 de diciembre (#160). 🎓", followUpQ: "¿Quieres saber cuántos créditos exactos otorga cada tipo de evento?", followUpA: "Los talleres de 20 horas o semestrales otorgan 1 crédito, y la asistencia completa a un simposio o congreso otorga 0.5 a 1 crédito." },
  { num: 7, intent: "Horario_Carrera", q: "¿A qué hora inicia el registro para la carrera atlética de aniversario?", a: "El módulo de registro y entrega de números abre a las 07:00 hrs en la Explanada Principal del campus. 🏃‍♂️", followUpQ: "¿Deseas ver la Explanada en el Croquis Aéreo?", followUpA: "¡Claro! La Explanada está en la parte inferior izquierda del croquis aéreo.", openMap: true, mapSpot: "EXPLANADA" },
  { num: 8, intent: "Ubicacion_Auditorio", q: "¿En qué parte del campus queda el Auditorio Principal?", a: "El Auditorio Principal se encuentra en el edificio derecho de techo terracota (junto al Edificio 2 y la Biblioteca Central, en planta baja). 📍", followUpQ: "¿Quieres verlo señalado desde el aire en el Croquis y Google Maps?", followUpA: "¡Por supuesto! He abierto el Croquis Aéreo señalando el Auditorio Principal.", openMap: true, mapSpot: "AUDITORIO" }
];

export const OUT_OF_SCOPE_RULES = [
  {
    keywords: ["inscribir materias", "reinscripcion", "servicios escolares", "proximo semestre", "carga academica", "baja de materias"],
    response: "Lo siento, no tengo acceso al sistema de Servicios Escolares para trámites personales. Pero puedo mostrarte las fechas oficiales del calendario `CAL_AGO-DIC26.pdf` o llevarte a la web oficial [gamadero.tecnm.mx](https://www.gamadero.tecnm.mx/)."
  },
  {
    keywords: ["libros", "calculo diferencial", "catalogo de la biblioteca", "prestamo de libros"],
    response: "Una disculpa, no estoy conectado al catálogo de la biblioteca. ¡Pero te invito al **Día Nacional del Libro el 19 de noviembre de 2026 (#142)** en la Biblioteca Central (Edificio 2)!"
  },
  {
    keywords: ["contraseña", "wifi", "clave del internet", "edificio c", "red inalambrica"],
    response: "No cuento con claves de red WiFi, ¡pero sí te puedo mostrar el croquis aéreo con los edificios de la escuela!"
  },
  {
    keywords: ["menu van a vender", "cafeteria", "comida", "que venden hoy", "torta", "chilaquiles"],
    response: "Jaja, me temo que aún no me conectan a la cocina de la cafetería 🍔😄. Mi especialidad son los eventos del ITGAM, ¿quieres ver cuáles tenemos esta semana?"
  },
  {
    keywords: ["boleta", "calificaciones", "kardex", "pase programacion", "sistema sie", "promedio"],
    response: "Por privacidad no manejo boletas ni kardex (para eso entra al sistema SIE desde [gamadero.tecnm.mx](https://www.gamadero.tecnm.mx/)). Recuerda que el cierre de captura de calificaciones es el 17 de diciembre (#162)."
  }
];

export const MAIN_MENU_PILLS = [
  { num: "1", label: "[ 1. Información general ]", color: "blue", decision: "D1" },
  { num: "2", label: "[ 2. Requisitos ]", color: "green", decision: "D4" },
  { num: "3", label: "[ 3. Horarios ]", color: "blue", decision: "D6" },
  { num: "4", label: "[ 4. Costos ]", color: "green", decision: "D8" },
  { num: "5", label: "[ 5. Ubicación ]", color: "green", decision: "D10" },
  { num: "6", label: "[ 6. Contacto y Web ]", color: "green", decision: "D12" },
  { num: "7", label: "[ 7. Preguntas frecuentes ]", color: "blue", decision: "D13" },
  { num: "8", label: "[ 8. Hablar con un asesor ]", color: "green", decision: "D15" }
];

export const STOPWORDS_ES = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "de", "del", "al", "a", "en",
  "con", "por", "para", "sin", "sobre", "y", "o", "u", "e", "es", "son", "se",
  "su", "sus", "mi", "mis", "tu", "tus", "me", "te", "lo", "le", "les", "nos"
]);

export const TYPO_DICTIONARY = {
  "kiero": "quiero",
  "conferensias": "conferencias",
  "oy": "hoy",
  "taiyeres": "talleres",
  "tayeres": "talleres",
  "tayer": "taller",
  "piton": "python",
  "phyton": "python",
  "hacka": "hackatec",
  "hakatec": "hackatec",
  "jakatec": "hackatec",
  "hacatec": "hackatec",
  "fut": "futbol",
  "basquet": "basquetbol",
  "voli": "voleibol",
  "volei": "voleibol",
  "kreditos": "creditos",
  "konstancia": "constancia",
  "inscripsion": "inscripcion",
  "ubikacion": "ubicacion",
  "krokis": "croquis",
  "wenas": "buenas",
  "ola": "hola",
  "holaa": "hola",
  "holaaa": "hola",
  "kien": "quien",
  "ke": "que"
};

export function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function levenshteinDistance(a, b) {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export class SalvitaMLClassifier {
  constructor(intentsData) {
    this.intentsData = intentsData;
    this.vocabulary = [];
    this.idf = {};
    this.intentVectors = {};
    this.wordBag = new Set();
    this.train();
  }

  tokenizeAndCorrect(rawText) {
    const norm = normalizeText(rawText);
    if (!norm) return [];
    const rawWords = norm.split(" ");
    const tokens = [];

    for (let w of rawWords) {
      if (w.length <= 1) continue;
      if (TYPO_DICTIONARY[w]) {
        w = TYPO_DICTIONARY[w];
      } else if (w.length >= 5 && this.wordBag.size > 0 && !this.wordBag.has(w)) {
        let bestWord = null;
        let bestDist = 3;
        for (const vocabWord of this.wordBag) {
          if (Math.abs(vocabWord.length - w.length) <= 2 && vocabWord.length >= 5) {
            const d = levenshteinDistance(w, vocabWord);
            if (d < bestDist) {
              bestDist = d;
              bestWord = vocabWord;
            }
          }
        }
        if (bestWord && bestDist <= 2) w = bestWord;
      }
      if (!STOPWORDS_ES.has(w)) tokens.push(w);
    }
    return tokens;
  }

  train() {
    this.wordBag.clear();
    const docTokensList = [];

    this.intentsData.forEach((intentObj) => {
      const combinedText = intentObj.samples.join(" ");
      const normWords = normalizeText(combinedText).split(" ").filter((w) => w.length > 1 && !STOPWORDS_ES.has(w));
      normWords.forEach((w) => this.wordBag.add(w));
      docTokensList.push({ intent: intentObj.intent, tokens: normWords });
    });

    this.vocabulary = Array.from(this.wordBag);
    const N = docTokensList.length;

    this.idf = {};
    this.vocabulary.forEach((term) => {
      let df = 0;
      docTokensList.forEach((doc) => {
        if (doc.tokens.includes(term)) df++;
      });
      this.idf[term] = Math.log((N + 1) / (df + 1)) + 1;
    });

    this.intentVectors = {};
    docTokensList.forEach((doc) => {
      const vec = {};
      const counts = {};
      doc.tokens.forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
      let normSq = 0;
      Object.keys(counts).forEach((t) => {
        const tf = counts[t] / doc.tokens.length;
        const weight = tf * (this.idf[t] || 1);
        vec[t] = weight;
        normSq += weight * weight;
      });
      const mag = Math.sqrt(normSq) || 1;
      Object.keys(vec).forEach((t) => { vec[t] /= mag; });
      this.intentVectors[doc.intent] = vec;
    });
  }

  predict(rawText) {
    const tokens = this.tokenizeAndCorrect(rawText);
    if (tokens.length === 0) return null;

    const qCounts = {};
    tokens.forEach((t) => { qCounts[t] = (qCounts[t] || 0) + 1; });
    const qVec = {};
    let qNormSq = 0;
    Object.keys(qCounts).forEach((t) => {
      const tf = qCounts[t] / tokens.length;
      const idfVal = this.idf[t] || 0.5;
      const w = tf * idfVal;
      qVec[t] = w;
      qNormSq += w * w;
    });
    const qMag = Math.sqrt(qNormSq) || 1;
    Object.keys(qVec).forEach((t) => { qVec[t] /= qMag; });

    let bestIntent = null;
    let bestScore = 0;

    this.intentsData.forEach((intentObj) => {
      const iVec = this.intentVectors[intentObj.intent] || {};
      let dot = 0;
      Object.keys(qVec).forEach((t) => {
        if (iVec[t]) dot += qVec[t] * iVec[t];
      });
      const normInput = tokens.join(" ");
      for (const s of intentObj.samples) {
        const normS = normalizeText(s);
        if (normS === normInput || (normInput.length >= 4 && normS.includes(normInput))) {
          dot = Math.max(dot, 0.94);
        }
      }
      if (dot > bestScore) {
        bestScore = dot;
        bestIntent = intentObj;
      }
    });

    return bestScore >= 0.16 ? bestIntent : null;
  }
}
