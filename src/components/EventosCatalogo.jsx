// ============================================================================
// src/components/EventosCatalogo.jsx
// Pestaña 2: Centro de Transmisiones en Vivo (Facebook Live + Portal Integrado)
// + Eventos Clasificados en Tiempo Real + Información Completa de Facebook ITGAM
// + Visor Doble del PDF CAL_AGO-DIC26.pdf (Todo dentro de la misma pestaña)
// ============================================================================

import React, { useMemo, useState } from "react";
import { TAB_TITLES } from "../data/eventsData";
import { normalizeText } from "../services/mlClassifier";
import {
  FACEBOOK_LIVE_MAIN_VIDEO_SRC,
  FACEBOOK_VIDEOS_OFICIALES
} from "../services/facebookService";
import { speakSalvitaText } from "../services/deepgramVoiceAgent";
import FacebookInPagePortal from "./FacebookInPagePortal";

export default function EventosCatalogo({
  events,
  fbPosts = [],
  activeStatusTab,
  onSelectStatusTab,
  showLiveStream,
  onToggleLiveStream,
  showPdfViewer,
  onTogglePdfViewer,
  onAskSalvitaAboutEvent,
  onOpenFacebookTab,
  liveRefreshKey,
  onRefreshLiveStream
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("ALL");
  const [pdfMode, setPdfMode] = useState("visual");
  const [liveChannelMode, setLiveChannelMode] = useState("dual");
  const [selectedVideoSrc, setSelectedVideoSrc] = useState(FACEBOOK_LIVE_MAIN_VIDEO_SRC);
  const [selectedEventDetail, setSelectedEventDetail] = useState(null);

  const liveEventsNow = useMemo(
    () => events.filter((e) => e.estado === "EN_VIVO"),
    [events]
  );

  const counts = useMemo(() => {
    return {
      PROXIMO_SEMANA: events.filter((e) => e.estado === "PROXIMO_SEMANA").length,
      EN_VIVO: events.filter((e) => e.estado === "EN_VIVO").length,
      PROGRAMADO_FUTURO: events.filter((e) => e.estado === "PROGRAMADO_FUTURO").length,
      YA_SUCEDIO: events.filter((e) => e.estado === "YA_SUCEDIO").length,
      FACEBOOK_ITGAM: events.filter((e) => e.esFacebook || e.num === "FB").length,
      ALL: events.length
    };
  }, [events]);

  const pdfGroupedRows = useMemo(() => {
    const pdfOnly = events
      .filter((e) => typeof e.num === "number" && String(e.id).startsWith("PDF-"))
      .sort((a, b) => a.num - b.num);
    const groups = [];
    let currentMonth = "";
    pdfOnly.forEach((ev) => {
      if (ev.mes !== currentMonth) {
        currentMonth = ev.mes;
        groups.push({ type: "month", mes: currentMonth, key: `month-${currentMonth}` });
      }
      groups.push({ type: "row", ev, key: ev.id });
    });
    return groups;
  }, [events]);

  const filteredEvents = useMemo(() => {
    const searchNorm = normalizeText(searchQuery);
    return events.filter((ev) => {
      let matchesStatus = true;
      if (activeStatusTab === "FACEBOOK_ITGAM") {
        matchesStatus = Boolean(ev.esFacebook || ev.num === "FB");
      } else if (activeStatusTab !== "ALL") {
        matchesStatus = ev.estado === activeStatusTab;
      }
      const matchesMonth = selectedMonth === "ALL" || ev.mes === selectedMonth;
      const blob = normalizeText(
        `${ev.titulo} ${ev.fecha} ${ev.mes} ${ev.num} ${ev.sede} ${ev.origen} ${ev.descripcionFacebook || ""} ${ev.requisitos || ""}`
      );
      const matchesSearch = !searchNorm || blob.includes(searchNorm);
      return matchesStatus && matchesMonth && matchesSearch;
    });
  }, [events, activeStatusTab, selectedMonth, searchQuery]);

  const statusTabs = [
    {
      key: "PROXIMO_SEMANA",
      title: "⏳ 1. Próximos (7 Días)",
      titleColor: "text-emerald-300",
      badgeBg: "bg-emerald-600",
      countId: "countSemana",
      count: counts.PROXIMO_SEMANA,
      desc: "Eventos próximos en tiempo real"
    },
    {
      key: "EN_VIVO",
      title: "🔴 2. Sucediendo en Vivo",
      titleColor: "text-rose-400",
      badgeBg: "bg-rose-600",
      countId: "countVivo",
      count: counts.EN_VIVO,
      desc: "Actividades y transmisiones activas hoy"
    },
    {
      key: "PROGRAMADO_FUTURO",
      title: "🗓️ 3. Solo Programados",
      titleColor: "text-amber-300",
      badgeBg: "bg-amber-600",
      countId: "countFuturo",
      count: counts.PROGRAMADO_FUTURO,
      desc: "Fechas futuras del calendario"
    },
    {
      key: "YA_SUCEDIO",
      title: "✅ 4. Ya Sucedieron",
      titleColor: "text-blue-300",
      badgeBg: "bg-blue-600",
      countId: "countPasados",
      count: counts.YA_SUCEDIO,
      desc: "Eventos concluidos del semestre"
    },
    {
      key: "FACEBOOK_ITGAM",
      title: "📘 5. Eventos Facebook",
      titleColor: "text-sky-300",
      badgeBg: "bg-[#1877F2]",
      countId: "countFacebook",
      count: counts.FACEBOOK_ITGAM,
      desc: "Extraídos de la página oficial de Facebook"
    },
    {
      key: "ALL",
      title: "📚 6. Ver Todos",
      titleColor: "text-slate-200",
      badgeBg: "bg-slate-700",
      countId: "countTodos",
      count: counts.ALL,
      desc: "Calendario completo PDF + Facebook"
    }
  ];

  const handleReadEventDeepgram = (ev) => {
    const narration = `${ev.titulo}. Fecha: ${ev.fecha}. Estado actual: ${ev.etiquetaEstado}. Sede: ${ev.sede}. ${
      ev.descripcionFacebook ? ev.descripcionFacebook : ""
    }`;
    speakSalvitaText(narration, true, true);
  };

  return (
    <section id="view-events" className="space-y-6">
      <div className="bg-gradient-to-r from-[#1B396A] via-slate-900 to-[#0d5c46] border-2 border-emerald-400/35 rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-extrabold">
              <span>📌 Sincronizado en Tiempo Real: `CAL_AGO-DIC26.pdf` + Facebook ITGAM</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              Centro de Eventos en Tiempo Real y Transmisiones ITGAM
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              Consulta los eventos actualizados automáticamente al día de hoy, explora toda la
              información extraída del <strong>Facebook Oficial del ITGAM</strong> y abre el portal
              completo de Facebook <strong>dentro de esta misma pestaña</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 flex-shrink-0">
            <button
              id="btnToggleLiveStream"
              type="button"
              onClick={onToggleLiveStream}
              className="px-4 py-3 rounded-2xl text-sm sm:text-base font-extrabold bg-rose-600 text-white hover:bg-rose-500 transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white online-dot"></span>
              <span>📺 {showLiveStream ? "Ocultar" : "Ver"} Transmisión y Feed en Vivo</span>
            </button>
            <button
              type="button"
              onClick={onOpenFacebookTab}
              className="px-4 py-3 rounded-2xl text-sm sm:text-base font-extrabold bg-[#1877F2] text-white hover:bg-[#166fe5] transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>📘 Portal Facebook (En esta pestaña)</span>
            </button>
            <button
              id="btnTogglePdfViewer"
              type="button"
              onClick={onTogglePdfViewer}
              className="px-4 py-3 rounded-2xl text-sm sm:text-base font-extrabold bg-amber-400 text-slate-950 hover:bg-amber-300 transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>📄 {showPdfViewer ? "Ocultar" : "Ver"} PDF (`CAL_AGO-DIC26.pdf`)</span>
            </button>
          </div>
        </div>
      </div>

      {showLiveStream && (
        <div
          id="liveStreamSection"
          className="bg-slate-900 border-2 border-rose-500/60 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow">
                <span className="w-2.5 h-2.5 rounded-full bg-white online-dot"></span> SEÑAL EN VIVO
                ITGAM
              </span>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl font-black text-white">
                  Transmisiones en Vivo y Publicaciones Oficiales — Facebook ITGAM
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Conectado al perfil oficial del Instituto Tecnológico de Gustavo A. Madero sin salir
                  del navegador
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                {[
                  { id: "dual", label: "🖥️ Doble Pantalla (Video + Feed)" },
                  { id: "video", label: "🎬 Solo Reproductor" },
                  { id: "timeline", label: "📱 Portal Facebook Completo" }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setLiveChannelMode(m.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                      liveChannelMode === m.id
                        ? "bg-rose-600 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onRefreshLiveStream}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-400/30 transition cursor-pointer"
                title="Sincronizar eventos y transmisión en tiempo real"
              >
                🔄 Recargar Señal
              </button>

              <button
                type="button"
                onClick={onOpenFacebookTab}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#1877F2] hover:bg-[#166fe5] text-white shadow flex items-center gap-1.5 transition cursor-pointer"
                title="Abrir el apartado completo de Facebook dentro de esta misma página"
              >
                <span>📘 Abrir Portal Facebook Aquí</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {(liveChannelMode === "dual" || liveChannelMode === "video") && (
              <div
                className={`${
                  liveChannelMode === "video" ? "lg:col-span-12" : "lg:col-span-7"
                } flex flex-col gap-3`}
              >
                <div className="bg-slate-950 rounded-2xl overflow-hidden border-2 border-slate-800 aspect-video w-full flex flex-col items-center justify-center relative shadow-lg">
                  <iframe
                    key={`live-vid-${liveRefreshKey}-${selectedVideoSrc}`}
                    src={selectedVideoSrc}
                    className="w-full h-full border-0"
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title="Transmisión Oficial ITGAM en Facebook Live"
                  ></iframe>
                </div>

                {/* Selector rápido de transmisiones de Facebook dentro de la misma pestaña */}
                <div className="flex flex-wrap items-center gap-2 bg-slate-950/90 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-xs font-extrabold text-slate-400 px-2">
                    🎥 Cambiar transmisión en vivo:
                  </span>
                  {FACEBOOK_VIDEOS_OFICIALES.map((vid, idx) => {
                    const activeVid = selectedVideoSrc === vid.embedSrc;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setSelectedVideoSrc(vid.embedSrc)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                          activeVid
                            ? "bg-rose-600 text-white shadow"
                            : "bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
                        }`}
                      >
                        🔴 Canal {idx + 1}: {vid.titulo.slice(0, 38)}...
                      </button>
                    );
                  })}
                </div>

                {/* Eventos en Vivo Actualizados Dinámicamente al Día de Hoy */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="text-sm sm:text-base font-extrabold text-rose-400 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 online-dot"></span>
                      <span>
                        🔴 Actividades y Eventos Sucediendo en Vivo Hoy ({liveEventsNow.length})
                      </span>
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                      Actualizado en Tiempo Real
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm max-h-[260px] overflow-y-auto custom-scroll pr-1">
                    {liveEventsNow.map((ev, index) => (
                      <div
                        key={ev.id}
                        className="p-3.5 rounded-xl bg-slate-900 border border-rose-500/30 hover:border-rose-400 transition space-y-1.5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded bg-rose-600/30 text-rose-200">
                              {ev.num === "FB" ? "📘 Facebook Live" : `📌 #${ev.num}`}
                            </span>
                            <span className="text-[11px] text-emerald-300 font-bold">
                              📅 {ev.fecha}
                            </span>
                          </div>
                          <div className="font-extrabold text-white mt-1 leading-snug">
                            {index + 1}. {ev.titulo}
                          </div>
                          <div className="text-slate-300 text-xs mt-1">
                            📍 {ev.sede} {ev.horario ? `• ⏰ ${ev.horario}` : ""}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => handleReadEventDeepgram(ev)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-500 text-emerald-200 hover:text-slate-950 text-xs font-extrabold transition cursor-pointer"
                          >
                            🔊 Voz Deepgram
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedEventDetail(ev)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-extrabold transition cursor-pointer"
                          >
                            🔍 Ver Detalle
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(liveChannelMode === "dual" || liveChannelMode === "timeline") && (
              <div
                className={`${
                  liveChannelMode === "timeline" ? "lg:col-span-12" : "lg:col-span-5"
                } bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3`}
              >
                <div className="w-full flex items-center justify-between flex-wrap gap-2">
                  <span className="text-sm sm:text-base font-extrabold text-sky-400">
                    📡 Feed en Vivo de Publicaciones y Eventos Facebook ITGAM
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                      Sin salir de la página
                    </span>
                    <button
                      type="button"
                      onClick={onOpenFacebookTab}
                      className="text-xs px-2.5 py-1 rounded-lg bg-[#1877F2] hover:bg-blue-600 text-white font-extrabold transition cursor-pointer"
                    >
                      🔍 Pantalla Completa
                    </button>
                  </div>
                </div>

                {/* Portal Facebook Integrado directamente (Nunca se queda en blanco) */}
                <div className="w-full">
                  <FacebookInPagePortal
                    posts={fbPosts}
                    compact={true}
                    onSelectEventFromFb={(post) => {
                      onAskSalvitaAboutEvent({
                        titulo: post.titulo,
                        fecha: post.fechaEventoTexto || post.fecha
                      });
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showPdfViewer && (
        <div
          id="pdfViewerSection"
          className="bg-slate-900 border-2 border-amber-400/50 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2 flex-wrap">
                <span>📄 Visor del Calendario Oficial `CAL_AGO-DIC26.pdf`</span>
                <span className="text-xs sm:text-sm px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 font-bold">
                  4 Páginas Oficiales (#87 a #167)
                </span>
              </h3>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                id="btnPdfModeVisual"
                type="button"
                onClick={() => setPdfMode("visual")}
                className={
                  pdfMode === "visual"
                    ? "px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-400 text-slate-950 cursor-pointer"
                    : "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                }
              >
                📋 Tabla Oficial 4 Páginas
              </button>
              <button
                id="btnPdfModeIframe"
                type="button"
                onClick={() => setPdfMode("iframe")}
                className={
                  pdfMode === "iframe"
                    ? "px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-400 text-slate-950 cursor-pointer"
                    : "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                }
              >
                🖥️ Lector PDF Embebido
              </button>
              <a
                href="/CAL_AGO-DIC26.pdf"
                download="CAL_AGO-DIC26.pdf"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              >
                ⬇️ Descargar PDF
              </a>
            </div>
          </div>

          {pdfMode === "visual" ? (
            <div
              id="pdfVisualReplica"
              className="bg-white text-slate-900 rounded-2xl p-4 sm:p-6 shadow-inner max-h-[500px] overflow-y-auto custom-scroll space-y-4"
            >
              <div className="border-2 border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div>
                  <strong>Revisión 03 | ITGAM-AC-002-01</strong> • Páginas 1 a 4
                </div>
                <div className="text-center font-black">
                  INSTITUTO TECNOLÓGICO DE GUSTAVO A. MADERO — CALENDARIO AGOSTO–DICIEMBRE 2026
                </div>
                <div className="font-black text-[#1B396A]">ITGAM</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-800 text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-200 text-slate-900 font-extrabold">
                      <th className="border border-slate-800 px-3 py-2.5 w-16 text-center">No.</th>
                      <th className="border border-slate-800 px-3.5 py-2.5 text-left">
                        ACTIVIDAD OFICIAL (`CAL_AGO-DIC26.pdf`)
                      </th>
                      <th className="border border-slate-800 px-3.5 py-2.5 w-48 text-center">
                        FECHA Y/O PERÍODO
                      </th>
                    </tr>
                  </thead>
                  <tbody id="pdfTableBody">
                    {pdfGroupedRows.map((item) =>
                      item.type === "month" ? (
                        <tr
                          key={item.key}
                          className="bg-[#1B396A] text-white font-extrabold text-center uppercase"
                        >
                          <td colSpan={3} className="border border-slate-800 py-2 tracking-wider">
                            {item.mes}
                          </td>
                        </tr>
                      ) : (
                        <tr key={item.key} className="hover:bg-slate-100">
                          <td className="border border-slate-800 px-3 py-2 text-center font-bold">
                            {item.ev.num}
                          </td>
                          <td className="border border-slate-800 px-3.5 py-2">{item.ev.titulo}</td>
                          <td className="border border-slate-800 px-3 py-2 text-center font-semibold">
                            {item.ev.fecha}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div id="pdfIframeContainer">
              <iframe
                src="/CAL_AGO-DIC26.pdf"
                className="w-full h-[520px] rounded-2xl border border-slate-700 bg-slate-900"
                title="Calendario Escolar Oficial ITGAM CAL_AGO-DIC26.pdf"
              ></iframe>
            </div>
          )}
        </div>
      )}

      {/* Pestañas de Clasificación en Tiempo Real (Incluye Eventos de Facebook) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {statusTabs.map((tab) => {
          const isActive = activeStatusTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              data-evtab={tab.key}
              onClick={() => onSelectStatusTab(tab.key)}
              className={
                isActive
                  ? "ev-status-tab p-4 rounded-2xl border-2 border-emerald-400 bg-emerald-500/20 text-left transition shadow-lg cursor-pointer"
                  : "ev-status-tab p-4 rounded-2xl border border-slate-800 bg-slate-900 hover:border-slate-600 text-left transition cursor-pointer"
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs sm:text-sm font-extrabold uppercase ${tab.titleColor}`}>
                  {tab.title}
                </span>
                <span
                  id={tab.countId}
                  className={`text-sm sm:text-base font-black text-white ${tab.badgeBg} px-2.5 py-0.5 rounded-full`}
                >
                  {tab.count}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1.5">{tab.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <input
            id="eventSearchInput"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar evento por nombre, publicación de Facebook, número (#87-#167) o fecha..."
            className="flex-1 bg-slate-950 text-slate-100 placeholder-slate-400 text-sm sm:text-base px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-400"
          />
          <select
            id="eventMonthSelect"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-slate-950 text-slate-200 text-sm sm:text-base px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-400"
          >
            <option value="ALL">Todos los meses</option>
            <option value="Julio">Julio 2026</option>
            <option value="Agosto">Agosto 2026</option>
            <option value="Septiembre">Septiembre 2026</option>
            <option value="Octubre">Octubre 2026</option>
            <option value="Noviembre">Noviembre 2026</option>
            <option value="Diciembre">Diciembre 2026</option>
            <option value="Enero 2027">Enero 2027</option>
          </select>
        </div>
        <div className="text-sm sm:text-base text-slate-200 font-semibold">
          Apartado:{" "}
          <span id="currentTabTitleBadge" className="text-emerald-400 font-extrabold">
            {TAB_TITLES[activeStatusTab] || "Eventos"}
          </span>{" "}
          • Mostrando{" "}
          <span id="eventCountBadge" className="text-amber-300 font-extrabold">
            {filteredEvents.length}
          </span>{" "}
          eventos
        </div>
      </div>

      {/* Cuadrícula de Eventos con Información de Facebook Integrada */}
      <div id="eventsGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map((ev) => {
          let borderClass = "border-slate-800 hover:border-emerald-500/50";
          let statusBadgeClass = "bg-slate-800 text-slate-200";

          if (ev.estado === "EN_VIVO") {
            borderClass = "border-rose-500/70 hover:border-rose-400";
            statusBadgeClass = "bg-rose-600/25 text-rose-200 border border-rose-500/50";
          } else if (ev.estado === "PROXIMO_SEMANA") {
            borderClass = "border-emerald-500/70 hover:border-emerald-400";
            statusBadgeClass = "bg-emerald-500/25 text-emerald-200 border border-emerald-400/50";
          } else if (ev.estado === "PROGRAMADO_FUTURO") {
            statusBadgeClass = "bg-amber-500/25 text-amber-200 border border-amber-400/50";
          } else {
            statusBadgeClass = "bg-blue-500/25 text-blue-200 border border-blue-400/40";
          }

          const isFbEvent = Boolean(ev.esFacebook || ev.num === "FB");
          const badgeLabel = isFbEvent ? "📘 Facebook Oficial ITGAM" : `📌 Actividad #${ev.num}`;

          return (
            <div
              key={ev.id}
              className={`bg-slate-900 border-2 ${borderClass} rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg transition`}
            >
              <div>
                {ev.imagenFacebook && (
                  <div
                    onClick={() => setSelectedEventDetail(ev)}
                    className="relative h-40 w-full bg-slate-950 border-b border-slate-800 overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={ev.imagenFacebook}
                      alt={ev.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-slate-950/85 text-sky-300 text-[11px] font-extrabold border border-sky-400/40">
                      📘 Información de Facebook ITGAM
                    </span>
                  </div>
                )}

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`text-xs font-extrabold px-3 py-1 rounded-full ${statusBadgeClass}`}
                    >
                      {ev.etiquetaEstado}
                    </span>
                    <span className="text-xs font-bold text-slate-200 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                      📅 {ev.fecha}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    {ev.titulo}
                  </h3>
                  {ev.descripcionFacebook && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {ev.descripcionFacebook}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 space-y-2.5 pt-3 border-t border-slate-800 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-slate-300 font-medium">
                  <span className={isFbEvent ? "text-sky-300 font-bold" : ""}>{badgeLabel}</span>
                  <span>{ev.origen}</span>
                </div>
                <div className="text-slate-300">
                  📍 Sede: <strong className="text-white">{ev.sede}</strong>
                </div>
                {ev.horario && (
                  <div className="text-slate-300">
                    ⏰ Horario: <strong className="text-emerald-300">{ev.horario}</strong>
                  </div>
                )}
                {ev.requisitos && (
                  <div className="text-slate-300">
                    📋 Requisitos: <span className="text-amber-200">{ev.requisitos}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleReadEventDeepgram(ev)}
                    className="py-2 px-3 rounded-xl bg-emerald-600/25 hover:bg-emerald-500 text-emerald-200 hover:text-slate-950 border border-emerald-400/40 font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>🔊</span>
                    <span>Voz Deepgram</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedEventDetail(ev)}
                    className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>🔍</span>
                    <span>Ver Ficha Completa</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAskSalvitaAboutEvent(ev)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1B396A] hover:bg-emerald-500 hover:text-slate-950 text-white font-extrabold text-xs sm:text-sm transition cursor-pointer"
                >
                  💬 Preguntarle a Salvita sobre este evento
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de Ficha Completa del Evento dentro de la misma pestaña */}
      {selectedEventDetail && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEventDetail(null)}
        >
          <div
            className="bg-slate-900 border-2 border-emerald-400 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl space-y-4 p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedEventDetail.imagenFacebook && (
              <img
                src={selectedEventDetail.imagenFacebook}
                alt={selectedEventDetail.titulo}
                className="w-full h-52 object-cover rounded-2xl border border-slate-800"
              />
            )}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-extrabold">
                {selectedEventDetail.etiquetaEstado}
              </span>
              <span className="text-xs font-bold text-amber-300">
                📅 {selectedEventDetail.fecha} • {selectedEventDetail.origen}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              {selectedEventDetail.titulo}
            </h3>
            {selectedEventDetail.descripcionFacebook && (
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {selectedEventDetail.descripcionFacebook}
              </p>
            )}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-slate-300">
              <div>
                📍 <strong>Sede:</strong> {selectedEventDetail.sede}
              </div>
              {selectedEventDetail.horario && (
                <div>
                  ⏰ <strong>Horario:</strong> {selectedEventDetail.horario}
                </div>
              )}
              {selectedEventDetail.requisitos && (
                <div>
                  📋 <strong>Requisitos / Detalles:</strong> {selectedEventDetail.requisitos}
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleReadEventDeepgram(selectedEventDetail)}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition cursor-pointer"
              >
                🔊 Escuchar con Voz Deepgram
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedEventDetail(null);
                  onOpenFacebookTab();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#1877F2] hover:bg-blue-600 text-white font-extrabold text-xs sm:text-sm transition cursor-pointer"
              >
                📘 Ver en Portal Facebook Aquí
              </button>
              <button
                type="button"
                onClick={() => setSelectedEventDetail(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                ✖ Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
