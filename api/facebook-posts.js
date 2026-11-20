// ============================================================================
// api/facebook-posts.js
// Función Serverless para obtener las publicaciones y transmisiones del Facebook ITGAM
// URL Oficial ya configurada: https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr
// ============================================================================

import fs from "fs";
import path from "path";

export const FACEBOOK_ITGAM_URL =
  process.env.FACEBOOK_PAGE_URL ||
  "https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  try {
    const localJsonPath = path.join(process.cwd(), "public", "facebook_posts.json");
    if (fs.existsSync(localJsonPath)) {
      const raw = JSON.parse(fs.readFileSync(localJsonPath, "utf-8"));
      raw.perfil_url = FACEBOOK_ITGAM_URL;
      raw.ultima_sincronizacion = new Date().toISOString();
      return res.status(200).json(raw);
    }
  } catch (e) {}

  return res.status(200).json({
    status: "ok",
    perfil_url: FACEBOOK_ITGAM_URL,
    ultima_sincronizacion: new Date().toISOString(),
    items: []
  });
}
