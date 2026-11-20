// ============================================================================
// src/components/CroquisAereoMap.jsx
// Pestaña 3: Vista aérea satelital limpia con botones grandes para móvil y PC + Google Maps
// ============================================================================

import React from "react";
import {
  AERIAL_CLEAN_SRC,
  BUILDING_HOTSPOTS,
  CAMPUS_SPOTS_INFO
} from "../data/campusSpots";

export default function CroquisAereoMap({ selectedSpot, onSelectSpot }) {
  const activeInfo = CAMPUS_SPOTS_INFO[selectedSpot] || CAMPUS_SPOTS_INFO.AUDITORIO;

  return (
    <section id="view-map" className="space-y-6">
      <div className="bg-gradient-to-r from-[#0f2347] via-slate-900 to-[#0f5146] border-2 border-emerald-400/35 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-300">
            🛰️ Vista Satelital Limpia desde el Aire + Google Maps
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
            Croquis Aéreo del Campus ITGAM con Edificios Señalados
          </h2>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            Toca o haz clic en cualquiera de los <strong>5 edificios identificados</strong> (
            <strong>Edificio 1</strong>, <strong>Explanada</strong>, <strong>Canchas</strong>,{" "}
            <strong>Auditorio</strong> o <strong>Edificio 2</strong>) para ver sus salones,
            laboratorios y eventos.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          <a
            href="https://www.google.com.mx/maps/place/TecNM+Instituto+Tecnol%C3%B3gico+de+Gustavo+A.+Madero/@19.4621474,-99.0620163,99m/data=!3m1!1e3"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-2xl text-sm sm:text-base font-extrabold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition shadow-md"
          >
            🗺️ Abrir en Google Maps Satélite ↗
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              🛰️ Vista Aérea del ITGAM (Edificios Identificados)
            </h3>
            <span className="text-xs sm:text-sm px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
              Toca cualquier edificio
            </span>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border-2 border-slate-700 shadow-lg bg-slate-950 select-none">
            <img
              id="aerialCampusImg"
              src={AERIAL_CLEAN_SRC}
              alt="Vista aérea satelital limpia del ITGAM"
              className="w-full h-auto block"
            />

            <div id="interactiveHotspotsLayer" className="absolute inset-0">
              {BUILDING_HOTSPOTS.map((spot) => {
                const isSelected = selectedSpot === spot.key;
                return (
                  <button
                    key={spot.key}
                    type="button"
                    data-spot={spot.key}
                    style={{ top: spot.top, left: spot.left }}
                    onClick={() => onSelectSpot(spot.key)}
                    className={`building-hotspot absolute -translate-x-1/2 -translate-y-1/2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl ${
                      spot.hotspotClass
                    } font-extrabold text-[11px] sm:text-sm md:text-base border-2 border-white shadow-xl flex items-center gap-1.5 cursor-pointer ${
                      isSelected ? "active-spot ring-4 ring-amber-300" : ""
                    }`}
                  >
                    <span>{spot.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="selectedSpotCard"
            className="bg-slate-950 border-2 border-emerald-500/50 rounded-2xl p-4 sm:p-5 space-y-2"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span
                id="spotTitle"
                className="text-base sm:text-lg md:text-xl font-black text-emerald-400"
              >
                {activeInfo.title}
              </span>
              <span
                id="spotBadge"
                className="text-xs sm:text-sm px-3 py-1 rounded-lg bg-slate-800 text-slate-200 font-bold"
              >
                {activeInfo.badge}
              </span>
            </div>
            <p id="spotDescription" className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeInfo.desc}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              🗺️ Google Maps Satelital en Vivo
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Coordenadas: <code className="text-emerald-300">19.4621474, -99.0620163</code> • Av.
              608 y Av. 412 No. 300, San Juan de Aragón, GAM, CDMX.
            </p>
          </div>

          <div className="w-full h-[320px] sm:h-[360px] rounded-2xl overflow-hidden border border-slate-700 shadow-inner bg-slate-950">
            <iframe
              id="googleMapsIframe"
              src="https://maps.google.com/maps?ll=19.4621474,-99.0620163&q=19.4621474,-99.0620163+(TecNM+Instituto+Tecnol%C3%B3gico+de+Gustavo+A.+Madero)&t=k&z=19&hl=es&output=embed"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Satelital en Vivo del ITGAM en Google Maps"
            ></iframe>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-extrabold text-slate-200">
              Seleccionar edificio rápidamente:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BUILDING_HOTSPOTS.map((spot) => (
                <button
                  key={`quick-${spot.key}`}
                  type="button"
                  data-spot={spot.key}
                  onClick={() => onSelectSpot(spot.key)}
                  className={`spot-quick-btn px-3 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition cursor-pointer ${spot.quickBtnClass}`}
                >
                  {spot.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
