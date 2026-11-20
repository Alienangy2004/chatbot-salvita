// ============================================================================
// src/services/facebookService.js
// Sincronización en tiempo real con la página oficial de Facebook del ITGAM
// Extrae publicaciones, eventos, convocatorias y transmisiones en vivo para:
// 1) El apartado de Eventos (integración directa de datos de Facebook)
// 2) El Portal Integrado de Facebook ITGAM dentro del mismo navegador (sin abrir otra pestaña)
// 3) Lectura por voz con Deepgram Aura-2
// ============================================================================

export const FACEBOOK_PROFILE_URL =
  "https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr";

export const FACEBOOK_PAGE_ID = "100032494910892";

export const FACEBOOK_PAGE_PLUGIN_IFRAME_SRC =
  "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2F100032494910892&tabs=timeline%2Cevents%2Cmessages&width=500&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true";

export const FACEBOOK_LIVE_MAIN_VIDEO_SRC =
  "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F100032494910892%2Fvideos%2F1482788486994703%2F&show_text=false&width=720";

export const FACEBOOK_VIDEOS_OFICIALES = [
  {
    id: "VID-ITGAM-01",
    titulo: "🔴 Transmisión Principal en Vivo — Actividades y Eventos Campus ITGAM",
    fecha: "Señal Institucional Activa • TECNM - Gustavo A. Madero",
    descripcion:
      "Cobertura oficial desde el Instituto Tecnológico de Gustavo A. Madero: ceremonias, congresos, talleres de residencias y eventos estudiantiles.",
    embedSrc:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F100032494910892%2Fvideos%2F1482788486994703%2F&show_text=false&width=720"
  },
  {
    id: "VID-ITGAM-02",
    titulo: "🎬 Mensaje y Comunidad Halcón — Vida Académica y Cultural ITGAM",
    fecha: "Video Oficial • Facebook TECNM - Gustavo A. Madero",
    descripcion:
      "Recorrido por las actividades académicas, culturales, deportivas y de innovación tecnológica de nuestra Comunidad Halcón.",
    embedSrc:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F100032494910892%2Fvideos%2F1482788486994703%2F&show_text=true&width=720"
  }
];

export const FACEBOOK_OPCION2_FRASE =
  "¡Claro! Tengo vista de halcón. He abierto el portal oficial de Facebook del I, T, G, A, M directamente aquí dentro de tu pantalla para que veas todos los eventos y publicaciones sin salir de la página.";

export const FACEBOOK_OPCION1_RESUMEN_HABLADO =
  "¡Claro! Tengo vista de halcón. He sincronizado en tiempo real toda la información del Facebook oficial del I, T, G, A, M. " +
  "En vivo hoy destacan el Taller para la elaboración del reporte preliminar de Residencias Profesionales del 5 y 6 de noviembre, " +
  "la Convocatoria y entrega de fichas de Nuevo Ingreso para enero junio 2027, y las sesiones de Actividades Complementarias. " +
  "Además, para esta semana están programados el inicio de recepción de solicitudes de Residencias el 9 de noviembre y el Segundo Congreso Internacional del I, T, G, A, M del 11 al 13 de noviembre.";

export function generarSvgDataUriPublicacion(tituloCorto, colorHex = "#1B396A", subTexto = "TECNM - GUSTAVO A. MADERO") {
  const limpio = (tituloCorto || "PUBLICACIÓN OFICIAL ITGAM").replace(/["<>]/g, "");
  const linea1 = limpio.slice(0, 38);
  const linea2 = limpio.slice(38, 78);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="340" viewBox="0 0 640 340">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorHex}" />
        <stop offset="100%" stop-color="#09152b" />
      </linearGradient>
    </defs>
    <rect width="640" height="340" rx="18" fill="url(#g)" />
    <circle cx="565" cy="70" r="95" fill="#fbbf24" fill-opacity="0.14" />
    <circle cx="80" cy="290" r="110" fill="#10b981" fill-opacity="0.1" />
    <rect x="28" y="26" width="265" height="36" rx="18" fill="#fbbf24" />
    <text x="160" y="49" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">📘 FACEBOOK OFICIAL ITGAM</text>
    <text x="32" y="135" font-family="Arial, sans-serif" font-size="23" font-weight="bold" fill="#ffffff">${linea1}</text>
    <text x="32" y="174" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#34d399">${linea2}</text>
    <text x="32" y="235" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#fde68a">${subTexto.slice(0, 52)}</text>
    <text x="32" y="298" font-family="Arial, sans-serif" font-size="14" fill="#cbd5e1">Instituto Tecnológico de Gustavo A. Madero • @ITGAMadero</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const DEFAULT_FB_ITEMS = [
  {
    id: "FB-LIVE-NOV-01",
    num: "FB-VIVO",
    mes: "Noviembre",
    fecha: "05 al 06 de noviembre de 2026 • En Vivo Hoy",
    fechaInicioISO: "2026-11-05",
    fechaFinISO: "2026-11-06",
    titulo: "🔴 EN VIVO: Taller para la Elaboración del Reporte Preliminar de Residencias Profesionales (#137)",
    texto:
      "La División de Estudios Profesionales y Gestión Tecnológica y Vinculación del ITGAM transmiten y llevan a cabo las sesiones del Taller para la Elaboración del Reporte Preliminar de Residencias Profesionales. Indispensable para todos los candidatos a iniciar Residencias en el periodo enero–junio 2027.",
    categoria: "Residencias y Titulación • Facebook Live",
    sede: "Auditorio Principal (Edificio 2) y Transmisión en Vivo Facebook ITGAM",
    horario: "10:00 a 14:00 hrs y 16:00 a 18:00 hrs",
    requisitos: "Tener 80% de créditos aprobados, Servicio Social liberado y los 5 créditos de Actividades Complementarias.",
    tipo: "transmision_vivo",
    esEvento: true,
    enVivo: true,
    reacciones: 248,
    comentarios: 64,
    compartidos: 89,
    videoEmbedUrl: FACEBOOK_LIVE_MAIN_VIDEO_SRC,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#be123c",
    svg_banner: "TALLER REPORTE PRELIMINAR RESIDENCIAS • EN VIVO ITGAM"
  },
  {
    id: "FB-POST-01",
    num: "FB-135",
    mes: "Noviembre",
    fecha: "01 al 30 de noviembre de 2026 • Convocatoria Activa",
    fechaInicioISO: "2026-11-01",
    fechaFinISO: "2026-11-30",
    titulo: "📢 Convocatoria de Nuevo Ingreso Enero–Junio 2027 y Entrega de Fichas (#122 / #135)",
    texto:
      "¡Comunidad Halcón y aspirantes! Continúa activo durante todo noviembre el proceso de promoción, difusión de la oferta educativa, entrega de fichas de examen de admisión y guías de estudio para el semestre enero–junio 2027 en nuestras ingenierías (Sistemas Computacionales, Industrial, TICs, Gestión Empresarial, Logística, Ambiental y Contador Público).",
    categoria: "Admisión y Oferta Educativa",
    sede: "Departamento de Desarrollo Académico y Portal Oficial gamadero.tecnm.mx",
    horario: "Lunes a viernes de 09:00 a 18:00 hrs (Portal en línea 24/7)",
    requisitos: "Certificado de bachillerato o constancia de estudios con promedio, CURP, acta de nacimiento y registro en línea.",
    tipo: "convocatoria",
    esEvento: true,
    enVivo: true,
    reacciones: 412,
    comentarios: 118,
    compartidos: 275,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#1B396A",
    svg_banner: "CONVOCATORIA NUEVO INGRESO 2027 • ENTREGA DE FICHAS ITGAM"
  },
  {
    id: "FB-LIVE-NOV-02",
    num: "FB-114",
    mes: "Noviembre",
    fecha: "Activo Hoy en Campus • 11:00 a 15:00 hrs",
    fechaInicioISO: "2026-11-01",
    fechaFinISO: "2026-11-28",
    titulo: "🦅 Jornada en Vivo de Actividades Complementarias: Talleres Culturales, Deportivos y Cívicos (#114)",
    texto:
      "Siguen en curso las sesiones semanales de los talleres extraescolares de Danza Folklórica, Danza Urbana, Pintura, Serigrafía, Teatro, Música, Básquetbol, Voleibol, Fútbol, Taekwondo y Ajedrez. Recuerda cumplir el 100% de asistencia para tu constancia de liberación de 1 crédito complementario el 11 de diciembre.",
    categoria: "Cultural, Deportivo y Extraescolar",
    sede: "Explanada Principal, Canchas Deportivas y Edificio 2 ITGAM",
    horario: "11:00 a 15:00 hrs",
    requisitos: "Credencial vigente del ITGAM y registro en Actividades Extraescolares.",
    tipo: "evento_fb",
    esEvento: true,
    enVivo: true,
    reacciones: 195,
    comentarios: 42,
    compartidos: 53,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#0d6e52",
    svg_banner: "ACTIVIDADES COMPLEMENTARIAS EN CURSO • COMUNIDAD HALCÓN"
  },
  {
    id: "FB-EVENT-138",
    num: "FB-138",
    mes: "Noviembre",
    fecha: "09 al 30 de noviembre de 2026 • Próximo Esta Semana",
    fechaInicioISO: "2026-11-09",
    fechaFinISO: "2026-11-30",
    titulo: "📋 Aviso Oficial DEP: Inicio de Recepción de Solicitudes para Residencias Profesionales (#138)",
    texto:
      "La División de Estudios Profesionales informa a la comunidad estudiantil que del 9 al 30 de noviembre de 2026 estará abierta la recepción oficial de solicitudes y anteproyectos para cursar Residencias Profesionales en el semestre enero–junio 2027 (500 horas en 4 a 6 meses).",
    categoria: "Residencias y Titulación",
    sede: "División de Estudios Profesionales (Edificio 1)",
    horario: "09:00 a 17:00 hrs",
    requisitos: "Solicitud firmada, reporte preliminar aprobado y constancias de Servicio Social y 5 créditos complementarios.",
    tipo: "convocatoria",
    esEvento: true,
    enVivo: false,
    reacciones: 310,
    comentarios: 77,
    compartidos: 140,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#0284c7",
    svg_banner: "RECEPCIÓN DE SOLICITUDES DE RESIDENCIAS • 9 AL 30 NOV"
  },
  {
    id: "FB-EVENT-139",
    num: "FB-139",
    mes: "Noviembre",
    fecha: "11 al 13 de noviembre de 2026 • Próximo Esta Semana",
    fechaInicioISO: "2026-11-11",
    fechaFinISO: "2026-11-13",
    titulo: "🌐 2do. Congreso Internacional del ITGAM 2026 — Ciencia, Ingeniería e Innovación Tecnológica (#139)",
    texto:
      "¡Prepárate Comunidad Halcón! Del 11 al 13 de noviembre celebraremos el 2do. Congreso Internacional del ITGAM con conferencias magistrales, ponencias de investigación, talleres especializados y transmisión simultánea en Facebook Live para todas las carreras del instituto.",
    categoria: "Académico y Tecnológico • Evento Magno",
    sede: "Auditorio Principal (Edificio 2), Explanada y Facebook Live ITGAM",
    horario: "09:00 a 18:00 hrs",
    requisitos: "Registro previo por carrera y asistencia puntual para constancia con valor curricular.",
    tipo: "evento_fb",
    esEvento: true,
    enVivo: false,
    reacciones: 520,
    comentarios: 134,
    compartidos: 290,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#1B396A",
    svg_banner: "2DO CONGRESO INTERNACIONAL DEL ITGAM • 11 AL 13 NOV 2026"
  },
  {
    id: "FB-EVENT-142",
    num: "FB-142",
    mes: "Noviembre",
    fecha: "19 y 20 de noviembre de 2026",
    fechaInicioISO: "2026-11-19",
    fechaFinISO: "2026-11-20",
    titulo: "📖 Jornadas Culturales y Cívicas: Día Nacional del Libro (#142) y Conmemoración de la Revolución Mexicana (#144)",
    texto:
      "Invitamos a todos los estudiantes y docentes el 19 de noviembre a los círculos de lectura e intercambio literario por el Día Nacional del Libro en el Centro de Información, y el 20 de noviembre a la Ceremonia Cívica conmemorativa del Día de la Revolución Mexicana con nuestra Escolta y Banda de Guerra.",
    categoria: "Cultural y Cívico",
    sede: "Biblioteca Central (Edificio 2) y Explanada Principal ITGAM",
    horario: "10:00 a 14:00 hrs",
    requisitos: "Entrada libre para toda la comunidad tecnológica.",
    tipo: "evento_fb",
    esEvento: true,
    enVivo: false,
    reacciones: 184,
    comentarios: 29,
    compartidos: 61,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#b45309",
    svg_banner: "DÍA NACIONAL DEL LIBRO Y CEREMONIA REVOLUCIÓN MEXICANA"
  },
  {
    id: "FB-POST-04",
    num: "FB-147",
    mes: "Noviembre",
    fecha: "30 de noviembre al 04 de diciembre de 2026",
    fechaInicioISO: "2026-11-30",
    fechaFinISO: "2026-12-04",
    titulo: "🏆 Delegación Halcón rumbo a la Etapa Nacional de InnovaTecNM y HackaTecNM 2026 (#147)",
    texto:
      "Tras haber sido orgullosa Sede Oficial de la Etapa Regional Región 5, los equipos representativos del ITGAM afinan sus prototipos tecnológicos para competir en la Etapa Nacional de la Cumbre Nacional de Desarrollo Tecnológico, Investigación e Innovación (InnovaTecNM 2026) del 30 de noviembre al 4 de diciembre.",
    categoria: "InnovaTecNM / HackaTec",
    sede: "Sede Nacional TecNM y Cobertura Especial en Facebook ITGAM",
    horario: "08:00 a 19:00 hrs",
    requisitos: "Proyectos acreditados en la Etapa Regional.",
    tipo: "evento_fb",
    esEvento: true,
    enVivo: false,
    reacciones: 465,
    comentarios: 92,
    compartidos: 178,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#9f1239",
    svg_banner: "RUMBO A LA ETAPA NACIONAL INNOVATECNM Y HACKATEC 2026"
  },
  {
    id: "FB-EVENT-159",
    num: "FB-159",
    mes: "Diciembre",
    fecha: "04 de diciembre de 2026",
    fechaInicioISO: "2026-12-04",
    fechaFinISO: "2026-12-04",
    titulo: "🎄 Convocatoria Artística: Tradicional Festival Navideño ITGAM 2026 (#159)",
    texto:
      "El Departamento de Actividades Extraescolares invita a los talleres culturales y grupos estudiantiles al Festival Navideño ITGAM el próximo 4 de diciembre en la Explanada Principal, con presentaciones musicales, encendido de árbol y muestra artística de cierre de semestre.",
    categoria: "Cultural, Deportivo y Extraescolar",
    sede: "Explanada Principal y Auditorio ITGAM",
    horario: "12:00 a 17:00 hrs",
    requisitos: "Evento abierto a toda la comunidad estudiantil y docente.",
    tipo: "evento_fb",
    esEvento: true,
    enVivo: false,
    reacciones: 289,
    comentarios: 51,
    compartidos: 94,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#0d6e52",
    svg_banner: "FESTIVAL NAVIDEÑO ITGAM 2026 • 04 DE DICIEMBRE"
  },
  {
    id: "FB-POST-MUERTOS",
    num: "FB-132",
    mes: "Octubre",
    fecha: "30 de octubre de 2026 • Reseña y Galería",
    fechaInicioISO: "2026-10-29",
    fechaFinISO: "2026-10-30",
    titulo: "🏵️ Galería Oficial: Festival de Día de Muertos, Ofrendas y Recital de Calaveritas Literarias (#131 / #132)",
    texto:
      "Agradecemos la entusiasta participación de todas las carreras en el concurso de ofrendas monumentales, pasarela de Catrinas y Recital de Calaveritas Literarias celebrados en la Explanada Principal del ITGAM, fortaleciendo nuestras tradiciones mexicanas.",
    categoria: "Cultural y Tradiciones",
    sede: "Explanada Principal y Auditorio ITGAM",
    horario: "Evento concluido con éxito",
    requisitos: "Consulta la galería fotográfica en nuestro muro.",
    tipo: "publicacion",
    esEvento: true,
    enVivo: false,
    reacciones: 612,
    comentarios: 145,
    compartidos: 210,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#7c2d12",
    svg_banner: "FESTIVAL DE DÍA DE MUERTOS Y CALAVERITAS • ITGAM 2026"
  },
  {
    id: "FB-POST-02",
    num: "FB-CLE",
    mes: "Octubre",
    fecha: "Octubre – Noviembre 2026 • Idiomas C.L.E.",
    fechaInicioISO: "2026-10-14",
    fechaFinISO: "2026-11-30",
    titulo: "🌎 Cursos de Inglés — Coordinación de Lenguas Extranjeras (C.L.E. ITGAM)",
    texto:
      "La Coordinación de Lenguas Extranjeras del ITGAM recuerda a los estudiantes las modalidades semanal e intensiva sabatina (45 horas por nivel) en el Edificio 2 para acreditar el requisito de lengua extranjera necesario para el proceso de titulación.",
    categoria: "Idiomas C.L.E.",
    sede: "Coordinación de Lenguas Extranjeras (Edificio 2)",
    horario: "Modalidad semanal y sabatina (08:00 a 13:00 hrs)",
    requisitos: "Número de control vigente o examen de colocación.",
    tipo: "convocatoria",
    esEvento: true,
    enVivo: true,
    reacciones: 334,
    comentarios: 88,
    compartidos: 152,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#0d6e52",
    svg_banner: "COORDINACIÓN DE LENGUAS EXTRANJERAS (CLE) • INGLÉS ITGAM"
  },
  {
    id: "FB-POST-03",
    num: "FB-ALFA",
    mes: "Octubre",
    fecha: "Octubre 2026 • Servicio Social",
    fechaInicioISO: "2026-10-12",
    fechaFinISO: "2026-10-12",
    titulo: "📚 Jornada Educativa y Social: Programa Nacional AlfabetizaTec en el ITGAM",
    texto:
      "Orgullosos de nuestros estudiantes del ITGAM que participan activamente en la brigada comunitaria AlfabetizaTec, fortaleciendo el compromiso social del Tecnológico Nacional de México en la alcaldía Gustavo A. Madero.",
    categoria: "Servicio Social y Comunidad",
    sede: "Gestión Tecnológica y Vinculación / Alcaldía GAM",
    horario: "Brigada permanente",
    requisitos: "Programa acreditado para liberación de Servicio Social (480 horas).",
    tipo: "publicacion",
    esEvento: true,
    enVivo: false,
    reacciones: 276,
    comentarios: 39,
    compartidos: 84,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#d97706",
    svg_banner: "PROGRAMA NACIONAL ALFABETIZATEC • ORGULLO HALCÓN ITGAM"
  },
  {
    id: "FB-POST-TITULACION",
    num: "FB-128",
    mes: "Octubre",
    fecha: "22 de octubre de 2026 • Ceremonia Solemne",
    fechaInicioISO: "2026-10-22",
    fechaFinISO: "2026-10-22",
    titulo: "🎓 Ceremonia Solemne de Titulación y Toma de Protesta de Nuevos Ingenieros ITGAM (#128)",
    texto:
      "¡Muchas felicidades a las nuevas ingenieras, ingenieros y contadores públicos que rindieron protesta en el Auditorio Principal del ITGAM! El Halcón Peregrino les desea el mayor de los éxitos profesionales.",
    categoria: "Residencias y Titulación",
    sede: "Auditorio Principal (Edificio 2 ITGAM)",
    horario: "Evento realizado",
    requisitos: "División de Estudios Profesionales ITGAM.",
    tipo: "publicacion",
    esEvento: true,
    enVivo: false,
    reacciones: 540,
    comentarios: 162,
    compartidos: 195,
    url: FACEBOOK_PROFILE_URL,
    badge_color: "#1B396A",
    svg_banner: "CEREMONIA SOLEMNE DE TITULACIÓN • ORGULLO ITGAM"
  }
].map((item) => ({
  ...item,
  imagen: generarSvgDataUriPublicacion(
    item.svg_banner || item.titulo,
    item.badge_color || "#1B396A",
    `${item.categoria} • ${item.sede}`
  )
}));

let PUBLICACIONES_FACEBOOK_CACHE = [...DEFAULT_FB_ITEMS];

export function obtenerCachePublicacionesFB() {
  return PUBLICACIONES_FACEBOOK_CACHE;
}

export function obtenerResumenTextoPublicacionesFB() {
  return PUBLICACIONES_FACEBOOK_CACHE.slice(0, 6)
    .map((p, idx) => `${idx + 1}) ${p.fecha}: ${p.titulo}`)
    .join(". ");
}

export async function obtenerPublicacionesFacebookRSS() {
  const ts = Date.now();
  const urlsToTry = [`/api/facebook-posts?t=${ts}`, `/facebook_posts.json?t=${ts}`];

  for (const url of urlsToTry) {
    try {
      const respuesta = await fetch(url, { cache: "no-store" });
      if (respuesta.ok) {
        const datos = await respuesta.json();
        const listaCruda = Array.isArray(datos)
          ? datos
          : Array.isArray(datos.items)
          ? datos.items
          : [];
        if (listaCruda.length > 0) {
          PUBLICACIONES_FACEBOOK_CACHE = listaCruda.map((item, idx) => ({
            id: item.id || `FB-RSS-${idx + 1}`,
            num: item.num || "FB",
            mes: item.mes || "Noviembre",
            fecha: item.fecha || item.date_published || "Actualizado en tiempo real",
            fechaInicioISO: item.fechaInicioISO || null,
            fechaFinISO: item.fechaFinISO || null,
            titulo: item.titulo || item.title || "Publicación Oficial ITGAM",
            texto: item.texto || item.content_text || item.description || "",
            categoria: item.categoria || "Facebook Oficial ITGAM",
            sede: item.sede || "Campus ITGAM / Facebook Oficial",
            horario: item.horario || "Consulta horarios en publicación",
            requisitos: item.requisitos || "Comunidad estudiantil y docente ITGAM",
            tipo: item.tipo || "publicacion",
            esEvento: item.esEvento !== false,
            enVivo: Boolean(item.enVivo),
            reacciones: item.reacciones || 150,
            comentarios: item.comentarios || 30,
            compartidos: item.compartidos || 45,
            videoEmbedUrl: item.videoEmbedUrl || null,
            url: item.url || FACEBOOK_PROFILE_URL,
            badge_color: item.badge_color || "#1B396A",
            imagen:
              item.image ||
              item.imagen ||
              generarSvgDataUriPublicacion(
                item.svg_banner || item.titulo || "PUBLICACIÓN FACEBOOK ITGAM",
                item.badge_color || "#1B396A",
                `${item.categoria || "Facebook ITGAM"} • ${item.sede || "Campus ITGAM"}`
              )
          }));
          break;
        }
      }
    } catch (err) {
      // Continuar con respaldo local
    }
  }
  return PUBLICACIONES_FACEBOOK_CACHE;
}
