import crypto from "node:crypto";

const BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const VALID_ID_RE = /^[A-Za-z0-9]{5,16}$/;
export const VALID_B_RE = /^[A-Za-z0-9+$\-_=]+$/;

export function toBase62Id(input, length = 6) {
  const bytes = crypto.createHash("sha256").update(input).digest();
  let id = "";
  for (let i = 0; i < length; i++) {
    id += BASE62[bytes[i] % BASE62.length];
  }
  return id;
}

export function getRedisConfig() {
  const directPairs = [
    ["UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"],
    ["KV_REST_API_URL", "KV_REST_API_TOKEN"],
    ["REDIS_REST_URL", "REDIS_REST_TOKEN"]
  ];
  for (const [uKey, tKey] of directPairs) {
    if (process.env[uKey] && process.env[tKey]) {
      return { url: process.env[uKey].replace(/\/+$/, ""), token: process.env[tKey] };
    }
  }
  // Auto-detect custom Vercel Storage prefixes (e.g., GARDENCODE_KV_REST_API_URL)
  for (const [k, v] of Object.entries(process.env)) {
    if (!v) continue;
    if (k.endsWith("_KV_REST_API_URL") || k.endsWith("_UPSTASH_REDIS_REST_URL")) {
      const token = process.env[k.replace(/_URL$/, "_TOKEN")];
      if (token) return { url: v.replace(/\/+$/, ""), token };
    }
  }
  return null;
}

async function redisCommand(cfg, args) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(3500)
  });
  if (!res.ok) {
    throw new Error(`Redis command ${args[0]} failed with HTTP ${res.status}`);
  }
  const data = await res.json().catch(() => null);
  return data ? data.result : null;
}

const LINK_TTL_SEC = 365 * 24 * 60 * 60; // short links live 1 year
export const DAILY_SHORT_LINKS = 20; // per IP; past this, users still get a working long link

// Returns false once this IP has made DAILY_SHORT_LINKS new short links today.
export async function allowShortLink(ip) {
  const cfg = getRedisConfig();
  if (!cfg) return true;
  const day = new Date().toISOString().slice(0, 10);
  // Store only a secret-salted hash of the IP, never the raw address
  const key = `gc:rl:${day}:${toBase62Id(`${cfg.token}:${ip}`, 12)}`;
  const count = await redisCommand(cfg, ["INCR", key]);
  if (count === 1) await redisCommand(cfg, ["EXPIRE", key, 86400]);
  return count <= DAILY_SHORT_LINKS;
}

export async function saveBouquet(bParam) {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  for (let attempt = 0; attempt < 4; attempt++) {
    const seed = attempt === 0 ? bParam : `${bParam}#${attempt}`;
    const id = toBase62Id(seed, 6);
    const key = `gc:b:${id}`;
    const existing = await redisCommand(cfg, ["GET", key]);
    if (existing === bParam) {
      await redisCommand(cfg, ["EXPIRE", key, LINK_TTL_SEC]);
      return id;
    }
    if (!existing) {
      await redisCommand(cfg, ["SET", key, bParam, "EX", LINK_TTL_SEC]);
      return id;
    }
  }

  const randId = toBase62Id(crypto.randomBytes(16).toString("hex"), 8);
  await redisCommand(cfg, ["SET", `gc:b:${randId}`, bParam, "EX", LINK_TTL_SEC]);
  return randId;
}

export async function loadBouquet(id) {
  const cfg = getRedisConfig();
  if (!cfg) return null;
  const val = await redisCommand(cfg, ["GET", `gc:b:${id}`]);
  const clean = typeof val === "string" ? val.trim() : "";
  return clean && VALID_B_RE.test(clean) ? clean : null;
}
