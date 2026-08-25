import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

function loadEnvFiles() {
  for (const name of [".env", ".env.local"]) {
    const p = path.join(__dirname, name);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, "utf8");
    for (const line of text.split("\n")) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!m) continue;
      let v = m[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
        v = v.slice(1, -1);
      if (!process.env[m[1]]) process.env[m[1]] = v;
    }
  }
}
loadEnvFiles();

const API_KEY = process.env.XAI_API_KEY || process.env.GROK_API_KEY || "";
const XAI_BASE = "https://api.x.ai/v1";
const XAI_MODEL = process.env.XAI_MODEL || "grok-4.5";

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 12 * 1024 * 1024) {
        reject(new Error("Body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

async function handleCompile(req, res) {
  try {
    const raw = await readBody(req);
    const data = JSON.parse(raw || "{}");
    const { systemPrompt, userMessage, temperature, creativity } = data;
    if (!userMessage) return sendJson(res, 400, { error: "Missing userMessage parameter" });
    if (!systemPrompt) return sendJson(res, 400, { error: "Missing systemPrompt parameter" });
    if (!API_KEY) {
      return sendJson(res, 503, {
        error:
          "XAI_API_KEY (or GROK_API_KEY) is not set. Create .env.local with XAI_API_KEY=... then restart.",
      });
    }

    let temp = typeof temperature === "number" ? temperature : 0.4;
    if (creativity === "strict") temp = 0.2;
    else if (creativity === "balanced") temp = 0.4;
    else if (creativity === "high") temp = 0.65;
    temp = Math.max(0.05, Math.min(0.9, temp));

    const payload = {
      model: XAI_MODEL,
      messages: [
        { role: "system", content: String(systemPrompt) },
        { role: "user", content: String(userMessage) },
      ],
      temperature: temp,
      max_tokens: 8192,
    };

    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 180000);
    let response;
    try {
      response = await fetch(`${XAI_BASE}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(t);
    }

    const rawText = await response.text();
    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {}

    if (!response.ok) {
      const msg =
        parsed?.error?.message ||
        parsed?.error ||
        (rawText && rawText.slice(0, 400)) ||
        `xAI API error ${response.status}`;
      console.error("xAI error", response.status, msg);
      if (response.status === 401 || response.status === 403)
        return sendJson(res, 401, { error: "Invalid or unauthorized XAI_API_KEY." });
      if (response.status === 429)
        return sendJson(res, 429, { error: "Rate limit exceeded. Please wait and retry." });
      return sendJson(res, 500, { error: String(msg) });
    }

    const text =
      parsed?.choices?.[0]?.message?.content ??
      parsed?.choices?.[0]?.text ??
      parsed?.output_text ??
      null;
    if (!text || !String(text).trim())
      return sendJson(res, 500, { error: "No output generated from Grok model" });
    return sendJson(res, 200, { text: String(text) });
  } catch (err) {
    console.error("Compile error:", err);
    const msg =
      err?.name === "AbortError"
        ? "Request timed out (model took too long)"
        : err?.message || "Failed to execute Grok compilation request";
    return sendJson(res, 500, { error: msg });
  }
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const filePath = path.join(__dirname, urlPath);
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const index = path.join(__dirname, "index.html");
    if (fs.existsSync(index)) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(fs.readFileSync(index));
    }
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = req.url || "/";
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    });
    return res.end();
  }
  if (req.method === "GET" && url.startsWith("/api/health")) {
    return sendJson(res, 200, {
      status: "ok",
      service: "OMPC",
      version: "42.1",
      provider: "xAI Grok",
      model: XAI_MODEL,
      apiKeyConfigured: Boolean(API_KEY),
    });
  }
  if (req.method === "POST" && url.startsWith("/api/compile")) {
    return handleCompile(req, res);
  }
  return serveStatic(req, res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`OMPC Server (Grok backend) http://0.0.0.0:${PORT}`);
  console.log(`Model: ${XAI_MODEL} | API key: ${API_KEY ? "configured" : "MISSING — set XAI_API_KEY"}`);
});
