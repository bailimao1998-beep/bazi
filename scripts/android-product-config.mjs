// 构建与模拟器共用的发行信息；不包含签名材料或运行时配置。
export const ANDROID_PACKAGE_ID = "com.wenmao.bazi";
export const PRODUCT_ANDROID_VERSION_CODE = 55;
export const LEGACY_ANDROID_VERSION_CODE = 6;
export const PRODUCT_ANDROID_LABEL = "四柱排盘";
export const LEGACY_ANDROID_LABEL = "问猫";
export const PRODUCT_CLASSICAL_REFERENCE_ASSET = "data/content/reference/classical-chart.json";
export const PRODUCT_CHART_COMBINATION_ASSET = "data/content/reference/chart-combinations.json";
export const PRODUCT_CLASSICAL_BOOK_ASSET = "data/content/reference/classical-book-notes.json";
export const PRODUCT_REFERENCE_ASSETS = Object.freeze([PRODUCT_CLASSICAL_REFERENCE_ASSET, PRODUCT_CHART_COMBINATION_ASSET, PRODUCT_CLASSICAL_BOOK_ASSET]);

export function resolveAndroidVersionCode({ product = false, override } = {}) {
  const versionCode = Number(override ?? (product ? PRODUCT_ANDROID_VERSION_CODE : LEGACY_ANDROID_VERSION_CODE));
  if (!Number.isInteger(versionCode) || versionCode < 1) throw new Error("安卓版本号需要是正整数。");
  if (product && versionCode < PRODUCT_ANDROID_VERSION_CODE) {
    throw new Error(`本次安卓产品版版本号需要从 ${PRODUCT_ANDROID_VERSION_CODE} 起递增，以覆盖此前产品试用版。`);
  }
  return versionCode;
}

export function androidArtifactName(version, { product = false, openAccess = true, debuggable = false } = {}) {
  return `${product ? "bazi-mobile" : "wenmao"}-${version}-android${openAccess ? "" : "-licensed"}${debuggable ? "-debug" : ""}.apk`;
}
