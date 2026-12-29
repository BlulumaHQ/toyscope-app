// Cloudflare Worker for app.toyscope.app: the /api functions, security headers, static app.
// The API code is the same files Netlify uses (netlify/edge-functions), so there is only one version.
import identify from "../netlify/edge-functions/identify.ts";
import moderate from "../netlify/edge-functions/moderate.ts";
import support from "../netlify/edge-functions/support.ts";
import translate from "../netlify/edge-functions/translate.ts";
import welcome from "../netlify/edge-functions/welcome.ts";

const API = { identify, moderate, support, translate, welcome };

// Keep in step with [[headers]] in netlify.toml.
const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=(self)",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://deknzrajghaatahmdrwn.supabase.co; media-src 'self' blob:; connect-src 'self' https://open.er-api.com https://deknzrajghaatahmdrwn.supabase.co wss://deknzrajghaatahmdrwn.supabase.co; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
};

const reply = (status, error) =>
  new Response(JSON.stringify({ error }), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function handle(request, env, url) {
  const name = url.pathname.startsWith("/api/") ? url.pathname.slice(5) : "";
  if (!name) return env.ASSETS.fetch(request);
  if (!Object.hasOwn(API, name)) return reply(404, "Not found");
  if (request.method !== "POST") return reply(405, "Method not allowed");
  if (name === "identify" && env.IDENTIFY_LIMIT) {
    // Max 8 scans per minute per visitor IP, same as on Netlify.
    const { success } = await env.IDENTIFY_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") || "unknown" });
    if (!success) return reply(429, "Too many scans. Please wait a minute.");
  }
  globalThis.Netlify = { env: { get: (k) => env[k] } };
  return API[name](request);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const out = await handle(request, env, url);
    const res = new Response(out.body, out);
    for (const [k, v] of Object.entries(HEADERS)) res.headers.set(k, v);
    if (/\.(workers|designpreview)\.dev$/.test(url.hostname)) res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  },
};
