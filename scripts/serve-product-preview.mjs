import http from "node:http";
import { lstat, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getOpenAndroidRuleAssets } from "./build-android.mjs";
import { PRODUCT_REFERENCE_ASSETS } from "./android-product-config.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8" };
const publicProductFiles = new Set(["product.html", "product-components.html", "config/ai-config.json", ...PRODUCT_REFERENCE_ASSETS]);
export function createProductPreviewServer(directory = root) {
  directory = path.resolve(directory);
  let rootPromise, ruleAssetsPromise, ruleAssetVersion;
  const resolvedRoot = () => rootPromise ??= realpath(directory);
  async function safeFile(name) {
    const base = await resolvedRoot();
    let file = base;
    for (const part of name.split("/")) {
      file = path.join(file, part);
      if ((await lstat(file)).isSymbolicLink()) throw new Error("Resource is not a regular project file");
    }
    const resolved = await realpath(file);
    if (!resolved.startsWith(base + path.sep)) throw new Error("Resource is outside project");
    return resolved;
  }
  async function openRuleAssets() {
    const file = await safeFile("js/generated/imageryRuleBundle.js");
    const info = await lstat(file);
    const version = `${info.mtimeMs}-${info.size}`;
    if (!ruleAssetsPromise || version !== ruleAssetVersion) {
      ruleAssetVersion = version;
      ruleAssetsPromise = getOpenAndroidRuleAssets({ sourceRoot: await resolvedRoot(), cacheVersion: version });
    }
    return ruleAssetsPromise;
  }
  return http.createServer(async (request, response) => {
    try {
      const host = String(request.headers.host || "");
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) { response.writeHead(403); response.end(); return; }
      if (!["GET", "HEAD"].includes(request.method)) { response.writeHead(405, { Allow: "GET, HEAD" }); response.end(); return; }
      let name;
      try { name = decodeURIComponent(new URL(request.url, "http://localhost").pathname).replace(/^\//, "") || "product.html"; }
      catch { response.writeHead(400); response.end(); return; }
      const parts = name.split("/");
      const allowed = publicProductFiles.has(name) || (/^(js|styles)\//.test(name) && /\.(js|css)$/.test(name) && !name.endsWith(".local.js"));
      if (!allowed || parts.some(p => !p || p.startsWith(".") || p.includes("\\") || /[\x00-\x1f\x7f]/.test(p))) { response.writeHead(404); response.end(); return; }
      if (name === "js/generated/imageryRuleBundleCipher.js") { response.writeHead(404); response.end(); return; }
      let content;
      if (name === "config/ai-config.json") content = Buffer.from(JSON.stringify({ provider: "mock", enabled: false }));
      else if (/^js\/generated\/(?:imageryRuleBundle|sharedApiKeyPack|masterRulePack)\.js$/.test(name)) {
        content = Buffer.from((await openRuleAssets())[path.basename(name)]);
      } else content = await readFile(await safeFile(name));
      response.writeHead(200, { "Content-Type": types[path.extname(name)], "Content-Length": content.length, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch { response.writeHead(404); response.end(); }
  });
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PRODUCT_PREVIEW_PORT || 5186);
  createProductPreviewServer().listen(port, "127.0.0.1", () => { console.log(`安卓产品页面预览：http://127.0.0.1:${port}/product.html`); });
}
