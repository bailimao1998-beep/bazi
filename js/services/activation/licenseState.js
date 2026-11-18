/*
 * 全局许可状态：激活成功后记录当前档位与载荷，
 * 供 AI 门禁（pro+）与高风险内容门禁（master）查询。
 */
const state = { payload: null, openAccess: false };

export function enableOpenAccess() {
  state.payload = null;
  state.openAccess = true;
}

export function isOpenAccess() {
  return state.openAccess;
}

export function setActiveLicense(payload) {
  state.payload = payload ?? null;
}

export function getActiveLicense() {
  return state.payload;
}

export function getLicenseTier() {
  return state.payload?.tier ?? "basic";
}

export function canUseAi() {
  return isOpenAccess() || ["pro", "master"].includes(getLicenseTier());
}

export function isMaster() {
  return getLicenseTier() === "master";
}

export function getMasterContentKey() {
  return state.payload?.mk ?? null;
}

// 共享AI Key授权：签发时勾选"允许使用我的共享Key"才会在码里携带 sk（解密钥匙）。
export function getSharedAiKeyGrant() {
  return state.payload?.sk ?? null;
}

// 规则库解锁钥匙：所有档位激活码均携带 rk（打包态规则库为密文，无码不可用）。
export function getRuleContentKey() {
  return state.payload?.rk ?? null;
}

export const TIER_LABELS = {
  basic: "基础版",
  pro: "专业版",
  master: "主控版",
};
