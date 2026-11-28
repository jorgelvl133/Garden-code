import { VALID_B_RE, saveBouquet, allowShortLink } from "./_store.mjs";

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

    // 100% own-domain short link: https://gardencode.vercel.app/c/<6chars>
    try {
      const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
      const nativeId = (await allowShortLink(ip)) ? await saveBouquet(b) : null;
      if (nativeId) {
        return Response.json(
          { shortUrl: `${origin}/c/${nativeId}`, mode: "native" },
          { status: 200, headers: { "Cache-Control": "no-store" } }
        );
      }
    } catch (err) {
      console.error("[shorten] store failed:", err?.message || err);
    }

    // If storage is not yet connected in Vercel, stay on our own domain (never third-party)
    return Response.json(
      { shortUrl: `${origin}/?b=${b}`, mode: "direct" },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[shorten] unexpected error:", err?.message || err);
    return Response.json({ error: "Could not shorten URL" }, { status: 500 });
  }
}
