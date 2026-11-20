// ============================================================================
// src/data/coursesData.js
// Catálogo oficial de 18 talleres extraescolares, culturales, deportivos, cívicos, CLE y TI
// ============================================================================

export const ITGAM_COURSES = [
  { nombre: "Taller de Pintura (Grupos 1 y 2)", tipo: "Cultural", horario: "Lunes 11:00-13:00 y 13:00-15:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Serigrafía (Grupos 1 y 2)", tipo: "Cultural", horario: "Martes 11:00-13:00 y 13:00-15:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Cartonería Tradicional", tipo: "Cultural", horario: "Miércoles 11:00-13:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Dibujo Artístico", tipo: "Cultural", horario: "Jueves 11:00-13:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Lettering y Diseño Tipográfico", tipo: "Cultural", horario: "Viernes 11:00-13:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Teatro Universitario", tipo: "Cultural", horario: "Lunes y Miércoles 13:00-15:00 hrs", cupo: "25 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Danza Folklórica Mexicana", tipo: "Cultural", horario: "Lun/Jue o Mar/Vie 13:00-15:00 hrs", cupo: "25 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Danza Urbana (Mixta y Femenina)", tipo: "Cultural", horario: "Sábados 10:00-12:00 y 12:00-14:00 hrs", cupo: "25 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Baile Salsa", tipo: "Cultural", horario: "Miércoles 13:00-15:00 o Sábados 08:00-10:00 hrs", cupo: "25 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Taller de Música e Instrumentos", tipo: "Cultural", horario: "Lunes y Miércoles 09:00-11:00 hrs", cupo: "15 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Fútbol Representativo (Grupos 1 y 2)", tipo: "Deportivo", horario: "Lunes o Miércoles 13:00-15:00 hrs", cupo: "35 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Certificado médico ITGAM, seguro facultativo y ropa deportiva" },
  { nombre: "Básquetbol (Grupos 1 y 2)", tipo: "Deportivo", horario: "Martes o Jueves 13:00-15:00 hrs", cupo: "35 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Certificado médico ITGAM, seguro facultativo y ropa deportiva" },
  { nombre: "Voleibol Mixto (Grupos 1 y 2)", tipo: "Deportivo", horario: "Miércoles 11:00-13:00 o Viernes 13:00-15:00 hrs", cupo: "35 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Certificado médico ITGAM, seguro facultativo y cédula" },
  { nombre: "Ajedrez Estratégico (Grupos 1 y 2)", tipo: "Deportivo", horario: "Lun/Vie o Mié/Vie 13:00-15:00 hrs", cupo: "30 alumnos", creditos: "1 crédito (80% asistencia)", requisitos: "Correo institucional y Carta Responsiva" },
  { nombre: "Banda de Guerra y Escolta Oficial ITGAM", tipo: "Cívico", horario: "Sábados 09:00-12:00 hrs", cupo: "35 alumnos", creditos: "1 crédito cívico", requisitos: "Correo institucional y asistencia a ceremonias cívicas" },
  { nombre: "Cursos de Inglés Regular e Intensivo (C.L.E.)", tipo: "Idiomas CLE", horario: "Semanal o Sabatino (45 horas por nivel)", cupo: "Abierto a alumnos y externos", creditos: "Requisito de Titulación", requisitos: "Prerregistro en CLE (Edificio 2) y pago referenciado" },
  { nombre: "Taller de Visión Artificial con Python", tipo: "Tecnológico", horario: "Miércoles 12:00-15:00 hrs (Lab Cómputo 2 - Edificio 1)", cupo: "25 alumnos", creditos: "1 crédito académico (20 hrs)", requisitos: "Número de control vigente y llevar laptop" },
  { nombre: "Taller de Elaboración de Reporte Preliminar de Residencias", tipo: "Tecnológico", horario: "05 y 06 de noviembre 2026 (#137 Calendario Oficial)", cupo: "Candidatos a Residencia", creditos: "Requisito de Residencias", requisitos: "Haber cursado inducción del 04 de noviembre (#136)" }
];

export const COURSE_FILTER_CATEGORIES = [
  { key: "ALL", label: "Todos los Cursos (18)" },
  { key: "Cultural", label: "🎨 Culturales Extraescolares" },
  { key: "Deportivo", label: "⚽ Deportivos Extraescolares" },
  { key: "Cívico", label: "🎺 Cívicos y Voluntariado" },
  { key: "Idiomas CLE", label: "🌎 Inglés (C.L.E.)" },
  { key: "Tecnológico", label: "💻 Cursos Académicos y TI" }
];
