import { createAppController } from "./app/appController.js?v=20260910-architecture-v1";
import { defaultInput } from "./app/appState.js";
import { ensureActivated } from "./app/activation.js";
import { renderAdminCodePanel } from "./ui/shared/adminCodePanel.js";
import { parseActivationRequestCode } from "./services/activation/requestCode.js";
import { loadMasterRules } from "./services/activation/masterContent.js";
import { loadSharedAiKey } from "./services/activation/sharedApiKey.js";
import { enableOpenAccess } from "./services/activation/licenseState.js";
import { unlockRuleBundle } from "./services/activation/ruleBundleUnlock.js";

if (globalThis.baziMachine?.getPlatform?.() === "android") {
  document.documentElement.classList.add("android-app");
}

const roots = {
  birthForm: document.querySelector("#birthForm"),
  chartSummary: document.querySelector("#chartSummary"),
  baseBaziPanel: document.querySelector("#baseBaziPanel"),
  natalImagePanel: document.querySelector("#natalImagePanel"),
  natalAiNarrative: document.querySelector("#natalAiNarrative"),
  fortuneTransitPanel: document.querySelector("#fortuneTransitPanel"),
  luckStageAnalysis: document.querySelector("#luckStageAnalysis"),
  yearStageAnalysis: document.querySelector("#yearStageAnalysis"),
  monthStageAnalysis: document.querySelector("#monthStageAnalysis"),
  floatingAssist: document.querySelector("#floatingAssist"),
  aiChatPanel: document.querySelector("#aiChatPanel"),
  aiChatToggle: document.querySelector("#aiChatToggle"),
  aiChatDrawer: document.querySelector("#aiChatDrawer"),
  aiChatClose: document.querySelector("#aiChatClose"),
};

const app = createAppController({
  roots,
  initialInput: defaultInput,
});

async function start() {
  // 普通发布包自带可直接使用的规则。旧加密包和签发工具仍使用原有入口。
  if (!globalThis.baziAdmin?.selfLicense && await unlockRuleBundle()) {
    enableOpenAccess();
    await app.init();
    return;
  }
  await ensureActivated();
  // master 档预热受限规则缓存，供固定面板同步读取（非 master 返回空）。
  loadMasterRules();
  // 预热共享AI Key（激活码带 sk 授权才解得出），保证首次AI调用即可用。
  await loadSharedAiKey();
  await app.init();
  // 签发版专属：随包携带密钥时预加载会暴露 baziAdmin，渲染签发面板。
  renderAdminCodePanel({ parseRequestCode: parseActivationRequestCode });
}

start();
