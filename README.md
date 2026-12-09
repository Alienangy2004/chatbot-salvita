# 🦅 Salvita — Asistente Virtual de Eventos del ITGAM

> Chatbot web oficial (mascota **Halcón Peregrino**) del **Instituto Tecnológico de Gustavo A. Madero (ITGAM – TecNM)**.
> Informa a estudiantes, docentes y visitantes sobre eventos del calendario escolar **Agosto–Diciembre 2026**, publicaciones de Facebook, ubicación de edificios y cursos complementarios, con **voz neural Deepgram Aura‑2** y una **mascota 3D animada con Three.js**.

| | |
|---|---|
| **Nombre del paquete** | `salvita-itgam-app` (v2.0.0) |
| **Stack** | React 18 · Vite 6 · Tailwind CSS 3 · Three.js 0.170 · lucide-react |
| **Voz** | Deepgram Voice Agent · Deepgram Listen (nova‑3) · Deepgram Speak (Aura‑2 `aura-2-olivia-es`) |
| **NLP** | Motor local en JavaScript: TF‑IDF + similitud coseno + corrección Levenshtein + árbol de decisiones |
| **Backend** | Funciones Serverless de Vercel (`/api/*`) + middleware equivalente en el servidor de desarrollo de Vite |
| **Despliegue** | Vercel (SPA + Serverless Functions) |
| **Idioma** | Español (es‑MX) |

---

## 📑 Tabla de contenido

1. [Características principales](#-características-principales)
2. [Arquitectura general](#-arquitectura-general)
3. [Estructura del proyecto](#-estructura-del-proyecto)
4. [Pestañas de la interfaz](#-pestañas-de-la-interfaz)
5. [Motor conversacional (NLP)](#-motor-conversacional-nlp)
6. [Clasificación de eventos en tiempo real](#-clasificación-de-eventos-en-tiempo-real)
7. [Sistema de voz Deepgram](#-sistema-de-voz-deepgram)
8. [Mascota 3D (Three.js)](#-mascota-3d-threejs)
9. [Integración con Facebook](#-integración-con-facebook)
10. [API Serverless](#-api-serverless)
11. [Datos y archivos estáticos](#-datos-y-archivos-estáticos)
12. [Instalación y ejecución local](#-instalación-y-ejecución-local)
13. [Variables de entorno](#-variables-de-entorno)
14. [Despliegue en Vercel](#-despliegue-en-vercel)
15. [Cómo actualizar el contenido](#-cómo-actualizar-el-contenido)
16. [Seguridad: estado actual y recomendaciones](#-seguridad-estado-actual-y-recomendaciones)
17. [Limitaciones conocidas y mejoras sugeridas](#-limitaciones-conocidas-y-mejoras-sugeridas)

---

## ✨ Características principales

- 💬 **Chat conversacional** con menú numerado (1–8), árbol de decisiones de 15 nodos (D1–D15), preguntas de seguimiento SÍ/NO y respuestas en lenguaje natural.
- 🧠 **Clasificador de intenciones local** (sin LLM): 22 intenciones entrenadas en el navegador con TF‑IDF y similitud coseno, tolerante a faltas de ortografía (`kiero`, `hakatec`, `krokis`…).
- 📅 **88 eventos oficiales** (actividades #87–#167 de `CAL_AGO-DIC26.pdf`) clasificados **automáticamente según la fecha actual** en: *En vivo hoy*, *Próximos 7 días*, *Programados a futuro* y *Ya sucedieron*.
- 🔄 **Sincronización automática cada 30 s** de intenciones, eventos y publicaciones de Facebook (sin recargar la página).
- 🔊 **Voz neural Deepgram Aura‑2** para leer las respuestas del bot, con cola de audio PCM y cancelación inmediata.
- 📞 **Llamada de voz bidireccional** ("Hablar con el Halcón") vía Deepgram Voice Agent (STT nova‑3 + LLM `gpt-4o-mini` + TTS Aura‑2), con modo de respaldo STT→motor local→TTS.
- 🦅 **Mascota 3D** (modelos `.glb` generados con Meshy AI, versión "hombre" y "mujer") que sigue el cursor y **mueve el pico sincronizado con la voz** (lip‑sync 0–255).
- 📘 **Portal de Facebook integrado** (muro, eventos, videos y plugin oficial) dentro de la misma página.
- 🛰️ **Croquis aéreo interactivo** con 5 zonas del campus + Google Maps satelital embebido.
- 🎓 **Catálogo filtrable de 18 cursos/talleres** complementarios (culturales, deportivos, cívicos, inglés CLE y TI).
- 📄 **Visor del calendario oficial en PDF** con opción de descarga.
- 📱 Diseño responsivo (móvil y escritorio) con los colores institucionales del TecNM.

---

## 🏗️ Arquitectura general

```mermaid
flowchart LR
    subgraph Navegador["Navegador (React SPA)"]
        UI["App.jsx<br/>Estado global y enrutamiento por pestañas"]
        CHAT["ChatSalvita + Halcon3DStage"]
        ML["mlClassifier.js<br/>TF-IDF + Coseno + Levenshtein"]
        EV["eventsData.js<br/>clasificarEventosEnTiempoReal()"]
        FBS["facebookService.js"]
        VOICE["deepgramVoiceAgent.js<br/>Web Audio API + WebSockets"]
    end

    subgraph Vercel["Vercel / Vite dev server"]
        TOK["/api/deepgram-token"]
        TTS["/api/deepgram-tts"]
        FBP["/api/facebook-posts"]
        STATIC["/intents.json<br/>/facebook_posts.json<br/>/CAL_AGO-DIC26.pdf<br/>/assets/*.glb"]
    end

    subgraph Deepgram["Deepgram Cloud"]
        AGENT["wss://agent.deepgram.com<br/>Voice Agent"]
        LISTEN["wss://api.deepgram.com/v1/listen<br/>nova-3"]
        SPEAK["https://api.deepgram.com/v1/speak<br/>Aura-2"]
    end

    UI --> CHAT
    UI --> ML
    UI --> EV
    UI --> FBS
    UI --> VOICE
    UI -- "cada 30 s" --> STATIC
    FBS --> FBP
    VOICE --> TOK
    VOICE --> TTS
    TTS --> SPEAK
    VOICE --> AGENT
    VOICE --> LISTEN
    CHAT -. "GLTFLoader" .-> STATIC
```

**Flujo resumido:**

1. `src/main.jsx` monta `App.jsx`.
2. `App.jsx` mantiene todo el estado (mensajes, pestaña activa, eventos clasificados, posts de Facebook, estado de voz/llamada) y contiene la lógica de enrutamiento de mensajes del chat (`handleUserMessage`).
3. Al montar, `syncRealTimeData()` descarga `/intents.json` (reentrena el clasificador y reemplaza los eventos base), obtiene las publicaciones de Facebook y reclasifica todos los eventos con la fecha actual; se repite cada **30 segundos**.
4. Cada respuesta del bot puede leerse en voz alta con `speakSalvitaText()` si la voz está activada.

---

## 📁 Estructura del proyecto

```text
chatbot-salvita/
├── api/                              # Funciones Serverless (Vercel, Node.js)
│   ├── deepgram-token.js             # Entrega token efímero (o la API key) para los WebSockets de Deepgram
│   ├── deepgram-tts.js               # Proxy TTS: texto → audio PCM 24 kHz (Aura-2)
│   └── facebook-posts.js             # Devuelve las publicaciones de Facebook (desde public/facebook_posts.json)
├── public/                           # Archivos servidos tal cual
│   ├── assets/
│   │   ├── Meshy_AI_Blue_Falcon_Mascot_…_texture.glb   # Mascota 3D "hombre" (~4.4 MB)
│   │   └── Meshy_AI_GAM_Falcon_Mascot_…_texture.glb    # Mascota 3D "mujer"  (~4.8 MB)
│   ├── CAL_AGO-DIC26.pdf             # Calendario escolar oficial Ago–Dic 2026
│   ├── intents.json                  # Dataset actualizable en caliente (intenciones ML + 88 eventos)
│   ├── facebook_posts.json           # 12 publicaciones/eventos de Facebook del ITGAM
│   ├── halcon_peregrino_hombre.jpg   # Imágenes de referencia de la mascota
│   └── halcon_peregrino_mujer.jpg
├── src/
│   ├── main.jsx                      # Punto de entrada React
│   ├── App.jsx                       # Componente raíz: estado global + lógica del chat
│   ├── styles.css                    # Tailwind + estilos personalizados
│   ├── components/
│   │   ├── HeaderInstitucional.jsx   # Encabezado, navegación de 5 pestañas, estado de sincronización
│   │   ├── ChatSalvita.jsx           # Pestaña 1: chat + escenario 3D + panel de llamada
│   │   ├── Halcon3DStage.jsx         # Escena Three.js de la mascota con lip-sync
│   │   ├── VoiceCallPanel.jsx        # Barra de llamada de voz
│   │   ├── EventosCatalogo.jsx       # Pestaña 2: eventos clasificados, Facebook Live y visor PDF
│   │   ├── FacebookInPagePortal.jsx  # Pestaña 3: portal de Facebook integrado
│   │   ├── CroquisAereoMap.jsx       # Pestaña 4: croquis aéreo + Google Maps
│   │   └── CursosComplementarias.jsx # Pestaña 5: catálogo de 18 cursos
│   ├── data/
│   │   ├── eventsData.js             # 88 eventos + parser de fechas en español + clasificador temporal
│   │   ├── coursesData.js            # 18 cursos y categorías de filtro
│   │   └── campusSpots.js            # Zonas del campus, hotspots e imágenes base64 (croquis, ícono)
│   └── services/
│       ├── mlClassifier.js           # Dataset de intenciones, árbol D1–D15, FAQ, reglas fuera de alcance, clasificador
│       ├── deepgramVoiceAgent.js     # TTS, Voice Agent, STT, cola de audio y analizador para lip-sync
│       └── facebookService.js        # URLs/embeds de Facebook, caché y obtención de publicaciones
├── index.html                        # HTML base (fuente Inter, <div id="root">)
├── vite.config.js                    # Config de Vite + middleware que emula /api/* en desarrollo
├── tailwind.config.js                # Colores institucionales (itgamNavy, itgamDark, itgamEmerald)
├── postcss.config.js
├── vercel.json                       # Rewrites: /api/* → funciones, resto → index.html (SPA)
├── .env.example                      # Plantilla de variables de entorno
├── .gitignore                        # Ignora .env*, node_modules, dist, .vercel
└── package.json
```

---

## 🖥️ Pestañas de la interfaz

La navegación se controla con el estado `activeTab` de `App.jsx` (no usa router). El encabezado muestra la hora de la última sincronización, un botón de actualización manual y accesos a la web oficial y a Facebook.

| # | Pestaña (`activeTab`) | Componente | Contenido |
|---|---|---|---|
| 1 | 💬 Chat Salvita (`chat`) | `ChatSalvita` | Mascota 3D, panel de llamada de voz, botones rápidos (voz, en vivo, Facebook, croquis, menú, reiniciar), chips de preguntas sugeridas, historial con "pills" clicables, mini‑croquis y tarjetas de Facebook embebidas en el chat. |
| 2 | 📅 Eventos y En Vivo (`events`) | `EventosCatalogo` | Centro de transmisiones (modos *dual*, *video* o *timeline*), sub‑pestañas por estado (Próximos, En vivo, Programados, Ya sucedieron, Facebook, Todos), búsqueda y filtro por mes, detalle de evento, botón "Preguntar a Salvita" y visor/descarga del PDF. |
| 3 | 📘 Facebook ITGAM (`facebook`) | `FacebookInPagePortal` | Sub‑pestañas *muro*, *eventos*, *videos* y *plugin* oficial de página; filtro de texto y detalle de publicación. |
| 4 | 🛰️ Ubicación y Croquis (`map`) | `CroquisAereoMap` | Imagen aérea con 5 hotspots (Edificio 1, Explanada, Canchas, Auditorio, Edificio 2), ficha descriptiva de cada zona y Google Maps satelital (19.4621474, ‑99.0620163). |
| 5 | 🎓 Cursos y Talleres (`courses`) | `CursosComplementarias` | 18 cursos filtrables por tipo con horario, cupo, créditos y requisitos; botón para preguntar a Salvita. |

El chat puede **navegar automáticamente** entre pestañas: cuando el usuario responde "Sí" a una pregunta de seguimiento, el bot abre la pestaña, sub‑pestaña de eventos, zona del mapa o visor PDF correspondiente.

---

## 🧠 Motor conversacional (NLP)

Toda la lógica vive en `handleUserMessage()` (`src/App.jsx`) y en `src/services/mlClassifier.js`. El texto se normaliza (`normalizeText`: minúsculas, sin acentos, sin signos) y pasa por una **cascada de reglas** en este orden:

```mermaid
flowchart TD
    A["Mensaje del usuario"] --> B{"¿menu / inicio?"}
    B -- sí --> M["Mostrar menú principal"]
    B -- no --> C{"¿Facebook / publicaciones?"}
    C -- sí --> FB["Portal FB + tarjetas RSS + resumen hablado"]
    C -- no --> D{"¿En vivo hoy? / ¿Esta semana?"}
    D -- sí --> LIVE["Lista dinámica desde eventsData"]
    D -- no --> E{"¿Despedida / solo símbolos?"}
    E -- sí --> BYE["Respuesta de cortesía"]
    E -- no --> F{"¿Hay seguimiento SÍ/NO pendiente?"}
    F -- sí --> FU["Ejecuta acción: abrir pestaña, mapa o PDF"]
    F -- no --> G{"¿Letra A-D en un nodo del árbol?"}
    G -- sí --> TREE["Siguiente nodo o respuesta directa"]
    G -- no --> H{"¿Número 1-8?"}
    H -- sí --> MENU["Nodo del árbol D1, D4, D6, D8, D10, D12, D13, D15"]
    H -- no --> I{"¿Saludo / identidad / ¿cómo estás?"}
    I -- sí --> SOC["Charla social"]
    I -- no --> J{"¿Regla fuera de alcance?"}
    J -- sí --> OOS["Respuesta de redirección"]
    J -- no --> K{"¿Coincide con un evento real?"}
    K -- sí --> EVT["Ficha del evento + estado actual"]
    K -- no --> L{"¿Coincide con FAQ (TWENTY_QA)?"}
    L -- sí --> QA["Respuesta FAQ"]
    L -- no --> N{"Clasificador ML score ≥ 0.16"}
    N -- sí --> INT["Respuesta de la intención"]
    N -- no --> FALL["Respuesta genérica con sugerencias"]
```

### Componentes del conocimiento (`mlClassifier.js`)

| Export | Descripción |
|---|---|
| `ML_INTENTS_DATASET` | 22 intenciones (saludo, identidad, próximos eventos, en vivo, programados, pasados, HackaTec, cursos, requisitos, horarios, costos, constancias, ubicación, aforo, contacto, créditos, soporte humano…). Cada una tiene `samples`, `response`, `followUpQ` y `followUpA`. |
| `DECISION_TREE` | 15 nodos (D1–D15) con opciones A–D; cada opción tiene una respuesta directa o apunta a otro nodo (`nextDecision`) y puede abrir mapa (`openMap`, `mapSpot`), eventos (`openEventsTab`) o PDF (`openPdf`). |
| `MAIN_MENU_PILLS` | Menú 1–8: Información general, Requisitos, Horarios, Costos, Ubicación, Contacto y Web, Preguntas frecuentes, Hablar con un asesor. |
| `TWENTY_QA` | Preguntas frecuentes predefinidas con coincidencia exacta o parcial. |
| `OUT_OF_SCOPE_RULES` | Palabras clave fuera de alcance (reinscripción, biblioteca, WiFi, cafetería, kardex) con respuestas de redirección. |
| `STOPWORDS_ES`, `TYPO_DICTIONARY` | Palabras vacías y diccionario de faltas de ortografía comunes. |
| `SalvitaMLClassifier` | Clasificador de intenciones (ver abajo). |

### Algoritmo de `SalvitaMLClassifier`

1. **Entrenamiento** (`train`): concatena los `samples` de cada intención como un documento, construye el vocabulario y calcula `IDF = ln((N+1)/(df+1)) + 1`. Cada intención queda como un vector TF‑IDF normalizado.
2. **Tokenización con corrección** (`tokenizeAndCorrect`): aplica `TYPO_DICTIONARY` y, para palabras de ≥ 5 letras desconocidas, busca la palabra del vocabulario más cercana con **distancia de Levenshtein ≤ 2**.
3. **Predicción** (`predict`): calcula la **similitud coseno** entre la consulta y cada intención; si la consulta coincide literalmente con (o está contenida en) un `sample`, el puntaje sube a 0.94. Devuelve la mejor intención si el puntaje es **≥ 0.16**.

> [!NOTE]
> Los textos del bot mencionan "Naive Bayes", pero el código implementa únicamente TF‑IDF + coseno + Levenshtein.

El dataset se puede **reemplazar en caliente** editando `public/intents.json` (`intenciones_ml`): en cada sincronización se crea un nuevo `SalvitaMLClassifier` con esos datos.

---

## 📅 Clasificación de eventos en tiempo real

`clasificarEventosEnTiempoReal(eventosBase, postsFacebook, fechaReferencia)` en `src/data/eventsData.js`:

1. **Parsea fechas en español** (`parsearRangoFechaEsp`) en tres formatos:
   - `"30 de noviembre al 04 de diciembre 2026"` (rango entre meses)
   - `"05 al 06 de noviembre 2026"` / `"17 y 18 de agosto"` (rango en el mismo mes)
   - `"04 de noviembre 2026"` (un día)
   - Respaldo: el campo `mes`. Enero se asume 2027; el resto, 2026 (salvo que el texto diga 2027).
2. **Asigna un estado** comparando con el día actual:

| Estado | Condición | Etiqueta |
|---|---|---|
| `EN_VIVO` | Hoy está dentro del rango (o `post.enVivo`) | 🔴 Sucediendo en vivo hoy |
| `PROXIMO_SEMANA` | Inicia en ≤ 7 días | ⏳ Próximo (En N días) |
| `PROGRAMADO_FUTURO` | Inicia en > 7 días | 🗓️ Programado (En N días) |
| `YA_SUCEDIO` | Terminó antes de hoy | ✅ Ya sucedió |

3. **Fusiona** los eventos de Facebook (convertidos al mismo formato, con `num: "FB"`) al inicio de la lista, sin duplicar IDs.

### Modelo de un evento

```json
{
  "id": "LIVE-02",
  "num": 114,
  "mes": "Noviembre",
  "fecha": "01 al 30 de noviembre 2026 (Sesiones en Vivo 11:00 - 15:00 hrs)",
  "titulo": "Sesiones en Vivo de Talleres de Actividades Complementarias",
  "categoria": "Cultural, Deportivo y Extraescolar",
  "origen": "CAL_AGO-DIC26.pdf (#114) y Facebook Oficial ITGAM",
  "sede": "Canchas, Explanada y Edificio 2 ITGAM",
  "horario": "opcional",
  "requisitos": "opcional",
  "estado": "EN_VIVO",
  "etiquetaEstado": "🔴 Sucediendo en Vivo Hoy",
  "diasRestantes": "En vivo hoy"
}
```

> `estado`, `etiquetaEstado` y `diasRestantes` se **recalculan** en cada sincronización; los valores escritos en el JSON solo se usan si la fecha no se puede interpretar.

---

## 🔊 Sistema de voz Deepgram

Implementado en `src/services/deepgramVoiceAgent.js`. **Nunca** usa `window.speechSynthesis` (se cancela explícitamente).

### 1. Lectura de respuestas (TTS)

`speakSalvitaText(texto, forzar, vozActivada)`:

1. Limpia el texto (quita Markdown, emojis y URLs; cambia "ITGAM" por "I, T, G, A, M" para que se deletree).
2. Lo divide en fragmentos de ≤ 280 caracteres por oraciones.
3. Para cada fragmento pide audio a `POST /api/deepgram-tts` (PCM linear16, 24 kHz). Si falla, llama directamente a `https://api.deepgram.com/v1/speak` con un token de `/api/deepgram-token`.
4. Reproduce los fragmentos en cola con Web Audio API (`reproducirFragmentoPCM24k`), pasando por un `AnalyserNode` (FFT 256) que alimenta el lip‑sync.
5. `limpiarColaAudioHalcon()` aborta peticiones pendientes y detiene el audio (cuando llega un mensaje nuevo o el usuario empieza a hablar).

### 2. Llamada de voz ("Hablar con el Halcón")

```mermaid
sequenceDiagram
    participant U as Usuario
    participant App as Navegador
    participant API as /api/deepgram-token
    participant DG as Deepgram Voice Agent

    U->>App: Clic en "Hablar con el Halcón"
    App->>U: Solicita permiso de micrófono
    App->>API: POST (token)
    API-->>App: token efímero o API key
    App->>DG: WebSocket wss://agent.deepgram.com/v1/agent/converse
    App->>DG: Settings (listen nova-3, think gpt-4o-mini, speak aura-2-olivia-es, prompt)
    loop Conversación
        App->>DG: Audio PCM16 48 kHz del micrófono
        DG-->>App: ConversationText (user / assistant)
        DG-->>App: Audio PCM 24 kHz
        App->>U: Reproduce audio + mueve el pico del halcón
    end
    Note over App,DG: Si hay Error, SettingsError, onerror u onclose,<br/>se activa el modo directo de respaldo
```

- **Configuración del agente** (`crearConfiguracionDeepgram`): STT `nova-3` en español con *keyterms* (ITGAM, HackaTec, TecNM), LLM `open_ai / gpt-4o-mini` (temperatura 0.2) y un *prompt* de personalidad del Halcón Peregrino con reglas de modo voz (sin emojis, oraciones cortas, no inventar fechas) y datos del calendario.
- **Modo directo de respaldo** (`activarModoConversacionDeepgramDirecto`): si el Voice Agent no está disponible (p. ej. el plan no incluye el LLM), abre `wss://api.deepgram.com/v1/listen` (nova‑3), envía cada transcripción final al **motor local** `handleUserMessage` y responde con TTS Aura‑2.
- Si el usuario menciona "publicaciones", "tablero" o "noticias de Facebook" durante la llamada, se abre el portal de Facebook en el chat.

---

## 🦅 Mascota 3D (Three.js)

`src/components/Halcon3DStage.jsx`:

- Carga con `GLTFLoader` los modelos `.glb` de `/public/assets/` (con parámetro `?v=v3.2` para invalidar caché). El usuario puede alternar entre versión **hombre** (`Meshy_AI_Blue_Falcon…`) y **mujer** (`Meshy_AI_GAM_Falcon…`).
- Si la carga falla, construye un **halcón procedural** con primitivas de Three.js (torso, pecho, alas, pico, ojos, garras) como respaldo.
- **Animación por deformación de vértices** en cada frame (`requestAnimationFrame`):
  - Pies fijos en el pedestal; torso y cabeza giran gradualmente siguiendo el ratón/toque.
  - Respiración sutil en reposo.
  - Apertura del pico proporcional al volumen de voz (`obtenerVolumenLipSync0a255()`), suavizada.
- Muestra un medidor de lip‑sync en pantalla y botones para activar Facebook (RSS / portal) desde el escenario.

---

## 📘 Integración con Facebook

`src/services/facebookService.js` + `src/components/FacebookInPagePortal.jsx`:

- **Publicaciones**: `obtenerPublicacionesFacebookRSS()` intenta `GET /api/facebook-posts` y luego `/facebook_posts.json`. Acepta un arreglo o un objeto `{ items: [...] }` y mapea campos propios (`titulo`, `texto`, `fecha`…) o de feeds JSON tipo RSS.app (`title`, `content_text`, `date_published`). Si todo falla, usa 12 publicaciones por defecto (`DEFAULT_FB_ITEMS`) con imágenes SVG generadas.
- **Embeds oficiales**: Page Plugin (timeline, events, messages) del Page ID `100032494910892` y reproductor de video de Facebook Live.
- **En el chat**: dos formatos — tarjetas de publicaciones (`fb_rss`) y portal embebido (`fb_plugin`), cada uno con su frase hablada.
- Las publicaciones con fechas (`fechaInicioISO` / `fechaFinISO`) se integran como eventos en la pestaña de Eventos.

---

## 🌐 API Serverless

Las funciones de `api/` se ejecutan en Vercel. En desarrollo, `vite.config.js` registra el plugin `salvita-secure-api-middleware`, que **emula las mismas rutas** en el servidor de Vite.

| Endpoint | Método | Descripción | Respuesta |
|---|---|---|---|
| `/api/deepgram-token` | `POST`/`GET` | Pide a Deepgram un token temporal (`/v1/auth/grant`, TTL 60 s). Si no es posible, devuelve la API key. *En desarrollo siempre devuelve la API key.* | `{ "token": "...", "ephemeral": true \| false }` |
| `/api/deepgram-tts` | `POST` | Body `{ "text": "...", "model": "aura-2-olivia-es" }`. Sintetiza voz en Deepgram. | `application/octet-stream` (PCM linear16, 24 kHz, mono) · `400` sin texto · `405` otro método |
| `/api/facebook-posts` | `GET` | Lee `public/facebook_posts.json` y agrega `perfil_url` y `ultima_sincronizacion`. | `{ status, perfil_url, ultima_sincronizacion, items: [...] }` |

`vercel.json` redirige `/api/*` a las funciones y cualquier otra ruta a `index.html` (SPA).

---

## 🗂️ Datos y archivos estáticos

| Archivo | Contenido | Uso |
|---|---|---|
| `public/intents.json` | `chatbot`, `escuela`, `web_oficial`, `facebook_oficial`, `fecha_corte`, `intenciones_ml` (22), `eventos_reales_itgam` (88) | Se descarga cada 30 s; **sobrescribe** el clasificador y los eventos incluidos en el bundle. |
| `public/facebook_posts.json` | Metadatos de la página y 12 `items` | Fuente de `/api/facebook-posts`. |
| `public/CAL_AGO-DIC26.pdf` | Calendario escolar oficial | Visor y descarga en la pestaña de Eventos. |
| `public/assets/*.glb` | Modelos 3D de la mascota (~9 MB en total) | `Halcon3DStage`. |
| `src/data/eventsData.js` | Copia embebida de los 88 eventos | Valores iniciales antes de la primera sincronización. |
| `src/data/coursesData.js` | 18 cursos y 6 categorías de filtro | Pestaña de Cursos. |
| `src/data/campusSpots.js` | Información de 5 zonas, hotspots y las imágenes en base64 del croquis y el ícono | Croquis y chat. |

---

## 🚀 Instalación y ejecución local

### Requisitos

- **Node.js 18+** (necesario para `fetch` nativo en las funciones serverless y el middleware de Vite)
- npm
- Una API key de [Deepgram](https://console.deepgram.com/) (para la voz)
- Navegador moderno con Web Audio API y permiso de micrófono (para las llamadas)

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Crear el archivo de entorno
cp .env.example .env
#    Edita .env y coloca tu clave: DEEPGRAM_API_KEY=tu_clave_real

# 3. Servidor de desarrollo (http://localhost:5173, se abre solo y es accesible en la red local)
npm run dev
```

### Scripts disponibles

| Script | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite con HMR y API emulada (puerto 5173). |
| `npm run build` | Compila la app a `dist/`. |
| `npm run preview` | Sirve `dist/` localmente. ⚠️ No incluye el middleware `/api/*`; para probar las funciones usa `vercel dev`. |

> [!TIP]
> Para probar exactamente el entorno de producción (incluidas las funciones de `api/`), instala la CLI de Vercel y ejecuta `vercel dev`.

---

## 🔑 Variables de entorno

| Variable | Dónde se usa | Descripción |
|---|---|---|
| `DEEPGRAM_API_KEY` | `api/*.js`, `vite.config.js` | Clave privada de Deepgram (solo servidor). **Obligatoria para la voz.** |
| `VITE_DEEPGRAM_API_KEY` | `src/services/deepgramVoiceAgent.js` | Respaldo en el cliente. ⚠️ Todo lo que empieza con `VITE_` **se incluye en el JavaScript público**; se recomienda no definirla. |
| `FACEBOOK_PAGE_URL` | `api/facebook-posts.js` | URL pública de la página de Facebook del ITGAM. |
| `FACEBOOK_PAGE_ID` | Referencia | ID de la página (`100032494910892`). Actualmente está fijo en el código. |
| `FACEBOOK_LIVE_VIDEO_URL` | Referencia | URL del video de Facebook Live. Actualmente está fija en el código. |
| `FACEBOOK_RSS_SECRET_URL` | Referencia | Pensada para un feed RSS.app / Apify. **Aún no la consume ningún endpoint** (ver mejoras). |

---

## ☁️ Despliegue en Vercel

1. Sube el repositorio a GitHub (verifica con `git status` que `.env` **no** aparezca).
2. En [Vercel](https://vercel.com/) → **Add New Project** → importa el repositorio. Vercel detecta Vite automáticamente:
   - Build command: `npm run build`
   - Output directory: `dist`
3. En **Settings → Environment Variables** agrega `DEEPGRAM_API_KEY` (sin prefijo `VITE_`) para *Production*, *Preview* y *Development*, y opcionalmente `FACEBOOK_PAGE_URL`.
4. Pulsa **Deploy** (o **Redeploy** si cambiaste variables).

Las funciones de `api/` se publican automáticamente como Serverless Functions y `vercel.json` se encarga de las rutas.

---

## ✏️ Cómo actualizar el contenido

| Quiero… | Edita… | ¿Requiere nuevo build? |
|---|---|---|
| Agregar o modificar eventos | `public/intents.json` → `eventos_reales_itgam` (y opcionalmente `src/data/eventsData.js` para los valores iniciales) | No (se recarga cada 30 s) |
| Entrenar nuevas intenciones / respuestas | `public/intents.json` → `intenciones_ml` (formato: `intent`, `samples`, `response`, `followUpQ`, `followUpA`) | No |
| Publicaciones de Facebook | `public/facebook_posts.json` → `items` | No |
| Menú, árbol de decisiones, FAQ o reglas fuera de alcance | `src/services/mlClassifier.js` | Sí |
| Cursos y talleres | `src/data/coursesData.js` | Sí |
| Zonas del croquis | `src/data/campusSpots.js` | Sí |
| Prompt / personalidad de la llamada de voz | `crearConfiguracionDeepgram()` en `src/services/deepgramVoiceAgent.js` | Sí |
| Voz del bot | `DEEPGRAM_VOICE_MODEL` en `deepgramVoiceAgent.js` | Sí |
| Calendario PDF | Reemplaza `public/CAL_AGO-DIC26.pdf` | No |

> [!IMPORTANT]
> Para que un evento se clasifique bien, escribe `fecha` con alguno de los formatos soportados (p. ej. `"11 al 13 de noviembre 2026"`). Si se usa un mes no incluido en `MESES_MAP` (julio–febrero), el evento conservará su estado estático.

---

## 🔒 Seguridad: estado actual y recomendaciones

La intención del proyecto es mantener la clave de Deepgram solo en el servidor (`.env` + funciones serverless). Sin embargo, **la implementación actual expone la clave**:

> [!CAUTION]
> - Hay una API key de Deepgram **escrita directamente en el código** como valor por defecto en `api/deepgram-token.js`, `api/deepgram-tts.js`, `vite.config.js`, `src/services/deepgramVoiceAgent.js` y `.env.example`. Por estar en el repositorio, cualquiera con acceso puede verla.
> - La clave del cliente (`deepgramVoiceAgent.js`) **queda incluida en el bundle público** (`dist/assets/*.js`), visible para cualquier visitante.
> - `/api/deepgram-token` devuelve la **API key completa** si Deepgram no concede un token temporal (y siempre en desarrollo).
> - `/api/deepgram-tts` no tiene autenticación ni límite de uso: cualquiera puede consumir créditos de Deepgram a través de él.

**Acciones recomendadas:**

1. **Revocar la clave actual** en la consola de Deepgram y generar una nueva.
2. Eliminar todos los valores por defecto escritos en el código; leer únicamente `process.env.DEEPGRAM_API_KEY` y responder con error si no existe.
3. Quitar `VITE_DEEPGRAM_API_KEY` y el respaldo directo a `api.deepgram.com` desde el navegador.
4. Hacer que `/api/deepgram-token` devuelva **solo tokens temporales** (nunca la API key).
5. Dejar en `.env.example` solo marcadores (`DEEPGRAM_API_KEY=tu_clave_aqui`).
6. Agregar límite de peticiones y validación de origen a `/api/deepgram-tts` (y un límite de longitud del texto).
7. Como el historial de Git conserva la clave, rotarla es obligatorio aunque se borre del código.

---

## 🧭 Limitaciones conocidas y mejoras sugeridas

- **Contenido con fechas fijas**: varias respuestas (intenciones, árbol de decisiones, prompt de voz, resumen de Facebook) mencionan fechas concretas ("hoy 15 de octubre", "5 y 6 de noviembre") que no cambian con la clasificación dinámica. Conviene generarlas a partir de `eventsData`.
- **Facebook no se sincroniza en vivo**: `/api/facebook-posts` lee un JSON local; `FACEBOOK_RSS_SECRET_URL` aún no se usa. Se podría consultar un feed RSS.app/Apify o la Graph API desde la función serverless.
- **Bundle grande** (~1 MB minificado, por Three.js y las imágenes base64 de `campusSpots.js`): se recomienda `import()` dinámico para `Halcon3DStage`, mover las imágenes base64 a `public/` y comprimir los `.glb` (Draco/Meshopt).
- **`ScriptProcessorNode` está obsoleto**: migrar la captura de micrófono a `AudioWorklet`.
- **`App.jsx` concentra mucha lógica** (~850 líneas): extraer el enrutador de mensajes a un servicio o hook (`useSalvitaChat`) facilitaría las pruebas.
- **Sin pruebas automatizadas ni linter**: se sugiere agregar Vitest (clasificador y parser de fechas) y ESLint.
- **HTML del bot con `dangerouslySetInnerHTML`**: el contenido es interno, pero si se llega a mostrar texto externo (p. ej. Facebook) conviene sanitizarlo.
- **Año fijo**: el parser asume el ciclo 2026–2027; habrá que generalizarlo para semestres futuros.
- **Asesor humano simulado**: la opción 8 ("Hablar con un asesor") solo muestra un mensaje; no hay integración real.

---

## 🏫 Información institucional

- **Institución:** Instituto Tecnológico de Gustavo A. Madero (TecNM), Av. 608 y Av. 412 No. 300, CDMX
- **Web oficial:** https://www.gamadero.tecnm.mx/
- **Facebook:** https://www.facebook.com/share/14tSUK4V3HL/
- **Contacto de eventos:** eventos@itgam.tecnm.mx · Vinculación: vin_gamadero@tecnm.mx · Extraescolares: ext_gamadero@tecnm.mx

---

<p align="center">Hecho con 💙 para la Comunidad Halcón del ITGAM · ¡Vuela alto! 🦅</p>
