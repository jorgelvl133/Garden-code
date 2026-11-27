import crypto from "node:crypto";

const BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const VALID_B_RE = /^[A-Za-z0-9+$\-_=]+$/;

function toBase62Id(input, length = 7) {
  const bytes = crypto.createHash("sha256").update(input).digest();
  let id = "";
  for (let i = 0; i < length; i++) {
    id += BASE62[bytes[i] % BASE62.length];
  }
  return id;
}

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function storeInRedis(bParam) {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  const id = toBase62Id(bParam, 7);
  const key = `gc:b:${id}`;

  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(["SET", key, bParam]),
    signal: AbortSignal.timeout(3500)
  });

  if (!res.ok) {
    throw new Error(`Redis SET failed with HTTP ${res.status}`);
  }
  return id;
}

async function shortenExternally(fullUrl) {
  const enc = encodeURIComponent(fullUrl);
  const providers = [
    `https://tinyurl.com/api-create.php?url=${enc}`,
    `https://is.gd/create.php?format=simple&url=${enc}`,
    `https://v.gd/create.php?format=simple&url=${enc}`,
    `https://clck.ru/--?url=${enc}`
  ];

  for (const endpoint of providers) {
    try {
      const res = await fetch(endpoint, {
        method: "GET",
        headers: {
          "User-Agent": "Gardencode/1.0 (+https://gardencode.vercel.app)"
        },
        signal: AbortSignal.timeout(3800)
      });
      if (!res.ok) continue;
      const text = (await res.text()).trim();
      if (
        /^https:\/\/[a-z0-9.-]+\/[A-Za-z0-9_\-]+$/i.test(text) &&
        text.length < fullUrl.length &&
        text.length <= 80
      ) {
        return text;
      }
    } catch (err) {
      console.error("[shorten] provider failed:", endpoint.split("?")[0], err?.message || err);
    }
  }
  return null;
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const b = typeof body?.b === "string" ? body.b.trim() : "";

    if (!b || b.length < 4 || b.length > 12000 || !VALID_B_RE.test(b)) {
      return Response.json({ error: "Invalid bouquet payload" }, { status: 400 });
    }

    const reqUrl = new URL(request.url);
    const forwardedProto = request.headers.get("x-forwarded-proto") || reqUrl.protocol.replace(":", "") || "https";
    const forwardedHost = request.headers.get("x-forwarded-host") || request.headers.get("host") || reqUrl.host;
    const origin = `${forwardedProto}://${forwardedHost}`;
    const fullUrl = `${origin}/?b=${b}`;

    // Priority 1: Native own-domain short link (/c/<id>) if Upstash Redis / KV is configured
    try {
      const nativeId = await storeInRedis(b);
      if (nativeId) {
        return Response.json(
          { shortUrl: `${origin}/c/${nativeId}`, mode: "native" },
          { status: 200, headers: { "Cache-Control": "no-store" } }
        );
      }
    } catch (err) {
      console.error("[shorten] Redis store failed, falling back:", err?.message || err);
    }

    // Priority 2: Zero-config external shortener (301 redirect preserves WhatsApp OG preview)
    const externalUrl = await shortenExternally(fullUrl);
    if (externalUrl) {
      return Response.json(
        { shortUrl: externalUrl, mode: "shortener" },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    // Priority 3: Graceful direct fallback
    return Response.json(
      { shortUrl: fullUrl, mode: "direct" },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[shorten] unexpected error:", err?.message || err);
    return Response.json({ error: "Could not shorten URL" }, { status: 500 });
  }
}
