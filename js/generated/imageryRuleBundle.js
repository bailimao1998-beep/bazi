/*
 * 规则库解密加载器（打包态，自动生成，勿手改）。
 * 数据密文在 imageryRuleBundleCipher.js；激活码 rk 字段为解密钥匙。
 * 开发态请运行 node scripts/build-imagery-rule-bundle.mjs 恢复明文。
 */
export let IMAGERY_RULE_CORPUS_VERSION = "";
export let IMAGERY_RULES = [];
export let IMAGERY_METHODOLOGY_RULES = [];
export let IMAGERY_RULE_MODULES = [];
export let IMAGERY_RESEARCH_PENDING = [];
export let IMAGERY_SOURCE_REGISTRY = [];
export let IMAGERY_SOURCE_CONFLICTS = [];

function base64UrlToBytes(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export async function initImageryRuleBundle(keyBase64Url) {
  if (IMAGERY_RULES.length) return true;
  if (!keyBase64Url) return false;
  try {
    const { IMAGERY_BUNDLE_CIPHER } = await import("./imageryRuleBundleCipher.js");
    if (!IMAGERY_BUNDLE_CIPHER) return false;
    const key = await crypto.subtle.importKey(
      "raw", base64UrlToBytes(keyBase64Url), { name: "AES-GCM" }, false, ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64UrlToBytes(IMAGERY_BUNDLE_CIPHER.iv) },
      key,
      base64UrlToBytes(IMAGERY_BUNDLE_CIPHER.data),
    );
    const data = JSON.parse(new TextDecoder().decode(plain));
    IMAGERY_RULE_CORPUS_VERSION = data.IMAGERY_RULE_CORPUS_VERSION;
    IMAGERY_RULES = data.IMAGERY_RULES;
    IMAGERY_METHODOLOGY_RULES = data.IMAGERY_METHODOLOGY_RULES;
    IMAGERY_RULE_MODULES = data.IMAGERY_RULE_MODULES;
    IMAGERY_RESEARCH_PENDING = data.IMAGERY_RESEARCH_PENDING;
    IMAGERY_SOURCE_REGISTRY = data.IMAGERY_SOURCE_REGISTRY;
    IMAGERY_SOURCE_CONFLICTS = data.IMAGERY_SOURCE_CONFLICTS;
    return true;
  } catch {
    return false;
  }
}
