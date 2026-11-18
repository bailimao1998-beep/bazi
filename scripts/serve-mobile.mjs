import http from "node:http";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { networkInterfaces } from "node:os";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";
import { verifyInviteCode } from "../js/services/activation/verifyInviteCode.js";
import { MASTER_RULE_PACK } from "../js/generated/masterRulePack.js";
import { SHARED_API_KEY_PACK } from "../js/generated/sharedApiKeyPack.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

export function getLanAddresses() {
  return [...new Set(Object.values(networkInterfaces()).flat()
    .filter((item) => item && item.family === "IPv4" && !item.internal)
    .map((item) => item.address))];
}

function isPublicFile(relativePath) {
  if (relativePath.split("/").some((part) => part.startsWith("."))) return false;
  return relativePath === "index.html"
    || (relativePath.startsWith("styles/") && relativePath.endsWith(".css"))
    || (relativePath.startsWith("js/") && relativePath.endsWith(".js") && !relativePath.endsWith(".local.js"));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let length = 0;
    request.on("data", (chunk) => {
      length += chunk.length;
      if (length > 16384) {
        reject(Object.assign(new Error("请求内容过长"), { status: 413 }));
        return;
      }
      body += chunk;
    });
    request.on("end", () => {
      try { resolve(JSON.parse(body)); }
      catch { reject(Object.assign(new Error("请求格式不正确"), { status: 400 })); }
    });
    request.on("error", reject);
  });
}

async function decryptPack(pack, grant) {
  if (!pack || !grant) return null;
  const key = await webcrypto.subtle.importKey("raw", Buffer.from(grant, "base64url"), "AES-GCM", false, ["decrypt"]);
  const plaintext = await webcrypto.subtle.decrypt(
    { name: "AES-GCM", iv: Buffer.from(pack.iv, "base64url") }, key, Buffer.from(pack.data, "base64url"),
  );
  return JSON.parse(new TextDecoder().decode(plaintext));
}

export function createMobileServer({
  root = projectRoot,
  verifyLicense = verifyInviteCode,
  masterPack = MASTER_RULE_PACK,
  sharedPack = SHARED_API_KEY_PACK,
} = {}) {
  const allowedHosts = new Set(["localhost", "127.0.0.1", ...getLanAddresses()]);
  return http.createServer(async (request, response) => {
    const json = (status, value) => {
      response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(value));
    };
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "no-referrer");
    try {
      const origin = `http://${request.headers.host}`;
      const url = new URL(request.url, origin);
      if (!allowedHosts.has(new URL(origin).hostname) || url.origin !== origin) {
        json(403, { error: "仅支持本机或局域网地址" });
        return;
      }
      if (url.pathname === "/api/mobile/license") {
        if (request.method !== "POST") {
          response.setHeader("Allow", "POST");
          json(405, { error: "请使用 POST" });
          return;
        }
        if ((request.headers.origin && request.headers.origin !== origin)
          || !request.headers["content-type"]?.startsWith("application/json")) {
          json(403, { error: "请求来源或格式不受支持" });
          return;
        }
        const { action, code } = await readRequestBody(request);
        if (!["verify", "master", "shared"].includes(action) || typeof code !== "string") {
          json(400, { error: "请求格式不正确" });
          return;
        }
        // 每次解密都先验签、验有效期与机器绑定，不读取签发私钥。
        const result = await verifyLicense(code, { machineCode: null });
        if (!result.valid || action === "verify") {
          json(200, result);
          return;
        }
        const license = result.payload;
        if (action === "master") {
          if (license.tier !== "master" || !license.mk) {
            json(403, { valid: false, reason: "当前授权不包含此内容" });
            return;
          }
          const data = await decryptPack(masterPack, license.mk);
          json(200, { valid: true, rules: data?.rules ?? [] });
          return;
        }
        if (!["pro", "master"].includes(license.tier) || !license.sk) {
          json(403, { valid: false, reason: "当前授权不包含共享 AI" });
          return;
        }
        const data = await decryptPack(sharedPack, license.sk);
        json(200, { valid: true, apiKey: data?.apiKey ?? null });
        return;
      }
      if (!["GET", "HEAD"].includes(request.method)) {
        response.setHeader("Allow", "GET, HEAD");
        json(405, { error: "不支持此操作" });
        return;
      }
      // 手机端独立配置 AI；电脑私有配置与签发密钥不通过局域网分发。
      if (url.pathname === "/config/ai-config.json") {
        json(200, { provider: "mock", enabled: false });
        return;
      }
      if (url.pathname === "/favicon.ico") {
        response.writeHead(204);
        response.end();
        return;
      }
      const requested = decodeURIComponent(url.pathname);
      if (requested.includes("\\") || requested.includes("\0")) {
        json(403, { error: "无法访问此文件" });
        return;
      }
      const relative = requested === "/" ? "index.html" : requested.slice(1);
      if (!isPublicFile(relative)) {
        json(404, { error: "文件不存在" });
        return;
      }
      const filePath = await realpath(path.resolve(root, relative));
      const actualRelative = path.relative(root, filePath).split(path.sep).join("/");
      if (!isPublicFile(actualRelative)) {
        json(403, { error: "无法访问此文件" });
        return;
      }
      const content = await readFile(filePath);
      response.writeHead(200, { "Content-Type": contentTypes[path.extname(filePath)] });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch (error) {
      json(error.status ?? (error.code === "ENOENT" ? 404 : 400), { error: "请求未完成，请检查输入或重新打开页面" });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.BAZI_MOBILE_PORT ?? 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("手机试用端口需要在 1–65535 之间。");
    process.exitCode = 1;
  } else {
    const server = createMobileServer();
    server.on("error", (error) => {
      console.error(error.code === "EADDRINUSE"
        ? `端口 ${port} 正在使用中。请关闭先前的手机试用窗口，或设置 BAZI_MOBILE_PORT 后重试。`
        : `手机试用服务启动失败：${error.message}`);
      process.exitCode = 1;
    });
    server.listen(port, "0.0.0.0", () => {
      console.log(`\n问猫 · 手机试用\n电脑预览：http://127.0.0.1:${port}`);
      for (const address of getLanAddresses()) console.log(`手机访问：http://${address}:${port}`);
      console.log("\n手机与电脑连接同一 Wi-Fi，在手机浏览器打开以上地址。\n首次使用需输入未绑定电脑机器码的激活码。\n请保持此窗口与电脑开启；按 Ctrl+C 停止。\n仅供可信局域网试用，外网使用需另行部署 HTTPS。\n");
    });
    process.once("SIGINT", () => server.close());
    process.once("SIGTERM", () => server.close());
  }
}
