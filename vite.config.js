import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

const DEFAULT_DEEPGRAM_API_KEY = "29a62555e14405bea186f2d3b414384dd66a04ac";
const DEFAULT_FB_URL = "https://www.facebook.com/share/14tSUK4V3HL/?mibextid=wwXIfr";

function readRequestBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      resolve(body);
    });
    req.on("error", () => {
      resolve("");
    });
  });
}

function salvitaBackendApiPlugin(env) {
  return {
    name: "salvita-secure-api-middleware",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.includes(".glb")) {
          res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
        }

        if (req.url && req.url.startsWith("/api/deepgram-token")) {
          const apiKey =
            env.DEEPGRAM_API_KEY ||
            process.env.DEEPGRAM_API_KEY ||
            DEFAULT_DEEPGRAM_API_KEY;
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          res.statusCode = 200;
          res.end(JSON.stringify({ token: apiKey, ephemeral: false }));
          return;
        }

        if (req.url && req.url.startsWith("/api/deepgram-tts")) {
          const apiKey =
            env.DEEPGRAM_API_KEY ||
            process.env.DEEPGRAM_API_KEY ||
            DEFAULT_DEEPGRAM_API_KEY;
          try {
            const rawBody = await readRequestBody(req);
            const parsed = rawBody ? JSON.parse(rawBody) : {};
            const text = (parsed.text || "").trim();
            const model = parsed.model || "aura-2-olivia-es";
            if (!text) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "Missing text" }));
              return;
            }
            const dgUrl = `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(
              model
            )}&encoding=linear16&sample_rate=24000&container=none`;
            const dgResp = await fetch(dgUrl, {
              method: "POST",
              headers: {
                Authorization: `Token ${apiKey}`,
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ text })
            });
            if (!dgResp.ok) {
              const errTxt = await dgResp.text();
              res.statusCode = dgResp.status;
              res.end(JSON.stringify({ error: errTxt }));
              return;
            }
            const arrayBuffer = await dgResp.arrayBuffer();
            res.setHeader("Content-Type", "application/octet-stream");
            res.setHeader("Cache-Control", "no-store");
            res.statusCode = 200;
            res.end(Buffer.from(arrayBuffer));
            return;
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
            return;
          }
        }

        if (req.url && req.url.startsWith("/api/facebook-posts")) {
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          const localFile = path.join(process.cwd(), "public", "facebook_posts.json");
          if (fs.existsSync(localFile)) {
            const data = JSON.parse(fs.readFileSync(localFile, "utf-8"));
            data.perfil_url = DEFAULT_FB_URL;
            data.ultima_sincronizacion = new Date().toISOString();
            res.statusCode = 200;
            res.end(JSON.stringify(data));
            return;
          }
        }

        next();
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), salvitaBackendApiPlugin(env)],
    server: {
      port: 5173,
      host: true,
      open: true
    }
  };
});
