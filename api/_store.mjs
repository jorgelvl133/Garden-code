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

export async function saveBouquet(bParam) {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  for (let attempt = 0; attempt < 4; attempt++) {
    const seed = attempt === 0 ? bParam : `${bParam}#${attempt}`;
    const id = toBase62Id(seed, 6);
    const key = `gc:b:${id}`;
    const existing = await redisCommand(cfg, ["GET", key]);
    if (existing === bParam) return id;
    if (!existing) {
      await redisCommand(cfg, ["SET", key, bParam]);
      return id;
    }
  }

  const randId = toBase62Id(crypto.randomBytes(16).toString("hex"), 8);
  await redisCommand(cfg, ["SET", `gc:b:${randId}`, bParam]);
  return randId;
}

export async function loadBouquet(id) {
  const cfg = getRedisConfig();
  if (!cfg) return null;
  const val = await redisCommand(cfg, ["GET", `gc:b:${id}`]);
  const clean = typeof val === "string" ? val.trim() : "";
  return clean && VALID_B_RE.test(clean) ? clean : null;
}
