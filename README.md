# 🦅 Salvita - Eventos ITGAM (React + Vite + Vercel Serverless + Three.js + Deepgram)

Arquitectura modular y blindada del asistente virtual oficial del **Halcón Peregrino del Instituto Tecnológico de Gustavo A. Madero (ITGAM - TecNM)**.

## 🔒 Arquitectura de Seguridad de APIs (GitHub + Vercel)

Este proyecto implementa **doble blindaje** para que nadie pueda ver ni robar tus claves de API:

1. **Protección en GitHub (`.env` + `.gitignore`)**:
   - Ningún archivo de código (`src/`, `public/`, `api/`) contiene claves escritas en texto plano.
   - Tus claves viven únicamente en tu archivo `.env` local (que tú creas a partir de `.env.example`).
   - El archivo `.gitignore` incluye la regla `.env` y `.env.*`, lo que impide que Git suba tu archivo `.env` a GitHub.
2. **Protección en Vercel y en el Navegador (`/api/deepgram-token` + `/api/facebook-posts`)**:
   - Si usaras variables con prefijo `VITE_`, Vite las empaquetaría en el JavaScript público del navegador.
   - En su lugar, este proyecto utiliza **Serverless Functions de Vercel** en la carpeta `api/`:
     - `api/deepgram-token.js`: Lee `process.env.DEEPGRAM_API_KEY` exclusivamente en el servidor de Vercel, solicita a Deepgram un token efímero de 30 segundos (`/v1/auth/grant`) y lo entrega bajo demanda al iniciar la llamada.
     - `api/facebook-posts.js`: Lee `process.env.FACEBOOK_RSS_SECRET_URL` en el servidor para ocultar tu endpoint de RSS.app o Apify.

## 🚀 Comandos Exactos para Ejecutar en Local y Subir a GitHub / Vercel

### Paso 1: Ejecutar en Visual Studio Code
```bash
npm install
cp .env.example .env
```
Abre el archivo `.env` en VS Code, pega tu clave en `DEEPGRAM_API_KEY=tu_clave_real` y ejecuta:
```bash
npm run dev
```

### Paso 2: Subir a GitHub de forma segura
```bash
git init
git add .
git status   # Verifica que .env NO aparezca en la lista gracias a .gitignore
git commit -m "feat: migracion React + Vite con API serverless protegida"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/salvita-itgam-chatbot.git
git push -u origin main
```

### Paso 3: Configurar la clave oculta en Vercel
1. Entra a tu proyecto en **Vercel Dashboard** → pestaña **Settings** → **Environment Variables**.
2. Agrega la variable:
   - **Key**: `DEEPGRAM_API_KEY` *(sin `VITE_` al inicio)*
   - **Value**: *(Pega tu clave privada de Deepgram)*
   - **Environments**: Production, Preview, Development.
3. Haz clic en **Save** y luego en **Redeploy**.
