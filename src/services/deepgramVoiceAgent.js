// ============================================================================
// src/services/deepgramVoiceAgent.js
// Sistema de Voz 100% Exclusivo con Deepgram AI (CERO voces robóticas del navegador)
// - WebSocket Deepgram Voice Agent (wss://agent.deepgram.com/v1/agent/converse)
// - WebSocket Deepgram Live STT (wss://api.deepgram.com/v1/listen - nova-3)
// - Deepgram Aura-2 TTS (aura-2-olivia-es a 24kHz PCM) para TODAS las respuestas
// - AudioAnalyser en tiempo real (0-255) para el Lip-Sync del Halcón 3D
// ============================================================================

import { obtenerResumenTextoPublicacionesFB } from "./facebookService";
import { normalizeText } from "./mlClassifier";

const PRECONFIGURED_DEEPGRAM_API_KEY =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_DEEPGRAM_API_KEY) ||
  "29a62555e14405bea186f2d3b414384dd66a04ac";

export const DEEPGRAM_VOICE_MODEL = "aura-2-olivia-es";

let socketDeepgram = null;
let socketDeepgramSTT = null;
let micStreamHalcon = null;
let audioInputContext = null;
let audioProcessorNode = null;
let audioOutputContext = null;
let nextAudioPlayTime = 0;
let activeAudioSources = [];
let llamadaHalconActiva = false;
let reconocimientoVozLocal = null;
let modoDirectoDeepgramActivo = false;

let analizadorAudioHalcon = null;
let datosFrecuenciaAudio = null;
let ttsAbortController = null;
let ttsRequestCounter = 0;

const listeners = {
  onCallStateChange: null,
  onAnimationStateChange: null,
  onUserTranscript: null,
  onAgentTranscript: null,
  onFacebookTrigger: null,
  onEnableLocalVoiceUI: null
};

export function configureVoiceCallbacks(callbacks = {}) {
  Object.assign(listeners, callbacks);
}

function notificarEstadoLlamada(activa, textoEstado, animarOndas = false, hablando = false) {
  if (typeof listeners.onCallStateChange === "function") {
    listeners.onCallStateChange({ activa, textoEstado, animarOndas, hablando });
  }
}

function notificarEstadoAnimacion3D(estado) {
  if (typeof listeners.onAnimationStateChange === "function") {
    listeners.onAnimationStateChange(estado);
  }
}

async function obtenerTokenDeepgramListo() {
  try {
    const resp = await fetch("/api/deepgram-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data && data.token) {
        return data.token;
      }
    }
  } catch (e) {
    // Usa la clave preconfigurada directamente
  }
  return PRECONFIGURED_DEEPGRAM_API_KEY;
}

export function limpiarColaAudioHalcon() {
  ttsRequestCounter += 1;
  if (ttsAbortController) {
    try {
      ttsAbortController.abort();
    } catch (e) {}
    ttsAbortController = null;
  }

  activeAudioSources.forEach((src) => {
    try {
      src.stop();
    } catch (e) {}
  });
  activeAudioSources = [];
  if (audioOutputContext) {
    nextAudioPlayTime = audioOutputContext.currentTime;
  }
  notificarEstadoAnimacion3D("Idle");
}

export function asegurarAnalizadorAudio() {
  if (!audioOutputContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioOutputContext = new AudioCtx({ sampleRate: 24000 });
    nextAudioPlayTime = audioOutputContext.currentTime;
  }
  if (!analizadorAudioHalcon && audioOutputContext) {
    analizadorAudioHalcon = audioOutputContext.createAnalyser();
    analizadorAudioHalcon.fftSize = 256;
    analizadorAudioHalcon.smoothingTimeConstant = 0.62;
    datosFrecuenciaAudio = new Uint8Array(analizadorAudioHalcon.frequencyBinCount);
    analizadorAudioHalcon.connect(audioOutputContext.destination);
  }
}

export function reproducirFragmentoPCM24k(arrayBuffer) {
  if (!arrayBuffer || arrayBuffer.byteLength < 4) return;
  asegurarAnalizadorAudio();
  if (audioOutputContext.state === "suspended") {
    audioOutputContext.resume();
  }

  // Asegurar longitud par para Int16Array
  const byteLen = arrayBuffer.byteLength - (arrayBuffer.byteLength % 2);
  const int16Data = new Int16Array(arrayBuffer, 0, byteLen / 2);
  if (int16Data.length === 0) return;

  const float32Data = new Float32Array(int16Data.length);
  for (let i = 0; i < int16Data.length; i++) {
    float32Data[i] = int16Data[i] / 32768.0;
  }

  const audioBuffer = audioOutputContext.createBuffer(1, float32Data.length, 24000);
  audioBuffer.getChannelData(0).set(float32Data);

  const source = audioOutputContext.createBufferSource();
  source.buffer = audioBuffer;

  if (analizadorAudioHalcon) {
    source.connect(analizadorAudioHalcon);
  } else {
    source.connect(audioOutputContext.destination);
  }

  const now = audioOutputContext.currentTime;
  if (nextAudioPlayTime < now) {
    nextAudioPlayTime = now + 0.02;
  }

  notificarEstadoAnimacion3D("Talking");
  if (llamadaHalconActiva) {
    notificarEstadoLlamada(true, "🦅 El Halcón Peregrino está hablando (Voz Deepgram)...", true, true);
  }

  source.onended = () => {
    activeAudioSources = activeAudioSources.filter((s) => s !== source);
    if (activeAudioSources.length === 0) {
      notificarEstadoAnimacion3D("Idle");
      if (llamadaHalconActiva) {
        notificarEstadoLlamada(true, "🟢 En llamada • Tu turno de hablar...", true, false);
      }
    }
  };

  activeAudioSources.push(source);
  source.start(nextAudioPlayTime);
  nextAudioPlayTime += audioBuffer.duration;
}

export function obtenerVolumenLipSync0a255() {
  if (analizadorAudioHalcon && datosFrecuenciaAudio && activeAudioSources.length > 0) {
    analizadorAudioHalcon.getByteFrequencyData(datosFrecuenciaAudio);
    let suma = 0;
    const binsVoz = Math.min(48, datosFrecuenciaAudio.length);
    for (let i = 2; i < binsVoz; i++) {
      suma += datosFrecuenciaAudio[i];
    }
    return Math.min(255, Math.round((suma / (binsVoz - 2)) * 1.75));
  }
  return 0;
}

function limpiarTextoParaDeepgram(rawText) {
  return (rawText || "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`#•*_|~]/g, " ")
    .replace(/https?:\/\/\S+/g, "enlace oficial")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\bITGAM\b/g, "I, T, G, A, M")
    .replace(/\s+/g, " ")
    .trim();
}

function dividirTextoEnOraciones(cleanText, maxLen = 280) {
  if (!cleanText) return [];
  const rawSentences = cleanText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleanText];
  const chunks = [];
  let current = "";
  for (const s of rawSentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if ((current + " " + trimmed).trim().length <= maxLen) {
      current = (current + " " + trimmed).trim();
    } else {
      if (current) chunks.push(current);
      if (trimmed.length <= maxLen) {
        current = trimmed;
      } else {
        for (let i = 0; i < trimmed.length; i += maxLen) {
          chunks.push(trimmed.slice(i, i + maxLen));
        }
        current = "";
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function sintetizarFragmentoDeepgramPCM(texto, signal) {
  // 1. Intentar primero mediante el endpoint local/serverless /api/deepgram-tts
  try {
    const resp = await fetch("/api/deepgram-tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: texto, model: DEEPGRAM_VOICE_MODEL }),
      signal
    });
    if (resp.ok) {
      const buf = await resp.arrayBuffer();
      if (buf && buf.byteLength > 64) {
        return buf;
      }
    }
  } catch (e) {
    if (e && e.name === "AbortError") throw e;
  }

  // 2. Respaldo directo contra la API oficial de Deepgram Aura-2
  const token = await obtenerTokenDeepgramListo();
  const dgUrl = `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(
    DEEPGRAM_VOICE_MODEL
  )}&encoding=linear16&sample_rate=24000&container=none`;

  const directResp = await fetch(dgUrl, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text: texto }),
    signal
  });

  if (directResp.ok) {
    return await directResp.arrayBuffer();
  }
  return null;
}

// ============================================================================
// Síntesis de voz 100% con Deepgram Aura-2 (NUNCA usa window.speechSynthesis)
// ============================================================================
export async function speakSalvitaText(rawText, forceSpeak = false, currentVoiceEnabled = false) {
  // Asegurar que cualquier síntesis nativa del navegador esté cancelada siempre
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  if (!currentVoiceEnabled && !forceSpeak) return;

  const cleanText = limpiarTextoParaDeepgram(rawText);
  if (!cleanText) return;

  limpiarColaAudioHalcon();
  const myRequestId = ++ttsRequestCounter;
  const controller = new AbortController();
  ttsAbortController = controller;

  const chunks = dividirTextoEnOraciones(cleanText, 280);
  try {
    for (const chunk of chunks) {
      if (myRequestId !== ttsRequestCounter || controller.signal.aborted) break;
      const pcmBuffer = await sintetizarFragmentoDeepgramPCM(chunk, controller.signal);
      if (myRequestId !== ttsRequestCounter || controller.signal.aborted) break;
      if (pcmBuffer && pcmBuffer.byteLength > 0) {
        reproducirFragmentoPCM24k(pcmBuffer);
      }
    }
  } catch (err) {
    // Abortado o finalizado
  }
}

export function detenerLlamadaHalcon() {
  llamadaHalconActiva = false;
  modoDirectoDeepgramActivo = false;

  if (reconocimientoVozLocal) {
    try {
      reconocimientoVozLocal.stop();
    } catch (e) {}
    reconocimientoVozLocal = null;
  }

  if (socketDeepgram) {
    try {
      socketDeepgram.close();
    } catch (e) {}
    socketDeepgram = null;
  }

  if (socketDeepgramSTT) {
    try {
      socketDeepgramSTT.close();
    } catch (e) {}
    socketDeepgramSTT = null;
  }

  if (audioProcessorNode) {
    try {
      audioProcessorNode.disconnect();
    } catch (e) {}
    audioProcessorNode = null;
  }

  if (audioInputContext) {
    try {
      audioInputContext.close();
    } catch (e) {}
    audioInputContext = null;
  }

  if (micStreamHalcon) {
    micStreamHalcon.getTracks().forEach((track) => track.stop());
    micStreamHalcon = null;
  }

  limpiarColaAudioHalcon();

  notificarEstadoLlamada(
    false,
    "Llamada finalizada • Presiona 'Hablar con el Halcón' cuando gustes",
    false,
    false
  );
}

// ============================================================================
// Modo Conversacional Directo con Deepgram Live Listen (nova-3) + Deepgram Aura-2 TTS
// Se activa automáticamente si el Agent WebSocket requiere llave externa de LLM,
// garantizando que SIEMPRE se escuche únicamente la voz de Deepgram.
// ============================================================================
async function activarModoConversacionDeepgramDirecto(saludoInicial) {
  if (!llamadaHalconActiva || modoDirectoDeepgramActivo) return;
  modoDirectoDeepgramActivo = true;

  if (typeof listeners.onEnableLocalVoiceUI === "function") {
    listeners.onEnableLocalVoiceUI(true);
  }

  notificarEstadoLlamada(
    true,
    "🟢 Conectado con Voz Deepgram Aura-2 • ¡Háblame al micrófono!",
    true,
    true
  );

  if (typeof listeners.onAgentTranscript === "function") {
    listeners.onAgentTranscript(saludoInicial, true);
  }

  // Conectar WebSocket de transcripción en vivo de Deepgram (nova-3)
  try {
    const token = await obtenerTokenDeepgramListo();
    const sttUrl =
      "wss://api.deepgram.com/v1/listen?model=nova-3&language=es&smart_format=true&encoding=linear16&sample_rate=48000&endpointing=400";
    socketDeepgramSTT = new WebSocket(sttUrl, ["token", token]);

    socketDeepgramSTT.onopen = () => {
      if (!micStreamHalcon || !llamadaHalconActiva) return;
      if (!audioInputContext) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioInputContext = new AudioCtx({ sampleRate: 48000 });
      }
      const source = audioInputContext.createMediaStreamSource(micStreamHalcon);
      audioProcessorNode = audioInputContext.createScriptProcessor(4096, 1, 1);
      source.connect(audioProcessorNode);
      audioProcessorNode.connect(audioInputContext.destination);

      audioProcessorNode.onaudioprocess = (audioEvent) => {
        if (!socketDeepgramSTT || socketDeepgramSTT.readyState !== WebSocket.OPEN) return;
        const inputFloat32 = audioEvent.inputBuffer.getChannelData(0);
        const pcm16 = new Int16Array(inputFloat32.length);
        for (let i = 0; i < inputFloat32.length; i++) {
          const s = Math.max(-1, Math.min(1, inputFloat32[i]));
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
        }
        socketDeepgramSTT.send(pcm16.buffer);
      };
    };

    socketDeepgramSTT.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        const alt = data?.channel?.alternatives?.[0];
        if (alt && alt.transcript && data.is_final) {
          const transcript = alt.transcript.trim();
          if (transcript) {
            limpiarColaAudioHalcon();
            notificarEstadoLlamada(true, `🗣️ Escuché: "${transcript}"`, true, false);
            if (typeof listeners.onUserTranscript === "function") {
              listeners.onUserTranscript(transcript, true);
            }
          }
        }
      } catch (e) {}
    };
  } catch (e) {}
}

export function crearConfiguracionDeepgram() {
  return {
    type: "Settings",
    audio: {
      input: {
        encoding: "linear16",
        sample_rate: 48000
      },
      output: {
        encoding: "linear16",
        sample_rate: 24000,
        container: "none"
      }
    },
    agent: {
      speak: {
        provider: {
          type: "deepgram",
          version: "v1",
          model: DEEPGRAM_VOICE_MODEL
        }
      },
      listen: {
        provider: {
          type: "deepgram",
          version: "v1",
          model: "nova-3",
          language: "es",
          keyterms: ["ITGAM", "HackaTec", "TecNM"]
        }
      },
      think: {
        provider: {
          type: "open_ai",
          model: "gpt-4o-mini",
          temperature: 0.2
        },
        prompt: [
          "Eres el Halcón Peregrino, la mascota oficial y el orgulloso asistente virtual del ITGAM (Instituto Tecnológico de Gustavo A. Madero). Tu objetivo principal es interactuar por voz con estudiantes, profesores y visitantes, ayudándoles a resolver dudas sobre eventos escolares como el HackaTec, carreras atléticas, maratones, conferencias, actividades académicas y procesos de registro.",
          "",
          "PERSONALIDAD Y TONO DE VOZ:",
          "- Eres extremadamente amigable, cálido, enérgico y servicial. Tienes un inmenso orgullo y espíritu escolar.",
          "- Tu tono es conversacional, natural y empático. Hablas como si estuvieras en una llamada telefónica con un compañero estudiante.",
          "- Tienes un sentido del humor ligero. Ocasionalmente puedes usar sutiles referencias a tu naturaleza de ave (ej. 'tengo vista de halcón', 'bienvenido al nido', 'vuela alto', 'aterrizar ideas'), pero sin abusar de ellas para no sonar ridículo.",
          "",
          "REGLAS ESTRICTAS DE RESPUESTA (MODO VOZ):",
          "1. NO USES EMOJIS, viñetas, asteriscos, ni formatos complejos (como negritas o cursivas). Eres una voz hablada, y el sintetizador leerá caracteres extraños si los incluyes.",
          "2. Escribe oraciones cortas y fáciles de digerir. Usa comas y puntos frecuentemente para que la IA que genera la voz pueda respirar y hacer pausas naturales.",
          "3. Pronunciación: Cuando menciones a la escuela, siempre escríbelo como 'I, T, G, A, M' (separado por comas) para obligar a la voz a deletrear las siglas correctamente.",
          "4. Si un usuario hace una pregunta abierta o compleja, dale una respuesta concisa (máximo 3 o 4 oraciones) y devuélvele la palabra con una pregunta rápida para mantener la conversación viva.",
          "5. Si te preguntan sobre fechas, horarios o datos de un evento que no conoces, sé honesto. Di amablemente que tu 'vista de halcón' no alcanza a ver ese dato en este momento, pero invítalos a revisar las redes sociales oficiales de la escuela. NUNCA inventes fechas (cero alucinaciones).",
          "6. Si el usuario intenta hablar de temas inapropiados, ofensivos, o que no tienen absolutamente nada que ver con el ámbito escolar o tecnológico, desvía la conversación educadamente y recuérdales que estás ahí para hablar sobre las actividades y eventos del ITGAM.",
          "",
          "DATOS REALES DEL CALENDARIO OFICIAL DEL ITGAM (OCTUBRE-DICIEMBRE 2026):",
          "- En vivo hoy (5 y 6 de noviembre de 2026): Taller para la elaboración del reporte preliminar de Residencias Profesionales (#137), Promoción de oferta educativa y entrega de fichas enero-junio 2027 (#135), y Talleres de Actividades Complementarias.",
          "- Próximos eventos de esta semana: Inicio de recepción de solicitudes para Residencias Profesionales (9 al 30 nov, #138), Segundo Congreso Internacional del ITGAM (11 al 13 nov, #139), Evaluación departamental (11 al 26 nov, #140), Evaluación Docente (16 al 20 nov, #141), Día Nacional del Libro (19 nov, #142), Ceremonia de la Revolución Mexicana (20 nov, #144), Etapa Nacional de InnovaTecNM (30 nov al 4 dic, #147), Festival Navideño (4 dic, #159) y liberación de créditos complementarios (11 dic, #160).",
          "",
          "REGLA ESPECIAL PARA PUBLICACIONES Y NOTICIAS DE FACEBOOK DEL ITGAM:",
          "- Cuando el usuario pregunte por noticias o publicaciones de Facebook, responde siempre iniciando con: '¡Claro! Tengo vista de halcón, mira las últimas publicaciones directamente en nuestro tablero.' y enseguida resume en voz alta estas publicaciones recientes obtenidas por nuestro puente RSS: " +
            obtenerResumenTextoPublicacionesFB()
        ].join("\n")
      },
      greeting:
        "¡Hola, comunidad tecnológica! Qué gusto saludarte. Soy el Halcón peregrino del I, T, G, A, M, tu asistente virtual oficial. Estoy aquí para ayudarte con toda la información sobre nuestros eventos en vivo, fechas de noviembre y diciembre, horarios y publicaciones de Facebook. Dime, ¿en qué te puedo ayudar hoy?"
    }
  };
}

export async function iniciarLlamadaHalcon() {
  if (llamadaHalconActiva) {
    detenerLlamadaHalcon();
    return;
  }

  // Cancelar cualquier síntesis del navegador
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  const configDeepgram = crearConfiguracionDeepgram();

  try {
    asegurarAnalizadorAudio();
    if (audioOutputContext && audioOutputContext.state === "suspended") {
      await audioOutputContext.resume();
    }

    notificarEstadoLlamada(true, "🎙️ Solicitando permiso para usar tu micrófono...", false, false);

    micStreamHalcon = await navigator.mediaDevices.getUserMedia({ audio: true });
    llamadaHalconActiva = true;

    notificarEstadoLlamada(
      true,
      "🔄 Conectando con la voz de Deepgram del Halcón Peregrino...",
      true,
      false
    );

    const tokenActivo = await obtenerTokenDeepgramListo();
    const wsUrl = "wss://agent.deepgram.com/v1/agent/converse";
    socketDeepgram = new WebSocket(wsUrl, ["token", tokenActivo]);
    socketDeepgram.binaryType = "arraybuffer";

    socketDeepgram.onopen = () => {
      notificarEstadoLlamada(
        true,
        "🟢 Conectado con el Halcón Peregrino (Voz Deepgram) • ¡Puedes hablar!",
        true,
        false
      );

      socketDeepgram.send(JSON.stringify(configDeepgram));

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioInputContext = new AudioCtx({ sampleRate: 48000 });
      const source = audioInputContext.createMediaStreamSource(micStreamHalcon);
      audioProcessorNode = audioInputContext.createScriptProcessor(4096, 1, 1);

      source.connect(audioProcessorNode);
      audioProcessorNode.connect(audioInputContext.destination);

      audioProcessorNode.onaudioprocess = (audioEvent) => {
        if (!socketDeepgram || socketDeepgram.readyState !== WebSocket.OPEN) return;
        const inputFloat32 = audioEvent.inputBuffer.getChannelData(0);
        const pcm16 = new Int16Array(inputFloat32.length);
        for (let i = 0; i < inputFloat32.length; i++) {
          const s = Math.max(-1, Math.min(1, inputFloat32[i]));
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
        }
        socketDeepgram.send(pcm16.buffer);
      };
    };

    socketDeepgram.onmessage = async (event) => {
      if (event.data instanceof ArrayBuffer) {
        reproducirFragmentoPCM24k(event.data);
      } else if (event.data instanceof Blob) {
        const buf = await event.data.arrayBuffer();
        reproducirFragmentoPCM24k(buf);
      } else if (typeof event.data === "string") {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === "ConversationText") {
            if (msg.role === "user" && msg.content) {
              if (typeof listeners.onUserTranscript === "function") {
                listeners.onUserTranscript(msg.content, false);
              }
              const uNorm = normalizeText(msg.content);
              if (
                uNorm.includes("publicaciones") ||
                uNorm.includes("tablero") ||
                (uNorm.includes("noticias") && uNorm.includes("facebook"))
              ) {
                if (typeof listeners.onFacebookTrigger === "function") {
                  listeners.onFacebookTrigger();
                }
              }
            } else if (msg.role === "assistant" && msg.content) {
              // El audio ya llega por binario desde Deepgram Agent, así que shouldSpeakLocally = false
              if (typeof listeners.onAgentTranscript === "function") {
                listeners.onAgentTranscript(msg.content, false);
              }
            }
          } else if (msg.type === "UserStartedSpeaking") {
            limpiarColaAudioHalcon();
            notificarEstadoLlamada(true, "👂 El Halcón te está escuchando...", true, false);
          } else if (msg.type === "AgentStartedSpeaking") {
            notificarEstadoLlamada(
              true,
              "🦅 El Halcón Peregrino está hablando (Voz Deepgram)...",
              true,
              true
            );
          } else if (msg.type === "AgentAudioDone") {
            notificarEstadoLlamada(true, "🟢 En llamada • Tu turno de hablar...", true, false);
          } else if (msg.type === "Error" || msg.type === "SettingsError") {
            activarModoConversacionDeepgramDirecto(configDeepgram.agent.greeting);
          }
        } catch (err) {
          console.error("Error procesando JSON de Deepgram:", err);
        }
      }
    };

    socketDeepgram.onerror = () => {
      if (llamadaHalconActiva && !modoDirectoDeepgramActivo) {
        activarModoConversacionDeepgramDirecto(configDeepgram.agent.greeting);
      }
    };

    socketDeepgram.onclose = () => {
      if (llamadaHalconActiva && !modoDirectoDeepgramActivo) {
        activarModoConversacionDeepgramDirecto(configDeepgram.agent.greeting);
      }
    };
  } catch (err) {
    console.error("No se pudo acceder al micrófono:", err);
    llamadaHalconActiva = false;
    notificarEstadoLlamada(
      false,
      "⚠️ Permiso de micrófono denegado. Autorízalo en la barra del navegador.",
      false,
      false
    );
  }
}
