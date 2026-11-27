import { readFile } from "node:fs/promises";
import path from "node:path";

const VALID_ID_RE = /^[A-Za-z0-9]{5,16}$/;
const VALID_B_RE = /^[A-Za-z0-9+$\-_=]+$/;

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function loadFromRedis(id) {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(["GET", `gc:b:${id}`]),
    signal: AbortSignal.timeout(3500)
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  const val = typeof data?.result === "string" ? data.result.trim() : "";
  return val && VALID_B_RE.test(val) ? val : null;
}

export async function GET(request) {
  try {
    const reqUrl = new URL(request.url);
    const id = (reqUrl.searchParams.get("id") || "").trim();

    if (!VALID_ID_RE.test(id)) {
      return new Response(null, { status: 302, headers: { Location: "/" } });
    }

    const bParam = await loadFromRedis(id);
    if (!bParam) {
      return new Response(null, { status: 302, headers: { Location: "/" } });
    }

    // Serve index.html directly with a CSP-safe <meta name="gc-payload"> so the URL stays short (/c/<id>)
    // and WhatsApp/iMessage crawlers get HTTP 200 with exact og:image preview.
    try {
      const htmlPath = path.join(process.cwd(), "index.html");
      let html = await readFile(htmlPath, "utf8");
      const shortCanonical = `${reqUrl.origin}/c/${id}`;
      html = html
        .replace('href="styles.css"', 'href="/styles.css"')
        .replace('src="flora-engine.js"', 'src="/flora-engine.js"')
        .replace('src="app.js"', 'src="/app.js"')
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
          `<meta property="og:url" content="${shortCanonical}" />`
        )
        .replace("</head>", `  <meta name="gc-payload" content="${bParam}" />\n</head>`);

      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=3600, s-maxage=86400"
        }
      });
    } catch (readErr) {
      console.error("[open] could not read index.html, redirecting:", readErr?.message || readErr);
      return new Response(null, {
        status: 302,
        headers: { Location: `/?b=${encodeURIComponent(bParam)}` }
      });
    }
  } catch (err) {
    console.error("[open] unexpected error:", err?.message || err);
    return new Response(null, { status: 302, headers: { Location: "/" } });
  }
}
