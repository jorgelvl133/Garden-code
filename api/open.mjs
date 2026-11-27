import { readFile } from "node:fs/promises";
import path from "node:path";
import { VALID_ID_RE, loadBouquet } from "./_store.mjs";

export async function GET(request) {
  try {
    const reqUrl = new URL(request.url);
    const id = (reqUrl.searchParams.get("id") || "").trim();

    if (!VALID_ID_RE.test(id)) {
      return new Response(null, { status: 302, headers: { Location: "/" } });
    }

    const bParam = await loadBouquet(id);
    if (!bParam) {
      return new Response(null, { status: 302, headers: { Location: "/" } });
    }

    // Serve index.html directly with a CSP-safe <meta name="gc-payload"> so the URL stays short (/c/<id>)
    // and WhatsApp/iMessage crawlers get HTTP 200 with exact og:image preview.
    try {
      const htmlPath = path.join(process.cwd(), "index.html");
      let html = await readFile(htmlPath, "utf8");
      const forwardedProto = request.headers.get("x-forwarded-proto") || reqUrl.protocol.replace(":", "") || "https";
      const forwardedHost = request.headers.get("x-forwarded-host") || request.headers.get("host") || reqUrl.host;
      const shortCanonical = `${forwardedProto}://${forwardedHost}/c/${id}`;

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
