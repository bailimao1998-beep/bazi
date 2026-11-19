import http from "node:http";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
export function createProductPreviewServer(directory = root) {
  directory = path.resolve(directory);
  return http.createServer(async (request, response) => {
    try {
      const host = String(request.headers.host || "");
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) || request.method !== "GET") { response.writeHead(403); response.end(); return; }
      const name = decodeURIComponent(new URL(request.url, "http://localhost").pathname).replace(/^\//, "") || "product.html";
      const parts = name.split("/");
      if (parts.some(p => p.startsWith(".") || p.includes("\\")) || !(name === "product.html" || (/^(js|styles)\//.test(name) && /\.(js|css)$/.test(name) && !name.endsWith(".local.js")))) { response.writeHead(404); response.end(); return; }
      const file = await realpath(path.join(directory, name));
      if (!file.startsWith(directory + path.sep)) { response.writeHead(403); response.end(); return; }
      response.writeHead(200, { "Content-Type": types[path.extname(file)], "Cache-Control": "no-store" }); response.end(await readFile(file));
    } catch { response.writeHead(404); response.end(); }
  });
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PRODUCT_PREVIEW_PORT || 5186);
  createProductPreviewServer().listen(port, "127.0.0.1", () => { console.log(`安卓产品页面预览：http://127.0.0.1:${port}/product.html`); });
}
