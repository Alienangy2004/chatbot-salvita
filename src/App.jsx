// ============================================================================
// src/App.jsx
// Componente raíz de "Salvita - Eventos ITGAM"
// Orquesta las 5 pestañas (incluyendo Portal Facebook Integrado en la misma pestaña),
// clasificación de eventos en tiempo real, motor ML local y voz 100% Deepgram Aura-2
// ============================================================================

import React, { useEffect, useRef, useState } from "react";
import HeaderInstitucional from "./components/HeaderInstitucional";
import ChatSalvita from "./components/ChatSalvita";
import EventosCatalogo from "./components/EventosCatalogo";
import FacebookInPagePortal from "./components/FacebookInPagePortal";
import CroquisAereoMap from "./components/CroquisAereoMap";
import CursosComplementarias from "./components/CursosComplementarias";
import {
  RAW_ITGAM_EVENTS,
  clasificarEventosEnTiempoReal
} from "./data/eventsData";
import {
  DECISION_TREE,
  MAIN_MENU_PILLS,
  ML_INTENTS_DATASET,
  OUT_OF_SCOPE_RULES,
  SalvitaMLClassifier,
  STOPWORDS_ES,
  TWENTY_QA,
  normalizeText
} from "./services/mlClassifier";
import {
  FACEBOOK_OPCION1_RESUMEN_HABLADO,
  FACEBOOK_OPCION2_FRASE,
  obtenerCachePublicacionesFB,
  obtenerPublicacionesFacebookRSS
} from "./services/facebookService";
import {
  configureVoiceCallbacks,
  iniciarLlamadaHalcon,
  limpiarColaAudioHalcon,
  speakSalvitaText
} from "./services/deepgramVoiceAgent";

export default function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [fbPosts, setFbPosts] = useState(() => obtenerCachePublicacionesFB());
  const [eventsData, setEventsData] = useState(() =>
    clasificarEventosEnTiempoReal(RAW_ITGAM_EVENTS, obtenerCachePublicacionesFB(), new Date())
  );
  const [activeEventStatusTab, setActiveEventStatusTab] = useState("EN_VIVO");
  const [showLiveStream, setShowLiveStream] = useState(true);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState("AUDITORIO");

  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const voiceEnabledRef = useRef(false);
  const [animState, setAnimState] = useState("Idle");
  const [callState, setCallState] = useState({
    activa: false,
    textoEstado: "Haz clic en el botón para conversar con voz Deepgram en tiempo real",
    animarOndas: false,
    hablando: false
  });
  const [lastSyncTime, setLastSyncTime] = useState(() =>
    new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
  );
  const [liveRefreshKey, setLiveRefreshKey] = useState(1);

  const classifierRef = useRef(new SalvitaMLClassifier(ML_INTENTS_DATASET));
  const rawEventsRef = useRef(RAW_ITGAM_EVENTS);
  const chatFlowRef = useRef({
    currentDecisionNode: null,
    pendingFollowUp: null
  });
  const msgCounterRef = useRef(1);

  const buildInitialMessages = () => {
    msgCounterRef.current = 3;
    return [
      {
        id: "msg-1",
        sender: "bot",
        text: "¡Hola! 👋🦅 Soy **Salvita**, tu amigo y asistente virtual de Eventos del **ITGAM (Instituto Tecnológico de Gustavo A. Madero)** con voz neural **Deepgram Aura-2**. Puedes saludarme, platicar conmigo o elegir un tema para comenzar:",
        pills: [],
        includeMiniCroquis: false
      },
      {
        id: "msg-2",
        sender: "bot",
        text: "Selecciona una opción del menú o escríbeme libremente tu pregunta:",
        pills: MAIN_MENU_PILLS.map((p) => ({
          label: p.label,
          sendValue: p.num,
          displayBubble: p.num,
          color: p.color
        })),
        includeMiniCroquis: false
      }
    ];
  };

  const [messages, setMessages] = useState(buildInitialMessages);

  const nextId = () => {
    msgCounterRef.current += 1;
    return `msg-${msgCounterRef.current}-${Date.now()}`;
  };

  const appendUserBubble = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "user",
        text
      }
    ]);
  };

  const appendBotBubble = (text, pills = [], includeMiniCroquis = false, skipSpeak = false) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "bot",
        text,
        pills,
        includeMiniCroquis
      }
    ]);
    if (!skipSpeak) {
      speakSalvitaText(text, false, voiceEnabledRef.current);
    }
  };

  const mostrarPublicacionesFacebookOpcion1 = async () => {
    const posts = await obtenerPublicacionesFacebookRSS();
    setFbPosts(posts);
    setEventsData(clasificarEventosEnTiempoReal(rawEventsRef.current, posts, new Date()));
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "bot",
        type: "fb_rss",
        posts
      }
    ]);
    speakSalvitaText(FACEBOOK_OPCION1_RESUMEN_HABLADO, true, true);
  };

  const mostrarTableroFacebookOpcion2 = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "bot",
        type: "fb_plugin"
      }
    ]);
    speakSalvitaText(FACEBOOK_OPCION2_FRASE, true, true);
  };

  const showMainMenuGreeting = (isReset = false) => {
    chatFlowRef.current.currentDecisionNode = null;
    chatFlowRef.current.pendingFollowUp = null;
    if (isReset) {
      setMessages(buildInitialMessages());
      return;
    }
    appendBotBubble(
      "Selecciona una opción del menú o escríbeme libremente tu pregunta:",
      MAIN_MENU_PILLS.map((p) => ({
        label: p.label,
        sendValue: p.num,
        displayBubble: p.num,
        color: p.color
      }))
    );
  };

  const triggerDecisionNode = (nodeId) => {
    const node = DECISION_TREE[nodeId];
    if (!node) return;
    chatFlowRef.current.currentDecisionNode = nodeId;
    chatFlowRef.current.pendingFollowUp = null;

    const pills = node.opciones.map((o, idx) => ({
      label: o.labelCorto || o.texto,
      sendValue: o.letra,
      displayBubble: o.letra,
      color: idx % 2 === 0 ? "blue" : "green"
    }));

    const showCroquisInline = nodeId === "D10";
    appendBotBubble(node.preguntaBot, pills, showCroquisInline);
  };

  const handleUserMessage = (rawInput, bubbleOverride = null) => {
    const trimmed = (rawInput || "").trim();
    if (!trimmed) return;

    appendUserBubble(bubbleOverride || trimmed);
    const norm = normalizeText(trimmed);

    if (norm === "menu" || norm === "volver al menu" || norm === "inicio") {
      showMainMenuGreeting(false);
      return;
    }

    // Detección directa cuando el usuario pregunta por publicaciones o noticias de Facebook del ITGAM
    if (
      (norm.includes("publicaciones") && norm.includes("facebook")) ||
      (norm.includes("noticias") && norm.includes("facebook")) ||
      norm.includes("tablero de facebook") ||
      norm.includes("portal de facebook") ||
      norm.includes("ultimas publicaciones")
    ) {
      mostrarTableroFacebookOpcion2();
      mostrarPublicacionesFacebookOpcion1();
      return;
    }

    // Respuesta dinámica en tiempo real para "¿Hay algún evento en vivo hoy?"
    if (
      norm.includes("en vivo hoy") ||
      norm.includes("evento en vivo") ||
      norm.includes("que hay en vivo") ||
      norm.includes("sucediendo hoy")
    ) {
      const liveNow = eventsData.filter((e) => e.estado === "EN_VIVO");
      const listText = liveNow
        .slice(0, 6)
        .map(
          (ev, i) =>
            `${i + 1}. **${ev.titulo}** (${ev.fecha}) — Sede: ${ev.sede}${
              ev.horario ? ` • ${ev.horario}` : ""
            }`
        )
        .join("\n");

      chatFlowRef.current.pendingFollowUp = {
        question:
          "¿Deseas abrir la sección de Eventos en Vivo y Transmisiones ahora mismo (dentro de esta misma pestaña)?",
        answerOnYes:
          "¡Listo! Te abrí el Centro de Eventos en Vivo y el Portal Facebook integrado.",
        openEventsTab: "EN_VIVO"
      };
      appendBotBubble(
        `🔴 **Eventos y Actividades en Vivo Hoy en el ITGAM (${liveNow.length} activos en tiempo real):**\n\n${listText}\n\n¿Deseas abrir la sección de Eventos en Vivo y Transmisiones ahora mismo?`,
        [
          { label: "SÍ, ver Eventos en Vivo", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
          { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
        ]
      );
      return;
    }

    // Respuesta dinámica en tiempo real para "¿Qué eventos hay esta semana?"
    if (
      norm.includes("eventos hay esta semana") ||
      norm.includes("proximos 7 dias") ||
      norm.includes("eventos de esta semana") ||
      norm.includes("proxima semana")
    ) {
      const upcomingWeek = eventsData.filter((e) => e.estado === "PROXIMO_SEMANA");
      const listText = upcomingWeek
        .slice(0, 6)
        .map((ev, i) => `${i + 1}. **${ev.titulo}** (${ev.fecha}) — Sede: ${ev.sede}`)
        .join("\n");

      chatFlowRef.current.pendingFollowUp = {
        question: "¿Quieres que te lleve al apartado de Próximos Eventos (7 días) para verlos todos?",
        answerOnYes:
          "¡Aquí tienes los eventos próximos de los siguientes 7 días actualizados en tiempo real!",
        openEventsTab: "PROXIMO_SEMANA"
      };
      appendBotBubble(
        `⏳ **Próximos Eventos de la Semana en el ITGAM (${upcomingWeek.length} programados en los próximos 7 días):**\n\n${listText}\n\n¿Quieres que te lleve al apartado de Próximos Eventos (7 días) para verlos todos?`,
        [
          { label: "SÍ, ver Próximos (7 días)", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
          { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
        ]
      );
      return;
    }

    // Despedida o Agradecimiento Amigable
    if (
      norm === "gracias" ||
      norm === "muchas gracias es todo" ||
      norm === "muchas gracias" ||
      norm === "es todo" ||
      norm === "adios" ||
      norm === "hasta luego" ||
      norm === "bye"
    ) {
      chatFlowRef.current.currentDecisionNode = null;
      chatFlowRef.current.pendingFollowUp = null;
      appendBotBubble(
        "¡Con muchísimo gusto! 😊🦅 Para eso estamos en el ITGAM. Si más tarde se te ofrece revisar otra fecha o platicar un rato, aquí estaré en línea. ¡Mucho éxito en tus clases!"
      );
      return;
    }

    // Error 10: Solo símbolos
    if (/^[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ]+$/.test(trimmed)) {
      appendBotBubble(
        "¡Uy! Vi puros signos 😄. Cuéntame con confianza, ¿tienes alguna duda sobre los eventos de esta semana en el ITGAM o solo querías saludarme?",
        [
          {
            label: "⏳ Ver próximos eventos (7 días)",
            sendValue: "¿Qué eventos hay esta semana?",
            color: "blue"
          },
          {
            label: "📋 Ver menú de opciones",
            sendValue: "menu",
            displayBubble: "Menú",
            color: "green"
          }
        ]
      );
      return;
    }

    // Respuesta a Pregunta de Seguimiento (SÍ / NO)
    if (chatFlowRef.current.pendingFollowUp) {
      const isYes =
        /^(si|sii|sip|claro|por favor|si por favor|si dime|si me ayudaria|si me encantaria|si es importante|si muestramelas|si para liberar el lugar|si me interesa|si para estar preparados|si a ver|ok|va|dale)$/.test(
          norm
        );
      const isNo = /^(no|nop|no gracias|nel|todo bien|ya no)$/.test(norm);

      if (isYes) {
        const followObj = chatFlowRef.current.pendingFollowUp;
        chatFlowRef.current.pendingFollowUp = null;
        appendBotBubble(
          `${followObj.answerOnYes}\n\n¿En qué más te puedo apoyar hoy?`,
          [
            {
              label: "⏳ Próximos (1 Semana)",
              sendValue: "¿Qué eventos hay esta semana?",
              color: "blue"
            },
            {
              label: "🔴 En Vivo Hoy",
              sendValue: "¿Hay algún evento en vivo hoy?",
              color: "green"
            },
            {
              label: "📋 Menú Principal",
              sendValue: "menu",
              displayBubble: "Menú",
              color: "blue"
            }
          ],
          Boolean(followObj.openMap)
        );
        if (followObj.openMap) {
          setActiveTab("map");
          if (followObj.mapSpot) setSelectedSpot(followObj.mapSpot);
        } else if (followObj.openEventsTab) {
          setActiveTab("events");
          setActiveEventStatusTab(followObj.openEventsTab);
        } else if (followObj.openPdf) {
          setActiveTab("events");
          setShowPdfViewer(true);
        }
        return;
      } else if (isNo) {
        chatFlowRef.current.pendingFollowUp = null;
        appendBotBubble(
          "¡Perfecto, no hay ningún problema! 😊 Recuerda que puedes preguntarme lo que quieras o saludarme cuando gustes. ¡Go ITGAM! 🦅"
        );
        return;
      }
      chatFlowRef.current.pendingFollowUp = null;
    }

    // Selección de sub-opción A, B, C, D en el Árbol de Decisiones
    if (chatFlowRef.current.currentDecisionNode && /^[abcd]$/.test(norm)) {
      const node = DECISION_TREE[chatFlowRef.current.currentDecisionNode];
      const letter = norm.toUpperCase();
      const chosen = node.opciones.find((o) => o.letra === letter);
      if (chosen) {
        if (chosen.nextDecision) {
          triggerDecisionNode(chosen.nextDecision);
          return;
        } else {
          chatFlowRef.current.currentDecisionNode = null;
          chatFlowRef.current.pendingFollowUp = {
            question: chosen.seguimiento || node.seguimiento,
            answerOnYes: chosen.respSeguimiento || node.respSeguimiento,
            openMap: Boolean(chosen.openMap),
            mapSpot: chosen.mapSpot || null,
            openPdf: Boolean(chosen.openPdf),
            openEventsTab: chosen.openEventsTab || null
          };
          appendBotBubble(
            `${chosen.respuestaDirecta || node.respuestaBase}\n\n${
              chatFlowRef.current.pendingFollowUp.question
            }`,
            [
              { label: "SÍ", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
              { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
            ],
            Boolean(chosen.openMap)
          );
          return;
        }
      }
    }

    // Selección numérica del Menú Principal (1 al 8)
    if (/^\d+$/.test(norm)) {
      const numVal = parseInt(norm, 10);
      if (numVal >= 1 && numVal <= 8) {
        const menuOpt = MAIN_MENU_PILLS.find((o) => o.num === String(numVal));
        triggerDecisionNode(menuOpt.decision);
        return;
      } else {
        appendBotBubble(
          "¡Ups! Solo tengo opciones numeradas del 1 al 8 en mi menú 😊, o si prefieres escríbeme tu pregunta con tus propias palabras:",
          MAIN_MENU_PILLS.map((p) => ({
            label: p.label,
            sendValue: p.num,
            displayBubble: p.num,
            color: p.color
          }))
        );
        return;
      }
    }

    // Charla Conversacional Directa (Saludos, Qué eres, Quién eres, Cómo estás)
    if (
      /^(hola|hola salvita|buenos dias|buen dia|buenas tardes|buenas noches|que onda|hey|saludos)$/.test(
        norm
      ) ||
      norm.startsWith("buenos dias") ||
      norm.startsWith("buenas tardes") ||
      norm.startsWith("buenas noches")
    ) {
      let timeGreeting = "¡Hola, qué alegría saludarte!";
      if (norm.includes("buenos dias") || norm.includes("buen dia"))
        timeGreeting = "¡Muy buenos días! ☀️🦅 Qué gusto que pases a saludarme.";
      else if (norm.includes("buenas tardes"))
        timeGreeting = "¡Excelente tarde! 🌤️🦅 Espero que tus clases en el ITGAM vayan genial.";
      else if (norm.includes("buenas noches"))
        timeGreeting = "¡Muy buenas noches! 🌙🦉 Aquí sigo despierto cuidando el calendario del ITGAM.";

      chatFlowRef.current.pendingFollowUp = {
        question:
          "¿Te gustaría ver los eventos que están sucediendo en vivo hoy o los próximos de esta semana?",
        answerOnYes:
          "¡Mira! Te abrí la cartelera en tiempo real con los eventos en vivo y las publicaciones de Facebook del ITGAM.",
        openEventsTab: "EN_VIVO"
      };
      appendBotBubble(
        `${timeGreeting} Soy **Salvita**, tu asistente virtual de Eventos del **ITGAM** con voz **Deepgram**. Conmigo puedes platicar de forma natural.\n\n¿Te gustaría ver los eventos que están sucediendo en vivo hoy o los próximos de esta semana?`,
        [
          {
            label: "SÍ, ver Eventos en Vivo",
            sendValue: "Sí",
            displayBubble: "SÍ",
            color: "blue"
          },
          { label: "🤖 ¿Qué eres tú?", sendValue: "¿Qué eres y quién te creó?", color: "green" }
        ]
      );
      return;
    }

    if (
      norm.includes("que eres") ||
      norm.includes("quien eres") ||
      norm.includes("como te llamas") ||
      norm.includes("quien te creo") ||
      norm.includes("eres un bot") ||
      norm.includes("eres una ia")
    ) {
      chatFlowRef.current.pendingFollowUp = {
        question: "¿Te gustaría conocer un dato curioso de nuestra escuela o ver los eventos en vivo?",
        answerOnYes:
          "¡Dato curioso! 🦅 El ITGAM cumplió su 17° Aniversario el 2 de septiembre de 2026 (#112) y fue Sede Oficial Regional de InnovaTecNM y HackaTecNM 2026 Región 5."
      };
      appendBotBubble(
        "¡Soy **Salvita**! 🦉✨ Soy el asistente virtual inteligente y compañero estudiantil del **ITGAM (Instituto Tecnológico de Gustavo A. Madero)** con voz neural **Deepgram Aura-2**. Fui entrenado con algoritmos de **Machine Learning (TF-IDF + Naive Bayes + Levenshtein)** para platicar contigo, mostrarte qué eventos están **en vivo**, cuáles ocurrirán en los **próximos 7 días** y todas las publicaciones de **Facebook ITGAM** dentro de esta misma página.\n\n¿Te gustaría conocer un dato curioso de nuestra escuela o ver los eventos en vivo?",
        [
          {
            label: "SÍ, dime el dato curioso",
            sendValue: "Sí",
            displayBubble: "SÍ",
            color: "blue"
          },
          {
            label: "🔴 Ver Eventos en Vivo",
            sendValue: "¿Hay algún evento en vivo hoy?",
            color: "green"
          }
        ]
      );
      return;
    }

    if (
      norm.includes("como estas") ||
      norm.includes("como te va") ||
      norm.includes("como te sientes") ||
      norm === "que tal" ||
      norm === "que haces"
    ) {
      chatFlowRef.current.pendingFollowUp = {
        question:
          "¿Y a ti cómo te va hoy en tus materias? ¿Quieres que te recomiende algún taller recreativo para relajarte?",
        answerOnYes:
          "¡Genial! En el ITGAM tenemos talleres gratuitos de Pintura, Serigrafía, Teatro, Danza Urbana, Salsa, Música, Básquetbol, Voleibol y Ajedrez que además te dan 1 crédito complementario."
      };
      appendBotBubble(
        "¡Todo de maravilla por aquí, con los circuitos al 100% y muy contento de platicar contigo! 😄⚡ Estaba sincronizando en tiempo real los eventos y publicaciones de Facebook del ITGAM.\n\n¿Y a ti cómo te va hoy en tus materias? ¿Quieres que te recomiende algún taller recreativo para relajarte?",
        [
          {
            label: "SÍ, recomiéndame talleres",
            sendValue: "Sí",
            displayBubble: "SÍ",
            color: "blue"
          },
          {
            label: "⏳ Ver eventos de esta semana",
            sendValue: "¿Qué eventos hay esta semana?",
            color: "green"
          }
        ]
      );
      return;
    }

    // Preguntas Fuera de Alcance
    for (const rule of OUT_OF_SCOPE_RULES) {
      if (rule.keywords.some((kw) => norm.includes(kw))) {
        appendBotBubble(rule.response);
        return;
      }
    }

    // Búsqueda directa en los Eventos Reales + Eventos de Facebook
    const matchedEvents = eventsData.filter((ev) => {
      const evNorm = normalizeText(
        `${ev.titulo} ${ev.categoria} ${ev.mes} ${ev.fecha} ${ev.num} ${ev.descripcionFacebook || ""}`
      );
      const words = norm.split(" ").filter((w) => w.length >= 4 && !STOPWORDS_ES.has(w));
      if (words.length === 0) return false;
      const hits = words.filter((w) => evNorm.includes(w));
      return (
        hits.length >= 2 ||
        (words.length === 1 &&
          [
            "muertos",
            "calaveritas",
            "navideno",
            "alfabetizatec",
            "egresados",
            "aniversario",
            "congreso",
            "naranja",
            "libro",
            "revolucion",
            "independencia",
            "propedeutico",
            "titulacion",
            "fichas",
            "admision",
            "ciidti",
            "beca"
          ].includes(words[0]) &&
          evNorm.includes(words[0]))
      );
    });

    if (matchedEvents.length > 0) {
      const topEv = matchedEvents[0];
      chatFlowRef.current.pendingFollowUp = {
        question: "¿Deseas ir al apartado de este evento en el calendario ahora mismo?",
        answerOnYes: "¡Listo! Te muestro el evento en la sección de Eventos.",
        openEventsTab: topEv.estado
      };
      appendBotBubble(
        `¡Encontré esta actividad oficial del ITGAM actualizada en tiempo real! 📅\n\n` +
          `• **Actividad ${topEv.num !== "FB" ? "#" + topEv.num : "(Facebook Oficial ITGAM)"}:** ${
            topEv.titulo
          }\n` +
          `• **Fecha:** ${topEv.fecha}\n` +
          `• **Estado actual:** ${topEv.etiquetaEstado}\n` +
          `• **Sede:** ${topEv.sede}\n` +
          (topEv.horario ? `• **Horario:** ${topEv.horario}\n` : "") +
          (topEv.requisitos ? `• **Requisitos / Detalles:** ${topEv.requisitos}\n` : "") +
          (topEv.descripcionFacebook ? `\n📘 **Detalle Facebook:** ${topEv.descripcionFacebook}\n` : "") +
          `\n¿Deseas ir al apartado de este evento en el calendario ahora mismo?`,
        [
          { label: "SÍ", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
          { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
        ]
      );
      return;
    }

    // Coincidencia con las 20 Preguntas Oficiales
    for (const qa of TWENTY_QA) {
      const normQ = normalizeText(qa.q);
      if (norm === normQ || (norm.length >= 12 && normQ.includes(norm))) {
        chatFlowRef.current.pendingFollowUp = {
          question: qa.followUpQ,
          answerOnYes: qa.followUpA,
          openMap: Boolean(qa.openMap),
          mapSpot: qa.mapSpot || null,
          openEventsTab: qa.openEventsTab || null
        };
        appendBotBubble(
          `${qa.a}\n\n${qa.followUpQ}`,
          [
            { label: "SÍ", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
            { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
          ],
          Boolean(qa.openMap)
        );
        return;
      }
    }

    // Clasificación con Machine Learning (TF-IDF + Coseno + Levenshtein)
    const mlIntent = classifierRef.current.predict(trimmed);
    if (mlIntent) {
      const isMapIntent =
        mlIntent.intent === "Ubicacion_Auditorio" || mlIntent.intent === "Aforo_Sedes";
      let evTabToOpen = null;
      if (mlIntent.intent === "Proximos_Una_Semana") evTabToOpen = "PROXIMO_SEMANA";
      else if (mlIntent.intent === "Eventos_En_Vivo_Ahora") evTabToOpen = "EN_VIVO";
      else if (mlIntent.intent === "Eventos_Programados_Futuro") evTabToOpen = "PROGRAMADO_FUTURO";
      else if (mlIntent.intent === "Eventos_Reales_Pasados") evTabToOpen = "YA_SUCEDIO";

      chatFlowRef.current.pendingFollowUp = {
        question: mlIntent.followUpQ,
        answerOnYes: mlIntent.followUpA,
        openMap: isMapIntent,
        mapSpot: isMapIntent ? "AUDITORIO" : null,
        openEventsTab: evTabToOpen,
        openPdf: mlIntent.intent === "Consultar_General"
      };
      appendBotBubble(
        `${mlIntent.response}\n\n${mlIntent.followUpQ}`,
        [
          { label: "SÍ", sendValue: "Sí", displayBubble: "SÍ", color: "blue" },
          { label: "NO", sendValue: "No", displayBubble: "NO", color: "green" }
        ],
        isMapIntent
      );
      return;
    }

    appendBotBubble(
      `¡Qué interesante lo que me comentas! 🤔✨ Como soy **Salvita**, el asistente estudiantil del **ITGAM**, mi especialidad es platicar contigo sobre la vida en el campus, mostrarte los **eventos en vivo en tiempo real**, las **publicaciones de Facebook ITGAM** o guiarte con el **croquis aéreo**. ¿Qué te gustaría explorar primero?`,
      [
        {
          label: "🔴 Eventos en Vivo Hoy",
          sendValue: "¿Hay algún evento en vivo hoy?",
          color: "green"
        },
        {
          label: "⏳ Próximos Eventos (7 Días)",
          sendValue: "¿Qué eventos hay esta semana?",
          color: "blue"
        },
        {
          label: "📘 Publicaciones Facebook",
          sendValue: "¿Qué publicaciones y noticias recientes hay en el Facebook del ITGAM?",
          color: "green"
        },
        { label: "📋 Ver Menú (1-8)", sendValue: "menu", displayBubble: "Menú", color: "blue" }
      ]
    );
  };

  const syncRealTimeData = async () => {
    try {
      const ts = Date.now();
      let baseEvents = rawEventsRef.current;
      try {
        const r = await fetch(`/intents.json?t=${ts}`, { cache: "no-store" });
        if (r.ok) {
          const data = await r.json();
          if (Array.isArray(data.intenciones_ml) && data.intenciones_ml.length > 0) {
            classifierRef.current = new SalvitaMLClassifier(data.intenciones_ml);
          }
          if (Array.isArray(data.eventos_reales_itgam) && data.eventos_reales_itgam.length > 0) {
            baseEvents = data.eventos_reales_itgam;
            rawEventsRef.current = baseEvents;
          }
        }
      } catch (err) {}

      const posts = await obtenerPublicacionesFacebookRSS();
      setFbPosts(posts);

      // Clasificar todos los eventos en tiempo real según la fecha y hora actual y fusionar Facebook
      const realTimeEvents = clasificarEventosEnTiempoReal(baseEvents, posts, new Date());
      setEventsData(realTimeEvents);

      setLastSyncTime(
        new Date().toLocaleTimeString("es-MX", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );
    } catch (e) {}
  };

  // Cargar datos iniciales, sincronizar automáticamente cada 30 segundos en tiempo real y vincular voz Deepgram
  useEffect(() => {
    syncRealTimeData();
    const syncTimer = setInterval(syncRealTimeData, 30000);

    configureVoiceCallbacks({
      onCallStateChange: (st) => setCallState(st),
      onAnimationStateChange: (anim) => setAnimState(anim),
      onEnableLocalVoiceUI: (enabled) => {
        setVoiceEnabled(enabled);
        voiceEnabledRef.current = enabled;
      },
      onUserTranscript: (text, isLocalFallback) => {
        if (isLocalFallback) {
          handleUserMessage(text);
        } else {
          appendUserBubble(text);
        }
      },
      onAgentTranscript: (text, shouldSpeakLocally) => {
        appendBotBubble(text, [], false, !shouldSpeakLocally);
      },
      onFacebookTrigger: () => {
        mostrarTableroFacebookOpcion2();
        mostrarPublicacionesFacebookOpcion1();
      }
    });
    return () => clearInterval(syncTimer);
  }, []);

  const handleToggleVoice = () => {
    const nextVal = !voiceEnabled;
    setVoiceEnabled(nextVal);
    voiceEnabledRef.current = nextVal;
    if (nextVal) {
      speakSalvitaText(
        "¡Hola! Mi voz neural de Deepgram está activada. Pregúntame lo que gustes sobre los eventos y publicaciones del ITGAM.",
        true,
        true
      );
    } else {
      limpiarColaAudioHalcon();
      setAnimState("Idle");
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col selection:bg-blue-500 selection:text-white">
      <HeaderInstitucional
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isSpeaking={animState === "Talking" || callState.hablando}
        lastSyncTime={lastSyncTime}
        onManualRefresh={() => {
          syncRealTimeData();
          setLiveRefreshKey((k) => k + 1);
        }}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col">
        {activeTab === "chat" && (
          <ChatSalvita
            messages={messages}
            fbPosts={fbPosts}
            voiceEnabled={voiceEnabled}
            isSpeaking={animState === "Talking" || callState.hablando}
            animState={animState}
            callState={callState}
            onSendMessage={handleUserMessage}
            onToggleVoice={handleToggleVoice}
            onToggleCall={iniciarLlamadaHalcon}
            onResetChat={() => showMainMenuGreeting(true)}
            onShowMenu={() => showMainMenuGreeting(false)}
            onOpenLiveEvents={() => {
              setActiveTab("events");
              setActiveEventStatusTab("EN_VIVO");
              setShowLiveStream(true);
            }}
            onOpenFacebookTab={() => setActiveTab("facebook")}
            onOpenMapTab={() => setActiveTab("map")}
            onTriggerFbRss={mostrarPublicacionesFacebookOpcion1}
            onTriggerFbPlugin={mostrarTableroFacebookOpcion2}
          />
        )}

        {activeTab === "events" && (
          <EventosCatalogo
            events={eventsData}
            fbPosts={fbPosts}
            activeStatusTab={activeEventStatusTab}
            onSelectStatusTab={setActiveEventStatusTab}
            showLiveStream={showLiveStream}
            onToggleLiveStream={() => setShowLiveStream((v) => !v)}
            showPdfViewer={showPdfViewer}
            onTogglePdfViewer={() => setShowPdfViewer((v) => !v)}
            onAskSalvitaAboutEvent={(ev) => {
              setActiveTab("chat");
              handleUserMessage(`Información sobre la actividad: ${ev.titulo}`);
            }}
            onOpenFacebookTab={() => setActiveTab("facebook")}
            liveRefreshKey={liveRefreshKey}
            onRefreshLiveStream={() => {
              syncRealTimeData();
              setLiveRefreshKey((k) => k + 1);
            }}
          />
        )}

        {activeTab === "facebook" && (
          <FacebookInPagePortal
            posts={fbPosts}
            compact={false}
            onSelectEventFromFb={(post) => {
              setActiveTab("chat");
              handleUserMessage(`Información sobre la actividad: ${post.titulo}`);
            }}
          />
        )}

        {activeTab === "map" && (
          <CroquisAereoMap selectedSpot={selectedSpot} onSelectSpot={setSelectedSpot} />
        )}

        {activeTab === "courses" && (
          <CursosComplementarias
            onAskSalvitaAboutCourse={(course) => {
              setActiveTab("chat");
              handleUserMessage(
                `¿Qué cursos de actividades complementarias hay en el ITGAM y cómo me inscribo a ${course.nombre}?`
              );
            }}
          />
        )}
      </main>
    </div>
  );
}
