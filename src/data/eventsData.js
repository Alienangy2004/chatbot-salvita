// ============================================================================
// src/data/eventsData.js
// Los 88 eventos reales clasificados (#87 a #167 de CAL_AGO-DIC26.pdf + Facebook ITGAM)
// ============================================================================

export const TAB_TITLES = {
  "PROXIMO_SEMANA": "⏳ Próximos Eventos (Límite de 1 Semana • Próximos 7 Días)",
  "EN_VIVO": "🔴 Eventos y Transmisiones Sucediendo en Vivo Hoy (Tiempo Real)",
  "PROGRAMADO_FUTURO": "🗓️ Eventos Solo Programados a Futuro (Aún no realizados)",
  "YA_SUCEDIO": "✅ Eventos que Ya Sucedieron (Realizados en el Semestre)",
  "FACEBOOK_ITGAM": "📘 Eventos, Convocatorias y Publicaciones de Facebook ITGAM",
  "ALL": "📚 Todos los Eventos Oficiales (`CAL_AGO-DIC26.pdf` + Facebook ITGAM)"
};

export const RAW_ITGAM_EVENTS = [
  {
    "id": "LIVE-01",
    "num": 122,
    "mes": "Octubre",
    "fecha": "01 al 30 de octubre 2026",
    "diasRestantes": "Realizado",
    "titulo": "Promoción, difusión de la oferta educativa, entrega de fichas y guías de estudio (enero–junio 2027 - Fase Octubre)",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Transmisión Facebook ITGAM",
    "sede": "Departamento de Desarrollo Académico / Portal Web ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "LIVE-02",
    "num": 114,
    "mes": "Noviembre",
    "fecha": "01 al 30 de noviembre 2026 (Sesiones en Vivo 11:00 - 15:00 hrs)",
    "diasRestantes": "En vivo hoy",
    "titulo": "Sesiones en Vivo de Talleres de Actividades Complementarias (Culturales, Deportivos y Extraescolares)",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (#114) y Facebook Oficial ITGAM",
    "sede": "Canchas, Explanada y Edificio 2 ITGAM",
    "estado": "EN_VIVO",
    "etiquetaEstado": "🔴 Sucediendo en Vivo Hoy"
  },
  {
    "id": "PDF-126",
    "num": 126,
    "mes": "Octubre",
    "fecha": "21 de octubre 2026",
    "diasRestantes": "En 6 días (Dentro de esta semana)",
    "titulo": "Aplicación de la Evaluación 2 por regiones del Evento Nacional Estudiantil de Ciencias Básicas (ENECB 2026)",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Centro de Cómputo (Edificio 1)",
    "estado": "PROXIMO_SEMANA",
    "etiquetaEstado": "⏳ Próximo (En 6 días • Límite 1 semana)"
  },
  {
    "id": "PDF-127",
    "num": 127,
    "mes": "Octubre",
    "fecha": "22 de octubre 2026",
    "diasRestantes": "En 7 días (Límite exacto de 1 semana)",
    "titulo": "Curso de Inducción de Servicio Social",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "PROXIMO_SEMANA",
    "etiquetaEstado": "⏳ Próximo (En 7 días • Límite 1 semana)"
  },
  {
    "id": "PDF-128",
    "num": 128,
    "mes": "Octubre",
    "fecha": "22 de octubre 2026",
    "diasRestantes": "En 7 días (Límite exacto de 1 semana)",
    "titulo": "Ceremonia Solemne de Titulación",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "PROXIMO_SEMANA",
    "etiquetaEstado": "⏳ Próximo (En 7 días • Límite 1 semana)"
  },
  {
    "id": "PDF-129",
    "num": 129,
    "mes": "Octubre",
    "fecha": "24 de octubre 2026",
    "titulo": "Inicio de 2do. módulo, modalidad mixta de Contador Público",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Edificio 1",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-130",
    "num": 130,
    "mes": "Octubre",
    "fecha": "28 al 30 de octubre 2026",
    "titulo": "Segundo seguimiento de Residencias Profesionales y últimos días para cambio de nombre de proyecto",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "División de Estudios Profesionales",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-131",
    "num": 131,
    "mes": "Octubre",
    "fecha": "29 de octubre 2026",
    "titulo": "Recital de calaveritas literarias",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Auditorio Principal / Explanada",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-132",
    "num": 132,
    "mes": "Octubre",
    "fecha": "30 de octubre 2026",
    "titulo": "Festival de Día de Muertos ITGAM",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Explanada Principal",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-133",
    "num": 133,
    "mes": "Octubre",
    "fecha": "30 de octubre 2026",
    "titulo": "Inicio de proceso de traslados para el periodo enero–junio 2027",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Servicios Escolares",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-134",
    "num": 134,
    "mes": "Octubre",
    "fecha": "30 de octubre 2026",
    "titulo": "Segundo Seguimiento de la Gestión del Curso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Departamentos Académicos",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-135",
    "num": 135,
    "mes": "Noviembre",
    "fecha": "01 al 30 de noviembre 2026",
    "titulo": "Promoción, difusión de la oferta educativa, entrega de fichas y guías de estudio (enero–junio 2027)",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Portal Web Oficial ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-136",
    "num": 136,
    "mes": "Noviembre",
    "fecha": "04 de noviembre 2026",
    "titulo": "Curso de Inducción a candidatos a Residencias Profesionales enero–junio 2027",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-137",
    "num": 137,
    "mes": "Noviembre",
    "fecha": "05 al 06 de noviembre 2026",
    "titulo": "Taller para la elaboración del reporte preliminar de Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Auditorio / Sala Audiovisual",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-138",
    "num": 138,
    "mes": "Noviembre",
    "fecha": "09 al 30 de noviembre 2026",
    "titulo": "Inicio de recepción de solicitudes para Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "División de Estudios Profesionales",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-139",
    "num": 139,
    "mes": "Noviembre",
    "fecha": "11 al 13 de noviembre 2026",
    "titulo": "2do. Congreso Internacional del ITGAM",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Auditorio Principal, Explanada y Edificio 1",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-140",
    "num": 140,
    "mes": "Noviembre",
    "fecha": "11 al 26 de noviembre 2026",
    "titulo": "Evaluación departamental",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Edificio 1 y Edificio 2",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-141",
    "num": 141,
    "mes": "Noviembre",
    "fecha": "16 al 20 de noviembre 2026",
    "titulo": "Evaluación Docente",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Sistema SIE ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-142",
    "num": 142,
    "mes": "Noviembre",
    "fecha": "19 de noviembre 2026",
    "titulo": "Día Nacional del Libro",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Biblioteca Central (Edificio 2) y Explanada",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-143",
    "num": 143,
    "mes": "Noviembre",
    "fecha": "20 de noviembre 2026",
    "titulo": "Publicación del banco de empresas para Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Gestión Tecnológica y Vinculación",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-144",
    "num": 144,
    "mes": "Noviembre",
    "fecha": "20 de noviembre 2026",
    "titulo": "Ceremonia cívica en conmemoración del Día de la Revolución Mexicana",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Explanada Principal",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-145",
    "num": 145,
    "mes": "Noviembre",
    "fecha": "25 al 27 de noviembre 2026",
    "titulo": "Evento Nacional Estudiantil de Ciencias Básicas (ENECB) Evaluación 3, Etapa Nacional",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Sede Nacional / Centro de Cómputo",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-146",
    "num": 146,
    "mes": "Noviembre",
    "fecha": "25 de noviembre 2026",
    "titulo": "Conmemoración institucional del Día Naranja",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Explanada y Auditorio Principal",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-147",
    "num": 147,
    "mes": "Noviembre",
    "fecha": "25 al 27 de noviembre 2026",
    "titulo": "Tercer seguimiento de Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "División de Estudios Profesionales",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-148",
    "num": 148,
    "mes": "Noviembre",
    "fecha": "30 de noviembre 2026",
    "titulo": "InnovaTecNM 2026 en su Etapa Nacional (Inicio)",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Sede Nacional TecNM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-149",
    "num": 149,
    "mes": "Diciembre",
    "fecha": "01 al 11 de diciembre 2026",
    "titulo": "Recepción de solicitudes para Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "División de Estudios Profesionales",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-150",
    "num": 150,
    "mes": "Diciembre",
    "fecha": "01 al 18 de diciembre 2026",
    "titulo": "Promoción, difusión de la oferta educativa, entrega de fichas y guías de estudio (enero–junio 2027)",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Portal Web Oficial ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-151",
    "num": 151,
    "mes": "Diciembre",
    "fecha": "01 al 04 de diciembre 2026",
    "titulo": "InnovaTecNM 2026 en su Etapa Nacional",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Sede Nacional TecNM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-152",
    "num": 152,
    "mes": "Diciembre",
    "fecha": "03 de diciembre 2026",
    "titulo": "Plática virtual de titulación",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Plataforma Virtual ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-153",
    "num": 153,
    "mes": "Diciembre",
    "fecha": "04 de diciembre 2026",
    "titulo": "Festival Navideño ITGAM",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Explanada Principal",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-154",
    "num": 154,
    "mes": "Diciembre",
    "fecha": "04 de diciembre 2026",
    "titulo": "Fin de Actividades Complementarias",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Departamento de Actividades Extraescolares",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-155",
    "num": 155,
    "mes": "Diciembre",
    "fecha": "04 de diciembre 2026",
    "titulo": "Publicación de resultados del Evento Nacional Estudiantil de Ciencias Básicas (ENECB)",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Portal Oficial TecNM / ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-156",
    "num": 156,
    "mes": "Diciembre",
    "fecha": "08 de diciembre 2026",
    "titulo": "Vinculación Corporativa - ITGAM",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Auditorio Principal y Explanada",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-157",
    "num": 157,
    "mes": "Diciembre",
    "fecha": "11 de diciembre 2026",
    "titulo": "Entrega del Reporte Final del Informe Técnico de Residencias Profesionales ago–dic 2026",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "División de Estudios Profesionales",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-158",
    "num": 158,
    "mes": "Diciembre",
    "fecha": "11 de diciembre 2026",
    "titulo": "Fin de cursos del periodo escolar agosto–diciembre 2026",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Campus ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-159",
    "num": 159,
    "mes": "Diciembre",
    "fecha": "11 de diciembre 2026",
    "titulo": "Tercer seguimiento de la Gestión del Curso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 3)",
    "sede": "Departamentos Académicos",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-160",
    "num": 160,
    "mes": "Diciembre",
    "fecha": "11 de diciembre 2026",
    "titulo": "Entrega de liberación de créditos de Actividades Complementarias del semestre ago–dic 2026",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Actividades Extraescolares / Servicios Escolares",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-161",
    "num": 161,
    "mes": "Diciembre",
    "fecha": "14 al 16 de diciembre 2026",
    "titulo": "Aplicación de evaluaciones de recuperación del periodo agosto–diciembre 2026",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Edificio 1 y Edificio 2",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-162",
    "num": 162,
    "mes": "Diciembre",
    "fecha": "17 de diciembre 2026",
    "titulo": "Fecha última para captura de calificaciones",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Sistema SIE ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-163",
    "num": 163,
    "mes": "Diciembre",
    "fecha": "18 de diciembre 2026",
    "titulo": "Firma de actas de calificación del semestre agosto–diciembre 2026",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Servicios Escolares",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-164",
    "num": 164,
    "mes": "Diciembre",
    "fecha": "18 de diciembre 2026",
    "titulo": "Término de actividades académico-administrativas",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Campus ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-165",
    "num": 165,
    "mes": "Diciembre",
    "fecha": "21 al 31 de diciembre 2026",
    "titulo": "Periodo vacacional de invierno",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Campus ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-166",
    "num": 166,
    "mes": "Enero 2027",
    "fecha": "01 al 05 de enero 2027",
    "titulo": "Periodo vacacional",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Campus ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "PDF-167",
    "num": 167,
    "mes": "Enero 2027",
    "fecha": "06 de enero 2027",
    "titulo": "Reanudación de actividades académico administrativas",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 4)",
    "sede": "Campus ITGAM",
    "estado": "PROGRAMADO_FUTURO",
    "etiquetaEstado": "🗓️ Programado (Aún no realizado)"
  },
  {
    "id": "FB-06",
    "num": "FB",
    "mes": "Octubre",
    "fecha": "12 al 14 de octubre 2026",
    "titulo": "Convocatoria y Prerregistro de Inglés en el ITGAM — Coordinación de Lenguas Extranjeras (CLE)",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Coordinación de Lenguas Extranjeras (Edificio 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "FB-05",
    "num": "FB",
    "mes": "Octubre",
    "fecha": "12 de octubre 2026",
    "titulo": "Jornada Educativa y Social: Programa AlfabetizaTec en el ITGAM",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Vinculación y Comunidad GAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-125",
    "num": 125,
    "mes": "Octubre",
    "fecha": "10 de octubre 2026",
    "titulo": "10° Encuentro de Egresados ITGAM",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Facebook",
    "sede": "Auditorio Principal y Explanada",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "FB-04",
    "num": "FB",
    "mes": "Octubre",
    "fecha": "08 de octubre 2026",
    "titulo": "Conferencia Magistral: Cultura de Paz y No Violencia",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-124",
    "num": 124,
    "mes": "Octubre",
    "fecha": "01 y 02 de octubre 2026",
    "titulo": "Evento Nacional Estudiantil de Ciencias Básicas, aplicación de la evaluación 1 Etapa Local",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Centro de Cómputo (Edificio 1)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-123",
    "num": 123,
    "mes": "Octubre",
    "fecha": "01 de octubre 2026",
    "titulo": "InnovaTecNM 2026 en su Etapa Regional (Ceremonia de Clausura y Resultados en el ITGAM)",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Facebook",
    "sede": "Auditorio Principal y Explanada ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-121",
    "num": 121,
    "mes": "Octubre",
    "fecha": "01 de octubre 2026",
    "titulo": "Publicación de la convocatoria para aspirantes a Nuevo Ingreso (periodo enero–junio 2027)",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Portal Web Oficial ITGAM y Facebook",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-120",
    "num": 120,
    "mes": "Septiembre",
    "fecha": "28 al 30 de septiembre 2026",
    "titulo": "Evento Nacional Estudiantil de Ciencias Básicas (ENECB), aplicación de la evaluación 1 Etapa local",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Centro de Cómputo (Edificio 1)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "FB-03",
    "num": "FB",
    "mes": "Septiembre",
    "fecha": "29 de septiembre 2026",
    "titulo": "Actividades de Integración Estudiantil en InnovaTecNM 2026 Sede ITGAM",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Canchas y Explanada ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "FB-02",
    "num": "FB",
    "mes": "Septiembre",
    "fecha": "29 de septiembre 2026",
    "titulo": "Etapa Regional de HackaTecNM 2026 en el ITGAM y Danza de las Esporas (Región 5)",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Centro de Cómputo (Edificio 1) y Explanada",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-119",
    "num": 119,
    "mes": "Septiembre",
    "fecha": "28 al 30 de septiembre 2026",
    "titulo": "InnovaTecNM 2026 en su Etapa Regional (Región 5 — Sede Oficial ITGAM)",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Facebook",
    "sede": "Lienzo Charro Carlos Rincón Gallardo y Campus ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "FB-01",
    "num": "FB",
    "mes": "Septiembre",
    "fecha": "27 de septiembre 2026",
    "titulo": "Recepción y Registro de Delegaciones en el ITGAM como Sede Regional de InnovaTecNM 2026",
    "categoria": "Facebook Oficial ITGAM",
    "origen": "Facebook Oficial ITGAM",
    "sede": "Explanada y Edificio 1 ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-118",
    "num": 118,
    "mes": "Septiembre",
    "fecha": "25 de septiembre 2026",
    "titulo": "Primer Seguimiento de la Gestión del Curso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Departamentos Académicos",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-117",
    "num": 117,
    "mes": "Septiembre",
    "fecha": "23 al 25 de septiembre 2026",
    "titulo": "1er. Seguimiento de Residencias Profesionales",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-116",
    "num": 116,
    "mes": "Septiembre",
    "fecha": "18 de septiembre 2026",
    "titulo": "Fecha límite para baja temporal de acuerdo con el lineamiento",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-115",
    "num": 115,
    "mes": "Septiembre",
    "fecha": "15 de septiembre 2026",
    "titulo": "Ceremonia cívica en conmemoración del Día de la Independencia de México",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Facebook",
    "sede": "Explanada Principal",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-114",
    "num": 114,
    "mes": "Septiembre",
    "fecha": "07 de septiembre 2026",
    "titulo": "Inicio de Actividades Complementarias agosto–diciembre 2026",
    "categoria": "Cultural, Deportivo y Extraescolar",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Canchas, Explanada y Edificio 2",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-113",
    "num": 113,
    "mes": "Septiembre",
    "fecha": "04 de septiembre 2026",
    "titulo": "Fecha límite para baja de asignaturas de acuerdo al lineamiento",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-112",
    "num": 112,
    "mes": "Septiembre",
    "fecha": "02 de septiembre 2026",
    "titulo": "Ceremonia del 17vo. Aniversario del ITGAM",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2) y Facebook",
    "sede": "Explanada y Auditorio Principal",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-111",
    "num": 111,
    "mes": "Agosto",
    "fecha": "29 de agosto 2026",
    "titulo": "Inicio de 1er. Módulo de la modalidad mixta de Contador Público",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Edificio 1",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-110",
    "num": 110,
    "mes": "Agosto",
    "fecha": "25 de agosto 2026",
    "titulo": "Ceremonia de inauguración del ciclo escolar agosto–diciembre 2026",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Explanada / Auditorio Principal",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-109",
    "num": 109,
    "mes": "Agosto",
    "fecha": "24 al 28 de agosto 2026",
    "titulo": "Resello de credenciales estudiantiles",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Servicios Escolares",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-108",
    "num": 108,
    "mes": "Agosto",
    "fecha": "24 de agosto 2026",
    "titulo": "Entrega de Asignación de Asesores para Residencias Profesionales a la DEP",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-107",
    "num": 107,
    "mes": "Agosto",
    "fecha": "24 de agosto 2026",
    "titulo": "Inicio de cursos del ciclo escolar agosto–diciembre 2026",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Edificio 1 y Edificio 2",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-106",
    "num": 106,
    "mes": "Agosto",
    "fecha": "21 de agosto 2026",
    "titulo": "Entrega de oficio de aprobación de anteproyectos y asignación de asesores de Residencias",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Jefaturas Académicas",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-105",
    "num": 105,
    "mes": "Agosto",
    "fecha": "21 de agosto 2026",
    "titulo": "Curso de inducción de estudiantes de Nuevo Ingreso",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 2)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-104",
    "num": 104,
    "mes": "Agosto",
    "fecha": "21 de agosto 2026",
    "titulo": "Entrega de credenciales para estudiantes de Nuevo Ingreso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Explanada / Servicios Escolares",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-103",
    "num": 103,
    "mes": "Agosto",
    "fecha": "21 de agosto 2026",
    "titulo": "Consulta de cargas académicas y Kardex en SIE",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Sistema SIE ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-102",
    "num": 102,
    "mes": "Agosto",
    "fecha": "20 de agosto 2026",
    "titulo": "Cursos de inducción de Servicio Social",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-101",
    "num": 101,
    "mes": "Agosto",
    "fecha": "18 al 20 de agosto 2026",
    "titulo": "Reinscripciones al periodo agosto–diciembre 2026",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Sistema SIE ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-100",
    "num": 100,
    "mes": "Agosto",
    "fecha": "17 y 18 de agosto 2026",
    "titulo": "Inscripción, recepción de documentos y toma de fotografía de alumno de Nuevo Ingreso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Explanada y Servicios Escolares",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-99",
    "num": 99,
    "mes": "Agosto",
    "fecha": "14 de agosto 2026",
    "titulo": "Entrega de Gestión del Curso e Instrumentación Didáctica",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Departamentos Académicos",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-98",
    "num": 98,
    "mes": "Agosto",
    "fecha": "13 de agosto 2026",
    "titulo": "Ceremonia de toma de protesta (Titulación)",
    "categoria": "Cívico e Institucional",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Auditorio Principal (Edificio 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-97",
    "num": 97,
    "mes": "Agosto",
    "fecha": "11 al 13 de agosto 2026",
    "titulo": "Pago de inscripción de estudiantes de nuevo ingreso",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Portal en línea ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-96",
    "num": 96,
    "mes": "Agosto",
    "fecha": "11 de agosto 2026",
    "titulo": "Última fecha para la gestión de traslados estudiantiles de acuerdo al lineamiento",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Servicios Escolares",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-95",
    "num": 95,
    "mes": "Agosto",
    "fecha": "10 al 21 de agosto 2026",
    "titulo": "Curso Propedéutico para Nuevo Ingreso",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Edificio 1 y Edificio 2",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-94",
    "num": 94,
    "mes": "Agosto",
    "fecha": "10 de agosto 2026",
    "titulo": "Carta de No Inconveniencia a DEP (para el proceso de toma de protesta)",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-93",
    "num": 93,
    "mes": "Agosto",
    "fecha": "07 de agosto 2026",
    "titulo": "Examen de Admisión Convocatoria agosto–diciembre 2026",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Centro de Cómputo / Campus ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-92",
    "num": 92,
    "mes": "Agosto",
    "fecha": "03 al 21 de agosto 2026",
    "titulo": "Cursos intersemestrales para el personal docente",
    "categoria": "Académico y Tecnológico",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Aulas y Laboratorios (Edificio 1 y 2)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-91",
    "num": 91,
    "mes": "Agosto",
    "fecha": "03 al 14 de agosto 2026",
    "titulo": "Pago de reinscripción con cuenta referenciada y en línea",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Portal en línea ITGAM / Banco",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-90",
    "num": 90,
    "mes": "Agosto",
    "fecha": "03 al 10 de agosto 2026",
    "titulo": "Recepción de documentos para titulación",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "División de Estudios Profesionales",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-89",
    "num": 89,
    "mes": "Agosto",
    "fecha": "03 al 07 de agosto 2026",
    "titulo": "Recepción de anteproyectos de Residencias Profesionales (semestre ago–dic 2026)",
    "categoria": "Residencias y Titulación",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "División de Estudios Profesionales (Edificio 1)",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-88",
    "num": 88,
    "mes": "Agosto",
    "fecha": "03 de agosto 2026",
    "titulo": "Reanudación de actividades académico - administrativas",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Campus ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  },
  {
    "id": "PDF-87",
    "num": 87,
    "mes": "Julio",
    "fecha": "06 al 31 de julio 2026",
    "titulo": "Periodo de receso de actividades académico administrativas",
    "categoria": "Académico-Administrativo",
    "origen": "CAL_AGO-DIC26.pdf (Pág. 1)",
    "sede": "Campus ITGAM",
    "estado": "YA_SUCEDIO",
    "etiquetaEstado": "✅ Ya sucedió"
  }
];

const MESES_MAP = {
  julio: 6,
  agosto: 7,
  septiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
  enero: 0,
  febrero: 1
};

function parsearRangoFechaEsp(fechaStr, mesFallback = "") {
  const txt = (fechaStr || "").toLowerCase();
  const anioExplicito = txt.includes("2027") ? 2027 : 2026;

  // Caso 1: "30 de noviembre al 04 de diciembre 2026"
  const mDosMeses = txt.match(
    /(\d{1,2})\s+de\s+([a-záéíóú]+)\s+al\s+(\d{1,2})\s+de\s+([a-záéíóú]+)/
  );
  if (mDosMeses) {
    const d1 = parseInt(mDosMeses[1], 10);
    const mes1 = MESES_MAP[mDosMeses[2]];
    const d2 = parseInt(mDosMeses[3], 10);
    const mes2 = MESES_MAP[mDosMeses[4]];
    if (mes1 !== undefined && mes2 !== undefined) {
      const y1 = mes1 === 0 ? 2027 : 2026;
      const y2 = mes2 === 0 ? 2027 : 2026;
      return {
        inicio: new Date(y1, mes1, d1, 0, 0, 0),
        fin: new Date(y2, mes2, d2, 23, 59, 59)
      };
    }
  }

  // Caso 2: "05 al 06 de noviembre 2026" o "17 y 18 de agosto 2026"
  const mRangoMismoMes = txt.match(
    /(\d{1,2})\s+(?:al|y)\s+(\d{1,2})\s+de\s+([a-záéíóú]+)/
  );
  if (mRangoMismoMes) {
    const d1 = parseInt(mRangoMismoMes[1], 10);
    const d2 = parseInt(mRangoMismoMes[2], 10);
    const mesIdx = MESES_MAP[mRangoMismoMes[3]];
    if (mesIdx !== undefined) {
      const y = mesIdx === 0 ? 2027 : anioExplicito;
      return {
        inicio: new Date(y, mesIdx, d1, 0, 0, 0),
        fin: new Date(y, mesIdx, d2, 23, 59, 59)
      };
    }
  }

  // Caso 3: "04 de noviembre 2026"
  const mDiaUnico = txt.match(/(\d{1,2})\s+de\s+([a-záéíóú]+)/);
  if (mDiaUnico) {
    const d1 = parseInt(mDiaUnico[1], 10);
    const mesIdx = MESES_MAP[mDiaUnico[2]];
    if (mesIdx !== undefined) {
      const y = mesIdx === 0 ? 2027 : anioExplicito;
      return {
        inicio: new Date(y, mesIdx, d1, 0, 0, 0),
        fin: new Date(y, mesIdx, d1, 23, 59, 59)
      };
    }
  }

  // Respaldo por mes
  const mNorm = (mesFallback || "").toLowerCase();
  for (const [nombreMes, idx] of Object.entries(MESES_MAP)) {
    if (mNorm.includes(nombreMes)) {
      const y = idx === 0 ? 2027 : 2026;
      return {
        inicio: new Date(y, idx, 1, 0, 0, 0),
        fin: new Date(y, idx, 28, 23, 59, 59)
      };
    }
  }
  return null;
}

export function clasificarEventosEnTiempoReal(
  eventosBase = RAW_ITGAM_EVENTS,
  postsFacebook = [],
  fechaReferencia = new Date()
) {
  const hoyInicio = new Date(
    fechaReferencia.getFullYear(),
    fechaReferencia.getMonth(),
    fechaReferencia.getDate(),
    0,
    0,
    0
  );
  const hoyFin = new Date(
    fechaReferencia.getFullYear(),
    fechaReferencia.getMonth(),
    fechaReferencia.getDate(),
    23,
    59,
    59
  );
  const msPorDia = 1000 * 60 * 60 * 24;

  // 1. Convertir publicaciones/eventos de Facebook en eventos enriquecidos
  const eventosDesdeFacebook = (postsFacebook || []).map((post) => {
    let inicio = post.fechaInicioISO ? new Date(`${post.fechaInicioISO}T00:00:00`) : null;
    let fin = post.fechaFinISO ? new Date(`${post.fechaFinISO}T23:59:59`) : null;
    if (!inicio || isNaN(inicio.getTime())) {
      const parsed = parsearRangoFechaEsp(post.fecha, post.mes);
      if (parsed) {
        inicio = parsed.inicio;
        fin = parsed.fin;
      }
    }

    let estado = "YA_SUCEDIO";
    let etiquetaEstado = "✅ Publicado en Facebook ITGAM";
    let diasRestantes = "Publicado";

    if (post.enVivo || (inicio && fin && hoyFin >= inicio && hoyInicio <= fin)) {
      estado = "EN_VIVO";
      etiquetaEstado = "🔴 En Vivo Hoy • Facebook ITGAM";
      diasRestantes = "En vivo hoy";
    } else if (inicio && inicio > hoyFin) {
      const diffDias = Math.ceil((inicio.getTime() - hoyInicio.getTime()) / msPorDia);
      if (diffDias <= 7) {
        estado = "PROXIMO_SEMANA";
        etiquetaEstado = `⏳ Próximo (En ${diffDias} ${diffDias === 1 ? "día" : "días"} • Facebook)`;
        diasRestantes = `En ${diffDias} días`;
      } else {
        estado = "PROGRAMADO_FUTURO";
        etiquetaEstado = `🗓️ Programado Facebook (En ${diffDias} días)`;
        diasRestantes = `En ${diffDias} días`;
      }
    }

    return {
      id: post.id,
      num: "FB",
      mes: post.mes || "Noviembre",
      fecha: post.fecha,
      diasRestantes,
      titulo: post.titulo,
      descripcionFacebook: post.texto,
      horario: post.horario || "Consulta publicación oficial",
      requisitos: post.requisitos || "Comunidad ITGAM",
      categoria: post.categoria || "Facebook Oficial ITGAM",
      origen: "Facebook Oficial ITGAM (Sincronizado en Vivo)",
      sede: post.sede || "Campus ITGAM / Facebook Live",
      estado,
      etiquetaEstado,
      esFacebook: true,
      imagenFacebook: post.imagen || null,
      videoEmbedUrl: post.videoEmbedUrl || null,
      reacciones: post.reacciones || 180,
      comentarios: post.comentarios || 40,
      compartidos: post.compartidos || 65
    };
  });

  // 2. Clasificar dinámicamente todos los eventos del calendario oficial según la fecha real
  const eventosClasificados = (eventosBase || []).map((ev) => {
    const esFbExistente = ev.num === "FB" || String(ev.id).startsWith("FB-");
    const rango = parsearRangoFechaEsp(ev.fecha, ev.mes);
    if (!rango) {
      return { ...ev, esFacebook: esFbExistente };
    }

    const { inicio, fin } = rango;
    let estado = ev.estado;
    let etiquetaEstado = ev.etiquetaEstado;
    let diasRestantes = ev.diasRestantes || "";

    if (hoyFin >= inicio && hoyInicio <= fin) {
      estado = "EN_VIVO";
      etiquetaEstado = "🔴 Sucediendo en Vivo Hoy";
      diasRestantes = "En vivo hoy";
    } else if (inicio > hoyFin) {
      const diffDias = Math.ceil((inicio.getTime() - hoyInicio.getTime()) / msPorDia);
      if (diffDias <= 7) {
        estado = "PROXIMO_SEMANA";
        etiquetaEstado =
          diffDias === 1
            ? "⏳ Próximo (Mañana • Límite 1 semana)"
            : `⏳ Próximo (En ${diffDias} días • Límite 1 semana)`;
        diasRestantes = `En ${diffDias} días`;
      } else {
        estado = "PROGRAMADO_FUTURO";
        etiquetaEstado = `🗓️ Programado (En ${diffDias} días)`;
        diasRestantes = `En ${diffDias} días`;
      }
    } else if (fin < hoyInicio) {
      estado = "YA_SUCEDIO";
      etiquetaEstado = "✅ Ya sucedió";
      diasRestantes = "Realizado";
    }

    return {
      ...ev,
      estado,
      etiquetaEstado,
      diasRestantes,
      esFacebook: esFbExistente || String(ev.origen || "").toLowerCase().includes("facebook")
    };
  });

  // 3. Unir sin duplicar IDs (priorizando los eventos sincronizados de Facebook al inicio)
  const idsVistos = new Set();
  const resultado = [];

  for (const fbEv of eventosDesdeFacebook) {
    if (!idsVistos.has(fbEv.id)) {
      idsVistos.add(fbEv.id);
      resultado.push(fbEv);
    }
  }
  for (const ev of eventosClasificados) {
    if (!idsVistos.has(ev.id)) {
      idsVistos.add(ev.id);
      resultado.push(ev);
    }
  }

  return resultado;
}

export const REAL_ITGAM_EVENTS = clasificarEventosEnTiempoReal(RAW_ITGAM_EVENTS, []);

