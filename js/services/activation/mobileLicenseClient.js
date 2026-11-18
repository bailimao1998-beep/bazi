// 局域网 HTTP 页面缺少 Web Crypto 时，由本机试用服务完成同样的授权校验。
// HTTPS / Electron 仍使用浏览器原有的离线校验与解密。
export async function requestMobileLicense(action, code) {
  const response = await fetch("/api/mobile/license", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, code: code ?? globalThis.localStorage?.getItem("bazi-activation-code") ?? "" }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("手机试用服务暂不可用，请检查电脑上的服务是否仍在运行。");
  return response.json();
}
