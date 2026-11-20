// ============================================================================
// src/components/FacebookInPagePortal.jsx
// Portal Integrado de Facebook ITGAM ("TECNM - Gustavo A. Madero")
// Permite explorar todas las publicaciones, eventos, convocatorias y videos en
// vivo de Facebook DENTRO DE LA MISMA PÁGINA sin abrir otra pestaña del navegador.
// ============================================================================

import React, { useMemo, useState } from "react";
import {
  FACEBOOK_LIVE_MAIN_VIDEO_SRC,
  FACEBOOK_PAGE_PLUGIN_IFRAME_SRC,
  FACEBOOK_VIDEOS_OFICIALES,
  obtenerCachePublicacionesFB
} from "../services/facebookService";
import { speakSalvitaText } from "../services/deepgramVoiceAgent";

export default function FacebookInPagePortal({
  posts = [],
  compact = false,
  liveRefreshKey = 1,
  onRefresh,
  onSelectEventForSalvita,
  onGoToEventsTab
}) {
  const listaPosts = useMemo(() => {
    return Array.isArray(posts) && posts.length > 0 ? posts : obtenerCachePublicacionesFB();
  }, [posts]);

  const [subTab, setSubTab] = useState("muro"); // "muro" | "eventos" | "videos" | "plugin"
  const [filtroTexto, setFiltroTexto] = useState("");
  const [postSeleccionado, setPostSeleccionado] = useState(null);
  const [videoActivo, setVideoActivo] = useState(FACEBOOK_VIDEOS_OFICIALES[0]);

  const postsFiltrados = useMemo(() => {
    const q = (filtroTexto || "").toLowerCase().trim();
    return listaPosts.filter((p) => {
      if (subTab === "eventos" && !p.esEvento) return false;
      if (!q) return true;
      const blob = `${p.titulo} ${p.texto} ${p.fecha} ${p.categoria} ${p.sede}`.toLowerCase();
      return blob.includes(q);
    });
  }, [listaPosts, subTab, filtroTexto]);

  const handleLeerPostDeepgram = (post) => {
    const textoVoz = `${post.titulo}. Fecha: ${post.fecha}. ${post.texto}. Sede: ${
      post.sede || "Campus ITGAM"
    }.`;
    speakSalvitaText(textoVoz, true, true);
  };

  const handleLeerResumenCompleto = () => {
    const resumen =
      "Resumen en tiempo real del Facebook oficial del I, T, G, A, M: " +
      listaPosts
        .slice(0, 5)
        .map((p, i) => `Publicación ${i + 1}: ${p.titulo}, con fecha ${p.fecha}`)
        .join(". ");
    speakSalvitaText(resumen, true, true);
  };

  return (
    <div className="bg-slate-900 border-2 border-[#1877F2]/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
      {/* ENCABEZADO ESTILO PORTAL FACEBOOK ITGAM DENTRO DEL NAVEGADOR */}
      <div className="bg-gradient-to-r from-[#0e2248] via-[#1877F2] to-[#0d6e52] p-4 sm:p-6 border-b border-white/15">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white text-[#1877F2] flex flex-col items-center justify-center font-black shadow-lg border-2 border-amber-300 flex-shrink-0">
              <span className="text-2xl leading-none">📘</span>
              <span className="text-[10px] tracking-wider text-[#1B396A] font-black mt-0.5">
                ITGAM
              </span>
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/50 border border-white/25 text-white text-xs font-extrabold mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 online-dot"></span>
                <span>Navegador Integrado en la Misma Pestaña • Tiempo Real</span>
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white leading-tight">
                TECNM - Gustavo A. Madero (Facebook Oficial ITGAM)
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 font-semibold">
                @ITGAMadero • 12,949 seguidores • Eventos, Convocatorias, Noticias y Streams en Vivo
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLeerResumenCompleto}
              className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition cursor-pointer flex items-center gap-1.5"
            >
              <span>🎙️ Escuchar Resumen (Voz Deepgram)</span>
            </button>
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                className="px-3.5 py-2.5 rounded-xl bg-slate-950/75 hover:bg-slate-900 text-emerald-300 border border-emerald-400/40 font-extrabold text-xs sm:text-sm transition cursor-pointer"
              >
                🔄 Sincronizar Ahora
              </button>
            )}
            {onGoToEventsTab && (
              <button
                type="button"
                onClick={onGoToEventsTab}
                className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow transition cursor-pointer"
              >
                📅 Ver en Calendario de Eventos
              </button>
            )}
          </div>
        </div>

        {/* SUB-PESTAÑAS INTERNAS DEL PORTAL DE FACEBOOK */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/60 p-1.5 rounded-2xl border border-white/15">
            {[
              { id: "muro", label: `📰 Publicaciones (${listaPosts.length})` },
              {
                id: "eventos",
                label: `📅 Eventos FB (${listaPosts.filter((p) => p.esEvento).length})`
              },
              { id: "videos", label: "🎬 Videos y En Vivo" },
              { id: "plugin", label: "🔌 Plugin Oficial Meta" }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  subTab === t.id
                    ? "bg-white text-[#1877F2] shadow"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {(subTab === "muro" || subTab === "eventos") && (
            <input
              type="text"
              value={filtroTexto}
              onChange={(e) => setFiltroTexto(e.target.value)}
              placeholder="Buscar en Facebook ITGAM (residencias, congreso, fichas, inglés...)"
              className="w-full sm:w-72 bg-slate-950/85 text-white placeholder-slate-400 text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-white/20 focus:outline-none focus:border-amber-300"
            />
          )}
        </div>
      </div>

      {/* CONTENIDO DEL PORTAL INTEGRADO */}
      <div className="p-4 sm:p-5 bg-slate-950/80 flex-1">
        {(subTab === "muro" || subTab === "eventos") && (
          <div
            className={`grid grid-cols-1 ${
              compact ? "gap-4 max-h-[540px] overflow-y-auto custom-scroll pr-1" : "md:grid-cols-2 lg:grid-cols-3 gap-4"
            }`}
          >
            {postsFiltrados.map((post) => (
              <article
                key={post.id}
                className="bg-slate-900 border-2 border-slate-800 hover:border-[#1877F2]/70 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg transition"
              >
                <div>
                  {/* Cabecera de publicación estilo Facebook */}
                  <div className="px-4 py-3 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-black text-sm shadow">
                        🦅
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                          TECNM - Gustavo A. Madero
                        </div>
                        <div className="text-[11px] sm:text-xs text-emerald-300 font-semibold">
                          {post.fecha}
                        </div>
                      </div>
                    </div>
                    {post.enVivo && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white online-dot"></span>
                        EN VIVO
                      </span>
                    )}
                  </div>

                  {/* Imagen / Banner de la publicación */}
                  <div
                    onClick={() => setPostSeleccionado(post)}
                    className="relative cursor-pointer group overflow-hidden border-b border-slate-800"
                  >
                    <img
                      src={post.imagen}
                      alt={post.titulo}
                      className="w-full h-40 object-cover block group-hover:scale-102 transition duration-200"
                    />
                    <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-slate-950/85 text-amber-300 text-xs font-extrabold border border-amber-400/30">
                      🔍 Ver completo aquí
                    </div>
                  </div>

                  {/* Cuerpo de texto y metadatos de evento */}
                  <div className="p-4 space-y-2.5">
                    <div className="inline-block px-2.5 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-400/30 text-xs font-extrabold">
                      {post.categoria}
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                      {post.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {post.texto}
                    </p>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-300">
                      <div>
                        📍 <strong className="text-white">Sede:</strong> {post.sede}
                      </div>
                      <div>
                        🕒 <strong className="text-white">Horario:</strong> {post.horario}
                      </div>
                      {post.requisitos && (
                        <div>
                          📋 <strong className="text-white">Requisitos:</strong> {post.requisitos}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pie de reacciones y botones dentro de la misma pestaña */}
                <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                    <span>👍❤️ {post.reacciones || 210} reacciones</span>
                    <span>
                      💬 {post.comentarios || 45} • ↗️ {post.compartidos || 68} compartidos
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleLeerPostDeepgram(post)}
                      className="py-2 px-3 rounded-xl bg-[#0d6e52] hover:bg-emerald-600 text-white font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>🔊 Voz Deepgram</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPostSeleccionado(post)}
                      className="py-2 px-3 rounded-xl bg-[#1877F2] hover:bg-blue-600 text-white font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>📘 Abrir Aquí</span>
                    </button>
                  </div>

                  {onSelectEventForSalvita && (
                    <button
                      type="button"
                      onClick={() => onSelectEventForSalvita(post)}
                      className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-amber-300 font-extrabold text-xs transition cursor-pointer"
                    >
                      💬 Preguntarle a Salvita sobre esta publicación
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {subTab === "videos" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 space-y-3">
              <div className="bg-slate-900 rounded-2xl overflow-hidden border-2 border-rose-500/60 aspect-video w-full shadow-xl">
                <iframe
                  key={`fb-portal-vid-${videoActivo.id}-${liveRefreshKey}`}
                  src={videoActivo.embedSrc || FACEBOOK_LIVE_MAIN_VIDEO_SRC}
                  className="w-full h-full border-0"
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title={videoActivo.titulo}
                ></iframe>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-xs font-extrabold text-rose-400 uppercase">
                  {videoActivo.fecha}
                </div>
                <h3 className="text-base sm:text-lg font-black text-white">{videoActivo.titulo}</h3>
                <p className="text-xs sm:text-sm text-slate-300">{videoActivo.descripcion}</p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="text-sm font-extrabold text-blue-300 uppercase">
                📺 Canales y Videos Oficiales en Página
              </div>
              {FACEBOOK_VIDEOS_OFICIALES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVideoActivo(v)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                    videoActivo.id === v.id
                      ? "bg-[#1877F2]/25 border-[#1877F2] text-white"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="text-xs font-extrabold text-amber-300">{v.fecha}</div>
                  <div className="text-sm font-extrabold text-white mt-0.5">{v.titulo}</div>
                  <p className="text-xs text-slate-300 mt-1">{v.descripcion}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {subTab === "plugin" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col items-center gap-3">
              <div className="w-full flex items-center justify-between">
                <span className="text-sm font-extrabold text-blue-400">
                  🔌 Plugin Oficial Meta (TECNM - GAM)
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                  Integrado
                </span>
              </div>
              <div className="w-full rounded-xl overflow-hidden bg-white flex justify-center">
                <iframe
                  key={`fb-meta-plugin-${liveRefreshKey}`}
                  src={FACEBOOK_PAGE_PLUGIN_IFRAME_SRC}
                  width="500"
                  height="540"
                  style={{ border: "none", overflow: "hidden", maxWidth: "100%" }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Plugin Oficial Facebook ITGAM"
                ></iframe>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3 max-h-[600px] overflow-y-auto custom-scroll pr-1">
              <div className="text-sm font-extrabold text-emerald-300">
                📌 Publicaciones y Eventos Extraídos de la Página Oficial (Respaldo Directo Anti-Bloqueo de Cookies)
              </div>
              {listaPosts.map((post) => (
                <div
                  key={`plugin-side-${post.id}`}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row gap-3.5 items-start justify-between"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-amber-300">{post.fecha}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                        {post.categoria}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white">{post.titulo}</h4>
                    <p className="text-xs sm:text-sm text-slate-300">{post.texto}</p>
                    <div className="text-xs text-emerald-300 font-semibold">
                      📍 Sede: {post.sede} • 🕒 {post.horario}
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleLeerPostDeepgram(post)}
                      className="px-3 py-2 rounded-xl bg-[#0d6e52] hover:bg-emerald-600 text-white font-extrabold text-xs cursor-pointer"
                    >
                      🔊 Voz Deepgram
                    </button>
                    <button
                      type="button"
                      onClick={() => setPostSeleccionado(post)}
                      className="px-3 py-2 rounded-xl bg-[#1877F2] hover:bg-blue-600 text-white font-extrabold text-xs cursor-pointer"
                    >
                      📘 Ver Detalle
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL INTERNO DE PUBLICACIÓN / EVENTO DE FACEBOOK (SIN SALIR DE LA PESTAÑA) */}
      {postSeleccionado && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPostSeleccionado(null)}
        >
          <div
            className="bg-slate-900 border-2 border-[#1877F2] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scroll shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-lg font-black">
                  📘
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-white">
                    TECNM - Gustavo A. Madero (Facebook ITGAM)
                  </div>
                  <div className="text-xs text-emerald-300 font-bold">{postSeleccionado.fecha}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPostSeleccionado(null)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-white font-extrabold text-xs sm:text-sm cursor-pointer"
              >
                ✕ Cerrar
              </button>
            </div>

            <img
              src={postSeleccionado.imagen}
              alt={postSeleccionado.titulo}
              className="w-full h-52 object-cover rounded-2xl border border-slate-700"
            />

            {postSeleccionado.videoEmbedUrl && (
              <div className="rounded-2xl overflow-hidden border border-rose-500/50 aspect-video w-full bg-slate-950">
                <iframe
                  src={postSeleccionado.videoEmbedUrl}
                  className="w-full h-full border-0"
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title={postSeleccionado.titulo}
                ></iframe>
              </div>
            )}

            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-extrabold">
                {postSeleccionado.categoria}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {postSeleccionado.titulo}
              </h3>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {postSeleccionado.texto}
              </p>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-200">
                <div>
                  📍 <strong className="text-amber-300">Sede Oficial:</strong>{" "}
                  {postSeleccionado.sede}
                </div>
                <div>
                  🕒 <strong className="text-amber-300">Horario / Periodo:</strong>{" "}
                  {postSeleccionado.horario}
                </div>
                <div>
                  📋 <strong className="text-amber-300">Requisitos / Detalles:</strong>{" "}
                  {postSeleccionado.requisitos}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => handleLeerPostDeepgram(postSeleccionado)}
                className="px-4 py-2.5 rounded-xl bg-[#0d6e52] hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm cursor-pointer"
              >
                🔊 Escuchar con Voz Deepgram
              </button>
              {onSelectEventForSalvita && (
                <button
                  type="button"
                  onClick={() => {
                    const p = postSeleccionado;
                    setPostSeleccionado(null);
                    onSelectEventForSalvita(p);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer"
                >
                  💬 Preguntarle a Salvita en el Chat
                </button>
              )}
              <button
                type="button"
                onClick={() => setPostSeleccionado(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm cursor-pointer"
              >
                Volver al Muro
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

