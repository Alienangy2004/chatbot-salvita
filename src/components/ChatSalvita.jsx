// ============================================================================
// src/components/ChatSalvita.jsx
// Pestaña 1: Escenario 3D Meshy + Chat Interactivo con Voz 100% Deepgram y Portal Facebook
// ============================================================================

import React, { useEffect, useRef, useState } from "react";
import Halcon3DStage from "./Halcon3DStage";
import VoiceCallPanel from "./VoiceCallPanel";
import FacebookInPagePortal from "./FacebookInPagePortal";
import { AERIAL_CLEAN_SRC } from "../data/campusSpots";
import { FACEBOOK_OPCION2_FRASE } from "../services/facebookService";
import { speakSalvitaText } from "../services/deepgramVoiceAgent";

function formatBotHtml(htmlText) {
  return (htmlText || "")
    .replace(/\n/g, "<br/>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#1B396A] underline font-extrabold">$1 ↗</a>'
    );
}

export default function ChatSalvita({
  messages,
  fbPosts = [],
  voiceEnabled,
  isSpeaking,
  animState,
  callState,
  onSendMessage,
  onToggleVoice,
  onToggleCall,
  onResetChat,
  onShowMenu,
  onOpenLiveEvents,
  onOpenFacebookTab,
  onOpenMapTab,
  onTriggerFbRss,
  onTriggerFbPlugin
}) {
  const [inputText, setInputText] = useState("");
  const chatScrollRef = useRef(null);

  const quickChips = [
    {
      text: "¡Buenos días Salvita!",
      label: "☀️ ¡Buenos días!",
      style: "bg-white hover:bg-blue-50 text-[#1B396A] border-slate-300 font-bold"
    },
    {
      text: "¿Qué eres y quién te creó?",
      label: "🤖 ¿Qué eres?",
      style: "bg-white hover:bg-blue-50 text-[#1B396A] border-slate-300 font-bold"
    },
    {
      text: "¿Qué eventos hay esta semana?",
      label: "⏳ Próximos (7 días)",
      style: "bg-white hover:bg-blue-50 text-[#1B396A] border-slate-300 font-bold"
    },
    {
      text: "¿Qué publicaciones y noticias recientes hay en el Facebook del ITGAM?",
      label: "📘 Noticias Facebook",
      style: "bg-blue-50 hover:bg-blue-100 text-[#1877F2] border-blue-300 font-extrabold"
    },
    {
      text: "¿Hay algún evento en vivo hoy?",
      label: "🔴 ¿Qué hay en vivo?",
      style: "bg-white hover:bg-rose-50 text-rose-700 border-rose-300 font-bold"
    },
    {
      text: "Cuéntame un dato curioso o chiste del ITGAM",
      label: "😄 Dato curioso",
      style: "bg-white hover:bg-emerald-50 text-emerald-800 border-slate-300 font-bold"
    }
  ];

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  return (
    <section
      id="view-chat"
      className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
    >
      <Halcon3DStage
        animState={animState}
        onTriggerFbRss={onTriggerFbRss}
        onTriggerFbPlugin={onTriggerFbPlugin}
      />

      <div className="lg:col-span-7 w-full bg-white text-slate-800 rounded-3xl shadow-2xl border-4 border-slate-800 overflow-hidden flex flex-col min-h-[600px] sm:min-h-[680px] lg:h-[780px]">
        <div className="px-4 sm:px-6 py-4 bg-white border-b-2 border-emerald-600 flex items-center justify-between gap-3 shadow-xs flex-wrap">
          <div className="flex items-center gap-3">
            <div
              id="chatAvatarBadge"
              className={`w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-b from-[#1B396A] to-[#0d6e52] p-0.5 flex items-center justify-center shadow transition ${
                isSpeaking ? "salvita-speaking" : ""
              }`}
            >
              <div className="w-full h-full rounded-full bg-[#1B396A] flex flex-col items-center justify-center text-white px-2">
                <span className="text-lg leading-none">🦉</span>
                <span className="text-[9px] font-extrabold tracking-widest text-emerald-300">
                  ITGAM
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-black text-slate-900">
                Salvita - Asistente ITGAM
              </h2>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-600">
                <span id="salvitaStatusLabel">
                  Voz 100% Deepgram • ¡Salúdame o pregúntame lo que gustes!
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 online-dot"></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              id="btnToggleVoice"
              type="button"
              onClick={onToggleVoice}
              className={
                voiceEnabled
                  ? "px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-emerald-500 text-slate-950 rounded-full transition shadow cursor-pointer"
                  : "px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition cursor-pointer"
              }
              title="Activar/Desactivar voz Deepgram de Salvita"
            >
              {voiceEnabled ? "🔊 Voz Deepgram: On" : "🔇 Voz Deepgram: Off"}
            </button>
            <button
              id="btnGoToLiveFromChat"
              type="button"
              onClick={onOpenLiveEvents}
              className="px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-full transition cursor-pointer"
              title="Ver Eventos en Vivo y Transmisión"
            >
              🔴 En Vivo
            </button>
            {onOpenFacebookTab && (
              <button
                type="button"
                onClick={onOpenFacebookTab}
                className="px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-blue-100 hover:bg-blue-200 text-[#1877F2] rounded-full transition cursor-pointer"
                title="Abrir Portal Facebook ITGAM dentro de esta misma pestaña"
              >
                📘 Facebook
              </button>
            )}
            <button
              id="btnShowMapTop"
              type="button"
              onClick={onOpenMapTab}
              className="px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-full transition cursor-pointer"
              title="Ver croquis aéreo y Google Maps"
            >
              🛰️ Croquis
            </button>
            <button
              id="btnShowMenu"
              type="button"
              onClick={onShowMenu}
              className="px-4 py-2 text-xs sm:text-sm font-extrabold bg-[#1B396A] hover:bg-[#152c52] text-white rounded-full transition shadow-xs cursor-pointer"
            >
              📋 Menú
            </button>
            <button
              id="btnClearChat"
              type="button"
              onClick={onResetChat}
              className="px-3 py-2 text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition cursor-pointer"
              title="Reiniciar conversación"
            >
              🔄
            </button>
          </div>
        </div>

        <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2 overflow-x-auto custom-scroll text-xs sm:text-sm">
          <span className="font-extrabold text-slate-600 whitespace-nowrap">Charla rápida:</span>
          {quickChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => onSendMessage(chip.text)}
              className={`quick-chat-chip px-3.5 py-1.5 rounded-full border whitespace-nowrap transition cursor-pointer ${chip.style}`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div
          id="chatMessages"
          ref={chatScrollRef}
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 custom-scroll bg-slate-50"
        >
          {messages.map((msg) => {
            if (msg.sender === "user") {
              const trimmed = (msg.text || "").trim();
              const isShortCode =
                /^[1-8abcdABCD]$/.test(trimmed) || /^(SÍ|NO|Sí|No)$/i.test(trimmed);
              return (
                <div key={msg.id} className="flex justify-end msg-enter">
                  {isShortCode ? (
                    <div className="w-12 h-12 rounded-full bg-[#0d6e52] text-white font-black text-base sm:text-lg flex items-center justify-center shadow-md">
                      {trimmed.toUpperCase()}
                    </div>
                  ) : (
                    <div className="max-w-[85%] bg-[#0d6e52] text-white font-semibold px-5 py-3.5 rounded-2xl rounded-br-xs shadow-md text-sm sm:text-base md:text-[17px] leading-relaxed whitespace-pre-line">
                      {trimmed}
                    </div>
                  )}
                </div>
              );
            }

            if (msg.type === "fb_rss") {
              return (
                <div key={msg.id} className="space-y-3 msg-enter">
                  <div className="flex items-end gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1B396A] text-white flex items-center justify-center text-base font-bold flex-shrink-0 shadow">
                      🦅
                    </div>
                    <div className="max-w-[94%] bg-slate-200/95 text-slate-800 px-5 py-4 rounded-2xl rounded-bl-xs shadow-xs text-sm sm:text-base leading-relaxed space-y-3">
                      <div>
                        <strong>Salvita (Noticias y Eventos Facebook ITGAM):</strong> ¡Claro! Tengo
                        vista de halcón 🦅. Aquí tienes las publicaciones y eventos oficiales del{" "}
                        <strong>ITGAM</strong> extraídos en tiempo real (todo dentro de esta misma
                        pestaña):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {(msg.posts || []).map((post) => (
                          <div
                            key={post.id}
                            className="bg-white border border-slate-300 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
                          >
                            <div>
                              <img
                                src={post.imagen}
                                alt={post.titulo}
                                className="w-full h-36 object-cover block border-b border-slate-200"
                              />
                              <div className="p-3.5 space-y-1.5">
                                <div className="text-xs font-extrabold text-[#1877F2] uppercase">
                                  {post.fecha}
                                </div>
                                <div className="text-sm sm:text-base font-extrabold text-slate-900">
                                  {post.titulo}
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  {post.texto}
                                </p>
                              </div>
                            </div>
                            <div className="px-3.5 pb-3.5 pt-2 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  speakSalvitaText(`${post.titulo}. ${post.texto}`, true, true)
                                }
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition cursor-pointer"
                              >
                                🔊 Voz Deepgram
                              </button>
                              {onOpenFacebookTab && (
                                <button
                                  type="button"
                                  onClick={onOpenFacebookTab}
                                  className="px-3 py-1.5 rounded-lg bg-[#1877F2] hover:bg-blue-700 text-white text-xs font-extrabold transition cursor-pointer"
                                >
                                  📘 Ver en Portal Facebook Aquí
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            if (msg.type === "fb_plugin") {
              return (
                <div key={msg.id} className="space-y-3 msg-enter">
                  <div className="flex items-end gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1B396A] text-white flex items-center justify-center text-base font-bold flex-shrink-0 shadow">
                      🦅
                    </div>
                    <div className="max-w-[94%] bg-slate-200/95 text-slate-800 px-5 py-4 rounded-2xl rounded-bl-xs shadow-xs text-sm sm:text-base leading-relaxed space-y-3 w-full">
                      <div>
                        <strong>Salvita (Portal Facebook ITGAM Integrado):</strong>{" "}
                        {FACEBOOK_OPCION2_FRASE}
                      </div>
                      <div className="rounded-2xl overflow-hidden border-2 border-[#1877F2] bg-slate-900 p-3 shadow-inner w-full">
                        <FacebookInPagePortal posts={fbPosts} compact={true} />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={onTriggerFbRss}
                          className="px-4 py-2 rounded-xl bg-[#0d6e52] hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition cursor-pointer"
                        >
                          📡 Escuchar Resumen con Voz Deepgram
                        </button>
                        {onOpenFacebookTab && (
                          <button
                            type="button"
                            onClick={onOpenFacebookTab}
                            className="px-4 py-2 rounded-xl bg-[#1877F2] hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm transition cursor-pointer"
                          >
                            📘 Abrir Portal Facebook Completo (En esta pestaña)
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="space-y-3 msg-enter">
                <div className="flex items-end gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B396A] text-white flex items-center justify-center text-base font-bold flex-shrink-0 shadow">
                    🦉
                  </div>
                  <div className="max-w-[88%] bg-slate-200/90 text-slate-900 px-5 py-3.5 rounded-2xl rounded-bl-xs shadow-xs text-sm sm:text-base md:text-[17px] leading-relaxed space-y-2.5">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: `<strong>Salvita:</strong> ${formatBotHtml(msg.text)}`
                      }}
                    />
                    {msg.includeMiniCroquis && (
                      <div className="pt-2">
                        <div className="rounded-2xl overflow-hidden border-2 border-[#1B396A] relative">
                          <img
                            src={AERIAL_CLEAN_SRC}
                            alt="Vista Aérea Satelital Limpia del ITGAM"
                            className="w-full h-auto block"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={onOpenMapTab}
                          className="mt-2.5 w-full py-2.5 px-4 rounded-xl bg-[#1B396A] hover:bg-[#0d6e52] text-white font-extrabold text-sm sm:text-base transition shadow cursor-pointer"
                        >
                          🛰️ Abrir Croquis Aéreo Interactivo y Google Maps en Grande
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {msg.pills && msg.pills.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2.5 pt-1 px-2">
                    {msg.pills.map((btn, idx) => {
                      const bgClass =
                        btn.color === "green"
                          ? "bg-[#0d6e52] hover:bg-[#09543e] text-white"
                          : "bg-[#1B396A] hover:bg-[#13284c] text-white";
                      return (
                        <button
                          key={`${msg.id}-pill-${idx}`}
                          type="button"
                          onClick={() =>
                            onSendMessage(btn.sendValue, btn.displayBubble || btn.sendValue)
                          }
                          className={`${bgClass} font-extrabold text-sm sm:text-base px-5 py-2.5 rounded-full shadow-md transition transform active:scale-95 cursor-pointer`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <VoiceCallPanel callState={callState} onToggleCall={onToggleCall} />

        <form
          id="chatForm"
          onSubmit={handleSubmit}
          className="p-3.5 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2.5"
        >
          <input
            id="chatInput"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            autoComplete="off"
            placeholder="Salúdame ('buenos días', '¿qué eres?') o pregunta por eventos, Facebook, croquis o cursos..."
            className="flex-1 bg-slate-100 text-slate-900 placeholder-slate-500 text-sm sm:text-base md:text-lg px-5 py-3 rounded-full border-2 border-slate-300 focus:outline-none focus:border-[#1B396A] focus:bg-white transition"
          />
          <button
            type="submit"
            aria-label="Enviar mensaje"
            className="w-12 h-12 rounded-full bg-[#1B396A] hover:bg-[#0d6e52] text-white flex items-center justify-center shadow-lg transition flex-shrink-0 cursor-pointer"
          >
            <svg className="w-6 h-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
