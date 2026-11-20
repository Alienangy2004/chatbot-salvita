// ============================================================================
// api/deepgram-token.js
// Función Serverless para Vercel con la clave de Deepgram ya integrada y lista
// ============================================================================

const PRECONFIGURED_DEEPGRAM_KEY =
  process.env.DEEPGRAM_API_KEY ||
  process.env.VITE_DEEPGRAM_API_KEY ||
  "29a62555e14405bea186f2d3b414384dd66a04ac";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
  const apiKey = PRECONFIGURED_DEEPGRAM_KEY;

  try {
    const grantResp = await fetch("https://api.deepgram.com/v1/auth/grant", {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ttl_seconds: 60 })
    });

    if (grantResp.ok) {
      const grantData = await grantResp.json();
      if (grantData && grantData.access_token) {
        return res.status(200).json({
          token: grantData.access_token,
          ephemeral: true
        });
      }
    }
  } catch (e) {
    // Si el plan usa API Key directa, la devuelve al cliente WebSocket
  }

  return res.status(200).json({
    token: apiKey,
    ephemeral: false
  });
}
