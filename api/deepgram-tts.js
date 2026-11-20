// ============================================================================
// api/deepgram-tts.js
// Endpoint Serverless para sintetizar voz exclusivamente con Deepgram Aura-2
// Devuelve audio PCM linear16 a 24000 Hz listo para Web Audio API + Lip-Sync
// ============================================================================

const PRECONFIGURED_DEEPGRAM_KEY =
  process.env.DEEPGRAM_API_KEY ||
  process.env.VITE_DEEPGRAM_API_KEY ||
  "29a62555e14405bea186f2d3b414384dd66a04ac";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const text = (body.text || "").trim();
    const model = body.model || "aura-2-olivia-es";

    if (!text) {
      return res.status(400).json({ error: "Missing text" });
    }

    const dgUrl = `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(
      model
    )}&encoding=linear16&sample_rate=24000&container=none`;

    const dgResp = await fetch(dgUrl, {
      method: "POST",
      headers: {
        Authorization: `Token ${PRECONFIGURED_DEEPGRAM_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    if (!dgResp.ok) {
      const errText = await dgResp.text();
      return res.status(dgResp.status).json({ error: errText });
    }

    const arrayBuffer = await dgResp.arrayBuffer();
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(Buffer.from(arrayBuffer));
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}

