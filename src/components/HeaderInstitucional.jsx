// ============================================================================
// src/components/HeaderInstitucional.jsx
// Encabezado oficial ITGAM con tipografía grande, estado de sincronización en vivo
// y navegación 100% adaptable (incluye Portal Facebook dentro de la misma pestaña)
// ============================================================================

import React from "react";

export default function HeaderInstitucional({
  activeTab,
  onSelectTab,
  isSpeaking,
  lastSyncTime,
  onManualRefresh
}) {
  const tabs = [
    { id: "chat", label: "💬 1. Chat Salvita", btnId: "tabBtnChat" },
    { id: "events", label: "📅 2. Eventos y En Vivo", btnId: "tabBtnEvents" },
    { id: "facebook", label: "📘 3. Facebook ITGAM", btnId: "tabBtnFacebook" },
    { id: "map", label: "🛰️ 4. Ubicación y Croquis", btnId: "tabBtnMap" },
    { id: "courses", label: "🎓 5. Cursos y Talleres", btnId: "tabBtnCourses" }
  ];

  return (
    <header className="bg-gradient-to-r from-[#0f2347] via-[#1B396A] to-[#0f5146] border-b-2 border-white/15 sticky top-0 z-30 shadow-xl">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3.5 flex flex-col gap-3">
        {/* Fila superior: Logo, Título Grande y Botones Oficiales */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              id="headerAvatarContainer"
              className={`relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-blue-800 p-0.5 shadow-lg flex-shrink-0 transition ${
                isSpeaking ? "salvita-speaking" : ""
              }`}
            >
              <div className="w-full h-full bg-[#112649] rounded-full flex flex-col items-center justify-center relative overflow-hidden px-2 py-1">
                <span className="text-xl sm:text-2xl leading-none">🦅</span>
                <span className="text-[10px] font-black tracking-wider text-emerald-300 mt-0.5">
                  ITGAM
                </span>
              </div>
              <span
                className="online-dot absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-900 rounded-full"
                title="En línea"
              ></span>
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-white">
                  Salvita - Eventos ITGAM
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs sm:text-sm font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 online-dot"></span>
                  En Vivo • Sincronizado {lastSyncTime}
                </span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-blue-100/90 font-medium mt-0.5">
                Instituto Tecnológico de Gustavo A. Madero • Voz 100% Deepgram Aura-2
              </p>
            </div>
          </div>

          {/* Enlaces Oficiales + Botón Actualizar */}
          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onManualRefresh}
              className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-1.5 transition cursor-pointer"
              title="Actualizar eventos y transmisiones en vivo ahora"
            >
              <span>🔄 Actualizar Ahora</span>
            </button>

            <a
              href="https://www.gamadero.tecnm.mx/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md flex items-center gap-1.5 whitespace-nowrap transition"
              title="Ir a la página web oficial: ITGAM"
            >
              <span>🌐 Web Oficial ITGAM</span>
            </a>

            <button
              type="button"
              onClick={() => onSelectTab("facebook")}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#1877F2] hover:bg-[#166fe5] text-white shadow-md flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer"
              title="Abrir Facebook Oficial del ITGAM dentro de esta misma pestaña"
            >
              <span>📘 Facebook ITGAM (En esta pestaña)</span>
            </button>
          </div>
        </div>

        {/* Fila inferior: Pestañas de Navegación Grandes (Incluye Portal Facebook integrado) */}
        <nav className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 bg-slate-950/70 p-1.5 rounded-2xl border border-white/15 w-full">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={t.btnId}
                data-tab={t.id}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className={
                  isActive
                    ? "tab-btn px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm md:text-base font-extrabold transition-all bg-emerald-500 text-slate-950 shadow-md text-center cursor-pointer"
                    : "tab-btn px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm md:text-base font-bold transition-all text-slate-200 hover:text-white hover:bg-white/10 text-center cursor-pointer"
                }
              >
                {t.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
