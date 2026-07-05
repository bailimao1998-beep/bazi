/*
 * 规则库解锁：打包态的规则库是密文，用激活码里的 rk 解密填充；
 * 开发态（明文 bundle）此调用为空操作直接返回 true。
 */
import { initImageryRuleBundle } from "../../generated/imageryRuleBundle.js";
import { getRuleContentKey } from "./licenseState.js";

export async function unlockRuleBundle() {
  try {
    return await initImageryRuleBundle(getRuleContentKey());
  } catch {
    return false;
  }
}
