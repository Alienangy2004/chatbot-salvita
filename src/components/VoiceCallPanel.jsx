// ============================================================================
// src/components/VoiceCallPanel.jsx
// Barra de llamada de voz bidireccional con Deepgram Voice Agent + Web Speech API
// ============================================================================

import React from "react";
import { HALCON_ICON_SRC } from "../data/campusSpots";

export default function VoiceCallPanel({ callState, onToggleCall }) {
  const { activa, textoEstado, animarOndas } = callState;

  return (
    <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#0f2347] via-[#1B396A] to-[#0d6e52] border-t-2 border-amber-400/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div
          id="onda-voz-indicador"
          className={`voice-wave-container ${animarOndas ? "wave-active" : ""}`}
          aria-hidden="true"
        >
          <span className="voice-wave-bar"></span>
          <span className="voice-wave-bar"></span>
          <span className="voice-wave-bar"></span>
          <span className="voice-wave-bar"></span>
        </div>
        <div>
          <div className="text-sm sm:text-base font-extrabold text-white flex items-center gap-1.5">
            <span>🎙️ Llamada de Voz con el Halcón Peregrino (Deepgram AI)</span>
          </div>
          <p id="estado-llamada-halcon" className="text-xs sm:text-sm text-emerald-200 font-semibold">
            {textoEstado || "Pulsa el botón para hablar por micrófono en tiempo real"}
          </p>
        </div>
      </div>

      <button
        id="btn-hablar"
        type="button"
        onClick={onToggleCall}
        className={`${activa ? "llamada-activa" : ""} w-full sm:w-auto justify-center`}
      >
        <img
          id="icono-halcon-btn"
          src={HALCON_ICON_SRC}
          alt="Halcón ITGAM"
          className="halcon-btn-icon"
        />
        <span id="texto-btn-hablar" className="text-sm sm:text-base font-extrabold">
          {activa ? "Finalizar llamada" : "Hablar con el Halcón"}
        </span>
      </button>
    </div>
  );
}
