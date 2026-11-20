// ============================================================================
// src/components/CursosComplementarias.jsx
// Pestaña 4: Catálogo filtrable de 18 cursos extraescolares con tipografía grande
// ============================================================================

import React, { useState } from "react";
import { COURSE_FILTER_CATEGORIES, ITGAM_COURSES } from "../data/coursesData";

export default function CursosComplementarias({ onAskSalvitaAboutCourse }) {
  const [filterType, setFilterType] = useState("ALL");

  const filteredCourses =
    filterType === "ALL"
      ? ITGAM_COURSES
      : ITGAM_COURSES.filter((c) => c.tipo === filterType);

  return (
    <section id="view-courses" className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
          <div>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-400">
              Formación Integral • Subdirección de Planeación y Vinculación
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1">
              Cursos de Actividades Complementarias y Lenguas Extranjeras (ITGAM)
            </h2>
            <p className="text-sm sm:text-base text-slate-200 mt-1.5 leading-relaxed">
              Todo estudiante del ITGAM debe acreditar{" "}
              <strong>5 créditos de Actividades Complementarias</strong> para su titulación (80% de
              asistencia; liberación de créditos el <strong>11 de diciembre de 2026</strong> según
              actividad #160), además del idioma Inglés en la Coordinación de Lenguas Extranjeras
              (CLE).
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm space-y-1.5 flex-shrink-0">
            <div className="font-extrabold text-amber-300 text-sm sm:text-base">
              📍 Departamento de Actividades Extraescolares
            </div>
            <div className="text-slate-200 font-medium">
              Resp.: Lic. Grizeth Guadalupe De La Cruz Roque
            </div>
            <div className="text-slate-300">
              Correo: <span className="text-emerald-300 font-bold">ext_gamadero@tecnm.mx</span>
            </div>
            <div className="text-slate-300">
              Web Oficial:{" "}
              <a
                href="https://www.gamadero.tecnm.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 underline font-bold"
              >
                gamadero.tecnm.mx
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {COURSE_FILTER_CATEGORIES.map((cat) => {
            const isActive = filterType === cat.key;
            return (
              <button
                key={cat.key}
                data-coursefilter={cat.key}
                type="button"
                onClick={() => setFilterType(cat.key)}
                className={
                  isActive
                    ? "course-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm md:text-base font-extrabold bg-emerald-500 text-slate-950 shadow cursor-pointer"
                    : "course-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm md:text-base font-bold bg-slate-800 text-slate-200 hover:text-white cursor-pointer"
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div id="coursesGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map((course) => (
            <div
              key={course.nombre}
              className="bg-slate-950 border-2 border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-extrabold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    {course.tipo}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                    {course.creditos}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">{course.nombre}</h3>
                <p className="text-sm text-slate-200">
                  ⏰ <strong>Horario:</strong> {course.horario}
                </p>
                <p className="text-sm text-slate-300">
                  👥 <strong>Cupo:</strong> {course.cupo}
                </p>
                <p className="text-sm text-slate-300">
                  📋 <strong>Requisitos:</strong> {course.requisitos}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAskSalvitaAboutCourse(course)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1B396A] hover:bg-emerald-500 hover:text-slate-950 text-white font-extrabold text-sm transition cursor-pointer"
              >
                💬 Consultar inscripción con Salvita
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
